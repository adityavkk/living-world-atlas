// All country journals share one turntable and WebGL context. The viewer
// suspends its frame loop when the journal is closed or out of sight.

import { studioMethods } from './diorama-studio.js';
import { controlsMethods } from './diorama-controls.js';
import { animationMethods } from './diorama-animation.js';
import * as THREE from 'three';
import {
  DEFAULT_PLINTH_RADIUS,
  DEFAULT_PLINTH_BOTTOM_Y,
  DEFAULT_AURA_HEX,
  POP_DURATION_MS,
  BOUNCE_DURATION_MS,
  DIORAMA_DPR_CAP_COMPACT,
  IDLE_FRAME_INTERVAL_MS,
  CONTENTION_IDLE_INTERVAL_MS,
  GLOBE_FLY_HOLD_MS,
  GLOBE_INTERACT_HOLD_MS,
  HERO_SHOWCASE_YAW,
  clamp,
  safeModelInfo
} from './diorama-settings.js';

let _sharedDioramaInstance = null;

export class LandmarkDioramaViewer {
  constructor(opts = {}) {
    const hasCustomDprMax = opts.dprMax != null && opts.dprMax !== '' && Number.isFinite(Number(opts.dprMax)) && Number(opts.dprMax) > 0;
    this._hasCustomDprMax = hasCustomDprMax;
    this._dprMax = hasCustomDprMax
      ? clamp(Number(opts.dprMax), 1, DIORAMA_DPR_CAP_COMPACT)
      : DIORAMA_DPR_CAP_COMPACT;
    this._autoRotateSpeed = Number.isFinite(opts.autoRotateSpeed) ? opts.autoRotateSpeed : 0.22;
    this._autoRotateResumeDelayMs = Number.isFinite(opts.autoRotateResumeDelayMs)
      ? Math.max(0, opts.autoRotateResumeDelayMs)
      : 2500;
    this._idleFrameIntervalMs = Number.isFinite(opts.idleFps) && opts.idleFps > 0
      ? Math.max(16, Math.round(1000 / opts.idleFps))
      : IDLE_FRAME_INTERVAL_MS;
    this._contentionIdleIntervalMs = Math.max(this._idleFrameIntervalMs, CONTENTION_IDLE_INTERVAL_MS);

    // Lifecycle & rendering state
    this._disposed = false;
    this._mounted = false;
    this._paused = false;
    this._inView = false;
    this._pageHidden = typeof document !== 'undefined' ? Boolean(document.hidden) : false;
    this._containerEl = null;
    this._fallbackEl = null;

    // Lazy single WebGL context state
    this._webglAttempted = false;
    this._webglReady = false;
    this._contextLost = false;
    this._renderer = null;
    this._scene = null;
    this._camera = null;
    this._dpr = 1;
    this._width = 320;
    this._height = 220;

    // Scene hierarchy (owned groups & studio helpers)
    this._stageGroup = null;
    this._turntableGroup = null;
    this._plinthSlot = null;
    this._modelSlot = null;
    this._shadowTexture = null;
    this._shadowMesh = null;
    this._auraTexture = null;
    this._auraMesh = null;
    this._biomeAuraColor = new THREE.Color(DEFAULT_AURA_HEX);
    this._tmpAuraColor = new THREE.Color(DEFAULT_AURA_HEX);

    // Studio lights
    this._keyLight = null;
    this._hemiLight = null;
    this._fillLight = null;
    this._rimLight = null;
    this._nightGlowLight = null;

    // Active landmark & biome metadata
    this._landmark = null;
    this._country = null;
    this._currentBiome = null;
    this._pendingHydrateOpts = null;
    this._hasHydratedModel = false;
    this._nightMaterials = [];
    this._plinthBounds = { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
    this._modelBounds = { topY: 0.30, radius: 0.11 };
    this._modelMeta = {
      modelId: null,
      archetype: null,
      label: '',
      isBespoke: false
    };

    // Night / Moonlit toggle state
    this._nightMode = Boolean(opts.nightMode);
    this._nightTarget = this._nightMode ? 1 : 0;
    this._nightBlend = this._nightTarget;

    // Camera auto-framing state
    this._camCurDist = 1.10;
    this._camTargetDist = 1.10;
    this._camCurTargetY = 0.11;
    this._camTargetTargetY = 0.11;
    this._camTransitionActive = false;

    // Turntable rotation & inertia state
    this._turntableYaw = HERO_SHOWCASE_YAW;
    this._yawVelocity = 0;
    this._autoRotateBlend = 1;
    this._autoRotateResumeAt = 0;
    this._pulsePhase = 0;

    // Entrance spring-pop & tap bounce state
    this._popAnim = { active: false, startMs: 0, durationMs: POP_DURATION_MS };
    this._bounceAnim = { active: false, startMs: 0, durationMs: BOUNCE_DURATION_MS };

    // Touch & pointer gesture state
    this._activePointerId = null;
    this._activePointerType = 'mouse';
    this._pointerCaptured = false;
    this._isPointerDown = false;
    this._dragMode = 'none'; // 'none' | 'pending' | 'horizontal' | 'vertical'
    this._startX = 0;
    this._startY = 0;
    this._lastX = 0;
    this._lastY = 0;
    this._totalTravel = 0;
    this._downTimeMs = 0;
    this._lastMoveTimeMs = 0;

    // Observers & rAF loop state
    this._resizeObserver = null;
    this._intersectionObserver = null;
    this._rafId = null;
    this._lastStepMs = 0;
    this._lastRenderMs = 0;
    this._lastRafMs = 0;
    this._lastRafGapMs = 0;
    this._contentionUntilMs = 0;
    this._globeMotionUntilMs = 0;
    this._globeMovingExplicit = false;
    this._lastGlobeCamLat = NaN;
    this._lastGlobeCamLon = NaN;
    this._lastGlobeCamDist = NaN;
    this._needsRender = true;

    // Pre-bound handlers
    this._onRaf = this._onRaf.bind(this);
    this._onVisibilityChange = this._onVisibilityChange.bind(this);
    this._onWindowResize = this._onWindowResize.bind(this);
    this._onExternalGlobeActivity = this._onExternalGlobeActivity.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onPointerCancel = this._onPointerCancel.bind(this);
    this._onLostPointerCapture = this._onLostPointerCapture.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onContextLost = this._onContextLost.bind(this);
    this._onContextRestored = this._onContextRestored.bind(this);
  }

  // ---------------------------------------------------------------------------
  // Public Lifecycle & Control API
  // ---------------------------------------------------------------------------

  mount(containerEl) {
    if (this._disposed || !containerEl) return this;

    const isSameContainer = this._mounted && this._containerEl === containerEl;
    if (!isSameContainer && this._mounted) {
      this._detachObservers();
      this._detachDomFromContainer();
      this._cancelActiveDrag();
    }

    this._containerEl = containerEl;
    this._mounted = true;

    const webglOk = this._ensureRenderer();

    if (webglOk && this._renderer) {
      this._removeFallbackEl();
      const canvas = this._renderer.domElement;
      if (canvas.parentNode !== containerEl) {
        containerEl.insertBefore(canvas, containerEl.firstChild || null);
      }
      this._measureAndResize(true, true);

      // Hydrate any landmark queued before initial mount
      if (this._pendingHydrateOpts) {
        const queued = this._pendingHydrateOpts;
        this._pendingHydrateOpts = null;
        this._buildSceneForCurrentLandmark(queued);
      }
    } else {
      this._renderFallbackBadge();
    }

    this._attachObservers(containerEl);

    if (typeof document !== 'undefined') {
      this._pageHidden = Boolean(document.hidden);
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
      document.addEventListener('visibilitychange', this._onVisibilityChange, { passive: true });
    }

    // Assume visible initially when mounted into an active container until IntersectionObserver reports otherwise
    this._inView = this._estimateInitialVisibility(containerEl);
    this._needsRender = true;

    if (this._webglReady && !this._contextLost) {
      this._applyLighting(this._nightBlend);
      this._applyNightMaterials(this._nightBlend);
      this._applyCamera(true);
      // Avoid a redundant synchronous WebGL draw of an empty stage right before setLandmark() runs
      if (this._hasHydratedModel) {
        this._renderOnceNow();
      }
    }

    this._syncLoopState();
    return this;
  }

  unmount() {
    if (!this._mounted) return this;

    this._cancelActiveDrag();
    this._detachObservers();
    this._detachDomFromContainer();

    // Restore pooled shared materials so Dossier night-mode glow never leaks when closed
    this._restoreNightMaterialsToBase();

    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }

    this._containerEl = null;
    this._mounted = false;
    this._inView = false;
    this._stopLoop();
    return this;
  }

  setLandmark(landmark, country, opts = {}) {
    if (this._disposed) return this;

    this._landmark = landmark || null;
    this._country = country || null;
    this._needsRender = true;

    const animatePop = opts.animatePop !== false;
    const hasExplicitNight = typeof opts.nightMode === 'boolean';

    if (hasExplicitNight) {
      if (!this._hasHydratedModel) {
        // Snap immediately before first paint so there is no daylight flash when opening in night mode
        this._nightMode = opts.nightMode;
        this._nightTarget = this._nightMode ? 1 : 0;
        this._nightBlend = this._nightTarget;
      } else {
        this.setNightMode(opts.nightMode);
      }
    }

    // Always keep metadata up to date immediately (even before mount / in fallback mode)
    this._modelMeta = safeModelInfo(this._landmark, this._country);

    if (!this._webglReady) {
      this._pendingHydrateOpts = { animatePop };
      if (this._mounted && this._webglAttempted) {
        this._renderFallbackBadge();
      }
      return this;
    }

    this._pendingHydrateOpts = null;
    this._buildSceneForCurrentLandmark({ animatePop });

    // Selecting a country or landmark usually triggers a ~750-1150ms main globe flyTo;
    // once the 360ms spring-pop finishes, keep passive idle renders throttled while the globe settles.
    const flyUntil = performance.now() + GLOBE_FLY_HOLD_MS;
    if (flyUntil > this._globeMotionUntilMs) {
      this._globeMotionUntilMs = flyUntil;
    }

    if (this._mounted && !this._contextLost) {
      this._renderOnceNow();
      this._syncLoopState();
    }

    return this;
  }

  setNightMode(isNight) {
    if (this._disposed) return this;

    const next = Boolean(isNight);
    this._nightMode = next;
    this._nightTarget = next ? 1 : 0;

    if (!this._mounted || !this._webglReady) {
      // If unmounted or not yet initialized, snap blend cleanly so next mount opens in the requested mood
      this._nightBlend = this._nightTarget;
      if (this._webglReady && !this._contextLost) {
        this._applyLighting(this._nightBlend);
        this._applyNightMaterials(this._nightBlend);
      }
      if (this._fallbackEl) {
        this._fallbackEl.dataset.nightMode = next ? 'true' : 'false';
      }
      return this;
    }

    this._needsRender = true;
    this._syncLoopState();
    return this;
  }

  triggerBounce() {
    if (this._disposed) return this;

    const now = performance.now();
    this._bounceAnim.active = true;
    this._bounceAnim.startMs = now;
    this._bounceAnim.durationMs = BOUNCE_DURATION_MS;
    this._needsRender = true;

    if (this._fallbackEl && typeof this._fallbackEl.animate === 'function') {
      try {
        this._fallbackEl.animate(
          [
            { transform: 'scale(1, 1)' },
            { transform: 'scale(0.95, 1.12)', offset: 0.32 },
            { transform: 'scale(1.02, 0.96)', offset: 0.68 },
            { transform: 'scale(1, 1)' }
          ],
          { duration: BOUNCE_DURATION_MS, easing: 'ease-out' }
        );
      } catch {
        // Ignore Web Animations API unavailability
      }
    }

    this._syncLoopState();
    return this;
  }

  pause() {
    if (this._paused) return this;
    this._paused = true;
    this._cancelActiveDrag();
    this._stopLoop();
    return this;
  }

  resume() {
    if (this._disposed || !this._paused) return this;
    this._paused = false;
    this._lastStepMs = performance.now();
    this._needsRender = true;
    this._syncLoopState();
    return this;
  }

  setGlobeMoving(isMoving) {
    this._globeMovingExplicit = Boolean(isMoving);
    if (this._globeMovingExplicit) {
      const until = performance.now() + GLOBE_INTERACT_HOLD_MS;
      if (until > this._globeMotionUntilMs) {
        this._globeMotionUntilMs = until;
      }
    }
    return this;
  }

  getStats() {
    const active = Boolean(
      this._rafId !== null &&
      this._mounted &&
      !this._paused &&
      this._inView &&
      !this._pageHidden &&
      this._webglReady &&
      !this._contextLost &&
      !this._disposed
    );
    return {
      mounted: Boolean(this._mounted),
      active,
      modelId: this._modelMeta.modelId || null,
      archetype: this._modelMeta.archetype || null,
      label: this._modelMeta.label || '',
      isBespoke: Boolean(this._modelMeta.isBespoke),
      webglReady: Boolean(this._webglReady && !this._contextLost),
      nightMode: Boolean(this._nightMode),
      dpr: this._dpr,
      yaw: Math.round((this._turntableYaw || 0) * 1000) / 1000
    };
  }

  dispose() {
    if (this._disposed) return;

    this.unmount();

    // Restore pooled night materials cleanly before detaching (NEVER dispose shared assets!)
    this._restoreNightMaterialsToBase();
    this._clearGroupChildren(this._modelSlot);
    this._clearGroupChildren(this._plinthSlot);

    // Dispose ONLY studio assets privately owned by this viewer
    this._keyLight?.shadow.dispose();
    if (this._shadowMesh) {
      this._shadowMesh.geometry?.dispose?.();
      this._shadowMesh.material?.dispose?.();
      this._shadowMesh = null;
    }
    if (this._shadowTexture) {
      this._shadowTexture.dispose?.();
      this._shadowTexture = null;
    }
    if (this._auraMesh) {
      this._auraMesh.geometry?.dispose?.();
      this._auraMesh.material?.dispose?.();
      this._auraMesh = null;
    }
    if (this._auraTexture) {
      this._auraTexture.dispose?.();
      this._auraTexture = null;
    }

    if (this._renderer) {
      const dom = this._renderer.domElement;
      if (dom) {
        dom.removeEventListener('pointerdown', this._onPointerDown);
        dom.removeEventListener('pointermove', this._onPointerMove);
        dom.removeEventListener('pointerup', this._onPointerUp);
        dom.removeEventListener('pointercancel', this._onPointerCancel);
        dom.removeEventListener('lostpointercapture', this._onLostPointerCapture);
        dom.removeEventListener('keydown', this._onKeyDown);
        dom.removeEventListener('webglcontextlost', this._onContextLost);
        dom.removeEventListener('webglcontextrestored', this._onContextRestored);
      }
      try {
        this._renderer.dispose();
      } catch {
        // Ignore teardown error on lost context
      }
      this._renderer = null;
    }

    this._removeFallbackEl();

    this._scene = null;
    this._camera = null;
    this._stageGroup = null;
    this._turntableGroup = null;
    this._plinthSlot = null;
    this._modelSlot = null;
    this._keyLight = null;
    this._hemiLight = null;
    this._fillLight = null;
    this._rimLight = null;
    this._nightGlowLight = null;
    this._nightMaterials = [];
    this._landmark = null;
    this._country = null;
    this._currentBiome = null;
    this._pendingHydrateOpts = null;
    this._webglReady = false;
    this._contextLost = false;
    this._disposed = true;

    if (_sharedDioramaInstance === this) {
      _sharedDioramaInstance = null;
    }
  }
}

// The public viewer owns one lifecycle and one WebGL context. These
// methods operate on that same instance, including bound event callbacks.
Object.assign(LandmarkDioramaViewer.prototype, studioMethods, controlsMethods, animationMethods);

/**
 * Returns the app-wide singleton LandmarkDioramaViewer so exactly ONE lazy
 * WebGL context is allocated for the Dossier turntable across all countries.
 */
export function getSharedLandmarkDiorama() {
  if (!_sharedDioramaInstance || _sharedDioramaInstance._disposed) {
    _sharedDioramaInstance = new LandmarkDioramaViewer();
  }
  return _sharedDioramaInstance;
}

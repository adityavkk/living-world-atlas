// Interactive 3D Miniature Landmark Turntable Viewer for Living World Atlas.
// Renders a museum-grade studio diorama of the selected country/landmark inside
// the Dossier drawer & bottom sheet using ONE persistent shared WebGL context
// (iPadOS Safari safe), biome-matched plinth, smooth day/moonlit lighting toggle,
// iPad-first horizontal-spin / vertical-scroll touch handling, spring-pop entrance,
// tap bounce, and zero background GPU cost via IntersectionObserver + ResizeObserver
// + document visibility gating.

import * as THREE from 'three';
import { batchTurntable } from '../globe/models/batching.js';
import {
  createLandmarkModel,
  createBiomePlinth,
  resolveLandmarkPlinthBiome,
  getLandmarkModelInfo
} from '../globe/landmark-models.js';

// Remember each pooled material's authored daytime emissiveIntensity on first sight
// so night-mode glowing ramps never permanently mutate shared assets from landmark-models.js.
const BASE_EMISSIVE_INTENSITY = new WeakMap();

const DEG2RAD = Math.PI / 180;
const CAMERA_FOV = 34;
const CAMERA_ELEVATION_RAD = Math.PI / 7.5; // Reveal courtyards, riverbeds and planted terraces.
const SIN_ELEV = Math.sin(CAMERA_ELEVATION_RAD);
const COS_ELEV = Math.cos(CAMERA_ELEVATION_RAD);
const TAN_HALF_FOV_Y = Math.tan((CAMERA_FOV * 0.5) * DEG2RAD);

const DEFAULT_PLINTH_RADIUS = 0.205;
const DEFAULT_PLINTH_BOTTOM_Y = -0.068;

// Warm Museum Gallery Day & Moonlit Night Lighting Palettes (pre-allocated for zero per-frame GC)
const DAY_KEY_COLOR = new THREE.Color(0xfff6e2);
const NIGHT_KEY_COLOR = new THREE.Color(0x9dbbff);
const DAY_HEMI_SKY = new THREE.Color(0xf2f7ff);
const NIGHT_HEMI_SKY = new THREE.Color(0x5875a9);
const DAY_HEMI_GROUND = new THREE.Color(0xbd9677);
const NIGHT_HEMI_GROUND = new THREE.Color(0x463c50);
const DAY_FILL_COLOR = new THREE.Color(0xd8e8ff);
const NIGHT_FILL_COLOR = new THREE.Color(0x7894ce);
const DAY_RIM_COLOR = new THREE.Color(0xffe1a8);
const NIGHT_RIM_COLOR = new THREE.Color(0x7aa8f5);
const NIGHT_AURA_TINT = new THREE.Color(0x7aa8f5);

const BIOME_AURA_COLORS = {
  tropical: 0x34d399,
  desert: 0xf5b962,
  savanna: 0xe8b04b,
  alpine: 0x8ec5ff,
  temperate: 0x7dd3a8,
  boreal: 0x67d0c4,
  mediterranean: 0xf0c27b,
  island: 0x38d9c0,
  steppe: 0xdcb879,
  arctic: 0x93d5ff
};

const DEFAULT_AURA_HEX = 0xe5b869;

const POP_DURATION_MS = 360;
const BOUNCE_DURATION_MS = 460;
const DIORAMA_DPR_CAP = 1.25; // Crisp 1.25x MSAA on Desktop & iPad Pro 13" (>=1024px): ~61% less fillrate vs DPR 2
const DIORAMA_DPR_CAP_COMPACT = 1.35; // Slightly higher cap on compact screens (<1024px)
const COMPACT_VIEWPORT_BREAKPOINT = 1024;
const IDLE_FRAME_INTERVAL_MS = 0; // Follow display refresh while the globe has frame time to spare.
const CONTENTION_RAF_GAP_MS = 17.5; // Main frame delta > 17.5ms (< 57.1 FPS) triggers immediate GPU contention backoff
const CONTENTION_IDLE_INTERVAL_MS = 32; // Back off passive spin during camera flights or GPU contention.
const CONTENTION_HOLD_MS = 650; // Hysteresis window so backoff persists across skipped frames until 60 FPS locks in
const GLOBE_FLY_HOLD_MS = 1300; // Matches main globe flyToLatLon duration after country/landmark selection
const GLOBE_INTERACT_HOLD_MS = 900; // Covers main globe drag/wheel + inertia settle
const INERTIA_DAMPING = 4.2;
const NIGHT_TRANSITION_SPEED = 3.2; // ~350–450ms smooth studio lighting transition
const HERO_SHOWCASE_YAW = -0.32;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function resolveBiomeKey(landmark, country) {
  const raw = country?.biome || country?.primaryBiome || landmark?.biome || 'temperate';
  return resolveLandmarkPlinthBiome(landmark, country, raw);
}

function measurePlinthBounds(plinth) {
  if (!plinth || !plinth.isObject3D) {
    return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
  }
  try {
    plinth.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(plinth);
    if (box.isEmpty()) {
      return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
    }
    const rx = Math.max(Math.abs(box.min.x), Math.abs(box.max.x));
    const rz = Math.max(Math.abs(box.min.z), Math.abs(box.max.z));
    return {
      radius: clamp(Math.max(rx, rz), 0.14, 0.34),
      bottomY: clamp(box.min.y, -0.14, -0.02)
    };
  } catch {
    return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
  }
}

function safeModelInfo(landmark, country) {
  try {
    if (typeof getLandmarkModelInfo === 'function') {
      const info = getLandmarkModelInfo(landmark, country);
      if (info && typeof info === 'object') {
        return {
          modelId: info.modelId || null,
          archetype: info.archetype || null,
          label: info.label || landmark?.name || country?.name || 'Landmark',
          isBespoke: Boolean(info.isBespoke)
        };
      }
    }
  } catch {
    // Fallback cleanly below
  }
  return {
    modelId: null,
    archetype: null,
    label: landmark?.name || country?.name || 'Landmark',
    isBespoke: false
  };
}

/**
 * Generates a soft anti-aliased radial contact-shadow CanvasTexture (128x128).
 * Owned by LandmarkDioramaViewer and disposed in viewer.dispose().
 */
function createContactShadowTexture() {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, size * 0.04, half, half, half);
  grad.addColorStop(0.0, 'rgba(6, 10, 22, 0.54)');
  grad.addColorStop(0.42, 'rgba(6, 10, 22, 0.34)');
  grad.addColorStop(0.74, 'rgba(8, 13, 28, 0.12)');
  grad.addColorStop(1.0, 'rgba(8, 13, 28, 0.0)');

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft glowing museum turntable aura ring CanvasTexture (192x192).
 * Owned by LandmarkDioramaViewer and disposed in viewer.dispose().
 */
function createPlinthAuraTexture() {
  if (typeof document === 'undefined') return null;
  const size = 192;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, size * 0.18, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
  grad.addColorStop(0.50, 'rgba(255, 255, 255, 0.06)');
  grad.addColorStop(0.64, 'rgba(255, 255, 255, 0.42)');
  grad.addColorStop(0.69, 'rgba(255, 255, 255, 0.72)');
  grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.28)');
  grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.07)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Evaluates the 360ms entrance spring-pop curve: 0.01 -> 1.10 -> 1.0.
 */
function evalSpringPopScale(progress) {
  const t = clamp(progress, 0, 1);
  if (t >= 1) return 1;
  if (t < 0.62) {
    const u = t / 0.62;
    const ease = 1 - Math.pow(1 - u, 3);
    return 0.01 + 1.09 * ease;
  }
  const v = (t - 0.62) / 0.38;
  return 1.0 + 0.10 * Math.cos(v * Math.PI * 1.5) * Math.pow(1 - v, 1.35);
}

/**
 * Evaluates the tap spring-bounce curve: 1.0 -> 1.14 -> 0.96 -> 1.0 (C1-smooth).
 */
function evalBounceScaleY(progress) {
  const t = clamp(progress, 0, 1);
  if (t >= 1) return 1;
  if (t < 0.32) {
    const u = t / 0.32;
    return 1.0 + 0.14 * Math.sin(u * Math.PI * 0.5);
  }
  if (t < 0.68) {
    const u = (t - 0.32) / 0.36;
    return 1.05 + 0.09 * Math.cos(u * Math.PI);
  }
  const u = (t - 0.68) / 0.32;
  return 0.98 - 0.02 * Math.cos(u * Math.PI);
}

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

  // ---------------------------------------------------------------------------
  // Lazy Single WebGL Context & Studio Scene Setup
  // ---------------------------------------------------------------------------

  _computeTargetDpr() {
    if (typeof window === 'undefined') return 1;
    const viewportW = window.innerWidth || COMPACT_VIEWPORT_BREAKPOINT;
    const viewportCap = viewportW >= COMPACT_VIEWPORT_BREAKPOINT
      ? DIORAMA_DPR_CAP
      : DIORAMA_DPR_CAP_COMPACT;
    const cap = this._hasCustomDprMax ? Math.min(this._dprMax, viewportCap) : viewportCap;
    return Math.min(window.devicePixelRatio || 1, cap);
  }

  _ensureRenderer() {
    if (this._renderer && this._webglReady) return true;
    if (this._webglAttempted && !this._webglReady) return false;
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      this._webglAttempted = true;
      this._webglReady = false;
      return false;
    }

    this._webglAttempted = true;

    try {
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        stencil: false,
        powerPreference: 'default'
      });

      this._dpr = this._computeTargetDpr();
      renderer.setPixelRatio(this._dpr);
      renderer.setSize(this._width, this._height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const dom = renderer.domElement;
      dom.className = 'landmark-diorama-canvas';
      dom.style.width = '100%';
      dom.style.height = '100%';
      dom.style.display = 'block';
      dom.style.touchAction = 'pan-y';
      dom.style.userSelect = 'none';
      dom.style.webkitUserSelect = 'none';
      dom.style.webkitTouchCallout = 'none';
      dom.style.cursor = 'grab';
      dom.style.outline = 'none';
      dom.tabIndex = 0;
      dom.setAttribute('role', 'img');
      dom.setAttribute('aria-label', 'Interactive 3D landmark diorama — drag horizontally to rotate, tap to bounce');

      dom.addEventListener('pointerdown', this._onPointerDown, { passive: true });
      dom.addEventListener('pointermove', this._onPointerMove, { passive: true });
      dom.addEventListener('pointerup', this._onPointerUp, { passive: true });
      dom.addEventListener('pointercancel', this._onPointerCancel, { passive: true });
      dom.addEventListener('lostpointercapture', this._onLostPointerCapture, { passive: true });
      dom.addEventListener('keydown', this._onKeyDown);
      dom.addEventListener('webglcontextlost', this._onContextLost, false);
      dom.addEventListener('webglcontextrestored', this._onContextRestored, false);

      this._renderer = renderer;
      this._initStudioScene();
      this._webglReady = true;
      this._contextLost = false;
      return true;
    } catch {
      this._renderer = null;
      this._webglReady = false;
      this._contextLost = false;
      return false;
    }
  }

  _initStudioScene() {
    this._scene = new THREE.Scene();

    const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
    this._camera = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 20);

    // Warm museum gallery lighting rig (key + luminous hemisphere + cool front-fill + golden rim)
    this._keyLight = new THREE.DirectionalLight(0xfff6e2, 2.0);
    this._keyLight.position.set(1.45, 2.25, 1.65);
    this._keyLight.castShadow = true;
    const shadow = this._keyLight.shadow;
    shadow.mapSize.set(512, 512);
    Object.assign(shadow.camera, { left: -0.27, right: 0.27, bottom: -0.27, top: 0.39, near: 2.5, far: 3.6 });
    shadow.camera.updateProjectionMatrix();
    shadow.bias = -0.0003;
    shadow.normalBias = 0.0007;
    this._scene.add(this._keyLight);

    this._hemiLight = new THREE.HemisphereLight(0xf2f7ff, 0xbd9677, 1.15);
    this._scene.add(this._hemiLight);

    this._fillLight = new THREE.DirectionalLight(0xd8e8ff, 0.55);
    this._fillLight.position.set(-1.05, 0.72, 1.85);
    this._scene.add(this._fillLight);

    this._rimLight = new THREE.DirectionalLight(0xffe1a8, 0.72);
    this._rimLight.position.set(-1.35, 1.15, -1.65);
    this._scene.add(this._rimLight);

    // Subtle warm monument spill that gently wakes in moonlit night mode
    this._nightGlowLight = new THREE.PointLight(0xffbe6b, 0, 0.95, 2);
    this._nightGlowLight.position.set(0, 0.13, 0.29);
    this._scene.add(this._nightGlowLight);

    // Diorama stage hierarchy
    this._stageGroup = new THREE.Group();
    this._stageGroup.name = 'diorama-stage';
    this._scene.add(this._stageGroup);

    // Soft glowing ambient plinth aura ring (owned by viewer)
    this._auraTexture = createPlinthAuraTexture();
    const auraGeo = new THREE.PlaneGeometry(1, 1);
    const auraMat = new THREE.MeshBasicMaterial({
      map: this._auraTexture,
      color: this._biomeAuraColor.clone(),
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this._auraMesh = new THREE.Mesh(auraGeo, auraMat);
    this._auraMesh.rotation.x = -Math.PI * 0.5;
    this._auraMesh.position.y = this._plinthBounds.bottomY + 0.006;
    const initAuraScale = this._plinthBounds.radius * 2.95;
    this._auraMesh.scale.set(initAuraScale, initAuraScale, 1);
    this._auraMesh.renderOrder = 0;
    this._stageGroup.add(this._auraMesh);

    // Rotatable turntable holding plinth + shadow + miniature landmark
    this._turntableGroup = new THREE.Group();
    this._turntableGroup.name = 'diorama-turntable';
    this._turntableGroup.rotation.y = this._turntableYaw;
    this._stageGroup.add(this._turntableGroup);

    this._plinthSlot = new THREE.Group();
    this._plinthSlot.name = 'diorama-plinth-slot';
    this._turntableGroup.add(this._plinthSlot);

    // Subtle floating contact shadow ring seated on top of the biome plinth (owned by viewer)
    this._shadowTexture = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: this._shadowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    this._shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    this._shadowMesh.rotation.x = -Math.PI * 0.5;
    this._shadowMesh.position.y = 0.0025;
    this._shadowMesh.scale.set(0.28, 0.28, 1);
    this._shadowMesh.renderOrder = 1;
    this._turntableGroup.add(this._shadowMesh);

    this._modelSlot = new THREE.Group();
    this._modelSlot.name = 'diorama-model-slot';
    this._turntableGroup.add(this._modelSlot);

    this._applyLighting(this._nightBlend);
    this._applyCamera(true);
  }

  // ---------------------------------------------------------------------------
  // Model & Biome Plinth Swapping (Zero Shared-Asset Disposal!)
  // ---------------------------------------------------------------------------

  _clearGroupChildren(group) {
    if (!group) return;
    group.traverse(mesh => {
      if (!mesh.isMesh) return;
      if (!mesh.geometry.userData.sharedAsset) mesh.geometry.dispose();
      if (!mesh.material.userData.sharedAsset) mesh.material.dispose();
    });
    group.clear();
  }

  _restoreNightMaterialsToBase() {
    if (!Array.isArray(this._nightMaterials) || this._nightMaterials.length === 0) return;
    for (const mat of this._nightMaterials) {
      if (!mat || !('emissiveIntensity' in mat)) continue;
      if (BASE_EMISSIVE_INTENSITY.has(mat)) {
        mat.emissiveIntensity = BASE_EMISSIVE_INTENSITY.get(mat);
      }
    }
  }

  _buildSceneForCurrentLandmark({ animatePop = true } = {}) {
    if (!this._webglReady || !this._turntableGroup) return;

    const biome = resolveBiomeKey(this._landmark, this._country);
    const auraHex = BIOME_AURA_COLORS[biome] ?? DEFAULT_AURA_HEX;
    this._biomeAuraColor.setHex(auraHex);

    // 1. Swap biome plinth if biome changed or not yet populated
    if (biome !== this._currentBiome || this._plinthSlot.children.length === 0) {
      this._clearGroupChildren(this._plinthSlot);
      let builtPlinth = null;
      try {
        const plinth = createBiomePlinth(biome, this._country, { detail: 'diorama' });
        if (plinth && plinth.isObject3D) {
          this._plinthSlot.add(batchTurntable(plinth));
          builtPlinth = plinth;
        }
      } catch {
        // Guard against unexpected plinth construction errors
      }
      this._plinthBounds = measurePlinthBounds(builtPlinth);
      if (this._auraMesh) {
        this._auraMesh.position.y = this._plinthBounds.bottomY + 0.006;
        const auraScale = this._plinthBounds.radius * 2.95;
        this._auraMesh.scale.set(auraScale, auraScale, 1);
      }
      this._currentBiome = biome;
    }

    // 2. Restore previous model's pooled night materials before swapping
    this._restoreNightMaterialsToBase();
    this._clearGroupChildren(this._modelSlot);
    this._nightMaterials = [];

    // 3. Create new diorama landmark model via landmark-models.js
    let built = null;
    try {
      built = createLandmarkModel(this._landmark, this._country, { detail: 'diorama' });
    } catch {
      built = null;
    }

    if (built && built.group && built.group.isObject3D) {
      this._modelSlot.add(batchTurntable(built.group));
    }

    const fallbackInfo = safeModelInfo(this._landmark, this._country);
    this._modelMeta = {
      modelId: built?.modelId ?? fallbackInfo.modelId ?? null,
      archetype: built?.archetype ?? fallbackInfo.archetype ?? null,
      label: built?.label || fallbackInfo.label || this._landmark?.name || this._country?.name || 'Landmark',
      isBespoke: Boolean(built?.isBespoke ?? fallbackInfo.isBespoke)
    };

    const topY = Number.isFinite(built?.topY) && built.topY > 0.04 ? built.topY : 0.30;
    const radius = Number.isFinite(built?.radius) && built.radius > 0.02 ? built.radius : 0.11;
    this._modelBounds = { topY, radius };

    // Capture night materials & cache their authored daytime emissiveIntensity once
    if (Array.isArray(built?.nightMaterials)) {
      const seen = new Set();
      for (const mat of built.nightMaterials) {
        if (!mat || seen.has(mat) || !('emissiveIntensity' in mat)) continue;
        seen.add(mat);
        if (!BASE_EMISSIVE_INTENSITY.has(mat)) {
          const baseVal = Number.isFinite(mat.emissiveIntensity) ? mat.emissiveIntensity : 0;
          BASE_EMISSIVE_INTENSITY.set(mat, baseVal);
        }
        this._nightMaterials.push(mat);
      }
    }

    // Scale contact shadow neatly to model footprint while keeping inside the plinth top
    if (this._shadowMesh) {
      const shadowDiameter = clamp(radius * 2.45, 0.16, this._plinthBounds.radius * 1.72);
      this._shadowMesh.scale.set(shadowDiameter, shadowDiameter, 1);
    }

    // Update accessible canvas label with landmark name
    if (this._renderer?.domElement) {
      const title = this._modelMeta.label || 'Landmark';
      this._renderer.domElement.setAttribute(
        'aria-label',
        `${title} 3D miniature diorama — drag horizontally to spin, tap to bounce`
      );
    }

    // Recompute auto-framing for new model dimensions
    const isFirstModel = !this._hasHydratedModel;
    this._hasHydratedModel = true;
    this._updateCameraFramingTarget(isFirstModel);

    // Apply current lighting & night material glow immediately
    this._applyLighting(this._nightBlend);
    this._applyNightMaterials(this._nightBlend);

    // Reset bounce & kick off 360ms spring-pop entrance animation when swapping landmarks
    this._bounceAnim.active = false;
    this._yawVelocity = 0;
    this._turntableYaw = HERO_SHOWCASE_YAW;

    if (animatePop) {
      this._popAnim.active = true;
      this._popAnim.startMs = performance.now();
      this._popAnim.durationMs = POP_DURATION_MS;
      this._modelSlot.scale.set(0.01, 0.01, 0.01);
    } else {
      this._popAnim.active = false;
      this._modelSlot.scale.set(1, 1, 1);
    }

    this._turntableGroup.rotation.y = this._turntableYaw;
    this._needsRender = true;
  }

  // ---------------------------------------------------------------------------
  // Auto-Framing Camera & Museum Studio Lighting
  // ---------------------------------------------------------------------------

  _computeTargetCameraPose() {
    const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
    const topY = clamp(this._modelBounds.topY || 0.30, 0.14, 0.65);
    const radius = clamp(this._modelBounds.radius || 0.11, 0.05, 0.32);
    const plinthRadius = clamp(this._plinthBounds?.radius || DEFAULT_PLINTH_RADIUS, 0.14, 0.34);
    const plinthBottomY = clamp(this._plinthBounds?.bottomY ?? DEFAULT_PLINTH_BOTTOM_Y, -0.14, -0.02);

    // Exact analytical perspective framing so the sculpted monument + museum plinth
    // cleanly fills ~74% of the canvas height (centered with full 1.14x bounce headroom).
    const fillY = 0.74;
    const k = TAN_HALF_FOV_Y * fillY;
    const zTop = radius * 0.22;
    const zBot = plinthRadius;
    const coeffTop = COS_ELEV + k * SIN_ELEV;
    const coeffBot = COS_ELEV - k * SIN_ELEV;

    const idealTargetY = clamp(
      (
        topY * coeffTop +
        plinthBottomY * coeffBot -
        zTop * (SIN_ELEV - k * COS_ELEV) -
        zBot * (SIN_ELEV + k * COS_ELEV)
      ) / (coeffTop + coeffBot),
      -0.04,
      0.28
    );

    const distY = ((topY - idealTargetY) * coeffTop - zTop * (SIN_ELEV - k * COS_ELEV)) / k;

    // When the look-at point is clamped, the near edge can constrain the
    // distance more than the summit, especially for low-lying terrain.
    const distBottom = ((idealTargetY - plinthBottomY) * coeffBot + zBot * (SIN_ELEV + k * COS_ELEV)) / k;

    // Horizontal safety framing for narrower stages so plinth & wide facades never clip sideways
    const halfWidth = Math.max(plinthRadius * 1.08, radius * 1.18);
    const tanHalfFovX = TAN_HALF_FOV_Y * Math.max(aspect, 0.55);
    const fillX = 0.78;
    const distX = halfWidth / (tanHalfFovX * fillX) + plinthRadius * COS_ELEV * 0.35;

    const idealDist = clamp(Math.max(distY, distBottom, distX), 0.62, 1.85);
    return { dist: idealDist, targetY: idealTargetY };
  }

  _updateCameraFramingTarget(snapImmediately = false) {
    const { dist: idealDist, targetY: idealTargetY } = this._computeTargetCameraPose();

    this._camTargetDist = idealDist;
    this._camTargetTargetY = idealTargetY;

    if (snapImmediately) {
      this._camCurDist = idealDist;
      this._camCurTargetY = idealTargetY;
      this._camTransitionActive = false;
      this._applyCamera(true);
    } else {
      this._camTransitionActive =
        Math.abs(this._camCurDist - idealDist) > 0.002 ||
        Math.abs(this._camCurTargetY - idealTargetY) > 0.002;
    }
  }

  _applyCamera(updateProjection = false) {
    if (!this._camera) return;

    if (updateProjection) {
      const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
      if (Math.abs(this._camera.aspect - aspect) > 1e-4) {
        this._camera.aspect = aspect;
        this._camera.updateProjectionMatrix();
      }
    }

    const d = this._camCurDist;
    const targetY = this._camCurTargetY;
    this._camera.position.set(0, targetY + d * SIN_ELEV, d * COS_ELEV);
    this._camera.lookAt(0, targetY, 0);
  }

  _applyLighting(blend) {
    const t = clamp(blend, 0, 1);

    if (this._keyLight) {
      this._keyLight.color.copy(DAY_KEY_COLOR).lerp(NIGHT_KEY_COLOR, t);
      this._keyLight.intensity = lerp(2.35, 1.1, t);
    }

    if (this._hemiLight) {
      this._hemiLight.color.copy(DAY_HEMI_SKY).lerp(NIGHT_HEMI_SKY, t);
      this._hemiLight.groundColor.copy(DAY_HEMI_GROUND).lerp(NIGHT_HEMI_GROUND, t);
      this._hemiLight.intensity = lerp(1.15, 0.62, t);
    }

    if (this._fillLight) {
      this._fillLight.color.copy(DAY_FILL_COLOR).lerp(NIGHT_FILL_COLOR, t);
      this._fillLight.intensity = lerp(0.48, 0.36, t);
    }

    if (this._rimLight) {
      this._rimLight.color.copy(DAY_RIM_COLOR).lerp(NIGHT_RIM_COLOR, t);
      this._rimLight.intensity = lerp(1.22, 1.05, t);
    }

    if (this._nightGlowLight) {
      const hasGlowingWindows = this._nightMaterials.length > 0;
      this._nightGlowLight.intensity = t * (hasGlowingWindows ? 0.012 : 0.002);
    }

    if (this._renderer) {
      this._renderer.toneMappingExposure = lerp(1.12, 1.16, t);
    }

    if (this._auraMesh?.material) {
      this._tmpAuraColor.copy(this._biomeAuraColor).lerp(NIGHT_AURA_TINT, t * 0.45);
      this._auraMesh.material.color.copy(this._tmpAuraColor);
      const pulse = 1 + 0.06 * Math.sin(this._pulsePhase);
      this._auraMesh.material.opacity = lerp(0.34, 0.48, t) * pulse;
    }
  }

  _applyNightMaterials(blend) {
    if (!this._nightMaterials.length) return;
    const t = clamp(blend, 0, 1);
    for (const mat of this._nightMaterials) {
      if (!mat || !('emissiveIntensity' in mat)) continue;
      const base = BASE_EMISSIVE_INTENSITY.has(mat) ? BASE_EMISSIVE_INTENSITY.get(mat) : 0;
      const nightTarget = Math.max(base, mat.userData.nightEmissive ?? 1.15);
      mat.emissiveIntensity = lerp(base, nightTarget, t);
    }
  }

  // ---------------------------------------------------------------------------
  // Resize, Visibility & Intersection Observers (Zero Background GPU Cost)
  // ---------------------------------------------------------------------------

  _estimateInitialVisibility(containerEl) {
    if (!containerEl || typeof window === 'undefined') return true;
    try {
      const rect = containerEl.getBoundingClientRect();
      // If layout hasn't settled yet (0x0 during drawer open), allow initial mount paint
      if (rect.width === 0 && rect.height === 0) return true;
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      return rect.bottom > 0 && rect.top < vh && rect.right > 0 && rect.left < vw;
    } catch {
      return true;
    }
  }

  _attachObservers(containerEl) {
    this._detachObservers();

    if (typeof ResizeObserver === 'function') {
      this._resizeObserver = new ResizeObserver((entries) => {
        if (this._disposed || !this._mounted) return;
        const entry = entries[entries.length - 1];
        const w = entry?.contentRect?.width;
        const h = entry?.contentRect?.height;
        if (Number.isFinite(w) && Number.isFinite(h) && w >= 2 && h >= 2) {
          this._applyResize(Math.round(w), Math.round(h));
        } else {
          this._measureAndResize(false);
        }
      });
      this._resizeObserver.observe(containerEl);
    }

    if (typeof IntersectionObserver === 'function') {
      this._intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (this._disposed || !this._mounted) return;
          const entry = entries[entries.length - 1];
          if (!entry) return;
          const visible = entry.isIntersecting && entry.intersectionRatio > 0;
          if (visible !== this._inView) {
            this._inView = visible;
            if (visible) {
              this._lastStepMs = performance.now();
              this._needsRender = true;
            }
            this._syncLoopState();
          }
        },
        { threshold: [0, 0.02] }
      );
      this._intersectionObserver.observe(containerEl);
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this._onWindowResize, { passive: true });
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this._onExternalGlobeActivity, { passive: true, capture: true });
      document.addEventListener('pointermove', this._onExternalGlobeActivity, { passive: true, capture: true });
      document.addEventListener('wheel', this._onExternalGlobeActivity, { passive: true, capture: true });
    }
  }

  _detachObservers() {
    if (this._resizeObserver) {
      try {
        this._resizeObserver.disconnect();
      } catch {
        // Ignore
      }
      this._resizeObserver = null;
    }
    if (this._intersectionObserver) {
      try {
        this._intersectionObserver.disconnect();
      } catch {
        // Ignore
      }
      this._intersectionObserver = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this._onWindowResize);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this._onExternalGlobeActivity, { capture: true });
      document.removeEventListener('pointermove', this._onExternalGlobeActivity, { capture: true });
      document.removeEventListener('wheel', this._onExternalGlobeActivity, { capture: true });
    }
  }

  _onWindowResize() {
    if (this._disposed || !this._mounted) return;
    if (!this._resizeObserver) {
      this._measureAndResize(false);
    } else {
      // Re-evaluate smart DPR cap on orientation/viewport breakpoint changes without DOM layout reads
      this._applyResize(this._width, this._height, false);
    }
  }

  _onExternalGlobeActivity(event) {
    if (this._disposed || !this._mounted) return;
    // Only throttle passive spins for drags (button pressed/touch) or wheel zooms outside our diorama container
    if (event.type === 'pointermove' && event.buttons === 0 && event.pointerType !== 'touch') {
      return;
    }
    const target = event.target;
    if (this._containerEl && target && typeof this._containerEl.contains === 'function' && this._containerEl.contains(target)) {
      return;
    }
    const until = performance.now() + GLOBE_INTERACT_HOLD_MS;
    if (until > this._globeMotionUntilMs) {
      this._globeMotionUntilMs = until;
    }
  }

  _measureAndResize(snapCamera = false, deferRender = false) {
    if (!this._containerEl) return;
    const rect = this._containerEl.getBoundingClientRect();
    const w = Math.round(rect.width || this._containerEl.clientWidth || 0);
    const h = Math.round(rect.height || this._containerEl.clientHeight || 0);
    if (w >= 2 && h >= 2) {
      this._applyResize(w, h, snapCamera, deferRender);
    }
  }

  _applyResize(width, height, snapCamera = false, deferRender = false) {
    const nextW = Math.max(2, Math.round(width));
    const nextH = Math.max(2, Math.round(height));
    const nextDpr = this._computeTargetDpr();

    const changed = nextW !== this._width || nextH !== this._height || nextDpr !== this._dpr;
    if (!changed) return;

    this._width = nextW;
    this._height = nextH;
    this._dpr = nextDpr;

    if (this._renderer && this._webglReady && !this._contextLost) {
      this._renderer.setPixelRatio(this._dpr);
      this._renderer.setSize(this._width, this._height, false);
    }

    this._updateCameraFramingTarget(snapCamera);
    this._applyCamera(true);
    this._needsRender = true;

    if (!deferRender && this._mounted && this._inView && !this._paused && !this._pageHidden && !this._contextLost) {
      this._renderOnceNow();
      this._syncLoopState();
    }
  }

  _onVisibilityChange() {
    if (typeof document === 'undefined') return;
    this._pageHidden = Boolean(document.hidden);
    if (this._pageHidden) {
      this._cancelActiveDrag();
      this._stopLoop();
    } else {
      this._lastStepMs = performance.now();
      this._needsRender = true;
      this._syncLoopState();
    }
  }

  // ---------------------------------------------------------------------------
  // WebGL Context Loss & Restore
  // ---------------------------------------------------------------------------

  _onContextLost(event) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    this._contextLost = true;
    this._cancelActiveDrag();
    this._stopLoop();
  }

  _onContextRestored() {
    if (this._disposed || !this._renderer) return;
    this._contextLost = false;
    this._dpr = this._computeTargetDpr();
    this._renderer.setPixelRatio(this._dpr);
    this._renderer.setSize(this._width, this._height, false);
    this._renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this._renderer.outputColorSpace = THREE.SRGBColorSpace;
    this._renderer.setClearColor(0x000000, 0);
    this._renderer.shadowMap.enabled = true;
    this._renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    if (this._shadowTexture) this._shadowTexture.needsUpdate = true;
    if (this._auraTexture) this._auraTexture.needsUpdate = true;

    this._applyLighting(this._nightBlend);
    this._applyNightMaterials(this._nightBlend);
    this._applyCamera(true);
    this._needsRender = true;
    this._lastStepMs = performance.now();
    this._syncLoopState();
  }

  // ---------------------------------------------------------------------------
  // iPad-First Touch & Mouse Turntable Interaction
  // ---------------------------------------------------------------------------

  _onPointerDown(event) {
    if (this._disposed || !this._mounted || this._paused) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    // Multi-touch (e.g., pinch zoom) cancels single-finger turntable drag immediately
    if (this._activePointerId !== null && this._activePointerId !== event.pointerId) {
      this._cancelActiveDrag({ zeroVelocity: true });
      return;
    }

    const now = performance.now();
    this._activePointerId = event.pointerId;
    this._activePointerType = event.pointerType || 'mouse';
    this._isPointerDown = true;
    this._dragMode = 'pending';
    this._startX = event.clientX;
    this._startY = event.clientY;
    this._lastX = event.clientX;
    this._lastY = event.clientY;
    this._totalTravel = 0;
    this._downTimeMs = now;
    this._lastMoveTimeMs = now;

    // Pause auto-rotation immediately & catch any spinning inertia right under the finger
    this._yawVelocity = 0;
    this._autoRotateBlend = 0;

    // For mouse only, capture immediately so dragging outside the canvas stays silky.
    // For touch, wait until horizontal intent is confirmed so iPadOS pan-y scrolling is never blocked!
    if (this._activePointerType === 'mouse') {
      this._tryCapturePointer(event.pointerId);
    }

    this._needsRender = true;
    this._syncLoopState();
  }

  _onPointerMove(event) {
    if (this._activePointerId === null || event.pointerId !== this._activePointerId) return;

    const now = performance.now();
    const dx = event.clientX - this._lastX;
    const dy = event.clientY - this._lastY;
    this._lastX = event.clientX;
    this._lastY = event.clientY;
    this._totalTravel += Math.hypot(dx, dy);

    if (this._dragMode === 'vertical') return;

    if (this._dragMode === 'pending') {
      const absX = Math.abs(event.clientX - this._startX);
      const absY = Math.abs(event.clientY - this._startY);

      if (this._activePointerType === 'touch') {
        // Yield immediately on vertical scroll intent so iPadOS Safari/Chrome scrolls .dossier-body
        // with 100% native momentum (touch-action: pan-y) and zero pointer capture interference.
        if (absY > 7 && absY >= absX) {
          this._cancelActiveDrag({ zeroVelocity: true });
          this._autoRotateResumeAt = now + 600;
          return;
        }
        // Only lock into horizontal turntable spin when clearly horizontal past dead-zone
        if (absX > 7 && absX > absY * 1.25) {
          this._dragMode = 'horizontal';
          this._tryCapturePointer(event.pointerId);
          if (this._renderer?.domElement) {
            this._renderer.domElement.style.cursor = 'grabbing';
          }
        } else {
          // Ambiguous diagonal beyond 18px still yields cleanly to native scroll
          if (Math.hypot(absX, absY) > 18) {
            this._cancelActiveDrag({ zeroVelocity: true });
            this._autoRotateResumeAt = now + 600;
          } else {
            this._lastMoveTimeMs = now;
          }
          return;
        }
      } else {
        if (Math.max(absX, absY) < 5) {
          this._lastMoveTimeMs = now;
          return;
        }
        this._dragMode = 'horizontal';
        if (this._renderer?.domElement) {
          this._renderer.domElement.style.cursor = 'grabbing';
        }
      }
    }

    // Horizontal turntable spin
    const dt = clamp((now - this._lastMoveTimeMs) / 1000, 0.004, 0.06);
    this._lastMoveTimeMs = now;

    const spanW = Math.max(this._width || 300, 160);
    const deltaYaw = (dx / spanW) * Math.PI * 2.15;
    this._turntableYaw += deltaYaw;

    const instantVel = clamp(deltaYaw / dt, -14, 14);
    this._yawVelocity = lerp(this._yawVelocity, instantVel, 0.55);
    this._needsRender = true;
    this._syncLoopState();
  }

  _onPointerUp(event) {
    if (this._activePointerId === null || event.pointerId !== this._activePointerId) return;

    const now = performance.now();
    const wasTap =
      this._totalTravel < 8 &&
      this._dragMode !== 'vertical' &&
      (now - this._downTimeMs) < 550;

    const wasHorizontal = this._dragMode === 'horizontal';
    const sinceLastMoveMs = now - this._lastMoveTimeMs;

    this._releasePointerCapture();
    this._activePointerId = null;
    this._isPointerDown = false;
    this._dragMode = 'none';
    if (this._renderer?.domElement) {
      this._renderer.domElement.style.cursor = 'grab';
    }

    if (wasTap) {
      this._yawVelocity = 0;
      this._autoRotateResumeAt = now + this._autoRotateResumeDelayMs;
      this.triggerBounce();
      return;
    }

    if (wasHorizontal) {
      // If user held finger stationary before lifting, stop cleanly instead of flinging
      if (sinceLastMoveMs > 90) {
        this._yawVelocity = 0;
      }
      this._autoRotateResumeAt = now + this._autoRotateResumeDelayMs;
    } else {
      this._yawVelocity = 0;
      this._autoRotateResumeAt = now + Math.min(this._autoRotateResumeDelayMs, 1200);
    }

    this._needsRender = true;
    this._syncLoopState();
  }

  _onPointerCancel(event) {
    if (this._activePointerId !== null && event.pointerId !== this._activePointerId) return;
    // When iPadOS/Chrome takes over vertical pan-y scroll, pointercancel fires:
    // reset drag & velocity cleanly so there is ZERO inertia jump.
    this._cancelActiveDrag({ zeroVelocity: true });
    this._autoRotateResumeAt = performance.now() + Math.min(this._autoRotateResumeDelayMs, 1200);
  }

  _onLostPointerCapture() {
    if (this._isPointerDown) {
      this._pointerCaptured = false;
      this._activePointerId = null;
      this._isPointerDown = false;
      this._dragMode = 'none';
      this._yawVelocity = 0;
      if (this._renderer?.domElement) {
        this._renderer.domElement.style.cursor = 'grab';
      }
      this._autoRotateResumeAt = performance.now() + this._autoRotateResumeDelayMs;
    }
  }

  _onKeyDown(event) {
    if (this._disposed || !this._mounted || this._paused) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this._yawVelocity = -2.4;
      this._autoRotateBlend = 0;
      this._autoRotateResumeAt = performance.now() + this._autoRotateResumeDelayMs;
      this._needsRender = true;
      this._syncLoopState();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this._yawVelocity = 2.4;
      this._autoRotateBlend = 0;
      this._autoRotateResumeAt = performance.now() + this._autoRotateResumeDelayMs;
      this._needsRender = true;
      this._syncLoopState();
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.triggerBounce();
    }
  }

  _tryCapturePointer(pointerId) {
    const dom = this._renderer?.domElement;
    if (!dom || typeof dom.setPointerCapture !== 'function') return;
    try {
      dom.setPointerCapture(pointerId);
      this._pointerCaptured = true;
    } catch {
      this._pointerCaptured = false;
    }
  }

  _releasePointerCapture() {
    const dom = this._renderer?.domElement;
    if (this._pointerCaptured && this._activePointerId !== null && dom && typeof dom.releasePointerCapture === 'function') {
      try {
        if (!dom.hasPointerCapture || dom.hasPointerCapture(this._activePointerId)) {
          dom.releasePointerCapture(this._activePointerId);
        }
      } catch {
        // Ignore if pointer already released
      }
    }
    this._pointerCaptured = false;
  }

  _cancelActiveDrag({ zeroVelocity = false } = {}) {
    this._releasePointerCapture();
    this._activePointerId = null;
    this._isPointerDown = false;
    this._dragMode = 'none';
    if (zeroVelocity) {
      this._yawVelocity = 0;
    }
    if (this._renderer?.domElement) {
      this._renderer.domElement.style.cursor = 'grab';
    }
  }

  // ---------------------------------------------------------------------------
  // Animation Loop (Display refresh / adaptive passive spin / 0% When Hidden)
  // ---------------------------------------------------------------------------

  _isHighActivity() {
    return (
      this._isPointerDown ||
      Math.abs(this._yawVelocity) > 0.04 ||
      this._popAnim.active ||
      this._bounceAnim.active ||
      Math.abs(this._nightBlend - this._nightTarget) > 0.002 ||
      this._camTransitionActive ||
      this._needsRender
    );
  }

  _probeExternalGlobeMotion(now) {
    if (typeof window === 'undefined') return false;
    try {
      const voyage = window.__voyageApp;
      if (voyage) {
        if (typeof voyage.getFps === 'function') {
          const fps = voyage.getFps();
          if (Number.isFinite(fps) && fps > 0 && fps < 58.8) {
            const until = now + CONTENTION_HOLD_MS;
            if (until > this._contentionUntilMs) this._contentionUntilMs = until;
            return true;
          }
        }
        if (typeof voyage.getCameraState === 'function') {
          const cam = voyage.getCameraState();
          if (cam && Number.isFinite(cam.lat) && Number.isFinite(cam.lon)) {
            const dist = Number.isFinite(cam.distance) ? cam.distance : 0;
            const moved = Number.isFinite(this._lastGlobeCamLat) && (
              Math.abs(cam.lat - this._lastGlobeCamLat) > 0.015 ||
              Math.abs(cam.lon - this._lastGlobeCamLon) > 0.015 ||
              Math.abs(dist - this._lastGlobeCamDist) > 0.015
            );
            this._lastGlobeCamLat = cam.lat;
            this._lastGlobeCamLon = cam.lon;
            this._lastGlobeCamDist = dist;
            if (moved) {
              const until = now + 500;
              if (until > this._globeMotionUntilMs) this._globeMotionUntilMs = until;
              return true;
            }
          }
        }
      }
    } catch {
      // Never allow external telemetry probe to disrupt rendering
    }
    return false;
  }

  _getIdleRenderIntervalMs(now, rafGapMs = this._lastRafGapMs) {
    if (
      this._globeMovingExplicit ||
      rafGapMs > CONTENTION_RAF_GAP_MS ||
      now < this._contentionUntilMs ||
      now < this._globeMotionUntilMs
    ) {
      return this._contentionIdleIntervalMs;
    }
    return this._idleFrameIntervalMs;
  }

  _canRunLoop() {
    return (
      !this._disposed &&
      this._mounted &&
      !this._paused &&
      this._inView &&
      !this._pageHidden &&
      this._webglReady &&
      !this._contextLost &&
      typeof requestAnimationFrame === 'function'
    );
  }

  _syncLoopState() {
    if (!this._canRunLoop()) {
      this._stopLoop();
      return;
    }

    const shouldSpin = Math.abs(this._autoRotateSpeed) > 1e-4;
    if (!shouldSpin && !this._isHighActivity()) {
      this._stopLoop();
      return;
    }

    if (this._rafId === null) {
      this._lastStepMs = performance.now();
      this._lastRafMs = 0;
      this._lastRafGapMs = 0;
      this._rafId = requestAnimationFrame(this._onRaf);
    }
  }

  _stopLoop() {
    if (this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
    }
    this._rafId = null;
    this._lastRafMs = 0;
    this._lastRafGapMs = 0;
    this._lastGlobeCamLat = NaN;
    this._lastGlobeCamLon = NaN;
    this._lastGlobeCamDist = NaN;
  }

  _onRaf(now) {
    this._rafId = null;
    if (!this._canRunLoop()) return;

    const rafGapMs = this._lastRafMs > 0 ? Math.max(0, now - this._lastRafMs) : 0;
    this._lastRafMs = now;
    this._lastRafGapMs = rafGapMs;

    // Detect even subtle frame-budget contention (dt > 17.5ms) and hold backoff cleanly
    // across skipped vsyncs so the main 3D Globe stays locked at 60.0 FPS.
    if (rafGapMs > CONTENTION_RAF_GAP_MS && rafGapMs < 250) {
      const until = now + CONTENTION_HOLD_MS;
      if (until > this._contentionUntilMs) {
        this._contentionUntilMs = until;
      }
    }

    // Only throttle passive rotation. A drag, bounce or lighting transition
    // always gets the next display frame.
    if (!this._isHighActivity()) {
      const elapsedSinceRender = now - this._lastRenderMs;
      const idleIntervalMs = this._getIdleRenderIntervalMs(now, rafGapMs);
      if (elapsedSinceRender < idleIntervalMs) {
        this._rafId = requestAnimationFrame(this._onRaf);
        return;
      }
      if (
        idleIntervalMs < this._contentionIdleIntervalMs &&
        this._probeExternalGlobeMotion(now) &&
        elapsedSinceRender < this._contentionIdleIntervalMs
      ) {
        this._rafId = requestAnimationFrame(this._onRaf);
        return;
      }
    }

    const dt = clamp((now - this._lastStepMs) / 1000, 0.001, 0.16);
    this._lastStepMs = now;

    this._stepSimulation(now, dt);
    this._renderFrame(now);

    if (Math.abs(this._autoRotateSpeed) > 1e-4 || this._isHighActivity()) {
      this._rafId = requestAnimationFrame(this._onRaf);
    }
  }

  _stepSimulation(now, dt) {
    // 1. Turntable inertia damping & soft auto-rotate resumption
    if (!this._isPointerDown) {
      if (Math.abs(this._yawVelocity) > 0.004) {
        this._turntableYaw += this._yawVelocity * dt;
        this._yawVelocity *= Math.exp(-INERTIA_DAMPING * dt);
        if (Math.abs(this._yawVelocity) < 0.004) {
          this._yawVelocity = 0;
        }
      }

      if (
        Math.abs(this._autoRotateSpeed) > 1e-4 &&
        now >= this._autoRotateResumeAt &&
        Math.abs(this._yawVelocity) < 0.05
      ) {
        this._autoRotateBlend = Math.min(1, this._autoRotateBlend + dt * 1.25);
        const smooth = this._autoRotateBlend * this._autoRotateBlend * (3 - 2 * this._autoRotateBlend);
        this._turntableYaw += this._autoRotateSpeed * smooth * dt;
      } else if (now < this._autoRotateResumeAt) {
        this._autoRotateBlend = 0;
      }
    }

    // Keep yaw bounded cleanly to avoid float precision drift over long sessions
    if (this._turntableYaw > Math.PI * 4 || this._turntableYaw < -Math.PI * 4) {
      this._turntableYaw = this._turntableYaw % (Math.PI * 2);
    }

    // 2. Entrance spring-pop (0.01 -> 1.10 -> 1.0 over 360ms) + subtle showcase settle twist
    let popScale = 1;
    let popYawOffset = 0;
    if (this._popAnim.active) {
      const progress = (now - this._popAnim.startMs) / this._popAnim.durationMs;
      if (progress >= 1) {
        this._popAnim.active = false;
        popScale = 1;
        popYawOffset = 0;
      } else {
        popScale = evalSpringPopScale(progress);
        const rem = 1 - clamp(progress, 0, 1);
        popYawOffset = -0.34 * rem * rem;
      }
    }

    // 3. Tap spring-bounce (scaleY 1.0 -> 1.14 -> 0.96 -> 1.0)
    let bounceScaleY = 1;
    let bounceScaleXZ = 1;
    if (this._bounceAnim.active) {
      const progress = (now - this._bounceAnim.startMs) / this._bounceAnim.durationMs;
      if (progress >= 1) {
        this._bounceAnim.active = false;
        bounceScaleY = 1;
        bounceScaleXZ = 1;
      } else {
        bounceScaleY = evalBounceScaleY(progress);
        bounceScaleXZ = 1 + (1 - bounceScaleY) * 0.40;
      }
    }

    if (this._modelSlot) {
      this._modelSlot.scale.set(
        popScale * bounceScaleXZ,
        popScale * bounceScaleY,
        popScale * bounceScaleXZ
      );
    }

    if (this._turntableGroup) {
      this._turntableGroup.rotation.y = this._turntableYaw + popYawOffset;
    }

    // Subtle reactive contact shadow grounding during spring pop/bounce
    if (this._shadowMesh?.material) {
      const shadowVisibility = clamp(popScale, 0.05, 1.0);
      const liftSoften = 1 - Math.max(0, bounceScaleY - 1) * 1.1;
      this._shadowMesh.material.opacity = 0.72 * shadowVisibility * clamp(liftSoften, 0.75, 1.0);
    }

    // 4. Smooth Day <-> Moonlit Night lighting & window/lantern glow transition
    this._pulsePhase = (this._pulsePhase + dt * 1.65) % (Math.PI * 2);
    const nightDelta = this._nightTarget - this._nightBlend;
    if (Math.abs(nightDelta) > 0.001) {
      const step = Math.min(Math.abs(nightDelta), dt * NIGHT_TRANSITION_SPEED);
      this._nightBlend += Math.sign(nightDelta) * step;
      if (Math.abs(this._nightTarget - this._nightBlend) <= 0.0015) {
        this._nightBlend = this._nightTarget;
      }
      this._applyLighting(this._nightBlend);
      this._applyNightMaterials(this._nightBlend);
    } else if (this._auraMesh?.material) {
      // Gentle living plinth aura shimmer
      const pulse = 1 + 0.06 * Math.sin(this._pulsePhase);
      this._auraMesh.material.opacity = lerp(0.34, 0.48, this._nightBlend) * pulse;
    }

    // 5. Smooth camera auto-framing transition when swapping landmarks or resizing
    if (this._camTransitionActive) {
      const k = 1 - Math.exp(-9.5 * dt);
      this._camCurDist = lerp(this._camCurDist, this._camTargetDist, k);
      this._camCurTargetY = lerp(this._camCurTargetY, this._camTargetTargetY, k);
      if (
        Math.abs(this._camCurDist - this._camTargetDist) <= 0.0015 &&
        Math.abs(this._camCurTargetY - this._camTargetTargetY) <= 0.0015
      ) {
        this._camCurDist = this._camTargetDist;
        this._camCurTargetY = this._camTargetTargetY;
        this._camTransitionActive = false;
      }
      this._applyCamera(false);
    }
  }

  _renderFrame(now) {
    if (!this._renderer || !this._scene || !this._camera || this._contextLost) return;
    try {
      this._renderer.render(this._scene, this._camera);
      this._lastRenderMs = now;
      this._needsRender = false;
    } catch {
      // Swallow transient WebGL state errors cleanly
    }
  }

  _renderOnceNow() {
    if (!this._renderer || !this._scene || !this._camera || this._contextLost) return;
    const now = performance.now();
    this._lastStepMs = now;
    this._stepSimulation(now, 0.001);
    this._renderFrame(now);
  }

  // ---------------------------------------------------------------------------
  // DOM Detachment & Non-WebGL Graceful Fallback Badge
  // ---------------------------------------------------------------------------

  _detachDomFromContainer() {
    const dom = this._renderer?.domElement;
    if (dom && dom.parentNode && dom.parentNode === this._containerEl) {
      dom.parentNode.removeChild(dom);
    }
    if (this._fallbackEl && this._fallbackEl.parentNode && this._fallbackEl.parentNode === this._containerEl) {
      this._fallbackEl.parentNode.removeChild(this._fallbackEl);
    }
  }

  _removeFallbackEl() {
    if (this._fallbackEl && this._fallbackEl.parentNode) {
      this._fallbackEl.parentNode.removeChild(this._fallbackEl);
    }
    this._fallbackEl = null;
  }

  _renderFallbackBadge() {
    if (!this._containerEl || typeof document === 'undefined') return;

    if (!this._fallbackEl) {
      const badge = document.createElement('div');
      badge.className = 'landmark-diorama-fallback';
      badge.style.width = '100%';
      badge.style.height = '100%';
      badge.style.display = 'flex';
      badge.style.flexDirection = 'column';
      badge.style.alignItems = 'center';
      badge.style.justifyContent = 'center';
      badge.style.gap = '6px';
      badge.style.padding = '16px';
      badge.style.boxSizing = 'border-box';
      badge.style.textAlign = 'center';
      badge.style.color = '#f5ecd7';
      badge.style.background = 'radial-gradient(circle at 50% 42%, rgba(229, 184, 105, 0.16), rgba(10, 17, 32, 0.72) 72%)';
      badge.style.borderRadius = 'inherit';
      badge.style.touchAction = 'pan-y';
      this._fallbackEl = badge;
    }

    const label = this._modelMeta.label || this._landmark?.name || this._country?.name || 'Miniature Landmark';
    const sub = this._modelMeta.archetype
      ? `${String(this._modelMeta.archetype).replace(/[_-]+/g, ' ')} • 3D Preview Unavailable`
      : '3D Preview Unavailable';

    this._fallbackEl.dataset.nightMode = this._nightMode ? 'true' : 'false';
    this._fallbackEl.replaceChildren();

    const iconEl = document.createElement('span');
    iconEl.setAttribute('aria-hidden', 'true');
    iconEl.style.fontSize = '28px';
    iconEl.style.lineHeight = '1';
    iconEl.textContent = '🏛';

    const titleEl = document.createElement('strong');
    titleEl.style.fontSize = '13px';
    titleEl.style.fontWeight = '600';
    titleEl.style.letterSpacing = '0.02em';
    titleEl.textContent = label;

    const subEl = document.createElement('span');
    subEl.style.fontSize = '11px';
    subEl.style.opacity = '0.72';
    subEl.textContent = sub;

    this._fallbackEl.append(iconEl, titleEl, subEl);

    if (this._fallbackEl.parentNode !== this._containerEl) {
      this._containerEl.insertBefore(this._fallbackEl, this._containerEl.firstChild || null);
    }
  }
}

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

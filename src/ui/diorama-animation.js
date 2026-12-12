import {
  CONTENTION_RAF_GAP_MS,
  CONTENTION_HOLD_MS,
  INERTIA_DAMPING,
  NIGHT_TRANSITION_SPEED,
  clamp,
  lerp,
  evalSpringPopScale,
  evalBounceScaleY
} from './diorama-settings.js';

export const animationMethods = {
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
  },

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
  },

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
  },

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
  },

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
  },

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
  },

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
  },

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
  },

  _renderFrame(now) {
    if (!this._renderer || !this._scene || !this._camera || this._contextLost) return;
    try {
      this._renderer.render(this._scene, this._camera);
      this._lastRenderMs = now;
      this._needsRender = false;
    } catch {
      // Swallow transient WebGL state errors cleanly
    }
  },

  _renderOnceNow() {
    if (!this._renderer || !this._scene || !this._camera || this._contextLost) return;
    const now = performance.now();
    this._lastStepMs = now;
    this._stepSimulation(now, 0.001);
    this._renderFrame(now);
  },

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
  },

  _removeFallbackEl() {
    if (this._fallbackEl && this._fallbackEl.parentNode) {
      this._fallbackEl.parentNode.removeChild(this._fallbackEl);
    }
    this._fallbackEl = null;
  },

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
};

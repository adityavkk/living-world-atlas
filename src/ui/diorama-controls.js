import * as THREE from 'three';
import { GLOBE_INTERACT_HOLD_MS, clamp, lerp } from './diorama-settings.js';

export const controlsMethods = {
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
  },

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
  },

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
  },

  _onWindowResize() {
    if (this._disposed || !this._mounted) return;
    if (!this._resizeObserver) {
      this._measureAndResize(false);
    } else {
      // Re-evaluate smart DPR cap on orientation/viewport breakpoint changes without DOM layout reads
      this._applyResize(this._width, this._height, false);
    }
  },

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
  },

  _measureAndResize(snapCamera = false, deferRender = false) {
    if (!this._containerEl) return;
    const rect = this._containerEl.getBoundingClientRect();
    const w = Math.round(rect.width || this._containerEl.clientWidth || 0);
    const h = Math.round(rect.height || this._containerEl.clientHeight || 0);
    if (w >= 2 && h >= 2) {
      this._applyResize(w, h, snapCamera, deferRender);
    }
  },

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
  },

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
  },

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
  },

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
  },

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
  },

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
  },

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
  },

  _onPointerCancel(event) {
    if (this._activePointerId !== null && event.pointerId !== this._activePointerId) return;
    // When iPadOS/Chrome takes over vertical pan-y scroll, pointercancel fires:
    // reset drag & velocity cleanly so there is ZERO inertia jump.
    this._cancelActiveDrag({ zeroVelocity: true });
    this._autoRotateResumeAt = performance.now() + Math.min(this._autoRotateResumeDelayMs, 1200);
  },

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
  },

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
  },

  _tryCapturePointer(pointerId) {
    const dom = this._renderer?.domElement;
    if (!dom || typeof dom.setPointerCapture !== 'function') return;
    try {
      dom.setPointerCapture(pointerId);
      this._pointerCaptured = true;
    } catch {
      this._pointerCaptured = false;
    }
  },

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
  },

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
};

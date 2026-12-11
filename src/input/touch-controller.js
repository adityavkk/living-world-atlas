// Universal Desktop & iPad Touch / Pinch / Keyboard Controller for Living World Atlas.
// Features Apple Maps-style logarithmic 2-finger pinch zoom with 1-pole digitizer smoothing,
// clean 1-finger drag cancellation on pinch, 180ms post-pinch lift guard, and tap/double-tap discrimination.

const PINCH_RELEASE_GUARD_MS = 180;
const TAP_MAX_TRAVEL_PX = 12;
const TAP_MAX_TRAVEL_TOUCH_PX = 18;
const TAP_MAX_DURATION_MS = 320;
const TAP_MAX_DURATION_TOUCH_MS = 400;
const DOUBLE_TAP_MAX_DELAY_MS = 360;
const DOUBLE_TAP_MAX_DIST_PX = 40;
const DOUBLE_TAP_MAX_DIST_TOUCH_PX = 52;
const DRAG_ACTIVATION_PX = 2.5;
const DRAG_ACTIVATION_TOUCH_PX = 5.5;
const PINCH_PAN_MAX_JUMP_PX = 48;

function clamp(v, min, max) {
  return v < min ? min : (v > max ? max : v);
}

/**
 * Apple Maps-style logarithmic pinch zoom step with 1-pole digitizer smoothing.
 * When curDist > prevDist (fingers spreading apart), ratio < 1 (zooms closer).
 * When curDist < prevDist (fingers pinching together), ratio > 1 (zooms further).
 *
 * @param {number} prevDist Previous inter-finger pixel distance
 * @param {number} curDist Current inter-finger pixel distance
 * @param {number} [prevSmoothLog=0] Previous smoothed log-ratio state
 * @returns {{ ratio: number, smoothLog: number }}
 */
export function computePinchStep(prevDist, curDist, prevSmoothLog = 0) {
  if (
    !Number.isFinite(prevDist) ||
    !Number.isFinite(curDist) ||
    prevDist <= 0 ||
    curDist <= 0
  ) {
    return { ratio: 1, smoothLog: Number.isFinite(prevSmoothLog) ? prevSmoothLog : 0 };
  }
  const rawLog = clamp(Math.log(prevDist / curDist), -0.24, 0.24);
  const baseSmooth = Number.isFinite(prevSmoothLog) ? prevSmoothLog : 0;
  const smoothLog = baseSmooth * 0.22 + rawLog * 0.78;
  return {
    ratio: Math.exp(smoothLog),
    smoothLog
  };
}

function isEditableTarget(el) {
  if (!el || typeof el !== 'object') return false;
  const tag = (el.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  return false;
}

export class TouchController {
  /**
   * @param {HTMLElement} canvasEl
   * @param {{
   *   onDrag?: (dx: number, dy: number) => void,
   *   onDragStart?: (clientX: number, clientY: number) => void,
   *   onDragMove?: (clientX: number, clientY: number, dx: number, dy: number) => void,
   *   onDragEnd?: () => void,
   *   onPinch?: (ratio: number, midX?: number, midY?: number) => void,
   *   onPinchPan?: (dx: number, dy: number, midX?: number, midY?: number) => void,
   *   onWheel?: (deltaY: number, clientX?: number, clientY?: number) => void,
   *   onTap?: (clientX: number, clientY: number, meta?: { isTouch: boolean }) => void,
   *   onDoubleTap?: (clientX: number, clientY: number, meta?: { isTouch: boolean }) => void,
   *   onHover?: (clientX: number | null, clientY: number | null) => void,
   *   onFirstInteraction?: (meta?: { type: string }) => void,
   *   onKeyAction?: (action: { type: string, [key: string]: any }) => boolean | void
   * }} [callbacks]
   */
  constructor(canvasEl, callbacks = {}) {
    this.canvasEl = canvasEl;
    this.callbacks = callbacks;

    /** @type {Map<number, { id: number, x: number, y: number, startX: number, startY: number, pointerType: string, downTime: number, totalTravel: number, dragStarted: boolean }>} */
    this.pointers = new Map();

    this._wasPinching = false;
    this._arcballActive = false;
    this._prevPinchDist = 0;
    this._prevPinchMidX = null;
    this._prevPinchMidY = null;
    this._smoothPinchLog = 0;
    this._pinchGuardUntil = 0;
    this._tapCandidate = null;
    this._lastTap = null;
    this._firstInteractionFired = false;
    this._disposed = false;

    if (this.canvasEl && this.canvasEl.style) {
      this.canvasEl.style.touchAction = 'none';
    }

    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    this._onPointerCancel = this._handlePointerCancel.bind(this);
    this._onPointerLeave = this._handlePointerLeave.bind(this);
    this._onTouchPrevent = this._handleTouchPrevent.bind(this);
    this._onGesturePrevent = this._handleGesturePrevent.bind(this);
    this._onWheel = this._handleWheel.bind(this);
    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onWindowBlur = this._handleSystemInterrupt.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);

    this._bindEvents();
  }

  _bindEvents() {
    const el = this.canvasEl;
    if (!el) return;

    el.addEventListener('pointerdown', this._onPointerDown);
    el.addEventListener('pointermove', this._onPointerMove);
    el.addEventListener('pointerup', this._onPointerUp);
    el.addEventListener('pointercancel', this._onPointerCancel);
    el.addEventListener('pointerleave', this._onPointerLeave);

    // Non-passive touch & Safari gesture safeguards so iPadOS never hijacks pinch-zoom or scroll
    el.addEventListener('touchstart', this._onTouchPrevent, { passive: false });
    el.addEventListener('touchmove', this._onTouchPrevent, { passive: false });
    el.addEventListener('gesturestart', this._onGesturePrevent, { passive: false });
    el.addEventListener('gesturechange', this._onGesturePrevent, { passive: false });
    el.addEventListener('gestureend', this._onGesturePrevent, { passive: false });

    el.addEventListener('wheel', this._onWheel, { passive: false });
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('blur', this._onWindowBlur);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
  }

  _handleVisibilityChange() {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      this._handleSystemInterrupt();
    } else if (this.pointers.size > 0 || this._wasPinching || this._arcballActive) {
      this._handleSystemInterrupt();
    }
  }

  _handleSystemInterrupt() {
    if (this._disposed) return;
    if (this.canvasEl && typeof this.canvasEl.releasePointerCapture === 'function') {
      for (const ptrId of this.pointers.keys()) {
        try {
          if (this.canvasEl.hasPointerCapture?.(ptrId)) {
            this.canvasEl.releasePointerCapture(ptrId);
          }
        } catch {
          // Ignore synthetic or already-released captures
        }
      }
    }
    this.pointers.clear();
    this._wasPinching = false;
    this._prevPinchDist = 0;
    this._prevPinchMidX = null;
    this._prevPinchMidY = null;
    this._smoothPinchLog = 0;
    this._tapCandidate = null;
    if (this._arcballActive) {
      this._arcballActive = false;
      this.callbacks.onDragEnd?.();
    }
  }

  _handleTouchPrevent(e) {
    if (e.cancelable) {
      e.preventDefault();
    }
  }

  _handleGesturePrevent(e) {
    if (e.cancelable) {
      e.preventDefault();
    }
  }

  _getTwoPointerMetrics() {
    const iter = this.pointers.values();
    const p1 = iter.next().value;
    const p2 = iter.next().value;
    if (!p1 || !p2) return null;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const midX = (p1.x + p2.x) * 0.5;
    const midY = (p1.y + p2.y) * 0.5;
    return { dist, midX, midY };
  }

  _notifyFirstInteraction(type) {
    if (this._firstInteractionFired || this._disposed) return;
    this._firstInteractionFired = true;
    try {
      this.callbacks.onFirstInteraction?.({ type });
    } catch {
      // Never allow UI first-interaction listeners to interrupt pointer/pinch physics
    }
  }

  resetFirstInteraction() {
    this._firstInteractionFired = false;
  }

  _handlePointerDown(e) {
    if (this._disposed) return;
    // Only primary mouse button triggers drag/tap; touch & pen always allowed
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    this._notifyFirstInteraction('pointerdown');

    const now = performance.now();
    try {
      this.canvasEl.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events where pointerId cannot be captured
    }

    const entry = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      pointerType: e.pointerType || 'mouse',
      downTime: now,
      totalTravel: 0,
      dragStarted: false
    };
    this.pointers.set(e.pointerId, entry);

    if (this.pointers.size >= 2) {
      // Transition cleanly into 2-finger pinch: cancel any in-flight 1-finger drag or tap
      if (this._arcballActive) {
        this._arcballActive = false;
        this.callbacks.onDragEnd?.();
      }
      this._wasPinching = true;
      this._tapCandidate = null;
      this._smoothPinchLog = 0;
      const metrics = this._getTwoPointerMetrics();
      this._prevPinchDist = metrics ? metrics.dist : 0;
      this._prevPinchMidX = metrics ? metrics.midX : null;
      this._prevPinchMidY = metrics ? metrics.midY : null;
      for (const ptr of this.pointers.values()) {
        ptr.dragStarted = false;
      }
      return;
    }

    // Single pointer down outside pinch release guard -> eligible for clean tap & arcball anchor
    if (this.pointers.size === 1 && now >= this._pinchGuardUntil) {
      this._tapCandidate = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        pointerType: e.pointerType || 'mouse',
        downTime: now,
        totalTravel: 0
      };
      this._arcballActive = true;
      this.callbacks.onDragStart?.(e.clientX, e.clientY);
    } else {
      this._tapCandidate = null;
    }
  }

  _handlePointerMove(e) {
    if (this._disposed) return;

    // Hover tracking for mouse when no button is pressed
    if (e.pointerType === 'mouse' && e.buttons === 0 && this.pointers.size === 0) {
      this.callbacks.onHover?.(e.clientX, e.clientY);
      return;
    }

    const ptr = this.pointers.get(e.pointerId);
    if (!ptr) return;

    const dx = e.clientX - ptr.x;
    const dy = e.clientY - ptr.y;
    const stepDist = Math.hypot(dx, dy);

    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.totalTravel += stepDist;

    // 2-finger pinch zoom (+ optional gentle 2-finger midpoint pan)
    if (this.pointers.size >= 2) {
      this._wasPinching = true;
      this._tapCandidate = null;
      const metrics = this._getTwoPointerMetrics();
      if (metrics && metrics.dist > 1) {
        if (this._prevPinchDist > 1) {
          const { ratio, smoothLog } = computePinchStep(
            this._prevPinchDist,
            metrics.dist,
            this._smoothPinchLog
          );
          this._smoothPinchLog = smoothLog;
          this._prevPinchDist = metrics.dist;
          this.callbacks.onPinch?.(ratio, metrics.midX, metrics.midY);

          if (
            typeof this.callbacks.onPinchPan === 'function' &&
            this._prevPinchMidX !== null &&
            this._prevPinchMidY !== null
          ) {
            const panDx = metrics.midX - this._prevPinchMidX;
            const panDy = metrics.midY - this._prevPinchMidY;
            const panDist = Math.hypot(panDx, panDy);
            if (panDist > 0.25 && panDist <= PINCH_PAN_MAX_JUMP_PX) {
              this.callbacks.onPinchPan(panDx, panDy, metrics.midX, metrics.midY);
            }
          }
        } else {
          this._prevPinchDist = metrics.dist;
        }
        this._prevPinchMidX = metrics.midX;
        this._prevPinchMidY = metrics.midY;
      }
      return;
    }

    const now = performance.now();

    // Update tap travel tracking (forgiving coarse touch thresholds vs razor-sharp mouse)
    if (this._tapCandidate && this._tapCandidate.id === e.pointerId) {
      this._tapCandidate.totalTravel += stepDist;
      const disp = Math.hypot(
        e.clientX - this._tapCandidate.startX,
        e.clientY - this._tapCandidate.startY
      );
      const tapMaxTravel =
        this._tapCandidate.pointerType === 'touch'
          ? TAP_MAX_TRAVEL_TOUCH_PX
          : TAP_MAX_TRAVEL_PX;
      if (this._tapCandidate.totalTravel >= tapMaxTravel || disp >= tapMaxTravel) {
        this._tapCandidate = null;
      }
    }

    // Suppress 1-finger drag during post-pinch lift guard to avoid sudden jumps
    if (now < this._pinchGuardUntil) {
      return;
    }

    // 1-finger or mouse drag (true arcball onDragStart/onDragMove + legacy onDrag)
    if (!ptr.dragStarted) {
      const dragActivationPx =
        ptr.pointerType === 'touch' ? DRAG_ACTIVATION_TOUCH_PX : DRAG_ACTIVATION_PX;
      if (ptr.totalTravel >= dragActivationPx) {
        ptr.dragStarted = true;
        this._notifyFirstInteraction('drag');
        if (!this._arcballActive) {
          this._arcballActive = true;
          this.callbacks.onDragStart?.(ptr.startX, ptr.startY);
        }
        this.callbacks.onDragMove?.(e.clientX, e.clientY, dx, dy);
        this.callbacks.onDrag?.(dx, dy);
      }
    } else if (dx !== 0 || dy !== 0) {
      this.callbacks.onDragMove?.(e.clientX, e.clientY, dx, dy);
      this.callbacks.onDrag?.(dx, dy);
    }
  }

  _finishPointer(e, isCancel) {
    if (this._disposed) return;

    const prevCount = this.pointers.size;
    const prevEntry = this.pointers.get(e.pointerId);
    const hadPointer = this.pointers.delete(e.pointerId);
    try {
      if (this.canvasEl.hasPointerCapture?.(e.pointerId)) {
        this.canvasEl.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }

    if (!hadPointer) return;

    const now = performance.now();

    // Lifting from 2+ fingers down to 1 (or ending a pinch): arm 180ms guard & re-anchor remaining finger
    if (prevCount >= 2 || this._wasPinching) {
      if (this._arcballActive) {
        this._arcballActive = false;
        this.callbacks.onDragEnd?.();
      }
      this._pinchGuardUntil = now + PINCH_RELEASE_GUARD_MS;
      this._smoothPinchLog = 0;
      this._tapCandidate = null;

      if (this.pointers.size >= 2) {
        const nextMetrics = this._getTwoPointerMetrics();
        this._prevPinchDist = nextMetrics ? nextMetrics.dist : 0;
        this._prevPinchMidX = nextMetrics ? nextMetrics.midX : null;
        this._prevPinchMidY = nextMetrics ? nextMetrics.midY : null;
      } else {
        this._prevPinchDist = 0;
        this._prevPinchMidX = null;
        this._prevPinchMidY = null;
      }

      for (const rem of this.pointers.values()) {
        rem.startX = rem.x;
        rem.startY = rem.y;
        rem.totalTravel = 0;
        rem.dragStarted = false;
      }

      if (this.pointers.size === 0) {
        this._wasPinching = false;
      }
      return;
    }

    if (this._arcballActive) {
      this._arcballActive = false;
      this.callbacks.onDragEnd?.();
    }

    // Clean single-pointer tap vs drag discrimination
    const candidate = this._tapCandidate;
    this._tapCandidate = null;

    if (
      !isCancel &&
      candidate &&
      candidate.id === e.pointerId &&
      now >= this._pinchGuardUntil
    ) {
      const isTouch = (e.pointerType || prevEntry?.pointerType || candidate.pointerType) === 'touch';
      const tapMaxTravel = isTouch ? TAP_MAX_TRAVEL_TOUCH_PX : TAP_MAX_TRAVEL_PX;
      const tapMaxDuration = isTouch ? TAP_MAX_DURATION_TOUCH_MS : TAP_MAX_DURATION_MS;
      const doubleTapMaxDist = isTouch ? DOUBLE_TAP_MAX_DIST_TOUCH_PX : DOUBLE_TAP_MAX_DIST_PX;
      const duration = now - candidate.downTime;
      const disp = Math.hypot(e.clientX - candidate.startX, e.clientY - candidate.startY);
      if (
        candidate.totalTravel < tapMaxTravel &&
        disp < tapMaxTravel &&
        duration < tapMaxDuration
      ) {
        this._notifyFirstInteraction('tap');
        const last = this._lastTap;
        if (
          last &&
          (now - last.time) < DOUBLE_TAP_MAX_DELAY_MS &&
          Math.hypot(e.clientX - last.x, e.clientY - last.y) < doubleTapMaxDist
        ) {
          this._lastTap = null;
          this.callbacks.onDoubleTap?.(e.clientX, e.clientY, { isTouch });
        } else {
          this._lastTap = { time: now, x: e.clientX, y: e.clientY };
          this.callbacks.onTap?.(e.clientX, e.clientY, { isTouch });
        }
      }
    }
  }

  _handlePointerUp(e) {
    this._finishPointer(e, false);
  }

  _handlePointerCancel(e) {
    this._finishPointer(e, true);
  }

  _handlePointerLeave(e) {
    if (this._disposed) return;
    if (e.pointerType === 'mouse' && this.pointers.size === 0) {
      this.callbacks.onHover?.(null, null);
    }
  }

  _handleWheel(e) {
    if (this._disposed) return;
    this._notifyFirstInteraction('wheel');
    if (e.cancelable) {
      e.preventDefault();
    }
    let deltaY = e.deltaY;
    if (e.deltaMode === 1) deltaY *= 18;
    else if (e.deltaMode === 2) deltaY *= 120;
    this.callbacks.onWheel?.(deltaY, e.clientX, e.clientY);
  }

  _handleKeyDown(e) {
    if (this._disposed) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;

    const key = e.key;
    let action = null;

    if (key === 'ArrowLeft') action = { type: 'spin', dx: 1, dy: 0, key };
    else if (key === 'ArrowRight') action = { type: 'spin', dx: -1, dy: 0, key };
    else if (key === 'ArrowUp') action = { type: 'spin', dx: 0, dy: 1, key };
    else if (key === 'ArrowDown') action = { type: 'spin', dx: 0, dy: -1, key };
    else if (key === '+' || key === '=') action = { type: 'zoom', direction: 'in', key };
    else if (key === '-' || key === '_') action = { type: 'zoom', direction: 'out', key };
    else if (key === 'Escape') action = { type: 'escape', key };
    else if (key >= '1' && key <= '8') action = { type: 'pad', index: Number(key) - 1, key };

    if (!action) return;

    if (action.type === 'spin' || action.type === 'zoom') {
      this._notifyFirstInteraction('key');
    }

    const handled = this.callbacks.onKeyAction?.(action);
    if (handled !== false && (action.type === 'spin' || action.type === 'zoom')) {
      e.preventDefault();
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._arcballActive = false;
    this._wasPinching = false;
    this._prevPinchDist = 0;
    this._prevPinchMidX = null;
    this._prevPinchMidY = null;
    this._smoothPinchLog = 0;
    this.pointers.clear();
    this._tapCandidate = null;
    this._lastTap = null;

    const el = this.canvasEl;
    if (el) {
      el.removeEventListener('pointerdown', this._onPointerDown);
      el.removeEventListener('pointermove', this._onPointerMove);
      el.removeEventListener('pointerup', this._onPointerUp);
      el.removeEventListener('pointercancel', this._onPointerCancel);
      el.removeEventListener('pointerleave', this._onPointerLeave);
      el.removeEventListener('touchstart', this._onTouchPrevent);
      el.removeEventListener('touchmove', this._onTouchPrevent);
      el.removeEventListener('gesturestart', this._onGesturePrevent);
      el.removeEventListener('gesturechange', this._onGesturePrevent);
      el.removeEventListener('gestureend', this._onGesturePrevent);
      el.removeEventListener('wheel', this._onWheel);
    }
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('blur', this._onWindowBlur);
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
  }
}

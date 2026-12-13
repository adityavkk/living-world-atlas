// Unified Desktop Keyboard, Canvas Orbit/Pinch/Tap-to-Steer, and iPad Touch
// Virtual Brass Rudder Controller for World Voyage Odyssey.
// Features zero accidental page scrolling, zero text-input hijacking, Apple Maps-style
// logarithmic 2-finger pinch zoom (via computePinchStep), 180ms post-pinch lift guard,
// and camera-relative 360-degree analog touch steering.

import { computePinchStep } from '../input/touch-controller.js';

const PINCH_RELEASE_GUARD_MS = 180;
const TAP_MAX_TRAVEL_PX = 10;
const TAP_MAX_DURATION_MS = 320;
const DRAG_ACTIVATION_PX = 3;
const RUDDER_DEADZONE = 0.12;

const MOVEMENT_CODES = new Set([
  'KeyW',
  'KeyS',
  'KeyA',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Space',
  'KeyE',
  'KeyQ',
  'KeyC',
  'ShiftLeft',
  'ShiftRight'
]);

const SCROLL_PREVENT_CODES = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Space'
]);

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function wrapDeg360(deg) {
  return ((deg % 360) + 360) % 360;
}

function isEditableTarget(el) {
  if (!el || typeof el !== 'object') return false;
  const tag = (el.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  return false;
}

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function detectCoarsePointer() {
  if (typeof window === 'undefined') {
    return false;
  }
  let isCoarse = false;
  try {
    if (typeof window.matchMedia === 'function') {
      isCoarse = Boolean(
        window.matchMedia('(pointer: coarse)')?.matches ||
        window.matchMedia('(hover: none) and (pointer: coarse)')?.matches
      );
    }
  } catch {
    // Ignore matchMedia errors
  }
  const maxTouchPoints =
    typeof navigator !== 'undefined' && Number.isFinite(navigator.maxTouchPoints)
      ? navigator.maxTouchPoints
      : 0;
  return isCoarse || maxTouchPoints > 0;
}

export class VoyageControls {
  /**
   * @param {HTMLElement | null} canvasEl
   * @param {{
   *   onSelectCraft?: (craftId: 'ship' | 'balloon' | 'plane' | 'satellite') => void,
   *   onDockOrExplore?: () => void,
   *   onToggleCameraMode?: () => void,
   *   onToggleFog?: () => void,
   *   onCycleSun?: () => void,
   *   onToggleNight?: () => void,
   *   onToggleLogbook?: () => void,
   *   onToggleVoyages?: () => void,
   *   onToggleMute?: () => void,
   *   onOpenSearch?: () => void,
   *   onEscape?: () => void,
   *   onGlobeTap?: (clientX: number, clientY: number, meta?: { isTouch: boolean }) => void,
   *   onSatelliteTapGlobe?: (clientX: number, clientY: number, isTouch: boolean) => void,
   *   onOrbitDrag?: (dx: number, dy: number) => void,
   *   onOrbitDragStart?: (clientX: number, clientY: number) => void,
   *   onOrbitDragEnd?: () => void,
   *   onOrbitDragStateChange?: (isDragging: boolean) => void,
   *   onZoom?: (ratio: number, clientX?: number, clientY?: number) => void,
   *   onFirstInteraction?: (meta?: { type: string }) => void,
   *   onRudderVisibilityChange?: (visible: boolean) => void
   * }} [callbacks]
   */
  constructor(canvasEl, callbacks = {}) {
    this.canvasEl = canvasEl || null;
    this.callbacks = callbacks || {};

    /** @type {Set<string>} */
    this._keys = new Set();

    /** @type {Map<number, { id: number, x: number, y: number, startX: number, startY: number, pointerType: string, downTime: number, totalTravel: number, dragStarted: boolean }>} */
    this._pointers = new Map();

    this._paused = false;
    this._disposed = false;
    this._firstInteractionFired = false;

    // Canvas drag / tap / 2-finger pinch state
    this._wasPinching = false;
    this._dragActive = false;
    this._prevPinchDist = 0;
    this._smoothPinchLog = 0;
    this._pinchGuardUntil = 0;
    this._tapCandidate = null;

    // iPad touch virtual brass rudder / thumbstick state
    this._rudderEl = null;
    this._puckEl = null;
    this._rudderPointerId = null;
    this._rudderCenterX = 0;
    this._rudderCenterY = 0;
    this._rudderMaxRadius = 38;
    this._rudderX = 0;
    this._rudderY = 0;
    this._rudderRawMag = 0;
    this._rudderMag = 0;
    this._touchDetected = detectCoarsePointer();
    this._rudderExplicitVisibility = null; // null = auto, boolean = explicit override
    this._rudderVisible = this._touchDetected;
    this._lowAltRudderPref = this._rudderVisible;
    this._satelliteMode = false;
    this._coarseMediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)')
        : null;

    if (this.canvasEl && this.canvasEl.style) {
      this.canvasEl.style.touchAction = 'none';
    }

    // Bound event handlers for deterministic teardown
    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onWindowBlur = this._handleWindowBlur.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._onGlobalPointerDown = this._handleGlobalPointerDown.bind(this);
    this._onCoarsePointerChange = this._handleCoarsePointerChange.bind(this);

    this._onCanvasPointerDown = this._handleCanvasPointerDown.bind(this);
    this._onCanvasPointerMove = this._handleCanvasPointerMove.bind(this);
    this._onCanvasPointerUp = this._handleCanvasPointerUp.bind(this);
    this._onCanvasPointerCancel = this._handleCanvasPointerCancel.bind(this);
    this._onTouchPrevent = this._handleTouchPrevent.bind(this);
    this._onGesturePrevent = this._handleGesturePrevent.bind(this);
    this._onWheel = this._handleWheel.bind(this);

    this._onRudderPointerDown = this._handleRudderPointerDown.bind(this);
    this._onRudderPointerMove = this._handleRudderPointerMove.bind(this);
    this._onRudderPointerUp = this._handleRudderPointerUp.bind(this);
    this._onRudderPointerCancel = this._handleRudderPointerCancel.bind(this);
    this._onRudderLostCapture = this._handleRudderLostCapture.bind(this);
    this._onWindowRudderPointerMove = this._handleWindowRudderPointerMove.bind(this);
    this._onWindowRudderPointerEnd = this._handleWindowRudderPointerEnd.bind(this);

    this._bindGlobalAndCanvasEvents();
  }

  _bindGlobalAndCanvasEvents() {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('keyup', this._onKeyUp);
      window.addEventListener('blur', this._onWindowBlur);
      window.addEventListener('pointerdown', this._onGlobalPointerDown, { passive: true });
      window.addEventListener('pointermove', this._onWindowRudderPointerMove);
      window.addEventListener('pointerup', this._onWindowRudderPointerEnd);
      window.addEventListener('pointercancel', this._onWindowRudderPointerEnd);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (this._coarseMediaQuery) {
      try {
        if (typeof this._coarseMediaQuery.addEventListener === 'function') {
          this._coarseMediaQuery.addEventListener('change', this._onCoarsePointerChange);
        } else if (typeof this._coarseMediaQuery.addListener === 'function') {
          this._coarseMediaQuery.addListener(this._onCoarsePointerChange);
        }
      } catch {
        // Ignore matchMedia listener errors
      }
    }

    const el = this.canvasEl;
    if (!el) return;

    el.addEventListener('pointerdown', this._onCanvasPointerDown);
    el.addEventListener('pointermove', this._onCanvasPointerMove);
    el.addEventListener('pointerup', this._onCanvasPointerUp);
    el.addEventListener('pointercancel', this._onCanvasPointerCancel);

    // Non-passive touch & Safari gesture safeguards so iPadOS never scrolls or hijacks pinch
    el.addEventListener('touchstart', this._onTouchPrevent, { passive: false });
    el.addEventListener('touchmove', this._onTouchPrevent, { passive: false });
    el.addEventListener('gesturestart', this._onGesturePrevent, { passive: false });
    el.addEventListener('gesturechange', this._onGesturePrevent, { passive: false });

    el.addEventListener('wheel', this._onWheel, { passive: false });
  }

  _notifyFirstInteraction(type) {
    if (this._firstInteractionFired || this._disposed) return;
    this._firstInteractionFired = true;
    try {
      this.callbacks.onFirstInteraction?.({ type });
    } catch {
      // Never allow UI listeners to interrupt input flow
    }
  }

  _handleGlobalPointerDown(e) {
    if (this._disposed) return;
    if (e && e.pointerType === 'touch') {
      this._touchDetected = true;
      if (this._rudderExplicitVisibility === null) {
        this._lowAltRudderPref = true;
        if (!this._satelliteMode && !this._rudderVisible) {
          this._applyRudderVisibility(true);
        }
      }
    }
  }

  _handleCoarsePointerChange(e) {
    if (this._disposed) return;
    const isCoarseNow = Boolean(e?.matches ?? this._coarseMediaQuery?.matches) || detectCoarsePointer();
    this._touchDetected = isCoarseNow;
    if (this._rudderExplicitVisibility === null) {
      this._lowAltRudderPref = isCoarseNow;
      if (!this._satelliteMode && this._rudderVisible !== isCoarseNow) {
        this._applyRudderVisibility(isCoarseNow);
      }
    }
  }

  _beginOrbitDrag(startX, startY) {
    if (this._dragActive) return;
    this._dragActive = true;
    try {
      this.callbacks.onOrbitDragStart?.(startX, startY);
    } catch {}
    try {
      this.callbacks.onOrbitDragStateChange?.(true);
    } catch {}
  }

  _endOrbitDrag() {
    if (!this._dragActive) return;
    this._dragActive = false;
    try {
      this.callbacks.onOrbitDragEnd?.();
    } catch {}
    try {
      this.callbacks.onOrbitDragStateChange?.(false);
    } catch {}
  }

  /**
   * Switch controller between Satellite orbital uber-view (`true`) and low-altitude piloting (`false`).
   * In Satellite mode, the virtual rudder is hidden (remembering `_lowAltRudderPref`) so 1-finger
   * touch drags freely spin Earth, and single taps invoke `onSatelliteTapGlobe`.
   * @param {boolean} isSat
   */
  setSatelliteMode(isSat) {
    const next = Boolean(isSat);
    if (this._satelliteMode === next) return this._satelliteMode;
    this._satelliteMode = next;

    if (next) {
      this._lowAltRudderPref =
        this._rudderExplicitVisibility !== null
          ? this._rudderExplicitVisibility
          : this._rudderVisible;
      this._applyRudderVisibility(false);
    } else {
      const restore =
        this._rudderExplicitVisibility !== null
          ? this._rudderExplicitVisibility
          : this._lowAltRudderPref;
      this._applyRudderVisibility(restore);
    }
    return this._satelliteMode;
  }

  /** @returns {boolean} */
  isSatelliteMode() {
    return this._satelliteMode;
  }

  /** @returns {boolean} */
  isTouchDevice() {
    return Boolean(this._touchDetected || detectCoarsePointer());
  }

  _handleTouchPrevent(e) {
    if (e && e.cancelable) {
      e.preventDefault();
    }
  }

  _handleGesturePrevent(e) {
    if (e && e.cancelable) {
      e.preventDefault();
    }
  }

  // --------------------------------------------------------------------------
  // Pause & Focus Safety
  // --------------------------------------------------------------------------

  /**
   * Pauses continuous steering & exploration hotkeys while a modal or Port Journal
   * is open (Escape continues to trigger onEscape so modals close cleanly).
   * @param {boolean} paused
   */
  setPaused(paused) {
    const next = Boolean(paused);
    if (this._paused === next) return;
    this._paused = next;

    if (next) {
      this._keys.clear();
      this._resetRudder();
      this._endOrbitDrag();
      this._pointers.clear();
      this._tapCandidate = null;
      this._wasPinching = false;
      this._prevPinchDist = 0;
      this._smoothPinchLog = 0;
    }
  }

  _handleWindowBlur() {
    this._keys.clear();
    this._resetRudder();
    this._endOrbitDrag();
    this._pointers.clear();
    this._tapCandidate = null;
    this._wasPinching = false;
  }

  _handleVisibilityChange() {
    if (typeof document !== 'undefined' && document.hidden) {
      this._handleWindowBlur();
    }
  }

  // --------------------------------------------------------------------------
  // Desktop Keyboard Input (Pure WASD/Arrows Movement + Collision-Free Hotkeys)
  // --------------------------------------------------------------------------

  _handleKeyDown(e) {
    if (this._disposed) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
    if (isEditableTarget(e.target) || isEditableTarget(activeEl)) return;

    const code = e.code || '';
    // Preserve native button and link activation even in the steerable orbital journal.
    if (e.defaultPrevented || ((code === 'Enter' || code === 'Space') &&
        e.target?.closest?.('button, a[href], [role="button"], summary'))) return;

    // Escape always works (including while paused / viewing Dossier or Drawers)
    if (code === 'Escape' || e.key === 'Escape') {
      if (!e.repeat) {
        const consumed = this.callbacks.onEscape?.();
        if (consumed) {
          if (e.cancelable) e.preventDefault();
          e.stopImmediatePropagation?.();
        }
      }
      return;
    }

    // Ignore all steering & exploration hotkeys while a modal / Port Journal is open
    if (this._paused) return;

    // Continuous movement keys (WASD stays 100% pure movement — KeyD is strictly steer right)
    if (MOVEMENT_CODES.has(code)) {
      this._keys.add(code);
      this._notifyFirstInteraction('keydown');
      if (SCROLL_PREVENT_CODES.has(code) && e.cancelable) {
        e.preventDefault();
      }
      return;
    }

    // Keep the same +/- controls on both sides of a satellite descent.
    // Browser zoom shortcuts with Ctrl or Command pass through above.
    if (this._satelliteMode && ['+', '=', '-'].includes(e.key)) {
      this._notifyFirstInteraction('keydown');
      this.callbacks.onZoom?.(e.key === '-' ? 1.28 : .78);
      e.preventDefault();
      return;
    }

    // One-shot action hotkeys (ignore auto-repeat)
    if (e.repeat) return;

    let handled = true;
    switch (code) {
      case 'Digit1':
        this.callbacks.onSelectCraft?.('ship');
        break;
      case 'Digit2':
        this.callbacks.onSelectCraft?.('balloon');
        break;
      case 'Digit3':
        this.callbacks.onSelectCraft?.('plane');
        break;
      case 'Digit4':
        this.callbacks.onSelectCraft?.('satellite');
        break;
      case 'Slash':
        if (!e.shiftKey) {
          this.callbacks.onOpenSearch?.();
        } else {
          handled = false;
        }
        break;
      case 'Enter':
        this.callbacks.onDockOrExplore?.();
        break;
      case 'KeyV':
        this.callbacks.onToggleCameraMode?.();
        break;
      case 'KeyF':
        this.callbacks.onToggleFog?.();
        break;
      case 'KeyT':
        this.callbacks.onCycleSun?.();
        break;
      case 'KeyN':
        if (typeof this.callbacks.onToggleNight === 'function') {
          this.callbacks.onToggleNight();
        } else {
          this.callbacks.onCycleSun?.();
        }
        break;
      case 'KeyL':
        this.callbacks.onToggleLogbook?.();
        break;
      case 'KeyG':
        this.callbacks.onToggleVoyages?.();
        break;
      case 'KeyM':
        this.callbacks.onToggleMute?.();
        break;
      default:
        if (e.key === '/') {
          this.callbacks.onOpenSearch?.();
        } else {
          handled = false;
        }
        break;
    }

    if (handled) {
      this._notifyFirstInteraction('keydown');
      if ((code === 'Enter' || code === 'Slash' || e.key === '/') && e.cancelable) {
        e.preventDefault();
      }
    }
  }

  _handleKeyUp(e) {
    if (this._disposed) return;
    if (e && e.code) {
      this._keys.delete(e.code);
    }
  }

  // --------------------------------------------------------------------------
  // Canvas Pointer: Orbit Drag, Click-to-Steer Tap, Wheel & 2-Finger Pinch Zoom
  // --------------------------------------------------------------------------

  _getTwoPointerMetrics() {
    const iter = this._pointers.values();
    const p1 = iter.next().value;
    const p2 = iter.next().value;
    if (!p1 || !p2) return null;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const midX = (p1.x + p2.x) * 0.5;
    const midY = (p1.y + p2.y) * 0.5;
    return { dist, midX, midY };
  }

  _handleCanvasPointerDown(e) {
    if (this._disposed || this._paused) return;
    if (this._rudderPointerId !== null && e.pointerId === this._rudderPointerId) return;
    if (this._rudderEl && e.target && this._rudderEl.contains?.(e.target)) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    if (e.pointerType === 'touch') {
      this._touchDetected = true;
      if (this._rudderExplicitVisibility === null) {
        this._lowAltRudderPref = true;
        if (!this._satelliteMode && !this._rudderVisible) {
          this._applyRudderVisibility(true);
        }
      }
    }

    this._notifyFirstInteraction('pointerdown');

    const now = nowMs();
    try {
      this.canvasEl?.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore synthetic events where pointerId cannot be captured
    }

    this._pointers.set(e.pointerId, {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      pointerType: e.pointerType || 'mouse',
      downTime: now,
      totalTravel: 0,
      dragStarted: false
    });

    // 2+ pointers -> cleanly enter logarithmic pinch zoom and cancel any drag/tap
    if (this._pointers.size >= 2) {
      this._endOrbitDrag();
      this._wasPinching = true;
      this._tapCandidate = null;
      this._smoothPinchLog = 0;
      const metrics = this._getTwoPointerMetrics();
      this._prevPinchDist = metrics ? metrics.dist : 0;
      for (const ptr of this._pointers.values()) {
        ptr.dragStarted = false;
      }
      return;
    }

    // Single pointer outside post-pinch lift guard -> eligible for Click-to-Steer tap
    if (this._pointers.size === 1 && now >= this._pinchGuardUntil) {
      this._tapCandidate = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        pointerType: e.pointerType || 'mouse',
        downTime: now,
        totalTravel: 0
      };
    } else {
      this._tapCandidate = null;
    }
  }

  _handleCanvasPointerMove(e) {
    if (this._disposed) return;
    if (this._rudderPointerId !== null && e.pointerId === this._rudderPointerId) return;

    const ptr = this._pointers.get(e.pointerId);
    if (!ptr) return;

    const dx = e.clientX - ptr.x;
    const dy = e.clientY - ptr.y;
    const stepDist = Math.hypot(dx, dy);

    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.totalTravel += stepDist;

    if (this._paused) return;

    // 2-finger logarithmic pinch zoom (via computePinchStep)
    if (this._pointers.size >= 2) {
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
          this.callbacks.onZoom?.(ratio, metrics.midX, metrics.midY);
        } else {
          this._prevPinchDist = metrics.dist;
        }
      }
      return;
    }

    const now = nowMs();

    // Update tap travel discrimination (< 10px)
    if (this._tapCandidate && this._tapCandidate.id === e.pointerId) {
      this._tapCandidate.totalTravel += stepDist;
      const disp = Math.hypot(
        e.clientX - this._tapCandidate.startX,
        e.clientY - this._tapCandidate.startY
      );
      if (this._tapCandidate.totalTravel >= TAP_MAX_TRAVEL_PX || disp >= TAP_MAX_TRAVEL_PX) {
        this._tapCandidate = null;
      }
    }

    // 180ms post-pinch lift guard suppresses sudden 1-finger orbit jumps
    if (now < this._pinchGuardUntil) return;

    // 1-finger or mouse orbit drag
    if (!ptr.dragStarted) {
      if (ptr.totalTravel >= DRAG_ACTIVATION_PX) {
        ptr.dragStarted = true;
        this._notifyFirstInteraction('drag');
        this._beginOrbitDrag(ptr.startX, ptr.startY);
        this.callbacks.onOrbitDrag?.(dx, dy);
      }
    } else if (dx !== 0 || dy !== 0) {
      this.callbacks.onOrbitDrag?.(dx, dy);
    }
  }

  _finishCanvasPointer(e, isCancel) {
    if (this._disposed) return;
    if (this._rudderPointerId !== null && e.pointerId === this._rudderPointerId) return;

    const prevCount = this._pointers.size;
    const prevEntry = this._pointers.get(e.pointerId);
    const hadPointer = this._pointers.delete(e.pointerId);

    try {
      if (this.canvasEl?.hasPointerCapture?.(e.pointerId)) {
        this.canvasEl.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }

    if (!hadPointer) return;

    const now = nowMs();

    // Lifting from a 2-finger pinch -> arm 180ms lift guard & re-anchor remaining finger
    if (prevCount >= 2 || this._wasPinching) {
      this._endOrbitDrag();
      this._pinchGuardUntil = now + PINCH_RELEASE_GUARD_MS;
      this._prevPinchDist = 0;
      this._smoothPinchLog = 0;
      this._tapCandidate = null;

      for (const rem of this._pointers.values()) {
        rem.startX = rem.x;
        rem.startY = rem.y;
        rem.totalTravel = 0;
        rem.dragStarted = false;
      }

      if (this._pointers.size === 0) {
        this._wasPinching = false;
      }
      return;
    }

    this._endOrbitDrag();

    // Clean single tap/click discrimination (travel < 10px, duration < 320ms)
    const candidate = this._tapCandidate;
    this._tapCandidate = null;

    if (
      !isCancel &&
      !this._paused &&
      candidate &&
      candidate.id === e.pointerId &&
      now >= this._pinchGuardUntil
    ) {
      const duration = now - candidate.downTime;
      const disp = Math.hypot(e.clientX - candidate.startX, e.clientY - candidate.startY);
      if (
        candidate.totalTravel < TAP_MAX_TRAVEL_PX &&
        disp < TAP_MAX_TRAVEL_PX &&
        duration < TAP_MAX_DURATION_MS
      ) {
        const pointerType =
          e.pointerType || prevEntry?.pointerType || candidate.pointerType || '';
        const isTouchLike =
          pointerType === 'touch' || (pointerType === '' && this._touchDetected);
        this._notifyFirstInteraction('tap');
        if (this._satelliteMode) {
          this.callbacks.onSatelliteTapGlobe?.(e.clientX, e.clientY, isTouchLike);
        } else {
          this.callbacks.onGlobeTap?.(e.clientX, e.clientY, { isTouch: isTouchLike });
        }
      }
    }
  }

  _handleCanvasPointerUp(e) {
    this._finishCanvasPointer(e, false);
  }

  _handleCanvasPointerCancel(e) {
    this._finishCanvasPointer(e, true);
  }

  // Place names sit above the canvas. Start the gesture here too,
  // then pointer capture keeps both fingers on the same controller.
  startMapTouch(event) {
    if (event.pointerType === 'touch') this._handleCanvasPointerDown(event);
  }

  _handleWheel(e) {
    this.zoomAt(e, e.clientX, e.clientY);
  }

  zoomAt(e, clientX, clientY) {
    if (this._disposed || this._paused) return;
    this._notifyFirstInteraction('wheel');
    if (e.cancelable) {
      e.preventDefault();
    }

    let deltaY = e.deltaY;
    if (e.deltaMode === 1) deltaY *= 18;
    else if (e.deltaMode === 2) deltaY *= 120;

    // Multiplicative zoom ratio matching computePinchStep sign convention:
    // deltaY < 0 (scroll up / zoom in) => ratio < 1; deltaY > 0 (scroll down / zoom out) => ratio > 1
    const sensitivity = e.ctrlKey ? 0.0045 : 0.0012;
    const clampedLog = clamp(deltaY * sensitivity, -0.26, 0.26);
    const ratio = Math.exp(clampedLog);
    this.callbacks.onZoom?.(ratio, clientX, clientY);
  }

  // --------------------------------------------------------------------------
  // iPad Touch Virtual Brass Rudder / Thumbstick
  // --------------------------------------------------------------------------

  /**
   * Binds pointer events to the translucent bottom-left virtual brass rudder pad
   * (112x112px compass ring with movable golden helm puck).
   *
   * @param {HTMLElement | null} rudderEl
   * @param {HTMLElement | null} [puckEl]
   */
  bindRudderElement(rudderEl, puckEl = null) {
    this._unbindRudderEvents();

    this._rudderEl = rudderEl || null;
    if (!this._rudderEl) {
      this._puckEl = null;
      return;
    }

    this._puckEl =
      puckEl ||
      this._rudderEl.querySelector?.('.v-rudder-puck, [data-rudder-puck], .voyage-rudder-puck, .rudder-puck, .puck') ||
      this._rudderEl.firstElementChild ||
      null;

    if (this._rudderEl.style) {
      this._rudderEl.style.touchAction = 'none';
    }

    this._rudderEl.addEventListener('pointerdown', this._onRudderPointerDown);
    this._rudderEl.addEventListener('pointermove', this._onRudderPointerMove);
    this._rudderEl.addEventListener('pointerup', this._onRudderPointerUp);
    this._rudderEl.addEventListener('pointercancel', this._onRudderPointerCancel);
    this._rudderEl.addEventListener('lostpointercapture', this._onRudderLostCapture);
    this._rudderEl.addEventListener('touchstart', this._onTouchPrevent, { passive: false });
    this._rudderEl.addEventListener('touchmove', this._onTouchPrevent, { passive: false });

    const initialVisible =
      this._rudderExplicitVisibility !== null
        ? this._rudderExplicitVisibility
        : this._touchDetected || detectCoarsePointer();
    this._lowAltRudderPref = Boolean(initialVisible);
    this._applyRudderVisibility(this._satelliteMode ? false : this._lowAltRudderPref);
    this._resetRudder(false);
  }

  _unbindRudderEvents() {
    const el = this._rudderEl;
    if (!el) return;
    el.removeEventListener('pointerdown', this._onRudderPointerDown);
    el.removeEventListener('pointermove', this._onRudderPointerMove);
    el.removeEventListener('pointerup', this._onRudderPointerUp);
    el.removeEventListener('pointercancel', this._onRudderPointerCancel);
    el.removeEventListener('lostpointercapture', this._onRudderLostCapture);
    el.removeEventListener('touchstart', this._onTouchPrevent);
    el.removeEventListener('touchmove', this._onTouchPrevent);
    this._resetRudder(false);
  }

  _applyRudderVisibility(visible) {
    const show = Boolean(visible);
    const changed = this._rudderVisible !== show;
    this._rudderVisible = show;
    if (this._rudderEl) {
      this._rudderEl.hidden = !show;
      this._rudderEl.classList.toggle('is-visible', show);
      this._rudderEl.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
    if (typeof document !== 'undefined' && document.body?.classList) {
      document.body.classList.toggle('voyage-rudder-visible', show);
    }
    if (!show) {
      this._resetRudder(false);
    }
    if (changed) {
      try {
        this.callbacks.onRudderVisibilityChange?.(show);
      } catch {
        // Never allow UI listeners to interrupt input flow
      }
    }
  }

  /**
   * Explicitly shows or hides the translucent virtual brass rudder.
   * @param {boolean} visible
   */
  setRudderVisible(visible) {
    const next = Boolean(visible);
    this._rudderExplicitVisibility = next;
    this._lowAltRudderPref = next;
    this._applyRudderVisibility(this._satelliteMode ? false : next);
  }

  /** @returns {boolean} */
  isRudderVisible() {
    return this._rudderVisible;
  }

  _updateRudderFromClientPoint(clientX, clientY) {
    const rawDx = clientX - this._rudderCenterX;
    const rawDy = clientY - this._rudderCenterY;
    const dist = Math.hypot(rawDx, rawDy);
    const maxR = Math.max(16, this._rudderMaxRadius);
    const clampedDist = Math.min(dist, maxR);
    const scale = dist > 0.0001 ? clampedDist / dist : 0;

    const px = rawDx * scale;
    const py = rawDy * scale;

    const rawMag = clamp(clampedDist / maxR, 0, 1);
    this._rudderRawMag = rawMag;

    if (rawMag <= RUDDER_DEADZONE) {
      this._rudderX = 0;
      this._rudderY = 0;
      this._rudderMag = 0;
    } else {
      const norm = clamp((rawMag - RUDDER_DEADZONE) / (1 - RUDDER_DEADZONE), 0, 1);
      const curved = clamp(norm * (0.45 + 0.55 * norm), 0, 1);
      this._rudderX = clamp(px / maxR, -1, 1);
      this._rudderY = clamp(py / maxR, -1, 1);
      this._rudderMag = curved;
    }

    if (this._puckEl) {
      this._puckEl.classList?.remove('is-springing');
      if (this._puckEl.style) {
        this._puckEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      }
    }
  }

  _resetRudder(animate = true) {
    if (
      this._rudderEl &&
      this._rudderPointerId !== null &&
      this._rudderEl.hasPointerCapture?.(this._rudderPointerId)
    ) {
      try {
        this._rudderEl.releasePointerCapture(this._rudderPointerId);
      } catch {}
    }

    this._rudderPointerId = null;
    this._rudderRawMag = 0;
    this._rudderX = 0;
    this._rudderY = 0;
    this._rudderMag = 0;

    if (this._rudderEl) {
      this._rudderEl.classList.remove('is-active');
    }
    if (this._puckEl) {
      if (animate) {
        this._puckEl.classList?.add('is-springing');
      } else {
        this._puckEl.classList?.remove('is-springing');
      }
      if (this._puckEl.style) {
        this._puckEl.style.transform = 'translate3d(0, 0, 0)';
      }
    }
  }

  _handleRudderPointerDown(e) {
    if (this._disposed || this._paused || this._satelliteMode || !this._rudderEl) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (this._rudderPointerId !== null) return;

    e.stopPropagation();
    if (e.cancelable) e.preventDefault();

    if (e.pointerType === 'touch') {
      this._touchDetected = true;
    }

    // Strict multi-touch isolation: guarantee rudder pointer never enters canvas pointers
    this._pointers.delete(e.pointerId);
    if (this._tapCandidate && this._tapCandidate.id === e.pointerId) {
      this._tapCandidate = null;
    }

    this._notifyFirstInteraction('rudder');

    const rect = this._rudderEl.getBoundingClientRect();
    const halfSize = Math.min(rect.width, rect.height) * 0.5;
    const puckHalf = this._puckEl
      ? Math.min(this._puckEl.offsetWidth || 36, this._puckEl.offsetHeight || 36) * 0.5
      : 18;

    this._rudderCenterX = rect.left + rect.width * 0.5;
    this._rudderCenterY = rect.top + rect.height * 0.5;
    this._rudderMaxRadius = Math.max(16, halfSize - puckHalf);
    this._rudderPointerId = e.pointerId;

    try {
      this._rudderEl.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }

    this._rudderEl.classList.add('is-active');
    this._puckEl?.classList?.remove('is-springing');
    this._updateRudderFromClientPoint(e.clientX, e.clientY);
  }

  _handleRudderPointerMove(e) {
    if (this._disposed || this._paused) return;
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;

    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
    this._updateRudderFromClientPoint(e.clientX, e.clientY);
  }

  _handleRudderPointerUp(e) {
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;
    e.stopPropagation();
    this._resetRudder(true);
  }

  _handleRudderPointerCancel(e) {
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;
    e.stopPropagation();
    this._resetRudder(true);
  }

  _handleRudderLostCapture(e) {
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;
    this._resetRudder(true);
  }

  _handleWindowRudderPointerMove(e) {
    if (this._disposed || this._paused) return;
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;
    this._updateRudderFromClientPoint(e.clientX, e.clientY);
  }

  _handleWindowRudderPointerEnd(e) {
    if (this._rudderPointerId === null || e.pointerId !== this._rudderPointerId) return;
    this._resetRudder(true);
  }

  // --------------------------------------------------------------------------
  // Per-Frame Polled Input Snapshot
  // --------------------------------------------------------------------------

  /**
   * Polls unified keyboard and virtual rudder steering state each animation frame.
   *
   * Screen-space rudder vector (rx, ry) is converted relative to `cameraHeadingDeg`
   * so pushing UP always steers toward the top of the screen (`cameraHeadingDeg`),
   * RIGHT steers `+90°`, DOWN steers `+180°`, and LEFT steers `-90°`.
   *
   * @param {number} [cameraHeadingDeg=0]
   * @returns {{
   *   throttle: number,
   *   steer: number,
   *   climb: number,
   *   boost: boolean,
   *   headingTargetDeg: number | null,
   *   analogMag: number,
   *   hasManualInput: boolean
   * }}
   */
  getInput(cameraHeadingDeg = 0) {
    if (this._disposed || this._paused) {
      return {
        throttle: 0,
        steer: 0,
        climb: 0,
        boost: false,
        headingTargetDeg: null,
        analogMag: 0,
        hasManualInput: false
      };
    }

    const keys = this._keys;

    let throttle = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) throttle += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) throttle -= 1;

    let steer = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) steer -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) steer += 1;

    let climb = 0;
    if (keys.has('Space') || keys.has('KeyE')) climb += 1;
    if (keys.has('KeyQ') || keys.has('KeyC')) climb -= 1;

    const boost = keys.has('ShiftLeft') || keys.has('ShiftRight');

    let headingTargetDeg = null;
    let analogMag = 0;

    if (this._rudderMag > 0 && (this._rudderX !== 0 || this._rudderY !== 0)) {
      analogMag = clamp(this._rudderMag, 0, 1);
      // rx: +right, -left; ry: +down, -up => atan2(rx, -ry) yields 0° UP, +90° RIGHT, 180° DOWN, -90° LEFT
      const stickAngleDeg = (Math.atan2(this._rudderX, -this._rudderY) * 180) / Math.PI;
      const camHeading = Number.isFinite(cameraHeadingDeg) ? cameraHeadingDeg : 0;
      headingTargetDeg = wrapDeg360(camHeading + stickAngleDeg);
    }

    const hasManualInput =
      throttle !== 0 ||
      steer !== 0 ||
      climb !== 0 ||
      boost ||
      analogMag > 0;

    return {
      throttle,
      steer,
      climb,
      boost,
      headingTargetDeg,
      analogMag,
      hasManualInput
    };
  }

  /**
   * Unbinds all keyboard, canvas, window, and virtual rudder listeners cleanly.
   */
  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    this._keys.clear();
    this._pointers.clear();
    this._tapCandidate = null;
    this._endOrbitDrag();
    this._wasPinching = false;

    this._unbindRudderEvents();
    this._rudderEl = null;
    this._puckEl = null;
    if (typeof document !== 'undefined' && document.body?.classList) {
      document.body.classList.remove('voyage-rudder-visible');
    }

    const el = this.canvasEl;
    if (el) {
      el.removeEventListener('pointerdown', this._onCanvasPointerDown);
      el.removeEventListener('pointermove', this._onCanvasPointerMove);
      el.removeEventListener('pointerup', this._onCanvasPointerUp);
      el.removeEventListener('pointercancel', this._onCanvasPointerCancel);
      el.removeEventListener('touchstart', this._onTouchPrevent);
      el.removeEventListener('touchmove', this._onTouchPrevent);
      el.removeEventListener('gesturestart', this._onGesturePrevent);
      el.removeEventListener('gesturechange', this._onGesturePrevent);
      el.removeEventListener('wheel', this._onWheel);
    }

    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._onKeyDown);
      window.removeEventListener('keyup', this._onKeyUp);
      window.removeEventListener('blur', this._onWindowBlur);
      window.removeEventListener('pointerdown', this._onGlobalPointerDown);
      window.removeEventListener('pointermove', this._onWindowRudderPointerMove);
      window.removeEventListener('pointerup', this._onWindowRudderPointerEnd);
      window.removeEventListener('pointercancel', this._onWindowRudderPointerEnd);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (this._coarseMediaQuery) {
      try {
        if (typeof this._coarseMediaQuery.removeEventListener === 'function') {
          this._coarseMediaQuery.removeEventListener('change', this._onCoarsePointerChange);
        } else if (typeof this._coarseMediaQuery.removeListener === 'function') {
          this._coarseMediaQuery.removeListener(this._onCoarsePointerChange);
        }
      } catch {
        // Ignore matchMedia cleanup errors
      }
      this._coarseMediaQuery = null;
    }
  }
}

export default VoyageControls;

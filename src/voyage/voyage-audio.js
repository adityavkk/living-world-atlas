// Serene, Tactile Open-World Soundscape & Nautical Micro-Foley for World Voyage Odyssey.
// Inspired by Alto's Odyssey, The Wind Waker, and Radio Garden:
//   - Lazy-started Web Audio craft ambience ONLY on first user gesture (zero autoplay warnings)
//   - Single shared 2-second seamless brown/pink noise loop + ultra-soft craft filters
//   - Smooth 0.25s ducking down to 0.004 whenever Port Journal, voice, or music plays
//   - 100% muted when Mute is toggled; zero harshness, zero robotics
//   - Gentle Regional Real-Music Whispers delegating to EthnoAudioEngine.playRadioWhisper()

const AMBIENCE_ACTIVE_GAIN = 0.072; // Strictly <= 0.08 — whisper-soft atmospheric bed
const AMBIENCE_DUCKED_GAIN = 0.004; // Crystal-clear headroom for real voices & music
const DUCK_RAMP_SEC = 0.25;
const MUTE_RAMP_SEC = 0.045;
const UNMUTE_RAMP_SEC = 0.28;
const WHISPER_COOLDOWN_MS = 18000;
const SIGHTING_DEBOUNCE_MS = 850;
const NOISE_LOOP_SECONDS = 2.0;

// Serene pentatonic two-note glass/celesta intervals for horizon sightings
const SIGHTING_MOTIFS = [
  [783.99, 1046.5],  // G5 -> C6
  [659.25, 987.77],  // E5 -> B5
  [587.33, 880.0],   // D5 -> A5
  [659.25, 1046.5]   // E5 -> C6
];

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeCraftId(raw) {
  const s = String(raw || 'ship').trim().toLowerCase();
  if (s === 'balloon' || s === 'hot_air_balloon' || s === 'montgolfier') return 'balloon';
  if (s === 'plane' || s === 'seaplane' || s === 'aircraft') return 'plane';
  return 'ship';
}

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

export class VoyageAudio {
  /**
   * @param {import('../audio/ethno-audio.js').EthnoAudioEngine | null} [ethnoAudio]
   */
  constructor(ethnoAudio = null) {
    this._ethnoAudio = ethnoAudio || null;
    this._ctx = null;
    this._ownsContext = false;

    this._unlocked = false;
    this._graphReady = false;
    this._disposed = false;

    this._muted = Boolean(this._ethnoAudio?.isMuted?.());
    this._ducked = false;
    this._regionalWhispersEnabled = true;

    // Regional whisper & sighting throttling
    this._lastCountryIso = null;
    this._lastWhisperAt = -Infinity;
    this._lastSightingAt = -Infinity;
    this._sightingStep = 0;

    // Continuous LFO phases for organic, non-robotic ambience modulation
    this._wavePhaseA = 0.7;
    this._wavePhaseB = 2.1;
    this._driftPhase = 0.4;

    // Master gain transition tracking (avoids restarting ramps every frame)
    this._currentMasterTarget = null;

    // iPadOS Safari / standalone PWA AudioContext interruption auto-resume state
    this._boundCtx = null;
    this._lifecycleListenersBound = false;
    this._lastResumeAttemptAt = -Infinity;
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._onPageShow = this._handlePageShow.bind(this);
    this._onTouchEnd = this._handleTouchEnd.bind(this);
    this._onContextStateChange = this._handleContextStateChange.bind(this);

    // Web Audio nodes (lazily created in unlock -> _buildAmbienceGraph)
    this._noiseBuffer = null;
    this._noiseSource = null;

    this.ambienceMasterGain = null;
    this._ambienceLP = null;
    this._foleyGain = null;

    // Ship: slow-swelling ocean wave / sea breeze
    this._shipFilter = null;
    this._shipGain = null;

    // Balloon: ultra-quiet high-altitude breeze + conditional burner flame sigh
    this._balloonAirFilter = null;
    this._balloonAirGain = null;
    this._burnerFilter = null;
    this._burnerGain = null;

    // Seaplane: velvety distant vintage prop purr + soft slipstream air
    this._propOscTri = null;
    this._propOscSin = null;
    this._propLP = null;
    this._propGain = null;
    this._planeAirFilter = null;
    this._planeAirGain = null;

    this._bindLifecycleListeners();
  }

  _isResumableState(ctx = this._ctx) {
    return Boolean(ctx && (ctx.state === 'suspended' || ctx.state === 'interrupted'));
  }

  _bindLifecycleListeners() {
    if (this._lifecycleListenersBound || this._disposed) return;
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('pageshow', this._onPageShow);
      window.addEventListener('touchend', this._onTouchEnd, { passive: true, capture: true });
    }
    this._lifecycleListenersBound = true;
  }

  _unbindLifecycleListeners() {
    if (!this._lifecycleListenersBound) return;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pageshow', this._onPageShow);
      window.removeEventListener('touchend', this._onTouchEnd, { capture: true });
    }
    this._lifecycleListenersBound = false;
  }

  _bindContextListeners(ctx) {
    if (!ctx || this._boundCtx === ctx) return;
    this._unbindContextListeners();
    if (typeof ctx.addEventListener === 'function') {
      try {
        ctx.addEventListener('statechange', this._onContextStateChange);
        this._boundCtx = ctx;
      } catch {
        // Ignore non-EventTarget AudioContext shims
      }
    }
  }

  _unbindContextListeners() {
    const ctx = this._boundCtx;
    this._boundCtx = null;
    if (ctx && typeof ctx.removeEventListener === 'function') {
      try {
        ctx.removeEventListener('statechange', this._onContextStateChange);
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  _tryResumeContext(force = false) {
    if (this._disposed || !this._ctx) return false;
    if (!this._isResumableState(this._ctx)) return false;
    if (!force && typeof document !== 'undefined' && document.hidden) return false;

    const now = nowMs();
    if (!force && now - this._lastResumeAttemptAt < 450) {
      return false;
    }
    this._lastResumeAttemptAt = now;

    try {
      if (this._ethnoAudio && typeof this._ethnoAudio.unlock === 'function') {
        this._ethnoAudio.unlock();
      }
      const res = this._ctx.resume?.();
      if (res && typeof res.then === 'function') {
        res
          .then(() => {
            if (!this._disposed && this._graphReady) {
              this._syncMasterGain(false);
            }
          })
          .catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  _handleVisibilityChange() {
    if (this._disposed || !this._unlocked) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this._isResumableState(this._ctx) && !this._isEffectivelyMuted()) {
      this._tryResumeContext(true);
    } else if (this._graphReady) {
      this._syncMasterGain(false);
    }
  }

  _handlePageShow() {
    if (this._disposed || !this._unlocked) return;
    if (this._isResumableState(this._ctx) && !this._isEffectivelyMuted()) {
      this._tryResumeContext(true);
    } else if (this._graphReady) {
      this._syncMasterGain(false);
    }
  }

  _handleTouchEnd() {
    if (this._disposed || !this._unlocked) return;
    if (this._isResumableState(this._ctx) && !this._isEffectivelyMuted()) {
      this._tryResumeContext(true);
    }
  }

  _handleContextStateChange() {
    if (this._disposed || !this._unlocked || !this._ctx) return;
    if (this._ctx.state === 'running') {
      if (this._graphReady) {
        this._syncMasterGain(false);
      }
      return;
    }
    if (
      this._isResumableState(this._ctx) &&
      !this._isEffectivelyMuted() &&
      (typeof document === 'undefined' || !document.hidden)
    ) {
      this._tryResumeContext(false);
    }
  }

  /**
   * Returns the current Web AudioContext state without triggering autoplay creation.
   * @returns {string}
   */
  getAudioContextState() {
    if (this._ctx && typeof this._ctx.state === 'string') {
      return this._ctx.state;
    }
    try {
      const ethnoCtx = this._ethnoAudio?.ctx || null;
      if (ethnoCtx && typeof ethnoCtx.state === 'string') {
        return ethnoCtx.state;
      }
    } catch {
      // Ignore external audio bridge errors
    }
    return 'uninitialized';
  }

  _isEffectivelyMuted() {
    if (this._muted) return true;
    try {
      if (this._ethnoAudio && typeof this._ethnoAudio.isMuted === 'function') {
        return Boolean(this._ethnoAudio.isMuted());
      }
    } catch {
      // Ignore external audio bridge errors
    }
    return false;
  }

  _isEthnoPlaying() {
    try {
      if (this._ethnoAudio && typeof this._ethnoAudio.isPlaying === 'function') {
        return Boolean(this._ethnoAudio.isPlaying());
      }
    } catch {
      // Ignore external audio bridge errors
    }
    return false;
  }

  /**
   * Unlocks Web Audio on the first user gesture and lazily builds the
   * shared seamless craft ambience graph.
   * @returns {boolean}
   */
  unlock() {
    if (this._disposed) return false;
    if (typeof window === 'undefined') return false;

    try {
      if (this._ethnoAudio && typeof this._ethnoAudio.unlock === 'function') {
        this._ethnoAudio.unlock();
      }

      if (!this._ctx) {
        let ctx = null;
        if (this._ethnoAudio && typeof this._ethnoAudio.getContext === 'function') {
          ctx = this._ethnoAudio.getContext();
        } else if (this._ethnoAudio && this._ethnoAudio.ctx) {
          ctx = this._ethnoAudio.ctx;
        }
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return false;
          ctx = new AudioCtx();
          this._ownsContext = true;
        }
        this._ctx = ctx;
      }

      this._bindLifecycleListeners();
      this._bindContextListeners(this._ctx);

      if (this._ctx.state === 'suspended' || this._ctx.state === 'interrupted') {
        this._lastResumeAttemptAt = nowMs();
        const res = this._ctx.resume();
        if (res && typeof res.then === 'function') {
          res
            .then(() => {
              if (!this._disposed && this._graphReady) {
                this._syncMasterGain(false);
              }
            })
            .catch(() => {});
        }
      }

      this._unlocked = true;

      if (!this._graphReady) {
        this._buildAmbienceGraph(this._ctx);
      }

      this._syncMasterGain(false);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Generates a 2-second seamless looping warm brown/pink noise buffer
   * using equal-power sin/cos circular crossfading with zero DC offset.
   * @param {AudioContext} ctx
   * @param {number} durationSec
   * @returns {AudioBuffer}
   */
  _createSeamlessNoiseBuffer(ctx, durationSec = NOISE_LOOP_SECONDS) {
    const sr = ctx.sampleRate || 44100;
    const length = Math.max(1024, Math.floor(sr * durationSec));
    const fadeLen = Math.min(Math.floor(sr * 0.16), Math.floor(length * 0.25));
    const totalLen = length + fadeLen;
    const raw = new Float32Array(totalLen);
    const rand = mulberry32(847291);

    // Paul Kellet pink noise gently smoothed into a silky pink/brown blend
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let brown = 0;
    for (let i = 0; i < totalLen; i++) {
      const white = rand() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;

      brown = brown * 0.965 + pink * 0.24;
      raw[i] = pink * 0.58 + brown * 0.42;
    }

    const buffer = ctx.createBuffer(1, length, sr);
    const out = buffer.getChannelData(0);

    // Copy core segment & equal-power circular crossfade the seam (zero click, zero energy dip)
    for (let i = 0; i < length; i++) {
      out[i] = raw[i];
    }
    for (let i = 0; i < fadeLen; i++) {
      const u = i / fadeLen;
      const angle = u * Math.PI * 0.5;
      out[i] = raw[i] * Math.sin(angle) + raw[length + i] * Math.cos(angle);
    }

    // Remove DC offset and normalize softly to consistent warm RMS
    let sum = 0;
    for (let i = 0; i < length; i++) sum += out[i];
    const mean = sum / length;

    let sqSum = 0;
    for (let i = 0; i < length; i++) {
      out[i] -= mean;
      sqSum += out[i] * out[i];
    }
    const rms = Math.sqrt(sqSum / length) || 1;
    const scale = 0.26 / rms;
    for (let i = 0; i < length; i++) {
      out[i] = clamp(out[i] * scale, -0.95, 0.95);
    }

    return buffer;
  }

  _buildAmbienceGraph(ctx) {
    if (this._graphReady || !ctx) return;

    this._noiseBuffer = this._createSeamlessNoiseBuffer(ctx, NOISE_LOOP_SECONDS);

    // Gentle master lowpass -> dedicated ambienceMasterGain (<= 0.08) -> destination
    this._ambienceLP = ctx.createBiquadFilter();
    this._ambienceLP.type = 'lowpass';
    this._ambienceLP.frequency.value = 1450;
    this._ambienceLP.Q.value = 0.5;

    this.ambienceMasterGain = ctx.createGain();
    this.ambienceMasterGain.gain.value = 0;

    this._ambienceLP.connect(this.ambienceMasterGain);
    this.ambienceMasterGain.connect(ctx.destination);

    // Dedicated foley gain bus (routed to EthnoAudio directBus when available, else destination)
    this._foleyGain = ctx.createGain();
    this._foleyGain.gain.value = this._isEffectivelyMuted() ? 0 : 1;
    const foleyDest =
      (this._ethnoAudio && this._ethnoAudio.directBus) ||
      ctx.destination;
    this._foleyGain.connect(foleyDest);

    // Single shared looping noise source feeding Ship, Balloon air, Balloon burner, and Plane air
    this._noiseSource = ctx.createBufferSource();
    this._noiseSource.buffer = this._noiseBuffer;
    this._noiseSource.loop = true;

    // 1. Ship channel: slow-swelling ocean wave & sea breeze (260–520 Hz lowpass)
    this._shipFilter = ctx.createBiquadFilter();
    this._shipFilter.type = 'lowpass';
    this._shipFilter.frequency.value = 320;
    this._shipFilter.Q.value = 0.85;

    this._shipGain = ctx.createGain();
    this._shipGain.gain.value = 0;

    this._noiseSource.connect(this._shipFilter);
    this._shipFilter.connect(this._shipGain);
    this._shipGain.connect(this._ambienceLP);

    // 2a. Balloon airy breeze: ultra-quiet high-altitude bandpass around 620 Hz (~0.022 net gain)
    this._balloonAirFilter = ctx.createBiquadFilter();
    this._balloonAirFilter.type = 'bandpass';
    this._balloonAirFilter.frequency.value = 620;
    this._balloonAirFilter.Q.value = 1.15;

    this._balloonAirGain = ctx.createGain();
    this._balloonAirGain.gain.value = 0;

    this._noiseSource.connect(this._balloonAirFilter);
    this._balloonAirFilter.connect(this._balloonAirGain);
    this._balloonAirGain.connect(this._ambienceLP);

    // 2b. Balloon burner flame sigh: warm lowpass at 240 Hz (only when burnerIntensity > 0.15)
    this._burnerFilter = ctx.createBiquadFilter();
    this._burnerFilter.type = 'lowpass';
    this._burnerFilter.frequency.value = 240;
    this._burnerFilter.Q.value = 0.8;

    this._burnerGain = ctx.createGain();
    this._burnerGain.gain.value = 0;

    this._noiseSource.connect(this._burnerFilter);
    this._burnerFilter.connect(this._burnerGain);
    this._burnerGain.connect(this._ambienceLP);

    // 3a. Seaplane vintage prop purr: velvety lowpass-filtered triangle + sine at 64–88 Hz
    this._propOscTri = ctx.createOscillator();
    this._propOscTri.type = 'triangle';
    this._propOscTri.frequency.value = 70;

    this._propOscSin = ctx.createOscillator();
    this._propOscSin.type = 'sine';
    this._propOscSin.frequency.value = 70.35;

    this._propLP = ctx.createBiquadFilter();
    this._propLP.type = 'lowpass';
    this._propLP.frequency.value = 185;
    this._propLP.Q.value = 0.65;

    this._propGain = ctx.createGain();
    this._propGain.gain.value = 0;

    const triMix = ctx.createGain();
    triMix.gain.value = 0.42;
    const sinMix = ctx.createGain();
    sinMix.gain.value = 0.58;

    this._propOscTri.connect(triMix);
    this._propOscSin.connect(sinMix);
    triMix.connect(this._propLP);
    sinMix.connect(this._propLP);
    this._propLP.connect(this._propGain);
    this._propGain.connect(this._ambienceLP);

    // 3b. Seaplane soft slipstream air rush blended gently with prop purr
    this._planeAirFilter = ctx.createBiquadFilter();
    this._planeAirFilter.type = 'bandpass';
    this._planeAirFilter.frequency.value = 510;
    this._planeAirFilter.Q.value = 0.9;

    this._planeAirGain = ctx.createGain();
    this._planeAirGain.gain.value = 0;

    this._noiseSource.connect(this._planeAirFilter);
    this._planeAirFilter.connect(this._planeAirGain);
    this._planeAirGain.connect(this._ambienceLP);

    // Start continuous looped sources cleanly (all channel gains start at 0)
    const startAt = ctx.currentTime + 0.01;
    this._noiseSource.start(startAt);
    this._propOscTri.start(startAt);
    this._propOscSin.start(startAt);

    this._graphReady = true;
    this._currentMasterTarget = 0;
  }

  _computeMasterTargetGain() {
    if (this._disposed || !this._unlocked || this._isEffectivelyMuted()) {
      return 0;
    }
    if (this._ducked || this._isEthnoPlaying()) {
      return AMBIENCE_DUCKED_GAIN;
    }
    return AMBIENCE_ACTIVE_GAIN;
  }

  _syncMasterGain(forceImmediate = false) {
    if (!this._graphReady || !this._ctx || !this.ambienceMasterGain) return;

    const target = this._computeMasterTargetGain();
    const muted = target === 0;

    if (this._foleyGain) {
      const foleyTarget = muted ? 0 : 1;
      const now = this._ctx.currentTime;
      this._foleyGain.gain.setTargetAtTime(foleyTarget, now, 0.015);
    }

    if (!forceImmediate && this._currentMasterTarget === target) return;

    const prev = this._currentMasterTarget;
    this._currentMasterTarget = target;

    const now = this._ctx.currentTime;
    const g = this.ambienceMasterGain.gain;
    g.cancelScheduledValues(now);
    const currentVal = Number.isFinite(g.value) ? g.value : 0;
    g.setValueAtTime(currentVal, now);

    if (forceImmediate) {
      g.setValueAtTime(target, now);
      return;
    }

    let rampSec = DUCK_RAMP_SEC;
    if (target === 0) {
      rampSec = MUTE_RAMP_SEC;
    } else if (prev === 0) {
      rampSec = UNMUTE_RAMP_SEC;
    }
    g.linearRampToValueAtTime(target, now + rampSec);
  }

  /**
   * Smoothly modulates craft ambience parameters each animation frame.
   * Never creates or unlocks an AudioContext before the first user gesture.
   *
   * @param {{
   *   craft?: string,
   *   craftId?: string,
   *   type?: string,
   *   speed?: number,
   *   speedNorm?: number,
   *   maxSpeed?: number,
   *   burnerIntensity?: number,
   *   burner?: number,
   *   windSpeed?: number
   * } | null} craftState
   * @param {number} [dt=0.0167]
   */
  update(craftState, dt = 1 / 60) {
    if (this._disposed || !this._unlocked || !this._graphReady || !this._ctx) return;

    // Auto-resume iPadOS Safari AudioContext if suspended or interrupted once unlocked
    if (
      (this._ctx.state === 'suspended' || this._ctx.state === 'interrupted') &&
      !this._isEffectivelyMuted()
    ) {
      this._tryResumeContext(false);
    }

    // Keep master ducking & mute synced with EthnoAudioEngine playback state
    this._syncMasterGain(false);
    if (this._isEffectivelyMuted()) return;

    const step = Number.isFinite(dt) ? clamp(dt, 0, 0.2) : 1 / 60;
    this._wavePhaseA = (this._wavePhaseA + step * 0.82) % (Math.PI * 2); // ~7.7s primary ocean swell
    this._wavePhaseB = (this._wavePhaseB + step * 0.46) % (Math.PI * 2); // ~13.7s secondary modulation
    this._driftPhase = (this._driftPhase + step * 0.55) % (Math.PI * 2);

    const state = craftState || {};
    const craftId = normalizeCraftId(state.craft ?? state.craftId ?? state.type ?? state.mode);

    let speedNorm = 0;
    if (Number.isFinite(state.speedNorm)) {
      speedNorm = clamp(state.speedNorm, 0, 1);
    } else if (Number.isFinite(state.speed)) {
      const refMax =
        Number.isFinite(state.maxSpeed) && state.maxSpeed > 0
          ? state.maxSpeed
          : craftId === 'plane'
            ? 13.5
            : craftId === 'balloon'
              ? 4.5
              : 5.7;
      speedNorm = clamp(Math.abs(state.speed) / refMax, 0, 1);
    }

    const burnerIntensity = Number.isFinite(state.burnerIntensity)
      ? clamp(state.burnerIntensity, 0, 1)
      : Number.isFinite(state.burner)
        ? clamp(state.burner, 0, 1)
        : 0;

    const windNorm = Number.isFinite(state.windSpeed)
      ? clamp(state.windSpeed, 0, 1)
      : Number.isFinite(state.wind?.speedKt)
        ? clamp(state.wind.speedKt / 30, 0, 1)
        : 0.35;

    const now = this._ctx.currentTime;
    const smoothTc = 0.14;

    // Slow organic ocean swell wave [0..1]
    const waveLfo =
      0.5 +
      0.34 * Math.sin(this._wavePhaseA) +
      0.16 * Math.sin(this._wavePhaseB);

    // 1. Ship ambience (cutoff 260–520 Hz modulated by speed & slow wave LFO)
    const shipActive = craftId === 'ship';
    const shipCutoff = clamp(260 + speedNorm * 165 + waveLfo * 95, 260, 520);
    const shipGainTarget = shipActive ? 0.44 + speedNorm * 0.38 + waveLfo * 0.14 : 0;
    this._shipFilter.frequency.setTargetAtTime(shipCutoff, now, smoothTc);
    this._shipGain.gain.setTargetAtTime(shipGainTarget, now, 0.18);

    // 2. Balloon ambience (620 Hz airy breeze ~0.022 net gain + 240 Hz burner sigh if > 0.15)
    const balloonActive = craftId === 'balloon';
    const balloonAirFreq = 620 + Math.sin(this._driftPhase) * 28 + windNorm * 24;
    // 0.305 * AMBIENCE_ACTIVE_GAIN (0.072) = 0.022 net gain — ultra-quiet altitude hush
    const balloonAirTarget = balloonActive ? 0.305 : 0;
    this._balloonAirFilter.frequency.setTargetAtTime(balloonAirFreq, now, 0.2);
    this._balloonAirGain.gain.setTargetAtTime(balloonAirTarget, now, 0.22);

    const burnerOn = balloonActive && burnerIntensity > 0.15;
    const burnerNorm = burnerOn ? clamp((burnerIntensity - 0.15) / 0.85, 0, 1) : 0;
    const burnerCutoff = 225 + burnerNorm * 35; // Warm centered around ~240 Hz
    const burnerGainTarget = burnerOn ? 0.24 + burnerNorm * 0.56 : 0;
    this._burnerFilter.frequency.setTargetAtTime(burnerCutoff, now, 0.08);
    this._burnerGain.gain.setTargetAtTime(burnerGainTarget, now, burnerOn ? 0.07 : 0.16);

    // 3. Seaplane ambience (velvety 64–88 Hz prop purr + soft slipstream, combined net <= 0.045)
    const planeActive = craftId === 'plane';
    const propFreq = clamp(64 + speedNorm * 24 + Math.sin(this._driftPhase * 1.4) * 0.6, 64, 88);
    // Max combined channel gain: (0.24 + 0.17) + (0.11 + 0.10) = 0.62 * 0.072 = 0.0446 <= 0.045!
    const propGainTarget = planeActive ? 0.24 + speedNorm * 0.17 : 0;
    const planeAirFreq = 440 + speedNorm * 210;
    const planeAirTarget = planeActive ? 0.11 + speedNorm * 0.10 : 0;

    this._propOscTri.frequency.setTargetAtTime(propFreq, now, smoothTc);
    this._propOscSin.frequency.setTargetAtTime(propFreq + 0.35, now, smoothTc);
    this._propLP.frequency.setTargetAtTime(165 + speedNorm * 38, now, smoothTc);
    this._propGain.gain.setTargetAtTime(propGainTarget, now, 0.2);

    this._planeAirFilter.frequency.setTargetAtTime(planeAirFreq, now, smoothTc);
    this._planeAirGain.gain.setTargetAtTime(planeAirTarget, now, 0.2);
  }

  /**
   * Mutes or unmutes VoyageAudio (and keeps EthnoAudioEngine in sync).
   * @param {boolean} muted
   */
  setMuted(muted) {
    this._muted = Boolean(muted);
    try {
      if (
        this._ethnoAudio &&
        typeof this._ethnoAudio.setMuted === 'function' &&
        this._ethnoAudio.isMuted?.() !== this._muted
      ) {
        this._ethnoAudio.setMuted(this._muted);
      }
    } catch {
      // Ignore external audio bridge errors
    }
    if (!this._muted && this._unlocked && this._isResumableState(this._ctx)) {
      this._tryResumeContext(true);
    }
    this._syncMasterGain(false);
  }

  /** @returns {boolean} */
  isMuted() {
    return this._isEffectivelyMuted();
  }

  /**
   * Smoothly ducks ambience down to 0.004 over 0.25s when Port Journal,
   * spoken greetings, or world music are active.
   * @param {boolean} ducked
   */
  setDucked(ducked) {
    this._ducked = Boolean(ducked);
    this._syncMasterGain(false);
  }

  /**
   * Enables or disables gentle regional real-music whispers when crossing into new nations.
   * @param {boolean} enabled
   */
  setRegionalWhispers(enabled) {
    this._regionalWhispersEnabled = Boolean(enabled);
  }

  /** @returns {boolean} */
  isRegionalWhispersEnabled() {
    return this._regionalWhispersEnabled;
  }

  /**
   * Called when the player enters a nation's waters/airspace (or null in international waters).
   * Gently cues EthnoAudioEngine.playRadioWhisper(country) with an 18s cooldown,
   * strictly suppressed while muted, ducked (Port Journal open), or while user music/speech plays.
   *
   * @param {object | null} country
   * @returns {boolean} True if a regional whisper was triggered
   */
  notifyCountryZone(country) {
    if (this._disposed) return false;

    if (!country) {
      this._lastCountryIso = null;
      return false;
    }

    const iso = String(
      country.iso2 || country.cca2 || country.code || country.iso || country.id || country.name || ''
    )
      .trim()
      .toUpperCase();
    if (!iso) return false;

    if (iso === this._lastCountryIso) return false;
    this._lastCountryIso = iso;

    if (!this._regionalWhispersEnabled) return false;
    if (!this._unlocked) return false;
    if (this._isEffectivelyMuted()) return false;
    if (this._ducked) return false;
    if (this._isEthnoPlaying()) return false;

    const now = nowMs();
    if (now - this._lastWhisperAt < WHISPER_COOLDOWN_MS) {
      return false;
    }

    if (this._ethnoAudio && typeof this._ethnoAudio.playRadioWhisper === 'function') {
      this._lastWhisperAt = now;
      try {
        this._ethnoAudio.playRadioWhisper(country);
        return true;
      } catch {
        return false;
      }
    }

    return false;
  }

  // --------------------------------------------------------------------------
  // Internal Foley Synth Helpers (Soft-Enveloped, Zero-Click, <= 0.14 Gain)
  // --------------------------------------------------------------------------

  _getFoleyOut() {
    if (!this._ctx || !this._graphReady) return null;
    return this._foleyGain || this._ctx.destination;
  }

  _playSoftTone({
    offset = 0,
    type = 'sine',
    freqStart = 440,
    freqEnd = null,
    attack = 0.006,
    decay = 0.25,
    gain = 0.08,
    lowpassHz = null
  }) {
    const ctx = this._ctx;
    const out = this._getFoleyOut();
    if (!ctx || !out) return;

    const t = ctx.currentTime + 0.005 + Math.max(0, offset);
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(clamp(freqStart, 40, 10000), t);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(
        clamp(freqEnd, 40, 10000),
        t + Math.max(0.02, decay * 0.7)
      );
    }

    const g = ctx.createGain();
    const peak = clamp(gain, 0.0001, 0.14);
    const atk = Math.max(0.004, attack);
    const dur = Math.max(atk + 0.02, decay);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    if (lowpassHz) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(clamp(lowpassHz, 120, 9000), t);
      osc.connect(lp);
      lp.connect(g);
    } else {
      osc.connect(g);
    }

    g.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  _playSoftNoise({
    offset = 0,
    duration = 0.2,
    filterType = 'bandpass',
    freqStart = 600,
    freqEnd = 300,
    q = 1.2,
    attack = 0.02,
    gain = 0.07
  }) {
    const ctx = this._ctx;
    const out = this._getFoleyOut();
    if (!ctx || !out || !this._noiseBuffer) return;

    const t = ctx.currentTime + 0.005 + Math.max(0, offset);
    const src = ctx.createBufferSource();
    src.buffer = this._noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(clamp(freqStart, 100, 8000), t);
    if (freqEnd && freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(clamp(freqEnd, 100, 8000), t + duration);
    }

    const g = ctx.createGain();
    const peak = clamp(gain, 0.0001, 0.14);
    const atk = Math.min(Math.max(0.005, attack), duration * 0.45);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(out);

    const randOffset = (Math.random() * (NOISE_LOOP_SECONDS * 0.5)) % (NOISE_LOOP_SECONDS * 0.5);
    src.start(t, randOffset, duration + 0.03);
    src.stop(t + duration + 0.03);
  }

  // --------------------------------------------------------------------------
  // Tactile Nautical & Explorer Micro-Foley
  // --------------------------------------------------------------------------

  /**
   * Tactile craft transition sound:
   *  - 'ship': soft wooden hull splash
   *  - 'balloon': warm rising air/burner whoosh
   *  - 'plane': gentle vintage prop spool + airy chime
   * @param {string} craftId
   * @returns {boolean}
   */
  playCraftSwitch(craftId) {
    if (this._disposed || this._isEffectivelyMuted()) return false;
    if (!this.unlock() || !this._ctx) return false;

    const id = normalizeCraftId(craftId);

    if (id === 'ship') {
      // Soft wooden hull splash + warm timber resonance + brass rigging shimmer
      this._playSoftNoise({
        duration: 0.28,
        filterType: 'bandpass',
        freqStart: 880,
        freqEnd: 310,
        q: 1.1,
        attack: 0.018,
        gain: 0.095
      });
      this._playSoftTone({
        type: 'sine',
        freqStart: 196,
        freqEnd: 108,
        attack: 0.006,
        decay: 0.17,
        gain: 0.088
      });
      this._playSoftTone({
        offset: 0.04,
        type: 'sine',
        freqStart: 587.33,
        attack: 0.01,
        decay: 0.24,
        gain: 0.036
      });
      return true;
    }

    if (id === 'balloon') {
      // Warm rising flame/air whoosh + gentle buoyant lift tone
      this._playSoftNoise({
        duration: 0.36,
        filterType: 'lowpass',
        freqStart: 190,
        freqEnd: 480,
        q: 0.9,
        attack: 0.065,
        gain: 0.095
      });
      this._playSoftNoise({
        offset: 0.14,
        duration: 0.26,
        filterType: 'bandpass',
        freqStart: 580,
        freqEnd: 420,
        q: 1.2,
        attack: 0.04,
        gain: 0.042
      });
      this._playSoftTone({
        offset: 0.03,
        type: 'triangle',
        freqStart: 392.0,
        freqEnd: 523.25,
        attack: 0.045,
        decay: 0.34,
        gain: 0.048,
        lowpassHz: 1400
      });
      return true;
    }

    // Seaplane: gentle vintage prop spool + slipstream sweep + luminous fifth chime
    this._playSoftTone({
      type: 'triangle',
      freqStart: 70,
      freqEnd: 112,
      attack: 0.025,
      decay: 0.25,
      gain: 0.065,
      lowpassHz: 260
    });
    this._playSoftNoise({
      offset: 0.01,
      duration: 0.24,
      filterType: 'bandpass',
      freqStart: 460,
      freqEnd: 1380,
      q: 1.1,
      attack: 0.03,
      gain: 0.055
    });
    this._playSoftTone({
      offset: 0.03,
      type: 'sine',
      freqStart: 440.0,
      attack: 0.01,
      decay: 0.28,
      gain: 0.055
    });
    this._playSoftTone({
      offset: 0.095,
      type: 'sine',
      freqStart: 659.25,
      attack: 0.01,
      decay: 0.34,
      gain: 0.05
    });
    return true;
  }

  /**
   * Resonant warm brass ship's bell harmonic (two pure damped partials).
   * @returns {boolean}
   */
  playAnchorDrop() {
    if (this._disposed || this._isEffectivelyMuted()) return false;
    if (!this.unlock() || !this._ctx) return false;

    // Two pure damped brass bell partials (warm C5 fundamental + gently beating octave partial)
    this._playSoftTone({
      type: 'sine',
      freqStart: 523.25,
      attack: 0.005,
      decay: 1.35,
      gain: 0.105
    });
    this._playSoftTone({
      type: 'sine',
      freqStart: 1048.5,
      attack: 0.004,
      decay: 0.82,
      gain: 0.05
    });
    return true;
  }

  /**
   * Delicate pentatonic glass/celesta two-note whisper for horizon sightings.
   * Respects mute, ducking, and active voice/music playback, and never creates
   * an AudioContext before the user's first gesture.
   * @returns {boolean}
   */
  playSightingChime() {
    if (this._disposed || !this._unlocked || !this._ctx) return false;
    if (this._isEffectivelyMuted() || this._ducked || this._isEthnoPlaying()) return false;

    const now = nowMs();
    if (now - this._lastSightingAt < SIGHTING_DEBOUNCE_MS) return false;
    this._lastSightingAt = now;

    const pair = SIGHTING_MOTIFS[this._sightingStep % SIGHTING_MOTIFS.length];
    this._sightingStep += 1;

    // First celesta whisper note + delicate glass harmonic
    this._playSoftTone({
      offset: 0,
      type: 'sine',
      freqStart: pair[0],
      attack: 0.012,
      decay: 0.62,
      gain: 0.052
    });
    this._playSoftTone({
      offset: 0,
      type: 'sine',
      freqStart: pair[0] * 3,
      attack: 0.006,
      decay: 0.14,
      gain: 0.012
    });

    // Second resolving pentatonic note
    this._playSoftTone({
      offset: 0.115,
      type: 'sine',
      freqStart: pair[1],
      attack: 0.014,
      decay: 0.78,
      gain: 0.048
    });
    this._playSoftTone({
      offset: 0.115,
      type: 'sine',
      freqStart: pair[1] * 2,
      attack: 0.008,
      decay: 0.2,
      gain: 0.011
    });

    return true;
  }

  /**
   * Passport/logbook stamp chime: delegates cleanly to EthnoAudioEngine.playStampSound()
   * when available, with a crisp warm ink-stamp thud + brass chime fallback.
   * @returns {boolean}
   */
  playStampChime() {
    if (this._disposed || this._isEffectivelyMuted()) return false;

    if (this._ethnoAudio && typeof this._ethnoAudio.playStampSound === 'function') {
      this.unlock();
      try {
        this._ethnoAudio.playStampSound();
        return true;
      } catch {
        // Fall through to standalone stamp chime
      }
    }

    if (!this.unlock() || !this._ctx) return false;

    // Warm fallback stamp thud + brass seal chime
    this._playSoftTone({
      type: 'sine',
      freqStart: 158,
      freqEnd: 56,
      attack: 0.004,
      decay: 0.11,
      gain: 0.125
    });
    this._playSoftNoise({
      duration: 0.035,
      filterType: 'bandpass',
      freqStart: 1100,
      freqEnd: 650,
      q: 1.4,
      attack: 0.004,
      gain: 0.05
    });
    this._playSoftTone({
      offset: 0.055,
      type: 'sine',
      freqStart: 523.25,
      attack: 0.008,
      decay: 0.36,
      gain: 0.068
    });
    this._playSoftTone({
      offset: 0.125,
      type: 'sine',
      freqStart: 783.99,
      attack: 0.008,
      decay: 0.46,
      gain: 0.062
    });
    return true;
  }

  /**
   * Stops and disconnects all VoyageAudio Web Audio nodes cleanly.
   */
  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    this._unbindLifecycleListeners();
    this._unbindContextListeners();

    const stoppable = [this._noiseSource, this._propOscTri, this._propOscSin];
    for (const node of stoppable) {
      if (!node) continue;
      try { node.stop(); } catch {}
      try { node.disconnect(); } catch {}
    }

    const disconnectable = [
      this._shipFilter,
      this._shipGain,
      this._balloonAirFilter,
      this._balloonAirGain,
      this._burnerFilter,
      this._burnerGain,
      this._propLP,
      this._propGain,
      this._planeAirFilter,
      this._planeAirGain,
      this._ambienceLP,
      this.ambienceMasterGain,
      this._foleyGain
    ];
    for (const node of disconnectable) {
      if (!node) continue;
      try { node.disconnect(); } catch {}
    }

    if (this._ownsContext && this._ctx && typeof this._ctx.close === 'function') {
      try {
        const res = this._ctx.close();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {}
    }

    this._noiseSource = null;
    this._noiseBuffer = null;
    this._propOscTri = null;
    this._propOscSin = null;
    this._shipFilter = null;
    this._shipGain = null;
    this._balloonAirFilter = null;
    this._balloonAirGain = null;
    this._burnerFilter = null;
    this._burnerGain = null;
    this._propLP = null;
    this._propGain = null;
    this._planeAirFilter = null;
    this._planeAirGain = null;
    this._ambienceLP = null;
    this.ambienceMasterGain = null;
    this._foleyGain = null;
    this._ctx = null;
    this._graphReady = false;
    this._unlocked = false;
  }
}

export default VoyageAudio;

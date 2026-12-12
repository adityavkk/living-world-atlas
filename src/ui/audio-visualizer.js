// Museum-Grade Real-Time Audio Spectrum & Harmonic Visualizer for Living World Atlas
// Inspired by Smithsonian Folkways listening stations & Radiooooo's tactile sonic warmth.
//
// Styles:
//   - 'bars'     : Compact 24-bar luminous golden-emerald frequency spectrum (Overview Spoken Greeting card)
//   - 'harmonic' : Wide obsidian-and-brass oscilloscope ribbon + soft radial harmonic halo +
//                  subtle mirrored spectrum + pitch-tuned pad strike rings (Music Studio header)
//
// Performance Discipline:
//   - DPR-aware Canvas2D (clamped to 2x), zero per-frame allocations, no expensive shadowBlur
//   - Smooth exponential attack/release envelopes; automatically stops requestAnimationFrame
//     (0% idle CPU) after audio stops and decays to its serene resting hairline baseline!
//   - Organic simulated vocal cadence wave when Browser OS speechSynthesis is active
//     (which bypasses Web Audio's AnalyserNode).

const TWO_PI = Math.PI * 2;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, rad);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export class AudioVisualizer {
  /**
   * Flexible constructor:
   *   new AudioVisualizer()
   *   new AudioVisualizer(ethnoAudio, { style: 'harmonic' })
   *   new AudioVisualizer({ audioEngine: ethnoAudio, style: 'bars' })
   */
  constructor(audioSourceOrOpts = null, maybeOpts = {}) {
    let initialAudio = null;
    let initialOpts = {};

    if (
      audioSourceOrOpts &&
      typeof audioSourceOrOpts === 'object' &&
      !audioSourceOrOpts.getAnalyserData &&
      !audioSourceOrOpts.getAnalyserNode &&
      !audioSourceOrOpts.getByteFrequencyData
    ) {
      initialOpts = { ...audioSourceOrOpts };
      initialAudio =
        audioSourceOrOpts.audioEngine ||
        audioSourceOrOpts.audioBridge ||
        audioSourceOrOpts.ethnoAudio ||
        audioSourceOrOpts.analyser ||
        null;
    } else {
      initialAudio = audioSourceOrOpts || null;
      initialOpts = { ...(maybeOpts || {}) };
    }

    this._audio = initialAudio;
    this._speechEngine = initialOpts.speechEngine || null;
    this._style = initialOpts.style === 'bars' ? 'bars' : 'harmonic';
    this._channel = initialOpts.channel || 'all'; // 'all' | 'speech' | 'music'
    this._dprMax = clamp(Number(initialOpts.dprMax) || 2, 1, 2);
    this._accentGold = initialOpts.accentPrimary || '#e5b869';
    this._accentChampagne = '#f6dfa8';
    this._accentTeal = initialOpts.accentSecondary || '#38d9c0';
    this._showBackdrop = initialOpts.showBackdrop !== false;

    this._canvas = null;
    this._ctx = null;
    this._cssW = 0;
    this._cssH = 0;
    this._dpr = 1;

    // Cached gradients (rebuilt only on resize)
    this._barGrad = null;
    this._waveGrad = null;
    this._gradWidth = 0;

    // Playback & envelope state
    this._explicitActive = false;
    this._activeMode = 'auto'; // 'auto' | 'music' | 'speech' | 'browser-tts' | 'tts' | 'pad' | 'idle'
    this._rafId = null;
    this._lastFrameMs = 0;
    this._calmFrames = 0;
    this._haloEnergy = 0;
    this._haloFocusX = 0.5;
    this._targetHaloFocusX = 0.5;
    this._disposed = false;

    // Reusable typed buffers (zero per-frame allocations)
    this._barCount = this._style === 'bars'
      ? clamp(Number(initialOpts.barCount) || 24, 12, 48)
      : clamp(Number(initialOpts.barCount) || 32, 16, 64);
    this._barEnvelopes = new Float32Array(this._barCount);
    this._peakEnvelopes = new Float32Array(this._barCount);
    this._freqScratch = new Uint8Array(64);
    this._timeScratch = new Uint8Array(256);
    this._waveSmooth = new Float32Array(96);
    this._impulses = [];

    // Observers & listeners
    this._resizeObserver = null;
    this._unsubscribeActivity = null;
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._boundDraw = this._frame.bind(this);
  }

  // --------------------------------------------------------------------------
  // Lifecycle: mount / attach / setActive / triggerImpulse / dispose
  // --------------------------------------------------------------------------

  mount(canvasEl, opts = {}) {
    if (!canvasEl || typeof canvasEl.getContext !== 'function') return this;

    // Clean any previous mount without permanently marking disposed
    this._detachMount();
    this._disposed = false;

    if (opts && typeof opts === 'object') {
      if (opts.style === 'bars' || opts.style === 'harmonic') {
        this._style = opts.style;
      }
      if (opts.channel) this._channel = opts.channel;
      if (opts.dprMax) this._dprMax = clamp(Number(opts.dprMax) || 2, 1, 2);
      if (opts.accentPrimary) this._accentGold = opts.accentPrimary;
      if (opts.accentSecondary) this._accentTeal = opts.accentSecondary;
      if (typeof opts.showBackdrop === 'boolean') this._showBackdrop = opts.showBackdrop;
      if (opts.speechEngine) this._speechEngine = opts.speechEngine;

      const nextAudio = opts.audioEngine || opts.audioBridge || opts.ethnoAudio || opts.analyser;
      if (nextAudio) this._audio = nextAudio;

      const requestedBars = Number(opts.barCount);
      const nextCount = Number.isFinite(requestedBars) && requestedBars >= 8
        ? clamp(Math.round(requestedBars), 8, 64)
        : (this._style === 'bars' ? 24 : 32);
      if (nextCount !== this._barCount) {
        this._barCount = nextCount;
        this._barEnvelopes = new Float32Array(this._barCount);
        this._peakEnvelopes = new Float32Array(this._barCount);
      }
    }

    this._canvas = canvasEl;
    this._ctx = canvasEl.getContext('2d');
    this._barEnvelopes.fill(0);
    this._peakEnvelopes.fill(0);
    this._waveSmooth.fill(0);
    this._impulses.length = 0;
    this._haloEnergy = 0;
    this._calmFrames = 0;

    // The initial observer delivery sizes the canvas before paint. Measuring
    // each panel as the journal is being assembled forces a full layout.
    if (typeof ResizeObserver === 'function') {
      try {
        this._resizeObserver = new ResizeObserver(() => {
          if (!this._disposed && this._canvas) {
            this.resize();
          }
        });
        this._resizeObserver.observe(canvasEl);
      } catch { this._resizeObserver = null; }
    }
    if (!this._resizeObserver) this.resize();

    // Pause cleanly when page/tab is backgrounded
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }

    // Auto-subscribe to EthnoAudioEngine activity notifications so idle visualizers
    // wake up automatically on pad taps, melody playback, or spoken greetings!
    if (this._audio && typeof this._audio.subscribeActivity === 'function') {
      this._unsubscribeActivity = this._audio.subscribeActivity((evt) => {
        this._handleAudioActivityEvent(evt);
      });
    }

    // If audio is already actively playing on our channel, kick off RAF immediately
    if (this._explicitActive || this._isEngineActiveForChannel()) {
      this._ensureLoopRunning();
    }

    return this;
  }

  // Alias matching Issue #7 signature: attach(canvasEl, audioBridge, opts)
  attach(canvasEl, audioBridge = null, opts = {}) {
    return this.mount(canvasEl, {
      ...(opts || {}),
      ...(audioBridge ? { audioEngine: audioBridge } : {})
    });
  }

  setActive(isPlaying, mode = 'auto') {
    const nextActive = Boolean(isPlaying);
    this._explicitActive = nextActive;
    if (mode && typeof mode === 'string') {
      this._activeMode = mode;
    } else if (!nextActive) {
      this._activeMode = 'auto';
    }

    if (nextActive) {
      this._calmFrames = 0;
      this._ensureLoopRunning();
    } else if (!this._rafId && this._ctx) {
      // Already stopped — ensure clean resting baseline is visible
      this._renderIdleFrame();
    }
    return this;
  }

  /**
   * Emit a pitch-tuned luminous ring/peak impulse (e.g. on Playable Scale Pad tap).
   */
  triggerImpulse(freqHz = 440, velocity = 0.85, padIndex = null) {
    if (this._disposed || !this._canvas) return;
    const normPitch = Number.isFinite(Number(padIndex))
      ? clamp(Number(padIndex) / 7, 0.08, 0.92)
      : clamp((Math.log2(clamp(freqHz || 440, 110, 1760) / 160)) / 3.2, 0.08, 0.92);

    this._targetHaloFocusX = 0.16 + normPitch * 0.68;
    this._haloEnergy = Math.max(this._haloEnergy, clamp(velocity || 0.85, 0.35, 1.0));

    // Seed a focused peak in the bar envelope near the played pitch
    const centerBar = clamp(Math.round(normPitch * (this._barCount - 1)), 0, this._barCount - 1);
    const boost = clamp((velocity || 0.85) * 0.88, 0.25, 0.96);
    for (let i = Math.max(0, centerBar - 2); i <= Math.min(this._barCount - 1, centerBar + 2); i++) {
      const falloff = 1 - Math.abs(i - centerBar) * 0.28;
      this._barEnvelopes[i] = Math.max(this._barEnvelopes[i], boost * falloff);
      this._peakEnvelopes[i] = Math.max(this._peakEnvelopes[i], this._barEnvelopes[i]);
    }

    if (this._style === 'harmonic') {
      if (this._impulses.length >= 6) this._impulses.shift();
      this._impulses.push({
        xFrac: this._targetHaloFocusX,
        bornAt: performance.now(),
        durationMs: 560,
        strength: clamp(velocity || 0.85, 0.4, 1.0),
        warmth: normPitch
      });
    }

    this._calmFrames = 0;
    this._ensureLoopRunning();
  }

  resize() {
    if (!this._canvas || !this._ctx) return;
    const dpr = typeof window !== 'undefined'
      ? clamp(window.devicePixelRatio || 1, 1, this._dprMax)
      : 1;
    const rect = typeof this._canvas.getBoundingClientRect === 'function'
      ? this._canvas.getBoundingClientRect()
      : null;

    const defaultW = this._style === 'bars' ? 280 : 360;
    const defaultH = this._style === 'bars' ? 38 : 84;

    const cssW = Math.max(
      48,
      Math.round(
        (rect && rect.width > 0 ? rect.width : 0) ||
        this._canvas.clientWidth ||
        (this._canvas.width ? this._canvas.width / (this._dpr || 1) : 0) ||
        defaultW
      )
    );
    const cssH = Math.max(
      24,
      Math.round(
        (rect && rect.height > 0 ? rect.height : 0) ||
        this._canvas.clientHeight ||
        (this._canvas.height ? this._canvas.height / (this._dpr || 1) : 0) ||
        defaultH
      )
    );

    const backingW = Math.round(cssW * dpr);
    const backingH = Math.round(cssH * dpr);

    if (this._canvas.width !== backingW || this._canvas.height !== backingH) {
      this._canvas.width = backingW;
      this._canvas.height = backingH;
    }

    this._cssW = cssW;
    this._cssH = cssH;
    this._dpr = dpr;
    this._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this._rebuildGradients();

    if (!this._rafId) {
      this._renderIdleFrame();
    }
  }

  isRunning() {
    return this._rafId !== null;
  }

  getStyle() {
    return this._style;
  }

  getMode() {
    return this._activeMode;
  }

  dispose() {
    this._disposed = true;
    this._explicitActive = false;
    this._detachMount();
    this._audio = null;
    this._speechEngine = null;
  }

  destroy() {
    this.dispose();
  }

  // --------------------------------------------------------------------------
  // Internal Event Wiring & Loop Management
  // --------------------------------------------------------------------------

  _detachMount() {
    this._stopLoop();
    if (this._resizeObserver) {
      try { this._resizeObserver.disconnect(); } catch {}
      this._resizeObserver = null;
    }
    if (this._unsubscribeActivity) {
      try { this._unsubscribeActivity(); } catch {}
      this._unsubscribeActivity = null;
    }
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    this._canvas = null;
    this._ctx = null;
    this._barGrad = null;
    this._waveGrad = null;
    this._gradWidth = 0;
  }

  _handleVisibilityChange() {
    if (this._disposed) return;
    if (typeof document !== 'undefined' && document.hidden) {
      this._stopLoop();
    } else if (this._explicitActive || this._isEngineActiveForChannel()) {
      this._ensureLoopRunning();
    }
  }

  _handleAudioActivityEvent(evt) {
    if (this._disposed || !evt || !this._canvas) return;
    const type = evt.type || '';

    if (type === 'stop' || type === 'speech-end') {
      if (this._channel === 'speech' && type === 'speech-end') {
        this._explicitActive = false;
      }
      return;
    }

    const isSpeechEvt = type === 'speech';
    const isMusicEvt = type === 'pad' || type === 'note' || type === 'melody';

    if (this._channel === 'speech' && !isSpeechEvt) return;
    if (this._channel === 'music' && !isMusicEvt) return;

    if (type === 'pad') {
      this.triggerImpulse(evt.freqHz || 440, evt.velocity || 0.85, evt.padIndex);
      return;
    }

    if (type === 'note') {
      this.triggerImpulse(evt.freqHz || 440, (evt.velocity || 0.78) * 0.85, null);
      return;
    }

    if (isSpeechEvt && evt.mode === 'browser-tts') {
      this._activeMode = 'browser-tts';
    } else if (isSpeechEvt) {
      this._activeMode = 'speech';
    } else if (type === 'melody') {
      this._activeMode = 'music';
    }

    this._calmFrames = 0;
    this._ensureLoopRunning();
  }

  _rebuildGradients() {
    if (!this._ctx || this._cssW <= 0) return;
    if (this._gradWidth === this._cssW && this._barGrad && this._waveGrad) return;

    const barGrad = this._ctx.createLinearGradient(0, 0, this._cssW, 0);
    barGrad.addColorStop(0, this._accentGold);
    barGrad.addColorStop(0.52, this._accentChampagne);
    barGrad.addColorStop(1, this._accentTeal);
    this._barGrad = barGrad;

    const waveGrad = this._ctx.createLinearGradient(0, 0, this._cssW, 0);
    waveGrad.addColorStop(0, this._accentGold);
    waveGrad.addColorStop(0.5, '#fae6b8');
    waveGrad.addColorStop(1, this._accentTeal);
    this._waveGrad = waveGrad;

    this._gradWidth = this._cssW;
  }

  _ensureLoopRunning() {
    if (this._disposed || !this._canvas || !this._ctx) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this._rafId !== null) return;
    if (typeof requestAnimationFrame !== 'function') return;

    this._lastFrameMs = performance.now();
    this._rafId = requestAnimationFrame(this._boundDraw);
  }

  _stopLoop() {
    if (this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
    }
    this._rafId = null;
  }

  // --------------------------------------------------------------------------
  // Audio Signal Sampling (Real Web Audio AnalyserNode + Graceful TTS Cadence)
  // --------------------------------------------------------------------------

  _isEngineActiveForChannel() {
    if (this._audio && typeof this._audio.isMuted === 'function' && this._audio.isMuted()) {
      return false;
    }
    if (this._audio && typeof this._audio.getActivityState === 'function') {
      const st = this._audio.getActivityState();
      if (this._channel === 'speech') return Boolean(st.speechActive);
      if (this._channel === 'music') return Boolean(st.musicActive || (!st.speechActive && st.isPlaying));
      return Boolean(st.isPlaying);
    }
    if (this._speechEngine && this._channel === 'speech') {
      try {
        return Boolean(this._speechEngine.getStatus?.().isSpeaking);
      } catch {}
    }
    if (this._audio && typeof this._audio.isPlaying === 'function') {
      return Boolean(this._audio.isPlaying());
    }
    return false;
  }

  _isBrowserTtsActive() {
    if (this._activeMode === 'browser-tts' || this._activeMode === 'tts') {
      return this._explicitActive || this._isEngineActiveForChannel();
    }
    if (this._audio && typeof this._audio.getActivityState === 'function') {
      const st = this._audio.getActivityState();
      if (st.speechActive && st.speechMode === 'browser-tts') return true;
    }
    if (this._speechEngine && typeof this._speechEngine.getStatus === 'function') {
      try {
        const s = this._speechEngine.getStatus();
        if (s.isSpeaking && (s.lastMode === 'speech-synthesis' || s.lastMode === 'speech-synthesis-romanized')) {
          return true;
        }
      } catch {}
    }
    return false;
  }

  _sampleSignals(now) {
    const freqBuf = this._freqScratch;
    const timeBuf = this._timeScratch;
    let hasFreqSignal = false;
    let hasTimeSignal = false;

    const isMuted = Boolean(
      this._audio && typeof this._audio.isMuted === 'function' && this._audio.isMuted()
    );

    if (!isMuted && this._audio) {
      // 1. Prefer EthnoAudioEngine / Bridge helpers (already wired to master AnalyserNode)
      try {
        if (typeof this._audio.getAnalyserData === 'function') {
          const data = this._audio.getAnalyserData();
          if (data && data.length) {
            const n = Math.min(freqBuf.length, data.length);
            for (let i = 0; i < n; i++) {
              freqBuf[i] = data[i];
              if (data[i] > 3) hasFreqSignal = true;
            }
          }
        } else {
          const analyser =
            typeof this._audio.getAnalyserNode === 'function'
              ? this._audio.getAnalyserNode()
              : (typeof this._audio.getByteFrequencyData === 'function' ? this._audio : null);
          if (analyser && typeof analyser.getByteFrequencyData === 'function') {
            analyser.getByteFrequencyData(freqBuf);
            for (let i = 0; i < freqBuf.length; i++) {
              if (freqBuf[i] > 3) {
                hasFreqSignal = true;
                break;
              }
            }
          }
        }
      } catch {}

      try {
        if (typeof this._audio.getTimeDomainData === 'function') {
          const td = this._audio.getTimeDomainData();
          if (td && td.length) {
            const n = Math.min(timeBuf.length, td.length);
            for (let i = 0; i < n; i++) {
              timeBuf[i] = td[i];
              if (Math.abs(td[i] - 128) > 1) hasTimeSignal = true;
            }
          }
        } else {
          const analyser =
            typeof this._audio.getAnalyserNode === 'function'
              ? this._audio.getAnalyserNode()
              : (typeof this._audio.getByteTimeDomainData === 'function' ? this._audio : null);
          if (analyser && typeof analyser.getByteTimeDomainData === 'function') {
            analyser.getByteTimeDomainData(timeBuf);
            for (let i = 0; i < timeBuf.length; i++) {
              if (Math.abs(timeBuf[i] - 128) > 1) {
                hasTimeSignal = true;
                break;
              }
            }
          }
        }
      } catch {}
    }

    const engineActive = !isMuted && this._isEngineActiveForChannel();
    const isTts = !isMuted && this._isBrowserTtsActive();
    const wantActive = !isMuted && (this._explicitActive || engineActive);

    // Subtle organic vocal cadence simulation when Browser speechSynthesis is active
    // (which cannot be tapped by Web Audio AnalyserNode) OR when active in headless audio mode
    if (wantActive && (!hasFreqSignal || isTts)) {
      this._synthesizeOrganicCadence(now, freqBuf, timeBuf, isTts);
      hasFreqSignal = true;
      hasTimeSignal = true;
    } else if (!wantActive && !hasFreqSignal) {
      freqBuf.fill(0);
      timeBuf.fill(128);
    }

    return { freqBuf, timeBuf, hasFreqSignal, hasTimeSignal, wantActive, isTts };
  }

  _synthesizeOrganicCadence(now, freqBuf, timeBuf, isSpeechLike) {
    const t = now * 0.001;
    // Natural multi-rate syllable & phrase prosody envelope (non-mechanical)
    const syllableA = 0.5 + 0.5 * Math.sin(t * 11.4 + Math.sin(t * 2.9) * 1.1);
    const syllableB = 0.5 + 0.5 * Math.sin(t * 7.1 + 1.4);
    const phraseBreath = 0.52 + 0.48 * Math.sin(t * 2.15);
    const envelope = isSpeechLike
      ? clamp((0.22 + 0.78 * Math.pow(syllableA * 0.65 + syllableB * 0.35, 1.35)) * phraseBreath, 0.14, 0.94)
      : clamp((0.36 + 0.64 * (0.5 + 0.5 * Math.sin(t * 5.2))) * (0.72 + 0.28 * Math.cos(t * 1.9)), 0.22, 0.9);

    const formant1 = isSpeechLike ? 9 + 3.5 * Math.sin(t * 3.4) : 12 + 5 * Math.sin(t * 2.3);
    const formant2 = isSpeechLike ? 22 + 5.0 * Math.cos(t * 2.7) : 28 + 6 * Math.cos(t * 1.8);

    for (let i = 0; i < freqBuf.length; i++) {
      const d1 = (i - formant1) / 5.2;
      const d2 = (i - formant2) / 7.4;
      const l1 = Math.exp(-0.5 * d1 * d1);
      const l2 = 0.52 * Math.exp(-0.5 * d2 * d2);
      const micro = 0.8 + 0.2 * Math.sin(t * 9.3 + i * 0.62);
      freqBuf[i] = clamp(Math.round((l1 + l2) * micro * envelope * 208), 0, 255);
    }

    const len = timeBuf.length;
    const cycles = isSpeechLike ? 2.4 + 0.5 * Math.sin(t * 3.1) : 3.0;
    const amp = envelope * 46;
    for (let i = 0; i < len; i++) {
      const u = i / (len - 1);
      const edge = Math.sin(u * Math.PI);
      const p = u * TWO_PI * cycles + t * 9.5;
      const w = Math.sin(p) * 0.66 + Math.sin(p * 2.03 + 0.6) * 0.24 + Math.sin(p * 3.01 - 0.4) * 0.1;
      timeBuf[i] = clamp(Math.round(128 + w * amp * edge), 0, 255);
    }
  }

  // --------------------------------------------------------------------------
  // 60 FPS Render Loop & Automatic Idle-Settle Shutdown
  // --------------------------------------------------------------------------

  _frame(now) {
    if (this._disposed || !this._ctx || !this._canvas) {
      this._rafId = null;
      return;
    }

    const dtSec = clamp((now - (this._lastFrameMs || now)) / 1000, 0.004, 0.06);
    this._lastFrameMs = now;
    const dtNorm = dtSec * 60; // normalized to 60 FPS

    const { freqBuf, timeBuf, wantActive, isTts } = this._sampleSignals(now);

    // 1. Update smooth exponential attack/release bar envelopes
    const count = this._barCount;
    const maxBinSpan = Math.min(46, freqBuf.length - 1);
    const attackAlpha = 1 - Math.pow(1 - 0.42, dtNorm);
    const releaseAlpha = 1 - Math.pow(1 - 0.14, dtNorm);
    const peakDecay = 0.011 * dtNorm;

    let maxBar = 0;
    let energySum = 0;
    let weightedIdx = 0;

    for (let i = 0; i < count; i++) {
      let target = 0;
      if (wantActive || freqBuf[1] > 3 || freqBuf[4] > 3) {
        // Gentle log-curved bin mapping for rich musical & vocal spread
        const frac = i / Math.max(1, count - 1);
        const curved = Math.pow(frac, 1.18);
        const bin = clamp(Math.floor(1 + curved * (maxBinSpan - 1)), 0, freqBuf.length - 1);
        const neighbor = clamp(bin + 1, 0, freqBuf.length - 1);
        const raw = (freqBuf[bin] * 0.68 + freqBuf[neighbor] * 0.32) / 255;

        // Subtle museum bell-curve symmetry weight (keeps edges refined, center luminous)
        const symmetry = 0.46 + 0.54 * Math.sin(frac * Math.PI);
        target = clamp(Math.pow(raw, 0.88) * symmetry * (isTts ? 0.92 : 1.08), 0, 1);
      }

      const prev = this._barEnvelopes[i];
      const next = target > prev
        ? prev + (target - prev) * attackAlpha
        : prev + (target - prev) * releaseAlpha;
      const clean = next < 0.002 ? 0 : next;
      this._barEnvelopes[i] = clean;

      if (clean >= this._peakEnvelopes[i]) {
        this._peakEnvelopes[i] = clean;
      } else {
        this._peakEnvelopes[i] = Math.max(0, this._peakEnvelopes[i] - peakDecay);
      }

      if (clean > maxBar) maxBar = clean;
      energySum += clean;
      weightedIdx += i * clean;
    }

    const avgEnergy = energySum / count;
    if (energySum > 0.08) {
      const centroidFrac = weightedIdx / (energySum * Math.max(1, count - 1));
      this._targetHaloFocusX = 0.22 + centroidFrac * 0.56;
    }
    this._haloFocusX += (this._targetHaloFocusX - this._haloFocusX) * (1 - Math.pow(1 - 0.08, dtNorm));
    const haloTarget = Math.min(1, avgEnergy * 1.7 + maxBar * 0.45);
    this._haloEnergy += (haloTarget - this._haloEnergy) * (1 - Math.pow(1 - (haloTarget > this._haloEnergy ? 0.28 : 0.1), dtNorm));
    if (this._haloEnergy < 0.002) this._haloEnergy = 0;

    // 2. Update smoothed oscilloscope waveform samples (harmonic mode)
    let maxWave = 0;
    if (this._style === 'harmonic') {
      const wLen = this._waveSmooth.length;
      const waveBlend = 1 - Math.pow(1 - 0.38, dtNorm);
      const waveRelease = 1 - Math.pow(1 - 0.16, dtNorm);
      for (let i = 0; i < wLen; i++) {
        const u = i / (wLen - 1);
        const srcIdx = Math.min(timeBuf.length - 1, Math.floor(u * (timeBuf.length - 1)));
        const rawSigned = (timeBuf[srcIdx] - 128) / 128;
        const hann = Math.sin(u * Math.PI); // seamless horizon anchor at edges
        const targetSample = clamp(rawSigned * 1.45, -1, 1) * hann;
        const prev = this._waveSmooth[i];
        const blend = Math.abs(targetSample) > Math.abs(prev) ? waveBlend : waveRelease;
        const next = prev + (targetSample - prev) * blend;
        this._waveSmooth[i] = Math.abs(next) < 0.002 ? 0 : next;
        const absVal = Math.abs(this._waveSmooth[i]);
        if (absVal > maxWave) maxWave = absVal;
      }
    }

    // 3. Prune completed pad strike rings
    for (let i = this._impulses.length - 1; i >= 0; i--) {
      if (now - this._impulses[i].bornAt >= this._impulses[i].durationMs) {
        this._impulses.splice(i, 1);
      }
    }

    // 4. Render current frame
    if (this._style === 'bars') {
      this._renderBarsFrame(now, avgEnergy);
    } else {
      this._renderHarmonicFrame(now, avgEnergy);
    }

    // 5. Auto-settle & halt RAF (0% idle CPU) once silent and decayed!
    const settled =
      !wantActive &&
      maxBar < 0.006 &&
      maxWave < 0.006 &&
      this._haloEnergy < 0.006 &&
      this._impulses.length === 0;

    if (settled) {
      this._calmFrames += 1;
      if (this._calmFrames >= 10) {
        this._barEnvelopes.fill(0);
        this._peakEnvelopes.fill(0);
        this._waveSmooth.fill(0);
        this._haloEnergy = 0;
        this._renderIdleFrame();
        this._rafId = null;
        return;
      }
    } else {
      this._calmFrames = 0;
    }

    this._rafId = requestAnimationFrame(this._boundDraw);
  }

  // --------------------------------------------------------------------------
  // Museum Renderers: Idle Baseline, 'bars' Spectrum, 'harmonic' Oscilloscope
  // --------------------------------------------------------------------------

  _renderIdleFrame() {
    if (!this._ctx || this._cssW <= 0 || this._cssH <= 0) return;
    const ctx = this._ctx;
    const w = this._cssW;
    const h = this._cssH;
    const midY = h * 0.5;

    ctx.clearRect(0, 0, w, h);

    if (this._style === 'bars') {
      if (this._showBackdrop) {
        ctx.fillStyle = 'rgba(6, 13, 24, 0.36)';
        drawRoundedRect(ctx, 0, 0, w, h, 8);
        ctx.fill();
      }

      // Serene museum hairline baseline
      ctx.strokeStyle = 'rgba(229, 184, 105, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(10, midY);
      ctx.lineTo(w - 10, midY);
      ctx.stroke();

      // 24 resting subtle antique-gold micro-pips
      const count = this._barCount;
      const padX = 12;
      const availW = Math.max(24, w - padX * 2);
      const gap = Math.max(2.5, Math.min(5, availW / (count * 3.1)));
      const barW = Math.max(2, (availW - gap * (count - 1)) / count);

      this._rebuildGradients();
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = this._barGrad || this._accentGold;
      for (let i = 0; i < count; i++) {
        const frac = i / Math.max(1, count - 1);
        const pipH = 2.6 + Math.sin(frac * Math.PI) * 2.2;
        const x = padX + i * (barW + gap);
        drawRoundedRect(ctx, x, midY - pipH * 0.5, barW, pipH, barW * 0.5);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    // 'harmonic' resting obsidian-and-brass listening station state
    if (this._showBackdrop) {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(6, 13, 24, 0.84)');
      bg.addColorStop(1, 'rgba(9, 18, 32, 0.72)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle archival calibration ticks
    ctx.strokeStyle = 'rgba(229, 184, 105, 0.08)';
    ctx.lineWidth = 1;
    const tickStep = Math.max(28, Math.round(w / 10));
    ctx.beginPath();
    for (let x = tickStep; x < w; x += tickStep) {
      ctx.moveTo(x, midY - 4);
      ctx.lineTo(x, midY + 4);
    }
    ctx.stroke();

    // Serene brass-gold equilibrium ribbon hairline
    this._rebuildGradients();
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = this._waveGrad || this._accentGold;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(12, midY);
    ctx.lineTo(w - 12, midY);
    ctx.stroke();

    // Delicate center brass jewel
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = this._accentGold;
    ctx.beginPath();
    ctx.arc(w * 0.5, midY, 2.2, 0, TWO_PI);
    ctx.fill();
    ctx.restore();
  }

  _renderBarsFrame(now, avgEnergy) {
    const ctx = this._ctx;
    const w = this._cssW;
    const h = this._cssH;
    const midY = h * 0.5;
    const count = this._barCount;

    ctx.clearRect(0, 0, w, h);
    this._rebuildGradients();

    if (this._showBackdrop) {
      ctx.fillStyle = 'rgba(6, 13, 24, 0.42)';
      drawRoundedRect(ctx, 0, 0, w, h, 8);
      ctx.fill();
    }

    // Warm subtle center radiance behind bars proportional to voice energy
    if (avgEnergy > 0.02) {
      const r = Math.max(w * 0.36, 60);
      const glow = ctx.createRadialGradient(w * 0.5, midY, 2, w * 0.5, midY, r);
      glow.addColorStop(0, `rgba(229, 184, 105, ${(0.18 * avgEnergy).toFixed(3)})`);
      glow.addColorStop(0.55, `rgba(56, 217, 192, ${(0.10 * avgEnergy).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(56, 217, 192, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    }

    // Center hairline
    ctx.strokeStyle = `rgba(229, 184, 105, ${(0.15 + avgEnergy * 0.18).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(10, midY);
    ctx.lineTo(w - 10, midY);
    ctx.stroke();

    const padX = 12;
    const availW = Math.max(24, w - padX * 2);
    const gap = Math.max(2.5, Math.min(5, availW / (count * 3.1)));
    const barW = Math.max(2, (availW - gap * (count - 1)) / count);
    const maxBarH = Math.max(8, h - 10);

    // Lightweight atmospheric glow pass (no shadowBlur!)
    ctx.save();
    ctx.fillStyle = this._barGrad || this._accentGold;
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < count; i++) {
      const v = this._barEnvelopes[i];
      if (v <= 0.02) continue;
      const bh = Math.max(4, v * maxBarH + 4);
      const x = padX + i * (barW + gap) - 1;
      drawRoundedRect(ctx, x, midY - bh * 0.5, barW + 2, bh, (barW + 2) * 0.5);
      ctx.fill();
    }

    // Crisp luminous golden-emerald bars
    for (let i = 0; i < count; i++) {
      const v = this._barEnvelopes[i];
      const frac = i / Math.max(1, count - 1);
      const basePip = 2.6 + Math.sin(frac * Math.PI) * 2.0;
      const bh = Math.max(basePip, v * maxBarH);
      const x = padX + i * (barW + gap);
      ctx.globalAlpha = 0.34 + clamp(v * 0.92, 0, 0.66);
      drawRoundedRect(ctx, x, midY - bh * 0.5, barW, bh, barW * 0.5);
      ctx.fill();

      // Delicate drifting champagne-gold peak dot
      const pk = this._peakEnvelopes[i];
      if (pk > 0.14) {
        const pkY = midY - Math.min(maxBarH * 0.5, pk * maxBarH * 0.5 + 2.5);
        ctx.globalAlpha = clamp(pk * 0.8, 0.15, 0.78);
        ctx.fillStyle = this._accentChampagne;
        ctx.beginPath();
        ctx.arc(x + barW * 0.5, pkY, Math.min(1.6, barW * 0.38), 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = this._barGrad || this._accentGold;
      }
    }
    ctx.restore();
  }

  _renderHarmonicFrame(now, avgEnergy) {
    const ctx = this._ctx;
    const w = this._cssW;
    const h = this._cssH;
    const midY = h * 0.5;

    ctx.clearRect(0, 0, w, h);
    this._rebuildGradients();

    // 1. Recessed obsidian listening-station glass backdrop
    if (this._showBackdrop) {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(5, 11, 21, 0.86)');
      bg.addColorStop(1, 'rgba(9, 18, 32, 0.74)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Soft Radial Harmonic Halo (blooms warmly with musical energy & pitch centroid)
    const haloIntensity = clamp(this._haloEnergy, 0, 1);
    if (haloIntensity > 0.01) {
      const cx = w * this._haloFocusX;
      const radius = Math.max(h * 0.9, w * (0.28 + haloIntensity * 0.24));
      const halo = ctx.createRadialGradient(cx, midY, 2, cx, midY, radius);
      halo.addColorStop(0, `rgba(246, 223, 168, ${(0.24 * haloIntensity).toFixed(3)})`);
      halo.addColorStop(0.38, `rgba(229, 184, 105, ${(0.14 * haloIntensity).toFixed(3)})`);
      halo.addColorStop(0.72, `rgba(56, 217, 192, ${(0.08 * haloIntensity).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(56, 217, 192, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
    }

    // 3. Subtle archival calibration ticks + center horizon
    ctx.strokeStyle = 'rgba(229, 184, 105, 0.09)';
    ctx.lineWidth = 1;
    const tickStep = Math.max(28, Math.round(w / 10));
    ctx.beginPath();
    ctx.moveTo(10, midY);
    ctx.lineTo(w - 10, midY);
    for (let x = tickStep; x < w; x += tickStep) {
      ctx.moveTo(x, midY - 4);
      ctx.lineTo(x, midY + 4);
    }
    ctx.stroke();

    // 4. Back layer: delicate mirrored brass-gold harmonic bars
    const count = this._barCount;
    const padX = 14;
    const availW = Math.max(32, w - padX * 2);
    const gap = Math.max(2.5, availW / (count * 2.8));
    const barW = Math.max(1.8, (availW - gap * (count - 1)) / count);
    const maxBarH = Math.max(10, h - 18);

    ctx.save();
    ctx.fillStyle = this._barGrad || this._accentGold;
    for (let i = 0; i < count; i++) {
      const v = this._barEnvelopes[i];
      if (v <= 0.012) continue;
      const bh = Math.max(3, v * maxBarH);
      const x = padX + i * (barW + gap);
      ctx.globalAlpha = 0.14 + v * 0.34;
      drawRoundedRect(ctx, x, midY - bh * 0.5, barW, bh, barW * 0.5);
      ctx.fill();
    }
    ctx.restore();

    // 5. Pitch-tuned expanding golden resonance rings on scale pad strikes
    if (this._impulses.length > 0) {
      ctx.save();
      for (const imp of this._impulses) {
        const p = clamp((now - imp.bornAt) / imp.durationMs, 0, 1);
        const eased = 1 - Math.pow(1 - p, 2.4);
        const rx = w * imp.xFrac;
        const rad = 6 + eased * Math.min(w * 0.24, h * 0.85);
        const alpha = (1 - p) * (1 - p) * 0.55 * imp.strength;
        ctx.strokeStyle = imp.warmth > 0.55
          ? `rgba(56, 217, 192, ${alpha.toFixed(3)})`
          : `rgba(246, 223, 168, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6 * (1 - p * 0.5);
        ctx.beginPath();
        ctx.arc(rx, midY, rad, 0, TWO_PI);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Front layer: silky quadratic-Bézier oscilloscope waveform ribbon
    const wLen = this._waveSmooth.length;
    const waveAmp = (h * 0.42);
    const leftX = 12;
    const spanW = Math.max(20, w - 24);

    const traceWave = (scaleY, phaseOffset = 0) => {
      ctx.beginPath();
      for (let i = 0; i < wLen; i++) {
        const idx = clamp(i + phaseOffset, 0, wLen - 1);
        const x = leftX + (i / (wLen - 1)) * spanW;
        const y = midY + this._waveSmooth[idx] * waveAmp * scaleY;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          const prevIdx = clamp(i - 1 + phaseOffset, 0, wLen - 1);
          const prevX = leftX + ((i - 1) / (wLen - 1)) * spanW;
          const prevY = midY + this._waveSmooth[prevIdx] * waveAmp * scaleY;
          ctx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
        }
      }
      ctx.lineTo(leftX + spanW, midY);
    };

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Subtle secondary harmonic echo ribbon
    ctx.globalAlpha = 0.22 + avgEnergy * 0.16;
    ctx.strokeStyle = this._accentTeal;
    ctx.lineWidth = 1.1;
    traceWave(-0.55, 2);
    ctx.stroke();

    // Soft atmospheric outer glow pass (fast, zero shadowBlur)
    ctx.globalAlpha = 0.22 + haloIntensity * 0.2;
    ctx.strokeStyle = this._waveGrad || this._accentGold;
    ctx.lineWidth = 4.6;
    traceWave(1.0, 0);
    ctx.stroke();

    // Luminous crisp antique-gold-to-teal core oscilloscope filament
    ctx.globalAlpha = 0.84 + haloIntensity * 0.16;
    ctx.strokeStyle = this._waveGrad || this._accentChampagne;
    ctx.lineWidth = 1.8;
    traceWave(1.0, 0);
    ctx.stroke();
    ctx.restore();
  }
}

export default AudioVisualizer;

// Recorded Native & Regional Neural Speech Engine for Living World Atlas
//
// Tier 1 (Primary): Bundled country-specific regional neural greeting clips (.m4a)
//         decoded via Web Audio AudioBufferSourceNode (playbackRate = slow ? 0.78 : 1.0)
//         routed cleanly through ethnoAudio's master chain & AnalyserNode, with exact
//         buffer-duration word karaoke synchronization.
// Tier 2: HTML5 <audio> element fallback (with pitch-preserving slow speed) if
//         decodeAudioData is unavailable or rejects.
// Offline / Unavailable: Honest offline-unavailable status + clean onEnd callback.
//         (ZERO robotic OS browser window.speechSynthesis fallback — 100% honest provenance!)

function normalizeLangTag(tag) {
  if (!tag || typeof tag !== 'string') return 'en-US';
  return tag.trim().replace(/_/g, '-');
}

function normalizeAssetUrl(file) {
  if (!file || typeof file !== 'string') return '';
  const trimmed = file.trim();
  if (/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(trimmed)) return trimmed;
  return `./${trimmed}`;
}

function extractGreetingInfo(country) {
  if (!country) {
    return {
      iso2: '',
      languageName: '',
      nativeText: 'Hello',
      romanizedText: 'Hello',
      langTag: 'en-US',
      words: ['Hello'],
      displayWordCount: 1,
      greetingAudio: null
    };
  }

  if (typeof country === 'string') {
    const clean = country.trim() || 'Hello';
    const words = clean.split(/\s+/).filter(Boolean);
    return {
      iso2: '',
      languageName: '',
      nativeText: clean,
      romanizedText: clean,
      langTag: 'en-US',
      words: words.length ? words : ['Hello'],
      displayWordCount: Math.max(1, words.length),
      greetingAudio: null
    };
  }

  const iso2 = String(country.iso2 || country.cca2 || country.code || '').trim().toUpperCase();
  const g = country.greeting;
  const gObj = g && typeof g === 'object' ? g : null;

  const languageName = String(
    gObj?.languageName ||
      gObj?.language ||
      (Array.isArray(country.languages)
        ? (typeof country.languages[0] === 'string' ? country.languages[0] : country.languages[0]?.name)
        : country.language) ||
      ''
  ).trim();

  const phraseNativeText = String(gObj?.phraseNative || '').trim();
  const nativeText = String(
    gObj?.native ||
      gObj?.text ||
      gObj?.script ||
      gObj?.phrase ||
      phraseNativeText ||
      (typeof g === 'string' ? g : '') ||
      country.greetingNative ||
      country.nativeGreeting ||
      ''
  ).trim();

  const romanizedText = String(
    gObj?.romanized ||
      gObj?.romanization ||
      gObj?.phonetic ||
      gObj?.pronunciation ||
      gObj?.latin ||
      country.greetingRomanized ||
      country.greetingPhonetic ||
      country.romanizedGreeting ||
      ''
  ).trim();

  const englishFallback = String(
    gObj?.english || gObj?.meaning || gObj?.translation || country.greetingMeaning || 'Hello'
  ).trim();

  const langTag = normalizeLangTag(
    country.greetingAudio?.langTag ||
      gObj?.langTag ||
      gObj?.bcp47 ||
      gObj?.locale ||
      gObj?.lang ||
      country.langTag ||
      country.bcp47 ||
      country.languageTag ||
      country.locale ||
      'en-US'
  );

  const displaySource = phraseNativeText || nativeText || romanizedText || englishFallback || 'Hello';
  const displayWords = displaySource.split(/\s+/).filter(Boolean);

  return {
    iso2,
    languageName,
    nativeText: nativeText || romanizedText || englishFallback,
    romanizedText: romanizedText || nativeText || englishFallback,
    langTag,
    words: displayWords.length ? displayWords : ['Hello'],
    displayWordCount: Math.max(1, displayWords.length),
    greetingAudio: country.greetingAudio || gObj?.audio || null
  };
}

const AZURE_NEURAL_LICENSE = 'Microsoft Azure Neural TTS (pre-rendered via edge-tts)';

function sanitizeVoiceSource(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  if (/^regional\s+neural\s+voice$/i.test(s)) return 'Regional Neural Voice';
  if (/^regional\s+neural\s+guide$/i.test(s)) return 'Regional Neural Guide';
  if (/^native studio voice$/i.test(s)) return 'Synthesized Voice (Apple TTS)';
  if (/^phonetic voice guide$/i.test(s)) return 'Phonetic Guide (Apple TTS)';
  return s;
}

function sanitizeVoiceLicense(raw, isRegionalNeural = false) {
  const s = String(raw || '').trim();
  if (!s) return isRegionalNeural ? AZURE_NEURAL_LICENSE : null;
  if (/^bundled\s+regional\s+neural\s+audio$/i.test(s)) return AZURE_NEURAL_LICENSE;
  return s;
}

function inferClipScope(spokenText, isHuman = false) {
  if (isHuman) return 'greeting';
  const clean = String(spokenText || '').trim();
  if (!clean) return 'greeting';
  const words = clean.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  if (words.length >= 4) return 'phrase';
  const clauses = clean
    .split(/[!?।.]+/)
    .map((c) => c.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)))
    .filter((c) => c.length > 0);
  if (clauses.length >= 2 && clauses.some((c) => c.length >= 2)) return 'phrase';
  return 'greeting';
}

// ============================================================================
// LanguageSpeechEngine
// ============================================================================

export class LanguageSpeechEngine {
  constructor(ethnoAudio = null) {
    this.ethnoAudio = ethnoAudio || null;
    this._fallbackCtx = null;

    // Pre-rendered native greeting manifest & decoded AudioBuffer LRU cache
    this._manifest = {};
    this._manifestPromise = null;
    this._bufferCache = new Map();
    this._fetchPromises = new Map();

    this._muted = false;
    this._speechCalls = 0;
    this._lastLang = null;
    this._lastMode = 'idle';
    this._lastVoiceLabel = null;
    this._lastVoiceSource = null;
    this._lastSpeaker = null;
    this._lastSourceFile = null;
    this._lastLicense = null;
    this._lastSpokenText = null;
    this._lastClipScope = null;
    this._isSpeaking = false;

    this._sessionId = 0;
    this._timers = [];
    this._activeOnEnd = null;
    this._activeSource = null;
    this._activeGain = null;
    this._activeHtmlAudio = null;

    // iPadOS / iOS Safari AudioContext 'interrupted' & 'suspended' fallback recovery hooks
    this._fallbackUnlocked = false;
    this._fallbackNeedsPulse = false;
    this._fallbackHooksAttached = false;
    this._fallbackStateListenerCtx = null;
    this._lastFallbackResumeAt = -Infinity;

    this._onVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        this._attemptFallbackResume(false);
      }
    };
    this._onPageShow = () => {
      this._attemptFallbackResume(false);
    };
    this._onTouchEndRecovery = () => {
      const ctx = this._fallbackCtx;
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'suspended' || ctx.state === 'interrupted' || this._fallbackNeedsPulse) {
        this._attemptFallbackResume(true);
      }
    };
    this._onFallbackStateChange = () => {
      const ctx = this._fallbackCtx;
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'interrupted' || ctx.state === 'suspended') {
        this._fallbackNeedsPulse = true;
        if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
          this._attemptFallbackResume(false);
        }
      } else if (ctx.state === 'running') {
        this._fallbackNeedsPulse = false;
      }
    };
  }

  // --------------------------------------------------------------------------
  // Greetings Manifest & Voice Lookup
  // --------------------------------------------------------------------------

  async setManifest(greetingsManifest = './assets/audio/greetings/manifest.json') {
    if (greetingsManifest && typeof greetingsManifest === 'object') {
      this._manifest = { ...this._manifest, ...greetingsManifest };
      return this._manifest;
    }
    if (typeof greetingsManifest === 'string' && typeof fetch === 'function') {
      if (!this._manifestPromise) {
        this._manifestPromise = fetch(greetingsManifest)
          .then((res) => (res.ok ? res.json() : {}))
          .then((data) => {
            if (data && typeof data === 'object') {
              this._manifest = { ...this._manifest, ...data };
            }
            return this._manifest;
          })
          .catch(() => this._manifest);
      }
      return this._manifestPromise;
    }
    return this._manifest;
  }

  async _ensureManifestReady() {
    if (Object.keys(this._manifest).length > 0) return this._manifest;
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      return this.setManifest('./assets/audio/greetings/manifest.json');
    }
    return this._manifest;
  }

  getGreetingInfo(country) {
    const info = extractGreetingInfo(country);
    const manifestClip = info.iso2 ? (this._manifest[info.iso2] || null) : null;
    const embeddedClip = info.greetingAudio && typeof info.greetingAudio === 'object'
      ? info.greetingAudio
      : null;
    // Prefer live manifest clip exclusively when loaded so stale embedded metadata
    // (such as old sourceFile/speaker on a replaced greeting) never leaks through!
    const clip = (manifestClip && manifestClip.file) ? manifestClip : (embeddedClip || manifestClip || null);
    const voiceSource = sanitizeVoiceSource(clip?.voiceSource);
    const isHuman = Boolean(voiceSource && /human|lingua\s*libre|wikimedia\s*commons/i.test(voiceSource));
    const isRegionalNeural = Boolean(!isHuman && voiceSource && /regional\s+neural/i.test(voiceSource));
    const isNeural = Boolean(!isHuman && voiceSource && /kokoro|neural/i.test(voiceSource));
    const spokenText = clip?.spokenText || info.nativeText;
    const rawScope = String(clip?.clipScope || '').trim().toLowerCase();
    const clipScope = rawScope === 'greeting' || rawScope === 'phrase'
      ? rawScope
      : inferClipScope(spokenText, isHuman);
    const usePhraseWords = clipScope === 'phrase' && Boolean(clip?.spokenText);
    const phraseWords = usePhraseWords
      ? String(clip.spokenText).trim().split(/\s+/).filter(Boolean)
      : info.words;
    return {
      ...info,
      langTag: clip?.bcp47 || clip?.langTag || info.langTag,
      bcp47: clip?.bcp47 || clip?.langTag || info.langTag,
      words: phraseWords.length ? phraseWords : info.words,
      displayWordCount: Math.max(1, (phraseWords.length ? phraseWords : info.words).length),
      file: clip?.file || null,
      voiceLabel: clip?.voiceLabel || null,
      voiceSource,
      speaker: clip?.speaker || null,
      sourceFile: clip?.sourceFile || null,
      license: sanitizeVoiceLicense(clip?.license, isRegionalNeural),
      isHuman,
      isNeural,
      durationSec: clip?.durationSec || null,
      spokenText,
      englishText: clip?.englishText || null,
      romanizedText: clip?.romanizedText || null,
      clipScope,
      ...(clip?.spokenLanguage ? { spokenLanguage: clip.spokenLanguage } : {}),
      ...(clip?.secondaryOfficialLanguage ? { secondaryOfficialLanguage: clip.secondaryOfficialLanguage } : {})
    };
  }

  // Convenience alias matching generic callers
  speak(country, options = {}) {
    return this.speakGreeting(country, options);
  }

  // --------------------------------------------------------------------------
  // Primary Public API: speakGreeting()
  // --------------------------------------------------------------------------

  speakGreeting(country, { slow = false, onWord = null, onEnd = null } = {}) {
    this.stop();

    const info = extractGreetingInfo(country);
    this._sessionId += 1;
    const session = this._sessionId;

    this._speechCalls += 1;
    this._lastLang = info.langTag;

    const isMuted =
      this._muted ||
      Boolean(
        this.ethnoAudio &&
          typeof this.ethnoAudio.isMuted === 'function' &&
          this.ethnoAudio.isMuted()
      );
    if (isMuted) {
      this._lastMode = 'muted';
      this._isSpeaking = false;
      if (typeof onEnd === 'function') {
        const t = setTimeout(() => {
          try { onEnd(); } catch {}
        }, 0);
        this._timers.push(t);
      }
      return;
    }

    // Unlock AudioContext synchronously inside user gesture (critical for iPad Safari)
    this._ensureAudioReady();

    this._isSpeaking = true;
    this._activeOnEnd = typeof onEnd === 'function' ? onEnd : null;

    // Optimistically populate clip metadata synchronously if already available
    // Prefer live manifest clip over potentially older embedded country metadata
    const manifestHit = info.iso2 ? (this._manifest[info.iso2] || null) : null;
    const immediateClip = manifestHit?.file
      ? manifestHit
      : (info.greetingAudio?.file ? info.greetingAudio : null);

    if (immediateClip?.file) {
      const immediateSource = sanitizeVoiceSource(immediateClip.voiceSource) || 'Regional Neural Voice';
      const immediateHuman = /human|lingua\s*libre|wikimedia\s*commons/i.test(immediateSource);
      const immediateRegionalNeural = !immediateHuman && /regional\s+neural/i.test(immediateSource);
      const immediateSpoken = immediateClip.spokenText || info.nativeText;
      this._lastLang = immediateClip.bcp47 || immediateClip.langTag || info.langTag;
      this._lastMode = 'recorded-voice';
      this._lastVoiceLabel = immediateClip.voiceLabel || 'Regional Neural Voice';
      this._lastVoiceSource = immediateSource;
      this._lastSpeaker = immediateClip.speaker || null;
      this._lastSourceFile = immediateClip.sourceFile || null;
      this._lastLicense = sanitizeVoiceLicense(immediateClip.license, immediateRegionalNeural);
      this._lastSpokenText = immediateSpoken;
      this._lastClipScope =
        immediateClip.clipScope === 'greeting' || immediateClip.clipScope === 'phrase'
          ? immediateClip.clipScope
          : inferClipScope(immediateSpoken, immediateHuman);
    }

    this._runRecordedSpeechPipeline(session, info, immediateClip, { slow, onWord });
  }

  async _runRecordedSpeechPipeline(session, info, immediateClip, { slow, onWord }) {
    let clip = immediateClip;
    if (info.iso2 && Object.keys(this._manifest).length === 0) {
      const manifest = await this._ensureManifestReady();
      if (session !== this._sessionId) return;
      if (manifest?.[info.iso2]?.file) {
        clip = manifest[info.iso2];
      }
    } else if (!clip?.file && info.iso2) {
      const manifest = await this._ensureManifestReady();
      if (session !== this._sessionId) return;
      clip = manifest?.[info.iso2] || null;
    }

    const hasManifestClip = Boolean(clip?.file);
    let clipFailed = false;
    if (hasManifestClip) {
      const url = normalizeAssetUrl(clip.file);
      const resolvedSource = sanitizeVoiceSource(clip.voiceSource) || 'Regional Neural Voice';
      const resolvedHuman = /human|lingua\s*libre|wikimedia\s*commons/i.test(resolvedSource);
      const resolvedRegionalNeural = !resolvedHuman && /regional\s+neural/i.test(resolvedSource);
      const resolvedSpoken = clip.spokenText || info.nativeText;
      this._lastLang = clip.bcp47 || clip.langTag || info.langTag;
      this._lastMode = 'recorded-voice';
      this._lastVoiceLabel = clip.voiceLabel || 'Regional Neural Voice';
      this._lastVoiceSource = resolvedSource;
      this._lastSpeaker = clip.speaker || null;
      this._lastSourceFile = clip.sourceFile || null;
      this._lastLicense = sanitizeVoiceLicense(clip.license, resolvedRegionalNeural);
      this._lastSpokenText = resolvedSpoken;
      this._lastClipScope =
        clip.clipScope === 'greeting' || clip.clipScope === 'phrase'
          ? clip.clipScope
          : inferClipScope(resolvedSpoken, resolvedHuman);

      // Tier 1: Decoded Web Audio AudioBufferSourceNode routed through ethnoAudio master chain & AnalyserNode
      const playedWebAudio = await this._playClipViaWebAudio(session, url, info, clip, { slow, onWord });
      if (playedWebAudio || session !== this._sessionId) return;

      // Tier 2: HTML5 <audio> fallback if decodeAudioData rejected
      const playedHtml = await this._playClipViaHtmlAudio(session, url, info, clip, { slow, onWord });
      if (playedHtml || session !== this._sessionId) return;

      clipFailed = true;
    }

    if (session !== this._sessionId) return;

    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

    // Never fall back to robotic OS/browser TTS (window.speechSynthesis):
    // if a manifest recording failed to load or the user is offline, emit an honest
    // offline-unavailable status and invoke onEnd cleanly with ZERO OS TTS playback.
    if (hasManifestClip || clipFailed || isOffline) {
      const status = this._notifyOfflineUnavailable(info);
      this._finishSession(session, status);
      return;
    }

    const status = {
      mode: 'unavailable',
      voiceSource: null,
      isOffline: false
    };
    this._lastMode = status.mode;
    this._lastVoiceLabel = null;
    this._lastVoiceSource = null;
    this._lastSpeaker = null;
    this._lastSourceFile = null;
    this._lastLicense = null;
    this._lastSpokenText = null;
    this._lastClipScope = null;
    this._finishSession(session, status);
  }

  _scheduleWordHighlights(session, wordCount, totalDurationSec, onWord) {
    const count = Math.max(1, wordCount || 1);
    const totalMs = Math.max(350, Math.round(totalDurationSec * 1000));

    // Highlight word 0 immediately as speech begins
    if (typeof onWord === 'function') {
      try { onWord(0); } catch {}
    }

    if (count <= 1) return;

    // Distribute remaining word highlights smoothly across ~88% of actual voice duration
    const usableMs = Math.max(250, totalMs * 0.88);
    const stepMs = usableMs / count;
    for (let i = 1; i < count; i++) {
      const delayMs = Math.round(i * stepMs);
      const t = setTimeout(() => {
        if (session !== this._sessionId) return;
        if (typeof onWord === 'function') {
          try { onWord(i); } catch {}
        }
        if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
          this.ethnoAudio.notifyExternalAudioActivity(
            Math.max(260, Math.round(stepMs + 140)),
            240 + (i % 3) * 40,
            'recorded-voice'
          );
        }
      }, delayMs);
      this._timers.push(t);
    }
  }

  async _loadClipBuffer(url, ctx) {
    if (!url || !ctx || typeof fetch !== 'function') return null;
    if (this._bufferCache.has(url)) return this._bufferCache.get(url);
    if (this._fetchPromises.has(url)) return this._fetchPromises.get(url);

    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        return res.arrayBuffer();
      })
      .then((arr) => ctx.decodeAudioData(arr.slice(0)))
      .then((decoded) => {
        this._fetchPromises.delete(url);
        if (decoded) {
          if (this._bufferCache.size >= 48) {
            const oldest = this._bufferCache.keys().next().value;
            this._bufferCache.delete(oldest);
          }
          this._bufferCache.set(url, decoded);
        }
        return decoded;
      })
      .catch((err) => {
        this._fetchPromises.delete(url);
        throw err;
      });

    this._fetchPromises.set(url, p);
    return p;
  }

  async _playClipViaWebAudio(session, url, info, clip, { slow, onWord }) {
    const ctx = this._ensureAudioReady();
    const dest = this._getOutputDestination(ctx);
    if (!ctx || !dest) return false;

    try {
      const buffer = await this._loadClipBuffer(url, ctx);
      if (session !== this._sessionId) return true;
      if (!buffer) return false;

      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        try { await ctx.resume(); } catch {}
      }
      if (session !== this._sessionId) return true;

      const rate = slow ? 0.78 : 1.0;
      const effectiveDurSec = Math.max(0.35, buffer.duration / rate);

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;

      const gain = ctx.createGain();
      const now = ctx.currentTime + 0.004;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(1.0, now + 0.018);

      src.connect(gain);
      gain.connect(dest);

      this._activeSource = src;
      this._activeGain = gain;
      this._lastMode = 'recorded-voice';

      const activeMs = Math.round(effectiveDurSec * 1000) + 180;
      if (this.ethnoAudio && typeof this.ethnoAudio.setSpeechActive === 'function') {
        this.ethnoAudio.setSpeechActive(true, 'recorded-voice', activeMs);
      }
      if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
        this.ethnoAudio.notifyExternalAudioActivity(activeMs, 265, 'recorded-voice');
      }

      const activeWordCount = (clip?.clipScope === 'phrase' && clip?.spokenText)
        ? Math.max(1, String(clip.spokenText).trim().split(/\s+/).filter(Boolean).length)
        : info.displayWordCount;
      this._scheduleWordHighlights(session, activeWordCount, effectiveDurSec, onWord);

      src.onended = () => {
        this._finishSession(session);
      };

      const safety = setTimeout(() => {
        this._finishSession(session);
      }, Math.round(effectiveDurSec * 1000) + 550);
      this._timers.push(safety);

      src.start(now);
      return true;
    } catch {
      return false;
    }
  }

  _playClipViaHtmlAudio(session, url, info, clip, { slow, onWord }) {
    if (typeof Audio === 'undefined') return Promise.resolve(false);
    return new Promise((resolve) => {
      if (session !== this._sessionId) {
        resolve(true);
        return;
      }

      const el = new Audio();
      el.preload = 'auto';
      el.src = url;
      const rate = slow ? 0.78 : 1.0;
      el.playbackRate = rate;
      if ('preservesPitch' in el) el.preservesPitch = true;
      if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = true;
      el.muted = this._muted;
      el.volume = 0.96;

      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };

      el.onended = () => {
        this._finishSession(session);
      };
      el.onerror = () => {
        if (this._activeHtmlAudio === el) this._activeHtmlAudio = null;
        done(false);
      };

      this._activeHtmlAudio = el;
      const playPromise = el.play();
      const onStarted = () => {
        if (session !== this._sessionId) {
          try { el.pause(); } catch {}
          done(true);
          return;
        }
        this._lastMode = 'recorded-voice';
        const rawDur = Number.isFinite(el.duration) && el.duration > 0.2
          ? el.duration
          : (Number(clip?.durationSec) || 1.8);
        const effDur = Math.max(0.4, rawDur / rate);
        const activeMs = Math.round(effDur * 1000) + 200;
        if (this.ethnoAudio && typeof this.ethnoAudio.setSpeechActive === 'function') {
          this.ethnoAudio.setSpeechActive(true, 'recorded-voice', activeMs);
        }
        if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
          this.ethnoAudio.notifyExternalAudioActivity(activeMs, 265, 'recorded-voice');
        }
        const activeWordCount = (clip?.clipScope === 'phrase' && clip?.spokenText)
          ? Math.max(1, String(clip.spokenText).trim().split(/\s+/).filter(Boolean).length)
          : info.displayWordCount;
        this._scheduleWordHighlights(session, activeWordCount, effDur, onWord);
        const safety = setTimeout(() => this._finishSession(session), Math.round(effDur * 1000) + 700);
        this._timers.push(safety);
        done(true);
      };

      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(onStarted).catch(() => {
          if (this._activeHtmlAudio === el) this._activeHtmlAudio = null;
          done(false);
        });
      } else {
        onStarted();
      }
    });
  }

  _notifyOfflineUnavailable(info) {
    const status = {
      mode: 'offline-unavailable',
      voiceSource: 'Offline — Native Recording Not Yet Cached',
      isOffline: true
    };
    this._lastMode = status.mode;
    this._lastVoiceLabel = null;
    this._lastVoiceSource = status.voiceSource;
    this._lastSpeaker = null;
    this._lastSourceFile = null;
    this._lastLicense = null;
    this._lastSpokenText = null;
    this._lastClipScope = null;
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(new CustomEvent('atlas:audio-offline', {
          detail: {
            kind: 'voice',
            iso2: info?.iso2 || '',
            languageName: info?.languageName || '',
            mode: status.mode,
            voiceSource: status.voiceSource,
            isOffline: true
          }
        }));
      } catch {}
    }
    return status;
  }

  // --------------------------------------------------------------------------
  // Audio Context & Output Bus Wiring
  // --------------------------------------------------------------------------

  _attachFallbackRecoveryHooks() {
    if (this._fallbackHooksAttached || typeof window === 'undefined') return;
    this._fallbackHooksAttached = true;
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
    window.addEventListener('pageshow', this._onPageShow);
    window.addEventListener('touchend', this._onTouchEndRecovery, { passive: true, capture: true });
  }

  _detachFallbackRecoveryHooks() {
    if (!this._fallbackHooksAttached || typeof window === 'undefined') return;
    this._fallbackHooksAttached = false;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    window.removeEventListener('pageshow', this._onPageShow);
    window.removeEventListener('touchend', this._onTouchEndRecovery, { capture: true });
  }

  _attachFallbackStateListener(ctx) {
    if (!ctx || typeof ctx.addEventListener !== 'function') return;
    if (this._fallbackStateListenerCtx === ctx) return;
    this._detachFallbackStateListener();
    try {
      ctx.addEventListener('statechange', this._onFallbackStateChange);
      this._fallbackStateListenerCtx = ctx;
    } catch {}
  }

  _detachFallbackStateListener() {
    const prev = this._fallbackStateListenerCtx;
    this._fallbackStateListenerCtx = null;
    if (prev && typeof prev.removeEventListener === 'function') {
      try {
        prev.removeEventListener('statechange', this._onFallbackStateChange);
      } catch {}
    }
  }

  _fireFallbackSilentPulse(ctx) {
    if (!ctx || ctx.state === 'closed') return;
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {}
  }

  _attemptFallbackResume(fromGesture = false) {
    const ctx = this._fallbackCtx;
    if (!ctx || ctx.state === 'closed') return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (!fromGesture && now - this._lastFallbackResumeAt < 250) return;
    this._lastFallbackResumeAt = now;
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        const res = ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {}
    }
    if (fromGesture && this._fallbackNeedsPulse) {
      this._fireFallbackSilentPulse(ctx);
      this._fallbackNeedsPulse = false;
    }
  }

  _ensureAudioReady() {
    if (this.ethnoAudio && typeof this.ethnoAudio.getContext === 'function') {
      const ctx = this.ethnoAudio.getContext();
      if (ctx) {
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
          try {
            const res = ctx.resume();
            if (res && typeof res.catch === 'function') res.catch(() => {});
          } catch {}
        }
        return ctx;
      }
    }
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!this._fallbackCtx || this._fallbackCtx.state === 'closed') {
        this._fallbackCtx = new AudioCtx();
      }
      this._attachFallbackRecoveryHooks();
      this._attachFallbackStateListener(this._fallbackCtx);
      if (this._fallbackCtx.state === 'suspended' || this._fallbackCtx.state === 'interrupted') {
        const res = this._fallbackCtx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
      if ((!this._fallbackUnlocked || this._fallbackNeedsPulse) && this._fallbackCtx) {
        this._fireFallbackSilentPulse(this._fallbackCtx);
        this._fallbackUnlocked = true;
        this._fallbackNeedsPulse = false;
      }
      return this._fallbackCtx;
    } catch {
      return null;
    }
  }

  _getOutputDestination(ctx) {
    // Route human voice through ethnoAudio's clean dry directBus -> compressor -> analyser -> masterGain
    if (this.ethnoAudio && typeof this.ethnoAudio.getDirectBus === 'function') {
      const bus = this.ethnoAudio.getDirectBus();
      if (bus) return bus;
    }
    if (this.ethnoAudio && typeof this.ethnoAudio.getMelodicBus === 'function') {
      const bus = this.ethnoAudio.getMelodicBus();
      if (bus) return bus;
    }
    return ctx ? ctx.destination : null;
  }

  getAnalyserNode() {
    if (this.ethnoAudio && typeof this.ethnoAudio.getAnalyserNode === 'function') {
      return this.ethnoAudio.getAnalyserNode();
    }
    return this.ethnoAudio?.analyser || null;
  }

  _finishSession(session, status = null) {
    if (session !== this._sessionId) return;
    for (const t of this._timers) clearTimeout(t);
    this._timers = [];
    this._activeSource = null;
    this._activeGain = null;
    this._activeHtmlAudio = null;
    this._isSpeaking = false;
    if (this.ethnoAudio && typeof this.ethnoAudio.setSpeechActive === 'function') {
      this.ethnoAudio.setSpeechActive(false);
    }
    const cb = this._activeOnEnd;
    this._activeOnEnd = null;
    if (typeof cb === 'function') {
      try {
        if (status) cb(status);
        else cb();
      } catch {}
    }
  }

  // --------------------------------------------------------------------------
  // Stop, Mute & Diagnostics
  // --------------------------------------------------------------------------

  stop() {
    this._sessionId += 1;
    for (const t of this._timers) clearTimeout(t);
    this._timers = [];

    if (this._activeSource) {
      const src = this._activeSource;
      const gain = this._activeGain;
      this._activeSource = null;
      this._activeGain = null;
      src.onended = null;
      try {
        const ctx = this.ethnoAudio?.ctx || this._fallbackCtx;
        if (ctx && gain) {
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
          gain.gain.linearRampToValueAtTime(0.0001, now + 0.03);
          src.stop(now + 0.04);
        } else {
          src.stop();
        }
      } catch {}
    }

    if (this._activeHtmlAudio) {
      const el = this._activeHtmlAudio;
      this._activeHtmlAudio = null;
      el.onended = null;
      el.onerror = null;
      try {
        el.pause();
        el.currentTime = 0;
      } catch {}
    }

    const wasSpeaking = this._isSpeaking;
    this._isSpeaking = false;
    if (wasSpeaking && this.ethnoAudio && typeof this.ethnoAudio.setSpeechActive === 'function') {
      this.ethnoAudio.setSpeechActive(false);
    }
    const cb = this._activeOnEnd;
    this._activeOnEnd = null;
    if (wasSpeaking && typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  setMuted(muted) {
    this._muted = Boolean(muted);
    if (this._activeHtmlAudio) {
      this._activeHtmlAudio.muted = this._muted;
    }
    if (this._muted) {
      this.stop();
    }
  }

  getStatus() {
    const isOfflineUnavailable = this._lastMode === 'offline-unavailable';
    return {
      speechCalls: this._speechCalls,
      lastLang: this._lastLang,
      lastMode: this._lastMode,
      mode: this._lastMode,
      lastVoiceLabel: this._lastVoiceLabel,
      lastVoiceSource: this._lastVoiceSource,
      voiceSource: this._lastVoiceSource,
      isOffline: isOfflineUnavailable,
      speaker: this._lastSpeaker,
      sourceFile: this._lastSourceFile,
      license: this._lastLicense,
      spokenText: this._lastSpokenText,
      clipScope: this._lastClipScope,
      isSpeaking: this._isSpeaking,
      availableVoices: 0,
      manifestCount: Object.keys(this._manifest).length
    };
  }

  dispose() {
    this.stop();
    this._detachFallbackRecoveryHooks();
    this._detachFallbackStateListener();
    this._fallbackUnlocked = false;
    this._fallbackNeedsPulse = false;
    if (this._fallbackCtx) {
      const ctx = this._fallbackCtx;
      this._fallbackCtx = null;
      if (ctx.state !== 'closed' && typeof ctx.close === 'function') {
        try {
          const res = ctx.close();
          if (res && typeof res.catch === 'function') res.catch(() => {});
        } catch {}
      }
    }
  }
}

export default LanguageSpeechEngine;

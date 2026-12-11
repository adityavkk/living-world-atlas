// Multi-Tier Spoken Language Engine for Living World Atlas
// Tier 1: Native BCP-47 OS SpeechSynthesis voice matching (exact -> prefix -> romanized English).
// Tier 2: Guaranteed Warm Web Audio Formant-Prosody Syllable Synthesizer tuned to each
//         nation's own musical scale when OS voices are unavailable or stall (180ms watchdog),
//         ensuring "Hear Language" ALWAYS produces pleasant, clear audible speech with
//         word-by-word karaoke highlighting across Desktop, iPad Safari, and Headless Chromium.

import { SCALES } from './ethno-audio.js';

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

// Human vocal-tract formant frequencies (F1, F2, F3 in Hz) for warm intelligible vowels
const VOWEL_FORMANTS = {
  a: [730, 1120, 2480],
  e: [530, 1840, 2500],
  i: [310, 2260, 2980],
  o: [490, 860, 2400],
  u: [350, 880, 2260],
  schwa: [510, 1480, 2480]
};

function stripDiacritics(str) {
  try {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  } catch {
    return str;
  }
}

function normalizeLangTag(tag) {
  if (!tag || typeof tag !== 'string') return 'en-US';
  return tag.trim().replace(/_/g, '-');
}

function extractGreetingInfo(country) {
  if (!country) {
    return {
      nativeText: 'Hello',
      romanizedText: 'Hello',
      langTag: 'en-US',
      scaleId: 'appalachian_mixolydian',
      words: ['Hello']
    };
  }

  if (typeof country === 'string') {
    const clean = country.trim() || 'Hello';
    return {
      nativeText: clean,
      romanizedText: clean,
      langTag: 'en-US',
      scaleId: 'chinese_pentatonic',
      words: clean.split(/\s+/).filter(Boolean)
    };
  }

  const g = country.greeting;
  const gObj = g && typeof g === 'object' ? g : null;

  const nativeText = String(
    gObj?.native ||
      gObj?.text ||
      gObj?.script ||
      gObj?.phrase ||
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

  const scaleId =
    country.scaleId ||
    country.scale ||
    country.music?.scaleId ||
    country.music?.scale ||
    'chinese_pentatonic';

  const wordSource = romanizedText || nativeText || englishFallback || 'Hello';
  const words = wordSource.split(/\s+/).filter(Boolean);
  const nativeWords = (nativeText || wordSource).split(/\s+/).filter(Boolean);

  return {
    nativeText: nativeText || romanizedText || englishFallback,
    romanizedText: romanizedText || nativeText || englishFallback,
    langTag,
    scaleId,
    words: words.length > 0 ? words : ['Hello'],
    displayWordCount: Math.max(1, nativeWords.length)
  };
}

function classifyConsonant(onset) {
  if (!onset) return 'none';
  const c = onset.toLowerCase();
  if (/^(sh|ch|zh|ts|dz|[szxj])/.test(c)) return 'sibilant';
  if (/^[ptkbdgq]/.test(c)) return 'plosive';
  if (/^[hfv]/.test(c)) return 'aspirate';
  return 'sonorant';
}

function chunkToSyllable(rawChunk) {
  const lettersOnly = stripDiacritics(String(rawChunk || '')).replace(/[^a-zA-Z]/g, '');
  const stressed = lettersOnly.length >= 2 && lettersOnly === lettersOnly.toUpperCase();
  const lower = lettersOnly.toLowerCase();
  const vMatch = lower.match(/[aeiouy]/);
  const vChar = vMatch ? vMatch[0] : 'a';
  const vowel = vChar === 'y' ? 'i' : VOWEL_FORMANTS[vChar] ? vChar : 'schwa';
  const onset = vMatch ? lower.slice(0, vMatch.index) : '';
  return {
    vowel,
    consonant: classifyConsonant(onset),
    stressed
  };
}

function wordToSyllables(word) {
  const raw = String(word || '').trim();
  if (!raw) return [{ vowel: 'a', consonant: 'sonorant', stressed: false }];

  // Respect explicit phonetic hyphenation (e.g. "MER-hah-bah!" or "Sah-woo-BOH-nah!")
  if (raw.includes('-')) {
    const parts = raw.split(/-+/).map((p) => p.replace(/[^a-zA-Z\u00C0-\u024F]/g, '')).filter(Boolean);
    if (parts.length > 0) {
      return parts.slice(0, 6).map(chunkToSyllable);
    }
  }

  const ascii = stripDiacritics(raw).toLowerCase().replace(/[^a-z']/g, '');
  if (!ascii) {
    return [{ vowel: 'a', consonant: 'sonorant', stressed: false }];
  }

  // Split into vowel-centered phonetic chunks (e.g. "konnichiwa" -> ko-ni-chi-wa)
  const matches = ascii.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/g);
  if (!matches || matches.length === 0) {
    return [{ vowel: 'schwa', consonant: classifyConsonant(ascii), stressed: false }];
  }

  return matches.slice(0, 6).map((chunk) => {
    const vMatch = chunk.match(/[aeiouy]/);
    const vChar = vMatch ? vMatch[0] : 'a';
    const vowel = vChar === 'y' ? 'i' : VOWEL_FORMANTS[vChar] ? vChar : 'schwa';
    const onset = vMatch ? chunk.slice(0, vMatch.index) : '';
    return {
      vowel,
      consonant: classifyConsonant(onset),
      stressed: false
    };
  });
}

function mapCharIndexToWord(text, charIndex, wordCount) {
  if (wordCount <= 1 || !text || charIndex <= 0) return 0;
  const prefix = text.slice(0, Math.min(charIndex, text.length)).trim();
  if (!prefix) return 0;
  const idx = prefix.split(/\s+/).length - (/\s$/.test(text.slice(0, charIndex)) ? 0 : 1);
  return clamp(idx, 0, wordCount - 1);
}

// ============================================================================
// LanguageSpeechEngine
// ============================================================================

export class LanguageSpeechEngine {
  constructor(ethnoAudio = null) {
    this.ethnoAudio = ethnoAudio || null;
    this._fallbackCtx = null;
    this._fallbackNoiseBuf = null;

    this._muted = false;
    this._speechCalls = 0;
    this._lastLang = null;
    this._lastMode = 'idle';
    this._isSpeaking = false;
    this._voices = [];

    this._sessionId = 0;
    this._timers = [];
    this._activeOnEnd = null;
    this._activeUtterance = null;

    this._initVoices();
  }

  _initVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      const load = () => {
        try {
          const list = window.speechSynthesis.getVoices();
          if (Array.isArray(list)) this._voices = list;
        } catch {}
      };
      load();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', load);
      } else {
        window.speechSynthesis.onvoiceschanged = load;
      }
    } catch {}
  }

  _getVoices() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        const live = window.speechSynthesis.getVoices();
        if (Array.isArray(live) && live.length > 0) {
          this._voices = live;
        }
      } catch {}
    }
    return this._voices;
  }

  _selectVoice(langTag) {
    const voices = this._getVoices();
    if (!voices || voices.length === 0) return { voice: null, matchType: 'none' };

    const target = normalizeLangTag(langTag).toLowerCase();
    const base = target.split('-')[0];

    // 1. Exact BCP-47 match (prefer local OS voice when available)
    const exactMatches = voices.filter((v) => normalizeLangTag(v.lang).toLowerCase() === target);
    if (exactMatches.length > 0) {
      const preferred = exactMatches.find((v) => v.localService) || exactMatches[0];
      return { voice: preferred, matchType: 'exact' };
    }

    // 2. Language prefix match (e.g. "ja" -> "ja-JP", "ar" -> "ar-SA")
    const prefixMatches = voices.filter((v) => normalizeLangTag(v.lang).toLowerCase().split('-')[0] === base);
    if (prefixMatches.length > 0) {
      const preferred = prefixMatches.find((v) => v.localService) || prefixMatches[0];
      return { voice: preferred, matchType: 'prefix' };
    }

    // 3. Graceful romanized fallback via English OS voice
    const enMatches = voices.filter((v) => normalizeLangTag(v.lang).toLowerCase().startsWith('en'));
    if (enMatches.length > 0) {
      const preferred =
        enMatches.find((v) => normalizeLangTag(v.lang).toLowerCase() === 'en-us' && v.localService) ||
        enMatches.find((v) => v.localService) ||
        enMatches[0];
      return { voice: preferred, matchType: 'romanized-english' };
    }

    return { voice: null, matchType: 'none' };
  }

  // Convenience alias matching generic callers
  speak(country, options = {}) {
    return this.speakGreeting(country, options);
  }

  // --------------------------------------------------------------------------
  // Primary Public API: speakGreeting()
  // --------------------------------------------------------------------------

  speakGreeting(country, { slow = false, onWord = null, onEnd = null } = {}) {
    // Cancel any active speech cleanly before starting new utterance
    this.stop();

    const info = extractGreetingInfo(country);
    this._sessionId += 1;
    const session = this._sessionId;

    this._speechCalls += 1;
    this._lastLang = info.langTag;

    const isMuted = this._muted || Boolean(this.ethnoAudio && typeof this.ethnoAudio.isMuted === 'function' && this.ethnoAudio.isMuted());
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

    // Unlock AudioContext synchronously inside user gesture so iPad Safari always
    // allows our Formant-Prosody fallback even if triggered 180ms later by watchdog!
    this._ensureAudioReady();

    this._isSpeaking = true;
    this._activeOnEnd = typeof onEnd === 'function' ? onEnd : null;

    const hasSpeechApi =
      typeof window !== 'undefined' &&
      typeof window.speechSynthesis !== 'undefined' &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    const { voice, matchType } = hasSpeechApi ? this._selectVoice(info.langTag) : { voice: null, matchType: 'none' };

    // Immediate Warm Formant-Prosody Synthesizer when 0 voices exist (headless Chromium / no OS TTS)
    if (!hasSpeechApi || !voice || matchType === 'none') {
      this._playFormantProsody(session, { ...info, slow, onWord });
      return;
    }

    // Native OS SpeechSynthesis with 180ms onstart watchdog fallback
    const useRomanized = matchType === 'romanized-english';
    const speakText = useRomanized ? info.romanizedText : info.nativeText;
    const mode = useRomanized ? 'speech-synthesis-romanized' : 'speech-synthesis';
    this._lastMode = mode;

    try {
      const utter = new SpeechSynthesisUtterance(speakText);
      utter.voice = voice;
      utter.lang = voice.lang || info.langTag;
      utter.rate = slow ? 0.66 : 0.94;
      utter.pitch = 1.0;
      utter.volume = 1.0;
      this._activeUtterance = utter;

      let started = false;
      let boundaryDriven = false;
      let lastWordEmitted = -1;
      let fellBack = false;
      const estimatedWordTimers = [];

      const emitWord = (idx) => {
        if (session !== this._sessionId) return;
        const clamped = clamp(idx, 0, info.words.length - 1);
        if (clamped === lastWordEmitted) return;
        lastWordEmitted = clamped;
        if (typeof onWord === 'function') {
          try { onWord(clamped); } catch {}
        }
      };

      const clearWordTimers = () => {
        for (const t of estimatedWordTimers) clearTimeout(t);
        estimatedWordTimers.length = 0;
      };

      const triggerFallback = () => {
        if (fellBack || session !== this._sessionId) return;
        fellBack = true;
        clearWordTimers();
        this._activeUtterance = null;
        try { window.speechSynthesis.cancel(); } catch {}
        this._playFormantProsody(session, { ...info, slow, onWord });
      };

      // 180ms reliability watchdog: if OS TTS stalls or silently refuses to start,
      // seamlessly hand off to Warm Formant-Prosody Synthesizer!
      const startWatchdog = setTimeout(() => {
        if (!started && session === this._sessionId) {
          triggerFallback();
        }
      }, 180);
      this._timers.push(startWatchdog);

      // Generous safety timeout so browser bugs can never wedge isSpeaking = true
      const maxWaitMs = Math.max(4800, info.words.length * (slow ? 1350 : 850) + 2200);
      const finishSafety = setTimeout(() => {
        if (session === this._sessionId && !fellBack) {
          clearWordTimers();
          this._finishSession(session);
        }
      }, maxWaitMs);
      this._timers.push(finishSafety);

      utter.onstart = () => {
        if (session !== this._sessionId || fellBack) return;
        started = true;
        clearTimeout(startWatchdog);
        emitWord(0);

        const wordStepMs = slow ? 540 : 350;
        const totalEstMs = Math.max(650, info.words.length * wordStepMs + 300);
        if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
          this.ethnoAudio.notifyExternalAudioActivity(totalEstMs, 240);
        }

        // Smooth cadence backup in case OS voice doesn't emit onboundary for non-Latin scripts
        info.words.forEach((_, idx) => {
          if (idx === 0) return;
          const wt = setTimeout(() => {
            if (session !== this._sessionId || boundaryDriven || fellBack) return;
            emitWord(idx);
            if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
              this.ethnoAudio.notifyExternalAudioActivity(wordStepMs + 150, 220 + (idx % 3) * 45);
            }
          }, idx * wordStepMs);
          estimatedWordTimers.push(wt);
          this._timers.push(wt);
        });
      };

      utter.onboundary = (ev) => {
        if (session !== this._sessionId || fellBack) return;
        if (ev && (ev.name === 'word' || typeof ev.charIndex === 'number')) {
          boundaryDriven = true;
          clearWordTimers();
          const idx = mapCharIndexToWord(speakText, ev.charIndex || 0, info.words.length);
          emitWord(idx);
          if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
            this.ethnoAudio.notifyExternalAudioActivity(420, 230 + (idx % 4) * 35);
          }
        }
      };

      utter.onerror = (ev) => {
        if (session !== this._sessionId || fellBack) return;
        clearTimeout(startWatchdog);
        clearTimeout(finishSafety);
        clearWordTimers();
        const errCode = ev?.error || '';
        if (errCode === 'canceled' || errCode === 'interrupted') {
          this._finishSession(session);
        } else {
          triggerFallback();
        }
      };

      utter.onend = () => {
        if (session !== this._sessionId || fellBack) return;
        clearTimeout(startWatchdog);
        clearTimeout(finishSafety);
        clearWordTimers();
        this._finishSession(session);
      };

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      this._playFormantProsody(session, { ...info, slow, onWord });
    }
  }

  // --------------------------------------------------------------------------
  // Tier 2: Warm Web Audio Formant-Prosody Syllable Synthesizer
  // --------------------------------------------------------------------------

  _ensureAudioReady() {
    if (this.ethnoAudio && typeof this.ethnoAudio.getContext === 'function') {
      const ctx = this.ethnoAudio.getContext();
      if (ctx) return ctx;
    }
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!this._fallbackCtx) {
        this._fallbackCtx = new AudioCtx();
      }
      if (this._fallbackCtx.state === 'suspended') {
        const res = this._fallbackCtx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
      return this._fallbackCtx;
    } catch {
      return null;
    }
  }

  _getOutputDestination(ctx) {
    if (this.ethnoAudio && typeof this.ethnoAudio.getMelodicBus === 'function') {
      const bus = this.ethnoAudio.getMelodicBus();
      if (bus) return bus;
    }
    return ctx ? ctx.destination : null;
  }

  _getNoiseBuffer(ctx) {
    if (this.ethnoAudio && this.ethnoAudio._whiteNoiseBuf) {
      return this.ethnoAudio._whiteNoiseBuf;
    }
    if (!this._fallbackNoiseBuf && ctx) {
      const len = Math.floor(ctx.sampleRate * 0.6);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this._fallbackNoiseBuf = buf;
    }
    return this._fallbackNoiseBuf;
  }

  _buildVocalPitchScale(scaleId) {
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    // Map scale into warm human speech register (~175–275 Hz)
    let baseHz = scale.rootHz || 261.63;
    while (baseHz > 230) baseHz *= 0.5;
    while (baseHz < 155) baseHz *= 2;
    return scale.cents.slice(0, 6).map((c) => baseHz * Math.pow(2, c / 1200));
  }

  _playFormantProsody(session, { words, displayWordCount, scaleId, slow, onWord }) {
    if (session !== this._sessionId) return;
    this._lastMode = 'formant-prosody';

    const ctx = this._ensureAudioReady();
    const dest = this._getOutputDestination(ctx);
    const pitches = this._buildVocalPitchScale(scaleId);
    const targetWordCount = Math.max(1, displayWordCount || words.length);

    // Flatten words into syllable schedule while preserving exact word start boundaries
    const wordSyllables = words.map((w) => wordToSyllables(w));
    const totalSyllables = wordSyllables.reduce((acc, s) => acc + s.length, 0);

    const baseSylMs = slow ? 265 : 168;
    const sylGapMs = slow ? 55 : 30;
    const wordGapMs = slow ? 170 : 95;

    let cursorMs = 15;
    let globalSylIdx = 0;

    wordSyllables.forEach((syllables, wordIndex) => {
      const wordStartMs = cursorMs;
      const mappedWordIdx =
        words.length > 1
          ? clamp(Math.round((wordIndex / (words.length - 1)) * (targetWordCount - 1)), 0, targetWordCount - 1)
          : 0;
      const wt = setTimeout(() => {
        if (session !== this._sessionId) return;
        if (typeof onWord === 'function') {
          try { onWord(mappedWordIdx); } catch {}
        }
      }, wordStartMs);
      this._timers.push(wt);

      syllables.forEach((syl, localIdx) => {
        const isLastOverall = globalSylIdx === totalSyllables - 1;
        const isStressed =
          Boolean(syl.stressed) ||
          localIdx === 0 ||
          (syllables.length >= 3 && localIdx === syllables.length - 2);
        const sylDurMs = Math.round(
          baseSylMs * (isLastOverall ? 1.45 : isStressed ? 1.12 : 0.92)
        );

        // Expressive linguistic intonation arc tuned to the nation's scale
        const progress = totalSyllables > 1 ? globalSylIdx / (totalSyllables - 1) : 0.5;
        let degreeIdx = 0;
        if (isLastOverall) {
          degreeIdx = 0; // warm declarative cadence home
        } else if (progress < 0.45) {
          degreeIdx = isStressed ? 2 : 1;
        } else if (progress < 0.78) {
          degreeIdx = isStressed ? 3 : 2;
        } else {
          degreeIdx = 1;
        }
        const pitchHz = pitches[clamp(degreeIdx, 0, pitches.length - 1)] || 200;
        const pitchEndFactor = isLastOverall ? 0.89 : isStressed ? 1.04 : 0.98;

        const fireAt = cursorMs;
        const st = setTimeout(() => {
          if (session !== this._sessionId) return;
          if (ctx && dest) {
            this._synthFormantSyllable(ctx, dest, {
              vowel: syl.vowel,
              consonant: syl.consonant,
              pitchHz,
              pitchEndHz: pitchHz * pitchEndFactor,
              durationSec: sylDurMs / 1000,
              gain: isStressed ? 0.56 : 0.46
            });
          }
          if (this.ethnoAudio && typeof this.ethnoAudio.notifyExternalAudioActivity === 'function') {
            this.ethnoAudio.notifyExternalAudioActivity(sylDurMs + 140, pitchHz * 1.4);
          }
        }, fireAt);
        this._timers.push(st);

        cursorMs += sylDurMs + sylGapMs;
        globalSylIdx += 1;
      });

      cursorMs += wordGapMs;
    });

    const endTimer = setTimeout(() => {
      this._finishSession(session);
    }, cursorMs + 120);
    this._timers.push(endTimer);
  }

  _synthFormantSyllable(ctx, dest, { vowel, consonant, pitchHz, pitchEndHz, durationSec, gain }) {
    const now = ctx.currentTime + 0.004;
    const dur = clamp(durationSec, 0.09, 0.85);
    const formants = VOWEL_FORMANTS[vowel] || VOWEL_FORMANTS.a;

    // Warm dual glottal source (sawtooth harmonics + triangle chest warmth)
    const glottis = ctx.createOscillator();
    const chest = ctx.createOscillator();
    glottis.type = 'sawtooth';
    chest.type = 'triangle';

    glottis.frequency.setValueAtTime(pitchHz * 0.98, now);
    glottis.frequency.exponentialRampToValueAtTime(pitchHz, now + Math.min(0.04, dur * 0.25));
    glottis.frequency.exponentialRampToValueAtTime(clamp(pitchEndHz, 95, 450), now + dur);

    chest.frequency.setValueAtTime(pitchHz, now);
    chest.frequency.exponentialRampToValueAtTime(clamp(pitchEndHz, 95, 450), now + dur);

    // Subtle vocal vibrato for human warmth
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.frequency.value = 5.1;
    vibGain.gain.value = pitchHz * 0.007;
    vib.connect(vibGain);
    vibGain.connect(glottis.frequency);

    // Glottal spectral tilt lowpass (softens harsh buzzy highs)
    const tiltLP = ctx.createBiquadFilter();
    tiltLP.type = 'lowpass';
    tiltLP.frequency.value = 2550;

    const chestMix = ctx.createGain();
    chestMix.gain.value = 0.28;
    glottis.connect(tiltLP);
    chest.connect(chestMix);
    chestMix.connect(tiltLP);

    // Parallel 3-formant vocal-tract resonator bank (F1, F2, F3)
    const syllableGain = ctx.createGain();
    const attack = consonant === 'sonorant' ? 0.032 : 0.018;
    syllableGain.gain.setValueAtTime(0.0001, now);
    syllableGain.gain.linearRampToValueAtTime(gain, now + attack);
    syllableGain.gain.setValueAtTime(gain * 0.86, Math.max(now + attack + 0.02, now + dur * 0.7));
    syllableGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const formantQ = [4.6, 6.2, 8.0];
    const formantLevels = [1.0, 0.56, 0.22];

    formants.forEach((fHz, i) => {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(fHz * 0.97, now);
      bp.frequency.exponentialRampToValueAtTime(fHz, now + Math.min(0.05, dur * 0.3));
      bp.Q.value = formantQ[i];

      const fg = ctx.createGain();
      fg.gain.value = formantLevels[i];

      tiltLP.connect(bp);
      bp.connect(fg);
      fg.connect(syllableGain);
    });

    syllableGain.connect(dest);

    // Soft consonant onset breath burst (sibilant / plosive / aspirate)
    const noiseBuf = this._getNoiseBuffer(ctx);
    if (noiseBuf && consonant !== 'none' && consonant !== 'sonorant') {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = noiseBuf;

      const nFilt = ctx.createBiquadFilter();
      nFilt.type = 'bandpass';
      nFilt.frequency.value = consonant === 'sibilant' ? 4200 : consonant === 'aspirate' ? 2100 : 1450;
      nFilt.Q.value = consonant === 'sibilant' ? 2.4 : 1.6;

      const nDur = consonant === 'plosive' ? 0.018 : 0.034;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(gain * 0.16, now + 0.005);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + nDur);

      nSrc.connect(nFilt);
      nFilt.connect(nGain);
      nGain.connect(dest);
      nSrc.start(now, Math.random() * 0.2);
      nSrc.stop(now + nDur + 0.015);
    }

    glottis.start(now);
    chest.start(now);
    vib.start(now);
    glottis.stop(now + dur + 0.03);
    chest.stop(now + dur + 0.03);
    vib.stop(now + dur + 0.03);
  }

  _finishSession(session) {
    if (session !== this._sessionId) return;
    for (const t of this._timers) clearTimeout(t);
    this._timers = [];
    this._activeUtterance = null;
    this._isSpeaking = false;
    const cb = this._activeOnEnd;
    this._activeOnEnd = null;
    if (typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  // --------------------------------------------------------------------------
  // Stop, Mute & Diagnostics
  // --------------------------------------------------------------------------

  stop() {
    this._sessionId += 1;
    for (const t of this._timers) clearTimeout(t);
    this._timers = [];
    this._activeUtterance = null;

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }

    const wasSpeaking = this._isSpeaking;
    this._isSpeaking = false;
    const cb = this._activeOnEnd;
    this._activeOnEnd = null;
    if (wasSpeaking && typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  setMuted(muted) {
    this._muted = Boolean(muted);
    if (this._muted) {
      this.stop();
    }
  }

  getStatus() {
    const voices = this._getVoices();
    return {
      speechCalls: this._speechCalls,
      lastLang: this._lastLang,
      lastMode: this._lastMode,
      isSpeaking: this._isSpeaking,
      availableVoices: Array.isArray(voices) ? voices.length : 0
    };
  }
}

export default LanguageSpeechEngine;

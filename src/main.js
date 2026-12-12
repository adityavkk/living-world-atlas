// Living World Atlas — Main Application Integrator
// Wires the 3D GlobeEngine, 2D LOD LabelEngine, Ethnomusicology & Speech Audio Engines,
// Museum-Grade Atlas HUD & Country Dossier, Passport & Discovery Quests, and Universal TouchController.

import { GlobeEngine, LENS_CONFIGS, haversineKm } from './globe/globe-engine.js';
import { LabelEngine } from './globe/label-engine.js';
import { EthnoAudioEngine } from './audio/ethno-audio.js';
import { LanguageSpeechEngine } from './audio/speech-engine.js';
import { DossierUI } from './ui/dossier-ui.js';
import { getSharedLandmarkDiorama } from './ui/landmark-diorama.js';
import { CompareUI } from './ui/compare-ui.js';
import { AtlasUI } from './ui/atlas-ui.js';
import { PassportQuestsController } from './game/passport-quests.js';
import { TouchController } from './input/touch-controller.js';

const SUN_MODE_CYCLE = ['daylight', 'realtime', 'night'];
const VALID_DEPTHS = new Set(['explorer', 'navigator', 'scholar']);

function normalizeCountryList(raw) {
  if (Array.isArray(raw)) return raw;
  if (raw && Array.isArray(raw.countries)) return raw.countries;
  if (raw && typeof raw === 'object') return Object.values(raw);
  return [];
}

function getCountryInstrumentsList(country) {
  if (Array.isArray(country?.music?.instruments) && country.music.instruments.length) {
    return country.music.instruments;
  }
  if (Array.isArray(country?.instruments) && country.instruments.length) {
    return country.instruments;
  }
  return [];
}

function resolveInstrumentIndex(country, instIdOrIdx) {
  if (typeof instIdOrIdx === 'number' && Number.isFinite(instIdOrIdx)) {
    return Math.max(0, Math.floor(instIdOrIdx));
  }
  if (!instIdOrIdx || typeof instIdOrIdx !== 'string') return 0;

  const target = instIdOrIdx.toLowerCase().trim();
  const list = getCountryInstrumentsList(country);
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (typeof item === 'string') {
      const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      if (item.toLowerCase() === target || slug === target) return i;
    } else if (item && typeof item === 'object') {
      const candidates = [
        item.id,
        item.voice,
        item.voiceType,
        item.key,
        item.name,
        item.name ? String(item.name).toLowerCase().replace(/[^a-z0-9]+/g, '_') : ''
      ].filter(Boolean);
      if (candidates.some((c) => String(c).toLowerCase() === target)) {
        return i;
      }
    }
  }
  return 0;
}

/**
 * Lightweight adapter around EthnoAudioEngine so DossierUI, MediaTheater,
 * and PassportQuestsController share a seamless unified audio API.
 */
function createEthnoAudioBridge(ethnoAudio) {
  let lastPadKeyAt = 0;
  let lastPadKeyIndex = -1;

  const triggerScalePad = (country, padIndex, instrumentIdOrIdx = 0) => {
    const idx = Math.max(0, Math.min(7, Number(padIndex) || 0));
    const now = performance.now();
    if (idx === lastPadKeyIndex && now - lastPadKeyAt < 35) {
      return;
    }
    lastPadKeyIndex = idx;
    lastPadKeyAt = now;
    ethnoAudio.unlock();
    const instIdx = resolveInstrumentIndex(country, instrumentIdOrIdx);
    return ethnoAudio.playScalePad(country, idx, instIdx);
  };

  const playTraditional = (country, optsOrInst = undefined) => {
    ethnoAudio.unlock();
    if (typeof optsOrInst === 'string' || typeof optsOrInst === 'number') {
      return ethnoAudio.playTraditionalMelody(country, {
        instrumentIndex: resolveInstrumentIndex(country, optsOrInst)
      });
    }
    if (optsOrInst && typeof optsOrInst === 'object') {
      const hasExplicitVoice =
        optsOrInst.voiceType != null ||
        optsOrInst.instrumentId != null ||
        optsOrInst.instrumentIndex != null;
      const resolvedOpts =
        optsOrInst.instrumentIndex != null
          ? {
              ...optsOrInst,
              instrumentIndex: resolveInstrumentIndex(country, optsOrInst.instrumentIndex)
            }
          : hasExplicitVoice
            ? { ...optsOrInst }
            : { ...optsOrInst, instrumentIndex: 0 };
      return ethnoAudio.playTraditionalMelody(country, resolvedOpts);
    }
    return ethnoAudio.playTraditionalMelody(country);
  };

  return {
    unlock: () => ethnoAudio.unlock(),
    getContext: () => ethnoAudio.getContext(),
    getMelodicBus: () => ethnoAudio.getMelodicBus(),
    getDirectBus: () => ethnoAudio.getDirectBus?.() ?? ethnoAudio.getMelodicBus(),
    getAnalyserNode: () => ethnoAudio.getAnalyserNode?.() ?? null,
    getAnalyser: () =>
      typeof ethnoAudio.getAnalyser === 'function'
        ? ethnoAudio.getAnalyser()
        : (ethnoAudio.getAnalyserNode?.() ?? null),
    subscribeActivity: (fn) =>
      typeof ethnoAudio.subscribeActivity === 'function'
        ? ethnoAudio.subscribeActivity(fn)
        : () => {},
    getActivityState: () =>
      typeof ethnoAudio.getActivityState === 'function'
        ? ethnoAudio.getActivityState()
        : null,
    setSpeechActive: (active, mode, durationMs) =>
      ethnoAudio.setSpeechActive?.(active, mode, durationMs),
    clearExternalAudioActivity: () => ethnoAudio.clearExternalAudioActivity?.(),
    notifyExternalAudioActivity: (durMs, freqHz, mode) =>
      ethnoAudio.notifyExternalAudioActivity(durMs, freqHz, mode),

    getScaleNotes: (countryOrScaleId) => ethnoAudio.getScaleNotes(countryOrScaleId),
    getScaleInfo: (countryOrScaleId) => ethnoAudio.getScaleInfo?.(countryOrScaleId) ?? null,
    getGuidedMotif: (countryOrScaleId, voiceType = null) =>
      ethnoAudio.getGuidedMotif?.(countryOrScaleId, voiceType) ?? null,
    getScaleMotif: (countryOrScaleId, voiceType = null) =>
      typeof ethnoAudio.getScaleMotif === 'function'
        ? ethnoAudio.getScaleMotif(countryOrScaleId, voiceType)
        : (ethnoAudio.getGuidedMotif?.(countryOrScaleId, voiceType) ?? null),
    playMotifDemo: (countryOrScaleId, opts = null, onStep = null, onComplete = null) => {
      ethnoAudio.unlock();
      return ethnoAudio.playMotifDemo?.(countryOrScaleId, opts, onStep, onComplete) ?? null;
    },
    stopMotifDemo: () => ethnoAudio.stopMotifDemo?.(),
    playMotifCompletionChord: (scaleId = null, voiceType = null) => {
      ethnoAudio.unlock();
      return ethnoAudio.playMotifCompletionChord?.(scaleId, voiceType);
    },

    playNote: (voiceType, freqHz, opts) => {
      ethnoAudio.unlock();
      return ethnoAudio.playNote(voiceType, freqHz, opts);
    },
    playScalePad: (country, padIndex, instrumentIndex = 0) =>
      triggerScalePad(country, padIndex, instrumentIndex),
    playScaleNote: (country, padIndex, instrumentIdOrIdx = 0) =>
      triggerScalePad(country, padIndex, instrumentIdOrIdx),
    playPadNote: (country, padIndex, instrumentIdOrIdx = 0) =>
      triggerScalePad(country, padIndex, instrumentIdOrIdx),

    playTraditionalMelody: playTraditional,
    playCountryMusic: (country, opts = undefined) => {
      ethnoAudio.unlock();
      if (typeof ethnoAudio.playCountryMusic === 'function') {
        return ethnoAudio.playCountryMusic(country, opts);
      }
      if (opts && typeof opts === 'object') {
        return playTraditional(country, { loop: false, ...opts });
      }
      if (typeof opts === 'string' || typeof opts === 'number') {
        return playTraditional(country, {
          loop: false,
          instrumentIndex: resolveInstrumentIndex(country, opts)
        });
      }
      return playTraditional(country, { loop: false });
    },

    stop: () =>
      typeof ethnoAudio.stop === 'function'
        ? ethnoAudio.stop()
        : ethnoAudio.stopMelody(),
    stopMelody: () => ethnoAudio.stopMelody(),
    isPlaying: () =>
      typeof ethnoAudio.isPlaying === 'function'
        ? Boolean(ethnoAudio.isPlaying())
        : Boolean(ethnoAudio.getStatus?.().playingMelody),

    playUiSound: (kind = 'select', opts = {}) =>
      ethnoAudio.playUiSound?.(kind, opts) ?? false,
    playUiTick: () =>
      typeof ethnoAudio.playUiTick === 'function'
        ? ethnoAudio.playUiTick()
        : (ethnoAudio.playUiSound?.('tick') ?? false),
    playLensSwitch: () =>
      typeof ethnoAudio.playLensSwitch === 'function'
        ? ethnoAudio.playLensSwitch()
        : (ethnoAudio.playUiSound?.('lens') ?? false),
    playExpeditionAdvance: () =>
      typeof ethnoAudio.playExpeditionAdvance === 'function'
        ? ethnoAudio.playExpeditionAdvance()
        : (ethnoAudio.playUiSound?.('expedition') ?? false),
    playClueReveal: () =>
      typeof ethnoAudio.playClueReveal === 'function'
        ? ethnoAudio.playClueReveal()
        : (ethnoAudio.playUiSound?.('clue') ?? false),

    playSelectionChime: (country) => {
      ethnoAudio.unlock();
      return ethnoAudio.playSelectionChime(country);
    },
    playStampSound: () => {
      ethnoAudio.unlock();
      return ethnoAudio.playStampSound();
    },
    playQuestSuccess: () => {
      ethnoAudio.unlock();
      return ethnoAudio.playQuestSuccess();
    },
    playQuestHint: () => {
      ethnoAudio.unlock();
      return ethnoAudio.playQuestHint();
    },
    playRadioWhisper: (country) => {
      ethnoAudio.unlock();
      return ethnoAudio.playRadioWhisper(country);
    },

    setMuted: (m) => ethnoAudio.setMuted(m),
    isMuted: () => ethnoAudio.isMuted(),
    isLoopEnabled: () =>
      typeof ethnoAudio.isLoopEnabled === 'function'
        ? Boolean(ethnoAudio.isLoopEnabled())
        : true,
    setLoop: (enabled) =>
      typeof ethnoAudio.setLoop === 'function'
        ? ethnoAudio.setLoop(Boolean(enabled))
        : Boolean(enabled),
    getPlaybackProgress: () =>
      typeof ethnoAudio.getPlaybackProgress === 'function'
        ? ethnoAudio.getPlaybackProgress()
        : null,
    getTrackInfo: (country, instSpec = null) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country, instSpec)
        : (country?.musicTrack || null),
    getMusicTrack: (country) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country)
        : (typeof ethnoAudio.getMusicTrack === 'function'
          ? ethnoAudio.getMusicTrack(country)
          : (country?.musicTrack || null)),
    getTrackForCountry: (country) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country)
        : (typeof ethnoAudio.getTrackForCountry === 'function'
          ? ethnoAudio.getTrackForCountry(country)
          : (country?.musicTrack || null)),
    getInstrumentMeta: (id) =>
      typeof ethnoAudio.getInstrumentMeta === 'function'
        ? ethnoAudio.getInstrumentMeta(id)
        : null,
    getCountryInstruments: (country) =>
      typeof ethnoAudio.getCountryInstruments === 'function'
        ? ethnoAudio.getCountryInstruments(country)
        : null,
    setInstrument: (id) => ethnoAudio.setInstrument?.(id),

    getAnalyserData: () => ethnoAudio.getAnalyserData(),
    getTimeDomainData: (targetBuf = null) =>
      typeof ethnoAudio.getTimeDomainData === 'function'
        ? ethnoAudio.getTimeDomainData(targetBuf)
        : null,
    getFrequencyData: (targetBuf = null) => {
      if (typeof ethnoAudio.getFrequencyData === 'function') {
        return ethnoAudio.getFrequencyData(targetBuf);
      }
      const data = ethnoAudio.getAnalyserData();
      if (targetBuf && data && targetBuf.length) {
        const len = Math.min(targetBuf.length, data.length);
        for (let i = 0; i < len; i++) targetBuf[i] = data[i];
        return targetBuf;
      }
      return data;
    },
    getStatus: () => ethnoAudio.getStatus(),
    wasRecentlyTriggeredPad: (padIndex) =>
      padIndex === lastPadKeyIndex && performance.now() - lastPadKeyAt < 45
  };
}

function registerServiceWorker() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  const { protocol, hostname } = window.location;
  const isSecureOrLocal =
    protocol === 'https:' || hostname === 'localhost' || hostname === '127.0.0.1';
  if (!isSecureOrLocal) return;

  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Gracefully skip if SW registration is blocked or unavailable
  });
}

function hideLoader() {
  const loader = document.getElementById('atlas-loader');
  if (!loader) return;
  loader.classList.add('is-hidden', 'hidden');
  loader.setAttribute('aria-hidden', 'true');
}

function showBootError(err) {
  const loader = document.getElementById('atlas-loader');
  if (!loader) return;
  const sub = loader.querySelector('.loader-sub');
  if (sub) {
    sub.textContent = `Unable to initialize atlas: ${err?.message || 'Load error'}`;
  }
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url} (${res.status})`);
  }
  return res.json();
}

async function fetchJsonOptional(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function indexManifestByIso2(manifest) {
  const map = new Map();
  if (!manifest || typeof manifest !== 'object') return map;
  const source = manifest.byIso2 || manifest.countries || manifest.tracks || manifest.greetings || manifest;
  if (Array.isArray(source)) {
    for (const item of source) {
      const code = String(item?.iso2 || item?.code || '').toUpperCase();
      if (code) map.set(code, item);
    }
  } else if (source && typeof source === 'object') {
    for (const [key, val] of Object.entries(source)) {
      if (!val || typeof val !== 'object') continue;
      const code = String(val.iso2 || key).toUpperCase();
      if (code.length === 2) map.set(code, val);
    }
  }
  return map;
}

async function bootAtlas() {
  const globeContainer = document.getElementById('globe-container');
  const labelCanvas = document.getElementById('label-canvas');
  const hudRoot = document.getElementById('atlas-hud');
  const questBannerRoot = document.getElementById('quest-banner-root');
  const dossierRoot = document.getElementById('dossier-root');
  const modalRoot = document.getElementById('modal-root');

  let compareRoot = document.getElementById('compare-root');
  if (!compareRoot && typeof document !== 'undefined') {
    compareRoot = document.createElement('div');
    compareRoot.id = 'compare-root';
    if (dossierRoot?.parentNode) {
      dossierRoot.parentNode.insertBefore(compareRoot, dossierRoot.nextSibling);
    } else if (document.body) {
      document.body.appendChild(compareRoot);
    }
  }

  // 1. Fetch bundled atlas datasets + optional authentic audio manifests in parallel
  const [countriesRaw, geoData, flagsMap, musicDataJson, musicAssetJson, greetingsDataJson, greetingsAssetJson] = await Promise.all([
    fetchJson('./data/countries.json'),
    fetchJson('./data/world-geo.json'),
    fetchJson('./data/flags.json'),
    fetchJsonOptional('./data/audio-music.json'),
    fetchJsonOptional('./assets/audio/music/manifest.json'),
    fetchJsonOptional('./data/audio-greetings.json'),
    fetchJsonOptional('./assets/audio/greetings/manifest.json')
  ]);

  const musicManifest = musicDataJson || musicAssetJson || null;
  const greetingsManifest = greetingsDataJson || greetingsAssetJson || null;
  const musicByIso2 = indexManifestByIso2(musicManifest);
  const greetingsByIso2 = indexManifestByIso2(greetingsManifest);

  const countries = normalizeCountryList(countriesRaw);
  const countryByIso2 = new Map();
  for (const c of countries) {
    if (!c) continue;
    const iso2 = String(c.iso2 || c.code || c.cca2 || '').toUpperCase();
    if (!iso2) continue;
    const merged = { ...c, iso2 };
    if (musicByIso2.has(iso2)) {
      merged.musicTrack = { ...(merged.musicTrack || {}), ...musicByIso2.get(iso2) };
    }
    if (greetingsByIso2.has(iso2)) {
      merged.greetingAudio = { ...(merged.greetingAudio || {}), ...greetingsByIso2.get(iso2) };
    }
    countryByIso2.set(iso2, merged);
  }
  const normalizedCountries = [...countryByIso2.values()];

  // 2. Application State
  let isReady = false;
  let selectedIso2 = null;
  let lastSelectedCountry = null;
  let currentLens = 'satellite';
  let currentDepth = 'navigator';
  let currentSunMode = 'daylight';
  let fogOfWar = false;
  let radioSpin = false;
  let lastRadioIso2 = null;
  let muted = false;

  // Admin-1 subdivisions cache & active country detail (Admin-1 + Landmarks Spotlight)
  const admin1Cache = new Map();
  let detailRequestSeq = 0;
  let currentCountryDetail = {
    iso2: null,
    admin1: null,
    landmarks: [],
    activeLandmarkIndex: -1,
    activeLandmark: null
  };

  // 3. Initialize Audio & Speech Engines
  const ethnoAudio = new EthnoAudioEngine();
  if (musicManifest) {
    try {
      ethnoAudio.loadManifests?.(musicManifest);
    } catch {}
  }
  const audioBridge = createEthnoAudioBridge(ethnoAudio);
  const speechEngine = new LanguageSpeechEngine(ethnoAudio);
  if (greetingsManifest) {
    try {
      speechEngine.setManifest?.(greetingsManifest);
    } catch {}
  }

  // Unlock Web Audio cleanly on first user interaction anywhere in the page (crucial for iPadOS Safari)
  const unlockOnce = () => {
    ethnoAudio.unlock();
  };
  document.addEventListener('pointerdown', unlockOnce, { capture: true, once: true });

  // Sync html.is-touch-device class on coarse-pointer / touch-capable hardware & live touch pointerdowns
  const syncTouchDeviceClass = (forceTouch = false) => {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const isTouchHardware =
      forceTouch ||
      Boolean(window.matchMedia?.('(pointer: coarse)')?.matches) ||
      (typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 0);
    if (isTouchHardware) {
      document.documentElement.classList.add('is-touch-device');
    }
  };
  syncTouchDeviceClass();
  const handleTouchDevicePointerDown = (e) => {
    if (e?.pointerType === 'touch') {
      syncTouchDeviceClass(true);
    }
  };
  document.addEventListener('pointerdown', handleTouchDevicePointerDown, {
    capture: true,
    passive: true
  });

  // Late-bound module references for clean cross-callbacks
  let globe = null;
  let labelEngine = null;
  let dossierUI = null;
  let compareUI = null;
  let atlasUI = null;
  let passportQuests = null;
  let touchController = null;
  let knownVisitedIso2 = new Set();
  let suppressPassportRippleIso2 = null;

  function getActiveSidePanel() {
    if (compareUI?.isOpen?.()) return compareUI;
    if (dossierUI?.isOpen?.()) return dossierUI;
    return dossierUI || compareUI || null;
  }

  // Sync active Dossier or Compare drawer / bottom-sheet layout offset to GlobeEngine perspective viewOffset
  // and unobstructed safe viewport rect to LabelEngine so landmark pills never clip under panels.
  // Three.js camera.setViewOffset(+dx, +dy) shifts the rendered globe LEFT (+dx) and UP (+dy).
  function syncViewportOffset() {
    const activePanel = getActiveSidePanel();
    if (!activePanel) return;
    atlasUI?.syncHudStateClasses?.();

    const safeRect = activePanel.getSafeViewportRect();
    let effectiveSafeRect = safeRect;

    if (!globe) {
      labelEngine?.setSafeRect?.(effectiveSafeRect);
      return;
    }
    let { dxPx = 0, dyPx = 0 } = activePanel.getLayoutOffsets();

    // On ALL Portrait tablets (Mini 744 -> Pro 13" 1024), compute the exact unobstructed vertical
    // globe strip between any top Quest Banner and either a bottom-anchored Spotlight bar (Quest
    // active OR expanded bottom sheet) or a top-anchored Spotlight card (half-peek without Quest).
    const isPortraitSheetVp =
      window.innerWidth <= 860 ||
      (window.innerHeight > window.innerWidth && window.innerWidth <= 1080);
    if (isPortraitSheetVp) {
      const h = Math.round(window.visualViewport?.height || window.innerHeight);
      const questBannerEl = document.querySelector('#quest-banner-root .quest-banner');
      const questRect = questBannerEl ? questBannerEl.getBoundingClientRect() : null;
      const hasTopQuest = Boolean(questRect && questRect.height > 0);
      const isSheetExpanded = Boolean(
        document.body?.classList?.contains('dossier-expanded') ||
        document.body?.classList?.contains('compare-expanded')
      );
      const spotOpen = Boolean(
        atlasUI?.isLandmarkSpotlightOpen?.() ||
        document.body?.classList?.contains('spotlight-open')
      );
      const spotRect = spotOpen ? atlasUI?.getLandmarkSpotlightRect?.() : null;
      const hasSpotRect = Boolean(spotRect && spotRect.height > 0);

      let openTop = safeRect.top;
      let openBottom = safeRect.bottom;

      if (hasTopQuest) {
        openTop = Math.max(openTop, Math.round(questRect.bottom) + 12);
      }

      let spotIsBottomAnchored = false;
      if (hasSpotRect) {
        const spotCenterY = (spotRect.top + spotRect.bottom) * 0.5;
        const midY = (openTop + openBottom) * 0.5;
        spotIsBottomAnchored = hasTopQuest || isSheetExpanded || spotCenterY >= midY;
        if (spotIsBottomAnchored) {
          openBottom = Math.min(openBottom, Math.round(spotRect.top) - 12);
        } else {
          openTop = Math.max(openTop, Math.round(spotRect.bottom) + 14);
        }
      }

      if (hasTopQuest || hasSpotRect) {
        effectiveSafeRect = {
          ...safeRect,
          top: Math.min(openTop, Math.max(safeRect.top, openBottom - 40)),
          bottom: Math.max(openBottom, openTop + 40)
        };
      }

      if (spotOpen) {
        const bandTop = Math.min(openTop, Math.max(safeRect.top, openBottom - 36));
        const bandBottom = Math.max(bandTop + 36, openBottom);
        // Aim the focused landmark pin + floating label right into the open center strip
        // (globe center projects to screenY = h * 0.5 - dyPx).
        const targetPinY = Math.round((bandTop + bandBottom) * 0.5);
        const desiredDy = Math.round(h * 0.5 - targetPinY);
        if (spotIsBottomAnchored) {
          // Bottom-anchored compact Spotlight bar (Quest active OR manually expanded sheet):
          // center the landmark pin cleanly ABOVE the Spotlight bar!
          dyPx = hasSpotRect
            ? Math.max(-120, Math.min(Math.round(h * 0.42), desiredDy))
            : Math.min(Math.round(h * 0.42), dyPx + 75);
        } else {
          // Top-anchored Spotlight card (no top Quest Banner, half-peek sheet): give downward breathing space
          dyPx = Math.max(0, Math.min(dyPx, desiredDy));
        }
      }
    }

    labelEngine?.setSafeRect?.(effectiveSafeRect);
    globe.setViewportOffset(dxPx, dyPx);
  }

  async function loadAdmin1ForIso2(iso2) {
    const code = String(iso2 || '').trim().toUpperCase();
    if (!code) return null;
    if (admin1Cache.has(code)) {
      return admin1Cache.get(code);
    }
    const relUrl = `./data/admin1/${code}.json`;
    const promise = fetchJsonOptional(relUrl)
      .then(async (data) => {
        if (data) return data;
        if (typeof caches !== 'undefined' && typeof caches.match === 'function') {
          try {
            const absUrl = new URL(relUrl, window.location.href).href;
            const cachedResp = (await caches.match(absUrl)) || (await caches.match(relUrl));
            if (cachedResp && cachedResp.ok) {
              return await cachedResp.json();
            }
          } catch {}
        }
        return null;
      })
      .then((data) => {
        if (data) {
          admin1Cache.set(code, data);
          return data;
        }
        if (admin1Cache.get(code) === promise) admin1Cache.delete(code);
        return null;
      })
      .catch(() => {
        if (admin1Cache.get(code) === promise) admin1Cache.delete(code);
        return null;
      });
    admin1Cache.set(code, promise);
    return promise;
  }

  function clearCountryDetailState() {
    detailRequestSeq += 1;
    currentCountryDetail = {
      iso2: null,
      admin1: null,
      landmarks: [],
      activeLandmarkIndex: -1,
      activeLandmark: null
    };
    atlasUI?.hideLandmarkSpotlight?.();
    atlasUI?.setSpotlightOpen?.(false);
    if (typeof globe?.clearCountryDetail === 'function') {
      globe.clearCountryDetail();
    } else {
      globe?.setCountryDetail?.(null, null);
    }
    if (typeof labelEngine?.clearCountryDetail === 'function') {
      labelEngine.clearCountryDetail();
    } else {
      labelEngine?.setCountryDetail?.(null, null);
    }
  }

  function openLandmarkSpotlight(
    landmarkOrIdx,
    countryOverride = null,
    { fly = true, playChime = true } = {}
  ) {
    const country = countryOverride || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
    if (!country) return null;
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];

    let idx = -1;
    let landmark = null;
    if (typeof landmarkOrIdx === 'number' && Number.isFinite(landmarkOrIdx)) {
      idx = Math.floor(landmarkOrIdx);
      landmark = landmarks[idx] || null;
    } else if (landmarkOrIdx && typeof landmarkOrIdx === 'object') {
      const candidate = landmarkOrIdx.landmark || landmarkOrIdx;
      landmark = candidate;
      if (typeof landmarkOrIdx.index === 'number' && landmarkOrIdx.index >= 0) {
        idx = landmarkOrIdx.index;
      } else {
        idx = landmarks.findIndex(
          (l) => l === candidate || (l?.name && candidate?.name && l.name === candidate.name)
        );
      }
      if (idx < 0) idx = 0;
    }
    if (!landmark) return null;

    // On portrait tablets (iPad Mini -> iPad Pro 13" Portrait), smoothly glide an expanded
    // Dossier bottom sheet back to half-peek whenever a landmark is tapped/focused so the
    // 3D landmark pin and Spotlight card both enjoy full unobstructed framing.
    const isPortraitSheet =
      window.innerWidth <= 860 ||
      (window.innerHeight > window.innerWidth && window.innerWidth <= 1080);
    if (isPortraitSheet && dossierUI?.isOpen?.() && dossierUI?.sheetExpanded) {
      dossierUI.setExpanded(false);
    }

    currentCountryDetail.activeLandmarkIndex = idx;
    currentCountryDetail.activeLandmark = landmark;

    if (playChime) {
      ethnoAudio.unlock();
      ethnoAudio.playSelectionChime(country);
    }

    dossierUI?.setActiveLandmark?.(idx);
    labelEngine?.setSelectedLandmark?.(landmark);
    atlasUI?.showLandmarkSpotlight?.(landmark, country, {
      index: idx,
      total: Math.max(1, landmarks.length),
      onPrev: () => {
        if (landmarks.length > 1) {
          openLandmarkSpotlight((idx - 1 + landmarks.length) % landmarks.length, country);
        }
      },
      onNext: () => {
        if (landmarks.length > 1) {
          openLandmarkSpotlight((idx + 1) % landmarks.length, country);
        }
      },
      onClose: () => {
        currentCountryDetail.activeLandmarkIndex = -1;
        currentCountryDetail.activeLandmark = null;
        dossierUI?.setActiveLandmark?.(-1);
        labelEngine?.setSelectedLandmark?.(null);
        atlasUI?.setSpotlightOpen?.(false);
        syncViewportOffset();
      }
    });
    atlasUI?.setSpotlightOpen?.(true);

    // Recompute portrait breathing space right after spotlight mounts into DOM
    syncViewportOffset();

    if (typeof globe?.focusLandmark === 'function') {
      globe.focusLandmark(landmark, { fly, notify: false });
    } else if (fly && Number.isFinite(Number(landmark.lat)) && Number.isFinite(Number(landmark.lon ?? landmark.lng))) {
      globe?.flyToLatLon?.(Number(landmark.lat), Number(landmark.lon ?? landmark.lng), 13.8, { durationMs: 750 });
    }

    return landmark;
  }

  function selectLandmarkByIndex(index, opts = {}) {
    if (!Number.isInteger(index) || index < 0) return null;
    return openLandmarkSpotlight(index, opts.country || null, opts);
  }

  function applyCountryDetailAsync(country) {
    if (!country) return;
    const code = country.iso2;
    const reqId = ++detailRequestSeq;
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];
    const cached = admin1Cache.get(code);
    const immediateAdmin1 = cached && typeof cached.then !== 'function' ? cached : null;

    currentCountryDetail = {
      iso2: code,
      admin1: immediateAdmin1,
      landmarks,
      activeLandmarkIndex: -1,
      activeLandmark: null
    };

    // Push landmarks & any cached admin1 immediately (non-blocking)
    globe?.setCountryDetail?.(code, { admin1: immediateAdmin1, landmarks });
    labelEngine?.setCountryDetail?.(code, { admin1: immediateAdmin1, landmarks });
    if (immediateAdmin1) {
      dossierUI?.setAdmin1Data?.(code, immediateAdmin1);
    }

    if (!immediateAdmin1) {
      loadAdmin1ForIso2(code).then((admin1) => {
        if (reqId !== detailRequestSeq || selectedIso2 !== code) return;
        currentCountryDetail.admin1 = admin1;
        globe?.setCountryDetail?.(code, { admin1, landmarks });
        labelEngine?.setCountryDetail?.(code, {
          admin1,
          landmarks,
          selectedLandmark: currentCountryDetail.activeLandmark
        });
        dossierUI?.setAdmin1Data?.(code, admin1);
      }).catch(() => {
        // Gracefully ignore missing admin1 subdivision files
      });
    }
  }

  function computeDioramaNightMode(mode = currentSunMode, country = null) {
    if (mode === 'night') return true;
    if (mode === 'realtime') {
      const target = country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
      const lon = Number(target?.lon ?? target?.lng ?? 0);
      const offsetHrs = Number.isFinite(Number(target?.utcOffset))
        ? Number(target.utcOffset)
        : (Number.isFinite(lon) ? Math.round(lon / 15) : 0);
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const localHour = new Date(utcMs + offsetHrs * 3600000).getHours();
      return localHour < 6 || localHour >= 19;
    }
    return false;
  }

  function syncDioramaNightMode(country = null) {
    const isNight = computeDioramaNightMode(currentSunMode, country);
    dossierUI?.setNightMode?.(isNight);
    try {
      getSharedLandmarkDiorama()?.setNightMode?.(isNight);
    } catch {}
  }

  function handleDossierClosed() {
    selectedIso2 = null;
    clearCountryDetailState();
    try {
      const diorama = getSharedLandmarkDiorama();
      diorama?.pause?.();
      diorama?.unmount?.();
    } catch {}
    if (globe && !compareUI?.isOpen?.()) {
      globe.clearSelection();
    }
    if (!compareUI?.isOpen?.()) {
      labelEngine?.setSelected?.(null);
    }
    syncViewportOffset();
    ethnoAudio.stopMelody();
    speechEngine.stop();
  }

  function closeDossier() {
    if (dossierUI?.isOpen()) {
      dossierUI.close();
    }
    handleDossierClosed();
  }

  function openCompare(isoA, isoB = null) {
    if (!compareUI) return null;
    const rawA = typeof isoA === 'object' ? isoA?.iso2 || isoA?.code : isoA;
    const codeA = String(rawA || '').trim().toUpperCase();
    const countryA = countryByIso2.get(codeA);
    if (!countryA) return null;

    const rawB = typeof isoB === 'object' ? isoB?.iso2 || isoB?.code : isoB;
    const normalizedB = String(rawB || '').trim().toUpperCase();
    const codeB =
      normalizedB && normalizedB !== codeA && countryByIso2.has(normalizedB) ? normalizedB : null;

    ethnoAudio.unlock();
    atlasUI?.dismissWelcome?.();
    atlasUI?.closeShortcuts?.();
    atlasUI?.updateHover?.(null, null, null);
    passportQuests?.closeModal?.();

    if (passportQuests?.isTourActive?.()) {
      passportQuests.stopTour();
      atlasUI?.setTourUI?.(false);
    }

    if (atlasUI?.isLandmarkSpotlightOpen?.()) {
      atlasUI.hideLandmarkSpotlight(true);
    }
    if (dossierUI?.isOpen?.()) {
      closeDossier();
    } else {
      clearCountryDetailState();
      ethnoAudio.stopMelody();
      speechEngine.stop();
    }

    lastSelectedCountry = countryA;
    const opened = compareUI.open(codeA, codeB);
    if (!opened) return null;

    if (!codeB) {
      selectedIso2 = codeA;
      globe?.selectCountry?.(codeA, { fly: true });
      labelEngine?.setSelected?.(codeA);
    }

    atlasUI?.setCompareOpen?.(true);
    syncViewportOffset();
    audioBridge.playUiSound('tick');
    return compareUI.getState();
  }

  function selectCountryByIso2(iso2, opts = {}) {
    const {
      fly = true,
      openDossier = true,
      silent = false,
      recordStamp = true,
      recordVisit = true,
      isReveal = false,
      source = null,
      landmarkIndex = -1
    } = opts || {};

    const shouldRecordStamp = Boolean(recordStamp && recordVisit && !isReveal);

    const code = String(iso2 || '').trim().toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return null;

    atlasUI?.dismissWelcome?.();
    if (compareUI?.isOpen?.()) {
      compareUI.close();
    }

    const prevCountry =
      lastSelectedCountry && lastSelectedCountry.iso2 !== code ? lastSelectedCountry : null;
    const distanceKm = prevCountry
      ? Math.round(haversineKm(prevCountry.lat, prevCountry.lon, country.lat, country.lon))
      : null;

    const wasVisited = passportQuests ? passportQuests.getVisitedSet().has(code) : false;
    let visitRes = null;
    if (shouldRecordStamp) {
      suppressPassportRippleIso2 = code;
      try {
        visitRes = passportQuests?.recordVisit(country);
      } finally {
        suppressPassportRippleIso2 = null;
      }
    }

    const isNewlyDiscovered = Boolean(
      shouldRecordStamp && passportQuests && (visitRes?.isNew ?? !wasVisited)
    );
    const isQuietSource =
      isReveal ||
      source === 'tour' ||
      source === 'quest-win' ||
      source === 'quest-reveal' ||
      source === 'expedition';
    if (isNewlyDiscovered) {
      globe?.triggerDiscoveryRipple?.(country.lat, country.lon);
      if (!silent) {
        audioBridge.playUiSound('stamp');
      }
    } else if (!silent && !isQuietSource) {
      audioBridge.playUiSound('select');
    }

    const shouldPlayChime = !silent && !isQuietSource;
    if (shouldPlayChime) {
      ethnoAudio.unlock();
      ethnoAudio.playSelectionChime(country);
    }

    selectedIso2 = code;
    lastSelectedCountry = country;

    atlasUI?.updateHover(null, null, null);
    atlasUI?.hideLandmarkSpotlight?.();
    atlasUI?.setSpotlightOpen?.(false);

    if (openDossier) {
      const visited = passportQuests ? passportQuests.getVisitedSet().has(code) : false;
      syncDioramaNightMode(country);
      dossierUI?.open(country, {
        depthTier: currentDepth,
        prevCountry,
        distanceKm,
        isVisited: visited
      });
      syncViewportOffset();
    } else if (dossierUI?.isOpen()) {
      dossierUI.close();
      syncViewportOffset();
    }

    const hasValidLandmark =
      Number.isInteger(landmarkIndex) &&
      landmarkIndex >= 0 &&
      Array.isArray(country.landmarks) &&
      Boolean(country.landmarks[landmarkIndex]);

    globe?.selectCountry(code, {
      fly: fly && !hasValidLandmark,
      prevIso2: prevCountry ? prevCountry.iso2 : null
    });
    labelEngine?.setSelected?.(code);

    // Load Admin-1 subdivisions + activate 3D Landmark pins & labels
    applyCountryDetailAsync(country);

    if (hasValidLandmark) {
      selectLandmarkByIndex(landmarkIndex, {
        country,
        fly,
        playChime: false
      });
    }

    if (passportQuests) {
      atlasUI?.setTourUI(passportQuests.isTourActive());
    }

    return country;
  }

  function surpriseDestination() {
    ethnoAudio.unlock();
    atlasUI?.dismissWelcome?.();
    atlasUI?.closeShortcuts?.();

    if (passportQuests?.isModalOpen?.()) {
      passportQuests.closeModal();
    }
    if (passportQuests?.isTourActive?.()) {
      passportQuests.stopTour();
      atlasUI?.setTourUI?.(false);
    }
    if (passportQuests?.activeExpedition) {
      passportQuests.exitExpedition();
    }
    if (passportQuests?.activeQuest) {
      passportQuests.stopQuest?.();
    }
    if (compareUI?.isOpen?.()) {
      compareUI.close();
    }

    const visited = passportQuests ? passportQuests.getVisitedSet() : new Set();
    const currentIso = selectedIso2 || globe?.selectedIso2 || null;
    let pool = normalizedCountries.filter(
      (c) => c?.iso2 && c.iso2 !== currentIso && !visited.has(c.iso2)
    );
    if (!pool.length) {
      pool = normalizedCountries.filter((c) => c?.iso2 && c.iso2 !== currentIso);
    }
    if (!pool.length) {
      pool = normalizedCountries;
    }
    if (!pool.length) return null;

    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick?.iso2) return null;
    audioBridge.playUiSound('tick');
    return selectCountryByIso2(pick.iso2, {
      fly: true,
      openDossier: true,
      source: 'surprise'
    });
  }

  function openExpeditionsHub() {
    ethnoAudio.unlock();
    atlasUI?.dismissWelcome?.();
    atlasUI?.closeShortcuts?.();
    if (compareUI?.isOpen?.()) {
      compareUI.close();
    }
    if (passportQuests) {
      passportQuests.questsTab = 'expeditions';
      passportQuests.openQuests('expeditions');
    }
  }

  function setDepth(tier) {
    const normalized = String(tier || 'navigator').toLowerCase();
    if (!VALID_DEPTHS.has(normalized)) return currentDepth;
    currentDepth = normalized;
    passportQuests?.saveDepth(normalized);
    atlasUI?.setDepthUI(normalized);
    dossierUI?.setDepthTier(normalized);
    if (atlasUI?.isLandmarkSpotlightOpen?.()) {
      syncViewportOffset();
    }
    return currentDepth;
  }

  function setLens(lensId) {
    const id = String(lensId || 'satellite').toLowerCase();
    const validId = LENS_CONFIGS[id] ? id : 'satellite';
    currentLens = validId;
    globe?.setLens(validId);
    atlasUI?.setLensUI(validId);
    return currentLens;
  }

  function setSunMode(mode) {
    const raw = String(mode || 'daylight').toLowerCase();
    const normalized =
      raw === 'day'
        ? 'daylight'
        : raw === 'live' || raw === 'terminator'
          ? 'realtime'
          : SUN_MODE_CYCLE.includes(raw)
            ? raw
            : 'daylight';
    currentSunMode = normalized;
    globe?.setSunMode(normalized);
    atlasUI?.setSunModeUI(normalized);
    syncDioramaNightMode();
    return currentSunMode;
  }

  function cycleSunMode() {
    const idx = SUN_MODE_CYCLE.indexOf(currentSunMode);
    const next = SUN_MODE_CYCLE[(idx + 1) % SUN_MODE_CYCLE.length];
    return setSunMode(next);
  }

  function setFogOfWar(enabled) {
    fogOfWar = Boolean(enabled);
    const visited = passportQuests ? passportQuests.getVisitedSet() : new Set();
    globe?.setFogOfWar(fogOfWar, visited);
    atlasUI?.setFogUI(fogOfWar);
    return fogOfWar;
  }

  function setRadioSpin(enabled) {
    radioSpin = Boolean(enabled);
    lastRadioIso2 = null;
    if (radioSpin) {
      ethnoAudio.unlock();
    }
    globe?.setRadioSpinEnabled(radioSpin);
    atlasUI?.setRadioUI(radioSpin, null);
    return radioSpin;
  }

  function toggleMute() {
    muted = !muted;
    ethnoAudio.setMuted(muted);
    speechEngine.setMuted(muted);
    atlasUI?.setMuteUI(muted);
    return muted;
  }

  function openModal(name, tab = null) {
    ethnoAudio.unlock();
    atlasUI?.dismissWelcome?.();
    atlasUI?.closeShortcuts?.();
    const target = String(name || '').toLowerCase();
    if (target === 'expeditions') {
      openExpeditionsHub();
    } else if (target === 'passport') {
      passportQuests?.openPassport();
    } else if (target === 'quests') {
      if (compareUI?.isOpen?.()) {
        compareUI.close();
      }
      if (passportQuests) {
        passportQuests.questsTab = tab || 'all';
        passportQuests.openQuests(tab || undefined);
      }
    }
  }

  function closeModal() {
    passportQuests?.closeModal();
  }

  function startQuest(mode) {
    ethnoAudio.unlock();
    atlasUI?.dismissWelcome?.();
    if (compareUI?.isOpen?.()) {
      compareUI.close();
    }
    closeDossier();
    const target = String(mode || 'mystery').toLowerCase();
    if (target === 'borderhop' || target === 'border-hop') {
      passportQuests?.startBorderHopQuest();
    } else if (target === 'trail' || target === 'instrument-trail') {
      passportQuests?.startTrailQuest();
    } else if (target === 'daily') {
      passportQuests?.startDailyChallenge();
    } else {
      passportQuests?.startMysteryQuest();
    }
    atlasUI?.setTourUI(Boolean(passportQuests?.isTourActive()));
    syncViewportOffset();
  }

  function toggleTour() {
    ethnoAudio.unlock();
    if (!passportQuests) return false;
    if (!passportQuests.isTourActive()) {
      atlasUI?.dismissWelcome?.();
      if (compareUI?.isOpen?.()) {
        compareUI.close();
      }
      if (dossierUI?.isOpen()) {
        closeDossier();
      }
    }
    passportQuests.toggleTour();
    const active = passportQuests.isTourActive();
    atlasUI?.setTourUI(active);
    return active;
  }

  // 4. Initialize 3D GlobeEngine
  globe = new GlobeEngine(globeContainer, {
    countries: normalizedCountries,
    geoData,
    onHoverCountry: (country, clientX, clientY) => {
      atlasUI?.updateHover(country, clientX, clientY);
      labelEngine?.setHovered?.(country ? country.iso2 : null);
    },
    onDisputedSelect: (disputed) => {
      audioBridge.playUiSound('disputed');
      const name = disputed?.name || 'Western Sahara';
      const hasActiveQuest = Boolean(
        passportQuests?.activeQuest || passportQuests?.getActiveQuestState?.()
      );
      if (hasActiveQuest) {
        atlasUI?.showToast(
          `${name} — Disputed Territory`,
          'UN non-self-governing territory — select a sovereign nation for this quest!',
          '🗺'
        );
      } else {
        atlasUI?.showToast(
          `${name} — Disputed Territory`,
          'UN-listed non-self-governing territory (not a sovereign state)',
          '🗺'
        );
      }
    },
    onSelectLandmark: (landmark, country) => {
      const resolvedCountry = country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
      openLandmarkSpotlight(landmark, resolvedCountry);
    },
    onReticleCountry: (country) => {
      if (!radioSpin) return;
      atlasUI?.setRadioUI(true, country || null);
      const iso2 = country?.iso2 || null;
      if (iso2 && iso2 !== lastRadioIso2) {
        lastRadioIso2 = iso2;
        ethnoAudio.playRadioWhisper(country);
      } else if (!iso2) {
        lastRadioIso2 = null;
      }
    }
  });
  await globe.init();

  // 5. Initialize 2D Screen-Space LOD LabelEngine
  labelEngine = new LabelEngine(labelCanvas, globe, normalizedCountries);

  // 6. Initialize Country Dossier UI & Side-by-Side CompareUI
  dossierUI = new DossierUI(dossierRoot, {
    globe,
    flagsMap,
    geoData,
    ethnoAudio: audioBridge,
    speechEngine,
    countries: normalizedCountries,
    onSelectNeighbor: (iso2) => {
      ethnoAudio.unlock();
      selectCountryByIso2(iso2, { fly: true });
    },
    onSelectLandmark: (landmark, index) => {
      const country = selectedIso2 ? countryByIso2.get(selectedIso2) : null;
      openLandmarkSpotlight(Number.isFinite(index) ? index : landmark, country);
    },
    onCompareCountry: (countryA, prevCountry) => {
      openCompare(countryA?.iso2, prevCountry?.iso2 || null);
    },
    onClose: () => {
      handleDossierClosed();
    },
    onStampClick: () => {
      openModal('passport');
    },
    onExpandedChange: () => {
      syncViewportOffset();
    }
  });

  compareUI = new CompareUI({
    container: compareRoot,
    countries: normalizedCountries,
    flags: flagsMap,
    geoData,
    ethnoAudio: audioBridge,
    speechEngine,
    globe,
    onBridgeChange: (isoA, isoB) => {
      if (isoA && isoB) {
        selectedIso2 = null;
        globe?.clearSelection?.();
        labelEngine?.setSelected?.(null);
        globe?.setComparisonBridge?.(isoA, isoB);
      } else {
        globe?.clearComparisonBridge?.();
      }
    },
    onClose: () => {
      atlasUI?.setCompareOpen?.(false);
      if (!dossierUI?.isOpen?.()) {
        selectedIso2 = null;
        globe?.clearSelection?.();
        labelEngine?.setSelected?.(null);
      }
      syncViewportOffset();
    },
    onExploreCountry: (iso2) => {
      compareUI.close();
      selectCountryByIso2(iso2, { fly: true });
    },
    onExpandedChange: () => {
      syncViewportOffset();
    }
  });

  // Sync initial unobstructed safe viewport rect to LabelEngine
  syncViewportOffset();

  // 7. Initialize Atlas HUD & Controls
  atlasUI = new AtlasUI(hudRoot, {
    countries: normalizedCountries,
    flagsMap,
    lensConfigs: LENS_CONFIGS,
    ethnoAudio: audioBridge,
    onSelectCountry: (iso2, meta = {}) => {
      ethnoAudio.unlock();
      selectCountryByIso2(iso2, {
        fly: true,
        landmarkIndex: Number.isInteger(meta?.landmarkIndex) ? meta.landmarkIndex : -1
      });
    },
    onSetLens: (lensId) => setLens(lensId),
    onSetDepth: (tier) => setDepth(tier),
    onCycleSunMode: () => cycleSunMode(),
    onToggleFog: () => setFogOfWar(!fogOfWar),
    onToggleRadioSpin: () => setRadioSpin(!radioSpin),
    onOpenPassport: () => openModal('passport'),
    onOpenQuests: () => openModal('quests'),
    onOpenExpeditions: () => openExpeditionsHub(),
    onSurpriseDestination: () => surpriseDestination(),
    onCompareActive: () => {
      if (compareUI?.isOpen?.()) return;
      const cur = selectedIso2 || globe?.selectedIso2 || lastSelectedCountry?.iso2 || null;
      if (cur) {
        openCompare(cur, null);
      } else {
        atlasUI?.showToast?.(
          'Select a nation first',
          'Tap any country on the globe to compare it side by side',
          '⚖'
        );
      }
    },
    onToggleTour: () => toggleTour(),
    onToggleMute: () => toggleMute(),
    onZoomIn: () => {
      ethnoAudio.unlock();
      globe.zoomBy(0.78);
    },
    onZoomOut: () => {
      ethnoAudio.unlock();
      globe.zoomBy(1.28);
    },
    onResetView: () => {
      globe.resetNorth();
    }
  });

  // 8. Initialize World Passport, Quests, Daily Challenge, Expeditions & Guided World Tour
  passportQuests = new PassportQuestsController({
    modalRootEl: modalRoot,
    bannerRootEl: questBannerRoot,
    countries: normalizedCountries,
    flagsMap,
    globeEngine: globe,
    ethnoAudio: audioBridge,
    speechEngine,
    onSelectCountry: (iso2, opts) => {
      selectCountryByIso2(iso2, opts);
    },
    onClearSelection: () => {
      closeDossier();
    },
    onExpeditionRoute: (stops, activeIdx) => {
      if (Array.isArray(stops) && stops.length) {
        if (compareUI?.isOpen?.()) {
          compareUI.close();
        }
        // PassportQuestsController already updates globeEngine.setExpeditionRoute directly
        // when globeEngine is provided; avoid rebuilding the 3D route geometry twice.
        if (!passportQuests?.globeEngine) {
          globe?.setExpeditionRoute?.(stops, activeIdx);
        }
        atlasUI?.setExpeditionActive?.(true);
        audioBridge.playUiSound('expedition');
      } else {
        if (!passportQuests?.globeEngine) {
          globe?.clearExpeditionRoute?.();
        }
        atlasUI?.setExpeditionActive?.(false);
      }
    },
    onPassportChange: ({ visitedSet, rank }) => {
      const nextSet = visitedSet instanceof Set ? visitedSet : new Set();
      if (nextSet.size === knownVisitedIso2.size + 1) {
        for (const iso of nextSet) {
          if (!knownVisitedIso2.has(iso) && iso !== suppressPassportRippleIso2) {
            const discovered = countryByIso2.get(iso);
            if (discovered) {
              globe?.triggerDiscoveryRipple?.(discovered.lat, discovered.lon);
            }
            break;
          }
        }
      }
      knownVisitedIso2 = new Set(nextSet);

      atlasUI?.updatePassportBadge(
        nextSet.size,
        normalizedCountries.length,
        rank?.name
      );
      globe?.updateVisitedSet(nextSet);
      if (selectedIso2 && dossierUI?.isOpen()) {
        dossierUI.setVisited(Boolean(nextSet.has(selectedIso2)));
      }
    },
    onToast: (title, subtitle) => {
      atlasUI?.showToast(title, subtitle);
    }
  });

  // Keep HUD tour pill & portrait viewport offsets synced when quest/tour banner changes
  if (questBannerRoot) {
    questBannerRoot.addEventListener('click', () => {
      queueMicrotask(() => {
        atlasUI?.setTourUI(Boolean(passportQuests?.isTourActive()));
        syncViewportOffset();
      });
    });
  }

  // Restore saved Depth tier & synchronize initial HUD state
  const savedDepth = passportQuests.getSavedDepth();
  setDepth(savedDepth || 'navigator');
  setLens('satellite');
  setSunMode('daylight');
  setFogOfWar(false);
  setRadioSpin(false);
  atlasUI.setMuteUI(false);
  atlasUI.setTourUI(false);

  const initialVisited = passportQuests.getVisitedSet();
  knownVisitedIso2 = new Set(initialVisited);
  const initialRank = passportQuests.getRank();
  atlasUI.updatePassportBadge(
    initialVisited.size,
    normalizedCountries.length,
    initialRank?.name
  );
  globe.updateVisitedSet(initialVisited);

  // 9. Initialize Universal Desktop & iPad Touch/Pinch/Keyboard Controller
  const interactionTarget = globe.renderer?.domElement || globeContainer;
  touchController = new TouchController(interactionTarget, {
    onFirstInteraction: () => {
      atlasUI?.dismissWelcome?.();
    },
    onDragStart: (x, y) => {
      globe.beginDrag?.(x, y);
    },
    onDragMove: (x, y, dx, dy) => {
      if (typeof globe.dragTo === 'function') {
        globe.dragTo(x, y);
      } else {
        globe.applyDragDelta(dx, dy);
      }
    },
    onDragEnd: () => {
      globe.endDrag?.();
    },
    onPinch: (ratio) => {
      globe.applyPinchScale(ratio);
    },
    onPinchPan: (dx, dy) => {
      globe.applyPinchPan?.(dx, dy);
    },
    onWheel: (deltaY) => {
      globe.applyWheelDelta(deltaY);
    },
    onHover: (clientX, clientY) => {
      globe.hoverAtScreen(clientX, clientY);
    },
    onTap: (clientX, clientY, tapMeta = {}) => {
      const isTouch = Boolean(tapMeta?.isTouch);
      ethnoAudio.unlock();
      atlasUI?.dismissWelcome?.();

      // 1. Check 2D landmark pill badge hit & 3D landmark pin hit before country picking
      //    (skip landmark interception while Compare panel is open so globe taps pick nations cleanly)
      if (!compareUI?.isOpen?.()) {
        const labelHit = labelEngine?.pickLandmarkLabelAtScreen?.(clientX, clientY, { isTouch });
        if (labelHit) {
          const hitCountry = labelHit.country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
          openLandmarkSpotlight(labelHit, hitCountry);
          return;
        }

        const pinHit = globe?.pickLandmarkAtScreen?.(clientX, clientY, { isTouch });
        if (pinHit) {
          const hitCountry = pinHit.country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
          openLandmarkSpotlight(pinHit, hitCountry);
          return;
        }
      }

      // 2. Standard country polygon picking (touch taps get generous enclave/landmark hit radius;
      //    tapping a disputed territory like Western Sahara fires onDisputedSelect toast + micro-foley)
      const iso2 = globe.pickAtScreen(clientX, clientY, { isTouch, notifyDisputed: true });
      if (!iso2) return;
      const country = countryByIso2.get(iso2);
      if (!country) return;

      const questResult = passportQuests.handleCountryClick(country);
      atlasUI.setTourUI(passportQuests.isTourActive());

      if (!questResult?.consumed) {
        if (compareUI?.isOpen?.() && compareUI.isAwaitingSecondCountry?.()) {
          const updated = compareUI.setSecondCountry(iso2);
          if (updated) {
            audioBridge.playUiSound('select');
            syncViewportOffset();
          } else {
            audioBridge.playUiSound('tick');
          }
          return;
        }
        if (compareUI?.isOpen?.()) {
          compareUI.close();
        }
        selectCountryByIso2(iso2, { fly: true });
      }
    },
    onDoubleTap: (clientX, clientY, tapMeta = {}) => {
      const isTouch = Boolean(tapMeta?.isTouch);
      ethnoAudio.unlock();
      const iso2 = globe.pickAtScreen(clientX, clientY, { isTouch });
      const cam = globe.getCameraState();
      if (iso2 && countryByIso2.has(iso2)) {
        const c = countryByIso2.get(iso2);
        const nextDist = Math.max(12.2, (cam.distance || 22) * 0.68);
        globe.flyToLatLon(c.lat, c.lon, nextDist, { durationMs: 620 });
      } else {
        globe.zoomBy(0.72);
      }
    },
    onKeyAction: (action) => {
      if (!action) return false;
      if (action.type === 'spin') {
        globe.applyDragDelta(action.dx * 36, action.dy * 26);
        return true;
      }
      if (action.type === 'zoom') {
        globe.zoomBy(action.direction === 'in' ? 0.84 : 1.19);
        return true;
      }
      if (action.type === 'escape') {
        if (atlasUI?.isShortcutsOpen?.()) {
          atlasUI.closeShortcuts();
          return true;
        }
        if (passportQuests.isModalOpen()) {
          passportQuests.closeModal();
          return true;
        }
        if (compareUI?.isOpen?.()) {
          compareUI.close();
          return true;
        }
        if (atlasUI?.isLandmarkSpotlightOpen?.()) {
          atlasUI.hideLandmarkSpotlight(true);
          return true;
        }
        if (dossierUI.isOpen()) {
          closeDossier();
          return true;
        }
        return false;
      }
      if (
        action.type === 'pad' &&
        dossierUI.isOpen() &&
        dossierUI.getActiveTab?.() === 'music' &&
        selectedIso2 &&
        !atlasUI?.isShortcutsOpen?.() &&
        !passportQuests?.isModalOpen?.() &&
        !compareUI?.isOpen?.() &&
        !atlasUI?.isLandmarkSpotlightOpen?.() &&
        !document.querySelector('.atlas-lightbox-backdrop')
      ) {
        if (!audioBridge.wasRecentlyTriggeredPad(action.index)) {
          if (typeof dossierUI.playScalePad === 'function') {
            dossierUI.playScalePad(action.index);
          } else {
            const country = countryByIso2.get(selectedIso2);
            if (!country) return false;
            audioBridge.playScaleNote(country, action.index, dossierUI._selectedInstrumentId);
          }
        }
        return true;
      }
      return false;
    }
  });

  // 10. Dynamic visualViewport, iPadOS Orientation, Keyboard Offset & DPR Reflow Handling
  let viewportRafId = null;
  let orientationTimerId = null;
  let orientationLateTimerId = null;

  const syncGlobeLayoutOffsets = () => {
    syncViewportOffset();
  };

  const applyViewportMetricsNow = () => {
    const vv = window.visualViewport;
    const innerH = Math.max(1, Math.round(window.innerHeight || 800));
    const vvH = Math.max(1, Math.round(vv?.height || innerH));
    const kbOffset = Math.max(0, Math.round(innerH - vvH));

    if (typeof document !== 'undefined' && document.documentElement) {
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--app-height', `${vvH}px`);
      rootStyle.setProperty('--keyboard-offset', `${kbOffset}px`);
      document.documentElement.classList.toggle('keyboard-open', kbOffset > 120);
    }

    globe.resize();
    labelEngine.resize();
    syncGlobeLayoutOffsets();
  };

  const syncViewportMetrics = () => {
    if (viewportRafId !== null) return;
    viewportRafId = requestAnimationFrame(() => {
      viewportRafId = null;
      applyViewportMetricsNow();
    });
  };

  const handleOrientationChange = () => {
    syncViewportMetrics();
    if (orientationTimerId !== null) clearTimeout(orientationTimerId);
    if (orientationLateTimerId !== null) clearTimeout(orientationLateTimerId);
    // iPadOS Safari settles innerHeight & visualViewport slightly after orientationchange
    orientationTimerId = setTimeout(() => {
      orientationTimerId = null;
      applyViewportMetricsNow();
    }, 150);
    orientationLateTimerId = setTimeout(() => {
      orientationLateTimerId = null;
      applyViewportMetricsNow();
    }, 360);
  };

  applyViewportMetricsNow();
  window.addEventListener('resize', syncViewportMetrics, { passive: true });
  window.addEventListener('orientationchange', handleOrientationChange, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewportMetrics, { passive: true });
    window.visualViewport.addEventListener('scroll', syncViewportMetrics, { passive: true });
  }

  // 11. Register Service Worker cleanly on HTTPS / localhost only
  registerServiceWorker();

  // 12. Mark Ready, Fade Loading Veil, and Expose Inspection / Test API
  isReady = true;
  hideLoader();

  window.__ATLAS__ = {
    isReady: () => isReady,
    getState: () => {
      const visitedSet = passportQuests ? passportQuests.getVisitedSet() : new Set();
      return {
        ready: isReady,
        countryCount: normalizedCountries.length,
        selectedIso2,
        lens: currentLens,
        depthTier: currentDepth,
        sunMode: currentSunMode,
        fogOfWar,
        radioSpin,
        tourActive: Boolean(passportQuests?.isTourActive()),
        visitedCount: visitedSet.size,
        rank: passportQuests ? passportQuests.getRank() : null,
        camera: globe ? globe.getCameraState() : null,
        activeQuest: passportQuests ? passportQuests.getActiveQuestState() : null,
        activeExpedition: passportQuests ? passportQuests.getActiveExpeditionState() : null,
        compare: compareUI ? compareUI.getState() : null,
        welcomeVisible: Boolean(atlasUI?.isWelcomeVisible?.()),
        shortcutsOpen: Boolean(atlasUI?.isShortcutsOpen?.())
      };
    },
    getCountry: (iso2) => {
      const code = String(iso2 || '').trim().toUpperCase();
      return countryByIso2.get(code) || null;
    },
    selectCountry: (iso2, opts) => selectCountryByIso2(iso2, opts),
    closeDossier: () => closeDossier(),
    getCountryDetailState: () => ({
      iso2: currentCountryDetail.iso2,
      admin1Loaded: Boolean(currentCountryDetail.admin1),
      admin1Count: currentCountryDetail.admin1?.count ?? currentCountryDetail.admin1?.states?.length ?? 0,
      admin1: currentCountryDetail.admin1,
      landmarks: currentCountryDetail.landmarks,
      landmarkCount: currentCountryDetail.landmarks.length,
      activeLandmarkIndex: currentCountryDetail.activeLandmarkIndex,
      activeLandmark: currentCountryDetail.activeLandmark,
      spotlightOpen: Boolean(atlasUI?.isLandmarkSpotlightOpen?.())
    }),
    selectLandmark: (index) => selectLandmarkByIndex(index),
    closeLandmarkSpotlight: () => {
      atlasUI?.hideLandmarkSpotlight?.(true);
      atlasUI?.setSpotlightOpen?.(false);
      syncViewportOffset();
    },
    setLens: (lensId) => setLens(lensId),
    setDepth: (tier) => setDepth(tier),
    setSunMode: (mode) => setSunMode(mode),
    setFogOfWar: (bool) => setFogOfWar(bool),
    setRadioSpin: (bool) => setRadioSpin(bool),
    openModal: (name, tab) => openModal(name, tab),
    closeModal: () => closeModal(),
    startQuest: (mode) => startQuest(mode),
    toggleTour: () => toggleTour(),
    focusLatLonImmediate: (lat, lon, distance = 22) =>
      globe.focusLatLonImmediate(lat, lon, distance),
    projectLatLon: (lat, lon) => globe.projectLatLon(lat, lon),
    pickAtScreen: (x, y, opts) => globe.pickAtScreen(x, y, opts),
    pickLandmarkAtScreen: (x, y, opts) => globe.pickLandmarkAtScreen(x, y, opts),
    pickDisputedAtScreen: (x, y) => globe.pickDisputedAtScreen(x, y),
    triggerDiscoveryRipple: (lat, lon) => globe.triggerDiscoveryRipple(lat, lon),
    compareCountries: (isoA, isoB = null) => openCompare(isoA, isoB),
    closeCompare: () => compareUI.close(),
    getCompareState: () => compareUI.getState(),
    getExpeditions: () => passportQuests.getExpeditions(),
    startExpedition: (id) => {
      ethnoAudio.unlock();
      atlasUI?.dismissWelcome?.();
      if (compareUI?.isOpen?.()) compareUI.close();
      closeDossier();
      return passportQuests.startExpedition(id);
    },
    advanceExpedition: () => passportQuests.advanceExpedition(),
    prevExpeditionStop: () => passportQuests.prevExpeditionStop(),
    exitExpedition: () => {
      passportQuests.exitExpedition();
      closeDossier();
    },
    getActiveExpedition: () => passportQuests.getActiveExpeditionState(),
    startDailyChallenge: (dateStr, opts) => {
      ethnoAudio.unlock();
      atlasUI?.dismissWelcome?.();
      if (compareUI?.isOpen?.()) compareUI.close();
      closeDossier();
      const res = passportQuests.startDailyChallenge(dateStr, opts);
      syncViewportOffset();
      return res;
    },
    getDailyState: (dateStr) => passportQuests.getDailyState(dateStr),
    surpriseDestination: () => surpriseDestination(),
    openShortcuts: () => atlasUI.openShortcuts(),
    closeShortcuts: () => atlasUI.closeShortcuts(),
    dismissWelcome: () => atlasUI.dismissWelcome(),
    isWelcomeVisible: () => atlasUI.isWelcomeVisible(),
    getAudioStatus: () => ({
      ethno: ethnoAudio.getStatus(),
      speech: speechEngine.getStatus()
    }),
    getLandmarkExplorerStats: () => dossierUI?.getExplorerStats() ?? null,
    getDioramaStats: () => {
      try {
        return getSharedLandmarkDiorama()?.getStats?.() ?? null;
      } catch {
        return null;
      }
    },
    getActiveLandmarkModels: () => {
      try {
        return globe?.getActiveLandmarkModels?.() ?? [];
      } catch {
        return [];
      }
    },
    _dispose: () => {
      try {
        const d = getSharedLandmarkDiorama();
        d?.pause?.();
        d?.unmount?.();
      } catch {}
      if (viewportRafId !== null) {
        cancelAnimationFrame(viewportRafId);
        viewportRafId = null;
      }
      if (orientationTimerId !== null) {
        clearTimeout(orientationTimerId);
        orientationTimerId = null;
      }
      if (orientationLateTimerId !== null) {
        clearTimeout(orientationLateTimerId);
        orientationLateTimerId = null;
      }
      window.removeEventListener('resize', syncViewportMetrics);
      window.removeEventListener('orientationchange', handleOrientationChange);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', syncViewportMetrics);
        window.visualViewport.removeEventListener('scroll', syncViewportMetrics);
      }
      document.removeEventListener('pointerdown', handleTouchDevicePointerDown, { capture: true });
      touchController?.dispose();
      ethnoAudio?.dispose?.();
      compareUI?.dispose?.();
      dossierUI?.dispose?.();
      atlasUI?.dispose?.();
      passportQuests?.dispose?.();
      labelEngine?.dispose();
      globe?.dispose();
    }
  };
}

bootAtlas().catch((err) => {
  console.error('[Living World Atlas] Boot failed:', err);
  showBootError(err);
});

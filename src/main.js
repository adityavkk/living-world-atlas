// Living World Atlas — Main Application Integrator
// Wires the 3D GlobeEngine, 2D LOD LabelEngine, Ethnomusicology & Speech Audio Engines,
// Museum-Grade Atlas HUD & Country Dossier, Passport & Discovery Quests, and Universal TouchController.

import { GlobeEngine, LENS_CONFIGS, haversineKm } from './globe/globe-engine.js';
import { LabelEngine } from './globe/label-engine.js';
import { EthnoAudioEngine } from './audio/ethno-audio.js';
import { LanguageSpeechEngine } from './audio/speech-engine.js';
import { DossierUI } from './ui/dossier-ui.js';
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

  return {
    unlock: () => ethnoAudio.unlock(),
    getContext: () => ethnoAudio.getContext(),
    getMelodicBus: () => ethnoAudio.getMelodicBus(),
    notifyExternalAudioActivity: (durMs, freqHz) =>
      ethnoAudio.notifyExternalAudioActivity(durMs, freqHz),

    getScaleNotes: (countryOrScaleId) => ethnoAudio.getScaleNotes(countryOrScaleId),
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

    playTraditionalMelody: (country, optsOrInst = undefined) => {
      ethnoAudio.unlock();
      if (typeof optsOrInst === 'string' || typeof optsOrInst === 'number') {
        return ethnoAudio.playTraditionalMelody(country, {
          instrumentIndex: resolveInstrumentIndex(country, optsOrInst)
        });
      }
      if (optsOrInst && typeof optsOrInst === 'object') {
        const instIdx =
          optsOrInst.instrumentIndex != null
            ? resolveInstrumentIndex(country, optsOrInst.instrumentIndex)
            : 0;
        return ethnoAudio.playTraditionalMelody(country, {
          ...optsOrInst,
          instrumentIndex: instIdx
        });
      }
      return ethnoAudio.playTraditionalMelody(country);
    },

    stop: () => ethnoAudio.stopMelody(),
    stopMelody: () => ethnoAudio.stopMelody(),
    isPlaying: () => Boolean(ethnoAudio.getStatus?.().playingMelody),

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
    getFrequencyData: (targetBuf) => {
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

  // Late-bound module references for clean cross-callbacks
  let globe = null;
  let labelEngine = null;
  let dossierUI = null;
  let atlasUI = null;
  let passportQuests = null;
  let touchController = null;

  // Sync Dossier drawer / bottom-sheet layout offset to GlobeEngine perspective viewOffset
  // and unobstructed safe viewport rect to LabelEngine so landmark pills never clip under panels.
  // Three.js camera.setViewOffset(+dx, +dy) shifts the rendered globe LEFT (+dx) and UP (+dy).
  function syncViewportOffset() {
    if (!dossierUI) return;
    const safeRect = dossierUI.getSafeViewportRect();
    labelEngine?.setSafeRect?.(safeRect);

    if (!globe) return;
    let { dxPx = 0, dyPx = 0 } = dossierUI.getLayoutOffsets();

    // On Portrait (<= 860px) when the compact top-left Landmark Spotlight is open,
    // give the focused landmark pin downward visual breathing space into the open
    // middle band [cardBottom .. sheetTop - 40px] so the spotlight card never covers the pin.
    if (window.innerWidth <= 860 && atlasUI?.isLandmarkSpotlightOpen?.()) {
      const h = window.innerHeight;
      const spotRect = atlasUI.getLandmarkSpotlightRect?.();
      const cardBottom = spotRect && spotRect.height > 0 ? spotRect.bottom : 210;
      const bandTop = Math.min(Math.max(210, cardBottom + 16), safeRect.bottom - 60);
      const bandBottom = Math.max(bandTop + 40, safeRect.bottom - 26);
      const targetPinY = Math.round((bandTop + bandBottom) * 0.5);
      const desiredDy = Math.round(h * 0.5 - targetPinY);
      dyPx = Math.max(0, Math.min(dyPx, desiredDy));
    }

    globe.setViewportOffset(dxPx, dyPx);
  }

  async function loadAdmin1ForIso2(iso2) {
    const code = String(iso2 || '').trim().toUpperCase();
    if (!code) return null;
    if (admin1Cache.has(code)) {
      return admin1Cache.get(code);
    }
    const promise = fetchJsonOptional(`./data/admin1/${code}.json`).then((data) => {
      admin1Cache.set(code, data || null);
      return data || null;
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
        syncViewportOffset();
      }
    });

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

  function handleDossierClosed() {
    selectedIso2 = null;
    clearCountryDetailState();
    if (globe) {
      globe.setViewportOffset(0, 0);
      globe.clearSelection();
    }
    labelEngine?.setSelected?.(null);
    if (dossierUI) {
      labelEngine?.setSafeRect?.(dossierUI.getSafeViewportRect());
    }
    ethnoAudio.stopMelody();
    speechEngine.stop();
  }

  function closeDossier() {
    if (dossierUI?.isOpen()) {
      dossierUI.close();
    }
    handleDossierClosed();
  }

  function selectCountryByIso2(iso2, opts = {}) {
    const {
      fly = true,
      openDossier = true,
      silent = false,
      recordStamp = true,
      source = null,
      landmarkIndex = -1
    } = opts || {};

    const code = String(iso2 || '').trim().toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return null;

    const prevCountry =
      lastSelectedCountry && lastSelectedCountry.iso2 !== code ? lastSelectedCountry : null;
    const distanceKm = prevCountry
      ? Math.round(haversineKm(prevCountry.lat, prevCountry.lon, country.lat, country.lon))
      : null;

    if (recordStamp) {
      passportQuests?.recordVisit(country);
    }

    const shouldPlayChime = !silent && source !== 'tour' && source !== 'quest-win';
    if (shouldPlayChime) {
      ethnoAudio.unlock();
      ethnoAudio.playSelectionChime(country);
    }

    selectedIso2 = code;
    lastSelectedCountry = country;

    atlasUI?.updateHover(null, null, null);
    atlasUI?.hideLandmarkSpotlight?.();

    if (openDossier) {
      const visited = passportQuests ? passportQuests.getVisitedSet().has(code) : false;
      dossierUI?.open(country, {
        depthTier: currentDepth,
        prevCountry,
        distanceKm,
        isVisited: visited
      });
      syncViewportOffset();
    } else if (dossierUI?.isOpen()) {
      dossierUI.close();
      globe?.setViewportOffset(0, 0);
      labelEngine?.setSafeRect?.(dossierUI.getSafeViewportRect());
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

  function openModal(name) {
    ethnoAudio.unlock();
    const target = String(name || '').toLowerCase();
    if (target === 'passport') {
      passportQuests?.openPassport();
    } else if (target === 'quests') {
      passportQuests?.openQuests();
    }
  }

  function closeModal() {
    passportQuests?.closeModal();
  }

  function startQuest(mode) {
    ethnoAudio.unlock();
    if (dossierUI?.isOpen()) {
      closeDossier();
    }
    const target = String(mode || 'mystery').toLowerCase();
    if (target === 'borderhop' || target === 'border-hop') {
      passportQuests?.startBorderHopQuest();
    } else if (target === 'trail' || target === 'instrument-trail') {
      passportQuests?.startTrailQuest();
    } else {
      passportQuests?.startMysteryQuest();
    }
    atlasUI?.setTourUI(Boolean(passportQuests?.isTourActive()));
  }

  function toggleTour() {
    ethnoAudio.unlock();
    if (!passportQuests) return false;
    if (!passportQuests.isTourActive() && dossierUI?.isOpen()) {
      closeDossier();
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

  // 6. Initialize Country Dossier UI
  dossierUI = new DossierUI(dossierRoot, {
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

  // Sync initial unobstructed safe viewport rect to LabelEngine
  labelEngine?.setSafeRect?.(dossierUI.getSafeViewportRect());

  // 7. Initialize Atlas HUD & Controls
  atlasUI = new AtlasUI(hudRoot, {
    countries: normalizedCountries,
    flagsMap,
    lensConfigs: LENS_CONFIGS,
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

  // 8. Initialize World Passport, Quests & Guided World Tour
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
    onPassportChange: ({ visitedSet, rank }) => {
      atlasUI?.updatePassportBadge(
        visitedSet?.size || 0,
        normalizedCountries.length,
        rank?.name
      );
      globe?.updateVisitedSet(visitedSet);
      if (selectedIso2 && dossierUI?.isOpen()) {
        dossierUI.setVisited(Boolean(visitedSet?.has(selectedIso2)));
      }
    },
    onToast: (title, subtitle) => {
      atlasUI?.showToast(title, subtitle);
    }
  });

  // Keep HUD tour pill synced if the user stops/exits the tour via the floating Tour card
  if (questBannerRoot) {
    questBannerRoot.addEventListener('click', () => {
      queueMicrotask(() => {
        atlasUI?.setTourUI(Boolean(passportQuests?.isTourActive()));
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
    onWheel: (deltaY) => {
      globe.applyWheelDelta(deltaY);
    },
    onHover: (clientX, clientY) => {
      globe.hoverAtScreen(clientX, clientY);
    },
    onTap: (clientX, clientY, tapMeta = {}) => {
      const isTouch = Boolean(tapMeta?.isTouch);
      ethnoAudio.unlock();

      // 1. Check 2D landmark pill badge hit first (tapping label opens Landmark Spotlight)
      const labelHit = labelEngine?.pickLandmarkLabelAtScreen?.(clientX, clientY, { isTouch });
      if (labelHit) {
        const hitCountry = labelHit.country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
        openLandmarkSpotlight(labelHit, hitCountry);
        return;
      }

      // 2. Check 3D landmark pin raycast hit before country polygon picking
      const pinHit = globe?.pickLandmarkAtScreen?.(clientX, clientY, { isTouch });
      if (pinHit) {
        const hitCountry = pinHit.country || (selectedIso2 ? countryByIso2.get(selectedIso2) : null);
        openLandmarkSpotlight(pinHit, hitCountry);
        return;
      }

      // 3. Standard country polygon picking (touch taps get generous enclave/landmark hit radius;
      //    tapping a disputed territory like Western Sahara fires onDisputedSelect toast cleanly)
      const iso2 = globe.pickAtScreen(clientX, clientY, { isTouch, notifyDisputed: true });
      if (!iso2) return;
      const country = countryByIso2.get(iso2);
      if (!country) return;

      const questResult = passportQuests.handleCountryClick(country);
      atlasUI.setTourUI(passportQuests.isTourActive());

      if (!questResult?.consumed) {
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
        if (passportQuests.isModalOpen()) {
          passportQuests.closeModal();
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
      if (action.type === 'pad' && dossierUI.isOpen() && selectedIso2) {
        const country = countryByIso2.get(selectedIso2);
        if (!country) return false;
        const padBtn = dossierRoot?.querySelector(
          `.scale-pad-btn[data-pad-index="${action.index}"]`
        );
        if (padBtn) {
          padBtn.classList.remove('is-pressed');
          void padBtn.offsetWidth;
          padBtn.classList.add('is-pressed');
          setTimeout(() => padBtn.classList.remove('is-pressed'), 260);
        }
        if (!audioBridge.wasRecentlyTriggeredPad(action.index)) {
          audioBridge.playScaleNote(country, action.index, dossierUI._selectedInstrumentId);
        }
        return true;
      }
      return false;
    }
  });

  // 10. Responsive Resize & iPad Rotation Handling
  const handleResize = () => {
    globe.resize();
    labelEngine.resize();
    syncViewportOffset();
    if (dossierUI) {
      labelEngine?.setSafeRect?.(dossierUI.getSafeViewportRect());
    }
  };
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => {
    setTimeout(handleResize, 120);
  });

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
        activeQuest: passportQuests ? passportQuests.getActiveQuestState() : null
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
      syncViewportOffset();
    },
    setLens: (lensId) => setLens(lensId),
    setDepth: (tier) => setDepth(tier),
    setSunMode: (mode) => setSunMode(mode),
    setFogOfWar: (bool) => setFogOfWar(bool),
    setRadioSpin: (bool) => setRadioSpin(bool),
    openModal: (name) => openModal(name),
    closeModal: () => closeModal(),
    startQuest: (mode) => startQuest(mode),
    toggleTour: () => toggleTour(),
    focusLatLonImmediate: (lat, lon, distance = 22) =>
      globe.focusLatLonImmediate(lat, lon, distance),
    projectLatLon: (lat, lon) => globe.projectLatLon(lat, lon),
    pickAtScreen: (x, y, opts) => globe.pickAtScreen(x, y, opts),
    pickDisputedAtScreen: (x, y) => globe.pickDisputedAtScreen(x, y),
    getAudioStatus: () => ({
      ethno: ethnoAudio.getStatus(),
      speech: speechEngine.getStatus()
    }),
    _dispose: () => {
      touchController?.dispose();
      labelEngine?.dispose();
      globe?.dispose();
    }
  };
}

bootAtlas().catch((err) => {
  console.error('[Living World Atlas] Boot failed:', err);
  showBootError(err);
});

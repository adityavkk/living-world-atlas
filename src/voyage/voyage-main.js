// World Voyage Odyssey — Unified 4-Vantage Living 3D Earth Integrator
// Unifies open-world low-altitude piloting (⛵ Caravel, 🎈 Balloon, ✈️ Seaplane) with the
// 🛰️ Orbital Satellite "uber view" delivering ALL Living World Atlas v14/v13 superpowers:
// 50 bespoke sculpted 3D monuments + 16 archetypes, interactive 3D Diorama turntable,
// 197/197 country hero photos + 120 wonder photos, 53 authentic regional music tracks,
// 142 native spoken greetings, Planetary Data Lenses, Compare Two Nations geodesic bridge,
// Global Radio Spin, Daily Challenge, Mystery Country, Border Hop & 6 Voyager Expeditions.

import { createLandmarkModel } from '../globe/landmark-models.js';
import { GlobeEngine, LENS_CONFIGS, haversineKm, compassBearing } from '../globe/globe-engine.js';
import { LabelEngine } from '../globe/label-engine.js';
import { EthnoAudioEngine } from '../audio/ethno-audio.js';
import { LanguageSpeechEngine } from '../audio/speech-engine.js';
import { createAtlasPlaces } from '../ui/atlas-places.js';
import { DossierUI } from '../ui/dossier-ui.js';
import { getSharedLandmarkDiorama } from '../ui/landmark-diorama.js';
import { CompareUI } from '../ui/compare-ui.js';
import { PassportQuestsController } from '../game/passport-quests.js';

import { VoyageCraftFleet } from './craft-models.js';
import { VoyagePhysics, DEFAULT_SPAWN } from './voyage-physics.js';
import { sceneZoomIntent } from './scene-zoom.js';
import { VoyageCamera } from './voyage-camera.js';
import { WorldSensor } from './world-sensor.js';
import {
  GRAND_VOYAGES,
  VoyageLogbookStore,
  VoyageRouteRenderer,
  getGrandVoyageById
} from './grand-voyages.js';
import { VoyageAudio } from './voyage-audio.js';
import { VoyageControls } from './voyage-controls.js';
import { VoyageHUD } from './voyage-hud.js';
import { LivingWorldStage } from '../worlds/living-world-stage.js';
import { getBespokeCountryCount } from '../worlds/country-registry.js';

const SUN_MODE_CYCLE = ['daylight', 'realtime', 'night'];
const LOW_ALT_CRAFTS = new Set(['ship', 'balloon', 'plane']);
const ALL_CRAFTS = new Set(['ship', 'balloon', 'plane', 'satellite']);
const CRAFT_LABELS = {
  ship: 'Sailing Caravel',
  balloon: 'Hot-Air Balloon',
  plane: 'Explorer Seaplane',
  satellite: 'Orbital Satellite'
};
const CRAFT_ICONS = {
  ship: '⛵',
  balloon: '🎈',
  plane: '✈️',
  satellite: '🛰️'
};
const TOUCH_HIT_CONE_PX = 30;
const VIEWPORT_REFLOW_DEBOUNCE_MS = 80;
const RADIO_SPIN_DEG_PER_SEC = 5.4;
const DEG2RAD = Math.PI / 180;
const COAST_PROBE_RADII = [0.22, 0.42, 0.68];
const COAST_PROBE_DIRS = Array.from({ length: 8 }, (_, i) => {
  const a = i * 45 * DEG2RAD;
  return { sinA: Math.sin(a), cosA: Math.cos(a) };
});
const COAST_CLEARANCE_OFFSETS = [
  { dLat: 0.32, dLon: 0 },
  { dLat: -0.32, dLon: 0 },
  { dLat: 0, dLon: 0.32 },
  { dLat: 0, dLon: -0.32 }
];

function wrapLonDeg(lon) {
  let l = (((lon + 180) % 360) + 360) % 360 - 180;
  return l === 180 ? -180 : l;
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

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
      if (candidates.some((c) => String(c).toLowerCase() === target)) return i;
    }
  }
  return 0;
}

/**
 * Full-parity audio bridge around EthnoAudioEngine for DossierUI, MediaTheater,
 * CompareUI, and PassportQuestsController (real 53 recorded tracks, 27 microtonal scales,
 * Guided Motif, quest foley, and live AnalyserNode).
 */
function createEthnoAudioBridge(ethnoAudio) {
  let lastPadKeyAt = 0;
  let lastPadKeyIndex = -1;

  const triggerScalePad = (country, padIndex, instrumentIdOrIdx = 0) => {
    const idx = Math.max(0, Math.min(7, Number(padIndex) || 0));
    const now = performance.now();
    if (idx === lastPadKeyIndex && now - lastPadKeyAt < 35) return;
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
      typeof ethnoAudio.stop === 'function' ? ethnoAudio.stop() : ethnoAudio.stopMelody(),
    stopMelody: () => ethnoAudio.stopMelody(),
    isPlaying: () =>
      typeof ethnoAudio.isPlaying === 'function'
        ? Boolean(ethnoAudio.isPlaying())
        : Boolean(ethnoAudio.getStatus?.().playingMelody),

    playUiSound: (kind = 'select', opts = {}) => ethnoAudio.playUiSound?.(kind, opts) ?? false,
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
      return ethnoAudio.playQuestSuccess?.();
    },
    playQuestHint: () => {
      ethnoAudio.unlock();
      return ethnoAudio.playQuestHint?.();
    },
    playRadioWhisper: (country) => {
      ethnoAudio.unlock();
      return ethnoAudio.playRadioWhisper(country);
    },

    setMuted: (m) => ethnoAudio.setMuted(m),
    isMuted: () => ethnoAudio.isMuted(),
    isLoopEnabled: () =>
      typeof ethnoAudio.isLoopEnabled === 'function' ? Boolean(ethnoAudio.isLoopEnabled()) : true,
    setLoop: (enabled) =>
      typeof ethnoAudio.setLoop === 'function' ? ethnoAudio.setLoop(Boolean(enabled)) : Boolean(enabled),
    getPlaybackProgress: () =>
      typeof ethnoAudio.getPlaybackProgress === 'function' ? ethnoAudio.getPlaybackProgress() : null,
    getTrackInfo: (country, instSpec = null) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country, instSpec)
        : (country?.musicTrack || null),
    getMusicTrack: (country) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country)
        : (country?.musicTrack || null),
    getTrackForCountry: (country) =>
      typeof ethnoAudio.getTrackInfo === 'function'
        ? ethnoAudio.getTrackInfo(country)
        : (country?.musicTrack || null),
    getInstrumentMeta: (id) =>
      typeof ethnoAudio.getInstrumentMeta === 'function' ? ethnoAudio.getInstrumentMeta(id) : null,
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
  navigator.serviceWorker.register('./sw.js').catch(() => {});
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
    sub.textContent = `Unable to launch World Voyage Odyssey: ${err?.message || 'Load error'}`;
  }
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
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
  const source =
    manifest.byIso2 || manifest.countries || manifest.tracks || manifest.greetings || manifest;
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

function ensureDomRoot(id, insertAfterEl = null) {
  let el = document.getElementById(id);
  if (!el && typeof document !== 'undefined' && document.body) {
    el = document.createElement('div');
    el.id = id;
    if (insertAfterEl?.parentNode) {
      insertAfterEl.parentNode.insertBefore(el, insertAfterEl.nextSibling);
    } else {
      document.body.appendChild(el);
    }
  }
  return el;
}

async function bootVoyageOdyssey() {
  const globeContainer = document.getElementById('globe-container');
  const labelCanvas = document.getElementById('label-canvas');
  const hudRoot = document.getElementById('voyage-hud');
  const questBannerRoot = ensureDomRoot('quest-banner-root', hudRoot);
  const drawerRoot = document.getElementById('voyage-drawer-root');
  const dossierRoot = document.getElementById('dossier-root');
  const livingWorldRoot = ensureDomRoot('living-world-root', dossierRoot);
  const compareRoot = ensureDomRoot('compare-root', dossierRoot);
  const modalRoot = ensureDomRoot('modal-root', compareRoot);

  // 1. Load all real Living World Atlas datasets & verified audio/voice manifests in parallel
  const [
    countriesRaw,
    geoData,
    flagsMap,
    musicDataJson,
    musicAssetJson,
    greetingsDataJson,
    greetingsAssetJson
  ] = await Promise.all([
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

  // 2. Unified Runtime State
  let isReady = false;
  let currentSunMode = 'daylight';
  let currentLens = 'satellite';
  let fogOfWar = false;
  let radioSpin = false;
  let lastRadioIso2 = null;
  let muted = false;
  let currentDepth = 'navigator';
  let openPortIso2 = null;
  let selectedPlace = null;
  let visiting = false;
  let places = null;
  let lastVisitedCountry = null;
  let lastSense = null;
  let lastRouteCount = 0;
  let touchClimbDir = 0;
  let touchClimbUntilMs = 0;
  let lastLowAltCraft = 'ship';
  let isOrbitDragging = false;

  // Late-bound module references for clean cross-callbacks
  let globe = null;
  let labelEngine = null;
  let physics = null;
  let craftFleet = null;
  let voyageCamera = null;
  let worldSensor = null;
  let hud = null;
  let controls = null;
  let dossierUI = null;
  let livingWorldStage = null;
  let compareUI = null;
  let passportQuests = null;

  const isSatelliteMode = () => Boolean(physics && physics.getState().craft === 'satellite');

  // Admin-1 detail cache (non-poisoning + offline CacheStorage fallback)
  const admin1Cache = new Map();
  let detailRequestSeq = 0;

  function loadAdmin1ForIso2(iso2) {
    const code = String(iso2 || '').toUpperCase();
    if (!code) return Promise.resolve(null);
    if (admin1Cache.has(code)) {
      const cached = admin1Cache.get(code);
      return typeof cached?.then === 'function' ? cached : Promise.resolve(cached);
    }
    const relUrl = `./data/admin1/${code}.json`;
    const p = fetchJsonOptional(relUrl)
      .then(async (data) => {
        if (data) return data;
        // Fallback to CacheStorage in case of transient offline SW controller handoff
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
        // Never poison the session cache with null on transient failure
        if (admin1Cache.get(code) === p) admin1Cache.delete(code);
        return null;
      })
      .catch(() => {
        if (admin1Cache.get(code) === p) admin1Cache.delete(code);
        return null;
      });
    admin1Cache.set(code, p);
    return p;
  }

  // 3. Initialize Real Audio & Speech Engines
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

  // 4. Initialize 3D GlobeEngine (8K Earth, 60 FPS polar-cap aurora, 50 sculpted 3D monuments,
  //    parchment FoW, Natural Earth borders, Planetary Data Lenses, Comparison Bridge)
  globe = new GlobeEngine(globeContainer, {
    countries: normalizedCountries,
    geoData,
    onHoverCountry: (country) => {
      if (isSatelliteMode()) {
        labelEngine?.setHovered?.(country ? country.iso2 : null);
      } else {
        labelEngine?.setHovered?.(null);
      }
    },
    onDisputedSelect: (disputed) => {
      audioBridge.playUiSound('disputed');
      const name = disputed?.name || 'Western Sahara';
      const hasActiveQuest = Boolean(
        passportQuests?.activeQuest || passportQuests?.getActiveQuestState?.()
      );
      hud?.showStatusWhisper?.(
        hasActiveQuest
          ? `${name} — Disputed territory (select a sovereign nation)`
          : `${name} — UN non-self-governing territory`,
        '🗺️'
      );
    },
    onSelectLandmark: (landmark, country) => {
      const resolvedCountry = country || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
      if (landmark) {
        focusLandmarkOnGlobe(landmark, resolvedCountry, { fly: isSatelliteMode() });
      }
    },
    onReticleCountry: (country) => {
      if (!radioSpin || !isSatelliteMode()) return;
      const countryName = country ? (country.name || country.iso2 || '') : '';
      hud?.setRadioUI?.(true, countryName);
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
  globe.setSunMode(currentSunMode);
  globe.setVoyageCloudStyle(true);

  const worldRefs = globe.getWorldRefs();
  const scene = worldRefs.scene;

  // 5. Initialize 2D Screen-Space LOD LabelEngine (78 physical features + nations + capitals + Admin-1)
  labelEngine = new LabelEngine(labelCanvas, globe, normalizedCountries);

  // 6. Initialize Persistent Captain's Logbook (with automatic non-destructive Atlas v14 migration)
  const logbook = new VoyageLogbookStore();
  const routeRenderer = new VoyageRouteRenderer(globe);

  // Restore saved painted route & Fog-of-War trail if returning Captain
  if (logbook.routeSamples.length > 0) {
    routeRenderer.syncRoute(logbook.routeSamples);
    lastRouteCount = logbook.routeSamples.length;
    globe.revealFogTrailBatch(
      logbook.routeSamples
        .filter((pt) => pt.craft !== 'satellite')
        .map((pt) => ({
          lat: pt.lat,
          lon: pt.lon,
          r: pt.craft === 'ship' ? 6.0 : 8.0
        }))
    );
  }
  const initialExplored = logbook.getAllExploredSet();
  if (initialExplored.size > 0) {
    globe.updateVisitedSet(initialExplored);
  }

  // Determine initial spawn (saved position or sunlit Atlantic / Strait of Gibraltar)
  const savedPos = logbook.lastPosition;
  const initialSpawn =
    savedPos && Number.isFinite(savedPos.lat) && Number.isFinite(savedPos.lon)
      ? {
          lat: savedPos.lat,
          lon: savedPos.lon,
          headingDeg: Number.isFinite(savedPos.headingDeg)
            ? savedPos.headingDeg
            : DEFAULT_SPAWN.headingDeg,
          craft: ALL_CRAFTS.has(savedPos.craft) ? savedPos.craft : DEFAULT_SPAWN.craft
        }
      : { ...DEFAULT_SPAWN };

  if (LOW_ALT_CRAFTS.has(initialSpawn.craft)) {
    lastLowAltCraft = initialSpawn.craft;
  }

  // Reveal initial starting corridor on Fog-of-War canvas so toggling Fog immediately looks heroic!
  globe.revealFogTrailPoint(initialSpawn.lat, initialSpawn.lon, 7.2);

  // 7. Initialize Voyage Audio, Physics, 3D Craft Fleet, Camera & Spatial World Sensor
  const voyageAudio = new VoyageAudio(ethnoAudio);

  physics = new VoyagePhysics(globe, {
    lat: initialSpawn.lat,
    lon: initialSpawn.lon,
    headingDeg: initialSpawn.headingDeg,
    craft: initialSpawn.craft,
    onCoastGlide: () => {
      hud?.showStatusWhisper?.('Gliding to nearest coast to launch vessel…', '⛵');
    },
    onAutopilotArrive: (target) => {
      voyageAudio.playSightingChime();
      if (target?.label) {
        hud?.showStatusWhisper?.(`Arrived near ${target.label}`, '🧭');
      }
    }
  });

  function persistVoyageState() {
    const st = physics.getState();
    if (!st || !Number.isFinite(st.lat) || !Number.isFinite(st.lon)) return;
    logbook.lastPosition = {
      lat: Number(st.lat.toFixed(4)),
      lon: Number(st.lon.toFixed(4)),
      headingDeg: Number.isFinite(st.headingDeg) ? Math.round(st.headingDeg) : 0,
      craft: st.craft || 'ship'
    };
    logbook.save();
  }

  craftFleet = new VoyageCraftFleet(scene);
  voyageCamera = new VoyageCamera(globe, {
    mode: initialSpawn.craft === 'satellite' ? 'orbit' : 'follow',
    onZoomOutToSatellite: () => {
      if (!isSatelliteMode()) {
        selectCraft('satellite');
      }
    }
  });

  worldSensor = new WorldSensor(globe, normalizedCountries, scene, {
    onSighting: (sighting) => {
      if (!sighting) return;
      // Suppress low-altitude sightings while in Orbital Satellite, reading Journal, Compare, or Welcome card
      if (
        isSatelliteMode() ||
        dossierUI?.isOpen?.() ||
        compareUI?.isOpen?.() ||
        hud?.isWelcomeVisible?.()
      ) {
        return;
      }
      const st = physics.getState();
      if (
        String(sighting.kind || sighting.type || '').toLowerCase() === 'landmark' &&
        Number.isFinite(sighting.lat) &&
        Number.isFinite(sighting.lon) &&
        st &&
        Number.isFinite(st.lat) &&
        Number.isFinite(st.lon)
      ) {
        const distKm = haversineKm(st.lat, st.lon, sighting.lat, sighting.lon);
        const brg = compassBearing(st.lat, st.lon, sighting.lat, sighting.lon);
        const headingDeg = Number.isFinite(st.headingDeg) ? st.headingDeg : 0;
        const diff = (((brg.degrees - headingDeg) % 360) + 540) % 360 - 180;
        const relAngle = Math.abs(diff);
        if (relAngle > 105 || distKm > 620) return;
      }
      logbook.recordSighting(sighting);
      hud?.showSighting?.(sighting);
      hud?.updateActiveSighting?.(st);
      voyageAudio.playSightingChime();
    },
    onCountryZoneChange: (country) => {
      if (!country) return;
      if (
        isSatelliteMode() ||
        dossierUI?.isOpen?.() ||
        compareUI?.isOpen?.() ||
        hud?.isWelcomeVisible?.()
      ) {
        return;
      }
      voyageAudio.notifyCountryZone(country);
    }
  });

  // Sync any restored active Grand Voyage preview onto the 3D globe
  function syncActiveVoyageVisuals() {
    const st = physics.getState();
    const av = logbook.getActiveVoyageState(st.lat, st.lon);
    if (av && av.voyage) {
      routeRenderer.syncActiveVoyage(av.voyage, av.activeStopIndex);
    } else {
      routeRenderer.syncActiveVoyage(null, 0);
    }
    return av;
  }
  syncActiveVoyageVisuals();

  // =========================================================================
  // 8. Unified Layout, Diorama Night Sync, Satellite Framing & Quest Sync
  // =========================================================================

  function getViewportSize() {
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    const width = Math.max(1, Math.round(vv?.width || window.innerWidth || 1280));
    const height = Math.max(1, Math.round(vv?.height || window.innerHeight || 800));
    return { width, height };
  }

  function getActiveSidePanel() {
    if (compareUI?.isOpen?.()) return compareUI;
    if (dossierUI?.isOpen?.()) return dossierUI;
    return null;
  }

  function syncPortViewportLayout() {
    const activePanel = getActiveSidePanel();
    const isOpen = Boolean(activePanel);
    const { width, height } = getViewportSize();

    voyageCamera.setDossierOpen(isOpen, width, height);

    if (isOpen && typeof activePanel.getLayoutOffsets === 'function') {
      const { dxPx = 0, dyPx = 0 } = activePanel.getLayoutOffsets() || {};
      globe.setViewportOffset?.(dxPx, dyPx);
    } else if (!isOpen) {
      globe.setViewportOffset?.(0, 0);
    }

    if (isOpen && typeof activePanel.getSafeViewportRect === 'function') {
      const safeRect = activePanel.getSafeViewportRect();
      labelEngine?.setSafeRect?.(safeRect);
      labelEngine?.setSafeViewportRect?.(safeRect);
    } else {
      labelEngine?.setSafeRect?.(null);
      labelEngine?.setSafeViewportRect?.(null);
    }
  }

  function syncQuestActiveBodyClass() {
    if (typeof document === 'undefined' || !document.body) return;
    const hasBannerEl = Boolean(
      questBannerRoot?.querySelector?.('.quest-banner, .expedition-banner, .pq-banner') ||
      (questBannerRoot && questBannerRoot.children.length > 0 && questBannerRoot.textContent.trim().length > 0)
    );
    const hasActiveQuest = Boolean(
      passportQuests?.activeQuest ||
      passportQuests?.activeExpedition ||
      passportQuests?.isTourActive?.() ||
      hasBannerEl
    );
    document.body.classList.toggle('quest-active', hasActiveQuest);
    return hasActiveQuest;
  }

  let holdOrbitUntil = 0;
  function syncOrbitalDriftPaused() {
    if (!isSatelliteMode()) {
      physics.setOrbitalDriftPaused?.(false);
      return;
    }
    // Once the user is reading a region, don't let idle satellite
    // drift carry the intended destination away between zoom steps.
    const shouldPause = Boolean(
      voyageCamera.getOrbitDistance() < 18 || performance.now() < holdOrbitUntil ||
      isOrbitDragging ||
      dossierUI?.isOpen?.() ||
      compareUI?.isOpen?.() ||
      hud?.isDrawerOpen?.() ||
      passportQuests?.isModalOpen?.() ||
      passportQuests?.activeQuest ||
      passportQuests?.activeExpedition ||
      voyageCamera?.isFlying?.()
    );
    physics.setOrbitalDriftPaused?.(shouldPause && !radioSpin);
  }

  function syncSatelliteCraftVisibility(craftId = null) {
    if (!craftFleet) return;
    const activeCraft = craftId || physics?.getState?.()?.craft;
    // Hide 3D Orbital Satellite spacecraft + scan cone/ring/trail whenever scanning a country or
    // inspecting a 3D monument in Satellite mode so solar panels NEVER cover Eiffel Tower, Giza, or Italy!
    // Low-altitude crafts (Caravel / Balloon / Seaplane) are NEVER affected.
    const hideSatellite =
      activeCraft === 'satellite' &&
      Boolean(
        visiting || places?.active || openPortIso2 ||
          globe?.selectedLandmark ||
          dossierUI?.isOpen?.() ||
          compareUI?.isOpen?.()
      );
    const craftGroup = craftFleet.getCraftGroup?.();
    if (craftGroup) {
      craftGroup.visible = !hideSatellite;
    }
    if (hideSatellite) {
      if (craftFleet._satGroup) craftFleet._satGroup.visible = false;
      if (craftFleet._satScanSurfaceGroup) craftFleet._satScanSurfaceGroup.visible = false;
      if (craftFleet._orbMesh) craftFleet._orbMesh.visible = false;
    } else if (activeCraft === 'satellite') {
      if (craftFleet._satGroup) craftFleet._satGroup.visible = true;
    }
  }

  function syncControlsPausedState() {
    const modalOrDrawer = Boolean(visiting || hud?.isDrawerOpen?.() || passportQuests?.isModalOpen?.());
    // In Satellite mode, keep canvas controls active while Dossier or Compare is open so users can
    // spin Earth, tap sculpted 3D monuments, or tap Country B directly on the 3D globe!
    const lowAltPanelOpen =
      !isSatelliteMode() && Boolean(dossierUI?.isOpen?.() || compareUI?.isOpen?.());
    controls?.setPaused?.(modalOrDrawer || lowAltPanelOpen);
    voyageAudio.setDucked(
      modalOrDrawer || Boolean(dossierUI?.isOpen?.() || compareUI?.isOpen?.())
    );
    syncOrbitalDriftPaused();
    syncSatelliteCraftVisibility();
  }

  function computeDioramaNightMode(mode = currentSunMode, country = null) {
    if (mode === 'night') return true;
    if (mode === 'realtime') {
      const target = country || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
      const lon = Number(target?.lon ?? target?.lng ?? physics?.getState?.()?.lon ?? 0);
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

  function computeSmartOrbitalDist(iso2, country) {
    const code = String(iso2 || country?.iso2 || '').trim().toUpperCase();
    if (country?.isMicrostate || (country?.area && country.area < 4500)) {
      return 11.65;
    }

    // Compute viewport-aspect-independent orbital target distance directly from country span
    // so VoyageCamera's pre-portrait `tiltDist` stays identical on Desktop & iPad Portrait
    // (VoyageCamera applies single-stage portrait breathing to `effDist` without weakening tilt).
    const geoRec = (worldRefs?.geoByIso || globe?.geoByIso)?.get?.(code) || null;
    let effSpan = null;
    if (geoRec?.mainSpanDeg != null && Number.isFinite(geoRec.mainSpanDeg)) {
      effSpan = geoRec.mainSpanDeg;
    } else if (geoRec?.primaryPoly) {
      const p = geoRec.primaryPoly;
      const cosLat = Math.max(0.28, Math.cos(p.centerLat * DEG2RAD));
      effSpan = Math.max(p.latSpan, Math.min(72, p.lonSpan * cosLat));
    }

    if (effSpan !== null) {
      return clamp(11.55 + effSpan * 0.34, 11.65, 19.2);
    }

    const area = Number(country?.area) || 100000;
    return clamp(11.55 + Math.log10(Math.max(100, area)) * 1.15, 11.65, 19.2);
  }

  function getSafeSatelliteViewCenter() {
    if (typeof voyageCamera?.getViewCenterLatLon === 'function') {
      const center = voyageCamera.getViewCenterLatLon(physics.getState());
      if (center && Number.isFinite(center.lat) && Number.isFinite(center.lon)) {
        return center;
      }
    }
    const st = physics.getState();
    return {
      lat: Number.isFinite(globe?.camLat) ? globe.camLat : (st?.lat ?? 0),
      lon: Number.isFinite(globe?.camLon) ? globe.camLon : (st?.lon ?? 0)
    };
  }

  function flySatelliteTo(lat, lon, targetDist = null) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    if (typeof voyageCamera?.flyToLatLon === 'function') {
      voyageCamera.flyToLatLon(lat, lon, targetDist);
    } else {
      physics.teleportTo(lat, lon, { craft: 'satellite', ensureWater: false });
      voyageCamera.resetOrbitOffset?.();
      if (Number.isFinite(targetDist)) {
        voyageCamera.setOrbitDistance?.(targetDist);
      }
    }
  }

  function getCachedAdmin1(iso2) {
    const code = String(iso2 || '').trim().toUpperCase();
    if (!code) return null;
    const cached = admin1Cache.get(code);
    return cached && typeof cached.then !== 'function' ? cached : null;
  }

  function snapBackdropGlobeToCountry(country) {
    if (!country) return;
    const code = String(country.iso2 || '').trim().toUpperCase();
    if (
      isSatelliteMode() &&
      livingWorldStage?.isOpen?.() &&
      livingWorldStage.getMode?.() !== 'globe' &&
      Number.isFinite(country.lat) &&
      Number.isFinite(country.lon)
    ) {
      const curHdg = physics.getState().headingDeg;
      const targetDist = computeSmartOrbitalDist(code, country);
      physics.teleportTo(country.lat, country.lon, { headingDeg: curHdg, craft: 'satellite' });
      craftFleet.resetTrails();
      voyageCamera.resetOrbitOffset?.();
      voyageCamera.setOrbitDistance?.(targetDist);
      voyageCamera.update(physics.getState(), 0.016, { immediate: true });
    }
    globe.requestBackgroundRefresh?.(2);
  }

  function queueOrbitalPins(country) {
    const code = country.iso2;
    const reqId = ++detailRequestSeq;
    // Paint the journal before building the full set of 3D pins. Keep the
    // user's latest selection if they change it while the pins are queued.
    const landmarks = country.landmarks || [];
    const models = new Map();
    let index = 0;
    // Build off-scene in short batches. No GPU resources are allocated
    // until the full set is mounted and its screen positions are resolved.
    let skipped = 0;
    const schedule = () => {
      if (window.requestIdleCallback) window.requestIdleCallback(prepare, { timeout: 80 });
      else requestAnimationFrame(() => prepare());
    };
    const prepare = deadline => {
      if (reqId !== detailRequestSeq || openPortIso2 !== code) return;
      if (index < landmarks.length) {
        // A single uncached monument can take most of a frame to bake.
        // Keep that work outside the frame that lays out the drawer.
        if (deadline && !deadline.didTimeout && deadline.timeRemaining() < 8 && skipped++ < 2) {
          requestAnimationFrame(schedule);
          return;
        }
        skipped = 0;
        const site = landmarks[index++];
        if (site && Number.isFinite(+site.lat) && Number.isFinite(+site.lon)) {
          models.set(site, createLandmarkModel(site, country, { detail: 'globe' }));
        }
        requestAnimationFrame(schedule);
        return;
      }
      applyCountryDetailAsync(country, models);
      const pin = selectedPlace?.iso2 === code && country.landmarks?.[selectedPlace.index];
      if (pin) {
        globe.focusLandmark(pin, { fly: false, notify: false });
        labelEngine.setSelectedLandmark(pin);
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(schedule));
  }

  function applyCountryDetailAsync(country, models) {
    if (!country) return;
    const code = country.iso2;
    const reqId = ++detailRequestSeq;
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];
    const immediateAdmin1 = getCachedAdmin1(code);

    globe.setCountryDetail(code, { admin1: immediateAdmin1, landmarks, models });
    labelEngine.setCountryDetail(code, { admin1: immediateAdmin1, landmarks });
    if (immediateAdmin1) {
      dossierUI?.setAdmin1Data?.(code, immediateAdmin1);
      livingWorldStage?.setAdmin1Data?.(code, immediateAdmin1);
    } else {
      loadAdmin1ForIso2(code).then((admin1) => {
        if (reqId !== detailRequestSeq || openPortIso2 !== code) return;
        globe.setCountryDetail(code, { admin1, landmarks });
        labelEngine.setCountryDetail(code, {
          admin1,
          landmarks,
          selectedLandmark: globe?.selectedLandmark || undefined
        });
        dossierUI?.setAdmin1Data?.(code, admin1);
        livingWorldStage?.setAdmin1Data?.(code, admin1);
      });
    }
  }

  // All visits borrow the current voyage. A search result can be explored
  // without steering the vessel, opening a port or awarding a field stamp.
  function visitLandmark(countryOrIso, index, view, fromZoom = false) {
    const country = typeof countryOrIso === 'string' ? countryByIso2.get(countryOrIso) : countryOrIso;
    if (visiting || !country?.landmarks?.[index]) return false;
    const source = livingWorldStage?.isOpen() ? livingWorldStage.getMode() : 'globe';
    livingWorldStage?.suspendForVisit(true);
    const journal = dossierUI.isOpen() ? countryByIso2.get(openPortIso2) : null;
    const previous = selectedPlace;
    visiting = true;
    places?.update(false);
    // The flight borrows the voyage scene while the helm's frame loop is
    // paused. A nearby beacon would otherwise grow to fill the destination.
    // Normal visibility resumes on the first voyage frame after return.
    worldSensor.setBeaconsVisible(false);
    syncControlsPausedState();
    syncDioramaNightMode(country);
    const finish = () => {
      visiting = false;
      if (fromZoom) zoomReturnedAt = performance.now();
      livingWorldStage?.suspendForVisit(false);
      if (source !== 'globe' || selectedPlace?.iso2 !== journal?.iso2) selectedPlace = previous;
      if (journal && selectedPlace?.iso2 === journal.iso2 && dossierUI.isOpen()) {
        focusLandmarkOnGlobe(selectedPlace.index, journal);
      }
      syncDioramaNightMode(journal);
      syncControlsPausedState();
    };
    const handle = dossierUI.openExplorer(country, index, {
      view, fromZoom,
      backLabel: source === 'story' ? 'Story map' : source === '3d' ? 'Miniature' :
        journal ? 'Journal' : isSatelliteMode() ? 'Earth' : 'Voyage',
      openSearch: options => hud.openSearch('', logbook.getSummary(), options),
      onSelect: (site, i) => { selectedPlace = { iso2: site.iso2, index: i }; },
      onLight: night => setSunMode(night ? 'night' : 'daylight'),
      onExit: finish
    });
    if (!handle && visiting) finish();
    return !!handle;
  }

  function selectAtlasPlace(country, index) {
    if (!country?.landmarks?.[index]) return;
    // Start the one flight to the pin before the journal synchronises
    // the craft. Otherwise the camera can briefly snap to the capital.
    if (!isSatelliteMode()) selectCraft('satellite', { silent: true });
    flyToLandmark(country.landmarks[index], country);
    if (openPortIso2 !== country.iso2) inspectCountryFromSatellite(country.iso2, { fly: false });
    if (livingWorldStage?.getMode() !== 'globe') livingWorldStage?.setMode('globe');
    focusLandmarkOnGlobe(index, country);
  }

  const descend = sceneZoomIntent();
  let lastZoomHint = -Infinity, zoomReturnedAt = -Infinity;
  function zoomAtlas(ratio, clientX, clientY) {
    if (visiting || !Number.isFinite(ratio) || ratio <= 0) return;
    const satellite = isSatelliteMode();
    const onGlobe = !livingWorldStage?.isOpen() || livingWorldStage.getMode() === 'globe';
    if (satellite && !onGlobe) return;
    if (satellite) holdOrbitUntil = performance.now() + 1300;
    const distance = voyageCamera.getOrbitDistance();
    if (ratio > 1 && satellite && openPortIso2 && distance >= 20) closePortJournal();

    voyageCamera.applyZoomFactor(ratio, clientX, clientY);
    hud?.setCameraModeUI?.(voyageCamera.getMode());

    // Only a deliberate zoom through the inner orbit starts a flight.
    // Camera animation, panning, and an automatic country scan cannot.
    const overflow = Math.log(voyageCamera.getMinOrbitDistance() / (distance * ratio));
    const now = performance.now();
    if (!satellite || ratio >= 1 || overflow <= 0 || places?.browsingList ||
        compareUI?.isOpen() || hud.isWelcomeVisible() || hud.isDrawerOpen() ||
        passportQuests?.isModalOpen()) {
      descend(null);
      return;
    }
    const hasPoint = Number.isFinite(clientX) && Number.isFinite(clientY);
    // Ignore trackpad rebound as the canvas returns to the voyage.
    if (hasPoint && now - zoomReturnedAt < 280) return;
    const label = hasPoint && openPortIso2 && !places.active
      ? labelEngine?.pickLandmarkLabelAtScreen?.(clientX, clientY) : null;
    const focus = label?.landmark ?? label ??
      (hasPoint ? globe.raycastLatLon(clientX, clientY) : getSafeSatelliteViewCenter());
    const site = places.nearest(focus, selectedPlace);
    if (descend(site, overflow, now)) {
      visitLandmark(site.country, site.index, undefined, true);
    } else if (!site && focus && !openPortIso2 && now - lastZoomHint > 6500) {
      lastZoomHint = now;
      hud.showStatusWhisper(places.active ? 'Zoom in on a place to explore it' : 'Turn on Places to find a scene nearby', '⌖');
    }
  }

  function focusLandmarkOnGlobe(landmarkOrIdx, countryOverride = null, { fly = false } = {}) {
    const country = countryOverride || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
    const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];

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
    }
    if (!landmark) return null;

    selectedPlace = idx >= 0 && country ? { iso2: country.iso2, index: idx } : null;
    dossierUI?.setActiveLandmark?.(Number.isFinite(idx) ? idx : -1);
    labelEngine?.setSelectedLandmark?.(landmark);
    globe?.focusLandmark?.(landmark, { fly: false, notify: false });
    syncSatelliteCraftVisibility();
    if (fly && isSatelliteMode()) flyToLandmark(landmark, country);
    return landmark;
  }

  function flyToLandmark(landmark, country) {
    const lat = Number(landmark.lat);
    const lon = Number(landmark.lon ?? landmark.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    const distance = country ? computeSmartOrbitalDist(country.iso2, country) : 12.6;
    flySatelliteTo(lat, lon, clamp(distance, 11.65, 12.6));
  }

  // =========================================================================
  // 9. Port Arrival / Orbital Scan / Honest Preview Country Journal
  // =========================================================================

  function openPortJournal(
    country,
    {
      placeLabel = '',
      silent = false,
      previewOnly = false,
      reviewLogbook = false,
      orbitalScan = false
    } = {}
  ) {
    if (!country || !country.iso2) return null;
    const code = String(country.iso2).toUpperCase();
    const fullCountry = countryByIso2.get(code) || country;
    const craftState = physics.getState();

    voyageAudio.unlock();
    ethnoAudio.unlock();
    // Stop any previous country's regional radio whisper, melody, or speech immediately
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    if (radioSpin) {
      setRadioSpin(false);
    }
    hud?.clearSighting?.();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (compareUI?.isOpen?.()) compareUI.close();

    selectedPlace = null;
    // Gently anchor craft and duck engine ambience so voices & real music shine crystal-clear
    physics.setAnchored(true);
    syncControlsPausedState();
    syncDioramaNightMode(fullCountry);

    // Mode A: Satellite Orbital Scan — records orbitalScans ONLY, NEVER falsely grants a physical Field Stamp!
    if (orbitalScan) {
      const scanRes = logbook.recordOrbitalScan(fullCountry);
      const isFieldStamped = logbook.visitedIso2.has(code);
      globe.updateVisitedSet(logbook.getAllExploredSet());

      if (scanRes.isNewScan) {
        globe.triggerDiscoveryRipple(fullCountry.lat, fullCountry.lon);
      }
      // Sync 3D Satellite probe onto the scanned nation (preserving smooth fly-in if already flying!)
      if (
        isSatelliteMode() &&
        !voyageCamera.isFlying?.() &&
        Number.isFinite(fullCountry.lat) &&
        Number.isFinite(fullCountry.lon)
      ) {
        const curHdg = physics.getState().headingDeg;
        physics.teleportTo(fullCountry.lat, fullCountry.lon, { headingDeg: curHdg, craft: 'satellite' });
        craftFleet.resetTrails();
        voyageCamera.resetOrbitOffset?.();
      }

      openPortIso2 = code;
      globe.selectCountry(code, { fly: false, prevIso2: null });
      labelEngine.setSelected(code);

      dossierUI.open(fullCountry, {
        depthTier: currentDepth,
        prevCountry: null,
        distanceKm: null,
        isVisited: isFieldStamped,
        isOrbitalScan: true,
        canDescend: true,
        admin1Data: getCachedAdmin1(code)
      });
      selectedPlace = dossierUI.getPlaceSelection();
      livingWorldStage?.open?.(fullCountry, { mode: 'globe' });
      queueOrbitalPins(fullCountry);
      snapBackdropGlobeToCountry(fullCountry);

      const summary = logbook.getSummary();
      // The orbital journal uses the craft dock. Only a launch needs
      // to probe the coastline for a navigable anchorage.
      hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length, summary.orbitalScanCount);
      hud?.setDossierOpenUI?.(true, {
        mode: 'orbital',
        iso2: code,
        country: fullCountry,
        countryName: fullCountry.name,
        craft: 'satellite',
        craftLabel: CRAFT_LABELS.satellite,
        craftIcon: CRAFT_ICONS.satellite,
        isNewStamp: false,
        isNewScan: scanRes.isNewScan,
        isFieldStamped,
        orbitalScanCount: summary.orbitalScanCount,
        totalKm: Math.round(summary.totalKm)
      });

      syncControlsPausedState();
      // Measure after the card and its selected chip have both been
      // written. A synchronous viewport read here forces a second layout.
      requestAnimationFrame(() => {
        if (openPortIso2 !== code || !dossierUI.isOpen()) return;
        syncPortViewportLayout();
        // Audio is unlocked in the gesture handler. Synthesize the first
        // plucked string after paint, away from the drawer's initial layout.
        if (!silent) setTimeout(() => {
          if (openPortIso2 === code && dossierUI.isOpen() && !visiting) {
            ethnoAudio.playSelectionChime(fullCountry);
          }
        }, 0);
      });
      return fullCountry;
    }

    // Mode B: Honest read-only Atlas Preview for unvisited nations opened remotely from the Gazetteer:
    // NEVER stamp, record a visit, advance Grand Voyages, ripple, or play stamp chimes!
    if (previewOnly) {
      openPortIso2 = code;
      globe.selectCountry(code, { fly: false, prevIso2: null });
      labelEngine.setSelected(code);

      dossierUI.open(fullCountry, {
        depthTier: currentDepth,
        prevCountry: null,
        distanceKm: null,
        isVisited: false,
        canDescend: true,
        admin1Data: getCachedAdmin1(code)
      });
      selectedPlace = dossierUI.getPlaceSelection();
      livingWorldStage?.open?.(fullCountry, { mode: 'globe' });
      applyCountryDetailAsync(fullCountry);
      snapBackdropGlobeToCountry(fullCountry);

      const summary = logbook.getSummary();
      const descendCraft =
        craftState.craft === 'plane'
          ? 'plane'
          : craftState.craft === 'balloon'
            ? 'balloon'
            : findOwnCoastWaterForCountry(code, fullCountry)
              ? 'ship'
              : 'balloon';
      hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length, summary.orbitalScanCount);
      hud?.setDossierOpenUI?.(true, {
        mode: 'preview',
        iso2: code,
        country: fullCountry,
        countryName: fullCountry.name,
        craft: craftState.craft,
        craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
        craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
        descendCraft,
        isNewStamp: false,
        totalKm: Math.round(summary.totalKm)
      });

      syncControlsPausedState();
      syncPortViewportLayout();
      return fullCountry;
    }

    // Mode C: Clean Logbook re-read for an already-stamped country while physically elsewhere:
    // Do NOT append a duplicate visit, overwrite lastVisitedCountry, or advance Grand Voyages!
    if (reviewLogbook) {
      openPortIso2 = code;
      globe.selectCountry(code, { fly: false, prevIso2: null });
      labelEngine.setSelected(code);

      dossierUI.open(fullCountry, {
        depthTier: currentDepth,
        prevCountry: null,
        distanceKm: null,
        isVisited: true,
        canDescend: isSatelliteMode(),
        admin1Data: getCachedAdmin1(code)
      });
      selectedPlace = dossierUI.getPlaceSelection();
      livingWorldStage?.open?.(fullCountry, { mode: 'globe' });
      applyCountryDetailAsync(fullCountry);
      snapBackdropGlobeToCountry(fullCountry);

      const summary = logbook.getSummary();
      hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length, summary.orbitalScanCount);
      hud?.setDossierOpenUI?.(true, {
        mode: 'logbook',
        country: fullCountry,
        countryName: fullCountry.name,
        craft: craftState.craft,
        craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
        craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
        isNewStamp: false,
        stampNumber: summary.visitedCount,
        totalKm: Math.round(summary.totalKm)
      });

      syncControlsPausedState();
      syncPortViewportLayout();
      return fullCountry;
    }

    // Mode D: Physical Craft Port Arrival / Touch-Down (earns genuine Field Stamp!)
    const prevCountry = lastVisitedCountry && lastVisitedCountry.iso2 !== code ? lastVisitedCountry : null;
    const prevLat = prevCountry
      ? (Number.isFinite(prevCountry.capitalLat) ? prevCountry.capitalLat : prevCountry.lat)
      : null;
    const prevLon = prevCountry
      ? (Number.isFinite(prevCountry.capitalLon) ? prevCountry.capitalLon : prevCountry.lon)
      : null;
    const curLat = Number.isFinite(fullCountry.capitalLat) ? fullCountry.capitalLat : fullCountry.lat;
    const curLon = Number.isFinite(fullCountry.capitalLon) ? fullCountry.capitalLon : fullCountry.lon;
    const distFromPrev = prevCountry
      ? Math.round(haversineKm(prevLat, prevLon, curLat, curLon))
      : null;

    const visitRes = logbook.recordPortVisit(
      fullCountry,
      craftState.craft,
      placeLabel || fullCountry.capital || fullCountry.name
    );
    const isNewStamp = Boolean(visitRes?.isNew || visitRes?.isNewNation);

    if (isNewStamp) {
      globe.updateVisitedSet(logbook.getAllExploredSet());
      globe.triggerDiscoveryRipple(fullCountry.lat, fullCountry.lon);
      if (!silent) voyageAudio.playStampChime();
    } else if (!silent) {
      voyageAudio.playAnchorDrop();
    }

    // Check if arriving here advances an active Grand Voyage!
    const advRes = logbook.advanceVoyageIfReached(craftState.lat, craftState.lon, code);
    if (advRes?.completedVoyage) {
      syncActiveVoyageVisuals();
      hud?.showStatusWhisper?.(`Grand Voyage Complete: ${advRes.completedVoyage.title}!`, '🏆');
    } else if (advRes?.advanced) {
      syncActiveVoyageVisuals();
      const doneName = advRes.completedStop?.placeLabel || advRes.completedStop?.name || fullCountry.name;
      const nextName = advRes.nextStop?.placeLabel || advRes.nextStop?.name || 'Next Horizon';
      hud?.showStatusWhisper?.(`Reached ${doneName}! Next: ${nextName}`, '🧭');
    }

    persistVoyageState();

    openPortIso2 = code;
    lastVisitedCountry = fullCountry;

    // Highlight country + Admin-1 + sculpted 3D monuments on globe (without hijacking follow camera!)
    globe.selectCountry(code, { fly: false, prevIso2: null });
    labelEngine.setSelected(code);

    dossierUI.open(fullCountry, {
      depthTier: currentDepth,
      prevCountry,
      distanceKm: distFromPrev,
      isVisited: true,
      travelIcon: CRAFT_ICONS[craftState.craft] || '⛵',
      admin1Data: getCachedAdmin1(code)
    });
    selectedPlace = dossierUI.getPlaceSelection();
    livingWorldStage?.open?.(fullCountry, { mode: 'globe' });
    applyCountryDetailAsync(fullCountry);
    snapBackdropGlobeToCountry(fullCountry);

    const summary = logbook.getSummary();
    hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length, summary.orbitalScanCount);
    hud?.setDossierOpenUI?.(true, {
      mode: 'arrival',
      country: fullCountry,
      countryName: fullCountry.name,
      craft: craftState.craft,
      craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
      craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
      isNewStamp,
      stampNumber: summary.visitedCount,
      totalKm: Math.round(summary.totalKm)
    });

    syncControlsPausedState();
    syncPortViewportLayout();
    return fullCountry;
  }

  function handlePortClosed() {
    openPortIso2 = null;
    selectedPlace = null;
    livingWorldStage?.close?.();
    globe.setBackgroundThrottle?.(false);
    try {
      const diorama = getSharedLandmarkDiorama();
      diorama?.pause?.();
      diorama?.unmount?.();
    } catch {}
    if (!compareUI?.isOpen?.()) {
      globe.clearSelection();
      labelEngine.setSelected(null);
    }
    globe.clearCountryDetail();
    labelEngine.clearCountryDetail?.();
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    physics.setAnchored(false);
    hud?.setDossierOpenUI?.(false, null);
    syncControlsPausedState();
    syncPortViewportLayout();
  }

  function closePortJournal() {
    if (dossierUI?.isOpen?.()) {
      dossierUI.close();
    }
    if (openPortIso2 || document.body.classList.contains('voyage-dossier-open')) {
      handlePortClosed();
    }
  }

  function frameCountryJournal(country) {
    const distance = computeSmartOrbitalDist(country.iso2, country);
    const { width, height } = getViewportSize();
    // A continental country spans several phone screens. Open on the
    // same landmark as the card, keeping enough context for nearby sites.
    const first = country.landmarks?.[0];
    if (width <= 600 && height > width && distance >= 16 && first) {
      flySatelliteTo(first.lat, first.lon, 14.6);
    } else {
      flySatelliteTo(country.lat, country.lon, distance);
    }
  }

  function inspectCountryFromSatellite(iso2, { fly = true, silent = false } = {}) {
    const code = String(iso2 || '').trim().toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return null;

    if (!isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }
    if (fly) frameCountryJournal(country);
    return openPortJournal(country, { orbitalScan: true, silent });
  }

  function dockAndExplore(overrideCountryOrIso2 = null) {
    voyageAudio.unlock();
    ethnoAudio.unlock();

    const resolvedOverride =
      typeof overrideCountryOrIso2 === 'string'
        ? countryByIso2.get(overrideCountryOrIso2.trim().toUpperCase()) || null
        : overrideCountryOrIso2 && typeof overrideCountryOrIso2 === 'object'
          ? overrideCountryOrIso2
          : null;

    if (dossierUI?.isOpen?.() && !resolvedOverride) {
      closePortJournal();
      return null;
    }

    // In Satellite vantage, pressing Enter inspects the nation under the center reticle
    if (isSatelliteMode() && !resolvedOverride) {
      const center = getSafeSatelliteViewCenter();
      const iso = globe.pickCountryAtLatLon(center.lat, center.lon);
      if (iso && countryByIso2.has(iso)) {
        return inspectCountryFromSatellite(iso, { fly: true });
      }
      hud?.showStatusWhisper?.('Tap any nation on Earth to scan its Country Journal', '🛰️');
      return null;
    }

    const candidate =
      resolvedOverride ||
      lastSense?.dockableCountry ||
      lastSense?.nearbyPort?.country ||
      lastSense?.currentCountry ||
      null;

    if (!candidate) {
      hud?.showStatusWhisper?.(
        'Open ocean — steer toward any coastline or switch to ✈️ Seaplane / 🛰️ Satellite',
        '🌊'
      );
      return null;
    }

    const placeLabel =
      lastSense?.nearbyPort?.nearestLandmark?.name ||
      lastSense?.nearbyLandmark?.name ||
      candidate.capital ||
      candidate.name;

    return openPortJournal(candidate, { placeLabel });
  }

  // =========================================================================
  // 10. 4-Vantage Craft Switcher (ship | balloon | plane | satellite) & Descent
  // =========================================================================

  function setLens(lensId, { silent = false } = {}) {
    const raw = String(lensId || 'satellite').toLowerCase();
    const validId = LENS_CONFIGS[raw] ? raw : 'satellite';
    const changed = currentLens !== validId;
    currentLens = validId;

    // Planetary Data Lenses live in Satellite vantage — smoothly ascend if picked from low altitude
    if (validId !== 'satellite' && !isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }

    globe.setLens(validId);
    hud?.setLensUI?.(validId, LENS_CONFIGS[validId]);
    if (changed && !silent) {
      audioBridge.playLensSwitch?.();
    }
    return currentLens;
  }

  function setRadioSpin(enabled) {
    const next = Boolean(enabled);
    if (next && !isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }
    radioSpin = next;
    lastRadioIso2 = null;
    if (radioSpin) {
      ethnoAudio.unlock();
      voyageAudio.unlock();
      hud?.dismissWelcome?.();
      if (hud?.isDrawerOpen?.()) hud.closeDrawer();
      if (compareUI?.isOpen?.()) compareUI.close();
      if (dossierUI?.isOpen?.()) closePortJournal();
      if (passportQuests?.isModalOpen?.()) passportQuests.closeModal();
    } else {
      ethnoAudio.stopMelody();
    }
    globe.setRadioSpinEnabled(radioSpin);
    hud?.setRadioUI?.(radioSpin, '');
    syncOrbitalDriftPaused();
    return radioSpin;
  }

  // The same craft controls serve the map and the open country journal.
  // The camera may be over a landmark or offshore, so route using the
  // inspected country rather than inferring it from the centre pixel.
  function chooseCraft(id) {
    if (isSatelliteMode() && openPortIso2 && dossierUI?.isOpen?.()) {
      if (id === 'satellite') return closePortJournal();
      return descendToCountry(openPortIso2, id);
    }
    return selectCraft(id);
  }

  function selectCraft(nextId, opts = {}) {
    const id = String(nextId || '').toLowerCase();
    if (!ALL_CRAFTS.has(id)) return physics.getState().craft;
    voyageAudio.unlock();
    ethnoAudio.unlock();

    const prev = physics.getState().craft;

    // --- Ascending to Orbital Satellite ("uber view") ---
    if (id === 'satellite') {
      if (LOW_ALT_CRAFTS.has(prev)) {
        lastLowAltCraft = prev;
      }
      physics.setCraft('satellite', opts);
      voyageCamera.setMode('orbit');
      controls?.setSatelliteMode?.(true);
      document.body?.classList?.add('is-satellite-mode');
      globe.setVoyageCloudStyle?.(false);
      worldSensor.setBeaconsVisible(false);
      hud?.setCraftUI?.('satellite');
      hud?.setCameraModeUI?.('orbit');
      hud?.setLensUI?.(currentLens, LENS_CONFIGS[currentLens]);
      hud?.setRadioUI?.(radioSpin, '');

      if (Number.isFinite(opts.lat) && Number.isFinite(opts.lon)) {
        flySatelliteTo(opts.lat, opts.lon, Number.isFinite(opts.dist) ? opts.dist : 19.5);
      }

      syncControlsPausedState();
      syncPortViewportLayout();
      persistVoyageState();

      if (prev !== 'satellite' && !opts.silent) {
        voyageAudio.playCraftSwitch?.('satellite');
        hud?.showStatusWhisper?.('Zoom in on a place to explore it in 3D', '⌖');
      }
      return 'satellite';
    }

    // --- Descending from Satellite OR switching among low-altitude crafts ---
    lastLowAltCraft = id;
    const descendingFromSatellite = prev === 'satellite';
    let descendOpts = opts && typeof opts === 'object' ? { ...opts } : {};

    if (descendingFromSatellite) {
      // Determine descent target (explicit opts.lat/lon, or inspected country, or Satellite view center)
      let targetLat = Number.isFinite(descendOpts.lat) ? descendOpts.lat : null;
      let targetLon = Number.isFinite(descendOpts.lon) ? descendOpts.lon : null;
      let targetHeading = Number.isFinite(descendOpts.headingDeg)
        ? descendOpts.headingDeg
        : physics.getState().headingDeg;

      if (targetLat === null || targetLon === null) {
        const viewCenter = getSafeSatelliteViewCenter();
        targetLat = viewCenter.lat;
        targetLon = viewCenter.lon;
      }

      // If descending in Caravel over land/country, pick that nation's clean own-coast harbor water
      if (id === 'ship' && !physics.isNavigableWater(targetLat, targetLon)) {
        const centerIso =
          (descendOpts.iso2 ? String(descendOpts.iso2).toUpperCase() : null) ||
          openPortIso2 ||
          globe.pickCountryAtLatLon(targetLat, targetLon);
        if (centerIso && countryByIso2.has(centerIso)) {
          const ownCoast = findOwnCoastWaterForCountry(centerIso, countryByIso2.get(centerIso));
          if (ownCoast) {
            targetLat = ownCoast.lat;
            targetLon = ownCoast.lon;
            targetHeading = ownCoast.headingDeg;
          }
        }
      }

      // Reset orbital-only overlays cleanly before swooping down to low-altitude horizon
      if (currentLens !== 'satellite') {
        setLens('satellite', { silent: true });
      }
      if (radioSpin) {
        setRadioSpin(false);
      }
      if (compareUI?.isOpen?.()) {
        compareUI.close();
      }
      if (passportQuests?.isModalOpen?.()) {
        passportQuests.closeModal();
      }
      if (passportQuests?.activeQuest || passportQuests?.activeExpedition) {
        passportQuests.stopQuest?.();
        syncQuestActiveBodyClass();
      }
      if (dossierUI?.isOpen?.() && !descendOpts.keepDossierOpen) {
        closePortJournal();
      }

      globe.clearHover?.();
      labelEngine?.setHovered?.(null);
      controls?.setSatelliteMode?.(false);
      document.body?.classList?.remove('is-satellite-mode');
      globe.setVoyageCloudStyle?.(true);
      voyageCamera.setMode('follow');
      hud?.setCameraModeUI?.('follow');

      descendOpts = {
        ...descendOpts,
        lat: targetLat,
        lon: targetLon,
        headingDeg: targetHeading
      };
    }

    physics.setCraft(id, descendOpts);

    if (descendingFromSatellite) {
      craftFleet.resetTrails();
      const landed = physics.getState();
      globe.revealFogTrailPoint(landed.lat, landed.lon, id === 'ship' ? 6.5 : 8.5);
    }

    hud?.setCraftUI?.(id);
    syncControlsPausedState();
    syncPortViewportLayout();
    persistVoyageState();

    if (prev !== id && !opts.silent) {
      voyageAudio.playCraftSwitch(id);
      const msgs = {
        ship: 'Sailing Caravel — catch the trade winds across Earth’s seas',
        balloon: 'Hot-Air Balloon — float serenely over peaks, deserts & winds',
        plane: 'Explorer Seaplane — soar across continents & islands'
      };
      hud?.showStatusWhisper?.(msgs[id], CRAFT_ICONS[id]);
    }
    return id;
  }

  function descendToCountry(iso2, preferredCraft = null) {
    const code = String(iso2 || openPortIso2 || '').trim().toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return null;

    voyageAudio.unlock();
    ethnoAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (compareUI?.isOpen?.()) compareUI.close();
    if (dossierUI?.isOpen?.()) closePortJournal();

    const pref = preferredCraft ? String(preferredCraft).toLowerCase() : null;
    const desired = LOW_ALT_CRAFTS.has(pref)
      ? pref
      : LOW_ALT_CRAFTS.has(lastLowAltCraft)
        ? lastLowAltCraft
        : 'ship';

    let targetCraft = desired;
    let targetLat = Number.isFinite(country.capitalLat) ? country.capitalLat : Number(country.lat || 0);
    let targetLon = Number.isFinite(country.capitalLon) ? country.capitalLon : Number(country.lon || 0);
    let targetHeading = 90;
    let whisper = '';

    if (desired === 'ship') {
      const ownCoast = findOwnCoastWaterForCountry(code, country);
      if (ownCoast) {
        targetLat = ownCoast.lat;
        targetLon = ownCoast.lon;
        targetHeading = ownCoast.headingDeg;
        whisper = `Descending by Caravel to ${country.name}`;
      } else {
        targetCraft = 'balloon';
        const useCap = globe.pickCountryAtLatLon(targetLat, targetLon) === code;
        if (!useCap) {
          targetLat = Number(country.lat || targetLat);
          targetLon = Number(country.lon || targetLon);
        }
        whisper = `${country.name} is landlocked — descending by Balloon`;
      }
    } else {
      const useCap = globe.pickCountryAtLatLon(targetLat, targetLon) === code;
      if (!useCap) {
        targetLat = Number(country.lat || targetLat);
        targetLon = Number(country.lon || targetLon);
      }
      const craftName = targetCraft === 'balloon' ? 'Balloon' : 'Seaplane';
      whisper = `${craftName} descending over ${country.name}`;
    }

    selectCraft(targetCraft, {
      lat: targetLat,
      lon: targetLon,
      headingDeg: targetHeading,
      iso2: code,
      silent: true
    });

    // If descending directly while already in a low-altitude craft, jump cleanly to the chosen country
    const stNow = physics.getState();
    if (haversineKm(stNow.lat, stNow.lon, targetLat, targetLon) > 40) {
      physics.teleportTo(targetLat, targetLon, {
        craft: targetCraft,
        headingDeg: targetHeading,
        ensureWater: targetCraft === 'ship'
      });
      craftFleet.resetTrails();
      globe.revealFogTrailPoint(targetLat, targetLon, targetCraft === 'ship' ? 6.5 : 8.5);
      persistVoyageState();
    }

    voyageAudio.playCraftSwitch(targetCraft);
    hud?.showStatusWhisper?.(whisper, CRAFT_ICONS[targetCraft]);
    return { country, craft: targetCraft, lat: targetLat, lon: targetLon };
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
    globe.setSunMode(normalized);
    hud?.setSunModeUI?.(normalized);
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
    globe.setFogOfWar(fogOfWar, logbook.getAllExploredSet());
    const st = physics.getState();
    if (!isSatelliteMode()) {
      globe.revealFogTrailPoint(st.lat, st.lon, st.craft === 'ship' ? 6.5 : 8.5);
    }
    hud?.setFogUI?.(fogOfWar);
    return fogOfWar;
  }

  function toggleMute() {
    muted = !muted;
    voyageAudio.setMuted(muted);
    ethnoAudio.setMuted(muted);
    speechEngine.setMuted(muted);
    livingWorldStage?.setMuted?.(muted);
    hud?.setMuteUI?.(muted);
    return muted;
  }

  function setCameraMode(mode) {
    const normalized = String(mode || '').toLowerCase();
    if (normalized === 'orbit' || normalized === 'satellite') {
      selectCraft('satellite');
      return voyageCamera.getMode();
    }
    if (normalized === 'follow') {
      selectCraft(lastLowAltCraft || 'ship');
      return voyageCamera.getMode();
    }
    voyageCamera.setMode(mode);
    hud?.setCameraModeUI?.(voyageCamera.getMode());
    return voyageCamera.getMode();
  }

  function toggleCameraMode() {
    if (isSatelliteMode()) {
      selectCraft(lastLowAltCraft || 'ship');
      return voyageCamera.getMode();
    }
    selectCraft('satellite');
    return voyageCamera.getMode();
  }

  // =========================================================================
  // 11. Compare Two Nations, Discovery Quests, Daily Challenge & Expeditions
  // =========================================================================

  function openCompare(isoA = null, isoB = null) {
    if (!compareUI) return null;
    const rawA = typeof isoA === 'object' ? isoA?.iso2 || isoA?.code : isoA;
    let codeA = String(rawA || '').trim().toUpperCase();
    if (!codeA || !countryByIso2.has(codeA)) {
      const viewCenter = getSafeSatelliteViewCenter();
      const centerIso = globe.pickCountryAtLatLon(viewCenter.lat, viewCenter.lon);
      codeA =
        openPortIso2 ||
        (centerIso && countryByIso2.has(centerIso) ? centerIso : null) ||
        lastVisitedCountry?.iso2 ||
        'JP';
    }
    const countryA = countryByIso2.get(codeA);
    if (!countryA) return null;

    const rawB = typeof isoB === 'object' ? isoB?.iso2 || isoB?.code : isoB;
    const normalizedB = String(rawB || '').trim().toUpperCase();
    const codeB =
      normalizedB && normalizedB !== codeA && countryByIso2.has(normalizedB) ? normalizedB : null;

    ethnoAudio.unlock();
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (radioSpin) setRadioSpin(false);
    if (passportQuests?.isModalOpen?.()) passportQuests.closeModal();
    if (passportQuests?.activeQuest || passportQuests?.activeExpedition) {
      passportQuests.stopQuest?.();
      syncQuestActiveBodyClass();
    }
    if (dossierUI?.isOpen?.()) {
      closePortJournal();
    } else {
      ethnoAudio.stopMelody();
      ethnoAudio.stop?.();
      speechEngine.stop();
    }

    // Automatically ascend cleanly to Satellite vantage so the gold->teal geodesic arc shines!
    if (!isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }

    const opened = compareUI.open(codeA, codeB);
    if (!opened) return null;

    if (!codeB) {
      openPortIso2 = codeA;
      globe.selectCountry(codeA, { fly: false });
      labelEngine.setSelected(codeA);
      flySatelliteTo(countryA.lat, countryA.lon, computeSmartOrbitalDist(codeA, countryA));
    }

    hud?.setCompareOpenUI?.(true);
    syncControlsPausedState();
    syncPortViewportLayout();
    audioBridge.playUiSound('tick');
    return compareUI.getState();
  }

  function startAtlasExpedition(expeditionId) {
    if (!passportQuests) return null;
    ethnoAudio.unlock();
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (radioSpin) setRadioSpin(false);
    if (compareUI?.isOpen?.()) compareUI.close();
    if (dossierUI?.isOpen?.()) closePortJournal();
    if (!isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }
    const res = passportQuests.startExpedition(expeditionId);
    syncQuestActiveBodyClass();
    syncControlsPausedState();
    syncPortViewportLayout();
    return res;
  }

  function launchChallenge(kind = 'quests', opts = {}) {
    ethnoAudio.unlock();
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();

    const target = String(kind || 'quests').trim().toLowerCase();
    if (target === 'compare') {
      return openCompare(opts?.isoA || null, opts?.isoB || null);
    }

    if (radioSpin) setRadioSpin(false);
    if (compareUI?.isOpen?.()) compareUI.close();

    // Launching any planetary Challenge / Quest / Expedition ascends cleanly to Satellite vantage
    if (target !== 'passport' && !isSatelliteMode()) {
      selectCraft('satellite', { silent: true });
    }

    if (target === 'passport') {
      if (dossierUI?.isOpen?.()) closePortJournal();
      passportQuests?.openPassport?.();
      syncControlsPausedState();
      return true;
    }

    if (target === 'expeditions') {
      if (dossierUI?.isOpen?.()) closePortJournal();
      if (passportQuests) {
        passportQuests.questsTab = 'expeditions';
        passportQuests.openQuests('expeditions');
      }
      syncControlsPausedState();
      return true;
    }

    if (target === 'quests' || target === 'hub') {
      if (dossierUI?.isOpen?.()) closePortJournal();
      if (passportQuests) {
        passportQuests.questsTab = opts?.tab || 'all';
        passportQuests.openQuests(opts?.tab || undefined);
      }
      syncControlsPausedState();
      return true;
    }

    if (dossierUI?.isOpen?.()) closePortJournal();
    let res = null;
    if (target === 'daily') {
      res = passportQuests?.startDailyChallenge?.(opts?.dateStr, opts);
    } else if (target === 'borderhop' || target === 'border-hop') {
      res = passportQuests?.startBorderHopQuest?.(opts?.routeIdx);
    } else if (target === 'trail' || target === 'instrument-trail') {
      res = passportQuests?.startTrailQuest?.();
    } else {
      res = passportQuests?.startMysteryQuest?.();
    }
    syncQuestActiveBodyClass();
    syncControlsPausedState();
    syncPortViewportLayout();
    return res;
  }

  function surpriseFromSatellite() {
    ethnoAudio.unlock();
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (compareUI?.isOpen?.()) compareUI.close();
    if (passportQuests?.isModalOpen?.()) passportQuests.closeModal();
    const explored = logbook.getAllExploredSet();
    let pool = normalizedCountries.filter(
      (c) => c?.iso2 && c.iso2 !== openPortIso2 && !explored.has(c.iso2)
    );
    if (!pool.length) {
      pool = normalizedCountries.filter((c) => c?.iso2 && c.iso2 !== openPortIso2);
    }
    if (!pool.length) pool = normalizedCountries;
    if (!pool.length) return null;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    audioBridge.playUiSound('tick');
    return inspectCountryFromSatellite(pick.iso2, { fly: true });
  }

  // =========================================================================
  // 12. Direct Globe Tap in Satellite Mode
  // =========================================================================

  function onSatelliteTapGlobe(clientX, clientY, isTouch = false) {
    voyageAudio.unlock();
    ethnoAudio.unlock();

    if (hud?.isWelcomeVisible?.()) {
      hud.dismissWelcome();
      return;
    }
    if (hud?.isDrawerOpen?.() || passportQuests?.isModalOpen?.()) return;

    const isTouchTap = Boolean(isTouch || controls?.isTouchDevice?.());
    const hasActiveQuest = Boolean(passportQuests?.activeQuest);

    // 1. Check 2D landmark pill badge & 3D sculpted monument pin hit (skip while Compare or Quest active)
    if (!compareUI?.isOpen?.() && !hasActiveQuest) {
      if (places?.pick(clientX, clientY, isTouchTap)) return;
      const labelHit = places?.active ? null : labelEngine?.pickLandmarkLabelAtScreen?.(clientX, clientY, {
        isTouch: isTouchTap
      });
      if (labelHit) {
        const hitCountry =
          labelHit.country || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
        focusLandmarkOnGlobe(labelHit, hitCountry, { fly: true });
        return;
      }

      const pinHit = globe?.pickLandmarkAtScreen?.(clientX, clientY, { isTouch: isTouchTap });
      if (pinHit) {
        const hitCountry =
          pinHit.country || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
        focusLandmarkOnGlobe(pinHit, hitCountry, { fly: true });
        return;
      }
    }

    // 2. Pick sovereign country polygon (touch gets generous microstate/island hit cone)
    const iso2 = globe.pickAtScreen(clientX, clientY, {
      isTouch: isTouchTap,
      notifyDisputed: true
    });
    if (!iso2) return;
    const code = String(iso2).toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return;

    // 3. Forward directly to active Quest (Mystery Country / Border Hop / Daily Challenge / Trail)
    if (passportQuests) {
      const questResult =
        typeof passportQuests.handleCountrySelect === 'function'
          ? passportQuests.handleCountrySelect(code)
          : passportQuests.handleCountryClick?.(country);
      syncQuestActiveBodyClass();
      if (questResult?.consumed) {
        return;
      }
    }

    // 4. If CompareUI is open & awaiting Country B, pick it immediately!
    if (compareUI?.isOpen?.() && compareUI.isAwaitingSecondCountry?.()) {
      const updated = compareUI.setSecondCountry(code);
      if (updated) {
        audioBridge.playUiSound('select');
        syncPortViewportLayout();
      } else {
        audioBridge.playUiSound('tick');
      }
      return;
    }
    if (compareUI?.isOpen?.()) {
      compareUI.close();
    }

    // 5. Fly Satellite smoothly over the picked country & open its full v14 Country Journal (orbital scan)
    frameCountryJournal(country);
    openPortJournal(country, { orbitalScan: true });
  }

  // =========================================================================
  // 13. Grand Voyages, Own-Coast Maritime Spawning & Course Autopilot
  // =========================================================================

  function startGrandVoyage(voyageId) {
    const voyage = getGrandVoyageById(voyageId);
    if (!voyage) return null;
    voyageAudio.unlock();
    ethnoAudio.unlock();
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    hud?.clearSighting?.();
    hud?.dismissWelcome?.();
    if (compareUI?.isOpen?.()) compareUI.close();
    if (dossierUI?.isOpen?.()) closePortJournal();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();

    // Ensure low-altitude craft mode when embarking on a Grand Voyage
    if (isSatelliteMode()) {
      if (currentLens !== 'satellite') setLens('satellite', { silent: true });
      if (radioSpin) setRadioSpin(false);
      controls?.setSatelliteMode?.(false);
      document.body?.classList?.remove('is-satellite-mode');
      globe.setVoyageCloudStyle?.(true);
    }

    logbook.startVoyage(voyage.id);
    const firstStop = voyage.stops[0];
    const nextStop = voyage.stops[1] || firstStop;
    const craft = voyage.recommendedCraft || 'ship';
    lastLowAltCraft = LOW_ALT_CRAFTS.has(craft) ? craft : 'ship';

    const spawnLat =
      craft === 'ship' && Number.isFinite(firstStop.startWaterLat)
        ? firstStop.startWaterLat
        : firstStop.lat;
    const spawnLon =
      craft === 'ship' && Number.isFinite(firstStop.startWaterLon)
        ? firstStop.startWaterLon
        : firstStop.lon;

    const initialHdg =
      nextStop && nextStop !== firstStop
        ? Number(compassBearing(spawnLat, spawnLon, nextStop.lat, nextStop.lon).degrees) || 90
        : 90;

    // For Aurora & Polar Horizons, gently switch to Night/Live twilight so auroras shine!
    if (voyage.id === 'aurora_polar' && currentSunMode === 'daylight') {
      setSunMode('night');
    }

    physics.teleportTo(spawnLat, spawnLon, {
      headingDeg: initialHdg,
      craft,
      ensureWater: craft === 'ship'
    });
    craftFleet.resetTrails();
    voyageCamera.setMode('follow');
    voyageCamera.update(physics.getState(), 0.016, { immediate: true });
    hud?.setCraftUI?.(craft);
    hud?.setCameraModeUI?.('follow');
    syncControlsPausedState();
    persistVoyageState();

    const av = syncActiveVoyageVisuals();
    voyageAudio.playCraftSwitch(craft);
    hud?.showStatusWhisper?.(`Embarked: ${voyage.title}`, voyage.icon || '🧭');
    return av;
  }

  // Cache own-coast maritime water spawn points per ISO-2 (null = landlocked)
  const ownCoastWaterCache = new Map();

  function findOwnCoastWaterForCountry(code, country) {
    if (ownCoastWaterCache.has(code)) {
      return ownCoastWaterCache.get(code);
    }

    const geoByIso = worldRefs?.geoByIso || globe?.geoByIso;
    const geoRec = geoByIso?.get?.(code);
    if (!geoRec || !Array.isArray(geoRec.polygons) || geoRec.polygons.length === 0) {
      ownCoastWaterCache.set(code, null);
      return null;
    }

    const refLat = Number.isFinite(country?.capitalLat) ? country.capitalLat : Number(country?.lat ?? 0);
    const refLon = Number.isFinite(country?.capitalLon) ? country.capitalLon : Number(country?.lon ?? 0);
    const primaryPoly = geoRec.primaryPoly || geoRec.polygons[0];

    const verts = [];
    for (const poly of geoRec.polygons) {
      const outerPts = poly?.rings?.[0]?.pts;
      if (!Array.isArray(outerPts) || outerPts.length === 0) continue;
      const isPrimary = poly === primaryPoly;
      for (let i = 0; i < outerPts.length; i++) {
        const pt = outerPts[i];
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) continue;
        verts.push({ lon: pt[0], lat: pt[1], isPrimary });
      }
    }
    if (verts.length === 0) {
      ownCoastWaterCache.set(code, null);
      return null;
    }

    // Collect nearby smaller-area nations to avoid enclave/microstate harbor tie-break traps (e.g. VA near Rome)
    const myArea = Number(country?.area) || 100000;
    const nearbySmaller = [];
    for (const other of normalizedCountries) {
      if (!other || other.iso2 === code) continue;
      if ((Number(other.area) || 100000) >= myArea) continue;
      const oLat = Number.isFinite(other.capitalLat) ? other.capitalLat : other.lat;
      const oLon = Number.isFinite(other.capitalLon) ? other.capitalLon : other.lon;
      if (Math.abs(oLat - refLat) < 30 && Math.abs(oLon - refLon) < 40) {
        nearbySmaller.push({ lat: oLat, lon: oLon });
      }
    }

    const maxSamples = 120;
    const step = verts.length > maxSamples ? verts.length / maxSamples : 1;
    const sampleCount = Math.min(verts.length, maxSamples);

    const candidates = [];
    for (let s = 0; s < sampleCount; s++) {
      const idx = Math.min(verts.length - 1, Math.floor(s * step));
      const v = verts[idx];
      const cosLat = Math.max(0.2, Math.cos(v.lat * DEG2RAD));
      let vertBest = null;

      for (let di = 0; di < COAST_PROBE_DIRS.length; di++) {
        const dir = COAST_PROBE_DIRS[di];
        for (let ri = 0; ri < COAST_PROBE_RADII.length; ri++) {
          const rad = COAST_PROBE_RADII[ri];
          const pLat = Math.max(-83, Math.min(83, v.lat + dir.cosA * rad));
          const pLon = wrapLonDeg(v.lon + (dir.sinA * rad) / cosLat);

          if (!physics.isNavigableWater(pLat, pLon)) continue;
          if (globe.pickCountryAtLatLon(pLat, pLon) !== code) continue;

          const isOpenOcean =
            typeof globe.isOceanAtLatLon === 'function' ? globe.isOceanAtLatLon(pLat, pLon) : true;
          const seaLat = Math.max(-83, Math.min(83, v.lat + dir.cosA * (rad + 0.38)));
          const seaLon = wrapLonDeg(v.lon + (dir.sinA * (rad + 0.38)) / cosLat);
          const hasSeawardRoom = physics.isNavigableWater(seaLat, seaLon);

          const capDistKm = haversineKm(pLat, pLon, refLat, refLon);
          const radPenalty = ri === 0 ? 0 : ri === 1 ? 18 : 55;
          const primaryPenalty = v.isPrimary ? 0 : 750;
          const oceanPenalty = isOpenOcean ? 0 : 450;
          const seaBonus = hasSeawardRoom ? -160 : 0;

          let enclavePenalty = 0;
          for (let ni = 0; ni < nearbySmaller.length; ni++) {
            if (haversineKm(pLat, pLon, nearbySmaller[ni].lat, nearbySmaller[ni].lon) < 95) {
              enclavePenalty += 1200;
            }
          }

          const baseScore =
            capDistKm * 0.16 + radPenalty + primaryPenalty + oceanPenalty + seaBonus + enclavePenalty;
          if (!vertBest || baseScore < vertBest.baseScore) {
            vertBest = {
              lat: pLat,
              lon: pLon,
              coastLat: v.lat,
              coastLon: v.lon,
              baseScore
            };
          }
          if (hasSeawardRoom) break;
        }
      }

      if (vertBest) candidates.push(vertBest);
    }

    if (candidates.length === 0) {
      ownCoastWaterCache.set(code, null);
      return null;
    }

    candidates.sort((a, b) => a.baseScore - b.baseScore);
    const topN = Math.min(16, candidates.length);
    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < topN; i++) {
      const cand = candidates[i];
      const pCosLat = Math.max(0.2, Math.cos(cand.lat * DEG2RAD));
      let neighborPenalty = 0;
      let openWaterCount = 0;
      for (let ci = 0; ci < COAST_CLEARANCE_OFFSETS.length; ci++) {
        const cLat = Math.max(-83, Math.min(83, cand.lat + COAST_CLEARANCE_OFFSETS[ci].dLat));
        const cLon = wrapLonDeg(cand.lon + COAST_CLEARANCE_OFFSETS[ci].dLon / pCosLat);
        if (physics.isNavigableWater(cLat, cLon)) openWaterCount++;
        const cIso = globe.pickCountryAtLatLon(cLat, cLon);
        if (cIso && cIso !== code) neighborPenalty += 650;
      }
      const finalScore = cand.baseScore + neighborPenalty - openWaterCount * 45;
      if (finalScore < bestScore) {
        bestScore = finalScore;
        best = cand;
      }
    }

    const result = best
      ? {
          lat: best.lat,
          lon: best.lon,
          coastLat: best.coastLat,
          coastLon: best.coastLon,
          headingDeg: Number(compassBearing(best.lat, best.lon, best.coastLat, best.coastLon).degrees) || 0
        }
      : null;

    ownCoastWaterCache.set(code, result);
    return result;
  }

  function fastChartToCountry(iso2) {
    const code = String(iso2 || '').toUpperCase();
    const country = countryByIso2.get(code);
    if (!country) return null;

    // In Satellite vantage, "Chart" flies the Satellite smoothly over the nation!
    if (isSatelliteMode()) {
      voyageAudio.unlock();
      hud?.dismissWelcome?.();
      if (hud?.isDrawerOpen?.()) hud.closeDrawer();
      if (dossierUI?.isOpen()) closePortJournal();
      const targetDist = computeSmartOrbitalDist(code, country);
      flySatelliteTo(country.lat, country.lon, targetDist);
      hud?.showStatusWhisper?.(`Orbiting ${country.name}`, '🛰️');
      return country;
    }

    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (dossierUI?.isOpen?.()) closePortJournal();
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    hud?.clearSighting?.();

    const curCraft = physics.getState().craft;
    let whisperText = `Charted to ${country.name}`;
    let whisperIcon = '🧭';

    if (curCraft === 'ship') {
      const ownCoast = findOwnCoastWaterForCountry(code, country);
      if (ownCoast) {
        physics.teleportTo(ownCoast.lat, ownCoast.lon, {
          craft: 'ship',
          headingDeg: ownCoast.headingDeg,
          ensureWater: false
        });
        whisperIcon = '⛵';
      } else {
        // Landlocked nation: smoothly launch Hot-Air Balloon right over the capital / heartland
        const capLat = Number.isFinite(country.capitalLat) ? country.capitalLat : country.lat;
        const capLon = Number.isFinite(country.capitalLon) ? country.capitalLon : country.lon;
        physics.teleportTo(capLat, capLon, {
          craft: 'balloon',
          ensureWater: false
        });
        lastLowAltCraft = 'balloon';
        hud?.setCraftUI?.('balloon');
        voyageAudio.playCraftSwitch('balloon');
        whisperText = `${country.name} is landlocked — launched 🎈 Balloon over ${country.capital || country.name}`;
        whisperIcon = '🎈';
      }
    } else {
      const capLat = Number.isFinite(country.capitalLat) ? country.capitalLat : country.lat;
      const capLon = Number.isFinite(country.capitalLon) ? country.capitalLon : country.lon;
      const useCap = globe.pickCountryAtLatLon(capLat, capLon) === code;
      physics.teleportTo(useCap ? capLat : country.lat, useCap ? capLon : country.lon, {
        craft: curCraft,
        ensureWater: false
      });
    }

    const nextState = physics.getState();
    craftFleet.resetTrails();
    voyageCamera.update(nextState, 0.016, { immediate: true });
    lastSense = worldSensor.update(nextState, performance.now() * 0.001);
    hud?.updateTelemetry?.(
      nextState,
      lastSense,
      logbook.getActiveVoyageState(nextState.lat, nextState.lon)
    );
    persistVoyageState();
    hud?.showStatusWhisper?.(whisperText, whisperIcon);
    return country;
  }

  function steerCourseToTarget(lat, lon, label = '') {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();
    if (dossierUI?.isOpen?.()) closePortJournal();

    if (isSatelliteMode()) {
      flySatelliteTo(lat, lon, 17.5);
      hud?.showStatusWhisper?.(label ? `Orbiting toward ${label}` : 'Orbiting to coordinates', '🛰️');
      return;
    }

    physics.setAutopilotTarget(lat, lon, label);
    const st = physics.getState();
    const distKm = Math.round(haversineKm(st.lat, st.lon, lat, lon));
    const brg = compassBearing(st.lat, st.lon, lat, lon);
    hud?.showStatusWhisper?.(
      label
        ? `Course set: ${label} · ${distKm.toLocaleString('en-US')} km ${brg.cardinal}`
        : `Course set · ${distKm.toLocaleString('en-US')} km ${brg.cardinal}`,
      '🧭'
    );
  }

  // =========================================================================
  // 14. Initialize Museum-Grade Country Journal (DossierUI) & CompareUI
  // =========================================================================

  dossierUI = new DossierUI(dossierRoot, {
    onVisitLandmark: visitLandmark,
    globe,
    flagsMap,
    geoData,
    ethnoAudio: audioBridge,
    speechEngine,
    countries: normalizedCountries,
    onSelectNeighbor: (iso2) => {
      const code = String(iso2 || '').toUpperCase();
      const target = countryByIso2.get(code);
      if (!target) return;
      if (isSatelliteMode()) {
        inspectCountryFromSatellite(code, { fly: true });
      } else {
        steerCourseToTarget(target.lat, target.lon, target.name);
      }
    },
    onSelectLandmark: (landmark, index) => {
      if (!landmark) return;
      focusLandmarkOnGlobe(
        Number.isFinite(index) ? { landmark, index } : landmark,
        openPortIso2 ? countryByIso2.get(openPortIso2) : null,
        { fly: isSatelliteMode() }
      );
    },
    onCompareCountry: (countryA, prevCountry) => {
      openCompare(countryA?.iso2, prevCountry?.iso2 || null);
    },
    onDescendHere: (countryOrIso2, preferredCraft = null) => {
      const iso = typeof countryOrIso2 === 'object' ? countryOrIso2?.iso2 : countryOrIso2;
      descendToCountry(iso || openPortIso2, preferredCraft);
    },
    onDescend: (countryOrIso2, preferredCraft = null) => {
      const iso = typeof countryOrIso2 === 'object' ? countryOrIso2?.iso2 : countryOrIso2;
      descendToCountry(iso || openPortIso2, preferredCraft);
    },
    onClose: () => {
      handlePortClosed();
    },
    onStampClick: () => {
      closePortJournal();
      hud?.openLogbook?.(logbook.getSummary(), countryByIso2);
    },
    onExpandedChange: () => {
      syncPortViewportLayout();
    },
    onLayoutChange: () => {
      syncPortViewportLayout();
    },
    onOpenLivingWorld: (country) => {
      const target = country || (openPortIso2 ? countryByIso2.get(openPortIso2) : null);
      if (!target || !livingWorldStage) return;
      if (!livingWorldStage.isOpen()) {
        livingWorldStage.open(target, { mode: 'story', fullSpread: true });
      } else {
        if (livingWorldStage.getMode() === 'globe') {
          livingWorldStage.setMode('story');
        }
        livingWorldStage.setFullSpread(true);
      }
    }
  });

  livingWorldStage = new LivingWorldStage(livingWorldRoot, {
    onVisitLandmark: visitLandmark,
    flagsMap,
    geoData,
    ethnoAudio: audioBridge,
    onSelectLandmark: (landmark, index) => {
      if (!landmark) return;
      dossierUI?.setActiveLandmark?.(index);
      focusLandmarkOnGlobe(
        Number.isFinite(index) ? { landmark, index } : landmark,
        openPortIso2 ? countryByIso2.get(openPortIso2) : null,
        { fly: false }
      );
    },
    onModeChange: (mode) => {
      try {
        globe.setBackgroundThrottle?.(Boolean(livingWorldStage?.isOpen?.() && mode !== 'globe'));
        const diorama = getSharedLandmarkDiorama();
        if (mode === '3d' || livingWorldStage?.isFullSpread?.()) {
          diorama?.pause?.();
        } else if (dossierUI?.isInspectingModel()) {
          diorama?.resume?.();
        }
      } catch {}
    },
    onFullSpreadChange: (isSpread) => {
      try {
        const diorama = getSharedLandmarkDiorama();
        if (isSpread || livingWorldStage?.getMode?.() === '3d') {
          diorama?.pause?.();
        } else if (dossierUI?.isInspectingModel()) {
          diorama?.resume?.();
        }
      } catch {}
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
        openPortIso2 = null;
        globe.clearSelection();
        labelEngine.setSelected(null);
        const meta = globe.setComparisonBridge(isoA, isoB, { fly: true });
        if (meta && Number.isFinite(meta.midLat) && Number.isFinite(meta.midLon)) {
          const angDeg = clamp((meta.distanceKm || 0) / 111.2, 5, 180);
          const dist =
            angDeg < 110
              ? clamp(15.4 + angDeg * 0.165, 16.0, 31.0)
              : clamp(25.5 + (angDeg - 110) * 0.095, 25.5, 32.5);
          flySatelliteTo(meta.midLat, meta.midLon, dist);
          globe._flyAnim = null;
        }
      } else {
        globe.clearComparisonBridge();
      }
    },
    onClose: () => {
      globe.clearComparisonBridge();
      hud?.setCompareOpenUI?.(false);
      // Keep the camera right where the user was viewing (never snap back to a stale satellite position!)
      if (isSatelliteMode()) {
        const center = getSafeSatelliteViewCenter();
        voyageCamera.cancelFly?.();
        physics.teleportTo(center.lat, center.lon, {
          headingDeg: physics.getState().headingDeg,
          craft: 'satellite'
        });
        voyageCamera.resetOrbitOffset?.();
      }
      if (!dossierUI?.isOpen?.()) {
        openPortIso2 = null;
        globe.clearSelection();
        labelEngine.setSelected(null);
      }
      syncControlsPausedState();
      syncPortViewportLayout();
    },
    onExploreCountry: (iso2) => {
      compareUI.close();
      inspectCountryFromSatellite(iso2, { fly: true });
    },
    onExpandedChange: () => {
      syncPortViewportLayout();
    }
  });

  // =========================================================================
  // 15. Initialize Unified Quests, Daily Challenge, Border Hop & 6 Expeditions
  // =========================================================================

  passportQuests = new PassportQuestsController({
    modalRootEl: modalRoot,
    bannerRootEl: questBannerRoot,
    countries: normalizedCountries,
    flagsMap,
    globeEngine: globe,
    ethnoAudio: audioBridge,
    speechEngine,
    onSelectCountry: (iso2, opts = {}) => {
      const code = String(iso2 || '').trim().toUpperCase();
      const country = countryByIso2.get(code);
      if (!country) return;
      if (!isSatelliteMode()) {
        selectCraft('satellite', { silent: true });
      }
      if (opts.fly !== false) {
        flySatelliteTo(country.lat, country.lon, computeSmartOrbitalDist(code, country));
      }
      if (opts.openDossier === false) {
        if (dossierUI?.isOpen?.()) closePortJournal();
        globe.selectCountry(code, { fly: false });
        labelEngine.setSelected(code);
      } else {
        openPortJournal(country, {
          orbitalScan: true,
          silent: Boolean(opts.silent || opts.isReveal)
        });
      }
    },
    onClearSelection: () => {
      closePortJournal();
    },
    onExpeditionRoute: (stops) => {
      if (Array.isArray(stops) && stops.length) {
        if (compareUI?.isOpen?.()) compareUI.close();
        audioBridge.playExpeditionAdvance?.();
      }
      syncQuestActiveBodyClass();
      syncControlsPausedState();
    },
    onPassportChange: ({ visitedSet }) => {
      // Sync Quest / Expedition discoveries into orbitalScans (keeping Field Stamps 100% honest!)
      if (visitedSet instanceof Set) {
        let addedAny = false;
        for (const iso of visitedSet) {
          const clean = String(iso || '').trim().toUpperCase();
          if (clean.length === 2 && !logbook.orbitalScans.has(clean)) {
            logbook.orbitalScans.add(clean);
            addedAny = true;
          }
        }
        if (addedAny) {
          logbook.save();
          globe.updateVisitedSet(logbook.getAllExploredSet());
          const summary = logbook.getSummary();
          hud?.updateBadgeCount?.(
            summary.visitedCount,
            normalizedCountries.length,
            summary.orbitalScanCount
          );
        }
      }
    },
    onToast: (title, subtitle) => {
      hud?.showStatusWhisper?.(subtitle ? `${title} · ${subtitle}` : String(title || ''), '🏆');
    }
  });

  // Keep body.quest-active & controls pause state synced whenever quest banners or modals mount/unmount
  const questDomObserver =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          syncQuestActiveBodyClass();
          syncControlsPausedState();
          syncPortViewportLayout();
        })
      : null;
  if (questDomObserver) {
    if (questBannerRoot) {
      questDomObserver.observe(questBannerRoot, { childList: true, subtree: true });
    }
    if (modalRoot) {
      questDomObserver.observe(modalRoot, { childList: true, subtree: true });
    }
  }
  syncQuestActiveBodyClass();

  // =========================================================================
  // 16. Initialize Unified Minimalist Diegetic HUD & Expedition Drawers
  // =========================================================================

  function openUnifiedSearch() {
    voyageAudio.unlock();
    hud?.dismissWelcome?.();
    if (compareUI?.isOpen?.()) compareUI.close();
    if (typeof hud?.openSearch === 'function') {
      hud.openSearch('', logbook.getSummary(), {
        preview: (iso, index) => dossierUI?.prepareSearchResult(countryByIso2.get(iso), index)
      });
    } else {
      hud?.openLogbook?.(logbook.getSummary(), countryByIso2);
    }
  }

  hud = new VoyageHUD({
    hudRoot,
    drawerRoot,
    flagsMap,
    countries: normalizedCountries,
    lensConfigs: LENS_CONFIGS,
    callbacks: {
      onVisitLandmark: visitLandmark,
      onSelectCraft: chooseCraft,
      onDockOrExplore: (isoOrCountry) => dockAndExplore(isoOrCountry),
      onToggleCameraMode: () => toggleCameraMode(),
      onCycleSun: () => cycleSunMode(),
      onToggleFog: () => setFogOfWar(!fogOfWar),
      onToggleMute: () => toggleMute(),
      onToggleRudder: () => {
        if (!controls) return;
        const next = !controls.isRudderVisible();
        controls.setRudderVisible(next);
        hud?.setRudderVisible?.(next);
      },
      onClimbPulse: (dir) => {
        touchClimbDir = dir >= 0 ? 1 : -1;
        touchClimbUntilMs = performance.now() + 260;
      },
      onSetLens: (lensId) => setLens(lensId),
      onSelectLens: (lensId) => setLens(lensId),
      onToggleRadioSpin: () => setRadioSpin(!radioSpin),
      onToggleRadio: () => setRadioSpin(!radioSpin),
      onOpenSearch: () => openUnifiedSearch(),
      onOpenCompare: (isoA, isoB) => openCompare(isoA, isoB),
      onOpenQuests: (tab) => launchChallenge('quests', { tab }),
      onOpenPassport: () => launchChallenge('passport'),
      onOpenExpeditions: () => launchChallenge('expeditions'),
      onLaunchChallenge: (kind, opts) => launchChallenge(kind, opts),
      onStartExpedition: (expeditionId) => startAtlasExpedition(expeditionId),
      onDescendHere: (iso2, preferredCraft) => descendToCountry(iso2 || openPortIso2, preferredCraft),
      onDescendToCountry: (iso2, preferredCraft) => descendToCountry(iso2 || openPortIso2, preferredCraft),
      onSelectCountry: (iso2) => inspectCountryFromSatellite(iso2, { fly: true }),
      onSelectRegion: ({ iso2, lat, lon, name } = {}) => {
        const code = String(iso2 || '').trim().toUpperCase();
        const country = code ? countryByIso2.get(code) : null;
        if (isSatelliteMode() && country) {
          if (Number.isFinite(lat) && Number.isFinite(lon)) {
            flySatelliteTo(lat, lon, Math.min(14.4, computeSmartOrbitalDist(code, country)));
          } else {
            flySatelliteTo(country.lat, country.lon, computeSmartOrbitalDist(code, country));
          }
          openPortJournal(country, { orbitalScan: true });
          if (name) {
            hud?.showStatusWhisper?.(`${name} · ${country.name}`, '📍');
          }
        } else if (Number.isFinite(lat) && Number.isFinite(lon)) {
          steerCourseToTarget(lat, lon, name || country?.name || 'Region');
        }
      },
      onSurpriseDestination: () => surpriseFromSatellite(),
      onSurprise: () => surpriseFromSatellite(),
      onZoomIn: () => zoomAtlas(.78),
      onZoomOut: () => zoomAtlas(1.28),
      onResetView: () => voyageCamera.resetNorth?.(),
      onOpenLogbook: () => {
        voyageAudio.unlock();
        hud?.dismissWelcome?.();
        if (compareUI?.isOpen?.()) compareUI.close();
        if (dossierUI?.isOpen?.()) closePortJournal();
        hud.openLogbook(logbook.getSummary(), countryByIso2);
      },
      onOpenVoyages: () => {
        voyageAudio.unlock();
        hud?.dismissWelcome?.();
        if (compareUI?.isOpen?.()) compareUI.close();
        if (dossierUI?.isOpen?.()) closePortJournal();
        const st = physics.getState();
        hud.openVoyagesDrawer(GRAND_VOYAGES, logbook.getActiveVoyageState(st.lat, st.lon));
      },
      onStartVoyage: (voyageId) => startGrandVoyage(voyageId),
      onClearVoyage: () => {
        logbook.clearActiveVoyage();
        syncActiveVoyageVisuals();
        hud?.showStatusWhisper?.('Free roam — chart your own horizon', '🌍');
      },
      onSteerToStop: (lat, lon, label) => steerCourseToTarget(lat, lon, label),
      onFastChartToCountry: (iso2) => fastChartToCountry(iso2),
      onOpenPortForCountry: (iso2) => {
        const code = String(iso2 || '').toUpperCase();
        const c = countryByIso2.get(code);
        if (!c) return;
        if (isSatelliteMode()) {
          inspectCountryFromSatellite(code, { fly: true });
          return;
        }
        const isAlreadyVisited = logbook.visitedIso2.has(code);
        if (isAlreadyVisited) {
          openPortJournal(c, { reviewLogbook: true });
          return;
        }
        const isPhysicallyNearby =
          lastSense?.nearbyPort?.iso2 === code ||
          lastSense?.currentCountry?.iso2 === code ||
          lastSense?.dockableCountry?.iso2 === code;
        if (isPhysicallyNearby) {
          openPortJournal(c);
        } else {
          openPortJournal(c, { previewOnly: true });
        }
      },
      onResumeVoyage: () => closePortJournal(),
      onDismissWelcome: () => {
        voyageAudio.unlock();
        ethnoAudio.unlock();
      },
      onDrawerStateChange: () => {
        syncControlsPausedState();
      }
    }
  });

  places = createAtlasPlaces(globe, normalizedCountries, {
    onSelect: selectAtlasPlace,
    onLabelWheel: (event, x, y) => controls.zoomAt(event, x, y),
    onLabelTouch: event => controls.startMapTouch(event)
  });
  globe.addFrameListener(() => {
    const available = isSatelliteMode() && !visiting && !hud.isWelcomeVisible() &&
      !hud.isDrawerOpen() && !passportQuests?.activeQuest && !passportQuests?.isModalOpen() &&
      !compareUI?.isOpen() && !dossierUI?.isOpen();
    places.update(available, selectedPlace?.iso2, selectedPlace?.index);
    // The dot layer replaces both the centre reticle and the raised models.
    globe.browsingPlaces = craftFleet.browsingPlaces = places.active;
    globe.journalFocus = isSatelliteMode() && dossierUI?.isOpen() && !compareUI?.isOpen();
  });

  const bootSummary = logbook.getSummary();
  hud.setSunModeUI(currentSunMode);
  hud.setFogUI(fogOfWar);
  hud.setMuteUI(muted);
  hud.setCameraModeUI(voyageCamera.getMode());
  hud.setCraftUI?.(initialSpawn.craft);
  hud.setLensUI?.(currentLens, LENS_CONFIGS[currentLens]);
  hud.setRadioUI?.(radioSpin, '');
  hud.updateBadgeCount(
    bootSummary.visitedCount,
    normalizedCountries.length,
    bootSummary.orbitalScanCount
  );

  // =========================================================================
  // 17. Initialize Unified Desktop & iPad Touch Controls (All 4 Vantages)
  // =========================================================================

  const canvasEl = worldRefs.renderer?.domElement || globeContainer;
  controls = new VoyageControls(canvasEl, {
    onSelectCraft: (craftId) => {
      // Never hijack keys 1-4 while playing the 8-pad scale instrument studio on the Music tab!
      if (dossierUI?.isOpen?.() && dossierUI.getActiveTab?.() === 'music') return;
      hud?.dismissWelcome?.();
      chooseCraft(craftId);
    },
    onDockOrExplore: () => {
      if (hud?.isWelcomeVisible?.()) {
        hud.dismissWelcome();
        return;
      }
      dockAndExplore();
    },
    onToggleCameraMode: () => toggleCameraMode(),
    onToggleFog: () => setFogOfWar(!fogOfWar),
    onCycleSun: () => cycleSunMode(),
    onToggleNight: () => setSunMode(currentSunMode === 'night' ? 'daylight' : 'night'),
    onToggleLogbook: () => {
      if (hud?.isDrawerOpen?.()) {
        hud.closeDrawer();
      } else {
        hud?.dismissWelcome?.();
        if (compareUI?.isOpen?.()) compareUI.close();
        if (dossierUI?.isOpen?.()) closePortJournal();
        hud.openLogbook(logbook.getSummary(), countryByIso2);
      }
    },
    onToggleVoyages: () => {
      if (hud?.isDrawerOpen?.()) {
        hud.closeDrawer();
      } else {
        hud?.dismissWelcome?.();
        if (compareUI?.isOpen?.()) compareUI.close();
        if (dossierUI?.isOpen?.()) closePortJournal();
        const st = physics.getState();
        hud.openVoyagesDrawer(GRAND_VOYAGES, logbook.getActiveVoyageState(st.lat, st.lon));
      }
    },
    onOpenSearch: () => openUnifiedSearch(),
    onToggleMute: () => toggleMute(),
    onEscape: () => {
      if (hud?.closeSearch() || visiting) return true;
      if (hud?.isWelcomeVisible?.()) {
        hud.dismissWelcome();
        return true;
      }
      if (passportQuests?.isModalOpen?.()) {
        passportQuests.closeModal();
        syncControlsPausedState();
        return true;
      }
      if (hud?.isDrawerOpen?.()) {
        hud.closeDrawer();
        return true;
      }
      if (compareUI?.isOpen?.()) {
        compareUI.close();
        return true;
      }
      if (livingWorldStage?.isFullSpread?.()) {
        livingWorldStage.setFullSpread(false);
        return true;
      }
      if (livingWorldStage?.isOpen() && livingWorldStage.getMode() !== 'globe') {
        livingWorldStage.setMode('globe');
        return true;
      }
      if (dossierUI?.isOpen?.()) {
        closePortJournal();
        return true;
      }
      if (physics.getState().autopilot?.active) {
        physics.clearAutopilot();
        hud?.showStatusWhisper?.('Autopilot cleared', '🧭');
        return true;
      }
      return false;
    },
    onSatelliteTapGlobe: (clientX, clientY, isTouch) => {
      onSatelliteTapGlobe(clientX, clientY, isTouch);
    },
    onGlobeTap: (clientX, clientY, meta = {}) => {
      const isTouchTap = Boolean(meta?.isTouch || controls?.isTouchDevice?.());
      if (isSatelliteMode()) {
        onSatelliteTapGlobe(clientX, clientY, isTouchTap);
        return;
      }

      voyageAudio.unlock();
      ethnoAudio.unlock();
      if (hud?.isWelcomeVisible?.()) {
        hud.dismissWelcome();
        return;
      }
      if (dossierUI?.isOpen?.() || compareUI?.isOpen?.() || hud?.isDrawerOpen?.()) return;

      const containerRect = globeContainer?.getBoundingClientRect?.();
      const localX = containerRect ? clientX - containerRect.left : clientX;
      const localY = containerRect ? clientY - containerRect.top : clientY;

      if (isTouchTap) {
        // 1. Forgiving 30px screen-space fingertip cone against active visible 3D horizon landmarks
        const visibleLandmarks = lastSense?.visibleLandmarks;
        if (
          Array.isArray(visibleLandmarks) &&
          visibleLandmarks.length > 0 &&
          typeof globe.projectLatLon === 'function'
        ) {
          globe.camera?.updateMatrixWorld?.();
          let closestLm = null;
          let closestDistPx = TOUCH_HIT_CONE_PX;

          for (const lm of visibleLandmarks) {
            if (!lm || !Number.isFinite(lm.lat) || !Number.isFinite(lm.lon)) continue;
            const proj = globe.projectLatLon(lm.lat, lm.lon);
            if (!proj || !proj.visible || !Number.isFinite(proj.x) || !Number.isFinite(proj.y)) {
              continue;
            }
            const distPx = Math.hypot(proj.x - localX, proj.y - localY);
            if (distPx <= closestDistPx) {
              closestDistPx = distPx;
              closestLm = lm;
            }
          }

          if (closestLm) {
            steerCourseToTarget(
              closestLm.lat,
              closestLm.lon,
              closestLm.name || closestLm.countryName || ''
            );
            return;
          }
        }
      }

      const hit = globe.raycastLatLon(clientX, clientY, 0.02);
      const directIso = hit ? globe.pickCountryAtLatLon(hit.lat, hit.lon) : null;

      if (isTouchTap && !directIso && typeof globe.pickAtScreen === 'function') {
        // 2. Forgiving microstate/island fingertip pick when raycast fell slightly offshore
        const snappedIso = globe.pickAtScreen(clientX, clientY, { isTouch: true });
        if (snappedIso) {
          const snappedCountry = countryByIso2.get(String(snappedIso).toUpperCase());
          if (snappedCountry) {
            const cLat = Number.isFinite(snappedCountry.lat)
              ? snappedCountry.lat
              : snappedCountry.capitalLat;
            const cLon = Number.isFinite(snappedCountry.lon)
              ? snappedCountry.lon
              : snappedCountry.capitalLon;
            let snapToCenter =
              !hit || (Number.isFinite(snappedCountry.area) && snappedCountry.area <= 30000);
            if (
              !snapToCenter &&
              Number.isFinite(cLat) &&
              Number.isFinite(cLon) &&
              typeof globe.projectLatLon === 'function'
            ) {
              const cProj = globe.projectLatLon(cLat, cLon);
              if (
                cProj &&
                cProj.visible &&
                Math.hypot(cProj.x - localX, cProj.y - localY) <= TOUCH_HIT_CONE_PX
              ) {
                snapToCenter = true;
              }
            }
            if (snapToCenter && Number.isFinite(cLat) && Number.isFinite(cLon)) {
              steerCourseToTarget(cLat, cLon, snappedCountry.name || '');
              return;
            }
            if (hit) {
              steerCourseToTarget(hit.lat, hit.lon, snappedCountry.name || '');
              return;
            }
          }
        }
      }

      if (!hit) return;
      const targetCountry = directIso ? countryByIso2.get(directIso) : null;
      const label = targetCountry ? targetCountry.name : '';
      steerCourseToTarget(hit.lat, hit.lon, label);
    },
    onOrbitDragStart: () => {
      isOrbitDragging = true;
      syncOrbitalDriftPaused();
    },
    onOrbitDrag: (dx, dy) => {
      voyageCamera.applyOrbitDrag(dx, dy);
    },
    onOrbitDragEnd: () => {
      isOrbitDragging = false;
      if (isSatelliteMode() && !dossierUI?.isOpen?.() && !compareUI?.isOpen?.()) {
        const center = getSafeSatelliteViewCenter();
        physics.teleportTo(center.lat, center.lon, {
          headingDeg: physics.getState().headingDeg,
          craft: 'satellite'
        });
        voyageCamera.resetOrbitOffset?.();
      }
      syncOrbitalDriftPaused();
    },
    onOrbitDragStateChange: (dragging) => {
      const wasDragging = isOrbitDragging;
      isOrbitDragging = Boolean(dragging);
      if (wasDragging && !isOrbitDragging && isSatelliteMode() && !dossierUI?.isOpen?.() && !compareUI?.isOpen?.()) {
        const center = getSafeSatelliteViewCenter();
        physics.teleportTo(center.lat, center.lon, {
          headingDeg: physics.getState().headingDeg,
          craft: 'satellite'
        });
        voyageCamera.resetOrbitOffset?.();
      }
      syncOrbitalDriftPaused();
    },
    onZoom: zoomAtlas,
    onFirstInteraction: () => {
      voyageAudio.unlock();
      ethnoAudio.unlock();
    },
    onRudderVisibilityChange: (visible) => {
      hud?.setRudderVisible?.(visible);
    }
  });

  // Crisp desktop hover highlighting in Satellite mode (nation borders + country label glow)
  const onCanvasHoverMove = (e) => {
    if (!isSatelliteMode() || isOrbitDragging) return;
    if (e.pointerType === 'touch') return;
    if (hud?.isDrawerOpen?.() || passportQuests?.isModalOpen?.() || hud?.isWelcomeVisible?.()) {
      return;
    }
    globe.hoverAtScreen?.(e.clientX, e.clientY);
  };
  const onCanvasHoverLeave = () => {
    globe.clearHover?.();
    labelEngine?.setHovered?.(null);
  };
  canvasEl?.addEventListener?.('pointermove', onCanvasHoverMove, { passive: true });
  canvasEl?.addEventListener?.('pointerleave', onCanvasHoverLeave, { passive: true });

  const { rudderEl, puckEl } = hud.getRudderElements();
  if (rudderEl) {
    controls.bindRudderElement(rudderEl, puckEl);
    hud.setRudderVisible(controls.isRudderVisible());
  }

  // If returning directly into Satellite mode from saved state, sync body/controls/cloud style cleanly
  if (initialSpawn.craft === 'satellite') {
    controls.setSatelliteMode?.(true);
    document.body?.classList?.add('is-satellite-mode');
    globe.setVoyageCloudStyle?.(false);
    hud.setCraftUI?.('satellite');
    hud.setCameraModeUI?.('orbit');
  }

  // 18. Sync Initial Frame Pose Immediately (Zero Flash!)
  const initState = physics.getState();
  voyageCamera.update(initState, 0.016, { immediate: true });
  const initSunDir = globe.getSunDirection();
  craftFleet.update(initState, 0.016, 0, initSunDir, globe.camDist, globe.getDaylightBoost());
  syncSatelliteCraftVisibility(initState.craft);
  worldSensor.setBeaconsVisible(
    !isSatelliteMode() && !hud.isWelcomeVisible() && !dossierUI.isOpen() && !compareUI?.isOpen?.()
  );
  lastSense = worldSensor.update(initState, 0);
  hud.updateTelemetry(initState, lastSense, logbook.getActiveVoyageState(initState.lat, initState.lon));

  // 19. Master Lockstep 60 FPS Simulation & Render Hook
  let lastVoyageCheckMs = 0;
  let lastSaveCheckMs = 0;
  const ZERO_INPUT = Object.freeze({
    throttle: 0,
    steer: 0,
    climb: 0,
    boost: false,
    headingTargetDeg: null,
    analogMag: 0,
    hasManualInput: false
  });
  // Pre-allocated scratch pose so Satellite world sensing always tracks exact orbital view center (0 GC)
  const satSensePose = {
    craft: 'satellite',
    lat: 0,
    lon: 0,
    headingDeg: 0,
    altitude: 1.15,
    altitudeKm: 408,
    speedKt: 0,
    onWater: false
  };

  globe.setExternalFrameHook((dt, elapsedSec, nowMs) => {
    const inSat = isSatelliteMode();
    const camHeading = voyageCamera.getCameraForwardHeadingDeg(physics.getState());
    let input = controls.getInput(camHeading);

    // Apply touch balloon altitude pulse if pressed
    if (touchClimbDir !== 0 && nowMs <= touchClimbUntilMs) {
      input.climb = touchClimbDir;
    } else if (touchClimbDir !== 0 && nowMs > touchClimbUntilMs) {
      touchClimbDir = 0;
    }

    // In Satellite mode while reading a Country Journal or Compare panel, suppress manual flight keys
    if (inSat && (dossierUI?.isOpen?.() || compareUI?.isOpen?.())) {
      input = ZERO_INPUT;
    }

    // Pressing any movement control dismisses Welcome Card immediately so players sail effortlessly!
    if (input.hasManualInput && hud?.isWelcomeVisible?.()) {
      hud.dismissWelcome();
    }

    // Forward any GlobeEngine.flyToCountry / flyToLatLon animation (Quests, Expeditions, Compare)
    // seamlessly to VoyageCamera while in Satellite vantage!
    if (inSat && globe._flyAnim) {
      const f = globe._flyAnim;
      globe._flyAnim = null;
      if (Number.isFinite(f.targetLat) && Number.isFinite(f.targetLon)) {
        flySatelliteTo(f.targetLat, f.targetLon, Number.isFinite(f.targetDist) ? f.targetDist : null);
      }
    }

    // Keep Satellite idle orbital drift cleanly paused during user drags, Dossier, Compare, or Quests
    if (inSat) {
      syncOrbitalDriftPaused();
      // Gentle eastward orbital rotation during Global Radio Spin so nations sweep smoothly beneath Earth's reticle
      if (
        radioSpin &&
        !isOrbitDragging &&
        !voyageCamera.isFlying?.() &&
        !dossierUI?.isOpen?.() &&
        !compareUI?.isOpen?.() &&
        !hud?.isDrawerOpen?.() &&
        !passportQuests?.isModalOpen?.()
      ) {
        const orbitDist = voyageCamera.getOrbitDistance?.() ?? 20;
        const altFactor = clamp((orbitDist - 10) / 14, 0.25, 2.0);
        const dxPx = -(RADIO_SPIN_DEG_PER_SEC * dt) / (0.22 * altFactor);
        voyageCamera.applyOrbitDrag(dxPx, 0);
      }
    }

    // 1. Step spherical craft physics
    const { state, deltaKm } = physics.step(dt, input, elapsedSec);

    // 2. Log distance, painted route ribbon & live Parchment Fog-of-War trail
    //    (Physical crafts paint trails & reveal Fog-of-War; Satellite tracks manual orbital km only!)
    if (deltaKm > 0.001) {
      if (state.craft !== 'satellite') {
        logbook.addDistance(state.craft, deltaKm);
        logbook.recordRoutePoint(state.lat, state.lon, state.craft, state.headingDeg);
        if (logbook.routeSamples.length !== lastRouteCount) {
          lastRouteCount = logbook.routeSamples.length;
          routeRenderer.syncRoute(logbook.routeSamples);
        }
        const fogRadius = state.craft === 'ship' ? 6.0 : state.craft === 'balloon' ? 7.8 : 8.8;
        globe.revealFogTrailPoint(state.lat, state.lon, fogRadius);
      } else if (input.hasManualInput) {
        logbook.addDistance('satellite', deltaKm);
      }
    }

    // 3. Update curved-horizon 3rd-person follow / Orbital Satellite camera
    const wasFlyingSat = state.craft === 'satellite' && Boolean(voyageCamera.isFlying?.());
    voyageCamera.update(state, dt);
    if (wasFlyingSat && !voyageCamera.isFlying?.()) {
      const vcEnd = getSafeSatelliteViewCenter();
      physics.teleportTo(vcEnd.lat, vcEnd.lon, { headingDeg: state.headingDeg, craft: 'satellite' });
      voyageCamera.resetOrbitOffset?.();
    }

    // 4. Update 3D craft models, solar panels, billowing sails, propeller, burner glow, wakes & contrails
    const sunDir = globe.getSunDirection();
    craftFleet.update(state, dt, elapsedSec, sunDir, globe.camDist, globe.getDaylightBoost());
    syncSatelliteCraftVisibility(state.craft);

    // 5. Update spatial world sensor (988 landmarks, 78 physical features, 3D horizon beacons)
    //    Keep low-altitude horizon beacons hidden in Satellite mode, Welcome card, Dossier & Compare!
    worldSensor.setBeaconsVisible(
      state.craft !== 'satellite' &&
        !hud.isWelcomeVisible() &&
        !dossierUI.isOpen() &&
        !compareUI?.isOpen?.()
    );
    if (state.craft === 'satellite') {
      // In Satellite mode, telemetry & "Scan Nation (Enter)" ALWAYS track what you are looking at!
      const scannedCountry = dossierUI?.isOpen?.() && openPortIso2 ? countryByIso2.get(openPortIso2) : null;
      const vc =
        scannedCountry && Number.isFinite(scannedCountry.lat) && Number.isFinite(scannedCountry.lon)
          ? { lat: scannedCountry.lat, lon: scannedCountry.lon }
          : getSafeSatelliteViewCenter();
      satSensePose.craft = 'satellite';
      satSensePose.lat = vc.lat;
      satSensePose.lon = vc.lon;
      satSensePose.headingDeg = state.headingDeg;
      satSensePose.altitude = state.altitude;
      satSensePose.altitudeKm = state.altitudeKm;
      satSensePose.speedKt = state.speedKt;
      satSensePose.onWater = false;
      lastSense = worldSensor.update(satSensePose, elapsedSec);
      if (scannedCountry && lastSense && lastSense.currentCountry?.iso2 !== scannedCountry.iso2) {
        lastSense.currentCountry = scannedCountry;
        lastSense.dockableCountry = scannedCountry;
        lastSense.locationTitle = scannedCountry.name;
        lastSense.locationSubtitle =
          scannedCountry.capital || scannedCountry.subregion || scannedCountry.region || 'Orbital Scan';
      }
    } else {
      lastSense = worldSensor.update(state, elapsedSec);
      hud?.updateActiveSighting?.(state);
    }

    // 6. Animate 3D route & Grand Voyage next-stop horizon beacon
    routeRenderer.update(elapsedSec, globe.camDist);

    // Check proximity arrival for active Grand Voyage stops (low-altitude crafts only, every ~400ms)
    if (state.craft !== 'satellite' && logbook.activeVoyageId && nowMs - lastVoyageCheckMs > 400) {
      lastVoyageCheckMs = nowMs;
      const adv = logbook.advanceVoyageIfReached(state.lat, state.lon, null);
      if (adv?.completedVoyage) {
        syncActiveVoyageVisuals();
        voyageAudio.playStampChime();
        hud?.showStatusWhisper?.(`Grand Voyage Complete: ${adv.completedVoyage.title}!`, '🏆');
      } else if (adv?.advanced) {
        syncActiveVoyageVisuals();
        voyageAudio.playSightingChime();
        const doneName = adv.completedStop?.placeLabel || adv.completedStop?.name || 'Waypoint';
        const nextName = adv.nextStop?.placeLabel || adv.nextStop?.name || 'Next Horizon';
        hud?.showStatusWhisper?.(`Reached ${doneName}! Next: ${nextName}`, '🧭');
      }
    }

    // Periodic lightweight position persistence (~2.5s while moving)
    if (deltaKm > 0.01 && nowMs - lastSaveCheckMs > 2500) {
      lastSaveCheckMs = nowMs;
      persistVoyageState();
    }

    // 7. Update subtle craft ambience & diff-gated 60 FPS diegetic HUD
    voyageAudio.update(state, dt);
    const activeVoyageState = logbook.getActiveVoyageState(state.lat, state.lon);
    hud.updateTelemetry(state.craft === 'satellite' ? satSensePose : state, lastSense, activeVoyageState);
  });

  // Smooth debounced viewport reflow for iPad orientationchange & visualViewport keyboard resizes
  let viewportReflowTimer = null;
  let viewportReflowRaf = null;

  let lastMapWidth = getViewportSize().width;
  function keepJournalSelectionVisible() {
    const { width, height } = getViewportSize();
    const resized = lastMapWidth !== width;
    lastMapWidth = width;
    // Only reframe on a real width change. Let readers pan freely and
    // leave the map still when the virtual keyboard changes the height.
    if (!resized || width > 600 || height <= width || visiting || !isSatelliteMode() ||
        !selectedPlace || selectedPlace.iso2 !== openPortIso2 || !dossierUI.isOpen() ||
        livingWorldStage?.getMode() !== 'globe') return;
    const site = countryByIso2.get(openPortIso2)?.landmarks?.[selectedPlace.index];
    if (!site) return;
    const point = globe.projectLatLon(site.lat, site.lon);
    const safe = dossierUI.getSafeViewportRect();
    if (point.visible && point.x > safe.left+16 && point.x < safe.right-16 &&
        point.y > safe.top+16 && point.y < safe.bottom-78) return;
    flySatelliteTo(site.lat, site.lon, Math.min(14.6, voyageCamera.getOrbitDistance()));
  }

  function performViewportReflow() {
    globe.resize?.();
    labelEngine?.resize?.();
    syncPortViewportLayout();
    voyageCamera.update(physics.getState(), 0.016, { immediate: true });

    keepJournalSelectionVisible();

    // Keep focused Captain's Logbook Gazetteer input unobstructed when iPadOS virtual keyboard opens
    const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
    if (activeEl && drawerRoot && drawerRoot.contains(activeEl)) {
      const tag = (activeEl.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        try {
          activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } catch {}
      }
    }
  }

  function scheduleViewportReflow(delayMs = VIEWPORT_REFLOW_DEBOUNCE_MS) {
    if (viewportReflowTimer !== null) {
      clearTimeout(viewportReflowTimer);
      viewportReflowTimer = null;
    }
    if (viewportReflowRaf !== null) {
      cancelAnimationFrame(viewportReflowRaf);
      viewportReflowRaf = null;
    }
    const queueRaf = () => {
      viewportReflowTimer = null;
      viewportReflowRaf = requestAnimationFrame(() => {
        viewportReflowRaf = null;
        performViewportReflow();
      });
    };
    if (delayMs > 0) {
      viewportReflowTimer = setTimeout(queueRaf, delayMs);
    } else {
      queueRaf();
    }
  }

  const onViewportReflow = () => scheduleViewportReflow(VIEWPORT_REFLOW_DEBOUNCE_MS);
  window.addEventListener('resize', onViewportReflow, { passive: true });
  window.addEventListener('orientationchange', onViewportReflow, { passive: true });
  if (typeof window !== 'undefined' && window.visualViewport?.addEventListener) {
    window.visualViewport.addEventListener('resize', onViewportReflow, { passive: true });
  }

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') persistVoyageState();
  };
  window.addEventListener('pagehide', persistVoyageState);
  document.addEventListener('visibilitychange', onVisibilityChange);

  window.addEventListener('beforeunload', () => {
    if (viewportReflowTimer !== null) {
      clearTimeout(viewportReflowTimer);
      viewportReflowTimer = null;
    }
    if (viewportReflowRaf !== null) {
      cancelAnimationFrame(viewportReflowRaf);
      viewportReflowRaf = null;
    }
    questDomObserver?.disconnect?.();
    canvasEl?.removeEventListener?.('pointermove', onCanvasHoverMove);
    canvasEl?.removeEventListener?.('pointerleave', onCanvasHoverLeave);
    window.removeEventListener('resize', onViewportReflow);
    window.removeEventListener('orientationchange', onViewportReflow);
    if (typeof window !== 'undefined' && window.visualViewport?.removeEventListener) {
      window.visualViewport.removeEventListener('resize', onViewportReflow);
    }
    window.removeEventListener('pagehide', persistVoyageState);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    persistVoyageState();
  });

  registerServiceWorker();
  isReady = true;
  hideLoader();

  // 20. Clean Unified Inspection & Playtest Handle (for automated CDP & Opus 5.5 verification)
  window.__voyageApp = {
    isReady: () => isReady,
    getState: () => ({
      ...physics.getState(),
      lens: currentLens,
      sunMode: currentSunMode,
      fogOfWar,
      radioSpin,
      lastLowAltCraft,
      isSatelliteMode: isSatelliteMode()
    }),
    getSense: () => lastSense,
    getCameraState: () => ({
      ...globe.getCameraState(),
      flying: voyageCamera.isFlying(),
      mode: voyageCamera.getMode(),
      zoomLevel: voyageCamera.getZoomLevel(),
      orbitDistance: voyageCamera.getOrbitDistance?.() ?? null,
      viewCenter: getSafeSatelliteViewCenter(),
      camPosLen: globe.camera ? globe.camera.position.length() : 0
    }),
    projectPlace: (lat, lon) => globe.projectLatLon(lat, lon),
    getFps: () => globe.fps,
    getCountriesCount: () => normalizedCountries.length,
    getLandmarksCount: () => worldSensor.getAllLandmarksCount(),
    getLogbookSummary: () => logbook.getSummary(),
    getGrandVoyages: () => GRAND_VOYAGES,
    setCraft: (id, opts = {}) => selectCraft(id, opts),
    isSatelliteMode: () => isSatelliteMode(),
    isSatelliteMeshVisible: () =>
      Boolean(craftFleet?.getCraftGroup?.()?.visible && craftFleet?._satGroup?.visible),
    getLastLowAltCraft: () => lastLowAltCraft,
    descendToCountry: (iso2, preferredCraft = null) => descendToCountry(iso2, preferredCraft),
    flySatelliteTo: (lat, lon, dist = null) => flySatelliteTo(lat, lon, dist),
    getLens: () => currentLens,
    setLens: (lensId) => setLens(lensId),
    setRadioSpin: (enabled) => setRadioSpin(enabled),
    openCompare: (isoA, isoB = null) => openCompare(isoA, isoB),
    closeCompare: () => compareUI?.close?.(),
    getCompareState: () => compareUI?.getState?.() ?? null,
    getActiveLandmarkModels: () => {
      try {
        return globe?.getActiveLandmarkModels?.() ?? [];
      } catch {
        return [];
      }
    },
    getPlaceState: () => ({ selected: selectedPlace && { ...selectedPlace }, visiting,
      layerEnabled: places.enabled, layerVisible: places.active, journal: openPortIso2 }),
    setPlacesLayer: enabled => places.setActive(enabled),
    visitLandmark,
    openSearch: openUnifiedSearch,
    getLandmarkExplorerStats: () => dossierUI?.getExplorerStats() ?? null,
    getDioramaStats: () => {
      try {
        return getSharedLandmarkDiorama()?.getStats?.() ?? null;
      } catch {
        return null;
      }
    },
    selectLandmark: (idxOrLm) => focusLandmarkOnGlobe(idxOrLm, null, { fly: isSatelliteMode() }),
    startChallenge: (kind, opts = {}) => launchChallenge(kind, opts),
    getActiveQuestState: () => passportQuests?.getActiveQuestState?.() ?? null,
    getExpeditions: () => passportQuests?.getExpeditions?.() ?? [],
    startExpedition: (id) => startAtlasExpedition(id),
    openQuests: (tab = null) => launchChallenge('quests', { tab }),
    openOrbitalScan: (iso2) => inspectCountryFromSatellite(iso2, { fly: true }),
    getLivingWorldState: () => livingWorldStage?.getStageInfo?.() ?? null,
    setLivingWorldMode: (mode) => livingWorldStage?.setMode?.(mode),
    setLivingWorldSpread: (on) => livingWorldStage?.setFullSpread?.(Boolean(on)),
    clickLivingWorldVignette: () => livingWorldStage?.clickFirstVignette?.() ?? null,
    getBespokeCountryCount: () => getBespokeCountryCount(),
    teleportTo: (lat, lon, opts = {}) => {
      ethnoAudio.stopMelody();
      ethnoAudio.stop?.();
      speechEngine.stop();
      hud?.clearSighting?.();
      physics.teleportTo(lat, lon, opts);
      craftFleet.resetTrails();
      voyageCamera.update(physics.getState(), 0.016, { immediate: true });
      lastSense = worldSensor.update(physics.getState(), performance.now() * 0.001);
      hud.updateTelemetry(
        physics.getState(),
        lastSense,
        logbook.getActiveVoyageState(physics.getState().lat, physics.getState().lon)
      );
      persistVoyageState();
      return physics.getState();
    },
    stepSimulation: (
      frames = 30,
      inputOverride = { throttle: 1, steer: 0, climb: 0, boost: false }
    ) => {
      const dt = 1 / 60;
      let totalDeltaKm = 0;
      const baseT = performance.now() * 0.001;
      for (let i = 0; i < frames; i++) {
        const res = physics.step(dt, inputOverride, baseT + i * dt);
        totalDeltaKm += res.deltaKm;
        if (res.deltaKm > 0.001) {
          if (res.state.craft !== 'satellite') {
            logbook.addDistance(res.state.craft, res.deltaKm);
            logbook.recordRoutePoint(res.state.lat, res.state.lon, res.state.craft, res.state.headingDeg);
            globe.revealFogTrailPoint(
              res.state.lat,
              res.state.lon,
              res.state.craft === 'ship' ? 6.0 : 8.2
            );
          } else {
            logbook.addDistance('satellite', res.deltaKm);
          }
        }
        voyageCamera.update(res.state, dt);
        craftFleet.update(
          res.state,
          dt,
          baseT + i * dt,
          globe.getSunDirection(),
          globe.camDist,
          globe.getDaylightBoost()
        );
        syncSatelliteCraftVisibility(res.state.craft);
      }
      if (logbook.routeSamples.length !== lastRouteCount) {
        lastRouteCount = logbook.routeSamples.length;
        routeRenderer.syncRoute(logbook.routeSamples);
      }
      lastSense = worldSensor.update(physics.getState(), baseT + frames * dt);
      hud.updateTelemetry(
        physics.getState(),
        lastSense,
        logbook.getActiveVoyageState(physics.getState().lat, physics.getState().lon)
      );
      if (totalDeltaKm > 0.001) {
        persistVoyageState();
      }
      return { state: physics.getState(), sense: lastSense, totalDeltaKm };
    },
    setAutopilotTarget: (lat, lon, label = '') => steerCourseToTarget(lat, lon, label),
    fastChartToCountry: (iso2) => fastChartToCountry(iso2),
    dockAndExplore: () => dockAndExplore(),
    openPortForIso2: (iso2, opts = {}) => {
      const code = String(iso2 || '').toUpperCase();
      const c = countryByIso2.get(code);
      if (!c) return null;
      const hasExplicitMode = Boolean(
        opts &&
          (opts.previewOnly !== undefined ||
            opts.reviewLogbook !== undefined ||
            opts.orbitalScan !== undefined ||
            opts.forceStamp)
      );
      if (hasExplicitMode) {
        return openPortJournal(c, opts);
      }
      if (isSatelliteMode()) {
        return openPortJournal(c, { ...opts, orbitalScan: true });
      }
      const isAlreadyVisited = logbook.visitedIso2.has(code);
      const isPhysicallyNearby =
        lastSense?.nearbyPort?.iso2 === code ||
        lastSense?.currentCountry?.iso2 === code ||
        lastSense?.dockableCountry?.iso2 === code;
      if (isPhysicallyNearby) {
        return openPortJournal(c, opts);
      }
      if (isAlreadyVisited) {
        return openPortJournal(c, { ...opts, reviewLogbook: true });
      }
      return openPortJournal(c, { ...opts, previewOnly: true });
    },
    closePort: () => closePortJournal(),
    setSunMode: (m) => setSunMode(m),
    setFogOfWar: (en) => setFogOfWar(en),
    setCameraMode: (m) => setCameraMode(m),
    toggleMute: () => toggleMute(),
    setRudderVisible: (v) => {
      controls.setRudderVisible(v);
      hud.setRudderVisible(v);
    },
    startVoyage: (id) => startGrandVoyage(id),
    clearVoyage: () => {
      logbook.clearActiveVoyage();
      syncActiveVoyageVisuals();
    },
    openLogbook: () => {
      hud.dismissWelcome();
      if (compareUI?.isOpen?.()) compareUI.close();
      if (dossierUI?.isOpen?.()) closePortJournal();
      hud.openLogbook(logbook.getSummary(), countryByIso2);
    },
    openVoyages: () => {
      hud.dismissWelcome();
      if (compareUI?.isOpen?.()) compareUI.close();
      if (dossierUI?.isOpen?.()) closePortJournal();
      const st = physics.getState();
      hud.openVoyagesDrawer(GRAND_VOYAGES, logbook.getActiveVoyageState(st.lat, st.lon));
    },
    closeDrawer: () => hud.closeDrawer(),
    dismissWelcome: () => hud.dismissWelcome(),
    getAudioStatus: () => ethnoAudio.getStatus(),
    getAudioContextState: () => voyageAudio.getAudioContextState(),
    isTouchDevice: () => Boolean(controls?.isTouchDevice?.()),
    getSpeechStatus: () => speechEngine.getStatus?.() || null,
    resetLogbook: () => {
      logbook.reset();
      globe.clearFogTrail();
      globe.updateVisitedSet(new Set());
      routeRenderer.syncRoute([]);
      routeRenderer.syncActiveVoyage(null, 0);
      lastRouteCount = 0;
      hud.updateBadgeCount(0, normalizedCountries.length, 0);
    }
  };
}

bootVoyageOdyssey().catch((err) => {
  console.error('[World Voyage Odyssey] Boot failed:', err);
  showBootError(err);
});

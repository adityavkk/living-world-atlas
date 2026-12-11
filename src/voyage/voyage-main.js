// World Voyage Odyssey — Main Application Integrator
// Wires Living World Atlas's 8K 3D GlobeEngine, 2D LOD LabelEngine, Real Ethnomusicology &
// Human/Kokoro-82M Speech Engines, and Museum-Grade Port/Arrival DossierUI with our
// 3-Craft Fleet (⛵ Caravel, 🎈 Hot-Air Balloon, ✈️ Twin-Float Seaplane), Spherical Physics,
// Curved-Horizon Follow Camera, Spatial World Sensor (988 landmarks + 78 physical features),
// Living Captain's Logbook, 5 Curated Grand Voyages, Ambient Soundscape & Minimalist Diegetic HUD.

import { GlobeEngine, haversineKm, compassBearing } from '../globe/globe-engine.js';
import { LabelEngine } from '../globe/label-engine.js';
import { EthnoAudioEngine } from '../audio/ethno-audio.js';
import { LanguageSpeechEngine } from '../audio/speech-engine.js';
import { DossierUI } from '../ui/dossier-ui.js';

import { VoyageCraftFleet } from './craft-models.js';
import { VoyagePhysics, DEFAULT_SPAWN } from './voyage-physics.js';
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

const SUN_MODE_CYCLE = ['daylight', 'realtime', 'night'];
const CRAFT_LABELS = {
  ship: 'Sailing Caravel',
  balloon: 'Hot-Air Balloon',
  plane: 'Explorer Seaplane'
};
const CRAFT_ICONS = {
  ship: '⛵',
  balloon: '🎈',
  plane: '✈️'
};
const TOUCH_HIT_CONE_PX = 30;
const VIEWPORT_REFLOW_DEBOUNCE_MS = 80;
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
 * Full-parity audio bridge around EthnoAudioEngine for DossierUI & MediaTheater
 * (real 53 recorded tracks, 27 microtonal scales, Guided Motif, live AnalyserNode).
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
      return playTraditional(country, opts && typeof opts === 'object' ? { loop: false, ...opts } : { loop: false });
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
    playSelectionChime: (country) => {
      ethnoAudio.unlock();
      return ethnoAudio.playSelectionChime(country);
    },
    playStampSound: () => {
      ethnoAudio.unlock();
      return ethnoAudio.playStampSound();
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

async function bootVoyageOdyssey() {
  const globeContainer = document.getElementById('globe-container');
  const labelCanvas = document.getElementById('label-canvas');
  const hudRoot = document.getElementById('voyage-hud');
  const drawerRoot = document.getElementById('voyage-drawer-root');
  const dossierRoot = document.getElementById('dossier-root');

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

  // 2. Runtime state
  let isReady = false;
  let currentSunMode = 'daylight';
  let fogOfWar = false;
  let muted = false;
  let currentDepth = 'navigator';
  let openPortIso2 = null;
  let lastVisitedCountry = null;
  let lastSense = null;
  let lastRouteCount = 0;
  let touchClimbDir = 0;
  let touchClimbUntilMs = 0;

  // Admin-1 detail cache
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

  // 4. Initialize 3D GlobeEngine (8K Earth, 60 FPS polar-cap aurora, parchment FoW, Natural Earth borders)
  const globe = new GlobeEngine(globeContainer, {
    countries: normalizedCountries,
    geoData
  });
  await globe.init();
  globe.setSunMode(currentSunMode);
  globe.setVoyageCloudStyle(true);

  const worldRefs = globe.getWorldRefs();
  const scene = worldRefs.scene;

  // 5. Initialize 2D Screen-Space LOD LabelEngine (78 physical features + nations + capitals + Admin-1)
  const labelEngine = new LabelEngine(labelCanvas, globe, normalizedCountries);

  // 6. Initialize Persistent Captain's Logbook & Grand Voyages
  const logbook = new VoyageLogbookStore();
  const routeRenderer = new VoyageRouteRenderer(globe);

  // Restore saved painted route & Fog-of-War trail if returning Captain
  if (logbook.routeSamples.length > 0) {
    routeRenderer.syncRoute(logbook.routeSamples);
    lastRouteCount = logbook.routeSamples.length;
    globe.revealFogTrailBatch(
      logbook.routeSamples.map((pt) => ({
        lat: pt.lat,
        lon: pt.lon,
        r: pt.craft === 'ship' ? 6.0 : 8.0
      }))
    );
  }
  if (logbook.visitedIso2.size > 0) {
    globe.updateVisitedSet(logbook.visitedIso2);
  }

  // Determine initial spawn (saved position or sunlit Atlantic / Strait of Gibraltar)
  const savedPos = logbook.lastPosition;
  const initialSpawn =
    savedPos && Number.isFinite(savedPos.lat) && Number.isFinite(savedPos.lon)
      ? {
          lat: savedPos.lat,
          lon: savedPos.lon,
          headingDeg: Number.isFinite(savedPos.headingDeg) ? savedPos.headingDeg : DEFAULT_SPAWN.headingDeg,
          craft: savedPos.craft || DEFAULT_SPAWN.craft
        }
      : { ...DEFAULT_SPAWN };

  // Reveal initial starting corridor on Fog-of-War canvas so toggling Fog immediately looks heroic!
  globe.revealFogTrailPoint(initialSpawn.lat, initialSpawn.lon, 7.2);

  // 7. Initialize Voyage Audio, Physics, 3D Craft Fleet, Follow Camera & World Sensor
  const voyageAudio = new VoyageAudio(ethnoAudio);

  let hud = null;
  let controls = null;
  let dossierUI = null;

  const physics = new VoyagePhysics(globe, {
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

  const craftFleet = new VoyageCraftFleet(scene);
  const voyageCamera = new VoyageCamera(globe);

  const worldSensor = new WorldSensor(globe, normalizedCountries, scene, {
    onSighting: (sighting) => {
      if (!sighting) return;
      // Suppress transient sightings while reading Port Journal or Welcome card
      if (dossierUI?.isOpen?.() || hud?.isWelcomeVisible?.()) return;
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
      if (dossierUI?.isOpen?.() || hud?.isWelcomeVisible?.()) return;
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

  // 8. Port / Arrival Journal Helpers (100% Real Verified Content!)
  function getViewportSize() {
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    const width = Math.max(1, Math.round(vv?.width || window.innerWidth || 1280));
    const height = Math.max(1, Math.round(vv?.height || window.innerHeight || 800));
    return { width, height };
  }

  function syncPortViewportLayout() {
    const isOpen = Boolean(dossierUI?.isOpen?.());
    const { width, height } = getViewportSize();
    voyageCamera.setDossierOpen(isOpen, width, height);
    if (isOpen && typeof dossierUI?.getSafeViewportRect === 'function') {
      labelEngine?.setSafeViewportRect?.(dossierUI.getSafeViewportRect());
    } else {
      labelEngine?.setSafeViewportRect?.(null);
    }
  }

  function applyCountryDetailAsync(country) {
    if (!country) return;
    const code = country.iso2;
    const reqId = ++detailRequestSeq;
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];
    const cached = admin1Cache.get(code);
    const immediateAdmin1 = cached && typeof cached.then !== 'function' ? cached : null;

    globe.setCountryDetail(code, { admin1: immediateAdmin1, landmarks });
    labelEngine.setCountryDetail(code, { admin1: immediateAdmin1, landmarks });
    if (immediateAdmin1) {
      dossierUI?.setAdmin1Data?.(code, immediateAdmin1);
    } else {
      loadAdmin1ForIso2(code).then((admin1) => {
        if (reqId !== detailRequestSeq || openPortIso2 !== code) return;
        globe.setCountryDetail(code, { admin1, landmarks });
        labelEngine.setCountryDetail(code, { admin1, landmarks });
        dossierUI?.setAdmin1Data?.(code, admin1);
      });
    }
  }

  function openPortJournal(
    country,
    { placeLabel = '', silent = false, previewOnly = false, reviewLogbook = false } = {}
  ) {
    if (!country || !country.iso2) return null;
    const code = String(country.iso2).toUpperCase();
    const fullCountry = countryByIso2.get(code) || country;
    const craftState = physics.getState();

    voyageAudio.unlock();
    ethnoAudio.unlock();
    // Stop any previous country's regional radio whisper, melody, or speech before opening
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    hud?.clearSighting?.();
    hud?.dismissWelcome?.();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();

    // Gently anchor craft and duck engine ambience so voices & real music shine crystal-clear
    physics.setAnchored(true);
    voyageAudio.setDucked(true);
    controls?.setPaused?.(true);

    // Honest read-only Atlas Preview for unvisited nations opened remotely from the Gazetteer:
    // NEVER stamp, record a visit, advance Grand Voyages, ripple, or play stamp chimes!
    if (previewOnly) {
      openPortIso2 = code;
      globe.selectCountry(code, { fly: false, prevIso2: null });
      labelEngine.setSelected(code);
      applyCountryDetailAsync(fullCountry);

      dossierUI.open(fullCountry, {
        depthTier: currentDepth,
        prevCountry: null,
        distanceKm: null,
        isVisited: false
      });

      const summary = logbook.getSummary();
      hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length);
      hud?.setDossierOpenUI?.(true, {
        mode: 'preview',
        country: fullCountry,
        craft: craftState.craft,
        craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
        craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
        isNewStamp: false,
        totalKm: Math.round(summary.totalKm)
      });

      syncPortViewportLayout();
      return fullCountry;
    }

    // Clean Logbook re-read for an already-stamped country while physically elsewhere:
    // Do NOT append a duplicate visit, overwrite lastVisitedCountry, or advance Grand Voyages!
    if (reviewLogbook) {
      openPortIso2 = code;
      globe.selectCountry(code, { fly: false, prevIso2: null });
      labelEngine.setSelected(code);
      applyCountryDetailAsync(fullCountry);

      dossierUI.open(fullCountry, {
        depthTier: currentDepth,
        prevCountry: null,
        distanceKm: null,
        isVisited: true
      });

      const summary = logbook.getSummary();
      hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length);
      hud?.setDossierOpenUI?.(true, {
        mode: 'logbook',
        country: fullCountry,
        craft: craftState.craft,
        craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
        craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
        isNewStamp: false,
        stampNumber: summary.visitedCount,
        totalKm: Math.round(summary.totalKm)
      });

      syncPortViewportLayout();
      return fullCountry;
    }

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
      globe.updateVisitedSet(logbook.visitedIso2);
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
      hud?.showStatusWhisper?.(
        `Reached ${doneName}! Next: ${nextName}`,
        '🧭'
      );
    }

    persistVoyageState();

    openPortIso2 = code;
    lastVisitedCountry = fullCountry;

    // Highlight country + Admin-1 + real 3D landmark pins on globe (without hijacking follow camera!)
    globe.selectCountry(code, { fly: false, prevIso2: null });
    labelEngine.setSelected(code);
    applyCountryDetailAsync(fullCountry);

    dossierUI.open(fullCountry, {
      depthTier: currentDepth,
      prevCountry,
      distanceKm: distFromPrev,
      isVisited: true,
      travelIcon: CRAFT_ICONS[craftState.craft] || '⛵'
    });

    const summary = logbook.getSummary();
    hud?.updateBadgeCount?.(summary.visitedCount, normalizedCountries.length);
    hud?.setDossierOpenUI?.(true, {
      mode: 'arrival',
      country: fullCountry,
      craft: craftState.craft,
      craftLabel: CRAFT_LABELS[craftState.craft] || 'Craft',
      craftIcon: CRAFT_ICONS[craftState.craft] || '⛵',
      isNewStamp,
      stampNumber: summary.visitedCount,
      totalKm: Math.round(summary.totalKm)
    });

    syncPortViewportLayout();
    return fullCountry;
  }

  function handlePortClosed() {
    openPortIso2 = null;
    globe.clearSelection();
    globe.clearCountryDetail();
    labelEngine.setSelected(null);
    labelEngine.clearCountryDetail?.();
    ethnoAudio.stopMelody();
    ethnoAudio.stop?.();
    speechEngine.stop();
    physics.setAnchored(false);
    voyageAudio.setDucked(false);
    controls?.setPaused?.(hud?.isDrawerOpen?.() || false);
    hud?.setDossierOpenUI?.(false, null);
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

  function dockAndExplore(overrideCountry = null) {
    voyageAudio.unlock();
    ethnoAudio.unlock();

    if (dossierUI?.isOpen?.() && !overrideCountry) {
      closePortJournal();
      return null;
    }

    const candidate =
      overrideCountry ||
      lastSense?.dockableCountry ||
      lastSense?.nearbyPort?.country ||
      lastSense?.currentCountry ||
      null;

    if (!candidate) {
      hud?.showStatusWhisper?.(
        'Open ocean — steer toward any coastline or switch to ✈️ Seaplane to cross continents',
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

  function selectCraft(craftId, { silent = false } = {}) {
    const id = String(craftId || '').toLowerCase();
    if (id !== 'ship' && id !== 'balloon' && id !== 'plane') return physics.getState().craft;
    voyageAudio.unlock();
    const prev = physics.getState().craft;
    physics.setCraft(id);
    persistVoyageState();
    if (prev !== id && !silent) {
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
    return currentSunMode;
  }

  function cycleSunMode() {
    const idx = SUN_MODE_CYCLE.indexOf(currentSunMode);
    const next = SUN_MODE_CYCLE[(idx + 1) % SUN_MODE_CYCLE.length];
    return setSunMode(next);
  }

  function setFogOfWar(enabled) {
    fogOfWar = Boolean(enabled);
    globe.setFogOfWar(fogOfWar, logbook.visitedIso2);
    const st = physics.getState();
    globe.revealFogTrailPoint(st.lat, st.lon, st.craft === 'ship' ? 6.5 : 8.5);
    hud?.setFogUI?.(fogOfWar);
    return fogOfWar;
  }

  function toggleMute() {
    muted = !muted;
    voyageAudio.setMuted(muted);
    ethnoAudio.setMuted(muted);
    speechEngine.setMuted(muted);
    hud?.setMuteUI?.(muted);
    return muted;
  }

  function setCameraMode(mode) {
    voyageCamera.setMode(mode);
    hud?.setCameraModeUI?.(voyageCamera.getMode());
    return voyageCamera.getMode();
  }

  function toggleCameraMode() {
    voyageCamera.toggleMode();
    hud?.setCameraModeUI?.(voyageCamera.getMode());
    return voyageCamera.getMode();
  }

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
    if (dossierUI?.isOpen?.()) closePortJournal();
    if (hud?.isDrawerOpen?.()) hud.closeDrawer();

    logbook.startVoyage(voyage.id);
    const firstStop = voyage.stops[0];
    const nextStop = voyage.stops[1] || firstStop;
    const craft = voyage.recommendedCraft || 'ship';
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
    hud?.setCameraModeUI?.('follow');
    persistVoyageState();

    // Set smooth autopilot course toward the first stop if spawning offshore, or let player sail!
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

    // Sample up to ~120 evenly-spaced coastline vertices around the country's own borders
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

    // Refine top candidates with 4-point maritime border clearance so ship stays firmly in own waters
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
    physics.setAutopilotTarget(lat, lon, label);
    const st = physics.getState();
    const distKm = Math.round(haversineKm(st.lat, st.lon, lat, lon));
    const brg = compassBearing(st.lat, st.lon, lat, lon);
    hud?.showStatusWhisper?.(
      label ? `Course set: ${label} · ${distKm.toLocaleString('en-US')} km ${brg.cardinal}` : `Course set · ${distKm.toLocaleString('en-US')} km ${brg.cardinal}`,
      '🧭'
    );
  }

  // 9. Initialize Museum-Grade Port / Arrival Journal (DossierUI)
  dossierUI = new DossierUI(dossierRoot, {
    flagsMap,
    geoData,
    ethnoAudio: audioBridge,
    speechEngine,
    countries: normalizedCountries,
    onSelectNeighbor: (iso2) => {
      const code = String(iso2 || '').toUpperCase();
      const target = countryByIso2.get(code);
      if (!target) return;
      steerCourseToTarget(target.lat, target.lon, target.name);
    },
    onSelectLandmark: (landmark, index) => {
      if (!landmark) return;
      dossierUI?.setActiveLandmark?.(Number.isFinite(index) ? index : -1);
      labelEngine?.setSelectedLandmark?.(landmark);
      globe?.focusLandmark?.(landmark, { fly: false, notify: false });
      const lmName = landmark.name || 'Landmark';
      hud?.showStatusWhisper?.(`Landmark spotlight: ${lmName}`, '📍');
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
    }
  });

  // 10. Initialize Minimalist Diegetic HUD & Captain's Logbook / Grand Voyages Drawers
  hud = new VoyageHUD({
    hudRoot,
    drawerRoot,
    flagsMap,
    countries: normalizedCountries,
    callbacks: {
      onSelectCraft: (craftId) => selectCraft(craftId),
      onDockOrExplore: () => dockAndExplore(),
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
      onOpenLogbook: () => {
        voyageAudio.unlock();
        hud?.dismissWelcome?.();
        if (dossierUI?.isOpen?.()) closePortJournal();
        hud.openLogbook(logbook.getSummary(), countryByIso2);
      },
      onOpenVoyages: () => {
        voyageAudio.unlock();
        hud?.dismissWelcome?.();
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
      onDrawerStateChange: (isOpen) => {
        controls?.setPaused?.(isOpen || Boolean(dossierUI?.isOpen?.()));
        voyageAudio.setDucked(isOpen || Boolean(dossierUI?.isOpen?.()));
      }
    }
  });

  hud.setSunModeUI(currentSunMode);
  hud.setFogUI(fogOfWar);
  hud.setMuteUI(muted);
  hud.setCameraModeUI(voyageCamera.getMode());
  hud.updateBadgeCount(logbook.visitedIso2.size, normalizedCountries.length);

  // 11. Initialize Unified Desktop & iPad Touch Controls
  const canvasEl = worldRefs.renderer?.domElement || globeContainer;
  controls = new VoyageControls(canvasEl, {
    onSelectCraft: (craftId) => {
      hud?.dismissWelcome?.();
      selectCraft(craftId);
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
        if (dossierUI?.isOpen?.()) closePortJournal();
        hud.openLogbook(logbook.getSummary(), countryByIso2);
      }
    },
    onToggleVoyages: () => {
      if (hud?.isDrawerOpen?.()) {
        hud.closeDrawer();
      } else {
        hud?.dismissWelcome?.();
        if (dossierUI?.isOpen?.()) closePortJournal();
        const st = physics.getState();
        hud.openVoyagesDrawer(GRAND_VOYAGES, logbook.getActiveVoyageState(st.lat, st.lon));
      }
    },
    onToggleMute: () => toggleMute(),
    onEscape: () => {
      if (hud?.isWelcomeVisible?.()) {
        hud.dismissWelcome();
        return;
      }
      if (hud?.isDrawerOpen?.()) {
        hud.closeDrawer();
        return;
      }
      if (dossierUI?.isOpen?.()) {
        closePortJournal();
        return;
      }
      if (physics.getState().autopilot?.active) {
        physics.clearAutopilot();
        hud?.showStatusWhisper?.('Autopilot cleared', '🧭');
      }
    },
    onGlobeTap: (clientX, clientY, meta = {}) => {
      voyageAudio.unlock();
      ethnoAudio.unlock();
      if (hud?.isWelcomeVisible?.()) {
        hud.dismissWelcome();
        return;
      }
      if (dossierUI?.isOpen?.() || hud?.isDrawerOpen?.()) return;

      const isTouchTap = Boolean(meta?.isTouch || controls?.isTouchDevice?.());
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
            let snapToCenter = !hit || (Number.isFinite(snappedCountry.area) && snappedCountry.area <= 30000);
            if (!snapToCenter && Number.isFinite(cLat) && Number.isFinite(cLon) && typeof globe.projectLatLon === 'function') {
              const cProj = globe.projectLatLon(cLat, cLon);
              if (cProj && cProj.visible && Math.hypot(cProj.x - localX, cProj.y - localY) <= TOUCH_HIT_CONE_PX) {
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
    onOrbitDrag: (dx, dy) => {
      voyageCamera.applyOrbitDrag(dx, dy);
    },
    onZoom: (ratio) => {
      voyageCamera.applyZoomFactor(ratio);
      hud?.setCameraModeUI?.(voyageCamera.getMode());
    },
    onFirstInteraction: () => {
      voyageAudio.unlock();
      ethnoAudio.unlock();
    },
    onRudderVisibilityChange: (visible) => {
      hud?.setRudderVisible?.(visible);
    }
  });

  const { rudderEl, puckEl } = hud.getRudderElements();
  if (rudderEl) {
    controls.bindRudderElement(rudderEl, puckEl);
    hud.setRudderVisible(controls.isRudderVisible());
  }

  // 12. Sync Initial Frame Pose Immediately (Zero Flash!)
  const initState = physics.getState();
  voyageCamera.update(initState, 0.016, { immediate: true });
  const initSunDir = globe.getSunDirection();
  craftFleet.update(initState, 0.016, 0, initSunDir, globe.camDist, globe.getDaylightBoost());
  worldSensor.setBeaconsVisible(!hud.isWelcomeVisible() && !dossierUI.isOpen());
  lastSense = worldSensor.update(initState, 0);
  hud.updateTelemetry(initState, lastSense, logbook.getActiveVoyageState(initState.lat, initState.lon));

  // 13. Master Lockstep 60 FPS Simulation & Render Hook
  let lastVoyageCheckMs = 0;
  let lastSaveCheckMs = 0;

  globe.setExternalFrameHook((dt, elapsedSec, nowMs) => {
    const camHeading = voyageCamera.getCameraForwardHeadingDeg(physics.getState());
    const input = controls.getInput(camHeading);

    // Apply touch balloon altitude pulse if pressed
    if (touchClimbDir !== 0 && nowMs <= touchClimbUntilMs) {
      input.climb = touchClimbDir;
    } else if (touchClimbDir !== 0 && nowMs > touchClimbUntilMs) {
      touchClimbDir = 0;
    }

    // Pressing any movement control dismisses Welcome Card immediately so players sail effortlessly!
    if (input.hasManualInput && hud?.isWelcomeVisible?.()) {
      hud.dismissWelcome();
    }

    // 1. Step spherical craft physics
    const { state, deltaKm } = physics.step(dt, input, elapsedSec);

    // 2. Log distance, painted route ribbon & live Parchment Fog-of-War trail
    if (deltaKm > 0.001) {
      logbook.addDistance(state.craft, deltaKm);
      logbook.recordRoutePoint(state.lat, state.lon, state.craft, state.headingDeg);
      if (logbook.routeSamples.length !== lastRouteCount) {
        lastRouteCount = logbook.routeSamples.length;
        routeRenderer.syncRoute(logbook.routeSamples);
      }
      const fogRadius = state.craft === 'ship' ? 6.0 : state.craft === 'balloon' ? 7.8 : 8.8;
      globe.revealFogTrailPoint(state.lat, state.lon, fogRadius);
    }

    // 3. Update curved-horizon 3rd-person follow / orbital camera
    voyageCamera.update(state, dt);

    // 4. Update 3D craft models, billowing sails, propeller, burner glow, wakes & contrails
    const sunDir = globe.getSunDirection();
    craftFleet.update(state, dt, elapsedSec, sunDir, globe.camDist, globe.getDaylightBoost());

    // 5. Update spatial world sensor (988 landmarks, 78 physical features, 3D horizon beacons)
    // Keep horizon beacons hidden during Welcome card and while Port Journal displays country landmark pins
    worldSensor.setBeaconsVisible(!hud.isWelcomeVisible() && !dossierUI.isOpen());
    lastSense = worldSensor.update(state, elapsedSec);
    hud?.updateActiveSighting?.(state);

    // 6. Animate 3D route & Grand Voyage next-stop horizon beacon
    routeRenderer.update(elapsedSec, globe.camDist);

    // Check proximity arrival for active Grand Voyage stops (every ~400ms)
    if (logbook.activeVoyageId && nowMs - lastVoyageCheckMs > 400) {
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
        hud?.showStatusWhisper?.(
          `Reached ${doneName}! Next: ${nextName}`,
          '🧭'
        );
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
    hud.updateTelemetry(state, lastSense, activeVoyageState);
  });

  // Smooth debounced viewport reflow for iPad orientationchange & visualViewport keyboard resizes
  let viewportReflowTimer = null;
  let viewportReflowRaf = null;

  function performViewportReflow() {
    globe.resize?.();
    labelEngine?.resize?.();
    syncPortViewportLayout();
    voyageCamera.update(physics.getState(), 0.016, { immediate: true });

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

  // 14. Clean Inspection & Playtest Handle (for automated CDP & Opus 5.5 verification)
  window.__voyageApp = {
    isReady: () => isReady,
    getState: () => ({ ...physics.getState() }),
    getSense: () => lastSense,
    getCameraState: () => ({
      ...globe.getCameraState(),
      mode: voyageCamera.getMode(),
      zoomLevel: voyageCamera.getZoomLevel(),
      camPosLen: globe.camera ? globe.camera.position.length() : 0
    }),
    getFps: () => globe.fps,
    getCountriesCount: () => normalizedCountries.length,
    getLandmarksCount: () => worldSensor.getAllLandmarksCount(),
    getLogbookSummary: () => logbook.getSummary(),
    getGrandVoyages: () => GRAND_VOYAGES,
    setCraft: (id) => selectCraft(id),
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
    stepSimulation: (frames = 30, inputOverride = { throttle: 1, steer: 0, climb: 0, boost: false }) => {
      const dt = 1 / 60;
      let totalDeltaKm = 0;
      const baseT = performance.now() * 0.001;
      for (let i = 0; i < frames; i++) {
        const res = physics.step(dt, inputOverride, baseT + i * dt);
        totalDeltaKm += res.deltaKm;
        if (res.deltaKm > 0.001) {
          logbook.addDistance(res.state.craft, res.deltaKm);
          logbook.recordRoutePoint(res.state.lat, res.state.lon, res.state.craft, res.state.headingDeg);
          globe.revealFogTrailPoint(res.state.lat, res.state.lon, res.state.craft === 'ship' ? 6.0 : 8.2);
        }
        voyageCamera.update(res.state, dt);
        craftFleet.update(res.state, dt, baseT + i * dt, globe.getSunDirection(), globe.camDist, globe.getDaylightBoost());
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
        opts && (opts.previewOnly !== undefined || opts.reviewLogbook !== undefined || opts.forceStamp)
      );
      if (hasExplicitMode) {
        return openPortJournal(c, opts);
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
      if (dossierUI?.isOpen?.()) closePortJournal();
      hud.openLogbook(logbook.getSummary(), countryByIso2);
    },
    openVoyages: () => {
      hud.dismissWelcome();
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
      hud.updateBadgeCount(0, normalizedCountries.length);
    }
  };
}

bootVoyageOdyssey().catch((err) => {
  console.error('[World Voyage Odyssey] Boot failed:', err);
  showBootError(err);
});

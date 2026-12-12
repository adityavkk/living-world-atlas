/**
 * World Voyage Odyssey — Minimalist Diegetic HUD & Expedition Drawers
 * Zero per-frame innerHTML thrashing: DOM-pooled 60 FPS telemetry updates,
 * GPU-composited scrolling compass tape, horizon sightings, port arrival ribbon,
 * Captain's Logbook, and Grand Voyages slide-over drawers.
 */

import { searchKey, placeIndex, findPlaces, navigateResults, createPlaceSearch } from '../ui/place-search.js';

const COMPASS_PX_PER_DEG = 2.4;
const COMPASS_MIN_DEG = -180;
const COMPASS_MAX_DEG = 540;
const COMPASS_STEP_DEG = 15;
const SIGHTING_DURATION_MS = 4500;
const SIGHTING_DEDUPE_MS = 18000;
const SIGHTING_MIN_GAP_MS = 2200;
const POINTER_CLICK_SUPPRESS_MS = 500;
const CRAFT_CLICK_SUPPRESS_MS = 500;
const KM_TO_NM = 0.539957;
const EARTH_RADIUS_KM = 6371;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

const CRAFT_META = {
  ship: {
    id: 'ship',
    icon: '⛵',
    name: 'Caravel',
    shortLabel: 'Caravel',
    actionIcon: '⚓',
    actionLabel: 'Drop Anchor',
  },
  balloon: {
    id: 'balloon',
    icon: '🎈',
    name: 'Montgolfier Balloon',
    shortLabel: 'Balloon',
    actionIcon: '🎈',
    actionLabel: 'Descend & Explore',
  },
  plane: {
    id: 'plane',
    icon: '✈️',
    name: 'Explorer Seaplane',
    shortLabel: 'Seaplane',
    actionIcon: '✈️',
    actionLabel: 'Touch Down',
  },
  satellite: {
    id: 'satellite',
    icon: '🛰️',
    name: 'Orbital Satellite',
    shortLabel: 'Satellite',
    actionIcon: '🛰️',
    actionLabel: 'Scan Nation',
  },
};

const LANDLOCKED_ISO2 = new Set([
  'AD', 'AF', 'AM', 'AT', 'AZ', 'BF', 'BI', 'BO', 'BT', 'BW',
  'BY', 'CF', 'CH', 'CZ', 'ET', 'HU', 'KG', 'KZ', 'LA', 'LI',
  'LS', 'LU', 'MD', 'MK', 'ML', 'MN', 'MW', 'NE', 'NP', 'PY',
  'RS', 'RW', 'SK', 'SM', 'SS', 'SZ', 'TD', 'TJ', 'TM', 'UG',
  'UZ', 'VA', 'XK', 'ZM', 'ZW',
]);

const DEFAULT_LENS_CONFIGS = {
  satellite: {
    id: 'satellite',
    label: 'Earth',
    icon: '🌍',
    description: 'Physically lit NASA Blue & Black Marble Earth with clouds and relief.',
    legend: [],
  },
  political: {
    id: 'political',
    label: 'Political',
    icon: '🗺️',
    description: 'Sovereign nations shaded in harmonious cartographic palettes.',
    legend: [
      { id: 'sovereign', color: '#d7b278', label: 'Sovereign Nations' },
      { id: 'neighbors', color: '#7ea88f', label: 'Adjacent Territories' },
      { id: 'maritime', color: '#78b4af', label: 'Island & Microstate Pins' },
      { id: 'disputed', color: '#8c96a6', label: 'Disputed Territory', pattern: 'disputed' },
    ],
  },
  biomes: {
    id: 'biomes',
    label: 'Biomes',
    icon: '🌿',
    description: 'Earth’s major ecological zones from tropical rainforests to polar tundra.',
    legend: [
      { color: '#1b9967', label: 'Tropical Forest' },
      { color: '#e0a951', label: 'Desert & Arid' },
      { color: '#c4b049', label: 'Savanna & Steppe' },
      { color: '#58b368', label: 'Temperate' },
      { color: '#2b7a78', label: 'Boreal Taiga' },
      { color: '#7db7d6', label: 'Alpine & Polar' },
      { color: '#38d9c0', label: 'Island & Coastal' },
    ],
  },
  languages: {
    id: 'languages',
    label: 'Languages',
    icon: '🗣️',
    description: 'Primary linguistic macro-families spoken across sovereign nations.',
    legend: [
      { color: '#6ca2ff', label: 'Indo-European' },
      { color: '#eb6c59', label: 'Sino-Tibetan & Asian' },
      { color: '#efb04a', label: 'Afroasiatic' },
      { color: '#43c89f', label: 'Niger-Congo' },
      { color: '#46cae8', label: 'Austronesian' },
      { color: '#c684f5', label: 'Turkic, Uralic & Other' },
    ],
  },
  music: {
    id: 'music',
    label: 'Music',
    icon: '🎵',
    description: 'Global ethnomusicological regions, modal scales, and instrument traditions.',
    legend: [
      { color: '#f29e4c', label: 'South Asian Raga' },
      { color: '#e76f51', label: 'Middle East Maqam' },
      { color: '#e9c46a', label: 'East Asian Pentatonic' },
      { color: '#2a9d8f', label: 'Gamelan & Oceanic' },
      { color: '#f4a261', label: 'African Polyrhythm' },
      { color: '#6ca2ff', label: 'European & Celtic' },
      { color: '#d972a6', label: 'Americas & Andean' },
    ],
  },
  timezones: {
    id: 'timezones',
    label: 'Time Zones',
    icon: '🕒',
    description: 'Real political country UTC offsets shaded across 15° ocean meridian bands.',
    legend: [
      { color: '#e5b869', label: 'Prime Meridian (UTC 0)' },
      { color: '#b86b99', label: 'Half-Hour Offsets (e.g. UTC+5:30)' },
      { color: '#4f86b5', label: 'UTC ±1 / ±7' },
      { color: '#52a38a', label: 'UTC ±2 / ±8' },
      { color: '#c97b63', label: 'UTC ±3 / ±9' },
      { color: '#7c6fb0', label: 'UTC ±4 / ±10' },
      { color: '#4998a8', label: 'UTC ±5 / ±11' },
      { color: '#8aa364', label: 'UTC ±6 / ±12' },
    ],
  },
};

const CHALLENGE_LAUNCH_CARDS = [
  {
    kind: 'daily',
    icon: '☀️',
    badge: 'Daily Puzzle',
    title: 'Daily Challenge',
    desc: 'Test your global instinct with today’s fresh cultural, musical, and cartographic clues across Living Earth.',
    cta: 'Play Today’s Challenge',
  },
  {
    kind: 'mystery',
    icon: '🕵️',
    badge: 'Deduction',
    title: 'Mystery Country',
    desc: 'Uncover a hidden nation from progressive hints — language family, music tradition, hemisphere, and landmarks.',
    cta: 'Start Mystery Hunt',
  },
  {
    kind: 'borderhop',
    icon: '🧭',
    badge: 'Route Puzzle',
    title: 'Border Hop',
    desc: 'Chart an overland chain of neighboring countries connecting two distant capitals in as few hops as possible.',
    cta: 'Launch Border Hop',
  },
  {
    kind: 'expeditions',
    icon: '🌍',
    badge: '6 Story Routes',
    title: '6 Voyager Expeditions',
    desc: 'Follow six curated thematic expeditions across ancient civilizations, island arcs, mountain ranges, and musical heritage.',
    cta: 'Browse Expeditions',
  },
  {
    kind: 'compare',
    icon: '⚖️',
    badge: 'Side by Side',
    title: 'Compare Two Nations',
    desc: 'Place any two countries side by side across scale, population, languages, traditional instruments, and landmarks.',
    cta: 'Open Nation Compare',
  },
];

const SUN_MODES = {
  daylight: { icon: '☀️', label: 'Daylight', title: 'Lighting: Daylight (Press D to cycle)' },
  realtime: { icon: '🌅', label: 'Live Sun', title: 'Lighting: Live Solar Twilight (Press D to cycle)' },
  live: { icon: '🌅', label: 'Live Sun', title: 'Lighting: Live Solar Twilight (Press D to cycle)' },
  night: { icon: '🌙', label: 'Night & Aurora', title: 'Lighting: Starlit Night & Aurora (Press D to cycle)' },
};

const CARDINAL_LABELS = {
  0: 'N',
  45: 'NE',
  90: 'E',
  135: 'SE',
  180: 'S',
  225: 'SW',
  270: 'W',
  315: 'NW',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeDeg(deg) {
  const n = Number(deg);
  if (!Number.isFinite(n)) return 0;
  return ((n % 360) + 360) % 360;
}

function degToCardinal(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(normalizeDeg(deg) / 45) % 8;
  return dirs[idx];
}

function geoDistAndCardinal(lat1, lon1, lat2, lon2) {
  const phi1 = lat1 * DEG2RAD;
  const phi2 = lat2 * DEG2RAD;
  const dPhi = (lat2 - lat1) * DEG2RAD;
  const dLambda = (lon2 - lon1) * DEG2RAD;
  const sinDPhi = Math.sin(dPhi * 0.5);
  const sinDLam = Math.sin(dLambda * 0.5);
  const a = sinDPhi * sinDPhi + Math.cos(phi1) * Math.cos(phi2) * sinDLam * sinDLam;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
  const distanceKm = Math.round(EARTH_RADIUS_KM * c);

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const bearingDeg = normalizeDeg(Math.atan2(y, x) * RAD2DEG);
  return { distanceKm, bearingDeg, cardinal: degToCardinal(bearingDeg) };
}

function formatHeadingText(deg) {
  const norm = normalizeDeg(deg);
  const rounded = Math.round(norm) % 360;
  return `${String(rounded).padStart(3, '0')}° ${degToCardinal(rounded)}`;
}

function formatCoord(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return 'Living Earth';
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(1)}°${ns}, ${Math.abs(lon).toFixed(1)}°${ew}`;
}

function formatNumber(val) {
  const n = Math.round(Number(val) || 0);
  return n.toLocaleString('en-US');
}

function inferWindBelt(lat) {
  const a = Math.abs(Number(lat) || 0);
  if (a < 5) return 'Equatorial Doldrums';
  if (a < 30) return lat >= 0 ? 'NE Trade Winds' : 'SE Trade Winds';
  if (a < 35) return 'Horse Latitudes';
  if (a < 60) return a >= 40 && lat < 0 ? 'Roaring Forties' : 'Prevailing Westerlies';
  return 'Polar Easterlies';
}

function renderFlagImg(flagsMap, iso2, alt = '') {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
  const trimmed = raw.trim();
  if (trimmed.startsWith('<svg')) {
    return trimmed;
  }
  if (trimmed.startsWith('data:image/')) {
    return `<img src="${escapeHtml(trimmed)}" alt="${escapeHtml(alt || code)} flag" class="v-flag-img" decoding="async" />`;
  }
  const safeCode = escapeHtml(code || '••');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${safeCode}</text></svg>`;
}

function buildCountriesMap(countries) {
  const map = new Map();
  if (!countries) return map;
  if (countries instanceof Map) {
    for (const [k, v] of countries.entries()) {
      const iso = String(v?.iso2 || k || '').toUpperCase();
      if (iso) map.set(iso, v);
    }
    return map;
  }
  if (Array.isArray(countries)) {
    for (const c of countries) {
      const iso = String(c?.iso2 || '').toUpperCase();
      if (iso) map.set(iso, c);
    }
    return map;
  }
  if (typeof countries === 'object') {
    for (const [k, v] of Object.entries(countries)) {
      const iso = String(v?.iso2 || k || '').toUpperCase();
      if (iso) map.set(iso, v);
    }
  }
  return map;
}

function buildCompassTapeMarkup() {
  const parts = [];
  for (let deg = COMPASS_MIN_DEG; deg <= COMPASS_MAX_DEG; deg += COMPASS_STEP_DEG) {
    const leftPx = ((deg - COMPASS_MIN_DEG) * COMPASS_PX_PER_DEG).toFixed(1);
    const norm = ((deg % 360) + 360) % 360;
    const label = CARDINAL_LABELS[norm] || '';
    const isNorth = norm === 0;
    const isMajor = norm % 90 === 0;
    const isInter = !isMajor && norm % 45 === 0;
    const cls = isNorth
      ? 'v-compass-tick is-major is-north'
      : isMajor
        ? 'v-compass-tick is-major'
        : isInter
          ? 'v-compass-tick is-inter'
          : 'v-compass-tick';
    parts.push(
      `<div class="${cls}" style="left:${leftPx}px">` +
        `<span class="v-tick-mark"></span>` +
        (label ? `<span class="v-tick-label">${label}</span>` : '') +
      `</div>`
    );
  }
  return parts.join('');
}

function getExplorerRank(visitedCount, totalKm) {
  if (visitedCount >= 100 || totalKm >= 120000) return 'Grand Circumnavigator';
  if (visitedCount >= 40 || totalKm >= 50000) return 'Master Cartographer';
  if (visitedCount >= 15 || totalKm >= 18000) return 'Ocean Wayfarer';
  if (visitedCount >= 5 || totalKm >= 5000) return 'Horizon Navigator';
  if (visitedCount >= 1 || totalKm >= 500) return 'Chart Apprentice';
  return 'Harbor Voyager';
}

export class VoyageHUD {
  constructor({ hudRoot, drawerRoot, flagsMap = {}, countries = [], lensConfigs = null, admin1Index = null, callbacks = {} } = {}) {
    this._hudRoot = hudRoot || document.getElementById('voyage-hud');
    this._drawerRoot = drawerRoot || document.getElementById('voyage-drawer-root');
    this._flagsMap = flagsMap || {};
    this._countriesByIso = buildCountriesMap(countries);
    this._lensConfigs = { ...DEFAULT_LENS_CONFIGS, ...(lensConfigs && typeof lensConfigs === 'object' ? lensConfigs : {}) };
    this._callbacks = callbacks || {};

    this._compassHalfW = 100;
    this._resizeObserver = null;
    this._disposed = false;

    // UI states
    this._welcomeVisible = true;
    this._drawerOpen = false;
    this._drawerKind = null; // 'logbook' | 'voyages'
    this._logbookTab = 'overview';
    this._voyagesTab = 'voyages'; // 'voyages' | 'challenges'
    this._gazetteerQuery = '';
    this._dossierOpen = false;
    this._dossierCountryIso2 = null;
    this._activeLens = 'satellite';
    this._radioEnabled = false;
    this._lastRadioCountry = '';
    this._rudderVisible = Boolean(
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)')?.matches || (navigator.maxTouchPoints || 0) > 0)
    );

    // Unified 3,758-region search index (lazy-loaded on first search or supplied)
    this._admin1Index = [];
    this._admin1Loading = false;
    this._admin1Loaded = false;
    if (admin1Index) {
      this.setAdmin1Index(admin1Index);
    }

    // Cached state for Logbook/Voyages reopening & 60 FPS diffing
    this._lastLogbook = null;
    this._lastVoyagesList = [];
    this._lastActiveVoyage = null;
    this._completedVoyagesSet = new Set();
    this._activeNextStop = null;
    this._totalCountries = this._countriesByIso.size || 197;
    this._visitedCount = 0;

    // Frame-level diff caches (zero DOM thrashing at 60 FPS)
    this._lastTapeX = null;
    this._lastHeadingText = '';
    this._lastWindDeg = null;
    this._lastWindSpeedText = '';
    this._lastWindTitle = '';
    this._lastLocationText = '';
    this._lastCraftId = 'ship';
    this._lastTelemPrimary = '';
    this._lastTelemSub = '';
    this._lastArrivalKey = '';
    this._lastArrivalIso2 = null;
    this._lastTrackerKey = '';
    this._trackerVisible = false;

    // Sighting whisper rate-limiting & live directional validation
    this._sightingTimer = null;
    this._activeSighting = null;
    this._seenSightings = new Map();
    this._lastSightingShownAt = 0;

    // Balloon climb-hold interval
    this._climbHoldTimer = null;
    this._climbHoldBtn = null;

    // Zero-latency touch/pen pointerdown deduplication (category-wide craft lock + actionKey map)
    this._suppressCraftClicksUntil = 0;
    this._suppressedClickMap = new Map();

    // Portrait bottom-sheet swipe & visualViewport keyboard state
    this._drawerEl = null;
    this._sheetExpanded = false;
    this._drawerDrag = null;

    this._el = {};

    this._mountHUD();
    this._bindEvents();
    this._observeCompassWidth();
    this.setRudderVisible(this._rudderVisible);
    this.setLensUI('satellite');
    this.updateBadgeCount(0, this._totalCountries);
    if (document.body) {
      document.body.classList.add('voyage-welcome-open');
      document.body.classList.remove('is-satellite-mode', 'voyage-drawer-open');
    }
  }

  _mountHUD() {
    if (!this._hudRoot) return;

    const compassTicks = buildCompassTapeMarkup();
    this._hudRoot.innerHTML = `
      <header class="v-topbar" data-role="topbar" role="banner" aria-label="World Voyage Odyssey Navigation Bar">
        <div class="v-top-left">
          <button type="button" class="v-icon-btn" data-action="cycle-sun" title="Lighting: Daylight (Press D)" aria-label="Cycle daylight, twilight, and night">
            <span class="v-btn-icon" data-role="sun-icon" aria-hidden="true">☀️</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="toggle-fog" aria-pressed="false" title="Parchment Fog-of-War (Press F)" aria-label="Toggle Parchment Fog-of-War">
            <span class="v-btn-icon" aria-hidden="true">🗺️</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="toggle-mute" aria-pressed="false" title="Mute / Unmute Ambient Audio (Press M)" aria-label="Toggle audio mute">
            <span class="v-btn-icon" data-role="mute-icon" aria-hidden="true">🔊</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="open-search" title="Find a place (/)" aria-label="Find a country, landmark or region" aria-keyshortcuts="/">
            <span class="v-btn-icon" aria-hidden="true">🔍</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="toggle-rudder" aria-pressed="false" title="Toggle Virtual Brass Rudder" aria-label="Toggle virtual touch rudder">
            <span class="v-btn-icon" aria-hidden="true">☸️</span>
          </button>
        </div>

        <div class="v-compass-bar" aria-label="Compass and Location">
          <div class="v-compass-top">
            <span class="v-heading-readout" data-role="heading">078° E</span>
            <div class="v-compass-viewport" data-role="compass-viewport" aria-hidden="true">
              <div class="v-compass-lubber"></div>
              <div class="v-compass-tape" data-role="compass-tape">${compassTicks}</div>
            </div>
            <div class="v-wind-chip" data-role="wind-chip" title="Live Planetary Winds">
              <span class="v-wind-arrow" data-role="wind-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <path d="M8 2 L12.2 12.8 L8 10.2 L3.8 12.8 Z" fill="currentColor"/>
                </svg>
              </span>
              <span data-role="wind-speed">12kt</span>
            </div>
          </div>
          <div class="v-location-line" data-role="location">Strait of Gibraltar · Living Earth</div>
        </div>

        <div class="v-top-right">
          <button type="button" class="v-pill-btn" data-action="open-logbook" title="Captain's Logbook (Press L)" aria-label="Open Captain's Logbook">
            <span class="v-btn-icon" aria-hidden="true">📖</span>
            <span class="v-btn-label">Logbook</span>
            <span class="v-badge-pill" data-role="badge-count">0/197</span>
          </button>
          <button type="button" class="v-pill-btn" data-action="open-voyages" title="Grand Voyages &amp; Challenges (Press G)" aria-label="Open Grand Voyages and Challenges">
            <span class="v-btn-icon" aria-hidden="true">🧭</span>
            <span class="v-btn-label">Voyages</span>
          </button>
        </div>
      </header>

      <div class="v-orbital-strip" data-role="orbital-strip" role="toolbar" aria-label="Orbital Data Lenses and Instruments">
        <div class="v-orbital-group v-orbital-lenses" role="group" aria-label="Planetary Data Lenses">
          <button type="button" class="v-orbital-btn is-active" data-lens="satellite" aria-pressed="true" title="Natural Satellite Earth">
            <span class="v-orbital-icon" aria-hidden="true">🌍</span>
            <span class="v-orbital-label">Earth</span>
          </button>
          <button type="button" class="v-orbital-btn" data-lens="political" aria-pressed="false" title="Political Borders Lens">
            <span class="v-orbital-icon" aria-hidden="true">🗺️</span>
            <span class="v-orbital-label">Political</span>
          </button>
          <button type="button" class="v-orbital-btn" data-lens="languages" aria-pressed="false" title="World Languages Lens">
            <span class="v-orbital-icon" aria-hidden="true">🗣️</span>
            <span class="v-orbital-label">Languages</span>
          </button>
          <button type="button" class="v-orbital-btn" data-lens="music" aria-pressed="false" title="World Music Traditions Lens">
            <span class="v-orbital-icon" aria-hidden="true">🎵</span>
            <span class="v-orbital-label">Music</span>
          </button>
          <button type="button" class="v-orbital-btn" data-lens="timezones" aria-pressed="false" title="Global Time Zones Lens">
            <span class="v-orbital-icon" aria-hidden="true">🕒</span>
            <span class="v-orbital-label">Time</span>
          </button>
        </div>
        <span class="v-orbital-sep" aria-hidden="true"></span>
        <div class="v-orbital-group v-orbital-tools" role="group" aria-label="Orbital Instruments">
          <button type="button" class="v-orbital-btn" data-action="open-compare" title="Compare Two Nations side by side">
            <span class="v-orbital-icon" aria-hidden="true">⚖️</span>
            <span class="v-orbital-label">Compare</span>
          </button>
          <button type="button" class="v-orbital-btn" data-action="toggle-radio" aria-pressed="false" title="World Radio Spin — listen to regional music as you orbit">
            <span class="v-orbital-icon" aria-hidden="true">📻</span>
            <span class="v-orbital-label" data-role="radio-label">Radio</span>
          </button>
          <button type="button" class="v-orbital-btn" data-action="open-quests" title="Daily Challenge, Mystery Country, Border Hop &amp; Expeditions">
            <span class="v-orbital-icon" aria-hidden="true">🎯</span>
            <span class="v-orbital-label">Quests</span>
          </button>
          <button type="button" class="v-orbital-btn" data-action="surprise-destination" title="Fly to a Surprise Destination on Earth">
            <span class="v-orbital-icon" aria-hidden="true">✨</span>
            <span class="v-orbital-label">Surprise</span>
          </button>
        </div>
      </div>

      <aside class="v-lens-legend" data-role="lens-legend" hidden aria-label="Active data lens legend"></aside>

      <div class="v-sighting-toast" data-role="sighting-toast" role="status" aria-live="polite">
        <span class="v-sighting-icon" data-role="sighting-icon" aria-hidden="true">🔭</span>
        <span class="v-sighting-text" data-role="sighting-text"></span>
        <span class="v-sighting-sub" data-role="sighting-sub"></span>
      </div>

      <div class="v-voyage-tracker" data-role="voyage-tracker" aria-label="Active Grand Voyage Waypoint">
        <button type="button" class="v-tracker-steer" data-action="steer-next-stop" title="Steer craft toward next Grand Voyage waypoint">
          <span class="v-tracker-eyebrow" data-role="tracker-eyebrow">Grand Voyage</span>
          <span class="v-tracker-stop" data-role="tracker-stop">Next Waypoint</span>
        </button>
        <button type="button" class="v-tracker-clear" data-action="clear-voyage" title="Leave current Grand Voyage" aria-label="Leave Grand Voyage">×</button>
      </div>

      <div class="v-port-banner" data-role="port-banner" role="region" aria-label="Country Journal Controls">
        <span class="v-port-banner-text" data-role="port-banner-text">Arrived in Port</span>
        <div class="v-port-banner-actions">
          <button type="button" class="v-port-descend-btn" data-action="descend-country" data-role="port-descend-btn" hidden>⛵ Descend Here</button>
          <button type="button" class="v-port-resume-btn" data-action="resume-voyage" data-role="port-resume-btn">Resume<span class="v-resume-extra"> Voyage</span></button>
        </div>
      </div>

      <div class="v-bottom-dock" data-role="bottom-dock">
        <div class="v-arrival-pill" data-role="arrival-pill" role="region" aria-label="Port Arrival and Orbital Scan Prompt">
          <div class="v-arrival-flag" data-role="arrival-flag" aria-hidden="true"></div>
          <div class="v-arrival-copy">
            <div class="v-arrival-nation" data-role="arrival-nation"></div>
            <div class="v-arrival-sub" data-role="arrival-sub"></div>
          </div>
          <button type="button" class="v-arrival-cta" data-action="dock-explore">
            <span data-role="arrival-cta-icon" aria-hidden="true">⚓</span>
            <span data-role="arrival-cta-label">Drop Anchor</span>
            <kbd class="v-kbd" aria-hidden="true">Enter</kbd>
          </button>
        </div>

        <nav class="v-craft-bar" aria-label="Exploration Vantage Switcher">
          <div class="v-craft-segment" role="group" aria-label="Select exploration vantage">
            <button type="button" class="v-craft-btn is-active" data-craft="ship" aria-pressed="true" title="Sailing Caravel (Key 1)">
              <span class="v-craft-emoji" aria-hidden="true">⛵</span>
              <span class="v-craft-label">Caravel</span>
            </button>
            <button type="button" class="v-craft-btn" data-craft="balloon" aria-pressed="false" title="Hot-Air Balloon (Key 2)">
              <span class="v-craft-emoji" aria-hidden="true">🎈</span>
              <span class="v-craft-label">Balloon</span>
            </button>
            <button type="button" class="v-craft-btn" data-craft="plane" aria-pressed="false" title="Explorer Seaplane (Key 3)">
              <span class="v-craft-emoji" aria-hidden="true">✈️</span>
              <span class="v-craft-label">Seaplane</span>
            </button>
            <button type="button" class="v-craft-btn" data-craft="satellite" aria-pressed="false" title="Orbital Satellite View (Key 4)">
              <span class="v-craft-emoji" aria-hidden="true">🛰️</span>
              <span class="v-craft-label">Satellite</span>
            </button>
          </div>
          <span class="v-craft-sep" aria-hidden="true"></span>
          <div class="v-telemetry-readout" aria-live="off">
            <span class="v-telem-primary" data-role="telem-primary">Drifting 0 kt</span>
            <span class="v-telem-sub" data-role="telem-sub">Trade Winds</span>
          </div>
          <div class="v-balloon-alt" data-role="balloon-alt" hidden>
            <button type="button" class="v-alt-btn" data-action="climb-pulse" data-dir="1" title="Climb higher" aria-label="Climb balloon altitude">▲</button>
            <button type="button" class="v-alt-btn" data-action="climb-pulse" data-dir="-1" title="Descend lower" aria-label="Descend balloon altitude">▼</button>
          </div>
        </nav>
      </div>

      <div class="v-rudder-wrap" data-role="virtual-rudder" aria-label="Virtual Brass Helm Rudder">
        <svg class="v-rudder-ring-svg" viewBox="0 0 112 112" aria-hidden="true">
          <circle cx="56" cy="56" r="48" fill="none" stroke="rgba(229,184,105,0.28)" stroke-width="1" stroke-dasharray="2 6"/>
          <circle cx="56" cy="56" r="34" fill="none" stroke="rgba(244,239,230,0.12)" stroke-width="1"/>
          <path d="M56 7 L59 14 L53 14 Z" fill="#e5b869" opacity="0.85"/>
          <path d="M56 105 L58.5 99 L53.5 99 Z M7 56 L13 53.5 L13 58.5 Z M105 56 L99 53.5 L99 58.5 Z" fill="rgba(244,239,230,0.45)"/>
        </svg>
        <div class="v-rudder-puck" data-role="virtual-rudder-puck" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="3" x2="12" y2="21"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4"/>
          </svg>
        </div>
      </div>

      <div class="v-welcome-overlay" data-role="welcome-overlay" role="dialog" aria-label="Welcome to World Voyage Odyssey">
        <div class="v-welcome-card">
          <div class="v-welcome-eyebrow">Living World Atlas · Four Altitudes</div>
          <h1 class="v-welcome-title">World Voyage Odyssey</h1>
          <p class="v-welcome-tagline">One living 3D Earth across four altitudes — sail oceans by Caravel, drift mountain winds by Balloon, cruise continents by Seaplane, or ascend to Orbital Satellite to scan all 197 nations.</p>
          <div class="v-welcome-crafts" role="group" aria-label="Choose starting altitude">
            <button type="button" class="v-welcome-craft-chip" data-action="welcome-start-craft" data-welcome-craft="ship">
              <strong>⛵ Caravel</strong>
              <span>Oceans &amp; Straits</span>
            </button>
            <button type="button" class="v-welcome-craft-chip" data-action="welcome-start-craft" data-welcome-craft="balloon">
              <strong>🎈 Balloon</strong>
              <span>Mountain Winds</span>
            </button>
            <button type="button" class="v-welcome-craft-chip" data-action="welcome-start-craft" data-welcome-craft="plane">
              <strong>✈️ Seaplane</strong>
              <span>Global Horizon</span>
            </button>
            <button type="button" class="v-welcome-craft-chip is-orbital" data-action="welcome-start-craft" data-welcome-craft="satellite">
              <strong>🛰️ Satellite</strong>
              <span>Orbital View</span>
            </button>
          </div>
          <div class="v-welcome-actions">
            <button type="button" class="v-btn-brass" data-action="dismiss-welcome">🌍 Begin Odyssey</button>
            <button type="button" class="v-btn-ghost" data-action="welcome-voyages">🧭 Voyages &amp; Challenges</button>
          </div>
          <div class="v-welcome-hint">
            <span class="v-welcome-hint-desktop">WASD / Arrows steer · 1 2 3 4 switch vantage · Enter anchor or scan · Click Earth to explore</span>
            <span class="v-welcome-hint-touch">Drag brass rudder or tap Earth to steer · Pinch to zoom · Tap 🛰️ Satellite for orbital view</span>
          </div>
        </div>
      </div>
    `;

    // Cache DOM references once for zero-allocation 60 FPS updates
    const q = (sel) => this._hudRoot.querySelector(sel);
    this._el = {
      topbar: q('[data-role="topbar"]'),
      sunBtn: q('[data-action="cycle-sun"]'),
      sunIcon: q('[data-role="sun-icon"]'),
      fogBtn: q('[data-action="toggle-fog"]'),
      muteBtn: q('[data-action="toggle-mute"]'),
      muteIcon: q('[data-role="mute-icon"]'),
      searchBtn: q('[data-action="open-search"]'),
      rudderBtn: q('[data-action="toggle-rudder"]'),
      badgeCount: q('[data-role="badge-count"]'),
      heading: q('[data-role="heading"]'),
      compassViewport: q('[data-role="compass-viewport"]'),
      compassTape: q('[data-role="compass-tape"]'),
      windChip: q('[data-role="wind-chip"]'),
      windArrow: q('[data-role="wind-arrow"]'),
      windSpeed: q('[data-role="wind-speed"]'),
      location: q('[data-role="location"]'),
      orbitalStrip: q('[data-role="orbital-strip"]'),
      lensBtns: Array.from(this._hudRoot.querySelectorAll('[data-lens]')),
      radioBtn: q('[data-action="toggle-radio"]'),
      radioLabel: q('[data-role="radio-label"]'),
      lensLegend: q('[data-role="lens-legend"]'),
      sightingToast: q('[data-role="sighting-toast"]'),
      sightingIcon: q('[data-role="sighting-icon"]'),
      sightingText: q('[data-role="sighting-text"]'),
      sightingSub: q('[data-role="sighting-sub"]'),
      voyageTracker: q('[data-role="voyage-tracker"]'),
      trackerEyebrow: q('[data-role="tracker-eyebrow"]'),
      trackerStop: q('[data-role="tracker-stop"]'),
      portBanner: q('[data-role="port-banner"]'),
      portBannerText: q('[data-role="port-banner-text"]'),
      portDescendBtn: q('[data-role="port-descend-btn"]'),
      portResumeBtn: q('[data-role="port-resume-btn"]'),
      arrivalPill: q('[data-role="arrival-pill"]'),
      arrivalFlag: q('[data-role="arrival-flag"]'),
      arrivalNation: q('[data-role="arrival-nation"]'),
      arrivalSub: q('[data-role="arrival-sub"]'),
      arrivalCtaIcon: q('[data-role="arrival-cta-icon"]'),
      arrivalCtaLabel: q('[data-role="arrival-cta-label"]'),
      telemPrimary: q('[data-role="telem-primary"]'),
      telemSub: q('[data-role="telem-sub"]'),
      balloonAlt: q('[data-role="balloon-alt"]'),
      craftBtns: Array.from(this._hudRoot.querySelectorAll('[data-craft]')),
      rudderWrap: q('[data-role="virtual-rudder"]'),
      rudderPuck: q('[data-role="virtual-rudder-puck"]'),
      welcomeOverlay: q('[data-role="welcome-overlay"]'),
    };
  }

  _markPointerAction(key) {
    this._suppressedClickMap.set(key, nowMs());
  }

  _consumeSuppressedClick(key) {
    const at = this._suppressedClickMap.get(key);
    if (at === undefined) return false;
    this._suppressedClickMap.delete(key);
    return nowMs() - at <= POINTER_CLICK_SUPPRESS_MS;
  }

  _bindEvents() {
    this._onHudClick = (e) => {
      const craftBtn = e.target.closest?.('[data-craft]');
      if (craftBtn) {
        if (nowMs() < this._suppressCraftClicksUntil) return;
        const craftId = craftBtn.getAttribute('data-craft');
        if (craftId) {
          if (this._consumeSuppressedClick(`craft:${craftId}`)) return;
          this._setActiveCraftUI(craftId);
          this._callbacks.onSelectCraft?.(craftId);
        }
        return;
      }

      const lensBtn = e.target.closest?.('[data-lens]');
      if (lensBtn) {
        const lensId = lensBtn.getAttribute('data-lens');
        if (lensId) {
          this.setLensUI(lensId);
          if (typeof this._callbacks.onSelectLens === 'function') {
            this._callbacks.onSelectLens(lensId);
          } else {
            this._callbacks.onSetLens?.(lensId);
          }
        }
        return;
      }

      const actionEl = e.target.closest?.('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');

      switch (action) {
        case 'cycle-sun':
          this._callbacks.onCycleSun?.();
          break;
        case 'toggle-fog':
          this._callbacks.onToggleFog?.();
          break;
        case 'toggle-mute':
          this._callbacks.onToggleMute?.();
          break;
        case 'open-search':
          if (typeof this._callbacks.onOpenSearch === 'function') {
            this._callbacks.onOpenSearch();
          } else {
            this.openSearch();
          }
          break;
        case 'toggle-rudder':
          this._callbacks.onToggleRudder?.();
          break;
        case 'open-compare':
          if (typeof this._callbacks.onOpenCompare === 'function') {
            this._callbacks.onOpenCompare();
          } else {
            this._callbacks.onLaunchChallenge?.('compare');
          }
          break;
        case 'toggle-radio':
          this._callbacks.onToggleRadio?.();
          break;
        case 'open-quests':
          if (typeof this._callbacks.onOpenQuests === 'function') {
            this._callbacks.onOpenQuests();
          } else {
            this.openChallengesDrawer();
          }
          break;
        case 'surprise-destination':
          if (typeof this._callbacks.onSurpriseDestination === 'function') {
            this._callbacks.onSurpriseDestination();
          } else {
            this._callbacks.onSurprise?.();
          }
          break;
        case 'dock-explore':
          if (this._consumeSuppressedClick('action:dock-explore')) break;
          this._callbacks.onDockOrExplore?.(this._lastArrivalIso2);
          break;
        case 'descend-country': {
          const targetIso = this._dossierCountryIso2;
          if (!targetIso) break;
          if (typeof this._callbacks.onDescendToCountry === 'function') {
            this._callbacks.onDescendToCountry(targetIso);
          } else {
            this._callbacks.onFastChartToCountry?.(targetIso);
          }
          break;
        }
        case 'open-logbook':
          if (typeof this._callbacks.onOpenLogbook === 'function') {
            this._callbacks.onOpenLogbook();
          } else if (this._lastLogbook) {
            this.openLogbook(this._lastLogbook, this._countriesByIso);
          } else {
            this._hudRoot?.dispatchEvent(new CustomEvent('voyage:open-logbook', { bubbles: true }));
          }
          break;
        case 'open-voyages':
          if (typeof this._callbacks.onOpenVoyages === 'function') {
            this._callbacks.onOpenVoyages();
          } else if (this._lastVoyagesList.length) {
            this.openVoyagesDrawer(this._lastVoyagesList, this._lastActiveVoyage, 'voyages');
          } else {
            this._hudRoot?.dispatchEvent(new CustomEvent('voyage:open-voyages', { bubbles: true }));
          }
          break;
        case 'steer-next-stop':
          if (this._activeNextStop && Number.isFinite(this._activeNextStop.lat) && Number.isFinite(this._activeNextStop.lon)) {
            this._callbacks.onSteerToStop?.(
              this._activeNextStop.lat,
              this._activeNextStop.lon,
              this._activeNextStop.name || this._activeNextStop.label || 'Waypoint'
            );
          }
          break;
        case 'clear-voyage':
          this._callbacks.onClearVoyage?.();
          break;
        case 'resume-voyage':
          if (typeof this._callbacks.onResumeVoyage === 'function') {
            this._callbacks.onResumeVoyage();
          } else {
            const closeBtn = document.querySelector('#dossier-root .dossier-close-btn, #dossier-root [data-action="close-dossier"]');
            if (closeBtn) {
              closeBtn.click();
            } else {
              this.setDossierOpenUI(false);
            }
          }
          break;
        case 'welcome-start-craft': {
          const craftId = actionEl.getAttribute('data-welcome-craft');
          this.dismissWelcome();
          this._callbacks.onDismissWelcome?.();
          if (craftId && CRAFT_META[craftId]) {
            this._setActiveCraftUI(craftId);
            this._callbacks.onSelectCraft?.(craftId);
          }
          break;
        }
        case 'dismiss-welcome':
          this.dismissWelcome();
          this._callbacks.onDismissWelcome?.();
          break;
        case 'welcome-voyages':
          this.dismissWelcome();
          this._callbacks.onDismissWelcome?.();
          if (typeof this._callbacks.onOpenVoyages === 'function') {
            this._callbacks.onOpenVoyages();
          } else if (this._lastVoyagesList.length) {
            this.openVoyagesDrawer(this._lastVoyagesList, this._lastActiveVoyage, 'voyages');
          } else {
            this._hudRoot?.dispatchEvent(new CustomEvent('voyage:open-voyages', { bubbles: true }));
          }
          break;
        default:
          break;
      }
    };

    // Smooth press-and-hold for Balloon altitude + zero-latency touch/pen craft switch & Drop Anchor
    this._onHudPointerDown = (e) => {
      const climbBtn = e.target.closest?.('[data-action="climb-pulse"]');
      if (climbBtn) {
        e.preventDefault();
        const dir = Number(climbBtn.getAttribute('data-dir')) >= 0 ? 1 : -1;
        this._stopClimbHold();
        this._climbHoldBtn = climbBtn;
        climbBtn.classList.add('is-pressed');
        this._callbacks.onClimbPulse?.(dir);
        this._climbHoldTimer = window.setInterval(() => {
          this._callbacks.onClimbPulse?.(dir);
        }, 110);
        return;
      }

      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        const craftBtn = e.target.closest?.('[data-craft]');
        if (craftBtn) {
          e.preventDefault?.();
          const craftId = craftBtn.getAttribute('data-craft');
          if (craftId) {
            this._suppressCraftClicksUntil = nowMs() + CRAFT_CLICK_SUPPRESS_MS;
            this._markPointerAction(`craft:${craftId}`);
            this._setActiveCraftUI(craftId);
            this._callbacks.onSelectCraft?.(craftId);
          }
          return;
        }

        const dockBtn = e.target.closest?.('[data-action="dock-explore"]');
        if (dockBtn) {
          e.preventDefault?.();
          this._markPointerAction('action:dock-explore');
          this._callbacks.onDockOrExplore?.(this._lastArrivalIso2);
          return;
        }
      }
    };

    this._onHudKeyDown = (e) => {
      const btn = e.target.closest?.('[data-action="climb-pulse"]');
      if (btn && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        const dir = Number(btn.getAttribute('data-dir')) >= 0 ? 1 : -1;
        this._callbacks.onClimbPulse?.(dir);
      }
    };

    this._stopClimbHold = () => {
      if (this._climbHoldTimer !== null) {
        clearInterval(this._climbHoldTimer);
        this._climbHoldTimer = null;
      }
      if (this._climbHoldBtn) {
        this._climbHoldBtn.classList.remove('is-pressed');
        this._climbHoldBtn = null;
      }
    };

    this._onWindowKeyDown = (e) => {
      if (e.key === 'Escape' && this._drawerOpen) {
        e.preventDefault();
        this.closeDrawer();
      }
    };

    this._onWindowResize = () => {
      this._measureCompassWidth();
      this._measureTopbarHeight();
      if (typeof window !== 'undefined' && window.innerWidth > 860 && this._drawerEl) {
        this._teardownDrawerDrag();
        this._sheetExpanded = false;
        this._drawerEl.classList.remove('is-sheet-expanded', 'is-dragging');
        this._drawerEl.style.removeProperty('transform');
      }
      this._syncDrawerVisualViewport();
    };

    this._onVisualViewportChange = () => {
      this._syncDrawerVisualViewport();
    };

    this._hudRoot?.addEventListener('click', this._onHudClick);
    this._hudRoot?.addEventListener('pointerdown', this._onHudPointerDown);
    this._hudRoot?.addEventListener('keydown', this._onHudKeyDown);
    window.addEventListener('pointerup', this._stopClimbHold);
    window.addEventListener('pointercancel', this._stopClimbHold);
    window.addEventListener('blur', this._stopClimbHold);
    window.addEventListener('keydown', this._onWindowKeyDown);
    window.addEventListener('resize', this._onWindowResize, { passive: true });
    if (typeof window !== 'undefined' && window.visualViewport) {
      window.visualViewport.addEventListener('resize', this._onVisualViewportChange, { passive: true });
      window.visualViewport.addEventListener('scroll', this._onVisualViewportChange, { passive: true });
    }
  }

  _observeCompassWidth() {
    this._measureCompassWidth();
    this._measureTopbarHeight();
    const vp = this._el.compassViewport;
    const tb = this._el.topbar;
    if ((vp || tb) && typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.target === vp) {
            const w = entry.contentRect?.width;
            if (w && w > 10) {
              this._compassHalfW = w * 0.5;
              this._lastTapeX = null; // force smooth re-centering on next tick
            }
          } else if (entry.target === tb) {
            this._measureTopbarHeight();
          }
        }
      });
      if (vp) this._resizeObserver.observe(vp);
      if (tb) this._resizeObserver.observe(tb);
    }
  }

  _measureTopbarHeight() {
    const tb = this._el.topbar;
    if (!tb || typeof document === 'undefined') return;
    const h = Math.ceil(tb.getBoundingClientRect?.().height || tb.offsetHeight || 50);
    if (h > 20) {
      document.documentElement.style.setProperty('--topbar-h-actual', `${h + 12}px`);
    }
  }

  _measureCompassWidth() {
    const vp = this._el.compassViewport;
    if (!vp) return;
    const w = vp.clientWidth || vp.offsetWidth;
    if (w > 10) {
      this._compassHalfW = w * 0.5;
      this._lastTapeX = null;
    }
  }

  setCraftUI(craftId) {
    this._setActiveCraftUI(craftId);
  }

  _setActiveCraftUI(craftId) {
    const normalized = CRAFT_META[craftId] ? craftId : 'ship';
    const changed = normalized !== this._lastCraftId;
    this._lastCraftId = normalized;
    for (const btn of this._el.craftBtns) {
      const isActive = btn.getAttribute('data-craft') === normalized;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (!isActive && typeof document !== 'undefined' && document.activeElement === btn) {
        btn.blur();
      }
    }
    const isBalloon = normalized === 'balloon';
    const isSatellite = normalized === 'satellite';
    if (this._el.balloonAlt) {
      this._el.balloonAlt.hidden = !isBalloon;
    }
    if (this._el.rudderBtn) {
      this._el.rudderBtn.hidden = isSatellite;
      this._el.rudderBtn.setAttribute('aria-hidden', isSatellite ? 'true' : 'false');
    }
    if (this._el.windChip) {
      this._el.windChip.classList.toggle('is-orbital', isSatellite);
    }
    document.body?.classList.toggle('is-satellite-mode', isSatellite);
    if (changed) {
      this._lastWindSpeedText = '';
      this._lastWindTitle = '';
      this._lastArrivalKey = '';
      this._lastTelemPrimary = '';
      this._lastTelemSub = '';
      if (isSatellite && this._el.windSpeed) {
        this._el.windSpeed.textContent = '408 km LEO';
        this._lastWindSpeedText = '408 km LEO';
      }
      this._measureTopbarHeight();
    }
  }

  updateTelemetry(craftState, senseState, activeVoyageState) {
    if (this._disposed || !craftState) return;

    // 1. Craft mode sync
    const craftId = CRAFT_META[craftState.craft || craftState.craftId || craftState.type]
      ? (craftState.craft || craftState.craftId || craftState.type)
      : this._lastCraftId;
    this._setActiveCraftUI(craftId);

    // 2. Smooth 60 FPS GPU-composited Compass Tape + Heading readout
    const headingDeg = normalizeDeg(
      Number.isFinite(craftState.headingDeg)
        ? craftState.headingDeg
        : Number.isFinite(craftState.heading)
          ? craftState.heading
          : 0
    );
    const tapeX = this._compassHalfW - (headingDeg - COMPASS_MIN_DEG) * COMPASS_PX_PER_DEG;
    if (this._el.compassTape && (this._lastTapeX === null || Math.abs(tapeX - this._lastTapeX) >= 0.05)) {
      this._lastTapeX = tapeX;
      this._el.compassTape.style.transform = `translate3d(${tapeX.toFixed(2)}px, 0, 0)`;
    }

    const headingText = formatHeadingText(headingDeg);
    if (this._el.heading && headingText !== this._lastHeadingText) {
      this._lastHeadingText = headingText;
      this._el.heading.textContent = headingText;
    }

    // 3. Wind-vane indicator (or Orbital Pass chip in Satellite vantage)
    const wind = senseState?.wind || craftState.wind || null;
    const windBelt =
      senseState?.windBelt?.shortName ||
      senseState?.windBelt?.name ||
      wind?.beltName ||
      wind?.belt ||
      wind?.label ||
      wind?.name ||
      inferWindBelt(craftState.lat);

    if (craftId === 'satellite') {
      const leoKm =
        Number.isFinite(craftState.altitudeKm) && craftState.altitudeKm >= 80
          ? Math.round(craftState.altitudeKm)
          : 408;
      const leoText = `${leoKm} km LEO`;
      if (this._el.windSpeed && leoText !== this._lastWindSpeedText) {
        this._lastWindSpeedText = leoText;
        this._el.windSpeed.textContent = leoText;
      }
      const leoTitle = `Orbital Satellite · ${leoKm} km Low Earth Orbit`;
      if (this._el.windChip && leoTitle !== this._lastWindTitle) {
        this._lastWindTitle = leoTitle;
        this._el.windChip.title = leoTitle;
      }
    } else {
      const windDeg = Math.round(normalizeDeg(
        wind?.dirDeg ?? wind?.directionDeg ?? wind?.angleDeg ?? wind?.headingDeg ?? 0
      ));
      if (this._el.windArrow && windDeg !== this._lastWindDeg) {
        this._lastWindDeg = windDeg;
        this._el.windArrow.style.transform = `rotate(${windDeg}deg)`;
      }
      const windKt = Math.round(Number(wind?.speedKt ?? wind?.knots ?? wind?.speed ?? 12));
      const windSpeedText = `${Math.max(0, windKt)}kt`;
      if (this._el.windSpeed && windSpeedText !== this._lastWindSpeedText) {
        this._lastWindSpeedText = windSpeedText;
        this._el.windSpeed.textContent = windSpeedText;
      }
      const windBeltFull = senseState?.windBelt?.name || wind?.beltName || windBelt;
      if (this._el.windChip && windBeltFull !== this._lastWindTitle) {
        this._lastWindTitle = windBeltFull;
        this._el.windChip.title = `${windBeltFull} · ${windSpeedText} (${degToCardinal(windDeg)})`;
      }
    }

    // 4. Quiet 1-line location readout
    const locationText = this._resolveLocationLine(craftState, senseState);
    if (this._el.location && locationText !== this._lastLocationText) {
      this._lastLocationText = locationText;
      this._el.location.textContent = locationText;
    }

    // 5. Integrated Craft Telemetry (Speed / Altitude + Wind Belt)
    const { primary, sub } = this._formatCraftTelemetry(craftId, craftState, windBelt);
    if (this._el.telemPrimary && primary !== this._lastTelemPrimary) {
      this._lastTelemPrimary = primary;
      this._el.telemPrimary.textContent = primary;
    }
    if (this._el.telemSub && sub !== this._lastTelemSub) {
      this._lastTelemSub = sub;
      this._el.telemSub.textContent = sub;
    }

    // 6. Contextual Port / Arrival Prompt Pill (zero innerHTML unless target changes)
    this._updateArrivalPill(craftId, senseState, craftState);

    // 7. Active Grand Voyage Waypoint Pill
    this._updateVoyageTracker(activeVoyageState);

    // 8. Live frame-by-frame directional sighting banner validation & phrasing
    this.updateActiveSighting(craftState);
  }

  _resolveLocationLine(craftState, senseState) {
    if (this._dossierOpen && this._dossierCountry?.name) {
      const c = this._dossierCountry;
      const detail = c.capital || c.subregion || c.region || 'Living World';
      return `${c.name} · ${detail}`;
    }
    if (senseState) {
      if (senseState.locationTitle) {
        return senseState.locationSubtitle
          ? `${senseState.locationTitle} · ${senseState.locationSubtitle}`
          : String(senseState.locationTitle);
      }

      const explicit = senseState.locationLabel || senseState.placeLabel || senseState.locationText;
      if (explicit) return String(explicit);

      if ((craftState?.craft || this._lastCraftId) === 'satellite') {
        const satCountry = senseState.hoveredCountry || senseState.orbitalCountry || (!senseState.overWater ? (senseState.currentCountry || senseState.activeCountry || senseState.country) : null);
        if (satCountry?.name) {
          const detail = satCountry.capital || satCountry.subregion || satCountry.region || 'Orbital Pass';
          return `${satCountry.name} · ${detail}`;
        }
        const water = senseState.waterBodyName || senseState.waterBody || senseState.seaName || senseState.oceanName;
        return `${water || 'Low Earth Orbit'} · ${formatCoord(craftState.lat, craftState.lon)}`;
      }

      const strait = senseState.strait?.name || senseState.straitName || craftState.straitName;
      const water = senseState.waterBodyName || senseState.waterBody || senseState.seaName || senseState.oceanName;
      const overWater = Boolean(senseState.overWater ?? senseState.isOcean ?? craftState.onWater);
      const activeCountry = senseState.currentCountry || senseState.activeCountry || senseState.country;
      const nearestCountry = senseState.dockableCountry || senseState.nearbyPort?.country || senseState.portCountry || senseState.nearestCountry;
      const landmark = senseState.nearbyLandmark?.name || senseState.nearestLandmark?.name || senseState.landmarkName;

      if (overWater) {
        const base = strait || water || 'Open Ocean';
        if (nearestCountry?.name) {
          return `${base} · Approaching ${nearestCountry.name}`;
        }
        return `${base} · ${formatCoord(craftState.lat, craftState.lon)}`;
      }
      if (activeCountry?.name) {
        const detail = landmark || activeCountry.capital || activeCountry.subregion || activeCountry.region;
        return detail ? `${activeCountry.name} · ${detail}` : activeCountry.name;
      }
      if (nearestCountry?.name) {
        return `Approaching ${nearestCountry.name}`;
      }
    }
    return formatCoord(craftState.lat, craftState.lon);
  }

  _formatCraftTelemetry(craftId, craftState, windBelt) {
    const rawSpeed = Number(craftState.speedDegPerSec ?? craftState.speed ?? 0);
    if (craftId === 'satellite') {
      const altKm = Number.isFinite(craftState.altitudeKm) && craftState.altitudeKm >= 80
        ? Math.round(craftState.altitudeKm)
        : 408;
      const subLabel =
        craftState.orbitalPassLabel ||
        craftState.passLabel ||
        (this._activeLens && this._activeLens !== 'satellite'
          ? `${(DEFAULT_LENS_CONFIGS[this._activeLens]?.label || this._activeLens)} Lens`
          : 'Orbital View');
      return {
        primary: `${altKm} km LEO`,
        sub: subLabel,
      };
    }

    if (craftId === 'balloon') {
      const altKm = Number.isFinite(craftState.altitudeKm)
        ? craftState.altitudeKm
        : Number.isFinite(craftState.altitudeMeters)
          ? craftState.altitudeMeters / 1000
          : Number.isFinite(craftState.altitude)
            ? Math.max(0.4, (craftState.altitude > 5 ? craftState.altitude - 10 : craftState.altitude) * 12)
            : Number.isFinite(craftState.radius)
              ? Math.max(0.4, (craftState.radius - 10) * 12)
              : 2.2;
      return {
        primary: `Alt ${altKm.toFixed(1)} km · Wind Drift`,
        sub: windBelt,
      };
    }

    if (craftId === 'plane') {
      const knots = Number.isFinite(craftState.speedKt)
        ? Math.round(craftState.speedKt)
        : Number.isFinite(craftState.speedKnots)
          ? Math.round(craftState.speedKnots)
          : Number.isFinite(craftState.knots)
            ? Math.round(craftState.knots)
            : Math.round(Math.abs(rawSpeed) * 21.5);
      const altKm = Number.isFinite(craftState.altitudeKm)
        ? craftState.altitudeKm
        : Number.isFinite(craftState.altitude)
          ? Math.max(1.2, (craftState.altitude > 5 ? craftState.altitude - 10 : craftState.altitude) * 12)
          : 3.0;
      return {
        primary: `${knots} kt · ${altKm.toFixed(1)} km`,
        sub: `Globe Scale · ${windBelt}`,
      };
    }

    // Default: Sailing Caravel
    const knots = Number.isFinite(craftState.speedKt)
      ? Math.round(craftState.speedKt)
      : Number.isFinite(craftState.speedKnots)
        ? Math.round(craftState.speedKnots)
        : Number.isFinite(craftState.knots)
          ? Math.round(craftState.knots)
          : Math.round(Math.abs(rawSpeed) * 4.3);
    if (craftState.anchored) {
      return {
        primary: 'Anchored',
        sub: windBelt,
      };
    }
    if (knots <= 0) {
      return {
        primary: 'Drifting 0 kt',
        sub: windBelt,
      };
    }
    const hasTailwind = Boolean(
      craftState.windAssisted ||
      craftState.hasTailwind ||
      (Number.isFinite(craftState.windAlign) && craftState.windAlign > 0.45 && knots > 2)
    );
    const windBonus = hasTailwind ? ' · Tailwind' : '';
    return {
      primary: `${knots} kt · Globe Scale`,
      sub: `${windBelt}${windBonus}`,
    };
  }

  _updateArrivalPill(craftId, senseState, craftState = null) {
    const pill = this._el.arrivalPill;
    if (!pill) return;

    if (craftId === 'satellite') {
      const hoveredOrCentered =
        senseState?.hoveredCountry ||
        senseState?.orbitalCountry ||
        senseState?.scanTarget ||
        senseState?.dockableCountry ||
        senseState?.nearbyPort?.country ||
        (!senseState?.overWater ? (senseState?.currentCountry || senseState?.activeCountry || senseState?.country) : null) ||
        null;

      const satIso2 = String(
        hoveredOrCentered?.iso2 ||
        senseState?.orbitalIso2 ||
        senseState?.hoveredIso2 ||
        senseState?.dockIso2 ||
        ''
      ).toUpperCase();
      const resolvedSat = hoveredOrCentered || (satIso2 ? this._countriesByIso.get(satIso2) : null);
      const satNation = resolvedSat?.name || senseState?.orbitalCountryName || senseState?.dockCountryName || '';
      const canScan = Boolean(
        !this._dossierOpen &&
        !this._welcomeVisible &&
        senseState?.canScan !== false &&
        (satNation || satIso2)
      );

      const craft = CRAFT_META.satellite;
      const actionIcon = senseState?.orbitalActionIcon || craft.actionIcon;
      const actionLabel = senseState?.orbitalActionLabel || craft.actionLabel;
      const subText = senseState?.orbitalSubtitle || '🛰️ Tap any nation or press Enter to scan';

      const arrivalKey = canScan ? `sat|1|${satIso2}|${satNation}|${subText}|${actionIcon}|${actionLabel}` : 'sat|0';
      if (arrivalKey === this._lastArrivalKey) return;
      this._lastArrivalKey = arrivalKey;
      this._lastArrivalIso2 = canScan ? (satIso2 || null) : null;

      pill.classList.toggle('is-visible', canScan);
      if (!canScan) return;

      if (this._el.arrivalFlag) {
        this._el.arrivalFlag.innerHTML = renderFlagImg(this._flagsMap, satIso2, satNation);
      }
      if (this._el.arrivalNation) {
        this._el.arrivalNation.textContent = satNation || satIso2;
      }
      if (this._el.arrivalSub) {
        this._el.arrivalSub.textContent = subText;
      }
      if (this._el.arrivalCtaIcon) {
        this._el.arrivalCtaIcon.textContent = actionIcon;
      }
      if (this._el.arrivalCtaLabel) {
        this._el.arrivalCtaLabel.textContent = actionLabel;
      }
      return;
    }

    const port =
      senseState?.nearbyPort ||
      senseState?.dockablePort ||
      senseState?.arrivalPort ||
      senseState?.port ||
      senseState?.dockTarget ||
      null;
    const country =
      port?.country ||
      senseState?.dockableCountry ||
      (senseState?.canDock || senseState?.canAnchor || senseState?.canExplore
        ? (senseState?.currentCountry || senseState?.activeCountry || senseState?.nearestCountry || senseState?.country)
        : null);

    const canDock = Boolean(
      !this._dossierOpen &&
      !this._welcomeVisible &&
      (senseState?.canDock ?? senseState?.canAnchor ?? senseState?.canExplore ?? Boolean(port || country))
    );

    const iso2 = String(port?.iso2 || country?.iso2 || senseState?.dockIso2 || '').toUpperCase();
    const resolvedCountry = country || (iso2 ? this._countriesByIso.get(iso2) : null);
    const nationName = port?.countryName || port?.nationName || resolvedCountry?.name || senseState?.dockCountryName || '';

    const visible = Boolean(canDock && (nationName || iso2));
    const craft = CRAFT_META[craftId] || CRAFT_META.ship;
    const actionIcon = port?.actionIcon || craft.actionIcon;
    const actionLabel = port?.actionLabel || senseState?.dockActionLabel || craft.actionLabel;

    let subText = port?.subtitle || port?.portName || port?.landmarkName || senseState?.portSubtitle || '';
    if (!subText && port?.nearestLandmark?.name) {
      const lm = port.nearestLandmark;
      let lmDistKm = Number.isFinite(lm.distanceKm) ? Math.round(lm.distanceKm) : null;
      let lmCardinal = lm.cardinal || '';
      if (
        lmDistKm === null &&
        Number.isFinite(craftState?.lat) &&
        Number.isFinite(craftState?.lon) &&
        Number.isFinite(lm.lat) &&
        Number.isFinite(lm.lon)
      ) {
        const geo = geoDistAndCardinal(craftState.lat, craftState.lon, lm.lat, lm.lon);
        lmDistKm = geo.distanceKm;
        lmCardinal = lmCardinal || geo.cardinal;
      }
      if (lmDistKm === null && Number.isFinite(port.distanceKm)) {
        lmDistKm = Math.round(port.distanceKm);
      }
      if (!lmCardinal && port.cardinal) {
        lmCardinal = port.cardinal;
      }

      if (port.isDirectOverflight) {
        subText = `Near ${lm.name}`;
      } else if (lmDistKm !== null && lmDistKm > 0) {
        const dir = lmCardinal ? ` ${lmCardinal}` : '';
        subText = `Near ${lm.name} · ${lmDistKm} km${dir}`;
      } else {
        subText = `Near ${lm.name}`;
      }
    }
    if (!subText && resolvedCountry) {
      const capital = resolvedCountry.capital || '';
      const regionFallback = resolvedCountry.region || 'Harbor';
      if (port && !port.isDirectOverflight && Number.isFinite(port.distanceKm) && port.distanceKm > 0) {
        const distKm = Math.round(port.distanceKm);
        const dir = port.cardinal ? ` ${port.cardinal}` : '';
        subText = capital
          ? `Coast ${distKm} km${dir} · Capital: ${capital}`
          : `Coast ${distKm} km${dir} · ${regionFallback}`;
      } else if (capital) {
        subText = `Capital: ${capital} · Port & Journal`;
      } else {
        subText = 'Port & Cultural Journal';
      }
    }

    const arrivalKey = visible ? `1|${iso2}|${nationName}|${subText}|${actionIcon}|${actionLabel}` : '0';
    if (arrivalKey === this._lastArrivalKey) return;
    this._lastArrivalKey = arrivalKey;
    this._lastArrivalIso2 = visible ? (iso2 || null) : null;

    pill.classList.toggle('is-visible', visible);
    if (!visible) return;

    if (this._el.arrivalFlag) {
      this._el.arrivalFlag.innerHTML = renderFlagImg(this._flagsMap, iso2, nationName);
    }
    if (this._el.arrivalNation) {
      this._el.arrivalNation.textContent = nationName || iso2;
    }
    if (this._el.arrivalSub) {
      this._el.arrivalSub.textContent = subText;
    }
    if (this._el.arrivalCtaIcon) {
      this._el.arrivalCtaIcon.textContent = actionIcon;
    }
    if (this._el.arrivalCtaLabel) {
      this._el.arrivalCtaLabel.textContent = actionLabel;
    }
  }

  _updateVoyageTracker(activeVoyageState) {
    this._lastActiveVoyage = activeVoyageState || null;
    const tracker = this._el.voyageTracker;
    if (!tracker) return;

    const isActive = Boolean(
      activeVoyageState &&
      activeVoyageState.active !== false &&
      !activeVoyageState.completed &&
      !activeVoyageState.isComplete &&
      (activeVoyageState.voyageId || activeVoyageState.id || activeVoyageState.title || activeVoyageState.nextStop)
    );

    if (!isActive) {
      if (this._trackerVisible) {
        this._trackerVisible = false;
        this._lastTrackerKey = '';
        this._activeNextStop = null;
        tracker.classList.remove('is-visible');
        document.body?.classList.remove('has-active-voyage');
      }
      return;
    }

    const title = activeVoyageState.title || activeVoyageState.name || activeVoyageState.voyage?.title || 'Grand Voyage';
    const stops = activeVoyageState.stops || activeVoyageState.voyage?.stops || [];
    const totalStops = activeVoyageState.totalStops || stops.length || 1;
    const currentIdx = Math.min(
      totalStops - 1,
      Math.max(0, Number(activeVoyageState.currentStopIndex ?? activeVoyageState.stopIndex ?? 0))
    );
    const nextStop = activeVoyageState.nextStop || activeVoyageState.currentStop || stops[currentIdx] || null;
    this._activeNextStop = nextStop;

    const stopLabel = nextStop?.name || nextStop?.label || activeVoyageState.nextStopName || 'Next Waypoint';
    const distKm = activeVoyageState.distanceKm ?? activeVoyageState.nextStopDistanceKm ?? nextStop?.distanceKm;
    const bearingDeg = activeVoyageState.bearingDeg ?? activeVoyageState.nextStopBearingDeg ?? nextStop?.bearingDeg;

    const eyebrow = `${title} · ${currentIdx + 1}/${totalStops}`;
    const distPart = Number.isFinite(distKm) ? ` · ${formatNumber(distKm)} km` : '';
    const bearingPart = Number.isFinite(bearingDeg) ? ` · ${degToCardinal(bearingDeg)}` : '';
    const stopText = `🧭 ${stopLabel}${bearingPart}${distPart}`;

    const trackerKey = `${eyebrow}|${stopText}`;
    if (!this._trackerVisible) {
      this._trackerVisible = true;
      tracker.classList.add('is-visible');
      document.body?.classList.add('has-active-voyage');
    }
    if (trackerKey === this._lastTrackerKey) return;
    this._lastTrackerKey = trackerKey;

    if (this._el.trackerEyebrow) this._el.trackerEyebrow.textContent = eyebrow;
    if (this._el.trackerStop) this._el.trackerStop.textContent = stopText;
  }

  showSighting(sighting) {
    if (this._disposed || !sighting || !this._el.sightingToast) return;

    const now = Date.now();
    const isString = typeof sighting === 'string';
    const text = isString
      ? sighting
      : (sighting.text || sighting.message || sighting.title || sighting.name || '');
    if (!text) return;

    const key = isString ? text : (sighting.id || `${sighting.type || ''}:${text}`);
    const lastSeen = this._seenSightings.get(key) || 0;
    if (now - lastSeen < SIGHTING_DEDUPE_MS) return;
    if (sighting.priority !== 'high' && now - this._lastSightingShownAt < SIGHTING_MIN_GAP_MS) return;

    this._seenSightings.set(key, now);
    if (this._seenSightings.size > 80) {
      // Prune oldest sighting entry
      const firstKey = this._seenSightings.keys().next().value;
      if (firstKey !== undefined) this._seenSightings.delete(firstKey);
    }

    const icon = isString ? '🔭' : (sighting.icon || this._iconForSighting(sighting));
    const sub = isString ? '' : this._formatSightingSubtitle(sighting, text);

    const kind = isString ? '' : String(sighting.kind || sighting.type || '').toLowerCase();
    if (!isString && Number.isFinite(sighting.lat) && Number.isFinite(sighting.lon)) {
      const countryName =
        sighting.countryName ||
        (sighting.iso2 ? (this._countriesByIso.get(String(sighting.iso2).toUpperCase())?.name || '') : '');
      const fallbackName = String(text).replace(/^(?:Sighting ahead|Passing abeam):\s*/i, '').trim();
      this._activeSighting = {
        id: key,
        kind,
        icon,
        lat: Number(sighting.lat),
        lon: Number(sighting.lon),
        name: sighting.landmarkName || sighting.featureName || sighting.name || fallbackName,
        countryName,
        windBeltId: sighting.windBeltId || '',
        maxValidKm: Number.isFinite(sighting.maxValidKm)
          ? sighting.maxValidKm
          : (kind === 'strait' || kind === 'landform' ? 650 : 620),
        isStatus: false,
      };
    } else {
      this._activeSighting = null;
    }

    this._presentWhisper({ text, sub, icon, isStatus: false });
  }

  updateActiveSighting(craftState) {
    const s = this._activeSighting;
    if (
      this._disposed ||
      !s ||
      s.isStatus ||
      !craftState ||
      !this._el.sightingToast?.classList.contains('is-visible')
    ) {
      return;
    }
    const lat = Number(craftState.lat);
    const lon = Number(craftState.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

    const geo = geoDistAndCardinal(lat, lon, s.lat, s.lon);

    if (s.kind === 'landmark') {
      const headingDeg = normalizeDeg(
        Number.isFinite(craftState.headingDeg)
          ? craftState.headingDeg
          : Number.isFinite(craftState.heading)
            ? craftState.heading
            : 0
      );
      const diff = (((geo.bearingDeg - headingDeg) % 360) + 540) % 360 - 180;
      const relAngle = Math.abs(diff);

      if (relAngle > 105 || geo.distanceKm > s.maxValidKm) {
        this.clearSighting();
        return;
      }

      if (relAngle > 45) {
        const nextText = s.name ? `Passing abeam: ${s.name}` : (this._el.sightingText?.textContent || '');
        const nextSub = s.countryName ? `· ${s.countryName}` : '';
        if (this._el.sightingText && this._el.sightingText.textContent !== nextText) {
          this._el.sightingText.textContent = nextText;
        }
        if (this._el.sightingSub && this._el.sightingSub.textContent !== nextSub) {
          this._el.sightingSub.textContent = nextSub;
        }
      } else {
        const nextText = s.name ? `Sighting ahead: ${s.name}` : (this._el.sightingText?.textContent || '');
        const nextSub = s.countryName ? `· Approaching ${s.countryName}` : '';
        if (this._el.sightingText && this._el.sightingText.textContent !== nextText) {
          this._el.sightingText.textContent = nextText;
        }
        if (this._el.sightingSub && this._el.sightingSub.textContent !== nextSub) {
          this._el.sightingSub.textContent = nextSub;
        }
      }
    } else if (s.kind === 'strait' || s.kind === 'landform') {
      if (geo.distanceKm > (s.maxValidKm || 650)) {
        this.clearSighting();
      }
    } else if (s.kind === 'wind' && s.windBeltId) {
      const currentBeltId = craftState.wind?.beltId || '';
      if (currentBeltId && currentBeltId !== s.windBeltId) {
        this.clearSighting();
      }
    }
  }

  _formatSightingSubtitle(sighting, text = '') {
    if (!sighting || typeof sighting === 'string') return '';
    const rawSub = sighting.subtitle ? String(sighting.subtitle).trim() : '';
    const countryName = sighting.countryName
      ? String(sighting.countryName).trim()
      : (sighting.iso2 ? (this._countriesByIso.get(String(sighting.iso2).toUpperCase())?.name || '') : '');
    const landmarkName = sighting.landmarkName ? String(sighting.landmarkName).trim() : '';
    const isAbeam = /^passing abeam\b/i.test(String(text || ''));

    // Replace ephemeral numeric km distances (which go stale quickly at planetary cruise speed)
    // with timeless geographic context like "Mount Fuji · Japan" or "Approaching Japan".
    const distPattern = /\b\d[\d,.\s]*\s*km(?:\s+(?:N|NE|E|SE|S|SW|W|NW))?\b/i;

    if (rawSub && !distPattern.test(rawSub)) {
      return rawSub;
    }

    if (rawSub) {
      const cleanedSegments = rawSub
        .split(/\s*[·|•–—]\s*/)
        .map((seg) => seg.trim())
        .filter((seg) => seg && !distPattern.test(seg));
      if (cleanedSegments.length > 0) {
        const joined = cleanedSegments.join(' · ');
        if (landmarkName && !text.includes(landmarkName) && !joined.includes(landmarkName)) {
          return `${landmarkName} · ${joined}`;
        }
        if (cleanedSegments.length === 1) {
          return isAbeam ? joined : `Approaching ${joined}`;
        }
        return joined;
      }
    }

    if (landmarkName && countryName) {
      return text.includes(landmarkName)
        ? (isAbeam ? countryName : `Approaching ${countryName}`)
        : `${landmarkName} · ${countryName}`;
    }
    if (countryName) return isAbeam ? countryName : `Approaching ${countryName}`;
    if (sighting.tagline) return String(sighting.tagline).trim();
    if (sighting.region) return String(sighting.region).trim();
    if (sighting.cardinal || Number.isFinite(sighting.bearingDeg)) {
      const card = sighting.cardinal || degToCardinal(sighting.bearingDeg);
      return `Bearing ${card}`;
    }
    return '';
  }

  clearSighting() {
    this._activeSighting = null;
    if (this._sightingTimer !== null) {
      clearTimeout(this._sightingTimer);
      this._sightingTimer = null;
    }
    if (this._el.sightingToast) {
      this._el.sightingToast.classList.remove('is-visible', 'is-status');
    }
    if (this._el.sightingText) this._el.sightingText.textContent = '';
    if (this._el.sightingSub) this._el.sightingSub.textContent = '';
  }

  _iconForSighting(s) {
    const t = String(s.kind || s.type || s.category || '').toLowerCase();
    if (t.includes('wind')) return '💨';
    if (t.includes('strait') || t.includes('ocean') || t.includes('sea')) return '🌊';
    if (t.includes('mountain') || t.includes('peak') || t.includes('volcano')) return '🏔️';
    if (t.includes('river')) return '🏞️';
    if (t.includes('desert')) return '🏜️';
    if (t.includes('island')) return '🏝️';
    if (t.includes('aurora')) return '✨';
    return '🔭';
  }

  showStatusWhisper(text, icon = '🧭') {
    if (this._disposed || !text || !this._el.sightingToast) return;
    this._activeSighting = null;
    this._presentWhisper({ text: String(text), sub: '', icon, isStatus: true });
  }

  _presentWhisper({ text, sub, icon, isStatus }) {
    if (isStatus) {
      this._activeSighting = null;
    }
    this._lastSightingShownAt = Date.now();
    if (this._el.sightingIcon) this._el.sightingIcon.textContent = icon || '🧭';
    if (this._el.sightingText) this._el.sightingText.textContent = text;
    if (this._el.sightingSub) this._el.sightingSub.textContent = sub ? `· ${sub}` : '';

    const toast = this._el.sightingToast;
    toast.classList.toggle('is-status', Boolean(isStatus));
    toast.classList.add('is-visible');

    if (this._sightingTimer !== null) {
      clearTimeout(this._sightingTimer);
    }
    this._sightingTimer = window.setTimeout(() => {
      this._sightingTimer = null;
      this._activeSighting = null;
      toast.classList.remove('is-visible');
    }, SIGHTING_DURATION_MS);
  }

  setSunModeUI(mode) {
    const cfg = SUN_MODES[String(mode || 'daylight').toLowerCase()] || SUN_MODES.daylight;
    if (this._el.sunIcon) this._el.sunIcon.textContent = cfg.icon;
    if (this._el.sunBtn) {
      this._el.sunBtn.title = cfg.title;
      this._el.sunBtn.setAttribute('aria-label', cfg.title);
      this._el.sunBtn.classList.toggle('is-active', mode === 'night' || mode === 'realtime' || mode === 'live');
    }
  }

  setFogUI(enabled) {
    const on = Boolean(enabled);
    if (this._el.fogBtn) {
      this._el.fogBtn.classList.toggle('is-active', on);
      this._el.fogBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      this._el.fogBtn.title = on
        ? 'Parchment Fog-of-War: Active (Press F)'
        : 'Enable Parchment Fog-of-War (Press F)';
    }
  }

  setMuteUI(muted) {
    const isMuted = Boolean(muted);
    if (this._el.muteIcon) this._el.muteIcon.textContent = isMuted ? '🔇' : '🔊';
    if (this._el.muteBtn) {
      this._el.muteBtn.classList.toggle('is-muted', isMuted);
      this._el.muteBtn.setAttribute('aria-pressed', isMuted ? 'true' : 'false');
      this._el.muteBtn.title = isMuted ? 'Audio Muted — Click to Unmute (Press M)' : 'Mute Ambient Audio (Press M)';
    }
  }

  setCameraModeUI(_mode) {
    // Camera orbit is now unified into the 4th Satellite vantage in the craft switcher.
  }

  setLensUI(lensId, lensConfig = null) {
    const id = String(lensId || 'satellite').toLowerCase();
    this._activeLens = id;

    for (const btn of this._el.lensBtns || []) {
      const isActive = btn.getAttribute('data-lens') === id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    const baseCfg = this._lensConfigs[id] || DEFAULT_LENS_CONFIGS[id] || DEFAULT_LENS_CONFIGS.satellite;
    const cfg = lensConfig && typeof lensConfig === 'object'
      ? {
          ...baseCfg,
          ...lensConfig,
          id,
          legend: Array.isArray(lensConfig.legend)
            ? lensConfig.legend
            : Array.isArray(lensConfig.swatches)
              ? lensConfig.swatches
              : baseCfg.legend,
        }
      : baseCfg;

    const hasLegend = Boolean(id !== 'satellite' && cfg && Array.isArray(cfg.legend) && cfg.legend.length > 0);
    document.body?.classList.toggle('lens-legend-visible', hasLegend);

    const legendEl = this._el.lensLegend;
    if (!legendEl) return;

    if (!hasLegend) {
      legendEl.hidden = true;
      legendEl.classList.remove('is-multi-col');
      legendEl.removeAttribute('data-lens');
      legendEl.removeAttribute('data-swatch-count');
      legendEl.innerHTML = '';
      return;
    }

    const isMultiCol = cfg.legend.length >= 8;
    legendEl.classList.toggle('is-multi-col', isMultiCol);
    legendEl.dataset.lens = id;
    legendEl.dataset.swatchCount = String(cfg.legend.length);

    legendEl.innerHTML = `
      <div class="v-legend-header">
        <span class="v-legend-icon" aria-hidden="true">${escapeHtml(cfg.icon || '🛰️')}</span>
        <div class="v-legend-copy">
          <div class="v-legend-title">${escapeHtml(cfg.label || id)} Lens</div>
          ${cfg.description ? `<div class="v-legend-desc">${escapeHtml(cfg.description)}</div>` : ''}
        </div>
      </div>
      <div class="v-legend-swatches${isMultiCol ? ' is-multi-col' : ''}">
        ${cfg.legend.map((sw) => {
          const isDisputed = sw.pattern === 'disputed' || sw.id === 'disputed';
          return `
            <span class="v-legend-swatch${isDisputed ? ' is-disputed' : ''}">
              ${isDisputed
                ? '<i class="v-legend-dot is-disputed" aria-hidden="true"></i>'
                : `<i class="v-legend-dot" style="background:${escapeHtml(sw.color || '#e5b869')}" aria-hidden="true"></i>`}
              <span class="v-legend-swatch-label">${escapeHtml(sw.label || '')}</span>
            </span>
          `;
        }).join('')}
      </div>
    `;
    legendEl.hidden = false;
  }

  setRadioUI(enabled, countryName = '') {
    const on = Boolean(enabled);
    const wasOn = this._radioEnabled;
    const cleanName = String(countryName || '').trim();
    this._radioEnabled = on;

    document.body?.classList.toggle('radio-active', on);
    if (this._el.radioBtn) {
      this._el.radioBtn.classList.toggle('is-active', on);
      this._el.radioBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      this._el.radioBtn.title = on
        ? (cleanName ? `World Radio Spin: ${cleanName} (click to stop)` : 'World Radio Spin Active (click to stop)')
        : 'World Radio Spin — listen to regional music as you orbit';
    }

    if (on) {
      if (cleanName && cleanName !== this._lastRadioCountry) {
        this._lastRadioCountry = cleanName;
        this.showStatusWhisper(`World Radio · ${cleanName}`, '📻');
      } else if (!wasOn && !cleanName) {
        this.showStatusWhisper('World Radio Spin · Orbit Earth to tune nations', '📻');
      }
    } else {
      if (wasOn) {
        this.showStatusWhisper('World Radio paused', '📻');
      }
      this._lastRadioCountry = '';
    }
  }

  setDossierOpenUI(isOpen, portMeta = null) {
    this._dossierOpen = Boolean(isOpen);
    document.body?.classList.toggle('voyage-dossier-open', this._dossierOpen);

    if (this._dossierOpen) {
      this._lastArrivalKey = '';
      this._el.arrivalPill?.classList.remove('is-visible');

      const mode = String(portMeta?.mode || 'arrival').toLowerCase();
      const countryObj = portMeta?.country || null;
      const iso2 = String(portMeta?.iso2 || countryObj?.iso2 || '').toUpperCase();
      const resolved = countryObj || (iso2 ? this._countriesByIso.get(iso2) : null);
      const countryName = portMeta?.countryName || resolved?.name || portMeta?.name || '';
      this._dossierCountryIso2 = iso2 || null;
      this._dossierCountry = resolved || (countryName ? { name: countryName, iso2 } : null);
      if (this._dossierCountry?.name && this._el.location) {
        const detail = this._dossierCountry.capital || this._dossierCountry.subregion || this._dossierCountry.region || 'Living World';
        const locLine = `${this._dossierCountry.name} · ${detail}`;
        this._lastLocationText = locLine;
        this._el.location.textContent = locLine;
      }

      if (this._el.portBannerText) {
        if (mode === 'orbital') {
          const nationPart = countryName ? ` · <strong>${escapeHtml(countryName)}</strong>` : '';
          this._el.portBannerText.innerHTML =
            `🛰️ Orbital Scan${nationPart}`;
        } else if (mode === 'preview') {
          const nationPart = countryName ? ` · <strong>${escapeHtml(countryName)}</strong>` : '';
          this._el.portBannerText.innerHTML =
            `📖 Preview${nationPart}<span class="v-banner-extra"> · Travel to earn a stamp</span>`;
        } else if (mode === 'logbook') {
          const nationPart = countryName ? ` · <strong>${escapeHtml(countryName)}</strong>` : '';
          this._el.portBannerText.innerHTML =
            `📖 Logbook${nationPart}<span class="v-banner-extra"> · Stamped</span>`;
        } else {
          const craftId = portMeta?.craft || portMeta?.craftId || this._lastCraftId;
          const craft = CRAFT_META[craftId] || CRAFT_META.ship;
          const nation = countryName;
          const stampText = portMeta?.stampNumber
            ? `<span class="v-banner-extra"> · Stamp #${escapeHtml(portMeta.stampNumber)}</span>`
            : portMeta?.isNewStamp
              ? '<span class="v-banner-extra"> · New Stamp Earned</span>'
              : '';
          this._el.portBannerText.innerHTML =
            `Arrived via <strong>${craft.icon} ${escapeHtml(craft.name)}</strong>` +
            (nation ? ` · ${escapeHtml(nation)}` : '') +
            stampText;
        }
      }

      const showDescend = Boolean((mode === 'orbital' || mode === 'preview') && iso2);
      if (this._el.portDescendBtn) {
        if (showDescend) {
          const explicitCraft = portMeta?.descendCraft;
          const isLandlocked =
            explicitCraft === 'balloon' ||
            portMeta?.isLandlocked === true ||
            resolved?.landlocked === true ||
            (portMeta?.isLandlocked !== false &&
              explicitCraft !== 'ship' &&
              explicitCraft !== 'plane' &&
              LANDLOCKED_ISO2.has(iso2));
          const descendIcon = explicitCraft === 'plane'
            ? '✈️'
            : isLandlocked
              ? '🎈'
              : '⛵';
          const craft = explicitCraft === 'plane' ? 'Seaplane' : isLandlocked ? 'Balloon' : 'Caravel';
          this._el.portDescendBtn.textContent = `${descendIcon} Take ${craft}`;
          this._el.portDescendBtn.title = isLandlocked
            ? `Descend by Hot-Air Balloon over ${countryName || iso2}`
            : `Descend from orbit to explore ${countryName || iso2}`;
          this._el.portDescendBtn.hidden = false;
        } else {
          this._el.portDescendBtn.hidden = true;
        }
      }

      if (this._el.portResumeBtn) {
        this._el.portResumeBtn.innerHTML = mode === 'orbital'
          ? 'Close<span class="v-resume-extra"> journal</span>'
          : 'Resume<span class="v-resume-extra"> Voyage</span>';
      }

      this._el.portBanner?.classList.add('is-visible');
    } else {
      this._dossierCountryIso2 = null;
      this._dossierCountry = null;
      this._lastLocationText = '';
      if (this._el.portDescendBtn) {
        this._el.portDescendBtn.hidden = true;
      }
      this._el.portBanner?.classList.remove('is-visible');
    }
  }

  setRudderVisible(visible) {
    this._rudderVisible = Boolean(visible);
    if (this._el.rudderWrap) {
      this._el.rudderWrap.hidden = !this._rudderVisible;
      this._el.rudderWrap.classList.toggle('is-visible', this._rudderVisible);
      this._el.rudderWrap.setAttribute('aria-hidden', this._rudderVisible ? 'false' : 'true');
    }
    if (this._el.rudderBtn) {
      this._el.rudderBtn.classList.toggle('is-active', this._rudderVisible);
      this._el.rudderBtn.setAttribute('aria-pressed', this._rudderVisible ? 'true' : 'false');
    }
    document.body?.classList.toggle('voyage-rudder-visible', this._rudderVisible);
  }

  getRudderElements() {
    return {
      rudderEl: this._el.rudderWrap || null,
      puckEl: this._el.rudderPuck || null,
    };
  }

  dismissWelcome() {
    if (!this._welcomeVisible) return;
    this._welcomeVisible = false;
    this._el.welcomeOverlay?.classList.add('is-dismissed');
    document.body?.classList.remove('voyage-welcome-open');
    this._lastArrivalKey = '';
  }

  isWelcomeVisible() {
    return this._welcomeVisible;
  }

  updateBadgeCount(visitedCount, totalCount, orbitalScanCount = null) {
    const visited = Math.max(0, Number(visitedCount) || 0);
    const total = Math.max(1, Number(totalCount) || this._totalCountries || 197);
    this._visitedCount = visited;
    this._totalCountries = total;
    if (Number.isFinite(orbitalScanCount)) {
      this._orbitalScanCount = Math.max(0, Number(orbitalScanCount));
    }
    if (this._el.badgeCount) {
      this._el.badgeCount.textContent = `${visited}/${total}`;
    }
    const logbookBtn = this._hudRoot?.querySelector('[data-action="open-logbook"]');
    if (logbookBtn && Number.isFinite(this._orbitalScanCount)) {
      logbookBtn.title = `Captain's Logbook · ${visited} Field Stamps · ${this._orbitalScanCount} Orbital Scans (Press L)`;
    }
  }

  /* ========================================================================
     Captain's Logbook, Unified Search & Grand Voyages / Challenges Drawers
     ======================================================================== */

  setAdmin1Index(raw) {
    const rows = Array.isArray(raw) ? raw : (Array.isArray(raw?.entries) ? raw.entries : []);
    const parsed = [];
    for (const row of rows) {
      let name;
      let iso2;
      let lat;
      let lon;
      let type;
      if (Array.isArray(row)) {
        [name, iso2, lat, lon, type] = row;
      } else if (row && typeof row === 'object') {
        name = row.name;
        iso2 = row.iso2;
        lat = row.lat;
        lon = row.lon ?? row.lng;
        type = row.type;
      } else {
        continue;
      }
      const cleanName = String(name || '').trim();
      const code = String(iso2 || '').trim().toUpperCase();
      if (!cleanName || !code) continue;
      const country = this._countriesByIso.get(code);
      if (!country) continue;
      parsed.push({
        name: cleanName,
        nameNorm: searchKey(cleanName),
        iso2: code,
        lat: Number(lat),
        lon: Number(lon),
        type: String(type || 'Region').trim() || 'Region',
        countryName: country.name || code,
      });
    }
    this._admin1Index = parsed;
    this._admin1Loaded = true;
    this._admin1Loading = false;
    this._placeSearch?.refreshRegions();
  }

  _ensureAdmin1IndexLoaded() {
    if (this._admin1Loaded || this._admin1Loading || typeof fetch !== 'function') return;
    this._admin1Loading = true;
    fetch('./data/admin1-index.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((raw) => {
        if (this._disposed) return;
        if (raw) {
          this.setAdmin1Index(raw);
          // Re-render live results if user already typed a query in Gazetteer
          if (this._drawerOpen && this._drawerKind === 'logbook' && this._logbookTab === 'gazetteer' && this._gazetteerQuery.trim().length >= 2) {
            const listEl = this._drawerRoot?.querySelector('[data-role="gazetteer-list"]');
            if (listEl) {
              const data = this._normalizeLogbook(this._lastLogbook);
              listEl.innerHTML = this._buildGazetteerRowsHtml(data.visitedSet, data.scannedSet, this._gazetteerQuery);
            }
          }
        } else {
          this._admin1Loading = false;
        }
      })
      .catch(() => {
        this._admin1Loading = false;
      });
  }

  openSearch(initialQuery = '', logbookSummary = null, options = {}) {
    if (this._disposed || !this._drawerRoot) return false;
    if (this._placeSearch) {
      this._placeSearch.focus();
      return true;
    }
    this.dismissWelcome();
    if (logbookSummary) this._lastLogbook = logbookSummary;
    this._ensureAdmin1IndexLoaded();
    const { visitedSet, scannedSet } = this._normalizeLogbook(this._lastLogbook);
    this._placeSearch = createPlaceSearch(this._drawerRoot, initialQuery, {
      render: (value, scope) => this._gazetteerResults(visitedSet, scannedSet, value, scope),
      cancel: () => this.closeSearch(),
      choose: button => {
        this.closeSearch(false);
        if (this._drawerOpen) this.closeDrawer();
        if (!button.dataset.visitIso) options.onExitForNavigation?.();
        this._goToPlace(button, options.onVisitLandmark);
      }
    });
    // A search can sit above an open journal or landmark. Dismissing
    // the top layer must leave the journey and the view underneath intact.
    const hostClosed = () => this.closeSearch(false);
    options.host?.addEventListener?.('close', hostClosed);
    this._finishSearch = cancelled => {
      options.host?.removeEventListener?.('close', hostClosed);
      if (cancelled) options.onCancel?.();
    };
    this._callbacks.onDrawerStateChange?.(true);
    return true;
  }

  closeSearch(cancelled = true) {
    if (!this._placeSearch) return false;
    const finish = this._finishSearch;
    this._placeSearch.close();
    this._placeSearch = this._finishSearch = null;
    this._callbacks.onDrawerStateChange?.(this._drawerOpen);
    finish(cancelled);
    return true;
  }

  openLogbook(logbookSummary = {}, countriesByIso = null) {
    if (this._disposed || !this._drawerRoot) return;
    this.closeSearch(false);
    this._lastLogbook = logbookSummary || {};
    if (countriesByIso) {
      this._countriesByIso = buildCountriesMap(countriesByIso);
      this._placeIndex = null;
    }
    if (this._logbookTab === 'gazetteer') {
      this._ensureAdmin1IndexLoaded();
    }
    this._drawerKind = 'logbook';
    this._renderLogbookDrawer();
    this._openDrawerContainer();
  }

  openVoyagesDrawer(voyagesList = [], activeVoyageState = null, initialTab = null) {
    if (this._disposed || !this._drawerRoot) return;
    this.closeSearch(false);
    if (Array.isArray(voyagesList) && voyagesList.length) {
      this._lastVoyagesList = voyagesList;
    } else if (!this._lastVoyagesList.length && Array.isArray(voyagesList)) {
      this._lastVoyagesList = voyagesList;
    }
    if (activeVoyageState !== undefined) {
      this._lastActiveVoyage = activeVoyageState;
    }
    if (initialTab === 'voyages' || initialTab === 'challenges') {
      this._voyagesTab = initialTab;
    } else if (this._drawerKind !== 'voyages') {
      this._voyagesTab = 'voyages';
    }
    this._drawerKind = 'voyages';
    this._renderVoyagesDrawer();
    this._openDrawerContainer();
  }

  openChallengesDrawer(voyagesList = null, activeVoyageState = undefined) {
    this.openVoyagesDrawer(
      Array.isArray(voyagesList) ? voyagesList : this._lastVoyagesList,
      activeVoyageState,
      'challenges'
    );
  }

  closeDrawer(opts = {}) {
    if (this.closeSearch()) return;
    if (!this._drawerOpen) return;
    this._teardownDrawerDrag();
    this._drawerOpen = false;
    this._sheetExpanded = false;
    document.body?.classList.remove('voyage-drawer-open');
    const backdrop = this._drawerRoot?.querySelector('.v-drawer-backdrop');
    if (this._drawerEl) {
      this._drawerEl.classList.remove('is-dragging', 'is-sheet-expanded', 'is-keyboard-open');
      this._drawerEl.style.removeProperty('bottom');
      this._drawerEl.style.removeProperty('max-height');
      if (opts && opts.swipeDismiss) {
        this._drawerEl.style.transform = 'translate3d(0, 100%, 0)';
      } else {
        this._drawerEl.style.removeProperty('transform');
      }
    }
    if (backdrop) {
      backdrop.classList.remove('is-open');
    }
    this._callbacks.onDrawerStateChange?.(false);
  }

  isDrawerOpen() {
    return this._drawerOpen || Boolean(this._placeSearch);
  }

  _openDrawerContainer() {
    const wasOpen = this._drawerOpen;
    this._drawerOpen = true;
    document.body?.classList.add('voyage-drawer-open');
    const backdrop = this._drawerRoot?.querySelector('.v-drawer-backdrop');
    this._drawerEl = this._drawerRoot?.querySelector('.v-drawer') || null;
    if (this._drawerEl) {
      this._drawerEl.style.removeProperty('transform');
      this._drawerEl.classList.toggle('is-sheet-expanded', this._sheetExpanded);
    }
    this._syncDrawerVisualViewport();
    if (backdrop) {
      requestAnimationFrame(() => {
        if (this._drawerOpen) backdrop.classList.add('is-open');
      });
    }
    if (!wasOpen) {
      this._callbacks.onDrawerStateChange?.(true);
    }
  }

  _teardownDrawerDrag() {
    const drag = this._drawerDrag;
    if (!drag) return;
    this._drawerDrag = null;
    if (drag.onMove) window.removeEventListener('pointermove', drag.onMove);
    if (drag.onUp) window.removeEventListener('pointerup', drag.onUp);
    if (drag.onCancel) window.removeEventListener('pointercancel', drag.onCancel);
    try {
      if (drag.handleEl?.hasPointerCapture?.(drag.pointerId)) {
        drag.handleEl.releasePointerCapture(drag.pointerId);
      }
    } catch {
      // Ignore synthetic pointer capture cleanup errors
    }
  }

  _syncDrawerVisualViewport() {
    const drawerEl = this._drawerEl;
    if (!drawerEl || !this._drawerOpen) return;
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (!vv) {
      drawerEl.style.removeProperty('bottom');
      drawerEl.style.removeProperty('max-height');
      drawerEl.classList.remove('is-keyboard-open');
      return;
    }

    const layoutH = window.innerHeight || document.documentElement?.clientHeight || vv.height;
    const keyboardInset = Math.max(0, Math.round(layoutH - (vv.height + (vv.offsetTop || 0))));
    const isKeyboardOpen = keyboardInset > 80;

    if (isKeyboardOpen) {
      const pad = window.innerWidth <= 860 ? 10 : 14;
      const availH = Math.max(220, Math.floor(vv.height - pad * 2));
      drawerEl.style.bottom = `${keyboardInset + pad}px`;
      drawerEl.style.maxHeight = `${availH}px`;
      drawerEl.classList.add('is-keyboard-open');
    } else {
      drawerEl.style.removeProperty('bottom');
      drawerEl.style.removeProperty('max-height');
      drawerEl.classList.remove('is-keyboard-open');
    }
  }

  _normalizeLogbook(summary) {
    const s = summary || {};
    const dist = s.distances || s.distanceByCraft || {};
    const shipKm = Number(s.shipKm ?? dist.shipKm ?? dist.ship ?? 0) || 0;
    const balloonKm = Number(s.balloonKm ?? dist.balloonKm ?? dist.balloon ?? 0) || 0;
    const planeKm = Number(s.planeKm ?? dist.planeKm ?? dist.plane ?? 0) || 0;
    const satelliteKm = Number(s.satelliteKm ?? dist.satelliteKm ?? dist.satellite ?? 0) || 0;
    const totalKm = Number(s.totalKm ?? (shipKm + balloonKm + planeKm + satelliteKm)) || 0;
    const totalNm = Number(s.totalNm ?? Math.round(totalKm * KM_TO_NM)) || 0;

    // Normalize chronological journal entries (newest-first)
    const hasJournalEntries = Array.isArray(s.journalEntries);
    const entriesRaw = hasJournalEntries ? s.journalEntries : (s.entries || s.journal || s.log || []);
    const entries = Array.isArray(entriesRaw)
      ? (hasJournalEntries ? entriesRaw : entriesRaw.slice().reverse())
      : [];

    // Build craft lookup from journal entries so ISO-string stamps preserve arrival craft
    const craftByIso = new Map();
    for (const e of entries) {
      const iso = String(e?.iso2 || e?.iso || '').toUpperCase();
      if (iso && !craftByIso.has(iso) && (e.craft || e.craftId)) {
        craftByIso.set(iso, e.craft || e.craftId);
      }
    }

    // Normalize Field Stamps (visited in low-altitude craft) into [{ iso2, craft, timestamp, name }]
    const rawVisited = s.stamps || s.visitedIso2 || s.visitedCountries || s.visitedIsos || s.visited || [];
    const stampsMap = new Map();
    const iter = rawVisited instanceof Set
      ? Array.from(rawVisited)
      : Array.isArray(rawVisited)
        ? rawVisited
        : Object.values(rawVisited);
    for (const item of iter) {
      if (typeof item === 'string') {
        const iso = item.toUpperCase();
        if (iso) {
          stampsMap.set(iso, {
            iso2: iso,
            craft: craftByIso.get(iso) || 'ship',
            timestamp: null,
          });
        }
      } else if (item && typeof item === 'object') {
        const iso = String(item.iso2 || item.iso || item.code || '').toUpperCase();
        if (iso) {
          stampsMap.set(iso, {
            iso2: iso,
            craft: item.craft || item.craftId || craftByIso.get(iso) || 'ship',
            timestamp: item.timestamp || item.visitedAt || item.date || null,
            name: item.name || item.countryName || '',
          });
        }
      }
    }

    // Normalize Orbital Scans (nations scanned from Satellite vantage)
    const rawScanned =
      s.orbitalScans ||
      s.scannedIso2 ||
      s.orbitalScannedIso2 ||
      s.scannedCountries ||
      s.orbitalScanned ||
      [];
    const scannedSet = new Set();
    const scanIter = rawScanned instanceof Set
      ? Array.from(rawScanned)
      : Array.isArray(rawScanned)
        ? rawScanned
        : (rawScanned && typeof rawScanned === 'object' ? Object.values(rawScanned) : []);
    for (const item of scanIter) {
      if (typeof item === 'string') {
        const iso = item.trim().toUpperCase();
        if (iso) scannedSet.add(iso);
      } else if (item && typeof item === 'object') {
        const iso = String(item.iso2 || item.iso || item.code || '').trim().toUpperCase();
        if (iso) scannedSet.add(iso);
      }
    }
    const orbitalScansCount = Number.isFinite(s.orbitalScanCount)
      ? Number(s.orbitalScanCount)
      : Number.isFinite(s.orbitalScansCount)
        ? Number(s.orbitalScansCount)
        : Number.isFinite(s.scannedCount)
          ? Number(s.scannedCount)
          : scannedSet.size;

    // Sightings count (supports VoyageLogbookStore sightedLandmarksCount + crossedFeaturesCount)
    let sightingsCount = 0;
    if (Number.isFinite(s.sightedLandmarksCount) || Number.isFinite(s.crossedFeaturesCount)) {
      sightingsCount = (Number(s.sightedLandmarksCount) || 0) + (Number(s.crossedFeaturesCount) || 0);
    } else {
      const sightingsRaw = s.sightings || s.sightedFeatures || s.sightedLandmarks || s.landmarksSighted || [];
      sightingsCount = typeof sightingsRaw === 'number'
        ? sightingsRaw
        : sightingsRaw instanceof Set
          ? sightingsRaw.size
          : Array.isArray(sightingsRaw)
            ? sightingsRaw.length
            : Number(s.sightingsCount || 0);
    }

    if (Array.isArray(s.completedVoyages)) {
      this._completedVoyagesSet = new Set(s.completedVoyages);
    }

    const totalCountries = Number(s.totalCountries) || this._countriesByIso.size || this._totalCountries || 197;
    const rank = s.rank || s.rankInfo?.title || getExplorerRank(stampsMap.size, totalKm);

    return {
      shipKm,
      balloonKm,
      planeKm,
      satelliteKm,
      totalKm,
      totalNm,
      stamps: Array.from(stampsMap.values()),
      visitedSet: new Set(stampsMap.keys()),
      scannedSet,
      orbitalScansCount,
      entries,
      sightingsCount,
      totalCountries,
      rank,
    };
  }

  _renderLogbookDrawer() {
    const data = this._normalizeLogbook(this._lastLogbook);
    this.updateBadgeCount(data.stamps.length, data.totalCountries);

    const rank = data.rank;
    const tabsHtml = `
      <div class="v-drawer-tabs" role="tablist" aria-label="Captain's Logbook Sections">
        <button type="button" class="v-drawer-tab ${this._logbookTab === 'overview' ? 'is-active' : ''}" role="tab" aria-selected="${this._logbookTab === 'overview'}" data-log-tab="overview">Stamps &amp; Miles</button>
        <button type="button" class="v-drawer-tab ${this._logbookTab === 'journal' ? 'is-active' : ''}" role="tab" aria-selected="${this._logbookTab === 'journal'}" data-log-tab="journal">Journal (${data.entries.length})</button>
        <button type="button" class="v-drawer-tab ${this._logbookTab === 'gazetteer' ? 'is-active' : ''}" role="tab" aria-selected="${this._logbookTab === 'gazetteer'}" data-log-tab="gazetteer">Places</button>
      </div>
    `;

    let bodyHtml = '';
    if (this._logbookTab === 'overview') {
      bodyHtml = this._renderLogbookOverview(data);
    } else if (this._logbookTab === 'journal') {
      bodyHtml = this._renderLogbookJournal(data);
    } else {
      bodyHtml = this._renderLogbookGazetteer(data);
    }

    const wasOpen = this._drawerOpen;
    const expandedCls = this._sheetExpanded ? ' is-sheet-expanded' : '';
    this._drawerRoot.innerHTML = `
      <div class="v-drawer-backdrop ${wasOpen ? 'is-open' : ''}" data-drawer-backdrop>
        <section class="v-drawer${expandedCls}" role="dialog" aria-modal="true" aria-label="Captain's Logbook">
          <div class="v-sheet-grabber" data-role="sheet-grabber" aria-hidden="true"><span></span></div>
          <div class="v-drawer-header">
            <div>
              <div class="v-drawer-eyebrow">${escapeHtml(rank)}</div>
              <h2 class="v-drawer-title">Captain's Logbook</h2>
            </div>
            <button type="button" class="v-drawer-close" data-drawer-close aria-label="Close Captain's Logbook">×</button>
          </div>
          ${tabsHtml}
          <div class="v-drawer-body" data-role="drawer-body">${bodyHtml}</div>
        </section>
      </div>
    `;

    this._bindDrawerInteractions();
  }

  _renderLogbookOverview(data) {
    const maxCraftKm = Math.max(1, data.shipKm, data.balloonKm, data.planeKm, data.satelliteKm);
    const shipPct = data.shipKm > 0 ? Math.max(4, Math.round((data.shipKm / maxCraftKm) * 100)) : 0;
    const balloonPct = data.balloonKm > 0 ? Math.max(4, Math.round((data.balloonKm / maxCraftKm) * 100)) : 0;
    const planePct = data.planeKm > 0 ? Math.max(4, Math.round((data.planeKm / maxCraftKm) * 100)) : 0;
    const satellitePct = data.satelliteKm > 0 ? Math.max(4, Math.round((data.satelliteKm / maxCraftKm) * 100)) : 0;

    // Regional breakdown
    const regionTotals = new Map();
    const regionVisited = new Map();
    for (const [iso, c] of this._countriesByIso.entries()) {
      const region = c?.region || c?.continent || 'World';
      regionTotals.set(region, (regionTotals.get(region) || 0) + 1);
      if (data.visitedSet.has(iso)) {
        regionVisited.set(region, (regionVisited.get(region) || 0) + 1);
      }
    }
    const regionChips = Array.from(regionTotals.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([region, total]) => {
        const vis = regionVisited.get(region) || 0;
        return `<span class="v-region-chip">${escapeHtml(region)} <strong>${vis}/${total}</strong></span>`;
      })
      .join('');

    let stampsHtml = '';
    if (data.stamps.length > 0) {
      const cards = data.stamps
        .slice()
        .reverse()
        .map((st) => {
          const c = this._countriesByIso.get(st.iso2);
          const name = st.name || c?.name || st.iso2;
          const craft = CRAFT_META[st.craft] || CRAFT_META.ship;
          const region = c?.subregion || c?.region || 'Port Stamp';
          return `
            <article class="v-stamp-card">
              <div class="v-stamp-top">
                <div class="v-stamp-flag">${renderFlagImg(this._flagsMap, st.iso2, name)}</div>
                <div class="v-stamp-info">
                  <div class="v-stamp-name">${escapeHtml(name)}</div>
                  <div class="v-stamp-meta">${craft.icon} ${escapeHtml(region)}</div>
                </div>
              </div>
              <div class="v-stamp-actions">
                <button type="button" class="v-mini-btn is-accent" data-port-iso="${escapeHtml(st.iso2)}">📖 Journal</button>
                <button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(st.iso2)}">${this._lastCraftId === 'satellite' ? '🛰️ Fly' : '🧭 Chart'}</button>
              </div>
            </article>
          `;
        })
        .join('');
      stampsHtml = `<div class="v-stamps-grid">${cards}</div>`;
    } else {
      const starterCodes = ['ES', 'MA', 'JP', 'EG', 'IS', 'BR'].filter((iso) => this._countriesByIso.has(iso));
      const starters = starterCodes
        .map((iso) => {
          const c = this._countriesByIso.get(iso);
          return `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(iso)}">${this._lastCraftId === 'satellite' ? '🛰️' : '🧭'} ${escapeHtml(c.name)}</button>`;
        })
        .join('');
      stampsHtml = `
        <div class="v-empty-vellum">
          Your vellum logbook awaits its first inked Field Stamp. Sail toward any coast, drift by Balloon, soar by Seaplane, or scan nations from 🛰️ Satellite and descend to earn your stamp.
          ${starters ? `<div class="v-starter-ports">${starters}</div>` : ''}
        </div>
      `;
    }

    const fieldPct = Math.round((data.stamps.length / Math.max(1, data.totalCountries)) * 100);
    const scanPct = Math.round((data.orbitalScansCount / Math.max(1, data.totalCountries)) * 100);

    return `
      <div class="v-stat-grid">
        <div class="v-stat-card">
          <div class="v-stat-label">Field Stamps</div>
          <div class="v-stat-val">${data.stamps.length} / ${data.totalCountries}</div>
          <div class="v-stat-sub">${fieldPct}% visited by craft</div>
        </div>
        <div class="v-stat-card is-orbital-stat">
          <div class="v-stat-label">Orbital Scans</div>
          <div class="v-stat-val">${data.orbitalScansCount} / ${data.totalCountries}</div>
          <div class="v-stat-sub">${scanPct}% scanned from LEO</div>
        </div>
        <div class="v-stat-card">
          <div class="v-stat-label">Distance</div>
          <div class="v-stat-val">${formatNumber(data.totalKm)} km</div>
          <div class="v-stat-sub">${formatNumber(data.totalNm)} NM · globe scale</div>
        </div>
        <div class="v-stat-card">
          <div class="v-stat-label">Sightings</div>
          <div class="v-stat-val">${formatNumber(data.sightingsCount)}</div>
          <div class="v-stat-sub">Wonders &amp; straits</div>
        </div>
      </div>

      <div>
        <h3 class="v-section-title">Vantage Mileage <span class="v-section-meta">km · NM</span></h3>
        <div class="v-mileage-panel">
          <div class="v-mileage-row">
            <div class="v-mileage-head">
              <span>⛵ Sailing Caravel</span>
              <strong>${formatNumber(data.shipKm)} km · ${formatNumber(data.shipKm * KM_TO_NM)} NM</strong>
            </div>
            <div class="v-mileage-track"><div class="v-mileage-fill is-ship" style="width:${shipPct}%"></div></div>
          </div>
          <div class="v-mileage-row">
            <div class="v-mileage-head">
              <span>🎈 Hot-Air Balloon</span>
              <strong>${formatNumber(data.balloonKm)} km · ${formatNumber(data.balloonKm * KM_TO_NM)} NM</strong>
            </div>
            <div class="v-mileage-track"><div class="v-mileage-fill is-balloon" style="width:${balloonPct}%"></div></div>
          </div>
          <div class="v-mileage-row">
            <div class="v-mileage-head">
              <span>✈️ Explorer Seaplane</span>
              <strong>${formatNumber(data.planeKm)} km · ${formatNumber(data.planeKm * KM_TO_NM)} NM</strong>
            </div>
            <div class="v-mileage-track"><div class="v-mileage-fill is-plane" style="width:${planePct}%"></div></div>
          </div>
          <div class="v-mileage-row">
            <div class="v-mileage-head">
              <span>🛰️ Orbital Satellite</span>
              <strong>${formatNumber(data.satelliteKm)} km · ${formatNumber(data.satelliteKm * KM_TO_NM)} NM</strong>
            </div>
            <div class="v-mileage-track"><div class="v-mileage-fill is-satellite" style="width:${satellitePct}%"></div></div>
          </div>
        </div>
      </div>

      ${regionChips ? `<div><h3 class="v-section-title">Regions Charted</h3><div class="v-region-chips">${regionChips}</div></div>` : ''}

      <div>
        <h3 class="v-section-title">Inked Port Stamps <span class="v-section-meta">${data.stamps.length} earned</span></h3>
        ${stampsHtml}
      </div>
    `;
  }

  _renderLogbookJournal(data) {
    if (!data.entries.length) {
      return `
        <div class="v-empty-vellum">
          No journal entries yet. Anchor at a harbor, cross a legendary strait, or sight a mountain beacon to inscribe your voyage log.
        </div>
      `;
    }

    const rows = data.entries
      .slice(0, 60)
      .map((entry) => {
        const craft = CRAFT_META[entry.craft || entry.craftId] || CRAFT_META.ship;
        const iso = String(entry.iso2 || entry.iso || '').toUpperCase();
        const title = entry.title || entry.placeLabel || entry.countryName || entry.name || 'Voyage Entry';
        const subParts = [];
        if (entry.note || entry.subtitle || entry.description) {
          subParts.push(entry.note || entry.subtitle || entry.description);
        } else {
          subParts.push(`Logged via ${craft.name}`);
        }
        if (entry.timestamp) {
          try {
            const d = new Date(entry.timestamp);
            if (!Number.isNaN(d.getTime())) {
              subParts.push(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            }
          } catch (_) {
            // ignore date formatting errors
          }
        }
        const badgeIcon = entry.icon || craft.icon;
        const actionBtn = iso
          ? `<button type="button" class="v-mini-btn is-accent" style="flex:0 0 auto;padding:0 12px;" data-port-iso="${escapeHtml(iso)}">📖 Journal</button>`
          : (Number.isFinite(entry.lat) && Number.isFinite(entry.lon)
              ? `<button type="button" class="v-mini-btn" style="flex:0 0 auto;padding:0 12px;" data-steer-lat="${entry.lat}" data-steer-lon="${entry.lon}" data-steer-label="${escapeHtml(title)}">🧭 Steer</button>`
              : '');

        return `
          <div class="v-journal-entry">
            <div class="v-journal-left">
              <div class="v-journal-badge" aria-hidden="true">${escapeHtml(badgeIcon)}</div>
              <div class="v-journal-copy">
                <div class="v-journal-title">${escapeHtml(title)}</div>
                <div class="v-journal-sub">${escapeHtml(subParts.join(' · '))}</div>
              </div>
            </div>
            ${actionBtn}
          </div>
        `;
      })
      .join('');

    return `<div class="v-journal-list">${rows}</div>`;
  }

  _renderLogbookGazetteer(data) {
    this._ensureAdmin1IndexLoaded();
    const listHtml = this._buildGazetteerRowsHtml(data.visitedSet, data.scannedSet, this._gazetteerQuery);
    return `
      <input
        type="search"
        class="v-search-input"
        data-role="gazetteer-search"
        placeholder="Search countries, landmarks and regions…"
        value="${escapeHtml(this._gazetteerQuery)}"
        aria-label="Search countries, capitals, landmarks and regions"
      />
      <div class="v-gazetteer-list" data-role="gazetteer-list">${listHtml}</div>
    `;
  }

  _buildGazetteerRowsHtml(visitedSet, scannedSet, value) {
    return this._gazetteerResults(visitedSet, scannedSet, value, value.trim() ? 'all' : 'countries').html;
  }

  _gazetteerResults(visitedSet, scannedSet, value, scope) {
    this._placeIndex ??= placeIndex(this._countriesByIso);
    const groups = findPlaces(this._placeIndex, this._admin1Index, value, scope, visitedSet, scannedSet);
    const rows = key => groups.find(g => g.key === key)?.rows ?? [];
    const filteredNations = rows('countries').map(row => row.country);
    const matchedRegions = rows('regions');
    const isSatellite = this._lastCraftId === 'satellite';
    const navLabel = isSatellite ? 'Fly' : 'Chart';
    const landmarkRows = rows('landmarks').map(({ iso, country, landmark, index }) => {
      const context = [landmark.state, country.name].filter(Boolean).join(' · ');
      return `
        <button type="button" class="v-gaz-row is-landmark" data-visit-iso="${escapeHtml(iso)}" data-visit-index="${index}">
          <span class="v-stamp-info">
            <span class="v-gaz-name">${escapeHtml(landmark.name)}</span>
            <span class="v-gaz-sub">${escapeHtml(context)}</span>
          </span>
          <span class="v-visit-action">Visit <span aria-hidden="true">↗</span></span>
        </button>
      `;
    }).join('');

    const nationRows = filteredNations
      .map((c) => {
        const iso = String(c.iso2 || '').toUpperCase();
        const name = c.name || iso;
        const isVisited = visitedSet.has(iso);
        const isScanned = !isVisited && scannedSet.has(iso);
        const sub = [c.capital, c.region].filter(Boolean).join(' · ');

        const badgeSuffix = isVisited ? ' ✓' : isScanned ? ' · Scanned' : '';
        const rowStateCls = isVisited ? 'is-visited' : isScanned ? 'is-scanned' : '';
        const portBtnCls = isVisited
          ? 'v-mini-btn is-accent'
          : isScanned
            ? 'v-mini-btn is-orbital'
            : 'v-mini-btn';
        const portBtnLabel = isSatellite ? 'Open' : isVisited
          ? 'Journal'
          : isScanned
            ? 'Scan'
            : 'Preview';
        const portBtnTitle = isSatellite ? `Open ${name} on Earth` : isVisited
          ? `Open Field-Stamped Journal for ${name}`
          : isScanned
            ? `Open Orbital Scan for ${name} (descend to earn Field Stamp)`
            : `Preview ${name} (travel there to earn Field Stamp)`;
        const navTitle = isSatellite ? `Fly orbital view to ${name}` : `Chart course to ${name}`;

        return `
          <div class="v-gaz-row ${rowStateCls}">
            <div class="v-gaz-info">
              <div class="v-gaz-flag">${renderFlagImg(this._flagsMap, iso, name)}</div>
              <div class="v-stamp-info">
                <div class="v-gaz-name">${escapeHtml(name)}${badgeSuffix}</div>
                <div class="v-gaz-sub">${escapeHtml(sub || iso)}</div>
              </div>
            </div>
            <div class="v-gaz-btns">
              ${isSatellite ? '' : `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(iso)}" aria-label="${escapeHtml(navTitle)}" title="${escapeHtml(navTitle)}">${navLabel}</button>`}
              <button type="button" class="${portBtnCls}" data-port-iso="${escapeHtml(iso)}" aria-label="${escapeHtml(portBtnTitle)}" title="${escapeHtml(portBtnTitle)}">${portBtnLabel}</button>
            </div>
          </div>
        `;
      })
      .join('');

    const regionRows = matchedRegions.length
      ? `
        ${matchedRegions.map((adm) => {
          const hasCoords = Number.isFinite(adm.lat) && Number.isFinite(adm.lon);
          const goBtn = hasCoords
            ? `<button type="button" class="v-mini-btn" data-steer-lat="${adm.lat}" data-steer-lon="${adm.lon}" data-steer-label="${escapeHtml(`${adm.name}, ${adm.countryName}`)}" data-region-iso="${escapeHtml(adm.iso2)}" title="${escapeHtml(`${isSatellite ? 'Fly to' : 'Steer to'} ${adm.name}`)}">${isSatellite ? 'Fly' : 'Steer'}</button>`
            : `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(adm.iso2)}">${navLabel}</button>`;
          return `
            <div class="v-gaz-row is-region" role="group" aria-label="${escapeHtml(adm.name)}, ${escapeHtml(adm.countryName)}">
              <div class="v-gaz-info">
                <div class="v-gaz-flag">${renderFlagImg(this._flagsMap, adm.iso2, adm.countryName)}</div>
                <div class="v-stamp-info">
                  <div class="v-gaz-name">${escapeHtml(adm.name)}</div>
                  <div class="v-gaz-sub">${escapeHtml(adm.type)} · ${escapeHtml(adm.countryName)}</div>
                </div>
              </div>
              <div class="v-gaz-btns">
                ${goBtn}
                <button type="button" class="v-mini-btn" data-port-iso="${escapeHtml(adm.iso2)}" title="Open ${escapeHtml(adm.countryName)}">${escapeHtml(adm.iso2)}</button>
              </div>
            </div>
          `;
        }).join('')}
      `
      : '';

    const labels = { countries: 'Countries', landmarks: 'Landmarks', regions: 'Regions' };
    const markup = { countries: nationRows, landmarks: landmarkRows, regions: regionRows };
    const html = groups.map(({ key, total }) =>
      `<div class="v-gaz-divider" role="heading" aria-level="3">${labels[key]} · ${total}</div>${markup[key]}`
    ).join('') || '<div class="v-empty-vellum">No matching places. Try a different name or spelling.</div>';
    return {
      html,
      count: groups.reduce((n, group) => n + group.rows.length, 0),
      total: groups.reduce((n, group) => n + group.total, 0)
    };
  }

  _renderChallengesTab() {
    const cards = CHALLENGE_LAUNCH_CARDS.map((card) => `
      <article class="v-challenge-card" data-challenge-kind="${escapeHtml(card.kind)}">
        <div class="v-challenge-head">
          <div class="v-challenge-icon" aria-hidden="true">${card.icon}</div>
          <div class="v-challenge-copy">
            <div class="v-challenge-title-row">
              <h3 class="v-voyage-title">${escapeHtml(card.title)}</h3>
              <span class="v-craft-tag">${escapeHtml(card.badge)}</span>
            </div>
            <p class="v-voyage-desc">${escapeHtml(card.desc)}</p>
          </div>
        </div>
        <div class="v-voyage-footer">
          <button type="button" class="v-btn-brass v-challenge-btn" data-launch-challenge="${escapeHtml(card.kind)}">
            <span>${card.icon}</span>
            <span>${escapeHtml(card.cta)}</span>
          </button>
        </div>
      </article>
    `).join('');

    return `<div class="v-challenge-grid">${cards}</div>`;
  }

  _renderVoyagesDrawer() {
    const voyages = this._lastVoyagesList || [];
    const active = this._lastActiveVoyage;
    const activeId = active && active.active !== false && !active.completed && !active.isComplete
      ? (active.voyageId || active.id || active.voyage?.id || null)
      : null;

    const tabsHtml = `
      <div class="v-drawer-tabs" role="tablist" aria-label="Voyages and Challenges Sections">
        <button type="button" class="v-drawer-tab ${this._voyagesTab === 'voyages' ? 'is-active' : ''}" role="tab" aria-selected="${this._voyagesTab === 'voyages'}" data-voyage-tab="voyages">🧭 Grand Voyages</button>
        <button type="button" class="v-drawer-tab ${this._voyagesTab === 'challenges' ? 'is-active' : ''}" role="tab" aria-selected="${this._voyagesTab === 'challenges'}" data-voyage-tab="challenges">🎯 Challenges &amp; Expeditions</button>
      </div>
    `;

    let bodyHtml = '';
    if (this._voyagesTab === 'challenges') {
      bodyHtml = this._renderChallengesTab();
    } else {
      let activeBannerHtml = '';
      if (activeId) {
        const title = active.title || active.name || active.voyage?.title || 'Active Grand Voyage';
        const stops = active.stops || active.voyage?.stops || [];
        const curIdx = Number(active.currentStopIndex ?? active.stopIndex ?? 0);
        const nextStop = active.nextStop || active.currentStop || stops[curIdx] || null;
        const stopName = nextStop?.name || nextStop?.label || 'Next Waypoint';
        const distPart = Number.isFinite(active.distanceKm) ? ` · ${formatNumber(active.distanceKm)} km away` : '';

        activeBannerHtml = `
          <div class="v-active-voyage-banner">
            <div>
              <div class="v-drawer-eyebrow">Active Expedition</div>
              <div class="v-voyage-title">${escapeHtml(title)}</div>
              <p class="v-voyage-desc">Next waypoint: <strong>${escapeHtml(stopName)}</strong>${escapeHtml(distPart)}</p>
            </div>
            <div class="v-voyage-footer">
              ${nextStop && Number.isFinite(nextStop.lat) && Number.isFinite(nextStop.lon)
                ? `<button type="button" class="v-btn-brass" data-steer-lat="${nextStop.lat}" data-steer-lon="${nextStop.lon}" data-steer-label="${escapeHtml(stopName)}">🧭 Steer to Next Stop</button>`
                : ''}
              <button type="button" class="v-btn-ghost" data-drawer-clear-voyage>Leave Route</button>
            </div>
          </div>
        `;
      }

      const cardsHtml = voyages.length
        ? voyages.map((v) => {
            const isThisActive = Boolean(activeId && v.id === activeId);
            const craftKey = v.recommendedCraft || v.craft || v.startCraft || 'multi';
            const craftBadge = craftKey === 'ship'
              ? '⛵ Maritime'
              : craftKey === 'balloon'
                ? '🎈 Balloon'
                : craftKey === 'plane'
                  ? '✈️ Seaplane'
                  : '🌍 Multi-Craft';

            const stops = Array.isArray(v.stops) ? v.stops : [];
            const curIdx = isThisActive ? Number(active?.currentStopIndex ?? active?.stopIndex ?? 0) : -1;
            const completedSet = new Set(
              Array.isArray(active?.completedStops)
                ? active.completedStops
                : active?.completedStops instanceof Set
                  ? Array.from(active.completedStops)
                  : []
            );

            const stopsHtml = stops
              .map((st, idx) => {
                const label = st.name || st.label || `Stop ${idx + 1}`;
                const isDone = isThisActive && (completedSet.has(idx) || idx < curIdx);
                const isCur = isThisActive && idx === curIdx;
                const statusCls = isDone ? 'is-done' : isCur ? 'is-current' : '';
                const prefix = isDone ? '✓' : `${idx + 1}.`;
                if (Number.isFinite(st.lat) && Number.isFinite(st.lon)) {
                  return `<button type="button" class="v-stop-chip v-stop-chip-btn ${statusCls}" data-steer-lat="${st.lat}" data-steer-lon="${st.lon}" data-steer-label="${escapeHtml(label)}" title="Steer toward ${escapeHtml(label)}">${prefix} ${escapeHtml(label)}</button>`;
                }
                return `<span class="v-stop-chip ${statusCls}">${prefix} ${escapeHtml(label)}</span>`;
              })
              .join('');

            const isCompletedVoyage = this._completedVoyagesSet.has(v.id);
            const footerBtns = isThisActive
              ? `<span class="v-craft-tag">✓ Currently Sailing</span>
                 <button type="button" class="v-btn-ghost" data-drawer-clear-voyage>Leave Route</button>`
              : `<button type="button" class="v-btn-brass" data-start-voyage="${escapeHtml(v.id)}">🧭 ${isCompletedVoyage ? 'Sail Again' : 'Embark on Voyage'}</button>` +
                (isCompletedVoyage ? `<span class="v-craft-tag">★ Completed</span>` : '');

            return `
              <article class="v-voyage-card ${isThisActive ? 'is-active' : ''}">
                <div class="v-voyage-head">
                  <div>
                    <h3 class="v-voyage-title">${escapeHtml(v.icon ? `${v.icon} ${v.title || v.name}` : (v.title || v.name || 'Grand Voyage'))}</h3>
                    <p class="v-voyage-desc">${escapeHtml(v.description || v.subtitle || v.tagline || '')}</p>
                  </div>
                  <span class="v-craft-tag">${escapeHtml(craftBadge)}</span>
                </div>
                ${stopsHtml ? `<div class="v-stops-strip">${stopsHtml}</div>` : ''}
                <div class="v-voyage-footer">${footerBtns}</div>
              </article>
            `;
          }).join('')
        : `<div class="v-empty-vellum">Curated Grand Voyages are loading their charts…</div>`;

      bodyHtml = `${activeBannerHtml}${cardsHtml}`;
    }

    const wasOpen = this._drawerOpen;
    const expandedCls = this._sheetExpanded ? ' is-sheet-expanded' : '';
    const drawerTitle = this._voyagesTab === 'challenges' ? 'Challenges & Expeditions' : 'Grand Voyages';
    const drawerEyebrow = this._voyagesTab === 'challenges'
      ? 'Global Quests · Story Routes · Compare'
      : 'Curated Global Expeditions';

    this._drawerRoot.innerHTML = `
      <div class="v-drawer-backdrop ${wasOpen ? 'is-open' : ''}" data-drawer-backdrop>
        <section class="v-drawer${expandedCls}" role="dialog" aria-modal="true" aria-label="Grand Voyages and Challenges">
          <div class="v-sheet-grabber" data-role="sheet-grabber" aria-hidden="true"><span></span></div>
          <div class="v-drawer-header">
            <div>
              <div class="v-drawer-eyebrow">${drawerEyebrow}</div>
              <h2 class="v-drawer-title">${drawerTitle}</h2>
            </div>
            <button type="button" class="v-drawer-close" data-drawer-close aria-label="Close Voyages and Challenges">×</button>
          </div>
          ${tabsHtml}
          <div class="v-drawer-body" data-role="drawer-body">${bodyHtml}</div>
        </section>
      </div>
    `;

    this._bindDrawerInteractions();
  }

  _goToPlace(button, onVisitLandmark = this._callbacks.onVisitLandmark) {
    const d = button.dataset;
    if (d.visitIso) return onVisitLandmark?.(d.visitIso, Number(d.visitIndex));
    if (d.chartIso) return this._callbacks.onFastChartToCountry?.(d.chartIso);
    if (d.portIso) return this._callbacks.onOpenPortForCountry?.(d.portIso);
    const lat = Number(d.steerLat);
    const lon = Number(d.steerLon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    const name = d.steerLabel || 'Waypoint';
    if (d.regionIso && this._callbacks.onSelectRegion) {
      this._callbacks.onSelectRegion({ iso2: d.regionIso, lat, lon, name });
    } else {
      this._callbacks.onSteerToStop?.(lat, lon, name);
    }
  }

  _bindDrawerInteractions() {
    this._teardownDrawerDrag();
    const backdrop = this._drawerRoot?.querySelector('[data-drawer-backdrop]');
    this._drawerEl = backdrop?.querySelector('.v-drawer') || null;
    if (!backdrop) return;

    this._syncDrawerVisualViewport();

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest?.('[data-drawer-close]')) {
        this.closeDrawer();
        return;
      }

      const tabBtn = e.target.closest?.('[data-log-tab]');
      if (tabBtn) {
        const nextTab = tabBtn.getAttribute('data-log-tab');
        if (nextTab && nextTab !== this._logbookTab) {
          this._logbookTab = nextTab;
          if (nextTab === 'gazetteer') {
            this._ensureAdmin1IndexLoaded();
          }
          this._renderLogbookDrawer();
        }
        return;
      }

      const voyageTabBtn = e.target.closest?.('[data-voyage-tab]');
      if (voyageTabBtn) {
        const nextTab = voyageTabBtn.getAttribute('data-voyage-tab');
        if (nextTab && nextTab !== this._voyagesTab) {
          this._voyagesTab = nextTab;
          this._renderVoyagesDrawer();
        }
        return;
      }

      const challengeBtn = e.target.closest?.('[data-launch-challenge]');
      if (challengeBtn) {
        const kind = challengeBtn.getAttribute('data-launch-challenge');
        this.closeDrawer();
        if (kind) {
          if (typeof this._callbacks.onLaunchChallenge === 'function') {
            this._callbacks.onLaunchChallenge(kind);
          } else if (kind === 'compare') {
            this._callbacks.onOpenCompare?.();
          }
        }
        return;
      }

      const startBtn = e.target.closest?.('[data-start-voyage]');
      if (startBtn) {
        const voyageId = startBtn.getAttribute('data-start-voyage');
        this.closeDrawer();
        if (voyageId) this._callbacks.onStartVoyage?.(voyageId);
        return;
      }

      if (e.target.closest?.('[data-drawer-clear-voyage]')) {
        this._callbacks.onClearVoyage?.();
        this._lastActiveVoyage = null;
        this._renderVoyagesDrawer();
        return;
      }

      const destination = e.target.closest?.('[data-steer-lat][data-steer-lon], [data-chart-iso], [data-port-iso], [data-visit-iso]');
      if (destination) {
        this.closeDrawer();
        this._goToPlace(destination);
      }
    });

    const searchInput = backdrop.querySelector('[data-role="gazetteer-search"]');
    if (searchInput) {
      const list = backdrop.querySelector('[data-role="gazetteer-list"]');
      backdrop.addEventListener('keydown', e => navigateResults(e, searchInput, list));
      searchInput.addEventListener('input', (e) => {
        this._gazetteerQuery = e.target.value || '';
        const listEl = backdrop.querySelector('[data-role="gazetteer-list"]');
        if (listEl) {
          const data = this._normalizeLogbook(this._lastLogbook);
          listEl.innerHTML = this._buildGazetteerRowsHtml(data.visitedSet, data.scannedSet, this._gazetteerQuery);
        }
      });
      searchInput.addEventListener('focus', () => {
        this._syncDrawerVisualViewport();
      });
    }

    this._bindDrawerSheetDrag(backdrop);
  }

  _bindDrawerSheetDrag(backdrop) {
    const drawerEl = this._drawerEl || backdrop?.querySelector('.v-drawer');
    if (!drawerEl) return;

    const grabber = drawerEl.querySelector('[data-role="sheet-grabber"]');
    const header = drawerEl.querySelector('.v-drawer-header');
    const handles = [grabber, header].filter(Boolean);
    if (!handles.length) return;

    const onHandlePointerDown = (e) => {
      if (this._disposed || !this._drawerOpen) return;
      if (typeof window === 'undefined' || window.innerWidth > 860) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest?.('[data-drawer-close], .v-drawer-close, button, a, input, textarea, select')) {
        return;
      }

      this._teardownDrawerDrag();

      const now = nowMs();
      const handleEl = e.currentTarget;
      const pointerId = e.pointerId;
      const isGrabber = handleEl === grabber;

      try {
        handleEl.setPointerCapture?.(pointerId);
      } catch {
        // Ignore synthetic pointer capture failures
      }

      const drag = {
        pointerId,
        handleEl,
        isGrabber,
        startY: e.clientY,
        startTime: now,
        lastY: e.clientY,
        lastTime: now,
        dy: 0,
        vy: 0,
        hasMoved: false,
        onMove: null,
        onUp: null,
        onCancel: null,
      };

      drag.onMove = (ev) => {
        if (!this._drawerDrag || ev.pointerId !== drag.pointerId) return;
        const t = nowMs();
        const dy = ev.clientY - drag.startY;
        const stepDy = ev.clientY - drag.lastY;
        const dt = Math.max(1, t - drag.lastTime);

        if (stepDy !== 0) {
          const instVy = stepDy / dt;
          drag.vy = drag.hasMoved ? drag.vy * 0.4 + instVy * 0.6 : instVy;
        }
        drag.lastY = ev.clientY;
        drag.lastTime = t;
        drag.dy = dy;

        if (!drag.hasMoved && Math.abs(dy) >= 4) {
          drag.hasMoved = true;
          drawerEl.classList.add('is-dragging');
        }

        if (drag.hasMoved) {
          if (ev.cancelable) ev.preventDefault();
          if (dy > 0) {
            drawerEl.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
          } else {
            const resist = this._sheetExpanded ? 0.2 : 0.65;
            const cap = this._sheetExpanded ? -24 : -140;
            const pullY = Math.max(cap, dy * resist);
            drawerEl.style.transform = `translate3d(0, ${pullY.toFixed(1)}px, 0)`;
          }
        }
      };

      const finishDrag = (ev, isCancel) => {
        if (!this._drawerDrag || ev.pointerId !== drag.pointerId) return;
        const t = nowMs();
        const finalY = Number.isFinite(ev.clientY) ? ev.clientY : drag.lastY;
        const dy = finalY - drag.startY;
        const elapsed = Math.max(1, t - drag.startTime);
        const avgVy = dy / elapsed;
        let instVy = drag.vy;
        if (t - drag.lastTime > 120) {
          instVy = 0;
        } else if (finalY !== drag.lastY && t > drag.lastTime) {
          const stepVy = (finalY - drag.lastY) / Math.max(1, t - drag.lastTime);
          instVy = drag.hasMoved ? drag.vy * 0.4 + stepVy * 0.6 : stepVy;
        }
        const vy = instVy * dy > 0 && Math.abs(instVy) > Math.abs(avgVy) ? instVy : avgVy;

        const wasGrabber = drag.isGrabber;
        const targetEl = this._drawerEl || drawerEl;

        this._teardownDrawerDrag();
        targetEl.classList.remove('is-dragging');

        if (isCancel) {
          targetEl.style.removeProperty('transform');
          targetEl.classList.toggle('is-sheet-expanded', this._sheetExpanded);
          return;
        }

        // Quick tap on grabber toggles compact <-> expanded
        if (wasGrabber && Math.abs(dy) < 12 && elapsed < 300) {
          this._sheetExpanded = !this._sheetExpanded;
          targetEl.classList.toggle('is-sheet-expanded', this._sheetExpanded);
          targetEl.style.removeProperty('transform');
          return;
        }

        // Swipe UP: ALWAYS expand (never collapse an already-expanded sheet!)
        if (dy < -36 || (dy <= -12 && vy < -0.32)) {
          this._sheetExpanded = true;
          targetEl.classList.toggle('is-sheet-expanded', true);
          targetEl.style.removeProperty('transform');
          return;
        }

        // Swipe DOWN: expanded -> collapse to compact FIRST; compact -> dismiss
        if (this._sheetExpanded) {
          if (dy > 50 || (dy >= 12 && vy > 0.38)) {
            this._sheetExpanded = false;
            targetEl.classList.toggle('is-sheet-expanded', false);
            targetEl.style.removeProperty('transform');
            return;
          }
        } else if (dy > 75 || (dy >= 12 && vy > 0.48)) {
          this.closeDrawer({ swipeDismiss: true });
          return;
        }

        targetEl.classList.toggle('is-sheet-expanded', this._sheetExpanded);
        targetEl.style.removeProperty('transform');
      };

      drag.onUp = (ev) => finishDrag(ev, false);
      drag.onCancel = (ev) => finishDrag(ev, true);

      this._drawerDrag = drag;
      window.addEventListener('pointermove', drag.onMove, { passive: false });
      window.addEventListener('pointerup', drag.onUp);
      window.addEventListener('pointercancel', drag.onCancel);
    };

    for (const h of handles) {
      h.addEventListener('pointerdown', onHandlePointerDown);
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this.closeSearch(false);

    this._stopClimbHold();
    this._teardownDrawerDrag();
    this._suppressCraftClicksUntil = 0;
    this._suppressedClickMap.clear();
    this._drawerEl = null;
    this.clearSighting();
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    this._hudRoot?.removeEventListener('click', this._onHudClick);
    this._hudRoot?.removeEventListener('pointerdown', this._onHudPointerDown);
    this._hudRoot?.removeEventListener('keydown', this._onHudKeyDown);
    window.removeEventListener('pointerup', this._stopClimbHold);
    window.removeEventListener('pointercancel', this._stopClimbHold);
    window.removeEventListener('blur', this._stopClimbHold);
    window.removeEventListener('keydown', this._onWindowKeyDown);
    window.removeEventListener('resize', this._onWindowResize);
    if (typeof window !== 'undefined' && window.visualViewport && this._onVisualViewportChange) {
      window.visualViewport.removeEventListener('resize', this._onVisualViewportChange);
      window.visualViewport.removeEventListener('scroll', this._onVisualViewportChange);
    }

    document.body?.classList.remove(
      'voyage-welcome-open',
      'voyage-dossier-open',
      'voyage-drawer-open',
      'voyage-rudder-visible',
      'has-active-voyage',
      'is-satellite-mode',
      'lens-legend-visible',
      'radio-active'
    );
    document.documentElement?.style?.removeProperty('--topbar-h-actual');

    if (this._hudRoot) this._hudRoot.innerHTML = '';
    if (this._drawerRoot) this._drawerRoot.innerHTML = '';
  }
}

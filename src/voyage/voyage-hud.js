/**
 * World Voyage Odyssey — Minimalist Diegetic HUD & Expedition Drawers
 * Zero per-frame innerHTML thrashing: DOM-pooled 60 FPS telemetry updates,
 * GPU-composited scrolling compass tape, horizon sightings, port arrival ribbon,
 * Captain's Logbook, and Grand Voyages slide-over drawers.
 */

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
};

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
  constructor({ hudRoot, drawerRoot, flagsMap = {}, countries = [], callbacks = {} } = {}) {
    this._hudRoot = hudRoot || document.getElementById('voyage-hud');
    this._drawerRoot = drawerRoot || document.getElementById('voyage-drawer-root');
    this._flagsMap = flagsMap || {};
    this._countriesByIso = buildCountriesMap(countries);
    this._callbacks = callbacks || {};

    this._compassHalfW = 100;
    this._resizeObserver = null;
    this._disposed = false;

    // UI states
    this._welcomeVisible = true;
    this._drawerOpen = false;
    this._drawerKind = null; // 'logbook' | 'voyages'
    this._logbookTab = 'overview';
    this._gazetteerQuery = '';
    this._dossierOpen = false;
    this._rudderVisible = Boolean(
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)')?.matches || (navigator.maxTouchPoints || 0) > 0)
    );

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
    this.updateBadgeCount(0, this._totalCountries);
    if (document.body) {
      document.body.classList.add('voyage-welcome-open');
    }
  }

  _mountHUD() {
    if (!this._hudRoot) return;

    const compassTicks = buildCompassTapeMarkup();
    this._hudRoot.innerHTML = `
      <header class="v-topbar" role="banner" aria-label="Voyage Navigation Bar">
        <div class="v-top-left">
          <a href="./index.html" class="v-pill-btn v-atlas-link" title="Return to Living World Atlas" aria-label="Return to Living World Atlas">
            <span class="v-btn-icon" aria-hidden="true">🌍</span>
            <span class="v-btn-label">Atlas</span>
          </a>
          <button type="button" class="v-icon-btn" data-action="cycle-sun" title="Lighting: Daylight (Press D)" aria-label="Cycle daylight, twilight, and night">
            <span class="v-btn-icon" data-role="sun-icon" aria-hidden="true">☀️</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="toggle-fog" aria-pressed="false" title="Parchment Fog-of-War (Press F)" aria-label="Toggle Parchment Fog-of-War">
            <span class="v-btn-icon" aria-hidden="true">🗺️</span>
          </button>
          <button type="button" class="v-icon-btn" data-action="toggle-mute" aria-pressed="false" title="Mute / Unmute Ambient Audio (Press M)" aria-label="Toggle audio mute">
            <span class="v-btn-icon" data-role="mute-icon" aria-hidden="true">🔊</span>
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
          <button type="button" class="v-pill-btn" data-action="open-voyages" title="Curated Grand Voyages (Press G)" aria-label="Open Grand Voyages">
            <span class="v-btn-icon" aria-hidden="true">🧭</span>
            <span class="v-btn-label">Voyages</span>
          </button>
          <button type="button" class="v-pill-btn" data-action="toggle-camera" aria-pressed="false" title="Toggle Follow / Orbital Chart View (Press V)" aria-label="Toggle camera mode">
            <span class="v-btn-icon" data-role="cam-icon" aria-hidden="true">🎥</span>
            <span class="v-btn-label" data-role="cam-label">Orbit</span>
          </button>
        </div>
      </header>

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

      <div class="v-port-banner" data-role="port-banner" role="region" aria-label="Port Arrival Controls">
        <span class="v-port-banner-text" data-role="port-banner-text">Arrived in Port</span>
        <button type="button" class="v-port-resume-btn" data-action="resume-voyage">Resume Voyage</button>
      </div>

      <div class="v-bottom-dock" data-role="bottom-dock">
        <div class="v-arrival-pill" data-role="arrival-pill" role="region" aria-label="Port Arrival Prompt">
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

        <nav class="v-craft-bar" aria-label="Exploration Craft Switcher">
          <div class="v-craft-segment" role="group" aria-label="Select exploration craft">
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
          <div class="v-welcome-eyebrow">Living World Atlas · Open-World Expedition</div>
          <h1 class="v-welcome-title">World Voyage Odyssey</h1>
          <p class="v-welcome-tagline">Sail sunlit oceans, drift across planetary trade winds, and touch down in all 197 living nations.</p>
          <div class="v-welcome-crafts">
            <div class="v-welcome-craft-chip">
              <strong>⛵ Caravel</strong>
              <span>Oceans &amp; Straits</span>
            </div>
            <div class="v-welcome-craft-chip">
              <strong>🎈 Balloon</strong>
              <span>Wind Drift</span>
            </div>
            <div class="v-welcome-craft-chip">
              <strong>✈️ Seaplane</strong>
              <span>Global Horizon</span>
            </div>
          </div>
          <div class="v-welcome-actions">
            <button type="button" class="v-btn-brass" data-action="dismiss-welcome">⛵ Set Sail</button>
            <button type="button" class="v-btn-ghost" data-action="welcome-voyages">🧭 Grand Voyages</button>
          </div>
          <div class="v-welcome-hint">
            <span class="v-welcome-hint-desktop">WASD / Arrows steer · 1 2 3 switch craft · Enter anchor · Click Earth to set course</span>
            <span class="v-welcome-hint-touch">Drag brass rudder or tap Earth to steer · Pinch to zoom · Tap to dock</span>
          </div>
        </div>
      </div>
    `;

    // Cache DOM references once for zero-allocation 60 FPS updates
    const q = (sel) => this._hudRoot.querySelector(sel);
    this._el = {
      sunBtn: q('[data-action="cycle-sun"]'),
      sunIcon: q('[data-role="sun-icon"]'),
      fogBtn: q('[data-action="toggle-fog"]'),
      muteBtn: q('[data-action="toggle-mute"]'),
      muteIcon: q('[data-role="mute-icon"]'),
      rudderBtn: q('[data-action="toggle-rudder"]'),
      badgeCount: q('[data-role="badge-count"]'),
      camBtn: q('[data-action="toggle-camera"]'),
      camIcon: q('[data-role="cam-icon"]'),
      camLabel: q('[data-role="cam-label"]'),
      heading: q('[data-role="heading"]'),
      compassViewport: q('[data-role="compass-viewport"]'),
      compassTape: q('[data-role="compass-tape"]'),
      windChip: q('[data-role="wind-chip"]'),
      windArrow: q('[data-role="wind-arrow"]'),
      windSpeed: q('[data-role="wind-speed"]'),
      location: q('[data-role="location"]'),
      sightingToast: q('[data-role="sighting-toast"]'),
      sightingIcon: q('[data-role="sighting-icon"]'),
      sightingText: q('[data-role="sighting-text"]'),
      sightingSub: q('[data-role="sighting-sub"]'),
      voyageTracker: q('[data-role="voyage-tracker"]'),
      trackerEyebrow: q('[data-role="tracker-eyebrow"]'),
      trackerStop: q('[data-role="tracker-stop"]'),
      portBanner: q('[data-role="port-banner"]'),
      portBannerText: q('[data-role="port-banner-text"]'),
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
        case 'toggle-rudder':
          this._callbacks.onToggleRudder?.();
          break;
        case 'toggle-camera':
          this._callbacks.onToggleCameraMode?.();
          break;
        case 'dock-explore':
          if (this._consumeSuppressedClick('action:dock-explore')) break;
          this._callbacks.onDockOrExplore?.();
          break;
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
            this.openVoyagesDrawer(this._lastVoyagesList, this._lastActiveVoyage);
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
            this.openVoyagesDrawer(this._lastVoyagesList, this._lastActiveVoyage);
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
          this._callbacks.onDockOrExplore?.();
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
    const vp = this._el.compassViewport;
    if (vp && typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = entry.contentRect?.width;
          if (w && w > 10) {
            this._compassHalfW = w * 0.5;
            this._lastTapeX = null; // force smooth re-centering on next tick
          }
        }
      });
      this._resizeObserver.observe(vp);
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

  _setActiveCraftUI(craftId) {
    const normalized = CRAFT_META[craftId] ? craftId : 'ship';
    if (normalized === this._lastCraftId) return;
    this._lastCraftId = normalized;
    for (const btn of this._el.craftBtns) {
      const isActive = btn.getAttribute('data-craft') === normalized;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
    if (this._el.balloonAlt) {
      this._el.balloonAlt.hidden = normalized !== 'balloon';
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

    // 3. Wind-vane indicator
    const wind = senseState?.wind || craftState.wind || null;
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
    const windBelt =
      senseState?.windBelt?.shortName ||
      senseState?.windBelt?.name ||
      wind?.beltName ||
      wind?.belt ||
      wind?.label ||
      wind?.name ||
      inferWindBelt(craftState.lat);
    const windBeltFull = senseState?.windBelt?.name || wind?.beltName || windBelt;
    if (this._el.windChip && windBeltFull !== this._lastWindTitle) {
      this._lastWindTitle = windBeltFull;
      this._el.windChip.title = `${windBeltFull} · ${windSpeedText} (${degToCardinal(windDeg)})`;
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
    if (senseState) {
      if (senseState.locationTitle) {
        return senseState.locationSubtitle
          ? `${senseState.locationTitle} · ${senseState.locationSubtitle}`
          : String(senseState.locationTitle);
      }

      const explicit = senseState.locationLabel || senseState.placeLabel || senseState.locationText;
      if (explicit) return String(explicit);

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

  setCameraModeUI(mode) {
    const isOrbit = String(mode || '').toLowerCase() === 'orbit';
    if (this._el.camIcon) this._el.camIcon.textContent = isOrbit ? '🌐' : '🎥';
    if (this._el.camLabel) this._el.camLabel.textContent = isOrbit ? 'Follow' : 'Orbit';
    if (this._el.camBtn) {
      this._el.camBtn.classList.toggle('is-active', isOrbit);
      this._el.camBtn.setAttribute('aria-pressed', isOrbit ? 'true' : 'false');
      this._el.camBtn.title = isOrbit
        ? 'Return to Follow Horizon Camera (Press V)'
        : 'Switch to Orbital Chart View (Press V)';
    }
  }

  setDossierOpenUI(isOpen, portMeta = null) {
    this._dossierOpen = Boolean(isOpen);
    document.body?.classList.toggle('voyage-dossier-open', this._dossierOpen);

    if (this._dossierOpen) {
      this._lastArrivalKey = '';
      this._el.arrivalPill?.classList.remove('is-visible');

      const mode = portMeta?.mode || 'arrival';
      const countryName = portMeta?.countryName || portMeta?.country?.name || portMeta?.name || '';

      if (this._el.portBannerText) {
        if (mode === 'preview') {
          const nationPart = countryName ? ` · <strong>${escapeHtml(countryName)}</strong>` : '';
          this._el.portBannerText.innerHTML =
            `📖 Atlas Preview${nationPart} · Visit to earn Stamp`;
        } else if (mode === 'logbook') {
          const nationPart = countryName ? ` · <strong>${escapeHtml(countryName)}</strong>` : '';
          this._el.portBannerText.innerHTML =
            `📖 Logbook Entry${nationPart} · Stamped`;
        } else {
          const craftId = portMeta?.craft || portMeta?.craftId || this._lastCraftId;
          const craft = CRAFT_META[craftId] || CRAFT_META.ship;
          const nation = portMeta?.countryName || portMeta?.name || '';
          const stampText = portMeta?.stampNumber
            ? ` · Stamp #${escapeHtml(portMeta.stampNumber)}`
            : portMeta?.isNewStamp
              ? ' · New Stamp Earned'
              : '';
          this._el.portBannerText.innerHTML =
            `Arrived via <strong>${craft.icon} ${escapeHtml(craft.name)}</strong>` +
            (nation ? ` · ${escapeHtml(nation)}` : '') +
            stampText;
        }
      }
      this._el.portBanner?.classList.add('is-visible');
    } else {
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

  updateBadgeCount(visitedCount, totalCount) {
    const visited = Math.max(0, Number(visitedCount) || 0);
    const total = Math.max(1, Number(totalCount) || this._totalCountries || 197);
    this._visitedCount = visited;
    this._totalCountries = total;
    if (this._el.badgeCount) {
      this._el.badgeCount.textContent = `${visited}/${total}`;
    }
  }

  /* ========================================================================
     Captain's Logbook & Grand Voyages Slide-Over Drawers
     ======================================================================== */

  openLogbook(logbookSummary = {}, countriesByIso = null) {
    if (this._disposed || !this._drawerRoot) return;
    this._lastLogbook = logbookSummary || {};
    if (countriesByIso) {
      this._countriesByIso = buildCountriesMap(countriesByIso);
    }
    this._drawerKind = 'logbook';
    this._renderLogbookDrawer();
    this._openDrawerContainer();
  }

  openVoyagesDrawer(voyagesList = [], activeVoyageState = null) {
    if (this._disposed || !this._drawerRoot) return;
    this._lastVoyagesList = Array.isArray(voyagesList) ? voyagesList : [];
    if (activeVoyageState !== undefined) {
      this._lastActiveVoyage = activeVoyageState;
    }
    this._drawerKind = 'voyages';
    this._renderVoyagesDrawer();
    this._openDrawerContainer();
  }

  closeDrawer(opts = {}) {
    if (!this._drawerOpen) return;
    this._teardownDrawerDrag();
    this._drawerOpen = false;
    this._sheetExpanded = false;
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
    return this._drawerOpen;
  }

  _openDrawerContainer() {
    const wasOpen = this._drawerOpen;
    this._drawerOpen = true;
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
    const totalKm = Number(s.totalKm ?? (shipKm + balloonKm + planeKm)) || 0;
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

    // Normalize visited stamps list into [{ iso2, craft, timestamp, name }]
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
      totalKm,
      totalNm,
      stamps: Array.from(stampsMap.values()),
      visitedSet: new Set(stampsMap.keys()),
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
        <button type="button" class="v-drawer-tab ${this._logbookTab === 'gazetteer' ? 'is-active' : ''}" role="tab" aria-selected="${this._logbookTab === 'gazetteer'}" data-log-tab="gazetteer">197 Nations</button>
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
    const maxCraftKm = Math.max(1, data.shipKm, data.balloonKm, data.planeKm);
    const shipPct = data.shipKm > 0 ? Math.max(4, Math.round((data.shipKm / maxCraftKm) * 100)) : 0;
    const balloonPct = data.balloonKm > 0 ? Math.max(4, Math.round((data.balloonKm / maxCraftKm) * 100)) : 0;
    const planePct = data.planeKm > 0 ? Math.max(4, Math.round((data.planeKm / maxCraftKm) * 100)) : 0;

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
                <button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(st.iso2)}">🧭 Chart</button>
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
          return `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(iso)}">🧭 ${escapeHtml(c.name)}</button>`;
        })
        .join('');
      stampsHtml = `
        <div class="v-empty-vellum">
          Your vellum logbook awaits its first inked port stamp. Sail toward any coast, switch to Balloon or Seaplane, and drop anchor to record your arrival.
          ${starters ? `<div class="v-starter-ports">${starters}</div>` : ''}
        </div>
      `;
    }

    return `
      <div class="v-stat-grid">
        <div class="v-stat-card">
          <div class="v-stat-label">Distance</div>
          <div class="v-stat-val">${formatNumber(data.totalKm)} km</div>
          <div class="v-stat-sub">${formatNumber(data.totalNm)} NM · globe scale</div>
        </div>
        <div class="v-stat-card">
          <div class="v-stat-label">Nations</div>
          <div class="v-stat-val">${data.stamps.length} / ${data.totalCountries}</div>
          <div class="v-stat-sub">${Math.round((data.stamps.length / Math.max(1, data.totalCountries)) * 100)}% charted</div>
        </div>
        <div class="v-stat-card">
          <div class="v-stat-label">Sightings</div>
          <div class="v-stat-val">${formatNumber(data.sightingsCount)}</div>
          <div class="v-stat-sub">Wonders &amp; straits</div>
        </div>
      </div>

      <div>
        <h3 class="v-section-title">Craft Mileage <span class="v-section-meta">km · NM</span></h3>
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
    const query = this._gazetteerQuery.trim().toLowerCase();
    const listHtml = this._buildGazetteerRowsHtml(data.visitedSet, query);
    return `
      <input
        type="search"
        class="v-search-input"
        data-role="gazetteer-search"
        placeholder="Search any of 197 nations, capitals, or regions…"
        value="${escapeHtml(this._gazetteerQuery)}"
        aria-label="Search nations in gazetteer"
      />
      <div class="v-gazetteer-list" data-role="gazetteer-list">${listHtml}</div>
    `;
  }

  _buildGazetteerRowsHtml(visitedSet, query) {
    const all = Array.from(this._countriesByIso.values());
    const filtered = all
      .filter((c) => {
        if (!query) return true;
        const hay = `${c.name || ''} ${c.capital || ''} ${c.region || ''} ${c.subregion || ''} ${c.iso2 || ''}`.toLowerCase();
        return hay.includes(query);
      })
      .sort((a, b) => {
        const av = visitedSet.has(String(a.iso2 || '').toUpperCase()) ? 0 : 1;
        const bv = visitedSet.has(String(b.iso2 || '').toUpperCase()) ? 0 : 1;
        if (av !== bv) return av - bv;
        return String(a.name || '').localeCompare(String(b.name || ''));
      })
      .slice(0, 80);

    if (!filtered.length) {
      return `<div class="v-empty-vellum">No nations match “${escapeHtml(query)}”.</div>`;
    }

    return filtered
      .map((c) => {
        const iso = String(c.iso2 || '').toUpperCase();
        const name = c.name || iso;
        const isVisited = visitedSet.has(iso);
        const sub = [c.capital, c.region].filter(Boolean).join(' · ');
        const portBtnCls = isVisited ? 'v-mini-btn is-accent' : 'v-mini-btn';
        const portBtnLabel = isVisited ? '📖 Journal' : '📖 Preview';
        const portBtnTitle = isVisited
          ? `Open stamped Journal for ${name}`
          : `Preview ${name} (travel there to earn Stamp)`;
        return `
          <div class="v-gaz-row ${isVisited ? 'is-visited' : ''}">
            <div class="v-gaz-info">
              <div class="v-gaz-flag">${renderFlagImg(this._flagsMap, iso, name)}</div>
              <div class="v-stamp-info">
                <div class="v-gaz-name">${escapeHtml(name)}${isVisited ? ' ✓' : ''}</div>
                <div class="v-gaz-sub">${escapeHtml(sub || iso)}</div>
              </div>
            </div>
            <div class="v-gaz-btns">
              <button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(iso)}" title="Chart course to ${escapeHtml(name)}">🧭 Chart</button>
              <button type="button" class="${portBtnCls}" data-port-iso="${escapeHtml(iso)}" title="${escapeHtml(portBtnTitle)}">${portBtnLabel}</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  _renderVoyagesDrawer() {
    const voyages = this._lastVoyagesList || [];
    const active = this._lastActiveVoyage;
    const activeId = active && active.active !== false && !active.completed && !active.isComplete
      ? (active.voyageId || active.id || active.voyage?.id || null)
      : null;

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

    const wasOpen = this._drawerOpen;
    const expandedCls = this._sheetExpanded ? ' is-sheet-expanded' : '';
    this._drawerRoot.innerHTML = `
      <div class="v-drawer-backdrop ${wasOpen ? 'is-open' : ''}" data-drawer-backdrop>
        <section class="v-drawer${expandedCls}" role="dialog" aria-modal="true" aria-label="Grand Voyages">
          <div class="v-sheet-grabber" data-role="sheet-grabber" aria-hidden="true"><span></span></div>
          <div class="v-drawer-header">
            <div>
              <div class="v-drawer-eyebrow">Curated Global Expeditions</div>
              <h2 class="v-drawer-title">Grand Voyages</h2>
            </div>
            <button type="button" class="v-drawer-close" data-drawer-close aria-label="Close Grand Voyages">×</button>
          </div>
          <div class="v-drawer-body">
            ${activeBannerHtml}
            ${cardsHtml}
          </div>
        </section>
      </div>
    `;

    this._bindDrawerInteractions();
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
          this._renderLogbookDrawer();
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

      const steerEl = e.target.closest?.('[data-steer-lat][data-steer-lon]');
      if (steerEl) {
        const lat = Number(steerEl.getAttribute('data-steer-lat'));
        const lon = Number(steerEl.getAttribute('data-steer-lon'));
        const label = steerEl.getAttribute('data-steer-label') || 'Waypoint';
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          this.closeDrawer();
          this._callbacks.onSteerToStop?.(lat, lon, label);
        }
        return;
      }

      const chartBtn = e.target.closest?.('[data-chart-iso]');
      if (chartBtn) {
        const iso = chartBtn.getAttribute('data-chart-iso');
        if (iso) {
          this.closeDrawer();
          this._callbacks.onFastChartToCountry?.(iso);
        }
        return;
      }

      const portBtn = e.target.closest?.('[data-port-iso]');
      if (portBtn) {
        const iso = portBtn.getAttribute('data-port-iso');
        if (iso) {
          this.closeDrawer();
          this._callbacks.onOpenPortForCountry?.(iso);
        }
      }
    });

    const searchInput = backdrop.querySelector('[data-role="gazetteer-search"]');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this._gazetteerQuery = e.target.value || '';
        const listEl = backdrop.querySelector('[data-role="gazetteer-list"]');
        if (listEl) {
          const data = this._normalizeLogbook(this._lastLogbook);
          listEl.innerHTML = this._buildGazetteerRowsHtml(data.visitedSet, this._gazetteerQuery.trim().toLowerCase());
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
      'voyage-rudder-visible',
      'has-active-voyage'
    );

    if (this._hudRoot) this._hudRoot.innerHTML = '';
    if (this._drawerRoot) this._drawerRoot.innerHTML = '';
  }
}

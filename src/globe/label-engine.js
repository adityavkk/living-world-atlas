import { landmarkCaption } from './landmark-caption.js';
import { GLOBE_RADIUS, latLonToVec3 } from './globe-engine.js';
import { PHYSICAL_FEATURES, HYDROGRAPHY_KINDS } from '../data/physical-features.js';

const MAJOR_OCEANS = [
  { id: 'pacific_w', name: 'PACIFIC OCEAN', lat: 12, lon: -148 },
  { id: 'pacific_s', name: 'SOUTH PACIFIC', lat: -28, lon: -124 },
  { id: 'atlantic', name: 'ATLANTIC OCEAN', lat: 20, lon: -39 },
  { id: 'indian', name: 'INDIAN OCEAN', lat: -19, lon: 78 },
  { id: 'arctic', name: 'ARCTIC OCEAN', lat: 80, lon: 15 },
  { id: 'southern', name: 'SOUTHERN OCEAN', lat: -62, lon: 22 }
];

const MAJOR_CONTINENTS = [
  { id: 'na', name: 'NORTH AMERICA', lat: 46, lon: -101 },
  { id: 'sa', name: 'SOUTH AMERICA', lat: -14, lon: -58 },
  { id: 'eu', name: 'EUROPE', lat: 52, lon: 17 },
  { id: 'af', name: 'AFRICA', lat: 7, lon: 21 },
  { id: 'as', name: 'ASIA', lat: 46, lon: 91 },
  { id: 'oc', name: 'OCEANIA', lat: -25, lon: 134 }
];

const DISPUTED_TERRITORY_LABELS = [
  {
    id: 'EH',
    name: 'Western Sahara',
    subtitle: 'Disputed',
    lat: 24.66,
    lon: -13.15
  }
];

// Iconic islands & cultural hubs given gentle priority boost at mid-zoom
const ICONIC_BOOST = new Set([
  'JP', 'GB', 'IS', 'NZ', 'PH', 'ID', 'CU', 'GR', 'IT', 'ES', 'FR', 'DE',
  'EG', 'IN', 'CN', 'BR', 'US', 'CA', 'AU', 'RU', 'ZA', 'MX', 'PE', 'AR',
  'TR', 'KR', 'TH', 'VN', 'KE', 'MA', 'NO', 'SE', 'FI', 'CH', 'SG', 'MV',
  'MT', 'FJ', 'IE', 'PT', 'NL', 'NP', 'BT', 'LK', 'MG', 'ET', 'NG', 'CO',
  'CL', 'CL', 'JM', 'CR', 'JO', 'IR', 'SA', 'AE', 'UA', 'PL'
]);

// Enclave / tiny landlocked microstates that render prominent callout pearls + country titles
const ENCLAVE_MICROSTATE_ISOS = new Set(['VA', 'MC', 'SM', 'LI', 'AD']);

// Live floating HUD/overlay elements subtracted from the label safe area
const UI_PANEL_SINGLE_SELECTORS = [
  '.atlas-topbar',
  '.landmark-spotlight:not([hidden])',
  '.atlas-nav-controls',
  '#quest-banner-root .quest-banner',
  '.expedition-card',
  '.tour-banner',
  '.tour-card',
  '.atlas-lens-legend:not([hidden])',
  '.radio-tuner-pill:not([hidden])',
  // Unified 4-Vantage World Voyage Odyssey & Satellite HUD floating panels
  '.v-orbital-strip',
  '.v-lens-legend:not([hidden])',
  '.v-arrival-pill',
  '.v-craft-bar',
  '.v-port-banner',
  '.v-voyage-tracker',
  '.v-sighting-toast'
];

const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif';
const FONT_SERIF = 'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif';

// Prebuilt National Geographic Physical Cartography font tokens (zero per-frame GC)
const PHYS_FONT_SEA_MAJOR  = `italic 500 10.8px ${FONT_SERIF}`;
const PHYS_FONT_SEA_REG    = `italic 500 10.0px ${FONT_SERIF}`;
const PHYS_FONT_RIVER      = `italic 500 9.5px ${FONT_SERIF}`;
const PHYS_FONT_STRAIT     = `italic 500 9.3px ${FONT_SERIF}`;
const PHYS_FONT_LAND_MAJOR = `700 11px ${FONT_SERIF}`;
const PHYS_FONT_LAND_REG   = `700 10px ${FONT_SERIF}`;

const PHYS_Y_OFFSETS_MAJOR = Object.freeze([0, -9, 9]);
const PHYS_Y_OFFSETS_EXACT = Object.freeze([0]);

const LANDMARK_BADGE_STYLE = {
  natural:  { icon: '🏔️', border: '#34d399', rgb: '52, 211, 153' },
  heritage: { icon: '🏛️', border: '#f5be58', rgb: '245, 190, 88' },
  city:     { icon: '🏙️', border: '#38bdf8', rgb: '56, 189, 248' },
  culture:  { icon: '🎵', border: '#fb7185', rgb: '251, 113, 133' },
  wildlife: { icon: '🦁', border: '#fb923c', rgb: '251, 146, 60' }
};

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function computeStateProminence(st) {
  const rings = st?.rings;
  if (!Array.isArray(rings) || rings.length === 0) return 1;
  let minLat = 90;
  let maxLat = -90;
  let minLon = 180;
  let maxLon = -180;
  let verts = 0;
  for (const ring of rings) {
    if (!Array.isArray(ring)) continue;
    verts += ring.length;
    for (let i = 0; i < ring.length; i++) {
      const pt = ring[i];
      if (!pt) continue;
      if (pt[0] < minLon) minLon = pt[0];
      if (pt[0] > maxLon) maxLon = pt[0];
      if (pt[1] < minLat) minLat = pt[1];
      if (pt[1] > maxLat) maxLat = pt[1];
    }
  }
  const latSpan = Math.max(0.05, maxLat - minLat);
  const lonSpan = Math.min(90, Math.max(0.05, maxLon - minLon));
  const cosLat = Math.max(0.25, Math.cos(((minLat + maxLat) * 0.5) * (Math.PI / 180)));
  return latSpan * lonSpan * cosLat * 10 + Math.sqrt(verts);
}

function truncateText(text, maxChars) {
  const s = String(text || '').trim();
  if (s.length <= maxChars) return s;
  return `${s.slice(0, maxChars - 1).trimEnd()}…`;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Compute cosine of angle between surface normal and camera ray for graceful horizon fade.
 */
function computeHorizonDot(unitVec, camera) {
  if (!camera) return 1;
  const cx = camera.position.x - unitVec.x * GLOBE_RADIUS;
  const cy = camera.position.y - unitVec.y * GLOBE_RADIUS;
  const cz = camera.position.z - unitVec.z * GLOBE_RADIUS;
  const len = Math.hypot(cx, cy, cz) || 1;
  return (unitVec.x * cx + unitVec.y * cy + unitVec.z * cz) / len;
}

function boxesOverlap(x1, y1, x2, y2, b) {
  return x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1;
}

function pointInsideBox(px, py, b) {
  return px >= b.x1 && px <= b.x2 && py >= b.y1 && py <= b.y2;
}

/**
 * Exact Liang-Barsky test: does line segment (ax, ay) -> (bx, by) intersect AABB `box`?
 */
function segmentIntersectsBox(ax, ay, bx, by, box) {
  const dx = bx - ax;
  const dy = by - ay;
  let t0 = 0;
  let t1 = 1;
  const ps = [-dx, dx, -dy, dy];
  const qs = [ax - box.x1, box.x2 - ax, ay - box.y1, box.y2 - ay];
  for (let i = 0; i < 4; i++) {
    const p = ps[i];
    const q = qs[i];
    if (Math.abs(p) < 1e-9) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return t0 <= t1;
}

/**
 * Exact distance along unit direction (ux, uy) from interior point (ax, ay) to exit AABB `box`.
 */
function rayExitDistance(ax, ay, ux, uy, box) {
  if (!pointInsideBox(ax, ay, box)) return 0;
  let dist = Infinity;
  if (Math.abs(ux) > 1e-9) {
    const tx = ux > 0 ? (box.x2 - ax) / ux : (box.x1 - ax) / ux;
    if (tx >= 0 && tx < dist) dist = tx;
  }
  if (Math.abs(uy) > 1e-9) {
    const ty = uy > 0 ? (box.y2 - ay) / uy : (box.y1 - ay) / uy;
    if (ty >= 0 && ty < dist) dist = ty;
  }
  return Number.isFinite(dist) ? dist : 0;
}

export class LabelEngine {
  /**
   * @param {HTMLCanvasElement} overlayCanvasEl
   * @param {import('./globe-engine.js').GlobeEngine} globeEngine
   * @param {Array<object>|Record<string, object>} countries
   */
  constructor(overlayCanvasEl, globeEngine, countries) {
    this.canvas = overlayCanvasEl;
    this.ctx = overlayCanvasEl ? overlayCanvasEl.getContext('2d') : null;
    this.globe = globeEngine;

    this._width = 1;
    this._height = 1;
    this._dpr = 1;
    this._visible = true;
    this._physicalVisible = true;
    this._disposed = false;
    this._explicitSelectedIso2 = undefined;
    this._explicitHoveredIso2 = undefined;
    this._lastRenderedFrameId = -1;

    // Country Detail state (Admin-1 States/Provinces + Clickable Landmark Pill Badges)
    this._detailIso2 = null;
    this._detailStates = [];
    this._detailLandmarks = [];
    this._explicitSelectedLandmark = undefined;
    this._syncedGlobeDetailVersion = -1;
    this._drawnLandmarkBoxes = [];
    this._uiPanelBoxes = [];
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];
    this._resolvedEnclavePos = new Map();
    this._drawnCapitalBoxes = [];
    this._drawnCountryBoxes = [];

    // Safe viewport rectangle (CSS px) keeping all labels & landmark pills strictly clear
    // of open Dossier drawers (Desktop/Landscape) and bottom sheets (iPad Portrait)
    this._explicitSafeRect = null;
    this._frameSafeRect = null;

    // Cached open-ocean UTC slots for the Time Zones lens (computed lazily once)
    this._tzOceanSlots = null;

    // Cache text & glyph-advance measurements to keep frame times < 0.4ms
    this._measureCache = new Map();
    this._charWidthCache = new Map();

    // Precompute unit sphere normals for oceans & continents
    this._oceans = MAJOR_OCEANS.map((o) => ({
      ...o,
      unit: latLonToVec3(o.lat, o.lon, 1)
    }));
    this._continents = MAJOR_CONTINENTS.map((c) => ({
      ...c,
      unit: latLonToVec3(c.lat, c.lon, 1)
    }));
    this._disputedLabels = DISPUTED_TERRITORY_LABELS.map((d) => ({
      ...d,
      unit: latLonToVec3(d.lat, d.lon, 1)
    }));

    // Precompute unit normals, trig & National Geographic typography tokens for Physical Geography
    this._physicalFeatures = PHYSICAL_FEATURES.map((f) => {
      const isWater = HYDROGRAPHY_KINDS.has(f.kind);
      const priority = Number(f.priority) || 5;
      const isMajor = priority >= 9;
      // A range's printed map angle no longer follows its ridge as the
      // globe turns. Keep the name upright at the geographic anchor.
      const isRange = f.kind === 'mountain';
      const angleRad = isRange ? 0 : ((Number(f.angleDeg) || 0) * Math.PI) / 180;
      const cosR = Math.cos(angleRad);
      const sinR = Math.sin(angleRad);

      let font;
      let fontSize;
      let tracking;
      let strokeWidth;
      let baseAlpha;

      if (isWater) {
        if (f.kind === 'sea') {
          font = isMajor ? PHYS_FONT_SEA_MAJOR : PHYS_FONT_SEA_REG;
          fontSize = isMajor ? 10.8 : 10.0;
          tracking = isMajor ? 1.35 : 1.0;
          strokeWidth = 3.0;
          baseAlpha = 0.92;
        } else if (f.kind === 'river') {
          font = PHYS_FONT_RIVER;
          fontSize = 9.5;
          tracking = 0.55;
          strokeWidth = 2.8;
          baseAlpha = 0.92;
        } else if (f.kind === 'lake') {
          font = PHYS_FONT_SEA_REG;
          fontSize = 9.8;
          tracking = 0.7;
          strokeWidth = 2.8;
          baseAlpha = 0.92;
        } else {
          // strait / reef
          font = PHYS_FONT_STRAIT;
          fontSize = 9.3;
          tracking = 0.5;
          strokeWidth = 2.8;
          baseAlpha = 0.92;
        }
      } else if (isRange) {
        fontSize = isMajor ? 13 : 12;
        font = `600 ${fontSize}px ${FONT_SANS}`;
        tracking = 0;
        strokeWidth = 0;
        baseAlpha = 1;
      } else {
        // desert / basin / plateau — tracked upright warm ochre-parchment small-caps
        font = isMajor ? PHYS_FONT_LAND_MAJOR : PHYS_FONT_LAND_REG;
        fontSize = isMajor ? 11 : 10;
        tracking = isMajor ? 1.6 : 1.25;
        strokeWidth = 3.2;
        baseAlpha = 0.97;
      }

      const lat = Number(f.lat);
      const lon = Number(f.lon);
      return {
        id: f.id,
        name: f.name,
        kind: f.kind,
        isWater,
        isRange,
        displayText: isWater || isRange ? f.name : f.name.toUpperCase(),
        lat,
        lon,
        minDist: Number.isFinite(Number(f.minDist)) ? Number(f.minDist) : 12.6,
        maxDist: Number.isFinite(Number(f.maxDist)) ? Number(f.maxDist) : 24.0,
        priority,
        angleRad,
        cosR,
        sinR,
        cosA: Math.abs(cosR),
        sinA: Math.abs(sinR),
        hasAngle: Math.abs(angleRad) > 0.005,
        font,
        fontSize,
        tracking,
        strokeWidth,
        baseAlpha,
        unit: latLonToVec3(lat, lon, 1)
      };
    }).sort((a, b) => (b.priority - a.priority) || (b.maxDist - a.maxDist) || a.id.localeCompare(b.id));

    // Normalize & priority-sort countries once
    const rawList = Array.isArray(countries)
      ? countries
      : Object.values(countries || {});

    this._countryByIso = new Map();
    this._countries = [];

    for (const raw of rawList) {
      if (!raw) continue;
      const iso2 = String(raw.iso2 || raw.code || raw.cca2 || raw.id || '').toUpperCase();
      if (!iso2) continue;

      const lat = Number(raw.lat ?? raw.centroidLat ?? 0);
      const lon = Number(raw.lon ?? raw.lng ?? raw.centroidLon ?? 0);
      const capLat = Number.isFinite(Number(raw.capitalLat)) ? Number(raw.capitalLat) : lat;
      const capLon = Number.isFinite(Number(raw.capitalLon)) ? Number(raw.capitalLon) : lon;
      const area = Number(raw.area ?? raw.areaKm2 ?? 10000);
      const isMicrostate = Boolean(raw.isMicrostate || (area > 0 && area < 4500));

      // Importance score: large nations first, iconic nations & capitals boosted cleanly
      const iconicBonus = ICONIC_BOOST.has(iso2) ? 1.85 : 1.0;
      const importance = Math.pow(Math.max(100, area), 0.52) * iconicBonus;

      const rec = {
        iso2,
        name: raw.name || raw.commonName || iso2,
        capital: raw.capital || '',
        lat: Number.isFinite(lat) ? lat : 0,
        lon: Number.isFinite(lon) ? lon : 0,
        capitalLat: Number.isFinite(capLat) ? capLat : lat,
        capitalLon: Number.isFinite(capLon) ? capLon : lon,
        area: Number.isFinite(area) ? area : 10000,
        isMicrostate,
        borders: Array.isArray(raw.borders)
          ? raw.borders.map((b) => String(b).toUpperCase())
          : [],
        importance,
        unit: latLonToVec3(lat, lon, 1),
        capUnit: latLonToVec3(capLat, capLon, 1)
      };

      this._countries.push(rec);
      this._countryByIso.set(iso2, rec);
    }

    this._countries.sort((a, b) => b.importance - a.importance);

    // Ensure overlay canvas never intercepts pointer events
    if (this.canvas && this.canvas.style) {
      this.canvas.style.pointerEvents = 'none';
    }

    // Bind automatic synchronization with GlobeEngine's animation loop
    this._boundFrameHook = (frameId) => {
      if (this._disposed) return;
      if (frameId === this._lastRenderedFrameId) return;
      this._lastRenderedFrameId = frameId;
      this.render();
    };
    this.globe?.addFrameListener?.(this._boundFrameHook);

    this._onWindowResize = () => this.resize();
    window.addEventListener('resize', this._onWindowResize);
    if (typeof ResizeObserver !== 'undefined' && this.canvas?.parentElement) {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.canvas.parentElement);
    }

    this.resize();
  }

  setSelected(iso2) {
    const code = iso2 ? String(iso2).toUpperCase() : null;
    this._explicitSelectedIso2 = code;
    this._lastRenderSignature = '';
    if (!code || (this._detailIso2 && this._detailIso2 !== code)) {
      this._detailIso2 = null;
      this._detailStates = [];
      this._detailLandmarks = [];
      this._explicitSelectedLandmark = undefined;
      this._drawnLandmarkBoxes = [];
    }
  }

  setHovered(iso2) {
    this._explicitHoveredIso2 = iso2 ? String(iso2).toUpperCase() : null;
    this._lastRenderSignature = '';
  }

  /**
   * Populate Admin-1 states/provinces & interactive landmark pill badges for the active country.
   * @param {string|null} iso2
   * @param {{ admin1?: object|null, landmarks?: Array<object>, selectedLandmark?: object|null }} [detail]
   */
  setCountryDetail(iso2, detail = {}) {
    this._lastRenderSignature = '';
    const code = iso2 ? String(iso2).toUpperCase() : null;
    if (!code || !detail) {
      this._detailIso2 = null;
      this._detailStates = [];
      this._detailLandmarks = [];
      this._explicitSelectedLandmark = undefined;
      this._drawnLandmarkBoxes = [];
      return;
    }

    const { admin1 = null, landmarks = [], selectedLandmark = undefined } = detail;
    this._detailIso2 = code;

    const rawStates = Array.isArray(admin1?.states)
      ? admin1.states
      : Array.isArray(admin1)
      ? admin1
      : [];

    this._detailStates = rawStates
      .filter((st) => st && st.name && Number.isFinite(Number(st.lat)) && Number.isFinite(Number(st.lon)))
      .map((st) => {
        const lat = Number(st.lat);
        const lon = Number(st.lon);
        return {
          name: String(st.name).trim(),
          type: st.type || 'Region',
          lat,
          lon,
          prominence: computeStateProminence(st),
          unit: latLonToVec3(lat, lon, 1)
        };
      })
      .sort((a, b) => b.prominence - a.prominence);

    this._detailLandmarks = Array.isArray(landmarks)
      ? landmarks
          .filter((lm) => lm && lm.name && Number.isFinite(Number(lm.lat)) && Number.isFinite(Number(lm.lon)))
          .map((lm, idx) => {
            const lat = Number(lm.lat);
            const lon = Number(lm.lon);
            return {
              ...lm,
              id: lm.id || `${code}_lm_${idx}`,
              lat,
              lon,
              kind: String(lm.kind || 'heritage').toLowerCase(),
              unit: latLonToVec3(lat, lon, 1)
            };
          })
      : [];

    if (selectedLandmark !== undefined) {
      this._explicitSelectedLandmark = selectedLandmark || null;
    } else {
      this._explicitSelectedLandmark = undefined;
    }

    if (typeof this.globe?._detailVersion === 'number') {
      this._syncedGlobeDetailVersion = this.globe._detailVersion;
    }
  }

  setSelectedLandmark(landmark) {
    this._explicitSelectedLandmark = landmark || null;
  }

  clearCountryDetail() {
    this.setCountryDetail(null, null);
  }

  /**
   * Hit-test the exact drawn floating Landmark Pill Badges on the globe overlay canvas.
   * Accepts viewport (clientX, clientY) or canvas-local (x, y) coordinates.
   * @param {number} x
   * @param {number} y
   * @param {{ isTouch?: boolean }} [opts]
   * @returns {object|null}
   */
  pickLandmarkLabelAtScreen(x, y, opts = null) {
    if (!this._drawnLandmarkBoxes.length || !Number.isFinite(x) || !Number.isFinite(y)) {
      return null;
    }
    const rect = this.canvas?.getBoundingClientRect?.() || { left: 0, top: 0 };
    const lx = x - rect.left;
    const ly = y - rect.top;
    const pad = opts?.isTouch ? 8 : 4;

    for (let i = this._drawnLandmarkBoxes.length - 1; i >= 0; i--) {
      const box = this._drawnLandmarkBoxes[i];
      if (lx >= box.x1 - pad && lx <= box.x2 + pad && ly >= box.y1 - pad && ly <= box.y2 + pad) {
        return box.landmark;
      }
    }
    return null;
  }

  _syncDetailFromGlobeIfNeeded() {
    if (!this.globe || typeof this.globe.getCountryDetail !== 'function') return;
    const gv = this.globe._detailVersion;
    if (typeof gv !== 'number' || gv === this._syncedGlobeDetailVersion) return;
    this._syncedGlobeDetailVersion = gv;

    const gd = this.globe.getCountryDetail();
    if (!gd || !gd.iso2) {
      if (this._detailIso2 !== null) {
        this.setCountryDetail(null);
      }
      return;
    }

    // Only rebuild normalized arrays if country or counts changed; always sync selectedLandmark cleanly
    const needsRebuild =
      gd.iso2 !== this._detailIso2 ||
      (gd.landmarks?.length || 0) !== this._detailLandmarks.length ||
      ((gd.admin1?.states?.length || 0) !== this._detailStates.length);

    if (needsRebuild) {
      this.setCountryDetail(gd.iso2, {
        admin1: gd.admin1,
        landmarks: gd.landmarks,
        selectedLandmark: gd.selectedLandmark
      });
    } else {
      this._explicitSelectedLandmark = gd.selectedLandmark || null;
    }
  }

  _ensureTimezoneOceanSlots() {
    if (this._tzOceanSlots) return this._tzOceanSlots;
    const slots = [];
    const isOcean = (lat, lon) => {
      if (typeof this.globe?.isOceanAtLatLon !== 'function') return true;
      // Require clean open-ocean clearance (center + ±2.4° around point) so UTC tags never hug coastlines
      return (
        this.globe.isOceanAtLatLon(lat, lon) &&
        this.globe.isOceanAtLatLon(lat + 2.4, lon) &&
        this.globe.isOceanAtLatLon(lat - 2.4, lon) &&
        this.globe.isOceanAtLatLon(lat, lon + 2.4) &&
        this.globe.isOceanAtLatLon(lat, lon - 2.4)
      );
    };

    const candidateLats = [-26, 24, 0, -44, 42, -14, 14, -54];
    for (let offset = -11; offset <= 12; offset++) {
      const lon = offset === 12 ? 179.5 : offset * 15;
      const label = offset === 0 ? 'UTC 0' : offset > 0 ? `UTC+${offset}` : `UTC−${Math.abs(offset)}`;
      const chosen = [];
      for (const lat of candidateLats) {
        if (chosen.some((prevLat) => Math.abs(prevLat - lat) < 34)) continue;
        if (isOcean(lat, lon)) {
          chosen.push(lat);
          slots.push({
            offset,
            label,
            lat,
            lon,
            unit: latLonToVec3(lat, lon, 1)
          });
          if (chosen.length >= 2) break;
        }
      }
    }
    this._tzOceanSlots = slots;
    return slots;
  }

  setVisible(visible) {
    this._visible = Boolean(visible);
    this._lastRenderSignature = '';
    if (!this._visible && this.ctx) {
      this.ctx.clearRect(0, 0, this._width, this._height);
    }
  }

  setPhysicalVisible(visible) {
    this._physicalVisible = Boolean(visible);
    this._lastRenderSignature = '';
  }

  /**
   * Constrain all labels, enclave callout pearls, and landmark pill badges strictly inside
   * `rect` (`{ left, top, right, bottom }` in canvas-relative CSS px) so nothing clips beneath
   * an open Dossier drawer (Desktop/Landscape) or bottom sheet (iPad Portrait).
   * Pass `null` to restore automatic viewport / drawer-aware safe bounds.
   * @param {{ left?: number, top?: number, right?: number, bottom?: number }|null} rect
   */
  setSafeRect(rect) {
    this._lastRenderSignature = '';
    if (!rect || typeof rect !== 'object') {
      this._explicitSafeRect = null;
      return;
    }
    const left = Number.isFinite(Number(rect.left)) ? Number(rect.left) : 0;
    const top = Number.isFinite(Number(rect.top)) ? Number(rect.top) : 0;
    const right = Number.isFinite(Number(rect.right)) ? Number(rect.right) : this._width;
    const bottom = Number.isFinite(Number(rect.bottom)) ? Number(rect.bottom) : this._height;
    this._explicitSafeRect = { left, top, right, bottom };
  }

  getSafeRect() {
    return this._computeFrameSafeRect();
  }

  _computeFrameSafeRect() {
    const w = Math.max(1, this._width);
    const h = Math.max(1, this._height);

    if (this._explicitSafeRect) {
      const left = clamp(this._explicitSafeRect.left, 0, w);
      const top = clamp(this._explicitSafeRect.top, 0, h);
      const right = clamp(this._explicitSafeRect.right, left, w);
      const bottom = clamp(this._explicitSafeRect.bottom, top, h);
      return { left, top, right, bottom };
    }

    let left = 0;
    let top = 0;
    let right = w;
    let bottom = h;

    // Automatic fallback protection when Dossier drawer/bottom-sheet is open even if setSafeRect wasn't called yet
    let appliedFromDom = false;
    if (typeof document !== 'undefined' && this.canvas?.getBoundingClientRect) {
      const dossierEl =
        document.getElementById('dossier-root') || document.querySelector('.dossier-drawer');
      if (dossierEl && dossierEl.classList?.contains('is-open')) {
        const dRect = dossierEl.getBoundingClientRect();
        const cRect = this.canvas.getBoundingClientRect();
        if (dRect.width > 40 && dRect.height > 40 && cRect.width > 0 && cRect.height > 0) {
          const localLeft = dRect.left - cRect.left;
          const localTop = dRect.top - cRect.top;
          const localBottom = dRect.bottom - cRect.top;
          if (dRect.width < cRect.width * 0.72 && localLeft > cRect.width * 0.30) {
            // Desktop / Landscape right-side slide-over drawer
            right = Math.min(right, Math.max(80, localLeft - 14));
            appliedFromDom = true;
          } else if (localTop > cRect.height * 0.16 && localBottom >= cRect.height * 0.80) {
            // Portrait bottom sheet
            bottom = Math.min(bottom, Math.max(80, localTop - 14));
            appliedFromDom = true;
          }
        }
      }
    }

    if (!appliedFromDom && this.globe) {
      const ox = Number(this.globe._targetViewOffsetX) || 0;
      const oy = Number(this.globe._targetViewOffsetY) || 0;
      if (ox > 20) {
        right = Math.min(right, Math.max(80, w - Math.round(ox * 2) - 14));
      }
      if (oy > 20) {
        bottom = Math.min(bottom, Math.max(80, h - Math.round(oy / 0.45) - 14));
      }
    }

    return { left, top, right, bottom };
  }

  resize() {
    if (!this.canvas || !this.ctx || this._disposed) return;
    const host = this.canvas.parentElement || this.canvas;
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight || 800));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (w !== this._width || h !== this._height || dpr !== this._dpr) {
      this._width = w;
      this._height = h;
      this._dpr = dpr;
      this._lastRenderSignature = '';
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = `${w}px`;
      this.canvas.style.height = `${h}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  update() {
    this.render();
  }

  // ---------------------------------------------------------------------------
  // Text Measurement & Cartographic Rendering Helpers
  // ---------------------------------------------------------------------------

  _getFontCharMap(font) {
    let fontMap = this._charWidthCache.get(font);
    if (!fontMap) {
      if (this._charWidthCache.size > 48) {
        this._charWidthCache.clear();
      }
      fontMap = new Map();
      this._charWidthCache.set(font, fontMap);
    }
    return fontMap;
  }

  _measureTracked(font, text, tracking) {
    const key = `${font}|${tracking}|${text}`;
    let w = this._measureCache.get(key);
    if (w !== undefined) return w;

    this.ctx.font = font;
    if (tracking <= 0 || text.length <= 1) {
      w = this.ctx.measureText(text).width;
    } else {
      const fontMap = this._getFontCharMap(font);
      let total = 0;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        let cw = fontMap.get(ch);
        if (cw === undefined) {
          cw = this.ctx.measureText(ch).width;
          fontMap.set(ch, cw);
        }
        total += cw;
        if (i < text.length - 1) total += tracking;
      }
      w = total;
    }

    if (this._measureCache.size > 1600) {
      this._measureCache.clear();
    }
    this._measureCache.set(key, w);
    return w;
  }

  _drawTrackedText(text, cx, cy, font, tracking, fillStyle, strokeStyle, strokeWidth, shadow = null) {
    const ctx = this.ctx;
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    const hasShadow = Boolean(shadow && shadow.color && shadow.blur > 0);

    if (tracking <= 0 || text.length <= 1) {
      ctx.textAlign = 'center';
      if (strokeStyle && strokeWidth > 0) {
        if (hasShadow) {
          ctx.save();
          ctx.shadowColor = shadow.color;
          ctx.shadowBlur = shadow.blur;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = strokeWidth;
        ctx.strokeText(text, cx, cy);
        if (hasShadow) {
          ctx.restore();
        }
      }
      ctx.fillStyle = fillStyle;
      ctx.fillText(text, cx, cy);
      return;
    }

    const totalW = this._measureTracked(font, text, tracking);
    const fontMap = this._getFontCharMap(font);
    const startX = cx - totalW * 0.5;
    ctx.textAlign = 'left';

    const hasStroke = Boolean(strokeStyle && strokeWidth > 0);
    if (hasStroke) {
      if (hasShadow) {
        ctx.save();
        ctx.shadowColor = shadow.color;
        ctx.shadowBlur = shadow.blur;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = strokeWidth;
      let strokeX = startX;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        let cw = fontMap.get(ch);
        if (cw === undefined) {
          cw = ctx.measureText(ch).width;
          fontMap.set(ch, cw);
        }
        ctx.strokeText(ch, strokeX, cy);
        strokeX += cw + tracking;
      }
      if (hasShadow) {
        ctx.restore();
      }
    }

    ctx.fillStyle = fillStyle;
    let fillX = startX;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      let cw = fontMap.get(ch);
      if (cw === undefined) {
        cw = ctx.measureText(ch).width;
        fontMap.set(ch, cw);
      }
      ctx.fillText(ch, fillX, cy);
      fillX += cw + tracking;
    }
  }

  _drawCapitalDiamond(x, y, size, fillStyle, strokeStyle) {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x + size * 0.85, y);
    ctx.lineTo(x, y + size);
    ctx.lineTo(x - size * 0.85, y);
    ctx.closePath();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // AABB Screen-Space Collision Detection (Zero Overlaps Guaranteed)
  // ---------------------------------------------------------------------------

  _canReserveBox(boxes, x1, y1, x2, y2, pad = 4, margin = 12) {
    const sr = this._frameSafeRect;
    const minX = sr ? Math.max(margin, sr.left) : margin;
    const minY = sr ? Math.max(margin, sr.top) : margin;
    const maxX = sr ? Math.min(this._width - margin, sr.right) : this._width - margin;
    const maxY = sr ? Math.min(this._height - margin, sr.bottom) : this._height - margin;

    if (x1 < minX || y1 < minY || x2 > maxX || y2 > maxY) {
      return false;
    }
    const px1 = x1 - pad;
    const py1 = y1 - pad;
    const px2 = x2 + pad;
    const py2 = y2 + pad;

    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (px1 < b.x2 && px2 > b.x1 && py1 < b.y2 && py2 > b.y1) {
        return false;
      }
    }
    return true;
  }

  _tryReserveBox(boxes, x1, y1, x2, y2, pad = 4, margin = 12) {
    if (!this._canReserveBox(boxes, x1, y1, x2, y2, pad, margin)) {
      return false;
    }
    boxes.push({ x1, y1, x2, y2 });
    return true;
  }

  // ---------------------------------------------------------------------------
  // Per-Frame Cartographic Label Render
  // ---------------------------------------------------------------------------

  render() {
    if (this._disposed || !this.ctx || !this.globe) return;

    // Periodic defensive size check (ResizeObserver + window.resize handle immediate resizes
    // without forcing a synchronous DOM layout flush on every 60Hz frame).
    this._sizeCheckTick = ((this._sizeCheckTick || 0) + 1) % 24;
    if (this._sizeCheckTick === 1 || this._width <= 0 || this._height <= 0) {
      const host = this.canvas.parentElement || this.canvas;
      const rect = host.getBoundingClientRect();
      if (
        Math.abs(rect.width - this._width) > 1 ||
        Math.abs(rect.height - this._height) > 1
      ) {
        this.resize();
      }
    }

    if (!this._visible) {
      if (this._lastRenderSignature !== 'hidden') {
        this.ctx.clearRect(0, 0, this._width, this._height);
        this._drawnLandmarkBoxes = [];
        this._uiPanelBoxes = [];
        this._landmarkModelBoxes = [];
        this._enclavePearlBoxes = [];
        this._resolvedEnclavePos.clear();
        this._drawnCapitalBoxes = [];
        this._drawnCountryBoxes = [];
        this.globe?.clearEnclaveCalloutOverrides?.();
        this._lastRenderSignature = 'hidden';
      }
      return;
    }

    // Auto-sync Admin-1 / Landmarks if updated directly on GlobeEngine
    this._syncDetailFromGlobeIfNeeded();

    // Compute per-frame safe rect once (honors explicit setSafeRect or open Dossier drawer/sheet)
    this._frameSafeRect = this._computeFrameSafeRect();
    // Query live floating UI overlay panels once per frame (used for both dirty-signature & Layer 0a)
    const uiObs = this._queryUiPanelObstacles();

    const camState = this.globe.getCameraState();
    const dist = camState.distance || 24;
    const camera = this.globe.camera;
    const fogActive = Boolean(this.globe.fogOfWar);
    const visitedSet = this.globe.visitedSet;

    const selectedIso =
      this._explicitSelectedIso2 !== undefined
        ? this._explicitSelectedIso2
        : this.globe.selectedIso2;
    const hoveredIso =
      this._explicitHoveredIso2 !== undefined
        ? this._explicitHoveredIso2
        : this.globe.hoveredIso2;

    // Fast dirty-frame check: avoid clearing & GPU-uploading a 2880x1800 2D canvas 60x/sec
    // whenever camera pose, viewport offset, selection, safe-rect, active UI panels, and landmark state are unchanged.
    const cp = camera?.position;
    const cq = camera?.quaternion;
    const vo = camera?.view;
    const sr = this._frameSafeRect;
    const activeLmKey =
      (this._explicitSelectedLandmark?.id || this._explicitSelectedLandmark?.name || '') +
      '|' +
      (this._explicitHoveredLandmark?.id || this._explicitHoveredLandmark?.name || '') +
      '|' +
      (this.globe.selectedLandmark?.id || this.globe.selectedLandmark?.name || '') +
      '|' +
      (this.globe.hoveredLandmark?.id || this.globe.hoveredLandmark?.name || '') +
      '|' +
      (this.globe._selectedLandmarkKey || '') +
      '|' +
      (this.globe._hoveredLandmarkKey || '');
    const sig =
      `${this._width}x${this._height}@${this._dpr}|${this._physicalVisible ? 1 : 0}|` +
      `${cp ? Math.round(cp.x * 2000) : 0},${cp ? Math.round(cp.y * 2000) : 0},${cp ? Math.round(cp.z * 2000) : 0}|` +
      `${cq ? Math.round(cq.x * 2000) : 0},${cq ? Math.round(cq.y * 2000) : 0},${cq ? Math.round(cq.z * 2000) : 0},${cq ? Math.round(cq.w * 2000) : 0}|` +
      `${vo?.enabled ? `${Math.round(vo.offsetX)}:${Math.round(vo.offsetY)}` : '0'}|` +
      `${Math.round(dist * 500)}|${selectedIso || ''}|${hoveredIso || ''}|${this._detailIso2 || ''}:${this._detailStates.length}:${this._detailLandmarks.length}|` +
      `${activeLmKey}|${fogActive ? 1 : 0}:${visitedSet ? visitedSet.size : 0}|${camState.lens || ''}|${camState.sunMode || ''}|` +
      `${this.globe._comparisonBridge ? `${this.globe._comparisonBridge.isoA}-${this.globe._comparisonBridge.isoB}` : ''}|` +
      `${Math.round(sr.left)},${Math.round(sr.top)},${Math.round(sr.right)},${Math.round(sr.bottom)}|` +
      `ui:${uiObs.sig}:${this.globe.journalFocus ? 1 : 0}|` +
      `${this.globe._landmarkPinItems ? this.globe._landmarkPinItems.length : 0}:${this.globe._ambientLandmarksGroup?.visible ? 1 : 0}`;
    if (sig === this._lastRenderSignature) {
      return;
    }
    this._lastRenderSignature = sig;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this._width, this._height);
    this._drawnLandmarkBoxes = [];
    this._uiPanelBoxes = [];
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];
    this._resolvedEnclavePos.clear();
    this._drawnCapitalBoxes = [];
    this._drawnCountryBoxes = [];
    this.globe?.clearEnclaveCalloutOverrides?.();
    const placedBoxes = [];

    // -------------------------------------------------------------------------
    // LAYER 0a: Live Floating UI Panels & 3D Monument Silhouette Obstacles (FIRST!)
    // Subtract visible floating HUD cards (.atlas-topbar, .landmark-spotlight,
    // .atlas-nav-controls, quest/expedition/tour banners, legend, toasts, radio)
    // and 3D landmark silhouettes BEFORE enclave pearls, countries, capitals,
    // landmark pills, states, or physical features so NOTHING clips underneath UI or models!
    // -------------------------------------------------------------------------
    this._collectUiPanelObstacles(placedBoxes, uiObs.boxes);

    const detailActive =
      Boolean(this._detailIso2) &&
      selectedIso === this._detailIso2 &&
      dist < 20.5;

    this._collectLandmarkModelObstacles({
      dist,
      camera,
      detailActive,
      boxes: placedBoxes
    });

    // -------------------------------------------------------------------------
    // In the photographic journal, give every local landmark first
    // claim to the map. The drawer already identifies the country.
    if (this.globe.journalFocus && this.globe.lens === 'satellite' &&
        detailActive && this._detailLandmarks.length) {
      this._renderLandmarkBadges({ dist, camera, boxes: placedBoxes });
      return;
    }

    // PRIORITY 1: Selected Country (always claims screen space first!)
    // Enclave microstates render atomically (pearl + label); all countries are
    // 100% guaranteed to keep their own name via 3-tier own-territory fallback!
    // -------------------------------------------------------------------------
    const renderedEnclaveIsos = new Set();
    const enclavesList =
      typeof this.globe?.getEnclaveMicrostates === 'function'
        ? this.globe.getEnclaveMicrostates()
        : [];
    const enclaveByIso = new Map();
    if (Array.isArray(enclavesList)) {
      for (let i = 0; i < enclavesList.length; i++) {
        const enc = enclavesList[i];
        if (enc?.iso2) enclaveByIso.set(enc.iso2, enc);
      }
    }

    if (selectedIso) {
      const sel = this._countryByIso.get(selectedIso);
      if (sel) {
        let placedSel = false;
        const selEnclave = enclaveByIso.get(selectedIso);
        if (selEnclave) {
          placedSel = this._renderEnclavePearlAndLabel(selEnclave, {
            priority: 'selected',
            dist,
            camera,
            selectedIso,
            hoveredIso,
            fogActive,
            visitedSet,
            boxes: placedBoxes,
            renderedEnclaveIsos
          });
        }
        if (!placedSel) {
          placedSel = this._renderCountryLabel(sel, {
            priority: 'selected',
            dist,
            camera,
            boxes: placedBoxes,
            showCapital: true,
            dimmed: false
          });
        }
        // Even if the country's geographic centroid scrolled off-screen during a close
        // landmark zoom, still render the selected country's capital cleanly when visible.
        if (!placedSel && sel.capital && !this._isRedundantCapitalLabel(sel, 'selected')) {
          this._renderCapitalLabel(
            sel,
            { x: -9999, y: -9999 },
            -9999,
            { priority: 'selected', camera, boxes: placedBoxes, horizonAlpha: 1 }
          );
        }
      }
    }

    // -------------------------------------------------------------------------
    // PRIORITY 1a: Hosted / Bordering Enclave Microstates (atomic pearl + label)
    // Ensures VA & SM stay cleanly visible during IT scans, AD & MC during FR/ES
    // scans, and LI during CH/AT scans — without stomping the selected country
    // AND before landmark pills claim adjacent Adriatic/Tyrrhenian sea space!
    // -------------------------------------------------------------------------
    if (selectedIso && Array.isArray(enclavesList) && enclavesList.length > 0) {
      for (let i = 0; i < enclavesList.length; i++) {
        const enc = enclavesList[i];
        if (!enc?.iso2 || renderedEnclaveIsos.has(enc.iso2) || enc.iso2 === selectedIso) continue;
        const encRec = this._countryByIso.get(enc.iso2);
        const encBorders =
          Array.isArray(enc.borders) && enc.borders.length > 0
            ? enc.borders.map((b) => String(b).toUpperCase())
            : encRec?.borders || [];
        if (!encBorders.includes(selectedIso)) continue;
        this._renderEnclavePearlAndLabel(enc, {
          priority: 'normal',
          dist,
          camera,
          selectedIso,
          hoveredIso,
          fogActive,
          visitedSet,
          boxes: placedBoxes,
          renderedEnclaveIsos
        });
      }
    }

    // -------------------------------------------------------------------------
    // PRIORITY 1b: Clickable Landmark Pill Badges for Active Zoomed-In Country
    // (Highest priority right after the Selected Country title!)
    // -------------------------------------------------------------------------
    if (detailActive && this._detailLandmarks.length > 0) {
      this._renderLandmarkBadges({
        dist,
        camera,
        boxes: placedBoxes
      });
    }

    // -------------------------------------------------------------------------
    // PRIORITY 2: Hovered Country
    // -------------------------------------------------------------------------
    if (hoveredIso && hoveredIso !== selectedIso) {
      const hov = this._countryByIso.get(hoveredIso);
      if (hov) {
        const hovEnclave = enclaveByIso.get(hoveredIso);
        let placedHov = false;
        if (hovEnclave) {
          placedHov = this._renderEnclavePearlAndLabel(hovEnclave, {
            priority: 'hovered',
            dist,
            camera,
            selectedIso,
            hoveredIso,
            fogActive,
            visitedSet,
            boxes: placedBoxes,
            renderedEnclaveIsos
          });
        }
        if (!placedHov) {
          this._renderCountryLabel(hov, {
            priority: 'hovered',
            dist,
            camera,
            boxes: placedBoxes,
            showCapital: dist < 21,
            dimmed: false
          });
        }
      }
    }

    // -------------------------------------------------------------------------
    // LAYER 0b: Atomic Enclave Callout Pearls + Labels (VA, SM, MC, LI, AD)
    // Hard-capped <= 42px drift, distant limb/horizon suppressed, and 100% atomic
    // (NEVER renders an orphan unlabelled cyan pearl!).
    // -------------------------------------------------------------------------
    this._renderEnclaveCalloutPearls({
      enclaves: enclavesList,
      dist,
      camera,
      selectedIso,
      hoveredIso,
      fogActive,
      visitedSet,
      boxes: placedBoxes,
      renderedEnclaveIsos
    });

    // -------------------------------------------------------------------------
    // PRIORITY 2b: Labeled Great-Circle Travel-Arc Midpoint Pill (camDist >= 16.5)
    // Clearly identifies the active flight arc at orbital/regional views without overlapping
    // selected country or landmark pills, and hides cleanly in close-zoom state views.
    // -------------------------------------------------------------------------
    const travelArcMeta =
      typeof this.globe.getTravelArcMeta === 'function'
        ? this.globe.getTravelArcMeta()
        : null;
    if (travelArcMeta && dist >= 16.5) {
      this._renderTravelArcPill(travelArcMeta, {
        dist,
        camera,
        boxes: placedBoxes
      });
    }

    // -------------------------------------------------------------------------
    // PRIORITY 2c: Real Natural Earth Admin-1 State / Province / Prefecture Names
    // (Delicate italic tracked warm ivory #e9dfd0 at 0.78 opacity, zero overlap!)
    // -------------------------------------------------------------------------
    if (detailActive && this._detailStates.length > 0) {
      this._renderAdmin1StateLabels({
        dist,
        camera,
        boxes: placedBoxes
      });
    }

    // Compute projected Earth disc once per frame for strict rim containment (Oceans & Physical Layer)
    const globeBounds =
      typeof this.globe.getGlobeScreenBounds === 'function'
        ? this.globe.getGlobeScreenBounds()
        : null;

    // -------------------------------------------------------------------------
    // LAYER A: Major Oceans (strict horizon alignment + full string inside globe disc rim)
    // -------------------------------------------------------------------------
    const oceanZoomAlpha = smoothstep(13.2, 17.5, dist);
    if (oceanZoomAlpha > 0.04) {
      const oceanFontSize = dist > 25 ? 12.5 : 11.5;
      const oceanFont = `italic 500 ${oceanFontSize}px ${FONT_SERIF}`;
      const oceanTracking = dist > 25 ? 3.8 : 2.8;
      const maxOceanDiscR = globeBounds && globeBounds.radiusPx > 0 ? globeBounds.radiusPx * 0.92 : 0;

      for (const ocean of this._oceans) {
        const pt = this.globe.projectLatLon(ocean.lat, ocean.lon);
        if (!pt.visible) continue;
        const hDot = computeHorizonDot(ocean.unit, camera);
        if (hDot <= 0.36) continue;
        const alpha = oceanZoomAlpha * smoothstep(0.34, 0.55, hDot) * 0.56;
        if (alpha < 0.05) continue;

        const w = this._measureTracked(oceanFont, ocean.name, oceanTracking);
        const h = oceanFontSize + 4;
        const halfW = w * 0.5;
        const halfH = h * 0.5;

        // Verify BOTH left & right ends of the ocean label lie strictly inside the projected Earth disc
        // so ocean names NEVER spill past Earth's silhouette rim into black space on Desktop or Portrait!
        if (maxOceanDiscR > 0) {
          const dCenter = Math.hypot(pt.x - globeBounds.cx, pt.y - globeBounds.cy);
          if (dCenter + halfW >= maxOceanDiscR) continue;
          const dLT = Math.hypot(pt.x - halfW - globeBounds.cx, pt.y - halfH - globeBounds.cy);
          const dRT = Math.hypot(pt.x + halfW - globeBounds.cx, pt.y - halfH - globeBounds.cy);
          const dLB = Math.hypot(pt.x - halfW - globeBounds.cx, pt.y + halfH - globeBounds.cy);
          const dRB = Math.hypot(pt.x + halfW - globeBounds.cx, pt.y + halfH - globeBounds.cy);
          if (dLT >= maxOceanDiscR || dRT >= maxOceanDiscR || dLB >= maxOceanDiscR || dRB >= maxOceanDiscR) {
            continue;
          }
        }

        if (
          !this._tryReserveBox(
            placedBoxes,
            pt.x - halfW,
            pt.y - halfH,
            pt.x + halfW,
            pt.y + halfH,
            8,
            18
          )
        ) {
          continue;
        }

        this._drawTrackedText(
          ocean.name,
          pt.x,
          pt.y,
          oceanFont,
          oceanTracking,
          `rgba(165, 212, 255, ${alpha.toFixed(3)})`,
          `rgba(4, 10, 24, ${(alpha * 0.9).toFixed(3)})`,
          3.2
        );
      }
    }

    // -------------------------------------------------------------------------
    // LAYER B: 6 Continents (uppercase tracked warm parchment when zoomed out > 25)
    // -------------------------------------------------------------------------
    const contZoomAlpha = smoothstep(24.0, 26.5, dist);
    if (contZoomAlpha > 0.04) {
      const contFont = `600 11.5px ${FONT_SANS}`;
      const contTracking = 3.2;

      for (const cont of this._continents) {
        const pt = this.globe.projectLatLon(cont.lat, cont.lon);
        if (!pt.visible) continue;
        const hDot = computeHorizonDot(cont.unit, camera);
        const alpha = contZoomAlpha * smoothstep(0.15, 0.45, hDot) * 0.80;
        if (alpha < 0.05) continue;

        const w = this._measureTracked(contFont, cont.name, contTracking);
        const h = 15;
        if (
          !this._tryReserveBox(
            placedBoxes,
            pt.x - w * 0.5,
            pt.y - h * 0.5,
            pt.x + w * 0.5,
            pt.y + h * 0.5,
            10,
            18
          )
        ) {
          continue;
        }

        this._drawTrackedText(
          cont.name,
          pt.x,
          pt.y,
          contFont,
          contTracking,
          `rgba(247, 228, 180, ${alpha.toFixed(3)})`,
          `rgba(6, 12, 26, ${(alpha * 1.05).toFixed(3)})`,
          3.6
        );
      }
    }

    // -------------------------------------------------------------------------
    // LAYER C: Priority-Sorted Countries & Capitals (Zero-Overlap AABB LOD)
    // (Enclave pearl boxes are already registered in `placedBoxes` during Layer 0b.)
    // -------------------------------------------------------------------------

    // Adaptive LOD density by camera distance
    let minAreaForZoom = 0;
    let maxCountriesToDraw = 95;
    if (dist > 27.5) {
      minAreaForZoom = 520000;
      maxCountriesToDraw = 24;
    } else if (dist > 23.5) {
      minAreaForZoom = 140000;
      maxCountriesToDraw = 44;
    } else if (dist > 19.5) {
      minAreaForZoom = 28000;
      maxCountriesToDraw = 68;
    } else {
      minAreaForZoom = 0;
      maxCountriesToDraw = 120;
    }

    const showCapitals = dist < 19.0;
    let drawn = 0;

    for (let i = 0; i < this._countries.length && drawn < maxCountriesToDraw; i++) {
      const c = this._countries[i];
      if (c.iso2 === selectedIso || c.iso2 === hoveredIso) continue;
      // Enclave microstates (VA, SM, MC, LI, AD) are handled atomically with their pearls above
      if (renderedEnclaveIsos.has(c.iso2) || ENCLAVE_MICROSTATE_ISOS.has(c.iso2)) continue;

      // Keep distant global views clean & airy while letting iconic nations emerge early
      if (minAreaForZoom > 0 && c.area < minAreaForZoom) {
        if (!(dist <= 26.0 && ICONIC_BOOST.has(c.iso2) && c.area >= minAreaForZoom * 0.25)) {
          continue;
        }
      }

      const isDiscovered = !fogActive || visitedSet?.has(c.iso2);
      // In Fog-of-War, hide minor undiscovered labels at mid/far zoom so discovered realms shine
      if (fogActive && !isDiscovered && dist > 18.5 && c.area < 450000) {
        continue;
      }

      const placed = this._renderCountryLabel(c, {
        priority: 'normal',
        dist,
        camera,
        boxes: placedBoxes,
        showCapital: showCapitals && isDiscovered,
        dimmed: fogActive && !isDiscovered
      });
      if (placed) drawn += 1;
    }

    // -------------------------------------------------------------------------
    // LAYER C2: Disputed / Non-Self-Governing Territory Labels (all lenses)
    // -------------------------------------------------------------------------
    this._renderDisputedTerritoryLabels({ dist, camera, boxes: placedBoxes });

    // -------------------------------------------------------------------------
    // LAYER D: Subtle Open-Ocean UTC Time Zone Markers (strictly AABB collision-checked!)
    // -------------------------------------------------------------------------
    if (this.globe.lens === 'timezones') {
      this._renderTimezoneOceanMarkers({ dist, camera, boxes: placedBoxes });
    }

    // -------------------------------------------------------------------------
    // LAYER E: National Geographic Physical Geography Layer
    // (Mountain Ranges, Plateaus, Deserts, Basins, Rivers, Seas, Straits, Reefs & Great Lakes)
    // Strictly lowest AABB priority: NEVER collides with or steals space from Selected Country,
    // Landmark Pins, Hovered Country, Travel Arc Pill, Admin-1 States, Disputed Territories,
    // Sovereign Country Labels, Oceans, Continents, or Timezone UTC Tags!
    // -------------------------------------------------------------------------
    if (this._physicalVisible && this._physicalFeatures.length > 0 && dist <= 30.0) {
      this._renderPhysicalFeatures({
        dist,
        camera,
        boxes: placedBoxes,
        globeBounds,
        lens: this.globe.lens || 'satellite',
        fogActive,
        detailActive
      });
    }
  }

  _formatCapitalLabel(c) {
    const raw = String(c?.capital || '').trim();
    if (!raw) return '';
    const name = String(c?.name || '').trim();
    const compact = raw.replace(/^city of\s+/i, '').trim();
    if (name && compact.toLowerCase() === name.toLowerCase()) {
      return name;
    }
    return raw;
  }

  _isRedundantCapitalLabel(c, priority = 'normal') {
    const raw = String(c?.capital || '').trim();
    if (!raw) return true;
    const nameNorm = String(c?.name || '').trim().toLowerCase();
    const capNorm = raw.toLowerCase();
    const capCompact = capNorm.replace(/^city of\s+/, '').trim();
    // Skip duplicate identical or "City of <Country>" labels (San Marino, Vatican City, Monaco, Singapore, Luxembourg)
    if (capNorm === nameNorm || capCompact === nameNorm) {
      return true;
    }
    // For non-selected enclave microstates already showing pearl + country title, skip stray capital clutter
    if (
      priority !== 'selected' &&
      (ENCLAVE_MICROSTATE_ISOS.has(c.iso2) || this._resolvedEnclavePos.has(c.iso2))
    ) {
      return true;
    }
    return false;
  }

  _isEnclaveSuppressed(m, unit, hDot, { dist, selectedIso, hoveredIso, viewCenterUnit, selectedCountry }) {
    if (m.iso2 === selectedIso || m.iso2 === hoveredIso) return false;

    const rec = this._countryByIso.get(m.iso2);
    const borders =
      Array.isArray(m.borders) && m.borders.length > 0
        ? m.borders.map((b) => String(b).toUpperCase())
        : rec?.borders || [];
    const bordersSelected = Boolean(selectedIso && borders.includes(selectedIso));

    // Always keep enclave microstates bordering/inside the scanned host nation
    // (VA & SM during IT scans, AD & MC during FR/ES scans, LI during CH/AT scans!)
    if (bordersSelected) {
      return hDot < 0.14;
    }

    // During an active country scan, show ONLY enclaves that are selected, hovered, or directly
    // border the scanned nation (VA/SM for IT, AD/MC for FR, AD for ES, LI for CH/AT).
    // Prevents distant/non-bordering enclaves like Liechtenstein from crowding Italy/France scans
    // or European enclaves from appearing on the Egypt horizon!
    if (selectedIso) {
      return true;
    }

    // In distant global overview without a focused country, suppress microstate pearls
    // (matching Layer C minAreaForZoom so zero orphan pearls appear in space views)
    if (dist > 19.5) {
      return true;
    }

    // Distant limb / horizon suppression when zoomed into a country scan or close camera
    if (selectedIso || dist < 19.5) {
      if (hDot < 0.56) return true;
      if (dist > 21.0) return true;

      const focusUnit = selectedCountry?.unit || viewCenterUnit;
      if (focusUnit) {
        const cosAng = clamp(
          unit.x * focusUnit.x + unit.y * focusUnit.y + unit.z * focusUnit.z,
          -1,
          1
        );
        const angDeg = (Math.acos(cosAng) * 180) / Math.PI;
        // Suppress distant non-bordering microstates far from the focused nation (e.g., Europe during Egypt/Algeria scan)
        const maxAngDeg = selectedIso ? 13.5 : 26.0;
        if (angDeg > maxAngDeg) return true;
      }
      if (viewCenterUnit && selectedCountry?.unit) {
        const cosView = clamp(
          unit.x * viewCenterUnit.x + unit.y * viewCenterUnit.y + unit.z * viewCenterUnit.z,
          -1,
          1
        );
        const viewAngDeg = (Math.acos(cosView) * 180) / Math.PI;
        if (viewAngDeg > 26.0) return true;
      }
    }

    return false;
  }

  _renderEnclavePearlAndLabel(
    m,
    { priority, dist, camera, selectedIso, hoveredIso, fogActive, visitedSet, boxes, renderedEnclaveIsos }
  ) {
    if (!m || !m.iso2) return false;
    const basePos = this.globe.getMicrostateCalloutScreenPos?.(m, { ignoreOverride: true });
    if (!basePos || !basePos.visible || !basePos.isCallout) return false;

    const rec = this._countryByIso.get(m.iso2);
    if (!rec) return false;
    const unit = rec.unit || latLonToVec3(m.lat, m.lon, 1);
    const hDot = computeHorizonDot(unit, camera);
    const isSel = priority === 'selected' || m.iso2 === selectedIso;
    const isHov = priority === 'hovered' || m.iso2 === hoveredIso;

    let alpha = isSel ? smoothstep(0.04, 0.20, hDot) : smoothstep(0.08, 0.30, hDot);
    if (alpha < 0.05) return false;

    const isUndiscovered = Boolean(fogActive && !visitedSet?.has(m.iso2) && !isSel && !isHov);
    const pearlAlpha = isUndiscovered ? alpha * 0.68 : alpha;

    const isVA = m.iso2 === 'VA';
    const isLI = m.iso2 === 'LI';
    const isAD = m.iso2 === 'AD';
    const isCoastalEnclave = m.iso2 === 'MC' || m.iso2 === 'VA' || m.iso2 === 'SM';
    const r = isSel ? 8.4 : isHov ? 8.0 : 7.5;
    const ax = basePos.ax;
    const ay = basePos.ay;
    if (!isSel && this._isPointInsideUiPanel(ax, ay)) return false;

    const encBorders =
      Array.isArray(m.borders) && m.borders.length > 0
        ? m.borders.map((b) => String(b).toUpperCase())
        : rec?.borders || [];
    const bordersSelected = Boolean(selectedIso && encBorders.includes(selectedIso));
    // P2-8: Hard host-territory ownership for enclave pearls:
    // - When scanning a host nation (e.g. AT/CH for LI, FR/ES for AD, IT for VA/SM), keep the pearl
    //   strictly inside { m.iso2, selectedIso } (or open water for coastal enclaves like MC/VA/SM),
    //   NEVER in a third/foreign country (e.g. NEVER LI in DE Germany, NEVER AD in ES during FR scan!).
    // - When no host country is selected, allow { m.iso2, ...encBorders }.
    const primaryHostIsos = bordersSelected
      ? new Set([m.iso2, selectedIso])
      : new Set([m.iso2, ...encBorders]);
    const borderHostIsos = new Set([m.iso2, ...encBorders]);
    const hasPolyPicker = typeof this.globe?.pickPolygonAtScreen === 'function';
    const hasCountryPicker = typeof this.globe?.pickCountryAtScreen === 'function';

    const defOx = basePos.ox;
    const defOy = basePos.oy;
    const MAX_PEARL_DRIFT_PX = isSel ? 42 : 34;
    const MIN_PEARL_LEN_PX = isLI ? 8 : 12;
    const defLen = Math.min(MAX_PEARL_DRIFT_PX, Math.max(isLI ? 14 : 20, Math.hypot(defOx, defOy)));

    const ctx = this.ctx;
    const sr = this._frameSafeRect || { left: 0, top: 0, right: this._width, bottom: this._height };
    const DEG = Math.PI / 180;
    const silBoxes = this._landmarkModelBoxes;

    // Typography tokens matching _renderCountryLabel for this priority
    let fontSize;
    let font;
    let fillColor;
    let strokeColor;
    let strokeWidth;
    if (isSel) {
      fontSize = 13.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(254, 243, 199, ${alpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(alpha * 0.96).toFixed(3)})`;
      strokeWidth = 4.2;
    } else if (isHov) {
      fontSize = 12.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(alpha * 0.94).toFixed(3)})`;
      strokeWidth = 3.8;
    } else {
      fontSize = 10.8;
      font = `500 ${fontSize}px ${FONT_SANS}`;
      const baseA = (isUndiscovered ? 0.36 : 0.84) * alpha;
      fillColor = `rgba(241, 245, 249, ${baseA.toFixed(3)})`;
      strokeColor = `rgba(5, 10, 22, ${(baseA * 0.95).toFixed(3)})`;
      strokeWidth = 3.2;
    }

    const labelText = rec.name;
    const textW = this._measureTracked(font, labelText, 0);
    const textH = fontSize + 3;

    // For Vatican City (VA), prioritize tight SW / WSW / WNW / NW angles away from Colosseum
    // strictly capped <= 42px drift!
    const VA_ANGLES_DEG = [
      140, 145, 135, 155, -145, -150, -135, 165, -165, 125, -120, 180, 115, -105, 90, -90
    ];
    const RADIAL_DELTAS_DEG = [0, 20, -20, 42, -42, 68, -68, 95, -95, 125, -125, 155, -155, 180];

    const getVisiblePlinthClearBox = (s, extraPad = 4) => {
      if (Number.isFinite(s.plinthX1) && Number.isFinite(s.plinthX2)) {
        const spX = Number.isFinite(s.spireTopX) ? s.spireTopX : s.baseX;
        const spY = Number.isFinite(s.spireTopY) ? s.spireTopY : s.plinthY1;
        return {
          x1: Math.min(s.plinthX1, spX) - extraPad,
          y1: Math.min(s.plinthY1, spY) - extraPad,
          x2: Math.max(s.plinthX2, spX) + extraPad,
          y2: s.plinthY2 + extraPad,
          baseX: s.baseX,
          baseY: s.baseY,
          plinthRx: s.plinthRx,
          plinthRy: s.plinthRy,
          extraPad
        };
      }
      return s;
    };

    const pearlOverlapsVisiblePlinth = (cx, cy, clearHalf, obs) => {
      if (Number.isFinite(obs.plinthRx) && Number.isFinite(obs.plinthRy) && Number.isFinite(obs.baseX)) {
        const rx = obs.plinthRx + (obs.extraPad || 0) + clearHalf;
        const ry = obs.plinthRy + (obs.extraPad || 0) + clearHalf;
        const nx = (cx - obs.baseX) / rx;
        const ny = (cy - obs.baseY) / ry;
        return nx * nx + ny * ny < 1.0;
      }
      return boxesOverlap(cx - clearHalf, cy - clearHalf, cx + clearHalf, cy + clearHalf, obs);
    };

    const effectiveSilBoxes = isVA
      ? silBoxes.map((s) => getVisiblePlinthClearBox(s, 4))
      : silBoxes;

    const anchorBlockingSils = [];
    for (let i = 0; i < effectiveSilBoxes.length; i++) {
      if (pointInsideBox(ax, ay, effectiveSilBoxes[i])) {
        anchorBlockingSils.push(effectiveSilBoxes[i]);
      }
    }
    const anchorInsideSil = anchorBlockingSils.length > 0;

    // Atomic label resolver for a candidate pearl at (cx, cy): returns best clear adjacent label slot or null!
    const resolveAtomicLabel = (cx, cy) => {
      const ox = cx - ax;
      const oy = cy - ay;
      const sideSign = ox < -4 ? -1 : ox > 4 ? 1 : 0;
      const vSign = oy < -4 ? -1 : oy > 4 ? 1 : 0;
      const pearlGap = isVA ? 10 : 12;
      const sideShift = sideSign !== 0 ? sideSign : -1;
      const vShift = vSign !== 0 ? vSign : -1;

      const labelOffsets = isVA
        ? [
            { cx, cy: cy + vShift * (textH * 0.5 + pearlGap) },
            { cx: cx + sideShift * Math.min(textW * 0.24, 14), cy: cy + vShift * (textH * 0.5 + pearlGap) },
            { cx, cy: cy + vShift * (textH * 0.5 + pearlGap + 3) },
            { cx: cx + sideShift * Math.min(textW * 0.24, 14), cy: cy + vShift * (textH * 0.5 + pearlGap + 3) },
            { cx, cy: cy - vShift * (textH * 0.5 + pearlGap) },
            { cx: cx + sideShift * Math.min(textW * 0.24, 14), cy: cy - vShift * (textH * 0.5 + pearlGap) },
            { cx: cx + sideShift * Math.min(textW * 0.38, 22), cy: cy + textH * 0.5 + pearlGap },
            { cx: cx + sideShift * Math.min(textW * 0.38, 22), cy: cy - textH * 0.5 - pearlGap },
            { cx: cx + sideShift * (textW * 0.5 + 1), cy: cy + textH * 0.5 + pearlGap },
            { cx: cx + sideShift * (textW * 0.5 + 1), cy: cy - textH * 0.5 - pearlGap },
            { cx: cx + sideShift * (textW * 0.5 + pearlGap), cy: cy + vSign * 2 },
            { cx: cx + sideShift * (textW * 0.5 + pearlGap), cy: cy + 10 },
            { cx: cx + sideShift * (textW * 0.5 + pearlGap), cy: cy - 10 },
            { cx: cx - textW * 0.5 - pearlGap, cy },
            { cx: cx + textW * 0.5 + pearlGap, cy }
          ]
        : [
            sideSign !== 0
              ? { cx: cx + sideSign * (textW * 0.5 + pearlGap), cy: cy + vSign * 2 }
              : { cx, cy: cy + (vSign || 1) * (textH * 0.5 + pearlGap) },
            { cx: cx + sideShift * (textW * 0.5 + pearlGap), cy },
            { cx, cy: cy + vShift * (textH * 0.5 + pearlGap) },
            { cx, cy: cy - vShift * (textH * 0.5 + pearlGap) },
            { cx: cx - textW * 0.5 - pearlGap, cy },
            { cx: cx + textW * 0.5 + pearlGap, cy },
            { cx: cx + sideShift * Math.min(textW * 0.36, 22), cy: cy + vShift * (textH * 0.5 + pearlGap) },
            { cx: cx + sideShift * Math.min(textW * 0.36, 22), cy: cy - vShift * (textH * 0.5 + pearlGap) },
            { cx: cx - sideShift * Math.min(textW * 0.36, 22), cy: cy + vShift * (textH * 0.5 + pearlGap) },
            { cx: cx - sideShift * Math.min(textW * 0.36, 22), cy: cy - vShift * (textH * 0.5 + pearlGap) }
          ];

      const pearlR = r + 1.5;
      const valid = [];
      for (let i = 0; i < labelOffsets.length; i++) {
        const off = labelOffsets[i];
        const ex1 = off.cx - textW * 0.5;
        const ey1 = off.cy - textH * 0.5;
        const ex2 = off.cx + textW * 0.5;
        const ey2 = off.cy + textH * 0.5;

        const nearPx = clamp(cx, ex1, ex2);
        const nearPy = clamp(cy, ey1, ey2);
        if (Math.hypot(nearPx - cx, nearPy - cy) < pearlR) continue;
        if (!this._canReserveBox(boxes, ex1, ey1, ex2, ey2, 2, 10)) continue;

        const nearAx = clamp(ax, ex1, ex2);
        const nearAy = clamp(ay, ey1, ey2);
        const edgeDist = Math.hypot(nearAx - ax, nearAy - ay);
        if (!isSel && edgeDist > 52) continue;
        const anchorDist = Math.hypot(off.cx - ax, off.cy - ay);
        valid.push({ cx: off.cx, cy: off.cy, ex1, ey1, ex2, ey2, anchorDist, edgeDist, order: i });
      }
      if (valid.length === 0) return null;

      valid.sort((a, b) => {
        if (isVA) {
          const aTight = a.anchorDist <= 62 ? 0 : 1;
          const bTight = b.anchorDist <= 62 ? 0 : 1;
          if (aTight !== bTight) return aTight - bTight;
        }
        if (Math.abs(a.anchorDist - b.anchorDist) > 3) return a.anchorDist - b.anchorDist;
        return a.order - b.order;
      });
      return valid[0];
    };

    // Evaluate whether BOTH pearl (cx, cy) (strictly inside allowed host territory & <= MAX_PEARL_DRIFT_PX)
    // AND an adjacent label fit cleanly
    const evaluateCandidate = (cx, cy, pearlClearHalf, allowBorderFallback = false) => {
      if (
        cx < sr.left + 12 ||
        cx > sr.right - 12 ||
        cy < sr.top + 12 ||
        cy > sr.bottom - 12
      ) {
        return null;
      }

      const dx = cx - ax;
      const dy = cy - ay;
      const len = Math.hypot(dx, dy);
      if (len < MIN_PEARL_LEN_PX || len > MAX_PEARL_DRIFT_PX) return null;

      // P2-8: HARD-REJECT any pearl position landing in a foreign/third country outside allowed host territory!
      if (hasPolyPicker || hasCountryPicker) {
        const pStrict = hasPolyPicker ? this.globe.pickPolygonAtScreen(cx, cy) : undefined;
        const pFull =
          pStrict && pStrict !== null
            ? pStrict
            : hasCountryPicker
            ? this.globe.pickCountryAtScreen(cx, cy)
            : pStrict;
        const hostSet = allowBorderFallback ? borderHostIsos : primaryHostIsos;
        if (pStrict && !hostSet.has(pStrict)) return null;
        if (pFull && !hostSet.has(pFull)) return null;
        if (!pStrict && !pFull && !isCoastalEnclave) return null;
      }

      const px1 = cx - pearlClearHalf;
      const py1 = cy - pearlClearHalf;
      const px2 = cx + pearlClearHalf;
      const py2 = cy + pearlClearHalf;

      for (let i = 0; i < this._uiPanelBoxes.length; i++) {
        if (boxesOverlap(px1, py1, px2, py2, this._uiPanelBoxes[i])) return null;
      }
      for (let i = 0; i < effectiveSilBoxes.length; i++) {
        if (isVA) {
          if (pearlOverlapsVisiblePlinth(cx, cy, pearlClearHalf, effectiveSilBoxes[i])) return null;
        } else if (boxesOverlap(px1, py1, px2, py2, effectiveSilBoxes[i])) {
          return null;
        }
      }
      for (let i = 0; i < this._enclavePearlBoxes.length; i++) {
        if (boxesOverlap(px1, py1, px2, py2, this._enclavePearlBoxes[i])) return null;
      }
      if (boxes) {
        for (let i = 0; i < boxes.length; i++) {
          const b = boxes[i];
          if (isVA && b.isLandmarkSil) continue;
          if (boxesOverlap(px1, py1, px2, py2, b)) return null;
        }
      }

      const ux = dx / len;
      const uy = dy / len;
      let sx = ax;
      let sy = ay;
      if (anchorInsideSil) {
        let maxExitDist = 0;
        for (let i = 0; i < anchorBlockingSils.length; i++) {
          const dExit = rayExitDistance(ax, ay, ux, uy, anchorBlockingSils[i]);
          if (dExit > maxExitDist) maxExitDist = dExit;
        }
        const startDist = Math.min(len - r - 2, maxExitDist + 0.5);
        if (startDist < 0) return null;
        sx = ax + ux * startDist;
        sy = ay + uy * startDist;
      }

      const ex = cx - ux * (r + 1.2);
      const ey = cy - uy * (r + 1.2);
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, this._uiPanelBoxes, null, 0)) return null;
      if (!isVA) {
        for (let i = 0; i < effectiveSilBoxes.length; i++) {
          if (segmentIntersectsBox(sx, sy, ex, ey, effectiveSilBoxes[i])) return null;
        }
      } else {
        for (let i = 0; i < effectiveSilBoxes.length; i++) {
          if (anchorBlockingSils.includes(effectiveSilBoxes[i])) continue;
          if (segmentIntersectsBox(sx, sy, ex, ey, effectiveSilBoxes[i])) return null;
        }
      }

      // Atomic pairing check: MUST resolve a non-colliding label slot BEFORE accepting this pearl!
      const labelSlot = resolveAtomicLabel(cx, cy);
      if (!labelSlot) return null;

      return { x: cx, y: cy, sx, sy, ux, uy, len, anchorBlocked: anchorInsideSil, labelSlot };
    };

    // 1. Try classic default callout position first (only accepted when unobstructed AND inside allowed host territory!)
    const defaultClearHalf = isVA ? Math.ceil(r) : isLI ? 11 : 12;
    let chosen = evaluateCandidate(ax + defOx, ay + defOy, defaultClearHalf, false);

    // 2. If default collides, lands in foreign territory, or its label can't fit, search host-aware radial rings
    if (!chosen) {
      if (isVA) {
        const vaRadii = [26, 29, 32, 35, 38, 40, 42];
        const vaAnglesRad = VA_ANGLES_DEG.map((d) => d * DEG);
        for (const clearHalf of [Math.ceil(r), Math.floor(r)]) {
          for (let rIdx = 0; rIdx < vaRadii.length && !chosen; rIdx++) {
            const distR = vaRadii[rIdx];
            for (let aIdx = 0; aIdx < vaAnglesRad.length && !chosen; aIdx++) {
              const ang = vaAnglesRad[aIdx];
              const res = evaluateCandidate(
                ax + Math.cos(ang) * distR,
                ay + Math.sin(ang) * distR,
                clearHalf,
                false
              );
              if (res) {
                chosen = res;
                break;
              }
            }
          }
          if (chosen) break;
        }
      } else {
        // Context-aware preferred angles keep LI on CH/AT Rhine side (NEVER DE) & AD on FR/ES host side!
        let candidateAnglesRad;
        if (isLI && selectedIso === 'AT') {
          candidateAnglesRad = [0, 22, -22, 45, 70, 95, -45, 120, 145, 170, -165, 180, -70, -110, -140].map(
            (d) => d * DEG
          );
        } else if (isLI && selectedIso === 'CH') {
          candidateAnglesRad = [160, 135, 110, 180, -160, 85, 60, 35, 10, -15, -40, -135, -110, -85, -60].map(
            (d) => d * DEG
          );
        } else if (isAD && selectedIso === 'FR') {
          candidateAnglesRad = [-90, -65, -115, -40, -140, -15, -165, 0, 180].map((d) => d * DEG);
        } else if (isAD && selectedIso === 'ES') {
          candidateAnglesRad = [90, 115, 65, 140, 40, 165, 15, 180, 0].map((d) => d * DEG);
        } else {
          candidateAnglesRad = RADIAL_DELTAS_DEG.map((d) => Math.atan2(defOy, defOx) + d * DEG);
        }

        // For LI on CH/AT scans, allow secondary fallback onto the other Rhine border neighbor (still strictly rejecting DE!)
        // For AD on FR/ES scans, NEVER allow fallback into the opposite host (ES during FR scan, FR during ES scan)!
        const borderFallbackModes = isLI && bordersSelected ? [false, true] : [false];
        const clearHalfList = isLI ? [11, 9] : [12, 10];

        for (let bm = 0; bm < borderFallbackModes.length && !chosen; bm++) {
          const allowBorderFb = borderFallbackModes[bm];
          for (const clearHalf of clearHalfList) {
            for (let aIdx = 0; aIdx < candidateAnglesRad.length && !chosen; aIdx++) {
              const ang = candidateAnglesRad[aIdx];
              const ux = Math.cos(ang);
              const uy = Math.sin(ang);

              let exitDist = 0;
              if (anchorInsideSil) {
                for (let sIdx = 0; sIdx < anchorBlockingSils.length; sIdx++) {
                  const dExit = rayExitDistance(ax, ay, ux, uy, anchorBlockingSils[sIdx]);
                  if (dExit > exitDist) exitDist = dExit;
                }
              }

              const rawRadii = anchorInsideSil
                ? [exitDist + 9, exitDist + 13, exitDist + 18, 26, 30, 34, 38, 42]
                : isLI
                ? [8, 11, 14, 18, 22, 26, 30, 34, 38, 42]
                : [14, 18, 22, defLen, 28, 32, 34, 38, 42];

              for (let rIdx = 0; rIdx < rawRadii.length; rIdx++) {
                const distR = rawRadii[rIdx];
                if (distR > MAX_PEARL_DRIFT_PX || distR < MIN_PEARL_LEN_PX) continue;
                const res = evaluateCandidate(ax + ux * distR, ay + uy * distR, clearHalf, allowBorderFb);
                if (res) {
                  chosen = res;
                  break;
                }
              }
            }
            if (chosen) break;
          }
        }
      }
    }

    // Atomic invariant: if no valid (pearl, label) pair exists, skip BOTH pearl and label!
    if (!chosen) return false;

    const px = chosen.x;
    const py = chosen.y;
    const lineStartX = chosen.sx;
    const lineStartY = chosen.sy;
    const lineEndX = px - chosen.ux * (r + 1.2);
    const lineEndY = py - chosen.uy * (r + 1.2);
    const lbl = chosen.labelSlot;

    ctx.save();
    ctx.globalAlpha = pearlAlpha;

    // 1. Delicate golden leader line back to geographic anchor (or exterior silhouette edge)
    if (Math.hypot(lineEndX - lineStartX, lineEndY - lineStartY) >= 2.0) {
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(4, 10, 24, 0.78)';
      ctx.lineWidth = isSel ? 3.2 : 2.6;
      ctx.beginPath();
      ctx.moveTo(lineStartX, lineStartY);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();

      ctx.strokeStyle = isSel
        ? 'rgba(253, 224, 71, 0.96)'
        : isHov
        ? 'rgba(254, 240, 138, 0.94)'
        : 'rgba(245, 190, 88, 0.86)';
      ctx.lineWidth = isSel ? 1.55 : 1.25;
      ctx.beginPath();
      ctx.moveTo(lineStartX, lineStartY);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();
    }

    // 2. Pinpoint anchor dot
    ctx.beginPath();
    ctx.arc(lineStartX, lineStartY, chosen.anchorBlocked ? 1.8 : 2.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(4, 10, 24, 0.88)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lineStartX, lineStartY, chosen.anchorBlocked ? 1.15 : 1.35, 0, Math.PI * 2);
    ctx.fillStyle = '#fef3c7';
    ctx.fill();

    // 3. Soft glowing outer turquoise-gold halo around callout pearl (px, py)
    const haloR = r * (isSel ? 2.45 : isHov ? 2.25 : 2.05);
    const haloGrad = ctx.createRadialGradient(px, py, r * 0.45, px, py, haloR);
    if (isSel || isHov) {
      haloGrad.addColorStop(0, 'rgba(253, 224, 71, 0.65)');
      haloGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.34)');
      haloGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    } else {
      haloGrad.addColorStop(0, 'rgba(103, 232, 249, 0.52)');
      haloGrad.addColorStop(0.55, 'rgba(245, 190, 88, 0.24)');
      haloGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(px, py, haloR, 0, Math.PI * 2);
    ctx.fill();

    // 4. Crisp dark contrast bezel behind jewel disc
    ctx.beginPath();
    ctx.arc(px, py, r + 1.1, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(4, 10, 24, 0.86)';
    ctx.fill();

    // 5. High-DPI glowing turquoise-gold jewel disc
    const pearlGrad = ctx.createRadialGradient(
      px - r * 0.28,
      py - r * 0.28,
      r * 0.12,
      px,
      py,
      r
    );
    if (isSel) {
      pearlGrad.addColorStop(0, '#fffbeb');
      pearlGrad.addColorStop(0.42, '#fde047');
      pearlGrad.addColorStop(0.78, '#38bdf8');
      pearlGrad.addColorStop(1, '#0284c7');
    } else {
      pearlGrad.addColorStop(0, '#fffdf0');
      pearlGrad.addColorStop(0.38, '#a5f3fc');
      pearlGrad.addColorStop(0.74, '#38bdf8');
      pearlGrad.addColorStop(1, '#d97706');
    }
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = pearlGrad;
    ctx.fill();

    // Crisp golden-ivory rim stroke
    ctx.lineWidth = isSel ? 1.7 : 1.3;
    ctx.strokeStyle = isSel ? '#fde047' : 'rgba(254, 243, 199, 0.94)';
    ctx.stroke();

    // Tiny bright specular glint
    ctx.beginPath();
    ctx.arc(px - r * 0.30, py - r * 0.30, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();
    ctx.restore();

    // 6. Atomically draw the paired microstate country label
    this._drawTrackedText(labelText, lbl.cx, lbl.cy, font, 0, fillColor, strokeColor, strokeWidth);
    if (isSel) {
      const lineHalf = Math.min(textW * 0.42, 42);
      ctx.save();
      ctx.strokeStyle = `rgba(251, 191, 36, ${(alpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(lbl.cx - lineHalf, lbl.ey2 + 1.5);
      ctx.lineTo(lbl.cx + lineHalf, lbl.ey2 + 1.5);
      ctx.stroke();
      ctx.restore();
    }

    const pearlPad = isVA ? 11 : 12;
    const pearlBox = {
      iso2: m.iso2,
      x1: px - pearlPad,
      y1: py - pearlPad,
      x2: px + pearlPad,
      y2: py + pearlPad,
      cx: px,
      cy: py,
      r,
      lineStartX,
      lineStartY,
      lineEndX,
      lineEndY
    };
    this._enclavePearlBoxes.push(pearlBox);
    const placedPearlBox = { x1: pearlBox.x1, y1: pearlBox.y1, x2: pearlBox.x2, y2: pearlBox.y2 };
    if (boxes) {
      boxes.push(placedPearlBox);
      boxes.push({ x1: lbl.ex1, y1: lbl.ey1, x2: lbl.ex2, y2: lbl.ey2 });
    }
    this._drawnCountryBoxes.push({
      iso2: rec.iso2,
      name: rec.name,
      priority: isSel ? 'selected' : isHov ? 'hovered' : 'normal',
      tier: 1,
      hasTether: false,
      x1: lbl.ex1,
      y1: lbl.ey1,
      x2: lbl.ex2,
      y2: lbl.ey2
    });

    const ox = px - ax;
    const oy = py - ay;
    this._resolvedEnclavePos.set(m.iso2, {
      x: px,
      y: py,
      ax,
      ay,
      ox,
      oy,
      r,
      pearlBox: placedPearlBox,
      isCallout: true,
      visible: true
    });
    this.globe?.setEnclaveCalloutOverride?.(m.iso2, ox, oy);
    if (renderedEnclaveIsos) {
      renderedEnclaveIsos.add(m.iso2);
    }

    // If the enclave itself IS selected and has a genuinely distinct capital (e.g. AD -> Andorra la Vella, LI -> Vaduz),
    // render its capital compactly within <= 36px; redundant capitals ("City of San Marino", "Vatican City", "Monaco") skip cleanly!
    if (isSel && rec.capital && !this._isRedundantCapitalLabel(rec, 'selected')) {
      this._renderCapitalLabel(rec, { x: lbl.cx, y: lbl.cy }, lbl.ey2, {
        priority: 'selected',
        camera,
        boxes,
        horizonAlpha: alpha
      });
    }

    return true;
  }

  _renderEnclaveCalloutPearls({
    enclaves,
    dist,
    camera,
    selectedIso,
    hoveredIso,
    fogActive,
    visitedSet,
    boxes,
    renderedEnclaveIsos
  }) {
    const list =
      Array.isArray(enclaves)
        ? enclaves
        : typeof this.globe?.getEnclaveMicrostates === 'function'
        ? this.globe.getEnclaveMicrostates()
        : [];
    if (!list || list.length === 0) return;

    const selectedCountry = selectedIso ? this._countryByIso.get(selectedIso) || null : null;
    const viewCenterUnit =
      Number.isFinite(this.globe?.camLat) && Number.isFinite(this.globe?.camLon)
        ? latLonToVec3(this.globe.camLat, this.globe.camLon, 1)
        : null;

    for (let i = 0; i < list.length; i++) {
      const m = list[i];
      if (!m || !m.iso2) continue;
      if (renderedEnclaveIsos?.has(m.iso2)) continue;
      if (m.iso2 === selectedIso || m.iso2 === hoveredIso) continue;

      const rec = this._countryByIso.get(m.iso2);
      const unit = rec?.unit || latLonToVec3(m.lat, m.lon, 1);
      const hDot = computeHorizonDot(unit, camera);

      if (
        this._isEnclaveSuppressed(m, unit, hDot, {
          dist,
          selectedIso,
          hoveredIso,
          viewCenterUnit,
          selectedCountry
        })
      ) {
        continue;
      }

      this._renderEnclavePearlAndLabel(m, {
        priority: 'normal',
        dist,
        camera,
        selectedIso,
        hoveredIso,
        fogActive,
        visitedSet,
        boxes,
        renderedEnclaveIsos
      });
    }
  }

  _queryUiPanelObstacles() {
    if (typeof document === 'undefined' || !this.canvas?.getBoundingClientRect) {
      return { boxes: [], sig: '' };
    }
    const canvasRect = this.canvas.getBoundingClientRect();
    if (!canvasRect || canvasRect.width <= 0 || canvasRect.height <= 0) {
      return { boxes: [], sig: '' };
    }

    const getStyle =
      typeof window !== 'undefined' && typeof window.getComputedStyle === 'function'
        ? window.getComputedStyle
        : null;
    const maxArea = canvasRect.width * canvasRect.height * 0.9;
    const uiBoxes = [];
    const seen = new Set();
    let sig = '';

    const pushEl = (el) => {
      if (!el || seen.has(el)) return;
      seen.add(el);
      if (el.hidden) return;
      if (getStyle) {
        const cs = getStyle(el);
        if (!cs) return;
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        const op = parseFloat(cs.opacity);
        if (Number.isFinite(op) && op <= 0.05) return;
      } else if (el.style) {
        if (el.style.display === 'none' || el.style.visibility === 'hidden') return;
        const op = parseFloat(el.style.opacity);
        if (Number.isFinite(op) && op <= 0.05) return;
      }
      const r = typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null;
      if (!r || r.width <= 10 || r.height <= 10) return;
      if (r.width * r.height >= maxArea) return;

      const x1 = r.left - canvasRect.left - 6;
      const y1 = r.top - canvasRect.top - 6;
      const x2 = r.right - canvasRect.left + 6;
      const y2 = r.bottom - canvasRect.top + 6;
      if (x2 <= 0 || x1 >= this._width || y2 <= 0 || y1 >= this._height) return;

      uiBoxes.push({ x1, y1, x2, y2 });
      sig += `${Math.round(x1)},${Math.round(y1)},${Math.round(x2)},${Math.round(y2)};`;
    };

    for (let i = 0; i < UI_PANEL_SINGLE_SELECTORS.length; i++) {
      const el = document.querySelector(UI_PANEL_SINGLE_SELECTORS[i]);
      if (el) pushEl(el);
    }

    const toasts = document.querySelectorAll('.atlas-toast-stack .atlas-toast');
    if (toasts && toasts.length) {
      for (let i = 0; i < toasts.length; i++) {
        pushEl(toasts[i]);
      }
    }

    return { boxes: uiBoxes, sig };
  }

  _collectUiPanelObstacles(boxes, precomputed = null) {
    const uiBoxes = Array.isArray(precomputed)
      ? precomputed
      : this._queryUiPanelObstacles().boxes;
    this._uiPanelBoxes = [];
    if (!uiBoxes.length) return;
    for (let i = 0; i < uiBoxes.length; i++) {
      const b = uiBoxes[i];
      this._uiPanelBoxes.push(b);
      if (boxes) {
        boxes.push({ x1: b.x1, y1: b.y1, x2: b.x2, y2: b.y2 });
      }
    }
  }

  _findBlockingUiPanelBox(x1, y1, x2, y2) {
    for (let i = 0; i < this._uiPanelBoxes.length; i++) {
      const b = this._uiPanelBoxes[i];
      if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) {
        return b;
      }
    }
    return null;
  }

  _isPointInsideUiPanel(px, py) {
    for (let i = 0; i < this._uiPanelBoxes.length; i++) {
      const b = this._uiPanelBoxes[i];
      // Check against the actual unpadded visible panel rect (x1+6..x2-6, y1+6..y2-6)
      if (px >= b.x1 + 6 && px <= b.x2 - 6 && py >= b.y1 + 6 && py <= b.y2 - 6) {
        return true;
      }
    }
    return false;
  }

  _collectLandmarkModelObstacles({ dist, camera, detailActive, boxes }) {
    if (dist >= 21.5 && !detailActive) return;

    const sr = this._frameSafeRect || { left: 0, top: 0, right: this._width, bottom: this._height };
    const seenKeys = new Set();

    const addSilhouette = (s) => {
      if (!s || !Number.isFinite(s.x1) || !Number.isFinite(s.y1)) return;
      if (
        s.x2 < sr.left - 44 ||
        s.x1 > sr.right + 44 ||
        s.y2 < sr.top - 44 ||
        s.y1 > sr.bottom + 44
      ) {
        return;
      }
      const key = s.id ? `id:${s.id}` : `nm:${s.name}:${Math.round(s.baseX / 12)}:${Math.round(s.baseY / 12)}`;
      if (seenKeys.has(key)) return;
      seenKeys.add(key);

      this._landmarkModelBoxes.push(s);
      boxes.push({
        x1: s.x1,
        y1: s.y1,
        x2: s.x2,
        y2: s.y2,
        isLandmarkSil: true,
        iso2: s.iso2 || '',
        isAmbient: Boolean(s.isAmbient)
      });
    };

    if (typeof this.globe?.getLandmarkScreenSilhouettes === 'function') {
      const sils = this.globe.getLandmarkScreenSilhouettes();
      if (Array.isArray(sils)) {
        for (let i = 0; i < sils.length; i++) {
          addSilhouette(sils[i]);
        }
      }
    }

    // Guarantee avoidance boxes exist for every visible detail landmark even before 3D meshes finish mounting
    if (detailActive && this._detailLandmarks.length > 0) {
      for (let i = 0; i < this._detailLandmarks.length; i++) {
        const lm = this._detailLandmarks[i];
        if (lm.id && seenKeys.has(`id:${lm.id}`)) continue;
        const pt = this.globe.projectLatLon(lm.lat, lm.lon);
        if (!pt.visible) continue;
        if (computeHorizonDot(lm.unit, camera) <= 0.06) continue;
        const alreadyNear = this._landmarkModelBoxes.some(
          (b) =>
            !b.isAmbient &&
            ((lm.id && b.id === lm.id) ||
              (b.name === lm.name &&
                ((!b.iso2 || b.iso2 === this._detailIso2) ||
                  Math.hypot(b.baseX - pt.x, b.baseY - pt.y) < 36)))
        );
        if (alreadyNear) continue;

        addSilhouette({
          id: lm.id || null,
          name: lm.name || '',
          iso2: this._detailIso2 || '',
          isAmbient: false,
          baseX: pt.x,
          baseY: pt.y,
          centerX: pt.x,
          centerY: pt.y,
          plinthX1: pt.x - 20,
          plinthY1: pt.y - 16,
          plinthX2: pt.x + 20,
          plinthY2: pt.y + 16,
          plinthRx: 20,
          plinthRy: 16,
          discRadiusPx: 28,
          spireTopX: pt.x,
          spireTopY: pt.y - 38,
          topX: pt.x,
          topY: pt.y - 42,
          x1: pt.x - 26,
          y1: pt.y - 42,
          x2: pt.x + 26,
          y2: pt.y + 22
        });
      }
    }
  }

  _findBlockingLandmarkBox(x1, y1, x2, y2) {
    const cx = (x1 + x2) * 0.5;
    const cy = (y1 + y2) * 0.5;
    let best = null;
    let bestDistSq = Infinity;
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) {
        const bx = b.centerX ?? b.baseX ?? (b.x1 + b.x2) * 0.5;
        const by = b.centerY ?? b.baseY ?? (b.y1 + b.y2) * 0.5;
        const dSq = (bx - cx) * (bx - cx) + (by - cy) * (by - cy);
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          best = b;
        }
      }
    }
    return best;
  }

  _findBlockingEnclavePearlBox(x1, y1, x2, y2) {
    for (let i = 0; i < this._enclavePearlBoxes.length; i++) {
      const b = this._enclavePearlBoxes[i];
      if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) {
        return b;
      }
    }
    return null;
  }

  _intersectsAnyBox(boxes, x1, y1, x2, y2) {
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) {
        return true;
      }
    }
    return false;
  }

  _segmentIntersectsAnyBox(x0, y0, x1, y1, boxList, ignoreBox = null, pad = 0) {
    if (!Array.isArray(boxList) || boxList.length === 0) return false;
    for (let i = 0; i < boxList.length; i++) {
      const b = boxList[i];
      if (!b) continue;
      if (
        ignoreBox &&
        (b === ignoreBox ||
          (Math.abs(b.x1 - ignoreBox.x1) < 0.01 &&
            Math.abs(b.y1 - ignoreBox.y1) < 0.01 &&
            Math.abs(b.x2 - ignoreBox.x2) < 0.01 &&
            Math.abs(b.y2 - ignoreBox.y2) < 0.01))
      ) {
        continue;
      }
      if (pad > 0) {
        if (
          segmentIntersectsBox(x0, y0, x1, y1, {
            x1: b.x1 - pad,
            y1: b.y1 - pad,
            x2: b.x2 + pad,
            y2: b.y2 + pad
          })
        ) {
          return true;
        }
      } else if (segmentIntersectsBox(x0, y0, x1, y1, b)) {
        return true;
      }
    }
    return false;
  }

  _canReserveBoxIgnoring(boxes, x1, y1, x2, y2, pad = 4, margin = 12, ignoreBox = null) {
    const sr = this._frameSafeRect;
    const minX = sr ? Math.max(margin, sr.left) : margin;
    const minY = sr ? Math.max(margin, sr.top) : margin;
    const maxX = sr ? Math.min(this._width - margin, sr.right) : this._width - margin;
    const maxY = sr ? Math.min(this._height - margin, sr.bottom) : this._height - margin;

    if (x1 < minX || y1 < minY || x2 > maxX || y2 > maxY) {
      return false;
    }
    const px1 = x1 - pad;
    const py1 = y1 - pad;
    const px2 = x2 + pad;
    const py2 = y2 + pad;

    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (b === ignoreBox) continue;
      if (px1 < b.x2 && px2 > b.x1 && py1 < b.y2 && py2 > b.y1) {
        return false;
      }
    }
    return true;
  }

  /**
   * Strict country-name geographic containment validator (P1-1).
   * Guarantees zero country labels EVER step inside a foreign country!
   * - Unstepped primary centroid (stepDist <= 0.5): always verified against center containment.
   * - Stepped positions: NEVER accept a foreign country at center OR left/right quarter points
   *   (cx ± tw*0.28, cy); large continental nations (area >= 90,000) require strict own-land
   *   containment (<= 58px for selected, <= 42px for normal); small/slender/island nations
   *   (area < 90,000 or microstates) prefer own land (tier 0) and allow a tiny open-water step
   *   (tier 1) ONLY when pickedIso is null/self AND stepDist <= 32px.
   */
  _checkCountryContainment(c, cx, cy, pt, textW, priority) {
    const stepDist = Math.hypot(cx - pt.x, cy - pt.y);
    const isStepped = stepDist > 0.5;
    const isSmallOrSlender = c.area < 90000 || c.isMicrostate;
    const maxStepPx = priority === 'selected' && c.area >= 90000 ? 58 : 42;

    if (isStepped && stepDist > maxStepPx) {
      return { ok: false, tier: 9, stepDist };
    }

    const hasPolyPicker = typeof this.globe?.pickPolygonAtScreen === 'function';
    const hasCountryPicker = typeof this.globe?.pickCountryAtScreen === 'function';
    if (!hasPolyPicker && !hasCountryPicker) {
      return { ok: true, tier: 0, stepDist };
    }

    const strictIso = hasPolyPicker ? this.globe.pickPolygonAtScreen(cx, cy) : undefined;
    if (strictIso && strictIso !== c.iso2) {
      return { ok: false, tier: 9, stepDist };
    }

    if (!isStepped) {
      if (strictIso === undefined && hasCountryPicker) {
        const pickedIso = this.globe.pickCountryAtScreen(cx, cy);
        if (pickedIso && pickedIso !== c.iso2 && !c.isMicrostate && c.area > 5000) {
          return { ok: false, tier: 9, stepDist };
        }
      }
      return { ok: true, tier: 0, stepDist };
    }

    // Stepped candidate: check full pickCountryAtScreen (coastal snap) whenever strict polygon is water/unavailable
    const pickedIso =
      strictIso === c.iso2
        ? c.iso2
        : hasCountryPicker
        ? this.globe.pickCountryAtScreen(cx, cy)
        : strictIso;

    // HARD RULE: NEVER accept a stepped position where center lands in (or snaps onto) a foreign country!
    if (pickedIso && pickedIso !== c.iso2) {
      return { ok: false, tier: 9, stepDist };
    }

    let tier = 0;
    const onOwnLand = strictIso !== undefined ? strictIso === c.iso2 : pickedIso === c.iso2;
    if (onOwnLand) {
      tier = 0;
    } else if ((strictIso === null || strictIso === undefined) && (!pickedIso || pickedIso === c.iso2)) {
      // For the actively selected country, NEVER step off-territory into water during Tier 1;
      // let Tier 2a/2b search the full own polygon first!
      // Tiny open-water step allowed ONLY for non-selected small/slender/island nations within <= 32px.
      if (priority === 'selected' || !isSmallOrSlender || stepDist > 32) {
        return { ok: false, tier: 9, stepDist };
      }
      tier = 1;
    } else {
      return { ok: false, tier: 9, stepDist };
    }

    // Check left-quarter and right-quarter points (cx ± tw*0.28, cy) when stepped away from centroid
    const qOff = textW * 0.28;
    if (qOff >= 4) {
      const qL = hasPolyPicker
        ? this.globe.pickPolygonAtScreen(cx - qOff, cy)
        : this.globe.pickCountryAtScreen(cx - qOff, cy);
      if (qL && qL !== c.iso2) {
        return { ok: false, tier: 9, stepDist };
      }
      const qR = hasPolyPicker
        ? this.globe.pickPolygonAtScreen(cx + qOff, cy)
        : this.globe.pickCountryAtScreen(cx + qOff, cy);
      if (qR && qR !== c.iso2) {
        return { ok: false, tier: 9, stepDist };
      }
    }

    return { ok: true, tier, stepDist };
  }

  _findMountedLandmarkSilhouette(lm) {
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (b.isAmbient) continue;
      if (lm.id && b.id === lm.id) return b;
    }
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (b.isAmbient) continue;
      if (b.name === lm.name && (!b.iso2 || !this._detailIso2 || b.iso2 === this._detailIso2)) {
        return b;
      }
    }
    return null;
  }

  _getLandmarkSilhouette(lm, pt) {
    const mounted = this._findMountedLandmarkSilhouette(lm);
    if (mounted) return mounted;
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (b.isAmbient) continue;
      if (b.name === lm.name && Math.hypot(b.baseX - pt.x, b.baseY - pt.y) < 42) {
        return b;
      }
    }
    return {
      id: lm.id || null,
      name: lm.name || '',
      iso2: this._detailIso2 || '',
      isAmbient: false,
      baseX: pt.x,
      baseY: pt.y,
      centerX: pt.x,
      centerY: pt.y,
      plinthX1: pt.x - 20,
      plinthY1: pt.y - 16,
      plinthX2: pt.x + 20,
      plinthY2: pt.y + 16,
      plinthRx: 20,
      plinthRy: 16,
      discRadiusPx: 28,
      spireTopX: pt.x,
      spireTopY: pt.y - 38,
      topX: pt.x,
      topY: pt.y - 42,
      x1: pt.x - 26,
      y1: pt.y - 42,
      x2: pt.x + 26,
      y2: pt.y + 22
    };
  }

  _renderLandmarkBadges({ dist, camera, boxes }) {
    const zoomAlpha = smoothstep(20.5, 18.0, dist);
    if (zoomAlpha < 0.05) return;

    const ctx = this.ctx;
    const sr = this._frameSafeRect || { left: 0, top: 0, right: this._width, bottom: this._height };
    const safeMinX = Math.max(12, sr.left);
    const safeMinY = Math.max(12, sr.top);
    const safeMaxX = Math.min(this._width - 12, sr.right);
    const safeMaxY = Math.min(this._height - 12, sr.bottom);
    const activeSelected =
      this._explicitSelectedLandmark !== undefined
        ? this._explicitSelectedLandmark
        : this.globe?.selectedLandmark || null;
    const activeHovered = this.globe?.hoveredLandmark || null;

    const isSameLandmark = (a, b) =>
      Boolean(a && b) &&
      (a === b || (a.id && a.id === b.id) || (a.name === b.name && Math.abs(a.lat - b.lat) < 0.02));

    // Order so selected landmark claims first, then hovered, then remaining landmarks
    const ordered = [...this._detailLandmarks].sort((a, b) => {
      const sa = isSameLandmark(a, activeSelected) ? 2 : isSameLandmark(a, activeHovered) ? 1 : 0;
      const sb = isSameLandmark(b, activeSelected) ? 2 : isSameLandmark(b, activeHovered) ? 1 : 0;
      return sb - sa;
    });

    // Pre-project visible landmarks inside the unobstructed viewport so we can detect
    // small/compact islands & tight pin clusters (< 90px) cleanly before placing badges.
    // Lock onto each mounted 3D model's exact rendered `sil.baseX, sil.baseY` (pinGroup.position)
    // so badges & hairline tethers stay 100% locked with 0px drift after geodesic repulsion!
    const projected = [];
    for (const lm of ordered) {
      const mountedSil = this._findMountedLandmarkSilhouette(lm);
      const pt =
        mountedSil && Number.isFinite(mountedSil.baseX) && Number.isFinite(mountedSil.baseY)
          ? { x: mountedSil.baseX, y: mountedSil.baseY, visible: true }
          : this.globe.projectLatLon(lm.lat, lm.lon);
      if (!pt.visible) continue;
      if (
        pt.x < safeMinX - 28 ||
        pt.x > safeMaxX + 28 ||
        pt.y < safeMinY - 28 ||
        pt.y > safeMaxY + 28
      ) {
        continue;
      }
      const hDot = computeHorizonDot(lm.unit, camera);
      const alpha = zoomAlpha * smoothstep(0.06, 0.25, hDot);
      if (alpha < 0.08) continue;
      const isSel = isSameLandmark(lm, activeSelected);
      if (!isSel && this._isPointInsideUiPanel(pt.x, pt.y)) continue;

      projected.push({
        lm,
        pt,
        alpha,
        isSel,
        isHov: isSameLandmark(lm, activeHovered)
      });
    }

    if (projected.length === 0) return;

    const detailCountry = this._detailIso2 ? this._countryByIso.get(this._detailIso2) : null;
    const isSmallCountry = Boolean(
      detailCountry && detailCountry.area > 0 && detailCountry.area < 30000
    );

    let tightPinCount = 0;
    for (let i = 0; i < projected.length; i++) {
      for (let j = 0; j < projected.length; j++) {
        if (i === j) continue;
        const dPx = Math.hypot(
          projected[i].pt.x - projected[j].pt.x,
          projected[i].pt.y - projected[j].pt.y
        );
        if (dPx < 90) {
          tightPinCount += 1;
          break;
        }
      }
    }
    const isTightlyClustered =
      projected.length >= 3 && tightPinCount >= Math.ceil(projected.length * 0.65);

    // At default country framing (camDist > 13.0) on small/compact island nations (e.g., Fiji)
    // or tightly clustered pin sets (< 90px), declutter cleanly: show the selected landmark
    // plus at most 2 well-spaced non-overlapping pills with generous 10px padding.
    // Zooming closer (<= 13.0) or stepping Prev/Next in Spotlight smoothly reveals all pins!
    const declutterCompact = (isSmallCountry || isTightlyClustered) && dist > 13.0;
    const pillPad = declutterCompact ? 10 : 4;
    const maxNonSelectedPills = declutterCompact ? 2 : Infinity;
    const minClusterPinSepPx = declutterCompact ? 48 : 0;
    let nonSelectedDrawn = 0;
    const drawnPinPts = [];

    for (const entry of projected) {
      const { lm, pt, alpha, isSel, isHov } = entry;

      if (declutterCompact && !isSel && !isHov) {
        if (nonSelectedDrawn >= maxNonSelectedPills) continue;
        const tooCloseToDrawnPin = drawnPinPts.some(
          (p) => Math.hypot(pt.x - p.x, pt.y - p.y) < minClusterPinSepPx
        );
        if (tooCloseToDrawnPin) continue;
      }

      const style = LANDMARK_BADGE_STYLE[lm.kind] || LANDMARK_BADGE_STYLE.heritage;

      const fontSize = isSel ? 11.0 : 10.2;
      const font = `600 ${fontSize}px ${FONT_SANS}`;
      const shortName = landmarkCaption(lm.name, 28);
      const labelText = `${style.icon} ${shortName}`;
      const textW = this._measureTracked(font, labelText, 0);

      const padX = isSel ? 9 : 7.5;
      const pillW = Math.ceil(textW + padX * 2);
      const pillH = isSel ? 23 : 21;

      const sil = this._getLandmarkSilhouette(lm, pt);
      const effPillPad = isSel ? 4 : pillPad;
      const spread = declutterCompact && !isSel ? 5 : 0;
      const gapX = effPillPad + 5 + spread;
      const gapY = effPillPad + 4 + spread;
      const silMidY = (sil.y1 + sil.y2) * 0.5;
      const spireTopX = Number.isFinite(sil.spireTopX) ? sil.spireTopX : (sil.topX ?? pt.x);
      const spireTopY = Number.isFinite(sil.spireTopY) ? sil.spireTopY : (sil.topY ?? sil.y1);

      // Anchor above-spire pill tightly at spireTopY - 12 (or 8..12px for extra-tall selected spires
      // while clearing sil.y1 + effPillPad), so selected tall monuments like Eiffel Tower & Bibliotheca
      // Alexandrina sit closely over the real antenna/dome tip (NEVER 60px away!)
      const spireHeightPx = Math.max(0, pt.y - spireTopY);
      const targetSpireGap =
        spireHeightPx > 56 ? Math.max(8, Math.min(12, Math.floor(68 - spireHeightPx))) : 12;
      const aboveBottomY = Math.min(spireTopY - targetSpireGap, sil.y1 - effPillPad - 1);
      const aboveCy = aboveBottomY - pillH * 0.5;

      const aboveShiftWide = Math.min(54, Math.max(34, Math.floor(pillW * 0.42)));
      const cAbove = { cx: spireTopX, cy: aboveCy, isAboveSpire: true };
      const cAboveRight = { cx: spireTopX + 20, cy: aboveCy, isAboveSpire: true };
      const cAboveLeft = { cx: spireTopX - 20, cy: aboveCy, isAboveSpire: true };
      const cAboveRightWide = { cx: spireTopX + aboveShiftWide, cy: aboveCy, isAboveSpire: true };
      const cAboveLeftWide = { cx: spireTopX - aboveShiftWide, cy: aboveCy, isAboveSpire: true };
      const cRightAbove = { cx: sil.x2 + pillW * 0.5 + gapX, cy: Math.max(sil.y1 + pillH * 0.5 - 2, spireTopY + 2) };
      const cLeftAbove = { cx: sil.x1 - pillW * 0.5 - gapX, cy: Math.max(sil.y1 + pillH * 0.5 - 2, spireTopY + 2) };
      const cRight = { cx: sil.x2 + pillW * 0.5 + gapX, cy: silMidY };
      const cLeft = { cx: sil.x1 - pillW * 0.5 - gapX, cy: silMidY };
      const cRightBelow = { cx: sil.x2 + pillW * 0.5 + gapX, cy: sil.y2 + pillH * 0.5 + 2 };
      const cLeftBelow = { cx: sil.x1 - pillW * 0.5 - gapX, cy: sil.y2 + pillH * 0.5 + 2 };
      const cBelow = { cx: sil.baseX, cy: sil.y2 + pillH * 0.5 + gapY };
      const cAboveHigh = { cx: spireTopX, cy: aboveCy - pillH - 4 };

      // Prioritize Left / Above / Below candidates whenever the monument sits near safeRect edges
      // so East-coast & top/bottom landmarks swing cleanly clear of the Dossier drawer & 3D spire!
      const nearRightEdge = sil.x2 + pillW + gapX + 6 > safeMaxX;
      const nearBottomEdge = sil.y2 + pillH + gapY + 6 > safeMaxY;
      const nearTopEdge = aboveBottomY - pillH - 6 < safeMinY;
      let candidates;
      if (nearRightEdge && nearBottomEdge) {
        candidates = [cAbove, cAboveLeft, cAboveLeftWide, cLeftAbove, cLeft, cLeftBelow, cAboveHigh, cRightAbove];
      } else if (nearRightEdge) {
        candidates = [cAbove, cAboveLeft, cAboveLeftWide, cLeftAbove, cLeft, cLeftBelow, cBelow, cAboveHigh, cRightAbove];
      } else if (nearTopEdge) {
        candidates = [cRightAbove, cLeftAbove, cRight, cLeft, cBelow, cRightBelow, cLeftBelow];
      } else if (nearBottomEdge) {
        candidates = [cAbove, cAboveRight, cAboveLeft, cAboveRightWide, cAboveLeftWide, cRightAbove, cLeftAbove, cLeft, cRight, cAboveHigh];
      } else {
        candidates = [
          cAbove,
          cAboveRight,
          cAboveLeft,
          cAboveRightWide,
          cAboveLeftWide,
          cRightAbove,
          cLeftAbove,
          cRight,
          cLeft,
          cRightBelow,
          cLeftBelow,
          cBelow,
          cAboveHigh
        ];
      }

      // Add tightly safe-rect-clamped fallback candidates (strictly capped by <= 68px edge distance!)
      if (safeMaxX - safeMinX >= pillW + 4 && safeMaxY - safeMinY >= pillH + 4) {
        const clampedCx = clamp(spireTopX, safeMinX + pillW * 0.5 + 2, safeMaxX - pillW * 0.5 - 2);
        const clampedCyUp = clamp(
          aboveCy,
          safeMinY + pillH * 0.5 + 2,
          safeMaxY - pillH * 0.5 - 2
        );
        const clampedCyDn = clamp(
          sil.y2 + pillH * 0.5 + gapY,
          safeMinY + pillH * 0.5 + 2,
          safeMaxY - pillH * 0.5 - 2
        );
        if (Math.abs(clampedCx - spireTopX) <= pillW * 0.5 + 48) {
          candidates.push({ cx: clampedCx, cy: clampedCyUp }, { cx: clampedCx, cy: clampedCyDn });
        }
      }

      // Enforce strict <= 68px max nearest-edge distance to true projected (pt.x, pt.y),
      // prefer candidates whose center is NOT inside a foreign country (own country or coastal water first!),
      // and ensure the pill box never sits on top of an already-drawn capital tether!
      const MAX_PILL_EDGE_DIST_PX = 68;
      const hasPolyPicker = typeof this.globe?.pickPolygonAtScreen === 'function';
      const hasCountryPicker = typeof this.globe?.pickCountryAtScreen === 'function';
      const pillCrossesCapitalTether = (bx1, by1, bx2, by2) => {
        const padded = { x1: bx1 - 2, y1: by1 - 2, x2: bx2 + 2, y2: by2 + 2 };
        for (let i = 0; i < this._drawnCapitalBoxes.length; i++) {
          const cb = this._drawnCapitalBoxes[i];
          if (
            cb.hasTether &&
            Number.isFinite(cb.tetherStartX) &&
            Number.isFinite(cb.tetherEndX) &&
            segmentIntersectsBox(cb.tetherStartX, cb.tetherStartY, cb.tetherEndX, cb.tetherEndY, padded)
          ) {
            return true;
          }
        }
        return false;
      };

      let placedRect = null;
      let foreignFallback = null;
      for (const cand of candidates) {
        const x1 = cand.cx - pillW * 0.5;
        const y1 = cand.cy - pillH * 0.5;
        const x2 = cand.cx + pillW * 0.5;
        const y2 = cand.cy + pillH * 0.5;

        const nearX = clamp(pt.x, x1, x2);
        const nearY = clamp(pt.y, y1, y2);
        const edgeDist = Math.hypot(nearX - pt.x, nearY - pt.y);
        // For direct above-spire pills sitting tightly <= 20px above a tall 3D spire tip (e.g., Eiffel Tower),
        // measure tightness to the real spire tip; for ALL other placements enforce strict <= 68px from (pt.x, pt.y)!
        const spireGap = spireTopY - y2;
        const tightAboveSpire = Boolean(
          cand.isAboveSpire &&
            spireGap >= 4 &&
            spireGap <= 22 &&
            spireTopX >= x1 + 4 &&
            spireTopX <= x2 - 4
        );
        if (!tightAboveSpire && edgeDist > MAX_PILL_EDGE_DIST_PX) continue;
        // Even for tall non-Eiffel monuments, keep above-spire pills within 68px of base when a lateral spot fits,
        // allowing >68px ONLY when the 3D spire itself rises >59px above ground (e.g. selected Eiffel Tower at dist=14)!
        if (tightAboveSpire && edgeDist > Math.max(MAX_PILL_EDGE_DIST_PX, spireHeightPx + 14)) continue;

        if (!this._canReserveBox(boxes, x1, y1, x2, y2, effPillPad, 12)) continue;
        if (pillCrossesCapitalTether(x1, y1, x2, y2)) continue;

        let isForeign = false;
        if (this._detailIso2 && (hasPolyPicker || hasCountryPicker)) {
          const candIso = hasPolyPicker
            ? this.globe.pickPolygonAtScreen(cand.cx, cand.cy)
            : this.globe.pickCountryAtScreen(cand.cx, cand.cy);
          if (candIso && candIso !== this._detailIso2) {
            isForeign = true;
          }
        }

        if (!isForeign) {
          boxes.push({ x1, y1, x2, y2 });
          placedRect = { x1, y1, x2, y2, cx: cand.cx, cy: cand.cy, edgeDist };
          break;
        } else if (!foreignFallback && (isSel || edgeDist <= 42)) {
          foreignFallback = { x1, y1, x2, y2, cx: cand.cx, cy: cand.cy, edgeDist };
        }
      }
      if (!placedRect && foreignFallback) {
        boxes.push({
          x1: foreignFallback.x1,
          y1: foreignFallback.y1,
          x2: foreignFallback.x2,
          y2: foreignFallback.y2
        });
        placedRect = foreignFallback;
      }
      if (!placedRect) continue;

      drawnPinPts.push(pt);
      if (!isSel && !isHov) {
        nonSelectedDrawn += 1;
      }

      const { x1, y1, x2, y2, cx, cy, edgeDist } = placedRect;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Delicate glowing hairline tether drawn ALL THE WAY from the pill border directly to
      // the exact spire tip (spireTopX, spireTopY) for above pills, or exact visible plinth rim for lateral/below pills!
      let originX = spireTopX;
      let originY = spireTopY;
      let tetherX;
      let tetherY;
      if (y2 <= spireTopY + 1 && y2 <= sil.y1 + 2) {
        originX = spireTopX;
        originY = spireTopY;
        tetherX = clamp(originX, x1 + pillH * 0.5, x2 - pillH * 0.5);
        tetherY = y2;
      } else {
        const ox = sil.baseX;
        const oy = sil.baseY;
        const rx = Math.max(3, Number.isFinite(sil.plinthRx) ? sil.plinthRx : (sil.x2 - sil.x1) * 0.35);
        const ry = Math.max(2.5, Number.isFinite(sil.plinthRy) ? sil.plinthRy : (sil.y2 - sil.y1) * 0.25);
        tetherX = clamp(ox, x1, x2);
        tetherY = clamp(oy, y1, y2);
        const dx = tetherX - ox;
        const dy = tetherY - oy;
        const ellipNorm = Math.hypot(dx / rx, dy / ry);
        const tRim = ellipNorm > 1e-6 ? Math.min(1, 1 / ellipNorm) : 0;
        originX = ox + dx * tRim;
        originY = oy + dy * tRim;
      }
      ctx.strokeStyle = isSel ? 'rgba(253, 224, 71, 0.85)' : `rgba(${style.rgb}, 0.65)`;
      ctx.lineWidth = isSel ? 1.5 : 1.1;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(tetherX, tetherY);
      ctx.stroke();

      // Subtle outer glow for selected/hovered pill
      if (isSel || isHov) {
        ctx.shadowColor = isSel ? 'rgba(253, 224, 71, 0.55)' : `rgba(${style.rgb}, 0.48)`;
        ctx.shadowBlur = isSel ? 12 : 8;
      }

      // Refined dark glass pill body
      drawRoundedRectPath(ctx, x1, y1, pillW, pillH, pillH * 0.5);
      ctx.fillStyle = isSel
        ? 'rgba(24, 19, 10, 0.92)'
        : isHov
        ? 'rgba(13, 23, 42, 0.92)'
        : 'rgba(8, 15, 30, 0.84)';
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = isSel ? 1.75 : isHov ? 1.5 : 1.15;
      ctx.strokeStyle = isSel ? '#fde047' : style.border;
      ctx.stroke();

      // Crisp category icon + short landmark name
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isSel ? '#fef9c3' : '#f8fafc';
      ctx.fillText(labelText, cx, cy + 0.5);

      ctx.restore();

      this._drawnLandmarkBoxes.push({
        landmark: lm,
        x1,
        y1,
        x2,
        y2,
        cx,
        cy,
        ptX: pt.x,
        ptY: pt.y,
        spireTopX,
        spireTopY,
        tetherOriginX: originX,
        tetherOriginY: originY,
        tetherEndX: tetherX,
        tetherEndY: tetherY,
        edgeDist
      });
    }
  }

  _renderTravelArcPill(meta, { dist, camera, boxes }) {
    if (!meta || dist < 15.2) return;
    if (!Number.isFinite(meta.midLat) || !Number.isFinite(meta.midLon)) return;

    const pt = this.globe.projectLatLon(
      meta.midLat,
      meta.midLon,
      Number.isFinite(meta.midRadius) ? meta.midRadius : GLOBE_RADIUS
    );
    if (!pt.visible) return;

    const midUnit = latLonToVec3(meta.midLat, meta.midLon, 1);
    const hDot = computeHorizonDot(midUnit, camera);
    const zoomAlpha = smoothstep(15.2, 16.4, dist);
    const alpha = zoomAlpha * smoothstep(0.05, 0.26, hDot) * 0.94;
    if (alpha < 0.06) return;

    const kmText = Number.isFinite(Number(meta.distanceKm))
      ? Math.round(Number(meta.distanceKm)).toLocaleString('en-US')
      : '0';
    const fromTxt = truncateText(meta.fromName || meta.fromCountryName || '', 16);
    const toTxt = truncateText(meta.toName || meta.toCountryName || '', 16);
    const pillText = fromTxt && toTxt
      ? `✈ ${kmText} km · ${fromTxt} → ${toTxt}`
      : `✈ ${kmText} km`;

    const fontSize = 10.2;
    const font = `600 ${fontSize}px ${FONT_SANS}`;
    const textW = this._measureTracked(font, pillText, 0);
    const padX = 9;
    const pillW = Math.ceil(textW + padX * 2);
    const pillH = 21;

    const candidates = [
      { cx: pt.x, cy: pt.y - 10 },
      { cx: pt.x, cy: pt.y },
      { cx: pt.x, cy: pt.y + 14 },
      { cx: pt.x - pillW * 0.5 - 10, cy: pt.y - 4 },
      { cx: pt.x + pillW * 0.5 + 10, cy: pt.y - 4 }
    ];

    let placed = null;
    for (const cand of candidates) {
      const x1 = cand.cx - pillW * 0.5;
      const y1 = cand.cy - pillH * 0.5;
      const x2 = cand.cx + pillW * 0.5;
      const y2 = cand.cy + pillH * 0.5;
      if (this._tryReserveBox(boxes, x1, y1, x2, y2, 6, 14)) {
        placed = { x1, y1, x2, y2, cx: cand.cx, cy: cand.cy };
        break;
      }
    }
    if (!placed) return;

    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Subtle dark glass travel pill body
    drawRoundedRectPath(ctx, placed.x1, placed.y1, pillW, pillH, pillH * 0.5);
    ctx.fillStyle = 'rgba(7, 16, 34, 0.86)';
    ctx.fill();

    // Cyan-to-gold gradient border echoing the geodesic travel arc
    const grad = ctx.createLinearGradient(placed.x1, placed.y1, placed.x2, placed.y1);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.78)');
    grad.addColorStop(1, 'rgba(253, 224, 71, 0.82)');
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = grad;
    ctx.stroke();

    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fef9c3';
    ctx.fillText(pillText, placed.cx, placed.cy + 0.5);

    ctx.restore();
  }

  _renderAdmin1StateLabels({ dist, camera, boxes }) {
    const zoomAlpha = smoothstep(20.5, 17.5, dist) * 0.78;
    if (zoomAlpha < 0.05) return;

    const fontSize = dist < 14.5 ? 9.8 : dist < 16.8 ? 9.2 : 8.6;
    const font = `italic 500 ${fontSize}px ${FONT_SANS}`;
    const tracking = dist < 15.0 ? 1.25 : 0.95;
    const maxStates = dist < 14.5 ? 38 : dist < 17.0 ? 26 : 16;

    let drawn = 0;
    for (let i = 0; i < this._detailStates.length && drawn < maxStates; i++) {
      const st = this._detailStates[i];
      const pt = this.globe.projectLatLon(st.lat, st.lon);
      if (!pt.visible) continue;

      const hDot = computeHorizonDot(st.unit, camera);
      const alpha = zoomAlpha * smoothstep(0.08, 0.30, hDot);
      if (alpha < 0.07) continue;

      const display = truncateText(st.name, 20).toUpperCase();
      const w = this._measureTracked(font, display, tracking);
      const h = fontSize + 3;

      if (
        !this._tryReserveBox(
          boxes,
          pt.x - w * 0.5,
          pt.y - h * 0.5,
          pt.x + w * 0.5,
          pt.y + h * 0.5,
          5,
          14
        )
      ) {
        continue;
      }

      // Soft warm ivory (#e9dfd0) at up to 0.78 opacity with crisp subtle cartographic shadow
      this._drawTrackedText(
        display,
        pt.x,
        pt.y,
        font,
        tracking,
        `rgba(233, 223, 208, ${alpha.toFixed(3)})`,
        `rgba(5, 10, 22, ${(alpha * 0.94).toFixed(3)})`,
        2.6
      );
      drawn += 1;
    }
  }

  _renderDisputedTerritoryLabels({ dist, camera, boxes }) {
    if (!this._disputedLabels?.length) return;

    const hoveredDispId = this.globe?.hoveredDisputed?.id || null;

    for (const d of this._disputedLabels) {
      const isHovered = hoveredDispId === d.id;
      const zoomAlpha = isHovered ? 1.0 : smoothstep(28.5, 24.0, dist);
      if (zoomAlpha < 0.05) continue;

      const pt = this.globe.projectLatLon(d.lat, d.lon);
      if (!pt.visible) continue;

      const hDot = computeHorizonDot(d.unit, camera);
      const horizonAlpha = smoothstep(0.08, 0.30, hDot);
      const alpha = zoomAlpha * horizonAlpha * (isHovered ? 0.94 : 0.80);
      if (alpha < 0.06) continue;

      const fontSize = isHovered ? 11.4 : dist < 18.0 ? 10.8 : 10.2;
      const font = `italic 500 ${fontSize}px ${FONT_SERIF}`;
      const tracking = 0.35;
      const mainW = this._measureTracked(font, d.name, tracking);
      const mainH = fontSize + 3;

      const showSub = dist < 20.0 && Boolean(d.subtitle);
      const subFontSize = 8.4;
      const subFont = `italic 500 ${subFontSize}px ${FONT_SANS}`;
      const subTracking = 0.7;
      const subW = showSub ? this._measureTracked(subFont, d.subtitle, subTracking) : 0;
      const subGap = 2;
      const subH = showSub ? subFontSize + 2 : 0;

      const totalW = Math.max(mainW, subW);
      const totalH = showSub ? mainH + subGap + subH : mainH;

      const yOffsets = [0, -10, 10];
      let placedCenterY = null;
      for (const dy of yOffsets) {
        const cy = pt.y + dy;
        const y1 = cy - totalH * 0.5;
        if (
          this._tryReserveBox(
            boxes,
            pt.x - totalW * 0.5,
            y1,
            pt.x + totalW * 0.5,
            y1 + totalH,
            4,
            12
          )
        ) {
          placedCenterY = cy;
          break;
        }
      }
      if (placedCenterY === null) continue;

      const mainY = showSub
        ? placedCenterY - totalH * 0.5 + mainH * 0.5
        : placedCenterY;
      const mainFill = isHovered
        ? `rgba(241, 245, 249, ${alpha.toFixed(3)})`
        : `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
      const mainStroke = `rgba(5, 10, 22, ${(alpha * 0.95).toFixed(3)})`;

      this._drawTrackedText(d.name, pt.x, mainY, font, tracking, mainFill, mainStroke, 3.2);

      if (showSub) {
        const subAlpha = smoothstep(20.0, 18.0, dist) * alpha * 0.78;
        if (subAlpha >= 0.06) {
          const subY = mainY + mainH * 0.5 + subGap + subH * 0.5;
          this._drawTrackedText(
            d.subtitle,
            pt.x,
            subY,
            subFont,
            subTracking,
            `rgba(203, 213, 225, ${subAlpha.toFixed(3)})`,
            `rgba(5, 10, 22, ${(subAlpha * 0.94).toFixed(3)})`,
            2.4
          );
        }
      }
    }
  }

  _renderTimezoneOceanMarkers({ dist, camera, boxes }) {
    const slots = this._ensureTimezoneOceanSlots();
    if (!slots.length) return;

    const zoomAlpha = smoothstep(13.0, 17.0, dist);
    if (zoomAlpha < 0.05) return;

    const font = `600 9.5px ${FONT_SANS}`;
    const ctx = this.ctx;

    for (const slot of slots) {
      const pt = this.globe.projectLatLon(slot.lat, slot.lon);
      if (!pt.visible) continue;

      const hDot = computeHorizonDot(slot.unit, camera);
      const alpha = zoomAlpha * smoothstep(0.18, 0.48, hDot) * 0.74;
      if (alpha < 0.08) continue;

      const textW = this._measureTracked(font, slot.label, 0.5);
      const pillW = textW + 10;
      const pillH = 16;
      const x1 = pt.x - pillW * 0.5;
      const y1 = pt.y - pillH * 0.5;
      const x2 = pt.x + pillW * 0.5;
      const y2 = pt.y + pillH * 0.5;

      if (!this._tryReserveBox(boxes, x1, y1, x2, y2, 10, 18)) {
        continue;
      }

      const isPrime = slot.offset === 0;
      ctx.save();
      ctx.globalAlpha = alpha;
      drawRoundedRectPath(ctx, x1, y1, pillW, pillH, 8);
      ctx.fillStyle = isPrime ? 'rgba(34, 27, 10, 0.72)' : 'rgba(6, 15, 32, 0.62)';
      ctx.fill();
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = isPrime ? 'rgba(253, 224, 71, 0.65)' : 'rgba(186, 230, 253, 0.34)';
      ctx.stroke();
      ctx.restore();

      this._drawTrackedText(
        slot.label,
        pt.x,
        pt.y + 0.5,
        font,
        0.5,
        isPrime
          ? `rgba(254, 243, 199, ${alpha.toFixed(3)})`
          : `rgba(224, 242, 254, ${alpha.toFixed(3)})`,
        `rgba(4, 10, 22, ${(alpha * 0.9).toFixed(3)})`,
        2.0
      );
    }
  }

  _renderPhysicalFeatures({ dist, camera, boxes, globeBounds, lens, fogActive, detailActive }) {
    // Adaptive density cap & breathing room so physical geography fades gracefully when dense
    let maxToDraw;
    let pad;
    if (dist > 26.5) {
      maxToDraw = 12;
      pad = 10;
    } else if (dist > 22.5) {
      maxToDraw = 22;
      pad = 8;
    } else if (dist > 18.5) {
      maxToDraw = 34;
      pad = 6;
    } else {
      maxToDraw = 48;
      pad = 5;
    }
    if (detailActive && pad < 7) {
      pad = 7;
    }

    // Thematic Data Lens restraint: soften landforms in choropleth lenses so data colors stay primary
    let waterLensMul = 1.0;
    let landLensMul = 1.0;
    if (lens === 'biomes') {
      waterLensMul = 0.90;
      landLensMul = 0.78;
    } else if (lens === 'timezones') {
      waterLensMul = 0.72;
      landLensMul = 0.46;
    } else if (lens && lens !== 'satellite') {
      // political, languages, music, or any thematic choropleth lens
      waterLensMul = 0.84;
      landLensMul = 0.48;
    }

    if (fogActive) {
      waterLensMul *= 0.82;
      landLensMul *= 0.62;
    }
    if (detailActive) {
      landLensMul *= 0.86;
    }

    const hasGlobeDisc = Boolean(globeBounds && globeBounds.radiusPx > 0);
    const discCx = hasGlobeDisc ? globeBounds.cx : 0;
    const discCy = hasGlobeDisc ? globeBounds.cy : 0;
    const discR = hasGlobeDisc ? globeBounds.radiusPx : 0;
    const maxDiscR = discR * 0.935;
    const maxDiscRSq = maxDiscR * maxDiscR;

    const ctx = this.ctx;
    let drawn = 0;

    for (let i = 0; i < this._physicalFeatures.length && drawn < maxToDraw; i++) {
      const f = this._physicalFeatures[i];

      // 1. Cheap LOD zoom culling BEFORE any 3D projection
      if (dist > f.maxDist) continue;
      const farFade = 1 - smoothstep(f.maxDist - 2.6, f.maxDist, dist);
      if (farFade < 0.05) continue;

      // Gentle near-zoom softening for vast continental basins/deserts (keeps close views crisp)
      const nearFade =
        f.minDist > 12.65
          ? 0.42 + 0.58 * smoothstep(f.minDist, f.minDist + 1.4, dist)
          : 1.0;

      // 2. Cheap hemisphere & horizon dot-product check BEFORE projectLatLon
      const hDot = computeHorizonDot(f.unit, camera);
      if (hDot <= 0.24) continue;
      const edgeFade = smoothstep(0.24, 0.48, hDot);

      const lensMul = f.isWater ? waterLensMul : landLensMul;
      const baseAlpha = f.baseAlpha * farFade * nearFade * edgeFade * lensMul;
      if (baseAlpha < 0.06) continue;

      // 3. Project geographic anchor to 2D canvas coordinates
      const pt = this.globe.projectLatLon(f.lat, f.lon);
      if (!pt.visible) continue;

      // 4. Cached text width & exact rotated bounding-box half-extents
      const w = this._measureTracked(f.font, f.displayText, f.tracking) + (f.isRange ? 14 : 0);
      const h = f.fontSize + (f.isRange ? 9 : 3);
      const halfW = (w * f.cosA + h * f.sinA) * 0.5;
      const halfH = (w * f.sinA + h * f.cosA) * 0.5;
      const ux = f.cosR * (w * 0.5);
      const uy = f.sinR * (w * 0.5);
      const vx = -f.sinR * (h * 0.5);
      const vy = f.cosR * (h * 0.5);

      // 5. Try placement (subtle ±9px vertical fallback only for iconic features, strictly inside Earth disc & safeRect)
      const yOffsets = !f.isRange && f.priority >= 8 ? PHYS_Y_OFFSETS_MAJOR : PHYS_Y_OFFSETS_EXACT;
      let placedY = null;
      let finalAlpha = 0;

      for (let oi = 0; oi < yOffsets.length; oi++) {
        const candY = pt.y + yOffsets[oi];
        let candAlpha = baseAlpha;

        // Verify all 4 rotated corners lie strictly inside the projected Earth disc rim
        // so zero letters ever spill past Earth's horizon silhouette into space!
        if (hasGlobeDisc) {
          const dxC = pt.x - discCx;
          const dyC = candY - discCy;

          const c1x = dxC - ux - vx;
          const c1y = dyC - uy - vy;
          const d1 = c1x * c1x + c1y * c1y;
          if (d1 >= maxDiscRSq) continue;

          const c2x = dxC + ux - vx;
          const c2y = dyC + uy - vy;
          const d2 = c2x * c2x + c2y * c2y;
          if (d2 >= maxDiscRSq) continue;

          const c3x = dxC - ux + vx;
          const c3y = dyC - uy + vy;
          const d3 = c3x * c3x + c3y * c3y;
          if (d3 >= maxDiscRSq) continue;

          const c4x = dxC + ux + vx;
          const c4y = dyC + uy + vy;
          const d4 = c4x * c4x + c4y * c4y;
          if (d4 >= maxDiscRSq) continue;

          const maxCornerSq = Math.max(d1, d2, d3, d4);
          const cornerRatio = Math.sqrt(maxCornerSq) / discR;
          if (cornerRatio > 0.83) {
            candAlpha *= 1 - smoothstep(0.83, 0.935, cornerRatio);
            if (candAlpha < 0.06) continue;
          }
        }

        if (
          this._tryReserveBox(
            boxes,
            pt.x - halfW,
            candY - halfH,
            pt.x + halfW,
            candY + halfH,
            pad,
            14
          )
        ) {
          placedY = candY;
          finalAlpha = candAlpha;
          break;
        }
      }

      if (placedY === null) continue;

      if (f.isRange) {
        ctx.save();
        ctx.globalAlpha *= smoothstep(0, .6, finalAlpha);
        ctx.fillStyle = 'rgba(7,23,39,.9)';
        ctx.beginPath();
        ctx.roundRect(pt.x - halfW, placedY - halfH, w, h, 6);
        ctx.fill();
        this._drawTrackedText(f.displayText, pt.x, placedY, f.font, 0, '#fff4dc', null, 0);
        ctx.restore();
        drawn++;
        continue;
      }

      // 6. National Geographic Cartographic Ink Rendering
      const fillStyle = f.isWater
        ? `rgba(202, 234, 255, ${finalAlpha.toFixed(3)})`
        : `rgba(255, 241, 206, ${finalAlpha.toFixed(3)})`;
      const strokeStyle = f.isWater
        ? `rgba(2, 8, 22, ${Math.min(0.95, finalAlpha * 0.96).toFixed(3)})`
        : `rgba(10, 12, 18, ${(finalAlpha * 0.94).toFixed(3)})`;
      const waterShadow = f.isWater
        ? {
            color: `rgba(2, 8, 22, ${(0.88 * clamp(finalAlpha / 0.92, 0, 1)).toFixed(3)})`,
            blur: 3.5
          }
        : null;

      if (f.hasAngle) {
        ctx.save();
        ctx.translate(pt.x, placedY);
        ctx.rotate(f.angleRad);
        this._drawTrackedText(
          f.displayText,
          0,
          0,
          f.font,
          f.tracking,
          fillStyle,
          strokeStyle,
          f.strokeWidth,
          waterShadow
        );
        ctx.restore();
      } else {
        this._drawTrackedText(
          f.displayText,
          pt.x,
          placedY,
          f.font,
          f.tracking,
          fillStyle,
          strokeStyle,
          f.strokeWidth,
          waterShadow
        );
      }

      drawn += 1;
    }
  }

  /**
   * P1-A Selected-Country 3-Stage Guarantee:
   * - Tier 2a: Own-polygon free-space search (1.0x, 0.86x, 0.78x) clear of UI + ALL models + ALL labels.
   * - Tier 2b: Own-interior priority over OWN country's 3D landmark silhouettes (still strictly avoiding
   *   UI panels, foreign models, already-placed boxes, and capital diamond!) ranked by minimum overlap
   *   area with own `_landmarkModelBoxes`, zero foreign quarter overhang, and closeness to interior center.
   * - Tier 3: Pure open-water tethered callout (<= 65px) ONLY for tiny coastal/island territories where no
   *   own-polygon slot exists — HARD-REJECTING any foreign country polygon!
   * - Final anchor: Guaranteed own-centroid interior placement (0px foreign drift, 0 UI overlap) for any
   *   tiny landlocked microstate where open water does not apply.
   */
  _findSelectedCountryLabelSlot(c, pt, labelText, baseFontSize, baseFont, baseTextW, baseTextH, pad, boxes) {
    const sr = this._frameSafeRect || { left: 0, top: 0, right: this._width, bottom: this._height };
    const safeMinX = Math.max(10, sr.left);
    const safeMinY = Math.max(10, sr.top);
    const safeMaxX = Math.min(this._width - 10, sr.right);
    const safeMaxY = Math.min(this._height - 10, sr.bottom);
    if (safeMaxX - safeMinX < 28 || safeMaxY - safeMinY < 16) return null;

    const hasPolyPicker = typeof this.globe?.pickPolygonAtScreen === 'function';
    const hasCountryPicker = typeof this.globe?.pickCountryAtScreen === 'function';
    const geoRec = this.globe?.geoByIso?.get(c.iso2) || null;

    const compactFontSize = Math.round(baseFontSize * 0.86 * 10) / 10;
    const compactFont = `600 ${compactFontSize}px ${FONT_SANS}`;
    const compactTextW = this._measureTracked(compactFont, labelText, 0);
    const compactTextH = compactFontSize + 3;

    const tightFontSize = Math.round(baseFontSize * 0.78 * 10) / 10;
    const tightFont = `600 ${tightFontSize}px ${FONT_SANS}`;
    const tightTextW = this._measureTracked(tightFont, labelText, 0);
    const tightTextH = tightFontSize + 3;

    const fontVariants = [
      { fontSize: baseFontSize, font: baseFont, textW: baseTextW, textH: baseTextH },
      { fontSize: compactFontSize, font: compactFont, textW: compactTextW, textH: compactTextH },
      { fontSize: tightFontSize, font: tightFont, textW: tightTextW, textH: tightTextH }
    ];

    const projectPolygonScreenExtent = (polys) => {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let visibleCount = 0;
      let nearestVisiblePt = null;
      let nearestDistSq = Infinity;
      const centers = [];
      const refX = pt.visible ? pt.x : (safeMinX + safeMaxX) * 0.5;
      const refY = pt.visible ? pt.y : (safeMinY + safeMaxY) * 0.5;

      const includePoint = (sx, sy) => {
        if (sx < safeMinX - 48 || sx > safeMaxX + 48 || sy < safeMinY - 48 || sy > safeMaxY + 48) {
          return;
        }
        visibleCount += 1;
        if (sx < minX) minX = sx;
        if (sx > maxX) maxX = sx;
        if (sy < minY) minY = sy;
        if (sy > maxY) maxY = sy;
        if (sx >= safeMinX + 4 && sx <= safeMaxX - 4 && sy >= safeMinY + 4 && sy <= safeMaxY - 4) {
          const dSq = (sx - refX) * (sx - refX) + (sy - refY) * (sy - refY);
          if (dSq < nearestDistSq) {
            nearestDistSq = dSq;
            nearestVisiblePt = { x: sx, y: sy };
          }
        }
      };

      if (Array.isArray(polys) && polys.length > 0) {
        let totalPts = 0;
        for (let p = 0; p < polys.length; p++) {
          totalPts += polys[p]?.rings?.[0]?.pts?.length || 0;
        }
        const stride = Math.max(1, Math.floor(totalPts / 56));
        for (let p = 0; p < polys.length; p++) {
          const poly = polys[p];
          if (Number.isFinite(poly?.centerLat) && Number.isFinite(poly?.centerLon)) {
            const cp = this.globe.projectLatLon(poly.centerLat, poly.centerLon);
            if (cp.visible) {
              includePoint(cp.x, cp.y);
              centers.push({ x: cp.x, y: cp.y });
            }
          }
          const ringPts = poly?.rings?.[0]?.pts;
          if (!Array.isArray(ringPts) || ringPts.length === 0) continue;
          for (let i = 0; i < ringPts.length; i += stride) {
            const rp = ringPts[i];
            if (!rp) continue;
            const sp = this.globe.projectLatLon(rp[1], rp[0]);
            if (sp.visible) includePoint(sp.x, sp.y);
          }
        }
      }

      if (pt.visible) {
        includePoint(pt.x, pt.y);
      }

      if (visibleCount === 0) {
        return null;
      }

      return {
        minX: clamp(minX, safeMinX, safeMaxX),
        maxX: clamp(maxX, safeMinX, safeMaxX),
        minY: clamp(minY, safeMinY, safeMaxY),
        maxY: clamp(maxY, safeMinY, safeMaxY),
        nearestVisiblePt,
        centers
      };
    };

    const primaryPolys = geoRec?.primaryPoly ? [geoRec.primaryPoly] : [];
    const allPolys = Array.isArray(geoRec?.polygons) ? geoRec.polygons : [];
    const primaryExt = projectPolygonScreenExtent(primaryPolys);
    const fullExt = allPolys.length > 1 ? projectPolygonScreenExtent(allPolys) : null;

    const ptInsideSafe =
      pt.visible &&
      pt.x >= safeMinX + 4 &&
      pt.x <= safeMaxX - 4 &&
      pt.y >= safeMinY + 4 &&
      pt.y <= safeMaxY - 4;
    let anchorX = ptInsideSafe
      ? pt.x
      : primaryExt?.nearestVisiblePt?.x ??
        fullExt?.nearestVisiblePt?.x ??
        (pt.visible ? clamp(pt.x, safeMinX + 8, safeMaxX - 8) : (safeMinX + safeMaxX) * 0.5);
    let anchorY = ptInsideSafe
      ? pt.y
      : primaryExt?.nearestVisiblePt?.y ??
        fullExt?.nearestVisiblePt?.y ??
        (pt.visible ? clamp(pt.y, safeMinY + 8, safeMaxY - 8) : (safeMinY + safeMaxY) * 0.5);

    const collectOwnPolygonPoints = (ext, includeSpiral) => {
      if (!ext) return [];
      const spanX = ext.maxX - ext.minX;
      const spanY = ext.maxY - ext.minY;
      const cols = spanX > 60 ? 11 : 9;
      const rows = spanY > 60 ? 11 : 9;

      const rawPts = [];
      const seenCell = new Set();
      const pushSample = (sx, sy) => {
        if (sx < safeMinX + 6 || sx > safeMaxX - 6 || sy < safeMinY + 6 || sy > safeMaxY - 6) return;
        const key = `${Math.round(sx / 2.5)},${Math.round(sy / 2.5)}`;
        if (seenCell.has(key)) return;
        seenCell.add(key);
        rawPts.push({ x: sx, y: sy });
      };

      // Always seed the interior visual center & polygon centers first!
      pushSample(anchorX, anchorY);
      if (ptInsideSafe) pushSample(pt.x, pt.y);
      if (Array.isArray(ext.centers)) {
        for (let ci = 0; ci < ext.centers.length; ci++) {
          pushSample(ext.centers[ci].x, ext.centers[ci].y);
        }
      }

      const padX = Math.min(spanX * 0.05, 8);
      const padY = Math.min(spanY * 0.05, 8);
      const x0 = ext.minX + padX;
      const x1 = ext.maxX - padX;
      const y0 = ext.minY + padY;
      const y1 = ext.maxY - padY;

      for (let r = 0; r < rows; r++) {
        const ty = rows > 1 ? r / (rows - 1) : 0.5;
        const sy = y1 > y0 ? y0 + (y1 - y0) * ty : (ext.minY + ext.maxY) * 0.5;
        for (let col = 0; col < cols; col++) {
          const tx = cols > 1 ? col / (cols - 1) : 0.5;
          const sx = x1 > x0 ? x0 + (x1 - x0) * tx : (ext.minX + ext.maxX) * 0.5;
          pushSample(sx, sy);
        }
      }

      if (includeSpiral) {
        const spiralRadii = [8, 14, 22, 32, 44, 58, 74, 92];
        for (let ri = 0; ri < spiralRadii.length; ri++) {
          const rr = spiralRadii[ri];
          const dr = rr * Math.SQRT1_2;
          pushSample(anchorX, anchorY - rr);
          pushSample(anchorX, anchorY + rr);
          pushSample(anchorX - rr, anchorY);
          pushSample(anchorX + rr, anchorY);
          pushSample(anchorX - dr, anchorY - dr);
          pushSample(anchorX + dr, anchorY - dr);
          pushSample(anchorX - dr, anchorY + dr);
          pushSample(anchorX + dr, anchorY + dr);
        }
      }

      // Pre-classify each sample point ONCE (strict own-polygon preferred, coastal own-country secondary)
      const ownPts = [];
      for (let i = 0; i < rawPts.length; i++) {
        const p = rawPts[i];
        const strictIso = hasPolyPicker ? this.globe.pickPolygonAtScreen(p.x, p.y) : undefined;
        if (strictIso && strictIso !== c.iso2) continue;
        let isStrictOwn = strictIso === c.iso2;
        if (!isStrictOwn) {
          const pickedIso = hasCountryPicker ? this.globe.pickCountryAtScreen(p.x, p.y) : strictIso;
          if (pickedIso !== c.iso2) continue;
          if (strictIso === undefined) isStrictOwn = true;
        }
        ownPts.push({
          x: p.x,
          y: p.y,
          isStrictOwn,
          distToCenter: Math.hypot(p.x - anchorX, p.y - anchorY)
        });
      }

      // Closest to country visual center / pole of inaccessibility first, preferring strict own land
      ownPts.sort((a, b) => {
        if (a.isStrictOwn !== b.isStrictOwn) return a.isStrictOwn ? -1 : 1;
        return a.distToCenter - b.distToCenter;
      });
      return ownPts;
    };

    const primaryOwnPts = collectOwnPolygonPoints(primaryExt, true);
    const fullOwnPts = fullExt ? collectOwnPolygonPoints(fullExt, false) : [];

    // Ensure anchorX/anchorY itself lies strictly inside c.iso2 whenever visible own-polygon points exist
    if (hasPolyPicker) {
      const anchorStrict = this.globe.pickPolygonAtScreen(anchorX, anchorY);
      if (anchorStrict !== c.iso2) {
        const bestOwn =
          primaryOwnPts.find((p) => p.isStrictOwn) || fullOwnPts.find((p) => p.isStrictOwn) || null;
        if (bestOwn) {
          anchorX = bestOwn.x;
          anchorY = bestOwn.y;
          for (let i = 0; i < primaryOwnPts.length; i++) {
            primaryOwnPts[i].distToCenter = Math.hypot(
              primaryOwnPts[i].x - anchorX,
              primaryOwnPts[i].y - anchorY
            );
          }
          for (let i = 0; i < fullOwnPts.length; i++) {
            fullOwnPts[i].distToCenter = Math.hypot(
              fullOwnPts[i].x - anchorX,
              fullOwnPts[i].y - anchorY
            );
          }
        }
      }
    }

    // -------------------------------------------------------------------------
    // TIER 2a: Own-Polygon Free-Space Search (clear of UI + ALL landmark models + ALL labels!)
    // Searches strictly inside the selected country's own polygon (1.0x, 0.86x, 0.78x):
    //   - Center strictly inside iso2 AND zero foreign quarter points!
    // -------------------------------------------------------------------------
    const searchTier2a = (ownPts) => {
      if (!ownPts || ownPts.length === 0) return null;
      const passes = [
        { variant: fontVariants[0], requireOwnQuarters: true, stepPad: Math.min(pad, 4) },
        { variant: fontVariants[0], requireOwnQuarters: false, stepPad: 3 },
        { variant: fontVariants[1], requireOwnQuarters: true, stepPad: 3 },
        { variant: fontVariants[1], requireOwnQuarters: false, stepPad: 2 },
        { variant: fontVariants[2], requireOwnQuarters: true, stepPad: 2 },
        { variant: fontVariants[2], requireOwnQuarters: false, stepPad: 2 }
      ];

      const pickFn = hasPolyPicker
        ? (qx, qy) => this.globe.pickPolygonAtScreen(qx, qy)
        : hasCountryPicker
        ? (qx, qy) => this.globe.pickCountryAtScreen(qx, qy)
        : null;

      for (let pi = 0; pi < passes.length; pi++) {
        const { variant, requireOwnQuarters, stepPad } = passes[pi];
        const halfW = variant.textW * 0.5;
        const halfH = variant.textH * 0.5;
        const qOff = variant.textW * 0.28;
        const eOff = variant.textW * 0.44;

        for (let i = 0; i < ownPts.length; i++) {
          const p = ownPts[i];
          if (!p.isStrictOwn) continue;

          const bx1 = p.x - halfW;
          const by1 = p.y - halfH;
          const bx2 = p.x + halfW;
          const by2 = p.y + halfH;
          if (!this._canReserveBox(boxes, bx1, by1, bx2, by2, stepPad, 10)) continue;

          if (pickFn) {
            const qL = pickFn(p.x - qOff, p.y);
            const qR = pickFn(p.x + qOff, p.y);
            if (requireOwnQuarters) {
              if (qL !== c.iso2 || qR !== c.iso2) continue;
            } else {
              // Sea overhang (null) is OK; landing on ANY foreign country is NEVER OK!
              if ((qL && qL !== c.iso2) || (qR && qR !== c.iso2)) continue;
              const eL = pickFn(p.x - eOff, p.y);
              const eR = pickFn(p.x + eOff, p.y);
              if ((eL && eL !== c.iso2) || (eR && eR !== c.iso2)) continue;
            }
          }

          boxes.push({ x1: bx1, y1: by1, x2: bx2, y2: by2 });
          return {
            tier: 2,
            x: p.x,
            y: p.y,
            fontSize: variant.fontSize,
            font: variant.font,
            textW: variant.textW,
            textH: variant.textH,
            hasTether: false
          };
        }
      }
      return null;
    };

    const tier2aPrimary = searchTier2a(primaryOwnPts);
    if (tier2aPrimary) return tier2aPrimary;

    if (fullOwnPts.length > 0) {
      const tier2aFull = searchTier2a(fullOwnPts);
      if (tier2aFull) return tier2aFull;
    }

    // -------------------------------------------------------------------------
    // TIER 2b (NEW — Own-Interior Priority Over Own Models!):
    // When a compact/landlocked country's OWN 3D monuments blanket its interior
    // (CH, CZ, SK, MK, AT, PS, IL, LB, BE, NL, SI, LU, etc.), search strictly inside
    // its own polygon while ignoring ONLY its own country's `_landmarkModelBoxes`
    // (still strictly avoiding UI panels, foreign models, already-placed boxes, and
    // capital diamond!). Ranked by:
    //   1. Minimum overlap area with own `_landmarkModelBoxes` (lands in cleanest gap!)
    //   2. Zero foreign quarter overhang
    //   3. Closeness to country interior visual center
    // Guarantees centered inside own polygon, hasTether: false, 0px foreign drift!
    // -------------------------------------------------------------------------
    const isOwnModelBox = (b) =>
      Boolean(
        b &&
          b.isLandmarkSil &&
          ((!b.isAmbient && (!b.iso2 || b.iso2 === c.iso2)) || b.iso2 === c.iso2)
      );

    const ownModelSils = [];
    for (let mi = 0; mi < this._landmarkModelBoxes.length; mi++) {
      const s = this._landmarkModelBoxes[mi];
      if ((!s.isAmbient && (!s.iso2 || s.iso2 === c.iso2)) || s.iso2 === c.iso2) {
        ownModelSils.push(s);
      }
    }

    let capDiamondBox = null;
    if (c.capital && !this._isRedundantCapitalLabel(c, 'selected')) {
      const capPt = this.globe.projectLatLon(c.capitalLat, c.capitalLon);
      if (capPt.visible) {
        capDiamondBox = {
          x1: capPt.x - 8,
          y1: capPt.y - 8,
          x2: capPt.x + 8,
          y2: capPt.y + 8
        };
      }
    }

    const canReserveIgnoringOwnModels = (bx1, by1, bx2, by2, stepPad, margin = 10) => {
      const minX = Math.max(margin, sr.left);
      const minY = Math.max(margin, sr.top);
      const maxX = Math.min(this._width - margin, sr.right);
      const maxY = Math.min(this._height - margin, sr.bottom);
      if (bx1 < minX || by1 < minY || bx2 > maxX || by2 > maxY) return false;

      const px1 = bx1 - stepPad;
      const py1 = by1 - stepPad;
      const px2 = bx2 + stepPad;
      const py2 = by2 + stepPad;

      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        if (isOwnModelBox(b)) continue;
        if (px1 < b.x2 && px2 > b.x1 && py1 < b.y2 && py2 > b.y1) {
          return false;
        }
      }
      return true;
    };

    const searchTier2b = (ownPts) => {
      if (!ownPts || ownPts.length === 0) return null;
      const strictOnly = ownPts.filter((p) => p.isStrictOwn);
      const candPts = strictOnly.length > 0 ? strictOnly : ownPts;
      const pickFn = hasPolyPicker
        ? (qx, qy) => this.globe.pickPolygonAtScreen(qx, qy)
        : hasCountryPicker
        ? (qx, qy) => this.globe.pickCountryAtScreen(qx, qy)
        : null;

      let best = null;
      for (let vi = 0; vi < fontVariants.length; vi++) {
        const variant = fontVariants[vi];
        const halfW = variant.textW * 0.5;
        const halfH = variant.textH * 0.5;
        const qOff = variant.textW * 0.28;
        const eOff = variant.textW * 0.44;
        const stepPad = vi === 0 ? 3 : 2;

        for (let i = 0; i < candPts.length; i++) {
          const p = candPts[i];
          const bx1 = p.x - halfW;
          const by1 = p.y - halfH;
          const bx2 = p.x + halfW;
          const by2 = p.y + halfH;
          if (!canReserveIgnoringOwnModels(bx1, by1, bx2, by2, stepPad, 10)) continue;

          // Compute weighted overlap area with own 3D landmark silhouettes (plinths weighted 2.5x heavier)
          let silOverlapArea = 0;
          let plinthOverlapArea = 0;
          for (let mi = 0; mi < ownModelSils.length; mi++) {
            const m = ownModelSils[mi];
            const ox = Math.max(0, Math.min(bx2, m.x2) - Math.max(bx1, m.x1));
            const oy = Math.max(0, Math.min(by2, m.y2) - Math.max(by1, m.y1));
            if (ox > 0 && oy > 0) silOverlapArea += ox * oy;
            if (Number.isFinite(m.plinthX1)) {
              const px = Math.max(0, Math.min(bx2, m.plinthX2) - Math.max(bx1, m.plinthX1));
              const py = Math.max(0, Math.min(by2, m.plinthY2) - Math.max(by1, m.plinthY1));
              if (px > 0 && py > 0) plinthOverlapArea += px * py;
            }
          }
          const weightedOverlap = silOverlapArea + plinthOverlapArea * 2.5;
          const overlapZero = weightedOverlap <= 0.5 ? 0 : 1;
          const overlapBucket = overlapZero === 0 ? 0 : Math.max(1, Math.round(weightedOverlap / 32));

          let foreignQuarters = 0;
          let foreignEdges = 0;
          if (pickFn) {
            const qL = pickFn(p.x - qOff, p.y);
            const qR = pickFn(p.x + qOff, p.y);
            if (qL && qL !== c.iso2) foreignQuarters += 1;
            if (qR && qR !== c.iso2) foreignQuarters += 1;
            const eL = pickFn(p.x - eOff, p.y);
            const eR = pickFn(p.x + eOff, p.y);
            if (eL && eL !== c.iso2) foreignEdges += 1;
            if (eR && eR !== c.iso2) foreignEdges += 1;
          }

          const capDiamondPen =
            capDiamondBox && boxesOverlap(bx1, by1, bx2, by2, capDiamondBox) ? 1 : 0;

          const cand = {
            x: p.x,
            y: p.y,
            bx1,
            by1,
            bx2,
            by2,
            variant,
            vi,
            isStrictPen: p.isStrictOwn ? 0 : 1,
            capDiamondPen,
            overlapZero,
            overlapBucket,
            weightedOverlap,
            foreignQuarters,
            foreignEdges,
            distToCenter: p.distToCenter
          };

          let better = !best;
          if (!better) {
            if (cand.capDiamondPen !== best.capDiamondPen) {
              better = cand.capDiamondPen < best.capDiamondPen;
            } else if (cand.isStrictPen !== best.isStrictPen) {
              better = cand.isStrictPen < best.isStrictPen;
            } else if (cand.overlapZero !== best.overlapZero) {
              better = cand.overlapZero < best.overlapZero;
            } else if (cand.overlapBucket !== best.overlapBucket) {
              better = cand.overlapBucket < best.overlapBucket;
            } else if (cand.foreignQuarters !== best.foreignQuarters) {
              better = cand.foreignQuarters < best.foreignQuarters;
            } else if (cand.foreignEdges !== best.foreignEdges) {
              better = cand.foreignEdges < best.foreignEdges;
            } else if (cand.vi !== best.vi) {
              better = cand.vi < best.vi;
            } else if (Math.abs(cand.weightedOverlap - best.weightedOverlap) > 12) {
              better = cand.weightedOverlap < best.weightedOverlap;
            } else {
              better = cand.distToCenter < best.distToCenter;
            }
          }
          if (better) {
            best = cand;
          }
        }
      }

      if (!best) return null;
      boxes.push({ x1: best.bx1, y1: best.by1, x2: best.bx2, y2: best.by2 });
      return {
        tier: 2,
        x: best.x,
        y: best.y,
        fontSize: best.variant.fontSize,
        font: best.variant.font,
        textW: best.variant.textW,
        textH: best.variant.textH,
        hasTether: false
      };
    };

    const tier2bPrimary = searchTier2b(primaryOwnPts);
    if (tier2bPrimary) return tier2bPrimary;

    if (fullOwnPts.length > 0) {
      const tier2bFull = searchTier2b(fullOwnPts);
      if (tier2bFull) return tier2bFull;
    }

    // -------------------------------------------------------------------------
    // TIER 3: Open-Water-Only Tethered Callout (<= 65px) — HARD-REJECTS Foreign Land!
    // Used ONLY for tiny coastal/island territories (MC, MT, SG, CY, MV, etc.) when no
    // interior own-polygon slot could be placed. NEVER allows landing in a foreign country
    // (`terrainRank === 3` is STRICTLY FORBIDDEN!) and caps tether tightly at <= 65px!
    // -------------------------------------------------------------------------
    const DEG = Math.PI / 180;
    const anchorBlockingModels = [];
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      if (pointInsideBox(anchorX, anchorY, this._landmarkModelBoxes[i])) {
        anchorBlockingModels.push(this._landmarkModelBoxes[i]);
      }
    }

    const searchTetheredRing = (radiiList, maxCapPx, stepPad) => {
      for (let vi = 0; vi < fontVariants.length; vi++) {
        const variant = fontVariants[vi];
        const halfW = variant.textW * 0.5;
        const halfH = variant.textH * 0.5;
        const qOff = variant.textW * 0.28;
        const candidates = [];

        // Tight edge-hugging spots right outside any blocking silhouette covering anchor
        for (let bi = 0; bi < anchorBlockingModels.length; bi++) {
          const bm = anchorBlockingModels[bi];
          const g = stepPad + 5;
          candidates.push(
            { cx: anchorX, cy: bm.y1 - halfH - g },
            { cx: anchorX, cy: bm.y2 + halfH + g },
            { cx: bm.x1 - halfW - g, cy: anchorY },
            { cx: bm.x2 + halfW + g, cy: anchorY },
            { cx: bm.x1 - halfW - g, cy: bm.y1 - halfH - 2 },
            { cx: bm.x2 + halfW + g, cy: bm.y1 - halfH - 2 },
            { cx: bm.x1 - halfW - g, cy: bm.y2 + halfH + 2 },
            { cx: bm.x2 + halfW + g, cy: bm.y2 + halfH + 2 }
          );
        }

        // 16-angle radial search outward around (anchorX, anchorY)
        for (let ri = 0; ri < radiiList.length; ri++) {
          const rad = radiiList[ri];
          for (let ai = 0; ai < 16; ai++) {
            const ang = ai * 22.5 * DEG;
            candidates.push({
              cx: anchorX + Math.cos(ang) * rad,
              cy: anchorY + Math.sin(ang) * rad
            });
          }
        }

        const valid = [];
        for (let i = 0; i < candidates.length; i++) {
          const cand = candidates[i];
          const bx1 = cand.cx - halfW;
          const by1 = cand.cy - halfH;
          const bx2 = cand.cx + halfW;
          const by2 = cand.cy + halfH;

          const nearX = clamp(anchorX, bx1, bx2);
          const nearY = clamp(anchorY, by1, by2);
          const edgeDist = Math.hypot(nearX - anchorX, nearY - anchorY);
          const centerDist = Math.hypot(cand.cx - anchorX, cand.cy - anchorY);
          if (edgeDist > maxCapPx) continue;
          if (!this._canReserveBox(boxes, bx1, by1, bx2, by2, stepPad, 10)) continue;

          // HARD-REJECT any candidate landing in ANY foreign country polygon or coastal snap!
          // ONLY pure open water (`strictIso === null && (!pickedIso || pickedIso === c.iso2)`)
          // or own territory (`strictIso === c.iso2`) is permitted!
          let terrainRank = 1;
          if (hasPolyPicker || hasCountryPicker) {
            const strictIso = hasPolyPicker ? this.globe.pickPolygonAtScreen(cand.cx, cand.cy) : null;
            if (strictIso && strictIso !== c.iso2) continue;
            const pickedIso =
              strictIso === c.iso2
                ? c.iso2
                : hasCountryPicker
                ? this.globe.pickCountryAtScreen(cand.cx, cand.cy)
                : strictIso;
            if (pickedIso && pickedIso !== c.iso2) continue;

            const qL = hasPolyPicker
              ? this.globe.pickPolygonAtScreen(cand.cx - qOff, cand.cy)
              : hasCountryPicker
              ? this.globe.pickCountryAtScreen(cand.cx - qOff, cand.cy)
              : null;
            const qR = hasPolyPicker
              ? this.globe.pickPolygonAtScreen(cand.cx + qOff, cand.cy)
              : hasCountryPicker
              ? this.globe.pickCountryAtScreen(cand.cx + qOff, cand.cy)
              : null;
            if ((qL && qL !== c.iso2) || (qR && qR !== c.iso2)) continue;

            if (strictIso === null && pickedIso === null && qL === null && qR === null) {
              terrainRank = 0; // Pure open ocean — ideal coastal/island callout space!
            } else if (strictIso === null && (!pickedIso || pickedIso === c.iso2)) {
              terrainRank = 1; // Adjacent own coastal water
            } else if (strictIso === c.iso2) {
              terrainRank = 2; // Own land
            } else {
              continue; // STRICTLY FORBIDDEN!
            }
          }

          // Compute hairline tether from centroid anchor to nearest label edge (shortened 3px clear of glyphs)
          const dx = nearX - anchorX;
          const dy = nearY - anchorY;
          const dLen = Math.hypot(dx, dy) || 1;
          const ex = dLen > 4 ? nearX - (dx / dLen) * 3.0 : nearX;
          const ey = dLen > 4 ? nearY - (dy / dLen) * 3.0 : nearY;
          if (Math.hypot(ex - anchorX, ey - anchorY) > maxCapPx) continue;

          const tetherClearUi = !this._segmentIntersectsAnyBox(
            anchorX,
            anchorY,
            ex,
            ey,
            this._uiPanelBoxes,
            null,
            0
          );
          let tetherClearOtherModels = true;
          for (let mi = 0; mi < this._landmarkModelBoxes.length; mi++) {
            const mb = this._landmarkModelBoxes[mi];
            if (anchorBlockingModels.includes(mb)) continue;
            if (segmentIntersectsBox(anchorX, anchorY, ex, ey, mb)) {
              tetherClearOtherModels = false;
              break;
            }
          }

          valid.push({
            cx: cand.cx,
            cy: cand.cy,
            bx1,
            by1,
            bx2,
            by2,
            ex,
            ey,
            centerWithinCap: centerDist <= maxCapPx ? 0 : 1,
            tetherUiPen: tetherClearUi ? 0 : 1,
            tetherModelPen: tetherClearOtherModels ? 0 : 1,
            terrainRank,
            edgeDist,
            centerDist
          });
        }

        if (valid.length > 0) {
          valid.sort(
            (a, b) =>
              a.centerWithinCap - b.centerWithinCap ||
              a.tetherUiPen - b.tetherUiPen ||
              a.terrainRank - b.terrainRank ||
              a.tetherModelPen - b.tetherModelPen ||
              a.edgeDist - b.edgeDist ||
              a.centerDist - b.centerDist
          );
          const best = valid[0];
          boxes.push({ x1: best.bx1, y1: best.by1, x2: best.bx2, y2: best.by2 });
          return {
            tier: 3,
            x: best.cx,
            y: best.cy,
            fontSize: variant.fontSize,
            font: variant.font,
            textW: variant.textW,
            textH: variant.textH,
            hasTether: true,
            anchorX,
            anchorY,
            edgeX: best.ex,
            edgeY: best.ey
          };
        }
      }
      return null;
    };

    // Pure open-water tethered callout strictly capped <= 65px (NEVER over foreign land!)
    const tier3 = searchTetheredRing([20, 28, 36, 44, 52, 60], 65, 3);
    if (tier3) return tier3;

    // -------------------------------------------------------------------------
    // FINAL GUARANTEED OWN-CENTROID ANCHOR:
    // For any tiny landlocked country/microstate where neither Tier 1/2a/2b nor open water
    // applies, anchor directly at the country's own interior centroid (anchorX, anchorY)
    // strictly clear of UI panels — 0 lost labels, 0px foreign drift!
    // -------------------------------------------------------------------------
    const finalOrder = [fontVariants[1], fontVariants[2], fontVariants[0]];
    for (let vi = 0; vi < finalOrder.length; vi++) {
      const variant = finalOrder[vi];
      const halfW = variant.textW * 0.5;
      const halfH = variant.textH * 0.5;
      const cx = clamp(anchorX, safeMinX + halfW + 2, safeMaxX - halfW - 2);
      const cy = clamp(anchorY, safeMinY + halfH + 2, safeMaxY - halfH - 2);
      const bx1 = cx - halfW;
      const by1 = cy - halfH;
      const bx2 = cx + halfW;
      const by2 = cy + halfH;
      let hitsUi = false;
      for (let ui = 0; ui < this._uiPanelBoxes.length; ui++) {
        if (boxesOverlap(bx1, by1, bx2, by2, this._uiPanelBoxes[ui])) {
          hitsUi = true;
          break;
        }
      }
      if (hitsUi && vi < finalOrder.length - 1) continue;
      boxes.push({ x1: bx1, y1: by1, x2: bx2, y2: by2 });
      return {
        tier: 2,
        x: cx,
        y: cy,
        fontSize: variant.fontSize,
        font: variant.font,
        textW: variant.textW,
        textH: variant.textH,
        hasTether: false
      };
    }

    return null;
  }

  _renderCountryLabel(c, { priority, dist, camera, boxes, showCapital, dimmed }) {
    const isSelected = priority === 'selected';
    const pt = this.globe.projectLatLon(c.lat, c.lon);
    if (!pt.visible && !isSelected) return false;

    const hDot = computeHorizonDot(c.unit, camera);
    let horizonAlpha = isSelected
      ? smoothstep(0.04, 0.20, hDot)
      : smoothstep(0.08, 0.30, hDot);
    if (horizonAlpha < 0.05) {
      if (!isSelected) return false;
      // Allow selected country to still locate its visible polygon region (e.g. zoomed onto a distant state/island)
      horizonAlpha = 0.92;
    }

    const isLarge = c.area > 1500000;
    let fontSize;
    let font;
    let fillColor;
    let strokeColor;
    let strokeWidth;
    let pad;

    if (isSelected) {
      fontSize = 13.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(254, 243, 199, ${horizonAlpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(horizonAlpha * 0.96).toFixed(3)})`;
      strokeWidth = 4.2;
      pad = 6;
    } else if (priority === 'hovered') {
      fontSize = 12.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(224, 242, 254, ${horizonAlpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(horizonAlpha * 0.94).toFixed(3)})`;
      strokeWidth = 3.8;
      pad = 5;
    } else {
      fontSize = isLarge && dist > 20 ? 11.8 : 10.8;
      font = `500 ${fontSize}px ${FONT_SANS}`;
      const baseAlpha = dimmed ? 0.36 : isLarge ? 0.92 : 0.84;
      const a = baseAlpha * horizonAlpha;
      fillColor = `rgba(241, 245, 249, ${a.toFixed(3)})`;
      strokeColor = `rgba(5, 10, 22, ${(a * 0.95).toFixed(3)})`;
      strokeWidth = 3.2;
      pad = dist > 23 ? 8 : 5;
    }

    const labelText = c.name;
    let textW = this._measureTracked(font, labelText, 0);
    let textH = fontSize + 3;

    // For enclave callout microstates (VA, SM, MC, LI, AD), anchor text cleanly beside the
    // resolved callout jewel disc (in the same open direction) instead of stacking over the host capital!
    const callPos =
      c.isMicrostate
        ? this._resolvedEnclavePos.get(c.iso2) ||
          (typeof this.globe?.getMicrostateCalloutScreenPos === 'function'
            ? this.globe.getMicrostateCalloutScreenPos(c)
            : null)
        : null;
    const useEnclaveCalloutAnchor = Boolean(callPos && callPos.isCallout && callPos.visible && !isSelected);

    let drawX = pt.x;
    let drawY = pt.y;
    let usedOffset = false;
    let selectedTier = 1;
    let tier3Tether = null;

    const isRedundantCap = this._isRedundantCapitalLabel(c, priority);
    let tier1Placed = false;

    if (useEnclaveCalloutAnchor) {
      const sideSign = callPos.ox < -4 ? -1 : callPos.ox > 4 ? 1 : 0;
      const vSign = callPos.oy < -4 ? -1 : callPos.oy > 4 ? 1 : 0;
      const ownPearlBox = callPos.pearlBox || null;
      const isVA = c.iso2 === 'VA';
      const pearlGap = isVA ? 10 : 12;
      const sideShift = sideSign !== 0 ? sideSign : -1;
      const vShift = vSign !== 0 ? vSign : -1;
      const enclaveOffsets = isVA
        ? [
            { cx: callPos.x, cy: callPos.y + vShift * (textH * 0.5 + pearlGap) },
            { cx: callPos.x + sideShift * Math.min(textW * 0.24, 14), cy: callPos.y + vShift * (textH * 0.5 + pearlGap) },
            { cx: callPos.x, cy: callPos.y + vShift * (textH * 0.5 + pearlGap + 3) },
            { cx: callPos.x + sideShift * Math.min(textW * 0.24, 14), cy: callPos.y + vShift * (textH * 0.5 + pearlGap + 3) },
            { cx: callPos.x, cy: callPos.y - vShift * (textH * 0.5 + pearlGap) },
            { cx: callPos.x + sideShift * Math.min(textW * 0.24, 14), cy: callPos.y - vShift * (textH * 0.5 + pearlGap) },
            { cx: callPos.x + sideShift * Math.min(textW * 0.38, 22), cy: callPos.y + textH * 0.5 + pearlGap },
            { cx: callPos.x + sideShift * Math.min(textW * 0.38, 22), cy: callPos.y - textH * 0.5 - pearlGap },
            { cx: callPos.x + sideShift * (textW * 0.5 + 1), cy: callPos.y + textH * 0.5 + pearlGap },
            { cx: callPos.x + sideShift * (textW * 0.5 + 1), cy: callPos.y - textH * 0.5 - pearlGap },
            { cx: callPos.x + sideShift * (textW * 0.5 + pearlGap), cy: callPos.y + vSign * 2 },
            { cx: callPos.x + sideShift * (textW * 0.5 + pearlGap), cy: callPos.y + 10 },
            { cx: callPos.x + sideShift * (textW * 0.5 + pearlGap), cy: callPos.y - 10 },
            { cx: callPos.x - textW * 0.5 - pearlGap, cy: callPos.y },
            { cx: callPos.x + textW * 0.5 + pearlGap, cy: callPos.y }
          ]
        : [
            sideSign !== 0
              ? { cx: callPos.x + sideSign * (textW * 0.5 + pearlGap), cy: callPos.y + vSign * 2 }
              : { cx: callPos.x, cy: callPos.y + (vSign || 1) * (textH * 0.5 + pearlGap) },
            { cx: callPos.x - textW * 0.5 - pearlGap, cy: callPos.y },
            { cx: callPos.x + textW * 0.5 + pearlGap, cy: callPos.y },
            { cx: callPos.x, cy: callPos.y + textH * 0.5 + pearlGap },
            { cx: callPos.x, cy: callPos.y - textH * 0.5 - pearlGap }
          ];

      const validEnclave = [];
      const pearlR = Number.isFinite(callPos.r) ? callPos.r + 1.5 : 9.0;
      for (let i = 0; i < enclaveOffsets.length; i++) {
        const off = enclaveOffsets[i];
        const ex1 = off.cx - textW * 0.5;
        const ey1 = off.cy - textH * 0.5;
        const ex2 = off.cx + textW * 0.5;
        const ey2 = off.cy + textH * 0.5;
        const nearPx = clamp(callPos.x, ex1, ex2);
        const nearPy = clamp(callPos.y, ey1, ey2);
        if (Math.hypot(nearPx - callPos.x, nearPy - callPos.y) < pearlR) continue;
        if (!this._canReserveBoxIgnoring(boxes, ex1, ey1, ex2, ey2, 2, 10, ownPearlBox)) continue;
        const anchorDist = Math.hypot(off.cx - callPos.ax, off.cy - callPos.ay);
        validEnclave.push({ off, ex1, ey1, ex2, ey2, anchorDist, order: i });
      }
      if (validEnclave.length === 0) return false;
      if (isVA) {
        validEnclave.sort((a, b) => {
          const aTight = a.anchorDist <= 62 ? 0 : 1;
          const bTight = b.anchorDist <= 62 ? 0 : 1;
          if (aTight !== bTight) return aTight - bTight;
          if (Math.abs(a.anchorDist - b.anchorDist) > 3) return a.anchorDist - b.anchorDist;
          return a.order - b.order;
        });
      }
      const chosenEnc = validEnclave[0];
      boxes.push({ x1: chosenEnc.ex1, y1: chosenEnc.ey1, x2: chosenEnc.ex2, y2: chosenEnc.ey2 });
      drawX = chosenEnc.off.cx;
      drawY = chosenEnc.off.cy;
      tier1Placed = true;
    } else if (pt.visible) {
      // TIER 1 (Normal): Try standard center + tight radial/stepped offsets with strict containment
      let preferredY = drawY;
      if (showCapital && c.capital && !isRedundantCap) {
        const capPtPreview = this.globe.projectLatLon(c.capitalLat, c.capitalLon);
        if (
          capPtPreview.visible &&
          Math.abs(capPtPreview.x - drawX) <= textW * 0.5 + 6 &&
          Math.abs(capPtPreview.y - drawY) <= textH * 0.5 + 6
        ) {
          const candY = capPtPreview.y - textH * 0.5 - (isSelected ? 10 : 8);
          if (this._checkCountryContainment(c, drawX, candY, pt, textW, priority).ok) {
            preferredY = candY;
          }
        }
      }

      if (
        preferredY !== pt.y &&
        this._tryReserveBox(
          boxes,
          drawX - textW * 0.5,
          preferredY - textH * 0.5,
          drawX + textW * 0.5,
          preferredY + textH * 0.5,
          pad,
          10
        )
      ) {
        drawY = preferredY;
        tier1Placed = true;
      } else if (
        this._checkCountryContainment(c, pt.x, pt.y, pt, textW, priority).ok &&
        this._tryReserveBox(
          boxes,
          pt.x - textW * 0.5,
          pt.y - textH * 0.5,
          pt.x + textW * 0.5,
          pt.y + textH * 0.5,
          pad,
          10
        )
      ) {
        drawX = pt.x;
        drawY = pt.y;
        tier1Placed = true;
      }

      if (!tier1Placed) {
        const blockingModel = this._findBlockingLandmarkBox(
          pt.x - textW * 0.5 - pad,
          pt.y - textH * 0.5 - pad,
          pt.x + textW * 0.5 + pad,
          pt.y + textH * 0.5 + pad
        );
        const pickBestContainedStep = (rawList, stepPad) => {
          let best = null;
          for (let i = 0; i < rawList.length; i++) {
            const off = rawList[i];
            const chk = this._checkCountryContainment(c, off.cx, off.cy, pt, textW, priority);
            if (!chk.ok) continue;
            const bx1 = off.cx - textW * 0.5;
            const by1 = off.cy - textH * 0.5;
            const bx2 = off.cx + textW * 0.5;
            const by2 = off.cy + textH * 0.5;
            if (!this._canReserveBox(boxes, bx1, by1, bx2, by2, stepPad, 10)) continue;
            if (
              !best ||
              chk.tier < best.tier ||
              (chk.tier === best.tier && chk.stepDist < best.stepDist - 1.5)
            ) {
              best = { cx: off.cx, cy: off.cy, bx1, by1, bx2, by2, tier: chk.tier, stepDist: chk.stepDist };
            }
          }
          if (!best) return false;
          boxes.push({ x1: best.bx1, y1: best.by1, x2: best.bx2, y2: best.by2 });
          drawX = best.cx;
          drawY = best.cy;
          return true;
        };

        if (c.isMicrostate && (priority !== 'normal' || dist < 18.5)) {
          const offsets = [
            { cx: pt.x - textW * 0.5 - 8, cy: pt.y - 3 },
            { cx: pt.x - textW * 0.5 - 6, cy: pt.y - 14 },
            { cx: pt.x - textW * 0.5 - 6, cy: pt.y + 13 },
            { cx: pt.x + textW * 0.5 + 8, cy: pt.y - 10 },
            { cx: pt.x + textW * 0.5 + 8, cy: pt.y + 10 },
            { cx: pt.x, cy: pt.y - 16 },
            { cx: pt.x, cy: pt.y + 16 },
            { cx: pt.x - 16, cy: pt.y - 16 },
            { cx: pt.x + 16, cy: pt.y - 16 },
            { cx: pt.x - 16, cy: pt.y + 16 },
            { cx: pt.x + 16, cy: pt.y + 16 }
          ];
          if (pickBestContainedStep(offsets, 3)) {
            tier1Placed = true;
            usedOffset = true;
          }
        } else if (isSelected || priority === 'hovered' || blockingModel) {
          const stepOffsets = blockingModel
            ? [
                { cx: pt.x, cy: blockingModel.y2 + textH * 0.5 + pad + 4 },
                { cx: pt.x, cy: blockingModel.y1 - textH * 0.5 - pad - 4 },
                { cx: blockingModel.x1 - textW * 0.5 - pad - 4, cy: pt.y },
                { cx: blockingModel.x2 + textW * 0.5 + pad + 4, cy: pt.y },
                { cx: blockingModel.x1 - textW * 0.5 - pad - 4, cy: blockingModel.y1 + textH * 0.5 },
                { cx: blockingModel.x2 + textW * 0.5 + pad + 4, cy: blockingModel.y1 + textH * 0.5 },
                { cx: blockingModel.x1 - textW * 0.5 - pad - 4, cy: blockingModel.y2 - textH * 0.5 },
                { cx: blockingModel.x2 + textW * 0.5 + pad + 4, cy: blockingModel.y2 - textH * 0.5 },
                { cx: pt.x, cy: pt.y + 30 },
                { cx: pt.x, cy: pt.y - 30 }
              ]
            : [
                { cx: pt.x, cy: pt.y + 20 },
                { cx: pt.x, cy: pt.y - 20 },
                { cx: pt.x - 24, cy: pt.y },
                { cx: pt.x + 24, cy: pt.y }
              ];

          const maxStepCap = isSelected && c.area >= 90000 ? 58 : 42;
          if (isSelected || priority === 'hovered') {
            const blockingUi = this._findBlockingUiPanelBox(
              pt.x - textW * 0.5 - pad,
              pt.y - textH * 0.5 - pad,
              pt.x + textW * 0.5 + pad,
              pt.y + textH * 0.5 + pad
            );
            if (blockingUi) {
              const uiEdgeCandidates = [
                { cx: pt.x, cy: blockingUi.y1 - textH * 0.5 - pad - 4 },
                { cx: blockingUi.x2 + textW * 0.5 + pad + 4, cy: pt.y },
                { cx: blockingUi.x1 - textW * 0.5 - pad - 4, cy: pt.y },
                { cx: pt.x, cy: blockingUi.y2 + textH * 0.5 + pad + 4 }
              ];
              for (const uc of uiEdgeCandidates) {
                if (Math.hypot(uc.cx - pt.x, uc.cy - pt.y) <= maxStepCap) {
                  stepOffsets.push(uc);
                }
              }
            }
          }

          const rings =
            isSelected && c.area >= 90000 ? [18, 28, 38, 48, 56] : [16, 26, 36];
          for (const rOff of rings) {
            const dOff = rOff * Math.SQRT1_2;
            stepOffsets.push(
              { cx: pt.x, cy: pt.y + rOff },
              { cx: pt.x, cy: pt.y - rOff },
              { cx: pt.x - rOff, cy: pt.y },
              { cx: pt.x + rOff, cy: pt.y },
              { cx: pt.x - dOff, cy: pt.y + dOff },
              { cx: pt.x + dOff, cy: pt.y + dOff },
              { cx: pt.x - dOff, cy: pt.y - dOff },
              { cx: pt.x + dOff, cy: pt.y - dOff }
            );
          }

          if (pickBestContainedStep(stepOffsets, pad)) {
            tier1Placed = true;
          }
        }
      }
    }

    // P1-A: NEVER silently suppress the selected (scanned) country's own name!
    // If Tier 1 failed for `selected`, invoke deterministic Tier 2 (own-polygon free space)
    // and Tier 3 (compact/landmark-blanketed tethered callout) fallback!
    if (!tier1Placed) {
      if (!isSelected) return false;
      const fallback = this._findSelectedCountryLabelSlot(
        c,
        pt,
        labelText,
        fontSize,
        font,
        textW,
        textH,
        pad,
        boxes
      );
      if (!fallback) return false;
      drawX = fallback.x;
      drawY = fallback.y;
      fontSize = fallback.fontSize;
      font = fallback.font;
      textW = fallback.textW;
      textH = fallback.textH;
      selectedTier = fallback.tier;
      if (fallback.hasTether) {
        tier3Tether = {
          anchorX: fallback.anchorX,
          anchorY: fallback.anchorY,
          edgeX: fallback.edgeX,
          edgeY: fallback.edgeY
        };
      }
    }

    const x1 = drawX - textW * 0.5;
    const y2 = drawY + textH * 0.5;
    this._drawnCountryBoxes.push({
      iso2: c.iso2,
      name: c.name,
      priority,
      tier: selectedTier,
      hasTether: Boolean(tier3Tether),
      x1,
      y1: drawY - textH * 0.5,
      x2: drawX + textW * 0.5,
      y2
    });

    // Tier 3 Tethered Callout: crisp dark-cased golden hairline leader + pinpoint ivory/gold centroid anchor dot
    if (tier3Tether) {
      const ctx = this.ctx;
      const { anchorX, anchorY, edgeX, edgeY } = tier3Tether;
      ctx.save();
      if (Math.hypot(edgeX - anchorX, edgeY - anchorY) >= 2.0) {
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(4, 10, 24, ${(horizonAlpha * 0.80).toFixed(3)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(edgeX, edgeY);
        ctx.stroke();

        ctx.strokeStyle = `rgba(253, 224, 71, ${(horizonAlpha * 0.88).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(edgeX, edgeY);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(anchorX, anchorY, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(4, 10, 24, ${(horizonAlpha * 0.90).toFixed(3)})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(anchorX, anchorY, 1.75, 0, Math.PI * 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fill();
      ctx.restore();
    } else if (usedOffset) {
      // Delicate 1px leader tick when a microstate label cleanly shifts away from an adjacent capital
      const ctx = this.ctx;
      const edgeX = clamp(pt.x, x1, drawX + textW * 0.5);
      const edgeY = clamp(pt.y, drawY - textH * 0.5, y2);
      ctx.save();
      ctx.strokeStyle = `rgba(186, 230, 253, ${(horizonAlpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(edgeX, edgeY);
      ctx.stroke();
      ctx.restore();
    }

    // Draw country label with crisp dark cartographic halo
    this._drawTrackedText(labelText, drawX, drawY, font, 0, fillColor, strokeColor, strokeWidth);

    // Subtle brass-gold cartographic underline accent for the active selected country
    if (isSelected) {
      const ctx = this.ctx;
      const lineHalf = Math.min(textW * 0.42, 42);
      ctx.save();
      ctx.strokeStyle = `rgba(251, 191, 36, ${(horizonAlpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(drawX - lineHalf, y2 + 1.5);
      ctx.lineTo(drawX + lineHalf, y2 + 1.5);
      ctx.stroke();
      ctx.restore();
    }

    // Optional Capital Diamond Star & Label (when zoomed in < 19 or selected)
    // Skip redundant identical or "City of <Country>" capital text (San Marino, Vatican City, Monaco, Singapore)
    if (showCapital && c.capital && !isRedundantCap) {
      this._renderCapitalLabel(c, { x: drawX, y: drawY }, y2, { priority, camera, boxes, horizonAlpha });
    }

    return true;
  }

  _renderCapitalLabel(c, countryScreenPt, countryBottomY, { priority, camera, boxes, horizonAlpha }) {
    if (this._isRedundantCapitalLabel(c, priority)) return;

    const capPt = this.globe.projectLatLon(c.capitalLat, c.capitalLon);
    if (!capPt.visible) return;

    const capDot = computeHorizonDot(c.capUnit, camera);
    const alpha =
      (priority === 'selected' ? 0.94 : 0.78) *
      Math.min(horizonAlpha, smoothstep(0.06, 0.28, capDot));
    if (alpha < 0.08) return;

    const capFontSize = priority === 'selected' ? 10.5 : 9.8;
    const capFont = `500 ${capFontSize}px ${FONT_SANS}`;
    const capText = this._formatCapitalLabel(c);
    if (!capText) return;
    const capW = this._measureTracked(capFont, capText, 0);
    const textHalfW = capW * 0.5;

    const closeToCentroid =
      Math.hypot(capPt.x - countryScreenPt.x, capPt.y - countryScreenPt.y) < 18;

    const diamondSize = priority === 'selected' ? 3.8 : 3.0;
    const fillStyle =
      priority === 'selected'
        ? `rgba(253, 224, 71, ${alpha.toFixed(3)})`
        : `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
    const diamondFill =
      priority === 'selected'
        ? `rgba(251, 191, 36, ${alpha.toFixed(3)})`
        : `rgba(253, 224, 71, ${(alpha * 0.88).toFixed(3)})`;
    const strokeStyle = `rgba(5, 11, 24, ${(alpha * 0.96).toFixed(3)})`;
    const halfH = capFontSize * 0.55;
    const totalW = diamondSize * 2 + 5 + capW;

    // Geographic accuracy invariant:
    // NEVER draw a capital diamond or fake gold dot at a displaced offset coordinate!
    // Check whether true geographic (capPt.x, capPt.y) sits inside a 3D monument silhouette,
    // an enclave callout pearl, or an already-placed label/UI box.
    const isEnclaveMicrostate =
      ENCLAVE_MICROSTATE_ISOS.has(c.iso2) || this._resolvedEnclavePos.has(c.iso2);
    const maxEdgeDist = isEnclaveMicrostate ? 28 : 52;
    const maxCenterDist = isEnclaveMicrostate ? 36 : 64;

    const diamondHitPad = diamondSize + 3;
    const blockingModel = this._findBlockingLandmarkBox(
      capPt.x - diamondHitPad,
      capPt.y - diamondHitPad,
      capPt.x + diamondHitPad,
      capPt.y + diamondHitPad
    );
    const blockingPearl = !blockingModel
      ? this._findBlockingEnclavePearlBox(
          capPt.x - diamondHitPad,
          capPt.y - diamondHitPad,
          capPt.x + diamondHitPad,
          capPt.y + diamondHitPad
        )
      : null;

    const tetherClearOfObstacles = (sx, sy, ex, ey, ignoreObs = null) => {
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, this._landmarkModelBoxes, ignoreObs, 0)) {
        return false;
      }
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, this._enclavePearlBoxes, ignoreObs, 0)) {
        return false;
      }
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, this._uiPanelBoxes, null, 0)) {
        return false;
      }
      // P2-3: Capital leader lines NEVER cross any already-placed landmark pill box or other placedBox!
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, this._drawnLandmarkBoxes, null, 2)) {
        return false;
      }
      if (this._segmentIntersectsAnyBox(sx, sy, ex, ey, boxes, ignoreObs, 0)) {
        return false;
      }
      return true;
    };

    // Crisp continuous hairline golden tether with thin dark contrast halo — NEVER draws a
    // gold dot at the displaced text end!
    const drawCapitalTether = (sx, sy, ex, ey) => {
      if (Math.hypot(ex - sx, ey - sy) < 2.0) return;
      const ctx = this.ctx;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = `rgba(4, 10, 24, ${(alpha * 0.72).toFixed(3)})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.strokeStyle = `rgba(253, 224, 71, ${(alpha * 0.62).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.restore();
    };

    // Helper for Case 1 (monument-obstructed) and Case 3a (pearl-obstructed):
    // Places ONLY text cleanly outside ALL placedBoxes, strictly within maxEdgeDist (52px) &
    // maxCenterDist (64px) of true (capPt.x, capPt.y), with a continuous golden hairline tether
    // starting DIRECTLY on the visible plinth rim ellipse (`plinthRx`/`plinthRy`) and ZERO
    // gold dot at the text end. Suppresses cleanly if no candidate qualifies.
    const tryTextOnlyAroundObstacle = (obs) => {
      const ox = obs.centerX ?? obs.baseX ?? obs.cx ?? (obs.x1 + obs.x2) * 0.5;
      const oy = obs.centerY ?? obs.baseY ?? obs.cy ?? (obs.y1 + obs.y2) * 0.5;
      const rx = Math.max(
        3,
        Number.isFinite(obs.plinthRx) ? obs.plinthRx : (obs.cx !== undefined ? 8.5 : (obs.x2 - obs.x1) * 0.35)
      );
      const ry = Math.max(
        2.5,
        Number.isFinite(obs.plinthRy) ? obs.plinthRy : (obs.cy !== undefined ? 8.5 : (obs.y2 - obs.y1) * 0.25)
      );
      const plinthTopY = Number.isFinite(obs.plinthY1) ? obs.plinthY1 : oy - ry;
      const gap = 4;
      const baseCy = clamp(capPt.y, Math.max(obs.y1 + halfH, plinthTopY), obs.y2 - halfH);
      const upperPlinthCy = clamp(plinthTopY - halfH, obs.y1 + halfH, oy - halfH);

      // Candidate spots tightly hugging the plinth rim, ranked by cartographic preference:
      // 0: Directly below plinth rim -> 1: Right of plinth rim -> 2: Left of plinth rim
      // -> 3: Lower-right -> 4: Lower-left -> 5: Upper-right -> 6: Upper-left
      const rawCandidates = [
        // Directly below plinth rim (and tight lateral slides clearing adjacent plinths like Chambord)
        { cx: capPt.x, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: ox, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x + textHalfW * 0.5 + 3, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x - textHalfW * 0.5 - 3, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x + textHalfW + 6, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x - textHalfW - 6, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x + textHalfW + 12, cy: obs.y2 + halfH + gap, rank: 0 },
        { cx: capPt.x - textHalfW - 12, cy: obs.y2 + halfH + gap, rank: 0 },
        // Right of plinth rim
        { cx: obs.x2 + textHalfW + gap, cy: baseCy, rank: 1 },
        { cx: obs.x2 + textHalfW + gap, cy: oy, rank: 1 },
        // Left of plinth rim
        { cx: obs.x1 - textHalfW - gap, cy: baseCy, rank: 2 },
        { cx: obs.x1 - textHalfW - gap, cy: oy, rank: 2 },
        // Lower-right of plinth rim
        { cx: obs.x2 + textHalfW + gap, cy: obs.y2 - halfH, rank: 3 },
        { cx: obs.x2 + textHalfW + gap, cy: obs.y2 + halfH + 2, rank: 3 },
        // Lower-left of plinth rim
        { cx: obs.x1 - textHalfW - gap, cy: obs.y2 - halfH, rank: 4 },
        { cx: obs.x1 - textHalfW - gap, cy: obs.y2 + halfH + 2, rank: 4 },
        // Upper-right of plinth rim (anchored near plinth height, NEVER up at tall spire tip!)
        { cx: obs.x2 + textHalfW + gap, cy: upperPlinthCy, rank: 5 },
        // Upper-left of plinth rim
        { cx: obs.x1 - textHalfW - gap, cy: upperPlinthCy, rank: 6 }
      ];

      const valid = [];
      for (let i = 0; i < rawCandidates.length; i++) {
        const cand = rawCandidates[i];
        const bx1 = cand.cx - textHalfW;
        const by1 = cand.cy - halfH;
        const bx2 = cand.cx + textHalfW;
        const by2 = cand.cy + halfH;

        // Strict displacement cap measured directly against true projected (capPt.x, capPt.y)
        const capEdgeX = clamp(capPt.x, bx1, bx2);
        const capEdgeY = clamp(capPt.y, by1, by2);
        const nearestEdgeDist = Math.hypot(capEdgeX - capPt.x, capEdgeY - capPt.y);
        const centerDist = Math.hypot(cand.cx - capPt.x, cand.cy - capPt.y);
        if (nearestEdgeDist > maxEdgeDist || centerDist > maxCenterDist) continue;

        // Verify 0px overlap with all placedBoxes (3D models, UI panels, pearls, labels) & safeRect
        if (!this._canReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) continue;

        // Compute tether starting DIRECTLY on the visible plinth rim ellipse around (ox, oy)
        // in the direction of the nearest edge of the candidate text box, ending 2px clear of glyphs
        const edgeX = clamp(ox, bx1, bx2);
        const edgeY = clamp(oy, by1, by2);
        const dx = edgeX - ox;
        const dy = edgeY - oy;
        const distToEdge = Math.hypot(dx, dy);
        if (distToEdge < 1e-3) continue;

        const ellipNorm = Math.hypot(dx / rx, dy / ry);
        const tRim = ellipNorm > 1e-6 ? 1 / ellipNorm : 0;
        const sx = ox + dx * tRim;
        const sy = oy + dy * tRim;

        const ux = dx / distToEdge;
        const uy = dy / distToEdge;
        const ex = edgeX - ux * 2.0;
        const ey = edgeY - uy * 2.0;
        // Ensure tether runs strictly outward from plinth rim toward text
        if (distToEdge - 2.0 <= tRim * distToEdge) continue;

        if (!tetherClearOfObstacles(sx, sy, ex, ey, obs)) continue;

        valid.push({
          cx: cand.cx,
          cy: cand.cy,
          rank: cand.rank,
          bx1,
          by1,
          bx2,
          by2,
          sx,
          sy,
          ex,
          ey,
          nearestEdgeDist,
          centerDist
        });
      }

      if (valid.length === 0) return false;

      // Sort valid non-overlapping candidates tightest-first by distance to true (capPt.x, capPt.y),
      // breaking close ties (< 4px) by directional preference (below -> right -> left -> diagonals)
      valid.sort((a, b) => {
        const diff = a.nearestEdgeDist - b.nearestEdgeDist;
        if (Math.abs(diff) > 4.0) return diff;
        if (a.rank !== b.rank) return a.rank - b.rank;
        return a.centerDist - b.centerDist;
      });

      const best = valid[0];
      if (!this._tryReserveBox(boxes, best.bx1, best.by1, best.bx2, best.by2, 3, 10)) {
        return false;
      }

      drawCapitalTether(best.sx, best.sy, best.ex, best.ey);
      this._drawTrackedText(capText, best.cx, best.cy, capFont, 0, fillStyle, strokeStyle, 3.0);
      this._drawnCapitalBoxes.push({
        iso2: c.iso2,
        capital: capText,
        capX: capPt.x,
        capY: capPt.y,
        hasDiamond: false,
        diamondX: null,
        diamondY: null,
        hasTether: true,
        tetherStartX: best.sx,
        tetherStartY: best.sy,
        tetherEndX: best.ex,
        tetherEndY: best.ey,
        hasTerminalDot: false,
        edgeDist: best.nearestEdgeDist,
        centerDist: best.centerDist,
        x1: best.bx1,
        y1: best.by1,
        x2: best.bx2,
        y2: best.by2
      });
      return true;
    };

    // CASE 1: True geographic capital lies inside a 3D monument silhouette (e.g., Rome/Colosseum,
    // Paris/Eiffel, Cairo/Giza, Athens/Parthenon). Microstates/enclaves suppress cleanly;
    // major capitals ONLY tether to their own city's monument plinth (never to a foreign or
    // distant monument's spire like Mont Blanc->Bern, Sagrada Família->Andorra, Stonehenge->London).
    if (blockingModel) {
      if (isEnclaveMicrostate) return;
      const obsIso = blockingModel.iso2 || '';
      const ox = blockingModel.centerX ?? blockingModel.baseX ?? (blockingModel.x1 + blockingModel.x2) * 0.5;
      const oy = blockingModel.centerY ?? blockingModel.baseY ?? (blockingModel.y1 + blockingModel.y2) * 0.5;
      const maxPlinthR = Math.max(blockingModel.plinthRx || 20, blockingModel.plinthRy || 16);
      const sameCityPlinth =
        (!obsIso || !c.iso2 || obsIso === c.iso2) &&
        Math.hypot(capPt.x - ox, capPt.y - oy) <= maxPlinthR * 1.5;
      if (sameCityPlinth) {
        tryTextOnlyAroundObstacle(blockingModel);
      }
      return;
    }

    // CASE 3a: True geographic capital lies inside an enclave callout pearl.
    // Microstates already display their prominent callout pearl + country name, so suppress!
    if (blockingPearl) {
      if (isEnclaveMicrostate) return;
      tryTextOnlyAroundObstacle(blockingPearl);
      return;
    }

    // Check if the diamond at true (capPt.x, capPt.y) fits inside safeRect and clears existing placed boxes
    const sr = this._frameSafeRect;
    const minSafeX = sr ? Math.max(10, sr.left) : 10;
    const minSafeY = sr ? Math.max(10, sr.top) : 10;
    const maxSafeX = sr ? Math.min(this._width - 10, sr.right) : this._width - 10;
    const maxSafeY = sr ? Math.min(this._height - 10, sr.bottom) : this._height - 10;
    const diamondBox = {
      x1: capPt.x - diamondSize - 1,
      y1: capPt.y - diamondSize - 1,
      x2: capPt.x + diamondSize + 1,
      y2: capPt.y + diamondSize + 1
    };
    const diamondInSafe =
      diamondBox.x1 >= minSafeX &&
      diamondBox.y1 >= minSafeY &&
      diamondBox.x2 <= maxSafeX &&
      diamondBox.y2 <= maxSafeY;
    const diamondClear =
      diamondInSafe &&
      !this._intersectsAnyBox(boxes, diamondBox.x1, diamondBox.y1, diamondBox.x2, diamondBox.y2);

    // CASE 2: True geographic (capPt.x, capPt.y) is visible & unobstructed -> ALWAYS pin diamond at exact (capPt.x, capPt.y)!
    if (diamondClear) {
      // 2a. Tight standard anchors around true geographic diamond (Right -> Left -> Below -> Above)
      const anchors = [
        // Right of diamond
        {
          labelX: capPt.x + diamondSize + 5 + textHalfW,
          labelY: capPt.y,
          bx1: capPt.x - diamondSize - 1,
          by1: capPt.y - halfH,
          bx2: capPt.x + diamondSize + 5 + capW,
          by2: capPt.y + halfH
        },
        // Left of diamond
        {
          labelX: capPt.x - diamondSize - 5 - textHalfW,
          labelY: capPt.y,
          bx1: capPt.x - diamondSize - 5 - capW,
          by1: capPt.y - halfH,
          bx2: capPt.x + diamondSize + 1,
          by2: capPt.y + halfH
        },
        // Below diamond
        {
          labelX: capPt.x,
          labelY: capPt.y + diamondSize + halfH + 3,
          bx1: Math.min(capPt.x - textHalfW, capPt.x - diamondSize - 1),
          by1: capPt.y - diamondSize - 1,
          bx2: Math.max(capPt.x + textHalfW, capPt.x + diamondSize + 1),
          by2: capPt.y + diamondSize + capFontSize + 4
        },
        // Above diamond
        {
          labelX: capPt.x,
          labelY: capPt.y - diamondSize - halfH - 3,
          bx1: Math.min(capPt.x - textHalfW, capPt.x - diamondSize - 1),
          by1: capPt.y - diamondSize - capFontSize - 4,
          bx2: Math.max(capPt.x + textHalfW, capPt.x + diamondSize + 1),
          by2: capPt.y + diamondSize + 1
        }
      ];

      for (const a of anchors) {
        if (this._tryReserveBox(boxes, a.bx1, a.by1, a.bx2, a.by2, 2, 10)) {
          this._drawCapitalDiamond(capPt.x, capPt.y, diamondSize, diamondFill, strokeStyle);
          this._drawTrackedText(capText, a.labelX, a.labelY, capFont, 0, fillStyle, strokeStyle, 3.0);
          this._drawnCapitalBoxes.push({
            iso2: c.iso2,
            capital: capText,
            capX: capPt.x,
            capY: capPt.y,
            hasDiamond: true,
            diamondX: capPt.x,
            diamondY: capPt.y,
            x1: a.bx1,
            y1: a.by1,
            x2: a.bx2,
            y2: a.by2
          });
          return;
        }
      }

      // 2b. Tight anchors clipped a nearby box (e.g., adjacent monument or country title):
      // Keep the golden diamond STRICTLY PINNED at exact true (capPt.x, capPt.y) and step ONLY
      // the text label aside, connecting with a short hairline leader if displaced > 10px!
      const steppedTextCandidates = [];
      const nearbyObs = this._findBlockingLandmarkBox(
        capPt.x - totalW,
        capPt.y - 28,
        capPt.x + totalW,
        capPt.y + 28
      );
      if (nearbyObs) {
        const gap = 8;
        const baseCy = clamp(capPt.y, nearbyObs.y1 + halfH, nearbyObs.y2 - halfH);
        steppedTextCandidates.push(
          { cx: capPt.x, cy: nearbyObs.y2 + halfH + gap },
          { cx: nearbyObs.x2 + textHalfW + gap, cy: baseCy },
          { cx: nearbyObs.x1 - textHalfW - gap, cy: baseCy },
          { cx: nearbyObs.x2 + textHalfW + gap, cy: nearbyObs.y2 + halfH + 4 },
          { cx: nearbyObs.x1 - textHalfW - gap, cy: nearbyObs.y2 + halfH + 4 },
          { cx: capPt.x, cy: nearbyObs.y1 - halfH - gap }
        );
      }
      if (closeToCentroid) {
        steppedTextCandidates.push({
          cx: countryScreenPt.x,
          cy: countryBottomY + (priority === 'selected' ? 11 : 9)
        });
      }
      for (const distOff of [16, 28, 42]) {
        steppedTextCandidates.push(
          { cx: capPt.x + textHalfW + distOff, cy: capPt.y },
          { cx: capPt.x - textHalfW - distOff, cy: capPt.y },
          { cx: capPt.x, cy: capPt.y + halfH + distOff },
          { cx: capPt.x, cy: capPt.y - halfH - distOff },
          { cx: capPt.x + textHalfW + distOff * 0.75, cy: capPt.y + halfH + distOff * 0.75 },
          { cx: capPt.x - textHalfW - distOff * 0.75, cy: capPt.y + halfH + distOff * 0.75 },
          { cx: capPt.x + textHalfW + distOff * 0.75, cy: capPt.y - halfH - distOff * 0.75 },
          { cx: capPt.x - textHalfW - distOff * 0.75, cy: capPt.y - halfH - distOff * 0.75 }
        );
      }

      const diamondGuardBox = {
        x1: capPt.x - diamondSize - 3,
        y1: capPt.y - diamondSize - 3,
        x2: capPt.x + diamondSize + 3,
        y2: capPt.y + diamondSize + 3
      };

      const validStepped = [];
      for (const s of steppedTextCandidates) {
        const bx1 = s.cx - textHalfW;
        const by1 = s.cy - halfH;
        const bx2 = s.cx + textHalfW;
        const by2 = s.cy + halfH;
        if (boxesOverlap(bx1, by1, bx2, by2, diamondGuardBox)) continue;

        const edgeX = clamp(capPt.x, bx1, bx2);
        const edgeY = clamp(capPt.y, by1, by2);
        const dx = edgeX - capPt.x;
        const dy = edgeY - capPt.y;
        const edgeDist = Math.hypot(dx, dy);
        const centerDist = Math.hypot(s.cx - capPt.x, s.cy - capPt.y);
        if (edgeDist > maxEdgeDist || centerDist > maxCenterDist) continue;

        if (edgeDist > 10) {
          const ux = dx / (edgeDist || 1);
          const uy = dy / (edgeDist || 1);
          const tsx = capPt.x + ux * (diamondSize + 2.0);
          const tsy = capPt.y + uy * (diamondSize + 2.0);
          const tex = edgeX - ux * 2.0;
          const tey = edgeY - uy * 2.0;
          if (!tetherClearOfObstacles(tsx, tsy, tex, tey, null)) continue;
        }
        if (!this._canReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) continue;

        validStepped.push({ s, bx1, by1, bx2, by2, edgeX, edgeY, dx, dy, edgeDist, centerDist });
      }

      if (validStepped.length > 0) {
        validStepped.sort((a, b) => a.edgeDist - b.edgeDist || a.centerDist - b.centerDist);
        const best = validStepped[0];
        if (this._tryReserveBox(boxes, best.bx1, best.by1, best.bx2, best.by2, 3, 10)) {
          boxes.push({
            x1: diamondBox.x1,
            y1: diamondBox.y1,
            x2: diamondBox.x2,
            y2: diamondBox.y2
          });
          this._drawCapitalDiamond(capPt.x, capPt.y, diamondSize, diamondFill, strokeStyle);
          let hasTether = false;
          let sx = null;
          let sy = null;
          let ex = null;
          let ey = null;
          if (best.edgeDist > 10) {
            const ux = best.dx / (best.edgeDist || 1);
            const uy = best.dy / (best.edgeDist || 1);
            sx = capPt.x + ux * (diamondSize + 2.0);
            sy = capPt.y + uy * (diamondSize + 2.0);
            ex = best.edgeX - ux * 2.0;
            ey = best.edgeY - uy * 2.0;
            drawCapitalTether(sx, sy, ex, ey);
            hasTether = true;
          }
          this._drawTrackedText(capText, best.s.cx, best.s.cy, capFont, 0, fillStyle, strokeStyle, 3.0);
          this._drawnCapitalBoxes.push({
            iso2: c.iso2,
            capital: capText,
            capX: capPt.x,
            capY: capPt.y,
            hasDiamond: true,
            diamondX: capPt.x,
            diamondY: capPt.y,
            hasTether,
            tetherStartX: sx,
            tetherStartY: sy,
            tetherEndX: ex,
            tetherEndY: ey,
            hasTerminalDot: false,
            edgeDist: best.edgeDist,
            centerDist: best.centerDist,
            x1: best.bx1,
            y1: best.by1,
            x2: best.bx2,
            y2: best.by2
          });
          return;
        }
      }
      return;
    }

    // CASE 3b: True (capPt.x, capPt.y) is covered by an already-placed label (e.g., compact nation
    // whose country name sits right on the capital). Tuck ONLY the capital text cleanly beneath the
    // country title — NEVER draw a misleading displaced diamond or exceed the displacement cap!
    if (closeToCentroid && !isEnclaveMicrostate) {
      const cy = countryBottomY + (priority === 'selected' ? 10.5 : 8.5);
      const bx1 = countryScreenPt.x - textHalfW;
      const by1 = cy - halfH;
      const bx2 = countryScreenPt.x + textHalfW;
      const by2 = cy + halfH;
      const capEdgeX = clamp(capPt.x, bx1, bx2);
      const capEdgeY = clamp(capPt.y, by1, by2);
      const edgeDist = Math.hypot(capEdgeX - capPt.x, capEdgeY - capPt.y);
      const centerDist = Math.hypot(countryScreenPt.x - capPt.x, cy - capPt.y);
      if (
        edgeDist <= maxEdgeDist &&
        centerDist <= maxCenterDist &&
        this._tryReserveBox(boxes, bx1, by1, bx2, by2, 2, 10)
      ) {
        this._drawTrackedText(capText, countryScreenPt.x, cy, capFont, 0, fillStyle, strokeStyle, 3.0);
        this._drawnCapitalBoxes.push({
          iso2: c.iso2,
          capital: capText,
          capX: capPt.x,
          capY: capPt.y,
          hasDiamond: false,
          diamondX: null,
          diamondY: null,
          hasTether: false,
          hasTerminalDot: false,
          edgeDist,
          centerDist,
          x1: bx1,
          y1: by1,
          x2: bx2,
          y2: by2
        });
      }
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    this.globe?.removeFrameListener?.(this._boundFrameHook);
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
      this._onWindowResize = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this._width, this._height);
    }
    this._measureCache.clear();
    this._charWidthCache.clear();
    this._drawnLandmarkBoxes = [];
    this._uiPanelBoxes = [];
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];
    this._resolvedEnclavePos.clear();
    this._drawnCapitalBoxes = [];
    this._drawnCountryBoxes = [];
    this.globe?.clearEnclaveCalloutOverrides?.();
    this._explicitSafeRect = null;
    this._frameSafeRect = null;
    this._detailStates = [];
    this._detailLandmarks = [];
    this._tzOceanSlots = null;
  }
}

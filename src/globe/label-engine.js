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

const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif';
const FONT_SERIF = 'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif';

// Prebuilt National Geographic Physical Cartography font tokens (zero per-frame GC)
const PHYS_FONT_SEA_MAJOR  = `italic 500 10.8px ${FONT_SERIF}`;
const PHYS_FONT_SEA_REG    = `italic 500 10.0px ${FONT_SERIF}`;
const PHYS_FONT_RIVER      = `italic 500 9.5px ${FONT_SERIF}`;
const PHYS_FONT_STRAIT     = `italic 500 9.3px ${FONT_SERIF}`;
const PHYS_FONT_LAND_MAJOR = `600 9.8px ${FONT_SERIF}`;
const PHYS_FONT_LAND_REG   = `600 9.0px ${FONT_SERIF}`;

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
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];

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
      const angleRad = ((Number(f.angleDeg) || 0) * Math.PI) / 180;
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
      } else {
        // mountain / desert / basin / plateau — tracked upright warm ochre-parchment small-caps
        font = isMajor ? PHYS_FONT_LAND_MAJOR : PHYS_FONT_LAND_REG;
        fontSize = isMajor ? 9.8 : 9.0;
        tracking = isMajor ? 2.7 : 2.2;
        strokeWidth = 2.8;
        baseAlpha = 0.72;
      }

      const lat = Number(f.lat);
      const lon = Number(f.lon);
      return {
        id: f.id,
        name: f.name,
        kind: f.kind,
        isWater,
        displayText: isWater ? f.name : f.name.toUpperCase(),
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

  _tryReserveBox(boxes, x1, y1, x2, y2, pad = 4, margin = 12) {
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
        this._landmarkModelBoxes = [];
        this._enclavePearlBoxes = [];
        this._lastRenderSignature = 'hidden';
      }
      return;
    }

    // Auto-sync Admin-1 / Landmarks if updated directly on GlobeEngine
    this._syncDetailFromGlobeIfNeeded();

    // Compute per-frame safe rect once (honors explicit setSafeRect or open Dossier drawer/sheet)
    this._frameSafeRect = this._computeFrameSafeRect();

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
    // whenever camera pose, selection, safe-rect, and landmark state are unchanged.
    const cp = camera?.position;
    const cq = camera?.quaternion;
    const sr = this._frameSafeRect;
    const activeLmKey =
      (this._explicitSelectedLandmark?.id || this._explicitSelectedLandmark?.name || '') +
      '|' +
      (this._explicitHoveredLandmark?.id || this._explicitHoveredLandmark?.name || '') +
      '|' +
      (this.globe._selectedLandmarkKey || '') +
      '|' +
      (this.globe._hoveredLandmarkKey || '');
    const sig =
      `${this._width}x${this._height}@${this._dpr}|${this._physicalVisible ? 1 : 0}|` +
      `${cp ? Math.round(cp.x * 2000) : 0},${cp ? Math.round(cp.y * 2000) : 0},${cp ? Math.round(cp.z * 2000) : 0}|` +
      `${cq ? Math.round(cq.x * 2000) : 0},${cq ? Math.round(cq.y * 2000) : 0},${cq ? Math.round(cq.z * 2000) : 0},${cq ? Math.round(cq.w * 2000) : 0}|` +
      `${Math.round(dist * 500)}|${selectedIso || ''}|${hoveredIso || ''}|${this._detailIso2 || ''}:${this._detailStates.length}:${this._detailLandmarks.length}|` +
      `${activeLmKey}|${fogActive ? 1 : 0}:${visitedSet ? visitedSet.size : 0}|${camState.lens || ''}|${camState.sunMode || ''}|` +
      `${Math.round(sr.left)},${Math.round(sr.top)},${Math.round(sr.right)},${Math.round(sr.bottom)}|` +
      `${this.globe._landmarkPinItems ? this.globe._landmarkPinItems.length : 0}:${this.globe._ambientLandmarksGroup?.visible ? 1 : 0}`;
    if (sig === this._lastRenderSignature) {
      return;
    }
    this._lastRenderSignature = sig;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this._width, this._height);
    this._drawnLandmarkBoxes = [];
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];

    const placedBoxes = [];

    // -------------------------------------------------------------------------
    // LAYER 0: Enclave Callout Pearls + Hairline Golden Leaders (VA, SM, MC, LI, AD)
    // Drawn crisply on high-DPI 2D canvas so each enclave has ONE unmistakable glowing jewel
    // clearly offset from its enclosing host capital.
    // -------------------------------------------------------------------------
    this._renderEnclaveCalloutPearls({
      camera,
      selectedIso,
      hoveredIso,
      fogActive,
      visitedSet
    });

    // -------------------------------------------------------------------------
    // LAYER 0b: 3D Monument Silhouette Avoidance Obstacles
    // Register screen-space bounding boxes for all visible 3D landmarks (active country
    // monuments + ambient world wonders) BEFORE placing capitals, country titles, or pills,
    // so labels step cleanly to the side/above and NEVER cover sculpted 3D architecture!
    // -------------------------------------------------------------------------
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
    // PRIORITY 1: Selected Country (always claims screen space first!)
    // -------------------------------------------------------------------------
    if (selectedIso) {
      const sel = this._countryByIso.get(selectedIso);
      if (sel) {
        this._renderCountryLabel(sel, {
          priority: 'selected',
          dist,
          camera,
          boxes: placedBoxes,
          showCapital: true,
          dimmed: false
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
    // -------------------------------------------------------------------------
    // Protect visible enclave callout pearls from being covered by normal country labels
    for (const pb of this._enclavePearlBoxes) {
      placedBoxes.push({ x1: pb.x1, y1: pb.y1, x2: pb.x2, y2: pb.y2 });
    }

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

  _renderEnclaveCalloutPearls({ camera, selectedIso, hoveredIso, fogActive, visitedSet }) {
    const enclaves =
      typeof this.globe?.getEnclaveMicrostates === 'function'
        ? this.globe.getEnclaveMicrostates()
        : [];
    if (!enclaves || enclaves.length === 0) return;

    const ctx = this.ctx;
    const sr = this._frameSafeRect || { left: 0, top: 0, right: this._width, bottom: this._height };

    for (const m of enclaves) {
      const pos = this.globe.getMicrostateCalloutScreenPos?.(m);
      if (!pos || !pos.visible || !pos.isCallout) continue;

      // Keep callout jewels strictly inside the safe visible area (clear of Dossier drawer/sheet)
      if (
        pos.x < sr.left + 8 ||
        pos.x > sr.right - 8 ||
        pos.y < sr.top + 8 ||
        pos.y > sr.bottom - 8
      ) {
        continue;
      }

      const rec = this._countryByIso.get(m.iso2);
      const unit = rec?.unit || latLonToVec3(m.lat, m.lon, 1);
      const hDot = computeHorizonDot(unit, camera);
      let alpha = smoothstep(0.08, 0.30, hDot);
      if (alpha < 0.05) continue;

      const isSel = m.iso2 === selectedIso;
      const isHov = m.iso2 === hoveredIso;
      if (fogActive && !visitedSet?.has(m.iso2) && !isSel && !isHov) {
        alpha *= 0.68;
      }

      const r = isSel ? 8.4 : isHov ? 8.0 : 7.5;
      const dx = pos.x - pos.ax;
      const dy = pos.y - pos.ay;
      const distLen = Math.hypot(dx, dy) || 1;
      const ux = dx / distLen;
      const uy = dy / distLen;
      const lineEndX = pos.x - ux * (r + 1.2);
      const lineEndY = pos.y - uy * (r + 1.2);

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Delicate golden leader line back to exact geographic anchor (ax, ay)
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(4, 10, 24, 0.78)';
      ctx.lineWidth = isSel ? 3.2 : 2.6;
      ctx.beginPath();
      ctx.moveTo(pos.ax, pos.ay);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();

      ctx.strokeStyle = isSel
        ? 'rgba(253, 224, 71, 0.96)'
        : isHov
        ? 'rgba(254, 240, 138, 0.94)'
        : 'rgba(245, 190, 88, 0.86)';
      ctx.lineWidth = isSel ? 1.55 : 1.25;
      ctx.beginPath();
      ctx.moveTo(pos.ax, pos.ay);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();

      // 2. Exact true-location pinpoint anchor dot at (ax, ay)
      ctx.beginPath();
      ctx.arc(pos.ax, pos.ay, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(4, 10, 24, 0.88)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pos.ax, pos.ay, 1.35, 0, Math.PI * 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fill();

      // 3. Soft glowing outer turquoise-gold halo around callout pearl (x, y)
      const haloR = r * (isSel ? 2.45 : isHov ? 2.25 : 2.05);
      const haloGrad = ctx.createRadialGradient(pos.x, pos.y, r * 0.45, pos.x, pos.y, haloR);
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
      ctx.arc(pos.x, pos.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      // 4. Crisp dark contrast bezel behind jewel disc
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r + 1.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(4, 10, 24, 0.86)';
      ctx.fill();

      // 5. High-DPI glowing turquoise-gold jewel disc (radius = 7.5px)
      const pearlGrad = ctx.createRadialGradient(
        pos.x - r * 0.28,
        pos.y - r * 0.28,
        r * 0.12,
        pos.x,
        pos.y,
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
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = pearlGrad;
      ctx.fill();

      // Crisp golden-ivory rim stroke
      ctx.lineWidth = isSel ? 1.7 : 1.3;
      ctx.strokeStyle = isSel ? '#fde047' : 'rgba(254, 243, 199, 0.94)';
      ctx.stroke();

      // Tiny bright specular glint
      ctx.beginPath();
      ctx.arc(pos.x - r * 0.30, pos.y - r * 0.30, r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.fill();

      ctx.restore();

      this._enclavePearlBoxes.push({
        iso2: m.iso2,
        x1: pos.x - r - 2,
        y1: pos.y - r - 2,
        x2: pos.x + r + 2,
        y2: pos.y + r + 2
      });
    }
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
      boxes.push({ x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2 });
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
              (b.name === lm.name && Math.hypot(b.baseX - pt.x, b.baseY - pt.y) < 36))
        );
        if (alreadyNear) continue;

        addSilhouette({
          id: lm.id || null,
          name: lm.name || '',
          iso2: this._detailIso2 || '',
          isAmbient: false,
          baseX: pt.x,
          baseY: pt.y,
          topX: pt.x,
          topY: pt.y - 42,
          x1: pt.x - 22,
          y1: pt.y - 42,
          x2: pt.x + 22,
          y2: pt.y + 8
        });
      }
    }
  }

  _findBlockingLandmarkBox(x1, y1, x2, y2) {
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) {
        return b;
      }
    }
    return null;
  }

  _getLandmarkSilhouette(lm, pt) {
    for (let i = 0; i < this._landmarkModelBoxes.length; i++) {
      const b = this._landmarkModelBoxes[i];
      if (b.isAmbient) continue;
      if (
        (lm.id && b.id === lm.id) ||
        (b.name === lm.name && Math.hypot(b.baseX - pt.x, b.baseY - pt.y) < 42)
      ) {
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
      topX: pt.x,
      topY: pt.y - 42,
      x1: pt.x - 22,
      y1: pt.y - 42,
      x2: pt.x + 22,
      y2: pt.y + 8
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
    const projected = [];
    for (const lm of ordered) {
      const pt = this.globe.projectLatLon(lm.lat, lm.lon);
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

      projected.push({
        lm,
        pt,
        alpha,
        isSel: isSameLandmark(lm, activeSelected),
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
      const shortName = truncateText(lm.name, 22);
      const labelText = `${style.icon} ${shortName}`;
      const textW = this._measureTracked(font, labelText, 0);

      const padX = isSel ? 9 : 7.5;
      const pillW = Math.ceil(textW + padX * 2);
      const pillH = isSel ? 23 : 21;

      const sil = this._getLandmarkSilhouette(lm, pt);
      const spread = declutterCompact ? 5 : 0;
      const gapX = pillPad + 5 + spread;
      const gapY = pillPad + 4 + spread;
      const silMidY = (sil.y1 + sil.y2) * 0.5;

      // Anchor landmark pills strictly clear of the 3D monument silhouette:
      // above the spire tip or cleanly offset laterally to left/right/below!
      const cAbove = { cx: sil.topX, cy: sil.y1 - pillH * 0.5 - gapY };
      const cRightAbove = { cx: sil.x2 + pillW * 0.5 + gapX, cy: sil.y1 + pillH * 0.5 - 2 };
      const cLeftAbove = { cx: sil.x1 - pillW * 0.5 - gapX, cy: sil.y1 + pillH * 0.5 - 2 };
      const cRight = { cx: sil.x2 + pillW * 0.5 + gapX, cy: silMidY };
      const cLeft = { cx: sil.x1 - pillW * 0.5 - gapX, cy: silMidY };
      const cRightBelow = { cx: sil.x2 + pillW * 0.5 + gapX, cy: sil.y2 + pillH * 0.5 + 2 };
      const cLeftBelow = { cx: sil.x1 - pillW * 0.5 - gapX, cy: sil.y2 + pillH * 0.5 + 2 };
      const cBelow = { cx: sil.baseX, cy: sil.y2 + pillH * 0.5 + gapY };
      const cAboveHigh = { cx: sil.topX, cy: sil.y1 - pillH * 1.5 - gapY - 4 };

      // Prioritize Left / Above / Below candidates whenever the monument sits near safeRect edges
      // so East-coast & top/bottom landmarks swing cleanly clear of the Dossier drawer & 3D spire!
      const nearRightEdge = sil.x2 + pillW + gapX + 6 > safeMaxX;
      const nearBottomEdge = sil.y2 + pillH + gapY + 6 > safeMaxY;
      const nearTopEdge = sil.y1 - pillH - gapY - 6 < safeMinY;
      let candidates;
      if (nearRightEdge && nearBottomEdge) {
        candidates = [cAbove, cLeftAbove, cLeft, cAboveHigh, cLeftBelow, cRightAbove];
      } else if (nearRightEdge) {
        candidates = [cAbove, cLeftAbove, cLeft, cLeftBelow, cBelow, cAboveHigh, cRightAbove];
      } else if (nearTopEdge) {
        candidates = [cRightAbove, cLeftAbove, cRight, cLeft, cBelow, cRightBelow, cLeftBelow];
      } else if (nearBottomEdge) {
        candidates = [cAbove, cRightAbove, cLeftAbove, cLeft, cRight, cAboveHigh];
      } else {
        candidates = [cAbove, cRightAbove, cLeftAbove, cRight, cLeft, cRightBelow, cLeftBelow, cBelow, cAboveHigh];
      }

      // Add cleanly safe-rect-clamped fallback candidates strictly outside silhouette before dropping a pill
      if (safeMaxX - safeMinX >= pillW + 4 && safeMaxY - safeMinY >= pillH + 4) {
        const clampedCx = clamp(sil.topX, safeMinX + pillW * 0.5 + 2, safeMaxX - pillW * 0.5 - 2);
        const clampedCyUp = clamp(
          sil.y1 - pillH * 0.5 - gapY,
          safeMinY + pillH * 0.5 + 2,
          safeMaxY - pillH * 0.5 - 2
        );
        const clampedCyDn = clamp(
          sil.y2 + pillH * 0.5 + gapY,
          safeMinY + pillH * 0.5 + 2,
          safeMaxY - pillH * 0.5 - 2
        );
        if (Math.abs(clampedCx - sil.topX) <= pillW * 0.78 + 32) {
          candidates.push({ cx: clampedCx, cy: clampedCyUp }, { cx: clampedCx, cy: clampedCyDn });
        }
      }

      let placedRect = null;
      for (const cand of candidates) {
        const x1 = cand.cx - pillW * 0.5;
        const y1 = cand.cy - pillH * 0.5;
        const x2 = cand.cx + pillW * 0.5;
        const y2 = cand.cy + pillH * 0.5;
        if (this._tryReserveBox(boxes, x1, y1, x2, y2, pillPad, 12)) {
          placedRect = { x1, y1, x2, y2, cx: cand.cx, cy: cand.cy };
          break;
        }
      }
      if (!placedRect) continue;

      drawnPinPts.push(pt);
      if (!isSel && !isHov) {
        nonSelectedDrawn += 1;
      }

      const { x1, y1, x2, y2, cx, cy } = placedRect;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Delicate glowing hairline tether anchored to monument tip/flank/base (never slashing across 3D model)
      let originX = sil.baseX;
      let originY = sil.baseY;
      if (y2 <= sil.y1) {
        originX = sil.topX;
        originY = sil.y1 + 3;
      } else if (x1 >= sil.x2) {
        originX = sil.x2 - 4;
        originY = clamp(cy, sil.y1 + 6, sil.baseY);
      } else if (x2 <= sil.x1) {
        originX = sil.x1 + 4;
        originY = clamp(cy, sil.y1 + 6, sil.baseY);
      } else if (y1 >= sil.y2) {
        originX = sil.baseX;
        originY = sil.baseY + 2;
      }
      const tetherX = clamp(originX, x1 + 6, x2 - 6);
      const tetherY = clamp(originY, y1 + 4, y2 - 4);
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
        y2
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
      const w = this._measureTracked(f.font, f.displayText, f.tracking);
      const h = f.fontSize + 3;
      const halfW = (w * f.cosA + h * f.sinA) * 0.5;
      const halfH = (w * f.sinA + h * f.cosA) * 0.5;
      const ux = f.cosR * (w * 0.5);
      const uy = f.sinR * (w * 0.5);
      const vx = -f.sinR * (h * 0.5);
      const vy = f.cosR * (h * 0.5);

      // 5. Try placement (subtle ±9px vertical fallback only for iconic features, strictly inside Earth disc & safeRect)
      const yOffsets = f.priority >= 8 ? PHYS_Y_OFFSETS_MAJOR : PHYS_Y_OFFSETS_EXACT;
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

      // 6. National Geographic Cartographic Ink Rendering
      const fillStyle = f.isWater
        ? `rgba(202, 234, 255, ${finalAlpha.toFixed(3)})`
        : `rgba(226, 203, 158, ${finalAlpha.toFixed(3)})`;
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

  _renderCountryLabel(c, { priority, dist, camera, boxes, showCapital, dimmed }) {
    const pt = this.globe.projectLatLon(c.lat, c.lon);
    if (!pt.visible) return false;

    const hDot = computeHorizonDot(c.unit, camera);
    const horizonAlpha =
      priority === 'selected'
        ? smoothstep(0.04, 0.20, hDot)
        : smoothstep(0.08, 0.30, hDot);
    if (horizonAlpha < 0.05) return false;

    const isLarge = c.area > 1500000;
    let fontSize;
    let font;
    let fillColor;
    let strokeColor;
    let strokeWidth;
    let pad;

    if (priority === 'selected') {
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
    const textW = this._measureTracked(font, labelText, 0);
    const textH = fontSize + 3;

    // For enclave callout microstates (VA, SM, MC, LI, AD), anchor text cleanly beside the
    // offset callout jewel disc (in the same open direction) instead of stacking over the host capital!
    const callPos =
      c.isMicrostate && typeof this.globe?.getMicrostateCalloutScreenPos === 'function'
        ? this.globe.getMicrostateCalloutScreenPos(c)
        : null;
    const useEnclaveCalloutAnchor = Boolean(callPos && callPos.isCallout && callPos.visible);

    let drawX = pt.x;
    let drawY = pt.y;
    let usedOffset = false;

    if (useEnclaveCalloutAnchor) {
      const sideSign = callPos.ox < -4 ? -1 : callPos.ox > 4 ? 1 : 0;
      const vSign = callPos.oy < -4 ? -1 : callPos.oy > 4 ? 1 : 0;
      const enclaveOffsets = [
        sideSign !== 0
          ? { cx: callPos.x + sideSign * (textW * 0.5 + 12), cy: callPos.y + vSign * 2 }
          : { cx: callPos.x, cy: callPos.y + (vSign || 1) * (textH * 0.5 + 12) },
        { cx: callPos.x - textW * 0.5 - 12, cy: callPos.y },
        { cx: callPos.x + textW * 0.5 + 12, cy: callPos.y },
        { cx: callPos.x, cy: callPos.y + textH * 0.5 + 12 },
        { cx: callPos.x, cy: callPos.y - textH * 0.5 - 12 }
      ];
      let foundEnclave = false;
      for (const off of enclaveOffsets) {
        if (
          this._tryReserveBox(
            boxes,
            off.cx - textW * 0.5,
            off.cy - textH * 0.5,
            off.cx + textW * 0.5,
            off.cy + textH * 0.5,
            3,
            10
          )
        ) {
          drawX = off.cx;
          drawY = off.cy;
          foundEnclave = true;
          break;
        }
      }
      if (!foundEnclave) return false;
    } else {
      // Multi-anchor placement for non-enclave microstates when zoomed in
      const primaryPlaced = this._tryReserveBox(
        boxes,
        drawX - textW * 0.5,
        drawY - textH * 0.5,
        drawX + textW * 0.5,
        drawY + textH * 0.5,
        pad,
        10
      );

      if (!primaryPlaced) {
        if (c.isMicrostate && (priority !== 'normal' || dist < 18.5)) {
          const offsets = [
            { cx: pt.x - textW * 0.5 - 10, cy: pt.y - 3 },
            { cx: pt.x - textW * 0.5 - 8, cy: pt.y - 14 },
            { cx: pt.x - textW * 0.5 - 8, cy: pt.y + 13 },
            { cx: pt.x + textW * 0.5 + 10, cy: pt.y - 12 },
            { cx: pt.x, cy: pt.y - 16 },
            { cx: pt.x, cy: pt.y + 16 }
          ];
          let found = false;
          for (const off of offsets) {
            if (
              this._tryReserveBox(
                boxes,
                off.cx - textW * 0.5,
                off.cy - textH * 0.5,
                off.cx + textW * 0.5,
                off.cy + textH * 0.5,
                3,
                10
              )
            ) {
              drawX = off.cx;
              drawY = off.cy;
              usedOffset = true;
              found = true;
              break;
            }
          }
          if (!found) return false;
        } else if (priority === 'selected' || priority === 'hovered') {
          // If a 3D monument sits right on the country centroid, step the active title cleanly clear
          const blockingModel = this._findBlockingLandmarkBox(
            pt.x - textW * 0.5 - pad,
            pt.y - textH * 0.5 - pad,
            pt.x + textW * 0.5 + pad,
            pt.y + textH * 0.5 + pad
          );
          const stepOffsets = blockingModel
            ? [
                { cx: pt.x, cy: blockingModel.y2 + textH * 0.5 + pad + 4 },
                { cx: pt.x, cy: blockingModel.y1 - textH * 0.5 - pad - 4 },
                { cx: blockingModel.x1 - textW * 0.5 - pad - 4, cy: pt.y },
                { cx: blockingModel.x2 + textW * 0.5 + pad + 4, cy: pt.y },
                { cx: pt.x, cy: pt.y + 34 },
                { cx: pt.x, cy: pt.y - 44 }
              ]
            : [
                { cx: pt.x, cy: pt.y + 24 },
                { cx: pt.x, cy: pt.y - 24 },
                { cx: pt.x - textW * 0.5 - 16, cy: pt.y },
                { cx: pt.x + textW * 0.5 + 16, cy: pt.y }
              ];
          let foundStep = false;
          for (const off of stepOffsets) {
            if (
              this._tryReserveBox(
                boxes,
                off.cx - textW * 0.5,
                off.cy - textH * 0.5,
                off.cx + textW * 0.5,
                off.cy + textH * 0.5,
                pad,
                10
              )
            ) {
              drawX = off.cx;
              drawY = off.cy;
              foundStep = true;
              break;
            }
          }
          if (!foundStep) return false;
        } else {
          return false;
        }
      }
    }

    const x1 = drawX - textW * 0.5;
    const y2 = drawY + textH * 0.5;

    // Delicate 1px leader tick when a microstate label cleanly shifts away from an adjacent capital
    if (usedOffset) {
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
    if (priority === 'selected') {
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
    // Skip duplicate identical capital text for city-states (e.g., Vatican City / Monaco / Singapore)
    const isSameAsCountry =
      c.capital && c.capital.trim().toLowerCase() === c.name.trim().toLowerCase();
    if (showCapital && c.capital && !isSameAsCountry) {
      this._renderCapitalLabel(c, { x: drawX, y: drawY }, y2, { priority, camera, boxes, horizonAlpha });
    }

    return true;
  }

  _renderCapitalLabel(c, countryScreenPt, countryBottomY, { priority, camera, boxes, horizonAlpha }) {
    const capPt = this.globe.projectLatLon(c.capitalLat, c.capitalLon);
    if (!capPt.visible) return;

    const capDot = computeHorizonDot(c.capUnit, camera);
    const alpha =
      (priority === 'selected' ? 0.94 : 0.78) *
      Math.min(horizonAlpha, smoothstep(0.06, 0.28, capDot));
    if (alpha < 0.08) return;

    const capFontSize = priority === 'selected' ? 10.5 : 9.8;
    const capFont = `500 ${capFontSize}px ${FONT_SANS}`;
    const capText = c.capital;
    const capW = this._measureTracked(capFont, capText, 0);

    // If capital sits right on top of country centroid (e.g., compact nations),
    // tuck the diamond + capital cleanly beneath the country name so they never collide!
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

    // Check if the geographic capital point sits inside/against a sculpted 3D monument silhouette
    // (e.g., Paris right on Eiffel Tower, Cairo on Pyramids, Rome on Colosseum)
    const blockingModel = this._findBlockingLandmarkBox(
      capPt.x - diamondSize - 6,
      capPt.y - halfH - 4,
      capPt.x + diamondSize + 6,
      capPt.y + halfH + 4
    );

    const trySteppedAroundModel = (obs) => {
      const gap = 6;
      const baseCy = clamp(capPt.y, obs.y1 + halfH, obs.y2);
      // Prefer Below / Right / Left of the monument base so the upper spire zone stays clear for the landmark pill!
      const stepped = [
        // Below monument base
        {
          startX: capPt.x - totalW * 0.5,
          cy: obs.y2 + halfH + gap
        },
        // Right of monument base
        {
          startX: obs.x2 + gap,
          cy: baseCy
        },
        // Left of monument base
        {
          startX: obs.x1 - gap - totalW,
          cy: baseCy
        },
        // Right-below monument
        {
          startX: obs.x2 + gap,
          cy: obs.y2 + halfH + 4
        },
        // Left-below monument
        {
          startX: obs.x1 - gap - totalW,
          cy: obs.y2 + halfH + 4
        },
        // Above monument tip (last resort)
        {
          startX: capPt.x - totalW * 0.5,
          cy: obs.y1 - halfH - gap
        }
      ];

      for (const s of stepped) {
        const bx1 = s.startX;
        const by1 = s.cy - halfH;
        const bx2 = s.startX + totalW;
        const by2 = s.cy + halfH;
        if (this._tryReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) {
          this._drawCapitalDiamond(s.startX + diamondSize, s.cy, diamondSize, diamondFill, strokeStyle);
          this._drawTrackedText(
            capText,
            s.startX + diamondSize * 2 + 5 + capW * 0.5,
            s.cy,
            capFont,
            0,
            fillStyle,
            strokeStyle,
            3.0
          );
          return true;
        }
      }
      return false;
    };

    if (closeToCentroid && !blockingModel) {
      const cy = countryBottomY + (priority === 'selected' ? 10.5 : 8.5);
      const startX = countryScreenPt.x - totalW * 0.5;
      const bx1 = startX;
      const by1 = cy - halfH;
      const bx2 = startX + totalW;
      const by2 = cy + halfH;

      if (this._tryReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) {
        this._drawCapitalDiamond(startX + diamondSize, cy, diamondSize, diamondFill, strokeStyle);
        this._drawTrackedText(
          capText,
          startX + diamondSize * 2 + 5 + capW * 0.5,
          cy,
          capFont,
          0,
          fillStyle,
          strokeStyle,
          3.0
        );
        return;
      }

      // If tucked-below collided with a 3D monument silhouette, step cleanly clear of that monument
      const nearObs = this._findBlockingLandmarkBox(bx1 - 3, by1 - 3, bx2 + 3, by2 + 3);
      if (nearObs && trySteppedAroundModel(nearObs)) return;
      return;
    }

    if (blockingModel) {
      trySteppedAroundModel(blockingModel);
      return;
    }

    // Multi-anchor placement around true geographic capital diamond (Right -> Left -> Below -> Above)
    const anchors = [
      // Right of diamond
      {
        labelX: capPt.x + diamondSize + 5 + capW * 0.5,
        labelY: capPt.y,
        bx1: capPt.x - diamondSize - 1,
        by1: capPt.y - halfH,
        bx2: capPt.x + diamondSize + 5 + capW,
        by2: capPt.y + halfH
      },
      // Left of diamond
      {
        labelX: capPt.x - diamondSize - 5 - capW * 0.5,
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
        bx1: capPt.x - capW * 0.5,
        by1: capPt.y - diamondSize,
        bx2: capPt.x + capW * 0.5,
        by2: capPt.y + diamondSize + capFontSize + 4
      },
      // Above diamond
      {
        labelX: capPt.x,
        labelY: capPt.y - diamondSize - halfH - 3,
        bx1: capPt.x - capW * 0.5,
        by1: capPt.y - diamondSize - capFontSize - 4,
        bx2: capPt.x + capW * 0.5,
        by2: capPt.y + diamondSize
      }
    ];

    for (const a of anchors) {
      if (this._tryReserveBox(boxes, a.bx1, a.by1, a.bx2, a.by2, 3, 10)) {
        this._drawCapitalDiamond(capPt.x, capPt.y, diamondSize, diamondFill, strokeStyle);
        this._drawTrackedText(capText, a.labelX, a.labelY, capFont, 0, fillStyle, strokeStyle, 3.0);
        return;
      }
    }

    // If all tight anchors clipped a nearby 3D monument (e.g., Tokyo beside ambient Mt. Fuji), step clear
    const nearbyObs = this._findBlockingLandmarkBox(
      capPt.x - totalW,
      capPt.y - 24,
      capPt.x + totalW,
      capPt.y + 24
    );
    if (nearbyObs) {
      trySteppedAroundModel(nearbyObs);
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
    this._landmarkModelBoxes = [];
    this._enclavePearlBoxes = [];
    this._explicitSafeRect = null;
    this._frameSafeRect = null;
    this._detailStates = [];
    this._detailLandmarks = [];
    this._tzOceanSlots = null;
  }
}

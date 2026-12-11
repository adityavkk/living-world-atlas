import * as THREE from 'three';
import {
  GLOBE_RADIUS,
  latLonToVec3,
  vec3ToLatLon,
  haversineKm,
  compassBearing
} from '../globe/globe-engine.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const EARTH_MEAN_RADIUS_KM = 6371;
const MAX_LAT_DEG = 83;
const COAST_GLIDE_DURATION_SEC = 0.6;

// Pre-allocated spiral search tables for coastline snag rescue (0.06..1.6 deg) & inland -> Ship harbor lookup
const WATER_SEARCH_PRIMARY_RADII = [
  0.06, 0.12, 0.18, 0.34, 0.55, 0.85, 1.2, 1.6, 2.3, 3.2, 4.2, 5.5, 7.0, 8.8, 10.8, 12.5, 14.0
];
const WATER_SEARCH_FALLBACK_RADII = [16.5, 19.5, 23.0, 27.0];
const WATER_SEARCH_AZIMUTHS_16 = new Float64Array(16);
const WATER_SEARCH_AZIMUTHS_24 = new Float64Array(24);
for (let i = 0; i < 16; i++) WATER_SEARCH_AZIMUTHS_16[i] = (i * 360) / 16;
for (let i = 0; i < 24; i++) WATER_SEARCH_AZIMUTHS_24[i] = (i * 360) / 24;

// Gentle forward grazing probe offsets (|offset| <= 56 deg): ship slides smoothly along
// angled coastlines without ever forcing U-turns or rogue shoreline auto-sailing on head-on bays.
const PROBE_OFFSETS_RIGHT = [12, -12, 24, -24, 36, -36, 48, -48, 56, -56];
const PROBE_OFFSETS_LEFT = [-12, 12, -24, 24, -36, 36, -48, 48, -56, 56];
const MAX_COAST_GLIDE_YAW_DEG_PER_SEC = 14;
const MAX_COAST_PASSIVE_DEFLECTION_DEG = 26;
const MAX_COAST_PASSIVE_PROBE_DEG = 56;

export const DEFAULT_SPAWN = Object.freeze({
  lat: 36.4,
  lon: -9.8,
  headingDeg: 108,
  craft: 'ship'
});

export const CRAFT_PROFILES = Object.freeze({
  ship: Object.freeze({
    id: 'ship',
    name: 'Sailing Caravel',
    defaultAltitude: 0.025,
    minAltitude: 0.025,
    maxAltitude: 0.025,
    cruiseSpeedDeg: 2.6,
    cruiseDegPerSec: 2.6,
    boostSpeedDeg: 3.8,
    boostDegPerSec: 3.8,
    reverseSpeedDeg: -0.9,
    turnRateDeg: 92,
    ktPerDegPerSec: 4.6
  }),
  balloon: Object.freeze({
    id: 'balloon',
    name: 'Hot-Air Balloon',
    defaultAltitude: 0.21,
    minAltitude: 0.14,
    maxAltitude: 0.34,
    minCruiseSpeedDeg: 2.4,
    cruiseDegPerSec: 2.4,
    maxCruiseSpeedDeg: 3.3,
    maxHighAltDegPerSec: 3.3,
    boostSpeedDeg: 3.9,
    boostDegPerSec: 3.9,
    reverseSpeedDeg: -1.0,
    turnRateDeg: 78,
    climbRate: 0.12,
    windDriftDeg: 0.55,
    ktPerDegPerSec: 5.2
  }),
  plane: Object.freeze({
    id: 'plane',
    name: 'Explorer Seaplane',
    defaultAltitude: 0.26,
    minAltitude: 0.22,
    maxAltitude: 0.38,
    anchoredAltitude: 0.045,
    cruiseSpeedDeg: 6.8,
    cruiseDegPerSec: 6.8,
    boostSpeedDeg: 10.2,
    boostDegPerSec: 10.2,
    slowApproachSpeedDeg: 3.2,
    minGlideSpeedDeg: 1.9,
    turnRateDeg: 115,
    climbRate: 0.16,
    maxBankRad: 0.56,
    ktPerDegPerSec: 16.5
  }),
  satellite: Object.freeze({
    id: 'satellite',
    name: 'Orbital Satellite',
    defaultAltitude: 1.15,
    minAltitude: 0.90,
    maxAltitude: 1.45,
    cruiseSpeedDeg: 11.5,
    cruiseDegPerSec: 11.5,
    boostSpeedDeg: 18.0,
    boostDegPerSec: 18.0,
    reverseSpeedDeg: -6.0,
    turnRateDeg: 95,
    climbRate: 0.30,
    orbitDriftDeg: 0.65,
    ktPerDegPerSec: 1200
  })
});

export function normalizeCraft(craftId, fallback = DEFAULT_SPAWN.craft) {
  const id = typeof craftId === 'string' ? craftId.trim().toLowerCase() : '';
  if (id && CRAFT_PROFILES[id]) return id;
  const fb = typeof fallback === 'string' ? fallback.trim().toLowerCase() : '';
  return fb && CRAFT_PROFILES[fb] ? fb : DEFAULT_SPAWN.craft;
}

function buildPolylineChannel(spec) {
  const pts = spec.points.map((pt) => Object.freeze([pt[0], pt[1]]));
  let polyLatMin = 90;
  let polyLatMax = -90;
  let polyLonMin = 180;
  let polyLonMax = -180;
  for (let i = 0; i < pts.length; i++) {
    const la = pts[i][0];
    const lo = pts[i][1];
    if (la < polyLatMin) polyLatMin = la;
    if (la > polyLatMax) polyLatMax = la;
    if (lo < polyLonMin) polyLonMin = lo;
    if (lo > polyLonMax) polyLonMax = lo;
  }
  const midLat = (polyLatMin + polyLatMax) * 0.5;
  const cosLat = Math.cos(midLat * DEG2RAD);
  const segCount = Math.max(0, pts.length - 1);
  const segLens = new Float64Array(segCount);
  const cumLens = new Float64Array(pts.length);
  let totalLen = 0;
  for (let i = 0; i < segCount; i++) {
    const vx = wrapDeltaLon(pts[i + 1][1], pts[i][1]) * cosLat;
    const vy = pts[i + 1][0] - pts[i][0];
    const len = Math.hypot(vx, vy);
    segLens[i] = len;
    totalLen += len;
    cumLens[i + 1] = totalLen;
  }
  return Object.freeze({
    id: spec.id,
    name: spec.name,
    type: 'polyline',
    points: Object.freeze(pts),
    halfWidthDeg: spec.halfWidthDeg,
    widthDeg: spec.halfWidthDeg,
    cosLat,
    polyLatMin,
    polyLatMax,
    polyLonMin,
    polyLonMax,
    segLens,
    cumLens,
    totalLen,
    waterOverride: Boolean(spec.waterOverride),
    refinedChannel: Boolean(spec.refinedChannel),
    bankBbox: spec.bankBbox ? Object.freeze({ ...spec.bankBbox }) : null
  });
}

/**
 * Artificial sea-level canals that cut through solid Natural Earth 50m land polygons.
 * ONLY these 2 razor-thin polylines override 50m land to water.
 */
export const CANAL_WATER_OVERRIDES = Object.freeze([
  buildPolylineChannel({
    id: 'suez',
    name: 'Suez Canal & Gulf of Suez',
    points: [
      [31.26, 32.31],
      [30.85, 32.32],
      [30.58, 32.32],
      [30.33, 32.37],
      [29.92, 32.56]
    ],
    halfWidthDeg: 0.024,
    waterOverride: true,
    refinedChannel: false
  }),
  buildPolylineChannel({
    id: 'panama',
    name: 'Panama Canal',
    points: [
      [9.38, -79.935],
      [9.27, -79.92],
      [9.16, -79.84],
      [9.11, -79.70],
      [9.03, -79.64],
      [8.95, -79.58],
      [8.89, -79.555]
    ],
    halfWidthDeg: 0.022,
    waterOverride: true,
    refinedChannel: false
  })
]);

/**
 * High-resolution shore refinement where Natural Earth 50m polygons simplified narrow
 * natural strait banks too coarsely (Bosphorus & Dardanelles). Inside each bankBbox,
 * ONLY points within halfWidthDeg of the true channel centerline are navigable water.
 */
export const REFINED_STRAIT_BANKS = Object.freeze([
  buildPolylineChannel({
    id: 'bosphorus',
    name: 'Bosphorus Strait',
    points: [
      [41.235, 29.115],
      [41.18, 29.075],
      [41.12, 29.065],
      [41.075, 29.05],
      [41.048, 29.035],
      [41.036, 29.005],
      [41.020, 28.994],
      [41.005, 28.996],
      [40.975, 28.990]
    ],
    halfWidthDeg: 0.012,
    waterOverride: false,
    refinedChannel: true,
    bankBbox: { latMin: 40.98, latMax: 41.23, lonMin: 28.94, lonMax: 29.16 }
  }),
  buildPolylineChannel({
    id: 'dardanelles',
    name: 'Dardanelles Strait',
    points: [
      [40.435, 26.735],
      [40.392, 26.695],
      [40.34, 26.64],
      [40.25, 26.525],
      [40.15, 26.392],
      [40.06, 26.28],
      [40.025, 26.17]
    ],
    halfWidthDeg: 0.015,
    waterOverride: false,
    refinedChannel: true,
    bankBbox: { latMin: 40.00, latMax: 40.43, lonMin: 26.18, lonMax: 26.74 }
  })
]);

/**
 * Tiny 50m headland precision masks for famous coastal towns sitting ~1-2 km outside
 * simplified 50m polygon vertices. Open strait waters remain completely clear.
 */
export const HEADLAND_LAND_MASKS = Object.freeze([
  Object.freeze({ id: 'tarifa', latMin: 36.006, latMax: 36.05, lonMin: -5.66, lonMax: -5.54 }),
  Object.freeze({ id: 'gibraltar_rock', latMin: 36.108, latMax: 36.165, lonMin: -5.365, lonMax: -5.335 }),
  Object.freeze({ id: 'bandar_abbas', latMin: 27.172, latMax: 27.21, lonMin: 56.20, lonMax: 56.34 })
]);

// Combined narrow waterways that receive automatic nautical canal/strait pilotage
const NARROW_PILOTAGE_CHANNELS = Object.freeze([
  CANAL_WATER_OVERRIDES[0],
  CANAL_WATER_OVERRIDES[1],
  REFINED_STRAIT_BANKS[0],
  REFINED_STRAIT_BANKS[1]
]);

/**
 * Named maritime straits & canals for HUD identification and pilotage.
 * ONLY Suez Canal and Panama Canal have `waterOverride: true`; all natural straits
 * defer to Natural Earth 50m ocean polygons (with tight refined banks on Bosphorus & Dardanelles).
 */
export const MARITIME_STRAITS = Object.freeze([
  Object.freeze({
    id: 'gibraltar',
    name: 'Strait of Gibraltar',
    type: 'point',
    lat: 35.94,
    lon: -5.6,
    radiusDeg: 0.42,
    cosLat: Math.cos(35.94 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  CANAL_WATER_OVERRIDES[0],
  CANAL_WATER_OVERRIDES[1],
  REFINED_STRAIT_BANKS[0],
  Object.freeze({
    id: 'sea_of_marmara',
    name: 'Sea of Marmara',
    type: 'segment',
    lat1: 40.82,
    lon1: 28.74,
    lat2: 40.58,
    lon2: 27.32,
    halfWidthDeg: 0.24,
    widthDeg: 0.24,
    cosLat: Math.cos(40.70 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  REFINED_STRAIT_BANKS[1],
  Object.freeze({
    id: 'malacca',
    name: 'Strait of Malacca',
    type: 'segment',
    lat1: 5.5,
    lon1: 98.5,
    lat2: 1.2,
    lon2: 104.2,
    halfWidthDeg: 0.65,
    widthDeg: 0.65,
    cosLat: Math.cos(3.35 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'hormuz',
    name: 'Strait of Hormuz',
    type: 'point',
    lat: 26.58,
    lon: 56.25,
    radiusDeg: 0.65,
    cosLat: Math.cos(26.58 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'bab_el_mandeb',
    name: 'Bab el-Mandeb',
    type: 'point',
    lat: 12.6,
    lon: 43.3,
    radiusDeg: 0.65,
    cosLat: Math.cos(12.6 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'english_channel',
    name: 'English Channel',
    type: 'point',
    lat: 50.95,
    lon: 1.45,
    radiusDeg: 0.75,
    cosLat: Math.cos(50.95 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'danish_straits',
    name: 'Danish Straits & Kattegat',
    type: 'point',
    lat: 56.0,
    lon: 11.2,
    radiusDeg: 0.9,
    cosLat: Math.cos(56.0 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'bering',
    name: 'Bering Strait',
    type: 'point',
    lat: 65.7,
    lon: -168.9,
    radiusDeg: 1.0,
    cosLat: Math.cos(65.7 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'magellan',
    name: 'Strait of Magellan',
    type: 'segment',
    lat1: -52.5,
    lon1: -68.4,
    lat2: -53.5,
    lon2: -74.0,
    halfWidthDeg: 0.85,
    widthDeg: 0.85,
    cosLat: Math.cos(-53.0 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'torres',
    name: 'Torres Strait',
    type: 'point',
    lat: -10.2,
    lon: 142.3,
    radiusDeg: 0.75,
    cosLat: Math.cos(-10.2 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  }),
  Object.freeze({
    id: 'cook',
    name: 'Cook Strait',
    type: 'point',
    lat: -41.25,
    lon: 174.45,
    radiusDeg: 0.65,
    cosLat: Math.cos(-41.25 * DEG2RAD),
    waterOverride: false,
    refinedChannel: false
  })
]);

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function wrapDeg(deg) {
  if (deg >= 0 && deg < 360) return deg;
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

function wrapLon(lon) {
  if (lon >= -180 && lon < 180) return lon;
  let l = ((lon + 180) % 360 + 360) % 360 - 180;
  if (l === 180) l = -180;
  return l;
}

function wrapDeltaLon(lonA, lonB) {
  let d = lonA - lonB;
  if (d > 180) d -= 360;
  else if (d < -180) d += 360;
  return d;
}

function shortestAngleDeg(fromDeg, toDeg) {
  let d = (toDeg - fromDeg) % 360;
  if (d > 180) d -= 360;
  else if (d < -180) d += 360;
  return d;
}

/**
 * Allocation-free spherical-to-Cartesian matching globe-engine.js latLonToVec3 exactly.
 */
function latLonToVec3Into(lat, lon, radius, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return out.set(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
}

/**
 * Allocation-free Cartesian-to-spherical matching globe-engine.js vec3ToLatLon exactly.
 */
function vec3ToLatLonInto(v, out) {
  const r = v.length() || 1;
  out.lat = Math.asin(clamp(v.y / r, -1, 1)) * RAD2DEG;
  out.lon = Math.atan2(-v.z, v.x) * RAD2DEG;
  return out;
}

/**
 * Allocation-free initial great-circle bearing in degrees [0, 360),
 * matching globe-engine.js compassBearing(lat1, lon1, lat2, lon2).degrees.
 */
function bearingDegFast(lat1, lon1, lat2, lon2) {
  const phi1 = lat1 * DEG2RAD;
  const phi2 = lat2 * DEG2RAD;
  const dLambda = (lon2 - lon1) * DEG2RAD;
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  return wrapDeg(Math.atan2(y, x) * RAD2DEG);
}

/**
 * Build local spherical tangent frame at unit vector `up` (zero allocations).
 */
function buildTangentFrame(up, outEast, outNorth) {
  const ex = up.z;
  const ez = -up.x;
  const eLen = Math.hypot(ex, ez);
  if (eLen > 1e-5) {
    outEast.set(ex / eLen, 0, ez / eLen);
  } else {
    outEast.set(0, 0, -1);
  }
  outNorth.crossVectors(up, outEast).normalize();
}

/**
 * Fast allocation-free test: true if (lat, lon) lies within `maxDistDeg` of polyline channel `ch`.
 */
function isWithinPolylineChannel(lat, lon, ch, maxDistDeg = ch.halfWidthDeg) {
  if (lat < ch.polyLatMin - maxDistDeg || lat > ch.polyLatMax + maxDistDeg) return false;
  const lonMargin = maxDistDeg / Math.max(ch.cosLat, 0.15);
  if (lon < ch.polyLonMin - lonMargin || lon > ch.polyLonMax + lonMargin) return false;

  const pts = ch.points;
  const maxDistSq = maxDistDeg * maxDistDeg;
  const cosLat = ch.cosLat;
  for (let i = 0; i < pts.length - 1; i++) {
    const lat1 = pts[i][0];
    const lon1 = pts[i][1];
    const lat2 = pts[i + 1][0];
    const lon2 = pts[i + 1][1];
    const px = wrapDeltaLon(lon, lon1) * cosLat;
    const py = lat - lat1;
    const vx = wrapDeltaLon(lon2, lon1) * cosLat;
    const vy = lat2 - lat1;
    const vLenSq = vx * vx + vy * vy;
    const t = vLenSq > 1e-12 ? clamp((px * vx + py * vy) / vLenSq, 0, 1) : 0;
    const dx = px - vx * t;
    const dy = py - vy * t;
    if (dx * dx + dy * dy <= maxDistSq) return true;
  }
  return false;
}

/**
 * Evaluate a point along polyline channel `ch` at arc-length `targetS` (in cosLat-scaled deg),
 * extrapolating linearly past the endpoints for smooth mouth entry/exit guidance.
 */
function evalPolylineAtArcInto(ch, targetS, out) {
  const pts = ch.points;
  const segCount = ch.segLens.length;
  if (segCount === 0) {
    out.lat = pts[0][0];
    out.lon = pts[0][1];
    return out;
  }
  if (targetS <= 0) {
    const len0 = ch.segLens[0] || 1e-6;
    const frac = targetS / len0;
    out.lat = pts[0][0] + (pts[1][0] - pts[0][0]) * frac;
    out.lon = wrapLon(pts[0][1] + wrapDeltaLon(pts[1][1], pts[0][1]) * frac);
    return out;
  }
  if (targetS >= ch.totalLen) {
    const last = segCount - 1;
    const lenL = ch.segLens[last] || 1e-6;
    const extraFrac = (targetS - ch.totalLen) / lenL;
    out.lat = pts[last + 1][0] + (pts[last + 1][0] - pts[last][0]) * extraFrac;
    out.lon = wrapLon(
      pts[last + 1][1] + wrapDeltaLon(pts[last + 1][1], pts[last][1]) * extraFrac
    );
    return out;
  }
  for (let i = 0; i < segCount; i++) {
    const s0 = ch.cumLens[i];
    const s1 = ch.cumLens[i + 1];
    if (targetS <= s1 || i === segCount - 1) {
      const segL = ch.segLens[i] || 1e-6;
      const t = clamp((targetS - s0) / segL, 0, 1);
      out.lat = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
      out.lon = wrapLon(pts[i][1] + wrapDeltaLon(pts[i + 1][1], pts[i][1]) * t);
      return out;
    }
  }
  out.lat = pts[segCount][0];
  out.lon = pts[segCount][1];
  return out;
}

function isInBox(lat, lon, box) {
  return lat >= box.latMin && lat <= box.latMax && lon >= box.lonMin && lon <= box.lonMax;
}

function isInHeadlandLandMask(lat, lon) {
  for (let i = 0; i < HEADLAND_LAND_MASKS.length; i++) {
    if (isInBox(lat, lon, HEADLAND_LAND_MASKS[i])) return true;
  }
  return false;
}

/**
 * Return the matching named strait/canal descriptor if (lat, lon) lies within navigable
 * strait/canal waters, else null. When `isWaterFn` is supplied, natural straits are only
 * reported on verified navigable water.
 */
export function getStraitAtLatLon(lat, lon, isWaterFn = null) {
  if (isInHeadlandLandMask(lat, lon)) return null;

  // Check refined strait banks first (Bosphorus / Dardanelles): strictly centerline-only inside box
  for (let i = 0; i < REFINED_STRAIT_BANKS.length; i++) {
    const bank = REFINED_STRAIT_BANKS[i];
    if (bank.bankBbox && isInBox(lat, lon, bank.bankBbox)) {
      return isWithinPolylineChannel(lat, lon, bank, bank.halfWidthDeg) ? bank : null;
    }
  }

  // Check artificial canal water overrides (Suez / Panama)
  for (let i = 0; i < CANAL_WATER_OVERRIDES.length; i++) {
    const canal = CANAL_WATER_OVERRIDES[i];
    if (isWithinPolylineChannel(lat, lon, canal, canal.halfWidthDeg)) {
      return canal;
    }
  }

  // Remaining natural straits: only report when on water (if checker provided)
  if (typeof isWaterFn === 'function' && !isWaterFn(lat, lon)) {
    return null;
  }

  for (let i = 0; i < MARITIME_STRAITS.length; i++) {
    const s = MARITIME_STRAITS[i];
    if (s.type === 'polyline') {
      if (isWithinPolylineChannel(lat, lon, s, s.halfWidthDeg)) {
        return s;
      }
    } else if (s.type === 'point') {
      const dLat = lat - s.lat;
      if (dLat > s.radiusDeg || dLat < -s.radiusDeg) continue;
      const dLon = wrapDeltaLon(lon, s.lon) * s.cosLat;
      if (dLat * dLat + dLon * dLon <= s.radiusDeg * s.radiusDeg) {
        return s;
      }
    } else {
      // Segment distance in local cos(lat)-scaled degree coordinates
      const px = wrapDeltaLon(lon, s.lon1) * s.cosLat;
      const py = lat - s.lat1;
      const vx = wrapDeltaLon(s.lon2, s.lon1) * s.cosLat;
      const vy = s.lat2 - s.lat1;
      const vLenSq = vx * vx + vy * vy;
      const t = vLenSq > 1e-9 ? clamp((px * vx + py * vy) / vLenSq, 0, 1) : 0;
      const dx = px - vx * t;
      const dy = py - vy * t;
      const halfW = s.halfWidthDeg ?? s.widthDeg;
      if (dx * dx + dy * dy <= halfW * halfW) {
        return s;
      }
    }
  }
  return null;
}

/**
 * True if (lat, lon) lies inside a named maritime strait or canal water corridor.
 */
export function isInStraitCorridor(lat, lon, isWaterFn = null) {
  return getStraitAtLatLon(lat, lon, isWaterFn) !== null;
}

/**
 * Sample realistic planetary atmospheric circulation wind bands at (lat, lon, elapsedSec).
 * Returns `{ dirDeg, speedKt, beltName, beltId }` where `dirDeg` is compass bearing
 * the wind blows TOWARD in [0, 360). Pass optional `out` object for zero-GC hot loops.
 */
export function samplePlanetaryWind(lat, lon, elapsedSec = 0, out = null) {
  const target = out || { dirDeg: 0, speedKt: 0, beltName: '', beltId: '' };
  const absLat = Math.abs(lat);
  const rossbyWave = Math.sin(lon * 0.06 + elapsedSec * 0.04);
  const rossbySecondary = Math.cos(lon * 0.035 - elapsedSec * 0.025 + lat * 0.05);
  const rossbyDeg = rossbyWave * 14;

  let beltId = 'westerlies';
  let beltName = 'Prevailing Westerlies';
  let baseDirDeg = 90;
  let speedKt = 20;

  if (absLat < 6) {
    beltId = 'doldrums';
    beltName = 'Equatorial Doldrums';
    // Gentle variable westward breeze (6-10 kt)
    baseDirDeg = 270 + rossbySecondary * 18;
    speedKt = 8.0 + rossbyWave * 1.4 + rossbySecondary * 0.6;
    speedKt = clamp(speedKt, 6, 10);
  } else if (absLat < 30) {
    if (lat >= 0) {
      beltId = 'ne_trades';
      beltName = 'Northeast Trade Winds';
      baseDirDeg = 235;
    } else {
      beltId = 'se_trades';
      beltName = 'Southeast Trade Winds';
      baseDirDeg = 305;
    }
    // Strongest core near 14-22 deg latitude (14-22 kt)
    const core = 1 - Math.abs(absLat - 18) / 14;
    speedKt = 15.5 + clamp(core, 0, 1) * 4.5 + rossbyWave * 1.5 + rossbySecondary * 0.5;
    speedKt = clamp(speedKt, 14, 22);
  } else if (absLat < 36) {
    beltId = 'horse_latitudes';
    beltName = 'Horse Latitudes';
    // Calm swirling subtropical high-pressure ridge (8-12 kt)
    const ridgeSwirl = (lat >= 0 ? 155 : 25) + rossbySecondary * 38;
    baseDirDeg = ridgeSwirl;
    speedKt = 10.0 + rossbyWave * 1.4 + rossbySecondary * 0.6;
    speedKt = clamp(speedKt, 8, 12);
  } else if (absLat < 62) {
    if (lat <= -38 && lat >= -52) {
      beltId = 'roaring_forties';
      beltName = 'Roaring Forties';
      baseDirDeg = 96;
      speedKt = 26.5 + rossbyWave * 3.0 + rossbySecondary * 1.2;
      speedKt = clamp(speedKt, 22, 31);
    } else if (lat < -52 && lat >= -60) {
      beltId = 'furious_fifties';
      beltName = 'Furious Fifties';
      baseDirDeg = 93;
      speedKt = 28.5 + rossbyWave * 2.5 + rossbySecondary * 1.0;
      speedKt = clamp(speedKt, 24, 32);
    } else {
      beltId = 'westerlies';
      beltName = 'Prevailing Westerlies';
      baseDirDeg = lat >= 0 ? 84 : 98;
      const core = 1 - Math.abs(absLat - 48) / 16;
      speedKt = 20.5 + clamp(core, 0, 1) * 5.5 + rossbyWave * 2.2 + rossbySecondary * 1.0;
      speedKt = clamp(speedKt, 18, 30);
    }
  } else {
    beltId = 'polar_easterlies';
    beltName = 'Polar Easterlies';
    baseDirDeg = lat >= 0 ? 262 : 278;
    speedKt = 19.0 + rossbyWave * 3.2 + rossbySecondary * 1.2;
    speedKt = clamp(speedKt, 14, 24);
  }

  target.dirDeg = wrapDeg(baseDirDeg + rossbyDeg);
  target.speedKt = speedKt;
  target.beltName = beltName;
  target.beltId = beltId;
  return target;
}

export class VoyagePhysics {
  /**
   * @param {object|null} globeEngine GlobeEngine instance providing isOceanAtLatLon(lat, lon)
   * @param {object} [opts]
   */
  constructor(globeEngine, opts = {}) {
    const safeOpts = opts || {};
    this._globe = globeEngine || null;
    this._isWaterFn =
      typeof safeOpts.isWaterFn === 'function'
        ? safeOpts.isWaterFn
        : (lat, lon) =>
            this._globe && typeof this._globe.isOceanAtLatLon === 'function'
              ? Boolean(this._globe.isOceanAtLatLon(lat, lon))
              : true;
    this._onCoastGlide = typeof safeOpts.onCoastGlide === 'function' ? safeOpts.onCoastGlide : null;
    this._onAutopilotArrive =
      typeof safeOpts.onAutopilotArrive === 'function' ? safeOpts.onAutopilotArrive : null;
    this._onCraftChange = typeof safeOpts.onCraftChange === 'function' ? safeOpts.onCraftChange : null;

    this._elapsedSec = 0;

    // Pre-allocated scratch math vectors & objects (ZERO per-frame GC allocations)
    this._vPos = new THREE.Vector3();
    this._vUp = new THREE.Vector3();
    this._vEast = new THREE.Vector3();
    this._vNorth = new THREE.Vector3();
    this._vFwd = new THREE.Vector3();
    this._vRight = new THREE.Vector3();
    this._vVel = new THREE.Vector3();
    this._vWindDir = new THREE.Vector3();
    this._vNextPos = new THREE.Vector3();
    this._vNextFwd = new THREE.Vector3();
    this._vNextEast = new THREE.Vector3();
    this._vNextNorth = new THREE.Vector3();
    this._vMidPos = new THREE.Vector3();
    this._vGlideStart = new THREE.Vector3();
    this._vGlideEnd = new THREE.Vector3();
    this._vGlideCur = new THREE.Vector3();
    this._vGlideAxis = new THREE.Vector3();
    this._scratchLL = { lat: 0, lon: 0 };
    this._scratchMidLL = { lat: 0, lon: 0 };
    this._scratchCand = { lat: 0, lon: 0, headingDeg: 0 };
    this._scratchWater = { found: false, lat: 0, lon: 0 };
    this._scratchGuidePt = { lat: 0, lon: 0 };
    this._scratchGuide = {
      channel: null,
      closestLat: 0,
      closestLon: 0,
      distDeg: Infinity,
      arcPos: 0,
      totalLen: 0,
      forwardTangentDeg: 0,
      reverseTangentDeg: 0,
      forwardBearingDeg: 0,
      reverseBearingDeg: 0
    };

    // Internal kinematics state
    this._targetAltitude = CRAFT_PROFILES.ship.defaultAltitude;
    this._planeIdleTargetSpeed = CRAFT_PROFILES.plane.minGlideSpeedDeg;
    this._orbitalPaused = false;
    this._autopilotStuckSec = 0;
    this._autopilotPrevDistDeg = Infinity;
    this._smoothedActualSpeedDeg = 0;
    this._coastGlideBias = 0;
    this._coastGlideClearSec = 0;
    this._playerHeadingAnchor = null;

    // Pre-allocated coast-glide transition state (inland -> ship)
    this._coastGlide = {
      active: false,
      elapsed: 0,
      duration: COAST_GLIDE_DURATION_SEC,
      omega: 0,
      targetLat: DEFAULT_SPAWN.lat,
      targetLon: DEFAULT_SPAWN.lon,
      startAlt: 0.21,
      endAlt: CRAFT_PROFILES.ship.defaultAltitude,
      bearingDeg: DEFAULT_SPAWN.headingDeg
    };

    const rawCraft = safeOpts.craft ?? safeOpts.initialCraft;
    const initCraft = normalizeCraft(rawCraft, DEFAULT_SPAWN.craft);
    const rawLat = safeOpts.lat ?? safeOpts.initialLat;
    const initLat = Number.isFinite(rawLat)
      ? clamp(rawLat, -MAX_LAT_DEG, MAX_LAT_DEG)
      : DEFAULT_SPAWN.lat;
    const rawLon = safeOpts.lon ?? safeOpts.initialLon;
    const initLon = Number.isFinite(rawLon) ? wrapLon(rawLon) : DEFAULT_SPAWN.lon;
    const rawHeading = safeOpts.headingDeg ?? safeOpts.initialHeadingDeg;
    const initHeading = Number.isFinite(rawHeading)
      ? wrapDeg(rawHeading)
      : DEFAULT_SPAWN.headingDeg;
    const initAlt = CRAFT_PROFILES[initCraft].defaultAltitude;
    this._targetAltitude = initAlt;

    // Pre-allocated public craft state object (updated in place each step)
    this._state = {
      craft: initCraft,
      lat: initLat,
      lon: initLon,
      headingDeg: initHeading,
      headingRad: initHeading * DEG2RAD,
      altitude: initAlt,
      altitudeKm: this._computeAltitudeKm(initCraft, initAlt),
      worldRadius: GLOBE_RADIUS + initAlt,
      speedDegPerSec: 0,
      speedKt: 0,
      speedNorm: 0,
      turnRateDegPerSec: 0,
      bankAngleRad: 0,
      pitchAngleRad: 0,
      burnerIntensity: 0,
      sailFill: 0.5,
      windAlign: 0,
      wind: { dirDeg: 90, speedKt: 18, beltName: 'Prevailing Westerlies', beltId: 'westerlies' },
      anchored: false,
      boost: false,
      throttle: 0,
      isCoastalGlide: false,
      onWater: true,
      transitioningCoast: false,
      straitName: null,
      autopilot: {
        active: false,
        lat: 0,
        lon: 0,
        label: '',
        distDeg: 0,
        bearingDeg: 0
      },
      posVec3: new THREE.Vector3(),
      upVec3: new THREE.Vector3(),
      forwardVec3: new THREE.Vector3(),
      rightVec3: new THREE.Vector3()
    };

    // Pre-allocated return object for step()
    this._stepResult = {
      state: this._state,
      deltaKm: 0
    };

    // Pre-allocated callback payloads (reused only at infrequent events)
    this._syncDerivedState(0);
  }

  /**
   * True if (lat, lon) is navigable water for the Ship:
   * 1. Inside REFINED_STRAIT_BANKS (Bosphorus/Dardanelles): true ONLY within tight centerline.
   * 2. Inside HEADLAND_LAND_MASKS (Tarifa/Rock of Gibraltar/Bandar Abbas): false (dry land).
   * 3. Inside CANAL_WATER_OVERRIDES (Suez/Panama): true (artificial sea-level canals).
   * 4. Otherwise defer directly to the Natural Earth 50m polygon water check.
   */
  isNavigableWater(lat, lon) {
    for (let i = 0; i < REFINED_STRAIT_BANKS.length; i++) {
      const bank = REFINED_STRAIT_BANKS[i];
      if (bank.bankBbox && isInBox(lat, lon, bank.bankBbox)) {
        return isWithinPolylineChannel(lat, lon, bank, bank.halfWidthDeg);
      }
    }
    if (isInHeadlandLandMask(lat, lon)) return false;
    for (let i = 0; i < CANAL_WATER_OVERRIDES.length; i++) {
      const canal = CANAL_WATER_OVERRIDES[i];
      if (isWithinPolylineChannel(lat, lon, canal, canal.halfWidthDeg)) {
        return true;
      }
    }
    return Boolean(this._isWaterFn(lat, lon));
  }

  /**
   * Sample nautical centerline pilotage data when (lat, lon) lies inside or within
   * `halfWidthDeg + marginDeg` of one of the 4 tight polylines (Bosphorus, Dardanelles, Suez, Panama).
   * Zero-GC: mutates and returns `out` when matched, or `null` otherwise.
   */
  _sampleNarrowChannelGuide(lat, lon, out = this._scratchGuide, marginDeg = 0.038) {
    let bestChannel = null;
    let bestDistSq = Infinity;
    let bestSegIdx = 0;
    let bestT = 0;
    let bestLat = 0;
    let bestLon = 0;

    for (let c = 0; c < NARROW_PILOTAGE_CHANNELS.length; c++) {
      const ch = NARROW_PILOTAGE_CHANNELS[c];
      const maxR = ch.halfWidthDeg + marginDeg;
      if (lat < ch.polyLatMin - maxR || lat > ch.polyLatMax + maxR) continue;
      const lonMargin = maxR / Math.max(ch.cosLat, 0.15);
      if (lon < ch.polyLonMin - lonMargin || lon > ch.polyLonMax + lonMargin) continue;

      const pts = ch.points;
      const cosLat = ch.cosLat;
      const maxRSq = maxR * maxR;
      for (let i = 0; i < pts.length - 1; i++) {
        const lat1 = pts[i][0];
        const lon1 = pts[i][1];
        const lat2 = pts[i + 1][0];
        const lon2 = pts[i + 1][1];
        const px = wrapDeltaLon(lon, lon1) * cosLat;
        const py = lat - lat1;
        const vx = wrapDeltaLon(lon2, lon1) * cosLat;
        const vy = lat2 - lat1;
        const vLenSq = vx * vx + vy * vy;
        const t = vLenSq > 1e-12 ? clamp((px * vx + py * vy) / vLenSq, 0, 1) : 0;
        const dx = px - vx * t;
        const dy = py - vy * t;
        const dSq = dx * dx + dy * dy;
        if (dSq <= maxRSq && dSq < bestDistSq) {
          bestDistSq = dSq;
          bestChannel = ch;
          bestSegIdx = i;
          bestT = t;
          bestLat = lat1 + (lat2 - lat1) * t;
          bestLon = wrapLon(lon1 + wrapDeltaLon(lon2, lon1) * t);
        }
      }
    }

    if (!bestChannel) return null;

    const pts = bestChannel.points;
    const distDeg = Math.sqrt(bestDistSq);
    const arcPos = bestChannel.cumLens[bestSegIdx] + bestChannel.segLens[bestSegIdx] * bestT;
    const lookaheadArc = Math.max(0.022, bestChannel.halfWidthDeg * 1.35);

    const forwardTangentDeg = bearingDegFast(
      pts[bestSegIdx][0],
      pts[bestSegIdx][1],
      pts[bestSegIdx + 1][0],
      pts[bestSegIdx + 1][1]
    );
    const reverseTangentDeg = wrapDeg(forwardTangentDeg + 180);

    evalPolylineAtArcInto(bestChannel, arcPos + lookaheadArc, this._scratchGuidePt);
    const forwardBearingDeg = bearingDegFast(
      lat,
      lon,
      this._scratchGuidePt.lat,
      this._scratchGuidePt.lon
    );

    evalPolylineAtArcInto(bestChannel, arcPos - lookaheadArc, this._scratchGuidePt);
    const reverseBearingDeg = bearingDegFast(
      lat,
      lon,
      this._scratchGuidePt.lat,
      this._scratchGuidePt.lon
    );

    out.channel = bestChannel;
    out.closestLat = bestLat;
    out.closestLon = bestLon;
    out.distDeg = distDeg;
    out.arcPos = arcPos;
    out.totalLen = bestChannel.totalLen;
    out.forwardTangentDeg = forwardTangentDeg;
    out.reverseTangentDeg = reverseTangentDeg;
    out.forwardBearingDeg = forwardBearingDeg;
    out.reverseBearingDeg = reverseBearingDeg;
    return out;
  }

  /**
   * Returns current live craft state object.
   */
  getState() {
    return this._state;
  }

  /**
   * Anchor / land (true) or weigh anchor / take off (false).
   */
  setAnchored(anchored) {
    const next = Boolean(anchored);
    this._state.anchored = next;
    if (next) {
      this.clearAutopilot();
      this._playerHeadingAnchor = null;
      this._planeIdleTargetSpeed = 0;
    } else if (this._state.craft === 'plane') {
      this._targetAltitude = clamp(
        this._targetAltitude,
        CRAFT_PROFILES.plane.minAltitude,
        CRAFT_PROFILES.plane.maxAltitude
      );
      if (this._targetAltitude < CRAFT_PROFILES.plane.minAltitude) {
        this._targetAltitude = CRAFT_PROFILES.plane.defaultAltitude;
      }
      this._planeIdleTargetSpeed = CRAFT_PROFILES.plane.minGlideSpeedDeg;
    }
  }

  /**
   * Pause or resume idle orbital drift while in Satellite vantage
   * (e.g. while dragging Earth so idle drift never fights the user's hand).
   */
  setOrbitalDriftPaused(paused) {
    this._orbitalPaused = Boolean(paused);
  }

  /**
   * True when Satellite idle orbital drift is paused.
   */
  isOrbitalDriftPaused() {
    return this._orbitalPaused;
  }

  /**
   * Seamlessly switch between 'ship', 'balloon', 'plane', and 'satellite'.
   * Switching to 'ship' inland smoothly glides to the nearest coastal harbor water.
   * Optional `opts = { lat, lon, headingDeg, immediate, onCoastGlide }` allows descending
   * from Orbital Satellite straight onto the Earth spot currently centered in view.
   */
  setCraft(craftId, opts = {}) {
    const normalizedId = typeof craftId === 'string' ? craftId.trim().toLowerCase() : '';
    if (!normalizedId || !CRAFT_PROFILES[normalizedId]) return this._state;
    const safeOpts = opts && typeof opts === 'object' ? opts : {};
    const prevCraft = this._state.craft;
    const profile = CRAFT_PROFILES[normalizedId];
    const hasTargetCoords = Number.isFinite(safeOpts.lat) && Number.isFinite(safeOpts.lon);

    this._state.craft = normalizedId;
    this._state.isCoastalGlide = false;
    this._playerHeadingAnchor = null;

    if (normalizedId === 'satellite') {
      // Ascend cleanly to Orbital Satellite from current (lat, lon, headingDeg) with zero jump
      this._coastGlide.active = false;
      this._state.transitioningCoast = false;
      this.clearAutopilot();
      this._targetAltitude = profile.defaultAltitude;
      this._state.burnerIntensity = 0;
      this._state.sailFill = 0;
      this._state.bankAngleRad = 0;
      this._state.pitchAngleRad = 0;
      if (prevCraft !== 'satellite') {
        this._orbitalPaused = false;
        this._state.speedDegPerSec = 0;
        this._smoothedActualSpeedDeg = 0;
      }
      if (safeOpts.immediate) {
        this._state.altitude = this._targetAltitude;
      }
      if (prevCraft !== normalizedId) {
        this._onCraftChange?.(normalizedId, this._state);
      }
      this._syncDerivedState(this._elapsedSec);
      return this._state;
    }

    // Optional Earth coordinate handoff (e.g. descending from Orbital Satellite to centered spot)
    if (hasTargetCoords) {
      this._state.lat = clamp(safeOpts.lat, -MAX_LAT_DEG, MAX_LAT_DEG);
      this._state.lon = wrapLon(safeOpts.lon);
      this.clearAutopilot();
    }
    if (Number.isFinite(safeOpts.headingDeg)) {
      this._state.headingDeg = wrapDeg(safeOpts.headingDeg);
    }

    // When descending from Orbital Satellite, clear orbital speed/attitude so low-alt craft feels calm
    if (prevCraft === 'satellite') {
      this._orbitalPaused = false;
      this._state.speedDegPerSec = 0;
      this._smoothedActualSpeedDeg = 0;
      this._state.turnRateDegPerSec = 0;
      this._state.bankAngleRad = 0;
      this._state.pitchAngleRad = 0;
      this._state.throttle = 0;
      this._state.boost = false;
    }

    if (normalizedId === 'balloon' || normalizedId === 'plane') {
      this._coastGlide.active = false;
      this._state.transitioningCoast = false;
      this._targetAltitude =
        this._state.anchored && normalizedId === 'plane'
          ? profile.anchoredAltitude
          : profile.defaultAltitude;
      if (normalizedId === 'plane') {
        this._planeIdleTargetSpeed = this._state.anchored ? 0 : profile.minGlideSpeedDeg;
        if (prevCraft === 'satellite' && !this._state.anchored) {
          this._state.speedDegPerSec = profile.minGlideSpeedDeg;
        }
      }
      if (safeOpts.immediate) {
        this._state.altitude = this._targetAltitude;
      }
      if (prevCraft !== normalizedId) {
        this._onCraftChange?.(normalizedId, this._state);
      }
      this._syncDerivedState(this._elapsedSec);
      return this._state;
    }

    // Switching to 'ship'
    this._targetAltitude = profile.defaultAltitude;
    this._state.burnerIntensity = 0;
    const currentlyWater = this.isNavigableWater(this._state.lat, this._state.lon);

    if (currentlyWater) {
      this._coastGlide.active = false;
      this._state.transitioningCoast = false;
      if (safeOpts.immediate) {
        this._state.altitude = profile.defaultAltitude;
      }
    } else {
      // Spiral radial coastal search to find the nearest navigable harbor water
      const found = this._findNearestWater(this._state.lat, this._state.lon, this._scratchWater);
      if (found.found) {
        const destLat = found.lat;
        const destLon = found.lon;
        if (safeOpts.immediate) {
          this._state.lat = destLat;
          this._state.lon = destLon;
          this._state.altitude = profile.defaultAltitude;
          this._coastGlide.active = false;
          this._state.transitioningCoast = false;
        } else {
          this._startCoastGlide(destLat, destLon);
        }
        const cbPayload = { lat: destLat, lon: destLon };
        if (typeof safeOpts.onCoastGlide === 'function') {
          safeOpts.onCoastGlide(cbPayload);
        }
        this._onCoastGlide?.(cbPayload);
      } else {
        this._coastGlide.active = false;
        this._state.transitioningCoast = false;
      }
    }

    if (prevCraft !== normalizedId) {
      this._onCraftChange?.(normalizedId, this._state);
    }
    this._syncDerivedState(this._elapsedSec);
    return this._state;
  }

  /**
   * Instant teleport used by Captain's Logbook fast-chart, Grand Voyages, and verification.
   */
  teleportTo(lat, lon, opts = {}) {
    const safeLat = clamp(Number(lat) || 0, -MAX_LAT_DEG, MAX_LAT_DEG);
    const safeLon = wrapLon(Number(lon) || 0);
    const targetCraft =
      opts && opts.craft != null ? normalizeCraft(opts.craft, this._state.craft) : this._state.craft;
    const ensureWater = Boolean(opts && opts.ensureWater);

    this.clearAutopilot();
    this._coastGlide.active = false;
    this._state.transitioningCoast = false;
    this._state.isCoastalGlide = false;
    this._state.craft = targetCraft;

    let finalLat = safeLat;
    let finalLon = safeLon;
    if (ensureWater && !this.isNavigableWater(finalLat, finalLon)) {
      const found = this._findNearestWater(finalLat, finalLon, this._scratchWater);
      if (found.found) {
        finalLat = found.lat;
        finalLon = found.lon;
      }
    }

    const profile = CRAFT_PROFILES[targetCraft];
    this._state.lat = finalLat;
    this._state.lon = finalLon;
    if (opts && Number.isFinite(opts.headingDeg)) {
      this._state.headingDeg = wrapDeg(opts.headingDeg);
    }
    this._targetAltitude =
      this._state.anchored && targetCraft === 'plane'
        ? profile.anchoredAltitude
        : profile.defaultAltitude;
    this._state.altitude = this._targetAltitude;
    this._state.speedDegPerSec = 0;
    this._smoothedActualSpeedDeg = 0;
    this._coastGlideBias = 0;
    this._coastGlideClearSec = 0;
    this._playerHeadingAnchor = null;
    this._state.turnRateDegPerSec = 0;
    this._state.bankAngleRad = 0;
    this._state.pitchAngleRad = 0;
    this._state.throttle = 0;
    this._state.boost = false;
    this._planeIdleTargetSpeed =
      targetCraft === 'plane' && !this._state.anchored ? profile.minGlideSpeedDeg : 0;

    this._syncDerivedState(this._elapsedSec);
    return this._state;
  }

  /**
   * Set click-to-steer great-circle autopilot destination.
   */
  setAutopilotTarget(lat, lon, label = '') {
    const targetLat = clamp(Number(lat) || 0, -MAX_LAT_DEG, MAX_LAT_DEG);
    const targetLon = wrapLon(Number(lon) || 0);
    const ap = this._state.autopilot;
    ap.active = true;
    ap.lat = targetLat;
    ap.lon = targetLon;
    ap.label = label ? String(label) : '';
    ap.distDeg =
      (haversineKm(this._state.lat, this._state.lon, targetLat, targetLon) /
        EARTH_MEAN_RADIUS_KM) *
      RAD2DEG;
    ap.bearingDeg = bearingDegFast(this._state.lat, this._state.lon, targetLat, targetLon);
    this._autopilotStuckSec = 0;
    this._autopilotPrevDistDeg = ap.distDeg;

    if (this._state.anchored) {
      this.setAnchored(false);
    }
    return ap;
  }

  /**
   * Cancel active click-to-steer autopilot.
   */
  clearAutopilot() {
    const ap = this._state.autopilot;
    ap.active = false;
    ap.label = '';
    ap.distDeg = 0;
    this._autopilotStuckSec = 0;
    this._autopilotPrevDistDeg = Infinity;
  }

  /**
   * Advance craft physics by `dt` seconds.
   * Zero per-frame heap allocations!
   *
   * @param {number} dt Frame delta seconds
   * @param {object} [input] { throttle, steer, climb, boost, headingTargetDeg, analogMag }
   * @param {number} [elapsedSec] Total elapsed simulation time in seconds
   * @returns {{ state: object, deltaKm: number }}
   */
  step(dt, input, elapsedSec) {
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.1);
    const timeSec = Number.isFinite(elapsedSec) ? elapsedSec : this._elapsedSec + safeDt;
    this._elapsedSec = timeSec;

    const state = this._state;
    this._stepResult.deltaKm = 0;

    // 1. Sample real planetary wind field into state.wind (zero GC)
    samplePlanetaryWind(state.lat, state.lon, timeSec, state.wind);

    if (safeDt <= 0) {
      this._syncDerivedState(timeSec);
      return this._stepResult;
    }

    // 2. Active inland -> coastal harbor glide transition (switching to Ship inland)
    if (this._coastGlide.active) {
      this._stepCoastGlide(safeDt, timeSec);
      this._smoothedActualSpeedDeg *= Math.exp(-8.0 * safeDt);
      if (this._smoothedActualSpeedDeg < 0.005) this._smoothedActualSpeedDeg = 0;
      this._syncDerivedState(timeSec);
      return this._stepResult;
    }

    const rawThrottle = input && Number.isFinite(input.throttle) ? clamp(input.throttle, -1, 1) : 0;
    const rawSteer = input && Number.isFinite(input.steer) ? clamp(input.steer, -1, 1) : 0;
    const rawClimb = input && Number.isFinite(input.climb) ? clamp(input.climb, -1, 1) : 0;
    const boost = Boolean(input && input.boost);
    const hasAnalog =
      input &&
      input.headingTargetDeg != null &&
      Number.isFinite(input.headingTargetDeg) &&
      Number.isFinite(input.analogMag) &&
      input.analogMag > 0.08;
    const analogMag = hasAnalog ? clamp(input.analogMag, 0, 1) : 0;

    // 3. Cancel autopilot ONLY on active steering, analog rudder, or active braking (S).
    // Holding W (forward throttle) or Shift (boost) preserves click-to-steer autopilot!
    const manualOverride =
      Math.abs(rawSteer) > 0.12 || analogMag > 0.14 || rawThrottle < -0.25;
    if (state.autopilot.active && manualOverride) {
      this.clearAutopilot();
    }

    let effThrottle = rawThrottle;
    let effSteer = rawSteer;
    let effBoost = boost;

    // 4. Analog thumbstick steering (world heading + magnitude)
    if (hasAnalog) {
      const diff = shortestAngleDeg(state.headingDeg, input.headingTargetDeg);
      effSteer = clamp(diff / 30, -1, 1);
      if (Math.abs(rawThrottle) < 0.05) {
        const alignFactor = Math.max(0.35, Math.cos(Math.min(Math.abs(diff), 90) * DEG2RAD));
        effThrottle = analogMag * alignFactor;
      }
    }

    // 5. Click-to-steer great-circle autopilot
    if (state.autopilot.active && !state.anchored) {
      const ap = state.autopilot;
      const distKm = haversineKm(state.lat, state.lon, ap.lat, ap.lon);
      const distDeg = (distKm / EARTH_MEAN_RADIUS_KM) * RAD2DEG;
      const targetBearing = bearingDegFast(state.lat, state.lon, ap.lat, ap.lon);
      ap.distDeg = distDeg;
      ap.bearingDeg = targetBearing;

      if (distDeg <= 0.45) {
        const arrivedLat = ap.lat;
        const arrivedLon = ap.lon;
        const arrivedLabel = ap.label;
        this.clearAutopilot();
        effThrottle = 0;
        effSteer = 0;
        this._onAutopilotArrive?.({
          lat: arrivedLat,
          lon: arrivedLon,
          label: arrivedLabel,
          arrivedAtCoast: false
        });
      } else {
        const diff = shortestAngleDeg(state.headingDeg, targetBearing);
        const absDiff = Math.abs(diff);
        effSteer = clamp(diff / 22, -1, 1);

        // Smooth alignment-based throttle prevents orbiting close waypoints:
        // pivot cleanly toward off-axis targets, then glide smoothly straight into arrival.
        const distThrottle =
          distDeg < 1.2 ? clamp((distDeg - 0.2) / 1.0, 0.24, 1.0) : 1.0;

        if (absDiff > 65 && distDeg < 3.5) {
          // Close & sharply off-axis: ease forward speed so craft pivots directly onto bearing
          effThrottle = state.craft === 'plane' ? -0.35 : 0.06;
        } else if (absDiff > 35) {
          const alignScale = clamp(Math.cos(absDiff * DEG2RAD), 0.14, 1.0);
          effThrottle = distThrottle * alignScale;
        } else {
          effThrottle = distThrottle;
        }
        effBoost = boost && distDeg > 1.5 && absDiff <= 35;
      }
    }

    // 6. Enforce anchored / landed rest state
    if (state.anchored) {
      effThrottle = 0;
      effSteer = 0;
      effBoost = false;
    }

    state.boost = effBoost;
    const throttleLerp = 1 - Math.exp(-8.5 * safeDt);
    state.throttle += (effThrottle - state.throttle) * throttleLerp;

    const prevLat = state.lat;
    const prevLon = state.lon;

    // 7. Craft-specific kinematics, altitude, turning, roll/pitch, and spherical motion
    const isManualSteerInput = Math.abs(rawSteer) >= 0.08 || analogMag > 0.08;
    if (state.craft === 'ship') {
      this._stepShip(safeDt, effThrottle, effSteer, effBoost, timeSec, isManualSteerInput);
    } else if (state.craft === 'balloon') {
      this._stepBalloon(safeDt, effThrottle, effSteer, rawClimb, effBoost, timeSec);
    } else if (state.craft === 'satellite') {
      this._stepSatellite(safeDt, effThrottle, effSteer, rawClimb, effBoost, timeSec);
    } else {
      this._stepPlane(safeDt, effThrottle, effSteer, rawClimb, effBoost, timeSec);
    }

    // 8. Check coastal autopilot arrival for Ship targeting inland coastal ports
    if (state.autopilot.active && state.craft === 'ship') {
      const ap = state.autopilot;
      const newDistDeg =
        (haversineKm(state.lat, state.lon, ap.lat, ap.lon) / EARTH_MEAN_RADIUS_KM) * RAD2DEG;
      ap.distDeg = newDistDeg;
      const targetIsLand = !this.isNavigableWater(ap.lat, ap.lon);
      if (targetIsLand && state.isCoastalGlide) {
        const madeProgress = this._autopilotPrevDistDeg - newDistDeg > 0.015;
        this._autopilotStuckSec = madeProgress ? 0 : this._autopilotStuckSec + safeDt;
        if (newDistDeg <= 2.2 || this._autopilotStuckSec >= 0.65) {
          const arrivedLabel = ap.label;
          const targetLat = ap.lat;
          const targetLon = ap.lon;
          this.clearAutopilot();
          this._onAutopilotArrive?.({
            lat: state.lat,
            lon: state.lon,
            targetLat,
            targetLon,
            label: arrivedLabel,
            arrivedAtCoast: true
          });
        }
      } else {
        this._autopilotStuckSec = 0;
      }
      this._autopilotPrevDistDeg = newDistDeg;
    }

    // 9. Exact real-world distance covered this step & honest achieved ground speed
    const deltaKm = haversineKm(prevLat, prevLon, state.lat, state.lon);
    const safeDeltaKm = Number.isFinite(deltaKm) ? deltaKm : 0;
    this._stepResult.deltaKm = safeDeltaKm;

    const actualStepDeg = (safeDeltaKm / EARTH_MEAN_RADIUS_KM) * RAD2DEG;
    const actualSpeedDegPerSec = actualStepDeg / safeDt;
    const speedSmoothRate = actualSpeedDegPerSec < this._smoothedActualSpeedDeg ? 12.0 : 10.0;
    const speedAlpha = 1 - Math.exp(-speedSmoothRate * safeDt);
    this._smoothedActualSpeedDeg +=
      (actualSpeedDegPerSec - this._smoothedActualSpeedDeg) * speedAlpha;
    if (this._smoothedActualSpeedDeg < 0.005 && actualSpeedDegPerSec < 0.005) {
      this._smoothedActualSpeedDeg = 0;
    }

    this._syncDerivedState(timeSec);
    return this._stepResult;
  }

  _stepShip(dt, throttle, steer, boost, elapsedSec, isManualSteerInput = null) {
    const state = this._state;
    const p = CRAFT_PROFILES.ship;

    // Smoothly settle altitude onto sea surface (e.g. splashing down from Balloon/Plane)
    this._targetAltitude = p.defaultAltitude;
    state.altitude += (this._targetAltitude - state.altitude) * (1 - Math.exp(-7.5 * dt));

    const isManualSteer =
      isManualSteerInput !== null ? Boolean(isManualSteerInput) : Math.abs(steer) >= 0.08;
    const onWaterNow = this.isNavigableWater(state.lat, state.lon);
    const guide = onWaterNow ? this._sampleNarrowChannelGuide(state.lat, state.lon) : null;

    // Determine whether nautical canal/strait pilotage applies
    let pilotDir = 0;
    if (guide) {
      const refHdg = state.autopilot.active ? state.autopilot.bearingDeg : state.headingDeg;
      const cosFwd = Math.cos(shortestAngleDeg(refHdg, guide.forwardTangentDeg) * DEG2RAD);
      const cosRev = Math.cos(shortestAngleDeg(refHdg, guide.reverseTangentDeg) * DEG2RAD);
      const insideChannel = guide.distDeg <= guide.channel.halfWidthDeg + 0.002;
      if (insideChannel) {
        if (cosFwd >= cosRev && cosFwd > 0.15) pilotDir = 1;
        else if (cosRev > cosFwd && cosRev > 0.15) pilotDir = -1;
      } else {
        // Mouth approach: engage only when approaching an endpoint aligned with entering the channel
        if (guide.arcPos <= 0.015 && cosFwd > 0.45) pilotDir = 1;
        else if (guide.arcPos >= guide.totalLen - 0.015 && cosRev > 0.45) pilotDir = -1;
      }
    }

    const inNarrowChannel =
      guide !== null && (guide.distDeg <= guide.channel.halfWidthDeg + 0.004 || pilotDir !== 0);
    const pilotageActive =
      pilotDir !== 0 &&
      !isManualSteer &&
      !state.anchored &&
      (throttle > 0.05 || state.autopilot.active);

    // Helm turning: automatic centerline + tangent pilotage inside narrow waterways unless
    // the player actively steers with A/D or rudder (which immediately overrides pilotage).
    if (pilotageActive) {
      const targetPilotHdg = pilotDir > 0 ? guide.forwardBearingDeg : guide.reverseBearingDeg;
      const pilotDiff = shortestAngleDeg(state.headingDeg, targetPilotHdg);
      const pilotAlpha = 1 - Math.exp(-16.0 * dt);
      const hdgStep = pilotDiff * pilotAlpha;
      state.headingDeg = wrapDeg(state.headingDeg + hdgStep);
      state.turnRateDegPerSec = clamp(hdgStep / Math.max(dt, 1e-4), -p.turnRateDeg, p.turnRateDeg);
    } else {
      // Helm turning with realistic maritime rudder inertia (turns freely in place even at 0 kt)
      const speedFactor = 0.72 + 0.28 * clamp(Math.abs(state.speedDegPerSec) / p.cruiseSpeedDeg, 0, 1);
      const canalHelmBoost = inNarrowChannel && isManualSteer ? 1.55 : 1.0;
      const targetTurnRate = steer * p.turnRateDeg * speedFactor * canalHelmBoost;
      state.turnRateDegPerSec +=
        (targetTurnRate - state.turnRateDegPerSec) * (1 - Math.exp(-7.5 * dt));
      state.headingDeg = wrapDeg(state.headingDeg + state.turnRateDegPerSec * dt);
    }

    // Anchor player's chosen heading while holding forward without steering so passive coastal
    // grazing can never incrementally rotate the vessel into a U-turn or rogue shoreline sail.
    if (isManualSteer || state.autopilot.active || pilotageActive || state.anchored || throttle <= 0.05) {
      this._playerHeadingAnchor = null;
      if (isManualSteer) {
        this._coastGlideBias = steer < 0 ? -1 : 1;
      }
    } else if (this._playerHeadingAnchor === null) {
      this._playerHeadingAnchor = state.headingDeg;
    }

    // Wind assist: downwind/beam reach up to +32%, headwind trims -18% (never stalls)
    const relWindRad = (state.headingDeg - state.wind.dirDeg) * DEG2RAD;
    const windAlign = Math.cos(relWindRad);
    const crossWind = Math.sin(relWindRad);
    state.windAlign = windAlign;

    const windBonus = windAlign >= 0 ? 0.14 + 0.18 * windAlign : 0.14 + 0.32 * windAlign;
    const windStrengthScale = clamp(state.wind.speedKt / 18, 0.45, 1.0);
    const windSpeedMult = clamp(1 + windBonus * windStrengthScale, 0.82, 1.32);

    // Sail billow intensity (0..1)
    const targetSail = state.anchored
      ? 0.15
      : clamp(
          0.34 +
            0.44 * ((windAlign + 1) * 0.5) * windStrengthScale +
            (boost ? 0.22 : Math.max(0, throttle) * 0.16),
          0.18,
          1.0
        );
    state.sailFill += (targetSail - state.sailFill) * (1 - Math.exp(-4.5 * dt));
    state.burnerIntensity *= Math.exp(-8 * dt);

    // Candidate forward headway with nimble canal pace governance in narrow channels
    let maxForward = (boost ? p.boostSpeedDeg : p.cruiseSpeedDeg) * windSpeedMult;
    if (inNarrowChannel && (throttle > 0.05 || state.autopilot.active)) {
      const canalPace = boost ? 0.72 : 0.52;
      const innerR = guide.channel.halfWidthDeg + 0.012;
      const outerR = guide.channel.halfWidthDeg + 0.038;
      const blendT = clamp((guide.distDeg - innerR) / Math.max(outerR - innerR, 1e-4), 0, 1);
      const governedMax = canalPace + (maxForward - canalPace) * blendT;
      if (governedMax < maxForward) maxForward = governedMax;
    }

    let candSpeed = state.speedDegPerSec;
    if (state.anchored) {
      candSpeed *= Math.exp(-4.5 * dt);
      if (Math.abs(candSpeed) < 0.01) candSpeed = 0;
    } else if (throttle > 0.05) {
      const targetSpeed = maxForward * throttle;
      const accelRate =
        inNarrowChannel && candSpeed > targetSpeed ? 9.5 : boost ? 2.6 : 1.9;
      candSpeed += (targetSpeed - candSpeed) * (1 - Math.exp(-accelRate * dt));
    } else if (throttle < -0.05) {
      if (candSpeed > 0.18) {
        // Smooth water-drag braking before backing astern
        candSpeed += (0 - candSpeed) * (1 - Math.exp(-3.8 * dt));
      } else {
        const targetRev = p.reverseSpeedDeg * Math.abs(throttle);
        candSpeed += (targetRev - candSpeed) * (1 - Math.exp(-2.8 * dt));
      }
    } else {
      // Gentle meditative coast-down (~3.5s)
      candSpeed *= Math.exp(-0.85 * dt);
      if (Math.abs(candSpeed) < 0.015) candSpeed = 0;
    }

    // Heeling opposite crosswind + subtle turn lean, plus gentle wave pitch heave
    const targetBank = clamp(
      -crossWind * 0.11 * windStrengthScale + (state.turnRateDegPerSec / p.turnRateDeg) * 0.09,
      -0.18,
      0.18
    );
    const waveHeave =
      Math.sin(elapsedSec * 2.15 + state.lon * 0.5) *
      (0.022 + 0.024 * clamp(Math.abs(state.speedDegPerSec) / p.cruiseSpeedDeg, 0, 1));
    state.bankAngleRad += (targetBank - state.bankAngleRad) * (1 - Math.exp(-5.0 * dt));
    state.pitchAngleRad += (waveHeave - state.pitchAngleRad) * (1 - Math.exp(-6.0 * dt));

    state.isCoastalGlide = false;

    // Zero Snagging Guarantee: ONLY if the vessel's current position itself ends up inside land,
    // gently nudge position back to nearest adjacent open water WITHOUT spinning heading 180 deg.
    if (!onWaterNow) {
      state.isCoastalGlide = true;
      const rescue = this._findNearestWater(state.lat, state.lon, this._scratchWater, true);
      if (rescue.found) {
        const escapeBearing = bearingDegFast(state.lat, state.lon, rescue.lat, rescue.lon);
        const distToWaterDeg =
          (haversineKm(state.lat, state.lon, rescue.lat, rescue.lon) / EARTH_MEAN_RADIUS_KM) *
          RAD2DEG;
        if (distToWaterDeg > 1e-4) {
          const nudgeStep = Math.min(distToWaterDeg, Math.max(0.06, 1.8 * dt));
          this._advanceGreatCircle(
            state.lat,
            state.lon,
            escapeBearing,
            nudgeStep,
            this._scratchCand
          );
          state.lat = this._scratchCand.lat;
          state.lon = this._scratchCand.lon;
        }
      }
      state.speedDegPerSec *= Math.exp(-6.0 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.015) state.speedDegPerSec = 0;
      return;
    }

    // Spherical step with narrow-channel sub-stepping & calm tangential coastline gliding
    const stepDeg = candSpeed * dt;
    if (Math.abs(stepDeg) <= 1e-6) {
      state.speedDegPerSec = candSpeed;
      return;
    }

    const absStepTotal = Math.abs(stepDeg);

    // Inside narrow channels (0.012-0.024 deg half-width), sub-step every <= 0.006 deg so the
    // vessel smoothly follows curves and never jumps out of a channel in a single frame.
    if (inNarrowChannel && absStepTotal > 0.006) {
      const subCount = Math.min(16, Math.ceil(absStepTotal / 0.006));
      const subDt = dt / subCount;
      const subStep = absStepTotal / subCount;
      let blockedSub = false;
      for (let s = 0; s < subCount; s++) {
        if (pilotageActive && s > 0) {
          const subGuide = this._sampleNarrowChannelGuide(state.lat, state.lon);
          if (subGuide) {
            const subTargetHdg =
              pilotDir > 0 ? subGuide.forwardBearingDeg : subGuide.reverseBearingDeg;
            const subDiff = shortestAngleDeg(state.headingDeg, subTargetHdg);
            state.headingDeg = wrapDeg(state.headingDeg + subDiff * (1 - Math.exp(-16.0 * subDt)));
          }
        }
        const subTravelHdg = stepDeg >= 0 ? state.headingDeg : wrapDeg(state.headingDeg + 180);
        this._advanceGreatCircle(state.lat, state.lon, subTravelHdg, subStep, this._scratchCand);
        if (this.isNavigableWater(this._scratchCand.lat, this._scratchCand.lon)) {
          state.lat = this._scratchCand.lat;
          state.lon = this._scratchCand.lon;
          if (stepDeg >= 0) {
            state.headingDeg = this._scratchCand.headingDeg;
          }
        } else {
          blockedSub = true;
          break;
        }
      }
      if (!blockedSub) {
        state.speedDegPerSec = candSpeed;
        this._coastGlideClearSec += dt;
        if (this._coastGlideClearSec > 0.35) {
          this._coastGlideBias = 0;
        }
        return;
      }
    }

    const travelHeading = stepDeg >= 0 ? state.headingDeg : wrapDeg(state.headingDeg + 180);
    const absStep = absStepTotal;

    this._advanceGreatCircle(state.lat, state.lon, travelHeading, absStep, this._scratchCand);
    let directClear = this.isNavigableWater(this._scratchCand.lat, this._scratchCand.lon);

    // Midpoint check prevents tunneling across narrow peninsulas or channel banks at speed
    if (directClear && absStep > 0.06) {
      this._advanceGreatCircle(
        state.lat,
        state.lon,
        travelHeading,
        absStep * 0.5,
        this._scratchMidLL
      );
      directClear = this.isNavigableWater(this._scratchMidLL.lat, this._scratchMidLL.lon);
    }

    if (directClear) {
      const prevHdg = state.headingDeg;
      state.speedDegPerSec = candSpeed;
      state.lat = this._scratchCand.lat;
      state.lon = this._scratchCand.lon;
      if (stepDeg >= 0) {
        state.headingDeg = this._scratchCand.headingDeg;
        if (this._playerHeadingAnchor !== null) {
          this._playerHeadingAnchor = wrapDeg(
            this._playerHeadingAnchor + shortestAngleDeg(prevHdg, state.headingDeg)
          );
        }
      }
      this._coastGlideClearSec += dt;
      if (this._coastGlideClearSec > 0.35) {
        this._coastGlideBias = 0;
      }
      return;
    }

    // Forward path meets land: probe ONLY gentle grazing angles (|offset| <= 56 deg: ±12..±56)
    this._coastGlideClearSec = 0;
    const preferLeft =
      steer < -0.05 ? true : steer > 0.05 ? false : this._coastGlideBias < 0;
    const probeOrder = preferLeft ? PROBE_OFFSETS_LEFT : PROBE_OFFSETS_RIGHT;
    let glided = false;

    for (let i = 0; i < probeOrder.length; i++) {
      const offsetDeg = probeOrder[i];
      let probeHdg = wrapDeg(travelHeading + offsetDeg);
      let effOffset = offsetDeg;

      // When player is NOT actively steering, keep passive grazing strictly within ±56 deg of
      // player's heading anchor so the craft glides along angled shores without ever U-turning.
      if (stepDeg >= 0 && !isManualSteer && this._playerHeadingAnchor !== null) {
        const diffFromAnchor = shortestAngleDeg(this._playerHeadingAnchor, probeHdg);
        if (Math.abs(diffFromAnchor) > MAX_COAST_PASSIVE_PROBE_DEG) {
          const clampedHdg = wrapDeg(
            this._playerHeadingAnchor +
              (diffFromAnchor >= 0 ? MAX_COAST_PASSIVE_PROBE_DEG : -MAX_COAST_PASSIVE_PROBE_DEG)
          );
          const clampedOff = shortestAngleDeg(travelHeading, clampedHdg);
          if (Math.abs(clampedOff) < 4 || Math.abs(clampedOff) > MAX_COAST_PASSIVE_PROBE_DEG) {
            continue;
          }
          probeHdg = clampedHdg;
          effOffset = clampedOff;
        }
      }

      const absOffset = Math.abs(effOffset);
      const cosAtten = Math.cos(absOffset * DEG2RAD) * 0.80;
      const probeStep = absStep * cosAtten;
      const lookaheadStep = Math.max(probeStep, 0.016);

      this._advanceGreatCircle(state.lat, state.lon, probeHdg, lookaheadStep, this._scratchMidLL);
      if (!this.isNavigableWater(this._scratchMidLL.lat, this._scratchMidLL.lon)) continue;

      this._advanceGreatCircle(state.lat, state.lon, probeHdg, probeStep, this._scratchCand);
      if (this.isNavigableWater(this._scratchCand.lat, this._scratchCand.lon)) {
        if (probeStep > 0.05) {
          this._advanceGreatCircle(
            state.lat,
            state.lon,
            probeHdg,
            probeStep * 0.5,
            this._scratchMidLL
          );
          if (!this.isNavigableWater(this._scratchMidLL.lat, this._scratchMidLL.lon)) continue;
        }

        state.lat = this._scratchCand.lat;
        state.lon = this._scratchCand.lon;
        state.isCoastalGlide = true;
        this._coastGlideBias = effOffset > 0 ? 1 : -1;

        // Gentle yaw bias along tangent (<= 14 deg/s max), total passive deflection strictly <= ±26 deg
        if (stepDeg >= 0) {
          const turnDiff = shortestAngleDeg(state.headingDeg, probeHdg);
          const maxStepYaw = MAX_COAST_GLIDE_YAW_DEG_PER_SEC * dt;
          let yawDelta = clamp(turnDiff * (1 - Math.exp(-1.5 * dt)), -maxStepYaw, maxStepYaw);
          if (!isManualSteer && this._playerHeadingAnchor !== null) {
            const nextHdg = wrapDeg(state.headingDeg + yawDelta);
            const totalDeflect = shortestAngleDeg(this._playerHeadingAnchor, nextHdg);
            if (Math.abs(totalDeflect) > MAX_COAST_PASSIVE_DEFLECTION_DEG) {
              const clampedHdg = wrapDeg(
                this._playerHeadingAnchor +
                  clamp(
                    totalDeflect,
                    -MAX_COAST_PASSIVE_DEFLECTION_DEG,
                    MAX_COAST_PASSIVE_DEFLECTION_DEG
                  )
              );
              yawDelta = shortestAngleDeg(state.headingDeg, clampedHdg);
            }
          }
          state.headingDeg = wrapDeg(state.headingDeg + yawDelta);
        }

        // Framerate-independent exponential grazing speed reduction
        const glideDamp = Math.exp(-(1 - cosAtten) * 4.5 * dt);
        state.speedDegPerSec = candSpeed * glideDamp;
        glided = true;
        break;
      }
    }

    if (!glided) {
      // Head-on coastline / concave bay: smoothly decelerate forward headway toward 0 kt and
      // keep heading under player control (never force a 125-180 deg U-turn).
      state.isCoastalGlide = true;
      state.speedDegPerSec *= Math.exp(-6.0 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.015) {
        state.speedDegPerSec = 0;
      }
    }
  }

  _stepBalloon(dt, throttle, steer, climb, boost, elapsedSec) {
    const state = this._state;
    const p = CRAFT_PROFILES.balloon;

    // Smooth vertical altitude control [0.14, 0.34]
    if (!state.anchored) {
      const climbCmd = climb !== 0 ? climb : boost ? 0.35 : 0;
      this._targetAltitude = clamp(
        this._targetAltitude + climbCmd * p.climbRate * dt,
        p.minAltitude,
        p.maxAltitude
      );
    }
    state.altitude += (this._targetAltitude - state.altitude) * (1 - Math.exp(-5.0 * dt));

    // Burner flame intensity responds to climb & gentle rhythmic pilot puffs
    const pilotBreath = 0.2 + 0.1 * Math.sin(elapsedSec * 2.1);
    const targetBurner = state.anchored
      ? 0.06
      : climb > 0.1
        ? 0.96
        : climb < -0.1
          ? 0.06
          : boost
            ? 0.65
            : pilotBreath;
    state.burnerIntensity += (targetBurner - state.burnerIntensity) * (1 - Math.exp(-6.5 * dt));
    state.sailFill = 0;

    // Calm, meditative turning
    const targetTurnRate = steer * p.turnRateDeg;
    state.turnRateDegPerSec += (targetTurnRate - state.turnRateDegPerSec) * (1 - Math.exp(-5.5 * dt));
    state.headingDeg = wrapDeg(state.headingDeg + state.turnRateDegPerSec * dt);

    // Higher altitude catches slightly faster upper air currents (2.4 -> 3.3 deg/s)
    const altFrac = clamp(
      (state.altitude - p.minAltitude) / (p.maxAltitude - p.minAltitude),
      0,
      1
    );
    const cruiseAtAlt = p.minCruiseSpeedDeg + (p.maxCruiseSpeedDeg - p.minCruiseSpeedDeg) * altFrac;
    const maxForward = boost ? p.boostSpeedDeg : cruiseAtAlt;

    if (state.anchored) {
      state.speedDegPerSec *= Math.exp(-4.0 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.01) state.speedDegPerSec = 0;
    } else if (throttle > 0.05) {
      const targetSpeed = maxForward * throttle;
      state.speedDegPerSec += (targetSpeed - state.speedDegPerSec) * (1 - Math.exp(-2.2 * dt));
    } else if (throttle < -0.05) {
      const targetSpeed = p.reverseSpeedDeg * Math.abs(throttle);
      state.speedDegPerSec += (targetSpeed - state.speedDegPerSec) * (1 - Math.exp(-3.0 * dt));
    } else {
      state.speedDegPerSec *= Math.exp(-0.95 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.015) state.speedDegPerSec = 0;
    }

    // Wind alignment telemetry
    state.windAlign = Math.cos((state.headingDeg - state.wind.dirDeg) * DEG2RAD);

    // Gentle real planetary wind-vector drift (~0.55 deg/s), gracefully reduced when anchored,
    // actively reversing, or arriving closely on autopilot so steering always wins effortlessly
    let driftScale = 1.0;
    if (state.anchored) {
      driftScale = 0;
    } else if (throttle < -0.1) {
      driftScale = 0.15;
    } else if (state.autopilot.active && state.autopilot.distDeg < 2.0) {
      driftScale = clamp((state.autopilot.distDeg - 0.5) / 1.5, 0, 1);
    }
    const windStrengthScale = clamp(state.wind.speedKt / 18, 0.45, 1.2);
    const driftDegPerSec = p.windDriftDeg * windStrengthScale * driftScale;

    // Gentle gondola pendulum sway
    const targetBank = clamp(
      (state.turnRateDegPerSec / p.turnRateDeg) * 0.08 + Math.sin(elapsedSec * 1.45) * 0.025,
      -0.11,
      0.11
    );
    const targetPitch = clamp(
      -throttle * 0.045 + Math.cos(elapsedSec * 1.2) * 0.02,
      -0.08,
      0.08
    );
    state.bankAngleRad += (targetBank - state.bankAngleRad) * (1 - Math.exp(-3.5 * dt));
    state.pitchAngleRad += (targetPitch - state.pitchAngleRad) * (1 - Math.exp(-3.5 * dt));

    // Combine steered velocity + planetary wind drift vector on tangent plane (zero GC)
    const up = latLonToVec3Into(state.lat, state.lon, 1, this._vUp).normalize();
    buildTangentFrame(up, this._vEast, this._vNorth);

    const hdgRad = state.headingDeg * DEG2RAD;
    const windRad = state.wind.dirDeg * DEG2RAD;
    this._vFwd
      .copy(this._vNorth)
      .multiplyScalar(Math.cos(hdgRad))
      .addScaledVector(this._vEast, Math.sin(hdgRad));
    this._vWindDir
      .copy(this._vNorth)
      .multiplyScalar(Math.cos(windRad))
      .addScaledVector(this._vEast, Math.sin(windRad));

    this._vVel
      .copy(this._vFwd)
      .multiplyScalar(state.speedDegPerSec)
      .addScaledVector(this._vWindDir, driftDegPerSec);

    const totalSpeedDeg = this._vVel.length();
    const stepDeg = totalSpeedDeg * dt;
    if (stepDeg > 1e-6) {
      const stepRad = stepDeg * DEG2RAD;
      this._vVel.multiplyScalar(1 / totalSpeedDeg);
      this._vNextPos
        .copy(up)
        .multiplyScalar(Math.cos(stepRad))
        .addScaledVector(this._vVel, Math.sin(stepRad))
        .normalize();
      vec3ToLatLonInto(this._vNextPos, this._scratchLL);
      state.lat = clamp(this._scratchLL.lat, -MAX_LAT_DEG, MAX_LAT_DEG);
      state.lon = wrapLon(this._scratchLL.lon);
    }
  }

  _stepPlane(dt, throttle, steer, climb, boost, elapsedSec) {
    const state = this._state;
    const p = CRAFT_PROFILES.plane;

    // Altitude: descends cleanly to water/ground taxi when anchored; climbs gently on boost or climb input
    if (state.anchored) {
      this._targetAltitude = p.anchoredAltitude;
    } else if (Math.abs(climb) > 0.05) {
      this._targetAltitude = clamp(
        this._targetAltitude + climb * p.climbRate * dt,
        p.minAltitude,
        p.maxAltitude
      );
    } else if (boost) {
      const boostAlt = Math.min(p.maxAltitude, 0.33);
      this._targetAltitude += (boostAlt - this._targetAltitude) * (1 - Math.exp(-1.8 * dt));
    } else {
      // Ensure plane climbs back to airborne altitude band after un-anchoring
      if (this._targetAltitude < p.minAltitude) {
        this._targetAltitude = p.defaultAltitude;
      }
    }
    const prevAlt = state.altitude;
    state.altitude += (this._targetAltitude - state.altitude) * (1 - Math.exp(-4.8 * dt));
    const altVel = (state.altitude - prevAlt) / Math.max(dt, 1e-4);

    state.burnerIntensity *= Math.exp(-8 * dt);
    state.sailFill = 0;

    // Crisp aerodynamic yaw/turn
    const targetTurnRate = steer * p.turnRateDeg;
    state.turnRateDegPerSec += (targetTurnRate - state.turnRateDegPerSec) * (1 - Math.exp(-9.0 * dt));
    state.headingDeg = wrapDeg(state.headingDeg + state.turnRateDegPerSec * dt);

    // Expressive banking roll (up to +/-0.56 rad ~= +/-32 deg) and climb/dive pitch
    const airborneFactor = state.anchored
      ? 0.0
      : clamp(state.speedDegPerSec / p.slowApproachSpeedDeg, 0.2, 1.0);
    const targetBank = clamp(
      (state.turnRateDegPerSec / p.turnRateDeg) * p.maxBankRad * airborneFactor,
      -p.maxBankRad,
      p.maxBankRad
    );
    const targetPitch = state.anchored
      ? 0
      : clamp(altVel * 1.45 + (boost ? 0.065 : 0) + Math.sin(elapsedSec * 1.8) * 0.012, -0.22, 0.24);
    state.bankAngleRad += (targetBank - state.bankAngleRad) * (1 - Math.exp(-6.2 * dt));
    state.pitchAngleRad += (targetPitch - state.pitchAngleRad) * (1 - Math.exp(-5.5 * dt));

    // Wind alignment telemetry
    state.windAlign = Math.cos((state.headingDeg - state.wind.dirDeg) * DEG2RAD);

    // High-speed cruise (6.8), boost (10.2), slow approach / zero-stress hover-taxi on S or Anchor
    if (state.anchored) {
      state.speedDegPerSec *= Math.exp(-4.5 * dt);
      if (state.speedDegPerSec < 0.015) state.speedDegPerSec = 0;
    } else if (throttle > 0.05) {
      this._planeIdleTargetSpeed = p.minGlideSpeedDeg;
      const targetSpeed = (boost ? p.boostSpeedDeg : p.cruiseSpeedDeg) * throttle;
      const clampedTarget = Math.max(p.minGlideSpeedDeg, targetSpeed);
      const accelRate = boost ? 3.2 : 2.6;
      state.speedDegPerSec += (clampedTarget - state.speedDegPerSec) * (1 - Math.exp(-accelRate * dt));
    } else if (throttle < -0.05) {
      // Pressing S slows smoothly through slow approach (3.8) down toward calm hover/water-taxi (0.0)
      const brakeMag = Math.abs(throttle);
      const targetSlow =
        state.speedDegPerSec > p.slowApproachSpeedDeg + 0.35
          ? p.slowApproachSpeedDeg
          : 0.0;
      const decelRate = 2.4 + brakeMag * 1.6;
      state.speedDegPerSec += (targetSlow - state.speedDegPerSec) * (1 - Math.exp(-decelRate * dt));
      if (state.speedDegPerSec < p.minGlideSpeedDeg) {
        this._planeIdleTargetSpeed = Math.max(0, state.speedDegPerSec);
      }
      if (state.speedDegPerSec < 0.02) {
        state.speedDegPerSec = 0;
        this._planeIdleTargetSpeed = 0;
      }
    } else {
      // Gentle glide back toward minGlideSpeedDeg (2.2) or held calm hover if player braked with S
      const idleTarget = boost ? p.boostSpeedDeg * 0.72 : this._planeIdleTargetSpeed;
      state.speedDegPerSec += (idleTarget - state.speedDegPerSec) * (1 - Math.exp(-1.5 * dt));
      if (Math.abs(state.speedDegPerSec) < 0.015 && idleTarget === 0) {
        state.speedDegPerSec = 0;
      }
    }

    // Great-circle advance freely over all land, mountains, poles & oceans
    const stepDeg = state.speedDegPerSec * dt;
    if (stepDeg > 1e-6) {
      this._advanceGreatCircle(state.lat, state.lon, state.headingDeg, stepDeg, this._scratchCand);
      state.lat = this._scratchCand.lat;
      state.lon = this._scratchCand.lon;
      state.headingDeg = this._scratchCand.headingDeg;
    }
  }

  _stepSatellite(dt, throttle, steer, climb, boost, elapsedSec) {
    const state = this._state;
    const p = CRAFT_PROFILES.satellite;

    // Smooth LEO altitude band [0.90, 1.45] (~360..520 km)
    if (!state.anchored && Math.abs(climb) > 0.05) {
      this._targetAltitude = clamp(
        this._targetAltitude + climb * p.climbRate * dt,
        p.minAltitude,
        p.maxAltitude
      );
    } else {
      this._targetAltitude = clamp(this._targetAltitude, p.minAltitude, p.maxAltitude);
    }
    state.altitude += (this._targetAltitude - state.altitude) * (1 - Math.exp(-5.0 * dt));

    state.burnerIntensity *= Math.exp(-8 * dt);
    state.sailFill = 0;
    state.isCoastalGlide = false;
    state.windAlign = Math.cos((state.headingDeg - state.wind.dirDeg) * DEG2RAD);

    const isIdleDrift =
      !state.anchored &&
      !this._orbitalPaused &&
      Math.abs(throttle) <= 0.05 &&
      !state.autopilot.active;

    // Responsive orbital attitude turning + graceful inclined-LEO polar apex turn during idle drift
    let targetTurnRate = steer * p.turnRateDeg;
    if (isIdleDrift && Math.abs(steer) <= 0.05) {
      const absLat = Math.abs(state.lat);
      if (absLat > 66) {
        const hdgRad = state.headingDeg * DEG2RAD;
        const headingPoleward = state.lat > 0 ? Math.cos(hdgRad) > -0.2 : Math.cos(hdgRad) < 0.2;
        if (headingPoleward) {
          const eastBound = Math.sin(hdgRad) >= 0;
          const exitHdg = state.lat > 0 ? (eastBound ? 125 : 235) : (eastBound ? 55 : 305);
          const diff = shortestAngleDeg(state.headingDeg, exitHdg);
          const bandT = clamp((absLat - 66) / 10, 0, 1);
          const maxApexTurn = 8 + 22 * bandT;
          targetTurnRate = clamp(diff * (0.45 + 1.35 * bandT), -maxApexTurn, maxApexTurn);
        }
      }
    }
    state.turnRateDegPerSec += (targetTurnRate - state.turnRateDegPerSec) * (1 - Math.exp(-8.0 * dt));
    state.headingDeg = wrapDeg(state.headingDeg + state.turnRateDegPerSec * dt);

    // Serene orbital attitude
    const targetBank = clamp((state.turnRateDegPerSec / p.turnRateDeg) * 0.16, -0.18, 0.18);
    const targetPitch = clamp(Math.sin(elapsedSec * 0.6) * 0.015, -0.04, 0.04);
    state.bankAngleRad += (targetBank - state.bankAngleRad) * (1 - Math.exp(-4.5 * dt));
    state.pitchAngleRad += (targetPitch - state.pitchAngleRad) * (1 - Math.exp(-4.5 * dt));

    // Free orbital flight speed: cruise/boost under manual or autopilot, gentle ISS drift when idle
    if (state.anchored) {
      state.speedDegPerSec *= Math.exp(-5.0 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.015) state.speedDegPerSec = 0;
    } else if (throttle > 0.05) {
      const targetSpeed = (boost ? p.boostSpeedDeg : p.cruiseSpeedDeg) * throttle;
      const accelRate = boost ? 3.8 : 3.0;
      state.speedDegPerSec += (targetSpeed - state.speedDegPerSec) * (1 - Math.exp(-accelRate * dt));
    } else if (throttle < -0.05) {
      if (state.speedDegPerSec > 0.5) {
        state.speedDegPerSec *= Math.exp(-4.5 * dt);
      } else {
        const targetRev = p.reverseSpeedDeg * Math.abs(throttle);
        state.speedDegPerSec += (targetRev - state.speedDegPerSec) * (1 - Math.exp(-3.2 * dt));
      }
    } else if (this._orbitalPaused) {
      // User is dragging Earth in Satellite view -> hold cleanly without fighting their hand
      state.speedDegPerSec *= Math.exp(-8.0 * dt);
      if (Math.abs(state.speedDegPerSec) < 0.015) state.speedDegPerSec = 0;
    } else {
      // Gentle serene ISS-like orbital sweep forward along headingDeg
      state.speedDegPerSec += (p.orbitDriftDeg - state.speedDegPerSec) * (1 - Math.exp(-2.4 * dt));
    }

    // Free great-circle travel over ALL oceans & continents (never blocked by land)
    const stepDeg = state.speedDegPerSec * dt;
    if (Math.abs(stepDeg) > 1e-6) {
      const travelHeading = stepDeg >= 0 ? state.headingDeg : wrapDeg(state.headingDeg + 180);
      this._advanceGreatCircle(
        state.lat,
        state.lon,
        travelHeading,
        Math.abs(stepDeg),
        this._scratchCand
      );
      let nextLat = this._scratchCand.lat;
      if (isIdleDrift) {
        const maxIncl = 76;
        if (nextLat > maxIncl) {
          nextLat = state.lat > maxIncl ? Math.min(nextLat, state.lat) : maxIncl;
        } else if (nextLat < -maxIncl) {
          nextLat = state.lat < -maxIncl ? Math.max(nextLat, state.lat) : -maxIncl;
        }
      }
      state.lat = nextLat;
      state.lon = this._scratchCand.lon;
      if (stepDeg >= 0) {
        state.headingDeg = this._scratchCand.headingDeg;
      }
    }
  }

  /**
   * Exact spherical great-circle step with parallel-transported heading and smooth ±83° polar clamping.
   */
  _advanceGreatCircle(lat, lon, headingDeg, stepDeg, out) {
    const up = latLonToVec3Into(lat, lon, 1, this._vUp).normalize();
    buildTangentFrame(up, this._vEast, this._vNorth);

    const hdgRad = headingDeg * DEG2RAD;
    const cosH = Math.cos(hdgRad);
    const sinH = Math.sin(hdgRad);
    this._vFwd
      .copy(this._vNorth)
      .multiplyScalar(cosH)
      .addScaledVector(this._vEast, sinH)
      .normalize();

    const stepRad = stepDeg * DEG2RAD;
    const cosS = Math.cos(stepRad);
    const sinS = Math.sin(stepRad);

    this._vNextPos
      .copy(up)
      .multiplyScalar(cosS)
      .addScaledVector(this._vFwd, sinS)
      .normalize();

    this._vNextFwd
      .copy(this._vFwd)
      .multiplyScalar(cosS)
      .addScaledVector(up, -sinS)
      .normalize();

    vec3ToLatLonInto(this._vNextPos, this._scratchLL);
    const rawLat = this._scratchLL.lat;
    const clampedLat = clamp(rawLat, -MAX_LAT_DEG, MAX_LAT_DEG);
    const wrappedLon = wrapLon(this._scratchLL.lon);

    // Compute parallel-transported compass heading at the new position
    buildTangentFrame(this._vNextPos, this._vNextEast, this._vNextNorth);
    let nextHdg = wrapDeg(
      Math.atan2(this._vNextFwd.dot(this._vNextEast), this._vNextFwd.dot(this._vNextNorth)) *
        RAD2DEG
    );

    // Gently steer along the ±83° parallel if hitting the polar cap so craft never stalls at poles
    if (rawLat > MAX_LAT_DEG || rawLat < -MAX_LAT_DEG) {
      const eastOrWest = Math.sin(nextHdg * DEG2RAD) >= 0 ? 90 : 270;
      const diff = shortestAngleDeg(nextHdg, eastOrWest);
      nextHdg = wrapDeg(nextHdg + diff * 0.25);
    }

    out.lat = clampedLat;
    out.lon = wrappedLon;
    out.headingDeg = nextHdg;
    return out;
  }

  /**
   * Fast spiral radial water search (0.18..14 deg in 16 azimuths, then deep-inland fallback)
   * to locate the nearest coastal harbor or open-water escape vector.
   */
  _findNearestWater(originLat, originLon, out, skipOrigin = false) {
    const target = out || this._scratchWater;
    target.found = false;
    target.lat = originLat;
    target.lon = originLon;

    if (!skipOrigin && this.isNavigableWater(originLat, originLon)) {
      target.found = true;
      return target;
    }

    // Primary ring search: 0.18 deg..1.6 deg fine coastal escape + up to 14 deg across 16 azimuths
    for (let rIdx = 0; rIdx < WATER_SEARCH_PRIMARY_RADII.length; rIdx++) {
      const distDeg = WATER_SEARCH_PRIMARY_RADII[rIdx];
      let fallbackFound = false;
      let fallbackLat = 0;
      let fallbackLon = 0;
      for (let aIdx = 0; aIdx < WATER_SEARCH_AZIMUTHS_16.length; aIdx++) {
        const az = WATER_SEARCH_AZIMUTHS_16[aIdx];
        this._advanceGreatCircle(originLat, originLon, az, distDeg, this._scratchCand);
        if (this.isNavigableWater(this._scratchCand.lat, this._scratchCand.lon)) {
          if (!skipOrigin) {
            target.found = true;
            target.lat = this._scratchCand.lat;
            target.lon = this._scratchCand.lon;
            return target;
          }
          // When escaping a coastline snag, prefer azimuths with continuing open water
          if (!fallbackFound) {
            fallbackFound = true;
            fallbackLat = this._scratchCand.lat;
            fallbackLon = this._scratchCand.lon;
          }
          this._advanceGreatCircle(originLat, originLon, az, distDeg + 0.18, this._scratchMidLL);
          if (this.isNavigableWater(this._scratchMidLL.lat, this._scratchMidLL.lon)) {
            target.found = true;
            target.lat = this._scratchCand.lat;
            target.lon = this._scratchCand.lon;
            return target;
          }
        }
      }
      if (fallbackFound) {
        target.found = true;
        target.lat = fallbackLat;
        target.lon = fallbackLon;
        return target;
      }
    }

    // Deep-continental fallback (e.g. Eurasian Pole of Inaccessibility)
    for (let rIdx = 0; rIdx < WATER_SEARCH_FALLBACK_RADII.length; rIdx++) {
      const distDeg = WATER_SEARCH_FALLBACK_RADII[rIdx];
      for (let aIdx = 0; aIdx < WATER_SEARCH_AZIMUTHS_24.length; aIdx++) {
        this._advanceGreatCircle(
          originLat,
          originLon,
          WATER_SEARCH_AZIMUTHS_24[aIdx],
          distDeg,
          this._scratchCand
        );
        if (this.isNavigableWater(this._scratchCand.lat, this._scratchCand.lon)) {
          target.found = true;
          target.lat = this._scratchCand.lat;
          target.lon = this._scratchCand.lon;
          return target;
        }
      }
    }

    return target;
  }

  _startCoastGlide(destLat, destLon) {
    const g = this._coastGlide;
    latLonToVec3Into(this._state.lat, this._state.lon, 1, this._vGlideStart).normalize();
    latLonToVec3Into(destLat, destLon, 1, this._vGlideEnd).normalize();
    const dot = clamp(this._vGlideStart.dot(this._vGlideEnd), -1, 1);

    g.active = true;
    g.elapsed = 0;
    g.duration = COAST_GLIDE_DURATION_SEC;
    g.omega = Math.acos(dot);
    g.targetLat = destLat;
    g.targetLon = destLon;
    g.startAlt = this._state.altitude;
    g.endAlt = CRAFT_PROFILES.ship.defaultAltitude;
    g.bearingDeg = bearingDegFast(this._state.lat, this._state.lon, destLat, destLon);

    this._state.transitioningCoast = true;
    this.clearAutopilot();
  }

  _stepCoastGlide(dt, elapsedSec) {
    const g = this._coastGlide;
    const state = this._state;
    g.elapsed += dt;
    const rawT = clamp(g.elapsed / g.duration, 0, 1);
    const ease = rawT * rawT * (3 - 2 * rawT);

    if (g.omega < 1e-4) {
      this._vGlideCur.copy(this._vGlideEnd);
    } else if (g.omega > Math.PI - 0.01) {
      this._vGlideAxis.set(0, 1, 0).cross(this._vGlideStart);
      if (this._vGlideAxis.lengthSq() < 1e-4) this._vGlideAxis.set(1, 0, 0).cross(this._vGlideStart);
      this._vGlideAxis.normalize();
      this._vGlideCur
        .copy(this._vGlideStart)
        .applyAxisAngle(this._vGlideAxis, g.omega * ease)
        .normalize();
    } else {
      const sinO = Math.sin(g.omega);
      const w1 = Math.sin((1 - ease) * g.omega) / sinO;
      const w2 = Math.sin(ease * g.omega) / sinO;
      this._vGlideCur
        .set(
          this._vGlideStart.x * w1 + this._vGlideEnd.x * w2,
          this._vGlideStart.y * w1 + this._vGlideEnd.y * w2,
          this._vGlideStart.z * w1 + this._vGlideEnd.z * w2
        )
        .normalize();
    }

    vec3ToLatLonInto(this._vGlideCur, this._scratchLL);
    state.lat = clamp(this._scratchLL.lat, -MAX_LAT_DEG, MAX_LAT_DEG);
    state.lon = wrapLon(this._scratchLL.lon);
    state.altitude = g.startAlt + (g.endAlt - g.startAlt) * ease;

    const hdgDiff = shortestAngleDeg(state.headingDeg, g.bearingDeg);
    state.headingDeg = wrapDeg(state.headingDeg + hdgDiff * clamp(dt * 8.0, 0, 1));
    state.bankAngleRad *= Math.exp(-8 * dt);
    state.pitchAngleRad *= Math.exp(-8 * dt);
    state.speedDegPerSec *= Math.exp(-6 * dt);
    state.turnRateDegPerSec = 0;

    if (rawT >= 1) {
      state.lat = g.targetLat;
      state.lon = g.targetLon;
      state.altitude = g.endAlt;
      state.speedDegPerSec = 0;
      g.active = false;
      state.transitioningCoast = false;
    }

    // Keep elapsedSec referenced cleanly for consistent signature
    if (elapsedSec < 0) state.pitchAngleRad = 0;
  }

  _computeAltitudeKm(craft, altitude) {
    if (craft === 'ship') return 0;
    if (craft === 'balloon') {
      const t = clamp((altitude - 0.14) / (0.34 - 0.14), 0, 1);
      return 1.2 + t * 3.4;
    }
    if (craft === 'satellite') {
      return Math.round(358 + clamp((altitude - 0.90) / 0.55, 0, 1) * 110);
    }
    const t = clamp((altitude - 0.045) / (0.38 - 0.045), 0, 1);
    return t * 7.5;
  }

  _syncDerivedState(elapsedSec) {
    const state = this._state;
    const p = CRAFT_PROFILES[state.craft] || CRAFT_PROFILES.ship;

    samplePlanetaryWind(state.lat, state.lon, elapsedSec, state.wind);

    state.headingRad = state.headingDeg * DEG2RAD;
    state.worldRadius = GLOBE_RADIUS + state.altitude;
    state.altitudeKm = this._computeAltitudeKm(state.craft, state.altitude);

    const cruiseRef =
      state.craft === 'balloon' ? p.maxCruiseSpeedDeg : p.cruiseSpeedDeg;
    const achievedSpeedDeg = Math.max(0, this._smoothedActualSpeedDeg);
    state.speedNorm = clamp(achievedSpeedDeg / Math.max(cruiseRef, 0.1), 0, 1.6);
    state.speedKt = achievedSpeedDeg * p.ktPerDegPerSec;

    const onWater = this.isNavigableWater(state.lat, state.lon);
    state.onWater = onWater;
    const strait = onWater ? getStraitAtLatLon(state.lat, state.lon) : null;
    state.straitName = strait ? strait.name : null;

    // Update pre-allocated 3D world position & spherical orthonormal basis vectors
    latLonToVec3Into(state.lat, state.lon, 1, state.upVec3).normalize();
    state.posVec3.copy(state.upVec3).multiplyScalar(state.worldRadius);
    buildTangentFrame(state.upVec3, this._vEast, this._vNorth);
    state.forwardVec3
      .copy(this._vNorth)
      .multiplyScalar(Math.cos(state.headingRad))
      .addScaledVector(this._vEast, Math.sin(state.headingRad))
      .normalize();
    state.rightVec3.crossVectors(state.forwardVec3, state.upVec3).normalize();
  }
}

// Keep canonical globe-engine helper imports cleanly referenced for downstream utilities
export { GLOBE_RADIUS, latLonToVec3, vec3ToLatLon, haversineKm, compassBearing };

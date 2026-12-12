import { RegionalMap } from './regional-imagery.js';
import { spaceLandmarkPins } from './landmark-spacing.js';
import * as THREE from 'three';
import {
  EARTH_VERT,
  EARTH_FRAG,
  ATMO_VERT,
  ATMO_FRAG,
  CLOUD_VERT,
  CLOUD_FRAG,
  AURORA_VERT,
  AURORA_FRAG,
  MILKY_WAY_VERT,
  MILKY_WAY_FRAG,
  computeSunDirection
} from './earth-shaders.js';
import * as LandmarkModels from './landmark-models.js';

const createLandmarkModel = LandmarkModels.createLandmarkModel;

export const GLOBE_RADIUS = 10;

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const EARTH_MEAN_RADIUS_KM = 6371;

const MIN_CAM_DIST = 11.5;
const MAX_CAM_DIST = 42.0;
const DEFAULT_CAM_LAT = 20;
const DEFAULT_CAM_LON = 18;
const DEFAULT_CAM_DIST = 24.2;

const MAX_FLING_VEL_DEG_PER_SEC = 95;
const DRAG_VELOCITY_WINDOW_MS = 90;
const DRAG_STALE_RELEASE_MS = 85;
const MICROSTATE_HIT_PX_DESKTOP = 16;
const ENCLAVE_TIGHT_HIT_PX_TOUCH = 20;
const MICROSTATE_HIT_PX_TOUCH = 26;
const LANDMARK_HIT_PX_DESKTOP = 22;
const LANDMARK_HIT_PX_TOUCH = 28;

// Deterministic open-direction screen-space callout offsets (CSS px) for enclave/tiny landlocked
// microstates so clicking anywhere around their visible pearl selects the microstate 100% cleanly
// while host cities (Rome, Rimini, Nice, Feldkirch, Arlon, Barcelona) remain >21px away.
const ENCLAVE_CALLOUT_OFFSETS = {
  VA: [-22, 18],  // SW toward Tyrrhenian Sea, clean away from Rome (E/SE)
  SM: [28, -8],   // ENE toward Adriatic Sea, clean away from Rimini (NE)
  MC: [2, 24],    // SSE into Mediterranean Sea, clean away from Nice (W) & VA (E)
  LI: [14, 10],   // ESE along Alpine Rhine border (CH/AT), NEVER north into Germany (DE)
  AD: [10, -22]   // NNE into France (FR) clear of Spain (ES) & Barcelona (SE)
};
const DEFAULT_ENCLAVE_CALLOUT_OFFSET = [-22, -14];

// All map strokes follow the same shell. Even a few hundredths of a
// world unit creates a visible second coastline when seen from a ship.
const BORDER_RADIUS = GLOBE_RADIUS + 0.002;
const DISPUTED_BORDER_RADIUS = BORDER_RADIUS;
const ADMIN1_BORDER_RADIUS = BORDER_RADIUS;
const HOVER_BORDER_RADIUS = BORDER_RADIUS;
const SELECT_INNER_RADIUS = BORDER_RADIUS;
const SELECT_OUTER_RADIUS = GLOBE_RADIUS + 0.058;
const MICROSTATE_PIN_RADIUS = GLOBE_RADIUS + 0.034;
const LANDMARK_PIN_BASE_RADIUS = GLOBE_RADIUS + 0.045;
const LANDMARK_RELIEF_Y_SCALE = 1.14;
const CLOUD_RADIUS = GLOBE_RADIUS + 0.08;
const AURORA_RADIUS = GLOBE_RADIUS + 0.14;
const ATMO_RADIUS = GLOBE_RADIUS + 0.65;
const MILKY_WAY_RADIUS = 148;
const DISCOVERY_SPARKLE_COUNT = 22;

const LANDMARK_KIND_COLORS = {
  natural: 0x34d399,  // Emerald
  heritage: 0xf5be58, // Antique Gold
  city: 0x38bdf8,     // Ocean Cyan
  culture: 0xfb7185,  // Warm Coral
  wildlife: 0xfb923c  // Amber
};

const TIMEZONE_PRIME_COLOR = '#e5b869'; // Warm Brass Gold — reserved EXCLUSIVELY for UTC 0 (Prime Meridian)

const TIMEZONE_CYCLE_PALETTE = [
  '#4f86b5', // UTC ±1 / ±7  (Ocean Blue)
  '#52a38a', // UTC ±2 / ±8  (Emerald Sage)
  '#c97b63', // UTC ±3 / ±9  (Terracotta Coral)
  '#7c6fb0', // UTC ±4 / ±10 (Royal Indigo)
  '#4998a8', // UTC ±5 / ±11 (Teal)
  '#8aa364'  // UTC ±6 / ±12 (Olive)
];

const TIMEZONE_HALF_HOUR_COLOR = '#b86b99'; // Distinct Warm Plum-Rose for half/quarter-hour offsets (e.g. UTC+5:30)

const UP_VEC = new THREE.Vector3(0, 1, 0);

// The oblique camera approaches from the south. Align each facade to its
// local meridian so a change of longitude never turns it away from the viewer.
function orientLandmark(pin, normal) {
  const east = new THREE.Vector3().crossVectors(UP_VEC, normal);
  if (east.lengthSq() < 1e-8) east.set(1, 0, 0);
  else east.normalize();
  const south = new THREE.Vector3().crossVectors(east, normal);
  pin.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(east, normal, south));
  pin.rotateY(-0.32);
}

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
 * Canonical spherical-to-Cartesian transform (100% consistent across shaders, borders, picking & labels).
 */
export function latLonToVec3(lat, lon, radius = GLOBE_RADIUS) {
  return latLonToVec3Into(lat, lon, radius, new THREE.Vector3());
}

/**
 * Exact inverse of latLonToVec3.
 */
export function vec3ToLatLon(v) {
  const r = v.length() || 1;
  const lat = Math.asin(Math.max(-1, Math.min(1, v.y / r))) * RAD2DEG;
  const lon = Math.atan2(-v.z, v.x) * RAD2DEG;
  return { lat, lon };
}

/**
 * Great-circle Haversine distance in kilometers.
 */
export function haversineKm(lat1, lon1, lat2, lon2) {
  const dLat = (lat2 - lat1) * DEG2RAD;
  const dLon = (lon2 - lon1) * DEG2RAD;
  const a =
    Math.sin(dLat * 0.5) ** 2 +
    Math.cos(lat1 * DEG2RAD) * Math.cos(lat2 * DEG2RAD) * Math.sin(dLon * 0.5) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
  return EARTH_MEAN_RADIUS_KM * c;
}

const COMPASS_8 = [
  { cardinal: 'N', arrow: '↑' },
  { cardinal: 'NE', arrow: '↗' },
  { cardinal: 'E', arrow: '→' },
  { cardinal: 'SE', arrow: '↘' },
  { cardinal: 'S', arrow: '↓' },
  { cardinal: 'SW', arrow: '↙' },
  { cardinal: 'W', arrow: '←' },
  { cardinal: 'NW', arrow: '↖' }
];

/**
 * Initial great-circle compass bearing from (lat1, lon1) to (lat2, lon2).
 * Returns a rich bearing descriptor that coerces to cardinal string via toString()
 * and numeric degrees via valueOf().
 */
export function compassBearing(lat1, lon1, lat2, lon2) {
  const phi1 = lat1 * DEG2RAD;
  const phi2 = lat2 * DEG2RAD;
  const dLambda = (lon2 - lon1) * DEG2RAD;
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const degrees = (Math.atan2(y, x) * RAD2DEG + 360) % 360;
  const idx = Math.round(degrees / 45) % 8;
  const { cardinal, arrow } = COMPASS_8[idx];
  return {
    degrees,
    deg: degrees,
    cardinal,
    direction: cardinal,
    label: cardinal,
    arrow,
    toString() {
      return cardinal;
    },
    valueOf() {
      return degrees;
    }
  };
}

// =============================================================================
// Museum-Grade Cartographic Palettes & Metadata for all 6 Data Lenses
// =============================================================================

const POLITICAL_PALETTE = [
  '#d7b278', // Warm Sand Ochre
  '#7ea88f', // Sage Eucalyptus
  '#c9898d', // Dusty Rose Terracotta
  '#7b9fc4', // Cerulean Slate
  '#bfa0c5', // Soft Lavender Mist
  '#d79b6c', // Apricot Amber
  '#78b4af', // Aegean Seafoam
  '#b5b473'  // Olive Meadow
];

const BIOME_PALETTE = {
  tropical: '#2e9c65',
  desert: '#d7a258',
  savanna: '#ca8a3f',
  alpine: '#7f99b8',
  temperate: '#609a68',
  boreal: '#3d6f65',
  mediterranean: '#ba7e5c',
  island: '#3aa8af',
  steppe: '#b39a5d',
  arctic: '#bcd4e8'
};

export const LANGUAGE_PALETTE = [
  { id: 'indo-european', label: 'Indo-European', color: '#6b97c7' },
  { id: 'sino-tibetan', label: 'Sino-Tibetan', color: '#d2796a' },
  { id: 'afro-asiatic', label: 'Afro-Asiatic', color: '#d5aa58' },
  { id: 'niger-congo', label: 'Niger-Congo', color: '#58a374' },
  { id: 'austronesian', label: 'Austronesian', color: '#43a8a8' },
  { id: 'turkic', label: 'Turkic', color: '#c88753' },
  { id: 'japonic', label: 'Japonic', color: '#cd7da5' },
  { id: 'koreanic', label: 'Koreanic', color: '#9683c8' },
  { id: 'dravidian', label: 'Dravidian', color: '#d68e67' },
  { id: 'austroasiatic', label: 'Austroasiatic', color: '#8ab35c' },
  { id: 'kra-dai', label: 'Kra-Dai', color: '#65b48c' },
  { id: 'uralic', label: 'Uralic', color: '#6f85c4' },
  { id: 'indigenous-americas', label: 'Indigenous Americas', color: '#be7558' },
  { id: 'nilo-saharan', label: 'Nilo-Saharan', color: '#e07a5f' },
  { id: 'other', label: 'Mongolic, Kartvelian & Creole', color: '#939fae' }
];

const MUSIC_PALETTE = {
  south_asian_raga: { label: 'South Asian Raga', color: '#d68a4c' },
  middle_east_maqam: { label: 'Middle Eastern & Maghreb Maqam', color: '#cfa953' },
  east_asian_pentatonic: { label: 'East Asian Pentatonic', color: '#cb6f72' },
  southeast_asian_gamelan: { label: 'SE Asian Gamelan & Gong', color: '#45a59e' },
  west_african_polyrhythm: { label: 'West African Polyrhythm', color: '#4fa36b' },
  east_south_african: { label: 'East & Southern African', color: '#89af56' },
  celtic_western_europe: { label: 'Celtic & Western European', color: '#6492c2' },
  mediterranean_iberian: { label: 'Mediterranean & Iberian', color: '#c57e64' },
  nordic_alpine: { label: 'Nordic & Alpine Folk', color: '#7ea5bf' },
  slavic_balkan: { label: 'Slavic & Balkan Aksak', color: '#9580c2' },
  andean_south_america: { label: 'Andean & South American', color: '#b7749c' },
  latin_caribbean: { label: 'Latin & Caribbean Rhythm', color: '#d4955e' },
  north_american_roots: { label: 'North American Roots', color: '#6e8db5' },
  oceanic_polynesian: { label: 'Oceanic & Polynesian', color: '#4da9c2' }
};

export const LENS_CONFIGS = {
  satellite: {
    id: 'satellite',
    name: 'Satellite',
    label: 'Satellite',
    shortLabel: 'Satellite',
    icon: '🌍',
    description: 'NASA Blue Marble terrain, topographic relief, ocean glint & night-side city lights.',
    legend: []
  },
  political: {
    id: 'political',
    name: 'Political',
    label: 'Political',
    shortLabel: 'Political',
    icon: '🗺',
    description: 'Sovereign nations shaded in harmonious cartographic tones.',
    legend: [
      { id: 'sovereign', label: 'Sovereign Nations', name: 'Sovereign Nations', color: '#d7b278' },
      { id: 'neighbors', label: 'Adjacent Territories', name: 'Adjacent Territories', color: '#7ea88f' },
      { id: 'maritime', label: 'Island & Microstate Pins', name: 'Island & Microstate Pins', color: '#78b4af' },
      { id: 'disputed', label: 'Disputed Territory', name: 'Disputed Territory', color: '#8c96a6', pattern: 'disputed' }
    ]
  },
  biomes: {
    id: 'biomes',
    name: 'Biomes',
    label: 'Biomes',
    shortLabel: 'Biomes',
    icon: '🌿',
    description: 'Primary ecological biomes shaping wildlife, flora, and human cultures.',
    legend: [
      { id: 'tropical', label: 'Tropical Rainforest', name: 'Tropical Rainforest', color: BIOME_PALETTE.tropical },
      { id: 'temperate', label: 'Temperate Forest', name: 'Temperate Forest', color: BIOME_PALETTE.temperate },
      { id: 'boreal', label: 'Boreal Taiga', name: 'Boreal Taiga', color: BIOME_PALETTE.boreal },
      { id: 'mediterranean', label: 'Mediterranean', name: 'Mediterranean', color: BIOME_PALETTE.mediterranean },
      { id: 'savanna', label: 'Savanna', name: 'Savanna', color: BIOME_PALETTE.savanna },
      { id: 'desert', label: 'Arid Desert', name: 'Arid Desert', color: BIOME_PALETTE.desert },
      { id: 'steppe', label: 'Continental Steppe', name: 'Continental Steppe', color: BIOME_PALETTE.steppe },
      { id: 'alpine', label: 'Alpine Highland', name: 'Alpine Highland', color: BIOME_PALETTE.alpine },
      { id: 'island', label: 'Oceanic Island', name: 'Oceanic Island', color: BIOME_PALETTE.island },
      { id: 'arctic', label: 'Arctic & Subarctic', name: 'Arctic & Subarctic', color: BIOME_PALETTE.arctic }
    ]
  },
  languages: {
    id: 'languages',
    name: 'Languages',
    label: 'Languages',
    shortLabel: 'Languages',
    icon: '💬',
    description: 'Major linguistic families spanning continents and ancient migrations.',
    legend: LANGUAGE_PALETTE.map((item) => ({
      id: item.id,
      label: item.label,
      name: item.label,
      color: item.color
    }))
  },
  music: {
    id: 'music',
    name: 'Music',
    label: 'Music',
    shortLabel: 'Music',
    icon: '🎵',
    description: 'Fourteen ethnomusicological traditions, modal scales, and instrument realms.',
    legend: Object.entries(MUSIC_PALETTE).map(([id, info]) => ({
      id,
      label: info.label,
      name: info.label,
      color: info.color
    }))
  },
  timezones: {
    id: 'timezones',
    name: 'Time Zones',
    label: 'Time Zones',
    shortLabel: 'Time Zones',
    icon: '🕒',
    description: 'Real political country UTC offsets shaded across 15° ocean meridian bands.',
    legend: [
      { id: 'utc-zero', label: 'Prime Meridian (UTC 0)', name: 'Prime Meridian (UTC 0)', color: TIMEZONE_PRIME_COLOR },
      { id: 'utc-half', label: 'Half-Hour Offsets (e.g. UTC+5:30)', name: 'Half-Hour Offsets (e.g. UTC+5:30)', color: TIMEZONE_HALF_HOUR_COLOR },
      { id: 'utc-1-7', label: 'UTC ±1 / ±7', name: 'UTC ±1 / ±7', color: TIMEZONE_CYCLE_PALETTE[0] },
      { id: 'utc-2-8', label: 'UTC ±2 / ±8', name: 'UTC ±2 / ±8', color: TIMEZONE_CYCLE_PALETTE[1] },
      { id: 'utc-3-9', label: 'UTC ±3 / ±9', name: 'UTC ±3 / ±9', color: TIMEZONE_CYCLE_PALETTE[2] },
      { id: 'utc-4-10', label: 'UTC ±4 / ±10', name: 'UTC ±4 / ±10', color: TIMEZONE_CYCLE_PALETTE[3] },
      { id: 'utc-5-11', label: 'UTC ±5 / ±11', name: 'UTC ±5 / ±11', color: TIMEZONE_CYCLE_PALETTE[4] },
      { id: 'utc-6-12', label: 'UTC ±6 / ±12', name: 'UTC ±6 / ±12', color: TIMEZONE_CYCLE_PALETTE[5] }
    ]
  }
};

// =============================================================================
// Geometry, Color & Spherical Helpers
// =============================================================================

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const denom = edge1 - edge0;
  if (Math.abs(denom) < 1e-8) return x >= edge1 ? 1 : 0;
  const t = clamp((x - edge0) / denom, 0, 1);
  return t * t * (3 - 2 * t);
}

function wrapLon(lon) {
  let l = ((((lon + 180) % 360) + 360) % 360) - 180;
  if (l === -180 && lon > 0) l = 180;
  return l;
}

function wrapDeltaLon(lon, refLon) {
  let d = lon - refLon;
  if (d > 180) d -= 360;
  else if (d < -180) d += 360;
  return d;
}

function angularDistanceDeg(lat1, lon1, lat2, lon2) {
  const p1 = lat1 * DEG2RAD;
  const p2 = lat2 * DEG2RAD;
  const dLat = p2 - p1;
  const dLon = wrapDeltaLon(lon2, lon1) * DEG2RAD;
  const a =
    Math.sin(dLat * 0.5) ** 2 +
    Math.cos(p1) * Math.cos(p2) * Math.sin(dLon * 0.5) ** 2;
  return 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a))) * RAD2DEG;
}

/**
 * Shortest angular distance in degrees from query (qLat, qLon) to coastline segment (lat1, lon1)-(lat2, lon2).
 */
function pointToSegmentDistDeg(qLat, qLon, lat1, lon1, lat2, lon2) {
  const cosLat = Math.max(0.2, Math.cos(qLat * DEG2RAD));
  const x1 = wrapDeltaLon(lon1, qLon) * cosLat;
  const y1 = lat1 - qLat;
  const x2 = wrapDeltaLon(lon2, qLon) * cosLat;
  const y2 = lat2 - qLat;

  const dx = x2 - x1;
  const dy = y2 - y1;
  // Ignore antimeridian-crossing wrap edges
  if (Math.abs(dx) > 120) return Math.min(Math.hypot(x1, y1), Math.hypot(x2, y2));

  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-10) return Math.hypot(x1, y1);
  const t = clamp(-(x1 * dx + y1 * dy) / lenSq, 0, 1);
  const px = x1 + t * dx;
  const py = y1 + t * dy;
  return Math.hypot(px, py);
}

/**
 * Shortest 2D Euclidean distance from point (px, py) to segment (ax, ay)-(bx, by).
 */
function pointToSegmentDist2D(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(px - ax, py - ay);
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1);
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Critically-damped spring-pop entrance curve (0 -> 1.14 -> 1.0 over normalized t in [0, 1]).
 */
function evalLandmarkPopScale(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const raw = 1 - Math.exp(-3.12 * t) * Math.cos(4.85 * t);
  if (t > 0.84) {
    const blend = (t - 0.84) / 0.16;
    const smooth = blend * blend * (3 - 2 * blend);
    return raw + (1 - raw) * smooth;
  }
  return raw;
}

/**
 * Generate a lightweight radial dark contact AO shadow texture for grounding 3D landmark plinths.
 */
function createContactShadowTexture() {
  if (typeof document === 'undefined') {
    return makeSolidTexture(4, 10, 22, 110);
  }
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return makeSolidTexture(4, 10, 22, 110);
  const cx = size * 0.5;
  const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
  grad.addColorStop(0.0, 'rgba(3, 8, 18, 0.58)');
  grad.addColorStop(0.48, 'rgba(3, 8, 18, 0.32)');
  grad.addColorStop(0.78, 'rgba(3, 8, 18, 0.09)');
  grad.addColorStop(1.0, 'rgba(3, 8, 18, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function resolveLanguageColor(rawFamily) {
  const f = String(rawFamily || '').toLowerCase();
  if (f.includes('nilo-saharan') || f.includes('nilo saharan') || f.includes('nilotic')) {
    return LANGUAGE_PALETTE[13].color;
  }
  if (f.includes('indo-european')) return LANGUAGE_PALETTE[0].color;
  if (f.includes('sino-tibetan')) return LANGUAGE_PALETTE[1].color;
  if (f.includes('afro-asiatic') || f.includes('afroasiatic')) return LANGUAGE_PALETTE[2].color;
  if (f.includes('niger-congo')) return LANGUAGE_PALETTE[3].color;
  if (f.includes('austronesian')) return LANGUAGE_PALETTE[4].color;
  if (f.includes('turkic')) return LANGUAGE_PALETTE[5].color;
  if (f.includes('japonic')) return LANGUAGE_PALETTE[6].color;
  if (f.includes('koreanic')) return LANGUAGE_PALETTE[7].color;
  if (f.includes('dravidian')) return LANGUAGE_PALETTE[8].color;
  if (f.includes('austroasiatic')) return LANGUAGE_PALETTE[9].color;
  if (f.includes('kra-dai') || f.includes('tai-kadai')) return LANGUAGE_PALETTE[10].color;
  if (f.includes('uralic')) return LANGUAGE_PALETTE[11].color;
  if (
    f.includes('indigenous') ||
    f.includes('quechua') ||
    f.includes('aymara') ||
    f.includes('tupi') ||
    f.includes('mayan') ||
    f.includes('nahuatl')
  ) {
    return LANGUAGE_PALETTE[12].color;
  }
  return LANGUAGE_PALETTE[14].color;
}

export function resolveTimezoneColor(utcOffset) {
  const utc = Number.isFinite(Number(utcOffset)) ? Number(utcOffset) : 0;
  const roundedUtc = Math.round(utc);
  const isHalfHour = Math.abs(utc - roundedUtc) > 0.12;
  if (isHalfHour) {
    return TIMEZONE_HALF_HOUR_COLOR;
  }
  if (roundedUtc === 0) {
    return TIMEZONE_PRIME_COLOR;
  }
  const cycleLen = TIMEZONE_CYCLE_PALETTE.length;
  const idx = (Math.abs(roundedUtc) - 1) % cycleLen;
  return TIMEZONE_CYCLE_PALETTE[idx];
}

function resolveBiomeColor(rawBiome) {
  const b = String(rawBiome || 'temperate').toLowerCase().trim();
  return BIOME_PALETTE[b] || BIOME_PALETTE.temperate;
}

function resolveMusicColor(rawRegion) {
  const r = String(rawRegion || '').toLowerCase().trim();
  if (MUSIC_PALETTE[r]) return MUSIC_PALETTE[r].color;
  // Graceful fallback substring matching
  if (r.includes('south_asian') || r.includes('raga')) return MUSIC_PALETTE.south_asian_raga.color;
  if (r.includes('middle_east') || r.includes('maqam') || r.includes('north_african')) return MUSIC_PALETTE.middle_east_maqam.color;
  if (r.includes('east_asian') || r.includes('pentatonic')) return MUSIC_PALETTE.east_asian_pentatonic.color;
  if (r.includes('gamelan') || r.includes('southeast_asian')) return MUSIC_PALETTE.southeast_asian_gamelan.color;
  if (r.includes('west_african')) return MUSIC_PALETTE.west_african_polyrhythm.color;
  if (r.includes('african')) return MUSIC_PALETTE.east_south_african.color;
  if (r.includes('celtic') || r.includes('western_europe')) return MUSIC_PALETTE.celtic_western_europe.color;
  if (r.includes('mediterranean') || r.includes('iberian')) return MUSIC_PALETTE.mediterranean_iberian.color;
  if (r.includes('nordic') || r.includes('alpine')) return MUSIC_PALETTE.nordic_alpine.color;
  if (r.includes('slavic') || r.includes('balkan')) return MUSIC_PALETTE.slavic_balkan.color;
  if (r.includes('andean') || r.includes('south_america')) return MUSIC_PALETTE.andean_south_america.color;
  if (r.includes('latin') || r.includes('caribbean')) return MUSIC_PALETTE.latin_caribbean.color;
  if (r.includes('north_american')) return MUSIC_PALETTE.north_american_roots.color;
  if (r.includes('oceanic') || r.includes('polynesian')) return MUSIC_PALETTE.oceanic_polynesian.color;
  return '#7b9fc4';
}

function makeSolidTexture(r, g, b, a = 255) {
  const data = new Uint8Array([r, g, b, a]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Unwrap a ring of [lon, lat] points so consecutive points never jump across ±180°,
 * and compute its exact spherical bbox and approximate angular area weight.
 */
function analyzePolygon(rings, coordScale = 1) {
  const normalizedRings = [];
  let minLat = 90;
  let maxLat = -90;
  let minUnwrappedLon = Infinity;
  let maxUnwrappedLon = -Infinity;

  for (const rawRing of rings) {
    if (!Array.isArray(rawRing) || rawRing.length < 3) continue;
    let pts;
    if (typeof rawRing[0] === 'number') {
      // Flattened [lon0, lat0, lon1, lat1, ...]
      pts = [];
      for (let i = 0; i + 1 < rawRing.length; i += 2) {
        pts.push([rawRing[i] / coordScale, rawRing[i + 1] / coordScale]);
      }
    } else {
      pts = rawRing.map((p) => [p[0] / coordScale, p[1] / coordScale]);
    }
    if (pts.length < 3) continue;

    // Unwrap ring continuously for fast canvas drawing and bbox computation
    const unwrapped = new Array(pts.length);
    let prevLon = pts[0][0];
    let rMinLat = 90;
    let rMaxLat = -90;
    let rMinLon = Infinity;
    let rMaxLon = -Infinity;

    for (let i = 0; i < pts.length; i++) {
      let lon = pts[i][0];
      const lat = pts[i][1];
      if (i > 0) {
        while (lon - prevLon > 180) lon -= 360;
        while (lon - prevLon < -180) lon += 360;
      }
      unwrapped[i] = [lon, lat];
      prevLon = lon;
      if (lat < rMinLat) rMinLat = lat;
      if (lat > rMaxLat) rMaxLat = lat;
      if (lon < rMinLon) rMinLon = lon;
      if (lon > rMaxLon) rMaxLon = lon;
    }

    if (normalizedRings.length === 0) {
      minLat = rMinLat;
      maxLat = rMaxLat;
      minUnwrappedLon = rMinLon;
      maxUnwrappedLon = rMaxLon;
    }
    normalizedRings.push({
      pts,
      unwrapped,
      minUnwrappedLon: rMinLon,
      maxUnwrappedLon: rMaxLon,
      minLat: rMinLat,
      maxLat: rMaxLat
    });
  }

  if (normalizedRings.length === 0) return null;

  const lonSpan = Math.min(360, maxUnwrappedLon - minUnwrappedLon);
  const latSpan = maxLat - minLat;
  const centerLon = wrapLon((minUnwrappedLon + maxUnwrappedLon) * 0.5);
  const centerLat = (minLat + maxLat) * 0.5;
  const crossesAntimeridian = minUnwrappedLon < -180 || maxUnwrappedLon > 180;
  const isPolarCap = lonSpan > 320 && (minLat < -75 || maxLat > 75);

  return {
    rings: normalizedRings,
    minLat,
    maxLat,
    minUnwrappedLon,
    maxUnwrappedLon,
    lonSpan,
    latSpan,
    centerLon,
    centerLat,
    crossesAntimeridian,
    isPolarCap,
    approxAreaDeg2: lonSpan * latSpan * Math.max(0.15, Math.cos(centerLat * DEG2RAD))
  };
}

/**
 * Antimeridian-safe 2D spherical ray-casting point-in-ring test.
 * Shifts every edge longitude into (-180, +180] relative to queryLon.
 */
function pointInRingSpherical(qLat, qLon, pts) {
  let inside = false;
  const n = pts.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const y1 = pts[i][1];
    const y2 = pts[j][1];
    if ((y1 > qLat) === (y2 > qLat)) continue;

    const x1 = wrapDeltaLon(pts[i][0], qLon);
    const x2 = wrapDeltaLon(pts[j][0], qLon);
    // Ignore edges wrapping around the opposite side of the Earth
    if (Math.abs(x2 - x1) > 180) continue;

    const t = (qLat - y1) / (y2 - y1);
    const xIntersect = x1 + t * (x2 - x1);
    if (xIntersect > 0) inside = !inside;
  }
  return inside;
}

function pointInPolygonSpherical(qLat, qLon, poly) {
  if (qLat < poly.minLat - 0.001 || qLat > poly.maxLat + 0.001) return false;

  if (!poly.isPolarCap && poly.lonSpan < 340) {
    const dLon = Math.abs(wrapDeltaLon(qLon, poly.centerLon));
    if (dLon > poly.lonSpan * 0.5 + 0.5) return false;
  }

  // Outer ring
  if (!pointInRingSpherical(qLat, qLon, poly.rings[0].pts)) return false;

  // Exclude holes (e.g., Lesotho inside South Africa)
  for (let r = 1; r < poly.rings.length; r++) {
    if (pointInRingSpherical(qLat, qLon, poly.rings[r].pts)) return false;
  }
  return true;
}

/**
 * Build sphere-hugging line segment vertices from an array of analyzed polygons.
 * Automatically subdivides long straight border edges (> 1.5°) so lines never sink beneath Earth's curvature,
 * and splits/skips antimeridian jumps cleanly.
 */
function appendPolygonsToSegments(polygons, radius, outCoords) {
  const MAX_STEP_DEG = 1.6;
  for (const poly of polygons) {
    for (const ring of poly.rings) {
      const pts = ring.pts;
      const n = pts.length;
      if (n < 2) continue;

      for (let i = 0; i < n; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const lon1 = p1[0];
        const lat1 = p1[1];
        const lon2 = p2[0];
        const lat2 = p2[1];

        let dLon = lon2 - lon1;
        if (Math.abs(dLon) > 180) {
          // Wrap smoothly across ±180° via shortest longitudinal arc
          if (dLon > 180) dLon -= 360;
          else if (dLon < -180) dLon += 360;
        }
        const dLat = lat2 - lat1;
        const span = Math.hypot(dLon, dLat);
        if (span < 1e-5) continue;

        const steps = span > MAX_STEP_DEG ? Math.min(48, Math.ceil(span / MAX_STEP_DEG)) : 1;
        let prev = latLonToVec3(lat1, lon1, radius);
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const curLat = lat1 + dLat * t;
          const curLon = wrapLon(lon1 + dLon * t);
          const cur = latLonToVec3(curLat, curLon, radius);
          outCoords.push(prev.x, prev.y, prev.z, cur.x, cur.y, cur.z);
          prev = cur;
        }
      }
    }
  }
}

/**
 * Build delicate hardware-independent dashed 3D border segments hugging the sphere
 * (used for non-self-governing / disputed territories like Western Sahara).
 */
function appendPolygonsToDashedSegments(polygons, radius, outCoords, dashDeg = 0.42, gapDeg = 0.28) {
  const cycle = dashDeg + gapDeg;
  const MAX_SUB_DEG = 0.85;
  for (const poly of polygons) {
    for (const ring of poly.rings) {
      const pts = ring.pts;
      const n = pts.length;
      if (n < 2) continue;
      let phase = 0;

      for (let i = 0; i < n; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const lon1 = p1[0];
        const lat1 = p1[1];
        const lon2 = p2[0];
        const lat2 = p2[1];

        let dLon = lon2 - lon1;
        if (dLon > 180) dLon -= 360;
        else if (dLon < -180) dLon += 360;
        const dLat = lat2 - lat1;
        const cosLat = Math.max(0.2, Math.cos(((lat1 + lat2) * 0.5) * DEG2RAD));
        const segLen = Math.hypot(dLon * cosLat, dLat);
        if (segLen < 1e-5) continue;

        let walked = 0;
        while (walked < segLen - 1e-6) {
          const inDash = phase < dashDeg;
          const remInPhase = inDash ? dashDeg - phase : cycle - phase;
          const step = Math.min(segLen - walked, remInPhase);
          if (inDash && step > 1e-4) {
            const t0 = walked / segLen;
            const t1 = (walked + step) / segLen;
            const subSteps = step > MAX_SUB_DEG ? Math.ceil(step / MAX_SUB_DEG) : 1;
            let prev = latLonToVec3(lat1 + dLat * t0, wrapLon(lon1 + dLon * t0), radius);
            for (let s = 1; s <= subSteps; s++) {
              const tt = t0 + (t1 - t0) * (s / subSteps);
              const cur = latLonToVec3(lat1 + dLat * tt, wrapLon(lon1 + dLon * tt), radius);
              outCoords.push(prev.x, prev.y, prev.z, cur.x, cur.y, cur.z);
              prev = cur;
            }
          }
          walked += step;
          phase = (phase + step) % cycle;
        }
      }
    }
  }
}

/**
 * Pack Natural Earth Admin-1 state/province rings into a single LineSegments vertex array
 * hugging the sphere at `radius`, subdividing long segments so borders never dip beneath terrain.
 */
function appendAdmin1StatesToSegments(states, radius, outCoords) {
  const MAX_STEP_DEG = 1.4;
  for (const st of states) {
    const rings = st?.rings;
    if (!Array.isArray(rings)) continue;
    for (const ring of rings) {
      if (!Array.isArray(ring) || ring.length < 2) continue;
      const n = ring.length;
      for (let i = 0; i < n - 1; i++) {
        const p1 = ring[i];
        const p2 = ring[i + 1];
        if (!p1 || !p2) continue;
        const lon1 = p1[0];
        const lat1 = p1[1];
        const lon2 = p2[0];
        const lat2 = p2[1];

        const dLon = lon2 - lon1;
        if (Math.abs(dLon) > 120) continue; // Guard against antimeridian seam jumps
        const dLat = lat2 - lat1;
        const span = Math.hypot(dLon, dLat);
        if (span < 1e-5) continue;

        const steps = span > MAX_STEP_DEG ? Math.min(36, Math.ceil(span / MAX_STEP_DEG)) : 1;
        let prev = latLonToVec3(lat1, lon1, radius);
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const cur = latLonToVec3(lat1 + dLat * t, wrapLon(lon1 + dLon * t), radius);
          outCoords.push(prev.x, prev.y, prev.z, cur.x, cur.y, cur.z);
          prev = cur;
        }
      }
    }
  }
}

/**
 * Draw an analyzed polygon (outer ring + holes) onto an equirectangular Canvas2D
 * with zero antimeridian streaking across ±180°!
 */
function drawPolygonOnEquirectCanvas(ctx, poly, W, H, fillStyle, strokeStyle = null, lineWidth = 0) {
  const shifts = [0];
  if (poly.minUnwrappedLon < -180) shifts.push(360);
  if (poly.maxUnwrappedLon > 180) shifts.push(-360);

  for (const shift of shifts) {
    ctx.beginPath();
    for (const ring of poly.rings) {
      const pts = ring.unwrapped;
      if (!pts || pts.length < 3) continue;

      const x0 = ((pts[0][0] + shift + 180) / 360) * W;
      const y0 = ((90 - pts[0][1]) / 180) * H;
      ctx.moveTo(x0, y0);
      for (let i = 1; i < pts.length; i++) {
        const x = ((pts[i][0] + shift + 180) / 360) * W;
        const y = ((90 - pts[i][1]) / 180) * H;
        ctx.lineTo(x, y);
      }

      // Close polar cap rings (e.g., Antarctica) cleanly along the pole edge
      if (poly.isPolarCap && Math.abs(pts[pts.length - 1][0] - pts[0][0]) > 300) {
        const poleY = poly.centerLat < 0 ? H : 0;
        const xLast = ((pts[pts.length - 1][0] + shift + 180) / 360) * W;
        ctx.lineTo(xLast, poleY);
        ctx.lineTo(x0, poleY);
      }
      ctx.closePath();
    }

    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill('evenodd');
    }
    if (strokeStyle && lineWidth > 0) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }
}

// =============================================================================
// Custom Lightweight Shaders for Starfield, Microstate Pearls & Capital Spire
// =============================================================================

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsNav;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vColor = color;
    float tw1 = sin(uTime * aSpeed + aPhase);
    float tw2 = sin(uTime * aSpeed * 1.63 + aPhase * 2.17);
    vTwinkle = 0.74 + 0.18 * tw1 + 0.08 * tw2;
    vIsNav = smoothstep(2.55, 2.95, aSize);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (225.0 / max(-mvPos.z, 1.0)), 1.35, 8.2);
  }
`;

const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsNav;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.06, d) * 0.36;
    // Whisper-subtle 4-point optical glint reserved strictly for bright navigation stars (~8%)
    float crossSpikes =
      (exp(-abs(c.x) * 26.0) * exp(-abs(c.y) * 5.2) +
       exp(-abs(c.y) * 26.0) * exp(-abs(c.x) * 5.2)) * 0.24 * vIsNav;
    float alpha = clamp((core + halo + crossSpikes) * vTwinkle, 0.0, 1.0);
    gl_FragColor = vec4(vColor * (1.05 + core * 0.55), alpha);
    #include <colorspace_fragment>
  }
`;

const SPARKLE_VERT = /* glsl */ `
  attribute vec3 aVelocity;
  attribute vec2 aSeed;
  uniform float uProgress;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    float delay = aSeed.x * 0.16;
    float localT = clamp((uProgress - delay) / max(0.001, 1.0 - delay), 0.0, 1.0);
    float riseEase = 1.0 - pow(max(1.0 - localT, 0.0), 2.3);
    vec3 displaced = position + aVelocity * riseEase;
    vAlpha = smoothstep(0.0, 0.14, localT) * (1.0 - smoothstep(0.45, 1.0, localT));
    vWarmth = aSeed.y;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float baseSize = mix(2.4, 4.8, aSeed.y) * (1.0 - localT * 0.45);
    gl_PointSize = clamp(baseSize * uPixelRatio * (22.0 / max(-mvPos.z, 1.0)), 1.5, 9.5);
  }
`;

const SPARKLE_FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    if (vAlpha < 0.005) discard;
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    float halo = smoothstep(0.5, 0.08, d) * 0.48;
    vec3 col = mix(vec3(1.0, 0.78, 0.34), vec3(1.0, 0.96, 0.78), clamp(core + vWarmth * 0.35, 0.0, 1.0));
    gl_FragColor = vec4(col, (core + halo) * vAlpha * 0.92);
    #include <colorspace_fragment>
  }
`;

const PEARL_VERT = /* glsl */ `
  varying vec2 vUv;
  uniform float uPinScale;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position * uPinScale, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const PEARL_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uOpacity;

  void main() {
    vec2 c = vUv - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    float pulse = 0.86 + 0.14 * sin(uTime * 2.6);
    float core = smoothstep(0.24, 0.04, d);
    float ring = smoothstep(0.46, 0.34, d) * smoothstep(0.20, 0.32, d) * 0.72;
    float halo = smoothstep(0.50, 0.10, d) * 0.45;

    vec3 pearlCore = vec3(1.0, 0.96, 0.84);
    vec3 pearlGlow = vec3(0.48, 0.88, 1.0);
    vec3 col = mix(pearlGlow, pearlCore, core);
    float alpha = (core * 0.95 + ring * pulse + halo * 0.55) * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

const SPIRE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SPIRE_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    float verticalFade = pow(1.0 - vUv.y, 1.65);
    float pulse = 0.82 + 0.18 * sin(uTime * 3.8 - vUv.y * 5.0);
    vec3 col = mix(vec3(1.0, 0.84, 0.42), vec3(0.44, 0.88, 1.0), vUv.y);
    gl_FragColor = vec4(col * 1.15, verticalFade * 0.88 * pulse);
  }
`;

// =============================================================================
// GlobeEngine Class
// =============================================================================

export class GlobeEngine {
  /**
   * @param {HTMLElement} containerEl
   * @param {{
   *   countries?: Array<object>|Record<string, object>,
   *   geoData?: object,
   *   onSelectCountry?: (country: object|null) => void,
   *   onHoverCountry?: (country: object|null, clientX: number|null, clientY: number|null) => void,
   *   onDisputedSelect?: (disputed: object) => void,
   *   onSelectLandmark?: (landmark: object|null, country: object|null, screenPos: {x:number,y:number,visible:boolean}|null) => void,
   *   onHoverLandmark?: (landmark: object|null, clientX: number|null, clientY: number|null) => void,
   *   onReticleCountry?: (country: object|null) => void,
   *   onCameraChange?: (state: object) => void
   * }} [options]
   */
  constructor(containerEl, options = {}) {
    this.containerEl = containerEl;
    this.onSelectCountry = options.onSelectCountry || null;
    this.onHoverCountry = options.onHoverCountry || null;
    this.onDisputedSelect = options.onDisputedSelect || null;
    this.onSelectLandmark = options.onSelectLandmark || null;
    this.onHoverLandmark = options.onHoverLandmark || null;
    this.onReticleCountry = options.onReticleCountry || null;
    this.onCameraChange = options.onCameraChange || null;

    // Normalize countries list & lookup map
    const rawCountries = Array.isArray(options.countries)
      ? options.countries
      : Object.values(options.countries || {});

    this.countries = [];
    this.countryByIso = new Map();
    this.microstates = [];
    this.enclaveMicrostates = [];
    this.oceanMicrostates = [];

    for (const raw of rawCountries) {
      if (!raw) continue;
      const iso2 = String(raw.iso2 || raw.code || raw.cca2 || raw.id || '').toUpperCase();
      if (!iso2) continue;

      const lat = Number(raw.lat ?? raw.centroidLat ?? raw.labelLat ?? 0);
      const lon = Number(raw.lon ?? raw.lng ?? raw.centroidLon ?? raw.labelLon ?? 0);
      const area = Number(raw.area ?? raw.areaKm2 ?? 10000);
      const hasLandBorders = Array.isArray(raw.borders) && raw.borders.length > 0;
      const isEnclaveCallout = Boolean(
        ENCLAVE_CALLOUT_OFFSETS[iso2] || (area > 0 && area < 500 && hasLandBorders)
      );
      const isMicrostate = Boolean(raw.isMicrostate || isEnclaveCallout || (area > 0 && area < 4500));

      const entry = {
        ...raw,
        iso2,
        name: raw.name || raw.commonName || iso2,
        lat: Number.isFinite(lat) ? lat : 0,
        lon: Number.isFinite(lon) ? lon : 0,
        capital: raw.capital || '',
        capitalLat: Number.isFinite(Number(raw.capitalLat)) ? Number(raw.capitalLat) : lat,
        capitalLon: Number.isFinite(Number(raw.capitalLon)) ? Number(raw.capitalLon) : lon,
        area: Number.isFinite(area) ? area : 10000,
        isMicrostate,
        isEnclaveCallout,
        colorIndex: Number.isFinite(Number(raw.colorIndex))
          ? Math.abs(Math.floor(Number(raw.colorIndex))) % POLITICAL_PALETTE.length
          : hashString(iso2) % POLITICAL_PALETTE.length,
        utcOffset: Number.isFinite(Number(raw.utcOffset))
          ? Number(raw.utcOffset)
          : Math.round((Number.isFinite(lon) ? lon : 0) / 15),
        biome: String(raw.biome || raw.primaryBiome || 'temperate').toLowerCase(),
        languageFamily: raw.languageFamily || raw.langFamily || raw.language?.family || 'Other',
        musicRegion: raw.musicRegion || raw.music?.region || 'celtic_western_europe'
      };

      this.countries.push(entry);
      this.countryByIso.set(iso2, entry);
      if (isMicrostate) {
        this.microstates.push(entry);
        if (isEnclaveCallout) {
          this.enclaveMicrostates.push(entry);
        } else {
          this.oceanMicrostates.push(entry);
        }
      }
    }

    // Normalize Natural Earth polygon geometry (sovereign nations + optional disputed territories)
    this.geoByIso = new Map();
    this.geoList = [];
    this.disputedList = [];
    this.disputedById = new Map();
    this._normalizeGeoData(options.geoData);

    // Camera spherical orbit state
    this.camLat = DEFAULT_CAM_LAT;
    this.camLon = DEFAULT_CAM_LON;
    this.camDist = DEFAULT_CAM_DIST;
    this.velLat = 0;
    this.velLon = 0;

    // Timestamped framerate-independent trackball & true sphere-hit arcball drag state
    this._dragSamples = [];
    this._activePointerIds = new Set();
    this._didDragInGesture = false;
    this._usedArcballInGesture = false;
    this._flingCommitted = false;
    this._wasMultiTouch = false;
    this._lastDragMs = 0;
    this._lastSampleMs = 0;
    this._lastPointerType = 'mouse';
    this._arcballActive = false;
    this._grabLatLon = null;
    this._lastDragClientX = null;
    this._lastDragClientY = null;
    this._livePointerX = null;
    this._livePointerY = null;
    this._passiveGrabLatLon = null;
    this._onCanvasPointerDown = null;
    this._onCanvasPointerMove = null;
    this._onWindowPointerUp = null;
    this._onWindowPointerCancel = null;

    // Drawer / bottom-sheet smooth viewport offset
    this._viewOffsetX = 0;
    this._viewOffsetY = 0;
    this._targetViewOffsetX = 0;
    this._targetViewOffsetY = 0;

    // Active fly-to animation state
    this._flyAnim = null;

    // Lens, sun & fog state (with smooth shader transitions)
    this.lens = 'satellite';
    this._lensOpacityCurrent = 0;
    this._lensOpacityTarget = 0;

    this.sunMode = 'daylight';
    this._daylightBoostCurrent = 1;
    this._daylightBoostTarget = 1;
    this._sunDirCurrent = computeSunDirection(new Date(), 'daylight');
    this._sunDirTarget = this._sunDirCurrent.clone();

    this.fogOfWar = false;
    this._fogStrengthCurrent = 0;
    this._fogStrengthTarget = 0;
    this.visitedSet = new Set();
    this._fogTrailPoints = [];
    this._fogDirty = false;
    this._lastFogUploadMs = 0;

    // External per-frame hook, custom 3rd-person camera pose & Voyage cloud style (100% opt-in)
    this._externalFrameHook = null;
    this._customCameraPose = null;
    this._customCamPos = new THREE.Vector3();
    this._customCamTarget = new THREE.Vector3();
    this._customCamUp = new THREE.Vector3(0, 1, 0);
    this._customCameraPoseObj = {
      position: this._customCamPos,
      target: this._customCamTarget,
      up: this._customCamUp
    };
    this._voyageCloudStyle = false;
    this._tiltCurrentRad = 0;

    // Selection, hover & deep country detail state (Admin-1 + 3D Landmarks)
    this.selectedIso2 = null;
    this.hoveredIso2 = null;
    this.hoveredDisputed = null;
    this._hoverActive = false;
    this._countryBorderGeoCache = new Map();
    this._detailIso2 = null;
    this._activeAdmin1 = null;
    this._activeLandmarks = [];
    this.selectedLandmark = null;
    this.hoveredLandmark = null;
    this._admin1LinesMesh = null;
    this._admin1FadeStartMs = 0;
    this._landmarksSpawnStartMs = 0;
    this._landmarkPinItems = [];
    this._detailSharedGeos = [];
    this._detailVersion = 0;
    this._detailIsCompact = false;
    this._detailOrbLiftBase = 0.28;
    this._currentLandmarkPinScale = 1.0;
    this._currentPearlScale = 1.0;
    this._landmarkShadowTex = null;
    this._ambientLandmarksGroup = null;
    this._ambientLandmarkItems = [];
    this._ambientSharedGeos = [];
    this._enclaveCalloutOverrides = new Map();

    // Radio Spin reticle tracking
    this.radioSpinEnabled = false;
    this._lastReticleIso2 = null;
    this._lastReticleCheckMs = 0;

    // Travel, comparison bridge, expedition route & discovery ripple animation state
    this._travelArcState = null;
    this._travelArcMeta = null;
    this._comparisonBridgeState = null;
    this._comparisonBridgeMeta = null;
    this._expeditionRouteState = null;
    this._discoveryRipple = { active: false, startMs: 0, durationMs: 1250 };
    this._discoverySparkleState = { active: false, startMs: 0, durationMs: 1120 };

    // Texture fade-in & progressive 8K upgrade state
    this._texturesLoadedCount = 0;
    this._hasTexturesCurrent = 0;
    this._hasTexturesTarget = 0;
    this._hasCloudsTarget = 0;
    this._hasCloudsCurrent = 0;
    this._day8kLoaded = false;
    this._day2kTexture = null;
    this.dayTextureResolution = '2k';

    // Frame listeners (used by LabelEngine & optional observers)
    this._frameListeners = new Set();
    this._frameCount = 0;

    // Rolling FPS tracker
    this.fps = 60;
    this._fpsAccum = 0;
    this._fpsFrames = 0;
    this._lastFrameMs = 0;
    this._elapsedSec = 0;

    // Three.js objects initialized in init()
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this._hemiLight = null;
    this._sunLight = null;
    this._rimLight = null;
    this.raycaster = new THREE.Raycaster();
    this._mathPickSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), GLOBE_RADIUS);
    this._tempHitVec = new THREE.Vector3();
    this._pickSphere = null;
    this._earthMesh = null;
    this._earthUniforms = null;
    this._cloudMesh = null;
    this._cloudUniforms = null;
    this._auroraMesh = null;
    this._auroraUniforms = null;
    this._atmoMesh = null;
    this._atmoUniforms = null;
    this._milkyWayMesh = null;
    this._milkyWayUniforms = null;
    this._starPoints = null;
    this._starUniforms = null;
    this._discoverySparklePoints = null;
    this._discoverySparkleUniforms = null;
    this._bordersCasingMesh = null;
    this._bordersMesh = null;
    this._disputedBordersCasingMesh = null;
    this._disputedBordersMesh = null;
    this._disputedHatchPattern = null;
    this._microstatePinsMesh = null;
    this._pearlUniforms = null;
    this._countryDetailGroup = null;
    this._hoverGroup = null;
    this._selectGroup = null;
    this._beaconGroup = null;
    this._beaconRings = [];
    this._spireUniforms = null;
    this._travelArcGroup = null;
    this._comparisonBridgeGroup = null;
    this._expeditionRouteGroup = null;
    this._borderHopGroup = null;
    this._constellationGroup = null;

    // Dynamic 2D canvas textures for Data Lenses & Fog-of-War
    this._lensCanvas = null;
    this._lensCtx = null;
    this._lensTexture = null;
    this._fogCanvas = null;
    this._fogCtx = null;
    this._fogTexture = null;

    // Lifecycle
    this._rafId = null;
    this._resizeObserver = null;
    this._onWindowResize = null;
    this._onExternalFlyTo = null;
    this._disposed = false;
    this._initialized = false;
    this._width = 1;
    this._height = 1;
    this._dpr = 1;
    this._placeholderTextures = [];
    this._loadedTextures = [];
    this._tempVec = new THREE.Vector3();
    this._tempCamDir = new THREE.Vector3();
    this._camDir = new THREE.Vector3();
    this._camSurfacePt = new THREE.Vector3();
    this._camEast = new THREE.Vector3();
    this._camNorth = new THREE.Vector3();
    this._camPosVec = new THREE.Vector3();
    this._hemiDirScratch = new THREE.Vector3();
    this._silBasePt = new THREE.Vector3();
    this._silTopPt = new THREE.Vector3();
    this._silProjVec = new THREE.Vector3();
    this._silNormal = new THREE.Vector3();
    this._silEast = new THREE.Vector3();
    this._silNorth = new THREE.Vector3();
    this._silSamplePt = new THREE.Vector3();
    this._pickRayDir = new THREE.Vector3();
    this._pickLat = 0;
    this._pickLon = 0;
  }

  // ---------------------------------------------------------------------------
  // GeoData Normalization
  // ---------------------------------------------------------------------------

  _normalizeGeoData(geoData) {
    if (!geoData) return;

    const coordScale =
      Number.isFinite(Number(geoData.scale)) && Number(geoData.scale) > 1
        ? Number(geoData.scale)
        : Number.isFinite(Number(geoData.coordScale)) && Number(geoData.coordScale) > 1
        ? Number(geoData.coordScale)
        : 1;

    // Collect raw country entries regardless of whether geoData.countries is Array, Map/Object, or FeatureCollection
    const rawEntries = [];
    if (Array.isArray(geoData.countries)) {
      for (const item of geoData.countries) {
        if (item) rawEntries.push([item.iso2 || item.id || item.code, item]);
      }
    } else if (geoData.countries && typeof geoData.countries === 'object') {
      for (const [k, v] of Object.entries(geoData.countries)) {
        if (v) rawEntries.push([v.iso2 || k, v]);
      }
    } else if (Array.isArray(geoData.features)) {
      for (const feat of geoData.features) {
        if (!feat) continue;
        const iso = feat.properties?.iso2 || feat.properties?.ISO_A2 || feat.id;
        rawEntries.push([iso, feat]);
      }
    }

    // Merge optional microstate pin hints from geoData if present
    const extraPins = geoData.microstates || geoData.pins;
    if (Array.isArray(extraPins)) {
      for (const pin of extraPins) {
        const iso = String(pin?.iso2 || pin?.code || pin || '').toUpperCase();
        const c = this.countryByIso.get(iso);
        if (c && !c.isMicrostate) {
          c.isMicrostate = true;
          this.microstates.push(c);
          if (c.isEnclaveCallout) {
            this.enclaveMicrostates.push(c);
          } else {
            this.oceanMicrostates.push(c);
          }
        }
      }
    }

    for (const [rawIso, raw] of rawEntries) {
      const iso2 = String(rawIso || '').toUpperCase();
      if (!iso2) continue;

      const polygonRingSets = this._extractPolygonRingSets(raw);
      if (polygonRingSets.length === 0) continue;

      // Auto-detect quantized integer scale if values exceed 360 and no explicit scale was provided
      let effectiveScale = coordScale;
      if (effectiveScale === 1) {
        const samplePt = polygonRingSets[0]?.[0]?.[0];
        const sampleVal = Array.isArray(samplePt) ? samplePt[0] : samplePt;
        if (typeof sampleVal === 'number' && Math.abs(sampleVal) > 360) {
          effectiveScale = Math.abs(sampleVal) > 36000 ? 10000 : 100;
        }
      }

      const analyzedPolys = [];
      for (const rings of polygonRingSets) {
        const poly = analyzePolygon(rings, effectiveScale);
        if (poly) analyzedPolys.push(poly);
      }
      if (analyzedPolys.length === 0) continue;

      // Identify primary landmass polygon (for smart framing of countries with distant overseas territories like FR/US/NO)
      const countryMeta = this.countryByIso.get(iso2);
      let primaryPoly = analyzedPolys[0];
      if (analyzedPolys.length > 1) {
        // Prefer the largest polygon near the country's canonical (lat, lon)
        let bestScore = -Infinity;
        for (const poly of analyzedPolys) {
          const distPenalty = countryMeta
            ? 1 + angularDistanceDeg(countryMeta.lat, countryMeta.lon, poly.centerLat, poly.centerLon) * 0.12
            : 1;
          const score = poly.approxAreaDeg2 / distPenalty;
          if (score > bestScore) {
            bestScore = score;
            primaryPoly = poly;
          }
        }
      }

      // Capture main landmass bounding-box span from Natural Earth metadata when available
      let mainSpanDeg = null;
      const mb = raw.properties?.mainBbox || raw.mainBbox;
      if (Array.isArray(mb) && mb.length === 4) {
        const mbLatSpan = Math.abs(mb[3] - mb[1]);
        const mbLonSpan = Math.abs(mb[2] - mb[0]);
        const midLat = (mb[1] + mb[3]) * 0.5;
        mainSpanDeg = Math.max(
          mbLatSpan,
          Math.min(72, mbLonSpan * Math.max(0.28, Math.cos(midLat * DEG2RAD)))
        );
      }

      const rawSpanDeg = Number(raw.properties?.spanDeg ?? raw.spanDeg);
      const spanDeg = Number.isFinite(rawSpanDeg) && rawSpanDeg > 0 ? rawSpanDeg : mainSpanDeg;

      const geoRecord = {
        iso2,
        polygons: analyzedPolys,
        primaryPoly,
        mainSpanDeg,
        spanDeg,
        area: countryMeta?.area ?? primaryPoly.approxAreaDeg2 * 10000
      };

      const existing = this.geoByIso.get(iso2);
      if (existing) {
        existing.polygons.push(...analyzedPolys);
      } else {
        this.geoByIso.set(iso2, geoRecord);
        this.geoList.push(geoRecord);
      }
    }

    // Parse optional Non-Self-Governing / Disputed Territories (e.g., EH / Western Sahara)
    const rawDisputedSrc = geoData.disputedTerritories;
    const rawDisputedEntries = [];
    if (Array.isArray(rawDisputedSrc)) {
      for (const item of rawDisputedSrc) {
        if (item) rawDisputedEntries.push([item.properties?.iso2 || item.iso2 || item.id || item.code, item]);
      }
    } else if (Array.isArray(rawDisputedSrc?.features)) {
      for (const feat of rawDisputedSrc.features) {
        if (feat) rawDisputedEntries.push([feat.properties?.iso2 || feat.properties?.ISO_A2 || feat.id, feat]);
      }
    } else if (rawDisputedSrc && typeof rawDisputedSrc === 'object') {
      for (const [k, v] of Object.entries(rawDisputedSrc)) {
        if (v) rawDisputedEntries.push([v.properties?.iso2 || v.iso2 || k, v]);
      }
    }

    for (const [rawId, raw] of rawDisputedEntries) {
      const id = String(rawId || 'DISPUTED').toUpperCase();
      const polygonRingSets = this._extractPolygonRingSets(raw);
      if (polygonRingSets.length === 0) continue;

      let effectiveScale = coordScale;
      if (effectiveScale === 1) {
        const samplePt = polygonRingSets[0]?.[0]?.[0];
        const sampleVal = Array.isArray(samplePt) ? samplePt[0] : samplePt;
        if (typeof sampleVal === 'number' && Math.abs(sampleVal) > 360) {
          effectiveScale = Math.abs(sampleVal) > 36000 ? 10000 : 100;
        }
      }

      const analyzedPolys = [];
      for (const rings of polygonRingSets) {
        const poly = analyzePolygon(rings, effectiveScale);
        if (poly) analyzedPolys.push(poly);
      }
      if (analyzedPolys.length === 0) continue;

      const name = String(
        raw.properties?.name || raw.name || (id === 'EH' ? 'Western Sahara' : 'Disputed Territory')
      ).trim();
      const rawStatus = String(
        raw.properties?.status || raw.status || raw.properties?.note || raw.note || ''
      ).trim();
      const status =
        id === 'EH' && (!rawStatus || /non-self-governing/i.test(rawStatus))
          ? 'Disputed Territory · UN Non-Self-Governing'
          : (rawStatus || 'Disputed Territory · UN Non-Self-Governing');

      const existing = this.disputedById.get(id);
      if (existing) {
        existing.polygons.push(...analyzedPolys);
      } else {
        const rec = {
          id,
          iso2: id,
          name,
          status,
          isDisputed: true,
          polygons: analyzedPolys
        };
        this.disputedById.set(id, rec);
        this.disputedList.push(rec);
      }
    }
  }

  _extractPolygonRingSets(raw) {
    // GeoJSON Feature or Geometry
    const geom = raw.geometry || (raw.type === 'Polygon' || raw.type === 'MultiPolygon' ? raw : null);
    if (geom && Array.isArray(geom.coordinates)) {
      if (geom.type === 'Polygon') return [geom.coordinates];
      if (geom.type === 'MultiPolygon') return geom.coordinates;
    }

    const src = raw.polygons || raw.rings || raw.coords || raw.coordinates;
    if (!Array.isArray(src) || src.length === 0) return [];

    // Detect nesting depth dynamically:
    // Depth 2: [ [lon, lat], ... ] (single ring)
    // Depth 3: [ [ [lon, lat], ... ], ... ] (array of rings, OR flattened polygons)
    // Depth 4: [ [ [ [lon, lat], ... ], [hole...] ], ... ] (MultiPolygon)
    const first = src[0];
    if (!Array.isArray(first)) {
      // Flattened single ring: [lon0, lat0, lon1, lat1, ...]
      return [[src]];
    }
    if (typeof first[0] === 'number') {
      // Either [[lon, lat], ...] OR [[flatLon0, flatLat0, ...], ...]
      if (first.length === 2 && src.length >= 3 && Array.isArray(src[1]) && src[1].length === 2) {
        return [[src]];
      }
      // Array of flattened rings
      return src.map((flatRing) => [flatRing]);
    }
    if (Array.isArray(first[0])) {
      if (typeof first[0][0] === 'number') {
        // Depth 3: array of rings [[[lon, lat], ...], ...]
        // If field was explicitly `rings`, treat each ring as a standalone polygon;
        // if field was `polygons`, each element is an outer ring of an island/polygon.
        return src.map((ring) => [ring]);
      }
      if (Array.isArray(first[0][0])) {
        // Depth 4: MultiPolygon [[outerRing, ...holeRings], ...]
        return src;
      }
    }
    return [];
  }

  // ---------------------------------------------------------------------------
  // Lifecycle & Scene Initialization
  // ---------------------------------------------------------------------------

  async init() {
    if (this._initialized || this._disposed) return;
    this._initialized = true;

    const rect = this.containerEl?.getBoundingClientRect?.() || { width: 1280, height: 800 };
    this._width = Math.max(1, Math.round(rect.width || window.innerWidth || 1280));
    this._height = Math.max(1, Math.round(rect.height || window.innerHeight || 800));

    // WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this._dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this._dpr);
    this.renderer.setSize(this._width, this._height, false);
    // Three keys programs on the shadow filter even with shadows disabled.
    // Reuse the globe's programs when a visit flies back to the canvas.
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x030712, 1);

    const dom = this.renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    dom.style.touchAction = 'none';
    if (this.containerEl) {
      this.containerEl.innerHTML = '';
      this.containerEl.appendChild(dom);
    }

    // Scene & Camera (with portrait-aware initial framing so entire Earth sits gracefully inside iPad Portrait)
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, this._width / this._height, 0.25, 420);
    this.camDist = this.getDefaultDistance();
    this._tiltCurrentRad = this._computeTargetTiltRad();
    this._applyCameraTransform();

    // Bright museum 3-point lighting for sculpted 3D landmark miniatures
    // (Existing ShaderMaterials & MeshBasicMaterials ignore lights -> zero visual regression!)
    this._hemiLight = new THREE.HemisphereLight(0xf6f9ff, 0x3b4d6e, 1.18);
    this.scene.add(this._hemiLight);

    this._sunLight = new THREE.DirectionalLight(0xfff6e5, 1.65);
    this._sunLight.position.copy(this._sunDirCurrent).multiplyScalar(40);
    this.scene.add(this._sunLight);

    this._rimLight = new THREE.DirectionalLight(0x9ec5ff, 0.62);
    this._rimLight.position.copy(this._sunDirCurrent).multiplyScalar(-32);
    this._rimLight.position.y += 10;
    this.scene.add(this._rimLight);

    // Passive pointer lifecycle hooks for crisp 1:1 sphere-hit arcball drag, inertia release & touch detection
    this._onCanvasPointerDown = (e) => {
      if (this._disposed) return;
      this._lastPointerType = e.pointerType || 'mouse';
      this._activePointerIds.add(e.pointerId);
      if (this._activePointerIds.size >= 2) {
        this._wasMultiTouch = true;
        this._passiveGrabLatLon = null;
        this._grabLatLon = null;
        this._arcballActive = false;
      } else {
        this._livePointerX = e.clientX;
        this._livePointerY = e.clientY;
        this._passiveGrabLatLon = this._raycastSphereLatLon(e.clientX, e.clientY);
      }
      // Catching the spinning globe stops inertial coast immediately
      this.velLat = 0;
      this.velLon = 0;
      this._flingCommitted = false;
      this._dragSamples.length = 0;
      this._didDragInGesture = false;
      this._usedArcballInGesture = false;
      this._lastSampleMs = performance.now();
    };
    this._onCanvasPointerMove = (e) => {
      if (this._disposed) return;
      if (this._activePointerIds.size === 1 && this._activePointerIds.has(e.pointerId)) {
        this._livePointerX = e.clientX;
        this._livePointerY = e.clientY;
      }
    };
    const finishPointerGesture = (e, isCancel) => {
      if (this._disposed) return;
      if (!this._activePointerIds.delete(e.pointerId)) return;
      if (this._activePointerIds.size > 0) return;

      const usedArcball = this._usedArcballInGesture;
      const wasMulti = this._wasMultiTouch;
      const hadLegacyDrag = this._didDragInGesture;
      this._usedArcballInGesture = false;
      this._wasMultiTouch = false;
      this._passiveGrabLatLon = null;
      this._livePointerX = null;
      this._livePointerY = null;

      if (this._arcballActive) {
        // Pointer ended outside canvas without TouchController invoking onDragEnd
        if (isCancel) {
          this._arcballActive = false;
          this._grabLatLon = null;
          this._lastDragClientX = null;
          this._lastDragClientY = null;
          this._didDragInGesture = false;
          this.velLon = 0;
          this.velLat = 0;
          this._flingCommitted = false;
          this._dragSamples.length = 0;
        } else {
          this.endDrag();
        }
        return;
      }

      if (usedArcball) {
        // TouchController already called endDrag() on canvas pointerup — preserve its fling velocity!
        if (isCancel) {
          this.velLon = 0;
          this.velLat = 0;
          this._flingCommitted = false;
        }
        return;
      }

      this._didDragInGesture = false;
      if (!isCancel && hadLegacyDrag && !wasMulti) {
        this._commitReleaseFlingVelocity(performance.now());
      } else {
        this.velLon = 0;
        this.velLat = 0;
        this._flingCommitted = false;
      }
      this._dragSamples.length = 0;
    };
    this._onWindowPointerUp = (e) => finishPointerGesture(e, false);
    this._onWindowPointerCancel = (e) => finishPointerGesture(e, true);
    const clearPointerStateOnInterrupt = () => {
      if (this._disposed) return;
      this._activePointerIds.clear();
      this._wasMultiTouch = false;
      this._arcballActive = false;
      this._grabLatLon = null;
      this._passiveGrabLatLon = null;
      this._lastDragClientX = null;
      this._lastDragClientY = null;
      this._livePointerX = null;
      this._livePointerY = null;
      this._didDragInGesture = false;
      this._usedArcballInGesture = false;
      this._dragSamples.length = 0;
    };
    this._onWindowBlur = clearPointerStateOnInterrupt;
    this._onVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        clearPointerStateOnInterrupt();
      }
    };
    dom.addEventListener('pointerdown', this._onCanvasPointerDown, { passive: true });
    dom.addEventListener('pointermove', this._onCanvasPointerMove, { passive: true });
    window.addEventListener('pointerup', this._onWindowPointerUp, { passive: true });
    window.addEventListener('pointercancel', this._onWindowPointerCancel, { passive: true });
    window.addEventListener('blur', this._onWindowBlur);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }

    // Dynamic Canvas Textures for Data Lenses (2048x1024) & Fog-of-War (1024x512)
    this._initDynamicCanvases();

    // Build visual scene layers
    this._buildStarfield();
    this._buildEarthAndAtmosphere();
    this._buildCountryBorders();
    this._buildMicrostatePins();
    this._buildDynamicOverlayGroups();
    this._buildAmbientLandmarks();
    this._buildCapitalBeacon();
    // Compile after the craft has added its lights. The lighting rig is
    // part of the program key, even for the discovery sparkle shader.
    window.requestIdleCallback?.(() => {
      if (this._disposed) return;
      for (const effect of [this._bordersMesh, this._beaconGroup, this._discoverySparklePoints]) {
        const materials = this.renderer.compile(effect, this.camera, this.scene);
        // Three defers link validation until uniform lookup on first draw.
        for (const material of materials) {
          this.renderer.properties.get(material).currentProgram?.getUniforms?.();
        }
      }
    });

    // Invisible picking sphere (exact GLOBE_RADIUS)
    const pickGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 48, 32);
    const pickMat = new THREE.MeshBasicMaterial({ visible: false });
    this._pickSphere = new THREE.Mesh(pickGeo, pickMat);
    this.scene.add(this._pickSphere);

    // Kick off non-blocking NASA texture loading
    this._loadEarthTextures();

    // Responsive Resize & Display-DPR Transition handling (Stage Manager / External Displays)
    this._onWindowResize = () => this.resize();
    window.addEventListener('resize', this._onWindowResize);
    if (typeof ResizeObserver !== 'undefined' && this.containerEl) {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.containerEl);
    }
    this._bindDprWatcher();

    // Decoupled smooth fly-to hook for searched major cities & disputed territories
    this._onExternalFlyTo = (ev) => {
      const detail = ev?.detail;
      if (!detail || !Number.isFinite(Number(detail.lat)) || !Number.isFinite(Number(detail.lon))) {
        return;
      }
      const lat = Number(detail.lat);
      const lon = Number(detail.lon);
      let targetDist;
      const explicitDist = detail.distance ?? detail.dist;
      if (explicitDist != null && Number.isFinite(Number(explicitDist))) {
        targetDist = Number(explicitDist);
      } else if (detail.cityZoom) {
        const code = detail.iso2 ? String(detail.iso2).toUpperCase() : null;
        const country = code ? this.countryByIso.get(code) : null;
        const base = code && country ? this._computeSmartFramingDist(code, country) : 16.0;
        targetDist = clamp(Math.min(base, 15.6), 13.8, 16.2);
      } else {
        targetDist = this.camDist;
      }
      this.flyToLatLon(lat, lon, targetDist, {
        durationMs: Number.isFinite(Number(detail.durationMs)) ? Number(detail.durationMs) : 1150
      });
    };
    window.addEventListener('atlas:fly-to', this._onExternalFlyTo);

    // Render initial frame & start rAF loop
    this._lastFrameMs = performance.now();
    this._renderFrame(this._lastFrameMs);
    this._scheduleNextFrame();
  }

  _initDynamicCanvases() {
    this._lensCanvas = document.createElement('canvas');
    this._lensCanvas.width = 2048;
    this._lensCanvas.height = 1024;
    this._lensCtx = this._lensCanvas.getContext('2d');
    this._lensTexture = new THREE.CanvasTexture(this._lensCanvas);
    this._lensTexture.colorSpace = THREE.SRGBColorSpace;
    this._lensTexture.wrapS = THREE.RepeatWrapping;
    this._lensTexture.wrapT = THREE.ClampToEdgeWrapping;
    this._lensTexture.minFilter = THREE.LinearMipmapLinearFilter;
    this._lensTexture.magFilter = THREE.LinearFilter;
    this._lensTexture.anisotropy = Math.min(2, this.renderer.capabilities.getMaxAnisotropy());

    this._fogCanvas = document.createElement('canvas');
    this._fogCanvas.width = 1024;
    this._fogCanvas.height = 512;
    this._fogCtx = this._fogCanvas.getContext('2d');
    this._fogCtx.fillStyle = '#000000';
    this._fogCtx.fillRect(0, 0, 1024, 512);
    this._fogTexture = new THREE.CanvasTexture(this._fogCanvas);
    this._fogTexture.colorSpace = THREE.NoColorSpace;
    this._fogTexture.wrapS = THREE.RepeatWrapping;
    this._fogTexture.wrapT = THREE.ClampToEdgeWrapping;
    this._fogTexture.minFilter = THREE.LinearFilter;
    this._fogTexture.magFilter = THREE.LinearFilter;
    this._fogTexture.generateMipmaps = false;
    this._fogTexture.needsUpdate = true;

    if (this._fogTrailPoints.length > 0 || this.visitedSet.size > 0) {
      this._redrawFogCanvas();
    }
  }

  _buildStarfield() {
    // Shared galactic orientation tilted ~60° to Earth's equator so the Milky Way dust band
    // and galactic-plane star clusters align with 100% precision.
    const galQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(1.04, 0.38, -0.42));
    const galInvMat4 = new THREE.Matrix4().makeRotationFromQuaternion(galQuat.clone().invert());
    const galInvMat3 = new THREE.Matrix3().setFromMatrix4(galInvMat4);

    // 1. Subtle deep-space Milky Way sky sphere (R = 148, BackSide, zero competition with Earth/HUD)
    const skyGeo = new THREE.SphereGeometry(MILKY_WAY_RADIUS, 40, 28);
    this._milkyWayUniforms = {
      uGalacticInv: { value: galInvMat3 }
    };
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: MILKY_WAY_VERT,
      fragmentShader: MILKY_WAY_FRAG,
      uniforms: this._milkyWayUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true
    });
    this._milkyWayMesh = new THREE.Mesh(skyGeo, skyMat);
    this._milkyWayMesh.renderOrder = -20;
    this._milkyWayMesh.frustumCulled = false;
    this.scene.add(this._milkyWayMesh);

    // 2. Multi-magnitude twinkling starfield (~2,800 stars, realistic B-A-F-G-K-M spectral tints)
    const TOTAL_STARS = 2800;
    const MILKY_WAY_COUNT = 920;
    const NAV_STAR_COUNT = 224; // ~8% slightly brighter navigation stars
    const positions = new Float32Array(TOTAL_STARS * 3);
    const colors = new Float32Array(TOTAL_STARS * 3);
    const sizes = new Float32Array(TOTAL_STARS);
    const phases = new Float32Array(TOTAL_STARS);
    const speeds = new Float32Array(TOTAL_STARS);

    // Deterministic LCG PRNG for crisp reproducible starfield
    let seed = 133742;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Realistic blackbody spectral distribution (B -> A -> F -> G -> K -> M)
    const starPalette = [
      new THREE.Color('#9ec5ff'), // B pale sapphire
      new THREE.Color('#dce9ff'), // A crisp blue-white
      new THREE.Color('#f8f9ff'), // F pure ivory
      new THREE.Color('#fff4dc'), // G warm ivory
      new THREE.Color('#ffd9a6'), // K soft gold-amber
      new THREE.Color('#ffbe8a')  // M delicate peach-amber
    ];
    const pickSpectralColor = () => {
      const r = rand();
      if (r < 0.14) return starPalette[0];
      if (r < 0.34) return starPalette[1];
      if (r < 0.56) return starPalette[2];
      if (r < 0.78) return starPalette[3];
      if (r < 0.92) return starPalette[4];
      return starPalette[5];
    };

    const v = new THREE.Vector3();

    for (let i = 0; i < TOTAL_STARS; i++) {
      const r = 132 + rand() * 52;
      let brightness;
      if (i < MILKY_WAY_COUNT) {
        // Concentrate delicate star clouds right inside the tilted galactic plane
        const lon = rand() * Math.PI * 2;
        const spread = (rand() + rand() + rand() - 1.5) * 0.21;
        const cosB = Math.cos(spread);
        v.set(Math.cos(lon) * cosB * r, Math.sin(spread) * r, Math.sin(lon) * cosB * r);
        v.applyQuaternion(galQuat);
        sizes[i] = 0.85 + Math.pow(rand(), 2.3) * 1.45;
        brightness = 0.34 + rand() * 0.42;
      } else if (i < MILKY_WAY_COUNT + NAV_STAR_COUNT) {
        // ~8% brighter navigation stars across the celestial sphere
        const u = rand() * 2 - 1;
        const theta = rand() * Math.PI * 2;
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        v.set(s * Math.cos(theta) * r, u * r, s * Math.sin(theta) * r);
        sizes[i] = 2.75 + Math.pow(rand(), 1.9) * 1.35;
        brightness = 0.78 + rand() * 0.22;
      } else {
        // Uniform deep-space pinpoint field stars
        const u = rand() * 2 - 1;
        const theta = rand() * Math.PI * 2;
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        v.set(s * Math.cos(theta) * r, u * r, s * Math.sin(theta) * r);
        sizes[i] = 0.95 + Math.pow(rand(), 2.6) * 1.45;
        brightness = 0.42 + rand() * 0.40;
      }

      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;

      const tint = pickSpectralColor();
      colors[i * 3] = tint.r * brightness;
      colors[i * 3 + 1] = tint.g * brightness;
      colors[i * 3 + 2] = tint.b * brightness;
      phases[i] = rand() * Math.PI * 2;
      speeds[i] = 0.75 + rand() * 1.65;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    this._starUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: this.renderer.getPixelRatio() }
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
      uniforms: this._starUniforms,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending
    });

    this._starPoints = new THREE.Points(geo, mat);
    this._starPoints.renderOrder = -10;
    this._starPoints.frustumCulled = false;
    this.scene.add(this._starPoints);
  }

  _buildEarthAndAtmosphere() {
    // 1x1 neutral placeholders until high-res NASA textures finish decoding
    const phDay = makeSolidTexture(18, 42, 86, 255);
    const phNight = makeSolidTexture(4, 8, 18, 255);
    const phSpec = makeSolidTexture(128, 128, 128, 255);
    const phNorm = makeSolidTexture(128, 128, 255, 255);
    const phCloud = makeSolidTexture(0, 0, 0, 255);
    this._placeholderTextures.push(phDay, phNight, phSpec, phNorm, phCloud);

    this.regionalImagery = new RegionalMap(phDay, this.containerEl);
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 256, 128);
    this._earthUniforms = {
      ...this.regionalImagery.uniforms,
      uDayMap: { value: phDay },
      uNightMap: { value: phNight },
      uSpecMap: { value: phSpec },
      uNormalMap: { value: phNorm },
      uLensMap: { value: this._lensTexture },
      uFogMap: { value: this._fogTexture },
      uSunDir: { value: this._sunDirCurrent.clone() },
      uLensOpacity: { value: 0 },
      uFogStrength: { value: 0 },
      uDaylightBoost: { value: this._daylightBoostCurrent },
      uHasTextures: { value: 0 },
      uCloseDetail: { value: 0 },
      uTime: { value: 0 },
      uRippleOrigin: { value: new THREE.Vector3(1, 0, 0) },
      uRippleProgress: { value: 0 },
      uRippleActive: { value: 0 }
    };

    const earthMat = new THREE.ShaderMaterial({
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
      uniforms: this._earthUniforms
    });
    this._earthMesh = new THREE.Mesh(earthGeo, earthMat);
    this._earthMesh.renderOrder = 1;
    this.scene.add(this._earthMesh);

    // Drifting Cloud Sphere (radius 10.08)
    const cloudGeo = new THREE.SphereGeometry(CLOUD_RADIUS, 96, 48);
    this._cloudUniforms = {
      uCloudMap: { value: phCloud },
      uSunDir: { value: this._sunDirCurrent.clone() },
      uDaylightBoost: { value: this._daylightBoostCurrent },
      uOpacity: { value: 0.34 },
      uTime: { value: 0 },
      uHasClouds: { value: 0 }
    };
    const cloudMat = new THREE.ShaderMaterial({
      vertexShader: CLOUD_VERT,
      fragmentShader: CLOUD_FRAG,
      uniforms: this._cloudUniforms,
      transparent: true,
      depthWrite: false
    });
    this._cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    this._cloudMesh.renderOrder = 3;
    this.scene.add(this._cloudMesh);

    // Polar Aurora Borealis & Australis Lightweight Dual Polar-Cap Bands (radius 10.14)
    // Oriented by the ~9.4° geomagnetic dipole quaternion so zero fragments are ever rasterized
    // over temperate/equatorial Earth (~85% fewer fragments) and hidden completely in Daylight & Data Lenses!
    const auroraNorthGeo = new THREE.SphereGeometry(
      AURORA_RADIUS,
      64,
      18,
      0,
      Math.PI * 2,
      0.09,
      0.52
    );
    auroraNorthGeo.computeBoundingSphere();
    const auroraSouthGeo = new THREE.SphereGeometry(
      AURORA_RADIUS,
      64,
      18,
      0,
      Math.PI * 2,
      Math.PI - 0.61,
      0.52
    );
    auroraSouthGeo.computeBoundingSphere();
    this._auroraUniforms = {
      uTime: { value: 0 },
      uSunDir: { value: this._sunDirCurrent.clone() },
      uDaylightBoost: { value: this._daylightBoostCurrent },
      uLensOpacity: { value: 0 },
      uFogStrength: { value: 0 }
    };
    const auroraMat = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERT,
      fragmentShader: AURORA_FRAG,
      uniforms: this._auroraUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      side: THREE.FrontSide
    });
    const auroraGroup = new THREE.Group();
    const magDipoleUp = new THREE.Vector3(0.049, 0.987, 0.156).normalize();
    auroraGroup.quaternion.setFromUnitVectors(UP_VEC, magDipoleUp);
    const auroraNorthMesh = new THREE.Mesh(auroraNorthGeo, auroraMat);
    auroraNorthMesh.renderOrder = 4.6;
    const auroraSouthMesh = new THREE.Mesh(auroraSouthGeo, auroraMat);
    auroraSouthMesh.renderOrder = 4.6;
    auroraGroup.add(auroraNorthMesh, auroraSouthMesh);
    auroraGroup.renderOrder = 4.6;
    auroraGroup.visible = false;
    this._auroraMesh = auroraGroup;
    this.scene.add(this._auroraMesh);

    // Rayleigh Atmospheric Limb Halo (BackSide outer shell, radius 10.65)
    const atmoGeo = new THREE.SphereGeometry(ATMO_RADIUS, 72, 48);
    this._atmoUniforms = {
      uSunDir: { value: this._sunDirCurrent.clone() },
      uDaylightBoost: { value: this._daylightBoostCurrent }
    };
    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMO_VERT,
      fragmentShader: ATMO_FRAG,
      uniforms: this._atmoUniforms,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    this._atmoMesh.renderOrder = 5;
    this.scene.add(this._atmoMesh);
  }

  _loadEarthTextures() {
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, this.renderer?.capabilities?.getMaxAnisotropy?.() || 4);

    const configureTex = (tex, isSRGB) => {
      tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._loadedTextures.push(tex);
      return tex;
    };

    const loadSafe = (url, isSRGB, onLoad) => {
      loader.load(
        url,
        (tex) => {
          if (this._disposed) {
            tex.dispose();
            return;
          }
          onLoad(configureTex(tex, isSRGB));
        },
        undefined,
        () => {
          // Graceful silent fallback to procedural shader / placeholder if offline or missing
        }
      );
    };

    // Load crisp 2K day map immediately as instant progressive preview (zero blank frames),
    // then hot-swap seamlessly to 8K (8192x4096) on capable GPUs (Apple Silicon / Desktop / modern iPads).
    loadSafe('assets/textures/earth_day.jpg', true, (tex) => {
      if (this._day8kLoaded) {
        const idx = this._loadedTextures.indexOf(tex);
        if (idx >= 0) this._loadedTextures.splice(idx, 1);
        tex.dispose();
        return;
      }
      this._day2kTexture = tex;
      this._earthUniforms.uDayMap.value = tex;
      this._hasTexturesTarget = 1;
      this.dayTextureResolution = '2k';
    });

    const maxTex = this.renderer?.capabilities?.maxTextureSize || 4096;
    if (maxTex >= 8192) {
      loadSafe('assets/textures/earth_day_8k.jpg', true, (tex8k) => {
        this._day8kLoaded = true;
        this._earthUniforms.uDayMap.value = tex8k;
        this._hasTexturesTarget = 1;
        this.dayTextureResolution = '8k';
        if (this._day2kTexture && this._day2kTexture !== tex8k) {
          const prev = this._day2kTexture;
          this._day2kTexture = null;
          const idx = this._loadedTextures.indexOf(prev);
          if (idx >= 0) this._loadedTextures.splice(idx, 1);
          prev.dispose();
        }
      });
    }
    loadSafe('assets/textures/earth_night.jpg', true, (tex) => {
      this._earthUniforms.uNightMap.value = tex;
    });
    loadSafe('assets/textures/earth_specular.jpg', false, (tex) => {
      this._earthUniforms.uSpecMap.value = tex;
    });
    loadSafe('assets/textures/earth_normal.jpg', false, (tex) => {
      this._earthUniforms.uNormalMap.value = tex;
    });
    loadSafe('assets/textures/earth_clouds.jpg', false, (tex) => {
      this._cloudUniforms.uCloudMap.value = tex;
      this._hasCloudsTarget = 1;
    });
  }

  _buildCountryBorders() {
    const coords = [];
    for (const geoRec of this.geoList) {
      appendPolygonsToSegments(geoRec.polygons, BORDER_RADIUS, coords);
    }

    const borderArr = new Float32Array(coords);

    const casingGeo = new THREE.BufferGeometry();
    casingGeo.setAttribute('position', new THREE.BufferAttribute(borderArr, 3));
    const casingMat = new THREE.LineBasicMaterial({
      color: 0x0c1424,
      transparent: true,
      opacity: 0.52,
      depthWrite: false
    });
    this._bordersCasingMesh = new THREE.LineSegments(casingGeo, casingMat);
    this._bordersCasingMesh.renderOrder = 2.0;
    this.scene.add(this._bordersCasingMesh);

    // 2. Crisp warm ivory sovereign country borders directly above shadow casing
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(borderArr, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xf2ebd9,
      transparent: true,
      opacity: 0.64,
      depthWrite: false
    });

    this._bordersMesh = new THREE.LineSegments(geo, mat);
    this._bordersMesh.renderOrder = 2.2;
    this.scene.add(this._bordersMesh);

    // 3. Delicate dashed cartographic borders for disputed / non-self-governing territories (e.g., Western Sahara)
    if (this.disputedList.length > 0) {
      const dispCoords = [];
      for (const disp of this.disputedList) {
        appendPolygonsToDashedSegments(disp.polygons, DISPUTED_BORDER_RADIUS, dispCoords, 0.42, 0.28);
      }
      if (dispCoords.length > 0) {
        const dispArr = new Float32Array(dispCoords);
        const dispCasingGeo = new THREE.BufferGeometry();
        dispCasingGeo.setAttribute('position', new THREE.BufferAttribute(dispArr, 3));
        const dispCasingMat = new THREE.LineBasicMaterial({
          color: 0x0c1424,
          transparent: true,
          opacity: 0.48,
          depthWrite: false
        });
        this._disputedBordersCasingMesh = new THREE.LineSegments(dispCasingGeo, dispCasingMat);
        this._disputedBordersCasingMesh.renderOrder = 2.3;
        this.scene.add(this._disputedBordersCasingMesh);

        const dispGeo = new THREE.BufferGeometry();
        dispGeo.setAttribute('position', new THREE.BufferAttribute(dispArr, 3));
        const dispMat = new THREE.LineBasicMaterial({
          color: 0xdbe3ee,
          transparent: true,
          opacity: 0.68,
          depthWrite: false
        });
        this._disputedBordersMesh = new THREE.LineSegments(dispGeo, dispMat);
        this._disputedBordersMesh.renderOrder = 2.4;
        this.scene.add(this._disputedBordersMesh);
      }
    }
  }

  _buildMicrostatePins() {
    // Render WebGL instanced pearls ONLY for ocean/island microstates;
    // enclave callout microstates (VA, SM, MC, LI, AD) render as single crisp offset pearls
    // with golden leader ticks in LabelEngine so there is never a duplicate dot on host capitals.
    const pins = this.oceanMicrostates;
    if (pins.length === 0) return;

    const pinGeo = new THREE.PlaneGeometry(0.24, 0.24);
    this._pearlUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0.92 },
      uPinScale: { value: 1.0 }
    };
    const pinMat = new THREE.ShaderMaterial({
      vertexShader: PEARL_VERT,
      fragmentShader: PEARL_FRAG,
      uniforms: this._pearlUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.InstancedMesh(pinGeo, pinMat, pins.length);
    const dummy = new THREE.Object3D();
    const pos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    for (let i = 0; i < pins.length; i++) {
      const c = pins[i];
      pos.copy(latLonToVec3(c.lat, c.lon, MICROSTATE_PIN_RADIUS));
      lookTarget.copy(pos).multiplyScalar(2);
      dummy.position.copy(pos);
      dummy.lookAt(lookTarget);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.renderOrder = 4;
    this._microstatePinsMesh = mesh;
    this.scene.add(mesh);
  }

  _buildDynamicOverlayGroups() {
    this._countryDetailGroup = new THREE.Group();
    this._countryDetailGroup.renderOrder = 4;
    this.scene.add(this._countryDetailGroup);

    this._hoverGroup = new THREE.Group();
    this._hoverGroup.renderOrder = 4;
    this.scene.add(this._hoverGroup);

    this._selectGroup = new THREE.Group();
    this._selectGroup.renderOrder = 4;
    this.scene.add(this._selectGroup);

    this._travelArcGroup = new THREE.Group();
    this._travelArcGroup.renderOrder = 5;
    this.scene.add(this._travelArcGroup);

    this._comparisonBridgeGroup = new THREE.Group();
    this._comparisonBridgeGroup.renderOrder = 5.5;
    this.scene.add(this._comparisonBridgeGroup);

    this._expeditionRouteGroup = new THREE.Group();
    this._expeditionRouteGroup.renderOrder = 5.4;
    this.scene.add(this._expeditionRouteGroup);

    this._borderHopGroup = new THREE.Group();
    this._borderHopGroup.renderOrder = 5;
    this.scene.add(this._borderHopGroup);

    this._constellationGroup = new THREE.Group();
    this._constellationGroup.renderOrder = 5;
    this.scene.add(this._constellationGroup);

    // Pre-allocated reusable golden stardust pool (22 motes) for zero-allocation discovery bursts
    this._buildDiscoverySparkles();
  }

  /**
   * Build lightweight ambient world-anchor monuments (~24 iconic wonders seated at LANDMARK_PIN_BASE_RADIUS).
   * Hidden cleanly at orbital distances (camDist >= 24.5) and during Voyage custom camera;
   * individual anchors auto-hide whenever their country is actively selected to avoid duplicates.
   */
  _buildAmbientLandmarks() {
    if (!this.scene) return;
    this._ambientLandmarksGroup = new THREE.Group();
    this._ambientLandmarksGroup.visible = false;
    this._ambientLandmarksGroup.renderOrder = 4;
    this.scene.add(this._ambientLandmarksGroup);

    const anchors = Array.isArray(LandmarkModels.WORLD_ANCHOR_LANDMARKS)
      ? LandmarkModels.WORLD_ANCHOR_LANDMARKS
      : [];
    if (anchors.length === 0 || typeof createLandmarkModel !== 'function') return;

    if (!this._landmarkShadowTex) {
      this._landmarkShadowTex = createContactShadowTexture();
    }

    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI / 2);
    shadowGeo.userData.sharedAsset = true;
    this._ambientSharedGeos.push(shadowGeo);

    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      if (!a || !Number.isFinite(Number(a.lat)) || !Number.isFinite(Number(a.lon))) continue;

      const iso2 = a.iso2 ? String(a.iso2).toUpperCase() : '';
      const country = (iso2 && this.countryByIso.get(iso2)) || (iso2 ? { iso2 } : null);
      const lm = {
        id: a.id || `ambient_${iso2 || 'world'}_${i}`,
        iso2,
        name: String(a.name || 'World Wonder'),
        lat: Number(a.lat),
        lon: Number(a.lon),
        kind: String(a.kind || 'heritage').toLowerCase(),
        ...(a.modelId ? { modelId: a.modelId } : {})
      };

      const model = createLandmarkModel(lm, country, { detail: 'globe' });
      model.group.scale.y *= LANDMARK_RELIEF_Y_SCALE;
      const modelTopLocalY = Math.max(0.24, model.topY || 0.28) * LANDMARK_RELIEF_Y_SCALE;
      const modelRadius = model.radius || 0.11;
      const compactScale = iso2 && this._isCompactLandmarkCountry(iso2) ? 0.80 : 1.0;

      const pinGroup = new THREE.Group();
      const basePos = latLonToVec3(lm.lat, lm.lon, LANDMARK_PIN_BASE_RADIUS);
      const normal = basePos.clone().normalize();
      pinGroup.position.copy(basePos);
      orientLandmark(pinGroup, normal);
      pinGroup.scale.setScalar(0.001);
      pinGroup.visible = false;
      pinGroup.renderOrder = 6;

      // Subtle contact AO shadow disc right under the miniature plinth
      const shadowDiameter = Math.max(0.22, modelRadius * 2.35);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: this._landmarkShadowTex,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.y = 0.002;
      shadowMesh.scale.set(shadowDiameter, 1, shadowDiameter);
      shadowMesh.renderOrder = 4;
      pinGroup.add(shadowMesh);

      model.group.position.y = 0.004;
      pinGroup.add(model.group);

      this._ambientLandmarksGroup.add(pinGroup);
      this._ambientLandmarkItems.push({
        landmark: lm,
        iso2,
        group: pinGroup,
        modelGroup: model.group,
        modelId: model.modelId,
        archetype: model.archetype,
        isBespoke: Boolean(model.isBespoke),
        normal,
        nightMaterials: Array.isArray(model.nightMaterials) ? model.nightMaterials : [],
        shadowMat,
        compactScale,
        phaseOffset: (i * 0.23) % 1,
        modelTopLocalY,
        modelRadius
      });
    }
  }

  /**
   * Update visibility, zoom fade/scale, duplicate-country suppression, and night glow
   * for ambient world wonder miniatures. Zero per-frame allocations.
   */
  _updateAmbientLandmarks() {
    if (!this._ambientLandmarksGroup || this._ambientLandmarkItems.length === 0) return;
    if (this.browsingPlaces || this._detailIso2 || (this._customCameraPose && !this._customAllowAmbient) || this.camDist >= 24.5) {
      this._ambientLandmarksGroup.visible = false;
      return;
    }

    const ambientT = smoothstep(24.5, 16.0, this.camDist);
    if (ambientT <= 0.005) {
      this._ambientLandmarksGroup.visible = false;
      return;
    }

    this._ambientLandmarksGroup.visible = true;
    const basePinScale = this._computeLandmarkPinScale();
    const camDir = latLonToVec3Into(this.camLat, this.camLon, 1, this._hemiDirScratch).normalize();
    const nightModeFactor = clamp((0.6 - this._daylightBoostCurrent) / 0.6, 0, 1);
    // Zoom-adaptive cone cull with generous frustum margin so off-screen limb wonders cost 0 GPU draw calls
    const minConeDot = clamp(1.0 - Math.max(0, this.camDist - GLOBE_RADIUS) * 0.052, 0.15, 0.78);

    for (let i = 0; i < this._ambientLandmarkItems.length; i++) {
      const item = this._ambientLandmarkItems[i];
      // Respect Fog-of-War discovery state
      if (this.fogOfWar && item.iso2 && !this.visitedSet.has(item.iso2)) {
        item.group.visible = false;
        continue;
      }
      // Fast zoom-adaptive cone cull so far/off-screen anchors cost zero GPU draw calls
      if (item.normal.dot(camDir) < minConeDot) {
        item.group.visible = false;
        continue;
      }

      item.group.visible = true;
      const effScale = Math.max(0.001, basePinScale * item.compactScale * 0.96 * ambientT);
      item.group.scale.setScalar(effScale);
      if (item.shadowMat) {
        item.shadowMat.opacity = 0.36 * ambientT;
      }

      if (item.nightMaterials.length > 0) {
        let nightGlow = 0;
        if (nightModeFactor > 0.001) {
          const sunDot = item.normal.dot(this._sunDirCurrent);
          if (sunDot < 0.12) {
            const ramp = clamp((0.12 - sunDot) / 0.32, 0, 1);
            nightGlow = nightModeFactor * ramp * ramp * (3 - 2 * ramp);
          }
        }
        const pulse =
          nightGlow > 0.01
            ? 0.94 + 0.06 * Math.sin(this._elapsedSec * 2.1 + item.phaseOffset * 6.283)
            : 1.0;
        for (let mIdx = 0; mIdx < item.nightMaterials.length; mIdx++) {
          const mat = item.nightMaterials[mIdx];
          const dayEm = mat.userData?.dayEmissive ?? 0.24;
          const nightEm = mat.userData?.nightEmissive ?? 1.90;
          mat.emissiveIntensity = dayEm + (nightEm - dayEm) * nightGlow * pulse;
        }
      }
    }
  }

  _buildDiscoverySparkles() {
    const count = DISCOVERY_SPARKLE_COUNT;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      seeds[i * 2] = i / count;
      seeds[i * 2 + 1] = ((i * 37) % 100) / 100;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aVelocity', new THREE.BufferAttribute(velocities, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 2));

    this._discoverySparkleUniforms = {
      uProgress: { value: 0 },
      uPixelRatio: { value: this.renderer.getPixelRatio() }
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: SPARKLE_VERT,
      fragmentShader: SPARKLE_FRAG,
      uniforms: this._discoverySparkleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this._discoverySparklePoints = new THREE.Points(geo, mat);
    this._discoverySparklePoints.visible = false;
    this._discoverySparklePoints.frustumCulled = false;
    this._discoverySparklePoints.renderOrder = 6.3;
    this.scene.add(this._discoverySparklePoints);
  }

  _buildCapitalBeacon() {
    const group = new THREE.Group();
    group.visible = false;
    group.renderOrder = 6;

    // Golden-white jewel core at capital base
    const coreGeo = new THREE.SphereGeometry(0.068, 16, 12);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.96
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Twin expanding pulse rings tangent to surface (in XZ plane of local beacon space where +Y is outward normal)
    this._beaconRings = [];
    for (let i = 0; i < 2; i++) {
      const ringGeo = new THREE.RingGeometry(0.11, 0.145, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xfbbf24 : 0x38bdf8,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      // A flat ring has no overlapping front and back surfaces.
      ringMat.forceSinglePass = true;
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.015;
      group.add(ring);
      this._beaconRings.push({ mesh: ring, phaseOffset: i * 0.5 });
    }

    // Luminous tapering light pillar rising from capital
    const spireHeight = 0.95;
    const spireGeo = new THREE.CylinderGeometry(0.008, 0.048, spireHeight, 12, 1, true);
    spireGeo.translate(0, spireHeight * 0.5, 0);
    this._spireUniforms = { uTime: { value: 0 } };
    const spireMat = new THREE.ShaderMaterial({
      vertexShader: SPIRE_VERT,
      fragmentShader: SPIRE_FRAG,
      uniforms: this._spireUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const spire = new THREE.Mesh(spireGeo, spireMat);
    group.add(spire);
    this._beaconSpire = spire;
    this._beaconCore = core;

    this._beaconGroup = group;
    this.scene.add(group);
  }

  // ---------------------------------------------------------------------------
  // Country Border Highlight Helpers
  // ---------------------------------------------------------------------------

  _getCountryBorderGeo(iso2, radius) {
    const key = `${iso2}:${radius.toFixed(3)}`;
    if (this._countryBorderGeoCache.has(key)) {
      return this._countryBorderGeoCache.get(key);
    }
    const geoRec = this.geoByIso.get(iso2);
    if (!geoRec) return null;
    const coords = [];
    appendPolygonsToSegments(geoRec.polygons, radius, coords);
    if (coords.length === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    this._countryBorderGeoCache.set(key, geo);
    return geo;
  }

  _createSurfaceRing(lat, lon, innerR, outerR, colorHex, opacity, altitudeRadius) {
    const geo = new THREE.RingGeometry(innerR, outerR, 36);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    const pos = latLonToVec3(lat, lon, altitudeRadius);
    mesh.position.copy(pos);
    mesh.lookAt(pos.clone().multiplyScalar(2));
    return mesh;
  }

  _clearGroup(group, preserveCachedGeos = false) {
    if (!group) return;
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.children && child.children.length > 0) {
        this._clearGroup(child, preserveCachedGeos);
      }
      if (
        child.geometry &&
        !child.userData?.sharedAsset &&
        !child.geometry.userData?.sharedAsset &&
        (!preserveCachedGeos || child.userData?.ownGeo)
      ) {
        child.geometry.dispose();
      }
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => {
            if (m && !m.userData?.sharedAsset) m.dispose();
          });
        } else if (!child.material.userData?.sharedAsset) {
          child.material.dispose();
        }
      }
    }
  }

  _updateHoverVisual(iso2) {
    if (!this._hoverGroup) return;
    this._clearGroup(this._hoverGroup, true);
    if (!iso2 || iso2 === this.selectedIso2) return;

    const borderGeo = this._getCountryBorderGeo(iso2, HOVER_BORDER_RADIUS);
    if (borderGeo) {
      const mat = new THREE.LineBasicMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.9,
        depthWrite: false
      });
      this._hoverGroup.add(new THREE.LineSegments(borderGeo, mat));
    }

    const c = this.countryByIso.get(iso2);
    if (c && ((c.isMicrostate && !c.isEnclaveCallout) || !borderGeo)) {
      const ring = this._createSurfaceRing(
        c.lat,
        c.lon,
        0.13,
        0.18,
        0xfde68a,
        0.92,
        HOVER_BORDER_RADIUS + 0.01
      );
      ring.userData.ownGeo = true;
      ring.userData.adaptiveRing = true;
      ring.scale.setScalar(this._currentPearlScale);
      this._hoverGroup.add(ring);
    }
  }

  _updateSelectVisual(iso2) {
    if (!this._selectGroup) return;
    this._clearGroup(this._selectGroup, true);

    if (!iso2) {
      if (this._beaconGroup) this._beaconGroup.visible = false;
      return;
    }

    // A single warm line marks the selected country.
    const innerGeo = this._getCountryBorderGeo(iso2, SELECT_INNER_RADIUS);
    if (innerGeo) {
      const innerMat = new THREE.LineBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 1.0,
        depthWrite: false
      });
      this._selectGroup.add(new THREE.LineSegments(innerGeo, innerMat));
    }

    const c = this.countryByIso.get(iso2);
    if (c) {
      if ((c.isMicrostate && !c.isEnclaveCallout) || !innerGeo) {
        const ring = this._createSurfaceRing(
          c.lat,
          c.lon,
          0.16,
          0.23,
          0xfef08a,
          0.98,
          SELECT_OUTER_RADIUS + 0.006
        );
        ring.userData.ownGeo = true;
        ring.userData.adaptiveRing = true;
        ring.scale.setScalar(this._currentPearlScale);
        this._selectGroup.add(ring);
      }

      // Position pulsing 3D capital beacon at true (capitalLat, capitalLon)
      if (this._beaconGroup) {
        const capLat = Number.isFinite(c.capitalLat) ? c.capitalLat : c.lat;
        const capLon = Number.isFinite(c.capitalLon) ? c.capitalLon : c.lon;
        const pos = latLonToVec3(capLat, capLon, GLOBE_RADIUS + 0.025);
        const normal = pos.clone().normalize();
        this._beaconGroup.position.copy(pos);
        this._beaconGroup.quaternion.setFromUnitVectors(UP_VEC, normal);
        this._beaconGroup.visible = true;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Great-Circle Arc Builders (Travel, Border-Hop, Instrument Constellations)
  // ---------------------------------------------------------------------------

  _buildGeodesicArcGeometry(lat1, lon1, lat2, lon2, maxLift, segments = 68, colorStart = null, colorEnd = null) {
    const v1 = latLonToVec3(lat1, lon1, 1).normalize();
    const v2 = latLonToVec3(lat2, lon2, 1).normalize();
    const dot = clamp(v1.dot(v2), -1, 1);
    const omega = Math.acos(dot);

    const positions = new Float32Array((segments + 1) * 3);
    const colors = colorStart && colorEnd ? new Float32Array((segments + 1) * 3) : null;
    const cA = colorStart ? new THREE.Color(colorStart) : null;
    const cB = colorEnd ? new THREE.Color(colorEnd) : null;
    const cMix = new THREE.Color();
    const p = new THREE.Vector3();

    // Fallback orthogonal axis when endpoints are nearly antipodal
    let fallbackAxis = null;
    if (omega > Math.PI - 0.005) {
      fallbackAxis = new THREE.Vector3(0, 1, 0).cross(v1);
      if (fallbackAxis.lengthSq() < 1e-4) fallbackAxis.set(1, 0, 0).cross(v1);
      fallbackAxis.normalize();
    }

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      if (omega < 1e-4) {
        p.copy(v1);
      } else if (fallbackAxis) {
        p.copy(v1).applyAxisAngle(fallbackAxis, omega * t);
      } else {
        const sinO = Math.sin(omega);
        const w1 = Math.sin((1 - t) * omega) / sinO;
        const w2 = Math.sin(t * omega) / sinO;
        p.set(
          v1.x * w1 + v2.x * w2,
          v1.y * w1 + v2.y * w2,
          v1.z * w1 + v2.z * w2
        ).normalize();
      }

      const r = GLOBE_RADIUS + 0.045 + Math.sin(t * Math.PI) * maxLift;
      positions[i * 3] = p.x * r;
      positions[i * 3 + 1] = p.y * r;
      positions[i * 3 + 2] = p.z * r;

      if (colors && cA && cB) {
        cMix.copy(cA).lerp(cB, t);
        colors[i * 3] = cMix.r;
        colors[i * 3 + 1] = cMix.g;
        colors[i * 3 + 2] = cMix.b;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    if (colors) {
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    return { geo, positions, count: segments + 1 };
  }

  _spawnTravelArc(fromIso2, toIso2) {
    this._clearGroup(this._travelArcGroup);
    this._travelArcState = null;
    this._travelArcMeta = null;
    if (!fromIso2 || !toIso2 || fromIso2 === toIso2) return;

    const c1 = this.countryByIso.get(fromIso2);
    const c2 = this.countryByIso.get(toIso2);
    if (!c1 || !c2) return;

    const angDistRad = angularDistanceDeg(c1.lat, c1.lon, c2.lat, c2.lon) * DEG2RAD;
    // Cap orbital lift cleanly to 1.45 so antipodal flights (e.g. BR → JP) hug the atmospheric rim gracefully
    const lift = Math.min(1.45, 0.18 + angDistRad * 0.48);
    const tubularSegments = 64;
    const radialSegments = 6;
    const { geo: lineGeo, positions, count } = this._buildGeodesicArcGeometry(
      c1.lat,
      c1.lon,
      c2.lat,
      c2.lon,
      lift,
      tubularSegments
    );
    lineGeo.dispose();

    const curvePts = new Array(count);
    for (let i = 0; i < count; i++) {
      curvePts[i] = new THREE.Vector3(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2]
      );
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const indicesPerSeg = radialSegments * 6;

    // 1. Sleek, high-contrast dark obsidian-navy outer casing tube (radius = 0.032, opacity = 0.82)
    //    ensures razor-sharp travel-arc contrast over bright Sahara sand, white clouds & dark ocean
    const casingGeo = new THREE.TubeGeometry(curve, tubularSegments, 0.032, radialSegments, false);
    casingGeo.setDrawRange(0, indicesPerSeg);
    const casingMat = new THREE.MeshBasicMaterial({
      color: 0x040914,
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    });
    const casingMesh = new THREE.Mesh(casingGeo, casingMat);
    casingMesh.renderOrder = 5;
    this._travelArcGroup.add(casingMesh);

    // 2. Razor-sharp luminous electric-cyan → vivid-azure → bright-warm-gold inner core (radius = 0.017, opacity = 0.96)
    const coreGeo = new THREE.TubeGeometry(curve, tubularSegments, 0.017, radialSegments, false);
    const vertCount = coreGeo.attributes.position.count;
    const ringVerts = radialSegments + 1;
    const vertColors = new Float32Array(vertCount * 3);
    const cStart = new THREE.Color('#00e5ff');
    const cMid = new THREE.Color('#38bdf8');
    const cEnd = new THREE.Color('#ffd166');
    const cMix = new THREE.Color();
    for (let seg = 0; seg <= tubularSegments; seg++) {
      const t = seg / tubularSegments;
      if (t <= 0.45) {
        cMix.copy(cStart).lerp(cMid, t / 0.45);
      } else {
        cMix.copy(cMid).lerp(cEnd, (t - 0.45) / 0.55);
      }
      for (let r = 0; r < ringVerts; r++) {
        const vIdx = (seg * ringVerts + r) * 3;
        if (vIdx + 2 < vertColors.length) {
          vertColors[vIdx] = cMix.r;
          vertColors[vIdx + 1] = cMix.g;
          vertColors[vIdx + 2] = cMix.b;
        }
      }
    }
    coreGeo.setAttribute('color', new THREE.BufferAttribute(vertColors, 3));
    coreGeo.setDrawRange(0, indicesPerSeg);

    const coreMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      depthWrite: false
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 6;
    this._travelArcGroup.add(coreMesh);

    // Luminous comet head riding along the leading edge of the travel tube
    const cometGeo = new THREE.SphereGeometry(0.072, 12, 10);
    const cometMat = new THREE.MeshBasicMaterial({
      color: 0xfff6cc,
      transparent: true,
      opacity: 0.96
    });
    const comet = new THREE.Mesh(cometGeo, cometMat);
    comet.renderOrder = 6.2;
    comet.position.set(positions[0], positions[1], positions[2]);
    this._travelArcGroup.add(comet);

    // Extract exact geodesic midpoint at low surface-hugging altitude so the pill projects
    // accurately over the true geographic midpoint (e.g., Libya/Chad on FR → KE, not Mediterranean!)
    const midIdx = Math.floor((count - 1) * 0.5) * 3;
    const midVec = new THREE.Vector3(
      positions[midIdx],
      positions[midIdx + 1],
      positions[midIdx + 2]
    );
    const midLL = vec3ToLatLon(midVec);
    const pickPlaceName = (c) => {
      const cap = Array.isArray(c.capital) ? c.capital[0] : c.capital;
      const capClean = cap ? String(cap).trim() : '';
      return capClean || c.name || c.iso2;
    };
    this._travelArcMeta = {
      fromIso2: c1.iso2,
      toIso2: c2.iso2,
      fromName: pickPlaceName(c1),
      toName: pickPlaceName(c2),
      fromCountryName: c1.name || c1.iso2,
      toCountryName: c2.name || c2.iso2,
      distanceKm: Math.round(haversineKm(c1.lat, c1.lon, c2.lat, c2.lon)),
      midLat: midLL.lat,
      midLon: midLL.lon,
      midRadius: GLOBE_RADIUS + Math.min(0.45, lift * 0.45)
    };

    this._travelArcState = {
      casingMesh,
      casingGeo,
      casingMat,
      coreMesh,
      coreGeo,
      coreMat,
      tubularSegments,
      indicesPerSeg,
      positions,
      count,
      comet,
      cometMat,
      startMs: performance.now(),
      durationMs: 950
    };
  }

  /**
   * Build a crisp obsidian-cased 3D geodesic TubeGeometry arc between two geographic coordinates
   * with smooth 3-stop vertex-color gradient along its length.
   */
  _buildCasedGeodesicTube(
    lat1,
    lon1,
    lat2,
    lon2,
    lift,
    {
      tubularSegments = 64,
      radialSegments = 6,
      casingRadius = 0.032,
      coreRadius = 0.017,
      casingColor = 0x040914,
      casingOpacity = 0.82,
      coreOpacity = 0.96,
      colorStart = '#00e5ff',
      colorMid = '#38bdf8',
      colorEnd = '#ffd166',
      renderOrderBase = 5
    } = {}
  ) {
    const { geo: lineGeo, positions, count } = this._buildGeodesicArcGeometry(
      lat1,
      lon1,
      lat2,
      lon2,
      lift,
      tubularSegments
    );
    lineGeo.dispose();

    const curvePts = new Array(count);
    for (let i = 0; i < count; i++) {
      curvePts[i] = new THREE.Vector3(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2]
      );
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const indicesPerSeg = radialSegments * 6;

    const casingGeo = new THREE.TubeGeometry(curve, tubularSegments, casingRadius, radialSegments, false);
    const casingMat = new THREE.MeshBasicMaterial({
      color: casingColor,
      transparent: true,
      opacity: casingOpacity,
      depthWrite: false
    });
    const casingMesh = new THREE.Mesh(casingGeo, casingMat);
    casingMesh.renderOrder = renderOrderBase;
    casingMesh.userData.ownGeo = true;

    const coreGeo = new THREE.TubeGeometry(curve, tubularSegments, coreRadius, radialSegments, false);
    const vertCount = coreGeo.attributes.position.count;
    const ringVerts = radialSegments + 1;
    const vertColors = new Float32Array(vertCount * 3);
    const cStart = new THREE.Color(colorStart);
    const hasMid = colorMid !== null && colorMid !== undefined;
    const cMid = hasMid ? new THREE.Color(colorMid) : null;
    const cEnd = new THREE.Color(colorEnd);
    const cMix = new THREE.Color();
    for (let seg = 0; seg <= tubularSegments; seg++) {
      const t = seg / tubularSegments;
      if (hasMid) {
        if (t <= 0.5) {
          cMix.copy(cStart).lerp(cMid, t / 0.5);
        } else {
          cMix.copy(cMid).lerp(cEnd, (t - 0.5) / 0.5);
        }
      } else {
        // Crisp saturated 2-tone dual-nation transition across the midpoint (zero pale cream wash)
        const uRaw = clamp((t - 0.40) / 0.20, 0, 1);
        const u = uRaw * uRaw * (3 - 2 * uRaw);
        cMix.copy(cStart).lerp(cEnd, u);
      }
      for (let r = 0; r < ringVerts; r++) {
        const vIdx = (seg * ringVerts + r) * 3;
        if (vIdx + 2 < vertColors.length) {
          vertColors[vIdx] = cMix.r;
          vertColors[vIdx + 1] = cMix.g;
          vertColors[vIdx + 2] = cMix.b;
        }
      }
    }
    coreGeo.setAttribute('color', new THREE.BufferAttribute(vertColors, 3));
    const coreMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: coreOpacity,
      depthWrite: false
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = renderOrderBase + 0.2;
    coreMesh.userData.ownGeo = true;

    return {
      casingMesh,
      casingGeo,
      casingMat,
      coreMesh,
      coreGeo,
      coreMat,
      positions,
      count,
      tubularSegments,
      indicesPerSeg
    };
  }

  getTravelArcMeta() {
    if (this._comparisonBridgeMeta) return { ...this._comparisonBridgeMeta };
    return this._travelArcMeta ? { ...this._travelArcMeta } : null;
  }

  getComparisonBridgeMeta() {
    return this._comparisonBridgeMeta ? { ...this._comparisonBridgeMeta } : null;
  }

  // ---------------------------------------------------------------------------
  // Deep Country Detail: Admin-1 State/Province Borders & 3D Landmark Pins
  // ---------------------------------------------------------------------------

  _isCompactLandmarkCountry(iso2) {
    const code = iso2 ? String(iso2).toUpperCase() : null;
    if (!code) return false;
    const c = this.countryByIso.get(code);
    const geoRec = this.geoByIso.get(code);
    const area = Number(c?.area);
    const spanDeg = Number(geoRec?.spanDeg ?? geoRec?.mainSpanDeg);
    if (Number.isFinite(area) && area > 0 && area < 30000) return true;
    if (Number.isFinite(spanDeg) && spanDeg > 0 && spanDeg < 4.5) return true;
    return false;
  }

  /**
   * Build & attach single-draw-call Natural Earth Admin-1 state/province borders.
   * Cleanly replaces any prior Admin-1 border mesh without disturbing mounted 3D landmark models.
   */
  _attachAdmin1Lines(admin1) {
    if (!this._countryDetailGroup) return;
    if (this._admin1LinesMesh) {
      this._countryDetailGroup.remove(this._admin1LinesMesh);
      this._admin1LinesMesh.geometry?.dispose();
      this._admin1LinesMesh.material?.dispose();
      this._admin1LinesMesh = null;
    }

    const states = Array.isArray(admin1?.states)
      ? admin1.states
      : Array.isArray(admin1)
      ? admin1
      : [];
    if (states.length === 0) return;

    const coords = [];
    appendAdmin1StatesToSegments(states, ADMIN1_BORDER_RADIUS, coords);
    if (coords.length === 0) return;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xf5e6c8,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const lines = new THREE.LineSegments(geo, mat);
    lines.renderOrder = 3;
    lines.userData.ownGeo = true;
    this._admin1LinesMesh = lines;
    this._admin1FadeStartMs = performance.now();
    this._countryDetailGroup.add(lines);
  }

  /**
   * Populate Real Natural Earth Admin-1 state/province borders and sculpted 3D Miniature
   * Landmark Models for the active selected country.
   * Disposes session-owned geometries/materials cleanly while preserving pooled miniature assets.
   *
   * @param {string|null} iso2
   * @param {{ admin1?: object|null, landmarks?: Array<object> }} [detail]
   */
  setCountryDetail(iso2, detail = {}) {
    const code = iso2 ? String(iso2).toUpperCase() : null;
    const { admin1 = null, landmarks = [] } = detail || {};

    // Guard against async Admin-1 second call for the same country:
    // ONLY refresh/attach Admin-1 border lines WITHOUT tearing down or re-animating mounted 3D miniatures!
    if (code && this._detailIso2 === code && this._landmarkPinItems.length > 0) {
      this._activeAdmin1 = admin1;
      this._attachAdmin1Lines(admin1);
      this._detailVersion += 1;
      return;
    }

    const prevSelected =
      code && this._detailIso2 === code ? this.selectedLandmark : null;

    this.clearCountryDetail();
    if (!code || !this._countryDetailGroup) return;

    this._detailIso2 = code;
    this._activeAdmin1 = admin1;
    this._detailVersion += 1;

    // 1. Single-draw-call Natural Earth Admin-1 state/province/prefecture borders
    this._attachAdmin1Lines(admin1);

    // 2. Sculpted 3D Miniature Landmark Models at R = 10.045
    const sourceLandmarks = Array.isArray(landmarks)
      ? landmarks.filter(lm => lm && Number.isFinite(Number(lm.lat)) && Number.isFinite(Number(lm.lon)))
      : [];
    const normalizedLandmarks = sourceLandmarks.map((lm, idx) => ({
      ...lm,
      id: lm.id || `${code}_lm_${idx}`,
      name: String(lm.name || 'Landmark'),
      lat: Number(lm.lat),
      lon: Number(lm.lon),
      kind: String(lm.kind || 'heritage').toLowerCase()
    }));

    this._activeLandmarks = normalizedLandmarks;
    if (normalizedLandmarks.length === 0) return;

    // Scale compact/island nations smoothly to 0.78x so tiny islands stay readable beneath models
    const isCompact = this._isCompactLandmarkCountry(code);
    this._detailIsCompact = isCompact;
    const compactScale = isCompact ? 0.78 : 1.0;

    // Session-shared lightweight shadow & plinth ring geometries (disposed cleanly in clearCountryDetail)
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI / 2);

    const pulseRingGeo = new THREE.RingGeometry(0.118, 0.132, 28);
    pulseRingGeo.rotateX(-Math.PI / 2);

    const selRingGeo = new THREE.RingGeometry(0.130, 0.152, 36);
    selRingGeo.rotateX(-Math.PI / 2);

    this._detailSharedGeos.push(shadowGeo, pulseRingGeo, selRingGeo);

    if (!this._landmarkShadowTex) {
      this._landmarkShadowTex = createContactShadowTexture();
    }

    const country = this.countryByIso.get(code) || { iso2: code };
    const pinScale = this._computeLandmarkPinScale();
    this._currentLandmarkPinScale = pinScale;
    const scanDist = this._computeSmartFramingDist(code, country);
    const scanPinScale = clamp((scanDist - GLOBE_RADIUS) / 6.55, 0.25, 0.92);
    const nowMs = performance.now();
    this._landmarksSpawnStartMs = nowMs;
    if (!this._admin1FadeStartMs) this._admin1FadeStartMs = nowMs;

    let maxTopY = 0.28;

    // Build models first so iterative geodesic repulsion knows each monument's exact plinth footprint & height
    const staged = [];
    for (let i = 0; i < normalizedLandmarks.length; i++) {
      const lm = normalizedLandmarks[i];
      const model = detail.models?.get(sourceLandmarks[i]) ?? createLandmarkModel(lm, country, { detail: 'globe' });
      model.group.scale.y *= LANDMARK_RELIEF_Y_SCALE;
      const modelTopLocalY = Math.max(0.24, model.topY || 0.28) * LANDMARK_RELIEF_Y_SCALE;
      if (modelTopLocalY > maxTopY) maxTopY = modelTopLocalY;

      const origDir = latLonToVec3(lm.lat, lm.lon, 1).normalize();
      const origPoly = this._pickPolygonAtLatLon(lm.lat, lm.lon);
      const isCapitalAnchor =
        Number.isFinite(country.capitalLat) &&
        Number.isFinite(country.capitalLon) &&
        angularDistanceDeg(lm.lat, lm.lon, country.capitalLat, country.capitalLon) < 0.35;

      staged.push({
        idx: i,
        lm,
        model,
        modelTopLocalY,
        modelRadius: model.radius || 0.11,
        origLat: lm.lat,
        origLon: lm.lon,
        renderLat: lm.lat,
        renderLon: lm.lon,
        origDir,
        dir: origDir.clone(),
        origOnPoly: origPoly === code,
        isAnchored: isCapitalAnchor || (i === 0 && !Number.isFinite(country.capitalLat)),
        isPrimary: i === 0,
        pairScale: 1.0
      });
    }

    // P2-6: Lightweight iterative geodesic repulsion pass so adjacent 3D landmark plinths
    // in the same country (e.g. IT Dolomites vs Venice, FR Eiffel Tower vs Chambord) never overlap!
    if (staged.length > 1) {
      this._resolveCountryLandmarkSeparation(code, staged, scanPinScale, compactScale);
      spaceLandmarkPins(staged, scanPinScale * compactScale, LANDMARK_PIN_BASE_RADIUS);
      for (const entry of staged) {
        const ll = vec3ToLatLon(entry.dir);
        entry.renderLat = ll.lat;
        entry.renderLon = wrapLon(ll.lon);
      }
    }

    for (let i = 0; i < staged.length; i++) {
      const entry = staged[i];
      const { lm, model, modelTopLocalY, modelRadius } = entry;
      const colorHex = LANDMARK_KIND_COLORS[lm.kind] ?? LANDMARK_KIND_COLORS.heritage;

      const pinGroup = new THREE.Group();
      const normal = entry.dir.clone().normalize();
      const basePos = normal.clone().multiplyScalar(LANDMARK_PIN_BASE_RADIUS);
      pinGroup.position.copy(basePos);
      orientLandmark(pinGroup, normal);
      // Start tiny for crisp staggered spring-pop entrance in _renderFrame()
      pinGroup.scale.setScalar(0.0001);
      pinGroup.visible = i === 0;
      pinGroup.renderOrder = 6;

      // Subtle radial dark contact AO shadow disc right under the miniature plinth (y = 0.002)
      const shadowDiameter = Math.max(0.23, modelRadius * 2.45);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: this._landmarkShadowTex,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.y = 0.002;
      shadowMesh.scale.set(shadowDiameter, 1, shadowDiameter);
      shadowMesh.renderOrder = 4;
      pinGroup.add(shadowMesh);

      // Refined hairline kind-colored base ring wrapping the plinth footprint
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: isCompact ? 0.40 : 0.48,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const ringMesh = new THREE.Mesh(pulseRingGeo, ringMat);
      ringMesh.position.y = 0.005;
      ringMesh.renderOrder = 5;
      pinGroup.add(ringMesh);

      // Enlarged golden pulse ring when this landmark is selected
      const selRingMat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const selectedRingMesh = new THREE.Mesh(selRingGeo, selRingMat);
      selectedRingMesh.position.y = 0.009;
      selectedRingMesh.visible = false;
      selectedRingMesh.renderOrder = 5;
      pinGroup.add(selectedRingMesh);

      // Sculpted 3D architectural / natural miniature seated cleanly at y = 0
      model.group.position.y = 0.004;
      pinGroup.add(model.group);

      this._countryDetailGroup.add(pinGroup);
      this._landmarkPinItems.push({
        landmark: lm,
        group: pinGroup,
        modelGroup: model.group,
        modelId: model.modelId,
        archetype: model.archetype,
        label: model.label,
        isBespoke: Boolean(model.isBespoke),
        normal,
        renderLat: entry.renderLat,
        renderLon: entry.renderLon,
        nightMaterials: Array.isArray(model.nightMaterials) ? model.nightMaterials : [],
        shadowMat,
        ringMesh,
        ringMat,
        selectedRingMesh,
        selRingMat,
        compactScale: compactScale * entry.pairScale,
        staggerMs: i * 55,
        phaseOffset: (i * 0.27) % 1,
        currentBoost: 1.0,
        modelTopLocalY,
        modelRadius
      });
    }

    this._detailOrbLiftBase = maxTopY * compactScale;

    // Restore active landmark selection cleanly if re-mounting same country
    if (prevSelected) {
      const restored = this._activeLandmarks.find(
        (lm) =>
          (lm.id && lm.id === prevSelected.id) ||
          (lm.name === prevSelected.name &&
            Math.abs(lm.lat - prevSelected.lat) < 0.01 &&
            Math.abs(lm.lon - prevSelected.lon) < 0.01)
      );
      if (restored) {
        this.selectedLandmark = restored;
        for (const item of this._landmarkPinItems) {
          item.selectedRingMesh.visible = item.landmark === restored;
        }
      }
    }

    // Immediately hide any ambient world anchor belonging to the newly selected country
    this._currentLandmarkPinScale = this._computeLandmarkPinScale();
    this._updateAmbientLandmarks();
  }

  /**
   * P2-6 / P2-7: Lightweight iterative geodesic repulsion + oblique-spire pair scaling between
   * landmarks of the same country so adjacent 3D plinths & full oblique mesh boxes (e.g. JP Fuji
   * vs Tokyo, IT Dolomites vs Venice, FR Eiffel vs Chambord) have 0px overlap with tight fidelity:
   * - Non-capital landmarks strictly capped at <= 0.35° geodesic shift (~14–18px max, NEVER 37px!)
   * - Capital landmarks stay anchored except a gentle <= 0.15° counter-nudge when a close neighbor
   *   (< 1.3° away, e.g. Tokyo <-> Mount Fuji) sits right beside it
   * - Tall nearby pairs (< 1.4°, topY > 0.22) that would still graze in projected oblique view
   *   receive a refined <= 0.82x pairScale so BOTH plinths AND full 3D mesh boxes have 0px overlap!
   */
  _resolveCountryLandmarkSeparation(code, staged, scanPinScale, compactScale) {
    const n = staged.length;
    if (n < 2) return;

    const effBaseScale = scanPinScale * compactScale;
    const MAX_NON_CAPITAL_NUDGE_RAD = 0.35 * DEG2RAD;
    const MAX_CAPITAL_NUDGE_RAD = 0.15 * DEG2RAD;
    const CLOSE_NEIGHBOR_RAD = 1.3 * DEG2RAD;
    const TALL_PAIR_DIST_RAD = 1.4 * DEG2RAD;
    const OBLIQUE_COS = Math.cos(26.5 * DEG2RAD);
    const OBLIQUE_SIN = Math.sin(26.5 * DEG2RAD);

    const tAB = new THREE.Vector3();
    const tBA = new THREE.Vector3();
    const perp = new THREE.Vector3();
    const dirT = new THREE.Vector3();
    const cand = new THREE.Vector3();
    const fallbackAxis = new THREE.Vector3(0, 1, 0);

    const angBetween = (a, b) => Math.acos(clamp(a.dot(b), -1, 1));

    const computePairMinSepRad = (a, b, includeObliqueSpire = true) => {
      const ra = Math.max(a.modelRadius || 0.13, 0.145) * effBaseScale * a.pairScale;
      const rb = Math.max(b.modelRadius || 0.13, 0.145) * effBaseScale * b.pairScale;
      let minArc = (ra + rb) * 1.18;
      if (includeObliqueSpire) {
        const dLat = Math.abs(a.renderLat - b.renderLat);
        const midLat = (a.renderLat + b.renderLat) * 0.5;
        const dLon = Math.abs(wrapDeltaLon(a.renderLon, b.renderLon)) * Math.max(0.25, Math.cos(midLat * DEG2RAD));
        const nsAlign = dLat / Math.max(1e-4, Math.hypot(dLat, dLon));
        const south = a.renderLat < b.renderLat ? a : b;
        const southTopH = (south.modelTopLocalY || 0.28) * effBaseScale * south.pairScale;
        minArc += southTopH * 0.46 * nsAlign;
      }
      return minArc / LANDMARK_PIN_BASE_RADIUS;
    };

    // Exact 2D oblique-projected mesh+silhouette bounding-box grazing check in local tangent arc units
    const wouldObliqueBoxesOverlap = (a, b, scaleMult = 1.0) => {
      const midLat = (a.renderLat + b.renderLat) * 0.5;
      const cosLat = Math.max(0.25, Math.cos(midLat * DEG2RAD));
      const dEast = wrapDeltaLon(b.renderLon, a.renderLon) * cosLat * DEG2RAD * LANDMARK_PIN_BASE_RADIUS;
      const dNorth = (b.renderLat - a.renderLat) * DEG2RAD * LANDMARK_PIN_BASE_RADIUS;

      const sA = effBaseScale * a.pairScale * scaleMult;
      const sB = effBaseScale * b.pairScale * scaleMult;
      const rA = Math.max(a.modelRadius || 0.13, 0.145) * sA * 1.15;
      const rB = Math.max(b.modelRadius || 0.13, 0.145) * sB * 1.15;
      const hA = (a.modelTopLocalY || 0.28) * sA;
      const hB = (b.modelTopLocalY || 0.28) * sB;

      // Projected horizontal (East-West) intervals (with +5px silhouette breathing margin ~0.018 arc)
      const padArc = 0.018;
      const ax1 = -rA - padArc;
      const ax2 = rA + padArc;
      const bx1 = dEast - rB - padArc;
      const bx2 = dEast + rB + padArc;
      if (ax2 <= bx1 || bx2 <= ax1) return false;

      // Projected vertical (Screen-Up / North-South) intervals under 26.5° oblique tilt
      const ay1 = -rA * OBLIQUE_COS - padArc;
      const ay2 = Math.max(rA * OBLIQUE_COS, hA * OBLIQUE_SIN) + padArc;
      const by1 = dNorth - rB * OBLIQUE_COS - padArc;
      const by2 = dNorth + Math.max(rB * OBLIQUE_COS, hB * OBLIQUE_SIN) + padArc;
      return ay2 > by1 && by2 > ay1;
    };

    const canPlaceAt = (entry, candDir, maxNudgeRad, allowCoastalFallback) => {
      if (angBetween(entry.origDir, candDir) > maxNudgeRad) return false;
      const ll = vec3ToLatLon(candDir);
      const polyIso = this._pickPolygonAtLatLon(ll.lat, ll.lon);
      if (polyIso === code) return true;
      if (allowCoastalFallback && !entry.origOnPoly && polyIso === null) {
        return this._pickCountryAtLatLon(ll.lat, ll.lon) === code;
      }
      return false;
    };

    const tryNudgeEntry = (entry, tangent, stepRad, maxNudgeRad) => {
      if (stepRad <= 1e-6 || maxNudgeRad <= 1e-6) return false;
      perp.crossVectors(entry.dir, tangent);
      if (perp.lengthSq() < 1e-10) {
        perp.crossVectors(entry.dir, fallbackAxis);
      }
      if (perp.lengthSq() < 1e-10) return false;
      perp.normalize();

      const slideAnglesDeg = [0, 28, -28, 56, -56, 80, -80];
      const stepScales = [1.0, 0.65, 0.35];

      // Pass 1: strictly inside own land polygon; Pass 2 (coastal sites only): own-country coastal snap
      const passModes = entry.origOnPoly ? [false] : [false, true];
      for (let p = 0; p < passModes.length; p++) {
        const allowCoastal = passModes[p];
        for (let ai = 0; ai < slideAnglesDeg.length; ai++) {
          const rad = slideAnglesDeg[ai] * DEG2RAD;
          const c = Math.cos(rad);
          const s = Math.sin(rad);
          dirT
            .copy(tangent)
            .multiplyScalar(c)
            .addScaledVector(perp, s)
            .normalize();
          for (let si = 0; si < stepScales.length; si++) {
            const d = stepRad * stepScales[si];
            cand
              .copy(entry.dir)
              .multiplyScalar(Math.cos(d))
              .addScaledVector(dirT, Math.sin(d))
              .normalize();
            if (canPlaceAt(entry, cand, maxNudgeRad, allowCoastal)) {
              entry.dir.copy(cand);
              const ll = vec3ToLatLon(cand);
              entry.renderLat = ll.lat;
              entry.renderLon = wrapLon(ll.lon);
              return true;
            }
          }
        }
      }
      return false;
    };

    // 8 lightweight iterations resolve pairwise plinth/spire contact cleanly while staying inside borders
    // and strictly respecting the <= 0.35° non-capital / <= 0.15° close-neighbor capital caps!
    const MAX_ITERS = 8;
    for (let iter = 0; iter < MAX_ITERS; iter++) {
      let anyMoved = false;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = staged[i];
          const b = staged[j];
          const distRad = angBetween(a.dir, b.dir);
          const minSepRad = computePairMinSepRad(a, b, true);
          const obliqueOverlap = wouldObliqueBoxesOverlap(a, b, 1.0);
          if (distRad >= minSepRad && !obliqueOverlap) continue;

          const deficit = Math.max(minSepRad - distRad, obliqueOverlap ? 0.004 : 0);
          const dotAB = clamp(a.dir.dot(b.dir), -1, 1);

          // Unit tangent from a -> b at b
          tAB.copy(b.dir).addScaledVector(a.dir, -dotAB);
          if (tAB.lengthSq() < 1e-10) {
            tAB.crossVectors(a.dir, fallbackAxis);
            if (tAB.lengthSq() < 1e-10) tAB.set(1, 0, 0);
          }
          tAB.normalize();

          // Unit tangent from b -> a at a
          tBA.copy(a.dir).addScaledVector(b.dir, -dotAB);
          if (tBA.lengthSq() < 1e-10) {
            tBA.copy(tAB).negate();
          } else {
            tBA.normalize();
          }

          const origDistRad = angBetween(a.origDir, b.origDir);
          const isCloseNeighbor = origDistRad < CLOSE_NEIGHBOR_RAD;
          let wa;
          let wb;
          let maxNudgeA = Math.min(MAX_NON_CAPITAL_NUDGE_RAD, minSepRad * 0.55);
          let maxNudgeB = Math.min(MAX_NON_CAPITAL_NUDGE_RAD, minSepRad * 0.55);

          if (a.isAnchored && !b.isAnchored) {
            if (isCloseNeighbor) {
              wa = 0.28;
              wb = 0.72;
              maxNudgeA = MAX_CAPITAL_NUDGE_RAD;
              maxNudgeB = MAX_NON_CAPITAL_NUDGE_RAD;
            } else {
              wa = 0.0;
              wb = 1.0;
              maxNudgeA = 0;
              maxNudgeB = MAX_NON_CAPITAL_NUDGE_RAD;
            }
          } else if (b.isAnchored && !a.isAnchored) {
            if (isCloseNeighbor) {
              wa = 0.72;
              wb = 0.28;
              maxNudgeA = MAX_NON_CAPITAL_NUDGE_RAD;
              maxNudgeB = MAX_CAPITAL_NUDGE_RAD;
            } else {
              wa = 1.0;
              wb = 0.0;
              maxNudgeA = MAX_NON_CAPITAL_NUDGE_RAD;
              maxNudgeB = 0;
            }
          } else if (a.isPrimary && !b.isPrimary) {
            wa = 0.30;
            wb = 0.70;
          } else if (b.isPrimary && !a.isPrimary) {
            wa = 0.70;
            wb = 0.30;
          } else {
            wa = 0.48;
            wb = 0.52;
          }

          const movedB = wb > 0 ? tryNudgeEntry(b, tAB, deficit * wb * 0.65, maxNudgeB) : false;
          const movedA = wa > 0 ? tryNudgeEntry(a, tBA, deficit * wa * 0.65, maxNudgeA) : false;
          if (movedA || movedB) anyMoved = true;
        }
      }
      if (!anyMoved) break;
    }

    // Post-nudge oblique mesh & plinth clearance pass:
    // If two nearby same-country models (< 1.4° apart, tall topY > 0.22) or any border-constrained pair
    // would still graze in projected oblique view after capped gentle separation, apply subtle <= 0.82x
    // pairScale so BOTH plinths AND full 3D mesh bounding boxes have 0px overlap!
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = staged[i];
        const b = staged[j];
        const origDistRad = angBetween(a.origDir, b.origDir);
        const distRad = angBetween(a.dir, b.dir);
        const minSepRad = computePairMinSepRad(a, b, true);
        const bothTallNearby =
          origDistRad < TALL_PAIR_DIST_RAD &&
          ((a.modelTopLocalY || 0) > 0.22 || (b.modelTopLocalY || 0) > 0.22);
        const grazing = distRad < minSepRad || wouldObliqueBoxesOverlap(a, b, 1.0);
        if (grazing) {
          let targetScale = bothTallNearby ? 0.82 : 0.86;
          a.pairScale = Math.min(a.pairScale, targetScale);
          b.pairScale = Math.min(b.pairScale, targetScale);
          // If an ultra-tight pair still grazes in oblique silhouette at 0.82x, tighten gently down to 0.72x
          if (wouldObliqueBoxesOverlap(a, b, 1.0)) {
            a.pairScale = Math.min(a.pairScale, 0.76);
            b.pairScale = Math.min(b.pairScale, 0.76);
            if (wouldObliqueBoxesOverlap(a, b, 1.0)) {
              a.pairScale = Math.min(a.pairScale, 0.72);
              b.pairScale = Math.min(b.pairScale, 0.72);
            }
          }
        }
      }
    }
  }

  /**
   * Dispose all session-owned Admin-1 border & landmark ring/shadow resources cleanly
   * while preserving shared pooled 3D miniature geometries & materials.
   */
  clearCountryDetail() {
    if (this._countryDetailGroup) {
      // Preserve shared geos & pooled miniature assets during tree removal, then dispose session geos once
      this._clearGroup(this._countryDetailGroup, true);
    }
    for (const geo of this._detailSharedGeos) {
      geo.dispose();
    }
    this._detailSharedGeos = [];
    this._admin1LinesMesh = null;
    this._admin1FadeStartMs = 0;
    this._landmarksSpawnStartMs = 0;
    this._landmarkPinItems = [];
    this._activeAdmin1 = null;
    this._activeLandmarks = [];
    this._detailIso2 = null;
    this._detailIsCompact = false;
    this._detailOrbLiftBase = 0.28;
    this.selectedLandmark = null;
    if (this.hoveredLandmark !== null) {
      this.hoveredLandmark = null;
      this.onHoverLandmark?.(null, null, null);
    }
    this._detailVersion += 1;
    this._currentLandmarkPinScale = this._computeLandmarkPinScale();
    this._updateAmbientLandmarks();
  }

  getActiveLandmarks() {
    return this._activeLandmarks.slice();
  }

  /**
   * Return metadata for all currently mounted 3D miniature landmark models on the globe.
   */
  getActiveLandmarkModels() {
    return this._landmarkPinItems.map((item) => ({
      name: item.landmark.name,
      modelId: item.modelId,
      archetype: item.archetype,
      isBespoke: Boolean(item.isBespoke)
    }));
  }

  getCountryDetail() {
    return {
      iso2: this._detailIso2,
      admin1: this._activeAdmin1,
      landmarks: this._activeLandmarks,
      selectedLandmark: this.selectedLandmark,
      hoveredLandmark: this.hoveredLandmark,
      version: this._detailVersion
    };
  }

  clearSelectedLandmark() {
    if (!this.selectedLandmark) return;
    this.selectedLandmark = null;
    for (const item of this._landmarkPinItems) {
      item.selectedRingMesh.visible = false;
    }
    this._detailVersion += 1;
  }

  /**
   * Select a 3D landmark pin, highlight its enlarged golden pulse ring, smoothly glide camera closer,
   * and notify `onSelectLandmark(landmark, activeCountry, screenPos)`.
   */
  focusLandmark(landmarkOrName, { fly = true, notify = true } = {}) {
    if (!landmarkOrName) return null;

    let target = null;
    if (typeof landmarkOrName === 'string') {
      const q = landmarkOrName.toLowerCase();
      target =
        this._activeLandmarks.find(
          (lm) => lm.id?.toLowerCase() === q || lm.name?.toLowerCase() === q
        ) || null;
    } else {
      target =
        this._activeLandmarks.find(
          (lm) =>
            lm === landmarkOrName ||
            (lm.id && lm.id === landmarkOrName.id) ||
            (lm.name === landmarkOrName.name &&
              Math.abs(lm.lat - Number(landmarkOrName.lat)) < 0.01 &&
              Math.abs(lm.lon - Number(landmarkOrName.lon)) < 0.01)
        ) || landmarkOrName;
    }

    if (!target || !Number.isFinite(Number(target.lat)) || !Number.isFinite(Number(target.lon))) {
      return null;
    }

    this.selectedLandmark = target;
    this._detailVersion += 1;

    let matchedPinItem = null;
    for (const item of this._landmarkPinItems) {
      const isSel =
        item.landmark === target ||
        (item.landmark.id && item.landmark.id === target.id) ||
        item.landmark.name === target.name;
      item.selectedRingMesh.visible = isSel;
      if (isSel) matchedPinItem = item;
    }

    const focusLat = Number.isFinite(matchedPinItem?.renderLat) ? matchedPinItem.renderLat : target.lat;
    const focusLon = Number.isFinite(matchedPinItem?.renderLon) ? matchedPinItem.renderLon : target.lon;

    if (fly) {
      const targetDist = clamp(Math.min(this.camDist * 0.88, 12.6), MIN_CAM_DIST + 0.15, 13.4);
      this.flyToLatLon(focusLat, focusLon, targetDist, { durationMs: 720 });
    }

    if (notify) {
      const activeCountry = this._detailIso2
        ? this.countryByIso.get(this._detailIso2) || null
        : this.selectedIso2
        ? this.countryByIso.get(this.selectedIso2) || null
        : null;
      const screenPos = this.projectLatLon(focusLat, focusLon);
      this.onSelectLandmark?.(target, activeCountry, screenPos);
    }

    return target;
  }

  selectLandmark(landmarkOrName, opts = {}) {
    return this.focusLandmark(landmarkOrName, opts);
  }

  /**
   * Return true projected CSS screen-space silhouette bounding boxes AND exact visible plinth rim
   * ellipses (`plinthX1..plinthY2`, `plinthRx`, `plinthRy`) for all visible 3D landmark models
   * (active country monuments + visible ambient world anchors). The collision box covers the full
   * circular plinth disc, selection halo, vertical spire relief, and crisp +6px padding so
   * LabelEngine keeps titles, capitals, enclave pearls, and landmark pills strictly clear while
   * capital tethers anchor directly onto the visible plinth rim.
   */
  getLandmarkScreenSilhouettes() {
    if (!this.camera || this._width <= 0 || this._height <= 0) return [];
    const results = [];
    const basePinScale = this._computeLandmarkPinScale();
    const isLowAltCustom = Boolean(this._customCameraPose && !this._customAllowAmbient);
    const customPoseScale = this._customCameraPose ? 0.78 : 1.0;
    const minDot = isLowAltCustom ? 0.01 : 0.05;

    const projectBase = (worldPt) => {
      const normal = this._tempVec.copy(worldPt).normalize();
      const toCam = this._tempCamDir.copy(this.camera.position).sub(worldPt).normalize();
      const visible = normal.dot(toCam) > minDot;
      const proj = this._silProjVec.copy(worldPt).project(this.camera);
      return {
        x: (proj.x * 0.5 + 0.5) * this._width,
        y: (-proj.y * 0.5 + 0.5) * this._height,
        visible: visible && proj.z >= -1.0 && proj.z <= 1.0
      };
    };

    const projectPointRaw = (worldPt) => {
      const proj = this._silProjVec.copy(worldPt).project(this.camera);
      return {
        x: (proj.x * 0.5 + 0.5) * this._width,
        y: (-proj.y * 0.5 + 0.5) * this._height,
        valid: proj.z >= -1.0 && proj.z <= 1.0
      };
    };

    const pushItem = (item, effScale, isAmbient, isSelectedOrHovered) => {
      const lm = item.landmark;
      // Lock 100% onto each 3D model's actual rendered world position (`pinGroup.position`)
      // so silhouettes, labels & tethers stay locked with 0px drift after geodesic repulsion!
      const basePt =
        item.group?.position && item.group.position.lengthSq() > 1
          ? this._silBasePt.copy(item.group.position)
          : latLonToVec3Into(lm.lat, lm.lon, LANDMARK_PIN_BASE_RADIUS, this._silBasePt);
      const baseS = projectBase(basePt);
      if (!baseS.visible) return;
      if (
        baseS.x < -120 ||
        baseS.x > this._width + 120 ||
        baseS.y < -120 ||
        baseS.y > this._height + 120
      ) {
        return;
      }

      // Orthonormal local tangent basis (normal, east, north) at (lm.lat, lm.lon)
      const normal = this._silNormal.copy(basePt).normalize();
      const east = this._silEast.crossVectors(UP_VEC, normal);
      if (east.lengthSq() < 1e-8) {
        east.set(1, 0, 0);
      } else {
        east.normalize();
      }
      const north = this._silNorth.crossVectors(normal, east).normalize();

      // Guard only against extreme near-plane singularity (96px max half-extent, never 28px!)
      const maxHalfPx = 96;

      // 1. Exact visible plinth rim ellipse/box (NO +6px/+8px padding, NO 1.15x lift)
      // so capital tether lines anchor physically onto the visible plinth edge.
      const visiblePlinthR = Math.max(item.modelRadius || 0.13, 0.145) * effScale;
      const diagPlinthR = visiblePlinthR * Math.SQRT1_2;
      let pMinX = baseS.x;
      let pMaxX = baseS.x;
      let pMinY = baseS.y;
      let pMaxY = baseS.y;

      const includePlinthSample = (pt) => {
        const s = projectPointRaw(pt);
        if (!s.valid) return null;
        if (s.x < pMinX) pMinX = s.x;
        if (s.x > pMaxX) pMaxX = s.x;
        if (s.y < pMinY) pMinY = s.y;
        if (s.y > pMaxY) pMaxY = s.y;
        return s;
      };

      // Project 8 rim points (4 cardinal + 4 diagonal) of the visible plinth disc
      includePlinthSample(this._silSamplePt.copy(basePt).addScaledVector(east, visiblePlinthR));
      includePlinthSample(this._silSamplePt.copy(basePt).addScaledVector(east, -visiblePlinthR));
      includePlinthSample(this._silSamplePt.copy(basePt).addScaledVector(north, visiblePlinthR));
      includePlinthSample(this._silSamplePt.copy(basePt).addScaledVector(north, -visiblePlinthR));
      includePlinthSample(
        this._silSamplePt
          .copy(basePt)
          .addScaledVector(east, diagPlinthR)
          .addScaledVector(north, diagPlinthR)
      );
      includePlinthSample(
        this._silSamplePt
          .copy(basePt)
          .addScaledVector(east, -diagPlinthR)
          .addScaledVector(north, diagPlinthR)
      );
      includePlinthSample(
        this._silSamplePt
          .copy(basePt)
          .addScaledVector(east, diagPlinthR)
          .addScaledVector(north, -diagPlinthR)
      );
      includePlinthSample(
        this._silSamplePt
          .copy(basePt)
          .addScaledVector(east, -diagPlinthR)
          .addScaledVector(north, -diagPlinthR)
      );

      const plinthX1 = Math.max(baseS.x - maxHalfPx, pMinX);
      const plinthX2 = Math.min(baseS.x + maxHalfPx, pMaxX);
      const plinthY1 = Math.max(baseS.y - maxHalfPx, pMinY);
      const plinthY2 = Math.min(baseS.y + maxHalfPx, pMaxY);
      const plinthRx = Math.max(3, (plinthX2 - plinthX1) * 0.5);
      const plinthRy = Math.max(2.5, (plinthY2 - plinthY1) * 0.5);

      // 2. Collision avoidance box covering full plinth + kind/selection halo ring + crown + crisp 6px pad
      const baseDiscR = visiblePlinthR * (isSelectedOrHovered ? 1.24 : 1.12);

      let minX = plinthX1;
      let maxX = plinthX2;
      let minY = plinthY1;
      let maxY = plinthY2;

      const includeSample = (pt) => {
        const s = projectPointRaw(pt);
        if (!s.valid) return null;
        if (s.x < minX) minX = s.x;
        if (s.x > maxX) maxX = s.x;
        if (s.y < minY) minY = s.y;
        if (s.y > maxY) maxY = s.y;
        return s;
      };

      // Project 4 cardinal plinth+ring outer points in local tangent space (±east, ±north)
      includeSample(this._silSamplePt.copy(basePt).addScaledVector(east, baseDiscR));
      includeSample(this._silSamplePt.copy(basePt).addScaledVector(east, -baseDiscR));
      includeSample(this._silSamplePt.copy(basePt).addScaledVector(north, baseDiscR));
      includeSample(this._silSamplePt.copy(basePt).addScaledVector(north, -baseDiscR));

      // Project 5th point: EXACT real monument spire/crown tip directly along rendered `normal`
      const topH = (item.modelTopLocalY || 0.28) * effScale;
      const topPt = this._silTopPt.copy(basePt).addScaledVector(normal, topH);
      const topS = includeSample(topPt);
      const spireTopX = topS ? topS.x : baseS.x;
      const spireTopY = topS ? topS.y : baseS.y;

      // Include compact upper-body shoulder samples (without projecting full plinth radius northward
      // above pointed spires like Eiffel Tower, which created a 25-33px phantom empty sky gap!).
      const crownSideR = (item.modelRadius || 0.13) * effScale * 0.48;
      const shoulderH = topH * 0.68;
      includeSample(
        this._silSamplePt.copy(basePt).addScaledVector(normal, shoulderH).addScaledVector(east, crownSideR)
      );
      includeSample(
        this._silSamplePt.copy(basePt).addScaledVector(normal, shoulderH).addScaledVector(east, -crownSideR)
      );
      if (topH <= visiblePlinthR * 1.45) {
        // Wide flat-topped monuments (Colosseum, Parthenon, Great Wall) keep tight northern rim protection
        includeSample(
          this._silSamplePt
            .copy(basePt)
            .addScaledVector(normal, topH * 0.72)
            .addScaledVector(north, crownSideR * 0.55)
        );
      }

      const rawMinX = Math.max(baseS.x - maxHalfPx, minX);
      const rawMaxX = Math.min(baseS.x + maxHalfPx, maxX);
      const rawMinY = Math.max(baseS.y - maxHalfPx * 1.4, minY);
      const rawMaxY = Math.min(baseS.y + maxHalfPx, maxY);

      const x1 = rawMinX - 5;
      const x2 = rawMaxX + 5;
      const y1 = rawMinY - 3;
      const y2 = rawMaxY + 5;
      const discRadiusPx = Math.max((rawMaxX - rawMinX) * 0.5, (rawMaxY - rawMinY) * 0.5);

      results.push({
        id: lm.id || null,
        name: lm.name || '',
        iso2: item.iso2 || this._detailIso2 || '',
        isAmbient,
        baseX: baseS.x,
        baseY: baseS.y,
        centerX: baseS.x,
        centerY: baseS.y,
        plinthX1,
        plinthY1,
        plinthX2,
        plinthY2,
        plinthRx,
        plinthRy,
        discRadiusPx,
        spireTopX,
        spireTopY,
        topX: spireTopX,
        topY: y1,
        x1,
        y1,
        x2,
        y2
      });
    };

    // 1. Active country detail landmarks (reserve full silhouette immediately so labels never jump)
    if (this._landmarkPinItems.length > 0 && this.camDist < 21.5) {
      for (let i = 0; i < this._landmarkPinItems.length; i++) {
        const item = this._landmarkPinItems[i];
        const isSel =
          this.selectedLandmark !== null &&
          (item.landmark === this.selectedLandmark ||
            (item.landmark.id && item.landmark.id === this.selectedLandmark.id) ||
            (item.landmark.name && item.landmark.name === this.selectedLandmark.name));
        const isHov =
          this.hoveredLandmark !== null &&
          (item.landmark === this.hoveredLandmark ||
            (item.landmark.id && item.landmark.id === this.hoveredLandmark.id) ||
            (item.landmark.name && item.landmark.name === this.hoveredLandmark.name));
        const boostScale = Math.max(item.currentBoost || 1.0, isSel ? 1.24 : isHov ? 1.14 : 1.0);
        const effScale = basePinScale * (item.compactScale ?? 1) * customPoseScale * boostScale;
        pushItem(item, effScale, false, isSel || isHov);
      }
    }

    // 2. Visible ambient world wonder anchors (reserve once clearly visible below camDist 21.5)
    if (
      this._ambientLandmarksGroup?.visible &&
      this._ambientLandmarkItems.length > 0 &&
      (!this._customCameraPose || this._customAllowAmbient) &&
      this.camDist < 21.5
    ) {
      const ambientT = smoothstep(24.5, 16.0, this.camDist);
      if (ambientT >= 0.20) {
        for (let i = 0; i < this._ambientLandmarkItems.length; i++) {
          const item = this._ambientLandmarkItems[i];
          if (!item.group.visible) continue;
          const effScale = basePinScale * (item.compactScale ?? 1) * 0.96 * ambientT;
          pushItem(item, effScale, true, false);
        }
      }
    }

    return results;
  }

  _computeLandmarkPinScale() {
    const baseScale = clamp((this.camDist - GLOBE_RADIUS) / 6.55, 0.25, 0.92);
    if (this.journalFocus) return baseScale * .67;
    if (!this._customCameraPose || this._customAllowAmbient) return baseScale;
    return baseScale * clamp((this.camDist - GLOBE_RADIUS) / 4.2, 0.32, 0.82);
  }

  _computeAdaptivePearlScale() {
    // Keep microstate pearl halos a refined 15–19.5 CSS px across ALL zoom distances (never 90–130px!)
    const halfFovRad = ((this.camera?.fov || 42) * 0.5) * DEG2RAD;
    const worldHalfH = Math.max(0.35, (this.camDist - GLOBE_RADIUS) * Math.tan(halfFovRad));
    const worldPerPx = (2 * worldHalfH) / Math.max(this._height, 1);
    const zoomT = clamp((24 - this.camDist) / 11, 0, 1);
    const targetPx = 15.0 + zoomT * 4.5; // strictly 15..19.5 px
    return clamp((targetPx * worldPerPx) / 0.24, 0.14, 1.35);
  }

  // ---------------------------------------------------------------------------
  // Public Interaction & Selection API
  // ---------------------------------------------------------------------------

  /**
   * Project a 3D world point to container-relative CSS pixel coordinates.
   */
  _projectWorldPoint(worldPt) {
    if (!this.camera) return { x: 0, y: 0, visible: false };
    const normal = this._tempVec.copy(worldPt).normalize();
    const toCam = this._tempCamDir.copy(this.camera.position).sub(worldPt).normalize();
    const minDot = this._customCameraPose ? 0.01 : 0.05;
    const visible = normal.dot(toCam) > minDot;
    const projected = worldPt.clone().project(this.camera);
    const x = (projected.x * 0.5 + 0.5) * this._width;
    const y = (-projected.y * 0.5 + 0.5) * this._height;
    return { x, y, visible: visible && projected.z >= -1.0 && projected.z <= 1.0 };
  }

  /**
   * Test projected screen distance to every visible 3D Landmark Pin (22px desktop / 28px touch).
   * Always selects the strictly closest visible pin to the tap point.
   * @param {number} clientX
   * @param {number} clientY
   * @param {{ isTouch?: boolean }} [opts]
   * @returns {object|null}
   */
  pickLandmarkAtScreen(clientX, clientY, opts = {}) {
    if (!this._activeLandmarks.length || !this.camera || !this.containerEl) return null;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;

    const rect = this.containerEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const options = opts && typeof opts === 'object' ? opts : {};
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const isTouch = options.isTouch !== undefined ? Boolean(options.isTouch) : this._lastPointerType === 'touch';
    const hitRadiusPx = isTouch ? LANDMARK_HIT_PX_TOUCH : LANDMARK_HIT_PX_DESKTOP;

    this.camera.updateMatrixWorld();

    const pinScale = this._currentLandmarkPinScale || this._computeLandmarkPinScale();
    const customPoseScale = this._customCameraPose ? 0.78 : 1.0;
    const fallbackLift = (this._detailOrbLiftBase || 0.28) * customPoseScale * pinScale;

    let bestLandmark = null;
    let bestDistPx = hitRadiusPx;

    if (this._landmarkPinItems.length > 0) {
      for (const item of this._landmarkPinItems) {
        if (item.clippedAtEdge) continue;
        const lm = item.landmark;
        const basePt =
          item.group?.position && item.group.position.lengthSq() > 1
            ? item.group.position
            : latLonToVec3(lm.lat, lm.lon, LANDMARK_PIN_BASE_RADIUS);
        const baseScreen = this._projectWorldPoint(basePt);
        if (!baseScreen.visible) continue;

        const modelLift = item.modelTopLocalY * pinScale * (item.compactScale ?? 1) * customPoseScale;
        const topPt = basePt.clone().addScaledVector(item.normal, modelLift);
        const topScreen = this._projectWorldPoint(topPt);

        const dPx = topScreen.visible
          ? pointToSegmentDist2D(localX, localY, baseScreen.x, baseScreen.y, topScreen.x, topScreen.y)
          : Math.hypot(localX - baseScreen.x, localY - baseScreen.y);

        if (dPx <= bestDistPx) {
          bestDistPx = dPx;
          bestLandmark = lm;
        }
      }
      return bestLandmark;
    }

    for (const lm of this._activeLandmarks) {
      const basePt = latLonToVec3(lm.lat, lm.lon, LANDMARK_PIN_BASE_RADIUS);
      const baseScreen = this._projectWorldPoint(basePt);
      if (!baseScreen.visible) continue;

      const topPt = latLonToVec3(lm.lat, lm.lon, LANDMARK_PIN_BASE_RADIUS + fallbackLift);
      const topScreen = this._projectWorldPoint(topPt);

      const dPx = topScreen.visible
        ? pointToSegmentDist2D(localX, localY, baseScreen.x, baseScreen.y, topScreen.x, topScreen.y)
        : Math.hypot(localX - baseScreen.x, localY - baseScreen.y);

      if (dPx <= bestDistPx) {
        bestDistPx = dPx;
        bestLandmark = lm;
      }
    }

    return bestLandmark;
  }

  /**
   * Return the list of enclave/tiny landlocked microstates rendered with offset callout leader pearls.
   */
  getEnclaveMicrostates() {
    return this.enclaveMicrostates;
  }

  /**
   * Sync dynamic silhouette-aware enclave callout offset from LabelEngine so click/tap hit-testing
   * matches the rendered pearl position 100% accurately.
   */
  setEnclaveCalloutOverride(iso2, ox, oy) {
    if (!iso2 || !Number.isFinite(ox) || !Number.isFinite(oy)) return;
    this._enclaveCalloutOverrides.set(String(iso2).toUpperCase(), [ox, oy]);
  }

  clearEnclaveCalloutOverrides() {
    this._enclaveCalloutOverrides.clear();
  }

  /**
   * Compute screen-space anchor (ax, ay) and offset callout pearl center (x, y) for a microstate.
   * For enclave microstates (VA, SM, MC, LI, AD), shifts the visible pearl & hit target into open
   * space cleanly away from the enclosing host capital and any nearby 3D monument silhouettes.
   * @param {object|string} mOrIso
   * @param {{ ignoreOverride?: boolean }} [opts]
   */
  getMicrostateCalloutScreenPos(mOrIso, opts = {}) {
    const m =
      typeof mOrIso === 'string'
        ? this.countryByIso.get(String(mOrIso).toUpperCase())
        : mOrIso;
    if (!m || !this.camera) {
      return { x: 0, y: 0, ax: 0, ay: 0, ox: 0, oy: 0, isCallout: false, visible: false };
    }
    const anchor = this.projectLatLon(m.lat, m.lon);
    const isCallout = Boolean(m.isEnclaveCallout || ENCLAVE_CALLOUT_OFFSETS[m.iso2]);
    if (!anchor.visible) {
      return {
        x: anchor.x,
        y: anchor.y,
        ax: anchor.x,
        ay: anchor.y,
        ox: 0,
        oy: 0,
        isCallout,
        visible: false
      };
    }
    if (!isCallout) {
      return {
        x: anchor.x,
        y: anchor.y,
        ax: anchor.x,
        ay: anchor.y,
        ox: 0,
        oy: 0,
        isCallout: false,
        visible: true
      };
    }
    const override = !opts?.ignoreOverride ? this._enclaveCalloutOverrides.get(m.iso2) : null;
    const off = override || ENCLAVE_CALLOUT_OFFSETS[m.iso2] || DEFAULT_ENCLAVE_CALLOUT_OFFSET;
    return {
      x: anchor.x + off[0],
      y: anchor.y + off[1],
      ax: anchor.x,
      ay: anchor.y,
      ox: off[0],
      oy: off[1],
      isCallout: true,
      visible: true
    };
  }

  /**
   * Compute exact projected Earth disc center & silhouette radius in CSS pixels
   * (automatically respecting active camera.setViewOffset drawer/sheet shifts).
   */
  getGlobeScreenBounds() {
    if (!this.camera) {
      return { cx: this._width * 0.5, cy: this._height * 0.5, radiusPx: 0 };
    }
    this.camera.updateMatrixWorld();
    const centerNdc = this._tempVec.set(0, 0, 0).project(this.camera);
    const cx = (centerNdc.x * 0.5 + 0.5) * this._width;
    const cy = (-centerNdc.y * 0.5 + 0.5) * this._height;
    const halfFovRad = ((this.camera.fov || 42) * 0.5) * DEG2RAD;
    const d = Math.max(GLOBE_RADIUS + 0.5, this.camera.position.length());
    const sinAlpha = GLOBE_RADIUS / d;
    const tanAlpha = sinAlpha / Math.sqrt(Math.max(1e-4, 1 - sinAlpha * sinAlpha));
    const radiusPx = (tanAlpha / Math.tan(halfFovRad)) * (this._height * 0.5);
    return { cx, cy, radiusPx };
  }

  /**
   * Find nearest visible Enclave Callout Pearl circle in screen CSS pixels within `maxDistPx`.
   */
  _pickEnclaveCalloutAtLocalPx(localX, localY, maxDistPx) {
    if (!this.enclaveMicrostates.length || !this.camera) return null;
    let bestIso = null;
    let bestDistPx = maxDistPx;

    for (const m of this.enclaveMicrostates) {
      const sp = this.getMicrostateCalloutScreenPos(m);
      if (!sp.visible) continue;
      const dPx = Math.hypot(localX - sp.x, localY - sp.y);
      if (dPx <= bestDistPx) {
        bestDistPx = dPx;
        bestIso = m.iso2;
      }
    }
    return bestIso;
  }

  /**
   * Find nearest visible ocean/island microstate pearl pin in screen CSS pixels within `maxDistPx`.
   */
  _pickMicrostatePinAtLocalPx(localX, localY, maxDistPx, maxArea = Infinity) {
    if (!this.oceanMicrostates.length || !this.camera) return null;
    let bestIso = null;
    let bestDistPx = maxDistPx;

    for (const m of this.oceanMicrostates) {
      if (m.area > maxArea) continue;
      const worldPt = latLonToVec3(m.lat, m.lon, MICROSTATE_PIN_RADIUS);
      const sp = this._projectWorldPoint(worldPt);
      if (!sp.visible) continue;
      const dPx = Math.hypot(localX - sp.x, localY - sp.y);
      if (dPx <= bestDistPx) {
        bestDistPx = dPx;
        bestIso = m.iso2;
      }
    }
    return bestIso;
  }

  /**
   * Expanded touch ocean-tap microstate cone: invoked ONLY AFTER confirming the direct ray hit
   * is open water (never a sovereign land polygon or disputed territory), checking both
   * ocean/island pearls and sea-side enclave callout pearls and returning the closest match.
   */
  _pickTouchOceanMicrostateAtLocalPx(localX, localY, maxDistPx) {
    if (!this.camera) return null;
    let bestIso = null;
    let bestDistPx = maxDistPx;

    for (const m of this.oceanMicrostates) {
      const worldPt = latLonToVec3(m.lat, m.lon, MICROSTATE_PIN_RADIUS);
      const sp = this._projectWorldPoint(worldPt);
      if (!sp.visible) continue;
      const dPx = Math.hypot(localX - sp.x, localY - sp.y);
      if (dPx <= bestDistPx) {
        bestDistPx = dPx;
        bestIso = m.iso2;
      }
    }

    for (const m of this.enclaveMicrostates) {
      const sp = this.getMicrostateCalloutScreenPos(m);
      if (!sp.visible) continue;
      const dPx = Math.hypot(localX - sp.x, localY - sp.y);
      if (dPx <= bestDistPx) {
        bestDistPx = dPx;
        bestIso = m.iso2;
      }
    }

    return bestIso;
  }

  /**
   * Exact analytical spherical picking with priority order:
   *  1. Active 3D Landmark Pins (when zoomed into a country)
   *  2. Enclave Callout Pearl Circles (VA, SM, MC, LI, AD) — 16px desktop / 20px touch BEFORE host polygons
   *  3. Exact spherical country polygons (smallest-area wins) + exact St. Peter's Square Vatican proximity
   *  4. Ocean/island microstate pearl pins (SG, MV, MT, TV, NR, PW, etc.) — 16px desktop / 20px touch
   *  5. Coastal capital snap (0.45°) & coastline/archipelago boundary snap (1.6°)
   * @param {number} clientX
   * @param {number} clientY
   * @param {{ isTouch?: boolean }} [opts]
   * @returns {string|null} ISO-2 code or null
   */
  setCallbacks(callbacks = {}) {
    if (!callbacks || typeof callbacks !== 'object') return;
    if ('onSelectCountry' in callbacks) this.onSelectCountry = callbacks.onSelectCountry || null;
    if ('onHoverCountry' in callbacks) this.onHoverCountry = callbacks.onHoverCountry || null;
    if ('onDisputedSelect' in callbacks) this.onDisputedSelect = callbacks.onDisputedSelect || null;
    if ('onSelectLandmark' in callbacks) this.onSelectLandmark = callbacks.onSelectLandmark || null;
    if ('onHoverLandmark' in callbacks) this.onHoverLandmark = callbacks.onHoverLandmark || null;
    if ('onReticleCountry' in callbacks) this.onReticleCountry = callbacks.onReticleCountry || null;
    if ('onCameraChange' in callbacks) this.onCameraChange = callbacks.onCameraChange || null;
  }

  pickAtScreen(clientX, clientY, opts = {}) {
    if (!this.camera || !this.containerEl) return null;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;

    const rect = this.containerEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const options = opts && typeof opts === 'object' ? opts : {};
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const ndcX = (localX / rect.width) * 2 - 1;
    const ndcY = -(localY / rect.height) * 2 + 1;
    if (ndcX < -1.02 || ndcX > 1.02 || ndcY < -1.02 || ndcY > 1.02) return null;

    // Ensure camera world/projection matrices reflect current state (including setViewOffset)
    this.camera.updateMatrixWorld();

    const isTouch = options.isTouch !== undefined ? Boolean(options.isTouch) : this._lastPointerType === 'touch';
    const prePolygonEnclaveRadiusPx = isTouch ? ENCLAVE_TIGHT_HIT_PX_TOUCH : MICROSTATE_HIT_PX_DESKTOP;

    // 1. FIRST: Active 3D Landmark Pins (when country detail is active & zoomed in)
    if (this._activeLandmarks.length > 0 && this._detailIso2 && this.camDist < 22.0) {
      const lm = this.pickLandmarkAtScreen(clientX, clientY, { isTouch });
      if (lm) return this._detailIso2;
    }

    // 2. SECOND: Enclave Callout Pearl Circles (VA, SM, MC, LI, AD) BEFORE host country polygons
    //    (tight 16px desktop / 20px touch cone guarantees Rome->IT, Nice->FR, Rimini->IT stay accurate)
    const enclaveIso = this._pickEnclaveCalloutAtLocalPx(localX, localY, prePolygonEnclaveRadiusPx);
    if (enclaveIso) {
      return enclaveIso;
    }

    // Analytical exact sphere ray intersection (zero faceted mesh error!)
    this.raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera);
    const hitPt = this._tempHitVec;
    if (!this.raycaster.ray.intersectSphere(this._mathPickSphere, hitPt)) {
      return null;
    }

    const { lat, lon } = vec3ToLatLon(hitPt);

    // 3a. Disputed / Non-Self-Governing territory guard (e.g., Western Sahara EH):
    //     Check strict disputed polygon BEFORE sovereign polygons so interior points
    //     (Laayoune, Smara, Aousserd, Eastern Strip) always stay neutral (never MA or MR).
    const strictDisputed = this._pickDisputedAtLatLon(lat, lon);
    if (strictDisputed) {
      if (opts?.notifyDisputed) {
        this.onDisputedSelect?.({ ...strictDisputed, lat, lon });
      }
      return null;
    }

    // 3b. Exact spherical country polygons (smallest-area wins)
    // Plus exact St. Peter's Square proximity check (0.022° ≈ 2.4 km around 41.903°N, 12.453°E —
    // safely west of Rome Piazza Venezia 0.024° & Colosseum 0.030°!) so clicking Vatican's real
    // geographic coordinates at close zoom selects VA while Rome ALWAYS selects IT.
    if (
      this.countryByIso.has('VA') &&
      angularDistanceDeg(lat, lon, 41.903, 12.453) <= 0.022
    ) {
      return 'VA';
    }

    // Exact Spanish North African coastal enclaves (Ceuta & Melilla):
    // tight radii (0.075° ≈ 8.3 km for Ceuta, 0.065° ≈ 7.2 km for Melilla) guarantee
    // Ceuta & Melilla pick 'ES' on hover & click while Moroccan cities Tangier (0.44°),
    // Tetouan (0.32°), and Nador (0.124°) remain strictly 'MA'.
    if (
      this.countryByIso.has('ES') &&
      (angularDistanceDeg(lat, lon, 35.889, -5.321) <= 0.075 ||
        angularDistanceDeg(lat, lon, 35.292, -2.938) <= 0.065)
    ) {
      return 'ES';
    }

    const matchedIso = this._pickPolygonAtLatLon(lat, lon);
    if (matchedIso) {
      return matchedIso;
    }

    // 3c. Disputed territory coastal buffer (0.16°): invoked ONLY AFTER confirming NO sovereign
    //     country polygon hit, so Morocco (Tan-Tan) and Mauritania (Nouadhibou) are never stolen,
    //     while coastal peninsulas like Dakhla (23.70, -15.94) and Cape Bojador (26.13, -14.48)
    //     cleanly register as Western Sahara instead of falling through to coastline snap.
    const coastalDisputed = this._pickDisputedNearCoastal(lat, lon, 0.16);
    if (coastalDisputed) {
      if (opts?.notifyDisputed) {
        this.onDisputedSelect?.({ ...coastalDisputed, lat, lon });
      }
      return null;
    }

    // 4. FOURTH: Ocean/island microstate pins (SG, MV, MT, TV, NR, PW, etc.)
    //    Desktop: 16px unchanged. Touch (only after confirming ocean hit): 26px across
    //    ocean/island pearls & sea-side enclave pearls so fingertip taps near tiny islands succeed cleanly.
    const oceanMicroIso = isTouch
      ? this._pickTouchOceanMicrostateAtLocalPx(localX, localY, MICROSTATE_HIT_PX_TOUCH)
      : this._pickMicrostatePinAtLocalPx(localX, localY, MICROSTATE_HIT_PX_DESKTOP);
    if (oceanMicroIso) {
      return oceanMicroIso;
    }

    // 5. Coastal capital snap within 0.45° (guarantees Bandar Seri Begawan -> BN & coastal capitals!)
    let bestCapIso = null;
    let bestCapDist = 0.45;
    let bestCapArea = Infinity;
    for (const c of this.countries) {
      const d = angularDistanceDeg(lat, lon, c.capitalLat, c.capitalLon);
      if (d < bestCapDist - 0.02 || (Math.abs(d - bestCapDist) <= 0.02 && c.area < bestCapArea)) {
        if (d <= 0.45) {
          bestCapDist = d;
          bestCapArea = c.area;
          bestCapIso = c.iso2;
        }
      }
    }
    if (bestCapIso) {
      return bestCapIso;
    }

    // 6. Coastline / Archipelago boundary snap fallback (within 1.6°) using true edge distance + smaller-area tie-breaker
    return this._snapNearestCoastline(lat, lon, 1.6);
  }

  _pickPolygonAtLatLon(lat, lon) {
    let matchedIso = null;
    let matchedArea = Infinity;

    for (const geoRec of this.geoList) {
      for (const poly of geoRec.polygons) {
        if (pointInPolygonSpherical(lat, lon, poly)) {
          // Smallest area wins if territories overlap or enclaves lack explicit holes
          if (geoRec.area < matchedArea) {
            matchedArea = geoRec.area;
            matchedIso = geoRec.iso2;
          }
          break;
        }
      }
    }
    return matchedIso;
  }

  _snapNearestCoastline(lat, lon, snapDeg = 1.6) {
    let bestSnapIso = null;
    let bestSnapDist = snapDeg;
    let bestSnapArea = Infinity;

    for (const geoRec of this.geoList) {
      let inExpandedBBox = false;
      for (const poly of geoRec.polygons) {
        if (lat < poly.minLat - snapDeg || lat > poly.maxLat + snapDeg) continue;
        if (!poly.isPolarCap && poly.lonSpan < 340) {
          const dLon = Math.abs(wrapDeltaLon(lon, poly.centerLon));
          if (dLon > poly.lonSpan * 0.5 + snapDeg + 1.0) continue;
        }
        inExpandedBBox = true;

        const pts = poly.rings[0].pts;
        const n = pts.length;
        const step = n > 240 ? 2 : 1;
        for (let i = 0; i < n; i += step) {
          const p1 = pts[i];
          const p2 = pts[(i + step) % n];
          const d = pointToSegmentDistDeg(lat, lon, p1[1], p1[0], p2[1], p2[0]);
          if (
            d < bestSnapDist - 0.025 ||
            (Math.abs(d - bestSnapDist) <= 0.025 && geoRec.area < bestSnapArea)
          ) {
            if (d <= snapDeg) {
              bestSnapDist = d;
              bestSnapArea = geoRec.area;
              bestSnapIso = geoRec.iso2;
            }
          }
        }
      }

      if (inExpandedBBox) {
        const c = this.countryByIso.get(geoRec.iso2);
        if (c) {
          const cd = Math.min(
            angularDistanceDeg(lat, lon, c.lat, c.lon),
            angularDistanceDeg(lat, lon, c.capitalLat, c.capitalLon)
          );
          if (
            cd < bestSnapDist - 0.025 ||
            (Math.abs(cd - bestSnapDist) <= 0.025 && geoRec.area < bestSnapArea)
          ) {
            if (cd <= snapDeg) {
              bestSnapDist = cd;
              bestSnapArea = geoRec.area;
              bestSnapIso = geoRec.iso2;
            }
          }
        }
      }
    }

    return bestSnapIso;
  }

  _pickDisputedAtLatLon(lat, lon) {
    if (!this.disputedList.length) return null;
    for (const disp of this.disputedList) {
      for (const poly of disp.polygons) {
        if (pointInPolygonSpherical(lat, lon, poly)) {
          return disp;
        }
      }
    }
    return null;
  }

  _pickDisputedNearCoastal(lat, lon, maxDistDeg = 0.16) {
    if (!this.disputedList.length) return null;
    let bestDisp = null;
    let bestDist = maxDistDeg;

    for (const disp of this.disputedList) {
      for (const poly of disp.polygons) {
        if (lat < poly.minLat - maxDistDeg || lat > poly.maxLat + maxDistDeg) continue;
        if (!poly.isPolarCap && poly.lonSpan < 340) {
          const dLon = Math.abs(wrapDeltaLon(lon, poly.centerLon));
          if (dLon > poly.lonSpan * 0.5 + maxDistDeg + 0.5) continue;
        }
        const pts = poly.rings[0].pts;
        const n = pts.length;
        for (let i = 0; i < n; i++) {
          const p1 = pts[i];
          const p2 = pts[(i + 1) % n];
          const d = pointToSegmentDistDeg(lat, lon, p1[1], p1[0], p2[1], p2[0]);
          if (d <= bestDist) {
            bestDist = d;
            bestDisp = disp;
          }
        }
      }
    }
    return bestDisp;
  }

  pickDisputedAtScreen(clientX, clientY) {
    if (!this.disputedList.length || !this.camera || !this.containerEl) return null;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;
    const rect = this.containerEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    if (ndcX < -1.02 || ndcX > 1.02 || ndcY < -1.02 || ndcY > 1.02) return null;

    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera);
    const hitPt = this._tempHitVec;
    if (!this.raycaster.ray.intersectSphere(this._mathPickSphere, hitPt)) {
      return null;
    }
    const { lat, lon } = vec3ToLatLon(hitPt);
    const strict = this._pickDisputedAtLatLon(lat, lon);
    if (strict) {
      return { ...strict, lat, lon };
    }
    // Only invoke coastal disputed fallback AFTER confirming NO sovereign country polygon hit
    if (!this._pickPolygonAtLatLon(lat, lon)) {
      const near = this._pickDisputedNearCoastal(lat, lon, 0.16);
      if (near) {
        return { ...near, lat, lon };
      }
    }
    return null;
  }

  _pickCountryAtLatLon(lat, lon) {
    if (this._pickDisputedAtLatLon(lat, lon)) return null;
    if (
      this.countryByIso.has('VA') &&
      angularDistanceDeg(lat, lon, 41.903, 12.453) <= 0.022
    ) {
      return 'VA';
    }
    if (
      this.countryByIso.has('ES') &&
      (angularDistanceDeg(lat, lon, 35.889, -5.321) <= 0.075 ||
        angularDistanceDeg(lat, lon, 35.292, -2.938) <= 0.065)
    ) {
      return 'ES';
    }
    const polyHit = this._pickPolygonAtLatLon(lat, lon);
    if (polyHit) return polyHit;
    if (this._pickDisputedNearCoastal(lat, lon, 0.16)) return null;
    return this._snapNearestCoastline(lat, lon, 1.6);
  }

  /**
   * Fast boolean check: true if (lat, lon) lies in open ocean outside all Natural Earth polygons.
   */
  isOceanAtLatLon(lat, lon) {
    return this._pickPolygonAtLatLon(lat, lon) === null && this._pickDisputedAtLatLon(lat, lon) === null;
  }

  /**
   * Public spherical country picker at (lat, lon) (strict polygons + enclaves + coastal snap).
   * @param {number} lat
   * @param {number} lon
   * @returns {string|null} ISO-2 code or null
   */
  pickCountryAtLatLon(lat, lon) {
    const nLat = Number(lat);
    const nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return null;
    return this._pickCountryAtLatLon(nLat, wrapLon(nLon));
  }

  /**
   * Public strict polygon-only picker at (lat, lon) (no coastal snap).
   * @param {number} lat
   * @param {number} lon
   * @returns {string|null} ISO-2 code or null
   */
  pickPolygonAtLatLon(lat, lon) {
    const nLat = Number(lat);
    const nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return null;
    return this._pickPolygonAtLatLon(nLat, wrapLon(nLon));
  }

  /**
   * Zero-allocation analytical ray-sphere intersection at NDC (ndcX, ndcY) against the exact
   * origin-centered Earth sphere of radius GLOBE_RADIUS (2 dot products + 1 sqrt, no Raycaster).
   * Writes hit coordinates into `this._pickLat` and `this._pickLon` and returns true on hit.
   */
  _intersectGlobeAtNdc(ndcX, ndcY) {
    const cam = this.camera;
    if (!cam) return false;
    cam.updateMatrixWorld();

    const te = cam.matrixWorld.elements;
    const ox = te[12];
    const oy = te[13];
    const oz = te[14];

    const dir = this._pickRayDir
      .set(ndcX, ndcY, 0.5)
      .applyMatrix4(cam.projectionMatrixInverse)
      .applyMatrix4(cam.matrixWorld);
    let dx = dir.x - ox;
    let dy = dir.y - oy;
    let dz = dir.z - oz;
    const dLenSq = dx * dx + dy * dy + dz * dz;
    if (dLenSq < 1e-12) return false;
    const invDLen = 1 / Math.sqrt(dLenSq);
    dx *= invDLen;
    dy *= invDLen;
    dz *= invDLen;

    const b = ox * dx + oy * dy + oz * dz;
    const c = ox * ox + oy * oy + oz * oz - GLOBE_RADIUS * GLOBE_RADIUS;
    if (b > 0 && c > 0) return false;
    const disc = b * b - c;
    if (disc < 0) return false;
    const sqrtDisc = Math.sqrt(disc);
    let t = -b - sqrtDisc;
    if (t < 0) t = -b + sqrtDisc;
    if (t < 0) return false;

    const hx = ox + t * dx;
    const hy = oy + t * dy;
    const hz = oz + t * dz;
    const invR = 1 / GLOBE_RADIUS;
    this._pickLat = Math.asin(clamp(hy * invR, -1, 1)) * RAD2DEG;
    this._pickLon = wrapLon(Math.atan2(-hz, hx) * RAD2DEG);
    return true;
  }

  /**
   * Fast zero-allocation analytical ray-sphere country picker at container-relative CSS pixels (cssX, cssY).
   * Matches `pickCountryAtLatLon(lat, lon)` (strict polygons + enclaves + coastal snap) and automatically
   * honors active `camera.setViewOffset`.
   * @param {number} cssX
   * @param {number} cssY
   * @returns {string|null} ISO-2 code or null
   */
  pickCountryAtScreen(cssX, cssY) {
    if (!this.camera || this._width <= 0 || this._height <= 0) return null;
    if (!Number.isFinite(cssX) || !Number.isFinite(cssY)) return null;
    const ndcX = (cssX / this._width) * 2 - 1;
    const ndcY = -(cssY / this._height) * 2 + 1;
    if (ndcX < -1.15 || ndcX > 1.15 || ndcY < -1.15 || ndcY > 1.15) return null;
    if (!this._intersectGlobeAtNdc(ndcX, ndcY)) return null;
    return this._pickCountryAtLatLon(this._pickLat, this._pickLon);
  }

  /**
   * Fast zero-allocation strict polygon-only picker at container-relative CSS pixels (cssX, cssY).
   * Returns sovereign ISO-2 strictly on land polygons (plus VA/ES micro-enclaves) and `null` over open water.
   * @param {number} cssX
   * @param {number} cssY
   * @returns {string|null} ISO-2 code or null
   */
  pickPolygonAtScreen(cssX, cssY) {
    if (!this.camera || this._width <= 0 || this._height <= 0) return null;
    if (!Number.isFinite(cssX) || !Number.isFinite(cssY)) return null;
    const ndcX = (cssX / this._width) * 2 - 1;
    const ndcY = -(cssY / this._height) * 2 + 1;
    if (ndcX < -1.15 || ndcX > 1.15 || ndcY < -1.15 || ndcY > 1.15) return null;
    if (!this._intersectGlobeAtNdc(ndcX, ndcY)) return null;
    const lat = this._pickLat;
    const lon = this._pickLon;
    if (this._pickDisputedAtLatLon(lat, lon)) return null;
    if (
      this.countryByIso.has('VA') &&
      angularDistanceDeg(lat, lon, 41.903, 12.453) <= 0.022
    ) {
      return 'VA';
    }
    if (
      this.countryByIso.has('ES') &&
      (angularDistanceDeg(lat, lon, 35.889, -5.321) <= 0.075 ||
        angularDistanceDeg(lat, lon, 35.292, -2.938) <= 0.065)
    ) {
      return 'ES';
    }
    return this._pickPolygonAtLatLon(lat, lon);
  }

  /**
   * Public disputed / non-self-governing territory polygon picker at (lat, lon).
   * @param {number} lat
   * @param {number} lon
   * @returns {object|null}
   */
  pickDisputedAtLatLon(lat, lon) {
    const nLat = Number(lat);
    const nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return null;
    return this._pickDisputedAtLatLon(nLat, wrapLon(nLon));
  }

  /**
   * Public viewport raycast against the analytical Earth sphere (relaxed grazing angle
   * for curved-horizon follow-camera click-to-steer).
   * @param {number} clientX
   * @param {number} clientY
   * @param {number} [minDot=0.02]
   * @returns {{ lat: number, lon: number }|null}
   */
  raycastLatLon(clientX, clientY, minDot = 0.02) {
    return this._raycastSphereLatLon(clientX, clientY, minDot);
  }

  /**
   * Clear any stale hover highlight & tooltip (invoked automatically whenever the camera moves).
   */
  clearHover() {
    const hadCountry = this.hoveredIso2 !== null;
    const hadLandmark = this.hoveredLandmark !== null;
    const hadDisputed = this.hoveredDisputed !== null;

    if (hadCountry) {
      this.hoveredIso2 = null;
      this._updateHoverVisual(null);
    }
    if (hadLandmark) {
      this.hoveredLandmark = null;
      this.onHoverLandmark?.(null, null, null);
    }
    if (hadDisputed) {
      this.hoveredDisputed = null;
    }
    if (hadCountry || hadLandmark || hadDisputed || this._hoverActive) {
      this._hoverActive = false;
      if (this.renderer?.domElement) {
        this.renderer.domElement.style.cursor = '';
      }
      this.onHoverCountry?.(null, null, null);
    }
  }

  hoverAtScreen(clientX, clientY) {
    if (clientX == null || clientY == null) {
      this.clearHover();
      return null;
    }

    // Check active 3D landmark pin hover first
    const lm = this.pickLandmarkAtScreen(clientX, clientY);
    if (lm !== this.hoveredLandmark) {
      this.hoveredLandmark = lm;
      this.onHoverLandmark?.(lm, lm ? clientX : null, lm ? clientY : null);
    } else if (lm) {
      this.onHoverLandmark?.(lm, clientX, clientY);
    }

    const iso2 = lm && this._detailIso2 ? this._detailIso2 : this.pickAtScreen(clientX, clientY);
    if (iso2 !== this.hoveredIso2) {
      this.hoveredIso2 = iso2;
      this._updateHoverVisual(iso2);
    }

    const country = iso2 ? this.countryByIso.get(iso2) || null : null;
    if (!country && !lm) {
      const disp = this.pickDisputedAtScreen(clientX, clientY);
      this.hoveredDisputed = disp;
      if (disp) {
        this._hoverActive = true;
        if (this.renderer?.domElement) {
          this.renderer.domElement.style.cursor = 'pointer';
        }
        this.onHoverCountry?.(
          {
            iso2: null,
            isDisputed: true,
            name: disp.name || 'Western Sahara',
            status: disp.status || 'Disputed Territory · UN Non-Self-Governing'
          },
          clientX,
          clientY
        );
        return null;
      }
    } else {
      this.hoveredDisputed = null;
    }

    this._hoverActive = Boolean(country || lm);
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = lm || country ? 'pointer' : '';
    }
    this.onHoverCountry?.(country, clientX, clientY);
    return country;
  }

  selectCountry(iso2, { fly = true, prevIso2 = null } = {}) {
    const code = iso2 ? String(iso2).toUpperCase() : null;
    if (!code || !this.countryByIso.has(code)) {
      this.clearSelection();
      return;
    }

    this.clearHover();

    const previous =
      prevIso2 === null
        ? null
        : prevIso2
          ? String(prevIso2).toUpperCase()
          : this.selectedIso2;
    // Clear stale Admin-1 / Landmark pins if switching to a different country
    if (this._detailIso2 && this._detailIso2 !== code) {
      this.clearCountryDetail();
    }

    this.selectedIso2 = code;
    this._updateSelectVisual(code);

    if (previous && previous !== code) {
      this._spawnTravelArc(previous, code);
    } else if (!previous) {
      this._clearGroup(this._travelArcGroup);
      this._travelArcState = null;
      this._travelArcMeta = null;
    }

    if (fly) {
      const country = this.countryByIso.get(code);
      const targetDist = this._computeSmartFramingDist(code, country);
      this.flyToLatLon(country.lat, country.lon, targetDist, { durationMs: 1150 });
    }
  }

  clearSelection() {
    this.selectedIso2 = null;
    this._updateSelectVisual(null);
    this.clearCountryDetail();
    this._clearGroup(this._travelArcGroup);
    this._travelArcState = null;
    this._travelArcMeta = null;
  }

  _computeSmartFramingDist(iso2, country) {
    const geoRec = this.geoByIso.get(iso2);
    const aspect = this._width / Math.max(this._height, 1);
    const portraitBoost = aspect < 1 ? 1 / Math.max(aspect, 0.78) : 1;

    if (country?.isMicrostate || (country?.area && country.area < 4500)) {
      return 11.65;
    }

    let effSpan = null;
    if (geoRec?.mainSpanDeg != null && Number.isFinite(geoRec.mainSpanDeg)) {
      effSpan = geoRec.mainSpanDeg;
    } else if (geoRec?.primaryPoly) {
      const p = geoRec.primaryPoly;
      const cosLat = Math.max(0.28, Math.cos(p.centerLat * DEG2RAD));
      effSpan = Math.max(p.latSpan, Math.min(72, p.lonSpan * cosLat));
    }

    if (effSpan !== null) {
      // Crisp 8K-tuned country framing: microstates 11.65, small EU (CH/MK/SK/CZ/AT) ~12.2–13.3,
      // FR/IT/JP ~14.5, large continents capped cleanly at 19.2 (21.2 portrait)
      const base = clamp(11.55 + effSpan * 0.34, 11.65, 19.2);
      if (aspect < 1) {
        return clamp(11.55 + (base - 11.55) * portraitBoost, 11.65, 21.2);
      }
      return base;
    }

    const area = country?.area || 100000;
    return clamp(11.55 + Math.log10(Math.max(100, area)) * 1.15, 11.65, 19.2);
  }

  // ---------------------------------------------------------------------------
  // Camera Movement, Cinematic Parabolic Fly-To & Projection
  // ---------------------------------------------------------------------------

  getDefaultDistance() {
    const aspect = this._width / Math.max(this._height, 1);
    if (aspect < 1) {
      // Fit the entire Earth + atmospheric rim gracefully inside portrait viewports (e.g., iPad 768x1024)
      const halfFovRad = ((this.camera?.fov || 42) * 0.5) * DEG2RAD;
      const tanH = Math.tan(halfFovRad) * Math.max(aspect, 0.55);
      const fitSin = Math.sin(Math.atan(tanH * 0.93));
      const fitDist = GLOBE_RADIUS / Math.max(fitSin, 0.22);
      return clamp(
        Math.max(fitDist, DEFAULT_CAM_DIST / Math.max(aspect, 0.72)),
        DEFAULT_CAM_DIST,
        MAX_CAM_DIST
      );
    }
    return DEFAULT_CAM_DIST;
  }

  flyToLatLon(lat, lon, targetDist = 19, { durationMs = 1150 } = {}) {
    this.clearHover();
    const safeLat = clamp(Number(lat) || 0, -82, 82);
    const safeLon = wrapLon(Number(lon) || 0);
    const safeDist = clamp(Number(targetDist) || this.camDist, MIN_CAM_DIST, MAX_CAM_DIST);

    const startVec = latLonToVec3(this.camLat, this.camLon, 1).normalize();
    const endVec = latLonToVec3(safeLat, safeLon, 1).normalize();
    const dot = clamp(startVec.dot(endVec), -1, 1);
    const omega = Math.acos(dot);

    // Fallback rotation axis if flying nearly antipodally
    let fallbackAxis = null;
    if (omega > Math.PI - 0.01) {
      fallbackAxis = new THREE.Vector3(0, 1, 0).cross(startVec);
      if (fallbackAxis.lengthSq() < 1e-4) fallbackAxis.set(1, 0, 0).cross(startVec);
      fallbackAxis.normalize();
    }

    this.velLat = 0;
    this.velLon = 0;
    this._dragSamples.length = 0;
    this._flyAnim = {
      startVec,
      endVec,
      omega,
      fallbackAxis,
      startDist: this.camDist,
      targetDist: safeDist,
      targetLat: safeLat,
      targetLon: safeLon,
      startMs: performance.now(),
      durationMs: Math.max(180, durationMs)
    };
  }

  flyToCountry(iso2, opts = {}) {
    const code = String(iso2 || '').toUpperCase();
    const country = this.countryByIso.get(code);
    if (!country) return;
    const dist = opts.distance ?? opts.targetDist ?? this._computeSmartFramingDist(code, country);
    this.flyToLatLon(country.lat, country.lon, dist, { durationMs: opts.durationMs ?? 1150 });
  }

  flyTo(lat, lon, opts = {}) {
    const dist = typeof opts === 'number' ? opts : (opts.distance ?? opts.targetDist ?? 19);
    const durationMs = typeof opts === 'object' ? (opts.durationMs ?? 1150) : 1150;
    this.flyToLatLon(lat, lon, dist, { durationMs });
  }

  focusLatLonImmediate(lat, lon, targetDist = 22) {
    this.clearHover();
    this._flyAnim = null;
    this.velLat = 0;
    this.velLon = 0;
    this._dragSamples.length = 0;
    this.camLat = clamp(Number(lat) || 0, -82, 82);
    this.camLon = wrapLon(Number(lon) || 0);
    this.camDist = clamp(Number(targetDist) || 22, MIN_CAM_DIST, MAX_CAM_DIST);

    // Snap viewport offset & oblique aerial tilt immediately so immediate projection/picking/screenshots are exact
    this._viewOffsetX = this._targetViewOffsetX;
    this._viewOffsetY = this._targetViewOffsetY;
    if (!this._customCameraPose) {
      this._tiltCurrentRad = this._computeTargetTiltRad();
    }
    this._applyViewOffset();
    this._applyCameraTransform();

    if (this._earthUniforms) {
      const closeT = clamp((18.5 - this.camDist) / (18.5 - 12.8), 0, 1);
      this._earthUniforms.uCloseDetail.value = closeT * closeT * (3 - 2 * closeT);
    }

    this._currentLandmarkPinScale = this._computeLandmarkPinScale();
    this._updateAmbientLandmarks();

    if (this.renderer && this.scene && this.camera) {
      this._updateSunUniforms(1);
      this.renderer.render(this.scene, this.camera);
      this._notifyFrameListeners();
    }
  }

  /**
   * Project geographic (lat, lon) on the Earth surface (or elevated radius) to container-relative CSS pixel coords.
   * Respects active camera.setViewOffset automatically via camera.projectionMatrix.
   */
  projectLatLon(lat, lon, radius = GLOBE_RADIUS) {
    if (!this.camera) return { x: 0, y: 0, visible: false };
    const worldPt = latLonToVec3(lat, lon, radius);
    const normal = this._tempVec.copy(worldPt).normalize();
    const toCam = this._tempCamDir.copy(this.camera.position).sub(worldPt).normalize();
    const minDot = this._customCameraPose ? 0.01 : 0.05;
    const visible = normal.dot(toCam) > minDot;

    const projected = worldPt.project(this.camera);
    const x = (projected.x * 0.5 + 0.5) * this._width;
    const y = (-projected.y * 0.5 + 0.5) * this._height;
    return { x, y, visible: visible && projected.z >= -1.0 && projected.z <= 1.0 };
  }

  /**
   * Register a synchronized per-frame callback executed right before applying camera transforms
   * and rendering (e.g., World Voyage Odyssey craft physics, trails, and follow-camera updates).
   * @param {((dt: number, elapsedSec: number, nowMs: number) => void)|null} fn
   */
  setExternalFrameHook(fn) {
    this._externalFrameHook = typeof fn === 'function' ? fn : null;
  }

  // A full-screen landmark temporarily owns the existing context and frame
  // loop. The voyage camera, simulation and controls resume at the same pose.
  setLandmarkPresentation(draw, pixelRatio = 1.5) {
    this._landmarkPresentation = draw;
    this._landmarkPixelRatio = pixelRatio;
    this.resize();
    if (!draw) this.requestBackgroundRefresh();
  }

  /**
   * Override the orbital camera with an exact 3D pose (position, target, up) using zero per-frame allocations.
   * Keeps camLat, camLon, camDist synchronized so LabelEngine LOD, uCloseDetail, clouds, and sun respond smoothly.
   * @param {{ x: number, y: number, z: number }} positionVec3
   * @param {{ x: number, y: number, z: number }} [targetVec3]
   * @param {{ x: number, y: number, z: number }} [upVec3]
   * @param {{ lat?: number, lon?: number, dist?: number, distance?: number }} [meta]
   */
  setCustomCameraPose(positionVec3, targetVec3, upVec3, meta = {}) {
    if (!positionVec3) return;

    const wasCustom = Boolean(this._customCameraPose);
    this._customCamPos.set(
      Number(positionVec3.x) || 0,
      Number(positionVec3.y) || 0,
      Number(positionVec3.z) || 0
    );
    if (targetVec3) {
      this._customCamTarget.set(
        Number(targetVec3.x) || 0,
        Number(targetVec3.y) || 0,
        Number(targetVec3.z) || 0
      );
    } else {
      this._customCamTarget.set(0, 0, 0);
    }
    if (upVec3) {
      this._customCamUp.set(
        Number(upVec3.x) || 0,
        Number(upVec3.y) || 0,
        Number(upVec3.z) || 0
      );
      if (this._customCamUp.lengthSq() > 1e-8) {
        this._customCamUp.normalize();
      } else {
        this._customCamUp.copy(UP_VEC);
      }
    } else {
      this._customCamUp.copy(UP_VEC);
    }

    this._customCameraPose = this._customCameraPoseObj;
    this._customAllowAmbient = Boolean(meta?.allowAmbientLandmarks);
    if (meta?.tiltRad != null && Number.isFinite(Number(meta.tiltRad))) {
      this._tiltCurrentRad = Number(meta.tiltRad);
    } else if (!this._customAllowAmbient) {
      this._tiltCurrentRad = 0;
    }
    if (!wasCustom) {
      this._flyAnim = null;
      this.velLat = 0;
      this.velLon = 0;
      this._flingCommitted = false;
    }

    const hasMetaLat = meta?.lat != null && Number.isFinite(Number(meta.lat));
    const hasMetaLon = meta?.lon != null && Number.isFinite(Number(meta.lon));
    let computedLL = null;
    if (!hasMetaLat || !hasMetaLon) {
      computedLL = vec3ToLatLon(this._customCamPos);
    }
    this.camLat = clamp(hasMetaLat ? Number(meta.lat) : computedLL.lat, -89.5, 89.5);
    this.camLon = wrapLon(hasMetaLon ? Number(meta.lon) : computedLL.lon);

    const rawDist = meta?.dist ?? meta?.distance;
    const hasMetaDist = rawDist != null && Number.isFinite(Number(rawDist)) && Number(rawDist) > 0;
    this.camDist = hasMetaDist
      ? Number(rawDist)
      : Math.max(GLOBE_RADIUS + 0.05, this._customCamPos.length());

    if (this.camera && this.camera.near !== 0.08) {
      this.camera.near = 0.08;
      this.camera.updateProjectionMatrix();
    }

    this._applyCameraTransform();
  }

  /**
   * Release any custom camera pose override and restore normal Atlas orbital camera & near plane.
   */
  clearCustomCameraPose() {
    const hadCustom = Boolean(this._customCameraPose);
    this._customAllowAmbient = false;
    this._customCameraPose = null;
    if (this.camera && this.camera.near !== 0.25) {
      this.camera.near = 0.25;
      this.camera.updateProjectionMatrix();
    }
    if (hadCustom) {
      this.camLat = clamp(this.camLat, -82, 82);
      this.camLon = wrapLon(this.camLon);
      this.camDist = clamp(this.camDist, MIN_CAM_DIST, MAX_CAM_DIST);
      this.velLat = 0;
      this.velLon = 0;
      this._flingCommitted = false;
      this._tiltCurrentRad = this._computeTargetTiltRad();
      this._applyCameraTransform();
    }
  }

  /**
   * Toggle gentle high-altitude Voyage cloud visibility at close follow-camera distances
   * (still fading smoothly to 0 in Fog-of-War). Default false preserves exact Atlas cloud fade.
   * @param {boolean} enabled
   */
  setVoyageCloudStyle(enabled) {
    this._voyageCloudStyle = Boolean(enabled);
  }

  /**
   * Return core Three.js scene/camera/renderer and catalog references for extensions.
   */
  getWorldRefs() {
    return {
      scene: this.scene,
      camera: this.camera,
      renderer: this.renderer,
      earthMesh: this._earthMesh,
      cloudOpacity: this._cloudUniforms?.uOpacity,
      regionalImagery: this.regionalImagery,
      // Only the curated night view follows the camera. The real-time
      // terminator must stay fixed to the same geographic coordinates.
      nightLighting: () => this.sunMode === 'night' ? [
        this._earthUniforms, this._cloudUniforms, this._atmoUniforms, this._auroraUniforms
      ].filter(Boolean) : [],
      mapSymbols: [this._ambientLandmarksGroup, this._countryDetailGroup].filter(Boolean),
      mapOutlines: [this._bordersMesh, this._bordersCasingMesh,
        this._disputedBordersMesh, this._disputedBordersCasingMesh].filter(Boolean),
      countryBoundaries: this._bordersMesh?.geometry,
      countryByIso: this.countryByIso,
      geoByIso: this.geoByIso,
      containerEl: this.containerEl
    };
  }

  /**
   * Return the current normalized world-space sun direction vector (cloned, or copied into outVec).
   * @param {THREE.Vector3} [outVec]
   * @returns {THREE.Vector3}
   */
  getSunDirection(outVec = null) {
    if (outVec && typeof outVec.copy === 'function') {
      return outVec.copy(this._sunDirCurrent);
    }
    return this._sunDirCurrent.clone();
  }

  /**
   * Return the current smoothed daylight boost factor [0..1].
   * @returns {number}
   */
  getDaylightBoost() {
    return this._daylightBoostCurrent;
  }

  setViewportOffset(dxPx, dyPx) {
    this._targetViewOffsetX = Number.isFinite(dxPx) ? dxPx : 0;
    this._targetViewOffsetY = Number.isFinite(dyPx) ? dyPx : 0;
  }

  _applyViewOffset() {
    if (!this.camera) return;
    if (Math.abs(this._viewOffsetX) < 0.2 && Math.abs(this._viewOffsetY) < 0.2) {
      this.camera.clearViewOffset();
    } else {
      this.camera.setViewOffset(
        this._width,
        this._height,
        this._viewOffsetX,
        this._viewOffsetY,
        this._width,
        this._height
      );
    }
  }

  _computeTargetTiltRad() {
    if (this._customCameraPose) return 0;
    const polarFade = clamp((84 - Math.abs(this.camLat)) / 12, 0, 1);
    const hasSelectedLm = Boolean(this.selectedLandmark);
    const hasDetailCountry = Boolean(this._detailIso2 || this.selectedIso2);
    if (hasSelectedLm || hasDetailCountry) {
      if (this.camDist >= 24.0) return 0;
      const zoomT = smoothstep(21.5, 13.0, this.camDist);
      const maxTiltDeg = hasSelectedLm ? 37.0 : 26.5;
      const rawTiltDeg = 16.0 + (maxTiltDeg - 16.0) * zoomT;
      const farFade = 1 - smoothstep(21.5, 24.0, this.camDist);
      return rawTiltDeg * farFade * polarFade * DEG2RAD;
    }
    if (this.camDist >= 21.8) return 0;
    const zoomT = smoothstep(21.8, 13.0, this.camDist);
    return zoomT * 18.0 * polarFade * DEG2RAD;
  }

  _applyCameraTransform() {
    if (!this.camera) return;
    if (this._customCameraPose) {
      this.camera.position.copy(this._customCameraPose.position);
      this.camera.up.copy(this._customCameraPose.up);
      this.camera.lookAt(this._customCameraPose.target);
      this.camera.updateMatrixWorld(true);
      return;
    }

    const dir = latLonToVec3Into(this.camLat, this.camLon, 1, this._camDir).normalize();
    const tilt = this._tiltCurrentRad;

    if (tilt <= 1e-4) {
      this._camPosVec.copy(dir).multiplyScalar(this.camDist);
      this.camera.position.copy(this._camPosVec);
      this.camera.up.copy(UP_VEC);
      this.camera.lookAt(0, 0, 0);
      this.camera.updateMatrixWorld(true);
      return;
    }

    // Local tangent basis at focused surface point (zero gimbal flip in both hemispheres)
    const east = this._camEast.crossVectors(UP_VEC, dir);
    if (east.lengthSq() < 1e-8) {
      east.set(1, 0, 0);
    } else {
      east.normalize();
    }
    const north = this._camNorth.crossVectors(dir, east).normalize();

    // C∞ continuous oblique 3/4 aerial pitch: shifts southward along -north while keeping
    // altitude distance `alt` from surfacePt and framing North strictly up on screen.
    const surfacePt = this._camSurfacePt.copy(dir).multiplyScalar(GLOBE_RADIUS);
    const alt = Math.max(1.2, this.camDist - GLOBE_RADIUS);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    this._camPosVec
      .copy(surfacePt)
      .addScaledVector(dir, alt * cosT)
      .addScaledVector(north, -alt * sinT);

    this.camera.position.copy(this._camPosVec);
    this.camera.up.copy(north);
    this.camera.lookAt(surfacePt);
    this.camera.updateMatrixWorld(true);
  }

  _commitReleaseFlingVelocity(nowMs) {
    if (this._dragSamples.length === 0) {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
      return;
    }

    const lastSample = this._dragSamples[this._dragSamples.length - 1];
    const tailMs = Math.max(0, nowMs - lastSample.t);
    if (tailMs > DRAG_STALE_RELEASE_MS) {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
      return;
    }

    const cutoff = nowMs - DRAG_VELOCITY_WINDOW_MS;
    const recent = [];
    for (let i = 0; i < this._dragSamples.length; i++) {
      if (this._dragSamples[i].t >= cutoff) {
        recent.push(this._dragSamples[i]);
      }
    }

    if (recent.length === 0) {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
      return;
    }

    let totalDLon = 0;
    let totalDLat = 0;
    for (let i = 0; i < recent.length; i++) {
      totalDLon += recent[i].dLon;
      totalDLat += recent[i].dLat;
    }

    let dtSec = 0;
    if (recent.length >= 2) {
      const spanMs = recent[recent.length - 1].t - recent[0].t;
      const avgStepMs = spanMs / (recent.length - 1);
      const prevDelta =
        recent[0].prevT != null ? Math.max(0, recent[0].t - recent[0].prevT) : avgStepMs;
      const firstStepMs = clamp(prevDelta, 0, Math.max(avgStepMs, 18));
      dtSec = (spanMs + firstStepMs + tailMs) / 1000;
    } else {
      const firstStepMs =
        recent[0].prevT != null ? clamp(recent[0].t - recent[0].prevT, 0, 40) : 16;
      dtSec = (firstStepMs + tailMs) / 1000;
    }

    if (dtSec < 0.008) {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
      return;
    }

    let vLon = totalDLon / dtSec;
    let vLat = totalDLat / dtSec;

    const speed = Math.hypot(vLon, vLat);
    if (speed > MAX_FLING_VEL_DEG_PER_SEC) {
      const scale = MAX_FLING_VEL_DEG_PER_SEC / speed;
      vLon *= scale;
      vLat *= scale;
    }
    this.velLon = vLon;
    this.velLat = vLat;
    this._flingCommitted = Math.abs(vLon) > 0.02 || Math.abs(vLat) > 0.02;
  }

  /**
   * Advance framerate-independent inertial glide after drag release with silky exponential decay.
   * @param {number} dt Delta time in seconds
   * @returns {boolean} true if the camera moved
   */
  _stepInertia(dt) {
    if (
      !Number.isFinite(dt) ||
      dt <= 0 ||
      this._activePointerIds.size > 0 ||
      this._arcballActive ||
      this._flyAnim
    ) {
      return false;
    }
    if (Math.abs(this.velLon) <= 0.02 && Math.abs(this.velLat) <= 0.02) {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
      return false;
    }

    this.camLon = wrapLon(this.camLon + this.velLon * dt);
    this.camLat = clamp(this.camLat + this.velLat * dt, -82, 82);
    const decay = Math.pow(0.018, dt);
    this.velLon *= decay;
    this.velLat *= decay;
    if (Math.abs(this.velLon) < 0.02) this.velLon = 0;
    if (Math.abs(this.velLat) < 0.02) this.velLat = 0;
    if (this.velLon === 0 && this.velLat === 0) {
      this._flingCommitted = false;
    }
    return true;
  }

  /**
   * Raycast viewport (clientX, clientY) against the analytical sphere (R = GLOBE_RADIUS).
   * Returns { lat, lon } or null if the ray misses or grazes the extreme horizon limb.
   */
  _raycastSphereLatLon(clientX, clientY, minDot = 0.14) {
    if (!this.camera || !this.containerEl) return null;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;

    const rect = this.containerEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    if (ndcX < -1.05 || ndcX > 1.05 || ndcY < -1.05 || ndcY > 1.05) return null;

    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera);
    const hitPt = this._tempHitVec;
    if (!this.raycaster.ray.intersectSphere(this._mathPickSphere, hitPt)) {
      return null;
    }

    const normal = this._tempVec.copy(hitPt).normalize();
    const toCam = this._tempCamDir.copy(this.camera.position).sub(hitPt).normalize();
    if (normal.dot(toCam) < minDot) {
      return null;
    }

    return vec3ToLatLon(hitPt);
  }

  /**
   * Solve exact 1:1 sphere-hit arcball rotation so `grabLatLon` stays glued (< 0.05 px drift)
   * directly beneath `(clientX, clientY)` everywhere on the globe (center or off-center).
   */
  _solveArcballToClientPos(clientX, clientY, grabLatLon) {
    if (!grabLatLon) return { matched: false, dLat: 0, dLon: 0 };
    const startLat = this.camLat;
    const startLon = this.camLon;
    let matched = false;

    for (let iter = 0; iter < 3; iter++) {
      const cur = this._raycastSphereLatLon(clientX, clientY, 0.14);
      if (!cur) break;
      matched = true;
      const stepLat = clamp(grabLatLon.lat - cur.lat, -20, 20);
      const stepLon = clamp(wrapDeltaLon(grabLatLon.lon, cur.lon), -25, 25);
      this.camLat = clamp(this.camLat + stepLat, -82, 82);
      this.camLon = wrapLon(this.camLon + stepLon);
      this._applyCameraTransform();
      if (Math.abs(stepLat) < 1e-4 && Math.abs(stepLon) < 1e-4) break;
    }

    return {
      matched,
      dLat: this.camLat - startLat,
      dLon: wrapDeltaLon(this.camLon, startLon)
    };
  }

  _recordDragVelocitySample(dLon, dLat, now) {
    const prevT = this._lastSampleMs > 0 ? this._lastSampleMs : now;
    this._lastDragMs = now;
    this._lastSampleMs = now;
    if (
      this._dragSamples.length > 0 &&
      now - this._dragSamples[this._dragSamples.length - 1].t > DRAG_VELOCITY_WINDOW_MS
    ) {
      this._dragSamples.length = 0;
    }
    this._dragSamples.push({ t: now, prevT, dLon, dLat });

    const cutoff = now - DRAG_VELOCITY_WINDOW_MS;
    while (this._dragSamples.length > 1 && this._dragSamples[0].t < cutoff) {
      this._dragSamples.shift();
    }
  }

  /**
   * Begin a 1:1 sphere-hit arcball pointer drag at viewport coordinates `(clientX, clientY)`.
   */
  beginDrag(clientX, clientY) {
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;
    this._flyAnim = null;
    this.clearHover();
    this.velLat = 0;
    this.velLon = 0;
    this._flingCommitted = false;
    this._dragSamples.length = 0;
    this._didDragInGesture = false;
    this._arcballActive = true;
    this._usedArcballInGesture = true;
    this._lastSampleMs = performance.now();
    this._lastDragClientX = clientX;
    this._lastDragClientY = clientY;
    this._grabLatLon = this._raycastSphereLatLon(clientX, clientY, 0.14);
  }

  /**
   * Continue an active 1:1 sphere-hit arcball drag to viewport coordinates `(clientX, clientY)`.
   * Keeps the exact geographic grab point glued beneath the pointer even off-center.
   */
  dragTo(clientX, clientY) {
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;
    this._flyAnim = null;
    this.clearHover();

    if (!this._arcballActive) {
      this.beginDrag(clientX, clientY);
      return;
    }

    const dx = Number.isFinite(this._lastDragClientX) ? clientX - this._lastDragClientX : 0;
    const dy = Number.isFinite(this._lastDragClientY) ? clientY - this._lastDragClientY : 0;
    this._lastDragClientX = clientX;
    this._lastDragClientY = clientY;

    let dLon = 0;
    let dLat = 0;
    let solved = false;

    if (this._grabLatLon) {
      const res = this._solveArcballToClientPos(clientX, clientY, this._grabLatLon);
      if (res.matched) {
        dLon = res.dLon;
        dLat = res.dLat;
        solved = true;
      } else {
        // Pointer slid off the globe limb — clear grab and fall back smoothly to tangent delta
        this._grabLatLon = null;
      }
    }

    if (!solved) {
      const halfFovRad = ((this.camera?.fov || 42) * 0.5) * DEG2RAD;
      const worldHalfH = Math.max(0.5, (this.camDist - GLOBE_RADIUS) * Math.tan(halfFovRad));
      const pxPerRad = (Math.max(this._height, 1) * 0.5) * (GLOBE_RADIUS / worldHalfH);
      const degPerPx = RAD2DEG / Math.max(pxPerRad, 60);
      const cosLat = Math.max(0.45, Math.cos(this.camLat * DEG2RAD));
      dLon = (-dx * degPerPx) / cosLat;
      dLat = dy * degPerPx;
      this.camLon = wrapLon(this.camLon + dLon);
      this.camLat = clamp(this.camLat + dLat, -82, 82);
      this._applyCameraTransform();

      // Re-acquire sphere grab cleanly if pointer moves back onto Earth
      const regrab = this._raycastSphereLatLon(clientX, clientY, 0.16);
      if (regrab) this._grabLatLon = regrab;
    }

    const now = performance.now();
    this._recordDragVelocitySample(dLon, dLat, now);
    this._didDragInGesture = true;
    this._usedArcballInGesture = true;
    this.velLon = 0;
    this.velLat = 0;
  }

  /**
   * Finish an active sphere-hit arcball drag and commit capped inertial release fling velocity.
   */
  endDrag() {
    const shouldFling = this._arcballActive && this._didDragInGesture && !this._wasMultiTouch;
    this._arcballActive = false;
    this._grabLatLon = null;
    this._lastDragClientX = null;
    this._lastDragClientY = null;
    this._didDragInGesture = false;

    if (shouldFling) {
      this._commitReleaseFlingVelocity(performance.now());
    } else {
      this.velLon = 0;
      this.velLat = 0;
      this._flingCommitted = false;
    }
    this._dragSamples.length = 0;
  }

  applyDragDelta(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    this._flyAnim = null;
    this.clearHover();

    const now = performance.now();

    // If an active single-pointer drag is underway via TouchController's delta callback,
    // upgrade automatically to exact 1:1 sphere-hit arcball tracking using live pointer coords!
    if (
      this._activePointerIds.size === 1 &&
      !this._wasMultiTouch &&
      !this._arcballActive &&
      Number.isFinite(this._livePointerX) &&
      Number.isFinite(this._livePointerY)
    ) {
      if (this._passiveGrabLatLon) {
        const res = this._solveArcballToClientPos(
          this._livePointerX,
          this._livePointerY,
          this._passiveGrabLatLon
        );
        if (res.matched) {
          this._recordDragVelocitySample(res.dLon, res.dLat, now);
          this._didDragInGesture = true;
          this.velLon = 0;
          this.velLat = 0;
          return;
        }
        this._passiveGrabLatLon = null;
      }
    }

    // Fallback projection-derived surface trackball degrees per CSS pixel (keyboard spin / off-sphere)
    const halfFovRad = ((this.camera?.fov || 42) * 0.5) * DEG2RAD;
    const worldHalfH = Math.max(0.5, (this.camDist - GLOBE_RADIUS) * Math.tan(halfFovRad));
    const pxPerRad = (Math.max(this._height, 1) * 0.5) * (GLOBE_RADIUS / worldHalfH);
    const degPerPx = RAD2DEG / Math.max(pxPerRad, 60);
    const cosLat = Math.max(0.45, Math.cos(this.camLat * DEG2RAD));

    const dLon = (-dx * degPerPx) / cosLat;
    const dLat = dy * degPerPx;

    this.camLon = wrapLon(this.camLon + dLon);
    this.camLat = clamp(this.camLat + dLat, -82, 82);
    this._applyCameraTransform();

    if (
      this._activePointerIds.size === 1 &&
      !this._wasMultiTouch &&
      !this._arcballActive &&
      !this._passiveGrabLatLon &&
      Number.isFinite(this._livePointerX) &&
      Number.isFinite(this._livePointerY)
    ) {
      this._passiveGrabLatLon = this._raycastSphereLatLon(
        this._livePointerX,
        this._livePointerY,
        0.16
      );
    }

    this._recordDragVelocitySample(dLon, dLat, now);

    if (this._activePointerIds.size > 0) {
      // Active pointer drag: defer inertia until pointerup so drag movement is NEVER double-applied!
      this._didDragInGesture = true;
      this.velLon = 0;
      this.velLat = 0;
    } else {
      // Keyboard arrow spin or programmatic drag call without pointerdown
      if (this._dragSamples.length >= 2) {
        this._commitReleaseFlingVelocity(now);
      } else {
        let vLon = dLon * 3.5;
        let vLat = dLat * 3.5;
        const speed = Math.hypot(vLon, vLat);
        if (speed > MAX_FLING_VEL_DEG_PER_SEC) {
          const scale = MAX_FLING_VEL_DEG_PER_SEC / speed;
          vLon *= scale;
          vLat *= scale;
        }
        this.velLon = vLon;
        this.velLat = vLat;
      }
    }
  }

  applyPinchScale(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    this._flyAnim = null;
    this._arcballActive = false;
    this._grabLatLon = null;
    this._passiveGrabLatLon = null;
    this.clearHover();
    // Responsive 1:1 finger-spread logarithmic altitude pinch zoom (exponent 0.88 on surface altitude):
    // 2x spread (0.5): 24.2 -> ~17.72; 4x spread (0.25): 24.2 -> ~14.19 (stays cleanly above MIN_CAM_DIST 12.6!)
    const alt = Math.max(0.25, this.camDist - GLOBE_RADIUS);
    const nextAlt = alt * Math.pow(ratio, 0.88);
    this.camDist = clamp(GLOBE_RADIUS + nextAlt, MIN_CAM_DIST, MAX_CAM_DIST);
    this._applyCameraTransform();
  }

  /**
   * Gentle, fling-free 2-finger midpoint pan during pinch so pinching over a region
   * keeps the country centered beneath both fingertips (Apple Maps feel on iPad).
   */
  applyPinchPan(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    if (Math.hypot(dx, dy) > 48) return;
    this._flyAnim = null;
    this.clearHover();
    this.velLat = 0;
    this.velLon = 0;
    this._flingCommitted = false;

    const halfFovRad = ((this.camera?.fov || 42) * 0.5) * DEG2RAD;
    const worldHalfH = Math.max(0.5, (this.camDist - GLOBE_RADIUS) * Math.tan(halfFovRad));
    const pxPerRad = (Math.max(this._height, 1) * 0.5) * (GLOBE_RADIUS / worldHalfH);
    const degPerPx = RAD2DEG / Math.max(pxPerRad, 60);
    const cosLat = Math.max(0.45, Math.cos(this.camLat * DEG2RAD));

    const dLon = (-dx * degPerPx * 0.85) / cosLat;
    const dLat = dy * degPerPx * 0.85;
    this.camLon = wrapLon(this.camLon + dLon);
    this.camLat = clamp(this.camLat + dLat, -82, 82);
    this._applyCameraTransform();
  }

  applyWheelDelta(dy) {
    if (!Number.isFinite(dy) || dy === 0) return;
    this._flyAnim = null;
    this.clearHover();
    const clamped = clamp(dy, -180, 180);
    const factor = Math.exp(clamped * 0.00145);
    this.camDist = clamp(this.camDist * factor, MIN_CAM_DIST, MAX_CAM_DIST);
  }

  zoomBy(factor) {
    if (!Number.isFinite(factor) || factor <= 0) return;
    const targetDist = clamp(this.camDist * factor, MIN_CAM_DIST, MAX_CAM_DIST);
    this.flyToLatLon(this.camLat, this.camLon, targetDist, { durationMs: 360 });
  }

  resetNorth() {
    this.flyToLatLon(DEFAULT_CAM_LAT, DEFAULT_CAM_LON, this.getDefaultDistance(), { durationMs: 900 });
  }

  // ---------------------------------------------------------------------------
  // Data Lenses, Sun Modes, Fog-of-War & Quest Arcs
  // ---------------------------------------------------------------------------

  setLens(lensId) {
    const id = LENS_CONFIGS[lensId] ? lensId : 'satellite';
    this.lens = id;

    if (id === 'satellite') {
      this._lensOpacityTarget = 0;
    } else {
      this._redrawLensCanvas(id);
      this._lensOpacityTarget = 1;
    }

    // Adapt double-pass border contrast cleanly for satellite vs thematic cartographic lenses
    if (this._bordersMesh?.material) {
      if (id === 'satellite') {
        this._bordersMesh.material.color.setHex(0xf2ebd9);
        this._bordersMesh.material.opacity = 0.64;
        if (this._bordersCasingMesh?.material) {
          this._bordersCasingMesh.material.color.setHex(0x0c1424);
          this._bordersCasingMesh.material.opacity = 0.52;
          this._bordersCasingMesh.visible = true;
        }
      } else if (id === 'timezones') {
        this._bordersMesh.material.color.setHex(0xe2e8f0);
        this._bordersMesh.material.opacity = 0.48;
        if (this._bordersCasingMesh?.material) {
          this._bordersCasingMesh.material.color.setHex(0x0c1424);
          this._bordersCasingMesh.material.opacity = 0.34;
          this._bordersCasingMesh.visible = true;
        }
      } else {
        this._bordersMesh.material.color.setHex(0x0f172a);
        this._bordersMesh.material.opacity = 0.56;
        if (this._bordersCasingMesh?.material) {
          this._bordersCasingMesh.visible = false;
        }
      }
    }

    // Adapt dashed disputed-territory border contrast alongside sovereign borders
    if (this._disputedBordersMesh?.material) {
      if (id === 'satellite') {
        this._disputedBordersMesh.material.color.setHex(0xdbe3ee);
        this._disputedBordersMesh.material.opacity = 0.68;
        if (this._disputedBordersCasingMesh?.material) {
          this._disputedBordersCasingMesh.material.opacity = 0.48;
          this._disputedBordersCasingMesh.visible = true;
        }
      } else if (id === 'timezones') {
        this._disputedBordersMesh.material.color.setHex(0xcbd5e1);
        this._disputedBordersMesh.material.opacity = 0.58;
        if (this._disputedBordersCasingMesh?.material) {
          this._disputedBordersCasingMesh.material.opacity = 0.30;
          this._disputedBordersCasingMesh.visible = true;
        }
      } else {
        this._disputedBordersMesh.material.color.setHex(0x1e293b);
        this._disputedBordersMesh.material.opacity = 0.66;
        if (this._disputedBordersCasingMesh?.material) {
          this._disputedBordersCasingMesh.visible = false;
        }
      }
    }
  }

  _getDisputedHatchPattern(ctx) {
    if (this._disputedHatchPattern) return this._disputedHatchPattern;
    if (typeof document === 'undefined' || !ctx?.createPattern) return '#8c96a6';
    const tile = document.createElement('canvas');
    tile.width = 16;
    tile.height = 16;
    const tctx = tile.getContext('2d');
    if (!tctx) return '#8c96a6';

    // Soft neutral slate-parchment base with delicate seamless 45° light/dark cartographic hatch
    tctx.fillStyle = '#8c96a6';
    tctx.fillRect(0, 0, 16, 16);

    tctx.strokeStyle = 'rgba(236, 241, 248, 0.36)';
    tctx.lineWidth = 2.4;
    tctx.beginPath();
    for (let offset = -16; offset <= 32; offset += 8) {
      tctx.moveTo(offset, 16);
      tctx.lineTo(offset + 16, 0);
    }
    tctx.stroke();

    tctx.strokeStyle = 'rgba(34, 45, 64, 0.24)';
    tctx.lineWidth = 1.8;
    tctx.beginPath();
    for (let offset = -12; offset <= 36; offset += 8) {
      tctx.moveTo(offset, 16);
      tctx.lineTo(offset + 16, 0);
    }
    tctx.stroke();

    this._disputedHatchPattern = ctx.createPattern(tile, 'repeat') || '#8c96a6';
    return this._disputedHatchPattern;
  }

  _drawDisputedTerritoriesOnLensCanvas(ctx, W, H) {
    if (!this.disputedList.length) return;
    const hatchFill = this._getDisputedHatchPattern(ctx);
    for (const disp of this.disputedList) {
      for (const poly of disp.polygons) {
        drawPolygonOnEquirectCanvas(
          ctx,
          poly,
          W,
          H,
          hatchFill,
          'rgba(30, 41, 59, 0.42)',
          0.9
        );
      }
    }
  }

  _redrawLensCanvas(lensId) {
    if (!this._lensCtx || !this._lensTexture) return;
    const ctx = this._lensCtx;
    const W = this._lensCanvas.width;
    const H = this._lensCanvas.height;

    ctx.clearRect(0, 0, W, H);

    if (lensId === 'timezones') {
      this._drawTimeZoneLens(ctx, W, H);
      this._lensTexture.needsUpdate = true;
      return;
    }

    // Paint all Natural Earth country polygons cleanly with exact alignment to eqUv
    for (const geoRec of this.geoList) {
      const country = this.countryByIso.get(geoRec.iso2);
      const fill = this._getCountryLensColor(country, geoRec.iso2, lensId);
      for (const poly of geoRec.polygons) {
        drawPolygonOnEquirectCanvas(
          ctx,
          poly,
          W,
          H,
          fill,
          'rgba(10, 18, 34, 0.24)',
          0.75
        );
      }
    }

    // Paint disputed / non-self-governing territories with subtle cartographic hatch
    this._drawDisputedTerritoriesOnLensCanvas(ctx, W, H);

    this._lensTexture.needsUpdate = true;
  }

  _getCountryLensColor(country, iso2, lensId) {
    if (lensId === 'political') {
      const idx = country
        ? country.colorIndex % POLITICAL_PALETTE.length
        : hashString(iso2) % POLITICAL_PALETTE.length;
      return POLITICAL_PALETTE[idx];
    }
    if (lensId === 'biomes') {
      return resolveBiomeColor(country?.biome);
    }
    if (lensId === 'languages') {
      return resolveLanguageColor(country?.languageFamily);
    }
    if (lensId === 'music') {
      return resolveMusicColor(country?.musicRegion);
    }
    return POLITICAL_PALETTE[0];
  }

  _drawTimeZoneLens(ctx, W, H) {
    // 1. Harmonious alternating deep sapphire-navy 15° ocean meridian stripes across the globe (-180..+180)
    const bandW = W / 24;
    const halfBand = bandW * 0.5;

    for (let offset = -12; offset <= 12; offset++) {
      const centerLon = offset * 15;
      const xCenter = ((centerLon + 180) / 360) * W;
      const xStart = xCenter - halfBand;

      const fill = Math.abs(offset) % 2 === 0
        ? 'rgba(36, 72, 124, 0.24)'
        : 'rgba(22, 46, 86, 0.16)';

      ctx.fillStyle = fill;
      ctx.fillRect(xStart, 0, bandW, H);

      // Crisp meridian divider hairline at 15° boundaries
      ctx.strokeStyle =
        offset === 0
          ? 'rgba(229, 184, 105, 0.56)'
          : offset === -12 || offset === 12
          ? 'rgba(186, 214, 245, 0.44)'
          : 'rgba(203, 224, 248, 0.18)';
      ctx.lineWidth = offset === 0 ? 1.6 : 0.85;
      ctx.beginPath();
      ctx.moveTo(xStart, 0);
      ctx.lineTo(xStart, H);
      ctx.stroke();
    }

    // Subtle Equatorial dashed reference parallel
    ctx.save();
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.22)';
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.5);
    ctx.lineTo(W, H * 0.5);
    ctx.stroke();
    ctx.restore();

    // 2. Fill every country polygon with a unique Prime Meridian gold (UTC 0 ONLY),
    // distinct plum-rose for half-hour offsets (e.g. India UTC+5:30), and the exact 6-color
    // cartographic cycle matching LENS_CONFIGS.timezones.legend across UTC ±1..±14.
    for (const geoRec of this.geoList) {
      const country = this.countryByIso.get(geoRec.iso2);
      const rawUtc = Number(country?.utcOffset);
      const utc = Number.isFinite(rawUtc) ? rawUtc : Math.round((country?.lon || 0) / 15);
      const roundedUtc = Math.round(utc);
      const isHalfHour = Math.abs(utc - roundedUtc) > 0.12;
      const fill = resolveTimezoneColor(utc);

      const stroke = isHalfHour ? 'rgba(254, 243, 199, 0.56)' : 'rgba(10, 18, 34, 0.30)';
      const lineW = isHalfHour ? 1.15 : 0.75;

      for (const poly of geoRec.polygons) {
        drawPolygonOnEquirectCanvas(ctx, poly, W, H, fill, stroke, lineW);
      }
    }

    // 3. Paint disputed / non-self-governing territories with subtle diagonal cartographic hatch
    this._drawDisputedTerritoriesOnLensCanvas(ctx, W, H);
  }

  setSunMode(mode) {
    const raw = String(mode || 'daylight').toLowerCase();
    let valid = 'daylight';
    if (raw === 'realtime' || raw === 'live' || raw === 'terminator') valid = 'realtime';
    else if (raw === 'night') valid = 'night';
    else if (raw === 'daylight' || raw === 'day') valid = 'daylight';
    this.sunMode = valid;
    this._daylightBoostTarget = valid === 'daylight' ? 1 : 0;
    this._recomputeTargetSunDir();
  }

  _recomputeTargetSunDir() {
    if (this.sunMode === 'daylight') {
      // Gently lead the camera view by ~32° East and ~20° North for museum-grade raking hillshade anywhere on Earth
      const leadLon = wrapLon(this.camLon + 34);
      const leadLat = clamp(this.camLat * 0.55 + 22, -45, 58);
      this._sunDirTarget.copy(latLonToVec3(leadLat, leadLon, 1)).normalize();
    } else if (this.sunMode === 'night') {
      // Showcase dramatic Black Marble city lights + sunset terminator limb across the facing hemisphere
      const oppLon = wrapLon(this.camLon + 148);
      const oppLat = clamp(-this.camLat * 0.4, -35, 35);
      this._sunDirTarget.copy(latLonToVec3(oppLat, oppLon, 1)).normalize();
    } else {
      // Real-time astronomical solar position
      this._sunDirTarget.copy(computeSunDirection(new Date(), 'realtime', 0));
    }
  }

  setFogOfWar(enabled, visitedSet = null) {
    this.fogOfWar = Boolean(enabled);
    this._fogStrengthTarget = this.fogOfWar ? 1 : 0;
    if (visitedSet) {
      this.updateVisitedSet(visitedSet);
    } else if (this.fogOfWar) {
      this._redrawFogCanvas();
    }
  }

  updateVisitedSet(visitedSet) {
    this.visitedSet = new Set();
    if (visitedSet) {
      for (const code of visitedSet) {
        if (code) this.visitedSet.add(String(code).toUpperCase());
      }
    }
    this._redrawFogCanvas();
  }

  _paintFogTrailPoint(ctx, W, H, pt) {
    if (!ctx || !pt) return;
    const lat = clamp(Number(pt.lat) || 0, -89.5, 89.5);
    const lon = wrapLon(Number(pt.lon) || 0);
    const rDeg = Number.isFinite(Number(pt.r)) && Number(pt.r) > 0 ? Number(pt.r) : 6.5;

    const cx = ((lon + 180) / 360) * W;
    const cy = ((90 - lat) / 180) * H;
    const ry = Math.max(1.5, (rDeg / 180) * H);
    const cosLat = Math.max(0.12, Math.cos(lat * DEG2RAD));
    const rx = Math.min(W * 0.55, ry / cosLat);
    const scaleX = rx / ry;

    const drawAt = (drawX) => {
      ctx.save();
      ctx.translate(drawX, cy);
      ctx.scale(scaleX, 1);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, ry);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.38, 'rgba(255, 255, 255, 0.72)');
      grad.addColorStop(0.68, 'rgba(255, 255, 255, 0.28)');
      grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.07)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, ry, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawAt(cx);
    if (cx - rx < 0) drawAt(cx + W);
    if (cx + rx > W) drawAt(cx - W);
  }

  /**
   * Paint a single deduplicated soft radial Fog-of-War trail clearing onto the fog canvas
   * (GPU upload is throttled to max 10 Hz in _renderFrame for locked 60 FPS).
   * @param {number} lat
   * @param {number} lon
   * @param {number} [radiusDeg=6.5]
   * @returns {boolean} true if painted, false if skipped
   */
  revealFogTrailPoint(lat, lon, radiusDeg = 6.5) {
    const rawLat = Number(lat);
    const rawLon = Number(lon);
    if (!Number.isFinite(rawLat) || !Number.isFinite(rawLon)) return false;

    const safeLat = clamp(rawLat, -89.5, 89.5);
    const safeLon = wrapLon(rawLon);
    const r =
      Number.isFinite(Number(radiusDeg)) && Number(radiusDeg) > 0
        ? clamp(Number(radiusDeg), 0.5, 45)
        : 6.5;

    const len = this._fogTrailPoints.length;
    if (len > 0) {
      const last = this._fogTrailPoints[len - 1];
      if (angularDistanceDeg(last.lat, last.lon, safeLat, safeLon) < 0.55 && r <= last.r + 0.5) {
        return false;
      }
    }

    const pt = { lat: safeLat, lon: safeLon, r };
    if (len >= 2400) {
      this._fogTrailPoints.shift();
    }
    this._fogTrailPoints.push(pt);

    if (this._fogCtx && this._fogCanvas) {
      this._paintFogTrailPoint(this._fogCtx, this._fogCanvas.width, this._fogCanvas.height, pt);
      this._fogDirty = true;
    }
    return true;
  }

  /**
   * Append a batch of voyage Fog-of-War trail points and repaint the fog canvas once.
   * @param {Array<{ lat: number, lon: number, r?: number, radiusDeg?: number }>} [points]
   */
  revealFogTrailBatch(points = []) {
    if (!Array.isArray(points) || points.length === 0) return;

    for (const raw of points) {
      if (!raw) continue;
      const rawLat = Number(raw.lat);
      const rawLon = Number(raw.lon);
      if (!Number.isFinite(rawLat) || !Number.isFinite(rawLon)) continue;
      const safeLat = clamp(rawLat, -89.5, 89.5);
      const safeLon = wrapLon(rawLon);
      const rawR = raw.r ?? raw.radiusDeg;
      const r =
        rawR != null && Number.isFinite(Number(rawR)) && Number(rawR) > 0
          ? clamp(Number(rawR), 0.5, 45)
          : 6.5;
      if (this._fogTrailPoints.length >= 2400) {
        this._fogTrailPoints.shift();
      }
      this._fogTrailPoints.push({ lat: safeLat, lon: safeLon, r });
    }

    this._redrawFogCanvas();
  }

  /**
   * Clear all painted Fog-of-War voyage trail points and refresh the fog canvas.
   */
  clearFogTrail() {
    this._fogTrailPoints.length = 0;
    this._fogDirty = false;
    this._redrawFogCanvas();
  }

  _redrawFogCanvas() {
    if (!this._fogCtx || !this._fogTexture) return;
    const ctx = this._fogCtx;
    const W = this._fogCanvas.width;
    const H = this._fogCanvas.height;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 5;

    for (const iso2 of this.visitedSet) {
      const geoRec = this.geoByIso.get(iso2);
      if (geoRec) {
        for (const poly of geoRec.polygons) {
          drawPolygonOnEquirectCanvas(ctx, poly, W, H, '#ffffff', '#ffffff', 1.2);
        }
      }
      // Guarantee microstates / island pins illuminate clearly on the Fog-of-War globe
      const c = this.countryByIso.get(iso2);
      if (c && (c.isMicrostate || !geoRec)) {
        const cx = ((c.lon + 180) / 360) * W;
        const cy = ((90 - c.lat) / 180) * H;
        const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, 8);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    // Paint live Voyage trail clearings after visited countries so toggling or visiting preserves the trail
    for (let i = 0; i < this._fogTrailPoints.length; i++) {
      this._paintFogTrailPoint(ctx, W, H, this._fogTrailPoints[i]);
    }

    this._fogTexture.needsUpdate = true;
    this._fogDirty = false;
    this._lastFogUploadMs = performance.now();
  }

  /**
   * Emit a smooth ~1.25s golden cartographic discovery shockwave ring across the globe surface
   * from `(lat, lon)` (dissolving Fog-of-War parchment into living 8K Earth with zero extra draw calls!)
   * paired with a restrained 22-mote golden stardust micro-sparkle rise.
   *
   * @param {number|string} lat Latitude in degrees (or ISO-2 code fallback)
   * @param {number} [lon] Longitude in degrees
   */
  triggerDiscoveryRipple(lat, lon) {
    let targetLat = Number(lat);
    let targetLon = Number(lon);
    if (typeof lat === 'string') {
      const c = this.countryByIso.get(lat.toUpperCase());
      if (!c) return;
      targetLat = Number.isFinite(c.capitalLat) ? c.capitalLat : c.lat;
      targetLon = Number.isFinite(c.capitalLon) ? c.capitalLon : c.lon;
    }
    if (!Number.isFinite(targetLat) || !Number.isFinite(targetLon)) return;

    const safeLat = clamp(targetLat, -89.5, 89.5);
    const safeLon = wrapLon(targetLon);
    const nowMs = performance.now();

    if (this._earthUniforms) {
      const origin = latLonToVec3(safeLat, safeLon, 1).normalize();
      this._earthUniforms.uRippleOrigin.value.copy(origin);
      this._earthUniforms.uRippleProgress.value = 0;
      this._earthUniforms.uRippleActive.value = 1;
    }
    this._discoveryRipple = {
      active: true,
      startMs: nowMs,
      durationMs: 1250
    };

    // Reuse pre-allocated 22-mote golden stardust burst buffer (zero per-click GPU allocations)
    if (this._discoverySparklePoints) {
      const geo = this._discoverySparklePoints.geometry;
      const posAttr = geo.attributes.position;
      const velAttr = geo.attributes.aVelocity;
      const posArr = posAttr.array;
      const velArr = velAttr.array;

      const normal = latLonToVec3(safeLat, safeLon, 1).normalize();
      const refAxis = Math.abs(normal.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : UP_VEC;
      const tangentA = new THREE.Vector3().crossVectors(refAxis, normal).normalize();
      const tangentB = new THREE.Vector3().crossVectors(normal, tangentA).normalize();
      const basePt = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.055);
      const count = DISCOVERY_SPARKLE_COUNT;
      const scaleLift = clamp((this.camDist - GLOBE_RADIUS) / 14.0, 0.45, 1.25);

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.42;
        const spreadR = (0.04 + ((i * 29) % 100) / 100 * 0.22) * scaleLift;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        const sx = basePt.x + (tangentA.x * cosA + tangentB.x * sinA) * spreadR;
        const sy = basePt.y + (tangentA.y * cosA + tangentB.y * sinA) * spreadR;
        const sz = basePt.z + (tangentA.z * cosA + tangentB.z * sinA) * spreadR;
        posArr[i * 3] = sx;
        posArr[i * 3 + 1] = sy;
        posArr[i * 3 + 2] = sz;

        const rise = (0.32 + ((i * 53) % 100) / 100 * 0.48) * scaleLift;
        const drift = (0.08 + ((i * 17) % 100) / 100 * 0.16) * scaleLift;
        velArr[i * 3] = normal.x * rise + (tangentA.x * cosA + tangentB.x * sinA) * drift;
        velArr[i * 3 + 1] = normal.y * rise + (tangentA.y * cosA + tangentB.y * sinA) * drift;
        velArr[i * 3 + 2] = normal.z * rise + (tangentA.z * cosA + tangentB.z * sinA) * drift;
      }

      posAttr.needsUpdate = true;
      velAttr.needsUpdate = true;
      if (this._discoverySparkleUniforms) {
        this._discoverySparkleUniforms.uProgress.value = 0;
      }
      this._discoverySparklePoints.visible = true;
      this._discoverySparkleState = {
        active: true,
        startMs: nowMs,
        durationMs: 1120
      };
    }
  }

  setBorderHopPath(iso2List) {
    this._clearGroup(this._borderHopGroup);
    if (!Array.isArray(iso2List) || iso2List.length === 0) return;

    const nodes = iso2List
      .map((code) => this.countryByIso.get(String(code).toUpperCase()))
      .filter(Boolean);
    if (nodes.length === 0) return;

    // Glowing golden overland waypoint beacons
    for (let i = 0; i < nodes.length; i++) {
      const c = nodes[i];
      const isEndpoint = i === 0 || i === nodes.length - 1;
      const nodeGeo = new THREE.SphereGeometry(isEndpoint ? 0.11 : 0.075, 14, 10);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: isEndpoint ? 0xfef08a : 0xfbbf24,
        transparent: true,
        opacity: 0.96
      });
      const sphere = new THREE.Mesh(nodeGeo, nodeMat);
      sphere.position.copy(latLonToVec3(c.lat, c.lon, GLOBE_RADIUS + 0.065));
      this._borderHopGroup.add(sphere);

      const ring = this._createSurfaceRing(
        c.lat,
        c.lon,
        isEndpoint ? 0.16 : 0.11,
        isEndpoint ? 0.22 : 0.15,
        0xfde68a,
        0.85,
        GLOBE_RADIUS + 0.055
      );
      this._borderHopGroup.add(ring);
    }

    // Connected glowing golden geodesic overland arcs
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const angRad = angularDistanceDeg(a.lat, a.lon, b.lat, b.lon) * DEG2RAD;
      const lift = clamp(0.18 + angRad * 0.72, 0.18, 1.35);
      const { geo } = this._buildGeodesicArcGeometry(
        a.lat,
        a.lon,
        b.lat,
        b.lon,
        lift,
        44,
        '#f59e0b',
        '#fef08a'
      );
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false
      });
      this._borderHopGroup.add(new THREE.Line(geo, mat));
    }
  }

  setConstellationArcs(iso2List) {
    this._clearGroup(this._constellationGroup);
    if (!Array.isArray(iso2List) || iso2List.length === 0) return;

    const nodes = iso2List
      .map((code) => this.countryByIso.get(String(code).toUpperCase()))
      .filter(Boolean);
    if (nodes.length === 0) return;

    // Luminous star-nodes at each musical/cultural trail stop
    for (const c of nodes) {
      const starGeo = new THREE.SphereGeometry(0.088, 14, 10);
      const starMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.96
      });
      const star = new THREE.Mesh(starGeo, starMat);
      star.position.copy(latLonToVec3(c.lat, c.lon, GLOBE_RADIUS + 0.07));
      this._constellationGroup.add(star);

      const halo = this._createSurfaceRing(
        c.lat,
        c.lon,
        0.13,
        0.19,
        0x38bdf8,
        0.82,
        GLOBE_RADIUS + 0.055
      );
      this._constellationGroup.add(halo);
    }

    // Sweeping cyan-to-gold constellation arcs connecting the trail
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const angRad = angularDistanceDeg(a.lat, a.lon, b.lat, b.lon) * DEG2RAD;
      const lift = clamp(0.22 + angRad * 0.58, 0.22, 1.65);
      const { geo } = this._buildGeodesicArcGeometry(
        a.lat,
        a.lon,
        b.lat,
        b.lon,
        lift,
        56,
        '#38bdf8',
        '#fbbf24'
      );
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        depthWrite: false
      });
      this._constellationGroup.add(new THREE.Line(geo, mat));
    }
  }

  clearQuestArcs() {
    this._clearGroup(this._borderHopGroup);
    this._clearGroup(this._constellationGroup);
  }

  /**
   * Draw a luminous dual-colored obsidian-cased geodesic comparison bridge between two nations
   * with complementary gold/teal polygon crowns, pulsing beacons on both capitals, floating
   * midpoint metadata, and smooth midpoint camera framing.
   *
   * @param {string} isoA
   * @param {string} isoB
   * @param {{ fly?: boolean, durationMs?: number }} [opts]
   */
  setComparisonBridge(isoA, isoB, opts = {}) {
    this.clearComparisonBridge();
    if (!this._comparisonBridgeGroup) return null;

    const codeA = isoA ? String(isoA).toUpperCase() : null;
    const codeB = isoB ? String(isoB).toUpperCase() : null;
    if (!codeA || !codeB || codeA === codeB) return null;

    const cA = this.countryByIso.get(codeA);
    const cB = this.countryByIso.get(codeB);
    if (!cA || !cB) return null;

    const latA = Number.isFinite(cA.capitalLat) ? cA.capitalLat : cA.lat;
    const lonA = Number.isFinite(cA.capitalLon) ? cA.capitalLon : cA.lon;
    const latB = Number.isFinite(cB.capitalLat) ? cB.capitalLat : cB.lat;
    const lonB = Number.isFinite(cB.capitalLon) ? cB.capitalLon : cB.lon;

    // 1. Complementary gold (Nation A) & cyan-teal (Nation B) polygon border highlights
    const addNationCrown = (code, country, innerHex, outerHex) => {
      const innerGeo = this._getCountryBorderGeo(code, SELECT_INNER_RADIUS + 0.004);
      if (innerGeo) {
        const innerMat = new THREE.LineBasicMaterial({
          color: innerHex,
          transparent: true,
          opacity: 0.98,
          depthWrite: false
        });
        const lineA = new THREE.LineSegments(innerGeo, innerMat);
        lineA.renderOrder = 5.1;
        this._comparisonBridgeGroup.add(lineA);
      }
      const outerGeo = this._getCountryBorderGeo(code, SELECT_OUTER_RADIUS + 0.003);
      if (outerGeo) {
        const outerMat = new THREE.LineBasicMaterial({
          color: outerHex,
          transparent: true,
          opacity: 0.64,
          depthWrite: false
        });
        const lineB = new THREE.LineSegments(outerGeo, outerMat);
        lineB.renderOrder = 5.05;
        this._comparisonBridgeGroup.add(lineB);
      }
      if ((country.isMicrostate && !country.isEnclaveCallout) || !innerGeo) {
        const ring = this._createSurfaceRing(
          country.lat,
          country.lon,
          0.16,
          0.23,
          innerHex,
          0.95,
          SELECT_OUTER_RADIUS + 0.008
        );
        ring.userData.ownGeo = true;
        ring.userData.adaptiveRing = true;
        ring.scale.setScalar(this._currentPearlScale);
        this._comparisonBridgeGroup.add(ring);
      }
    };
    addNationCrown(codeA, cA, 0xf5b83d, 0xd97706);
    addNationCrown(codeB, cB, 0x00e5c8, 0x0ea5e9);

    // 2. Dual-colored obsidian-cased 3D geodesic TubeGeometry bridge arc
    // Rich warm antique gold (#f5b83d) on Nation A's half transitioning crisply to turquoise-teal (#00e5c8) on Nation B's half
    const angDeg = angularDistanceDeg(latA, lonA, latB, lonB);
    const angRad = angDeg * DEG2RAD;
    const lift = Math.min(1.85, 0.24 + angRad * 0.56);
    const tube = this._buildCasedGeodesicTube(latA, lonA, latB, lonB, lift, {
      tubularSegments: 72,
      radialSegments: 7,
      casingRadius: 0.038,
      coreRadius: 0.021,
      casingColor: 0x040914,
      casingOpacity: 0.86,
      coreOpacity: 0.99,
      colorStart: '#f5b83d',
      colorMid: null,
      colorEnd: '#00e5c8',
      renderOrderBase: 5.5
    });
    tube.casingGeo.setDrawRange(0, tube.indicesPerSeg);
    tube.coreGeo.setDrawRange(0, tube.indicesPerSeg);
    this._comparisonBridgeGroup.add(tube.casingMesh);
    this._comparisonBridgeGroup.add(tube.coreMesh);

    // 3. Pulsing jewel beacons on both capitals
    const beacons = [];
    const addCapitalBeacon = (lat, lon, coreHex, ringHexA, ringHexB, phaseShift) => {
      const bGroup = new THREE.Group();
      const pos = latLonToVec3(lat, lon, GLOBE_RADIUS + 0.042);
      const normal = pos.clone().normalize();
      bGroup.position.copy(pos);
      bGroup.quaternion.setFromUnitVectors(UP_VEC, normal);
      bGroup.renderOrder = 6.1;

      const coreGeo = new THREE.SphereGeometry(0.082, 16, 12);
      const coreMat = new THREE.MeshBasicMaterial({
        color: coreHex,
        transparent: true,
        opacity: 0.98
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.userData.ownGeo = true;
      bGroup.add(core);

      const rings = [];
      for (let i = 0; i < 2; i++) {
        const ringGeo = new THREE.RingGeometry(0.115, 0.155, 32);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: i === 0 ? ringHexA : ringHexB,
          transparent: true,
          opacity: 0.82,
          side: THREE.DoubleSide,
          depthWrite: false
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.y = 0.012;
        ring.userData.ownGeo = true;
        bGroup.add(ring);
        rings.push({ mesh: ring, phaseOffset: (phaseShift + i * 0.5) % 1 });
      }

      this._comparisonBridgeGroup.add(bGroup);
      beacons.push({ group: bGroup, rings });
    };
    addCapitalBeacon(latA, lonA, 0xfde047, 0xf5b83d, 0xfbbf24, 0.0);
    addCapitalBeacon(latB, lonB, 0x5eead4, 0x00e5c8, 0x38bdf8, 0.25);

    // 4. Midpoint metadata (also feeds floating km pill seamlessly)
    const midIdx = Math.floor((tube.count - 1) * 0.5) * 3;
    const midVec = new THREE.Vector3(
      tube.positions[midIdx],
      tube.positions[midIdx + 1],
      tube.positions[midIdx + 2]
    );
    const midLL = vec3ToLatLon(midVec);
    const pickPlaceName = (c) => {
      const cap = Array.isArray(c.capital) ? c.capital[0] : c.capital;
      const capClean = cap ? String(cap).trim() : '';
      return capClean || c.name || c.iso2;
    };
    this._comparisonBridgeMeta = {
      isoA: codeA,
      isoB: codeB,
      fromIso2: codeA,
      toIso2: codeB,
      fromName: pickPlaceName(cA),
      toName: pickPlaceName(cB),
      fromCountryName: cA.name || codeA,
      toCountryName: cB.name || codeB,
      distanceKm: Math.round(haversineKm(latA, lonA, latB, lonB)),
      midLat: midLL.lat,
      midLon: midLL.lon,
      midRadius: GLOBE_RADIUS + Math.min(0.65, lift * 0.55),
      isComparison: true
    };

    this._comparisonBridgeState = {
      casingGeo: tube.casingGeo,
      coreGeo: tube.coreGeo,
      tubularSegments: tube.tubularSegments,
      indicesPerSeg: tube.indicesPerSeg,
      beacons,
      startMs: performance.now(),
      durationMs: 760
    };

    // 5. Smoothly frame the geodesic midpoint to show both nations when feasible
    if (opts.fly !== false) {
      const aspect = this._width / Math.max(this._height, 1);
      const portraitBoost = aspect < 1 ? Math.min(1.24, 1 / Math.max(aspect, 0.78)) : 1;
      const baseDist =
        angDeg < 110
          ? clamp(15.4 + angDeg * 0.165, 16.0, 31.0)
          : clamp(25.5 + (angDeg - 110) * 0.095, 25.5, 32.5);
      const targetDist = clamp(baseDist * portraitBoost, MIN_CAM_DIST + 1.5, MAX_CAM_DIST);
      this.flyToLatLon(midLL.lat, midLL.lon, targetDist, {
        durationMs: Number.isFinite(Number(opts.durationMs)) ? Number(opts.durationMs) : 1150
      });
    }

    // Hide any overlapping flight travel arc cleanly while comparison bridge is active
    if (this._travelArcGroup) {
      this._travelArcGroup.visible = false;
    }

    return { ...this._comparisonBridgeMeta };
  }

  clearComparisonBridge() {
    if (this._comparisonBridgeGroup) {
      // Preserve cached country border geos while disposing all bridge tubes, beacons & rings
      this._clearGroup(this._comparisonBridgeGroup, true);
    }
    if (this._travelArcGroup) {
      this._travelArcGroup.visible = true;
    }
    this._comparisonBridgeState = null;
    this._comparisonBridgeMeta = null;
  }

  /**
   * Render a multi-stop curated Atlas Expedition constellation route connecting all stops in order:
   *  - Completed legs (i < activeStopIndex): warm luminous brass-gold obsidian-cased tubes
   *  - Active next leg (i === activeStopIndex): radiant cyan-turquoise cased tube + gliding tracer orb
   *  - Upcoming legs (i > activeStopIndex): delicate hardware-independent dashed translucent ivory arcs
   *  - Glowing stop nodes + pulsing beacon at the active stop
   *
   * Supports both ISO-2 strings (['IT', 'TR', ...]) and stop objects ([{ iso2, lat?, lon? }, ...]).
   *
   * @param {Array<string|object>} stopsIso2Array
   * @param {number} [activeStopIndex=0]
   */
  setExpeditionRoute(stopsIso2Array, activeStopIndex = 0) {
    this.clearExpeditionRoute();
    if (!this._expeditionRouteGroup || !Array.isArray(stopsIso2Array) || stopsIso2Array.length === 0) {
      return;
    }
    // Hide any prior country-to-country travel arc so the curated expedition route reads cleanly
    if (this._travelArcGroup) {
      this._clearGroup(this._travelArcGroup);
      this._travelArcGroup.visible = false;
    }
    this._travelArcState = null;
    this._travelArcMeta = null;

    const stops = [];
    for (const rawStop of stopsIso2Array) {
      if (!rawStop) continue;
      const isObj = typeof rawStop === 'object';
      const code = String(
        isObj ? (rawStop.iso2 || rawStop.code || rawStop.id || '') : rawStop
      ).toUpperCase();
      const country = code ? this.countryByIso.get(code) : null;
      const explicitLat = isObj ? Number(rawStop.lat) : NaN;
      const explicitLon = isObj ? Number(rawStop.lon) : NaN;
      const lat = Number.isFinite(explicitLat)
        ? explicitLat
        : country && Number.isFinite(country.capitalLat)
        ? country.capitalLat
        : country?.lat;
      const lon = Number.isFinite(explicitLon)
        ? explicitLon
        : country && Number.isFinite(country.capitalLon)
        ? country.capitalLon
        : country?.lon;
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
      stops.push({ iso2: code, lat, lon, country });
    }
    if (stops.length === 0) return;

    const activeIdx = Number.isFinite(Number(activeStopIndex))
      ? clamp(Math.floor(Number(activeStopIndex)), 0, stops.length)
      : 0;
    const beaconIdx = Math.min(activeIdx, stops.length - 1);

    const activeRings = [];
    let activeTracer = null;
    let activeBeaconGroup = null;

    // 1. Multi-stop geodesic route legs (pure 3D SLERP -> zero ±180° Pacific Ring of Fire artifacts!)
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      const angRad = angularDistanceDeg(a.lat, a.lon, b.lat, b.lon) * DEG2RAD;
      const lift = clamp(0.18 + angRad * 0.48, 0.18, 1.55);

      if (i < activeIdx) {
        // Completed leg: warm luminous brass-gold cased tube
        const tube = this._buildCasedGeodesicTube(a.lat, a.lon, b.lat, b.lon, lift, {
          tubularSegments: 60,
          radialSegments: 6,
          casingRadius: 0.028,
          coreRadius: 0.015,
          casingColor: 0x050a14,
          casingOpacity: 0.78,
          coreOpacity: 0.95,
          colorStart: '#f59e0b',
          colorMid: '#fbbf24',
          colorEnd: '#fde047',
          renderOrderBase: 5.3
        });
        this._expeditionRouteGroup.add(tube.casingMesh);
        this._expeditionRouteGroup.add(tube.coreMesh);
      } else if (i === activeIdx) {
        // Active next leg: radiant cyan-turquoise cased tube + gentle directional tracer orb
        const tube = this._buildCasedGeodesicTube(a.lat, a.lon, b.lat, b.lon, lift, {
          tubularSegments: 64,
          radialSegments: 6,
          casingRadius: 0.032,
          coreRadius: 0.017,
          casingColor: 0x040b18,
          casingOpacity: 0.82,
          coreOpacity: 0.98,
          colorStart: '#22d3ee',
          colorMid: '#38bdf8',
          colorEnd: '#a5f3fc',
          renderOrderBase: 5.45
        });
        this._expeditionRouteGroup.add(tube.casingMesh);
        this._expeditionRouteGroup.add(tube.coreMesh);

        const tracerGeo = new THREE.SphereGeometry(0.064, 12, 10);
        const tracerMat = new THREE.MeshBasicMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0.95
        });
        const tracerMesh = new THREE.Mesh(tracerGeo, tracerMat);
        tracerMesh.renderOrder = 6.15;
        tracerMesh.userData.ownGeo = true;
        tracerMesh.position.set(tube.positions[0], tube.positions[1], tube.positions[2]);
        this._expeditionRouteGroup.add(tracerMesh);
        activeTracer = {
          mesh: tracerMesh,
          positions: tube.positions,
          count: tube.count
        };
      } else {
        // Upcoming legs: delicate hardware-independent dashed translucent ivory geodesic segments
        const segments = 76;
        const { geo: rawArcGeo, positions, count } = this._buildGeodesicArcGeometry(
          a.lat,
          a.lon,
          b.lat,
          b.lon,
          lift,
          segments
        );
        rawArcGeo.dispose();

        const dashCoords = [];
        for (let s = 0; s < count - 1; s++) {
          // 2 dash steps ON, 2 gap steps OFF for crisp universal rendering across Metal/ANGLE
          if (s % 4 < 2) {
            const i0 = s * 3;
            const i1 = (s + 1) * 3;
            dashCoords.push(
              positions[i0],
              positions[i0 + 1],
              positions[i0 + 2],
              positions[i1],
              positions[i1 + 1],
              positions[i1 + 2]
            );
          }
        }
        if (dashCoords.length > 0) {
          const dashArr = new Float32Array(dashCoords);
          const backGeo = new THREE.BufferGeometry();
          backGeo.setAttribute('position', new THREE.BufferAttribute(dashArr, 3));
          const backMat = new THREE.LineBasicMaterial({
            color: 0x0c1424,
            transparent: true,
            opacity: 0.32,
            depthWrite: false
          });
          const backLines = new THREE.LineSegments(backGeo, backMat);
          backLines.renderOrder = 5.15;
          backLines.userData.ownGeo = true;
          this._expeditionRouteGroup.add(backLines);

          const dashGeo = new THREE.BufferGeometry();
          dashGeo.setAttribute('position', new THREE.BufferAttribute(dashArr.slice(), 3));
          const dashMat = new THREE.LineBasicMaterial({
            color: 0xf1e8d6,
            transparent: true,
            opacity: 0.62,
            depthWrite: false
          });
          const dashLines = new THREE.LineSegments(dashGeo, dashMat);
          dashLines.renderOrder = 5.2;
          dashLines.userData.ownGeo = true;
          this._expeditionRouteGroup.add(dashLines);
        }
      }
    }

    // 2. Glowing Expedition Stop Nodes & Pulsing Active Stop Beacon
    for (let i = 0; i < stops.length; i++) {
      const st = stops[i];
      const isCompleted = i < activeIdx;
      const isCurrent = i === beaconIdx;

      if (isCurrent) {
        const bGroup = new THREE.Group();
        const pos = latLonToVec3(st.lat, st.lon, GLOBE_RADIUS + 0.052);
        const normal = pos.clone().normalize();
        bGroup.position.copy(pos);
        bGroup.quaternion.setFromUnitVectors(UP_VEC, normal);
        bGroup.renderOrder = 6.2;

        const coreGeo = new THREE.SphereGeometry(0.095, 16, 12);
        const coreMat = new THREE.MeshBasicMaterial({
          color: activeIdx >= stops.length - 1 ? 0xfef3c7 : 0xe0f2fe,
          transparent: true,
          opacity: 0.98
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        core.userData.ownGeo = true;
        bGroup.add(core);

        for (let r = 0; r < 2; r++) {
          const ringGeo = new THREE.RingGeometry(0.12, 0.165, 32);
          ringGeo.rotateX(-Math.PI / 2);
          const ringMat = new THREE.MeshBasicMaterial({
            color: r === 0 ? (activeIdx >= stops.length - 1 ? 0xfbbf24 : 0x22d3ee) : 0xfde68a,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.position.y = 0.01;
          ring.userData.ownGeo = true;
          bGroup.add(ring);
          activeRings.push({ mesh: ring, phaseOffset: r * 0.5 });
        }

        this._expeditionRouteGroup.add(bGroup);
        activeBeaconGroup = bGroup;
      } else if (isCompleted) {
        const nodeGeo = new THREE.SphereGeometry(0.078, 14, 10);
        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          transparent: true,
          opacity: 0.96
        });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.copy(latLonToVec3(st.lat, st.lon, GLOBE_RADIUS + 0.062));
        node.renderOrder = 6.0;
        node.userData.ownGeo = true;
        this._expeditionRouteGroup.add(node);

        const ring = this._createSurfaceRing(
          st.lat,
          st.lon,
          0.115,
          0.16,
          0xf59e0b,
          0.88,
          GLOBE_RADIUS + 0.052
        );
        ring.renderOrder = 5.95;
        ring.userData.ownGeo = true;
        this._expeditionRouteGroup.add(ring);
      } else {
        const nodeGeo = new THREE.SphereGeometry(0.062, 12, 10);
        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0xf1e8d6,
          transparent: true,
          opacity: 0.84
        });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.copy(latLonToVec3(st.lat, st.lon, GLOBE_RADIUS + 0.058));
        node.renderOrder = 5.9;
        node.userData.ownGeo = true;
        this._expeditionRouteGroup.add(node);

        const ring = this._createSurfaceRing(
          st.lat,
          st.lon,
          0.095,
          0.135,
          0xcbd5e1,
          0.56,
          GLOBE_RADIUS + 0.05
        );
        ring.renderOrder = 5.85;
        ring.userData.ownGeo = true;
        this._expeditionRouteGroup.add(ring);
      }
    }

    this._expeditionRouteState = {
      stops,
      activeStopIndex: activeIdx,
      activeBeaconGroup,
      activeRings,
      activeTracer
    };
  }

  clearExpeditionRoute() {
    if (this._expeditionRouteGroup) {
      this._clearGroup(this._expeditionRouteGroup);
    }
    this._expeditionRouteState = null;
    if (this._travelArcGroup && !this._comparisonBridgeState) {
      this._travelArcGroup.visible = true;
    }
  }

  setRadioSpinEnabled(enabled) {
    this.radioSpinEnabled = Boolean(enabled);
    if (!this.radioSpinEnabled) {
      this._lastReticleIso2 = null;
    } else {
      this.clearHover();
      this._lastReticleCheckMs = 0;
      this._sampleReticleCountry(performance.now());
    }
  }

  _sampleReticleCountry(nowMs) {
    if (!this.radioSpinEnabled || !this.containerEl) return;
    if (nowMs - this._lastReticleCheckMs < 180) return;
    this._lastReticleCheckMs = nowMs;

    const rect = this.containerEl.getBoundingClientRect();
    // Sample directly at the visual center of the globe (accounting for view offset)
    const cx = rect.left + rect.width * 0.5 - this._viewOffsetX * 0.5;
    const cy = rect.top + rect.height * 0.5 - this._viewOffsetY * 0.5;
    const iso2 = this.pickAtScreen(cx, cy);

    if (iso2 !== this._lastReticleIso2) {
      this._lastReticleIso2 = iso2;
      const country = iso2 ? this.countryByIso.get(iso2) || null : null;
      this.onReticleCountry?.(country);
    }
  }

  getCameraState() {
    return {
      lat: Math.round(this.camLat * 1000) / 1000,
      lon: Math.round(this.camLon * 1000) / 1000,
      distance: Math.round(this.camDist * 1000) / 1000,
      lens: this.lens,
      sunMode: this.sunMode,
      fogOfWar: this.fogOfWar,
      fps: this.fps,
      tiltDeg: Math.round(((this._tiltCurrentRad || 0) * 180 / Math.PI) * 100) / 100
    };
  }

  addFrameListener(fn) {
    if (typeof fn === 'function') this._frameListeners.add(fn);
  }

  removeFrameListener(fn) {
    this._frameListeners.delete(fn);
  }

  _notifyFrameListeners() {
    this._frameCount += 1;
    for (const fn of this._frameListeners) {
      try {
        fn(this._frameCount);
      } catch {
        // Keep render loop resilient
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Animation Loop
  // ---------------------------------------------------------------------------

  setBackgroundThrottle(throttled, graceFrames = 0) {
    this._backgroundThrottle = Boolean(throttled);
    this._bgGraceFrames = this._backgroundThrottle ? Math.max(0, Math.round(graceFrames || 0)) : 0;
  }

  requestBackgroundRefresh(frames = 2) {
    this._bgGraceFrames = Math.max(this._bgGraceFrames || 0, Math.max(0, Math.round(frames || 0)));
  }

  _scheduleNextFrame() {
    if (this._disposed) return;
    this._rafId = requestAnimationFrame((nowMs) => {
      if (this._disposed) return;
      // Story maps pause the globe. The same canvas hosts the foreground
      // explorer, which needs a live frame loop even with the map underneath.
      if (this._backgroundThrottle && !this._flyAnim && !this._landmarkPresentation) {
        if ((this._bgGraceFrames || 0) > 0) {
          this._bgGraceFrames -= 1;
        } else {
          this._scheduleNextFrame();
          return;
        }
      }
      this._renderFrame(nowMs);
      this._scheduleNextFrame();
    });
  }

  _updateSunUniforms(lerpRate) {
    this._recomputeTargetSunDir();
    if (lerpRate >= 1) {
      this._sunDirCurrent.copy(this._sunDirTarget);
      this._daylightBoostCurrent = this._daylightBoostTarget;
    } else {
      this._sunDirCurrent.lerp(this._sunDirTarget, lerpRate).normalize();
      this._daylightBoostCurrent +=
        (this._daylightBoostTarget - this._daylightBoostCurrent) * lerpRate;
    }

    if (this._earthUniforms) {
      this._earthUniforms.uSunDir.value.copy(this._sunDirCurrent);
      this._earthUniforms.uDaylightBoost.value = this._daylightBoostCurrent;
    }
    if (this._atmoUniforms) {
      this._atmoUniforms.uSunDir.value.copy(this._sunDirCurrent);
      this._atmoUniforms.uDaylightBoost.value = this._daylightBoostCurrent;
    }
    if (this._cloudUniforms) {
      this._cloudUniforms.uSunDir.value.copy(this._sunDirCurrent);
      this._cloudUniforms.uDaylightBoost.value = this._daylightBoostCurrent;
    }
    if (this._auroraUniforms) {
      this._auroraUniforms.uSunDir.value.copy(this._sunDirCurrent);
      this._auroraUniforms.uDaylightBoost.value = this._daylightBoostCurrent;
      this._auroraUniforms.uLensOpacity.value = this._lensOpacityCurrent;
      this._auroraUniforms.uFogStrength.value = this._fogStrengthCurrent;
    }
    if (this._auroraMesh) {
      this._auroraMesh.visible =
        this._daylightBoostCurrent < 0.86 && this._lensOpacityCurrent < 0.62;
    }

    // Sync bright museum 3-point lights for sculpted 3D landmark miniatures
    if (this._sunLight) {
      const dayT = clamp(this._daylightBoostCurrent, 0, 1);
      this._sunLight.position.copy(this._sunDirCurrent).multiplyScalar(40);
      this._sunLight.intensity = 1.45 + dayT * 0.20;
      if (this._hemiLight) {
        // Align sky hemisphere with local radial zenith so Northern & Southern monuments stay bright
        latLonToVec3Into(this.camLat, this.camLon, 1, this._hemiDirScratch).normalize();
        this._hemiLight.position.copy(this._hemiDirScratch);
        this._hemiLight.intensity = 0.90 + dayT * 0.28;
      }
      if (this._rimLight) {
        this._rimLight.position.copy(this._sunDirCurrent).multiplyScalar(-32);
        this._rimLight.position.y += 10;
        this._rimLight.intensity = 0.62 + (1 - dayT) * 0.14;
      }
    }
  }

  _renderFrame(nowMs) {
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this._lastFrameMs) / 1000));
    this._lastFrameMs = nowMs;
    const regional = !this._landmarkPresentation && this.camDist < 16 && this.lens === 'satellite';
    if (regional) {
      this.regionalImagery?.focus(this.camLat, this.camLon);
    }
    this.regionalImagery?.update(dt, regional);
    if (this._landmarkPresentation) {
      // Lighting is shared with the district even while navigation is paused.
      this._updateSunUniforms(1 - Math.exp(-5 * dt));
      this._landmarkPresentation(this.renderer, dt);
      return;
    }
    this._elapsedSec += dt;

    // Rolling FPS calculation (updated every ~500ms)
    this._fpsAccum += dt;
    this._fpsFrames += 1;
    if (this._fpsAccum >= 0.5) {
      this.fps = Math.round(this._fpsFrames / this._fpsAccum);
      this._fpsAccum = 0;
      this._fpsFrames = 0;
    }

    let cameraMoved = false;

    // 1. Parabolic Great-Circle Fly-To Animation & Inertial Glide (skipped while custom pose drives camera)
    if (!this._customCameraPose) {
      if (this._flyAnim) {
        const f = this._flyAnim;
        const rawT = clamp((nowMs - f.startMs) / f.durationMs, 0, 1);
        const ease = easeInOutCubic(rawT);

        const curVec = this._tempVec;
        if (f.omega < 1e-4) {
          curVec.copy(f.endVec);
        } else if (f.fallbackAxis) {
          curVec.copy(f.startVec).applyAxisAngle(f.fallbackAxis, f.omega * ease).normalize();
        } else {
          const sinO = Math.sin(f.omega);
          const w1 = Math.sin((1 - ease) * f.omega) / sinO;
          const w2 = Math.sin(ease * f.omega) / sinO;
          curVec.set(
            f.startVec.x * w1 + f.endVec.x * w2,
            f.startVec.y * w1 + f.endVec.y * w2,
            f.startVec.z * w1 + f.endVec.z * w2
          ).normalize();
        }

        const ll = vec3ToLatLon(curVec);
        this.camLat = clamp(ll.lat, -82, 82);
        this.camLon = wrapLon(ll.lon);

        // Parabolic mid-flight altitude climb proportional to great-circle angle
        const baseDist = f.startDist + (f.targetDist - f.startDist) * ease;
        const arcLift = Math.min(8.5, f.omega * 3.8) * Math.sin(rawT * Math.PI);
        this.camDist = clamp(baseDist + arcLift, MIN_CAM_DIST, MAX_CAM_DIST + 4);
        cameraMoved = true;

        if (rawT >= 1) {
          this.camLat = f.targetLat;
          this.camLon = f.targetLon;
          this.camDist = f.targetDist;
          this._flyAnim = null;
        }
      } else if (
        this._activePointerIds.size === 0 &&
        !this._arcballActive &&
        (this._flingCommitted || nowMs - this._lastDragMs >= 20) &&
        (Math.abs(this.velLon) > 0.02 || Math.abs(this.velLat) > 0.02)
      ) {
        // 2. Smooth framerate-independent inertial glide after drag release
        cameraMoved = this._stepInertia(dt) || cameraMoved;
      }
    }

    // 3. Smooth drawer/bottom-sheet viewport offset transition
    const offsetLerp = 1 - Math.exp(-10 * dt);
    if (
      Math.abs(this._targetViewOffsetX - this._viewOffsetX) > 0.25 ||
      Math.abs(this._targetViewOffsetY - this._viewOffsetY) > 0.25
    ) {
      this._viewOffsetX += (this._targetViewOffsetX - this._viewOffsetX) * offsetLerp;
      this._viewOffsetY += (this._targetViewOffsetY - this._viewOffsetY) * offsetLerp;
      this._applyViewOffset();
      cameraMoved = true;
    } else if (
      this._viewOffsetX !== this._targetViewOffsetX ||
      this._viewOffsetY !== this._targetViewOffsetY
    ) {
      this._viewOffsetX = this._targetViewOffsetX;
      this._viewOffsetY = this._targetViewOffsetY;
      this._applyViewOffset();
      cameraMoved = true;
    }

    // 3b. External per-frame hook (runs BEFORE camera transform & render for zero-lag sync)
    if (this._externalFrameHook) {
      try {
        this._externalFrameHook(dt, this._elapsedSec, nowMs);
      } catch (err) {
        console.error('[GlobeEngine] externalFrameHook error:', err);
      }
    }

    // Throttled GPU upload for live Fog-of-War voyage trail painting (max 10 Hz -> locked 60 FPS)
    if (this._fogDirty && this._fogTexture && nowMs - this._lastFogUploadMs >= 100) {
      this._fogTexture.needsUpdate = true;
      this._fogDirty = false;
      this._lastFogUploadMs = nowMs;
    }

    // Auto-clear any stale hover highlight & tooltip whenever camera moves without mousemove
    if (cameraMoved) {
      this.clearHover();
    }

    // 3c. Smooth oblique 3/4 aerial pitch when zoomed into countries/landmarks (never touches custom Voyage pose)
    if (!this._customCameraPose) {
      const targetTilt = this._computeTargetTiltRad();
      const tiltLerp = 1 - Math.exp(-6 * dt);
      this._tiltCurrentRad += (targetTilt - this._tiltCurrentRad) * tiltLerp;
      if (Math.abs(targetTilt - this._tiltCurrentRad) < 0.0002) {
        this._tiltCurrentRad = targetTilt;
      }
    }

    this._applyCameraTransform();

    // 4. Smooth Shader Uniform Transitions (Textures, Lenses, Fog, Sun, Clouds)
    const smoothRate = 1 - Math.exp(-6.5 * dt);
    this._hasTexturesCurrent += (this._hasTexturesTarget - this._hasTexturesCurrent) * smoothRate;
    this._hasCloudsCurrent += (this._hasCloudsTarget - this._hasCloudsCurrent) * smoothRate;
    this._lensOpacityCurrent += (this._lensOpacityTarget - this._lensOpacityCurrent) * smoothRate;
    this._fogStrengthCurrent += (this._fogStrengthTarget - this._fogStrengthCurrent) * smoothRate;
    if (Math.abs(this._fogStrengthTarget - this._fogStrengthCurrent) < 0.005) {
      this._fogStrengthCurrent = this._fogStrengthTarget;
    }

    if (this._earthUniforms) {
      this._earthUniforms.uTime.value = this._elapsedSec;
      this._earthUniforms.uHasTextures.value = this._hasTexturesCurrent;
      this._earthUniforms.uLensOpacity.value = this._lensOpacityCurrent;
      this._earthUniforms.uFogStrength.value = this._fogStrengthCurrent;
      const closeT = clamp((18.5 - this.camDist) / (18.5 - 12.8), 0, 1);
      this._earthUniforms.uCloseDetail.value = closeT * closeT * (3 - 2 * closeT);

      // Smooth ~1.25s Golden Discovery Ripple wavefront
      if (this._discoveryRipple.active) {
        const rawT = clamp(
          (nowMs - this._discoveryRipple.startMs) / this._discoveryRipple.durationMs,
          0,
          1
        );
        if (rawT >= 1) {
          this._discoveryRipple.active = false;
          this._earthUniforms.uRippleActive.value = 0;
          this._earthUniforms.uRippleProgress.value = 0;
        } else {
          this._earthUniforms.uRippleActive.value = 1;
          this._earthUniforms.uRippleProgress.value = rawT;
        }
      }
    }

    // Restrained golden stardust micro-sparkle rise paired with Discovery Ripple
    if (this._discoverySparkleState.active && this._discoverySparklePoints) {
      const spT = clamp(
        (nowMs - this._discoverySparkleState.startMs) / this._discoverySparkleState.durationMs,
        0,
        1
      );
      if (spT >= 1) {
        this._discoverySparkleState.active = false;
        this._discoverySparklePoints.visible = false;
        if (this._discoverySparkleUniforms) {
          this._discoverySparkleUniforms.uProgress.value = 0;
        }
      } else if (this._discoverySparkleUniforms) {
        this._discoverySparkleUniforms.uProgress.value = spT;
      }
    }

    // Polar Aurora Borealis/Australis shell (strictly hidden in Daylight mode & Data Lenses!)
    if (this._auroraMesh && this._auroraUniforms) {
      const auroraVisible =
        this._daylightBoostCurrent < 0.86 && this._lensOpacityCurrent < 0.62;
      this._auroraMesh.visible = auroraVisible;
      if (auroraVisible) {
        this._auroraUniforms.uTime.value = this._elapsedSec;
        this._auroraUniforms.uLensOpacity.value = this._lensOpacityCurrent;
        this._auroraUniforms.uFogStrength.value = this._fogStrengthCurrent;
      }
    }

    if (this._cloudUniforms) {
      this._cloudUniforms.uTime.value = this._elapsedSec;
      this._cloudUniforms.uHasClouds.value = this._hasCloudsCurrent;
      // Smoothly fade clouds out below camDist 15.5 -> 0.0 by 13.0 so zoomed-in terrain & states stay razor-sharp,
      // and fade cleanly to 0 as Fog-of-War activates so clouds never drift across antique parchment oceans!
      const zoomCloudT = clamp((this.camDist - 13.0) / (15.5 - 13.0), 0, 1);
      const cloudZoomFade = zoomCloudT * zoomCloudT * (3 - 2 * zoomCloudT);
      const fogCloudFade = clamp(1 - this._fogStrengthCurrent, 0, 1);
      const cloudTargetOpacity = 0.34 * (1 - this._lensOpacityCurrent) + 0.10 * this._lensOpacityCurrent;
      const baseCloudOpacity = this._voyageCloudStyle
        ? Math.max(cloudTargetOpacity * cloudZoomFade, 0.14 * (1 - this._lensOpacityCurrent * 0.55))
        : cloudTargetOpacity * cloudZoomFade;
      const finalCloudOpacity = baseCloudOpacity * fogCloudFade;
      this._cloudUniforms.uOpacity.value = finalCloudOpacity;
      if (this._cloudMesh) {
        this._cloudMesh.visible = finalCloudOpacity > 0.004 && this._hasCloudsCurrent > 0.01;
      }
    }

    if (this._starUniforms) {
      this._starUniforms.uTime.value = this._elapsedSec;
    }

    // Adaptive screen-space sizing for microstate pearl pins & rings (always crisp 15–19.5px!)
    this._currentPearlScale = this._computeAdaptivePearlScale();
    if (this._pearlUniforms) {
      this._pearlUniforms.uTime.value = this._elapsedSec;
      this._pearlUniforms.uPinScale.value = this._currentPearlScale;
    }
    // Suppress unlabelled 3D ocean-microstate dots while scanning a non-microstate country
    // (prevents orphan unlabelled Malta/Luxembourg dots on iPad Portrait scans while keeping
    // ocean microstate pearls interactive during free global/regional exploration!)
    if (this._microstatePinsMesh) {
      const showOceanPins =
        !this.selectedIso2 ||
        this.oceanMicrostates.some((m) => m.iso2 === this.selectedIso2);
      this._microstatePinsMesh.visible = showOceanPins;
    }
    if (this._hoverGroup) {
      for (const child of this._hoverGroup.children) {
        if (child.userData?.adaptiveRing) child.scale.setScalar(this._currentPearlScale);
      }
    }
    if (this._selectGroup) {
      for (const child of this._selectGroup.children) {
        if (child.userData?.adaptiveRing) child.scale.setScalar(this._currentPearlScale);
      }
    }
    if (this._comparisonBridgeGroup) {
      for (const child of this._comparisonBridgeGroup.children) {
        if (child.userData?.adaptiveRing) child.scale.setScalar(this._currentPearlScale);
      }
    }

    // 4b. Animate Admin-1 State Borders fade-in (350ms) & Sculpted 3D Miniature Landmarks
    if (this._admin1LinesMesh?.material) {
      const fadeT = clamp((nowMs - this._admin1FadeStartMs) / 350, 0, 1);
      const fadeEase = 1 - Math.pow(1 - fadeT, 3);
      const zoomVis = clamp((23.5 - this.camDist) / 3.5, 0.25, 1);
      // Province data has its own, independently simplified shoreline.
      // Keep the photographic journal to a single national outline.
      this._admin1LinesMesh.visible = !this.journalFocus || this.lens !== 'satellite';
      this._admin1LinesMesh.material.opacity = 0.48 * fadeEase * zoomVis;
    }
    if (this._landmarkPinItems.length > 0) {
      const basePinScale = this._computeLandmarkPinScale();
      this._currentLandmarkPinScale = basePinScale;
      const customPoseScale = this._customCameraPose ? 0.78 : 1.0;
      const boostLerp = 1 - Math.exp(-12 * dt);
      const nightModeFactor = clamp((0.6 - this._daylightBoostCurrent) / 0.6, 0, 1);

      for (const item of this._landmarkPinItems) {
        const isSel =
          this.selectedLandmark !== null &&
          (item.landmark === this.selectedLandmark ||
            (item.landmark.id && item.landmark.id === this.selectedLandmark.id));
        const isHov =
          this.hoveredLandmark !== null &&
          (item.landmark === this.hoveredLandmark ||
            (item.landmark.id && item.landmark.id === this.hoveredLandmark.id));

        // Staggered critically-damped spring-pop entrance (0 -> 1.14 -> 1.0 over 380ms, 55ms stagger)
        const elapsedPop = nowMs - (this._landmarksSpawnStartMs + item.staggerMs);
        // Shrink the plinth as it approaches the edge on a narrow screen.
        // Its centre remains geographically anchored while panning.
        let edgeScale = 1;
        if (this._width <= 600) {
          const point = this._silSamplePt.copy(item.group.position).project(this.camera);
          const margin = (1 - Math.abs(point.x)) * this._width * .5;
          edgeScale = smoothstep(6, 32, margin);
        }
        item.clippedAtEdge = edgeScale < .01;
        if (elapsedPop <= 0 || item.clippedAtEdge) {
          item.group.visible = false;
          continue;
        }
        item.group.visible = true;
        const popT = clamp(elapsedPop / 380, 0, 1);
        const popScale = evalLandmarkPopScale(popT);
        const popAlpha = clamp(popT * 2.2, 0, 1);

        const targetBoost = isSel ? 1.24 : isHov ? 1.14 : 1.0;
        item.currentBoost += (targetBoost - item.currentBoost) * boostLerp;
        item.group.scale.setScalar(
          basePinScale * item.compactScale * customPoseScale * item.currentBoost * Math.max(0.001, popScale) * edgeScale
        );

        // Contact AO shadow disc beneath plinth
        if (item.shadowMat) {
          item.shadowMat.opacity = (isSel ? 0.54 : 0.44) * popAlpha;
        }

        // Refined hairline kind-colored base halo ring around plinth
        const cycle = (this._elapsedSec * 0.54 + item.phaseOffset) % 1;
        const ringS = isHov || isSel ? 0.96 + cycle * 0.36 : 0.94 + cycle * 0.28;
        item.ringMesh.scale.set(ringS, ringS, ringS);
        const baseRingOp = isSel ? 0.76 : isHov ? 0.68 : this._detailIsCompact ? 0.40 : 0.48;
        item.ringMat.opacity = (1 - cycle * 0.80) * baseRingOp * popAlpha;

        // Golden selection halo ring
        item.selectedRingMesh.visible = isSel;
        if (isSel) {
          const selCycle = (this._elapsedSec * 0.78) % 1;
          const selS = 0.96 + selCycle * 0.52;
          item.selectedRingMesh.scale.set(selS, selS, selS);
          item.selRingMat.opacity = (1 - selCycle * 0.80) * 0.96 * popAlpha;
        }

        // Apple Maps-style Moonlit Night Glow modulation when on Earth's Night side
        if (item.nightMaterials.length > 0) {
          let nightGlow = 0;
          if (nightModeFactor > 0.001) {
            const sunDot = item.normal.dot(this._sunDirCurrent);
            if (sunDot < 0.12) {
              const ramp = clamp((0.12 - sunDot) / 0.32, 0, 1);
              nightGlow = nightModeFactor * ramp * ramp * (3 - 2 * ramp);
            }
          }
          const pulse = nightGlow > 0.01
            ? 0.94 + 0.06 * Math.sin(this._elapsedSec * 2.1 + item.phaseOffset * 6.283)
            : 1.0;
          const focusBoost = isSel ? 0.45 : isHov ? 0.20 : 0;
          for (let mIdx = 0; mIdx < item.nightMaterials.length; mIdx++) {
            const mat = item.nightMaterials[mIdx];
            const dayEm = mat.userData?.dayEmissive ?? 0.24;
            const nightEm = mat.userData?.nightEmissive ?? 1.90;
            mat.emissiveIntensity = dayEm + (nightEm - dayEm) * nightGlow * pulse + focusBoost;
          }
        }
      }
    }

    // 4c. Ambient Top-24 World Wonder Miniatures (visible when camDist < 24.5 & not custom pose)
    this._currentLandmarkPinScale = this._computeLandmarkPinScale();
    this._updateAmbientLandmarks();

    this._updateSunUniforms(1 - Math.exp(-4.5 * dt));

    // 5. Animate Capital Beacon (pulsing rings + zoom-adaptive scale)
    if (this._beaconGroup && this._beaconGroup.visible) {
      const beaconScale = clamp((this.camDist - GLOBE_RADIUS) / 11.5, 0.42, 1.35);
      // Keep the capital's pulse at its true coordinate, but retire the
      // vertical flare when it crosses a monument in screen space.
      const base = this._tempVec.copy(this._beaconGroup.position).project(this.camera);
      const tip = this._tempCamDir.copy(this._beaconGroup.position)
        .setLength(this._beaconGroup.position.length() + 0.95 * beaconScale).project(this.camera);
      const dx = (tip.x - base.x) * this._width;
      const dy = (tip.y - base.y) * this._height;
      const spanSq = Math.max(dx * dx + dy * dy, 1e-6);
      let obscured = this.journalFocus;
      for (const pin of this._landmarkPinItems) {
        if (!pin.group.visible) continue;
        const center = this._silProjVec.copy(pin.group.position)
          .addScaledVector(pin.normal, pin.modelTopLocalY * pin.group.scale.x * 0.45).project(this.camera);
        const x = (center.x - base.x) * this._width;
        const y = (center.y - base.y) * this._height;
        const t = clamp((x * dx + y * dy) / spanSq, 0, 1);
        // Projected NDC distances above are twice their CSS-pixel values.
        if ((x - t * dx) ** 2 + (y - t * dy) ** 2 < 48 ** 2) {
          obscured = true;
          break;
        }
      }
      this._beaconSpire.visible = this._beaconCore.visible = !obscured;
      this._beaconGroup.scale.setScalar(this.journalFocus ? 0 : beaconScale);
      if (this._spireUniforms) {
        this._spireUniforms.uTime.value = this._elapsedSec;
      }
      for (const item of this._beaconRings) {
        const cycle = (this._elapsedSec * 0.65 + item.phaseOffset) % 1;
        const s = 0.55 + cycle * 2.15;
        item.mesh.scale.set(s, s, s);
        item.mesh.material.opacity = (1 - cycle) * 0.85;
      }
    }

    // 6. Animate Growing Great-Circle 3D Luminous Tube Travel Arc & Comet Head (smooth fade below camDist 15.2!)
    if (this._travelArcState) {
      const st = this._travelArcState;
      const t = clamp((nowMs - st.startMs) / st.durationMs, 0, 1);
      const ease = easeInOutCubic(t);
      const activeSegs = Math.max(1, Math.round(ease * st.tubularSegments));
      const drawIndices = activeSegs * st.indicesPerSeg;
      st.casingGeo.setDrawRange(0, drawIndices);
      st.coreGeo.setDrawRange(0, drawIndices);

      const headPointIdx = Math.min(st.count - 1, activeSegs);
      const headIdx = headPointIdx * 3;
      st.comet.position.set(
        st.positions[headIdx],
        st.positions[headIdx + 1],
        st.positions[headIdx + 2]
      );

      // Smooth close-zoom fade-out below camDist = 17.2, completely hidden below 15.6
      // so medium-country Admin-1 views (UA, FR, JP ~15.0) never show a stray arc/comet line
      let zoomFactor;
      if (this.camDist <= 15.6) {
        zoomFactor = 0;
      } else if (this.camDist < 17.2) {
        const zt = clamp((this.camDist - 15.6) / (17.2 - 15.6), 0, 1);
        zoomFactor = zt * zt * (3 - 2 * zt);
      } else {
        zoomFactor = 1;
      }

      const showArc = zoomFactor > 0.005;
      st.casingMat.opacity = 0.82 * zoomFactor;
      st.coreMat.opacity = 0.96 * zoomFactor;
      st.casingMesh.visible = showArc;
      st.coreMesh.visible = showArc;

      // Softly fade comet head once arrival completes or when zoomed in very close
      const cometBase = t < 0.85 ? 0.95 : (1 - (t - 0.85) / 0.15) * 0.95;
      st.cometMat.opacity = cometBase * zoomFactor;
      st.comet.visible = t < 1 && zoomFactor > 0.01;
    }

    // 6b. Animate Comparison Bridge draw-in & pulsing dual capital beacons
    if (this._comparisonBridgeState) {
      const cb = this._comparisonBridgeState;
      const t = clamp((nowMs - cb.startMs) / cb.durationMs, 0, 1);
      const ease = easeInOutCubic(t);
      const activeSegs = Math.max(1, Math.round(ease * cb.tubularSegments));
      const drawIndices = activeSegs * cb.indicesPerSeg;
      cb.casingGeo.setDrawRange(0, drawIndices);
      cb.coreGeo.setDrawRange(0, drawIndices);

      const beaconScale = clamp((this.camDist - GLOBE_RADIUS) / 13.0, 0.45, 1.35);
      for (const b of cb.beacons) {
        b.group.scale.setScalar(beaconScale);
        for (const item of b.rings) {
          const cycle = (this._elapsedSec * 0.62 + item.phaseOffset) % 1;
          const s = 0.58 + cycle * 2.05;
          item.mesh.scale.set(s, s, s);
          item.mesh.material.opacity = (1 - cycle) * 0.84;
        }
      }
    }

    // 6c. Animate Expedition Route active stop beacon & directional next-leg tracer
    if (this._expeditionRouteState) {
      const ex = this._expeditionRouteState;
      if (ex.activeBeaconGroup) {
        const bScale = clamp((this.camDist - GLOBE_RADIUS) / 12.5, 0.48, 1.38);
        ex.activeBeaconGroup.scale.setScalar(bScale);
        for (const item of ex.activeRings) {
          const cycle = (this._elapsedSec * 0.68 + item.phaseOffset) % 1;
          const s = 0.6 + cycle * 2.15;
          item.mesh.scale.set(s, s, s);
          item.mesh.material.opacity = (1 - cycle) * 0.88;
        }
      }
      if (ex.activeTracer && ex.activeTracer.count > 1) {
        const tr = ex.activeTracer;
        const cycle = (this._elapsedSec * 0.42) % 1;
        const fIdx = cycle * (tr.count - 1);
        const idx0 = Math.floor(fIdx);
        const idx1 = Math.min(tr.count - 1, idx0 + 1);
        const frac = fIdx - idx0;
        const p = tr.positions;
        tr.mesh.position.set(
          p[idx0 * 3] + (p[idx1 * 3] - p[idx0 * 3]) * frac,
          p[idx0 * 3 + 1] + (p[idx1 * 3 + 1] - p[idx0 * 3 + 1]) * frac,
          p[idx0 * 3 + 2] + (p[idx1 * 3 + 2] - p[idx0 * 3 + 2]) * frac
        );
      }
    }

    // 7. Radio Spin Center Reticle Sampling
    if (this.radioSpinEnabled) {
      this._sampleReticleCountry(nowMs);
    }

    // 8. Render WebGL Frame & Notify Synced Label Engine
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }

    this._notifyFrameListeners();

    if (cameraMoved && this.onCameraChange) {
      this.onCameraChange(this.getCameraState());
    }
  }

  // ---------------------------------------------------------------------------
  // Resize, Display DPR Transitions & Clean WebGL Disposal
  // ---------------------------------------------------------------------------

  _unbindDprWatcher() {
    if (this._dprMediaQuery && this._onDprChange) {
      try {
        if (typeof this._dprMediaQuery.removeEventListener === 'function') {
          this._dprMediaQuery.removeEventListener('change', this._onDprChange);
        } else if (typeof this._dprMediaQuery.removeListener === 'function') {
          this._dprMediaQuery.removeListener(this._onDprChange);
        }
      } catch {
        // Ignore Safari legacy MediaQueryList quirks
      }
    }
    this._dprMediaQuery = null;
    this._onDprChange = null;
  }

  _bindDprWatcher() {
    this._unbindDprWatcher();
    if (this._disposed || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    try {
      const curDpr = window.devicePixelRatio || 1;
      const mq = window.matchMedia(`(resolution: ${curDpr}dppx)`);
      this._dprMediaQuery = mq;
      this._onDprChange = () => {
        if (this._disposed) return;
        this.resize();
        this._bindDprWatcher();
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', this._onDprChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(this._onDprChange);
      }
    } catch {
      // Ignore platforms without resolution media query support
    }
  }

  resize() {
    if (this._disposed || !this.renderer || !this.camera) return;
    const rect = this.containerEl?.getBoundingClientRect?.();
    const w = Math.max(1, Math.round(rect?.width || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(rect?.height || window.innerHeight || 800));
    const dpr = Math.min(window.devicePixelRatio || 1, this._landmarkPresentation ? this._landmarkPixelRatio : 2);
    const canvasDom = this.renderer.domElement;
    const targetCanvasW = Math.round(w * dpr);
    const targetCanvasH = Math.round(h * dpr);
    const canvasSynced =
      canvasDom && canvasDom.width === targetCanvasW && canvasDom.height === targetCanvasH;
    if (
      w === this._width &&
      h === this._height &&
      dpr === this._dpr &&
      this.renderer.getPixelRatio() === dpr &&
      canvasSynced
    ) {
      return;
    }

    const prevDefaultDist = this.getDefaultDistance();
    this._width = w;
    this._height = h;
    this._dpr = dpr;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this._applyViewOffset();
    this.camera.updateProjectionMatrix();

    // Auto-refit idle global view seamlessly when rotating between landscape & portrait (e.g., iPad)
    if (!this._customCameraPose && !this.selectedIso2 && !this._flyAnim && Math.abs(this.camDist - prevDefaultDist) < 1.5) {
      this.camDist = this.getDefaultDistance();
      this._applyCameraTransform();
    }

    if (this._starUniforms) {
      this._starUniforms.uPixelRatio.value = dpr;
    }
    if (this._discoverySparkleUniforms) {
      this._discoverySparkleUniforms.uPixelRatio.value = dpr;
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._unbindDprWatcher();

    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
      this._onWindowResize = null;
    }
    if (this._onWindowBlur) {
      window.removeEventListener('blur', this._onWindowBlur);
      this._onWindowBlur = null;
    }
    if (this._onVisibilityChange && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
      this._onVisibilityChange = null;
    }
    if (this._onExternalFlyTo) {
      window.removeEventListener('atlas:fly-to', this._onExternalFlyTo);
      this._onExternalFlyTo = null;
    }
    if (this._onCanvasPointerDown && this.renderer?.domElement) {
      this.renderer.domElement.removeEventListener('pointerdown', this._onCanvasPointerDown);
      this._onCanvasPointerDown = null;
    }
    if (this._onCanvasPointerMove && this.renderer?.domElement) {
      this.renderer.domElement.removeEventListener('pointermove', this._onCanvasPointerMove);
      this._onCanvasPointerMove = null;
    }
    if (this._onWindowPointerUp) {
      window.removeEventListener('pointerup', this._onWindowPointerUp);
      this._onWindowPointerUp = null;
    }
    if (this._onWindowPointerCancel) {
      window.removeEventListener('pointercancel', this._onWindowPointerCancel);
      this._onWindowPointerCancel = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    this._externalFrameHook = null;
    this._customCameraPose = null;
    this._fogTrailPoints.length = 0;
    this._fogDirty = false;
    this._frameListeners.clear();
    this.clearCountryDetail();
    for (const geo of this._ambientSharedGeos) {
      geo.dispose();
    }
    this._ambientSharedGeos = [];
    this._ambientLandmarkItems = [];
    this._ambientLandmarksGroup = null;
    this._enclaveCalloutOverrides.clear();
    this.clearComparisonBridge();
    this.clearExpeditionRoute();
    this._discoveryRipple.active = false;
    this._discoverySparkleState.active = false;

    // Dispose cached per-country border geometries
    for (const geo of this._countryBorderGeoCache.values()) {
      geo.dispose();
    }
    this._countryBorderGeoCache.clear();

    // Dispose scene objects (skipping pooled sharedAsset geometries & materials)
    if (this.scene) {
      this.scene.traverse((obj) => {
        if (obj.geometry && !obj.userData?.sharedAsset && !obj.geometry.userData?.sharedAsset) {
          obj.geometry.dispose();
        }
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => {
              if (m && !m.userData?.sharedAsset) m.dispose();
            });
          } else if (!obj.material.userData?.sharedAsset) {
            obj.material.dispose();
          }
        }
      });
      this.scene.clear();
    }

    // Dispose textures
    for (const tex of this._placeholderTextures) tex.dispose();
    this.regionalImagery?.dispose();
    for (const tex of this._loadedTextures) tex.dispose();
    this._placeholderTextures = [];
    this._loadedTextures = [];
    this._day2kTexture = null;
    this._lensTexture?.dispose();
    this._fogTexture?.dispose();
    this._landmarkShadowTex?.dispose();
    this._landmarkShadowTex = null;

    // Dispose WebGL renderer & remove canvas
    if (this.renderer) {
      this.renderer.dispose();
      const dom = this.renderer.domElement;
      if (dom && dom.parentNode) {
        dom.parentNode.removeChild(dom);
      }
      this.renderer = null;
    }
  }
}

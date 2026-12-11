import * as THREE from 'three';
import {
  EARTH_VERT,
  EARTH_FRAG,
  ATMO_VERT,
  ATMO_FRAG,
  CLOUD_VERT,
  CLOUD_FRAG,
  computeSunDirection
} from './earth-shaders.js';

export const GLOBE_RADIUS = 10;

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const EARTH_MEAN_RADIUS_KM = 6371;

const MIN_CAM_DIST = 12.4;
const MAX_CAM_DIST = 34.0;
const DEFAULT_CAM_LAT = 20;
const DEFAULT_CAM_LON = 18;
const DEFAULT_CAM_DIST = 24.2;

const BORDER_RADIUS = GLOBE_RADIUS + 0.016;
const HOVER_BORDER_RADIUS = GLOBE_RADIUS + 0.032;
const SELECT_INNER_RADIUS = GLOBE_RADIUS + 0.036;
const SELECT_OUTER_RADIUS = GLOBE_RADIUS + 0.058;
const MICROSTATE_PIN_RADIUS = GLOBE_RADIUS + 0.034;
const CLOUD_RADIUS = GLOBE_RADIUS + 0.08;
const ATMO_RADIUS = GLOBE_RADIUS + 0.65;

const UP_VEC = new THREE.Vector3(0, 1, 0);

/**
 * Canonical spherical-to-Cartesian transform (100% consistent across shaders, borders, picking & labels).
 */
export function latLonToVec3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return new THREE.Vector3(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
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

const LANGUAGE_PALETTE = [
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
    description: 'Sovereign nations shaded in harmonious National Geographic cartographic tones.',
    legend: [
      { id: 'sovereign', label: 'Sovereign Nations', name: 'Sovereign Nations', color: '#d7b278' },
      { id: 'neighbors', label: 'Adjacent Territories', name: 'Adjacent Territories', color: '#7ea88f' },
      { id: 'maritime', label: 'Island & Microstate Pins', name: 'Island & Microstate Pins', color: '#78b4af' }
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
    description: 'Twenty-four 15° longitudinal UTC bands with Prime Meridian & International Date Line.',
    legend: [
      { id: 'utc-west', label: 'Western Hemisphere (UTC−12 to −1)', name: 'Western Hemisphere (UTC−12 to −1)', color: '#5c8fb8' },
      { id: 'utc-zero', label: 'Prime Meridian (UTC 0)', name: 'Prime Meridian (UTC 0)', color: '#e0b354' },
      { id: 'utc-east', label: 'Eastern Hemisphere (UTC+1 to +12)', name: 'Eastern Hemisphere (UTC+1 to +12)', color: '#5ba89e' },
      { id: 'idl', label: 'International Date Line (±180°)', name: 'International Date Line (±180°)', color: '#d47c6a' }
    ]
  }
};

// =============================================================================
// Geometry, Color & Spherical Helpers
// =============================================================================

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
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

function resolveLanguageColor(rawFamily) {
  const f = String(rawFamily || '').toLowerCase();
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
  return LANGUAGE_PALETTE[13].color;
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
  varying vec3 vColor;
  varying float vTwinkle;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vColor = color;
    vTwinkle = 0.78 + 0.22 * sin(uTime * 1.4 + aPhase);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (210.0 / max(-mvPos.z, 1.0)), 1.2, 6.5);
  }
`;

const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = exp(-d * d * 26.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.42;
    float alpha = (core + halo) * vTwinkle;
    gl_FragColor = vec4(vColor * (1.0 + core * 0.45), alpha);
  }
`;

const PEARL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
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
   *   onReticleCountry?: (country: object|null) => void,
   *   onCameraChange?: (state: object) => void
   * }} [options]
   */
  constructor(containerEl, options = {}) {
    this.containerEl = containerEl;
    this.onSelectCountry = options.onSelectCountry || null;
    this.onHoverCountry = options.onHoverCountry || null;
    this.onReticleCountry = options.onReticleCountry || null;
    this.onCameraChange = options.onCameraChange || null;

    // Normalize countries list & lookup map
    const rawCountries = Array.isArray(options.countries)
      ? options.countries
      : Object.values(options.countries || {});

    this.countries = [];
    this.countryByIso = new Map();
    this.microstates = [];

    for (const raw of rawCountries) {
      if (!raw) continue;
      const iso2 = String(raw.iso2 || raw.code || raw.cca2 || raw.id || '').toUpperCase();
      if (!iso2) continue;

      const lat = Number(raw.lat ?? raw.centroidLat ?? raw.labelLat ?? 0);
      const lon = Number(raw.lon ?? raw.lng ?? raw.centroidLon ?? raw.labelLon ?? 0);
      const area = Number(raw.area ?? raw.areaKm2 ?? 10000);
      const isMicrostate = Boolean(raw.isMicrostate || (area > 0 && area < 4500));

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
        colorIndex: Number.isFinite(Number(raw.colorIndex))
          ? Math.abs(Math.floor(Number(raw.colorIndex))) % POLITICAL_PALETTE.length
          : hashString(iso2) % POLITICAL_PALETTE.length,
        biome: String(raw.biome || raw.primaryBiome || 'temperate').toLowerCase(),
        languageFamily: raw.languageFamily || raw.langFamily || raw.language?.family || 'Other',
        musicRegion: raw.musicRegion || raw.music?.region || 'celtic_western_europe'
      };

      this.countries.push(entry);
      this.countryByIso.set(iso2, entry);
      if (isMicrostate) {
        this.microstates.push(entry);
      }
    }

    // Normalize Natural Earth polygon geometry
    this.geoByIso = new Map();
    this.geoList = [];
    this._normalizeGeoData(options.geoData);

    // Camera spherical orbit state
    this.camLat = DEFAULT_CAM_LAT;
    this.camLon = DEFAULT_CAM_LON;
    this.camDist = DEFAULT_CAM_DIST;
    this.velLat = 0;
    this.velLon = 0;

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

    // Selection & hover state
    this.selectedIso2 = null;
    this.hoveredIso2 = null;
    this._countryBorderGeoCache = new Map();

    // Radio Spin reticle tracking
    this.radioSpinEnabled = false;
    this._lastReticleIso2 = null;
    this._lastReticleCheckMs = 0;

    // Travel & quest arc animation state
    this._travelArcState = null;

    // Texture fade-in state
    this._texturesLoadedCount = 0;
    this._hasTexturesCurrent = 0;
    this._hasTexturesTarget = 0;
    this._hasCloudsTarget = 0;
    this._hasCloudsCurrent = 0;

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
    this.raycaster = new THREE.Raycaster();
    this._pickSphere = null;
    this._earthMesh = null;
    this._earthUniforms = null;
    this._cloudMesh = null;
    this._cloudUniforms = null;
    this._atmoMesh = null;
    this._atmoUniforms = null;
    this._starPoints = null;
    this._starUniforms = null;
    this._bordersMesh = null;
    this._microstatePinsMesh = null;
    this._pearlUniforms = null;
    this._hoverGroup = null;
    this._selectGroup = null;
    this._beaconGroup = null;
    this._beaconRings = [];
    this._spireUniforms = null;
    this._travelArcGroup = null;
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
    this._disposed = false;
    this._initialized = false;
    this._width = 1;
    this._height = 1;
    this._placeholderTextures = [];
    this._loadedTextures = [];
    this._tempVec = new THREE.Vector3();
    this._tempCamDir = new THREE.Vector3();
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

      const geoRecord = {
        iso2,
        polygons: analyzedPolys,
        primaryPoly,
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this._width, this._height, false);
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

    // Scene & Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, this._width / this._height, 0.25, 420);
    this._applyCameraTransform();

    // Dynamic Canvas Textures for Data Lenses (2048x1024) & Fog-of-War (1024x512)
    this._initDynamicCanvases();

    // Build visual scene layers
    this._buildStarfield();
    this._buildEarthAndAtmosphere();
    this._buildCountryBorders();
    this._buildMicrostatePins();
    this._buildDynamicOverlayGroups();
    this._buildCapitalBeacon();

    // Invisible picking sphere (exact GLOBE_RADIUS)
    const pickGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 48, 32);
    const pickMat = new THREE.MeshBasicMaterial({ visible: false });
    this._pickSphere = new THREE.Mesh(pickGeo, pickMat);
    this.scene.add(this._pickSphere);

    // Kick off non-blocking NASA texture loading
    this._loadEarthTextures();

    // Responsive Resize handling
    this._onWindowResize = () => this.resize();
    window.addEventListener('resize', this._onWindowResize);
    if (typeof ResizeObserver !== 'undefined' && this.containerEl) {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.containerEl);
    }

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
    this._lensTexture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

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
  }

  _buildStarfield() {
    const TOTAL_STARS = 2600;
    const MILKY_WAY_COUNT = 720;
    const positions = new Float32Array(TOTAL_STARS * 3);
    const colors = new Float32Array(TOTAL_STARS * 3);
    const sizes = new Float32Array(TOTAL_STARS);
    const phases = new Float32Array(TOTAL_STARS);

    // Deterministic LCG PRNG for crisp reproducible starfield
    let seed = 133742;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const starPalette = [
      new THREE.Color('#cadcff'), // O/B blue-white
      new THREE.Color('#eef4ff'), // A white
      new THREE.Color('#fff9ed'), // F/G warm white
      new THREE.Color('#ffe5be'), // K soft gold
      new THREE.Color('#ffd0a6')  // M pale amber
    ];

    // Tilted galactic plane matrix for subtle Milky Way band
    const galacticEuler = new THREE.Euler(0.62, 0.35, -0.48);
    const v = new THREE.Vector3();

    for (let i = 0; i < TOTAL_STARS; i++) {
      const r = 125 + rand() * 58;
      if (i < MILKY_WAY_COUNT) {
        // Concentrate along galactic plane with Gaussian-like latitude spread
        const lon = rand() * Math.PI * 2;
        const spread = (rand() + rand() + rand() - 1.5) * 0.24;
        const cosB = Math.cos(spread);
        v.set(Math.cos(lon) * cosB * r, Math.sin(spread) * r, Math.sin(lon) * cosB * r);
        v.applyEuler(galacticEuler);
        sizes[i] = 0.8 + Math.pow(rand(), 2.2) * 1.9;
      } else {
        // Uniform spherical distribution
        const u = rand() * 2 - 1;
        const theta = rand() * Math.PI * 2;
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        v.set(s * Math.cos(theta) * r, u * r, s * Math.sin(theta) * r);
        sizes[i] = 1.0 + Math.pow(rand(), 2.8) * 3.1;
      }

      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;

      const tint = starPalette[Math.floor(rand() * starPalette.length)];
      const brightness = i < MILKY_WAY_COUNT ? 0.35 + rand() * 0.45 : 0.48 + rand() * 0.52;
      colors[i * 3] = tint.r * brightness;
      colors[i * 3 + 1] = tint.g * brightness;
      colors[i * 3 + 2] = tint.b * brightness;
      phases[i] = rand() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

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
      blending: THREE.AdditiveBlending
    });

    this._starPoints = new THREE.Points(geo, mat);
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

    // Earth Sphere (128x64)
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 128, 64);
    this._earthUniforms = {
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
      uHasTextures: { value: 0 }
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

    loadSafe('assets/textures/earth_day.jpg', true, (tex) => {
      this._earthUniforms.uDayMap.value = tex;
      this._hasTexturesTarget = 1;
    });
    loadSafe('assets/textures/earth_night.jpg', true, (tex) => {
      this._earthUniforms.uNightMap.value = tex;
    });
    loadSafe('assets/textures/earth_specular.jpg', false, (tex) => {
      this._earthUniforms.uSpecMap.value = tex;
    });
    loadSafe('assets/textures/earth_normal.jpg', false, (tex) => {
      this._earthUniforms.uNormalMap.value = tex;
    });
    loadSafe('assets/textures/earth_clouds.png', false, (tex) => {
      this._cloudUniforms.uCloudMap.value = tex;
      this._hasCloudsTarget = 1;
    });
  }

  _buildCountryBorders() {
    const coords = [];
    for (const geoRec of this.geoList) {
      appendPolygonsToSegments(geoRec.polygons, BORDER_RADIUS, coords);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });

    this._bordersMesh = new THREE.LineSegments(geo, mat);
    this._bordersMesh.renderOrder = 2;
    this.scene.add(this._bordersMesh);
  }

  _buildMicrostatePins() {
    if (this.microstates.length === 0) return;

    const pinGeo = new THREE.PlaneGeometry(0.24, 0.24);
    this._pearlUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0.92 }
    };
    const pinMat = new THREE.ShaderMaterial({
      vertexShader: PEARL_VERT,
      fragmentShader: PEARL_FRAG,
      uniforms: this._pearlUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.InstancedMesh(pinGeo, pinMat, this.microstates.length);
    const dummy = new THREE.Object3D();
    const pos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    for (let i = 0; i < this.microstates.length; i++) {
      const c = this.microstates[i];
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
    this._hoverGroup = new THREE.Group();
    this._hoverGroup.renderOrder = 4;
    this.scene.add(this._hoverGroup);

    this._selectGroup = new THREE.Group();
    this._selectGroup.renderOrder = 4;
    this.scene.add(this._selectGroup);

    this._travelArcGroup = new THREE.Group();
    this._travelArcGroup.renderOrder = 5;
    this.scene.add(this._travelArcGroup);

    this._borderHopGroup = new THREE.Group();
    this._borderHopGroup.renderOrder = 5;
    this.scene.add(this._borderHopGroup);

    this._constellationGroup = new THREE.Group();
    this._constellationGroup.renderOrder = 5;
    this.scene.add(this._constellationGroup);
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
      if (child.geometry && !preserveCachedGeos) {
        child.geometry.dispose();
      }
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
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
    if (c && (c.isMicrostate || !borderGeo)) {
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
      this._hoverGroup.add(ring);
    }
  }

  _updateSelectVisual(iso2) {
    if (!this._selectGroup) return;
    // Dispose any non-cached rings before clearing
    for (const child of this._selectGroup.children) {
      if (child.userData?.ownGeo && child.geometry) child.geometry.dispose();
    }
    this._clearGroup(this._selectGroup, true);

    if (!iso2) {
      if (this._beaconGroup) this._beaconGroup.visible = false;
      return;
    }

    // Layered glowing gold-cyan extruded border crown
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

    const outerGeo = this._getCountryBorderGeo(iso2, SELECT_OUTER_RADIUS);
    if (outerGeo) {
      const outerMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      this._selectGroup.add(new THREE.LineSegments(outerGeo, outerMat));
    }

    const c = this.countryByIso.get(iso2);
    if (c) {
      if (c.isMicrostate || !innerGeo) {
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
    if (!fromIso2 || !toIso2 || fromIso2 === toIso2) return;

    const c1 = this.countryByIso.get(fromIso2);
    const c2 = this.countryByIso.get(toIso2);
    if (!c1 || !c2) return;

    const angDistRad = angularDistanceDeg(c1.lat, c1.lon, c2.lat, c2.lon) * DEG2RAD;
    const lift = Math.min(3.5, 0.35 + angDistRad * 1.45);
    const { geo, positions, count } = this._buildGeodesicArcGeometry(
      c1.lat,
      c1.lon,
      c2.lat,
      c2.lon,
      lift,
      72,
      '#38bdf8',
      '#fde047'
    );
    geo.setDrawRange(0, 2);

    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });
    const line = new THREE.Line(geo, mat);
    this._travelArcGroup.add(line);

    // Luminous comet head riding along the leading edge of the travel arc
    const cometGeo = new THREE.SphereGeometry(0.085, 12, 10);
    const cometMat = new THREE.MeshBasicMaterial({
      color: 0xfef9c3,
      transparent: true,
      opacity: 0.95
    });
    const comet = new THREE.Mesh(cometGeo, cometMat);
    comet.position.set(positions[0], positions[1], positions[2]);
    this._travelArcGroup.add(comet);

    this._travelArcState = {
      geo,
      mat,
      positions,
      count,
      comet,
      cometMat,
      startMs: performance.now(),
      durationMs: 950
    };
  }

  // ---------------------------------------------------------------------------
  // Public Interaction & Selection API
  // ---------------------------------------------------------------------------

  /**
   * Accurate spherical raycast picking with microstate pin priority & archipelago tolerance.
   * @param {number} clientX
   * @param {number} clientY
   * @returns {string|null} ISO-2 code or null
   */
  pickAtScreen(clientX, clientY) {
    if (!this.camera || !this._pickSphere || !this.containerEl) return null;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;

    const rect = this.containerEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    if (ndcX < -1.02 || ndcX > 1.02 || ndcY < -1.02 || ndcY > 1.02) return null;

    // Ensure camera world/projection matrices reflect current state (including setViewOffset)
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera);

    const hits = this.raycaster.intersectObject(this._pickSphere, false);
    if (!hits || hits.length === 0) return null;

    const { lat, lon } = vec3ToLatLon(hits[0].point);
    return this._pickCountryAtLatLon(lat, lon);
  }

  _pickCountryAtLatLon(lat, lon) {
    // 1. Evaluate microstate pin hit zone (altitude-adaptive)
    const microThreshDeg = Math.max(1.2, (this.camDist - GLOBE_RADIUS) * 0.14);
    // Tight pearl-pin radius when overriding an enclosing/adjacent landmass (e.g. Vatican/San Marino inside Italy, Singapore beside Malaysia)
    const directPinThreshDeg = Math.min(
      0.65,
      Math.max(0.38, (this.camDist - GLOBE_RADIUS) * 0.045)
    );

    let nearestMicro = null;
    let nearestMicroDist = Infinity;
    for (const m of this.microstates) {
      const d = angularDistanceDeg(lat, lon, m.lat, m.lon);
      if (d < nearestMicroDist) {
        nearestMicroDist = d;
        nearestMicro = m;
      }
    }

    // Direct tap on or immediately adjacent to a microstate pearl always wins (e.g. Singapore, Vatican, Monaco)
    if (nearestMicro && nearestMicroDist <= directPinThreshDeg) {
      return nearestMicro.iso2;
    }

    // 2. BBox-filtered spherical point-in-polygon against Natural Earth polygons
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

    if (matchedIso) return matchedIso;

    // 3. Not inside any large landmass polygon: broader microstate hit zone (ideal for Maldives, Malta, Fiji, Seychelles)
    if (nearestMicro && nearestMicroDist <= microThreshDeg) {
      return nearestMicro.iso2;
    }

    // 4. Coastline / Archipelago snap fallback (within 1.6°) so island nations (JP, PH, GR, ID, IS) never feel finicky
    const SNAP_DEG = 1.6;
    let bestSnapIso = null;
    let bestSnapDist = SNAP_DEG;

    for (const geoRec of this.geoList) {
      let inExpandedBBox = false;
      for (const poly of geoRec.polygons) {
        if (lat < poly.minLat - SNAP_DEG || lat > poly.maxLat + SNAP_DEG) continue;
        if (!poly.isPolarCap && poly.lonSpan < 340) {
          const dLon = Math.abs(wrapDeltaLon(lon, poly.centerLon));
          if (dLon > poly.lonSpan * 0.5 + SNAP_DEG + 1.0) continue;
        }
        inExpandedBBox = true;

        // Fast vertex distance check along outer ring
        const pts = poly.rings[0].pts;
        const step = pts.length > 180 ? 2 : 1;
        for (let i = 0; i < pts.length; i += step) {
          const d = angularDistanceDeg(lat, lon, pts[i][1], pts[i][0]);
          if (d < bestSnapDist) {
            bestSnapDist = d;
            bestSnapIso = geoRec.iso2;
          }
        }
      }

      if (inExpandedBBox) {
        const c = this.countryByIso.get(geoRec.iso2);
        if (c) {
          const cd = angularDistanceDeg(lat, lon, c.lat, c.lon);
          if (cd < bestSnapDist) {
            bestSnapDist = cd;
            bestSnapIso = geoRec.iso2;
          }
        }
      }
    }

    return bestSnapIso;
  }

  hoverAtScreen(clientX, clientY) {
    if (clientX == null || clientY == null) {
      if (this.hoveredIso2 !== null) {
        this.hoveredIso2 = null;
        this._updateHoverVisual(null);
      }
      this.onHoverCountry?.(null, null, null);
      return null;
    }

    const iso2 = this.pickAtScreen(clientX, clientY);
    if (iso2 !== this.hoveredIso2) {
      this.hoveredIso2 = iso2;
      this._updateHoverVisual(iso2);
    }
    const country = iso2 ? this.countryByIso.get(iso2) || null : null;
    this.onHoverCountry?.(country, clientX, clientY);
    return country;
  }

  selectCountry(iso2, { fly = true, prevIso2 = null } = {}) {
    const code = iso2 ? String(iso2).toUpperCase() : null;
    if (!code || !this.countryByIso.has(code)) {
      this.clearSelection();
      return;
    }

    const previous = prevIso2 ? String(prevIso2).toUpperCase() : this.selectedIso2;
    this.selectedIso2 = code;
    if (this.hoveredIso2 === code) {
      this._updateHoverVisual(null);
    }
    this._updateSelectVisual(code);

    if (previous && previous !== code) {
      this._spawnTravelArc(previous, code);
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
    this._clearGroup(this._travelArcGroup);
    this._travelArcState = null;
  }

  _computeSmartFramingDist(iso2, country) {
    const geoRec = this.geoByIso.get(iso2);
    if (country?.isMicrostate || (country?.area && country.area < 4500)) {
      return 14.3;
    }
    if (geoRec?.primaryPoly) {
      const p = geoRec.primaryPoly;
      const cosLat = Math.max(0.25, Math.cos(p.centerLat * DEG2RAD));
      const effSpan = Math.max(p.latSpan, Math.min(90, p.lonSpan * cosLat));
      // Smoothly map angular span (1° -> 14.4, 10° -> 17.8, 35° -> 23.0, 60°+ -> 25.0)
      return clamp(13.8 + Math.pow(effSpan, 0.72) * 0.62, 14.2, 25.2);
    }
    const area = country?.area || 100000;
    return clamp(13.6 + Math.log10(Math.max(100, area)) * 1.65, 14.4, 24.5);
  }

  // ---------------------------------------------------------------------------
  // Camera Movement, Cinematic Parabolic Fly-To & Projection
  // ---------------------------------------------------------------------------

  flyToLatLon(lat, lon, targetDist = 19, { durationMs = 1150 } = {}) {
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
    this._flyAnim = null;
    this.velLat = 0;
    this.velLon = 0;
    this.camLat = clamp(Number(lat) || 0, -82, 82);
    this.camLon = wrapLon(Number(lon) || 0);
    this.camDist = clamp(Number(targetDist) || 22, MIN_CAM_DIST, MAX_CAM_DIST);

    // Snap viewport offset immediately so immediate projection/picking is exact
    this._viewOffsetX = this._targetViewOffsetX;
    this._viewOffsetY = this._targetViewOffsetY;
    this._applyViewOffset();
    this._applyCameraTransform();

    if (this.renderer && this.scene && this.camera) {
      this._updateSunUniforms(1);
      this.renderer.render(this.scene, this.camera);
      this._notifyFrameListeners();
    }
  }

  /**
   * Project geographic (lat, lon) on the Earth surface to container-relative CSS pixel coords.
   * Respects active camera.setViewOffset automatically via camera.projectionMatrix.
   */
  projectLatLon(lat, lon) {
    if (!this.camera) return { x: 0, y: 0, visible: false };
    const worldPt = latLonToVec3(lat, lon, GLOBE_RADIUS);
    const normal = this._tempVec.copy(worldPt).normalize();
    const toCam = this._tempCamDir.copy(this.camera.position).sub(worldPt).normalize();
    const visible = normal.dot(toCam) > 0.05;

    const projected = worldPt.project(this.camera);
    const x = (projected.x * 0.5 + 0.5) * this._width;
    const y = (-projected.y * 0.5 + 0.5) * this._height;
    return { x, y, visible: visible && projected.z <= 1.0 };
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

  _applyCameraTransform() {
    if (!this.camera) return;
    const pos = latLonToVec3(this.camLat, this.camLon, this.camDist);
    this.camera.position.copy(pos);
    this.camera.up.copy(UP_VEC);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld(true);
  }

  applyDragDelta(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    this._flyAnim = null;

    // Altitude-scaled rotation sensitivity: silky precision when close, breezy spin when global
    const altFactor = Math.max(0.16, (this.camDist - GLOBE_RADIUS) / 14);
    const degPerPx = 0.24 * altFactor;

    const dLon = -dx * degPerPx;
    const dLat = dy * degPerPx;

    this.camLon = wrapLon(this.camLon + dLon);
    this.camLat = clamp(this.camLat + dLat, -82, 82);

    // Smooth inertial velocity tracking (degrees per second)
    this.velLon = this.velLon * 0.45 + dLon * 34;
    this.velLat = this.velLat * 0.45 + dLat * 34;
  }

  applyPinchScale(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    this._flyAnim = null;
    this.camDist = clamp(this.camDist * ratio, MIN_CAM_DIST, MAX_CAM_DIST);
  }

  applyWheelDelta(dy) {
    if (!Number.isFinite(dy) || dy === 0) return;
    this._flyAnim = null;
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
    this.flyToLatLon(DEFAULT_CAM_LAT, DEFAULT_CAM_LON, DEFAULT_CAM_DIST, { durationMs: 900 });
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

    // Adapt border contrast cleanly for satellite vs thematic cartographic lenses
    if (this._bordersMesh?.material) {
      if (id === 'satellite') {
        this._bordersMesh.material.color.setHex(0xdbeafe);
        this._bordersMesh.material.opacity = 0.36;
      } else if (id === 'timezones') {
        this._bordersMesh.material.color.setHex(0xe2e8f0);
        this._bordersMesh.material.opacity = 0.48;
      } else {
        this._bordersMesh.material.color.setHex(0x0f172a);
        this._bordersMesh.material.opacity = 0.56;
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
    // 24 longitudinal 15° UTC bands centered on multiples of 15° (-180..+180)
    const bandW = W / 24;
    const halfBand = bandW * 0.5;

    for (let offset = -12; offset <= 12; offset++) {
      const centerLon = offset * 15;
      const xCenter = ((centerLon + 180) / 360) * W;
      const xStart = xCenter - halfBand;

      let fill;
      if (offset === 0) {
        fill = 'rgba(224, 179, 84, 0.42)'; // Prime Meridian warm gold highlight
      } else if (offset === -12 || offset === 12) {
        fill = 'rgba(212, 124, 106, 0.36)'; // International Date Line coral tint
      } else if (offset < 0) {
        fill = Math.abs(offset) % 2 === 0
          ? 'rgba(72, 128, 178, 0.38)'
          : 'rgba(102, 152, 198, 0.24)';
      } else {
        fill = offset % 2 === 0
          ? 'rgba(68, 154, 146, 0.38)'
          : 'rgba(104, 180, 168, 0.24)';
      }

      ctx.fillStyle = fill;
      ctx.fillRect(xStart, 0, bandW, H);

      // Subtle meridian divider line at zone boundaries
      ctx.strokeStyle =
        offset === 0
          ? 'rgba(254, 240, 138, 0.65)'
          : 'rgba(226, 232, 240, 0.24)';
      ctx.lineWidth = offset === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(xStart, 0);
      ctx.lineTo(xStart, H);
      ctx.stroke();

      // Paint crisp UTC band labels at three latitude rows (Equator & ±40°)
      if (offset > -12 && offset <= 12) {
        const label = offset === 0 ? 'UTC 0' : offset > 0 ? `UTC+${offset}` : `UTC${offset}`;
        ctx.font = '600 13px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = offset === 0 ? 'rgba(254, 243, 199, 0.92)' : 'rgba(241, 245, 249, 0.78)';
        const rows = [0.28 * H, 0.5 * H, 0.72 * H];
        for (const ry of rows) {
          ctx.fillText(label, xCenter, ry);
        }
      }
    }

    // Subtle Equatorial & Tropical dashed reference parallels
    ctx.save();
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.26)';
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.5);
    ctx.lineTo(W, H * 0.5);
    ctx.stroke();
    ctx.restore();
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
    this._fogTexture.needsUpdate = true;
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
      const lift = clamp(0.35 + angRad * 1.35, 0.35, 3.1);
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

  setRadioSpinEnabled(enabled) {
    this.radioSpinEnabled = Boolean(enabled);
    if (!this.radioSpinEnabled) {
      this._lastReticleIso2 = null;
    } else {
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
      fps: this.fps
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

  _scheduleNextFrame() {
    if (this._disposed) return;
    this._rafId = requestAnimationFrame((nowMs) => {
      if (this._disposed) return;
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
  }

  _renderFrame(nowMs) {
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this._lastFrameMs) / 1000));
    this._lastFrameMs = nowMs;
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

    // 1. Parabolic Great-Circle Fly-To Animation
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
    } else if (Math.abs(this.velLon) > 0.02 || Math.abs(this.velLat) > 0.02) {
      // 2. Smooth inertial glide after drag release
      this.camLon = wrapLon(this.camLon + this.velLon * dt);
      this.camLat = clamp(this.camLat + this.velLat * dt, -82, 82);
      const decay = Math.pow(0.015, dt);
      this.velLon *= decay;
      this.velLat *= decay;
      if (Math.abs(this.velLon) < 0.02) this.velLon = 0;
      if (Math.abs(this.velLat) < 0.02) this.velLat = 0;
      cameraMoved = true;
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

    this._applyCameraTransform();

    // 4. Smooth Shader Uniform Transitions (Textures, Lenses, Fog, Sun, Clouds)
    const smoothRate = 1 - Math.exp(-6.5 * dt);
    this._hasTexturesCurrent += (this._hasTexturesTarget - this._hasTexturesCurrent) * smoothRate;
    this._hasCloudsCurrent += (this._hasCloudsTarget - this._hasCloudsCurrent) * smoothRate;
    this._lensOpacityCurrent += (this._lensOpacityTarget - this._lensOpacityCurrent) * smoothRate;
    this._fogStrengthCurrent += (this._fogStrengthTarget - this._fogStrengthCurrent) * smoothRate;

    if (this._earthUniforms) {
      this._earthUniforms.uHasTextures.value = this._hasTexturesCurrent;
      this._earthUniforms.uLensOpacity.value = this._lensOpacityCurrent;
      this._earthUniforms.uFogStrength.value = this._fogStrengthCurrent;
    }

    if (this._cloudUniforms) {
      this._cloudUniforms.uTime.value = this._elapsedSec;
      this._cloudUniforms.uHasClouds.value = this._hasCloudsCurrent;
      // Subtle 0.34 clouds in Satellite mode, fading cleanly down to 0.10 in Data Lens modes
      const cloudTargetOpacity = 0.34 * (1 - this._lensOpacityCurrent) + 0.10 * this._lensOpacityCurrent;
      this._cloudUniforms.uOpacity.value = cloudTargetOpacity * (1 - this._fogStrengthCurrent * 0.45);
    }

    if (this._starUniforms) {
      this._starUniforms.uTime.value = this._elapsedSec;
    }

    if (this._pearlUniforms) {
      this._pearlUniforms.uTime.value = this._elapsedSec;
    }

    this._updateSunUniforms(1 - Math.exp(-4.5 * dt));

    // 5. Animate Capital Beacon (pulsing rings + zoom-adaptive scale)
    if (this._beaconGroup && this._beaconGroup.visible) {
      const beaconScale = clamp((this.camDist - GLOBE_RADIUS) / 11.5, 0.42, 1.35);
      this._beaconGroup.scale.setScalar(beaconScale);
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

    // 6. Animate Growing Great-Circle Travel Arc & Comet Head
    if (this._travelArcState) {
      const st = this._travelArcState;
      const t = clamp((nowMs - st.startMs) / st.durationMs, 0, 1);
      const ease = easeInOutCubic(t);
      const drawCount = Math.max(2, Math.round(ease * st.count));
      st.geo.setDrawRange(0, drawCount);
      const headIdx = Math.min(st.count - 1, drawCount - 1) * 3;
      st.comet.position.set(
        st.positions[headIdx],
        st.positions[headIdx + 1],
        st.positions[headIdx + 2]
      );
      // Softly fade comet head once arrival completes while keeping the luminous arc visible
      st.cometMat.opacity = t < 0.85 ? 0.95 : (1 - (t - 0.85) / 0.15) * 0.95;
      st.comet.visible = t < 1;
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
  // Resize & Clean WebGL Disposal
  // ---------------------------------------------------------------------------

  resize() {
    if (this._disposed || !this.renderer || !this.camera) return;
    const rect = this.containerEl?.getBoundingClientRect?.();
    const w = Math.max(1, Math.round(rect?.width || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(rect?.height || window.innerHeight || 800));
    if (w === this._width && h === this._height) return;

    this._width = w;
    this._height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this._applyViewOffset();
    this.camera.updateProjectionMatrix();

    if (this._starUniforms) {
      this._starUniforms.uPixelRatio.value = dpr;
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
      this._onWindowResize = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    this._frameListeners.clear();

    // Dispose cached per-country border geometries
    for (const geo of this._countryBorderGeoCache.values()) {
      geo.dispose();
    }
    this._countryBorderGeoCache.clear();

    // Dispose scene objects
    if (this.scene) {
      this.scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      this.scene.clear();
    }

    // Dispose textures
    for (const tex of this._placeholderTextures) tex.dispose();
    for (const tex of this._loadedTextures) tex.dispose();
    this._placeholderTextures = [];
    this._loadedTextures = [];
    this._lensTexture?.dispose();
    this._fogTexture?.dispose();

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

#!/usr/bin/env node
// Living World Atlas — Offline Data Pipeline (`scripts/prepare-data.js`)
// Merges world-countries + Natural Earth 50m (world-atlas) + country-flag-icons +
// Wikimedia/NASA photo manifest + src/data/cultural-db.js into:
//   - dist/data/countries.json
//   - dist/data/world-geo.json
//   - dist/data/flags.json
//   - dist/data/admin1-index.json
// And runs a strict automated integrity & geometric verification suite.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as topojson from 'topojson-client';
import worldCountries from 'world-countries';
import {
  BIOME_META,
  MUSIC_REGION_META,
  VALID_SCALES,
  INSTRUMENT_CATALOG,
  LANGUAGE_GREETINGS,
  SUBREGION_PROFILES,
  COUNTRY_BASELINE,
  COUNTRY_CULTURE_OVERRIDES,
  COUNTRY_GEMS
} from '../src/data/cultural-db.js';
import { ASIA_DATA } from '../src/data/regions/asia.js';
import { EUROPE_DATA } from '../src/data/regions/europe.js';
import { AFRICA_DATA } from '../src/data/regions/africa.js';
import { AMERICAS_OCEANIA_DATA } from '../src/data/regions/americas-oceania.js';

const REGIONAL_DATA = {
  ...ASIA_DATA,
  ...EUROPE_DATA,
  ...AFRICA_DATA,
  ...AMERICAS_OCEANIA_DATA
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'dist', 'data');
fs.mkdirSync(outDir, { recursive: true });

const EXTRA_SOVEREIGN = new Set(['VA', 'PS', 'TW', 'XK']);
const VALID_BIOMES = new Set(Object.keys(BIOME_META));
const VALID_MUSIC_REGIONS = new Set(Object.keys(MUSIC_REGION_META));
const VALID_VOICES = new Set(Object.keys(INSTRUMENT_CATALOG));
const VALID_CONTINENTS = new Set([
  'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'
]);

const CURRENCY_OVERRIDES = {
  FM: { code: 'USD', name: 'United States dollar', symbol: '$' },
  CU: { code: 'CUP', name: 'Cuban peso', symbol: '$' },
  ZW: { code: 'ZWG', name: 'Zimbabwe Gold', symbol: 'ZiG' }
};

const CAPITAL_NAME_OVERRIDES = {
  MN: 'Ulaanbaatar',
  PS: 'Ramallah',
  US: 'Washington, D.C.'
};

// Languages that are colonial/lingua franca when paired with a distinct indigenous/national language
const SECONDARY_LINGUA_FRANCA = new Set(['eng', 'fra', 'rus', 'spa', 'por']);

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function round2(n) {
  return Math.round(n * 100) / 100;
}

function formatTzLabel(offset) {
  if (offset === 0) return 'UTC+0';
  const sign = offset > 0 ? '+' : '-';
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const mins = Math.round((abs - hours) * 60);
  return mins > 0 ? `UTC${sign}${hours}:${String(mins).padStart(2, '0')}` : `UTC${sign}${hours}`;
}

function mapContinent(region, subregion) {
  if (region === 'Africa') return 'Africa';
  if (region === 'Asia') return 'Asia';
  if (region === 'Europe') return 'Europe';
  if (region === 'Oceania') return 'Oceania';
  if (region === 'Americas') {
    return subregion === 'South America' ? 'South America' : 'North America';
  }
  return 'Asia';
}

// =============================================================================
// Geometry Utilities: Antimeridian Splitting, Quantization & Interior Centroids
// =============================================================================

function ringHasAntimeridianJump(ring) {
  for (let i = 1; i < ring.length; i++) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) return true;
  }
  return false;
}

function unwrapRing(ring) {
  if (!ring || ring.length === 0) return [];
  const out = [[ring[0][0], ring[0][1]]];
  for (let i = 1; i < ring.length; i++) {
    let lon = ring[i][0];
    const prevLon = out[i - 1][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    out.push([lon, ring[i][1]]);
  }
  return out;
}

// Sutherland-Hodgman clip of an unwrapped closed polygon ring against x <= bound or x >= bound
function clipRingVertical(ring, bound, keepLessOrEqual) {
  if (!ring || ring.length < 3) return [];
  // Remove duplicate closing point for clean edge iteration
  const pts = ring.slice();
  if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) {
    pts.pop();
  }
  const inside = (p) => (keepLessOrEqual ? p[0] <= bound + 1e-9 : p[0] >= bound - 1e-9);
  const intersect = (a, b) => {
    const dx = b[0] - a[0];
    if (Math.abs(dx) < 1e-12) return [bound, a[1]];
    const t = (bound - a[0]) / dx;
    return [bound, a[1] + t * (b[1] - a[1])];
  };
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i];
    const prev = pts[(i + pts.length - 1) % pts.length];
    const curIn = inside(cur);
    const prevIn = inside(prev);
    if (curIn) {
      if (!prevIn) out.push(intersect(prev, cur));
      out.push(cur);
    } else if (prevIn) {
      out.push(intersect(prev, cur));
    }
  }
  if (out.length < 3) return [];
  out.push([out[0][0], out[0][1]]);
  return out;
}

// Sutherland-Hodgman clip of a closed polygon ring against y >= bound (keepNorth=true)
// or y <= bound (keepNorth=false). Used to split the merged Morocco + Western Sahara
// geometry cleanly along the internationally recognized 27°40'N (27.6667°N) parallel.
function clipRingHorizontal(ring, bound, keepNorth) {
  if (!ring || ring.length < 3) return [];
  const pts = ring.slice();
  if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) {
    pts.pop();
  }
  const inside = (p) => (keepNorth ? p[1] >= bound - 1e-12 : p[1] <= bound + 1e-12);
  const intersect = (a, b) => {
    const dy = b[1] - a[1];
    if (Math.abs(dy) < 1e-12) return [a[0], bound];
    const t = (bound - a[1]) / dy;
    return [a[0] + t * (b[0] - a[0]), bound];
  };
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i];
    const prev = pts[(i + pts.length - 1) % pts.length];
    const curIn = inside(cur);
    const prevIn = inside(prev);
    if (curIn) {
      if (!prevIn) out.push(intersect(prev, cur));
      out.push(cur);
    } else if (prevIn) {
      out.push(intersect(prev, cur));
    }
  }
  if (out.length < 3) return [];
  out.push([out[0][0], out[0][1]]);
  return out;
}

function clipGeometryHorizontal(geometry, bound, keepNorth) {
  if (!geometry) return null;
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const outPolys = [];
  for (const poly of polys) {
    const outer = clipRingHorizontal(poly[0], bound, keepNorth);
    if (outer.length < 4) continue;
    const rings = [outer];
    for (let h = 1; h < poly.length; h++) {
      const hole = clipRingHorizontal(poly[h], bound, keepNorth);
      if (hole.length >= 4) rings.push(hole);
    }
    outPolys.push(rings);
  }
  if (outPolys.length === 0) return null;
  return outPolys.length === 1
    ? { type: 'Polygon', coordinates: outPolys[0] }
    : { type: 'MultiPolygon', coordinates: outPolys };
}

function countHorizontalCrossings(ring, bound) {
  let count = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const y0 = ring[i][1];
    const y1 = ring[i + 1][1];
    if ((y0 > bound) !== (y1 > bound)) count++;
  }
  return count;
}

function shiftRingLon(ring, delta) {
  return ring.map(([lon, lat]) => [Math.max(-180, Math.min(180, lon + delta)), lat]);
}

function splitAntimeridianPolygon(poly) {
  const outer = poly[0];
  if (!outer || outer.length < 4) return [];
  if (!ringHasAntimeridianJump(outer)) return [poly];

  const unwrapped = unwrapRing(outer);
  let minLon = Infinity;
  let maxLon = -Infinity;
  for (const [lon] of unwrapped) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
  }

  const results = [];
  if (maxLon > 180) {
    const east = clipRingVertical(unwrapped, 180, true);
    const westRaw = clipRingVertical(unwrapped, 180, false);
    if (east.length >= 4) results.push([east]);
    if (westRaw.length >= 4) results.push([shiftRingLon(westRaw, -360)]);
  } else if (minLon < -180) {
    const west = clipRingVertical(unwrapped, -180, false);
    const eastRaw = clipRingVertical(unwrapped, -180, true);
    if (west.length >= 4) results.push([west]);
    if (eastRaw.length >= 4) results.push([shiftRingLon(eastRaw, 360)]);
  } else {
    results.push([unwrapped]);
  }
  return results;
}

function quantizeRing(ring) {
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const x = Math.max(-180, Math.min(180, round2(ring[i][0])));
    const y = Math.max(-90, Math.min(90, round2(ring[i][1])));
    if (out.length === 0 || out[out.length - 1][0] !== x || out[out.length - 1][1] !== y) {
      out.push([x, y]);
    }
  }
  if (out.length >= 2) {
    const first = out[0];
    const last = out[out.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      out.push([first[0], first[1]]);
    }
  }
  return out.length >= 4 ? out : null;
}

function cleanPolygons(rawPolys) {
  const cleaned = [];
  for (const rawPoly of rawPolys) {
    const splitPolys = splitAntimeridianPolygon(rawPoly);
    for (const poly of splitPolys) {
      const qOuter = quantizeRing(poly[0]);
      if (!qOuter) continue;
      const rings = [qOuter];
      for (let h = 1; h < poly.length; h++) {
        const qHole = quantizeRing(poly[h]);
        if (qHole) rings.push(qHole);
      }
      cleaned.push(rings);
    }
  }
  return cleaned;
}

function synthesizeMicrostatePolygon(lat, lon, radiusDeg = 0.09) {
  const ring = [];
  const sides = 8;
  const cosLat = Math.max(0.2, Math.cos(lat * DEG2RAD));
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    const pLon = Math.max(-180, Math.min(180, round2(lon + (radiusDeg / cosLat) * Math.cos(a))));
    const pLat = Math.max(-89.9, Math.min(89.9, round2(lat + radiusDeg * Math.sin(a))));
    ring.push([pLon, pLat]);
  }
  ring.push([ring[0][0], ring[0][1]]);
  return [[ring]];
}

function ringSignedAreaAndCentroid(ring) {
  let a2 = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const x0 = ring[i][0], y0 = ring[i][1];
    const x1 = ring[i + 1][0], y1 = ring[i + 1][1];
    const cross = x0 * y1 - x1 * y0;
    a2 += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (Math.abs(a2) < 1e-10) {
    let sx = 0, sy = 0;
    const n = Math.max(1, ring.length - 1);
    for (let i = 0; i < n; i++) { sx += ring[i][0]; sy += ring[i][1]; }
    return { area: 0, lon: sx / n, lat: sy / n };
  }
  return {
    area: Math.abs(a2) * 0.5,
    lon: cx / (3 * a2),
    lat: cy / (3 * a2)
  };
}

function ringBbox(ring) {
  let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
  for (const [lon, lat] of ring) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return [round2(minLon), round2(minLat), round2(maxLon), round2(maxLat)];
}

function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInPoly(lon, lat, poly) {
  if (!pointInRing(lon, lat, poly[0])) return false;
  for (let h = 1; h < poly.length; h++) {
    if (pointInRing(lon, lat, poly[h])) return false;
  }
  return true;
}

function pointInPolygons(lon, lat, polys) {
  for (const poly of polys) {
    if (pointInPoly(lon, lat, poly)) return true;
  }
  return false;
}

function distSqPointToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return (px - ax) ** 2 + (py - ay) ** 2;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return (px - cx) ** 2 + (py - cy) ** 2;
}

function minDistToPolyEdges(lon, lat, poly) {
  let minSq = Infinity;
  for (const ring of poly) {
    for (let i = 0; i < ring.length - 1; i++) {
      const d = distSqPointToSegment(lon, lat, ring[i][0], ring[i][1], ring[i + 1][0], ring[i + 1][1]);
      if (d < minSq) minSq = d;
    }
  }
  return Math.sqrt(minSq);
}

// Fast 2-pass visual pole-of-inaccessibility finder strictly inside the largest mainland polygon
function computeBestInteriorPoint(poly) {
  const outer = poly[0];
  const { lon: cx, lat: cy } = ringSignedAreaAndCentroid(outer);
  const [minLon, minLat, maxLon, maxLat] = ringBbox(outer);
  const spanLon = Math.max(0.01, maxLon - minLon);
  const spanLat = Math.max(0.01, maxLat - minLat);

  // If the geometric centroid is comfortably inside the polygon, verify clearance and use it
  const cLon = round2(cx);
  const cLat = round2(cy);
  let best = null;
  if (pointInPoly(cLon, cLat, poly)) {
    const clear = minDistToPolyEdges(cLon, cLat, poly);
    if (clear >= Math.min(spanLon, spanLat) * 0.08) {
      return { lat: cLat, lon: cLon };
    }
    best = { lat: cLat, lon: cLon, score: clear };
  }

  // Coarse grid pass (16x16) across bbox to find deepest interior pocket
  const steps = 16;
  for (let ix = 1; ix < steps; ix++) {
    const lon = minLon + (spanLon * ix) / steps;
    for (let iy = 1; iy < steps; iy++) {
      const lat = minLat + (spanLat * iy) / steps;
      if (!pointInPoly(lon, lat, poly)) continue;
      const d = minDistToPolyEdges(lon, lat, poly);
      // Slight bias toward center of bbox when depths are similar
      const centerDist = Math.hypot((lon - cx) / spanLon, (lat - cy) / spanLat);
      const score = d - centerDist * 0.02 * Math.min(spanLon, spanLat);
      if (!best || score > best.score) {
        best = { lat, lon, score };
      }
    }
  }

  // Fine refinement pass around the winning cell
  if (best) {
    const rLon = spanLon / steps;
    const rLat = spanLat / steps;
    const baseLon = best.lon;
    const baseLat = best.lat;
    for (let ix = -4; ix <= 4; ix++) {
      const lon = round2(baseLon + (rLon * ix) / 4);
      for (let iy = -4; iy <= 4; iy++) {
        const lat = round2(baseLat + (rLat * iy) / 4);
        if (!pointInPoly(lon, lat, poly)) continue;
        const d = minDistToPolyEdges(lon, lat, poly);
        if (d > best.score) {
          best = { lat, lon, score: d };
        }
      }
    }
    const rLat2 = round2(best.lat);
    const rLon2 = round2(best.lon);
    if (pointInPoly(rLon2, rLat2, poly)) {
      return { lat: rLat2, lon: rLon2 };
    }
    return { lat: Number(best.lat.toFixed(4)), lon: Number(best.lon.toFixed(4)) };
  }

  // Fallback for ultra-thin rings: midpoint of bbox or vertex average
  return { lat: round2((minLat + maxLat) * 0.5), lon: round2((minLon + maxLon) * 0.5) };
}

function selectMainlandPolygon(polys) {
  let bestPoly = polys[0];
  let bestWeight = -1;
  for (const poly of polys) {
    const { area, lat } = ringSignedAreaAndCentroid(poly[0]);
    const weight = area * Math.max(0.15, Math.cos(lat * DEG2RAD));
    if (weight > bestWeight) {
      bestWeight = weight;
      bestPoly = poly;
    }
  }
  return bestPoly;
}

// =============================================================================
// Balanced DSATUR Graph Coloring (0..7)
// =============================================================================

function assignGraphColors(countries) {
  const numColors = 8;
  const colorMap = new Map();
  const adj = new Map();
  const colorUsage = new Array(numColors).fill(0);

  for (const c of countries) {
    adj.set(c.iso2, new Set(c.borders));
  }

  const uncolored = new Set(countries.map(c => c.iso2));
  while (uncolored.size > 0) {
    // Pick uncolored vertex with highest saturation degree (distinct neighbor colors), tie-break by total degree
    let pick = null;
    let bestSat = -1;
    let bestDeg = -1;
    for (const iso of uncolored) {
      const neigh = adj.get(iso);
      const used = new Set();
      for (const n of neigh) {
        if (colorMap.has(n)) used.add(colorMap.get(n));
      }
      const sat = used.size;
      const deg = neigh.size;
      if (sat > bestSat || (sat === bestSat && deg > bestDeg) || (sat === bestSat && deg === bestDeg && iso < pick)) {
        bestSat = sat;
        bestDeg = deg;
        pick = iso;
      }
    }

    const forbidden = new Set();
    for (const n of adj.get(pick)) {
      if (colorMap.has(n)) forbidden.add(colorMap.get(n));
    }

    // Choose least-used available color from 0..7 for vibrant visual balance across continents
    let chosen = 0;
    let lowestUse = Infinity;
    for (let col = 0; col < numColors; col++) {
      if (forbidden.has(col)) continue;
      if (colorUsage[col] < lowestUse) {
        lowestUse = colorUsage[col];
        chosen = col;
      }
    }
    colorMap.set(pick, chosen);
    colorUsage[chosen]++;
    uncolored.delete(pick);
  }
  return colorMap;
}

// =============================================================================
// Language, Greeting & Cultural Assembly
// =============================================================================

function chooseLanguageProfile(rawCountry, override) {
  const rawLangs = rawCountry.languages || {};
  const langCodes = Object.keys(rawLangs);

  // 1. Explicit override preferredLang
  if (override?.preferredLang && LANGUAGE_GREETINGS[override.preferredLang]) {
    return {
      code: override.preferredLang,
      profile: LANGUAGE_GREETINGS[override.preferredLang],
      languages: Object.values(rawLangs)
    };
  }

  // 2. Prefer an indigenous/national language present in LANGUAGE_GREETINGS over colonial lingua franca
  const nonColonial = langCodes.filter(c => !SECONDARY_LINGUA_FRANCA.has(c) && LANGUAGE_GREETINGS[c]);
  if (nonColonial.length > 0) {
    const code = nonColonial[0];
    return {
      code,
      profile: LANGUAGE_GREETINGS[code],
      languages: Object.values(rawLangs)
    };
  }

  // 3. Any listed language present in LANGUAGE_GREETINGS
  const anyKnown = langCodes.find(c => LANGUAGE_GREETINGS[c]);
  if (anyKnown) {
    return {
      code: anyKnown,
      profile: LANGUAGE_GREETINGS[anyKnown],
      languages: Object.values(rawLangs)
    };
  }

  // 4. Fallback English
  return {
    code: 'eng',
    profile: LANGUAGE_GREETINGS.eng,
    languages: Object.values(rawLangs).length ? Object.values(rawLangs) : ['English']
  };
}

function fillCountryTemplate(str, countryName) {
  return String(str || '').replace(/\{country\}/g, countryName);
}

function buildWonder(c, override, gem, subProfile, neighborNames, biomeLabel, instList, primaryLangName) {
  if (override?.wonder) {
    return { ...override.wonder };
  }

  const name = c.name;
  const cap = c.capital;
  const animal = gem?.animal || subProfile.animal;
  const dish = gem?.dish || subProfile.dish;
  const landmark = gem?.landmark || `${cap} & ${biomeLabel}`;
  const unesco = gem?.unesco || `Heritage & Living Traditions of ${name}`;
  const festival = subProfile.festival;
  const contribution = subProfile.contribution;

  const neighborClause = neighborNames.length > 0
    ? `sharing land borders with ${neighborNames.slice(0, 4).join(', ')}${neighborNames.length > 4 ? ` and ${neighborNames.length - 4} more` : ''}`
    : `surrounded by open sea horizons in ${c.subregion}`;

  const areaStr = Math.round(c.area).toLocaleString('en-US');
  const instNames = instList.map(i => i.name).join(', ');

  const explorerFact = gem?.fact ||
    `From its capital ${cap} across ${biomeLabel.toLowerCase()}, ${name} celebrates ${primaryLangName} storytelling and iconic wildlife like the ${animal}.`;

  const navigatorSummary =
    `Located in ${c.subregion} (${areaStr} km²) and ${neighborClause}, ${name} centers on ${cap} and is renowned for ${landmark} alongside rich traditions of ${dish}.`;

  const scholarNote =
    `${name} occupies a distinctive cultural niche within ${c.subregion}, where ${primaryLangName} linguistic heritage intersects with ${MUSIC_REGION_META[c.musicRegion].label} idioms—featuring ${instNames}—and conservation of sites such as ${unesco}.`;

  const flagStory =
    `The national flag of ${name} serves as a proud emblem of sovereignty, landscape, and cultural unity across ${c.subregion}.`;

  return {
    animal,
    dish,
    landmark,
    unesco,
    festival,
    contribution,
    explorerFact,
    navigatorSummary,
    scholarNote,
    flagStory
  };
}

function readJpegDimensions(buf) {
  if (!buf || buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) { offset++; continue; }
    let marker = buf[offset + 1];
    while (marker === 0xff && offset + 2 < buf.length) { offset++; marker = buf[offset + 1]; }
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) { offset += 2; continue; }
    const len = buf.readUInt16BE(offset + 2);
    if (len < 2) break;
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: buf.readUInt16BE(offset + 7), height: buf.readUInt16BE(offset + 5) };
    }
    offset += 2 + len;
  }
  return null;
}

const FORBIDDEN_PHOTO_ARTIST_RE = /Wikimedia Commons Contributor|^Unknown$|^Unknown author$|^Unknown photographer|^Anonymous$/i;
const FORBIDDEN_PHOTO_LICENSE_RE = /(?:CC BY-SA\s*\/\s*Public Domain|^Attribution$)/i;

function resolvePhotoSourceHost(manifestEntry) {
  const url = String(manifestEntry?.commonsUrl || '');
  if (url.includes('en.wikipedia.org')) return 'English Wikipedia';
  return 'Wikimedia Commons';
}

function formatPhotoCredit(manifestEntry) {
  if (!manifestEntry) {
    throw new Error('formatPhotoCredit called with missing manifestEntry');
  }
  const artist = String(manifestEntry.artist || '')
    .replace(/This Photo was taken by\s*/i, '')
    .replace(/\.\s*Feel free to use.*$/i, '')
    .trim();
  const license = String(manifestEntry.license || '').trim();
  if (!artist || FORBIDDEN_PHOTO_ARTIST_RE.test(artist)) {
    throw new Error(`Invalid or placeholder photo artist for ${manifestEntry.id || manifestEntry.file}: "${artist}"`);
  }
  if (!license || FORBIDDEN_PHOTO_LICENSE_RE.test(license)) {
    throw new Error(`Invalid or placeholder photo license for ${manifestEntry.id || manifestEntry.file}: "${license}"`);
  }
  const sourceHost = resolvePhotoSourceHost(manifestEntry);
  return `${artist} · ${license} · ${sourceHost}`;
}

function buildWonderPhotoEntry(entry, iso2, kind) {
  if (!entry || !entry.file) return null;
  const diskPath = path.join(rootDir, entry.file);
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Missing wonder photo file on disk for ${iso2} (${kind}): ${entry.file}`);
  }
  const credit = formatPhotoCredit(entry);
  const artist = String(entry.artist || '').trim();
  const license = String(entry.license || '').trim();
  const commonsUrl = String(entry.commonsUrl || '').trim();
  const title = String(entry.title || '').trim();
  return {
    file: entry.file,
    title,
    artist,
    license,
    credit,
    commonsUrl
  };
}

function buildMedia(iso2, countryName, biome, biomeLabel, wonder, instList, photoManifest, wondersManifest) {
  const countryPhoto = photoManifest[iso2];
  const biomePhotoKey = BIOME_META[biome].photoKey;
  const biomePhoto = photoManifest[biomePhotoKey];

  const hasDedicatedPhoto = Boolean(countryPhoto && fs.existsSync(path.join(rootDir, countryPhoto.file)));
  const isRepresentativeLandscape = !hasDedicatedPhoto;
  const activePhoto = hasDedicatedPhoto ? countryPhoto : biomePhoto;
  const photoFile = activePhoto.file;
  const photoTitle = isRepresentativeLandscape
    ? (biomePhoto.title || biomeLabel || 'Representative Regional Landscape')
    : (countryPhoto.title || wonder.landmark);
  const photoCaption = isRepresentativeLandscape
    ? `Representative regional landscape — ${biomePhoto.caption}`
    : countryPhoto.caption;
  const photoCredit = formatPhotoCredit(activePhoto);
  const photoArtist = String(activePhoto.artist || '').trim();
  const photoLicense = String(activePhoto.license || '').trim();
  const photoSourceHost = resolvePhotoSourceHost(activePhoto);
  const photoCommonsUrl = activePhoto.commonsUrl || '';
  const secondaryBiomePhoto = biomePhoto.file;
  const biomeTitle = biomePhoto.title || biomeLabel;
  const biomeCaption = biomePhoto.caption || '';
  const biomeCredit = formatPhotoCredit(biomePhoto);
  const biomeArtist = String(biomePhoto.artist || '').trim();
  const biomeLicense = String(biomePhoto.license || '').trim();

  const wonderEntry = wondersManifest?.[iso2] || null;
  const wonderPhotos = {
    wildlife: buildWonderPhotoEntry(wonderEntry?.wildlife, iso2, 'wildlife'),
    cuisine: buildWonderPhotoEntry(wonderEntry?.cuisine, iso2, 'cuisine')
  };

  const leadInst = instList[0]?.name || 'traditional instruments';
  const secondInst = instList[1]?.name ? ` and ${instList[1].name}` : '';

  const filmstripChapters = [
    {
      title: 'Land & Horizon',
      caption: `${photoCaption}. Stretching across ${biomeLabel.toLowerCase()}, ${countryName} showcases unforgettable natural geography.`,
      focus: 'photo'
    },
    {
      title: 'Living Soundscape',
      caption: `Listen for the ${leadInst}${secondInst} shaping ${countryName}’s musical pulse—carrying stories across festivals like ${wonder.festival}.`,
      focus: 'instrument'
    },
    {
      title: 'Cultural Wonder',
      caption: `From ${wonder.dish} to ${wonder.unesco}, ${countryName} invites explorers to discover living artistry and enduring heritage.`,
      focus: 'postcard'
    }
  ];

  return {
    photoFile,
    photoTitle,
    photoCaption,
    photoCredit,
    photoArtist,
    photoLicense,
    photoSourceHost,
    isRepresentativeLandscape,
    ...(photoCommonsUrl ? { photoCommonsUrl } : {}),
    secondaryBiomePhoto,
    biomeTitle,
    biomeCaption,
    biomeCredit,
    biomeArtist,
    biomeLicense,
    wonderPhotos,
    filmstripChapters
  };
}

// =============================================================================
// Coordinate Math Roundtrip Verification (matches src/globe/globe-engine.js)
// =============================================================================

function latLonToVec3(lat, lon, radius = 10) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return {
    x: -radius * sinT * Math.cos(phi),
    y: radius * Math.cos(theta),
    z: radius * sinT * Math.sin(phi)
  };
}

function vec3ToLatLon(v) {
  const r = Math.hypot(v.x, v.y, v.z) || 1;
  const lat = Math.asin(Math.max(-1, Math.min(1, v.y / r))) * RAD2DEG;
  const lon = Math.atan2(-v.z, v.x) * RAD2DEG;
  return { lat, lon };
}

// =============================================================================
// Main Pipeline Execution
// =============================================================================

function main() {
  const photoManifest = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'assets', 'photos', 'manifest.json'), 'utf8')
  );
  const wondersManifestPath = path.join(rootDir, 'assets', 'photos', 'wonders-manifest.json');
  const wondersManifest = fs.existsSync(wondersManifestPath)
    ? JSON.parse(fs.readFileSync(wondersManifestPath, 'utf8'))
    : {};
  const musicManifestPath = path.join(rootDir, 'assets', 'audio', 'music', 'manifest.json');
  const musicManifest = fs.existsSync(musicManifestPath)
    ? JSON.parse(fs.readFileSync(musicManifestPath, 'utf8'))
    : {};
  const greetingsManifestPath = path.join(rootDir, 'assets', 'audio', 'greetings', 'manifest.json');
  const greetingsManifest = fs.existsSync(greetingsManifestPath)
    ? JSON.parse(fs.readFileSync(greetingsManifestPath, 'utf8'))
    : {};

  // 1. Filter sovereign nations (~197)
  const rawSovereign = worldCountries
    .filter(c => c.unMember || EXTRA_SOVEREIGN.has(c.cca2))
    .sort((a, b) => a.name.common.localeCompare(b.name.common, 'en'));

  const iso3ToIso2 = new Map();
  const iso2ToName = new Map();
  for (const c of rawSovereign) {
    iso3ToIso2.set(c.cca3, c.cca2);
    iso2ToName.set(c.cca2, c.name.common);
  }

  // 2. Parse & merge Natural Earth 50m polygons
  const topo = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'node_modules', 'world-atlas', 'countries-50m.json'), 'utf8')
  );

  // Per UN GA Res 68/262 (P1-1): reassign the Crimean peninsula cleanly from Russia (643)
  // to Ukraine (804) in TopoJSON space so Ukraine fuses Crimea seamlessly across the Isthmus
  // of Perekop with ZERO internal seam, ZERO overlap, and ZERO broken edges on Russia.
  const ruTopoGeom = topo.objects.countries.geometries.find(g => String(g.id).padStart(3, '0') === '643');
  const uaTopoGeom = topo.objects.countries.geometries.find(g => String(g.id).padStart(3, '0') === '804');
  let mergedUaGeometry = null;
  let strippedRuGeometry = null;

  if (ruTopoGeom?.type === 'MultiPolygon' && uaTopoGeom) {
    const keptRuArcs = [];
    const crimeaTopoPolys = [];
    for (const polyArcs of ruTopoGeom.arcs) {
      const polyObj = { type: 'Polygon', arcs: polyArcs };
      const feat = topojson.feature(topo, polyObj);
      const outer = feat?.geometry?.coordinates?.[0] || [];
      const inCrimeaBox = outer.length >= 4 && outer.every(
        ([lon, lat]) => lon >= 32.3 && lon <= 36.7 && lat >= 44.2 && lat <= 46.3
      );
      const containsCrimeaCity = outer.length >= 4 && (
        pointInRing(34.10, 44.95, outer) || pointInRing(33.52, 44.62, outer)
      );
      if (inCrimeaBox || containsCrimeaCity) {
        crimeaTopoPolys.push(polyObj);
      } else {
        keptRuArcs.push(polyArcs);
      }
    }
    if (crimeaTopoPolys.length === 0) {
      throw new Error('Failed to locate Crimean peninsula polygon inside world-atlas Russia (643)');
    }
    strippedRuGeometry = topojson.feature(topo, {
      type: 'MultiPolygon',
      arcs: keptRuArcs
    }).geometry;
    mergedUaGeometry = topojson.merge(topo, [uaTopoGeom, ...crimeaTopoPolys]);
  }

  // R5 P1-A: Merge Morocco (504) + Western Sahara (732) in TopoJSON space to dissolve the
  // Moroccan berm seam 100% cleanly, then split along the internationally recognized
  // 27°40'N (27.6667°N) parallel: north -> Morocco (504), south -> Western Sahara (732 / EH).
  const WESTERN_SAHARA_LAT_CUT = 27.6667;
  const maTopoGeom = topo.objects.countries.geometries.find(g => String(g.id).padStart(3, '0') === '504');
  const ehTopoGeom = topo.objects.countries.geometries.find(g => String(g.id).padStart(3, '0') === '732');
  let clippedMaGeometry = null;
  let clippedEhGeometry = null;

  if (!maTopoGeom || !ehTopoGeom) {
    throw new Error('Failed to locate Morocco (504) or Western Sahara (732) in world-atlas countries-50m.json');
  }
  const mergedMaEhGeometry = topojson.merge(topo, [maTopoGeom, ehTopoGeom]);
  const mergedMaEhPolys = mergedMaEhGeometry.type === 'Polygon'
    ? [mergedMaEhGeometry.coordinates]
    : mergedMaEhGeometry.coordinates;
  const mainMergedOuter = mergedMaEhPolys.reduce(
    (best, p) => (p[0].length > best.length ? p[0] : best),
    mergedMaEhPolys[0][0]
  );
  const latCutCrossings = countHorizontalCrossings(mainMergedOuter, WESTERN_SAHARA_LAT_CUT);
  if (latCutCrossings !== 2) {
    throw new Error(
      `Expected merged Morocco+Western Sahara mainland boundary to cross ${WESTERN_SAHARA_LAT_CUT}°N exactly 2 times, got ${latCutCrossings}`
    );
  }
  clippedMaGeometry = clipGeometryHorizontal(mergedMaEhGeometry, WESTERN_SAHARA_LAT_CUT, true);
  clippedEhGeometry = clipGeometryHorizontal(mergedMaEhGeometry, WESTERN_SAHARA_LAT_CUT, false);
  if (!clippedMaGeometry || !clippedEhGeometry) {
    throw new Error('Failed to clip merged Morocco+Western Sahara geometry along 27.6667°N');
  }

  const geoRaw = topojson.feature(topo, topo.objects.countries);

  // Collect raw polygons keyed by 3-digit isoNum (or special key 'XK')
  const polysByKey = new Map();
  const pushPolys = (key, geometry) => {
    if (!geometry) return;
    const list = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    if (!polysByKey.has(key)) polysByKey.set(key, []);
    polysByKey.get(key).push(...list);
  };

  for (const feat of geoRaw.features) {
    const propsName = feat.properties?.name || '';
    if (feat.id !== undefined && feat.id !== null && String(feat.id).trim() !== '') {
      const key = String(feat.id).padStart(3, '0');
      if (key === '643' && strippedRuGeometry) {
        pushPolys('643', strippedRuGeometry);
      } else if (key === '804' && mergedUaGeometry) {
        pushPolys('804', mergedUaGeometry);
      } else if (key === '504' && clippedMaGeometry) {
        pushPolys('504', clippedMaGeometry);
      } else if (key === '732' && clippedEhGeometry) {
        pushPolys('732', clippedEhGeometry);
      } else {
        pushPolys(key, feat.geometry);
      }
    } else if (propsName === 'Kosovo') {
      pushPolys('XK', feat.geometry);
    } else if (propsName === 'Somaliland') {
      pushPolys('706', feat.geometry); // Merge into Somalia (706)
    } else if (propsName === 'N. Cyprus') {
      pushPolys('196', feat.geometry); // Merge into Cyprus (196)
    }
  }

  // Extract full Western Sahara (south of 27.6667°N) as a clean UN disputed territory polygon (R5 P1-A)
  const disputedTerritories = [];
  const rawEhPolys = polysByKey.get('732') || [];
  const cleanedEhPolys = cleanPolygons(rawEhPolys);
  if (cleanedEhPolys.length > 0) {
    const ehMainPoly = selectMainlandPolygon(cleanedEhPolys);
    const ehPt = computeBestInteriorPoint(ehMainPoly);
    let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
    for (const poly of cleanedEhPolys) {
      const [bMinLon, bMinLat, bMaxLon, bMaxLat] = ringBbox(poly[0]);
      if (bMinLon < minLon) minLon = bMinLon;
      if (bMinLat < minLat) minLat = bMinLat;
      if (bMaxLon > maxLon) maxLon = bMaxLon;
      if (bMaxLat > maxLat) maxLat = bMaxLat;
    }
    const ehBbox = [round2(minLon), round2(minLat), round2(maxLon), round2(maxLat)];
    const ehGeometry = cleanedEhPolys.length === 1
      ? { type: 'Polygon', coordinates: cleanedEhPolys[0] }
      : { type: 'MultiPolygon', coordinates: cleanedEhPolys };
    disputedTerritories.push({
      id: 'EH',
      name: 'Western Sahara',
      status: 'Disputed Territory (UN Non-Self-Governing)',
      lat: ehPt.lat,
      lon: ehPt.lon,
      bbox: ehBbox,
      geometry: ehGeometry
    });
  }

  // 3. Build symmetric land-border adjacency map
  const borderSets = new Map();
  for (const c of rawSovereign) borderSets.set(c.cca2, new Set());
  for (const c of rawSovereign) {
    for (const bIso3 of (c.borders || [])) {
      const bIso2 = iso3ToIso2.get(bIso3);
      if (bIso2 && bIso2 !== c.cca2) {
        borderSets.get(c.cca2).add(bIso2);
        borderSets.get(bIso2).add(c.cca2);
      }
    }
  }

  // 4. First pass: compute cleaned geometry, centroids, bboxes, and base country fields
  const countries = [];
  const geoFeatures = [];
  const microstatesList = [];

  for (const raw of rawSovereign) {
    const iso2 = raw.cca2;
    const iso3 = raw.cca3;
    const isoNum = raw.ccn3 ? String(raw.ccn3).padStart(3, '0') : (iso2 === 'XK' ? '383' : '000');
    const name = raw.name.common;
    const officialName = raw.name.official || name;
    const baseline = COUNTRY_BASELINE[iso2];
    if (!baseline) throw new Error(`Missing COUNTRY_BASELINE for ${iso2}`);
    const [population, capLatBase, capLonBase, utcOffsetBase, baselineBiome, endonymBase, romanizedBase] = baseline;

    const override = COUNTRY_CULTURE_OVERRIDES[iso2] || null;
    const gem = COUNTRY_GEMS[iso2] || null;
    const subProfile = SUBREGION_PROFILES[raw.subregion] || SUBREGION_PROFILES['Western Europe'];

    const region = raw.region;
    const subregion = raw.subregion || region;
    const continent = mapContinent(region, subregion);
    const area = Number(raw.area) || 1;
    const isMicrostate = area < 3000;

    // Geometry extraction, antimeridian split & quantization
    const polyKey = iso2 === 'XK' ? 'XK' : isoNum;
    let rawPolys = polysByKey.get(polyKey) || [];
    let cleanedPolys = cleanPolygons(rawPolys);

    if (cleanedPolys.length === 0) {
      // Microstate absent from 50m (e.g., Tuvalu) -> synthesize crisp octagonal polygon around capital
      cleanedPolys = synthesizeMicrostatePolygon(capLatBase, capLonBase, 0.09);
    }

    // Main landmass polygon for accurate centroid & framing
    const mainPoly = selectMainlandPolygon(cleanedPolys);
    const bestPt = computeBestInteriorPoint(mainPoly);
    const lat = bestPt.lat;
    const lon = bestPt.lon;

    // Overall bbox and mainland bbox
    let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
    for (const poly of cleanedPolys) {
      const [bMinLon, bMinLat, bMaxLon, bMaxLat] = ringBbox(poly[0]);
      if (bMinLon < minLon) minLon = bMinLon;
      if (bMinLat < minLat) minLat = bMinLat;
      if (bMaxLon > maxLon) maxLon = bMaxLon;
      if (bMaxLat > maxLat) maxLat = bMaxLat;
    }
    const bbox = [round2(minLon), round2(minLat), round2(maxLon), round2(maxLat)];
    const mainBbox = ringBbox(mainPoly[0]);
    const spanDeg = round2(Math.max(mainBbox[2] - mainBbox[0], mainBbox[3] - mainBbox[1]));

    // Capital & currency
    const capital = CAPITAL_NAME_OVERRIDES[iso2] || (raw.capital && raw.capital[0]) || name;
    const capitalLat = round2(capLatBase);
    const capitalLon = round2(capLonBase);

    let currency = CURRENCY_OVERRIDES[iso2] || null;
    if (!currency) {
      const currEntries = Object.entries(raw.currencies || {});
      if (currEntries.length > 0) {
        const [code, info] = currEntries[0];
        currency = {
          code,
          name: info.name || code,
          symbol: info.symbol || code
        };
      } else {
        currency = { code: 'USD', name: 'United States dollar', symbol: '$' };
      }
    }

    // Timezone
    const utcOffset = Number.isFinite(utcOffsetBase) ? utcOffsetBase : Math.max(-12, Math.min(14, Math.round(lon / 15)));
    const tzLabel = formatTzLabel(utcOffset);

    const reg = REGIONAL_DATA[iso2] || null;

    // Biome
    const biome = (reg?.biome && VALID_BIOMES.has(reg.biome)) ? reg.biome : (override?.biome || baselineBiome || subProfile.biome);
    const biomeLabel = reg?.biomeLabel || override?.biomeLabel || BIOME_META[biome].label;

    // Language & Greeting
    const langSel = chooseLanguageProfile(raw, override);
    const langProf = langSel.profile;
    const languages = langSel.languages.length > 0 ? langSel.languages : [langProf.languageName];
    const languageFamily = reg?.languageFamily || langProf.languageFamily;
    const officialLanguage = reg?.officialLanguage || languages[0] || langProf.languageName;
    const indigenousLanguage = reg?.indigenousLanguage || languages.join(', ');
    const greeting = reg?.greeting
      ? { ...reg.greeting }
      : override?.greeting
        ? { ...override.greeting }
        : {
            native: langProf.native,
            phraseNative: fillCountryTemplate(langProf.phraseNative, name),
            romanized: fillCountryTemplate(langProf.romanized, name),
            english: fillCountryTemplate(langProf.english, name),
            langTag: langProf.langTag,
            languageName: langProf.languageName
          };

    // Music Region, Scale & Instruments
    const musicRegion = (reg?.musicRegion && VALID_MUSIC_REGIONS.has(reg.musicRegion))
      ? reg.musicRegion
      : (override?.musicRegion || subProfile.musicRegion);
    const musicRegionLabel = MUSIC_REGION_META[musicRegion].label;
    const scaleId = (reg?.scaleId && VALID_SCALES.has(reg.scaleId))
      ? reg.scaleId
      : (override?.scaleId || subProfile.scaleId);

    let instruments;
    if (Array.isArray(reg?.instruments) && reg.instruments.length >= 2) {
      instruments = reg.instruments.map(inst => ({
        id: inst.id,
        name: inst.name,
        family: inst.family,
        shortDesc: inst.shortDesc,
        scholarNote: inst.scholarNote,
        voiceType: VALID_VOICES.has(inst.voiceType) ? inst.voiceType : 'oud'
      }));
    } else {
      const instIds = (override?.instruments && override.instruments.length >= 2)
        ? override.instruments
        : subProfile.instruments;
      instruments = instIds.map(id => ({ ...INSTRUMENT_CATALOG[id] }));
    }

    // Real Recorded Music Track & Greeting Audio Manifest Links
    const musicTrackId = reg?.musicTrackId || null;
    const musicTrackEntry = (musicTrackId && musicManifest[musicTrackId])
      ? musicManifest[musicTrackId]
      : Object.values(musicManifest)[0] || null;
    let resolvedAuthenticity = musicTrackEntry?.authenticity;
    if (
      (resolvedAuthenticity === 'field_recording' ||
        resolvedAuthenticity === 'archival_disc' ||
        resolvedAuthenticity === 'studio_demo') &&
      Array.isArray(musicTrackEntry?.originCountries) &&
      musicTrackEntry.originCountries.length > 0 &&
      !musicTrackEntry.originCountries.includes(iso2)
    ) {
      resolvedAuthenticity = 'regional_standin';
    }
    const musicTrack = musicTrackEntry ? {
      id: musicTrackId || musicTrackEntry.trackId || musicTrackEntry.id,
      file: musicTrackEntry.file,
      title: musicTrackEntry.title,
      ...(musicTrackEntry.region !== undefined ? { region: musicTrackEntry.region } : {}),
      instrument: musicTrackEntry.instrument,
      performer: musicTrackEntry.performer,
      sourceFile: musicTrackEntry.sourceFile,
      license: musicTrackEntry.license,
      ...(Array.isArray(musicTrackEntry.originCountries) ? { originCountries: [...musicTrackEntry.originCountries] } : {}),
      ...(resolvedAuthenticity !== undefined ? { authenticity: resolvedAuthenticity } : {}),
      durationSec: Number.isFinite(Number(musicTrackEntry.durationSec)) ? Number(musicTrackEntry.durationSec) : 12
    } : null;

    const greetingAudioEntry = greetingsManifest[iso2] || null;
    const greetingAudio = greetingAudioEntry ? {
      file: greetingAudioEntry.file,
      voiceLabel: greetingAudioEntry.voiceLabel,
      voiceSource: greetingAudioEntry.voiceSource,
      langTag: greetingAudioEntry.langTag || greeting.langTag,
      ...(greetingAudioEntry.speaker !== undefined ? { speaker: greetingAudioEntry.speaker } : {}),
      ...(greetingAudioEntry.sourceFile !== undefined ? { sourceFile: greetingAudioEntry.sourceFile } : {}),
      ...(greetingAudioEntry.license !== undefined ? { license: greetingAudioEntry.license } : {}),
      ...(greetingAudioEntry.durationSec !== undefined ? { durationSec: greetingAudioEntry.durationSec } : {}),
      ...(greetingAudioEntry.spokenText !== undefined ? { spokenText: greetingAudioEntry.spokenText } : {}),
      ...(greetingAudioEntry.englishText !== undefined ? { englishText: greetingAudioEntry.englishText } : {}),
      ...(greetingAudioEntry.romanizedText !== undefined ? { romanizedText: greetingAudioEntry.romanizedText } : {}),
      ...(greetingAudioEntry.bcp47 !== undefined ? { bcp47: greetingAudioEntry.bcp47 } : {}),
      ...(greetingAudioEntry.clipScope !== undefined ? { clipScope: greetingAudioEntry.clipScope } : {}),
      ...(greetingAudioEntry.spokenLanguage !== undefined ? { spokenLanguage: greetingAudioEntry.spokenLanguage } : {}),
      ...(greetingAudioEntry.secondaryOfficialLanguage !== undefined ? { secondaryOfficialLanguage: greetingAudioEntry.secondaryOfficialLanguage } : {})
    } : null;

    // Landmarks & Admin-1 Count
    const landmarks = Array.isArray(reg?.landmarks) ? reg.landmarks.map(lm => ({
      name: lm.name,
      lat: round2(Number(lm.lat)),
      lon: round2(Number(lm.lon)),
      kind: lm.kind || 'heritage',
      state: lm.state || '',
      tagline: lm.tagline || '',
      detail: lm.detail || ''
    })) : [];
    const admin1Path = path.join(rootDir, 'assets', 'admin1', `${iso2}.json`);
    let admin1Count = 0;
    if (fs.existsSync(admin1Path)) {
      try {
        const a1 = JSON.parse(fs.readFileSync(admin1Path, 'utf8'));
        admin1Count = Number(a1.count || a1.states?.length || 0);
      } catch {}
    }

    const borders = [...borderSets.get(iso2)].sort();
    const neighborNames = borders.map(code => iso2ToName.get(code)).filter(Boolean);

    const countryDraft = {
      iso2,
      iso3,
      isoNum,
      name,
      officialName,
      endonym: reg?.endonym || endonymBase || name,
      romanizedEndonym: reg?.romanizedEndonym || romanizedBase || name,
      capital,
      capitalLat,
      capitalLon,
      lat,
      lon,
      area,
      population,
      region,
      continent,
      subregion,
      borders,
      currency,
      utcOffset,
      tzLabel,
      colorIndex: 0, // assigned right after loop via DSATUR coloring
      isMicrostate,
      biome,
      biomeLabel,
      languageFamily,
      officialLanguage,
      indigenousLanguage,
      languages,
      greeting,
      greetingAudio,
      musicRegion,
      musicRegionLabel,
      scaleId,
      musicTrackId,
      musicTrack,
      instruments,
      landmarks,
      admin1Count
    };

    countryDraft.wonder = reg?.wonder
      ? { ...reg.wonder }
      : buildWonder(
          countryDraft,
          override,
          gem,
          subProfile,
          neighborNames,
          biomeLabel,
          instruments,
          greeting.languageName
        );

    countryDraft.media = buildMedia(
      iso2,
      name,
      biome,
      biomeLabel,
      countryDraft.wonder,
      instruments,
      photoManifest,
      wondersManifest
    );

    countries.push(countryDraft);

    // GeoJSON Feature
    const geometry = cleanedPolys.length === 1
      ? { type: 'Polygon', coordinates: cleanedPolys[0] }
      : { type: 'MultiPolygon', coordinates: cleanedPolys };

    geoFeatures.push({
      type: 'Feature',
      id: iso2,
      bbox,
      properties: {
        iso2,
        iso3,
        isoNum,
        name,
        lat,
        lon,
        bbox,
        mainBbox,
        spanDeg,
        isMicrostate
      },
      geometry
    });

    if (isMicrostate) {
      microstatesList.push({ iso2, name, lat, lon, capital, area });
    }
  }

  // 5. Assign balanced graph colors (0..7)
  const colorMap = assignGraphColors(countries);
  for (const c of countries) {
    c.colorIndex = colorMap.get(c.iso2);
  }

  // 6. Build Flags Map (inline 3:2 SVGs from country-flag-icons)
  const flagsMap = {};
  let missingFlagCount = 0;
  for (const c of countries) {
    const svgPath = path.join(rootDir, 'node_modules', 'country-flag-icons', '3x2', `${c.iso2}.svg`);
    if (fs.existsSync(svgPath)) {
      flagsMap[c.iso2] = fs.readFileSync(svgPath, 'utf8').trim();
    } else {
      missingFlagCount++;
      flagsMap[c.iso2] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><rect width="513" height="342" fill="#173257"/><text x="256.5" y="195" text-anchor="middle" font-size="110" font-family="sans-serif" fill="#f5c96b">${c.iso2}</text></svg>`;
    }
  }

  // 6b. Build compact global Admin-1 Search Index across all 197 assets/admin1/*.json files
  // Compact tuple format: [name, iso2, lat, lon, type] sorted alphabetically by name, then iso2
  const admin1Index = [];
  let admin1FilesRead = 0;
  for (const c of countries) {
    const a1Path = path.join(rootDir, 'assets', 'admin1', `${c.iso2}.json`);
    if (!fs.existsSync(a1Path)) continue;
    admin1FilesRead++;
    const a1Data = JSON.parse(fs.readFileSync(a1Path, 'utf8'));
    const a1States = Array.isArray(a1Data.states) ? a1Data.states : [];
    for (const st of a1States) {
      admin1Index.push([
        String(st.name || '').trim(),
        c.iso2,
        round2(Number(st.lat)),
        round2(Number(st.lon)),
        String(st.type || 'Subdivision').trim()
      ]);
    }
  }
  admin1Index.sort((a, b) => a[0].localeCompare(b[0], 'en') || a[1].localeCompare(b[1], 'en'));

  // 7. Write dist/data/*.json
  const countriesPath = path.join(outDir, 'countries.json');
  const worldGeoPath = path.join(outDir, 'world-geo.json');
  const flagsPath = path.join(outDir, 'flags.json');
  const admin1IndexPath = path.join(outDir, 'admin1-index.json');

  const worldGeoObj = {
    type: 'FeatureCollection',
    features: geoFeatures,
    microstates: microstatesList,
    disputedTerritories
  };

  fs.writeFileSync(countriesPath, JSON.stringify(countries, null, 2));
  fs.writeFileSync(worldGeoPath, JSON.stringify(worldGeoObj));
  fs.writeFileSync(flagsPath, JSON.stringify(flagsMap));
  fs.writeFileSync(admin1IndexPath, JSON.stringify(admin1Index));

  // ===========================================================================
  // 8. Built-in Automated Integrity & Precision Verification Suite
  // ===========================================================================
  const errors = [];

  if (countries.length < 195) {
    errors.push(`Expected >= 195 sovereign countries, got ${countries.length}`);
  }
  if (missingFlagCount > 0) {
    errors.push(`Missing ${missingFlagCount} SVG flags in country-flag-icons/3x2`);
  }

  // Verify sorted alphabetically by name
  for (let i = 1; i < countries.length; i++) {
    if (countries[i - 1].name.localeCompare(countries[i].name, 'en') > 0) {
      errors.push(`Unsorted countries: ${countries[i - 1].name} > ${countries[i].name}`);
    }
  }

  // R6 P1-1 HARD VALIDATOR: Verify ALL 89 manifest photos have real photographer & exact license
  const manifestEntries = Object.entries(photoManifest);
  if (manifestEntries.length < 89) {
    errors.push(`Expected >= 89 photo manifest entries, got ${manifestEntries.length}`);
  }
  for (const [photoKey, entry] of manifestEntries) {
    const artist = String(entry?.artist || '').trim();
    const license = String(entry?.license || '').trim();
    if (!artist || FORBIDDEN_PHOTO_ARTIST_RE.test(artist)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty artist in assets/photos/manifest.json[${photoKey}]: "${artist}"`);
    }
    if (!license || FORBIDDEN_PHOTO_LICENSE_RE.test(license)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty license in assets/photos/manifest.json[${photoKey}]: "${license}"`);
    }
  }
  const FORBIDDEN_SATELLITE_BIOME_FILES = new Set([
    'File:Eurasian_steppe_belt.jpg',
    'File:Alps_2007-03-13_10.10UTC_1px-250m.jpg',
    'File:Sahara_real_color.jpg',
    'File:Bora_Bora_ISS006.jpg',
    'File:Amazon17_(5641020319).jpg'
  ]);
  for (const bKey of ['BIOME_STEPPE', 'BIOME_ALPINE', 'BIOME_DESERT', 'BIOME_ISLAND', 'BIOME_TROPICAL']) {
    const src = String(photoManifest[bKey]?.sourceFile || '');
    if (!src || FORBIDDEN_SATELLITE_BIOME_FILES.has(src)) {
      errors.push(`R7/R9 BIOME FAIL: ${bKey} must use a real unobstructed ground-level landscape photograph, got "${src}"`);
    }
  }

  // R6 P2-7 / R7 P2-4 HARD VALIDATOR: Verify compact admin1-index.json covers all Admin-1 subdivisions (3,758 after Spain 52->19 Autonomous Communities)
  if (admin1FilesRead !== countries.length) {
    errors.push(`R6 P2-7 FAIL: Expected ${countries.length} Admin-1 source files, read ${admin1FilesRead}`);
  }
  const expectedTotalAdmin1 = countries.reduce((sum, c) => sum + (c.admin1Count || 0), 0);
  if (admin1Index.length !== expectedTotalAdmin1 || admin1Index.length < 3700) {
    errors.push(`R6 P2-7 FAIL: admin1-index.json count mismatch (${admin1Index.length} entries vs ${expectedTotalAdmin1} sum across countries)`);
  }
  for (const tuple of admin1Index) {
    if (!Array.isArray(tuple) || tuple.length !== 5 || !tuple[0] || !tuple[1] || !Number.isFinite(tuple[2]) || !Number.isFinite(tuple[3]) || !tuple[4]) {
      errors.push(`R6 P2-7 FAIL: Malformed tuple in admin1-index.json: ${JSON.stringify(tuple)}`);
      break;
    }
  }
  const requiredAdmin1Spots = [
    ['Crimea', 'UA'],
    ['Sevastopol', 'UA'],
    ['California', 'US'],
    ['Hokkaidō', 'JP'],
    ['Bayern', 'DE'],
    ['Abai', 'KZ'],
    ['Trøndelag', 'NO']
  ];
  for (const [reqName, reqIso] of requiredAdmin1Spots) {
    if (!admin1Index.some(([n, iso]) => n === reqName && iso === reqIso)) {
      errors.push(`R6 P2-7 FAIL: Missing expected subdivision "${reqName}" (${reqIso}) in dist/data/admin1-index.json`);
    }
  }

  const byIso = new Map(countries.map(c => [c.iso2, c]));
  const featByIso = new Map(geoFeatures.map(f => [f.properties.iso2, f]));

  let borderColorCollisions = 0;
  let antimeridianJumps = 0;
  let outsideCentroidCount = 0;

  for (const c of countries) {
    if (!VALID_BIOMES.has(c.biome)) errors.push(`Invalid biome on ${c.iso2}: ${c.biome}`);
    if (!VALID_MUSIC_REGIONS.has(c.musicRegion)) errors.push(`Invalid musicRegion on ${c.iso2}: ${c.musicRegion}`);
    if (!VALID_SCALES.has(c.scaleId)) errors.push(`Invalid scaleId on ${c.iso2}: ${c.scaleId}`);
    if (!VALID_CONTINENTS.has(c.continent)) errors.push(`Invalid continent on ${c.iso2}: ${c.continent}`);
    if (!c.capital || !Number.isFinite(c.capitalLat) || !Number.isFinite(c.capitalLon)) {
      errors.push(`Missing capital/coords on ${c.iso2}`);
    }
    if (!Number.isFinite(c.population) || c.population <= 0) {
      errors.push(`Invalid population on ${c.iso2}: ${c.population}`);
    }
    if (!c.greeting || !c.greeting.native || !c.greeting.phraseNative || !c.greeting.romanized || !c.greeting.english || !c.greeting.langTag) {
      errors.push(`Incomplete greeting on ${c.iso2}`);
    }
    if (JSON.stringify(c.greeting).includes('{country}')) {
      errors.push(`Unreplaced {country} token in greeting on ${c.iso2}`);
    }
    if (!Array.isArray(c.instruments) || c.instruments.length < 2) {
      errors.push(`Insufficient instruments on ${c.iso2}`);
    } else {
      for (const inst of c.instruments) {
        if (!VALID_VOICES.has(inst.voiceType)) {
          errors.push(`Invalid voiceType on ${c.iso2}: ${inst.voiceType}`);
        }
      }
    }
    const wonderFields = ['animal', 'dish', 'landmark', 'unesco', 'festival', 'contribution', 'explorerFact', 'navigatorSummary', 'scholarNote', 'flagStory'];
    for (const wf of wonderFields) {
      if (!c.wonder?.[wf] || String(c.wonder[wf]).trim().length < 5) {
        errors.push(`Missing/short wonder.${wf} on ${c.iso2}`);
      }
    }
    if (!c.media?.photoFile || !fs.existsSync(path.join(rootDir, c.media.photoFile))) {
      errors.push(`Missing photoFile on disk for ${c.iso2}: ${c.media?.photoFile}`);
    } else {
      const pfBuf = fs.readFileSync(path.join(rootDir, c.media.photoFile));
      const pfSize = pfBuf.length;
      if (pfSize <= 8192) {
        errors.push(`V15 FAIL: Hero photoFile too small (${pfSize} B) on ${c.iso2}: ${c.media.photoFile}`);
      }
      const pfDims = readJpegDimensions(pfBuf);
      if (!pfDims) {
        errors.push(`V15 FAIL: Invalid JPEG magic bytes/SOF on ${c.iso2}: ${c.media.photoFile}`);
      } else if (pfDims.height > pfDims.width) {
        errors.push(`V15 FAIL: Portrait hero photo (${pfDims.width}x${pfDims.height}) on ${c.iso2}: ${c.media.photoFile}`);
      } else if (pfDims.width < 800) {
        errors.push(`V16 FAIL: Hero photo below 800px wide (${pfDims.width}x${pfDims.height}) on ${c.iso2}: ${c.media.photoFile}`);
      } else if (pfDims.width / pfDims.height < 1.25) {
        errors.push(`V16 FAIL: Near-square hero photo (${pfDims.width}x${pfDims.height}, ar=${(pfDims.width / pfDims.height).toFixed(2)}) on ${c.iso2}: ${c.media.photoFile}`);
      }
    }
    for (const wKind of ['wildlife', 'cuisine']) {
      const wp = c.media?.wonderPhotos?.[wKind];
      if (wp) {
        const wpPath = path.join(rootDir, wp.file || '');
        if (!wp.file || !fs.existsSync(wpPath)) {
          errors.push(`Missing wonderPhotos.${wKind}.file on disk for ${c.iso2}: ${wp.file}`);
        } else {
          const wpBuf = fs.readFileSync(wpPath);
          const wpSize = wpBuf.length;
          if (wpSize <= 8192) {
            errors.push(`V15 FAIL: Wonder photo too small (${wpSize} B) on ${c.iso2}.${wKind}: ${wp.file}`);
          }
          const wpDims = readJpegDimensions(wpBuf);
          if (!wpDims) {
            errors.push(`V15 FAIL: Invalid JPEG magic bytes/SOF on ${c.iso2}.${wKind}: ${wp.file}`);
          } else if (wpDims.height > wpDims.width) {
            errors.push(`V16 FAIL: Portrait wonder photo (${wpDims.width}x${wpDims.height}) on ${c.iso2}.${wKind}: ${wp.file}`);
          }
        }
        if (!wp.artist || FORBIDDEN_PHOTO_ARTIST_RE.test(wp.artist)) {
          errors.push(`V14 FAIL: Placeholder/empty wonderPhotos.${wKind}.artist on ${c.iso2}: "${wp.artist || ''}"`);
        }
        if (!wp.license || FORBIDDEN_PHOTO_LICENSE_RE.test(wp.license)) {
          errors.push(`V14 FAIL: Placeholder/empty wonderPhotos.${wKind}.license on ${c.iso2}: "${wp.license || ''}"`);
        }
        if (!wp.credit || FORBIDDEN_PHOTO_ARTIST_RE.test(wp.credit) || FORBIDDEN_PHOTO_LICENSE_RE.test(wp.credit)) {
          errors.push(`V14 FAIL: Placeholder/empty wonderPhotos.${wKind}.credit on ${c.iso2}: "${wp.credit || ''}"`);
        }
        if (!wp.commonsUrl || !/^https?:\/\//i.test(wp.commonsUrl)) {
          errors.push(`V14 FAIL: Missing wonderPhotos.${wKind}.commonsUrl on ${c.iso2}`);
        }
      }
    }
    if (!c.media?.photoCredit || FORBIDDEN_PHOTO_ARTIST_RE.test(c.media.photoCredit) || FORBIDDEN_PHOTO_LICENSE_RE.test(c.media.photoCredit)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty photoCredit on ${c.iso2}: "${c.media?.photoCredit || ''}"`);
    }
    if (!c.media?.photoArtist || FORBIDDEN_PHOTO_ARTIST_RE.test(c.media.photoArtist)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty photoArtist on ${c.iso2}: "${c.media?.photoArtist || ''}"`);
    }
    if (!c.media?.photoLicense || FORBIDDEN_PHOTO_LICENSE_RE.test(c.media.photoLicense)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty photoLicense on ${c.iso2}: "${c.media?.photoLicense || ''}"`);
    }
    if (!c.media?.biomeCredit || FORBIDDEN_PHOTO_ARTIST_RE.test(c.media.biomeCredit) || FORBIDDEN_PHOTO_LICENSE_RE.test(c.media.biomeCredit)) {
      errors.push(`R6 P1-1 FAIL: Placeholder/empty biomeCredit on ${c.iso2}: "${c.media?.biomeCredit || ''}"`);
    }
    if (c.iso2 === 'PE' && (!c.media.photoCredit.includes('Draceane') || !c.media.photoCredit.includes('CC BY-SA 4.0'))) {
      errors.push(`R6 P1-1 FAIL: Peru (PE) photoCredit must contain Draceane & CC BY-SA 4.0, got "${c.media.photoCredit}"`);
    }
    const expectedRep = c.media.photoFile.includes('biome_');
    if (c.media.isRepresentativeLandscape !== expectedRep) {
      errors.push(`R7 P1-2 FAIL: isRepresentativeLandscape mismatch on ${c.iso2}: expected ${expectedRep}, got ${c.media.isRepresentativeLandscape}`);
    }
    if (!c.media.photoTitle || !String(c.media.photoTitle).trim()) {
      errors.push(`R7 P1-2 FAIL: Missing photoTitle on ${c.iso2}`);
    }
    if (expectedRep && !String(c.media.photoCaption || '').startsWith('Representative regional landscape — ')) {
      errors.push(`R7 P1-2 FAIL: Representative photoCaption on ${c.iso2} must start with honest prefix, got "${c.media.photoCaption}"`);
    }
    const expectedHost = String(c.media.photoCommonsUrl || '').includes('en.wikipedia.org')
      ? 'English Wikipedia'
      : 'Wikimedia Commons';
    if (c.media.photoSourceHost !== expectedHost || !c.media.photoCredit.includes(expectedHost)) {
      errors.push(`R7 P2-5 FAIL: Source host mismatch on ${c.iso2}: expected "${expectedHost}", got host="${c.media.photoSourceHost}", credit="${c.media.photoCredit}"`);
    }
    if (c.iso2 === 'OM' && c.media.photoCredit !== 'Richard Bartz · CC BY-SA 3.0 · English Wikipedia') {
      errors.push(`R7 P2-5 FAIL: Oman (OM) photoCredit must read "Richard Bartz · CC BY-SA 3.0 · English Wikipedia", got "${c.media.photoCredit}"`);
    }
    if (!c.media?.secondaryBiomePhoto || !fs.existsSync(path.join(rootDir, c.media.secondaryBiomePhoto))) {
      errors.push(`Missing secondaryBiomePhoto on disk for ${c.iso2}: ${c.media?.secondaryBiomePhoto}`);
    }
    if (!Array.isArray(c.media?.filmstripChapters) || c.media.filmstripChapters.length !== 3) {
      errors.push(`Expected 3 filmstripChapters on ${c.iso2}`);
    }
    if (!flagsMap[c.iso2] || !flagsMap[c.iso2].startsWith('<svg')) {
      errors.push(`Invalid flag SVG for ${c.iso2}`);
    }
    if (!Array.isArray(c.landmarks) || c.landmarks.length < 3) {
      errors.push(`Expected >= 3 landmarks on ${c.iso2}, got ${c.landmarks?.length || 0}`);
    }
    if (c.iso2 !== 'JP' && c.instruments.some(i => /\b(koto|taiko|shakuhachi)\b/i.test(i.name))) {
      errors.push(`Cultural mismatch: Japanese instrument on non-JP ${c.iso2}`);
    }
    if (c.iso2 !== 'JP' && (c.scaleId === 'yo_pentatonic' || c.scaleId === 'in_pentatonic')) {
      errors.push(`Cultural scale mismatch (P1-1): Japanese scale '${c.scaleId}' on non-JP ${c.iso2}`);
    }
    if (['MN', 'KZ', 'KG', 'UZ', 'TM', 'TJ'].includes(c.iso2) && c.scaleId === 'chinese_pentatonic') {
      errors.push(`Cultural scale mismatch (P1-1): chinese_pentatonic on Steppe/Central Asia ${c.iso2}`);
    }
    if (['ET', 'ER', 'DJ', 'SO', 'MG', 'MU', 'SC', 'KM', 'KE', 'UG', 'TZ', 'RW', 'BI', 'SS'].includes(c.iso2) && c.scaleId === 'mbira_hexatonic') {
      errors.push(`Cultural scale mismatch (P1-1): Zimbabwean mbira_hexatonic on Horn/East/Island Africa ${c.iso2}`);
    }
    if (['IT', 'SM', 'VA', 'PT', 'PY', 'MT', 'AD'].includes(c.iso2) && c.musicTrackId === 'eu_es_flamenco' && c.iso2 !== 'AD') {
      errors.push(`Regional music mismatch (v22): eu_es_flamenco on ${c.iso2}`);
    }
    if (['BT', 'MV'].includes(c.iso2) && c.musicTrackId === 'wa_in_sitar') {
      errors.push(`Regional music mismatch (v22): wa_in_sitar on ${c.iso2}`);
    }
    if (['PL', 'CZ', 'SK', 'HU', 'LT', 'LV'].includes(c.iso2) && c.musicTrackId === 'eu_rs_balkan') {
      errors.push(`Regional music mismatch (v22): eu_rs_balkan on Central/Baltic Europe ${c.iso2}`);
    }
    if (['FI', 'EE'].includes(c.iso2) && c.musicTrackId === 'eu_ie_irish_jig') {
      errors.push(`Regional music mismatch (v22): eu_ie_irish_jig on Finnic ${c.iso2}`);
    }
    if (['KE', 'TZ', 'UG', 'RW', 'BI', 'SS', 'CD', 'CG', 'AO', 'CF'].includes(c.iso2) && c.musicTrackId === 'wa_zw_mbira') {
      errors.push(`Regional music mismatch (v22): wa_zw_mbira on East/Central Africa ${c.iso2}`);
    }
    if (['UG', 'SS'].includes(c.iso2) && c.musicTrackId === 'wa_et_ethio') {
      errors.push(`Regional music mismatch (v22): wa_et_ethio on East Africa ${c.iso2}`);
    }
    if (['RU', 'BY'].includes(c.iso2) && c.musicTrackId === 'eu_ua_bandura') {
      errors.push(`Regional music mismatch (v22): Ukrainian eu_ua_bandura on ${c.iso2}`);
    }
    if (c.iso2 === 'NP' && c.musicTrackId !== 'wa_np_sarangi') {
      errors.push(`Regional music mismatch (v22): NP must use wa_np_sarangi, got '${c.musicTrackId}'`);
    }
    if (c.iso2 === 'IL' && c.musicTrackId !== 'wa_il_klezmer') {
      errors.push(`Regional music mismatch (v22): IL must use wa_il_klezmer, got '${c.musicTrackId}'`);
    }
    if (c.iso2 === 'MX' && c.musicTrackId !== 'am_mx_mariachi') {
      errors.push(`Regional music mismatch (v22): MX must use am_mx_mariachi, got '${c.musicTrackId}'`);
    }
    if (c.iso2 === 'MV') {
      const mvTrackDesc = `${c.musicTrack?.title || ''} ${c.musicTrack?.sourceFile || ''}`;
      if (c.musicTrackId === 'wa_tz_taarab' || /tanzania|ngoma/i.test(mvTrackDesc)) {
        errors.push(`Regional music mismatch (v22): MV must NEVER use Tanzanian Ngoma (${c.musicTrackId}: ${mvTrackDesc.trim()})`);
      }
    }
    if (c.iso2 === 'BR' && c.scaleId !== 'brazilian_samba_choro') {
      errors.push(`Cultural scale mismatch (R9): BR must use brazilian_samba_choro, got '${c.scaleId}'`);
    }
    if (c.musicTrackId && Object.keys(musicManifest).length > 0 && !musicManifest[c.musicTrackId]) {
      errors.push(`Missing musicTrackId '${c.musicTrackId}' in assets/audio/music/manifest.json for ${c.iso2}`);
    }
    const VALID_MUSIC_AUTH_TIERS = new Set(['field_recording', 'archival_disc', 'studio_demo', 'regional_standin']);
    if (c.musicTrackId && musicManifest[c.musicTrackId]) {
      const mEntry = musicManifest[c.musicTrackId];
      if (mEntry.authenticity !== undefined) {
        if (!VALID_MUSIC_AUTH_TIERS.has(mEntry.authenticity)) {
          errors.push(`Invalid musicManifest authenticity tier for ${c.musicTrackId}: '${mEntry.authenticity}'`);
        }
        const expectedAuth = (
          (mEntry.authenticity === 'field_recording' ||
            mEntry.authenticity === 'archival_disc' ||
            mEntry.authenticity === 'studio_demo') &&
          Array.isArray(mEntry.originCountries) &&
          mEntry.originCountries.length > 0 &&
          !mEntry.originCountries.includes(c.iso2)
        ) ? 'regional_standin' : mEntry.authenticity;
        if (c.musicTrack?.authenticity !== expectedAuth) {
          errors.push(`musicTrack.authenticity mismatch for ${c.iso2}: expected '${expectedAuth}', got '${c.musicTrack?.authenticity}'`);
        }
      }
      if (Array.isArray(mEntry.originCountries)) {
        if (!Array.isArray(c.musicTrack?.originCountries) || JSON.stringify(c.musicTrack.originCountries) !== JSON.stringify(mEntry.originCountries)) {
          errors.push(`musicTrack.originCountries not preserved from manifest for ${c.iso2}`);
        }
      }
      if (Number.isFinite(Number(mEntry.durationSec)) && c.musicTrack?.durationSec !== Number(mEntry.durationSec)) {
        errors.push(`musicTrack.durationSec not preserved from manifest for ${c.iso2}: expected ${mEntry.durationSec}, got ${c.musicTrack?.durationSec}`);
      }
    }
    if (greetingsManifest[c.iso2]) {
      const gmEntry = greetingsManifest[c.iso2];
      for (const field of ['speaker', 'sourceFile', 'license', 'voiceSource']) {
        if (gmEntry[field] !== undefined && c.greetingAudio?.[field] !== gmEntry[field]) {
          errors.push(`greetingAudio.${field} not preserved from manifest for ${c.iso2}`);
        }
      }
    }
    if (/\b[A-Z]{2,}-[a-z]{2,}\b|\b[a-z]{2,}-[A-Z]{2,}\b/.test(c.greeting.romanized || '')) {
      errors.push(`ALL-CAPS phonetic syllable string in greeting.romanized on ${c.iso2}: ${c.greeting.romanized}`);
    }
    const admin1File = path.join(rootDir, 'assets', 'admin1', `${c.iso2}.json`);
    if (fs.existsSync(admin1File)) {
      try {
        const a1Bytes = fs.statSync(admin1File).size;
        if (a1Bytes >= 48 * 1024) {
          errors.push(`Admin-1 file for ${c.iso2} exceeds 48 KB limit: ${(a1Bytes / 1024).toFixed(1)} KB`);
        }
        const a1 = JSON.parse(fs.readFileSync(admin1File, 'utf8'));
        const a1States = Array.isArray(a1.states) ? a1.states : [];
        const a1Names = a1States.map(s => s.name);
        if (a1.count !== a1States.length) {
          errors.push(`Truncated Admin-1 file for ${c.iso2}: count=${a1.count} !== states.length=${a1States.length}`);
        }
        const expectedModernCounts = {
          CD: 26, NP: 7, MA: 10, GH: 16, KE: 47, CI: 14, PK: 7,
          UA: 27, RU: 83, NO: 15, LV: 43, SD: 18, IE: 29, AF: 34, KZ: 20
        };
        if (expectedModernCounts[c.iso2] && a1.count !== expectedModernCounts[c.iso2]) {
          errors.push(`Modern Admin-1 count mismatch (P1-2/P2-2) on ${c.iso2}: expected ${expectedModernCounts[c.iso2]}, got ${a1.count}`);
        }
        // Global P2-3: ZERO duplicate Admin-1 names in ANY country
        const normNames = a1Names.map(n => String(n || '').trim().toLowerCase());
        if (new Set(normNames).size !== normNames.length) {
          errors.push(`Duplicate Admin-1 subdivision names (P2-3) detected in assets/admin1/${c.iso2}.json`);
        }
        // Global P2-4 / R5 P2-2: 100% of Admin-1 label anchors strictly inside their largest polygon
        for (const st of a1States) {
          const rings = Array.isArray(st.rings) ? st.rings : [];
          if (!rings.length) {
            errors.push(`Empty rings on Admin-1 '${st.name}' in ${c.iso2}`);
            continue;
          }
          let largestRing = rings[0];
          let largestArea = -1;
          for (const r of rings) {
            const { area } = ringSignedAreaAndCentroid(r);
            if (area > largestArea) { largestArea = area; largestRing = r; }
          }
          if (!pointInRing(st.lon, st.lat, largestRing)) {
            errors.push(`Admin-1 label anchor outside largest polygon (P2-4) on ${c.iso2}:${st.name} (${st.lat}, ${st.lon})`);
          }
        }
        if (c.iso2 === 'MA') {
          if (a1Names.some(n => /la[aâ]youne|dakhla|ed-dahab|sakia/i.test(n))) {
            errors.push(`R5 P1-A violation: Western Sahara region still present in assets/admin1/MA.json`);
          }
          for (const st of a1States) {
            if (st.lat < WESTERN_SAHARA_LAT_CUT) {
              errors.push(`R5 P1-A violation: MA Admin-1 anchor '${st.name}' south of 27.6667°N (${st.lat})`);
            }
            for (const ring of st.rings) {
              for (const [, vLat] of ring) {
                if (vLat < WESTERN_SAHARA_LAT_CUT) {
                  errors.push(`R5 P1-A violation: MA Admin-1 '${st.name}' has polygon vertex south of 27.6667°N (${vLat})`);
                  break;
                }
              }
            }
          }
        }
        if (c.iso2 === 'UA') {
          for (const req of ['Crimea', 'Sevastopol', 'Kyiv (City)', 'Kyiv Oblast']) {
            if (!a1Names.includes(req)) {
              errors.push(`Missing UN-aligned UA Admin-1 '${req}' in assets/admin1/UA.json`);
            }
          }
        }
        if (c.iso2 === 'RU' && a1Names.some(n => /crim|sevast/i.test(n))) {
          errors.push(`Crimea/Sevastopol still present in assets/admin1/RU.json (P1-1 violation)`);
        }
        if (c.iso2 === 'NO') {
          const expectedNo = [
            'Agder', 'Akershus', 'Buskerud', 'Finnmark', 'Innlandet',
            'Møre og Romsdal', 'Nordland', 'Oslo', 'Rogaland', 'Telemark',
            'Troms', 'Trøndelag', 'Vestfold', 'Vestland', 'Østfold'
          ];
          if (a1Names.some(n => /bouvet|viken|vestfold og telemark|troms og finnmark|nord-trøndelag|hordaland|vest-agder|svalbard/i.test(n))) {
            errors.push(`Outdated NO county or Bouvet/Svalbard detected in assets/admin1/NO.json`);
          }
          for (const req of expectedNo) {
            if (!a1Names.includes(req)) {
              errors.push(`Missing 2024 NO county '${req}' in assets/admin1/NO.json`);
            }
          }
        }
        if (c.iso2 === 'SD' && (!a1Names.includes('West Kordofan') || a1Names.some(n => /abyei/i.test(n)))) {
          errors.push(`Unexpected SD Admin-1 states in assets/admin1/SD.json`);
        }
        if (c.iso2 === 'KZ') {
          if (a1Names.includes('South Kazakhstan')) {
            errors.push(`Outdated KZ 'South Kazakhstan' still present in assets/admin1/KZ.json`);
          }
          for (const req of ['Abai', 'Jetisu', 'Ulytau', 'Turkistan', 'Shymkent', 'Astana', 'Almaty', 'Almaty Region']) {
            if (!a1Names.includes(req)) {
              errors.push(`Missing post-2022 KZ unit '${req}' in assets/admin1/KZ.json`);
            }
          }
        }
        if (c.iso2 === 'IE' && (!a1Names.includes('Tipperary') || a1Names.includes('North Tipperary') || a1Names.includes('South Tipperary'))) {
          errors.push(`IE Tipperary merge missing in assets/admin1/IE.json`);
        }
        if (c.iso2 === 'AF' && (!a1Names.includes('Panjshir') || !a1Names.includes('Daykundi'))) {
          errors.push(`AF Panjshir/Daykundi missing in assets/admin1/AF.json`);
        }
        if (c.iso2 === 'ET' && a1.count < 11) {
          errors.push(`ET Admin-1 coverage regressed below 11 regions: ${a1.count}`);
        }
        if (c.iso2 === 'CD' && a1Names.some(n => /^katanga$/i.test(n) || /bas-congo|orientale/i.test(n))) {
          errors.push(`Outdated pre-2015 CD province names detected in assets/admin1/CD.json`);
        }
        if (c.iso2 === 'NP') {
          for (const req of ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim']) {
            if (!a1Names.includes(req)) {
              errors.push(`Missing modern NP province '${req}' in assets/admin1/NP.json`);
            }
          }
        }
        if (c.iso2 === 'PK') {
          if (a1Names.some(n => /northern areas|f\.?a\.?t\.?a/i.test(n))) {
            errors.push(`Outdated PK Northern Areas / FATA detected in assets/admin1/PK.json`);
          }
          if (!a1Names.includes('Gilgit-Baltistan') || !a1Names.includes('Khyber Pakhtunkhwa')) {
            errors.push(`Missing Gilgit-Baltistan or Khyber Pakhtunkhwa in assets/admin1/PK.json`);
          }
        }
        if (c.iso2 === 'ID' && (a1.count < 34 || !a1Names.includes('North Kalimantan'))) {
          errors.push(`Outdated ID provinces in assets/admin1/ID.json: count=${a1.count}`);
        }
        if (c.iso2 === 'IE' && new Set(a1Names).size !== a1Names.length) {
          errors.push(`Duplicate subdivision names detected in assets/admin1/IE.json`);
        }
        if (c.iso2 === 'LK') {
          for (const req of ['Colombo', 'Kandy', 'Galle', 'Jaffna']) {
            if (!a1Names.includes(req)) {
              errors.push(`Missing clean English LK district '${req}' in assets/admin1/LK.json`);
            }
          }
          if (a1Names.some(n => /[^\x00-\x7F]/.test(n))) {
            errors.push(`Unstripped Sinhala diacritics detected in assets/admin1/LK.json`);
          }
        }
        if (c.iso2 === 'JP') {
          if (a1.count !== 47) {
            errors.push(`Expected 47 JP prefectures in assets/admin1/JP.json, got ${a1.count}`);
          }
          const nonPref = a1States.filter(s => s.type !== 'Prefecture');
          if (nonPref.length > 0) {
            errors.push(`Non-Prefecture JP Admin-1 types detected in assets/admin1/JP.json: ${nonPref.map(s => `${s.name}:${s.type}`).join(', ')}`);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON in assets/admin1/${c.iso2}.json: ${err.message}`);
      }
    }
    if (c.continent !== 'Africa' && c.instruments.some(i => /\bdjembe\b/i.test(i.name))) {
      errors.push(`Cultural mismatch: African djembe on non-Africa ${c.iso2}`);
    }
    if (c.continent === 'Africa' && c.languageFamily === 'Indo-European') {
      errors.push(`Colonial languageFamily mismatch on Africa ${c.iso2}`);
    }
    if (/serves as a proud emblem of sovereignty/i.test(c.wonder.flagStory)) {
      errors.push(`Boilerplate flagStory on ${c.iso2}`);
    }
    if (/Harvest Masquerade & Griot Storytelling Nights/i.test(c.wonder.festival)) {
      errors.push(`Boilerplate festival on ${c.iso2}`);
    }
    if (c.musicTrack?.file && !fs.existsSync(path.join(rootDir, c.musicTrack.file))) {
      errors.push(`Missing musicTrack file on disk for ${c.iso2}: ${c.musicTrack.file}`);
    }

    // Check graph coloring
    for (const b of c.borders) {
      const nb = byIso.get(b);
      if (nb && nb.colorIndex === c.colorIndex) borderColorCollisions++;
    }

    // Check geometry & centroid containment
    const feat = featByIso.get(c.iso2);
    if (!feat) {
      errors.push(`Missing GeoJSON feature for ${c.iso2}`);
    } else {
      const polys = feat.geometry.type === 'Polygon' ? [feat.geometry.coordinates] : feat.geometry.coordinates;
      for (const poly of polys) {
        for (const ring of poly) {
          for (let i = 1; i < ring.length; i++) {
            if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) antimeridianJumps++;
          }
        }
      }
      if (!pointInPolygons(c.lon, c.lat, polys)) {
        outsideCentroidCount++;
        errors.push(`Centroid (${c.lat}, ${c.lon}) outside polygon for ${c.iso2} (${c.name})`);
      }
    }
  }

  if (borderColorCollisions > 0) {
    errors.push(`Found ${borderColorCollisions} neighboring border colorIndex collisions`);
  }
  if (antimeridianJumps > 0) {
    errors.push(`Found ${antimeridianJumps} unsplit antimeridian polygon segments`);
  }

  // P1-1: Verify UN GA Res 68/262 Crimea -> Ukraine geometry & intact RU/UA mainland
  const uaFeat = featByIso.get('UA');
  const ruFeat = featByIso.get('RU');
  if (!uaFeat || !ruFeat) {
    errors.push('Missing UA or RU GeoJSON feature for Crimea geometric verification');
  } else {
    const uaPolys = uaFeat.geometry.type === 'Polygon' ? [uaFeat.geometry.coordinates] : uaFeat.geometry.coordinates;
    const ruPolys = ruFeat.geometry.type === 'Polygon' ? [ruFeat.geometry.coordinates] : ruFeat.geometry.coordinates;
    if (!pointInPolygons(34.10, 44.95, uaPolys)) errors.push('P1-1 FAIL: Simferopol (34.10, 44.95) is NOT inside UA');
    if (pointInPolygons(34.10, 44.95, ruPolys)) errors.push('P1-1 FAIL: Simferopol (34.10, 44.95) is STILL inside RU');
    if (!pointInPolygons(33.52, 44.62, uaPolys)) errors.push('P1-1 FAIL: Sevastopol (33.52, 44.62) is NOT inside UA');
    if (pointInPolygons(33.52, 44.62, ruPolys)) errors.push('P1-1 FAIL: Sevastopol (33.52, 44.62) is STILL inside RU');
    if (!pointInPolygons(37.62, 55.75, ruPolys)) errors.push('P1-1 FAIL: Moscow (37.62, 55.75) is NOT inside RU');
    if (!pointInPolygons(39.72, 45.03, ruPolys)) errors.push('P1-1 FAIL: Krasnodar (39.72, 45.03) is NOT inside RU');
    if (!pointInPolygons(30.52, 50.45, uaPolys)) errors.push('P1-1 FAIL: Kyiv (30.52, 50.45) is NOT inside UA');
  }

  // R5 P1-A: Verify Full Western Sahara Disputed Territory (south of 27.6667°N) & clipped Morocco (north of 27.6667°N)
  const ehTerr = disputedTerritories.find(t => t.id === 'EH');
  const maFeat = featByIso.get('MA');
  const mrFeat = featByIso.get('MR');
  if (!ehTerr || ehTerr.name !== 'Western Sahara' || !ehTerr.geometry || !maFeat || !mrFeat) {
    errors.push('R5 P1-A FAIL: Western Sahara (EH), Morocco (MA), or Mauritania (MR) missing in world-geo.json');
  } else {
    const ehPolys = ehTerr.geometry.type === 'Polygon' ? [ehTerr.geometry.coordinates] : ehTerr.geometry.coordinates;
    const maPolys = maFeat.geometry.type === 'Polygon' ? [maFeat.geometry.coordinates] : maFeat.geometry.coordinates;
    const mrPolys = mrFeat.geometry.type === 'Polygon' ? [mrFeat.geometry.coordinates] : mrFeat.geometry.coordinates;

    // Verify clean 27.6667°N split with positive area and no latitude spillover
    const ehArea = ehPolys.reduce((s, p) => s + ringSignedAreaAndCentroid(p[0]).area, 0);
    const maArea = maPolys.reduce((s, p) => s + ringSignedAreaAndCentroid(p[0]).area, 0);
    if (ehArea < 18) {
      errors.push(`R5 P1-A FAIL: Western Sahara area too small (${ehArea.toFixed(2)} sq deg; expected full territory > 18 sq deg)`);
    }
    if (maArea < 30 || maArea > 55) {
      errors.push(`R5 P1-A FAIL: Clipped Morocco area out of range (${maArea.toFixed(2)} sq deg)`);
    }
    if (maFeat.bbox[1] < WESTERN_SAHARA_LAT_CUT) {
      errors.push(`R5 P1-A FAIL: Morocco southern bbox edge (${maFeat.bbox[1]}°N) extends south of ${WESTERN_SAHARA_LAT_CUT}°N`);
    }
    if (ehTerr.bbox[3] > round2(WESTERN_SAHARA_LAT_CUT) + 1e-6) {
      errors.push(`R5 P1-A FAIL: Western Sahara northern bbox edge (${ehTerr.bbox[3]}°N) extends north of 27.67°N`);
    }
    if (!pointInPolygons(ehTerr.lon, ehTerr.lat, ehPolys)) {
      errors.push(`R5 P1-A FAIL: Western Sahara centroid (${ehTerr.lat}, ${ehTerr.lon}) outside its polygon`);
    }

    // Strict territorial point checks for EH, MA, and MR
    const ehPoints = [
      ['Laayoune', 27.15, -13.20],
      ['Smara', 26.74, -11.67],
      ['Boujdour', 26.12, -14.45], // Town interior (Cape Bojador 50m coast crosses 26.13°N at -14.477°W)
      ['Dakhla', 23.71, -15.94],
      ['Aousserd', 22.55, -14.33],
      ['Bir Lehlou', 26.25, -9.55],
      ['Eastern Strip', 24.20, -13.10]
    ];
    for (const [label, pLat, pLon] of ehPoints) {
      if (!pointInPolygons(pLon, pLat, ehPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is NOT inside Western Sahara (EH)`);
      }
      if (pointInPolygons(pLon, pLat, maPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is STILL inside Morocco (MA)`);
      }
      if (pointInPolygons(pLon, pLat, mrPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is inside Mauritania (MR)`);
      }
    }
    // Also verify Cape Bojador exact tip (26.13, -14.48) is NOT inside MA or MR and sits on EH's coast (< 0.01°)
    if (pointInPolygons(-14.48, 26.13, maPolys) || pointInPolygons(-14.48, 26.13, mrPolys)) {
      errors.push('R5 P1-A FAIL: Boujdour Cape (26.13, -14.48) falsely falls inside MA or MR');
    }
    if (minDistToPolyEdges(-14.48, 26.13, ehPolys[0]) > 0.01) {
      errors.push('R5 P1-A FAIL: Boujdour Cape (26.13, -14.48) is > 0.01° from EH coastline');
    }

    const maPoints = [
      ['Rabat', 34.02, -6.84],
      ['Marrakech', 31.63, -7.98],
      ['Agadir', 30.43, -9.60],
      ['Tan-Tan', 28.44, -11.10]
    ];
    for (const [label, pLat, pLon] of maPoints) {
      if (!pointInPolygons(pLon, pLat, maPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is NOT inside Morocco (MA)`);
      }
      if (pointInPolygons(pLon, pLat, ehPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is inside Western Sahara (EH)`);
      }
    }

    const mrPoints = [
      ['Nouakchott', 18.08, -15.97],
      ['Nouadhibou', 20.93, -17.03]
    ];
    for (const [label, pLat, pLon] of mrPoints) {
      if (!pointInPolygons(pLon, pLat, mrPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is NOT inside Mauritania (MR)`);
      }
      if (pointInPolygons(pLon, pLat, ehPolys)) {
        errors.push(`R5 P1-A FAIL: ${label} (${pLat}, ${pLon}) is inside Western Sahara (EH)`);
      }
    }
  }

  // Verify world-geo.json size < 1.5 MB and admin1-index.json compact
  const countriesBytes = fs.statSync(countriesPath).size;
  const worldGeoBytes = fs.statSync(worldGeoPath).size;
  const flagsBytes = fs.statSync(flagsPath).size;
  const admin1IndexBytes = fs.statSync(admin1IndexPath).size;
  if (worldGeoBytes >= 1.5 * 1024 * 1024) {
    errors.push(`world-geo.json exceeds 1.5 MB limit: ${(worldGeoBytes / (1024 * 1024)).toFixed(2)} MB`);
  }
  if (admin1IndexBytes >= 250 * 1024) {
    errors.push(`admin1-index.json exceeds 250 KB compact budget: ${(admin1IndexBytes / 1024).toFixed(1)} KB`);
  }

  // Verify latLonToVec3 / vec3ToLatLon roundtrip precision < 0.001° on 8 global cities
  const testCities = [
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
    { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 },
    { name: 'Cairo', lat: 30.0444, lon: 31.2357 },
    { name: 'Reykjavik', lat: 64.1466, lon: -21.9426 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'Cape Town', lat: -33.9249, lon: 18.4241 }
  ];
  let maxRoundtripErr = 0;
  for (const city of testCities) {
    const v = latLonToVec3(city.lat, city.lon, 10);
    const rt = vec3ToLatLon(v);
    const dLat = Math.abs(rt.lat - city.lat);
    let dLon = Math.abs(rt.lon - city.lon);
    if (dLon > 180) dLon = 360 - dLon;
    const err = Math.max(dLat, dLon);
    if (err > maxRoundtripErr) maxRoundtripErr = err;
    if (err >= 0.001) {
      errors.push(`Roundtrip error >= 0.001° on ${city.name}: ${err.toFixed(6)}°`);
    }
  }

  if (errors.length > 0) {
    console.error('❌ Data preparation verification FAILED:');
    for (const e of errors.slice(0, 30)) console.error('  -', e);
    if (errors.length > 30) console.error(`  ... and ${errors.length - 30} more errors`);
    process.exit(1);
  }

  // Print clean summary
  const continentCounts = {};
  const colorCounts = new Array(8).fill(0);
  let dedicatedPhotoCount = 0;
  let wonderWildlifeCount = 0;
  let wonderCuisineCount = 0;
  let wonderCountryCount = 0;
  for (const c of countries) {
    continentCounts[c.continent] = (continentCounts[c.continent] || 0) + 1;
    colorCounts[c.colorIndex]++;
    if (!c.media.photoFile.includes('biome_')) dedicatedPhotoCount++;
    if (c.media.wonderPhotos?.wildlife) wonderWildlifeCount++;
    if (c.media.wonderPhotos?.cuisine) wonderCuisineCount++;
    if (c.media.wonderPhotos?.wildlife || c.media.wonderPhotos?.cuisine) wonderCountryCount++;
  }

  const sampleCheck = ['JP', 'FR', 'US', 'RU', 'NO', 'AU', 'BR', 'EG', 'IN', 'SG', 'IS', 'PE', 'XK', 'VA', 'TV']
    .map(code => {
      const c = byIso.get(code);
      return `${code}(${c.lat},${c.lon})`;
    }).join(' | ');

  console.log('✅ Living World Atlas data prepared & verified cleanly!');
  console.log(`   Countries: ${countries.length} sovereign nations (${microstatesList.length} microstates) + ${disputedTerritories.length} disputed territory (${disputedTerritories.map(t => `${t.id}:${t.name}`).join(', ')})`);
  console.log(`   Crimea UN GA Res 68/262 Check: Simferopol & Sevastopol strictly inside UA & outside RU | Kyiv in UA | Moscow & Krasnodar in RU (PASS)`);
  console.log(`   Western Sahara 27.6667°N Split Check: Laayoune, Smara, Boujdour, Dakhla, Aousserd, Bir Lehlou, Eastern Strip inside EH & outside MA/MR | Rabat, Marrakech, Agadir, Tan-Tan inside MA | Nouakchott, Nouadhibou inside MR (PASS)`);
  console.log(`   Continents: ${Object.entries(continentCounts).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  console.log(`   Photos: ${dedicatedPhotoCount}/${countries.length} dedicated landscape hero photos (0 portrait crops) + ${countries.length - dedicatedPhotoCount} biome fallbacks (${manifestEntries.length} verified Wikimedia credits, 0 placeholders)`);
  console.log(`   Wonder Photos: ${wonderWildlifeCount} wildlife + ${wonderCuisineCount} cuisine = ${wonderWildlifeCount + wonderCuisineCount} verified real photos across ${wonderCountryCount}/${countries.length} countries (0 placeholders)`);
  console.log(`   Admin-1 Search Index: ${admin1Index.length} subdivisions across ${admin1FilesRead} countries`);
  console.log(`   Flags: ${Object.keys(flagsMap).length} inline 3:2 SVGs (0 missing)`);
  console.log(`   Graph Coloring: 0 border collisions; palette distribution = [${colorCounts.join(', ')}]`);
  console.log(`   Centroid Interior Check: ${countries.length - outsideCentroidCount}/${countries.length} strictly inside polygons (0 outside)`);
  console.log(`   Coordinate Roundtrip Max Error (8 cities): ${maxRoundtripErr.toExponential(2)}° (< 0.001° PASS)`);
  console.log(`   Sample Centroids: ${sampleCheck}`);
  console.log(`   Output Sizes:`);
  console.log(`     - dist/data/countries.json    : ${(countriesBytes / 1024).toFixed(1)} KB`);
  console.log(`     - dist/data/world-geo.json    : ${(worldGeoBytes / 1024).toFixed(1)} KB (${(worldGeoBytes / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`     - dist/data/flags.json        : ${(flagsBytes / 1024).toFixed(1)} KB`);
  console.log(`     - dist/data/admin1-index.json : ${(admin1IndexBytes / 1024).toFixed(1)} KB (${admin1IndexBytes} B)`);
}

main();

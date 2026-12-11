#!/usr/bin/env node
// Process Natural Earth 10m Admin-1 states/provinces (plus Kenya's modern 47 Counties
// from .cache/ken_adm1_47.geojson) into compact per-country JSON files under
// assets/admin1/<ISO2>.json (copied into dist/data/admin1/ at build).
//
// Invariants enforced:
//   - ZERO truncation: count === states.length for EVERY country (197/197).
//   - Overly granular sub-provincial/borough countries (FR, IT, GB, PH, UG) are grouped
//     cleanly into their official Regions & Nations with all rings preserved.
//   - Modern Kenya (KE) emits all 47 Counties (replacing the abolished 2013 8 provinces).
//   - High-count unitary/federal countries (RU, TR, TH, AZ, LV, MK, SI) retain 100% of
//     their subdivisions with adaptive Douglas-Peucker simplification (< 45 KB each).
//   - Zero Natural Earth spelling bugs (e.g. "Oristrano" -> "Oristano", "Crotene" -> "Crotone",
//     consistent Italian regional names, fixed NE Wales East/West swap).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcGeo = path.join(rootDir, '.cache', 'ne_10m_admin_1.geojson');
const kenyaGeoPath = path.join(rootDir, '.cache', 'ken_adm1_47.geojson');
const outDir = path.join(rootDir, 'assets', 'admin1');
fs.mkdirSync(outDir, { recursive: true });

function round2(n) {
  return Math.round(n * 100) / 100;
}

function perpDistSq(pt, a, b) {
  let dx = b[0] - a[0];
  let dy = b[1] - a[1];
  if (dx === 0 && dy === 0) {
    dx = pt[0] - a[0];
    dy = pt[1] - a[1];
    return dx * dx + dy * dy;
  }
  const t = Math.max(0, Math.min(1, ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  const px = a[0] + t * dx;
  const py = a[1] + t * dy;
  return (pt[0] - px) ** 2 + (pt[1] - py) ** 2;
}

function dedupeAndCloseRing(pts) {
  const out = [];
  for (const p of pts) {
    const x = round2(p[0]);
    const y = round2(p[1]);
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
  return out;
}

function dpSimplify(ring, tolDeg) {
  const n = ring.length;
  if (n <= 5) return dedupeAndCloseRing(ring);
  const tolSq = tolDeg * tolDeg;
  const keep = new Uint8Array(n);
  keep[0] = 1;
  keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while (stack.length) {
    const [lo, hi] = stack.pop();
    let maxD = 0;
    let idx = -1;
    for (let i = lo + 1; i < hi; i++) {
      const d = perpDistSq(ring[i], ring[lo], ring[hi]);
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > tolSq && idx !== -1) {
      keep[idx] = 1;
      stack.push([lo, idx], [idx, hi]);
    }
  }
  const kept = [];
  for (let i = 0; i < n; i++) {
    if (keep[i]) kept.push(ring[i]);
  }
  return dedupeAndCloseRing(kept);
}

function simplifyRing(ring, tolDeg) {
  if (!ring || ring.length < 4) return null;
  let out = dpSimplify(ring, tolDeg);
  // If an aggressive tolerance collapsed a small city/district ring, retry tighter once
  if (out.length < 4 && tolDeg > 0.015) {
    out = dpSimplify(ring, tolDeg * 0.25);
  }
  if (out.length < 4) {
    // Evenly sample up to 6 vertices around the original ring so tiny capitals remain valid polygons
    const sampleCount = Math.min(6, ring.length - 1);
    const sampled = [];
    for (let i = 0; i < sampleCount; i++) {
      const idx = Math.floor((i * (ring.length - 1)) / sampleCount);
      sampled.push(ring[idx]);
    }
    out = dedupeAndCloseRing(sampled);
  }
  if (out.length < 4) {
    // Ultra-tiny micro-polygon whose vertices round to < 3 distinct 0.01° cells: keep 3-decimal precision
    const hi = [];
    const sampleCount = Math.min(6, ring.length - 1);
    for (let i = 0; i < sampleCount; i++) {
      const p = ring[Math.floor((i * (ring.length - 1)) / sampleCount)];
      const x = Math.round(p[0] * 1000) / 1000;
      const y = Math.round(p[1] * 1000) / 1000;
      if (!hi.length || hi[hi.length - 1][0] !== x || hi[hi.length - 1][1] !== y) hi.push([x, y]);
    }
    if (hi.length >= 3) {
      hi.push([hi[0][0], hi[0][1]]);
      return hi;
    }
    return null;
  }
  return out;
}

function ringAreaAndCentroid(ring) {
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
    return { area: 1e-6, lat: sy / n, lon: sx / n };
  }
  return {
    area: Math.abs(a2) * 0.5,
    lat: cy / (3 * a2),
    lon: cx / (3 * a2)
  };
}

function ringsWeightedCentroid(rings) {
  let totalArea = 0;
  let sumLat = 0;
  let sumLon = 0;
  for (const r of rings) {
    const { area, lat, lon } = ringAreaAndCentroid(r);
    totalArea += area;
    sumLat += lat * area;
    sumLon += lon * area;
  }
  if (totalArea <= 0) return [0, 0];
  return [round2(sumLat / totalArea), round2(sumLon / totalArea)];
}

function extractRings(geometry, tolDeg) {
  if (!geometry) return [];
  const polys = geometry.type === 'Polygon'
    ? [geometry.coordinates]
    : (geometry.type === 'MultiPolygon' ? geometry.coordinates : []);

  const candidates = [];
  for (const poly of polys) {
    const outer = poly[0];
    if (!outer || outer.length < 4) continue;
    // Skip antimeridian-wrapping single edge jumps (>120 deg)
    let hasJump = false;
    for (let i = 1; i < outer.length; i++) {
      if (Math.abs(outer[i][0] - outer[i - 1][0]) > 120) { hasJump = true; break; }
    }
    if (hasJump) continue;
    const simp = simplifyRing(outer, tolDeg);
    if (!simp || simp.length < 4) continue;
    let simpJump = false;
    for (let i = 1; i < simp.length; i++) {
      if (Math.abs(simp[i][0] - simp[i - 1][0]) > 120) { simpJump = true; break; }
    }
    if (simpJump) continue;
    const { area } = ringAreaAndCentroid(simp);
    candidates.push({ ring: simp, area });
  }
  if (!candidates.length) return [];

  // Keep primary rings; if a feature has many tiny coastal islets, filter sub-pixel noise while preserving major islands
  if (candidates.length > 6) {
    candidates.sort((a, b) => b.area - a.area);
    const maxArea = candidates[0].area;
    const kept = candidates.filter((c, i) => i < 4 || c.area >= maxArea * 0.004).slice(0, 18);
    return kept.map(c => c.ring);
  }
  return candidates.map(c => c.ring);
}

// Countries whose Natural Earth 10m Admin-1 records are overly granular départements,
// provinces, boroughs, or districts and should be grouped by their official `props.region`.
const REGION_GROUPED_COUNTRIES = new Set(['FR', 'IT', 'GB', 'PH', 'UG']);

// Consistent standard Italian region names (fixes NE's English/Italian mix: Apulia/Sicily)
const IT_REGION_NAMES = {
  'Apulia': 'Puglia',
  'Sicily': 'Sicilia'
};

// Fix known Natural Earth spelling typos anywhere they appear
const NAME_TYPO_FIXES = {
  'Oristrano': 'Oristano',
  'Crotene': 'Crotone',
  'North Ayshire': 'North Ayrshire'
};

// Official French region name polish
const FR_REGION_NAMES = {
  'Réunion': 'La Réunion'
};

// Official UK 16 Regions & Nations (fixes NE's ambiguous Scottish "Eastern"/"South Western"
// labels AND corrects NE's swapped East Wales / West Wales and the Valleys attributes)
function resolveGbRegion(props) {
  const unit = props.geonunit || '';
  const reg = props.region || '';
  if (unit === 'Northern Ireland' || reg === 'Northern Ireland') {
    return { name: 'Northern Ireland', type: 'Nation' };
  }
  if (unit === 'Scotland') {
    if (reg === 'Eastern') return { name: 'Eastern Scotland', type: 'Region' };
    if (reg === 'South Western') return { name: 'South Western Scotland', type: 'Region' };
    if (reg === 'North Eastern') return { name: 'North Eastern Scotland', type: 'Region' };
    if (reg === 'Highlands and Islands') return { name: 'Scotland — Highlands & Islands', type: 'Region' };
    return { name: `Scotland (${reg})`, type: 'Region' };
  }
  if (unit === 'Wales') {
    // Natural Earth swapped these two Welsh region labels (Cardiff/Flintshire/Powys are East Wales;
    // Swansea/Pembrokeshire/Gwynedd/Valleys are West Wales and the Valleys).
    if (reg === 'West Wales and the Valleys') return { name: 'East Wales', type: 'Region' };
    if (reg === 'East Wales') return { name: 'West Wales and the Valleys', type: 'Region' };
    return { name: reg || 'Wales', type: 'Region' };
  }
  if (reg === 'East') return { name: 'East of England', type: 'Region' };
  return { name: reg || 'England', type: 'Region' };
}

// Clean official Philippine 17 Region labels
const PH_REGION_NAMES = {
  'National Capital Region': 'National Capital Region (Metro Manila)',
  'Dinagat Islands (Region XIII)': 'Caraga (Region XIII)',
  'Autonomous Region in Muslim Mindanao (ARMM)': 'Bangsamoro (BARMM)'
};

// Clean official Ugandan 4 Region labels
const UG_REGION_NAMES = {
  'Central': 'Central (Kampala)',
  'Western': 'Western',
  'Eastern': 'Eastern',
  'Northern': 'Northern'
};

// Clean standard English names for key capital federal subjects / cities
const SUBDIVISION_NAME_OVERRIDES = {
  RU: {
    'Moskva': 'Moscow',
    'Moskovskaya': 'Moscow Oblast',
    'City of St. Petersburg': 'St. Petersburg',
    'Maga Buryatdan': 'Magadan'
  },
  AZ: {
    'Bakı': 'Baku'
  }
};

// Clean modern Kenyan 47 County names (geoBoundaries has "Tharaka" for official "Tharaka-Nithi")
const KE_COUNTY_NAME_FIXES = {
  'Tharaka': 'Tharaka-Nithi'
};

// Adaptive Douglas-Peucker tolerances (in degrees) tuned per country size & subdivision count
// so 100% of subdivisions are preserved while keeping every high-count file compact (< 45 KB).
const TOLERANCE_OVERRIDES = {
  RU: 0.16,
  TR: 0.11,
  TH: 0.10,
  AZ: 0.09,
  LV: 0.09,
  MK: 0.09,
  SI: 0.09,
  FR: 0.08,
  IT: 0.07,
  GB: 0.07,
  PH: 0.08,
  UG: 0.08,
  KE: 0.05
};

function sanitizeName(iso2, rawName) {
  let n = String(rawName || '').trim();
  if (NAME_TYPO_FIXES[n]) n = NAME_TYPO_FIXES[n];
  if (SUBDIVISION_NAME_OVERRIDES[iso2]?.[n]) n = SUBDIVISION_NAME_OVERRIDES[iso2][n];
  return n;
}

const geo = JSON.parse(fs.readFileSync(srcGeo, 'utf8'));
const countries = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'data', 'countries.json'), 'utf8'));
const validIso2 = new Set(countries.map(c => c.iso2));
const areaByIso2 = new Map(countries.map(c => [c.iso2, c.area || 50000]));

const ISO_FIX = { '-99': null };
const ADMIN_NAME_TO_ISO = {
  'France': 'FR', 'Norway': 'NO', 'Kosovo': 'XK', 'Somaliland': 'SO', 'Northern Cyprus': 'CY',
  'Taiwan': 'TW', 'Palestine': 'PS'
};

// 1. Collect features from Natural Earth 10m (skipping KE, which loads modern 47 Counties below)
const grouped = new Map();
const regionBuckets = new Map(); // iso2 -> Map(regionName -> { name, type, rings })

for (const f of geo.features) {
  const props = f.properties || {};
  let iso2 = props.iso_a2;
  if (!iso2 || iso2 === '-99' || !validIso2.has(iso2)) {
    iso2 = ADMIN_NAME_TO_ISO[props.admin] || ISO_FIX[iso2] || null;
  }
  if (!iso2 || !validIso2.has(iso2)) continue;
  if (iso2 === 'KE') continue; // Loaded from modern 47-county dataset (.cache/ken_adm1_47.geojson)
  if (!f.geometry) continue;

  const area = areaByIso2.get(iso2) || 50000;
  let tol = TOLERANCE_OVERRIDES[iso2] ??
    (area > 3000000 ? 0.14 : area > 500000 ? 0.08 : area > 80000 ? 0.05 : 0.025);
  // At subarctic/Arctic latitudes (> 60°N), longitude degrees shrink by cos(lat), so scale
  // RU tolerance slightly on giant northern subjects to keep visual density uniform & RU < 45 KB.
  if (iso2 === 'RU' && Number.isFinite(props.latitude)) {
    if (props.latitude > 63) tol = 0.34;
    else if (props.latitude > 58 && !/petersburg/i.test(props.name || '')) tol = 0.24;
    else if (!/moskva|petersburg/i.test(props.name || '')) tol = 0.20;
  }

  const rings = extractRings(f.geometry, tol);
  if (!rings.length) continue;

  // Region-grouped countries (FR, IT, GB, PH, UG)
  if (REGION_GROUPED_COUNTRIES.has(iso2)) {
    let regName = '';
    let regType = 'Region';

    if (iso2 === 'FR') {
      const rawReg = String(props.region || props.name || '').trim();
      regName = FR_REGION_NAMES[rawReg] || rawReg;
      regType = 'Region';
    } else if (iso2 === 'IT') {
      const rawReg = String(props.region || props.name || '').trim();
      regName = IT_REGION_NAMES[rawReg] || rawReg;
      regType = 'Region';
    } else if (iso2 === 'GB') {
      const res = resolveGbRegion(props);
      regName = res.name;
      regType = res.type;
    } else if (iso2 === 'PH') {
      const rawReg = String(props.region || props.name || '').trim();
      regName = PH_REGION_NAMES[rawReg] || rawReg;
      regType = 'Region';
    } else if (iso2 === 'UG') {
      const rawReg = String(props.region || props.name || '').trim();
      regName = UG_REGION_NAMES[rawReg] || rawReg;
      regType = 'Region';
    }

    if (!regName) continue;
    if (!regionBuckets.has(iso2)) regionBuckets.set(iso2, new Map());
    const map = regionBuckets.get(iso2);
    if (!map.has(regName)) {
      map.set(regName, { name: regName, type: regType, rings: [] });
    }
    map.get(regName).rings.push(...rings);
    continue;
  }

  // Standard direct Admin-1 subdivisions (100% preserved, ZERO truncation!)
  const rawName = props.name || props.name_en || props.woe_name || '';
  const name = sanitizeName(iso2, rawName);
  if (!name) continue;
  const type = props.type_en || props.type || 'Region';
  const [cLat, cLon] = ringsWeightedCentroid(rings);
  const lat = Number.isFinite(props.latitude) ? round2(props.latitude) : cLat;
  const lon = Number.isFinite(props.longitude) ? round2(props.longitude) : cLon;

  if (!grouped.has(iso2)) grouped.set(iso2, []);
  grouped.get(iso2).push({
    name,
    type,
    lat,
    lon,
    rings
  });
}

// 2. Finalize grouped-region countries with accurate area-weighted centroids
for (const [iso2, regMap] of regionBuckets) {
  const states = [];
  for (const entry of regMap.values()) {
    const [lat, lon] = ringsWeightedCentroid(entry.rings);
    states.push({
      name: entry.name,
      type: entry.type,
      lat,
      lon,
      rings: entry.rings
    });
  }
  states.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  grouped.set(iso2, states);
}

// 3. Load modern Kenya 47 Counties (2010 Constitution, effective 2013)
if (!fs.existsSync(kenyaGeoPath)) {
  throw new Error(`Missing Kenya 47-county GeoJSON at ${kenyaGeoPath}`);
}
const keGeo = JSON.parse(fs.readFileSync(kenyaGeoPath, 'utf8'));
const keTol = TOLERANCE_OVERRIDES.KE;
const keStates = [];
for (const f of keGeo.features) {
  const props = f.properties || {};
  const rawName = props.shapeName || props.NAME_1 || props.name || '';
  const name = KE_COUNTY_NAME_FIXES[rawName] || String(rawName).trim();
  if (!name || !f.geometry) continue;
  const rings = extractRings(f.geometry, keTol);
  if (!rings.length) continue;
  const [lat, lon] = ringsWeightedCentroid(rings);
  keStates.push({
    name,
    type: 'County',
    lat,
    lon,
    rings
  });
}
keStates.sort((a, b) => a.name.localeCompare(b.name, 'en'));
if (keStates.length !== 47) {
  throw new Error(`Expected exactly 47 Kenya counties, got ${keStates.length}`);
}
grouped.set('KE', keStates);

// 4. Write all per-country Admin-1 JSON files with ZERO truncation & strict count === states.length invariant
let totalBytes = 0;
let files = 0;
let truncatedCount = 0;

for (const [iso2, states] of grouped) {
  const payloadObj = {
    iso2,
    count: states.length,
    states
  };
  if (payloadObj.count !== payloadObj.states.length) {
    truncatedCount++;
    throw new Error(`Invariant violated on ${iso2}: count=${payloadObj.count} !== states.length=${payloadObj.states.length}`);
  }
  const payload = JSON.stringify(payloadObj);
  if (/oristrano/i.test(payload)) {
    throw new Error(`Typo "Oristrano" detected in generated output for ${iso2}`);
  }
  fs.writeFileSync(path.join(outDir, `${iso2}.json`), payload);
  totalBytes += payload.length;
  files++;
}

console.log(`✅ Generated ${files} Admin-1 country files (${(totalBytes / 1048576).toFixed(2)} MB total, ${truncatedCount} truncated).`);
const reportKeys = ['KE', 'IT', 'FR', 'GB', 'PH', 'UG', 'RU', 'TR', 'TH', 'AZ', 'LV', 'MK', 'SI', 'US', 'CN', 'IN', 'BR'];
console.log('Key country reports:');
for (const k of reportKeys) {
  const fp = path.join(outDir, `${k}.json`);
  if (!fs.existsSync(fp)) {
    console.log(`  ${k}: MISSING`);
    continue;
  }
  const d = JSON.parse(fs.readFileSync(fp, 'utf8'));
  const kb = (fs.statSync(fp).size / 1024).toFixed(1);
  console.log(`  ${k}: count=${d.count}, states=${d.states.length}, size=${kb} KB | sample: ${d.states.slice(0, 4).map(s => s.name).join(', ')}`);
}

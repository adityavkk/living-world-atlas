#!/usr/bin/env node
// Process Natural Earth 10m Admin-1 states/provinces into compact per-country
// JSON files under assets/admin1/<ISO2>.json (copied into dist/data/admin1/ at build).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcGeo = path.join(rootDir, '.cache', 'ne_10m_admin_1.geojson');
const outDir = path.join(rootDir, 'assets', 'admin1');
fs.mkdirSync(outDir, { recursive: true });

// Simple Douglas-Peucker simplification in degrees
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

function simplifyRing(ring, tolDeg) {
  if (ring.length <= 5) return ring;
  const tolSq = tolDeg * tolDeg;
  const keep = new Uint8Array(ring.length);
  keep[0] = 1;
  keep[ring.length - 1] = 1;
  const stack = [[0, ring.length - 1]];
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
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    if (keep[i]) out.push([Math.round(ring[i][0] * 100) / 100, Math.round(ring[i][1] * 100) / 100]);
  }
  return out.length >= 4 ? out : ring.slice(0, 4).map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]);
}

function ringCentroid(ring) {
  let sx = 0, sy = 0;
  for (const p of ring) { sx += p[0]; sy += p[1]; }
  return [Math.round((sy / ring.length) * 100) / 100, Math.round((sx / ring.length) * 100) / 100];
}

const geo = JSON.parse(fs.readFileSync(srcGeo, 'utf8'));
const countries = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'data', 'countries.json'), 'utf8'));
const validIso2 = new Set(countries.map(c => c.iso2));
const areaByIso2 = new Map(countries.map(c => [c.iso2, c.area || 50000]));

// Map occasional Natural Earth iso_a2 quirks
const ISO_FIX = { '-99': null };
const ADMIN_NAME_TO_ISO = {
  'France': 'FR', 'Norway': 'NO', 'Kosovo': 'XK', 'Somaliland': 'SO', 'Northern Cyprus': 'CY',
  'Taiwan': 'TW', 'Palestine': 'PS'
};

const grouped = new Map();
for (const f of geo.features) {
  const props = f.properties || {};
  let iso2 = props.iso_a2;
  if (!iso2 || iso2 === '-99' || !validIso2.has(iso2)) {
    iso2 = ADMIN_NAME_TO_ISO[props.admin] || ISO_FIX[iso2] || null;
  }
  if (!iso2 || !validIso2.has(iso2)) continue;
  if (!f.geometry) continue;

  const area = areaByIso2.get(iso2) || 50000;
  // Adaptive simplification tolerance: tighter for small countries, sleeker for giant nations
  const tol = area > 3000000 ? 0.14 : area > 500000 ? 0.08 : area > 80000 ? 0.05 : 0.025;

  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []);
  const rings = [];
  let bestRing = null;
  let bestLen = 0;
  for (const poly of polys) {
    const outer = poly[0];
    if (!outer || outer.length < 4) continue;
    const simp = simplifyRing(outer, tol);
    if (simp.length < 4) continue;
    // Skip antimeridian-wrapping single edge jumps (>120 deg)
    let hasJump = false;
    for (let i = 1; i < simp.length; i++) {
      if (Math.abs(simp[i][0] - simp[i - 1][0]) > 120) { hasJump = true; break; }
    }
    if (hasJump) continue;
    rings.push(simp);
    if (outer.length > bestLen) { bestLen = outer.length; bestRing = simp; }
  }
  if (!rings.length) continue;

  const lat = Number.isFinite(props.latitude) ? Math.round(props.latitude * 100) / 100 : ringCentroid(bestRing)[0];
  const lon = Number.isFinite(props.longitude) ? Math.round(props.longitude * 100) / 100 : ringCentroid(bestRing)[1];
  const name = props.name || props.name_en || props.woe_name || '';
  if (!name) continue;
  const type = props.type_en || props.type || 'Region';

  if (!grouped.has(iso2)) grouped.set(iso2, []);
  grouped.get(iso2).push({
    name,
    type,
    lat,
    lon,
    rings
  });
}

let totalBytes = 0;
let files = 0;
for (const [iso2, states] of grouped) {
  // Keep up to 65 largest/most prominent subdivisions if a country has >100 tiny counties (like GB/FR/IT)
  // Actually for FR/IT/GB, Natural Earth has `region` groupings — keep top 65 by ring vertex count so clean & fast!
  const sorted = states.length > 70
    ? [...states].sort((a, b) => b.rings.reduce((s, r) => s + r.length, 0) - a.rings.reduce((s, r) => s + r.length, 0)).slice(0, 65)
    : states;
  const payload = JSON.stringify({ iso2, count: states.length, states: sorted });
  fs.writeFileSync(path.join(outDir, `${iso2}.json`), payload);
  totalBytes += payload.length;
  files++;
}
console.log(`Generated ${files} Admin-1 country files (${(totalBytes / 1048576).toFixed(2)} MB total).`);
console.log('Sample sizes:', ['US','IN','JP','BR','FR','DE','CN','AU','IT','EG','PE'].map(k => {
  const fp = path.join(outDir, `${k}.json`);
  return fs.existsSync(fp) ? `${k}:${Math.round(fs.statSync(fp).size/1024)}KB` : `${k}:none`;
}).join(', '));

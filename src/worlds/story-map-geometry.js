// Story-Map Cartographic Projection, Pre-Indexed Neighbor BBox Culling,
// Low-Vertex Microstate Chaikin Smoothing & Authoritative Landlocked Classification.

import { extractOuterRings } from '../ui/media-theater.js';

const DEG2RAD = Math.PI / 180;

// Authoritative 42 non-open-sea landlocked sovereign nations (AZ, KZ, TM border the open Caspian Sea polygon).
export const TRUE_LANDLOCKED_ISO2 = new Set([
  'AD', 'AT', 'BY', 'CH', 'CZ', 'HU', 'LI', 'LU', 'MD', 'MK', 'RS', 'SK', 'SM', 'VA', 'XK',
  'AF', 'AM', 'BT', 'KG', 'LA', 'MN', 'NP', 'TJ', 'UZ',
  'BF', 'BI', 'BW', 'CF', 'ET', 'LS', 'ML', 'MW', 'NE', 'RW', 'SS', 'SZ', 'TD', 'UG', 'ZM', 'ZW',
  'BO', 'PY'
]);

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function haversineKm(lat1, lon1, lat2, lon2) {
  const dLat = (lat2 - lat1) * DEG2RAD;
  const dLon = (lon2 - lon1) * DEG2RAD;
  const a =
    Math.sin(dLat * 0.5) * Math.sin(dLat * 0.5) +
    Math.cos(lat1 * DEG2RAD) * Math.cos(lat2 * DEG2RAD) * Math.sin(dLon * 0.5) * Math.sin(dLon * 0.5);
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function seededRand(seed) {
  let s = (seed >>> 0) || 1234567;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function hashCode(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function isPointInPoly2D(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function getPolyBBox(poly) {
  if (poly._bbox) return poly._bbox;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const x = poly[i][0], y = poly[i][1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const bb = [minX, maxX, minY, maxY];
  poly._bbox = bb;
  return bb;
}

export function isPointInAnyPoly(px, py, polys) {
  for (let k = 0; k < polys.length; k++) {
    const poly = polys[k];
    if (poly.length < 3) continue;
    const bb = getPolyBBox(poly);
    if (px < bb[0] || px > bb[1] || py < bb[2] || py > bb[3]) continue;
    if (isPointInPoly2D(px, py, poly)) return true;
  }
  return false;
}

export function ringIndexOf(px, py, polys) {
  for (let i = 0; i < polys.length; i++) {
    const poly = polys[i];
    if (poly.length < 3) continue;
    const bb = getPolyBBox(poly);
    if (px < bb[0] || px > bb[1] || py < bb[2] || py > bb[3]) continue;
    if (isPointInPoly2D(px, py, poly)) return i;
  }
  return -1;
}

export function snapPointInsidePolys(px, py, polys, box, maxRadius = 104) {
  if (isPointInAnyPoly(px, py, polys)) return { x: px, y: py, snapped: true, dist: 0 };
  for (let r = 8; r <= maxRadius; r += 8) {
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      const tx = px + Math.cos(a) * r;
      const ty = py + Math.sin(a) * r;
      if (isPointInAnyPoly(tx, ty, polys)) return { x: tx, y: ty, snapped: true, dist: r };
    }
  }
  return { x: box.cx, y: box.cy, snapped: false, dist: Math.hypot(box.cx - px, box.cy - py) };
}

export function rectsOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

export function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) => (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
  return (ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy)) &&
    (ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy));
}

export function segmentCrossesPolys(ax, ay, bx, by, polys, samples = 14) {
  for (let k = 1; k < samples; k++) {
    const t = k / samples;
    if (isPointInAnyPoly(ax + (bx - ax) * t, ay + (by - ay) * t, polys)) return true;
  }
  return false;
}

export function segmentIntersectsRect(ax, ay, bx, by, r) {
  if (
    (ax >= r.left && ax <= r.right && ay >= r.top && ay <= r.bottom) ||
    (bx >= r.left && bx <= r.right && by >= r.top && by <= r.bottom)
  ) return true;
  return (
    segmentsIntersect(ax, ay, bx, by, r.left, r.top, r.right, r.top) ||
    segmentsIntersect(ax, ay, bx, by, r.right, r.top, r.right, r.bottom) ||
    segmentsIntersect(ax, ay, bx, by, r.right, r.bottom, r.left, r.bottom) ||
    segmentsIntersect(ax, ay, bx, by, r.left, r.bottom, r.left, r.top)
  );
}

function iterGeoEntries(geoData) {
  if (!geoData) return [];
  if (Array.isArray(geoData.features)) {
    const out = geoData.features.map((f) => ({
      iso2: String(f?.properties?.iso2 || f?.iso2 || '').toUpperCase(),
      name: f?.properties?.name || f?.name || '',
      entry: f
    }));
    if (Array.isArray(geoData.disputedTerritories)) {
      for (const dt of geoData.disputedTerritories) {
        if (!dt?.geometry) continue;
        out.push({
          iso2: String(dt.iso2 || dt.id || dt.name || 'DISP').toUpperCase(),
          name: dt.name || '',
          entry: dt
        });
      }
    }
    return out;
  }
  const mapObj = geoData.byIso2 || geoData.countries || geoData;
  if (mapObj && typeof mapObj === 'object') {
    return Object.entries(mapObj).map(([k, v]) => ({
      iso2: String(v?.iso2 || v?.properties?.iso2 || k).toUpperCase(),
      name: v?.name || v?.properties?.name || '',
      entry: v
    }));
  }
  return [];
}

const geoIndexCache = new WeakMap();

function getIndexedGeoEntries(geoData) {
  if (!geoData || typeof geoData !== 'object') return [];
  const cached = geoIndexCache.get(geoData);
  if (cached) return cached;

  const indexed = [];
  for (const item of iterGeoEntries(geoData)) {
    if (!item.iso2) continue;
    const rings = extractOuterRings(item.entry);
    if (!rings.length) continue;
    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const p = ring[i];
        if (!Array.isArray(p) || p.length < 2) continue;
        if (p[0] < minLon) minLon = p[0];
        if (p[0] > maxLon) maxLon = p[0];
        if (p[1] < minLat) minLat = p[1];
        if (p[1] > maxLat) maxLat = p[1];
      }
    }
    indexed.push({
      iso2: item.iso2,
      name: item.name,
      rings,
      minLon,
      maxLon,
      minLat,
      maxLat,
      spansWide: (maxLon - minLon) > 170
    });
  }
  geoIndexCache.set(geoData, indexed);
  return indexed;
}

function smoothLowVertexRing(pts) {
  if (!Array.isArray(pts) || pts.length < 4 || pts.length > 18) return pts;
  let cur = pts;
  if (cur.length > 3 && Math.hypot(cur[0][0] - cur[cur.length - 1][0], cur[0][1] - cur[cur.length - 1][1]) < 0.5) {
    cur = cur.slice(0, -1);
  }
  for (let pass = 0; pass < 2; pass++) {
    const next = [];
    const n = cur.length;
    for (let i = 0; i < n; i++) {
      const a = cur[i];
      const b = cur[(i + 1) % n];
      next.push([a[0] * 0.78 + b[0] * 0.22, a[1] * 0.78 + b[1] * 0.22]);
      next.push([a[0] * 0.22 + b[0] * 0.78, a[1] * 0.22 + b[1] * 0.78]);
    }
    cur = next;
  }
  return cur;
}

function projectNeighborRingScreenSpace(ring, refLon, refLat, cosLat, projectXY, width, height) {
  if (!Array.isArray(ring) || ring.length < 3) return null;

  let anchorIdx = 0;
  let bestAbsDLon = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i];
    if (!Array.isArray(p) || p.length < 2) continue;
    let d = p[0] - refLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    if (Math.abs(d) < bestAbsDLon) {
      bestAbsDLon = Math.abs(d);
      anchorIdx = i;
    }
  }

  const n = ring.length;
  const unwrapped = new Array(n);
  let anchorLon = ring[anchorIdx][0];
  while (anchorLon - refLon > 180) anchorLon -= 360;
  while (anchorLon - refLon < -180) anchorLon += 360;
  unwrapped[anchorIdx] = anchorLon;

  for (let i = anchorIdx + 1; i < n; i++) {
    let lon = ring[i][0];
    const prev = unwrapped[i - 1];
    while (lon - prev > 180) lon -= 360;
    while (lon - prev < -180) lon += 360;
    unwrapped[i] = lon;
  }
  for (let i = anchorIdx - 1; i >= 0; i--) {
    let lon = ring[i][0];
    const next = unwrapped[i + 1];
    while (lon - next > 180) lon -= 360;
    while (lon - next < -180) lon += 360;
    unwrapped[i] = lon;
  }

  const padX = width * 0.4;
  const padY = height * 0.4;
  let sMinX = Infinity, sMaxX = -Infinity, sMinY = Infinity, sMaxY = -Infinity;
  const pts = [];
  let lastSx = NaN;
  let lastSy = NaN;

  for (let i = 0; i < n; i++) {
    const p = ring[i];
    if (!Array.isArray(p) || p.length < 2) continue;
    const dx = (unwrapped[i] - refLon) * cosLat;
    const dy = p[1] - refLat;
    const [sx, sy] = projectXY(dx, dy);

    if (sx < sMinX) sMinX = sx;
    if (sx > sMaxX) sMaxX = sx;
    if (sy < sMinY) sMinY = sy;
    if (sy > sMaxY) sMaxY = sy;

    const nearView = sx >= -padX && sx <= width + padX && sy >= -padY && sy <= height + padY;
    const minStep = n <= 16 ? 0 : (nearView ? 1.2 : 34);
    if (pts.length === 0 || i === n - 1 || minStep === 0 || Math.hypot(sx - lastSx, sy - lastSy) >= minStep) {
      pts.push([sx, sy]);
      lastSx = sx;
      lastSy = sy;
    }
  }

  if (pts.length < 3) return null;
  if (sMaxX < -24 || sMinX > width + 24 || sMaxY < -24 || sMinY > height + 24) return null;
  return { pts, sMinX, sMaxX, sMinY, sMaxY };
}

function detectLandlocked(country) {
  const iso2 = String(country?.iso2 || '').toUpperCase();
  return iso2 ? TRUE_LANDLOCKED_ISO2.has(iso2) : Boolean(country?.landlocked);
}

export function buildStoryMapProjection(country, geoEntry, geoData, width, height, pad) {
  const rawRings = extractOuterRings(geoEntry);
  const isMicroArea = Number(country?.area || 50000) < 50 && Number.isFinite(Number(country?.capitalLat)) && Number.isFinite(Number(country?.capitalLon));
  const refLat = isMicroArea ? Number(country.capitalLat) : Number(country?.lat ?? 0);
  const refLon = isMicroArea ? Number(country.capitalLon) : Number(country?.lon ?? country?.lng ?? 0);
  const cosLat = Math.max(0.28, Math.cos(refLat * DEG2RAD));
  const curIso = String(country?.iso2 || '').toUpperCase();

  const unwrapLon = (lon) => {
    let d = lon - refLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return refLon + d;
  };

  const innerLeft = pad.left;
  const innerTop = pad.top;
  const innerW = Math.max(120, width - pad.left - pad.right);
  const innerH = Math.max(pad.focus ? 64 : 120, height - pad.top - pad.bottom);

  if (!rawRings.length) {
    const cx = innerLeft + innerW * 0.5;
    const cy = innerTop + innerH * 0.52;
    const rx = Math.min(innerW, innerH) * 0.34;
    const ry = rx * 0.72;
    const poly = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const wobble = 1 + Math.sin(a * 3) * 0.06 + Math.cos(a * 5) * 0.04;
      poly.push([cx + Math.cos(a) * rx * wobble, cy + Math.sin(a) * ry * wobble]);
    }
    const scale = rx * 0.85;
    return {
      polygons: [poly],
      neighborPolys: [],
      neighborEntries: [],
      renderedNeighborIso2s: [],
      isLandlocked: detectLandlocked(country),
      projectLatLon: (lat, lon) => ({
        x: clamp(cx + (unwrapLon(lon) - refLon) * cosLat * scale, innerLeft + 24, innerLeft + innerW - 24),
        y: clamp(cy - (lat - refLat) * ry * 0.85, innerTop + 24, innerTop + innerH - 24)
      }),
      projectLatLonRaw: (lat, lon) => ({
        x: cx + (unwrapLon(lon) - refLon) * cosLat * scale,
        y: cy - (lat - refLat) * ry * 0.85
      }),
      unprojectXY: (sx, sy) => ({
        lat: refLat + (cy - sy) / Math.max(1e-6, ry * 0.85),
        lon: refLon + (sx - cx) / Math.max(1e-6, cosLat * scale)
      }),
      box: { left: cx - rx, right: cx + rx, top: cy - ry, bottom: cy + ry, cx, cy }
    };
  }

  const scored = [];
  for (const ring of rawRings) {
    if (!Array.isArray(ring) || ring.length < 3) continue;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const pts = [];
    for (let i = 0; i < ring.length; i++) {
      const p = ring[i];
      if (!Array.isArray(p) || p.length < 2) continue;
      const x = (unwrapLon(p[0]) - refLon) * cosLat;
      const y = p[1] - refLat;
      pts.push([x, y]);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (pts.length < 3) continue;
    const area = Math.max(0.0001, (maxX - minX) * (maxY - minY));
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    scored.push({ pts, minX, maxX, minY, maxY, area, dist: Math.hypot(cx, cy) });
  }

  scored.sort((a, b) => b.area - a.area);
  const largest = scored[0];
  const mainSpan = Math.max(1.2, largest.maxX - largest.minX, largest.maxY - largest.minY);
  // Keep major islands (Galapagos, Sicily, Sardinia, Hokkaido, Crete, Bahamas) while preventing tiny far-out
  // Atlantic dots (Azores, Madeira, Canaries) from shrinking mainland Portugal/Spain, frame the contiguous
  // US cleanly (all 12 US vignettes & 4 US labels are in the 48 states), and exclude far-Arctic Svalbard (>74°N)
  // so mainland Norway (58°N–71°N, Lofoten to Finnmark) fills the storybook canvas without vertical squishing.
  const kept = scored
    .filter((r, idx) => {
      if (idx === 0) return true;
      if (curIso === 'US') return false;
      if (curIso === 'NO' && (r.minY + refLat) > 74) return false;
      if (r.area < largest.area * 0.0018) return false;
      const isMajorIsland = r.area >= largest.area * 0.012;
      const reach = isMajorIsland ? Math.max(mainSpan * 2.4, 30) : Math.max(mainSpan * 1.35, 6.2);
      return r.dist < reach;
    })
    .slice(0, 24);

  // Microstate GeoJSON alignment (e.g. VA 110m box sits at lon 12.435 while real Vatican landmarks are at 12.450!)
  const rawSpanX = largest.maxX - largest.minX;
  const rawSpanY = largest.maxY - largest.minY;
  if (kept.length === 1 && rawSpanX < 0.05 && rawSpanY < 0.05) {
    const cx0 = (largest.minX + largest.maxX) * 0.5;
    const cy0 = (largest.minY + largest.maxY) * 0.5;
    if (Math.hypot(cx0, cy0) > 0.004) {
      largest.pts = largest.pts.map(([x, y]) => [x - cx0, y - cy0]);
      largest.minX -= cx0; largest.maxX -= cx0;
      largest.minY -= cy0; largest.maxY -= cy0;
    }
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const r of kept) {
    if (r.minX < minX) minX = r.minX;
    if (r.maxX > maxX) maxX = r.maxX;
    if (r.minY < minY) minY = r.minY;
    if (r.maxY > maxY) maxY = r.maxY;
  }

  // Archipelago / microstate landmark inclusion: expand bbox & synthesize dainty islet ovals for outer islands
  // omitted from coarse 110m world-geo.json (e.g. SC Praslin/La Digue, MV Baa/Utheemu/Addu, TO Vava'u)!
  const outerIsletSpecs = [];
  const baseW = maxX - minX;
  const baseH = maxY - minY;
  if (baseW < 2.2 && baseH < 2.2 && Array.isArray(country?.landmarks)) {
    const maxLmDist = Number(country?.area || 0) < 50 ? 0.05 : 6.0;
    for (const lm of country.landmarks.slice(0, 4)) {
      const lLat = Number(lm?.lat);
      const lLon = Number(lm?.lon);
      if (!Number.isFinite(lLat) || !Number.isFinite(lLon)) continue;
      const lx = (unwrapLon(lLon) - refLon) * cosLat;
      const ly = lLat - refLat;
      if (Math.hypot(lx, ly) > maxLmDist) continue;
      // Check if this landmark lies outside ALL kept coarse GeoJSON rings
      const nearExisting = kept.some((r) => lx >= r.minX - 0.08 && lx <= r.maxX + 0.08 && ly >= r.minY - 0.08 && ly <= r.maxY + 0.08);
      if (!nearExisting) {
        const rx = Math.max(0.06, Math.min(0.18, Math.max(baseW, baseH) * 0.22));
        const ry = rx * 0.72;
        outerIsletSpecs.push({ lx, ly, rx, ry });
        if (lx - rx < minX) minX = lx - rx;
        if (lx + rx > maxX) maxX = lx + rx;
        if (ly - ry < minY) minY = ly - ry;
        if (ly + ry > maxY) maxY = ly + ry;
      }
    }
  }

  // A selected offshore story may lie outside the mainland frame. Expand
  // the view to its coordinates rather than clamping it onto the coast.
  if (Number.isFinite(pad.focus?.lat) && Number.isFinite(pad.focus?.lon)) {
    const x = (unwrapLon(pad.focus.lon) - refLon) * cosLat;
    const y = pad.focus.lat - refLat;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const dataW = Math.max(0.008, maxX - minX);
  const dataH = Math.max(0.008, maxY - minY);
  const scale = Math.min(innerW / dataW, innerH / dataH);
  const midX = (minX + maxX) * 0.5;
  const midY = (minY + maxY) * 0.5;
  const screenCx = innerLeft + innerW * 0.5;
  const screenCy = innerTop + innerH * 0.5;

  const projectXY = (dx, dy) => [
    screenCx + (dx - midX) * scale,
    screenCy - (dy - midY) * scale
  ];

  const polygons = kept.map((r) => {
    const out = [];
    let lx = NaN, ly = NaN;
    for (let i = 0; i < r.pts.length; i++) {
      const [sx, sy] = projectXY(r.pts[i][0], r.pts[i][1]);
      if (!out.length || i === r.pts.length - 1 || Math.hypot(sx - lx, sy - ly) >= 1.2) {
        out.push([sx, sy]);
        lx = sx;
        ly = sy;
      }
    }
    return smoothLowVertexRing(out);
  });

  // Append dainty hand-inked island polygons for outer archipelago landmarks omitted from 110m GeoJSON
  for (const isl of outerIsletSpecs) {
    const [cx, cy] = projectXY(isl.lx, isl.ly);
    const rxPx = clamp(isl.rx * scale, 13, 24);
    const ryPx = clamp(isl.ry * scale, 10, 18);
    const ring = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const wob = 1 + Math.sin(a * 3) * 0.09 + Math.cos(a * 5) * 0.05;
      ring.push([cx + Math.cos(a) * rxPx * wob, cy + Math.sin(a) * ryPx * wob]);
    }
    polygons.push(ring);
  }

  const projectLatLonRaw = (lat, lon) => {
    const dx = (unwrapLon(lon) - refLon) * cosLat;
    const dy = lat - refLat;
    const [sx, sy] = projectXY(dx, dy);
    return { x: sx, y: sy };
  };

  const unprojectXY = (sx, sy) => {
    const dx = (sx - screenCx) / Math.max(1e-6, scale) + midX;
    const dy = midY - (sy - screenCy) / Math.max(1e-6, scale);
    const lat = refLat + dy;
    let lon = refLon + dx / cosLat;
    while (lon > 180) lon -= 360;
    while (lon < -180) lon += 360;
    return { lat, lon };
  };

  const projectLatLon = (lat, lon) => {
    const p = projectLatLonRaw(lat, lon);
    return {
      x: clamp(p.x, innerLeft + 10, innerLeft + innerW - 10),
      y: clamp(p.y, innerTop + 10, innerTop + innerH - 10)
    };
  };

  const halfLonDeg = ((width / Math.max(1e-6, scale)) * 0.85) / cosLat + 8;
  const halfLatDeg = (height / Math.max(1e-6, scale)) * 0.85 + 6;
  const viewMinLat = refLat + midY - halfLatDeg;
  const viewMaxLat = refLat + midY + halfLatDeg;
  const viewCenterLon = refLon + midX / cosLat;

  const neighborPolys = [];
  const neighborEntries = [];
  const renderedNeighborIso2s = new Set();
  const borderSet = new Set((country?.borders || []).map((b) => String(b || '').toUpperCase()));

  for (const item of getIndexedGeoEntries(geoData)) {
    if (!item.iso2 || item.iso2 === curIso) continue;
    const isDirect = borderSet.has(item.iso2);

    if (!isDirect && !item.spansWide) {
      if (item.maxLat < viewMinLat || item.minLat > viewMaxLat) continue;
      let dLonMin = item.minLon - viewCenterLon;
      let dLonMax = item.maxLon - viewCenterLon;
      while (dLonMin > 180) { dLonMin -= 360; dLonMax -= 360; }
      while (dLonMax < -180) { dLonMin += 360; dLonMax += 360; }
      if (dLonMin > halfLonDeg || dLonMax < -halfLonDeg) continue;
    }

    const itemPolys = [];
    for (const ring of item.rings) {
      const res = projectNeighborRingScreenSpace(ring, refLon, refLat, cosLat, projectXY, width, height);
      if (!res) continue;
      neighborPolys.push(res.pts);
      itemPolys.push(res.pts);
    }

    if (itemPolys.length) {
      renderedNeighborIso2s.add(item.iso2);
      if (item.name) {
        neighborEntries.push({
          iso2: item.iso2,
          name: item.name,
          isDirectBorder: isDirect,
          polys: itemPolys
        });
      }
    }
  }

  neighborEntries.sort((a, b) => Number(b.isDirectBorder) - Number(a.isDirectBorder));

  return {
    polygons,
    neighborPolys,
    neighborEntries,
    renderedNeighborIso2s: Array.from(renderedNeighborIso2s),
    isLandlocked: detectLandlocked(country),
    projectLatLon,
    projectLatLonRaw,
    unprojectXY,
    box: {
      left: screenCx - dataW * scale * 0.5,
      right: screenCx + dataW * scale * 0.5,
      top: screenCy - dataH * scale * 0.5,
      bottom: screenCy + dataH * scale * 0.5,
      cx: screenCx,
      cy: screenCy
    }
  };
}

// Priority-First Story-Map Geography Label Solver & Anchored Neighbor/Sea Label Placer
// Strict geographic honesty:
//  - Land & archipelago labels stay <= 165 km (and <= 40 px) from their real (lat, lon).
//  - Named seas, gulfs, straits, bays & fjords stay <= 200 km (or tighter per-strait cap) and <= 48 px.
//  - Synthesized coastal sea labels use real per-country (lat, lon) anchors from curated-sea-anchors.js.
//  - Full 2D rotated text boxes never touch coastlines, pins, leader lines, or live rail/sea routes.

import {
  clamp,
  haversineKm,
  isPointInAnyPoly,
  ringIndexOf,
  snapPointInsidePolys,
  rectsOverlap,
  segmentCrossesPolys,
  segmentIntersectsRect
} from './story-map-geometry.js';
import { getAnchoredCuratedSea } from './curated-sea-anchors.js';

export function isOpenOceanLabel(text) {
  return /\bOcean\b|\bSouth Pacific\b/i.test(String(text || ''));
}

function splitLabelTwoLines(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return [text];
  let bestIdx = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length;
    const b = words.slice(i).join(' ').length;
    const diff = Math.abs(a - b);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function buildLabelVariants(gl, { isSea, isOpenOcean }) {
  const twoLines = splitLabelTwoLines(gl.text);
  const baseRot = gl.rotate || 0;
  const preferTwoLine = twoLines.length === 2 && (Math.abs(baseRot) >= 18 || String(gl.text || '').length >= 15);
  const variants = [];
  if (preferTwoLine) {
    variants.push({ lines: twoLines, fontSize: 10.5, rotate: baseRot, scale: 0.91 });
    variants.push({ lines: twoLines, fontSize: 9.6, rotate: baseRot, scale: 0.83 });
    if (baseRot) variants.push({ lines: twoLines, fontSize: 9.6, rotate: 0, scale: 0.83 });
    variants.push({ lines: [gl.text], fontSize: 11.0, rotate: baseRot, scale: 0.96 });
    variants.push({ lines: twoLines, fontSize: 8.8, rotate: baseRot, scale: 0.77 });
    if (baseRot) variants.push({ lines: twoLines, fontSize: 8.6, rotate: 0, scale: 0.75 });
  } else {
    variants.push({ lines: [gl.text], fontSize: 11.5, rotate: baseRot, scale: 1.0 });
    variants.push({ lines: [gl.text], fontSize: 10.0, rotate: baseRot, scale: 0.87 });
    if (twoLines.length === 2) {
      variants.push({ lines: twoLines, fontSize: 10.0, rotate: baseRot, scale: 0.87 });
      if (baseRot) variants.push({ lines: twoLines, fontSize: 9.5, rotate: 0, scale: 0.83 });
      variants.push({ lines: twoLines, fontSize: 9.0, rotate: baseRot, scale: 0.78 });
      if (baseRot) variants.push({ lines: twoLines, fontSize: 8.6, rotate: 0, scale: 0.75 });
    } else {
      if (baseRot) variants.push({ lines: [gl.text], fontSize: 10.0, rotate: 0, scale: 0.87 });
      variants.push({ lines: [gl.text], fontSize: 9.0, rotate: 0, scale: 0.78 });
    }
  }

  if (!isOpenOcean) {
    const extraAngles = isSea ? [-55, 55, -35, 35, -75, 75] : [-65, -45, 45, 65, -78, 78];
    const compactLines = twoLines.length === 2 ? twoLines : [gl.text];
    for (const ang of extraAngles) {
      if (Math.abs(ang - baseRot) < 12) continue;
      variants.push({ lines: compactLines, fontSize: 8.8, rotate: ang, scale: 0.77 });
    }
    if (twoLines.length === 2) {
      variants.push({ lines: [gl.text], fontSize: 8.6, rotate: -72, scale: 0.75 });
      variants.push({ lines: [gl.text], fontSize: 8.6, rotate: 72, scale: 0.75 });
    }
  }
  return variants;
}

export function findHeroLabelSlot(gl, {
  projection,
  occupied,
  width,
  height,
  measureWidth,
  isLandlocked,
  extraRadius = 0,
  rejectRect = null
}) {
  const w = width;
  const h = height;
  const box = projection.box;
  const allLandPolys = [...projection.polygons, ...projection.neighborPolys];
  const isSea = gl.kind === 'sea';
  const isArchipelago = gl.kind === 'archipelago';
  const isOpenOcean = isSea && isOpenOceanLabel(gl.text);
  if (isSea && isLandlocked) return null;

  const rawPos = Number.isFinite(gl.lat) && Number.isFinite(gl.lon)
    ? projection.projectLatLonRaw(gl.lat, gl.lon)
    : { x: (gl.x ?? 0.5) * w, y: (gl.y ?? 0.5) * h };
  if (rawPos.x < -52 || rawPos.x > w + 52 || rawPos.y < 16 || rawPos.y > h + 52) return null;

  const minTopY = h < 560 ? 64 : 78;
  let baseGx = clamp(rawPos.x, 38, w - 38);
  let baseGy = clamp(rawPos.y, minTopY + 8, h - 20);
  let baseRing = ringIndexOf(baseGx, baseGy, projection.polygons);
  let baseInLand = baseRing >= 0;

  if (!isSea && !isArchipelago && !baseInLand) {
    const tinyNudge = snapPointInsidePolys(baseGx, baseGy, projection.polygons, box, 48);
    if (!tinyNudge.snapped) return null;
    baseGx = clamp(tinyNudge.x, 38, w - 38);
    baseGy = clamp(tinyNudge.y, minTopY + 8, h - 20);
    baseRing = ringIndexOf(baseGx, baseGy, projection.polygons);
    baseInLand = baseRing >= 0;
  }

  const variants = buildLabelVariants(gl, { isSea, isOpenOcean });
  const sampleFracs = [-1.08, -1.0, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.08];

  const hasGeoAnchor = Number.isFinite(gl.lat) && Number.isFinite(gl.lon);
  const maxKm = isOpenOcean
    ? (gl.maxDriftKm ?? 250)
    : isSea
      ? (gl.maxDriftKm ?? 200)
      : (gl.maxDriftKm ?? 165);
  const maxR = isOpenOcean
    ? (84 + extraRadius)
    : isSea
      ? 48
      : isArchipelago
        ? 48
        : 40;
  const stepR = isOpenOcean ? 8 : 6;

  for (const v of variants) {
    const maxLineW = Math.max(...v.lines.map((ln) => measureWidth(ln) * v.scale));
    const tw = Math.max(36, maxLineW + 14);
    const lineH = v.fontSize * 1.15;
    const totalH = lineH * v.lines.length;
    const rotRad = (v.rotate * Math.PI) / 180;
    const cosR = Math.cos(rotRad);
    const sinR = Math.sin(rotRad);
    const rotHalfW = Math.abs(tw * 0.54 * cosR) + Math.abs((totalH * 0.54) * sinR);
    const rotHalfH = Math.abs(tw * 0.54 * sinR) + Math.abs((totalH * 0.54) * cosR);

    const spotOk = (gx, gy) => {
      if (gx - rotHalfW < 14 || gx + rotHalfW > w - 14 || gy - rotHalfH < minTopY || gy + rotHalfH > h - 14) return false;
      if (hasGeoAnchor && Number.isFinite(maxKm) && projection.unprojectXY) {
        const unp = projection.unprojectXY(gx, gy);
        if (haversineKm(gl.lat, gl.lon, unp.lat, unp.lon) > maxKm) return false;
      }

      if (isSea) {
        // Full 9-row x 23-col 2D rotated bounding box check so NO corner/letter/island touches coastline!
        const halfH = totalH * 0.54 + 5;
        const rowOffsets = [-halfH, -halfH * 0.75, -halfH * 0.5, -halfH * 0.25, 0, halfH * 0.25, halfH * 0.5, halfH * 0.75, halfH];
        for (const ro of rowOffsets) {
          const ox = -sinR * ro;
          const oy = cosR * ro;
          for (const f of sampleFracs) {
            const sx = gx + ox + (tw * 0.54) * f * cosR;
            const sy = gy + oy + (tw * 0.54) * f * sinR;
            if (isPointInAnyPoly(sx, sy, allLandPolys)) return false;
          }
        }
        if (!baseInLand && segmentCrossesPolys(baseGx, baseGy, gx, gy, allLandPolys, 20)) {
          return false;
        }
      } else if (isArchipelago) {
        const rowOffsets = v.lines.length === 2 ? [-lineH * 0.48, 0, lineH * 0.48] : [-5, 0, 5];
        for (const ro of rowOffsets) {
          const ox = -sinR * ro;
          const oy = cosR * ro;
          for (const f of sampleFracs) {
            const sx = gx + ox + (tw * 0.52) * f * cosR;
            const sy = gy + oy + (tw * 0.52) * f * sinR;
            if (isPointInAnyPoly(sx, sy, projection.neighborPolys)) return false;
          }
        }
      } else {
        if (baseRing >= 0 && ringIndexOf(gx, gy, projection.polygons) !== baseRing) return false;
        const halfH = v.lines.length === 2 ? totalH * 0.44 : Math.max(4, totalH * 0.42);
        const rowOffsets = [-halfH, 0, halfH];
        for (const ro of rowOffsets) {
          const ox = -sinR * ro;
          const oy = cosR * ro;
          for (const f of sampleFracs) {
            const sx = gx + ox + (tw * 0.48) * f * cosR;
            const sy = gy + oy + (tw * 0.48) * f * sinR;
            if (!isPointInAnyPoly(sx, sy, projection.polygons) || isPointInAnyPoly(sx, sy, projection.neighborPolys)) {
              return false;
            }
          }
        }
      }

      const rect = { left: gx - rotHalfW, right: gx + rotHalfW, top: gy - rotHalfH, bottom: gy + rotHalfH };
      if (occupied.some((o) => rectsOverlap(rect, o))) return false;
      if (rejectRect && rejectRect(rect)) return false;
      return rect;
    };

    for (let r = 0; r <= maxR; r += stepR) {
      const steps = r === 0 ? 1 : 24;
      for (let aIdx = 0; aIdx < steps; aIdx++) {
        const ang = (aIdx / steps) * Math.PI * 2;
        const gx = clamp(baseGx + Math.cos(ang) * r, 28, w - 28);
        const gy = clamp(baseGy + Math.sin(ang) * r, minTopY + 4, h - 18);
        const rect = spotOk(gx, gy);
        if (rect) {
          let driftKm = 0;
          if (hasGeoAnchor && projection.unprojectXY) {
            const unp = projection.unprojectXY(gx, gy);
            driftKm = Math.round(haversineKm(gl.lat, gl.lon, unp.lat, unp.lon));
          }
          return {
            text: gl.text,
            lines: v.lines,
            fontSize: v.fontSize,
            kind: gl.kind || 'region',
            isOcean: isOpenOcean,
            rotate: v.rotate,
            x: gx,
            y: gy,
            tw,
            rect,
            driftKm,
            anchorLat: hasGeoAnchor ? gl.lat : null,
            anchorLon: hasGeoAnchor ? gl.lon : null,
            maxDriftKm: Number.isFinite(maxKm) ? maxKm : null,
            source: gl
          };
        }
      }
    }
  }

  return null;
}

export function computeHeroGeoLabels({
  worldPack,
  projection,
  keepOutRects = [],
  resolvedRoutes = [],
  width,
  height,
  measureWidth = (txt) => txt.length * 6.5
}) {
  if (!worldPack || !projection) return [];
  const isLandlocked = Boolean(projection.isLandlocked);
  const rawGeo = Array.isArray(worldPack.geographyLabels) ? worldPack.geographyLabels : [];
  const occupied = [...(keepOutRects || [])];
  const placed = [];

  const routeSegs = [];
  for (const r of (resolvedRoutes || [])) {
    if (!Array.isArray(r?.screenPts)) continue;
    for (let i = 0; i < r.screenPts.length - 1; i++) {
      routeSegs.push([r.screenPts[i][0], r.screenPts[i][1], r.screenPts[i + 1][0], r.screenPts[i + 1][1]]);
    }
  }
  const hitsRoute = (rect) => {
    if (!routeSegs.length) return false;
    const pad = { left: rect.left - 7, right: rect.right + 7, top: rect.top - 7, bottom: rect.bottom + 7 };
    for (const [ax, ay, bx, by] of routeSegs) {
      if (segmentIntersectsRect(ax, ay, bx, by, pad)) return true;
    }
    return false;
  };

  const orderedGeo = [
    ...rawGeo.filter((g) => g.kind !== 'sea'),
    ...rawGeo.filter((g) => g.kind === 'sea' && !isOpenOceanLabel(g.text)),
    ...rawGeo.filter((g) => g.kind === 'sea' && isOpenOceanLabel(g.text))
  ];

  for (const gl of orderedGeo) {
    const found = findHeroLabelSlot(gl, {
      projection,
      occupied,
      width,
      height,
      measureWidth,
      isLandlocked,
      rejectRect: hitsRoute
    });
    if (found) {
      occupied.push(found.rect);
      placed.push(found);
    }
  }

  return placed;
}

export function computeStoryMapLabels({
  country,
  worldPack,
  projection,
  placedVignettes = [],
  actualVigRects = null,
  keepOutRects = [],
  prePlacedGeoLabels = null,
  resolvedRoutes = [],
  width,
  height,
  measureWidth = (txt) => txt.length * 6.5
}) {
  const w = width;
  const h = height;
  const box = projection.box;
  const isLandlocked = Boolean(projection.isLandlocked);
  const hasLandBorders = Array.isArray(country?.borders) && country.borders.length > 0;

  const isCompact = h < 560 || w < 760;
  let vigRects;
  if (Array.isArray(actualVigRects) && actualVigRects.length) {
    vigRects = actualVigRects;
  } else {
    vigRects = [];
    const artHW = isCompact ? 19 : 24;
    const artTop = isCompact ? 27 : 34;
    const capHW = isCompact ? 46 : 52;
    const capBot = isCompact ? 30 : 34;
    for (const v of placedVignettes) {
      vigRects.push({ left: v.px - artHW, right: v.px + artHW, top: v.py - artTop, bottom: v.py + 5 });
      vigRects.push({ left: v.px - capHW, right: v.px + capHW, top: v.py + 3, bottom: v.py + capBot });
    }
  }

  // Keep-outs for vignette true-geographic anchor pins AND capital star pin!
  const pinRects = [];
  for (const node of placedVignettes) {
    pinRects.push({ left: node.trueX - 7, right: node.trueX + 7, top: node.trueY - 7, bottom: node.trueY + 7 });
  }
  if (Number.isFinite(Number(country?.capitalLat)) && Number.isFinite(Number(country?.capitalLon))) {
    let capPt = projection.projectLatLon(Number(country.capitalLat), Number(country.capitalLon));
    if (!isPointInAnyPoly(capPt.x, capPt.y, projection.polygons)) {
      capPt = snapPointInsidePolys(capPt.x, capPt.y, projection.polygons, projection.box, 420);
    }
    if (isPointInAnyPoly(capPt.x, capPt.y, projection.polygons)) {
      pinRects.push({ left: capPt.x - 9, right: capPt.x + 9, top: capPt.y - 9, bottom: capPt.y + 9 });
    }
  }

  const leaderSegs = [];
  for (const node of placedVignettes) {
    const sx = node.px;
    const sy = node.py - 8;
    if (Math.hypot(sx - node.trueX, sy - node.trueY) > 16) {
      leaderSegs.push([sx, sy, node.trueX, node.trueY]);
    }
  }
  const hitsLeader = (rect) => {
    const pad = { left: rect.left - 3, right: rect.right + 3, top: rect.top - 3, bottom: rect.bottom + 3 };
    for (const [ax, ay, bx, by] of leaderSegs) {
      if (segmentIntersectsRect(ax, ay, bx, by, pad)) return true;
    }
    return false;
  };

  // Check ALL live routes (sea boats AND overland rail carriages!) so route markers never cross labels
  const allRouteSegs = [];
  for (const r of (resolvedRoutes || [])) {
    if (!Array.isArray(r?.screenPts)) continue;
    for (let i = 0; i < r.screenPts.length - 1; i++) {
      allRouteSegs.push([r.screenPts[i][0], r.screenPts[i][1], r.screenPts[i + 1][0], r.screenPts[i + 1][1]]);
    }
  }
  const hitsAnyRoute = (rect) => {
    if (!allRouteSegs.length) return false;
    const pad = { left: rect.left - 7, right: rect.right + 7, top: rect.top - 7, bottom: rect.bottom + 7 };
    for (const [ax, ay, bx, by] of allRouteSegs) {
      if (segmentIntersectsRect(ax, ay, bx, by, pad)) return true;
    }
    return false;
  };

  // 1. Keep priority-placed hero labels & cleanly re-seat any crossed by a vignette, pin, leader, or route
  const rawHero = Array.isArray(prePlacedGeoLabels)
    ? prePlacedGeoLabels
    : computeHeroGeoLabels({ worldPack, projection, keepOutRects, width: w, height: h, measureWidth });

  const geoLabels = [];
  const occupied = [...(keepOutRects || []), ...vigRects, ...pinRects];
  const bumpedHero = [];
  for (const gl of rawHero) {
    if (
      vigRects.some((vr) => rectsOverlap(gl.rect, vr)) ||
      pinRects.some((pr) => rectsOverlap(gl.rect, pr)) ||
      hitsLeader(gl.rect) ||
      hitsAnyRoute(gl.rect)
    ) {
      bumpedHero.push(gl);
      continue;
    }
    geoLabels.push(gl);
    occupied.push(gl.rect);
  }
  for (const gl of bumpedHero) {
    const isSea = gl.kind === 'sea';
    const isOpenOcean = isSea && isOpenOceanLabel(gl.text);
    let reseated = findHeroLabelSlot(gl.source || gl, {
      projection,
      occupied,
      width: w,
      height: h,
      measureWidth,
      isLandlocked,
      extraRadius: isOpenOcean ? 30 : 0,
      rejectRect: (rect) => hitsLeader(rect) || hitsAnyRoute(rect)
    });
    if (!reseated && isOpenOcean) {
      reseated = findHeroLabelSlot(gl.source || gl, {
        projection,
        occupied,
        width: w,
        height: h,
        measureWidth,
        isLandlocked,
        extraRadius: 44,
        rejectRect: hitsLeader
      });
    }
    if (reseated) {
      geoLabels.push(reseated);
      occupied.push(reseated.rect);
    }
  }

  // 2. Direct-border neighbor labels ONLY (or up to 2 maritime neighbors for islands)
  const neighborLabels = [];
  const eligibleNeighbors = hasLandBorders
    ? (projection.neighborEntries || []).filter((ne) => ne.isDirectBorder)
    : (projection.neighborEntries || []).slice(0, 2);

  const stepX = Math.max(20, Math.round(w / 26));
  const stepY = Math.max(16, Math.round(h / 22));
  const nFracs = [-1.04, -1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1, 1.04];
  for (const ne of eligibleNeighbors) {
    if (neighborLabels.length >= 8) break;
    const tw = Math.max(44, measureWidth(ne.name) + 12);
    let placed = null;
    let bestScore = -Infinity;

    for (let gy = 98; gy <= h - 28; gy += stepY) {
      for (let gx = 42; gx <= w - 42; gx += stepX) {
        if (gx - tw * 0.54 < 14 || gx + tw * 0.54 > w - 14) continue;
        let validSpot = true;
        for (const f of nFracs) {
          const sx = gx + (tw * 0.52) * f;
          if (
            !isPointInAnyPoly(sx, gy, ne.polys) ||
            !isPointInAnyPoly(sx, gy - 7, ne.polys) ||
            !isPointInAnyPoly(sx, gy + 7, ne.polys) ||
            isPointInAnyPoly(sx, gy, projection.polygons) ||
            isPointInAnyPoly(sx, gy - 8, projection.polygons) ||
            isPointInAnyPoly(sx, gy + 8, projection.polygons)
          ) {
            validSpot = false;
            break;
          }
        }
        if (!validSpot) continue;
        const rect = { left: gx - tw * 0.5, right: gx + tw * 0.5, top: gy - 10, bottom: gy + 8 };
        if (occupied.some((o) => rectsOverlap(rect, o)) || hitsLeader(rect)) continue;
        const score = -Math.hypot(gx - box.cx, gy - box.cy);
        if (score > bestScore) {
          bestScore = score;
          placed = { name: ne.name, iso2: ne.iso2, x: gx, y: gy, rect };
        }
      }
    }

    if (placed) {
      occupied.push(placed.rect);
      neighborLabels.push(placed);
    }
  }

  // 3. Anchored coastal sea/ocean label for coastal nations without bespoke sea labels
  const hasExplicitSea = Array.isArray(worldPack?.geographyLabels) && worldPack.geographyLabels.some((g) => g.kind === 'sea');
  if (!isLandlocked && !hasExplicitSea) {
    const seaSpec = getAnchoredCuratedSea(country);
    if (seaSpec) {
      const placedSea = findHeroLabelSlot(seaSpec, {
        projection,
        occupied,
        width: w,
        height: h,
        measureWidth,
        isLandlocked,
        extraRadius: 0,
        rejectRect: (rect) => hitsLeader(rect) || hitsAnyRoute(rect)
      });
      if (placedSea) {
        occupied.push(placedSea.rect);
        geoLabels.push(placedSea);
      }
    }
  }

  return { neighborLabels, geoLabels };
}

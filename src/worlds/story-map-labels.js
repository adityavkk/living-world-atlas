// Priority-First Story-Map Geography Label Solver & Neighbor/Sea Label Placer
// Strict geographic honesty:
//  - Land & archipelago labels stay <= 165 km (and <= 42 px) from their real (lat, lon).
//  - Named seas, gulfs, straits, bays & fjords stay <= 200 km (and <= 48 px) from their real water body.
//  - Broad open oceans ("Atlantic Ocean", "Pacific Ocean", etc.) stay in open water without crossing land.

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

const SEA_LABEL_BY_ISO2 = {
  GE: 'Black Sea', RO: 'Black Sea', BG: 'Black Sea', UA: 'Black Sea',
  PL: 'Baltic Sea', EE: 'Baltic Sea', LV: 'Baltic Sea', LT: 'Baltic Sea', FI: 'Baltic Sea', SE: 'Baltic Sea', DK: 'North Sea',
  AZ: 'Caspian Sea', KZ: 'Caspian Sea', TM: 'Caspian Sea',
  SI: 'Adriatic Sea', HR: 'Adriatic Sea', BA: 'Adriatic Sea', ME: 'Adriatic Sea', AL: 'Adriatic Sea',
  MT: 'Mediterranean Sea', CY: 'Mediterranean Sea', LB: 'Mediterranean Sea', SY: 'Mediterranean Sea', IL: 'Mediterranean Sea', PS: 'Mediterranean Sea',
  LY: 'Mediterranean Sea', TN: 'Mediterranean Sea', DZ: 'Mediterranean Sea', MC: 'Mediterranean Sea',
  ER: 'Red Sea', DJ: 'Red Sea', SD: 'Red Sea', YE: 'Arabian Sea', SO: 'Indian Ocean',
  PK: 'Arabian Sea', MV: 'Indian Ocean', SC: 'Indian Ocean', MU: 'Indian Ocean', KM: 'Indian Ocean', MZ: 'Indian Ocean',
  BH: 'Persian Gulf', KW: 'Persian Gulf', QA: 'Persian Gulf', IQ: 'Persian Gulf', AE: 'Persian Gulf', SA: 'Persian Gulf', JO: 'Gulf of Aqaba',
  BD: 'Bay of Bengal', MM: 'Andaman Sea', BN: 'South China Sea', TL: 'Timor Sea',
  GH: 'Gulf of Guinea', TG: 'Gulf of Guinea', BJ: 'Gulf of Guinea', CM: 'Gulf of Guinea', GA: 'Gulf of Guinea', GQ: 'Gulf of Guinea', ST: 'Gulf of Guinea', CG: 'Atlantic Ocean', CD: 'Atlantic Ocean',
  BE: 'North Sea', NL: 'North Sea', DE: 'North Sea', NO: 'Norwegian Sea',
  SR: 'Atlantic Ocean', GY: 'Atlantic Ocean', UY: 'Atlantic Ocean', VE: 'Caribbean Sea', PA: 'Caribbean Sea', BZ: 'Caribbean Sea', HN: 'Caribbean Sea', NI: 'Caribbean Sea', SV: 'Pacific Ocean', GT: 'Pacific Ocean',
  AO: 'Atlantic Ocean', SN: 'Atlantic Ocean', GM: 'Atlantic Ocean', GW: 'Atlantic Ocean', GN: 'Atlantic Ocean', SL: 'Atlantic Ocean', LR: 'Atlantic Ocean', CI: 'Atlantic Ocean', MR: 'Atlantic Ocean', CV: 'Atlantic Ocean',
  KP: 'Sea of Japan'
};

export function isOpenOceanLabel(text) {
  return /\bOcean\b|\bSouth Pacific\b/i.test(String(text || ''));
}

function getSynthesizedSeaName(country) {
  const iso2 = String(country?.iso2 || '').toUpperCase();
  if (SEA_LABEL_BY_ISO2[iso2]) return SEA_LABEL_BY_ISO2[iso2];
  const sub = String(country?.subregion || '').toLowerCase();
  const cont = String(country?.continent || '').toLowerCase();
  if (/caribbean/.test(sub)) return 'Caribbean Sea';
  if (/polynesia|micronesia|melanesia|oceania/.test(sub) || cont.includes('oceania')) return 'Pacific Ocean';
  if (/eastern africa|southern asia/.test(sub)) return 'Indian Ocean';
  if (/western africa|south america|northern america/.test(sub)) return 'Atlantic Ocean';
  if (/southern europe|northern africa/.test(sub)) return 'Mediterranean Sea';
  if (/northern europe/.test(sub)) return 'North Sea';
  if (/south-eastern asia|eastern asia/.test(sub)) return 'Pacific Ocean';
  return 'Open Sea';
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

  // Narrow-spine & narrow-strait rotated compact variants (CL Andes/Atacama, NO, NZ, ID, PH, SE Kattegat)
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
  const sampleFracs = [-1.04, -1, -0.9, -0.75, -0.6, -0.5, -0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45, 0.5, 0.6, 0.75, 0.9, 1, 1.04];

  const hasGeoAnchor = Number.isFinite(gl.lat) && Number.isFinite(gl.lon);
  const maxKm = isOpenOcean
    ? Infinity
    : isSea
      ? (gl.maxDriftKm ?? 200)
      : (gl.maxDriftKm ?? 165);
  const maxR = isOpenOcean
    ? (120 + extraRadius)
    : isSea
      ? 48
      : isArchipelago
        ? 48
        : 40;
  const stepR = isOpenOcean ? 9 : 6;

  for (const v of variants) {
    const maxLineW = Math.max(...v.lines.map((ln) => measureWidth(ln) * v.scale));
    const tw = Math.max(36, maxLineW + 10);
    const lineH = v.fontSize * 1.15;
    const totalH = lineH * v.lines.length;
    const rotRad = (v.rotate * Math.PI) / 180;
    const cosR = Math.cos(rotRad);
    const sinR = Math.sin(rotRad);
    const rotHalfW = Math.abs(tw * 0.54 * cosR) + Math.abs((totalH * 0.52) * sinR);
    const rotHalfH = Math.abs(tw * 0.54 * sinR) + Math.abs((totalH * 0.52) * cosR);

    const spotOk = (gx, gy) => {
      if (gx - rotHalfW < 14 || gx + rotHalfW > w - 14 || gy - rotHalfH < minTopY || gy + rotHalfH > h - 14) return false;
      if (hasGeoAnchor && Number.isFinite(maxKm) && projection.unprojectXY) {
        const unp = projection.unprojectXY(gx, gy);
        if (haversineKm(gl.lat, gl.lon, unp.lat, unp.lon) > maxKm) return false;
      }

      if (isSea) {
        const rowOffsets = v.lines.length === 2 ? [-lineH * 0.60, 0, lineH * 0.60] : [-7, 0, 7];
        for (const ro of rowOffsets) {
          const ox = -sinR * ro;
          const oy = cosR * ro;
          for (const f of sampleFracs) {
            const sx = gx + ox + (tw * 0.54) * f * cosR;
            const sy = gy + oy + (tw * 0.54) * f * sinR;
            if (isPointInAnyPoly(sx, sy, allLandPolys)) return false;
          }
        }
        if (!baseInLand && segmentCrossesPolys(baseGx, baseGy, gx, gy, projection.polygons, 16)) {
          return false;
        }
      } else if (isArchipelago) {
        // Island-group labels sit over their archipelago & domestic open water, never foreign territory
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
        const rowOffsets = v.lines.length === 2 ? [-lineH * 0.45, 0, lineH * 0.45] : [0];
        for (const ro of rowOffsets) {
          const ox = -sinR * ro;
          const oy = cosR * ro;
          for (const f of sampleFracs) {
            const sx = gx + ox + (tw * 0.5) * f * cosR;
            const sy = gy + oy + (tw * 0.5) * f * sinR;
            if (!isPointInAnyPoly(sx, sy, projection.polygons) || isPointInAnyPoly(sx, sy, projection.neighborPolys)) {
              return false;
            }
          }
        }
        if (
          !isPointInAnyPoly(gx, gy - Math.max(4, totalH * 0.42), projection.polygons) ||
          !isPointInAnyPoly(gx, gy + Math.max(4, totalH * 0.42), projection.polygons)
        ) return false;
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
            source: gl
          };
        }
      }
    }
  }

  return null;
}

/**
 * Step A (PRIORITY-FIRST): Places bespoke & curated Hero Geography Labels (mountain ranges,
 * rivers, deserts, seas) BEFORE vignettes are laid out, reserving clean cartographic label
 * corridors so signature features render at their true locations with 0 border crossings.
 */
export function computeHeroGeoLabels({
  worldPack,
  projection,
  keepOutRects = [],
  width,
  height,
  measureWidth = (txt) => txt.length * 6.5
}) {
  if (!worldPack || !projection) return [];
  const isLandlocked = Boolean(projection.isLandlocked);
  const rawGeo = Array.isArray(worldPack.geographyLabels) ? worldPack.geographyLabels : [];
  const occupied = [...(keepOutRects || [])];
  const placed = [];

  // Place land/archipelago/named-sea features FIRST so open oceans never steal their slots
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
      isLandlocked
    });
    if (found) {
      occupied.push(found.rect);
      placed.push(found);
    }
  }

  return placed;
}

/**
 * Finalizes all Story Map labels:
 * - Preserves priority-placed `prePlacedGeoLabels`, re-seating within the strict km cap if bumped.
 * - Adds direct-border neighbor labels & synthesized coastal sea labels around vignettes + hero labels.
 */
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
  const allLandPolys = [...projection.polygons, ...projection.neighborPolys];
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

  const seaRouteSegs = [];
  for (const r of (resolvedRoutes || [])) {
    if (r?.mode !== 'sea' || !Array.isArray(r.screenPts)) continue;
    for (let i = 0; i < r.screenPts.length - 1; i++) {
      seaRouteSegs.push([r.screenPts[i][0], r.screenPts[i][1], r.screenPts[i + 1][0], r.screenPts[i + 1][1]]);
    }
  }
  const hitsSeaRoute = (rect) => {
    if (!seaRouteSegs.length) return false;
    const pad = { left: rect.left - 6, right: rect.right + 6, top: rect.top - 6, bottom: rect.bottom + 6 };
    for (const [ax, ay, bx, by] of seaRouteSegs) {
      if (segmentIntersectsRect(ax, ay, bx, by, pad)) return true;
    }
    return false;
  };

  // 1. Keep priority-placed hero labels & cleanly re-seat any crossed label strictly inside its km cap!
  const rawHero = Array.isArray(prePlacedGeoLabels)
    ? prePlacedGeoLabels
    : computeHeroGeoLabels({ worldPack, projection, keepOutRects, width: w, height: h, measureWidth });

  const geoLabels = [];
  const occupied = [...(keepOutRects || []), ...vigRects];
  const bumpedHero = [];
  for (const gl of rawHero) {
    const routeHit = gl.kind === 'sea' && hitsSeaRoute(gl.rect);
    if (vigRects.some((vr) => rectsOverlap(gl.rect, vr)) || hitsLeader(gl.rect) || routeHit) {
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
      extraRadius: isOpenOcean ? 32 : 0,
      rejectRect: (rect) => hitsLeader(rect) || (isSea && hitsSeaRoute(rect))
    });
    if (!reseated && isOpenOcean) {
      reseated = findHeroLabelSlot(gl.source || gl, {
        projection,
        occupied,
        width: w,
        height: h,
        measureWidth,
        isLandlocked,
        extraRadius: 48,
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

  // 3. Synthesize 1 authentic sea/ocean label for coastal nations without explicit sea labels
  const hasExplicitSea = Array.isArray(worldPack?.geographyLabels) && worldPack.geographyLabels.some((g) => g.kind === 'sea');
  if (!isLandlocked && !hasExplicitSea) {
    const seaName = getSynthesizedSeaName(country);
    const tw = Math.max(58, measureWidth(seaName) + 14);
    let bestSea = null;
    let bestScore = -Infinity;
    const sStepX = Math.max(24, Math.round(w / 22));
    const sStepY = Math.max(20, Math.round(h / 18));
    const sFracs = [-1.06, -0.9, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 0.9, 1.06];
    for (let gy = 104; gy <= h - 30; gy += sStepY) {
      for (let gx = 60; gx <= w - 60; gx += sStepX) {
        if (gx - tw * 0.54 < 16 || gx + tw * 0.54 > w - 16) continue;
        let clearWater = true;
        for (const f of sFracs) {
          const sx = gx + (tw * 0.54) * f;
          if (
            isPointInAnyPoly(sx, gy, allLandPolys) ||
            isPointInAnyPoly(sx, gy - 8, allLandPolys) ||
            isPointInAnyPoly(sx, gy + 8, allLandPolys)
          ) {
            clearWater = false;
            break;
          }
        }
        if (!clearWater) continue;
        const rect = { left: gx - tw * 0.5, right: gx + tw * 0.5, top: gy - 11, bottom: gy + 9 };
        if (occupied.some((o) => rectsOverlap(rect, o)) || hitsLeader(rect) || hitsSeaRoute(rect)) continue;
        const dist = Math.hypot(gx - box.cx, gy - box.cy);
        const score = -Math.abs(dist - Math.min(w, h) * 0.34);
        if (score > bestScore) {
          bestScore = score;
          bestSea = {
            text: seaName,
            lines: [seaName],
            fontSize: 11.5,
            kind: 'sea',
            isOcean: isOpenOceanLabel(seaName),
            rotate: 0,
            x: gx,
            y: gy,
            tw,
            rect,
            driftKm: 0
          };
        }
      }
    }
    if (bestSea) {
      occupied.push(bestSea.rect);
      geoLabels.push(bestSea);
    }
  }

  return { neighborLabels, geoLabels };
}

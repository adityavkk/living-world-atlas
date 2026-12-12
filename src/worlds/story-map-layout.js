// Story-Map Vignette Anti-Collision Layout & Open-Water Living Route Resolver
// Re-exports hero & neighbor label solvers from ./story-map-labels.js.

import { MARINE_ART_KEYS, STRICT_SEA_ART_KEYS, STRICT_LAND_ART_KEYS } from './art-library.js';
import {
  clamp,
  rectsOverlap,
  isPointInAnyPoly,
  ringIndexOf,
  snapPointInsidePolys,
  segmentsIntersect,
  segmentCrossesPolys,
  segmentIntersectsRect
} from './story-map-geometry.js';
import {
  isOpenOceanLabel,
  computeHeroGeoLabels,
  computeStoryMapLabels
} from './story-map-labels.js';

export { isOpenOceanLabel, computeHeroGeoLabels, computeStoryMapLabels };

// On a phone there isn't room to repel illustrated callouts without moving
// them across entire regions. Keep the art on its coordinate and label
// the active story. Next Wonder still cycles through co-located stories.
export function layoutPhoneVignettes(vignettes, selected, projection, width, height, keepOuts) {
  const reserved = [...keepOuts];
  const fits = rect => rect.left >= 2 && rect.right <= width - 2 &&
    rect.top >= 2 && rect.bottom <= height - 2 && !reserved.some(r => rectsOverlap(r, rect));
  const firstInCategory = new Map();
  for (const v of vignettes) {
    if (!firstInCategory.has(v.category)) firstInCategory.set(v.category, v);
  }
  const ordered = new Set([selected, ...firstInCategory.values(), ...vignettes]);
  const placed = [];
  for (const vignette of ordered) {
    if (!vignette) continue;
    const { x, y } = Number.isFinite(vignette.lat) && Number.isFinite(vignette.lon)
      ? projection.projectLatLonRaw(vignette.lat, vignette.lon)
      : { x: vignette.x * width, y: vignette.y * height };
    const rect = { left: x - 22, right: x + 22, top: y - 22, bottom: y + 22 };
    if (!fits(rect)) continue;
    reserved.push(rect);
    placed.push({ vignette, px: x, py: y, trueX: x, trueY: y, captionOffset: null });
  }
  for (const item of placed) {
    if (item.vignette !== selected) continue;
    const cx = clamp(item.px, 58, width - 58);
    // Prefer the margin outside the country for coastal captions. This
    // keeps inland rivers visible while the marker stays on its location.
    const onLand = dy => isPointInAnyPoly(cx, item.py + dy, projection.polygons);
    const below = onLand(-52) && !onLand(52);
    for (const above of [!below, below]) {
      const top = item.py + (above ? -70 : 34);
      const rect = { left: cx - 54, right: cx + 54, top, bottom: top + 36 };
      if (!fits(rect)) continue;
      item.captionAbove = above;
      item.captionOffset = cx - item.px;
      reserved.push(rect);
      break;
    }
  }
  return { placed, reserved };
}

/**
 * Zero-Foreign-Country, Strict-Drift-Cap, Zero-Overlap Vignette Placement Engine:
 * - Steers both vignette boxes AND leader lines cleanly around reserved hero-label corridors.
 * - Guards the FULL 16-point real rendered art circle (1-line and 2-line offsets!) so sea icons
 *   never clip shorelines and strict-land icons stay solidly on domestic land.
 */
export function layoutStoryVignettes(vignettes, projection, bounds, keepOutRects = [], labelKeepOuts = []) {
  const { polygons, neighborPolys, box } = projection;
  const maxDrift = bounds.maxDrift || 96;
  const minDx = bounds.minDx || 114;
  const minDy = bounds.minDy || 76;
  const allLandPolys = [...polygons, ...neighborPolys];

  const ordered = [];
  const seenCats = new Set();
  for (const v of vignettes) {
    if (!seenCats.has(v.category)) {
      ordered.push(v);
      seenCats.add(v.category);
    }
  }
  for (const v of vignettes) {
    if (!ordered.includes(v)) ordered.push(v);
  }

  const inActive = (x, y) => isPointInAnyPoly(x, y, polygons);
  const inForeignRaw = (x, y) => !inActive(x, y) && isPointInAnyPoly(x, y, neighborPolys);
  const inForeign = (x, y) => (
    inForeignRaw(x, y) ||
    inForeignRaw(x + 4, y) ||
    inForeignRaw(x - 4, y) ||
    inForeignRaw(x, y + 4) ||
    inForeignRaw(x, y - 4)
  );
  const hitsHardKeepOut = (cx, cy) => {
    const hw = minDx * 0.48;
    const hh = minDy * 0.48;
    return keepOutRects.some((kr) => cx + hw > kr.left && cx - hw < kr.right && cy + hh > kr.top && cy - hh < kr.bottom);
  };

  const isCompactLayout = minDx <= 110;
  const hitsLabelCorridor = (cx, cy) => {
    if (!labelKeepOuts.length) return false;
    const artHW = isCompactLayout ? 20 : 25;
    const artTop = isCompactLayout ? 28 : 35;
    const artBot = 6;
    const capHW = isCompactLayout ? 46 : 52;
    const capTop = 2;
    const capBot = isCompactLayout ? 30 : 35;
    return labelKeepOuts.some((kr) => (
      (cx + artHW > kr.left && cx - artHW < kr.right && cy + artBot > kr.top && cy - artTop < kr.bottom) ||
      (cx + capHW > kr.left && cx - capHW < kr.right && cy + capBot > kr.top && cy + capTop < kr.bottom)
    ));
  };
  const leaderHitsLabel = (cx, cy, tx, ty) => {
    if (!labelKeepOuts.length) return false;
    const sy = cy - 8;
    if (Math.hypot(cx - tx, sy - ty) <= 16) return false;
    for (const kr of labelKeepOuts) {
      const pad = { left: kr.left - 3, right: kr.right + 3, top: kr.top - 3, bottom: kr.bottom + 3 };
      if (segmentIntersectsRect(cx, sy, tx, ty, pad)) return true;
    }
    return false;
  };

  // Full visual .lw-vignette-art circle coverage for BOTH 1-line (y - 10) and 2-line (y - 16) captions!
  // Desktop art element is 46px wide (radius 23 -> guard 25); compact is 36px wide (radius 18 -> guard 20).
  const artY1 = isCompactLayout ? -9 : -10;
  const artY2 = isCompactLayout ? -15 : -17;
  const seaClearR = isCompactLayout ? 23 : 27;
  const landClearR = isCompactLayout ? 8 : 10;

  const isClearOpenWater = (x, y) => {
    const artMid = (artY1 + artY2) * 0.5;
    if (isPointInAnyPoly(x, y, allLandPolys) || isPointInAnyPoly(x, y + artY1, allLandPolys) || isPointInAnyPoly(x, y + artMid, allLandPolys) || isPointInAnyPoly(x, y + artY2, allLandPolys)) {
      return false;
    }
    const rings = [seaClearR * 0.52, seaClearR * 0.84, seaClearR];
    for (const oy of [artY1, artMid, artY2]) {
      const ay = y + oy;
      for (const rad of rings) {
        const steps = rad === seaClearR ? 16 : 12;
        for (let k = 0; k < steps; k++) {
          const a = (k / steps) * Math.PI * 2;
          if (isPointInAnyPoly(x + Math.cos(a) * rad, ay + Math.sin(a) * rad, allLandPolys)) {
            return false;
          }
        }
      }
    }
    return true;
  };

  const isArtOnDomesticLand = (x, y) => (
    inActive(x, y) &&
    inActive(x, y + artY1) &&
    inActive(x, y + artY2) &&
    inActive(x, y + artY2 - 2)
  );

  const isClearDomesticLand = (x, y) => {
    if (!isArtOnDomesticLand(x, y)) return false;
    const ay = y + artY2;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      if (!inActive(x + Math.cos(a) * landClearR, ay + Math.sin(a) * landClearR)) return false;
    }
    return true;
  };

  const snapToOpenWater = (x, y, maxR = 184) => {
    if (isClearOpenWater(x, y)) return { x, y, ok: true };
    for (let r = 8; r <= maxR; r += 8) {
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        const nx = clamp(x + Math.cos(a) * r, bounds.left, bounds.right);
        const ny = clamp(y + Math.sin(a) * r, bounds.top, bounds.bottom);
        if (isClearOpenWater(nx, ny)) return { x: nx, y: ny, ok: true };
      }
    }
    return { x, y, ok: false };
  };

  const polySpanW = box.right - box.left;
  const polySpanH = box.bottom - box.top;
  const isTinyIsland = Math.max(polySpanW, polySpanH) < 185;

  const candidates = ordered.map((v) => {
    const isStrictSea = !projection.isLandlocked && STRICT_SEA_ART_KEYS.has(v.art);
    const isMarine = isStrictSea || MARINE_ART_KEYS.has(v.art);
    const isStrictLand = !isMarine && STRICT_LAND_ART_KEYS.has(v.art);
    const rawPt = Number.isFinite(v.x) && Number.isFinite(v.y)
      ? { x: v.x * bounds.stageW, y: v.y * bounds.stageH }
      : projection.projectLatLon(v.lat, v.lon);

    let anchor;
    if (isStrictSea) {
      const clamped = { x: clamp(rawPt.x, bounds.left, bounds.right), y: clamp(rawPt.y, bounds.top, bounds.bottom) };
      const seaPt = snapToOpenWater(clamped.x, clamped.y, 184);
      anchor = seaPt.ok ? seaPt : clamped;
    } else if (isMarine) {
      const clamped = { x: clamp(rawPt.x, bounds.left, bounds.right), y: clamp(rawPt.y, bounds.top, bounds.bottom) };
      anchor = inForeign(clamped.x, clamped.y) ? snapPointInsidePolys(clamped.x, clamped.y, polygons, box) : clamped;
    } else {
      const snapped = snapPointInsidePolys(rawPt.x, rawPt.y, polygons, box, 68);
      if (snapped.snapped) {
        anchor = snapped;
      } else {
        const cl = { x: clamp(rawPt.x, bounds.left, bounds.right), y: clamp(rawPt.y, bounds.top, bounds.bottom) };
        anchor = !inForeign(cl.x, cl.y) ? cl : snapped;
      }
    }

    const tx = clamp(anchor.x, bounds.left, bounds.right);
    const ty = clamp(anchor.y, bounds.top, bounds.bottom);
    const trueRing = ringIndexOf(tx, ty, polygons);
    const coastal = !isStrictLand && (isMarine || isTinyIsland);
    return { vignette: v, isMarine, isStrictSea, isStrictLand, coastal, trueX: tx, trueY: ty, trueRing, px: tx, py: ty };
  });

  // Microstate spread rescue (AG, VA, SM, MC, LI)
  if (candidates.length >= 4) {
    let minTx = Infinity, maxTx = -Infinity, minTy = Infinity, maxTy = -Infinity;
    for (const c of candidates) {
      if (c.trueX < minTx) minTx = c.trueX;
      if (c.trueX > maxTx) maxTx = c.trueX;
      if (c.trueY < minTy) minTy = c.trueY;
      if (c.trueY > maxTy) maxTy = c.trueY;
    }
    if ((maxTx - minTx) < Math.min(110, polySpanW * 0.34) && (maxTy - minTy) < Math.min(90, polySpanH * 0.34) && polySpanW > 140 && polySpanH > 120) {
      let spreadIdx = 0;
      for (const c of candidates) {
        if (c.isStrictSea) continue;
        const ang = (spreadIdx / Math.max(1, candidates.length)) * Math.PI * 2 + 0.35;
        const rx = polySpanW * (0.25 + (spreadIdx % 2) * 0.14);
        const ry = polySpanH * (0.25 + (spreadIdx % 2) * 0.14);
        const gx = clamp(box.cx + Math.cos(ang) * rx, bounds.left, bounds.right);
        const gy = clamp(box.cy + Math.sin(ang) * ry, bounds.top, bounds.bottom);
        const snapped = snapPointInsidePolys(gx, gy, polygons, box, 84);
        if (snapped.snapped && !inForeign(snapped.x, snapped.y)) {
          c.trueX = clamp(snapped.x, bounds.left, bounds.right);
          c.trueY = clamp(snapped.y, bounds.top, bounds.bottom);
          c.px = c.trueX;
          c.py = c.trueY;
          c.trueRing = ringIndexOf(c.trueX, c.trueY, polygons);
        }
        spreadIdx++;
      }
    }
  }

  const allKeepOuts = [...keepOutRects, ...labelKeepOuts];
  for (let iter = 0; iter < 36; iter++) {
    for (let i = 0; i < candidates.length; i++) {
      for (let j = i + 1; j < candidates.length; j++) {
        const a = candidates[i];
        const b = candidates[j];
        let dx = b.px - a.px;
        let dy = b.py - a.py;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
          dx = (i % 2 === 0 ? 1 : -1) * 4;
          dy = (j % 2 === 0 ? 1 : -1) * 3;
        }
        const ovX = minDx - Math.abs(dx);
        const ovY = minDy - Math.abs(dy);
        if (ovX > 0 && ovY > 0) {
          if (ovX < ovY * 1.15) {
            const push = (ovX * 0.42) * (dx >= 0 ? 1 : -1);
            a.px -= push;
            b.px += push;
          } else {
            const push = (ovY * 0.42) * (dy >= 0 ? 1 : -1);
            a.py -= push;
            b.py += push;
          }
        }
      }
    }

    for (const n of candidates) {
      const hw = minDx * 0.46;
      const hh = minDy * 0.46;
      for (const kr of allKeepOuts) {
        if (n.px + hw > kr.left && n.px - hw < kr.right && n.py + hh > kr.top && n.py - hh < kr.bottom) {
          const dBot = Math.abs(kr.bottom - (n.py - hh));
          const dRight = Math.abs(kr.right - (n.px - hw));
          const dLeft = Math.abs((n.px + hw) - kr.left);
          const dTop = Math.abs((n.py + hh) - kr.top);
          const m = Math.min(dBot, dRight, dLeft, dTop);
          if (m === dBot) n.py = kr.bottom + hh + 3;
          else if (m === dRight) n.px = kr.right + hw + 3;
          else if (m === dLeft) n.px = kr.left - hw - 3;
          else n.py = kr.top - hh - 3;
        }
      }

      const foreign = inForeign(n.px, n.py);
      const offSurface = n.isStrictSea ? !isClearOpenWater(n.px, n.py) : (!n.isMarine && !inActive(n.px, n.py));
      const tether = foreign ? 0.62 : (offSurface ? 0.42 : 0.12);
      n.px += (n.trueX - n.px) * tether;
      n.py += (n.trueY - n.py) * tether;

      const d = Math.hypot(n.px - n.trueX, n.py - n.trueY);
      if (d > maxDrift) {
        n.px = n.trueX + ((n.px - n.trueX) / d) * maxDrift;
        n.py = n.trueY + ((n.py - n.trueY) / d) * maxDrift;
      }

      n.px = clamp(n.px, bounds.left, bounds.right);
      n.py = clamp(n.py, bounds.top, bounds.bottom);
    }
  }

  const ringSpans = polygons.map((ring) => {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [x, y] of ring) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    return Math.max(maxX - minX, maxY - minY);
  });

  const accepted = [];
  const overlapsAccepted = (cx, cy, dxReq = minDx, dyReq = minDy) => {
    for (const o of accepted) {
      if (Math.abs(o.px - cx) < dxReq && Math.abs(o.py - cy) < dyReq) return true;
    }
    return false;
  };

  const deferred = [];
  const tryPlaceNode = (n, allowStompLabels) => {
    const ringLocked = !n.isMarine && n.trueRing >= 0 && (ringSpans[n.trueRing] || 0) >= 55;
    if (!allowStompLabels) {
      const validInitSurface = n.isStrictSea
        ? isClearOpenWater(n.px, n.py)
        : n.isStrictLand
          ? (isClearDomesticLand(n.px, n.py) && (!ringLocked || ringIndexOf(n.px, n.py, polygons) === n.trueRing))
          : (n.isMarine || (isArtOnDomesticLand(n.px, n.py) && (!ringLocked || ringIndexOf(n.px, n.py, polygons) === n.trueRing)));
      if (
        !inForeign(n.px, n.py) &&
        validInitSurface &&
        Math.hypot(n.px - n.trueX, n.py - n.trueY) <= maxDrift + 0.5 &&
        !hitsHardKeepOut(n.px, n.py) &&
        !hitsLabelCorridor(n.px, n.py) &&
        !leaderHitsLabel(n.px, n.py, n.trueX, n.trueY) &&
        !overlapsAccepted(n.px, n.py)
      ) {
        accepted.push(n);
        return true;
      }
    }

    const avoid = !allowStompLabels;
    const tiers = [];
    if (n.isStrictSea) {
      tiers.push(['openSea', avoid]);
    } else if (n.isStrictLand) {
      if (n.trueRing >= 0) tiers.push(['sameRingStrict', avoid]);
      if (!ringLocked) tiers.push(['activeStrict', avoid]);
      if (n.trueRing >= 0) tiers.push(['sameRingArt', avoid]);
      if (!ringLocked) tiers.push(['activeArt', avoid]);
    } else {
      if (n.trueRing >= 0) tiers.push(['sameRingArt', avoid]);
      if (!ringLocked) tiers.push(['activeArt', avoid]);
      if (n.trueRing >= 0) tiers.push(['sameRing', avoid]);
      if (!ringLocked) tiers.push(['active', avoid]);
      if (n.coastal) tiers.push(['sea', avoid]);
    }

    let bestSlot = null;
    for (const [mode, avoidLabels] of tiers) {
      for (let r = 0; r <= maxDrift && !bestSlot; r += 8) {
        const steps = r === 0 ? 1 : 36;
        for (let aIdx = 0; aIdx < steps; aIdx++) {
          const ang = (aIdx / steps) * Math.PI * 2;
          const tx = clamp(n.trueX + Math.cos(ang) * r, bounds.left, bounds.right);
          const ty = clamp(n.trueY + Math.sin(ang) * r, bounds.top, bounds.bottom);
          if (Math.hypot(tx - n.trueX, ty - n.trueY) > maxDrift + 0.5) continue;
          if (inForeign(tx, ty)) continue;
          if (mode === 'openSea') {
            if (!isClearOpenWater(tx, ty)) continue;
            if (segmentCrossesPolys(n.trueX, n.trueY, tx, ty, neighborPolys, 10)) continue;
          } else if (mode === 'sameRingStrict') {
            if (ringIndexOf(tx, ty, polygons) !== n.trueRing || !isClearDomesticLand(tx, ty)) continue;
          } else if (mode === 'activeStrict') {
            if (!isClearDomesticLand(tx, ty)) continue;
          } else if (mode === 'sameRingArt') {
            if (ringIndexOf(tx, ty, polygons) !== n.trueRing || !isArtOnDomesticLand(tx, ty)) continue;
          } else if (mode === 'activeArt') {
            if (!isArtOnDomesticLand(tx, ty)) continue;
          } else if (mode === 'sameRing') {
            if (ringIndexOf(tx, ty, polygons) !== n.trueRing) continue;
          } else if (mode === 'active') {
            if (!inActive(tx, ty)) continue;
          } else if (mode === 'sea') {
            if (ringLocked && inActive(tx, ty) && ringIndexOf(tx, ty, polygons) !== n.trueRing) continue;
            if (segmentCrossesPolys(n.trueX, n.trueY, tx, ty, neighborPolys, 10)) continue;
          }
          if (hitsHardKeepOut(tx, ty)) continue;
          if (avoidLabels && (hitsLabelCorridor(tx, ty) || leaderHitsLabel(tx, ty, n.trueX, n.trueY))) continue;
          if (!overlapsAccepted(tx, ty, minDx, minDy)) {
            bestSlot = { x: tx, y: ty };
            break;
          }
        }
      }
      if (bestSlot) break;
    }

    if (bestSlot) {
      n.px = bestSlot.x;
      n.py = bestSlot.y;
      accepted.push(n);
      return true;
    }
    return false;
  };

  // Pass 1: Strictly preserve ALL reserved hero label corridors & leader clearances
  for (const n of candidates) {
    if (!tryPlaceNode(n, false)) deferred.push(n);
  }
  // Pass 2: Only if a country still has very few vignettes (< 3), allow rescue placement
  if (accepted.length < 3) {
    for (const n of deferred) {
      if (accepted.length >= 3) break;
      tryPlaceNode(n, true);
    }
  }

  for (let pass = 0; pass < 4; pass++) {
    let swapped = false;
    for (let i = 0; i < accepted.length; i++) {
      for (let j = i + 1; j < accepted.length; j++) {
        const a = accepted[i];
        const b = accepted[j];
        const dAB = Math.hypot(b.px - a.trueX, b.py - a.trueY);
        const dBA = Math.hypot(a.px - b.trueX, a.py - b.trueY);
        if (dAB > maxDrift + 0.5 || dBA > maxDrift + 0.5) continue;
        if (inForeign(b.px, b.py) || inForeign(a.px, a.py)) continue;
        if (a.trueRing >= 0 && inActive(b.px, b.py) && ringIndexOf(b.px, b.py, polygons) !== a.trueRing) continue;
        if (b.trueRing >= 0 && inActive(a.px, a.py) && ringIndexOf(a.px, a.py, polygons) !== b.trueRing) continue;
        if (a.isStrictSea && !isClearOpenWater(b.px, b.py)) continue;
        if (b.isStrictSea && !isClearOpenWater(a.px, a.py)) continue;
        if (a.isStrictLand && !isClearDomesticLand(b.px, b.py)) continue;
        if (b.isStrictLand && !isClearDomesticLand(a.px, a.py)) continue;
        if (!a.coastal && !inActive(b.px, b.py)) continue;
        if (!b.coastal && !inActive(a.px, a.py)) continue;
        if (leaderHitsLabel(b.px, b.py, a.trueX, a.trueY) || leaderHitsLabel(a.px, a.py, b.trueX, b.trueY)) continue;
        const curCost = Math.hypot(a.px - a.trueX, a.py - a.trueY) + Math.hypot(b.px - b.trueX, b.py - b.trueY);
        const altCost = dAB + dBA;
        const crosses = segmentsIntersect(a.trueX, a.trueY, a.px, a.py, b.trueX, b.trueY, b.px, b.py);
        if ((crosses && altCost <= curCost + 10) || altCost < curCost - 14) {
          const tmpX = a.px, tmpY = a.py;
          a.px = b.px; a.py = b.py;
          b.px = tmpX; b.py = tmpY;
          swapped = true;
        }
      }
    }
    if (!swapped) break;
  }

  for (const node of accepted) {
    // The separation solver reserves the art's footprint above the label
    // for ocean and inland-only subjects. Preserve those tested placements.
    node.captionAbove = node.trueY - node.py > 20 &&
      !STRICT_SEA_ART_KEYS.has(node.vignette.art) && !STRICT_LAND_ART_KEYS.has(node.vignette.art);
  }
  return accepted;
}

export function resolveLivingRoutes(worldPack, projection, width, height) {
  if (!worldPack || !projection) return [];
  const allLandPolys = [...projection.polygons, ...projection.neighborPolys];
  const resolved = [];

  const pointIsClearWater = (x, y) => (
    !isPointInAnyPoly(x, y, allLandPolys) &&
    !isPointInAnyPoly(x + 4, y, allLandPolys) &&
    !isPointInAnyPoly(x - 4, y, allLandPolys) &&
    !isPointInAnyPoly(x, y + 4, allLandPolys) &&
    !isPointInAnyPoly(x, y - 4, allLandPolys)
  );

  const segmentIsAllWater = (p0, p1) => {
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const x = p0[0] + (p1[0] - p0[0]) * t;
      const y = p0[1] + (p1[1] - p0[1]) * t;
      if (x < 28 || x > width - 28 || y < 110 || y > height - 34) return false;
      if (!pointIsClearWater(x, y)) return false;
    }
    return true;
  };

  const pathIsAllWater = (pts) => {
    if (pts.length < 2) return false;
    for (let i = 0; i < pts.length - 1; i++) {
      if (!segmentIsAllWater(pts[i], pts[i + 1])) return false;
    }
    return true;
  };

  const synthesizeOpenWaterArc = () => {
    if (projection.isLandlocked) return null;
    const { box } = projection;
    const candidates = [
      [[box.left - 34, box.cy - 65], [box.left - 48, box.cy], [box.left - 34, box.cy + 65]],
      [[box.right + 34, box.cy - 65], [box.right + 48, box.cy], [box.right + 34, box.cy + 65]],
      [[box.cx - 70, box.bottom + 26], [box.cx, box.bottom + 38], [box.cx + 70, box.bottom + 26]],
      [[box.cx - 70, box.top - 26], [box.cx, box.top - 36], [box.cx + 70, box.top - 26]],
      [[width * 0.16, height * 0.36], [width * 0.14, height * 0.56], [width * 0.18, height * 0.74]],
      [[width * 0.84, height * 0.36], [width * 0.86, height * 0.56], [width * 0.82, height * 0.74]],
      [[width * 0.30, height * 0.84], [width * 0.50, height * 0.86], [width * 0.70, height * 0.84]]
    ];
    for (const arc of candidates) {
      if (pathIsAllWater(arc)) return arc;
    }
    for (let aIdx = 0; aIdx < 16; aIdx++) {
      const ang = (aIdx / 16) * Math.PI * 2;
      const rad = Math.max(box.right - box.left, box.bottom - box.top) * 0.56 + 22;
      const mx = clamp(box.cx + Math.cos(ang) * rad, 48, width - 48);
      const my = clamp(box.cy + Math.sin(ang) * rad, 128, height - 48);
      const tx = -Math.sin(ang) * 44;
      const ty = Math.cos(ang) * 44;
      const arc = [[mx - tx, my - ty], [mx, my], [mx + tx, my + ty]];
      if (pathIsAllWater(arc)) return arc;
    }
    return null;
  };

  for (const route of (worldPack.livingRoutes || [])) {
    let screenPts = [];
    if (Array.isArray(route.geoPoints) && route.geoPoints.length >= 2) {
      screenPts = route.geoPoints.map(([lat, lon]) => {
        const p = projection.projectLatLonRaw(lat, lon);
        return [p.x, p.y];
      });
    } else if (Array.isArray(route.points) && route.points.length >= 2) {
      screenPts = route.points.map(([rx, ry]) => [rx * width, ry * height]);
    }

    if (route.mode === 'sea') {
      if (pathIsAllWater(screenPts)) {
        resolved.push({ ...route, screenPts });
      } else {
        const waterArc = synthesizeOpenWaterArc();
        if (waterArc) resolved.push({ ...route, screenPts: waterArc });
      }
    } else {
      const domestic = screenPts.map(([sx, sy]) => {
        const clampedX = clamp(sx, projection.box.left, projection.box.right);
        const clampedY = clamp(sy, projection.box.top, projection.box.bottom);
        const snapped = snapPointInsidePolys(clampedX, clampedY, projection.polygons, projection.box);
        return [snapped.x, snapped.y];
      });
      if (domestic.length >= 2 && Math.hypot(domestic[0][0] - domestic[domestic.length - 1][0], domestic[0][1] - domestic[domestic.length - 1][1]) > 24) {
        resolved.push({ ...route, screenPts: domestic });
      }
    }
  }

  return resolved;
}

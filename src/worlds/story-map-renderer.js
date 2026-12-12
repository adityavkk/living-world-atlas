// Cotton-Paper Story-Map Plate Renderer (Mizieliński Watercolor, Bathymetry,
// Neighbor Landmasses, Admin-1 Borders, Terrain Motifs, Verified Labels & Leader Lines).

import { INK_PRIMARY } from './art-bible.js';
import { drawWaterways } from './story-map-waterways.js';
import {
  TRUE_LANDLOCKED_ISO2,
  seededRand,
  hashCode,
  isPointInPoly2D,
  isPointInAnyPoly,
  snapPointInsidePolys,
  rectsOverlap,
  buildStoryMapProjection
} from './story-map-geometry.js';
import {
  isOpenOceanLabel,
  computeHeroGeoLabels,
  layoutStoryVignettes,
  resolveLivingRoutes,
  computeStoryMapLabels
} from './story-map-layout.js';

export {
  TRUE_LANDLOCKED_ISO2,
  isPointInPoly2D,
  isPointInAnyPoly,
  buildStoryMapProjection,
  isOpenOceanLabel,
  computeHeroGeoLabels,
  layoutStoryVignettes,
  resolveLivingRoutes,
  computeStoryMapLabels
};

function drawTerrainMotif(ctx, kind, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = 'rgba(78, 56, 41, 0.34)';
  ctx.lineWidth = 1.35;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (kind === 'mountain_chain' || kind === 'volcano') {
    const peaks = [[-16, 5, 12], [0, 0, 16], [16, 5, 11]];
    for (const [px, py, ph] of peaks) {
      ctx.beginPath();
      ctx.moveTo(px - ph * 0.85, py + ph * 0.55);
      ctx.lineTo(px, py - ph * 0.55);
      ctx.lineTo(px + ph * 0.85, py + ph * 0.55);
      ctx.fillStyle = 'rgba(138, 124, 106, 0.20)';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px - ph * 0.28, py - ph * 0.16);
      ctx.lineTo(px, py - ph * 0.55);
      ctx.lineTo(px + ph * 0.28, py - ph * 0.16);
      ctx.fillStyle = 'rgba(255, 252, 245, 0.65)';
      ctx.fill();
    }
  } else if (kind === 'sand_dunes') {
    ctx.strokeStyle = 'rgba(164, 110, 56, 0.36)';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(-20 + i * 5, i * 8);
      ctx.quadraticCurveTo(i * 5, i * 8 - 7, 20 + i * 5, i * 8);
      ctx.stroke();
    }
  } else {
    const isSakura = kind === 'sakura_grove';
    const fill = isSakura ? 'rgba(240, 168, 188, 0.40)' : 'rgba(96, 138, 82, 0.25)';
    for (const [tx, ty] of [[-11, 3], [0, -3], [11, 4]]) {
      ctx.beginPath();
      ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCompassRose(ctx, cx, cy, r, ink, accent) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(78, 56, 41, 0.36)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  const pts = [
    [0, -r * 0.92, accent],
    [r * 0.78, 0, '#9E856E'],
    [0, r * 0.78, '#9E856E'],
    [-r * 0.78, 0, '#9E856E']
  ];
  for (let i = 0; i < 4; i++) {
    const [tx, ty, col] = pts[i];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tx, ty);
    ctx.lineTo(-ty * 0.22, tx * 0.22);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
  ctx.fillStyle = ink;
  ctx.font = '700 9px "Iowan Old Style", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', 0, -r - 4);
  ctx.restore();
}

export function paintStoryMapPlate(canvas, {
  width,
  height,
  dpr,
  country,
  worldPack,
  admin1Data,
  projection,
  placedVignettes,
  actualVigRects = null,
  prePlacedGeoLabels,
  resolvedRoutes = [],
  keepOutRects
}) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !projection || !worldPack) return { drawnGeoLabels: [], drawnNeighborLabels: [] };

  const w = width;
  const h = height;
  const pal = worldPack.palette;
  const ink = pal.ink || INK_PRIMARY;
  const rand = seededRand(hashCode(country?.iso2 || 'LWA'));
  const allLandPolys = [...projection.polygons, ...projection.neighborPolys];
  const isLandlocked = Boolean(projection.isLandlocked);

  ctx.save();
  ctx.scale(dpr, dpr);

  // 1. Warm antique cotton-paper & sea-chart ground
  const bgGrad = ctx.createRadialGradient(w * 0.48, h * 0.44, 24, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  bgGrad.addColorStop(0, '#F7F1E3');
  bgGrad.addColorStop(0.55, '#EFE5CE');
  bgGrad.addColorStop(1, '#E3D5B7');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  if (!isLandlocked) {
    ctx.fillStyle = pal.sea || '#C8DFDF';
    ctx.globalAlpha = 0.32;
    ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = 'rgba(78, 56, 41, 0.04)';
  for (let i = 0; i < 180; i++) {
    ctx.fillRect(rand() * w, rand() * h, 0.6 + rand() * 1.1, 0.6 + rand() * 1.1);
  }

  ctx.strokeStyle = 'rgba(78, 56, 41, 0.06)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 6]);
  for (let gx = 90; gx < w - 40; gx += 120) {
    ctx.beginPath(); ctx.moveTo(gx, 14); ctx.lineTo(gx, h - 14); ctx.stroke();
  }
  for (let gy = 80; gy < h - 30; gy += 110) {
    ctx.beginPath(); ctx.moveTo(14, gy); ctx.lineTo(w - 14, gy); ctx.stroke();
  }
  ctx.setLineDash([]);

  if (!isLandlocked) {
    ctx.strokeStyle = 'rgba(74, 124, 134, 0.28)';
    ctx.lineWidth = 1.35;
    ctx.lineCap = 'round';
    for (let i = 0; i < 36; i++) {
      const wx = 32 + rand() * (w - 64);
      const wy = 96 + rand() * (h - 140);
      if (
        isPointInAnyPoly(wx, wy, allLandPolys) ||
        isPointInAnyPoly(wx + 12, wy, allLandPolys) ||
        isPointInAnyPoly(wx + 24, wy, allLandPolys)
      ) continue;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 6, wy - 3.2, wx + 12, wy);
      ctx.quadraticCurveTo(wx + 18, wy + 3.2, wx + 24, wy);
      ctx.stroke();
    }
  }

  const tracePolys = (polys) => {
    ctx.beginPath();
    for (const poly of polys) {
      if (!poly.length) continue;
      ctx.moveTo(poly[0][0], poly[0][1]);
      for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
      ctx.closePath();
    }
  };

  // 2. Watercolor coastal bathymetry rings ONLY for coastal countries
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (!isLandlocked) {
    for (const ring of [
      { width: 28, color: pal.sea || '#C4DEE0', alpha: 0.24 },
      { width: 16, color: pal.seaDeep || '#A6CBD4', alpha: 0.28 },
      { width: 7, color: '#8FBEC9', alpha: 0.30 }
    ]) {
      tracePolys(projection.polygons);
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = ring.alpha;
      ctx.lineWidth = ring.width;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // 3. Paint Neighboring Countries as Muted Pale Stone-Linen (#EEEAE0)
  if (projection.neighborPolys.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(11, 11, w - 22, h - 22);
    ctx.clip();

    tracePolys(projection.neighborPolys);
    ctx.fillStyle = '#EEEAE0';
    ctx.fill();
    ctx.strokeStyle = '#EEEAE0';
    ctx.lineWidth = 4.6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(78, 56, 41, 0.24)';
    ctx.lineWidth = 1.15;
    ctx.stroke();
    ctx.restore();
  }

  // 4. Active country soft embossed shadow
  ctx.save();
  ctx.translate(3.5, 5.5);
  tracePolys(projection.polygons);
  ctx.fillStyle = 'rgba(78, 56, 41, 0.19)';
  ctx.fill();
  ctx.restore();

  // 5. Active country biome gouache landmass + Admin-1 borders + terrain motifs
  ctx.save();
  tracePolys(projection.polygons);
  const box = projection.box;
  const landGrad = ctx.createLinearGradient(box.left, box.top, box.right, box.bottom);
  landGrad.addColorStop(0, pal.land || '#CBD8A8');
  landGrad.addColorStop(0.55, pal.land || '#CBD8A8');
  landGrad.addColorStop(1, pal.landShade || '#A8BA84');
  ctx.fillStyle = landGrad;
  ctx.fill();
  ctx.clip();

  for (let i = 0; i < 12; i++) {
    const bx = box.left + rand() * (box.right - box.left);
    const by = box.top + rand() * (box.bottom - box.top);
    const br = 24 + rand() * 54;
    const g = ctx.createRadialGradient(bx, by, 2, bx, by, br);
    g.addColorStop(0, i % 2 === 0 ? (pal.landShade || 'rgba(130,150,90,0.2)') : 'rgba(255, 249, 234, 0.22)');
    g.addColorStop(1, 'rgba(255, 249, 234, 0)');
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const states = Array.isArray(admin1Data?.states) ? admin1Data.states : [];
  if (states.length > 1) {
    ctx.save();
    ctx.strokeStyle = 'rgba(78, 56, 41, 0.22)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([3, 3.5]);
    ctx.beginPath();
    for (const st of states) {
      for (const ring of (st?.rings || [])) {
        if (!Array.isArray(ring) || ring.length < 3) continue;
        const step = ring.length > 90 ? Math.ceil(ring.length / 70) : 1;
        for (let i = 0; i < ring.length; i += step) {
          const pt = ring[i];
          if (!Array.isArray(pt) || pt.length < 2) continue;
          const proj = projection.projectLatLonRaw(pt[1], pt[0]);
          if (i === 0) ctx.moveTo(proj.x, proj.y);
          else ctx.lineTo(proj.x, proj.y);
        }
        ctx.closePath();
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 5b. Stylized Mizieliński watercolor rivers & freshwater lakes clipped inside country polygon
  drawWaterways(ctx, country?.iso2, projection);

  // Pre-resolve final labels BEFORE painting terrain motifs so ZERO terrain glyphs strike through hero labels!
  ctx.save();
  ctx.font = 'italic 600 11.5px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  const { neighborLabels, geoLabels } = computeStoryMapLabels({
    country,
    worldPack,
    projection,
    placedVignettes,
    actualVigRects,
    prePlacedGeoLabels,
    resolvedRoutes,
    keepOutRects,
    width: w,
    height: h,
    measureWidth: (txt) => ctx.measureText(txt).width
  });
  ctx.restore();

  const labelAvoidRects = geoLabels.map((gl) => ({
    left: gl.rect.left - 4,
    right: gl.rect.right + 4,
    top: gl.rect.top - 4,
    bottom: gl.rect.bottom + 4
  }));
  const terrainHitsLabel = (tx, ty, sc = 1) => {
    const r = { left: tx - 26 * sc, right: tx + 26 * sc, top: ty - 16 * sc, bottom: ty + 14 * sc };
    return labelAvoidRects.some((lr) => rectsOverlap(r, lr));
  };
  const placeCleanTerrain = (kind, rawX, rawY, sc = 1) => {
    if (!terrainHitsLabel(rawX, rawY, sc)) {
      drawTerrainMotif(ctx, kind, rawX, rawY, sc);
      return;
    }
    for (let rad = 22; rad <= 52; rad += 15) {
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const nx = rawX + Math.cos(a) * rad;
        const ny = rawY + Math.sin(a) * rad;
        if (isPointInAnyPoly(nx, ny, projection.polygons) && !terrainHitsLabel(nx, ny, sc)) {
          drawTerrainMotif(ctx, kind, nx, ny, sc);
          return;
        }
      }
    }
  };

  const terrains = worldPack.terrainFeatures || [];
  if (terrains.length > 0) {
    for (const tf of terrains) {
      const pt = Number.isFinite(tf.lat) && Number.isFinite(tf.lon)
        ? projection.projectLatLon(tf.lat, tf.lon)
        : { x: w * (tf.x ?? 0.5), y: h * (tf.y ?? 0.5) };
      placeCleanTerrain(tf.kind, pt.x, pt.y, tf.scale || 1);
    }
  } else {
    const biome = String(country?.biome || 'temperate').toLowerCase();
    const defaultKind = biome === 'desert' ? 'sand_dunes' : (biome === 'alpine' || biome === 'arctic') ? 'mountain_chain' : 'forest_cluster';
    for (let i = 0; i < 4; i++) {
      const tx = box.left + (0.24 + rand() * 0.52) * (box.right - box.left);
      const ty = box.top + (0.24 + rand() * 0.52) * (box.bottom - box.top);
      placeCleanTerrain(defaultKind, tx, ty, 0.85);
    }
  }
  ctx.restore();

  // 6. Crisp Mizieliński sepia ink outline + subtle inner cream highlight
  tracePolys(projection.polygons);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.3;
  ctx.stroke();

  ctx.save();
  tracePolys(projection.polygons);
  ctx.strokeStyle = 'rgba(255, 251, 240, 0.52)';
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // 7. Capital City Star Pin (snapped cleanly onto domestic land polygon for all 197 nations!)
  let capitalPin = null;
  if (Number.isFinite(Number(country?.capitalLat)) && Number.isFinite(Number(country?.capitalLon))) {
    let capPt = projection.projectLatLon(Number(country.capitalLat), Number(country.capitalLon));
    if (!isPointInAnyPoly(capPt.x, capPt.y, projection.polygons)) {
      const snappedCap = snapPointInsidePolys(capPt.x, capPt.y, projection.polygons, projection.box, 420);
      capPt = { x: snappedCap.x, y: snappedCap.y };
      if (!isPointInAnyPoly(capPt.x, capPt.y, projection.polygons) && projection.polygons.length > 0) {
        const r0 = projection.polygons[0];
        const avgX = r0.reduce((s, p) => s + p[0], 0) / r0.length;
        const avgY = r0.reduce((s, p) => s + p[1], 0) / r0.length;
        const inner = snapPointInsidePolys(avgX, avgY, [r0], projection.box, 200);
        capPt = { x: inner.x, y: inner.y };
      }
    }
    capitalPin = capPt;
    ctx.save();
    ctx.fillStyle = pal.accent || '#D44D3E';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(capPt.x, capPt.y, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FAF6EE';
    ctx.beginPath();
    ctx.arc(capPt.x, capPt.y, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 8. Collision-free Direct-Border Neighbor Labels & Priority-Placed Hero Land / Sea Labels
  ctx.save();

  const drawnNeighborLabels = [];
  ctx.font = 'italic 600 10.5px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(104, 82, 62, 0.64)';
  for (const nl of neighborLabels) {
    ctx.fillText(nl.name, nl.x, nl.y);
    drawnNeighborLabels.push(nl.name);
  }

  const drawnGeoLabels = [];
  ctx.textAlign = 'center';
  for (const gl of geoLabels) {
    const isSea = gl.kind === 'sea';
    const fs = gl.fontSize || 11.5;
    const lines = Array.isArray(gl.lines) && gl.lines.length ? gl.lines : [gl.text];
    const lineH = fs * 1.15;
    drawnGeoLabels.push(gl.text);
    ctx.save();
    ctx.translate(gl.x, gl.y);
    if (gl.rotate) ctx.rotate((gl.rotate * Math.PI) / 180);
    ctx.font = `italic 600 ${fs}px "Iowan Old Style", "Palatino Linotype", Georgia, serif`;
    ctx.fillStyle = isSea ? 'rgba(46, 98, 116, 0.80)' : 'rgba(78, 56, 41, 0.68)';
    lines.forEach((ln, idx) => {
      const yOff = (idx - (lines.length - 1) * 0.5) * lineH + fs * 0.32;
      if (gl.kind === 'river') {
        ctx.strokeStyle = 'rgba(255, 246, 222, .88)';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.strokeText(ln, 0, yOff);
      }
      ctx.fillText(ln, 0, yOff);
    });
    ctx.restore();
  }
  ctx.restore();

  // 9. Crisp Short Uncrossed Mizieliński Warm Sepia Leader Lines + Anchor Pin Dots
  ctx.save();
  for (const node of (placedVignettes || [])) {
    const startX = node.px;
    const startY = node.py + (node.captionAbove ? 8 : -8);
    const dist = Math.hypot(startX - node.trueX, startY - node.trueY);
    if (dist <= 16) continue;
    const midX = (startX + node.trueX) * 0.5 + (startY - node.trueY) * 0.05;
    const midY = (startY + node.trueY) * 0.5 - (startX - node.trueX) * 0.05;

    ctx.strokeStyle = 'rgba(251, 246, 234, 0.78)';
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(midX, midY, node.trueX, node.trueY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(102, 59, 34, 0.84)';
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(midX, midY, node.trueX, node.trueY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = pal.accent || '#CE6849';
    ctx.strokeStyle = '#FAF6EE';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(node.trueX, node.trueY, 4.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(node.trueX, node.trueY, 4.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 10. Decorative Page Frame, Corner Flourishes, Exact Capital Coordinates & Compass Rose
  ctx.strokeStyle = 'rgba(78, 56, 41, 0.28)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.strokeStyle = 'rgba(78, 56, 41, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(15, 15, w - 30, h - 30);

  const corners = [
    [15, 15, 1, 1], [w - 15, 15, -1, 1], [15, h - 15, 1, -1], [w - 15, h - 15, -1, -1]
  ];
  ctx.strokeStyle = 'rgba(78, 56, 41, 0.42)';
  ctx.lineWidth = 1.5;
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * 16);
    ctx.quadraticCurveTo(cx + sx * 4, cy + sy * 4, cx + sx * 16, cy);
    ctx.stroke();
    ctx.fillStyle = pal.accent || '#CE6849';
    ctx.beginPath();
    ctx.arc(cx + sx * 5.5, cy + sy * 5.5, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  const hasCapCoords = Number.isFinite(Number(country?.capitalLat)) && Number.isFinite(Number(country?.capitalLon));
  const stampLat = hasCapCoords ? Number(country.capitalLat) : Number(country?.lat);
  const stampLon = hasCapCoords ? Number(country.capitalLon) : Number(country?.lon);
  if (w >= 460 && Number.isFinite(stampLat) && Number.isFinite(stampLon)) {
    const labelPlace = hasCapCoords && country?.capital ? country.capital : (country?.name || '');
    const coordLabel = `${Math.abs(stampLat).toFixed(1)}°${stampLat >= 0 ? 'N' : 'S'} · ${Math.abs(stampLon).toFixed(1)}°${stampLon >= 0 ? 'E' : 'W'}  —  ${labelPlace}`;
    ctx.save();
    ctx.font = 'italic 600 10.5px "Iowan Old Style", Georgia, serif';
    ctx.fillStyle = 'rgba(78, 56, 41, 0.56)';
    ctx.textAlign = 'left';
    ctx.fillText(coordLabel, 26, h - 22);
    ctx.restore();
  }

  if (w >= 420 && h >= 320) {
    drawCompassRose(ctx, w - 52, h - 52, 24, ink, pal.accent || '#C95A49');
  }

  ctx.restore();
  return {
    drawnGeoLabels,
    drawnNeighborLabels,
    drawnGeoLabelRects: geoLabels.map((gl) => ({
      text: gl.text,
      lines: gl.lines || [gl.text],
      fontSize: gl.fontSize || 11.5,
      kind: gl.kind,
      rect: gl.rect,
      x: gl.x,
      y: gl.y,
      tw: gl.tw,
      rotate: gl.rotate || 0,
      driftKm: gl.driftKm || 0,
      anchorLat: gl.anchorLat ?? null,
      anchorLon: gl.anchorLon ?? null,
      maxDriftKm: gl.maxDriftKm ?? null,
      isOcean: Boolean(gl.isOcean)
    })),
    drawnNeighborLabelRects: neighborLabels.map((nl) => ({ name: nl.name, iso2: nl.iso2, rect: nl.rect })),
    capitalPin: capitalPin ? { x: capitalPin.x, y: capitalPin.y, onLand: isPointInAnyPoly(capitalPin.x, capitalPin.y, projection.polygons) } : null
  };
}

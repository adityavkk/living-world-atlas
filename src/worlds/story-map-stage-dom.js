// Living Country Stage DOM Shell, Vignette Layer Renderer, Discovery/Audio Helpers
// & Real-DOM Geometry/Surface/Unproject Auditors.

import { INK_PRIMARY, VIGNETTE_CATEGORIES } from './art-bible.js';
import { renderVignetteSvg, STRICT_SEA_ART_KEYS, STRICT_LAND_ART_KEYS } from './art-library.js';
import { haversineKm, rectsOverlap, segmentIntersectsRect } from './story-map-geometry.js';
import { isPointInAnyPoly, isOpenOceanLabel } from './story-map-renderer.js';
import { escapeHtml, hashCode, buildFieldCardHtml } from './story-live-layer.js';
import { fitTwoLinePillLabel } from './pill-label-fit.js';

const DISCOVERY_STORAGE_KEY = 'lwa_living_world_discoveries_v1';

const SVG_BOOK_ICON = `<svg class="lw-ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>`;
const SVG_ISLAND_ICON = `<svg class="lw-ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17l8 4 8-4"/><path d="M4 13l8 4 8-4"/><path d="M12 4l6 4-6 3-6-3z"/></svg>`;
const SVG_GLOBE_ICON = `<svg class="lw-ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13 13 0 0 1 0 18"/><path d="M12 3a13 13 0 0 0 0 18"/></svg>`;

export function loadDiscoveryState() {
  try {
    const raw = localStorage.getItem(DISCOVERY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveDiscoveryState(obj) {
  try {
    localStorage.setItem(DISCOVERY_STORAGE_KEY, JSON.stringify(obj));
  } catch {}
}

export function prefersReducedMotion() {
  try {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  } catch {
    return false;
  }
}

export function resolveGeoEntryByIso(geoData, iso2) {
  const code = String(iso2 || '').trim().toUpperCase();
  if (!code || !geoData) return null;
  if (geoData[code]) return geoData[code];
  if (geoData.byIso2?.[code]) return geoData.byIso2[code];
  if (geoData.countries?.[code]) return geoData.countries[code];
  if (Array.isArray(geoData.features)) {
    return geoData.features.find((f) => String(f?.properties?.iso2 || f?.iso2 || '').toUpperCase() === code) || null;
  }
  return null;
}

export function getFlagSvgHtml(flagsMap, iso2, name) {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : entry?.svg;
  if (raw && raw.includes('<svg')) return raw;
  return `<span class="lw-flag-fallback">${escapeHtml(code || name?.slice(0, 2) || '★')}</span>`;
}

export function resolveVignettePhoto(country, vignette) {
  if (!vignette?.photoHint || !country?.media) return null;
  const m = country.media;
  if (vignette.photoHint === 'wildlife' && m.wonderPhotos?.wildlife?.file) return { src: m.wonderPhotos.wildlife.file };
  if (vignette.photoHint === 'cuisine' && m.wonderPhotos?.cuisine?.file) return { src: m.wonderPhotos.cuisine.file };
  if (vignette.photoHint === 'hero' && !(vignette.landmarkIndex > 0) && m.photoFile) return { src: m.photoFile };
  return null;
}

export function playVignetteTone(ethnoAudio, country, vignette, { muted, isStillOpen, forceMusic = false }) {
  if (muted || !vignette || !ethnoAudio) return;
  try {
    ethnoAudio.unlock?.();
    if (forceMusic || vignette.category === 'music') {
      if (typeof ethnoAudio.playCountryMusic === 'function') {
        ethnoAudio.playCountryMusic(country, { loop: false });
        return;
      }
      [0, 2, 4].forEach((pad, i) => {
        setTimeout(() => {
          if (isStillOpen()) ethnoAudio.playScalePad?.(country, pad, 0);
        }, i * 170);
      });
    } else {
      ethnoAudio.playScalePad?.(country, hashCode(vignette.id) % 6, 0);
    }
  } catch {}
}

export function buildStageShellMarkup() {
  return `
    <div class="lw-stage-frame" data-role="frame">
      <div class="lw-toolbar" role="toolbar" aria-label="Country journal tools">
        <div class="lw-mode-segment" role="group" aria-label="Country view mode">
          <button type="button" class="lw-mode-btn is-active" data-lw-mode="story" aria-label="Story map" title="Story map" aria-pressed="true">
            ${SVG_BOOK_ICON}<span class="lw-btn-label">Story map</span>
          </button>
          <button type="button" class="lw-mode-btn" data-lw-mode="3d" aria-label="Miniature" title="Miniature" aria-pressed="false">
            ${SVG_ISLAND_ICON}<span class="lw-btn-label">Miniature</span>
          </button>
          <button type="button" class="lw-mode-btn" data-lw-mode="globe" aria-label="Back to Earth" title="Back to Earth" aria-pressed="false">
            ${SVG_GLOBE_ICON}<span class="lw-btn-label">Back to Earth</span>
          </button>
        </div>

        <div class="lw-toolbar-right">
          <button type="button" class="lw-tool-pill lw-discovery-pill" data-lw-action="next-undiscovered" title="Discover next wonder" aria-label="Discover next wonder">
            <svg class="lw-ui-ico lw-seal-dot" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 2C11 9 12 10 19 12C12 14 11 15 10 22C8 15 7 14 1 12C7 10 8 9 10 2ZM19 1L20.2 4.8L24 6L20.2 7.2L19 11L17.8 7.2L14 6L17.8 4.8Z"/>
            </svg>
            <span data-role="discovery-count">0 / 0 Found</span>
          </button>
          <button type="button" class="lw-tool-pill lw-lighting-btn" data-lw-action="toggle-night" title="Toggle Golden Hour &amp; Lantern Night lighting" hidden>
            <span data-role="lighting-icon" aria-hidden="true">☀</span>
            <span data-role="lighting-label" class="lw-btn-label">Golden</span>
          </button>
          <button type="button" class="lw-tool-pill lw-spread-btn" data-lw-action="toggle-spread" aria-pressed="false" aria-label="Full map" title="Expand map">
            <svg class="lw-ui-ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path class="lw-expand" d="M9 3H3V9M15 3H21V9M21 15V21H15M9 21H3V15"/>
              <path class="lw-contract" d="M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3"/>
            </svg>
            <span data-role="spread-label" class="lw-btn-label">Spread</span>
          </button>
        </div>
      </div>

      <div class="lw-filter-strip" data-role="filter-strip" role="group" aria-label="Filter illustrated wonders">
        <button type="button" class="lw-filter-chip is-active" data-lw-cat="all">All Wonders</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="landmark">Landmarks</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="wildlife">Wildlife</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="cuisine">Cuisine</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="music">Music</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="festival">Culture</button>
        <button type="button" class="lw-filter-chip" data-lw-cat="figure">People</button>
      </div>

      <div class="lw-story-surface" data-role="story-surface">
        <canvas class="lw-map-canvas lw-static-canvas" data-role="static-canvas" aria-hidden="true"></canvas>
        <canvas class="lw-map-canvas lw-live-canvas" data-role="live-canvas" aria-hidden="true"></canvas>

        <div class="lw-cartouche" data-role="cartouche">
          <div class="lw-cartouche-flag" data-role="cartouche-flag" aria-hidden="true"></div>
          <div class="lw-cartouche-copy">
            <div class="lw-cartouche-title-row">
              <h3 class="lw-cartouche-title" data-role="cartouche-title">Country</h3>
              <span class="lw-cartouche-endonym" data-role="cartouche-endonym" dir="auto"></span>
            </div>
            <div class="lw-cartouche-tagline" data-role="cartouche-tagline"></div>
          </div>
        </div>

        <div class="lw-vignette-layer" data-role="vignette-layer" role="region" aria-label="Interactive illustrated country wonders"></div>
      </div>

      <div class="lw-3d-surface" data-role="surface-3d" hidden>
        <div class="lw-3d-host" data-role="host-3d"></div>
        <div class="lw-3d-hint" data-role="hint-3d">↻ Drag to orbit island · Tap any 3D monument to explore</div>
      </div>

      <article class="lw-field-card" data-role="field-card" aria-live="polite" hidden></article>
    </div>
  `;
}

export function queryStageElements(rootEl) {
  return {
    frame: rootEl.querySelector('[data-role="frame"]'),
    storySurface: rootEl.querySelector('[data-role="story-surface"]'),
    staticCanvas: rootEl.querySelector('[data-role="static-canvas"]'),
    liveCanvas: rootEl.querySelector('[data-role="live-canvas"]'),
    cartoucheFlag: rootEl.querySelector('[data-role="cartouche-flag"]'),
    cartoucheTitle: rootEl.querySelector('[data-role="cartouche-title"]'),
    cartoucheEndonym: rootEl.querySelector('[data-role="cartouche-endonym"]'),
    cartoucheTagline: rootEl.querySelector('[data-role="cartouche-tagline"]'),
    vignetteLayer: rootEl.querySelector('[data-role="vignette-layer"]'),
    surface3D: rootEl.querySelector('[data-role="surface-3d"]'),
    host3D: rootEl.querySelector('[data-role="host-3d"]'),
    fieldCard: rootEl.querySelector('[data-role="field-card"]'),
    discoveryCount: rootEl.querySelector('[data-role="discovery-count"]'),
    lightingBtn: rootEl.querySelector('[data-lw-action="toggle-night"]'),
    lightingIcon: rootEl.querySelector('[data-role="lighting-icon"]'),
    lightingLabel: rootEl.querySelector('[data-role="lighting-label"]'),
    spreadBtn: rootEl.querySelector('[data-lw-action="toggle-spread"]'),
    spreadLabel: rootEl.querySelector('[data-role="spread-label"]'),
    filterStrip: rootEl.querySelector('[data-role="filter-strip"]')
  };
}

export function renderFieldCardEl(fieldCardEl, rootEl, vignette, { country, worldPack, mode }) {
  if (!fieldCardEl || !vignette) return;
  const photo = resolveVignettePhoto(country, vignette);
  const destination = country?.landmarks?.[vignette.landmarkIndex]?.name;
  const show3DBtn = !destination && mode !== '3d' && vignette.category === 'landmark';
  fieldCardEl.innerHTML = buildFieldCardHtml(vignette, { worldPack, photo, show3DBtn, destination });
  fieldCardEl.hidden = false;
  fieldCardEl.classList.add('is-visible');
  rootEl.classList.add('has-field-card');
}

export function renderVignettesToLayer(vignetteLayer, {
  worldPack,
  placedVignettes,
  discoveredSet,
  selectedVignetteId,
  measureCtx,
  compact,
  phoneMap = false
}) {
  if (!vignetteLayer || !worldPack) return;
  const pal = worldPack.palette;
  const iconSize = phoneMap ? 25 : compact ? 32 : 42;
  if (measureCtx) {
    measureCtx.save();
    measureCtx.font = '700 11px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  }
  const measureText = measureCtx ? (str) => measureCtx.measureText(str).width : (str) => str.length * 6.2;
  const maxLinePx = compact ? 94 : 110;

  vignetteLayer.innerHTML = placedVignettes.map((item, idx) => {
    const v = item.vignette;
    const isDisc = discoveredSet.has(v.id);
    const isSel = selectedVignetteId === v.id;
    const cat = VIGNETTE_CATEGORIES[v.category] || VIGNETTE_CATEGORIES.landmark;
    const svg = renderVignetteSvg(v.art, {
      ink: pal.ink || INK_PRIMARY,
      accent: pal.accent || '#CE6849',
      secondary: pal.secondary || '#DFAB4F',
      size: iconSize
    });
    const delay = ((idx * 0.37) % 2.4).toFixed(2);
    const pillLabel = fitTwoLinePillLabel(v.title, measureText, maxLinePx, v.pillTitle);

    return `
      <button
        type="button"
        class="lw-vignette${isDisc ? ' is-discovered' : ''}${isSel ? ' is-selected' : ''}${item.captionAbove ? ' lw-caption-above' : ''}"
        data-vignette-id="${escapeHtml(v.id)}"
        data-category="${escapeHtml(v.category)}"
        style="left:${Math.round(item.px)}px;top:${Math.round(item.py)}px;--lw-float-delay:${delay}s;--lw-halo:${escapeHtml(cat.halo)}"
        aria-label="${escapeHtml(v.title)} — ${escapeHtml(cat.label)}"
        title="${escapeHtml(v.title)}"
      >
        <span class="lw-vignette-art">
          ${svg}
          <span class="lw-vignette-seal" aria-hidden="true">✓</span>
        </span>
        ${item.captionOffset === null ? '' : `<span class="lw-vignette-caption" style="--lw-caption-x:${item.captionOffset || 0}px"><span class="lw-vignette-caption-text">${escapeHtml(pillLabel)}</span></span>`}
      </button>
    `;
  }).join('');

  if (measureCtx) measureCtx.restore();
  if (phoneMap) return;

  for (const txtEl of vignetteLayer.querySelectorAll('.lw-vignette-caption-text')) {
    if (txtEl.scrollHeight > txtEl.clientHeight + 1) {
      const capEl = txtEl.closest('.lw-vignette-caption');
      const btnEl = txtEl.closest('.lw-vignette');
      if (capEl) capEl.style.maxWidth = `${compact ? 116 : 134}px`;
      if (btnEl) btnEl.style.width = `${compact ? 120 : 138}px`;
    }
  }
}

export function measureRenderedVignetteRects(vignetteLayer, surfaceRect) {
  if (!vignetteLayer || !surfaceRect) return null;
  const out = [];
  for (const el of vignetteLayer.querySelectorAll('.lw-vignette')) {
    const cap = el.querySelector('.lw-vignette-caption')?.getBoundingClientRect();
    const art = el.querySelector('.lw-vignette-art')?.getBoundingClientRect();
    if (cap && cap.width > 1 && cap.height > 1) {
      out.push({
        left: cap.left - surfaceRect.left - 2,
        right: cap.right - surfaceRect.left + 2,
        top: cap.top - surfaceRect.top - 4,
        bottom: cap.bottom - surfaceRect.top + 2
      });
    }
    if (art && art.width > 1 && art.height > 1) {
      out.push({
        left: art.left - surfaceRect.left - 2,
        right: art.right - surfaceRect.left + 2,
        top: art.top - surfaceRect.top - 5,
        bottom: art.bottom - surfaceRect.top + 2
      });
    }
  }
  return out;
}

export function computeRealSurfaceViolations({ projection, vignetteLayer, storySurface, placedVignettes }) {
  if (!projection || !vignetteLayer || !storySurface) return [];
  const surf = storySurface.getBoundingClientRect();
  const allLand = [...projection.polygons, ...projection.neighborPolys];
  const isLandlocked = Boolean(projection.isLandlocked);
  const out = [];

  for (const el of vignetteLayer.querySelectorAll('.lw-vignette')) {
    const vig = placedVignettes.find((p) => p.vignette.id === el.dataset.vignetteId)?.vignette;
    if (!vig) continue;
    const artEl = el.querySelector('.lw-vignette-art');
    if (!artEl) continue;
    const ar = artEl.getBoundingClientRect();
    if (ar.width < 1 || ar.height < 1) continue;
    const cx = (ar.left + ar.right) * 0.5 - surf.left;
    const cy = (ar.top + ar.bottom) * 0.5 - surf.top;
    const rx = ar.width * 0.5;
    const ry = ar.height * 0.5;

    if (!isLandlocked && STRICT_SEA_ART_KEYS.has(vig.art)) {
      let hit = isPointInAnyPoly(cx, cy, allLand);
      if (!hit) {
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2;
          if (isPointInAnyPoly(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, allLand)) { hit = true; break; }
        }
      }
      if (!hit) {
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          if (isPointInAnyPoly(cx + Math.cos(a) * rx * 0.55, cy + Math.sin(a) * ry * 0.55, allLand)) { hit = true; break; }
        }
      }
      if (hit) out.push({ id: vig.id, art: vig.art, kind: 'sea_on_land' });
    } else if (STRICT_LAND_ART_KEYS.has(vig.art)) {
      if (!isPointInAnyPoly(cx, cy, projection.polygons)) {
        out.push({ id: vig.id, art: vig.art, kind: 'land_in_sea' });
      }
    }
  }
  return out;
}

/**
 * Independent real-projection label auditor (never trusts cached driftKm!):
 * - Unprojects every drawn geo label's (x, y) to compute exact geodesic drift from (anchorLat, anchorLon).
 * - Samples the full 5x11 2D rotated bounding box of every sea label against allLand.
 * - Verifies zero collisions between drawn hero labels and anchor pins, capital pin, or live routes.
 */
export function auditDrawnGeoLabels({ projection, drawnGeoLabelRects, placedVignettes, resolvedRoutes, capitalPin }) {
  if (!projection || !Array.isArray(drawnGeoLabelRects)) return [];
  const allLand = [...projection.polygons, ...projection.neighborPolys];
  const pinRects = (placedVignettes || []).map((n) => ({
    left: n.trueX - 5, right: n.trueX + 5, top: n.trueY - 5, bottom: n.trueY + 5
  }));
  if (capitalPin) {
    pinRects.push({ left: capitalPin.x - 6, right: capitalPin.x + 6, top: capitalPin.y - 6, bottom: capitalPin.y + 6 });
  }
  const routeSegs = [];
  for (const r of (resolvedRoutes || [])) {
    if (!Array.isArray(r?.screenPts)) continue;
    for (let i = 0; i < r.screenPts.length - 1; i++) {
      routeSegs.push([r.screenPts[i][0], r.screenPts[i][1], r.screenPts[i + 1][0], r.screenPts[i + 1][1]]);
    }
  }

  return drawnGeoLabelRects.map((gl) => {
    const hasAnchor = Number.isFinite(gl.anchorLat) && Number.isFinite(gl.anchorLon);
    let realDriftKm = null;
    if (hasAnchor && projection.unprojectXY) {
      const unp = projection.unprojectXY(gl.x, gl.y);
      realDriftKm = Math.round(haversineKm(gl.anchorLat, gl.anchorLon, unp.lat, unp.lon));
    }
    let seaBoxOnLand = false;
    if (gl.kind === 'sea') {
      const rotRad = ((gl.rotate || 0) * Math.PI) / 180;
      const cosR = Math.cos(rotRad), sinR = Math.sin(rotRad);
      const halfW = (gl.tw || gl.text.length * 6.5) * 0.48;
      const lineCount = Array.isArray(gl.lines) ? gl.lines.length : 1;
      const halfH = (gl.fontSize || 11.5) * 1.12 * lineCount * 0.46;
      for (const rf of [-1, -0.5, 0, 0.5, 1]) {
        const ox = -sinR * (halfH * rf), oy = cosR * (halfH * rf);
        for (const cf of [-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]) {
          if (isPointInAnyPoly(gl.x + ox + halfW * cf * cosR, gl.y + oy + halfW * cf * sinR, allLand)) {
            seaBoxOnLand = true;
            break;
          }
        }
        if (seaBoxOnLand) break;
      }
    }
    const hitsPin = pinRects.some((pr) => rectsOverlap(gl.rect, pr));
    const hitsRoute = routeSegs.some(([a, b, c, d]) => segmentIntersectsRect(a, b, c, d, gl.rect));
    return {
      text: gl.text,
      kind: gl.kind,
      isOcean: Boolean(gl.isOcean || isOpenOceanLabel(gl.text)),
      hasAnchor,
      realDriftKm,
      maxDriftKm: gl.maxDriftKm ?? null,
      seaBoxOnLand,
      hitsPin,
      hitsRoute
    };
  });
}

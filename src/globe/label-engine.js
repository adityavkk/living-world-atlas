import { GLOBE_RADIUS, latLonToVec3 } from './globe-engine.js';

const MAJOR_OCEANS = [
  { id: 'pacific_w', name: 'PACIFIC OCEAN', lat: 12, lon: -148 },
  { id: 'pacific_s', name: 'SOUTH PACIFIC', lat: -28, lon: -124 },
  { id: 'atlantic', name: 'ATLANTIC OCEAN', lat: 20, lon: -39 },
  { id: 'indian', name: 'INDIAN OCEAN', lat: -19, lon: 78 },
  { id: 'arctic', name: 'ARCTIC OCEAN', lat: 80, lon: 15 },
  { id: 'southern', name: 'SOUTHERN OCEAN', lat: -62, lon: 22 }
];

const MAJOR_CONTINENTS = [
  { id: 'na', name: 'NORTH AMERICA', lat: 46, lon: -101 },
  { id: 'sa', name: 'SOUTH AMERICA', lat: -14, lon: -58 },
  { id: 'eu', name: 'EUROPE', lat: 52, lon: 17 },
  { id: 'af', name: 'AFRICA', lat: 7, lon: 21 },
  { id: 'as', name: 'ASIA', lat: 46, lon: 91 },
  { id: 'oc', name: 'OCEANIA', lat: -25, lon: 134 }
];

// Iconic islands & cultural hubs given gentle priority boost at mid-zoom
const ICONIC_BOOST = new Set([
  'JP', 'GB', 'IS', 'NZ', 'PH', 'ID', 'CU', 'GR', 'IT', 'ES', 'FR', 'DE',
  'EG', 'IN', 'CN', 'BR', 'US', 'CA', 'AU', 'RU', 'ZA', 'MX', 'PE', 'AR',
  'TR', 'KR', 'TH', 'VN', 'KE', 'MA', 'NO', 'SE', 'FI', 'CH', 'SG', 'MV',
  'MT', 'FJ', 'IE', 'PT', 'NL', 'NP', 'BT', 'LK', 'MG', 'ET', 'NG', 'CO',
  'CL', 'CL', 'JM', 'CR', 'JO', 'IR', 'SA', 'AE', 'UA', 'PL'
]);

const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif';
const FONT_SERIF = 'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif';

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Compute cosine of angle between surface normal and camera ray for graceful horizon fade.
 */
function computeHorizonDot(unitVec, camera) {
  if (!camera) return 1;
  const cx = camera.position.x - unitVec.x * GLOBE_RADIUS;
  const cy = camera.position.y - unitVec.y * GLOBE_RADIUS;
  const cz = camera.position.z - unitVec.z * GLOBE_RADIUS;
  const len = Math.hypot(cx, cy, cz) || 1;
  return (unitVec.x * cx + unitVec.y * cy + unitVec.z * cz) / len;
}

export class LabelEngine {
  /**
   * @param {HTMLCanvasElement} overlayCanvasEl
   * @param {import('./globe-engine.js').GlobeEngine} globeEngine
   * @param {Array<object>|Record<string, object>} countries
   */
  constructor(overlayCanvasEl, globeEngine, countries) {
    this.canvas = overlayCanvasEl;
    this.ctx = overlayCanvasEl ? overlayCanvasEl.getContext('2d') : null;
    this.globe = globeEngine;

    this._width = 1;
    this._height = 1;
    this._dpr = 1;
    this._visible = true;
    this._disposed = false;
    this._explicitSelectedIso2 = undefined;
    this._explicitHoveredIso2 = undefined;
    this._lastRenderedFrameId = -1;

    // Cache text measurements to keep frame times < 0.4ms
    this._measureCache = new Map();

    // Precompute unit sphere normals for oceans & continents
    this._oceans = MAJOR_OCEANS.map((o) => ({
      ...o,
      unit: latLonToVec3(o.lat, o.lon, 1)
    }));
    this._continents = MAJOR_CONTINENTS.map((c) => ({
      ...c,
      unit: latLonToVec3(c.lat, c.lon, 1)
    }));

    // Normalize & priority-sort countries once
    const rawList = Array.isArray(countries)
      ? countries
      : Object.values(countries || {});

    this._countryByIso = new Map();
    this._countries = [];

    for (const raw of rawList) {
      if (!raw) continue;
      const iso2 = String(raw.iso2 || raw.code || raw.cca2 || raw.id || '').toUpperCase();
      if (!iso2) continue;

      const lat = Number(raw.lat ?? raw.centroidLat ?? 0);
      const lon = Number(raw.lon ?? raw.lng ?? raw.centroidLon ?? 0);
      const capLat = Number.isFinite(Number(raw.capitalLat)) ? Number(raw.capitalLat) : lat;
      const capLon = Number.isFinite(Number(raw.capitalLon)) ? Number(raw.capitalLon) : lon;
      const area = Number(raw.area ?? raw.areaKm2 ?? 10000);
      const isMicrostate = Boolean(raw.isMicrostate || (area > 0 && area < 4500));

      // Importance score: large nations first, iconic nations & capitals boosted cleanly
      const iconicBonus = ICONIC_BOOST.has(iso2) ? 1.85 : 1.0;
      const importance = Math.pow(Math.max(100, area), 0.52) * iconicBonus;

      const rec = {
        iso2,
        name: raw.name || raw.commonName || iso2,
        capital: raw.capital || '',
        lat: Number.isFinite(lat) ? lat : 0,
        lon: Number.isFinite(lon) ? lon : 0,
        capitalLat: Number.isFinite(capLat) ? capLat : lat,
        capitalLon: Number.isFinite(capLon) ? capLon : lon,
        area: Number.isFinite(area) ? area : 10000,
        isMicrostate,
        importance,
        unit: latLonToVec3(lat, lon, 1),
        capUnit: latLonToVec3(capLat, capLon, 1)
      };

      this._countries.push(rec);
      this._countryByIso.set(iso2, rec);
    }

    this._countries.sort((a, b) => b.importance - a.importance);

    // Ensure overlay canvas never intercepts pointer events
    if (this.canvas && this.canvas.style) {
      this.canvas.style.pointerEvents = 'none';
    }

    // Bind automatic synchronization with GlobeEngine's animation loop
    this._boundFrameHook = (frameId) => {
      if (this._disposed) return;
      if (frameId === this._lastRenderedFrameId) return;
      this._lastRenderedFrameId = frameId;
      this.render();
    };
    this.globe?.addFrameListener?.(this._boundFrameHook);

    this._onWindowResize = () => this.resize();
    window.addEventListener('resize', this._onWindowResize);
    if (typeof ResizeObserver !== 'undefined' && this.canvas?.parentElement) {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.canvas.parentElement);
    }

    this.resize();
  }

  setSelected(iso2) {
    this._explicitSelectedIso2 = iso2 ? String(iso2).toUpperCase() : null;
  }

  setHovered(iso2) {
    this._explicitHoveredIso2 = iso2 ? String(iso2).toUpperCase() : null;
  }

  setVisible(visible) {
    this._visible = Boolean(visible);
    if (!this._visible && this.ctx) {
      this.ctx.clearRect(0, 0, this._width, this._height);
    }
  }

  resize() {
    if (!this.canvas || !this.ctx || this._disposed) return;
    const host = this.canvas.parentElement || this.canvas;
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth || 1280));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight || 800));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (w !== this._width || h !== this._height || dpr !== this._dpr) {
      this._width = w;
      this._height = h;
      this._dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = `${w}px`;
      this.canvas.style.height = `${h}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  update() {
    this.render();
  }

  // ---------------------------------------------------------------------------
  // Text Measurement & Cartographic Rendering Helpers
  // ---------------------------------------------------------------------------

  _measureTracked(font, text, tracking) {
    const key = `${font}|${tracking}|${text}`;
    let w = this._measureCache.get(key);
    if (w !== undefined) return w;

    this.ctx.font = font;
    if (tracking <= 0 || text.length <= 1) {
      w = this.ctx.measureText(text).width;
    } else {
      let total = 0;
      for (let i = 0; i < text.length; i++) {
        total += this.ctx.measureText(text[i]).width;
        if (i < text.length - 1) total += tracking;
      }
      w = total;
    }

    if (this._measureCache.size > 1600) {
      this._measureCache.clear();
    }
    this._measureCache.set(key, w);
    return w;
  }

  _drawTrackedText(text, cx, cy, font, tracking, fillStyle, strokeStyle, strokeWidth) {
    const ctx = this.ctx;
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;

    if (tracking <= 0 || text.length <= 1) {
      ctx.textAlign = 'center';
      if (strokeStyle && strokeWidth > 0) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = strokeWidth;
        ctx.strokeText(text, cx, cy);
      }
      ctx.fillStyle = fillStyle;
      ctx.fillText(text, cx, cy);
      return;
    }

    const totalW = this._measureTracked(font, text, tracking);
    let cursorX = cx - totalW * 0.5;
    ctx.textAlign = 'left';

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const cw = ctx.measureText(ch).width;
      if (strokeStyle && strokeWidth > 0) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = strokeWidth;
        ctx.strokeText(ch, cursorX, cy);
      }
      ctx.fillStyle = fillStyle;
      ctx.fillText(ch, cursorX, cy);
      cursorX += cw + tracking;
    }
  }

  _drawCapitalDiamond(x, y, size, fillStyle, strokeStyle) {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x + size * 0.85, y);
    ctx.lineTo(x, y + size);
    ctx.lineTo(x - size * 0.85, y);
    ctx.closePath();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // AABB Screen-Space Collision Detection (Zero Overlaps Guaranteed)
  // ---------------------------------------------------------------------------

  _tryReserveBox(boxes, x1, y1, x2, y2, pad = 4, margin = 12) {
    if (x1 < margin || y1 < margin || x2 > this._width - margin || y2 > this._height - margin) {
      return false;
    }
    const px1 = x1 - pad;
    const py1 = y1 - pad;
    const px2 = x2 + pad;
    const py2 = y2 + pad;

    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (px1 < b.x2 && px2 > b.x1 && py1 < b.y2 && py2 > b.y1) {
        return false;
      }
    }
    boxes.push({ x1, y1, x2, y2 });
    return true;
  }

  // ---------------------------------------------------------------------------
  // Per-Frame Cartographic Label Render
  // ---------------------------------------------------------------------------

  render() {
    if (this._disposed || !this.ctx || !this.globe) return;

    // Auto-sync canvas size if layout changed (e.g., viewport resize or orientation switch)
    const host = this.canvas.parentElement || this.canvas;
    const rect = host.getBoundingClientRect();
    if (
      Math.abs(rect.width - this._width) > 1 ||
      Math.abs(rect.height - this._height) > 1
    ) {
      this.resize();
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this._width, this._height);
    if (!this._visible) return;

    const camState = this.globe.getCameraState();
    const dist = camState.distance || 24;
    const camera = this.globe.camera;
    const fogActive = Boolean(this.globe.fogOfWar);
    const visitedSet = this.globe.visitedSet;

    const selectedIso =
      this._explicitSelectedIso2 !== undefined
        ? this._explicitSelectedIso2
        : this.globe.selectedIso2;
    const hoveredIso =
      this._explicitHoveredIso2 !== undefined
        ? this._explicitHoveredIso2
        : this.globe.hoveredIso2;

    const placedBoxes = [];

    // -------------------------------------------------------------------------
    // PRIORITY 1: Selected Country (always claims screen space first!)
    // -------------------------------------------------------------------------
    if (selectedIso) {
      const sel = this._countryByIso.get(selectedIso);
      if (sel) {
        this._renderCountryLabel(sel, {
          priority: 'selected',
          dist,
          camera,
          boxes: placedBoxes,
          showCapital: true,
          dimmed: false
        });
      }
    }

    // -------------------------------------------------------------------------
    // PRIORITY 2: Hovered Country
    // -------------------------------------------------------------------------
    if (hoveredIso && hoveredIso !== selectedIso) {
      const hov = this._countryByIso.get(hoveredIso);
      if (hov) {
        this._renderCountryLabel(hov, {
          priority: 'hovered',
          dist,
          camera,
          boxes: placedBoxes,
          showCapital: dist < 21,
          dimmed: false
        });
      }
    }

    // -------------------------------------------------------------------------
    // LAYER A: 5 Major Oceans (refined italic serif, tracked muted ice-blue)
    // -------------------------------------------------------------------------
    const oceanZoomAlpha = smoothstep(13.2, 17.5, dist);
    if (oceanZoomAlpha > 0.04) {
      const oceanFontSize = dist > 25 ? 12.5 : 11.5;
      const oceanFont = `italic 500 ${oceanFontSize}px ${FONT_SERIF}`;
      const oceanTracking = dist > 25 ? 3.8 : 2.8;

      for (const ocean of this._oceans) {
        const pt = this.globe.projectLatLon(ocean.lat, ocean.lon);
        if (!pt.visible) continue;
        const hDot = computeHorizonDot(ocean.unit, camera);
        const alpha = oceanZoomAlpha * smoothstep(0.12, 0.42, hDot) * 0.56;
        if (alpha < 0.05) continue;

        const w = this._measureTracked(oceanFont, ocean.name, oceanTracking);
        const h = oceanFontSize + 4;
        if (
          !this._tryReserveBox(
            placedBoxes,
            pt.x - w * 0.5,
            pt.y - h * 0.5,
            pt.x + w * 0.5,
            pt.y + h * 0.5,
            8,
            18
          )
        ) {
          continue;
        }

        this._drawTrackedText(
          ocean.name,
          pt.x,
          pt.y,
          oceanFont,
          oceanTracking,
          `rgba(165, 212, 255, ${alpha.toFixed(3)})`,
          `rgba(4, 10, 24, ${(alpha * 0.9).toFixed(3)})`,
          3.2
        );
      }
    }

    // -------------------------------------------------------------------------
    // LAYER B: 6 Continents (uppercase tracked warm parchment when zoomed out > 25)
    // -------------------------------------------------------------------------
    const contZoomAlpha = smoothstep(24.0, 26.5, dist);
    if (contZoomAlpha > 0.04) {
      const contFont = `600 11.5px ${FONT_SANS}`;
      const contTracking = 3.2;

      for (const cont of this._continents) {
        const pt = this.globe.projectLatLon(cont.lat, cont.lon);
        if (!pt.visible) continue;
        const hDot = computeHorizonDot(cont.unit, camera);
        const alpha = contZoomAlpha * smoothstep(0.15, 0.45, hDot) * 0.80;
        if (alpha < 0.05) continue;

        const w = this._measureTracked(contFont, cont.name, contTracking);
        const h = 15;
        if (
          !this._tryReserveBox(
            placedBoxes,
            pt.x - w * 0.5,
            pt.y - h * 0.5,
            pt.x + w * 0.5,
            pt.y + h * 0.5,
            10,
            18
          )
        ) {
          continue;
        }

        this._drawTrackedText(
          cont.name,
          pt.x,
          pt.y,
          contFont,
          contTracking,
          `rgba(247, 228, 180, ${alpha.toFixed(3)})`,
          `rgba(6, 12, 26, ${(alpha * 1.05).toFixed(3)})`,
          3.6
        );
      }
    }

    // -------------------------------------------------------------------------
    // LAYER C: Priority-Sorted Countries & Capitals (Zero-Overlap AABB LOD)
    // -------------------------------------------------------------------------
    // Adaptive LOD density by camera distance
    let minAreaForZoom = 0;
    let maxCountriesToDraw = 95;
    if (dist > 27.5) {
      minAreaForZoom = 520000;
      maxCountriesToDraw = 24;
    } else if (dist > 23.5) {
      minAreaForZoom = 140000;
      maxCountriesToDraw = 44;
    } else if (dist > 19.5) {
      minAreaForZoom = 28000;
      maxCountriesToDraw = 68;
    } else {
      minAreaForZoom = 0;
      maxCountriesToDraw = 120;
    }

    const showCapitals = dist < 19.0;
    let drawn = 0;

    for (let i = 0; i < this._countries.length && drawn < maxCountriesToDraw; i++) {
      const c = this._countries[i];
      if (c.iso2 === selectedIso || c.iso2 === hoveredIso) continue;

      // Keep distant global views clean & airy while letting iconic nations emerge early
      if (minAreaForZoom > 0 && c.area < minAreaForZoom) {
        if (!(dist <= 26.0 && ICONIC_BOOST.has(c.iso2) && c.area >= minAreaForZoom * 0.25)) {
          continue;
        }
      }

      const isDiscovered = !fogActive || visitedSet?.has(c.iso2);
      // In Fog-of-War, hide minor undiscovered labels at mid/far zoom so discovered realms shine
      if (fogActive && !isDiscovered && dist > 18.5 && c.area < 450000) {
        continue;
      }

      const placed = this._renderCountryLabel(c, {
        priority: 'normal',
        dist,
        camera,
        boxes: placedBoxes,
        showCapital: showCapitals && isDiscovered,
        dimmed: fogActive && !isDiscovered
      });
      if (placed) drawn += 1;
    }
  }

  _renderCountryLabel(c, { priority, dist, camera, boxes, showCapital, dimmed }) {
    const pt = this.globe.projectLatLon(c.lat, c.lon);
    if (!pt.visible) return false;

    const hDot = computeHorizonDot(c.unit, camera);
    const horizonAlpha =
      priority === 'selected'
        ? smoothstep(0.04, 0.20, hDot)
        : smoothstep(0.08, 0.30, hDot);
    if (horizonAlpha < 0.05) return false;

    const isLarge = c.area > 1500000;
    let fontSize;
    let font;
    let fillColor;
    let strokeColor;
    let strokeWidth;
    let pad;

    if (priority === 'selected') {
      fontSize = 13.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(254, 243, 199, ${horizonAlpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(horizonAlpha * 0.96).toFixed(3)})`;
      strokeWidth = 4.2;
      pad = 6;
    } else if (priority === 'hovered') {
      fontSize = 12.5;
      font = `600 ${fontSize}px ${FONT_SANS}`;
      fillColor = `rgba(224, 242, 254, ${horizonAlpha.toFixed(3)})`;
      strokeColor = `rgba(5, 11, 24, ${(horizonAlpha * 0.94).toFixed(3)})`;
      strokeWidth = 3.8;
      pad = 5;
    } else {
      fontSize = isLarge && dist > 20 ? 11.8 : 10.8;
      font = `500 ${fontSize}px ${FONT_SANS}`;
      const baseAlpha = dimmed ? 0.36 : isLarge ? 0.92 : 0.84;
      const a = baseAlpha * horizonAlpha;
      fillColor = `rgba(241, 245, 249, ${a.toFixed(3)})`;
      strokeColor = `rgba(5, 10, 22, ${(a * 0.95).toFixed(3)})`;
      strokeWidth = 3.2;
      pad = dist > 23 ? 8 : 5;
    }

    const labelText = c.name;
    const textW = this._measureTracked(font, labelText, 0);
    const textH = fontSize + 3;
    const x1 = pt.x - textW * 0.5;
    const y1 = pt.y - textH * 0.5;
    const x2 = pt.x + textW * 0.5;
    const y2 = pt.y + textH * 0.5;

    if (!this._tryReserveBox(boxes, x1, y1, x2, y2, pad, 10)) {
      return false;
    }

    // Draw country label with crisp dark cartographic halo
    this._drawTrackedText(labelText, pt.x, pt.y, font, 0, fillColor, strokeColor, strokeWidth);

    // Subtle brass-gold cartographic underline accent for the active selected country
    if (priority === 'selected') {
      const ctx = this.ctx;
      const lineHalf = Math.min(textW * 0.42, 42);
      ctx.save();
      ctx.strokeStyle = `rgba(251, 191, 36, ${(horizonAlpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pt.x - lineHalf, y2 + 1.5);
      ctx.lineTo(pt.x + lineHalf, y2 + 1.5);
      ctx.stroke();
      ctx.restore();
    }

    // Optional Capital Diamond Star & Label (when zoomed in < 19 or selected)
    if (showCapital && c.capital) {
      this._renderCapitalLabel(c, pt, y2, { priority, camera, boxes, horizonAlpha });
    }

    return true;
  }

  _renderCapitalLabel(c, countryScreenPt, countryBottomY, { priority, camera, boxes, horizonAlpha }) {
    const capPt = this.globe.projectLatLon(c.capitalLat, c.capitalLon);
    if (!capPt.visible) return;

    const capDot = computeHorizonDot(c.capUnit, camera);
    const alpha =
      (priority === 'selected' ? 0.94 : 0.78) *
      Math.min(horizonAlpha, smoothstep(0.06, 0.28, capDot));
    if (alpha < 0.08) return;

    const capFontSize = priority === 'selected' ? 10.5 : 9.8;
    const capFont = `500 ${capFontSize}px ${FONT_SANS}`;
    const capText = c.capital;
    const capW = this._measureTracked(capFont, capText, 0);

    // If capital sits right on top of country centroid (e.g., microstates or compact nations),
    // tuck the diamond + capital cleanly beneath the country name so they never collide!
    const closeToCentroid =
      Math.hypot(capPt.x - countryScreenPt.x, capPt.y - countryScreenPt.y) < 18;

    const diamondSize = priority === 'selected' ? 3.8 : 3.0;
    const fillStyle =
      priority === 'selected'
        ? `rgba(253, 224, 71, ${alpha.toFixed(3)})`
        : `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
    const diamondFill =
      priority === 'selected'
        ? `rgba(251, 191, 36, ${alpha.toFixed(3)})`
        : `rgba(253, 224, 71, ${(alpha * 0.88).toFixed(3)})`;
    const strokeStyle = `rgba(5, 11, 24, ${(alpha * 0.96).toFixed(3)})`;

    if (closeToCentroid) {
      const totalW = diamondSize * 2 + 5 + capW;
      const cy = countryBottomY + (priority === 'selected' ? 10.5 : 8.5);
      const startX = countryScreenPt.x - totalW * 0.5;
      const bx1 = startX;
      const by1 = cy - capFontSize * 0.55;
      const bx2 = startX + totalW;
      const by2 = cy + capFontSize * 0.55;

      if (!this._tryReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) return;

      this._drawCapitalDiamond(startX + diamondSize, cy, diamondSize, diamondFill, strokeStyle);
      this._drawTrackedText(
        capText,
        startX + diamondSize * 2 + 5 + capW * 0.5,
        cy,
        capFont,
        0,
        fillStyle,
        strokeStyle,
        3.0
      );
    } else {
      // Draw tiny diamond at true geographic capital position + label beside it
      const labelX = capPt.x + diamondSize + 5 + capW * 0.5;
      const cy = capPt.y;
      const bx1 = capPt.x - diamondSize - 1;
      const by1 = cy - capFontSize * 0.55;
      const bx2 = capPt.x + diamondSize + 5 + capW;
      const by2 = cy + capFontSize * 0.55;

      if (!this._tryReserveBox(boxes, bx1, by1, bx2, by2, 3, 10)) return;

      this._drawCapitalDiamond(capPt.x, cy, diamondSize, diamondFill, strokeStyle);
      this._drawTrackedText(capText, labelX, cy, capFont, 0, fillStyle, strokeStyle, 3.0);
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    this.globe?.removeFrameListener?.(this._boundFrameHook);
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
      this._onWindowResize = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this._width, this._height);
    }
    this._measureCache.clear();
  }
}

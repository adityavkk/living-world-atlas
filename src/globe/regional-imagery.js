import { arrivalMaps, arrivalURL } from './arrival-maps.js';
import { Texture, SRGBColorSpace, Matrix3, Vector3, Vector4 } from 'three';

// Blue Marble, August 2004. Tiles are row-major, starting at the NW corner
// of the world. Match the source's north-down numbering at both poles.
const columns = 16, rows = 8;
export function regionalTiles(lat, lon) {
  const west = Math.floor((lon + 180) * columns / 360 - .5);
  const north = Math.max(0, Math.min(rows - 2, Math.floor((90 - lat) * rows / 180 - .5)));
  const first = north * columns + (west + columns) % columns;
  const second = north * columns + (west + 1 + columns) % columns;
  return [first, second, first + columns, second + columns];
}

// Large, decoded WebP maps can still require a synchronous CPU copy
// during texSubImage2D. Stage these opaque maps on a canvas so browsers
// with accelerated 2D can hand WebGL the backing surface directly.
function stageMap(bitmap) {
  if (bitmap.width * bitmap.height <= 2048 ** 2 ||
      typeof OffscreenCanvas === 'undefined' ||
      !OffscreenCanvas.prototype.transferToImageBitmap) return bitmap;
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return bitmap;
    ctx.drawImage(bitmap, 0, 0);
    if (ctx.isContextLost?.()) return bitmap;
    const staged = canvas.transferToImageBitmap();
    bitmap.close();
    return staged;
  } catch {
    // The decoded image is still usable if the surface cannot be allocated.
    return bitmap;
  }
}

// The camera can traverse several regions while a single tile downloads.
// Cancel obsolete images and give the tile under the crosshair priority.
function requestTile(url, ready, fail, priority) {
  const controller = new AbortController();
  const { signal } = controller;
  // Decode the compressed response asynchronously. Starting from an
  // HTMLImageElement can force a synchronous WebP decode on the render
  // thread, even when its decoding hint is set to async.
  async function load() {
    const response = await fetch(url, { signal, priority });
    if (!response.ok) throw new Error(response.statusText);
    const source = await response.blob();
    if (signal.aborted) return;
    const decoded = await createImageBitmap(source, {
      imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none'
    });
    if (signal.aborted) return decoded.close();
    const bitmap = stageMap(decoded);
    const texture = new Texture(bitmap);
    texture.flipY = false;
    texture.addEventListener('dispose', () => bitmap.close());
    texture.needsUpdate = true;
    ready(texture);
  }
  load().catch(() => { if (!signal.aborted) fail(); });
  return () => controller.abort();
}

// Reuse the globe's existing UVs and material. Four slots bound GPU memory
// and leave the global image underneath during pan, download or cache miss.
export class RegionalImagery {
  constructor(base, container, chart = false) {
    this.chart = chart;
    this.base = base;
    this.loader = { load: requestTile };
    if (container) {
      this.status = document.createElement('span');
      this.status.className = 'regional-loading';
      this.status.setAttribute('role', 'status');
      this.status.hidden = true;
      this.status.textContent = 'Loading terrain…';
      container.appendChild(this.status);
    }
    this.slots = Array.from({length: 4}, () => ({
      id: -1, texture: base, pending: null, location: new Vector3(-1, -1, 0)
    }));
    this.uniforms = {
      uRegional: { value: this.slots.map(slot => slot.texture) },
      uTile: { value: this.slots.map(slot => slot.location) }
    };
  }

  focus(lat, lon, immediate = false) {
    const ids = regionalTiles(lat, lon);
    const key = ids[0];
    if (this.active === key && (!this.retry || performance.now() < this.retry)) return;
    if (!immediate && this.request !== key) {
      this.request = key;
      this.since = performance.now();
      return;
    }
    if (!immediate && performance.now() - this.since < 130) return;
    this.active = key;
    this.request = null;
    this.retry = 0;
    const x = Math.floor((lon + 180) / 22.5) % columns;
    const y = Math.max(0, Math.min(rows - 1, Math.floor((90 - lat) / 22.5)));
    const center = y * columns + x;
    ids.sort((a,b) => Number(b === center) - Number(a === center));
    for (const id of ids) {
      if (this.slots.some(s => s.id === id)) continue;
      const i = this.slots.findIndex(s => !ids.includes(s.id));
      const slot = this.slots[i];
      this.clear(i);
      slot.id = id;
      const prefix = this.chart ? 'chart/chart-' : 'relief/august-';
      const url = 'assets/textures/' + prefix + String(id).padStart(3, '0') + '.webp';
      const owner = slot.owner = {};
      slot.started = performance.now();
      slot.cancel = this.loader.load(url, texture => {
        if (slot.owner !== owner) return texture.dispose();
        if (!this.chart) texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 4;
        slot.pending = texture;
      }, () => {
        // An uncached tile while offline must never blank the globe.
        if (slot.owner === owner) {
          slot.id = -1;
          this.retry = performance.now() + 15000;
        }
      }, id === center ? 'high' : 'low');
    }
  }

  update(dt, visible = true, allowUpload = true) {
    if (this.status) {
      const loading = visible && this.slots.some(s => s.id >= 0 &&
        s.texture === this.base && !s.pending && performance.now() - s.started > 700);
      if (this.status.hidden === loading) this.status.hidden = !loading;
    }
    // Avoid uploading an entire new neighbourhood in a single frame.
    let uploaded = false;
    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      if (slot.pending && allowUpload && !uploaded) {
        slot.texture = this.uniforms.uRegional.value[i] = slot.pending;
        slot.pending = null;
        slot.location.set(slot.id % columns, rows - 1 - Math.floor(slot.id / columns), 0);
        uploaded = true;
      }
      if (slot.texture !== this.base) slot.location.z = Math.min(1, slot.location.z + dt * 4);
    }
    return uploaded;
  }

  clear(i) {
    const slot = this.slots[i];
    slot.owner = null;
    if (typeof slot.cancel === 'function') slot.cancel();
    slot.cancel = null;
    slot.pending?.dispose();
    slot.pending = null;
    if (slot.texture !== this.base) slot.texture.dispose();
    slot.texture = this.uniforms.uRegional.value[i] = this.base;
    slot.location.set(-1, -1, 0);
    slot.id = -1;
  }

  dispose() {
    this.status?.remove();
    this.slots.forEach((_, i) => this.clear(i));
  }
}

// Both layers address the same geographic cells. Stream them independently
// so the chart can already be legible while the relief is downloading.
export class RegionalMap {
  constructor(base, container) {
    this.relief = new RegionalImagery(base, container);
    this.chart = new RegionalImagery(base, null, true);
    this.base = base;
    this.uniforms = {
      uArrival: { value: base },
      uArrivalTile: { value: new Vector3() },
      uArrivalWidth: { value: 0 },
      uArrivalSpan: { value: 5 },
      uArrivalBasin: { value: 0 },
      uHarbour: { value: new Vector4(0,0,0,0) },
      uHarbourPlane: { value: new Matrix3() },
      ...this.relief.uniforms,
      uChart: this.chart.uniforms.uRegional,
      uChartCell: this.chart.uniforms.uTile
    };
  }

  // Retain at most one local chart. A journal on the globe can prefetch
  // it, but only the credited flight to that landmark may display it.
  focus(...args) {
    const [lat, lon] = args;
    const x = 1024*(.5+lon/360);
    const y = 1024*(.5-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI));
    const region = arrivalMaps[this.destination] || Object.values(arrivalMaps).find(
      ({x:left,y:top,span=5}) => Math.abs(left+span/2-x)<2 && Math.abs(top+span/2-y)<2);
    if (region && region !== this.active && !(this.retry?.get(region)>performance.now())) {
      this.releaseInset();
      this.active = region;
      const ticket = this.ticket = {};
      const span = region.span ?? 5;
      this.uniforms.uArrivalWidth.value = region.pixels ?? 0;
      this.uniforms.uArrivalSpan.value = span;
      this.uniforms.uArrivalBasin.value = Number(region === arrivalMaps.taj_mahal);
      this.uniforms.uArrivalTile.value.set(region.x,1024-region.y-span,0);
      this.cancelInset = this.chart.loader.load(arrivalURL(region), texture => {
        if (this.ticket !== ticket) return texture.dispose();
        texture.colorSpace = SRGBColorSpace;
        this.uniforms.uArrival.value = texture;
      }, () => {
        if (this.ticket !== ticket) return;
        this.active = null;
        this.retry ??= new Map();
        this.retry.set(region,performance.now()+15000);
      }, 'low');
    }
    this.chart.focus(...args);
    this.relief.focus(...args);
  }

  update(dt, visible) {
    const tile = this.uniforms.uArrivalTile.value;
    const ready = this.uniforms.uArrival.value !== this.base && this.active === arrivalMaps[this.destination];
    tile.z = ready ? Math.min(1,tile.z+dt*6) : 0;
    const uploaded = this.chart.update(dt, false);
    this.relief.update(dt, visible, !uploaded);
  }

  releaseInset() {
    this.ticket = null;
    this.cancelInset?.();
    this.cancelInset = this.active = null;
    const inset = this.uniforms.uArrival;
    if (inset.value !== this.base) inset.value.dispose();
    inset.value = this.base;
    this.uniforms.uArrivalTile.value.z = 0;
  }

  dispose() {
    this.releaseInset();
    this.chart.dispose();
    this.relief.dispose();
  }
}

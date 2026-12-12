import { Texture, SRGBColorSpace, Vector3 } from 'three';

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

// The camera can traverse several regions while a single tile downloads.
// Cancel obsolete images and give the tile under the crosshair priority.
function requestTile(url, ready, fail, priority) {
  const image = new Image();
  image.fetchPriority = priority;
  image.decoding = 'async';
  image.onload = () => {
    const texture = new Texture(image);
    texture.needsUpdate = true;
    ready(texture);
  };
  image.onerror = fail;
  image.src = url;
  return () => {
    image.onload = image.onerror = null;
    if (!image.complete) image.removeAttribute('src');
  };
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
    this.uniforms = {
      uParis: { value: base },
      uParisFade: { value: 0 },
      ...this.relief.uniforms,
      uChart: this.chart.uniforms.uRegional,
      uChartCell: this.chart.uniforms.uTile
    };
  }

  // Keep this inset local to the illustrated Paris flight, which carries
  // the map credits. Preload while the visitor is reading its journal.
  focus(...args) {
    const [lat, lon] = args;
    if (!this.inset && Math.abs(lat-48.86)<3 && Math.abs(lon-2.3)<4 && !(this.retryInset > performance.now())) {
      this.inset = this.chart.loader.load('assets/textures/paris-arrival.webp', texture => {
        texture.colorSpace = SRGBColorSpace;
        this.uniforms.uParis.value = texture;
        this.loaded = true;
      }, () => { this.inset = null; this.retryInset = performance.now()+15000; }, 'low');
    }
    this.chart.focus(...args);
    this.relief.focus(...args);
  }

  update(dt, visible) {
    const fade = this.uniforms.uParisFade;
    fade.value = this.inParis && this.loaded ? Math.min(1,fade.value+dt*6) : 0;
    const uploaded = this.chart.update(dt, false);
    this.relief.update(dt, visible, !uploaded);
  }

  dispose() {
    this.inset?.();
    if (this.loaded) this.uniforms.uParis.value.dispose();
    this.chart.dispose();
    this.relief.dispose();
  }
}

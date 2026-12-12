import { TextureLoader, SRGBColorSpace, Vector3 } from 'three';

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

// Reuse the globe's existing UVs and material. Four slots bound GPU memory
// and leave the global image underneath during pan, download or cache miss.
export class RegionalImagery {
  constructor(base) {
    this.base = base;
    this.loader = new TextureLoader();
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
    if (this.active === key) return;
    if (!immediate && this.request !== key) {
      this.request = key;
      this.since = performance.now();
      return;
    }
    if (!immediate && performance.now() - this.since < 130) return;
    this.active = key;
    this.request = null;
    for (const id of ids) {
      if (this.slots.some(s => s.id === id)) continue;
      const i = this.slots.findIndex(s => !ids.includes(s.id));
      const slot = this.slots[i];
      this.clear(i);
      slot.id = id;
      const url = 'assets/textures/relief/august-' + String(id).padStart(3, '0') + '.webp';
      const owner = slot.owner = {};
      this.loader.load(url, texture => {
        if (slot.owner !== owner) return texture.dispose();
        texture.colorSpace = SRGBColorSpace;
        slot.pending = texture;
      }, undefined, () => {
        // An uncached tile while offline must never blank the globe.
        if (slot.owner === owner) slot.id = -1;
      });
    }
  }

  update(dt) {
    // Avoid uploading an entire new neighbourhood in a single frame.
    let uploaded = false;
    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      if (slot.pending && !uploaded) {
        slot.texture = this.uniforms.uRegional.value[i] = slot.pending;
        slot.pending = null;
        slot.location.set(slot.id % columns, rows - 1 - Math.floor(slot.id / columns), 0);
        uploaded = true;
      }
      if (slot.texture !== this.base) slot.location.z = Math.min(1, slot.location.z + dt * 4);
    }
  }

  clear(i) {
    const slot = this.slots[i];
    slot.owner = null;
    slot.pending?.dispose();
    slot.pending = null;
    if (slot.texture !== this.base) slot.texture.dispose();
    slot.texture = this.uniforms.uRegional.value[i] = this.base;
    slot.location.set(-1, -1, 0);
    slot.id = -1;
  }

  dispose() {
    this.slots.forEach((_, i) => this.clear(i));
  }
}

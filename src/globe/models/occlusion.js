import { BufferAttribute } from 'three';

// A small top-down height field approximates sky visibility at each vertex.
// Bake once on the merged triangles, before the model is scaled or rotated.
// The grid is local to this call, so neither viewer retains an AO render target.
const SIZE = 80;
const SCALE = 200; // one cell per 0.005 world units, with margin around r=0.16
const CENTER = SIZE / 2;

function rasterize(heights, p) {
  for (let i = 0; i < p.length; i += 9) {
    const x = p[i] * SCALE + CENTER, z = p[i + 2] * SCALE + CENTER;
    const ax = (p[i + 3] - p[i]) * SCALE, az = (p[i + 5] - p[i + 2]) * SCALE;
    const bx = (p[i + 6] - p[i]) * SCALE, bz = (p[i + 8] - p[i + 2]) * SCALE;
    const det = ax * bz - az * bx;
    if (det >= -0.001) continue; // skip downward-facing and edge-on triangles
    const x0 = Math.max(0, Math.ceil(x + Math.min(0, ax, bx)));
    const x1 = Math.min(SIZE - 1, Math.floor(x + Math.max(0, ax, bx)));
    const z0 = Math.max(0, Math.ceil(z + Math.min(0, az, bz)));
    const z1 = Math.min(SIZE - 1, Math.floor(z + Math.max(0, az, bz)));
    for (let v = z0; v <= z1; v++) {
      for (let u = x0; u <= x1; u++) {
        const a = ((u - x) * bz - (v - z) * bx) / det;
        const b = ((v - z) * ax - (u - x) * az) / det;
        if (a < 0 || b < 0 || a + b > 1) continue;
        const h = (1 - a - b) * p[i + 1] + a * p[i + 4] + b * p[i + 7];
        const index = v * SIZE + u;
        if (h > heights[index]) heights[index] = h;
      }
    }
  }
}

const OFFSETS = [2, -2, SIZE * 2, -SIZE * 2,
  3 * SIZE + 3, 3 * SIZE - 3, -3 * SIZE + 3, -3 * SIZE - 3];

export function bakeSkyVisibility(geometries) {
  const heights = new Float32Array(SIZE * SIZE);
  for (const geo of geometries) rasterize(heights, geo.attributes.position.array);
  for (const geo of geometries) {
    const { position, normal, color } = geo.attributes;
    const p = position.array, n = normal.array;
    const rgb = color ? color.array : new Uint8Array(p.length).fill(255);
    for (let i = 0; i < p.length; i += 3) {
      // Bias the samples out along the face normal to avoid shadowing a wall
      // with its own roof. Limit attenuation to keep deep ravines legible.
      const x = Math.round(CENTER + p[i] * SCALE + 2.6 * n[i]);
      const z = Math.round(CENTER + p[i + 2] * SCALE + 2.6 * n[i + 2]);
      if (x < 3 || z < 3 || x >= SIZE - 3 || z >= SIZE - 3) continue;
      const base = z * SIZE + x;
      const bias = p[i + 1] + 0.004;
      let shade = 0;
      for (let j = 0; j < OFFSETS.length; j++) {
        const rise = heights[base + OFFSETS[j]] - bias;
        if (rise > 0) shade += Math.min(1, rise * (j < 4 ? 60 : 32));
      }
      const light = 1 - shade * 0.052;
      rgb[i] *= light;
      rgb[i + 1] *= light;
      rgb[i + 2] *= light;
    }
    if (!color) geo.setAttribute('color', new BufferAttribute(rgb, 3, true));
  }
}

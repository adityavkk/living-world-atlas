import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RedFormat } from 'three';
import { plan, size } from '../data/agra-plan.js';

// High nibble is surface intensity, low nibble is run length minus one.
// The map is north-up, matching the negative Z axis of the Taj district.
export function agraPlan() {
  const data = new Uint8Array(size*size);
  const runs = atob(plan);
  let offset = 0;
  for (let i=0; i<runs.length; i++) {
    const run = runs.charCodeAt(i);
    const next = offset + (run & 15) + 1;
    data.fill((run >> 4)*17, offset, next);
    offset = next;
  }
  if (offset!==data.length) throw new Error('Invalid Agra street plan');
  const texture = new DataTexture(data,size,size,RedFormat);
  texture.generateMipmaps = true;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}

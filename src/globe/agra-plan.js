import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RGFormat } from 'three';
import { plan, region, size } from '../data/agra-plan.js';

// High nibble is surface intensity, low nibble is run length minus one.
// The map is north-up, matching the negative Z axis of the Taj district.
export function agraPlan() {
  const data = new Uint8Array(size*size*2);
  for (const [channel,encoded] of [plan,region].entries()) {
    const runs = atob(encoded);
    let offset = channel;
    for (let i=0; i<runs.length; i++) {
      const run = runs.charCodeAt(i);
      for (let j=0;j<=(run&15);j++,offset+=2) data[offset]=(run>>4)*17;
    }
    if (offset!==data.length+channel) throw new Error('Invalid Agra street plan');
  }
  const texture = new DataTexture(data,size,size,RGFormat);
  texture.generateMipmaps = true;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}

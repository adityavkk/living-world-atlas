import { DataTexture, LinearFilter, RedFormat, RepeatWrapping } from 'three';

// Rasterize the very same unwrapped rings used by the atlas outlines.
// One channel keeps the working set small. Rows run south to north, in
// Three's sphere UV order. Fill each polygon independently so overlaps
// between countries never punch holes through the land.
export function coastMask(regions, width) {
  if (!regions?.size) return null;
  const height = width / 2;
  const pixels = new Uint8Array(width * height);
  const rows = Array.from({ length: height }, () => []);
  for (const area of regions.values()) for (const { rings } of area.polygons) {
    let start = height, end = 0;
    for (const { unwrapped } of rings) {
      let [x0, y0] = unwrapped.at(-1);
      for (const [x1,y1] of unwrapped) {
        const lower = Math.max(0, Math.ceil((90 + Math.min(y0,y1))*width/360 - 0.5));
        const upper = Math.min(height, Math.ceil((90 + Math.max(y0,y1))*width/360 - 0.5));
        start = Math.min(start,lower);
        end = Math.max(end,upper);
        for (let j=lower;j<upper;j++) {
          const lat = (j+0.5)*360/width - 90;
          const lon = x0 + (lat-y0)/(y1-y0)*(x1-x0);
          rows[j].push(Math.round((180+lon)*width/360));
        }
        x0=x1;
        y0=y1;
      }
    }
    for(let j=start;j<end;j++) {
      const row = rows[j].sort((a,b) => a-b);
      for(let i=1;i<row.length;i+=2) {
        const a = (row[i-1]%width+width)%width;
        const b = a + Math.min(width,row[i]-row[i-1]);
        const base = j*width;
        pixels.fill(255, base+a, base+Math.min(b,width));
        if (b>width) pixels.fill(255,base,base+b-width);
      }
      row.length = 0;
    }
  }
  const texture = new DataTexture(pixels, width, height, RedFormat);
  texture.wrapS = RepeatWrapping;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

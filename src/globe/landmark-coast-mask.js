import { DataTexture, LinearFilter, RedFormat, RepeatWrapping } from 'three';

// Integrate the widths of the actual atlas polygons over each texel.
// Sub-pixel coverage survives magnification along oblique shorelines.
// Unwrap across ±180°, preserving holes within each polygon. Union spans
// before averaging so that a national border never becomes a sea channel.
export function coastMask(regions, width) {
  if (!regions?.size) return null;
  const height = width / 2;
  const pixels = new Uint8Array(width * height);
  const samples = 4;
  const rows = Array.from({ length: height*samples }, () => []);
  const coverage = new Float32Array(width);
  let id = 0;
  for (const area of regions.values()) for (const { rings } of area.polygons) {
    id++;
    for (const { unwrapped } of rings) {
      if (!unwrapped?.length) continue;
      let [x0, y0] = unwrapped.at(-1);
      for (const [x1,y1] of unwrapped) {
        const lower = Math.max(0, Math.ceil((90+Math.min(y0,y1))*width*samples/360 - 0.5));
        const upper = Math.min(rows.length, Math.ceil((90+Math.max(y0,y1))*width*samples/360 - 0.5));
        for (let j=lower;j<upper;j++) {
          const lat = (j+0.5)*360/(samples*width) - 90;
          const lon = x0 + (lat-y0)/(y1-y0)*(x1-x0);
          rows[j].push({ id, x:(180+lon)*width/360 });
        }
        x0=x1;
        y0=y1;
      }
    }
  }
  function fill(a,b) {
    for (let k=Math.floor(a);k<b;k++) coverage[k] += Math.min(b,k+1)-Math.max(k,a);
  }
  for(let j=0;j<rows.length;j++) {
    const row = rows[j].sort((a,b) => a.id-b.id || a.x-b.x);
    const spans = [];
    for(let i=1;i<row.length;i+=2) {
      if (row[i-1].id !== row[i].id) { i--; continue; }
      const a = (row[i-1].x%width+width)%width;
      const b = a + Math.min(width,row[i].x-row[i-1].x);
      spans.push([a,Math.min(b,width)]);
      if (b>width) spans.push([0,b-width]);
    }
    spans.sort((a,b)=>a[0]-b[0]);
    let left=0, right=0;
    for (const [x1,x2] of spans) {
      if (x1>right) { fill(left,right); left=x1; }
      right=Math.max(right,x2);
    }
    fill(left,right);
    if (j%samples === samples-1) {
      const offset = Math.floor(j/samples)*width;
      for (let x=0;x<width;x++) pixels[offset+x]=Math.round(coverage[x]*255/samples);
      coverage.fill(0);
    }
  }
  const texture = new DataTexture(pixels, width, height, RedFormat);
  texture.wrapS = RepeatWrapping;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

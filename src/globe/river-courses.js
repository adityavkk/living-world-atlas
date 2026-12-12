import { MathUtils } from 'three';

const { smoothstep } = MathUtils;

// Compressed bends from the arrival maps. The Dom Luís span and its two
// landings occupy the straight reach, with the wider estuary downstream.
export function douro(z) {
  if (z < 0) return -.173 * smoothstep(-z, .122, .61) + .089 * smoothstep(-z, .62, 1.24);
  return .078 * smoothstep(z, .125, .425) - .194 * smoothstep(z, .415, .858)
    + .30 * smoothstep(z, .87, 1.43);
}

export function douroHalfWidth(z) {
  return .081 + .019 * smoothstep(Math.abs(z), .29, .68) + .015 * smoothstep(z, .68, 1.2);
}

// The Taj stands on the outer bank of the southward bend. Keep the
// upstream reach behind Agra Fort and turn north past the guest house.
// Share the same compressed bends between the ground mesh and the
// moving cloud opening. Each row is [start, end, change in Z].
const reaches = [
  [-1.5,-1.09,.30],[-1.09,-.77,-.39],[-.76,-.47,.36],[-.295,.035,.167],
  [.06,.63,-.32],[.64,1.17,.19],[1.24,1.67,-.25]
];
const upstream=-.309-.167-.36+.39-.30;
export function yamuna(x) {
  let z=upstream;
  for (const [start,end,dz] of reaches) {
    if (x<=start) break;
    z+=dz*smoothstep(x,start,end);
  }
  return z;
}

export const yamunaGLSL=`float yamuna(float x) {
  return ${upstream.toFixed(4)}
    ${reaches.map(([a,b,d])=>`+ (${d}) * smoothstep(${a}, ${b}, x)`).join('\n    ')};
}`;

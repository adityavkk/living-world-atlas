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
  [-2.95,-2.48,.31],[-2.50,-2.21,-.15],[-2.26,-1.92,.404],[-1.96,-1.5,-.204],
  [-1.54,-1.07,.30],[-1.13,-.83,-.39],[-.86,-.43,.36],[-.295,-.135,-.06],[-.135,.035,.227],
  [.06,.46,-.32],[.46,.96,.235],[.94,1.18,-.054],[1.15,1.50,.242],
  [1.49,1.91,-.216],[1.82,2.23,.35],[2.14,2.47,-.13],[2.44,2.9,.32]
];
// Hold the Taj reach at z = −.309, regardless of the upstream bends.
const upstream=-.309-reaches.reduce((z,[,end,dz])=>end<=.035 ? z+dz : z,0);
export function yamunaWidth(x) {
  return .074+.012*Math.sin(x*13)+.008*Math.cos(x*22)+.005*Math.sin(x*34);
}
export function yamuna(x) {
  let z=upstream;
  for (const [start,end,dz] of reaches) {
    if (x<=start) break;
    z+=dz*smoothstep(x,start,end);
  }
  return z+.011*Math.sin(x*18)+.005*Math.sin(x*43);
}

export const yamunaGLSL=`float yamuna(float x) {
  return ${upstream.toFixed(4)}+.011*sin(x*18.)+.005*sin(x*43.)
    ${reaches.map(([a,b,d])=>`+ (${d}) * smoothstep(${a}, ${b}, x)`).join('\n    ')};
}`;

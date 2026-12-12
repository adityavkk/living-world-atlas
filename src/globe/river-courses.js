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
export function yamuna(x) {
  return -.311 - .167 * smoothstep(-x, -.06, .32)
    - .28 * smoothstep(-x, .58, .99) + .13 * smoothstep(-x, 1.03, 1.4)
    - .30 * smoothstep(x, .14, .83) + .18 * smoothstep(x, .83, 1.24)
    - .25 * smoothstep(x, 1.24, 1.67);
}

import { MathUtils } from 'three';

const { abs, sin, cos, hypot, max } = Math;
const { lerp, smoothstep } = MathUtils;

// Follow the strike of the basalt layers beyond the ends of the model.
// The edge retreats into gullies between projecting tablelands. A second
// broken ridge stands across the valley behind the first.
function simienRidges(x, z, waves, level) {
  const along = x - 0.18*z;
  const back = -z - 0.14*x;
  const corrugation = 0.54*sin(43*along) + 0.31*sin(79*along+1.7) + 0.15*cos(133*along);
  const gully = 0.5 + 0.5*sin(31*along + 0.76*sin(67*along));
  const cliff = 0.028 + 0.046*corrugation - 0.038*sin(14*along);
  const flanks = smoothstep(abs(along), 0.073, 0.145);
  const edge = lerp(0.076, cliff, flanks);
  const rim = smoothstep(back-edge, -0.033, 0.018);
  const shelf = (0.128 + 0.009*waves + 0.016*corrugation - 0.023*gully)
    * (1-smoothstep(back + 0.034*waves, 0.17, 0.32));
  const spur = smoothstep(back-edge, -0.115, 0.017);
  const floor = level + 0.015 + 0.008*sin(32*x+14*z) + 0.006*waves;
  const talus = floor + 0.039*spur*(1.15-gully);
  const far = smoothstep(back + 0.042*sin(19*x), 0.22, 0.41)
    * (0.15 + 0.045*waves + 0.034*cos(23*x - 6*z) + 0.014*sin(68*x));
  return max(level, lerp(talus, shelf, rim), far);
}

// Keep the floor beneath the water plane. Long flanking moraines rise
// behind the forested shores and converge above the head of the lake.
function saryRidges(x, z, waves, level) {
  const side = abs(x - 0.011*sin(31*z));
  const head = -z + 0.013*sin(23*x);
  const fold = 0.52*sin(39*z+14*x) + 0.28*cos(71*z-26*x) + 0.2*sin(87*x+27*z);
  const bank = smoothstep(side, 0.055, 0.131+0.014*fold);
  const ridge = (0.044 + 0.074*smoothstep(-z, -0.11, 0.13) + 0.02*waves)
    * (1+0.27*fold) * (1-0.6*smoothstep(side, 0.16, 0.28));
  const moraine = (0.055 + 0.036*fold + 0.018*waves) * smoothstep(head, 0.118, 0.196);
  const divide = smoothstep(head + 0.022*fold, 0.16, 0.34)
    * (0.176 + 0.032*sin(30*x) + 0.024*cos(53*x+16*z) + 0.034*waves);
  const outlet = smoothstep(z,0.118,0.18) * (0.018+0.008*fold);
  // The sculpted valley already carries the entire near mountainside.
  // Start the distant watershed beyond its crests, overlapping only the
  // low backs of the spurs so the upper rock bands remain continuous.
  const join = smoothstep(hypot(x,z),0.105,0.159);
  return level + max(bank*ridge, moraine, divide, outlet)*join;
}

export function highlandTerrain(simien, x, z, waves, y, level) {
  const r = hypot(x,z);
  if (r > 0.68) return y;
  const ridges = simien ? simienRidges(x,z,waves,level) : saryRidges(x,z,waves,level);
  return lerp(ridges,y,smoothstep(r,0.35,0.68));
}

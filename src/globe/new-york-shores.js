// Simplified cross-sections of the same OpenFreeMap z13 water polygons
// used by the arrival texture. Rows run from south to north. Each interval
// is 285 metres, with Liberty's pedestal at the origin.
import { MathUtils } from 'three';

export const kmPerUnit = 4.15;
export const grid = 5.7 / kmPerUnit;
export const islandScale = .64;

function bank(start, samples) {
  return z => {
    const t = MathUtils.clamp((start-z)*20,0,samples.length-1);
    const i = Math.min(Math.floor(t),samples.length-2);
    return MathUtils.lerp(samples[i],samples[i+1],t-i);
  };
}

// East bank of New Jersey, the Battery's two shores and the western
// Brooklyn waterfront. Interpolate the piers and the terrain together.
export const jersey = bank(.8,[
  -.64,-.72,-.65,-.65,-.67,-.68,-.69,-.8,-.52,-.62,-.73,-.54,-.44,-.46,-.45,-.5,
  -.38,-.42,-.32,-.09,-.06,-.02,.04,.15,.05,.10,.17,.18,.18,.15,.16,.21,
  .20,.20,.27,.26,.27,.29,.32,.31,.31,.32,.26,.32,.36,.36,.40,.42,.45
]);
export const brooklyn = bank(.8,[
  .29,.29,.34,.41,.43,.54,.66,.62,.51,.46,.43,.39,.38,.49,.51,.59,
  .61,.59,.64,.68,.66,.69,.8,1.12,1.11,1.12,1.13,1.15,1.17,1.21,1.28,1.23,
  1.23,1.22,1.23,1.27,1.23,1.24,1.27,1.35,1.33,1.36,1.39,1.43,1.46,1.49
]);
export const hudson = bank(-.225,[
  .443,.393,.38,.38,.40,.40,.405,.45,.48,.49,.49,.49,.5,.5,.51,.49,.52,.53,.54,.53,.54,.56,.59,.62,.65,.69,.71,.73
]);
export const eastRiver = bank(-.225,[
  .443,.55,.62,.73,.97,1.03,1.04,1.06,1.06,1.07,1.08,1.07,1.05,1.05,1.06,1.07,1.08,1.10,1.14,1.17,1.20,1.24,1.27,1.31,1.35,1.38,1.41,1.45
]);

export function shoreDistance(x,z) {
  const battery = Math.min(-.225-z,eastRiver(z)-x,x-hudson(z));
  const u = (x-.384)*.78+(z+.018)*.63;
  const v = (z+.018)*.78-(x-.384)*.63;
  const governors = .083-Math.hypot(u,v*.51)-.12*v+.009*Math.cos(42*v+14*u);
  const ellis = .036-Math.max(Math.abs(x-.073+.31*(z+.20)),Math.abs(z+.20)*.86);
  return Math.max(battery,jersey(z)-x,x-brooklyn(z),governors,ellis);
}

// Place each financial district block between the two mapped banks.
// Scale the horizontal footprint separately from the landmark heights.
export function financialLot(x,z) {
  const north = -.245+(z+.452)*.78;
  const left = hudson(north), span = eastRiver(north)-left;
  return {x:(left+span*(x+.405)/.86)*grid,z:north*grid,sx:grid*span/.86,sz:.78*grid};
}

export function financialDistrict(put) {
  return (kind,color,x,y,z,w,h,d,...angles) => {
    const lot=financialLot(x,z);
    return put(kind,color,lot.x,y,lot.z,w*lot.sx,h,d*lot.sz,...angles);
  };
}

import { addArchedWall, addBox, addCyl } from './primitives.js';

export const sides = [-1, 1];

// Recess the glazing behind the arch so its jambs cast a visible shadow.
export function portal(ctx, x, y, z, w, h, stone, pointed = false, glass = 'archShadow') {
  addBox(ctx, w * 0.72, h * 0.88, 0.005, glass, x, y, z);
  addArchedWall(ctx, w, h, 0.010, w * 0.64, h * 0.84, stone, x, y, z + 0.007,
    0, 1, 1, 1, { pointed });
  if (ctx.hi) addBox(ctx, w + 0.004, 0.004, 0.015, 'travertineLt', x, y + h, z + 0.006);
}

// A four-sided frustum with dimensions measured across the flats.
export function taper(ctx, bottom, top, height, mat, x, y, z) {
  return addCyl(ctx, top / Math.SQRT2, bottom / Math.SQRT2, height, 4, mat, x, y, z, 0, Math.PI / 4);
}

export function stairs(ctx, width, y, z, rise, run, count) {
  for (let i = 0; i < count; i++) {
    addBox(ctx, width, rise * (i + 1), run + 0.001, i % 2 ? 'travertine' : 'marbleWarm',
      0, y, z - run * i);
  }
}

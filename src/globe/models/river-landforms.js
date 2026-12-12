import { addCyl, addPoly, addTree } from './primitives.js';
import { addRelief, addSurf, terrainStrips } from './nature-relief.js';

// Survey each rim along the river. Each row runs from the thalweg over the
// cliff to the outer slope, so even a meandering channel has continuous banks.
function gorge(ctx, form, dry, warm, cap, rock, seam) {
  const n = ctx.hi ? 48 : 22;
  const surface = terrainStrips(ctx, `gorge_${form}_${n}_${cap}_${rock}`);
  const amplitude = [0.024, 0.019, 0.061, 0.008, 0.025, 0.034][form];
  const relief = [0.146, 0.119, 0.083, 0.099, 0.227, 0.164][form];
  for (const side of [-1, 1]) {
    let previous;
    for (let i = 0; i <= n; i++) {
      const t = i * 2 / n - 1, z = 0.139 * t;
      const taper = Math.sqrt(1 - t * t);
      const limit = Math.sqrt(0.145 ** 2 - z * z);
      const center = amplitude * taper * Math.sin((form === 2 ? 8 : 4.8) * t + form);
      const width = (form === 3 ? 0.007 : 0.016) + 0.013 * t * t;
      const rib = Math.cos(t * 14 + side * 3 + form) + 0.53 * Math.sin(31 * t + side);
      const h = relief * taper * (0.78 + 0.22 * Math.sin(5 * t + side * 2) + 0.1 * rib);
      const bank = center + side * width;
      const x = u => bank + (side * limit - bank) * u;
      const point = (u, v) => [x(u), 0.011 + h * v, z];
      const face = form === 3 ? 0.13 : 0.33 + 0.09 * rib;
      const row = [
        [center, 0.015, z], [center + side * width * 0.68, 0.015, z], [bank, 0.015, z],
        point(face * 0.52, 0.13), point(face, 0.32), point(face * 0.94, 0.37),
        point(face + 0.037, 0.69), point(face + 0.01, 0.74), point(face + 0.055, 0.96),
        point(0.63, 1), point(0.81, 0.76), point(1, 0)
      ];
      surface.join(previous, row, ['oceanDeep', 'turquoise', dry ? 'sandLight' : 'graniteLt',
        rock, seam, rock, seam, rock, cap, cap, rock], side > 0);
      previous = row;
      if (i % 4 === 1 && Math.abs(t) < 0.77 && !dry && cap !== 'basalt') {
        addTree(ctx, warm ? 'tropical' : 'pine', ...row[9], 0.38 + 0.08 * rib);
      }
      if (ctx.hi && i % 3 === 0) addPoly(ctx, 'icosa', 0.006, rock, ...row[2], 1.3, 0.75, 1);
    }
  }
  surface.finish();
  if (form === 5) {
    // Isolated volcanic plugs rise above one rim.
    addRelief(ctx, 'arid', -0.082, -0.018, 0.043, 0.22, 0.3, rock, seam);
    addRelief(ctx, 'arid', -0.092, 0.024, 0.034, 0.149, 0.16, rock, seam);
  }
}

// Each step is [brink z, pool elevation, spillways (centre, half-width)].
// A horseshoe, twin falls, shallow rapids, travertine pools, a hanging
// stream and a split fan all have different longitudinal sections.
const courses = [
  [[-0.018, 0.138, [[0, 0.094]]]],
  [[-0.014, 0.192, [[-0.047, 0.021], [0.036, 0.013]]]],
  [[-0.059, 0.059, [[-0.065, 0.026], [0.008, 0.027], [0.073, 0.022]]],
    [-0.011, 0.036, [[-0.044, 0.032], [0.055, 0.032]]]],
  [[-0.067, 0.162, [[-0.032, 0.024]]], [-0.026, 0.084, [[-0.048, 0.019], [0.009, 0.026]]],
    [0.021, 0.052, [[0.031, 0.05]]], [0.067, 0.031, [[-0.026, 0.049], [0.046, 0.016]]]],
  [[-0.009, 0.246, [[-0.013, 0.014]]]],
  [[-0.028, 0.131, [[-0.064, 0.021], [-0.009, 0.016], [0.038, 0.024]]],
    [0.026, 0.059, [[-0.025, 0.036], [0.044, 0.028]]]]
];

export function waterfallCanyon(ctx, { variant, biome, form = 0 } = {}) {
  const dry = biome === 'desert';
  const warm = ['island', 'tropical', 'savanna'].includes(biome);
  const bare = dry || biome === 'arctic' || biome === 'polar';
  const cap = dry ? 'sandLight' : warm ? 'emerald' : bare ? 'basalt' : 'olive';
  const rock = dry || (warm && variant === 'gorge' && form === 5) ? 'roseStone' : form === 3 ? 'travertine' : 'basalt';
  const seam = rock === 'roseStone' ? 'sandstone' : form === 3 ? 'limestone' : 'granite';
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 28 : 16, 'turquoise');
  if (variant === 'gorge') return gorge(ctx, form, dry, warm, cap, rock, seam);

  const course = courses[form], n = ctx.hi ? 48 : 26;
  const surface = terrainStrips(ctx, `falls_${form}_${n}_${cap}_${rock}`);
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = 2 * i / n - 1, x = t * 0.121;
    const edge = Math.sqrt(0.149 ** 2 - x * x);
    const taper = Math.min(1, (1 - Math.abs(t)) * 6);
    const rib = Math.sin(14 * t + form) + Math.cos(23 * t) * 0.56;
    const curve = form === 0 ? t * t * 0.065 : 0.006 * rib;
    const row = [[x, 0.009, -edge]], colors = [];
    function station(y, z, color) {
      row.push([x, 0.01 + taper * (y - 0.01), z]);
      colors.push(color);
    }
    for (const [k, [z, lip, streams]] of course.entries()) {
      const spilling = streams.some(([center, width]) => Math.abs(x - 0.121 / n - center) < width);
      const bottom = course[k + 1]?.[1] ?? 0.014;
      const y = form === 1 ? lip + Math.tanh(t * 9) * 0.038 : lip;
      const bank = Math.abs(t) > (form === 4 ? 0.23 : 0.72);
      const crest = y + (bank ? (0.012 + 0.007 * rib) : 0);
      const brink = z + curve;
      const water = i % 4 === 1 ? 'waterFoam' : 'iceBlue';
      if (!k) station(crest, (-edge + brink) / 2, rock);
      station(crest, brink, bank && !spilling ? cap : 'turquoise');
      if (!bare && bank && !spilling && i % 3 === 1 && taper === 1 && k < 2) {
        addTree(ctx, warm ? 'tropical' : 'pine', x, crest - 0.004, brink, 0.48 + 0.12 * rib);
      }
      station(crest - (crest - bottom) * 0.11, brink + 0.007, spilling ? 'waterFoam' : seam);
      station(crest - (crest - bottom) * 0.43, brink + 0.011, spilling ? water : rock);
      station(crest - (crest - bottom) * 0.5, brink + 0.012, spilling ? water : seam);
      const foot = brink + (form === 4 ? 0.036 : 0.018);
      station(bottom, foot, spilling ? water : rock);
      if (spilling && taper === 1) {
        addPoly(ctx, 'icosa', 0.008, 'waterFoam', x - 0.121 / n, bottom, foot, 1, 0.74 + 0.17 * rib, 1.42);
      }
    }
    surface.join(previous, row, colors);
    previous = row;
  }
  surface.finish();

  if (form === 2) {
    for (const [x, z, r] of [[-0.079, 0.041, 0.029], [-0.026, 0.078, 0.019],
      [0.015, 0.031, 0.027], [0.073, 0.07, 0.022], [0.102, 0.004, 0.014]]) {
      addPoly(ctx, 'dodeca', r, rock, x, 0.013, z, 1, 0.58, 1.54);
      addPoly(ctx, 'icosa', r, cap, x, 0.013 + r * 0.38, z, 0.92, 0.39, 1.34);
      if (!bare) addTree(ctx, 'tropical', x, 0.012 + r * 0.66, z, r * 28);
      addSurf(ctx, x, z + r * 0.52, r, 0.39, 1.82);
    }
  } else {
    addSurf(ctx, 0, course.at(-1)[0] + 0.012, form === 4 ? 0.041 : 0.057, 0.55, 2.08);
  }
}

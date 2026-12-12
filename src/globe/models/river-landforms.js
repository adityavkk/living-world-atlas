import { addCyl, addPoly, addTree } from './primitives.js';
import { addBluff, addRelief, addSurf, terrainStrips } from './nature-relief.js';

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
      const rib = Math.cos(t * 14 + side * 1.1 + form) + 0.53 * Math.sin(31 * t + side);
      const h = relief * taper * (0.78 + 0.22 * Math.sin(5 * t + side * 2) + 0.1 * rib);
      const bank = center + side * width;
      const x = u => bank + (side * limit - bank) * u;
      const point = (u, v) => [x(u), 0.011 + h * v, z];
      const face = form === 3 ? 0.13 : form === 1 ? 0.48 + 0.06 * rib : 0.29 + 0.09 * rib;
      const ledge = form === 1 ? 0.095 : 0.037;
      const row = [
        [center, 0.015, z], [center + side * width * 0.68, 0.015, z], [bank, 0.015, z],
        point(face * 0.52, 0.13), point(face, 0.32), point(face * 0.94, 0.37),
        point(face + ledge, 0.69), point(face + ledge * 0.82, 0.74), point(face + ledge * 1.35, 0.96),
        point(0.71, 1), point(0.81, 0.76), point(1, 0)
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

// Longitudinal surveys in thousandths of a model unit. Each terrace specifies
// its brink, elevation, horizontal run to the foot, and active channel spans.
// A pool connects successive drops so the channels can split and recombine.
const courses = [
  [[-32, 137, 42, [[-94, -54], [-48, 12], [19, 90]]]],
  [[-34, 188, 41, [[-69, -29], [22, 51]]]],
  [[-64, 61, 29, [[-92, -40], [-22, 29], [49, 90]]],
    [-12, 39, 35, [[-83, -12], [18, 82]]]],
  [[-70, 145, 27, [[-48, -8]]], [-19, 86, 26, [[-56, 13]]],
    [30, 49, 25, [[-16, 37], [48, 76]]]],
  [[-47, 253, 48, [[-24, 1]]]],
  [[-52, 141, 54, [[-69, -34], [-13, 14], [38, 80]]],
    [14, 65, 44, [[-64, 6], [19, 71]]]],
  // Kpatawee. The rock spine between the two arms narrows downstream.
  [[-67, 146, 39, [[-62, -27], [24, 53]]],
    [-15, 101, 34, [[-77, -22], [15, 64]]],
    [32, 54, 37, [[-60, -10], [6, 79]]]],
  // Kuang Si. A high forest chute feeds progressively wider limestone dams.
  [[-75, 192, 27, [[-40, -7]]], [-39, 111, 16, [[-47, 8], [16, 35]]],
    [-3, 73, 13, [[-26, 45]]], [35, 49, 10, [[-60, -24], [-17, 50]]],
    [68, 32, 11, [[-50, 25], [37, 63]]]],
  [[-54, 241, 42, [[-17, 9]]]],
  [[-65, 111, 45, [[-87, -49], [-40, 51]]], [4, 74, 35, [[-41, 76]]]],
  [[-75, 92, 13, [[-78, -3], [7, 64]]], [-28, 66, 17, [[-46, 77]]],
    [19, 49, 10, [[-71, 6], [19, 55]]], [58, 33, 14, [[-39, 72]]]],
  [[-30, 205, 46, [[-49, 23]]]]
];

// A broken lava shelf with jets emerging from holes in the rock.
function blowholes(ctx) {
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.031, z = -0.036 + 0.015 * Math.cos(i * 4);
    const h = 0.04 + 0.012 * Math.sin(i * 2);
    addBluff(ctx, x, z, 0.04, h, i * 0.7, 'basalt', 'granite', 'basalt');
    addSurf(ctx, x, z + 0.032, 0.022, 0.31, 2.5);
    if (i % 2) continue;
    const height = i === 0 ? 0.139 : i === 2 ? 0.069 : 0.037;
    addCyl(ctx, 0.012, 0.006, height, 7, 'iceBlue', x, h, z);
    for (let j = 0; j < (ctx.hi ? 19 : 8); j++) {
      const a = j * 2.4, r = 0.006 + j * 0.0014;
      addPoly(ctx, 'icosa', 0.009, 'waterFoam', x + r * Math.cos(a),
        h + height * (1.06 - j * 0.022 + 0.13 * Math.sin(j)), z + r * Math.sin(a),
        1 - j * 0.043, 2 - j * 0.08, 1 - j * 0.043);
    }
  }
}

export function waterfallCanyon(ctx, { variant, biome, form = 0 } = {}) {
  const dry = biome === 'desert';
  const warm = ['island', 'tropical', 'savanna'].includes(biome);
  const bare = dry || biome === 'arctic' || biome === 'polar';
  const cap = dry ? 'sandLight' : warm ? 'emerald' : bare ? 'basalt' : 'olive';
  const canyon = variant === 'gorge';
  const lime = form === 3 || form === 7 || form === 10;
  const rock = dry || (warm && canyon && form === 5) ? 'roseStone' : lime ? 'travertine' : 'basalt';
  const seam = rock === 'roseStone' ? 'sandstone' : lime ? 'limestone' : 'granite';
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 28 : 16, 'turquoise');
  if (canyon) return gorge(ctx, form, dry, warm, cap, rock, seam);
  if (form === 12) return blowholes(ctx);

  const course = courses[form], n = ctx.hi ? 54 : 28;
  const surface = terrainStrips(ctx, `falls_${form}_${n}_${cap}_${rock}`);
  const plunge = form === 4 || form === 8 || form === 11 || form === 1;
  const twin = form === 1 || form === 6;
  const forest = !bare && form !== 8;
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = 2 * i / n - 1, x = t * 123;
    const edge = Math.sqrt(149 ** 2 - x * x);
    const taper = Math.min(1, (1 - Math.abs(t)) * 4.2);
    const rib = Math.sin(13 * t + form) + Math.cos(25 * t) * 0.53;
    // Recess the brink into an amphitheatre, or send rapids diagonally
    // down the shelf. Compress the outermost terraces to fit the shore.
    const bend = form === 0 ? 83 * t * t : form === 8 ? 103 * Math.sin(1.9 * t) ** 2
      : form === 9 ? 38 * t : form === 4 ? 61 * t * t : 0;
    const scale = Math.min(1, (edge - 7) / (Math.max(80, course.at(-1)[0] + course.at(-1)[2]) + Math.abs(bend)));
    const row = [[x / 1000, 0.011, -edge / 1000]], colors = [];
    const station = (y, z, color) => {
      row.push([x / 1000, y / 1000, z / 1000]);
      colors.push(color);
    };
    const heights = course.map(([, lip, , streams]) => {
      const distance = Math.min(...streams.map(([a, b]) => Math.max(a - x, x - b)));
      const bank = Math.min(1, Math.max(0, distance / (twin ? 17 : 31)));
      const shoulder = (plunge ? 36 : 19) + 9 * rib;
      const slope = form === 1 ? 37 * Math.tanh(t * 7) : form === 6 ? 0.13 * x : 0;
      return 14 + taper * (lip + slope + shoulder * bank - 14);
    });
    for (const [k, [z, , run, streams]] of course.entries()) {
      const center = x - 123 / n;
      const spilling = streams.some(([a, b]) => center >= a && center < b);
      const pool = streams.some(([a, b]) => center >= a - 10 && center < b + 10);
      const y = heights[k], bottom = heights[k + 1] ?? 14;
      const brink = scale * (z + bend + 4 * rib + (lime ? 9 * Math.cos(t * 6 + k) : 0));
      const length = run * scale;
      const water = (i + 2 * k) % 5 < 2 ? 'waterFoam' : 'iceBlue';
      if (!k) station(y, (brink - edge) / 2, rock);
      station(y, brink, pool ? 'turquoise' : cap);
      const drop = (fraction, offset, material) =>
        station(y + (bottom - y) * fraction, brink + length * offset, material);
      drop(0.065, 0.16, spilling ? 'waterFoam' : seam);
      drop(0.35, plunge ? 0.29 : 0.43, spilling ? water : rock);
      drop(0.41, plunge ? 0.32 : 0.55, spilling ? water : seam);
      drop(0.87, plunge ? 0.62 : 0.85, spilling ? water : rock);
      drop(1, 1, spilling ? 'waterFoam' : seam);
      if (taper < 0.85) continue;
      if (spilling && (i % 2 || !ctx.hi)) {
        addPoly(ctx, 'icosa', 0.008, 'waterFoam', center / 1000, bottom / 1000,
          (brink + length) / 1000, 1.1, (plunge ? 1.25 : 0.55) + 0.19 * rib, 1.24);
      }
      if (!spilling && (i + k) % (ctx.hi ? 3 : 2) === 1) {
        const size = 0.91 + rib * 0.27;
        const foot = (brink + length * 0.94) / 1000;
        addPoly(ctx, 'dodeca', 0.012, rock, center / 1000, bottom / 1000 + 0.003,
          foot, size, size * 0.83, size * 1.26, rib);
        if (forest && i % 2) addPoly(ctx, 'icosa', 0.01, cap, center / 1000,
          bottom / 1000 + 0.003 + size * 0.007, foot, size, size * 0.51, size, rib);
      }
      if (pool || (i + k) % (ctx.hi ? 4 : 3)) continue;
      const r = 0.011 + 0.003 * rib;
      addPoly(ctx, 'dodeca', 0.012, i % 3 ? rock : seam, x / 1000, y / 1000,
        brink / 1000, r * 96, r * 63, r * 87, rib);
      if (forest && (k < 2 || Math.abs(x) > 60)) {
        addTree(ctx, warm ? 'tropical' : 'pine', x / 1000, y / 1000 + r * 0.39,
          brink / 1000, 0.69 + 0.15 * rib);
      }
    }
    surface.join(previous, row, colors);
    previous = row;
  }
  surface.finish();

  // Outlying spurs mask the exposed sides of the beds. The basalt gorge
  // wraps around the plunge pool, leaving only a narrow outlet at the front.
  if (form === 8) {
    // Spray billows up the lower part of the shaft at Semonkong.
    for (let i = 0; i < (ctx.hi ? 17 : 7); i++) {
      const angle = i * 2.4;
      const size = 1.25 - i * 0.064;
      addPoly(ctx, 'icosa', 0.014, i % 4 ? 'waterFoam' : 'iceBlue',
        0.022 * Math.cos(angle), 0.023 + 0.0022 * i, -0.01 + 0.015 * Math.sin(angle),
        size, size * 1.3, size, angle);
    }
    for (const side of [-1, 1]) {
      addBluff(ctx, side * 0.082, 0.023, 0.054, 0.185 + side * 0.038, side, rock, seam, cap);
      addBluff(ctx, side * 0.069, 0.084, 0.039, 0.104 - side * 0.027, side * 2, rock, seam, cap);
    }
  } else if (form !== 2) {
    for (const side of [-1, 1]) {
      const x = side * 0.091, z = 0.047 + side * 0.011;
      const h = (plunge ? 0.103 : lime ? 0.064 : 0.051) + side * 0.017;
      addRelief(ctx, warm ? 'tropical' : 'rolling', x, z, 0.042, h, side, rock, cap);
      if (forest) addTree(ctx, warm ? 'tropical' : 'pine', x, h, z, 0.87);
    }
  }
  if (form === 2) {
    for (const [x, z, r] of [[-0.079, 0.041, 0.029], [-0.026, 0.078, 0.019],
      [0.015, 0.031, 0.027], [0.073, 0.07, 0.022], [0.102, 0.004, 0.014]]) {
      addPoly(ctx, 'dodeca', r, rock, x, 0.013, z, 1, 0.58, 1.54);
      addPoly(ctx, 'icosa', r, cap, x, 0.013 + r * 0.38, z, 0.92, 0.39, 1.34);
      if (!bare) addTree(ctx, 'tropical', x, 0.012 + r * 0.66, z, r * 28);
      addSurf(ctx, x, z + r * 0.52, r, 0.39, 1.82);
    }
  } else {
    const [z, , run, streams] = course.at(-1);
    for (const [a, b] of streams) {
      addSurf(ctx, (a + b) / 2000, (z + run) / 1000, (b - a + 33) / 2000, 0.55, 2.08);
    }
  }
}

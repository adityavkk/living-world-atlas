import { billabong, profiles, riverDetails, valleyLandmark } from './river-profiles.js';
import { addCyl, addPoly, addTree } from './primitives.js';
import { addBluff, addRelief, addSurf, terrainStrips } from './nature-relief.js';

// Survey each rim along the river. Each row runs from the thalweg over the
// cliff to the outer slope, so even a meandering channel has continuous banks.
function gorge(ctx, form, dry, warm, cap, rock, seam, iso) {
  // Broader inhabited river valleys, narrow slots, and eroded plateaux
  // have distinct cross sections even where they share their geology.
  const [width0, relief0, phase = form] = {
    AT: [0.031, 0.071, 1.2], DE: [0.028, 0.106, 2.5], RS: form === 2 ? [] : [0.032, 0.155, 3],
    TW: [0.009, 0.192, 4], MR: [0.009, 0.16, 0.5], LB: [0.014, 0.17, 2],
    UY: [0.015, 0.092, 1.7], ZA: [0.023, 0.13, 2.6], CG: [0.011, 0.136, 1.8],
    NA: [0.021, 0.133, 3], TM: [0.01, 0.121, 3.7], TZ: [0.014, 0.08, 1.6],
    MX: [0.01, 0.19, 4.1], ME: [0.017, 0.196, 2.8], AO: [0.008, 0.21, 3.8]
  }[iso] || [];
  if (iso === 'TW') { rock = 'graniteLt'; seam = 'marble'; }
  if (iso === 'TM' || iso === 'CG') { rock = 'roseStone'; seam = iso === 'CG' ? 'terracotta' : 'limestone'; }
  const n = ctx.hi ? 48 : 22;
  const surface = terrainStrips(ctx, `gorge_${iso}_${form}_${n}_${cap}_${rock}`);
  const amplitude = [0.024, 0.019, 0.061, 0.008, 0.025, 0.034][form];
  const relief = relief0 || [0.146, 0.119, 0.083, 0.099, 0.227, 0.164][form];
  for (const side of [-1, 1]) {
    let previous;
    for (let i = 0; i <= n; i++) {
      const t = i * 2 / n - 1, z = 0.139 * t;
      const taper = Math.sqrt(1 - t * t);
      const limit = Math.sqrt(0.145 ** 2 - z * z);
      const center = amplitude * taper * Math.sin((form === 2 ? 8 : 4.8) * t + phase);
      const width = Math.min(limit - Math.abs(center) - 0.002, (width0 || (form === 3 ? 0.007 : 0.016)) + 0.013 * t * t);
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
      if ((iso === 'AT' || iso === 'DE') && side === -1 && Math.abs(t) < 0.29) {
        if (i === n / 2) valleyLandmark(ctx, iso, row[9]);
      } else if (iso === 'MR' && i % 5 === 2 && Math.abs(t) < 0.63) {
        addTree(ctx, 'palm', ...row[3], 0.68);
      } else if (i % 4 === 1 && Math.abs(t) < 0.77 && !dry && cap !== 'basalt') {
        addTree(ctx, warm ? 'tropical' : 'pine', ...row[9], 0.38 + 0.08 * rib);
      }
      if (ctx.hi && i % 3 === 0) addPoly(ctx, 'icosa', 0.006, rock, ...row[2], 1.3, 0.75, 1);
    }
  }
  surface.finish();
  if (iso === 'ZA') {
    for (let j = -1; j <= 1; j++) addBluff(ctx, -0.073, j * 0.048, 0.035, 0.169 + j * 0.015, j, 'roseStone', 'sandstone', 'olive');
  } else if (form === 5 && !['TM', 'TZ', 'MX', 'AO'].includes(iso)) {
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
  null, // Kpatawee has two independent profiles.
  // Kuang Si. A high forest chute feeds progressively wider limestone dams.
  [[-75, 192, 27, [[-40, -7]]], [-39, 111, 16, [[-47, 8], [16, 35]]],
    [-3, 73, 13, [[-26, 45]]], [35, 49, 10, [[-60, -24], [-17, 50]]],
    [68, 32, 11, [[-50, 25], [37, 63]]]],
  null, // Maletsunyane follows a radial rim.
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

export function waterfallCanyon(ctx, { landmark, country, variant, biome, form = 0 } = {}) {
  const dry = biome === 'desert';
  const warm = ['island', 'tropical', 'savanna'].includes(biome);
  const bare = dry || biome === 'arctic' || biome === 'polar';
  const cap = dry ? 'sandLight' : warm ? 'emerald' : bare ? 'basalt' : 'olive';
  const canyon = variant === 'gorge';
  const name = landmark?.name || '';
  const lime = /Kravica|Bassin Bleu|Semuc|Dunn|Plitvice/.test(name) ||
    (!/Karfiguéla|Bouma|Karera|Dark View|Mount Agou/.test(name) && [3, 7, 10].includes(form));
  const rock = /Karfiguéla|Kaieteur/.test(name) ? 'sandstone'
    : dry || (warm && canyon && form === 5) ? 'roseStone' : lime ? 'travertine' : 'basalt';
  const seam = rock === 'roseStone' ? 'sandstone' : lime ? 'limestone' : 'granite';
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 28 : 16, 'turquoise');
  if (canyon) return gorge(ctx, form, dry, warm, cap, rock, seam, country?.iso2);
  if (form === 6) return kpatawee(ctx);
  if (form === 8) return maletsunyane(ctx);
  if (form === 12) return blowholes(ctx);

  if (name.includes('Kakadu')) return billabong(ctx);
  const id = Object.keys(profiles).find(key => name.includes(key));
  const course = profiles[id] || courses[form], n = ctx.hi ? 54 : 28;
  const surface = terrainStrips(ctx, `falls_${id || form}_${n}_${cap}_${rock}`);
  const plunge = form === 4 || form === 11 || form === 1;
  const twin = form === 1;
  const forest = !bare && !['Gullfoss', 'Malolotja', 'Mutarazi'].includes(id);
  const treeStyle = id === 'Kravica' ? 'broadleaf' : warm ? 'tropical' : 'pine';
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = 2 * i / n - 1, x = t * 123;
    const edge = Math.sqrt(149 ** 2 - x * x);
    const taper = Math.min(1, (1 - Math.abs(t)) * 4.2);
    const rib = Math.sin(13 * t + form) + Math.cos(25 * t) * 0.53;
    // Recess the brink into an amphitheatre, or send rapids diagonally
    // down the shelf. Compress the outermost terraces to fit the shore.
    const bend = form === 0 ? 83 * t * t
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
      const slope = form === 1 ? 37 * Math.tanh(t * 7) : 0;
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
        addTree(ctx, treeStyle, x / 1000, y / 1000 + r * 0.39,
          brink / 1000, 0.69 + 0.15 * rib);
      }
    }
    surface.join(previous, row, colors);
    previous = row;
  }
  surface.finish();

  const skirt = !['Kalandula', 'Kravica', 'Boyoma', 'Gullfoss', 'Kongou', 'Semuc', 'Dunn',
    'Boali', 'Chamarel', 'Plitvice', 'Blue Nile'].includes(id);
  if (form !== 2 && skirt) {
    for (const side of [-1, 1]) {
      const x = side * 0.091, z = 0.047 + side * 0.011;
      const h = (plunge ? 0.103 : lime ? 0.064 : 0.051) + side * 0.017;
      addRelief(ctx, warm ? 'tropical' : 'rolling', x, z, 0.042, h, side, rock, cap);
      if (forest) addTree(ctx, treeStyle, x, h, z, 0.87);
    }
  }
  if (form === 2 && !id) {
    for (const [x, z, r] of [[-0.079, 0.041, 0.029], [-0.026, 0.078, 0.019],
      [0.015, 0.031, 0.027], [0.073, 0.07, 0.022], [0.102, 0.004, 0.014]]) {
      addPoly(ctx, 'dodeca', r, rock, x, 0.013, z, 1, 0.58, 1.54);
      addPoly(ctx, 'icosa', r, cap, x, 0.013 + r * 0.38, z, 0.92, 0.39, 1.34);
      if (!bare) addTree(ctx, 'tropical', x, 0.012 + r * 0.66, z, r * 28);
      addSurf(ctx, x, z + r * 0.52, r, 0.39, 1.82);
    }
  } else {
    riverDetails(ctx, id);
    const [z, , run, streams] = course.at(-1);
    for (const [a, b] of streams) {
      addSurf(ctx, (a + b) / 2000, (z + run) / 1000, (b - a + 33) / 2000, 0.55, 2.08);
    }
  }
}

// A narrow upper river cuts into the grassland. Sweep one continuous section
// around the basin, lowering both ends to meet the downstream valley floor.
function maletsunyane(ctx) {
  const n = ctx.hi ? 84 : 42;
  const surface = terrainStrips(ctx, `semonkong_${n}`);
  let previous;
  for (let i = 0; i <= n; i++) {
    const a = 2.64 * (2 * i / n - 1);
    const bank = Math.min(1, Math.max(0, (Math.abs(a) - 0.16) * 3));
    const rib = Math.sin(9 * a) + 0.58 * Math.cos(19 * a) + 0.27 * Math.sin(33 * a);
    const flank = Math.max(0, (Math.abs(a) - 1.14 - 0.18 * Math.sin(a)) / (1.5 - 0.18 * Math.sign(a) * Math.sin(2.64)));
    const h = (227 + bank * (7 + 3 * rib)) * Math.max(0, 1 - flank ** 2);
    const radius = 65 + bank * (8 * rib + 6 * Math.cos(a * 4));
    const point = (r, y) => [r * Math.sin(a) / 1000, (12 + h * y) / 1000, -r * Math.cos(a) / 1000];
    const fall = Math.abs(a - 2.64 / n) < 0.19;
    const water = i % 3 ? 'iceBlue' : 'waterFoam';
    const row = [
      point(149, 0), point(139, 0.96), point(118, 1 + bank * 0.009 * Math.cos(a * 5)),
      point(91, 1 + bank * 0.015 * Math.sin(a * 7)), point(radius, 1),
      point(radius - 6, 0.975), point(radius - 10 + bank * 9, 0.72),
      point(radius - 11 + bank * 7, 0.7), point(radius - 14 + bank * 13, 0.39),
      point(radius - 15 + bank * 6, 0.36), point(radius - 18, 0.1),
      point(29 + bank * 6 * rib, 0)
    ];
    surface.join(previous, row, ['basalt', 'olive', fall ? 'turquoise' : 'olive',
      fall ? 'turquoise' : 'olive', fall ? 'waterFoam' : 'granite',
      fall ? water : 'basalt', fall ? water : 'granite', fall ? water : 'basalt',
      fall ? water : 'granite', fall ? water : 'basalt', fall ? 'waterFoam' : 'granite']);
    previous = row;
    if (bank === 1 && h > 40 && i % 3 === 1) {
      addPoly(ctx, 'dodeca', 0.009, 'granite', ...row[9], 1.4, 0.8, 1, a);
      addPoly(ctx, 'dodeca', 0.014, 'basalt', ...row[10], 1.2, 1.8, 1, a);
    }
  }
  surface.finish();
  addSurf(ctx, 0, -0.029, 0.036, 0.35, 2.45);
  addSurf(ctx, 0, -0.028, 0.021, 0.15, 2.73);
}

// Both channels start on the same broad shelf. A shorter second plunge
// fans them out into one open pool below the narrow granite divide.
function kpatawee(ctx) {
  const n = ctx.hi ? 64 : 32;
  const surface = terrainStrips(ctx, `kpatawee_${n}`);
  let previous;
  for (let i = 0; i <= n; i++) {
    const x = 140 * (2 * i / n - 1);
    const edge = Math.sqrt(149 ** 2 - x * x);
    const blend = (1 + Math.tanh(x / 19)) / 2;
    const rib = Math.sin(x * 0.12) + 0.48 * Math.cos(x * 0.29);
    const taper = Math.min(1, (140 - Math.abs(x)) / 34);
    const offset = x < 0 ? x + 51 : x - 51;
    const bank = Math.min(1, Math.max(0, (Math.abs(offset) - 33) / 16));
    const spill = Math.abs(Math.abs(x - 140 / n) - 51) < (x < 0 ? 34 : 30);
    const jet = i % 5 < 2 ? 'waterFoam' : 'iceBlue';
    const row = [[x / 1000, 0.006, -edge / 1000]], colors = [];
    const station = (leftZ, leftY, rightZ, rightY, spread, land, water) => {
      const z = leftZ + blend * (rightZ - leftZ) + rib * (3 + 4 * bank);
      const y = leftY + blend * (rightY - leftY) + bank * (11 + 5 * rib);
      const dx = spread * offset * (1 - bank);
      row.push([(x + dx) / 1000, (6 + taper * (y - 6)) / 1000, z * Math.min(1, edge / 111) / 1000]);
      colors.push(spill ? water : land);
    };
    station(-100, 127, -100, 141, -0.13, 'forestDark', 'basalt');
    station(-33, 124, -48, 138, -0.11, 'emerald', 'turquoise');
    station(-21, 117, -38, 133, -0.08, 'forestDark', 'waterFoam');
    station(-7, 64, -27, 70, 0, 'basalt', jet);
    station(5, 57, -16, 64, 0.04, 'granite', 'waterFoam');
    station(21, 54, 11, 62, 0.06, 'emerald', 'turquoise');
    station(30, 48, 20, 56, 0.08, 'forestDark', 'waterFoam');
    station(46, 19, 35, 20, 0.14, 'basalt', jet);
    station(59, 11, 48, 11, 0.16, 'granite', 'waterFoam');
    row.push([x / 1000, 0.006, edge * 0.84 / 1000]);
    colors.push('turquoise');
    surface.join(previous, row, colors);
    previous = row;
    if (spill) {
      for (const k of [5, 9]) {
        addPoly(ctx, 'icosa', 0.008, 'waterFoam', ...row[k], 1.18, 0.46 + 0.13 * rib, 1.3, rib);
      }
    } else if (bank > 0.6 && taper > 0.74 && i % (ctx.hi ? 3 : 2) === 1) {
      for (const k of [2, 5, 8]) {
        const [px, py, pz] = row[k];
        const r = 0.011 + 0.002 * Math.sin(i + k);
        addPoly(ctx, 'dodeca', r, 'basalt', px, py, pz, 1, 1.16, 1.38, rib);
        addPoly(ctx, 'icosa', r, (i + k) % 2 ? 'emerald' : 'forestDark',
          px, py + r * 0.82, pz, 1.1, 0.46, 1.31, rib);
      }
    }
  }
  surface.finish();
  // Streaks of broken foam drift out of the two plunge pools.
  for (const side of [-1,1]) for (let i = 0; i < (ctx.hi ? 14 : 6); i++) {
    const x = side * (0.043 + 0.019*Math.sin(2.4*i));
    const z = 0.054 + 0.0031*i - side*0.005;
    addPoly(ctx, 'icosa', 0.0022, i%3 ? 'iceBlue' : 'waterFoam', x, 0.0141, z, 0.87, 0.32, 1.4 + Math.sin(i), i*0.21);
  }
}

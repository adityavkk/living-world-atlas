import { HALF_PI, addBox, addCyl, addCone, addDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addCactus, addTree } from './primitives.js';
import { addDune, addBluff, addSurf, addRelief, terrainStrips } from './nature-relief.js';

// Basin centres, radii, depth ratios and shore directions. Keep the palms
// along the edge of each pool where the dunes fall away.
const oases = [
  { pools: [[-0.012, 0.05, 0.081, 0.56, -0.28]], palms: [[0.065, 0.043, 1.45], [0.076, 0.082, 0.86], [-0.08, 0.006, 1.04]] },
  { pools: [[0.034, 0.046, 0.057, 0.83, 0]], palms: [[-0.026, 0.026, 1.83], [-0.047, 0.066, 1.27], [-0.068, 0.015, 1.09], [0.092, 0.033, 0.82]] },
  { pools: [[-0.052, 0.027, 0.047, 0.54, 0.35], [0.038, 0.072, 0.056, 0.62, 0.42]], palms: [[-0.004, 0.021, 1.55], [0.04, 0.01, 1.15], [-0.066, 0.059, 1.34]] },
  { pools: [[-0.012, 0.046, 0.071, 0.43, 1.18]], palms: [[-0.058, 0.022, 1.68], [-0.078, 0.06, 0.97], [0.046, 0.059, 1.11], [0.063, 0.013, 1.42]] },
  { pools: [[0.012, 0.053, 0.098, 0.38, 0.2]], palms: [[-0.072, 0.028, 1.36], [-0.036, 0.006, 1.87], [0.015, 0.004, 1.42], [0.048, 0.001, 1.05]] },
  { pools: [[-0.034, 0.04, 0.064, 0.78, -0.37], [0.07, 0.04, 0.032, 0.6, -0.81]], palms: [[0.032, 0.057, 1.78], [0.042, 0.011, 1.21], [-0.062, -0.014, 0.96]] }
];

export function desertArchDunes(ctx, { variant, form = 0 } = {}) {
  const ridge = [0.064, 0.113, 0.076, 0.148, 0.088, 0.127][form];
  const wind = [-0.18, 0.35, 0.1, -0.36, 0.22, -0.44][form];
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 22 : 12, 'sandLight');
  addDune(ctx, -0.014, -0.07, 0.1, ridge, 0.055, wind, 'sandstone');
  if (variant === 'oasis') {
    const { pools, palms } = oases[form];
    addDune(ctx, 0.07, -0.037, 0.071, 0.173 - ridge * 0.75, 0.055, 0.84, 'ochrePlaza');
    if (form % 3 !== 1) addDune(ctx, -0.083, -0.042, 0.063, 0.088, 0.042, -0.74, 'adobe');
    for (const [x, z, r, depth, yaw] of pools) {
      addCyl(ctx, r, r + 0.004, 0.004, 15, 'turquoise', x, 0.014, z, 0, yaw).scale.z = depth;
      addCyl(ctx, r * 0.78, r * 0.81, 0.002, 13, 'oceanDeep', x, 0.018, z, 0, yaw).scale.z = depth * 0.85;
    }
    for (const [x, z, scale] of palms) {
      addPoly(ctx, 'icosa', 0.017, 'olive', x, 0.015, z, 1.17, 0.52, 0.87);
      addTree(ctx, 'palm', x, 0.014, z, scale);
    }
    return;
  }
  addDune(ctx, 0.022, 0.062, 0.108, 0.048, 0.064, 0.32, 'ochrePlaza');
  if (variant === 'sand_sea') {
    addDune(ctx, 0.012, -0.009, 0.124, 0.181 - ridge * 0.8, 0.076, -wind, 'adobe');
    addDune(ctx, -0.059, 0.036, 0.081, 0.074, 0.057, -0.62, 'sandstone');
    addDune(ctx, 0.036, 0.096, 0.069, 0.03, 0.034, 0.25, 'sandLight');
    return;
  }
  addDune(ctx, -0.046, 0.082, 0.074, 0.034, 0.036, -0.12, 'sandLight');
  if (variant === 'badlands') return badlands(ctx, form);
  sandstoneBridge(ctx, form);
}

// Follow the exposed beds around an erosional basin or along a scarp.
// Each cross-section goes from the scree over the rim to the back slope.
function badlands(ctx, form) {
  if (form === 4) {
    for (const [x,z,r,h] of [[-0.037,-0.022,0.087,0.196], [0.063,-0.029,0.06,0.127], [0.025,0.065,0.04,0.078]]) {
      addRelief(ctx, 'dome', x, z, r, h, x * 16, 'roseStone', 'adobe');
    }
    return;
  }
  const n = ctx.hi ? 68 : 36;
  const surface = terrainStrips(ctx, `scarp_${form}_${n}`);
  const basin = form === 2, fluted = form === 0, red = form === 3;
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = i * 2 / n - 1;
    const rib = Math.cos(34 * t) + 0.65 * Math.sin(21 * t + form);
    const shoulder = Math.min(1, (1 - Math.abs(t)) * 5);
    const h = (red ? 0.128 : fluted ? 0.151 : 0.112) * shoulder *
      (0.94 + (fluted ? 0.22 : 0.048) * rib + 0.15 * Math.sin(5 * t) - (basin ? 0.44 * t * t : 0));
    const face = 0.081 - (fluted ? 0.013 : 0.007) * rib;
    function point(r, y) {
      const height = 0.012 + y * h;
      return basin ? [r * Math.sin(2.36 * t), height, -r * Math.cos(2.36 * t)]
        : [0.128 * t, height, (0.083 - r) * Math.sqrt(1 - t * t * 0.8)];
    }
    const row = [point(0.004, 0), point(face - 0.032, 0.24), point(face - 0.018, 0.37),
      point(face - 0.016, 0.43), point(face, 0.69), point(face - 0.006, 0.74),
      point(face, 0.94), point(face + 0.004, 1), point(fluted ? face + 0.012 : 0.118, 0.98), point(0.146, 0)];
    const rock = red ? 'terracotta' : 'adobe';
    surface.join(previous, row, ['sandstone', rock, 'limestone', rock, 'sandstone',
      red ? 'roseStone' : rock, 'adobe', 'sandstone', rock], true);
    previous = row;
  }
  surface.finish();
  if (form === 1) for (const x of [-0.073, 0.044, 0.08]) addTree(ctx, 'acacia', x, 0.014, 0.065, 1.18);
  if (red) addBluff(ctx, 0.065, 0.059, 0.033, 0.073, 0.4, 'terracotta', 'adobe', 'sandstone');
}

// Natural bridges sampled along the span, from left buttress to right.
// Each station sets the axis, soffit, crest and depth in thousandths.
const bridges = {
  // Tassili's eroded plateau, with a low window and isolated stone fins.
  1: [[-86,-22,62,132,14], [-53,-29,84,154,27], [-36,-24,108,152,19],
    [-12,-22,116,149,24], [13,-12,113,136,19], [34,-8,87,139,26], [53,-4,64,119,15]],
  // A thin sandstone bridge crossing a wide wadi on a diagonal.
  2: [[-92,8,91,123,16], [-68,7,113,154,23], [-54,5,129,151,17], [-20,-3,141,161,14],
    [18,-14,144,159,12], [44,-24,136,155,16], [63,-31,111,149,23], [84,-39,97,123,14]],
  // Acacus: a tall, leaning opening with a heavy, cracked crown.
  4: [[-64,-15,134,167,14], [-49,-17,164,218,26], [-19,-12,198,233,22],
    [8,-14,201,229,19], [24,-11,182,225,22], [33,-7,141,213,28], [49,-3,121,167,15]]
};

function sandstoneBridge(ctx, form, limestone = false) {
  const survey = bridges[form] ?? bridges[2];
  const supports = form === 1
    ? [[-72,-22,47,168], [51,-4,48,141], [85,-39,30,196], [91,20,25,104], [-51,44,24,83]]
    : form === 4
      ? [[-62,-15,43,188], [46,-4,48,196], [78,-13,34,138], [87,32,23,72]]
      : [[-83,8,49,145], [78,-37,46,142], [-66,-44,47,184], [86,19,35,71]];
  for (const [x,z,r,h] of supports) {
    addBluff(ctx, x / 1000, z / 1000, r / 1000, h / 1000, x / 100,
      limestone ? 'limestone' : 'terracotta', 'adobe', limestone ? 'travertine' : 'roseStone');
  }
  const surface = terrainStrips(ctx, 'sandbridge_' + form + '_' + limestone);
  let previous;
  for (const [x,z,low,high,depth] of survey) {
    const row = [[0.89,-0.84], [1,0.05], [0.95,0.75], [0.69,0.92], [0.6,1],
      [0.19,0.83], [0,0.34], [0.07,-0.68], [0.44,-1], [0.89,-0.84]]
      .map(([v,w]) => [x / 1000, (low + (high - low) * v) / 1000, (z + depth * w) / 1000]);
    surface.join(previous, row, limestone ? ['limestone', 'travertine', 'limestone', 'adobe', 'limestone',
      'limestone', 'granite', 'travertine', 'limestone'] : ['roseStone', 'roseStone', 'terracotta', 'adobe', 'terracotta',
      'terracotta', 'terracottaDk', 'terracotta', 'roseStone']);
    previous = row;
  }
  surface.finish();
}

export function saltFlatMirror(ctx) {
  const hi = ctx.hi;
  // Mirror-flat crystalline cyan-white salt pan plain
  addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'saltMirror', 0, 0, 0);
  // Interlocking salt polygons dwindle into the shallow mirror.
  for (let row = 0; row < (hi ? 4 : 3); row++) {
    for (let col = -2; col <= 2; col++) {
      const x = (col + (row % 2) * 0.5) * 0.038;
      const z = 0.016 + row * 0.033;
      if (Math.hypot(x, z) < 0.122) {
        addTorus(ctx, 0.022, 0.0015, 3, 6, 'saltCrust', x, 0.01, z, HALF_PI, 0, Math.PI / 6);
      }
    }
  }
  addBluff(ctx, -0.048, -0.065, 0.068, 0.092, 0.26, 'sandstone', 'roseStone', 'sandLight');
  addBluff(ctx, 0.046, -0.068, 0.058, 0.058, -0.4, 'adobe', 'sandstone', 'travertineLt');
  addPoly(ctx, 'dodeca', 0.032, 'adobe', -0.042, 0.015, -0.014, 1.7, 0.44, 0.92);
  addCactus(ctx, -0.034, 0.026, -0.008, 1.12, 0.5);
  addCone(ctx, 0.026, 0.044, 7, 'saltCrust', 0.042, 0.010, 0.010);
  addCone(ctx, 0.018, 0.030, 7, 'saltCrust', 0.072, 0.010, 0.028);
  addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', 0.006, 0.018, 0.064);
}

// Sweep a broken escarpment from the scree to the ridge. The galleries
// step into the rock, with a shallow arch and a deeper, shadowed chamber.
function caveGalleries(ctx) {
  const n = ctx.hi ? 132 : 78;
  const surface = terrainStrips(ctx, `galleries_${n}`);
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = 2 * i / n - 1, x = t * 141;
    const seam = Math.sin(8 * t) + 0.38 * Math.sin(23 * t + 1);
    const spur = Math.sin(11 * t) + 0.49 * Math.cos(27 * t) + 0.23 * Math.sin(63 * t);
    const edge = Math.sqrt(150 ** 2 - x * x);
    const taper = Math.min(1, (1 - Math.abs(t)) * 9);
    const rise = (1 - t * t * 0.37 + 0.05 * seam) * taper;
    const row = [], colors = [];
    function point(y, z, color) {
      if (row.length) colors.push(color);
      row.push([x / 1000, (10 + y * rise) / 1000, z * Math.min(1, edge / 115) / 1000]);
    }
    point(0, 92);
    point(12, 59 + 8 * spur, 'limestone');
    for (let k = 0; k < 5; k++) {
      const y = 19 + 36 * k + 3 * Math.sin(6 * t + k);
      const z = 45 - 7 * k + 9 * spur + 4 * Math.sin(18 * t + 2 * k);
      const u = t * (4.6 + 0.26 * k) + k * 0.43 + 0.087 * seam;
      const bay = Math.round(u);
      const phase = bay * 13 + 7 * k;
      const d = Math.abs(u - bay) / (0.253 + 0.066 * Math.sin(phase));
      const cut = d < 1 && Math.abs(t) < 0.87 && Math.cos(phase * 3.7) > -0.64;
      const arch = cut ? Math.sqrt(1 - d * d) : 0;
      const depth = cut ? 18 + 4 * arch : 0;
      const h = 12 + arch * (8 + 4 * Math.sin(phase * 3));
      point(y - 3, z + 4, 'adobe');
      point(y, z + 6, 'limestone');
      point(y + 1, z, 'travertine');
      point(y + 2, z - depth, 'adobe');
      point(y + h, z - depth, cut ? 'archShadow' : 'adobe');
      point(y + h + 1, z + 1, 'adobe');
      point(y + h + 5, z + 4, 'limestone');
      point(y + 27, z - 1, 'sandstone');
    }
    point(204 + 4 * spur, 6 + 9 * spur, 'adobe');
    point(218 + 8 * seam, -21 + 8 * spur, 'limestone');
    point(210 + 11 * spur, -58, 'adobe');
    point(159 + 9 * seam, -83, 'adobe');
    point(0, -115, 'limestone');
    surface.join(previous, row, colors, true);
    previous = row;
  }
  surface.finish();
}

// Arch openings and limestone pinnacles above the cave roof.
const caverns = [
  { width: 0.088, height: 0.082, peaks: [[-0.05, 0.044, 0.118], [0.048, 0.036, 0.094]] },
  { width: 0.069, height: 0.112, peaks: [[0.029, 0.061, 0.103]] },
  { width: 0.112, height: 0.07, peaks: [[-0.024, 0.064, 0.04]] },
  { width: 0.063, height: 0.074, peaks: [[-0.06, 0.029, 0.071], [0.004, 0.042, 0.109], [0.063, 0.027, 0.058]] },
  { width: 0.083, height: 0.105, peaks: [[-0.048, 0.044, 0.139], [0.043, 0.053, 0.053]] },
  { width: 0.101, height: 0.093, peaks: [[0.066, 0.032, 0.09], [0.021, 0.037, 0.069]] }
];

export function karstCaves(ctx, { variant, form = 0 } = {}) {
  const { width, height, peaks } = caverns[form];
  const hi = ctx.hi;
  if (variant === 'inland') {
    addCyl(ctx, 0.144, 0.15, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
    if (form === 4) return caveGalleries(ctx);
    if (form === 0) {
      sandstoneBridge(ctx, 2, true);
      for (const x of [-0.092, 0.076]) addTree(ctx, 'pine', x, 0.012, 0.057, 1.08);
      return;
    }
    if (form === 2) {
      // Steep, isolated mogotes rising from a common valley floor.
      for (const [x,z,r,h] of [[-0.058,-0.012,0.061,0.157], [0.032,-0.055,0.061,0.136],
        [0.084,0.013,0.035,0.106], [-0.003,0.063,0.048,0.077]]) {
        addRelief(ctx, 'dome', x, z, r, h, z * 11, 'granite', 'emerald');
      }
      return;
    }
    if (form === 5) {
      for (let i = -5; i <= 5; i++) {
        const h = 0.126 + 0.066 * Math.cos(i * 2.32) + 0.044 * Math.cos(i * 0.54);
        addRelief(ctx, 'arid', 0.019 * i, -0.06 + 0.002 * i * i, 0.028, h, 0.42 * i, 'granite', 'limestone');
      }
    }
    addArchedWall(ctx, 0.166, 0.128, 0.104, width, height, 'sandstone', 0, 0.01, -0.012);
    addBox(ctx, width + 0.008, height, 0.012, 'archShadow', 0, 0.011, -0.055);
    // Overlapping ledges and fractured jambs break up the regular arch.
    addPoly(ctx, 'dodeca', 0.068, 'travertine', -0.022, 0.139, -0.018, 1.48, 0.69, 1.12);
    for (const [x, radius, rise] of peaks) {
      addPoly(ctx, 'icosa', radius, 'sandstone', x, 0.145 + rise * 0.31, -0.025, 1.08, rise * 0.52 / radius, 1.13);
    }
    addPoly(ctx, 'dodeca', 0.046, 'limestone', 0.052, 0.132, -0.022, 1.3, 0.92, 1.3);
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.045, 'sandstone', side * 0.084, 0.074, -0.016, 1, 1.72, 1.48);
      addPoly(ctx, 'icosa', 0.036, 'travertine', side * 0.066, 0.052, 0.038, 0.91, 1.52, 1);
      addPoly(ctx, 'dodeca', 0.021, 'roseStone', side * 0.064, 0.018, 0.081, 1.2, 0.69, 0.9);
      if (hi) {
        addCone(ctx, 0.009, 0.026, 5, 'limestone', side * width * 0.26, height + 0.008, 0.026, Math.PI);
        addCone(ctx, 0.011, 0.023, 5, 'travertine', side * 0.029, 0.012, 0.041);
      }
    }
    return;
  }

  // Glowing emerald-turquoise subterranean river emerging from the cavern!
  addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
  if (form === 0 || form === 1) {
    sandstoneBridge(ctx, form === 0 ? 2 : 1, true);
    addSurf(ctx, 0, 0.007, 0.064, 0.31, 2.35);
    return;
  }
  if (form === 2) {
    // Forested limestone stacks separated by navigable saltwater channels.
    for (const [x,z,r,h] of [[-0.059,-0.033,0.055,0.181],[0.056,-0.064,0.045,0.113],
      [0.084,0.009,0.029,0.156],[-0.021,0.072,0.023,0.056]]) {
      addRelief(ctx, 'dome', x, z, r, h, z*23, 'granite', 'emerald');
      // Broken ledges carry pockets of rainforest down the exposed cliffs.
      for (let i = 0; i < (hi ? 19 : 8); i++) {
        const a = i*2.4 + z*11, t = 0.38+0.51*Math.sin(i*0.85)**2;
        const width = (0.97-0.49*t)*r;
        addPoly(ctx, 'icosa', r*0.21, i%3 ? 'emerald' : 'forestDark',
          x+Math.cos(a)*width, 0.01+h*t, z+Math.sin(a)*width*0.83, 1.14, 1.48, 1.12, a);
      }
      addSurf(ctx, x, z, r*1.08, 0.45, 1.92);
    }
    return;
  }
  if (form === 5) {
    // A seawater sinkhole enclosed by a fern-covered volcanic rim.
    addRelief(ctx, 'caldera', 0, 0, 0.122, 0.101, 0.3, 'basalt', 'emerald');
    addCyl(ctx, 0.082, 0.082, 0.034, 20, 'turquoise', 0, 0.01, 0).scale.z = 0.85;
    for (let i = 0; i < 8; i++) addBox(ctx, 0.013, 0.002, 0.003, 'woodWarm', 0, 0.045 + i * 0.005, -0.039 - i * 0.004);
    for (const side of [-1, 1]) addStrut(ctx, [side * 0.006, 0.043, -0.037], [side * 0.006, 0.085, -0.071], 0.002, 0.003, 'woodDark');
    return;
  }
  addArchedWall(ctx, 0.158, 0.156, 0.094, width, height, 'granite', 0, 0.010, -0.012, 0, 1, 1, 1, { segs: hi ? 8 : 5 });
  // Dark mystical cave interior recess + glowing turquoise subterranean grotto light!
  addBox(ctx, width + 0.008, height, 0.016, 'archShadow', 0, 0.012, -0.054);
  addSphere(ctx, 0.014, 6, 5, 'beaconCyan', 0, 0.036, -0.016);
  // Hanging limestone stalactite icicles inside the cave mouth arch!
  if (hi) {
    for (const sx of [-width * 0.26, 0, width * 0.26]) {
      addCone(ctx, 0.005, 0.024, 5, 'travertineLt', sx, height + 0.008, 0.028, Math.PI, 0, 0);
    }
  }
  for (const [x, radius, rise] of peaks) {
    addCyl(ctx, radius * 0.6, radius, rise, hi ? 10 : 6, x < 0 ? 'graniteLt' : 'granite', x, 0.148, -0.016);
    addDome(ctx, radius * 0.65, 1.23, hi ? 10 : 6, 5, x < 0 ? 'emerald' : 'forestDark', x, 0.146 + rise, -0.016);
  }
  addDome(ctx, 0.058, 0.55, hi ? 12 : 7, 5, 'emeraldLt',  0.000, 0.156, -0.012);
  // Fluted outcrops soften the arch silhouette and anchor the island trees.
  for (const side of [-1, 1]) {
    addPoly(ctx, 'dodeca', 0.038, 'granite', side * 0.083, 0.081, -0.018, 0.94, 2.1, 1.42);
    addPoly(ctx, 'icosa', 0.032, 'emerald', side * 0.086, 0.148, -0.02, 1, 0.76, 1.36);
    addPoly(ctx, 'dodeca', 0.028, 'graniteLt', side * 0.068, 0.056, 0.038, 0.96, 1.94, 0.85);
    addPoly(ctx, 'icosa', 0.032, 'olive', side * 0.082, 0.014, 0.058, 1.08, 0.36, 1.1);
    if (hi) addCone(ctx, 0.009, 0.046, 5, 'travertineLt', side * 0.03, 0.01, 0.026);
  }
  addSurf(ctx, 0, 0.012, 0.062, 0.68, 1.7);
  addTree(ctx, 'tropical', -0.086, 0.022, 0.064, 0.92);
  addTree(ctx, 'tropical',  0.084, 0.022, 0.060, 0.88);
}

export function geothermalSprings(ctx) {
  const hi = ctx.hi;
  const segs = hi ? 24 : 14;

  // 1. Warm ivory-travertine mineral crust base
  addCyl(ctx, 0.144, 0.150, 0.012, segs, 'travertine', 0, 0, 0);

  // 2. Stepped eccentric silica-travertine & golden-ochre sinter terraces (Grand Prismatic + Pamukkale!)
  addCyl(ctx, 0.126, 0.132, 0.012, hi ? 20 : 12, 'travertineLt', -0.008, 0.012, -0.010);
  addCyl(ctx, 0.098, 0.104, 0.014, hi ? 18 : 12, 'whitewash',    -0.024, 0.024, -0.024);
  addCyl(ctx, 0.072, 0.078, 0.014, hi ? 16 : 10, 'sandstone',    -0.036, 0.038, -0.036);

  // 3. Hero Concentric Glowing Grand Prismatic Hot-Spring Mineral Pool (front-right basin!)
  const px = 0.034;
  const pz = 0.036;
  addCyl(ctx, 0.068, 0.072, 0.007, hi ? 20 : 12, 'terracotta',  px, 0.014, pz);
  addCyl(ctx, 0.058, 0.060, 0.006, hi ? 20 : 12, 'ochrePlaza',  px, 0.017, pz);
  addCyl(ctx, 0.046, 0.048, 0.005, hi ? 18 : 12, 'verdigris',   px, 0.020, pz);
  addCyl(ctx, 0.036, 0.038, 0.005, hi ? 18 : 10, 'turquoise',   px, 0.022, pz);
  addCyl(ctx, 0.018, 0.018, 0.004, hi ? 14 : 8,  'beaconCyan',  px, 0.024, pz);

  if (hi) {
    // Rust-coloured runoff channels radiate over the outer mineral apron.
    for (let i = 0; i < 8; i++) {
      const a = -0.34 + i * 0.28;
      const r = 0.078 + 0.008 * Math.sin(i * 4);
      addStrut(ctx, [px + 0.057 * Math.cos(a), 0.022, pz + 0.057 * Math.sin(a)],
        [px + r * Math.cos(a), 0.014, pz + r * Math.sin(a)], 0.004, 0.004, i % 2 ? 'terracotta' : 'ochrePlaza');
    }
  }

  // 4. Cascading Pamukkale-style snowy-ivory travertine shelf pools stepping down front-left!
  const shelves = [
    { x: -0.064, y: 0.036, z:  0.020, r: 0.032 },
    { x: -0.074, y: 0.022, z:  0.056, r: 0.030 },
    { x: -0.034, y: 0.018, z:  0.078, r: 0.026 }
  ];
  for (const sh of shelves) {
    addCyl(ctx, sh.r, sh.r + 0.004, 0.012, hi ? 14 : 8, 'whitewash', sh.x, sh.y, sh.z);
    addCyl(ctx, sh.r - 0.005, sh.r - 0.005, 0.004, hi ? 12 : 8, 'saltMirror', sh.x, sh.y + 0.010, sh.z);
  }

  // 5. Sculpted silica geyser mineral vent cone (back-left terrace) + LIVELY ERUPTING GEYSER PLUME!
  const gx = -0.038;
  const gz = -0.036;
  addVolcanoCone(ctx, 0.044, 0.014, 0.038, hi ? 14 : 9, 'travertineLt', gx, 0.048, gz);
  addTorus(ctx, 0.014, 0.0045, 5, hi ? 12 : 8, 'ochrePlaza', gx, 0.086, gz, HALF_PI, 0, 0);
  addSphere(ctx, 0.009, 6, 4, 'torchGold', gx, 0.084, gz);

  // Soaring energetic translucent-white & glacial-cyan vertical geyser water jet!
  addCyl(ctx, 0.010, 0.015, 0.074, hi ? 12 : 8, 'waterFoam', gx, 0.084, gz);
  addCyl(ctx, 0.007, 0.012, 0.068, hi ? 10 : 7, 'iceBlue',   gx, 0.148, gz);
  addCone(ctx, 0.018, 0.056, hi ? 10 : 7, 'waterFoam', gx, 0.194, gz, 0.04, 0, -0.04);
  // Flanking spray splashes bursting around the lower geyser jet
  addCone(ctx, 0.008, 0.044, 5, 'waterFoam', gx + 0.012, 0.088, gz + 0.008,  0.22, 0, -0.26);
  addCone(ctx, 0.008, 0.040, 5, 'iceBlue',   gx - 0.012, 0.088, gz - 0.006, -0.18, 0,  0.24);

  // Billowing white geyser steam plume clouds rising gracefully into the sky!
  addPoly(ctx, 'dodeca', 0.022, 'whitewash', gx + 0.006, 0.228, gz + 0.002, 1.15, 0.90, 1.10);
  addPoly(ctx, 'icosa',  0.028, 'snow',      gx + 0.018, 0.256, gz - 0.008, 1.32, 0.80, 1.18);
  addPoly(ctx, 'dodeca', 0.032, 'whitewash', gx + 0.036, 0.280, gz - 0.018, 1.48, 0.72, 1.22);

  // 6. Subtle geothermal viewing boardwalk edge & warm volcanic sinter boulders
  addBox(ctx, 0.076, 0.0045, 0.014, 'woodWarm', 0.034, 0.018, 0.106, 0, 0.24, 0);
  addPoly(ctx, 'dodeca', 0.016, 'sandstone',  0.096, 0.018, -0.026, 1.25, 0.65, 1.10);
  addPoly(ctx, 'icosa',  0.014, 'graniteLt',  0.072, 0.020, -0.068, 1.18, 0.60, 1.05);
  if (hi) {
    addTree(ctx, 'pine', 0.092, 0.012, -0.056, 0.76);
  }
}

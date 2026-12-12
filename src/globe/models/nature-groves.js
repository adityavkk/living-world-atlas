import { savannaSite } from './savanna-sites.js';
import { forestScene } from './forest-scenes.js';
import { TWO_PI, addBox, addCyl, addCone, addDome, addSphere, addPoly, addStrut, addTree } from './primitives.js';

// Horizontal spread is independent of height, from a single broad bole to
// a line of slender trees. The same sites anchor acacias on the open plains.
const stands = [
  [[-0.025, -0.016, 1, 1]],
  [[0.047, -0.045, 0.93, 0.79], [-0.058, 0.002, 0.65, 0.62]],
  [[-0.06, -0.02, 0.82, 0.63], [0.004, -0.071, 1.06, 0.6], [0.072, -0.018, 0.58, 0.44]],
  [[0.028, -0.03, 0.73, 1.12]],
  [[-0.045, -0.046, 1.11, 0.69], [0.055, -0.003, 0.88, 0.58]],
  [[0.066, -0.044, 0.78, 0.61], [-0.019, -0.031, 0.87, 0.72], [-0.079, 0.04, 0.46, 0.42]]
];

export function addBaobab(ctx, x, z, height, width) {
  const y = level => 0.013 + height * (level - 0.013);
  addCyl(ctx, 0.042 * width, 0.052 * width, 0.038 * height, 9, 'adobe', x, y(0.013), z);
  addCyl(ctx, 0.038 * width, 0.042 * width, 0.082 * height, 9, 'adobe', x, y(0.051), z);
  addCyl(ctx, 0.024 * width, 0.038 * width, 0.046 * height, 9, 'adobe', x, y(0.133), z);
  const count = width < 0.7 ? 5 : 7;
  for (let i = 0; i < count; i++) {
    const a = i * TWO_PI / count + x * 8;
    const point = (r, level, angle = a) => [x + Math.cos(angle) * r * width, y(level), z + Math.sin(angle) * r * width];
    const elbow = point(0.053, 0.191 + 0.014 * Math.sin(4 * a));
    const tipY = 0.24 + 0.016 * Math.cos(3 * a);
    const tip = point(0.072, tipY, a + 0.12);
    addStrut(ctx, point(0.032, 0.074), point(0.064, 0.018), 0.016 * width, 0.015 * width, 'adobe');
    addStrut(ctx, point(0.01, 0.156), elbow, 0.022 * width, 0.021 * width, 'woodWarm');
    addStrut(ctx, elbow, tip, 0.013 * width, 0.013 * width, 'woodWarm');
    addPoly(ctx, 'dodeca', 0.03 * width, i % 2 ? 'olive' : 'emerald', ...tip, 1.22, 0.52, 1.02, a);
    if (ctx.hi) {
      const fork = point(0.05, tipY + 0.01, a - 0.32);
      addStrut(ctx, elbow, fork, 0.008 * width, 0.008 * width, 'woodWarm');
      addPoly(ctx, 'icosa', 0.021 * width, 'olive', ...fork, 1.34, 0.6, 1);
    }
  }
}

export function baobabSavanna(ctx, { landmark, variant, form = 0 } = {}) {
  const dry = variant === 'dry_scrub';
  const plains = dry || variant === 'grassland';
  const trees = stands[form];
  const side = trees[0][0] < 0 ? 1 : -1;
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 24 : 14, dry ? 'sandLight' : /Gishora|Chobe/.test(landmark?.name) ? 'olive' : 'savannaGrass');
  if (savannaSite(ctx, landmark?.name, addBaobab)) return;
  if (!dry) {
    const px = side * 0.039, pz = 0.078, yaw = 0.32 * side;
    const width = form % 2 ? 0.041 : 0.058;
    addCyl(ctx, width, width + 0.005, 0.005, 12, 'sandLight', px, 0.011, pz, 0, yaw).scale.z = 0.62;
    addCyl(ctx, width - 0.007, width - 0.004, 0.004, 12, 'turquoise', px, 0.014, pz, 0, yaw).scale.z = 0.57;
  }
  if (plains) {
    addDome(ctx, 0.076, 0.42, 10, 4, dry ? 'sandstone' : 'olive', -0.031, 0.012, -0.059);
    addDome(ctx, 0.05, 0.39, 9, 4, dry ? 'adobe' : 'steppeGrass', 0.06, 0.012, -0.047);
  }
  for (const [x, z, h, w] of trees) {
    if (plains) addTree(ctx, 'acacia', x, 0.014, z, h * (dry ? 1.85 : 2.38));
    else addBaobab(ctx, x, z, h, w);
  }
  if (trees.length === 1) addTree(ctx, 'acacia', side * 0.078, 0.014, -0.026, 1.46);
  if (trees.length < 3) addTree(ctx, 'acacia', -side * 0.077, 0.014, 0.055, 0.94);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + form;
    const x = 0.112 * Math.cos(a), z = 0.112 * Math.sin(a);
    addPoly(ctx, 'icosa', 0.013, i % 2 ? 'olive' : 'steppeGrass', x, 0.017, z, 1.3, 0.64, 1);
    if (ctx.hi) addCone(ctx, 0.005, 0.028, 4, 'steppeGrass', x + 0.009, 0.014, z, -0.24);
  }
  if (!plains) addSphere(ctx, 0.006, 6, 4, 'lanternWarm', -side * 0.066, 0.022, 0.068);
}

// Tallest trees mark the skyline. Shorter crowns fill the space between
// them without closing the foreground opening over the stream.
const crowns = [
  [[-0.031, -0.025, 0.216, 0.086], [0.062, -0.014, 0.166, 0.063]],
  [[0.052, -0.041, 0.234, 0.062], [-0.059, -0.046, 0.221, 0.058], [-0.076, 0.027, 0.163, 0.046]],
  [[-0.017, -0.056, 0.246, 0.082]],
  [[-0.075, 0.006, 0.14, 0.052], [-0.046, -0.072, 0.175, 0.054], [0.042, -0.048, 0.194, 0.075], [0.076, 0.024, 0.139, 0.053]],
  [[-0.057, -0.024, 0.251, 0.057], [0.027, -0.074, 0.18, 0.054], [0.073, 0.012, 0.129, 0.05]],
  [[0.03, -0.021, 0.173, 0.098], [-0.063, 0.006, 0.137, 0.062]]
];

function addKapok(ctx, x, z, y, r) {
  addCyl(ctx, 0.14 * r, 0.28 * r, y - 0.016, ctx.hi ? 9 : 6, 'woodWarm', x, 0.012, z);
  for (let i = 0; i < 3; i++) {
    const a = i * TWO_PI / 3 + 0.4;
    const point = (radius, level) => [x + Math.cos(a) * radius * r, level, z + Math.sin(a) * radius * r];
    addStrut(ctx, point(0.12, y * 0.44), point(0.48, 0.012), 0.012, 0.012, 'woodDark');
    addStrut(ctx, point(0, y * 0.68), point(0.53, y), 0.008, 0.008, 'woodWarm');
    addPoly(ctx, 'icosa', r * 0.58, ['emerald', 'emeraldLt', 'olive'][i], ...point(0.42, y + i * r * 0.09), 1, 0.65, 1, a);
  }
  addPoly(ctx, 'dodeca', r, 'forestDark', x, y - r * 0.12, z, 1, 0.39, 0.91);
  addPoly(ctx, 'icosa', r * 0.59, 'emerald', x, y + r * 0.25, z, 1.21, 0.48, 1);
}

export function rainforestCanopy(ctx, { variant, form = 0 } = {}) {
  if (forestScene(ctx, variant)) return;
  const hi = ctx.hi;
  // Rolling mossy banks shared by both forest types.
  addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'forestDark', 0, 0, 0);
  addDome(ctx, 0.082, 0.56, hi ? 12 : 8, 5, 'forestDark', -0.054, 0.008, -0.042);
  addDome(ctx, 0.076, 0.52, hi ? 12 : 8, 5, 'emerald',     0.062, 0.008, -0.034);
  addDome(ctx, 0.064, 0.30, hi ? 10 : 7, 4, 'olive',      -0.058, 0.008,  0.052);
  addDome(ctx, 0.058, 0.28, hi ? 10 : 7, 4, 'forestDark',  0.066, 0.008,  0.048);

  // Shimmering winding turquoise river + mini hillside cascade glint
  addBox(ctx, 0.030, 0.0055, 0.084, 'turquoise',  0.008, 0.010, -0.056, 0, -0.18, 0);
  addBox(ctx, 0.034, 0.0055, 0.082, 'turquoise',  0.014, 0.010,  0.014, 0,  0.28, 0);
  addBox(ctx, 0.038, 0.0055, 0.072, 'turquoise',  0.006, 0.010,  0.082, 0, -0.22, 0);
  addBox(ctx, 0.018, 0.022,  0.012, 'waterFoam',  0.002, 0.014, -0.068, 0.35, -0.10, 0);
  addPoly(ctx, 'icosa', 0.015, 'waterFoam', 0.006, 0.016, -0.052, 1.35, 0.40, 1.15);

  // A wider mouth and moss-covered stream boulders below the canopy.
  addCyl(ctx, 0.026, 0.028, 0.005, 10, 'turquoise', 0, 0.011, 0.11).scale.z = 1.26;
  for (const [x, z, r] of [[-0.03, 0.098, 0.014], [0.032, 0.074, 0.018], [0.025, 0.112, 0.009]]) {
    addPoly(ctx, 'dodeca', r, 'granite', x, 0.018, z, 1.12, 0.74, 1.14);
    if (hi) addPoly(ctx, 'icosa', r, 'olive', x, 0.018 + r * 0.58, z, 0.94, 0.34, 1);
  }
  if (variant === 'temperate') {
    // Narrow, tiered conifers rise above a mixed deciduous understory.
    const pines = [...crowns[form], [-0.039, 0.031, 0.151], [0.047, 0.051, 0.123]];
    if (form % 2 === 0) pines.push([0.068, -0.049, 0.16], [-0.067, -0.026, 0.172]);
    for (const [x, z, y] of pines) {
      const h = y * 1.13;
      addCyl(ctx, 0.005, h * 0.058, h * 0.7, 6, 'woodDark', x, 0.012, z);
      for (let i = 0; i < 3; i++) {
        addCone(ctx, h * (0.2 - i * 0.037), h * 0.4, hi ? 9 : 6,
          i === 2 ? 'emerald' : 'forestDark', x, 0.012 + h * (0.26 + i * 0.17), z, 0, i * 0.58);
      }
    }
    for (const [x, z] of [[-0.103, -0.028], [-0.064, 0.074], [0.1, 0.042], [0.078, -0.066]]) {
      addTree(ctx, form % 2 ? 'deciduous' : 'pine', x, 0.018, z, 1.46 + 0.37 * Math.sin(35 * x + form));
      if (hi) addTree(ctx, 'pine', x * 0.76, 0.018, z + 0.024, 0.92);
    }
    addStrut(ctx, [-0.088, 0.032, 0.078], [-0.018, 0.021, 0.086], 0.012, 0.014, 'woodWarm');
    addSphere(ctx, 0.005, 6, 4, 'beaconCyan', 0.009, 0.017, 0.084);
    return;
  }

  for (const crown of crowns[form]) addKapok(ctx, ...crown);

  const midCrowns = [
    [-0.094, 0.012, -0.034, 0.088, 0.042, 'emerald'],
    [-0.038, 0.012, -0.088, 0.096, 0.044, 'forestDark'],
    [ 0.032, 0.012, -0.086, 0.092, 0.040, 'olive'],
    [ 0.102, 0.012, -0.036, 0.084, 0.040, 'forestDark'],
    [ 0.092, 0.012,  0.036, 0.080, 0.042, 'emerald'],
    [ 0.054, 0.012,  0.084, 0.068, 0.036, 'emeraldLt'],
    [-0.048, 0.012,  0.088, 0.072, 0.038, 'emeraldLt'],
    [-0.104, 0.012,  0.044, 0.070, 0.036, 'olive'],
    [ 0.018, 0.012,  0.036, 0.096, 0.042, 'emerald']
  ];
  for (let i = 0; i < midCrowns.length; i++) {
    const [tx, ty, tz, base, cr, cm] = midCrowns[i];
    if (tz > 0.03 && (i + form) % 3 === 1) continue;
    if (crowns[form].some(([x, z]) => Math.hypot(tx - x, tz - z) < 0.029)) continue;
    const th = base + 0.017 * Math.cos(i * 5 + form);
    addCyl(ctx, 0.006, 0.010, th, 5, i % 2 === 0 ? 'woodDark' : 'woodWarm', tx, ty, tz);
    addPoly(ctx, i % 2 === 0 ? 'icosa' : 'dodeca', cr, cm, tx, ty + th + cr * 0.22, tz, 1.28, 0.68, 1.22, i * 0.5);
  }

  // Graceful rainforest palms leaning over the winding turquoise riverbanks
  const side = form % 2 ? -1 : 1;
  addTree(ctx, 'palm', -side * 0.029, 0.012, 0.084, 1.55);
  addTree(ctx, 'palm', side * 0.044, 0.012, 0.046, 1.15);

  // 4. Tiny vibrant rainforest flower accents + glowing riverbank/canopy accents
  addPoly(ctx, 'icosa', 0.0095, 'coralPink',  -0.030, 0.024,  0.094, 1.2, 0.7, 1.2);
  addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza',  0.036, 0.022,  0.088, 1.2, 0.7, 1.2);
  addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0.01, 0.016, 0.082);
  const [x, z, y, r] = crowns[form][0];
  addSphere(ctx, 0.0065, 6, 4, 'torchGold', x, y * 0.62, z + 0.19 * r);
}

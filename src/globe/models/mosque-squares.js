import { HALF_PI, addArchedWall, addBox, addCone, addCyl, addDome, addOnionDome, addSphere, addTree } from './primitives.js';
import { sides, portal } from './architecture-details.js';

function finial(ctx, x, y, z) {
  addCone(ctx, 0.003, 0.018, 6, 'gold', x, y, z);
  addSphere(ctx, 0.003, 6, 4, 'gold', x, y + 0.007, z);
}

// Retain the view into the square through the ground floor arcades.
function gallery(ctx, x, z, count, material, trim, angle = 0) {
  const step = 0.023;
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * step;
    addArchedWall(ctx, step, 0.028, 0.012, 0.016, 0.023, material,
      x + offset * Math.cos(angle), 0.014, z - offset * Math.sin(angle), angle, 1, 1, 1, { pointed: true });
  }
  addBox(ctx, count * step, 0.004, 0.016, trim, x, 0.042, z, 0, angle);
}

function iwan(ctx, x, z, w, h) {
  addBox(ctx, w, h, 0.012, 'oceanDeep', x, 0.014, z - 0.012);
  portal(ctx, x, 0.014, z - 0.005, w * 0.78, h * 0.84, 'faience', true);
  addArchedWall(ctx, w, h, 0.014, w * 0.71, h * 0.88, 'cobalt', x, 0.014, z + 0.014,
    0, 1, 1, 1, { pointed: true });
  addBox(ctx, w + 0.004, 0.004, 0.042, 'faience', x, h + 0.014, z);
  for (const s of sides) {
    addBox(ctx, w * 0.14, h, 0.015, 'cobalt', x + s * w * 0.42, 0.014, z);
    addBox(ctx, 0.003, h, 0.004, 'gold', x + s * w * 0.46, 0.014, z + 0.021);
    if (ctx.hi) for (let j = 0; j < 3; j++) addBox(ctx, 0.004, 0.004, 0.003, 'marble',
      x + s * w * 0.395, 0.014 + h * (0.6 + j * 0.15), z + 0.022, 0, 0, Math.PI / 4);
  }
}

export function isfahan(ctx) {
  // Naqsh-e Jahan, looking toward the Shah Mosque. The dome chamber
  // sits obliquely behind the entrance portal facing the long pool.
  addBox(ctx, 0.205, 0.014, 0.226, 'travertineLt');
  addBox(ctx, 0.110, 0.002, 0.111, 'emeraldLt', 0, 0.014, 0.046);
  addBox(ctx, 0.060, 0.004, 0.107, 'marble', 0, 0.014, 0.046);
  addBox(ctx, 0.048, 0.002, 0.095, 'turquoise', 0, 0.018, 0.046);
  addBox(ctx, 0.170, 0.043, 0.066, 'travertine', 0, 0.014, -0.074);
  const segs = ctx.hi ? 24 : 12;
  addCyl(ctx, 0.041, 0.044, 0.036, segs, 'cobalt', 0.016, 0.057, -0.074);
  addCyl(ctx, 0.043, 0.043, 0.005, segs, 'gold', 0.016, 0.086, -0.074);
  addDome(ctx, 0.045, 1.40, segs, 8, 'faience', 0.016, 0.093, -0.074);
  addCone(ctx, 0.018, 0.014, segs, 'faience', 0.016, 0.151, -0.074);
  finial(ctx, 0.016, 0.163, -0.074);
  if (ctx.hi) for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    addBox(ctx, 0.008, 0.018, 0.003, i % 2 ? 'faience' : 'windowAmber',
      0.016 + 0.042 * Math.sin(a), 0.063, -0.074 + 0.042 * Math.cos(a), 0, a);
  }
  iwan(ctx, 0, -0.027, 0.078, 0.094);
  for (const s of sides) {
    const x = s * 0.047;
    addCyl(ctx, 0.008, 0.013, 0.146, 12, 'faience', x, 0.014, -0.021);
    for (const y of [0.104, 0.144]) {
      addCyl(ctx, 0.013, 0.009, 0.007, 12, 'cobalt', x, y, -0.021);
      addCyl(ctx, 0.013, 0.013, 0.003, 12, 'gold', x, y + 0.007, -0.021);
    }
    addCyl(ctx, 0.007, 0.008, 0.012, 8, 'windowAmber', x, 0.160, -0.021);
    addDome(ctx, 0.010, 1.5, 10, 5, 'cobalt', x, 0.172, -0.021);
    finial(ctx, x, 0.185, -0.021);
    // Stop the arcades at the side entrances, clear of the palace terrace.
    gallery(ctx, s * 0.091, -0.006, 2, 'sandstone', 'travertineLt', HALF_PI);
    gallery(ctx, s * 0.091, 0.0875, 1, 'sandstone', 'travertineLt', HALF_PI);
    iwan(ctx, s * 0.072, -0.034, 0.032, 0.053);
    for (const z of [0.021, 0.078]) addTree(ctx, 'cypress', s * 0.044, 0.016, z, 0.49);
  }
  aliQapu(ctx);
  addBox(ctx, 0.047, 0.045, 0.054, 'travertine', 0.094, 0.014, 0.047);
  addCyl(ctx, 0.021, 0.022, 0.010, 12, 'cobalt', 0.094, 0.059, 0.047);
  addDome(ctx, 0.022, 1.26, 12, 6, 'ochrePlaza', 0.094, 0.069, 0.047);
}

// The talar projects east over the entrance. The music room rises behind
// it, with three tiers of arched recesses visible on the return walls.
function aliQapu(ctx) {
  const z = 0.047;
  addBox(ctx, 0.034, 0.104, 0.060, 'travertine', -0.104, 0, z);
  addBox(ctx, 0.039, 0.032, 0.058, 'sandstone', -0.0675, 0.014, z);
  addBox(ctx, 0.043, 0.004, 0.062, 'travertineLt', -0.067, 0.046, z);
  addBox(ctx, 0.037, 0.004, 0.064, 'woodDark', -0.104, 0.104, z);
  addBox(ctx, 0.034, 0.002, 0.061, 'ochrePlaza', -0.104, 0.108, z);
  for (const y of [0.042, 0.071, 0.088]) {
    addBox(ctx, 0.036, 0.002, 0.062, 'travertineLt', -0.104, y, z);
  }
  for (const side of sides) {
    for (let tier = 0; tier < 3; tier++) {
      const y = 0.020 + tier*0.026;
      for (const bay of sides) {
        const x = -0.104 + bay*0.0075;
        addBox(ctx, 0.011, 0.014, 0.002, 'archShadow', x, y, z+side*0.030);
        addArchedWall(ctx, 0.015, 0.018, 0.003, 0.009, 0.015, 'sandstone',
          x, y, z+side*0.032, 0, 1, 1, 1, { pointed: true });
      }
    }
    for (let bay = -2; bay <= 2; bay++) {
      const v = z + bay*0.011;
      for (const y of [0.053, 0.092]) {
        addBox(ctx, 0.002, y > 0.09 ? 0.009 : 0.015, 0.006,
          'woodDark', -0.104+side*0.017, y, v);
      }
    }
  }
  for (let i = -1; i <= 1; i++) {
    const v = z+i*0.018;
    addBox(ctx, 0.002, 0.025, 0.015, 'archShadow', -0.048, 0.014, v);
    addArchedWall(ctx, 0.018, 0.031, 0.005, i ? 0.010 : 0.015, i ? 0.019 : 0.027,
      'travertine', -0.045, 0.014, v, HALF_PI, 1, 1, 1, { pointed: true });
  }
  // Eighteen slender posts, each row supporting a longitudinal beam.
  for (const x of [-0.082, -0.067, -0.052]) {
    addBox(ctx, 0.004, 0.004, 0.064, 'woodDark', x, 0.081, z);
    for (let i = 0; i < 6; i++) {
      const v = z+(i-2.5)*0.011;
      addCyl(ctx, 0.0013, 0.0018, 0.031, 6, 'woodDark', x, 0.050, v);
      if (ctx.hi) {
        addCyl(ctx, 0.0035, 0.0014, 0.004, 6, 'woodWarm', x, 0.077, v);
        addBox(ctx, 0.004, 0.003, 0.004, 'travertineLt', x, 0.050, v);
      }
    }
  }
  addBox(ctx, 0.045, 0.003, 0.067, 'woodWarm', -0.065, 0.085, z);
  addBox(ctx, 0.046, 0.0015, 0.068, 'gold', -0.065, 0.088, z);
  addBox(ctx, 0.047, 0.003, 0.069, 'woodDark', -0.065, 0.0895, z);
  addBox(ctx, 0.043, 0.001, 0.065, 'ochrePlaza', -0.065, 0.0925, z);
}

function badshahiTower(ctx, x, z, tall) {
  const r = tall ? 0.013 : 0.007;
  const y = tall ? 0.158 : 0.106;
  addCyl(ctx, r * 0.78, r, y - 0.014, 8, 'brick', x, 0.014, z);
  for (const level of tall ? [0.058, 0.104, y] : [y]) {
    addCyl(ctx, r * 1.15, r * 0.82, 0.006, 8, 'roseStone', x, level - 0.006, z);
    addCyl(ctx, r * 1.15, r * 1.15, 0.003, 8, 'marble', x, level, z);
  }
  addCyl(ctx, r * 0.67, r * 0.67, 0.013, 8, 'operaGlass', x, y + 0.003, z);
  if (ctx.hi) for (const s of sides) for (const end of sides) addBox(ctx, 0.002, 0.013, 0.002,
    'marble', x + s * r * 0.52, y + 0.003, z + end * r * 0.52);
  addOnionDome(ctx, r, r * 1.35, 10, 'marble', x, y + 0.016, z);
  finial(ctx, x, y + 0.015 + r * 1.35, z);
}

export function badshahi(ctx) {
  addBox(ctx, 0.214, 0.014, 0.213, 'roseStone');
  addBox(ctx, 0.176, 0.002, 0.121, 'terracotta', 0, 0.014, 0.033);
  addBox(ctx, 0.047, 0.005, 0.047, 'marble', 0, 0.016, 0.030);
  addBox(ctx, 0.037, 0.002, 0.037, 'faience', 0, 0.021, 0.030);
  addBox(ctx, 0.168, 0.053, 0.068, 'brick', 0, 0.014, -0.066);
  addBox(ctx, 0.171, 0.005, 0.071, 'marbleWarm', 0, 0.067, -0.066);
  for (let i = -1; i <= 1; i++) {
    const r = i ? 0.023 : 0.031, x = i * 0.054;
    addCyl(ctx, r * 0.74, r * 0.88, 0.017, 12, 'roseStone', x, 0.072, -0.067);
    addOnionDome(ctx, r, r * 1.51, ctx.hi ? 18 : 10, 'marble', x, 0.089, -0.067);
    finial(ctx, x, 0.088 + r * 1.51, -0.067);
  }
  for (const s of sides) {
    gallery(ctx, s * 0.100, 0, 8, 'brick', 'roseStone', HALF_PI);
    gallery(ctx, s * 0.056, 0.097, 3, 'brick', 'marbleWarm');
    for (const z of [-0.095, 0.095]) badshahiTower(ctx, s * 0.100, z, true);
    for (const z of [-0.093, -0.028]) badshahiTower(ctx, s * 0.082, z, false);
    for (let i = 0; i < 3; i++) portal(ctx, s * (0.034 + i * 0.018), 0.016, -0.031, 0.018, 0.041, 'roseStone', true);
  }
  for (const z of [-0.023, 0.096]) {
    const h = z < 0 ? 0.078 : 0.046;
    addArchedWall(ctx, 0.049, h, 0.021, 0.031, h * 0.78, 'brick', 0, 0.014, z, 0, 1, 1, 1, { pointed: true });
    addBox(ctx, 0.053, 0.004, 0.026, 'marble', 0, 0.014 + h, z);
    for (const s of sides) addBox(ctx, 0.003, h, 0.024, 'marbleWarm', s * 0.021, 0.014, z);
    if (z < 0) addBox(ctx, 0.033, 0.063, 0.003, 'archShadow', 0, 0.015, -0.030);
  }
}

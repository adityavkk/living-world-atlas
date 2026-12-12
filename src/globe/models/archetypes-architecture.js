import { Shape, ExtrudeGeometry } from 'three';
import { HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addTree } from './primitives.js';
import { getTimberVillageVariant } from './variants.js';

import { courtyardCastle, sanctuary } from './historic-stonework.js';
import { merchantQuarter } from './merchant-quarter.js';
import { historicQuarter, excavation } from './historic-quarters.js';

const sides = [-1, 1];

// Recess the glazing behind the arch so its jambs cast a visible shadow.
function portal(ctx, x, y, z, w, h, stone, pointed = false, glass = 'archShadow') {
  addBox(ctx, w * 0.72, h * 0.88, 0.005, glass, x, y, z);
  addArchedWall(ctx, w, h, 0.010, w * 0.64, h * 0.84, stone, x, y, z + 0.007,
    0, 1, 1, 1, { pointed });
  if (ctx.hi) addBox(ctx, w + 0.004, 0.004, 0.015, 'travertineLt', x, y + h, z + 0.006);
}

// A four-sided frustum with dimensions measured across the flats.
function taper(ctx, bottom, top, height, mat, x, y, z) {
  return addCyl(ctx, top / Math.SQRT2, bottom / Math.SQRT2, height, 4, mat, x, y, z, 0, Math.PI / 4);
}

function stairs(ctx, width, y, z, rise, run, count) {
  for (let i = 0; i < count; i++) {
    addBox(ctx, width, rise * (i + 1), run + 0.001, i % 2 ? 'travertine' : 'marbleWarm',
      0, y, z - run * i);
  }
}

// Projecting limestone trim casts a shadow across the recessed, alternating
// panes. Rows can run across the garden front or along the returning wings.
function palaceBays(ctx, x, z, count, spacing, top, angle) {
  const dx = Math.cos(angle), dz = -Math.sin(angle);
  const trim = (u, out, w, h, d, y, mat) => addBox(ctx, w, h, d, mat,
    x + dx * u - dz * out, y, z + dz * u + dx * out, 0, angle);
  const floors = top > 0.095 ? 3 : 2;
  const rise = (top - 0.024) / floors;
  trim(0, 0, count * spacing, 0.004, 0.005, 0.022, 'travertineLt');
  for (let floor = 0; floor < floors; floor++) {
    const base = 0.024 + rise * floor;
    const height = rise * (floor === 1 ? 0.62 : 0.50);
    const w = spacing * 0.48;
    trim(0, 0, count * spacing, 0.002, 0.004, base + rise - 0.003, 'marbleWarm');
    for (let i = 0; i < count; i++) {
      const u = (i - (count - 1) / 2) * spacing;
      const sill = base + 0.004;
      const glazing = (i + floor * 2) % 3 === 1 ? 'windowAmber' : 'operaGlass';
      trim(u, 0.0006, w, height, 0.0016, sill, glazing);
      if (!ctx.hi) continue;
      trim(u, 0.0016, w + 0.0024, 0.0016, 0.0025, sill - 0.001, 'marbleWarm');
      trim(u, 0.0016, 0.0008, height, 0.0008, sill, 'marbleWarm');
      trim(u, 0.0016, w, 0.0009, 0.0009, sill + height * 0.66, 'marbleWarm');
      if (floor === 1) trim(u, 0.0016, w + 0.003, 0.002, 0.0025, sill + height, 'marble');
    }
  }
  for (let i = 0; i <= count; i++) {
    const u = spacing * (i - count / 2);
    trim(u, 0.001, 0.0026, top - 0.026, 0.003, 0.026, 'marbleWarm');
    if (ctx.hi) trim(u, 0.001, 0.0042, 0.003, 0.0045, top - 0.005, 'marble');
  }
}

function dam(ctx) {
  const n = ctx.hi ? 24 : 10;
  addCyl(ctx, 0.146, 0.150, 0.012, n * 2, 'turquoise');

  // All three footprints follow the same upstream arc, so the reservoir
  // meets the concrete face even at the coarser globe resolution.
  function curvedLayer(name, offset, width, y, height, material) {
    attachMesh(ctx, `dam_${name}_${n}`, () => {
      const shape = new Shape();
      for (let i = 0; i <= n; i++) {
        const t = 2 * i / n - 1;
        const depth = 0.038 * (1 - t * t) - offset;
        if (i === 0) shape.moveTo(-0.120, depth);
        else shape.lineTo(0.120 * t, depth);
      }
      const inset = name === 'lake' ? 1 : 0; // The lake shares both endpoints with the wall.
      for (let i = n - inset; i >= inset; i--) {
        const t = 2 * i / n - 1;
        if (name === 'lake') shape.lineTo(0.120 * Math.sin(t * HALF_PI), 0.130 * Math.cos(t * HALF_PI));
        else shape.lineTo(0.120 * t, 0.038 * (1 - t * t) - offset - width);
      }
      return new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    }, material, 0, y, 0, -HALF_PI);
  }
  curvedLayer('lake', 0, 0, 0.011, 0.095, 'oceanDeep');
  curvedLayer('wall', 0, 0.025, 0.011, 0.105, 'graniteLt');
  curvedLayer('crest', -0.003, 0.031, 0.116, 0.008, 'marbleWarm');
  for (const side of sides) {
    addCyl(ctx, 0.024, 0.038, 0.119, 7, 'granite', side * 0.118, 0.010, 0.008);
    addCyl(ctx, 0.023, 0.025, 0.006, 7, 'olive', side * 0.118, 0.129, 0.008);
    addBox(ctx, 0.024, 0.023, 0.026, 'travertineLt', side * 0.076, 0.124, -0.010);
    addBox(ctx, 0.026, 0.008, 0.028, 'slateRoof', side * 0.076, 0.140, -0.010);
    if (ctx.hi) addTree(ctx, 'pine', side * 0.119, 0.135, 0.009, 0.72);
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.023;
    const z = -0.013 + 0.038 * (x / 0.120) ** 2;
    addBox(ctx, 0.020, 0.016, 0.010, 'slateRoof', x, 0.094, z);
    addStrut(ctx, [x, 0.097, z + 0.004], [x, 0.014, 0.054], 0.017, 0.009, 'turquoise');
    addDome(ctx, 0.014, 0.5, 7, 3, 'waterFoam', x, 0.012, 0.055);
    if (ctx.hi) addStrut(ctx, [x, 0.094, z + 0.009], [x, 0.015, 0.060], 0.003, 0.003, 'waterFoam');
  }
}

function stoneFort(ctx, city) {
  const stone = city ? 'sandstone' : 'limestone';
  const h = city ? 0.098 : 0.070;
  addCyl(ctx, 0.145, 0.150, 0.013, ctx.hi ? 24 : 14, city ? 'sandLight' : 'turquoise');
  addBox(ctx, 0.196, 0.020, 0.156, 'travertine', 0, 0.012, 0);
  for (const s of sides) {
    addBox(ctx, 0.026, h - 0.028, 0.130, stone, s * 0.083, 0.028, 0);
    addBox(ctx, 0.009, 0.010, 0.130, 'travertineLt', s * 0.092, h, 0);
    addBox(ctx, 0.166, h - 0.028, 0.024, stone, 0, 0.028, s * 0.066);
    addBox(ctx, 0.166, 0.010, 0.009, 'travertineLt', 0, h, s * 0.074);
    for (const end of sides) {
      const x = s * 0.085, z = end * 0.065;
      if (city) {
        const top = end > 0 ? 0.126 : 0.157;
        taper(ctx, 0.060, 0.048, top - 0.013, stone, x, 0.013, z);
        addBox(ctx, 0.054, 0.009, 0.054, 'travertine', x, top, z);
        addBox(ctx, 0.007, 0.019, 0.052, 'archShadow', x, top - 0.032, z);
        for (const a of sides) for (const b of sides)
          addBox(ctx, 0.012, 0.014, 0.012, stone, x + a * 0.020, top + 0.009, z + b * 0.020);
      } else {
        const yaw = Math.atan2(s, end);
        addCyl(ctx, 0.039, 0.048, 0.062, 5, stone, x, 0.012, z, 0, yaw);
        addCyl(ctx, 0.041, 0.041, 0.008, 5, 'travertineLt', x, 0.074, z, 0, yaw);
        const tx = x + s * 0.016, tz = z + end * 0.012;
        addCyl(ctx, 0.013, 0.015, 0.026, 8, 'ochrePlaza', tx, 0.082, tz);
        addBox(ctx, 0.005, 0.012, 0.029, 'archShadow', tx, 0.092, tz);
        addDome(ctx, 0.016, 0.78, 8, 4, 'terracotta', tx, 0.108, tz);
      }
    }
    if (city || ctx.hi) for (let i = -2; i <= 2; i++)
      addBox(ctx, 0.012, 0.011, 0.010, stone, i * 0.023, h + 0.010, s * 0.074);
  }
  portal(ctx, 0, 0.032, 0.080, 0.050, 0.052, 'marbleWarm', city);
  stairs(ctx, 0.048, 0.013, 0.128, 0.005, 0.010, 4);
  if (city) {
    // Terraced dwellings climb toward a domed sanctuary.
    for (const [x, z, top] of [[-0.043, 0.018, 0.122], [0.043, 0.010, 0.139], [0, -0.026, 0.166]]) {
      addBox(ctx, 0.056, top - 0.032, 0.050, 'travertine', x, 0.032, z);
      addBox(ctx, 0.060, 0.006, 0.054, 'marbleWarm', x, top, z);
      for (const s of sides) portal(ctx, x + s * 0.013, top - 0.031, z + 0.026, 0.018, 0.025, stone, true);
    }
    addDome(ctx, 0.030, 1.1, ctx.hi ? 16 : 8, 6, 'verdigris', 0, 0.172, -0.026);
  } else {
    addBox(ctx, 0.114, 0.063, 0.044, 'ochrePlaza', 0, 0.032, -0.031);
    addGableRoof(ctx, 0.122, 0.052, 0.020, 'terracotta', 0, 0.095, -0.031);
    for (let i = -2; i <= 2; i++) portal(ctx, i * 0.022, 0.060, -0.008, 0.019, 0.031, 'whitewash');
    addCyl(ctx, 0.002, 0.003, 0.153, 6, 'woodDark', -0.017, 0.032, 0.012);
    addBox(ctx, 0.052, 0.027, 0.004, 'crimson', 0.009, 0.155, 0.012);
    addSphere(ctx, 0.004, 6, 4, 'gold', -0.017, 0.185, 0.012);
  }
}

function oldTown(ctx) {
  // Paired guild houses frame the arcaded town hall and clock tower.
  for (const s of sides) {
    for (const [offset, z, top, wall] of [[0.051, -0.044, 0.119, s > 0 ? 'ochrePlaza' : 'brick'],
      [0.095, -0.019, 0.092, s > 0 ? 'brick' : 'pastelBlue']]) {
      const x = s * offset;
      addBox(ctx, 0.044, top - 0.014, 0.074, wall, x, 0.014, z);
      addGableRoof(ctx, 0.074, 0.044, 0.036, 'slateRoof', x, top, z, HALF_PI);
      for (let i = 0; i < 4; i++) {
        const w = 0.044 - i * 0.011;
        addBox(ctx, w, 0.010, 0.009, wall, x, top + i * 0.010, z + 0.040);
        if (ctx.hi) addBox(ctx, w + 0.002, 0.002, 0.011, 'marbleWarm', x, top + i * 0.010 + 0.008, z + 0.040);
      }
      for (const dx of sides) for (const y of [0.046, 0.071])
        addBox(ctx, 0.009, 0.015, 0.004, 'windowAmber', x + dx * 0.010, y, z + 0.037);
      addBox(ctx, 0.014, 0.026, 0.005, 'woodDark', x, 0.014, z + 0.037);
    }
    addTree(ctx, 'broadleaf', s * 0.088, 0.014, 0.066, 0.94);
  }
  addBox(ctx, 0.058, 0.151, 0.070, 'marbleWarm', 0, 0.014, -0.030);
  for (const x of [-0.022, 0, 0.022]) portal(ctx, x, 0.014, 0.007, 0.022, 0.048, 'travertine');
  for (const y of [0.062, 0.110, 0.161]) addBox(ctx, 0.067, 0.006, 0.080, 'brick', 0, y, -0.030);
  for (const x of [-0.016, 0, 0.016]) addBox(ctx, 0.009, 0.023, 0.005, 'archShadow', x, 0.076, 0.005);
  addCyl(ctx, 0.019, 0.019, 0.005, 12, 'slateRoof', 0, 0.139, 0.005, HALF_PI);
  addBox(ctx, 0.003, 0.014, 0.003, 'gold', 0, 0.139, 0.011);
  addBox(ctx, 0.011, 0.003, 0.003, 'gold', 0.005, 0.138, 0.011);
  addPyramid(ctx, 0.039, 0.066, 'verdigris', 0, 0.167, -0.030);
  addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.233, -0.030);
}

export const builders = {
  // 4. Historic Multi-Arched Stone Bridge & Aqueduct (Stari Most, Charles Bridge, Chapel Bridge, Segovia)
  aqueduct_bridge(ctx, { variant } = {}) {
    if (variant === 'dam') return dam(ctx);
    const hi = ctx.hi;
    // Shimmering turquoise river flowing beneath the historic bridge
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Rocky stone river embankments on both banks
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald', -0.102, 0.010, 0);
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald',  0.102, 0.010, 0);

    // Rising spans meet at shared piers, with a continuous parapet above.
    for (const i of [-1, 0, 1]) {
      const x = i * 0.062;
      const h = i ? 0.078 : 0.092;
      addArchedWall(ctx, 0.062, h, 0.040, 0.048, h - 0.010, 'limestone', x, 0.010, 0);
      addBox(ctx, 0.062, 0.006, 0.048, 'travertine', x, h + 0.010, 0);
      for (const side of sides) {
        addBox(ctx, 0.062, 0.010, 0.006, 'marbleWarm', x, h + 0.016, side * 0.021);
        if (hi) addTorus(ctx, 0.026, 0.003, 4, 10, 'travertine', x, h - 0.024, side * 0.020, 0, 0, 0, Math.PI);
      }
    }
    for (const side of sides) {
      const x = side * 0.031;
      addCyl(ctx, 0.010, 0.016, 0.042, 6, 'graniteLt', x, 0.011, 0);
      addBox(ctx, 0.016, 0.026, 0.046, 'travertine', x, 0.090, 0);
      addSphere(ctx, 0.006, 6, 4, 'lanternWarm', x, 0.121, 0.020);
      const tx = side * 0.103;
      addBox(ctx, 0.038, 0.062, 0.054, 'travertine', tx, 0.037, 0);
      addArchedWall(ctx, 0.054, 0.064, 0.038, 0.030, 0.050, 'marbleWarm', tx, 0.099, 0, HALF_PI);
      addBox(ctx, 0.042, 0.024, 0.058, 'limestone', tx, 0.163, 0);
      addBox(ctx, 0.012, 0.016, 0.060, 'operaGlass', tx, 0.167, 0);
      addPyramid(ctx, 0.032, 0.048, 'terracotta', tx, 0.187, 0);
      addTree(ctx, 'cypress', tx, 0.064, side * 0.052, 0.85);
    }
  },

  // 5. Nomadic Steppe Yurt / Ger & Golden Highlands (Mongolia, Kazakhstan, Kyrgyzstan, Uzbekistan!)
  steppe_yurt(ctx) {
    const hi = ctx.hi;
    // Sweeping sunlit golden-olive Central Asian steppe plateau
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'steppeGrass', 0, 0, 0);
    // Rolling golden Altai/steppe hills framing the horizon
    addDome(ctx, 0.067, 0.72, hi ? 12 : 8, 5, 'olive',      -0.066, 0.010, -0.062);
    addDome(ctx, 0.064, 0.82, hi ? 12 : 8, 5, 'steppeGrass', 0.064, 0.010, -0.068);
    addCone(ctx, 0.054, 0.138, 6, 'graniteLt', 0.008, 0.010, -0.076);
    addCone(ctx, 0.032, 0.080, 6, 'snow',      0.008, 0.072, -0.076);

    // HERO MONGOLIAN / KYRGYZ WHITE FELT YURT (GER)!
    const ySegs = hi ? 18 : 12;
    const gx = -0.012;
    const gz =  0.024;
    // White circular felt drum wall + decorative crimson & gold woven lattice belt bands!
    addCyl(ctx, 0.068, 0.070, 0.064, ySegs, 'whitewash', gx, 0.014, gz);
    addCyl(ctx, 0.071, 0.071, 0.009, ySegs, 'crimson',   gx, 0.042, gz);
    addCyl(ctx, 0.0705, 0.0705, 0.006, ySegs, 'gold',    gx, 0.072, gz);
    // Sloped conical felt roof + carved wooden TOONO crown smoke-ring!
    addCone(ctx, 0.073, 0.056, ySegs, 'marbleWarm', gx, 0.076, gz);
    addCyl(ctx, 0.016, 0.018, 0.014, ySegs, 'vermilion', gx, 0.124, gz);
    addTorus(ctx, 0.016, 0.003, 4, ySegs, 'gold', gx, 0.138, gz, HALF_PI, 0, 0);
    // Painted orange-vermilion wooden yurt doorway & warm hearth glow!
    addBox(ctx, 0.022, 0.046, 0.012, 'vermilion',   gx, 0.014, gz + 0.066);
    addBox(ctx, 0.014, 0.032, 0.014, 'windowAmber', gx, 0.020, gz + 0.068);

    // Radial roof ropes terminate at the timber smoke ring.
    const ropes = hi ? 14 : 7;
    for (let i = 0; i < ropes; i++) {
      const a = i * 2 * Math.PI / ropes;
      const point = (r, y) => [gx + r * Math.sin(a), y, gz + r * Math.cos(a)];
      addStrut(ctx, point(0.073, 0.077), point(0.016, 0.122), 0.003, 0.003, 'woodWarm');
      if (hi && i) addStrut(ctx, point(0.070, 0.015), point(0.069, 0.076), 0.002, 0.002, 'adobe');
    }
    addBox(ctx, 0.034, 0.006, 0.017, 'woodDark', gx, 0.060, gz + 0.068);
    addBox(ctx, 0.034, 0.004, 0.033, 'crimson', gx, 0.014, gz + 0.091);

    // Companion smaller family yurt beside it + wooden hitching post with fluttering steppe banner!
    addCyl(ctx, 0.036, 0.038, 0.036, 12, 'whitewash', 0.089, 0.014, 0.059);
    addCyl(ctx, 0.039, 0.039, 0.006, 12, 'cobalt',    0.089, 0.030, 0.059);
    addCone(ctx, 0.040, 0.032, 12, 'marbleWarm',      0.089, 0.050, 0.059);
    addCyl(ctx, 0.003, 0.004, 0.098, 5, 'woodWarm',  -0.088, 0.014, 0.048);
    addBox(ctx, 0.024, 0.012, 0.003, 'cobalt',       -0.076, 0.096, 0.048);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', gx + 0.026, 0.024, gz + 0.072);
  },

  // 6. Historic Colonial Plaza & Bell Tower (Colonia del Sacramento, Havana, Cartagena, Quito, Pelourinho)
  colonial_plaza(ctx, { biome, variant } = {}) {
    if (variant === 'quayside' || variant === 'shophouses') return merchantQuarter(ctx, variant);
    const hi = ctx.hi;
    // Sun-warmed cobbled limestone town plaza
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'travertineLt', 0, 0, 0);
    // Central circular turquoise plaza fountain!
    addCyl(ctx, 0.026, 0.028, 0.012, 10, 'marbleWarm', 0.004, 0.014, 0.056);
    addCyl(ctx, 0.020, 0.020, 0.010, 10, 'turquoise',  0.004, 0.018, 0.056);
    addCyl(ctx, 0.004, 0.006, 0.024, 6,  'marble',     0.004, 0.020, 0.056);

    if (variant === 'old_town') return oldTown(ctx);

    // Iconic whitewashed & ochre BAROQUE CHURCH BELL TOWER anchoring the plaza (back-left)!
    addBox(ctx, 0.082, 0.084, 0.068, 'whitewash', -0.024, 0.014, -0.036);
    addGableRoof(ctx, 0.086, 0.072, 0.028, 'terracotta', -0.024, 0.098, -0.036, 0);
    addBox(ctx, 0.036, 0.112, 0.036, 'ochrePlaza', -0.056, 0.014, -0.022);
    addArchedWall(ctx, 0.036, 0.044, 0.036, 0.022, 0.038, 'ochrePlaza', -0.056, 0.126, -0.022);
    addCyl(ctx, 0.004, 0.010, 0.015, 8, 'gold', -0.056, 0.143, -0.022);
    for (const y of [0.120, 0.166]) addBox(ctx, 0.042, 0.006, 0.042, 'marble', -0.056, y, -0.022);
    portal(ctx, -0.012, 0.014, 0, 0.038, 0.052, 'travertine');
    addTorus(ctx, 0.011, 0.003, 4, 10, 'ochrePlaza', -0.012, 0.081, -0.001);
    addGableRoof(ctx, 0.012, 0.056, 0.024, 'marbleWarm', -0.012, 0.098, -0.002, HALF_PI);

    addDome(ctx, 0.020, 1.15, hi ? 12 : 8, 5, 'terracotta', -0.056, 0.170, -0.022);
    addCyl(ctx, 0.002, 0.003, 0.022, 4, 'gold', -0.056, 0.192, -0.022);

    // Colorful arcaded colonial townhomes framing the cobbled square (coral, pastel-blue, ochre)!
    addBox(ctx, 0.064, 0.068, 0.054, 'pastelCoral', 0.056, 0.014, -0.024);
    addGableRoof(ctx, 0.068, 0.058, 0.022, 'terracottaDk', 0.056, 0.082, -0.024, 0);
    for (const x of [0.038, 0.056, 0.074]) addBox(ctx, 0.010, 0.020, 0.058, 'operaGlass', x, 0.052, -0.024);
    addBox(ctx, 0.066, 0.005, 0.016, 'marble', 0.056, 0.048, 0.008);
    if (hi) for (let i = 0; i < 8; i++) addBox(ctx, 0.003, 0.010, 0.003, 'ironDark', 0.028 + i * 0.008, 0.053, 0.014);
    // Real front arched colonnade loggia on the colonial townhouse!
    for (const ax of [0.038, 0.056, 0.074]) {
      addArchedWall(ctx, 0.019, 0.034, 0.008, 0.012, 0.024, 'marbleWarm', ax, 0.014, 0.006, 0, 1, 1, 1, { segs: 4 });
    }

    addBox(ctx, 0.044, 0.058, 0.056, 'pastelBlue', -0.078, 0.014, 0.034);
    addGableRoof(ctx, 0.048, 0.060, 0.020, 'terracotta', -0.078, 0.072, 0.034, HALF_PI);
    addBox(ctx, 0.048, 0.016, 0.034, 'windowAmber', -0.078, 0.042, 0.034);

    const warm = ['island', 'savanna', 'tropical', 'mediterranean'].includes(biome);
    addTree(ctx, warm ? 'palm' : 'broadleaf', 0.076, 0.014, 0.058, 1.15);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.018, 0.042, 0.010);
  },

  mosque_minaret(ctx, { biome, variant } = {}) {
    if (variant === 'sahel') {
      addCyl(ctx, 0.144, 0.15, 0.012, 16, 'sandLight');
      addBox(ctx, 0.182, 0.078, 0.121, 'adobe', 0, 0.012, -0.012);
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.028, h = i === 0 ? 0.232 : i % 2 ? 0.114 : 0.09;
        taper(ctx, i ? 0.027 : 0.05, i ? 0.012 : 0.024, h, 'sandstone', x, 0.012, 0.052);
        addCone(ctx, i ? 0.007 : 0.016, 0.02, 6, 'adobe', x, h + 0.012, 0.052);
        for (let j = 1; j * 0.026 < h; j++) {
          addBox(ctx, 0.004, 0.005, i ? 0.05 : 0.071, 'woodDark', x, 0.012 + 0.026 * j, 0.052);
        }
      }
      for (const side of sides) {
        portal(ctx, 0.043 * side, 0.012, 0.049, 0.019, 0.042, 'adobe', true);
        taper(ctx, 0.028, 0.016, 0.102, 'sandstone', side * 0.082, 0.012, -0.068);
      }
      return;
    }
    const tile = biome === 'steppe' ? 'cobalt' : biome === 'desert' ? 'turquoise' : 'gold';
    const stone = biome === 'desert' ? 'marbleWarm' : 'marble';
    const n = ctx.hi ? 18 : 10;
    addBox(ctx, 0.214, 0.016, 0.182, 'travertine', 0, 0, 0);
    addBox(ctx, 0.146, 0.084, 0.112, stone, 0, 0.016, -0.014);
    addBox(ctx, 0.152, 0.007, 0.118, tile, 0, 0.097, -0.014);
    addCyl(ctx, 0.051, 0.055, 0.026, n, stone, 0, 0.104, -0.014);
    addCyl(ctx, 0.054, 0.054, 0.007, n, 'gold', 0, 0.124, -0.014);
    addOnionDome(ctx, 0.055, 0.094, n, tile, 0, 0.130, -0.014);
    addCone(ctx, 0.005, 0.032, 6, 'gold', 0, 0.220, -0.014);
    addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.234, -0.014);
    portal(ctx, 0, 0.016, 0.043, 0.054, 0.096, tile, true, 'operaGlass');
    addArchedWall(ctx, 0.064, 0.102, 0.012, 0.044, 0.088, stone, 0, 0.016, 0.061, 0, 1, 1, 1, { pointed: true });
    addBox(ctx, 0.036, 0.003, 0.024, 'turquoise', 0, 0.016, 0.079);
    for (const s of sides) {
      for (const x of [0.042, 0.062]) portal(ctx, s * x, 0.026, 0.043, 0.020, 0.056, stone, true, 'windowAmber');
      for (const z of [-0.055, 0.027]) {
        addCyl(ctx, 0.017, 0.018, 0.013, 8, stone, s * 0.058, 0.104, z);
        addDome(ctx, 0.018, 1.2, 8, 4, tile, s * 0.058, 0.117, z);
      }
      const x = s * 0.089;
      addCyl(ctx, 0.013, 0.018, 0.046, 8, 'travertineLt', x, 0.016, 0.044);
      addCyl(ctx, 0.008, 0.013, 0.150, 8, stone, x, 0.062, 0.044);
      for (const y of [0.133, 0.186]) {
        addCyl(ctx, 0.017, 0.010, 0.010, 8, stone, x, y, 0.044);
        addCyl(ctx, 0.017, 0.017, 0.006, 8, tile, x, y + 0.010, 0.044);
      }
      addCyl(ctx, 0.009, 0.009, 0.012, 8, 'lanternWarm', x, 0.210, 0.044);
      addCone(ctx, 0.014, 0.048, 8, tile, x, 0.222, 0.044);
      if (ctx.hi) for (const z of [-0.048, -0.014, 0.020]) {
        addBox(ctx, 0.149, 0.042, 0.014, 'operaGlass', 0, 0.040, z);
      }
    }
  },

  cathedral_spire(ctx, { variant } = {}) {
    if (variant) return sanctuary(ctx, variant);
    addBox(ctx, 0.178, 0.014, 0.214, 'limestone', 0, 0, 0);
    addBox(ctx, 0.070, 0.124, 0.158, 'travertine', 0, 0.014, -0.010);
    addGableRoof(ctx, 0.166, 0.082, 0.054, 'slateRoof', 0, 0.138, -0.010, HALF_PI);
    addBox(ctx, 0.156, 0.100, 0.046, 'limestone', 0, 0.014, -0.026);
    addGableRoof(ctx, 0.162, 0.054, 0.050, 'slateBlue', 0, 0.114, -0.026);
    addCyl(ctx, 0.028, 0.029, 0.100, 10, 'limestone', 0, 0.014, -0.084);
    addCone(ctx, 0.032, 0.042, 10, 'slateBlue', 0, 0.114, -0.084);
    addCone(ctx, 0.015, 0.088, 8, 'verdigris', 0, 0.178, -0.026);
    portal(ctx, 0, 0.014, 0.071, 0.050, 0.065, 'marbleWarm', true, 'operaGlass');
    addCyl(ctx, 0.021, 0.021, 0.007, 12, 'windowAmber', 0, 0.107, 0.068, HALF_PI);
    addTorus(ctx, 0.022, 0.004, 5, 12, 'marble', 0, 0.107, 0.075);
    for (let i = 0; i < (ctx.hi ? 6 : 3); i++) {
      const a = Math.PI * i / (ctx.hi ? 6 : 3);
      addStrut(ctx, [-0.021 * Math.cos(a), 0.107 - 0.021 * Math.sin(a), 0.076],
        [0.021 * Math.cos(a), 0.107 + 0.021 * Math.sin(a), 0.076], 0.003, 0.003, 'limestone');
    }
    for (const s of sides) {
      const x = s * 0.048;
      addBox(ctx, 0.042, 0.142, 0.048, 'limestone', x, 0.014, 0.060);
      portal(ctx, x, 0.032, 0.085, 0.026, 0.074, 'travertine', true, 'windowAmber');
      addArchedWall(ctx, 0.042, 0.050, 0.044, 0.020, 0.044, 'marbleWarm', x, 0.156, 0.060, 0, 1, 1, 1, { pointed: true });
      for (const y of [0.128, 0.151, 0.206]) addBox(ctx, 0.048, 0.006, 0.052, 'travertine', x, y, 0.060);
      addCone(ctx, 0.028, 0.110, 8, 'slateRoof', x, 0.212, 0.060);
      if (ctx.hi) for (const dx of sides) for (const dz of sides) {
        addPyramid(ctx, 0.006, 0.036, 'limestone', x + dx * 0.019, 0.212, 0.060 + dz * 0.020);
      }
      for (const z of [-0.076, 0.014, 0.039]) {
        addBox(ctx, 0.013, 0.071, 0.014, 'travertine', s * 0.070, 0.014, z);
        addPyramid(ctx, 0.009, 0.028, 'slateBlue', s * 0.070, 0.085, z);
        addStrut(ctx, [s * 0.070, 0.073, z], [s * 0.034, 0.121, z], 0.010, 0.010, 'marbleWarm');
        if (ctx.hi) addBox(ctx, 0.073, 0.060, 0.010, 'operaGlass', 0, 0.064, z);
      }
    }
  },

  pagoda_temple(ctx, { variant } = {}) {
    if (variant === 'dzong' || variant === 'temple_hall') {
      const dzong = variant === 'dzong';
      addCyl(ctx, 0.145, 0.15, 0.012, 18, dzong ? 'olive' : 'sandLight');
      addBox(ctx, 0.204, 0.016, 0.147, 'graniteLt', 0, 0.012, 0);
      stairs(ctx, 0.052, 0.012, 0.113, 0.004, 0.011, 4);
      for (const i of [-1, 0, 1]) {
        const x = i * 0.068, z = i ? -0.02 : 0.012;
        const h = i ? 0.056 : dzong ? 0.142 : 0.078;
        const w = i ? 0.054 : 0.078;
        addBox(ctx, w, h, 0.087, 'whitewash', x, 0.028, z);
        addBox(ctx, w + 0.005, 0.014, 0.092, 'crimson', x, 0.017 + h, z);
        for (const side of sides) {
          addBox(ctx, 0.008, h * 0.45, 0.089, 'woodDark', x + w * side * 0.32, 0.028 + h * 0.31, z);
          if (ctx.hi) addBox(ctx, 0.004, h * 0.32, 0.09, 'windowAmber', x + w * side * 0.32, 0.028 + h * 0.35, z);
        }
        for (let j = 0; j < (i ? 1 : dzong ? 2 : 3); j++) {
          const y = 0.031 + h + j * 0.022;
          addGableRoof(ctx, w + 0.021 - j * 0.012, 0.109 - j * 0.01, 0.034, dzong ? 'terracottaDk' : 'vermilion', x, y, z);
          const eave = w + 0.019 - j * 0.012;
          addBox(ctx, eave, 0.004, 0.004, 'gold', x, y + 0.032, z);
          for (const side of sides) {
            const edge = z + side * (0.054 - j * 0.005);
            addBox(ctx, eave, 0.004, 0.004, dzong ? 'woodDark' : 'gold', x, y, edge);
            if (dzong) continue;
            for (const end of sides) {
              addStrut(ctx, [x + end * eave * 0.42, y, edge],
                [x + end * eave * 0.54, y + 0.017, edge + side * 0.009], 0.004, 0.004, 'gold');
            }
          }
        }
      }
      addBox(ctx, 0.023, 0.041, 0.006, 'woodDark', 0, 0.028, 0.056);
      return;
    }
    addBox(ctx, 0.192, 0.014, 0.192, 'granite', 0, 0, 0);
    addBox(ctx, 0.166, 0.013, 0.166, 'limestone', 0, 0.014, 0);
    stairs(ctx, 0.054, 0, 0.117, 0.00675, 0.010, 4);
    for (let i = 0; i < 4; i++) {
      const y = 0.027 + i * 0.056;
      const w = 0.105 - i * 0.015;
      const r = 0.097 - i * 0.012;
      addBox(ctx, w, 0.044, w, 'crimson', 0, y, 0);
      addBox(ctx, w + 0.003, 0.021, w + 0.003, 'windowAmber', 0, y + 0.011, 0);
      for (const s of sides) {
        addBox(ctx, w + 0.009, 0.037, 0.008, 'vermilion', 0, y, s * w * 0.48);
        addBox(ctx, 0.008, 0.037, w + 0.009, 'vermilion', s * w * 0.48, y, 0);
        if (ctx.hi) addBox(ctx, 0.006, 0.032, w + 0.006, 'woodDark', s * w * 0.16, y, 0);
      }
      addBox(ctx, w + 0.030, 0.007, w + 0.030, 'woodDark', 0, y + 0.036, 0);
      taper(ctx, r * 2, r * 1.42, 0.009, 'slateRoof', 0, y + 0.042, 0);
      addPyramid(ctx, r * 0.72, i === 3 ? 0.041 : 0.023, 'slateBlue', 0, y + 0.050, 0);
      // The fascia follows the flare of the hip rafters up to each corner.
      if (ctx.hi) for (const s of sides) for (const end of sides) {
        addStrut(ctx, [0, y + 0.042, s * r], [end * r, y + 0.055, s * r], 0.005, 0.005, 'slateRoof');
        addStrut(ctx, [s * r, y + 0.042, 0], [s * r, y + 0.055, end * r], 0.005, 0.005, 'slateRoof');
      }
      for (const sx of sides) for (const sz of sides) {
        addStrut(ctx, [sx * r * 0.64, y + 0.049, sz * r * 0.64],
          [sx * r * 1.05, y + 0.060, sz * r * 1.05], 0.007, 0.007, 'gold');
        if (ctx.hi) addSphere(ctx, 0.004, 5, 3, 'lanternWarm', sx * r, y + 0.054, sz * r);
      }
    }
    addCone(ctx, 0.006, 0.057, 8, 'gold', 0, 0.281, 0);
    for (let i = 0; i < 4; i++) addCyl(ctx, 0.010 - 0.0015 * i, 0.011 - 0.0015 * i, 0.004, 8, 'gold', 0, 0.289 + i * 0.009, 0);
  },

  ancient_ruins(ctx) {
    addCyl(ctx, 0.140, 0.148, 0.014, 16, 'sandLight', 0, 0, 0);
    for (let i = 0; i < 3; i++) addBox(ctx, 0.212 - i * 0.012, 0.010, 0.152 - i * 0.012,
      i === 1 ? 'travertine' : 'limestone', 0, 0.014 + i * 0.010, 0);
    for (const z of [-0.046, 0.046]) for (let i = 0; i < 4; i++) {
      const x = -0.072 + i * 0.048;
      const h = z < 0 || i < 2 ? 0.126 : i === 2 ? 0.072 : 0.030;
      addBox(ctx, 0.032, 0.009, 0.032, 'travertine', x, 0.044, z);
      addCyl(ctx, 0.010, 0.013, h, ctx.hi ? 12 : 8, 'marbleWarm', x, 0.053, z);
      if (ctx.hi) for (let j = 1; j * 0.032 < h; j++) {
        const r = 0.0135 - 0.003 * j * 0.032 / h;
        addCyl(ctx, r, r, 0.002, 12, 'travertine', x, 0.053 + j * 0.032, z);
      }
      if (h === 0.126) {
        addCyl(ctx, 0.016, 0.010, 0.009, 8, 'travertineLt', x, 0.179, z);
        addBox(ctx, 0.033, 0.006, 0.033, 'marble', x, 0.188, z);
      }
    }
    addBox(ctx, 0.180, 0.020, 0.032, 'travertine', 0, 0.194, -0.046);
    addBox(ctx, 0.086, 0.020, 0.032, 'travertine', -0.047, 0.194, 0.046);
    addBox(ctx, 0.032, 0.020, 0.060, 'travertine', -0.072, 0.194, 0);
    addBox(ctx, 0.188, 0.007, 0.038, 'marbleWarm', 0, 0.214, -0.046);
    addGableRoof(ctx, 0.036, 0.184, 0.033, 'limestone', 0, 0.221, -0.046, HALF_PI);
    for (const s of sides) addStrut(ctx, [0, 0.254, -0.046], [s * 0.096, 0.220, -0.046], 0.006, 0.042, 'marble');
    addCyl(ctx, 0.012, 0.013, 0.068, 8, 'marbleWarm', 0.002, 0.057, 0.010, HALF_PI, 1.86, 0);
    for (const x of [-0.062, -0.030, 0.034]) addBox(ctx, 0.026, 0.013, 0.020, 'travertine', x, 0.014, 0.093, 0, x * 12);
  },

  fortress_castle(ctx, { variant } = {}) {
    if (['ridge_fort', 'stone_keep', 'brick_keep'].includes(variant)) return courtyardCastle(ctx, variant);
    if (variant === 'bastion' || variant === 'citadel') return stoneFort(ctx, variant === 'citadel');
    const n = ctx.hi ? 12 : 8;
    addCyl(ctx, 0.134, 0.148, 0.024, 14, 'emerald', 0, 0, 0);
    addBox(ctx, 0.184, 0.014, 0.156, 'granite', 0, 0.024, 0);
    addBox(ctx, 0.086, 0.142, 0.074, 'travertine', 0, 0.038, -0.018);
    addBox(ctx, 0.094, 0.008, 0.082, 'marbleWarm', 0, 0.180, -0.018);
    addGableRoof(ctx, 0.098, 0.088, 0.055, 'terracotta', 0, 0.188, -0.018);
    for (const x of [-0.026, 0, 0.026]) portal(ctx, x, 0.130, 0.020, 0.022, 0.040, 'limestone', true, 'windowAmber');
    addCyl(ctx, 0.002, 0.002, 0.047, 5, 'ironDark', 0, 0.240, -0.018);
    addBox(ctx, 0.034, 0.018, 0.003, 'crimson', 0.017, 0.268, -0.018);
    addArchedWall(ctx, 0.160, 0.070, 0.022, 0.038, 0.054, 'limestone', 0, 0.038, 0.064);
    addArchedWall(ctx, 0.062, 0.082, 0.014, 0.034, 0.052, 'travertine', 0, 0.038, 0.082);
    addBox(ctx, 0.042, 0.008, 0.052, 'woodWarm', 0, 0.030, 0.107);
    addBox(ctx, 0.160, 0.070, 0.018, 'limestone', 0, 0.038, -0.064);
    for (const s of sides) {
      addBox(ctx, 0.018, 0.070, 0.128, 'limestone', s * 0.080, 0.038, 0);
      for (let i = -2; i <= 2; i++) {
        addBox(ctx, 0.014, 0.014, 0.020, 'marbleWarm', i * 0.024, 0.108, s * 0.064);
        if (ctx.hi) addBox(ctx, 0.020, 0.014, 0.012, 'marbleWarm', s * 0.080, 0.108, i * 0.021);
      }
      for (const z of [-0.064, 0.064]) {
        const x = s * 0.080;
        const top = z > 0 ? 0.156 : s < 0 ? 0.200 : 0.179;
        addCyl(ctx, 0.022, 0.029, top - 0.024, n, 'limestone', x, 0.024, z);
        addCyl(ctx, 0.028, 0.022, 0.014, n, 'graniteLt', x, top - 0.012, z);
        addBox(ctx, 0.007, 0.026, 0.049, 'archShadow', x, top - 0.046, z);
        addCone(ctx, 0.033, 0.074, n, 'slateBlue', x, top + 0.002, z);
        if (ctx.hi) addSphere(ctx, 0.004, 5, 3, 'gold', x, top + 0.076, z);
      }
    }
  },

  stepped_pyramid(ctx) {
    addCyl(ctx, 0.145, 0.150, 0.012, 16, 'olive', 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const w = 0.202 - i * 0.024;
      const y = 0.012 + i * 0.028;
      taper(ctx, w, w - 0.014, 0.022, 'sandstone', 0, y, 0);
      addBox(ctx, w - 0.006, 0.006, w - 0.006, 'travertineLt', 0, y + 0.022, 0);
      if (ctx.hi) for (const s of sides) addBox(ctx, 0.009, 0.020, w - 0.002, 'adobe', s * (w / 2 - 0.014), y, 0);
    }
    const count = ctx.hi ? 24 : 12;
    stairs(ctx, 0.046, 0.012, 0.131, 0.168 / count, 0.100 / count, count);
    for (const s of sides) addStrut(ctx, [s * 0.026, 0.016, 0.140], [s * 0.026, 0.184, 0.037], 0.010, 0.012, 'limestone');
    addBox(ctx, 0.066, 0.045, 0.050, 'limestone', 0, 0.180, -0.006);
    addBox(ctx, 0.025, 0.034, 0.054, 'archShadow', 0, 0.180, -0.006);
    addBox(ctx, 0.074, 0.009, 0.062, 'terracottaDk', 0, 0.225, -0.006);
    taper(ctx, 0.064, 0.043, 0.014, 'travertine', 0, 0.234, -0.006);
  },

  adobe_citadel(ctx, { variant } = {}) {
    if (variant === 'excavation' || variant === 'cliff_niches') return excavation(ctx, variant === 'cliff_niches');
    if (variant) return historicQuarter(ctx, variant);
    addCyl(ctx, 0.140, 0.148, 0.014, 16, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.160, 0.072, 0.126, 'adobe', 0, 0.014, -0.010);
    taper(ctx, 0.116, 0.084, 0.152, 'terracotta', 0, 0.060, -0.018);
    addBox(ctx, 0.090, 0.009, 0.090, 'sandstone', 0, 0.212, -0.018);
    for (const y of [0.112, 0.163]) {
      const w = 0.116 - (y - 0.060) * 0.21;
      for (const x of [-0.024, 0, 0.024]) {
        addBox(ctx, 0.009, 0.020, w + 0.003, 'archShadow', x, y, -0.018);
        addBox(ctx, 0.006, 0.006, w + 0.016, 'woodDark', x, y + 0.023, -0.018);
      }
    }
    portal(ctx, 0, 0.014, 0.054, 0.056, 0.085, 'terracottaDk', true);
    for (const s of sides) {
      for (const z of [-0.066, 0.048]) {
        const x = s * 0.078;
        const top = z > 0 ? 0.146 : 0.187;
        taper(ctx, 0.058, 0.038, top - 0.014, 'adobe', x, 0.014, z);
        addBox(ctx, 0.044, 0.009, 0.044, 'terracottaDk', x, top - 0.014, z);
        addBox(ctx, 0.042, 0.010, 0.042, 'sandstone', x, top - 0.005, z);
        addBox(ctx, 0.008, 0.021, 0.044, 'archShadow', x, top - 0.043, z);
        for (const dx of sides) for (const dz of sides) {
          taper(ctx, 0.011, 0.005, 0.022, 'adobe', x + dx * 0.015, top + 0.005, z + dz * 0.015);
        }
        if (ctx.hi) for (const dx of sides) addBox(ctx, 0.005, 0.005, 0.056, 'woodDark', x + dx * 0.010, top - 0.022, z);
      }
      for (const z of sides) taper(ctx, 0.018, 0.008, 0.035, 'adobe', s * 0.036, 0.221, -0.018 + z * 0.036);
    }
  },

  modern_skyline(ctx) {
    addCyl(ctx, 0.138, 0.146, 0.014, 16, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.192, 0.017, 0.138, 'slateRoof', 0, 0.014, -0.004);
    for (const [x, z, w, y, h, mat] of [
      [-0.015, -0.028, 0.068, 0.031, 0.158, 'glassSky'],
      [-0.015, -0.028, 0.054, 0.189, 0.069, 'glassSky'],
      [-0.015, -0.028, 0.038, 0.258, 0.046, 'steel'],
      [0.057, 0.022, 0.055, 0.031, 0.168, 'oceanDeep'],
      [0.069, -0.047, 0.045, 0.031, 0.094, 'steel'],
      [-0.010, 0.047, 0.044, 0.031, 0.072, 'slateBlue']
    ]) {
      addBox(ctx, w, h, w, mat, x, y, z);
      for (const s of sides) addBox(ctx, 0.005, h, w + 0.004, 'titanium', x + s * w / 2, y, z);
      addBox(ctx, w + 0.006, 0.006, w + 0.006, 'beaconCyan', x, y + h - 0.006, z);
      for (let i = 0.018; i < h - 0.012; i += ctx.hi ? 0.014 : 0.042) {
        addBox(ctx, w + 0.002, 0.004, w + 0.002, i < h * 0.54 ? 'windowAmber' : 'slateRoof', x, y + i, z);
      }
    }
    addCone(ctx, 0.008, 0.056, 6, 'titanium', -0.015, 0.304, -0.028);
    addSphere(ctx, 0.005, 6, 4, 'beaconCyan', -0.015, 0.360, -0.028);
    addCyl(ctx, 0.023, 0.029, 0.140, 10, 'steel', -0.068, 0.031, 0.036);
    addDome(ctx, 0.023, 0.9, 10, 4, 'glassSky', -0.068, 0.171, 0.036);
    for (let i = 0; i < 5; i++) {
      const r = 0.029 - i * 0.001;
      addCyl(ctx, r, r, 0.008, 10, 'oceanDeep', -0.068, 0.049 + i * 0.025, 0.036);
    }
    addBox(ctx, 0.045, 0.018, 0.024, 'titanium', 0.022, 0.138, 0.002, 0, -0.54);
  },

  lowland_palace(ctx, { variant = 'baroque' } = {}) {
    const roman = variant === 'roman';
    const renaissance = variant === 'renaissance';
    const wall = roman ? 'limestone' : renaissance ? 'travertineLt' : 'ochrePlaza';
    const roof = roman || renaissance ? 'terracotta' : 'slateRoof';
    addCyl(ctx, 0.144, 0.150, 0.012, ctx.hi ? 24 : 14, roman ? 'sandLight' : 'emerald', 0, 0, 0);
    addBox(ctx, 0.226, 0.010, 0.156, 'travertineLt', 0, 0.012, -0.006);
    addBox(ctx, 0.166, 0.072, 0.068, wall, 0, 0.022, -0.038);
    addBox(ctx, 0.172, 0.007, 0.074, 'marbleWarm', 0, 0.094, -0.038);
    addGableRoof(ctx, 0.170, 0.074, 0.028, roof, 0, 0.101, -0.038);
    for (const s of sides) {
      const x = s * 0.091;
      addBox(ctx, 0.046, 0.066, 0.122, wall, x, 0.022, -0.011);
      addGableRoof(ctx, 0.128, 0.050, 0.021, roof, x, 0.088, -0.011, HALF_PI);
      palaceBays(ctx, x + s * 0.023, -0.031, 5, 0.017, 0.088, s * HALF_PI);
      palaceBays(ctx, x - s * 0.023, 0.006, 2, 0.014, 0.088, -s * HALF_PI);
      palaceBays(ctx, x, -0.072, 3, 0.015, 0.088, Math.PI);
      palaceBays(ctx, s * 0.049, -0.072, 3, 0.012, 0.094, Math.PI);
      palaceBays(ctx, s * 0.049, -0.004, 3, 0.012, 0.094, 0);
      addBox(ctx, 0.049, 0.004, 0.091, 'marbleWarm', x, 0.085, -0.029);
      const top = roman ? 0.116 : 0.108;
      addBox(ctx, 0.052, top - 0.022, 0.048, wall, x, 0.022, 0.040);
      addBox(ctx, 0.056, 0.006, 0.052, 'marble', x, top, 0.040);
      palaceBays(ctx, x, 0.064, 3, 0.016, top, 0);
      for (const dx of sides) palaceBays(ctx, x + dx * 0.026, 0.040, 3, 0.015, top, dx * HALF_PI);
      if (roman) {
        for (const dx of [-0.020, 0, 0.020]) addBox(ctx, 0.010, 0.010, 0.050, wall, x + dx, top + 0.006, 0.040);
      } else {
        taper(ctx, 0.058, 0.033, 0.030, roof, x, top + 0.006, 0.040);
        addPyramid(ctx, 0.017, 0.009, roof, x, top + 0.036, 0.040);
        // Box-edged parterres and formal paths in the cour d'honneur.
        for (const z of [0.035, 0.058]) {
          addBox(ctx, 0.036, 0.006, 0.019, 'forestDark', s * 0.044, 0.022, z);
          addBox(ctx, 0.029, 0.002, 0.013, 'emeraldLt', s * 0.044, 0.028, z);
          if (ctx.hi) for (const a of [-1, 0, 1]) {
            addSphere(ctx, 0.003, 6, 4, 'pastelCoral', s * 0.044 + a * 0.008, 0.030, z);
          }
        }
        for (const dx of [0.042, 0.069, 0.096]) addTree(ctx, 'cypress', s * dx, 0.012, 0.084, 0.52);
        if (ctx.hi) for (const dx of [-0.014, 0, 0.014]) {
          addBox(ctx, 0.008, 0.011, 0.009, 'marbleWarm', x + dx, top + 0.007, 0.064);
          addBox(ctx, 0.005, 0.007, 0.002, 'operaGlass', x + dx, top + 0.009, 0.068);
          addGableRoof(ctx, 0.011, 0.011, 0.004, roof, x + dx, top + 0.018, 0.064, HALF_PI);
        }
      }
    }
    if (roman) {
      // A freestanding peristyle and octagonal mausoleum inside the outer walls.
      for (let i = -2; i <= 2; i++) addArchedWall(ctx, 0.026, 0.058, 0.014, 0.019, 0.049, wall, i * 0.026, 0.022, 0.054);
      addBox(ctx, 0.134, 0.008, 0.020, 'travertine', 0, 0.080, 0.054);
      addGableRoof(ctx, 0.024, 0.068, 0.018, 'marbleWarm', 0, 0.088, 0.054, HALF_PI);
      addCyl(ctx, 0.038, 0.038, 0.108, 8, 'travertine', 0, 0.022, 0.007);
      addCone(ctx, 0.045, 0.034, 8, 'terracotta', 0, 0.130, 0.007);
      addCyl(ctx, 0.014, 0.014, 0.117, 8, wall, -0.042, 0.022, -0.014);
      addArchedWall(ctx, 0.026, 0.044, 0.026, 0.015, 0.036, wall, -0.042, 0.139, -0.014);
      addPyramid(ctx, 0.017, 0.038, roof, -0.042, 0.183, -0.014);
      return;
    }
    addBox(ctx, 0.060, 0.102, 0.086, wall, 0, 0.022, -0.026);
    palaceBays(ctx, 0, -0.069, 5, 0.011, 0.120, Math.PI);
    for (const x of [-0.018, 0, 0.018]) {
      portal(ctx, x, 0.022, 0.018, 0.018, 0.042, 'marbleWarm', false, 'operaGlass');
      addBox(ctx, 0.011, 0.033, 0.003, x ? 'windowAmber' : 'operaGlass', x, 0.078, 0.017);
      addBox(ctx, 0.0015, 0.033, 0.002, 'marbleWarm', x, 0.078, 0.019);
      addBox(ctx, 0.012, 0.002, 0.002, 'marbleWarm', x, 0.099, 0.019);
      addBox(ctx, 0.014, 0.003, 0.005, 'marble', x, 0.111, 0.018);
    }
    for (const x of [-0.026, -0.010, 0.010, 0.026]) addCyl(ctx, 0.003, 0.004, 0.052, 6, 'marble', x, 0.068, 0.023);
    addBox(ctx, 0.064, 0.006, 0.020, 'marble', 0, 0.068, 0.022);
    addBox(ctx, 0.066, 0.007, 0.094, 'marbleWarm', 0, 0.120, -0.020);
    if (renaissance) {
      addCyl(ctx, 0.024, 0.026, 0.045, 8, 'marbleWarm', 0, 0.127, -0.012);
      addCyl(ctx, 0.011, 0.011, 0.004, 10, 'slateRoof', 0, 0.150, 0.011, HALF_PI);
      addOnionDome(ctx, 0.028, 0.049, 10, 'verdigris', 0, 0.172, -0.012);
      addCone(ctx, 0.004, 0.033, 6, 'gold', 0, 0.218, -0.012);
    } else {
      addGableRoof(ctx, 0.090, 0.066, 0.024, roof, 0, 0.127, -0.020, HALF_PI);
      addGableRoof(ctx, 0.012, 0.072, 0.026, 'marbleWarm', 0, 0.127, 0.030, HALF_PI);
      addCyl(ctx, 0.009, 0.009, 0.003, 18, 'gold', 0, 0.137, 0.035, HALF_PI);
      addCyl(ctx, 0.007, 0.007, 0.001, 18, 'marble', 0, 0.137, 0.038, HALF_PI);
      addStrut(ctx, [0, 0.137, 0.0395], [0, 0.142, 0.0395], 0.0012, 0.0012, 'ironDark');
      addStrut(ctx, [0, 0.137, 0.0395], [0.004, 0.135, 0.0395], 0.0012, 0.0012, 'ironDark');
      for (const x of [-0.031, 0, 0.031]) {
        const y = x ? 0.130 : 0.151;
        addCyl(ctx, 0.002, 0.003, 0.007, 6, 'marble', x, y, 0.030);
        addSphere(ctx, 0.0032, 8, 5, 'gold', x, y + 0.007, 0.030);
      }
      if (ctx.hi) for (const x of [-0.055, -0.040, 0.040, 0.055]) addBox(ctx, 0.008, 0.027, 0.010, 'limestone', x, 0.110, -0.052);
    }
    stairs(ctx, 0.042, 0.012, 0.088, 0.005, 0.012, 2);
    addCyl(ctx, 0.019, 0.022, 0.008, 12, 'marble', 0, 0.012, 0.110);
    addCyl(ctx, 0.016, 0.016, 0.002, 18, 'turquoise', 0, 0.020, 0.110);
    addCyl(ctx, 0.002, 0.005, 0.012, 8, 'marble', 0, 0.022, 0.110);
    addCyl(ctx, 0.009, 0.002, 0.004, 12, 'marble', 0, 0.034, 0.110);
    addSphere(ctx, 0.003, 8, 5, 'waterFoam', 0, 0.038, 0.110, 1, 2, 1);
  },

  // 26. Classical Cultural Hall, Opera, Library & Museum (Trinity College, Odesa Opera, Monaco Museum, Teatro Colón!)
  historic_hall(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Warm sunlit limestone civic plaza & elevated classical stone podium
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'travertineLt', 0, 0, 0);
    addBox(ctx, 0.204, 0.022, 0.136, 'travertine', 0, 0.014, -0.006);

    // Wide ceremonial 3-step marble grand staircase leading up to the classical portico
    addBox(ctx, 0.106, 0.008, 0.034, 'marbleWarm', 0, 0.014, 0.074);
    addBox(ctx, 0.096, 0.008, 0.024, 'marbleWarm', 0, 0.022, 0.068);
    addBox(ctx, 0.086, 0.006, 0.016, 'marble',     0, 0.030, 0.062);

    // 2. Symmetrical Cream-Limestone Beaux-Arts Pavilion + Balanced Flanking Gallery Wings
    addBox(ctx, 0.114, 0.086, 0.096, 'limestone',  0,      0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm', -0.074, 0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm',  0.074, 0.036, -0.010);

    // Crisp classical projecting stone cornices & roofline balustrades
    addBox(ctx, 0.122, 0.007, 0.104, 'travertineLt', 0,      0.120, -0.010);
    addBox(ctx, 0.204, 0.006, 0.090, 'marble',       0,      0.108, -0.010);
    // Low classical slate roofs over the flanking gallery wings
    addGableRoof(ctx, 0.086, 0.050, 0.018, 'slateRoof', -0.074, 0.114, -0.010, HALF_PI);
    addGableRoof(ctx, 0.086, 0.050, 0.018, 'slateRoof',  0.074, 0.114, -0.010, HALF_PI);

    // Two storeys of inset gallery windows.
    const wingXs = [-0.084, -0.064, 0.064, 0.084];
    for (const wx of wingXs) {
      // Lower & upper classical arched window bays on front & back
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.046, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.048, -0.010);
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.078, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.080, -0.010);
    }
    // Central grand arched foyer doorways & upper gallery windows
    for (const cx of [-0.024, 0, 0.024]) {
      addBox(ctx, 0.014, 0.028, 0.100, 'archShadow',  cx, 0.042, -0.010);
      addBox(ctx, 0.010, 0.022, 0.102, 'windowAmber', cx, 0.045, -0.010);
      if (hi) {
        addBox(ctx, 0.012, 0.020, 0.100, 'archShadow',  cx, 0.082, -0.010);
        addBox(ctx, 0.0085, 0.016, 0.102, 'windowAmber', cx, 0.084, -0.010);
      }
    }

    // 4. Classical Symmetrical Front Colonnade Portico + Carved Triangular Pediment!
    const colXs = [-0.044, -0.026, -0.009, 0.009, 0.026, 0.044];
    for (const cx of colXs) {
      addBox(ctx, 0.014, 0.007, 0.014, 'travertineLt', cx, 0.036, 0.052);
      addCyl(ctx, 0.008, 0.005, 0.009, 8, 'marbleWarm', cx, 0.103, 0.052);
      addCyl(ctx, 0.0046, 0.0054, 0.076, hi ? 10 : 6, 'marble', cx, 0.036, 0.052);
    }
    addBox(ctx, 0.104, 0.010, 0.026, 'travertineLt', 0, 0.112, 0.046);
    addGableRoof(ctx, 0.028, 0.106, 0.026, 'marbleWarm', 0, 0.122, 0.046, HALF_PI);
    if (hi) {
      addBox(ctx, 0.068, 0.008, 0.004, 'travertine', 0, 0.124, 0.060);
    }

    for (const s of sides) {
      addStrut(ctx, [0, 0.148, 0.061], [s * 0.054, 0.122, 0.061], 0.004, 0.005, 'marble');
      for (const z of [-0.036, -0.010, 0.016]) {
        addArchedWall(ctx, 0.026, 0.052, 0.012, 0.018, 0.044, 'limestone', s * 0.104, 0.036, z, HALF_PI);
      }
    }
    // 5. Elegant Patinated Copper-Teal Classical Cupola Dome Crowning the Center!
    const dSegs = hi ? 18 : 12;
    addCyl(ctx, 0.038, 0.040, 0.032, dSegs, 'marbleWarm', 0, 0.126, -0.010);
    addCyl(ctx, 0.041, 0.041, 0.006, dSegs, 'travertineLt', 0, 0.156, -0.010);
    addCyl(ctx, 0.039, 0.039, 0.012, dSegs, 'windowAmber', 0, 0.136, -0.010);
    addDome(ctx, 0.039, 1.12, dSegs, hi ? 8 : 5, 'verdigris', 0, 0.160, -0.010);
    // Classical cupola lantern & gilded finial spire
    addCyl(ctx, 0.009, 0.010, 0.016, 8, 'marble', 0, 0.200, -0.010);
    addDome(ctx, 0.010, 0.90, 8, 4, 'verdigris', 0, 0.215, -0.010);
    addCyl(ctx, 0.0020, 0.0032, 0.022, 6, 'gold', 0, 0.223, -0.010);

    // 6. Classical plaza globe lamps & flanking manicured cypresses
    for (const lx of [-0.062, 0.062]) {
      addCyl(ctx, 0.0020, 0.0026, 0.026, 5, 'ironDark', lx, 0.014, 0.084);
      addSphere(ctx, 0.0060, 6, 4, 'lanternWarm', lx, 0.042, 0.084);
    }
    addTree(ctx, 'cypress', -0.106, 0.014, 0.056, 0.86);
    addTree(ctx, 'cypress',  0.106, 0.014, 0.056, 0.86);
  },

  // --- 2 BRAND-NEW v19 SPECIALIZED ARCHETYPES ---

  // 27. Ancient Stone Monoliths & Megaliths (Diquís Spheres, Yap Rai Stones, Lelu/Nan Madol Basalt Ruins,
  //     Badrulchau Monoliths, Plain of Jars, Wassu Stone Circles, Göbekli Tepe, Tiwanaku, Ġgantija!)
  //     ZERO Greek Parthenon columns, ZERO coral lagoon!
  megalith_monoliths(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Sculpted Sacred Mossy Grass Clearing & Low Weathered Stone-Flagged Ceremonial Mound
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.118, 0.124, 0.006, hi ? 20 : 12, 'olive', 0, 0.012, -0.004);
    addDome(ctx, 0.094, 0.18, hi ? 14 : 8, 4, 'emerald', -0.004, 0.014, -0.018);

    // 2. Stepped Prismatic Basalt-Log Altar & Sacred Ceremonial Platform (Lelu / Nan Madol / Tiwanaku motif!)
    addBox(ctx, 0.116, 0.016, 0.072, 'basalt',    0, 0.016, -0.044);
    addBox(ctx, 0.092, 0.016, 0.056, 'granite',   0, 0.032, -0.044);
    // Stacked horizontal prismatic basalt logs forming the iconic Pacific/megalithic masonry courses
    if (hi) {
      for (const lz of [-0.068, -0.020]) {
        addBox(ctx, 0.098, 0.007, 0.010, 'basalt',   0, 0.048, lz);
        addBox(ctx, 0.092, 0.007, 0.009, 'granite',  0, 0.055, lz);
      }
    }
    // Weathered flat sacrificial/solar altar slab + glowing ceremonial dusk ember
    addBox(ctx, 0.056, 0.012, 0.034, 'graniteLt', 0, 0.048, -0.044);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0, 0.065, -0.036);

    // 3. Semicircular Arc of Weathered Carved Mossy Basalt & Granite Standing Megaliths!
    //    (Asymmetric tapering carved pillars & T-monolith honoring Badrulchau, Göbekli Tepe, Wassu, Aksum!)
    const monoliths = [
      // [x, z, w, h, d, ry, rz, mat, hasCap]
      [-0.088, -0.022, 0.024, 0.132, 0.018,  0.34,  0.04, 'basalt',    false],
      [-0.048, -0.076, 0.028, 0.178, 0.022,  0.16, -0.03, 'granite',   true],  // Tall carved T-cap / face monolith!
      [ 0.004, -0.084, 0.032, 0.214, 0.024, -0.04,  0.02, 'basalt',    true],  // Hero central standing basalt monolith!
      [ 0.054, -0.072, 0.026, 0.162, 0.020, -0.22, -0.04, 'graniteLt', false],
      [ 0.088, -0.018, 0.022, 0.118, 0.018, -0.40,  0.05, 'granite',   false]
    ];
    for (const [mx, mz, mw, mh, md, mry, mrz, mmat, hasCap] of monoliths) {
      // Tapering carved weathered stone standing pillar
      addBox(ctx, mw, mh * 0.62, md, mmat, mx, 0.016, mz, 0, mry, mrz);
      addBox(ctx, mw * 0.84, mh * 0.42, md * 0.86, mmat === 'basalt' ? 'granite' : 'graniteLt', mx, 0.016 + mh * 0.58, mz, 0, mry, mrz);
      // Carved prehistoric horizontal lintel/T-pillar cap or recessed geometric face notch
      if (hasCap) {
        addBox(ctx, mw * 1.24, 0.018, md * 1.12, 'graniteLt', mx, 0.016 + mh - 0.008, mz, 0, mry, mrz);
      }
      if (hi) {
        addBox(ctx, mw * 0.44, 0.012, md + 0.003, 'archShadow', mx, 0.016 + mh * 0.68, mz, 0, mry, mrz);
      }
      // Moss tuft hugging the weathered stone foot
      addPoly(ctx, 'icosa', 0.012, 'forestDark', mx + 0.008, 0.022, mz + 0.010, 1.25, 0.55, 1.15);
    }

    // A second, lower stone circle follows the edge of the clearing.
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.37;
      const x = Math.sin(a) * 0.119;
      const z = -Math.cos(a) * 0.119;
      addPoly(ctx, 'dodeca', 0.014, i % 2 ? 'granite' : 'basalt', x, 0.032, z, 0.84, 1.7 + (i % 3) * 0.3, 0.70, -a);
      if (hi) addPoly(ctx, 'icosa', 0.008, 'olive', x, 0.021, z + 0.010, 1.6, 0.6, 1);
    }
    addStrut(ctx, [-0.088, 0.142, -0.022], [-0.048, 0.182, -0.076], 0.022, 0.024, 'granite');
    // 4. Two Iconic Polished Prehistoric Stone Spheres on Low Ceremonial Pedestals (Diquís Stone Spheres!)
    addCyl(ctx, 0.028, 0.032, 0.010, 10, 'travertine', -0.056, 0.014, 0.052);
    addSphere(ctx, 0.028, hi ? 16 : 10, hi ? 12 : 8, 'graniteLt', -0.056, 0.050, 0.052);
    addCyl(ctx, 0.019, 0.022, 0.008, 10, 'travertine', -0.096, 0.014, 0.036);
    addSphere(ctx, 0.018, hi ? 14 : 8, hi ? 10 : 6, 'granite',   -0.096, 0.038, 0.036);

    // 5. Two Iconic Carved Circular Rai Stone Money Discs with Central Holes (Yap Rai Stones!)
    //    Upright thick travertine-aragonite stone wheels leaning subtly along the right ceremonial path!
    addTorus(ctx, 0.028, 0.0125, hi ? 8 : 5, hi ? 18 : 10, 'travertineLt', 0.052, 0.052, 0.048, 0.14, -0.36, 0);
    addBox(ctx, 0.026, 0.010, 0.022, 'granite', 0.052, 0.014, 0.048, 0, -0.36, 0);
    addTorus(ctx, 0.019, 0.0085, hi ? 7 : 5, hi ? 14 : 8,  'marbleWarm',   0.090, 0.038, 0.032, 0.18, -0.58, 0);
    addBox(ctx, 0.018, 0.008, 0.018, 'granite', 0.090, 0.014, 0.032, 0, -0.58, 0);

    // 6. Carved Monolithic Sandstone Jar / Ritual Vessel on Center-Front Path (Plain of Jars!)
    addCyl(ctx, 0.016, 0.014, 0.032, hi ? 10 : 7, 'sandstone', -0.004, 0.016, 0.068);
    addTorus(ctx, 0.014, 0.0038, 5, hi ? 12 : 8, 'travertine', -0.004, 0.048, 0.068, HALF_PI, 0, 0);

    // 7. Lush Native Ferns, Mossy Boulders & Sacred Clearing Foliage
    const ferns = [
      [-0.112, 0.024, -0.006, 0.018, 'forestDark'],
      [-0.078, 0.022,  0.082, 0.015, 'emeraldLt'],
      [ 0.026, 0.020,  0.092, 0.014, 'emerald'],
      [ 0.106, 0.024,  0.056, 0.016, 'forestDark'],
      [ 0.104, 0.024, -0.054, 0.017, 'emerald'],
      [-0.088, 0.024, -0.072, 0.016, 'emeraldLt']
    ];
    for (const [fx, fy, fz, fr, fm] of ferns) {
      addPoly(ctx, 'icosa', fr, fm, fx, fy, fz, 1.35, 0.62, 1.25);
    }
    if (hi) {
      addTree(ctx, 'tropical', -0.108, 0.014, -0.052, 0.72);
      addTree(ctx, 'tropical',  0.106, 0.014, -0.062, 0.68);
    }
  },

  // 28. Biome-Aware Traditional Wooden Wharf, Arctic Cabin & Ceremonial Island Village
  //     - 'nordic_wharf':   Colorful steep-gabled Nordic/Hanseatic wooden houses along a timber harbor quay (Bryggen, L'Anse aux Meadows, Rauma, Nyhavn!)
  //     - 'arctic_cabin':   Snow-mantled Lapland timber log cabins, glowing amber windows, snowy spruces & Arctic Circle signpost — ZERO ocean fjord! (Rovaniemi!)
  //     - 'island_village': Handcrafted tropical thatched ceremonial pavilion/carbet + tall lashed bamboo/timber Nagol tower in lush island greenery! (Pentecost, Kalinago, Maneapa!)
  timber_village(ctx, { biome, country, landmark, variant = getTimberVillageVariant({ biome, country, landmark }) } = {}) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    if (variant === 'arctic_cabin') {
      // ZERO ocean fjord! Pure snow-mantled inland Lapland boreal timber cabin village!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'snow', 0, 0, 0);
      // Soft rolling winter snowdrifts & frosted tundra hillock
      addDome(ctx, 0.080, 0.36, hi ? 14 : 8, 5, 'snow',    -0.056, 0.012, -0.048);
      addDome(ctx, 0.076, 0.32, hi ? 14 : 8, 5, 'iceBlue',  0.062, 0.012, -0.054);
      addDome(ctx, 0.054, 0.22, hi ? 12 : 7, 4, 'snow',     0.074, 0.012,  0.044);

      // 1. Hero Cozy Lapland Timber Log Lodge Cabin (center-left) with thick snow-blanketed gable roof!
      const c1x = -0.024;
      const c1z =  0.008;
      const c1y =  0.016;
      addBox(ctx, 0.092, 0.056, 0.072, 'woodWarm', c1x, c1y, c1z, 0, 0.12, 0);
      // Horizontal dark log trim bands & rustic stone foundation
      addBox(ctx, 0.096, 0.010, 0.076, 'granite',  c1x, c1y, c1z, 0, 0.12, 0);
      if (hi) {
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.024, c1z, 0, 0.12, 0);
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.044, c1z, 0, 0.12, 0);
      }
      // Warm glowing amber cabin windows & welcoming hearth doorway
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x - 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x + 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.096, 0.018, 0.024, 'windowAmber', c1x,         c1y + 0.024, c1z, 0, 0.12, 0);
      // Dark wood eaves + thick snowy pitched Lapland roof!
      addGableRoof(ctx, 0.104, 0.084, 0.044, 'woodDark', c1x, c1y + 0.054, c1z, 0.12);
      addGableRoof(ctx, 0.106, 0.086, 0.046, 'snow',     c1x, c1y + 0.058, c1z, 0.12);
      // Cozy stone chimney + curling hearth woodsmoke puffs!
      addBox(ctx, 0.015, 0.036, 0.015, 'granite', c1x - 0.020, c1y + 0.082, c1z - 0.014);
      addPoly(ctx, 'dodeca', 0.011, 'marbleWarm', c1x - 0.018, c1y + 0.130, c1z - 0.016, 1.15, 0.85, 1.10);
      addPoly(ctx, 'icosa',  0.014, 'snow',       c1x - 0.008, c1y + 0.148, c1z - 0.022, 1.30, 0.80, 1.15);

      addBox(ctx, 0.020, 0.037, 0.010, 'woodDark', -0.020, 0.016, 0.045);
      addGableRoof(ctx, 0.024, 0.038, 0.014, 'snow', -0.020, 0.053, 0.053, HALF_PI);
      for (const x of [-0.035, -0.005]) addBox(ctx, 0.005, 0.038, 0.005, 'woodWarm', x, 0.016, 0.062);
      addBox(ctx, 0.044, 0.007, 0.024, 'woodWarm', -0.020, 0.014, 0.058);

      // 2. Companion Smaller Timber Sauna / Reindeer Herder Cabin (right-back)
      const c2x =  0.068;
      const c2z = -0.024;
      addBox(ctx, 0.058, 0.042, 0.050, 'woodDark',    c2x, 0.016, c2z, 0, -0.28, 0);
      addBox(ctx, 0.028, 0.016, 0.054, 'windowAmber', c2x, 0.028, c2z, 0, -0.28, 0);
      addGableRoof(ctx, 0.066, 0.060, 0.032, 'snow',  c2x, 0.058, c2z, -0.28);

      // 3. Iconic Wooden ARCTIC CIRCLE Signpost & Warm Lantern Beside Snowy Path (front-right)!
      const sx = 0.044;
      const sz = 0.072;
      addCyl(ctx, 0.0042, 0.0052, 0.088, 6, 'woodDark', sx, 0.014, sz);
      addBox(ctx, 0.042, 0.010, 0.005, 'whitewash', sx + 0.012, 0.076, sz, 0,  0.24, 0);
      addBox(ctx, 0.038, 0.010, 0.005, 'ochrePlaza', sx - 0.010, 0.062, sz, 0, -0.32, 0);
      addSphere(ctx, 0.0072, 6, 4, 'torchGold', sx, 0.106, sz);
      // Warm glowing porch lantern beside main cabin door
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', c1x + 0.008, c1y + 0.036, c1z + 0.044);

      // 4. Five Snow-Laden Boreal Lapland Spruces Framing the Cozy Clearing!
      addTree(ctx, 'snowPine', -0.096, 0.016, -0.042, 1.38);
      addTree(ctx, 'snowPine', -0.086, 0.014,  0.066, 1.12);
      addTree(ctx, 'snowPine',  0.004, 0.018, -0.088, 1.48);
      addTree(ctx, 'snowPine',  0.098, 0.014,  0.038, 1.18);
      addTree(ctx, 'snowPine', -0.044, 0.016, -0.082, 1.24);
      if (hi) {
        // Tiny wooden Arctic sledge & timber fence rails
        addBox(ctx, 0.032, 0.006, 0.014, 'crimson', -0.046, 0.018, 0.084, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.078, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.090, 0, 0.30, 0);
      }
      return;
    }

    if (variant === 'island_village') {
      // Handcrafted tropical ceremonial pavilion (carbet / maneapa) + soaring lashed bamboo/timber Nagol tower!
      // ZERO coral-only lagoon, ZERO generic forest canopy!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
      // Packed warm earthy ceremonial dance plaza in the emerald village clearing
      addCyl(ctx, 0.106, 0.112, 0.005, hi ? 20 : 12, 'sandstone', 0, 0.012, 0.006);
      addDome(ctx, 0.068, 0.36, hi ? 12 : 8, 4, 'emeraldLt',  -0.068, 0.012, -0.056);
      addDome(ctx, 0.068, 0.34, hi ? 12 : 8, 4, 'forestDark',  0.072, 0.012, -0.052);

      // 1. Handcrafted Tropical Wooden Ceremonial Pavilion / Thatched Carbet & Maneapa Meeting House (left-center)
      const hx = -0.046;
      const hz =  0.006;
      // Elevated carved timber platform & open hardwood post colonnade
      addBox(ctx, 0.096, 0.012, 0.074, 'woodDark', hx, 0.016, hz, 0, 0.14, 0);
      for (const [px, pz] of [[-0.040, -0.028], [0, -0.028], [0.040, -0.028], [-0.040, 0.028], [0, 0.028], [0.040, 0.028]]) {
        addCyl(ctx, 0.0038, 0.0046, 0.044, 6, 'woodWarm', hx + px, 0.026, hz + pz);
      }
      // Warm glowing ceremonial hearth & woven interior bamboo screen
      addBox(ctx, 0.058, 0.032, 0.042, 'adobe',       hx, 0.028, hz - 0.004, 0, 0.14, 0);
      addBox(ctx, 0.034, 0.022, 0.046, 'windowAmber', hx, 0.032, hz - 0.004, 0, 0.14, 0);
      // Sweeping steep woven palm-thatch gabled ceremonial roof + carved ridge crest poles!
      addGableRoof(ctx, 0.112, 0.094, 0.062, 'savannaGrass', hx, 0.066, hz, 0.14);
      addBox(ctx, 0.122, 0.007, 0.008, 'woodDark', hx, 0.126, hz, 0, 0.14, 0);

      for (const x of [-0.082, -0.058, -0.034, -0.010]) {
        addStrut(ctx, [x, 0.128, hz], [x + 0.007, 0.066, hz + 0.047], 0.004, 0.004, 'woodDark');
      }
      for (const x of [-0.062, -0.030]) addStrut(ctx, [x, 0.017, 0.078], [x, 0.042, 0.042], 0.005, 0.005, 'woodWarm');
      for (let i = 0; i < 4; i++) addBox(ctx, 0.035, 0.004, 0.008, 'woodDark', -0.046, 0.018 + i * 0.006, 0.076 - i * 0.009);

      // 2. Soaring Hand-Lashed Timber & Bamboo Ceremonial Nagol Land-Diving Tower (right-center, topY ~ 0.242!)
      const tx = 0.058;
      const tz = 0.004;
      const towerH = 0.214;
      const bOff = 0.026;
      const tOff = 0.014;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      // 4 tapering lashed timber corner posts climbing skyward
      for (const [sx, sz] of corners) {
        addStrut(
          ctx,
          [tx + sx * bOff, 0.016, tz + sz * bOff],
          [tx + sx * tOff, 0.016 + towerH, tz + sz * tOff],
          0.0056, 0.0056, 'woodWarm'
        );
      }
      // 5 tiered lashed horizontal scaffold platforms + diagonal X-lashing struts + projecting diving boards!
      const levels = [0.056, 0.098, 0.140, 0.180, 0.214];
      for (let li = 0; li < levels.length; li++) {
        const ly = 0.016 + levels[li];
        const frac = levels[li] / towerH;
        const w = (bOff + (tOff - bOff) * frac) * 2.15;
        addBox(ctx, w, 0.0055, w, 'woodDark', tx, ly, tz);
        // Projecting cantilevered wooden diving platforms stepping out toward the front clearing!
        if (li >= 1 && li <= 3) {
          addBox(ctx, 0.012, 0.0045, 0.032, 'savannaGrass', tx, ly + 0.002, tz + w * 0.5 + 0.010);
        }
        // Diagonal timber cross-bracing between tiers
        if (hi && li > 0) {
          const prevY = 0.016 + levels[li - 1];
          const prevW = (bOff + (tOff - bOff) * (levels[li - 1] / towerH));
          const curW  = (bOff + (tOff - bOff) * frac);
          addStrut(ctx, [tx - prevW, prevY, tz + prevW], [tx + curW, ly, tz + curW], 0.0030, 0.0030, 'woodDark');
          addStrut(ctx, [tx + prevW, prevY, tz - prevW], [tx - curW, ly, tz - curW], 0.0030, 0.0030, 'woodDark');
        }
      }
      // Lush leafy ceremonial crest & warm torch crowning the Nagol tower
      addPoly(ctx, 'icosa', 0.016, 'emeraldLt', tx, 0.016 + towerH + 0.012, tz, 1.30, 0.72, 1.30);
      addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', tx, 0.016 + levels[2] + 0.012, tz + 0.034);

      // 3. Carved Wooden Ceremonial Drum / Totem Post + Glowing Ceremonial Firepit in Plaza Foreground!
      addCyl(ctx, 0.007, 0.009, 0.056, 7, 'woodDark', -0.002, 0.016, 0.068);
      addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.002, 0.066, 0.068);
      addCyl(ctx, 0.015, 0.018, 0.005, 8, 'basalt', 0.016, 0.016, 0.062);
      addSphere(ctx, 0.0075, 6, 4, 'torchGold', 0.016, 0.025, 0.062);

      // 4. Lush Native Tropical Island Palms, Broadleaf Trees & Hibiscus Blooms
      addTree(ctx, 'palm',     -0.104, 0.014, -0.036, 1.35);
      addTree(ctx, 'tropical', -0.072, 0.014, -0.088, 1.15);
      addTree(ctx, 'palm',      0.102, 0.014, -0.048, 1.28);
      addTree(ctx, 'tropical',  0.094, 0.014,  0.056, 1.05);
      addTree(ctx, 'palm',     -0.084, 0.014,  0.068, 1.12);
      if (hi) {
        addPoly(ctx, 'icosa', 0.010, 'coralPink', -0.044, 0.024, 0.078, 1.2, 0.7, 1.2);
        addPoly(ctx, 'icosa', 0.009, 'coralPink',  0.072, 0.024, 0.078, 1.2, 0.7, 1.2);
      }
      return;
    }

    // Default 'nordic_wharf': Charming Row of Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses + Timber Harbor Quay!
    // 1. Deep Nordic fjord/harbor water base + planked timber wharf deck supported on dark harbor pilings
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.114, 0.0028, 4, hi ? 20 : 12, 'waterFoam', 0, 0.013, 0.028, HALF_PI, 0, 0.18, Math.PI * 0.72);
    // Stone & emerald hillside bank behind the harbor row
    addBox(ctx, 0.232, 0.022, 0.128, 'granite',  0, 0.010, -0.032);
    // Sturdy planked wooden harbor wharf/quay overhanging the front water (+Z)!
    addBox(ctx, 0.236, 0.010, 0.058, 'woodWarm', 0, 0.022,  0.044);
    addBox(ctx, 0.238, 0.005, 0.008, 'woodDark', 0, 0.029,  0.070);
    for (const px of [-0.102, -0.052, 0, 0.052, 0.102]) {
      addCyl(ctx, 0.0042, 0.0046, 0.016, 6, 'woodDark', px, 0.010, 0.068);
    }

    // 2. Iconic Tightly-Packed Row of 4 Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses (Bryggen / Rauma / Nyhavn!)
    const houses = [
      // [x, w, h, d, wallMat, roofMat, gableH, trimMat]
      [-0.086, 0.048, 0.084, 0.092, 'ochrePlaza',  'terracottaDk', 0.048, 'whitewash'],
      [-0.030, 0.052, 0.102, 0.096, 'crimson',     'slateRoof',    0.056, 'marbleWarm'],
      [ 0.028, 0.050, 0.090, 0.094, 'marbleWarm',  'terracotta',   0.050, 'woodDark'],
      [ 0.084, 0.048, 0.080, 0.090, 'pastelBlue',  'slateRoof',    0.046, 'whitewash']
    ];
    for (const [hx, hw, hh, hd, wallMat, roofMat, gH, trimMat] of houses) {
      const yBase = 0.032;
      const hz = -0.024;
      // Timber clapboard merchant warehouse body
      addBox(ctx, hw, hh, hd, wallMat, hx, yBase, hz);
      // Crisp Nordic painted trim stringcourse & white gable-bargeboard accent
      addBox(ctx, hw + 0.002, 0.0045, hd + 0.003, trimMat, hx, yBase + hh * 0.48, hz);
      // Steep pitched Hanseatic gable roof facing the harbor (ridge running along Z -> ry = HALF_PI!)
      addGableRoof(ctx, hd + 0.006, hw + 0.006, gH, roofMat, hx, yBase + hh, hz, HALF_PI);
      // Warm glowing amber multi-story timber windows facing the waterfront quay!
      for (const wy of [0.22, 0.62]) {
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx - hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx - hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx + hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx + hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
      }
      for (const side of sides) {
        addStrut(ctx, [hx, yBase + hh + gH, hz + hd / 2 + 0.005],
          [hx + side * (hw / 2 + 0.003), yBase + hh, hz + hd / 2 + 0.005], 0.004, 0.004, trimMat);
      }
      addBox(ctx, 0.011, 0.022, 0.005, 'woodDark', hx, yBase, hz + hd / 2 + 0.001);
      // Classic Hanseatic loft attic window & wooden pulley crane beam poking out of gable peak!
      addBox(ctx, hw * 0.22, 0.014, 0.006, 'windowAmber', hx, yBase + hh + gH * 0.26, hz + hd * 0.5 + 0.002);
      if (hi) {
        addBox(ctx, 0.004, 0.004, 0.018, 'woodDark', hx, yBase + hh + gH * 0.72, hz + hd * 0.5 + 0.009);
      }
    }

    // 3. Moored Miniature Nordic Wooden Harbor Boat, Wharf Crates & Warm Streetlamp!
    addBox(ctx, 0.048, 0.010, 0.018, 'woodDark',  0.036, 0.012, 0.094, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.005, 0.013, 'woodWarm',  0.036, 0.020, 0.094, 0, -0.18, 0);
    addCyl(ctx, 0.0018, 0.0022, 0.042, 5, 'woodWarm', 0.038, 0.020, 0.094);
    // Warm harbor quay lantern post & merchant cargo barrels
    addCyl(ctx, 0.0022, 0.0028, 0.034, 5, 'ironDark', -0.056, 0.032, 0.058);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.056, 0.068, 0.058);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodDark', -0.082, 0.032, 0.052);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodWarm', -0.094, 0.032, 0.046);

    // Boreal hillside pines tucked cleanly behind the wooden gable rooflines
    addTree(ctx, 'pine', -0.096, 0.030, -0.088, 0.92);
    addTree(ctx, 'pine',  0.088, 0.030, -0.088, 0.88);
  }
};

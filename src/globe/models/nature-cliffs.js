import {
  TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addSphere, addTorus, addPoly,
  addStrut, addGableRoof, addTree
} from './primitives.js';
import { addBluff, addSurf } from './nature-relief.js';

// A single plunge, twin ribbons, a broad curtain, a cascade, a narrow
// hanging valley and a three-way fan. Each tributary has a centre and width.
const falls = [
  { lip: 0.216, streams: [[0, 0.052]], banks: [0.206, 0.167] },
  { lip: 0.182, streams: [[-0.034, 0.035], [0.032, 0.026]], banks: [0.114, 0.221] },
  { lip: 0.129, streams: [[0, 0.119]], banks: [0.096, 0.078] },
  { lip: 0.225, streams: [[-0.018, 0.044]], banks: [0.148, 0.186], shelf: 0.109 },
  { lip: 0.254, streams: [[0.014, 0.03]], banks: [0.253, 0.204] },
  { lip: 0.166, streams: [[-0.049, 0.021], [-0.012, 0.031], [0.034, 0.037]], banks: [0.144, 0.102] }
];

function addCascade(ctx, x, z, width, lip, bottom) {
  const ribbons = Math.max(3, Math.round(width / (ctx.hi ? 0.008 : 0.014)));
  const step = width / ribbons;
  addBox(ctx, width, 0.016, 0.034, 'turquoise', x, lip - 0.016, z - 0.016);
  const pool = width * 0.61;
  addCyl(ctx, pool, pool, 0.012, 14, 'turquoise', x, lip - 0.011, z - 0.037).scale.z = 0.033 / pool;
  for (const side of [-1, 1]) {
    addPoly(ctx, 'dodeca', 0.014, 'basalt', x + side * width * 0.53, lip - 0.006, z - 0.029, 0.79, 0.82, 1.72);
  }
  for (let i = 0; i < ribbons; i++) {
    const offset = (i - (ribbons - 1) / 2) * step;
    const edge = z + 0.013 + Math.sin(i * 4) * 0.003;
    const mat = i % 2 ? 'iceBlue' : 'waterFoam';
    const foot = x + offset * 1.18;
    addStrut(ctx, [x + offset, lip - 0.003, z], [x + offset, lip - 0.017, edge], step * 1.06, 0.013, mat);
    addStrut(ctx, [x + offset, lip - 0.014, edge], [foot, bottom, edge + 0.023], step * 1.11, 0.014, mat);
    addPoly(ctx, 'icosa', 0.013, 'waterFoam', foot, bottom + 0.003, edge + 0.027,
      1, 0.7 + 0.25 * Math.cos(i * 3), 1.34);
    if (ctx.hi) addSphere(ctx, 0.003, 5, 4, 'saltMirror', foot, bottom + 0.019 + 0.009 * Math.sin(i), edge + 0.034);
  }
}

export function waterfallCanyon(ctx, { variant, biome, form = 0 } = {}) {
  const dry = biome === 'desert';
  const warm = ['island', 'tropical', 'savanna'].includes(biome);
  const bare = dry || biome === 'arctic' || biome === 'polar';
  const cap = dry ? 'sandLight' : warm ? 'emerald' : bare ? 'basalt' : 'olive';
  const gorge = variant === 'gorge';
  const { banks, streams, lip, shelf } = falls[form];
  addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 24 : 14, 'turquoise');
  // Shift both banks with the river bends, opening out below wider falls.
  const bend = z => gorge ? Math.sin(z * 32 + form) * 0.016 : 0;
  const wide = !gorge && streams.some(([x, w]) => Math.abs(x) + w / 2 > 0.04);
  for (const side of [-1, 1]) {
    const crest = banks[side < 0 ? 0 : 1] * (gorge ? 0.83 : 1);
    const count = gorge ? 4 : wide ? 2 : 3;
    for (let i = 0; i < count; i++) {
      const z = (gorge ? -0.068 : -0.046) + i * (gorge ? 0.046 : 0.063);
      const r = (wide ? 0.044 : 0.055) + 0.006 * Math.cos(i * 3 + form) - (gorge && (i === 0 || i === 3) ? 0.016 : 0);
      const x = bend(z) + side * (wide ? 0.092 : 0.072 + 0.006 * Math.sin(form + i));
      const h = crest * (gorge ? 0.92 - i * 0.1 + 0.19 * Math.cos(form + i * 2) : 1 - i * 0.31);
      addBluff(ctx, x, z, r, h, side * (0.23 + i * 0.34),
        dry ? 'roseStone' : 'granite', dry ? 'sandstone' : 'graniteLt', cap);
      if (i < 2 && !gorge) {
        addBluff(ctx, side * 0.096, z + 0.028, 0.042, h * 0.67, side * (0.13 + 0.23 * i),
          dry ? 'adobe' : 'basalt', dry ? 'sandstone' : 'granite', cap);
      }
      if (!bare && (i === 0 || (ctx.hi && i === 1))) {
        addTree(ctx, warm ? 'tropical' : 'pine', x, h * 0.97 + 0.009, z, 0.71 - i * 0.2);
      }
      addPoly(ctx, 'icosa', 0.017, dry ? 'adobe' : 'basalt', x * 0.76, 0.022, z + 0.023, 1, 0.91, 1.3);
    }
  }
  if (gorge) {
    for (let i = 0; i < 6; i++) {
      const z = i * 0.041 - 0.1025;
      const yaw = Math.atan2(bend(z + 0.02) - bend(z - 0.02), 0.04);
      addCyl(ctx, 0.013, 0.014, 0.002, 10, 'oceanDeep', bend(z), 0.013, z, 0, yaw).scale.z = 2.45;
      if (ctx.hi) addBox(ctx, 0.002, 0.0015, 0.024, 'waterFoam', bend(z) + 0.006, 0.015, z, 0, yaw);
    }
  } else {
    // Keep a rock face directly under each stream, with a flat lip for the water.
    const z = shelf ? -0.022 : 0.008;
    for (const [x, width] of streams) {
      const span = Math.max(0.055, width * 0.81);
      addBluff(ctx, x, z - 0.061, Math.min(span, 0.077), lip - 0.02, x * 5, 'basalt', 'granite', cap);
      addCyl(ctx, span, span * 1.14, lip - 0.019, 10, 'granite', x, 0.01, z - 0.042).scale.z = 0.042 / span;
      addCascade(ctx, x, z, width, lip, shelf || 0.017);
    }
    if (shelf) {
      addBluff(ctx, 0, -0.004, 0.071, shelf - 0.017, 0.18, 'basalt', 'granite', cap);
      addCascade(ctx, 0, 0.048, 0.083, shelf, 0.017);
    }
    addSurf(ctx, 0, shelf ? 0.068 : 0.037, wide ? 0.076 : 0.051, 0.52, 2.1);
  }
  addSphere(ctx, 0.005, 6, 4, 'beaconCyan', bend(0.109), 0.016, 0.109);
}

const stations = [
  { point: -0.022, bank: 0.062, tower: 0.162, bands: ['whitewash', 'vermilion', 'whitewash'] },
  { point: 0.031, bank: 0.098, tower: 0.107, bands: ['limestone', 'whitewash'], sides: 4 },
  { point: -0.034, bank: 0.042, tower: 0.192, bands: ['whitewash', 'ironDark', 'whitewash', 'ironDark', 'whitewash'] },
  { point: 0.014, bank: 0.121, tower: 0.076, bands: ['brick'], sides: 8 },
  { point: -0.016, bank: 0.035, tower: 0.161, lattice: true },
  { point: 0.026, bank: 0.071, tower: 0.143, bands: ['vermilion', 'whitewash'], sides: 6 }
];

function addLattice(ctx, x, y, z, height) {
  const leg = (i, t) => {
    const a = i * HALF_PI + Math.PI / 4, r = 0.055 - t * 0.031;
    return [x + r * Math.cos(a), y + height * t, z + r * Math.sin(a)];
  };
  for (let i = 0; i < 4; i++) {
    addStrut(ctx, leg(i, 0), leg(i, 1), 0.009, 0.009, 'vermilion');
    for (let j = 0; j < 3; j++) {
      addStrut(ctx, leg(i, j / 3), leg(i + 1, (j + 1) / 3), 0.004, 0.004, 'ironDark');
      addStrut(ctx, leg(i + 1, j / 3), leg(i, (j + 1) / 3), 0.004, 0.004, 'ironDark');
    }
  }
}

export function coastalLighthouse(ctx, { variant, form = 0 } = {}) {
  const { hi } = ctx;
  addCyl(ctx, 0.145, 0.15, 0.012, hi ? 26 : 14, 'oceanDeep');
  if (variant === 'cliffs') {
    const count = 4 + form % 3;
    for (let i = 0; i < count; i++) {
      const t = 2 * i / (count - 1) - 1;
      const x = t * 0.089, z = -0.039 + t * t * 0.052;
      const h = 0.131 + 0.054 * Math.cos(form + 2.4 * t);
      addBluff(ctx, x, z, 0.057, h, t * 0.76, 'granite', 'limestone', 'olive');
      addPoly(ctx, 'icosa', 0.017, 'basalt', x, 0.016, z + 0.057, 1.38, 1.36, 1);
      addSurf(ctx, x, z + 0.057, 0.021, 0.25, 2.38);
    }
    if (form % 2) addBluff(ctx, -0.039, 0.084, 0.026, 0.091, 0.18, 'granite', 'limestone', 'basalt');
    return;
  }
  const { point: x, bank, tower, bands, sides, lattice } = stations[form];
  const z = -0.021, deck = bank + tower;
  addCyl(ctx, 0.078, 0.101, bank - 0.018, 11, 'granite', 0, 0.01, z);
  addCyl(ctx, 0.079, 0.083, 0.01, 11, 'olive', 0, bank - 0.01, z);
  for (let i = 0; i < 7; i++) {
    const a = i * TWO_PI / 7;
    const h = bank * (0.69 + 0.17 * Math.cos(3 * a + form));
    addBluff(ctx, 0.084 * Math.cos(a), z + 0.083 * Math.sin(a), 0.043, h, a, 'basalt', 'graniteLt', 'granite');
  }
  addSurf(ctx, 0, z, 0.128, 0.22, 1.88);
  addSurf(ctx, 0, z, 0.124, 2.56, 1.36);
  const n = hi ? 14 : 10;
  if (lattice) {
    addLattice(ctx, x, bank, z, tower);
  } else {
    const width = t => (sides === 4 ? 0.049 - 0.019 * t : 0.038 - 0.017 * t);
    bands.forEach((mat, i) => {
      const t = i / bands.length;
      addCyl(ctx, width((i + 1) / bands.length), width(t), tower / bands.length, sides || n,
        mat, x, bank + tower * t, z, 0, sides === 4 ? Math.PI / 4 : 0);
    });
    const face = t => z + width(t) * (sides === 4 ? Math.SQRT1_2 : 1);
    addBox(ctx, 0.013, 0.026, 0.009, 'woodDark', x, bank, face(0.09));
    addBox(ctx, 0.01, 0.014, 0.008, 'windowAmber', x, bank + tower * 0.73, face(0.76));
  }
  addCyl(ctx, 0.031, 0.03, 0.009, n, 'ironDark', x, deck, z);
  addCyl(ctx, 0.02, 0.02, 0.03, n, 'torchGold', x, deck + 0.009, z);
  addTorus(ctx, 0.029, 0.0018, 4, n, 'ironDark', x, deck + 0.02, z, HALF_PI);
  for (let i = 0; i < (hi ? 8 : 4); i++) {
    const a = i * TWO_PI / (hi ? 8 : 4);
    addCyl(ctx, 0.0016, 0.0016, 0.014, 4, 'ironDark',
      x + Math.cos(a) * 0.028, deck + 0.006, z + Math.sin(a) * 0.028);
    if (hi) addCyl(ctx, 0.0015, 0.0015, 0.03, 4, 'ironDark',
      x + Math.cos(a) * 0.02, deck + 0.009, z + Math.sin(a) * 0.02);
  }
  if (form % 2) addDome(ctx, 0.025, 0.88, n, 5, 'slateRoof', x, deck + 0.039, z);
  else addCone(ctx, 0.025, 0.034, n, 'vermilion', x, deck + 0.039, z);
  if (form === 2 || lattice) return;
  const house = -Math.sign(x) * 0.041;
  addBox(ctx, 0.047, 0.034, 0.038, 'whitewash', house, bank, 0.005);
  addGableRoof(ctx, 0.052, 0.042, 0.022, 'terracotta', house, bank + 0.034, 0.005);
  addBox(ctx, 0.018, 0.014, 0.04, 'windowAmber', house, bank + 0.008, 0.005);
}

import {
  TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addSphere, addTorus, addPoly,
  addStrut, addGableRoof, addTree
} from './primitives.js';
import { addBluff, addSurf } from './nature-relief.js';

export { waterfallCanyon } from './river-landforms.js';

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

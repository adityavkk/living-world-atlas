import {
  TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addSphere, addTorus, addPoly,
  addStrut, addGableRoof, addTree
} from './primitives.js';
import { addBluff, addSurf } from './nature-relief.js';

export { waterfallCanyon } from './river-landforms.js';

const stations = {
  1: { point: 0.031, bank: 0.098, tower: 0.107, bands: ['limestone', 'whitewash'], sides: 4 },
  3: { bank: 0.121 },
  4: { point: -0.016, bank: 0.035, tower: 0.161, lattice: true }
};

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

function harborTown(ctx) {
  for (let i = -2; i <= 2; i++) {
    const x = i*0.045, z = -0.043 + i*i*0.013;
    const y = 0.031 + Math.abs(i)*0.004;
    addBox(ctx,0.046,y-0.008,0.112,'limestone',x,0.008,z);
    for (let j = 0; j < 2; j++) {
      const u = z+0.027-0.052*j;
      const h = 0.048 + 0.022*j + 0.014*Math.sin(i*5+j);
      addBox(ctx,0.042,h,0.042,j ? 'whitewash' : i%2 ? 'ochrePlaza' : 'pastelCoral',x,y,u);
      addGableRoof(ctx,0.045,0.048,0.017,'terracotta',x,y+h,u);
      for (const sign of [-1,1]) addBox(ctx,0.009,0.015,0.044,'woodDark',x+sign*0.01,y+h*0.46,u);
    }
  }
  for (const x of [-0.039,0.038]) {
    addBox(ctx,0.012,0.005,0.057,'woodWarm',x,0.017,0.052);
    addPoly(ctx,'dodeca',0.011,'whitewash',x+0.017,0.014,0.068,1,0.73,2.3);
  }
}

function tropicalCoast(ctx, form) {
  const beach = form === 5;
  for (let i = -2; i <= 2; i++) {
    const x = i*0.045, z = -0.044 + 0.016*i*i;
    const size = beach ? 0.053 : 0.039;
    addPoly(ctx,'dodeca',size,'sandLight',x,0.011,z,1.06,0.28,1.34);
    addPoly(ctx,'icosa',size,'emerald',x,0.015,z-0.012,0.94,0.63,1);
    addTree(ctx,'palm',x,0.022,z+0.012,0.84+0.17*Math.sin(i*2));
    if (beach && i%2) addBluff(ctx,x,z-0.044,0.047,0.115+0.022*i,i,'limestone','granite','emerald');
    addSurf(ctx,x,z+size,0.024,0.19,1.96);
  }
  if (!beach) addBluff(ctx,0.017,0.084,0.029,0.047,0.4,'granite','basalt','emerald');
}

export function coastalLighthouse(ctx, { variant, form = 0 } = {}) {
  const { hi } = ctx;
  addCyl(ctx, 0.145, 0.15, 0.012, hi ? 26 : 14, 'oceanDeep');
  if (variant === 'cliffs') {
    const chalk = form === 5;
    if (form === 1) {
      // Undercut limestone boulders stranded on the Bathsheba foreshore.
      for (const i of [-1,0,1]) {
        const x = i*0.081;
        addBluff(ctx,x,-0.051,0.059,0.081+i*0.021,i,'limestone','sandstone','olive');
        addPoly(ctx,'icosa',0.023,'basalt',x,0.021,0.055,0.86,1.08,1);
        addPoly(ctx,'dodeca',0.031,'limestone',x,0.051,0.055,1.29,0.81,1);
        addSurf(ctx,x,0.055,0.032,0.26,2.75);
      }
      return;
    }
    const count = 4 + form % 3;
    for (let i = 0; i < count; i++) {
      const t = 2 * i / (count - 1) - 1;
      const x = t * 0.089, z = -0.039 + t * t * 0.052;
      const h = 0.131 + 0.054 * Math.cos(form + 2.4 * t);
      addBluff(ctx, x, z, 0.057, form === 2 ? h*0.48 : h, t * 0.76,
        chalk ? 'whitewash' : form === 2 ? 'sandstone' : 'granite', 'limestone', 'olive');
      addPoly(ctx, 'icosa', 0.017, 'basalt', x, 0.016, z + 0.057, 1.38, 1.36, 1);
      addSurf(ctx, x, z + 0.057, 0.021, 0.25, 2.38);
    }
    if (form % 2) addBluff(ctx, -0.039, 0.084, 0.026, 0.091, 0.18, 'granite', 'limestone', 'basalt');
    return;
  }
  if (form === 0) return harborTown(ctx);
  if (form === 2 || form === 5) return tropicalCoast(ctx,form);
  const { point: x, bank, tower, bands, sides, lattice } = stations[form];
  const z = -0.021;
  addCyl(ctx, 0.078, 0.101, bank - 0.018, 11, 'granite', 0, 0.01, z);
  addCyl(ctx, 0.079, 0.083, 0.01, 11, 'olive', 0, bank - 0.01, z);
  if (lattice) {
    for (let i = -2; i <= 2; i++) {
      addPoly(ctx,'dodeca',0.031,'sandLight',i*0.046,0.012,0.075-i*i*0.006,1.31,0.18,0.62);
      addPoly(ctx,'icosa',0.018,'olive',i*0.045,0.013,0.073-i*i*0.006,1.4,0.39,0.77);
    }
  } else for (let i = 0; i < 7; i++) {
    const a = i * TWO_PI / 7;
    const h = bank * (0.69 + 0.17 * Math.cos(3 * a + form));
    addBluff(ctx, 0.084 * Math.cos(a), z + 0.083 * Math.sin(a), 0.043, h, a, 'basalt', 'graniteLt', 'granite');
  }
  addSurf(ctx, 0, z, 0.128, 0.22, 1.88);
  addSurf(ctx, 0, z, 0.124, 2.56, 1.36);
  if (form === 3) {
    addBox(ctx,0.108,0.039,0.056,'limestone',0,bank,z);
    addGableRoof(ctx,0.116,0.066,0.025,'terracotta',0,bank+0.039,z);
    for (const i of [-2,-1,0,1,2]) addBox(ctx,0.01,0.021,0.058,'woodDark',i*0.019,bank+0.008,z);
    for (const s of [-1,1]) addTree(ctx,'tropical',s*0.043,bank,0.031,0.77);
    return;
  }
  const n = hi ? 14 : 10, deck = bank + tower;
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
  if (lattice) return;
  const house = -Math.sign(x) * 0.041;
  addBox(ctx, 0.047, 0.034, 0.038, 'whitewash', house, bank, 0.005);
  addGableRoof(ctx, 0.052, 0.042, 0.022, 'terracotta', house, bank + 0.034, 0.005);
  addBox(ctx, 0.018, 0.014, 0.04, 'windowAmber', house, bank + 0.008, 0.005);
}

import { addBox, addCyl, addDome, addPoly, addTree, addArchedWall, addGableRoof, addStrut } from './primitives.js';

export const rules = [
  ['kachikally', 'lake_wetland', 'Kachikally Sacred Crocodile Pool', 'GM', /kachikally/],
  ['fuvahmulah', 'coral_atoll', 'Fuvahmulah single-island atoll', 'MV', /fuvahmulah/],
  ['ggantija', 'megalith_monoliths', 'Ġgantija temple complex', 'MT', /ggantija/],
  ['goree', 'colonial_plaza', 'Gorée Island', 'SN', /goree island/]
].map(([modelId, archetype, label, country, pattern]) =>
  ({ modelId, archetype, label, match: (name, iso) => country === iso && pattern.test(name) }));

export const builders = {
  kachikally(ctx) {
    addCyl(ctx, 0.143, 0.15, 0.014, 26, 'forestDark');
    addCyl(ctx, 0.101, 0.114, 0.008, 24, 'olive', 0, 0.011, 0.015);
    addCyl(ctx, 0.092, 0.103, 0.004, 24, 'turquoise', 0, 0.019, 0.016).scale.z = 0.81;
    for (let i = 0; i < 16; i++) {
      const x = 0.106 * Math.cos(i * 0.31), z = -0.104 * Math.sin(i * 0.31);
      if (i < 12) addTree(ctx, 'tropical', x, 0.011, z, 1.2 + 0.36 * Math.sin(7 * i));
      addPoly(ctx, 'dodeca', 0.016, 'emeraldLt', x, 0.022, z, 1, 0.65, 1.21);
    }
    // A long ridged tail, low breast, narrow snout and eyes above the waterline.
    for (const [x,z,s] of [[-0.014,0.044,1],[0.011,-0.006,0.78]]) {
      for (let i = 0; i < 9; i++) {
        const u = i / 9, r = 0.011 * (1 - u);
        addPoly(ctx, 'dodeca', r * s, 'forestDark', x - s * (0.016 + 0.049 * u), 0.023,
          z + s * 0.011 * Math.sin(4 * u), 1.84, 0.72, 1);
      }
      addPoly(ctx, 'dodeca', 0.016 * s, 'olive', x, 0.025, z, 1.94, 0.62, 1);
      addPoly(ctx, 'dodeca', 0.009 * s, 'forestDark', x + 0.036*s, 0.026, z, 2.12, 0.64, 1);
      for (const side of [-1,1]) {
        addPoly(ctx, 'icosa', 0.0025*s, 'gold', x + 0.031*s, 0.026 + 0.005*s, z + side * 0.005*s);
        for (const k of [-1,1]) addPoly(ctx, 'icosa', 0.005*s, 'forestDark', x + k * 0.016*s, 0.024, z + side * 0.014*s, 1, 0.71, 1.87);
      }
    }
  },
  fuvahmulah(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 28, 'turquoise');
    addCyl(ctx, 0.093, 0.101, 0.009, 19, 'sandLight', 0, 0.01, 0).scale.z = 1.4;
    addCyl(ctx, 0.082, 0.089, 0.008, 20, 'emerald', 0, 0.017, 0).scale.z = 1.39;
    for (const z of [-0.064,0.049]) {
      addCyl(ctx, 0.022, 0.025, 0.003, 12, 'oceanDeep', -0.017, 0.023, z).scale.z = 1.43;
    }
    for (let i = -2; i <= 2; i++) {
      for (const x of [-0.056,0.054]) addTree(ctx, 'palm', x, 0.019, 0.036*i, 0.95 + 0.27 * Math.sin(i * 4));
      addBox(ctx, 0.014, 0.009, 0.018, 'whitewash', 0.018, 0.025, i * 0.026);
      addGableRoof(ctx, 0.017, 0.019, 0.007, 'terracotta', 0.018, 0.034, i * 0.026);
    }
    addBox(ctx, 0.008, 0.002, 0.2, 'sandLight', 0.032, 0.025, 0);
  },
  ggantija(ctx) {
    addCyl(ctx, 0.142, 0.15, 0.013, 27, 'olive');
    // Joined apsidal chambers with an axial passage in each shrine.
    for (const side of [-1,1]) {
      const x = side * 0.058;
      addBox(ctx, 0.1, 0.005, 0.181, 'sandLight', x, 0.013, 0);
      for (let i = 0; i < (side < 0 ? 3 : 2); i++) for (const k of [-1,1]) {
        for (let j = 0; j <= 7; j++) {
          const a = (j / 7 - 0.5) * 3.7;
          const h = 0.055 + 0.016 * Math.sin(i + j * 4 + side);
          addBox(ctx, 0.014, h, 0.016, j % 3 ? 'travertine' : 'limestone',
            x + k * (0.017 + 0.027 * Math.cos(a)), 0.018, 0.045 - i * 0.06 + 0.03 * Math.sin(a), 0, -k * a, 0.031 * j);
        }
      }
      addBox(ctx, 0.049, 0.013, 0.017, 'travertineLt', x, 0.069, 0.075);
    }
  },
  goree(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
    addBox(ctx, 0.224, 0.016, 0.18, 'sandLight', 0, 0.01, 0);
    const plaster = 'pastelCoral';
    for (const side of [-1,1]) {
      addBox(ctx, 0.072, 0.099, 0.066, plaster, side*0.065, 0.026, -0.042);
      addGableRoof(ctx, 0.078, 0.074, 0.019, 'terracottaDk', side*0.065, 0.125, -0.042);
      for (const dx of [-0.016,0.016]) {
        addBox(ctx, 0.015, 0.028, 0.003, 'woodDark', side * 0.065 + dx, 0.085, -0.007);
        addBox(ctx, 0.018, 0.004, 0.005, 'whitewash', side * 0.065 + dx, 0.083, -0.006);
      }
      for (let i = 0; i < 12; i++) {
        const t = i/11, x = side * (0.081 - 0.062 * t), z = 0.059 - 0.047 * t * t;
        addBox(ctx, 0.009, 0.006 + 0.049 * t, 0.027, plaster, x, 0.026, z);
        addBox(ctx, 0.009, 0.002, 0.029, 'travertine', x, 0.032 + 0.049 * t, z);
      }
      addStrut(ctx, [side*0.084,0.047,0.074],[side*0.017,0.096,0.029],0.005,0.006,plaster);
    }
    addArchedWall(ctx, 0.061, 0.051, 0.065, 0.029, 0.046, plaster, 0, 0.026,-0.041);
    addBox(ctx, 0.061, 0.005, 0.099, 'travertineLt', 0, 0.077, -0.021);
    addDome(ctx, 0.021, 0.87, 8, 4, 'emerald', -0.097, 0.022, 0.063);
  }
};

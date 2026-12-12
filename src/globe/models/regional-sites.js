import {
  addBox, addCyl, addDome, addPoly, addTree, addArchedWall, addStrut, addTorus
} from './primitives.js';

export const rules = [
  ['jerash', 'ancient_ruins', 'Jerash Oval Plaza', 'JO', /jerash/],
  ['amman', 'fortress_castle', 'Amman Citadel & Roman Theater', 'JO', /amman citadel/],
  ['korgalzhyn', 'lake_wetland', 'Korgalzhyn flamingo colony', 'KZ', /korgalzhyn/],
  ['turkana', 'lake_wetland', 'Lake Turkana volcanic islands', 'KE', /lake turkana/],
  ['failaka', 'ancient_ruins', 'Failaka Island temple precinct', 'KW', /failaka island/],
  ['redPalace', 'adobe_citadel', 'Al-Jahra Red Palace', 'KW', /jahra red palace/],
  ['bubiyan', 'lake_wetland', 'Bubiyan tidal flats', 'KW', /mubarak al-kabeer/],
  ['tashRabat', 'fortress_castle', 'Tash Rabat caravanserai', 'KG', /tash rabat/],
  ['baalbek', 'ancient_ruins', 'Baalbek Temple of Jupiter', 'LB', /baalbek/],
  ['lakePiso', 'lake_wetland', 'Robertsport & Lake Piso', 'LR', /robertsport/]
].map(([modelId, archetype, label, country, pattern]) =>
  ({ modelId, archetype, label, match: (name, iso) => country === iso && pattern.test(name) }));

function column(ctx, x, y, z, r, h) {
  addCyl(ctx, r * 1.35, r * 1.55, r, 8, 'travertine', x, y, z);
  addCyl(ctx, r * 0.84, r, h - 2 * r, ctx.hi ? 14 : 8, 'travertineLt', x, y + r, z);
  addCyl(ctx, r * 1.48, r * 0.85, r, 8, 'travertine', x, y + h - r, z);
  if (ctx.hi) addBox(ctx, r * 3, r * 0.35, r * 3, 'marbleWarm', x, y + h - r * 0.35, z);
}

function oval(ctx, x, y, z, rx, rz, h, material) {
  addCyl(ctx, rx, rx, h, ctx.hi ? 32 : 18, material, x, y, z).scale.z = rz / rx;
}

export const builders = {
  jerash(ctx) {
    addCyl(ctx, 0.141, 0.15, 0.013, 32, 'sandstone');
    // The paving follows the curve of the portico, opening north into the Cardo.
    for (let i = 0; i < 6; i++) {
      oval(ctx, 0, 0.013 + i * 0.0006, 0.029, 0.121 - i * 0.017, 0.093 - i * 0.013,
        0.0007, i % 2 ? 'travertineLt' : 'travertine');
    }
    addBox(ctx, 0.055, 0.002, 0.09, 'limestone', 0, 0.013, -0.086);
    let last;
    for (let i = 0; i <= 26; i++) {
      const a = 0.33 + i * (Math.PI - 0.33) / 13;
      const x = 0.112 * Math.sin(a), z = 0.029 - 0.085 * Math.cos(a);
      column(ctx, x, 0.014, z, 0.0048, 0.057);
      const top = [x, 0.075, z];
      if (last) addStrut(ctx, last, top, 0.011, 0.011, 'sandstone');
      last = top;
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) column(ctx, side * 0.032, 0.013, -0.069 - i * 0.02, 0.005, 0.076);
      addTree(ctx, 'cypress', side * 0.075, 0.012, -0.083, 1.42);
    }
    column(ctx, 0, 0.016, 0.029, 0.006, 0.092);
  },

  amman(ctx) {
    addCyl(ctx, 0.138, 0.15, 0.019, 24, 'travertine');
    oval(ctx, 0, 0.018, -0.055, 0.102, 0.066, 0.059, 'sandstone');
    // Two surviving columns of Hercules on the upper terrace.
    addBox(ctx, 0.11, 0.012, 0.061, 'travertineLt', -0.029, 0.077, -0.055);
    for (const x of [-0.064, -0.023]) column(ctx, x, 0.089, -0.046, 0.011, 0.111);
    addBox(ctx, 0.077, 0.016, 0.035, 'limestone', -0.043, 0.2, -0.046);
    addBox(ctx, 0.061, 0.04, 0.062, 'travertine', 0.056, 0.077, -0.055);
    addDome(ctx, 0.03, 0.94, 14, 6, 'slateRoof', 0.056, 0.117, -0.055);
    // Fan of stepped seating facing the long stage.
    const rows = ctx.hi ? 10 : 6;
    for (let row = 0; row < rows; row++) {
      const t = row / rows, r = 0.033 + 0.079 * t;
      for (let i = -9; i <= 9; i++) {
        const a = i * 0.16;
        addBox(ctx, r * 0.18 + 0.002, 0.009 + t * 0.054, 0.087 / rows,
          row % 3 ? 'travertineLt' : 'travertine', r * Math.sin(a), 0.019, 0.089 - r * Math.cos(a), 0, -a);
      }
    }
    addBox(ctx, 0.155, 0.012, 0.017, 'limestone', 0, 0.019, 0.099);
  },

  failaka(ctx) {
    addCyl(ctx, 0.14, 0.15, 0.01, 26, 'turquoise');
    addCyl(ctx, 0.127, 0.14, 0.013, 13, 'sandLight', 0, 0.01);
    // Exposed foundations and a pair of temple doorposts on the island.
    for (let i = -2; i <= 2; i++) {
      addBox(ctx, 0.009, 0.014, 0.145, 'adobe', i * 0.046, 0.023);
      addBox(ctx, 0.184, 0.012, 0.008, 'travertine', 0, 0.023, i * 0.036);
    }
    addBox(ctx, 0.089, 0.017, 0.077, 'limestone', -0.021, 0.029, -0.034);
    for (const side of [-1, 1]) {
      column(ctx, -0.021 + side * 0.024, 0.046, -0.009, 0.01, 0.077);
      addBox(ctx, 0.013, 0.039, 0.058, 'travertine', -0.021 + side * 0.036, 0.046, -0.041);
      addTree(ctx, 'palm', side * 0.083, 0.024, -0.064, 1.55);
    }
    // Enlarged Dilmun stamp seal with a pierced boss and carved bands.
    addCyl(ctx, 0.033, 0.037, 0.011, 18, 'ironBronze', 0.044, 0.036, 0.058);
    addDome(ctx, 0.026, 0.8, 14, 6, 'verdigris', 0.044, 0.047, 0.058);
    addTorus(ctx, 0.008, 0.003, 6, 12, 'ironBronze', 0.044, 0.07, 0.058);
    for (let i = -1; i <= 1; i++) addBox(ctx, 0.003, 0.004, 0.035, 'gold', 0.044 + i * 0.007, 0.061, 0.058);
  },

  redPalace(ctx) {
    addCyl(ctx, 0.145, 0.15, 0.014, 26, 'sandLight');
    for (const side of [-1, 1]) {
      addBox(ctx, 0.019, 0.068, 0.154, 'terracottaDk', side * 0.092, 0.014);
      for (const end of [-1, 1]) {
        const x = side * 0.092, z = end * 0.077;
        addCyl(ctx, 0.02, 0.027, 0.091, 12, 'brick', x, 0.014, z);
        addCyl(ctx, 0.022, 0.022, 0.008, 12, 'roseStone', x, 0.105, z);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          addBox(ctx, 0.009, 0.009, 0.007, 'brick', x + 0.018 * Math.sin(a), 0.113, z + 0.018 * Math.cos(a), 0, a);
        }
      }
      for (let i = -5; i <= 5; i++) {
        addBox(ctx, 0.008, 0.01, 0.012, 'terracotta', side * 0.096, 0.082, i * 0.011);
        addBox(ctx, 0.011, 0.01, 0.008, 'terracotta', i * 0.013, 0.082, side * 0.081);
        if (i % 2) addBox(ctx, 0.004, 0.012, 0.003, 'woodDark', i * 0.013, 0.059, side * 0.087);
      }
    }
    addBox(ctx, 0.184, 0.068, 0.02, 'brick', 0, 0.014, -0.077);
    addArchedWall(ctx, 0.184, 0.068, 0.02, 0.035, 0.047, 'brick', 0, 0.014, 0.077);
    addArchedWall(ctx, 0.053, 0.08, 0.01, 0.036, 0.048, 'roseStone', 0, 0.014, 0.091);
    for (let i = -2; i <= 2; i++) addArchedWall(ctx, 0.03, 0.046, 0.012, 0.021, 0.035, 'adobe', i * 0.03, 0.014, -0.032);
    addBox(ctx, 0.152, 0.006, 0.047, 'travertine', 0, 0.06, -0.047);
  },

  tashRabat(ctx) {
    addCyl(ctx, 0.139, 0.15, 0.014, 22, 'steppeGrass');
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.055, 'olive', side * 0.087, 0.05, -0.038, 0.83, 0.89, 1.38);
      addPoly(ctx, 'icosa', 0.046, 'granite', side * 0.057, 0.074, -0.088, 1.3, 1.52, 0.88);
      addCyl(ctx, 0.014, 0.019, 0.077, 10, 'granite', side * 0.084, 0.014, 0.076);
    }
    addBox(ctx, 0.168, 0.064, 0.145, 'granite', 0, 0.014, -0.004);
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) continue;
      addDome(ctx, 0.016, 0.72, 9, 4, 'graniteLt', i * 0.033, 0.078, j * 0.044);
    }
    addCyl(ctx, 0.035, 0.039, 0.024, 8, 'basalt', 0, 0.078);
    addDome(ctx, 0.035, 1.08, 16, 7, 'graniteLt', 0, 0.102);
    addBox(ctx, 0.034, 0.058, 0.003, 'archShadow', 0, 0.014, 0.069);
    addArchedWall(ctx, 0.064, 0.091, 0.029, 0.033, 0.057, 'graniteLt', 0, 0.014, 0.083, 0, 1, 1, 1, { pointed: true });
    for (let i = 0; i < 5; i++) addBox(ctx, 0.049, 0.003 * (5 - i), 0.009, 'travertine', 0, 0.01, 0.101 + 0.009 * i);
  },

  baalbek(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.014, 24, 'adobe');
    for (let i = -1; i <= 1; i++) addBox(ctx, 0.079, 0.045, 0.099, 'sandstone', i * 0.08, 0.014, -0.02);
    addBox(ctx, 0.244, 0.012, 0.105, 'travertine', 0, 0.059, -0.02);
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.039;
      column(ctx, x, 0.071, -0.037, 0.012, 0.155);
      addCyl(ctx, 0.011, 0.012, [0.013, 0.022, 0.01, 0.039, 0.014, 0.024][i], 10, 'travertine', x, 0.071, 0.013);
      if (ctx.hi) for (const side of [-1, 1]) for (const k of [-1, 1]) {
        addPoly(ctx, 'dodeca', 0.005, 'marbleWarm', x + side * 0.012, 0.221, -0.037 + k * 0.012, 1, 1.5, 1);
      }
    }
    addBox(ctx, 0.229, 0.019, 0.032, 'sandstone', 0, 0.226, -0.037);
    addBox(ctx, 0.24, 0.008, 0.041, 'travertineLt', 0, 0.245, -0.037);
    for (let i = 0; i < 10; i++) addBox(ctx, 0.105, 0.0056 * (10 - i), 0.009, 'limestone', 0, 0.014, 0.037 + i * 0.009);
    for (const side of [-1, 1]) addTree(ctx, 'cypress', side * 0.088, 0.014, 0.063, 1.48);
  },

  korgalzhyn(ctx) {
    addCyl(ctx, 0.145, 0.15, 0.012, 32, 'saltMirror');
    oval(ctx, 0, 0.012, 0, 0.138, 0.108, 0.002, 'turquoise');
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.024, z = -0.113 + 0.003 * i * i;
      oval(ctx, x, 0.01, z, 0.021, 0.018, 0.007 + 0.001 * (i + 4), 'steppeGrass');
      for (let j = -1; j <= 1; j++) {
        addStrut(ctx, [x, 0.017, z], [x + j * 0.012, 0.053 + 0.014 * Math.sin(i + j), z], 0.004, 0.005, 'olive');
      }
    }
    // Stagger the wading flock. The long S curves end in downturned black bills.
    for (const [x, z, s, dir] of [[-0.078, 0, 0.83, 1], [-0.024, 0.058, 1, 1], [0.058, -0.023, 1.07, -1], [0.085, 0.06, 0.71, -1]]) {
      const point = (u, v) => [x + dir * s * u, 0.014 + s * v, z];
      addTorus(ctx, 0.017 * s, 0.0014, 4, 16, 'waterFoam', x, 0.014, z, Math.PI / 2);
      for (const k of [-1, 1]) addStrut(ctx, point(0.006 * k, 0), point(0.003 * k, 0.055), 0.003, 0.003, 'terracotta');
      addPoly(ctx, 'dodeca', 0.017 * s, 'cherryBlossom', ...point(0, 0.06), 1.7, 0.94, 1);
      addPoly(ctx, 'icosa', 0.014 * s, 'coralPink', ...point(-0.01, 0.064), 1.57, 0.81, 1.21);
      const neck = [[0.016, 0.059], [0.031, 0.078], [0.019, 0.103], [0.024, 0.12], [0.034, 0.128]];
      for (let i = 1; i < neck.length; i++) {
        addStrut(ctx, point(...neck[i - 1]), point(...neck[i]), 0.008 * s, 0.008 * s, 'cherryBlossom');
      }
      addPoly(ctx, 'dodeca', 0.011 * s, 'cherryBlossom', ...point(0.037, 0.128));
      addStrut(ctx, point(0.043, 0.128), point(0.054, 0.122), 0.008, 0.008, 'coralPink');
      addStrut(ctx, point(0.054, 0.124), point(0.055, 0.113), 0.006, 0.006, 'pitchTar');
      if (ctx.hi) for (const side of [-1, 1]) addPoly(ctx, 'icosa', 0.0018, 'archShadow', x + dir * 0.04 * s, 0.014 + 0.131 * s, z + side * 0.009 * s);
    }
  },

  turkana(ctx) {
    addCyl(ctx, 0.143, 0.15, 0.012, 32, 'turquoise');
    // Joined volcanic cones of Central Island enclose separate crater lakes.
    for (const [x, z, r, h] of [[-0.058, -0.031, 0.076, 0.079], [0.054, -0.041, 0.071, 0.052], [0.008, 0.04, 0.06, 0.036]]) {
      addCyl(ctx, r * 0.62, r, h, 14, 'basalt', x, 0.012, z);
      addCyl(ctx, r * 0.58, r * 0.63, 0.006, 14, 'cocoaHillLt', x, h + 0.012, z);
      oval(ctx, x, h + 0.018, z, r * 0.45, r * 0.44, 0.001, 'oceanDeep');
      for (let i = 0; i < 13; i++) {
        const a = i * Math.PI * 2 / 13;
        addPoly(ctx, 'icosa', r * 0.17, i % 3 ? 'cocoaHill' : 'volcanicAsh', x + r * 0.54 * Math.sin(a),
          h + 0.018, z + r * 0.54 * Math.cos(a), 1.1, 1.1 + 0.6 * Math.sin(2 * a), 0.83, a);
      }
    }
    for (let i = -2; i <= 2; i++) {
      addPoly(ctx, 'dodeca', 0.024, 'sandstone', i * 0.038, 0.013, 0.12 - i * i * 0.007, 1.18, 0.42, 0.63);
    }
  },

  bubiyan(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
    // Parallel bars of exposed mud separated by shallow tidal channels.
    for (let i = -1; i <= 1; i++) {
      const r = i ? 0.098 : 0.135;
      oval(ctx, 0, 0.012, i * 0.076, r, 0.035, 0.004, 'turquoise');
      oval(ctx, i * 0.012, 0.016, i * 0.076, r - 0.008, 0.026, 0.005, 'adobe');
    }
    for (const [x, z, dir] of [[-0.049, 0, 1], [0.045, -0.076, -1], [0.038, 0.076, -1]]) {
      for (const side of [-1, 1]) {
        addStrut(ctx, [x + side * 0.009, 0.021, z], [x, 0.067, z + side * 0.004], 0.004, 0.004, 'slateRoof');
      }
      addPoly(ctx, 'dodeca', 0.023, 'whitewash', x, 0.074, z, 1.56, 0.94, 0.91);
      addPoly(ctx, 'icosa', 0.021, 'pitchTar', x - dir * 0.016, 0.079, z, 1.66, 0.66, 1.01);
      addPoly(ctx, 'dodeca', 0.017, 'whitewash', x + dir * 0.023, 0.098, z, 1, 1.18, 0.96);
      addStrut(ctx, [x + dir * 0.03, 0.1, z], [x + dir * 0.068, 0.093, z], 0.009, 0.01, 'pitchTar');
      for (const side of [-1, 1]) addPoly(ctx, 'icosa', 0.003, 'pitchTar', x + dir * 0.028, 0.104, z + side * 0.014);
    }
    addPoly(ctx, 'dodeca', 0.01, 'terracotta', 0.056, 0.028, 0, 1.5, 0.74, 1);
    for (const side of [-1, 1]) {
      for (let i = -1; i <= 1; i++) addStrut(ctx, [0.056, 0.028, 0], [0.056 + side * 0.021, 0.021, i * 0.01], 0.003, 0.003, 'brick');
      addPoly(ctx, 'icosa', 0.006, 'vermilion', 0.056 + side * 0.014, 0.035, 0.011);
    }
  },

  lakePiso(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
    oval(ctx, 0.018, 0.012, -0.05, 0.105, 0.078, 0.003, 'turquoise');
    // A wooded headland curves around the lagoon, ending in a sandy spit.
    for (let i = 0; i <= 12; i++) {
      const a = i * 0.28 - 0.81, x = -0.102 * Math.cos(a), z = 0.081 * Math.sin(a) - 0.035;
      const h = 0.013 + 0.071 * Math.exp(-0.073 * (i - 3) ** 2);
      addPoly(ctx, 'dodeca', 0.034, 'sandLight', x, 0.014, z, 1.11, 0.42, 1.13);
      if (i >= 11) continue;
      addPoly(ctx, 'dodeca', 0.034, i % 2 ? 'forestDark' : 'emerald', x, 0.016 + h * 0.43, z, 1, h * 0.57 / 0.034, 1);
      addTree(ctx, i > 5 ? 'palm' : 'tropical', x, h + 0.009, z, 1.14);
    }
    for (let i = 0; i < 3; i++) {
      let last;
      for (let j = -5; j <= 5; j++) {
        const next = [0.016 * j, 0.014 + 0.004 * Math.cos(j), 0.081 + i * 0.023 - j * j * 0.0013];
        if (last) addStrut(ctx, last, next, 0.005, 0.006, 'waterFoam');
        last = next;
      }
    }
  }
};

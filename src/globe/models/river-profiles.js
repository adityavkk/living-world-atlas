import { addBox, addCone, addCyl, addPoly, addStrut, addTree } from './primitives.js';
import { addBluff, addDune, terrainStrips } from './nature-relief.js';

// Cross sections use the same [brink, height, run, channels] stations as
// river-landforms. Each named catchment has its own split and rejoin pattern.
export const profiles = {
  Kalandula: [[-54, 127, 33, [[-93, -38], [-30, 16], [23, 97]]]],
  Kravica: [[-53, 82, 45, [[-85, -62], [-53, -44], [-32, -13], [3, 31], [46, 68], [73, 92]]]],
  'Blue Nile': [[-48, 102, 37, [[-93, -64], [-44, 37], [45, 67]]], [16, 41, 28, [[-73, 24], [42, 85]]]],
  'Chutes de la Lobé': [[-55, 66, 28, [[-95, -52], [-42, 16], [44, 82]]], [-14, 39, 48, [[-85, -25], [-12, 65]]]],
  Ureca: [[-46, 126, 34, [[-57, -36], [28, 49]]]],
  Karera: [[-76, 172, 23, [[-63, -27]]], [-36, 115, 24, [[-58, 6]]], [4, 74, 26, [[-23, 16], [32, 63]]],
    [52, 39, 14, [[-44, 28]]]],
  Bouma: [[-62, 189, 31, [[18, 57]]], [-14, 93, 18, [[-29, 52]]], [38, 52, 17, [[-68, -12]]]],
  'Bassin Bleu': [[-75, 134, 19, [[-32, -14]]], [-17, 82, 14, [[-17, 28]]], [47, 44, 17, [[15, 39]]]],
  'Dark View': [[-65, 176, 33, [[-23, 14]]], [-5, 93, 34, [[-34, 14]]]],
  'Mount Agou': [[-64, 186, 53, [[-51, -25]]], [12, 58, 38, [[-39, 18]]]],
  Malolotja: [[-31, 174, 46, [[-38, -22], [-14, -4]]]],
  Wli: [[-62, 225, 49, [[-21, 17]]]],
  Tenaru: [[-43, 172, 34, [[23, 47]]]],
  Mutarazi: [[-44, 281, 33, [[-22, -8]]]],
  Annandale: [[-41, 94, 48, [[-26, 13]]]],
  Tonkoui: [[-65, 201, 35, [[18, 43]]], [-5, 91, 35, [[-43, 26]]]],
  Saharna: [[-61, 154, 27, [[-48, -23]]], [-14, 97, 21, [[-34, 11]]], [34, 51, 21, [[-5, 27]]]],
  Boyoma: [[-60, 63, 41, [[-97, -49], [-37, 81]]], [2, 39, 31, [[-81, -6], [11, 76]]]],
  Kongou: [[-45, 84, 59, [[-99, -49], [-43, 27], [37, 94]]]],
  Gullfoss: [[-67, 118, 38, [[-95, 17], [27, 58]]], [-5, 82, 41, [[-51, 83]]]],
  Murchison: [[-65, 136, 38, [[-18, -3]]], [-9, 76, 53, [[-12, 28]]]],
  Karfiguéla: [[-62, 138, 37, [[-44, 53]]], [-6, 92, 37, [[-72, 14], [24, 49]]], [53, 41, 15, [[-47, 31]]]],
  Plitvice: [[-78, 109, 13, [[-72, -36], [-24, 37]]], [-48, 87, 13, [[-69, 56]]],
    [-12, 65, 11, [[-34, 11], [32, 81]]], [24, 49, 12, [[-68, -17], [11, 59]]], [61, 34, 12, [[-52, 72]]]],
  Semuc: [[-76, 74, 12, [[-53, 41]]], [-13, 56, 10, [[-64, 64]]], [46, 37, 12, [[-45, 54]]]],
  Dunn: Array.from({ length: 6 }, (_, i) =>
    [-79 + i * 27, 122 - i * 18, 18, [[-72 + i * 9, 23 + i * 9]]]),
  Boali: [[-45, 95, 48, [[-96, -37], [-30, 33], [37, 93]]]],
  Kaieteur: [[-41, 232, 47, [[-34, 38]]]],
  Chamarel: [[-54, 175, 36, [[22, 38], [44, 56]]]]
};

export function billabong(ctx) {
  for (const [x, z, r, h] of [[-0.075, -0.027, 0.052, 0.099], [-0.014, -0.066, 0.066, 0.131],
    [0.062, -0.056, 0.052, 0.09], [0.093, 0.001, 0.041, 0.05]]) {
    addBluff(ctx, x, z, r, h, x * 13, 'cocoaHill', 'cocoaHillLt', 'roseStone');
  }
  // A recessed sandstone shelter faces the billabong. Draw an original
  // ochre fish study with spine and ribs on its planar inner face.
  const shelter = terrainStrips(ctx,'ubirr_shelter');
  let previous;
  for (let i=-8;i<=8;i++) {
    const x=i*0.006-0.013, h=0.006*Math.sin(i*2.5)+0.003*Math.cos(i);
    const row=[[x,0.014,-0.015],[x,0.027,0.009+h],[x,0.04,0.006],
      [x,0.079,0.006],[x,0.084+h*0.36,0.018+h],[x,0.093+h,-0.004],[x,0.101+h,-0.044]];
    shelter.join(previous,row,['cocoaHill','roseStone','cocoaHillLt','cocoaHill','roseStone','cocoaHillLt'],true);
    previous=row;
  }
  shelter.finish();
  const ink = (x,y,u,v,w=0.0013) => {
    const mark=addStrut(ctx,[x,y,0.00645],[u,v,0.00645],w,0.0009,'marbleWarm');
    mark.userData.feature='ochreFish';
  };
  ink(-0.039,0.06,0.016,0.06);
  for (const s of [-1,1]) {
    ink(-0.039,0.06,-0.022,0.06+0.011*s);
    ink(-0.022,0.06+0.011*s,-0.005,0.06+0.009*s);
    ink(-0.005,0.06+0.009*s,0.011,0.06+0.002*s);
    ink(0.011,0.06+0.002*s,0.024,0.06+s*0.01);
    ink(0.024,0.06+s*0.01,0.02,0.06);
    if(ctx.hi) for(let i=0;i<6;i++)
      ink(-0.024+i*0.005,0.06,-0.02+i*0.005,0.06+s*(0.01-0.0009*i),0.00085);
  }
  addPoly(ctx,'icosa',0.00195,'woodDark',-0.031,0.062,0.007);
  for (const side of [-1, 1]) {
    const x = side * 0.085;
    addPoly(ctx, 'dodeca', 0.043, 'olive', x, 0.011, 0.049, 0.82, 0.34, 1.27);
    addTree(ctx, 'acacia', x, 0.021, 0.044, side < 0 ? 0.64 : 0.78);
  }
  for (let i = 0; i < (ctx.hi ? 12 : 6); i++) {
    const x = 0.038 * Math.sin(i * 2.1), z = 0.078 + 0.026 * Math.cos(i * 1.8);
    addCyl(ctx, 0.009, 0.008, 0.002, 7, 'emerald', x, 0.014, z);
    if (i % 3 === 1) addPoly(ctx, 'icosa', 0.004, 'violetBloom', x, 0.018, z);
  }
}

export function riverDetails(ctx, id) {
  if (id === 'Boyoma') {
    // Wagenia fishers lash wooden tripods over the rapids and suspend traps.
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.038, z = 0.081 + 0.01 * Math.sin(2 * i);
      for (const dx of [-1, 1]) addStrut(ctx, [x + dx * 0.017, 0.011, z + dx * 0.009],
        [x - dx * 0.005, 0.074, z], 0.004, 0.004, 'woodDark');
      addCone(ctx, 0.013, 0.043, 8, 'woodWarm', x, 0.014, z, 0.68);
      if (i !== 2) addStrut(ctx, [x, 0.059, z], [x + 0.038, 0.059, 0.081 + 0.01 * Math.sin(2 * i + 2)],
        0.005, 0.005, 'woodDark');
    }
  } else if (id === 'Gullfoss') {
    addBluff(ctx, 0.077, 0.061, 0.042, 0.037, 1, 'basalt', 'granite', 'olive');
    addCyl(ctx, 0.013, 0.007, 0.093, 8, 'iceBlue', 0.077, 0.036, 0.061);
    for (let i = 0; i < 13; i++) addPoly(ctx, 'icosa', 0.008, 'waterFoam',
      0.077 + Math.sin(i * 5) * i * 0.0019, 0.141 - i * 0.003, 0.061 + Math.cos(i * 5) * i * 0.0017, 0.83, 1.84, 0.83);
  } else if (id === 'Dark View' || id === 'Tonkoui') {
    for (const s of [-1, 1]) {
      addCyl(ctx, 0.006, 0.008, 0.064, 6, 'woodDark', s * 0.076, 0.012, 0.069);
      for (const dz of [-0.011, 0.011]) {
        addStrut(ctx, [s * 0.076, 0.068, 0.069 + dz], [0, 0.053, 0.069 + dz], 0.002, 0.002, 'woodDark');
        addStrut(ctx, [s * 0.076, 0.054, 0.069 + dz], [0, 0.039, 0.069 + dz], 0.003, 0.003, 'woodDark');
      }
    }
    for (let i = -10; i <= 10; i++) addBox(ctx, 0.0067, 0.004, 0.024, 'woodWarm', i * 0.0075, 0.038 + Math.abs(i) * 0.0015, 0.069);
  } else if (id === 'Chamarel') {
    ['terracottaDk', 'roseStone', 'adobe', 'dolomitePink', 'sandstone', 'terracotta', 'sandLight'].forEach((mat, i) =>
      addDune(ctx, -0.018, 0.024 + i * 0.012, 0.088-i * 0.003, 0.055-i * 0.005, 0.032, -0.13, mat));
  } else if (id === 'Ureca' || id === 'Chutes de la Lobé' || id === 'Dunn') {
    const jamaica = id === 'Dunn';
    addDune(ctx, -0.051, 0.061, 0.073, 0.029, 0.043, 0.48, jamaica ? 'sandLight' : 'basalt');
    addTree(ctx, 'palm', -0.063, 0.024, 0.061, 1.19);
    addTree(ctx, 'palm', -0.091, 0.018, 0.053, 0.86);
  }
}

// Carry masonry below the surveyed ridge so the foot of each wall meets
// the sloping rock, even at the coarser globe resolution.
export function valleyLandmark(ctx, iso, [x, y, z]) {
  if (iso === 'AT') {
    addBox(ctx, 0.033, y + 0.018, 0.073, 'sandstone', x, 0.013, z);
    addBox(ctx, 0.036, 0.006, 0.076, 'whitewash', x, y + 0.028, z);
    addBox(ctx, 0.029, 0.009, 0.072, 'terracottaDk', x, y + 0.034, z);
    for (const sign of [-1, 1]) {
      const tx = x + sign * 0.011;
      addBox(ctx, 0.013, 0.038, 0.016, 'sandLight', tx, y + 0.027, z + 0.029);
      addCyl(ctx, 0.008, 0.01, 0.011, 8, 'verdigris', tx, y + 0.065, z + 0.029);
      addCone(ctx, 0.008, 0.015, 8, 'verdigris', tx, y + 0.076, z + 0.029);
      if (ctx.hi) for (let j = -3; j <= 3; j++) {
        addBox(ctx, 0.002, 0.008, 0.004, 'archShadow', x + sign * 0.017, y + 0.016, z + j * 0.009);
      }
    }
  } else {
    addBox(ctx, 0.031, y + 0.012, 0.045, 'limestone', x, 0.013, z);
    for (const [dx, dz, h] of [[-0.011, 0.016, 0.047], [0.011, 0.014, 0.034], [0, -0.017, 0.059]]) {
      addCyl(ctx, 0.008, 0.01, y + h - 0.013, 8, 'travertine', x + dx, 0.013, z + dz);
      addCone(ctx, 0.011, 0.021, 8, 'slateRoof', x + dx, y + h, z + dz);
    }
  }
}

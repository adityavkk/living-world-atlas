import { BufferGeometry, Float32BufferAttribute } from 'three';
import {
  attachMesh, addBox, addCyl, addDome, addPoly, addTree, addArchedWall, addStrut, addTorus
} from './primitives.js';

export const rules = [
  ['jerash', 'ancient_ruins', 'Jerash Oval Plaza', 'JO', /jerash/],
  ['amman', 'fortress_castle', 'Amman Citadel & Roman Theater', 'JO', /amman citadel/],
  ['korgalzhyn', 'lake_wetland', 'Korgalzhyn flamingo colony', 'KZ', /korgalzhyn/],
  ['turkana', 'lake_wetland', 'Lake Turkana volcanic islands', 'KE', /lake turkana/],
  ['failaka', 'ancient_ruins', 'Failaka Island temple precinct', 'KW', /failaka island/],
  ['redPalace', 'adobe_citadel', 'Al-Jahra Red Palace', 'KW', /jahra red palace/],
  ['bubiyan', 'lake_wetland', 'Bubiyan tidal flats', 'KW', /mubarak al-kabeer/],
  ['saryChelek', 'lake_wetland', 'Sary-Chelek mountain lake', 'KG', /sary-chelek/],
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

// Follow the same outline for each band of water, shore and slope.
// Each row runs west to east. Coordinates are in thousandths of a model unit.
function contourBands(ctx, key, rows, materials) {
  materials.forEach((material, j) => {
    attachMesh(ctx, key + j, () => {
      const vertices = [];
      for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1], b = rows[i];
        vertices.push(...a[j], ...b[j], ...a[j + 1], ...b[j], ...b[j + 1], ...a[j + 1]);
      }
      const geometry = new BufferGeometry();
      geometry.setAttribute('position', new Float32BufferAttribute(vertices.map(n => n / 1000), 3));
      geometry.computeVertexNormals();
      return geometry;
    }, material);
  });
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

  saryChelek(ctx) {
    addCyl(ctx, 0.145, 0.151, 0.011, 32, 'olive');
    // Traverse the headwall west to east. Each spur descends from a shared
    // snow line to a different point on the wooded shore.
    const ridge = [
      [-134,-43,28,-12], [-120,-60,48,-4], [-108,-69,65,-18], [-94,-77,58,-30],
      [-85,-72,87,-17], [-72,-82,113,-30], [-63,-77,142,-26], [-55,-83,127,-39],
      [-44,-90,102,-42], [-31,-98,83,-51], [-18,-99,91,-57], [-9,-104,78,-56],
      [4,-102,92,-48], [17,-91,114,-42], [26,-93,106,-52], [39,-86,71,-45],
      [51,-79,67,-41], [66,-69,85,-29], [78,-74,94,-21], [87,-65,72,-27],
      [102,-64,60,-12], [115,-49,46,5], [133,-37,27,-2]
    ].map(([x,z,h,toe], i) => {
      const back = -Math.sqrt(151 ** 2 - x ** 2);
      const snow = Math.min(h, 82 + 7*Math.cos(i*3));
      const shoulder = Math.min(snow-1, 49 + 11*Math.sin(i*2));
      const face = y => [x,y,toe + (z-toe)*(y-10)/(h-10)];
      return [[x,10,toe], face(shoulder), face(snow), [x,h,z],
        [x,snow,z+(back-z)*(h-snow)/(h-10)], [x,10,back]];
    });
    for (const end of [ridge[0], ridge.at(-1)]) {
      for (const point of end) point[1] = 10;
    }
    contourBands(ctx, 'saryRange', ridge, ['olive','granite','snow','snow','granite']);
    // Each cross section places a pale shelf on both sides of the deep channel.
    const rows = [
      [-81,-21,-21], [-69,-42,-5], [-48,-54,28], [-35,-43,57],
      [-20,-24,74], [2,-41,77], [18,-68,53], [39,-78,39],
      [52,-61,51], [69,-27,69], [88,-21,75], [105,-8,60], [119,26,26]
    ].map(([z, l, r], i) => {
      const edge = Math.sqrt(149 ** 2 - z ** 2);
      const shelf = Math.min(7, (r - l) / 4);
      const hill = 24 + (119 - z) * 0.11;
      return [[-edge,10,z], [(l-edge)/2,hill + 8*Math.sin(i*2),z], [l-6,22,z],
        [l,17,z], [l+shelf,17,z], [r-shelf,17,z], [r,17,z], [r+6,22,z],
        [(r+edge)/2,hill + 9*Math.cos(i*2),z], [edge,10,z]];
    });
    // Close the ends of the valley below ground level.
    rows.unshift(rows[0].map(([x]) => [x * 0.8, 10, -96]));
    rows.push(rows.at(-1).map(([x]) => [x * 0.7, 10, 131]));
    contourBands(ctx, 'saryLake', rows, ['olive','olive','graniteLt','turquoise',
      'oceanDeep','turquoise','graniteLt','olive','olive']);
    for (let i = 3; i < rows.length - 2; i++) {
      for (const j of [1, 8]) {
        const [x, y, z] = rows[i][j];
        const conifer = z < 0 || (i+j)%3 === 0;
        const size = 0.42 + 0.09*Math.sin(i*5+j);
        addTree(ctx, conifer ? 'pine' : 'broadleaf', x/1000, (y-2)/1000, z/1000, size);
        if (ctx.hi) {
          const [u, v] = rows[i][j === 1 ? 2 : 7];
          const tx = (x+2*u)/3000, ty = (y+2*v-4)/3000;
          const scale = 0.34 + 0.08*Math.cos(i+j);
          addTree(ctx, 'broadleaf', tx, ty, z/1000, scale);
          // Small clusters of red fruit around the lower canopy.
          if ((i+j)%3 === 1) for (let k = 0; k < 5; k++) {
            const a = k*2.4 + i;
            addPoly(ctx, 'icosa', 0.0035*scale, k%2 ? 'terracotta' : 'vermilion',
              tx+0.021*scale*Math.cos(a), ty+(0.029+0.006*Math.sin(3*a))*scale,
              z/1000+0.021*scale*Math.sin(a));
          }
        }
      }
    }
    for (const [x,z,r] of [[-21,-31,9], [32,-7,16], [10,4,7], [-39,32,13], [19,80,10]]) {
      addPoly(ctx, 'icosa', 0.001, 'glacierDeep', x/1000, 0.0173, z/1000, r, 0.24, 1.2);
    }
  },

  bubiyan(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
    // Shore limits, creek centre and half-width. The two creeks enter
    // from opposite ends, tapering into damp furrows above the tide.
    const flats = [
      [[-117,-45,-42,-44,0],[-96,-87,-14,-48,0],[-77,-109,11,-45,0],
        [-60,-120,26,-33,1],[-42,-108,19,-40,3],[-26,-129,-16,-70,4],
        [-4,-142,-32,-91,6],[12,-135,-33,-86,8],[25,-124,-19,-67,9],
        [45,-118,8,-56,12],[64,-86,28,-43,18],[75,-42,15,-26,14],[87,-7,-4,-6,0]],
      [[-102,58,61,60,0],[-78,45,99,74,13],[-55,52,128,91,11],
        [-35,35,123,92,9],[-26,19,119,79,8],[-8,-5,141,58,5],
        [3,-2,137,48,4],[18,1,133,42,2],[32,22,114,56,0],[42,43,96,65,0],
        [53,59,72,67,0],[59,66,68,67,0]]
    ];
    flats.forEach((flat, i) => {
      const rows = flat.map(([z,l,r,c,w], k) => {
        const a = Math.min(13,(c-w-l)*0.36), b = Math.min(13,(r-c-w)*0.36);
        const bed = Math.max(8,16-2*w);
        return [[l,9,z], [l+a,15,z], [(l+c-w)/2,18+2*Math.sin(k),z],
          [c-w-a,16,z], [c-w,bed,z], [c+w,bed,z], [c+w+b,16,z],
          [(r+c+w)/2,18+2*Math.cos(k),z], [r-b,15,z], [r,9,z]];
      });
      for (const end of [rows[0], rows.at(-1)]) {
        for (const point of end) point[1] = 9;
      }
      contourBands(ctx, 'bubiyanFlat' + i + '_', rows, ['cocoaHill','cocoaHillLt','adobe',
        'cocoaHillLt','cocoaHill','cocoaHillLt','adobe','cocoaHillLt','cocoaHill']);
    });
    for (const [x, z, bank, dir] of [[-83,-46,16,1],[-57,-62,16,-1],[-57,4,19,1],[-90,35,16,1],
      [-8,61,15,-1],[24,-10,15,-1],[60,-35,17,-1],[82,23,17,1]]) {
      const point = (a,b,c = 0) => [(x + dir*a)/1000, (bank+b)/1000, (z+c)/1000];
      for (const side of [-1, 1]) {
        addStrut(ctx, point(side*2,0,side*1.5), point(0,10,side*1.5), 0.0009, 0.0009, 'slateRoof');
      }
      addPoly(ctx, 'dodeca', 0.005, 'whitewash', ...point(0,12), 1.66, 0.94, 0.91);
      addPoly(ctx, 'icosa', 0.0045, 'pitchTar', ...point(-4,13), 1.66, 0.66, 1.07);
      addPoly(ctx, 'dodeca', 0.0038, 'whitewash', ...point(5,17), 1, 1.18, 0.96);
      addStrut(ctx, point(7,17), point(14,15), 0.002, 0.0018, 'pitchTar');
      if (ctx.hi) for (const side of [-1,1]) {
        addPoly(ctx, 'icosa', 0.00075, 'pitchTar', ...point(6,18,side*3.2));
      }
    }
    const crab = [0.061,0.018,0.016];
    addPoly(ctx, 'dodeca', 0.0018, 'terracotta', ...crab, 1.5, 0.74, 1);
    for (const side of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        addStrut(ctx, crab, [0.061+side*0.004,0.016,0.016+i*0.002], 0.0005, 0.0005, 'brick');
      }
      addPoly(ctx, 'icosa', 0.0012, 'vermilion', 0.061+side*0.0027, 0.019, 0.018);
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

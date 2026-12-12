import { addBox, addCone, addCyl, addPoly, addStrut, addTree } from './primitives.js';
import { addDune, addRelief, terrainStrips } from './nature-relief.js';

// Local surveys use millimetres. Each river crosses the scene from left
// to right, with independent stations for its centre and bank width.
const channels = {
  Chobe: [[-4, 6, 20, 14, 38], 39],
  Liwonde: [[52, 27, -4, 4, 31], 31],
  Luangwa: [[48, -5, 3, 61, 29], 24],
  Zambezi: [[24, 39, 42, 12, 16], 47],
  Kazinga: [[12, 28, 17, 20, 6], 39],
  Mara: [[19, -21, -2, 13, -23], 22],
  'W National': [[-33, 57, -36, 51, -23], 15],
  Kalba: [[18, 57, 7, 1, -32], 34],
  Zakouma: [[3, -23, -19, 18, 26], 18],
  Badingilo: [[29, 49, 38, 19, 51], 19],
  Manovo: [[21, 44, 12, 48, 26], 24]
};

function river(ctx, id) {
  const [levels, width] = channels[id];
  const n = ctx.hi ? 32 : 16, surface = terrainStrips(ctx, 'plain_' + id + n);
  // Share the bank survey with the explorer. Its water continues beyond
  // both ends of the compact turntable mesh.
  const first = ctx.group.children.length;
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = (2 * t - 1) * 139;
    const k = Math.min(3, Math.floor(4 * t));
    const z = levels[k] + (levels[k + 1] - levels[k]) * (0.5 - 0.5 * Math.cos(Math.PI * (4 * t - k)));
    const r = width * (0.87 + 0.11 * Math.sin(18 * t) + 0.09 * Math.sin(31 * t));
    const scale = Math.min(1, Math.sqrt(144 ** 2 - x ** 2) / (Math.abs(z) + r + 8));
    const point = (offset, y) => [x / 1000, y / 1000, scale * (z + offset) / 1000];
    const row = [point(-r - 7, 13), point(-r, 18), point(-r * 0.78, 17),
      point(r * 0.53, 17), point(r, 18), point(r + 7, 13)];
    surface.join(previous, row, ['steppeGrass', 'sandLight', 'oceanDeep', 'turquoise', 'sandLight']);
    previous = row;
    if (ctx.hi && i % 4 === 2) {
      const [px, py, pz] = point(-r, 17);
      for (let j = -1; j <= 1; j++) addCone(ctx, 0.0025, 0.013 + j * 0.004, 4,
        'olive', px + j * 0.003, py, pz, 0, 0, j * 0.26);
    }
  }
  surface.finish();
  for (const mesh of ctx.group.children.slice(first)) {
    if (mesh.geometry.type === 'BufferGeometry') mesh.userData.channel = { levels, width };
  }
}

function pool(ctx, x, z, r, stretch, yaw) {
  addCyl(ctx, r, r + 0.006, 0.004, 13, 'sandLight', x, 0.012, z, 0, yaw).scale.z = stretch;
  addCyl(ctx, r * 0.91, r, 0.003, 13, 'turquoise', x, 0.014, z, 0, yaw).scale.z = stretch;
}

// Spread the drums in an arc in front of Gishora's thatched royal compound.
function sanctuary(ctx) {
  for (const [x, z, r] of [[0, -0.06, 0.063], [-0.082, -0.015, 0.04], [0.083, -0.009, 0.033]]) {
    addCyl(ctx, r * 0.73, r * 0.88, r, 14, 'adobe', x, 0.014, z);
    addBox(ctx, r * 0.43, r * 0.76, r * 0.23, 'archShadow', x, 0.014, z + r * 0.76);
    for (let k = 0; k < 4; k++) addCyl(ctx, r * (0.87 - k * 0.215), r * (1.07 - k * 0.215),
      r * 0.32, 14, k % 2 ? 'sandstone' : 'savannaGrass', x, 0.014 + r * (0.82 + k * 0.29), z);
    addCone(ctx, r * 0.26, r * 0.28, 10, 'woodWarm', x, 0.014 + 1.97 * r, z);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.029, z = 0.085 - i * i * 0.004, r = i ? 0.012 : 0.017;
    addCyl(ctx, r, r * 0.71, r * 2.6, 10, 'woodWarm', x, 0.014, z);
    for (const [j, color] of ['emerald', 'whitewash', 'crimson', 'sandLight'].entries())
      addCyl(ctx, r * (0.96 + j * 0.04), r * (0.93 + j * 0.04), r * 0.35, 10,
        color, x, 0.014 + r * (1.4 + j * 0.35), z);
  }
}

function larabanga(ctx) {
  addBox(ctx, 0.135, 0.05, 0.083, 'whitewash', -0.018, 0.014, -0.031);
  addBox(ctx, 0.019, 0.034, 0.005, 'archShadow', -0.018, 0.014, 0.011);
  for (let i = -3; i <= 3; i++) {
    if (!i) continue;
    const x = -0.018 + i * 0.021;
    addCyl(ctx, 0.003, 0.011, 0.07, 5, 'whitewash', x, 0.014, 0.01);
    addBox(ctx, 0.004, 0.004, 0.022, 'woodDark', x, 0.056, 0.014);
  }
  for (const [x, z, h] of [[-0.052, -0.029, 0.095], [0.029, -0.046, 0.059]]) {
    addCyl(ctx, 0.008, 0.031, h, 5, 'whitewash', x, 0.063, z);
    addCone(ctx, 0.008, 0.015, 6, 'woodDark', x, h + 0.063, z);
    for (let j = 1; j <= 3; j++) {
      const d = 0.075 - j * 0.011;
      for (const yaw of [0, Math.PI / 2]) addBox(ctx, d, 0.004, 0.004, 'woodDark', x, 0.063 + h * j / 4, z, 0, yaw);
    }
  }
  pool(ctx, 0.024, 0.072, 0.072, 0.57, -0.19);
  addTree(ctx, 'acacia', 0.092, 0.014, -0.008, 1.36);
}

function herd(ctx, species, count, z) {
  const zebra = species === 'zebra', giraffe = species === 'giraffe';
  const hide = zebra ? 'whitewash' : species === 'gnu' ? 'woodDark' : 'sandstone';
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * (count > 3 ? 0.048 : 0.061);
    const size = (i % 2 ? 0.86 : 1) * (count > 3 ? 0.0009 : 0.0013);
    const p = (a, b, c) => [x + size * a, 0.014 + size * b, z + size * c + 0.014 * Math.sin(i * 4)];
    const line = (a, b, d, mat) => addStrut(ctx, p(...a), p(...b), size * d, size * d, mat);
    const hip = giraffe ? 30 : 21, head = giraffe ? 65 : 32;
    addPoly(ctx, 'dodeca', size * 10, hide, ...p(0, hip, 0), 1.74, 0.93, 0.8);
    line([9, hip, 0], [17, head, 0], 7, hide);
    addPoly(ctx, 'icosa', size * 6, hide, ...p(20, head, 0), 1.25, 0.87, 0.82);
    for (const side of [-1, 1]) {
      for (const a of [-10, 10]) line([a, hip, side * 4], [a + side * 3, 0, side * 4], 3, 'woodDark');
      if (zebra || giraffe) {
        for (const a of [-9, -2, 6]) addPoly(ctx, 'icosa', size * 3, 'woodDark',
          ...p(a, hip, side * 6), zebra ? 0.6 : 1, zebra ? 2.9 : 1.1, 0.73);
      } else line([18, head + 3, side * 3], [species === 'gnu' ? 20 : 9, head + 14, side * 7], 1.9, 'ironDark');
    }
  }
}

export function savannaSite(ctx, name, baobab) {
  if (!name || /Kissama/.test(name)) return false;
  if (/Gishora/.test(name)) { sanctuary(ctx); return true; }
  if (/Larabanga/.test(name)) { larabanga(ctx); return true; }
  const riverId = Object.keys(channels).find(id => name.includes(id));
  if (riverId) river(ctx, riverId);
  const tree = (x, z, h, style = 'acacia') => addTree(ctx, style, x, 0.014, z, h);
  const hill = (x, z, r, h, kind = 'rolling', rock = 'olive', cap = 'emerald') =>
    addRelief(ctx, kind, x, z, r, h, x * 21, rock, cap);
  if (/Amboseli/.test(name)) {
    hill(-0.019, -0.046, 0.088, 0.159, 'mesa', 'granite', 'snow');
    hill(0.063, -0.036, 0.052, 0.064, 'snowy', 'granite', 'snow');
    pool(ctx, -0.008, 0.065, 0.092, 0.48, 0.07);
    tree(-0.094, 0.012, 1.33);
  } else if (/Kalahari/.test(name)) {
    addDune(ctx, 0, -0.056, 0.117, 0.064, 0.068, 0.13, 'sandstone');
    addDune(ctx, 0.019, -0.01, 0.107, 0.035, 0.039, -0.24, 'sandLight');
    herd(ctx, 'oryx', 3, 0.068);
    tree(-0.091, -0.014, 1.39);
  } else if (/Mara|Serengeti|Boma|Badingilo|Mlilwane|Kouré/.test(name)) {
    if (/Mlilwane/.test(name)) hill(0.011, -0.053, 0.081, 0.133);
    if (/Serengeti/.test(name)) hill(-0.066, -0.036, 0.052, 0.056, 'dome', 'granite', 'graniteLt');
    const species = /Kouré/.test(name) ? 'giraffe' : /Serengeti|Mlilwane/.test(name) ? 'zebra' : /Mara/.test(name) ? 'gnu' : 'kob';
    herd(ctx, species, species === 'giraffe' ? 2 : /Boma|Mara/.test(name) ? 4 : 3, riverId ? 0.077 : 0.046);
    tree(-0.066, -0.061, 1.48);
    tree(0.055, -0.052, /Boma|Mlilwane/.test(name) ? 1.03 : 2.01);
  } else if (riverId) {
    if (/Manovo/.test(name)) hill(-0.034, -0.057, 0.063, 0.098, 'mesa', 'sandstone', 'steppeGrass');
    if (/Liwonde|Kalba/.test(name)) {
      for (let i = 0; i < 6; i++) tree((i - 2.5) * 0.035, -0.058 + 0.017 * Math.cos(i),
        0.82 + 0.14 * (i % 3), riverId === 'Kalba' ? 'tropical' : 'palm');
    } else if (/Zambezi/.test(name)) {
      baobab(ctx, -0.052, -0.054, 0.57, 0.46);
      addPoly(ctx, 'dodeca', 0.012, 'woodDark', 0, 0.018, 0.042, 3.2, 0.52, 0.78);
      addStrut(ctx, [-0.01, 0.047, 0.026], [0.012, 0.017, 0.061], 0.004, 0.004, 'woodWarm');
      tree(0.069, -0.057, 1.34);
    } else {
      const count = /Chobe|Zakouma/.test(name) ? 4 : /W National/.test(name) ? 2 : 3;
      for (let i = 0; i < count; i++) tree(-0.075 + i * 0.15 / (count - 1), -0.058 + 0.018 * Math.cos(i),
        1.08 + (i % 2) * 0.4);
      if (/Kazinga/.test(name)) tree(-0.089, 0.073, 0.92, 'tropical');
      if (/Zakouma/.test(name)) pool(ctx, -0.051, 0.042, 0.054, 0.51, -0.39);
    }
  } else {
    const forest = /Yala|Chaco|Fazao|Gorongosa|Akagera/.test(name);
    if (forest) {
      const dry = /Chaco/.test(name);
      if (/Fazao/.test(name)) {
        hill(-0.057, -0.048, 0.053, 0.132, 'mesa', 'granite', 'olive');
        hill(0.038, -0.043, 0.067, 0.097);
        addStrut(ctx, [-0.055, 0.126, -0.017], [-0.049, 0.018, 0.044], 0.012, 0.005, 'iceBlue');
        addPoly(ctx, 'icosa', 0.013, 'waterFoam', -0.049, 0.018, 0.044, 1.32, 0.43, 0.89);
      } else if (/Yala/.test(name)) {
        hill(0.061, -0.033, 0.054, 0.11, 'dome', 'granite', 'graniteLt');
        hill(-0.056, -0.053, 0.056, 0.069);
      } else if (/Akagera/.test(name)) {
        hill(-0.049, -0.051, 0.064, 0.063);
        pool(ctx, 0.058, -0.031, 0.067, 0.61, 0.48);
      } else {
        hill(-0.038, -0.049, 0.063, 0.151, dry ? 'mesa' : 'tropical');
        hill(0.053, -0.035, 0.059, dry ? 0.052 : 0.102);
      }
      const trees = dry ? 8 : /Fazao|Akagera/.test(name) ? 3 : /Gorongosa/.test(name) ? 5 : 6;
      for (let i = 0; i < trees; i++) {
        const x = -0.093 + i * 0.18 / (trees - 1);
        tree(x, 0.008 + Math.cos(i) * 0.019, 0.95 + i * 0.06, dry ? 'broadleaf' : 'tropical');
      }
    } else {
      if (/Kruger/.test(name)) baobab(ctx, -0.055, -0.044, 0.69, 0.55);
      else if (/Hwange/.test(name)) {
        tree(-0.078, -0.016, 1.26);
        tree(-0.02, -0.052, 1.97);
      } else tree(-0.061, -0.039, 2.01);
      tree(0.062, -0.047, 1.75);
      if (/Hlane|Pendjari/.test(name)) tree(0.008, -0.082, 1.28);
      if (/Hlane/.test(name)) {
        addPoly(ctx, 'dodeca', 0.025, 'graniteLt', 0, 0.048, 0.048, 1.69, 0.97, 0.85);
        addPoly(ctx, 'dodeca', 0.018, 'granite', 0.038, 0.041, 0.048, 1.19, 0.88, 0.77);
        addCone(ctx, 0.006, 0.022, 6, 'limestone', 0.052, 0.047, 0.048, 0, 0, -0.38);
        for (const dx of [-0.024, 0.02]) for (const dz of [0.036, 0.059])
          addCyl(ctx, 0.009, 0.006, 0.03, 6, 'granite', dx, 0.014, dz);
      }
    }
    if (/Mana Pools/.test(name)) {
      for (let i = 0; i < 4; i++) pool(ctx, (i - 1.5) * 0.051, 0.049 + 0.028 * Math.sin(i * 3.8), 0.048, 0.39, 1.05);
    } else if (!/Chaco|Hlane/.test(name)) {
      pool(ctx, 0.008, 0.065, /Wikki|Akagera/.test(name) ? 0.087 : 0.059, 0.53, /Hwange|Wikki/.test(name) ? -0.45 : 0.21);
    }
  }
  const n = ctx.hi ? 18 : 8;
  for (let i = 0; i < n; i++) {
    const a = 2.4 * i, x = 0.121 * Math.cos(a), z = 0.121 * Math.sin(a);
    if (riverId && z > -0.065 && z < 0.085) continue;
    addPoly(ctx, 'icosa', 0.012, i % 3 ? 'olive' : 'steppeGrass', x, 0.017, z, 1.3, 0.76, 1.15, a);
  }
  return true;
}

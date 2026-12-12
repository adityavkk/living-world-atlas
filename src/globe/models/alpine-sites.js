import { addBox, addCyl, addCone, addDome, addGableRoof, addPoly, addStrut, addTree } from './primitives.js';
import { addBluff, addRelief } from './nature-relief.js';
import { massif, road, stream, summit } from './alpine-terrain.js';

// Silhouette sketches sampled from left to right, in model millimetres.
// For a rotational summit the three readings are rise, radius and rim ratio.
// Each scene specifies its own snowline, vegetation and foreground water.
const ranges = {
  'Wakhan Corridor': ['horn', 'dry', 135, [0, 113, 189, 135, 233, 148, 98, 159, 190, 119, 176, 93, 0]],
  Theth: ['cirque', 'lime', 180, [0, 76, 169, 154, 219, 190, 107, 82, 129, 209, 186, 148, 155, 60, 0], 'pine'],
  Hoggar: ['spire', 'basalt', 0, [0, 53, 146, 99, 119, 62, 197, 218, 80, 56, 155, 92, 64, 139, 43, 0]],
  Madriu: ['cirque', 'alpine', 153, [0, 126, 189, 158, 92, 66, 113, 145, 186, 105, 0], 'pine'],
  Humahuaca: ['stratum', 'clay', 0, [0, 39, 97, 108, 122, 174, 131, 106, 48, 88, 104, 72, 0]],
  Aconcagua: ['horn', 'dry', 180, [0, 71, 109, 121, 171, 240, 283, 279, 236, 168, 199, 149, 88, 0]],
  'Cradle Mountain': ['cirque', 'alpine', 0, [0, 77, 93, 144, 147, 103, 121, 167, 136, 112, 59, 0], 'pine', 'oceanDeep'],
  Hallstatt: ['cirque', 'lime', 150, [0, 119, 199, 163, 143, 198, 182, 214, 154, 105, 79, 0], 'pine', 'oceanDeep'],
  Grossglockner: ['horn', 'alpine', 159, [0, 105, 161, 148, 182, 235, 296, 192, 147, 165, 100, 0], 'pine'],
  Khinalug: ['ravine', 'dry', 152, [0, 85, 119, 145, 177, 137, 203, 139, 88, 107, 0]],
  Phobjikha: ['meadow', 'pasture', 0, [0, 99, 146, 137, 100, 76, 53, 84, 127, 109, 0], 'pine'],
  Sindou: ['spire', 'clay', 0, [0, 71, 128, 62, 109, 69, 173, 161, 95, 76, 148, 79, 94, 47, 89, 0], 'acacia'],
  Rhumsiki: ['spire', 'basalt', 0, [0, 53, 80, 211, 79, 59, 111, 43, 60, 145, 106, 54, 78, 0], 'acacia'],
  Ennedi: ['ravine', 'clay', 0, [0, 53, 105, 145, 141, 138, 60, 45, 99, 111, 96, 36, 0]],
  Duarte: ['meadow', 'rainforest', 0, [0, 72, 126, 151, 162, 207, 140, 115, 136, 84, 0], 'pine'],
  Cotopaxi: ['cone', 'grass', 146, [254, 126, 0.148]],
  Chimborazo: ['icecap', 'grass', 125, [226, 124, 0.112]],
  Sinai: ['horn', 'gold', 0, [0, 71, 136, 172, 151, 200, 176, 110, 84, 133, 87, 60, 0]],
  Basilé: ['cone', 'rainforest', 0, [191, 115, 0.08], 'tropical', 'turquoise'],
  Sibebe: ['granite', 'alpine', 0, [0, 40, 91, 162, 189, 186, 178, 153, 105, 46, 0], 'acacia'],
  'Mont Blanc': ['cirque', 'ice', 101, [0, 128, 201, 217, 252, 275, 269, 216, 140, 162, 221, 134, 188, 95, 0]],
  Gergeti: ['horn', 'alpine', 151, [0, 69, 92, 155, 137, 200, 244, 216, 123, 108, 56, 0]],
  Olympus: ['cirque', 'lime', 194, [0, 104, 144, 192, 178, 212, 176, 159, 110, 131, 91, 0], 'pine'],
  Nimba: ['meadow', 'rainforest', 0, [0, 74, 139, 150, 194, 180, 147, 144, 81, 0], 'tropical'],
  Fouta: ['ravine', 'clay', 0, [0, 106, 122, 129, 107, 92, 127, 133, 148, 90, 0], 'tropical'],
  'Dame de Mali': ['granite', 'grass', 0, [0, 88, 110, 134, 170, 191, 182, 126, 79, 64, 0], 'broadleaf'],
  'Guiana Shield': ['mesa', 'jungle', 0, [0, 95, 188, 213, 212, 211, 223, 208, 216, 208, 121, 61, 0], 'tropical'],
  Kirkjufell: ['ravine', 'grass', 187, [0, 23, 49, 67, 106, 149, 190, 191, 136, 92, 50, 33, 0], null, 'oceanDeep'],
  Damavand: ['cone', 'dry', 166, [274, 123, 0.094]],
  'Blue and John': ['meadow', 'rainforest', 0, [0, 91, 113, 152, 132, 91, 127, 166, 144, 99, 0], 'tropical'],
  'Mount Kenya': ['horn', 'basalt', 210, [0, 80, 111, 162, 186, 270, 194, 236, 163, 120, 99, 0]],
  Wilhelm: ['horn', 'jungle', 188, [0, 71, 128, 137, 182, 226, 164, 151, 173, 85, 0]],
  Kokoda: ['ravine', 'rainforest', 0, [0, 98, 126, 121, 84, 58, 128, 168, 133, 102, 56, 0], 'tropical'],
  Vinicunca: ['stratum', 'gold', 0, [0, 35, 63, 95, 111, 134, 166, 172, 157, 123, 74, 65, 0]],
  'Sulaiman-Too': ['cirque', 'gold', 0, [0, 62, 104, 68, 125, 108, 146, 74, 95, 60, 79, 38, 0], 'broadleaf'],
  'Thaba Bosiu': ['mesa', 'clay', 0, [0, 41, 101, 123, 122, 126, 117, 120, 119, 72, 0]],
  Sehlabathebe: ['meadow', 'grass', 0, [0, 72, 96, 63, 55, 72, 87, 109, 122, 83, 0]],
  'Sani Top': ['mesa', 'grass', 0, [0, 119, 155, 140, 104, 95, 136, 167, 162, 91, 0]],
  Wuteve: ['meadow', 'rainforest', 0, [0, 67, 124, 109, 142, 152, 133, 143, 127, 68, 0], 'tropical'],
  Malbun: ['cirque', 'lime', 168, [0, 89, 183, 127, 117, 98, 115, 165, 196, 164, 57, 0], 'flowers'],
  Isalo: ['ravine', 'clay', 0, [0, 86, 130, 141, 119, 64, 36, 91, 151, 147, 125, 68, 0]],
  Mulanje: ['granite', 'grass', 0, [0, 101, 133, 179, 184, 151, 211, 193, 131, 96, 0], 'broadleaf'],
  Nyika: ['meadow', 'pasture', 0, [0, 64, 79, 71, 89, 105, 112, 87, 46, 0], 'flowers'],
  Kinabalu: ['granite', 'jungle', 0, [0, 62, 118, 157, 174, 228, 190, 202, 177, 188, 137, 95, 0], 'tropical'],
  'Le Morne': ['mesa', 'jungle', 0, [0, 27, 61, 153, 174, 169, 182, 165, 136, 58, 26, 0], 'palm', 'turquoise'],
  'Tavan Bogd': ['cirque', 'dry', 127, [0, 108, 201, 181, 199, 159, 152, 207, 229, 164, 123, 0]],
  Toubkal: ['horn', 'dry', 171, [0, 88, 104, 151, 117, 173, 216, 162, 128, 110, 94, 0], 'broadleaf'],
  Hkakabo: ['horn', 'jungle', 156, [0, 105, 175, 206, 185, 123, 153, 111, 83, 46, 0], 'tropical', 'turquoise'],
  Spitzkoppe: ['granite', 'gold', 0, [0, 64, 84, 165, 209, 158, 99, 80, 52, 74, 56, 0]],
  'Command Ridge': ['meadow', 'rainforest', 0, [0, 23, 45, 53, 62, 65, 57, 40, 28, 0], 'palm', 'turquoise'],
  Pokhara: ['horn', 'ice', 132, [0, 103, 132, 159, 181, 242, 198, 251, 156, 125, 99, 85, 0], 'pine', 'glacierDeep'],
  Aoraki: ['horn', 'ice', 118, [0, 105, 111, 175, 154, 207, 274, 197, 139, 188, 161, 77, 0]],
  Dabous: ['ravine', 'gold', 0, [0, 41, 87, 73, 59, 91, 103, 71, 30, 0]],
  Zuma: ['granite', 'alpine', 0, [0, 47, 98, 193, 235, 241, 227, 205, 75, 43, 0], 'broadleaf'],
  Kumgang: ['spire', 'alpine', 0, [0, 74, 131, 98, 171, 103, 212, 134, 178, 106, 168, 68, 126, 47, 0], 'pine'],
  Mavrovo: ['meadow', 'alpine', 143, [0, 55, 89, 159, 143, 131, 157, 163, 127, 87, 0], 'broadleaf', 'glacierDeep'],
  'Jebel Shams': ['ravine', 'gold', 0, [0, 113, 174, 171, 145, 75, 43, 112, 139, 113, 76, 0]],
  Deosai: ['meadow', 'grass', 127, [0, 88, 132, 167, 151, 126, 142, 177, 146, 59, 0], 'flowers'],
  Transfăgărășan: ['cirque', 'alpine', 154, [0, 89, 151, 173, 147, 122, 165, 181, 189, 128, 0], 'pine'],
  'Golden Mountains': ['horn', 'alpine', 125, [0, 108, 151, 132, 227, 204, 234, 176, 115, 151, 96, 0], 'pine'],
  'Nevis Peak': ['cone', 'rainforest', 0, [164, 114, 0.071], 'tropical'],
  'Gros Piton': ['spire', 'rainforest', 0, [0, 32, 73, 172, 248, 167, 72, 37, 51, 136, 211, 156, 68, 39, 0], 'palm', 'turquoise'],
  'Monte Titano': ['mesa', 'lime', 0, [0, 71, 113, 131, 156, 151, 129, 110, 124, 83, 44, 0], 'cypress'],
  'Cão Grande': ['spire', 'jungle', 0, [0, 42, 64, 53, 76, 111, 265, 112, 61, 50, 79, 38, 0], 'tropical'],
  Seychellois: ['granite', 'jungle', 0, [0, 63, 91, 118, 116, 157, 164, 130, 106, 79, 0], 'palm', 'turquoise'],
  'Štrbské Pleso': ['horn', 'alpine', 153, [0, 82, 173, 141, 204, 144, 155, 179, 139, 107, 72, 0], 'pine', 'turquoise'],
  Triglav: ['cirque', 'lime', 162, [0, 74, 165, 145, 196, 251, 211, 173, 185, 93, 0], 'pine'],
  Daallo: ['mesa', 'grass', 0, [0, 73, 131, 169, 161, 158, 135, 98, 65, 70, 0], 'cypress'],
  Drakensberg: ['mesa', 'grass', 0, [0, 104, 196, 186, 179, 190, 175, 174, 184, 188, 195, 148, 72, 0]],
  Seoraksan: ['spire', 'alpine', 0, [0, 42, 126, 74, 141, 96, 191, 121, 184, 199, 147, 166, 79, 0], 'autumn'],
  Kinyeti: ['meadow', 'jungle', 0, [0, 46, 119, 149, 144, 166, 191, 137, 90, 57, 0], 'cypress'],
  Barkal: ['mesa', 'clay', 0, [0, 65, 119, 129, 121, 130, 129, 126, 103, 44, 0]],
  Alishan: ['horn', 'rainforest', 0, [0, 87, 133, 126, 151, 185, 149, 121, 133, 79, 0], 'cypress'],
  Karakul: ['cirque', 'dry', 149, [0, 86, 149, 162, 123, 104, 169, 156, 222, 143, 0], null, 'turquoise'],
  Mahale: ['meadow', 'rainforest', 0, [0, 81, 143, 171, 161, 179, 137, 98, 117, 77, 0], 'palm', 'turquoise'],
  Ramelau: ['meadow', 'rainforest', 0, [0, 68, 86, 136, 124, 146, 187, 135, 152, 114, 71, 0], 'broadleaf'],
  Nemrut: ['meadow', 'gold', 0, [0, 37, 64, 93, 125, 157, 122, 89, 60, 42, 0]],
  Rwenzori: ['cirque', 'jungle', 162, [0, 114, 165, 199, 187, 154, 173, 206, 215, 126, 0]],
  Hoverla: ['meadow', 'pasture', 0, [0, 73, 88, 109, 151, 184, 157, 117, 99, 68, 0], 'pine'],
  Eryri: ['horn', 'alpine', 0, [0, 67, 93, 123, 181, 149, 125, 154, 101, 71, 0]],
  Chimgan: ['cirque', 'alpine', 156, [0, 109, 139, 154, 147, 128, 173, 189, 162, 66, 0], 'cypress'],
  Tepui: ['mesa', 'jungle', 0, [0, 67, 123, 152, 184, 195, 204, 208, 206, 212, 224, 164, 0], 'tropical'],
  'Pico Bolívar': ['horn', 'grass', 207, [0, 88, 123, 174, 128, 184, 172, 239, 201, 115, 73, 0]]
};

export function alpineSite(ctx, name) {
  const id = Object.keys(ranges).find(key => name?.includes(key));
  if (!id) return false;
  const spec = ranges[id];
  if (['icecap', 'cone'].includes(spec[0])) {
    summit(ctx, id, spec);
    if (id === 'Chimborazo') {
      addRelief(ctx, 'snowy', 0.072, -0.005, 0.056, 0.145, -0.36, 'granite', 'snow');
    } else if (id === 'Basilé') {
      for (let j = -2; j <= 2; j++) addPoly(ctx, 'dodeca', 0.017, 'basalt',
        j * 0.031, 0.01, 0.079 - j * j * 0.007, 1.54, 0.54, 1);
    } else if (id === 'Cotopaxi' || id === 'Damavand') {
      if (id === 'Damavand') addRelief(ctx, 'rolling', -0.071, 0.046, 0.051, 0.062, -0.92, 'sandstone', 'steppeGrass');
      for (let i = -3; i <= 3; i++) addPoly(ctx, 'icosa', 0.013,
        id === 'Cotopaxi' ? 'olive' : 'steppeGrass', 0.027 * i, 0.013, 0.093 - i * i * 0.002, 1.4, 0.6, 0.9);
    }
  }
  else {
    const row = massif(ctx, id, spec);
    details(ctx, id, row);
  }
  return true;
}

function pool(ctx, x, z, size, depth, color = 'turquoise') {
  addCyl(ctx, size, size + 0.006, 0.005, 16, 'graniteLt', x, 0.01, z, 0, -0.26).scale.z = depth;
  addCyl(ctx, size * 0.97, size, 0.003, 16, color, x, 0.014, z, 0, -0.26).scale.z = depth;
}

// Seat each house independently along a contour. The foundations and
// balconies stay upright when the timber street climbs a mountainside.
function hamlet(ctx, row, lots, wall, roof, flat = false) {
  lots.forEach(([x, z, w, h], i) => {
    const base = Math.max(0.013, row.level(x, z));
    const top = base + h;
    const d = w * 0.83;
    addBox(ctx, w, top-0.009, d, i % 3 ? wall : 'marbleWarm', x, 0.009, z);
    if (flat) addBox(ctx, w + 0.002, 0.002, d + 0.002, roof, x, top, z);
    else {
      addGableRoof(ctx, w + 0.003, d + 0.002, 0.008, roof, x, top, z);
      addBox(ctx, w + 0.001, 0.002, d + 0.003, 'woodDark', x, top-0.005, z);
      if (ctx.hi) addBox(ctx, 0.003, 0.011, 0.003, 'granite', x + w * 0.28, top, z);
    }
    for (const side of [-1, 1]) addBox(ctx, 0.003, 0.004, 0.002, 'windowAmber', x + side * w * 0.23, top-0.011, z + d * 0.5);
  });
}

function village(ctx, x, z, count, wall, roof, flat = false) {
  for (let i = 0; i < count; i++) {
    const px = x + (i - (count - 1) / 2) * 0.024;
    const pz = z + 0.007 * Math.sin(i * 4);
    const h = 0.015 + 0.004 * (i % 3);
    addBox(ctx, 0.021, h, 0.019, wall, px, 0.012, pz);
    if (flat) addBox(ctx, 0.022, 0.003, 0.021, roof, px, 0.011 + h, pz);
    else addGableRoof(ctx, 0.024, 0.022, 0.011, roof, px, 0.012 + h, pz);
    if (ctx.hi) for (const dx of [-0.005, 0.005])
      addBox(ctx, 0.004, 0.006, 0.002, 'windowAmber', px + dx, h + 0.002, pz + 0.009);
  }
}

function chapel(ctx, x, y, z, wall, roof, spire = true) {
  addBox(ctx, 0.038, 0.026, 0.025, wall, x, y, z);
  addGableRoof(ctx, 0.042, 0.029, 0.015, roof, x, y + 0.026, z);
  const tx = x + (spire ? 0.015 : 0), tz = z + (spire ? 0.01 : 0);
  addCyl(ctx, 0.009, 0.011, 0.046, spire ? 4 : 10, wall, tx, y, tz, 0, Math.PI / 4);
  addCone(ctx, 0.013, spire ? 0.036 : 0.021, 8, roof, tx, y + 0.046, tz);
  addBox(ctx, 0.005, 0.01, 0.004, 'archShadow', tx, y + 0.034, tz + 0.008);
  for (const dx of [-0.012, -0.003]) addBox(ctx, 0.004, 0.009, 0.003, 'windowAmber', x + dx, y + 0.013, z + 0.012);
}

function gallery(ctx, x, z, width, h, mat) {
  // A weathered span with a vaulted underside, thick abutments, and a
  // broken capstone outline. The centre is open from both faces.
  let previous;
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * i / 14;
    const p = [x + width * Math.cos(a), 0.011 + h * Math.sin(a), z + 0.005 * Math.sin(a * 3)];
    if (previous) addStrut(ctx, previous, p, 0.024, 0.023, mat);
    addPoly(ctx, 'dodeca', 0.016, mat, ...p, 1 + Math.cos(a) ** 2, 1.1, 0.95, a);
    previous = p;
  }
}

function waterfall(ctx, id, row, x, width) {
  const points = row(x);
  for (let i = 3; i < 10; i++) {
    const [px, y, z] = points[i], [qx, v, w] = points[i + 1];
    addStrut(ctx, [px, y + 0.002, z + 0.003], [qx, v + 0.002, w + 0.003], width, 0.005, 'iceBlue');
    if (i % 2) addPoly(ctx, 'icosa', width * 0.6, 'waterFoam', px, y + 0.002, z + 0.003, 1.1, 0.6, 0.9);
  }
  const [px, , pz] = points[10];
  stream(ctx, id, [[px * 1000, pz * 1000, 14, 6], [x + 7, 105, 14, 8], [x - 8, 116, 14, 12], [0, 130, 14, 16]]);
}

function details(ctx, id, row) {
  switch (id) {
    case 'Dame de Mali': {
      // Project the forehead, nose, lips and chin from the eroded face.
      const profile = row(0);
      for (const [level, r, length] of [[4, 0.024, 0.91], [5, 0.017, 1.42], [6, 0.015, 1.14], [7, 0.021, 0.99]]) {
        const [x, y, z] = profile[level];
        addPoly(ctx, 'dodeca', r, 'granite', x, y, z, 1.16, 0.97, length);
      }
      break;
    }
    case 'Zuma':
      for (let i = -1; i <= 1; i++) addPoly(ctx, 'dodeca', 0.028, 'granite',
        0.045 * i, 0.012, 0.049 - 0.013 * i * i, 1.18, 0.87 + i * 0.13, 0.91);
      break;
    case 'Kinabalu':
      for (const [x, h] of [[0.033, 0.197], [0.071, 0.15], [-0.022, 0.188]])
        addRelief(ctx, 'snowy', x, -0.006, 0.035, h, x * 13, 'granite', 'basalt');
      break;
    case 'Dabous': {
      // The flat engraving face and both outlines share the same local plane.
      const a = Math.atan(0.63);
      addBox(ctx, 0.101, 0.077, 0.024, 'sandstone', 0, 0.008, 0.0945, -a);
      for (const dx of [-0.058, 0.058]) addPoly(ctx, 'dodeca', 0.038, 'roseStone', dx, 0.026, 0.058, 0.86, 1.09, 1.1);
      addPoly(ctx, 'dodeca', 0.055, 'sandstone', 0, 0.038, 0.036, 1.14, 0.83, 0.81);
      // Incised giraffe profiles extend along the sloping sandstone face.
      for (const dx of [-0.031, 0.015]) {
        const p = (u, v) => [u + dx, 0.018 + v, 0.103 - 0.63 * v];
        for (const [a, b] of [[[-0.012, 0.014], [0.008, 0.021]], [[0.008, 0.021], [0.015, 0.052]],
          [[0.015, 0.052], [0.024, 0.052]], [[-0.012, 0.014], [-0.013, 0]], [[0.008, 0.021], [0.01, 0]]])
          addStrut(ctx, p(...a), p(...b), 0.003, 0.003, 'woodWarm');
      }
      break;
    }
    case 'Command Ridge':
      // Low phosphate pinnacles and the summit lookout.
      for (let j = -3; j <= 3; j++) {
        const [x, y, z] = row(j * 18)[3];
        addCyl(ctx, 0.004, 0.009, 0.023 + 0.009 * Math.sin(j), 6, 'limestone', x, y - 0.004, z);
      }
      break;
    case 'Malbun': case 'Deosai': case 'Nyika':
      for (let i = 0; i < 22; i++) {
        const a = i * 2.4, r = 0.027 + 0.078 * (i % 7) / 7;
        addPoly(ctx, 'dodeca', 0.004, i % 3 ? 'violetBloom' : 'marbleWarm', r * Math.cos(a), 0.014, 0.065 + r * Math.sin(a) * 0.44, 1.2, 1, 1);
      }
      break;
    case 'Pokhara': case 'Cradle Mountain': case 'Štrbské Pleso':
      for (const side of [-1, 1]) {
        const x = side * 0.09, z = side>0 ? 0.056 : 0.048;
        addPoly(ctx, 'dodeca', 0.036, 'olive', x, 0.008, z, 0.92, 0.45, 1.23);
        for (let j = -1; j <= 1; j++) addTree(ctx, 'pine', x + j * 0.012, 0.017, z + j * 0.014, 0.62 + 0.15 * j);
      }
      if (id === 'Pokhara') {
        addPoly(ctx, 'dodeca', 0.012, 'woodWarm', 0.009, 0.013, 0.067, 2.11, 0.36, 0.67);
        addBox(ctx, 0.019, 0.007, 0.011, 'vermilion', 0.009, 0.016, 0.067);
      }
      break;
    case 'Kirkjufell':
      for (const x of [-0.067, -0.031, 0.006]) {
        addBluff(ctx, x, 0.055, 0.036, 0.046, 0.74, 'basalt', 'granite', 'olive');
        addStrut(ctx, [x, 0.056, 0.074], [x, 0.012, 0.096], 0.019, 0.005, 'iceBlue');
        addPoly(ctx, 'icosa', 0.009, 'waterFoam', x, 0.014, 0.096, 1.65, 0.53, 0.83);
      }
      break;
    case 'Hallstatt':
      // An irregular terraced street descends to the church landing.
      addPoly(ctx, 'dodeca', 0.048, 'granite', -0.031, 0.009, 0.045, 1.65, 0.24, 0.77);
      hamlet(ctx, row, [[-0.089, 0.019, 0.017, 0.018], [-0.063, 0.022, 0.019, 0.024],
        [-0.039, 0.015, 0.02, 0.019], [-0.016, 0.018, 0.018, 0.024], [0.009, 0.024, 0.022, 0.015]], 'woodWarm', 'slateRoof');
      hamlet(ctx, row, [[-0.086, 0.046, 0.021, 0.028], [-0.062, 0.053, 0.019, 0.029],
        [-0.038, 0.046, 0.019, 0.021]], 'travertine', 'terracottaDk');
      addBox(ctx, 0.049, 0.01, 0.034, 'graniteLt', 0.002, 0.008, 0.052);
      chapel(ctx, 0.006, 0.018, 0.051, 'whitewash', 'slateRoof');
      addBox(ctx, 0.008, 0.004, 0.033, 'woodWarm', -0.034, 0.013, 0.081);
      for (const z of [0.073, 0.094]) addCyl(ctx, 0.001, 0.001, 0.009, 6, 'woodDark', -0.03, 0.01, z);
      break;
    case 'Theth':
      stream(ctx, id, [[8, -15, 39, 5], [10, 16, 20, 7], [-14, 45, 17, 9], [-26, 70, 16, 7], [8, 107, 15, 13], [0, 138, 14, 9]]);
      for (const [x, z, h] of [[0.051, 0.069, 0.06], [-0.078, 0.044, 0.041]]) {
        addBox(ctx, 0.026, h, 0.029, 'limestone', x, 0.012, z);
        addGableRoof(ctx, 0.031, 0.034, 0.013, 'slateRoof', x, h + 0.012, z);
        for (let j = 0; j < 3; j++) addBox(ctx, 0.003, 0.008, 0.003, 'archShadow', x + 0.006 * (j % 2), h-j * 0.012, z + 0.014);
      }
      break;
    case 'Mont Blanc':
      // Short granite aiguilles emerge from an eastern shoulder of the ice
      // basin. The snow and blue ice run continuously down the central gully.
      for (const [x, z, h, r] of [[0.059, -0.023, 0.139, 0.044], [0.033, -0.012, 0.111, 0.04], [0.084, -0.027, 0.115, 0.036]]) {
        addRelief(ctx, 'snowy', x, z, r, h, x * 18, 'granite', 'graniteLt');
      }
      hamlet(ctx, row, [[0.008, 0.083, 0.018, 0.013], [0.026, 0.067, 0.016, 0.018],
        [0.046, 0.074, 0.018, 0.015], [0.067, 0.061, 0.019, 0.017], [0.079, 0.085, 0.014, 0.013]], 'woodWarm', 'slateRoof');
      for (const x of [-0.091, -0.073, -0.056, 0.098, 0.107]) {
        const z = 0.046 + Math.sin(x * 49) * 0.024;
        addTree(ctx, 'pine', x, Math.max(0.011, row.level(x, z)-0.004), z, 0.4 + 0.14 * Math.cos(210 * x));
      }
      break;
    case 'Sulaiman-Too': {
      const [x, y, z] = row(-42)[3];
      addBox(ctx, 0.017, 0.017, 0.016, 'marbleWarm', x, y-0.006, z);
      addDome(ctx, 0.008, 0.66, 10, 5, 'travertine', x, y + 0.011, z);
      hamlet(ctx, row, [[-0.082, 0.02, 0.022, 0.017], [-0.058, 0.026, 0.021, 0.023], [-0.035, 0.036, 0.018, 0.017],
        [-0.011, 0.038, 0.02, 0.02], [0.029, 0.039, 0.025, 0.016], [0.054, 0.026, 0.021, 0.019],
        [0.079, 0.021, 0.024, 0.018]], 'adobe', 'sandLight', true);
      for (let i = -4; i <= 4; i++) {
        const u = i * 0.019, v = 0.088-i * i * 0.0014;
        addBox(ctx, 0.016, 0.006, 0.012, 'woodWarm', u, 0.011, v);
        addGableRoof(ctx, 0.019, 0.015, 0.005, i % 3 ? 'faience' : 'crimson', u, 0.025, v);
        for (const s of [-1, 1]) addBox(ctx, 0.0014, 0.01, 0.0014, 'woodDark', u + s * 0.007, 0.016, v);
      }
      break;
    }
    case 'Isalo':
      // The oasis edge follows an eroded, winding sandstone gorge.
      addCyl(ctx, 0.046, 0.048, 0.005, 19, 'turquoise', 0.002, 0.011, 0.054, 0, 0.26).scale.x = 0.65;
      for (const [x, z, r] of [[-0.031, 0.063, 0.72], [0.036, 0.028, 0.58], [0.032, 0.084, 0.68], [-0.047, 0.083, 0.56]]) {
        addTree(ctx, 'palm', x, Math.max(0.011, row.level(x, z)-0.004), z, r);
      }
      for (let i = 0; i < 15; i++) {
        const x = 0.031 * Math.cos(i * 0.41), z = 0.054 + 0.047 * Math.sin(i * 0.41);
        addPoly(ctx, 'dodeca', 0.008, i % 3 ? 'adobe' : 'olive', x, row.level(x, z), z, 1.3, 0.84, 1.07, i);
      }
      break;
    case 'Le Morne':
      for (const [x, z] of [[-0.082, 0.031], [-0.07, 0.054], [-0.057, 0.066], [0.047, 0.07], [0.064, 0.079], [0.088, 0.053]]) {
        addTree(ctx, 'palm', x, Math.max(0.011, row.level(x, z)-0.004), z, 0.51 + 0.11 * Math.sin(x * 102));
      }
      break;
    case 'Grossglockner': case 'Transfăgărășan':
      road(ctx, id, id === 'Grossglockner' ? 6 : 4);
      if (id === 'Transfăgărășan') pool(ctx, -0.084, 0.045, 0.042, 0.83);
      break;
    case 'Gergeti':
      addRelief(ctx, 'rolling', -0.022, 0.054, 0.076, 0.077, 0.33, 'olive', 'emeraldLt');
      chapel(ctx, -0.023, 0.078, 0.056, 'travertine', 'granite', false);
      break;
    case 'Hoverla':
      village(ctx, -0.036, 0.063, 4, 'woodWarm', 'woodDark');
      chapel(ctx, 0.051, 0.012, 0.059, 'woodWarm', 'slateRoof');
      break;
    case 'Mavrovo': chapel(ctx, -0.006, 0, 0.068, 'limestone', 'terracottaDk'); break;
    case 'Fouta': case 'Drakensberg': case 'Guiana Shield':
      waterfall(ctx, id, row, id === 'Guiana Shield' ? -53 : 12, id === 'Drakensberg' ? 0.005 : 0.014);
      break;
    case 'Wilhelm':
      pool(ctx, -0.04, 0.065, 0.05, 0.75);
      pool(ctx, 0.054, 0.077, 0.042, 0.63, 'glacierDeep');
      break;
    case 'Golden Mountains': case 'Wakhan Corridor': case 'Madriu': case 'Triglav': case 'Kokoda':
      stream(ctx, id, [[3, -12, 35, 5], [-9, 16, 22, 7], [17, 48, 16, 11], [-18, 78, 15, 7], [-9, 107, 15, 10], [9, 133, 14, 14]]);
      for (const side of [-1, 1]) addRelief(ctx, 'rolling', side * 0.082, 0.035, 0.049,
        side > 0 ? 0.086 : 0.113, side, 'granite', id === 'Wakhan Corridor' ? 'sandstone' : 'olive');
      break;
    case 'Phobjikha':
      pool(ctx, 0, 0.057, 0.09, 0.52, 'glacierDeep');
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.034;
        addCyl(ctx, 0.001, 0.001, 0.017, 5, 'ironDark', x, 0.015, 0.076);
        addPoly(ctx, 'icosa', 0.009, 'whitewash', x, 0.033, 0.076, 1.4, 0.73, 0.71);
        addStrut(ctx, [x + 0.008, 0.031, 0.076], [x + 0.012, 0.053, 0.076], 0.003, 0.003, 'ironDark');
        addPoly(ctx, 'icosa', 0.004, 'ironDark', x + 0.012, 0.053, 0.076);
      }
      break;
    case 'Ennedi': case 'Sehlabathebe': case 'Spitzkoppe':
      gallery(ctx, 0.005, 0.06, 0.052, id === 'Ennedi' ? 0.144 : 0.074, id === 'Spitzkoppe' ? 'roseStone' : 'sandstone');
      if (id !== 'Spitzkoppe') pool(ctx, 0.012, 0.076, 0.05, 0.64);
      break;
    case 'Sinai': case 'Eryri':
      for (const sign of [-1, 1]) {
        addBox(ctx, 0.123, 0.03, 0.008, 'travertine', 0, 0.012, 0.063 + sign * 0.026);
        addBox(ctx, 0.008, 0.032, 0.057, 'travertine', 0.059 * sign, 0.012, 0.063);
        for (const x of [-0.059, -0.02, 0.02, 0.059]) {
          if (id === 'Eryri') addCyl(ctx, 0.012, 0.013, 0.059, 10, 'graniteLt', x, 0.012, 0.063 + sign * 0.026);
          else if (Math.abs(x)>0.03) addBox(ctx, 0.017, 0.046, 0.018, 'sandstone', x, 0.012, 0.063 + sign * 0.026);
        }
      }
      if (id === 'Sinai') chapel(ctx, 0, 0.012, 0.06, 'travertine', 'terracottaDk', false);
      break;
    case 'Pico Bolívar': case 'Monte Titano': {
      const [x, y, z] = row(52)[3];
      const start = [x, y + 0.018, z], end = [-0.067, 0.055, 0.074];
      for (const [u, v, w] of [start, end]) addBox(ctx, 0.007, v - 0.012, 0.007, 'steel', u, 0.012, w);
      addStrut(ctx, start, end, 0.002, 0.002, 'ironDark');
      addBox(ctx, 0.023, 0.018, 0.019, 'vermilion', (x + end[0]) / 2, (y + 0.073) / 2 - 0.018, (z + end[2]) / 2);
      break;
    }
    case 'Khinalug': case 'Jebel Shams': case 'Toubkal':
      for (let i = 0; i < 3; i++) village(ctx, -0.028 + i * 0.023, 0.032 + i * 0.027, 5-i, 'adobe', 'sandLight', true);
      if (id === 'Jebel Shams') for (let i = 0; i < 4; i++) addTree(ctx, 'sakura', -0.07 + i * 0.026, 0.012, 0.093, 0.41);
      break;
    case 'Thaba Bosiu': case 'Rhumsiki':
      for (let i = -2; i <= 2; i++) {
        const z = 0.076-i * i * 0.007;
        addCyl(ctx, 0.014, 0.015, 0.023, 10, 'adobe', i * 0.037, 0.012, z);
        addCone(ctx, 0.018, 0.023, 12, 'sandstone', i * 0.037, 0.035, z);
      }
      break;
    case 'Barkal':
      for (const side of [-1, 1]) for (let i = 0; i < 6; i++)
        addCyl(ctx, 0.006, 0.008, 0.037, 8, 'sandstone', side * 0.027, 0.012, 0.035 + i * 0.015);
      break;
    case 'Nemrut':
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.041, z = 0.077-i * i * 0.008;
        addPoly(ctx, 'dodeca', 0.02, 'travertine', x, 0.036, z, 0.93, 1.3, 0.92, i * 0.08);
        addCone(ctx, 0.02, i % 2 ? 0.019 : 0.038, 9, 'sandstone', x, 0.053, z);
        addBox(ctx, 0.008, 0.013, 0.01, 'travertine', x, 0.029, z + 0.016);
        addBox(ctx, 0.027, 0.004, 0.007, 'sandstone', x, 0.041, z + 0.014);
      }
      break;
    case 'Blue and John': case 'Ramelau': case 'Mulanje':
      for (let i = 0; i < 4; i++) for (let j = -5; j <= 5; j++) {
        const x = j * 0.017, z = 0.042 + i * 0.014 + 0.013 * Math.cos(j * 0.5);
        addPoly(ctx, 'icosa', 0.009, i % 2 ? 'olive' : 'emerald', x, 0.016, z, 1.4, 0.7, 0.71);
      }
      break;
  }
}

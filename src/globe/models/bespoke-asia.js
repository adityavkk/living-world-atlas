import * as THREE from 'three';

import { TWO_PI, HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addStupaBell, addLotusTower, addVolcanoCone, addAlpineMassifPeak, addSphere, addTorus, addPoly, addStrut, addArchedWall, addScallopedFujiSnow, addGableRoof, addTree, addMiniTorii } from './primitives.js';

// Steps ascend toward the back of the scene. Each tread extends down to the base.
function stairway(ctx, x, y, z, width, rise, run, count, material) {
  for (let i = 0; i < count; i++) {
    addBox(ctx, width, rise * (i + 1) / count, run / count, material,
      x, y, z - run * (i + 0.5) / count);
  }
}

function windowRow(ctx, x, y, z, count, spacing, height, material = 'archShadow') {
  for (let i = 0; i < count; i++) {
    addBox(ctx, spacing * 0.48, height, 0.004, material, x + (i - (count - 1) / 2) * spacing, y, z);
  }
}

// Join horizontal contours ordered from +Z toward +X. Separate triangles keep
// the creases sharp even when the globe batches meshes by material.
function loft(rings, cap = true, base = false) {
  const vertices = [];
  for (let k = 1; k < rings.length; k++) {
    const lower = rings[k - 1], upper = rings[k];
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % lower.length;
      vertices.push(...lower[i], ...lower[j], ...upper[i], ...upper[i], ...lower[j], ...upper[j]);
    }
  }
  function closeRim(rim) {
    const center = [0, 1, 2].map(axis => rim.reduce((sum, pt) => sum + pt[axis], 0) / rim.length);
    rim.forEach((pt, i) => vertices.push(...center, ...pt, ...rim[(i + 1) % rim.length]));
  }
  if (cap) closeRim(rings.at(-1));
  if (base) closeRim([...rings[0]].reverse());
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

function crag(ctx, x, z, radius, height, seed, terrain, foliage) {
  const sea = terrain === 'bay', cliff = terrain === 'cliff';
  const count = ctx.hi ? 15 : 9;
  // Recessed tidal notch, projecting shoulders, broken tree line and tilted summit.
  const profile = [
    [0, sea ? 0.72 : 1], [0.09, sea ? 0.57 : 0.89], [0.19, sea ? 1 : 0.84],
    [0.46, cliff ? 0.96 : 0.78], [sea ? 0.77 : cliff ? 0.86 : 0.64, sea ? 0.82 : 0.69],
    [0.89, sea ? 0.66 : 0.48], [0.98, 0.24]
  ];
  const ring = ([t, width], k) => Array.from({ length: count }, (_, i) => {
    const a = TWO_PI * i / count;
    const flute = Math.sin(3 * a + seed) * 0.17 + Math.cos(5 * a - seed) * 0.12;
    const r = width * (1 + flute + 0.09 * Math.sin(2 * a + k + seed));
    const cut = [0, 0.018, 0.046, 0.072, cliff ? 0.06 : 0.135, 0.055, 0.034][k];
    return [r * Math.sin(a) + t * (0.36 * Math.cos(seed) + 0.13 * Math.sin(t * 6 + seed)),
      t + cut * Math.sin(a * 2 + seed + t) + cut * flute,
      r * Math.cos(a) * (cliff ? 0.72 : 0.89) + t * 0.18 * Math.sin(seed)];
  });
  function band(start, end, mat) {
    attachMesh(ctx, `crag_${terrain}_${seed}_${start}_${count}`, () =>
      loft(profile.slice(start, end + 1).map((p, i) => ring(p, start + i)), end === 6),
      mat, x, 0.010, z, 0, 0, 0, radius, height, radius);
  }
  band(0, 2, cliff ? 'basalt' : sea ? 'granite' : 'forestDark');
  band(2, 4, cliff ? 'granite' : 'graniteLt');
  band(4, 6, foliage);
  if (ctx.hi) {
    for (const i of [0, 1, count - 2]) {
      const [dx, dy, dz] = ring(profile[4], 4)[i];
      addPoly(ctx, 'icosa', radius * 0.23, i ? foliage : 'emerald', x + dx * radius,
        0.010 + dy * height, z + dz * radius, 1.2, 1.7, 1, seed);
    }
  }
}

export const builders = {
  komodo(ctx) {
    // Padar's narrow saddle separates three bays with contrasting beaches.
    addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 24 : 14, 'oceanDeep');
    for (const [x, z, yaw, beach] of [[-0.067, 0.048, -0.34, 'sandLight'], [0.058, 0.047, 0.62, 'dolomitePink'], [0.032, -0.061, 0.08, 'basalt']]) {
      addCyl(ctx, 0.062, 0.065, 0.004, 13, 'turquoise', x, 0.011, z, 0, yaw);
      addTorus(ctx, 0.047, 0.005, 5, 14, beach, x, 0.015, z, HALF_PI, 0, -yaw + (z < 0 ? 0 : Math.PI), Math.PI);
    }
    for (const [x, z, r, h] of [[-0.102, -0.009, 0.041, 0.065], [-0.061, -0.023, 0.051, 0.13],
      [-0.023, -0.065, 0.037, 0.076], [-0.009, -0.002, 0.044, 0.073], [0, 0.04, 0.026, 0.046],
      [0.014, 0.084, 0.032, 0.032], [0.064, -0.01, 0.051, 0.096], [0.105, -0.042, 0.031, 0.057]]) {
      addCyl(ctx, r * 0.76, r, h * 0.32, 7, 'cocoaHill', x, 0.01, z);
      addCone(ctx, r * 0.88, h * 0.79, 7, 'savannaGrass', x, 0.01 + h * 0.26, z, -0.11, 0.35, -0.12);
      for (const side of [-1, 1]) addPoly(ctx, 'icosa', r * 0.44, 'olive',
        x + side * r * 0.42, 0.012 + h * 0.35, z, 1.26, h / r * 0.56, 1.16, 0.42);
    }
  },

  // 6. TAJ MAHAL (IN) — Broad Marble Terrace + Real Pointed Pishtaq Iwan + Charbagh Pool & Minarets!
  taj_mahal(ctx) {
    const hi = ctx.hi;
    // Lower Charbagh sandstone garden courtyard + turquoise reflecting pool + cypress avenues!
    addBox(ctx, 0.228, 0.010, 0.228, 'emerald', 0, 0, 0);
    addBox(ctx, 0.028, 0.005, 0.090, 'turquoise', 0, 0.008, 0.068);
    addBox(ctx, 0.036, 0.003, 0.094, 'marbleWarm', 0, 0.007, 0.068);
    if (hi) {
      for (const cz of [0.056, 0.082, 0.104]) {
        addTree(ctx, 'cypress', -0.032, 0.010, cz, 0.56);
        addTree(ctx, 'cypress',  0.032, 0.010, cz, 0.56);
      }
    }

    // Elevated white Makrana marble terrace platform with dark recessed blind-arcade niches!
    const platY = 0.010;
    const platH = 0.024;
    addBox(ctx, 0.194, platH, 0.156, 'marbleWarm', 0, platY, -0.022);
    if (hi) {
      for (const nx of [-0.072, -0.044, -0.016, 0.016, 0.044, 0.072]) {
        addBox(ctx, 0.014, 0.014, 0.004, 'archShadow', nx, platY + 0.004, 0.056);
      }
    }

    const baseY = platY + platH;
    const mausZ = -0.022;

    // Chamfered main white marble mausoleum body
    addBox(ctx, 0.108, 0.086, 0.108, 'marble', 0, baseY, mausZ);
    // Warm inner sanctuary glow core visible through the grand pointed pishtaq iwan!
    addBox(ctx, 0.042, 0.054, 0.112, 'archShadow', 0, baseY + 0.004, mausZ);
    addBox(ctx, 0.024, 0.034, 0.114, 'windowAmber', 0, baseY + 0.008, mausZ);

    // Grand vaulted front & back central PISHTAQ pointed-arch iwan frames!
    addArchedWall(ctx, 0.056, 0.098, 0.014, 0.034, 0.074, 'marble', 0, baseY, mausZ + 0.054, 0, 1, 1, 1, { pointed: true, segs: hi ? 7 : 4 });
    addArchedWall(ctx, 0.056, 0.098, 0.014, 0.034, 0.074, 'marble', 0, baseY, mausZ - 0.054, Math.PI, 1, 1, 1, { pointed: true, segs: hi ? 7 : 4 });
    if (hi) {
      // Side pishtaq iwans on left & right + flanking double-stacked dark arched side niches!
      addArchedWall(ctx, 0.054, 0.096, 0.012, 0.032, 0.070, 'marble',  0.054, baseY, mausZ,  HALF_PI, 1, 1, 1, { pointed: true, segs: 6 });
      addArchedWall(ctx, 0.054, 0.096, 0.012, 0.032, 0.070, 'marble', -0.054, baseY, mausZ, -HALF_PI, 1, 1, 1, { pointed: true, segs: 6 });
      for (const sx of [-0.040, 0.040]) {
        addBox(ctx, 0.016, 0.024, 0.006, 'archShadow', sx, baseY + 0.010, mausZ + 0.054);
        addBox(ctx, 0.016, 0.024, 0.006, 'archShadow', sx, baseY + 0.046, mausZ + 0.054);
      }
    }

    // High marble drum + iconic full bulbous Mughal onion dome + gilded lotus finial!
    const domeSegs = hi ? 16 : 8;
    addCyl(ctx, 0.038, 0.040, 0.024, domeSegs, 'marble', 0, baseY + 0.086, mausZ);
    addOnionDome(ctx, 0.048, 0.118, domeSegs, 'marble', 0, baseY + 0.108, mausZ);
    addCyl(ctx, 0.0022, 0.0042, 0.036, 5, 'gold', 0, baseY + 0.222, mausZ);
    addSphere(ctx, 0.0055, 5, 4, 'gold', 0, baseY + 0.238, mausZ);

    // 4 symmetrical roof chhatri domed pavilions around the main dome!
    const chhatriPos = hi
      ? [[-0.038, -0.038], [0.038, -0.038], [-0.038, 0.038], [0.038, 0.038]]
      : [[-0.038, 0], [0.038, 0]];
    for (const [cx, cz] of chhatriPos) {
      addCyl(ctx, 0.012, 0.013, 0.018, hi ? 6 : 5, 'marbleWarm', cx, baseY + 0.086, mausZ + cz);
      addOnionDome(ctx, 0.016, 0.034, hi ? 10 : 5, 'marble', cx, baseY + 0.102, mausZ + cz);
      if (hi) addCyl(ctx, 0.0015, 0.002, 0.010, 4, 'gold', cx, baseY + 0.135, mausZ + cz);
    }

    // 4 slender ringed marble corner minarets with cantilevered balcony rings & crowned cupolas!
    const minCorners = [[-0.084, -0.068], [0.084, -0.068], [-0.084, 0.062], [0.084, 0.062]];
    for (const [mx, mz] of minCorners) {
      addCyl(ctx, 0.0068, 0.0112, 0.144, hi ? 10 : 5, 'marble', mx, baseY, mausZ + mz);
      if (hi) {
        for (const by of [0.046, 0.092, 0.136]) {
          addCyl(ctx, 0.0128, 0.0108, 0.0055, 10, 'marbleWarm', mx, baseY + by, mausZ + mz);
        }
        addOnionDome(ctx, 0.010, 0.022, 8, 'marble', mx, baseY + 0.144, mausZ + mz);
        addCyl(ctx, 0.0015, 0.002, 0.010, 4, 'gold', mx, baseY + 0.165, mausZ + mz);
      } else {
        addCone(ctx, 0.010, 0.020, 5, 'gold', mx, baseY + 0.144, mausZ + mz);
      }
    }
  },

  // 7. MOUNT FUJI & SAKURA LAKESHORE (JP) — Concave Stratovolcano + Scalloped Snow Mantle + Sakura + Torii!
  mount_fuji(ctx) {
    const hi = ctx.hi;
    // Forested volcanic foothills & shimmering Lake Kawaguchi azure mirror pool
    addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'forestDark', 0, 0, 0);
    const lake = addCyl(ctx, 0.072, 0.074, 0.006, hi ? 18 : 10, 'oceanDeep', 0.016, 0.007, 0.066);
    lake.scale.set(1.22, 1, 0.72);
    const lakeShimmer = addCyl(ctx, 0.044, 0.044, 0.003, hi ? 14 : 8, 'turquoise', 0.014, 0.011, 0.066);
    lakeShimmer.scale.set(1.18, 1, 0.68);

    // Authentic wide graceful concave stratovolcano (rBot 0.142 -> rTop 0.026, h 0.232!)
    const segs = hi ? 24 : 14;
    addVolcanoCone(ctx, 0.142, 0.026, 0.232, segs, 'slateBlue', 0, 0.008, -0.014);
    // Scalloped cascading white snow mantle with 7 natural glacial gullies!
    addScallopedFujiSnow(ctx, 0.142, 0.026, 0.232, segs, 'snow', 0, 0.008, -0.014);

    // Iconic crimson-vermilion Myojin Torii gate framing Lake Kawaguchi!
    addMiniTorii(ctx, 0.014, 0.012, 0.088, 1.15, 0.12);
    addSphere(ctx, 0.0065, 6, 5, 'lanternWarm', 0.014, 0.048, 0.088);

    // Lush pink spring cherry-blossom SAKURA trees along the lakeside shore!
    addTree(ctx, 'sakura', -0.064, 0.010, 0.078, 1.10);
    addTree(ctx, 'sakura',  0.074, 0.010, 0.068, 1.00);
    if (hi) {
      addTree(ctx, 'sakura', -0.094, 0.010, 0.042, 0.92);
      addTree(ctx, 'sakura',  0.096, 0.010, 0.032, 0.85);
      addTree(ctx, 'pine',   -0.082, 0.010, 0.062, 0.78);
    }
  },

  // 12. PARO TAKTSANG — TIGER'S NEST MONASTERY (BT) — Sheer Himalayan Cliff & Clinging Monastery!
  paro_taktsang(ctx) {
    const hi = ctx.hi;
    // Pine-forested Paro Valley gorge base
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'forestDark', 0, 0, 0);
    addTree(ctx, 'pine', -0.086, 0.012, 0.064, 0.95);
    addTree(ctx, 'pine',  0.078, 0.012, 0.068, 0.88);
    addTree(ctx, 'pine', -0.048, 0.012, 0.086, 0.80);

    crag(ctx, -0.038, -0.043, 0.067, 0.289, 1.8, 'cliff', 'forestDark');
    crag(ctx, 0.039, -0.050, 0.061, 0.231, 5.6, 'cliff', 'emerald');
    crag(ctx, -0.077, -0.005, 0.041, 0.181, 3.7, 'cliff', 'emerald');
    // Rock shelves step down to the right beneath the whitewashed chapels.
    for (const [x, z, y, w, h] of [[-0.042, 0.021, 0.181, 0.063, 0.046],
      [0.006, 0.042, 0.139, 0.077, 0.054], [0.061, 0.024, 0.104, 0.048, 0.038]]) {
      addPoly(ctx, 'icosa', w * 0.72, 'graniteLt', x, y * 0.53, z - 0.012,
        1, y * 0.84 / w, 0.91, x * 37);
      addBox(ctx, w + 0.005, 0.009, 0.054, 'woodDark', x, y - 0.009, z);
      addBox(ctx, w, h, 0.048, 'whitewash', x, y, z);
      addBox(ctx, w + 0.003, 0.012, 0.050, 'crimson', x, y + h - 0.012, z);
      windowRow(ctx, x, y + h - 0.029, z + 0.024, 4, w / 5, 0.014);
      addGableRoof(ctx, w + 0.014, 0.062, 0.021, 'gold', x, y + h, z);
      if (hi) {
        addBox(ctx, w + 0.016, 0.004, 0.064, 'vermilion', x, y + h - 0.003, z);
        addCone(ctx, 0.005, 0.016, 6, 'torchGold', x, y + h + 0.019, z);
        windowRow(ctx, x, y + h - 0.010, z + 0.025, 6, w / 7, 0.006, 'windowAmber');
      }
    }
  },

  // 19. GUILIN & YANGSHUO LI RIVER KARST (CN — replaces dead temple_of_heaven!)
  guilin_karst(ctx) {
    const hi = ctx.hi;
    // Jade-turquoise winding Li River basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.098, 0.104, 0.006, hi ? 16 : 10, 'emerald', -0.028, 0.009, -0.024);

    const peaks = [
      [-0.062, -0.036, 0.044, 0.221, 'emerald'],
      [-0.008, -0.059, 0.051, 0.278, 'forestDark'],
      [ 0.056, -0.044, 0.043, 0.201, 'emerald'],
      [-0.088,  0.028, 0.034, 0.138, 'emeraldLt'],
      [ 0.084,  0.016, 0.036, 0.156, 'forestDark'],
      [ 0.016, -0.012, 0.034, 0.163, 'emerald']
    ];
    peaks.forEach(([x, z, r, h, mat], i) => crag(ctx, x, z, r, h, i * 2.4, 'river', mat));

    // Traditional curved stone Moon Bridge + bamboo raft with glowing fisherman lantern on the Li River!
    addTorus(ctx, 0.032, 0.006, 5, hi ? 12 : 8, 'marbleWarm', 0.020, 0.010, 0.058, 0, 0.3, 0, Math.PI);
    addBox(ctx, 0.034, 0.005, 0.012, 'woodWarm', -0.022, 0.012, 0.072, 0, -0.35, 0);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.008, 0.022, 0.068);
  },

  // 20. TERRACOTTA ARMY & ANCIENT XI'AN (CN) — Tang Bell Pavilion Over Excavated Terracotta Ranks!
  terracotta_xian(ctx) {
    const hi = ctx.hi;
    // Excavated loess earth archaeological pit + Ming granite terrace
    addBox(ctx, 0.214, 0.014, 0.186, 'adobe', 0, 0, 0);
    addBox(ctx, 0.182, 0.022, 0.096, 'graniteLt', 0, 0.014, -0.032);

    // Classic Xi'an crimson-and-gold double-eaved Tang-dynasty Bell Tower pavilion behind the pit!
    addBox(ctx, 0.118, 0.062, 0.076, 'crimson', 0, 0.036, -0.032);
    addBox(ctx, 0.092, 0.026, 0.080, 'windowAmber', 0, 0.054, -0.032);
    addPyramid(ctx, 0.082, 0.042, 'slateRoof', 0, 0.096, -0.032);
    addBox(ctx, 0.074, 0.044, 0.050, 'crimson', 0, 0.130, -0.032);
    addPyramid(ctx, 0.058, 0.048, 'gold', 0, 0.172, -0.032);
    addSphere(ctx, 0.008, 6, 5, 'torchGold', 0, 0.224, -0.032);

    // Neat marching ranks of sculpted miniature TERRACOTTA WARRIORS in foreground archaeological pit!
    const rows = hi ? 3 : 2;
    const cols = hi ? 6 : 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = -0.066 + c * (0.132 / Math.max(1, cols - 1));
        const wz = 0.032 + r * 0.024;
        addCyl(ctx, 0.0055, 0.0065, 0.028, 5, 'terracotta', wx, 0.014, wz);
        addSphere(ctx, 0.0055, 5, 4, 'terracottaDk', wx, 0.045, wz);
      }
    }
    // Earthen pit dividers
    addBox(ctx, 0.168, 0.012, 0.008, 'sandstone', 0, 0.014, 0.020);
    addBox(ctx, 0.168, 0.012, 0.008, 'sandstone', 0, 0.014, 0.090);
  },

  // 21. JAPANESE MULTI-TIERED PAGODA (JP — Fushimi Inari & Ancient Kyoto)
  japanese_pagoda(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.164, 0.020, 0.164, 'granite', 0, 0, 0);
    const tiers = [
      { w: 0.084, h: 0.048, rRoof: 0.098, y: 0.020 },
      { w: 0.068, h: 0.044, rRoof: 0.082, y: 0.078 },
      { w: 0.054, h: 0.040, rRoof: 0.066, y: 0.132 },
      { w: 0.040, h: 0.036, rRoof: 0.052, y: 0.180 }
    ];
    for (const t of tiers) {
      addBox(ctx, t.w, t.h, t.w, 'vermilion', 0, t.y, -0.012);
      addBox(ctx, t.w * 0.56, t.h * 0.48, t.w * 1.04, 'windowAmber', 0, t.y + t.h * 0.22, -0.012);
      addPyramid(ctx, t.rRoof * 0.74, 0.032, 'slateRoof', 0, t.y + t.h - 0.004, -0.012);
    }
    addCyl(ctx, 0.003, 0.006, 0.068, 6, 'gold', 0, 0.244, -0.012);
    addSphere(ctx, 0.009, 6, 5, 'gold', 0, 0.262, -0.012);
    // Row of miniature Fushimi Inari vermilion Torii arches leading up!
    addMiniTorii(ctx, 0, 0.018, 0.084, 0.88, 0);
    if (hi) {
      addMiniTorii(ctx, 0, 0.018, 0.062, 0.82, 0);
      addTree(ctx, 'sakura', -0.072, 0.018, 0.058, 0.85);
      addTree(ctx, 'sakura',  0.072, 0.018, 0.054, 0.80);
    }
  },

  // 30. ANGKOR WAT (KH)
  angkor_wat(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.228, 0.012, 0.196, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.196, 0.026, 0.168, 'sandstone', 0, 0.010, 0);
    addBox(ctx, 0.150, 0.028, 0.124, 'travertine', 0, 0.036, 0);
    addBox(ctx, 0.098, 0.024, 0.084, 'sandstone', 0, 0.064, 0);
    const lSegs = hi ? 12 : 8;
    addLotusTower(ctx, 0.038, 0.194, lSegs, 'sandstone', 0, 0.086, 0);
    const pos = [[-0.062, -0.040], [0.062, -0.040], [-0.062, 0.040], [0.062, 0.040]];
    for (const [px, pz] of pos) {
      addLotusTower(ctx, 0.025, 0.136, hi ? 10 : 6, 'travertine', px, 0.062, pz);
    }
    // Processional causeway, gallery and axial entrance to the upper sanctuary.
    addBox(ctx, 0.040, 0.020, 0.062, 'travertineLt', 0, 0.011, 0.094);
    stairway(ctx, 0, 0.030, 0.100, 0.032, 0.034, 0.043, hi ? 7 : 4, 'sandstone');
    addBox(ctx, 0.026, 0.040, 0.014, 'archShadow', 0, 0.062, 0.048);
    addBox(ctx, 0.012, 0.026, 0.006, 'lanternWarm', 0, 0.064, 0.056);
    for (const side of [-1, 1]) {
      addGableRoof(ctx, 0.076, 0.024, 0.016, 'adobe', side * 0.055, 0.057, 0.072);
      addBox(ctx, 0.072, 0.021, 0.010, 'woodDark', side * 0.055, 0.036, 0.069);
      windowRow(ctx, side * 0.055, 0.036, 0.077, hi ? 7 : 4, hi ? 0.010 : 0.017, 0.022, 'travertine');
    }
    if (hi) {
      for (const [y, radius] of [[0.150, 0.037], [0.187, 0.029], [0.222, 0.024]]) {
        addCyl(ctx, radius, radius + 0.003, 0.007, 12, 'travertine', 0, y, 0);
      }
    }
    if (hi) {
      addTree(ctx, 'palm', -0.086, 0.036, 0.072, 0.90);
      addTree(ctx, 'palm',  0.086, 0.036, 0.072, 0.90);
    }
  },

  // Present the ridge broadside in the north-up globe and at first paint.
  great_wall(ctx) {
    const hi = ctx.hi;
    const VIEW_YAW = -0.32;
    const COS_V = Math.cos(VIEW_YAW);
    const SIN_V = Math.sin(VIEW_YAW);
    const ridgeToModel = (s, d) => [
      s * COS_V - d * SIN_V,
      s * SIN_V + d * COS_V
    ];

    // 1. Elongated sculpted green & autumn-ochre Yanshan mountain ridge cradling the wall
    //    (narrower front-to-back depth along d so the entire diorama reads unmistakably wide left-to-right!)
    const baseRidge = addCyl(ctx, 0.168, 0.174, 0.009, hi ? 24 : 14, 'olive', 0, 0, 0, 0, -VIEW_YAW, 0);
    baseRidge.scale.set(1.0, 1.0, 0.44);

    // Sculpted green & warm autumn-ochre terraced ridge domes climbing gently from left (y=0.020) to right (y=0.078)
    const ridgeHills = [
      // [s, d, r, hScale, mat]
      [-0.130, -0.008, 0.044, 0.42, 'olive'],
      [-0.082, -0.006, 0.050, 0.60, 'emerald'],
      [-0.026, -0.012, 0.056, 0.78, 'olive'],
      [ 0.032, -0.016, 0.058, 0.96, 'cocoaHillLt'],
      [ 0.088, -0.014, 0.056, 1.18, 'emerald'],
      [ 0.132, -0.010, 0.044, 1.56, 'forestDark'],
      // Subtle back-slope autumn & pine foothills tucked cleanly behind the wall crest
      [-0.068, -0.042, 0.046, 0.76, 'cocoaHillLt'],
      [ 0.012, -0.046, 0.050, 0.98, 'forestDark'],
      [ 0.078, -0.044, 0.046, 1.18, 'cocoaHill']
    ];
    for (const [hs, hd, hr, hh, hmat] of ridgeHills) {
      const [hx, hz] = ridgeToModel(hs, hd);
      addDome(ctx, hr, hh, hi ? 12 : 7, 4, hmat, hx, 0.007, hz);
    }
    if (hi) {
      // Gentle lower front-skirt foothill swells below the wall so the rampart crowns a natural ridge
      for (const [fs, fd, fr, fh, fmat] of [
        [-0.052, 0.024, 0.042, 0.40, 'olive'],
        [ 0.016, 0.022, 0.044, 0.48, 'emerald'],
        [ 0.082, 0.022, 0.040, 0.56, 'cocoaHillLt']
      ]) {
        const [fx, fz] = ridgeToModel(fs, fd);
        addDome(ctx, fr, fh, 10, 4, fmat, fx, 0.007, fz);
      }
    }

    // 2. Long Continuous Sweeping 7-Segment Crenellated Ming Masonry Wall!
    //    Spans boldly LEFT-TO-RIGHT (s: -0.174 .. +0.174, span = 0.348) with gentle organic S-curve
    //    whose depth variation perpendicular to the camera right-axis is strictly 0.011 (<= 0.014)!
    const spineSD = [
      [-0.174, 0.020, -0.008], // P0: Far-left mountain ridge entry
      [-0.116, 0.032, -0.004], // P1: Left-shoulder Ming Watchtower 1 (low square beacon tower!)
      [-0.060, 0.042, -0.006], // P2: Sweeping center-left ridge
      [-0.004, 0.052, -0.012], // P3: Wide uninterrupted central saddle (ZERO central tower!)
      [ 0.052, 0.062, -0.015], // P4: Sweeping center-right ridge climb
      [ 0.106, 0.072, -0.010], // P5: Upper-right crest Ming Watchtower 2 (with low Ming hipped roof!)
      [ 0.142, 0.078, -0.007], // P6: High-right ridge span
      [ 0.174, 0.082, -0.005]  // P7: Far-right mountain crest terminus
    ];
    const pts = spineSD.map(([s, y, d]) => {
      const [wx, wz] = ridgeToModel(s, d);
      return [wx, y, wz];
    });

    const stepsPerSeg = hi ? 2 : 1;
    const wallDepth = 0.021;
    const parapetOffset = wallDepth * 0.5 - 0.0022;
    const wallRiseAboveRidge = 0.023;

    for (let s = 0; s < pts.length - 1; s++) {
      const a = pts[s];
      const b = pts[s + 1];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const dz = b[2] - a[2];
      const hLen = Math.hypot(dx, dz);
      const yaw = Math.atan2(-dz, dx);
      const stepW = (hLen / stepsPerSeg) * 1.13;
      const tx = dx / hLen;
      const tz = dz / hLen;
      const nx =  dz / hLen;
      const nz = -dx / hLen;

      for (let k = 0; k < stepsPerSeg; k++) {
        const t = (k + 0.5) / stepsPerSeg;
        const px = a[0] + dx * t;
        const py = a[1] + dy * t;
        const pz = a[2] + dz * t;
        const deckY = py + wallRiseAboveRidge;
        // Anchor cleanly down into the underlying ridge domes so zero gaps appear from any angle
        const skirtBottom = Math.max(0.008, py - 0.032);
        const wallH = deckY - skirtBottom;

        // Crisp flat-sided rectangular Ming stone rampart ribbon crowning the mountain ridge
        addBox(ctx, stepW, wallH, wallDepth, (s + k) % 2 === 0 ? 'limestone' : 'graniteLt', px, skirtBottom, pz, 0, yaw, 0);
        if (hi) {
          addBox(ctx, stepW * 1.02, 0.0032, wallDepth * 1.08, 'travertine', px, deckY - 0.0034, pz, 0, yaw, 0);
        }
        // Stepped stone walkway deck recessed cleanly between the dual crenellated parapets
        addBox(ctx, stepW * 1.02, 0.0028, wallDepth * 0.72, 'travertineLt', px, deckY, pz, 0, yaw, 0);

        // Dual raised crenellated parapet walls + bold repeating square merlon battlements!
        for (const side of [-1, 1]) {
          const bx = px + nx * parapetOffset * side;
          const bz = pz + nz * parapetOffset * side;
          addBox(ctx, stepW * 1.03, 0.0054, 0.0038, 'travertine', bx, deckY + 0.002, bz, 0, yaw, 0);
          if (side === 1 || hi) {
            const toothOff = stepW * 0.25;
            for (const dir of [-1, 1]) {
              const mx = bx + tx * toothOff * dir;
              const mz = bz + tz * toothOff * dir;
              addBox(ctx, stepW * 0.30, 0.0074, 0.0044, 'marbleWarm', mx, deckY + 0.0070, mz, 0, yaw, 0);
            }
          }
        }
      }
    }

    // 3. Helper for Compact, Authentic, LOW Square Ming Watchtowers — strictly flat rectangular addBox masonry!
    const addMingWatchtower = (x, yCrest, z, wBase, hShaft, yaw, opts = {}) => {
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      const localToWorld = (lx, lz) => [x + lx * cos + lz * sin, z - lx * sin + lz * cos];

      const baseBottom = Math.max(0.008, yCrest - 0.032);
      const plinthTop = yCrest + hShaft * 0.36;
      addBox(ctx, wBase * 1.14, plinthTop - baseBottom, wBase * 1.14, 'graniteLt', x, baseBottom, z, 0, yaw, 0);
      const topDeckY = yCrest + hShaft;
      addBox(ctx, wBase, topDeckY - plinthTop + 0.003, wBase, 'limestone', x, plinthTop - 0.003, z, 0, yaw, 0);
      addBox(ctx, wBase * 1.08, 0.0044, wBase * 1.08, 'travertine', x, topDeckY - 0.0024, z, 0, yaw, 0);
      addBox(ctx, wBase * 0.84, 0.0026, wBase * 0.84, 'travertineLt', x, topDeckY + 0.002, z, 0, yaw, 0);

      // Dark arched embrasure arrow-slit windows (with warm amber night glow!)
      const winY = plinthTop + (topDeckY - plinthTop) * 0.34;
      const winH = Math.min(0.012, hShaft * 0.28);
      const slitOff = wBase * 0.23;
      for (const sgn of [-1, 1]) {
        const [wx1, wz1] = localToWorld(sgn * slitOff, 0);
        addBox(ctx, 0.0056, winH, wBase * 1.035, 'archShadow', wx1, winY, wz1, 0, yaw, 0);
        addBox(ctx, 0.0034, winH * 0.76, wBase * 1.05, 'windowAmber', wx1, winY + winH * 0.12, wz1, 0, yaw, 0);
        if (hi) {
          const [wx2, wz2] = localToWorld(0, sgn * slitOff);
          addBox(ctx, wBase * 1.035, winH, 0.0056, 'archShadow', wx2, winY, wz2, 0, yaw, 0);
          addBox(ctx, wBase * 1.05, winH * 0.76, 0.0034, 'windowAmber', wx2, winY + winH * 0.12, wz2, 0, yaw, 0);
        }
      }

      // Square crenellated rooftop parapet + 8 crisp square merlon battlements
      const pEdge = wBase * 0.46;
      const pLen = wBase * 1.02;
      const [fx, fz] = localToWorld(0, pEdge);
      const [bx, bz] = localToWorld(0, -pEdge);
      const [lx, lz] = localToWorld(-pEdge, 0);
      const [rx, rz] = localToWorld(pEdge, 0);
      addBox(ctx, pLen, 0.0052, 0.0038, 'travertine', fx, topDeckY + 0.002, fz, 0, yaw, 0);
      addBox(ctx, pLen, 0.0052, 0.0038, 'travertine', bx, topDeckY + 0.002, bz, 0, yaw, 0);
      addBox(ctx, 0.0038, 0.0052, pLen, 'travertine', lx, topDeckY + 0.002, lz, 0, yaw, 0);
      addBox(ctx, 0.0038, 0.0052, pLen, 'travertine', rx, topDeckY + 0.002, rz, 0, yaw, 0);

      const mCoords = [
        [-pEdge, -pEdge], [0, -pEdge], [pEdge, -pEdge],
        [-pEdge,  pEdge], [0,  pEdge], [pEdge,  pEdge],
        [-pEdge, 0], [pEdge, 0]
      ];
      for (const [lxM, lzM] of mCoords) {
        const [mx, mz] = localToWorld(lxM, lzM);
        addBox(ctx, 0.0064, 0.0070, 0.0064, 'marbleWarm', mx, topDeckY + 0.0068, mz, 0, yaw, 0);
      }

      if (opts.hasMingRoof) {
        // Subtle, LOW, broad Ming grey-slate hipped/gable roof on ONLY the upper-right summit watchtower!
        const pavW = wBase * 0.74;
        const pavD = wBase * 0.58;
        const pavH = 0.014;
        addBox(ctx, pavW, pavH, pavD, 'terracottaDk', x, topDeckY + 0.003, z, 0, yaw, 0);
        addBox(ctx, pavW * 0.72, 0.0080, pavD * 1.04, 'windowAmber', x, topDeckY + 0.006, z, 0, yaw, 0);
        addBox(ctx, pavW * 1.04, 0.0080, pavD * 0.62, 'windowAmber', x, topDeckY + 0.006, z, 0, yaw, 0);
        const roofY = topDeckY + 0.003 + pavH;
        addBox(ctx, wBase * 1.14, 0.0038, wBase * 0.92, 'slateRoof', x, roofY - 0.001, z, 0, yaw, 0);
        addGableRoof(ctx, wBase * 1.08, wBase * 0.84, 0.012, 'slateRoof', x, roofY + 0.0022, z, yaw);
        addBox(ctx, wBase * 1.10, 0.0036, 0.0052, 'terracotta', x, roofY + 0.013, z, 0, yaw, 0);
        for (const endSgn of [-1, 1]) {
          const [ex, ez] = localToWorld(endSgn * wBase * 0.54, 0);
          addBox(ctx, 0.0048, 0.0055, 0.0055, 'terracotta', ex, roofY + 0.0145, ez, 0, yaw, 0);
        }
      } else if (opts.hasBrazier) {
        // Low watchtower stair-head & warm glowing Ming signal-fire beacon brazier
        const [sx, sz] = localToWorld(-wBase * 0.14, -wBase * 0.14);
        addBox(ctx, wBase * 0.30, 0.009, wBase * 0.28, 'graniteLt', sx, topDeckY + 0.003, sz, 0, yaw, 0);
        const [fxB, fzB] = localToWorld(wBase * 0.16, wBase * 0.12);
        addBox(ctx, 0.0075, 0.0048, 0.0075, 'ironDark', fxB, topDeckY + 0.003, fzB, 0, yaw, 0);
        addSphere(ctx, 0.0056, 6, 4, 'lanternWarm', fxB, topDeckY + 0.0095, fzB);
      }
    };

    // JUST 2 compact, low, widely separated square Ming watchtowers (left shoulder + upper-right crest)!
    // ZERO central giant stacked tower — the sweeping crenellated wall dominates 100% of the center!
    const t1 = pts[1];
    const t2 = pts[5];
    addMingWatchtower(t1[0], t1[1], t1[2], 0.031, 0.040, -VIEW_YAW + 0.06, { hasBrazier: true });
    addMingWatchtower(t2[0], t2[1], t2[2], 0.035, 0.044, -VIEW_YAW - 0.08, { hasMingRoof: true });

    // 4. Delicate dark-green & autumn mountain pines tucked cleanly on the back slopes
    //    so nothing ever blocks the wide horizontal sweeping Great Wall!
    const pineSpecs = [
      [-0.104, -0.052, 0.012, 0.60],
      [-0.036, -0.056, 0.020, 0.64],
      [ 0.030, -0.058, 0.022, 0.62],
      [ 0.096, -0.054, 0.024, 0.58],
      [ 0.052,  0.040, 0.010, 0.48]
    ];
    for (const [ps, pd, py, sc] of pineSpecs) {
      const [px, pz] = ridgeToModel(ps, pd);
      addTree(ctx, 'pine', px, py, pz, sc);
    }
    if (hi) {
      for (const [ps, pd, py, sc] of [[-0.062, 0.042, 0.010, 0.46], [0.138, 0.034, 0.012, 0.46]]) {
        const [px, pz] = ridgeToModel(ps, pd);
        addTree(ctx, 'pine', px, py, pz, sc);
      }
    }
  },

  // 41. PETRONAS TWIN TOWERS (MY)
  petronas_towers(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.132, 0.138, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.197, 0.019, 0.098, 'steel', 0, 0.014);
    addBox(ctx, 0.168, 0.013, 0.111, 'glassSky', 0, 0.014);
    // Eight-point plans, recessed glazing and projecting stainless sun shades.
    const star = (r, y) => Array.from({ length: 16 }, (_, i) => {
      const a = i * Math.PI / 8, d = i % 2 ? r * 0.79 : r;
      return [d * Math.sin(a), y, d * Math.cos(a)];
    });
    for (const x of [-0.055, 0.055]) {
      for (const [y, r, h, floors] of [[0.033, 0.036, 0.140, 10], [0.173, 0.031, 0.069, 5],
        [0.242, 0.025, 0.042, 3], [0.284, 0.018, 0.024, 2]]) {
        attachMesh(ctx, 'petronas_' + y, () => loft([star(r, 0), star(r, h)]), 'slateBlue', x, y);
        const n = hi ? floors : Math.ceil(floors / 2);
        for (let k = 1; k <= n; k++) {
          attachMesh(ctx, 'petronasRim_' + r, () => loft([star(r, 0), star(r + 0.003, 0.004)]),
            k === n && floors === 5 ? 'beaconCyan' : 'titanium', x, y + k * h / n - 0.004);
        }
        if (hi) for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          addCyl(ctx, 0.003, 0.003, h, 5, 'steel', x + r * Math.sin(a), y, r * Math.cos(a));
        }
      }
      addCyl(ctx, 0.007, 0.016, 0.022, 8, 'titanium', x, 0.308);
      addCone(ctx, 0.005, 0.039, 6, 'steel', x, 0.330);
      addSphere(ctx, 0.004, 6, 4, 'beaconCyan', x, 0.368);
      for (const z of [-0.008, 0.008]) {
        addStrut(ctx, [x * 0.56, 0.112, z], [0, 0.165, z], 0.004, 0.004, 'titanium');
      }
    }
    addBox(ctx, 0.066, 0.017, 0.020, 'titanium', 0, 0.164);
    addBox(ctx, 0.064, 0.008, 0.022, 'windowAmber', 0, 0.169);
  },

  // Gyeongbokgung throne hall
  korean_palace(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.222, 0.018, 0.166, 'graniteLt');
    addBox(ctx, 0.202, 0.019, 0.138, 'limestone', 0, 0.018);
    stairway(ctx, 0, 0, 0.123, 0.066, 0.037, 0.054, hi ? 7 : 4, 'marbleWarm');
    for (const side of [-1, 1]) {
      addStrut(ctx, [side * 0.035, 0.009, 0.123], [side * 0.035, 0.045, 0.068],
        0.008, 0.012, 'limestone');
      if (hi) for (let i = 0; i < 5; i++) {
        addBox(ctx, 0.006, 0.018, 0.006, 'marble', side * (0.042 + i * 0.015), 0.018, 0.075);
      }
    }
    for (const [y, w, d, h] of [[0.037, 0.157, 0.100, 0.066], [0.132, 0.118, 0.071, 0.048]]) {
      addBox(ctx, w, h, d, 'crimson', 0, y);
      addBox(ctx, w - 0.006, h * 0.63, d + 0.002, 'windowAmber', 0, y + 0.006);
      for (let i = -3; i <= 3; i++) {
        addBox(ctx, 0.008, h, d + 0.010, 'vermilion', i * w / 6, y);
        if (hi) addBox(ctx, 0.014, 0.008, d + 0.018, 'gold', i * w / 6, y + h - 0.019);
      }
      addBox(ctx, w, 0.004, d + 0.006, 'woodDark', 0, y + h * 0.41);
      addBox(ctx, w + 0.019, 0.013, d + 0.024, 'verdigris', 0, y + h - 0.013);
      // Broad tiled hips sweep up at the four corners and meet a long ridge.
      attachMesh(ctx, 'joseonRoof_' + w, () => {
        const ring = (a, b, rise, lift) => {
          const pts = [];
          for (const side of [1, -1]) {
            for (const u of [-1, -0.5, 0, 0.5]) pts.push([side * a * u, rise + lift * u ** 2, side * b]);
            for (const v of [1, 0.5, 0, -0.5]) pts.push([side * a, rise + lift * v ** 2, side * b * v]);
          }
          return pts;
        };
        const a = w / 2 + 0.031, b = d / 2 + 0.024;
        return loft([ring(a, b, -0.006, 0.015), ring(a, b, 0, 0.015),
          ring(a - 0.024, b * 0.57, 0.011, 0.008), ring(w * 0.34, 0.004, 0.047, 0.002)], true, true);
      }, 'slateRoof', 0, y + h);
      if (y > 0.1) addBox(ctx, 0.096, 0.008, 0.010, 'graniteLt', 0, y + h + 0.046);
    }
    addTree(ctx, 'pine', -0.088, 0.022, -0.054, 0.85);
    if (hi) addTree(ctx, 'pine', 0.088, 0.022, -0.054, 0.80);
  },

  // 44. MARINA BAY SANDS & GARDENS WATERFRONT (SG)
  marina_bay_sands(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.214, 0.018, 0.122, 'graniteLt', 0, 0.010, 0);
    // The two legs of each hotel tower splay around a glazed atrium.
    for (const x of [-0.071, -0.006, 0.059]) {
      addBox(ctx, 0.046, 0.199, 0.024, 'slateBlue', x, 0.028, -0.033);
      const curve = [[0.028, 0.032], [0.085, 0.009], [0.152, -0.004], [0.227, -0.006]];
      for (let i = 1; i < curve.length; i++) {
        const [y, z] = curve[i - 1], [top, end] = curve[i];
        addStrut(ctx, [x, y, z], [x, top, end], 0.046, 0.024, 'glassSky');
        for (const side of [-1, 1]) {
          const edge = x + side * 0.022;
          addStrut(ctx, [edge, y, z], [edge, top, end], 0.005, 0.029, 'titanium');
        }
        const n = hi ? 5 : 2;
        for (let k = 0; k < n; k++) {
          const t = (k + 0.5) / n;
          addBox(ctx, 0.041, 0.004, 0.005, k ? 'slateBlue' : 'beaconCyan',
            x, y + (top - y) * t, z + (end - z) * t + 0.012);
        }
      }
    }
    // Continuous cantilever with a rounded prow and a tapered underside.
    attachMesh(ctx, 'skyPark_' + hi, () => {
      const rim = (w, d, y, offset) => Array.from({ length: hi ? 40 : 20 }, (_, i) => {
        const a = TWO_PI * i / (hi ? 40 : 20);
        const u = Math.sin(a);
        return [offset + w * u, y, d * Math.sign(Math.cos(a)) * Math.sqrt(1 - u ** 6)];
      });
      return loft([rim(0.104, 0.026, 0, -0.006), rim(0.132, 0.035, 0.012, 0.007),
        rim(0.137, 0.036, 0.023, 0.008)], true, true);
    }, 'titanium', 0, 0.224, -0.016);
    addBox(ctx, 0.176, 0.004, 0.023, 'turquoise', -0.010, 0.247, -0.002);
    addBox(ctx, 0.185, 0.004, 0.015, 'emerald', -0.006, 0.247, -0.031);
    if (hi) for (let i = -4; i <= 4; i++) {
      addPoly(ctx, 'icosa', 0.007, i % 2 ? 'emeraldLt' : 'forestDark', i * 0.020, 0.254, -0.031);
    }
    // Glowing Gardens by the Bay Supertrees!
    for (const [sx, sz, sh] of [[-0.072, 0.054, 0.102], [0.068, 0.058, 0.088]]) {
      addCyl(ctx, 0.007, 0.011, sh, 7, 'emerald', sx, 0.026, sz);
      addCyl(ctx, 0.025, 0.009, 0.020, 8, 'violetBloom', sx, 0.026 + sh - 0.004, sz);
      addCyl(ctx, 0.028, 0.028, 0.006, 8, 'beaconCyan', sx, 0.026 + sh + 0.014, sz);
    }
  },

  // 53. BOROBUDUR TEMPLE (ID)
  borobudur(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.146, 0.152, 0.012, hi ? 24 : 12, 'emerald');
    for (let i = 0; i < 5; i++) {
      const width = 0.204 - i * 0.015;
      const y = 0.012 + i * 0.017;
      addBox(ctx, width, 0.017, width, 'basalt', 0, y, 0);
      addBox(ctx, width + 0.004, 0.005, width + 0.004, 'granite', 0, y + 0.012, 0);
      if (hi) windowRow(ctx, 0, y + 0.002, width / 2, 11 - i, 0.017, 0.009);
    }
    stairway(ctx, 0, 0.012, 0.132, 0.032, 0.085, 0.062, hi ? 12 : 6, 'graniteLt');
    // Circular terraces with staggered ranks of satellite stupas.
    for (let tier = 0; tier < 3; tier++) {
      const radius = 0.081 - tier * 0.018;
      const y = 0.097 + tier * 0.018;
      addCyl(ctx, radius, radius + 0.002, 0.018, hi ? 24 : 12, tier === 1 ? 'granite' : 'basalt', 0, y, 0);
      const count = (hi ? 16 : 10) - tier * 3;
      for (let i = 0; i < count; i++) {
        const a = (i + tier * 0.5) * TWO_PI / count;
        const x = Math.cos(a) * (radius - 0.009);
        const z = Math.sin(a) * (radius - 0.009);
        addStupaBell(ctx, 0.011, 0.031, hi ? 8 : 5, 'graniteLt', x, y + 0.017, z);
        if (hi) addCyl(ctx, 0.002, 0.003, 0.013, 5, 'basalt', x, y + 0.039, z);
      }
    }
    addStupaBell(ctx, 0.034, 0.084, hi ? 16 : 8, 'granite', 0, 0.150, 0);
    addCyl(ctx, 0.005, 0.009, 0.045, 8, 'basalt', 0, 0.205, 0);
  },

  // 54. SHWEDAGON PAGODA (MM)
  shwedagon_pagoda(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.137, 0.144, 0.015, hi ? 24 : 12, 'marbleWarm');
    for (let i = 0; i < 4; i++) {
      const r = 0.109 - i * 0.009;
      addCyl(ctx, r - 0.005, r, 0.015, 8, 'gold', 0, 0.015 + i * 0.014, 0, 0, Math.PI / 8);
    }
    // Flared bell lip, convex shoulder, lotus collar and tapering banana bud.
    const segs = hi ? 28 : 12;
    attachMesh(ctx, 'shwedagon_' + segs, () => new THREE.LatheGeometry([
      [0.076, 0.069], [0.079, 0.079], [0.064, 0.088], [0.057, 0.109],
      [0.054, 0.134], [0.048, 0.153], [0.036, 0.168], [0.028, 0.172],
      [0.028, 0.185], [0.035, 0.199], [0.023, 0.208], [0.021, 0.234],
      [0.011, 0.271], [0.005, 0.292]
    ].map(([r, y]) => new THREE.Vector2(r, y)), segs), 'gold');
    for (const [r, y] of [[0.076, 0.079], [0.033, 0.175], [0.031, 0.185], [0.034, 0.199]]) {
      addTorus(ctx, r, 0.003, 4, segs, 'museumBrass', 0, y, 0, HALF_PI);
    }
    for (let i = 0; i < 4; i++) {
      const r = 0.016 - i * 0.003;
      addCone(ctx, r, 0.016, 8, 'gold', 0, 0.287 + i * 0.009);
    }
    addSphere(ctx, 0.006, 6, 5, 'torchGold', 0, 0.332);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, x = Math.sin(a) * 0.105, z = Math.cos(a) * 0.105;
      addCyl(ctx, 0.016, 0.020, 0.031, 8, 'museumBrass', x, 0.015, z);
      addStupaBell(ctx, 0.018, i % 2 ? 0.084 : 0.059, hi ? 10 : 6, 'gold', x, 0.046, z);
      if (hi) addSphere(ctx, 0.004, 5, 4, 'torchGold', x, i % 2 ? 0.130 : 0.105, z);
    }
    stairway(ctx, 0, 0.004, 0.140, 0.038, 0.025, 0.029, 4, 'marbleWarm');
    addBox(ctx, 0.015, 0.018, 0.006, 'lanternWarm', 0, 0.028, 0.121);
  },

  // 55. MOUNT EVEREST / SAGARMATHA (NP)
  mount_everest(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.143, 0.150, 0.014, hi ? 20 : 12, 'granite');
    addAlpineMassifPeak(ctx, 0.105, 0.300, 7, 0.22, 'slateRoof', 0.46, 0, 0.012, -0.016);
    addAlpineMassifPeak(ctx, 0.063, 0.189, 5, -0.28, 'granite', 0.40, -0.063, 0.012, 0.018, 0.5);
    addAlpineMassifPeak(ctx, 0.056, 0.210, 5, 0.32, 'basalt', 0.45, 0.071, 0.012, -0.008);
    // Icefall descending between the ridges toward the tents at base camp.
    for (let i = 0; i < 5; i++) {
      addPoly(ctx, 'icosa', 0.029, i % 2 ? 'snow' : 'iceBlue', 0.017 * Math.sin(i),
        0.102 - i * 0.019, 0.020 + i * 0.016, 1.45, 0.68, 1.1, i);
    }
    for (const x of [-0.054, -0.019, 0.016]) {
      addGableRoof(ctx, 0.029, 0.029, 0.024, x < -0.03 ? 'vermilion' : 'gold', x, 0.014, 0.105, HALF_PI);
      if (hi) addBox(ctx, 0.009, 0.012, 0.003, 'archShadow', x, 0.014, 0.120);
    }
    addCyl(ctx, 0.0015, 0.002, 0.056, 5, 'ironDark', 0.046, 0.014, 0.100);
    addBox(ctx, 0.019, 0.013, 0.002, 'vermilion', 0.055, 0.056, 0.100);
  },

  // 56. FLOATING TORII — ITSUKUSHIMA SHRINE (JP)
  floating_torii(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.104, 0.0035, 4, hi ? 20 : 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    for (const px of [-0.060, 0.060]) {
      addCyl(ctx, 0.013, 0.016, 0.228, hi ? 10 : 6, 'vermilion', px, 0.012, 0);
      addCyl(ctx, 0.007, 0.008, 0.128, 6, 'vermilion', px, 0.012,  0.028);
      addCyl(ctx, 0.007, 0.008, 0.128, 6, 'vermilion', px, 0.012, -0.028);
      addBox(ctx, 0.014, 0.011, 0.068, 'vermilion', px, 0.130, 0);
    }
    addBox(ctx, 0.192, 0.015, 0.018, 'vermilion', 0, 0.184, 0);
    addBox(ctx, 0.026, 0.036, 0.014, 'gold',      0, 0.196, 0);
    addBox(ctx, 0.218, 0.020, 0.024, 'vermilion', 0, 0.232, 0);
    addBox(ctx, 0.232, 0.013, 0.028, 'ironDark',  0, 0.250, 0);
    addCyl(ctx, 0.010, 0.014, 0.048, 6, 'graniteLt', 0.088, 0.012, 0.060);
    addSphere(ctx, 0.011, 6, 4, 'lanternWarm', 0.088, 0.068, 0.060);
  },

  // 57. POTALA PALACE, LHASA (CN)
  potala_palace(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.147, 0.107, 0.075, hi ? 16 : 10, 'granite', 0, 0, 0);
    // White Palace wings step down from the central Red Palace.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const x = side * (0.052 + i * 0.029);
        const top = 0.187 - i * 0.030 + side * 0.006;
        const z = i * 0.009;
        addBox(ctx, 0.036, top - 0.050, 0.082, 'whitewash', x, 0.050, z);
        addBox(ctx, 0.038, 0.008, 0.085, 'woodDark', x, top, z);
        windowRow(ctx, x, top - 0.020, z + 0.041, 3, 0.010, 0.012);
        if (hi) windowRow(ctx, x, top - 0.045, z + 0.041, 3, 0.010, 0.012);
      }
    }
    addBox(ctx, 0.100, 0.076, 0.105, 'marble', 0, 0.070, 0);
    addBox(ctx, 0.094, 0.094, 0.094, 'crimson', 0, 0.146, -0.006);
    for (const y of [0.155, 0.190, 0.232]) {
      addBox(ctx, 0.098, 0.006, 0.098, 'woodDark', 0, y, -0.006);
      windowRow(ctx, 0, y - 0.015, 0.042, 7, 0.012, 0.013, 'windowAmber');
    }
    for (const x of [-0.033, 0, 0.033]) {
      const h = x ? 0.012 : 0.023;
      addBox(ctx, 0.026, h, 0.026, 'marbleWarm', x, 0.240, 0);
      addPyramid(ctx, 0.018, 0.017, 'gold', x, 0.240 + h, 0);
    }
    stairway(ctx, 0, 0.014, 0.136, 0.034, 0.123, 0.086, hi ? 13 : 7, 'travertineLt');
    for (const side of [-1, 1]) {
      addStrut(ctx, [side * 0.020, 0.030, 0.136], [side * 0.020, 0.149, 0.050], 0.007, 0.010, 'whitewash');
    }
  },

  // 59. DARVAZA GAS CRATER — "DOOR TO HELL" (TM) — Low-Rim Wide Glowing Fiery Karakum Desert Pit!
  darvaza_crater(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 26 : 14;
    // 1. Very low, broad sun-baked Karakum Desert plateau (h=0.018–0.024, rOuter=0.145)
    //    so from EVERY 3/4 camera angle the viewer looks straight DOWN into the blazing pit!
    addCyl(ctx, 0.144, 0.148, 0.008, segs, 'sandLight', 0, 0, 0);

    const rimKey = `darvaza_v17_rim_${segs}`;
    attachMesh(
      ctx,
      rimKey,
      () => {
        const pts = [
          new THREE.Vector2(0.145, 0.006), // broad flat outer Karakum desert floor
          new THREE.Vector2(0.126, 0.016), // very gentle low sand apron
          new THREE.Vector2(0.108, 0.024), // low jagged sandstone crater lip (ONLY y = 0.024!)
          new THREE.Vector2(0.100, 0.022), // crumbling scorched inner lip
          new THREE.Vector2(0.096, 0.008), // sheer collapsing inner crater cliff
          new THREE.Vector2(0.002, 0.004)  // wide deeply recessed pit floor (rInner = 0.098!)
        ];
        const g = new THREE.LatheGeometry(pts, segs);
        g.computeVertexNormals();
        return g;
      },
      'sandstone',
      0, 0, 0
    );

    // Subtle low rugged sandstone boulders along the outer perimeter (never blocking the glowing bowl!)
    const rimRocks = [
      [-0.116, 0.018,  0.032, 'adobe',        1.35, 0.45, 1.10],
      [ 0.114, 0.018, -0.038, 'terracottaDk', 1.25, 0.48, 1.15],
      [ 0.036, 0.019, -0.114, 'basalt',       1.40, 0.50, 1.05],
      [-0.044, 0.017,  0.112, 'sandstone',    1.25, 0.40, 1.00],
      [ 0.096, 0.017,  0.074, 'adobe',        1.20, 0.42, 1.10]
    ];
    for (const [rx, ry, rz, rm, sx, sy, sz] of rimRocks) {
      addPoly(ctx, 'icosa', 0.014, rm, rx, ry, rz, sx, sy, sz);
    }

    // Small nomadic desert yurt tucked cleanly at the back-left edge for dramatic scale
    addCyl(ctx, 0.012, 0.013, 0.010, 8, 'whitewash', -0.114, 0.009, -0.062);
    addCone(ctx, 0.014, 0.008, 8, 'travertineLt', -0.114, 0.019, -0.062);

    // 2. Charred dark basalt pit floor (y=0.004) + glowing concentric lava-crust fissure rings!
    addCyl(ctx, 0.097, 0.097, 0.005, segs, 'craterScorch', 0, 0.004, 0);
    // Glowing heat-cracked inner caldera crust & blazing golden hearth
    addCyl(ctx, 0.088, 0.092, 0.005, hi ? 22 : 12, 'lavaEmber', 0, 0.007, 0);
    addCyl(ctx, 0.056, 0.062, 0.006, hi ? 18 : 10, 'torchGold', 0, 0.010, 0);
    // Concentric incandescent lava-fissure rings & glowing inner wall collar
    addTorus(ctx, 0.092, 0.0048, 5, hi ? 22 : 12, 'lavaEmber', 0, 0.015, 0, HALF_PI, 0, 0);
    addTorus(ctx, 0.072, 0.0052, 5, hi ? 20 : 12, 'lavaEmber', 0, 0.013, 0, HALF_PI, 0, 0);
    addTorus(ctx, 0.044, 0.0058, 5, hi ? 18 : 10, 'torchGold', 0, 0.015, 0, HALF_PI, 0, 0);
    // Dark charred crust boulders scattered inside the pit for stark fiery contrast
    for (const [cx, cz, cs] of [[-0.056, 0.036, 0.013], [0.058, 0.028, 0.012], [-0.028, -0.060, 0.014], [0.044, -0.052, 0.012]]) {
      addPoly(ctx, 'dodeca', cs, 'craterScorch', cx, 0.013, cz, 1.35, 0.42, 1.15);
    }

    // 3. Vivid multi-layered rising flames (16 faceted fire tongues rising from y=0.008 up to y=0.092+,
    //    towering dramatically ABOVE the low 0.024 rim so EVERY angle screams fiery gas crater!)
    const flames = [
      // Central roaring golden-white & orange-red fire core
      [ 0.000,  0.000, 0.021, 0.084, 'torchGold',  0.05, -0.04],
      [-0.016,  0.014, 0.018, 0.072, 'lavaEmber',  0.10,  0.08],
      [ 0.018, -0.012, 0.017, 0.074, 'lavaEmber', -0.08, -0.09],
      [-0.012, -0.020, 0.015, 0.066, 'torchGold', -0.10,  0.06],
      [ 0.020,  0.018, 0.015, 0.062, 'torchGold',  0.09, -0.10],
      // Mid-ring swirling wall-of-fire tongues
      [-0.044,  0.018, 0.016, 0.058, 'lavaEmber',  0.12,  0.12],
      [ 0.046,  0.014, 0.016, 0.056, 'lavaEmber',  0.10, -0.14],
      [ 0.008,  0.048, 0.015, 0.054, 'torchGold',  0.14,  0.04],
      [-0.010, -0.048, 0.016, 0.056, 'lavaEmber', -0.14, -0.05],
      [-0.040, -0.036, 0.014, 0.050, 'torchGold', -0.12,  0.10],
      [ 0.042, -0.036, 0.014, 0.052, 'lavaEmber', -0.10, -0.12],
      // Outer rim-licking flames cresting clearly above the low crater edge
      [-0.070, -0.006, 0.012, 0.040, 'lavaEmber',  0.06,  0.16],
      [ 0.072, -0.008, 0.012, 0.042, 'torchGold', -0.06, -0.15],
      [-0.036,  0.064, 0.012, 0.038, 'lavaEmber',  0.15,  0.08],
      [ 0.038,  0.062, 0.012, 0.038, 'lavaEmber',  0.14, -0.10],
      [ 0.004, -0.072, 0.013, 0.042, 'lavaEmber', -0.16,  0.03]
    ];
    const flameCount = hi ? flames.length : 12;
    for (let i = 0; i < flameCount; i++) {
      const [fx, fz, fr, fh, fm, rx, rz] = flames[i];
      addCone(ctx, fr, fh, 5, fm, fx, 0.008, fz, rx, i * 0.7, rz);
    }

    // 4. Subtle billowing warm heat-smoke puffs drifting gracefully above the inferno
    addPoly(ctx, 'dodeca', 0.015, 'graniteLt',  -0.010, 0.112,  0.006, 1.35, 0.62, 1.20);
    addPoly(ctx, 'icosa',  0.019, 'marbleWarm',  0.012, 0.128, -0.010, 1.48, 0.58, 1.25);
    if (hi) {
      addPoly(ctx, 'icosa', 0.022, 'graniteLt',  0.030, 0.144, -0.022, 1.55, 0.54, 1.22);
    }
    // Emit a final lavaEmber glowing flare so globe night-glow inherits vibrant fiery orange-red
    addCone(ctx, 0.013, 0.052, 5, 'lavaEmber', -0.004, 0.012, 0.030, 0.08, 0.4, 0.04);
  },

  // 61. CHOCOLATE HILLS OF BOHOL (PH) — Cluster of 9 Smooth Symmetrical Cocoa-Ochre Karst Domes!
  chocolate_hills(ctx) {
    const hi = ctx.hi;
    const dSegs = hi ? 14 : 9;
    const dRows = hi ? 7 : 5;
    // Emerald Bohol valley base disc
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 22 : 12, 'emerald', 0, 0, 0);

    // 9 iconic smooth symmetrical haycock limestone karst mounds (warm dry-season cocoa & emerald!)
    const hills = [
      // [x, z, r, hScale, matKey]
      [-0.006, -0.024, 0.052, 2.25, 'cocoaHill'],   // Hero central Carmen hill
      [-0.070, -0.018, 0.046, 1.98, 'cocoaHillLt'], // West-back mound
      [ 0.064, -0.026, 0.048, 2.04, 'cocoaHill'],   // East-back mound
      [-0.048,  0.046, 0.042, 1.76, 'cocoaHill'],   // Front-west mound
      [ 0.020,  0.050, 0.044, 1.84, 'cocoaHillLt'], // Front-center mound
      [ 0.078,  0.034, 0.038, 1.66, 'woodWarm'],    // Front-east mound
      [ 0.032, -0.076, 0.040, 1.86, 'olive'],       // Far-NE emerald-tinged mound
      [-0.036, -0.078, 0.038, 1.74, 'cocoaHillLt'], // Far-NW mound
      [-0.088,  0.030, 0.032, 1.54, 'olive']        // Outer-west emerald foothill
    ];
    for (const [hx, hz, hr, hScale, mat] of hills) {
      addDome(ctx, hr, hScale, dSegs, dRows, mat, hx, 0.012, hz);
    }

    // Iconic Carmen Complex viewing deck pavilion perched atop the hero central Chocolate Hill!
    const deckY = 0.012 + 0.052 * 2.25 - 0.004;
    addCyl(ctx, 0.020, 0.022, 0.007, 10, 'travertine', -0.006, deckY, -0.024);
    addBox(ctx, 0.016, 0.014, 0.016, 'woodWarm', -0.006, deckY + 0.007, -0.024);
    addPyramid(ctx, 0.014, 0.014, 'terracotta', -0.006, deckY + 0.021, -0.024);
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', -0.006, deckY + 0.014, -0.014);

    // Bohol tarsier rainforest trees tucked into the lush emerald hollows between mounds
    addTree(ctx, 'tropical', -0.018, 0.014,  0.094, 1.15);
    addTree(ctx, 'palm',      0.060, 0.014,  0.086, 1.35);
    addTree(ctx, 'tropical', -0.084, 0.014, -0.068, 1.10);
    addTree(ctx, 'palm',      0.088, 0.014, -0.064, 1.25);
    if (hi) {
      addTree(ctx, 'tropical', -0.044, 0.014,  0.008, 0.90);
      addTree(ctx, 'tropical',  0.036, 0.014,  0.014, 0.90);
    }
  },

  taipei_101(ctx) {
    addBox(ctx, 0.184, 0.014, 0.164, 'graniteLt');
    addBox(ctx, 0.138, 0.036, 0.112, 'slateBlue', 0, 0.014, 0);
    addCyl(ctx, 0.044, 0.065, 0.051, 4, 'verdigris', 0, 0.050, 0, 0, Math.PI / 4);
    // Eight flared bamboo sections with projecting dark cornices.
    for (let i = 0; i < 8; i++) {
      const y = 0.101 + i * 0.025;
      addCyl(ctx, 0.052, 0.041, 0.022, 4, 'verdigris', 0, y, 0, 0, Math.PI / 4);
      addBox(ctx, 0.076, 0.003, 0.076, 'slateRoof', 0, y + 0.022, 0);
      if (ctx.hi) addBox(ctx, 0.068, 0.003, 0.068, 'glassSky', 0, y + 0.010, 0);
    }
    for (const side of [-1, 1]) {
      addTorus(ctx, 0.010, 0.003, 4, 10, 'gold', 0, 0.085, side * 0.038);
      if (ctx.hi) windowRow(ctx, 0, 0.023, side * 0.056, 9, 0.014, 0.019, 'windowAmber');
    }
    addBox(ctx, 0.040, 0.023, 0.040, 'oceanDeep', 0, 0.301, 0);
    addCyl(ctx, 0.002, 0.008, 0.042, 6, 'steel', 0, 0.324, 0);
    addSphere(ctx, 0.004, 6, 4, 'beaconCyan', 0, 0.366, 0);
  },

  hawa_mahal(ctx) {
    addBox(ctx, 0.248, 0.014, 0.138, 'travertine');
    // Five narrowing storeys of projecting pink sandstone window bays.
    for (let level = 0; level < 5; level++) {
      const bays = [9, 9, 7, 5, 3][level];
      const y = 0.014 + level * 0.038;
      const depth = 0.092 - level * 0.010;
      addBox(ctx, bays * 0.025, 0.038, depth, 'roseStone', 0, y, 0);
      addBox(ctx, bays * 0.025 + 0.008, 0.004, depth + 0.019, 'dolomitePink', 0, y, 0);
      for (let i = 0; i < bays; i++) {
        const x = (i - (bays - 1) / 2) * 0.025;
        const z = depth / 2;
        addBox(ctx, 0.018, 0.025, 0.016, 'pastelCoral', x, y + 0.004, z);
        addBox(ctx, 0.009, 0.015, 0.004, 'woodDark', x, y + 0.009, z + 0.008);
        if (ctx.hi || level === 4 || (level && (i === 0 || i === bays - 1))) {
          addDome(ctx, 0.011, 0.95, 6, 3, 'travertineLt', x, y + 0.029, z);
        }
        if (ctx.hi) addBox(ctx, 0.002, 0.015, 0.002, 'sandstone', x, y + 0.009, z + 0.011);
      }
    }
    for (const x of [-0.025, 0, 0.025]) {
      addOnionDome(ctx, 0.013, x ? 0.022 : 0.034, 8, 'roseStone', x, 0.204, 0);
    }
  },

  varanasi_ghats(ctx) {
    addBox(ctx, 0.232, 0.012, 0.196, 'oceanDeep');
    addBox(ctx, 0.226, 0.048, 0.112, 'adobe', 0, 0.012, -0.040);
    stairway(ctx, 0, 0.012, 0.076, 0.226, 0.048, 0.060, ctx.hi ? 10 : 5, 'sandstone');
    for (const [x, h, mat] of [[-0.088, 0.074, 'roseStone'], [-0.044, 0.104, 'ochrePlaza'],
      [0, 0.052, 'marbleWarm'], [0.044, 0.080, 'brick'], [0.088, 0.045, 'sandstone']]) {
      addBox(ctx, 0.044, h, 0.070, mat, x, 0.060, -0.027);
      addBox(ctx, 0.046, 0.006, 0.076, 'travertineLt', x, 0.060 + h, -0.027);
      windowRow(ctx, x, 0.040 + h, 0.009, 3, 0.012, 0.014);
      if (ctx.hi) windowRow(ctx, x, 0.064, 0.009, 3, 0.012, 0.017, 'windowAmber');
    }
    for (const [x, y, h] of [[0, 0.118, 0.122], [0.088, 0.111, 0.083]]) {
      addLotusTower(ctx, 0.024, h, 8, 'vermilion', x, y, -0.020);
      addSphere(ctx, 0.005, 6, 4, 'gold', x, y + h, -0.020);
    }
    for (const x of [-0.050, 0.038]) {
      addCyl(ctx, 0.014, 0.010, 0.010, 8, 'woodDark', x, 0.012, 0.087).scale.x = 2.2;
      addBox(ctx, 0.035, 0.004, 0.014, 'gold', x, 0.022, 0.087);
    }
  },

  wat_arun(ctx) {
    addCyl(ctx, 0.146, 0.151, 0.012, 16, 'turquoise');
    addBox(ctx, 0.207, 0.023, 0.188, 'marbleWarm', 0, 0.012, -0.005);
    for (let i = 0; i < 3; i++) {
      const w = 0.135 - i * 0.022;
      addBox(ctx, w, 0.021, w, i === 1 ? 'verdigris' : 'whitewash', 0, 0.035 + i * 0.021, 0);
    }
    stairway(ctx, 0, 0.035, 0.087, 0.029, 0.063, 0.046, ctx.hi ? 9 : 5, 'limestone');
    for (const [x, z] of [[0, 0], [-0.074, -0.069], [0.074, -0.069], [-0.074, 0.062], [0.074, 0.062]]) {
      const y = x ? 0.035 : 0.098;
      const h = x ? 0.116 : 0.201;
      const r = x ? 0.021 : 0.043;
      addLotusTower(ctx, r, h, ctx.hi ? 12 : 8, 'marble', x, y, z);
      for (const t of ctx.hi ? [0.15, 0.30, 0.48, 0.64, 0.80] : [0.30, 0.64]) {
        const band = r * (1.20 - t);
        addCyl(ctx, band, band + 0.003, 0.006, 8, t < 0.4 ? 'verdigris' : 'gold', x, y + t * h, z);
      }
      addCone(ctx, 0.005, 0.031, 6, 'gold', x, y + h - 0.009, z);
    }
  },

  ha_long_bay(ctx) {
    addCyl(ctx, 0.147, 0.152, 0.012, ctx.hi ? 28 : 14, 'turquoise');
    const islands = [[-0.084, -0.026, 0.046, 0.154], [-0.032, -0.071, 0.048, 0.246],
      [0.040, -0.059, 0.035, 0.137], [0.090, -0.008, 0.041, 0.194], [-0.105, 0.052, 0.024, 0.079]];
    islands.forEach(([x, z, r, h], i) =>
      crag(ctx, x, z, r, h, i * 2.6 + 1, 'bay', i % 2 ? 'forestDark' : 'emerald'));
    // A two-masted junk with ribbed red sails in the foreground channel.
    addCyl(ctx, 0.027, 0.018, 0.022, 8, 'woodDark', 0, 0.012, 0.066).scale.x = 2.5;
    addBox(ctx, 0.092, 0.014, 0.034, 'travertine', 0, 0.034, 0.066);
    for (const [x, h] of [[-0.023, 0.086], [0.025, 0.062]]) {
      addCyl(ctx, 0.002, 0.003, h + 0.010, 5, 'woodDark', x, 0.048, 0.066);
      addCyl(ctx, 0.014, 0.023, h, 6, 'vermilion', x, 0.052, 0.070).scale.z = 0.28;
      if (ctx.hi) for (let i = 1; i < 5; i++) {
        addBox(ctx, 0.042 - i * 0.003, 0.002, 0.003, 'woodDark', x, 0.052 + h * i / 5, 0.075);
      }
    }
  },

  registan(ctx) {
    addBox(ctx, 0.228, 0.014, 0.206, 'travertineLt');
    // Three tiled madrasa portals face into the square.
    for (const side of [-1, 0, 1]) {
      const x = side * 0.088;
      const z = side ? 0.026 : -0.073;
      const yaw = -side * HALF_PI;
      const h = side ? 0.107 : 0.136;
      addBox(ctx, 0.144, 0.076, 0.034, 'sandstone', x, 0.014, z, 0, yaw);
      addBox(ctx, 0.073, h, 0.039, 'cobalt', x, 0.014, z, 0, yaw);
      addBox(ctx, 0.046, h * 0.77, 0.041, 'archShadow', x, 0.014, z, 0, yaw);
      addArchedWall(ctx, 0.064, h - 0.005, 0.012, 0.041, h * 0.75, 'turquoise',
        x - side * 0.022, 0.014, z + (side ? 0 : 0.022), yaw, 1, 1, 1, { pointed: true, segs: ctx.hi ? 7 : 4 });
      for (const end of [-1, 1]) {
        const tx = x + (side ? 0 : end * 0.069);
        const tz = z + (side ? end * 0.067 : 0);
        addCyl(ctx, 0.008, 0.013, h + 0.025, 8, 'adobe', tx, 0.014, tz);
        addCyl(ctx, 0.012, 0.009, 0.015, 8, 'turquoise', tx, h + 0.039, tz);
        if (ctx.hi) for (const dy of [0.040, 0.075, 0.108]) {
          addCyl(ctx, 0.012, 0.012, 0.005, 8, 'cobalt', tx, dy, tz);
        }
      }
    }
    addCyl(ctx, 0.035, 0.035, 0.070, 12, 'cobalt', 0.041, 0.090, -0.080);
    addOnionDome(ctx, 0.041, 0.079, ctx.hi ? 16 : 8, 'turquoise', 0.041, 0.160, -0.080);
    addSphere(ctx, 0.005, 6, 4, 'gold', 0.041, 0.239, -0.080);
  },

  sigiriya(ctx) {
    addCyl(ctx, 0.145, 0.152, 0.014, 16, 'forestDark');
    addCyl(ctx, 0.079, 0.108, 0.089, 9, 'cocoaHill', 0, 0.012, -0.017);
    addCyl(ctx, 0.071, 0.090, 0.127, 9, 'adobe', 0, 0.101, -0.017);
    addCyl(ctx, 0.070, 0.073, 0.009, 9, 'olive', 0, 0.228, -0.017);
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.033, 'cocoaHillLt', side * 0.061, 0.122, -0.004, 1, 2.95, 1.5);
      addDome(ctx, 0.024, 1.32, 7, 4, 'terracottaDk', side * 0.037, 0.014, 0.084);
      if (ctx.hi) for (const toe of [-1, 0, 1]) {
        addDome(ctx, 0.009, 1.6, 6, 3, 'roseStone', side * 0.037 + toe * 0.014, 0.014, 0.105);
      }
      addTree(ctx, 'tropical', side * 0.092, 0.014, 0.071, 0.95);
    }
    stairway(ctx, 0, 0.014, 0.136, 0.030, 0.071, 0.074, ctx.hi ? 10 : 5, 'travertine');
    addBox(ctx, 0.065, 0.015, 0.035, 'brick', -0.009, 0.237, -0.038);
    addBox(ctx, 0.042, 0.011, 0.024, 'terracotta', -0.015, 0.252, -0.038);
    addBox(ctx, 0.048, 0.003, 0.022, 'turquoise', 0.012, 0.237, 0.005);
    if (ctx.hi) {
      addStrut(ctx, [-0.055, 0.109, 0.052], [0.028, 0.162, 0.066], 0.007, 0.007, 'woodDark');
      addStrut(ctx, [0.028, 0.162, 0.066], [-0.023, 0.232, 0.052], 0.007, 0.007, 'woodDark');
    }
  },

  bayterek(ctx) {
    addCyl(ctx, 0.134, 0.142, 0.015, 16, 'emerald');
    addCyl(ctx, 0.082, 0.100, 0.020, 16, 'marbleWarm', 0, 0.015, 0);
    addCyl(ctx, 0.014, 0.024, 0.193, 8, 'glassSky', 0, 0.035, 0);
    // The splayed white lattice cradles the golden observation sphere.
    const ribs = ctx.hi ? 16 : 8;
    for (let i = 0; i < ribs; i++) {
      const a = i * TWO_PI / ribs;
      const point = (r, y, angle = a) => [r * Math.cos(angle), y, r * Math.sin(angle)];
      addStrut(ctx, point(0.061, 0.035), point(0.022, 0.156), 0.007, 0.007, 'whitewash');
      addStrut(ctx, point(0.022, 0.156), point(0.062, 0.273), 0.006, 0.006, 'whitewash');
      if (ctx.hi) addStrut(ctx, point(0.022, 0.156), point(0.056, 0.253, a + 0.79), 0.003, 0.003, 'steel');
    }
    addSphere(ctx, 0.054, ctx.hi ? 20 : 10, ctx.hi ? 14 : 7, 'gold', 0, 0.262, 0);
    for (const [r, y] of [[0.023, 0.156], [0.043, 0.213], [0.056, 0.251]]) {
      addTorus(ctx, r, 0.003, 4, ribs, 'whitewash', 0, y, 0, HALF_PI);
    }
  },

  itchan_kala(ctx) {
    addBox(ctx, 0.234, 0.014, 0.196, 'sandLight');
    addBox(ctx, 0.166, 0.066, 0.080, 'adobe', 0, 0.014, -0.043);
    addDome(ctx, 0.042, 1.12, 10, 5, 'turquoise', 0.039, 0.080, -0.036);
    addArchedWall(ctx, 0.190, 0.062, 0.024, 0.033, 0.052, 'sandstone', 0, 0.014, 0.066);
    for (const x of [-0.094, -0.028, 0.028, 0.094]) {
      addCyl(ctx, 0.013, 0.023, 0.080, 8, 'adobe', x, 0.014, 0.066);
      addCyl(ctx, 0.016, 0.014, 0.008, 8, 'travertine', x, 0.094, 0.066);
    }
    if (ctx.hi) windowRow(ctx, 0, 0.076, 0.078, 15, 0.012, 0.010, 'sandstone');
    // Kalta Minor's broad unfinished shaft and alternating glazed tile bands.
    for (let i = 0; i < 10; i++) {
      const r = 0.049 - i * 0.0016;
      addCyl(ctx, r - 0.0016, r, 0.020, ctx.hi ? 18 : 10,
        ['turquoise', 'cobalt', 'verdigris', 'turquoise', 'marbleWarm'][i % 5], -0.055, 0.014 + i * 0.020, -0.005);
    }
    addCyl(ctx, 0.035, 0.035, 0.008, 12, 'cobalt', -0.055, 0.214, -0.005);
  },

  bagan(ctx) {
    addCyl(ctx, 0.145, 0.152, 0.014, 16, 'savannaGrass');
    for (const [x, z, size] of [[0, -0.020, 0.106], [-0.078, 0.044, 0.053], [0.079, 0.038, 0.061],
      [-0.084, -0.065, 0.038], [0.057, -0.090, 0.036]]) {
      for (let i = 0; i < 3; i++) {
        const w = size * (1 - i * 0.18);
        addBox(ctx, w, size * 0.27, w, i === 1 ? 'terracottaDk' : 'brick', x, 0.014 + i * size * 0.27, z);
        if (ctx.hi) addBox(ctx, w * 1.06, 0.005, w * 1.06, 'adobe', x, 0.014 + (i + 1) * size * 0.27, z);
      }
      addStupaBell(ctx, size * 0.34, size * 1.16, 8, 'terracotta', x, 0.014 + size * 0.81, z);
      addCone(ctx, size * 0.058, size * 0.49, 6, 'gold', x, 0.014 + size * 1.82, z);
      addBox(ctx, size * 0.19, size * 0.24, 0.005, 'archShadow', x, 0.014, z + size / 2);
    }
    for (const side of [-1, 1]) addTree(ctx, 'palm', side * 0.042, 0.014, 0.098, 1.12);
    if (ctx.hi) {
      addSphere(ctx, 0.021, 10, 6, 'vermilion', -0.093, 0.192, -0.041, 1, 1.19, 1);
      addCyl(ctx, 0.009, 0.005, 0.012, 6, 'woodWarm', -0.093, 0.158, -0.041);
    }
  },

  golden_rock(ctx) {
    addCyl(ctx, 0.136, 0.146, 0.016, 14, 'forestDark');
    addCyl(ctx, 0.078, 0.109, 0.114, 7, 'basalt', -0.026, 0.014, -0.010);
    addPoly(ctx, 'dodeca', 0.074, 'granite', -0.026, 0.095, -0.010, 1.28, 0.72, 1.18);
    addBox(ctx, 0.092, 0.011, 0.096, 'travertine', -0.059, 0.141, -0.014);
    // An off-centre boulder overhangs the edge of the granite ledge.
    addPoly(ctx, 'dodeca', 0.072, 'gold', 0.055, 0.190, 0.005, 1.08, 1.01, 1, 0.42);
    addCyl(ctx, 0.020, 0.024, 0.013, 8, 'ochrePlaza', 0.052, 0.253, 0.005);
    addStupaBell(ctx, 0.019, 0.066, ctx.hi ? 12 : 7, 'gold', 0.052, 0.266, 0.005);
    addSphere(ctx, 0.004, 6, 4, 'torchGold', 0.052, 0.332, 0.005);
    if (ctx.hi) {
      for (const x of [-0.102, -0.076, -0.050, -0.024]) {
        addBox(ctx, 0.004, 0.020, 0.004, 'vermilion', x, 0.152, 0.032);
      }
      addBox(ctx, 0.083, 0.004, 0.004, 'vermilion', -0.063, 0.170, 0.032);
      addTree(ctx, 'tropical', -0.070, 0.016, 0.090, 1.12);
    }
  },

  durbar_square(ctx) {
    addBox(ctx, 0.226, 0.012, 0.195, 'brick');
    for (const [x, z, width, levels] of [[-0.033, -0.021, 0.118, 4], [0.068, 0.031, 0.072, 2]]) {
      addBox(ctx, width, 0.032, width, 'travertine', x, 0.012, z);
      for (let i = 0; i < levels; i++) {
        const w = width * (1 - i * 0.16);
        const y = 0.044 + i * 0.047;
        addBox(ctx, w * 0.68, 0.036, w * 0.68, 'terracottaDk', x, y, z);
        addBox(ctx, w, 0.005, w, 'woodDark', x, y + 0.031, z);
        addPyramid(ctx, w / 2, 0.033, i === levels - 1 ? 'gold' : 'slateRoof', x, y + 0.036, z);
        if (ctx.hi || !i) windowRow(ctx, x, y + 0.006, z + w * 0.34, 3, w * 0.17, 0.020);
      }
      addCone(ctx, 0.007, 0.036, 6, 'gold', x, 0.060 + levels * 0.047, z);
    }
    stairway(ctx, -0.033, 0.012, 0.090, 0.047, 0.032, 0.052, 5, 'graniteLt');
    addCyl(ctx, 0.006, 0.009, 0.112, 8, 'granite', 0.073, 0.012, -0.054);
    addSphere(ctx, 0.012, 6, 4, 'gold', 0.073, 0.129, -0.054);
  },

  hampi(ctx) {
    addCyl(ctx, 0.142, 0.150, 0.014, 16, 'sandLight');
    // Virupaksha's stepped gateway rises behind the stone chariot.
    addArchedWall(ctx, 0.125, 0.064, 0.061, 0.038, 0.055, 'adobe', 0.022, 0.014, -0.060);
    for (let i = 0; i < 7; i++) {
      const w = 0.118 - i * 0.011;
      const y = 0.078 + i * 0.022;
      addBox(ctx, w, 0.022, w * 0.55, 'travertineLt', 0.022, y, -0.060);
      addBox(ctx, w + 0.008, 0.005, w * 0.55 + 0.008, 'sandstone', 0.022, y, -0.060);
      if (ctx.hi || i % 2 === 0) windowRow(ctx, 0.022, y + 0.008, -0.060 + w * 0.275, 3, w / 4, 0.011, 'adobe');
    }
    addGableRoof(ctx, 0.061, 0.036, 0.022, 'adobe', 0.022, 0.232, -0.060);
    addBox(ctx, 0.082, 0.026, 0.051, 'granite', -0.030, 0.032, 0.057);
    for (const x of [-0.055, -0.005]) {
      for (const z of [0.030, 0.084]) {
        addCyl(ctx, 0.020, 0.020, 0.009, 10, 'graniteLt', x, 0.034, z - 0.0045, HALF_PI);
        addBox(ctx, 0.009, 0.043, 0.009, 'granite', x, 0.058, z);
        if (ctx.hi) addTorus(ctx, 0.013, 0.003, 4, 10, 'basalt', x, 0.034, z + (z > 0.05 ? 0.005 : -0.005));
      }
    }
    addBox(ctx, 0.082, 0.009, 0.075, 'graniteLt', -0.030, 0.101, 0.057);
    addPyramid(ctx, 0.035, 0.031, 'granite', -0.030, 0.110, 0.057);
  },

  mount_bromo(ctx) {
    const segs = ctx.hi ? 24 : 12;
    addCyl(ctx, 0.145, 0.152, 0.015, segs, 'volcanicAsh');
    // Batok's fluted green slopes and Bromo's open ash crater.
    addCyl(ctx, 0.018, 0.078, 0.162, segs, 'olive', -0.045, 0.014, -0.044);
    for (let i = 0; i < segs; i++) {
      const a = TWO_PI * i / segs;
      const point = (r, y) => [-0.045 + r * Math.cos(a), y, -0.044 + r * Math.sin(a)];
      addStrut(ctx, point(0.078, 0.015), point(0.018, 0.175), 0.009, 0.008, 'cocoaHill');
    }
    addCyl(ctx, 0.051, 0.092, 0.102, segs, 'granite', 0.034, 0.014, 0.034, 0, 0, 0, true);
    // Trace the rim down to the crater floor so the visible faces point inward.
    attachMesh(ctx, 'bromo_bowl_' + segs, () => new THREE.LatheGeometry([
      new THREE.Vector2(0.051, 0.116), new THREE.Vector2(0.024, 0.074)
    ], segs), 'basalt', 0.034, 0, 0.034);
    addCyl(ctx, 0.025, 0.025, 0.004, segs, 'craterScorch', 0.034, 0.070, 0.034);
    addTorus(ctx, 0.051, 0.005, 5, segs, 'travertine', 0.034, 0.116, 0.034, HALF_PI);
    for (let i = 0; i < 5; i++) {
      addPoly(ctx, 'icosa', 0.018 + i * 0.004, i < 2 ? 'graniteLt' : 'snow',
        0.034 + i * i * 0.003, 0.098 + i * 0.032, 0.034, 1.15, 1.05, 0.91, i);
    }
  }
};

export const rules = [
  { modelId: 'komodo', archetype: 'coastal_lighthouse', label: 'Komodo National Park', match: (n, iso) => iso === 'ID' && n.includes('komodo national park') },
  { modelId: 'taipei_101', archetype: 'modern_skyline', label: 'Taipei 101', match: (n, iso) => iso === 'TW' && n.includes('taipei 101') },
  { modelId: 'hawa_mahal', archetype: 'fortress_castle', label: 'Hawa Mahal', match: (n, iso) => iso === 'IN' && n.includes('hawa mahal') },
  { modelId: 'varanasi_ghats', archetype: 'pagoda_temple', label: 'Varanasi River Ghats', match: (n, iso) => iso === 'IN' && n.includes('varanasi') },
  { modelId: 'wat_arun', archetype: 'pagoda_temple', label: 'Wat Arun, Bangkok', match: (n, iso) => iso === 'TH' && n.includes('wat arun') },
  { modelId: 'ha_long_bay', archetype: 'karst_caves', label: 'Hạ Long Bay', match: (n, iso) => iso === 'VN' && /ha ?long bay/.test(n) },
  { modelId: 'registan', archetype: 'mosque_minaret', label: 'Registan Square', match: (n, iso) => iso === 'UZ' && n.includes('registan') },
  { modelId: 'sigiriya', archetype: 'fortress_castle', label: 'Sigiriya Lion Rock', match: (n, iso) => iso === 'LK' && n.includes('sigiriya') },
  { modelId: 'bayterek', archetype: 'modern_skyline', label: 'Bayterek Tower', match: (n, iso) => iso === 'KZ' && /ba[iy]terek/.test(n) },
  { modelId: 'itchan_kala', archetype: 'adobe_citadel', label: 'Itchan Kala & Kalta Minor', match: (n, iso) => iso === 'UZ' && n.includes('itchan kala') },
  { modelId: 'bagan', archetype: 'pagoda_temple', label: 'Bagan Temple Plain', match: (n, iso) => iso === 'MM' && n.includes('bagan') },
  { modelId: 'golden_rock', archetype: 'alpine_peak', label: 'Kyaiktiyo Golden Rock', match: (n, iso) => iso === 'MM' && n.includes('kyaiktiyo') },
  { modelId: 'durbar_square', archetype: 'pagoda_temple', label: 'Kathmandu Valley Durbar Squares', match: (n, iso) => iso === 'NP' && n.includes('durbar square') },
  { modelId: 'hampi', archetype: 'ancient_ruins', label: 'Hampi Stone Chariot & Gateway', match: (n, iso) => iso === 'IN' && n.includes('hampi') },
  { modelId: 'mount_bromo', archetype: 'volcano_peak', label: 'Mount Bromo & Batok', match: (n, iso) => iso === 'ID' && n.includes('mount bromo') }
];

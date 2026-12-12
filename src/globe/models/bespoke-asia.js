import { petronas, bayterek } from './skyline-icons.js';
import * as THREE from 'three';
import { waterside } from './waterside-parts.js';

import { TWO_PI, HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addStupaBell, addVolcanoCone, addAlpineMassifPeak, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addTree, addMiniTorii } from './primitives.js';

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
  const cliff = terrain === 'cliff';
  const count = ctx.hi ? 15 : 9;
  // Projecting shoulders, broken tree line and tilted summit.
  const profile = [
    [0, 1], [0.09, 0.89], [0.19, 0.84],
    [0.46, cliff ? 0.96 : 0.78], [cliff ? 0.86 : 0.64, 0.69],
    [0.89, 0.48], [0.98, 0.24]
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
  band(0, 2, cliff ? 'basalt' : 'forestDark');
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

// Share normals around the limestone flutes, including the closing seam. Wet
// rock fades into pale calcite above the notch cut by the tide.
function halongCliff(rings, seed) {
  const count = rings[0].length;
  const xyz = [], tint = [], triangles = [];
  const wet = new THREE.Color(0x607681), dry = new THREE.Color(0xc9c8bf);
  const stone = new THREE.Color();
  rings.forEach((ring, row) => ring.forEach(([x, y, z], i) => {
    const a = TWO_PI * i / count;
    const streak = Math.sin(11 * a + seed + y) + 0.6 * Math.sin(6 * a - seed + 2 * y);
    const seam = Math.sin(37 * y + 2 * x - z + seed);
    stone.copy(wet).lerp(dry, THREE.MathUtils.smoothstep(y, 0.025, 0.24))
      .multiplyScalar(0.93 + 0.12 * streak + 0.07 * seam);
    xyz.push(x, y, z);
    tint.push(stone.r, stone.g, stone.b);
    if (row === 0) return;
    const u = row * count + i, v = row * count + (i + 1) % count;
    triangles.push(u - count, v - count, u, u, v - count, v);
  }));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3));
  geo.setIndex(triangles);
  geo.computeVertexNormals();
  return geo;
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

  taj_mahal(ctx) {
    const { hi } = ctx;
    const base = 0.029, roof = base + 0.068, center = -0.025;
    // Charbagh water axis, marble edging and the red sandstone river terrace.
    addBox(ctx, 0.222, 0.009, 0.222, 'emerald');
    addBox(ctx, 0.206, 0.007, 0.166, 'roseStone', 0, 0.009, center);
    addBox(ctx, 0.198, 0.012, 0.162, 'marbleWarm', 0, 0.016, center);
    addBox(ctx, 0.201, 0.002, 0.164, 'marble', 0, 0.027, center);
    addBox(ctx, 0.041, 0.002, 0.054, 'marbleWarm', 0, 0.009, 0.083);
    addBox(ctx, 0.029, 0.002, 0.051, 'turquoise', 0, 0.010, 0.083);
    for (const sign of [-1, 1]) {
      addBox(ctx, 0.012, 0.002, 0.054, 'roseStone', sign * 0.046, 0.009, 0.083);
      for (const z of [0.066, 0.101]) {
        addBox(ctx, 0.040, 0.003, 0.003, 'forestDark', sign * 0.080, 0.009, z);
        addCyl(ctx, 0.0018, 0.0022, 0.004, 6, 'marbleWarm', sign * 0.056, 0.009, z);
        addSphere(ctx, 0.0016, 6, 4, 'lanternWarm', sign * 0.056, 0.014, z);
      }
      for (const x of [0.061, 0.099]) {
        addBox(ctx, 0.003, 0.003, 0.033, 'forestDark', sign * x, 0.009, 0.0835);
      }
      for (let i = 0; i < 4; i++) {
        const z = 0.064 + 0.014 * i;
        addSphere(ctx, 0.0043, hi ? 8 : 5, hi ? 7 : 4, 'forestDark', sign * 0.030, 0.020, z).scale.y = 2.7;
      }
      for (let i = 0; i < 6; i++) {
        const x = sign * (0.008 + i * 0.016);
        addBox(ctx, 0.009, 0.008, 0.001, 'ironBronze', x, 0.016, 0.056);
        if (hi) addArchedWall(ctx, 0.014, 0.011, 0.0015, 0.007, 0.008, 'marble', x, 0.016,
          0.0567, 0, 1, 1, 1, { pointed: true, segs: 3 });
      }
    }
    if (hi) for (const z of [0.068, 0.082, 0.096]) {
      addTorus(ctx, 0.004, 0.00045, 4, 12, 'saltMirror', 0, 0.0122, z, HALF_PI);
      addCyl(ctx, 0.0004, 0.0011, 0.004, 6, 'waterFoam', 0, 0.012, z);
    }

    // The four clipped corners carry the same paired arched bays as the wings.
    const outline = [[-45, 61], [45, 61], [61, 45], [61, -45],
      [45, -61], [-45, -61], [-61, -45], [-61, 45]];
    const rim = (y, scale) => outline.map(([x, z]) => [x * scale, y, z * scale]);
    attachMesh(ctx, 'taj_octagon', () => loft([rim(0, 0.001), rim(0.064, 0.001),
      rim(0.066, 0.001065), rim(0.068, 0.001065)]), 'marbleWarm', 0, base, center);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, s = Math.sin(a), c = Math.cos(a);
      const at = (u, y, d) => [u * c + d * s, base + y, center - u * s + d * c];
      const panel = (u, y, d, w, h, depth, mat) =>
        addBox(ctx, w, h, depth, mat, ...at(u, y, d), 0, a);
      const arch = (u, y, d, w, h, depth, opening, apex, mat) =>
        addArchedWall(ctx, w, h, depth, opening, apex, mat, ...at(u, y, d),
          a, 1, 1, 1, { pointed: true, segs: hi ? 6 : 3 });
      const face = i % 2 ? 0.075 : 0.061;
      for (const u of i % 2 ? [0] : [-0.035, 0.035]) {
        for (const y of [0.002, 0.034]) {
          panel(u, y, face + 0.0004, 0.013, 0.026, 0.001, 'ironBronze');
          panel(u, y, face + 0.001, 0.005, 0.015, 0.0006, 'archShadow');
          arch(u, y, face + 0.0024, 0.019, 0.030, 0.003, 0.012, 0.025, 'marble');
          if (hi) {
            panel(u, y + 0.002, face + 0.0014, 0.0009, 0.011, 0.0005, 'marbleWarm');
            panel(u, y + 0.029, face + 0.004, 0.019, 0.001, 0.001, 'travertine');
          }
        }
      }
      if (i % 2) continue;
      // Recessed sanctuary behind two nested pointed arches and a dark inlay border.
      panel(0, 0, 0.0615, 0.043, 0.066, 0.0015, 'ironBronze');
      panel(0, 0, 0.0625, 0.020, 0.034, 0.001, 'archShadow');
      panel(0, 0.002, 0.0632, 0.009, 0.019, 0.0006, 'windowAmber');
      arch(0, 0, 0.064, 0.028, 0.038, 0.002, 0.017, 0.030, 'travertineLt');
      arch(0, 0, 0.067, 0.050, 0.076, 0.009, 0.038, 0.063, 'marbleWarm');
      arch(0, 0, 0.072, 0.050, 0.076, 0.0015, 0.040, 0.065, 'marble');
      panel(0, 0.073, 0.073, 0.046, 0.0012, 0.001, 'ironBronze');
      panel(0, 0.076, 0.067, 0.054, 0.002, 0.016, 'marble');
      for (const sign of [-1, 1]) {
        panel(sign * 0.023, 0, 0.073, 0.0012, 0.074, 0.001, 'ironBronze');
        addCyl(ctx, 0.0014, 0.002, 0.090, 6, 'marbleWarm', ...at(sign * 0.025, 0, 0.072));
        addCone(ctx, 0.002, 0.006, 6, 'gold', ...at(sign * 0.025, 0.090, 0.072));
        if (hi) {
          addTorus(ctx, 0.0026, 0.00065, 5, 12, 'ironBronze', ...at(sign * 0.015, 0.064, 0.073), 0, a);
          panel(sign * 0.004, 0.041, 0.0626, 0.005, 0.011, 0.001, 'archShadow');
          panel(sign * 0.004, 0.042, 0.0632, 0.001, 0.009, 0.0008, 'windowAmber');
        }
      }
    }

    // The bulb springs from a tall cylindrical drum and closes under a lotus collar.
    const n = hi ? 48 : 24;
    addCyl(ctx, 0.035, 0.035, 0.021, n, 'marble', 0, roof, center);
    addCyl(ctx, 0.037, 0.036, 0.003, n, 'travertineLt', 0, roof + 0.019, center);
    attachMesh(ctx, 'taj_bulb_' + n, () => new THREE.LatheGeometry([
      [35, 0], [38, 5], [41, 12], [42, 19], [41.6, 25], [40, 31], [37, 37],
      [32, 43], [25, 49], [17, 54], [10, 58], [6, 61], [3, 65], [1, 67]
    ].map(([r, y]) => new THREE.Vector2(r / 1000, y / 1000)), n), 'marble', 0, roof + 0.022, center);
    addCyl(ctx, 0.003, 0.011, 0.008, n, 'marbleWarm', 0, roof + 0.080, center);
    addCone(ctx, 0.0022, 0.025, 8, 'gold', 0, roof + 0.087, center);
    for (const h of [0.090, 0.097, 0.103]) addSphere(ctx, 0.0027, 8, 5, 'gold', 0, roof + h, center);

    // Open colonnaded chhatris crown both the roof and each minaret.
    function chhatri(x, y, z, r) {
      const cols = hi ? 8 : 6;
      for (let i = 0; i < cols; i++) {
        const a = i * TWO_PI / cols;
        addCyl(ctx, r * 0.10, r * 0.13, r * 1.42, 5, 'marble',
          x + Math.sin(a) * r * 0.75, y, z + Math.cos(a) * r * 0.75);
      }
      addCyl(ctx, r * 1.10, r, r * 0.26, cols * 2, 'marbleWarm', x, y + r * 1.4, z);
      addOnionDome(ctx, r, r * 1.43, cols * 2, 'marble', x, y + r * 1.65, z);
      addCone(ctx, r * 0.15, r * 0.7, 6, 'gold', x, y + r * 3, z);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      chhatri(sx * 0.040, roof, center + sz * 0.040, 0.0125);
      const x = sx * 0.087, z = center + sz * 0.069;
      addCyl(ctx, 0.0054, 0.0078, 0.113, hi ? 16 : 10, 'marble', x, base, z);
      addCyl(ctx, 0.008, 0.010, 0.009, 8, 'marbleWarm', x, base, z);
      for (const h of [0.036, 0.073, 0.110]) {
        const r = 0.011 - h * 0.012;
        addCyl(ctx, r, r * 0.65, 0.004, hi ? 16 : 8, 'travertineLt', x, base + h - 0.003, z);
        addCyl(ctx, r, r, 0.002, hi ? 16 : 8, 'marble', x, base + h + 0.001, z);
        if (hi) addBox(ctx, 0.002, 0.005, 0.0145 - h * 0.022, 'ironBronze', x, base + h - 0.011, z);
      }
      chhatri(x, base + 0.113, z, 0.0075);
    }
  },

  mount_fuji(ctx) {
    const { hi } = ctx;
    addCyl(ctx, 0.147, 0.150, 0.010, hi ? 64 : 32, 'forestDark');
    const lake = addCyl(ctx, 0.088, 0.090, 0.006, hi ? 48 : 24, 'oceanDeep', 0, 0.007, 0.068);
    lake.scale.set(1.12, 1, 0.67);

    // Each radial section runs from the forest through a snow-filled gully,
    // over the broken rim and down the inside of the summit crater.
    const n = hi ? 144 : 72;
    const sections = Array.from({ length: n }, (_, i) => {
      const a = i * TWO_PI / n;
      const flute = 0.022 * Math.sin(13 * a) + 0.015 * Math.sin(20 * a) + 0.010 * Math.cos(31 * a);
      const line = 0.655 + 0.078 * Math.sin(7 * a) + 2.6 * flute + 0.022 * Math.cos(5 * a);
      const crest = 1 + 0.005 * Math.sin(3 * a) + 0.006 * Math.sin(7 * a) + 0.13 * flute;
      const base = 0.11 + 0.032 * Math.sin(6 * a) + 0.018 * Math.cos(17 * a);
      const at = (t, radius) => [Math.sin(a) * radius, t * 0.173, Math.cos(a) * radius * 0.83];
      const slope = t => at(t, (0.021 + 0.115 * (1 - t) * (1 - 0.31 * t))
        * (1 + flute + 0.019 * Math.cos(9 * a + 3 * t)));
      return [slope(0), slope(base), slope(0.21), slope(0.31), slope(line * 0.81),
        slope(line), slope(line + (crest - line) * 0.38), slope(0.94), slope(crest),
        at(crest - 0.012, 0.0155 + 0.03 * flute), at(0.925, 0.011), at(0.91, 0.006)];
    });
    const rings = sections[0].map((_, k) => sections.map(section => section[k]));
    for (const [start, end, mat] of [[0, 1, 'emerald'], [1, 2, 'slateRoof'], [2, 5, 'slateBlue'],
      [5, 9, 'snow'], [9, 10, 'graniteLt'], [10, 11, 'basalt']]) {
      attachMesh(ctx, 'fuji_' + n + '_' + start, () => loft(rings.slice(start, end + 1), end === 11),
        mat, 0, 0.009, -0.029);
    }

    // A low foreground shore leaves the lake open between the trees.
    addMiniTorii(ctx, 0.008, 0.012, 0.095, 0.84, 0.08);
    for (const side of [-1, 1]) {
      const x = 0.008 + side * 0.01925, z = 0.095 - side * 0.00155;
      addCyl(ctx, 0.0057, 0.0063, 0.008, 8, 'ironDark', x, 0.012, z);
      addCyl(ctx, 0.00055, 0.00055, 0.007, 4, 'woodDark', x - side * 0.007, 0.042, z);
      addSphere(ctx, 0.0024, 8, 5, 'lanternWarm', x - side * 0.007, 0.041, z);
      for (let i = 0; i < 10; i++) {
        const bx = side * (0.052 + i * 0.0075), bz = 0.102 - i * 0.0063;
        addPoly(ctx, 'dodeca', 0.012, i % 3 ? 'forestDark' : 'basalt',
          bx, 0.013, bz, 1, 0.55 + 0.18 * Math.sin(i), 1, i);
        if (i > 4) addTree(ctx, 'pine', bx, 0.014, bz, 0.38 + 0.14 * Math.sin(i + side));
      }
      for (const [dx, dz, size] of [[0.063, 0.094, 0.91], [0.091, 0.072, 0.68]]) {
        const tx = side * dx;
        addTree(ctx, 'sakura', tx, 0.014, dz, size);
        for (let i = 0; i < (hi ? 14 : 5); i++) {
          const a = i * 2.4;
          const point = [tx + Math.sin(a) * 0.019 * size,
            0.014 + (0.039 + 0.011 * Math.sin(i * 4)) * size, dz + 0.015 * Math.cos(a) * size];
          addStrut(ctx, [tx, 0.014 + size * 0.02, dz], point, 0.0015, 0.0015, 'woodDark');
          addPoly(ctx, 'dodeca', 0.011 * size, i % 6 ? 'cherryBlossom' : 'coralPink',
            ...point, 1.05, 0.76, 1, a);
        }
      }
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
    // A stepped torii walk rising into the wooded slope. Its path tangent
    // sets each lintel's bearing so the gates form a continuous passage.
    addCyl(ctx, 0.137, 0.146, 0.012, 32, 'olive');
    // Wooded embankments follow the stone stair, leaving the central
    // walking surface and the lanterns clear.
    const n = ctx.hi ? 20 : 12;
    const path = t => 0.007 + 0.046 * Math.sin(t * 5 - 0.3);
    for (let j = 0; j < n; j++) {
      const t = j / (n - 1), z = 0.109 - t * 0.216, x = path(t);
      const yaw = -Math.atan(0.23 * Math.cos(t * 5 - 0.3) / 0.216);
      const h = 0.014 + 0.081 * t;
      addBox(ctx, 0.043, h, 0.028, j % 2 ? 'graniteLt' : 'granite', x, 0, z, 0, yaw);
      addMiniTorii(ctx, x, h - 0.002, z, j === 0 ? 0.92 : 0.56, yaw);
      if (j % 2 === 0 && j > 1) {
        addPoly(ctx, 'dodeca', 0.033, j % 4 ? 'olive' : 'forestDark', x, h * 0.43, z,
          1.37, h * 15, 0.75, yaw);
      }
      if (j % (ctx.hi ? 3 : 2) === 0) {
        const side = j % 2 ? -1 : 1;
        addBox(ctx, 0.004, 0.024, 0.004, 'ironDark', x + side * 0.024, h - 0.009, z);
        addSphere(ctx, 0.004, 6, 4, 'lanternWarm', x + side * 0.024, h + 0.015, z);
      }
    }
    for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
      const z = 0.086 - 0.022 * i, x = side * (0.089 + 0.013 * Math.sin(i * 2));
      if (i > 4 && side > 0) continue;
      const y = 0.02 + i * 0.007;
      addPoly(ctx, 'dodeca', 0.027, i % 2 ? 'olive' : 'forestDark', x, y * 0.47, z, 1.21, y * 24, 1.0);
      addTree(ctx, i % 4 ? 'pine' : 'sakura', x, y * 0.86, z, 0.83 + i * 0.052);
    }
    // Secondary Kyoto skyline beyond the gates.
    addBox(ctx, 0.072, 0.07, 0.073, 'granite', 0.069, 0, -0.061);
    for (let i = 0; i < 3; i++) {
      const w = 0.042 - i * 0.006, y = 0.07 + i * 0.034;
      addBox(ctx, w, 0.026, w, 'vermilion', 0.069, y, -0.061);
      addBox(ctx, w * 0.64, 0.016, w + 0.001, 'windowAmber', 0.069, y + 0.005, -0.061);
      addPyramid(ctx, w * 0.85, 0.018, 'slateRoof', 0.069, y + 0.024, -0.061);
    }
    addCyl(ctx, 0.001, 0.003, 0.037, 6, 'gold', 0.069, 0.18, -0.061);
  },

  angkor_wat(ctx) {
    const { hi } = ctx;
    // Successive enclosures step up from the moat to the Bakan sanctuary.
    addBox(ctx, 0.220, 0.012, 0.218, 'oceanDeep', 0, 0, 0.006);
    addBox(ctx, 0.212, 0.009, 0.175, 'forestDark', 0, 0.011, -0.010);
    for (const [width, depth, y, height] of [[0.198, 0.157, 0.020, 0.008],
      [0.163, 0.120, 0.028, 0.017], [0.082, 0.068, 0.045, 0.023]]) {
      addBox(ctx, width, height, depth, 'sandstone', 0, y, -0.010);
      addBox(ctx, width + 0.006, 0.003, depth + 0.006, 'travertine', 0, y + height - 0.003, -0.010);
      if (hi) addBox(ctx, width + 0.003, 0.002, depth + 0.003, 'adobe', 0, y + 0.002, -0.010);
    }

    // Recessed cruciform plans, diminishing cornices and fluted lotus tips.
    function tower(x, y, z, r, h) {
      const n = hi ? 48 : 24;
      const course = (t, width) => Array.from({ length: n }, (_, i) => {
        const a = i * TWO_PI / n;
        const petal = 0.09 * Math.cos(12 * a) + (1 - t) * 0.13 * Math.cos(4 * a);
        return [Math.sin(a) * width * (1 + petal), t, Math.cos(a) * width * (1 + petal)];
      });
      const tiers = [[0, 0.92], [0.25, 0.90], [0.28, 1.02], [0.32, 1],
        [0.34, 0.85], [0.42, 0.84], [0.44, 0.91], [0.47, 0.89],
        [0.49, 0.75], [0.56, 0.72], [0.58, 0.79], [0.61, 0.76],
        [0.63, 0.64], [0.70, 0.57], [0.72, 0.64], [0.74, 0.60],
        [0.76, 0.48], [0.82, 0.40], [0.84, 0.43], [0.90, 0.28], [0.965, 0.13], [1, 0.045]];
      attachMesh(ctx, 'angkor_prang_' + n, () => loft(tiers.map(([t, w]) => course(t, w))),
        'sandstone', x, y, z, 0, 0, 0, r, h, r);
      for (let i = 0; i < 4; i++) {
        const a = i * HALF_PI;
        const at = (u, t, d) => [x + r * (u * Math.cos(a) + d * Math.sin(a)),
          y + h * t, z + r * (d * Math.cos(a) - u * Math.sin(a))];
        addBox(ctx, r * 0.84, h * 0.235, r * 0.52, 'travertine', ...at(0, 0, 0.96), 0, a);
        addBox(ctx, r * 0.47, h * 0.20, r * 0.06, 'archShadow', ...at(0, 0, 1.22), 0, a);
        addBox(ctx, r * 0.97, h * 0.024, r * 0.55, 'adobe', ...at(0, 0.23, 1), 0, a);
        addGableRoof(ctx, r * 0.58, r * 1.08, h * 0.15, 'travertineLt', ...at(0, 0.25, 1), a + HALF_PI);
        if (hi) {
          for (const sign of [-1, 1]) {
            addBox(ctx, 0.002, h * 0.205, 0.002, 'travertineLt', ...at(sign * 0.32, 0, 1.24), 0, a);
          }
          addBox(ctx, r * 0.60, h * 0.020, r * 0.09, 'sandstone', ...at(0, 0.20, 1.24), 0, a);
        }
        for (const [t, d, size] of [[0.28, 0.72, 0.27], [0.44, 0.65, 0.23],
          [0.58, 0.56, 0.20], [0.72, 0.45, 0.16]]) {
          const [px, py, pz] = at(d, t, d);
          addPyramid(ctx, size * r, size * h * 0.77, 'travertine', px, py, pz, a);
          if (hi) {
            addPyramid(ctx, size * r, size * h * 0.78, 'adobe', ...at(0, t, d * 1.36), a);
            addBox(ctx, r * size * 0.85, h * 0.055, 0.002, 'ironBronze', ...at(0, t + 0.035, d * 1.45), 0, a);
          }
        }
      }
    }
    tower(0, 0.068, -0.010, 0.026, 0.147);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      tower(sx * 0.057, 0.045, -0.010 + sz * 0.036, 0.018, 0.107);
    }

    // Continuous covered galleries with colonnades on the outer faces.
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI, length = i % 2 ? 0.137 : 0.190;
      const at = (u, y, d) => [u * Math.cos(a) + d * Math.sin(a), y,
        -0.010 - u * Math.sin(a) + d * Math.cos(a)];
      const d = i % 2 ? 0.089 : 0.069;
      addBox(ctx, length, 0.018, 0.006, 'ironBronze', ...at(0, 0.028, d - 0.004), 0, a);
      addBox(ctx, length, 0.003, 0.017, 'travertine', ...at(0, 0.045, d), 0, a);
      addGableRoof(ctx, length, 0.019, 0.010, 'adobe', ...at(0, 0.048, d), a);
      addBox(ctx, length, 0.002, 0.003, 'sandstone', ...at(0, 0.057, d), 0, a);
      const count = hi ? 22 : 14;
      for (let j = 0; j <= count; j++) {
        const u = (j / count - 0.5) * (length - 0.005);
        if (Math.abs(u) < 0.017) continue;
        addBox(ctx, 0.003, 0.017, 0.004, 'travertineLt', ...at(u, 0.028, d + 0.005), 0, a);
        if (hi) addBox(ctx, 0.005, 0.002, 0.005, 'sandstone', ...at(u, 0.043, d + 0.005), 0, a);
      }
      addBox(ctx, 0.034, 0.034, 0.022, 'sandstone', ...at(0, 0.028, d), 0, a);
      addGableRoof(ctx, 0.026, 0.039, 0.021, 'travertine', ...at(0, 0.062, d), a + HALF_PI);
      addBox(ctx, 0.017, 0.025, 0.002, 'archShadow', ...at(0, 0.028, d + 0.011), 0, a);
      addBox(ctx, 0.006, 0.018, 0.001, 'lanternWarm', ...at(0, 0.028, d + 0.012), 0, a);
    }
    addBox(ctx, 0.034, 0.009, 0.039, 'travertineLt', 0, 0.011, 0.094);
    stairway(ctx, 0, 0.020, 0.086, 0.026, 0.008, 0.016, hi ? 6 : 3, 'sandstone');
    for (const side of [-1, 1]) {
      addTree(ctx, 'palm', side * 0.080, 0.020, 0.074, 0.70);
      addBox(ctx, 0.002, 0.003, 0.035, 'sandstone', side * 0.016, 0.025, 0.096);
      for (let i = 0; i < 5; i++) {
        addBox(ctx, 0.003, 0.007, 0.003, 'travertine', side * 0.016, 0.020, 0.080 + i * 0.008);
      }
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
  petronas_towers: petronas,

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
      // Latticed side doors, painted brackets and the layered dancheong
      // fascia remain visible as the viewer circles the throne hall.
      for (const side of [-1,1]) {
        const x=side*w/2;
        addBox(ctx,.004,h*.68,d-.003,'windowAmber',x+side*.004,y+.004);
        for(let j=-2;j<=2;j++) {
          const z=j*d/4;
          addBox(ctx,.011,h,.006,'vermilion',x,y,z);
          addBox(ctx,.021,.005,.012,'verdigris',x,y+h-.017,z);
          if(!hi || j===2)continue;
          addBox(ctx,.017,.003,.008,'gold',x,y+h-.02,z);
          for(let i=1;i<=3;i++)addBox(ctx,.005,h*.59,.0013,'woodDark',x+side*.005,y+.005,z+i*d/16);
        }
        for(const f of [.07,.39,.62])addBox(ctx,.009,.0025,d+.005,'crimson',x,y+h*f);
        for (const [dy,mat] of [[.004,'gold'],[.011,'emerald']])addBox(ctx,.016,.0018,d+.025,mat,x,y+h-dy);
        if(hi)for(let j=-7;j<=7;j++) {
          const z=j*(d+.027)/14;
          const r=.015*(2*z/(d+.048))**2;
          addBox(ctx,.011,.002,.003,'graniteLt',x+.025*side,y+h+r-.006,z);
        }
      }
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
    // The Supertrees taper inward, then divide into a fan of twisting
    // ribs. A curved skywalk hangs between the two largest crowns.
    for (const [sx,sz,sh,r] of [[-.068,.054,.087,.032],[.058,.057,.072,.028],[-.02,.066,.046,.017]]) {
      addCyl(ctx,.004,.008,sh,10,'emerald',sx,.026,sz);
      const y=.026+sh;
      const count=hi?18:9;
      for(let j=0;j<count;j++){
        const a=TWO_PI*j/count;
        const node=(h,w,t)=>[sx+w*Math.cos(a+t),.026+h*sh,sz+w*Math.sin(a+t)];
        const root=node(.06,.009,-.54), waist=node(.65,.006,-.14), fork=node(.87,r*.49,.13);
        addStrut(ctx,root,waist,.0014,.0014,'ironBronze');
        addStrut(ctx,waist,fork,.0016,.0016,'violetBloom');
        addStrut(ctx,fork,node(1,r,.31),.0013,.0013,'violetBloom');
        if(hi)addStrut(ctx,fork,node(1,r,-.04),.0008,.0008,'violetBloom');
      }
      addCyl(ctx,r*.4,.004,.023,12,'forestDark',sx,y-.027,sz);
      addTorus(ctx,r,.00088,4,count,'violetBloom',sx,y,sz,HALF_PI);
      addTorus(ctx,r*.56,.00073,4,count,'beaconCyan',sx,y-.009,sz,HALF_PI);
    }
    let prev;
    for(let i=0;i<=14;i++){
      const t=i/14;
      const point=[-.068+.126*t,.078-.008*t-.005*Math.sin(t*Math.PI),.054+.003*t+.032*Math.sin(t*Math.PI)];
      if(prev)addStrut(ctx,prev,point,.0024,.005,'gold');
      if(i%3===1)addStrut(ctx,point,[point[0],point[1]+.004,point[2]],.001,.001,'windowAmber');
      prev=point;
    }
    // Horizontal mullions on the rear of the hotel and the lift cores.
    for(const x of [-.071,-.006,.059]){
      for(const side of [-1,1]){
        addBox(ctx,.002,.197,.026,'titanium',x+side*.022,.029,-.033);
        addBox(ctx,.003,.19,.003,'titanium',x+side*.009,.035,-.046);
      }
      for(let i=0;i<(hi?23:9);i++){
        addBox(ctx,.044,.0016,.002,i%5===2?'windowAmber':'glassSky',x,.036+i*(hi?.008:.021),-.045);
      }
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
      if (ctx.hi) for(let j=1;j<=4;j++) {
        const w=.0585+.0032*j;
        addBox(ctx,w,.0013,w,(i+j)%5===0?'windowAmber':'glassSky',0,y+.0043*j,0);
      }
      for(const s of [-1,1]) for(const t of [-1,1]){
        addStrut(ctx,[s*.028,y,t*.028],[s*.036,y+.022,t*.036],.0024,.0024,'steel');
      }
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
    addBox(ctx,.232,.012,.196,'oceanDeep');
    const p=waterside(ctx);
    const pale='travertineLt', wood='woodDark';
    p.slab(0,-40,-1,226,112,61,'adobe');
    // Broad stone flights are broken by narrow ceremonial platforms.
    const count=ctx.hi?16:9;
    for(let i=0;i<count;i++) {
      const d=65/count;
      p.slab(0,81-d*(i+.5),-1,226,d+.04,13+48*(i+1)/count,i%4===3?'travertine':'sandstone');
    }
    for(const x of [-86,-28,42,101]) {
      for(let i=0;i<4;i++) {
        const z=76-16*i, h=27+12*i;
        p.slab(x,z,-1,13,16,1+h,'roseStone');
        p.slab(x,z,h,14,16,1.5,'travertineLt');
        p.round(x,z,h+1.5,3,2,'ironBronze',2);
        p.oval(x,z,h+5,1.8,1.8,2.5,'torchGold');
      }
    }
    // Each curving tower has fluted vertical ribs and miniature spires
    // climbing the lower courses. The ribbed crown carries a gilded vase.
    function shikhara(x,z,y,r,h,stone) {
      const ribs=ctx.hi?16:12;
      const profile=[[0,1],[.08,1],[.12,.94],[.25,.92],[.46,.84],[.66,.71],[.85,.5],[1,.29]];
      function tower(X,Z,Y,R,H,mat) {
        const count=R===r?ribs:ctx.hi?8:6;
        const courses=R===r?profile:profile.filter((_,i)=>i===0||i===3||i>=5);
        attachMesh(ctx,'kashi-rekha-'+count+'-'+courses.length,()=>loft(courses.map(([t,width])=>
          Array.from({length:count*2},(_,k)=>{
            const a=k*Math.PI/count, radius=width*(k%2?.89:1);
            return [Math.sin(a)*radius,t,Math.cos(a)*radius];
          }))),mat,X*.001,Y*.001,Z*.001,0,0,0,R*.001,H*.001,R*.001);
      }
      tower(x,z,y,r,h,stone);
      for(let i=0;i<8;i+=ctx.hi?1:2) {
        const a=i*Math.PI/4, X=x+r*.78*Math.sin(a), Z=z+r*.78*Math.cos(a);
        const rise=h*(i%2?.34:.54);
        tower(X,Z,y,r*.28,rise,i%2?stone:'sandstone');
        p.oval(X,Z,y+rise,r*.12,r*.12,2,pale);
      }
      if(ctx.hi) for(const [t,width] of profile.slice(1,-1)) {
        p.round(x,z,y+h*t,width*r*1.02,1.5,'travertine',width*r*1.04);
      }
      p.round(x,z,y+h-1,r*.41,4,pale);
      for(let k=0;k<10;k++) {
        const a=k*Math.PI/5;
        p.oval(x+r*.34*Math.cos(a),z+r*.34*Math.sin(a),y+h+3,r*.14,r*.14,3,'ochrePlaza');
      }
      p.oval(x,z,y+h+8,4,4,5,'gold');
      p.round(x,z,y+h+11,.6,11,'gold',1.7);
      p.truss([x,z,y+h+20],[x+10,z-1,y+h+16],3,1,'vermilion');
    }
    for(const [x,h,mat] of [[-88,69,'roseStone'],[-44,92,'ochrePlaza'],
      [0,44,'marbleWarm'],[44,76,'brick'],[88,43,'sandstone']]) {
      const top=60+h, bays=h>68?3:2;
      p.slab(x,-27,60,44,70,h,mat);
      p.slab(x,-27,top,46,76,4,pale);
      for(let i=0;i<bays;i++) {
        const y=60+h*i/bays;
        p.slab(x,10,y,43,8,2,pale);
        windowRow(ctx,x*.001,(y+3)*.001,.009,3,.012,.013,i?'operaGlass':'windowAmber');
        if(ctx.hi) for(const k of [-1,0,1]) {
          addArchedWall(ctx,.014,.019,.003,.009,.016,mat,(x+k*14)*.001,(y+2)*.001,.012);
        }
        p.slab(x,12,y+20,44,7,2,'sandstone');
        if(ctx.hi && i) {
          p.slab(x,14,y+7,42,1,1,wood);
          for(let k=-3;k<=3;k++) p.slab(x+6*k,14,y+2,1,1,5,wood);
        }
        if(ctx.hi) windowRow(ctx,x*.001,(y+4)*.001,-.062,3,.012,.011,wood);
      }
      if(x===0 || x===88) shikhara(x,-21,top+4,19,x?61:93,x?'roseStone':'ochrePlaza');
      else {
        for(const s of [-1,1]) for(const t of [-1,1]) p.round(x+10*s,-12+10*t,top+4,1.8,17,pale);
        p.slab(x,-12,top+21,29,29,3,pale);
        addDome(ctx,.013,.88,12,5,mat,x*.001,(top+24)*.001,-.012);
        p.round(x,-12,top+35,.8,7,'gold',2);
      }
    }
    for(const x of [-62,17,77]) {
      p.round(x,59,25,1,24,wood);
      addCone(ctx,.012,.004,12,x===17?'ochrePlaza':'vermilion',x*.001,.049,.059);
      p.oval(x,59,54,1.5,1.5,2,'gold');
    }
    for(const x of [-50,48]) {
      const start=ctx.group.children.length;
      p.canoe(x,94,28);
      for(const s of [-1,1]) for(const t of [-1,1]) p.round(x+12*s,94+5*t,18,.7,11,wood);
      p.roof(x,94,29,32,15,4,x<0?'ochrePlaza':'slateBlue');
      for(const mesh of ctx.group.children.slice(start)) mesh.userData.quayBoat=true;
    }
  },

  wat_arun(ctx) {
    const {hi}=ctx,p=waterside(ctx),{sin,cos,PI}=Math;
    const cream='marbleWarm', white='whitewash', green='verdigris', brass='museumBrass';
    addCyl(ctx,.147,.15,.014,hi?48:24,cream);
    // The porcelain-inlaid prangs have deeply recessed corners and a
    // fluted, slightly convex crown with courses of ceramic ornament.
    function prang(x,z,y,r,h,main=false){
      const n=main?(hi?64:32):(hi?32:16);
      const profile=[[0,.98,cream],[.045,1,'emerald'],[.068,1.03,white],[.09,.924,green],
        [.11,.875,cream],[.218,.82,brass],[.236,.9,white],[.258,.9,green],
        [.279,.8,cream],[.358,.72,'terracotta'],[.378,.79,white],[.405,.78,brass],
        [.428,.63,white],[.466,.69,green],[.485,.65,cream],[.534,.6,white],
        [.553,.623,green],[.566,.59,cream],[.641,.55,white],[.66,.564,brass],
        [.673,.533,cream],[.746,.454,white],[.764,.46,green],[.78,.422,cream],
        [.843,.336,white],[.856,.348,brass],[.875,.303,cream],[.926,.205,white],
        [.946,.226,green],[.961,.18,brass],[1,.101]];
      const rings=profile.map(([t,w])=>Array.from({length:n},(_,i)=>{
        const a=i*TWO_PI/n;
        const lobes=t>.42 ? .047*cos(n*a*.5) : .078*cos(4*a)+.064*cos(8*a);
        return [w*(1+lobes)*sin(a),t,w*(1+lobes)*cos(a)];
      }));
      // Batch all equal-colour courses on each tower into shared geometry.
      const bands=new Map();
      for(let i=1;i<rings.length;i++) {
        const material=profile[i-1][2];
        if(!bands.has(material))bands.set(material,[]);
        bands.get(material).push(i);
      }
      for(const [mat,rows] of bands)attachMesh(ctx,'arunPrang_'+n+'_'+mat,()=>{
        const verts=[];
        for(const j of rows) {
          const a=rings[j-1],b=rings[j];
          for(let k=0;k<n;k++) {
            const m=(k+1)%n;
            verts.push(...a[k],...a[m],...b[k],...b[k],...a[m],...b[m]);
          }
        }
        const g=new THREE.BufferGeometry();
        g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
        g.computeVertexNormals();
        return g;
      },mat,x/1000,y/1000,z/1000,0,0,0,r/1000,h/1000,r/1000);
      for(let i=0;i<4;i++){
        const a=i*HALF_PI, dx=sin(a),dz=cos(a),w=.53*r;
        const u=x+dx*r*.9,v=z+dz*r*.9;
        p.slab(u,v,y+h*.095,w,r*.49,h*.223,white,a);
        p.slab(u+dx*r*.25,v+dz*r*.25,y+h*.119,w*.63,r*.05,h*.146,'forestDark',a);
        p.slab(u+dx*r*.28,v+dz*r*.28,y+h*.137,w*.34,r*.05,h*.108,'windowAmber',a);
        p.roof(u,v,y+h*.318,r*.64,r*.64,h*.101,green,a+HALF_PI);
        if(main||hi)for(const s of [-1,1]){
          const q=s*r*.32;
          p.truss([u+dx*r*.34+q*dz,v+dz*r*.34-q*dx,y+h*.315],
            [u+dx*r*.34,v+dz*r*.34,y+h*.419],r*.053,r*.05,brass);
        }
      }
      if(main&&hi)for(let j=0;j<24;j++) {
        const a=j*PI/12;
        for(const [t,w] of [[.59,.624],[.707,.533],[.812,.402]]) {
          p.oval(x+r*w*sin(a),z+r*w*cos(a),y+t*h,1.8,1.5,2.8,j%2?'vermilion':'cobalt',a);
        }
      }
      p.round(x,z,y+h*.993,r*.14,h*.029,brass,r*.18);
      addCone(ctx,r*.00014,h*.00011,8,'gold',x/1000,(y+1.022*h)/1000,z/1000);
      if(main) {
        for(let i=0;i<4;i++)p.round(x,z,y+h*1.04+3*i,4.1-.65*i,1.4,'gold');
        p.round(x,z,y+h*1.114,.7,11,brass);
        p.truss([x-4,z,y+h*1.136],[x+4,z,y+h*1.136],1.3,1.3,'gold');
      }
    }
    for(let k=0;k<3;k++){
      const y=14+k*19,w=137-20*k;
      p.slab(0,0,y,w,w,19,cream);
      p.slab(0,0,y+1,w+4,w+4,2,'slateBlue');
      p.slab(0,0,y+14,w+4,w+4,3,green);
      p.slab(0,0,y+17,w+7,w+7,2,white);
      for(let i=0;i<4;i++){
        const a=HALF_PI*i,dx=sin(a),dz=cos(a);
        for(let j=-4;j<=4;j++) {
          if(Math.abs(j)<2)continue;
          const q=w*j*.103;
          const u=dx*w*.5+q*dz,v=dz*w*.5-q*dx;
          p.slab(u,v,y+4,6,2.6,9,(k+j)%2?'terracottaDk':'forestDark',a);
          if(hi)p.oval(u+1.6*dx,v+1.6*dz,y+8,1.85,1.5,3,brass,a);
        }
      }
    }
    for(let i=0;i<4;i++) {
      const a=i*HALF_PI,dx=sin(a),dz=cos(a),n=hi?18:10;
      for(let j=0;j<n;j++){
        const t=(j+.5)/n,r=112-65*t;
        p.slab(dx*r,dz*r,14,23,65/n+.1,(j+1)*57/n,'limestone',a);
      }
      for(const s of [-1,1]){
        p.truss([dx*113+dz*12*s,dz*113-dx*12*s,18],
          [dx*47+dz*12*s,dz*47-dx*12*s,76],3.5,4.5,white);
        p.round(dx*112+dz*12*s,dz*112-dx*12*s,14,2.7,10,green);
      }
    }
    prang(0,0,71,39,175,true);
    for(const s of [-1,1])for(const t of [-1,1]){
      const x=s*82,z=t*82;
      p.slab(x,z,14,48,48,7,'limestone');
      p.slab(x,z,21,44,44,4,green);
      p.slab(x,z,25,42,42,5,white);
      prang(x,z,30,18,94);
    }
  },

  ha_long_bay(ctx) {
    const { hi } = ctx;
    addCyl(ctx, 0.148, 0.152, 0.012, hi ? 64 : 32, 'turquoise');
    // Sea caves at the waterline undercut the foot of the fluted limestone.
    // Adjacent bands share every vertex, including the irregular forest edge.
    // Each stack has a distinct summit offset and shoulder width.
    const islands = [[-0.082, -0.028, 0.047, 0.140, -0.32, 1.17], [-0.035, -0.077, 0.045, 0.211, 0.20, 0.77],
      [0.022, -0.087, 0.034, 0.113, 0.21, 0.92], [0.083, -0.017, 0.046, 0.172, 0.36, 1.08],
      [-0.104, 0.047, 0.024, 0.068, -0.23, 0.91], [0.051, -0.019, 0.024, 0.085, -0.33, 0.81],
      [0.093, 0.040, 0.021, 0.054, 0.17, 1.22]];
    islands.forEach(([x, z, r, h, offset, shoulder], index) => {
      const seed = index * 2.6 + 1;
      const count = hi ? 56 : 24;
      const wall = [[0, 0.81], [0.038, 0.78], [0.092, 1], [0.15, 0.95],
        [0.23, 0.98], [0.31, 0.92], [0.34, 0.96], [0.44, 0.93], [0.52, 0.86],
        [0.56, 0.91], [0.64, 0.83], [0.70, 0.81], [0.77, 0.75]];
      const crown = wall.length - 1;
      const profile = wall.concat([[0.85, 0.65], [0.91, 0.54], [0.97, 0.35], [1, 0.14]]);
      const rings = profile.map(([t, width]) => Array.from({ length: count }, (_, i) => {
        const a = TWO_PI * i / count;
        const ridge = Math.sin(3 * a + seed) * 0.15 + Math.cos(5 * a - seed + t) * 0.085
          + 0.068 * Math.sin(9 * a + 3 * t) + 0.036 * Math.sin(16 * a + seed + 6 * t);
        const taper = 1 + (shoulder - 1) * THREE.MathUtils.smoothstep(t, 0.24, 0.88);
        const radius = width * taper * (1 + ridge + 0.056 * Math.sin(4 * a + 17 * t + seed));
        const lean = t * (offset + 0.10 * Math.sin(t * 5 + seed));
        const treeLine = Math.min(0.55 * t, 1.04 - t) * (0.21 * Math.sin(3 * a + seed + t)
          + 0.075 * Math.sin(7 * a + seed) + 0.18 * Math.cos(a - seed));
        return [radius * Math.sin(a) + lean, t + treeLine,
          radius * Math.cos(a) * 0.84 + t * 0.17 * Math.sin(seed)];
      }));
      attachMesh(ctx, 'halong_cliff_' + index + '_' + count,
        () => halongCliff(rings.slice(0, crown + 1), seed), 'bedrock', x, 0.012, z, 0, 0, 0, r, h, r);
      for (const [start, end, mat] of [[crown, crown + 2, 'forestDark'], [crown + 2, crown + 4, 'emerald']]) {
        attachMesh(ctx, 'halong_' + index + '_' + start + '_' + count,
          () => loft(rings.slice(start, end + 1), end === profile.length - 1), mat, x, 0.012, z, 0, 0, 0, r, h, r);
      }
      // Drapes of vegetation follow the rock contours down from the canopy.
      for (let j = 0; j < (hi ? 5 : 3); j++) {
        const k = (Math.floor((index * 0.38 + j * 0.39) * count)) % count;
        const foot = crown - 2 - (j + index) % 3;
        const strip = rings.slice(foot, crown + 2).map((ring, level) => {
          const [dx, dy, dz] = ring[(k + level % 2) % count];
          const width = Math.min(0.18, 0.074 + level * 0.048);
          if (level < 2) addPoly(ctx, 'icosa', r * width * 1.3, level ? 'emerald' : 'forestDark',
            x + dx * r, 0.012 + dy * h, z + dz * r, 1.1, 1.25, 1, k);
          return Array.from({ length: 6 }, (_, m) => [dx + width * Math.sin(m * TWO_PI / 6), dy,
            dz + width * Math.cos(m * TWO_PI / 6)]);
        });
        attachMesh(ctx, 'halong_drape_' + index + '_' + j + '_' + count,
          () => loft(strip, true, true), j % 2 ? 'emerald' : 'forestDark', x, 0.012, z, 0, 0, 0, r, h, r);
      }
      for (let i = 0; i < (hi ? 42 : 14); i++) {
        const row = crown + i % 5;
        const [dx, dy, dz] = rings[row][(i * 13 + index) % count];
        const size = r * (0.125 + 0.045 * Math.sin(i * 2.11 + seed));
        const leaf = row > crown + 2 && i % 3 === 0 ? 'emeraldLt' : ['forestDark', 'emerald', 'olive', 'emerald'][i % 4];
        addPoly(ctx, hi ? 'dodeca' : 'icosa', size, leaf,
          x + dx * r, 0.012 + dy * h, z + dz * r, 1.2, row === crown ? 1.65 : 0.9, 1, i);
      }
      addCyl(ctx, r, r, 0.001, count, 'oceanDeep', x, 0.0112 + index * 0.00007, z).scale.z = 0.85;
    });

    // A shallow junk hull with upswept ends, a raised stern and a covered cabin.
    const firstPart = ctx.group.children.length;
    const center = 0.072;
    const contour = (width, depth, y, lift) => Array.from({ length: 24 }, (_, i) => {
      const a = TWO_PI * i / 24, u = Math.sin(a);
      return [width * u, y + lift * u ** 4, depth * Math.cos(a) * (1 - 0.38 * u)];
    });
    const keel = contour(0.052, 0.012, 0.009, 0.003);
    const rail = contour(0.065, 0.019, 0.026, 0.010);
    const deck = contour(0.066, 0.0195, 0.028, 0.010);
    attachMesh(ctx, 'junk_hull', () => loft([keel, rail], false), 'woodDark', 0, 0, center);
    attachMesh(ctx, 'junk_deck', () => loft([rail, deck]), 'woodWarm', 0, 0, center);
    addBox(ctx, 0.078, 0.012, 0.024, 'woodDark', -0.009, 0.028, center);
    addBox(ctx, 0.085, 0.002, 0.031, 'travertineLt', -0.009, 0.040, center);
    addBox(ctx, 0.046, 0.002, 0.028, 'woodWarm', -0.026, 0.042, center);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        addBox(ctx, 0.006, 0.006, 0.001, i % 3 ? 'operaGlass' : 'windowAmber',
          -0.042 + i * 0.0095, 0.031, center + side * 0.012);
      }
      for (let i = 0; i < (hi ? 9 : 4); i++) {
        const x = 0.050 - 0.016 * i;
        const z = center + side * (0.010 + 0.0037 * i + 0.003 * Math.sin(i * 0.7));
        addStrut(ctx, [x, 0.0124, z], [x - 0.009 - Math.cos(i) * 0.004, 0.0124, z + side * 0.003],
          0.0013, 0.0012, i % 3 ? 'saltMirror' : 'waterFoam');
      }
      if (hi) {
        for (let i = 0; i < 12; i++) {
          const point = j => {
            const [x, y, z] = deck[(j + (side === 1 ? 18 : 6)) % 24];
            return [x, y + 0.005, center + z];
          };
          const p = point(i);
          addStrut(ctx, p, point(i + 1), 0.0007, 0.0007, 'woodDark');
          addCyl(ctx, 0.00045, 0.00045, 0.005, 4, 'woodDark', p[0], p[1] - 0.005, p[2]);
        }
      }
    }

    // Each cloth panel bellies forward between its bamboo battens. The upper
    // yards fan toward the stern, giving the sails their characteristic rake.
    for (const [x, scale] of [[-0.011, 1], [0.038, 0.68]]) {
      const rows = 7, cols = hi ? 10 : 5;
      const mast = 0.047 + scale * 0.090;
      addCyl(ctx, 0.001, 0.0017, mast - 0.028, 6, 'woodDark', x, 0.028, center);
      addSphere(ctx, 0.0026, 6, 4, 'lanternWarm', x, mast, center);
      const sail = (u, t) => [
        x + scale * (0.010 - 0.004 * t - u * (0.052 - 0.024 * t ** 3 + 0.005 * Math.sin(t * Math.PI))),
        0.047 + scale * (0.083 * t + u * (0.001 + 0.014 * t)),
        center + scale * (0.003 + 0.009 * Math.sin(Math.PI * u) * (1 - t * 0.4)
          + 0.0014 * Math.sin(Math.PI * (t * rows % 1)))
      ];
      for (let row = 0; row <= rows; row++) {
        const t = row / rows;
        // Follow the curved cloth along each spar, including its mid-sheet bow.
        for (let i = 0; i < cols; i++) {
          addStrut(ctx, sail(i / cols, t), sail((i + 1) / cols, t), 0.0013, 0.0014, 'woodDark');
        }
        if (row === rows) break;
        attachMesh(ctx, 'junk_panel_' + scale + '_' + row + '_' + cols, () => {
          const xyz = [];
          for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) {
            const p = (u, v) => sail((i + u) / cols, (row + (j + v) / 2) / rows);
            const a = p(0, 0), b = p(1, 0), c = p(0, 1), d = p(1, 1);
            xyz.push(...a, ...c, ...b, ...c, ...d, ...b, ...a, ...b, ...c, ...c, ...b, ...d);
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
          geo.computeVertexNormals();
          return geo;
        }, row % 3 === 0 ? 'crimson' : 'vermilion');
      }
      for (const u of [0, 1]) {
        const tie = [x, mast - 0.002, center];
        addStrut(ctx, tie, sail(u, 1), 0.0007, 0.0007, 'woodDark');
        addStrut(ctx, tie, [u ? -0.059 : 0.059, 0.035, center - 0.005], 0.0006, 0.0006, 'woodDark');
      }
    }
    // Scale rigging, hull and wake about the waterline, keeping the lamps
    // and both sails in the open channel between the foreground stacks.
    const pivot = new THREE.Vector3(0, 0.012, center);
    for (const part of ctx.group.children.slice(firstPart)) {
      part.position.sub(pivot).multiplyScalar(0.7).add(pivot);
      part.scale.multiplyScalar(0.7);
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

  bayterek,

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

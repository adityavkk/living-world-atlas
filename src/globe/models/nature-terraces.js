import { BufferGeometry, Float32BufferAttribute } from 'three';
import {
  TWO_PI, attachMesh, addBox, addCyl, addDome, addSphere, addStrut, addGableRoof, addTree
} from './primitives.js';
import { getTerracedHillsVariant } from './variants.js';

function tulipFields(ctx) {
  const { hi } = ctx;
  const segs = hi ? 22 : 12;
  // Sunlit Dutch polder meadow + canal + geometric blooming tulip color ribbons + brick garden cottage!
  addCyl(ctx, 0.144, 0.150, 0.012, segs, 'emerald', 0, 0, 0);
  // Shimmering Dutch garden canal cutting neatly across the front-left corner
  addBox(ctx, 0.175, 0.0045, 0.024, 'turquoise', -0.020, 0.010, 0.076, 0, -0.22, 0);
  // Charming arched timber garden footbridge spanning the canal
  addBox(ctx, 0.026, 0.006, 0.036, 'woodWarm', -0.016, 0.016, 0.076, 0, -0.22, 0);
  addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.026, 0.018, 0.076, 0, -0.22, 0);
  addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.006, 0.018, 0.076, 0, -0.22, 0);

  // 6 vibrant geometric tulip flower ribbon beds rising softly toward the back garden!
  const tulipRows = [
    { z:  0.044, w: 0.214, h: 0.014, mat: 'vermilion' },
    { z:  0.020, w: 0.226, h: 0.016, mat: 'gold' },
    { z: -0.004, w: 0.224, h: 0.018, mat: 'coralPink' },
    { z: -0.028, w: 0.212, h: 0.020, mat: 'violetBloom' },
    { z: -0.052, w: 0.188, h: 0.022, mat: 'pastelCoral' },
    { z: -0.076, w: 0.148, h: 0.024, mat: 'whitewash' }
  ];
  for (const row of tulipRows) {
    addBox(ctx, row.w, row.h * 0.55, 0.017, 'emeraldLt', 0, 0.012, row.z);
    addBox(ctx, row.w * 0.96, row.h * 0.55, 0.013, row.mat, 0, 0.012 + row.h * 0.50, row.z);
  }

  if (hi) {
    for (const row of tulipRows) {
      for (const side of [-1, 1]) {
        addBox(ctx, 0.004, row.h + 0.001, 0.014, 'emerald', side * row.w * 0.28, 0.012, row.z);
      }
    }
  }

  // Charming Dutch brick & terracotta garden pavilion overlooking the blooming fields
  addBox(ctx, 0.052, 0.044, 0.038, 'brick', 0.054, 0.014, -0.066, 0, -0.24, 0);
  addGableRoof(ctx, 0.058, 0.044, 0.026, 'terracotta', 0.054, 0.058, -0.066, -0.24);
  addBox(ctx, 0.032, 0.016, 0.041, 'windowAmber', 0.054, 0.030, -0.066, 0, -0.24, 0);
  addTree(ctx, 'deciduous', -0.088, 0.012, -0.058, 0.95);
  addTree(ctx, 'cypress',    0.104, 0.012, -0.028, 0.90);
  addTree(ctx, 'deciduous', -0.098, 0.012,  0.018, 0.82);
  addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0.022, 0.024, 0.070);
}

const hills = [
  { steps: 5, rise: 0.023, drift: 0.018, depth: 0.91, lobes: 3 },
  { steps: 4, rise: 0.028, drift: -0.044, depth: 0.82, lobes: 2 },
  { steps: 6, rise: 0.024, drift: 0.006, depth: 0.96, lobes: 4 },
  { steps: 3, rise: 0.023, drift: 0.036, depth: 0.79, lobes: 3 },
  { steps: 7, rise: 0.023, drift: -0.026, depth: 1, lobes: 5 },
  { steps: 5, rise: 0.018, drift: -0.018, depth: 0.74, lobes: 4 }
];

// The same contour seats the walls, fields and curved rows of crops.
function contour(form, a) {
  const { depth, lobes } = hills[form];
  const span = 1 + 0.082 * Math.cos(a * lobes + form) + 0.042 * Math.sin(a * 3);
  return [span * Math.sin(a), depth * span * Math.cos(a)];
}

function bench(ctx, form, x, y, z, radius, height, mat) {
  const n = ctx.hi ? 36 : 18;
  attachMesh(ctx, `bench_${form}_${n}`, () => {
    const vertices = [];
    for (let i = 0; i < n; i++) {
      const [ax, az] = contour(form, TWO_PI * i / n);
      const [bx, bz] = contour(form, TWO_PI * (i + 1) / n);
      vertices.push(0, 1, 0, ax, 1, az, bx, 1, bz,
        ax, 0, az, bx, 0, bz, ax, 1, az, ax, 1, az, bx, 0, bz, bx, 1, bz);
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
    geo.computeVertexNormals();
    return geo;
  }, mat, x, y, z, 0, 0, 0, radius, height, radius);
}

function farmhouse(ctx, rice, x, y, z, yaw) {
  const h = rice ? 0.026 : 0.034;
  addBox(ctx, 0.046, h, 0.032, rice ? 'woodWarm' : 'marbleWarm', x, y, z, 0, yaw);
  addGableRoof(ctx, 0.054, 0.042, 0.021, rice ? 'savannaGrass' : 'terracotta', x, y + h, z, yaw);
  addBox(ctx, 0.023, 0.012, 0.034, 'windowAmber', x, y + 0.01, z, 0, yaw);
  if (!rice) addBox(ctx, 0.008, 0.018, 0.008, 'travertine', x + 0.014, y + h + 0.008, z - 0.006, 0, yaw);
  addSphere(ctx, 0.005, 6, 4, 'lanternWarm', x - 0.018, y + 0.005, z + 0.022);
}

export function terracedHills(ctx, { biome, country, landmark, form = 0,
  variant = getTerracedHillsVariant({ biome, country, landmark }) } = {}) {
  if (variant === 'tulip') return tulipFields(ctx);
  const rice = variant === 'rice';
  const { steps, rise, drift } = hills[form];
  const side = Math.sign(drift);
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 28 : 16, rice ? 'forestDark' : 'olive');
  // Low companion hills border the longer slopes.
  if (form % 2) {
    addDome(ctx, 0.075, 1.18, ctx.hi ? 14 : 8, 5, 'olive', -side * 0.052, 0.009, -0.054);
    addTree(ctx, rice ? 'palm' : 'cypress', -side * 0.063, 0.089, -0.061, 1.14);
  }
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const r = 0.129 - 0.078 * t;
    const x = drift * t, z = 0.003 - 0.058 * t, y = 0.012 + i * rise;
    const soil = rice ? 'cocoaHillLt' : 'limestone';
    const crop = rice ? (i % 2 ? 'saltMirror' : 'turquoise') : ['olive', 'savannaGrass', 'emeraldLt'][i % 3];
    bench(ctx, form, x, y, z, r, rise, i % 2 ? soil : 'travertine');
    bench(ctx, form, x, y + rise - 0.001, z, r - 0.004, 0.004, crop);
    const top = y + rise + 0.002;
    if (i === steps - 1) {
      if (rice) addDome(ctx, 0.041, 0.96, ctx.hi ? 12 : 8, 5, 'emerald', x - 0.016, top - 0.014, z - 0.027);
      farmhouse(ctx, rice, x, top, z + 0.006, -side * 0.24);
      addTree(ctx, rice ? 'palm' : 'cypress', x + 0.035, top, z - 0.012, 0.86);
      continue;
    }
    const path = a => {
      const [dx, dz] = contour(form, a);
      return [x + (r - 0.01) * dx, top + 0.003, z + (r - 0.01) * dz];
    };
    const spans = ctx.hi ? 14 : 8;
    for (let j = 0; j < spans; j++) {
      const a = 2.32 * j / spans - 1.16;
      const start = path(a), end = path(a + 2.32 / spans);
      addStrut(ctx, start, end, 0.007, 0.007, (i + j) % 3 ? 'emerald' : 'forestDark');
      if (!rice && ctx.hi && j % 3 === 0) addCyl(ctx, 0.0016, 0.002, 0.014, 4, 'woodWarm', start[0], top, start[2]);
    }
    const [tx, , tz] = path((i % 2 ? 1 : -1) * 1.23);
    addTree(ctx, rice ? 'palm' : 'cypress', tx, top, tz, i % 2 ? 0.76 : 0.99);
  }
}

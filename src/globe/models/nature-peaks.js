import { alpineSite } from './alpine-sites.js';
import { valleyScene } from './valley-scenes.js';
import { TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addAlpineMassifPeak, addGableRoof, addTree } from './primitives.js';
import { getAlpinePeakVariant, getGlacierFjordVariant } from './variants.js';
import { addSurf, addRelief, terrainStrips } from './nature-relief.js';

export function glacierFjord(ctx, { biome, country, landmark, variant = getGlacierFjordVariant({ biome, country, landmark }) } = {}) {
  const hi = ctx.hi;
  if (variant === 'tundra') {
    addCyl(ctx, 0.146, 0.15, 0.012, hi ? 24 : 14, 'snow');
    addCyl(ctx, 0.056, 0.06, 0.003, 12, 'iceBlue', -0.016, 0.012, 0.039).scale.x = 1.54;
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.042, z = -0.057 + i * i * 0.008;
      addRelief(ctx, 'snowy', x, z, 0.051, 0.087 + 0.029 * Math.cos(i * 3), i * 0.3, 'iceBlue', 'snow');
      addTree(ctx, 'snowPine', x, 0.022, z + 0.049, 0.89 + 0.18 * Math.sin(i));
    }
    return;
  }

  if (variant === 'alpine') {
    // 1. Warm Granite-and-Emerald Alpine Valley Base (ZERO oceanDeep sea water!)
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'granite', 0, 0, 0);
    addDome(ctx, 0.072, 0.22, hi ? 12 : 8, 4, 'olive',   -0.068, 0.008, 0.056);
    addDome(ctx, 0.068, 0.22, hi ? 12 : 8, 4, 'emerald',  0.070, 0.008, 0.052);
    addDome(ctx, 0.048, 0.16, hi ? 10 : 6, 4, 'olive',    0.004, 0.008, 0.098);

    // 2. Towering Jagged Snow-Mantled Alpine Tri-Peak Massif (Eiger / Mönch / Jungfrau-inspired crest!)
    addAlpineMassifPeak(ctx, 0.072, 0.268, 5,  0.22, 'granite',   0.66, -0.006, 0.010, -0.060,  0.16);
    addAlpineMassifPeak(ctx, 0.062, 0.242, 4, -0.22, 'basalt',    0.56, -0.066, 0.010, -0.026, -0.40);
    addAlpineMassifPeak(ctx, 0.060, 0.226, 4,  0.20, 'graniteLt', 0.64,  0.066, 0.010, -0.024,  0.52);

    // Upper Konkordiaplatz snowfield névé basin uniting the tri-peak glacial cirque
    addDome(ctx, 0.050, 0.78, hi ? 12 : 8, 5, 'snow',     0.000, 0.056, -0.048);
    addDome(ctx, 0.042, 0.64, hi ? 10 : 6, 4, 'iceBlue', -0.014, 0.044, -0.030);

    // 3. Sweeping S-Curved Crevassed Valley Glacier Tongue (Aletsch Glacier) with Dark Medial Moraine Ribbon!
    const flowSegs = [
      // [x, y, z, w, h, d, pitch, yaw]
      [-0.006, 0.046, -0.028, 0.058, 0.032, 0.036, 0.44,  0.14],
      [ 0.004, 0.033, -0.002, 0.052, 0.026, 0.034, 0.34, -0.10],
      [ 0.010, 0.022,  0.022, 0.046, 0.020, 0.032, 0.24, -0.16],
      [ 0.004, 0.014,  0.045, 0.038, 0.016, 0.028, 0.16,  0.10]
    ];
    for (let i = 0; i < flowSegs.length; i++) {
      const [gx, gy, gz, gw, gh, gd, gp, gyaw] = flowSegs[i];
      // Luminous glacial ice core
      addBox(ctx, gw, gh, gd, 'iceBlue', gx, gy, gz, gp, gyaw, 0);
      // Fresh upper snow névé mantle thinning toward the lower ablation snout
      if (i < 3) {
        addBox(ctx, gw * 0.92, 0.007, gd * 0.94, 'snow', gx, gy + gh * 0.88, gz - 0.002, gp, gyaw, 0);
      }
      // Signature transverse glacial crevasse ribs & serac shadow bands
      addBox(ctx, gw * 0.96, 0.0055, 0.0055, 'glacierDeep', gx, gy + gh * 0.72, gz + gd * 0.18, gp, gyaw + 0.14, 0);
      if (hi) {
        addBox(ctx, gw * 0.86, 0.0050, 0.0048, 'glacierDeep', gx, gy + gh * 0.80, gz - gd * 0.14, gp, gyaw - 0.12, 0);
      }
      // Signature Aletsch dark granite medial moraine ribbon curving cleanly down the glacier centerline!
      addBox(ctx, 0.0055, 0.0045, gd * 0.96, 'basalt', gx - 0.004, gy + gh * 0.96, gz, gp, gyaw, 0);
    }
    // Sculpted beveled glacier snout terminus & dark ice-cave portal at the moraine toe
    addCone(ctx, 0.020, 0.026, 5, 'iceBlue',     0.002, 0.012, 0.056, 0.30, 0.2, 0);
    addCone(ctx, 0.014, 0.022, 5, 'glacierDeep', -0.010, 0.012, 0.054, 0.22, 0.7, -0.14);
    addBox(ctx,  0.012, 0.010, 0.008, 'archShadow', 0.002, 0.012, 0.062);

    // 4. Grey Granite Lateral & Terminal Moraine Ridges framing the U-shaped Glacial Valley
    const lateralMoraines = [
      // Left lateral moraine wall
      [-0.044, 0.028, -0.004, 'granite',   1.25, 0.78, 1.85],
      [-0.036, 0.022,  0.026, 'graniteLt', 1.15, 0.68, 1.70],
      [-0.028, 0.018,  0.052, 'granite',   1.10, 0.56, 1.45],
      // Right lateral moraine wall
      [ 0.046, 0.028, -0.006, 'graniteLt', 1.25, 0.76, 1.80],
      [ 0.042, 0.022,  0.024, 'granite',   1.15, 0.64, 1.65],
      [ 0.032, 0.018,  0.050, 'graniteLt', 1.08, 0.54, 1.40]
    ];
    for (const [mx, my, mz, mm, sx, sy, sz] of lateralMoraines) {
      addPoly(ctx, 'dodeca', 0.016, mm, mx, my, mz, sx, sy, sz);
    }
    // Terminal moraine scree boulders around the snout toe
    addPoly(ctx, 'icosa',  0.013, 'granite',   -0.022, 0.015, 0.072, 1.35, 0.52, 1.15);
    addPoly(ctx, 'dodeca', 0.012, 'basalt',     0.024, 0.015, 0.070, 1.25, 0.48, 1.10);
    addPoly(ctx, 'icosa',  0.010, 'graniteLt', -0.016, 0.014, 0.094, 1.20, 0.45, 1.05);

    // 5. Tiny Rocky Braided Glacial Meltwater Brook emerging from the snout (turquoise + white foam — ZERO oceanDeep!)
    addBox(ctx, 0.015, 0.0045, 0.034, 'turquoise',  0.002, 0.011, 0.078, 0,  0.14, 0);
    addBox(ctx, 0.013, 0.0045, 0.036, 'turquoise', -0.004, 0.011, 0.106, 0, -0.18, 0);
    if (hi) {
      addBox(ctx, 0.007, 0.0042, 0.028, 'turquoise',  0.010, 0.011, 0.102, 0,  0.22, 0);
      addBox(ctx, 0.005, 0.0022, 0.018, 'waterFoam',  0.001, 0.015, 0.082, 0,  0.14, 0);
      addBox(ctx, 0.004, 0.0022, 0.016, 'waterFoam', -0.005, 0.015, 0.110, 0, -0.18, 0);
    }

    // 6. Alpine Meadow Conifers & Cozy High-Valley Timber Refuge Hut (warm night glow!)
    addTree(ctx, 'snowPine', -0.086, 0.014, 0.060, 0.88);
    addTree(ctx, 'pine',     -0.062, 0.014, 0.086, 0.82);
    addTree(ctx, 'snowPine',  0.084, 0.014, 0.058, 0.86);
    if (hi) {
      addTree(ctx, 'pine',    0.056, 0.014, 0.088, 0.78);
      addTree(ctx, 'pine',   -0.098, 0.014, 0.026, 0.76);
    }
    addBox(ctx, 0.020, 0.013, 0.016, 'woodWarm',    0.054, 0.018, 0.044, 0, -0.24, 0);
    addGableRoof(ctx, 0.024, 0.020, 0.011, 'slateRoof', 0.054, 0.031, 0.044, -0.24);
    addBox(ctx, 0.009, 0.007, 0.018, 'windowAmber', 0.054, 0.022, 0.044, 0, -0.24, 0);
    return;
  }

  // Default 'fjord': Deep Arctic-indigo fjord waters + calving sea-glacier + floating icebergs
  addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'oceanDeep', 0, 0, 0);
  // Glacial horns and steep banks flank a broken ice front.
  addAlpineMassifPeak(ctx, 0.062, 0.254, 5, 0.18, 'basalt', 0.58, -0.068, 0.01, -0.04, 0.36);
  addAlpineMassifPeak(ctx, 0.058, 0.216, 4, -0.16, 'granite', 0.64, 0.072, 0.01, -0.032, -0.2);
  for (const side of [-1, 1]) {
    addPoly(ctx, 'dodeca', 0.036, 'granite', side * 0.078, 0.058, 0.006, 1, 1.6, 1.46);
    addPoly(ctx, 'icosa', 0.028, 'basalt', side * 0.084, 0.028, 0.05, 0.9, 1, 1.3);
  }
  addPoly(ctx, 'dodeca', 0.066, 'glacierDeep', 0, 0.076, -0.05, 0.94, 1.18, 1.24);
  addPoly(ctx, 'icosa', 0.058, 'snow', 0, 0.11, -0.054, 1.06, 0.84, 1.3);
  const count = hi ? 11 : 7;
  for (let i = 0; i < count; i++) {
    const t = 2 * i / (count - 1) - 1;
    const z = 0.03 - 0.012 * t * t + 0.004 * Math.sin(i * 4);
    const h = 0.071 + 0.013 * Math.cos(i * 2.3);
    const r = 0.084 / count;
    addCyl(ctx, r * 0.8, r, h, 5, i % 3 ? 'iceBlue' : 'glacierDeep',
      t * 0.046, 0.012, z, -0.16, 0, t * 0.07).scale.z = 2;
    addPoly(ctx, 'icosa', r, 'snow', t * 0.042, h + 0.011, z - 0.012, 1, 0.62, 1.6);
  }
  addSurf(ctx, 0, -0.018, 0.08, 0.99, 1.25);
  addPoly(ctx, 'icosa', 0.020, 'snow',       -0.038, 0.020,  0.084, 1.35, 0.62, 1.0);
  addPoly(ctx, 'icosa', 0.018, 'iceBlue',     0.036, 0.018,  0.088, 1.25, 0.56, 0.95);
  addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.024, 0.074);
}

// Summit positions and relative prominence. The same ridgeline can carry
// broken snowfields, desert rock or a wooded tableland.
const ranges = [
  [[-0.012, -0.026, 0.098, 1], [0.064, 0.008, 0.068, 0.68], [-0.072, 0.018, 0.064, 0.54]],
  [[-0.048, -0.028, 0.084, 0.98], [0.053, -0.018, 0.081, 0.95]],
  [[0, -0.014, 0.126, 0.94]],
  [[0.053, -0.022, 0.076, 0.82], [-0.017, -0.054, 0.073, 0.62], [-0.071, -0.005, 0.058, 0.44]],
  [[-0.067, -0.032, 0.054, 0.76], [-0.013, -0.069, 0.064, 1.05], [0.052, -0.032, 0.071, 0.92], [-0.024, 0.011, 0.066, 0.47]],
  [[-0.042, -0.022, 0.092, 0.94], [0.056, 0.008, 0.073, 0.41]]
];

function addRange(ctx, form, kind, elevation, colors) {
  ranges[form].forEach(([x, z, radius, prominence], index) => {
    const yaw = [0.18, -0.5, 0.62, -0.35][index];
    const materials = colors[index % colors.length];
    const h = elevation * prominence;
    addRelief(ctx, kind, x, z, radius, h, yaw, ...materials, x > 0 ? 1 : -1);
  });
}

export function alpinePeak(ctx, { biome, country, landmark, form = 0, variant = getAlpinePeakVariant({ biome, country, landmark }) } = {}) {
  if (alpineSite(ctx, landmark?.name) || valleyScene(ctx, variant)) return;
  const hi = ctx.hi;

  if (variant === 'highland') {
    addCyl(ctx, 0.145, 0.15, 0.013, hi ? 24 : 14, 'olive');
    const landforms = [
      [['mesa', 0, -0.019, 0.113, 0.14]],
      [['rolling', -0.049, -0.03, 0.076, 0.105], ['rolling', 0.043, -0.023, 0.081, 0.076],
        ['dome', -0.077, 0.018, 0.036, 0.118], ['dome', 0.017, -0.036, 0.032, 0.149]],
      [['dome', -0.007, -0.014, 0.118, 0.212]],
      [['mesa', -0.028, -0.02, 0.098, 0.229], ['mesa', 0.058, -0.031, 0.063, 0.174]],
      [['rolling', -0.063, 0.006, 0.068, 0.076], ['rolling', 0, -0.046, 0.088, 0.128],
        ['rolling', 0.065, 0.017, 0.064, 0.095]],
      [['mesa', -0.077, 0, 0.055, 0.183], ['mesa', -0.034, -0.057, 0.056, 0.21],
        ['mesa', 0.03, -0.067, 0.058, 0.201], ['mesa', 0.078, -0.008, 0.05, 0.153]]
    ];
    landforms[form].forEach(([kind, x, z, r, h], i) => {
      const rock = kind === 'rolling' ? 'olive' : i % 2 ? 'basalt' : 'granite';
      const cap = kind === 'dome' ? 'graniteLt' : kind === 'rolling' ? 'emeraldLt' : 'olive';
      addRelief(ctx, kind, x, z, r, h, i * 0.57, rock, cap);
    });
    if (form === 1 || form === 4) {
      addCyl(ctx, 0.054, 0.058, 0.004, 12, 'turquoise', 0.006, 0.011, 0.079, 0, -0.4).scale.z = 0.44;
    }
    for (const side of [-1, 1]) {
      addPoly(ctx, 'icosa', 0.033, 'olive', 0.07 * side, 0.012, 0.066, 1.45, 0.47, 1.13);
      addPoly(ctx, 'dodeca', 0.015, 'graniteLt', 0.052 * side, 0.022, 0.081, 1, 0.94, 1.32);
    }
    return;
  }
  if (variant === 'arid') {
    // Sun-baked Saharan / Namib / Sinai sandy wadi floor + ochre strata ledges
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
    addDome(ctx, 0.072, 0.24, hi ? 12 : 7, 4, 'sandstone', -0.056, 0.010,  0.052);
    addDome(ctx, 0.064, 0.22, hi ? 12 : 7, 4, 'sandLight',  0.062, 0.010,  0.048);

    addRange(ctx, form, 'arid', 0.254, [
      ['terracotta', 'roseStone'], ['roseStone', 'sandstone'], ['terracotta', 'sandstone']
    ]);

    // Desert sandstone boulders scattered across the dry sandy wadi
    addPoly(ctx, 'dodeca', 0.020, 'roseStone', -0.080, 0.018,  0.068, 1.35, 0.65, 1.15);
    addPoly(ctx, 'icosa',  0.017, 'terracotta', 0.078, 0.016,  0.062, 1.25, 0.58, 1.10);
    addPoly(ctx, 'dodeca', 0.014, 'sandstone', -0.036, 0.015,  0.092, 1.20, 0.55, 1.05);

    // Sparse scrub along the dry wash.
    addPoly(ctx, 'icosa', 0.011, 'olive', -0.014, 0.015, 0.084, 1.25, 0.55, 1.15);
    addPoly(ctx, 'icosa', 0.009, 'olive',  0.004, 0.014, 0.098, 1.20, 0.50, 1.10);
    return;
  }

  if (variant === 'tropical') {
    // Lush verdant tropical island / rainforest mountain base + shallow turquoise stream cove
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.050, 0.052, 0.004, hi ? 16 : 10, 'turquoise', 0.024, 0.010, 0.078);
    addDome(ctx, 0.074, 0.34, hi ? 12 : 8, 4, 'emeraldLt',  -0.062, 0.010, 0.044);
    addDome(ctx, 0.066, 0.30, hi ? 12 : 8, 4, 'forestDark',  0.066, 0.010, 0.036);

    addRange(ctx, form, 'tropical', 0.272, [
      ['granite', 'emerald'], ['forestDark', 'emeraldLt'], ['graniteLt', 'forestDark']
    ]);

    // Tropical rainforest palms & lush broadleaf canopy trees around the emerald foothills
    addTree(ctx, 'palm',     -0.078, 0.012,  0.072, 1.15);
    addTree(ctx, 'tropical', -0.040, 0.012,  0.090, 1.05);
    addTree(ctx, 'palm',      0.080, 0.012,  0.060, 1.10);
    addTree(ctx, 'tropical', -0.096, 0.012,  0.024, 0.95);
    if (hi) {
      addTree(ctx, 'tropical', 0.088, 0.012, -0.026, 0.92);
      addPoly(ctx, 'icosa', 0.009, 'coralPink', -0.018, 0.020, 0.094, 1.2, 0.7, 1.2);
    }
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.012, 0.018, 0.082);
    return;
  }

  // Default 'snowy': Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
  addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'olive', 0, 0, 0);
  addCyl(ctx, 0.056, 0.058, 0.005, hi ? 16 : 10, 'turquoise', 0.018, 0.010, 0.074);
  addTorus(ctx, 0.056, 0.0032, 4, hi ? 16 : 10, 'iceBlue', 0.018, 0.014, 0.074, HALF_PI, 0, 0);

  addRange(ctx, form, 'snowy', 0.306, [
    ['granite', 'snow'], ['basalt', 'snow'], ['graniteLt', 'snow']
  ]);

  // Sculpted glacial ice tongue winding down the saddle into the turquoise tarn
  addBox(ctx, 0.024, 0.014, 0.068, 'iceBlue', 0.024, 0.026, 0.034, 0.42, -0.18, 0);

  for (const [x, z, r] of [[-0.038, 0.068, 0.019], [0.06, 0.08, 0.016], [0.054, 0.106, 0.011]]) {
    addPoly(ctx, 'dodeca', r, 'graniteLt', x, 0.017, z, 1, 0.65, 1.24);
  }
  if (hi) addSurf(ctx, 0.018, 0.074, 0.042, 0.98, 1.2);

  // Alpine snow-dusted foothill pines + cozy timber mountain chalet refuge
  addTree(ctx, 'snowPine', -0.076, 0.012,  0.074, 0.95);
  addTree(ctx, 'pine',     -0.046, 0.012,  0.094, 0.88);
  addTree(ctx, 'snowPine',  0.080, 0.012,  0.062, 0.90);
  if (hi) {
    addTree(ctx, 'pine',   -0.094, 0.012,  0.032, 0.82);
  }
  // Timber alpine refuge cabin beside the glacial tarn
  addBox(ctx, 0.022, 0.014, 0.018, 'woodWarm',    -0.024, 0.012, 0.084);
  addGableRoof(ctx, 0.026, 0.022, 0.012, 'slateRoof', -0.024, 0.026, 0.084, 0);
  addBox(ctx, 0.010, 0.008, 0.020, 'windowAmber', -0.024, 0.016, 0.084);
}

// Walk the ridgelines over the rim and down into a recessed crater. The
// broken lip on the near side reveals the floor from an oblique approach.
function volcanicVent(ctx, form, x, z, radius, h, mouth, apron, floor) {
  const n = ctx.hi ? 36 : 18;
  const strips = terrainStrips(ctx, ['vent',n,form,x,z,radius,h,mouth,apron,floor].join('_'));
  const broad = mouth > 0.4;
  const drift = [0.014, -0.012, 0.01, 0, -0.008, 0.013][form];
  let last;
  for (let i = 0; i <= n; i++) {
    const a = TWO_PI*(i%n)/n;
    const rib = 0.062*Math.cos(7*a+form) + 0.044*Math.sin(11*a);
    const notch = Math.max(0,Math.cos(a-1.4-form*0.11)) ** 4;
    const erosion = form === 3 ? 0.16 : 1;
    const rim = 1 + erosion*(rib + 0.07*Math.cos(3*a) - 0.29*notch);
    function point(r, rise, bend = 0) {
      const w = radius*r*(1 + erosion*rib);
      return [x+w*Math.cos(a+bend)+drift*rise, 0.011+h*rise, z+w*Math.sin(a+bend)*0.89];
    }
    const row = [point(1,0), point(0.82+mouth*0.14,0.13+rib*erosion,0.054),
      point(0.48+mouth*0.45,0.44+rib*erosion,0.018),
      point(mouth+0.12,0.79*rim), point(mouth,rim), point(mouth*0.84,rim-0.055),
      point(mouth*0.68,broad ? 0.28 : 0.54)];
    strips.join(last,row,[apron, broad ? apron : 'volcanicAsh', 'volcanicAsh',
      i%5 ? 'basalt' : 'granite', 'granite', 'basalt']);
    last = row;
  }
  strips.finish();
  const level = broad ? 0.33 : 0.61;
  const r = radius*mouth*0.84;
  const bed = addCyl(ctx,r,r,0.006,n,floor,x+drift*level,0.005+h*level,z);
  bed.scale.z = 0.89;
}

export function volcanoPeak(ctx, { biome, variant, form = 0 } = {}) {
  const hi = ctx.hi;
  const isMed = biome === 'mediterranean';
  const isTrop = biome === 'tropical' || biome === 'island';
  const isCold = biome === 'alpine' || biome === 'arctic';
  const isDesert = biome === 'desert';
  const baseMat = isTrop ? 'emerald' : (isCold ? 'snow' : (isDesert ? 'sandstone' : 'olive'));
  const skirtMat = isTrop ? 'emeraldLt' : (isCold ? 'snow' : (isDesert ? 'terracotta' : 'olive'));

  if (variant === 'caldera') {
    addCyl(ctx, 0.144, 0.15, 0.012, hi ? 24 : 12, baseMat, 0, 0, 0);
    const grass = form === 1, ice = form === 3;
    const shore = grass ? 'savannaGrass' : ice ? 'snow' : 'emerald';
    const h = grass ? 0.065 : ice ? 0.14 : 0.101;
    volcanicVent(ctx,form,0,0,0.137,h,0.68,shore,grass ? 'savannaGrass' : 'turquoise');
    const y = 0.011+h*0.33;
    if (grass) {
      addCyl(ctx,0.024,0.024,0.002,16,'turquoise',-0.021,y,0.006).scale.z = 0.61;
      for (let i = -1; i <= 1; i++) addTree(ctx,'broadleaf',0.02+i*0.012,y,-0.026,0.21);
    } else if (form === 2) {
      // The narrow causeway separating the two Sete Cidades basins.
      addBox(ctx,0.005,0.005,0.125,'limestone',0.014,y-0.002,0,0,0.19);
      addCyl(ctx,0.029,0.029,0.002,16,'emeraldLt',0.036,y,-0.007).scale.z = 1.25;
    } else if (form === 4) {
      for (const s of [-1,1]) addRelief(ctx,'cone',s*0.051,-0.061,0.053,0.167+s*0.024,0.1*s,'emerald','granite');
    } else if (!ice) {
      for (let i = 0; i < 8; i++) addTree(ctx,'tropical',0.10*Math.cos(i),0.037,0.088*Math.sin(i),0.73);
    }
    return;
  }

  if (variant === 'quiet') {
    addCyl(ctx, 0.145, 0.15, 0.013, hi ? 24 : 14, baseMat);
    if (form === 5) {
      volcanicVent(ctx,form,-0.052,-0.009,0.083,0.214,0.13,skirtMat,'basalt');
      volcanicVent(ctx,form,0.06,0.008,0.073,0.135,0.28,baseMat,'emerald');
    } else if (form === 1 || form === 0) {
      volcanicVent(ctx,form,0,0,0.132,form ? 0.127 : 0.168,form ? 0.51 : 0.42,
        skirtMat,form ? 'basalt' : 'turquoise');
    } else addRange(ctx, form, 'cone', 0.223, [[skirtMat, 'volcanicAsh'], [baseMat, 'basalt']]);
    for (let i = 0; i < 5; i++) {
      const a = 1.54 + i * 0.38;
      addPoly(ctx, 'icosa', 0.021, i % 2 ? 'basalt' : 'granite',
        0.112 * Math.cos(a), 0.017, 0.109 * Math.sin(a), 1.43, 0.59, 1.07, a);
    }
    return;
  }

  // 1. Biome-colored foothill terrace base
  addCyl(ctx, 0.144, 0.148, 0.012, hi ? 22 : 12, baseMat, 0, 0, 0);

  if (form !== 2) {
    const h = [0.124,0.142,0,0.245,0.211,0.156][form];
    const mouth = [0.58,0.36,0,0.093,0.31,0.41][form];
    const x = form === 1 || form === 5 ? -0.029 : 0;
    volcanicVent(ctx,form,x,-0.006,x ? 0.104 : 0.131,h,mouth,skirtMat,'lavaEmber');
    if (form === 1 || form === 5) {
      volcanicVent(ctx,form,0.067,-0.021,0.061,0.098,0.32,'granite','basalt');
    }
    if (form === 4) addRelief(ctx,'cone',-0.076,-0.049,0.048,0.157,-0.13,'emerald','basalt');
    if (form === 3) {
      addStrut(ctx,[0.012,0.249,0],[0.038,0.177,0.017],0.004,0.002,'lavaEmber');
    }
    if (isTrop) for (const side of [-1,1]) {
      addTree(ctx,'tropical',side*0.086,0.012,0.075,0.74);
      addTree(ctx,'palm',side*0.069,0.012,0.092,0.65);
    }
    return;
  }

  // 2. Tall sharply sculptural stratovolcano (h=0.255, rBot=0.132, rTop=0.028)
  //    in lighter warm volcanic charcoal-slate (NEVER a flat black blob!)
  const segs = hi ? 22 : 14;
  addVolcanoCone(ctx, 0.132, 0.028, 0.255, segs, 'volcanicAsh', 0, 0.010, 0);
  // Lush biome-colored lower foothill skirt hugging the volcano base
  addVolcanoCone(ctx, 0.136, 0.076, 0.088, segs, skirtMat, 0, 0.010, 0);

  // 3. Sculpted radial volcanic lava ribs / buttress ridges catching directional light from every angle
  const ribCount = hi ? 6 : 5;
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * TWO_PI + 0.28;
    const pTop = [Math.cos(a) * 0.040, 0.228, Math.sin(a) * 0.040];
    const pMid = [Math.cos(a) * 0.078, 0.132, Math.sin(a) * 0.078];
    const pBot = [Math.cos(a) * 0.118, 0.042, Math.sin(a) * 0.118];
    const ribMat = i % 2 === 0 ? 'granite' : 'volcanicAsh';
    addStrut(ctx, pTop, pMid, 0.015, 0.014, ribMat);
    addStrut(ctx, pMid, pBot, 0.021, 0.018, ribMat);
  }

  if (hi) {
    // Small scree fans mark the toes of the ridges.
    for (let i = 0; i < ribCount; i++) {
      const a = i * TWO_PI / ribCount + 0.28;
      addPoly(ctx, 'icosa', 0.014, i % 2 ? 'volcanicAsh' : 'basalt',
        0.125 * Math.cos(a), 0.02, 0.125 * Math.sin(a), 1.34, 0.7, 1, -a);
    }
  }

  // 4. Flanking parasitic cinder cone (classic Mount Etna side crater!)
  addVolcanoCone(ctx, 0.048, 0.012, 0.098, hi ? 14 : 9, 'granite', 0.068, 0.010, 0.044);
  addCyl(ctx, 0.010, 0.008, 0.008, 8, 'lavaEmber', 0.068, 0.104, 0.044);

  // 5. Biome-specific foothills (Mediterranean cypress/olive for Etna, palms for tropical, snow pines for alpine)
  if (isMed) {
    addTree(ctx, 'cypress', -0.092, 0.012,  0.062, 0.92);
    addTree(ctx, 'cypress', -0.066, 0.012,  0.094, 0.84);
    addTree(ctx, 'cypress',  0.022, 0.012,  0.106, 0.86);
    addTree(ctx, 'cypress', -0.108, 0.012, -0.024, 0.82);
    if (hi) {
      // Tiny Sicilian sunlit hillside stone house accent on Etna's olive slope
      addBox(ctx, 0.018, 0.013, 0.014, 'travertineLt', -0.042, 0.012, 0.104, 0, 0.35, 0);
      addGableRoof(ctx, 0.020, 0.016, 0.008, 'terracotta', -0.042, 0.025, 0.104, 0.35);
    }
  } else if (isTrop) {
    addTree(ctx, 'tropical', -0.086, 0.012,  0.064, 1.15);
    addTree(ctx, 'palm',     -0.042, 0.012,  0.094, 1.10);
    addTree(ctx, 'tropical',  0.024, 0.012,  0.104, 1.05);
    addTree(ctx, 'palm',     -0.104, 0.012, -0.028, 1.05);
  } else if (isCold) {
    addTree(ctx, 'snowPine', -0.088, 0.012,  0.062, 0.92);
    addTree(ctx, 'snowPine',  0.020, 0.012,  0.102, 0.86);
    addTree(ctx, 'snowPine', -0.102, 0.012, -0.024, 0.86);
  } else if (isDesert) {
    addPoly(ctx, 'dodeca', 0.018, 'terracotta', -0.088, 0.018, 0.064, 1.3, 0.6, 1.1);
    addPoly(ctx, 'icosa',  0.016, 'sandstone',   0.016, 0.016, 0.104, 1.2, 0.5, 1.2);
  } else {
    addTree(ctx, 'pine', -0.088, 0.012,  0.062, 0.92);
    addTree(ctx, 'pine',  0.018, 0.012,  0.104, 0.86);
    addTree(ctx, 'pine', -0.102, 0.012, -0.024, 0.86);
  }

  // 6. Bright glowing molten-orange caldera rim + incandescent magma core
  addTorus(ctx, 0.025, 0.0068, 5, hi ? 16 : 10, 'lavaEmber', 0, 0.264, 0, HALF_PI, 0, 0);
  addCyl(ctx, 0.022, 0.018, 0.012, hi ? 14 : 10, 'torchGold', 0, 0.256, 0);
  addCone(ctx, 0.011, 0.024, 5, 'torchGold', -0.004, 0.264, 0.004, 0.12, 0, -0.08);

  // 7. Twin cascading red-orange lava flow ribbons spilling dramatically down the upper flanks!
  const lavaAngles = [1.85, 0.92];
  const lavaStops = [
    [0.032, 0.261],
    [0.049, 0.219],
    [0.071, 0.168],
    [0.094, 0.118]
  ];
  for (let li = 0; li < lavaAngles.length; li++) {
    const a = lavaAngles[li];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    for (let s = 0; s < lavaStops.length - 1; s++) {
      const [r0, y0] = lavaStops[s];
      const [r1, y1] = lavaStops[s + 1];
      const p0 = [ca * (r0 + 0.003), y0, sa * (r0 + 0.003)];
      const p1 = [ca * (r1 + 0.003), y1, sa * (r1 + 0.003)];
      addStrut(ctx, p0, p1, 0.0125 + s * 0.0022, 0.0085, 'lavaEmber');
      if (s < 2) {
        const g0 = [ca * (r0 + 0.0055), y0 + 0.001, sa * (r0 + 0.0055)];
        const g1 = [ca * (r1 + 0.0055), y1 + 0.001, sa * (r1 + 0.0055)];
        addStrut(ctx, g0, g1, 0.0062, 0.0055, 'torchGold');
      }
    }
  }

  // 8. Three billowing pale-grey/ivory volcanic steam & ash plume puffs floating above the summit!
  addPoly(ctx, 'dodeca', 0.022, 'graniteLt',  0.008, 0.286, -0.004, 1.15, 0.82, 1.05);
  addPoly(ctx, 'dodeca', 0.028, 'marbleWarm', 0.024, 0.308, -0.014, 1.32, 0.78, 1.12);
  addPoly(ctx, 'icosa',  0.032, 'snow',       0.046, 0.328, -0.026, 1.48, 0.72, 1.16);
  // Final lavaEmber flare so merged globe night-glow inherits vibrant molten orange-red!
  addCone(ctx, 0.012, 0.022, 5, 'lavaEmber', 0.006, 0.264, -0.003, -0.10, 0.6, 0.12);
}

// Wooded inlet, open inland sea, rift, ice shelf, cirque and linked tarns.
// The far shore is deliberately low at the mouth of each basin.
const basins = [
  [[-0.074, -0.025, 0.058, 0.165], [-0.017, -0.073, 0.058, 0.116], [0.068, -0.059, 0.051, 0.089]],
  [[-0.09, -0.046, 0.043, 0.071], [-0.04, -0.074, 0.052, 0.106],
    [0.013, -0.076, 0.058, 0.078], [0.065, -0.055, 0.056, 0.119], [0.092, -0.012, 0.037, 0.059]],
  [[-0.078, -0.027, 0.055, 0.115], [-0.083, 0.038, 0.048, 0.08], [0.078, -0.03, 0.056, 0.086]],
  [[-0.045, -0.05, 0.065, 0.113], [-0.084, -0.013, 0.039, 0.087], [-0.018, -0.082, 0.047, 0.057]],
  [[-0.082, -0.033, 0.052, 0.147], [-0.031, -0.057, 0.074, 0.236], [0.042, -0.053, 0.071, 0.186], [0.084, 0, 0.053, 0.093]],
  [[-0.077, -0.022, 0.057, 0.157], [0.004, -0.077, 0.058, 0.193], [0.072, -0.033, 0.058, 0.136]]
];

export function uplandLake(ctx, form) {
  const ice = form === 3, tarns = form === 5;
  const base = ice ? 'glacierDeep' : tarns ? 'olive' : form === 1 ? 'oceanDeep' : 'turquoise';
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 24 : 14, base);
  basins[form].forEach(([x, z, r, h], i) => {
    addRelief(ctx, 'snowy', x, z, r, h, 0.46 * i - 0.2, ice ? 'iceBlue' : i % 2 ? 'basalt' : 'granite',
      form === 0 && i ? 'forestDark' : 'snow', x > 0 ? -1 : 1);
  });
  if (ice) {
    for (let i = 0; i < 11; i++) {
      const x = 0.055 + Math.sin(4 * i) * 0.029, z = (i - 5) * 0.013;
      addCyl(ctx, 0.008, 0.016, 0.043 + 0.024 * Math.cos(i * 4), 5,
        i % 3 ? 'iceBlue' : 'snow', x, 0.011, z, 0.13, i, Math.sin(i) * 0.42);
    }
    for (let i = 0; i < 8; i++) {
      addPoly(ctx, 'icosa', 0.024, 'saltMirror', 0.069 * Math.cos(2 * i), 0.012,
        0.008 + i * 0.013, 1.23, 0.17, 0.68, i);
    }
    return;
  }
  if (tarns) {
    for (const [x,z,r,y] of [[0.029,0.079,0.058,0.022],[-0.034,0.034,0.056,0.039],[0.016,-0.011,0.048,0.061]]) {
      addCyl(ctx, r, r + 0.014, y - 0.01, 11, 'graniteLt', x, 0.01, z).scale.z = 0.71;
      addCyl(ctx, r * 0.87, r * 0.9, 0.002, 12, 'turquoise', x, y, z).scale.z = 0.68;
    }
    return;
  }
  const shores = [
    [[-0.071, 0.036, 0.049], [0.081, -0.003, 0.048], [0.051, 0.069, 0.033]],
    [[-0.08, 0.036, 0.036]],
    [[-0.081, 0.063, 0.037], [0.079, 0.028, 0.047], [0.061, 0.084, 0.027]],
    null,
    [[-0.068, 0.033, 0.044], [0.083, 0.037, 0.04]]
  ];
  for (const [x, z, r] of shores[form]) {
    const bank = addPoly(ctx, 'dodeca', r, 'olive', x, 0.011, z, 1, 0.46, 1.36);
    bank.userData.lakeBank = { x, z, r };
    for (let j = -1; j <= 1; j++) {
      addTree(ctx, 'pine', x + 0.32 * r * j, 0.011 + 0.31 * r, z - 0.55 * r * j,
        (form === 1 ? 0.42 : 0.7) + 0.18 * Math.cos(j * 2));
    }
  }
  addSurf(ctx, form === 0 ? -0.019 : 0.001, 0.031, form === 1 ? 0.072 : 0.047, 0.99, 1.21);
  ctx.group.children.at(-1).userData.lakeRipple = true;
}

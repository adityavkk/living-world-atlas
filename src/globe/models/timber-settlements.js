import { HALF_PI, addBox, addCyl, addCone, addDome, addSphere, addTorus, addPoly, addStrut, addGableRoof, addTree } from './primitives.js';
import { getTimberVillageVariant } from './variants.js';
import { sides } from './architecture-details.js';

export const settlements = {
  // 5. Nomadic Steppe Yurt / Ger & Golden Highlands (Mongolia, Kazakhstan, Kyrgyzstan, Uzbekistan!)
  steppe_yurt(ctx) {
    const hi = ctx.hi;
    // Sweeping sunlit golden-olive Central Asian steppe plateau
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'steppeGrass', 0, 0, 0);
    // Rolling golden Altai/steppe hills framing the horizon
    addDome(ctx, 0.067, 0.72, hi ? 12 : 8, 5, 'olive',      -0.066, 0.010, -0.062);
    addDome(ctx, 0.064, 0.82, hi ? 12 : 8, 5, 'steppeGrass', 0.064, 0.010, -0.068);
    addCone(ctx, 0.054, 0.138, 6, 'graniteLt', 0.008, 0.010, -0.076);
    addCone(ctx, 0.032, 0.080, 6, 'snow',      0.008, 0.072, -0.076);

    // HERO MONGOLIAN / KYRGYZ WHITE FELT YURT (GER)!
    const ySegs = hi ? 18 : 12;
    const gx = -0.012;
    const gz =  0.024;
    // White circular felt drum wall + decorative crimson & gold woven lattice belt bands!
    addCyl(ctx, 0.068, 0.070, 0.064, ySegs, 'whitewash', gx, 0.014, gz);
    addCyl(ctx, 0.071, 0.071, 0.009, ySegs, 'crimson',   gx, 0.042, gz);
    addCyl(ctx, 0.0705, 0.0705, 0.006, ySegs, 'gold',    gx, 0.072, gz);
    // Sloped conical felt roof + carved wooden TOONO crown smoke-ring!
    addCone(ctx, 0.073, 0.056, ySegs, 'marbleWarm', gx, 0.076, gz);
    addCyl(ctx, 0.016, 0.018, 0.014, ySegs, 'vermilion', gx, 0.124, gz);
    addTorus(ctx, 0.016, 0.003, 4, ySegs, 'gold', gx, 0.138, gz, HALF_PI, 0, 0);
    // Painted orange-vermilion wooden yurt doorway & warm hearth glow!
    addBox(ctx, 0.022, 0.046, 0.012, 'vermilion',   gx, 0.014, gz + 0.066);
    addBox(ctx, 0.014, 0.032, 0.014, 'windowAmber', gx, 0.020, gz + 0.068);

    // Radial roof ropes terminate at the timber smoke ring.
    const ropes = hi ? 14 : 7;
    for (let i = 0; i < ropes; i++) {
      const a = i * 2 * Math.PI / ropes;
      const point = (r, y) => [gx + r * Math.sin(a), y, gz + r * Math.cos(a)];
      addStrut(ctx, point(0.073, 0.077), point(0.016, 0.122), 0.003, 0.003, 'woodWarm');
      if (hi && i) addStrut(ctx, point(0.070, 0.015), point(0.069, 0.076), 0.002, 0.002, 'adobe');
    }
    addBox(ctx, 0.034, 0.006, 0.017, 'woodDark', gx, 0.060, gz + 0.068);
    addBox(ctx, 0.034, 0.004, 0.033, 'crimson', gx, 0.014, gz + 0.091);

    // Companion smaller family yurt beside it + wooden hitching post with fluttering steppe banner!
    addCyl(ctx, 0.036, 0.038, 0.036, 12, 'whitewash', 0.089, 0.014, 0.059);
    addCyl(ctx, 0.039, 0.039, 0.006, 12, 'cobalt',    0.089, 0.030, 0.059);
    addCone(ctx, 0.040, 0.032, 12, 'marbleWarm',      0.089, 0.050, 0.059);
    addCyl(ctx, 0.003, 0.004, 0.098, 5, 'woodWarm',  -0.088, 0.014, 0.048);
    addBox(ctx, 0.024, 0.012, 0.003, 'cobalt',       -0.076, 0.096, 0.048);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', gx + 0.026, 0.024, gz + 0.072);
  },

  // 28. Biome-Aware Traditional Wooden Wharf, Arctic Cabin & Ceremonial Island Village
  //     - 'nordic_wharf':   Colorful steep-gabled Nordic/Hanseatic wooden houses along a timber harbor quay (Bryggen, L'Anse aux Meadows, Rauma, Nyhavn!)
  //     - 'arctic_cabin':   Snow-mantled Lapland timber log cabins, glowing amber windows, snowy spruces & Arctic Circle signpost — ZERO ocean fjord! (Rovaniemi!)
  //     - 'island_village': Handcrafted tropical thatched ceremonial pavilion/carbet + tall lashed bamboo/timber Nagol tower in lush island greenery! (Pentecost, Kalinago, Maneapa!)
  timber_village(ctx, { biome, country, landmark, variant = getTimberVillageVariant({ biome, country, landmark }) } = {}) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    if (variant === 'arctic_cabin') {
      // ZERO ocean fjord! Pure snow-mantled inland Lapland boreal timber cabin village!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'snow', 0, 0, 0);
      // Soft rolling winter snowdrifts & frosted tundra hillock
      addDome(ctx, 0.080, 0.36, hi ? 14 : 8, 5, 'snow',    -0.056, 0.012, -0.048);
      addDome(ctx, 0.076, 0.32, hi ? 14 : 8, 5, 'iceBlue',  0.062, 0.012, -0.054);
      addDome(ctx, 0.054, 0.22, hi ? 12 : 7, 4, 'snow',     0.074, 0.012,  0.044);

      // 1. Hero Cozy Lapland Timber Log Lodge Cabin (center-left) with thick snow-blanketed gable roof!
      const c1x = -0.024;
      const c1z =  0.008;
      const c1y =  0.016;
      addBox(ctx, 0.092, 0.056, 0.072, 'woodWarm', c1x, c1y, c1z, 0, 0.12, 0);
      // Horizontal dark log trim bands & rustic stone foundation
      addBox(ctx, 0.096, 0.010, 0.076, 'granite',  c1x, c1y, c1z, 0, 0.12, 0);
      if (hi) {
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.024, c1z, 0, 0.12, 0);
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.044, c1z, 0, 0.12, 0);
      }
      // Warm glowing amber cabin windows & welcoming hearth doorway
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x - 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x + 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.096, 0.018, 0.024, 'windowAmber', c1x,         c1y + 0.024, c1z, 0, 0.12, 0);
      // Dark wood eaves + thick snowy pitched Lapland roof!
      addGableRoof(ctx, 0.104, 0.084, 0.044, 'woodDark', c1x, c1y + 0.054, c1z, 0.12);
      addGableRoof(ctx, 0.106, 0.086, 0.046, 'snow',     c1x, c1y + 0.058, c1z, 0.12);
      // Cozy stone chimney + curling hearth woodsmoke puffs!
      addBox(ctx, 0.015, 0.036, 0.015, 'granite', c1x - 0.020, c1y + 0.082, c1z - 0.014);
      addPoly(ctx, 'dodeca', 0.011, 'marbleWarm', c1x - 0.018, c1y + 0.130, c1z - 0.016, 1.15, 0.85, 1.10);
      addPoly(ctx, 'icosa',  0.014, 'snow',       c1x - 0.008, c1y + 0.148, c1z - 0.022, 1.30, 0.80, 1.15);

      addBox(ctx, 0.020, 0.037, 0.010, 'woodDark', -0.020, 0.016, 0.045);
      addGableRoof(ctx, 0.024, 0.038, 0.014, 'snow', -0.020, 0.053, 0.053, HALF_PI);
      for (const x of [-0.035, -0.005]) addBox(ctx, 0.005, 0.038, 0.005, 'woodWarm', x, 0.016, 0.062);
      addBox(ctx, 0.044, 0.007, 0.024, 'woodWarm', -0.020, 0.014, 0.058);

      // 2. Companion Smaller Timber Sauna / Reindeer Herder Cabin (right-back)
      const c2x =  0.068;
      const c2z = -0.024;
      addBox(ctx, 0.058, 0.042, 0.050, 'woodDark',    c2x, 0.016, c2z, 0, -0.28, 0);
      addBox(ctx, 0.028, 0.016, 0.054, 'windowAmber', c2x, 0.028, c2z, 0, -0.28, 0);
      addGableRoof(ctx, 0.066, 0.060, 0.032, 'snow',  c2x, 0.058, c2z, -0.28);

      // 3. Iconic Wooden ARCTIC CIRCLE Signpost & Warm Lantern Beside Snowy Path (front-right)!
      const sx = 0.044;
      const sz = 0.072;
      addCyl(ctx, 0.0042, 0.0052, 0.088, 6, 'woodDark', sx, 0.014, sz);
      addBox(ctx, 0.042, 0.010, 0.005, 'whitewash', sx + 0.012, 0.076, sz, 0,  0.24, 0);
      addBox(ctx, 0.038, 0.010, 0.005, 'ochrePlaza', sx - 0.010, 0.062, sz, 0, -0.32, 0);
      addSphere(ctx, 0.0072, 6, 4, 'torchGold', sx, 0.106, sz);
      // Warm glowing porch lantern beside main cabin door
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', c1x + 0.008, c1y + 0.036, c1z + 0.044);

      // 4. Five Snow-Laden Boreal Lapland Spruces Framing the Cozy Clearing!
      addTree(ctx, 'snowPine', -0.096, 0.016, -0.042, 1.38);
      addTree(ctx, 'snowPine', -0.086, 0.014,  0.066, 1.12);
      addTree(ctx, 'snowPine',  0.004, 0.018, -0.088, 1.48);
      addTree(ctx, 'snowPine',  0.098, 0.014,  0.038, 1.18);
      addTree(ctx, 'snowPine', -0.044, 0.016, -0.082, 1.24);
      if (hi) {
        // Tiny wooden Arctic sledge & timber fence rails
        addBox(ctx, 0.032, 0.006, 0.014, 'crimson', -0.046, 0.018, 0.084, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.078, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.090, 0, 0.30, 0);
      }
      return;
    }

    if (variant === 'island_village') {
      // Handcrafted tropical ceremonial pavilion (carbet / maneapa) + soaring lashed bamboo/timber Nagol tower!
      // ZERO coral-only lagoon, ZERO generic forest canopy!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
      // Packed warm earthy ceremonial dance plaza in the emerald village clearing
      addCyl(ctx, 0.106, 0.112, 0.005, hi ? 20 : 12, 'sandstone', 0, 0.012, 0.006);
      addDome(ctx, 0.068, 0.36, hi ? 12 : 8, 4, 'emeraldLt',  -0.068, 0.012, -0.056);
      addDome(ctx, 0.068, 0.34, hi ? 12 : 8, 4, 'forestDark',  0.072, 0.012, -0.052);

      // 1. Handcrafted Tropical Wooden Ceremonial Pavilion / Thatched Carbet & Maneapa Meeting House (left-center)
      const hx = -0.046;
      const hz =  0.006;
      // Elevated carved timber platform & open hardwood post colonnade
      addBox(ctx, 0.096, 0.012, 0.074, 'woodDark', hx, 0.016, hz, 0, 0.14, 0);
      for (const [px, pz] of [[-0.040, -0.028], [0, -0.028], [0.040, -0.028], [-0.040, 0.028], [0, 0.028], [0.040, 0.028]]) {
        addCyl(ctx, 0.0038, 0.0046, 0.044, 6, 'woodWarm', hx + px, 0.026, hz + pz);
      }
      // Warm glowing ceremonial hearth & woven interior bamboo screen
      addBox(ctx, 0.058, 0.032, 0.042, 'adobe',       hx, 0.028, hz - 0.004, 0, 0.14, 0);
      addBox(ctx, 0.034, 0.022, 0.046, 'windowAmber', hx, 0.032, hz - 0.004, 0, 0.14, 0);
      // Sweeping steep woven palm-thatch gabled ceremonial roof + carved ridge crest poles!
      addGableRoof(ctx, 0.112, 0.094, 0.062, 'savannaGrass', hx, 0.066, hz, 0.14);
      addBox(ctx, 0.122, 0.007, 0.008, 'woodDark', hx, 0.126, hz, 0, 0.14, 0);

      for (const x of [-0.082, -0.058, -0.034, -0.010]) {
        addStrut(ctx, [x, 0.128, hz], [x + 0.007, 0.066, hz + 0.047], 0.004, 0.004, 'woodDark');
      }
      for (const x of [-0.062, -0.030]) addStrut(ctx, [x, 0.017, 0.078], [x, 0.042, 0.042], 0.005, 0.005, 'woodWarm');
      for (let i = 0; i < 4; i++) addBox(ctx, 0.035, 0.004, 0.008, 'woodDark', -0.046, 0.018 + i * 0.006, 0.076 - i * 0.009);

      // 2. Soaring Hand-Lashed Timber & Bamboo Ceremonial Nagol Land-Diving Tower (right-center, topY ~ 0.242!)
      const tx = 0.058;
      const tz = 0.004;
      const towerH = 0.214;
      const bOff = 0.026;
      const tOff = 0.014;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      // 4 tapering lashed timber corner posts climbing skyward
      for (const [sx, sz] of corners) {
        addStrut(
          ctx,
          [tx + sx * bOff, 0.016, tz + sz * bOff],
          [tx + sx * tOff, 0.016 + towerH, tz + sz * tOff],
          0.0056, 0.0056, 'woodWarm'
        );
      }
      // 5 tiered lashed horizontal scaffold platforms + diagonal X-lashing struts + projecting diving boards!
      const levels = [0.056, 0.098, 0.140, 0.180, 0.214];
      for (let li = 0; li < levels.length; li++) {
        const ly = 0.016 + levels[li];
        const frac = levels[li] / towerH;
        const w = (bOff + (tOff - bOff) * frac) * 2.15;
        addBox(ctx, w, 0.0055, w, 'woodDark', tx, ly, tz);
        // Projecting cantilevered wooden diving platforms stepping out toward the front clearing!
        if (li >= 1 && li <= 3) {
          addBox(ctx, 0.012, 0.0045, 0.032, 'savannaGrass', tx, ly + 0.002, tz + w * 0.5 + 0.010);
        }
        // Diagonal timber cross-bracing between tiers
        if (hi && li > 0) {
          const prevY = 0.016 + levels[li - 1];
          const prevW = (bOff + (tOff - bOff) * (levels[li - 1] / towerH));
          const curW  = (bOff + (tOff - bOff) * frac);
          addStrut(ctx, [tx - prevW, prevY, tz + prevW], [tx + curW, ly, tz + curW], 0.0030, 0.0030, 'woodDark');
          addStrut(ctx, [tx + prevW, prevY, tz - prevW], [tx - curW, ly, tz - curW], 0.0030, 0.0030, 'woodDark');
        }
      }
      // Lush leafy ceremonial crest & warm torch crowning the Nagol tower
      addPoly(ctx, 'icosa', 0.016, 'emeraldLt', tx, 0.016 + towerH + 0.012, tz, 1.30, 0.72, 1.30);
      addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', tx, 0.016 + levels[2] + 0.012, tz + 0.034);

      // 3. Carved Wooden Ceremonial Drum / Totem Post + Glowing Ceremonial Firepit in Plaza Foreground!
      addCyl(ctx, 0.007, 0.009, 0.056, 7, 'woodDark', -0.002, 0.016, 0.068);
      addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.002, 0.066, 0.068);
      addCyl(ctx, 0.015, 0.018, 0.005, 8, 'basalt', 0.016, 0.016, 0.062);
      addSphere(ctx, 0.0075, 6, 4, 'torchGold', 0.016, 0.025, 0.062);

      // 4. Lush Native Tropical Island Palms, Broadleaf Trees & Hibiscus Blooms
      addTree(ctx, 'palm',     -0.104, 0.014, -0.036, 1.35);
      addTree(ctx, 'tropical', -0.072, 0.014, -0.088, 1.15);
      addTree(ctx, 'palm',      0.102, 0.014, -0.048, 1.28);
      addTree(ctx, 'tropical',  0.094, 0.014,  0.056, 1.05);
      addTree(ctx, 'palm',     -0.084, 0.014,  0.068, 1.12);
      if (hi) {
        addPoly(ctx, 'icosa', 0.010, 'coralPink', -0.044, 0.024, 0.078, 1.2, 0.7, 1.2);
        addPoly(ctx, 'icosa', 0.009, 'coralPink',  0.072, 0.024, 0.078, 1.2, 0.7, 1.2);
      }
      return;
    }

    // Default 'nordic_wharf': Charming Row of Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses + Timber Harbor Quay!
    // 1. Deep Nordic fjord/harbor water base + planked timber wharf deck supported on dark harbor pilings
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.114, 0.0028, 4, hi ? 20 : 12, 'waterFoam', 0, 0.013, 0.028, HALF_PI, 0, 0.18, Math.PI * 0.72);
    // Stone & emerald hillside bank behind the harbor row
    addBox(ctx, 0.232, 0.022, 0.128, 'granite',  0, 0.010, -0.032);
    // Sturdy planked wooden harbor wharf/quay overhanging the front water (+Z)!
    addBox(ctx, 0.236, 0.010, 0.058, 'woodWarm', 0, 0.022,  0.044);
    addBox(ctx, 0.238, 0.005, 0.008, 'woodDark', 0, 0.029,  0.070);
    for (const px of [-0.102, -0.052, 0, 0.052, 0.102]) {
      addCyl(ctx, 0.0042, 0.0046, 0.016, 6, 'woodDark', px, 0.010, 0.068);
    }

    // 2. Iconic Tightly-Packed Row of 4 Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses (Bryggen / Rauma / Nyhavn!)
    const houses = [
      // [x, w, h, d, wallMat, roofMat, gableH, trimMat]
      [-0.086, 0.048, 0.084, 0.092, 'ochrePlaza',  'terracottaDk', 0.048, 'whitewash'],
      [-0.030, 0.052, 0.102, 0.096, 'crimson',     'slateRoof',    0.056, 'marbleWarm'],
      [ 0.028, 0.050, 0.090, 0.094, 'marbleWarm',  'terracotta',   0.050, 'woodDark'],
      [ 0.084, 0.048, 0.080, 0.090, 'pastelBlue',  'slateRoof',    0.046, 'whitewash']
    ];
    for (const [hx, hw, hh, hd, wallMat, roofMat, gH, trimMat] of houses) {
      const yBase = 0.032;
      const hz = -0.024;
      // Timber clapboard merchant warehouse body
      addBox(ctx, hw, hh, hd, wallMat, hx, yBase, hz);
      // Crisp Nordic painted trim stringcourse & white gable-bargeboard accent
      addBox(ctx, hw + 0.002, 0.0045, hd + 0.003, trimMat, hx, yBase + hh * 0.48, hz);
      // Steep pitched Hanseatic gable roof facing the harbor (ridge running along Z -> ry = HALF_PI!)
      addGableRoof(ctx, hd + 0.006, hw + 0.006, gH, roofMat, hx, yBase + hh, hz, HALF_PI);
      // Warm glowing amber multi-story timber windows facing the waterfront quay!
      for (const wy of [0.22, 0.62]) {
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx - hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx - hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx + hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx + hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
      }
      for (const side of sides) {
        addStrut(ctx, [hx, yBase + hh + gH, hz + hd / 2 + 0.005],
          [hx + side * (hw / 2 + 0.003), yBase + hh, hz + hd / 2 + 0.005], 0.004, 0.004, trimMat);
      }
      addBox(ctx, 0.011, 0.022, 0.005, 'woodDark', hx, yBase, hz + hd / 2 + 0.001);
      // Classic Hanseatic loft attic window & wooden pulley crane beam poking out of gable peak!
      addBox(ctx, hw * 0.22, 0.014, 0.006, 'windowAmber', hx, yBase + hh + gH * 0.26, hz + hd * 0.5 + 0.002);
      if (hi) {
        addBox(ctx, 0.004, 0.004, 0.018, 'woodDark', hx, yBase + hh + gH * 0.72, hz + hd * 0.5 + 0.009);
      }
    }

    // 3. Moored Miniature Nordic Wooden Harbor Boat, Wharf Crates & Warm Streetlamp!
    addBox(ctx, 0.048, 0.010, 0.018, 'woodDark',  0.036, 0.012, 0.094, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.005, 0.013, 'woodWarm',  0.036, 0.020, 0.094, 0, -0.18, 0);
    addCyl(ctx, 0.0018, 0.0022, 0.042, 5, 'woodWarm', 0.038, 0.020, 0.094);
    // Warm harbor quay lantern post & merchant cargo barrels
    addCyl(ctx, 0.0022, 0.0028, 0.034, 5, 'ironDark', -0.056, 0.032, 0.058);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.056, 0.068, 0.058);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodDark', -0.082, 0.032, 0.052);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodWarm', -0.094, 0.032, 0.046);

    // Boreal hillside pines tucked cleanly behind the wooden gable rooflines
    addTree(ctx, 'pine', -0.096, 0.030, -0.088, 0.92);
    addTree(ctx, 'pine',  0.088, 0.030, -0.088, 0.88);
  }
};

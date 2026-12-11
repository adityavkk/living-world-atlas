import { TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addAlpineMassifPeak, addGableRoof, addCactus, addTree } from './primitives.js';
import { getAlpinePeakVariant, getTerracedHillsVariant, getGlacierFjordVariant } from './variants.js';

export const builders = {
  // --- 6 BRAND-NEW SPECIALIZED ARCHETYPES ---

  // 1. Glacier & Ice Fjord (Coastal: Vatnajökull, Perito Moreno, Geirangerfjord, Milford Sound)
  //    OR Landlocked/Inland 'alpine' Variant: Alpine Glacier & Icefield (Jungfrau-Aletsch CH, Karakoram PK — ZERO sea / oceanDeep!)
  glacier_fjord(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getGlacierFjordVariant({ biome, country, landmark });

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
    // Flanking towering sheer snow-mantled fjord granite cliff walls
    addCone(ctx, 0.074, 0.244, 6, 'basalt',    -0.072, 0.010, -0.036);
    addCone(ctx, 0.052, 0.172, 6, 'snow',      -0.070, 0.088, -0.034);
    addCone(ctx, 0.070, 0.224, 6, 'granite',    0.074, 0.010, -0.032);
    addCone(ctx, 0.048, 0.156, 6, 'snow',       0.072, 0.082, -0.030);
    // Sweeping luminous glacial ice tongue descending between the mountains right into the fjord!
    addBox(ctx, 0.082, 0.118, 0.094, 'glacierDeep', 0, 0.012, -0.048, 0.34, 0, 0);
    addBox(ctx, 0.074, 0.072, 0.078, 'iceBlue',     0, 0.012,  0.008, 0.20, 0, 0);
    addBox(ctx, 0.068, 0.018, 0.072, 'snow',        0, 0.082,  0.004, 0.20, 0, 0);
    // Calving jagged glacier wall face + floating shimmering turquoise-white icebergs in foreground lagoon!
    addCone(ctx, 0.024, 0.062, 5, 'iceBlue',    -0.022, 0.012,  0.032, 0.12, 0.3, -0.10);
    addCone(ctx, 0.020, 0.054, 5, 'glacierDeep', 0.022, 0.012,  0.028, 0.08, 0.9,  0.12);
    addPoly(ctx, 'icosa', 0.020, 'snow',       -0.038, 0.020,  0.084, 1.35, 0.62, 1.0);
    addPoly(ctx, 'icosa', 0.018, 'iceBlue',     0.036, 0.018,  0.088, 1.25, 0.56, 0.95);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.024, 0.074);
  },

  // 2. Crystalline Salt Flat Mirror (Makgadikgadi, Etosha, Chott el Djerid, Siwa Salt Lakes)
  salt_flat_mirror(ctx) {
    const hi = ctx.hi;
    // Mirror-flat crystalline cyan-white salt pan plain
    addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'saltMirror', 0, 0, 0);
    // Raised hexagonal salt polygon crust ridges
    const hexes = hi ? [[-0.044, 0.052], [0.046, 0.048], [0, 0.088], [-0.074, -0.006]] : [[-0.042, 0.052], [0.046, 0.050]];
    for (const [hx, hz] of hexes) {
      addTorus(ctx, 0.028, 0.0024, 4, 6, 'saltCrust', hx, 0.011, hz, HALF_PI, 0, 0);
    }
    // Distant sun-baked sandstone desert mesa horizon along the back edge
    addBox(ctx, 0.124, 0.068, 0.052, 'sandstone', -0.020, 0.008, -0.072, 0, 0.14, 0);
    addBox(ctx, 0.088, 0.042, 0.042, 'roseStone',  0.056, 0.008, -0.064, 0, -0.22, 0);
    // Gleaming conical white salt crystal harvest mounds + rocky desert islet with hardy cacti
    addDome(ctx, 0.046, 0.42, 10, 5, 'adobe', -0.036, 0.008, -0.008);
    addCactus(ctx, -0.034, 0.026, -0.008, 1.12, 0.5);
    addCone(ctx, 0.026, 0.044, 7, 'saltCrust', 0.042, 0.010, 0.010);
    addCone(ctx, 0.018, 0.030, 7, 'saltCrust', 0.072, 0.010, 0.028);
    addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', 0.006, 0.018, 0.064);
  },

  // 3. Limestone Karst Towers & Luminous Cavern Arch (Mulu, Škocjan, Ha Long, Postojna, Jeita, Marble Caves)
  karst_caves(ctx) {
    const hi = ctx.hi;
    // Glowing emerald-turquoise subterranean river emerging from the cavern!
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Dramatic real hollowed limestone CAVERN ARCH rock massif!
    addArchedWall(ctx, 0.158, 0.156, 0.094, 0.082, 0.096, 'granite', 0, 0.010, -0.012, 0, 1, 1, 1, { segs: hi ? 8 : 5 });
    // Dark mystical cave interior recess + glowing turquoise subterranean grotto light!
    addBox(ctx, 0.078, 0.084, 0.016, 'archShadow', 0, 0.012, -0.054);
    addSphere(ctx, 0.014, 6, 5, 'beaconCyan', 0, 0.036, -0.016);
    // Hanging limestone stalactite icicles inside the cave mouth arch!
    if (hi) {
      for (const sx of [-0.022, 0, 0.022]) {
        addCone(ctx, 0.005, 0.024, 5, 'travertineLt', sx, 0.082, 0.028, Math.PI, 0, 0);
      }
    }
    // Soaring emerald-capped karst limestone sugarloaf pinnacles crowning the cliff!
    addCyl(ctx, 0.026, 0.044, 0.118, hi ? 10 : 6, 'graniteLt', -0.050, 0.148, -0.014);
    addDome(ctx, 0.028, 1.35, hi ? 10 : 6, 5, 'emerald', -0.050, 0.260, -0.014);
    addCyl(ctx, 0.022, 0.036, 0.094, hi ? 10 : 6, 'granite',    0.048, 0.148, -0.018);
    addDome(ctx, 0.024, 1.30, hi ? 10 : 6, 5, 'forestDark', 0.048, 0.236, -0.018);
    addDome(ctx, 0.058, 0.55, hi ? 12 : 7, 5, 'emeraldLt',  0.000, 0.156, -0.012);
    // Foreground karst sea-stack islet & lush foliage
    addTree(ctx, 'tropical', -0.086, 0.012, 0.064, 0.92);
    addTree(ctx, 'tropical',  0.084, 0.012, 0.060, 0.88);
  },

  // 14. Dramatic Sculpted Smoking Stratovolcano & Glowing Magma Caldera (Mount Etna / Vesuvius / Mayon!)
  volcano_peak(ctx, { biome }) {
    const hi = ctx.hi;
    const isMed = biome === 'mediterranean';
    const isTrop = biome === 'tropical' || biome === 'island';
    const isCold = biome === 'alpine' || biome === 'arctic';
    const isDesert = biome === 'desert';
    const baseMat = isTrop ? 'emerald' : (isCold ? 'snow' : (isDesert ? 'sandstone' : 'olive'));
    const skirtMat = isTrop ? 'emeraldLt' : (isCold ? 'snow' : (isDesert ? 'terracotta' : 'olive'));

    // 1. Biome-colored foothill terrace base
    addCyl(ctx, 0.144, 0.148, 0.012, hi ? 22 : 12, baseMat, 0, 0, 0);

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
      addTree(ctx, 'palm',     -0.042, 0.012,  0.102, 1.10);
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
  },

  // 15. Biome-Aware Sculptural Multi-Faceted Mountain Massif
  //     - 'arid':     Sunlit red-ochre / terracotta / sandstone desert peaks & rocky crags (NO snow, NO pine, NO chalet!)
  //     - 'tropical': Lush emerald-green granite island/jungle peaks rising from tropical vegetation (NO snow, NO chalet!)
  //     - 'snowy':    Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
  alpine_peak(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getAlpinePeakVariant({ biome, country, landmark });

    if (variant === 'arid') {
      // Sun-baked Saharan / Namib / Sinai sandy wadi floor + ochre strata ledges
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
      addDome(ctx, 0.072, 0.24, hi ? 12 : 7, 4, 'sandstone', -0.056, 0.010,  0.052);
      addDome(ctx, 0.064, 0.22, hi ? 12 : 7, 4, 'sandLight',  0.062, 0.010,  0.048);

      // Sculpted multi-faceted red-ochre / terracotta / sandstone desert peaks (ZERO snow!)
      addAlpineMassifPeak(ctx, 0.094, 0.284, 5,  0.22, 'terracotta', 0, -0.008, 0.010, -0.022,  0.20);
      addAlpineMassifPeak(ctx, 0.068, 0.208, 4, -0.18, 'roseStone',  0,  0.066, 0.010,  0.006, -0.35);
      addAlpineMassifPeak(ctx, 0.064, 0.178, 4,  0.16, 'sandstone',  0, -0.070, 0.010,  0.018,  0.58);

      // Warm horizontal sandstone geological strata ledges wrapping the lower desert cliffs
      addBox(ctx, 0.128, 0.014, 0.052, 'adobe',     -0.010, 0.022,  0.022, 0,  0.12, 0);
      addBox(ctx, 0.096, 0.012, 0.044, 'ochrePlaza', 0.036, 0.038,  0.016, 0, -0.24, 0);
      if (hi) {
        addBox(ctx, 0.078, 0.011, 0.036, 'sandstone', -0.052, 0.052, 0.012, 0, 0.34, 0);
      }

      // Desert sandstone boulders scattered across the dry sandy wadi
      addPoly(ctx, 'dodeca', 0.020, 'roseStone', -0.080, 0.018,  0.068, 1.35, 0.65, 1.15);
      addPoly(ctx, 'icosa',  0.017, 'terracotta', 0.078, 0.016,  0.062, 1.25, 0.58, 1.10);
      addPoly(ctx, 'dodeca', 0.014, 'sandstone', -0.036, 0.015,  0.092, 1.20, 0.55, 1.05);

      // Tiny hidden desert wadi spring (guelta) + single oasis date palm & hardy desert scrub!
      addCyl(ctx, 0.028, 0.030, 0.004, hi ? 14 : 8, 'turquoise', 0.024, 0.010, 0.078);
      addTree(ctx, 'palm', 0.044, 0.012, 0.082, 0.92);
      addPoly(ctx, 'icosa', 0.011, 'olive', -0.014, 0.015, 0.084, 1.25, 0.55, 1.15);
      addPoly(ctx, 'icosa', 0.009, 'olive',  0.004, 0.014, 0.098, 1.20, 0.50, 1.10);
      // Warm desert camp lantern glint at dusk
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.008, 0.018, 0.078);
      return;
    }

    if (variant === 'tropical') {
      // Lush verdant tropical island / rainforest mountain base + shallow turquoise stream cove
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'emerald', 0, 0, 0);
      addCyl(ctx, 0.050, 0.052, 0.004, hi ? 16 : 10, 'turquoise', 0.024, 0.010, 0.078);
      addDome(ctx, 0.074, 0.34, hi ? 12 : 8, 4, 'emeraldLt',  -0.062, 0.010, 0.044);
      addDome(ctx, 0.066, 0.30, hi ? 12 : 8, 4, 'forestDark',  0.066, 0.010, 0.036);

      // Towering lush emerald-draped sculpted granite island peaks (ZERO snow, ZERO chalet!)
      addAlpineMassifPeak(ctx, 0.092, 0.292, 5,  0.22, 'emerald',    0, -0.008, 0.010, -0.020,  0.16);
      addAlpineMassifPeak(ctx, 0.066, 0.214, 4, -0.18, 'forestDark', 0,  0.062, 0.010,  0.006, -0.34);
      addAlpineMassifPeak(ctx, 0.060, 0.182, 4,  0.16, 'granite',    0, -0.068, 0.010,  0.018,  0.60);
      // Exposed tropical granite cliff buttress shoulders peeking through the emerald canopy
      addPoly(ctx, 'dodeca', 0.030, 'graniteLt', -0.018, 0.132,  0.022, 0.95, 1.35, 0.85);
      addPoly(ctx, 'dodeca', 0.024, 'granite',    0.042, 0.096,  0.028, 1.05, 1.15, 0.90);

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

    // Hero Central Faceted Massif (asymmetric arête ribs + cascading snowfield mantle!)
    addAlpineMassifPeak(ctx, 0.096, 0.306, 5, 0.24, 'granite',   0.62, -0.008, 0.010, -0.022,  0.18);
    // Twin Flanking Sculpted Buttress Peaks
    addAlpineMassifPeak(ctx, 0.068, 0.218, 4, -0.20, 'basalt',   0.56,  0.064, 0.010,  0.008, -0.35);
    addAlpineMassifPeak(ctx, 0.064, 0.186, 4,  0.18, 'graniteLt', 0.50, -0.072, 0.010,  0.018,  0.62);

    // Sculpted glacial ice tongue winding down the saddle into the turquoise tarn
    addBox(ctx, 0.024, 0.014, 0.068, 'iceBlue', 0.024, 0.026, 0.034, 0.42, -0.18, 0);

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
  },

  // 16. Tropical Coral Atoll & Lagoon (STRICTLY Tropical / Subtropical!)
  coral_atoll(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.014, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.114, 0.004, 4, hi ? 20 : 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    addDome(ctx, 0.094, 0.34, hi ? 12 : 8, 5, 'sandLight', -0.012, 0.012, -0.006);
    addCone(ctx, 0.062, 0.204, 7, 'emerald',   -0.024, 0.024, -0.018);
    addCone(ctx, 0.038, 0.118, 6, 'emeraldLt',  0.028, 0.022, -0.038);
    addPoly(ctx, 'icosa', 0.020, 'coralPink', 0.072, 0.018,  0.048, 1.2, 0.7, 1.0);
    addPoly(ctx, 'icosa', 0.018, 'coralPink', 0.082, 0.016, -0.026, 1.0, 0.7, 1.2);
    addTree(ctx, 'palm',  0.026, 0.024,  0.038, 1.85);
    addTree(ctx, 'palm', -0.052, 0.034,  0.042, 1.65);
    addTree(ctx, 'palm', -0.018, 0.164, -0.016, 1.45);
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', 0.052, 0.028, 0.064);
  },

  // 17. Waterfall Canyon & Gorge
  waterfall_canyon(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.016, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.184, 0.202, 0.090, 'granite', 0, 0.014, -0.042);
    addBox(ctx, 0.190, 0.026, 0.094, 'emerald', 0, 0.214, -0.042);
    addBox(ctx, 0.064, 0.164, 0.074, 'travertine', -0.072, 0.014, 0.026);
    addBox(ctx, 0.064, 0.164, 0.074, 'travertine',  0.072, 0.014, 0.026);
    addBox(ctx, 0.054, 0.218, 0.018, 'turquoise', 0, 0.016, 0.004);
    addBox(ctx, 0.030, 0.216, 0.022, 'waterFoam', 0, 0.016, 0.006);
    addPoly(ctx, 'icosa', 0.028, 'waterFoam', 0, 0.028, 0.040, 1.5, 0.6, 1.0);
    addTree(ctx, 'pine', -0.066, 0.238, -0.038, 0.90);
    addTree(ctx, 'pine',  0.066, 0.238, -0.038, 0.90);
    addSphere(ctx, 0.008, 6, 4, 'beaconCyan', 0, 0.028, 0.064);
  },

  // 18. Desert Rock Arch & Golden Dunes
  desert_arch_dunes(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'sandLight', 0, 0, 0);
    addDome(ctx, 0.076, 0.65, hi ? 12 : 8, 5, 'sandstone', -0.052, 0.012, 0.040);
    addDome(ctx, 0.068, 0.55, hi ? 12 : 8, 5, 'sandLight',  0.058, 0.012, 0.046);
    addCyl(ctx, 0.021, 0.032, 0.172, 7, 'roseStone', -0.062, 0.012, -0.014, 0, 0, -0.10);
    addCyl(ctx, 0.021, 0.032, 0.172, 7, 'roseStone',  0.062, 0.012, -0.014, 0, 0,  0.10);
    addTorus(ctx, 0.060, 0.022, 6, hi ? 14 : 10, 'terracotta', 0, 0.178, -0.014, 0, 0, 0, Math.PI);
    addTree(ctx, 'palm', 0.012, 0.014, 0.060, 1.40);
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', -0.022, 0.022, 0.072);
  },

  // 19. Baobab & Savanna Wildlife Sanctuary (STRICTLY Sub-Saharan Africa & Madagascar!)
  baobab_savanna(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'savannaGrass', 0, 0, 0);
    addCyl(ctx, 0.052, 0.054, 0.006, hi ? 14 : 10, 'turquoise', 0.052, 0.012, 0.056);
    addCyl(ctx, 0.028, 0.050, 0.164, hi ? 12 : 9, 'adobe', -0.022, 0.014, -0.016);
    const branches = [[-0.038, 0.020, 0.45], [0.036, 0.018, -0.45], [0, -0.034, 0.35]];
    for (const [bx, bz, tilt] of branches) {
      addCyl(ctx, 0.009, 0.016, 0.072, 6, 'woodWarm', -0.022 + bx * 0.5, 0.166, -0.016 + bz * 0.5, bz * 8, 0, tilt);
    }
    addPoly(ctx, 'dodeca', 0.074, 'emerald', -0.022, 0.242, -0.016, 1.35, 0.56, 1.25);
    addPoly(ctx, 'icosa',  0.050, 'olive',    0.030, 0.228, -0.020, 1.15, 0.52, 1.10);
    addTree(ctx, 'acacia', 0.068, 0.014, -0.028, 1.40);
    addSphere(ctx, 0.008, 6, 4, 'lanternWarm', -0.066, 0.022, 0.068);
  },

  // 20. Dense Multi-Tiered "Impenetrable" Rainforest Canopy & Winding Jungle River (Bwindi / Amazon / Congo!)
  rainforest_canopy(ctx) {
    const hi = ctx.hi;
    // 1. Rolling moss-green rainforest hills bisected by a shimmering winding turquoise jungle river
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'forestDark', 0, 0, 0);
    addDome(ctx, 0.082, 0.56, hi ? 12 : 8, 5, 'forestDark', -0.054, 0.008, -0.042);
    addDome(ctx, 0.076, 0.52, hi ? 12 : 8, 5, 'emerald',     0.062, 0.008, -0.034);
    addDome(ctx, 0.064, 0.30, hi ? 10 : 7, 4, 'olive',      -0.058, 0.008,  0.052);
    addDome(ctx, 0.058, 0.28, hi ? 10 : 7, 4, 'forestDark',  0.066, 0.008,  0.048);

    // Shimmering winding turquoise river + mini hillside cascade glint
    addBox(ctx, 0.030, 0.0055, 0.084, 'turquoise',  0.008, 0.010, -0.056, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.0055, 0.082, 'turquoise',  0.014, 0.010,  0.014, 0,  0.28, 0);
    addBox(ctx, 0.038, 0.0055, 0.072, 'turquoise',  0.006, 0.010,  0.082, 0, -0.22, 0);
    addBox(ctx, 0.018, 0.022,  0.012, 'waterFoam',  0.002, 0.014, -0.068, 0.35, -0.10, 0);
    addPoly(ctx, 'icosa', 0.015, 'waterFoam', 0.006, 0.016, -0.052, 1.35, 0.40, 1.15);

    // 2. Three towering emergent kapok / mahogany canopy giants with flared buttress trunks
    //    and wide overlapping layered umbrella crowns (y = 0.19 .. 0.26!)
    // Giant 1 (Hero center-left kapok giant)
    addCyl(ctx, 0.014, 0.028, 0.186, hi ? 10 : 7, 'woodWarm', -0.024, 0.012, -0.024);
    for (let b = 0; b < 3; b++) {
      const ba = b * (TWO_PI / 3) + 0.4;
      addStrut(
        ctx,
        [-0.024 + Math.cos(ba) * 0.012, 0.068, -0.024 + Math.sin(ba) * 0.012],
        [-0.024 + Math.cos(ba) * 0.036, 0.012, -0.024 + Math.sin(ba) * 0.036],
        0.010, 0.010, 'woodDark'
      );
    }
    addPoly(ctx, 'dodeca', 0.068, 'emerald',    -0.024, 0.214, -0.024, 1.48, 0.54, 1.38);
    addPoly(ctx, 'icosa',  0.054, 'emeraldLt',  -0.044, 0.232, -0.010, 1.34, 0.48, 1.26);
    addPoly(ctx, 'icosa',  0.048, 'forestDark',  0.006, 0.224, -0.038, 1.28, 0.50, 1.22);

    // Giant 2 (Right-mid mahogany emergent giant)
    addCyl(ctx, 0.012, 0.023, 0.156, hi ? 9 : 7, 'woodWarm', 0.058, 0.012, -0.020);
    addPoly(ctx, 'dodeca', 0.058, 'emeraldLt',  0.058, 0.182, -0.020, 1.40, 0.56, 1.32);
    addPoly(ctx, 'icosa',  0.044, 'emerald',    0.042, 0.198, -0.006, 1.25, 0.50, 1.20);

    // Giant 3 (Left-front rainforest canopy giant)
    addCyl(ctx, 0.011, 0.020, 0.128, hi ? 8 : 6, 'woodDark', -0.072, 0.012, 0.022);
    addPoly(ctx, 'dodeca', 0.052, 'forestDark', -0.072, 0.152, 0.022, 1.38, 0.58, 1.30);
    addPoly(ctx, 'icosa',  0.038, 'emerald',    -0.056, 0.166, 0.036, 1.22, 0.52, 1.18);

    // 3. Nine tightly packed mid-story & understory broadleaf jungle crowns clustering densely
    //    around the entire mound (r = 0.04 .. 0.118) so it reads truly lush & impenetrable!
    const midCrowns = [
      [-0.094, 0.012, -0.034, 0.088, 0.042, 'emerald'],
      [-0.038, 0.012, -0.088, 0.096, 0.044, 'forestDark'],
      [ 0.032, 0.012, -0.086, 0.092, 0.040, 'olive'],
      [ 0.102, 0.012, -0.036, 0.084, 0.040, 'forestDark'],
      [ 0.092, 0.012,  0.036, 0.080, 0.042, 'emerald'],
      [ 0.054, 0.012,  0.084, 0.068, 0.036, 'emeraldLt'],
      [-0.048, 0.012,  0.088, 0.072, 0.038, 'emeraldLt'],
      [-0.104, 0.012,  0.044, 0.070, 0.036, 'olive'],
      [ 0.018, 0.012,  0.036, 0.096, 0.042, 'emerald']
    ];
    for (let i = 0; i < midCrowns.length; i++) {
      const [tx, ty, tz, th, cr, cm] = midCrowns[i];
      addCyl(ctx, 0.006, 0.010, th, 5, i % 2 === 0 ? 'woodDark' : 'woodWarm', tx, ty, tz);
      addPoly(ctx, i % 2 === 0 ? 'icosa' : 'dodeca', cr, cm, tx, ty + th + cr * 0.22, tz, 1.28, 0.68, 1.22, i * 0.5);
    }

    // Graceful rainforest palms leaning over the winding turquoise riverbanks
    addTree(ctx, 'palm', -0.014, 0.012,  0.078, 1.25);
    addTree(ctx, 'palm',  0.044, 0.012,  0.046, 1.15);

    // 4. Tiny vibrant rainforest flower accents + glowing riverbank/canopy accents
    addPoly(ctx, 'icosa', 0.0095, 'coralPink',  -0.030, 0.024,  0.094, 1.2, 0.7, 1.2);
    addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza',  0.036, 0.022,  0.088, 1.2, 0.7, 1.2);
    if (hi) {
      addPoly(ctx, 'icosa', 0.0090, 'coralPink',  0.068, 0.094,  0.036, 1.2, 0.7, 1.2);
      addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza', -0.068, 0.096,  0.042, 1.2, 0.7, 1.2);
    }
    // Subtle shimmering river glint & warm canopy firefly lantern (seated cleanly — never floating!)
    addSphere(ctx, 0.0070, 6, 4, 'beaconCyan',  0.010, 0.016, 0.082);
    addSphere(ctx, 0.0065, 6, 4, 'torchGold',  -0.028, 0.146, 0.016);
  },

  // 22. Coastal Lighthouse & Headland
  coastal_lighthouse(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 14, 'oceanDeep', 0, 0, 0);
    addVolcanoCone(ctx, 0.116, 0.072, 0.056, hi ? 14 : 9, 'granite', 0, 0.012, 0);
    const lSegs = hi ? 14 : 10;
    addCyl(ctx, 0.030, 0.038, 0.058, lSegs, 'whitewash', -0.014, 0.062, -0.006);
    addCyl(ctx, 0.025, 0.030, 0.052, lSegs, 'vermilion', -0.014, 0.120, -0.006);
    addCyl(ctx, 0.020, 0.025, 0.052, lSegs, 'whitewash', -0.014, 0.172, -0.006);
    addCyl(ctx, 0.030, 0.030, 0.009, lSegs, 'ironDark',  -0.014, 0.224, -0.006);
    addCyl(ctx, 0.020, 0.020, 0.030, lSegs, 'torchGold', -0.014, 0.233, -0.006);
    addCone(ctx, 0.025, 0.038, lSegs, 'vermilion', -0.014, 0.263, -0.006);
    addBox(ctx, 0.056, 0.034, 0.042, 'whitewash', 0.040, 0.062, 0.016);
    addGableRoof(ctx, 0.060, 0.046, 0.022, 'terracotta', 0.040, 0.096, 0.016, 0);
    addBox(ctx, 0.018, 0.014, 0.044, 'windowAmber', 0.040, 0.070, 0.016);
  },

  // --- 4 BRAND-NEW v18 SPECIALIZED ARCHETYPES ---

  // 23. Sunlit Agricultural, Vineyard, Rice & Tulip Terraces (Battir, Tokaj, Alto Douro, Banaue, Jatiluwih, Keukenhof!)
  terraced_hills(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getTerracedHillsVariant({ biome, country, landmark });
    const segs = hi ? 22 : 12;

    if (variant === 'tulip') {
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

      // Charming Dutch brick & terracotta garden pavilion overlooking the blooming fields
      addBox(ctx, 0.052, 0.044, 0.038, 'brick', 0.054, 0.014, -0.066, 0, -0.24, 0);
      addGableRoof(ctx, 0.058, 0.044, 0.026, 'terracotta', 0.054, 0.058, -0.066, -0.24);
      addBox(ctx, 0.032, 0.016, 0.041, 'windowAmber', 0.054, 0.030, -0.066, 0, -0.24, 0);
      addTree(ctx, 'deciduous', -0.088, 0.012, -0.058, 0.95);
      addTree(ctx, 'cypress',    0.104, 0.012, -0.028, 0.90);
      addTree(ctx, 'deciduous', -0.098, 0.012,  0.018, 0.82);
      addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0.022, 0.024, 0.070);
      return;
    }

    if (variant === 'rice') {
      // Sculpted Asian amphitheater rice terraces with stepped stone walls & glistening flooded paddy water pools!
      addCyl(ctx, 0.144, 0.150, 0.012, segs, 'forestDark', 0, 0, 0);
      // 5 ascending semicircular curved terrace tiers stepping cleanly up toward the back crest
      const tiers = [
        { r: 0.132, y: 0.012, h: 0.022, z:  0.004, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.112, y: 0.034, h: 0.024, z: -0.014, water: 'saltMirror', crop: 'emerald' },
        { r: 0.092, y: 0.058, h: 0.024, z: -0.032, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.072, y: 0.082, h: 0.024, z: -0.048, water: 'saltMirror', crop: 'emerald' },
        { r: 0.052, y: 0.106, h: 0.024, z: -0.064, water: 'turquoise',  crop: 'emeraldLt' }
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        // Stone-and-earth retaining bund wall
        addCyl(ctx, t.r, t.r + 0.005, t.h, hi ? 20 : 12, i % 2 === 0 ? 'travertine' : 'cocoaHillLt', 0, t.y, t.z);
        // Shimmering flooded rice-paddy water mirror resting atop the terrace step
        addCyl(ctx, t.r - 0.006, t.r - 0.006, 0.004, hi ? 18 : 10, t.water, 0, t.y + t.h - 0.001, t.z);
        // Crisp emerald young rice-shoot rim crowning the terrace lip
        addTorus(ctx, t.r - 0.003, 0.0036, 4, hi ? 18 : 10, t.crop, 0, t.y + t.h + 0.002, t.z, HALF_PI, 0, 0);
      }
      // Verdant misty emerald hill crown behind the upper rice steps
      addDome(ctx, 0.054, 0.92, hi ? 12 : 8, 5, 'emerald',    -0.014, 0.126, -0.076);
      addDome(ctx, 0.040, 0.85, hi ? 10 : 7, 4, 'forestDark',  0.036, 0.102, -0.064);

      // Charming elevated timber-and-thatch hillside rice pavilion perched on a sunlit terrace!
      addBox(ctx, 0.034, 0.012, 0.028, 'woodDark',     0.036, 0.060,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.032, 0.022, 0.026, 'woodWarm',     0.036, 0.072,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  0.036, 0.078,  0.020, 0, -0.35, 0);
      addGableRoof(ctx, 0.042, 0.036, 0.020, 'savannaGrass', 0.036, 0.094, 0.020, -0.35);

      // Tropical palms & hillside foliage framing the golden-emerald terraces
      addTree(ctx, 'palm',     -0.088, 0.036,  0.036, 1.05);
      addTree(ctx, 'palm',      0.084, 0.036,  0.028, 1.00);
      addTree(ctx, 'tropical', -0.056, 0.084, -0.048, 0.88);
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', 0.014, 0.068, 0.048);
      return;
    }

    // Default 'vineyard': 5 Stepped Curving Limestone-Retained Agricultural, Vineyard & Olive Terraces + Stone Farmhouse!
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'olive', 0, 0, 0);

    // 5 stepped curving warm dry-stone limestone terraces climbing from front-left up to back-right!
    const steps = [
      { r: 0.134, y: 0.012, h: 0.022, x: -0.006, z:  0.006, topMat: 'olive',        wallMat: 'limestone' },
      { r: 0.114, y: 0.034, h: 0.024, x:  0.004, z: -0.012, topMat: 'savannaGrass', wallMat: 'travertine' },
      { r: 0.094, y: 0.058, h: 0.024, x:  0.012, z: -0.028, topMat: 'emerald',      wallMat: 'limestone' },
      { r: 0.074, y: 0.082, h: 0.024, x:  0.020, z: -0.044, topMat: 'olive',        wallMat: 'travertineLt' },
      { r: 0.054, y: 0.106, h: 0.024, x:  0.024, z: -0.056, topMat: 'emeraldLt',    wallMat: 'limestone' }
    ];
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      // Dry-stone limestone retaining wall
      addCyl(ctx, s.r, s.r + 0.005, s.h, hi ? 20 : 12, s.wallMat, s.x, s.y, s.z);
      // Sunlit agricultural terrace bench soil/crop carpet
      addCyl(ctx, s.r - 0.004, s.r - 0.004, 0.004, hi ? 18 : 10, s.topMat, s.x, s.y + s.h - 0.001, s.z);
    }

    // Neat sculpted vineyard trellis hedgerows & emerald olive groves hugging the stepped terraces!
    const vineRows = [
      [-0.046, 0.036,  0.084, 0.074,  0.22, 'forestDark'],
      [ 0.038, 0.036,  0.076, 0.068, -0.28, 'emerald'],
      [-0.038, 0.060,  0.054, 0.070,  0.18, 'emerald'],
      [ 0.044, 0.060,  0.046, 0.062, -0.26, 'forestDark'],
      [-0.028, 0.084,  0.024, 0.064,  0.16, 'olive'],
      [ 0.046, 0.084,  0.016, 0.054, -0.24, 'emerald']
    ];
    for (const [vx, vy, vz, vw, vry, vmat] of vineRows) {
      addBox(ctx, vw, 0.010, 0.010, vmat, vx, vy, vz, 0, vry, 0);
    }

    // Rounded silvery-green Mediterranean olive trees along the stone terrace benches
    addPoly(ctx, 'icosa', 0.015, 'olive',    -0.086, 0.048,  0.042, 1.20, 0.78, 1.15);
    addPoly(ctx, 'icosa', 0.014, 'emeraldLt',-0.068, 0.072,  0.010, 1.15, 0.78, 1.12);
    addPoly(ctx, 'icosa', 0.015, 'olive',     0.086, 0.048,  0.024, 1.18, 0.76, 1.15);
    if (hi) {
      addPoly(ctx, 'icosa', 0.013, 'olive',   -0.052, 0.096, -0.024, 1.15, 0.75, 1.10);
      addPoly(ctx, 'icosa', 0.012, 'emerald',  0.078, 0.072, -0.018, 1.12, 0.75, 1.10);
    }

    // Slender Mediterranean cypresses framing the curving sunlit hillside!
    addTree(ctx, 'cypress', -0.098, 0.014,  0.066, 0.98);
    addTree(ctx, 'cypress', -0.078, 0.036,  0.078, 0.92);
    addTree(ctx, 'cypress',  0.096, 0.014,  0.056, 0.95);
    addTree(ctx, 'cypress', -0.018, 0.130, -0.062, 0.88);
    if (hi) {
      addTree(ctx, 'cypress', 0.070, 0.106, -0.042, 0.86);
    }

    // Charming sunlit terracotta-roofed hillside stone farmhouse crowning the upper terrace!
    const fx = 0.026;
    const fy = 0.130;
    const fz = -0.054;
    addBox(ctx, 0.048, 0.034, 0.036, 'marbleWarm', fx, fy, fz, 0, -0.22, 0);
    addGableRoof(ctx, 0.054, 0.042, 0.020, 'terracotta', fx, fy + 0.034, fz, -0.22);
    addBox(ctx, 0.028, 0.013, 0.039, 'windowAmber', fx, fy + 0.014, fz, 0, -0.22, 0);
    addBox(ctx, 0.008, 0.018, 0.008, 'travertine',  fx + 0.014, fy + 0.042, fz - 0.006, 0, -0.22, 0);
    // Warm sunlit courtyard lantern welcoming dusk
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', fx - 0.018, fy + 0.010, fz + 0.026);
  },

  // 24. Serene Lake, Marsh & Reed Sanctuary (Uros, Inle Lake, Maracaibo, Turkana, Balaton, Okavango, Pantanal, Giethoorn!)
  lake_wetland(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Wide glistening turquoise-azure freshwater lake & wetland mirror
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.128, 0.130, 0.004, segs, 'turquoise', 0.006, 0.010, 0.008);
    addCyl(ctx, 0.068, 0.070, 0.0025, hi ? 18 : 10, 'saltMirror', 0.012, 0.0125, 0.032);
    addTorus(ctx, 0.076, 0.0020, 4, hi ? 18 : 10, 'waterFoam', 0.012, 0.014, 0.032, HALF_PI, 0, 0.4, 2.2);

    // 2. Gently curving low grassy shore banks & floating golden reed islet (NO canyon walls, NO mountain!)
    addDome(ctx, 0.062, 0.30, hi ? 12 : 8, 4, 'olive',       -0.062, 0.009, -0.054);
    addDome(ctx, 0.052, 0.28, hi ? 12 : 8, 4, 'emeraldLt',    0.064, 0.009, -0.060);
    addDome(ctx, 0.044, 0.24, hi ? 10 : 7, 4, 'savannaGrass', -0.090, 0.009,  0.018);
    // Floating golden totora-reed marsh island resting cleanly on the water
    addCyl(ctx, 0.044, 0.048, 0.012, hi ? 14 : 9, 'savannaGrass', -0.046, 0.011, -0.022);
    addCyl(ctx, 0.038, 0.040, 0.004, hi ? 12 : 8, 'olive',        -0.046, 0.022, -0.022);

    // 3. Charming miniature thatched reed/stilt pavilion on the reed marsh islet!
    addBox(ctx, 0.036, 0.008, 0.028, 'woodDark',     -0.050, 0.022, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.034, 0.022, 0.026, 'savannaGrass', -0.050, 0.030, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  -0.050, 0.036, -0.028, 0, 0.28, 0);
    addGableRoof(ctx, 0.044, 0.036, 0.022, 'terracotta', -0.050, 0.052, -0.028, 0.28);

    // 4. Handcrafted miniature wooden boardwalk pier jutting out over the turquoise water!
    addBox(ctx, 0.074, 0.005, 0.022, 'woodWarm', 0.066, 0.022, -0.012, 0, -0.32, 0);
    for (const [px, pz] of [[0.038, 0.004], [0.062, -0.004], [0.086, -0.014], [0.046, -0.012], [0.070, -0.020]]) {
      addCyl(ctx, 0.0024, 0.0028, 0.014, 5, 'woodDark', px, 0.010, pz);
    }
    // Dockside warm lantern post
    addCyl(ctx, 0.0022, 0.0026, 0.024, 5, 'woodDark', 0.034, 0.024, -0.002);
    addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', 0.034, 0.050, -0.002);

    // 5. Handcrafted miniature wooden reed/stilt boat gliding serenely across the foreground lake!
    const bx = 0.004;
    const bz = 0.054;
    addBox(ctx, 0.050, 0.009, 0.016, 'woodWarm',     bx,         0.013, bz, 0,  0.22, 0);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx - 0.028, 0.016, bz + 0.006, 0,  0.22,  1.12);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx + 0.028, 0.016, bz - 0.006, 0,  0.22, -1.12);
    addBox(ctx, 0.018, 0.012, 0.015, 'travertineLt', bx - 0.002, 0.022, bz, 0,  0.22, 0);
    if (hi) {
      addCyl(ctx, 0.0018, 0.0020, 0.038, 5, 'woodDark', bx + 0.014, 0.016, bz + 0.008, 0.25, 0, -0.35);
    }

    // 6. Lush golden-green shoreline reed & papyrus beds framing the banks!
    const reedClumps = [
      [-0.098, 0.014, -0.034, 0.044, 'savannaGrass'],
      [-0.086, 0.016, -0.052, 0.052, 'olive'],
      [-0.072, 0.018, -0.074, 0.048, 'emerald'],
      [-0.032, 0.018, -0.088, 0.050, 'savannaGrass'],
      [ 0.012, 0.016, -0.084, 0.046, 'olive'],
      [ 0.052, 0.016, -0.080, 0.052, 'emerald'],
      [ 0.084, 0.016, -0.054, 0.048, 'savannaGrass'],
      [ 0.104, 0.014, -0.014, 0.042, 'olive'],
      [-0.104, 0.014,  0.026, 0.042, 'savannaGrass'],
      [-0.088, 0.014,  0.054, 0.038, 'emerald']
    ];
    for (let i = 0; i < reedClumps.length; i++) {
      const [rx, ry, rz, rh, rmat] = reedClumps[i];
      addCone(ctx, 0.0052, rh, 5, rmat, rx, ry, rz, (i % 3 - 1) * 0.10, i * 0.7, ((i + 1) % 3 - 1) * 0.08);
      if (hi) {
        addCone(ctx, 0.0042, rh * 0.82, 5, i % 2 === 0 ? 'emeraldLt' : 'savannaGrass', rx + 0.008, ry, rz + 0.006, 0.10, i, -0.10);
      }
    }

    // 7. Floating emerald lotus/lily pads + tiny white wading waterbirds (egrets/cranes)!
    const pads = [[-0.052, 0.058, 0.012], [-0.036, 0.072, 0.010], [0.062, 0.046, 0.012], [0.078, 0.034, 0.009]];
    for (let i = 0; i < pads.length; i++) {
      const [lx, lz, lr] = pads[i];
      addCyl(ctx, lr, lr, 0.0022, 8, 'emeraldLt', lx, 0.013, lz);
      if (i % 2 === 0) {
        addPoly(ctx, 'icosa', 0.0042, i === 0 ? 'coralPink' : 'whitewash', lx, 0.0165, lz, 1.1, 0.8, 1.1);
      }
    }
    // Two tiny graceful white wading egrets/cranes standing in the shallows
    for (const [bxW, bzW, yawW] of [[-0.072, 0.028, 0.4], [0.052, -0.052, -0.6]]) {
      addCyl(ctx, 0.0014, 0.0016, 0.014, 4, 'woodDark', bxW, 0.012, bzW);
      addSphere(ctx, 0.0055, 6, 4, 'whitewash', bxW, 0.026, bzW, 1.35, 0.85, 0.90);
      addCyl(ctx, 0.0018, 0.0022, 0.012, 5, 'whitewash', bxW + Math.cos(yawW) * 0.005, 0.028, bzW + Math.sin(yawW) * 0.005);
      addSphere(ctx, 0.0032, 5, 4, 'whitewash', bxW + Math.cos(yawW) * 0.006, 0.040, bzW + Math.sin(yawW) * 0.006);
    }
    addSphere(ctx, 0.0058, 6, 4, 'beaconCyan', 0.016, 0.016, 0.092);
  },

  // 25. Geothermal Geyser & Mineral Springs (Yellowstone, Rotorua, Pamukkale, Dallol, Hell's Gate, Kamchatka!)
  geothermal_springs(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Warm ivory-travertine mineral crust base
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'travertine', 0, 0, 0);

    // 2. Stepped eccentric silica-travertine & golden-ochre sinter terraces (Grand Prismatic + Pamukkale!)
    addCyl(ctx, 0.126, 0.132, 0.012, hi ? 20 : 12, 'travertineLt', -0.008, 0.012, -0.010);
    addCyl(ctx, 0.098, 0.104, 0.014, hi ? 18 : 12, 'whitewash',    -0.024, 0.024, -0.024);
    addCyl(ctx, 0.072, 0.078, 0.014, hi ? 16 : 10, 'sandstone',    -0.036, 0.038, -0.036);

    // 3. Hero Concentric Glowing Grand Prismatic Hot-Spring Mineral Pool (front-right basin!)
    const px = 0.034;
    const pz = 0.036;
    addCyl(ctx, 0.068, 0.072, 0.007, hi ? 20 : 12, 'terracotta',  px, 0.014, pz);
    addCyl(ctx, 0.058, 0.060, 0.006, hi ? 20 : 12, 'ochrePlaza',  px, 0.017, pz);
    addCyl(ctx, 0.046, 0.048, 0.005, hi ? 18 : 12, 'verdigris',   px, 0.020, pz);
    addCyl(ctx, 0.036, 0.038, 0.005, hi ? 18 : 10, 'turquoise',   px, 0.022, pz);
    addCyl(ctx, 0.018, 0.018, 0.004, hi ? 14 : 8,  'beaconCyan',  px, 0.024, pz);

    // 4. Cascading Pamukkale-style snowy-ivory travertine shelf pools stepping down front-left!
    const shelves = [
      { x: -0.064, y: 0.036, z:  0.020, r: 0.032 },
      { x: -0.074, y: 0.022, z:  0.056, r: 0.030 },
      { x: -0.034, y: 0.018, z:  0.078, r: 0.026 }
    ];
    for (const sh of shelves) {
      addCyl(ctx, sh.r, sh.r + 0.004, 0.012, hi ? 14 : 8, 'whitewash', sh.x, sh.y, sh.z);
      addCyl(ctx, sh.r - 0.005, sh.r - 0.005, 0.004, hi ? 12 : 8, 'saltMirror', sh.x, sh.y + 0.010, sh.z);
    }

    // 5. Sculpted silica geyser mineral vent cone (back-left terrace) + LIVELY ERUPTING GEYSER PLUME!
    const gx = -0.038;
    const gz = -0.036;
    addVolcanoCone(ctx, 0.044, 0.014, 0.038, hi ? 14 : 9, 'travertineLt', gx, 0.048, gz);
    addTorus(ctx, 0.014, 0.0045, 5, hi ? 12 : 8, 'ochrePlaza', gx, 0.086, gz, HALF_PI, 0, 0);
    addSphere(ctx, 0.009, 6, 4, 'torchGold', gx, 0.084, gz);

    // Soaring energetic translucent-white & glacial-cyan vertical geyser water jet!
    addCyl(ctx, 0.010, 0.015, 0.074, hi ? 12 : 8, 'waterFoam', gx, 0.084, gz);
    addCyl(ctx, 0.007, 0.012, 0.068, hi ? 10 : 7, 'iceBlue',   gx, 0.148, gz);
    addCone(ctx, 0.018, 0.056, hi ? 10 : 7, 'waterFoam', gx, 0.194, gz, 0.04, 0, -0.04);
    // Flanking spray splashes bursting around the lower geyser jet
    addCone(ctx, 0.008, 0.044, 5, 'waterFoam', gx + 0.012, 0.088, gz + 0.008,  0.22, 0, -0.26);
    addCone(ctx, 0.008, 0.040, 5, 'iceBlue',   gx - 0.012, 0.088, gz - 0.006, -0.18, 0,  0.24);

    // Billowing white geyser steam plume clouds rising gracefully into the sky!
    addPoly(ctx, 'dodeca', 0.022, 'whitewash', gx + 0.006, 0.228, gz + 0.002, 1.15, 0.90, 1.10);
    addPoly(ctx, 'icosa',  0.028, 'snow',      gx + 0.018, 0.256, gz - 0.008, 1.32, 0.80, 1.18);
    addPoly(ctx, 'dodeca', 0.032, 'whitewash', gx + 0.036, 0.280, gz - 0.018, 1.48, 0.72, 1.22);

    // 6. Subtle geothermal viewing boardwalk edge & warm volcanic sinter boulders
    addBox(ctx, 0.076, 0.0045, 0.014, 'woodWarm', 0.034, 0.018, 0.106, 0, 0.24, 0);
    addPoly(ctx, 'dodeca', 0.016, 'sandstone',  0.096, 0.018, -0.026, 1.25, 0.65, 1.10);
    addPoly(ctx, 'icosa',  0.014, 'graniteLt',  0.072, 0.020, -0.068, 1.18, 0.60, 1.05);
    if (hi) {
      addTree(ctx, 'pine', 0.092, 0.012, -0.056, 0.76);
    }
  }
};

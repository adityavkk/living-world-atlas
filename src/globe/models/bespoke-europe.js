import * as THREE from 'three';

import { TWO_PI, HALF_PI, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addTree } from './primitives.js';

export const builders = {
  // 1. EIFFEL TOWER (FR) — True Concave Exponential Parabolic Curve + 4 Real Base Arches!
  eiffel_tower(ctx) {
    const hi = ctx.hi;
    // Champ de Mars landscaped travertine plaza + corner emerald park lawns
    addCyl(ctx, 0.132, 0.138, 0.012, hi ? 18 : 10, 'limestone', 0, 0, 0);
    addBox(ctx, 0.048, 0.006, 0.048, 'emerald', 0, 0.010, 0);

    // Exact concave parabolic half-span profile: t in [0..1] from y=0.012 to y=0.312
    const y0 = 0.012;
    const hTotal = 0.300;
    const halfSpan = (t) => 0.0075 + 0.070 * Math.pow(1 - t, 2.32);

    // 4 stone foundation piers at the corners
    const baseS = halfSpan(0);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(ctx, 0.028, 0.016, 0.028, 'travertineLt', sx * baseS, 0.010, sz * baseS);
      }
    }

    // Articulated parabolic lattice legs + horizontal & diagonal X-bracing
    const tSteps = hi
      ? [0.0, 0.11, 0.22, 0.33, 0.44, 0.56, 0.69, 0.84, 1.0]
      : [0.0, 0.22, 0.44, 0.72, 1.0];
    const signs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

    for (let i = 0; i < tSteps.length - 1; i++) {
      const tA = tSteps[i];
      const tB = tSteps[i + 1];
      const yA = y0 + hTotal * tA;
      const yB = y0 + hTotal * tB;
      const sA = halfSpan(tA);
      const sB = halfSpan(tB);
      const legW = 0.0135 * (1 - tA * 0.52);

      // 4 curved parabolic corner legs
      for (const [sx, sz] of signs) {
        addStrut(ctx, [sx * sA, yA, sz * sA], [sx * sB, yB, sz * sB], legW, legW, 'ironBronze');
      }

      // Cross-bracing lattice on all 4 faces (rich X-bracing in diorama, lean trusses on globe)
      const braceW = Math.max(0.0030, legW * 0.36);
      if (hi || i === 1 || i === 2) {
        for (let f = 0; f < 4; f++) {
          const [sx0, sz0] = signs[f];
          const [sx1, sz1] = signs[(f + 1) % 4];
          const pA0 = [sx0 * sA, yA, sz0 * sA];
          const pA1 = [sx1 * sA, yA, sz1 * sA];
          const pB0 = [sx0 * sB, yB, sz0 * sB];
          const pB1 = [sx1 * sB, yB, sz1 * sB];
          if (i >= 1) {
            addStrut(ctx, pA0, pB1, braceW, braceW, 'ironBronze');
            if (hi) {
              addStrut(ctx, pA1, pB0, braceW, braceW, 'ironBronze');
              addStrut(ctx, pB0, pB1, braceW * 1.15, braceW * 1.15, 'ironDark');
            }
          }
        }
      }
    }

    // 4 genuine semicircular wrought-iron base arches spanning between the 4 legs!
    const archR = baseS * 0.78;
    const archY = 0.018;
    const archZ = baseS * 0.84;
    const archT = hi ? 0.0055 : 0.0062;
    const archSegs = hi ? 14 : 6;
    const archRSegs = hi ? 5 : 4;
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', 0, archY, archZ, 0, 0, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', 0, archY, -archZ, 0, 0, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', archZ, archY, 0, 0, HALF_PI, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', -archZ, archY, 0, 0, HALF_PI, 0, Math.PI);

    // 1st cantilevered viewing deck (y = 0.078) with railing & warm gallery glow
    const y1 = y0 + hTotal * 0.22;
    const w1 = halfSpan(0.22) * 2 + 0.020;
    addBox(ctx, w1, 0.014, w1, 'ironBronze', 0, y1 - 0.004, 0);
    addBox(ctx, w1 + 0.008, 0.005, w1 + 0.008, 'ironDark', 0, y1 + 0.008, 0);
    addBox(ctx, w1 - 0.012, 0.008, w1 - 0.012, 'windowAmber', 0, y1 + 0.001, 0);

    // 2nd cantilevered viewing deck (y = 0.144) with balcony & warm glow
    const y2 = y0 + hTotal * 0.44;
    const w2 = halfSpan(0.44) * 2 + 0.018;
    addBox(ctx, w2, 0.012, w2, 'ironBronze', 0, y2 - 0.004, 0);
    addBox(ctx, w2 + 0.006, 0.0045, w2 + 0.006, 'ironDark', 0, y2 + 0.007, 0);
    addBox(ctx, w2 - 0.010, 0.007, w2 - 0.010, 'windowAmber', 0, y2 + 0.001, 0);

    // 3rd summit observation gallery, cupola lantern & broadcast spire (topY ~ 0.358)
    const y3 = y0 + hTotal;
    addBox(ctx, 0.024, 0.012, 0.024, 'ironBronze', 0, y3 - 0.004, 0);
    addCyl(ctx, 0.010, 0.012, 0.016, hi ? 10 : 6, 'windowAmber', 0, y3 + 0.008, 0);
    addDome(ctx, 0.010, 1.0, hi ? 10 : 6, 5, 'gold', 0, y3 + 0.024, 0);
    addCone(ctx, 0.0038, 0.028, 6, 'titanium', 0, y3 + 0.032, 0);
    addSphere(ctx, 0.007, 6, 5, 'torchGold', 0, y3 + 0.022, 0);

    // Tiny Champ de Mars warm perimeter lanterns in diorama
    if (hi) {
      for (const [lx, lz] of [[-0.095, 0.075], [0.095, 0.075], [-0.095, -0.075], [0.095, -0.075]]) {
        addCyl(ctx, 0.002, 0.003, 0.018, 5, 'ironDark', lx, 0.012, lz);
        addSphere(ctx, 0.004, 5, 4, 'lanternWarm', lx, 0.031, lz);
      }
    }
  },

  // 2. ROMAN COLOSSEUM (IT) — Elliptical 3+1 Tiered Real Open Arched Bays, Stepped Ruin & Cavea!
  colosseum(ctx) {
    const hi = ctx.hi;
    const rx = 0.132;
    const rz = 0.108;
    const count = hi ? 20 : 10;
    const avgPerim = TWO_PI * Math.sqrt((rx * rx + rz * rz) * 0.5);
    const baseBayW = (avgPerim / count) * 1.07;

    // Travertine elliptical Piazza del Colosseo podium
    const baseDisc = addCyl(ctx, 0.140, 0.146, 0.014, hi ? 24 : 12, 'limestone', 0, 0, 0);
    baseDisc.scale.set(1.04, 1, 0.88);

    // Recessed elliptical sandy arena floor + central hypogeum masonry chambers
    const arena = addCyl(ctx, 0.078, 0.080, 0.010, hi ? 20 : 10, 'sandLight', 0, 0.012, 0);
    arena.scale.set(1.05, 1, 0.84);
    if (hi) {
      addBox(ctx, 0.090, 0.006, 0.006, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.006, 0.006, 0.064, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020,  0.020);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020, -0.020);
    }

    // Concentric stepped inner cavea seating rings (visible inside the open bowl!)
    const caveaSteps = hi ? 4 : 2;
    for (let s = 0; s < caveaSteps; s++) {
      const rOuter = 0.090 + s * 0.0095;
      const hStep = 0.030 + s * 0.030;
      const ring = addCyl(ctx, rOuter, rOuter - 0.008, hStep, hi ? 20 : 10, s % 2 === 0 ? 'travertine' : 'marbleWarm', 0, 0.014, 0, 0, 0, 0, true);
      ring.scale.set(1.06, 1, 0.86);
    }

    // Recessed dark vaulted inner ambulatory drum (creates deep dark arch silhouettes!)
    const darkCore = addCyl(ctx, 0.118, 0.120, 0.138, hi ? 20 : 10, 'archShadow', 0, 0.014, 0, 0, 0, 0, true);
    darkCore.scale.set(1.05, 1, 0.86);

    // Warm golden inner Roman night-glow galleries visible right THROUGH the real open arches!
    const glow1 = addCyl(ctx, 0.115, 0.115, 0.022, hi ? 18 : 10, 'windowAmber', 0, 0.026, 0, 0, 0, 0, true);
    glow1.scale.set(1.05, 1, 0.86);
    const glow2 = addCyl(ctx, 0.114, 0.114, 0.020, hi ? 18 : 10, 'windowAmber', 0, 0.080, 0, 0, 0, 0, true);
    glow2.scale.set(1.05, 1, 0.86);

    // Build 3 stacked arched colonnade tiers + taller northern 4th-tier attic wall with stepped ruin!
    const tierH = hi ? 0.052 : 0.072;
    const bayDepth = 0.014;
    const archCurveSegs = hi ? 4 : 3;

    for (let i = 0; i < count; i++) {
      const theta = (i / count) * TWO_PI;
      const px = rx * Math.cos(theta);
      const pz = rz * Math.sin(theta);
      const nx = rz * Math.cos(theta);
      const nz = rx * Math.sin(theta);
      const ry = Math.atan2(nx, nz);
      const localChord = Math.hypot(rx * Math.sin(theta), rz * Math.cos(theta)) * (TWO_PI / count) * 1.06;
      const sx = localChord / baseBayW;

      const northness = -Math.sin(theta + 0.35);
      const maxTiers = hi
        ? (northness > 0.16 ? 4 : (northness > -0.18 ? 3 : 2))
        : (northness > 0.12 ? 3 : 2);

      const openTiers = hi ? Math.min(3, maxTiers) : Math.min(2, maxTiers);
      for (let t = 0; t < openTiers; t++) {
        const yB = 0.014 + t * tierH;
        const matKey = t === 0 ? 'travertine' : (t === 1 ? 'travertineLt' : 'travertine');
        addArchedWall(
          ctx,
          baseBayW,
          tierH - 0.004,
          bayDepth,
          baseBayW * 0.62,
          (tierH - 0.004) * 0.76,
          matKey,
          px, yB, pz,
          ry,
          sx, 1, 1,
          { segs: archCurveSegs }
        );
      }

      // Taller surviving Northern Attic Wall with pilaster bays & square windows!
      if (maxTiers === (hi ? 4 : 3)) {
        const yAttic = 0.014 + openTiers * tierH;
        const atticMesh = addBox(ctx, baseBayW, tierH * 0.96, bayDepth * 0.92, 'travertineLt', px, yAttic, pz, 0, ry, 0);
        atticMesh.scale.set(sx, 1, 1);
        if (hi && i % 2 === 0) {
          addBox(ctx, baseBayW * 0.34, tierH * 0.34, bayDepth + 0.003, 'archShadow', px, yAttic + tierH * 0.28, pz, 0, ry, 0);
        }
      }
    }

    // Crisp travertine cornice belt courses separating the tiers!
    const cornices = hi
      ? [
          { y: 0.064, full: true },
          { y: 0.116, full: true },
          { y: 0.168, full: false, start: -Math.PI * 0.96, arc: Math.PI * 1.24 },
          { y: 0.219, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ]
      : [
          { y: 0.084, full: true },
          { y: 0.156, full: true },
          { y: 0.226, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ];
    for (const c of cornices) {
      const ring = addTorus(
        ctx,
        1.0,
        0.0048,
        hi ? 5 : 3,
        hi ? 24 : 12,
        'marbleWarm',
        0, c.y, 0,
        HALF_PI, 0, c.full ? 0 : c.start,
        c.full ? TWO_PI : c.arc
      );
      ring.scale.set(rx + 0.004, rz + 0.004, 1);
    }
  },

  // 8. PONT DU GARD ROMAN AQUEDUCT (FR) — 3-Tiered Real Stone Arches Spanning Turquoise River!
  pont_du_gard(ctx) {
    const hi = ctx.hi;
    // Turquoise Gardon canyon river floor + Provençal rocky banks & purple lavender strips!
    addCyl(ctx, 0.142, 0.148, 0.010, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone', -0.104, 0.008, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone',  0.104, 0.008, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',     -0.104, 0.070, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',      0.104, 0.070, 0);
    // Iconic Provençal lavender beds along the canyon plateau
    for (const lz of [-0.038, 0.038]) {
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom', -0.102, 0.080, lz);
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom',  0.102, 0.080, lz);
    }
    addTree(ctx, 'cypress', -0.106, 0.080, -0.006, 0.85);
    addTree(ctx, 'cypress',  0.106, 0.080,  0.010, 0.82);

    // TIER 1 (Lower grand Roman river arches — 4 wide stone bays spanning the canyon!)
    const segs = hi ? 5 : 3;
    for (let i = 0; i < 4; i++) {
      const bx = -0.072 + i * 0.048;
      addArchedWall(ctx, 0.049, 0.074, 0.026, 0.034, 0.058, 'travertine', bx, 0.008, 0, 0, 1, 1, 1, { segs });
    }
    // Lower stone cornice band
    addBox(ctx, 0.214, 0.008, 0.030, 'travertineLt', 0, 0.082, 0);

    // TIER 2 (Middle slender Roman colonnade — 6 arched bays!)
    for (let i = 0; i < 6; i++) {
      const bx = -0.095 + i * 0.038;
      addArchedWall(ctx, 0.039, 0.068, 0.020, 0.026, 0.054, 'travertineLt', bx, 0.090, 0, 0, 1, 1, 1, { segs });
    }
    addBox(ctx, 0.238, 0.007, 0.024, 'marbleWarm', 0, 0.158, 0);

    // TIER 3 (Upper fine water-channel arcade — 12 crisp mini Roman arches + turquoise water channel!)
    const topCount = hi ? 12 : 6;
    const topW = 0.236 / topCount;
    for (let i = 0; i < topCount; i++) {
      const bx = -0.118 + (i + 0.5) * topW;
      addArchedWall(ctx, topW + 0.001, 0.034, 0.015, topW * 0.60, 0.024, 'travertine', bx, 0.165, 0, 0, 1, 1, 1, { segs: hi ? 4 : 3 });
    }
    addBox(ctx, 0.242, 0.008, 0.018, 'limestone', 0, 0.199, 0);
    addBox(ctx, 0.238, 0.004, 0.008, 'turquoise', 0, 0.205, 0);
    // Warm Provençal golden bridge floodlights
    addBox(ctx, 0.144, 0.006, 0.014, 'windowAmber', 0, 0.084, 0.014);
  },

  // 9. CHÂTEAU DE CHAMBORD (FR) — French Renaissance Limestone Palace + Slate Conical Turrets + Lantern!
  chateau_chambord(ctx) {
    const hi = ctx.hi;
    // Formal Loire Valley parterre gardens + reflecting canal moat
    addBox(ctx, 0.228, 0.012, 0.188, 'emerald', 0, 0, 0);
    addBox(ctx, 0.214, 0.005, 0.028, 'turquoise', 0, 0.009, 0.074);
    addBox(ctx, 0.030, 0.007, 0.044, 'limestone', 0, 0.009, 0.068); // entry bridge

    // Wide symmetric Renaissance limestone courtyard wings
    addBox(ctx, 0.192, 0.064, 0.104, 'marbleWarm', 0, 0.012, -0.014);
    addBox(ctx, 0.172, 0.018, 0.108, 'windowAmber', 0, 0.034, -0.014);
    // Steep dark-slate mansard wing roofs
    addGableRoof(ctx, 0.184, 0.098, 0.032, 'slateRoof', 0, 0.076, -0.014, 0);

    // Tall central Donjon keep block with steep mansard roof!
    addBox(ctx, 0.094, 0.106, 0.088, 'limestone', 0, 0.012, -0.014);
    addBox(ctx, 0.078, 0.016, 0.092, 'windowAmber', 0, 0.080, -0.014);
    addPyramid(ctx, 0.056, 0.046, 'slateRoof', 0, 0.118, -0.014);

    // 4 massive round corner Renaissance towers + steep slate conical roofs & golden finials!
    const outerTowers = [[-0.094, -0.064], [0.094, -0.064], [-0.094, 0.036], [0.094, 0.036]];
    for (const [tx, tz] of outerTowers) {
      addCyl(ctx, 0.022, 0.024, 0.092, hi ? 12 : 8, 'marbleWarm', tx, 0.012, tz);
      addCone(ctx, 0.027, 0.066, hi ? 12 : 8, 'slateRoof', tx, 0.104, tz);
      addCyl(ctx, 0.0018, 0.0025, 0.014, 4, 'gold', tx, 0.168, tz);
    }

    // 4 inner Donjon turrets + ornate skyline dormers/chimneys!
    const innerTowers = [[-0.046, -0.056], [0.046, -0.056], [-0.046, 0.028], [0.046, 0.028]];
    for (const [tx, tz] of innerTowers) {
      addCyl(ctx, 0.017, 0.018, 0.122, hi ? 10 : 6, 'limestone', tx, 0.012, tz);
      addCone(ctx, 0.021, 0.058, hi ? 10 : 6, 'slateBlue', tx, 0.134, tz);
    }
    if (hi) {
      for (const dx of [-0.028, 0.028]) {
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128,  0.018);
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128, -0.046);
      }
    }

    // Iconic soaring central double-helix staircase open LANTERN CUPOLA!
    addCyl(ctx, 0.016, 0.019, 0.048, hi ? 10 : 6, 'marble', 0, 0.156, -0.014);
    addCyl(ctx, 0.018, 0.018, 0.018, hi ? 10 : 6, 'windowAmber', 0, 0.172, -0.014);
    addCone(ctx, 0.017, 0.048, hi ? 10 : 6, 'slateRoof', 0, 0.204, -0.014);
    addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.254, -0.014);
  },

  // 11. LAKE BLED & CLIFFSIDE CASTLE (SI) — Emerald Alpine Lake + Baroque Island Church + Cliff Castle!
  lake_bled(ctx) {
    const hi = ctx.hi;
    // Shimmering emerald-turquoise alpine Lake Bled basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.062, 0.0025, 3, hi ? 16 : 8, 'waterFoam', -0.024, 0.013, 0.036, HALF_PI, 0, 0);

    // Tiny wooded BLED ISLAND in foreground left-center cradling the white Baroque Pilgrimage Church!
    addDome(ctx, 0.056, 0.44, hi ? 12 : 8, 5, 'emerald', -0.026, 0.010, 0.038);
    // Pilgrimage church nave + terracotta roof + soaring white Baroque bell spire!
    addBox(ctx, 0.036, 0.024, 0.022, 'whitewash', -0.028, 0.030, 0.038, 0, 0.25, 0);
    addGableRoof(ctx, 0.038, 0.025, 0.014, 'terracotta', -0.028, 0.054, 0.038, 0.25);
    addBox(ctx, 0.014, 0.056, 0.014, 'whitewash', -0.014, 0.030, 0.034);
    addBox(ctx, 0.015, 0.012, 0.015, 'windowAmber', -0.014, 0.072, 0.034);
    addCone(ctx, 0.011, 0.034, 6, 'slateRoof', -0.014, 0.086, 0.034);
    addTree(ctx, 'pine', -0.058, 0.018, 0.044, 0.72);
    addTree(ctx, 'pine', -0.002, 0.018, 0.060, 0.64);

    // Dramatic sheer vertical granite Bled Castle cliff rising behind the lake!
    addCyl(ctx, 0.058, 0.076, 0.148, hi ? 10 : 7, 'granite', 0.042, 0.010, -0.044);
    addCone(ctx, 0.052, 0.118, 6, 'forestDark', -0.018, 0.010, -0.068);
    addCone(ctx, 0.046, 0.104, 6, 'basalt', 0.094, 0.010, -0.036);

    // Medieval red-roofed BLED CASTLE perched right atop the sheer precipice!
    const cY = 0.156;
    addBox(ctx, 0.086, 0.026, 0.054, 'limestone', 0.042, cY, -0.044, 0, -0.22, 0);
    addBox(ctx, 0.042, 0.034, 0.034, 'whitewash', 0.036, cY + 0.024, -0.046, 0, -0.22, 0);
    addGableRoof(ctx, 0.045, 0.038, 0.022, 'terracotta', 0.036, cY + 0.058, -0.046, -0.22);
    addBox(ctx, 0.022, 0.012, 0.036, 'windowAmber', 0.036, cY + 0.034, -0.046, 0, -0.22, 0);
    // Corner castle watchtower
    addCyl(ctx, 0.013, 0.014, 0.052, 8, 'limestone', 0.074, cY + 0.014, -0.034);
    addCone(ctx, 0.016, 0.028, 8, 'terracottaDk', 0.074, cY + 0.066, -0.034);
    addTree(ctx, 'pine', 0.086, 0.012, 0.042, 0.85);
  },

  // 14. THE ALHAMBRA & NASRID PALACES (ES) — Terracotta Fortress + Arched Lion Court + Turquoise Pool!
  alhambra(ctx) {
    const hi = ctx.hi;
    // Sabika terracotta hilltop bastion walls
    addBox(ctx, 0.214, 0.038, 0.168, 'terracotta', 0, 0, 0);
    addBox(ctx, 0.218, 0.008, 0.172, 'terracottaDk', 0, 0.034, 0);

    // Tall square Alcazaba / Torre de la Vela red-ochre watchtower keep (left)
    addBox(ctx, 0.062, 0.202, 0.062, 'terracotta', -0.056, 0.038, -0.020);
    addBox(ctx, 0.068, 0.014, 0.068, 'terracottaDk', -0.056, 0.238, -0.020);
    addBox(ctx, 0.024, 0.026, 0.066, 'windowAmber', -0.056, 0.164, -0.020);
    if (hi) {
      // Crenellated Moorish merlons along tower rim
      for (const mx of [-0.024, 0, 0.024]) {
        addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.056 + mx, 0.250,  0.010);
        addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.056 + mx, 0.250, -0.050);
      }
    }

    // Nasrid Courtyard of the Myrtles pavilion with REAL slender Moorish horseshoe-arch arcade!
    addBox(ctx, 0.104, 0.088, 0.078, 'marbleWarm', 0.034, 0.038, -0.030);
    addPyramid(ctx, 0.062, 0.042, 'terracottaDk', 0.034, 0.126, -0.030);
    addBox(ctx, 0.072, 0.038, 0.008, 'archShadow', 0.034, 0.042, 0.010);
    addBox(ctx, 0.048, 0.022, 0.010, 'windowAmber', 0.034, 0.046, 0.012);
    // Real front Moorish colonnade arches!
    const archN = hi ? 5 : 3;
    const archW = 0.094 / archN;
    for (let i = 0; i < archN; i++) {
      addArchedWall(ctx, archW + 0.001, 0.048, 0.010, archW * 0.68, 0.036, 'marble', -0.013 + (i + 0.5) * archW, 0.038, 0.014, 0, 1, 1, 1, { pointed: true, segs: 5 });
    }

    // Iconic turquoise Courtyard of the Myrtles reflecting pool flanked by clipped hedges & cypresses!
    addBox(ctx, 0.076, 0.007, 0.040, 'turquoise', 0.032, 0.036, 0.044);
    addBox(ctx, 0.084, 0.005, 0.008, 'emerald',   0.032, 0.038, 0.022);
    addBox(ctx, 0.084, 0.005, 0.008, 'emerald',   0.032, 0.038, 0.066);
    addTree(ctx, 'cypress', -0.076, 0.038, 0.052, 1.05);
    addTree(ctx, 'cypress',  0.086, 0.038, 0.046, 1.00);
    if (hi) addTree(ctx, 'cypress', -0.044, 0.038, 0.058, 0.88);
  },

  // 15. EDINBURGH CASTLE & ROYAL MILE (GB — replaces dead big_ben!)
  edinburgh_castle(ctx) {
    const hi = ctx.hi;
    // Dramatic jagged dark-basalt volcanic Castle Rock crag rising out of emerald Princes St Gardens!
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addVolcanoCone(ctx, 0.128, 0.088, 0.094, hi ? 12 : 8, 'basalt', 0, 0.012, 0);
    addCone(ctx, 0.054, 0.088, 6, 'granite', -0.068, 0.012,  0.026);
    addCone(ctx, 0.050, 0.082, 6, 'basalt',   0.068, 0.012, -0.022);

    const topY = 0.100;
    // Curved Half-Moon Battery granite fortress curtain ramparts
    addCyl(ctx, 0.078, 0.082, 0.046, hi ? 12 : 8, 'graniteLt', 0.012, topY, 0.004);
    addBox(ctx, 0.132, 0.042, 0.076, 'granite', -0.010, topY, -0.006);

    // Crown Square Great Hall & Royal Palace with steep Scottish slate gable roofs
    addBox(ctx, 0.074, 0.056, 0.042, 'limestone', -0.014, topY + 0.042, -0.008);
    addGableRoof(ctx, 0.078, 0.046, 0.030, 'slateRoof', -0.014, topY + 0.098, -0.008, 0);
    addBox(ctx, 0.054, 0.016, 0.045, 'windowAmber', -0.014, topY + 0.064, -0.008);

    // Scottish Baronial corner watchtower & Scottish Saltire banner flagpole!
    addCyl(ctx, 0.018, 0.020, 0.092, hi ? 10 : 6, 'graniteLt', -0.056, topY + 0.036, 0.014);
    addCone(ctx, 0.022, 0.044, hi ? 10 : 6, 'slateBlue', -0.056, topY + 0.128, 0.014);
    addBox(ctx, 0.032, 0.042, 0.032, 'limestone', 0.046, topY + 0.042, 0.008);
    addGableRoof(ctx, 0.036, 0.036, 0.022, 'slateRoof', 0.046, topY + 0.084, 0.008, 0);
    addCyl(ctx, 0.002, 0.0025, 0.042, 4, 'steel', 0.046, topY + 0.104, 0.008);
    addBox(ctx, 0.022, 0.014, 0.003, 'cobalt', 0.057, topY + 0.130, 0.008);
    addTree(ctx, 'pine', -0.088, 0.014, 0.056, 0.85);
    addTree(ctx, 'pine',  0.086, 0.014, 0.058, 0.80);
  },

  // 16. GIANT'S CAUSEWAY BASALT COLUMNS (GB) — Interlocking Hexagonal Organ-Pipe Basalt Steps in Surf!
  giants_causeway(ctx) {
    const hi = ctx.hi;
    // Wild North Atlantic deep ocean & white surf foam ring
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.118, 0.004, 4, hi ? 18 : 10, 'waterFoam', 0, 0.014, 0, HALF_PI, 0, -0.4, Math.PI * 1.4);

    // Emerald Antrim volcanic coastal headland cliff rising behind
    addCyl(ctx, 0.072, 0.096, 0.136, 8, 'basalt', -0.028, 0.010, -0.048);
    addDome(ctx, 0.076, 0.36, 10, 5, 'emerald', -0.028, 0.142, -0.048);

    // Interlocking hexagonal volcanic basalt columns descending like a giant staircase into the surf!
    const hexR = 0.0185;
    const dx = hexR * 1.78;
    const dz = hexR * 1.54;
    const grid = [
      // [col, row, height, mat]
      [-2, -2, 0.195, 'basalt'], [-1, -2, 0.222, 'ironDark'], [0, -2, 0.208, 'basalt'], [1, -2, 0.172, 'granite'],
      [-2, -1, 0.148, 'granite'], [-1, -1, 0.174, 'basalt'],  [0, -1, 0.162, 'ironDark'], [1, -1, 0.138, 'basalt'], [2, -1, 0.104, 'granite'],
      [-2,  0, 0.096, 'basalt'], [-1,  0, 0.124, 'ironDark'], [0,  0, 0.116, 'basalt'], [1,  0, 0.092, 'granite'], [2,  0, 0.068, 'basalt'],
      [-1,  1, 0.068, 'granite'], [0,  1, 0.074, 'basalt'],   [1,  1, 0.056, 'ironDark'], [2,  1, 0.036, 'granite'],
      [ 0,  2, 0.038, 'basalt'],  [1,  2, 0.028, 'granite']
    ];
    const renderCols = hi ? grid : grid.filter((_, idx) => idx % 2 === 0 || idx < 8);
    for (const [col, row, h, mat] of renderCols) {
      const px = col * dx + (row & 1 ? dx * 0.5 : 0) + 0.012;
      const pz = row * dz + 0.016;
      addCyl(ctx, hexR * 0.96, hexR, h, 6, mat, px, 0.010, pz);
    }
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0.036, 0.022, 0.088);
  },

  // 18. DOLOMITES — TRE CIME DI LAVAREDO (IT — replaces dead pisa_tower!)
  dolomites_peaks(ctx) {
    const hi = ctx.hi;
    // Emerald alpine Ladin valley meadow & snowy scree apron
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'emerald', 0, 0, 0);
    addDome(ctx, 0.118, 0.42, hi ? 14 : 8, 5, 'graniteLt', 0, 0.010, -0.014);

    // Iconic trio of sheer pale coral-blushed Tre Cime limestone cathedral monoliths!
    // Cima Ovest (left), Cima Grande (tall center), Cima Piccola (sharp right)
    addCone(ctx, 0.046, 0.244, 5, 'dolomitePink', -0.060, 0.024, -0.012, 0, 0.2,  0.04);
    addCone(ctx, 0.056, 0.296, 5, 'dolomitePink',  0.000, 0.026, -0.022, 0, 0.6,  0.00);
    addCone(ctx, 0.042, 0.228, 5, 'limestone',     0.058, 0.022, -0.006, 0, 1.1, -0.05);

    // Alpenglow snow couloirs & vertical rock fins between the three towers
    addCone(ctx, 0.028, 0.148, 5, 'snow', -0.032, 0.034,  0.016);
    addCone(ctx, 0.026, 0.136, 5, 'snow',  0.032, 0.034,  0.018);
    if (hi) {
      addCone(ctx, 0.030, 0.168, 4, 'roseStone', 0.002, 0.136, -0.020);
    }

    // Alpine snow pines & tiny warm stone Rifugio mountain hut in foreground!
    addTree(ctx, 'snowPine', -0.088, 0.012, 0.068, 0.90);
    addTree(ctx, 'snowPine',  0.086, 0.012, 0.064, 0.88);
    addBox(ctx, 0.030, 0.020, 0.022, 'whitewash', 0.008, 0.014, 0.082);
    addGableRoof(ctx, 0.034, 0.026, 0.014, 'terracotta', 0.008, 0.034, 0.082, 0);
    addBox(ctx, 0.016, 0.010, 0.024, 'windowAmber', 0.008, 0.018, 0.082);
  },

  // 22. ST. PETER'S BASILICA & BERNINI COLONNADE (VA)
  vatican_dome(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 22 : 12, 'travertine', 0, 0, 0);
    addTorus(ctx, 0.064, 0.010, 5, hi ? 14 : 8, 'marbleWarm', -0.026, 0.022, 0.048, HALF_PI, 0, Math.PI * 0.42, Math.PI * 0.85);
    addTorus(ctx, 0.064, 0.010, 5, hi ? 14 : 8, 'marbleWarm',  0.026, 0.022, 0.048, HALF_PI, 0, -Math.PI * 0.27, Math.PI * 0.85);
    addCyl(ctx, 0.003, 0.007, 0.062, 4, 'roseStone', 0, 0.014, 0.062);
    addBox(ctx, 0.148, 0.072, 0.074, 'marbleWarm', 0, 0.014, -0.028);
    addPyramid(ctx, 0.048, 0.024, 'travertine', 0, 0.086, 0.006);
    addBox(ctx, 0.056, 0.026, 0.010, 'windowAmber', 0, 0.040, 0.009);
    addCyl(ctx, 0.050, 0.052, 0.056, hi ? 16 : 10, 'marble', 0, 0.086, -0.032);
    addCyl(ctx, 0.053, 0.053, 0.014, hi ? 16 : 10, 'windowAmber', 0, 0.108, -0.032);
    addDome(ctx, 0.052, 1.38, hi ? 16 : 10, 7, 'slateBlue', 0, 0.140, -0.032);
    addCyl(ctx, 0.013, 0.015, 0.040, 8, 'marble', 0, 0.208, -0.032);
    addCone(ctx, 0.015, 0.026, 8, 'gold', 0, 0.248, -0.032);
  },

  // 26. STONEHENGE MEGALITHIC CIRCLE (GB) — Iconic Salisbury Plain Open Horseshoe & Outer Ring!
  stonehenge(ctx) {
    const hi = ctx.hi;
    // Lush Salisbury Plain turf platform + circular earthwork henge bank & sunken ditch
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 28 : 16, 'emerald', 0, 0, 0);
    // Outer circular henge bank with open NE solstice avenue gap (around angle = 0)
    addTorus(ctx, 0.132, 0.0085, 5, hi ? 26 : 14, 'emeraldLt', 0, 0.014, 0, HALF_PI, 0, 0.28, TWO_PI - 0.56);
    // Subtle inner earthwork ditch & raised central grassy sanctuary disc
    addCyl(ctx, 0.122, 0.124, 0.003, hi ? 24 : 14, 'olive', 0, 0.013, 0);
    addCyl(ctx, 0.108, 0.112, 0.005, hi ? 24 : 14, 'emerald', 0, 0.013, 0);

    // Outer Sarsen Stone Circle (10 weathered upright grey Sarsens + curved horizontal lintels + weathered gaps)
    const ringR = 0.092;
    const outerN = 10;
    const uprightH = 0.076;
    // Stones 6 and 7 are artfully weathered/shorter, leaving authentic prehistoric gaps on the SW rim
    const intactSpans = new Set([0, 1, 2, 3, 4, 8, 9]);
    for (let i = 0; i < outerN; i++) {
      const a = (i / outerN) * TWO_PI + 0.12;
      const sx = Math.cos(a) * ringR;
      const sz = Math.sin(a) * ringR;
      const weathered = i === 6 || i === 7;
      const h = weathered ? (i === 6 ? 0.048 : 0.056) : uprightH;
      const lean = (i % 3 === 0 ? 0.025 : i % 3 === 1 ? -0.020 : 0.010);
      addBox(ctx, 0.014, h, 0.021, i % 2 === 0 ? 'granite' : 'graniteLt', sx, 0.016, sz, lean, -a, 0);

      if (intactSpans.has(i)) {
        const aMid = ((i + 0.5) / outerN) * TWO_PI + 0.12;
        const lx = Math.cos(aMid) * ringR;
        const lz = Math.sin(aMid) * ringR;
        // Curved-fit horizontal stone lintel seated flush across the tops of uprights i and i+1
        addBox(ctx, 0.018, 0.015, 0.062, i % 2 === 0 ? 'graniteLt' : 'granite', lx, 0.016 + uprightH - 0.002, lz, 0, -aMid, 0);
      }
    }
    // Artfully fallen weathered Sarsen slab resting on the SW turf gap
    addBox(ctx, 0.016, 0.012, 0.044, 'granite', -0.064, 0.016, -0.072, 0.04, 0.65, 0.06);

    // Inner Horseshoe of 5 Distinct Tall Sarsen Trilithons (OPEN center & open NE solstice avenue — NO central tower!)
    const horseR = 0.056;
    const trilithons = [
      { a: Math.PI,        h: 0.124 }, // Great Central Back Trilithon (tallest, set cleanly back at x = -0.056)
      { a: Math.PI - 0.78, h: 0.108 }, // North-West mid trilithon
      { a: Math.PI + 0.78, h: 0.108 }, // South-West mid trilithon
      { a: Math.PI - 1.52, h: 0.094 }, // North flanking trilithon
      { a: Math.PI + 1.52, h: 0.094 }  // South flanking trilithon
    ];
    for (let ti = 0; ti < trilithons.length; ti++) {
      const tr = trilithons[ti];
      const rx = Math.cos(tr.a) * horseR;
      const rz = Math.sin(tr.a) * horseR;
      // Tangential offset places 2 cleanly separated uprights with open daylight gateway between them!
      const sep = 0.0145;
      const dx = -Math.sin(tr.a) * sep;
      const dz =  Math.cos(tr.a) * sep;
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx - dx, 0.016, rz - dz, 0, -tr.a, 0);
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx + dx, 0.016, rz + dz, 0, -tr.a, 0);
      addBox(ctx, 0.019, 0.016, 0.048, 'graniteLt', rx, 0.016 + tr.h - 0.002, rz, 0, -tr.a, 0);
    }

    // Inner Welsh Bluestone Horseshoe Arc (low dark stones leaving the grassy sanctuary open)
    const blueN = hi ? 7 : 5;
    for (let bi = 0; bi < blueN; bi++) {
      const ba = Math.PI - 1.38 + (bi / (blueN - 1)) * 2.76;
      const bh = 0.028 + (bi % 2) * 0.007;
      addBox(ctx, 0.0085, bh, 0.010, 'slateRoof', Math.cos(ba) * 0.032, 0.016, Math.sin(ba) * 0.032, 0, -ba, 0);
    }

    // Flat recumbent Altar Stone + warm solstice dawn ember at the open center
    addBox(ctx, 0.016, 0.007, 0.028, 'granite', -0.012, 0.016, 0, 0, 0.12, 0);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', -0.012, 0.025, 0);

    // Solitary leaning Heel Stone standing outside the NE solstice avenue!
    addBox(ctx, 0.015, 0.056, 0.018, 'granite', 0.130, 0.012, 0.010, 0.05, -0.18, -0.22);
    if (hi) {
      // Subtle avenue Station Stones on outer henge perimeter
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt', -0.118, 0.014,  0.046, 0, 0.3, 0);
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt',  0.112, 0.014, -0.058, 0, -0.4, 0);
    }
  },

  // 27. PARTHENON & ACROPOLIS (GR)
  parthenon(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.126, 0.142, 0.072, hi ? 16 : 10, 'travertine', 0, 0, 0);
    addPoly(ctx, 'icosa', 0.042, 'graniteLt', -0.068, 0.028, 0.032, 1.0, 0.7, 1.0);
    // 3-stepped Pentelic marble crepidoma stylobate
    addBox(ctx, 0.176, 0.008, 0.112, 'marbleWarm', 0, 0.070, 0);
    addBox(ctx, 0.166, 0.008, 0.102, 'marble',     0, 0.078, 0);
    // Peripteral Doric fluted colonnade (8 × 4 in diorama, 5 × 3 on globe!)
    const xs = hi ? [-0.072, -0.051, -0.031, -0.010, 0.010, 0.031, 0.051, 0.072] : [-0.068, -0.034, 0, 0.034, 0.068];
    for (const x of xs) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086,  0.042);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086, -0.042);
    }
    for (const z of [-0.014, 0.014]) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', -0.072, 0.086, z);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble',  0.072, 0.086, z);
    }
    // Recessed golden inner cella sanctuary
    addBox(ctx, 0.096, 0.072, 0.048, 'windowAmber', 0, 0.088, 0);
    // Classical architrave entablature + crisp triangular Doric pediment roof!
    addBox(ctx, 0.168, 0.018, 0.102, 'marble', 0, 0.184, 0);
    addGableRoof(ctx, 0.166, 0.104, 0.042, 'marbleWarm', 0, 0.202, 0, 0);
  },

  // 28. SANTORINI COBALT DOMES & OIA CALDERA (GR)
  santorini_domes(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.114, 0.132, 0.092, hi ? 14 : 9, 'basalt', 0, 0.010, -0.008);
    addBox(ctx, 0.132, 0.052, 0.074, 'whitewash', -0.014, 0.096, 0.018);
    addBox(ctx, 0.104, 0.064, 0.068, 'whitewash',  0.016, 0.122, -0.016);
    addBox(ctx, 0.072, 0.060, 0.060, 'whitewash', -0.022, 0.148, -0.026);
    addBox(ctx, 0.026, 0.016, 0.008, 'windowAmber', -0.032, 0.118, 0.054);
    addBox(ctx, 0.028, 0.016, 0.008, 'windowAmber',  0.026, 0.146, 0.019);
    // 3 luminous Aegean cobalt-blue Cycladic domes!
    const dSegs = hi ? 14 : 8;
    addDome(ctx, 0.042, 1.00, dSegs, 6, 'cobalt', -0.022, 0.206, -0.026);
    addDome(ctx, 0.032, 1.00, dSegs, 6, 'cobalt',  0.034, 0.184, -0.006);
    addDome(ctx, 0.024, 1.00, dSegs, 5, 'cobalt', -0.046, 0.146,  0.030);
    addBox(ctx, 0.020, 0.052, 0.010, 'whitewash', 0.018, 0.186, -0.048);
    addSphere(ctx, 0.006, 6, 4, 'gold', -0.022, 0.252, -0.026);
  },

  // 33. BASÍLICA DE LA SAGRADA FAMÍLIA (ES)
  sagrada_familia(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.184, 0.018, 0.152, 'travertine', 0, 0, 0);
    addBox(ctx, 0.136, 0.092, 0.102, 'sandstone', 0, 0.018, 0);
    addBox(ctx, 0.080, 0.060, 0.108, 'windowAmber', 0, 0.032, 0);
    const spires = [
      [-0.052,  0.036, 0.198], [-0.018,  0.042, 0.224],
      [ 0.018,  0.042, 0.224], [ 0.052,  0.036, 0.198],
      [-0.040, -0.034, 0.184], [ 0.040, -0.034, 0.184]
    ];
    for (const [sx, sz, sh] of spires) {
      addCone(ctx, 0.016, sh, hi ? 10 : 7, 'travertine', sx, 0.076, sz);
      addSphere(ctx, 0.0075, 6, 4, 'gold', sx, 0.076 + sh, sz);
    }
    addCone(ctx, 0.028, 0.264, hi ? 12 : 8, 'sandstone', 0, 0.082, -0.006);
    addPoly(ctx, 'octa', 0.014, 'torchGold', 0, 0.354, -0.006);
  },

  // 36. SAINT BASIL'S CATHEDRAL (RU)
  st_basils(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.184, 0.026, 0.184, 'brick', 0, 0, 0);
    addBox(ctx, 0.148, 0.052, 0.148, 'marbleWarm', 0, 0.026, 0);
    const oSegs = hi ? 10 : 6;
    addCyl(ctx, 0.028, 0.034, 0.094, 8, 'crimson', 0, 0.078, 0);
    addCone(ctx, 0.032, 0.114, 8, 'crimson', 0, 0.172, 0);
    addOnionDome(ctx, 0.020, 0.052, oSegs, 'gold', 0, 0.280, 0);
    const chapels = [
      { x:  0.000, z:  0.058, h: 0.118, r: 0.028, mat: 'cobalt' },
      { x:  0.056, z:  0.014, h: 0.126, r: 0.026, mat: 'emerald' },
      { x: -0.056, z:  0.014, h: 0.126, r: 0.026, mat: 'vermilion' },
      { x:  0.042, z: -0.050, h: 0.112, r: 0.024, mat: 'turquoise' },
      { x: -0.042, z: -0.050, h: 0.112, r: 0.024, mat: 'gold' }
    ];
    for (const c of chapels) {
      addCyl(ctx, 0.016, 0.021, c.h, hi ? 8 : 5, 'marble', c.x, 0.052, c.z);
      addOnionDome(ctx, c.r, c.r * 2.25, oSegs, c.mat, c.x, 0.052 + c.h - 0.004, c.z);
    }
    addBox(ctx, 0.030, 0.028, 0.012, 'windowAmber', 0, 0.046, 0.074);
    addBox(ctx, 0.012, 0.028, 0.030, 'windowAmber', 0.074, 0.046, 0);
  },

  // 37. NEUSCHWANSTEIN CASTLE (DE)
  neuschwanstein(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.138, 0.080, 0.068, hi ? 14 : 8, 'granite', 0, 0, 0);
    addTree(ctx, 'pine', -0.086, 0.018, 0.052, 0.95);
    addTree(ctx, 'pine',  0.084, 0.016, 0.048, 0.90);
    addBox(ctx, 0.148, 0.082, 0.066, 'whitewash', -0.008, 0.062, 0);
    addGableRoof(ctx, 0.152, 0.070, 0.046, 'slateBlue', -0.008, 0.144, 0, 0);
    addBox(ctx, 0.096, 0.020, 0.070, 'windowAmber', -0.008, 0.098, 0);
    const tSegs = hi ? 12 : 8;
    addCyl(ctx, 0.023, 0.025, 0.178, tSegs, 'whitewash', -0.060, 0.062, -0.014);
    addCone(ctx, 0.030, 0.094, tSegs, 'slateBlue', -0.060, 0.240, -0.014);
    addCyl(ctx, 0.019, 0.021, 0.152, tSegs, 'whitewash',  0.056, 0.062,  0.014);
    addCone(ctx, 0.026, 0.080, tSegs, 'slateBlue',  0.056, 0.214,  0.014);
    addBox(ctx, 0.042, 0.092, 0.044, 'brick', 0.066, 0.058, -0.020);
  },

  // 38. BRANDENBURG GATE (DE)
  brandenburg_gate(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.236, 0.018, 0.108, 'limestone', 0, 0, 0);
    for (const cx of [-0.082, -0.049, -0.017, 0.017, 0.049, 0.082]) {
      addCyl(ctx, 0.0088, 0.0105, 0.140, hi ? 8 : 6, 'travertine', cx, 0.018,  0.020);
      addCyl(ctx, 0.0088, 0.0105, 0.140, hi ? 8 : 6, 'travertine', cx, 0.018, -0.020);
    }
    addBox(ctx, 0.034, 0.096, 0.068, 'travertine', -0.106, 0.018, 0);
    addBox(ctx, 0.034, 0.096, 0.068, 'travertine',  0.106, 0.018, 0);
    addBox(ctx, 0.198, 0.030, 0.068, 'travertine', 0, 0.158, 0);
    addBox(ctx, 0.102, 0.030, 0.052, 'limestone',  0, 0.188, 0);
    addBox(ctx, 0.064, 0.032, 0.024, 'verdigris',  0, 0.218, 0);
    addSphere(ctx, 0.013, 6, 4, 'gold', 0, 0.254, 0);
    addBox(ctx, 0.162, 0.010, 0.042, 'windowAmber', 0, 0.152, 0);
  },

  // 39. THE MATTERHORN (CH)
  matterhorn(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addTree(ctx, 'snowPine', -0.086, 0.012, 0.066, 0.90);
    addTree(ctx, 'snowPine',  0.082, 0.012, 0.070, 0.90);
    addCone(ctx, 0.114, 0.276, 4, 'granite', 0, 0.012, -0.010, 0, 0.35, -0.09);
    addCone(ctx, 0.082, 0.208, 4, 'snow', 0.010, 0.082, -0.005, 0.03, 0.35, -0.10);
    addCone(ctx, 0.066, 0.144, 4, 'basalt', -0.064, 0.012, 0.014, 0, 0.8, 0.12);
    addBox(ctx, 0.030, 0.020, 0.024, 'woodWarm', 0.026, 0.014, 0.084);
    addBox(ctx, 0.016, 0.010, 0.026, 'windowAmber', 0.026, 0.018, 0.084);
    addGableRoof(ctx, 0.034, 0.028, 0.016, 'snow', 0.026, 0.034, 0.084, 0);
  },

  // 47. TOWER BRIDGE & TOWER OF LONDON (GB)
  tower_bridge(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    for (const tx of [-0.066, 0.066]) {
      addBox(ctx, 0.040, 0.028, 0.060, 'granite', tx, 0.010, 0);
      addBox(ctx, 0.040, 0.178, 0.042, 'limestone', tx, 0.036, 0);
      addBox(ctx, 0.043, 0.020, 0.045, 'windowAmber', tx, 0.130, 0);
      addPyramid(ctx, 0.028, 0.072, 'slateBlue', tx, 0.214, 0);
    }
    addBox(ctx, 0.132, 0.016, 0.026, 'steel', 0, 0.182, 0);
    addBox(ctx, 0.264, 0.012, 0.032, 'cobalt', 0, 0.068, 0);
    addStrut(ctx, [-0.130, 0.076,  0.015], [-0.066, 0.194,  0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [ 0.130, 0.076,  0.015], [ 0.066, 0.194,  0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [-0.130, 0.076, -0.015], [-0.066, 0.194, -0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [ 0.130, 0.076, -0.015], [ 0.066, 0.194, -0.015], 0.005, 0.005, 'cobalt');
  },

  // 48. FLORENCE DUOMO — SANTA MARIA DEL FIORE (IT)
  florence_duomo(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.214, 0.016, 0.152, 'limestone', 0, 0, 0);
    addBox(ctx, 0.154, 0.094, 0.102, 'marble', -0.016, 0.016, 0);
    addCyl(ctx, 0.062, 0.064, 0.058, 8, 'marbleWarm', 0.018, 0.098, 0);
    addCyl(ctx, 0.067, 0.067, 0.014, 8, 'windowAmber', 0.018, 0.122, 0);
    // Brunelleschi's ribbed 8-sided terracotta cupola
    addCone(ctx, 0.065, 0.112, 8, 'terracotta', 0.018, 0.154, 0);
    addCyl(ctx, 0.014, 0.017, 0.048, 8, 'marble', 0.018, 0.260, 0);
    addSphere(ctx, 0.010, 6, 5, 'gold', 0.018, 0.312, 0);
    // Giotto's Campanile
    addBox(ctx, 0.032, 0.244, 0.032, 'marble', -0.078, 0.016, 0.042);
    addBox(ctx, 0.035, 0.026, 0.035, 'windowAmber', -0.078, 0.218, 0.042);
  },

  // 49. VENICE GRAND CANAL & PIAZZA SAN MARCO (IT)
  venice_campanile(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.178, 0.016, 0.152, 'marbleWarm', 0, 0.010, -0.008);
    addBox(ctx, 0.108, 0.072, 0.078, 'marble', 0.028, 0.026, -0.028);
    const dSegs = hi ? 12 : 7;
    addDome(ctx, 0.028, 1.15, dSegs, 5, 'gold', 0.028, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris', -0.004, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris',  0.060, 0.098, -0.028);
    addBox(ctx, 0.040, 0.208, 0.040, 'brick', -0.052, 0.026, 0.020);
    addBox(ctx, 0.043, 0.036, 0.043, 'marble', -0.052, 0.232, 0.020);
    addBox(ctx, 0.046, 0.022, 0.046, 'windowAmber', -0.052, 0.238, 0.020);
    addPyramid(ctx, 0.028, 0.084, 'terracotta', -0.052, 0.268, 0.020);
    addSphere(ctx, 0.008, 6, 4, 'gold', -0.052, 0.354, 0.020);
    addTorus(ctx, 0.034, 0.008, 5, hi ? 12 : 8, 'marble', 0.026, 0.012, 0.078, 0, 0, 0, Math.PI);
  },

  // 50. MONT-SAINT-MICHEL TIDAL ABBEY (FR)
  mont_saint_michel(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 22 : 14, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.108, 0.122, 0.038, hi ? 16 : 12, 'granite', 0, 0.010, 0);
    addCyl(ctx, 0.084, 0.098, 0.052, hi ? 14 : 10, 'limestone', 0, 0.048, 0);
    addCyl(ctx, 0.060, 0.072, 0.056, hi ? 14 : 10, 'travertine', 0, 0.100, 0);
    addCyl(ctx, 0.064, 0.064, 0.014, hi ? 14 : 10, 'windowAmber', 0, 0.074, 0);
    addBox(ctx, 0.078, 0.062, 0.050, 'limestone', 0, 0.154, 0);
    addGableRoof(ctx, 0.082, 0.054, 0.034, 'slateRoof', 0, 0.216, 0, 0);
    addCone(ctx, 0.016, 0.118, 8, 'slateBlue', 0, 0.230, 0);
    addSphere(ctx, 0.008, 6, 5, 'gold', 0, 0.350, 0);
  },

  // 52. DUTCH WINDMILL — KINDERDIJK (NL)
  dutch_windmill(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 20 : 12, 'emerald', 0, 0, 0);
    addBox(ctx, 0.214, 0.008, 0.042, 'turquoise', 0, 0.010, 0.078);
    addCyl(ctx, 0.038, 0.074, 0.196, 8, 'woodWarm', 0, 0.014, -0.012);
    addDome(ctx, 0.042, 1.15, hi ? 12 : 8, 5, 'slateRoof', 0, 0.206, -0.012);
    addBox(ctx, 0.020, 0.024, 0.016, 'windowAmber', 0, 0.084, 0.052);
    const sailHub = new THREE.Group();
    sailHub.position.set(0, 0.214, 0.032);
    sailHub.rotation.z = 0.42;
    const subCtx = { ...ctx, group: sailHub };
    addCyl(subCtx, 0.010, 0.010, 0.022, 6, 'ironDark', 0, 0, -0.006, HALF_PI, 0, 0);
    addBox(subCtx, 0.242, 0.016, 0.006, 'whitewash', 0, -0.008, 0.006);
    addBox(subCtx, 0.016, 0.242, 0.006, 'whitewash', 0, -0.121, 0.006);
    addBox(subCtx, 0.246, 0.007, 0.008, 'woodDark',  0, -0.0035, 0.008);
    addBox(subCtx, 0.007, 0.246, 0.008, 'woodDark',  0, -0.123, 0.008);
    ctx.group.add(sailHub);
  }
};

export const rules = [];

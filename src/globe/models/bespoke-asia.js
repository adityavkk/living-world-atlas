import * as THREE from 'three';

import { TWO_PI, HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addStupaBell, addLotusTower, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addScallopedFujiSnow, addGableRoof, addTree, addMiniTorii } from './primitives.js';

export const builders = {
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

    // Towering sheer vertical Himalayan granite cliff massif rising straight behind!
    addBox(ctx, 0.156, 0.258, 0.082, 'granite', 0, 0.012, -0.046);
    addCone(ctx, 0.076, 0.278, 6, 'basalt',    -0.046, 0.012, -0.050);
    addCone(ctx, 0.070, 0.264, 6, 'graniteLt',  0.050, 0.012, -0.054);
    // Dramatic sheer rocky cliff buttress supporting the monastery ledge halfway up (y=0.142)!
    addCyl(ctx, 0.046, 0.064, 0.138, 7, 'granite', 0.004, 0.012, 0.002);
    addCone(ctx, 0.036, 0.092, 6, 'basalt',    -0.056, 0.012, 0.010);

    // Iconic tiered white-walled, crimson-banded, golden-roofed BHUTANESE MONASTERY clinging to the cliff!
    const mY = 0.144;
    // Main whitewashed stone sanctuary block + red kemar stripe + golden gable roof
    addBox(ctx, 0.086, 0.046, 0.044, 'whitewash',  0.004, mY, 0.010);
    addBox(ctx, 0.088, 0.008, 0.046, 'crimson',    0.004, mY + 0.038, 0.010);
    addBox(ctx, 0.058, 0.014, 0.047, 'windowAmber', 0.004, mY + 0.018, 0.010);
    addGableRoof(ctx, 0.094, 0.050, 0.022, 'gold', 0.004, mY + 0.046, 0.010, 0);

    // Upper terraced temple pavilion stepped higher on the rock shelf!
    addBox(ctx, 0.052, 0.038, 0.038, 'whitewash', -0.024, mY + 0.044, 0.004);
    addBox(ctx, 0.054, 0.007, 0.040, 'crimson',   -0.024, mY + 0.075, 0.004);
    addGableRoof(ctx, 0.060, 0.044, 0.020, 'gold', -0.024, mY + 0.082, 0.004, 0);

    // Lower cantilevered cliff shrine + zigzagging white stair path & mountain waterfall!
    addBox(ctx, 0.038, 0.034, 0.032, 'whitewash', 0.048, mY - 0.016, 0.014);
    addBox(ctx, 0.040, 0.006, 0.034, 'crimson',   0.048, mY + 0.012, 0.014);
    addGableRoof(ctx, 0.044, 0.036, 0.015, 'gold', 0.048, mY + 0.018, 0.014, 0);

    // Thin silvery sacred waterfall cascading down the right cliff face + prayer flag line
    addBox(ctx, 0.010, 0.146, 0.006, 'waterFoam', 0.074, 0.014, 0.002);
    if (hi) {
      addStrut(ctx, [-0.070, 0.148, 0.026], [0.014, 0.156, 0.034], 0.003, 0.003, 'vermilion');
      addStrut(ctx, [-0.054, 0.118, 0.022], [0.002, 0.146, 0.030], 0.008, 0.005, 'limestone');
    }
    addSphere(ctx, 0.006, 6, 4, 'torchGold', -0.024, mY + 0.105, 0.004);
  },

  // 19. GUILIN & YANGSHUO LI RIVER KARST (CN — replaces dead temple_of_heaven!)
  guilin_karst(ctx) {
    const hi = ctx.hi;
    // Jade-turquoise winding Li River basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.098, 0.104, 0.006, hi ? 16 : 10, 'emerald', -0.028, 0.009, -0.024);

    // Poetic ink-painting cluster of steep emerald-cloaked vertical sugarloaf limestone karst towers!
    const towers = [
      // [x, z, rBot, h, mat]
      [-0.062, -0.036, 0.036, 0.256, 'emerald'],
      [-0.008, -0.062, 0.042, 0.292, 'forestDark'],
      [ 0.056, -0.044, 0.034, 0.232, 'emerald'],
      [-0.088,  0.028, 0.028, 0.168, 'emeraldLt'],
      [ 0.084,  0.016, 0.028, 0.184, 'forestDark'],
      [ 0.016, -0.012, 0.026, 0.194, 'granite']
    ];
    for (const [tx, tz, tr, th, mat] of towers) {
      // Steep convex karst tower with rounded dome crown (distinctive Chinese sugarloaf!)
      addCyl(ctx, tr * 0.56, tr, th * 0.78, hi ? 10 : 6, 'graniteLt', tx, 0.010, tz);
      addDome(ctx, tr * 0.58, 1.35, hi ? 10 : 6, 5, mat, tx, 0.010 + th * 0.76, tz);
      addCyl(ctx, tr * 0.62, tr * 0.96, th * 0.42, hi ? 10 : 6, mat, tx, 0.010 + th * 0.36, tz);
    }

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
    addBox(ctx, 0.032, 0.028, 0.012, 'lanternWarm', 0, 0.042, 0.060);
    if (hi) {
      addTree(ctx, 'palm', -0.086, 0.012, 0.072, 0.90);
      addTree(ctx, 'palm',  0.086, 0.012, 0.072, 0.90);
    }
  },

  // 32. GREAT WALL OF CHINA (CN) — Wide Left-to-Right Sweeping Crenellated Ming Wall + 2 Widely Spaced Low Watchtowers!
  //     Oriented perpendicular to the diorama default viewing ray (yaw ≈ 0.44 rad) with depth variation <= 0.012
  //     so it sweeps boldly left-to-right across ~82–86% of the plinth width with projected W/H >= 1.85!
  great_wall(ctx) {
    const hi = ctx.hi;
    // Camera-aligned ridge basis for default diorama viewing angle (yaw = 0.44 rad):
    // When rotated by turntable.rotation.y = +0.44, local (s, d) maps directly to:
    //   X_screen = s (left-to-right sweep), Z_cam = d (depth perpendicular to camera right-axis!)
    const VIEW_YAW = 0.44;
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
    addBox(ctx, 0.176, 0.026, 0.096, 'glassSky', 0, 0.012, 0);
    const tSegs = hi ? 12 : 6;
    for (const tx of [-0.046, 0.046]) {
      addCyl(ctx, 0.028, 0.033, 0.162, tSegs, 'titanium', tx, 0.036, 0);
      addCyl(ctx, 0.031, 0.031, 0.012, tSegs, 'beaconCyan', tx, 0.090, 0);
      addCyl(ctx, 0.031, 0.031, 0.012, tSegs, 'windowAmber', tx, 0.152, 0);
      addCyl(ctx, 0.022, 0.026, 0.060, tSegs, 'glassSky', tx, 0.198, 0);
      addCyl(ctx, 0.015, 0.019, 0.040, tSegs, 'titanium', tx, 0.258, 0);
      addCone(ctx, 0.009, 0.062, tSegs, 'titanium', tx, 0.298, 0);
      addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', tx, 0.360, 0);
    }
    addBox(ctx, 0.074, 0.014, 0.018, 'titanium', 0, 0.148, 0);
    addBox(ctx, 0.060, 0.008, 0.020, 'beaconCyan', 0, 0.151, 0);
    addStrut(ctx, [-0.044, 0.116, 0], [0, 0.150, 0], 0.005, 0.006, 'steel');
    addStrut(ctx, [ 0.044, 0.116, 0], [0, 0.150, 0], 0.005, 0.006, 'steel');
  },

  // 42. KOREAN JOSEON PALACE — GYEONGBOKGUNG (KR)
  korean_palace(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.204, 0.022, 0.154, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.170, 0.022, 0.124, 'limestone', 0, 0.022, 0);
    addBox(ctx, 0.038, 0.040, 0.028, 'marbleWarm', 0, 0.002, 0.074, -0.35, 0, 0);
    addCyl(ctx, 0.007, 0.009, 0.028, 6, 'graniteLt', -0.076, 0.022, 0.066);
    addCyl(ctx, 0.007, 0.009, 0.028, 6, 'graniteLt',  0.076, 0.022, 0.066);
    addBox(ctx, 0.132, 0.070, 0.088, 'vermilion', 0, 0.044, 0);
    addBox(ctx, 0.104, 0.034, 0.092, 'windowAmber', 0, 0.060, 0);
    addBox(ctx, 0.144, 0.011, 0.098, 'verdigris', 0, 0.110, 0);
    addPyramid(ctx, 0.100, 0.054, 'slateRoof', 0, 0.118, 0);
    addBox(ctx, 0.090, 0.048, 0.060, 'vermilion', 0, 0.156, 0);
    addBox(ctx, 0.068, 0.024, 0.064, 'windowAmber', 0, 0.168, 0);
    addBox(ctx, 0.100, 0.009, 0.068, 'verdigris', 0, 0.200, 0);
    addPyramid(ctx, 0.076, 0.060, 'slateRoof', 0, 0.206, 0);
    addBox(ctx, 0.074, 0.009, 0.011, 'gold', 0, 0.264, 0);
    addTree(ctx, 'pine', -0.088, 0.022, -0.054, 0.85);
    if (hi) addTree(ctx, 'pine', 0.088, 0.022, -0.054, 0.80);
  },

  // 44. MARINA BAY SANDS & GARDENS WATERFRONT (SG)
  marina_bay_sands(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.214, 0.018, 0.122, 'graniteLt', 0, 0.010, 0);
    for (const tx of [-0.060, 0, 0.060]) {
      addBox(ctx, 0.035, 0.208, 0.046, 'glassSky', tx, 0.026, -0.014, 0.05, 0, 0);
      addBox(ctx, 0.038, 0.013, 0.048, 'windowAmber', tx, 0.112, -0.014, 0.05, 0, 0);
      addBox(ctx, 0.038, 0.013, 0.048, 'beaconCyan', tx, 0.174, -0.014, 0.05, 0, 0);
    }
    // Overhanging boat-shaped SkyPark + Infinity Pool
    addBox(ctx, 0.218, 0.018, 0.056, 'titanium', 0.002, 0.234, -0.008);
    addCone(ctx, 0.028, 0.040, 6, 'titanium', 0.111, 0.243, -0.008, 0, 0, -HALF_PI);
    addBox(ctx, 0.184, 0.009, 0.026, 'turquoise', 0.002, 0.250, -0.008);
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
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.196, 0.036, 0.196, 'basalt',  0, 0.012, 0);
    addBox(ctx, 0.156, 0.034, 0.156, 'granite', 0, 0.048, 0);
    addBox(ctx, 0.118, 0.032, 0.118, 'basalt',  0, 0.082, 0);
    addCyl(ctx, 0.076, 0.082, 0.024, hi ? 16 : 10, 'granite', 0, 0.114, 0);
    const stupaN = hi ? 8 : 6;
    for (let i = 0; i < stupaN; i++) {
      const a = (i / stupaN) * TWO_PI;
      addCone(ctx, 0.013, 0.042, 6, 'graniteLt', Math.cos(a) * 0.058, 0.136, Math.sin(a) * 0.058);
    }
    addStupaBell(ctx, 0.038, 0.134, hi ? 14 : 8, 'basalt', 0, 0.136, 0);
    addCyl(ctx, 0.025, 0.025, 0.008, 8, 'lanternWarm', 0, 0.140, 0);
  },

  // 54. SHWEDAGON PAGODA (MM)
  shwedagon_pagoda(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.134, 0.140, 0.022, hi ? 18 : 10, 'marbleWarm', 0, 0, 0);
    addCyl(ctx, 0.102, 0.108, 0.026, hi ? 18 : 10, 'gold', 0, 0.022, 0);
    addStupaBell(ctx, 0.072, 0.268, hi ? 18 : 10, 'gold', 0, 0.046, 0);
    addSphere(ctx, 0.012, 6, 5, 'torchGold', 0, 0.320, 0);
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI + Math.PI * 0.25;
      addCone(ctx, 0.020, 0.084, 7, 'gold', Math.cos(a) * 0.088, 0.022, Math.sin(a) * 0.088);
    }
    addBox(ctx, 0.030, 0.028, 0.014, 'lanternWarm', 0, 0.024, 0.090);
  },

  // 55. MOUNT EVEREST / SAGARMATHA (NP)
  mount_everest(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'granite', 0, 0, 0);
    addCone(ctx, 0.102, 0.292, 6, 'basalt', 0, 0.012, -0.010, 0, 0.2, 0);
    addCone(ctx, 0.074, 0.226, 6, 'snow', 0.008, 0.078, -0.004, 0, 0.2, 0);
    addCone(ctx, 0.062, 0.184, 6, 'graniteLt', -0.064, 0.012, 0.028);
    addCone(ctx, 0.054, 0.168, 6, 'snow',       0.064, 0.012, 0.022);
    addPoly(ctx, 'icosa', 0.030, 'iceBlue', -0.050, 0.028, 0.076, 1.3, 0.65, 1.0);
    addPoly(ctx, 'icosa', 0.026, 'snow',     0.054, 0.026, 0.070, 1.2, 0.60, 1.0);
    addCone(ctx, 0.016, 0.064, 6, 'snow', 0.030, 0.292, -0.010, 0, 0, -1.25);
    addCone(ctx, 0.018, 0.024, 5, 'torchGold', -0.016, 0.014, 0.088);
    addCyl(ctx, 0.003, 0.003, 0.050, 5, 'vermilion', 0.016, 0.014, 0.090);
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
    addVolcanoCone(ctx, 0.140, 0.104, 0.072, hi ? 14 : 8, 'granite', 0, 0, 0);
    addBox(ctx, 0.204, 0.068, 0.098, 'whitewash', 0, 0.066, 0);
    addBox(ctx, 0.168, 0.052, 0.084, 'marble',    0, 0.132, -0.004);
    addBox(ctx, 0.154, 0.015, 0.088, 'windowAmber', 0, 0.098, 0);
    addBox(ctx, 0.092, 0.088, 0.072, 'crimson', 0, 0.182, -0.006);
    addBox(ctx, 0.068, 0.018, 0.076, 'windowAmber', 0, 0.220, -0.006);
    addPyramid(ctx, 0.040, 0.028, 'gold', -0.024, 0.268, -0.006);
    addPyramid(ctx, 0.040, 0.028, 'gold',  0.024, 0.268, -0.006);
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
  }
};

export const rules = [];

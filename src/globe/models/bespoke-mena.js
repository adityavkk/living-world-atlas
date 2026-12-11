import * as THREE from 'three';

import { TWO_PI, HALF_PI, addBox, addCyl, addCone, addPyramid, addDome, addSphere, addTorus, addPoly, addStrut } from './primitives.js';

export const builders = {
  // 4. GREAT PYRAMIDS OF GIZA & SPHINX (EG) — TRUE 51.8° Broad Egyptian Proportions!
  giza_pyramids(ctx) {
    const hi = ctx.hi;
    // Warm sunlit Sahara desert plateau base + subtle undulating sand dunes
    addCyl(ctx, 0.146, 0.152, 0.012, hi ? 20 : 12, 'sandLight', 0, 0, 0);
    // Slightly elevated Giza limestone bedrock ridge under Khafre & Khufu
    addBox(ctx, 0.195, 0.008, 0.130, 'sandstone', 0.006, 0.010, -0.022, 0, 0.18, 0);

    // 1. GREAT PYRAMID OF KHUFU — TRUE 51.8° slope! (halfWidth=0.086, height=0.110 -> atan(110/86)=51.98 deg!)
    const khufuX = -0.032;
    const khufuZ = -0.028;
    const khufuHW = 0.086;
    const khufuH = 0.110;
    addPyramid(ctx, khufuHW, khufuH, 'sandstone', khufuX, 0.016, khufuZ);
    // Subtle limestone masonry terrace courses in diorama + golden pyramidion apex (exact 51.8°!)
    if (hi) {
      addBox(ctx, khufuHW * 1.94, 0.006, khufuHW * 1.94, 'travertine', khufuX, 0.016, khufuZ);
    }
    addPyramid(ctx, khufuHW * 0.18, khufuH * 0.18, 'gold', khufuX, 0.016 + khufuH * 0.822, khufuZ);

    // 2. PYRAMID OF KHAFRE — Authentic 52.8° slope + iconic smooth pale Tura limestone apex mantle!
    const khafreX = 0.056;
    const khafreZ = -0.010;
    const khafreHW = 0.070;
    const khafreH = 0.092;
    addPyramid(ctx, khafreHW, khafreH, 'sandstone', khafreX, 0.018, khafreZ);
    // Smooth pale limestone upper mantle (top 27% of Khafre!)
    addPyramid(ctx, khafreHW * 0.285, khafreH * 0.285, 'marbleWarm', khafreX, 0.018 + khafreH * 0.72, khafreZ);

    // 3. PYRAMID OF MENKAURE — Foreground left (true 51.3°!)
    const menkX = -0.068;
    const menkZ = 0.058;
    addPyramid(ctx, 0.038, 0.048, 'adobe', menkX, 0.012, menkZ);

    // 4. Three iconic Queen's Pyramids aligned in a crisp row beside Menkaure!
    for (let qIdx = 0; qIdx < 3; qIdx++) {
      addPyramid(ctx, 0.012, 0.0155, 'travertine', -0.096 + qIdx * 0.025, 0.012, 0.096);
    }

    // 5. SCULPTED RECLINING GREAT SPHINX facing forward-right in sunlit foreground!
    const spX = 0.038;
    const spZ = 0.072;
    const spRot = -0.26;
    const spGroup = new THREE.Group();
    spGroup.position.set(spX, 0.012, spZ);
    spGroup.rotation.y = spRot;
    const sCtx = { ...ctx, group: spGroup };
    // Reclining lion body & sculpted haunches
    addBox(sCtx, 0.056, 0.020, 0.022, 'travertine', -0.008, 0, 0);
    addBox(sCtx, 0.022, 0.014, 0.026, 'sandstone', -0.024, 0, 0);
    // Outstretched parallel lion paws & Dream Stele between them
    addBox(sCtx, 0.032, 0.009, 0.007, 'travertineLt', 0.028, 0, -0.008);
    addBox(sCtx, 0.032, 0.009, 0.007, 'travertineLt', 0.028, 0,  0.008);
    addBox(sCtx, 0.005, 0.013, 0.008, 'roseStone',    0.024, 0.002, 0);
    // Elevated chest & royal Nemes trapezoidal headdress + serene face
    addBox(sCtx, 0.018, 0.024, 0.020, 'travertine', 0.016, 0.016, 0);
    addCyl(sCtx, 0.011, 0.017, 0.022, 4, 'sandstone', 0.016, 0.030, 0, 0, Math.PI * 0.25, 0);
    addBox(sCtx, 0.012, 0.015, 0.012, 'travertineLt', 0.022, 0.032, 0);
    // Warm desert torch / Sound & Light uplight beside the Sphinx
    addSphere(sCtx, 0.006, 6, 4, 'lanternWarm', 0.044, 0.009, 0.014);
    ctx.group.add(spGroup);
  },

  // 13. KARNAK TEMPLE COMPLEX (EG) — Monumental Twin Sandstone Pylons + Hypostyle Papyrus Columns + Obelisk!
  karnak_temple(ctx) {
    const hi = ctx.hi;
    // Warm sunlit Luxor desert sandstone terrace
    addBox(ctx, 0.228, 0.014, 0.204, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.194, 0.008, 0.172, 'travertine', 0, 0.012, 0);

    // Monumental battered TWIN ENTRANCE PYLONS framing the sacred portal (front +Z)!
    const pY = 0.018;
    for (const px of [-0.056, 0.056]) {
      addCyl(ctx, 0.036, 0.044, 0.126, 4, 'sandstone', px, pY, 0.054, 0, Math.PI * 0.25, 0);
      addBox(ctx, 0.068, 0.010, 0.034, 'travertineLt', px, pY + 0.124, 0.054);
    }
    // Central monumental lintel portal & recessed temple threshold
    addBox(ctx, 0.054, 0.018, 0.026, 'travertine', 0, pY + 0.094, 0.054);
    addBox(ctx, 0.032, 0.092, 0.012, 'archShadow', 0, pY, 0.052);
    addBox(ctx, 0.022, 0.058, 0.014, 'lanternWarm', 0, pY + 0.006, 0.050);

    // GREAT HYPOSTYLE HALL: Avenue of towering carved sandstone papyrus-capital columns!
    const colXs = hi ? [-0.060, -0.024, 0.024, 0.060] : [-0.046, -0.018, 0.018, 0.046];
    const colZs = hi ? [0.004, -0.032, -0.068] : [0.002, -0.048];
    for (const cx of colXs) {
      const isCentral = Math.abs(cx) < 0.030;
      const colH = isCentral ? 0.136 : 0.104;
      for (const cz of colZs) {
        addCyl(ctx, 0.0085, 0.0105, colH, hi ? 8 : 6, 'sandstone', cx, pY, cz);
        // Flared open lotus/papyrus capital!
        addCyl(ctx, 0.0145, 0.0085, 0.012, hi ? 8 : 6, 'travertineLt', cx, pY + colH, cz);
      }
      // Surviving massive stone architrave lintel spanning each colonnade aisle
      addBox(ctx, 0.016, 0.012, 0.088, 'travertine', cx, pY + colH + 0.011, -0.032);
    }

    // Soaring pink-granite OBELISK OF HATSHEPSUT with gilded pyramidion rising behind the columns!
    addCyl(ctx, 0.006, 0.013, 0.214, 4, 'roseStone', 0, pY, -0.032, 0, Math.PI * 0.25, 0);
    addPyramid(ctx, 0.007, 0.022, 'gold', 0, pY + 0.214, -0.032);

    // Mini Avenue of Ram-Headed Sphinxes lining the entrance approach!
    for (const sx of [-0.026, 0.026]) {
      addBox(ctx, 0.012, 0.014, 0.024, 'travertineLt', sx, pY, 0.088);
    }
  },

  // 29. BURJ KHALIFA (AE)
  burj_khalifa(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.132, 0.138, 0.012, hi ? 18 : 10, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.082, 0.090, 0.020, 8, 'marble', 0, 0.010, 0);
    const wings = [0, TWO_PI / 3, (2 * TWO_PI) / 3];
    const tiers = [
      { h: 0.076, r: 0.034, offset: 0.028, y: 0.028 },
      { h: 0.072, r: 0.027, offset: 0.020, y: 0.102 },
      { h: 0.068, r: 0.020, offset: 0.014, y: 0.172 }
    ];
    for (let ti = 0; ti < tiers.length; ti++) {
      const t = tiers[ti];
      const mat = ti % 2 === 0 ? 'titanium' : 'glassSky';
      addCyl(ctx, t.r * 0.92, t.r, t.h, hi ? 10 : 6, mat, 0, t.y, 0);
      for (let wi = 0; wi < 3; wi++) {
        const a = wings[wi] + ti * 0.45;
        addCyl(ctx, t.r * 0.56, t.r * 0.62, t.h * (0.82 + wi * 0.08), hi ? 8 : 5, mat, Math.cos(a) * t.offset, t.y, Math.sin(a) * t.offset);
      }
    }
    addCyl(ctx, 0.013, 0.017, 0.068, hi ? 8 : 6, 'glassSky', 0, 0.238, 0);
    addCyl(ctx, 0.019, 0.019, 0.012, hi ? 10 : 6, 'beaconCyan', 0, 0.264, 0);
    addCone(ctx, 0.006, 0.066, 6, 'titanium', 0, 0.304, 0);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.368, 0);
  },

  // 34. HAGIA SOPHIA (TR)
  hagia_sophia(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.204, 0.016, 0.182, 'limestone', 0, 0, 0);
    addBox(ctx, 0.134, 0.096, 0.126, 'roseStone', 0, 0.016, 0);
    const dSegs = hi ? 14 : 8;
    addDome(ctx, 0.044, 0.82, dSegs, 5, 'slateRoof', 0, 0.108,  0.044);
    addDome(ctx, 0.044, 0.82, dSegs, 5, 'slateRoof', 0, 0.108, -0.044);
    addCyl(ctx, 0.058, 0.060, 0.030, dSegs, 'marbleWarm', 0, 0.110, 0);
    addCyl(ctx, 0.062, 0.062, 0.012, dSegs, 'windowAmber', 0, 0.116, 0);
    addDome(ctx, 0.060, 0.92, dSegs, 6, 'slateRoof', 0, 0.138, 0);
    addCyl(ctx, 0.0025, 0.004, 0.028, 5, 'gold', 0, 0.194, 0);
    const corners = [[-0.082, -0.072], [0.082, -0.072], [-0.082, 0.072], [0.082, 0.072]];
    for (const [mx, mz] of corners) {
      addCyl(ctx, 0.0085, 0.0115, 0.196, hi ? 8 : 5, 'marbleWarm', mx, 0.016, mz);
      addCyl(ctx, 0.013, 0.013, 0.008, hi ? 8 : 5, 'lanternWarm', mx, 0.162, mz);
      addCone(ctx, 0.0095, 0.062, hi ? 8 : 5, 'slateRoof', mx, 0.212, mz);
    }
  },

  // 35. PETRA TREASURY — AL-KHAZNEH (JO)
  petra_treasury(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 18 : 10, 'sandstone', 0, 0, 0);
    addBox(ctx, 0.196, 0.264, 0.086, 'roseStone', 0, 0.012, -0.036);
    addPoly(ctx, 'icosa', 0.062, 'terracotta', -0.080, 0.248, -0.034, 1.0, 0.85, 0.75);
    addPoly(ctx, 'icosa', 0.060, 'terracotta',  0.080, 0.242, -0.034, 1.0, 0.85, 0.75);
    for (const cx of [-0.052, -0.020, 0.020, 0.052]) {
      addCyl(ctx, 0.007, 0.008, 0.098, hi ? 8 : 6, 'sandstone', cx, 0.016, 0.018);
    }
    addBox(ctx, 0.130, 0.015, 0.024, 'roseStone', 0, 0.112, 0.016);
    addPyramid(ctx, 0.048, 0.028, 'sandstone', 0, 0.126, 0.016);
    addCyl(ctx, 0.023, 0.025, 0.068, hi ? 12 : 8, 'sandstone', 0, 0.138, 0.016);
    addCone(ctx, 0.025, 0.038, hi ? 12 : 8, 'roseStone', 0, 0.206, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone', -0.048, 0.138, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone',  0.048, 0.138, 0.016);
    addBox(ctx, 0.028, 0.058, 0.012, 'archShadow', 0, 0.016, 0.011);
    addBox(ctx, 0.018, 0.042, 0.014, 'lanternWarm', 0, 0.018, 0.012);
  },

  // 62. SOCOTRA ARCHIPELAGO — DRAGON'S BLOOD FOREST (YE) — Umbrella Dracaena Trees on Arid Limestone Plateau & Cove!
  socotra_dragons(ctx) {
    const hi = ctx.hi;
    // Shimmering Arabian Sea turquoise cove base + delicate white surf arc
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.118, 0.0036, 4, hi ? 18 : 10, 'waterFoam', 0, 0.013, 0.016, HALF_PI, 0, 0.15, Math.PI * 0.85);

    // Arid terraced pale limestone Diksam plateau cliffs rising cleanly above the front turquoise cove
    addCyl(ctx, 0.114, 0.126, 0.036, hi ? 14 : 9, 'travertine', 0, 0.010, -0.020);
    addCyl(ctx, 0.096, 0.106, 0.034, hi ? 14 : 9, 'limestone',  -0.006, 0.044, -0.026);
    addPoly(ctx, 'icosa', 0.034, 'sandstone', -0.072, 0.044,  0.016, 1.25, 0.72, 1.0);
    addPoly(ctx, 'icosa', 0.032, 'travertine', 0.074, 0.042,  0.006, 1.18, 0.70, 1.0);

    // Helper: Iconic Umbrella-Crowned Dragon's Blood Tree (Dracaena cinnabari)
    const addDragonTree = (x, yBase, z, s) => {
      const trunkH = 0.056 * s;
      const forkY = yBase + trunkH;
      const crownY = yBase + 0.094 * s;
      // Pale silvery-ochre stout trunk
      addCyl(ctx, 0.0072 * s, 0.0115 * s, trunkH, 7, 'travertineLt', x, yBase, z);
      // Iconic inverted-cone crown of upward-forking pale branches!
      const bCount = hi ? 6 : 4;
      for (let i = 0; i < bCount; i++) {
        const a = (i / bCount) * TWO_PI + 0.3;
        const bx = x + Math.cos(a) * 0.028 * s;
        const bz = z + Math.sin(a) * 0.028 * s;
        addStrut(ctx, [x, forkY - 0.004 * s, z], [bx, crownY + 0.004 * s, bz], 0.0042 * s, 0.0042 * s, 'limestone');
      }
      // Thick dense mushroom-umbrella evergreen crown!
      addCyl(ctx, 0.044 * s, 0.032 * s, 0.008 * s, hi ? 12 : 8, 'forestDark', x, crownY - 0.004 * s, z);
      addDome(ctx, 0.046 * s, 0.50, hi ? 12 : 8, 5, 'emerald', x, crownY + 0.002 * s, z);
      if (hi) {
        addDome(ctx, 0.032 * s, 0.42, 10, 4, 'olive', x + 0.006 * s, crownY + 0.012 * s, z - 0.004 * s);
      }
    };

    // 4 sculptural Dragon's Blood trees crowning the Diksam limestone plateau
    addDragonTree(-0.012, 0.076, -0.026, 1.42); // Hero ancient giant Dracaena
    addDragonTree( 0.056, 0.070, -0.010, 1.02); // East plateau Dracaena
    addDragonTree(-0.068, 0.062,  0.006, 0.92); // West cliff Dracaena
    addDragonTree( 0.014, 0.074, -0.072, 0.86); // North ridge Dracaena

    // 2 Endemic Socotra Bottle Trees (Adenium socotranum) with vivid pink Desert Rose blooms!
    addSphere(ctx, 0.014, 8, 6, 'sandstone', -0.032, 0.058,  0.046, 0.95, 1.45, 0.95);
    addSphere(ctx, 0.010, 7, 5, 'coralPink', -0.032, 0.080,  0.046, 1.25, 0.75, 1.20);
    addSphere(ctx, 0.012, 7, 5, 'sandstone',  0.042, 0.052,  0.044, 0.95, 1.38, 0.95);
    addSphere(ctx, 0.009, 6, 4, 'coralPink',  0.042, 0.070,  0.044, 1.20, 0.75, 1.15);

    // Warm golden limestone canyon glow
    addSphere(ctx, 0.0075, 6, 4, 'lanternWarm', 0.004, 0.054, 0.048);
  }
};

export const rules = [];

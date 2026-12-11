import { HALF_PI, addBox, addCyl, addCone, addVolcanoCone, addSphere, addTorus, addPoly, addOperaSail, addTree } from './primitives.js';

export const builders = {
  // 3. SYDNEY OPERA HOUSE (AU) — Sculpted Leaning Ribbed White Ceramic Sails + Bronze Glass Mouths!
  sydney_opera(ctx) {
    const hi = ctx.hi;
    // Shimmering turquoise-blue Sydney Harbour water rim + subtle foam wave arc
    addCyl(ctx, 0.146, 0.152, 0.010, hi ? 24 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.132, 0.003, 4, hi ? 20 : 10, 'waterFoam', 0, 0.011, 0, HALF_PI, 0, 0.2, Math.PI * 1.35);

    // Broad sculpted Bennelong Point stepped granite podium jutting into the harbour
    addBox(ctx, 0.236, 0.022, 0.148, 'travertine', 0, 0.008, 0.004);
    addBox(ctx, 0.182, 0.010, 0.126, 'travertineLt', -0.014, 0.028, 0.002);
    // Grand monumental forecourt entrance steps on right (+X)
    addBox(ctx, 0.032, 0.016, 0.104, 'marbleWarm', 0.106, 0.012, 0.002);
    addBox(ctx, 0.018, 0.008, 0.100, 'limestone', 0.120, 0.010, 0.002);

    const podiumY = 0.036;

    // CLUSTER 1: Concert Hall (back-left row, interlocking cascading sails leaning left/-X + back opposing sail!)
    addOperaSail(ctx, 0.068, 0.098, 0.138, 'operaSail', -0.048, podiumY, -0.026, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.078, 0.118, 0.172, 'operaSail', -0.012, podiumY, -0.026, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.060, 0.088, 0.118, 'marble',   0.024, podiumY, -0.026, -HALF_PI + 0.08, true);
    }
    // Opposing rear Concert Hall entry sail leaning opposite (+X)!
    addOperaSail(ctx, 0.056, 0.080, 0.106, 'operaSail',  0.044, podiumY, -0.026,  HALF_PI - 0.08, true);

    // CLUSTER 2: Joan Sutherland Theatre (front-right parallel row, slightly lower graceful nested trio!)
    addOperaSail(ctx, 0.056, 0.084, 0.114, 'operaSail', -0.042, podiumY,  0.034, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.064, 0.096, 0.138, 'operaSail', -0.008, podiumY,  0.034, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.046, 0.070, 0.090, 'marble',   0.028, podiumY,  0.034,  HALF_PI - 0.08, true);
      addOperaSail(ctx, 0.038, 0.054, 0.068, 'operaSail', 0.078, podiumY - 0.006, 0.024, -HALF_PI + 0.25, true);
    }

    // Warm golden foyer curtain-wall uplights nestled beneath the open shell mouths!
    addBox(ctx, 0.018, 0.028, 0.038, 'windowAmber', -0.074, podiumY + 0.004, -0.026);
    addBox(ctx, 0.018, 0.026, 0.034, 'windowAmber', -0.064, podiumY + 0.004,  0.034);
    addBox(ctx, 0.014, 0.020, 0.030, 'windowAmber',  0.064, podiumY + 0.004, -0.026);
  },

  // 43. MOUNT KILIMANJARO (TZ)
  kilimanjaro(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'savannaGrass', 0, 0, 0);
    addVolcanoCone(ctx, 0.136, 0.050, 0.242, hi ? 20 : 12, 'adobe', 0, 0.010, -0.008);
    addCone(ctx, 0.054, 0.144, 6, 'basalt', 0.066, 0.010, -0.024);
    addVolcanoCone(ctx, 0.086, 0.054, 0.088, hi ? 20 : 12, 'snow', 0, 0.170, -0.008);
    addCyl(ctx, 0.050, 0.053, 0.012, hi ? 18 : 12, 'iceBlue', 0, 0.254, -0.008);
    addTree(ctx, 'acacia', -0.070, 0.012, 0.076, 1.00);
    addTree(ctx, 'acacia',  0.064, 0.012, 0.080, 0.85);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', 0.012, 0.022, 0.098);
  },

  // 46. TABLE MOUNTAIN (ZA)
  table_mountain(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.126, 0.138, 0.028, hi ? 16 : 10, 'olive', 0, 0.012, 0);
    addBox(ctx, 0.184, 0.176, 0.090, 'travertine', 0, 0.038, -0.006);
    addBox(ctx, 0.188, 0.016, 0.094, 'sandstone',  0, 0.210, -0.006);
    addCone(ctx, 0.048, 0.142, 6, 'granite',   -0.096, 0.030, 0.014);
    addCone(ctx, 0.040, 0.118, 6, 'graniteLt',  0.096, 0.030, 0.024);
    addPoly(ctx, 'icosa', 0.038, 'snow', -0.042, 0.232, -0.002, 1.45, 0.42, 1.1);
    addPoly(ctx, 'icosa', 0.042, 'snow',  0.018, 0.236,  0.004, 1.55, 0.45, 1.1);
    addPoly(ctx, 'icosa', 0.032, 'snow',  0.066, 0.224,  0.016, 1.25, 0.40, 0.9);
    addBox(ctx, 0.052, 0.016, 0.018, 'windowAmber', 0, 0.038, 0.080);
  },

  // 51. ULURU / AYERS ROCK (AU)
  uluru_rock(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.014, hi ? 20 : 12, 'sandstone', 0, 0, 0);
    const core = addCyl(ctx, 0.098, 0.118, 0.194, hi ? 18 : 12, 'roseStone', 0, 0.012, 0);
    core.scale.set(1.18, 1, 0.72);
    const crown = addCyl(ctx, 0.082, 0.098, 0.044, hi ? 18 : 12, 'terracotta', 0, 0.204, 0);
    crown.scale.set(1.15, 1, 0.68);
    addBox(ctx, 0.024, 0.184, 0.020, 'terracottaDk', -0.056, 0.014, 0.066, -0.18,  0.20, 0);
    addBox(ctx, 0.024, 0.184, 0.020, 'terracottaDk',  0.040, 0.014, 0.068, -0.18, -0.15, 0);
    addTree(ctx, 'acacia', -0.080, 0.014, 0.084, 0.85);
    addSphere(ctx, 0.008, 6, 4, 'lanternWarm', 0.076, 0.022, 0.082);
  }
};

export const rules = [];

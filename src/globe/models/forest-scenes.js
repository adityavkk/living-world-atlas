import { addBox, addCyl, addDome, addPoly, addStrut, addTree } from './primitives.js';

// Suspension cables sag between the two viewing platforms. Sample both
// handrails and the walking surface on the same catenary.
function canopyWalk(ctx) {
  const spans = ctx.hi ? 24 : 12;
  const point = (t, side, rise) => [0.158 * (t - 0.5),
    0.093 + 0.042 * (Math.cosh(2 * t - 1) - 1) + 0.013 * t + rise, 0.033 + 0.011 * side];
  for (const side of [-1, 1]) {
    const x = side * 0.079, h = point((side + 1) / 2, 0, 0)[1];
    addCyl(ctx, 0.005, 0.009, h + 0.028, 7, 'woodDark', x, 0.01, 0.033);
    addCyl(ctx, 0.023, 0.021, 0.006, 10, 'woodWarm', x, h - 0.004, 0.033);
    addPoly(ctx, 'dodeca', 0.039, 'forestDark', x, h + 0.044, 0.033, 1.11, 0.52, 0.9);
    addPoly(ctx, 'icosa', 0.031, 'emeraldLt', x - 0.009, h + 0.056, 0.034, 1, 0.45, 1.1);
  }
  for (let i = 0; i < spans; i++) {
    const t = i / spans, next = (i + 1) / spans;
    addStrut(ctx, point(t, 0, 0), point(next, 0, 0), 0.003, 0.024, i % 2 ? 'woodWarm' : 'woodDark');
    for (const side of [-1, 1]) {
      addStrut(ctx, point(t, side, 0.018), point(next, side, 0.018), 0.0016, 0.0016, 'woodDark');
      if (!ctx.hi || !(i % 2)) addStrut(ctx, point(t, side, 0), point(t, side, 0.018), 0.0014, 0.0014, 'sandLight');
    }
  }
}

export function forestScene(ctx, variant) {
  if (!['walkway', 'palm_grove', 'mist_forest', 'botanic'].includes(variant)) return false;
  const garden = variant === 'botanic', palms = variant === 'palm_grove';
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 32 : 16, garden ? 'olive' : 'forestDark');
  if (garden) {
    addCyl(ctx, 0.109, 0.112, 0.003, 32, 'sandLight', 0, 0.012, 0);
    addCyl(ctx, 0.097, 0.098, 0.004, 32, 'emerald', 0, 0.012, 0);
    addCyl(ctx, 0.046, 0.048, 0.004, 20, 'turquoise', 0, 0.014, 0.012);
    for (let j = 0; j < 5; j++) {
      const angle = j * 1.16 + 0.29;
      for (let i = 0; i < 10; i++) {
        const a = angle + i * 0.072, r = 0.069 + i % 2 * 0.009;
        const x = Math.sin(a) * r, z = Math.cos(a) * r;
        addPoly(ctx, 'icosa', 0.011, 'forestDark', x, 0.019, z, 1.2, 0.84, 1);
        addPoly(ctx, 'icosa', 0.008, ['cherryBlossom','violetBloom','gold'][j % 3], x, 0.028, z, 0.98, 0.58, 1);
      }
    }
    for (let i = -3; i <= 3; i++) {
      const y = 0.033 - i * i * 0.0013;
      addBox(ctx, 0.015, 0.005, 0.022, 'woodWarm', i * 0.015, y, 0.026);
      for (const z of [0.016, 0.036]) addBox(ctx, 0.003, 0.019, 0.003, 'vermilion', i * 0.015, y, z);
    }
  } else {
    addCyl(ctx, 0.032, 0.032, 0.003, 18, 'turquoise', 0, 0.012, 0.042).scale.z = 2.78;
    for (const side of [-1,1]) {
      addDome(ctx, 0.068, palms ? 0.5 : 0.85, 12, 5, 'olive', side * 0.064, 0.011, -0.033);
      addDome(ctx, 0.055, 0.46, 12, 4, 'emerald', side * 0.078, 0.01, 0.056);
    }
  }
  if (variant === 'walkway') canopyWalk(ctx);
  if (variant === 'mist_forest' && ctx.form === 1) {
    // Exposed granitic dome above the forest at Voltzberg.
    addDome(ctx, 0.063, 2.91, ctx.hi ? 14 : 8, 7, 'graniteLt', -0.038, 0.011, -0.035);
    addPoly(ctx, 'dodeca', 0.032, 'granite', -0.051, 0.074, -0.011, 1.47, 1.88, 1.22);
  }
  const cloudRidge = variant === 'mist_forest' && ctx.form === 3;
  if (cloudRidge) {
    for (let j = -2; j <= 2; j++) {
      const x = j * 0.037;
      addDome(ctx, 0.048, 2.3 + Math.sin(j*2)*0.54, 10, 6, 'forestDark', x, 0.01, -0.053);
    }
  }
  for (let i = 0; i < (garden ? 8 : 24); i++) {
    const a = 1.34 + i * 2.4, r = garden ? 0.116 : 0.04 + (i % 7) * 0.012;
    const x = r * Math.sin(a), z = r * Math.cos(a);
    if (variant === 'mist_forest' && (i % 8 === ctx.form || ctx.form === 1 && x < 0 && z < 0.017)) continue;
    if (garden && z > 0.049 || !garden && z > 0 && Math.abs(x) < 0.033) continue;
    if (variant === 'walkway' && z > -0.001) continue;
    const h = cloudRidge ? 0.116 - 0.84*z + 0.037*Math.sin(42*x) :
      0.103 + 0.066 * Math.sin(i * 7.9) ** 2 - z * 0.56;
    if (palms || garden) {
      if (i % 2 === 0 && !garden) continue;
      const crown = garden ? h * 0.52 : h;
      addCyl(ctx, 0.0023, 0.004, crown - 0.045, 6, 'woodWarm', x, 0.012, z);
      addTree(ctx, 'palm', x, crown - 0.034, z, 0.94);
    } else {
      addCyl(ctx, 0.004, 0.009, h - 0.013, 6, 'woodWarm', x, 0.01, z);
      addPoly(ctx, 'dodeca', 0.032, i % 3 ? 'emerald' : 'forestDark', x, h, z, 1.05, 0.94, 1);
      if (ctx.hi) addPoly(ctx, 'icosa', 0.023, i % 2 ? 'olive' : 'emeraldLt', x + 0.008, h + 0.016, z, 1.2, 0.8, 1);
    }
  }
  return true;
}

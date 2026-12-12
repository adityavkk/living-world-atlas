import { addBox, addCyl, addGableRoof, addSphere, addTree, addPoly, addStrut, addArchedWall } from './primitives.js';

export function merchantQuarter(ctx, variant) {
  const port = variant === 'quayside';
  addCyl(ctx, 0.145, 0.15, 0.012, 28, port ? 'oceanDeep' : 'travertine');
  if (port) {
    addBox(ctx, 0.232, 0.016, 0.117, 'travertine', 0, 0.01, -0.029);
    addBox(ctx, 0.204, 0.003, 0.011, 'marbleWarm', 0, 0.025, 0.029);
    for (const x of [-0.08, 0.07]) {
      addBox(ctx, 0.022, 0.004, 0.065, 'woodWarm', x, 0.02, 0.064);
      for (const sign of [-1, 1]) for (const z of [0.04, 0.085]) {
        addCyl(ctx, 0.002, 0.002, 0.016, 6, 'woodDark', x + sign * 0.01, 0.012, z);
      }
    }
    addPoly(ctx, 'dodeca', 0.014, 'woodDark', -0.013, 0.014, 0.079, 2.7, 0.74, 1);
    addCyl(ctx, 0.001, 0.002, 0.072, 6, 'woodWarm', -0.014, 0.02, 0.079);
    for (let i = 0; i < 9; i++) {
      const w = 0.034 - 0.0037 * i;
      addBox(ctx, w, 0.006, 0.003, 'marbleWarm', -0.012 + w / 2, 0.03 + i * 0.006, 0.079);
    }
  }
  const base = port ? 0.026 : 0.012;
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.043, h = (port ? 0.084 : 0.065) + 0.012 * Math.sin(i * 4);
    if (!port && ctx.form === 1 && i % 2 === 0) {
      addBox(ctx, 0.036, 0.038, 0.054, 'whitewash', x, base + h, -0.044);
      addBox(ctx, 0.04, 0.003, 0.063, 'woodDark', x, base + h + 0.035, -0.044);
      for (const sign of [-1, 1]) addBox(ctx, 0.011, 0.017, 0.003, 'woodWarm', x + 0.009 * sign, base + h + 0.014, -0.016);
    }
    const material = ['pastelBlue', 'whitewash', 'ochrePlaza', 'pastelCoral', 'travertineLt'][i + 2];
    addBox(ctx, 0.042, h, 0.067, material, x, base, -0.044);
    addGableRoof(ctx, 0.044, 0.074, 0.016, port ? 'terracotta' : 'slateRoof', x, base + h, -0.044);
    if (port) addArchedWall(ctx, 0.042, 0.031, 0.008, 0.029, 0.026, material, x, base, 0.003);
    for (let floor = 0; floor < 2; floor++) {
      const y = base + floor * 0.033;
      for (const sign of [-1, 1]) {
        addBox(ctx, 0.01, 0.021, 0.003, floor ? 'windowAmber' : 'woodDark', x + sign * 0.009, y + 0.005, -0.01);
        if (!port) addBox(ctx, 0.003, 0.032, 0.003, 'woodDark', x + sign * 0.018, y, 0.002);
      }
      if (floor) {
        addBox(ctx, 0.044, 0.004, 0.017, 'woodWarm', x, y - 0.003, -0.003);
        addBox(ctx, 0.043, 0.002, 0.002, 'woodDark', x, y + 0.01, 0.004);
        for (let j = -2; j <= 2; j++) addBox(ctx, 0.0015, 0.011, 0.002, 'woodDark', x + j * 0.009, y, 0.004);
      }
    }
  }
  if (port) return;
  for (const x of [-0.083, 0.083]) {
    addTree(ctx, 'tropical', x, base, 0.07, 1.02);
    addCyl(ctx, 0.0015, 0.0023, 0.075, 6, 'woodDark', x, base, 0.039);
  }
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.012, y = 0.072 + x * x * 2;
    addSphere(ctx, 0.005, 8, 5, i % 2 ? 'lanternWarm' : 'crimson', x, y - 0.006, 0.039, 1, 1.3, 1);
    if (i < 6) addStrut(ctx, [x, y, 0.039], [x + 0.012, 0.072 + (x + 0.012) ** 2 * 2, 0.039], 0.001, 0.001, 'woodDark');
  }
}

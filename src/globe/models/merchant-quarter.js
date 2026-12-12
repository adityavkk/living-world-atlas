import { addBox, addCyl, addGableRoof, addSphere, addTree, addPoly, addStrut, addArchedWall, addDome } from './primitives.js';

// The waterfront can be a fortified quay, a continuous balcony street, a
// promenade market, a cupola square, timber stores or a river landing.
const waterfronts = [
  { piers: [-0.08, 0.07], lots: [-0.046, 0, 0.046, 0.092], height: 0.071 },
  { piers: [0.075], lots: [-0.086, -0.043, 0, 0.043, 0.086], height: 0.094 },
  { piers: [-0.078], lots: [-0.084, -0.028, 0.028, 0.084], height: 0.068 },
  { piers: [-0.082, 0.082], lots: [-0.087, -0.044, 0, 0.044, 0.087], height: 0.071 },
  { piers: [-0.085, 0, 0.085], lots: [-0.074, 0, 0.074], height: 0.062 },
  { piers: [0], lots: [-0.075, 0, 0.075], height: 0.044 }
];

function landing(ctx, form, plan) {
  addBox(ctx, 0.232, 0.016, 0.117, 'travertine', 0, 0.01, -0.029);
  addBox(ctx, 0.204, 0.003, 0.011, 'marbleWarm', 0, 0.025, 0.029);
  for (const x of plan.piers) {
    addBox(ctx, 0.022, 0.004, 0.065, 'woodWarm', x, 0.02, 0.064);
    for (const sign of [-1, 1]) for (const z of [0.04, 0.085]) {
      addCyl(ctx, 0.002, 0.002, 0.016, 6, 'woodDark', x + sign * 0.01, 0.012, z);
    }
  }
  if (form >= 4 || form === 2) {
    for (const x of form === 2 ? [0.012, 0.063] : [-0.04, 0.04]) {
      addPoly(ctx, 'dodeca', 0.01, 'woodDark', x, 0.014, 0.073, 1, 0.63, 3.3);
      addBox(ctx, 0.014, 0.008, 0.024, 'whitewash', x, 0.018, 0.076);
      addBox(ctx, 0.018, 0.003, 0.028, x < 0.03 ? 'vermilion' : 'pastelBlue', x, 0.026, 0.076);
    }
  } else {
    addPoly(ctx, 'dodeca', 0.014, 'woodDark', -0.013, 0.014, 0.079, 2.7, 0.74, 1);
    addCyl(ctx, 0.001, 0.002, 0.072, 6, 'woodWarm', -0.014, 0.02, 0.079);
    const top = [-0.014, 0.089, 0.079];
    addStrut(ctx, top, [-0.044, 0.019, 0.079], 0.0007, 0.0007, 'woodDark');
    for (let i = 0; i < 9; i++) {
      const w = 0.034 - 0.0037 * i;
      addBox(ctx, w, 0.006, 0.003, 'marbleWarm', -0.012 + w / 2, 0.03 + i * 0.006, 0.079);
    }
  }
  if (form === 0) {
    addCyl(ctx, 0.025, 0.032, 0.084, 10, 'limestone', -0.086, 0.026, -0.025);
    addCyl(ctx, 0.029, 0.028, 0.008, 10, 'travertineLt', -0.086, 0.11, -0.025);
    for (let i = 0; i < 10; i++) {
      const angle = i * Math.PI / 5;
      addBox(ctx, 0.009, 0.009, 0.007, 'limestone', -0.086 + 0.025 * Math.sin(angle),
        0.118, -0.025 + 0.025 * Math.cos(angle), 0, angle);
    }
    addBox(ctx, 0.005, 0.021, 0.004, 'ironDark', -0.086, 0.072, 0.002);
  }
  if (form === 2) for (let i = -2; i <= 2; i++) {
    const x = i * 0.042;
    for (const dx of [-0.016, 0.016]) addCyl(ctx, 0.001, 0.001, 0.025, 5, 'woodDark', x + dx, 0.026, 0.012);
    addBox(ctx, 0.033, 0.01, 0.013, 'woodWarm', x, 0.026, 0.012);
    addGableRoof(ctx, 0.04, 0.023, 0.009, i % 2 ? 'ochrePlaza' : 'vermilion', x, 0.051, 0.012);
  }
  if (form >= 4) for (const x of [-0.046, 0.048]) addTree(ctx, 'broadleaf', x, 0.026, 0.008, 0.85);
}

export function merchantQuarter(ctx, variant) {
  const port = variant === 'quayside';
  addCyl(ctx, 0.145, 0.15, 0.012, 28, port ? 'oceanDeep' : 'travertine');
  const form = ctx.form ?? 0;
  const plan = port ? waterfronts[form] : { lots: waterfronts[1].lots, height: 0.065 };
  if (port) landing(ctx, form, plan);
  const base = port ? 0.026 : 0.012;
  const timber = port && form >= 4;
  for (const [index, x] of plan.lots.entries()) {
    const i = index - 2;
    const civic = port && form === 3 && !x;
    const h = civic ? 0.108 : plan.height + (port ? 0.009 : 0.012) * Math.sin(i * 4);
    const z = timber ? (i % 2 ? -0.037 : -0.051) : port && form === 2 ? -0.054 : -0.044;
    const w = timber ? 0.061 : port && form === 2 ? 0.05 : 0.042;
    const front = z + 0.034;
    if (!port && ctx.form === 1 && i % 2 === 0) {
      addBox(ctx, 0.036, 0.038, 0.054, 'whitewash', x, base + h, -0.044);
      addBox(ctx, 0.04, 0.003, 0.063, 'woodDark', x, base + h + 0.035, -0.044);
      for (const sign of [-1, 1]) addBox(ctx, 0.011, 0.017, 0.003, 'woodWarm', x + 0.009 * sign, base + h + 0.014, -0.016);
    }
    const material = ['pastelBlue', 'whitewash', 'ochrePlaza', 'pastelCoral', 'travertineLt'][index];
    addBox(ctx, w, h, 0.067, material, x, base, z);
    if (civic || (port && form === 1)) {
      addBox(ctx, w + 0.002, 0.006, 0.071, 'marbleWarm', x, base + h, z);
      if (civic) {
        addCyl(ctx, 0.02, 0.02, 0.014, 12, 'whitewash', x, base + h + 0.006, z);
        addDome(ctx, 0.022, 1.05, 12, 6, 'verdigris', x, base + h + 0.02, z);
      }
    } else if (timber) {
      addGableRoof(ctx, 0.076, 0.068, 0.029, form === 4 ? 'slateRoof' : 'terracotta',
        x, base + h, z, Math.PI / 2);
      addBox(ctx, w, 0.004, 0.018, 'woodWarm', x, base + 0.029, front + 0.008, 0.16);
      for (const dx of [-0.027, 0.027]) addBox(ctx, 0.003, 0.029, 0.003, 'woodDark', x + dx, base, front + 0.014);
    } else addGableRoof(ctx, w + 0.002, 0.074, 0.016, port ? 'terracotta' : 'slateRoof', x, base + h, z);
    if (port && !timber) addArchedWall(ctx, w, 0.031, 0.008, 0.029, 0.026, material, x, base, front + 0.013);
    const floors = civic || (port && form === 1) ? 3 : timber && form === 5 ? 1 : 2;
    for (let floor = 0; floor < floors; floor++) {
      const y = base + floor * (port ? 0.029 : 0.033);
      for (const sign of [-1, 1]) {
        addBox(ctx, 0.01, 0.021, 0.003, floor ? 'windowAmber' : 'woodDark', x + sign * 0.009, y + 0.005, front);
        if (!port) addBox(ctx, 0.003, 0.032, 0.003, 'woodDark', x + sign * 0.018, y, 0.002);
      }
      if (floor) {
        addBox(ctx, w, 0.004, 0.017, 'woodWarm', x, y - 0.003, front + 0.007);
        addBox(ctx, w, 0.002, 0.002, 'woodDark', x, y + 0.01, front + 0.014);
        for (let j = -2; j <= 2; j++) addBox(ctx, 0.0015, 0.011, 0.002, 'woodDark', x + j * w * 0.22, y, front + 0.014);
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

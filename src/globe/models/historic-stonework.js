import { addBox, addCyl, addDome, addCone, addArchedWall, addGableRoof, addTree, addPoly, HALF_PI } from './primitives.js';

function arcade(ctx, x, z, y, bays, wall, depth = 0.008) {
  for (let i = 0; i < bays; i++) {
    const u = x + (i - (bays - 1) / 2) * 0.024;
    addArchedWall(ctx, 0.024, 0.035, depth, 0.014, 0.028, wall, u, y, z);
  }
}

// Enclosed courts in the Caucasus and Balkans, steep timber churches and
// low Romanesque naves have very different profiles from a Gothic west front.
export function sanctuary(ctx, variant) {
  const timber = variant === 'timber_church', cloister = variant === 'cloister';
  const wall = timber ? 'woodWarm' : cloister ? 'travertine' : 'limestone';
  const roof = timber ? 'woodDark' : 'terracottaDk';
  addCyl(ctx, 0.141, 0.15, 0.013, 24, 'olive');
  if (variant === 'crosses') {
    addDome(ctx, 0.124, 0.49, 18, 7, 'savannaGrass', 0, 0.012, 0);
    for (let i = 0; i < (ctx.hi ? 60 : 21); i++) {
      const a = 2.4 * i, r = 0.11 * Math.sqrt(i / (ctx.hi ? 60 : 21));
      const x = r * Math.sin(a), z = r * Math.cos(a);
      const h = 0.12 - 0.63 * r + 0.016 * Math.sin(7 * i);
      const y = 0.012 + 0.06 * Math.sqrt(1 - (r / 0.124) ** 2) - 0.006;
      const mat = ['woodWarm', 'woodDark', 'ironBronze', 'marbleWarm'][i % 4];
      addBox(ctx, 0.006, h, 0.005, mat, x, y, z);
      addBox(ctx, 0.39 * h, 0.006, 0.005, mat, x, y + 0.7 * h, z);
    }
    return;
  }
  if (cloister) {
    for (const sign of [-1, 1]) {
      addBox(ctx, 0.018, 0.04, 0.155, wall, sign * 0.094, 0.013, 0);
      addGableRoof(ctx, 0.163, 0.026, 0.015, roof, sign * 0.094, 0.053, 0, HALF_PI);
    }
    addBox(ctx, 0.176, 0.048, 0.026, wall, 0, 0.013, -0.078);
    addGableRoof(ctx, 0.185, 0.034, 0.018, roof, 0, 0.061, -0.078);
    arcade(ctx, 0, 0.085, 0.013, 8, wall, 0.018);
    addGableRoof(ctx, 0.195, 0.025, 0.012, roof, 0, 0.048, 0.085);
  }
  const h = timber ? 0.057 : 0.077;
  addBox(ctx, 0.081, h, 0.121, wall, 0, 0.013, 0);
  addGableRoof(ctx, 0.13, 0.097, timber ? 0.057 : 0.031, roof, 0, h + 0.013, 0, HALF_PI);
  for (const side of [-1, 1]) for (let i = -2; i <= 2; i++) {
    addBox(ctx, 0.003, h * 0.47, 0.008, 'windowAmber', side * 0.041, 0.021 + h * 0.24, i * 0.022);
  }
  addBox(ctx, 0.022, 0.04, 0.006, 'woodDark', 0, 0.013, 0.06);
  if (cloister || variant === 'basilica') {
    addBox(ctx, 0.127, h, 0.042, wall, 0, 0.013, -0.014);
    addGableRoof(ctx, 0.138, 0.056, 0.035, roof, 0, h + 0.013, -0.014);
    addCyl(ctx, 0.034, 0.036, 0.076, 12, wall, 0, 0.097, -0.014);
    for (let j = 0; j < 12; j++) {
      const a = j * Math.PI / 6;
      addBox(ctx, 0.006, 0.031, 0.003, 'archShadow', Math.sin(a) * 0.035, 0.133, Math.cos(a) * 0.035 - 0.014, 0, a);
    }
    if (cloister) addCone(ctx, 0.044, 0.062, 12, 'slateRoof', 0, 0.173, -0.014);
    else {
      addDome(ctx, 0.047, 1.09, 16, 8, 'verdigris', 0, 0.173, -0.014);
      arcade(ctx, 0, 0.081, 0.013, 6, wall);
      addBox(ctx, 0.146, 0.006, 0.025, 'travertineLt', 0, 0.048, 0.081);
      addCyl(ctx, 0.004, 0.007, 0.02, 8, 'gold', 0, 0.223, -0.014);
    }
  } else {
    const x = timber ? 0 : -0.065, z = timber ? 0.053 : -0.018;
    addBox(ctx, 0.044, 0.137, 0.044, wall, x, 0.013, z);
    addBox(ctx, 0.017, 0.035, 0.046, 'woodDark', x, 0.013, z);
    arcade(ctx, x, z, 0.15, 2, wall, 0.044);
    addBox(ctx, 0.055, 0.006, 0.055, wall, x, 0.185, z);
    addCone(ctx, 0.043, timber ? 0.087 : 0.032, 4, roof, x, 0.191, z, 0, Math.PI / 4);
    for (const sign of [-1, 1]) addTree(ctx, 'broadleaf', sign * 0.086, 0.013, 0.045, 1.08);
  }
}

export function courtyardCastle(ctx, variant) {
  const brick = variant === 'brick_keep', material = brick ? 'brick' : 'graniteLt';
  addCyl(ctx, 0.143, 0.15, 0.016, 24, 'olive');
  if (variant === 'ridge_fort') {
    for (let i = -2; i <= 2; i++) {
      const x = 0.044 * i, y = 0.056 - i * 0.014;
      addPoly(ctx, 'dodeca', 0.045, 'granite', x, y * 0.47, 0, 1.14, y * 15, 1.6);
      addBox(ctx, 0.046, 0.06, 0.058, material, x, y - 0.016, 0);
      for (let j = -1; j <= 1; j++) addBox(ctx, 0.009, 0.009, 0.01, 'limestone', x + j * 0.015, y + 0.044, 0.024);
      if (i % 2 === 0) {
        addBox(ctx, 0.055, 0.121, 0.061, 'limestone', x, y, -0.014);
        addBox(ctx, 0.007, 0.027, 0.063, 'archShadow', x, y + 0.079, -0.014);
        addBox(ctx, 0.061, 0.012, 0.069, material, x, y + 0.12, -0.014);
        for (let j = -1; j <= 1; j++) addBox(ctx, 0.012, 0.014, 0.011, material, x + j * 0.024, y + 0.132, 0.015);
      }
    }
    return;
  }
  for (const s of [-1, 1]) {
    addBox(ctx, 0.039, 0.076, 0.154, material, s * 0.074, 0.016, 0);
    addGableRoof(ctx, 0.159, 0.046, 0.031, 'terracottaDk', s * 0.074, 0.092, 0, HALF_PI);
    for (const t of [-1, 1]) {
      const x = s * 0.078, z = t * 0.071;
      addCyl(ctx, 0.023, 0.025, 0.123, 10, material, x, 0.016, z);
      addCyl(ctx, 0.026, 0.025, 0.009, 10, 'travertine', x, 0.131, z);
      if (brick) addCone(ctx, 0.03, 0.058, 10, 'terracottaDk', x, 0.14, z);
      else for (let j = 0; j < 8; j++) {
        const a = j * Math.PI / 4;
        addBox(ctx, 0.011, 0.011, 0.01, 'limestone', x + 0.02 * Math.sin(a), 0.14, z + 0.02 * Math.cos(a), 0, a);
      }
      addBox(ctx, 0.004, 0.022, 0.049, 'archShadow', x, 0.096, z);
    }
  }
  addArchedWall(ctx, 0.132, 0.068, 0.019, 0.032, 0.045, material, 0, 0.016, 0.077);
  addBox(ctx, 0.14, 0.128, 0.055, material, 0, 0.016, -0.046);
  addGableRoof(ctx, 0.15, 0.064, 0.043, 'terracotta', 0, 0.144, -0.046);
  for (let j = -3; j <= 3; j++) {
    addBox(ctx, 0.009, 0.025, 0.057, 'windowAmber', j * 0.017, 0.102, -0.046);
    addBox(ctx, 0.01, 0.009, 0.017, material, j * 0.017, 0.084, 0.077);
  }
}

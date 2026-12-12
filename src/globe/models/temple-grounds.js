import { imperialPalace } from './temple-cities.js';
import { HALF_PI, addBox, addCone, addCyl, addGableRoof, addLotusTower, addStrut, addStupaBell, addTree } from './primitives.js';
import { sides, stairs } from './architecture-details.js';

function chedi(ctx, x, z, r, tile) {
  for (let i = 0; i < 3; i++) {
    const b = r * (1.28 - 0.12 * i);
    addCyl(ctx, b * 0.94, b, r * 0.33, 12, i === 1 ? 'travertine' : tile, x, 0.014 + i * r * 0.33, z);
  }
  const y = 0.014 + r * 0.99;
  addStupaBell(ctx, r, r * 1.97, ctx.hi ? 18 : 10, tile, x, y, z);
  addBox(ctx, r * 0.64, r * 0.31, r * 0.64, tile, x, y + r * 1.39, z);
  addCone(ctx, r * 0.33, r * 1.87, 10, 'gold', x, y + r * 1.70, z);
  if (ctx.hi) for (let i = 0; i < 6; i++) {
    const b = r * (0.37 - i * 0.039);
    addCyl(ctx, b, b, 0.003, 10, 'ochrePlaza', x, y + r * (1.72 + i * 0.19), z);
  }
}

function sanctuary(ctx, x, z, tiers, roof) {
  addBox(ctx, 0.082, 0.046, 0.103, 'vermilion', x, 0.014, z);
  addBox(ctx, 0.025, 0.038, 0.007, 'woodDark', x, 0.014, z + 0.052);
  for (const s of sides) for (let i = -2; i <= 2; i++) {
    addCyl(ctx, 0.003, 0.004, 0.043, 7, 'gold', x + s * 0.045, 0.014, z + i * 0.027);
  }
  if (ctx.hi) for (let i = -2; i <= 2; i++) {
    addBox(ctx, 0.084, 0.019, 0.010, 'windowAmber', x, 0.027, z + i * 0.019);
  }
  for (let i = 0; i < tiers; i++) {
    const y = 0.052 + i * 0.021;
    const w = 0.130 - i * 0.022, d = 0.153 - i * 0.017;
    addGableRoof(ctx, d, w, 0.047, roof, x, y, z, HALF_PI);
    for (const s of sides) {
      addBox(ctx, 0.004, 0.004, d, 'gold', x + s * w / 2, y, z);
      const edge = z + s * d / 2;
      addStrut(ctx, [x, y + 0.047, edge], [x, y + 0.064, edge + s * 0.009], 0.005, 0.005, 'gold');
      for (const end of sides) addStrut(ctx, [x, y + 0.047, edge],
        [x + end * w / 2, y, edge], 0.004, 0.004, 'gold');
    }
  }
}

function khmerProcession(ctx) {
  // Paired galleries and a causeway climbing the terraces to the sanctuary.
  for (let i = 0; i < 3; i++) {
    addBox(ctx, 0.194 - i * 0.025, 0.020, 0.106 - i * 0.015, 'olive', 0, 0.014 + i * 0.020, -0.05 - i * 0.007);
  }
  stairs(ctx, 0.046, 0.014, 0.047, 0.006, 0.0085, 10);
  addBox(ctx, 0.044, 0.003, 0.082, 'sandstone', 0, 0.014, 0.088);
  for (const s of sides) {
    const x = s * 0.073;
    addBox(ctx, 0.055, 0.019, 0.082, 'adobe', x, 0.014, 0.051);
    for (const end of sides) {
      addBox(ctx, 0.012, 0.017, 0.082, 'sandstone', x + end * 0.021, 0.033, 0.051);
      addGableRoof(ctx, 0.083, 0.017, 0.011, 'granite', x + end * 0.021, 0.050, 0.051, HALF_PI);
    }
    for (let j = 0; j < 5; j++) addCyl(ctx, 0.002, 0.004, 0.018, 6, 'limestone', s * 0.027, 0.014, 0.054 + j * 0.017);
    addTree(ctx, 'tropical', s * 0.089, 0.034, -0.053, 0.86);
  }
  addBox(ctx, 0.103, 0.041, 0.052, 'adobe', 0, 0.074, -0.065);
  addBox(ctx, 0.023, 0.036, 0.006, 'archShadow', 0, 0.074, -0.039);
  addGableRoof(ctx, 0.110, 0.059, 0.021, 'sandstone', 0, 0.115, -0.065);
  addLotusTower(ctx, 0.025, 0.067, 10, 'granite', 0, 0.122, -0.065);
}

export function templeGrounds(ctx, form) {
  if (form === 8) return imperialPalace(ctx);
  addCyl(ctx, 0.147, 0.151, 0.014, 24, form === 10 ? 'emeraldLt' : 'travertineLt');
  if (form === 7) return khmerProcession(ctx);
  if (form === 10) {
    // The three royal chedis of Wat Phra Si Sanphet.
    for (let i = -1; i <= 1; i++) chedi(ctx, i * 0.084, -0.027, 0.033, 'limestone');
    for (const s of sides) for (let i = -3; i <= 3; i++) {
      addCyl(ctx, 0.005, 0.006, i % 3 ? 0.039 : 0.024, 8, 'brick', i * 0.03, 0.014, 0.072 + s * 0.023);
    }
    return;
  }
  if (form === 12) {
    // Kandy's octagonal pavilion and the long tiled roof behind the moat.
    addBox(ctx, 0.200, 0.003, 0.046, 'turquoise', 0, 0.014, 0.073);
    addBox(ctx, 0.204, 0.067, 0.086, 'whitewash', 0, 0.014, -0.023);
    for (let i = -4; i <= 4; i++) addBox(ctx, 0.012, 0.042, 0.090, 'woodDark', i * 0.021, 0.034, -0.023);
    addGableRoof(ctx, 0.218, 0.104, 0.045, 'terracotta', 0, 0.081, -0.023);
    addBox(ctx, 0.041, 0.014, 0.110, 'limestone', 0, 0.014, 0.072);
    addCyl(ctx, 0.043, 0.046, 0.061, 8, 'whitewash', -0.056, 0.014, 0.049);
    addCyl(ctx, 0.036, 0.036, 0.033, 8, 'woodDark', -0.056, 0.075, 0.049);
    if (ctx.hi) for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      addCyl(ctx, 0.002, 0.003, 0.033, 6, 'marble', -0.056 + 0.041 * Math.cos(a), 0.075, 0.049 + 0.041 * Math.sin(a));
    }
    addCone(ctx, 0.055, 0.047, 8, 'terracottaDk', -0.056, 0.108, 0.049);
    addCone(ctx, 0.005, 0.026, 8, 'gold', -0.056, 0.154, 0.049);
    return;
  }
  if (form === 9) {
    sanctuary(ctx, 0, -0.008, 3, 'ochrePlaza');
    addLotusTower(ctx, 0.021, 0.093, 12, 'gold', 0, 0.125, -0.008);
    for (const s of sides) chedi(ctx, s * 0.089, 0.049, 0.019, 'marble');
    return;
  }
  if (form === 11) {
    sanctuary(ctx, -0.039, 0.026, 2, 'terracottaDk');
    chedi(ctx, 0.059, -0.042, 0.045, 'gold');
    addTree(ctx, 'tropical', 0.071, 0.014, 0.061, 0.88);
    return;
  }
  sanctuary(ctx, 0.017, 0, 3, 'terracotta');
  chedi(ctx, -0.079, -0.061, 0.021, 'gold');
  addBox(ctx, 0.047, 0.033, 0.048, 'crimson', -0.082, 0.014, 0.035);
  addGableRoof(ctx, 0.063, 0.062, 0.037, 'terracottaDk', -0.082, 0.047, 0.035, HALF_PI);
  addTree(ctx, 'tropical', 0.099, 0.014, -0.045, 0.89);
}

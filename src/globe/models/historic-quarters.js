// Courtyard streets, coastal trading houses, and stepped hill settlements.
// Each profile has a distinct footprint and roofline even on the globe.
import { terrainStrips } from './nature-relief.js';
import { addBox, addCyl, addCone, addDome, addTree, addArchedWall, addPoly } from './primitives.js';

export function historicQuarter(ctx, variant) {
  const form = ctx.form || 0;
  const medina = variant === 'medina';
  const blue = variant === 'blue_medina', reef = variant === 'coral_port';
  const tower = variant === 'tower_houses', stone = variant === 'stone_quarter';
  const wall = blue ? 'pastelBlue' : stone ? 'limestone' : reef ? 'whitewash' : tower ? 'adobe' : 'adobe';
  const trim = blue ? 'cobalt' : reef ? 'woodWarm' : 'marbleWarm';
  addCyl(ctx, 0.144, 0.149, 0.012, 28, reef ? 'turquoise' : 'sandLight');
  if (reef) {
    addBox(ctx, 0.226, 0.018, 0.128, 'travertine', 0, 0.01, -0.019);
    addBox(ctx, 0.232, 0.004, 0.016, 'marbleWarm', 0, 0.028, 0.04);
    addBox(ctx, 0.021, 0.004, 0.078, 'woodWarm', -0.046, 0.021, 0.084);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      addCyl(ctx, 0.002, 0.0025, 0.017, 6, 'woodDark', -0.046 + s * 0.01, 0.011, 0.052 + 0.022 * i);
    }
    // A lateen-rigged dhow moored at the quay.
    addPoly(ctx, 'dodeca', 0.019, 'woodDark', 0.036, 0.015, 0.085, 2.18, 0.42, 0.68);
    addCyl(ctx, 0.001, 0.0015, 0.064, 6, 'woodWarm', 0.04, 0.02, 0.085);
    addCone(ctx, 0.023, 0.054, 3, 'marbleWarm', 0.032, 0.026, 0.085, 0, -0.4, -0.15).scale.z = 0.2;
  }
  if (blue) {
    for (let i = 0; i < 17; i++) {
      addBox(ctx, 0.039, 0.0036 * (i + 1), 0.013, i % 2 ? 'pastelBlue' : 'whitewash', 0, 0.012, 0.111 - i * 0.011);
    }
  }
  for (let row = 0; row < 3; row++) {
    const z = (reef ? 0.012 : 0.063) - row * (reef ? 0.037 : 0.061);
    const rise = blue ? row * 0.03 : 0;
    const base = reef ? 0.028 : 0.012;
    for (const side of [-1, 1]) for (let col = 0; col < 2; col++) {
      if (!row && col && side === 1 && !reef) continue;
      // Leave a waterfront landing or an open market square beside the lane.
      if (reef && !row && col && form % 2 && side === -1) continue;
      if (medina && row === 1 && !col && (form === 0 || form === 5)) continue;
      const x = side * (tower ? 0.024 + col * 0.042 : 0.042 + col * 0.048);
      const skyline = reef || medina ? form : 0;
      const extra = reef && form === 3 && row === 2 ? 2 : medina && form === 3 && row === 1 ? 1 : 0;
      const floors = (tower ? (form === 2 ? 7 : 4) : 1) + extra + ((row * 2 + col + side + 1 + skyline) % 3);
      const w = tower ? 0.036 : col ? 0.043 : 0.039, depth = reef ? 0.033 : 0.052;
      const h = floors * 0.026 + 0.011 + rise;
      const top = base + h;
      const color = blue && (row + col + side === 1) ? 'whitewash' : tower && (row + col) % 2 ? 'sandstone' : wall;
      addBox(ctx, w, h, depth, color, x, base, z);
      if (tower) addBox(ctx, w + 0.0006, 0.034, depth + 0.0006, 'whitewash', x, top - 0.034, z);
      addBox(ctx, w + 0.004, 0.003, depth + 0.004, blue ? 'whitewash' : trim, x, top, z);
      if (blue || reef) {
        addBox(ctx, w, 0.004, depth, 'travertineLt', x, top + 0.003, z);
        for (const s of [-1, 1]) {
          addBox(ctx, w, 0.007, 0.002, 'whitewash', x, top + 0.006, z + s * (depth / 2 - 0.001));
          addBox(ctx, 0.002, 0.007, depth - 0.004, 'whitewash', x + s * (w / 2 - 0.001), top + 0.006, z);
        }
      }
      else if (stone && !col && row) addDome(ctx, 0.019, 0.76, 12, 5, 'marbleWarm', x, top + 0.003, z);
      else addBox(ctx, w * 0.75, 0.004, depth * 0.74, 'travertine', x, top + 0.003, z);
      for (let i = 0; i < floors; i++) {
        const y = top - 0.019 - i * 0.026;
        if (tower) addBox(ctx, w + 0.0015, 0.002, depth + 0.0015, trim, x, y - 0.005, z);
        for (const s of [-1, 1]) {
          const glass = (row + i + side + s) % 3 === 0 ? 'windowAmber' : 'archShadow';
          addBox(ctx, 0.007, 0.011, depth + 0.0016, glass, x + s * 0.009, y, z);
          addBox(ctx, w + 0.001, 0.009, 0.006, 'archShadow', x, y, z + s * 0.008);
          if (ctx.hi) {
            addBox(ctx, 0.011, 0.0018, 0.004, trim, x + s * 0.009, y - 0.002, z + depth / 2);
            if (tower) addDome(ctx, 0.0046, 0.78, 6, 3, trim, x + s * 0.009, y + 0.011, z + depth / 2);
          }
        }
        if (reef && i === 0 && row === 0) {
          addBox(ctx, w, 0.003, 0.011, 'woodDark', x, y - 0.004, z + 0.02);
          for (let k = -3; k <= 3; k++) addBox(ctx, 0.001, 0.009, 0.001, trim, x + k * 0.006, y - 0.002, z + 0.025);
          addBox(ctx, w, 0.0016, 0.002, trim, x, y + 0.007, z + 0.025);
        }
      }
      if (row === 0) {
        addBox(ctx, 0.013, 0.02, 0.003, blue ? 'cobalt' : 'woodDark', x, base, z + depth / 2);
        addArchedWall(ctx, 0.022, 0.024, 0.005, 0.012, 0.02, trim, x, base, z + depth / 2 + 0.003);
      }
    }
  }
  if (reef && form % 2) addTree(ctx, 'palm', -0.093, 0.028, 0.009, 1.1);
  if (stone && form === 6) {
    // A covered market through the limestone quarter of Nablus. Soap
    // bars dry in tapering open rings beside the front workshop.
    for (let i = 0; i < 6; i++) {
      const z = 0.088 - i*0.032;
      addArchedWall(ctx, 0.046, 0.051, 0.032, 0.036, 0.046, wall, 0, 0.012, z);
      addDome(ctx, 0.016, 0.53, 10, 4, 'travertine', 0, 0.063, z);
    }
    for (const [x,z] of [[0.085,0.058],[0.064,0.093],[0.101,0.023]]) {
      for (let i = 0; i < 9; i++) {
        const radius = 0.015 - 0.0009*i;
        const count = ctx.hi ? 9 : 5;
        for (let j = 0; j < count; j++) {
          const a = (j+0.5*(i%2))*2*Math.PI/count;
          addBox(ctx, radius*5.9/count, 0.004, 0.0045, i%2 ? 'marbleWarm' : 'sandLight',
            x+radius*Math.sin(a), 0.012+i*0.004, z+radius*Math.cos(a), 0, a);
        }
      }
    }
    return;
  }
  if (!reef && !tower) {
    addArchedWall(ctx, 0.057, 0.052, 0.032, 0.031, 0.042, wall, 0, blue ? 0.042 : 0.012, -0.004);
    const y = blue ? 0.07 : 0.012;
    addBox(ctx, 0.042, 0.125, 0.041, wall, 0, y, -0.077);
    addBox(ctx, 0.048, 0.007, 0.048, trim, 0, y + 0.122, -0.077);
    addBox(ctx, 0.029, 0.025, 0.029, wall, 0, y + 0.129, -0.077);
    if (medina && form === 4) {
      addBox(ctx, 0.036, 0.047, 0.034, wall, 0, y + 0.154, -0.077);
      for (const x of [-0.01, 0, 0.01]) addBox(ctx, 0.005, 0.039, 0.035, 'archShadow', x, y + 0.158, -0.077);
      addBox(ctx, 0.04, 0.005, 0.038, trim, 0, y + 0.201, -0.077);
    } else addDome(ctx, 0.016, 1, 12, 5, stone ? 'limestone' : 'verdigris', 0, y + 0.154, -0.077);
    addTree(ctx, blue || stone ? 'cypress' : 'palm', 0.093, 0.012, 0.067, 1.16);
  }
}

function nisaColumns(ctx) {
  const n = ctx.hi ? 40 : 24;
  const stone = terrainStrips(ctx, `nisa_${n}`);
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    const x = -0.017 + side * 0.019, z = end * 0.017;
    const intact = end < 0;
    const top = intact ? 0.141 : 0.108 + 0.015 * side;
    addBox(ctx, 0.021, 0.006, 0.021, 'limestone', x, 0.059, z);
    addCyl(ctx, 0.008, 0.011, 0.007, 12, 'travertineLt', x, 0.065, z);
    let previous;
    for (let i = 0; i <= n; i++) {
      const a = 2 * Math.PI * i / n;
      const r = [0.0074, 0.00645, 0.0062, 0.00645][i % 4];
      const point = (y, scale) => [x + scale * r * Math.sin(a), y, z + scale * r * Math.cos(a)];
      const chip = intact ? 0 : 0.004 * Math.sin(a) + 0.001 * Math.cos(4 * a);
      const row = [point(0.072, 1), point(top + chip, 0.83), point(top, 0)];
      stone.join(previous, row, ['limestone', 'travertineLt'], true);
      previous = row;
    }
    if (intact) {
      addCyl(ctx, 0.011, 0.006, 0.007, 12, 'travertineLt', x, top, z);
      addBox(ctx, 0.022, 0.005, 0.022, 'limestone', x, top + 0.007, z);
    } else addPoly(ctx, 'dodeca', 0.009, 'limestone', x + 0.061, 0.064, z, 0.9, 0.76, 1.75, 1);
  }
  stone.finish();
}

export function excavation(ctx, cliffs) {
  addCyl(ctx, 0.14, 0.147, 0.012, 24, 'sandLight');
  if (!cliffs && ctx.form === 2) {
    // Merv's corrugated earthen walls, broken at the entry.
    addCyl(ctx, 0.1, 0.133, 0.032, 20, 'sandstone', 0, 0.012, 0).userData.earthwork = true;
    for (const side of [-1, 1]) {
      for (let i = -4; i <= 4; i++) {
        if (side > 0 && !i) continue;
        const h = 0.092 + 0.011 * Math.sin(i * 3.7 + side) - (side > 0 && i > 1 ? 0.04 : 0);
        addBox(ctx, 0.0195, h - 0.006, 0.013, 'sandstone', i * 0.019, 0.04, side * 0.046);
        addCyl(ctx, 0.009, 0.014, h, 9, 'adobe', i * 0.019, 0.035, side * 0.052);
        const x = i * 0.019;
        addPoly(ctx, 'dodeca', 0.009, 'adobe', x, h + 0.033, side * 0.051, 1, 0.56, 1.13, i);
        if (i % 2 && h > 0.065) {
          addBox(ctx, 0.004, 0.012, 0.002, 'archShadow', x, h + 0.006, side * 0.0624);
          addArchedWall(ctx, 0.009, 0.017, 0.003, 0.004, 0.013, 'adobe', x, h + 0.005, side * 0.063);
        }

      }
      for (let i = -2; i <= 2; i++) {
        addCyl(ctx, 0.01, 0.014, 0.079 - 0.012 * i, 9, 'adobe', side * 0.076, 0.036, i * 0.018);
      }
      for (let j = -1; j <= 1; j++) {
        addArchedWall(ctx, 0.029, 0.041 - 0.005 * j, 0.009, 0.014, 0.026, 'adobe',
          side * 0.029, 0.044, j * 0.029, Math.PI / 2);
      }
      for (let j = 0; j < 6; j++) {
        const r = 0.006 + 0.003 * Math.sin(j * 5 + side);
        addPoly(ctx, 'dodeca', r, 'adobe', side * (0.024 + j * 0.0075), 0.044, 0.065 + r, 1.23, 0.86, 1.3, j);
      }
    }
    addArchedWall(ctx, 0.03, 0.055, 0.018, 0.015, 0.035, 'sandstone', 0, 0.044, 0.052);
    addArchedWall(ctx, 0.023, 0.044, 0.006, 0.015, 0.035, 'adobe', 0, 0.044, 0.063);
    addBox(ctx, 0.033, 0.004, 0.022, 'terracottaDk', 0, 0.098, 0.053);
    for (let i = 0; i < 5; i++) addBox(ctx, 0.034, 0.0064 * (i + 1), 0.012, 'sandstone', 0, 0.012, 0.115 - i * 0.011);
    return;
  }
  if (!cliffs && ctx.form === 3) {
    // Nisa's raised enclosure and roofless halls.
    addCyl(ctx, 0.111, 0.141, 0.047, 17, 'sandstone', 0, 0.012, 0).userData.earthwork = true;
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * i / 6;
      const h = 0.033 - 0.017 * Math.cos(a);
      if (i) {
        addBox(ctx, 0.055, h, 0.013, 'adobe', 0.098 * Math.sin(a), 0.059, 0.098 * Math.cos(a), 0, a);
        addBox(ctx, 0.054, 0.0025, 0.014, 'sandstone', 0.098 * Math.sin(a), 0.059 + h, 0.098 * Math.cos(a), 0, a);
      } else addArchedWall(ctx, 0.055, 0.028, 0.013, 0.023, 0.02, 'adobe', 0, 0.059, 0.098);
      addBox(ctx, 0.015, h + 0.012, 0.019, 'adobe', 0.1 * Math.sin(a + Math.PI / 12), 0.059, 0.1 * Math.cos(a + Math.PI / 12), 0, a);
    }
    nisaColumns(ctx);
    for (const side of [-1, 1]) {
      addBox(ctx, 0.012, 0.016, 0.086, 'sandstone', -0.017 + side * 0.039, 0.059, 0);
      addBox(ctx, 0.026, 0.011, 0.011, 'sandstone', -0.017 + side * 0.026, 0.059, 0.038);
    }
    addBox(ctx, 0.071, 0.025, 0.012, 'sandstone', -0.017, 0.059, -0.038);
    return;
  }
  if (cliffs) {
    for (let i = -7; i <= 7; i++) {
      const x = i * 0.016, h = 0.138 + 0.027 * Math.cos(i * 1.42);
      addPoly(ctx, 'dodeca', 0.04, i % 2 ? 'sandstone' : 'adobe', x, h / 2, -0.033, 0.57, h * 15, 1.32);
      for (let j = 0; j < 3; j++) addBox(ctx, 0.006, 0.008, 0.007, 'archShadow', x, 0.023 + j * 0.021, 0.014);
    }
    for (const s of [-1, 1]) {
      addBox(ctx, 0.027, 0.083, 0.006, 'woodDark', s * 0.051, 0.015, 0.018);
      addArchedWall(ctx, 0.044, 0.115, 0.027, 0.025, 0.083, 'sandstone', s * 0.051, 0.012, 0.032);
    }
  }
  for (let i = -3; i <= 3; i++) for (let j = cliffs ? 1 : -2; j <= 2; j++) {
    if (!cliffs && ((i + 5) * 17 + j * 7 + ctx.form) % 5 === 0) continue;
    const x = 0.03 * i, z = j * 0.033;
    const y = 0.012;
    addBox(ctx, 0.029, 0.014, 0.004, 'adobe', x, y, z);
    addBox(ctx, 0.004, 0.009 + 0.004 * Math.abs(i), 0.033, 'brick', x - 0.013, y, z + 0.016);
  }
  if (cliffs) return;
  if (ctx.form % 2) {
    for (let i = 0; i < 3; i++) {
      addBox(ctx, 0.083 - i * 0.013, 0.018, 0.054 - i * 0.012, 'adobe', 0.034, 0.012 + i * 0.018, -0.025);
    }
    return;
  }
  for (let i = 0; i < 4; i++) addCyl(ctx, 0.042 - i * 0.007, 0.05 - i * 0.007, 0.022, 16, 'sandstone', -0.036, 0.012 + i * 0.022, -0.042);
}

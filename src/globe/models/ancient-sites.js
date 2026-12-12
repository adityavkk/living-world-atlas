import { ExtrudeGeometry, Shape } from 'three';
import { HALF_PI, attachMesh, addBox, addCyl, addDome, addSphere, addTorus, addPoly, addStrut, addGableRoof, addArchedWall, addTree } from './primitives.js';
import { sides, taper, stairs } from './architecture-details.js';

// Build the seating and both storeys of arcades around the same ellipse.
// The half-circle theatre has an open stage across the diameter.
function theatre(ctx, arena) {
  const bays = arena ? 18 : 10;
  const span = arena ? Math.PI * 2 : Math.PI;
  const depth = arena ? 0.72 : 1;
  const z = arena ? 0 : 0.036;
  const rows = ctx.hi ? 8 : 5;
  for (let row = 0; row < rows; row++) {
    attachMesh(ctx, `seats_${arena}_${rows}_${row}`, () => {
      const arc = new Shape();
      const r = 0.045 + 0.069 * row / rows;
      const steps = bays * (ctx.hi ? 3 : 2);
      for (let i = 0; i <= steps; i++) {
        const a = i * span / steps;
        if (!i) arc.moveTo(r, 0);
        else arc.lineTo(r * Math.cos(a), r * Math.sin(a));
      }
      const outer = r + 0.069 / rows;
      for (let i = steps; i >= 0; i--) {
        const a = i * span / steps;
        arc.lineTo(outer * Math.cos(a), outer * Math.sin(a));
      }
      return new ExtrudeGeometry(arc, { depth: (row + 1) * 0.071 / rows, bevelEnabled: false });
    }, row % 2 ? 'travertine' : 'marbleWarm', 0, 0.014, z, -HALF_PI, 0, 0, 1, depth, 1);
  }
  const point = i => [0.122 * Math.cos(i * span / bays), -0.122 * depth * Math.sin(i * span / bays)];
  for (let i = 0; i < bays; i++) {
    const [x0, z0] = point(i), [x1, z1] = point(i + 1);
    const x = (x0 + x1) / 2, centre = z + (z0 + z1) / 2;
    const angle = Math.atan2(z0 - z1, x1 - x0);
    const w = Math.hypot(x1 - x0, z1 - z0) + 0.002;
    const levels = arena && i < 11 ? 3 : 2;
    for (let j = 0; j < levels; j++) {
      addArchedWall(ctx, w, 0.042, 0.013, w * 0.64, 0.035, 'limestone', x, 0.014 + j * 0.042, centre, angle);
      if (ctx.hi || j === levels - 1) addBox(ctx, w, 0.004, 0.017, 'marbleWarm', x, 0.053 + j * 0.042, centre, 0, angle);
    }
  }
  if (arena) return;
  addBox(ctx, 0.170, 0.016, 0.049, 'travertine', 0, 0.014, 0.066);
  for (let i = -2; i <= 2; i++) {
    addArchedWall(ctx, 0.031, 0.055, 0.012, 0.021, 0.045, 'limestone', i * 0.031, 0.030, 0.080);
  }
  addBox(ctx, 0.161, 0.008, 0.019, 'marbleWarm', 0, 0.085, 0.080);
  for (const s of sides) addTree(ctx, 'cypress', s * 0.102, 0.014, 0.074, 1.16);
}

function colonnade(ctx, form) {
  const columns = [4, 6, 5, 3][form];
  const height = [0.126, 0.101, 0.144, 0.113][form];
  const spacing = 0.144 / (columns - 1);
  const top = 0.068 + height;
  const kept = [2, 6, 1, 2][form];
  for (const z of [-0.046, 0.046]) for (let i = 0; i < columns; i++) {
    const x = -0.072 + i * spacing;
    const intact = z < 0 || i < kept;
    const h = height * (intact ? 1 : i % 2 ? 0.26 : 0.57);
    const radius = Math.min(0.013, spacing * 0.32);
    addBox(ctx, radius * 2.5, 0.009, radius * 2.5, 'travertine', x, 0.044, z);
    addCyl(ctx, radius * 0.78, radius, h, ctx.hi ? 12 : 8, 'marbleWarm', x, 0.053, z);
    if (ctx.hi) for (let j = 0.032; j < h; j += 0.032) {
      const r = radius * (1.04 - 0.22 * j / h);
      addCyl(ctx, r, r, 0.002, 12, 'travertine', x, 0.053 + j, z);
    }
    if (!intact) continue;
    addCyl(ctx, radius * 1.23, radius * 0.78, 0.009, 8, 'travertineLt', x, top - 0.015, z);
    addBox(ctx, radius * 2.5, 0.006, radius * 2.5, 'marble', x, top - 0.006, z);
  }
  const length = (kept - 1) * spacing;
  addBox(ctx, length + 0.036, 0.020, 0.032, 'travertine', -0.072 + length / 2, top, 0.046);
  addBox(ctx, 0.032, 0.020, 0.060, 'travertine', -0.072, top, 0);
  if (form === 3) {
    // Only the end lintels survive. The central arch is visible through the gaps.
    addArchedWall(ctx, 0.110, 0.098, 0.033, 0.056, 0.079, 'limestone', 0, 0.044, 0);
    addBox(ctx, 0.121, 0.011, 0.041, 'travertine', 0, 0.142, 0);
    return;
  }
  addBox(ctx, 0.180, 0.020, 0.032, 'travertine', 0, top, -0.046);
  const full = form === 1;
  const depth = full ? 0.130 : 0.038, centre = full ? 0 : -0.046;
  addBox(ctx, 0.188, 0.007, depth, 'marbleWarm', 0, top + 0.020, centre);
  if (form !== 2) {
    addGableRoof(ctx, depth, 0.184, 0.033, 'limestone', 0, top + 0.027, centre, HALF_PI);
    for (const s of sides) addStrut(ctx, [0, top + 0.060, centre], [s * 0.096, top + 0.026, centre], 0.006, depth + 0.003, 'marble');
  }
  if (full) {
    addBox(ctx, 0.113, height + 0.044, 0.052, 'travertine', 0, 0.044, 0);
    addBox(ctx, 0.028, height * 0.71, 0.054, 'archShadow', 0, 0.044, 0);
    stairs(ctx, 0.089, 0.014, 0.116, 0.006, 0.011, 5);
  } else {
    addCyl(ctx, 0.012, 0.013, 0.068, 8, 'marbleWarm', -0.018, 0.057, 0.010, HALF_PI, 0, -HALF_PI);
    for (const x of [-0.062, -0.030, 0.034]) addBox(ctx, 0.026, 0.013, 0.020, 'travertine', x, 0.014, 0.093, 0, x * 12);
  }
}

function timgad(ctx) {
  // The decumanus runs under the carriage arch. Cross streets separate
  // the open paving of the forum from the smaller excavated city blocks.
  addBox(ctx, 0.057, 0.003, 0.270, 'granite', 0, 0.014, 0);
  for (const z of [-0.087, 0.020, 0.075]) {
    addBox(ctx, 0.192, 0.002, 0.013, 'graniteLt', 0, 0.014, z);
  }
  if (ctx.hi) for (let i = -7; i <= 7; i++) {
    for (const s of sides) addBox(ctx, 0.026, 0.002, 0.016, i % 3 ? 'graniteLt' : 'limestone',
      s * 0.014, 0.017, i * 0.0175 + s * 0.004);
  }
  addBox(ctx, 0.068, 0.005, 0.043, 'travertineLt', -0.081, 0.014, 0.047);
  for (const s of sides) {
    addBox(ctx, 0.011, 0.006, 0.226, 'travertine', s * 0.035, 0.014, 0);
    for (let i = 0; i < 5; i++) {
      const z = 0.005 + i * 0.026;
      const broken = i === (s < 0 ? 2 : 3);
      addCyl(ctx, 0.004, 0.005, broken ? 0.016 : 0.047, 8, 'limestone', s * 0.035, 0.020, z);
      if (!broken) addBox(ctx, 0.012, 0.005, 0.012, 'travertineLt', s * 0.035, 0.067, z);
    }
    for (const z of [-0.106, 0.094, 0.046]) {
      if (z === 0.046 && s < 0) continue;
      const count = z === 0.046 ? 3 : z < 0 ? 1 : 2;
      const x = s * (0.045 + count * 0.012);
      for (const end of sides) addBox(ctx, count * 0.024, 0.010, 0.005, 'adobe', x, 0.014, z + end * 0.013);
      for (let j = 0; j <= count; j++) addBox(ctx, 0.005, j % 2 ? 0.016 : 0.011, 0.024,
        'sandstone', s * (0.045 + j * 0.024), 0.014, z);
    }
  }
  for (let i = 0; i < 4; i++) {
    addCyl(ctx, 0.004, 0.005, i === 2 ? 0.012 : 0.034, 7, 'marbleWarm', -0.053 - i * 0.019, 0.019, 0.030);
  }

  // Recessed attic niches and curved pediments over the pedestrian arches.
  const z = -0.044;
  addArchedWall(ctx, 0.072, 0.107, 0.033, 0.054, 0.088, 'sandstone', 0, 0.017, z);
  for (const s of sides) {
    const x = s * 0.066;
    addArchedWall(ctx, 0.060, 0.107, 0.033, 0.029, 0.053, 'sandstone', x, 0.017, z);
    addBox(ctx, 0.019, 0.026, 0.035, 'ironBronze', x, 0.081, z);
    for (const face of sides) {
      const front = z + face * 0.023;
      addBox(ctx, 0.058, 0.007, 0.021, 'travertine', x, 0.117, front);
      addTorus(ctx, 0.031, 0.003, 5, ctx.hi ? 14 : 8, 'travertineLt',
        x, 0.106, front + face * 0.009, 0, 0, 0.54, Math.PI - 1.08);
      for (const offset of sides) {
        const cx = x + offset * 0.022;
        addBox(ctx, 0.014, 0.021, 0.016, 'adobe', cx, 0.017, front);
        addCyl(ctx, 0.005, 0.006, 0.072, 8, 'travertineLt', cx, 0.038, front);
        addCyl(ctx, 0.008, 0.005, 0.007, 8, 'limestone', cx, 0.110, front);
        if (ctx.hi) addBox(ctx, 0.026, 0.004, 0.015, 'travertine', x, 0.077 + (offset + 1) * 0.015, front);
      }
    }
  }
  addBox(ctx, 0.198, 0.007, 0.040, 'travertineLt', 0, 0.124, z);
  addBox(ctx, 0.189, 0.014, 0.031, 'adobe', 0, 0.131, z);
  addBox(ctx, 0.194, 0.004, 0.036, 'travertine', 0, 0.145, z);
  if (ctx.hi) for (const face of sides) {
    addTorus(ctx, 0.031, 0.003, 5, 18, 'travertine', 0, 0.078, z + face * 0.017, 0, 0, 0, Math.PI);
    addBox(ctx, 0.010, 0.012, 0.006, 'limestone', 0, 0.105, z + face * 0.019);
  }
}

export const ancientSites = {
  ancient_ruins(ctx, { form = 0 } = {}) {
    addCyl(ctx, 0.140, 0.148, 0.014, 16, 'sandLight');
    if (form === 6) return timgad(ctx);
    if (form >= 4) return theatre(ctx, form === 5);
    for (let i = 0; i < 3; i++) addBox(ctx, 0.212 - i * 0.012, 0.010, 0.152 - i * 0.012,
      i === 1 ? 'travertine' : 'limestone', 0, 0.014 + i * 0.010, 0);
    colonnade(ctx, form);
  },

  stepped_pyramid(ctx, { form = 0 } = {}) {
    if (form === 4) {
      // A stepped earthen tower with exposed timber ends on all four faces.
      addCyl(ctx, 0.143, 0.150, 0.012, 16, 'sandLight');
      addBox(ctx, 0.192, 0.042, 0.151, 'adobe', 0, 0.012, 0);
      addBox(ctx, 0.028, 0.037, 0.006, 'archShadow', 0, 0.012, 0.075);
      for (let i = 0; i < 3; i++) {
        const w = 0.132 - 0.033 * i;
        const y = 0.054 + i * 0.062;
        taper(ctx, w, w - 0.022, 0.062, 'adobe', 0, y, 0);
        for (const side of sides) {
          for (const row of ctx.hi ? [0.014, 0.038] : [0.026]) {
            addBox(ctx, 0.005, 0.005, w + 0.017, 'woodDark', side * w * 0.23, y + row, 0);
            addBox(ctx, w + 0.017, 0.005, 0.005, 'woodDark', 0, y + row, side * w * 0.23);
          }
        }
      }
      for (const side of sides) taper(ctx, 0.021, 0.012, 0.066, 'sandstone', side * 0.082, 0.012, 0.068);
      return;
    }
    const compound = form === 5;
    const [tiers, rise, crown] = compound ? [4, 0.023, 0.074] : [
      [6, 0.028, 0.082], [4, 0.022, 0.103], [9, 0.021, 0.076], [5, 0.024, 0.118]
    ][form];
    const mound = form === 1;
    const base = compound ? 0.145 : 0.202;
    const material = compound ? 'brick' : mound ? 'granite' : 'sandstone';
    addCyl(ctx, 0.145, 0.150, 0.012, 16, 'olive');
    for (let i = 0; i < tiers; i++) {
      const w = base - i * (base - crown) / (tiers - 1);
      const y = 0.012 + i * rise;
      taper(ctx, w, w - 0.014, rise - 0.005, material, 0, y, 0);
      addBox(ctx, w - 0.006, 0.005, w - 0.006, mound ? 'basalt' : 'travertineLt', 0, y + rise - 0.005, 0);
      if (ctx.hi) for (const s of sides) addBox(ctx, 0.009, rise - 0.006, w - 0.002, mound ? 'graniteLt' : 'adobe', s * (w / 2 - 0.014), y, 0);
    }
    if (mound) {
      for (const s of sides) addTree(ctx, 'palm', s * 0.112, 0.012, s * 0.033, 1.05);
      return;
    }
    const count = ctx.hi ? tiers * 4 : tiers * 2;
    const y = 0.012 + rise * tiers;
    const width = crown * 0.55;
    stairs(ctx, width, 0.012, 0.131, (y - 0.012) / count, (0.138 - crown / 2) / count, count);
    for (const s of sides) {
      const x = s * (width / 2 + 0.004);
      addStrut(ctx, [x, 0.016, 0.138], [x, y + 0.004, crown / 2 - 0.003], 0.010, 0.012, 'limestone');
      if (compound) {
        addBox(ctx, 0.021, 0.032, 0.187, 'brick', s * 0.092, 0.012, 0);
        addBox(ctx, 0.022, 0.005, 0.191, 'adobe', s * 0.092, 0.044, 0);
        addBox(ctx, 0.069, 0.030, 0.021, 'brick', s * 0.064, 0.012, 0.090);
        for (let i = -3; i <= 3; i++) addBox(ctx, 0.032, 0.019, 0.005, 'terracottaDk', s * 0.081, 0.012, i * 0.023);
      }
    }
    if (compound) addBox(ctx, 0.170, 0.034, 0.021, 'brick', 0, 0.012, -0.088);
    const h = 0.045;
    addBox(ctx, crown - 0.012, h, 0.050, 'limestone', 0, y, -0.006);
    for (const x of form === 3 ? [-0.031, 0, 0.031] : [0]) addBox(ctx, 0.021, h * 0.76, 0.054, 'archShadow', x, y, -0.006);
    addBox(ctx, crown - 0.006, 0.009, 0.062, 'terracottaDk', 0, y + h, -0.006);
    taper(ctx, 0.056, 0.043, 0.014, 'travertine', 0, y + h + 0.009, -0.006);
  },

  // 27. Ancient Stone Monoliths & Megaliths (Diquís Spheres, Yap Rai Stones, Lelu/Nan Madol Basalt Ruins,
  //     Badrulchau Monoliths, Plain of Jars, Wassu Stone Circles, Göbekli Tepe, Tiwanaku, Ġgantija!)
  //     ZERO Greek Parthenon columns, ZERO coral lagoon!
  megalith_monoliths(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Sculpted Sacred Mossy Grass Clearing & Low Weathered Stone-Flagged Ceremonial Mound
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.118, 0.124, 0.006, hi ? 20 : 12, 'olive', 0, 0.012, -0.004);
    addDome(ctx, 0.094, 0.18, hi ? 14 : 8, 4, 'emerald', -0.004, 0.014, -0.018);

    // 2. Stepped Prismatic Basalt-Log Altar & Sacred Ceremonial Platform (Lelu / Nan Madol / Tiwanaku motif!)
    addBox(ctx, 0.116, 0.016, 0.072, 'basalt',    0, 0.016, -0.044);
    addBox(ctx, 0.092, 0.016, 0.056, 'granite',   0, 0.032, -0.044);
    // Stacked horizontal prismatic basalt logs forming the iconic Pacific/megalithic masonry courses
    if (hi) {
      for (const lz of [-0.068, -0.020]) {
        addBox(ctx, 0.098, 0.007, 0.010, 'basalt',   0, 0.048, lz);
        addBox(ctx, 0.092, 0.007, 0.009, 'granite',  0, 0.055, lz);
      }
    }
    // Weathered flat sacrificial/solar altar slab + glowing ceremonial dusk ember
    addBox(ctx, 0.056, 0.012, 0.034, 'graniteLt', 0, 0.048, -0.044);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0, 0.065, -0.036);

    // 3. Semicircular Arc of Weathered Carved Mossy Basalt & Granite Standing Megaliths!
    //    (Asymmetric tapering carved pillars & T-monolith honoring Badrulchau, Göbekli Tepe, Wassu, Aksum!)
    const monoliths = [
      // [x, z, w, h, d, ry, rz, mat, hasCap]
      [-0.088, -0.022, 0.024, 0.132, 0.018,  0.34,  0.04, 'basalt',    false],
      [-0.048, -0.076, 0.028, 0.178, 0.022,  0.16, -0.03, 'granite',   true],  // Tall carved T-cap / face monolith!
      [ 0.004, -0.084, 0.032, 0.214, 0.024, -0.04,  0.02, 'basalt',    true],  // Hero central standing basalt monolith!
      [ 0.054, -0.072, 0.026, 0.162, 0.020, -0.22, -0.04, 'graniteLt', false],
      [ 0.088, -0.018, 0.022, 0.118, 0.018, -0.40,  0.05, 'granite',   false]
    ];
    for (const [mx, mz, mw, mh, md, mry, mrz, mmat, hasCap] of monoliths) {
      // Tapering carved weathered stone standing pillar
      addBox(ctx, mw, mh * 0.62, md, mmat, mx, 0.016, mz, 0, mry, mrz);
      addBox(ctx, mw * 0.84, mh * 0.42, md * 0.86, mmat === 'basalt' ? 'granite' : 'graniteLt', mx, 0.016 + mh * 0.58, mz, 0, mry, mrz);
      // Carved prehistoric horizontal lintel/T-pillar cap or recessed geometric face notch
      if (hasCap) {
        addBox(ctx, mw * 1.24, 0.018, md * 1.12, 'graniteLt', mx, 0.016 + mh - 0.008, mz, 0, mry, mrz);
      }
      if (hi) {
        addBox(ctx, mw * 0.44, 0.012, md + 0.003, 'archShadow', mx, 0.016 + mh * 0.68, mz, 0, mry, mrz);
      }
      // Moss tuft hugging the weathered stone foot
      addPoly(ctx, 'icosa', 0.012, 'forestDark', mx + 0.008, 0.022, mz + 0.010, 1.25, 0.55, 1.15);
    }

    // A second, lower stone circle follows the edge of the clearing.
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.37;
      const x = Math.sin(a) * 0.119;
      const z = -Math.cos(a) * 0.119;
      addPoly(ctx, 'dodeca', 0.014, i % 2 ? 'granite' : 'basalt', x, 0.032, z, 0.84, 1.7 + (i % 3) * 0.3, 0.70, -a);
      if (hi) addPoly(ctx, 'icosa', 0.008, 'olive', x, 0.021, z + 0.010, 1.6, 0.6, 1);
    }
    addStrut(ctx, [-0.088, 0.142, -0.022], [-0.048, 0.182, -0.076], 0.022, 0.024, 'granite');
    // 4. Two Iconic Polished Prehistoric Stone Spheres on Low Ceremonial Pedestals (Diquís Stone Spheres!)
    addCyl(ctx, 0.028, 0.032, 0.010, 10, 'travertine', -0.056, 0.014, 0.052);
    addSphere(ctx, 0.028, hi ? 16 : 10, hi ? 12 : 8, 'graniteLt', -0.056, 0.050, 0.052);
    addCyl(ctx, 0.019, 0.022, 0.008, 10, 'travertine', -0.096, 0.014, 0.036);
    addSphere(ctx, 0.018, hi ? 14 : 8, hi ? 10 : 6, 'granite',   -0.096, 0.038, 0.036);

    // 5. Two Iconic Carved Circular Rai Stone Money Discs with Central Holes (Yap Rai Stones!)
    //    Upright thick travertine-aragonite stone wheels leaning subtly along the right ceremonial path!
    addTorus(ctx, 0.028, 0.0125, hi ? 8 : 5, hi ? 18 : 10, 'travertineLt', 0.052, 0.052, 0.048, 0.14, -0.36, 0);
    addBox(ctx, 0.026, 0.010, 0.022, 'granite', 0.052, 0.014, 0.048, 0, -0.36, 0);
    addTorus(ctx, 0.019, 0.0085, hi ? 7 : 5, hi ? 14 : 8,  'marbleWarm',   0.090, 0.038, 0.032, 0.18, -0.58, 0);
    addBox(ctx, 0.018, 0.008, 0.018, 'granite', 0.090, 0.014, 0.032, 0, -0.58, 0);

    // 6. Carved Monolithic Sandstone Jar / Ritual Vessel on Center-Front Path (Plain of Jars!)
    addCyl(ctx, 0.016, 0.014, 0.032, hi ? 10 : 7, 'sandstone', -0.004, 0.016, 0.068);
    addTorus(ctx, 0.014, 0.0038, 5, hi ? 12 : 8, 'travertine', -0.004, 0.048, 0.068, HALF_PI, 0, 0);

    // 7. Lush Native Ferns, Mossy Boulders & Sacred Clearing Foliage
    const ferns = [
      [-0.112, 0.024, -0.006, 0.018, 'forestDark'],
      [-0.078, 0.022,  0.082, 0.015, 'emeraldLt'],
      [ 0.026, 0.020,  0.092, 0.014, 'emerald'],
      [ 0.106, 0.024,  0.056, 0.016, 'forestDark'],
      [ 0.104, 0.024, -0.054, 0.017, 'emerald'],
      [-0.088, 0.024, -0.072, 0.016, 'emeraldLt']
    ];
    for (const [fx, fy, fz, fr, fm] of ferns) {
      addPoly(ctx, 'icosa', fr, fm, fx, fy, fz, 1.35, 0.62, 1.25);
    }
    if (hi) {
      addTree(ctx, 'tropical', -0.108, 0.014, -0.052, 0.72);
      addTree(ctx, 'tropical',  0.106, 0.014, -0.062, 0.68);
    }
  },
};

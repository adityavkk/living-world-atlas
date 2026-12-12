import { thimphu } from './temple-cities.js';
import { bukhara, yasawi, maleFridayMosque } from './mosque-landmarks.js';
import { templeGrounds } from './temple-grounds.js';
import { isfahan, badshahi } from './mosque-squares.js';
import { HALF_PI, addBox, addCyl, addCone, addDome, addOnionDome, addSphere, addStrut, addGableRoof, addArchedWall, addPyramid } from './primitives.js';
import { sides, taper, stairs, portal } from './architecture-details.js';

function minaret(ctx, x, z, top, stone, tile) {
  addCyl(ctx, 0.013, 0.018, 0.046, 8, 'travertineLt', x, 0.016, z);
  addCyl(ctx, 0.008, 0.013, top - 0.062, 8, stone, x, 0.062, z);
  for (const y of [top * 0.60, top - 0.026]) {
    addCyl(ctx, 0.017, 0.010, 0.010, 8, stone, x, y, z);
    addCyl(ctx, 0.017, 0.017, 0.006, 8, tile, x, y + 0.010, z);
  }
  addCyl(ctx, 0.009, 0.009, 0.012, 8, 'lanternWarm', x, top - 0.002, z);
  addCone(ctx, 0.014, 0.048, 8, tile, x, top + 0.010, z);
}

function mosqueCourt(ctx, stone) {
  addBox(ctx, 0.192, 0.068, 0.073, stone, 0, 0.016, -0.049);
  for (let i = -3; i <= 3; i++) {
    portal(ctx, i * 0.026, 0.016, -0.012, 0.026, 0.057, 'travertine');
    addGableRoof(ctx, 0.077, 0.027, 0.014, 'terracotta', i * 0.026, 0.084, -0.049, HALF_PI);
  }
  addCyl(ctx, 0.028, 0.030, 0.018, 12, stone, 0, 0.090, -0.047);
  addDome(ctx, 0.029, 1.05, 12, 6, 'marbleWarm', 0, 0.108, -0.047);
  for (const side of sides) {
    const x = side * 0.084;
    for (let i = 0; i < 3; i++) addArchedWall(ctx, 0.029, 0.041, 0.015, 0.019, 0.034, stone, x, 0.016, 0.010 + i * 0.029, HALF_PI);
    addGableRoof(ctx, 0.095, 0.026, 0.015, 'terracotta', x, 0.057, 0.037, HALF_PI);
  }
  addCyl(ctx, 0.024, 0.026, 0.007, 10, 'marbleWarm', 0, 0.016, 0.043);
  addCyl(ctx, 0.020, 0.020, 0.002, 10, 'turquoise', 0, 0.023, 0.043);
  // Square tower with two recessed upper stages.
  for (let i = 0; i < 3; i++) {
    const w = 0.047 - 0.012 * i;
    const y = [0.016, 0.148, 0.192][i];
    const h = i ? 0.044 : 0.132;
    taper(ctx, w, w - 0.005, h, 'sandstone', -0.070, y, 0.059);
    addBox(ctx, w + 0.002, 0.006, w + 0.002, stone, -0.070, y + h - 0.006, 0.059);
    addBox(ctx, w * 0.28, 0.020, w, 'archShadow', -0.070, y + h - 0.035, 0.059);
  }
  addDome(ctx, 0.012, 1.2, 8, 4, stone, -0.070, 0.236, 0.059);
}

function towerAndMausoleum(ctx, tile) {
  // Successively narrower shafts separated by projecting glazed balconies.
  for (let i = 0; i < 3; i++) {
    const y = [0.016, 0.167, 0.242][i];
    const h = [0.151, 0.075, 0.046][i];
    const r = [0.036, 0.023, 0.015][i];
    addCyl(ctx, r * 0.74, r, h, 12, 'sandstone', -0.050, y, 0.008);
    addCyl(ctx, r, r * 0.75, 0.010, 12, 'travertine', -0.050, y + h - 0.016, 0.008);
    addCyl(ctx, r, r, 0.006, 12, tile, -0.050, y + h - 0.006, 0.008);
    if (ctx.hi) for (let j = 1; j < 4; j++) {
      const band = r * (1.015 - 0.065 * j);
      addCyl(ctx, band, band, 0.003, 12, 'adobe', -0.050, y + j * h / 5, 0.008);
    }
  }
  addBox(ctx, 0.092, 0.078, 0.092, 'travertineLt', 0.048, 0.016, -0.025);
  portal(ctx, 0.048, 0.016, 0.022, 0.048, 0.064, 'sandstone', true);
  addCyl(ctx, 0.039, 0.044, 0.021, 8, 'sandstone', 0.048, 0.094, -0.025);
  addDome(ctx, 0.039, 1.26, ctx.hi ? 16 : 10, 6, tile, 0.048, 0.115, -0.025);
}

export const temples = {
  mosque_minaret(ctx, { biome, variant, form = 0 } = {}) {
    if (form === 6) return isfahan(ctx);
    if (form === 7) return badshahi(ctx);
    if (variant === 'sahel') {
      addCyl(ctx, 0.144, 0.15, 0.012, 16, 'sandLight');
      addBox(ctx, 0.182, 0.078, 0.121, 'adobe', 0, 0.012, -0.012);
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.028;
        const tower = Math.abs(i) === 2 && form % 2 === 1;
        const h = i === 0 ? 0.232 - form * 0.012 : tower ? 0.158 : i % 2 ? 0.114 : 0.09;
        taper(ctx, i ? 0.027 : 0.05, i ? 0.012 : 0.024, h, 'sandstone', x, 0.012, 0.052);
        addCone(ctx, i ? 0.007 : 0.016, 0.02, 6, 'adobe', x, h + 0.012, 0.052);
        for (let j = 1; j * 0.026 < h; j++) {
          addBox(ctx, 0.004, 0.005, i ? 0.05 : 0.071, 'woodDark', x, 0.012 + 0.026 * j, 0.052);
        }
      }
      for (const side of sides) {
        portal(ctx, 0.043 * side, 0.012, 0.049, 0.019, 0.042, 'adobe', true);
        taper(ctx, 0.028, 0.016, 0.102, 'sandstone', side * 0.082, 0.012, -0.068);
      }
      return;
    }
    const tile = biome === 'steppe' ? 'cobalt' : biome === 'desert' ? 'turquoise' : 'gold';
    const stone = form === 2 ? 'roseStone' : biome === 'desert' ? 'marbleWarm' : 'marble';
    const n = ctx.hi ? 18 : 10;
    addBox(ctx, 0.214, 0.016, 0.182, 'travertine', 0, 0, 0);
    if (form === 8) return bukhara(ctx);
    if (form === 9) return yasawi(ctx);
    if (form === 10) return maleFridayMosque(ctx);
    if (form === 1) return mosqueCourt(ctx, stone);
    if (form === 3) return towerAndMausoleum(ctx, tile);
    if (form === 5) {
      // A low hall under a grid of shallow domes.
      addBox(ctx, 0.180, 0.075, 0.133, 'brick', 0, 0.016, -0.011);
      addBox(ctx, 0.189, 0.008, 0.142, 'sandstone', 0, 0.091, -0.011);
      for (let i = -2; i <= 2; i++) {
        portal(ctx, i * 0.035, 0.016, 0.056, 0.035, 0.063, 'sandstone', true);
        for (let j = -1; j <= 1; j++) addDome(ctx, 0.018, i ? 0.97 : 1.54, ctx.hi ? 12 : 8, 4, 'marbleWarm', i * 0.036, 0.099, -0.011 + j * 0.043);
      }
      for (const x of [-0.087, 0.087]) for (const z of [-0.071, 0.051]) {
        addCyl(ctx, 0.013, 0.017, 0.110, 8, 'brick', x, 0.016, z);
        addDome(ctx, 0.015, 1.22, 8, 4, 'marbleWarm', x, 0.126, z);
      }
      return;
    }
    addBox(ctx, 0.146, 0.084, 0.112, stone, 0, 0.016, -0.014);
    addBox(ctx, 0.152, 0.007, 0.118, tile, 0, 0.097, -0.014);
    const radius = form === 2 ? 0.038 : 0.055;
    addCyl(ctx, radius * 0.92, radius, 0.026, n, stone, 0, 0.104, -0.014);
    addCyl(ctx, radius, radius, 0.007, n, 'gold', 0, 0.124, -0.014);
    const height = form === 2 ? 0.066 : form === 4 ? 0.074 : 0.094;
    if (form === 4) addDome(ctx, radius, height / radius, n, 8, tile, 0, 0.130, -0.014);
    else addOnionDome(ctx, radius, height, n, tile, 0, 0.130, -0.014);
    addCone(ctx, 0.005, 0.032, 6, 'gold', 0, 0.126 + height, -0.014);
    addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.140 + height, -0.014);
    const gate = form === 4 ? 0.146 : 0.102;
    portal(ctx, 0, 0.016, 0.043, 0.054, gate - 0.006, tile, true, 'operaGlass');
    addArchedWall(ctx, 0.064, gate, 0.012, 0.044, gate - 0.014, stone, 0, 0.016, 0.061, 0, 1, 1, 1, { pointed: true });
    addBox(ctx, 0.036, 0.003, 0.024, 'turquoise', 0, 0.016, 0.079);
    for (const s of sides) {
      for (const x of [0.042, 0.062]) portal(ctx, s * x, 0.026, 0.043, 0.020, 0.056, stone, true, 'windowAmber');
      if (form === 0 || form === 11) for (const z of [-0.055, 0.027]) {
        addCyl(ctx, 0.017, 0.018, 0.013, 8, stone, s * 0.058, 0.104, z);
        addDome(ctx, 0.018, 1.2, 8, 4, tile, s * 0.058, 0.117, z);
      }
      if (form === 2) {
        addCyl(ctx, 0.024, 0.026, 0.020, n, stone, s * 0.057, 0.104, -0.014);
        addOnionDome(ctx, 0.025, 0.049, n, tile, s * 0.057, 0.124, -0.014);
        minaret(ctx, s * 0.089, -0.068, 0.224, 'sandstone', tile);
      }
      if (form === 11) {
        if (s < 0) minaret(ctx, -0.089, -0.04, 0.243, stone, 'gold');
        addBox(ctx, 0.062, 0.003, 0.045, 'turquoise', 0.061*s, 0.016, 0.066);
      } else minaret(ctx, s * 0.089, 0.044, form === 4 ? 0.153 : 0.212, stone, tile);
    }
    if (ctx.hi) for (const z of [-0.048, -0.014, 0.020]) {
      addBox(ctx, 0.149, 0.042, 0.014, 'operaGlass', 0, 0.040, z);
    }
  },

  pagoda_temple(ctx, { variant, form = 0 } = {}) {
    if (form >= 6) return templeGrounds(ctx, form);
    if (variant === 'dzong' && /thimphu/i.test(ctx.landmark?.name)) return thimphu(ctx);
    if (variant === 'dzong' || variant === 'temple_hall') {
      const dzong = variant === 'dzong';
      addCyl(ctx, 0.145, 0.15, 0.012, 18, dzong ? 'olive' : 'sandLight');
      addBox(ctx, 0.204, 0.016, 0.147, 'graniteLt', 0, 0.012, 0);
      stairs(ctx, 0.052, 0.012, 0.113, 0.004, 0.011, 4);
      const hallWidth = [0.078, 0.112, 0.070, 0.096, 0.142, 0.064][form];
      const tiers = [3, 2, 4, 2, 3, 3][form];
      const entrance = form % 2 ? -0.016 : 0.012;
      for (const i of form === 4 ? [0] : [-1, 0, 1]) {
        const x = i * (0.050 + hallWidth * 0.25), z = i ? -entrance : entrance;
        const h = i ? (form === 5 ? 0.099 : 0.056) : dzong ? 0.142 : 0.078;
        const w = i ? 0.196 / 2 - hallWidth / 2 : hallWidth;
        addBox(ctx, w, h, 0.087, 'whitewash', x, 0.028, z);
        addBox(ctx, w + 0.005, 0.014, 0.092, 'crimson', x, 0.017 + h, z);
        for (const side of sides) {
          addBox(ctx, 0.008, h * 0.45, 0.089, 'woodDark', x + w * side * 0.32, 0.028 + h * 0.31, z);
          if (ctx.hi) addBox(ctx, 0.004, h * 0.32, 0.09, 'windowAmber', x + w * side * 0.32, 0.028 + h * 0.35, z);
        }
        for (let j = 0; j < (i ? (form === 3 ? 2 : 1) : tiers - Number(dzong)); j++) {
          const y = 0.031 + h + j * 0.022;
          addGableRoof(ctx, w + 0.021 - j * 0.012, 0.109 - j * 0.01, 0.034, dzong ? 'terracottaDk' : 'vermilion', x, y, z);
          const eave = w + 0.019 - j * 0.012;
          addBox(ctx, eave, 0.004, 0.004, 'gold', x, y + 0.032, z);
          for (const side of sides) {
            const edge = z + side * (0.054 - j * 0.005);
            addBox(ctx, eave, 0.004, 0.004, dzong ? 'woodDark' : 'gold', x, y, edge);
            if (dzong) continue;
            for (const end of sides) {
              addStrut(ctx, [x + end * eave * 0.42, y, edge],
                [x + end * eave * 0.54, y + 0.017, edge + side * 0.009], 0.004, 0.004, 'gold');
            }
          }
        }
      }
      addBox(ctx, 0.023, 0.041, 0.006, 'woodDark', 0, 0.028, entrance + 0.044);
      if (form === 4 || form === 1) {
        for (const side of sides) {
          const x = side * hallWidth * 0.34;
          addCyl(ctx, 0.005, 0.006, 0.071, 8, 'vermilion', x, 0.028, entrance + 0.054);
          addSphere(ctx, 0.006, 8, 4, 'lanternWarm', x * 0.8, 0.089, entrance + 0.054);
        }
        addGableRoof(ctx, hallWidth * 0.82, 0.034, 0.017, 'terracottaDk', 0, 0.098, entrance + 0.054);
      }
      return;
    }
    addBox(ctx, 0.192, 0.014, 0.192, 'granite', 0, 0, 0);
    addBox(ctx, 0.166, 0.013, 0.166, 'limestone', 0, 0.014, 0);
    stairs(ctx, 0.054, 0, 0.117, 0.00675, 0.010, 4);
    const tiers = [4, 3, 5, 2, 3, 5][form];
    const rise = [0.056, 0.062, 0.049, 0.074, 0.060, 0.051][form];
    const radius = [0.097, 0.084, 0.094, 0.101, 0.097, 0.080][form];
    const pitch = [0.041, 0.058, 0.040, 0.048, 0.036, 0.035][form];
    for (let i = 0; i < tiers; i++) {
      const y = 0.027 + i * rise;
      const r = radius - i * (form === 4 ? 0.018 : 0.009);
      const w = r * (form === 3 ? 1.31 : 1.11);
      addBox(ctx, w, rise - 0.012, w, 'crimson', 0, y, 0);
      addBox(ctx, w + 0.003, 0.021, w + 0.003, 'windowAmber', 0, y + 0.011, 0);
      for (const s of sides) {
        addBox(ctx, w + 0.009, rise - 0.019, 0.008, 'vermilion', 0, y, s * w * 0.48);
        addBox(ctx, 0.008, rise - 0.019, w + 0.009, 'vermilion', s * w * 0.48, y, 0);
        if (ctx.hi) addBox(ctx, 0.006, 0.032, w + 0.006, 'woodDark', s * w * 0.16, y, 0);
      }
      const eave = y + rise - 0.014;
      addBox(ctx, w + 0.030, 0.007, w + 0.030, 'woodDark', 0, eave - 0.006, 0);
      taper(ctx, r * 2, r * 1.42, 0.009, 'slateRoof', 0, eave, 0);
      addPyramid(ctx, r * 0.72, i === tiers - 1 ? pitch : 0.023, 'slateBlue', 0, eave + 0.008, 0);
      // The fascia follows the flare of the hip rafters up to each corner.
      if (ctx.hi) for (const s of sides) for (const end of sides) {
        addStrut(ctx, [0, eave, s * r], [end * r, eave + 0.013, s * r], 0.005, 0.005, 'slateRoof');
        addStrut(ctx, [s * r, eave, 0], [s * r, eave + 0.013, end * r], 0.005, 0.005, 'slateRoof');
      }
      for (const sx of sides) for (const sz of sides) {
        addStrut(ctx, [sx * r * 0.64, eave + 0.007, sz * r * 0.64],
          [sx * r * 1.05, eave + 0.018, sz * r * 1.05], 0.007, 0.007, 'gold');
        if (ctx.hi) addSphere(ctx, 0.004, 5, 3, 'lanternWarm', sx * r, eave + 0.012, sz * r);
      }
    }
    const peak = 0.027 + tiers * rise - 0.006 + pitch;
    if (form === 3) {
      addGableRoof(ctx, 0.094, 0.085, pitch, 'slateRoof', 0, peak - pitch, 0);
      addBox(ctx, 0.108, 0.006, 0.008, 'gold', 0, peak - 0.003, 0);
      return;
    }
    addCone(ctx, 0.006, 0.057, 8, 'gold', 0, peak - 0.007, 0);
    for (let i = 0; i < 4; i++) addCyl(ctx, 0.010 - 0.0015 * i, 0.011 - 0.0015 * i, 0.004, 8, 'gold', 0, peak + i * 0.009, 0);
  }
};

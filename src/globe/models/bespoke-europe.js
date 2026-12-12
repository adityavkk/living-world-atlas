import * as THREE from 'three';

import { attachMesh, TWO_PI, HALF_PI, addBox, addAlpineMassifPeak, addCyl, addCone, addPyramid, addDome, addOnionDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addTree } from './primitives.js';

// Arcades are centred on x, with the spring line derived from each bay's span.
function arcade(ctx, count, span, height, depth, stone, x, y, z, pointed = false) {
  const bay = span / count;
  for (let i = 0; i < count; i++) {
    addArchedWall(ctx, bay, height, depth, bay * 0.72, height * 0.84, stone,
      x + (i + 0.5 - count / 2) * bay, y, z, 0, 1, 1, 1, { pointed, segs: ctx.hi ? 5 : 3 });
  }
}

function windows(ctx, count, span, height, x, y, z, material = 'archShadow') {
  const bay = span / count;
  for (let i = 0; i < count; i++) {
    addBox(ctx, bay * 0.48, height, 0.004, material, x + (i + 0.5 - count / 2) * bay, y, z);
  }
}

function house(ctx, x, y, z, w, h, d, wall, roof, pitch) {
  addBox(ctx, w, h, d, wall, x, y, z);
  addGableRoof(ctx, w + 0.004, d + 0.006, pitch, roof, x, y + h, z);
  if (ctx.hi) windows(ctx, Math.max(2, Math.round(w / 0.015)), w * 0.86, h * 0.35, x, y + h * 0.36, z + d / 2);
}

// Each of twelve flutes follows the swelling profile of an onion dome. A stepped
// azimuth gives chevrons, a continuous turn gives the twisted enamel ribbons.
function basilTiles(pattern, band, hi) {
  const profile = [[0, 0.61], [0.14, 0.9], [0.31, 1], [0.48, 0.92], [0.68, 0.57], [0.84, 0.19], [1, 0]];
  const steps = hi ? 4 : 2;
  const vertices = [];
  const point = (row, i) => {
    const [y, radius] = profile[row];
    const turn = pattern === 2 ? (row % 2) * 0.22 : pattern * y * 1.35;
    const angle = TWO_PI * i / (12 * steps) + turn;
    const r = radius * (1 + 0.072 * Math.sin(Math.PI * (i % steps) / steps));
    return [r * Math.sin(angle), y, r * Math.cos(angle)];
  };
  for (let k = band; k < 12; k += 2) {
    for (let i = k * steps; i < (k + 1) * steps; i++) {
      for (let j = 0; j < profile.length - 1; j++) {
        const a = point(j, i), b = point(j, i + 1), c = point(j + 1, i);
        vertices.push(...a, ...b, ...c);
        if (j + 2 < profile.length) vertices.push(...b, ...point(j + 1, i + 1), ...c);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export const builders = {
  vatican_gardens(ctx) {
    // Cross paths, paired parterres, a central basin and the casina loggia.
    addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 28 : 16, 'emerald');
    addBox(ctx, 0.185, 0.004, 0.179, 'sandLight', 0, 0.012, 0.011);
    for (const side of [-1, 1]) {
      for (const z of [-0.026, 0.061]) {
        const x = side * 0.048;
        addBox(ctx, 0.066, 0.009, 0.062, 'forestDark', x, 0.016, z);
        addBox(ctx, 0.052, 0.003, 0.048, 'emeraldLt', x, 0.025, z);
        addTorus(ctx, 0.016, 0.004, 5, ctx.hi ? 16 : 8, 'emerald', x, 0.028, z, HALF_PI);
        addDome(ctx, 0.009, 0.8, 7, 4, 'cherryBlossom', x, 0.028, z);
      }
      for (let i = -2; i <= 2; i++) addTree(ctx, 'cypress', 0.102 * side, 0.012, i * 0.039, 1 - i * 0.08);
      addTree(ctx, 'pine', 0.074 * side, 0.012, -0.094, 1.44);
    }
    addCyl(ctx, 0.023, 0.025, 0.009, 15, 'marble', 0, 0.016, 0.017);
    addCyl(ctx, 0.019, 0.019, 0.002, 15, 'turquoise', 0, 0.025, 0.017);
    addCyl(ctx, 0.004, 0.006, 0.018, 8, 'marble', 0, 0.027, 0.017);
    addCyl(ctx, 0.013, 0.005, 0.007, 9, 'marble', 0, 0.045, 0.017);
    addSphere(ctx, 0.004, 6, 4, 'waterFoam', 0, 0.059, 0.017, 1, 2.5, 1);
    addBox(ctx, 0.091, 0.056, 0.036, 'travertineLt', 0, 0.012, -0.094);
    for (let i = -2; i <= 2; i++) addBox(ctx, 0.009, 0.024, 0.004, 'windowAmber', i * 0.017, 0.02, -0.075);
    arcade(ctx, 5, 0.096, 0.036, 0.013, 'marbleWarm', 0, 0.013, -0.067);
    addGableRoof(ctx, 0.102, 0.05, 0.021, 'terracotta', 0, 0.068, -0.09);
  },

  isle_of_skye(ctx) {
    addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 24 : 14, 'oceanDeep');
    for (const [x, z, r, height] of [[-0.039, -0.022, 0.108, 0.084], [0.064, 0.014, 0.077, 0.057], [-0.025, 0.061, 0.07, 0.047]]) {
      addDome(ctx, r, height / r, 12, 4, 'olive', x, 0.011, z);
    }
    // Trotternish escarpment behind the detached, tilted basalt pinnacles.
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.04, z = -0.063 + i * i * 0.006;
      const h = 0.129 - 0.016 * Math.abs(i) - i * 0.012;
      addCyl(ctx, 0.032, 0.052, h, 6, 'basalt', x, 0.02, z, -0.08);
      addCyl(ctx, 0.024, 0.034, 0.014, 6, 'olive', x, 0.018 + h, z - h * 0.08);
    }
    for (const [x, z, h, r] of [[-0.035, 0.026, 0.205, 0.029], [0.002, 0.04, 0.105, 0.017], [0.047, 0.009, 0.138, 0.025]]) {
      addCyl(ctx, r * 0.42, r, h, 6, 'granite', x, 0.044, z, -0.024, 0, -0.107);
      addCone(ctx, r * 0.54, r * 1.25, 6, 'basalt', x + h * 0.106, 0.042 + h, z - h * 0.024, 0, 0, 0.18);
    }
  },

  cologne_cathedral(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.178, 0.01, 0.246, 'graniteLt');
    addBox(ctx, 0.166, 0.004, 0.233, 'travertineLt', 0, 0.01);
    // Recessed lancets, glazing bars and the projecting stone hood over each bay.
    function lancet(x, y, z, w, h, yaw, lit) {
      const dx = Math.sin(yaw), dz = Math.cos(yaw);
      const at = (u, v, relief) => [x + dz * u + dx * relief, y + v, z - dx * u + dz * relief];
      const spring = h - w * 0.68;
      addBox(ctx, w, spring, 0.0024, 'pitchTar', ...at(0, 0, 0.0002), 0, yaw);
      for (const s of [-1, 1]) {
        addStrut(ctx, at(s * w * 0.55, spring, 0.0015), at(0, h, 0.0015), 0.0028, 0.003, 'graniteLt');
        if (hi) {
          addBox(ctx, 0.0028, spring, 0.003, 'graniteLt', ...at(s * w * 0.54, 0, 0.0015), 0, yaw);
          addBox(ctx, w * 0.22, spring * 0.88, 0.0016, lit ? 'windowAmber' : 'slateBlue',
            ...at(s * w * 0.22, 0.002, 0.0016), 0, yaw);
        }
      }
      addBox(ctx, w * 0.12, spring + w * 0.21, 0.002,
        !hi && lit ? 'windowAmber' : 'granite', ...at(0, 0, 0.002), 0, yaw);
      if (hi && w > 0.015) addTorus(ctx, w * 0.17, 0.0014, 4, 8, 'graniteLt', ...at(0, spring, 0.0028), 0, yaw);
    }

    // Aisles wrap around the polygonal choir. The ridge runs through the crossing.
    addBox(ctx, 0.102, 0.052, 0.15, 'granite', 0, 0.014, -0.005);
    addGableRoof(ctx, 0.15, 0.108, 0.039, 'slateRoof', 0, 0.066, -0.005, HALF_PI);
    addBox(ctx, 0.06, 0.107, 0.174, 'granite', 0, 0.014, 0.007);
    addGableRoof(ctx, 0.174, 0.066, 0.043, 'slateBlue', 0, 0.121, 0.007, HALF_PI);
    addCyl(ctx, 0.031, 0.031, 0.107, 10, 'granite', 0, 0.014, -0.078);
    addCone(ctx, 0.034, 0.043, 10, 'slateBlue', 0, 0.121, -0.078);
    for (let k = -2; k <= 2; k++) {
      const angle = Math.PI + k * Math.PI / 5;
      const at = (r, y) => [r * Math.sin(angle), y, -0.078 + r * Math.cos(angle)];
      addCyl(ctx, 0.014, 0.014, 0.05, 6, 'graniteLt', ...at(0.04, 0.014));
      addCone(ctx, 0.015, 0.027, 6, 'slateRoof', ...at(0.04, 0.064));
      lancet(...at(0.031, 0.081), 0.012, 0.035, angle, k % 2 === 0);
      if (hi) lancet(...at(0.053, 0.021), 0.01, 0.037, angle, true);
    }
    addBox(ctx, 0.153, 0.108, 0.045, 'granite', 0, 0.014, -0.022);
    addGableRoof(ctx, 0.156, 0.047, 0.042, 'slateBlue', 0, 0.122, -0.022);
    addCyl(ctx, 0.008, 0.014, 0.032, 8, 'graniteLt', 0, 0.147, -0.022);
    addCone(ctx, 0.011, 0.053, 8, 'slateRoof', 0, 0.179, -0.022);

    for (const s of [-1, 1]) {
      lancet(s * 0.077, 0.043, -0.022, 0.03, 0.076, s * HALF_PI, true);
      for (const z of [-0.044, 0]) {
        addBox(ctx, 0.009, 0.114, 0.008, 'graniteLt', s * 0.074, 0.014, z);
        addCone(ctx, 0.006, 0.032, 5, 'granite', s * 0.074, 0.128, z);
      }
      // Pairs of flying buttresses reach the clerestory from outboard pinnacles.
      for (const z of [-0.086, -0.066, -0.047, 0.004, 0.022, 0.04]) {
        addBox(ctx, 0.009, 0.065, 0.007, 'graniteLt', s * 0.06, 0.014, z);
        addCone(ctx, 0.006, 0.027, 5, 'granite', s * 0.06, 0.079, z);
        for (const h of [0.057, 0.074]) {
          addStrut(ctx, [s * 0.06, h, z], [s * 0.03, h + 0.036, z], 0.005, 0.005, 'graniteLt');
        }
        if (z === -0.047 || z === 0.04) continue;
        lancet(s * 0.03, 0.088, z + 0.009, 0.011, 0.031, s * HALF_PI, true);
        if (hi) lancet(s * 0.051, 0.022, z + 0.009, 0.012, 0.038, s * HALF_PI, false);
      }

      // West towers step from square belfries to octagonal openwork spires.
      const x = s * 0.047, z = 0.07;
      addBox(ctx, 0.052, 0.154, 0.056, 'granite', x, 0.014, z);
      for (const y of [0.058, 0.111, 0.162]) {
        addBox(ctx, 0.058, 0.005, 0.062, 'graniteLt', x, y, z);
      }
      for (const f of [-1, 1]) {
        for (const u of [-0.009, 0.009]) {
          for (const y of [0.065, 0.118]) {
            lancet(x + u, y, z + f * 0.028, 0.012, 0.041, f > 0 ? 0 : Math.PI, y < 0.1);
            if (hi || f === s) lancet(x + f * 0.026, y, z + u, 0.012, 0.041, f * HALF_PI, y > 0.1);
          }
        }
        for (const dx of [-0.025, 0.025]) {
          addBox(ctx, 0.008, 0.169, 0.011, 'graniteLt', x + dx, 0.014, z + 0.027 * f);
          addCyl(ctx, 0.005, 0.008, 0.021, 6, 'granite', x + dx, 0.183, z + 0.027 * f);
          addCone(ctx, 0.006, 0.04, 6, 'graniteLt', x + dx, 0.204, z + 0.027 * f);
          if (hi) for (const y of [0.056, 0.11, 0.164, 0.18]) {
            addBox(ctx, 0.012, 0.004, 0.014, 'granite', x + dx, y, z + 0.027 * f);
          }
        }
      }
      addCyl(ctx, 0.022, 0.027, 0.04, 8, 'basalt', x, 0.166, z);
      addCyl(ctx, 0.028, 0.028, 0.006, 8, 'graniteLt', x, 0.206, z);
      const courses = hi ? 9 : 5;
      const rib = (i, t) => {
        const a = i * Math.PI / 4;
        const r = 0.027 * (1 - t) + 0.001;
        return [x + r * Math.sin(a), 0.212 + 0.132 * t, z + r * Math.cos(a)];
      };
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        addStrut(ctx, [x + 0.028 * Math.sin(a), 0.166, z + 0.028 * Math.cos(a)],
          rib(i, 0), 0.005, 0.005, 'graniteLt');
        addStrut(ctx, rib(i, 0), rib(i, 1), 0.0039, 0.0039, 'granite');
        for (let j = 0; j < courses; j++) {
          const t = j / courses, next = (j + 1) / courses;
          addStrut(ctx, rib(i, t), rib(i + 1, t), 0.0024, 0.0024, 'basalt');
          addStrut(ctx, rib(i, t), rib(i + (j % 2 ? -1 : 1), next), 0.0023, 0.0023, 'graniteLt');
          if (hi) addStrut(ctx, rib(i, t), rib(i + (j % 2 ? 1 : -1), next), 0.002, 0.002, 'granite');
        }
      }
      addCone(ctx, 0.004, 0.015, 6, 'ironDark', x, 0.34, z);
    }
    // Tall central west window above three deeply recessed portals.
    addBox(ctx, 0.043, 0.108, 0.012, 'granite', 0, 0.014, 0.092);
    lancet(0, 0.06, 0.098, 0.034, 0.062, 0, true);
    for (const x of [-0.047, 0, 0.047]) {
      addBox(ctx, 0.032, 0.039, 0.005, 'archShadow', x, 0.014, 0.098);
      addArchedWall(ctx, 0.04, 0.044, 0.009, 0.024, 0.036, 'graniteLt', x, 0.014, 0.105, 0,
        1, 1, 1, { pointed: true });
      for (const side of [-1, 1]) {
        addStrut(ctx, [x + side * 0.019, 0.052, 0.109], [x, 0.077, 0.109], 0.004, 0.004, 'granite');
        addBox(ctx, 0.009, 0.023, 0.002, 'woodDark', x + side * 0.005, 0.014, 0.101);
      }
    }
  },

  budapest_parliament(ctx) {
    addCyl(ctx, 0.151, 0.154, 0.01, 20, 'turquoise');
    addBox(ctx, 0.276, 0.015, 0.124, 'travertine', 0, 0.009, -0.004);
    house(ctx, 0, 0.024, -0.014, 0.25, 0.055, 0.072, 'marbleWarm', 'terracottaDk', 0.031);
    addBox(ctx, 0.242, 0.024, 0.006, 'archShadow', 0, 0.03, 0.024);
    arcade(ctx, ctx.hi ? 21 : 11, 0.25, 0.033, 0.009, 'marble', 0, 0.024, 0.031, true);
    for (const x of [-0.104, 0, 0.104]) {
      addBox(ctx, 0.05, 0.072, 0.092, 'marble', x, 0.024, -0.002);
      addGableRoof(ctx, 0.096, 0.054, 0.038, 'crimson', x, 0.096, -0.002, HALF_PI);
      windows(ctx, 3, 0.04, 0.028, x, 0.057, 0.044);
      for (const dx of [-0.024, 0.024]) {
        addCyl(ctx, 0.006, 0.009, 0.098, 6, 'marbleWarm', x + dx, 0.024, 0.04);
        addCone(ctx, 0.008, 0.044, 6, 'travertineLt', x + dx, 0.122, 0.04);
      }
    }
    addCyl(ctx, 0.043, 0.05, 0.051, 12, 'marbleWarm', 0, 0.088, -0.008);
    addDome(ctx, 0.044, 1.37, 12, ctx.hi ? 8 : 4, 'crimson', 0, 0.139, -0.008);
    addCone(ctx, 0.007, 0.033, 6, 'gold', 0, 0.197, -0.008);
    for (let i = 0; i < 12; i++) {
      const a = i * TWO_PI / 12;
      const x = 0.045 * Math.cos(a), z = 0.045 * Math.sin(a) - 0.008;
      addCone(ctx, 0.006, 0.065, 5, 'marble', x, 0.101, z);
      if (ctx.hi) addBox(ctx, 0.006, 0.018, 0.006, 'windowAmber', x, 0.115, z);
    }
  },

  meteora(ctx) {
    addCyl(ctx, 0.14, 0.15, 0.018, 12, 'olive');
    for (const [x, z, h, r] of [[-0.052,-0.032,0.204,0.052],[0.067,0.018,0.138,0.042],[0.052,-0.083,0.169,0.028],[-0.064,0.076,0.087,0.029]]) {
      addCyl(ctx, r, r * 1.35, h, 7, 'granite', x, 0.012, z);
      for (let i = 0; i < (ctx.hi ? 9 : 5); i++) {
        const a = i * TWO_PI / (ctx.hi ? 9 : 5);
        addCyl(ctx, r * 0.22, r * 0.45, h * (0.74 + 0.12 * Math.cos(i * 4)), 5,
          i % 2 ? 'graniteLt' : 'granite', x + r * Math.cos(a), 0.014, z + r * Math.sin(a));
      }
      addCyl(ctx, r, r, 0.006, 7, 'olive', x, h + 0.012, z);
      if (r < 0.04) continue;
      house(ctx, x, h + 0.016, z + 0.01, 0.076, 0.031, 0.033, 'sandLight', 'terracotta', 0.016);
      house(ctx, x - 0.01, h + 0.016, z - 0.014, 0.045, 0.05, 0.032, 'whitewash', 'terracottaDk', 0.014);
      addCyl(ctx, 0.011, 0.011, 0.02, 8, 'brick', x, h + 0.073, z - 0.014);
      addDome(ctx, 0.014, 0.78, 8, 4, 'terracotta', x, h + 0.093, z - 0.014);
    }
  },

  amsterdam_canals(ctx) {
    addCyl(ctx, 0.149, 0.153, 0.012, 20, 'turquoise');
    addBox(ctx, 0.232, 0.017, 0.11, 'graniteLt', 0, 0.01, -0.03);
    const facades = ['brick', 'slateRoof', 'terracottaDk', 'ironDark', 'woodWarm'];
    facades.forEach((wall, i) => {
      const x = (i - 2) * 0.044, h = [0.109, 0.138, 0.122, 0.149, 0.116][i];
      addBox(ctx, 0.043, h, 0.082, wall, x, 0.027, -0.034);
      addGableRoof(ctx, 0.082, 0.043, 0.033, 'terracotta', x, h + 0.027, -0.034, HALF_PI);
      for (let step = 0; step < 3; step++) {
        const width = 0.043 - step * (i % 2 ? 0.014 : 0.011);
        addBox(ctx, width, 0.012, 0.007, wall, x, h + 0.027 + step * 0.012, 0.009);
        addBox(ctx, width + 0.002, 0.003, 0.009, 'whitewash', x, h + 0.037 + step * 0.012, 0.009);
      }
      const floors = ctx.hi ? 4 : 3;
      for (let j = 0; j < floors; j++) windows(ctx, ctx.hi ? 3 : 2, 0.037, h / floors * 0.56, x,
        0.03 + (j + 0.15) * h / floors, 0.007, j === 1 ? 'windowAmber' : 'pastelBlue');
    });
    arcade(ctx, 3, 0.198, 0.048, 0.034, 'brick', 0, 0.012, 0.079);
    addBox(ctx, 0.205, 0.006, 0.038, 'limestone', 0, 0.06, 0.079);
    if (ctx.hi) {
      for (let i = -6; i <= 6; i++) addBox(ctx, 0.002, 0.013, 0.002, 'ironDark', i * 0.016, 0.066, 0.096);
      addBox(ctx, 0.196, 0.003, 0.003, 'ironDark', 0, 0.078, 0.096);
    }
  },


  belem_tower(ctx) {
    addCyl(ctx, 0.149, 0.153, 0.013, 18, 'turquoise');
    addBox(ctx, 0.178, 0.049, 0.158, 'travertine', 0, 0.011, 0);
    addBox(ctx, 0.184, 0.009, 0.164, 'marbleWarm', 0, 0.06, 0);
    windows(ctx, 6, 0.157, 0.012, 0, 0.031, 0.079);
    addBox(ctx, 0.102, 0.149, 0.093, 'limestone', 0, 0.069, -0.028);
    for (const y of [0.112, 0.162, 0.213]) {
      addBox(ctx, 0.111, 0.007, 0.101, 'marbleWarm', 0, y, -0.028);
      windows(ctx, 3, 0.084, 0.022, 0, y - 0.03, 0.019);
      if (ctx.hi) windows(ctx, 3, 0.084, 0.022, 0, y - 0.03, -0.074);
    }
    addBox(ctx, 0.086, 0.006, 0.026, 'travertineLt', 0, 0.119, 0.028);
    arcade(ctx, 4, 0.086, 0.037, 0.008, 'marbleWarm', 0, 0.125, 0.036);
    for (const side of [-1, 1]) {
      for (const [x, y, z] of [[0.084,0.042,0.074],[0.084,0.042,-0.074],[0.051,0.194,0.018],[0.051,0.194,-0.074]]) {
        addCyl(ctx, 0.014, 0.007, 0.02, 8, 'travertine', x * side, y, z);
        addCyl(ctx, 0.014, 0.014, 0.032, 8, 'marbleWarm', x * side, y + 0.02, z);
        addDome(ctx, 0.015, 1.18, 8, 4, 'sandstone', x * side, y + 0.052, z);
        if (ctx.hi) addSphere(ctx, 0.0035, 5, 4, 'gold', x * side, y + 0.071, z);
      }
      for (let i = -2; i <= 2; i++) addBox(ctx, 0.011, 0.014, 0.009, 'marbleWarm', i * 0.017, 0.22, -0.028 + side * 0.046);
    }
  },

  dubrovnik(ctx) {
    addCyl(ctx, 0.15, 0.155, 0.012, 18, 'turquoise');
    addCyl(ctx, 0.11, 0.128, 0.038, 8, 'graniteLt', 0, 0.01, 0);
    for (let i = 0; i < 8; i++) {
      const a = TWO_PI * i / 8, b = a + Math.PI / 8;
      addBox(ctx, 0.09, 0.052, 0.016, 'limestone', 0.103 * Math.sin(b), 0.026, 0.103 * Math.cos(b), 0, b);
      const h = i === 6 ? 0.112 : 0.069, x = 0.11 * Math.sin(a), z = 0.11 * Math.cos(a);
      const r = i === 6 ? 0.027 : 0.015;
      addCyl(ctx, r, r * 1.17, h, 8, 'travertine', x, 0.02, z);
      addCyl(ctx, r + 0.003, r, 0.008, 8, 'marbleWarm', x, h + 0.02, z);
    }
    for (const z of [-0.052, 0, 0.052]) {
      for (const x of [-0.048, 0, 0.048]) {
        house(ctx, x, 0.048, z, 0.042, x === 0 ? 0.061 : 0.044, 0.035, 'marbleWarm', 'terracotta', 0.024);
      }
    }
    addBox(ctx, 0.022, 0.124, 0.023, 'limestone', -0.022, 0.048, 0.02);
    addPyramid(ctx, 0.015, 0.034, 'terracottaDk', -0.022, 0.172, 0.02);
    addDome(ctx, 0.026, 1.34, 10, 5, 'verdigris', 0, 0.119, -0.052);
  },

  prague_castle(ctx) {
    addCyl(ctx, 0.15, 0.154, 0.012, 18, 'turquoise');
    addBox(ctx, 0.222, 0.062, 0.104, 'olive', 0, 0.01, -0.054);
    house(ctx, 0, 0.072, -0.042, 0.206, 0.042, 0.061, 'sandLight', 'terracotta', 0.022);
    house(ctx, -0.018, 0.112, -0.057, 0.113, 0.052, 0.047, 'granite', 'slateBlue', 0.038);
    for (const z of [-0.033, -0.081]) {
      addBox(ctx, 0.029, 0.108, 0.03, 'graniteLt', -0.066, 0.114, z);
      addPyramid(ctx, 0.016, 0.076, 'slateRoof', -0.066, 0.222, z);
    }
    addBox(ctx, 0.032, 0.107, 0.032, 'sandstone', 0.015, 0.112, -0.023);
    addOnionDome(ctx, 0.019, 0.058, 8, 'verdigris', 0.015, 0.219, -0.023);
    arcade(ctx, 5, 0.234, 0.047, 0.04, 'graniteLt', 0, 0.012, 0.058);
    addBox(ctx, 0.24, 0.007, 0.044, 'travertine', 0, 0.059, 0.058);
    addArchedWall(ctx, 0.044, 0.099, 0.044, 0.024, 0.041, 'granite', 0.093, 0.066, 0.058);
    addPyramid(ctx, 0.026, 0.065, 'slateRoof', 0.093, 0.165, 0.058);
    for (let i = -2; i <= 1; i++) {
      const x = i * 0.047 - 0.023;
      addCyl(ctx, 0.004, 0.007, 0.023, 5, 'ironBronze', x, 0.066, 0.076);
      if (ctx.hi) addSphere(ctx, 0.005, 5, 4, 'ironDark', x, 0.091, 0.076);
    }
  },

  kizhi(ctx) {
    addCyl(ctx, 0.136, 0.15, 0.018, 12, 'olive');
    house(ctx, 0, 0.018, 0, 0.196, 0.06, 0.08, 'woodWarm', 'woodDark', 0.048);
    // The log octagons carry successively smaller crowns of aspen shingles.
    for (const [count, r, y, size] of [[8,0.074,0.105,0.022],[8,0.051,0.16,0.019],[4,0.031,0.212,0.018],[1,0,0.266,0.024]]) {
      addCyl(ctx, r + 0.012, r + 0.015, 0.075, 8, 'woodDark', 0, y - 0.073, 0);
      for (let i = 0; i < count; i++) {
        const a = TWO_PI * (i + 0.5) / count;
        const x = r * Math.sin(a), z = r * Math.cos(a);
        addCyl(ctx, size * 0.65, size, 0.045, 6, 'woodWarm', x, y - 0.035, z);
        addOnionDome(ctx, size, size * 2.26, ctx.hi ? 10 : 5, 'steel', x, y + 0.01, z);
        if (ctx.hi || count === 1) addCone(ctx, 0.0028, 0.018, 4, 'gold', x, y + size * 2.26 + 0.008, z);
      }
    }
    addOnionDome(ctx, 0.017, 0.038, 6, 'steel', -0.094, 0.121, 0);
  },


  hallgrimskirkja(ctx) {
    addCyl(ctx, 0.14, 0.15, 0.014, 12, 'graniteLt');
    addBox(ctx, 0.076, 0.082, 0.151, 'whitewash', 0, 0.014, -0.024);
    addGableRoof(ctx, 0.151, 0.078, 0.036, 'slateBlue', 0, 0.096, -0.024, HALF_PI);
    const n = ctx.hi ? 13 : 8;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const h = 0.042 + 0.198 * (1 - t) ** 2;
      for (const s of [-1, 1]) {
        const x = s * (0.022 + t * 0.091);
        addCyl(ctx, 0.058 / n, 0.058 / n, h, 6, 'marble', x, 0.014, 0.064 - t * 0.023);
        addBox(ctx, 0.094 / n, h * 0.93, 0.042, 'limestone', x, 0.014, 0.041 - t * 0.023);
      }
    }
    addBox(ctx, 0.047, 0.247, 0.056, 'whitewash', 0, 0.014, 0.043);
    windows(ctx, 3, 0.034, 0.079, 0, 0.13, 0.071);
    addTorus(ctx, 0.013, 0.003, 4, 12, 'ironDark', 0, 0.233, 0.073);
    addPyramid(ctx, 0.026, 0.064, 'slateBlue', 0, 0.261, 0.043);
    addBox(ctx, 0.024, 0.045, 0.009, 'archShadow', 0, 0.014, 0.075);
    if (ctx.hi) addStrut(ctx, [0,0.241,0.075], [0,0.233,0.075], 0.003, 0.003, 'ironDark');
  },

  stari_most(ctx) {
    addCyl(ctx, 0.148, 0.154, 0.012, 18, 'turquoise');
    addTorus(ctx, 0.083, 0.014, 8, ctx.hi ? 24 : 12, 'marbleWarm', 0, 0.038, 0, 0, 0, 0, Math.PI).scale.z = 1.65;
    for (const s of [-1, 1]) {
      const x = s * 0.103;
      addCyl(ctx, 0.04, 0.052, 0.087, 7, 'granite', x, 0.01, 0);
      addBox(ctx, 0.052, 0.095, 0.059, 'travertine', x, 0.097, s * 0.012);
      addPyramid(ctx, 0.031, 0.039, 'slateRoof', x, 0.192, s * 0.012);
      windows(ctx, 2, 0.039, 0.025, x, 0.151, s * 0.012 + 0.03);
      addBox(ctx, 0.024, 0.023, 0.04, 'limestone', s * 0.07, 0.083, 0);
      addStrut(ctx, [0,0.138,0], [x,0.095,0], 0.014, 0.043, 'limestone');
      for (const z of [-0.02, 0.02]) {
        addStrut(ctx, [0,0.152,z], [x,0.109,z], 0.015, 0.005, 'marble');
        if (ctx.hi) for (let i = 0; i < 5; i++) addBox(ctx, 0.003, 0.014, 0.003, 'ironDark', x * i / 5, 0.146 - 0.043 * i / 5, z * 1.1);
      }
    }
  },

  urnes_church(ctx) {
    addCyl(ctx, 0.139, 0.15, 0.014, 12, 'emerald');
    house(ctx, 0, 0.014, 0, 0.186, 0.054, 0.11, 'woodWarm', 'pitchTar', 0.054);
    house(ctx, -0.026, 0.068, 0, 0.111, 0.065, 0.076, 'woodDark', 'pitchTar', 0.068);
    house(ctx, 0.068, 0.068, 0, 0.055, 0.038, 0.067, 'woodWarm', 'woodDark', 0.047);
    addBox(ctx, 0.046, 0.059, 0.046, 'woodWarm', -0.026, 0.169, 0);
    addPyramid(ctx, 0.029, 0.083, 'pitchTar', -0.026, 0.228, 0);
    for (const s of [-1, 1]) {
      for (const x of [-0.084, -0.026, 0.032, 0.084]) {
        addBox(ctx, 0.007, 0.058, 0.008, 'woodDark', x, 0.014, s * 0.055);
      }
      addStrut(ctx, [-0.026 + s * 0.042,0.193,0], [-0.026 + s * 0.068,0.216,0], 0.006, 0.008, 'woodWarm');
      addTree(ctx, 'pine', s * 0.086, 0.014, -0.084, 1.05);
    }
  },

  pena_palace(ctx) {
    addVolcanoCone(ctx, 0.141, 0.102, 0.062, 10, 'granite');
    house(ctx, 0, 0.061, -0.019, 0.168, 0.091, 0.075, 'ochrePlaza', 'terracotta', 0.031);
    addBox(ctx, 0.073, 0.14, 0.06, 'vermilion', -0.041, 0.061, -0.014);
    addBox(ctx, 0.081, 0.01, 0.068, 'sandLight', -0.041, 0.201, -0.014);
    addTorus(ctx, 0.013, 0.004, 4, 12, 'whitewash', -0.041, 0.175, 0.018);
    for (const [x,z,h,r] of [[0.064,0.018,0.158,0.034],[-0.082,0.022,0.097,0.024],[0.014,-0.052,0.19,0.021]]) {
      addCyl(ctx, r, r, h, 12, 'ochrePlaza', x, 0.059, z);
      addCyl(ctx, r + 0.005, r, 0.012, 12, 'marbleWarm', x, 0.059 + h, z);
      addDome(ctx, r, 1.04, 10, 5, 'slateBlue', x, 0.071 + h, z);
      windows(ctx, 2, r, 0.024, x, h + 0.025, z + r * 0.96);
    }
    arcade(ctx, 5, 0.146, 0.053, 0.022, 'sandLight', 0, 0.061, 0.057, true);
    for (let i = -3; i <= 3; i++) addBox(ctx, 0.009, 0.013, 0.012, 'vermilion', i * 0.021, 0.114, 0.058);
  },

  nyhavn(ctx) {
    addCyl(ctx, 0.149, 0.153, 0.012, 18, 'oceanDeep');
    addBox(ctx, 0.231, 0.018, 0.084, 'graniteLt', 0, 0.01, -0.048);
    ['ochrePlaza','crimson','pastelBlue','sandLight','vermilion','pastelCoral'].forEach((wall, i) => {
      const x = (i - 2.5) * 0.037, h = 0.076 + (i * 2 % 3) * 0.014;
      house(ctx, x, 0.028, -0.052, 0.036, h, 0.052, wall, i % 2 ? 'slateRoof' : 'terracottaDk', 0.027);
      windows(ctx, 2, 0.031, 0.014, x, h + 0.005, -0.026, 'windowAmber');
      addBox(ctx, 0.036, 0.005, 0.055, 'whitewash', x, h + 0.023, -0.052);
    });
    // Moored schooner with two masts, yards and stays.
    addCyl(ctx, 0.087, 0.065, 0.028, 8, 'woodDark', 0, 0.012, 0.057).scale.z = 0.29;
    addBox(ctx, 0.125, 0.007, 0.035, 'woodWarm', 0, 0.04, 0.057);
    for (const x of [-0.036, 0.032]) {
      const top = x < 0 ? 0.207 : 0.166;
      addCyl(ctx, 0.002, 0.004, top - 0.047, 5, 'woodWarm', x, 0.047, 0.057);
      addBox(ctx, 0.06, 0.004, 0.005, 'whitewash', x, top - 0.036, 0.057);
      addStrut(ctx, [x,top,0.057], [x * 2.1,0.039,0.057], 0.002, 0.002, 'woodDark');
      if (ctx.hi) addBox(ctx, 0.022, 0.012, 0.002, 'crimson', x + 0.011, top - 0.013, 0.057);
    }
    addStrut(ctx, [-0.036,0.207,0.057], [0.032,0.166,0.057], 0.002, 0.002, 'woodDark');
  },


  trakai_castle(ctx) {
    addCyl(ctx, 0.15, 0.155, 0.012, 18, 'turquoise');
    addBox(ctx, 0.207, 0.017, 0.176, 'olive', 0, 0.011, -0.008);
    house(ctx, 0, 0.028, -0.053, 0.144, 0.085, 0.052, 'brick', 'terracotta', 0.042);
    addBox(ctx, 0.054, 0.165, 0.052, 'brick', 0, 0.028, -0.026);
    addPyramid(ctx, 0.032, 0.076, 'terracotta', 0, 0.193, -0.026);
    windows(ctx, 3, 0.048, 0.024, 0, 0.155, 0);
    for (const x of [-0.082, 0.082]) {
      addBox(ctx, 0.016, 0.055, 0.124, 'brick', x, 0.028, 0);
      for (const z of [-0.061, 0.061]) {
        addCyl(ctx, 0.025, 0.028, 0.085, 9, 'brick', x, 0.028, z);
        addCone(ctx, 0.03, 0.063, 9, 'terracotta', x, 0.113, z);
        if (ctx.hi) windows(ctx, 2, 0.025, 0.013, x, 0.087, z + 0.024);
      }
    }
    addArchedWall(ctx, 0.161, 0.055, 0.019, 0.031, 0.042, 'brick', 0, 0.028, 0.061);
    addBox(ctx, 0.029, 0.009, 0.097, 'woodWarm', 0, 0.019, 0.098);
  },

  knossos(ctx) {
    addBox(ctx, 0.238, 0.023, 0.18, 'sandLight');
    addBox(ctx, 0.21, 0.038, 0.113, 'travertine', 0, 0.023, -0.027);
    addBox(ctx, 0.145, 0.099, 0.042, 'sandstone', -0.013, 0.061, -0.058);
    addBox(ctx, 0.126, 0.042, 0.005, 'pastelBlue', -0.013, 0.086, -0.036);
    for (const x of [-0.075, -0.014, 0.047]) {
      addCyl(ctx, 0.016, 0.01, 0.079, ctx.hi ? 12 : 7, 'vermilion', x, 0.061, 0.009);
      addCyl(ctx, 0.021, 0.016, 0.012, 10, 'ironDark', x, 0.14, 0.009);
      addBox(ctx, 0.042, 0.008, 0.042, 'woodDark', x, 0.152, 0.009);
    }
    addBox(ctx, 0.192, 0.02, 0.121, 'sandstone', -0.014, 0.16, -0.024);
    addBox(ctx, 0.193, 0.008, 0.122, 'terracottaDk', -0.014, 0.18, -0.024);
    for (let i = 0; i < 5; i++) addBox(ctx, 0.108, 0.0076 * (i + 1), 0.014, 'limestone', -0.022, 0.023, 0.084 - i * 0.012);
    for (const s of [-1, 1]) {
      addCone(ctx, 0.013, 0.04, 6, 'marbleWarm', 0.082 + s * 0.014, 0.061, 0.008, 0, 0, -s * 0.32);
      if (ctx.hi) addBox(ctx, 0.017, 0.023, 0.007, 'crimson', -0.014 + s * 0.032, 0.096, -0.033);
    }
  },

  newgrange(ctx) {
    addCyl(ctx, 0.148, 0.155, 0.014, 20, 'olive');
    addCyl(ctx, 0.115, 0.122, 0.052, 18, 'whitewash', 0, 0.014, -0.012);
    addDome(ctx, 0.117, 0.57, ctx.hi ? 24 : 12, 6, 'emerald', 0, 0.066, -0.012);
    const stones = ctx.hi ? 32 : 18;
    for (let i = 1; i < stones; i++) {
      const a = TWO_PI * i / stones;
      addPoly(ctx, 'dodeca', 0.014, 'granite', 0.121 * Math.sin(a), 0.023, 0.121 * Math.cos(a) - 0.012, 32 / stones, 0.84, 0.8, a);
    }
    addBox(ctx, 0.053, 0.054, 0.024, 'archShadow', 0, 0.014, 0.108);
    for (const s of [-1, 1]) {
      addBox(ctx, 0.014, 0.048, 0.04, 'graniteLt', s * 0.024, 0.014, 0.108);
      addBox(ctx, 0.027, 0.052, 0.055, 'granite', s * 0.046, 0.014, 0.094, 0, -s * 0.48);
    }
    for (const y of [0.047, 0.066]) addBox(ctx, 0.067, 0.009, 0.034, 'travertine', 0, y, 0.107);
    addSphere(ctx, 0.015, 8, 5, 'graniteLt', 0, 0.023, 0.136, 2.1, 0.83, 0.67);
    if (ctx.hi) for (const x of [-0.012, 0, 0.012]) addTorus(ctx, 0.004, 0.001, 3, 8, 'basalt', x, 0.024, 0.145);
  },

  // 1. EIFFEL TOWER (FR) — True Concave Exponential Parabolic Curve + 4 Real Base Arches!
  eiffel_tower(ctx) {
    const hi = ctx.hi;
    const y0 = 0.012, height = 0.3;
    const halfSpan = t => 0.0075 + 0.07 * Math.pow(1 - t, 2.32);
    const base = halfSpan(0);
    const sides = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const profile = hi
      ? [0, 0.055, 0.11, 0.165, 0.22, 0.275, 0.33, 0.385, 0.44, 0.49, 0.54, 0.59, 0.64, 0.69, 0.74, 0.79, 0.84, 0.89, 0.94, 1]
      : [0, 0.11, 0.22, 0.33, 0.44, 0.52, 0.61, 0.7, 0.8, 0.9, 1];

    // Parterres, paths and clipped avenues at the foot of the tower.
    addCyl(ctx, 0.135, 0.138, y0, hi ? 36 : 18, 'limestone');
    for (const [sx, sz] of sides) {
      addBox(ctx, 0.03, 0.012, 0.03, 'travertine', sx * base, 0.011, sz * base);
      addBox(ctx, 0.025, 0.004, 0.025, 'marbleWarm', sx * base, 0.023, sz * base);
      addBox(ctx, 0.023, 0.003, 0.062, 'emerald', sx * 0.033, y0, sz * 0.088);
      addBox(ctx, 0.035, 0.003, 0.034, 'emeraldLt', sx * 0.098, y0, sz * 0.03);
      for (let i = 0; i < (hi ? 3 : 2); i++) {
        const z = sz * (0.068 + i * (hi ? 0.021 : 0.04));
        const x = sx * 0.051;
        addCyl(ctx, 0.0016, 0.002, 0.011, 5, 'woodDark', x, y0, z);
        addPoly(ctx, 'ico', 0.01, i % 2 ? 'emerald' : 'emeraldLt', x, 0.03, z);
      }
      if (hi) {
        addCyl(ctx, 0.0015, 0.002, 0.016, 5, 'ironDark', sx * 0.098, y0, sz * 0.069);
        addSphere(ctx, 0.003, 5, 4, 'lanternWarm', sx * 0.098, 0.029, sz * 0.069);
      }
    }

    for (let face = 0; face < 4; face++) {
      // Face-local coordinates keep curved arch, beam ends and girders in contact.
      const point = (u, y, depth) => {
        if (face === 0) return [u, y, depth];
        if (face === 1) return [depth, y, -u];
        if (face === 2) return [-u, y, -depth];
        return [-depth, y, u];
      };
      const edge = (s, t, inset = 0) => point(s * (halfSpan(t) - inset), y0 + height * t, halfSpan(t));
      for (let i = 1; i < profile.length; i++) {
        const a = profile[i - 1], b = profile[i];
        const width = 0.007 - 0.004 * a;
        const tie = Math.max(0.0016, width * 0.48);
        addStrut(ctx, edge(1, a), edge(1, b), width, width, 'ironBronze');
        if (b <= 0.22) {
          // Lattice leg flanges frame the archways and keep the plaza open.
          for (const s of [-1, 1]) {
            const inner = t => edge(s, t, 0.017 - 0.033 * t);
            addStrut(ctx, inner(a), inner(b), 0.004, 0.004, 'ironBronze');
            addStrut(ctx, inner(a), edge(s, b), 0.0027, 0.0027, 'ironDark');
            addStrut(ctx, edge(s, a), inner(b), 0.0027, 0.0027, 'ironBronze');
          }
        } else {
          addStrut(ctx, edge(-1, a), edge(1, b), tie, tie, 'ironBronze');
          addStrut(ctx, edge(1, a), edge(-1, b), tie, tie, 'ironBronze');
          addStrut(ctx, edge(-1, b), edge(1, b), tie, tie, 'ironDark');
        }
      }
      const arch = t => {
        const y = 0.024 + Math.cos(t) * 0.042;
        return point(0.058 * Math.sin(t), y, halfSpan((y - y0) / height));
      };
      const spans = hi ? 18 : 10;
      for (let i = 0; i < spans; i++) {
        const a = (i / spans - 0.5) * Math.PI, b = ((i + 1) / spans - 0.5) * Math.PI;
        addStrut(ctx, arch(a), arch(b), 0.0046, 0.0046, 'ironBronze');
        if (Math.abs(a) < 1.16) {
          addStrut(ctx, arch(a), point(0.053 * Math.sin(a), 0.075, halfSpan(0.22)), 0.0022, 0.0022, 'ironDark');
        }
      }
    }

    // Glazed galleries sit between two wider projecting iron balconies.
    for (const t of [0.22, 0.44]) {
      const y = y0 + height * t;
      const w = halfSpan(t) * 2 + (t === 0.22 ? 0.02 : 0.017);
      addBox(ctx, w, 0.005, w, 'ironDark', 0, y - 0.006);
      addBox(ctx, w - 0.004, 0.007, w - 0.004, 'windowAmber', 0, y - 0.001);
      addBox(ctx, w + 0.003, 0.004, w + 0.003, 'ironBronze', 0, y + 0.006);
      const bays = Math.round(w / (hi ? 0.008 : 0.013));
      for (const s of [-1, 1]) {
        for (let i = 0; i <= bays; i++) {
          const u = (i / bays - 0.5) * (w - 0.005);
          const d = s * (w / 2 - 0.002);
          addBox(ctx, 0.003, 0.007, 0.003, 'ironBronze', u, y - 0.001, d);
          addBox(ctx, 0.003, 0.007, 0.003, 'ironBronze', d, y - 0.001, u);
        }
      }
    }
    const summit = y0 + height;
    addBox(ctx, 0.026, 0.005, 0.026, 'ironBronze', 0, summit - 0.004);
    addCyl(ctx, 0.009, 0.011, 0.009, hi ? 12 : 8, 'windowAmber', 0, summit + 0.001);
    addBox(ctx, 0.024, 0.004, 0.024, 'ironDark', 0, summit + 0.01);
    addDome(ctx, 0.009, 1, 8, 4, 'ironBronze', 0, summit + 0.014);
    addCyl(ctx, 0.0015, 0.003, 0.033, 6, 'titanium', 0, summit + 0.022);
    addSphere(ctx, 0.0027, 6, 4, 'torchGold', 0, summit + 0.055);
  },

  // 2. ROMAN COLOSSEUM (IT) — Elliptical 3+1 Tiered Real Open Arched Bays, Stepped Ruin & Cavea!
  colosseum(ctx) {
    const hi = ctx.hi;
    const rx = 0.132;
    const rz = 0.108;
    const count = hi ? 20 : 10;
    const avgPerim = TWO_PI * Math.sqrt((rx * rx + rz * rz) * 0.5);
    const baseBayW = (avgPerim / count) * 1.07;

    // Travertine elliptical Piazza del Colosseo podium
    const baseDisc = addCyl(ctx, 0.140, 0.146, 0.014, hi ? 24 : 12, 'limestone', 0, 0, 0);
    baseDisc.scale.set(1.04, 1, 0.88);

    // Recessed elliptical sandy arena floor + central hypogeum masonry chambers
    const arena = addCyl(ctx, 0.078, 0.080, 0.010, hi ? 20 : 10, 'sandLight', 0, 0.012, 0);
    arena.scale.set(1.05, 1, 0.84);
    if (hi) {
      addBox(ctx, 0.090, 0.006, 0.006, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.006, 0.006, 0.064, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020,  0.020);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020, -0.020);
    }

    // Concentric stepped inner cavea seating rings (visible inside the open bowl!)
    const caveaSteps = hi ? 4 : 2;
    for (let s = 0; s < caveaSteps; s++) {
      const rOuter = 0.090 + s * 0.0095;
      const hStep = 0.030 + s * 0.030;
      const ring = addCyl(ctx, rOuter, rOuter - 0.008, hStep, hi ? 20 : 10, s % 2 === 0 ? 'travertine' : 'marbleWarm', 0, 0.014, 0, 0, 0, 0, true);
      ring.scale.set(1.06, 1, 0.86);
    }

    // Recessed dark vaulted inner ambulatory drum (creates deep dark arch silhouettes!)
    const darkCore = addCyl(ctx, 0.118, 0.120, 0.138, hi ? 20 : 10, 'archShadow', 0, 0.014, 0, 0, 0, 0, true);
    darkCore.scale.set(1.05, 1, 0.86);

    // Warm golden inner Roman night-glow galleries visible right THROUGH the real open arches!
    const glow1 = addCyl(ctx, 0.115, 0.115, 0.022, hi ? 18 : 10, 'windowAmber', 0, 0.026, 0, 0, 0, 0, true);
    glow1.scale.set(1.05, 1, 0.86);
    const glow2 = addCyl(ctx, 0.114, 0.114, 0.020, hi ? 18 : 10, 'windowAmber', 0, 0.080, 0, 0, 0, 0, true);
    glow2.scale.set(1.05, 1, 0.86);

    // Build 3 stacked arched colonnade tiers + taller northern 4th-tier attic wall with stepped ruin!
    const tierH = hi ? 0.052 : 0.072;
    const bayDepth = 0.014;
    const archCurveSegs = hi ? 4 : 3;

    for (let i = 0; i < count; i++) {
      const theta = (i / count) * TWO_PI;
      const px = rx * Math.cos(theta);
      const pz = rz * Math.sin(theta);
      const nx = rz * Math.cos(theta);
      const nz = rx * Math.sin(theta);
      const ry = Math.atan2(nx, nz);
      const localChord = Math.hypot(rx * Math.sin(theta), rz * Math.cos(theta)) * (TWO_PI / count) * 1.06;
      const sx = localChord / baseBayW;

      const northness = -Math.sin(theta + 0.35);
      const maxTiers = hi
        ? (northness > 0.16 ? 4 : (northness > -0.18 ? 3 : 2))
        : (northness > 0.12 ? 3 : 2);

      const openTiers = hi ? Math.min(3, maxTiers) : Math.min(2, maxTiers);
      for (let t = 0; t < openTiers; t++) {
        const yB = 0.014 + t * tierH;
        const matKey = t === 0 ? 'travertine' : (t === 1 ? 'travertineLt' : 'travertine');
        addArchedWall(
          ctx,
          baseBayW,
          tierH - 0.004,
          bayDepth,
          baseBayW * 0.62,
          (tierH - 0.004) * 0.76,
          matKey,
          px, yB, pz,
          ry,
          sx, 1, 1,
          { segs: archCurveSegs }
        );
      }

      // Taller surviving Northern Attic Wall with pilaster bays & square windows!
      if (maxTiers === (hi ? 4 : 3)) {
        const yAttic = 0.014 + openTiers * tierH;
        const atticMesh = addBox(ctx, baseBayW, tierH * 0.96, bayDepth * 0.92, 'travertineLt', px, yAttic, pz, 0, ry, 0);
        atticMesh.scale.set(sx, 1, 1);
        if (hi && i % 2 === 0) {
          addBox(ctx, baseBayW * 0.34, tierH * 0.34, bayDepth + 0.003, 'archShadow', px, yAttic + tierH * 0.28, pz, 0, ry, 0);
        }
      }
    }

    // Crisp travertine cornice belt courses separating the tiers!
    const cornices = hi
      ? [
          { y: 0.064, full: true },
          { y: 0.116, full: true },
          { y: 0.168, full: false, start: -Math.PI * 0.96, arc: Math.PI * 1.24 },
          { y: 0.219, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ]
      : [
          { y: 0.084, full: true },
          { y: 0.156, full: true },
          { y: 0.226, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ];
    for (const c of cornices) {
      const ring = addTorus(
        ctx,
        1.0,
        0.0048,
        hi ? 5 : 3,
        hi ? 24 : 12,
        'marbleWarm',
        0, c.y, 0,
        HALF_PI, 0, c.full ? 0 : c.start,
        c.full ? TWO_PI : c.arc
      );
      ring.scale.set(rx + 0.004, rz + 0.004, 1);
    }
  },

  // 8. PONT DU GARD ROMAN AQUEDUCT (FR) — 3-Tiered Real Stone Arches Spanning Turquoise River!
  pont_du_gard(ctx) {
    const hi = ctx.hi;
    // Turquoise Gardon canyon river floor + Provençal rocky banks & purple lavender strips!
    addCyl(ctx, 0.142, 0.148, 0.010, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone', -0.104, 0.008, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone',  0.104, 0.008, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',     -0.104, 0.070, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',      0.104, 0.070, 0);
    // Iconic Provençal lavender beds along the canyon plateau
    for (const lz of [-0.038, 0.038]) {
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom', -0.102, 0.080, lz);
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom',  0.102, 0.080, lz);
    }
    addTree(ctx, 'cypress', -0.106, 0.080, -0.006, 0.85);
    addTree(ctx, 'cypress',  0.106, 0.080,  0.010, 0.82);

    // TIER 1 (Lower grand Roman river arches — 4 wide stone bays spanning the canyon!)
    const segs = hi ? 5 : 3;
    for (let i = 0; i < 4; i++) {
      const bx = -0.072 + i * 0.048;
      addArchedWall(ctx, 0.049, 0.074, 0.026, 0.034, 0.058, 'travertine', bx, 0.008, 0, 0, 1, 1, 1, { segs });
    }
    // Lower stone cornice band
    addBox(ctx, 0.214, 0.008, 0.030, 'travertineLt', 0, 0.082, 0);

    // TIER 2 (Middle slender Roman colonnade — 6 arched bays!)
    for (let i = 0; i < 6; i++) {
      const bx = -0.095 + i * 0.038;
      addArchedWall(ctx, 0.039, 0.068, 0.020, 0.026, 0.054, 'travertineLt', bx, 0.090, 0, 0, 1, 1, 1, { segs });
    }
    addBox(ctx, 0.238, 0.007, 0.024, 'marbleWarm', 0, 0.158, 0);

    // TIER 3 (Upper fine water-channel arcade — 12 crisp mini Roman arches + turquoise water channel!)
    const topCount = hi ? 12 : 6;
    const topW = 0.236 / topCount;
    for (let i = 0; i < topCount; i++) {
      const bx = -0.118 + (i + 0.5) * topW;
      addArchedWall(ctx, topW + 0.001, 0.034, 0.015, topW * 0.60, 0.024, 'travertine', bx, 0.165, 0, 0, 1, 1, 1, { segs: hi ? 4 : 3 });
    }
    addBox(ctx, 0.242, 0.008, 0.018, 'limestone', 0, 0.199, 0);
    addBox(ctx, 0.238, 0.004, 0.008, 'turquoise', 0, 0.205, 0);
    // Warm Provençal golden bridge floodlights
    addBox(ctx, 0.144, 0.006, 0.014, 'windowAmber', 0, 0.084, 0.014);
  },

  // 9. CHÂTEAU DE CHAMBORD (FR) — French Renaissance Limestone Palace + Slate Conical Turrets + Lantern!
  chateau_chambord(ctx) {
    const hi = ctx.hi;
    // Formal Loire Valley parterre gardens + reflecting canal moat
    addBox(ctx, 0.228, 0.012, 0.188, 'emerald', 0, 0, 0);
    addBox(ctx, 0.214, 0.005, 0.028, 'turquoise', 0, 0.009, 0.074);
    addBox(ctx, 0.030, 0.007, 0.044, 'limestone', 0, 0.009, 0.068); // entry bridge

    // Wide symmetric Renaissance limestone courtyard wings
    addBox(ctx, 0.192, 0.064, 0.104, 'marbleWarm', 0, 0.012, -0.014);
    addBox(ctx, 0.172, 0.018, 0.108, 'windowAmber', 0, 0.034, -0.014);
    // Steep dark-slate mansard wing roofs
    addGableRoof(ctx, 0.184, 0.098, 0.032, 'slateRoof', 0, 0.076, -0.014, 0);

    // Tall central Donjon keep block with steep mansard roof!
    addBox(ctx, 0.094, 0.106, 0.088, 'limestone', 0, 0.012, -0.014);
    addBox(ctx, 0.078, 0.016, 0.092, 'windowAmber', 0, 0.080, -0.014);
    addPyramid(ctx, 0.056, 0.046, 'slateRoof', 0, 0.118, -0.014);

    // 4 massive round corner Renaissance towers + steep slate conical roofs & golden finials!
    const outerTowers = [[-0.094, -0.064], [0.094, -0.064], [-0.094, 0.036], [0.094, 0.036]];
    for (const [tx, tz] of outerTowers) {
      addCyl(ctx, 0.022, 0.024, 0.092, hi ? 12 : 8, 'marbleWarm', tx, 0.012, tz);
      addCone(ctx, 0.027, 0.066, hi ? 12 : 8, 'slateRoof', tx, 0.104, tz);
      addCyl(ctx, 0.0018, 0.0025, 0.014, 4, 'gold', tx, 0.168, tz);
    }

    // 4 inner Donjon turrets + ornate skyline dormers/chimneys!
    const innerTowers = [[-0.046, -0.056], [0.046, -0.056], [-0.046, 0.028], [0.046, 0.028]];
    for (const [tx, tz] of innerTowers) {
      addCyl(ctx, 0.017, 0.018, 0.122, hi ? 10 : 6, 'limestone', tx, 0.012, tz);
      addCone(ctx, 0.021, 0.058, hi ? 10 : 6, 'slateBlue', tx, 0.134, tz);
    }
    if (hi) {
      for (const dx of [-0.028, 0.028]) {
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128,  0.018);
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128, -0.046);
      }
    }

    // Iconic soaring central double-helix staircase open LANTERN CUPOLA!
    addCyl(ctx, 0.016, 0.019, 0.048, hi ? 10 : 6, 'marble', 0, 0.156, -0.014);
    addCyl(ctx, 0.018, 0.018, 0.018, hi ? 10 : 6, 'windowAmber', 0, 0.172, -0.014);
    addCone(ctx, 0.017, 0.048, hi ? 10 : 6, 'slateRoof', 0, 0.204, -0.014);
    addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.254, -0.014);
  },

  // 11. LAKE BLED & CLIFFSIDE CASTLE (SI) — Emerald Alpine Lake + Baroque Island Church + Cliff Castle!
  lake_bled(ctx) {
    const hi = ctx.hi;
    // Shimmering emerald-turquoise alpine Lake Bled basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.062, 0.0025, 3, hi ? 16 : 8, 'waterFoam', -0.024, 0.013, 0.036, HALF_PI, 0, 0);

    // Tiny wooded BLED ISLAND in foreground left-center cradling the white Baroque Pilgrimage Church!
    addDome(ctx, 0.056, 0.44, hi ? 12 : 8, 5, 'emerald', -0.026, 0.010, 0.038);
    // Pilgrimage church nave + terracotta roof + soaring white Baroque bell spire!
    addBox(ctx, 0.036, 0.024, 0.022, 'whitewash', -0.028, 0.030, 0.038, 0, 0.25, 0);
    addGableRoof(ctx, 0.038, 0.025, 0.014, 'terracotta', -0.028, 0.054, 0.038, 0.25);
    addBox(ctx, 0.014, 0.056, 0.014, 'whitewash', -0.014, 0.030, 0.034);
    addBox(ctx, 0.015, 0.012, 0.015, 'windowAmber', -0.014, 0.072, 0.034);
    addCone(ctx, 0.011, 0.034, 6, 'slateRoof', -0.014, 0.086, 0.034);
    addTree(ctx, 'pine', -0.058, 0.018, 0.044, 0.72);
    addTree(ctx, 'pine', -0.002, 0.018, 0.060, 0.64);

    // Dramatic sheer vertical granite Bled Castle cliff rising behind the lake!
    addCyl(ctx, 0.058, 0.076, 0.148, hi ? 10 : 7, 'granite', 0.042, 0.010, -0.044);
    addCone(ctx, 0.052, 0.118, 6, 'forestDark', -0.018, 0.010, -0.068);
    addCone(ctx, 0.046, 0.104, 6, 'basalt', 0.094, 0.010, -0.036);

    // Medieval red-roofed BLED CASTLE perched right atop the sheer precipice!
    const cY = 0.156;
    addBox(ctx, 0.086, 0.026, 0.054, 'limestone', 0.042, cY, -0.044, 0, -0.22, 0);
    addBox(ctx, 0.042, 0.034, 0.034, 'whitewash', 0.036, cY + 0.024, -0.046, 0, -0.22, 0);
    addGableRoof(ctx, 0.045, 0.038, 0.022, 'terracotta', 0.036, cY + 0.058, -0.046, -0.22);
    addBox(ctx, 0.022, 0.012, 0.036, 'windowAmber', 0.036, cY + 0.034, -0.046, 0, -0.22, 0);
    // Corner castle watchtower
    addCyl(ctx, 0.013, 0.014, 0.052, 8, 'limestone', 0.074, cY + 0.014, -0.034);
    addCone(ctx, 0.016, 0.028, 8, 'terracottaDk', 0.074, cY + 0.066, -0.034);
    addTree(ctx, 'pine', 0.086, 0.012, 0.042, 0.85);
  },

  // 14. THE ALHAMBRA & NASRID PALACES (ES) — Terracotta Fortress + Arched Lion Court + Turquoise Pool!
  alhambra(ctx) {
    // The long pool runs from the open forecourt to the Comares portico.
    addBox(ctx, 0.234, 0.032, 0.196, 'terracotta');
    addBox(ctx, 0.228, 0.006, 0.19, 'sandLight', 0, 0.032);
    addBox(ctx, 0.054, 0.003, 0.102, 'marble', 0.017, 0.038, 0.035);
    addBox(ctx, 0.044, 0.004, 0.093, 'turquoise', 0.017, 0.038, 0.035);
    for (const side of [-1, 1]) {
      const x = 0.017 + side * 0.057;
      addBox(ctx, 0.011, 0.012, 0.097, 'emerald', 0.017 + side * 0.033, 0.038, 0.035);
      addBox(ctx, 0.026, 0.037, 0.102, 'roseStone', x, 0.038, 0.031);
      addGableRoof(ctx, 0.109, 0.032, 0.016, 'terracottaDk', x, 0.075, 0.031, HALF_PI);
      for (const z of [-0.003, 0.045, 0.078]) addTree(ctx, 'cypress', side * 0.099, 0.038, z, 1.18);
    }
    addBox(ctx, 0.15, 0.071, 0.054, 'roseStone', 0.017, 0.038, -0.057);
    addGableRoof(ctx, 0.156, 0.06, 0.028, 'terracottaDk', 0.017, 0.109, -0.057);
    addBox(ctx, 0.108, 0.044, 0.005, 'archShadow', 0.017, 0.038, -0.029);
    arcade(ctx, ctx.hi ? 7 : 5, 0.116, 0.055, 0.012, 'marbleWarm', 0.017, 0.038, -0.016, true);
    addGableRoof(ctx, 0.126, 0.032, 0.013, 'terracotta', 0.017, 0.093, -0.02);
    for (const [x, z, w, top] of [[-0.078,-0.046,0.067,0.208],[0.037,-0.061,0.062,0.172],[0.095,-0.031,0.039,0.132]]) {
      addBox(ctx, w, top - 0.038, w, 'terracotta', x, 0.038, z);
      addBox(ctx, w + 0.006, 0.008, w + 0.006, 'terracottaDk', x, top, z);
      for (const side of [-1, 1]) {
        windows(ctx, 3, w * 0.78, 0.016, x, top - 0.028, z + side * w / 2);
        for (const dx of [-1, 0, 1]) addBox(ctx, 0.009, 0.012, 0.009, 'terracotta',
          x + dx * (w / 2 - 0.004), top + 0.008, z + side * (w / 2 - 0.004));
        addBox(ctx, 0.009, 0.012, 0.009, 'terracotta', x + side * (w / 2 - 0.004), top + 0.008, z);
      }
    }
    addArchedWall(ctx, 0.028, 0.029, 0.012, 0.014, 0.021, 'sandLight', -0.078, 0.216, -0.046);
    addGableRoof(ctx, 0.033, 0.019, 0.01, 'terracottaDk', -0.078, 0.245, -0.046);
  },

  // 15. EDINBURGH CASTLE & ROYAL MILE (GB — replaces dead big_ben!)
  edinburgh_castle(ctx) {
    addCyl(ctx, 0.148, 0.153, 0.014, 16, 'emerald');
    // Fractured basalt below the long west barracks and the projecting battery.
    addBox(ctx, 0.18, 0.078, 0.116, 'basalt', 0, 0.012, -0.012);
    for (let i = 0; i < 15; i++) {
      const a = i * TWO_PI / 15;
      const h = 0.065 + 0.027 * Math.cos(i * 2.4);
      addCyl(ctx, 0.022, 0.046, h, 5, i % 3 ? 'basalt' : 'granite',
        0.098 * Math.cos(a), 0.012, 0.077 * Math.sin(a) - 0.008, 0, a);
    }
    addBox(ctx, 0.195, 0.04, 0.132, 'granite', 0, 0.087, -0.009);
    addBox(ctx, 0.2, 0.007, 0.137, 'graniteLt', 0, 0.127, -0.009);
    for (const [x,z,w,h,d] of [[-0.021,-0.049,0.148,0.063,0.042],[-0.041,0.012,0.103,0.043,0.048],[0.053,-0.011,0.064,0.077,0.062]]) {
      addBox(ctx, w, h, d, 'limestone', x, 0.134, z);
      addGableRoof(ctx, w + 0.006, d + 0.006, 0.029, 'slateRoof', x, 0.134 + h, z);
      for (const side of [-1, 1]) {
        windows(ctx, Math.round(w / 0.019), w * 0.9, 0.018, x, h + 0.106, z + side * d / 2);
        addBox(ctx, 0.009, 0.03, 0.013, 'granite', x + side * w * 0.4, h + 0.144, z);
      }
    }
    addCyl(ctx, 0.05, 0.057, 0.074, 14, 'graniteLt', 0.05, 0.068, 0.041);
    addCyl(ctx, 0.053, 0.053, 0.009, 14, 'limestone', 0.05, 0.142, 0.041);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.42;
      addBox(ctx, 0.009, 0.009, 0.006, 'archShadow', 0.05 + 0.05 * Math.sin(a), 0.124, 0.041 + 0.05 * Math.cos(a), 0, a);
    }
    addBox(ctx, 0.086, 0.073, 0.044, 'granite', -0.044, 0.014, 0.057);
    addCyl(ctx, 0.055, 0.06, 0.055, 9, 'basalt', 0.05, 0.014, 0.041);
    addArchedWall(ctx, 0.066, 0.062, 0.03, 0.024, 0.04, 'limestone', -0.044, 0.086, 0.064);
    addBox(ctx, 0.027, 0.04, 0.004, 'archShadow', -0.044, 0.086, 0.058);
    addGableRoof(ctx, 0.07, 0.036, 0.022, 'slateBlue', -0.044, 0.148, 0.064);
    for (const x of [-0.077, -0.011]) {
      addCyl(ctx, 0.012, 0.014, 0.083, 7, 'graniteLt', x, 0.082, 0.076);
      addCone(ctx, 0.016, 0.034, 7, 'slateRoof', x, 0.165, 0.076);
    }
    for (let i = 0; i < 6; i++) addBox(ctx, 0.033, 0.012 * (6 - i), 0.01, 'graniteLt', -0.044, 0.014, 0.083 + i * 0.01);
    addCyl(ctx, 0.002, 0.0025, 0.063, 5, 'steel', 0.053, 0.231, -0.011);
    addBox(ctx, 0.038, 0.023, 0.003, 'cobalt', 0.072, 0.269, -0.011);
    for (const s of [-1, 1]) addStrut(ctx, [0.053,0.28 + s * 0.011,-0.009], [0.091,0.28 - s * 0.011,-0.009], 0.003, 0.002, 'whitewash');
    if (ctx.hi) for (const x of [-0.108, 0.111]) addTree(ctx, 'pine', x, 0.014, 0.079, 0.95);
  },

  // 16. GIANT'S CAUSEWAY BASALT COLUMNS (GB) — Interlocking Hexagonal Organ-Pipe Basalt Steps in Surf!
  giants_causeway(ctx) {
    const hi = ctx.hi;
    // Wild North Atlantic deep ocean & white surf foam ring
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.118, 0.004, 4, hi ? 18 : 10, 'waterFoam', 0, 0.014, 0, HALF_PI, 0, -0.4, Math.PI * 1.4);

    // Emerald Antrim volcanic coastal headland cliff rising behind
    addCyl(ctx, 0.072, 0.096, 0.136, 8, 'basalt', -0.028, 0.010, -0.048);
    addDome(ctx, 0.076, 0.36, 10, 5, 'emerald', -0.028, 0.142, -0.048);

    // Interlocking hexagonal volcanic basalt columns descending like a giant staircase into the surf!
    const hexR = 0.0185;
    const dx = hexR * 1.78;
    const dz = hexR * 1.54;
    const grid = [
      // [col, row, height, mat]
      [-2, -2, 0.195, 'basalt'], [-1, -2, 0.222, 'ironDark'], [0, -2, 0.208, 'basalt'], [1, -2, 0.172, 'granite'],
      [-2, -1, 0.148, 'granite'], [-1, -1, 0.174, 'basalt'],  [0, -1, 0.162, 'ironDark'], [1, -1, 0.138, 'basalt'], [2, -1, 0.104, 'granite'],
      [-2,  0, 0.096, 'basalt'], [-1,  0, 0.124, 'ironDark'], [0,  0, 0.116, 'basalt'], [1,  0, 0.092, 'granite'], [2,  0, 0.068, 'basalt'],
      [-1,  1, 0.068, 'granite'], [0,  1, 0.074, 'basalt'],   [1,  1, 0.056, 'ironDark'], [2,  1, 0.036, 'granite'],
      [ 0,  2, 0.038, 'basalt'],  [1,  2, 0.028, 'granite']
    ];
    const renderCols = hi ? grid : grid.filter((_, idx) => idx % 2 === 0 || idx < 8);
    for (const [col, row, h, mat] of renderCols) {
      const px = col * dx + (row & 1 ? dx * 0.5 : 0) + 0.012;
      const pz = row * dz + 0.016;
      addCyl(ctx, hexR * 0.96, hexR, h, 6, mat, px, 0.010, pz);
    }
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0.036, 0.022, 0.088);
  },

  // 18. DOLOMITES — TRE CIME DI LAVAREDO (IT — replaces dead pisa_tower!)
  dolomites_peaks(ctx) {
    addCyl(ctx, 0.146, 0.152, 0.014, 16, 'emerald');
    addCyl(ctx, 0.097, 0.14, 0.048, 11, 'graniteLt', 0, 0.013, -0.009).scale.z = 0.7;
    // Tre Cime share a scree apron, with offset strata above the sloping shoulders.
    for (const [x,z,r,h,phase] of [[-0.076,-0.01,0.041,0.213,0.3],[0,-0.028,0.052,0.267,0.8],[0.079,0.002,0.034,0.187,1.3]]) {
      const beds = [[0,1.58],[0.26,1.04],[0.32,1.09],[0.62,0.85],[0.67,0.91],[0.92,0.67],[1,0.42]];
      for (let j = 1; j < beds.length; j++) {
        const [y0,r0] = beds[j - 1], [y1,r1] = beds[j];
        addCyl(ctx, r * r1, r * r0, (y1 - y0) * h, 7, j % 2 ? 'dolomitePink' : 'limestone',
          x, 0.043 + h * y0, z, 0, phase).scale.z = 0.82;
      }
      const n = ctx.hi ? 13 : 8;
      for (let i = 0; i < n; i++) {
        const a = i * TWO_PI / n + phase;
        const height = h * (0.73 + 0.25 * Math.sin(i * 4 + phase));
        const dx = r * Math.sin(a), dz = r * Math.cos(a) * 0.82;
        addCyl(ctx, r * 0.19, r * 0.49, height, 5, i % 3 ? 'dolomitePink' : 'limestone',
          x + dx * 0.78, 0.044, z + dz * 0.78, 0, a);
        addCone(ctx, r * 0.21, h * 0.08, 5, i % 4 ? 'limestone' : 'snow',
          x + dx * 0.78, 0.044 + height, z + dz * 0.78, 0, a);
      }
    }
    for (const s of [-1, 1]) {
      addPoly(ctx, 'icosa', 0.034, 'snow', s * 0.041, 0.055, 0.039, 0.75, 0.66, 1.23);
      addTree(ctx, 'snowPine', s * 0.087, 0.014, 0.082, 0.96);
    }
    house(ctx, 0.008, 0.014, 0.097, 0.038, 0.023, 0.027, 'whitewash', 'terracotta', 0.016);
    addBox(ctx, 0.01, 0.014, 0.005, 'windowAmber', 0.008, 0.014, 0.111);
  },

  // 22. ST. PETER'S BASILICA & BERNINI COLONNADE (VA)
  vatican_dome(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 22 : 12, 'travertine', 0, 0, 0);
    // Bernini's colonnades embrace the obelisk, leaving the eastern approach open.
    const bays = hi ? 16 : 9;
    for (const side of [-1, 1]) {
      for (let i = 0; i <= bays; i++) {
        const a = -1.22 + 2.48 * i / bays;
        const x = side * 0.096 * Math.cos(a), z = 0.064 + 0.056 * Math.sin(a);
        addCyl(ctx, 0.003, 0.0038, 0.034, 6, 'marble', x, 0.014, z);
        const b = a + 2.48 / bays;
        if (i < bays) addStrut(ctx, [x, 0.049, z], [side * 0.096 * Math.cos(b), 0.049, 0.064 + 0.056 * Math.sin(b)], 0.008, 0.008, 'travertineLt');
      }
    }
    addCyl(ctx, 0.003, 0.007, 0.062, 4, 'roseStone', 0, 0.014, 0.062);
    addBox(ctx, 0.148, 0.072, 0.074, 'marbleWarm', 0, 0.014, -0.028);
    addGableRoof(ctx, 0.030, 0.088, 0.026, 'travertineLt', 0, 0.086, 0.006, HALF_PI);
    addBox(ctx, 0.154, 0.007, 0.078, 'marble', 0, 0.084, -0.026);
    for (let i = -4; i <= 4; i++) {
      addCyl(ctx, 0.0035, 0.0042, 0.068, 6, 'marble', i * 0.016, 0.014, 0.016);
      if (hi) addSphere(ctx, 0.004, 5, 4, 'marbleWarm', i * 0.016, 0.096, 0.008, 0.8, 1.9, 0.8);
    }
    arcade(ctx, 5, 0.112, 0.032, 0.006, 'limestone', 0, 0.014, 0.011);
    windows(ctx, 7, 0.126, 0.019, 0, 0.059, 0.010);
    addBox(ctx, 0.056, 0.026, 0.010, 'windowAmber', 0, 0.040, 0.009);
    addCyl(ctx, 0.050, 0.052, 0.056, hi ? 16 : 10, 'marble', 0, 0.086, -0.032);
    addCyl(ctx, 0.053, 0.053, 0.014, hi ? 16 : 10, 'windowAmber', 0, 0.108, -0.032);
    addDome(ctx, 0.052, 1.38, hi ? 16 : 10, 7, 'slateBlue', 0, 0.140, -0.032);
    if (hi) for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      const rib = t => [0.053 * Math.cos(t) * Math.cos(a), 0.14 + 0.073 * Math.sin(t), 0.053 * Math.cos(t) * Math.sin(a) - 0.032];
      for (let j = 0; j < 5; j++) addStrut(ctx, rib(j * 0.28), rib((j + 1) * 0.28), 0.002, 0.002, 'marbleWarm');
    }
    addCyl(ctx, 0.013, 0.015, 0.040, 8, 'marble', 0, 0.208, -0.032);
    addCone(ctx, 0.015, 0.026, 8, 'gold', 0, 0.248, -0.032);
  },

  // 26. STONEHENGE MEGALITHIC CIRCLE (GB) — Iconic Salisbury Plain Open Horseshoe & Outer Ring!
  stonehenge(ctx) {
    const hi = ctx.hi;
    // Lush Salisbury Plain turf platform + circular earthwork henge bank & sunken ditch
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 28 : 16, 'emerald', 0, 0, 0);
    // Outer circular henge bank with open NE solstice avenue gap (around angle = 0)
    addTorus(ctx, 0.132, 0.0085, 5, hi ? 26 : 14, 'emeraldLt', 0, 0.014, 0, HALF_PI, 0, 0.28, TWO_PI - 0.56);
    // Subtle inner earthwork ditch & raised central grassy sanctuary disc
    addCyl(ctx, 0.122, 0.124, 0.003, hi ? 24 : 14, 'olive', 0, 0.013, 0);
    addCyl(ctx, 0.108, 0.112, 0.005, hi ? 24 : 14, 'emerald', 0, 0.013, 0);

    // Outer Sarsen Stone Circle (10 weathered upright grey Sarsens + curved horizontal lintels + weathered gaps)
    const ringR = 0.092;
    const outerN = 10;
    const uprightH = 0.076;
    // Stones 6 and 7 are artfully weathered/shorter, leaving authentic prehistoric gaps on the SW rim
    const intactSpans = new Set([0, 1, 2, 3, 4, 8, 9]);
    for (let i = 0; i < outerN; i++) {
      const a = (i / outerN) * TWO_PI + 0.12;
      const sx = Math.cos(a) * ringR;
      const sz = Math.sin(a) * ringR;
      const weathered = i === 6 || i === 7;
      const h = weathered ? (i === 6 ? 0.048 : 0.056) : uprightH;
      const lean = (i % 3 === 0 ? 0.025 : i % 3 === 1 ? -0.020 : 0.010);
      addBox(ctx, 0.014, h, 0.021, i % 2 === 0 ? 'granite' : 'graniteLt', sx, 0.016, sz, lean, -a, 0);

      if (intactSpans.has(i)) {
        const aMid = ((i + 0.5) / outerN) * TWO_PI + 0.12;
        const lx = Math.cos(aMid) * ringR;
        const lz = Math.sin(aMid) * ringR;
        // Curved-fit horizontal stone lintel seated flush across the tops of uprights i and i+1
        addBox(ctx, 0.018, 0.015, 0.062, i % 2 === 0 ? 'graniteLt' : 'granite', lx, 0.016 + uprightH - 0.002, lz, 0, -aMid, 0);
      }
    }
    // Artfully fallen weathered Sarsen slab resting on the SW turf gap
    addBox(ctx, 0.016, 0.012, 0.044, 'granite', -0.064, 0.016, -0.072, 0.04, 0.65, 0.06);

    // Inner Horseshoe of 5 Distinct Tall Sarsen Trilithons (OPEN center & open NE solstice avenue — NO central tower!)
    const horseR = 0.056;
    const trilithons = [
      { a: Math.PI,        h: 0.124 }, // Great Central Back Trilithon (tallest, set cleanly back at x = -0.056)
      { a: Math.PI - 0.78, h: 0.108 }, // North-West mid trilithon
      { a: Math.PI + 0.78, h: 0.108 }, // South-West mid trilithon
      { a: Math.PI - 1.52, h: 0.094 }, // North flanking trilithon
      { a: Math.PI + 1.52, h: 0.094 }  // South flanking trilithon
    ];
    for (let ti = 0; ti < trilithons.length; ti++) {
      const tr = trilithons[ti];
      const rx = Math.cos(tr.a) * horseR;
      const rz = Math.sin(tr.a) * horseR;
      // Tangential offset places 2 cleanly separated uprights with open daylight gateway between them!
      const sep = 0.0145;
      const dx = -Math.sin(tr.a) * sep;
      const dz =  Math.cos(tr.a) * sep;
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx - dx, 0.016, rz - dz, 0, -tr.a, 0);
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx + dx, 0.016, rz + dz, 0, -tr.a, 0);
      addBox(ctx, 0.019, 0.016, 0.048, 'graniteLt', rx, 0.016 + tr.h - 0.002, rz, 0, -tr.a, 0);
    }

    // Inner Welsh Bluestone Horseshoe Arc (low dark stones leaving the grassy sanctuary open)
    const blueN = hi ? 7 : 5;
    for (let bi = 0; bi < blueN; bi++) {
      const ba = Math.PI - 1.38 + (bi / (blueN - 1)) * 2.76;
      const bh = 0.028 + (bi % 2) * 0.007;
      addBox(ctx, 0.0085, bh, 0.010, 'slateRoof', Math.cos(ba) * 0.032, 0.016, Math.sin(ba) * 0.032, 0, -ba, 0);
    }

    // Flat recumbent Altar Stone + warm solstice dawn ember at the open center
    addBox(ctx, 0.016, 0.007, 0.028, 'granite', -0.012, 0.016, 0, 0, 0.12, 0);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', -0.012, 0.025, 0);

    // Solitary leaning Heel Stone standing outside the NE solstice avenue!
    addBox(ctx, 0.015, 0.056, 0.018, 'granite', 0.130, 0.012, 0.010, 0.05, -0.18, -0.22);
    if (hi) {
      // Subtle avenue Station Stones on outer henge perimeter
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt', -0.118, 0.014,  0.046, 0, 0.3, 0);
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt',  0.112, 0.014, -0.058, 0, -0.4, 0);
    }
  },

  // 27. PARTHENON & ACROPOLIS (GR)
  parthenon(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.126, 0.142, 0.072, hi ? 16 : 10, 'travertine', 0, 0, 0);
    addPoly(ctx, 'icosa', 0.042, 'graniteLt', -0.068, 0.028, 0.032, 1.0, 0.7, 1.0);
    // 3-stepped Pentelic marble crepidoma stylobate
    addBox(ctx, 0.176, 0.008, 0.112, 'marbleWarm', 0, 0.070, 0);
    addBox(ctx, 0.166, 0.008, 0.102, 'marble',     0, 0.078, 0);
    // Peripteral Doric fluted colonnade (8 × 4 in diorama, 5 × 3 on globe!)
    const xs = hi ? [-0.072, -0.051, -0.031, -0.010, 0.010, 0.031, 0.051, 0.072] : [-0.068, -0.034, 0, 0.034, 0.068];
    for (const x of xs) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086,  0.042);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086, -0.042);
    }
    for (const z of [-0.014, 0.014]) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', -0.072, 0.086, z);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble',  0.072, 0.086, z);
    }
    // Recessed golden inner cella sanctuary
    addBox(ctx, 0.096, 0.072, 0.048, 'windowAmber', 0, 0.088, 0);
    // Classical architrave entablature + crisp triangular Doric pediment roof!
    addBox(ctx, 0.168, 0.018, 0.102, 'marble', 0, 0.184, 0);
    addGableRoof(ctx, 0.166, 0.104, 0.042, 'marbleWarm', 0, 0.202, 0, 0);
  },

  // 28. SANTORINI COBALT DOMES & OIA CALDERA (GR)
  santorini_domes(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.114, 0.132, 0.092, hi ? 14 : 9, 'basalt', 0, 0.010, -0.008);
    addBox(ctx, 0.132, 0.052, 0.074, 'whitewash', -0.014, 0.096, 0.018);
    addBox(ctx, 0.104, 0.064, 0.068, 'whitewash',  0.016, 0.122, -0.016);
    addBox(ctx, 0.072, 0.060, 0.060, 'whitewash', -0.022, 0.148, -0.026);
    addBox(ctx, 0.026, 0.016, 0.008, 'windowAmber', -0.032, 0.118, 0.054);
    addBox(ctx, 0.028, 0.016, 0.008, 'windowAmber',  0.026, 0.146, 0.019);
    // 3 luminous Aegean cobalt-blue Cycladic domes!
    const dSegs = hi ? 14 : 8;
    addDome(ctx, 0.042, 1.00, dSegs, 6, 'cobalt', -0.022, 0.206, -0.026);
    addDome(ctx, 0.032, 1.00, dSegs, 6, 'cobalt',  0.034, 0.184, -0.006);
    addDome(ctx, 0.024, 1.00, dSegs, 5, 'cobalt', -0.046, 0.146,  0.030);
    addBox(ctx, 0.020, 0.052, 0.010, 'whitewash', 0.018, 0.186, -0.048);
    addSphere(ctx, 0.006, 6, 4, 'gold', -0.022, 0.252, -0.026);
  },

  // 33. BASÍLICA DE LA SAGRADA FAMÍLIA (ES)
  sagrada_familia(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.19, 0.012, 0.206, 'travertine');
    addBox(ctx, 0.168, 0.007, 0.186, 'travertineLt', 0, 0.012);
    addBox(ctx, 0.13, 0.069, 0.144, 'sandstone', 0, 0.019);
    addBox(ctx, 0.105, 0.034, 0.104, 'travertine', 0, 0.086);
    addGableRoof(ctx, 0.12, 0.106, 0.028, 'sandstone', 0, 0.12, 0, HALF_PI);

    for (const side of [-1, 1]) {
      // Recessed portals and inclined columns beneath the projecting porch.
      addBox(ctx, 0.147, 0.075, 0.031, 'travertine', 0, 0.019, side * 0.057);
      addBox(ctx, 0.127, 0.049, 0.003, 'archShadow', 0, 0.019, side * 0.073);
      for (const x of [-0.044, 0, 0.044]) {
        addArchedWall(ctx, 0.044, 0.05, 0.011, 0.031, x ? 0.037 : 0.045, 'travertineLt',
          x, 0.019, side * 0.079, 0, 1, 1, 1, { pointed: true, segs: hi ? 6 : 3 });
        if (hi) {
          addBox(ctx, 0.023, 0.025, 0.002, 'verdigris', x, 0.019, side * 0.075);
          addBox(ctx, 0.002, 0.025, 0.003, 'gold', x, 0.019, side * 0.076);
        }
      }
      for (const s of [-1, 1]) {
        addStrut(ctx, [s * 0.073, 0.019, side * 0.09], [s * 0.047, 0.067, side * 0.085], 0.009, 0.01, 'marbleWarm');
        addStrut(ctx, [s * 0.068, 0.064, side * 0.085], [0, 0.098, side * 0.079], 0.006, 0.009, 'marbleWarm');
        for (let i = 1; i < 5; i++) {
          addStrut(ctx, [s * i * 0.012, 0.067, side * 0.083],
            [s * i * 0.01, 0.097 - i * 0.005, side * 0.08], 0.0028, 0.003, 'limestone');
        }
      }
      addBox(ctx, 0.14, 0.005, 0.017, 'limestone', 0, 0.065, side * 0.08);
      addTorus(ctx, 0.009, 0.002, 4, 10, 'gold', 0, 0.08, side * 0.085);
      for (let j = -2; j <= 2; j++) {
        const z = j * 0.02;
        addBox(ctx, 0.004, 0.045, 0.013, 'slateRoof', side * 0.065, 0.031, z);
        addBox(ctx, 0.002, 0.04, 0.004, j % 2 ? 'windowAmber' : 'glassSky', side * 0.067, 0.033, z);
        addStrut(ctx, [side * 0.073, 0.019, z - 0.009], [side * 0.064, 0.092, z - 0.009], 0.007, 0.006, 'travertineLt');
        addCone(ctx, 0.011, 0.028, 6, 'travertine', side * 0.062, 0.086, z);
        addPoly(ctx, 'octa', 0.005, j % 2 ? 'vermilion' : 'gold', side * 0.062, 0.115, z);
      }
    }

    // Deep apertures wrap all the way around the parabolic bell towers. The
    // exposed ribs and horizontal landings enclose a darker inner shaft.
    function bellTower(x, z, base, h, r, cap, main = false) {
      const sectors = hi ? 8 : 6;
      const levels = hi ? 6 : 4;
      const radius = t => r * (1 - 0.3 * t - 0.43 * t * t);
      const ring = (t, a) => [x + radius(t) * Math.sin(a), base + h * t, z + radius(t) * Math.cos(a)];
      for (let i = 0; i < levels; i++) {
        const t = i / levels, next = (i + 1) / levels;
        const y = base + h * t;
        const landing = i === 0 ? 0.012 : 0.005;
        addCyl(ctx, radius(t), radius(t) * 1.04, landing, sectors, 'travertineLt', x, y, z);
        addCyl(ctx, radius(next) * 0.76, radius(t) * 0.76, h / levels - landing, sectors,
          i % 3 === 1 ? 'windowAmber' : 'operaGlass', x, y + landing, z);
        for (let k = 0; k < sectors; k++) {
          const a = k * TWO_PI / sectors;
          const w = radius(t) * (hi ? 0.4 : 0.52);
          addStrut(ctx, ring(t, a), ring(next, a), w, w, main ? 'marbleWarm' : 'travertine');
        }
      }
      const top = base + h;
      addCyl(ctx, r * 0.46, r * 0.32, 0.008, sectors, 'gold', x, top - 0.004, z);
      if (main) {
        addBox(ctx, 0.01, 0.043, 0.01, 'marble', x, top, z);
        addBox(ctx, 0.035, 0.01, 0.01, 'marble', x, top + 0.025, z);
        addBox(ctx, 0.01, 0.01, 0.035, 'marble', x, top + 0.025, z);
        addSphere(ctx, 0.006, 6, 4, 'torchGold', x, top + 0.03, z);
      } else {
        addPoly(ctx, 'icosa', 0.0085, cap, x, top + 0.009, z, 1, 1.3, 1);
        addPoly(ctx, 'octa', 0.006, 'gold', x, top + 0.021, z);
        if (hi) for (const s of [-1, 1]) {
          addPoly(ctx, 'octa', 0.0045, 'marbleWarm', x + s * 0.007, top + 0.013, z);
        }
      }
    }

    for (const s of [-1, 1]) {
      for (const f of [-1, 1]) {
        bellTower(s * 0.056, f * 0.057, 0.092, 0.128, 0.0165, 'vermilion');
        bellTower(s * 0.019, f * 0.063, 0.092, 0.154, 0.017, 'turquoise');
        // Four evangelist pinnacles cluster around the taller central lantern.
        const x = s * 0.032, z = f * 0.024;
        addCyl(ctx, 0.013, 0.02, 0.071, 8, 'travertineLt', x, 0.111, z);
        addCyl(ctx, 0.006, 0.013, 0.077, 8, 'sandstone', x, 0.182, z);
        for (const y of [0.168, 0.19, 0.218, 0.244]) {
          const r = 0.016 - (y - 0.168) * 0.094;
          addCyl(ctx, r, r, 0.004, 8, 'marbleWarm', x, y, z);
        }
        addPoly(ctx, 'octa', 0.01, 'marbleWarm', x, 0.262, z, 1, 1.6, 1);
      }
    }
    bellTower(0, 0, 0.126, 0.208, 0.027, null, true);
  },

  // 36. SAINT BASIL'S CATHEDRAL (RU)
  st_basils(ctx) {
    const hi = ctx.hi;
    // The gallery has a white stone arcade and a separate pitched roof on each side.
    addBox(ctx, 0.193, 0.012, 0.193, 'travertine');
    addBox(ctx, 0.165, 0.055, 0.165, 'brick', 0, 0.012);
    addBox(ctx, 0.184, 0.005, 0.184, 'marbleWarm', 0, 0.059);
    for (const side of [-1, 1]) {
      for (const cross of [false, true]) {
        const yaw = cross ? HALF_PI : 0;
        const at = (u, y, d) => cross ? [side * d, y, u] : [u, y, side * d];
        addGableRoof(ctx, 0.19, 0.033, 0.018, 'emerald', ...at(0, 0.064, 0.078), yaw);
        for (let i = -2; i <= 2; i++) {
          const u = i * 0.034;
          addBox(ctx, 0.026, 0.036, 0.003, 'archShadow', ...at(u, 0.012, 0.083), 0, yaw);
          addArchedWall(ctx, 0.034, 0.047, 0.01, 0.021, 0.036, 'marbleWarm',
            ...at(u, 0.012, 0.089), yaw, 1, 1, 1, { segs: hi ? 6 : 3 });
          if (hi) addBox(ctx, 0.009, 0.019, 0.002, 'lanternWarm', ...at(u, 0.02, 0.085), 0, yaw);
        }
      }
      for (let i = 0; i < 6; i++) {
        addBox(ctx, 0.033, 0.005 + i * 0.003, 0.008, 'limestone', side * 0.067, 0, 0.132 - i * 0.007);
      }
      addArchedWall(ctx, 0.038, 0.039, 0.022, 0.024, 0.032, 'brick', side * 0.067, 0.02, 0.105);
      addPyramid(ctx, 0.022, 0.039, 'forestDark', side * 0.067, 0.059, 0.105);
    }

    const cross = (x, y, z) => {
      addBox(ctx, 0.0023, 0.018, 0.0023, 'gold', x, y, z);
      addBox(ctx, 0.012, 0.0022, 0.002, 'gold', x, y + 0.011, z);
      if (hi) addBox(ctx, 0.008, 0.0017, 0.002, 'gold', x, y + 0.005, z, 0, 0, 0.28);
    };
    // Central Intercession chapel, octagonal tent and gilt lantern.
    addCyl(ctx, 0.036, 0.043, 0.115, 8, 'brick', 0, 0.065);
    addCyl(ctx, 0.045, 0.036, 0.015, 8, 'marbleWarm', 0, 0.18);
    addCyl(ctx, 0.011, 0.044, 0.095, 8, 'crimson', 0, 0.195);
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      const point = (r, y) => [r * Math.sin(a), y, r * Math.cos(a)];
      addStrut(ctx, point(0.044, 0.195), point(0.011, 0.29), 0.0035, 0.0035, 'marbleWarm');
      addPyramid(ctx, 0.009, 0.024, 'emerald', ...point(0.039, 0.195), a);
    }
    for (const y of [0.224, 0.253, 0.28]) {
      const r = 0.046 - (y - 0.195) * 0.347;
      addCyl(ctx, r, r + 0.001, 0.004, 8, 'gold', 0, y);
    }
    addCyl(ctx, 0.012, 0.014, 0.012, 8, 'marble', 0, 0.289);
    for (const band of [0, 1]) {
      attachMesh(ctx, `basil_0_${band}_${hi}`, () => basilTiles(0, band, hi),
        'gold', 0, 0.301, 0, 0, 0, 0, 0.016, 0.032, 0.016);
    }
    cross(0, 0.331, 0);

    const domes = [
      ['emerald', 'marble', 1], ['vermilion', 'gold', 0], ['cobalt', 'whitewash', -1],
      ['forestDark', 'emeraldLt', 2], ['crimson', 'marble', -1], ['turquoise', 'cobalt', 0],
      ['emerald', 'gold', 2], ['crimson', 'marbleWarm', 1]
    ];
    domes.forEach(([primary, accent, pattern], i) => {
      const a = i * Math.PI / 4;
      const x = 0.079 * Math.sin(a), z = 0.079 * Math.cos(a);
      const y = i % 2 ? 0.15 : 0.19;
      const r = i % 2 ? 0.022 : 0.031;
      addCyl(ctx, r * 0.86, r, y - 0.116, 8, 'brick', x, 0.061, z);
      addCyl(ctx, r, r * 0.87, 0.009, 8, 'marbleWarm', x, y - 0.055, z);
      addCyl(ctx, r * 0.69, r, 0.015, 8, i % 2 ? 'emerald' : 'vermilion', x, y - 0.046, z);
      addCyl(ctx, r * 0.68, r * 0.68, 0.032, 8, 'crimson', x, y - 0.032, z);
      addCyl(ctx, r * 0.73, r * 0.78, 0.006, 8, 'marble', x, y - 0.006, z);
      for (let k = 0; k < 8; k++) {
        const b = k * Math.PI / 4;
        const at = (rho, h, angle = b) => [x + r * rho * Math.sin(angle), h, z + r * rho * Math.cos(angle)];
        addBox(ctx, 0.004, 0.025, 0.004, 'marbleWarm', ...at(0.68, y - 0.031), 0, b);
        if (hi || !(k % 2)) {
          addBox(ctx, 0.005, 0.016, 0.003, k % 2 ? 'archShadow' : 'windowAmber',
            ...at(0.65, y - 0.028, b + Math.PI / 8), 0, b + Math.PI / 8);
          addBox(ctx, 0.0045, y - 0.12, 0.005, 'marbleWarm', ...at(0.95, 0.066), 0, b);
        }
        if (hi) addPyramid(ctx, r * 0.2, 0.012, 'marbleWarm', ...at(0.86, y - 0.046), b);
      }
      // Both colours share the same seam vertices, including the spiral's tip.
      for (const band of [0, 1]) {
        attachMesh(ctx, `basil_${pattern}_${band}_${hi}`, () => basilTiles(pattern, band, hi),
          band ? accent : primary, x, y, z, 0, a, 0, r, 1.86 * r, r);
      }
      cross(x, y + r * 1.8, z);
    });
  },

  // 37. NEUSCHWANSTEIN CASTLE (DE)
  neuschwanstein(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.138, 0.080, 0.068, hi ? 14 : 8, 'granite', 0, 0, 0);
    addTree(ctx, 'pine', -0.086, 0.018, 0.052, 0.95);
    addTree(ctx, 'pine',  0.084, 0.016, 0.048, 0.90);
    addBox(ctx, 0.148, 0.082, 0.066, 'whitewash', -0.008, 0.062, 0);
    addGableRoof(ctx, 0.152, 0.070, 0.046, 'slateBlue', -0.008, 0.144, 0, 0);
    windows(ctx, 7, 0.115, 0.021, -0.008, 0.104, 0.033, 'archShadow');
    if (hi) windows(ctx, 7, 0.115, 0.015, -0.008, 0.078, 0.033, 'windowAmber');
    for (const x of [-0.06, 0.056]) {
      const y = x < 0 ? 0.24 : 0.214, z = x < 0 ? -0.014 : 0.014;
      addCyl(ctx, 0.026, 0.022, 0.01, 10, 'marbleWarm', x, y - 0.036, z);
      windows(ctx, 2, 0.022, 0.017, x, y - 0.023, z + (x < 0 ? 0.022 : 0.018));
    }
    addBox(ctx, 0.076, 0.048, 0.038, 'graniteLt', 0.012, 0.035, 0.058);
    addArchedWall(ctx, 0.073, 0.049, 0.036, 0.025, 0.037, 'brick', 0.012, 0.083, 0.058);
    addGableRoof(ctx, 0.078, 0.041, 0.025, 'slateRoof', 0.012, 0.132, 0.058);
    for (const x of [-0.026, 0.05]) {
      addCyl(ctx, 0.011, 0.014, 0.124, 8, 'marble', x, 0.046, 0.06);
      addCone(ctx, 0.015, 0.048, 8, 'slateBlue', x, 0.17, 0.06);
    }
    const tSegs = hi ? 12 : 8;
    addCyl(ctx, 0.023, 0.025, 0.178, tSegs, 'whitewash', -0.060, 0.062, -0.014);
    addCone(ctx, 0.030, 0.094, tSegs, 'slateBlue', -0.060, 0.240, -0.014);
    addCyl(ctx, 0.019, 0.021, 0.152, tSegs, 'whitewash',  0.056, 0.062,  0.014);
    addCone(ctx, 0.026, 0.080, tSegs, 'slateBlue',  0.056, 0.214,  0.014);
    addBox(ctx, 0.042, 0.092, 0.044, 'brick', 0.066, 0.058, -0.020);
  },

  // 38. BRANDENBURG GATE (DE)
  brandenburg_gate(ctx) {
    addBox(ctx, 0.282, 0.009, 0.136, 'graniteLt');
    addBox(ctx, 0.274, 0.008, 0.124, 'limestone', 0, 0.009);
    // Five through passages, with the broader central drive between paired Doric fronts.
    for (const x of [-0.09,-0.056,-0.022,0.022,0.056,0.09]) {
      addBox(ctx, 0.011, 0.127, 0.072, 'travertine', x, 0.017, 0);
      for (const z of [-0.042, 0.042]) {
        addBox(ctx, 0.024, 0.008, 0.024, 'marbleWarm', x, 0.017, z);
        addCyl(ctx, 0.008, 0.01, 0.105, ctx.hi ? 10 : 6, 'travertineLt', x, 0.025, z);
        addCyl(ctx, 0.013, 0.008, 0.008, 8, 'limestone', x, 0.13, z);
        addBox(ctx, 0.025, 0.006, 0.025, 'marbleWarm', x, 0.138, z);
      }
    }
    for (const x of [-0.116, 0.116]) {
      addBox(ctx, 0.035, 0.07, 0.063, 'travertine', x, 0.017, 0);
      for (const z of [-0.041, 0.041]) {
        for (const dx of [-0.011, 0.011]) addCyl(ctx, 0.005, 0.006, 0.07, 6, 'marbleWarm', x + dx, 0.017, z);
        addBox(ctx, 0.014, 0.044, 0.004, 'archShadow', x, 0.017, z * 0.78);
      }
      addBox(ctx, 0.041, 0.009, 0.099, 'limestone', x, 0.087, 0);
      addGableRoof(ctx, 0.098, 0.041, 0.013, 'travertineLt', x, 0.096, 0, HALF_PI);
    }
    addBox(ctx, 0.206, 0.027, 0.106, 'travertine', 0, 0.144, 0);
    addBox(ctx, 0.214, 0.007, 0.114, 'marbleWarm', 0, 0.171, 0);
    addBox(ctx, 0.114, 0.021, 0.079, 'limestone', 0, 0.178, 0);
    addBox(ctx, 0.12, 0.005, 0.084, 'marbleWarm', 0, 0.199, 0);
    for (const z of [-0.054, 0.054]) {
      for (let j = -6; j <= 6; j++) addBox(ctx, 0.007, 0.016, 0.004, 'travertineLt', j * 0.015, 0.152, z);
    }
    // Copper quadriga with four raised heads, chariot wheels and winged Victoria.
    for (const x of [-0.033,-0.011,0.011,0.033]) {
      addSphere(ctx, 0.009, 6, 4, 'verdigris', x, 0.223, 0.009, 0.95, 1, 1.95);
      addStrut(ctx, [x,0.222,0.018], [x,0.242,0.025], 0.011, 0.012, 'verdigris');
      addSphere(ctx, 0.007, 6, 4, 'verdigris', x, 0.242, 0.029, 1, 1, 1.55);
      for (const s of [-1, 1]) addStrut(ctx, [x,0.222,0.009 + s * 0.009], [x + s * 0.004,0.204,0.009 + s * 0.016], 0.005, 0.005, 'verdigris');
    }
    addBox(ctx, 0.032, 0.015, 0.022, 'verdigris', 0, 0.212, -0.019);
    for (const s of [-1, 1]) {
      addTorus(ctx, 0.01, 0.003, 4, 8, 'verdigris', s * 0.017, 0.217, -0.019, 0, HALF_PI);
      addStrut(ctx, [0,0.24,-0.017], [s * 0.024,0.26,-0.029], 0.009, 0.007, 'verdigris');
    }
    addCyl(ctx, 0.006, 0.012, 0.027, 6, 'verdigris', 0, 0.224, -0.017);
    addSphere(ctx, 0.007, 6, 4, 'verdigris', 0, 0.255, -0.017);
    addBox(ctx, 0.003, 0.055, 0.003, 'ironBronze', 0.012, 0.223, -0.008);
    addTorus(ctx, 0.008, 0.0025, 4, 10, 'gold', 0.012, 0.28, -0.008);
  },

  // 39. THE MATTERHORN (CH)
  matterhorn(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addTree(ctx, 'snowPine', -0.086, 0.012, 0.066, 0.90);
    addTree(ctx, 'snowPine',  0.082, 0.012, 0.070, 0.90);
    addAlpineMassifPeak(ctx, 0.102, 0.286, 4, 0.19, 'granite', 0.54, 0.005, 0.012, -0.018, 0.42);
    addAlpineMassifPeak(ctx, 0.055, 0.145, 5, -0.13, 'basalt', 0.36, -0.068, 0.012, 0.012, 0.23);
    addAlpineMassifPeak(ctx, 0.046, 0.11, 5, 0.16, 'graniteLt', 0.28, 0.072, 0.012, 0.01, -0.46);
    addBox(ctx, 0.030, 0.020, 0.024, 'woodWarm', 0.026, 0.014, 0.084);
    addBox(ctx, 0.016, 0.010, 0.026, 'windowAmber', 0.026, 0.018, 0.084);
    addGableRoof(ctx, 0.034, 0.028, 0.016, 'snow', 0.026, 0.034, 0.084, 0);
  },

  // 47. TOWER BRIDGE & TOWER OF LONDON (GB)
  tower_bridge(ctx) {
    const hi = ctx.hi;
    // The turntable already has a continuous water surface at the plinth rim.
    const water = hi ? 0 : 0.012;
    if (!hi) addCyl(ctx, 0.152, 0.154, water, 24, 'oceanDeep');
    addBox(ctx, 0.297, 0.009, 0.036, 'slateRoof', 0, 0.046);
    for (const side of [-1, 1]) {
      const tx = side * 0.063;
      // Rounded granite cutwaters and the river end of the approach viaduct.
      for (const [y, h, w, material] of [
        [water, 0.019 - water, 0.029, 'basalt'], [0.019, 0.023, 0.026, 'graniteLt'], [0.042, 0.005, 0.028, 'limestone']
      ]) {
        addBox(ctx, w * 2, h, 0.042, material, tx, y);
        for (const sz of [-1, 1]) {
          addCyl(ctx, w, w, h - 0.0002, hi ? 16 : 8, material, tx, y, sz * 0.021);
        }
      }
      addBox(ctx, 0.016, 0.046 - water, 0.046, 'graniteLt', side * 0.139, water);
      addBox(ctx, 0.019, 0.005, 0.05, 'travertine', side * 0.139, 0.041);
      addArchedWall(ctx, 0.06, 0.066, 0.045, 0.04, 0.05, 'travertine', tx, 0.046, 0, HALF_PI,
        1, 1, 1, { pointed: true });
      addBox(ctx, 0.045, 0.064, 0.06, 'limestone', tx, 0.112);
      for (const y of [0.088, 0.108, 0.137, 0.158, 0.174]) {
        addBox(ctx, 0.049, 0.004, 0.064, 'marbleWarm', tx, y);
      }
      addPyramid(ctx, 0.024, 0.044, 'slateRoof', tx, 0.177);
      addBox(ctx, 0.0017, 0.024, 0.0017, 'gold', tx, 0.218);
      addBox(ctx, 0.016, 0.01, 0.0014, 'whitewash', tx + 0.008, 0.231);
      addBox(ctx, 0.0162, 0.0022, 0.0016, 'crimson', tx + 0.008, 0.235);
      addBox(ctx, 0.0022, 0.01, 0.0018, 'crimson', tx + 0.008, 0.231);
      for (const face of [-1, 1]) {
        const z = face * 0.03;
        addBox(ctx, 0.049, 0.004, 0.017, 'marbleWarm', tx, 0.054, face * 0.024);
        for (const y of [0.063, 0.094, 0.115, 0.143, 0.163]) {
          const h = y === 0.063 || y === 0.115 ? 0.019 : 0.01;
          for (let i = -1; i <= 1; i++) {
            const x = tx + i * 0.01;
            addBox(ctx, 0.006, h, 0.002, 'slateRoof', x, y, z);
            if (hi || i === 0) {
              addBox(ctx, 0.003, h * 0.72, 0.001, 'windowAmber', x, y + 0.001, z + face * 0.0011);
            }
            if (hi) addBox(ctx, 0.008, 0.0016, 0.004, 'travertineLt', x, y - 0.0015, z);
          }
        }
        for (const y of [0.114, 0.162]) {
          for (let k = -2; k <= 2; k++) {
            addBox(ctx, 0.0025, y < 0.16 ? 0.019 : 0.01, 0.005,
              k % 2 ? 'windowAmber' : 'archShadow', tx + 0.0227 * face, y, k * 0.009);
          }
        }
        for (const dx of [-0.02, 0.02]) {
          const x = tx + dx;
          addCyl(ctx, 0.006, 0.007, 0.13, 8, 'travertineLt', x, 0.047, z);
          addCyl(ctx, 0.008, 0.006, 0.008, 8, 'marbleWarm', x, 0.177, z);
          addCyl(ctx, 0.007, 0.007, 0.008, 8, 'graniteLt', x, 0.185, z);
          addCone(ctx, 0.0085, 0.024, 8, 'slateBlue', x, 0.193, z);
          addCone(ctx, 0.002, 0.008, 5, 'gold', x, 0.215, z);
          if (hi) for (const y of [0.087, 0.137, 0.192]) {
            addCyl(ctx, 0.008, 0.008, 0.003, 8, 'marbleWarm', x, y, z);
          }
        }
        // The chain curves from the tower saddle to an anchorage on the shore pier.
        const cz = face * 0.019;
        const cable = t => [side * (0.084 + 0.059 * t), 0.058 + 0.093 * (1 - t) ** 2, cz];
        const spans = hi ? 13 : 7;
        for (let i = 0; i < spans; i++) {
          const p = cable(i / spans), q = cable((i + 1) / spans);
          addStrut(ctx, p, q, 0.0046, 0.0048, 'slateBlue');
          if (hi) addStrut(ctx, [p[0], p[1] + 0.002, cz], [q[0], q[1] + 0.002, cz], 0.0014, 0.005, 'marble');
          if (i > 0) addStrut(ctx, p, [p[0], 0.055, cz], 0.0015, 0.0015, 'pastelBlue');
        }
        addBox(ctx, 0.008, 0.009, 0.007, 'slateBlue', side * 0.143, 0.053, cz);
        addStrut(ctx, [side * 0.039, 0.032, cz], [0, 0.047, cz], 0.004, 0.004, 'slateBlue');
        if (hi) for (let i = 1; i <= 5; i++) {
          addBox(ctx, 0.0018, i * 0.0024, 0.002, 'steel', side * 0.006 * i, 0.047 - i * 0.0024, cz);
        }
        for (let k = 0; k < (hi ? 6 : 2); k++) {
          addBox(ctx, 0.015 + k * 0.002, 0.0008, 0.0017, k % 2 ? 'waterFoam' : 'glassSky',
            tx + 0.019 * Math.sin(k * 4), water, face * (0.054 + k * 0.009), 0, 0.12 * Math.cos(k * 3));
        }
      }
    }
    for (const z of [-0.019, 0.019]) {
      addBox(ctx, 0.297, 0.005, 0.003, 'slateBlue', 0, 0.05, z);
      addBox(ctx, 0.296, 0.0015, 0.0025, 'vermilion', 0, 0.057, z);
      const rails = hi ? 36 : 18;
      for (let i = 0; i <= rails; i++) {
        addBox(ctx, 0.0015, 0.004, 0.002, 'marble', (i / rails - 0.5) * 0.294, 0.054, z);
      }
      // Open lattice between the twin elevated walkways.
      for (const y of [0.139, 0.152]) addBox(ctx, 0.084, 0.0036, 0.01, 'slateBlue', 0, y, z);
      for (let i = 0; i < 8; i++) {
        const x = (i - 4) * 0.0105;
        addStrut(ctx, [x, 0.14, z], [x + 0.0105, 0.153, z], 0.0019, 0.003, 'pastelBlue');
        addStrut(ctx, [x, 0.153, z], [x + 0.0105, 0.14, z], 0.0019, 0.003, 'marble');
        if (hi) addBox(ctx, 0.0014, 0.011, 0.003, 'steel', x, 0.142, z);
      }
      addCyl(ctx, 0.005, 0.005, 0.006, 8, 'gold', 0, 0.147, z - 0.003, HALF_PI);
    }
  },

  // 48. FLORENCE DUOMO — SANTA MARIA DEL FIORE (IT)
  florence_duomo(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.214, 0.016, 0.152, 'limestone', 0, 0, 0);
    addBox(ctx, 0.154, 0.094, 0.102, 'marble', -0.016, 0.016, 0);
    addCyl(ctx, 0.062, 0.064, 0.058, 8, 'marbleWarm', 0.018, 0.098, 0);
    addCyl(ctx, 0.067, 0.067, 0.014, 8, 'windowAmber', 0.018, 0.122, 0);
    // Brunelleschi's ribbed 8-sided terracotta cupola
    const profile = [[0.066,0.154], [0.06,0.194], [0.043,0.229], [0.015,0.264]];
    for (let i = 1; i < profile.length; i++) {
      const [r0, y0] = profile[i - 1], [r1, y1] = profile[i];
      addCyl(ctx, r1, r0, y1 - y0, 8, 'terracotta', 0.018, y0, 0);
      for (let j = 0; j < 8; j++) {
        const a = j * Math.PI / 4;
        const rib = (r, y) => [0.018 + r * Math.sin(a), y, r * Math.cos(a)];
        addStrut(ctx, rib(r0, y0), rib(r1, y1), 0.0045, 0.0045, 'marbleWarm');
      }
    }
    addGableRoof(ctx, 0.09, 0.104, 0.029, 'terracottaDk', -0.052, 0.11, 0);
    for (const y of [0.044, 0.088]) addBox(ctx, 0.156, 0.005, 0.105, 'verdigris', -0.016, y, 0);
    if (hi) windows(ctx, 6, 0.137, 0.026, -0.016, 0.054, 0.051);
    addCyl(ctx, 0.014, 0.017, 0.048, 8, 'marble', 0.018, 0.260, 0);
    addSphere(ctx, 0.010, 6, 5, 'gold', 0.018, 0.312, 0);
    // Giotto's Campanile
    addBox(ctx, 0.032, 0.244, 0.032, 'marble', -0.078, 0.016, 0.042);
    for (const y of [0.082, 0.13, 0.175, 0.216, 0.256]) {
      addBox(ctx, 0.037, 0.006, 0.037, 'verdigris', -0.078, y, 0.042);
      if (y > 0.15) windows(ctx, 2, 0.026, 0.024, -0.078, y - 0.029, 0.058);
    }
    addBox(ctx, 0.043, 0.009, 0.043, 'marbleWarm', -0.078, 0.262, 0.042);
  },

  // 49. VENICE GRAND CANAL & PIAZZA SAN MARCO (IT)
  venice_campanile(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.178, 0.016, 0.152, 'marbleWarm', 0, 0.010, -0.008);
    addBox(ctx, 0.108, 0.072, 0.078, 'marble', 0.028, 0.026, -0.028);
    const dSegs = hi ? 12 : 7;
    addDome(ctx, 0.028, 1.15, dSegs, 5, 'gold', 0.028, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris', -0.004, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris',  0.060, 0.098, -0.028);
    addBox(ctx, 0.040, 0.208, 0.040, 'brick', -0.052, 0.026, 0.020);
    addBox(ctx, 0.043, 0.036, 0.043, 'marble', -0.052, 0.232, 0.020);
    addBox(ctx, 0.046, 0.022, 0.046, 'windowAmber', -0.052, 0.238, 0.020);
    addPyramid(ctx, 0.028, 0.084, 'terracotta', -0.052, 0.268, 0.020);
    addSphere(ctx, 0.008, 6, 4, 'gold', -0.052, 0.354, 0.020);
    addTorus(ctx, 0.034, 0.008, 5, hi ? 12 : 8, 'marble', 0.026, 0.012, 0.078, 0, 0, 0, Math.PI);
  },

  // 50. MONT-SAINT-MICHEL TIDAL ABBEY (FR)
  mont_saint_michel(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 22 : 14, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.108, 0.122, 0.038, hi ? 16 : 12, 'granite', 0, 0.010, 0);
    addCyl(ctx, 0.084, 0.098, 0.052, hi ? 14 : 10, 'limestone', 0, 0.048, 0);
    addCyl(ctx, 0.060, 0.072, 0.056, hi ? 14 : 10, 'travertine', 0, 0.100, 0);
    addBox(ctx, 0.024, 0.009, 0.056, 'travertine', 0, 0.012, 0.124);
    addBox(ctx, 0.026, 0.025, 0.014, 'archShadow', 0, 0.021, 0.115);
    arcade(ctx, 1, 0.04, 0.034, 0.009, 'travertine', 0, 0.021, 0.125);
    for (let i = 0; i < 9; i++) {
      const a = TWO_PI * (i + 0.5) / 9;
      const x = Math.sin(a), z = Math.cos(a);
      addCyl(ctx, 0.015, 0.019, 0.061, 7, 'graniteLt', 0.11 * x, 0.011, 0.11 * z);
      const y = i % 2 ? 0.046 : 0.065;
      addBox(ctx, 0.048, 0.048, 0.031, 'travertineLt', 0.089 * x, y, 0.089 * z, 0, a);
      addGableRoof(ctx, 0.051, 0.034, 0.023, 'slateBlue', 0.089 * x, y + 0.048, 0.089 * z, a);
      if (hi) addBox(ctx, 0.008, 0.015, 0.006, 'windowAmber', 0.105 * x, y + 0.023, 0.105 * z, 0, a);
    }
    house(ctx, 0, 0.104, 0.044, 0.105, 0.064, 0.032, 'marbleWarm', 'slateRoof', 0.027);
    addBox(ctx, 0.029, 0.054, 0.029, 'travertineLt', 0, 0.206, 0);
    windows(ctx, 2, 0.024, 0.022, 0, 0.233, 0.015);
    addBox(ctx, 0.078, 0.062, 0.050, 'limestone', 0, 0.154, 0);
    addGableRoof(ctx, 0.082, 0.054, 0.034, 'slateRoof', 0, 0.216, 0, 0);
    addCone(ctx, 0.019, 0.09, 8, 'slateBlue', 0, 0.258, 0);
    addSphere(ctx, 0.008, 6, 5, 'gold', 0, 0.350, 0);
  },

  // 52. DUTCH WINDMILL — KINDERDIJK (NL)
  dutch_windmill(ctx) {
    addCyl(ctx, 0.147, 0.152, 0.014, 16, 'emerald');
    addBox(ctx, 0.21, 0.006, 0.042, 'turquoise', 0, 0.01, 0.091);
    addCyl(ctx, 0.061, 0.072, 0.065, 8, 'brick', 0, 0.014, -0.021);
    addCyl(ctx, 0.036, 0.061, 0.132, 8, 'woodWarm', 0, 0.079, -0.021);
    addCyl(ctx, 0.047, 0.047, 0.009, 8, 'whitewash', 0, 0.204, -0.021);
    addDome(ctx, 0.046, 0.92, 10, 5, 'slateRoof', 0, 0.213, -0.021);
    addBox(ctx, 0.028, 0.044, 0.01, 'woodDark', 0, 0.014, 0.047);
    addBox(ctx, 0.032, 0.006, 0.066, 'woodWarm', 0, 0.017, 0.087);
    const point = (a,r,y) => [r * Math.sin(a), y, r * Math.cos(a) - 0.021];
    addCyl(ctx, 0.079, 0.077, 0.008, 8, 'woodDark', 0, 0.077, -0.021);
    for (let i = 0; i < 8; i++) {
      const a = i * TWO_PI / 8;
      addStrut(ctx, point(a,0.062,0.044), point(a,0.077,0.078), 0.005, 0.005, 'woodDark');
      addStrut(ctx, point(a,0.077,0.084), point(a,0.077,0.104), 0.004, 0.004, 'whitewash');
      addStrut(ctx, point(a,0.077,0.104), point(a + TWO_PI / 8,0.077,0.104), 0.004, 0.004, 'whitewash');
      if (i % 2 === 0) {
        addBox(ctx, 0.023, 0.028, 0.009, 'whitewash', ...point(a,0.049,0.131), 0, a);
        addBox(ctx, 0.015, 0.02, 0.005, 'windowAmber', ...point(a,0.055,0.135), 0, a);
      }
    }
    addCyl(ctx, 0.012, 0.012, 0.074, 8, 'woodDark', 0, 0.218, 0.006, HALF_PI);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Group();
      blade.position.set(0, 0.218, 0.069);
      blade.rotation.z = 0.59 + i * HALF_PI;
      ctx.group.add(blade);
      const sail = { ...ctx, group: blade };
      addBox(sail, 0.009, 0.133, 0.008, 'woodDark');
      addBox(sail, 0.018, 0.098, 0.003, 'whitewash', 0.012, 0.033, -0.001);
      for (const x of [0.02, 0.034]) addBox(sail, 0.003, 0.101, 0.004, 'woodWarm', x, 0.031, 0.002);
      const ribs = ctx.hi ? 9 : 6;
      for (let j = 0; j <= ribs; j++) addBox(sail, 0.039, 0.003, 0.004, 'woodDark', 0.016, 0.03 + 0.1 * j / ribs, 0.004);
    }
    addSphere(ctx, 0.014, 8, 5, 'vermilion', 0, 0.218, 0.078);
  }
};

function landmark(modelId, archetype, label, country, pattern) {
  return { modelId, archetype, label, match: (name, iso2) => iso2 === country && pattern.test(name) };
}

export const rules = [
  landmark('vatican_gardens', 'terraced_hills', 'Vatican Gardens', 'VA', /vatican gardens/),
  landmark('isle_of_skye', 'alpine_peak', 'Isle of Skye & the Storr', 'GB', /isle of skye/),
  landmark('cologne_cathedral', 'cathedral_spire', 'Cologne Cathedral', 'DE', /cologne cathedral|kolner dom/),
  landmark('budapest_parliament', 'historic_hall', 'Hungarian Parliament', 'HU', /hungarian parliament|budapest parliament|parliament.*budapest/),
  landmark('meteora', 'cathedral_spire', 'Meteora Monasteries', 'GR', /meteora/),
  landmark('amsterdam_canals', 'timber_village', 'Amsterdam Canal Ring', 'NL', /amsterdam.*canal|grachtengordel/),
  landmark('belem_tower', 'fortress_castle', 'Belém Tower', 'PT', /belem tower|torre de belem/),
  landmark('dubrovnik', 'fortress_castle', 'Walled City of Dubrovnik', 'HR', /dubrovnik/),
  landmark('prague_castle', 'aqueduct_bridge', 'Prague Castle & Charles Bridge', 'CZ', /prague castle|charles bridge/),
  landmark('kizhi', 'cathedral_spire', 'Kizhi Wooden Churches', 'RU', /kizhi/),
  landmark('hallgrimskirkja', 'cathedral_spire', 'Hallgrímskirkja', 'IS', /hallgrimskirkja/),
  landmark('stari_most', 'aqueduct_bridge', 'Stari Most', 'BA', /stari most|old bridge.*mostar/),
  landmark('urnes_church', 'cathedral_spire', 'Urnes Stave Church', 'NO', /urnes stave/),
  landmark('pena_palace', 'fortress_castle', 'Pena Palace', 'PT', /pena palace|palacio da pena/),
  landmark('nyhavn', 'timber_village', 'Nyhavn Harbour', 'DK', /nyhavn/),
  landmark('trakai_castle', 'fortress_castle', 'Trakai Island Castle', 'LT', /trakai.*castle/),
  landmark('knossos', 'ancient_ruins', 'Palace of Knossos', 'GR', /knossos/),
  landmark('newgrange', 'megalith_monoliths', 'Newgrange Passage Tomb', 'IE', /newgrange|bru na boinne/)
];

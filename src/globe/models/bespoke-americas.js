import * as THREE from 'three';

import { HALF_PI, q, attachMesh, addBox, addCyl, addCone, addDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addGableRoof, addCactus, addTree } from './primitives.js';

// Faceted ground and water shelves, defined in the horizontal XZ plane.
function shelf(ctx, key, outline, y, height, material) {
  return attachMesh(ctx, 'americas_' + key, () => {
    const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)));
    return new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false }).rotateX(-HALF_PI);
  }, material, 0, y);
}

function terrain(ctx, material) {
  addCyl(ctx, 0.147, 0.151, 0.012, ctx.hi ? 32 : 16, material);
}

function foliage(ctx, x, y, z, r) {
  addPoly(ctx, 'icosa', r, 'forestDark', x, y, z, 1, 0.9, 1);
  if (ctx.hi) addPoly(ctx, 'icosa', r * 0.74, 'emeraldLt', x + r * 0.22, y + r * 0.55, z);
}

// Rows run left to right across the front, then upward or upstream.
// Duplicate triangle vertices to keep the chiseled planes flat shaded.
function facetedRows(rows, closed = false) {
  const vertices = [];
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    for (let j = 0; j < a.length - (closed ? 0 : 1); j++) {
      const k = (j + 1) % a.length;
      vertices.push(...a[j], ...a[k], ...b[j], ...b[j], ...a[k], ...b[k]);
    }
  }
  if (closed) {
    for (const ring of [rows[0], rows.at(-1)]) {
      const center = [0, ring[0][1], 0];
      for (let j = 0; j < ring.length; j++) {
        const a = ring[j], b = ring[(j + 1) % ring.length];
        if (ring === rows[0]) vertices.push(...center, ...b, ...a);
        else vertices.push(...center, ...a, ...b);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export const builders = {
  // 5. MACHU PICCHU & HUAYNA PICCHU (PE) — 6 Stepped Granite Terraces + 8 Inca Stone Temples + Jagged Crag!
  machu_picchu(ctx) {
    const hi = ctx.hi;
    // Deep emerald Urubamba Andean ridge saddle foundation
    addCyl(ctx, 0.144, 0.150, 0.016, hi ? 20 : 12, 'forestDark', 0, 0, 0);

    // 6 stepped curving Inca agricultural terraces (andenes): grey granite retaining walls + emerald grass shelves!
    const terraceCount = hi ? 6 : 4;
    for (let i = 0; i < terraceCount; i++) {
      const y = 0.014 + i * 0.015;
      const rW = 0.132 - i * 0.010;
      // Grey Inca stone retaining wall
      const wall = addCyl(ctx, rW, rW + 0.004, 0.011, hi ? 16 : 10, i % 2 === 0 ? 'granite' : 'graniteLt', 0.008, y, 0.016 - i * 0.003);
      wall.scale.set(1.06, 1, 0.88);
      // Emerald green cultivated terrace top shelf
      const shelf = addCyl(ctx, rW - 0.001, rW, 0.0045, hi ? 16 : 10, i % 2 === 0 ? 'emerald' : 'emeraldLt', 0.008, y + 0.0105, 0.016 - i * 0.003);
      shelf.scale.set(1.06, 1, 0.88);
    }

    // Central emerald Sacred Plaza saddle at top of the terraces
    const plazaY = 0.014 + terraceCount * 0.015;
    addBox(ctx, 0.118, 0.008, 0.072, 'emeraldLt', 0.008, plazaY - 0.004, 0.014);

    // Dramatic jagged multi-faceted Huayna Picchu granite-and-emerald crag rising behind!
    // Built from 5 asymmetric sculpted crag facets (NEVER one smooth party-hat cone!)
    addCone(ctx, 0.056, 0.228, 5, 'granite',    -0.036, 0.068, -0.056, 0.10, 0.40, -0.08);
    addCone(ctx, 0.048, 0.194, 5, 'emerald',    -0.016, 0.064, -0.046, 0.06, 1.15,  0.04);
    addCone(ctx, 0.042, 0.168, 5, 'basalt',     -0.062, 0.052, -0.042, 0.04, 0.85,  0.14);
    addCone(ctx, 0.038, 0.146, 5, 'forestDark',  0.022, 0.060, -0.062, -0.06, 0.50, -0.10);
    if (hi) {
      addCone(ctx, 0.030, 0.118, 4, 'graniteLt', -0.040, 0.162, -0.058, 0.05, 0.25, -0.05);
      addCone(ctx, 0.026, 0.096, 5, 'emeraldLt',  0.054, 0.052, -0.048, 0.04, 0.90, -0.12);
    }

    // 8 iconic pale-granite gabled Inca stone houses, Temple of the Sun & Intihuatana altar!
    const houses = [
      // [x, y, z, w, h, d, ry]
      [ 0.046, plazaY,  0.006, 0.034, 0.020, 0.020,  0.18],
      [ 0.048, plazaY,  0.034, 0.030, 0.018, 0.018,  0.15],
      [ 0.010, plazaY,  0.044, 0.032, 0.018, 0.019, -0.08],
      [-0.032, plazaY,  0.036, 0.030, 0.019, 0.020, -0.25],
      [-0.048, plazaY,  0.004, 0.028, 0.018, 0.018,  0.42],
      [ 0.022, plazaY, -0.016, 0.032, 0.022, 0.020, -0.12]
    ];
    const renderHouses = hi ? houses : houses.slice(0, 4);
    for (const [hx, hy, hz, w, h, d, ry] of renderHouses) {
      addBox(ctx, w, h, d, 'limestone', hx, hy, hz, 0, ry, 0);
      addGableRoof(ctx, w + 0.003, d + 0.003, 0.014, 'travertine', hx, hy + h, hz, ry);
      if (hi) {
        addBox(ctx, w * 0.34, h * 0.56, d + 0.002, 'archShadow', hx, hy + 0.002, hz, 0, ry, 0);
      }
    }

    // Curved semicircular Temple of the Sun (Torreón) on upper stone outcrop!
    addCyl(ctx, 0.018, 0.020, 0.028, hi ? 12 : 7, 'graniteLt', -0.012, plazaY, 0.006);
    addBox(ctx, 0.012, 0.014, 0.012, 'windowAmber', -0.012, plazaY + 0.006, 0.022);

    // Carved Intihuatana sacred sun-pillar altar + warm Andean ceremonial glow!
    addBox(ctx, 0.020, 0.010, 0.020, 'graniteLt', 0.014, plazaY, 0.016);
    addBox(ctx, 0.007, 0.016, 0.007, 'marbleWarm', 0.014, plazaY + 0.010, 0.016);
    addSphere(ctx, 0.0055, 6, 4, 'lanternWarm', 0.014, plazaY + 0.028, 0.016);
  },

  // 10. SALAR DE UYUNI (BO) — Mirror-Cyan Hexagonal Salt Flat + Rocky Isla Incahuasi & Cardón Cacti!
  salar_de_uyuni(ctx) {
    const hi = ctx.hi;
    // Expansive sky-mirror cyan-white crystalline salt flat disc
    addCyl(ctx, 0.146, 0.150, 0.010, hi ? 24 : 12, 'saltMirror', 0, 0, 0);

    // Crisp raised white hexagonal salt crust polygon ridges tessellating the foreground mirror!
    const hexCenters = hi
      ? [[0.042, 0.056], [-0.036, 0.068], [0.076, 0.006], [-0.078, 0.018], [0.006, 0.098]]
      : [[0.044, 0.056], [-0.040, 0.064], [0.072, -0.004]];
    for (const [hx, hz] of hexCenters) {
      addTorus(ctx, 0.028, 0.0022, 4, 6, 'saltCrust', hx, 0.011, hz, HALF_PI, 0, 0);
    }

    // Distant volcanic Tunupa Andean horizon ridge hugging the far rim
    addCone(ctx, 0.060, 0.088, 7, 'roseStone',  0.046, 0.008, -0.082);
    addCone(ctx, 0.040, 0.058, 7, 'snow',       0.046, 0.044, -0.082);
    addCone(ctx, 0.048, 0.064, 6, 'terracotta', -0.036, 0.008, -0.088);

    // Rocky fossilized-coral ISLA INCAHUASI island rising out of the mirror salt flat!
    addDome(ctx, 0.066, 0.56, hi ? 12 : 8, 5, 'adobe', -0.026, 0.008, -0.006);
    addPoly(ctx, 'icosa', 0.036, 'sandstone', -0.014, 0.026, -0.002, 1.35, 0.72, 1.10);
    addPoly(ctx, 'icosa', 0.028, 'travertine', -0.050, 0.020, 0.010, 1.20, 0.66, 1.00);

    // Sculpted giant Andean cardón / saguaro cacti dotting Isla Incahuasi!
    addCactus(ctx, -0.024, 0.042, -0.006, 1.32, 0.3);
    addCactus(ctx, -0.048, 0.030,  0.014, 1.05, 1.2);
    addCactus(ctx,  0.006, 0.028,  0.008, 1.15, 2.1);
    if (hi) {
      addCactus(ctx, -0.036, 0.036, -0.026, 0.96, 0.9);
      addCactus(ctx, -0.004, 0.036, -0.022, 0.90, 2.7);
      // Iconic white conical salt harvest pyramids + tiny reflection glow
      addCone(ctx, 0.015, 0.018, 6, 'saltCrust', 0.064, 0.010, 0.058);
      addCone(ctx, 0.012, 0.014, 6, 'saltCrust', 0.084, 0.010, 0.046);
    }
    addSphere(ctx, 0.006, 6, 4, 'beaconCyan', 0.026, 0.016, 0.068);
  },

  // 17. MORAINE LAKE & VALLEY OF THE TEN PEAKS (CA — replaces dead cn_tower!)
  moraine_lake(ctx) {
    const hi = ctx.hi;
    // Jewel-turquoise glacier-fed Moraine Lake mirror basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.096, 0.100, 0.006, hi ? 16 : 10, 'iceBlue', 0, 0.010, 0.036);

    // Sweeping crescent amphitheater of jagged snow-draped Canadian Rocky Mountain peaks!
    const peaks = [
      [-0.082, -0.028, 0.044, 0.172],
      [-0.046, -0.056, 0.052, 0.236],
      [ 0.000, -0.064, 0.058, 0.272],
      [ 0.048, -0.052, 0.052, 0.224],
      [ 0.084, -0.022, 0.042, 0.164]
    ];
    for (const [px, pz, pr, ph] of peaks) {
      addCone(ctx, pr, ph, 5, 'granite', px, 0.010, pz);
      addCone(ctx, pr * 0.64, ph * 0.64, 5, 'snow', px, 0.010 + ph * 0.37, pz);
    }

    // Lush boreal spruce-pine shoreline & iconic pale-timber canoe dock + red canoe!
    const trees = hi
      ? [[-0.098, 0.042], [-0.076, 0.072], [0.082, 0.066], [0.102, 0.034], [-0.048, 0.092]]
      : [[-0.090, 0.052], [0.086, 0.058]];
    for (const [tx, tz] of trees) {
      addTree(ctx, 'pine', tx, 0.010, tz, 0.96);
    }
    addBox(ctx, 0.022, 0.007, 0.046, 'woodWarm', 0.018, 0.012, 0.092);
    addBox(ctx, 0.009, 0.006, 0.028, 'vermilion', -0.014, 0.013, 0.064, 0, 0.35, 0);
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', 0.018, 0.026, 0.098);
  },

  // 23. STATUE OF LIBERTY (US)
  statue_liberty(ctx) {
    const hi = ctx.hi;
    // Eleven points of Fort Wood, with a stepped granite pedestal.
    addCyl(ctx, 0.140, 0.148, 0.009, hi ? 32 : 16, 'oceanDeep');
    addCyl(ctx, 0.090, 0.096, 0.016, 11, 'olive', 0, 0.009);
    for (let i = 0; i < 11; i++) {
      const a = i * 2 * Math.PI / 11;
      addCyl(ctx, 0.034, 0.038, 0.017, 3, 'granite', 0.084 * Math.sin(a), 0.009, 0.084 * Math.cos(a), 0, a);
    }
    addBox(ctx, 0.106, 0.016, 0.106, 'travertine', 0, 0.025);
    addCyl(ctx, 0.049, 0.068, 0.063, 4, 'limestone', 0, 0.041, 0, 0, Math.PI / 4);
    addBox(ctx, 0.082, 0.015, 0.082, 'ironBronze', 0, 0.104);
    addBox(ctx, 0.094, 0.011, 0.094, 'marbleWarm', 0, 0.119);
    if (hi) for (let i = -2; i <= 2; i++) {
      addBox(ctx, 0.009, 0.012, 0.084, 'windowAmber', i * 0.015, 0.106);
    }
    // Flowing verdigris oxidized copper statue gown + shoulder drape
    addCyl(ctx, 0.022, 0.038, 0.128, hi ? 12 : 8, 'verdigris', 0, 0.130, 0);
    addSphere(ctx, 0.018, hi ? 12 : 8, 8, 'verdigris', 0, 0.272, 0);
    addPoly(ctx, 'icosa', 0.024, 'verdigris', 0, 0.241, 0, 1.45, 0.86, 1);
    addTorus(ctx, 0.020, 0.004, 5, 12, 'verdigris', 0, 0.279, 0, HALF_PI - 0.22);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.47;
      addCone(ctx, 0.0045, 0.024, 4, 'verdigris', Math.sin(a) * 0.017, 0.278 + Math.cos(a) * 0.009, 0, 0, 0, -a);
    }
    // Tablet tucked into her left arm, torch raised in her right.
    addBox(ctx, 0.028, 0.045, 0.012, 'verdigris', 0.029, 0.202, 0.023, -0.14, 0.34, -0.24);
    addStrut(ctx, [0.031, 0.239, 0], [0.042, 0.209, 0.027], 0.018, 0.018, 'verdigris');
    addStrut(ctx, [0.044, 0.209, 0.027], [0.017, 0.217, 0.032], 0.012, 0.013, 'verdigris');
    addCyl(ctx, 0.009, 0.016, 0.087, 7, 'verdigris', -0.023, 0.238, 0, 0, 0, 0.34);
    addCyl(ctx, 0.015, 0.007, 0.027, 8, 'verdigris', -0.052, 0.312);
    addCyl(ctx, 0.017, 0.017, 0.006, 10, 'gold', -0.052, 0.339);
    addPoly(ctx, 'icosa', 0.012, 'torchGold', -0.052, 0.355, 0, 1, 1.3, 1);
    addCone(ctx, 0.010, 0.022, 6, 'torchGold', -0.052, 0.36, 0, 0, 0, -0.35);
    if (hi) for (let i = -2; i <= 2; i++) {
      addStrut(ctx, [i * 0.012, 0.131, 0.036 - i*i*0.002], [0.014 + i * 0.005, 0.23, 0.019], 0.007, 0.008, 'verdigris');
    }
  },

  // 24. GOLDEN GATE BRIDGE (US)
  golden_gate(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 20 : 10, 'oceanDeep', 0, 0, 0);
    for (const tx of [-0.064, 0.064]) {
      addBox(ctx, 0.028, 0.022, 0.054, 'graniteLt', tx, 0.010, 0);
      addBox(ctx, 0.015, 0.236, 0.013, 'vermilion', tx, 0.030, -0.017);
      addBox(ctx, 0.015, 0.236, 0.013, 'vermilion', tx, 0.030,  0.017);
      for (const cy of [0.118, 0.168, 0.214, 0.252]) {
        addBox(ctx, 0.013, 0.011, 0.042, 'vermilion', tx, cy, 0);
      }
      addSphere(ctx, 0.006, 6, 5, 'torchGold', tx, 0.272, 0);
    }
    // Sweeping bridge roadway deck
    addBox(ctx, 0.264, 0.012, 0.032, 'vermilion', 0, 0.074, 0);
    addBox(ctx, 0.258, 0.005, 0.020, 'windowAmber', 0, 0.084, 0);
    // True graceful parabolic catenary suspension cables & vertical suspender cables!
    const steps = hi ? 12 : 6;
    for (const cz of [-0.016, 0.016]) {
      // Main span catenary
      for (let i = 0; i < steps; i++) {
        const u0 = -1 + (2 * i) / steps;
        const u1 = -1 + (2 * (i + 1)) / steps;
        const x0 = u0 * 0.064;
        const x1 = u1 * 0.064;
        const y0 = 0.094 + 0.168 * u0 * u0;
        const y1 = 0.094 + 0.168 * u1 * u1;
        addStrut(ctx, [x0, y0, cz], [x1, y1, cz], 0.0042, 0.0042, 'vermilion');
        if (hi && i > 0) {
          addStrut(ctx, [x0, 0.084, cz], [x0, y0, cz], 0.0020, 0.0020, 'vermilion');
        }
      }
      // Approach span cables
      addStrut(ctx, [-0.130, 0.084, cz], [-0.064, 0.262, cz], 0.0040, 0.0040, 'vermilion');
      addStrut(ctx, [ 0.130, 0.084, cz], [ 0.064, 0.262, cz], 0.0040, 0.0040, 'vermilion');
    }
  },

  // 25. CHRIST THE REDEEMER & CORCOVADO (BR)
  christ_redeemer(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.136, 0.044, 0.152, hi ? 14 : 9, 'emerald', 0, 0, 0);
    addCone(ctx, 0.062, 0.112, 6, 'granite', -0.056, 0, 0.032);
    // Corcovado has a sheer exposed face below the observation platform.
    addPoly(ctx, 'dodeca', 0.052, 'granite', 0.021, 0.072, 0.049, 1.22, 1.54, 0.88, 0.36);
    for (let i = 0; i < (hi ? 24 : 12); i++) {
      const a = i * 2.4;
      const r = 0.104 - (i % 4) * 0.016;
      const y = 0.154 - (r - 0.04) * 1.61;
      addPoly(ctx, 'icosa', 0.032, i % 3 ? 'forestDark' : 'emerald',
        Math.sin(a) * r, y - 0.006, Math.cos(a) * r, 1.26, 0.87, 1.1, a);
    }
    addBox(ctx, 0.060, 0.036, 0.060, 'travertine', 0, 0.146, 0);
    addBox(ctx, 0.052, 0.010, 0.052, 'windowAmber', 0, 0.150, 0);
    addCyl(ctx, 0.021, 0.032, 0.111, 8, 'marble', 0, 0.182).scale.z = 0.78;
    addPoly(ctx, 'icosa', 0.018, 'marbleWarm', 0, 0.308, 0.003, 0.9, 1.26, 1);
    addPoly(ctx, 'icosa', 0.016, 'marble', 0, 0.314, -0.003, 1.13, 1.1, 1);
    for (const side of [-1, 1]) {
      // Broad triangular sleeves narrowing to the wrists.
      addCyl(ctx, 0.009, 0.031, 0.092, 6, 'marble', side * 0.011, 0.269, 0, 0, 0, -side * 1.42).scale.z = 0.75;
      addPoly(ctx, 'icosa', 0.010, 'marbleWarm', side * 0.111, 0.283, 0, 1.45, 0.8, 0.55);
      addStrut(ctx, [side * 0.009, 0.221, 0.013], [side * 0.067, 0.275, 0.009], 0.013, 0.012, 'marble');
      if (hi) for (let i = 1; i <= 3; i++) {
        addStrut(ctx, [side*i*0.008, 0.183, 0.024-i*0.002], [side*i*0.004, 0.269, 0.014], 0.006, 0.007, 'marbleWarm');
      }
    }
  },

  // 31. CHICHÉN ITZÁ — TEMPLE OF KUKULCÁN (MX)
  chichen_itza(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'emerald', 0, 0, 0);
    const steps = hi ? 9 : 7;
    const stepH = 0.186 / steps;
    for (let i = 0; i < steps; i++) {
      const w = 0.194 - i * (0.124 / steps);
      const y = 0.012 + i * stepH;
      addBox(ctx, w, stepH, w, i % 2 === 0 ? 'limestone' : 'travertine', 0, y, 0);
    }
    // Four radial stairways stay proud of each terrace's outer edge.
    const stairs = hi ? 27 : 9;
    for (const side of [-1, 1]) {
      for (let i = 0; i < stairs; i++) {
        const run = side * (0.111 - 0.066 * i / stairs);
        const rise = 0.186 / stairs;
        const y = 0.012 + i * rise;
        addBox(ctx, 0.036, rise, 0.025, 'marbleWarm', 0, y, run);
        addBox(ctx, 0.025, rise, 0.036, 'marbleWarm', run, y, 0);
      }
      for (const edge of [-0.021, 0.021]) {
        addStrut(ctx, [edge, 0.013, side * 0.126], [edge, 0.201, side * 0.059], 0.007, 0.008, 'limestone');
        addStrut(ctx, [side * 0.126, 0.013, edge], [side * 0.059, 0.201, edge], 0.008, 0.007, 'limestone');
      }
    }
    addBox(ctx, 0.056, 0.046, 0.056, 'limestone', 0, 0.198, 0);
    addBox(ctx, 0.062, 0.010, 0.062, 'travertine', 0, 0.242, 0);
    addBox(ctx, 0.023, 0.032, 0.058, 'archShadow', 0, 0.198, 0);
    addBox(ctx, 0.014, 0.024, 0.059, 'lanternWarm', 0, 0.198, 0);
    for (const x of [-0.017, 0.017]) addCyl(ctx, 0.004, 0.005, 0.036, 6, 'travertine', x, 0.198, 0.029);
  },

  // 40. RAPA NUI MOAI STATUES (CL)
  moai_statues(ctx) {
    addCyl(ctx, 0.144, 0.151, 0.014, ctx.hi ? 24 : 14, 'olive');
    shelf(ctx, 'ahu', [[-0.13,-0.038],[-0.11,-0.06],[0.114,-0.06],[0.13,-0.03],
      [0.126,0.036],[0.08,0.048],[-0.116,0.044]], 0.013, 0.023, 'basalt');

    // One continuous carving from shoulders to crown, in thousandths of a unit.
    // Each section sets height, half-width, temple, cheek, nose root, ridge and back.
    const sections = [
      [0, 34, 12, 22, 24, 24, -24],
      [40, 39, 15, 23, 26, 26, -27],
      [54, 34, 14, 21, 23, 23, -25],
      [63, 23, 10, 17, 18, 18, -22],
      [67, 25, 17, 33, 36, 36, -23],
      [79, 28, 19, 35, 38, 38, -26],
      [92, 29, 19, 31, 34, 35, -29],
      [100, 30, 20, 30, 33, 34, -31],
      [105, 31, 20, 30, 39, 52, -32],
      [112, 32, 21, 31, 40, 51, -33],
      [132, 33, 22, 32, 33, 45, -34],
      [143, 33, 21, 23, 29, 42, -35],
      [151, 34, 23, 25, 31, 41, -35],
      [158, 35, 28, 41, 40, 41, -35],
      [166, 35, 27, 38, 38, 38, -34],
      [195, 31, 20, 29, 31, 31, -30],
      [202, 26, 17, 24, 25, 25, -26]
    ];
    for (const [x, scale] of [[-0.082, 0.82], [0, 1.04], [0.082, 0.87]]) {
      const u = scale * 0.001;
      const stone = (key, material, factory) => attachMesh(ctx, 'rapa_' + key, factory,
        material, x, 0.036, -0.008, 0, 0.16, 0, u, u, u);
      stone('figure', 'granite', () => facetedRows(sections.map(([y,w,t,c,n,r,b]) => {
        const bridge = y === 105 || y === 112 ? 11 : 6;
        const arch = y === 158 ? 5 : 0;
        return [[-w,y,t],[-w*0.6,y+arch,c],[-bridge,y,n],[0,y,r],[bridge,y,n],
          [w*0.6,y+arch,c],[w,y,t],[w,y,-10],[w*0.66,y,b],[-w*0.66,y,b],[-w,y,-10]];
      }), true));
      for (const side of [-1, 1]) {
        stone('socket_' + side, 'pitchTar', () => facetedRows([
          [[side*18-9,140,28],[side*18+9,140,28]],
          [[side*18-11,151,32],[side*18+11,151,32]]
        ]));
        const ear = addPoly(ctx, 'icosa', 0.009*scale, 'granite',
          x + side*32*u*Math.cos(0.16), 0.036+119*u, -0.008-side*32*u*Math.sin(0.16),
          0.87, 4.4, 1.22, 0.16);
        ear.rotation.z = -side*0.066;
      }
      stone('lips', 'pitchTar', () => facetedRows([
        [[-16,86,35],[0,89,37],[16,86,35]],
        [[-16,89,35],[0,94,37],[16,89,35]]
      ]));
      if (!x) {
        addCyl(ctx, 0.034, 0.038, 0.03, ctx.hi ? 14 : 9, 'terracotta', 0, 0.245, -0.008);
        if (ctx.hi) addCyl(ctx, 0.018, 0.021, 0.007, 12, 'terracotta', 0, 0.275, -0.008);
      }
    }
  },

  // 45. VICTORIA FALLS (ZM / ZW)
  victoria_iguazu_falls(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.148, 0.153, 0.014, hi ? 32 : 18, 'turquoise');
    const lip = x => -0.026 + 3.6*x*x + 0.006*Math.sin(54*x);
    const count = hi ? 32 : 18;
    const rim = Array.from({ length: count + 1 }, (_, i) => {
      const x = 0.256*i/count - 0.128;
      return [x, lip(x) - 0.007 - 0.006*(i%3)];
    });
    const rear = [[0.14,-0.041],[0.108,-0.098],[0.058,-0.134],[-0.036,-0.142],
      [-0.096,-0.106],[-0.139,-0.046]];
    for (const [y,h,offset,mat] of [[0.012,0.053,0.009,'basalt'],[0.065,0.038,0.003,'volcanicAsh'],
      [0.103,0.055,0,'basalt'],[0.158,0.011,0.002,'forestDark']]) {
      shelf(ctx, 'zambezibank_' + count + '_' + q(y),
        [...rim.map(([x,z]) => [x,z+offset]), ...rear], y, h, mat);
    }

    // Follow the same curved brink from the plunge pool up and over the crest.
    // The outer sheets flare at impact and split into uneven white tips.
    const cascade = (key, mat, left, right, steps, layer) => {
      attachMesh(ctx, 'zambezi_' + count + '_' + key, () => {
        const path = [[0.022,0.036],[0.05,0.021],[0.123,0.012],[0.163,0.009],
          [0.174,0.004],[0.177,-0.008],[0.173,-0.029]];
        if (!layer) path.push([0.172,-0.064]);
        return facetedRows(path.map(([y,d], row) => Array.from({ length: steps+1 }, (_, i) => {
          const t = i/steps;
          const taper = layer === 2 && row < 3 ? [0.18,0.77,0.94][row] : 1;
          const x = left + (right-left)*(0.5+(t-0.5)*taper);
          const wave = Math.sin(260*x);
          const tip = layer && row === 0 ? 0.012*(1+wave) : 0;
          return [x, y+tip+layer*0.001, lip(x)+d+layer*0.004+wave*0.0015];
        })));
      }, mat);
    };
    cascade('river', 'turquoise', -0.105, 0.104, count, 0);
    for (const [i,[a,b]] of [[-0.103,-0.076],[-0.072,-0.014],[-0.009,0.056],[0.064,0.101]].entries()) {
      cascade('sheet'+i, 'iceBlue', a, b, hi ? 10 : 5, 1);
      const streams = hi ? 4 : 2;
      for (let k = 0; k < streams; k++) {
        const x = a+(b-a)*k/streams;
        cascade('foam'+i+'_'+k, 'waterFoam', x, x+(b-a)*(k%2 ? 0.38 : 0.68)/streams, 3, 2);
      }
    }

    for (const x of [-0.075, 0.06]) {
      addPoly(ctx, 'icosa', 0.011, 'basalt', x, 0.175, lip(x)-0.014, 1, 0.86, 1.75);
      foliage(ctx, x, 0.184, lip(x)-0.02, 0.01);
    }
    for (const side of [-1,1]) {
      // Opposite gorge wall, broken by the narrow downstream outlet.
      const bank = [[0.033,0.14],[0.052,0.098],[0.044,0.076],[0.087,0.066],
        [0.115,0.036],[0.14,0.008],[0.137,0.055],[0.104,0.105],[0.072,0.13]];
      const outline = bank.map(([x,z]) => [side*x,z]);
      shelf(ctx, 'gorge'+side, outline, 0.013, 0.04, 'basalt');
      shelf(ctx, 'gorgeMoss'+side, outline, 0.053, 0.006, 'emerald');
      for (const [x,z,r] of [[0.116,0.004,0.021],[0.12,-0.029,0.02],[0.107,-0.063,0.022],
        [0.081,-0.093,0.022],[0.047,-0.111,0.019],[0.014,-0.117,0.018]]) {
        foliage(ctx, side*x, 0.174, z, r);
      }
      for (const [x,z] of [[0.071,0.104],[0.095,0.083],[0.119,0.057]]) {
        foliage(ctx, side*x, 0.061, z, 0.016);
      }
    }
    for (let i = 0; i <= 10; i++) {
      const x = (i-5)*0.019;
      const z = lip(x)+0.035;
      addPoly(ctx, 'icosa', 0.022, 'waterFoam', x, 0.029, z, 1.16, 0.75+0.26*(i%3), 1);
      if (hi || i%2) {
        addPoly(ctx, 'icosa', 0.012, 'waterFoam', x-0.006, 0.048+0.01*(i%3), z-0.004);
        addPoly(ctx, 'icosa', 0.005, 'waterFoam', x+0.008, 0.072+0.008*(i%4), z);
      }
    }
  },

  // 58. GRAND CANYON NATIONAL PARK (US) — Museum-Grade Multi-Strata Layered Gorge, Winding Colorado River, Vishnu Temple Butte & Desert View Watchtower!
  grand_canyon(ctx) {
    const hi = ctx.hi;
    const R = hi ? 0.156 : 0.146;
    const segs = hi ? 28 : 16;

    // 1. Solid Dark Precambrian Bedrock Base (ZERO flat teal pool flooding the plinth!)
    addCyl(ctx, R, R + 0.004, 0.010, segs, 'basalt', 0, 0, 0);

    // S-curved meandering Colorado River centerline cutting boldly from front-left to back-right!
    const riverX = (z) => 0.032 * Math.sin(Math.PI * z / R) - 0.009 * Math.sin(2 * Math.PI * z / R);

    // Organic canyon headlands & side-canyon amphitheater alcoves along the stepped cliff walls
    const cliffWave = (z, side, stratumIdx) => {
      const t = z / R;
      const w1 = 0.0095 * Math.sin(t * 5.2 + side * 1.15 + stratumIdx * 0.24);
      const w2 = 0.0050 * Math.cos(t * 9.6 - side * 0.85 + stratumIdx * 0.36);
      return (w1 + w2) * Math.min(1, 0.16 + stratumIdx * 0.24);
    };

    // 2. Slender Shimmering Turquoise-Emerald Colorado River Ribbon winding deep along the inner gorge floor!
    const nRiver = hi ? 40 : 20;
    const rRiver = R;
    attachMesh(
      ctx,
      `gc_river_${q(R)}_${nRiver}`,
      () => {
        const leftPts = [];
        const rightPts = [];
        for (let i = 0; i <= nRiver; i++) {
          const z = -rRiver + (2 * rRiver * i) / nRiver;
          const xMax = Math.sqrt((R + 0.002) ** 2 - z * z);
          const cx = riverX(z);
          const halfW = 0.015 + 0.0020 * Math.sin(z * 30);
          const xL = Math.max(-xMax, Math.min(xMax - 0.004, cx - halfW));
          const xR = Math.min(xMax, Math.max(xL + 0.004, cx + halfW));
          leftPts.push([xL, -z]);
          rightPts.push([xR, -z]);
        }
        const shape = new THREE.Shape();
        shape.moveTo(leftPts[0][0], leftPts[0][1]);
        for (let i = 1; i < leftPts.length; i++) shape.lineTo(leftPts[i][0], leftPts[i][1]);
        for (let i = rightPts.length - 1; i >= 0; i--) shape.lineTo(rightPts[i][0], rightPts[i][1]);
        shape.closePath();
        const g = new THREE.ExtrudeGeometry(shape, { depth: 0.0055, bevelEnabled: false });
        g.rotateX(-HALF_PI);
        g.computeVertexNormals();
        return g;
      },
      'turquoise',
      0, 0.009, 0
    );

    // Subtle crisp whitewater rapids foam glints along the river meanders
    if (hi) {
      for (const rz of [-0.088, -0.022, 0.044, 0.098]) {
        const rx = riverX(rz);
        const slope = (riverX(rz + 0.006) - riverX(rz - 0.006)) / 0.012;
        addBox(ctx, 0.0042, 0.0018, 0.016, 'waterFoam', rx, 0.0145, rz, 0, Math.atan(slope), 0);
      }
    }

    // 3. Six Authentic Stepped Arizona Geological Strata on BOTH North Rim (-X) and South Rim (+X)!
    //    (From dark Vishnu Schist inner gorge up through Tonto, Redwall, Supai, Coconino & Kaibab Rim!)
    const strata = [
      { yBot: 0.010, h: 0.032, halfW: 0.022, rOut: R,         mat: 'basalt'     }, // Vishnu Schist inner gorge
      { yBot: 0.042, h: 0.026, halfW: 0.034, rOut: R - 0.001, mat: 'adobe'      }, // Tonto Platform & Tapeats
      { yBot: 0.068, h: 0.042, halfW: 0.046, rOut: R - 0.002, mat: 'brick'      }, // Sheer Redwall Limestone cliff
      { yBot: 0.110, h: 0.034, halfW: 0.060, rOut: R - 0.003, mat: 'terracotta' }, // Supai Group crimson benches
      { yBot: 0.144, h: 0.024, halfW: 0.072, rOut: R - 0.004, mat: 'sandLight'  }, // Pale Coconino Sandstone band
      { yBot: 0.168, h: 0.028, halfW: 0.080, rOut: R - 0.005, mat: 'sandstone'  }  // Kaibab Limestone plateau rim
    ];

    const nSamples = hi ? 40 : 20;
    for (let sIdx = 0; sIdx < strata.length; sIdx++) {
      const st = strata[sIdx];
      const rO = st.rOut;
      for (const side of [-1, 1]) {
        const key = `gc_st_${sIdx}_${side > 0 ? 'R' : 'L'}_${q(R)}_${nSamples}`;
        // Extract the longest contiguous valid z-span where the cliff sits strictly inside the outer circle
        let bestRun = [];
        let curRun = [];
        for (let i = 0; i <= nSamples; i++) {
          const z = -(rO - 0.002) + (2 * (rO - 0.002) * i) / nSamples;
          const xCircle = Math.sqrt(Math.max(0, rO * rO - z * z));
          const wave = cliffWave(z, side, sIdx);
          if (side < 0) {
            const xOut = -xCircle;
            const xIn = riverX(z) - st.halfW + wave;
            if (xIn > xOut + 0.0065) {
              curRun.push({ z, xIn, xOut });
            } else {
              if (curRun.length > bestRun.length) bestRun = curRun;
              curRun = [];
            }
          } else {
            const xOut = xCircle;
            const xIn = riverX(z) + st.halfW - wave;
            if (xIn < xOut - 0.0065) {
              curRun.push({ z, xIn, xOut });
            } else {
              if (curRun.length > bestRun.length) bestRun = curRun;
              curRun = [];
            }
          }
        }
        if (curRun.length > bestRun.length) bestRun = curRun;
        if (bestRun.length < 3) continue;

        attachMesh(
          ctx,
          key,
          () => {
            const shape = new THREE.Shape();
            shape.moveTo(bestRun[0].xIn, -bestRun[0].z);
            for (let i = 1; i < bestRun.length; i++) {
              shape.lineTo(bestRun[i].xIn, -bestRun[i].z);
            }
            for (let i = bestRun.length - 1; i >= 0; i--) {
              shape.lineTo(bestRun[i].xOut, -bestRun[i].z);
            }
            shape.closePath();
            const g = new THREE.ExtrudeGeometry(shape, { depth: st.h, bevelEnabled: false });
            g.rotateX(-HALF_PI);
            g.computeVertexNormals();
            return g;
          },
          st.mat,
          0, st.yBot, 0
        );
      }
    }

    // 4. Iconic Multi-Strata Stepped Canyon Temple Butte (Vishnu Temple!) rising heroically on an inner terrace bend
    const bx = 0.046;
    const bz = -0.044;
    const bSegs = hi ? 7 : 6;
    addCyl(ctx, 0.027, 0.033, 0.032, bSegs, 'adobe',      bx, 0.010, bz, 0, 0.25, 0);
    addCyl(ctx, 0.022, 0.026, 0.042, bSegs, 'brick',      bx, 0.042, bz, 0, 0.40, 0);
    addCyl(ctx, 0.017, 0.021, 0.034, bSegs, 'terracotta', bx, 0.084, bz, 0, 0.15, 0);
    addCyl(ctx, 0.013, 0.016, 0.022, bSegs, 'sandLight',  bx, 0.118, bz, 0, 0.55, 0);
    addCyl(ctx, 0.005, 0.012, 0.024, bSegs, 'roseStone',  bx, 0.140, bz, 0, 0.30, 0);

    // Companion stepped canyon spire (Isis Temple spur) on opposite lower terrace bend for dramatic depth
    if (hi) {
      const ix = -0.046;
      const iz =  0.020;
      addCyl(ctx, 0.019, 0.024, 0.032, 6, 'adobe',      ix, 0.010, iz, 0, 0.5, 0);
      addCyl(ctx, 0.015, 0.018, 0.038, 6, 'brick',      ix, 0.042, iz, 0, 0.2, 0);
      addCyl(ctx, 0.011, 0.014, 0.026, 6, 'terracotta', ix, 0.080, iz, 0, 0.8, 0);
      addCyl(ctx, 0.005, 0.010, 0.018, 6, 'sandLight',  ix, 0.106, iz, 0, 0.4, 0);
    }

    // 5. Iconic South Rim Details — Miniature Stone Desert View Watchtower + Windswept Kaibab Pinyon Pines & Sagebrush!
    const wx = 0.104;
    const wz = 0.012;
    const wSegs = hi ? 10 : 6;
    addCyl(ctx, 0.0125, 0.0145, 0.006, wSegs, 'adobe',       wx, 0.195, wz);
    addCyl(ctx, 0.0092, 0.0120, 0.020, wSegs, 'sandstone',   wx, 0.201, wz);
    addCyl(ctx, 0.0096, 0.0096, 0.006, wSegs, 'windowAmber', wx, 0.214, wz);
    addCyl(ctx, 0.0086, 0.0095, 0.011, wSegs, 'travertine',  wx, 0.220, wz);
    addCyl(ctx, 0.0092, 0.0092, 0.003, wSegs, 'woodWarm',    wx, 0.231, wz);
    // Warm rim overlook dusk lantern perched at the South Rim viewpoint
    addSphere(ctx, 0.0046, 6, 4, 'lanternWarm', 0.102, 0.202, 0.028);

    // Windswept Arizona pinyon pines & arid juniper/sage patches along the sun-warmed Kaibab Plateau rims
    addTree(ctx, 'pine',  0.114, 0.195, -0.026, 0.48);
    addTree(ctx, 'pine',  0.108, 0.195,  0.044, 0.44);
    addTree(ctx, 'pine', -0.108, 0.195, -0.018, 0.50);
    addTree(ctx, 'pine', -0.110, 0.195,  0.024, 0.46);
    if (hi) {
      addTree(ctx, 'pine', -0.106, 0.195, -0.052, 0.44);
      addPoly(ctx, 'icosa', 0.0085, 'olive',  0.118, 0.198,  0.004, 1.45, 0.48, 1.30);
      addPoly(ctx, 'icosa', 0.0080, 'olive',  0.096, 0.198, -0.052, 1.35, 0.45, 1.25);
      addPoly(ctx, 'icosa', 0.0090, 'olive', -0.102, 0.198,  0.050, 1.40, 0.46, 1.25);
      addPoly(ctx, 'icosa', 0.0080, 'olive', -0.116, 0.198, -0.002, 1.30, 0.44, 1.20);
    }
  },

  // 60. PITCH LAKE, LA BREA (TT) — Glossy Natural Obsidian-Asphalt Basin & Lush Trinidadian Jungle Rim!
  pitch_lake(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;
    // Lush emerald Trinidadian forest base disc
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'forestDark', 0, 0, 0);
    // Low verdant shoreline berms cradling the sunken natural bitumen basin
    addTorus(ctx, 0.118, 0.014, 6, hi ? 22 : 12, 'emerald', 0, 0.018, 0, HALF_PI, 0, 0);

    // Glossy dark obsidian-tar asphalt lake surface
    addCyl(ctx, 0.104, 0.108, 0.012, segs, 'pitchTar', 0, 0.012, 0);
    // Iconic concentric folded "elephant-skin" bubbling bitumen ripples
    addTorus(ctx, 0.080, 0.0060, 5, hi ? 22 : 12, 'pitchTar',  0.004, 0.024, -0.004, HALF_PI, 0, 0);
    addTorus(ctx, 0.052, 0.0055, 5, hi ? 18 : 10, 'basalt',   -0.006, 0.025,  0.006, HALF_PI, 0, 0);
    addTorus(ctx, 0.026, 0.0050, 5, hi ? 14 : 8,  'pitchTar',  0.006, 0.026, -0.002, HALF_PI, 0, 0);

    // Glistening bubbling asphalt pitch domes & natural mineral-teal rain puddles trapped in folds
    addDome(ctx, 0.020, 0.46, 10, 5, 'pitchTar', -0.032, 0.022, -0.024);
    addDome(ctx, 0.016, 0.44, 10, 5, 'pitchTar',  0.038, 0.022,  0.018);
    addDome(ctx, 0.013, 0.50,  8, 4, 'basalt',   -0.014, 0.023,  0.044);
    addCyl(ctx, 0.026, 0.026, 0.003, 12, 'turquoise',  0.046, 0.023, -0.038);
    addCyl(ctx, 0.020, 0.020, 0.003, 10, 'oceanDeep', -0.054, 0.023,  0.028);
    // Warm natural-gas mineral seep glow bubble
    addSphere(ctx, 0.0075, 6, 4, 'lanternWarm', 0.004, 0.029, -0.002);

    // Wooden visitor observation boardwalk jutting gently onto the solid front tar crust
    addBox(ctx, 0.020, 0.006, 0.056, 'woodWarm', 0.008, 0.024, 0.098, 0, -0.18, 0);

    // Lush Trinidadian tropical jungle & coconut palms ringing the rim!
    addTree(ctx, 'palm',     -0.104, 0.022, -0.046, 1.55);
    addTree(ctx, 'tropical', -0.072, 0.022, -0.092, 1.48);
    addTree(ctx, 'tropical',  0.024, 0.022, -0.110, 1.58);
    addTree(ctx, 'palm',      0.096, 0.022, -0.058, 1.50);
    addTree(ctx, 'tropical',  0.108, 0.020,  0.036, 1.35);
    addTree(ctx, 'tropical', -0.102, 0.020,  0.054, 1.30);
    if (hi) {
      addSphere(ctx, 0.009, 6, 4, 'coralPink', -0.088, 0.034, 0.072);
      addSphere(ctx, 0.008, 6, 4, 'coralPink',  0.086, 0.034, 0.068);
    }
  },

  // 63. MESA VERDE CLIFF PALACE (US) — Overhanging Buff-Sandstone Mesa Alcove, Terraced Flat-Roofed Pueblo Dwellings, Cedar Vigas, Ladders & Sunken Kivas!
  //     ZERO spires, ZERO castle turrets — authentic Ancestral Puebloan architecture!
  mesa_verde(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Sun-baked buff Colorado Plateau canyon base & terraced sandstone ledge
    addCyl(ctx, 0.144, 0.148, 0.014, segs, 'sandstone', 0, 0, 0);
    addBox(ctx, 0.214, 0.014, 0.142, 'travertine', 0, 0.012, 0.008);
    // Low dry canyon talus boulders along front canyon edge
    addPoly(ctx, 'dodeca', 0.018, 'adobe',     -0.098, 0.016, 0.082, 1.35, 0.55, 1.15);
    addPoly(ctx, 'icosa',  0.015, 'sandstone',  0.096, 0.015, 0.086, 1.25, 0.50, 1.10);

    // 2. Dramatic Curved Overhanging Layered Buff-Sandstone Mesa Cliff & Deep Shaded Alcove!
    // Back sheer cliff wall anchoring the deep alcove recess
    addBox(ctx, 0.228, 0.206, 0.044, 'sandstone',   0, 0.014, -0.084);
    addBox(ctx, 0.208, 0.140, 0.010, 'archShadow',  0, 0.024, -0.058); // Deep cool canyon cave shadow!
    // Curving flanking sandstone canyon buttress walls framing the left & right sides of the alcove
    addBox(ctx, 0.046, 0.194, 0.118, 'sandstone',  -0.104, 0.014, -0.024, 0,  0.14, 0);
    addBox(ctx, 0.046, 0.194, 0.118, 'adobe',       0.104, 0.014, -0.024, 0, -0.14, 0);
    addBox(ctx, 0.036, 0.172, 0.056, 'travertine', -0.116, 0.014,  0.024, 0,  0.22, 0);
    addBox(ctx, 0.036, 0.172, 0.056, 'sandstone',   0.116, 0.014,  0.024, 0, -0.22, 0);

    // Iconic horizontal-strata OVERHANGING MESA CLIFF BROW arching forward over the dwellings!
    addBox(ctx, 0.244, 0.024, 0.116, 'adobe',       0, 0.158, -0.046);
    addBox(ctx, 0.254, 0.026, 0.142, 'sandstone',   0, 0.180, -0.032);
    addBox(ctx, 0.258, 0.024, 0.158, 'travertine',  0, 0.204, -0.022);
    // Subtle dark underside ceiling shadow inside the cliff brow
    addBox(ctx, 0.198, 0.008, 0.092, 'archShadow',  0, 0.154, -0.020);
    // Flat tabletop emerald-olive Colorado mesa plateau rim crowning the overhang + pinyon-juniper trees!
    addBox(ctx, 0.248, 0.010, 0.148, 'olive',       0, 0.226, -0.022);
    for (const [px, pz, ps] of [[-0.088, -0.058, 0.72], [-0.028, -0.072, 0.66], [0.042, -0.064, 0.74], [0.092, -0.034, 0.62]]) {
      addCyl(ctx, 0.0028 * ps, 0.0040 * ps, 0.014 * ps, 5, 'woodDark', px, 0.234, pz);
      addPoly(ctx, 'icosa', 0.016 * ps, 'forestDark', px, 0.234 + 0.020 * ps, pz, 1.30, 0.72, 1.25);
    }

    // 3. Authentic Flat-Roofed Terraced Square Ancestral Puebloan Sandstone Cliff Dwellings (ZERO spires!)
    const dwellings = [
      // [x, y, z, w, h, d, mat, hasGlow, vigaCount]
      [-0.064, 0.024, -0.026, 0.046, 0.044, 0.042, 'travertineLt', true,  3],
      [-0.068, 0.068, -0.034, 0.038, 0.038, 0.032, 'sandstone',    true,  3],
      [-0.016, 0.024, -0.032, 0.052, 0.048, 0.044, 'travertine',   true,  4],
      [-0.018, 0.072, -0.038, 0.044, 0.044, 0.034, 'marbleWarm',   true,  3],
      [-0.018, 0.116, -0.042, 0.032, 0.028, 0.028, 'travertineLt', false, 2],
      [ 0.040, 0.024, -0.028, 0.050, 0.046, 0.042, 'sandstone',    true,  3],
      [ 0.044, 0.070, -0.036, 0.038, 0.044, 0.034, 'travertineLt', true,  3],
      [ 0.074, 0.024, -0.010, 0.028, 0.038, 0.032, 'adobe',        false, 2]
    ];
    for (const [dx, dy, dz, dw, dh, dd, mat, hasGlow, vigas] of dwellings) {
      // Strictly flat-roofed stacked sandstone masonry block
      addBox(ctx, dw, dh, dd, mat, dx, dy, dz);
      // Recessed flat earthen plaster roof parapet lip
      addBox(ctx, dw + 0.002, 0.0032, dd + 0.002, 'travertine', dx, dy + dh - 0.001, dz);
      // Recessed T-shaped Ancestral Puebloan doorway / window opening
      addBox(ctx, Math.min(0.010, dw * 0.24), Math.min(0.018, dh * 0.44), 0.005, 'archShadow', dx, dy + dh * 0.22, dz + dd * 0.5 + 0.001);
      if (hasGlow) {
        addBox(ctx, Math.min(0.0065, dw * 0.16), Math.min(0.013, dh * 0.32), 0.006, 'windowAmber', dx, dy + dh * 0.26, dz + dd * 0.5 + 0.0015);
      }
      // Tiny projecting cedar roof vigas poking cleanly out of the upper sandstone facade!
      if (hi) {
        for (let v = 0; v < vigas; v++) {
          const vx = dx - dw * 0.34 + (vigas > 1 ? (v / (vigas - 1)) * dw * 0.68 : 0);
          addCyl(ctx, 0.0014, 0.0015, 0.0085, 4, 'woodDark', vx, dy + dh - 0.005, dz + dd * 0.5 + 0.003, HALF_PI, 0, 0);
        }
      }
    }

    // Cliff Palace's famous flat-topped Round Sandstone Tower nestled cleanly under the alcove brow!
    addCyl(ctx, 0.014, 0.016, 0.098, hi ? 12 : 8, 'travertineLt', 0.016, 0.024, -0.018);
    addCyl(ctx, 0.0148, 0.0148, 0.003, hi ? 12 : 8, 'sandstone',  0.016, 0.121, -0.018);
    addBox(ctx, 0.0065, 0.014, 0.005, 'archShadow',  0.016, 0.072, -0.003);
    addBox(ctx, 0.0042, 0.010, 0.006, 'windowAmber', 0.016, 0.074, -0.002);

    // 4. Handcrafted Wooden Puebloan Cliff Ladders leaning between terraced flat rooftops!
    const addLadder = (xBot, yBot, zBot, xTop, yTop, zTop, w = 0.010) => {
      addStrut(ctx, [xBot - w * 0.5, yBot, zBot], [xTop - w * 0.5, yTop, zTop], 0.0020, 0.0020, 'woodWarm');
      addStrut(ctx, [xBot + w * 0.5, yBot, zBot], [xTop + w * 0.5, yTop, zTop], 0.0020, 0.0020, 'woodWarm');
      if (hi) {
        for (let r = 1; r <= 4; r++) {
          const f = r / 5;
          const rx = xBot + (xTop - xBot) * f;
          const ry = yBot + (yTop - yBot) * f;
          const rz = zBot + (zTop - zBot) * f;
          addStrut(ctx, [rx - w * 0.5, ry, rz], [rx + w * 0.5, ry, rz], 0.0014, 0.0014, 'woodDark');
        }
      }
    };
    addLadder(-0.044, 0.024, 0.010, -0.044, 0.074, -0.006, 0.009);
    addLadder( 0.036, 0.024, 0.010,  0.036, 0.076, -0.006, 0.009);

    // 5. Two Authentic Circular Sunken Stone Kivas in the Sunlit Foreground Terrace!
    const kivas = [
      { x: -0.036, z: 0.048, r: 0.028 },
      { x:  0.038, z: 0.052, r: 0.025 }
    ];
    for (const kv of kivas) {
      // Circular dry-stone kiva masonry rim wall
      addTorus(ctx, kv.r, 0.0065, 6, hi ? 18 : 10, 'travertine', kv.x, 0.029, kv.z, HALF_PI, 0, 0);
      addCyl(ctx, kv.r + 0.004, kv.r + 0.006, 0.010, hi ? 16 : 10, 'sandstone', kv.x, 0.020, kv.z);
      // Deep circular sunken kiva pit floor
      addCyl(ctx, kv.r - 0.005, kv.r - 0.005, 0.004, hi ? 14 : 8, 'archShadow', kv.x, 0.027, kv.z);
      // Warm ancestral ceremonial firepit ember + projecting kiva entry ladder poles!
      addSphere(ctx, 0.0048, 6, 4, 'lanternWarm', kv.x, 0.031, kv.z);
      addStrut(ctx, [kv.x - 0.004, 0.028, kv.z + 0.004], [kv.x - 0.004, 0.054, kv.z - 0.008], 0.0018, 0.0018, 'woodWarm');
      addStrut(ctx, [kv.x + 0.004, 0.028, kv.z + 0.004], [kv.x + 0.004, 0.054, kv.z - 0.008], 0.0018, 0.0018, 'woodWarm');
    }

    // Low desert sagebrush tufts near the canyon overlook edge
    addPoly(ctx, 'icosa', 0.009, 'olive', -0.072, 0.024, 0.090, 1.3, 0.65, 1.2);
    addPoly(ctx, 'icosa', 0.008, 'olive',  0.074, 0.024, 0.088, 1.2, 0.60, 1.1);
  },

  // 64. NAZCA DESERT GEOGLYPHS (PE) — Sun-Baked Rust-Ochre Peruvian Desert Pampa, Low Arid Andean Foothills & Crisp Etched Hummingbird Geoglyph!
  //     ZERO sandstone arch, ZERO conifers/pines, ZERO snow!
  nazca_lines(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 28 : 16;

    // 1. Expansive Sun-Baked Flat Rust-Ochre / Terracotta Peruvian Desert Plateau (Pampa de Jumana!)
    //    In diorama mode, extend a low sun-baked sand apron to r=0.184 (inside the r=0.194 brass bezel)
    //    so Peru's country-level alpine plinth inlay never bleeds green grass around the desert pampa!
    if (hi) {
      addCyl(ctx, 0.182, 0.185, 0.0095, segs, 'sandLight', 0, 0, 0);
      addPoly(ctx, 'icosa', 0.012, 'sandstone', -0.160, 0.009,  0.056, 1.30, 0.42, 1.15);
      addPoly(ctx, 'icosa', 0.011, 'adobe',      0.158, 0.009, -0.052, 1.25, 0.40, 1.10);
      addPoly(ctx, 'icosa', 0.010, 'roseStone',  0.148, 0.009,  0.072, 1.20, 0.38, 1.05);
    }
    addCyl(ctx, 0.146, 0.150, 0.012, segs, 'adobe', 0, 0, 0);
    addCyl(ctx, 0.142, 0.146, 0.010, segs, 'terracottaDk', 0, 0.012, 0);
    // Warm sunlit flat iron-oxide pampa floor (y = 0.022) where pale etched geoglyphs pop with razor clarity!
    addCyl(ctx, 0.138, 0.140, 0.003, segs, 'terracotta', 0, 0.020, 0);

    // 2. Low Arid Sun-Baked Andean Foothills Bordering ONLY the Far Back Rim (z = -0.085 .. -0.118)
    //    (Gives authentic Peruvian desert horizon silhouette while keeping the whole foreground pampa wide open!)
    const foothills = [
      [-0.088, -0.084, 0.044, 0.082, 5, 'roseStone',    0.30],
      [-0.042, -0.100, 0.054, 0.118, 5, 'terracotta',   0.75],
      [ 0.014, -0.104, 0.058, 0.128, 5, 'adobe',        0.20],
      [ 0.068, -0.092, 0.050, 0.102, 5, 'sandstone',    1.10],
      [ 0.104, -0.068, 0.038, 0.068, 5, 'roseStone',    0.60],
      [-0.114, -0.058, 0.034, 0.056, 5, 'sandstone',    0.90]
    ];
    for (const [fx, fz, fr, fh, fs, fmat, fry] of foothills) {
      addCone(ctx, fr, fh, fs, fmat, fx, 0.016, fz, 0, fry, 0);
    }
    // Subtle sun-baked foothill alluvial aprons blending into the flat pampa
    addDome(ctx, 0.048, 0.34, 10, 4, 'adobe',     -0.064, 0.018, -0.080);
    addDome(ctx, 0.052, 0.36, 10, 4, 'sandstone',  0.044, 0.018, -0.082);

    // 3. Helper: Crisp Raised/Etched Pale-Cream Geoglyph Line Strokes Carved Cleanly Across the Desert Floor!
    const yFloor = 0.0238;
    const addGeoLine = (x0, z0, x1, z1, width = 0.0044, matKey = 'marble') => {
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      if (len < 1e-4) return;
      const yaw = Math.atan2(-dz, dx);
      addBox(ctx, len + width * 0.35, 0.0028, width, matKey, (x0 + x1) * 0.5, yFloor, (z0 + z1) * 0.5, 0, yaw, 0);
    };

    // 4. Sweeping Geometric Nazca Trapezoid Runway & Intersecting Sight-Lines on the Pampa Floor!
    // Left-flank dramatic pale scraped trapezoid runway receding toward the Andean foothills
    addBox(ctx, 0.026, 0.0018, 0.098, 'sandLight', -0.082, yFloor - 0.0005, 0.014, 0, 0.34, 0);
    addGeoLine(-0.106,  0.052, -0.064, -0.036, 0.0036, 'marbleWarm');
    addGeoLine(-0.082,  0.062, -0.048, -0.030, 0.0036, 'marbleWarm');
    addGeoLine(-0.106,  0.052, -0.082,  0.062, 0.0034, 'marbleWarm');
    // Long laser-straight intersecting Nazca astronomical sight-lines crossing the pampa
    addGeoLine(-0.118,  0.004,  0.114, -0.032, 0.0028, 'travertineLt');
    addGeoLine(-0.064,  0.096,  0.116,  0.018, 0.0026, 'travertineLt');
    if (hi) {
      // Classic Nazca desert spiral geoglyph etched in front-right pampa
      addTorus(ctx, 0.016, 0.0018, 4, 14, 'sandLight', 0.086, yFloor + 0.001, 0.064, HALF_PI, 0, 0, Math.PI * 1.65);
      addTorus(ctx, 0.009, 0.0016, 4, 10, 'marble',    0.086, yFloor + 0.001, 0.064, HALF_PI, 0, 0.8, Math.PI * 1.55);
    }

    // 5. HERO ETCHED NAZCA HUMMINGBIRD GEOGLYPH (Center-Foreground Pampa, Bold & Unmistakable!)
    //    Centered around (0.008, 0.032), facing front-right with iconic long needle beak,
    //    twin outstretched geometric feathered wings & forked tail!
    const hx = 0.006;
    const hz = 0.032;
    const rot = -0.22; // Slight sculptural diagonal facing the default 3/4 gallery angle!
    const ch = Math.cos(rot);
    const sh = Math.sin(rot);
    const hb = (lx, lz) => [hx + lx * ch - lz * sh, hz + lx * sh + lz * ch];
    const hbLine = (x0, z0, x1, z1, w = 0.0046) => {
      const p0 = hb(x0, z0);
      const p1 = hb(x1, z1);
      addGeoLine(p0[0], p0[1], p1[0], p1[1], w, 'marble');
    };

    // Long slender iconic Nazca Hummingbird needle beak pointing right (+X)
    hbLine( 0.036,  0.000,  0.096,  0.000, 0.0038);
    // Oval etched head & slender neck leading into body
    const [headX, headZ] = hb(0.026, 0.000);
    addTorus(ctx, 0.0105, 0.0024, 4, 12, 'marble', headX, yFloor + 0.0012, headZ, HALF_PI, 0, 0);
    hbLine( 0.016, -0.004, -0.016, -0.006, 0.0044);
    hbLine( 0.016,  0.004, -0.016,  0.006, 0.0044);

    // UPPER OUTSTRETCHED GEOMETRIC WING (-Z side) with 4 iconic parallel Nazca wing-feather bars!
    hbLine( 0.008, -0.006,  0.018, -0.068, 0.0046); // Leading wing edge
    hbLine(-0.016, -0.006, -0.028, -0.062, 0.0044); // Trailing wing edge
    hbLine( 0.018, -0.068, -0.028, -0.062, 0.0042); // Wingtip bar
    hbLine( 0.004, -0.012,  0.006, -0.066, 0.0038); // Feather bar 1
    hbLine(-0.004, -0.012, -0.006, -0.065, 0.0038); // Feather bar 2
    hbLine(-0.012, -0.012, -0.017, -0.063, 0.0038); // Feather bar 3

    // LOWER OUTSTRETCHED GEOMETRIC WING (+Z side) with 4 iconic parallel Nazca wing-feather bars!
    hbLine( 0.008,  0.006,  0.018,  0.066, 0.0046); // Leading wing edge
    hbLine(-0.016,  0.006, -0.028,  0.060, 0.0044); // Trailing wing edge
    hbLine( 0.018,  0.066, -0.028,  0.060, 0.0042); // Wingtip bar
    hbLine( 0.004,  0.012,  0.006,  0.064, 0.0038); // Feather bar 1
    hbLine(-0.004,  0.012, -0.006,  0.063, 0.0038); // Feather bar 2
    hbLine(-0.012,  0.012, -0.017,  0.061, 0.0038); // Feather bar 3

    // Iconic elongated forked Nazca Hummingbird tail feathers trailing left (-X)!
    hbLine(-0.016, -0.005, -0.072, -0.022, 0.0046);
    hbLine(-0.016,  0.005, -0.072,  0.022, 0.0046);
    hbLine(-0.072, -0.022, -0.056,  0.000, 0.0040);
    hbLine(-0.072,  0.022, -0.056,  0.000, 0.0040);
    hbLine(-0.018,  0.000, -0.058,  0.000, 0.0038);

    // 6. Tiny Pan-American Mirador wooden desert observation platform & dusk beacon at far edge for scale!
    addCyl(ctx, 0.0022, 0.0026, 0.026, 5, 'woodDark', 0.112, 0.020, 0.044);
    addBox(ctx, 0.014, 0.004, 0.014, 'woodWarm', 0.112, 0.046, 0.044);
    addSphere(ctx, 0.0055, 6, 4, 'lanternWarm', 0.112, 0.054, 0.044);
  },

  tikal(ctx) {
    terrain(ctx, 'emerald');
    // Temple I, nine narrow terraces and a tall perforated roof comb.
    for (let i = 0; i < 9; i++) {
      const w = 0.144 - i * 0.011;
      addBox(ctx, w, 0.017, w * 0.86, i % 2 ? 'travertine' : 'limestone', 0, 0.012+i*0.017, -0.024);
    }
    addBox(ctx, 0.055, 0.043, 0.046, 'limestone', 0, 0.165, -0.024);
    addBox(ctx, 0.021, 0.033, 0.008, 'archShadow', 0, 0.165, 0);
    addBox(ctx, 0.067, 0.009, 0.054, 'travertine', 0, 0.204, -0.024);
    addCyl(ctx, 0.025, 0.040, 0.055, 4, 'limestone', 0, 0.213, -0.031, 0, Math.PI/4).scale.z = 0.52;
    if (ctx.hi) for (const x of [-0.012, 0, 0.012]) addBox(ctx, 0.006, 0.024, 0.028, 'volcanicAsh', x, 0.221, -0.031);
    addStrut(ctx, [0, 0.012, 0.102], [0, 0.165, 0.001], 0.038, 0.016, 'travertine');
    for (const side of [-1, 1]) {
      addStrut(ctx, [side*0.021, 0.012, 0.108], [side*0.021, 0.17, 0.003], 0.007, 0.019, 'marbleWarm');
      for (let i = 0; i < 4; i++) foliage(ctx, side*(0.082+i%2*0.013), 0.03, i*0.048-0.072, 0.035);
    }
  },

  teotihuacan(ctx) {
    terrain(ctx, 'steppeGrass');
    addBox(ctx, 0.043, 0.004, 0.25, 'sandLight', -0.044, 0.012, 0.006);
    // Sun and Moon pyramids on different axes of the Avenue of the Dead.
    for (const [x, z, size, h, angle] of [[0.052, 0, 0.146, 0.113, -HALF_PI], [-0.044, -0.09, 0.076, 0.058, 0]]) {
      for (let i = 0; i < 5; i++) {
        const r = size * (1 - i * 0.16) / Math.SQRT2;
        addCyl(ctx, r-size*0.084, r, h/5, 4, i%2 ? 'adobe' : 'travertine', x, 0.014+i*h/5, z, 0, Math.PI/4);
      }
      addStrut(ctx, [x+Math.sin(angle)*size*0.59, 0.016, z+Math.cos(angle)*size*0.59],
        [x+Math.sin(angle)*size*0.11, 0.014+h, z+Math.cos(angle)*size*0.11], size*0.18, 0.012, 'limestone');
    }
    for (let i = 0; i < (ctx.hi ? 6 : 4); i++) {
      addBox(ctx, 0.034, 0.018, 0.019, 'roseStone', -0.092, 0.012, i*0.024-0.035);
      addBox(ctx, 0.023, 0.009, 0.014, 'travertine', -0.092, 0.030, i*0.024-0.035);
    }
  },

  panama_canal(ctx) {
    terrain(ctx, 'emerald');
    for (const x of [-0.072, 0, 0.072]) {
      addBox(ctx, 0.014, 0.051, 0.246, 'limestone', x, 0.01);
      if (ctx.hi) addBox(ctx, 0.004, 0.003, 0.246, 'ironDark', x, 0.061);
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const z = 0.082*(i-1);
        addBox(ctx, 0.058, 0.045-i*0.015, 0.082, 'turquoise', side*0.036, 0.012, z);
        for (const offset of [-1, 1]) addBox(ctx, 0.034, 0.054-i*0.013, 0.007, 'ironDark', side*0.036+offset*0.014, 0.012, z+0.032, 0, -offset*0.46);
      }
      foliage(ctx, side*0.108, 0.025, -0.038, 0.03);
      addBox(ctx, 0.036, 0.042, 0.038, 'whitewash', side*0.102, 0.012, 0.03);
      addGableRoof(ctx, 0.042, 0.044, 0.016, 'brick', side*0.102, 0.054, 0.03);
    }
    addBox(ctx, 0.042, 0.021, 0.083, 'crimson', -0.036, 0.036, -0.009);
    addBox(ctx, 0.035, 0.027, 0.022, 'whitewash', -0.036, 0.057, -0.036);
    for (let i = 0; i < 3; i++) addBox(ctx, 0.034, 0.014, 0.015, ['gold','cobalt','terracotta'][i], -0.036, 0.057, -0.015+i*0.017);
  },

  yellowstone(ctx) {
    terrain(ctx, 'travertine');
    // Grand Prismatic's thermal bands in front of Old Faithful.
    for (const [i, mat] of ['terracotta','ochrePlaza','gold','turquoise','oceanDeep'].entries()) {
      addCyl(ctx, 0.101-i*0.014, 0.102-i*0.014, 0.003, ctx.hi ? 24 : 12, mat, 0.014, 0.012+i*0.003, 0.059).scale.z = 0.65;
    }
    addCyl(ctx, 0.018, 0.062, 0.042, 9, 'marbleWarm', -0.023, 0.012, -0.046);
    addCyl(ctx, 0.023, 0.012, 0.136, 7, 'saltMirror', -0.023, 0.054, -0.046);
    for (let i = 0; i < (ctx.hi ? 13 : 7); i++) {
      const x = Math.sin(i*2.4), z = Math.cos(i*2.4);
      const y = 0.228 - i%4*0.022;
      addStrut(ctx, [-0.023, 0.052, -0.046], [-0.023+x*0.031, y, -0.046+z*0.024], 0.009, 0.01, 'waterFoam');
      addPoly(ctx, 'icosa', 0.019, 'waterFoam', -0.023+x*0.031, y, -0.046+z*0.024, 1, 1.55, 1);
    }
    for (const x of [-0.095, 0.05, 0.077, 0.103]) addTree(ctx, 'pine', x, 0.012, -0.067, 0.86);
  },

  great_blue_hole(ctx) {
    terrain(ctx, 'turquoise');
    for (const [i, mat] of ['saltMirror','oceanDeep','slateRoof','pitchTar'].entries()) {
      addCyl(ctx, 0.107-0.013*i, 0.11-0.013*i, 0.002, ctx.hi ? 36 : 18, mat, 0, 0.012+i*0.002);
    }
    const n = ctx.hi ? 38 : 22;
    for (let i = 0; i < n; i++) {
      if (i === 2 || i === Math.floor(n*0.63)) continue;
      const a = i*2*Math.PI/n, r = 0.116+0.008*Math.sin(7*a);
      addPoly(ctx, 'icosa', 0.019, ['sandLight','waterFoam','marbleWarm'][i%3], r*Math.sin(a), 0.014, r*Math.cos(a), 1.2, 0.35+i%4*0.11, 1);
    }
    // A dive boat and wake give the sinkhole scale.
    addBox(ctx, 0.017, 0.009, 0.038, 'whitewash', 0.055, 0.019, 0.038, 0, -0.52);
    addBox(ctx, 0.013, 0.008, 0.018, 'vermilion', 0.055, 0.028, 0.038, 0, -0.52);
    for (const x of [0.062, 0.076]) addStrut(ctx, [0.06, 0.021, 0.024], [x, 0.021, 0.003], 0.003, 0.003, 'waterFoam');
  },

  torres_del_paine(ctx) {
    terrain(ctx, 'turquoise');
    addCyl(ctx, 0.077, 0.103, 0.065, 8, 'basalt', 0, 0.012, -0.035).scale.x = 1.24;
    for (const [x, h, lean] of [[-0.063, 0.171, 0.08], [0, 0.221, -0.035], [0.065, 0.19, -0.07]]) {
      addCyl(ctx, 0.018, 0.039, h, 5, 'dolomitePink', x, 0.055, -0.033, 0, 0.3, lean);
      addCone(ctx, 0.019, 0.031, 5, 'granite', x-h*lean, 0.054+h, -0.033, 0, 0.3, -0.24);
      addCone(ctx, 0.036, h*0.86, 5, 'graniteLt', x+0.014, 0.033, -0.004, 0, 0.8, 0.09);
      if (ctx.hi) addCone(ctx, 0.026, h*0.56, 4, 'snow', x-0.016, 0.047, 0.018, -0.16);
    }
    for (let i = -3; i <= 3; i++) addPoly(ctx, 'icosa', 0.032, i%2 ? 'snow' : 'iceBlue', i*0.034, 0.025, 0.039-i*i*0.004, 1.2, 0.9, 1);
  },

  galapagos(ctx) {
    terrain(ctx, 'turquoise');
    // Bartolomé's Pinnacle Rock and crescent beach.
    addDome(ctx, 0.102, 0.33, 12, 5, 'sandLight', -0.031, 0.011, -0.014);
    addDome(ctx, 0.086, 0.56, 10, 4, 'volcanicAsh', -0.036, 0.012, -0.04);
    addCone(ctx, 0.047, 0.194, 5, 'cocoaHillLt', 0.078, 0.011, -0.05, 0, 0.4, 0.13);
    addCone(ctx, 0.039, 0.119, 5, 'basalt', 0.088, 0.011, -0.025);
    // Giant tortoise with a high domed, plated carapace.
    addDome(ctx, 0.058, 0.98, 9, 5, 'woodDark', -0.035, 0.059, 0.025).scale.x = 1.17;
    for (const x of [-0.072, 0.003]) for (const z of [-0.001, 0.057]) {
      addCyl(ctx, 0.011, 0.014, 0.033, 6, 'olive', x, 0.032, z);
      if (ctx.hi) addPoly(ctx, 'icosa', 0.022, 'cocoaHill', x, 0.092, z, 1.1, 0.54, 1);
    }
    addStrut(ctx, [0.018, 0.061, 0.032], [0.052, 0.091, 0.05], 0.02, 0.022, 'olive');
    addPoly(ctx, 'icosa', 0.018, 'olive', 0.056, 0.092, 0.05, 1.23, 0.9, 1);
    addSphere(ctx, 0.004, 6, 4, 'pitchTar', 0.063, 0.098, 0.064);
  },

  niagara_falls(ctx) {
    terrain(ctx, 'oceanDeep');
    // Concave Horseshoe Falls, with continuous water from the lip to the basin.
    const n = ctx.hi ? 22 : 12;
    const rim = Array.from({ length: n+1 }, (_, i) => {
      const a = i*Math.PI/n;
      return [0.091*Math.cos(a), 0.057-0.103*Math.sin(a)];
    });
    const bank = [...rim, [-0.128,0.058], [-0.132,-0.047], [-0.085,-0.112], [0,-0.142], [0.085,-0.112], [0.132,-0.047], [0.128,0.058]];
    shelf(ctx, 'horseshoe_'+n, bank, 0.012, 0.113, 'basalt');
    shelf(ctx, 'horseshoe_water_'+n, bank, 0.125, 0.009, 'turquoise');
    for (let i = 0; i < n; i++) {
      const [x,z] = rim[i], [u,v] = rim[i+1];
      const yaw = Math.atan2(z-v, u-x);
      addBox(ctx, Math.hypot(u-x,v-z)+0.004, 0.122, 0.014, i%3 ? 'saltMirror' : 'waterFoam', (x+u)/2, 0.013, (z+v)/2, 0, yaw);
      addPoly(ctx, 'icosa', 0.019, 'waterFoam', x, 0.021, z, 1.17, 0.66+i%3*0.25, 1.18);
    }
    for (const x of [-0.112,0.112]) addTree(ctx, 'pine', x, 0.134, 0.026, 0.68);
    addBox(ctx, 0.034, 0.012, 0.056, 'whitewash', 0, 0.012, 0.082);
    addBox(ctx, 0.027, 0.012, 0.032, 'cobalt', 0, 0.024, 0.086);
  },

  iguazu_falls(ctx) {
    terrain(ctx, 'turquoise');
    // Broken jungle rim, with cascades splitting around the lower rock shelves.
    for (const [x,z,r,h] of [[-0.079,-0.041,0.056,0.123],[0,-0.064,0.071,0.154],[0.081,-0.032,0.057,0.112],[-0.086,0.033,0.047,0.061],[0.069,0.048,0.052,0.048]]) {
      addCyl(ctx, r, r*1.09, h, 8, 'cocoaHill', x, 0.012, z);
      addCyl(ctx, r, r, 0.006, 8, 'emerald', x, h+0.012, z);
      foliage(ctx, x-r*0.44, h+0.026, z, r*0.47);
      foliage(ctx, x+r*0.36, h+0.021, z-r*0.3, r*0.46);
      for (const dir of [-1,1]) {
        const xx = x+dir*r*0.22, zz = z+r*0.93;
        addBox(ctx, r*0.37, 0.006, r*0.83, 'turquoise', xx, h+0.018, zz-r*0.36);
        addBox(ctx, r*0.37, h+0.012, 0.013, dir<0 ? 'waterFoam' : 'saltMirror', xx, 0.012, zz);
        addPoly(ctx, 'icosa', 0.021, 'waterFoam', xx, 0.019, zz+0.006, 1.3, 0.77, 1);
        if (ctx.hi) addBox(ctx, 0.005, h, 0.005, 'waterFoam', xx+0.005, 0.021, zz+0.007);
      }
    }
  },

  angel_falls(ctx) {
    terrain(ctx, 'forestDark');
    const tepui = [[-0.115,0.013],[-0.112,-0.071],[-0.043,-0.122],[0.064,-0.11],[0.112,-0.046],[0.097,0.024],[0.041,0.048],[-0.049,0.039]];
    shelf(ctx, 'tepui', tepui, 0.012, 0.235, 'cocoaHill');
    shelf(ctx, 'tepui_cap', tepui, 0.247, 0.015, 'emerald');
    for (const x of [-0.087,-0.055,0.057,0.084]) {
      addCyl(ctx, 0.021, 0.039, 0.235-Math.abs(x)*0.6, 5, 'cocoaHillLt', x, 0.012, 0.042);
      foliage(ctx, x, 0.039, 0.063, 0.04);
    }
    addBox(ctx, 0.018, 0.004, 0.122, 'turquoise', 0, 0.262, -0.01);
    addStrut(ctx, [0,0.265,0.046], [0.004,0.041,0.068], 0.014, 0.009, 'waterFoam');
    addStrut(ctx, [-0.004,0.152,0.058], [-0.013,0.042,0.069], 0.008, 0.006, 'saltMirror');
    addDome(ctx, 0.052, 0.42, 10, 4, 'turquoise', 0, 0.012, 0.091);
    for (let i = -2; i <= 2; i++) addPoly(ctx, 'icosa', 0.016, 'waterFoam', i*0.013, 0.037, 0.072, 1, 2.4-Math.abs(i)*0.7, 1);
    if (ctx.hi) for (const x of [-0.08,-0.044,0.034,0.072]) foliage(ctx, x, 0.262, -0.046, 0.019);
  },

  perito_moreno(ctx) {
    terrain(ctx, 'oceanDeep');
    addCone(ctx, 0.053, 0.153, 6, 'granite', -0.055, 0.012, -0.076);
    addCone(ctx, 0.028, 0.078, 6, 'snow', -0.055, 0.087, -0.076);
    addCone(ctx, 0.061, 0.121, 5, 'basalt', 0.046, 0.012, -0.074);
    // Uneven calving front with deep blue crevasses and floating ice.
    const n = ctx.hi ? 15 : 9;
    for (let i = 0; i < n; i++) {
      const x = 0.226*(i/(n-1)-0.5), h = 0.083+0.018*Math.sin(i*4);
      const z = 0.012+0.017*Math.cos(i*2);
      addBox(ctx, 0.24/n, h, 0.104, i%3 ? 'iceBlue' : 'glacierDeep', x, 0.012, z);
      addBox(ctx, 0.233/n, 0.013, 0.103, 'snow', x, h+0.011, z, -0.06);
    }
    for (let i = -2; i <= 2; i++) addPoly(ctx, 'icosa', 0.014, 'iceBlue', i*0.037, 0.019, 0.101+i%2*0.01, 1.3, 1+i*0.25, 1);
  },

  hopewell_rocks(ctx) {
    terrain(ctx, 'oceanDeep');
    for (const [x,z,r,h] of [[-0.062,-0.015,0.057,0.151],[0.048,-0.043,0.054,0.127],[0.067,0.058,0.036,0.081]]) {
      // Tidal erosion leaves a narrow neck below each wooded flowerpot.
      addCyl(ctx, r*0.41, r, h*0.29, 7, 'cocoaHill', x, 0.012, z);
      addCyl(ctx, r, r*0.41, h*0.49, 7, 'brick', x, 0.012+h*0.29, z);
      addCyl(ctx, r*0.85, r, h*0.22, 7, 'roseStone', x, 0.012+h*0.78, z);
      addCyl(ctx, r*0.92, r*0.85, 0.009, 7, 'olive', x, 0.012+h, z);
      addTree(ctx, 'pine', x, h+0.02, z, r*16);
      if (ctx.hi) for (const side of [-1,1]) addTree(ctx, 'pine', x+side*r*0.48, h+0.02, z+0.008, r*10);
      addTorus(ctx, r*0.96, 0.003, 4, 12, 'waterFoam', x, 0.015, z, HALF_PI);
    }
  },

  mitad_del_mundo(ctx) {
    terrain(ctx, 'ochrePlaza');
    addBox(ctx, 0.012, 0.005, 0.289, 'gold', 0, 0.012);
    for (let i = 0; i < 3; i++) addBox(ctx, 0.149-i*0.024, 0.014, 0.149-i*0.024, 'travertine', 0, 0.014+i*0.014);
    addCyl(ctx, 0.046, 0.065, 0.121, 4, 'adobe', 0, 0.056, 0, 0, Math.PI/4);
    addBox(ctx, 0.084, 0.016, 0.084, 'limestone', 0, 0.177);
    addCyl(ctx, 0.022, 0.03, 0.016, 8, 'ironBronze', 0, 0.193);
    addSphere(ctx, 0.048, ctx.hi ? 18 : 10, 10, 'ironBronze', 0, 0.251, 0);
    addTorus(ctx, 0.048, 0.003, 4, 18, 'gold', 0, 0.251, 0, HALF_PI, 0.4);
    for (const side of [-1,1]) {
      addBox(ctx, 0.021, 0.038, 0.009, 'archShadow', 0, 0.056, side*0.043);
      if (ctx.hi) for (let i = -2; i <= 2; i++) addBox(ctx, 0.012, 0.021, 0.012, 'travertine', side*0.103, 0.012, i*0.039);
    }
  }
};

function site(modelId, archetype, label, countries, pattern) {
  return { modelId, archetype, label, match: (name, iso) => (!iso || countries.includes(iso)) && pattern.test(name) };
}

export const rules = [
  site('tikal', 'stepped_pyramid', 'Tikal Temple I', ['GT'], /\btikal\b/),
  site('teotihuacan', 'stepped_pyramid', 'Teotihuacán Sun & Moon Pyramids', ['MX'], /teotihuacan/),
  site('panama_canal', 'aqueduct_bridge', 'Panama Canal Locks', ['PA'], /panama canal|canal de panama/),
  site('yellowstone', 'geothermal_springs', 'Yellowstone & Old Faithful', ['US'], /yellowstone|old faithful/),
  site('great_blue_hole', 'coral_atoll', 'Great Blue Hole', ['BZ'], /great blue hole|belize blue hole/),
  site('torres_del_paine', 'alpine_peak', 'Torres del Paine', ['CL'], /torres del paine/),
  site('galapagos', 'volcano_peak', 'Galápagos & Pinnacle Rock', ['EC'], /galapagos/),
  site('niagara_falls', 'waterfall_canyon', 'Niagara Horseshoe Falls', ['CA','US'], /niagara falls|horseshoe falls/),
  site('iguazu_falls', 'waterfall_canyon', 'Iguazú Falls', ['AR','BR'], /iguazu|iguacu|garganta del diablo/),
  site('angel_falls', 'waterfall_canyon', 'Angel Falls', ['VE'], /angel falls|salto angel|kerepakupai/),
  site('perito_moreno', 'glacier_fjord', 'Perito Moreno Glacier', ['AR'], /perito moreno/),
  site('hopewell_rocks', 'coastal_lighthouse', 'Hopewell Rocks', ['CA'], /hopewell rocks/),
  site('mitad_del_mundo', 'megalith_monoliths', 'Mitad del Mundo', ['EC'], /mitad del mundo/)
];

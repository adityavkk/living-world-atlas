import { BufferGeometry, Float32BufferAttribute } from 'three';
import { HALF_PI, addBox, addCyl, addCone, attachMesh, TWO_PI, addSphere, addTorus, addPoly, addOperaSail, addTree, addStrut } from './primitives.js';

function ground(ctx, material) {
  addCyl(ctx, 0.145, 0.15, 0.014, ctx.hi ? 32 : 16, material);
}

// Join adjacent radial sections, grouping the exposed triangles by finish.
// Coordinates are thousandths of a scene unit. Each row gives x, y, z and
// the material up to the next row. All sections end at a common summit.
function terrain(ctx, name, sculpt) {
  const buckets = new Map();
  function section(count, profile) {
    const columns = Array.from({ length: count }, (_, i) => profile(i * TWO_PI / count, i));
    for (let i = 0; i < count; i++) {
      const a = columns[i], b = columns[(i + 1) % count];
      for (let j = 0; j < a.length - 1; j++) {
        const material = a[j][3];
        if (!buckets.has(material)) buckets.set(material, []);
        const vertices = buckets.get(material);
        const push = ([x, y, z]) => vertices.push(x, y, z);
        push(a[j]); push(b[j]); push(a[j + 1]);
        if (j < a.length - 2) {
          push(b[j]); push(b[j + 1]); push(a[j + 1]);
        }
      }
    }
  }
  sculpt(section);
  for (const [material, vertices] of buckets) {
    attachMesh(ctx, `terrain_${name}_${ctx.hi}_${material}`, () => {
      const geometry = new BufferGeometry();
      geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
      geometry.scale(0.001, 0.001, 0.001);
      geometry.computeVertexNormals();
      return geometry;
    }, material);
  }
}

export const builders = {
  richat_structure(ctx) {
    ground(ctx, 'sandLight');
    // Eroded concentric cuestas. Breaks along two drainage channels cut
    // through successive, slightly eccentric bands of harder rock.
    terrain(ctx, 'richat', section => section(ctx.hi ? 96 : 40, a => {
      const cut = Math.min(1, Math.abs(Math.sin(a + 0.21)) * 5);
      const rows = [];
      for (let i = 0; i < 4; i++) {
        const r = 144 - 32 * i + 3.4 * Math.cos(6 * a + i) + 2 * Math.sin(13 * a);
        const h = (12 + 4 * Math.cos(a * 3 - i)) * cut;
        for (const [dr, dy, mat] of [[0, 0, 'adobe'], [14, 0.82, 'roseStone'], [17, 1, 'cocoaHill'], [22, 0.2, 'sandstone']]) {
          rows.push([(r - dr) * Math.cos(a) + 1.3 * i, 15 + h * dy, -(r - dr) * Math.sin(a), mat]);
        }
      }
      rows.push([5, 20, 0]);
      return rows;
    }));
  },

  fongafale_runway(ctx) {
    ground(ctx, 'turquoise');
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.032, z = 0.002 * i * i;
      addCyl(ctx, 0.051, 0.056, 0.005, 9, 'sandLight', x, 0.012, z).scale.z = 1.16;
      addCyl(ctx, 0.042, 0.046, 0.005, 9, 'emeraldLt', x, 0.016, z).scale.z = 1.12;
      addTree(ctx, 'palm', x, 0.019, z + (i % 2 ? 0.034 : -0.035), 0.55 + 0.13 * Math.sin(i));
    }
    addBox(ctx, 0.257, 0.004, 0.033, 'basalt', 0, 0.021, 0.009);
    for (let i = -5; i <= 5; i++) {
      addBox(ctx, 0.012, 0.001, 0.002, 'whitewash', i * 0.019, 0.025, 0.009);
      for (const side of [-1, 1]) addSphere(ctx, 0.0016, 5, 3, 'windowAmber', i * 0.023, 0.026, 0.009 + side * 0.016);
    }
    for (const side of [-1, 1]) for (let i = -2; i <= 2; i++) {
      addBox(ctx, 0.011, 0.001, 0.003, 'whitewash', side * 0.116, 0.025, 0.009 + 0.005 * i);
    }
    addBox(ctx, 0.049, 0.017, 0.022, 'whitewash', -0.032, 0.021, -0.022);
    addBox(ctx, 0.053, 0.004, 0.026, 'pastelBlue', -0.032, 0.038, -0.022);
    addBox(ctx, 0.039, 0.007, 0.023, 'glassSky', -0.032, 0.029, -0.022);
  },

  // 3. SYDNEY OPERA HOUSE (AU) — Sculpted Leaning Ribbed White Ceramic Sails + Bronze Glass Mouths!
  sydney_opera(ctx) {
    const hi = ctx.hi;
    // Shimmering turquoise-blue Sydney Harbour water rim + subtle foam wave arc
    addCyl(ctx, 0.146, 0.152, 0.010, hi ? 24 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.132, 0.003, 4, hi ? 20 : 10, 'waterFoam', 0, 0.011, 0, HALF_PI, 0, 0.2, Math.PI * 1.35);

    // Broad sculpted Bennelong Point stepped granite podium jutting into the harbour
    addBox(ctx, 0.236, 0.022, 0.148, 'travertine', 0, 0.008, 0.004);
    addBox(ctx, 0.182, 0.010, 0.126, 'travertineLt', -0.014, 0.028, 0.002);
    // Grand monumental forecourt entrance steps on right (+X)
    addBox(ctx, 0.032, 0.016, 0.104, 'marbleWarm', 0.106, 0.012, 0.002);
    addBox(ctx, 0.018, 0.008, 0.100, 'limestone', 0.120, 0.010, 0.002);

    const podiumY = 0.036;

    // CLUSTER 1: Concert Hall (back-left row, interlocking cascading sails leaning left/-X + back opposing sail!)
    addOperaSail(ctx, 0.068, 0.098, 0.138, 'operaSail', -0.048, podiumY, -0.026, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.078, 0.118, 0.172, 'operaSail', -0.012, podiumY, -0.026, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.060, 0.088, 0.118, 'marble',   0.024, podiumY, -0.026, -HALF_PI + 0.08, true);
    }
    // Opposing rear Concert Hall entry sail leaning opposite (+X)!
    addOperaSail(ctx, 0.056, 0.080, 0.106, 'operaSail',  0.044, podiumY, -0.026,  HALF_PI - 0.08, true);

    // CLUSTER 2: Joan Sutherland Theatre (front-right parallel row, slightly lower graceful nested trio!)
    addOperaSail(ctx, 0.056, 0.084, 0.114, 'operaSail', -0.042, podiumY,  0.034, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.064, 0.096, 0.138, 'operaSail', -0.008, podiumY,  0.034, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.046, 0.070, 0.090, 'marble',   0.028, podiumY,  0.034,  HALF_PI - 0.08, true);
      addOperaSail(ctx, 0.038, 0.054, 0.068, 'operaSail', 0.078, podiumY - 0.006, 0.024, -HALF_PI + 0.25, true);
    }

    // Warm golden foyer curtain-wall uplights nestled beneath the open shell mouths!
    addBox(ctx, 0.018, 0.028, 0.038, 'windowAmber', -0.074, podiumY + 0.004, -0.026);
    addBox(ctx, 0.018, 0.026, 0.034, 'windowAmber', -0.064, podiumY + 0.004,  0.034);
    addBox(ctx, 0.014, 0.020, 0.030, 'windowAmber',  0.064, podiumY + 0.004, -0.026);
  },

  // 43. MOUNT KILIMANJARO (TZ)
  kilimanjaro(ctx) {
    ground(ctx, 'savannaGrass');
    terrain(ctx, 'kibo', section => {
      // The ice spills down gullies around a recessed, ash-filled crater.
      section(ctx.hi ? 48 : 24, a => {
        const ridge = Math.sin(7 * a) + 0.55 * Math.cos(11 * a);
        const ice = Math.max(0, -ridge) * 28;
        const rim = 237 + 7 * Math.sin(3 * a) + 4 * ridge;
        const point = (r, y, mat) => [
          r * Math.sin(a) - 0.077 * y, y, r * 0.83 * Math.cos(a) - 15, mat
        ];
        return [
          point(132 + 7 * ridge, 12, 'olive'),
          point(112 + 10 * ridge, 45 + 12 * ridge, ridge > 0 ? 'adobe' : 'volcanicAsh'),
          point(78 + 11 * ridge, 121 + 15 * Math.sin(4 * a), ridge > 0 ? 'volcanicAsh' : 'basalt'),
          point(57 + ice * 0.32 + 4 * ridge, 202 - ice, 'snow'),
          point(46 + 3 * ridge, rim, 'snow'),
          point(29 + 2 * ridge, rim - 3, 'iceBlue'),
          point(23, 218, 'volcanicAsh'), [-17, 215, -15]
        ];
      });
      // Mawenzi's broken pinnacles rise above the eastern saddle.
      for (const [x, z, h, r] of [[81, -29, 154, 54], [104, -13, 114, 32], [69, 9, 99, 43]]) {
        section(ctx.hi ? 15 : 9, a => {
          const spur = Math.sin(4 * a + x);
          const dx = Math.sin(a) * r, dz = Math.cos(a) * r;
          return [[x + dx, 12, z + dz, 'volcanicAsh'],
            [x + dx * (0.54 + spur * 0.17), h * 0.54, z + dz * 0.63, spur > 0 ? 'granite' : 'basalt'],
            [x + dx * 0.23 + 6, h * (0.81 + spur * 0.1), z + dz * 0.26, 'basalt'],
            [x + 9, h, z - 4]];
        });
      }
    });
    addTree(ctx, 'acacia', -0.070, 0.014, 0.084, 0.82);
    addTree(ctx, 'acacia', 0.059, 0.014, 0.091, 0.68);
    addSphere(ctx, 0.005, 6, 4, 'lanternWarm', 0.012, 0.019, 0.108);
  },

  table_mountain(ctx) {
    ground(ctx, 'oceanDeep');
    addCyl(ctx, 0.113, 0.136, 0.034, 12, 'olive', 0, 0.012, -0.008);
    // Fluted cliffs between Lion's Head and Devil's Peak.
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.023;
      const z = i % 2 ? -0.021 : -0.014;
      addCyl(ctx, 0.027, 0.042, 0.149, 6, i % 2 ? 'granite' : 'graniteLt', x, 0.038, z).scale.z = 1.35;
      if (ctx.hi) addCyl(ctx, 0.029, 0.031, 0.012, 6, 'travertine', x, 0.153, z).scale.z = 1.35;
    }
    addBox(ctx, 0.178, 0.014, 0.071, 'travertine', 0, 0.185, -0.018);
    addCone(ctx, 0.043, 0.112, 6, 'granite', -0.098, 0.03, 0.037);
    addCone(ctx, 0.052, 0.148, 6, 'basalt', 0.098, 0.028, 0.012);
    for (const x of [-0.05, 0, 0.044]) {
      addPoly(ctx, 'icosa', 0.04, 'snow', x, x ? 0.201 : 0.209, -0.012, 1.35, 0.38, 1);
    }
    // Cableway and a suspended red cabin.
    addBox(ctx, 0.026, 0.031, 0.022, 'travertineLt', 0.042, 0.014, 0.106);
    addBox(ctx, 0.024, 0.018, 0.021, 'travertineLt', -0.073, 0.185, 0.023);
    addStrut(ctx, [-0.073, 0.202, 0.023], [0.042, 0.045, 0.106], 0.003, 0.003, 'ironDark');
    addBox(ctx, 0.026, 0.017, 0.023, 'vermilion', -0.0155, 0.097, 0.0645);
    addBox(ctx, 0.023, 0.011, 0.021, 'windowAmber', -0.0155, 0.114, 0.0645);
    if (ctx.hi) {
      for (let i = -3; i <= 3; i++) {
        addBox(ctx, 0.016, 0.012 + (i & 1) * 0.014, 0.015, 'whitewash', i * 0.019, 0.041, 0.079);
      }
    }
  },

  uluru_rock(ctx) {
    ground(ctx, 'sandstone');
    // One continuous sandstone back, with a steep western wall and a long
    // eastern ramp. Narrow drainage cuts deepen towards the foot.
    terrain(ctx, 'uluru', section => {
      section(ctx.hi ? 80 : 40, a => {
        const x = Math.sin(a), z = Math.cos(a);
        const cut = Math.max(0, Math.sin(13 * a + 1.6 * Math.sin(5 * a))) ** 3;
        const edge = 1 + 0.027 * Math.cos(7 * a);
        const shoulder = 112 - 27 * x - 22 * x * x + 5 * Math.sin(5 * a);
        const stain = cut > 0.45 ? 'terracottaDk' : 'terracotta';
        const point = (rx, rz, shift, y, depth, mat) => [
          x * rx * edge + shift, y, z * (rz * edge - depth * cut) + 8 * x, mat
        ];
        return [
          point(142, 86, 0, 13, 9, 'terracottaDk'),
          point(134, 81, -2, 32 + 6 * Math.cos(9 * a), 15, stain),
          point(125, 74, -5, shoulder * 0.82, 12, stain),
          point(109, 63, -12, shoulder, 6, cut > 0.7 ? 'terracotta' : 'roseStone'),
          point(78, 42, -23, 133 - 12 * x + 3 * Math.cos(4 * a), 2, 'roseStone'),
          [-29, 149, -5]
        ];
      });
    });
    addTree(ctx, 'acacia', -0.064, 0.014, 0.103, 0.62);
    addSphere(ctx, 0.005, 6, 4, 'lanternWarm', 0.074, 0.019, 0.092);
  },

  great_zimbabwe(ctx) {
    ground(ctx, 'savannaGrass');
    // Leave an entrance in the oval enclosure and a narrow inner passage.
    for (let i = 1; i < 18; i++) {
      const a = i * Math.PI / 9;
      const x = 0.116 * Math.sin(a), z = 0.092 * Math.cos(a);
      const yaw = Math.atan2(0.092 * Math.sin(a), 0.116 * Math.cos(a));
      const h = 0.065 - z * 0.21;
      addBox(ctx, 0.043, h, 0.019, 'volcanicAsh', x, 0.014, z, 0, yaw);
      if (ctx.hi) addBox(ctx, 0.042, 0.008, 0.02, 'travertine', x, h + 0.013, z, 0, yaw);
      if (i < 7) addBox(ctx, 0.031, 0.036, 0.012, 'granite', x * 0.68, 0.014, z * 0.66, 0, yaw);
    }
    addCyl(ctx, 0.015, 0.042, 0.146, 12, 'adobe', -0.031, 0.014, 0.017);
    for (const y of [0.092, 0.128]) {
      const r = 0.046 - y * 0.185;
      addCyl(ctx, r, r + 0.002, 0.008, 12, 'travertine', -0.031, y, 0.017);
    }
    addTree(ctx, 'acacia', 0.035, 0.014, -0.036, 1.1);
  },

  djenne_mosque(ctx) {
    ground(ctx, 'sandLight');
    addBox(ctx, 0.224, 0.094, 0.114, 'adobe', 0, 0.014, -0.012);
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.02;
      if (i % 3) {
        addCyl(ctx, 0.006, 0.013, 0.112, 5, 'sandstone', x, 0.014, 0.047);
        continue;
      }
      const h = i ? 0.154 : 0.19;
      addCyl(ctx, 0.018, 0.04, h, 4, 'adobe', x, 0.014, 0.052, 0, Math.PI / 4);
      addCone(ctx, 0.016, 0.029, 6, 'sandstone', x, h + 0.014, 0.052);
      addSphere(ctx, 0.006, 6, 4, 'marbleWarm', x, h + 0.043, 0.052);
      addBox(ctx, 0.015, 0.048, 0.008, 'archShadow', x, 0.014, 0.078, -0.08);
      // Projecting palm beams (toron).
      for (let y = 0.081; y < h; y += ctx.hi ? 0.023 : 0.046) {
        for (const dx of [-0.01, 0.01]) addBox(ctx, 0.006, 0.006, 0.036, 'woodDark', x + dx, y, 0.068);
      }
    }
  },

  lalibela(ctx) {
    ground(ctx, 'terracottaDk');
    // St George's cross rises out of a trench cut in the surrounding rock.
    for (const side of [-1, 1]) {
      addBox(ctx, 0.038, 0.079, 0.17, 'adobe', side * 0.11, 0.014, 0);
      addBox(ctx, 0.07, 0.069, 0.036, 'roseStone', side * 0.055, 0.014, 0.11);
    }
    addBox(ctx, 0.18, 0.088, 0.036, 'roseStone', 0, 0.014, -0.11);
    function cross(width, length, y, height, material) {
      addBox(ctx, width, height, length, material, 0, y, 0);
      const arm = (length - width) / 2;
      for (const side of [-1, 1]) {
        addBox(ctx, arm, height, width, material, side * (width + arm) / 2, y, 0);
      }
    }
    cross(0.058, 0.148, 0.014, 0.122, 'terracotta');
    cross(0.064, 0.154, 0.136, 0.012, 'roseStone');
    cross(0.036, 0.13, 0.148, 0.005, 'terracottaDk');
    if (ctx.hi) cross(0.018, 0.11, 0.153, 0.004, 'sandstone');
    for (const side of [-1, 1]) {
      for (const x of [-0.016, 0, 0.016]) {
        addBox(ctx, 0.008, 0.029, 0.004, 'archShadow', x, 0.091, side * 0.074);
        addBox(ctx, 0.004, 0.029, 0.008, 'archShadow', side * 0.074, 0.091, x);
      }
    }
    addBox(ctx, 0.019, 0.05, 0.005, 'archShadow', 0, 0.014, 0.074);
  },

  aksum_stelae(ctx) {
    ground(ctx, 'steppeGrass');
    for (const [x, z, h] of [[-0.077, -0.024, 0.169], [-0.012, 0.012, 0.257], [0.066, -0.035, 0.204]]) {
      addBox(ctx, 0.066, 0.018, 0.062, 'granite', x, 0.014, z);
      addBox(ctx, 0.042, h, 0.031, 'graniteLt', x, 0.032, z);
      addSphere(ctx, 0.021, 8, 6, 'graniteLt', x, h + 0.032, z, 1, 0.89, 0.74);
      addBox(ctx, 0.02, 0.035, 0.004, 'basalt', x, 0.032, z + 0.016);
      for (let y = 0.078; y < h + 0.013; y += 0.03) {
        addBox(ctx, 0.044, 0.006, 0.034, 'granite', x, y, z);
        if (ctx.hi) {
          for (const dx of [-0.009, 0.009]) addBox(ctx, 0.011, 0.015, 0.033, 'basalt', x + dx, y + 0.01, z);
        }
      }
    }
    addBox(ctx, 0.17, 0.028, 0.032, 'granite', 0.007, 0.014, 0.086, 0, 0.16);
  },

  tsingy_bemaraha(ctx) {
    ground(ctx, 'forestDark');
    // Two serrated limestone ridges with a footbridge across the cleft.
    for (const side of [-1, 1]) {
      for (let i = -2; i <= 2; i++) {
        const z = i * 0.042;
        const h = [0.119, 0.191, 0.136, 0.167, 0.088][i * side + 2];
        addCyl(ctx, 0.004, 0.039, h, 5, 'graniteLt', side * 0.058, 0.014, z);
        addCone(ctx, 0.027, h * 0.77, 4, 'granite', side * 0.089, 0.014, z + 0.007);
        if (ctx.hi) addCone(ctx, 0.019, h * 0.71, 4, 'limestone', side * 0.04, 0.014, z - 0.012);
      }
    }
    addBox(ctx, 0.119, 0.007, 0.023, 'woodWarm', 0, 0.124, 0);
    for (const z of [-0.011, 0.011]) {
      for (const side of [-1, 1]) {
        addStrut(ctx, [0, 0.143, z], [side * 0.058, 0.163, z], 0.003, 0.003, 'woodDark');
        addBox(ctx, 0.004, 0.039, 0.004, 'woodDark', side * 0.058, 0.124, z);
      }
    }
  },

  deadvlei(ctx) {
    ground(ctx, 'terracotta');
    addCyl(ctx, 0.107, 0.112, 0.008, 12, 'marbleWarm', 0, 0.014, 0.032).scale.z = 0.81;
    for (const [x, z, h] of [[-0.046, -0.056, 0.166], [0.058, -0.047, 0.118]]) {
      addCone(ctx, 0.08, h, 5, 'terracotta', x, 0.014, z).scale.z = 0.78;
      addCone(ctx, 0.063, h * 0.93, 4, 'roseStone', x + 0.019, 0.014, z + 0.008).scale.z = 0.83;
    }
    for (const [x, z, s] of [[-0.046, 0.043, 1], [0.044, 0.064, 0.68], [0.018, 0.008, 0.5]]) {
      const fork = [x + 0.008 * s, 0.022 + 0.069 * s, z];
      addStrut(ctx, [x, 0.022, z], fork, 0.011 * s, 0.012 * s, 'archShadow');
      for (const side of [-1, 1]) {
        const elbow = [x + side * 0.032 * s, fork[1] + (0.026 + side * 0.016) * s, z];
        addStrut(ctx, fork, elbow, 0.008 * s, 0.008 * s, 'archShadow');
        addStrut(ctx, elbow, [elbow[0] - 0.006, elbow[1] + 0.037 * s, z], 0.005 * s, 0.005 * s, 'archShadow');
        if (ctx.hi) addStrut(ctx, elbow, [elbow[0] + side * 0.021, elbow[1] + 0.014, z], 0.004, 0.004, 'archShadow');
      }
    }
  },

  koutammakou(ctx) {
    ground(ctx, 'savannaGrass');
    addBox(ctx, 0.15, 0.088, 0.11, 'terracotta', 0, 0.014, 0);
    addBox(ctx, 0.15, 0.009, 0.11, 'sandstone', 0, 0.102, 0);
    for (const x of [-0.069, 0.069]) {
      for (const z of [-0.048, 0.048]) {
        const h = z < 0 ? 0.146 : 0.111;
        addCyl(ctx, 0.033, 0.041, h, 10, 'adobe', x, 0.014, z);
        addCone(ctx, 0.047, 0.064, 10, 'savannaGrass', x, h + 0.014, z);
        addBox(ctx, 0.012, 0.019, 0.006, 'archShadow', x, h - 0.018, z + 0.033);
        if (ctx.hi) addCyl(ctx, 0.039, 0.041, 0.009, 10, 'terracottaDk', x, 0.051, z);
      }
    }
    addBox(ctx, 0.029, 0.053, 0.006, 'archShadow', 0, 0.014, 0.055);
    addBox(ctx, 0.061, 0.012, 0.027, 'woodDark', 0, 0.067, 0.062);
  },

  great_barrier_reef(ctx) {
    ground(ctx, 'oceanDeep');
    addCyl(ctx, 0.124, 0.128, 0.006, 16, 'turquoise', 0, 0.014, 0);
    // A cutaway of branching staghorn, table corals and rounded colonies.
    for (const [x, z, s, color] of [[-0.053, -0.024, 1, 'coralPink'], [0.048, -0.048, 0.81, 'violetBloom']]) {
      addCyl(ctx, 0.008, 0.018, 0.135 * s, 7, color, x, 0.02, z);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257;
        const y = 0.02 + (0.035 + i * 0.012) * s;
        const tx = x + 0.043 * Math.cos(a), tz = z + 0.043 * Math.sin(a);
        addStrut(ctx, [x, y, z], [tx, y + 0.024, tz], 0.012, 0.012, color);
        addCyl(ctx, 0.005, 0.009, 0.034, 6, color, tx, y + 0.019, tz);
        if (ctx.hi) addSphere(ctx, 0.006, 6, 4, 'marbleWarm', tx, y + 0.053, tz);
      }
    }
    for (const [x, z, h] of [[0, 0.063, 0.051], [0.067, 0.035, 0.081], [-0.062, 0.072, 0.031]]) {
      addCyl(ctx, 0.012, 0.022, h, 7, 'terracotta', x, 0.02, z);
      addCyl(ctx, 0.036, 0.014, 0.013, 10, 'gold', x, h + 0.015, z);
      addPoly(ctx, 'dodeca', 0.022, 'cherryBlossom', x + 0.022, 0.033, z + 0.016);
    }
  },

  twelve_apostles(ctx) {
    ground(ctx, 'oceanDeep');
    terrain(ctx, 'apostles', section => {
      // A scalloped headland gives way to isolated, wave-undercut stacks.
      for (const [x, z, w, d, h, lean] of [
        [-78, -52, 40, 32, 155, -7], [-22, -80, 50, 34, 165, 5],
        [52, -78, 37, 30, 152, -4], [100, -28, 20, 25, 91, -8],
        [50, 9, 30, 19, 136, 8], [-23, 32, 23, 33, 111, -6],
        [-93, 43, 16, 22, 69, 4], [29, 88, 14, 18, 56, -5]
      ]) {
        const cliff = z < -40;
        section(ctx.hi ? 20 : 10, a => {
          const notch = Math.sin(3 * a + x) * 0.14 + Math.cos(7 * a + z) * 0.09;
          const dx = w * Math.sin(a), dz = d * Math.cos(a);
          const top = h + (cliff ? 3 : h * 0.1) * Math.sin(a + z) + 14 * notch;
          const point = (r, y, mat) => [
            x + dx * r + lean * (y - 14) / h, y, z + dz * r + dx * 0.21, mat
          ];
          return [
            point(1.11 + notch, 14.7, 'waterFoam'),
            point(0.75 + notch, 17, 'adobe'),
            point(0.69 + notch, 24, 'sandstone'),
            point(0.96 + notch, 31, 'sandstone'),
            point(0.81 + notch, h * 0.48 + 10 + dx * 0.09, 'travertine'),
            point(0.85 + notch, h * 0.48 + 15 + dx * 0.09, 'sandstone'),
            point((cliff ? 0.94 : 0.59) + notch, top, cliff ? 'olive' : 'travertineLt'),
            [x + lean, h + 5, z]
          ];
        });
      }
    });
  },

  nan_madol(ctx) {
    ground(ctx, 'turquoise');
    addBox(ctx, 0.202, 0.023, 0.154, 'volcanicAsh', 0, 0.014, -0.016);
    addBox(ctx, 0.167, 0.025, 0.126, 'olive', 0, 0.015, -0.016);
    // Crisscrossed basalt logs expose their hexagonal ends at the corners.
    for (let i = 0; i < 7; i++) {
      const y = 0.046 + 0.016 * i;
      const stone = i % 2 ? 'granite' : 'basalt';
      for (const side of [-1, 1]) {
        addCyl(ctx, 0.011, 0.011, 0.146, 6, stone, side * 0.081, y, -0.091, HALF_PI);
        addCyl(ctx, 0.011, 0.011, 0.076, 6, stone, side * 0.099, y + 0.006, 0.043, 0, 0, side * HALF_PI);
      }
      addCyl(ctx, 0.011, 0.011, 0.2, 6, stone, -0.1, y + 0.006, -0.075, 0, 0, -HALF_PI);
    }
    addBox(ctx, 0.106, 0.024, 0.032, 'basalt', 0.016, 0.014, 0.103);
    if (ctx.hi) addTree(ctx, 'palm', -0.041, 0.04, -0.03, 1.62);
  },

  milford_sound(ctx) {
    ground(ctx, 'oceanDeep');
    terrain(ctx, 'milford', section => {
      // Overlapping buttresses carry the knife-edge crest down to the inlet.
      for (const [x, z, w, d, h, tilt] of [
        [-43, -83, 44, 46, 184, 11], [-66, -31, 65, 79, 277, 16],
        [-80, 24, 55, 62, 191, -12], [-78, 72, 37, 42, 105, -16],
        [44, -87, 47, 43, 213, -13], [76, -37, 55, 67, 173, 15],
        [91, 20, 44, 52, 148, -9]
      ]) {
        section(ctx.hi ? 24 : 12, a => {
          const rib = Math.sin(5 * a + x) + 0.45 * Math.cos(3 * a);
          const dx = w * Math.sin(a), dz = d * Math.cos(a);
          const point = (r, t, mat) => [
            x + dx * r + tilt * t, 13 + (h - 13) * t, z + dz * r - 9 * t, mat
          ];
          return [
            point(1 + rib * 0.07, 0, rib > 0.6 ? 'emerald' : 'forestDark'),
            point(0.84 + rib * 0.12, 0.32 + rib * 0.13, rib > 0 ? 'forestDark' : 'basalt'),
            point(0.55 + rib * 0.19, 0.61 + rib * 0.09, rib > 0 ? 'granite' : 'basalt'),
            point(0.24 + rib * 0.08, 0.84 + rib * 0.08, h > 200 ? 'snow' : 'granite'),
            [x + tilt, h, z - 9]
          ];
        });
      }
    });
    // The falls break over a ledge before plunging into the sound.
    addStrut(ctx, [0.082, 0.131, 0.018], [0.077, 0.104, 0.052], 0.004, 0.005, 'iceBlue');
    addStrut(ctx, [0.077, 0.104, 0.052], [0.072, 0.017, 0.079], 0.005, 0.008, 'waterFoam');
    addPoly(ctx, 'icosa', 0.021, 'waterFoam', 0.072, 0.017, 0.079, 1, 0.29, 0.64);
    addBox(ctx, 0.039, 0.009, 0.016, 'whitewash', 0, 0.014, 0.088);
    addBox(ctx, 0.021, 0.009, 0.013, 'windowAmber', 0, 0.023, 0.088);
  },

  yap_rai(ctx) {
    ground(ctx, 'olive');
    addBox(ctx, 0.217, 0.009, 0.067, 'adobe', 0, 0.014, 0.049);
    for (const [x, z, r, yaw] of [[-0.067, 0.042, 0.045, 0.25], [0.027, -0.02, 0.071, -0.23], [0.073, 0.064, 0.032, -0.43]]) {
      const disc = addTorus(ctx, r * 0.59, r * 0.41, ctx.hi ? 10 : 6, ctx.hi ? 24 : 12, 'limestone', x, 0.014 + r, z, -0.12, yaw);
      disc.scale.z = 0.48;
      addBox(ctx, 0.009, r * 1.4, 0.009, 'woodDark', x, 0.014, z - r * 0.34);
    }
    addTree(ctx, 'palm', -0.069, 0.014, -0.051, 1.55);
  },

  palau_rock_islands(ctx) {
    ground(ctx, 'turquoise');
    terrain(ctx, 'palau', section => {
      // Tidal notches below overhanging limestone, with forest spilling
      // down the lobes of each karst island.
      for (const [x, z, w, d, h, lean] of [
        [-59, -34, 56, 43, 139, -13], [-31, -79, 36, 39, 93, 8],
        [53, -57, 43, 52, 108, 12], [80, 35, 48, 30, 78, -16],
        [-62, 62, 34, 44, 73, 7], [5, 95, 26, 16, 46, -6]
      ]) {
        section(ctx.hi ? 24 : 12, a => {
          const lobe = Math.sin(3 * a + z) * 0.16 + Math.cos(5 * a + x) * 0.11;
          const dx = w * Math.sin(a), dz = d * Math.cos(a);
          const point = (r, t, mat) => [
            x + dx * r + lean * t, 15 + (h - 15) * t, z + dz * r + dx * 0.19, mat
          ];
          return [
            point(1.03 + lobe, 0, 'saltMirror'),
            point(0.61 + lobe, 0.02, 'granite'),
            point(0.56 + lobe, 0.09, 'limestone'),
            point(0.91 + lobe, 0.19, 'limestone'),
            point(0.96 + lobe, 0.31 - lobe * 0.37, 'forestDark'),
            point(0.87 + lobe, 0.54 + lobe * 0.45, lobe > 0 ? 'emerald' : 'forestDark'),
            point(0.54 + lobe, 0.82 + lobe * 0.55, lobe > 0.08 ? 'emeraldLt' : 'emerald'),
            [x + lean, h, z]
          ];
        });
      }
    });
  },

  haamonga_maui(ctx) {
    ground(ctx, 'emerald');
    addCyl(ctx, 0.116, 0.121, 0.009, 12, 'steppeGrass', 0, 0.014, 0).scale.z = 0.64;
    for (const side of [-1, 1]) {
      const x = side * 0.074;
      addCyl(ctx, 0.038, 0.054, 0.145, 4, 'travertine', x, 0.023, 0, 0, Math.PI / 4, side * 0.041);
      // Lintel sits in the two open mortises.
      for (const z of [-0.022, 0.022]) addBox(ctx, 0.052, 0.037, 0.011, 'travertine', x * 0.92, 0.166, z);
      if (ctx.hi) addPoly(ctx, 'dodeca', 0.027, 'limestone', x, 0.034, 0.043, 1.2, 0.64, 0.81);
    }
    addBox(ctx, 0.211, 0.043, 0.034, 'limestone', 0, 0.167, 0);
    addTree(ctx, 'palm', -0.062, 0.014, -0.075, 1.24);
  }
};

function regionalRule(iso2, modelId, archetype, label, pattern) {
  return { modelId, archetype, label, match: (name, iso) => (!iso || iso === iso2) && pattern.test(name) };
}

export const rules = [
  regionalRule('MR', 'richat_structure', 'desert_arch_dunes', 'Richat Structure', /richat structure/),
  regionalRule('TV', 'fongafale_runway', 'coral_atoll', 'Fongafale Sunset Runway', /fongafale sunset runway/),
  regionalRule('ZW', 'great_zimbabwe', 'ancient_ruins', 'Great Zimbabwe', /great zimbabwe/),
  regionalRule('ML', 'djenne_mosque', 'mosque_minaret', 'Great Mosque of Djenné', /djenne/),
  regionalRule('ET', 'lalibela', 'ancient_ruins', 'Rock-Hewn Churches of Lalibela', /lalibela/),
  regionalRule('ET', 'aksum_stelae', 'megalith_monoliths', 'Stelae of Aksum', /aksum|axum/),
  regionalRule('MG', 'tsingy_bemaraha', 'karst_caves', 'Tsingy de Bemaraha', /tsingy.*bemaraha/),
  regionalRule('NA', 'deadvlei', 'desert_arch_dunes', 'Sossusvlei & Deadvlei', /sossusvlei|deadvlei/),
  regionalRule('TG', 'koutammakou', 'adobe_citadel', 'Koutammakou', /koutammakou/),
  regionalRule('AU', 'great_barrier_reef', 'coral_atoll', 'Great Barrier Reef', /great barrier reef/),
  regionalRule('AU', 'twelve_apostles', 'coastal_lighthouse', 'Twelve Apostles', /twelve apostles|12 apostles/),
  regionalRule('FM', 'nan_madol', 'megalith_monoliths', 'Nan Madol', /nan madol/),
  regionalRule('NZ', 'milford_sound', 'glacier_fjord', 'Milford Sound (Piopiotahi)', /milford sound|piopiotahi/),
  regionalRule('FM', 'yap_rai', 'megalith_monoliths', 'Yap Stone Money Banks', /yap stone money|rai stones/),
  regionalRule('PW', 'palau_rock_islands', 'karst_caves', 'Rock Islands Southern Lagoon', /rock islands southern lagoon|chelbacheb/),
  regionalRule('TO', 'haamonga_maui', 'megalith_monoliths', 'Haʻamonga ʻa Maui', /ha.?amonga.*maui|coral trilithon/)
];

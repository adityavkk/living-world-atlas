import { wetlandScene } from './wetland-scenes.js';
import { reefScene } from './reef-scenes.js';
import { valleyScene } from './valley-scenes.js';
import { forestScene } from './forest-scenes.js';
import { BufferGeometry, Float32BufferAttribute } from 'three';
import { attachMesh, TWO_PI, HALF_PI, addBox, addCyl, addCone, addDome, addVolcanoCone, addSphere, addTorus, addPoly, addStrut, addArchedWall, addAlpineMassifPeak, addGableRoof, addCactus, addTree } from './primitives.js';
import { getAlpinePeakVariant, getTerracedHillsVariant, getGlacierFjordVariant } from './variants.js';

// A windswept crest with tapering horns. Cache the unit surface per LOD,
// then scale each instance to vary the height and depth of the slip face.
function addDune(ctx, x, z, span, height, depth, yaw, mat) {
  const steps = ctx.hi ? 38 : 16;
  attachMesh(ctx, `dune_${steps}`, () => {
    const vertices = [], indices = [];
    // Each flank has continuous normals up to its own lip. Keeping the two
    // crest rows distinct gives a crisp break between windward and lee slopes.
    for (const side of [-1, 1]) {
      const slices = ctx.hi ? 10 : 5;
      let previous;
      for (let i = 0; i <= steps; i++) {
        const row = [];
        const u = 2 * i / steps - 1;
        const taper = 1 - u * u;
        const crest = 0.49 * u * u - 0.17 * Math.sin(4.6 * u) + 0.039 * Math.cos(10 * u);
        const h = taper * (0.86 - 0.19 * u + 0.12 * Math.sin(7 * u) - 0.047 * Math.cos(13 * u));
        for (let j = 0; j <= slices; j++) {
          const t = j / slices;
          const distance = side * t * (side < 0 ? 1 : 0.62);
          const slope = side < 0 ? (1 - t) ** 1.65 : (1 - t) * (1 - t * 0.32);
          const ripple = 0.028 * Math.sin(18 * u + 5 * t) * Math.sin(Math.PI * t);
          // Both horns converge on a single vertex rather than a row of
          // coincident points with undefined normals.
          if (j && !taper) row.push(row[0]);
          else {
            row.push(vertices.length / 3);
            vertices.push(u, h * (slope + ripple), crest + distance * taper);
          }
          if (!i || !j) continue;
          const a = previous[j - 1], b = previous[j], c = row[j - 1], d = row[j];
          if (a !== b) indices.push(...(side > 0 ? [a, b, c] : [a, c, b]));
          if (c !== d) indices.push(...(side > 0 ? [c, b, d] : [c, d, b]));
        }
        previous = row;
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }, mat, x, 0.01, z, 0, yaw, 0, span, height, depth);
}

// Eroded ledges share a footprint, with a narrow notch under the caprock.
function addBluff(ctx, x, z, radius, height, yaw, rock, seam, cap) {
  const n = ctx.hi ? 16 : 9;
  // Width, height and exposed layer. Vary the strata with azimuth so
  // neighboring spurs have continuous seams and broken, sloping rims.
  const rows = [[1, 0, rock], [0.97, 0.17, rock], [0.81, 0.32, seam],
    [0.83, 0.37, rock], [0.79, 0.54, rock], [0.68, 0.72, seam],
    [0.71, 0.75, rock], [0.63, 0.92, cap], [0.61, 0.95, cap], [0, 1]];
  function point(i, row) {
    const a = TWO_PI * (i % n) / n;
    const [width, level] = rows[row];
    const rib = Math.sin(a * 5 + yaw) + 0.62 * Math.cos(a * 3) + 0.42 * Math.sin(a * 7 + row * 0.42);
    const r = width * (1 + rib * 0.113);
    return [Math.cos(a) * r + 0.1 * level * Math.sin(yaw),
      level * (1 + width * (0.083 * Math.sin(2 * a) + 0.04 * rib)),
      Math.sin(a) * r * 0.9];
  }
  for (const material of new Set([rock, seam, cap])) {
    const bands = rows.map((r, i) => r[2] === material ? i : -1).filter(i => i >= 0);
    attachMesh(ctx, `bluff_${n}_${yaw}_${bands.join('_')}`, () => {
      const vertices = [];
      for (const j of bands) for (let i = 0; i < n; i++) {
        const a = point(i, j), b = point(i + 1, j), c = point(i, j + 1);
        vertices.push(...a, ...c, ...b);
        if (j + 2 < rows.length) vertices.push(...b, ...c, ...point(i + 1, j + 1));
      }
      const geo = new BufferGeometry();
      geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
      geo.computeVertexNormals();
      return geo;
    }, material, x, 0.01, z, 0, yaw, 0, radius, height, radius);
  }
}

function addSurf(ctx, x, z, radius, yaw, arc) {
  addTorus(ctx, radius, 0.002, 4, ctx.hi ? 14 : 8, 'waterFoam', x, 0.0138, z, HALF_PI, 0, yaw, arc);
}

// Cross sections from talus to crest: radius, elevation, lateral drift, relief.
// The caldera continues down the inside of the rim to meet the lake.
const profiles = {
  snowy: [[1, 0, 0, 0], [0.76, 0.26, -0.04, 0.09], [0.56, 0.47, 0.06, 0.08],
    [0.48, 0.62, 0.09, 0.13], [0.29, 0.76, 0.21, 0.08], [0.16, 0.91, 0.19, 0.06], [0, 1, 0.29, 0]],
  arid: [[1, 0, 0, 0], [0.72, 0.24, -0.08, 0.06], [0.66, 0.5, -0.04, 0.06],
    [0.49, 0.56, 0.08, 0.06], [0.44, 0.84, 0.12, 0.09], [0.32, 0.95, 0.16, 0.05], [0, 1, 0.21, 0]],
  tropical: [[1, 0, 0, 0], [0.79, 0.19, 0.04, 0.06], [0.64, 0.42, -0.06, 0.11],
    [0.53, 0.68, -0.12, 0.1], [0.39, 0.86, -0.05, 0.09], [0.21, 0.96, 0.04, 0.04], [0, 1, 0.13, 0]],
  cone: [[1, 0, 0, 0], [0.82, 0.12, 0, 0.055], [0.67, 0.26, -0.055, 0.08],
    [0.49, 0.48, -0.08, 0.14], [0.35, 0.71, -0.075, 0.085], [0.24, 0.93, -0.086, 0.072],
    [0.17, 0.92, -0.086, 0.067], [0.09, 0.78, -0.09, 0.04], [0, 0.74, -0.09, 0]],
  caldera: [[1, 0, 0, 0], [0.84, 0.46, 0, 0.1], [0.69, 0.78, 0, 0.2],
    [0.61, 0.73, 0, 0.18], [0.54, 0.23, 0, 0]]
};

function addRelief(ctx, kind, x, z, radius, height, yaw, rock, cap, lean = 1) {
  const rows = profiles[kind];
  const crater = kind === 'caldera';
  const count = ctx.hi ? 24 : 12;
  function point(row, i) {
    const [width, level, drift, relief] = rows[row];
    const a = TWO_PI * (i % count) / count;
    const rib = Math.cos(5 * a + yaw) * 0.6 + Math.sin(3 * a) * 0.4;
    const r = width * (1 + (crater ? 0.055 : 0.18) * rib + 0.035 * Math.sin(7 * a + row));
    const angle = a + 0.09 * Math.sin(row);
    const ridge = crater ? -0.72 * Math.sin(a) + 0.28 * rib : 0.65 * rib + 0.35 * Math.cos(2 * a + row);
    return [r * Math.cos(angle) + drift * lean, level + relief * ridge, r * Math.sin(angle)];
  }

  // Both materials meet along the same broken contour, including the snow fingers.
  function band(start, end, material) {
    attachMesh(ctx, `relief_${kind}_${count}_${yaw}_${lean}_${start}_${end}`, () => {
      const vertices = [];
      for (let row = start; row < end; row++) {
        for (let i = 0; i < count; i++) {
          const a = point(row, i), b = point(row, i + 1);
          const c = point(row + 1, i), d = point(row + 1, i + 1);
          vertices.push(...a, ...c, ...b);
          if (rows[row + 1][0]) vertices.push(...b, ...c, ...d);
        }
      }
      const geometry = new BufferGeometry();
      geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
      geometry.computeVertexNormals();
      return geometry;
    }, material, x, 0.01, z, 0, yaw, 0, radius, height, radius * (crater ? 1 : 0.82));
  }
  band(0, 3, rock);
  if (kind === 'cone') {
    band(3, 6, cap);
    band(6, rows.length - 1, 'basalt');
  } else {
    band(3, rows.length - 1, cap);
  }
}

export const builders = {
  // 1. Glacier & Ice Fjord (Coastal: Vatnajökull, Perito Moreno, Geirangerfjord, Milford Sound)
  //    OR Landlocked/Inland 'alpine' Variant: Alpine Glacier & Icefield (Jungfrau-Aletsch CH, Karakoram PK — ZERO sea / oceanDeep!)
  glacier_fjord(ctx, { biome, country, landmark, variant = getGlacierFjordVariant({ biome, country, landmark }) } = {}) {
    const hi = ctx.hi;
    if (variant === 'tundra') {
      addCyl(ctx, 0.146, 0.15, 0.012, hi ? 24 : 14, 'snow');
      addCyl(ctx, 0.056, 0.06, 0.003, 12, 'iceBlue', -0.016, 0.012, 0.039).scale.x = 1.54;
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.042, z = -0.057 + i * i * 0.008;
        addRelief(ctx, 'snowy', x, z, 0.051, 0.087 + 0.029 * Math.cos(i * 3), i * 0.3, 'iceBlue', 'snow');
        addTree(ctx, 'snowPine', x, 0.022, z + 0.049, 0.89 + 0.18 * Math.sin(i));
      }
      return;
    }

    if (variant === 'alpine') {
      // 1. Warm Granite-and-Emerald Alpine Valley Base (ZERO oceanDeep sea water!)
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'granite', 0, 0, 0);
      addDome(ctx, 0.072, 0.22, hi ? 12 : 8, 4, 'olive',   -0.068, 0.008, 0.056);
      addDome(ctx, 0.068, 0.22, hi ? 12 : 8, 4, 'emerald',  0.070, 0.008, 0.052);
      addDome(ctx, 0.048, 0.16, hi ? 10 : 6, 4, 'olive',    0.004, 0.008, 0.098);

      // 2. Towering Jagged Snow-Mantled Alpine Tri-Peak Massif (Eiger / Mönch / Jungfrau-inspired crest!)
      addAlpineMassifPeak(ctx, 0.072, 0.268, 5,  0.22, 'granite',   0.66, -0.006, 0.010, -0.060,  0.16);
      addAlpineMassifPeak(ctx, 0.062, 0.242, 4, -0.22, 'basalt',    0.56, -0.066, 0.010, -0.026, -0.40);
      addAlpineMassifPeak(ctx, 0.060, 0.226, 4,  0.20, 'graniteLt', 0.64,  0.066, 0.010, -0.024,  0.52);

      // Upper Konkordiaplatz snowfield névé basin uniting the tri-peak glacial cirque
      addDome(ctx, 0.050, 0.78, hi ? 12 : 8, 5, 'snow',     0.000, 0.056, -0.048);
      addDome(ctx, 0.042, 0.64, hi ? 10 : 6, 4, 'iceBlue', -0.014, 0.044, -0.030);

      // 3. Sweeping S-Curved Crevassed Valley Glacier Tongue (Aletsch Glacier) with Dark Medial Moraine Ribbon!
      const flowSegs = [
        // [x, y, z, w, h, d, pitch, yaw]
        [-0.006, 0.046, -0.028, 0.058, 0.032, 0.036, 0.44,  0.14],
        [ 0.004, 0.033, -0.002, 0.052, 0.026, 0.034, 0.34, -0.10],
        [ 0.010, 0.022,  0.022, 0.046, 0.020, 0.032, 0.24, -0.16],
        [ 0.004, 0.014,  0.045, 0.038, 0.016, 0.028, 0.16,  0.10]
      ];
      for (let i = 0; i < flowSegs.length; i++) {
        const [gx, gy, gz, gw, gh, gd, gp, gyaw] = flowSegs[i];
        // Luminous glacial ice core
        addBox(ctx, gw, gh, gd, 'iceBlue', gx, gy, gz, gp, gyaw, 0);
        // Fresh upper snow névé mantle thinning toward the lower ablation snout
        if (i < 3) {
          addBox(ctx, gw * 0.92, 0.007, gd * 0.94, 'snow', gx, gy + gh * 0.88, gz - 0.002, gp, gyaw, 0);
        }
        // Signature transverse glacial crevasse ribs & serac shadow bands
        addBox(ctx, gw * 0.96, 0.0055, 0.0055, 'glacierDeep', gx, gy + gh * 0.72, gz + gd * 0.18, gp, gyaw + 0.14, 0);
        if (hi) {
          addBox(ctx, gw * 0.86, 0.0050, 0.0048, 'glacierDeep', gx, gy + gh * 0.80, gz - gd * 0.14, gp, gyaw - 0.12, 0);
        }
        // Signature Aletsch dark granite medial moraine ribbon curving cleanly down the glacier centerline!
        addBox(ctx, 0.0055, 0.0045, gd * 0.96, 'basalt', gx - 0.004, gy + gh * 0.96, gz, gp, gyaw, 0);
      }
      // Sculpted beveled glacier snout terminus & dark ice-cave portal at the moraine toe
      addCone(ctx, 0.020, 0.026, 5, 'iceBlue',     0.002, 0.012, 0.056, 0.30, 0.2, 0);
      addCone(ctx, 0.014, 0.022, 5, 'glacierDeep', -0.010, 0.012, 0.054, 0.22, 0.7, -0.14);
      addBox(ctx,  0.012, 0.010, 0.008, 'archShadow', 0.002, 0.012, 0.062);

      // 4. Grey Granite Lateral & Terminal Moraine Ridges framing the U-shaped Glacial Valley
      const lateralMoraines = [
        // Left lateral moraine wall
        [-0.044, 0.028, -0.004, 'granite',   1.25, 0.78, 1.85],
        [-0.036, 0.022,  0.026, 'graniteLt', 1.15, 0.68, 1.70],
        [-0.028, 0.018,  0.052, 'granite',   1.10, 0.56, 1.45],
        // Right lateral moraine wall
        [ 0.046, 0.028, -0.006, 'graniteLt', 1.25, 0.76, 1.80],
        [ 0.042, 0.022,  0.024, 'granite',   1.15, 0.64, 1.65],
        [ 0.032, 0.018,  0.050, 'graniteLt', 1.08, 0.54, 1.40]
      ];
      for (const [mx, my, mz, mm, sx, sy, sz] of lateralMoraines) {
        addPoly(ctx, 'dodeca', 0.016, mm, mx, my, mz, sx, sy, sz);
      }
      // Terminal moraine scree boulders around the snout toe
      addPoly(ctx, 'icosa',  0.013, 'granite',   -0.022, 0.015, 0.072, 1.35, 0.52, 1.15);
      addPoly(ctx, 'dodeca', 0.012, 'basalt',     0.024, 0.015, 0.070, 1.25, 0.48, 1.10);
      addPoly(ctx, 'icosa',  0.010, 'graniteLt', -0.016, 0.014, 0.094, 1.20, 0.45, 1.05);

      // 5. Tiny Rocky Braided Glacial Meltwater Brook emerging from the snout (turquoise + white foam — ZERO oceanDeep!)
      addBox(ctx, 0.015, 0.0045, 0.034, 'turquoise',  0.002, 0.011, 0.078, 0,  0.14, 0);
      addBox(ctx, 0.013, 0.0045, 0.036, 'turquoise', -0.004, 0.011, 0.106, 0, -0.18, 0);
      if (hi) {
        addBox(ctx, 0.007, 0.0042, 0.028, 'turquoise',  0.010, 0.011, 0.102, 0,  0.22, 0);
        addBox(ctx, 0.005, 0.0022, 0.018, 'waterFoam',  0.001, 0.015, 0.082, 0,  0.14, 0);
        addBox(ctx, 0.004, 0.0022, 0.016, 'waterFoam', -0.005, 0.015, 0.110, 0, -0.18, 0);
      }

      // 6. Alpine Meadow Conifers & Cozy High-Valley Timber Refuge Hut (warm night glow!)
      addTree(ctx, 'snowPine', -0.086, 0.014, 0.060, 0.88);
      addTree(ctx, 'pine',     -0.062, 0.014, 0.086, 0.82);
      addTree(ctx, 'snowPine',  0.084, 0.014, 0.058, 0.86);
      if (hi) {
        addTree(ctx, 'pine',    0.056, 0.014, 0.088, 0.78);
        addTree(ctx, 'pine',   -0.098, 0.014, 0.026, 0.76);
      }
      addBox(ctx, 0.020, 0.013, 0.016, 'woodWarm',    0.054, 0.018, 0.044, 0, -0.24, 0);
      addGableRoof(ctx, 0.024, 0.020, 0.011, 'slateRoof', 0.054, 0.031, 0.044, -0.24);
      addBox(ctx, 0.009, 0.007, 0.018, 'windowAmber', 0.054, 0.022, 0.044, 0, -0.24, 0);
      return;
    }

    // Default 'fjord': Deep Arctic-indigo fjord waters + calving sea-glacier + floating icebergs
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'oceanDeep', 0, 0, 0);
    // Glacial horns and steep banks flank a broken ice front.
    addAlpineMassifPeak(ctx, 0.062, 0.254, 5, 0.18, 'basalt', 0.58, -0.068, 0.01, -0.04, 0.36);
    addAlpineMassifPeak(ctx, 0.058, 0.216, 4, -0.16, 'granite', 0.64, 0.072, 0.01, -0.032, -0.2);
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.036, 'granite', side * 0.078, 0.058, 0.006, 1, 1.6, 1.46);
      addPoly(ctx, 'icosa', 0.028, 'basalt', side * 0.084, 0.028, 0.05, 0.9, 1, 1.3);
    }
    addPoly(ctx, 'dodeca', 0.066, 'glacierDeep', 0, 0.076, -0.05, 0.94, 1.18, 1.24);
    addPoly(ctx, 'icosa', 0.058, 'snow', 0, 0.11, -0.054, 1.06, 0.84, 1.3);
    const count = hi ? 11 : 7;
    for (let i = 0; i < count; i++) {
      const t = 2 * i / (count - 1) - 1;
      const z = 0.03 - 0.012 * t * t + 0.004 * Math.sin(i * 4);
      const h = 0.071 + 0.013 * Math.cos(i * 2.3);
      const r = 0.084 / count;
      addCyl(ctx, r * 0.8, r, h, 5, i % 3 ? 'iceBlue' : 'glacierDeep',
        t * 0.046, 0.012, z, -0.16, 0, t * 0.07).scale.z = 2;
      addPoly(ctx, 'icosa', r, 'snow', t * 0.042, h + 0.011, z - 0.012, 1, 0.62, 1.6);
    }
    addSurf(ctx, 0, -0.018, 0.08, 0.99, 1.25);
    addPoly(ctx, 'icosa', 0.020, 'snow',       -0.038, 0.020,  0.084, 1.35, 0.62, 1.0);
    addPoly(ctx, 'icosa', 0.018, 'iceBlue',     0.036, 0.018,  0.088, 1.25, 0.56, 0.95);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.024, 0.074);
  },

  // 2. Crystalline Salt Flat Mirror (Makgadikgadi, Etosha, Chott el Djerid, Siwa Salt Lakes)
  salt_flat_mirror(ctx) {
    const hi = ctx.hi;
    // Mirror-flat crystalline cyan-white salt pan plain
    addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'saltMirror', 0, 0, 0);
    // Interlocking salt polygons dwindle into the shallow mirror.
    for (let row = 0; row < (hi ? 4 : 3); row++) {
      for (let col = -2; col <= 2; col++) {
        const x = (col + (row % 2) * 0.5) * 0.038;
        const z = 0.016 + row * 0.033;
        if (Math.hypot(x, z) < 0.122) {
          addTorus(ctx, 0.022, 0.0015, 3, 6, 'saltCrust', x, 0.01, z, HALF_PI, 0, Math.PI / 6);
        }
      }
    }
    addBluff(ctx, -0.048, -0.065, 0.068, 0.092, 0.26, 'sandstone', 'roseStone', 'sandLight');
    addBluff(ctx, 0.046, -0.068, 0.058, 0.058, -0.4, 'adobe', 'sandstone', 'travertineLt');
    addPoly(ctx, 'dodeca', 0.032, 'adobe', -0.042, 0.015, -0.014, 1.7, 0.44, 0.92);
    addCactus(ctx, -0.034, 0.026, -0.008, 1.12, 0.5);
    addCone(ctx, 0.026, 0.044, 7, 'saltCrust', 0.042, 0.010, 0.010);
    addCone(ctx, 0.018, 0.030, 7, 'saltCrust', 0.072, 0.010, 0.028);
    addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', 0.006, 0.018, 0.064);
  },

  // 3. Limestone Karst Towers & Luminous Cavern Arch (Mulu, Škocjan, Ha Long, Postojna, Jeita, Marble Caves)
  karst_caves(ctx, { variant } = {}) {
    const hi = ctx.hi;
    if (variant === 'inland') {
      addCyl(ctx, 0.144, 0.15, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
      addArchedWall(ctx, 0.166, 0.128, 0.104, 0.088, 0.082, 'sandstone', 0, 0.01, -0.012);
      addBox(ctx, 0.098, 0.09, 0.012, 'archShadow', 0, 0.011, -0.055);
      // Overlapping ledges and fractured jambs break up the regular arch.
      addPoly(ctx, 'dodeca', 0.068, 'travertine', -0.022, 0.139, -0.018, 1.48, 0.69, 1.12);
      addPoly(ctx, 'icosa', 0.056, 'sandstone', -0.038, 0.174, -0.034, 1.24, 0.8, 1.18);
      addPoly(ctx, 'dodeca', 0.046, 'limestone', 0.052, 0.132, -0.022, 1.3, 0.92, 1.3);
      for (const side of [-1, 1]) {
        addPoly(ctx, 'dodeca', 0.045, 'sandstone', side * 0.084, 0.074, -0.016, 1, 1.72, 1.48);
        addPoly(ctx, 'icosa', 0.036, 'travertine', side * 0.066, 0.052, 0.038, 0.91, 1.52, 1);
        addPoly(ctx, 'dodeca', 0.021, 'roseStone', side * 0.064, 0.018, 0.081, 1.2, 0.69, 0.9);
        if (hi) {
          addCone(ctx, 0.009, 0.026, 5, 'limestone', side * 0.024, 0.062, 0.026, Math.PI);
          addCone(ctx, 0.011, 0.023, 5, 'travertine', side * 0.029, 0.012, 0.041);
        }
      }
      return;
    }

    // Glowing emerald-turquoise subterranean river emerging from the cavern!
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Dramatic real hollowed limestone CAVERN ARCH rock massif!
    addArchedWall(ctx, 0.158, 0.156, 0.094, 0.082, 0.096, 'granite', 0, 0.010, -0.012, 0, 1, 1, 1, { segs: hi ? 8 : 5 });
    // Dark mystical cave interior recess + glowing turquoise subterranean grotto light!
    addBox(ctx, 0.078, 0.084, 0.016, 'archShadow', 0, 0.012, -0.054);
    addSphere(ctx, 0.014, 6, 5, 'beaconCyan', 0, 0.036, -0.016);
    // Hanging limestone stalactite icicles inside the cave mouth arch!
    if (hi) {
      for (const sx of [-0.022, 0, 0.022]) {
        addCone(ctx, 0.005, 0.024, 5, 'travertineLt', sx, 0.082, 0.028, Math.PI, 0, 0);
      }
    }
    // Soaring emerald-capped karst limestone sugarloaf pinnacles crowning the cliff!
    addCyl(ctx, 0.026, 0.044, 0.118, hi ? 10 : 6, 'graniteLt', -0.050, 0.148, -0.014);
    addDome(ctx, 0.028, 1.35, hi ? 10 : 6, 5, 'emerald', -0.050, 0.260, -0.014);
    addCyl(ctx, 0.022, 0.036, 0.094, hi ? 10 : 6, 'granite',    0.048, 0.148, -0.018);
    addDome(ctx, 0.024, 1.30, hi ? 10 : 6, 5, 'forestDark', 0.048, 0.236, -0.018);
    addDome(ctx, 0.058, 0.55, hi ? 12 : 7, 5, 'emeraldLt',  0.000, 0.156, -0.012);
    // Fluted outcrops soften the arch silhouette and anchor the island trees.
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.038, 'granite', side * 0.083, 0.081, -0.018, 0.94, 2.1, 1.42);
      addPoly(ctx, 'icosa', 0.032, 'emerald', side * 0.086, 0.148, -0.02, 1, 0.76, 1.36);
      addPoly(ctx, 'dodeca', 0.028, 'graniteLt', side * 0.068, 0.056, 0.038, 0.96, 1.94, 0.85);
      addPoly(ctx, 'icosa', 0.032, 'olive', side * 0.082, 0.014, 0.058, 1.08, 0.36, 1.1);
      if (hi) addCone(ctx, 0.009, 0.046, 5, 'travertineLt', side * 0.03, 0.01, 0.026);
    }
    addSurf(ctx, 0, 0.012, 0.062, 0.68, 1.7);
    addTree(ctx, 'tropical', -0.086, 0.022, 0.064, 0.92);
    addTree(ctx, 'tropical',  0.084, 0.022, 0.060, 0.88);
  },

  // 14. Dramatic Sculpted Smoking Stratovolcano & Glowing Magma Caldera (Mount Etna / Vesuvius / Mayon!)
  volcano_peak(ctx, { biome, variant } = {}) {
    const hi = ctx.hi;
    const isMed = biome === 'mediterranean';
    const isTrop = biome === 'tropical' || biome === 'island';
    const isCold = biome === 'alpine' || biome === 'arctic';
    const isDesert = biome === 'desert';
    const baseMat = isTrop ? 'emerald' : (isCold ? 'snow' : (isDesert ? 'sandstone' : 'olive'));
    const skirtMat = isTrop ? 'emeraldLt' : (isCold ? 'snow' : (isDesert ? 'terracotta' : 'olive'));

    if (variant === 'caldera') {
      addCyl(ctx, 0.144, 0.15, 0.012, hi ? 24 : 12, baseMat, 0, 0, 0);
      addRelief(ctx, 'caldera', 0, 0, 0.142, 0.106, 0, 'granite', 'basalt');
      addCyl(ctx, 0.086, 0.086, 0.006, hi ? 24 : 14, 'turquoise', 0, 0.036, 0);
      addPoly(ctx, 'dodeca', 0.017, 'basalt', -0.032, 0.042, -0.014, 1.3, 0.7, 1);
      if (hi) addTorus(ctx, 0.056, 0.0014, 4, 16, 'waterFoam', 0, 0.0425, 0, HALF_PI, 0, 0.4, 1.5);
      return;
    }

    if (variant === 'quiet') {
      addCyl(ctx, 0.145, 0.15, 0.013, hi ? 24 : 14, baseMat);
      addRelief(ctx, 'cone', 0, -0.016, 0.135, 0.223, -0.24, skirtMat, 'volcanicAsh');
      addRelief(ctx, 'cone', 0.065, 0.046, 0.064, 0.093, 0.65, baseMat, 'basalt');
      for (let i = 0; i < 5; i++) {
        const a = 1.54 + i * 0.38;
        addPoly(ctx, 'icosa', 0.021, i % 2 ? 'basalt' : 'granite',
          0.112 * Math.cos(a), 0.017, 0.109 * Math.sin(a), 1.43, 0.59, 1.07, a);
      }
      return;
    }

    // 1. Biome-colored foothill terrace base
    addCyl(ctx, 0.144, 0.148, 0.012, hi ? 22 : 12, baseMat, 0, 0, 0);

    // 2. Tall sharply sculptural stratovolcano (h=0.255, rBot=0.132, rTop=0.028)
    //    in lighter warm volcanic charcoal-slate (NEVER a flat black blob!)
    const segs = hi ? 22 : 14;
    addVolcanoCone(ctx, 0.132, 0.028, 0.255, segs, 'volcanicAsh', 0, 0.010, 0);
    // Lush biome-colored lower foothill skirt hugging the volcano base
    addVolcanoCone(ctx, 0.136, 0.076, 0.088, segs, skirtMat, 0, 0.010, 0);

    // 3. Sculpted radial volcanic lava ribs / buttress ridges catching directional light from every angle
    const ribCount = hi ? 6 : 5;
    for (let i = 0; i < ribCount; i++) {
      const a = (i / ribCount) * TWO_PI + 0.28;
      const pTop = [Math.cos(a) * 0.040, 0.228, Math.sin(a) * 0.040];
      const pMid = [Math.cos(a) * 0.078, 0.132, Math.sin(a) * 0.078];
      const pBot = [Math.cos(a) * 0.118, 0.042, Math.sin(a) * 0.118];
      const ribMat = i % 2 === 0 ? 'granite' : 'volcanicAsh';
      addStrut(ctx, pTop, pMid, 0.015, 0.014, ribMat);
      addStrut(ctx, pMid, pBot, 0.021, 0.018, ribMat);
    }

    if (hi) {
      // Small scree fans mark the toes of the ridges.
      for (let i = 0; i < ribCount; i++) {
        const a = i * TWO_PI / ribCount + 0.28;
        addPoly(ctx, 'icosa', 0.014, i % 2 ? 'volcanicAsh' : 'basalt',
          0.125 * Math.cos(a), 0.02, 0.125 * Math.sin(a), 1.34, 0.7, 1, -a);
      }
    }

    // 4. Flanking parasitic cinder cone (classic Mount Etna side crater!)
    addVolcanoCone(ctx, 0.048, 0.012, 0.098, hi ? 14 : 9, 'granite', 0.068, 0.010, 0.044);
    addCyl(ctx, 0.010, 0.008, 0.008, 8, 'lavaEmber', 0.068, 0.104, 0.044);

    // 5. Biome-specific foothills (Mediterranean cypress/olive for Etna, palms for tropical, snow pines for alpine)
    if (isMed) {
      addTree(ctx, 'cypress', -0.092, 0.012,  0.062, 0.92);
      addTree(ctx, 'cypress', -0.066, 0.012,  0.094, 0.84);
      addTree(ctx, 'cypress',  0.022, 0.012,  0.106, 0.86);
      addTree(ctx, 'cypress', -0.108, 0.012, -0.024, 0.82);
      if (hi) {
        // Tiny Sicilian sunlit hillside stone house accent on Etna's olive slope
        addBox(ctx, 0.018, 0.013, 0.014, 'travertineLt', -0.042, 0.012, 0.104, 0, 0.35, 0);
        addGableRoof(ctx, 0.020, 0.016, 0.008, 'terracotta', -0.042, 0.025, 0.104, 0.35);
      }
    } else if (isTrop) {
      addTree(ctx, 'tropical', -0.086, 0.012,  0.064, 1.15);
      addTree(ctx, 'palm',     -0.042, 0.012,  0.094, 1.10);
      addTree(ctx, 'tropical',  0.024, 0.012,  0.104, 1.05);
      addTree(ctx, 'palm',     -0.104, 0.012, -0.028, 1.05);
    } else if (isCold) {
      addTree(ctx, 'snowPine', -0.088, 0.012,  0.062, 0.92);
      addTree(ctx, 'snowPine',  0.020, 0.012,  0.102, 0.86);
      addTree(ctx, 'snowPine', -0.102, 0.012, -0.024, 0.86);
    } else if (isDesert) {
      addPoly(ctx, 'dodeca', 0.018, 'terracotta', -0.088, 0.018, 0.064, 1.3, 0.6, 1.1);
      addPoly(ctx, 'icosa',  0.016, 'sandstone',   0.016, 0.016, 0.104, 1.2, 0.5, 1.2);
    } else {
      addTree(ctx, 'pine', -0.088, 0.012,  0.062, 0.92);
      addTree(ctx, 'pine',  0.018, 0.012,  0.104, 0.86);
      addTree(ctx, 'pine', -0.102, 0.012, -0.024, 0.86);
    }

    // 6. Bright glowing molten-orange caldera rim + incandescent magma core
    addTorus(ctx, 0.025, 0.0068, 5, hi ? 16 : 10, 'lavaEmber', 0, 0.264, 0, HALF_PI, 0, 0);
    addCyl(ctx, 0.022, 0.018, 0.012, hi ? 14 : 10, 'torchGold', 0, 0.256, 0);
    addCone(ctx, 0.011, 0.024, 5, 'torchGold', -0.004, 0.264, 0.004, 0.12, 0, -0.08);

    // 7. Twin cascading red-orange lava flow ribbons spilling dramatically down the upper flanks!
    const lavaAngles = [1.85, 0.92];
    const lavaStops = [
      [0.032, 0.261],
      [0.049, 0.219],
      [0.071, 0.168],
      [0.094, 0.118]
    ];
    for (let li = 0; li < lavaAngles.length; li++) {
      const a = lavaAngles[li];
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      for (let s = 0; s < lavaStops.length - 1; s++) {
        const [r0, y0] = lavaStops[s];
        const [r1, y1] = lavaStops[s + 1];
        const p0 = [ca * (r0 + 0.003), y0, sa * (r0 + 0.003)];
        const p1 = [ca * (r1 + 0.003), y1, sa * (r1 + 0.003)];
        addStrut(ctx, p0, p1, 0.0125 + s * 0.0022, 0.0085, 'lavaEmber');
        if (s < 2) {
          const g0 = [ca * (r0 + 0.0055), y0 + 0.001, sa * (r0 + 0.0055)];
          const g1 = [ca * (r1 + 0.0055), y1 + 0.001, sa * (r1 + 0.0055)];
          addStrut(ctx, g0, g1, 0.0062, 0.0055, 'torchGold');
        }
      }
    }

    // 8. Three billowing pale-grey/ivory volcanic steam & ash plume puffs floating above the summit!
    addPoly(ctx, 'dodeca', 0.022, 'graniteLt',  0.008, 0.286, -0.004, 1.15, 0.82, 1.05);
    addPoly(ctx, 'dodeca', 0.028, 'marbleWarm', 0.024, 0.308, -0.014, 1.32, 0.78, 1.12);
    addPoly(ctx, 'icosa',  0.032, 'snow',       0.046, 0.328, -0.026, 1.48, 0.72, 1.16);
    // Final lavaEmber flare so merged globe night-glow inherits vibrant molten orange-red!
    addCone(ctx, 0.012, 0.022, 5, 'lavaEmber', 0.006, 0.264, -0.003, -0.10, 0.6, 0.12);
  },

  // 15. Biome-Aware Sculptural Multi-Faceted Mountain Massif
  //     - 'arid':     Sunlit red-ochre / terracotta / sandstone desert peaks & rocky crags (NO snow, NO pine, NO chalet!)
  //     - 'tropical': Lush emerald-green granite island/jungle peaks rising from tropical vegetation (NO snow, NO chalet!)
  //     - 'snowy':    Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
  alpine_peak(ctx, { biome, country, landmark, variant = getAlpinePeakVariant({ biome, country, landmark }) } = {}) {
    if (valleyScene(ctx, variant)) return;
    const hi = ctx.hi;


    if (variant === 'highland') {
      addCyl(ctx, 0.145, 0.15, 0.013, hi ? 24 : 14, 'olive');
      addBluff(ctx, -0.024, -0.036, 0.098, 0.168, 0.21, 'granite', 'graniteLt', 'olive');
      addBluff(ctx, 0.065, 0.008, 0.063, 0.108, -0.35, 'basalt', 'granite', 'emerald');
      addBluff(ctx, -0.078, 0.027, 0.055, 0.081, 0.86, 'granite', 'graniteLt', 'olive');
      addDome(ctx, 0.062, 0.54, 10, 4, 'emerald', -0.007, 0.011, 0.063);
      return;
    }
    if (variant === 'arid') {
      // Sun-baked Saharan / Namib / Sinai sandy wadi floor + ochre strata ledges
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
      addDome(ctx, 0.072, 0.24, hi ? 12 : 7, 4, 'sandstone', -0.056, 0.010,  0.052);
      addDome(ctx, 0.064, 0.22, hi ? 12 : 7, 4, 'sandLight',  0.062, 0.010,  0.048);

      addRelief(ctx, 'arid', -0.012, -0.028, 0.098, 0.254, 0.2, 'terracotta', 'roseStone');
      addRelief(ctx, 'arid', 0.064, 0.006, 0.068, 0.158, -0.6, 'roseStone', 'sandstone', -1);
      addRelief(ctx, 'arid', -0.073, 0.018, 0.062, 0.126, 0.8, 'terracotta', 'sandstone');

      // Desert sandstone boulders scattered across the dry sandy wadi
      addPoly(ctx, 'dodeca', 0.020, 'roseStone', -0.080, 0.018,  0.068, 1.35, 0.65, 1.15);
      addPoly(ctx, 'icosa',  0.017, 'terracotta', 0.078, 0.016,  0.062, 1.25, 0.58, 1.10);
      addPoly(ctx, 'dodeca', 0.014, 'sandstone', -0.036, 0.015,  0.092, 1.20, 0.55, 1.05);

      // Sparse scrub along the dry wash.
      addPoly(ctx, 'icosa', 0.011, 'olive', -0.014, 0.015, 0.084, 1.25, 0.55, 1.15);
      addPoly(ctx, 'icosa', 0.009, 'olive',  0.004, 0.014, 0.098, 1.20, 0.50, 1.10);
      return;
    }

    if (variant === 'tropical') {
      // Lush verdant tropical island / rainforest mountain base + shallow turquoise stream cove
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'emerald', 0, 0, 0);
      addCyl(ctx, 0.050, 0.052, 0.004, hi ? 16 : 10, 'turquoise', 0.024, 0.010, 0.078);
      addDome(ctx, 0.074, 0.34, hi ? 12 : 8, 4, 'emeraldLt',  -0.062, 0.010, 0.044);
      addDome(ctx, 0.066, 0.30, hi ? 12 : 8, 4, 'forestDark',  0.066, 0.010, 0.036);

      addRelief(ctx, 'tropical', -0.012, -0.024, 0.098, 0.272, 0.16, 'granite', 'emerald');
      addRelief(ctx, 'tropical', 0.063, 0.006, 0.068, 0.194, -0.4, 'forestDark', 'emeraldLt', -1);
      addRelief(ctx, 'tropical', -0.068, 0.018, 0.064, 0.142, 0.65, 'graniteLt', 'forestDark');

      // Tropical rainforest palms & lush broadleaf canopy trees around the emerald foothills
      addTree(ctx, 'palm',     -0.078, 0.012,  0.072, 1.15);
      addTree(ctx, 'tropical', -0.040, 0.012,  0.090, 1.05);
      addTree(ctx, 'palm',      0.080, 0.012,  0.060, 1.10);
      addTree(ctx, 'tropical', -0.096, 0.012,  0.024, 0.95);
      if (hi) {
        addTree(ctx, 'tropical', 0.088, 0.012, -0.026, 0.92);
        addPoly(ctx, 'icosa', 0.009, 'coralPink', -0.018, 0.020, 0.094, 1.2, 0.7, 1.2);
      }
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.012, 0.018, 0.082);
      return;
    }

    // Default 'snowy': Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'olive', 0, 0, 0);
    addCyl(ctx, 0.056, 0.058, 0.005, hi ? 16 : 10, 'turquoise', 0.018, 0.010, 0.074);
    addTorus(ctx, 0.056, 0.0032, 4, hi ? 16 : 10, 'iceBlue', 0.018, 0.014, 0.074, HALF_PI, 0, 0);

    addRelief(ctx, 'snowy', -0.012, -0.026, 0.102, 0.306, 0.18, 'granite', 'snow');
    addRelief(ctx, 'snowy', 0.064, 0.008, 0.068, 0.207, -0.5, 'basalt', 'snow', -1);
    addRelief(ctx, 'snowy', -0.072, 0.018, 0.064, 0.165, 0.62, 'graniteLt', 'snow', -1);

    // Sculpted glacial ice tongue winding down the saddle into the turquoise tarn
    addBox(ctx, 0.024, 0.014, 0.068, 'iceBlue', 0.024, 0.026, 0.034, 0.42, -0.18, 0);

    for (const [x, z, r] of [[-0.038, 0.068, 0.019], [0.06, 0.08, 0.016], [0.054, 0.106, 0.011]]) {
      addPoly(ctx, 'dodeca', r, 'graniteLt', x, 0.017, z, 1, 0.65, 1.24);
    }
    if (hi) addSurf(ctx, 0.018, 0.074, 0.042, 0.98, 1.2);

    // Alpine snow-dusted foothill pines + cozy timber mountain chalet refuge
    addTree(ctx, 'snowPine', -0.076, 0.012,  0.074, 0.95);
    addTree(ctx, 'pine',     -0.046, 0.012,  0.094, 0.88);
    addTree(ctx, 'snowPine',  0.080, 0.012,  0.062, 0.90);
    if (hi) {
      addTree(ctx, 'pine',   -0.094, 0.012,  0.032, 0.82);
    }
    // Timber alpine refuge cabin beside the glacial tarn
    addBox(ctx, 0.022, 0.014, 0.018, 'woodWarm',    -0.024, 0.012, 0.084);
    addGableRoof(ctx, 0.026, 0.022, 0.012, 'slateRoof', -0.024, 0.026, 0.084, 0);
    addBox(ctx, 0.010, 0.008, 0.020, 'windowAmber', -0.024, 0.016, 0.084);
  },

  coastal_dunes(ctx, { variant = 'baltic' } = {}) {
    const lagoon = variant === 'lagoon';
    const fog = variant === 'fog';
    const pacific = variant === 'pacific';
    const baltic = variant === 'baltic';
    const light = lagoon ? 'saltCrust' : fog ? 'sandstone' : 'sandLight';
    const shade = lagoon ? 'marbleWarm' : fog ? 'adobe' : 'ochrePlaza';
    addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 26 : 14, lagoon ? 'travertineLt' : 'oceanDeep');
    if (lagoon) {
      for (const [x, z, r] of [[-0.03, 0.077, 0.074], [0.046, 0.004, 0.078], [-0.052, -0.06, 0.065]]) {
        addCyl(ctx, r, r, 0.003, 12, 'turquoise', x, 0.011, z, 0, 0.22).scale.z = 0.47;
        addCyl(ctx, r * 0.8, r * 0.8, 0.002, 10, 'saltMirror', x, 0.013, z, 0, 0.22).scale.z = 0.34;
      }
      addDune(ctx, 0.028, 0.097, 0.072, 0.032, 0.028, 0.32, light);
    } else {
      addCyl(ctx, 0.131, 0.135, 0.005, 16, pacific ? 'turquoise' : 'verdigris', 0, 0.008, 0).scale.z = 0.76;
      addCyl(ctx, 0.126, 0.13, 0.006, 16, light, 0, 0.008, -0.012, 0, 0.14).scale.z = 0.72;
      addSurf(ctx, 0, -0.047, 0.14, 0.86, 1.38);
      addSurf(ctx, 0.026, 0.008, 0.108, 1.32, 0.84);
    }
    addDune(ctx, -0.005, -0.067, 0.102, baltic ? 0.074 : 0.081, 0.062, -0.14, shade);
    addDune(ctx, -0.016, -0.023, 0.116, fog ? 0.151 : baltic ? 0.056 : 0.112, 0.074, 0.24, light);
    addDune(ctx, 0.045, 0.03, 0.084, baltic ? 0.037 : 0.065, 0.044, 0.34, shade);
    addDune(ctx, -0.052, 0.043, 0.074, 0.049, 0.039, 0.18, light);
    if (fog) {
      // Low sea fog trailing inland above the surf and black rock skerries.
      for (const [x, y, z] of [[-0.048, 0.046, 0.08], [0.014, 0.041, 0.086], [0.058, 0.033, 0.07]]) {
        addPoly(ctx, 'icosa', 0.022, 'waterFoam', x, y, z, 2.54, 0.32, 0.84);
        addPoly(ctx, 'icosa', 0.014, 'basalt', x, 0.014, z + 0.022, 1.32, 0.66, 0.86);
      }
    } else if (baltic) {
      // A belt of wind-pruned Scots pine along the sheltered lagoon shore.
      for (const sign of [-1, 1]) {
        for (let i = 0; i < (ctx.hi ? 12 : 6); i++) {
          const t = i / (ctx.hi ? 11 : 5);
          const x = sign * (0.111 - 0.073 * t);
          const z = 0.008 + 0.064 * Math.sin(t * 1.52) + 0.005 * Math.sin(17 * i);
          const size = 0.40 + 0.16 * Math.cos(i * 8 + sign) + 0.16 * (1 - t);
          addPoly(ctx, 'icosa', 0.014, i % 2 ? 'olive' : 'emerald', x, 0.016, z, 1.46, 0.65, 1);
          addTree(ctx, 'pine', x, 0.021, z, size);
        }
      }
      if (ctx.hi) for (let i = 0; i < 16; i++) {
        const x = Math.sin(i * 13) * 0.088;
        const z = 0.073 - x * x * 3.5;
        for (let j = -1; j <= 1; j++) {
          addStrut(ctx, [x, 0.013, z], [x + j * 0.004, 0.023 + 0.003 * Math.sin(i + j), z + 0.002],
            0.0011, 0.0011, 'steppeGrass');
        }
      }
    } else if (!lagoon) {
      const trees = [[-0.091, 0.014, 1.24], [-0.069, 0.036, 1.05], [0.084, 0.012, 1.1],
        [0.065, 0.032, 0.85], [-0.046, 0.053, 0.88], [0.098, -0.014, 0.78]];
      for (const [x, z, scale] of trees.slice(0, ctx.hi ? 6 : 4)) {
        addPoly(ctx, 'icosa', 0.022, pacific ? 'emerald' : 'olive', x, 0.02, z, 1.36, 0.68, 1);
        addTree(ctx, 'palm', x, 0.03, z, scale);
      }
    }
    addSphere(ctx, 0.0045, 5, 4, 'beaconCyan', 0.01, 0.016, lagoon ? 0.07 : 0.106);
  },

  coral_atoll(ctx, { variant } = {}) {
    if (reefScene(ctx, variant)) return;
    addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 26 : 14, 'oceanDeep');
    addCyl(ctx, 0.127, 0.134, 0.004, ctx.hi ? 24 : 14, 'turquoise', 0, 0.01, 0);
    if (variant === 'majuro') {
      // Low library and museum by the lagoon with a shaded public veranda.
      addBox(ctx, 0.214, 0.012, 0.064, 'sandLight', 0, 0.011, -0.055);
      addBox(ctx, 0.125, 0.043, 0.045, 'whitewash', 0, 0.023, -0.057);
      addGableRoof(ctx, 0.14, 0.069, 0.019, 'terracottaDk', 0, 0.066, -0.053);
      for (let i = -3; i <= 3; i++) {
        addBox(ctx, 0.012, i ? 0.015 : 0.028, 0.002, i ? 'slateBlue' : 'woodDark', i * 0.017, i ? 0.041 : 0.023, -0.034);
        addBox(ctx, 0.003, 0.043, 0.003, 'marble', i * 0.02, 0.023, -0.023);
      }
      addBox(ctx, 0.132, 0.006, 0.018, 'travertine', 0, 0.017, -0.025);
      for (let i = 0; i < 9; i++) {
        const a = i * 0.37;
        addPoly(ctx, 'dodeca', 0.028, 'sandLight', Math.cos(a) * 0.112, 0.014, Math.sin(a) * 0.09 - 0.009, 0.55, 0.24, 1.03, -a);
      }
      for (const x of [-0.09, 0.084, 0.103]) addTree(ctx, 'palm', x, 0.022, -0.048, x < 0 ? 1.46 : 1.07);
      for (const x of [-0.037, -0.026]) addPoly(ctx, 'dodeca', 0.008, 'woodDark', x, 0.015, 0.037, 0.5, 0.5, 3.1);
      addSurf(ctx, 0, 0, 0.128, 0.44, 2.31);
      return;
    }
    if (variant === 'beach') {
      addCyl(ctx, 0.095, 0.103, 0.009, 15, 'sandLight', 0, 0.011, -0.042).scale.x = 1.27;
      addDome(ctx, 0.08, 0.48, 12, 4, 'olive', -0.024, 0.016, -0.059);
      for (const side of [-1, 1]) {
        addTree(ctx, 'palm', side * 0.057, 0.019, -0.003, 1.46 + side * 0.25);
        addPoly(ctx, 'dodeca', 0.027, 'graniteLt', side * 0.094, 0.023, 0.003, 1.16, 1.51, 1.26);
        addPoly(ctx, 'icosa', 0.017, 'granite', side * 0.113, 0.018, 0.032, 1.2, 0.9, 1);
        addSurf(ctx, 0, -0.042, 0.104 + 0.006 * side, 0.68, 1.8);
      }
      return;
    }
    if (variant === 'blue_hole') {
      addCyl(ctx, 0.073, 0.076, 0.003, ctx.hi ? 24 : 12, 'oceanDeep', 0, 0.013, 0.01);
      addCyl(ctx, 0.056, 0.06, 0.003, ctx.hi ? 24 : 12, 'pitchTar', 0, 0.016, 0.01);
    } else {
      addCyl(ctx, 0.071, 0.075, 0.003, 12, 'saltMirror', 0, 0.012, 0.01).scale.z = 0.8;
    }
    // Broken sandy reef enclosing an open lagoon with a pass to the southeast.
    for (let i = 0; i < 10; i++) {
      const a = i * 0.49 + 1.45;
      const x = Math.cos(a) * 0.099;
      const z = Math.sin(a) * 0.095;
      addPoly(ctx, 'dodeca', 0.034, 'sandLight', x, 0.015, z, 0.75, 0.32, 1.29, -a);
      if (i >= 3 && i <= 8) {
        addPoly(ctx, 'icosa', 0.03, i % 2 ? 'emerald' : 'olive', x, 0.024, z, 0.7, 0.54, 1.25, -a);
      }
    }
    addSurf(ctx, 0, 0, 0.129, 1.7, 2.18);
    addSurf(ctx, 0, 0, 0.132, 4.22, 1.86);
    addTree(ctx, 'palm', -0.076, 0.028, -0.052, 1.68);
    addTree(ctx, 'palm', -0.031, 0.029, -0.086, 1.38);
    addTree(ctx, 'palm', 0.05, 0.028, -0.079, 1.18);
    for (const [x, z] of [[0.081, 0.047], [-0.06, 0.061], [0.049, 0.088]]) {
      // Overlapping plates of reef break the surface at low tide.
      for (let i = 0; i < (ctx.hi ? 8 : 4); i++) {
        const a = i * 2.4, r = 0.004 * Math.sqrt(i);
        addPoly(ctx, 'dodeca', 0.008, i % 3 ? 'pastelCoral' : 'coralPink',
          x + Math.sin(a) * r, 0.016 + 0.0009 * i, z + Math.cos(a) * r, 1.18, 0.28, 0.9, a);
      }
    }
    if (variant !== 'blue_hole') addSphere(ctx, 0.006, 5, 4, 'beaconCyan', 0.024, 0.016, 0.034);
  },

  waterfall_canyon(ctx, { variant, biome } = {}) {
    const dry = biome === 'desert';
    const warm = ['island', 'tropical', 'savanna'].includes(biome);
    const bare = dry || biome === 'arctic' || biome === 'polar';
    const cap = dry ? 'sandLight' : warm ? 'emerald' : bare ? 'basalt' : 'olive';
    const gorge = variant === 'gorge';
    addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 24 : 14, 'turquoise');
    // Staggered spurs pinch the channel on alternating sides.
    for (const side of [-1, 1]) {
      const left = side < 0;
      const heights = left ? [0.215, 0.137, 0.057] : [0.188, 0.154, 0.078];
      if (gorge) for (let i = 0; i < heights.length; i++) heights[i] *= dry ? 0.81 : 0.65;
      const banks = [[side * 0.066 + (gorge ? 0.01 : 0), -0.052, 0.058],
        [side * 0.076 - (gorge ? 0.012 : 0), 0.014, 0.062],
        [side * 0.064 + (gorge ? 0.014 : 0), 0.072, 0.046]];
      banks.forEach(([x, z, r], i) => {
        addBluff(ctx, x, z, r, heights[i], side * (0.23 + i * 0.34),
          dry ? 'roseStone' : 'granite', dry ? 'sandstone' : 'graniteLt', cap);
        if (i < 2) {
          addBluff(ctx, side * 0.086, z + 0.025, 0.054, heights[i] * 0.78, side * (0.13 + 0.23 * i),
            dry ? 'adobe' : 'basalt', dry ? 'sandstone' : 'granite', cap);
        }
        if (!bare && (i === 0 || (ctx.hi && i === 1))) {
          addTree(ctx, warm ? 'tropical' : 'pine', x, heights[i] * 0.97 + 0.009, z, 0.71 - i * 0.2);
        }
        addPoly(ctx, 'icosa', 0.021, dry ? 'adobe' : 'basalt', x * 0.7, 0.022, z + 0.023, 1, 0.91, 1.3);
      });
    }
    if (gorge) {
      for (const [x, z, yaw] of [[0.006, -0.086, -0.08], [-0.005, -0.025, -0.28],
        [-0.002, 0.033, 0.38], [0.013, 0.094, 0.08]]) {
        addCyl(ctx, 0.013, 0.014, 0.002, 10, 'oceanDeep', x, 0.013, z, 0, yaw).scale.z = 3.12;
        if (ctx.hi) addBox(ctx, 0.002, 0.0015, 0.024, 'waterFoam', x + 0.006, 0.015, z, 0, yaw);
      }
    } else {
      addBluff(ctx, 0, -0.053, 0.075, 0.208, 0, 'basalt', 'granite', cap);
      addBox(ctx, 0.054, 0.035, 0.088, 'turquoise', 0, 0.187, -0.042);
      // Separate streams roll over the lip, then flare into the plunge pool.
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.011;
        const z = 0.014 - i * i * 0.001;
        const mat = i % 2 ? 'iceBlue' : 'waterFoam';
        addStrut(ctx, [x, 0.218, 0], [x, 0.202, z], 0.012, 0.012, mat);
        addStrut(ctx, [x, 0.206, z], [x * 1.32, 0.02, z + 0.02], 0.012, 0.014, mat);
        addPoly(ctx, 'icosa', 0.016, 'waterFoam', x * 1.38, 0.022, z + 0.028, 1, 0.7 + 0.25 * Math.cos(i * 3), 1.34);
        if (ctx.hi) addSphere(ctx, 0.0035, 5, 4, 'saltMirror', x * 1.6, 0.04 + 0.01 * Math.sin(i), 0.052);
      }
      addSurf(ctx, 0, 0.028, 0.055, 0.52, 2.1);
    }
    addSphere(ctx, 0.005, 6, 4, 'beaconCyan', 0.012, 0.016, 0.096);
  },

  desert_arch_dunes(ctx, { variant } = {}) {
    addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 22 : 12, 'sandLight');
    addDune(ctx, -0.014, -0.07, 0.1, 0.064, 0.055, -0.18, 'sandstone');
    if (variant === 'oasis') {
      addDune(ctx, 0.07, -0.014, 0.079, 0.117, 0.058, 0.84, 'ochrePlaza');
      addDune(ctx, -0.077, -0.025, 0.069, 0.088, 0.042, -0.74, 'adobe');
      addCyl(ctx, 0.081, 0.085, 0.004, 15, 'turquoise', -0.012, 0.014, 0.05, 0, -0.28).scale.z = 0.56;
      addCyl(ctx, 0.063, 0.066, 0.002, 13, 'oceanDeep', -0.012, 0.018, 0.05, 0, -0.28).scale.z = 0.47;
      for (const [x, z, scale] of [[0.065, 0.043, 1.22], [0.076, 0.082, 0.86], [-0.08, 0.006, 1.04]]) {
        addTree(ctx, 'palm', x, 0.013, z, scale);
      }
      return;
    }
    addDune(ctx, 0.022, 0.062, 0.108, 0.048, 0.064, 0.32, 'ochrePlaza');
    if (variant === 'sand_sea') {
      addDune(ctx, 0.012, -0.009, 0.124, 0.131, 0.076, 0.26, 'adobe');
      addDune(ctx, -0.059, 0.036, 0.081, 0.074, 0.057, -0.62, 'sandstone');
      addDune(ctx, 0.036, 0.096, 0.069, 0.03, 0.034, 0.25, 'sandLight');
      return;
    }
    addDune(ctx, -0.046, 0.082, 0.074, 0.034, 0.036, -0.12, 'sandLight');
    for (const side of [-1, 1]) {
      addBluff(ctx, side * 0.068, -0.016, 0.049, side < 0 ? 0.184 : 0.157, side * 0.26,
        'roseStone', 'adobe', 'terracotta');
      addPoly(ctx, 'dodeca', 0.032, 'terracotta', side * 0.088, 0.046, 0.01, 0.85, 1.42, 1.15);
      if (ctx.hi) addPoly(ctx, 'icosa', 0.018, 'adobe', side * 0.102, 0.018, 0.04, 1.25, 0.7, 1);
    }
    if (variant === 'badlands') {
      addBluff(ctx, 0, -0.055, 0.055, 0.11, 0.13, 'adobe', 'limestone', 'roseStone');
      addBluff(ctx, -0.04, 0.039, 0.032, 0.094, 0.27, 'roseStone', 'adobe', 'sandstone');
      return;
    }
    addTorus(ctx, 0.064, 0.023, 7, ctx.hi ? 15 : 9, 'terracotta', 0, 0.158, -0.016, 0, 0, 0, Math.PI);
    addPoly(ctx, 'dodeca', 0.032, 'roseStone', -0.023, 0.229, -0.016, 1.48, 0.7, 0.88);
  },

  baobab_savanna(ctx, { variant } = {}) {
    if (variant === 'grassland' || variant === 'dry_scrub') {
      const dry = variant === 'dry_scrub';
      addCyl(ctx, 0.144, 0.15, 0.013, ctx.hi ? 24 : 14, dry ? 'sandLight' : 'savannaGrass');
      addDome(ctx, 0.076, 0.42, 10, 4, dry ? 'sandstone' : 'olive', -0.031, 0.012, -0.059);
      addDome(ctx, 0.05, 0.39, 9, 4, dry ? 'adobe' : 'steppeGrass', 0.06, 0.012, -0.047);
      addTree(ctx, 'acacia', -0.04, 0.014, 0.017, dry ? 1.6 : 2.44);
      addTree(ctx, 'acacia', 0.073, 0.015, -0.006, 1.29);
      if (!dry) addCyl(ctx, 0.06, 0.061, 0.002, 11, 'turquoise', 0.03, 0.013, 0.077).scale.z = 0.45;
      for (let i = 0; i < 10; i++) {
        addPoly(ctx, 'icosa', 0.012, i % 2 ? 'olive' : 'steppeGrass', 0.113 * Math.cos(i * 2.4),
          0.015, 0.113 * Math.sin(i * 2.4), 1.24, 0.6, 0.89);
      }
      return;
    }
    addCyl(ctx, 0.144, 0.15, 0.014, ctx.hi ? 22 : 12, 'savannaGrass');
    addCyl(ctx, 0.058, 0.063, 0.005, 12, 'sandLight', 0.048, 0.011, 0.062, 0, 0.25).scale.z = 0.68;
    addCyl(ctx, 0.049, 0.052, 0.004, 12, 'turquoise', 0.048, 0.014, 0.062, 0, 0.25).scale.z = 0.64;
    const x = -0.024, z = -0.016;
    // Flared roots, swollen trunk and narrow neck with radiating forked limbs.
    addCyl(ctx, 0.042, 0.052, 0.038, 9, 'adobe', x, 0.013, z);
    addCyl(ctx, 0.038, 0.042, 0.082, 9, 'adobe', x, 0.051, z);
    addCyl(ctx, 0.024, 0.038, 0.046, 9, 'adobe', x, 0.133, z);
    for (let i = 0; i < 7; i++) {
      const a = i * TWO_PI / 7 + 0.13;
      const point = (r, y, angle = a) => [x + Math.cos(angle) * r, y, z + Math.sin(angle) * r];
      const elbow = point(0.053, 0.191 + 0.014 * Math.sin(4 * a));
      const tip = point(0.072, 0.24 + 0.016 * Math.cos(3 * a), a + 0.12);
      addStrut(ctx, point(0.032, 0.074), point(0.064, 0.018), 0.016, 0.015, 'adobe');
      addStrut(ctx, point(0.01, 0.156), elbow, 0.022, 0.021, 'woodWarm');
      addStrut(ctx, elbow, tip, 0.013, 0.013, 'woodWarm');
      addPoly(ctx, 'dodeca', 0.03, i % 2 ? 'olive' : 'emerald', ...tip, 1.22, 0.52, 1.02, a);
      if (ctx.hi) {
        const fork = point(0.05, tip[1] + 0.01, a - 0.32);
        addStrut(ctx, elbow, fork, 0.008, 0.008, 'woodWarm');
        addPoly(ctx, 'icosa', 0.021, 'olive', ...fork, 1.34, 0.6, 1);
      }
    }
    addTree(ctx, 'acacia', 0.068, 0.014, -0.048, 1.48);
    addTree(ctx, 'acacia', -0.084, 0.014, 0.048, 0.92);
    for (const [px, pz] of [[-0.048, 0.072], [0.092, 0.019], [0.012, 0.102]]) {
      addPoly(ctx, 'icosa', 0.014, 'olive', px, 0.017, pz, 1.3, 0.64, 1);
      if (ctx.hi) addCone(ctx, 0.005, 0.028, 4, 'steppeGrass', px + 0.014, 0.014, pz, -0.24);
    }
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', -0.066, 0.022, 0.068);
  },

  rainforest_canopy(ctx, { variant } = {}) {
    if (forestScene(ctx, variant)) return;
    const hi = ctx.hi;
    // Rolling mossy banks shared by both forest types.
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'forestDark', 0, 0, 0);
    addDome(ctx, 0.082, 0.56, hi ? 12 : 8, 5, 'forestDark', -0.054, 0.008, -0.042);
    addDome(ctx, 0.076, 0.52, hi ? 12 : 8, 5, 'emerald',     0.062, 0.008, -0.034);
    addDome(ctx, 0.064, 0.30, hi ? 10 : 7, 4, 'olive',      -0.058, 0.008,  0.052);
    addDome(ctx, 0.058, 0.28, hi ? 10 : 7, 4, 'forestDark',  0.066, 0.008,  0.048);

    // Shimmering winding turquoise river + mini hillside cascade glint
    addBox(ctx, 0.030, 0.0055, 0.084, 'turquoise',  0.008, 0.010, -0.056, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.0055, 0.082, 'turquoise',  0.014, 0.010,  0.014, 0,  0.28, 0);
    addBox(ctx, 0.038, 0.0055, 0.072, 'turquoise',  0.006, 0.010,  0.082, 0, -0.22, 0);
    addBox(ctx, 0.018, 0.022,  0.012, 'waterFoam',  0.002, 0.014, -0.068, 0.35, -0.10, 0);
    addPoly(ctx, 'icosa', 0.015, 'waterFoam', 0.006, 0.016, -0.052, 1.35, 0.40, 1.15);

    // A wider mouth and moss-covered stream boulders below the canopy.
    addCyl(ctx, 0.026, 0.028, 0.005, 10, 'turquoise', 0, 0.011, 0.11).scale.z = 1.26;
    for (const [x, z, r] of [[-0.03, 0.098, 0.014], [0.032, 0.074, 0.018], [0.025, 0.112, 0.009]]) {
      addPoly(ctx, 'dodeca', r, 'granite', x, 0.018, z, 1.12, 0.74, 1.14);
      if (hi) addPoly(ctx, 'icosa', r, 'olive', x, 0.018 + r * 0.58, z, 0.94, 0.34, 1);
    }
    if (variant === 'temperate') {
      // Narrow, tiered conifers rise above a mixed deciduous understory.
      for (const [x, z, h] of [[-0.052, -0.036, 0.28], [0.034, -0.068, 0.246],
        [0.079, 0.002, 0.196], [-0.084, 0.034, 0.168], [-0.009, -0.088, 0.184],
        [-0.036, 0.023, 0.21], [0.052, 0.055, 0.135]]) {
        addCyl(ctx, 0.005, h * 0.058, h * 0.7, 6, 'woodDark', x, 0.012, z);
        for (let i = 0; i < 3; i++) {
          addCone(ctx, h * (0.2 - i * 0.037), h * 0.4, hi ? 9 : 6,
            i === 2 ? 'emerald' : 'forestDark', x, 0.012 + h * (0.26 + i * 0.17), z, 0, i * 0.58);
        }
      }
      for (const [x, z] of [[-0.103, -0.028], [-0.064, 0.074], [0.1, 0.042], [0.078, -0.066]]) {
        addTree(ctx, 'deciduous', x, 0.018, z, 1.54);
        if (hi) addTree(ctx, 'pine', x * 0.76, 0.018, z + 0.024, 0.92);
      }
      addStrut(ctx, [-0.088, 0.032, 0.078], [-0.018, 0.021, 0.086], 0.012, 0.014, 'woodWarm');
      addSphere(ctx, 0.005, 6, 4, 'beaconCyan', 0.009, 0.017, 0.084);
      return;
    }

    // 2. Three towering emergent kapok / mahogany canopy giants with flared buttress trunks
    //    and wide overlapping layered umbrella crowns (y = 0.19 .. 0.26!)
    // Giant 1 (Hero center-left kapok giant)
    addCyl(ctx, 0.014, 0.028, 0.186, hi ? 10 : 7, 'woodWarm', -0.024, 0.012, -0.024);
    for (let b = 0; b < 3; b++) {
      const ba = b * (TWO_PI / 3) + 0.4;
      addStrut(
        ctx,
        [-0.024 + Math.cos(ba) * 0.012, 0.068, -0.024 + Math.sin(ba) * 0.012],
        [-0.024 + Math.cos(ba) * 0.036, 0.012, -0.024 + Math.sin(ba) * 0.036],
        0.010, 0.010, 'woodDark'
      );
    }
    addPoly(ctx, 'dodeca', 0.068, 'emerald',    -0.024, 0.214, -0.024, 1.48, 0.54, 1.38);
    addPoly(ctx, 'icosa',  0.054, 'emeraldLt',  -0.044, 0.232, -0.010, 1.34, 0.48, 1.26);
    addPoly(ctx, 'icosa',  0.048, 'forestDark',  0.006, 0.224, -0.038, 1.28, 0.50, 1.22);

    // Giant 2 (Right-mid mahogany emergent giant)
    addCyl(ctx, 0.012, 0.023, 0.156, hi ? 9 : 7, 'woodWarm', 0.058, 0.012, -0.020);
    addPoly(ctx, 'dodeca', 0.058, 'emeraldLt',  0.058, 0.182, -0.020, 1.40, 0.56, 1.32);
    addPoly(ctx, 'icosa',  0.044, 'emerald',    0.042, 0.198, -0.006, 1.25, 0.50, 1.20);

    // Giant 3 (Left-front rainforest canopy giant)
    addCyl(ctx, 0.011, 0.020, 0.128, hi ? 8 : 6, 'woodDark', -0.072, 0.012, 0.022);
    addPoly(ctx, 'dodeca', 0.052, 'forestDark', -0.072, 0.152, 0.022, 1.38, 0.58, 1.30);
    addPoly(ctx, 'icosa',  0.038, 'emerald',    -0.056, 0.166, 0.036, 1.22, 0.52, 1.18);

    // 3. Nine tightly packed mid-story & understory broadleaf jungle crowns clustering densely
    //    around the entire mound (r = 0.04 .. 0.118) so it reads truly lush & impenetrable!
    const midCrowns = [
      [-0.094, 0.012, -0.034, 0.088, 0.042, 'emerald'],
      [-0.038, 0.012, -0.088, 0.096, 0.044, 'forestDark'],
      [ 0.032, 0.012, -0.086, 0.092, 0.040, 'olive'],
      [ 0.102, 0.012, -0.036, 0.084, 0.040, 'forestDark'],
      [ 0.092, 0.012,  0.036, 0.080, 0.042, 'emerald'],
      [ 0.054, 0.012,  0.084, 0.068, 0.036, 'emeraldLt'],
      [-0.048, 0.012,  0.088, 0.072, 0.038, 'emeraldLt'],
      [-0.104, 0.012,  0.044, 0.070, 0.036, 'olive'],
      [ 0.018, 0.012,  0.036, 0.096, 0.042, 'emerald']
    ];
    for (let i = 0; i < midCrowns.length; i++) {
      const [tx, ty, tz, th, cr, cm] = midCrowns[i];
      addCyl(ctx, 0.006, 0.010, th, 5, i % 2 === 0 ? 'woodDark' : 'woodWarm', tx, ty, tz);
      addPoly(ctx, i % 2 === 0 ? 'icosa' : 'dodeca', cr, cm, tx, ty + th + cr * 0.22, tz, 1.28, 0.68, 1.22, i * 0.5);
    }

    // Graceful rainforest palms leaning over the winding turquoise riverbanks
    addTree(ctx, 'palm', -0.014, 0.012,  0.078, 1.25);
    addTree(ctx, 'palm',  0.044, 0.012,  0.046, 1.15);

    // 4. Tiny vibrant rainforest flower accents + glowing riverbank/canopy accents
    addPoly(ctx, 'icosa', 0.0095, 'coralPink',  -0.030, 0.024,  0.094, 1.2, 0.7, 1.2);
    addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza',  0.036, 0.022,  0.088, 1.2, 0.7, 1.2);
    if (hi) {
      addPoly(ctx, 'icosa', 0.0090, 'coralPink',  0.068, 0.094,  0.036, 1.2, 0.7, 1.2);
      addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza', -0.068, 0.096,  0.042, 1.2, 0.7, 1.2);
    }
    // Subtle shimmering river glint & warm canopy firefly lantern (seated cleanly — never floating!)
    addSphere(ctx, 0.0070, 6, 4, 'beaconCyan',  0.010, 0.016, 0.082);
    addSphere(ctx, 0.0065, 6, 4, 'torchGold',  -0.028, 0.146, 0.016);
  },

  // 22. Coastal Lighthouse & Headland
  coastal_lighthouse(ctx, { variant } = {}) {
    if (variant === 'cliffs') {
      addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 26 : 14, 'oceanDeep');
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.045, z = -0.039 + i * i * 0.013;
        addBluff(ctx, x, z, 0.061, 0.131 - i * 0.021, i * 0.38, 'granite', 'limestone', 'olive');
        addPoly(ctx, 'icosa', 0.017, 'basalt', x, 0.016, z + 0.057, 1.38, 1.36, 1);
        addSurf(ctx, x, z + 0.057, 0.021, 0.25, 2.38);
      }
      return;
    }
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 14, 'oceanDeep', 0, 0, 0);
    addVolcanoCone(ctx, 0.116, 0.072, 0.056, hi ? 14 : 9, 'granite', 0, 0.012, 0);
    addCyl(ctx, 0.074, 0.083, 0.012, 11, 'olive', 0, 0.056, 0);
    for (let i = 0; i < 9; i++) {
      const a = i * TWO_PI / 9;
      const r = 0.094 + 0.009 * Math.sin(4 * a);
      addPoly(ctx, 'dodeca', 0.026, i % 2 ? 'basalt' : 'graniteLt',
        r * Math.cos(a), 0.026, r * Math.sin(a), 1.08, 0.82 + 0.21 * Math.sin(a * 3), 1.44, -a);
    }
    addSurf(ctx, 0, 0, 0.128, 0.22, 1.88);
    addSurf(ctx, 0, 0, 0.124, 2.56, 1.36);
    const lSegs = hi ? 14 : 10;
    addCyl(ctx, 0.030, 0.038, 0.058, lSegs, 'whitewash', -0.014, 0.062, -0.006);
    addCyl(ctx, 0.025, 0.030, 0.052, lSegs, 'vermilion', -0.014, 0.120, -0.006);
    addCyl(ctx, 0.020, 0.025, 0.052, lSegs, 'whitewash', -0.014, 0.172, -0.006);
    addCyl(ctx, 0.030, 0.030, 0.009, lSegs, 'ironDark',  -0.014, 0.224, -0.006);
    addCyl(ctx, 0.020, 0.020, 0.030, lSegs, 'torchGold', -0.014, 0.233, -0.006);
    addTorus(ctx, 0.029, 0.0018, 4, lSegs, 'ironDark', -0.014, 0.244, -0.006, HALF_PI);
    for (let i = 0; i < (hi ? 8 : 4); i++) {
      const a = i * TWO_PI / (hi ? 8 : 4);
      addCyl(ctx, 0.0016, 0.0016, 0.014, 4, 'ironDark',
        -0.014 + Math.cos(a) * 0.028, 0.23, -0.006 + Math.sin(a) * 0.028);
      if (hi) addCyl(ctx, 0.0015, 0.0015, 0.03, 4, 'ironDark',
        -0.014 + Math.cos(a) * 0.02, 0.233, -0.006 + Math.sin(a) * 0.02);
    }
    addBox(ctx, 0.013, 0.026, 0.009, 'woodDark', -0.014, 0.068, 0.03);
    addBox(ctx, 0.01, 0.014, 0.008, 'windowAmber', -0.014, 0.185, 0.017);
    addCone(ctx, 0.025, 0.038, lSegs, 'vermilion', -0.014, 0.263, -0.006);
    addBox(ctx, 0.056, 0.034, 0.042, 'whitewash', 0.040, 0.062, 0.016);
    addGableRoof(ctx, 0.060, 0.046, 0.022, 'terracotta', 0.040, 0.096, 0.016, 0);
    addBox(ctx, 0.018, 0.014, 0.044, 'windowAmber', 0.040, 0.070, 0.016);
  },

  // --- 4 BRAND-NEW v18 SPECIALIZED ARCHETYPES ---

  // 23. Sunlit Agricultural, Vineyard, Rice & Tulip Terraces (Battir, Tokaj, Alto Douro, Banaue, Jatiluwih, Keukenhof!)
  terraced_hills(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getTerracedHillsVariant({ biome, country, landmark });
    const segs = hi ? 22 : 12;

    if (variant === 'tulip') {
      // Sunlit Dutch polder meadow + canal + geometric blooming tulip color ribbons + brick garden cottage!
      addCyl(ctx, 0.144, 0.150, 0.012, segs, 'emerald', 0, 0, 0);
      // Shimmering Dutch garden canal cutting neatly across the front-left corner
      addBox(ctx, 0.175, 0.0045, 0.024, 'turquoise', -0.020, 0.010, 0.076, 0, -0.22, 0);
      // Charming arched timber garden footbridge spanning the canal
      addBox(ctx, 0.026, 0.006, 0.036, 'woodWarm', -0.016, 0.016, 0.076, 0, -0.22, 0);
      addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.026, 0.018, 0.076, 0, -0.22, 0);
      addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.006, 0.018, 0.076, 0, -0.22, 0);

      // 6 vibrant geometric tulip flower ribbon beds rising softly toward the back garden!
      const tulipRows = [
        { z:  0.044, w: 0.214, h: 0.014, mat: 'vermilion' },
        { z:  0.020, w: 0.226, h: 0.016, mat: 'gold' },
        { z: -0.004, w: 0.224, h: 0.018, mat: 'coralPink' },
        { z: -0.028, w: 0.212, h: 0.020, mat: 'violetBloom' },
        { z: -0.052, w: 0.188, h: 0.022, mat: 'pastelCoral' },
        { z: -0.076, w: 0.148, h: 0.024, mat: 'whitewash' }
      ];
      for (const row of tulipRows) {
        addBox(ctx, row.w, row.h * 0.55, 0.017, 'emeraldLt', 0, 0.012, row.z);
        addBox(ctx, row.w * 0.96, row.h * 0.55, 0.013, row.mat, 0, 0.012 + row.h * 0.50, row.z);
      }

      if (hi) {
        for (const row of tulipRows) {
          for (const side of [-1, 1]) {
            addBox(ctx, 0.004, row.h + 0.001, 0.014, 'emerald', side * row.w * 0.28, 0.012, row.z);
          }
        }
      }

      // Charming Dutch brick & terracotta garden pavilion overlooking the blooming fields
      addBox(ctx, 0.052, 0.044, 0.038, 'brick', 0.054, 0.014, -0.066, 0, -0.24, 0);
      addGableRoof(ctx, 0.058, 0.044, 0.026, 'terracotta', 0.054, 0.058, -0.066, -0.24);
      addBox(ctx, 0.032, 0.016, 0.041, 'windowAmber', 0.054, 0.030, -0.066, 0, -0.24, 0);
      addTree(ctx, 'deciduous', -0.088, 0.012, -0.058, 0.95);
      addTree(ctx, 'cypress',    0.104, 0.012, -0.028, 0.90);
      addTree(ctx, 'deciduous', -0.098, 0.012,  0.018, 0.82);
      addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0.022, 0.024, 0.070);
      return;
    }

    if (variant === 'rice') {
      // Sculpted Asian amphitheater rice terraces with stepped stone walls & glistening flooded paddy water pools!
      addCyl(ctx, 0.144, 0.150, 0.012, segs, 'forestDark', 0, 0, 0);
      // 5 ascending semicircular curved terrace tiers stepping cleanly up toward the back crest
      const tiers = [
        { r: 0.132, y: 0.012, h: 0.022, z:  0.004, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.112, y: 0.034, h: 0.024, z: -0.014, water: 'saltMirror', crop: 'emerald' },
        { r: 0.092, y: 0.058, h: 0.024, z: -0.032, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.072, y: 0.082, h: 0.024, z: -0.048, water: 'saltMirror', crop: 'emerald' },
        { r: 0.052, y: 0.106, h: 0.024, z: -0.064, water: 'turquoise',  crop: 'emeraldLt' }
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        // Stone-and-earth retaining bund wall
        addCyl(ctx, t.r, t.r + 0.005, t.h, hi ? 20 : 12, i % 2 === 0 ? 'travertine' : 'cocoaHillLt', 0, t.y, t.z);
        // Shimmering flooded rice-paddy water mirror resting atop the terrace step
        addCyl(ctx, t.r - 0.006, t.r - 0.006, 0.004, hi ? 18 : 10, t.water, 0, t.y + t.h - 0.001, t.z);
        // Crisp emerald young rice-shoot rim crowning the terrace lip
        addTorus(ctx, t.r - 0.003, 0.0036, 4, hi ? 18 : 10, t.crop, 0, t.y + t.h + 0.002, t.z, HALF_PI, 0, 0);
      }
      if (hi) {
        for (const t of tiers.slice(0, -1)) {
          addTorus(ctx, t.r - 0.016, 0.0018, 3, 12, 'emeraldLt', 0, t.y + t.h + 0.003, t.z, HALF_PI, 0, 0.76, 1.54);
        }
      }
      // Verdant misty emerald hill crown behind the upper rice steps
      addDome(ctx, 0.054, 0.92, hi ? 12 : 8, 5, 'emerald',    -0.014, 0.126, -0.076);
      addDome(ctx, 0.040, 0.85, hi ? 10 : 7, 4, 'forestDark',  0.036, 0.102, -0.064);

      // Charming elevated timber-and-thatch hillside rice pavilion perched on a sunlit terrace!
      addBox(ctx, 0.034, 0.012, 0.028, 'woodDark',     0.036, 0.060,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.032, 0.022, 0.026, 'woodWarm',     0.036, 0.072,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  0.036, 0.078,  0.020, 0, -0.35, 0);
      addGableRoof(ctx, 0.042, 0.036, 0.020, 'savannaGrass', 0.036, 0.094, 0.020, -0.35);

      // Tropical palms & hillside foliage framing the golden-emerald terraces
      addTree(ctx, 'palm',     -0.088, 0.036,  0.036, 1.05);
      addTree(ctx, 'palm',      0.084, 0.036,  0.028, 1.00);
      addTree(ctx, 'tropical', -0.056, 0.084, -0.048, 0.88);
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', 0.014, 0.068, 0.048);
      return;
    }

    // Default 'vineyard': 5 Stepped Curving Limestone-Retained Agricultural, Vineyard & Olive Terraces + Stone Farmhouse!
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'olive', 0, 0, 0);

    // 5 stepped curving warm dry-stone limestone terraces climbing from front-left up to back-right!
    const steps = [
      { r: 0.134, y: 0.012, h: 0.022, x: -0.006, z:  0.006, topMat: 'olive',        wallMat: 'limestone' },
      { r: 0.114, y: 0.034, h: 0.024, x:  0.004, z: -0.012, topMat: 'savannaGrass', wallMat: 'travertine' },
      { r: 0.094, y: 0.058, h: 0.024, x:  0.012, z: -0.028, topMat: 'emerald',      wallMat: 'limestone' },
      { r: 0.074, y: 0.082, h: 0.024, x:  0.020, z: -0.044, topMat: 'olive',        wallMat: 'travertineLt' },
      { r: 0.054, y: 0.106, h: 0.024, x:  0.024, z: -0.056, topMat: 'emeraldLt',    wallMat: 'limestone' }
    ];
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      // Dry-stone limestone retaining wall
      addCyl(ctx, s.r, s.r + 0.005, s.h, hi ? 20 : 12, s.wallMat, s.x, s.y, s.z);
      // Sunlit agricultural terrace bench soil/crop carpet
      addCyl(ctx, s.r - 0.004, s.r - 0.004, 0.004, hi ? 18 : 10, s.topMat, s.x, s.y + s.h - 0.001, s.z);
    }

    // Neat sculpted vineyard trellis hedgerows & emerald olive groves hugging the stepped terraces!
    const vineRows = [
      [-0.046, 0.036,  0.084, 0.074,  0.22, 'forestDark'],
      [ 0.038, 0.036,  0.076, 0.068, -0.28, 'emerald'],
      [-0.038, 0.060,  0.054, 0.070,  0.18, 'emerald'],
      [ 0.044, 0.060,  0.046, 0.062, -0.26, 'forestDark'],
      [-0.028, 0.084,  0.024, 0.064,  0.16, 'olive'],
      [ 0.046, 0.084,  0.016, 0.054, -0.24, 'emerald']
    ];
    for (const [vx, vy, vz, vw, vry, vmat] of vineRows) {
      addBox(ctx, vw, 0.010, 0.010, vmat, vx, vy, vz, 0, vry, 0);
      if (hi) {
        for (const side of [-1, 1]) {
          addCyl(ctx, 0.0016, 0.002, 0.015, 4, 'woodWarm',
            vx + side * vw * 0.46 * Math.cos(vry), vy, vz - side * vw * 0.46 * Math.sin(vry));
        }
      }
    }

    // Rounded silvery-green Mediterranean olive trees along the stone terrace benches
    addPoly(ctx, 'icosa', 0.015, 'olive',    -0.086, 0.048,  0.042, 1.20, 0.78, 1.15);
    addPoly(ctx, 'icosa', 0.014, 'emeraldLt',-0.068, 0.072,  0.010, 1.15, 0.78, 1.12);
    addPoly(ctx, 'icosa', 0.015, 'olive',     0.086, 0.048,  0.024, 1.18, 0.76, 1.15);
    if (hi) {
      addPoly(ctx, 'icosa', 0.013, 'olive',   -0.052, 0.096, -0.024, 1.15, 0.75, 1.10);
      addPoly(ctx, 'icosa', 0.012, 'emerald',  0.078, 0.072, -0.018, 1.12, 0.75, 1.10);
    }

    // Slender Mediterranean cypresses framing the curving sunlit hillside!
    addTree(ctx, 'cypress', -0.098, 0.014,  0.066, 0.98);
    addTree(ctx, 'cypress', -0.078, 0.036,  0.078, 0.92);
    addTree(ctx, 'cypress',  0.096, 0.014,  0.056, 0.95);
    addTree(ctx, 'cypress', -0.018, 0.130, -0.062, 0.88);
    if (hi) {
      addTree(ctx, 'cypress', 0.070, 0.106, -0.042, 0.86);
    }

    // Charming sunlit terracotta-roofed hillside stone farmhouse crowning the upper terrace!
    const fx = 0.026;
    const fy = 0.130;
    const fz = -0.054;
    addBox(ctx, 0.048, 0.034, 0.036, 'marbleWarm', fx, fy, fz, 0, -0.22, 0);
    addGableRoof(ctx, 0.054, 0.042, 0.020, 'terracotta', fx, fy + 0.034, fz, -0.22);
    addBox(ctx, 0.028, 0.013, 0.039, 'windowAmber', fx, fy + 0.014, fz, 0, -0.22, 0);
    addBox(ctx, 0.008, 0.018, 0.008, 'travertine',  fx + 0.014, fy + 0.042, fz - 0.006, 0, -0.22, 0);
    // Warm sunlit courtyard lantern welcoming dusk
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', fx - 0.018, fy + 0.010, fz + 0.026);
  },

  // 24. Serene Lake, Marsh & Reed Sanctuary (Uros, Inle Lake, Maracaibo, Turkana, Balaton, Okavango, Pantanal, Giethoorn!)
  lake_wetland(ctx, { variant, biome } = {}) {
    if (wetlandScene(ctx, variant)) return;
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    if (variant === 'wooded') {
      addCyl(ctx, 0.145, 0.15, 0.012, segs, 'oceanDeep');
      for (const [x, z, r] of [[-0.047, -0.053, 0.077], [0.051, -0.058, 0.067], [0.074, 0.025, 0.045], [-0.063, 0.049, 0.033]]) {
        addDome(ctx, r, 0.45, 10, 4, 'olive', x, 0.01, z);
        for (let i = 0; i < (hi ? 5 : 3); i++) {
          const a = i * 2.4;
          const warm = biome === 'tropical' || biome === 'island';
          addTree(ctx, warm ? 'tropical' : i % 3 ? 'pine' : 'broadleaf', x + r * 0.53 * Math.cos(a),
            0.01 + r * 0.32, z + r * 0.53 * Math.sin(a), 0.53 + r * 6);
        }
      }
      addSurf(ctx, -0.063, 0.049, 0.037, 0.26, 2.06);
      return;
    }
    if (variant === 'upland') {
      addCyl(ctx, 0.144, 0.15, 0.012, segs, 'turquoise', 0, 0, 0);
      addCyl(ctx, 0.084, 0.086, 0.002, segs, 'saltMirror', 0, 0.011, 0.022);
      addRelief(ctx, 'snowy', -0.034, -0.058, 0.078, 0.159, 0.24, 'granite', 'snow');
      addRelief(ctx, 'snowy', 0.054, -0.054, 0.067, 0.106, -0.38, 'graniteLt', 'snow', -1);
      for (const side of [-1, 1]) {
        addPoly(ctx, 'dodeca', 0.048, 'olive', side * 0.089, 0.012, 0.004, 0.88, 0.45, 1.65);
        addTree(ctx, 'pine', side * 0.084, 0.029, 0.008, 1.12);
        addTree(ctx, 'pine', side * 0.098, 0.022, 0.044, 0.8);
        if (hi) addTree(ctx, 'pine', side * 0.064, 0.024, 0.032, 0.67);
        addPoly(ctx, 'icosa', 0.014, 'graniteLt', side * 0.073, 0.014, 0.066, 1.3, 0.69, 1);
      }
      addSurf(ctx, 0, 0.022, 0.065, 0.88, 1.32);
      return;
    }

    // 1. Wide glistening turquoise-azure freshwater lake & wetland mirror
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.128, 0.130, 0.004, segs, 'turquoise', 0.006, 0.010, 0.008);
    addCyl(ctx, 0.068, 0.070, 0.0025, hi ? 18 : 10, 'saltMirror', 0.012, 0.0125, 0.032);
    addTorus(ctx, 0.076, 0.0020, 4, hi ? 18 : 10, 'waterFoam', 0.012, 0.014, 0.032, HALF_PI, 0, 0.4, 2.2);

    // 2. Gently curving low grassy shore banks & floating golden reed islet (NO canyon walls, NO mountain!)
    addDome(ctx, 0.062, 0.30, hi ? 12 : 8, 4, 'olive',       -0.062, 0.009, -0.054);
    addDome(ctx, 0.052, 0.28, hi ? 12 : 8, 4, 'emeraldLt',    0.064, 0.009, -0.060);
    addDome(ctx, 0.044, 0.24, hi ? 10 : 7, 4, 'savannaGrass', -0.090, 0.009,  0.018);
    // Floating golden totora-reed marsh island resting cleanly on the water
    addCyl(ctx, 0.044, 0.048, 0.012, hi ? 14 : 9, 'savannaGrass', -0.046, 0.011, -0.022);
    addCyl(ctx, 0.038, 0.040, 0.004, hi ? 12 : 8, 'olive',        -0.046, 0.022, -0.022);

    // 3. Charming miniature thatched reed/stilt pavilion on the reed marsh islet!
    addBox(ctx, 0.036, 0.008, 0.028, 'woodDark',     -0.050, 0.022, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.034, 0.022, 0.026, 'savannaGrass', -0.050, 0.030, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  -0.050, 0.036, -0.028, 0, 0.28, 0);
    addGableRoof(ctx, 0.044, 0.036, 0.022, 'terracotta', -0.050, 0.052, -0.028, 0.28);

    // 4. Handcrafted miniature wooden boardwalk pier jutting out over the turquoise water!
    addBox(ctx, 0.074, 0.005, 0.022, 'woodWarm', 0.066, 0.022, -0.012, 0, -0.32, 0);
    for (const [px, pz] of [[0.038, 0.004], [0.062, -0.004], [0.086, -0.014], [0.046, -0.012], [0.070, -0.020]]) {
      addCyl(ctx, 0.0024, 0.0028, 0.014, 5, 'woodDark', px, 0.010, pz);
    }
    // Dockside warm lantern post
    addCyl(ctx, 0.0022, 0.0026, 0.024, 5, 'woodDark', 0.034, 0.024, -0.002);
    addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', 0.034, 0.050, -0.002);

    if (hi) {
      for (let i = -3; i <= 3; i++) {
        addBox(ctx, 0.002, 0.0015, 0.022, 'woodDark', 0.066 + i * 0.0095, 0.026, -0.012 + i * 0.003, 0, -0.32);
      }
    }
    addSurf(ctx, -0.002, 0.048, 0.034, 0.32, 1.14);
    addSurf(ctx, 0.006, 0.052, 0.034, 2.28, 1.1);

    // 5. Handcrafted miniature wooden reed/stilt boat gliding serenely across the foreground lake!
    const bx = 0.004;
    const bz = 0.054;
    addBox(ctx, 0.050, 0.009, 0.016, 'woodWarm',     bx,         0.013, bz, 0,  0.22, 0);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx - 0.028, 0.016, bz + 0.006, 0,  0.22,  1.12);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx + 0.028, 0.016, bz - 0.006, 0,  0.22, -1.12);
    addBox(ctx, 0.018, 0.012, 0.015, 'travertineLt', bx - 0.002, 0.022, bz, 0,  0.22, 0);
    if (hi) {
      addCyl(ctx, 0.0018, 0.0020, 0.038, 5, 'woodDark', bx + 0.014, 0.016, bz + 0.008, 0.25, 0, -0.35);
    }

    // 6. Lush golden-green shoreline reed & papyrus beds framing the banks!
    const reedClumps = [
      [-0.098, 0.014, -0.034, 0.044, 'savannaGrass'],
      [-0.086, 0.016, -0.052, 0.052, 'olive'],
      [-0.072, 0.018, -0.074, 0.048, 'emerald'],
      [-0.032, 0.018, -0.088, 0.050, 'savannaGrass'],
      [ 0.012, 0.016, -0.084, 0.046, 'olive'],
      [ 0.052, 0.016, -0.080, 0.052, 'emerald'],
      [ 0.084, 0.016, -0.054, 0.048, 'savannaGrass'],
      [ 0.104, 0.014, -0.014, 0.042, 'olive'],
      [-0.104, 0.014,  0.026, 0.042, 'savannaGrass'],
      [-0.088, 0.014,  0.054, 0.038, 'emerald']
    ];
    for (let i = 0; i < reedClumps.length; i++) {
      const [rx, ry, rz, rh, rmat] = reedClumps[i];
      addCone(ctx, 0.0052, rh, 5, rmat, rx, ry, rz, (i % 3 - 1) * 0.10, i * 0.7, ((i + 1) % 3 - 1) * 0.08);
      if (hi) {
        addCone(ctx, 0.0042, rh * 0.82, 5, i % 2 === 0 ? 'emeraldLt' : 'savannaGrass', rx + 0.008, ry, rz + 0.006, 0.10, i, -0.10);
      }
    }

    // 7. Floating emerald lotus/lily pads + tiny white wading waterbirds (egrets/cranes)!
    const pads = [[-0.052, 0.058, 0.012], [-0.036, 0.072, 0.010], [0.062, 0.046, 0.012], [0.078, 0.034, 0.009]];
    for (let i = 0; i < pads.length; i++) {
      const [lx, lz, lr] = pads[i];
      addCyl(ctx, lr, lr, 0.0022, 8, 'emeraldLt', lx, 0.013, lz);
      if (i % 2 === 0) {
        addPoly(ctx, 'icosa', 0.0042, i === 0 ? 'coralPink' : 'whitewash', lx, 0.0165, lz, 1.1, 0.8, 1.1);
      }
    }
    // Two tiny graceful white wading egrets/cranes standing in the shallows
    for (const [bxW, bzW, yawW] of [[-0.072, 0.028, 0.4], [0.052, -0.052, -0.6]]) {
      addCyl(ctx, 0.0014, 0.0016, 0.014, 4, 'woodDark', bxW, 0.012, bzW);
      addSphere(ctx, 0.0055, 6, 4, 'whitewash', bxW, 0.026, bzW, 1.35, 0.85, 0.90);
      addCyl(ctx, 0.0018, 0.0022, 0.012, 5, 'whitewash', bxW + Math.cos(yawW) * 0.005, 0.028, bzW + Math.sin(yawW) * 0.005);
      addSphere(ctx, 0.0032, 5, 4, 'whitewash', bxW + Math.cos(yawW) * 0.006, 0.040, bzW + Math.sin(yawW) * 0.006);
    }
    addSphere(ctx, 0.0058, 6, 4, 'beaconCyan', 0.016, 0.016, 0.092);
  },

  // 25. Geothermal Geyser & Mineral Springs (Yellowstone, Rotorua, Pamukkale, Dallol, Hell's Gate, Kamchatka!)
  geothermal_springs(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Warm ivory-travertine mineral crust base
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'travertine', 0, 0, 0);

    // 2. Stepped eccentric silica-travertine & golden-ochre sinter terraces (Grand Prismatic + Pamukkale!)
    addCyl(ctx, 0.126, 0.132, 0.012, hi ? 20 : 12, 'travertineLt', -0.008, 0.012, -0.010);
    addCyl(ctx, 0.098, 0.104, 0.014, hi ? 18 : 12, 'whitewash',    -0.024, 0.024, -0.024);
    addCyl(ctx, 0.072, 0.078, 0.014, hi ? 16 : 10, 'sandstone',    -0.036, 0.038, -0.036);

    // 3. Hero Concentric Glowing Grand Prismatic Hot-Spring Mineral Pool (front-right basin!)
    const px = 0.034;
    const pz = 0.036;
    addCyl(ctx, 0.068, 0.072, 0.007, hi ? 20 : 12, 'terracotta',  px, 0.014, pz);
    addCyl(ctx, 0.058, 0.060, 0.006, hi ? 20 : 12, 'ochrePlaza',  px, 0.017, pz);
    addCyl(ctx, 0.046, 0.048, 0.005, hi ? 18 : 12, 'verdigris',   px, 0.020, pz);
    addCyl(ctx, 0.036, 0.038, 0.005, hi ? 18 : 10, 'turquoise',   px, 0.022, pz);
    addCyl(ctx, 0.018, 0.018, 0.004, hi ? 14 : 8,  'beaconCyan',  px, 0.024, pz);

    if (hi) {
      // Rust-coloured runoff channels radiate over the outer mineral apron.
      for (let i = 0; i < 8; i++) {
        const a = -0.34 + i * 0.28;
        const r = 0.078 + 0.008 * Math.sin(i * 4);
        addStrut(ctx, [px + 0.057 * Math.cos(a), 0.022, pz + 0.057 * Math.sin(a)],
          [px + r * Math.cos(a), 0.014, pz + r * Math.sin(a)], 0.004, 0.004, i % 2 ? 'terracotta' : 'ochrePlaza');
      }
    }

    // 4. Cascading Pamukkale-style snowy-ivory travertine shelf pools stepping down front-left!
    const shelves = [
      { x: -0.064, y: 0.036, z:  0.020, r: 0.032 },
      { x: -0.074, y: 0.022, z:  0.056, r: 0.030 },
      { x: -0.034, y: 0.018, z:  0.078, r: 0.026 }
    ];
    for (const sh of shelves) {
      addCyl(ctx, sh.r, sh.r + 0.004, 0.012, hi ? 14 : 8, 'whitewash', sh.x, sh.y, sh.z);
      addCyl(ctx, sh.r - 0.005, sh.r - 0.005, 0.004, hi ? 12 : 8, 'saltMirror', sh.x, sh.y + 0.010, sh.z);
    }

    // 5. Sculpted silica geyser mineral vent cone (back-left terrace) + LIVELY ERUPTING GEYSER PLUME!
    const gx = -0.038;
    const gz = -0.036;
    addVolcanoCone(ctx, 0.044, 0.014, 0.038, hi ? 14 : 9, 'travertineLt', gx, 0.048, gz);
    addTorus(ctx, 0.014, 0.0045, 5, hi ? 12 : 8, 'ochrePlaza', gx, 0.086, gz, HALF_PI, 0, 0);
    addSphere(ctx, 0.009, 6, 4, 'torchGold', gx, 0.084, gz);

    // Soaring energetic translucent-white & glacial-cyan vertical geyser water jet!
    addCyl(ctx, 0.010, 0.015, 0.074, hi ? 12 : 8, 'waterFoam', gx, 0.084, gz);
    addCyl(ctx, 0.007, 0.012, 0.068, hi ? 10 : 7, 'iceBlue',   gx, 0.148, gz);
    addCone(ctx, 0.018, 0.056, hi ? 10 : 7, 'waterFoam', gx, 0.194, gz, 0.04, 0, -0.04);
    // Flanking spray splashes bursting around the lower geyser jet
    addCone(ctx, 0.008, 0.044, 5, 'waterFoam', gx + 0.012, 0.088, gz + 0.008,  0.22, 0, -0.26);
    addCone(ctx, 0.008, 0.040, 5, 'iceBlue',   gx - 0.012, 0.088, gz - 0.006, -0.18, 0,  0.24);

    // Billowing white geyser steam plume clouds rising gracefully into the sky!
    addPoly(ctx, 'dodeca', 0.022, 'whitewash', gx + 0.006, 0.228, gz + 0.002, 1.15, 0.90, 1.10);
    addPoly(ctx, 'icosa',  0.028, 'snow',      gx + 0.018, 0.256, gz - 0.008, 1.32, 0.80, 1.18);
    addPoly(ctx, 'dodeca', 0.032, 'whitewash', gx + 0.036, 0.280, gz - 0.018, 1.48, 0.72, 1.22);

    // 6. Subtle geothermal viewing boardwalk edge & warm volcanic sinter boulders
    addBox(ctx, 0.076, 0.0045, 0.014, 'woodWarm', 0.034, 0.018, 0.106, 0, 0.24, 0);
    addPoly(ctx, 'dodeca', 0.016, 'sandstone',  0.096, 0.018, -0.026, 1.25, 0.65, 1.10);
    addPoly(ctx, 'icosa',  0.014, 'graniteLt',  0.072, 0.020, -0.068, 1.18, 0.60, 1.05);
    if (hi) {
      addTree(ctx, 'pine', 0.092, 0.012, -0.056, 0.76);
    }
  }
};

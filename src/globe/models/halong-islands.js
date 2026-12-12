import * as THREE from 'three';
import { attachMesh, addCyl, TWO_PI } from './primitives.js';

// A long saddle on the west, a split pinnacle behind, and a broad eastern wall.
// Coordinates and widths are in thousandths of the model unit.
const stacks = [
  // x, z, half-width, height, summit offset, shoulder breadth
  [-81, -26, 48, 139, -0.39, 1.13],
  [-37, -76, 49, 208, 0.30, 0.87],
  [23, -86, 34, 106, 0.32, 0.83],
  [85, -16, 48, 171, 0.27, 1.11],
  [-106, 46, 23, 61, -0.35, 0.74],
  [51, -15, 26, 97, -0.29, 0.79],
  [93, 40, 24, 45, 0.35, 1.19],
  [-60, 0, 24, 89, -0.53, 0.94],
  [-47, -57, 29, 161, -0.47, 0.68],
  [72, 13, 26, 121, 0.39, 0.73]
];

// The first rows describe the tide notch. Paired rows higher up form shelves
// along discontinuous beds, with the exposed lip just below the recessed wall.
const profile = [
  [0, 0.86], [0.034, 0.75], [0.065, 1.01], [0.105, 1],
  [0.22, 0.99], [0.245, 0.98], [0.365, 0.96], [0.46, 0.97],
  [0.478, 0.96], [0.59, 0.93], [0.68, 0.88], [0.705, 0.84],
  [0.79, 0.74], [0.87, 0.58], [0.94, 0.39], [0.985, 0.18]
];
const { smoothstep, lerp } = THREE.MathUtils;
const wet = new THREE.Color(0x284659), chalk = new THREE.Color(0xb3cbd2);
const shade = new THREE.Color(0x174b40), leaves = new THREE.Color(0x80ad55);

function geometry(points, colors, faces) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

function sculpt(hi) {
  const rock = [], tint = [], facets = [], scrub = [], greens = [], crowns = [];
  stacks.forEach(([cx, cz, width, height, lean, shoulder], index) => {
    const seed = index * 2.6 + 1;
    let state = index + 399;
    const random = () => ((state = Math.imul(state, 1664525) + 1013904223 >>> 0) / 4294967296);
    const large = width > 30;
    const count = hi ? (large ? 60 : 36) : (large ? 24 : 12);
    const first = rock.length / 3;
    const columns = Array.from({ length: count }, (_, i) => {
      const a = TWO_PI * (i + 0.55 * (random() - 0.5)) / count;
      // Broken vertical joints cut into the broader planes of the headland.
      const joint = random() ** 4;
      const radius = 1 + 0.15 * Math.sin(3 * a + seed) + 0.09 * Math.cos(5 * a - seed)
        + 0.056 * Math.sin(8 * a + seed) - 0.106 * joint;
      const slope = 0.15 * Math.cos(a + seed) + 0.10 * Math.sin(3 * a - seed)
        + 0.035 * Math.cos(7 * a + seed);
      return { a, joint, radius, slope };
    });

    // Broadleaf crowns grow out of the actual ledge vertices. Dark lower
    // skirts sink into the rock, with a broken lighter canopy above them.
    function grove(x, y, z, size) {
      const start = scrub.length / 3;
      const angle = random() * TWO_PI, light = 0.24 + 0.72 * random();
      const n = hi ? 6 : 4;
      const point = (dx, dy, dz, value) => {
        scrub.push(x + dx * size, y + dy * size, z + dz * size);
        const color = shade.clone().lerp(leaves, light * value);
        greens.push(color.r, color.g, color.b);
      };
      point(0, -1.2, 0, 0);
      for (let i = 0; i < n; i++) {
        const a = angle + i * TWO_PI / n, r = 0.72 + 0.47 * random();
        point(r * Math.sin(a), random() * 0.65 - 0.25, r * Math.cos(a), random() * 0.49);
        const p = start + 1 + i, q = start + 1 + (i + 1) % n;
        crowns.push(start, q, p, p, q, start + n + 1);
      }
      point(random() * 0.5 - 0.25, 0.70 + random() * 0.53, random() * 0.5 - 0.25, 1);
    }

    profile.forEach(([t, breadth], row) => {
      columns.forEach(({ a, joint, radius, slope }, i) => {
        const bed = Math.floor(row / 3);
        const shelf = smoothstep(Math.sin(3 * a + seed + 1.9 * bed), -0.3, 0.9);
        const lip = row === 4 || row === 7 || row === 10;
        const recess = row === 5 || row === 8 || row === 11;
        const cut = lip ? 0.083 * shelf : recess ? -0.115 * shelf : 0;
        const cave = smoothstep(Math.cos(4 * a + seed), 0.66, 1);
        const scour = row <= 1 ? 0.34 * cave : 0;
        const taper = lerp(1, shoulder, smoothstep(t, 0.25, 0.88));
        const fracture = 0.048 * Math.sin(6 * a + 10 * t + seed) + 0.047 * (random() - 0.5);
        const r = width * breadth * taper * (radius + fracture + cut - scour);
        const tilt = t * (1 - t) * (0.19 * Math.sin(a + 6 * t + seed) + slope);
        const summit = Math.min(t, 1 - t) * slope;
        const y = height * (t + tilt + summit + (row ? 0.005 * (random() - 0.5) : 0));
        const x = cx + width * lean * t + r * Math.sin(a);
        const z = cz + width * 0.17 * t * Math.sin(seed) + r * Math.cos(a) * 0.84;
        rock.push(x, y, z);
        const forest = smoothstep(t - slope * 0.49 - 0.08 * Math.cos(5 * a + seed), 0.66, 0.825);
        const stain = 0.86 - joint * 0.41 + 0.12 * Math.cos(8 * a - seed) + 0.16 * random();
        const color = wet.clone().lerp(chalk, smoothstep(t, 0.051, 0.14))
          .multiplyScalar(stain * (recess ? 1 - 0.33 * shelf : 1))
          .lerp(shade, Math.max(forest, recess ? shelf * 0.68 : 0));
        tint.push(color.r, color.g, color.b);
        if (row) {
          const p = first + row * count + i, q = first + row * count + (i + 1) % count;
          facets.push(p - count, q - count, p, p, q - count, q);
        }
        // Keep ledges in the rock tint. Only the broad, upward-facing
        // shoulders carry crowns, rooted in the limestone behind the rim.
        const cover = row < 12 ? 0 : forest * (row === 15 ? 0.38 : 0.61);
        if (random() < cover) {
          const size = width * 0.133 * (0.6 + random() * 0.86);
          grove(x - .45 * size * Math.sin(a), y - .16 * size, z - .45 * size * Math.cos(a), size);
        }
      });
    });
    const peak = rock.length / 3;
    rock.push(cx + width * lean, height, cz + width * 0.17 * Math.sin(seed));
    tint.push(shade.r, shade.g, shade.b);
    for (let i = 0; i < count; i++) {
      facets.push(peak, peak - count + i, peak - count + (i + 1) % count);
    }
  });

  // Keep the breaks between planes while softening the triangle diagonals.
  const stone = geometry(rock, tint, facets).toNonIndexed();
  const smooth = stone.attributes.normal.clone();
  stone.computeVertexNormals();
  const normal = stone.attributes.normal, v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < normal.count; i++) {
    v.fromBufferAttribute(normal, i).lerp(w.fromBufferAttribute(smooth, i), 0.46).normalize();
    normal.setXYZ(i, v.x, v.y, v.z);
  }
  return { crag: stone, scrub: geometry(scrub, greens, crowns) };
}

export function halongIslands(ctx) {
  let model;
  for (const key of ['crag', 'scrub']) {
    attachMesh(ctx, 'halong_' + key + '_' + ctx.hi, () => (model ??= sculpt(ctx.hi))[key],
      key, 0, 0.012, 0, 0, 0, 0, 0.001, 0.001, 0.001);
  }
  stacks.slice(0, 7).forEach(([x, z, r], i) => {
    addCyl(ctx, r / 1000, r / 1000, 0.001, ctx.hi ? 48 : 20, 'oceanDeep',
      x / 1000, 0.0112 + i * 0.00007, z / 1000).scale.z = 0.85;
  });
}

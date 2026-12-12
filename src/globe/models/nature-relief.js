import { BufferGeometry, Float32BufferAttribute } from 'three';
import { attachMesh, TWO_PI, HALF_PI, addTorus } from './primitives.js';

// A windswept crest with tapering horns. Cache the unit surface per LOD,
// then scale each instance to vary the height and depth of the slip face.
export function addDune(ctx, x, z, span, height, depth, yaw, mat) {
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
  }, mat, x, 0.01, z, 0, yaw, 0, span, height, depth).userData.dune = true;
}

// Eroded ledges share a footprint, with a narrow notch under the caprock.
export function addBluff(ctx, x, z, radius, height, yaw, rock, seam, cap) {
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

export function addSurf(ctx, x, z, radius, yaw, arc) {
  addTorus(ctx, radius, 0.002, 4, ctx.hi ? 14 : 8, 'waterFoam', x, 0.0138, z, HALF_PI, 0, yaw, arc);
}

// Cross sections from talus to crest: radius, elevation, lateral drift, relief.
// The caldera continues down the inside of the rim to meet the lake.
const profiles = {
  mesa: [[1, 0, 0, 0], [0.84, 0.15, 0, 0.04], [0.69, 0.36, 0, 0.08],
    [0.66, 0.88, 0.04, 0.04], [0.68, 0.97, 0.04, 0.02], [0, 1, 0, 0]],
  dome: [[1, 0, 0, 0], [0.93, 0.28, 0.01, 0.05], [0.81, 0.59, 0.03, 0.04],
    [0.61, 0.84, 0.07, 0.044], [0.35, 0.97, 0.12, 0.015], [0, 1, 0.13, 0]],
  rolling: [[1, 0, 0, 0], [0.86, 0.24, 0.01, 0.09], [0.69, 0.49, 0.04, 0.08],
    [0.54, 0.65, 0.09, 0.12], [0.32, 0.92, 0.13, 0.05], [0, 1, 0.14, 0]],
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

export function addRelief(ctx, kind, x, z, radius, height, yaw, rock, cap, lean = 1) {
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

// Join successive terrain cross sections. The key identifies a bounded
// survey (form and LOD), with one mesh per finish for the shared pools.
export function terrainStrips(ctx, key) {
  const faces = new Map();
  return {
    join(previous, row, colors, reverse = false) {
      if (!previous) return;
      for (let i = 0; i < colors.length; i++) {
        const color = colors[i];
        if (!faces.has(color)) faces.set(color, []);
        const vertices = faces.get(color);
        const a = previous[i], b = previous[i + 1], c = row[i], d = row[i + 1];
        if (reverse) vertices.push(...a, ...c, ...b, ...c, ...d, ...b);
        else vertices.push(...a, ...b, ...c, ...c, ...b, ...d);
      }
    },
    finish() {
      for (const [color, vertices] of faces) {
        attachMesh(ctx, key + '_' + color, () => {
          const geometry = new BufferGeometry();
          geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
          geometry.computeVertexNormals();
          return geometry;
        }, color);
      }
    }
  };
}

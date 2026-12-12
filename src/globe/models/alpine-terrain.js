import { addCyl, addPoly, addStrut, addTree } from './primitives.js';
import { terrainStrips } from './nature-relief.js';

// All stations are in thousandths of a model unit. A ridge section runs
// from the far side of the massif over the crest to a fanshaped apron.
// Separate profiles retain the cliffs, hanging ledges and smooth domes
// even in the lower-resolution globe mesh.
const faces = {
  horn:    [[0.13, 0.89], [0.28, 0.74], [0.39, 0.53], [0.51, 0.42], [0.67, 0.19], [0.86, 0.055]],
  cirque:  [[0.18, 0.96], [0.31, 0.84], [0.39, 0.69], [0.43, 0.36], [0.57, 0.14], [0.82, 0.044]],
  granite: [[0.25, 0.95], [0.42, 0.82], [0.56, 0.65], [0.65, 0.48], [0.71, 0.22], [0.83, 0.07]],
  mesa:    [[0.37, 0.99], [0.42, 0.94], [0.4, 0.79], [0.43, 0.48], [0.52, 0.31], [0.76, 0.075]],
  ravine:  [[0.15, 0.95], [0.25, 0.69], [0.41, 0.65], [0.45, 0.42], [0.65, 0.38], [0.73, 0.095]],
  meadow:  [[0.14, 0.96], [0.36, 0.78], [0.53, 0.51], [0.67, 0.3], [0.81, 0.14], [0.93, 0.04]],
  spire:   [[0.07, 0.89], [0.13, 0.65], [0.16, 0.37], [0.28, 0.22], [0.53, 0.15], [0.73, 0.06]],
  stratum: [[0.13, 0.93], [0.25, 0.83], [0.39, 0.68], [0.51, 0.57], [0.68, 0.4], [0.82, 0.23]]
};

// Ground, bedrock, seams and upper stone. Snow is placed by altitude and
// aspect rather than a cap repeated at the same fraction of every peak.
const swatches = {
  alpine: ['olive', 'granite', 'basalt', 'graniteLt'],
  lime: ['emeraldLt', 'graniteLt', 'granite', 'limestone'],
  ice: ['graniteLt', 'granite', 'iceBlue', 'graniteLt'],
  gold: ['sandLight', 'sandstone', 'roseStone', 'travertine'],
  clay: ['savannaGrass', 'terracottaDk', 'roseStone', 'sandstone'],
  basalt: ['steppeGrass', 'basalt', 'granite', 'volcanicAsh'],
  pasture: ['olive', 'emerald', 'olive', 'steppeGrass'],
  rainforest: ['emerald', 'forestDark', 'emeraldLt', 'emerald'],
  jungle: ['forestDark', 'granite', 'basalt', 'olive'],
  grass: ['steppeGrass', 'granite', 'basalt', 'olive'],
  dry: ['sandLight', 'granite', 'sandstone', 'graniteLt']
};

function sample(heights, u, smooth) {
  const i = Math.min(heights.length - 2, Math.floor(u));
  const t = u - i;
  return heights[i] + (heights[i + 1] - heights[i]) * (smooth ? t * t * (3 - 2 * t) : t);
}

export function massif(ctx, id, [shape, color, snow, heights, cover, water]) {
  const smooth = /meadow|granite/.test(shape);
  const cliff = shape === 'mesa';
  const [ground, rock, seam, crown] = swatches[color];
  const base = water || ground;
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 28 : 16, base);
  const n = (heights.length - 1) * (ctx.hi ? 5 : 2);
  const surface = terrainStrips(ctx, 'ridge_' + id + '_' + n);
  const phase = heights[1] * 0.08 + heights.at(-2) * 0.19;
  const points = [];
  let previous;
  for (let i = 0; i <= n; i++) {
    const t = i * 2 / n - 1, x = 137 * t;
    const edge = Math.sqrt(144 ** 2 - x ** 2);
    const flute = Math.sin(0.137 * x + phase) + 0.53 * Math.cos(0.281 * x);
    const spur = Math.cos(0.061 * x + phase) + 0.35 * Math.sin(0.21 * x);
    const cleft = Math.sin(0.31 * x + 0.7 * spur);
    const h = sample(heights, i / n * (heights.length - 1), smooth) *
      (1 + (smooth || cliff ? 0.018 : 0.046) * flute);
    const z = -edge * (0.35 + 0.12 * spur);
    const fan = Math.min(edge * 0.93, 31 + 29 * t * t + 8 * spur + 4 * flute);
    const point = (y, depth) => [x / 1000, (10 + y * h) / 1000, depth / 1000];
    const row = [point(0, -edge), point(0.19, 0.7 * -edge + 0.3 * z),
      point(cliff ? 0.86 : 0.68 + 0.11 * flute, 0.34 * -edge + 0.66 * z), point(1, z)];
    const snowline = (snow || Infinity) + 18 * flute + 12 * cleft;
    const top = h > snowline ? 'snow' : crown;
    const colors = [ground, h * 0.85 > snowline ? 'snow' : rock, top];
    for (const [k, [u, v]] of faces[shape].entries()) {
      const f = Math.sin(Math.PI * u);
      const aspect = Math.cos(k * 0.56 + x * 0.18 + phase);
      const layer = v + f * (smooth ? 0.022 : 0.05) * (flute + aspect);
      const depth = u + f * (smooth ? 0.027 : 0.083) * (spur + 0.4 * aspect);
      row.push(point(layer, z + depth * (fan - z)));
      const clay = k === 2 || k === 4 && cliff ? seam : rock;
      let mat = k === 0 ? top : k === 5 ? ground : clay;
      if (k > 0 && h * (layer + 0.1) > snowline) mat = k > 2 && flute < -0.4 ? 'iceBlue' : 'snow';
      if (shape === 'stratum') {
        mat = (id === 'Vinicunca'
          ? ['terracottaDk', 'sandLight', 'verdigris', 'dolomitePink', 'sandstone', 'terracotta']
          : ['terracotta', 'roseStone', 'limestone', 'adobe', 'dolomitePink', 'sandstone'])[k];
      }
      colors.push(mat);
    }
    row.push(point(0, fan));
    colors.push(water && /turquoise|saltMirror/.test(base) ? 'sandLight' : ground);
    surface.join(previous, row, colors);
    previous = row;
    points.push(row);

    // Foot vegetation sits on the mesh itself, with room for village streets.
    if (!cover || Math.abs(t) > 0.82 || h < 26 || i % (ctx.hi ? 3 : 2)) continue;
    const [px, py, pz] = row[cover === 'palm' ? 9 : 8 + i % 2];
    const size = Math.min(0.79, 0.41 + 0.12 * spur + h * 0.00084);
    if (cover === 'flowers') {
      for (let j = -1; j <= 1; j++) addPoly(ctx, 'icosa', 0.0035,
        j ? 'violetBloom' : 'sandLight', px + j * 0.003, py + 0.001, pz, 1, 0.85, 1);
    } else if (cover === 'autumn') {
      addCyl(ctx, 0.0014, 0.0022, 0.016, 5, 'woodDark', px, py - 0.002, pz);
      addPoly(ctx, 'dodeca', 0.009, i % 2 ? 'vermilion' : 'terracotta', px, py + 0.015, pz, 1, 1.18, 1);
    } else addTree(ctx, cover, px, py - 0.002, pz, size);
  }
  surface.finish();
  return x => points[Math.round((x / 137 + 1) * n / 2)];
}

// Wrap the mountain around a radial axis for the volcanoes. The crest closes
// with a shallow crater or a rounded summit. The snow fingers follow gullies.
export function summit(ctx, id, [shape, color, snow, [h, radius, mouth], cover, water]) {
  const [ground, rock, seam, cap] = swatches[color];
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 28 : 16, water || ground);
  const n = ctx.hi ? 48 : 22;
  const surface = terrainStrips(ctx, 'summit_' + id + n);
  let previous;
  for (let i = 0; i <= n; i++) {
    const a = 2 * Math.PI * (i % n) / n;
    const rib = 0.051 * Math.sin(9 * a) + 0.034 * Math.cos(13 * a);
    const crest = 1 + rib * 0.36 - 0.05 * Math.sin(3 * a);
    const point = (r, y) => [radius * r * (1 + rib) * Math.cos(a) / 1000,
      0.01 + h * y / 1000, radius * r * (1 + rib) * Math.sin(a) * 0.84 / 1000 - 0.018];
    const roof = snow ? 'snow' : cap;
    const edge = snow ? snow / h + rib * 1.6 : 0.63 + rib;
    const shoulder = shape === 'icecap' ? 0.16 : 0;
    const row = [point(1, 0), point(0.82, 0.11 + rib * 0.4), point(0.63 + shoulder, 0.34 + rib),
      point(0.45 + shoulder, edge), point(0.28 + shoulder * 0.8, 0.82 + 0.4 * rib),
      point(mouth, crest), point(mouth * 0.47, mouth > 0.14 ? 0.86 : 0.99), point(0.003, 0.98)];
    surface.join(previous, row, [ground, rock, rib > 0.02 ? seam : rock, roof, roof, roof, roof]);
    if (cover && i < n && i % 3 === 1) addTree(ctx, cover, ...row[1], 0.52 + rib);
    previous = row;
  }
  surface.finish();
}

// Glacier and meltwater ribbon. Separate edge points descend into the
// surrounding rock so the lip never appears detached in the reverse view.
export function stream(ctx, id, stations, ice = false) {
  const surface = terrainStrips(ctx, 'stream_' + id);
  let previous;
  for (const [x, z, y, width] of stations) {
    const row = [[-1.15, 0], [-1, 0.85], [-0.65, 1], [-0.26, 1.02], [0.62, 1], [1, 0.87], [1.15, 0]]
      .map(([u, h]) => [(x + u * width) / 1000, (10 + h * (y - 10)) / 1000, z / 1000]);
    surface.join(previous, row, ice ? ['graniteLt', 'iceBlue', 'snow', 'iceBlue', 'snow', 'graniteLt']
      : ['olive', 'turquoise', 'glacierDeep', 'turquoise', 'turquoise', 'olive'], true);
    previous = row;
  }
  surface.finish();
}

export function road(ctx, id, count) {
  // Consecutive half-turns and their traverses follow a single grassy ramp.
  const surface = terrainStrips(ctx, 'pass_' + id);
  let previous, last;
  for (let i = 0; i <= count * 12; i++) {
    const t = i / (count * 12), z = 0.125 - t * 0.15;
    const width = 0.049 + Math.sin(t * Math.PI) * 0.042;
    const x = width * 0.64 * Math.cos(i * Math.PI / 12);
    const y = 0.014 + 0.095 * t;
    const row = [[-1.1, 0.01], [-0.83, y - 0.007], [-0.51, y], [0.51, y], [0.83, y - 0.007], [1.1, 0.01]]
      .map(([u, v]) => [width * u, v, z]);
    surface.join(previous, row, ['granite', 'olive', 'steppeGrass', 'olive', 'granite']);
    if (last) addStrut(ctx, last, [x, y + 0.001, z], 0.005, 0.003, 'slateRoof');
    last = [x, y + 0.001, z];
    previous = row;
  }
  surface.finish();
}

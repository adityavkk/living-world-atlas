import { BufferGeometry, Float32BufferAttribute } from 'three';
import { addCyl, addPoly, addTree, attachMesh } from './primitives.js';

// Transverse surveys in thousandths of a model unit. Each gives the station,
// channel center, half width, bed elevation and the two skyline elevations.
// The first and last sections disappear into the base. The two long ranges
// run across the stage, the valley and the road open towards the viewer.
const sections = {
  alpine_valley: [
    [-136, 0, 4, 10, 10, 10], [-112, 3, 5, 30, 92, 65],
    [-90, -10, 6, 28, 161, 144], [-72, -17, 6, 27, 142, 216],
    [-54, -8, 7, 25, 208, 171], [-34, 6, 9, 24, 189, 156],
    [-16, 9, 8, 23, 162, 192], [3, 0, 7, 22, 127, 119],
    [22, -18, 9, 21, 135, 104], [41, -21, 10, 20, 98, 73],
    [63, -8, 8, 19, 64, 85], [80, 15, 9, 18, 72, 52],
    [99, 25, 12, 17, 39, 33], [120, 16, 14, 15, 23, 27],
    [136, 0, 10, 10, 10, 10]
  ],
  alpine_pass: [
    [-136, 0, 4, 10, 10, 10], [-111, 11, 5, 34, 73, 61],
    [-91, -13, 7, 55, 134, 95], [-71, -17, 5, 77, 117, 158],
    [-53, 12, 7, 98, 162, 182], [-36, 18, 5, 119, 221, 166],
    [-19, 4, 5, 127, 187, 147], [-6, -19, 7, 116, 163, 175],
    [5, -24, 5, 109, 149, 184], [17, 19, 9, 98, 161, 136],
    [26, 25, 5, 91, 140, 120], [43, -24, 10, 76, 111, 97],
    [52, -31, 5, 70, 107, 86], [60, -25, 5, 64, 91, 89],
    [78, 24, 10, 48, 74, 66], [89, 29, 5, 41, 59, 52],
    [100, 16, 6, 33, 44, 51], [115, -16, 8, 23, 35, 31],
    [127, -17, 5, 16, 22, 19], [136, 0, 6, 10, 10, 10]
  ],
  alpine_lake: [
    [-136, 0, 4, 10, 10, 10], [-121, 6, 5, 16, 68, 30],
    [-105, 24, 15, 16, 117, 47], [-80, 30, 39, 16, 104, 38],
    [-63, 28, 49, 16, 154, 29], [-45, 39, 44, 16, 190, 24],
    [-16, 44, 58, 16, 137, 27], [5, 39, 68, 16, 124, 21],
    [23, 26, 61, 16, 178, 23], [38, 15, 58, 16, 232, 28],
    [55, 32, 42, 16, 169, 32], [74, 40, 47, 16, 150, 27],
    [98, 36, 33, 16, 87, 33], [116, 23, 8, 16, 69, 48],
    [136, 0, 4, 10, 10, 10]
  ],
  alpine_ridge: [
    [-136, 0, 4, 10, 10, 10], [-119, 10, 5, 28, 72, 52],
    [-102, 24, 6, 43, 147, 76], [-85, 40, 8, 48, 128, 84],
    [-68, 43, 9, 59, 195, 74], [-52, 32, 10, 69, 184, 94],
    [-35, 42, 13, 82, 262, 96], [-23, 51, 15, 81, 244, 90],
    [-8, 53, 16, 76, 185, 79], [12, 58, 18, 69, 154, 75],
    [29, 51, 13, 58, 198, 72], [42, 42, 10, 47, 220, 65],
    [60, 28, 7, 39, 149, 66], [77, 17, 7, 32, 126, 89],
    [93, 5, 8, 27, 161, 74], [113, 1, 6, 22, 82, 49],
    [136, 0, 4, 10, 10, 10]
  ]
};

// A skirt of drooping leaves around the woody stem and a tall flower spike.
function giantLobelia(ctx, [x,y,z], size, spike) {
  addCyl(ctx, 0.0035*size, 0.0045*size, 0.012*size, 6, 'cocoaHill', x, y-0.002, z);
  const crown = y+0.008*size;
  const count = ctx.hi ? 16 : 8;
  for (let i = 0; i < count; i++) {
    const angle = i*2.4;
    attachMesh(ctx, 'lobeliaLeaf', () => {
      const vertices = [];
      let last;
      for (const [r,h,w] of [[0,0,1],[3,5,1.8],[6,8,2],[9,9,1.4],[12,9,0.1]]) {
        const a = [r,h,-w], b = [r,h,w];
        if (last) vertices.push(...last[0], ...last[1], ...a, ...a, ...last[1], ...b,
          ...a, ...last[1], ...last[0], ...b, ...last[1], ...a);
        last = [a,b];
      }
      const geo = new BufferGeometry();
      geo.setAttribute('position', new Float32BufferAttribute(vertices,3));
      geo.computeVertexNormals();
      return geo.scale(0.001,0.001,0.001);
    }, i%2 ? 'emerald' : 'olive', x, crown, z, 0, angle, -0.97+1.63*i/count, size, size, size);
  }
  if (spike) {
    addCyl(ctx, 0.0012*size, 0.002*size, 0.024*size, 5, 'olive', x, crown, z);
    addPoly(ctx, 'icosa', 0.0023*size, 'woodWarm', x, crown+0.029*size, z, 1, 5.5, 1);
  }
}

export function valleyScene(ctx, variant) {
  if (!Object.hasOwn(sections, variant)) return false;
  const valley = variant === 'alpine_valley', pass = variant === 'alpine_pass';
  const lake = variant === 'alpine_lake', ridge = variant === 'alpine_ridge';
  addCyl(ctx, 0.144, 0.150, 0.012, ctx.hi ? 20 : 12, 'olive');

  // A single surface from rim to rim keeps the water, trail and snowfields
  // flush with their banks. Group faces by finish for the shared mesh pools.
  const faces = new Map();
  const yaw = valley || pass ? 0.31 - Math.PI / 2 : 0.16;
  const point = (x, y, z) => [
    (x * Math.cos(yaw) + z * Math.sin(yaw)) / 1000, y / 1000,
    (z * Math.cos(yaw) - x * Math.sin(yaw)) / 1000
  ];
  function strip(previous, row, side, colors) {
    if (!previous) return;
    for (let j = 0; j < colors.length; j++) {
      const mat = colors[j];
      if (!faces.has(mat)) faces.set(mat, []);
      const a = previous[j], b = previous[j + 1], c = row[j], d = row[j + 1];
      const vertices = faces.get(mat);
      if (side > 0) vertices.push(...a, ...b, ...c, ...c, ...b, ...d);
      else vertices.push(...a, ...c, ...b, ...c, ...d, ...b);
    }
  }

  // Preserve the shared valley bed while giving each mountain belt its
  // own skyline. The tablelands have sheer edges and a much higher snowline.
  const form = ctx.form;
  const simien = ridge && form === 1;
  const rows = !ridge ? sections[variant] : sections[variant].map(([x, center, width, bed, left, right]) => {
    if (Math.abs(x) >= 136) return [x, center, width, bed, left, right];
    const wave = Math.sin(0.079*x + form);
    const shoulder = Math.cos(x*0.12);
    const elevation = [
      left, Math.min(left*1.38, 169 + wave*14 + 8*shoulder), left*(0.80 + 0.22*shoulder),
      0.74*left + 48*(1+wave), 0.77*left + 84*Math.exp(-((x-55)**2)/650),
      0.55*left + 44 + wave*9
    ][form];
    const near = [right, right*0.52, 54+38*wave, right*0.74, right*0.44, right*0.73][form];
    const floor = bed * [1,0.58,0.39,0.74,0.49,0.46][form];
    return [x, center*0.75+8*wave, width*(form===4?1.56:1), floor,
      Math.max(floor+5,elevation), Math.max(floor+4,near)];
  });
  const steps = ctx.hi ? 3 : 1;
  for (const side of [-1, 1]) {
    let previous;
    for (let i = 0; i <= (rows.length - 1) * steps; i++) {
      const index = Math.floor(i / steps);
      const t = (i % steps) / steps;
      const [x, center, width, bed, left, right] = rows[index].map((n, j) => {
        if (!t) return n;
        const next = rows[index + 1][j];
        const linear = n + t * (next - n);
        if (j !== 1 && j !== 2) return linear;
        // Curve the shorelines and switchbacks between survey points.
        const before = rows[index - 1]?.[j] ?? n;
        const after = rows[index + 2]?.[j] ?? next;
        return linear + 0.5 * t * (1 - t) * ((2 * n - before - next) * (1 - t) + (2 * next - n - after) * t);
      });
      const edge = Math.sqrt(138 ** 2 - x ** 2);
      const bank = center + side * width;
      const fold = Math.sin(x * 0.074 + side) + 0.43 * Math.cos(x * 0.18);
      const rib = Math.sin(0.23 * x - side);
      const crest = (side < 0 ? left : right) * (t && !simien ? 1 + 0.048 * rib : 1);
      const rise = crest - bed;
      const peak = 0.53 + 0.09 * fold + 0.044 * rib;
      const snow = crest > (ridge ? [167, 270, 200, 158, 129, 205][form] : 155);
      const crag = rise > 48;
      const channel = lake ? 'turquoise' : pass ? 'sandLight' : valley ? 'glacierDeep' : form === 4 ? 'iceBlue' : form === 1 ? 'olive' : 'glacierDeep';
      const meadow = ridge && bed > 45 ? 'graniteLt' : 'emeraldLt';

      // A broken snow line, bright outcrop and recessed darker band follow
      // the same folds on both faces of each arête.
      const slope = (s, h) => point(x, bed + rise * h, bank + (side * edge - bank) * peak * s);
      const back = (s, h) => point(x, 10 + (crest - 10) * h,
        bank + (side * edge - bank) * (peak + (1 - peak) * s));
      // The Simien plateau has a nearly level grass roof above stepped
      // volcanic strata. Promontories project ahead of the central ravine.
      if (simien && side < 0) {
        // A deeply incised spur carries the upper cliff forward, with
        // isolated ribs below the lip and broken scree at its foot.
        const gully = Math.sin(0.107*x + 0.71*fold);
        const ledge = 0.5 + 0.104*fold + 0.054*rib + 0.042*gully;
        const shelf = 0.41 + 0.082*gully + 0.043*rib;
        const stage = (s,h) => point(x, bed+rise*h, bank-(edge+bank)*s);
        const bench = [
          point(x,bed,center), stage(0,0), stage(0.08,0.054),
          stage(0.29*ledge,0.11+0.039*fold), stage(0.48*ledge,0.23+0.064*rib),
          stage(0.55*ledge,shelf), stage(0.71*ledge,shelf+0.04),
          stage(0.76*ledge,0.63+0.079*fold), stage(0.86*ledge,0.68+0.072*fold),
          stage(0.9*ledge,0.83+0.037*rib), stage(ledge,0.96+0.018*rib),
          stage(ledge+0.028,0.99), stage(0.79,1), stage(0.93,0.97), point(x,10,-edge)
        ];
        const buttress = gully > 0.15 ? 'volcanicAsh' : 'basalt';
        strip(previous, bench, side, ['olive','olive','olive', rib > 0.3 ? 'volcanicAsh' : 'olive',
          buttress, rib < 0 ? 'olive' : 'volcanicAsh', buttress, fold > 0.51 ? 'olive' : buttress,
          'basalt', buttress, 'olive','olive','olive','volcanicAsh']);
        previous = bench;
        if (!t && Math.abs(x)<106 && index%3 === 1) {
          giantLobelia(ctx, bench[11], 0.41, true);
          if (ctx.hi) giantLobelia(ctx, bench[12], 0.34, false);
        }
        if (ctx.hi && rise > 80 && rib > -0.6) {
          const [u,v,w] = bench[4];
          addPoly(ctx, 'dodeca', 0.006, 'volcanicAsh', u, v, w, 1.4, 1.2+rib, 0.96, gully);
        }
        continue;
      }
      const row = [
        point(x, bed, center), point(x, bed, center + side * width * (0.46 + 0.16 * fold)), point(x, bed, bank),
        slope(0.23, 0.035), slope(0.46, 0.115 + 0.04 * rib), slope(0.62 + 0.065 * rib, 0.28 + 0.07 * fold),
        slope(0.66 + 0.065 * rib, 0.34 + 0.07 * fold), slope(0.75, 0.50 - 0.06 * fold),
        slope(0.84 + 0.059 * rib, (ridge ? 0.61 : 0.72) + 0.10 * fold + 0.11 * rib), slope(1, 1),
        back(0.25, 0.78 - 0.09 * rib), back(0.48, 0.52 + 0.06 * fold),
        back(0.68, 0.23 + 0.07 * rib), back(1, 0)
      ];
      const stone = crag ? 'granite' : 'olive';
      const seam = crag ? 'granite' : 'emerald';
      const cap = snow ? 'snow' : crag ? 'graniteLt' : 'emeraldLt';
      strip(previous, row, side, [
        lake ? 'oceanDeep' : channel, channel, pass ? 'steppeGrass' : meadow, meadow,
        crag ? 'graniteLt' : 'olive', crag && fold < 0.4 ? 'basalt' : seam, stone,
        crag && rib < -0.45 ? 'basalt' : stone,
        cap, cap, stone, seam, 'olive'
      ]);
      previous = row;

      // Seat the tree groups and talus on actual vertices, including on
      // steep slopes. Leave the view across the near shore unobstructed.
      if (Math.abs(x) > 113 || (lake && side > 0 && Math.abs(x) < 68)) continue;
      if (pass && !t && ctx.hi) {
        const [px, py, pz] = row[2];
        addCyl(ctx, 0.0009, 0.0012, 0.006, 5, 'whitewash', px, py - 0.001, pz);
        addCyl(ctx, 0.0009, 0.0009, 0.002, 5, 'vermilion', px, py + 0.005, pz);
      }
      if (simien) {
        if (!t && index%3 !== 0) giantLobelia(ctx, row[4], 0.56+0.13*rib, index%2);
        if (ctx.hi && t > 0.5 && index%3 === 1) giantLobelia(ctx, row[5], 0.36, false);
      } else if ((index + side) % 3 && bed < 45 && rise > 15 && t < 0.5 && (side < 0 || x < 65 || pass)) {
        const [px, py, pz] = row[t ? 4 : 3];
        addTree(ctx, 'pine', px, py - 0.002, pz, (t ? 0.26 : 0.43) + 0.09 * rib);
      } else if (ctx.hi && rise > 12 && rib > -0.2) {
        const [px, py, pz] = row[fold > 0 ? 4 : 3];
        addPoly(ctx, 'icosa', 0.004 + 0.002 * rib, fold > 0 ? 'granite' : 'graniteLt', px, py, pz, 1.3, 0.85, 1, fold);
      }
    }
  }
  if (lake && ctx.hi) {
    for (const [x, z, length] of [[-71, 35, 11], [-62, 41, 5], [25, 54, 15], [14, 60, 5], [53, 22, 8]]) {
      addPoly(ctx, 'octa', 0.001, 'saltMirror', ...point(x, 16.25, z), length, 0.3, 1, yaw);
    }
  }
  for (const [mat, vertices] of faces) {
    attachMesh(ctx, variant + '_' + (ridge ? form : 0) + '_' + steps + '_' + mat, () => {
      const geo = new BufferGeometry();
      geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
      geo.computeVertexNormals();
      return geo;
    }, mat);
  }
  return true;
}

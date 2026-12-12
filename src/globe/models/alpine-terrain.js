import { BufferGeometry, Float32BufferAttribute } from 'three';
import { addCyl, addPoly, addStrut, addTree, attachMesh } from './primitives.js';
import { terrainStrips } from './nature-relief.js';

// Ground, bedrock, seams and upper stone. Snow is placed by altitude and
// aspect rather than a cap repeated at the same fraction of every peak.
const swatches = {
  alpine: ['olive', 'granite', 'basalt', 'graniteLt'],
  lime: ['emeraldLt', 'graniteLt', 'granite', 'limestone'],
  ice: ['olive', 'granite', 'graniteLt', 'graniteLt'],
  gold: ['steppeGrass', 'adobe', 'sandLight', 'limestone'],
  clay: ['savannaGrass', 'adobe', 'roseStone', 'sandLight'],
  basalt: ['steppeGrass', 'basalt', 'granite', 'volcanicAsh'],
  pasture: ['olive', 'emerald', 'olive', 'steppeGrass'],
  rainforest: ['emerald', 'forestDark', 'emeraldLt', 'emerald'],
  jungle: ['forestDark', 'granite', 'basalt', 'olive'],
  grass: ['steppeGrass', 'granite', 'basalt', 'olive'],
  dry: ['sandLight', 'granite', 'sandstone', 'graniteLt']
};

const { PI, sin, cos, abs, max, min, hypot, exp, sqrt } = Math;
const bell = (u, v) => exp(-u * u - v * v);
function smooth(lo, hi, v) {
  const t = min(1, max(0, (v - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

// Interpolate the sketched contours several times along the slope. Lower
// contours have broader shoulders and drift away from the high arêtes.
function profile(heights, x, blur) {
  const last = heights.length - 1;
  const k = max(0, min(last - 0.0001, (x / 274 + 0.5) * last)), i = Math.floor(k), t = k - i;
  const a = heights[max(0, i - 1)], b = heights[i], c = heights[i + 1], d = heights[min(last, i + 2)];
  const curve = b + t * (c - b) + 0.5 * t * (1 - t) * ((2 * b - a - c) * (1 - t) + (2 * c - b - d) * t);
  return curve + blur * ((a + b + c + d) * 0.25 - curve);
}

const rise = { horn: 0.66, cirque: 0.615, granite: 0.59, mesa: 0.63, ravine: 0.63, meadow: 0.59, spire: 0.72, stratum: 0.61 };
const special = { Hallstatt: 0.54, 'Sulaiman-Too': 0.53, Isalo: 0.58, 'Le Morne': 0.59, 'Mont Blanc': 0.64 };
const strata = ['roseStone', 'sandLight', 'verdigris', 'dolomitePink', 'ochrePlaza', 'adobe', 'roseStone'];

// A surface shared by both the far and near slopes. Use a smoothly varying
// normal across the material boundaries, retaining a hint of the local facet.
export function drawSurface(ctx, key, columns, finish, rough) {
  const groups = new Map();
  const cells = columns[0].length;
  for (let i = 0; i < columns.length; i++) for (let j = 0; j < cells; j++) {
    const left = columns[max(0, i - 1)][j], right = columns[min(columns.length - 1, i + 1)][j];
    const up = columns[i][max(0, j - 1)], down = columns[i][min(cells - 1, j + 1)];
    const dz = (down[1] - up[1]) / (down[2] - up[2]);
    const dx = (right[1] - left[1] - dz * (right[2] - left[2])) / (right[0] - left[0]);
    const normal = hypot(dx, 1, dz);
    columns[i][j].push(-dx / normal, 1 / normal, -dz / normal);
  }
  function face(a, b, c) {
    const m = finish((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3, (a[4] + b[4] + c[4]) / 3);
    if (!groups.has(m)) groups.set(m, []);
    groups.get(m).push(a, b, c);
  }
  for (let i = 1; i < columns.length; i++) for (let j = 1; j < cells; j++) {
    const a = columns[i - 1][j - 1], b = columns[i - 1][j], c = columns[i][j - 1], d = columns[i][j];
    if (abs(a[1] - d[1]) < abs(b[1] - c[1])) {
      face(a, b, d); face(a, d, c);
    } else {
      face(a, b, c); face(c, b, d);
    }
  }
  for (const [material, vertices] of groups) {
    attachMesh(ctx, key+'_'+material, () => {
      const xyz = [];
      for (const v of vertices) xyz.push(v[0] / 1000, v[1] / 1000, v[2] / 1000);
      const geometry = new BufferGeometry();
      geometry.setAttribute('position', new Float32BufferAttribute(xyz, 3));
      geometry.computeVertexNormals();
      const n = geometry.attributes.normal;
      vertices.forEach((v, i) => {
        const weight = material === 'snow' ? 0.1 : rough;
        const x = weight * n.getX(i) + (1 - weight) * v[3];
        const y = weight * n.getY(i) + (1 - weight) * v[4];
        const z = weight * n.getZ(i) + (1 - weight) * v[5];
        const len = hypot(x, y, z);
        n.setXYZ(i, x / len, y / len, z / len);
      });
      return geometry;
    }, material);
  }
}

export function massif(ctx, id, [shape, color, snow, heights, cover, water]) {
  const [soil, rock, seam, summitRock] = swatches[color];
  const ice = id === 'Mont Blanc', village = id === 'Hallstatt', osh = id === 'Sulaiman-Too';
  const peninsula = id === 'Le Morne', gorge = id === 'Isalo';
  const cliff = shape === 'mesa', smoothDome = shape === 'granite' || shape === 'meadow';
  const snowfield = ice || id === 'Aoraki' || id === 'Tavan Bogd' || id === 'Rwenzori';
  const scale = special[id] || rise[shape];
  const phase = heights[1] * 0.08 + heights.at(-2) * 0.19;
  const n = ice ? (ctx.hi ? 95 : 45) : (ctx.hi ? 38 : 18) + heights.length;
  const m = ice ? (ctx.hi ? 67 : 29) : (ctx.hi ? 38 : 19);
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 32 : 16, water || soil);
  // A glacial trough turns towards the viewer, widening above its tongue.
  const blancIce = z => -31+13*sin(0.039*z+0.75);
  const trough = z => 6 + 13 * sin(0.043 * z + phase);
  const iceWidth = z => 6 + 19 * (1 - smooth(-39, 67, z));
  function level(x, z) {
    const radius = hypot(x, z);
    const flank = sin(x * 0.052 + phase) + 0.33 * cos(0.097 * x - z * 0.033);
    const spur = cos(0.104 * x + 0.039 * z + phase) + 0.4 * sin(0.162 * x + 0.154 * z);
    const crest = -50 + 16 * sin(phase + x * 0.034) + 6 * flank;
    const front = z > crest;
    const reach = front ? 112 + 22 * flank + 11 * spur : 93 - 10 * flank;
    const t = abs(z - crest) / reach;
    const blur = smoothDome ? 0.59 : shape === 'spire' ? 0.09 : 0.29;
    const u = x + (z - crest) * (0.16 * sin(phase + 0.05 * x) + 0.07 * spur);
    const summit = profile(heights, u, min(0.94, blur + t * 0.68));
    const ribs = 1 + (smoothDome ? 0.016 : 0.046) * spur + 0.027 * flank;
    let slope = 1 - smooth(0, 1, t);
    if (cliff) slope = 0.74 * (1 - smooth(0.24, 0.54, t)) + 0.26 * (1 - smooth(0.13, 1, t));
    if (shape === 'ravine') slope = 0.42 * slope + 0.21 * (1 - smooth(0.11, 0.28, t)) +
      0.25 * (1 - smooth(0.41, 0.56, t)) + 0.12 * (1 - smooth(0.7, 0.87, t));
    if (shape === 'horn' || shape === 'spire') slope = max(0, 1 - t)**(shape === 'horn' ? 1.29 : 1.84);
    if (shape === 'granite') slope = sqrt(max(0, 1 - t * t * 1.3));
    let h = summit * slope * ribs;
    // Real transverse ridges, offset from the central skyline. Leave the
    // valley mouth open for the approach road, farms and rivers.
    const shoulders = (36 + 14 * flank + 6 * spur) * bell((abs(x) - 85) / 36, (z - 2) / 64);
    h += max(0, shoulders) * (1 - 0.7 * slope);
    if (ice) {
      // The snow dome, Dôme du Goûter to its west and the serrated
      // Chamonix aiguilles share one backbone. A pair of icefalls cuts
      // that backbone into buttresses above the Arve floodplain.
      const back = -53 + 12*sin(0.065*x) + 0.12*x;
      const distance = abs(z-back);
      const crestline = profile(heights,x,0.06+0.47*smooth(3,72,distance));
      const rim = (1-smooth(105,143,radius))*(1-smooth(39,66,z));
      const slope = (z>back ? 1-smooth(0,117,distance) : 1-smooth(0,86,distance));
      const fold = x+0.22*z+3*sin(z*0.08);
      const crag = sin(fold*0.24)+0.44*sin(fold*0.42+z*0.024)+0.29*cos(0.52*x-0.18*z);
      const channel = min(abs(x-blancIce(z))/17,abs(x-blancIce(z)-72)/13);
      const snowcap = bell((x+34)/28,(z+56)/24);
      const rock = 15*crag+11*spur+6*cos(0.089*z+0.05*x);
      const aiguilles = 67*bell((x-65)/29,(z+6)/25)*(0.92+0.32*crag);
      const face = crestline*slope+17*snowcap+aiguilles+rock*(1-0.87*snowcap);
      const floor = 188-1.53*(z+47)+4*cos(z*0.48)+2*sin(x*0.4);
      const cut = smooth(-55,-22,z)*(1-smooth(0.18,1.26,channel));
      return 10+0.52*max(0,face-cut*(face-min(face*0.96,floor)))*rim;
    }
    if (snowfield) {
      const valley = bell((x - trough(z)) / (iceWidth(z) * 1.6), (z - 9) / 62);
      h = h * (1 - 0.25 * valley) + valley * max(0, 33 - z * 0.42);
    }
    if (village) {
      h = h * 0.74 + 56 * bell((x + 91) / 39, (z + 1) / 49) + 40 * bell((x - 92) / 39, (z + 23) / 54);
      h *= 1 - smooth(5, 44, z);
    }
    if (osh) h *= 1 - smooth(6, 38, z);
    if (gorge) {
      const valley = abs(x - 7 * sin(z * 0.064));
      h = (h * 0.71 + (93 + 7 * spur) * bell((abs(x) - 76) / 38, (z - 5) / 79)) *
        (0.12 + 0.88 * smooth(14, 61, valley));
    }
    if (peninsula) {
      const distance = hypot((x + 5) / 92, (z + 26) / 79) + 0.033 * spur;
      h = (147 + 7 * flank + 4 * spur) * (1 - smooth(0.48, 0.86, distance)) +
        (36 + 6 * spur) * (1 - smooth(0.51, 1.36, distance)) + 9 * bell((x - 47) / 48, (z - 55) / 51);
    }
    const rim = (1 - smooth(105, 143, radius)) * (1 - smooth(91, 107, z));
    return 9.8 + max(0, h) * rim * scale;
  }

  function finish(x, y, z, up) {
    const rib = sin(0.098 * x + phase + 0.061 * z) + 0.47 * cos(0.19 * z - 0.17 * x);
    const h = (y - 10) / scale;
    if (ice) {
      const channel = min(abs(x-blancIce(z))/13,abs(x-blancIce(z)-72)/9);
      if (channel<1 && z>-43 && z<48 && y>16)
        return channel>0.76 || sin(0.47*z+0.09*x)>0.69 ? 'iceBlue' : 'snow';
      if (y<16 || (y<38 && up>0.52)) return rib<0.12?'olive':'emerald';
      if (y>122+rib*6 || (y>78+rib*12 && up>0.48) || (y>53 && up>0.83)) return 'snow';
      if (y>82 && up>0.41) return 'graniteLt';
      return up<0.33 && rib<0.32 ? 'basalt' : 'granite';
    }
    if (shape === 'stratum') {
      const band = (0.54 * z + 0.13 * x + 0.48 * h + 6 * rib) / 13;
      return strata[((Math.floor(band) % 7) + 7) % 7];
    }
    if (snowfield && z > -54 && z < 66 && h > 6 && abs(x - trough(z)) < iceWidth(z)) {
      return rib < -0.61 || abs(x - trough(z)) > iceWidth(z) * 0.76 ? 'iceBlue' : 'snow';
    }
    const frost = snow + 16 * rib + 58 * (0.5 - up);
    if (snow && h > frost) return 'snow';
    if (gorge) return h < 9 ? 'sandLight' : h < 39 ? 'adobe' : up < 0.44 ? 'roseStone' : 'ochrePlaza';
    if (osh) return h < 11 ? 'steppeGrass' : up > 0.82 ? 'limestone' : up < 0.47 ? 'volcanicAsh' : 'graniteLt';
    if (peninsula) return h < 5 ? 'sandLight' : h < 52 || up > 0.64 ? (rib > 0 ? 'emerald' : 'olive') : up < 0.35 ? 'basalt' : 'granite';
    if (h < 8 && water === 'turquoise') return 'sandLight';
    if (color === 'rainforest' || color === 'pasture') return up > 0.76 ? summitRock : rib > 0 ? rock : soil;
    if (h < 20 || (h < (village ? 107 : 62) && up > 0.51 + rib * 0.09)) return soil;
    if (cliff && up > 0.68) return summitRock;
    if (smoothDome && up > 0.57) return summitRock;
    return up < 0.34 ? seam : rock;
  }

  const grid = [];
  for (let i = 0; i <= n; i++) {
    const x = (i * 2 / n - 1) * 141;
    const edge = sqrt(144**2 - x**2);
    const col = [];
    for (let j = 0; j <= m; j++) {
      const t = j / m;
      const z = -edge + (edge + min(edge, 107)) * (t + sin(PI * t) * sin(i * 5.3 + j * 1.83) * 0.21 / m);
      col.push([x, level(x, z), z]);
    }
    grid.push(col);
  }
  drawSurface(ctx, 'alpine_'+id+'_'+n, grid, finish, smoothDome ? 0.15 : 0.37);

  // Anchor detail in sampled terrain, with trees clustered at changes in
  // grade and boulders distributed into scree fans rather than a single row.
  const at = x => grid[Math.round((x / 141 + 1) * n / 2)];
  const detail = x => {
    const col = at(x);
    const peak = col.reduce((best, p, i) => p[1] > col[best][1] ? i : best, 0);
    const row = [];
    for (let j = 0; j <= 10; j++) {
      const k = j < 3 ? Math.floor(peak * j / 3) : peak + Math.round((m - peak - 2) * (j - 3) / 7);
      row.push(col[k].slice(0, 3).map(v=>v / 1000));
    }
    return row;
  };
  // Interpolate the same diagonal used by drawSurface. This keeps small
  // foundations and palm roots in contact on the coarser globe mesh too.
  detail.level = (x, z) => {
    const u = min(n - 0.00001, max(0, (x / 0.141 + 1) * n / 2));
    const i = Math.floor(u), t = u - i, v = z * 1000;
    const along = (a, b) => a + t * (b - a);
    let a = grid[i][0], c = grid[i + 1][0];
    for (let j = 1; j <= m; j++) {
      const b = grid[i][j], d = grid[i + 1][j];
      const near = along(a[2], c[2]), far = along(b[2], d[2]);
      if (v <= far) {
        const slash = abs(a[1] - d[1]) < abs(b[1] - c[1]);
        const l = slash ? a : b, r = slash ? d : c;
        const mid = along(l[2], r[2]), crest = along(l[1], r[1]);
        if (v <= near) return along(a[1], c[1]) / 1000;
        if (v < mid) return (crest + (along(a[1], c[1]) - crest) * (mid - v) / (mid - near)) / 1000;
        if (mid >= far) return crest / 1000;
        return (crest + (along(b[1], d[1]) - crest) * (v - mid) / (far - mid)) / 1000;
      }
      a = b; c = d;
    }
    return 0.012;
  };
  if (ice) return detail;
  let planted = 0;
  for (let step = 0; step < grid.length; step++) {
    // Alternate valley sides so the plant budget covers both foothills.
    const i = step % 2 ? grid.length - (step + 1) / 2 : step / 2;
    const col = grid[i];
    for (let j = 3; j < m; j++) {
      const [x, y, z,, up] = col[j];
      if (y < 15 || y > (village ? 72 : 48) || up < 0.41 || hypot(x, z) > 125) continue;
      const seed = sin(i * 791.5 + j * 31.7 + phase) * 203.71;
      const r = seed - Math.floor(seed);
      if (r > (ctx.hi ? 0.14 : 0.19)) continue;
      if (village && x < 43 && z > 0 || osh && z > 22 || snowfield && abs(x - trough(z)) < iceWidth(z) * 1.3) continue;
      const point = [x / 1000, y / 1000 - 0.0015, z / 1000];
      if (cover && planted < (ctx.hi ? 28 : 14) && r > 0.03) {
        const size = 0.26 + (seed - Math.floor(seed)) * 2.2;
        if (cover === 'palm' && (y > 23 || z < 0)) continue;
        if (cover === 'flowers') addPoly(ctx, 'icosa', 0.0035, i % 2 ? 'violetBloom' : 'sandLight', ...point);
        else if (cover === 'autumn') {
          addCyl(ctx, 0.0014, 0.0022, 0.016, 5, 'woodDark', ...point);
          addPoly(ctx, 'dodeca', 0.009, i % 2 ? 'vermilion' : 'terracotta', point[0], point[1] + 0.016, point[2], 1, 1.18, 1);
        } else addTree(ctx, cover, ...point, size);
        planted++;
      } else if (r < 0.029) {
        addPoly(ctx, 'dodeca', 0.004 + r * 0.16, rock, ...point, 1.1, 0.82, 1.24, seed);
      }
    }
  }
  return detail;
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

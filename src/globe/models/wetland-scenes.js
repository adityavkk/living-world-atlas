import * as THREE from 'three';
import {
  HALF_PI, TWO_PI, attachMesh, addBox, addCone, addCyl, addGableRoof, addPoly,
  addStrut, addTorus, addTree
} from './primitives.js';

const WATER = 0.012;

// Plan coordinates are thousandths of a model unit. Round each corner between
// successive midpoints so the same shore stays legible at either resolution.
function shore(ctx, id, outline, surface, top = 0.018) {
  const segments = ctx.hi ? 4 : 2;
  attachMesh(ctx, `wetland_${id}_${segments}`, () => {
    const shape = new THREE.Shape();
    const [x0, z0] = outline[0], [xn, zn] = outline.at(-1);
    shape.moveTo((x0 + xn) / 2, -(z0 + zn) / 2);
    outline.forEach(([x, z], i) => {
      const [u, v] = outline[(i + 1) % outline.length];
      shape.quadraticCurveTo(x, -z, (x + u) / 2, -(z + v) / 2);
    });
    // Distance to the nearest bank gives even narrow channels a gradual
    // slope. Stop the grid just below the waterline at the channel floor.
    const loop = shape.getPoints(segments);
    const box = new THREE.Box2().setFromPoints(loop);
    const step = ctx.hi ? 5 : 8;
    const vertices = [], indices = [];
    let previous;
    for (let z = -box.max.y-step; z <= -box.min.y+step; z += step) {
      const row = [];
      for (let x = box.min.x-step; x <= box.max.x+step; x += step) {
        let inside = false, distance = 20;
        for (let k = 1; k < loop.length; k++) {
          const a = loop[k-1], b = loop[k], dx = b.x-a.x, dz = a.y-b.y;
          const u = x-a.x, v = z+a.y;
          if ((v > 0) !== (v > dz) && u < dx*v/dz) inside = !inside;
          const t = THREE.MathUtils.clamp((u*dx+v*dz)/(dx*dx+dz*dz || 1), 0, 1);
          distance = Math.min(distance, Math.hypot(u-t*dx,v-t*dz));
        }
        const height = inside ? 2+(top*1000-12)*Math.sin(distance*Math.PI/40) : 0;
        const j = row.length, d = vertices.length/3;
        row.push(d);
        vertices.push(x,height,z);
        if (previous && j) {
          const a = previous[j-1], b = previous[j], c = row[j-1];
          if (height || vertices[a*3+1] || vertices[b*3+1] || vertices[c*3+1]) {
            indices.push(a,c,b,b,c,d);
          }
        }
      }
      previous = row;
    }
    const geo = new THREE.BufferGeometry();
    const compact = [], used = new Map();
    geo.setIndex(indices.map(k => {
      if (!used.has(k)) {
        used.set(k,compact.length/3);
        compact.push(vertices[k*3],vertices[k*3+1],vertices[k*3+2]);
      }
      return used.get(k);
    }));
    geo.setAttribute('position', new THREE.Float32BufferAttribute(compact,3));
    geo.computeVertexNormals();
    return geo.scale(0.001,0.001,0.001);
  }, surface, 0, 0.01);
}

function reeds(ctx, x, z, height, y = WATER) {
  for (const i of (ctx.hi ? [-2, -1, 0, 1, 2] : [-1, 0, 1])) {
    addCone(ctx, 0.004, height * (1 - 0.16 * Math.abs(i)), 4,
      i === 0 ? 'emerald' : i > 0 ? 'olive' : 'savannaGrass',
      x + i * 0.0035, y - 0.002, z + (i % 2) * 0.003, i * 0.09, 0, -i * 0.22);
  }
  if (ctx.hi) {
    addCyl(ctx, 0.0009, 0.0013, height, 4, 'olive', x + 0.005, y - 0.001, z);
    addCyl(ctx, 0.0016, 0.0018, 0.01, 5, 'woodWarm', x + 0.005, y + height - 0.005, z);
  }
}

function ripple(ctx, x, z, radius, y = WATER, start = 0.4) {
  addTorus(ctx, radius, 0.0009, 4, ctx.hi ? 12 : 6, 'saltMirror', x, y + 0.0003, z, HALF_PI, 0, start, 1.95);
}

function egret(ctx, x, z, side, y = WATER) {
  const point = (dx, dy) => [x + side * dx, y + dy, z];
  for (const d of [-1, 1]) {
    addStrut(ctx, [x + d * 0.003, y, z + d * 0.002], point(0, 0.019), 0.0016, 0.0016, 'woodDark');
  }
  addPoly(ctx, 'icosa', 0.008, 'whitewash', ...point(0, 0.021), 1.65, 0.85, 0.84);
  addStrut(ctx, point(0.007, 0.021), point(0.004, 0.034), 0.0045, 0.0045, 'whitewash');
  addStrut(ctx, point(0.004, 0.033), point(0.01, 0.041), 0.004, 0.004, 'whitewash');
  addPoly(ctx, 'icosa', 0.0045, 'whitewash', ...point(0.01, 0.041), 1.24);
  addCone(ctx, 0.0022, 0.011, 5, 'ochrePlaza', ...point(0.014, 0.041), 0, 0, -side * 1.47);
  if (ctx.hi) {
    addBox(ctx, 0.0015, 0.0015, 0.009, 'pitchTar', ...point(0.011, 0.0415));
    ripple(ctx, x, z, 0.014, y);
  }
}

function taperedTube(curve, steps, radius, sides, taper, cap = false) {
  const tube = new THREE.TubeGeometry(curve, steps, radius, sides);
  const position = tube.attributes.position, vertex = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const center = curve.getPointAt(i / steps);
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      vertex.fromBufferAttribute(position, k).lerp(center, taper(i / steps));
      position.setXYZ(k, vertex.x, vertex.y, vertex.z);
    }
  }
  if (cap) {
    const indices = Array.from(tube.index.array), end = steps * (sides + 1);
    for (let j = 1; j < sides - 1; j++) {
      indices.push(0, j, j + 1, end, end + j + 1, end + j);
    }
    tube.setIndex(indices);
  }
  tube.computeVertexNormals();
  return tube.scale(0.001, 0.001, 0.001);
}

// The upper ends of each arch disappear inside the trunk. The lower ends
// narrow and plunge under the tide, leaving open water between the roots.
function propRoot(steps) {
  const curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0, 44, 0), new THREE.Vector3(17, 28, 0),
    new THREE.Vector3(34, 33, 6), new THREE.Vector3(41, -4, 0)
  );
  return taperedTube(curve, steps, 5, 5, t => 0.52 * t);
}

function mangrove(ctx) {
  shore(ctx, 'tide', [[-140, 0], [-84, -114], [8, -132], [117, -66], [135, 24],
    [75, 81], [37, 72], [75, 20], [-7, 25], [-68, 105], [-122, 56]], 'turquoise', 0.014);
  // Some stands extend into the channel, others leave a wide tidal pool.
  const stand = [[-0.046, -0.018, 1.32, 0.2], [0.037, -0.061, 1, 0.8],
    [0.079, 0.015, 0.86, 1.4]];
  if (ctx.form % 3 !== 1) stand.push([-0.09, 0.049, 0.69, 0.4]);
  if (ctx.form % 3 === 0) stand.push([0.014, 0.014, 0.61, 1.1]);
  for (const [x, z, s, yaw] of stand) {
    const count = ctx.hi ? 7 : 4, steps = ctx.hi ? 7 : 3;
    for (let i = 0; i < count; i++) {
      const a = yaw + i * TWO_PI / count;
      const span = s * (0.94 + 0.14 * Math.cos(i * 3));
      attachMesh(ctx, 'mangroveRoot_' + steps, () => propRoot(steps), i % 2 ? 'woodWarm' : 'woodDark',
        x, 0.014, z, 0, a, 0, span, i % 2 ? s : 0.8 * s, span);
    }
    addCyl(ctx, 0.005 * s, 0.009 * s, 0.044 * s, 7, 'woodDark', x, 0.014 + 0.03 * s, z);
    const y = 0.014 + 0.082 * s;
    addPoly(ctx, 'dodeca', 0.037 * s, 'emerald', x, y, z, 1.24, 0.92, 1.15, yaw);
    for (let i = 0; i < (ctx.hi ? 6 : 3); i++) {
      const a = yaw + i * 2.4;
      const u = x + 0.034 * s * Math.cos(a), v = z + 0.034 * s * Math.sin(a);
      const h = y - s * (0.006 + 0.011 * Math.cos(a * 2));
      addStrut(ctx, [x, y - 0.035 * s, z], [u, h, v], 0.006 * s, 0.006 * s, 'woodDark');
      addPoly(ctx, 'icosa', 0.027 * s, h < y ? 'forestDark' : 'emeraldLt', u, h, v, 1.26, 0.84, 1, a);
    }
    if (ctx.hi) ripple(ctx, x, z, 0.047 * s, 0.014, yaw);
  }
  egret(ctx, 0.012, 0.073, -1);
  reeds(ctx, -0.052, 0.089, 0.04);
}

function hulaFlyway(ctx) {
  // A broad, open roost ringed by papyrus and two low bars. Migrating
  // cranes fly with necks outstretched and long feet trailing the wings.
  shore(ctx, 'hulaWest', [[-125,63],[-143,4],[-92,-107],[-59,-118],[-78,-46],
    [-43,4],[-89,9],[-76,61]], 'olive');
  shore(ctx, 'hulaEast', [[-52,-111],[11,-143],[115,-68],[132,28],[94,54],
    [68,-12],[84,-39],[31,-81]], 'emeraldLt');
  for (let i = 0; i < 15; i++) {
    const t = i/14;
    reeds(ctx, -0.098+0.011*Math.sin(7*t), t*0.106-0.061, 0.019+0.008*Math.cos(i), 0.013);
    reeds(ctx, 0.093-0.063*t*t, 0.021-0.12*t, 0.024+0.01*Math.sin(i), 0.013);
  }
  for (const [x,z,dir] of [[-0.057,0.068,1], [-0.029,0.089,1], [0.047,0.039,-1]]) egret(ctx,x,z,dir);
  for (let i = -2; i <= 2; i++) {
    const x = 0.054 - 0.053*Math.abs(i), z = i*0.043 - 0.015;
    const y = 0.108 - 0.012*Math.abs(i), angle = 0.63*Math.cos(i*2.1);
    addPoly(ctx, 'icosa', 0.004, 'graniteLt', x, y, z, 2.7, 0.75, 1);
    addStrut(ctx, [x,y,z], [x+0.021,y+0.004,z], 0.002, 0.002, 'pitchTar');
    addPoly(ctx, 'icosa', 0.0026, 'whitewash', x+0.021, y+0.004, z, 1.2, 1, 1);
    addStrut(ctx, [x+0.022,y+0.004,z], [x+0.029,y+0.003,z], 0.001, 0.0008, 'ochrePlaza');
    for (const side of [-1,1]) {
      const shoulder = z + side*0.013;
      addPoly(ctx, 'icosa', 0.005, 'graniteLt', x, y+0.001, z+side*0.008, 1.65, 0.35, 2.3);
      for (let j = -2; j <= 2; j++) {
        const length = 0.0115 - 0.0009*Math.abs(j);
        const reach = angle + j*0.045;
        const feather = addPoly(ctx, 'icosa', length, j === 2 ? 'granite' : 'pitchTar',
          x-0.002+j*0.0026, y+0.001+length*0.76*Math.sin(reach),
          shoulder+side*length*0.76*Math.cos(reach), 0.19, 0.085, 1.23, side*(0.12*j-0.18));
        feather.rotation.x = -side*reach;
      }
      addStrut(ctx, [x-0.007,y,z], [x-0.024,y-0.002,z+side*0.002], 0.0008, 0.0008, 'woodDark');
    }
  }
}

function delta(ctx) {
  if (ctx.form === 6) return hulaFlyway(ctx);
  // The channel winds behind the central bar and divides again at its toe.
  shore(ctx, 'west', [[-140, 12], [-121, -78], [-57, -123], [-35, -101], [-78, -54],
    [-93, -9], [-61, 31], [-66, 86], [-112, 71]], 'emerald');
  const channel = ctx.form % 3;
  if (channel === 1) {
    // A cross-cut separates the lower reed bed from the wooded island.
    shore(ctx, 'upperBar', [[-62,-55], [-4,-90], [22,-44], [-12,-9], [-25,14], [-79,-5]], 'emeraldLt');
    shore(ctx, 'lowerBar', [[-39,22], [-11,24], [9,48], [-28,113], [-42,86]], 'olive');
    reeds(ctx, -0.027, 0.073, 0.044, 0.014);
  } else if (channel === 2) {
    shore(ctx, 'forkBar', [[-62,-55], [-4,-90], [17,-36], [-16,0], [8,44], [-9,73],
      [-24,43], [-29,94], [-45,82], [-35,34], [-79,-5]], 'emeraldLt');
    addTree(ctx, 'broadleaf', -0.015, 0.014, -0.056, 0.85);
    addTree(ctx, 'broadleaf', -0.048, 0.014, -0.007, 0.72);
  } else {
    shore(ctx, 'bar', [[-62, -55], [-4, -90], [22, -44], [-16, 0], [10, 48], [-28, 113],
      [-42, 86], [-35, 34], [-79, -5]], 'emeraldLt');
  }
  shore(ctx, 'east', [[-8, -124], [48, -127], [111, -73], [98, -32], [56, -42],
    [43, -4], [14, 6], [51, -63]], 'olive');
  shore(ctx, 'south', [[43, 21], [119, -22], [137, 25], [89, 80], [34, 111],
    [12, 97], [53, 62]], 'emerald');
  for (const [x, z, s] of [[-0.102, -0.042, 1.15], [-0.085, -0.066, 0.86],
    [0.034, -0.096, 1.35], [0.069, -0.081, 0.95], [-0.034, -0.025, 1]]) {
    addTree(ctx, 'broadleaf', x, 0.014, z, s);
  }
  for (const [x, z, h] of [[-0.096, 0.037, 0.049], [-0.083, 0.053, 0.034], [-0.019, 0.043, 0.032],
    [0.091, 0.023, 0.045], [0.074, 0.046, 0.033], [0.054, 0.069, 0.024]]) {
    reeds(ctx, x, z, h, 0.014);
  }
  if (ctx.form === 7) {
    // A mokoro in the main channel, with a long punting pole.
    boat(ctx, 0.024, 0.042, 1.62);
    addStrut(ctx,[0.032,0.012,0.073],[0.033,0.064,0.019],0.002,0.002,'woodDark');
    egret(ctx, -0.055, 0.016, 1);
    return;
  }
  egret(ctx, 0.024, 0.034, -1);
  egret(ctx, -0.002, 0.095, 1);
  if (ctx.hi) egret(ctx, -0.054, 0.035, 1);
  ripple(ctx, -0.068, -0.043, 0.022);
}

function confluence(ctx) {
  shore(ctx, 'tributary', [[0, -120], [72, -118], [111, -84], [132, -23], [124, 66],
    [67, 116], [7, 139], [-13, 126], [26, 72], [-21, 33], [7, 0]], 'turquoise', 0.013);
  shore(ctx, 'fork', [[-57, -123], [12, -144], [47, -125], [39, -78], [4, -51],
    [4, 3], [-16, -17], [-27, -70]], 'emerald');
  shore(ctx, 'left', [[-102, -96], [-58, -42], [-44, 28], [-74, 55], [-56, 132],
    [-112, 91], [-149, 13]], 'olive');
  shore(ctx, 'right', [[131, -64], [147, 10], [113, 89], [39, 135], [67, 72],
    [51, 33], [51, -12]], 'emeraldLt');
  for (const [x, z, s] of [[-0.015, -0.099, 1.45], [0.017, -0.089, 1.04], [-0.007, -0.054, 0.88],
    [-0.097, -0.021, 1.18], [-0.08, 0.007, 1.42], [-0.093, 0.048, 0.92],
    [0.104, 0.009, 1.21], [0.083, 0.036, 1], [0.083, 0.072, 0.77]]) {
    addTree(ctx, 'tropical', x, 0.014, z, s);
  }
  reeds(ctx, -0.09, 0.073, 0.032, 0.014);
  reeds(ctx, 0.07, 0.013, 0.024, 0.014);
  ripple(ctx, -0.042, 0.039, 0.027, WATER, -0.84);
  ripple(ctx, 0.025, -0.04, 0.023, 0.013);
}

// Bundles sweep upward at both ends of a totora boat. A dugout uses one
// shallower hull with a dark recess under the cross benches.
function boat(ctx, x, z, yaw, reed = false) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const point = (u, y, v) => [x + u * c + v * s, y, z - u * s + v * c];
  const steps = ctx.hi ? 18 : 8;
  for (const side of (reed ? [-1, 1] : [0])) {
    attachMesh(ctx, `wetlandBoat_${reed}_${steps}`, () => {
      const path = reed
        ? [[-51, 32], [-54, 22], [-45, 9], [-30, 3], [0, 2], [30, 3], [45, 9], [54, 22], [51, 32]]
        : [[-43, 12], [-31, 5], [0, 1], [31, 5], [43, 12]];
      const curve = new THREE.CatmullRomCurve3(path.map(([a, b]) => new THREE.Vector3(a, b, 0)));
      return taperedTube(curve, steps, 8, 7, t => 0.9 * (2 * t - 1) ** 4, true);
    }, reed ? 'ochrePlaza' : 'woodWarm', ...point(0, WATER, side * 0.007), 0, yaw);
  }
  if (!reed) {
    addPoly(ctx, 'icosa', 0.006, 'woodDark', x, 0.021, z, 5.7, 0.44, 1.04, yaw);
  }
  for (const u of [-0.016, 0.016]) {
    addBox(ctx, 0.007, 0.0026, reed ? 0.029 : 0.015, reed ? 'sandLight' : 'adobe', ...point(u, 0.022, 0), 0, yaw);
  }
  if (ctx.hi) {
    addStrut(ctx, point(-0.026, 0.025, -0.007), point(0.014, 0.025, 0.022), 0.002, 0.002, 'woodDark');
    addPoly(ctx, 'icosa', 0.004, 'woodWarm', ...point(0.014, 0.025, 0.022), 1, 0.43, 2.1, yaw + 0.94);
  }
}

function village(ctx) {
  const deck = 0.053;
  for (const [x, z, h, wall, roof] of [
    [-0.075, -0.008, 0.039, 'adobe', 'terracotta'],
    [0, -0.069, 0.049, 'woodWarm', 'savannaGrass'],
    [0.075, -0.019, 0.034, 'sandLight', 'slateBlue']
  ]) {
    for (const dx of [-0.027, 0.027]) for (const dz of [-0.024, 0.024]) {
      addCyl(ctx, 0.0031, 0.0038, deck - WATER, 5, 'woodDark', x + dx, WATER, z + dz);
    }
    addBox(ctx, 0.068, 0.006, 0.062, 'woodWarm', x, deck - 0.006, z);
    addBox(ctx, 0.054, h, 0.042, wall, x, deck, z - 0.006);
    addBox(ctx, 0.014, 0.025, 0.003, 'woodDark', x, deck, z + 0.015);
    addGableRoof(ctx, 0.066, 0.057, 0.029, roof, x, deck + h, z - 0.006);
    if (ctx.hi) {
      addBox(ctx, 0.056, 0.014, 0.012, 'archShadow', x, deck + 0.01, z - 0.006);
      addBox(ctx, 0.069, 0.003, 0.004, 'woodDark', x, deck + h + 0.027, z - 0.006);
    }
    for (const side of [-1, 1]) {
      addBox(ctx, 0.01, 0.013, 0.044, 'windowAmber', x + side * 0.017, deck + 0.01, z - 0.006);
      if (!ctx.hi) continue;
      addStrut(ctx, [x + side * 0.027, WATER + 0.009, z + 0.024],
        [x - side * 0.027, deck - 0.006, z + 0.024], 0.0028, 0.003, 'woodWarm');
      addBox(ctx, 0.003, 0.016, 0.003, 'woodDark', x + side * 0.027, deck, z + 0.027);
      addBox(ctx, 0.021, 0.002, 0.003, 'woodWarm', x + side * 0.019, deck + 0.014, z + 0.027);
    }
  }
  // Plank walkways run from the back house to the two landing stages.
  for (const side of [-1, 1]) {
    addBox(ctx, 0.048, 0.004, 0.013, 'adobe', side * 0.04, deck - 0.005, -0.036, 0, -side * 0.44);
    addBox(ctx, 0.004, 0.047, 0.004, 'woodDark', side * 0.04, WATER, -0.036);
    if (ctx.hi) addStrut(ctx, [0.075 + side * 0.009, deck, 0.012], [0.075 + side * 0.009, WATER, 0.039], 0.003, 0.003, 'woodDark');
  }
  if (ctx.hi) for (let i = 0; i < 5; i++) {
    addBox(ctx, 0.02, 0.0024, 0.005, 'adobe', 0.075, 0.019 + i * 0.007, 0.034 - i * 0.0046);
  }
  boat(ctx, -0.049, 0.067, 0.24);
  boat(ctx, 0.059, 0.079, -0.42);
  reeds(ctx, -0.114, 0.043, 0.042);
  reeds(ctx, 0.11, 0.042, 0.034);
}

function reedIslands(ctx) {
  for (const [x, z, r] of [[-0.047, -0.029, 0.077], [0.073, -0.017, 0.052]]) {
    const n = ctx.hi ? 15 : 9;
    addCyl(ctx, r, r * 0.96, 0.013, n, 'savannaGrass', x, 0.01, z);
    addCyl(ctx, r * 0.97, r, 0.005, n, 'sandLight', x, 0.023, z);
    if (ctx.hi) for (let i = -7; i <= 7; i++) {
      const dz = r * i / 8;
      const span = 2 * Math.sqrt((r * 0.94) ** 2 - dz ** 2);
      addBox(ctx, span, 0.0016, 0.002, 'ochrePlaza', x, 0.027, z + dz);
    }
  }
  for (const [x, z, r] of [[-0.07, -0.045, 0.029], [-0.014, -0.018, 0.022], [0.072, -0.027, 0.026]]) {
    const n = ctx.hi ? 16 : 8, top = 0.028 + r * 1.16;
    addCyl(ctx, r * 0.94, r, r * 1.16, n, 'ochrePlaza', x, 0.028, z);
    addBox(ctx, r * 0.51, r * 0.89, 0.006, 'woodDark', x, 0.028, z + r * 0.94);
    addCone(ctx, r * 1.27, r * 1.52, n, 'savannaGrass', x, top, z);
    addCone(ctx, r * 0.98, r * 1.35, n, 'sandLight', x, top + r * 0.4, z);
    if (ctx.hi) for (let i = 1; i < n; i++) {
      const a = i * TWO_PI / n;
      addStrut(ctx, [x + r * 1.26 * Math.sin(a), top, z + r * 1.26 * Math.cos(a)],
        [x, top + r * 1.74, z], 0.0016, 0.0016, 'ochrePlaza');
    }
  }
  reeds(ctx, -0.102, 0.012, 0.042, 0.028);
  reeds(ctx, 0.103, 0.004, 0.038, 0.028);
  boat(ctx, 0.008, 0.085, 0.18, true);
  ripple(ctx, -0.047, 0.096, 0.019);
}

const scenes = { mangrove, delta, confluence, stilt_village: village, reed_islands: reedIslands };

export function wetlandScene(ctx, variant) {
  if (!Object.hasOwn(scenes, variant)) return false;
  addCyl(ctx, 0.15, 0.15, WATER, ctx.hi ? 24 : 14, 'oceanDeep');
  scenes[variant](ctx);
  return true;
}

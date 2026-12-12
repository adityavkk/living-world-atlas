import * as THREE from 'three';
import {
  HALF_PI, TWO_PI, addBox, addCyl, addGableRoof, addPoly, addSphere, addStrut,
  addTorus, addTree, attachMesh
} from './primitives.js';

const scenes = { sculpture_garden: sculptureGarden, reef_shelf: reefShelf, whale_bay: whaleBay, archipelago, blowholes, causeway };

export function reefScene(ctx, variant) {
  if (!Object.hasOwn(scenes, variant)) return false;
  addCyl(ctx, 0.144, 0.15, 0.012, ctx.hi ? 26 : 14, 'oceanDeep');
  scenes[variant](ctx);
  return true;
}

function surf(ctx, x, z, r, start, arc, y = 0.013) {
  addTorus(ctx, r, 0.0018, 4, ctx.hi ? 13 : 6, 'waterFoam', x, y, z, HALF_PI, 0, start, arc);
}

// Tapered stems and jets share the same small set of unit-length cylinders.
const up = new THREE.Vector3(0, 1, 0);
function taper(ctx, from, to, radius, mat, ratio = 0.62) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const mesh = addCyl(ctx, ratio, 1, 1, ctx.hi ? 7 : 5, mat, from.x, from.y, from.z);
  mesh.scale.set(radius, dir.length(), radius);
  mesh.quaternion.setFromUnitVectors(up, dir.normalize());
}

function staghorn(ctx, x, z, s, mat, yaw) {
  const point = (r, h, a) => new THREE.Vector3(x + s * r * Math.cos(a), 0.019 + s * h, z + s * r * Math.sin(a));
  const fork = point(0.003, 0.022, yaw);
  taper(ctx, point(0, 0, yaw), fork, 0.009 * s, mat);
  const arms = ctx.hi ? 7 : 4;
  for (let i = 0; i < arms; i++) {
    const a = yaw + i * 2.4;
    const spread = 0.011 + 0.005 * (i % 4);
    const height = 0.039 + 0.009 * Math.sin(1.7 * i);
    const elbow = point(spread, height, a);
    taper(ctx, fork, elbow, 0.0057 * s, mat);
    for (const side of [-1, 1]) {
      const tip = point(spread + 0.007, height + 0.019 + side * 0.005, a + side * 0.31);
      taper(ctx, elbow, tip, 0.0039 * s, mat);
      if (ctx.hi) addSphere(ctx, 0.0026 * s, 5, 3, 'dolomitePink', tip.x, tip.y, tip.z, 1, 1.35, 1);
    }
  }
}

function tableCoral(ctx, x, z, s) {
  addCyl(ctx, 0.009 * s, 0.012 * s, 0.036 * s, 6, 'roseStone', x, 0.016, z);
  for (let i = 0; i < (ctx.hi ? 5 : 3); i++) {
    const a = 2.4 * i;
    const cx = x + 0.012 * s * Math.cos(a), cz = z + 0.012 * s * Math.sin(a);
    const y = 0.022 + s * (0.008 + i * (ctx.hi ? 0.005 : 0.009));
    addPoly(ctx, 'dodeca', 0.023 * s, i % 2 ? 'ochrePlaza' : 'pastelCoral', cx, y, cz, 1.15, 0.24, 0.9, a);
    if (ctx.hi) for (let j = 0; j < 7; j++) {
      const b = a + 0.4 * (j - 3);
      addPoly(ctx, 'icosa', 0.0026 * s, 'sandLight', cx + Math.cos(b) * 0.017 * s, y + 0.003 * s,
        cz + Math.sin(b) * 0.014 * s, 1, 1.45, 1);
    }
  }
}

function fish(ctx, x, z, r, mat) {
  const start = ctx.group.children.length;
  const y = 0.021 + r * 1.48;
  addSphere(ctx, r, ctx.hi ? 10 : 6, ctx.hi ? 6 : 4, mat, x, y, z, 1.43, 0.83, 0.44);
  addCyl(ctx, 0.12 * r, 0.81 * r, 1.05 * r, 4, mat, x - 2.1 * r, y, z, 0, 0, -HALF_PI).scale.z = 0.3;
  if (!ctx.hi) return;
  addPoly(ctx, 'octa', r, mat, x - 0.26 * r, y + 0.67 * r, z, 0.67, 0.56, 0.12);
  for (const offset of [-0.63, 0.44]) {
    addSphere(ctx, r, 8, 6, 'whitewash', x + offset * r, y, z, 0.17, 0.81, 0.45);
  }
  for (const side of [-1, 1]) addSphere(ctx, 0.14 * r, 6, 4, 'pitchTar', x + 0.81 * r, y + 0.14 * r, z + side * 0.34 * r);
  // Keep the diorama flat for normal batching. The dive view can regroup each swimmer.
  for (const part of ctx.group.children.slice(start)) part.userData.swimmer = start;
}

function reefShelf(ctx) {
  addCyl(ctx, 0.123, 0.132, 0.005, ctx.hi ? 24 : 14, 'turquoise', 0, 0.01);
  addCyl(ctx, 0.08, 0.084, 0.003, 14, 'saltMirror', 0, 0.014, 0.019).scale.z = 0.78;
  // Each plan places colonies directly on the raised ledge. Leave the
  // middle of the dive clear for the animated school.
  const form = ctx.form || 0;
  const [start, span, count, width, depth, colonies] = [
    [2.3, 4.84, 12, 93, 83, 't-s-t--s-t-s'],
    [2.8, 3.3, 10, 98, 69, 's-s-s-f-t-'],
    [1.7, 4.1, 11, 87, 85, 'tt--t-t-s-f'],
    [3.2, 4.2, 10, 91, 80, 'f-s-f-s-s-'],
    [2.4, 3.5, 9, 85, 82, 's-f-f-t-f'],
    [2.6, 4.6, 12, 91, 75, 't-s-f--f-t-f']
  ][form];
  for (let i = 0; i < count; i++) {
    const a = start + span*i/(count-1);
    const x = width * Math.cos(a)/1000, z = depth * Math.sin(a)/1000;
    addPoly(ctx, 'dodeca', 0.032, i % 3 ? 'sandLight' : 'travertineLt', x, 0.016, z, 0.95, 0.37, 1.18, -a);
    if (ctx.hi) for (let j = 0; j < 4; j++) {
      const b = 2.4 * j + a;
      addPoly(ctx, 'icosa', 0.01, j % 2 ? 'terracotta' : 'ochrePlaza',
        x + 0.017 * Math.cos(b), 0.025, z + 0.018 * Math.sin(b), 1.4, 0.78, 1, b);
    }
    const scale = 0.98 - 0.27*Math.sin(a) + 0.14*Math.cos(i*2.2);
    if (colonies[i] === 's') staghorn(ctx, x, z, scale, (i+form)%3 ? 'coralPink' : 'violetBloom', a);
    if (colonies[i] === 't') tableCoral(ctx, x, z, scale);
    if (colonies[i] === 'f') seaFan(ctx, x, z, scale, Math.sin(a*2)*0.77);
  }
  const school = [3,5,2,6,3,4][form];
  for (let i = 0; i < (ctx.hi ? school : 2); i++) {
    fish(ctx, 0.026*Math.cos(form+i*2.4), 0.013*i-0.012, 0.014-i*0.0013,
      i%2 ? 'vermilion' : form%2 ? 'slateBlue' : 'gold');
  }
}

// Flattened branching fans grow perpendicular to the current.
function seaFan(ctx, x, z, size, yaw) {
  const point = (u,h) => new THREE.Vector3(x+size*u*Math.cos(yaw), 0.019+size*h, z+size*u*Math.sin(yaw));
  const joint = point(0,0.021);
  taper(ctx,point(0,0),joint,0.006*size,'terracotta');
  const n = ctx.hi ? 5 : 3;
  for (let j = -n; j <= n; j++) {
    const a = 1.09*j/n;
    const fork = point(0.024*Math.sin(a),0.021+0.033*Math.cos(a));
    taper(ctx,joint,fork,0.0036*size,'coralPink');
    for (const side of [-1,1]) {
      const tip = point(0.036*Math.sin(a+side*0.08),0.024+0.053*Math.cos(a+side*0.08));
      taper(ctx,fork,tip,0.0026*size,'pastelCoral',0.32);
    }
  }
}

// Narrow feet, overhanging stone, and clumps of foliage following each ridge.
function islet(ctx, x, z, r, h, yaw) {
  addCyl(ctx, r * 1.21, r * 1.29, 0.004, 11, 'turquoise', x, 0.01, z, 0, yaw).scale.z = 0.89;
  addPoly(ctx, 'dodeca', r, 'sandLight', x, 0.014, z, 1.14, 0.19, 0.86, yaw);
  addCyl(ctx, r * 0.98, r * 0.79, h * 0.58, 8, 'basalt', x, 0.013, z, 0, yaw).scale.z = 0.82;
  addPoly(ctx, 'dodeca', r, 'granite', x, 0.014 + h * 0.5, z, 1.05, h * 0.47 / r, 0.91, yaw);
  addPoly(ctx, 'icosa', r, 'forestDark', x, 0.015 + h * 0.77, z, 0.97, 0.53, 0.83, yaw);
  for (let i = 0; i < (ctx.hi ? 13 : 5); i++) {
    const a = 2.4 * i + yaw;
    const d = Math.sqrt(i / (ctx.hi ? 13 : 5));
    const cx = x + Math.cos(a) * r * d * 0.79, cz = z + Math.sin(a) * r * d * 0.66;
    const y = 0.016 + h * (1.02 - d * 0.34) + r * 0.1 * Math.cos(3 * a);
    addPoly(ctx, 'icosa', r * (ctx.hi ? 0.34 : 0.46), i % 3 ? 'emerald' : 'emeraldLt', cx, y, cz, 1, 1.04, 1, a);
    if (ctx.hi && i % 2) addPoly(ctx, 'icosa', r * 0.29, 'graniteLt',
      x + Math.cos(a) * r * 0.78, 0.016 + h * 0.47, z + Math.sin(a) * r * 0.64, 0.77, h * 1.28 / r, 0.78, -a);
  }
}

function archipelago(ctx) {
  const form = ctx.form || 0;
  const heights = [[0.052, 0.034, 0.031], [0.108, 0.049, 0.069], [0.031, 0.081, 0.04],
    [0.087, 0.108, 0.055], [0.061, 0.024, 0.048], [0.137, 0.112, 0.131]][form];
  islet(ctx, -0.043, -0.052, 0.054, heights[0], 0.46);
  if (form !== 1) islet(ctx, 0.059, -0.065, 0.041, heights[1], -0.85);
  islet(ctx, 0.078, 0.025, 0.045, heights[2], -0.7);
  if (form !== 2 && form !== 3) islet(ctx, -0.088, 0.033, 0.035, 0.051, 1.12);
  // A broken line of cays across the northern pass, or a low spit
  // sheltering the western side of the lagoon.
  if (form === 1) {
    islet(ctx, 0.021, -0.096, 0.022, 0.016, -0.38);
    islet(ctx, 0.064, -0.074, 0.015, 0.011, -0.77);
    surf(ctx, 0.021, -0.096, 0.03, 1.05, 1.56);
  } else if (form === 3) {
    for (let i = 0; i < 6; i++) {
      const x = -0.092 + i*i*0.0016, z = 0.007 + i*0.012;
      addPoly(ctx, 'dodeca', 0.018, 'sandLight', x, 0.014, z, 0.82, 0.28, 1.21, i*0.17);
      if (i < 4) addPoly(ctx, 'icosa', 0.013, 'olive', x, 0.019, z, 0.81, 0.71, 1.22);
    }
    surf(ctx, -0.053, 0.014, 0.057, 2.39, 1.23);
  }
  islet(ctx, -0.016, 0.089, 0.031, 0.035, -0.1);
  surf(ctx, -0.043, -0.052, 0.067, 1.52, 1.42);
  surf(ctx, 0.078, 0.025, 0.054, 0.36, 1.36);
  if (ctx.hi) {
    addTree(ctx, 'palm', -0.021, 0.048, 0.089, 0.72);
    addTree(ctx, 'palm', -0.001, 0.041, 0.085, 0.55);
    surf(ctx, -0.016, 0.089, 0.039, 0.68, 1.6);
  }
}

// Elliptical sections along X describe the arched back and the paired flukes.
// Each row gives the station, height, vertical radius and half-width.
function whaleShape(ctx, name, sections, x, y, z, yaw = 0) {
  const n = ctx.hi ? 16 : 8;
  attachMesh(ctx, 'humpback_' + name + n, () => {
    const vertices = [], indices = [];
    sections.forEach(([station, rise, height, width], i) => {
      for (let j = 0; j < n; j++) {
        const a = j * TWO_PI / n;
        vertices.push(station, rise + height * Math.cos(a), width * Math.sin(a));
        if (!i) continue;
        const p = (i - 1) * n + j, q = (i - 1) * n + (j + 1) % n;
        indices.push(p, q, p + n, p + n, q, q + n);
      }
    });
    const end = (sections.length - 1) * n;
    for (let i = 1; i < n - 1; i++) {
      indices.push(0, i + 1, i, end, end + i, end + i + 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, 'slateRoof', x, y, z, 0, yaw);
}

function spray(ctx, x, y, z, h, width) {
  const start = new THREE.Vector3(x, y, z);
  const count = ctx.hi ? 8 : 4;
  for (let i = 0; i < count; i++) {
    const a = i * 2.4;
    const r = width * (1 + 0.34 * Math.cos(i * 2.1));
    const point = (t, rise) => new THREE.Vector3(x + r * t * Math.cos(a), y + rise * h, z + r * t * Math.sin(a));
    const rise = 0.8 + 0.16 * Math.cos(i * 1.7);
    const bend = point(0.29, rise * 0.72);
    const top = point(0.86, rise);
    taper(ctx, start, bend, width * 0.27, i % 2 ? 'saltMirror' : 'waterFoam');
    taper(ctx, bend, top, width * 0.17, 'waterFoam', 0.33);
    for (let j = 0; j < (ctx.hi ? 4 : 1); j++) {
      const t = 0.25 + j * 0.3;
      const p = point(0.91 + t, rise + 0.21 * t - 0.43 * t * t);
      addPoly(ctx, 'icosa', width * (0.11 - j * 0.016), 'waterFoam', p.x, p.y, p.z, 1, 1.62, 1);
    }
  }
}

function whaleBay(ctx) {
  islet(ctx, -0.059, -0.075, 0.038, 0.051, 0.48);
  islet(ctx, -0.103, -0.022, 0.029, 0.03, 1.4);
  // A surfacing adult, its lower jaw and long pale pectorals at the waterline.
  whaleShape(ctx, 'back', [
    [-0.08, 0.005, 0.004, 0.006], [-0.06, 0.014, 0.009, 0.012],
    [-0.035, 0.025, 0.014, 0.021], [0, 0.029, 0.022, 0.029],
    [0.033, 0.027, 0.021, 0.03], [0.062, 0.025, 0.016, 0.024],
    [0.078, 0.026, 0.009, 0.013], [0.082, 0.026, 0.001, 0.001]
  ], -0.02, 0, 0.038);
  addSphere(ctx, 0.019, 12, 6, 'titanium', 0.027, 0.015, 0.038, 1.82, 0.53, 1.57);
  addPoly(ctx, 'octa', 0.015, 'slateRoof', -0.051, 0.039, 0.038, 1.12, 1.08, 0.34).rotation.z = 0.53;
  for (const side of [-1, 1]) {
    addSphere(ctx, 0.014, 9, 5, 'titanium', -0.016, 0.015, 0.038 + side * 0.043, 2.61, 0.42, 0.78).rotation.y = side * 0.63;
    addSphere(ctx, 0.003, 7, 4, 'pitchTar', 0.016, 0.027, 0.038 + side * 0.029);
    if (ctx.hi) for (let i = 0; i < 5; i++) {
      addSphere(ctx, 0.0021, 6, 4, 'steel', 0.024 + i * 0.007, 0.043 - 0.0017 * i, 0.038 + side * (0.013 - 0.001 * i));
    }
  }
  spray(ctx, 0.009, 0.046, 0.038, 0.057, 0.012);
  // The diving companion's tailstock rises from a separate eddy.
  addCyl(ctx, 0.012, 0.022, 0.056, 10, 'slateRoof', 0.052, 0.009, -0.047, 0.28).scale.z = 0.78;
  const lobe = [[0.008, 0.002, 0.011, 0.011], [0.022, 0.01, 0.014, 0.009],
    [0.038, 0.02, 0.01, 0.006], [0.051, 0.035, 0.0038, 0.003], [0.054, 0.043, 0.0005, 0.0005]];
  whaleShape(ctx, 'flukes', [
    ...lobe.map(([x, ...row]) => [-x, ...row]).reverse(), [0, 0, 0.006, 0.011], ...lobe
  ], 0.052, 0.064, -0.032, 0.26);
  surf(ctx, 0.052, -0.047, 0.028, 0.4, 4.2);
  surf(ctx, 0.052, -0.047, 0.037, 3.8, 2.2);
  surf(ctx, 0.022, 0.038, 0.045, -0.59, 1.49);
  surf(ctx, -0.07, 0.038, 0.029, 2.12, 1.92);
}

function blowholes(ctx) {
  addCyl(ctx, 0.122, 0.127, 0.004, 15, 'turquoise', 0, 0.01, 0.012);
  // Offset rows form a low, broken lava shelf with surf washing into the gaps.
  for (let row = 0; row < 3; row++) {
    const count = row ? 8 : 6;
    for (let i = 0; i < count; i++) {
      const x = 0.032 * (i - (count - 1) / 2);
      const z = -0.078 + 0.044 * row + 0.009 * Math.sin(i * 3.8);
      const h = 0.044 - row * 0.009 + 0.005 * Math.sin(i * 2.1 + row * 3.7);
      addCyl(ctx, 0.023, 0.026, h, 6, (i + row) % 3 ? 'basalt' : 'volcanicAsh', x, 0.01, z, 0, i).scale.z = 1.29;
      if (row === 2) {
        addPoly(ctx, 'dodeca', 0.022, 'waterFoam', x, 0.015, z + 0.027, 1.21, 0.32, 1);
        if (ctx.hi) for (let j = 0; j < 3; j++) {
          addPoly(ctx, 'icosa', 0.012, j === 1 ? 'granite' : 'basalt', x + 0.012 * j - 0.012,
            0.019, z + 0.022 + j * 0.005, 0.83, 1.29 - j * 0.32, 1, i);
        }
      }
    }
  }
  for (const [x, z, h] of [[-0.065, -0.01, 0.082], [0.012, -0.035, 0.161], [0.079, 0.007, 0.059]]) {
    addCyl(ctx, 0.016, 0.023, 0.018, 8, 'basalt', x, 0.032, z);
    addCyl(ctx, 0.011, 0.011, 0.002, 8, 'pitchTar', x, 0.049, z);
    spray(ctx, x, 0.05, z, h, 0.013 + h * 0.075);
  }
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.038, z = 0.076 + 0.011 * Math.cos(i * 1.7);
    addPoly(ctx, 'icosa', 0.023, 'saltMirror', x, 0.014, z, 1.4, 0.41, 0.59, -0.21);
    addPoly(ctx, 'dodeca', 0.02, 'waterFoam', x, 0.021, z - 0.003, 1.16, 0.24, 0.31, -0.21);
  }
}

function causeway(ctx) {
  addCyl(ctx, 0.12, 0.131, 0.004, 18, 'turquoise', 0, 0.01);
  // A narrow, gently bent embankment between the two much wider islets.
  const route = [[-0.085, 0.039], [-0.02, 0.022], [0.031, -0.013], [0.088, -0.032]];
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1], [endX, endZ] = route[i];
    const len = Math.hypot(endX - x, endZ - z), yaw = Math.atan2(z - endZ, endX - x);
    const cx = (x + endX) / 2, cz = (z + endZ) / 2;
    // The middle segment sits slightly higher where the angled ends overlap.
    const rise = i === 2 ? 0.0004 : 0;
    addBox(ctx, len + 0.007, 0.011, 0.031, 'sandLight', cx, 0.011 + rise, cz, 0, yaw);
    addBox(ctx, len + 0.004, 0.003, 0.014, 'travertineLt', cx, 0.0214 + rise, cz, 0, yaw);
    if (ctx.hi) for (const side of [-1, 1]) for (let j = 0; j < 8; j++) {
      const t = (j + 0.5) / 8;
      addPoly(ctx, 'icosa', 0.005, j % 3 ? 'limestone' : 'graniteLt',
        x + (endX - x) * t + side * 0.015 * Math.sin(yaw), 0.016, z + (endZ - z) * t + side * 0.015 * Math.cos(yaw),
        1.38, 1.09, 0.93, yaw);
    }
  }
  for (const side of [-1, 1]) {
    const x = side * 0.086, z = -side * 0.033;
    addCyl(ctx, 0.039, 0.047, 0.013, 11, 'sandLight', x, 0.011, z, 0, -0.12).scale.z = 1.58;
    addPoly(ctx, 'dodeca', 0.036, 'olive', x, 0.022, z, 0.94, 0.15, 1.56);
    addTree(ctx, 'palm', x - 0.011 * side, 0.024, z - 0.034, 1.38 + side * 0.21);
    addTree(ctx, 'palm', x + 0.02 * side, 0.024, z + 0.011, 1.01);
    if (ctx.hi) addTree(ctx, 'palm', x + 0.017 * side, 0.023, z - 0.028, 0.79);
    const houseX = x - 0.009 * side;
    addBox(ctx, 0.032, 0.018, 0.025, 'marbleWarm', houseX, 0.025, z + 0.012);
    addGableRoof(ctx, 0.041, 0.037, 0.016, side < 0 ? 'terracotta' : 'slateBlue', houseX, 0.043, z + 0.015);
    addBox(ctx, 0.008, 0.016, 0.002, 'woodDark', houseX, 0.026, z + 0.025);
    if (ctx.hi) {
      addBox(ctx, 0.035, 0.004, 0.011, 'woodWarm', houseX, 0.024, z + 0.029);
      for (const offset of [-1, 1]) {
        addBox(ctx, 0.006, 0.007, 0.002, 'windowAmber', houseX + 0.01 * offset, 0.033, z + 0.025);
        addBox(ctx, 0.002, 0.018, 0.002, 'woodDark', houseX + 0.015 * offset, 0.026, z + 0.032);
      }
    }
  }
  // Outrigger canoe on the lagoon side.
  addPoly(ctx, 'dodeca', 0.012, 'woodDark', 0.024, 0.017, 0.074, 2.59, 0.55, 0.64);
  addPoly(ctx, 'icosa', 0.006, 'woodWarm', 0.024, 0.016, 0.092, 3.5, 0.49, 0.56);
  for (const x of [0.011, 0.037]) addStrut(ctx, [x, 0.022, 0.073], [x, 0.017, 0.093], 0.002, 0.002, 'woodWarm');
  surf(ctx, 0, 0, 0.131, 3.67, 1.19);
  surf(ctx, 0, 0, 0.132, 0.43, 1.17);
}

// Sculptures colonised by corals at Molinere. Weathered stone figures
// stand in a circle, with joined hands following the circumference.
function sculptureGarden(ctx) {
  const n = ctx.hi ? 15 : 11, r = 0.071;
  for (let i = 0; i < n; i++) {
    const a = i * TWO_PI / n;
    const x = r * Math.sin(a), z = r * Math.cos(a);
    const stone = ['graniteLt', 'limestone', 'graniteLt'][i % 3];
    const shoulder = 0.069 + 0.003 * Math.cos(i * 7);
    addPoly(ctx, 'icosa', 0.016, i % 2 ? 'sandLight' : 'granite', x, 0.012, z, 1.1, 0.35, 0.92, -a);
    addCyl(ctx, 0.012, 0.009, shoulder - 0.044, 8, stone, x, 0.044, z);
    addSphere(ctx, 0.009, 8, 6, stone, x, shoulder + 0.009, z, 0.93, 1.22, 0.98);
    addSphere(ctx, 0.009, 7, 4, i % 2 ? 'granite' : 'olive', x, shoulder + 0.016, z, 1, 0.52, 1);
    if (ctx.hi) {
      addSphere(ctx, 0.011, 9, 5, stone, x, shoulder - 0.001, z, 1.17, 0.42, 0.97).rotation.y = a;
      addSphere(ctx, 0.002, 6, 4, stone, x + 0.008 * Math.sin(a), shoulder + 0.008, z + 0.008 * Math.cos(a), 1, 1.6, 1);
      // Small colonies growing on the exposed shoulders and crowns.
      for (let j = 0; j < 5; j++) {
        const b = i * 2.4 + j * 1.7;
        const crown = i % 3 === 0;
        const dx = (crown ? 0 : 0.009 * Math.cos(a)) + 0.003 * Math.sin(b);
        const dz = (crown ? 0 : -0.009 * Math.sin(a)) + 0.003 * Math.cos(b);
        addPoly(ctx, 'icosa', 0.0022, j % 3 ? 'olive' : 'ochrePlaza',
          x + dx, shoulder + (crown ? 0.019 : 0.001), z + dz, 1, 1.15 + 0.6 * Math.cos(b), 1);
      }
    }
    for (const sign of [-1, 1]) {
      const dx = sign * Math.cos(a), dz = -sign * Math.sin(a);
      const hand = a + sign * Math.PI / n;
      taper(ctx, new THREE.Vector3(x + dx * 0.009, shoulder - 0.003, z + dz * 0.009),
        new THREE.Vector3(r * Math.sin(hand), 0.051, r * Math.cos(hand)), 0.004, stone);
      taper(ctx, new THREE.Vector3(x + dx * 0.005, 0.046, z + dz * 0.005),
        new THREE.Vector3(x + dx * 0.006, 0.015, z + dz * 0.006), 0.005, stone);
    }
  }
  staghorn(ctx, -0.084, -0.06, 0.73, 'coralPink', 0.6);
  tableCoral(ctx, 0.087, 0.052, 0.72);
  fish(ctx, -0.015, 0.01, 0.012, 'gold');
}

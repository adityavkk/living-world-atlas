import { douro, douroHalfWidth } from '../river-courses.js';
import { ExtrudeGeometry, Shape, Vector3 } from 'three';
import {
  attachMesh, addBox, addCyl, addCone, addDome, addPoly, addStrut, addGableRoof, addTree, addArchedWall
} from './primitives.js';
import { terrainStrips } from './nature-relief.js';

export const rules = [
  ['porto_bridge', 'Dom Luís I Bridge and Ribeira', 'PT', /dom luis|ribeira waterfront/],
  ['ljubljana_bridge', 'Ljubljana Triple Bridge', 'SI', /ljubljana triple bridge/],
  ['skopje_bridge', 'Skopje Stone Bridge and Old Bazaar', 'MK', /skopje old bazaar/],
  ['prizren_bridge', 'Prizren Stone Bridge and Kalaja', 'XK', /prizren old stone bridge/]
].map(([modelId, label, country, pattern]) => ({
  modelId, label, archetype: 'aqueduct_bridge', match: (name, iso) => iso === country && pattern.test(name)
}));

// River flows along z. The first two numbers are the half-width of the urban
// channel and the quay elevation. Both views use the same terrain function.
const cities = {
  porto_bridge: [douroHalfWidth(0), 0.036],
  ljubljana_bridge: [0.057, 0.044, -0.039],
  skopje_bridge: [0.092, 0.036, 0.061],
  prizren_bridge: [0.059, 0.036, -0.057]
};
const { PI, sin, cos, abs, sqrt, max, min, hypot } = Math;
const sides = [-1, 1];
function ramp(a, b, x) {
  const t = min(1, max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function bridgeGround(id, x, z) {
  const city = cities[id];
  if (!city) return null;
  const [width, quay, bend] = city;
  const porto = id === 'porto_bridge';
  const mid = porto ? douro(z) : abs(z) > 0.13 ? bend * sin(4.9 * z) * ramp(0.13, 0.53, abs(z)) : 0;
  const lateral = abs(x - mid);
  if (lateral > 0.85) return null;
  const d = lateral - (porto ? douroHalfWidth(z) : width);
  if (d < -0.009) return -0.02;
  if (d < 0.005) return -0.02 + (quay + 0.02) * ramp(-0.009, 0.005, d);
  if (id === 'porto_bridge') {
    const hillside = 0.059 + 0.008 * cos(28 * z + x * 9);
    const approach = 1 - ramp(0.014, 0.042, abs(z));
    return quay + ramp(0.013, 0.055, d) * (hillside + (0.066 - hillside) * approach);
  }
  if (id === 'prizren_bridge' && x > 0) {
    // Kalaja is the spur of a long forested ridge above the Lumbardhi.
    // Leave a flat towpath and approach street below the retaining wall.
    const dz = z + .069, spine = .114 - .37 * dz;
    const shoulder = hypot((x-spine)*.88, dz*(dz>0 ? 2.32 : .43));
    const ridge = .064*(1-ramp(.021,.116,shoulder));
    const flank = .047*ramp(.079,.245,x)*ramp(.02,.17,-z)*(1-ramp(.21,.51,-z));
    return quay + (ridge + flank)*ramp(.007,.039,d) + .014*ramp(.05,.23,d);
  }
  if (id === 'ljubljana_bridge' && x > 0) {
    const dz = z + .062;
    const distance = hypot((x - .098)*1.05, dz*(dz>0 ? 2.12 : 1));
    return quay + .061 * (1 - ramp(.013, .06, distance)) * ramp(.016, .033, d);
  }
  return quay + 0.014 * ramp(0.05, 0.23, d);
}

function quays(ctx, id) {
  const [width, y] = cities[id];
  const n = ctx.hi ? 44 : 22;
  addCyl(ctx, 0.147, 0.15, 0.012, ctx.hi ? 56 : 32, 'oceanDeep');
  const bank = terrainStrips(ctx, 'banks_' + id + n);
  const end = sqrt(0.146 ** 2 - (width + 0.008) ** 2);
  for (const side of sides) {
    let previous;
    for (let i = 0; i <= n; i++) {
      const z = end * (2 * i / n - 1);
      const limit = sqrt(0.146 ** 2 - z * z);
      const row = [[side * width, 0.009, z], [side * width, y, z]], colors = ['granite'];
      for (let j = 1; j <= 10; j++) {
        const x = side * (width + j * (limit - width) / 10);
        row.push([x, max(y, bridgeGround(id, x, z)), z]);
        colors.push(abs(x) - width < 0.021 ? 'travertine' : 'olive');
      }
      row.push([side * limit, 0.009, z]);
      colors.push('granite');
      bank.join(previous, row, colors, side > 0);
      previous = row;
    }
    // Keep the continuous masonry wall and coping in the full landscape.
    addBox(ctx, 0.005, y - 0.009, end * 2, 'graniteLt', side * width, 0.009, 0);
    addBox(ctx, 0.007, 0.003, end * 2, 'travertineLt', side * width, y - 0.003, 0);
    if (ctx.hi) for (let j = -5; j <= 5; j++) {
      addBox(ctx, 0.006, y - 0.01, 0.002, 'granite', side * width, 0.009, j * end / 6);
    }
  }
  const first = ctx.group.children.length;
  bank.finish();
  for (let i = first; i < ctx.group.children.length; i++) ctx.group.children[i].userData.bridgeBank = true;
}

// A continuous extruded spandrel with a real vaulted soffit. A projecting
// ring on each elevation follows the intrados, including the sloped spans.
function span(ctx, x, width, depth, left, right, spring, rise, material, trim) {
  const n = ctx.hi ? 18 : 10;
  const r = width * 0.408;
  const band = min(0.0034, width * 0.082);
  const key = ['span', width, depth, left, right, spring, rise, n].join('_');
  function arc(shape, outer, start = 0) {
    for (let j = start; j <= n; j++) {
      const t = (outer ? j : n - j) * PI / n;
      shape.lineTo((r + outer) * cos(t), spring + (rise + outer) * sin(t));
    }
  }
  attachMesh(ctx, key, () => {
    const s = new Shape();
    s.moveTo(-width / 2, 0.007);
    s.lineTo(-r, 0.007);
    arc(s, 0);
    s.lineTo(r, 0.007);
    s.lineTo(width / 2, 0.007);
    s.lineTo(width / 2, right);
    s.lineTo(-width / 2, left);
    s.closePath();
    return new ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
  }, material, x, 0, 0);
  for (const sign of sides) {
    attachMesh(ctx, key + '_ring', () => {
      const s = new Shape();
      s.moveTo(-r, spring);
      arc(s, 0, 1);
      arc(s, band);
      s.closePath();
      return new ExtrudeGeometry(s, { depth: 0.0015, bevelEnabled: false }).translate(0, 0, -0.00075);
    }, trim, x, 0, sign * depth / 2);
    if (ctx.hi) addBox(ctx, band * 1.7, band * 1.36, 0.002, 'travertineLt',
      x, spring + rise - band * 0.18, sign * (depth / 2 + 0.0003));
  }
}

function lantern(ctx, x, y, z) {
  addCyl(ctx, 0.0009, 0.0013, 0.011, 6, 'ironDark', x, y, z);
  addCyl(ctx, 0.0022, 0.0016, 0.0041, 6, 'lanternWarm', x, y + 0.011, z);
  addCone(ctx, 0.0027, 0.0023, 6, 'ironDark', x, y + 0.015, z);
}

function townHouse(ctx, id, x, z, width, depth, h, wall, roof = 'terracottaDk') {
  const y = bridgeGround(id, x, z);
  // Foundations extend to the waterline on stepped embankments.
  const top = y + h;
  addBox(ctx, width, top - 0.01, depth, wall, x, 0.01, z);
  addBox(ctx, width + 0.002, 0.002, depth + 0.002, 'marbleWarm', x, top - 0.002, z);
  addGableRoof(ctx, depth + 0.003, width + 0.0025, 0.0075, roof, x, top, z, PI / 2);
  const front = x - Math.sign(x) * width / 2;
  if(id==='prizren_bridge') {
    addBox(ctx,width+.004,.002,depth+.003,'woodDark',x,top-.002,z);
    addBox(ctx,.006,.002,depth+.001,'woodDark',front,top-.011,z);
    for(const k of sides) addBox(ctx,.0015,.012,.0016,'woodDark',front,top-.012,z+k*depth*.45);
  }
  const floors = ctx.hi ? max(1, Math.floor(h / 0.01)) : 1;
  for (let j = 0; j < floors; j++) {
    for (const s of sides) addBox(ctx, 0.0014, 0.005, 0.004, j % 2 ? 'windowAmber' : 'slateBlue',
      front, top - j * 0.01 - 0.008, z + depth * 0.22 * s);
    if (ctx.hi && j % 2 === 0) addBox(ctx, 0.0037, 0.001, depth * 0.84, 'marbleWarm', front, top - j * 0.01 - 0.009, z);
  }
}

function porto(ctx) {
  quays(ctx, 'porto_bridge');
  const iron = 'ironDark', trim = 'steel', panels = ctx.hi ? 26 : 16;
  for (const [length, level, depth] of [[0.274, 0.102, 0.022], [0.19, 0.036, 0.019]]) {
    addBox(ctx, length, 0.003, depth, 'slateRoof', 0, level - 0.003, 0);
    for (const side of sides) {
      const z = side * depth * 0.48;
      addBox(ctx, length, 0.002, 0.002, trim, 0, level - 0.003, z);
      addBox(ctx, length, 0.0011, 0.0011, iron, 0, level + 0.004, z);
      const count = ctx.hi ? 26 : 12;
      for (let j = 0; j <= count; j++) addBox(ctx, 0.001, 0.005, 0.001, iron,
        length * (j / count - 0.5), level - 0.0005, z);
    }
  }
  for (const side of sides) {
    let last;
    for (let i = 0; i <= panels; i++) {
      const t = i * 2 / panels - 1, x = 0.082 * t;
      const y = 0.093 - 0.064 * t * t, z = side * (0.009 + 0.005 * t * t);
      const lo = [x, y - 0.006, z], hi = [x, y + 0.004, z];
      if (last) {
        addStrut(ctx, last.lo, lo, 0.0023, 0.0023, iron);
        addStrut(ctx, last.hi, hi, 0.0023, 0.0023, iron);
        addStrut(ctx, last.lo, hi, 0.00125, 0.00125, trim);
        addStrut(ctx, last.hi, lo, 0.00125, 0.00125, trim);
      }
      if (i % 2 === 0) {
        addStrut(ctx, hi, [x, 0.1, side * 0.01], 0.0015, 0.0015, iron);
        if (y > 0.043) addStrut(ctx, lo, [x, 0.036, side * 0.009], 0.0013, 0.0013, iron);
        if (side > 0) addStrut(ctx, lo, [x, lo[1], -z], 0.0018, 0.0018, trim);
      }
      last = { lo, hi };
    }
    for (const s of sides) {
      const x = 0.083 * s, z = side * 0.009;
      addBox(ctx, 0.011, 0.022, 0.015, 'granite', x, 0.011, z);
      for (let j = 0; j < 4; j++) {
        const y = 0.034 + 0.016 * j;
        for (const dir of sides) {
          addBox(ctx, 0.002, 0.0165, 0.002, iron, x + dir * 0.005, y, z);
          addStrut(ctx, [x + dir * 0.005, y, z], [x - dir * 0.005, y + 0.016, z], 0.0014, 0.0014, trim);
        }
      }
    }
  }
  // Highlight the paved lower crossing separately from the blue metro.
  // Pale cantilevered footways and a white bus catch light below the arch.
  addBox(ctx,.189,.0008,.014,'graniteLt',0,.036,0);
  for (const side of sides) {
    const edge=side*.0105;
    addBox(ctx,.19,.0023,.005,'travertineLt',0,.035,edge);
    addBox(ctx,.189,.0015,.0014,'titanium',0,.040,side*.0123);
    addBox(ctx,.189,.0026,.0015,'steel',0,.032,side*.0122);
    for(let j=-6;j<=6;j++) {
      const x=j*.0145;
      addBox(ctx,.001,.004,.001,'ironDark',x,.037,side*.0123);
      if(j%3===0) {
        addBox(ctx,.0022,.006,.0012,'ironDark',x,.040,side*.0123);
        addBox(ctx,.0026,.002,.002,'lanternWarm',x,.046,side*.0123);
      }
      if(ctx.hi) addStrut(ctx,[x,.029,side*.007],[x,.034,side*.012],.0012,.0014,iron);
    }
  }
  for (const [x,z,w,paint] of [[-.026,.003,.022,'whitewash'],[.031,-.003,.012,'vermilion'],[.055,.003,.011,'ochrePlaza']]) {
    addBox(ctx,w,.0035,.005,paint,x,.037,z);
    addBox(ctx,w-.002,.0025,.0048,'slateBlue',x,.0405,z);
    addBox(ctx,w-.002,.0012,.005,paint,x,.043,z);
    for (const s of sides) {
      addBox(ctx,.0026,.0018,.0054,'pitchTar',x+s*w*.32,.0367,z);
      if (w>.02) addBox(ctx,.001,.0026,.005,paint,x+s*.004,.0405,z);
    }
  }
  for(const [i,x] of [-.061,-.057,-.018,.012,.017,.042].entries()) {
    const z=i%3?.0108:-.0108;
    addBox(ctx,.0014,.0028,.0014,'ironDark',x,.037,z);
    addBox(ctx,.002,.003,.0019,['crimson','whitewash','ochrePlaza'][i%3],x,.0398,z);
    addPoly(ctx,'icosa',.0011,'adobe',x,.0436,z);
  }
  // Two blue and silver light-rail cars on the high deck.
  for (const x of [-0.039, -0.015]) {
    addBox(ctx, 0.023, 0.006, 0.008, 'slateBlue', x, 0.102, 0);
    addBox(ctx, 0.023, 0.002, 0.0084, 'titanium', x, 0.108, 0);
    addBox(ctx, 0.021, 0.002, 0.0084, 'glassSky', x, 0.105, 0);
  }
  const tiles = ['pastelBlue', 'ochrePlaza', 'pastelCoral', 'faience', 'whitewash'];
  for (const side of sides) for (const sign of sides) {
    for (let i = 0; i < 4; i++) {
      const z = sign * (0.023 + i * 0.021);
      townHouse(ctx, 'porto_bridge', side * 0.096, z, 0.017, 0.019, 0.029 + i % 3 * 0.008,
        side < 0 ? tiles[i] : i % 2 ? 'travertine' : 'whitewash');
      if (i < 2) townHouse(ctx, 'porto_bridge', side * 0.118, z, 0.018, 0.021,
        0.022 + i * 0.007, tiles[sign > 0 ? i + 2 : 4-i]);
    }
  }
  for (const [x, z] of [[-0.057, 0.061], [0.054, -0.062]]) {
    addPoly(ctx, 'dodeca', 0.011, 'woodDark', x, 0.014, z, 0.74, 0.42, 2.74);
    for (const s of sides) addStrut(ctx, [x, 0.016, z], [x, 0.022, z + s * 0.031], 0.002, 0.004, 'woodWarm');
    addCyl(ctx, 0.0008, 0.0012, 0.034, 5, 'woodWarm', x, 0.015, z);
    for (const s of sides) addCyl(ctx, 0.004, 0.004, 0.008, 7, 'adobe', x + 0.004, 0.02, z + 0.007 * s, 0, 0, PI / 2);
  }
}

function ljubljanaCastle(ctx, x, z) {
  const y = bridgeGround('ljubljana_bridge', x, z);
  const wall = 'travertine';
  for (const side of sides) {
    addBox(ctx, 0.044, y - 0.009, 0.006, wall, x, 0.024, z + side * 0.018);
    addBox(ctx, 0.006, y - 0.01, 0.035, wall, x + side * 0.02, 0.024, z);
    for (const end of sides) {
      const u = x + side * 0.02, v = z + end * 0.018;
      const h = end === 1 && side === -1 ? 0.043 : 0.022;
      addBox(ctx, 0.012, y + h - 0.022, 0.012, wall, u, 0.022, v);
      addCone(ctx, 0.011, 0.013, 4, 'terracottaDk', u, y + h, v, 0, PI / 4);
      addBox(ctx, 0.003, 0.006, 0.001, 'archShadow', u, y + h - 0.008, v + 0.006);
    }
    for (let i = -2; i <= 2; i++) addBox(ctx, 0.0035, 0.004, 0.006, wall, x + i * 0.006, y + 0.015, z + side * 0.018);
  }
  addBox(ctx, 0.03, 0.021, 0.017, 'travertineLt', x, y - 0.003, z);
  addGableRoof(ctx, 0.034, 0.02, 0.011, 'terracottaDk', x, y + 0.018, z);
}

function ljubljana(ctx) {
  quays(ctx, 'ljubljana_bridge');
  const axis = new Vector3(0, 1, 0);
  // Three independent walks converge at Prešeren Square. The flanking
  // bridges swing outwards towards the arcades on the castle bank.
  for (const lane of [-1, 0, 1]) {
    const start = ctx.group.children.length;
    const turn = lane * 0.215;
    const length = 0.135 / cos(turn), width = lane ? 0.014 : 0.029;
    for (const side of sides) span(ctx, side * length / 4, length / 2, width, 0.043, 0.043, 0.015, 0.022,
      lane ? 'marbleWarm' : 'graniteLt', 'travertineLt');
    addBox(ctx, length, 0.002, width + 0.002, 'travertine', 0, 0.042, 0);
    for (const edge of sides) {
      const z = edge * width / 2;
      addBox(ctx, length, 0.002, 0.0026, 'marbleWarm', 0, 0.043, z);
      addBox(ctx, length, 0.0017, 0.003, 'whitewash', 0, 0.049, z);
      const n = ctx.hi ? 24 : 12;
      for (let j = 0; j <= n; j++) {
        const x = length * (j/n - 0.5);
        if (j % (n / 4) === 0) {
          addBox(ctx, 0.0044, 0.009, 0.004, 'whitewash', x, 0.043, z);
          if (j === 0 || j === n || (lane === 0 && j === n / 2)) lantern(ctx, x, 0.052, z);
        } else addCyl(ctx, 0.0011, 0.0017, 0.005, 6, 'marble', x, 0.0445, z);
      }
    }
    for (const mesh of ctx.group.children.slice(start)) {
      mesh.position.applyAxisAngle(axis, -turn);
      mesh.position.z += 0.043 * lane;
      mesh.rotateOnWorldAxis(axis, -turn);
    }
  }
  ljubljanaCastle(ctx, 0.098, -0.062);
  // Franciscan church, rose plaster frontage and paired copper bell towers.
  addBox(ctx, 0.046, 0.046, 0.037, 'pastelCoral', -0.102, 0.044, -0.049);
  addGableRoof(ctx, 0.05, 0.041, 0.017, 'terracotta', -0.102, 0.09, -0.049);
  for (const s of sides) {
    const x = -0.102 + s * 0.017;
    addBox(ctx, 0.012, 0.067, 0.014, 'pastelCoral', x, 0.044, -0.064);
    addBox(ctx, 0.014, 0.003, 0.016, 'whitewash', x, 0.109, -0.064);
    addDome(ctx, 0.008, 1.6, 8, 5, 'verdigris', x, 0.112, -0.064);
    addCone(ctx, 0.004, 0.009, 8, 'verdigris', x, 0.123, -0.064);
    for (let i = 0; i < 2; i++) addBox(ctx, 0.003, 0.04, 0.004, 'whitewash', -0.102 + s * (0.007 + i * 0.01), 0.044, -0.03);
  }
  addBox(ctx, 0.009, 0.018, 0.003, 'woodDark', -0.102, 0.044, -0.029);
  for (let j = 0; j < 5; j++) {
    const z = 0.059 + j * 0.013;
    addArchedWall(ctx, 0.013, 0.017, 0.014, 0.009, 0.013, 'whitewash', 0.073, 0.044, z, PI / 2);
  }
  addGableRoof(ctx, 0.067, 0.018, 0.006, 'terracotta', 0.073, 0.061, 0.085, PI / 2);
  for (let i = 0; i < 3; i++) {
    const x = -0.091 - 0.014 * i, z = 0.041 + 0.009 * i;
    addBox(ctx, 0.012, 0.007, 0.018, 'woodWarm', x, 0.044, z);
    addGableRoof(ctx, 0.014, 0.02, 0.006, i % 2 ? 'marbleWarm' : 'emerald', x, 0.055, z);
    for (const side of sides) addBox(ctx, 0.001, 0.006, 0.001, 'woodDark', x, 0.05, z + side * 0.008);
  }
  for (const [x, z] of [[-0.071, 0.071], [-0.074, 0.095], [-0.066, -0.092], [0.116, 0.029]]) {
    addTree(ctx, 'broadleaf', x, bridgeGround('ljubljana_bridge', x, z), z, 0.63);
  }
}

function skopje(ctx) {
  quays(ctx, 'skopje_bridge');
  const pitch = 0.0172;
  for (let i = -6; i < 6; i++) {
    const x = (i + 0.5) * pitch;
    const rise = 0.009 + 0.003 * cos(x * 14);
    span(ctx, x, pitch, 0.023, 0.035, 0.035, 0.016, rise, 'travertine', 'limestone');
    if (i === -6) continue;
    for (const s of sides) {
      // Tapered cutwaters break the current either side of each pier.
      addCyl(ctx, 0.0026, 0.004, 0.012, 4, 'graniteLt', i * pitch, 0.01, s * 0.011);
      addCone(ctx, 0.003, 0.006, 4, 'travertine', i * pitch, 0.022, s * 0.011);
    }
  }
  addBox(ctx, 0.213, 0.002, 0.025, 'sandLight', 0, 0.034, 0);
  for (const side of sides) {
    addBox(ctx, 0.207, 0.005, 0.0025, 'travertine', 0, 0.036, side * 0.011);
    addBox(ctx, 0.207, 0.001, 0.003, 'marbleWarm', 0, 0.041, side * 0.011);
    for (const x of [-0.085, -0.034, 0.034, 0.085]) lantern(ctx, x, 0.041, side * 0.011);
  }
  addArchedWall(ctx, 0.016, 0.022, 0.006, 0.009, 0.015, 'travertineLt', 0, 0.036, -0.011, 0, 1, 1, 1, {pointed:true});
  addGableRoof(ctx, 0.018, 0.008, 0.005, 'slateRoof', 0, 0.058, -0.011);
  // Bazaar shopfronts and the lead-domed Ottoman baths.
  for (const s of sides) for (let j = 0; j < 3; j++) {
    const z = s * (0.024 + j * 0.021);
    townHouse(ctx, 'skopje_bridge', -0.118, z, 0.021, 0.018, 0.023 + 0.005 * (j % 2), 'marbleWarm');
    addBox(ctx, 0.013, 0.002, 0.018, j % 2 ? 'terracotta' : 'sandstone', -0.102, 0.048, z, 0, 0, -0.23);
    if (ctx.hi) addCyl(ctx, 0.003, 0.004, 0.007, 8, 'ironBronze', -0.1, 0.036, z);
  }
  for (const [x, z, r] of [[0.115, -0.045, 0.021], [0.108, 0.032, 0.015], [0.108, 0.064, 0.012]]) {
    addBox(ctx, 2 * r, 0.026, 2 * r, 'travertine', x, 0.036, z);
    addCyl(ctx, r, r * 1.08, 0.008, 8, 'limestone', x, 0.062, z);
    addDome(ctx, r, 0.74, 12, 6, 'slateRoof', x, 0.07, z);
    addCone(ctx, 0.002, 0.007, 6, 'gold', x, 0.069 + r * 0.74, z);
  }
}

function kalaja(ctx) {
  const grade=(x,z)=>bridgeGround('prizren_bridge',x,z);
  // The lower bailey drops towards the river, with a separate high wall
  // dividing it from the grassy summit. Short courses follow the spur.
  function curtain(points, rise) {
    for(let i=1;i<points.length;i++) {
      const [ax,az]=points[i-1],[bx,bz]=points[i];
      const n=Math.ceil(hypot(bx-ax,bz-az)/.008);
      const dx=(bx-ax)/n, dz=(bz-az)/n, yaw=Math.atan2(-dz,dx);
      const w=hypot(dx,dz)+.0011;
      for(let j=0;j<n;j++) {
        const x=ax+(j+.5)*dx,z=az+(j+.5)*dz;
        const a=grade(x-dx/2,z-dz/2),b=grade(x+dx/2,z+dz/2);
        const bottom=min(a,b)-.009, top=max(a,b)+rise+.001*sin(i+j*3);
        addBox(ctx,w,top-bottom,.0047,'travertine',x,bottom,z,0,yaw);
        addBox(ctx,w,.0016,.0054,'limestone',x,top,z,0,yaw);
        if(ctx.hi && j%3!==2) addBox(ctx,.003,.0024,.004,'graniteLt',x,top+.0015,z,0,yaw);
      }
    }
  }
  curtain([[.081,-.046],[.086,-.073],[.104,-.091],[.116,-.082],[.132,-.047],
    [.118,-.034],[.097,-.029],[.081,-.046]],.009);
  curtain([[.09,-.075],[.101,-.053],[.124,-.048],[.13,-.052]],.009);
  for (const [x,z,r] of [[.085,-.069,.006],[.096,-.03,.0055],[.128,-.048,.0055],[.104,-.088,.005]]) {
    const y=grade(x,z);
    addCyl(ctx,r,r+.0009,.025,8,'travertine',x,y-.011,z);
    addCyl(ctx,r+.0003,r+.0003,.0018,8,'limestone',x,y+.014,z);
    addCyl(ctx,r-.001,r-.001,.0006,8,'graniteLt',x,y+.0158,z);
  }
  const y=grade(.111,-.036);
  addBox(ctx,.014,.022,.008,'limestone',.111,y-.01,-.036,0,.23);
  addBox(ctx,.005,.009,.002,'archShadow',.112,y-.007,-.0318,0,.23);
  addGableRoof(ctx,.016,.01,.004,'terracottaDk',.111,y+.012,-.036,.23);
  for(const [x,z] of [[.076,-.06],[.081,-.035],[.088,-.088],[.122,-.026],[.134,-.032]]) {
    addTree(ctx,'broadleaf',x,grade(x,z)-.003,z,.33);
  }
}

function prizren(ctx) {
  quays(ctx, 'prizren_bridge');
  // The hump rises above a broader central opening. The stone parapets
  // follow each ramp, including the shallow shoulders on the outer spans.
  const slopes = [[-0.074, 0.036], [-0.035, 0.052], [0.035, 0.052], [0.074, 0.036]];
  for (let i = 0; i < 3; i++) {
    const [a, y] = slopes[i], [b, h] = slopes[i + 1];
    span(ctx, (a + b) / 2, b-a, 0.026, y, h, 0.014, i === 1 ? 0.032 : 0.019, 'graniteLt', 'travertine');
    for (const side of sides) {
      const z = side * 0.012;
      addStrut(ctx, [a, y + 0.003, z], [b, h + 0.003, z], 0.007, 0.0035, 'limestone');
      addStrut(ctx, [a, y + 0.007, z], [b, h + 0.007, z], 0.0018, 0.0045, 'marbleWarm');
    }
  }
  for (const side of sides) addCyl(ctx, 0.004, 0.006, 0.018, 5, 'granite', side * 0.035, 0.009, 0.013);
  kalaja(ctx);
  // Sinan Pasha Mosque, a single lead dome and pencil minaret.
  addBox(ctx, 0.046, 0.041, 0.046, 'limestone', -0.095, 0.036, -0.048);
  addCyl(ctx, 0.023, 0.025, 0.01, 8, 'travertine', -0.095, 0.077, -0.048);
  addDome(ctx, 0.024, 0.91, 16, 7, 'slateRoof', -0.095, 0.087, -0.048);
  addCone(ctx, 0.002, 0.01, 7, 'gold', -0.095, 0.108, -0.048);
  for (let i = -1; i <= 1; i++) {
    const x=-0.095 + i * 0.015;
    addArchedWall(ctx, 0.015, 0.023, 0.012, 0.011, 0.019, 'travertine', x, 0.036, -0.019);
    addDome(ctx, 0.0075, 0.76, 8, 4, 'slateRoof', x, 0.059, -0.019);
    addBox(ctx, 0.005, 0.008, 0.002, 'archShadow', x, 0.066, -0.025);
  }
  addCyl(ctx, 0.0042, 0.0063, 0.089, 10, 'travertineLt', -0.123, 0.036, -0.021);
  addCyl(ctx, 0.008, 0.005, 0.006, 12, 'marbleWarm', -0.123, 0.124, -0.021);
  addCyl(ctx, 0.0034, 0.0042, 0.021, 10, 'limestone', -0.123, 0.13, -0.021);
  addCone(ctx, 0.0047, 0.024, 10, 'slateRoof', -0.123, 0.151, -0.021);
  for (const side of sides) for (let i = 0; i < 3; i++) {
    townHouse(ctx, 'prizren_bridge', side * (0.095-i * 0.005), 0.032 + i * 0.026, 0.031, 0.023,
      0.026 + i % 2 * 0.011, i % 2 ? 'pastelCoral' : 'marbleWarm');
  }
}

export const builders = {
  porto_bridge: porto, ljubljana_bridge: ljubljana, skopje_bridge: skopje, prizren_bridge: prizren
};

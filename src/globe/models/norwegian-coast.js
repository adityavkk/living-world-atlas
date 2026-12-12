import { addBox, addGableRoof, addCyl, addStrut, addPoly, addTree } from './primitives.js';
import { addRelief, terrainStrips } from './nature-relief.js';

function rorbu(ctx, x, z, w, color, y = 0.032) {
  const h = w * 0.69;
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    addCyl(ctx, 0.0014, 0.0016, y - 0.009, 5, 'woodDark', x + side * w * 0.38, 0.009, z + end * w * 0.46);
  }
  addBox(ctx, w, h, w * 1.25, color, x, y, z);
  addGableRoof(ctx, w * 1.43, w * 1.12, h * 0.7, 'slateRoof', x, y + h, z, Math.PI / 2);
  addBox(ctx, w * 0.33, h * 0.7, 0.002, 'woodDark', x - w * 0.19, y, z + w * 0.63);
  addBox(ctx, w * 0.26, h * 0.37, 0.002, 'whitewash', x + w * 0.21, y + h * 0.37, z + w * 0.63);
  if (ctx.hi) addBox(ctx, w * 0.18, h * 0.25, 0.002, 'windowAmber', x + w * 0.21, y + h * 0.43, z + w * 0.66);
}

export function lofoten(ctx) {
  addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
  for (const [x,z,r,h] of [[-0.064,-0.061,0.059,0.147],[-0.012,-0.062,0.067,0.225],
    [0.036,-0.086,0.048,0.154],[0.081,-0.057,0.047,0.175],[-0.097,0.008,0.043,0.116]]) {
    addRelief(ctx, 'snowy', x, z, r, h, x * 18, 'basalt', 'snow', -1);
  }
  for (let i = -3; i <= 3; i++) {
    const x = 0.032 * i, z = 0.034 + i * i * 0.003;
    addPoly(ctx, 'dodeca', 0.024, 'granite', x, 0.01, z - 0.017, 1.11, 0.87, 1.45);
    rorbu(ctx, x, z, 0.024, i === 1 ? 'ochrePlaza' : 'vermilion');
    addBox(ctx, 0.03, 0.003, 0.011, 'woodWarm', x, 0.027, z + 0.02);
  }
  addBox(ctx, 0.012, 0.002, 0.045, 'woodWarm', -0.033, 0.025, 0.081);
  addPoly(ctx, 'dodeca', 0.009, 'whitewash', -0.017, 0.014, 0.088, 0.85, 0.62, 2.3);
  addBox(ctx, 0.011, 0.009, 0.014, 'brick', -0.017, 0.019, 0.086);
  addCyl(ctx, 0.0008, 0.001, 0.027, 6, 'woodDark', -0.017, 0.023, 0.086);
}

// Each fall follows its own channel in the rock. Fold the whitewater around
// a blue core, spreading into spray where it hits a shelf or the fjord.
function cascade(ctx, strips, row, index) {
  const width = [0.003, 0.0048, 0.0024, 0.0059, 0.0034, 0.0046, 0.0027][index];
  let last;
  for (let k = 0; k <= 8; k++) {
    const [x, y, z] = row[k];
    const spread = width * [1.55, 1.2, 0.88, 1.21, 0.84, 0.71, 0.93, 0.66, 0.57][k];
    const drift = 0.0018 * Math.sin(index * 3 + k * 1.5);
    const section = [-1, -0.48, 0.37, 1].map((f, j) => {
      const dz = drift + f * spread;
      return [x - 0.51 * dz + (j === 1 || j === 2 ? 0.007 : 0.004),
        y + 0.0018, z + dz];
    });
    strips.join(last, section, ['iceBlue', 'waterFoam', k % 3 ? 'iceBlue' : 'waterFoam'], true);
    last = section;
  }
  const [x,,z] = row[0];
  addPoly(ctx, 'icosa', width, 'waterFoam', x + 0.008, 0.013, z, 2.2, 0.86, 1.86);
  if (ctx.hi) for (const sign of [-1, 1]) {
    addPoly(ctx, 'icosa', width, 'iceBlue', x + 0.012, 0.0125, z + sign * width, 2.32, 0.34, 1.26);
  }
}

function fjordFerry(ctx, strips) {
  const x = 0.036, z = 0.065;
  let last;
  for (const [dz, w, sheer] of [[-0.024, 0.006, 0], [-0.015, 0.008, 0],
    [0.012, 0.008, 0], [0.021, 0.005, 0.001], [0.029, 0, 0.003]]) {
    const section = [[-0.72,0.01], [-1,0.016], [-1,0.019], [1,0.019], [1,0.016], [0.72,0.01]]
      .map(([f,y]) => [x + w * f, y + sheer, z + dz]);
    strips.join(last, section, ['slateRoof','whitewash','whitewash','whitewash','slateRoof'], true);
    last = section;
  }
  addBox(ctx, 0.012, 0.005, 0.032, 'slateRoof', x, 0.019, z - 0.001);
  addBox(ctx, 0.014, 0.0016, 0.035, 'whitewash', x, 0.024, z - 0.001);
  addBox(ctx, 0.01, 0.003, 0.008, 'glassSky', x, 0.0256, z + 0.008);
  addBox(ctx, 0.012, 0.0012, 0.009, 'whitewash', x, 0.0286, z + 0.008);
  addCyl(ctx, 0.002, 0.0026, 0.006, 8, 'vermilion', x, 0.025, z - 0.009);
  addCyl(ctx, 0.00045, 0.0007, 0.009, 6, 'whitewash', x, 0.029, z + 0.007);
  if (ctx.hi) for (let i = -2; i <= 2; i++) {
    addBox(ctx, 0.0126, 0.005, 0.001, 'whitewash', x, 0.019, z + i * 0.006);
  }
  for (const s of [-1,1]) {
    addStrut(ctx, [x + s * 0.008,0.0126,z], [x + s * 0.016,0.0126,z - 0.041], 0.0013, 0.001, 'waterFoam');
  }
}

// The turntable and walkable setting share the exact ledges under each fall.
// In the setting the same cross-section continues downstream around the bend.
export function fjordShore(side, z) {
  const near = side < 0 ? -0.029 - 0.51 * z : 0.065 + 0.15 * z;
  const t = Math.max(0, Math.min(1, (Math.abs(z) - 0.084) / 0.211));
  const inlet = 0.122 * Math.sin(z * 8) + side * (0.102 + 0.027 * Math.sin(17 * z));
  return near + (inlet - near) * t * t * (3 - 2 * t);
}

export function fjordProfile(side, i, miniature = false) {
  const z = i * 0.005;
  const shore = fjordShore(side, z);
  const edge = miniature ? Math.sqrt(0.15 ** 2 - z * z) : Infinity;
  const taper = miniature ? Math.min(1, (20 - i) / 6, (24 + i) / 9) : 1;
  const outer = Math.min(1, Math.max(0, (Math.abs(z) - 0.065) * 12));
  const shoulder = 0.181 + 0.016 * Math.cos(52*z) + 0.009 * Math.sin(103*z + side)
    + 0.005 * Math.cos(2.1*i);
  const ridge = 0.206 + 0.052 * Math.sin(23*z + side) + 0.014 * Math.cos(83*z + side);
  const opening = side > 0 ? Math.min(0.139, Math.max(0, 0.047 + 0.55*z)) : 0;
  const h = taper * Math.max(0.043, shoulder + outer * (ridge - shoulder) - opening);
  const flute = 0.004 * Math.cos(i * Math.PI / 2) + 0.0026 * Math.sin(i * 1.15);
  const spur = outer * (0.017 * Math.cos(66*z + side) + 0.008 * Math.sin(129*z));
  return [[0,0], [0.006,0.095], [0.015,0.19], [0.017,0.24],
    [0.023,0.49], [0.026,0.69], [0.031,0.75], [0.037,0.89], [0.045,1]]
    .map(([dx, rise], k) => {
      const depth = dx + flute + 0.0025 * Math.sin(i + k * 1.4) + spur * (1 - 0.52 * rise);
      return [shore + side * Math.min(depth, (edge - side * shore) * 0.8),
        0.009 + h * (rise + 0.021 * Math.sin(i * 0.77 + k) * Math.sin(rise * Math.PI)), z];
    });
}

export function geiranger(ctx) {
  addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
  const strips = terrainStrips(ctx, 'geiranger_' + ctx.hi);
  const cliffs = terrainStrips(ctx, 'geiranger_rock_' + ctx.hi);
  for (const side of [-1, 1]) {
    let last;
    for (let i = -24; i <= 20; i += ctx.hi ? 1 : 2) {
      const z = i * 0.005;
      const edge = Math.sqrt(0.15 ** 2 - z * z);
      const row = fjordProfile(side, i, true);
      row.push([side * edge, 0.009, z]);
      cliffs.join(last, row, ['granite','forestDark','granite', i % 3 ? 'basalt' : 'granite',
        'basalt','granite','basalt','granite','forestDark'], side > 0);
      last = row;
      const fall = side < 0 && Math.abs(i) <= 12 && i % 4 === 0;
      if (fall) cascade(ctx, strips, row, (i + 12) / 4);
      else if (i >= -18 && i <= 16 && i % (ctx.hi ? 2 : 4) === 0) {
        const first = ctx.group.children.length;
        addTree(ctx, 'pine', ...row[8], 0.17 + 0.07 * Math.sin(19*i));
        if (ctx.hi && i % 4) addTree(ctx, 'pine', ...row[2], 0.12 + 0.05 * Math.cos(i));
        for (const tree of ctx.group.children.slice(first)) tree.userData.fjordBank = true;
      }
    }
  }
  const first = ctx.group.children.length;
  cliffs.finish();
  for (const face of ctx.group.children.slice(first)) face.userData.fjordBank = true;
  fjordFerry(ctx, strips);
  strips.finish();
}

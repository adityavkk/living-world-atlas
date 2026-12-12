import { freshwater } from './freshwater.js';
import { uplandLake } from './nature-peaks.js';
import { wetlandScene } from './wetland-scenes.js';
import { reefScene } from './reef-scenes.js';
import { addBox, addCyl, addDome, addSphere, addPoly, addStrut, addGableRoof, addTree } from './primitives.js';
import { addDune, addSurf } from './nature-relief.js';

export function coastalDunes(ctx, { variant = 'baltic' } = {}) {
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
}

export function coralAtoll(ctx, { variant } = {}) {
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
    // Width and length of the beach, height of the inland ridge, then
    // the positions of the palm groves and exposed granite.
    const [width,depth,rise,palms,rocks] = [
      [122,75,20,[-88,-63,-35,22,41],0],
      [117,59,27,[-69,-43,38,54],1],
      [119,87,38,[-71,-23],5],
      [127,82,22,[-84,-39,58],0],
      [104,92,69,[-59,22,61],2],
      [112,79,51,[-63,-42,-16,49,70],3]
    ][ctx.form];
    addCyl(ctx, depth/1000, (depth+6)/1000, 0.009, 24, 'sandLight', 0, 0.011, -0.042).scale.x = width/depth;
    addDome(ctx, 0.064, rise/64, 12, 4, 'olive', -0.024, 0.016, -0.059);
    if (rise > 45) {
      addDome(ctx, 0.049, rise/55, 10, 4, 'emerald', 0.041, 0.016, -0.072);
      for (let i = -1; i <= 1; i++) addTree(ctx, 'tropical', 0.041+i*0.021, 0.013+rise*0.00076, -0.072, 0.71);
    }
    for (const x of palms) {
      const z = (depth-9)*Math.sqrt(1-(x/width)**2)-42;
      addTree(ctx,'palm',x/1000,0.019,z/1000,1.16+0.34*Math.sin(x));
    }
    for (let i = 0; i < rocks; i++) {
      const x = 0.068 + i * 0.011, z = 0.037 - i * 0.02;
      addPoly(ctx, 'dodeca', 0.023, i % 2 ? 'granite' : 'graniteLt', x, 0.023, z, 1.17, 1.22 + i * 0.32, 1.26);
    }
    for (const r of [depth+9, depth+16]) {
      for (let i = -6; i <= 6; i++) {
        const a = i*0.18;
        addPoly(ctx, 'icosa', 0.001, 'waterFoam', (width+8)*Math.sin(a)/1000,
          0.014, r*Math.cos(a)/1000-0.042, 13, 0.8, 1.5, a);
      }
    }
    return;
  }
  if (variant === 'blue_hole') {
    addCyl(ctx, 0.073, 0.076, 0.003, ctx.hi ? 24 : 12, 'oceanDeep', 0, 0.013, 0.01);
    addCyl(ctx, 0.056, 0.06, 0.003, ctx.hi ? 24 : 12, 'pitchTar', 0, 0.016, 0.01);
  } else {
    addCyl(ctx, 0.071, 0.075, 0.003, 12, 'saltMirror', 0, 0.012, 0.01).scale.z = 0.8;
  }
  // The pass opens into a different side of each lagoon. Palms track
  // the raised parts of the rim, leaving low sand spits at the tips.
  const [start,span,count,rx,rz,groves] = [
    [1.4,5.1,12,98,97,[3,5,7]],
    [2.6,3.8,9,107,84,[2,6]],
    [1.8,4.9,11,87,105,[4,5,8]],
    [2.1,5.4,13,98,91,[2,3,7,9]],
    [2.4,3.9,10,97,99,[2,6,7]],
    [1.5,4.4,12,103,88,[4,6,7,8,9]]
  ][ctx.form];
  for (let i = 0; i < count; i++) {
    const a = start+span*i/(count-1);
    const x = Math.cos(a)*rx/1000, z = Math.sin(a)*rz/1000;
    const width = 0.66+0.18*Math.sin(i*2.3)+ (ctx.form === 5 ? 0.22 : 0);
    addPoly(ctx, 'dodeca', 0.034, 'sandLight', x, 0.015, z, width, 0.32, 1.17, -a);
    if (i > 0 && i < count-1) {
      addPoly(ctx, 'icosa', 0.03, i % 2 ? 'emerald' : 'olive', x, 0.024, z, width*0.86, 0.45, 1.14, -a);
    }
    if (groves.includes(i)) addTree(ctx,'palm',x,0.028,z,1.17+0.24*Math.cos(i));
    if (i%3 !== 0) addPoly(ctx, 'icosa', 0.001, 'waterFoam',
      (rx+31)*Math.cos(a)/1000, 0.014, (rz+31)*Math.sin(a)/1000, 1.6, 1.2, 23, -a);
  }
  for (const [x, z] of [[0.081, 0.047], [-0.06, 0.061], [0.049, 0.088]]) {
    // Overlapping plates of reef break the surface at low tide.
    for (let i = 0; i < (ctx.hi ? 8 : 4); i++) {
      const a = i * 2.4, r = 0.004 * Math.sqrt(i);
      addPoly(ctx, 'dodeca', 0.008, i % 3 ? 'pastelCoral' : 'coralPink',
        x + Math.sin(a) * r, 0.016 + 0.0009 * i, z + Math.cos(a) * r, 1.18, 0.28, 0.9, a);
    }
  }
  if (variant !== 'blue_hole' && ctx.form % 2) {
    // Outrigger canoe crossing the sheltered water.
    addPoly(ctx, 'dodeca', 0.005, 'woodWarm', 0.014, 0.016, 0.031, 5.5, 0.84, 1);
    addPoly(ctx, 'icosa', 0.002, 'woodDark', 0.014, 0.015, 0.045, 9, 1, 1);
    for (const x of [0.004, 0.024]) addBox(ctx, 0.0015, 0.002, 0.017, 'woodWarm', x, 0.016, 0.038);
  }
}

export function lakeWetland(ctx, { variant, form = 0 } = {}) {
  if (variant === 'upland') return uplandLake(ctx, form);
  if (variant === 'stilt_village' && ctx.country?.iso2 !== 'BJ') return freshwater(ctx, variant);
  if (wetlandScene(ctx, variant)) return;
  return freshwater(ctx, variant);
}

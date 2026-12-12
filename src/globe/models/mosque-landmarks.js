import { addBox, addCyl, addCone, addDome, addStrut, addTree, addGableRoof, addArchedWall } from './primitives.js';
import { portal, sides } from './architecture-details.js';

// A broad tiled arch with the masonry recessed behind the pishtaq.
function gateway(ctx, x, z, w, h, stone) {
  addBox(ctx, w, h, 0.022, stone, x, 0.016, z-0.012);
  portal(ctx, x, 0.016, z, w*0.84, h*0.9, 'cobalt', true);
  addArchedWall(ctx, w, h, 0.012, w*0.73, h*0.86, 'faience', x, 0.016, z+0.018,
    0, 1, 1, 1, { pointed: true });
  addBox(ctx, w+0.003, 0.005, 0.049, 'turquoise', x, 0.016+h, z);
  for (const side of sides) {
    addBox(ctx, 0.002, h, 0.002, 'marbleWarm', x+side*w*0.45, 0.016, z+0.025);
    for (let i = 0; i < 5; i++) {
      addBox(ctx, 0.005, 0.005, 0.002, 'gold', x+side*w*0.41, 0.024+i*h*0.193, z+0.025, 0, 0, Math.PI/4);
    }
  }
}

export function bukhara(ctx) {
  // The Kalyan minaret's single battered brick shaft and corbelled lantern.
  const x = -0.074, z = 0.019, segments = ctx.hi ? 28 : 14;
  addCyl(ctx, 0.021, 0.036, 0.192, segments, 'sandstone', x, 0.016, z);
  for (let i = 0; i <= 12; i++) {
    const r = 0.037-i*0.00125;
    addCyl(ctx, r, r, 0.004, segments, i === 11 ? 'faience' : i%3 ? 'ochrePlaza' : 'travertine',
      x, 0.017+i*0.0155, z);
  }
  addCyl(ctx, 0.033, 0.021, 0.014, segments, 'travertine', x, 0.208, z);
  addCyl(ctx, 0.029, 0.029, 0.033, 16, 'archShadow', x, 0.222, z);
  for (let j = 0; j < 16; j++) {
    const a = j*Math.PI/8;
    addCyl(ctx, 0.0033, 0.0037, 0.033, 6, 'sandstone', x+0.029*Math.cos(a), 0.222, z+0.029*Math.sin(a));
  }
  addCyl(ctx, 0.034, 0.033, 0.006, segments, 'sandstone', x, 0.255, z);
  addCone(ctx, 0.034, 0.012, segments, 'adobe', x, 0.261, z);
  addBox(ctx, 0.165, 0.049, 0.066, 'travertine', 0.016, 0.016, -0.05);
  for (const u of [-0.036, 0.068]) {
    addCyl(ctx, 0.027, 0.029, 0.024, 12, 'faience', u, 0.065, -0.051);
    addDome(ctx, 0.028, 1.19, 16, 7, 'turquoise', u, 0.089, -0.051);
    for (const s of sides) portal(ctx, u+s*0.012, 0.016, -0.016, 0.022, 0.038, 'sandstone', true);
  }
  gateway(ctx, 0.016, -0.014, 0.059, 0.099, 'sandstone');
  addBox(ctx, 0.096, 0.004, 0.043, 'marbleWarm', 0.028, 0.016, 0.057);
  addBox(ctx, 0.087, 0.002, 0.035, 'turquoise', 0.028, 0.02, 0.057);
  addTree(ctx, 'broadleaf', 0.088, 0.016, 0.033, 0.91);
  addTree(ctx, 'broadleaf', -0.03, 0.016, 0.066, 0.66);
}

export function yasawi(ctx) {
  // Massive unfinished entrance and twin corner drums. The ribbed outer
  // shell of the burial chamber rises just behind the tiled hall.
  addBox(ctx, 0.166, 0.09, 0.145, 'sandstone', 0, 0.016, -0.009);
  for (const s of sides) {
    addCyl(ctx, 0.018, 0.019, 0.127, 12, 'adobe', s*0.079, 0.016, 0.06);
    for (let i = 0; i < 5; i++) {
      const z = -0.064+i*0.026;
      addBox(ctx, 0.004, 0.06, 0.022, 'faience', s*0.084, 0.03, z);
      addBox(ctx, 0.006, 0.012, 0.012, 'cobalt', s*0.085, 0.052, z, Math.PI/4);
    }
  }
  gateway(ctx, 0, 0.063, 0.127, 0.133, 'adobe');
  for (const [z,r,y] of [[0.013,0.045,0.128], [-0.06,0.032,0.15]]) {
    addCyl(ctx, r, r, y-0.106, 16, 'cobalt', 0, 0.106, z);
    addCyl(ctx, r+0.002, r, 0.006, 16, 'faience', 0, y-0.006, z);
    addDome(ctx, r, 1.21, 24, 9, 'turquoise', 0, y, z);
    if (ctx.hi) for (let i = 0; i < 18; i++) {
      const a = i*Math.PI/9;
      const at = t => [r*Math.cos(a)*Math.cos(t), y+1.21*r*Math.sin(t), z+r*Math.sin(a)*Math.cos(t)];
      for (let j = 0; j < 5; j++) addStrut(ctx, at(j*0.3), at((j+1)*0.3), 0.0019, 0.002, 'faience');
    }
  }
}

export function maleFridayMosque(ctx) {
  // Malé's coral masonry, timber eaves and freestanding banded minaret.
  addBox(ctx, 0.131, 0.054, 0.103, 'limestone', -0.032, 0.016, -0.021);
  for (const y of [0.021,0.056,0.064]) addBox(ctx, 0.134, 0.003, 0.105, 'travertine', -0.032, y, -0.021);
  for (let i = -2; i <= 2; i++) {
    const x = -0.032+i*0.025;
    portal(ctx, x, 0.016, 0.031, 0.019, 0.035, 'whitewash', false, 'woodDark');
    addCyl(ctx, 0.0027, 0.003, 0.044, 6, 'woodWarm', x, 0.016, 0.056);
  }
  addGableRoof(ctx, 0.143, 0.119, 0.045, 'slateBlue', -0.032, 0.069, -0.021);
  addBox(ctx, 0.143, 0.005, 0.044, 'woodDark', -0.032, 0.058, 0.046);
  const x = 0.067, z = 0.027;
  addCyl(ctx, 0.023, 0.028, 0.117, 20, 'whitewash', x, 0.016, z);
  for (const i of [1,2,6,7,9]) {
    const r = 0.029-i*0.0005;
    addCyl(ctx, r, r, 0.0035, 20, 'cobalt', x, 0.016+0.012*i, z);
  }
  addCyl(ctx, 0.026, 0.024, 0.011, 20, 'whitewash', x, 0.133, z);
  addCone(ctx, 0.029, 0.036, 16, 'slateRoof', x, 0.144, z);
  addCone(ctx, 0.0027, 0.018, 6, 'gold', x, 0.18, z);
  for (const u of [0.057,0.088]) addTree(ctx, 'palm', u, 0.016, -0.059, 0.94);
}

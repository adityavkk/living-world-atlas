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

export function geiranger(ctx) {
  addCyl(ctx, 0.144, 0.15, 0.012, 32, 'oceanDeep');
  const n = ctx.hi ? 48 : 24;
  const walls = terrainStrips(ctx, 'geiranger_' + n);
  for (const side of [-1, 1]) {
    let last;
    for (let i = 0; i <= n; i++) {
      const t = (i / n - 0.5) * 2, z = 0.124 * t;
      const edge = Math.sqrt(0.144 ** 2 - z * z);
      const x = 0.016 * Math.sin(t * 4) + side * (0.038 + 0.016 * t);
      const h = 0.016 + (1 - t * t) * (0.166 + 0.018 * Math.sin(t * 12) + 0.008 * Math.cos(i * 1.25));
      const point = (frac, rise) => [x + frac * (edge * side - x), 0.009 + h * rise, z];
      const row = [point(0,0), point(0.063,0.21), point(0.16,0.27), point(0.29,0.76),
        point(0.38,0.82), point(0.55,1), point(0.81,0.86), point(1,0)];
      walls.join(last, row, ['granite','forestDark','basalt','olive','graniteLt','olive','granite'], side > 0);
      last = row;
      if (i % 3 === 0 && Math.abs(t) < 0.81) addTree(ctx, 'pine', ...row[5], 0.49);
      if (side === -1 && i >= n / 2 - 3 && i <= n / 2 + 3) {
        const path = [5,4,3,2,1,0].map((k, j) => [row[k][0] + 0.003 + 0.001 * Math.sin(i+j), row[k][1]+0.002, z]);
        for (let j = 1; j < path.length; j++) addStrut(ctx, path[j-1], path[j], 0.003, 0.003, i % 2 ? 'iceBlue' : 'waterFoam');
        addPoly(ctx, 'icosa', 0.005, 'waterFoam', x + 0.004, 0.014, z, 1.5, 0.65, 1);
      }
    }
  }
  walls.finish();
  addPoly(ctx, 'dodeca', 0.012, 'whitewash', 0.011, 0.014, 0.048, 0.83, 0.72, 2.45);
  addBox(ctx, 0.015, 0.009, 0.035, 'operaGlass', 0.011, 0.019, 0.049);
  addBox(ctx, 0.016, 0.004, 0.038, 'whitewash', 0.011, 0.028, 0.049);
}

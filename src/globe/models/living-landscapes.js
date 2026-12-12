import { terrainStrips } from './nature-relief.js';
import { addBaobab } from './nature-groves.js';
import { addBox, addCyl, addDome, addTree, addStrut } from './primitives.js';

export const rules = [
  ['baobab_avenue', 'baobab_savanna', 'Avenue of the Baobabs', 'MG', /avenue of the baobabs/],
  ['tongkonan', 'timber_village', 'Tana Toraja tongkonan', 'ID', /tana toraja/],
  ['kuk_fields', 'terraced_hills', 'Kuk wetland cultivation', 'PG', /kuk early/]
].map(([modelId, archetype, label, country, pattern]) =>
  ({ modelId, archetype, label, match: (name, iso) => country === iso && pattern.test(name) }));

export const builders = {
  baobab_avenue(ctx) {
    addCyl(ctx, 0.145, 0.15, 0.012, 24, 'savannaGrass');
    addBox(ctx, 0.054, 0.003, 0.275, 'adobe', 0, 0.011, 0);
    for (const side of [-1, 1]) {
      for (let i = -1; i < 2; i++) {
        const size = 0.78 - i * 0.1 + side * 0.08;
        addBaobab(ctx, side * (0.055 + 0.008 * i), i * 0.074 + side * 0.01, size, 0.33 + size * 0.112);
      }
      addBox(ctx, 0.003, 0.001, 0.269, 'sandstone', side * 0.013, 0.014, 0);
    }
  },
  tongkonan(ctx) {
    addCyl(ctx, 0.144, 0.15, 0.012, 24, 'olive');
    for (const x of [-0.08, 0, 0.08]) {
      const z = x ? -0.028 : 0.019;
      const front = z + 0.044;
      for (const u of [-1, 1]) for (const w of [-1,0,1]) {
        addCyl(ctx, 0.0029, 0.0035, 0.04, 7, 'woodDark', x + 0.021 * u, 0.01, z + w * 0.038);
      }
      addBox(ctx, 0.051, 0.04, 0.088, 'woodWarm', x, 0.042, z);
      addBox(ctx, 0.056, 0.004, 0.095, 'woodDark', x, 0.041, z);
      for (let i = -2; i <= 2; i++) {
        addBox(ctx, 0.008, 0.024, 0.002, i % 2 ? 'brick' : 'woodDark', x + i * 0.009, 0.052, front);
        if (ctx.hi) addBox(ctx, 0.004, 0.004, 0.003, 'gold', x + i * 0.009, 0.061, front, 0, 0, 0.785);
      }
      // The bamboo ridge and eaves have different overhangs. Join the
      // curved sections into one closed skin, including its underside.
      const roof = terrainStrips(ctx, 'tongkonan_' + x + '_' + ctx.hi);
      const n = ctx.hi ? 24 : 12;
      let last;
      for (let i = -n; i <= n; i++) {
        const t = i / n, rise = t ** 4;
        const y = 0.074 + 0.056 * rise, w = 0.034 - 0.015 * rise;
        const left = [x - w, y, z + 0.068*t], right = [x + w, y, z + 0.068*t];
        const ridge = [x, y + 0.036, z + 0.085*t];
        const under = ([a,b,c]) => [a,b - 0.005,c];
        const row = [left, ridge, right, under(right), under(ridge), under(left), left];
        const tile = i % 3 ? 'woodDark' : 'woodWarm';
        roof.join(last, row, [tile, tile, 'brick', 'woodWarm', 'woodWarm', 'brick'], true);
        if (last) {
          addStrut(ctx, last[0], left, 0.003, 0.004, 'terracotta');
          addStrut(ctx, last[2], right, 0.003, 0.004, 'terracotta');
        }
        if (Math.abs(i) === n) {
          for (const end of [left, right]) addStrut(ctx, end, ridge, 0.007, 0.007, 'ochrePlaza');
        }
        last = row;
      }
      roof.finish();
      for (const side of [-1,1]) {
        addStrut(ctx, [x,0.047,z+side*0.043],[x,0.132,z+side*0.068],0.004,0.004,'brick');
        addBox(ctx, 0.038, 0.005, 0.008, 'terracotta', x, 0.128, z + side*0.068);
      }
    }
  },
  kuk_fields(ctx) {
    addCyl(ctx, 0.143, 0.15, 0.012, 24, 'emerald');
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.033, count = 5 - Math.abs(i);
      addBox(ctx, 0.004, 0.002, 0.04 * count, 'oceanDeep', x - 0.014, 0.012, 0.013);
      for (let j = -count; j <= count; j++) {
        const z = j * 0.02 + 0.011;
        addDome(ctx, 0.015, 0.63, 7, 3, j % 2 ? 'olive' : 'steppeGrass', x, 0.012, z).scale.z = 0.65;
        if (j % 3 === 0) addTree(ctx, 'tropical', x, 0.018, z, 0.25);
      }
    }
    for (const x of [-0.058,-0.012,0.039,0.076]) addTree(ctx, 'tropical', x, 0.012, -0.091, 1.02 + x*4);
  }
};

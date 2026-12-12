import { coastalForts } from './coastal-forts.js';
import { historicQuarter, excavation } from './historic-quarters.js';
import { addPoly, addStrut, addTree, addBox, addCyl, addCone, addDome, addSphere, addGableRoof, addArchedWall, addPyramid } from './primitives.js';
import { sides, taper, stairs, portal } from './architecture-details.js';
import { addRelief, terrainStrips } from './nature-relief.js';
import { courtyardCastle } from './historic-stonework.js';

// The ridge follows the descending rock shelf in courtyardCastle. These
// extra roofs land directly on the three parapets, including their merlons.
function fortifiedCourt(ctx, variant, form) {
  courtyardCastle(ctx, variant);
  if (form === 0) return;
  const wall = variant === 'brick_keep' ? 'brick' : 'limestone';
  if (variant === 'ridge_fort') {
    const towers = [[], [-1], [-1, 0, 1], [0], [-1, 1], [-1, 0]][form];
    for (const i of towers) {
      const x = i * 0.088;
      const y = 0.202 - i * 0.028;
      addBox(ctx, 0.055, 0.015, 0.061, wall, x, y - 0.014, -0.014);
      addPyramid(ctx, 0.036, i ? 0.050 : 0.072, 'terracottaDk', x, y, -0.014);
    }
    return;
  }
  const gate = form % 2 === 1;
  if (gate) {
    addBox(ctx, 0.055, 0.054, 0.036, wall, 0, 0.084, 0.074);
    addBox(ctx, 0.010, 0.023, 0.038, 'archShadow', 0, 0.103, 0.074);
    addGableRoof(ctx, 0.062, 0.042, 0.031, 'terracottaDk', 0, 0.138, 0.074);
  }
  if (form === 1) return;
  for (const i of form === 2 ? sides : [form === 5 ? 0 : form === 3 ? -1 : 1]) {
    const x = i * 0.040;
    const y = form === 5 ? 0.225 : 0.196;
    addBox(ctx, 0.038, y - 0.144, 0.040, wall, x, 0.144, -0.046);
    addBox(ctx, 0.009, 0.021, 0.042, 'archShadow', x, y - 0.028, -0.046);
    addPyramid(ctx, 0.026, 0.060, 'slateRoof', x, y, -0.046);
  }
}

function stoneFort(ctx, city, form) {
  const stone = city ? 'sandstone' : 'limestone';
  const h = city ? 0.098 : 0.070;
  addCyl(ctx, 0.145, 0.150, 0.013, ctx.hi ? 24 : 14, city ? 'sandLight' : 'turquoise');
  addBox(ctx, 0.196, 0.020, 0.156, 'travertine', 0, 0.012, 0);
  for (const s of sides) {
    addBox(ctx, 0.026, h - 0.028, 0.130, stone, s * 0.083, 0.028, 0);
    addBox(ctx, 0.009, 0.010, 0.130, 'travertineLt', s * 0.092, h, 0);
    addBox(ctx, 0.166, h - 0.028, 0.024, stone, 0, 0.028, s * 0.066);
    addBox(ctx, 0.166, 0.010, 0.009, 'travertineLt', 0, h, s * 0.074);
    for (const end of sides) {
      const x = s * 0.085, z = end * 0.065;
      if (city) {
        const top = end > 0 ? 0.126 + (form % 3) * 0.012 : 0.157 + (s * (form - 2)) * 0.013;
        taper(ctx, 0.060, 0.048, top - 0.013, stone, x, 0.013, z);
        addBox(ctx, 0.054, 0.009, 0.054, 'travertine', x, top, z);
        addBox(ctx, 0.007, 0.019, 0.052, 'archShadow', x, top - 0.032, z);
        for (const a of sides) for (const b of sides)
          addBox(ctx, 0.012, 0.014, 0.012, stone, x + a * 0.020, top + 0.009, z + b * 0.020);
      } else {
        const yaw = Math.atan2(s, end);
        addCyl(ctx, 0.039, 0.048, 0.062, 5, stone, x, 0.012, z, 0, yaw);
        addCyl(ctx, 0.041, 0.041, 0.008, 5, 'travertineLt', x, 0.074, z, 0, yaw);
        if ((form === 1 && end < 0) || (form === 2 && s !== end) || form === 4) continue;
        const tx = x + s * 0.016, tz = z + end * 0.012;
        addCyl(ctx, 0.013, 0.015, 0.026, 8, 'ochrePlaza', tx, 0.082, tz);
        addBox(ctx, 0.005, 0.012, 0.029, 'archShadow', tx, 0.092, tz);
        addDome(ctx, 0.016, 0.78, 8, 4, 'terracotta', tx, 0.108, tz);
      }
    }
    if (city || ctx.hi) for (let i = -2; i <= 2; i++)
      addBox(ctx, 0.012, 0.011, 0.010, stone, i * 0.023, h + 0.010, s * 0.074);
  }
  portal(ctx, 0, 0.032, 0.080, 0.050, 0.052, 'marbleWarm', city);
  stairs(ctx, 0.048, 0.013, 0.128, 0.005, 0.010, 4);
  if (city) {
    // Terraced dwellings climb toward a domed sanctuary.
    for (const [x, z, top] of [[-0.043, 0.018, 0.122], [0.043, 0.010, 0.139], [0, -0.026, 0.166]]) {
      addBox(ctx, 0.056, top - 0.032, 0.050, 'travertine', x, 0.032, z);
      addBox(ctx, 0.060, 0.006, 0.054, 'marbleWarm', x, top, z);
      for (const s of sides) portal(ctx, x + s * 0.013, top - 0.031, z + 0.026, 0.018, 0.025, stone, true);
    }
    if (form % 2) {
      addBox(ctx, 0.042, 0.035, 0.041, 'sandstone', 0, 0.172, -0.026);
      addBox(ctx, 0.047, 0.007, 0.046, 'marbleWarm', 0, 0.207, -0.026);
      addBox(ctx, 0.010, 0.019, 0.042, 'archShadow', 0, 0.182, -0.026);
      return;
    }
    addDome(ctx, 0.030, 1.1, ctx.hi ? 16 : 8, 6, 'verdigris', 0, 0.172, -0.026);
  } else {
    if (form) {
      const x = form % 2 ? 0.047 : -0.047;
      const top = form === 4 ? 0.176 : form === 5 ? 0.207 : 0.138;
      addBox(ctx, 0.041, top - 0.032, 0.042, 'limestone', x, 0.032, -0.028);
      addBox(ctx, 0.010, 0.022, 0.046, 'archShadow', x, top - 0.029, -0.028);
      addBox(ctx, 0.046, 0.008, 0.048, 'travertine', x, top, -0.028);
      if (form !== 4) addPyramid(ctx, 0.025, form === 3 ? 0.055 : 0.024, 'terracotta', x, top + 0.008, -0.028);
    }
    addBox(ctx, 0.114, 0.063, 0.044, 'ochrePlaza', 0, 0.032, -0.031);
    addGableRoof(ctx, 0.122, 0.052, 0.020, 'terracotta', 0, 0.095, -0.031);
    for (let i = -2; i <= 2; i++) portal(ctx, i * 0.022, 0.060, -0.008, 0.019, 0.031, 'whitewash');
    addCyl(ctx, 0.002, 0.003, 0.153, 6, 'woodDark', -0.017, 0.032, 0.012);
    addBox(ctx, 0.052, 0.027, 0.004, 'crimson', 0.009, 0.155, 0.012);
    addSphere(ctx, 0.004, 6, 4, 'gold', -0.017, 0.185, 0.012);
  }
}

// Shaki's shebeke windows are timber screens with coloured inserts. Join
// the repeated inset panes by pigment so the fretwork costs a few meshes.
function shakiPalace(ctx) {
  const glass = terrainStrips(ctx, 'shaki_glass_' + ctx.detail);
  const panes = ['crimson', 'faience', 'windowAmber', 'cobalt'];
  addCyl(ctx, 0.143, 0.149, 0.014, 32, 'olive');
  addBox(ctx, 0.226, 0.005, 0.076, 'limestone', 0, 0.014, -0.026);
  addBox(ctx, 0.218, 0.077, 0.058, 'travertineLt', 0, 0.019, -0.026);
  for (const y of [0.02, 0.056, 0.091]) {
    addBox(ctx, 0.22, 0.004, 0.06, 'brick', 0, y, -0.026);
    addBox(ctx, 0.221, 0.001, 0.061, 'marbleWarm', 0, y+0.0015, -0.026);
  }
  for (const floor of [0,1]) {
    const y = 0.025+floor*0.036;
    for (const bay of [-1,0,1]) {
      const x = bay*0.082;
      const half = bay ? 1 : 3;
      const width = (half*2+1)*0.012;
      addBox(ctx, width+0.003, 0.029, 0.0035, 'woodDark', x, y, 0.004).userData.feature = 'shebeke';
      addBox(ctx, width, 0.022, 0.002, 'operaGlass', x, y+0.002, -0.055);
      for (let j=-half; j<=half; j++) {
        const u=x+j*0.012;
        addBox(ctx, 0.0104, 0.026, 0.001, 'archShadow', u, y+0.0015, 0.0055);
        const cols=ctx.hi ? 3 : 1, rows=ctx.hi ? 7 : 3;
        for (let k=0; k<rows; k++) for (let col=0; col<cols; col++) {
          const a=u+0.01*((col+0.5)/cols-0.5), b=y+0.002+0.025*(k+0.5)/rows;
          const dx=0.0049/cols, dy=0.012/rows;
          // Diagonal rails are the dark gaps between adjoining panes.
          glass.join([[a,b-dy,0.0062],[a+dx,b,0.0062]], [[a-dx,b,0.0062],[a,b+dy,0.0062]],
            [panes[(j+col+k+floor+4)%4]]);
        }
        if (ctx.hi) addBox(ctx, 0.011, 0.001, 0.001, 'woodWarm', u, y+0.015, 0.0066);
      }
      addBox(ctx, width+0.005, 0.002, 0.005, 'brick', x, y+0.029, 0.005);
    }
    for (const side of sides) {
      const x = side*0.054;
      addBox(ctx, 0.015, 0.029, 0.003, 'operaGlass', x, y-0.001, 0.004);
      addArchedWall(ctx, 0.02, 0.031, 0.005, 0.013, 0.026, 'brick',
        x, y-0.001, 0.007, 0, 1, 1, 1, { pointed:true });
      if (floor) {
        addBox(ctx, 0.022, 0.002, 0.011, 'woodDark', x, y-0.002, 0.01);
        addBox(ctx, 0.021, 0.0016, 0.002, 'woodWarm', x, y+0.006, 0.014);
        for (let i=-2;i<=2;i++) addBox(ctx, 0.0012, 0.007, 0.0012, 'woodDark', x+i*0.0045, y, 0.014);
      } else {
        for (let i=0;i<3;i++) addBox(ctx, 0.023, 0.002*(3-i), 0.005, 'limestone', x, 0.014, 0.014+i*0.005);
      }
      // Painted medallions on the narrow piers and end walls.
      for (let i=0;i<4;i++) {
        const h=y+0.0035+i*0.007;
        addCyl(ctx, 0.0029, 0.0029, 0.001, 4, i%2 ? 'faience':'crimson', side*0.104, h, 0.003, Math.PI/2);
        if (ctx.hi) for (let j=-2;j<=2;j++) {
          addCyl(ctx, 0.003, 0.003, 0.001, 4, (i+j)%2 ? 'brick':'faience',
            side*0.109, h, -0.026+0.01*j, 0, 0, -side*Math.PI/2);
        }
      }
    }
  }
  glass.finish();

  // Low four-sided tile roof with a deep shadow under the eaves.
  addBox(ctx, 0.243, 0.005, 0.084, 'woodDark', 0, 0.095, -0.026);
  const roof=terrainStrips(ctx, 'shaki_hip');
  let last;
  for (const [x,z] of [[-1,1],[1,1],[1,-1],[-1,-1],[-1,1]]) {
    const row=[[x*0.122,0.1,z*0.043-0.026],[x*0.083,0.123,z*0.003-0.026]];
    roof.join(last,row,['terracottaDk'],true);
    addStrut(ctx,row[0],row[1],0.0025,0.0025,'brick');
    last=row;
  }
  roof.finish();
  addBox(ctx,0.168,0.003,0.007,'brick',0,0.122,-0.026);
  addBox(ctx,0.092,0.006,0.048,'limestone',0,0.014,0.064);
  addBox(ctx,0.084,0.001,0.04,'turquoise',0,0.02,0.064).userData.feature='shakiPool';
  addCyl(ctx,0.002,0.004,0.009,8,'limestone',0,0.021,0.064);
  addDome(ctx,0.009,0.4,12,4,'turquoise',0,0.029,0.064);
  for (const side of sides) {
    const x=side*0.115, z=side>0 ? 0.027 : 0.034;
    addCyl(ctx,0.003,0.006,0.049,8,'woodWarm',x,0.014,z);
    for (let i=0;i<5;i++) {
      const a=i*Math.PI*0.4+side;
      const crown=[x+0.012*Math.sin(a),0.065+0.009*Math.sin(3*a),z+0.011*Math.cos(a)];
      addStrut(ctx,[x,0.05,z],crown,0.004,0.004,'woodWarm');
      addPoly(ctx,'icosa',0.012,i%2?'emeraldLt':'olive',...crown,1,1.16,1,a);
    }
  }
}

function regionalFort(ctx, form) {
  const mesa = form === 8, hill = form === 11;
  addCyl(ctx, 0.143, 0.149, 0.014, 24, mesa || form === 6 ? 'sandLight' : 'olive');
  if (form === 6 || form === 9) {
    // Ring walls with a broad, buttressed drum at Baku or five towers at Soroca.
    const round = form === 9;
    const stone = round ? 'graniteLt' : 'travertine';
    for (let i = 0; i < 20; i++) {
      const a = Math.PI * i / 10, x = 0.095 * Math.sin(a), z = 0.095 * Math.cos(a);
      const h = round ? 0.091 : 0.047;
      if (i) addBox(ctx, 0.034, h, 0.014, stone, x, 0.014, z, 0, a);
      else addArchedWall(ctx, 0.035, h, 0.015, 0.019, 0.033, stone, x, 0.014, z);
      addBox(ctx, 0.012, 0.011, 0.015, stone, x, h + 0.014, z, 0, a);
      if (round && i % 4 === 2) {
        addCyl(ctx, 0.028, 0.032, 0.132, 14, stone, x, 0.014, z);
        addBox(ctx, 0.007, 0.019, 0.058, 'archShadow', x, 0.112, z, 0, a);
        addCone(ctx, 0.034, 0.058, 14, 'terracottaDk', x, 0.146, z);
      }
    }
    if (!round) {
      addCyl(ctx, 0.051, 0.064, 0.192, 20, stone, -0.018, 0.014, -0.014);
      addBox(ctx, 0.054, 0.192, 0.031, stone, 0.049, 0.014, -0.014);
      for (let i = 0; i < 7; i++) {
        addCyl(ctx, 0.054, 0.055, 0.004, 20, 'limestone', -0.018, 0.141 + 0.01 * i, -0.014);
        addBox(ctx, 0.005, 0.014, 0.034, 'archShadow', 0.062, 0.031 + 0.023 * i, -0.014);
      }
      addCyl(ctx, 0.049, 0.049, 0.002, 20, 'granite', -0.018, 0.206, -0.014);
    }
    return;
  }
  if (mesa || hill) {
    const y = hill ? 0.071 : 0.131;
    addRelief(ctx, 'mesa', 0, 0, 0.123, y - 0.01, 0.1, mesa ? 'adobe' : 'granite', mesa ? 'sandstone' : 'olive');
    addBox(ctx, 0.154, 0.019, 0.106, 'travertine', 0, y - 0.014, 0);
    for (const s of sides) {
      const h = hill ? 0.093 : 0.027;
      addBox(ctx, 0.022, h, 0.096, 'limestone', s * 0.065, y, 0);
      addBox(ctx, 0.125, h, 0.018, 'limestone', 0, y, s * 0.042);
      for (const end of sides) {
        addCyl(ctx, 0.018, 0.024, h * 1.31, hill ? 8 : 4, 'travertine', s * 0.061, y, end * 0.042);
      }
      if (hill && s > 0) for (let i = -2; i <= 2; i++) {
        addBox(ctx, 0.009, 0.014, 0.105, 'archShadow', i * 0.02, y + 0.047, 0);
      }
    }
    if (mesa) for (let i = -2; i <= 2; i++) {
      addBox(ctx, 0.006, 0.016, 0.065, 'adobe', i * 0.019, y + 0.005, 0);
    }
    portal(ctx, 0, y, 0.052, 0.031, hill ? 0.039 : 0.024, 'sandstone');
    return;
  }
  if (form === 7 || form === 13) {
    // Stagger the roofs to keep the lane and the overhanging upper floors open.
    const svan = form === 7;
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.044, z = 0.043 * Math.sin(i * 4) - 0.013;
      const h = 0.064 + 0.021 * Math.cos(i * 2.2);
      addBox(ctx, 0.037, h, 0.065, 'graniteLt', x, 0.014, z);
      addBox(ctx, 0.041, 0.033, 0.069, svan ? 'limestone' : 'whitewash', x, h - 0.018, z);
      addGableRoof(ctx, 0.073, 0.044, 0.025, svan ? 'slateRoof' : 'terracotta', x, h + 0.015, z, Math.PI / 2);
      for (const side of sides) addBox(ctx, 0.007, 0.014, 0.071, 'woodDark', x + side * 0.009, h - 0.008, z);
      if (svan && i % 2 === 0) {
        const top = 0.197 - 0.019 * i;
        taper(ctx, 0.041, 0.031, top - 0.014, 'travertine', x, 0.014, -0.072);
        addBox(ctx, 0.042, 0.026, 0.042, 'limestone', x, top, -0.072);
        for (let j = -1; j <= 1; j++) addBox(ctx, 0.006, 0.015, 0.044, 'archShadow', x + j * 0.011, top + 0.005, -0.072);
        addGableRoof(ctx, 0.046, 0.045, 0.011, 'slateRoof', x, top + 0.026, -0.072);
      }
    }
    for (const side of sides) addTree(ctx, 'cypress', side * 0.072, 0.014, 0.071, 1.06);
    return;
  }
  const castle = form === 10;
  const wall = castle ? 'whitewash' : 'ochrePlaza';
  addBox(ctx, 0.202, 0.102, 0.114, wall, 0, 0.014, -0.012);
  addGableRoof(ctx, 0.211, 0.122, 0.039, 'terracotta', 0, 0.116, -0.012);
  for (let i = -5; i <= 5; i++) for (let j = 0; j < 3; j++) {
    addBox(ctx, 0.01, 0.018, 0.116, j === 1 ? 'windowAmber' : 'operaGlass', i * 0.018, 0.026 + j * 0.031, -0.012);
  }
  if (castle) for (const side of sides) for (const end of sides) {
    const x = side * 0.087, z = end * 0.05 - 0.012;
    addBox(ctx, 0.042, 0.157, 0.042, wall, x, 0.014, z);
    addBox(ctx, 0.009, 0.021, 0.044, 'archShadow', x, 0.139, z);
    addBox(ctx, 0.044, 0.004, 0.044, 'limestone', x, 0.127, z);
    addBox(ctx, 0.047, 0.005, 0.047, 'marbleWarm', x, 0.166, z);
    addBox(ctx, 0.044, 0.021, 0.009, 'archShadow', x, 0.139, z);
    for (let j=0;j<3;j++) {
      addBox(ctx, 0.044, 0.016, 0.008, 'operaGlass', x, 0.026 + j*0.031, z);
      addBox(ctx, 0.008, 0.016, 0.044, 'operaGlass', x, 0.026 + j*0.031, z);
    }
    addPyramid(ctx, 0.026, 0.059, 'terracottaDk', x, 0.171, z);
  }
  else for (let i = -3; i <= 3; i++) {
    addArchedWall(ctx, 0.027, 0.057, 0.011, 0.018, 0.043, 'travertine', i * 0.027, 0.014, 0.069);
    addBox(ctx, 0.027, 0.005, 0.033, 'marbleWarm', i * 0.027, 0.071, 0.06);
  }
  portal(ctx, 0, 0.014, 0.046, 0.039, 0.047, 'limestone');
}

export const fortresses = {
  fortress_castle(ctx, { variant, form = 0 } = {}) {
    if (form === 12 && variant === 'citadel') return shakiPalace(ctx);
    if (form >= 6) return regionalFort(ctx, form);
    if (['ridge_fort', 'stone_keep', 'brick_keep'].includes(variant)) return fortifiedCourt(ctx, variant, form);
    if (variant === 'bastion' && coastalForts[ctx.country?.iso2]) return coastalForts[ctx.country.iso2](ctx);
    if (variant === 'bastion' || variant === 'citadel') return stoneFort(ctx, variant === 'citadel', form);
    const n = ctx.hi ? 12 : 8;
    addCyl(ctx, 0.134, 0.148, 0.024, 14, 'emerald', 0, 0, 0);
    addBox(ctx, 0.184, 0.014, 0.156, 'granite', 0, 0.024, 0);
    addBox(ctx, 0.086, 0.142, 0.074, 'travertine', 0, 0.038, -0.018);
    addBox(ctx, 0.094, 0.008, 0.082, 'marbleWarm', 0, 0.180, -0.018);
    if (form % 2) addPyramid(ctx, 0.050, 0.074, 'terracottaDk', 0, 0.188, -0.018);
    else addGableRoof(ctx, 0.098, 0.088, 0.055, 'terracotta', 0, 0.188, -0.018);
    for (const x of [-0.026, 0, 0.026]) portal(ctx, x, 0.130, 0.020, 0.022, 0.040, 'limestone', true, 'windowAmber');
    addCyl(ctx, 0.002, 0.002, 0.047, 5, 'ironDark', 0, 0.240, -0.018);
    addBox(ctx, 0.034, 0.018, 0.003, 'crimson', 0.017, 0.268, -0.018);
    addArchedWall(ctx, 0.160, 0.070, 0.022, 0.038, 0.054, 'limestone', 0, 0.038, 0.064);
    addArchedWall(ctx, 0.062, 0.082, 0.014, 0.034, 0.052, 'travertine', 0, 0.038, 0.082);
    addBox(ctx, 0.042, 0.008, 0.052, 'woodWarm', 0, 0.030, 0.107);
    addBox(ctx, 0.160, 0.070, 0.018, 'limestone', 0, 0.038, -0.064);
    for (const s of sides) {
      addBox(ctx, 0.018, 0.070, 0.128, 'limestone', s * 0.080, 0.038, 0);
      for (let i = -2; i <= 2; i++) {
        addBox(ctx, 0.014, 0.014, 0.020, 'marbleWarm', i * 0.024, 0.108, s * 0.064);
        if (ctx.hi) addBox(ctx, 0.020, 0.014, 0.012, 'marbleWarm', s * 0.080, 0.108, i * 0.021);
      }
      for (const z of [-0.064, 0.064]) {
        const x = s * 0.080;
        if ((form === 2 && z > 0) || (form === 3 && z < 0 && s > 0)) continue;
        const top = z > 0 ? 0.156 : s < 0 ? 0.200 : 0.179;
        if (form === 1 || (form === 4 && z < 0)) {
          addBox(ctx, 0.048, top - 0.024, 0.048, 'limestone', x, 0.024, z);
          addBox(ctx, 0.008, 0.022, 0.050, 'archShadow', x, top - 0.031, z);
          addBox(ctx, 0.054, 0.007, 0.054, 'graniteLt', x, top, z);
          for (const dx of sides) for (const dz of sides) {
            addBox(ctx, 0.013, 0.016, 0.013, 'limestone', x + dx * 0.020, top + 0.007, z + dz * 0.020);
          }
          continue;
        }
        addCyl(ctx, 0.022, 0.029, top - 0.024, n, 'limestone', x, 0.024, z);
        addCyl(ctx, 0.028, 0.022, 0.014, n, 'graniteLt', x, top - 0.012, z);
        addBox(ctx, 0.007, 0.026, 0.049, 'archShadow', x, top - 0.046, z);
        const pitch = form === 5 ? 0.106 : 0.074;
        addCone(ctx, 0.033, pitch, n, 'slateBlue', x, top + 0.002, z);
        if (ctx.hi) addSphere(ctx, 0.004, 5, 3, 'gold', x, top + pitch + 0.002, z);
      }
    }
  },

  adobe_citadel(ctx, { variant, form = 0 } = {}) {
    if (variant === 'excavation' || variant === 'cliff_niches') return excavation(ctx, variant === 'cliff_niches');
    if (variant) return historicQuarter(ctx, variant);
    addCyl(ctx, 0.140, 0.148, 0.014, 16, 'sandLight', 0, 0, 0);
    if (form === 5) {
      // A timber colonnade supports the deep eaves of the thatched hall.
      for (const [x, z, r] of [[0, -0.038, 0.085], [-0.073, 0.063, 0.041], [0.076, 0.055, 0.032]]) {
        addCyl(ctx, r * 0.72, r * 0.72, r * 0.73, 20, 'adobe', x, 0.014, z);
        addBox(ctx, r * 0.38, r * 0.61, 0.006, 'woodDark', x, 0.014, z + r * 0.71);
        for (let i = 0; i < 12; i++) {
          const a = Math.PI * (i + 0.5) / 6;
          addCyl(ctx, 0.002, 0.002, r * 0.78, 6, 'woodWarm', x + r * 0.88 * Math.sin(a), 0.014, z + r * 0.88 * Math.cos(a));
        }
        addCyl(ctx, r * 0.68, r, r * 0.43, 20, 'woodWarm', x, 0.014 + r * 0.7, z);
        addCone(ctx, r * 0.71, r * 0.63, 20, 'sandstone', x, 0.014 + r * 1.13, z);
      }
      return;
    }
    if (form === 1 || form === 4) {
      const palace = form === 4;
      addBox(ctx, 0.192, 0.091, 0.061, 'adobe', 0, 0.014, -0.052);
      if (palace) addGableRoof(ctx, 0.208, 0.074, 0.054, 'terracottaDk', 0, 0.105, -0.052);
      else addBox(ctx, 0.201, 0.008, 0.067, 'sandstone', 0, 0.105, -0.052);
      for (let i = -4; i <= 4; i++) {
        addBox(ctx, 0.009, 0.022, 0.064, 'archShadow', i * 0.02, 0.071, -0.052);
        if (!palace) addBox(ctx, 0.01, 0.011, 0.012, 'adobe', i * 0.022, 0.113, -0.026);
      }
      for (const side of sides) {
        addBox(ctx, 0.035, 0.052, 0.111, 'adobe', side * 0.079, 0.014, 0.033);
        if (palace) addGableRoof(ctx, 0.115, 0.044, 0.023, 'terracottaDk', side * 0.079, 0.066, 0.033, Math.PI / 2);
        else addBox(ctx, 0.048, 0.047, 0.018, 'adobe', side * 0.051, 0.014, 0.08);
      }
      addArchedWall(ctx, 0.083, 0.073, 0.03, 0.038, 0.053, 'sandstone', 0, 0.014, palace ? -0.01 : 0.08);
      return;
    }
    if (form === 2 || form === 3) {
      const fort = form === 3;
      addBox(ctx, 0.167, 0.063, 0.12, 'adobe', 0, 0.014, 0);
      portal(ctx, 0, 0.014, 0.061, 0.046, 0.055, 'terracottaDk');
      const turrets = fort ? [[0, -0.034, 0.072, 0.174]] : [[0, -0.052, 0.037, 0.136]];
      for (const side of sides) for (const end of sides) {
        turrets.push([side * 0.077, end * 0.056, 0.031, 0.116 - (fort ? 0.014 : side * 0.018) * end]);
      }
      for (const [x,z,r,top] of turrets) {
        addCyl(ctx, r * 0.86, r, top - 0.014, 16, 'adobe', x, 0.014, z);
        addCyl(ctx, r * 0.92, r * 0.9, 0.005, 16, 'terracottaDk', x, top, z);
        addCyl(ctx, r * 0.91, r * 0.91, 0.007, 16, 'sandstone', x, top + 0.005, z);
        const count = r > 0.05 ? 16 : 8;
        for (let i = 0; i < count; i++) {
          const a = i * 2 * Math.PI / count;
          if (fort) addBox(ctx, 0.01, 0.009, 0.007, 'sandstone', x + r * 0.84 * Math.sin(a), top + 0.012, z + r * 0.84 * Math.cos(a), 0, a);
          if (i % 2 === 0) addBox(ctx, 0.005, 0.016, 0.005, 'archShadow', x + r * 0.89 * Math.sin(a), top - 0.025, z + r * 0.89 * Math.cos(a), 0, a);
        }
      }
      return;
    }
    addBox(ctx, 0.160, 0.072, 0.126, 'adobe', 0, 0.014, -0.010);
    taper(ctx, 0.116, 0.084, 0.152, 'terracotta', 0, 0.060, -0.018);
    addBox(ctx, 0.090, 0.009, 0.090, 'sandstone', 0, 0.212, -0.018);
    for (const y of [0.112, 0.163]) {
      const w = 0.116 - (y - 0.060) * 0.21;
      for (const x of [-0.024, 0, 0.024]) {
        addBox(ctx, 0.009, 0.020, w + 0.003, 'archShadow', x, y, -0.018);
        addBox(ctx, 0.006, 0.006, w + 0.016, 'woodDark', x, y + 0.023, -0.018);
      }
    }
    portal(ctx, 0, 0.014, 0.054, 0.056, 0.085, 'terracottaDk', true);
    for (const s of sides) {
      for (const z of [-0.066, 0.048]) {
        const x = s * 0.078;
        const top = z > 0 ? 0.146 : 0.187;
        taper(ctx, 0.058, 0.038, top - 0.014, 'adobe', x, 0.014, z);
        addBox(ctx, 0.044, 0.009, 0.044, 'terracottaDk', x, top - 0.014, z);
        addBox(ctx, 0.042, 0.010, 0.042, 'sandstone', x, top - 0.005, z);
        addBox(ctx, 0.008, 0.021, 0.044, 'archShadow', x, top - 0.043, z);
        for (const dx of sides) for (const dz of sides) {
          taper(ctx, 0.011, 0.005, 0.022, 'adobe', x + dx * 0.015, top + 0.005, z + dz * 0.015);
        }
        if (ctx.hi) for (const dx of sides) addBox(ctx, 0.005, 0.005, 0.056, 'woodDark', x + dx * 0.010, top - 0.022, z);
      }
      for (const z of sides) taper(ctx, 0.018, 0.008, 0.035, 'adobe', s * 0.036, 0.221, -0.018 + z * 0.036);
    }
  },

};

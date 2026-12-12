import { monteCarlo } from './ceremonial-facades.js';
import { bissauVelho } from './bissau-velho.js';
import { Shape, ExtrudeGeometry } from 'three';
import { HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addSphere, addTorus, addStrut, addArchedWall, addGableRoof, addTree } from './primitives.js';
import { sides, taper, stairs, portal } from './architecture-details.js';
import { cathedralSites } from './cathedral-sites.js';
import { sanctuary } from './historic-stonework.js';
import { merchantQuarter } from './merchant-quarter.js';
import { modernCities, civicSites, townSquares } from './city-skylines.js';
import { fortresses } from './fortresses.js';
import { ancientSites } from './ancient-sites.js';
import { temples } from './temples.js';
import { settlements } from './timber-settlements.js';

// Projecting limestone trim casts a shadow across the recessed, alternating
// panes. Rows can run across the garden front or along the returning wings.
function palaceBays(ctx, x, z, count, spacing, top, angle) {
  const dx = Math.cos(angle), dz = -Math.sin(angle);
  const trim = (u, out, w, h, d, y, mat) => addBox(ctx, w, h, d, mat,
    x + dx * u - dz * out, y, z + dz * u + dx * out, 0, angle);
  const floors = top > 0.095 ? 3 : 2;
  const rise = (top - 0.024) / floors;
  trim(0, 0, count * spacing, 0.004, 0.005, 0.022, 'travertineLt');
  for (let floor = 0; floor < floors; floor++) {
    const base = 0.024 + rise * floor;
    const height = rise * (floor === 1 ? 0.62 : 0.50);
    const w = spacing * 0.48;
    trim(0, 0, count * spacing, 0.002, 0.004, base + rise - 0.003, 'marbleWarm');
    for (let i = 0; i < count; i++) {
      const u = (i - (count - 1) / 2) * spacing;
      const sill = base + 0.004;
      const glazing = (i + floor * 2) % 3 === 1 ? 'windowAmber' : 'operaGlass';
      trim(u, 0.0006, w, height, 0.0016, sill, glazing);
      if (!ctx.hi) continue;
      trim(u, 0.0016, w + 0.0024, 0.0016, 0.0025, sill - 0.001, 'marbleWarm');
      trim(u, 0.0016, 0.0008, height, 0.0008, sill, 'marbleWarm');
      trim(u, 0.0016, w, 0.0009, 0.0009, sill + height * 0.66, 'marbleWarm');
      if (floor === 1) trim(u, 0.0016, w + 0.003, 0.002, 0.0025, sill + height, 'marble');
    }
  }
  for (let i = 0; i <= count; i++) {
    const u = spacing * (i - count / 2);
    trim(u, 0.001, 0.0026, top - 0.026, 0.003, 0.026, 'marbleWarm');
    if (ctx.hi) trim(u, 0.001, 0.0042, 0.003, 0.0045, top - 0.005, 'marble');
  }
}

// The station has a long, symmetrical arcaded frontage. The ribbed
// copper cupola sits on a short glazed drum behind the entrance clock.
function maputoStation(ctx) {
  const n = ctx.hi ? 24 : 12;
  const mint = 'faience';
  addBox(ctx,0.266,0.005,0.102,'limestone',0,0.014,-0.009);
  addBox(ctx,0.246,0.049,0.066,mint,0,0.019,-0.021);
  addGableRoof(ctx,0.249,0.071,0.016,'slateRoof',0,0.068,-0.021);
  for (const side of sides) {
    const x=side*0.109;
    addBox(ctx,0.038,0.064,0.073,mint,x,0.019,-0.003);
    for (const y of [0.019,0.05,0.081]) addBox(ctx,0.041,0.003,0.075,'whitewash',x,y,-0.003);
    for (const dz of sides) addBox(ctx,0.003,0.064,0.004,'marbleWarm',x+dz*0.017,0.019,0.034);
    for (const y of [0.023,0.054]) for (const dx of sides) {
      addBox(ctx,0.009,0.019,0.003,'operaGlass',x+dx*0.007, y,0.034);
      addBox(ctx,0.012,0.002,0.004,'marbleWarm',x+dx*0.007, y+0.019,0.035);
    }
    addGableRoof(ctx,0.075,0.041,0.014,'slateRoof',x,0.084,-0.003,HALF_PI);
    for (let i=0;i<4;i++) {
      const u=side*(0.042+i*0.0135);
      portal(ctx,u,0.019,0.013,0.0135,0.026,'whitewash',false,i%2?'windowAmber':'operaGlass');
      addBox(ctx,0.008,0.014,0.003,'operaGlass',u,0.05,0.012);
      addBox(ctx,0.002,0.02,0.013,'marbleWarm',u+side*0.006,0.047,0.018);
      if (ctx.hi) for (const dx of [-0.004,0,0.004]) addCyl(ctx,0.0007,0.0008,0.007,5,'whitewash',u+dx,0.047,0.023);
    }
    for (const y of [0.045,0.053,0.067]) addBox(ctx,0.055,0.002,0.015,'marbleWarm',side*0.063,y,0.018);
  }
  addBox(ctx,0.071,0.066,0.074,mint,0,0.018,-0.003);
  for(let i=-1;i<=1;i++) portal(ctx,i*0.021,0.018,0.035,0.021,0.035,'whitewash');
  for (let i=-2;i<=2;i++) {
    addBox(ctx,0.008,0.015,0.003,'windowAmber',i*0.012,0.056,0.035);
    addBox(ctx,0.002,0.023,0.006,'marbleWarm',i*0.014,0.054,0.038);
  }
  for (const y of [0.052,0.076,0.082]) addBox(ctx,0.076,0.003,0.084,'marbleWarm',0,y,0);
  addCyl(ctx,0.03,0.03,0.013,n,'slateRoof',0,0.085,-0.003);
  for (let i=0;i<12;i++) {
    const a=i*Math.PI/6;
    addCyl(ctx,0.0017,0.0017,0.014,6,'whitewash',0.03*Math.cos(a),0.085,0.03*Math.sin(a)-0.003);
    if (!ctx.hi) continue;
    const point=t=>[0.0314*Math.cos(t)*Math.cos(a),0.101+0.028*Math.sin(t),0.0314*Math.cos(t)*Math.sin(a)-0.003];
    for(let j=0;j<6;j++) addStrut(ctx,point(j*Math.PI/12),point((j+1)*Math.PI/12),0.00085,0.0008,'steel');
  }
  addCyl(ctx,0.033,0.033,0.004,n,'marbleWarm',0,0.097,-0.003);
  addDome(ctx,0.031,0.90,n,10,mint,0,0.101,-0.003);
  addCyl(ctx,0.005,0.006,0.008,8,'ironDark',0,0.128,-0.003);
  addDome(ctx,0.006,1,10,5,mint,0,0.136,-0.003);
  addCone(ctx,0.0016,0.011,6,'gold',0,0.142,-0.003);
  addCyl(ctx,0.0115,0.0115,0.006,20,'marbleWarm',0,0.082,0.037,HALF_PI);
  addTorus(ctx,0.010,0.001,5,18,'ironBronze',0,0.082,0.043);
  addBox(ctx,0.001,0.007,0.001,'ironDark',0,0.082,0.044);
  addBox(ctx,0.005,0.001,0.001,'ironDark',-0.002,0.082,0.044);
  if(ctx.hi)for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    addBox(ctx,.00062,.0012,.0007,'ironDark',.0081*Math.sin(a),.0814+.0081*Math.cos(a),.0433,0,0,-a);
  }
}

function civicLandmark(ctx, form) {
  if (form === 10) return maputoStation(ctx);
  if (form === 6) {
    // Yerevan Cascade. Stairs on both sides connect the fountain terraces.
    for (let i = 0; i < 5; i++) {
      const z = 0.081 - 0.042 * i, top = 0.046 + 0.032 * i;
      addBox(ctx, 0.132, top - 0.014, 0.043, 'travertine', 0, 0.014, z);
      addBox(ctx, 0.136, 0.003, 0.043, 'marbleWarm', 0, top, z);
      addBox(ctx, 0.064, 0.002, 0.019, 'turquoise', 0, top + 0.003, z + 0.004);
      for (const side of sides) {
        for (let j = 0; j < 6; j++) {
          addBox(ctx, 0.02, top - 0.014 - j * 0.0053, 0.0072, 'limestone',
            side * 0.078, 0.014, z - 0.017 + 0.007 * j);
        }
        addTree(ctx, 'cypress', side * 0.054, top + 0.003, z, 0.52);
        // Carved rosettes on the tuff retaining walls and low fountain sprays.
        const x = side * 0.044;
        addCyl(ctx, 0.009, 0.009, 0.002, 12, 'sandstone', x, top - 0.013, z + 0.0216, HALF_PI);
        addSphere(ctx, 0.004, 8, 5, 'marbleWarm', x, top - 0.013, z + 0.024);
        for (let j = 0; ctx.hi && j < 8; j++) {
          const a = j * Math.PI/4;
          addBox(ctx, 0.002, 0.004, 0.002, 'limestone', x + 0.006*Math.sin(a),
            top - 0.015 + 0.006*Math.cos(a), z + 0.024, 0, 0, -a);
        }
        for (const dx of [0.009,0.022]) {
          addCone(ctx, 0.0014, dx < 0.01 ? 0.011 : 0.007, 6, 'glacierDeep', dx*side, top+0.005, z+0.003);
        }
        addBox(ctx, 0.012, 0.021, 0.003, 'archShadow', side * 0.017, top - 0.024, z + 0.021);
      }
    }
    return;
  }
  if (form === 8) {
    // A Palauan bai has a very steep gable and painted horizontal beams.
    addBox(ctx, 0.103, 0.018, 0.182, 'granite', 0, 0.014, 0);
    addBox(ctx, 0.09, 0.052, 0.17, 'woodWarm', 0, 0.032, 0);
    addGableRoof(ctx, 0.205, 0.135, 0.103, 'woodDark', 0, 0.084, 0, HALF_PI);
    for (let i = -3; i <= 3; i++) addBox(ctx, 0.095, 0.032, 0.014, 'archShadow', 0, 0.043, i * 0.022);
    for (const side of sides) {
      for (let i = 0; i < 6; i++) {
        addBox(ctx, 0.118 - i * 0.018, 0.009, 0.004, ['gold', 'vermilion', 'whitewash'][i % 3],
          0, 0.087 + 0.014 * i, side * 0.103);
      }
      addStrut(ctx, [0, 0.188, 0.106], [side * 0.069, 0.081, 0.106], 0.005, 0.007, 'gold');
      addTree(ctx, 'palm', side * 0.094, 0.014, -0.033, 1.38);
    }
    portal(ctx, 0, 0.032, 0.085, 0.034, 0.047, 'woodDark');
    stairs(ctx, 0.037, 0.014, 0.117, 0.006, 0.009, 3);
    return;
  }
  if (form === 9) {
    // Low parallel cell blocks around the open exercise yard.
    for (const s of sides) {
      addBox(ctx, 0.046, 0.041, 0.179, 'limestone', s * 0.069, 0.014, 0);
      addGableRoof(ctx, 0.186, 0.053, 0.014, 'slateRoof', s * 0.069, 0.055, 0, HALF_PI);
      for (let i = -4; i <= 4; i++) addBox(ctx, 0.048, 0.012, 0.008, 'ironDark', s * 0.069, 0.035, i * 0.018);
      addBox(ctx, 0.098, 0.032, 0.011, 'limestone', 0, 0.014, s * 0.079);
    }
    addBox(ctx, 0.044, 0.059, 0.034, 'whitewash', 0, 0.014, 0.08);
    addPyramid(ctx, 0.025, 0.023, 'slateRoof', 0, 0.073, 0.08);
    portal(ctx, 0, 0.014, 0.097, 0.03, 0.042, 'limestone');
    return;
  }
  const tower = form === 3, royal = form === 7;
  const wall = tower ? 'limestone' : royal ? 'marble' : 'ochrePlaza';
  const top = tower ? 0.122 : 0.1;
  addBox(ctx, 0.218, top - 0.014, 0.086, wall, 0, 0.014, -0.02);
  palaceBays(ctx, 0, 0.023, 11, 0.0195, top, 0);
  addGableRoof(ctx, 0.226, 0.095, tower ? 0.043 : 0.026, tower ? 'slateRoof' : 'terracotta', 0, top, -0.02);
  if (tower) {
    addBox(ctx, 0.054, 0.179, 0.059, wall, -0.068, 0.014, 0.022);
    addBox(ctx, 0.063, 0.009, 0.066, 'travertine', -0.068, 0.193, 0.022);
    for (let i = -1; i <= 1; i++) {
      addBox(ctx, 0.009, 0.026, 0.061, 'archShadow', -0.068 + i * 0.015, 0.153, 0.022);
      addBox(ctx, 0.012, 0.015, 0.013, wall, -0.068 + i * 0.024, 0.202, 0.048);
    }
    addPyramid(ctx, 0.031, 0.048, 'slateRoof', -0.068, 0.202, 0.022);
  } else {
    for (const s of sides) {
      addBox(ctx, 0.046, 0.103, 0.061, wall, s * 0.084, 0.014, 0.042);
      addPyramid(ctx, 0.034, 0.044, royal ? 'gold' : 'terracottaDk', s * 0.084, 0.117, 0.042);
      palaceBays(ctx, s * 0.084, 0.073, 2, 0.021, 0.117, 0);
    }
    if (royal) {
      addCyl(ctx, 0.048, 0.051, 0.052, 16, wall, 0, 0.097, -0.006);
      addDome(ctx, 0.051, 1.32, 16, 8, 'gold', 0, 0.149, -0.006);
      addCyl(ctx, 0.001, 0.003, 0.027, 6, 'gold', 0, 0.215, -0.006);
    }
  }
  for (let i = -1; i <= 1; i++) portal(ctx, i * 0.024, 0.014, 0.024, 0.024, 0.046, 'travertine');
}

function dam(ctx) {
  const n = ctx.hi ? 24 : 10;
  addCyl(ctx, 0.146, 0.150, 0.012, n * 2, 'turquoise');

  // All three footprints follow the same upstream arc, so the reservoir
  // meets the concrete face even at the coarser globe resolution.
  function curvedLayer(name, offset, width, y, height, material) {
    attachMesh(ctx, `dam_${name}_${n}`, () => {
      const shape = new Shape();
      for (let i = 0; i <= n; i++) {
        const t = 2 * i / n - 1;
        const depth = 0.038 * (1 - t * t) - offset;
        if (i === 0) shape.moveTo(-0.120, depth);
        else shape.lineTo(0.120 * t, depth);
      }
      const inset = name === 'lake' ? 1 : 0; // The lake shares both endpoints with the wall.
      for (let i = n - inset; i >= inset; i--) {
        const t = 2 * i / n - 1;
        if (name === 'lake') shape.lineTo(0.120 * Math.sin(t * HALF_PI), 0.130 * Math.cos(t * HALF_PI));
        else shape.lineTo(0.120 * t, 0.038 * (1 - t * t) - offset - width);
      }
      return new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    }, material, 0, y, 0, -HALF_PI);
  }
  curvedLayer('lake', 0, 0, 0.011, 0.095, 'oceanDeep');
  curvedLayer('wall', 0, 0.025, 0.011, 0.105, 'graniteLt');
  curvedLayer('crest', -0.003, 0.031, 0.116, 0.008, 'marbleWarm');
  for (const side of sides) {
    addCyl(ctx, 0.024, 0.038, 0.119, 7, 'granite', side * 0.118, 0.010, 0.008);
    addCyl(ctx, 0.023, 0.025, 0.006, 7, 'olive', side * 0.118, 0.129, 0.008);
    addBox(ctx, 0.024, 0.023, 0.026, 'travertineLt', side * 0.076, 0.124, -0.010);
    addBox(ctx, 0.026, 0.008, 0.028, 'slateRoof', side * 0.076, 0.140, -0.010);
    if (ctx.hi) addTree(ctx, 'pine', side * 0.119, 0.135, 0.009, 0.72);
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.023;
    const z = -0.013 + 0.038 * (x / 0.120) ** 2;
    addBox(ctx, 0.020, 0.016, 0.010, 'slateRoof', x, 0.094, z);
    addStrut(ctx, [x, 0.097, z + 0.004], [x, 0.014, 0.054], 0.017, 0.009, 'turquoise');
    addDome(ctx, 0.014, 0.5, 7, 3, 'waterFoam', x, 0.012, 0.055);
    if (ctx.hi) addStrut(ctx, [x, 0.094, z + 0.009], [x, 0.015, 0.060], 0.003, 0.003, 'waterFoam');
  }
}

// A trading square sheltered by a deep veranda. The clock faces the
// market street, with tiled stalls on the two returning sides.
function marketSquare(ctx) {
  const clock = ctx.form === 3;
  const roof = ctx.form === 5 ? 'slateRoof' : 'terracotta';
  addBox(ctx, 0.162, 0.067, 0.058, 'ochrePlaza', 0, 0.014, -0.052);
  addGableRoof(ctx, 0.174, 0.071, 0.026, roof, 0, 0.081, -0.052);
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.023;
    addArchedWall(ctx, 0.023, 0.034, 0.009, 0.017, 0.028, 'whitewash', x, 0.014, -0.009);
    addBox(ctx, 0.014, 0.027, 0.003, 'woodDark', x, 0.014, -0.023);
    addBox(ctx, 0.013, 0.021, 0.003, 'windowAmber', x, 0.054, -0.023);
    for (const dx of [-0.009, 0.009]) {
      addBox(ctx, 0.004, 0.021, 0.003, 'woodWarm', x + dx, 0.054, -0.023);
    }
  }
  for (const y of [0.048, 0.079]) addBox(ctx, 0.17, 0.004, 0.024, 'marbleWarm', 0, y, -0.013);
  for (let i = -4; i <= 4; i++) addCyl(ctx, 0.0017, 0.002, 0.027, 6, 'whitewash', i * 0.02, 0.052, -0.005);
  for (const side of sides) {
    const x = side * 0.079;
    for (let i = 0; i < (clock ? 3 : 2); i++) {
      const z = 0.018 + i * 0.033;
      addBox(ctx, 0.031, 0.013, 0.024, 'woodWarm', x, 0.014, z);
      for (const dz of [-0.011, 0.011]) addBox(ctx, 0.003, 0.021, 0.003, 'woodDark', x, 0.026, z + dz);
      addGableRoof(ctx, 0.031, 0.047, 0.012, i % 2 ? 'pastelBlue' : 'pastelCoral', x, 0.046, z, HALF_PI);
    }
    if (!clock) addTree(ctx, ctx.form === 2 ? 'tropical' : 'broadleaf', x, 0.014, 0.088, 1.1);
  }
  if (!clock) return;
  addBox(ctx, 0.034, 0.011, 0.034, 'limestone', 0, 0.014, 0.057);
  addBox(ctx, 0.018, 0.088, 0.018, 'whitewash', 0, 0.025, 0.057);
  addBox(ctx, 0.028, 0.029, 0.028, 'whitewash', 0, 0.113, 0.057);
  for (const y of [0.108, 0.141]) addBox(ctx, 0.032, 0.005, 0.032, 'ironDark', 0, y, 0.057);
  addCyl(ctx, 0.011, 0.011, 0.031, 12, 'ironDark', 0, 0.127, 0.0415, HALF_PI);
  addCyl(ctx, 0.009, 0.009, 0.032, 12, 'marble', 0, 0.127, 0.041, HALF_PI);
  addBox(ctx, 0.0015, 0.008, 0.001, 'ironDark', 0, 0.127, 0.073);
  addBox(ctx, 0.006, 0.0015, 0.001, 'ironDark', 0.003, 0.127, 0.073);
  addPyramid(ctx, 0.018, 0.029, 'verdigris', 0, 0.146, 0.057);
  addSphere(ctx, 0.003, 6, 4, 'gold', 0, 0.176, 0.057);
}

function oldTown(ctx) {
  // Paired guild houses frame the arcaded town hall and clock tower.
  for (const s of sides) {
    for (const [offset, z, top, wall] of [[0.051, -0.044, 0.119, s > 0 ? 'ochrePlaza' : 'brick'],
      [0.095, -0.019, 0.092, s > 0 ? 'brick' : 'pastelBlue']]) {
      const x = s * offset;
      addBox(ctx, 0.044, top - 0.014, 0.074, wall, x, 0.014, z);
      addGableRoof(ctx, 0.074, 0.044, 0.036, 'slateRoof', x, top, z, HALF_PI);
      for (let i = 0; i < 4; i++) {
        const w = 0.044 - i * 0.011;
        addBox(ctx, w, 0.010, 0.009, wall, x, top + i * 0.010, z + 0.040);
        if (ctx.hi) addBox(ctx, w + 0.002, 0.002, 0.011, 'marbleWarm', x, top + i * 0.010 + 0.008, z + 0.040);
      }
      for (const dx of sides) for (const y of [0.046, 0.071])
        addBox(ctx, 0.009, 0.015, 0.004, 'windowAmber', x + dx * 0.010, y, z + 0.037);
      addBox(ctx, 0.014, 0.026, 0.005, 'woodDark', x, 0.014, z + 0.037);
    }
    addTree(ctx, 'broadleaf', s * 0.088, 0.014, 0.066, 0.94);
  }
  addBox(ctx, 0.058, 0.151, 0.070, 'marbleWarm', 0, 0.014, -0.030);
  for (const x of [-0.022, 0, 0.022]) portal(ctx, x, 0.014, 0.007, 0.022, 0.048, 'travertine');
  for (const y of [0.062, 0.110, 0.161]) addBox(ctx, 0.067, 0.006, 0.080, 'brick', 0, y, -0.030);
  for (const x of [-0.016, 0, 0.016]) addBox(ctx, 0.009, 0.023, 0.005, 'archShadow', x, 0.076, 0.005);
  addCyl(ctx, 0.019, 0.019, 0.005, 12, 'slateRoof', 0, 0.139, 0.005, HALF_PI);
  addBox(ctx, 0.003, 0.014, 0.003, 'gold', 0, 0.139, 0.011);
  addBox(ctx, 0.011, 0.003, 0.003, 'gold', 0.005, 0.138, 0.011);
  addPyramid(ctx, 0.039, 0.066, 'verdigris', 0, 0.167, -0.030);
  addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.233, -0.030);
}

export const builders = {
  ...fortresses,
  ...ancientSites,
  ...temples,
  ...settlements,

  // 4. Historic Multi-Arched Stone Bridge & Aqueduct (Stari Most, Charles Bridge, Chapel Bridge, Segovia)
  aqueduct_bridge(ctx, { variant } = {}) {
    if (variant === 'dam') return dam(ctx);
    const hi = ctx.hi;
    // Shimmering turquoise river flowing beneath the historic bridge
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Rocky stone river embankments on both banks
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald', -0.102, 0.010, 0);
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald',  0.102, 0.010, 0);

    // Rising spans meet at shared piers, with a continuous parapet above.
    for (const i of [-1, 0, 1]) {
      const x = i * 0.062;
      const h = i ? 0.078 : 0.092;
      addArchedWall(ctx, 0.062, h, 0.040, 0.048, h - 0.010, 'limestone', x, 0.010, 0);
      addBox(ctx, 0.062, 0.006, 0.048, 'travertine', x, h + 0.010, 0);
      for (const side of sides) {
        addBox(ctx, 0.062, 0.010, 0.006, 'marbleWarm', x, h + 0.016, side * 0.021);
        if (hi) addTorus(ctx, 0.026, 0.003, 4, 10, 'travertine', x, h - 0.024, side * 0.020, 0, 0, 0, Math.PI);
      }
    }
    for (const side of sides) {
      const x = side * 0.031;
      addCyl(ctx, 0.010, 0.016, 0.042, 6, 'graniteLt', x, 0.011, 0);
      addBox(ctx, 0.016, 0.026, 0.046, 'travertine', x, 0.090, 0);
      addSphere(ctx, 0.006, 6, 4, 'lanternWarm', x, 0.121, 0.020);
      const tx = side * 0.103;
      addBox(ctx, 0.038, 0.062, 0.054, 'travertine', tx, 0.037, 0);
      addArchedWall(ctx, 0.054, 0.064, 0.038, 0.030, 0.050, 'marbleWarm', tx, 0.099, 0, HALF_PI);
      addBox(ctx, 0.042, 0.024, 0.058, 'limestone', tx, 0.163, 0);
      addBox(ctx, 0.012, 0.016, 0.060, 'operaGlass', tx, 0.167, 0);
      addPyramid(ctx, 0.032, 0.048, 'terracotta', tx, 0.187, 0);
      addTree(ctx, 'cypress', tx, 0.064, side * 0.052, 0.85);
    }
  },

  // 6. Historic Colonial Plaza & Bell Tower (Colonia del Sacramento, Havana, Cartagena, Quito, Pelourinho)
  colonial_plaza(ctx, { biome, variant, country } = {}) {
    if (variant === 'quayside' || variant === 'shophouses') return merchantQuarter(ctx, variant);
    const hi = ctx.hi;
    // Sun-warmed cobbled limestone town plaza
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'travertineLt', 0, 0, 0);
    if (country?.iso2 === 'GW' && /bissau velho/i.test(ctx.landmark?.name)) return bissauVelho(ctx);
    const square = townSquares[country?.iso2];
    if (variant === 'old_town' && square) return square(ctx);
    if (variant !== 'old_town' && ctx.form === 3) return marketSquare(ctx);
    // Central circular turquoise plaza fountain!
    addCyl(ctx, 0.026, 0.028, 0.012, 10, 'marbleWarm', 0.004, 0.014, 0.056);
    addCyl(ctx, 0.020, 0.020, 0.010, 10, 'turquoise',  0.004, 0.018, 0.056);
    addCyl(ctx, 0.004, 0.006, 0.024, 6,  'marble',     0.004, 0.020, 0.056);

    if (variant === 'old_town') return oldTown(ctx);
    if ([1, 2, 5].includes(ctx.form)) return marketSquare(ctx);

    // Iconic whitewashed & ochre BAROQUE CHURCH BELL TOWER anchoring the plaza (back-left)!
    addBox(ctx, 0.082, 0.084, 0.068, 'whitewash', -0.024, 0.014, -0.036);
    addGableRoof(ctx, 0.086, 0.072, 0.028, 'terracotta', -0.024, 0.098, -0.036, 0);
    addBox(ctx, 0.036, 0.112, 0.036, 'ochrePlaza', -0.056, 0.014, -0.022);
    addArchedWall(ctx, 0.036, 0.044, 0.036, 0.022, 0.038, 'ochrePlaza', -0.056, 0.126, -0.022);
    addCyl(ctx, 0.004, 0.010, 0.015, 8, 'gold', -0.056, 0.143, -0.022);
    for (const y of [0.120, 0.166]) addBox(ctx, 0.042, 0.006, 0.042, 'marble', -0.056, y, -0.022);
    portal(ctx, -0.012, 0.014, 0, 0.038, 0.052, 'travertine');
    addTorus(ctx, 0.011, 0.003, 4, 10, 'ochrePlaza', -0.012, 0.081, -0.001);
    addGableRoof(ctx, 0.012, 0.056, 0.024, 'marbleWarm', -0.012, 0.098, -0.002, HALF_PI);

    addDome(ctx, 0.020, 1.15, hi ? 12 : 8, 5, 'terracotta', -0.056, 0.170, -0.022);
    addCyl(ctx, 0.002, 0.003, 0.022, 4, 'gold', -0.056, 0.192, -0.022);

    // Colorful arcaded colonial townhomes framing the cobbled square (coral, pastel-blue, ochre)!
    addBox(ctx, 0.064, 0.068, 0.054, 'pastelCoral', 0.056, 0.014, -0.024);
    addGableRoof(ctx, 0.068, 0.058, 0.022, 'terracottaDk', 0.056, 0.082, -0.024, 0);
    for (const x of [0.038, 0.056, 0.074]) addBox(ctx, 0.010, 0.020, 0.058, 'operaGlass', x, 0.052, -0.024);
    addBox(ctx, 0.066, 0.005, 0.016, 'marble', 0.056, 0.048, 0.008);
    if (hi) for (let i = 0; i < 8; i++) addBox(ctx, 0.003, 0.010, 0.003, 'ironDark', 0.028 + i * 0.008, 0.053, 0.014);
    // Real front arched colonnade loggia on the colonial townhouse!
    for (const ax of [0.038, 0.056, 0.074]) {
      addArchedWall(ctx, 0.019, 0.034, 0.008, 0.012, 0.024, 'marbleWarm', ax, 0.014, 0.006, 0, 1, 1, 1, { segs: 4 });
    }

    addBox(ctx, 0.044, 0.058, 0.056, 'pastelBlue', -0.078, 0.014, 0.034);
    addGableRoof(ctx, 0.048, 0.060, 0.020, 'terracotta', -0.078, 0.072, 0.034, HALF_PI);
    addBox(ctx, 0.048, 0.016, 0.034, 'windowAmber', -0.078, 0.042, 0.034);

    const warm = ['island', 'savanna', 'tropical', 'mediterranean'].includes(biome);
    addTree(ctx, warm ? 'palm' : 'broadleaf', 0.076, 0.014, 0.058, 1.15);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.018, 0.042, 0.010);
  },

  cathedral_spire(ctx, { variant, country } = {}) {
    if (variant) return sanctuary(ctx, variant);
    const site = cathedralSites[country?.iso2];
    if (site) return site(ctx);
    const antwerp = country?.iso2 === 'BE';
    const malabo = country?.iso2 === 'GQ';
    const stone = malabo ? 'whitewash' : 'limestone';
    const roof = malabo ? 'slateBlue' : 'slateRoof';
    addBox(ctx, 0.178, 0.014, 0.214, 'limestone', 0, 0, 0);
    addBox(ctx, 0.070, 0.124, 0.158, 'travertine', 0, 0.014, -0.010);
    addGableRoof(ctx, 0.166, 0.082, 0.054, roof, 0, 0.138, -0.010, HALF_PI);
    addBox(ctx, 0.156, 0.100, 0.046, 'limestone', 0, 0.014, -0.026);
    addGableRoof(ctx, 0.162, 0.054, 0.050, 'slateBlue', 0, 0.114, -0.026);
    addCyl(ctx, 0.028, 0.029, 0.100, 10, 'limestone', 0, 0.014, -0.084);
    addCone(ctx, 0.032, 0.042, 10, 'slateBlue', 0, 0.114, -0.084);
    addCone(ctx, 0.015, 0.088, 8, 'verdigris', 0, 0.178, -0.026);
    portal(ctx, 0, 0.014, 0.071, 0.050, 0.065, 'marbleWarm', true, 'operaGlass');
    addCyl(ctx, 0.021, 0.021, 0.007, 12, 'windowAmber', 0, 0.107, 0.068, HALF_PI);
    addTorus(ctx, 0.022, 0.004, 5, 12, 'marble', 0, 0.107, 0.075);
    for (let i = 0; i < (ctx.hi ? 6 : 3); i++) {
      const a = Math.PI * i / (ctx.hi ? 6 : 3);
      addStrut(ctx, [-0.021 * Math.cos(a), 0.107 - 0.021 * Math.sin(a), 0.076],
        [0.021 * Math.cos(a), 0.107 + 0.021 * Math.sin(a), 0.076], 0.003, 0.003, 'limestone');
    }
    for (const s of sides) {
      const x = s * 0.048;
      addBox(ctx, 0.042, 0.142, 0.048, stone, x, 0.014, 0.060);
      portal(ctx, x, 0.032, 0.085, 0.026, 0.074, 'travertine', true, 'windowAmber');
      if (antwerp && s === 1) {
        // Only the north tower reached its openwork crown.
        addBox(ctx, 0.048, 0.006, 0.052, stone, x, 0.156, 0.060);
        addPyramid(ctx, 0.022, 0.014, roof, x, 0.162, 0.060);
      } else {
        addArchedWall(ctx, 0.042, 0.050, 0.044, 0.020, 0.044, 'marbleWarm', x, 0.156, 0.060, 0, 1, 1, 1, { pointed: true });
        for (const y of [0.128, 0.151, 0.206]) addBox(ctx, 0.048, 0.006, 0.052, stone, x, y, 0.060);
        if (antwerp) {
          for (let j = 0; j < 3; j++) {
            const y = 0.212 + j * 0.028, r = 0.021 - j * 0.004;
            addCyl(ctx, r + 0.001, r + 0.002, 0.003, 8, stone, x, y + 0.025, 0.060);
            for (let k = 0; k < 8; k++) {
              const a = k * Math.PI / 4;
              addCyl(ctx, 0.0018, 0.0026, 0.025, 5, 'travertineLt', x + r*Math.sin(a), y, 0.060 + r*Math.cos(a));
            }
          }
          addCone(ctx, 0.014, 0.048, 8, stone, x, 0.296, 0.060);
          addSphere(ctx, 0.0035, 8, 5, 'gold', x, 0.344, 0.060);
        } else {
          addCone(ctx, 0.028, 0.110, 8, roof, x, 0.212, 0.060);
        }
        if (ctx.hi) for (const dx of sides) for (const dz of sides) {
          addPyramid(ctx, 0.006, 0.036, stone, x + dx * 0.019, 0.212, 0.060 + dz * 0.020);
        }
      }
      if (malabo) addTree(ctx, 'palm', s * 0.09, 0.014, 0.045, 0.84);
      for (const z of [-0.076, 0.014, 0.039]) {
        addBox(ctx, 0.013, 0.071, 0.014, 'travertine', s * 0.070, 0.014, z);
        addPyramid(ctx, 0.009, 0.028, 'slateBlue', s * 0.070, 0.085, z);
        addStrut(ctx, [s * 0.070, 0.073, z], [s * 0.034, 0.121, z], 0.010, 0.010, 'marbleWarm');
        if (ctx.hi) addBox(ctx, 0.073, 0.060, 0.010, 'operaGlass', 0, 0.064, z);
      }
    }
  },

  modern_skyline(ctx, { country } = {}) {
    addCyl(ctx, 0.138, 0.146, 0.014, 16, 'graniteLt', 0, 0, 0);
    const city = modernCities[country?.iso2];
    if (city) return city(ctx);
    addBox(ctx, 0.192, 0.017, 0.138, 'slateRoof', 0, 0.014, -0.004);
    for (const [x, z, w, y, h, mat] of [
      [-0.015, -0.028, 0.068, 0.031, 0.158, 'glassSky'],
      [-0.015, -0.028, 0.054, 0.189, 0.069, 'glassSky'],
      [-0.015, -0.028, 0.038, 0.258, 0.046, 'steel'],
      [0.057, 0.022, 0.055, 0.031, 0.168, 'oceanDeep'],
      [0.069, -0.047, 0.045, 0.031, 0.094, 'steel'],
      [-0.010, 0.047, 0.044, 0.031, 0.072, 'slateBlue']
    ]) {
      addBox(ctx, w, h, w, mat, x, y, z);
      for (const s of sides) addBox(ctx, 0.005, h, w + 0.004, 'titanium', x + s * w / 2, y, z);
      addBox(ctx, w + 0.006, 0.006, w + 0.006, 'beaconCyan', x, y + h - 0.006, z);
      for (let i = 0.018; i < h - 0.012; i += ctx.hi ? 0.014 : 0.042) {
        addBox(ctx, w + 0.002, 0.004, w + 0.002, i < h * 0.54 ? 'windowAmber' : 'slateRoof', x, y + i, z);
      }
    }
    addCone(ctx, 0.008, 0.056, 6, 'titanium', -0.015, 0.304, -0.028);
    addSphere(ctx, 0.005, 6, 4, 'beaconCyan', -0.015, 0.360, -0.028);
    addCyl(ctx, 0.023, 0.029, 0.140, 10, 'steel', -0.068, 0.031, 0.036);
    addDome(ctx, 0.023, 0.9, 10, 4, 'glassSky', -0.068, 0.171, 0.036);
    for (let i = 0; i < 5; i++) {
      const r = 0.029 - i * 0.001;
      addCyl(ctx, r, r, 0.008, 10, 'oceanDeep', -0.068, 0.049 + i * 0.025, 0.036);
    }
    addBox(ctx, 0.045, 0.018, 0.024, 'titanium', 0.022, 0.138, 0.002, 0, -0.54);
  },

  lowland_palace(ctx, { variant = 'baroque' } = {}) {
    const roman = variant === 'roman';
    const renaissance = variant === 'renaissance';
    const wall = roman ? 'limestone' : renaissance ? 'travertineLt' : 'ochrePlaza';
    const roof = roman || renaissance ? 'terracotta' : 'slateRoof';
    addCyl(ctx, 0.144, 0.150, 0.012, ctx.hi ? 24 : 14, roman ? 'sandLight' : 'emerald', 0, 0, 0);
    addBox(ctx, 0.226, 0.010, 0.156, 'travertineLt', 0, 0.012, -0.006);
    addBox(ctx, 0.166, 0.072, 0.068, wall, 0, 0.022, -0.038);
    addBox(ctx, 0.172, 0.007, 0.074, 'marbleWarm', 0, 0.094, -0.038);
    addGableRoof(ctx, 0.170, 0.074, 0.028, roof, 0, 0.101, -0.038);
    for (const s of sides) {
      const x = s * 0.091;
      addBox(ctx, 0.046, 0.066, 0.122, wall, x, 0.022, -0.011);
      addGableRoof(ctx, 0.128, 0.050, 0.021, roof, x, 0.088, -0.011, HALF_PI);
      palaceBays(ctx, x + s * 0.023, -0.031, 5, 0.017, 0.088, s * HALF_PI);
      palaceBays(ctx, x - s * 0.023, 0.006, 2, 0.014, 0.088, -s * HALF_PI);
      palaceBays(ctx, x, -0.072, 3, 0.015, 0.088, Math.PI);
      palaceBays(ctx, s * 0.049, -0.072, 3, 0.012, 0.094, Math.PI);
      palaceBays(ctx, s * 0.049, -0.004, 3, 0.012, 0.094, 0);
      addBox(ctx, 0.049, 0.004, 0.091, 'marbleWarm', x, 0.085, -0.029);
      const top = roman ? 0.116 : 0.108;
      addBox(ctx, 0.052, top - 0.022, 0.048, wall, x, 0.022, 0.040);
      addBox(ctx, 0.056, 0.006, 0.052, 'marble', x, top, 0.040);
      palaceBays(ctx, x, 0.064, 3, 0.016, top, 0);
      for (const dx of sides) palaceBays(ctx, x + dx * 0.026, 0.040, 3, 0.015, top, dx * HALF_PI);
      if (roman) {
        for (const dx of [-0.020, 0, 0.020]) addBox(ctx, 0.010, 0.010, 0.050, wall, x + dx, top + 0.006, 0.040);
      } else {
        taper(ctx, 0.058, 0.033, 0.030, roof, x, top + 0.006, 0.040);
        addPyramid(ctx, 0.017, 0.009, roof, x, top + 0.036, 0.040);
        // Box-edged parterres and formal paths in the cour d'honneur.
        for (const z of [0.035, 0.058]) {
          addBox(ctx, 0.036, 0.006, 0.019, 'forestDark', s * 0.044, 0.022, z);
          addBox(ctx, 0.029, 0.002, 0.013, 'emeraldLt', s * 0.044, 0.028, z);
          if (ctx.hi) for (const a of [-1, 0, 1]) {
            addSphere(ctx, 0.003, 6, 4, 'pastelCoral', s * 0.044 + a * 0.008, 0.030, z);
          }
        }
        for (const dx of [0.042, 0.069, 0.096]) addTree(ctx, 'cypress', s * dx, 0.012, 0.084, 0.52);
        if (ctx.hi) for (const dx of [-0.014, 0, 0.014]) {
          addBox(ctx, 0.008, 0.011, 0.009, 'marbleWarm', x + dx, top + 0.007, 0.064);
          addBox(ctx, 0.005, 0.007, 0.002, 'operaGlass', x + dx, top + 0.009, 0.068);
          addGableRoof(ctx, 0.011, 0.011, 0.004, roof, x + dx, top + 0.018, 0.064, HALF_PI);
        }
      }
    }
    if (roman) {
      // A freestanding peristyle and octagonal mausoleum inside the outer walls.
      for (let i = -2; i <= 2; i++) addArchedWall(ctx, 0.026, 0.058, 0.014, 0.019, 0.049, wall, i * 0.026, 0.022, 0.054);
      addBox(ctx, 0.134, 0.008, 0.020, 'travertine', 0, 0.080, 0.054);
      addGableRoof(ctx, 0.024, 0.068, 0.018, 'marbleWarm', 0, 0.088, 0.054, HALF_PI);
      addCyl(ctx, 0.038, 0.038, 0.108, 8, 'travertine', 0, 0.022, 0.007);
      addCone(ctx, 0.045, 0.034, 8, 'terracotta', 0, 0.130, 0.007);
      addCyl(ctx, 0.014, 0.014, 0.117, 8, wall, -0.042, 0.022, -0.014);
      addArchedWall(ctx, 0.026, 0.044, 0.026, 0.015, 0.036, wall, -0.042, 0.139, -0.014);
      addPyramid(ctx, 0.017, 0.038, roof, -0.042, 0.183, -0.014);
      return;
    }
    addBox(ctx, 0.060, 0.102, 0.086, wall, 0, 0.022, -0.026);
    palaceBays(ctx, 0, -0.069, 5, 0.011, 0.120, Math.PI);
    for (const x of [-0.018, 0, 0.018]) {
      portal(ctx, x, 0.022, 0.018, 0.018, 0.042, 'marbleWarm', false, 'operaGlass');
      addBox(ctx, 0.011, 0.033, 0.003, x ? 'windowAmber' : 'operaGlass', x, 0.078, 0.017);
      addBox(ctx, 0.0015, 0.033, 0.002, 'marbleWarm', x, 0.078, 0.019);
      addBox(ctx, 0.012, 0.002, 0.002, 'marbleWarm', x, 0.099, 0.019);
      addBox(ctx, 0.014, 0.003, 0.005, 'marble', x, 0.111, 0.018);
    }
    for (const x of [-0.026, -0.010, 0.010, 0.026]) addCyl(ctx, 0.003, 0.004, 0.052, 6, 'marble', x, 0.068, 0.023);
    addBox(ctx, 0.064, 0.006, 0.020, 'marble', 0, 0.068, 0.022);
    addBox(ctx, 0.066, 0.007, 0.094, 'marbleWarm', 0, 0.120, -0.020);
    if (renaissance) {
      addCyl(ctx, 0.024, 0.026, 0.045, 8, 'marbleWarm', 0, 0.127, -0.012);
      addCyl(ctx, 0.011, 0.011, 0.004, 10, 'slateRoof', 0, 0.150, 0.011, HALF_PI);
      addOnionDome(ctx, 0.028, 0.049, 10, 'verdigris', 0, 0.172, -0.012);
      addCone(ctx, 0.004, 0.033, 6, 'gold', 0, 0.218, -0.012);
    } else {
      addGableRoof(ctx, 0.090, 0.066, 0.024, roof, 0, 0.127, -0.020, HALF_PI);
      addGableRoof(ctx, 0.012, 0.072, 0.026, 'marbleWarm', 0, 0.127, 0.030, HALF_PI);
      addCyl(ctx, 0.009, 0.009, 0.003, 18, 'gold', 0, 0.137, 0.035, HALF_PI);
      addCyl(ctx, 0.007, 0.007, 0.001, 18, 'marble', 0, 0.137, 0.038, HALF_PI);
      addStrut(ctx, [0, 0.137, 0.0395], [0, 0.142, 0.0395], 0.0012, 0.0012, 'ironDark');
      addStrut(ctx, [0, 0.137, 0.0395], [0.004, 0.135, 0.0395], 0.0012, 0.0012, 'ironDark');
      for (const x of [-0.031, 0, 0.031]) {
        const y = x ? 0.130 : 0.151;
        addCyl(ctx, 0.002, 0.003, 0.007, 6, 'marble', x, y, 0.030);
        addSphere(ctx, 0.0032, 8, 5, 'gold', x, y + 0.007, 0.030);
      }
      if (ctx.hi) for (const x of [-0.055, -0.040, 0.040, 0.055]) addBox(ctx, 0.008, 0.027, 0.010, 'limestone', x, 0.110, -0.052);
    }
    stairs(ctx, 0.042, 0.012, 0.088, 0.005, 0.012, 2);
    addCyl(ctx, 0.019, 0.022, 0.008, 12, 'marble', 0, 0.012, 0.110);
    addCyl(ctx, 0.016, 0.016, 0.002, 18, 'turquoise', 0, 0.020, 0.110);
    addCyl(ctx, 0.002, 0.005, 0.012, 8, 'marble', 0, 0.022, 0.110);
    addCyl(ctx, 0.009, 0.002, 0.004, 12, 'marble', 0, 0.034, 0.110);
    addSphere(ctx, 0.003, 8, 5, 'waterFoam', 0, 0.038, 0.110, 1, 2, 1);
  },

  // 26. Classical Cultural Hall, Opera, Library & Museum (Trinity College, Odesa Opera, Monaco Museum, Teatro Colón!)
  historic_hall(ctx, { form = 0, country } = {}) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Warm sunlit limestone civic plaza & elevated classical stone podium
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'travertineLt', 0, 0, 0);
    if (country?.iso2 === 'MC' && /place du casino/i.test(ctx.landmark?.name)) return monteCarlo(ctx);
    const site = civicSites[country?.iso2];
    if (site && (country.iso2 !== 'MC' || form === 5)) return site(ctx);
    if (form === 3 || form >= 6) return civicLandmark(ctx, form);
    addBox(ctx, 0.204, 0.022, 0.136, 'travertine', 0, 0.014, -0.006);

    // Wide ceremonial 3-step marble grand staircase leading up to the classical portico
    addBox(ctx, 0.106, 0.008, 0.034, 'marbleWarm', 0, 0.014, 0.074);
    addBox(ctx, 0.096, 0.008, 0.024, 'marbleWarm', 0, 0.022, 0.068);
    addBox(ctx, 0.086, 0.006, 0.016, 'marble',     0, 0.030, 0.062);

    // 2. Symmetrical Cream-Limestone Beaux-Arts Pavilion + Balanced Flanking Gallery Wings
    addBox(ctx, 0.114, 0.086, 0.096, 'limestone',  0,      0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm', -0.074, 0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm',  0.074, 0.036, -0.010);

    // Crisp classical projecting stone cornices & roofline balustrades
    addBox(ctx, 0.122, 0.007, 0.104, 'travertineLt', 0,      0.120, -0.010);
    addBox(ctx, 0.204, 0.006, 0.090, 'marble',       0,      0.108, -0.010);
    // Low classical slate roofs over the flanking gallery wings
    addGableRoof(ctx, 0.086, 0.050, 0.018, 'slateRoof', -0.074, 0.114, -0.010, HALF_PI);
    addGableRoof(ctx, 0.086, 0.050, 0.018, 'slateRoof',  0.074, 0.114, -0.010, HALF_PI);

    // Two storeys of inset gallery windows.
    const wingXs = [-0.084, -0.064, 0.064, 0.084];
    for (const wx of wingXs) {
      // Lower & upper classical arched window bays on front & back
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.046, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.048, -0.010);
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.078, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.080, -0.010);
    }
    // Central grand arched foyer doorways & upper gallery windows
    for (const cx of [-0.024, 0, 0.024]) {
      addBox(ctx, 0.014, 0.028, 0.100, 'archShadow',  cx, 0.042, -0.010);
      addBox(ctx, 0.010, 0.022, 0.102, 'windowAmber', cx, 0.045, -0.010);
      if (hi) {
        addBox(ctx, 0.012, 0.020, 0.100, 'archShadow',  cx, 0.082, -0.010);
        addBox(ctx, 0.0085, 0.016, 0.102, 'windowAmber', cx, 0.084, -0.010);
      }
    }

    // 4. Classical Symmetrical Front Colonnade Portico + Carved Triangular Pediment!
    const columns = [6, 4, 8, 6, 4, 8][form];
    for (let i = 0; i < columns; i++) {
      const cx = 0.088 * (i / (columns - 1) - 0.5);
      const breadth = columns === 8 ? 0.012 : 0.014;
      addBox(ctx, breadth, 0.007, breadth, 'travertineLt', cx, 0.036, 0.052);
      addCyl(ctx, breadth / 2, 0.005, 0.009, 8, 'marbleWarm', cx, 0.103, 0.052);
      addCyl(ctx, 0.0046, 0.0054, 0.076, hi ? 10 : 6, 'marble', cx, 0.036, 0.052);
    }
    addBox(ctx, 0.104, 0.010, 0.026, 'travertineLt', 0, 0.112, 0.046);
    addGableRoof(ctx, 0.028, 0.106, 0.026, 'marbleWarm', 0, 0.122, 0.046, HALF_PI);
    if (hi) {
      addBox(ctx, 0.068, 0.008, 0.004, 'travertine', 0, 0.124, 0.060);
    }

    for (const s of sides) {
      addStrut(ctx, [0, 0.148, 0.061], [s * 0.054, 0.122, 0.061], 0.004, 0.005, 'marble');
      for (const z of [-0.036, -0.010, 0.016]) {
        addArchedWall(ctx, 0.026, 0.052, 0.012, 0.018, 0.044, 'limestone', s * 0.104, 0.036, z, HALF_PI);
      }
    }
    if (form % 2) {
      addGableRoof(ctx, 0.106, 0.121, 0.036, 'slateRoof', 0, 0.127, -0.010, HALF_PI);
      if (form === 5) for (const s of sides) {
        addBox(ctx, 0.041, 0.038, 0.042, 'travertine', s * 0.077, 0.114, 0.011);
        addPyramid(ctx, 0.025, 0.035, 'slateBlue', s * 0.077, 0.152, 0.011);
      }
    } else {
      // 5. Elegant Patinated Copper-Teal Classical Cupola Dome Crowning the Center!
      const dSegs = hi ? 18 : 12;
      addCyl(ctx, 0.038, 0.040, 0.032, dSegs, 'marbleWarm', 0, 0.126, -0.010);
      addCyl(ctx, 0.041, 0.041, 0.006, dSegs, 'travertineLt', 0, 0.156, -0.010);
      addCyl(ctx, 0.039, 0.039, 0.012, dSegs, 'windowAmber', 0, 0.136, -0.010);
      addDome(ctx, 0.039, 1.12, dSegs, hi ? 8 : 5, 'verdigris', 0, 0.160, -0.010);
      // Classical cupola lantern & gilded finial spire
      addCyl(ctx, 0.009, 0.010, 0.016, 8, 'marble', 0, 0.200, -0.010);
      addDome(ctx, 0.010, 0.90, 8, 4, 'verdigris', 0, 0.215, -0.010);
      addCyl(ctx, 0.0020, 0.0032, 0.022, 6, 'gold', 0, 0.223, -0.010);
      if (form === 2) for (const s of sides) {
        addCyl(ctx, 0.023, 0.024, 0.023, 8, 'limestone', s * 0.076, 0.119, 0);
        addDome(ctx, 0.024, 1.1, 10, 5, 'verdigris', s * 0.076, 0.142, 0);
      }
    }

    // 6. Classical plaza globe lamps & flanking manicured cypresses
    for (const lx of [-0.062, 0.062]) {
      addCyl(ctx, 0.0020, 0.0026, 0.026, 5, 'ironDark', lx, 0.014, 0.084);
      addSphere(ctx, 0.0060, 6, 4, 'lanternWarm', lx, 0.042, 0.084);
    }
    addTree(ctx, 'cypress', -0.106, 0.014, 0.056, 0.86);
    addTree(ctx, 'cypress',  0.106, 0.014, 0.056, 0.86);
  },
};

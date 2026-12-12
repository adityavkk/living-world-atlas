import { HALF_PI, addBox, addCyl, addGableRoof, addCone, addDome,
  addStrut, addPyramid, addArchedWall, addTree } from './primitives.js';
import { portal, sides } from './architecture-details.js';
import { addRelief } from './nature-relief.js';

function plaza(ctx, mat) {
  addCyl(ctx, 0.14, 0.147, 0.014, 28, mat);
}

function kutnaHora(ctx) {
  plaza(ctx, 'limestone');
  addBox(ctx, 0.192, 0.095, 0.079, 'travertineLt', 0, 0.014, 0);
  addCyl(ctx, 0.04, 0.04, 0.095, 10, 'travertine', 0.091, 0.014, 0);
  addCone(ctx, 0.043, 0.055, 10, 'slateRoof', 0.091, 0.109, 0);
  // St Barbara's three steep tent roofs, with a splayed skirt at each eave.
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.064;
    addCyl(ctx, 0.023, 0.046, 0.026, 4, 'slateRoof', x, 0.109, 0, 0, Math.PI/4).scale.z = 1.46;
    addPyramid(ctx, 0.0165, 0.072, 'slateRoof', x, 0.135, 0).scale.z = 1.46;
    addCyl(ctx, 0.0007, 0.0016, 0.018, 6, 'gold', x, 0.205, 0);
  }
  for (const s of sides) for (let i = -4; i <= 4; i++) {
    const x = i * 0.022;
    addBox(ctx, 0.009, 0.064, 0.012, 'travertine', x, 0.014, s * 0.074);
    addPyramid(ctx, 0.006, 0.028, 'limestone', x, 0.078, s * 0.074);
    addStrut(ctx, [x, 0.071, s*0.074], [x, 0.105, s*0.039], 0.006, 0.006, 'marbleWarm');
    if (i < 4) {
      addBox(ctx, 0.011, 0.054, 0.003, 'operaGlass', x+0.011, 0.027, s*0.04);
      addArchedWall(ctx, 0.017, 0.062, 0.007, 0.011, 0.054, 'limestone', x+0.011, 0.027, s*0.044, 0, 1, 1, 1, { pointed: true });
    }
  }
}

function santiago(ctx) {
  plaza(ctx, 'graniteLt');
  addBox(ctx, 0.105, 0.093, 0.166, 'graniteLt', 0, 0.014, -0.016);
  addGableRoof(ctx, 0.172, 0.109, 0.026, 'terracotta', 0, 0.107, -0.016, HALF_PI);
  addBox(ctx, 0.194, 0.083, 0.041, 'travertine', 0, 0.014, -0.05);
  addGableRoof(ctx, 0.199, 0.045, 0.023, 'terracotta', 0, 0.097, -0.05);
  addDome(ctx, 0.032, 1.32, 12, 6, 'granite', 0, 0.125, -0.05);
  addBox(ctx, 0.112, 0.119, 0.032, 'travertine', 0, 0.014, 0.065);
  for (let i = -1; i <= 1; i++) {
    const x = i*0.033;
    portal(ctx, x, 0.031, 0.081, 0.029, 0.039, 'marbleWarm');
    portal(ctx, x, 0.076, 0.081, 0.026, 0.048, 'limestone', false, 'operaGlass');
    addBox(ctx, 0.034, i ? 0.008 : 0.022, 0.034, 'travertineLt', x, 0.133, 0.065);
    addCone(ctx, 0.008, 0.024, 6, 'limestone', x, i ? 0.141 : 0.155, 0.065);
  }
  for (const s of sides) {
    const x = s*0.07;
    addBox(ctx, 0.045, 0.126, 0.048, 'graniteLt', x, 0.014, 0.063);
    for (const dx of sides) addCyl(ctx, 0.003, 0.005, 0.118, 6, 'marbleWarm', x+dx*0.017, 0.022, 0.088);
    portal(ctx, x, 0.066, 0.087, 0.023, 0.05, 'travertine');
    for (let i=0; i<2; i++) {
      const w = 0.047 - i*0.012, y = 0.14 + 0.041*i;
      addBox(ctx, w+0.005, 0.005, w+0.005, 'limestone', x, y, 0.063);
      addArchedWall(ctx, w, 0.036, w, w*0.48, 0.028, 'travertine', x, y+0.005, 0.063);
      for (const dx of sides) for (const dz of sides) addCone(ctx, 0.004, 0.027, 5, 'marbleWarm', x+dx*w*0.5, y+0.005, 0.063+dz*w*0.5);
    }
    addDome(ctx, 0.019, 1.4, 8, 6, 'granite', x, 0.222, 0.063);
    addCone(ctx, 0.006, 0.032, 6, 'gold', x, 0.247, 0.063);
    for (let i=0; i<6; i++) addBox(ctx, 0.055, 0.003*(i+1), 0.006, 'graniteLt', s*(0.056-i*0.006), 0.014, 0.116-i*0.005);
  }
}

function brazzaville(ctx) {
  plaza(ctx, 'sandLight');
  addBox(ctx, 0.087, 0.051, 0.178, 'sandstone', -0.013, 0.014, -0.009);
  addGableRoof(ctx, 0.185, 0.103, 0.094, 'emerald', -0.013, 0.065, -0.009, HALF_PI);
  for (const side of sides) for (let i=0; i<8; i++) {
    const z = 0.066 - i*0.023;
    addBox(ctx, 0.091, 0.037, 0.009, 'operaGlass', -0.013, 0.02, z);
    addStrut(ctx, [-0.013 + side*0.055,0.042,z], [-0.013,0.16,z], 0.003,0.003,'olive');
  }
  portal(ctx, -0.013, 0.014, 0.081, 0.046, 0.075, 'marbleWarm', true);
  addCyl(ctx, 0.013, 0.034, 0.159, 4, 'marbleWarm', 0.049, 0.014, 0.067, 0, Math.PI/4);
  addCone(ctx, 0.013, 0.098, 4, 'emerald', 0.049, 0.173, 0.067, 0, Math.PI/4);
  for (let i=0; i<3; i++) {
    addBox(ctx, 0.005, 0.042, 0.003, 'archShadow', 0.049+(i-1)*0.008, 0.116, 0.079, -0.09);
    addTree(ctx, 'palm', 0.085, 0.014, 0.009-i*0.041, 0.92);
  }
}

function vilnius(ctx) {
  plaza(ctx, 'olive');
  addRelief(ctx, 'dome', 0.034, -0.025, 0.093, 0.098, 0.32, 'olive', 'olive');
  const x=0.042, z=-0.028;
  addCyl(ctx, 0.036, 0.039, 0.08, 8, 'brick', x, 0.093, z);
  for (let j=0; j<3; j++) {
    const y = 0.111+j*0.023;
    addCyl(ctx, 0.038, 0.038, 0.003, 8, 'terracotta', x, y+0.013, z);
    for (let i=0; i<8; i++) {
      const a = (i+0.5)*Math.PI/4;
      addBox(ctx,0.008,0.011,0.003,'archShadow',x+0.034*Math.sin(a),y,z+0.034*Math.cos(a),0,a);
    }
  }
  addCyl(ctx,0.001,0.001,0.062,5,'ironDark',x,0.173,z);
  ['vermilion','emerald','gold'].forEach((mat,i)=>addBox(ctx,0.036,0.007,0.002,mat,x+0.018,0.214+i*0.007,z));
  addBox(ctx,0.072,0.046,0.091,'marbleWarm',-0.058,0.014,0.036);
  addGableRoof(ctx,0.095,0.075,0.027,'terracotta',-0.058,0.06,0.036,HALF_PI);
  for (const s of sides) {
    const u=-0.058+s*0.028;
    addBox(ctx,0.024,0.076,0.027,'marbleWarm',u,0.014,0.076);
    portal(ctx,u,0.063,0.09,0.015,0.023,'limestone');
    addDome(ctx,0.015,1.62,8,6,'verdigris',u,0.09,0.076);
    addCone(ctx,0.004,0.016,6,'gold',u,0.113,0.076);
  }
  for (const [u,v] of [[-0.115,0.01],[0.084,0.071],[0.057,0.084],[-0.08,-0.049]])
    addTree(ctx,'cypress',u,0.014,v,0.78);
}

function zipaquira(ctx) {
  plaza(ctx, 'basalt');
  // Section through the mine. Blue-lit side aisles flank the backlit void.
  addBox(ctx,0.154,0.153,0.035,'basalt',0,0.014,-0.082);
  for (const s of sides) for (let i=0; i<4; i++) {
    const x = s*(0.088 + 0.005*Math.sin(i)), z=0.079-i*0.055;
    addCyl(ctx,0.023,0.03,0.118,8,'granite',x,0.014,z);
    addCyl(ctx,0.035,0.023,0.038,8,'basalt',x,0.132,z);
    addCyl(ctx,0.021,0.024,0.015,8,'cobalt',x,0.014,z+0.011);
    addStrut(ctx,[x,0.12,z],[s*0.042,0.174,z],0.031,0.041,'basalt');
  }
  for (const [w,h,y] of [[0.016,0.121,0.035],[0.079,0.014,0.112]]) {
    addBox(ctx,w+0.012,h+0.012,0.006,'cobalt',0,y-0.006,-0.063);
    addBox(ctx,w,h,0.006,'beaconCyan',0,y,-0.058);
  }
  addBox(ctx,0.094,0.01,0.038,'granite',0,0.014,-0.036);
  addBox(ctx,0.041,0.013,0.016,'saltCrust',0,0.024,-0.026);
  for (const s of sides) for (let i=0; i<7; i++)
    addBox(ctx,0.039,0.008,0.006,'woodWarm',s*0.037,0.014,0.004+i*0.015);
}

function skellig(ctx) {
  plaza(ctx, 'turquoise');
  addRelief(ctx, 'snowy', -0.033, -0.008, 0.101, 0.199, 2.85, 'basalt', 'olive');
  addRelief(ctx, 'mesa', 0.043, 0.002, 0.088, 0.112, 0.63, 'granite', 'olive');
  for (const [x,z] of [[0.022,-0.018],[0.051,-0.013],[0.075,0],[0.039,0.012]]) {
    addCyl(ctx,0.013,0.016,0.014,9,'granite',x,0.116,z);
    addDome(ctx,0.013,1.26,9,6,'graniteLt',x,0.13,z);
    addBox(ctx,0.006,0.009,0.005,'archShadow',x,0.121,z+0.013);
    if(ctx.hi) for(let j=0;j<3;j++)
      addCyl(ctx,0.013-j*0.001,0.014-j*0.001,0.0016,9,'granite',x,0.13+j*0.004,z);
  }
  const count=ctx.hi?28:14;
  for (let i=0;i<count;i++) {
    const t=i/(count-1);
    addBox(ctx,0.016,0.011+0.097*t,0.011,'graniteLt',0.064+0.009*Math.sin(6*t),0.014,0.095-0.066*t);
  }
}

export const cathedralSites = { CO:zipaquira, CZ:kutnaHora, ES:santiago, CG:brazzaville, LT:vilnius, IE:skellig };

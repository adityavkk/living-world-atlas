import { maritimeBastions } from './maritime-bastions.js';
import { addBox, addCone, addCyl, addGableRoof, addPyramid, addTree } from './primitives.js';

// Each row is seated on its own terrace. The through-windows are visible
// on the rear elevation too, including on the low-detail rotating globe.
function bays(ctx, x, y, z, width, depth, n, rows) {
  for (let i=0;i<n;i++) for (let j=0;j<rows;j++) {
    const dx=width*((i+0.5)/n-0.5);
    addBox(ctx,0.004,0.008,depth+0.001,(i+j)%4 ? 'archShadow' : 'windowAmber',x+dx,y+0.014*j,z);
  }
}

function frontenac(ctx) {
  addCyl(ctx,0.142,0.15,0.013,24,'olive');
  addCyl(ctx,0.122,0.139,0.024,10,'graniteLt',0,0.012,-0.006);
  // Dufferin Terrace curves around the foot of the château.
  for (let i=-6;i<=6;i++) {
    const a=i*0.17,x=0.122*Math.sin(a),z=0.122*Math.cos(a);
    addBox(ctx,0.023,0.026,0.021,'granite',x,0.012,z,0,a);
    addBox(ctx,0.023,0.004,0.023,'woodWarm',x,0.038,z,0,a);
    if (ctx.hi) addCyl(ctx,0.001,0.001,0.01,5,'ironDark',x*1.065,0.042,z*1.065);
  }
  for (const side of [-1,1]) {
    const x=side*0.068;
    addBox(ctx,0.066,0.063,0.059,'brick',x,0.036,-0.009);
    bays(ctx,x,0.045,-0.009,0.058,0.059,ctx.hi ? 5 : 3,ctx.hi ? 4 : 2);
    addGableRoof(ctx,0.069,0.063,0.036,'verdigris',x,0.099,-0.009);
    addBox(ctx,0.04,0.053,0.089,'roseStone',x,0.036,0.022);
    addGableRoof(ctx,0.094,0.044,0.03,'verdigris',x,0.089,0.022,Math.PI/2);
    for (const dz of [-0.052,0.066]) {
      const u=x+0.014*side;
      addCyl(ctx,0.016,0.017,0.075,10,'brick',u,0.036,dz);
      addCyl(ctx,0.018,0.018,0.005,10,'limestone',u,0.108,dz);
      addCone(ctx,0.02,0.047,12,'verdigris',u,0.113,dz);
      bays(ctx,u,0.051,dz,0.01,0.034,1,4);
    }
    if (ctx.hi) for (let j=0;j<4;j++) {
      const u=x+0.013*(j-1.5);
      addBox(ctx,0.007,0.012,0.013,'limestone',u,0.1,-0.034);
      addPyramid(ctx,0.005,0.006,'verdigris',u,0.112,-0.034);
    }
  }
  addBox(ctx,0.081,0.119,0.068,'brick',0,0.036,-0.004).userData.feature='frontenac';
  for (const h of [0.066,0.123,0.154]) addBox(ctx,0.085,0.004,0.072,'travertineLt',0,h,-0.004);
  bays(ctx,0,0.042,-0.004,0.074,0.069,ctx.hi ? 7 : 5,8);
  addBox(ctx,0.062,0.027,0.056,'brick',0,0.158,-0.004);
  bays(ctx,0,0.163,-0.004,0.057,0.056,5,2);
  addGableRoof(ctx,0.068,0.062,0.05,'verdigris',0,0.185,-0.004);
  for(const x of [-0.034,0.034]) for (const z of [-0.03,0.022]) {
    addCyl(ctx,0.011,0.011,0.032,8,'roseStone',x,0.158,z);
    addCone(ctx,0.014,0.041,10,'verdigris',x,0.19,z);
  }
  addCyl(ctx,0.001,0.001,0.03,5,'ironDark',0,0.233,-0.004);
  addBox(ctx,0.016,0.009,0.001,'crimson',0.008,0.253,-0.004);
}

function elMorro(ctx) {
  addCyl(ctx,0.145,0.15,0.013,26,'turquoise');
  // Battery platforms descend from the lighthouse towards Santiago Bay.
  for(let j=0;j<4;j++) {
    const y=0.114-0.024*j, z=-0.066+j*0.052,x=-0.02+0.009*j;
    const w=[0.155,0.201,0.176,0.119][j];
    for (let i=-2;i<=2;i++) {
      addCyl(ctx,w*0.138,w*0.186,y-0.02,7,i%2?'granite':'graniteLt',x+i*w*0.19,0.01,z,0,i);
    }
    addBox(ctx,w,0.022,0.057,'travertine',x,y-0.022,z);
    addBox(ctx,w,0.013,0.007,'sandstone',x,y,z+0.025).userData.feature='battery';
    for (const s of [-1,1]) {
      addBox(ctx,0.009,0.016,0.054,'travertineLt',x+s*(w/2-0.004),y,z);
      if(j<3) {
        addCyl(ctx,0.01,0.008,0.021,7,'limestone',x+s*w/2,y+0.008,z+0.024);
        addCone(ctx,0.011,0.009,8,'terracotta',x+s*w/2,y+0.029,z+0.024);
      }
    }
    for(let i=-3;i<=3;i++) addBox(ctx,0.008,0.006,0.008,'archShadow',x+i*w*0.118,y+0.0075,z+0.025);
    if (ctx.hi && j>0) for(let i=0;i<8;i++)
      addBox(ctx,0.018,0.025-i*0.003,0.005,'limestone',x+w*0.28,y,z-0.022+i*0.005);
  }
  addBox(ctx,0.063,0.026,0.032,'whitewash',-0.047,0.114,-0.071);
  addGableRoof(ctx,0.065,0.035,0.014,'terracotta',-0.047,0.14,-0.071);
  bays(ctx,-0.047,0.124,-0.071,0.06,0.033,4,1);
  addCyl(ctx,0.011,0.017,0.069,12,'whitewash',0.022,0.114,-0.068);
  for(const [y,r,h,m] of [[0.183,0.016,0.006,'ironDark'],[0.189,0.009,0.016,'windowAmber'],[0.205,0.012,0.004,'crimson']])
    addCyl(ctx,r,r,h,12,m,0.022,y,-0.068);
  addCone(ctx,0.012,0.008,12,'crimson',0.022,0.209,-0.068);
}

function mutsamudu(ctx) {
  addCyl(ctx,0.144,0.15,0.013,24,'emerald');
  for (let j=0;j<5;j++) {
    const r=0.122-0.013*j;
    addCyl(ctx,r-0.006,r,0.016,13,j%2?'olive':'emerald',0,0.013+0.016*j,-0.01-j*0.008);
    for (let i=-3;i<=3;i++) {
      const a=i*0.42 + 0.19*j;
      addTree(ctx,'broadleaf',Math.sin(a)*(r-0.009),0.026+j*0.016,Math.cos(a)*(r-0.009)-0.01-j*0.008,0.215);
    }
  }
  addCyl(ctx,0.06,0.069,0.034,6,'basalt',0,0.09,-0.042).userData.feature='citadel';
  addCyl(ctx,0.041,0.044,0.002,6,'sandLight',0,0.124,-0.042);
  for (let j=0;j<6;j++) {
    const a=j*Math.PI/3,x=0.055*Math.sin(a),z=0.055*Math.cos(a)-0.042;
    addCyl(ctx,0.013,0.019,0.043,7,'granite',x,0.088,z);
    addCyl(ctx,0.014,0.014,0.004,7,'graniteLt',x,0.131,z);
    addBox(ctx,0.052,0.007,0.005,'granite',0.05*Math.sin(a+Math.PI/6),0.124,0.05*Math.cos(a+Math.PI/6)-0.042,0,a+Math.PI/6);
  }
  addBox(ctx,0.039,0.017,0.022,'whitewash',0,0.126,-0.058);
  addGableRoof(ctx,0.043,0.025,0.012,'terracotta',0,0.143,-0.058);
  for(let i=-4;i<=4;i++) {
    const x=i*0.023,z=0.116-i*i*0.00255,y=0.013;
    const h=0.016+0.007*(i%2===0);
    addBox(ctx,0.021,h,0.024,i%2?'whitewash':'travertineLt',x,y,z);
    addGableRoof(ctx,0.022,0.025,0.008,i%3?'terracotta':'slateRoof',x,y+h,z);
    bays(ctx,x,y+0.005,z,0.019,0.024,2,1);
  }
}

export const coastalForts = { ...maritimeBastions, CA: frontenac, CU: elMorro, KM: mutsamudu };

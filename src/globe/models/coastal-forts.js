import { BufferGeometry, Float32BufferAttribute } from 'three';
import { portal } from './architecture-details.js';
import { anjouanHill } from './anjouan-hill.js';
import { maritimeBastions } from './maritime-bastions.js';
import { attachMesh, addPoly, addBox, addCone, addCyl, addGableRoof, addPyramid } from './primitives.js';

// Each row is seated on its own terrace. The through-windows are visible
// on the rear elevation too, including on the low-detail rotating globe.
function bays(ctx, x, y, z, width, depth, n, rows) {
  for (let i=0;i<n;i++) for (let j=0;j<rows;j++) {
    const dx=width*((i+0.5)/n-0.5);
    addBox(ctx,0.004,0.008,depth+0.001,(i+j)%4 ? 'archShadow' : 'windowAmber',x+dx,y+0.014*j,z);
  }
}

// A continuous landform for the smaller standalone models. The landscape
// replaces this mesh with its own hills, sampled from the same heights.
function headland(ctx, key, height) {
  const rings=ctx.hi?24:12, count=ctx.hi?54:30;
  const earth=attachMesh(ctx,'headland_'+key+rings,()=>{
    const p=[0,height(0,0),0], indices=[];
    for (let j=1;j<=rings;j++) for (let i=0;i<count;i++) {
      const t=i*2*Math.PI/count;
      const radius=0.144*j/rings;
      const x=radius*Math.cos(t), z=radius*Math.sin(t);
      const y=height(x,z);
      p.push(x,0.013+(y-0.013)*Math.min(1,(0.144-radius)/0.011),z);
      const a=1+(j-1)*count+i, b=1+(j-1)*count+(i+1)%count;
      if(j===1) indices.push(0,b,a);
      else indices.push(a-count,b-count,a,a,b-count,b);
    }
    const mesh=new BufferGeometry();
    mesh.setAttribute('position',new Float32BufferAttribute(p,3));
    mesh.setIndex(indices);
    mesh.computeVertexNormals();
    return mesh;
  },'olive');
  earth.userData.earthwork=true;
}

function frontenac(ctx) {
  addCyl(ctx,0.144,0.15,0.013,32,'olive');
  headland(ctx,'capDiamant',()=>0.036);
  // The broad promenade is offset towards one end of the hotel, with
  // iron railings, lampposts and an octagonal copper-roofed belvedere.
  for(const s of [-1,1]) addBox(ctx,0.009,0.024,0.017,'granite',s*0.101,0.012,0.083);
  addBox(ctx,0.21,0.003,0.019,'woodWarm',0,0.036,0.083);
  addBox(ctx,0.098,0.002,0.053,'limestone',0,0.036,0.053);
  addBox(ctx,0.21,0.001,0.001,'ironDark',0,0.048,0.092);
  for(let i=-8;i<=8;i++) {
    const x=i*0.013;
    addCyl(ctx,0.0008,0.001,0.01,5,'ironDark',x,0.039,0.092);
    if(i%4===0) {
      addCyl(ctx,0.001,0.0015,0.021,6,'ironDark',x,0.039,0.091);
      addPoly(ctx,'icosa',0.0029,'lanternWarm',x,0.061,0.091);
    }
  }
  addCyl(ctx,0.016,0.018,0.006,8,'woodWarm',-0.057,0.034,0.103);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    addCyl(ctx,0.0009,0.0011,0.024,5,'whitewash',0.014*Math.sin(a)-0.057,0.04,0.014*Math.cos(a)+0.103);
  }
  addCone(ctx,0.02,0.015,8,'verdigris',-0.057,0.064,0.103);
  addCyl(ctx,0.001,0.002,0.01,5,'gold',-0.057,0.078,0.103);
  for (let i=-2;i<=2;i++) portal(ctx,i*0.014,0.038,0.031,0.014,0.019,'travertineLt');
  addBox(ctx,0.087,0.003,0.018,'verdigris',0,0.057,0.039);
  for (const side of [-1,1]) {
    const x=side*0.068;
    addBox(ctx,0.066,0.063,0.059,'brick',x,0.036,-0.009);
    bays(ctx,x,0.045,-0.009,0.058,0.059,ctx.hi ? 5 : 3,ctx.hi ? 4 : 2);
    addGableRoof(ctx,0.069,0.063,0.036,'verdigris',x,0.099,-0.009);
    addBox(ctx,0.04,0.053,0.089,'roseStone',x,0.036,0.022);
    addGableRoof(ctx,0.094,0.044,0.03,'verdigris',x,0.089,0.022,Math.PI/2);
    for(let i=0;i<4;i++) {
      const z=0.005+i*0.014;
      for(let j=0;j<(ctx.hi?3:2);j++)
        addBox(ctx,0.041,0.009,0.005,(i+j)%4?'operaGlass':'windowAmber',x,0.045+j*0.014,z);
      addBox(ctx,0.013,0.012,0.007,'limestone',x+side*0.018,0.089,z);
      addPyramid(ctx,0.006,0.009,'verdigris',x+side*0.018,0.101,z);
    }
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
  addGableRoof(ctx,0.074,0.062,0.05,'verdigris',0,0.185,-0.004);
  for(const side of [-1,1]) {
    addBox(ctx,0.014,0.048,0.014,'brick',side*0.025,0.182,-0.022);
    addBox(ctx,0.017,0.004,0.017,'limestone',side*0.025,0.23,-0.022);
    for (const i of [-1,0,1]) {
      addBox(ctx,0.009,0.015,0.011,'limestone',i*0.016,0.186,side*0.025-0.004);
      addBox(ctx,0.005,0.009,0.012,'operaGlass',i*0.016,0.188,side*0.025-0.004);
      addPyramid(ctx,0.006,0.009,'verdigris',i*0.016,0.201,side*0.025-0.004);
    }
  }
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
  headland(ctx,'anjouan',anjouanHill);
  // Volcanic masonry enclosing an irregular courtyard with flanking
  // bastions. The gateway looks down the valley between two orchards.
  const corners=[[-54,-22],[-47,-69],[15,-86],[54,-50],[40,-3],[-16,11]];
  for (let i=0;i<corners.length;i++) {
    const [a,b]=corners[i], [c,d]=corners[(i+1)%corners.length];
    const yaw=Math.atan2(b-d,c-a), x=(a+c)*0.0005, z=(b+d)*0.0005;
    const w=Math.hypot(a-c,b-d)/1000;
    const h=i<3?0.038:0.029;
    const wall=addBox(ctx,w+0.006,h+0.005,0.012,'basalt',x,0.09,z,0,yaw);
    if (!i) wall.userData.feature='citadel';
    addBox(ctx,w+0.005,0.003,0.014,'granite',x,0.095+h,z,0,yaw);
    for (let j=1;j<=4;j++) {
      const u=(a+(c-a)*j/5)/1000,v=(b+(d-b)*j/5)/1000;
      addBox(ctx,0.006,0.007,0.014,'archShadow',u,0.086+h,v,0,yaw);
    }
    if(i%2===0) {
      addCyl(ctx,0.013,0.016,0.053,8,'basalt',a/1000,0.086,b/1000);
      addCyl(ctx,0.014,0.014,0.003,8,'granite',a/1000,0.139,b/1000);
      addBox(ctx,0.004,0.008,0.027,'archShadow',a/1000,0.127,b/1000);
    }
  }
  portal(ctx,0.003,0.095,0.013,0.021,0.025,'graniteLt');
  addBox(ctx,0.056,0.042,0.026,'travertineLt',-0.007,0.095,-0.05);
  bays(ctx,-0.007,0.124,-0.05,0.046,0.026,4,1);
  addGableRoof(ctx,0.061,0.031,0.013,'terracotta',-0.007,0.137,-0.05);
  // Ylang-ylang trees are kept short and spreading for picking. Plant
  // staggered contours across the natural slope, leaving the path open.
  for (const s of [-1,1]) for (let j=0;j<4;j++) {
    const r=0.079+0.0145*j;
    for(let i=0;i<6;i++) {
      const t=0.22+0.255*i+0.095*(j%2);
      const x=r*s*Math.sin(t)-0.005,z=r*Math.cos(t)-0.029+0.005*Math.sin(i+j);
      const base=anjouanHill(x,z);
      const h=0.011+0.004*Math.cos(9*i-j);
      addCyl(ctx,0.0014,0.002,h+0.006,5,'woodWarm',x,base-0.006,z);
      addPoly(ctx,'icosa',0.009,i%2?'emerald':'forestDark',x,base+h,z,1.31,0.64,1.08,i);
      if (ctx.hi) addPoly(ctx,'icosa',0.0046,'emeraldLt',x+0.004,base+h+0.003,z+0.002,1.31,0.67,1);
    }
  }
  const path=ctx.hi?26:14;
  for(let i=0;i<path;i++) {
    const t=i/(path-1), z=0.018+0.112*t,x=0.003+0.009*Math.sin(7*t);
    const y=anjouanHill(x,z);
    addBox(ctx,0.011,0.009,0.119/path,'travertine',x,y-0.007,z);
  }
  for(const [x,z] of [[-0.066,0.103],[-0.042,0.119],[-0.025,0.111],[0.032,0.112],[0.055,0.104]]) {
    const y=anjouanHill(x,z);
    const foot=Math.max(0.01,y-0.012);
    addBox(ctx,0.0145,y-foot,0.0125,'granite',x,foot,z);
    addBox(ctx,0.014,0.011,0.012,'whitewash',x,y-0.001,z);
    addGableRoof(ctx,0.016,0.014,0.005,'terracotta',x,y+0.01,z);
    addBox(ctx,0.003,0.006,0.013,'woodDark',x,y,z);
  }
}

export const coastalForts = { ...maritimeBastions, CA: frontenac, CU: elMorro, KM: mutsamudu };

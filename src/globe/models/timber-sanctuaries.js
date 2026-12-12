import { BufferGeometry, Float32BufferAttribute } from 'three';
import { addArchedWall, addCone, addCyl, addTorus, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';

const {PI,sin,cos,hypot}=Math;
const white='whitewash', dark='woodDark', wood='woodWarm', slate='slateRoof', recess='archShadow';
const sides=[-1,1];

function finial(p,x,z,y,h,mat='gold') {
  p.slab(x,z,y,2,2,h,mat);
  p.slab(x,z,y+h*.6,h*.6,2,2,mat);
}

function georgetown(ctx,p) {
  // White-painted greenheart, a tall central crossing spire and lower
  // projecting arms. The front gable is framed by stepped side aisles.
  p.slab(0,1,13,115,178,6,'travertineLt');
  p.slab(0,0,19,73,166,67,white);
  p.roof(0,0,86,173,82,43,slate,PI/2);
  p.slab(0,-16,19,176,53,58,white);
  p.roof(0,-16,77,182,60,34,slate);
  p.slab(0,-16,81,50,50,63,white);
  p.slab(0,-16,142,55,55,5,'marble');
  addCyl(ctx,.025,.039,.016,4,slate,0,.147,-.016,0,PI/4);
  addCone(ctx,.027,.094,8,slate,0,.16,-.016);
  finial(p,0,-16,251,15);
  for(let j=0;j<4;j++) {
    const a=j*PI/2;
    const local=(x,z)=>[x*cos(a)+z*sin(a),z*cos(a)-x*sin(a)-16];
    for(let i=-1;i<=1;i++) {
      const [x,z]=local(i*12,25.3);
      p.slab(x,z,119,8,2,19,slate,a);
      if(ctx.hi) for(let k=0;k<4;k++) p.slab(x,z,121+k*4,8,3,1,'titanium',a);
    }
    const [x,z]=local(23,23);
    p.slab(x,z,109,6,6,48,'marble');
    addCone(ctx,.006,.018,4,white,x*.001,.157,z*.001);
  }
  // Lancets and timber tracery stand clear of the clapboards.
  function lancet(x,z,y,w,h,a=0) {
    p.slab(x,z,y,w,1.6,h,slate,a);
    p.roof(x,z,y+h,1.6,w,w*.83,slate,a+PI/2);
    if(ctx.hi) {
      p.slab(x,z,y,1.4,2,h,white,a);
      p.slab(x,z,y+h*.55,w,2,1.3,white,a);
      p.slab(x,z,y+1,w*.7,2.1,3,'windowAmber',a);
    }
  }
  for(const s of sides) {
    for(const [z,d] of [[48,70],[-61,33]]) {
      p.slab(s*46,z,19,22,d,32,white);
      p.roof(s*46,z,51,d+5,30,17,slate,PI/2);
    }
    for(const z of [-70,-53,23,41,59,77]) {
      lancet(s*57,z,26,8,13,PI/2);
      lancet(s*36.6,z,68,7,10,PI/2);
      p.truss([s*62,z-7,19],[s*57,z-7,50],4,4,'marble');
    }
    for(const i of [-1,0,1]) lancet(s*88,-16+13*i,31,9,i?24:34,PI/2);
    lancet(s*25,83.4,33,9,36);
    p.slab(s*34,85,17,6,7,71,'marble');
    p.truss([s*40,87,86],[0,87,129],3,3,white);
    p.slab(s*47,85,21,6,4,27,'marbleWarm');
    p.tree(s*91,51,13,'palm',.72);
    p.tree(s*77,-76,13,'tropical',.66);
  }
  p.roof(0,86.6,86,1,70,39,white,PI/2);
  p.oval(0,84,70,16,2,16,slate);
  addTorus(ctx,.015,.002,5,18,'marble',0,.07,.086);
  for(let k=0;k<8;k++) p.truss([0,86,70],[14*sin(k*PI/4),86,70+14*cos(k*PI/4)],1.6,1.6,white);
  p.oval(0,87,70,4,1,4,'windowAmber');
  p.slab(0,89,19,33,16,25,white);
  p.roof(0,90,44,23,37,14,slate,PI/2);
  p.slab(0,97,19,18,2,20,dark);
  p.roof(0,97,39,2,18,6,dark,PI/2);
  for(let i=0;i<3;i++) p.slab(0,93+5*i,13,39,6,6-2*i,'limestone');
  finial(p,0,85,126,14,white);
}

function chiloe(ctx,p) {
  // Chiloé's blue and yellow porch, polygonal belfry and shingled apse.
  const blue='slateBlue', gold='ochrePlaza';
  p.slab(0,-17,13,107,131,61,gold);
  p.roof(0,-6,74,170,121,34,slate,PI/2);
  for(let i=-2;i<=2;i++) {
    addArchedWall(ctx,.022,.053,.009,.016,.041,blue,i*.022,.013,.073);
    p.slab(i*22,49,13,13,2,32,dark);
  }
  p.slab(0,63,65,110,29,10,gold);
  p.roof(0,79,74,2,116,33,gold,PI/2);
  for(const s of sides) {
    p.truss([s*60,81,74],[0,81,108],4,4,blue);
    for(let i=0;i<6;i++) {
      p.slab(s*54,-68+i*20,29,3,10,26,white);
      p.slab(s*55,-68+i*20,32,3,7,20,'operaGlass');
    }
    p.tree(s*86,-41,13,'broadleaf',.8);
  }
  p.slab(0,54,75,52,52,45,blue);
  for(const y of [116,153]) {
    addCyl(ctx,.027,.029,.039,8,y===116?gold:blue,0,y/1000,.054,0,PI/8);
    p.round(0,54,y,31,4,white);
    for(let i=0;i<8;i++) {
      const a=i*PI/4;
      p.slab(26*sin(a),54+26*cos(a),y+9,9,2,23,y===116?'operaGlass':'windowAmber',a);
    }
  }
  addCone(ctx,.032,.054,8,slate,0,.192,.054);
  finial(p,0,54,244,14);
}

function troodos(ctx,p) {
  p.slab(0,-9,13,86,125,49,'travertine');
  p.round(0,-71,13,26,40,'travertineLt');
  addCone(ctx,.029,.017,10,'terracottaDk',0,.053,-.071);
  p.roof(0,-4,56,170,130,61,dark,PI/2);
  p.roof(0,82,56,2,121,55,wood,PI/2);
  for(const s of sides) {
    p.truss([s*64,84,56],[0,84,117],4,4,dark);
    for(let i=0;i<6;i++) {
      p.slab(s*56,76-29*i,13,4,4,44,wood);
      if(ctx.hi) p.truss([s*56,76-29*i,40],[s*56,63-29*i,56],3,3,wood);
    }
    p.slab(s*56,4,51,6,151,5,dark);
    p.tree(s*96,-45,13,'pine',1);
    p.tree(s*91,28,13,'cypress',.94);
    for(let j=0;j<3;j++) p.slab(s*43,-48+34*j,26,2,7,19,'windowAmber');
    p.slab(s*27,54,21,17,2,29,'roseStone');
    p.oval(s*27,55,42,5,1,5,'gold');
    p.oval(s*27,56,33,4,1,8,'slateBlue');
  }
  p.slab(0,54,13,21,3,32,dark);
  p.slab(0,73,53,113,6,4,wood);
  for(const x of [-31,0,31]) p.slab(x,83,56,2,2,x?26:53,dark);
  finial(p,0,73,113,18,dark);
}

function maramures(ctx,p) {
  p.slab(0,-7,13,68,148,42,wood);
  p.roof(0,-6,55,164,104,28,dark,PI/2);
  p.slab(0,-13,70,54,128,24,wood);
  p.roof(0,-12,94,144,84,49,dark,PI/2);
  p.slab(0,28,103,37,38,57,wood);
  p.slab(0,28,160,51,51,6,dark);
  for(const s of sides) {
    for(const t of sides) {
      p.slab(s*18,28+t*18,166,4,4,22,wood);
      addCone(ctx,.008,.033,4,dark,s*.019,.192,.028+t*.019);
    }
    for(let i=0;i<6;i++) {
      p.slab(34*s,-65+i*22,24,2,7,17,'windowAmber');
      if(ctx.hi && s===1) p.slab(0,-7,17+6*i,70,150,1.5,dark);
    }
    p.tree(s*87,-37,13,'pine',.98);
    p.tree(s*104,3,13,'pine',.68);
    p.slab(s*22,93,13,7,8,43,wood);
    p.truss([s*22,93,33],[0,93,54],4,5,dark);
  }
  p.slab(0,28,186,55,55,6,wood);
  addCone(ctx,.032,.103,8,dark,0,.192,.028);
  finial(p,0,28,291,14);
  p.slab(0,67,13,20,3,30,dark);
  p.roof(0,93,54,64,24,16,dark);
}

export function timberSanctuary(ctx) {
  const p=waterside(ctx);
  const build={GY:georgetown,CY:troodos,CL:chiloe,RO:maramures}[ctx.country?.iso2];
  (build || maramures)(ctx,p);
}

// One height field supports the meadow, path, crosses and bushes. The
// saddle in the middle carries the pilgrimage path between grassy rises.
export function pilgrimageHill(ctx) {
  const p=waterside(ctx);
  function surface(x,z) {
    const t=Math.max(0,1-(x/145)**2-(z/145)**2);
    return 11+t*t*(52+9*sin(x*.054)-10*cos(x*.064)+5*sin(z*.04));
  }
  const n=ctx.hi?48:24;
  attachMesh(ctx,'pilgrim-meadow-'+n,()=>{
    const geo=new BufferGeometry();
    // Subdivide radially to sample the interior as well as the rim.
    const points=[0,.001*surface(0,0),0], indices=[];
    for(let j=1;j<=n/2;j++) for(let k=0;k<n;k++) {
      const r=145*j/(n/2), a=2*PI*k/n;
      const x=r*sin(a),z=r*cos(a), i=1+(j-1)*n+k,b=k===n-1?i-k:i+1;
      points.push(.001*x,.001*surface(x,z),.001*z);
      if(j===1) indices.push(0,i,b);
      else indices.push(i-n,i,b,b,b-n,i-n);
    }
    geo.setAttribute('position',new Float32BufferAttribute(points,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  },'emeraldLt');
  for(let i=-15;i<=15;i++) {
    const z=i*8;
    const y=Math.max(14,surface(0,z)+1);
    p.slab(0,z,y-7,16,8.5,7,'woodWarm');
  }
  const count=ctx.hi?106:44;
  for(let i=0;i<count;i++) {
    const a=i*2.39996,r=118*Math.sqrt((i+.5)/count);
    const x=(i%2?1:-1)*(14+Math.abs(r*sin(a))),z=r*cos(a);
    const y=surface(x,z)-4;
    const h=(i%13===0?97:35+16*cos(2*i))*(1-.003*r);
    const w=h>53?4:2.4, yaw=.38*sin(i);
    const mat=[dark,wood,'ironBronze','cocoaHill','woodDark','marbleWarm'][i%6];
    p.slab(x,z,y,w,w,h,mat,yaw);
    p.slab(x,z,y+.68*h,.43*h,w,w,mat,yaw);
    if(i%13===0) {
      addTorus(ctx,.009,.0012,4,16,'gold',x*.001,(y+.68*h+w/2)*.001,z*.001,0,yaw);
      if(ctx.hi) for(const s of sides) p.truss([x-9,z,y+.68*h+2+s*9],[x+9,z,y+.68*h+2-s*9],1,1,'gold');
    }
  }
  for(let i=0;i<19;i++) {
    const a=.28+i*.319,x=129*sin(a),z=129*cos(a);
    if(Math.abs(x)>17) p.oval(x,z,14,10,8,5+3*cos(i),i%3?'olive':'emerald',a);
  }
}

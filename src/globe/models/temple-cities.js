import { Vector3 } from 'three';
import { addArchedWall, addCone, addCyl } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { sides, taper } from './architecture-details.js';
import { waterside } from './waterside-parts.js';

const { cos, sin, PI }=Math;
const vertex=(x,z,y)=>[x/1000,y/1000,z/1000];

// Hip roofs with lifted corners. The nested courses share a ridge but
// change pitch at the lower skirt. Leave a dark soffit under each eave.
function hipRoof(ctx,p,x,z,y,w,d,h,tile,bhutan=false) {
  const roof=terrainStrips(ctx,['hip',x,z,y,w,d,h,tile,ctx.detail].join('_'));
  const n=ctx.hi?14:6;
  const ridge=Math.max(2,(w-d)*.5);
  const edge=bhutan?'terracottaDk':'ironDark';
  const section=(u,v)=>{
    const curl=3.6*(u*v)**4;
    return [[.80,.8,-2],[1,1,curl-1],[1,1,curl+1],[.61,.61,h*.34+.3*curl],[.06,.06,h]]
      .map(([a,b,dy])=>vertex(x+u*(ridge+(w/2-ridge)*a),z+v*d*b/2,y+dy));
  };
  for(const s of sides) {
    let front,side;
    for(let i=0;i<=n;i++) {
      const t=2*i/n-1;
      const a=section(t,s),b=section(s,t);
      roof.join(front,a,['woodDark',edge,tile,tile],s>0);
      roof.join(side,b,['woodDark',edge,tile,tile],s<0);
      front=a;side=b;
    }
  }
  roof.finish();
  p.slab(x,z,y+h-1,2*ridge+.075*w+4,.066*d+2,3,edge);
}

function dordenma(ctx,p) {
  const x=60,z=-69;
  const up=new Vector3(0,1,0);
  const metal='gold';
  function limb([a,b,c],[u,v,w],r,d=r,m=metal) {
    const axis=new Vector3(u-a,w-c,v-b);
    const mesh=p.oval(x+(a+u)/2,z+(b+v)/2,(c+w)/2,r,d,axis.length()*.62,m);
    mesh.quaternion.setFromUnitVectors(up,axis.normalize());
  }
  p.bank(x,z,55,46,49,'olive');
  taper(ctx,.068,.054,.048,'travertine',x/1000,.012,z/1000);
  p.slab(x,z,59,62,59,5,'marbleWarm');
  p.round(x,z,64,27,6,'museumBrass',30);
  p.round(x,z,70,30,8,metal,26);
  for(let j=0;j<18;j++) {
    const a=j*PI/9;
    p.oval(x+27*sin(a),z+27*cos(a),75,4,3,5,'museumBrass',a);
  }
  // Folded legs, robe gathered across the left shoulder, the right
  // hand reaching past the knee and the offering bowl resting in the lap.
  p.oval(x,z,86,25,17,9,metal);
  for(const s of sides) {
    limb([22*s,6,86],[-5*s,15,87],5.5,6);
    limb([s*13,0,118],[s*17,2,99],5);
    p.oval(x+11*s,z,131,2.3,3.5,7.5,metal);
  }
  p.round(x,z,88,14,29,metal,12);
  p.oval(x,z,115,17,11,9,metal);
  limb([17,2,100],[4,14,96],4);
  limb([-17,2,101],[-20,14,89],4.4);
  limb([-20,14,91],[-20,16,83],2.4,1.9);
  p.oval(x+2,z+13,95,7,4,2.6,metal);
  p.round(x+1,z+14,97,5.5,4,'cobalt',3);
  for(let j=0;j<3;j++) limb([13,6,120-j*4],[-8,9,100-j*3],1.6,2,'museumBrass');
  p.round(x,z,118,6,9,metal);
  p.oval(x,z,134,11,10,13,metal);
  p.oval(x,z-1,140,11.4,10.3,9,'slateRoof');
  p.oval(x,z-1,149,5,5,5,'slateRoof');
  addCone(ctx,.0025,.006,8,metal,x/1000,.153,z/1000);
  p.oval(x,z+9,133,1.6,2,3.2,metal);
  for(const s of sides) p.oval(x+4*s,z+9,135,2.6,.65,.55,'woodDark');
  p.oval(x,z+9.1,130,2.5,.6,.65,'museumBrass');
  p.oval(x,z+9.6,137,.7,.7,.7,'marbleWarm');
  if(ctx.hi) for(let j=0;j<15;j++) {
    const a=j*PI/7.5;
    p.oval(x+10.6*sin(a),z-1+9.7*cos(a),141,1.6,1.5,2,'slateRoof');
    p.oval(x+8.6*sin(a+.2),z-1+7.9*cos(a+.2),145,1.7,1.5,2,'slateRoof');
  }
}

export function thimphu(ctx) {
  const p=waterside(ctx);
  addCyl(ctx,.145,.150,.012,36,'olive');
  dordenma(ctx,p);
  function hall(x,z,w,d,h,tier=0) {
    const top=12+h;
    const tower=tier===2;
    if(tower) taper(ctx,(w+7)/1000,w/1000,h/1000,'whitewash',x/1000,.012,z/1000);
    else p.slab(x,z,12,w,d,h,'whitewash');
    p.slab(x,z,top-10,w+3,d+3,11,'terracottaDk');
    p.slab(x,z,top-11,w+4,d+4,1.4,'gold');
    const n=Math.max(2,Math.round(w/12));
    for(let j=0;j<n;j++) {
      const u=x+(j-(n-1)/2)*(w-5)/n;
      p.slab(u,z,top-9,6,d+5,7,'woodDark');
      p.slab(u,z,top-8,4,d+6,5,j%3?'operaGlass':'windowAmber');
      p.slab(u,z,top-6,1,d+7,6,'woodWarm');
      if(j%2 || tower) p.slab(u,z,top-24,3,d+5,8,'woodDark');
      if(tower) p.slab(u,z,top-42,3,d+6,8,'woodDark');
      if(ctx.hi) p.slab(u,z,top-2,7,d+8,1.5,'ochrePlaza');
    }
    for(const s of sides) for(let j=-1;j<=1;j++)
      p.slab(x+s*(w/2+1.8),z+j*d*.28,top-9,2,5,7,'woodDark');
    hipRoof(ctx,p,x,z,top+2,w+15,d+15,13,'terracotta',true);
    if(tier) {
      const t=top+17;
      p.slab(x,z,t-8,w*.64,d*.62,16,'terracottaDk');
      for(const s of sides) p.slab(x+s*w*.16,z,t,4,d*.65,6,'windowAmber');
      hipRoof(ctx,p,x,z,t+8,w*.93,d*.91,12,'gold',true);
      p.round(x,z,t+20,1.3,9,'gold');
      p.oval(x,z,t+24,2.6,2.6,3,'gold');
    }
  }
  hall(-32,-24,53,53,78,2);
  hall(-90,-30,32,37,40,1);
  hall(-88,11,29,49,30);
  hall(77,2,29,54,30);
  hall(-3,47,146,28,32);
  for(const x of [-89,83]) hall(x,47,32,37,48,1);
  hall(-4,57,39,23,43);
  p.slab(-4,69,12,16,3,28,'woodDark');
  for(const s of sides) p.slab(-4+s*8,71,12,2,3,28,'gold');
  p.slab(-4,71,39,26,5,3,'terracottaDk');
  p.slab(-4,99,12,28,53,1,'travertine');
  for(const s of sides) for(let j=0;j<4;j++) {
    p.tree(s*(101-j*14),-65-j*12,12,'pine',.83+.16*sin(j));
    p.oval(s*(35+14*j),88,16,9,9,6,j%3?'emerald':'violetBloom');
  }
}

export function imperialPalace(ctx) {
  const p=waterside(ctx);
  addCyl(ctx,.148,.151,.014,42,'oceanDeep');
  p.slab(0,-41,12,218,106,31,'granite');
  p.slab(0,-41,43,218,106,4,'olive');
  // The moat revetment consists of increasingly fine courses of stone.
  for(let row=0;row<5;row++) for(let i=-5;i<=5;i++) {
    p.slab(i*19.6,17-row,13+row*6,19.2,13,5.8,(i+row)%4?'granite':'graniteLt');
  }
  const stone=taper(ctx,.080,.062,.054,'granite',-.061,.014,.005);
  stone.scale.z=.92;
  for (let row=0;row<6;row++) {
    const r=39-row*1.45;
    for(const s of sides) for(let i=-2;i<=2;i++) {
      p.slab(-61+i*r*.399,5+s*r*.92,15+row*8.6,r*.385,3,8.2,(i+row)%3?'granite':'graniteLt');
    }
  }
  // Two-storey Fushimi turret and the plaster curtain, black timber
  // doors and latticework under swept grey tiled eaves.
  for(let j=0;j<2;j++) {
    const w=58-17*j,y=68+j*35;
    p.slab(-61,5,y,w,w-4,24,'whitewash');
    for(let i=-1;i<=1;i++) {
      const x=-61+i*w*.29;
      p.slab(x,5,y+7,8,w-2,11,'woodDark');
      p.slab(-61,5+i*w*.26,y+7,w+2,6,11,'archShadow');
      if(ctx.hi) for(const s of sides) p.slab(x+s*1.6,5,y+7,1,w-1,10,'windowAmber');
    }
    p.slab(-61,5,y+21,w+4,w,3,'woodDark');
    hipRoof(ctx,p,-61,5,y+24,w+21,w+16,14,'slateRoof');
    p.roof(-61,5,y+33,w*.78,w*.60,12,'slateRoof',PI/2);
  }
  for(const s of sides) p.oval(-61+13*s,5,145,2,3,4,'gold');
  p.slab(35,-16,47,131,25,22,'whitewash');
  p.slab(52,-13,47,39,32,27,'woodDark');
  for(const s of sides) {
    p.slab(52+7*s,4,47,12,3,21,'ironBronze');
    p.slab(52+16*s,4,47,3,4,25,'woodWarm');
  }
  hipRoof(ctx,p,35,-16,69,147,42,13,'slateRoof');
  hipRoof(ctx,p,52,-12,77,54,51,14,'slateRoof');
  for(let i=-2;i<=3;i++) {
    const x=i*19+22;
    if(Math.abs(x-52)>18) p.slab(x,-16,55,6,27,8,'woodDark');
  }
  // The stone bridge spans the stream between masonry abutments.
  for(const s of sides) {
    addArchedWall(ctx,.088,.034,.032,.072,.029,'graniteLt',s*.044,.014,.070);
    for(let j=0;j<=12;j++) {
      const a=j*PI/12;
      p.slab(s*44+38*cos(a),87,14+30*sin(a),5,4,9,'limestone',0).rotation.z=a-PI/2;
    }
    p.slab(s*97,70,12,24,34,36,'granite');
    p.slab(0,70+s*15,48,211,4,3,'limestone');
    p.slab(0,70+s*15,56,206,2,2,'ironDark');
    for(let i=-9;i<=9;i++) {
      p.slab(i*11,70+s*15,51,3,3,5,'graniteLt');
      if(i%4) continue;
      p.round(i*11,70+s*15,55,1.15,10,'ironDark');
      p.slab(i*11,70+s*15,65,4,4,6,'windowAmber');
      addCone(ctx,.004,.004,4,'ironDark',i*.011,.071,.070+s*.015);
    }
  }
  p.slab(0,70,47,212,29,2,'graniteLt');
  // Link both ends of the crossing to the ramparts. The final few
  // courses step down to the eastern park's 41 mm landing.
  for(const s of sides) p.slab(93*s,30,13,28,55,35,'granite');
  for(let j=0;j<4;j++) {
    p.slab(111.5+j*5,70,13,5.2,30,34-j*1.6,'granite');
    p.slab(111.5+j*5,70,47-j*1.6,5.2,30,1.6,'graniteLt');
  }
  for(const [x,z,h] of [[-90,-57,44],[-37,-69,62],[2,-58,46],[77,-62,58],[-9,3,40]]) {
    const y=z>0?47:46;
    p.truss([x,z,y],[x-4,z,y+h*.7],4,4,'woodDark');
    for(let i=0;i<4;i++) {
      const a=i*2.2, u=x+12*cos(a), v=z+9*sin(a);
      p.truss([x-3,z,y+h*.37],[u,v,y+h*(.58+i*.085)],2.4,2.6,'woodDark');
      p.oval(u,v,y+h*(.58+i*.085),16,12,8,i%2?'forestDark':'emerald',a);
    }
  }
}

import {addArchedWall,addCyl,addDome,addTorus,addTree} from './primitives.js';
import {waterside} from './waterside-parts.js';

// León, Nicaragua. The cathedral's low vaults, parapets and paired bell
// towers are readable from above as well as from the Parque Central.
export function leonCathedral(ctx) {
  const p=waterside(ctx), white='whitewash', cream='marbleWarm', bronze='ironBronze';
  const box=p.slab, round=p.round;
  const arch=(x,z,y,w,h,d,open,rise,turn=0)=>
    addArchedWall(ctx,w/1000,h/1000,d/1000,open/1000,rise/1000,white,x/1000,y/1000,z/1000,turn);
  function dome(x,z,y,r,scale) {
    addDome(ctx,r/1000,scale,ctx.hi?18:9,ctx.hi?7:4,white,x/1000,y/1000,z/1000);
  }
  function cross(x,z,y){
    box(x,z,y,1.4,1.4,9,bronze);
    box(x,z,y+5.2,6,1.4,1.3,bronze);
  }
  addCyl(ctx,.155,.156,.012,ctx.hi?72:36,'travertine');
  box(0,-32,11,140,150,4,cream);
  for(let i=0;i<4;i++)box(0,45-i*2,12,125,4,1+i,cream);
  box(0,-35,15,119,136,37,cream);
  box(0,-36,49,122,139,4,white);
  box(0,-36,51,33,136,10,white);
  // Five longitudinal bays. Lanterns rise above the crossing and the
  // round cap of each roof cell is separated by narrow walkways.
  for(let i=-2;i<=2;i++)for(let j=0;j<6;j++){
    const x=i*23, z=19-22*j, y=i?53:61;
    if(!i&&j===4)continue;
    round(x,z,y-.3,10.6,1.2,cream);
    dome(x,z,y+.9,10.2,i?.55:.77);
    if(ctx.hi) round(x,z,y+(i?6:8),1.6,2.4,white);
  }
  round(0,-69,60,15,10,white);
  dome(0,-69,70,15,.93);
  round(0,-69,83,3.2,5,cream);
  dome(0,-69,88,3.4,1);
  cross(0,-69,91);
  for(const side of [-1,1]) {
    for(let j=0;j<6;j++){
      const z=17-22*j;
      box(side*59.8,z,27,1.1,6,14,'archShadow');
      arch(side*61,z,26,15,22,2,5.2,15,Math.PI/2);
      box(side*61,z-10,15,7,4,37,white);
      box(side*61,z-10,49,8,6,3,cream);
      round(side*61,z-10,52,1.6,5,white);
    }
    const x=side*51;
    box(x,24,15,29,30,54,white);
    for(const y of [17,45,65])box(x,24,y,32,32,2.5,cream);
    for(const u of [-1,1])for(const v of [-1,1]) {
      round(x+u*12,24+v*14,17,1.48,48,cream);
      round(x+u*12,24+v*12,67,1.1,21,white);
      if(ctx.hi)round(x+u*12,24+v*12,88,1.1,5,white);
    }
    box(x,39,30,7,1.2,13,'woodDark');
    arch(x,40,29,14,15,2,6,12);
    for(const sign of [-1,1]) {
      arch(x,24+sign*11,68,24,18,3,10,15);
      arch(x+sign*11,24,68,19,18,3,9,15,Math.PI/2);
    }
    box(x,24,86,28,27,2.7,cream);
    round(x,24,88,12,3,white);
    dome(x,24,91,11.9,.91);
    cross(x,24,101);
    round(x,24,79,1.2,7,bronze);
    round(x,24,75,2.7,5,'museumBrass',4.7);
    round(x,24,74,1,2,bronze);
    for(let j=0;j<2;j++){
      const u=side*(14+j*12);
      box(u,34,51,12,9,15-5*j,white);
      if(ctx.hi)round(u,37,65-5*j,1.4,6,cream);
    }
  }
  // Portals, paired pilasters, the projecting upper order and clock.
  for(let i=-1;i<=1;i++){
    const x=i*24;
    box(x,34,15,17,4,25,'woodDark');
    arch(x,37,15,24,28,4,i?11:15,i?19:24);
    box(x,36,42,14,2,13,'archShadow');
    arch(x,38,42,24,15,3,7,12);
    for(const side of [-1,1]){
      const u=x+side*9.6;
      round(u,39,16,1.36,39,white,1.7);
      for(const y of [16,39,52])box(u,39,y,4.5,4,2.1,cream);
    }
  }
  for(const y of [40,55])box(0,37,y,76,9,2.5,cream);
  box(0,34,56,24,12,13,white);
  dome(0,34,69,12,.64);
  addCyl(ctx,.005,.005,.0014,22,'marble',0,.064,.040,Math.PI/2);
  addTorus(ctx,.005,.00076,5,20,bronze,0,.064,.041);
  box(0,42,63.7,1,.8,4,bronze);
  box(1.4,42,63.5,3,.8,.8,bronze);
  cross(0,34,76);
  round(0,93,11,15,3.4,'limestone');
  round(0,93,14,13.5,.8,'turquoise');
  round(0,93,14,2.1,10,cream);
  round(0,93,20,7,2,cream,3);
  round(0,93,24,4,1.6,cream,2);
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const x=s*(38+i%2*35),z=78+32*(i>>1);
    box(x,z,11,26,24,2,'emeraldLt');
    addTree(ctx,i%2?'palm':'broadleaf',x/1000,.013,z/1000,.59);
  }
  if(ctx.hi) for(const s of [-1,1])for(let j=0;j<5;j++){
    const x=s*(83+4*Math.sin(j)), z=36-j*24;
    round(x,z,12,.72,17,bronze);
    p.oval(x,z,30,1.7,1.7,2.1,'windowAmber');
  }
}

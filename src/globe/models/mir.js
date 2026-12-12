import { addCyl,addCone,addArchedWall } from './primitives.js';

const {PI,sin,cos}=Math;
const brick='brick',tile='terracotta',lime='marbleWarm',white='whitewash';
const dark='archShadow',stone='travertine',sides=[-1,1];

// Mir's corner towers transition from square fieldstone foundations to
// octagonal drums. Flush lime-plaster panels pick out the blind arches.
function tower(ctx,p,x,z,h,light=false){
  const gate=x===0,w=gate?36:32,r=w*.51;
  const body=light?lime:brick,knee=h-24;
  const ring=(y,r,b,m)=>addCyl(ctx,r/1000,r/1000,b/1000,8,m,x/1000,y/1000,z/1000,0,PI/8);
  if(gate){
    addArchedWall(ctx,.036,.029,.036,.018,.023,brick,0,.012,z/1000);
    addArchedWall(ctx,.025,.027,.002,.018,.023,stone,0,.012,(z+18.6)/1000);
    p.slab(x,z,41,w,w,knee-41,body);
  }else{
    p.slab(x,z,12,w,w,17,stone);
    p.slab(x,z,29,w,w,knee-29,body);
    if(ctx.hi)for(let j=0;j<3;j++)p.slab(x,z,15+j*5,w+.3,w+.3,.8,'sandstone');
  }
  p.slab(x,z,knee-2,w+1,w+1,2,'terracottaDk');
  ring(knee,r,24,body);
  ring(h-9,r+.4,1.2,light?brick:lime);
  ring(h-1.5,r+1,2,brick);

  for(let i=0;i<4;i++){
    const a=i*PI/2;
    const face=(u,d)=>[x+sin(a)*d+cos(a)*u,z+cos(a)*d-sin(a)*u];
    const slab=(u,y,b,t,m,d=1)=>p.slab(...face(u,w/2+d*.32),y,b,d,t,m,a);
    if(!gate)for(let j=-1;j<=1;j++){
      const u=j*9;
      slab(u,31,6.2,8,light?brick:white);
      p.oval(...face(u,w/2+.4),39,3.1,.42,3.5,light?brick:white,a);
      if(j===0||light)slab(u,33,2.7,6,dark,1.8);
    }
    if(gate)for(const s of sides)slab(14.2*s,16,3,15,lime);
    slab(0,43,w+.4,1.4,light?brick:lime);
    const tall=knee-49;
    for(const s of sides)slab((w/2-4)*s,46,3,tall,light?brick:lime);
    slab(0,46,10,tall-4,white);
    p.oval(...face(0,w/2+.42),knee-7,5,.5,4,white,a);
    slab(0,47,4.2,tall-5,(light&&i%2)||gate&&i===0?'windowAmber':dark,1.95);
    if(ctx.hi)slab(0,47,.78,tall-5,brick,2.35);
  }
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    const panel=(u,d,y,b,k,m)=>p.slab(x+d*sin(a)+u*cos(a),z+d*cos(a)-u*sin(a),y,b,1,k,m,a);
    const d=r*cos(PI/8);
    panel(0,d,h-21,6.1,9,light?white:lime);
    panel(0,d+.6,h-20,2.8,6,i%3?'operaGlass':'windowAmber');
    if(ctx.hi){
      for(const s of sides)panel(s*3.6,d,h-7,1.56,4,light?brick:lime);
      panel(0,d,h-6,2.8,3,dark);
    }
  }
  const rise=gate?31:light?21:26;
  addCone(ctx,(r+3)/1000,rise/1000,8,tile,x/1000,h/1000,z/1000,0,PI/8);
  if(ctx.hi)for(let i=0;i<8;i++){
    const a=i*PI/4+PI/8;
    p.truss([x+(r+3)*sin(a),z+(r+3)*cos(a),h],[x,z,h+rise],.75,.75,'terracottaDk');
    if(i%2===0)p.slab(x+r*.62*sin(a-PI/8),z+r*.62*cos(a-PI/8),h+rise*.37,2.5,1,2,'woodDark',a-PI/8);
  }
  p.round(x,z,h+rise-1,.48,5,'ironDark');
  p.oval(x,z,h+rise+3,.92,.92,1.2,'gold');
}

// Two connected ranges enclose the north and east sides of the court.
// Rusticated first storey, lime upper walls and a continuous tiled ridge.
function palace(ctx,p,x,z,a){
  const place=(u,v)=>[x+u*cos(a)+v*sin(a),z+v*cos(a)-u*sin(a)];
  const slab=(u,v,y,w,d,h,m)=>p.slab(...place(u,v),y,w,d,h,m,a);
  slab(0,0,12,129,31,14,brick);
  slab(0,0,26,129,31,27,lime);
  for(const y of [25,38,51])slab(0,0,y,130,32,1.8,stone);
  p.roof(x,z,53,131,34,17,tile,a);
  slab(0,0,69,132,2.5,2,'terracottaDk');
  for(let j=-4;j<=4;j++){
    const u=j*12;
    for(let k=0;k<3;k++){
      const y=15+k*12;
      slab(u,0,y,5.6,32,8,(j+k)%5===0?'windowAmber':'operaGlass');
      if(ctx.hi){
        slab(u,0,y,.8,32.8,8,stone);
        slab(u,0,y+5,5.6,32.8,.85,stone);
        slab(u,0,y-.7,7,33,.85,brick);
      }
    }
    if(j%2===0){
      slab(u,-2,65,3,4,10,brick);
      slab(u,-2,74,4,5,1.6,stone);
    }else if(ctx.hi)for(const s of sides){
      slab(u,11*s,56,5,5,4,'terracottaDk');
      slab(u,13.7*s,56,3,1,3,dark);
      p.roof(...place(u,11*s),60,6,6,3,tile,a);
    }
  }
}

export function mir(ctx,p){
  p.slab(0,-5,12,140,142,1,'limestone');
  palace(ctx,p,0,-62,0);
  palace(ctx,p,-59,-5,PI/2);
  // The western side wall, unlike the palace, has a low tiled wall walk.
  for(const s of sides){
    p.slab(s*39,66,12,46,9,26,brick);
    p.slab(s*39,66,12,46,10,10,stone);
    p.roof(s*39,66,38,47,12,5,tile);
    for(let j=0;j<5;j++){
      p.slab(s*(23+8*j),66,30,3.6,10,6,white);
      p.slab(s*(23+8*j),66,31,1.5,10.7,4,dark);
    }
  }
  p.slab(71,-5,12,10,130,26,brick);
  p.slab(71,-5,12,11,130,10,stone);
  p.roof(71,-5,38,131,13,5,tile,PI/2);
  for(let j=-6;j<=6;j++){
    p.slab(71,j*9-5,30,11,2.7,5,dark);
    if(ctx.hi)p.slab(71,j*9-5,29,12,5,1,lime);
  }
  tower(ctx,p,-74,-78,79,true);
  tower(ctx,p,74,-78,82,true);
  tower(ctx,p,-74,67,75,true);
  tower(ctx,p,74,67,80);
  tower(ctx,p,0,69,92);
  // Timber drawbridge, parapets and chains on the gate axis.
  p.slab(0,112,12,21,52,1.7,'woodDark');
  for(let i=0;i<22;i++)p.slab(0,88+i*2.35,13.7,21,2.2,1,'woodWarm');
  for(const s of sides){
    p.truss([10*s,88,34],[10*s,112,15],.9,.9,'ironDark');
    p.slab(s*10,113,20,1.2,50,1.3,'woodDark');
    for(let i=0;i<7;i++)p.slab(s*10,89+i*8,13,1.35,1.35,8,'woodDark');
  }
  p.round(28,5,13,7,5,'travertine');
  p.round(28,5,18,5.5,.5,dark);
  for(const s of sides)p.slab(28+s*6,5,17,1,1,9,'woodDark');
  p.roof(28,5,26,16,11,5,'woodWarm');
}

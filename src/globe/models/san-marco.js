import { Shape, ShapeGeometry } from 'three';
import { addArchedWall, addCone, addCyl, addDome, addPyramid, addTorus, attachMesh, HALF_PI } from './primitives.js';
import { waterside } from './waterside-parts.js';
import { terrainStrips } from './nature-relief.js';

const { PI, cos, sin }=Math;
const cream='marbleWarm', shade='archShadow', sides=[-1,1];

// The basilica faces down the piazzetta between the palace and campanile.
// Plans use thousandths of a model unit in (east, south, elevation) order.
function arcade(ctx,x,z,y,n,span,h,yaw=0,pointed=false) {
  const w=span/n;
  for(let i=0;i<n;i++) {
    const u=w*(i-(n-1)/2);
    addArchedWall(ctx,w/1000,h/1000,0.003,w*0.00078,h*0.00088,cream,
      (x+cos(yaw)*u)/1000,y/1000,(z-sin(yaw)*u)/1000,yaw,1,1,1,{pointed});
  }
}

function basilica(ctx,p) {
  p.slab(-13,-62,12,113,73,46,'limestone');
  p.slab(-13,-66,58,115,70,6,'terracottaDk');
  // Lead-clad domes on the five arms of the Greek cross. Raised lanterns
  // and the fine ribs remain visible against the pale lagoon skyline.
  for(const [x,z,y,r] of [[-13,-67,77,23],[-13,-101,65,16],[-51,-67,65,17],
    [25,-67,65,17],[-13,-34,67,17]]) {
    p.round(x,z,53,r,y-53,'travertineLt',r+2);
    p.round(x,z,y-3,r+1,4,'graniteLt');
    addDome(ctx,r/1000,1.19,ctx.hi?20:12,8,'steel',x/1000,y/1000,z/1000);
    const count=ctx.hi?10:6;
    for(let i=0;i<count;i++) {
      const a=i*2*PI/count;
      p.slab(x+r*sin(a),z+r*cos(a),y-11,3,2,7,i%3?shade:'windowAmber',a);
      if(ctx.hi) {
        const pt=t=>[x+(r+0.5)*cos(t)*sin(a),z+(r+0.5)*cos(t)*cos(a),y+1.2*r*sin(t)];
        for(let j=0;j<4;j++) p.truss(pt(j*PI/8),pt((j+1)*PI/8),0.8,0.8,'graniteLt');
      }
    }
    const top=y+r*1.16;
    p.round(x,z,top,3.5,5,cream);
    addDome(ctx,0.004,1.18,8,4,'gold',x/1000,(top+5)/1000,z/1000);
    p.slab(x,z,top+9,1,1,7,'gold');
    p.slab(x,z,top+13,5,1,1,'gold');
  }
  // Five portals below the mosaic lunettes, with a deep central archivolt.
  for(let i=-2;i<=2;i++) {
    const x=-13+23*i,y=i?40:45;
    p.slab(x,-23,12,23,9,y+4,'travertineLt');
    p.slab(x,-17,12,17,4,y-14,'operaGlass');
    addArchedWall(ctx,0.023,(y-12)/1000,0.006,0.017,(y-16)/1000,
      'marble',x/1000,0.012,-0.014);
    for (const s of sides) {
      p.round(x+s*9,-10,12,1.4,y-18,i%2?'roseStone':'verdigris');
      p.round(x+s*9,-10,y-6,2,3,'gold');
    }
    p.slab(x,-13,y,24,11,3,cream);
    p.slab(x,-16,y+3,20,6,9,i?'gold':'operaGlass');
    p.oval(x,-15,y+12,10,3.3,10,i?'gold':'slateRoof');
    addTorus(ctx,0.0106,0.0018,5,12,cream,x/1000,(y+12)/1000,-0.011,0,0,0,PI);
    for(const s of sides) {
      p.slab(x+s*10,-12,y+3,3,5,15,'marble');
      addCone(ctx,0.003,0.012,6,'marble',(x+s*10)/1000,(y+18)/1000,-0.012);
    }
    if(i) {
      p.oval(x,-11,y+13,3,1.2,4,'cobalt');
      p.oval(x,-10,y+16,1.8,1,2,cream);
    } else for (let j=-2;j<=2;j++) p.slab(x+3*j,-11,y+3,1,2,15-Math.abs(j)*2,cream);
  }
  for(let j=0;j<4;j++) {
    const x=-21+5.4*j;
    p.oval(x,-6,49,2.2,3,2.5,'ironBronze');
    p.truss([x,-6,49],[x,-4,53],2.2,2,'ironBronze');
    p.oval(x,-3,53,1.2,2,1.3,'ironBronze');
  }
}

function dogesPalace(ctx,p) {
  // The fine white upper arcade doubles the rhythm of the Gothic loggia.
  p.slab(79,6,12,64,67,39,'travertine');
  p.slab(79,7,52,78,80,30,'dolomitePink');
  for(const [y,h,n] of [[12,22,7],[34,18,14]]) {
    arcade(ctx,79,46,y,n,78,h,0,true);
    arcade(ctx,41,7,y,n,78,h,HALF_PI,true);
    arcade(ctx,117,7,y,n,78,h,HALF_PI,true);
    p.slab(79,7,y+h-1,81,82,2,cream);
  }
  for(let i=0;i<14;i++) {
    const x=42.8+i*5.56;
    p.oval(x,47.7,49,1.7,0.7,1.7,shade);
    addPyramid(ctx,0.0023,0.006,cream,x/1000,0.084,0.046);
  }
  // Pink and white lozenges use one shared batch for the whole facade.
  const diamonds=terrainStrips(ctx,'dogesDiamond');
  for(let j=0;j<6;j++) for(let i=0;i<12;i++) {
    const x=43+i*6.25+(j%2)*3.1, y=55+4.7*j;
    const row=t=>[[x-2.4+2.4*t,y-2*t],[x+2.4*t,y+2-2*t]].map(([u,v])=>[u/1000,v/1000,0.0472]);
    diamonds.join(row(0),row(1),['marbleWarm'],true);
  }
  diamonds.finish();
  for(let i=-2;i<=2;i++) {
    const x=79+i*15;
    p.slab(x,7,58,7,81,15,i?'operaGlass':'windowAmber');
    p.slab(x,48,57,10,3,2,cream);
    p.slab(x,48,59,1.2,2,15,cream);
    p.slab(79,i*14+7,59,79,6,13,i%2?shade:'windowAmber');
  }
  p.slab(79,49,56,18,7,3,'marble');
  for(let i=-3;i<=3;i++) p.slab(79+i*2.5,52,59,1.1,1,5,'marble');
  p.slab(79,52,64,18,1,1.5,'marble');
  p.slab(79,7,82,81,82,3,cream);
  p.roof(79,7,85,77,77,12,'terracottaDk');
}

function campanile(ctx,p) {
  p.slab(-57,22,12,37,37,6,'limestone');
  p.slab(-57,22,18,29,29,125,'brick');
  for (const s of sides) for(let j=-1;j<=1;j++) {
    p.slab(-57+s*14.5,22+7*j,22,1.4,4,113,'terracottaDk');
    p.slab(-57+7*j,22+s*14.5,22,4,1.4,113,'terracottaDk');
  }
  for(let i=0;i<6;i++) p.slab(-57,22,34+i*17,2,31,4,shade);
  p.slab(-57,22,142,34,34,5,cream);
  p.slab(-57,22,147,23,23,22,'ironBronze');
  for(const s of sides) {
    arcade(ctx,-57,22+s*15,147,5,32,24);
    arcade(ctx,-57+s*15,22,147,5,32,24,HALF_PI);
  }
  p.slab(-57,22,171,36,36,3,'marble');
  p.slab(-57,22,174,32,32,15,cream);
  for(const s of sides) {
    p.oval(-57,22+s*16,181,7,1.5,4,'gold');
    p.oval(-57+s*16,22,181,1.5,7,5,'gold');
  }
  p.slab(-57,22,189,35,35,3,'marble');
  addPyramid(ctx,0.018,0.049,'verdigris',-0.057,0.192,0.022);
  p.round(-57,22,240,2,7,'gold',2.7);
  p.oval(-57,22,249,2.2,2.2,2.6,'gold');
  p.truss([-62,22,249],[-52,22,244],2,1.7,'gold');
  // Sansovino's low loggetta at the foot of the tower.
  arcade(ctx,-57,43,12,3,36,14,0,true);
  p.slab(-57,40,26,39,11,3,cream);
}

export function sanMarco(ctx) {
  addCyl(ctx,0.145,0.15,0.012,ctx.hi?42:28,'limestone');
  const p=waterside(ctx);
  const water=attachMesh(ctx,'sanMarco-water',()=>{
    const shape=new Shape(), angle=Math.asin(70/145);
    shape.absarc(0,0,0.145,PI+angle,2*PI-angle,false);
    shape.closePath();
    return new ShapeGeometry(shape,28).rotateX(-HALF_PI);
  },'turquoise',0,0.013,0);
  water.userData.quayWater=true;
  p.slab(0,62,0,236,16,14,cream);
  p.slab(0,65,14,234,4,2,'marble');
  p.slab(-6,25,12,62,60,0.6,'graniteLt');
  for(let i=-2;i<=2;i++) {
    p.slab(-6+13*i,25,12.6,1.4,59,0.4,'marble');
    p.slab(-6,25+13*i,12.6,62,1.4,0.4,'marble');
  }
  basilica(ctx,p);
  dogesPalace(ctx,p);
  campanile(ctx,p);
  p.slab(-101,-6,12,24,113,39,'travertine');
  p.roof(-101,-6,51,117,27,10,'terracotta',HALF_PI);
  for(let j=0;j<2;j++) {
    p.slab(-89,-6,14+j*18,2,110,14,j?'windowAmber':'operaGlass');
    arcade(ctx,-84,-6,12+j*19,11,112,19,HALF_PI);
    p.slab(-86,-6,30+j*19,8,114,2,'marble');
  }
  for(const x of [-26,13]) {
    p.round(x,48,13,5,3,cream);
    p.round(x,48,16,2.6,29,'graniteLt',3.1);
    p.slab(x,48,45,8,8,2.5,cream);
    p.oval(x,48,51,x<0?2:5,2.5,4,'verdigris');
  }
  for (const x of [-90,-59,-28,3,34,65,96]) {
    p.round(x,74,0,1.5,27,'woodWarm');
    p.round(x,74,20,1.7,2,'whitewash');
    p.round(x,74,24,1.7,2,'vermilion');
  }
  const start=ctx.group.children.length;
  for(const [x,z] of [[-62,89],[6,112],[65,93]]) {
    p.oval(x,z,14,25,5,3,'pitchTar');
    for(const s of sides) p.truss([x+17*s,z,14],[x+29*s,z,20],2,2,'pitchTar');
    p.slab(x,z,16,10,6,3,'crimson');
    p.truss([x-10,z,23],[x-23,z+11,13],1.2,1.2,'woodWarm');
    p.round(x-13,z,15,1.6,8,'slateRoof');
    p.oval(x-13,z,25,1.6,1.7,2,'ochrePlaza');
    p.oval(x-13,z,27,3,3,0.9,'sandLight');
  }
  for(const m of ctx.group.children.slice(start)) m.userData.quayBoat=true;
}

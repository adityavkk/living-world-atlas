import { addCyl, addCone } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

export const rules=[{modelId:'bran_castle',archetype:'fortress_castle',label:'Bran Castle above the forested mountain pass',match:(n,c)=>c==='RO'&&n.includes('bran castle')}];

function bran(ctx) {
  addCyl(ctx,.148,.152,.012,ctx.hi?48:24,'olive');
  const p=waterside(ctx), ridge=terrainStrips(ctx,'branRidge'+ctx.detail);
  const {sin,cos,PI}=Math;
  let prev;
  for (let j=0;j<=5;j++) {
    const ring=[], colors=[];
    for (let i=0;i<=40;i++) {
      const t=i*PI/20, a=.06*sin(t*9)+.08*sin(t*5+.2*j)+.05*cos(19*t);
      const r=[.127,.109,.091,.081,.069,.001][j]*(1+a);
      ring.push([r*cos(t),[.01,.032,.039,.068,.077,.077][j]+(j>0&&j<4?.004*sin(t*7+j):0),r*sin(t)*.84]);
      if(i<40) colors.push(j<2||j===5?'olive':j===3&&i%4?'granite':'graniteLt');
    }
    ridge.join(prev,ring,colors,true);prev=ring;
  }
  ridge.finish();
  // Four stepped wings wrap the high courtyard. The round tower and tall
  // square keep break the roof line at diagonally opposed corners.
  function wing(x,z,w,d,h,roof,yaw=0) {
    const face=(u,v,y,a,b,c,m)=>p.slab(x+u*cos(yaw)+v*sin(yaw),z-u*sin(yaw)+v*cos(yaw),y,a,b,c,m,yaw);
    const eave=76+h;
    face(0,0,54,w,d,26,'granite');
    face(0,0,76,w,d,h,'whitewash');
    face(0,0,eave-2,w+3,d+3,3,'woodDark');
    p.roof(x,z,eave,w+7,d+7,roof,'terracottaDk',yaw);
    const n=Math.round(w/14);
    for (const side of [-1,1]) for(let j=0;j<n;j++) {
      const u=(j+.5-n/2)*w/n;
      for(let y=eave-16;y>79;y-=20) {
        face(u,side*d/2,y,5.3,2,10,(j+y)%3?'archShadow':'windowAmber');
        if(ctx.hi)face(u,side*(d/2+.5),y,7,3,1.3,'limestone');
      }
      if(ctx.hi && j%2) face(u,side*d*.32,eave+4,6,6,roof*.43,'terracotta');
    }
    face(w*.29,0,eave+roof*.45,6,7,roof*.55+8,'whitewash');
    face(w*.29,0,eave+roof+7,8,9,3,'brick');
  }
  wing(2,-32,94,28,72,31);
  wing(43,1,71,26,54,25,PI/2);
  wing(-37,0,66,33,61,27,PI/2);
  wing(1,32,79,23,40,30);
  wing(-31,-19,39,34,109,37);
  for (const [x,z,r,h] of [[40,31,18,80],[-42,31,12,58],[47,-32,10,85]]) {
    const y=76+h;
    p.round(x,z,51,r,h+25,'whitewash',r+2);
    p.round(x,z,y-5,r+2,6,'woodDark');
    for(let i=0;i<10;i++) {
      const a=i*.2*PI;
      p.slab(x+r*sin(a),z+r*cos(a),y-21,4,2,11,i%3?'archShadow':'windowAmber',a);
      p.slab(x+(r+1)*sin(a),z+(r+1)*cos(a),y-9,2,3,6,'woodWarm',a);
    }
    addCone(ctx,(r+5)*.001,.042,16,'terracottaDk',x*.001,(y+1)*.001,z*.001);
    p.round(x,z,y+42,1,8,'ironDark');
  }
  p.slab(-5,45,76,13,3,19,'woodDark');
  for(let i=0;i<16;i++) p.slab(-5,46+i*3.3,25,18,3.5,52-i*3.25,'graniteLt');
  for(let i=0;i<30;i++){
    const a=i*.21;
    if(cos(a)>.83)continue;
    p.tree(119*sin(a),107*cos(a),13,'pine',.54+.23*sin(3*a));
  }
}
export const builders={bran_castle:bran};

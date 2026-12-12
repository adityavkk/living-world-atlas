import { CylinderGeometry, Vector3 } from 'three';
import { addCyl, addTorus, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';

const sides=[-1,1], bronze='verdigris', patina='forestDark';
const { PI, cos, sin }=Math;

// Cut twenty scallops into each shaft, with a slight outward swell
// below the midpoint. Capitals and neck rings cover the open ends.
function doricShaft(hi) {
  const count=hi?80:40;
  const g=new CylinderGeometry(.0063,.0078,.072,count,hi?5:2,true);
  const p=g.attributes.position;
  for (let i=0;i<p.count;i++) {
    const t=p.getY(i)/.072+.5;
    const angle=PI*20*(i%(count+1))/count;
    const k=1+.034*sin(PI*t)-.067*Math.abs(sin(angle));
    p.setXYZ(i,p.getX(i)*k,p.getY(i)+.036,p.getZ(i)*k);
  }
  g.computeVertexNormals();
  return g;
}

function quadriga(ctx,p) {
  // Rounded anatomical segments with their long axes along the bones.
  const up=new Vector3(0,1,0);
  function limb([x,z,y],[a,b,c],w,d=w,mat=bronze) {
    const delta=new Vector3(a-x,c-y,b-z);
    const m=p.oval((x+a)/2,(z+b)/2,(y+c)/2,w,d,delta.length()*.57,mat);
    m.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  const ground=138;
  for (const x of [-24,-8,8,24]) {
    const s=Math.sign(x), z=Math.abs(x)>10?6:9, turn=x+s*2;
    p.oval(x,z,ground+16,5.4,11,5.8,bronze);
    p.oval(x,z-7,ground+17,5,5.8,5.5,bronze);
    limb([x,z+4,ground+14],[turn,z+10,ground+28],4,4.6);
    limb([turn,z+9,ground+29],[turn+s,z+16,ground+24],3.1,3.4);
    p.oval(turn+s,z+16,ground+24,2.4,2.8,2.3,bronze);
    limb([x,z-11,ground+19],[x-s*2,z-15,ground+5],1.6,2,patina);
    limb([x,z+2,ground+20],[turn,z+8,ground+29],2,2,patina);
    for (const a of sides) {
      limb([turn+a*1.4,z+10,ground+30],[turn+a*2.3,z+9,ground+33],.85);
      const lift=s===a, dx=x+a*3;
      for (const front of sides) {
        const joint=z+front*6;
        const shin=joint+(front===1?2:-4)+(lift?2:0);
        const foot=joint+(lift?5:-4);
        const h=ground+(front===1&&lift?4:0);
        limb([dx,joint,ground+17],[dx,shin,ground+8],1.9,2.4);
        limb([dx,shin,ground+9],[dx,foot,h+1],1.1);
        p.oval(dx,foot+.5,h+1,1.45,2,1.3,patina);
      }
      if(ctx.hi) {
        p.oval(turn+a*2.8,z+12,ground+28,.7,1,1,'ironDark');
        p.truss([turn+a*3,z+14,ground+25],[s*6,-12,ground+24],.6,.6,patina);
      }
    }
  }
  p.slab(0,-20,ground+7,23,18,3,bronze);
  p.oval(0,-13,ground+12,11,5,6,bronze);
  for(const s of sides) {
    addTorus(ctx,.008,.0014,5,16,bronze,s*.012,.146,-.020,0,PI/2);
    if(ctx.hi) for(let j=0;j<5;j++) {
      const a=j*PI/5;
      p.truss([12*s,-20+8*cos(a),146+8*sin(a)],[12*s,-20-8*cos(a),146-8*sin(a)],1,1,bronze);
    }
    p.truss([10*s,-17,148],[16*s,12,153],1.8,1.8,bronze);
    limb([s*3,-20,166],[s*20,-29,179],3.6,3.2);
    for(let j=0;j<5;j++) limb([s*6,-22,166],[s*(16+j*2),-30+j,183-j*4],1.5,1.7);
    limb([s*4,-18,167],[s*8,-12,162],1.8);
    limb([s*8,-12,162],[s*7,-7,167],1.3);
  }
  p.round(0,-20,147,3.6,16,bronze,8);
  p.oval(0,-19,165,5.4,3.6,6,bronze);
  p.oval(0,-18,174,3.8,4,4.8,bronze);
  p.oval(0,-21,176,4,3,4,patina);
  p.round(7,-7,157,.85,29,'ironBronze');
  addTorus(ctx,.006,.0013,5,16,bronze,.007,.191,-.007);
  p.slab(7,-7,186,2,2,10,'ironDark');
  p.slab(7,-7,190,10,2,2,'ironDark');
  p.oval(7,-7,199,2,1.8,3,patina);
  for(const s of sides) limb([7,-7,198],[7+s*8,-7,202],1,2,patina);
}

export function brandenburgGate(ctx) {
  const p=waterside(ctx);
  addCyl(ctx,.147,.149,.012,36,'limestone');
  const stone='travertineLt', edge='marbleWarm';
  // The wider central passage and four pedestrian lanes are open from
  // Pariser Platz through to the park. No cross wall between the ranks.
  for(const x of [-80,-50,-20,20,50,80]) {
    for(const s of sides) {
      const z=s*30;
      p.slab(x,z,12,18,18,3,stone);
      attachMesh(ctx,'gateDoric_'+ctx.detail,()=>doricShaft(ctx.hi),stone,x/1000,.015,z/1000);
      p.round(x,z,86,7.2,2,'travertine');
      p.round(x,z,88,9.4,4,edge,7);
      p.slab(x,z,92,20,20,3,stone);
    }
    p.slab(x,0,91,12,48,4,stone);
  }
  p.slab(0,0,95,182,82,6,stone);
  p.slab(0,0,101,184,84,2,edge);
  p.slab(0,0,103,181,81,12,'travertine');
  p.slab(0,0,115,188,86,3,edge);
  p.slab(0,0,118,191,88,2,stone);
  p.slab(0,0,120,108,68,14,'limestone');
  p.slab(0,0,134,113,73,4,edge);
  for(const s of sides) {
    for(let j=-6;j<=6;j++) {
      p.slab(j*14,s*41,103,6,3,12,stone);
      if(ctx.hi) for(const u of sides) p.slab(j*14+u*1.5,s*43,104,1,1,10,edge);
    }
    for(let j=-7;j<=7;j++) {
      const x=j*6.6, y=127+1.4*cos(j*2);
      p.oval(x,s*34,y,2.6,1.6,3.8,edge);
      if(ctx.hi) p.oval(x+1,s*34,y+3.5,1.5,1.4,1.6,edge);
    }
    const x=s*114;
    p.slab(x,0,12,39,39,48,'travertine');
    for(const end of sides) {
      p.slab(x,end*20,12,12,3,29,'archShadow');
      p.slab(x,end*22,36,10,1,4,'windowAmber');
      for(let j=-1;j<=1;j++) {
        p.round(x+j*17,end*31,12,3.3,44,stone,4);
        p.slab(x+j*17,end*31,56,9,9,4,edge);
      }
    }
    p.slab(x,0,60,48,74,6,stone);
    p.slab(x,0,66,50,77,2,edge);
    p.roof(x,0,68,76,49,11,'travertine',PI/2);
    p.slab(x,0,78,3,78,2,edge);
  }
  quadriga(ctx,p);
}

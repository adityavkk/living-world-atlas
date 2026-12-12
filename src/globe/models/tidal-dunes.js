import { MathUtils } from 'three';
import { addCyl } from './primitives.js';
import { waterside } from './waterside-parts.js';
import { addDune } from './nature-relief.js';

const { sin, cos, abs, hypot, max, min }=Math;
const { smoothstep,lerp }=MathUtils;
export const tidalStyles={
  inland_sea:{water:0x00a6b9,sand:0xe9b873,yaw:.59,tilt:18},
  turtle_beach:{water:0x267a8f,sand:0xd8ba89,yaw:-.31,tilt:4},
  sandbanks:{water:0x268982,sand:0xf3cb88,yaw:.27,tilt:17},
  fog:{water:0x235667,sand:0xd39753,yaw:.54,tilt:1}
};

export function tidalRelief(variant,x,z,waves,water) {
  const u=x+.022*sin(14*z),v=z+.024*cos(16*x);
  const slip=(t)=>1-Math.sqrt(.5+.5*cos(t));
  const rolls=.096*slip(36*v+sin(19*u)+waves)+.024*slip(23*x-17*z);
  const bed=water-.036;
  if(variant==='inland_sea') {
    const inlet=hypot((x+.016)/.174,(z-.01)/.10)+.19*waves+.08*cos(x*39+z*10);
    const channel=abs(x-.063*sin(12*z)+.018*waves)-.047-.11*max(0,z);
    const shore=min((inlet-1)*.13,max(channel,.014-z));
    const ridges=rolls+.088*slip(34*x+16*z+waves)*smoothstep(abs(x),.06,.24);
    return lerp(bed,.019+ridges*smoothstep(shore,0,.076),smoothstep(shore,-.019,.006));
  }
  if(variant==='sandbanks') {
    const seam=z+.04*sin(x*10)+.012*waves;
    const islets=sin(38*seam+.48*waves)+.56*cos(17*x+2*waves);
    const banks=lerp(bed,.017+.004*waves,smoothstep(islets,-.42,.52)*(1-smoothstep(z,.135,.183)));
    return lerp(banks,.023+rolls,smoothstep(-seam,.102,.173));
  }
  const turtle=variant==='turtle_beach';
  const shore=turtle?.082+.058*sin(8*x)-z:.079-z+.021*waves;
  const dune=.66*rolls+(turtle?.039:.112)*slip(16*u+9*v+.42*waves);
  return lerp(bed,.015+dune*smoothstep(-z+.018*waves,.01,.145),smoothstep(shore,-.017,.006));
}

function turtle(p,x,z,s) {
  const oval=(u,v,y,w,d,h,m,a)=>p.oval(x+s*u,z+s*v,15+s*y,s*w,s*d,s*h,m,a);
  oval(0,0,4,13,16,7,'forestDark');
  for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){
    oval(i*7,j*8,9-2*(abs(i)+abs(j)),4.5,5.2,2.9,'olive');
  }
  oval(0,16,5,4.5,5,4,'olive');
  for(const sign of [-1,1]){
    oval(sign*14,3,1.6,4,11,2,'forestDark',sign*.87);
    oval(sign*9,-12,1,3,6,2,'olive',-sign*.6);
    oval(sign*3.2,18,6.5,1,1,1,'archShadow');
  }
}

export function tidalDunes(ctx,variant) {
  const p=waterside(ctx);
  addCyl(ctx,.146,.15,.012,ctx.hi?40:20,variant==='fog'?'oceanDeep':'turquoise');
  if(variant==='inland_sea'){
    for(let i=0;i<11;i++){
      const a=.55+i*.51;
      addDune(ctx,.092*sin(a),.095*cos(a),.054,.038+.03*abs(sin(a*5)),.05,a,i%2?'sandLight':'ochrePlaza');
    }
    return;
  }
  addDune(ctx,.003,-.071,.114,variant==='fog'?.124:.059,.052,.05,'sandstone');
  if(variant==='sandbanks'){
    for(let j=0;j<3;j++)p.oval((j-1)*24,24+j*28,10,80-j*9,16,6,'sandLight',.24);
    for(let i=0;i<(ctx.hi?21:9);i++){
      const x=95*sin(i*53),z=23+66*cos(2*i),y=42+i%6*6;
      p.oval(x,z,y,4,1.5,1.7,'whitewash');
      for(const s of [-1,1])p.truss([x,z,y],[x+3,z+s*8,y+5*cos(i)],1.4,2,'whitewash');
    }
    return;
  }
  addCyl(ctx,.12,.13,.005,24,'sandLight',0,.01,-.003).scale.z=.66;
  if(variant==='turtle_beach'){
    for(const args of [[-48,4,.94],[18,37,1.24],[76,6,.7],[-5,-16,.51]])turtle(p,...args);
  } else {
    // A rusting ribbed hull aground where the fog dunes meet the surf.
    for(let i=-7;i<=7;i++){
      const d=11*(1-.015*i*i);
      p.slab(i*7,55,14,7,d*2,4,'woodDark');
      for(const s of [-1,1]){
        p.truss([i*7,55+s*d*.68,15],[i*7,55+s*d,26+.25*i*i],2.4,2.4,'ironDark');
        if(i<-1||i>4)p.slab(i*7,55+s*d,16,7,2,9,'terracottaDk');
        if(i<7)p.truss([i*7,55+s*d,20],[(i+1)*7,55+s*11*(1-.015*(i+1)**2),20.5],2,2,'woodDark');
      }
    }
    p.truss([-28,55,15],[-20,55,58],2.5,2.5,'ironDark');
    for(let i=0;i<15;i++)p.rock(84*sin(i*32),92+14*cos(i),12,7,4,4,'basalt');
  }
}

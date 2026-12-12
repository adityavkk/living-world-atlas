import { MathUtils } from 'three';
import { coralSite } from './models/coral-quarters.js';
import { pedestrian } from './landmark-pedestrians.js';

const {sin,cos,abs,hypot,PI}=Math;
const {smoothstep:fade,lerp}=MathUtils;
const shore=x=>.085+.018*sin(12*x)+.045*fade(abs(x),.13,.38)*cos(6*x);
const plaster=[0xf4e3c1,0xe7c598,0xd9a67b,0xf0e4d7,0xffedcc];
const lime=[0xfff4e3,0xfaf4e9,0xa5d3d7,0xedc499,0xffdcbe,0xc5dfcc];

export function coralGrounds(name,level){
  const site=coralSite(name);
  if(!site)return null;
  const balad=site==='balad', base=balad ? level : .021;
  const datum=level+.00012;
  function terrain(x,z,r,waves){
    const ridge=fade(r,.52,1.55);
    const land=base+ridge*(balad ? .078+.036*waves : .035+.018*waves);
    if(balad)return land;
    return lerp(.001,land,fade(shore(x)-z,-.019,.024));
  }
  function tint(c,x,z){
    c.setHex(balad ? 0xc9a27a : z>shore(x)-.067 ? 0xffe3ac : 0xd4bb95);
    c.multiplyScalar(.97+.033*sin(132*x+12*z)+.034*cos(z*182));
  }
  function populate({put,height,density}){
    let seed=balad ? 73 : 147;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    function palm(x,z){
      const y=height(x,z), h=.021+rand()*.023;
      put('trunk',0x805b40,x,y+h*.46,z,.003,h,.003);
      for(let j=0;j<7;j++){
        const a=2*PI*j/7+27*x, r=h*.22;
        put('frond',j%2 ? 0x468348 : 0x789f3b,x+r*cos(a),y+h,z-r*sin(a),r*1.26,r*.43,r*.36,a,-.28);
      }
    }
    // Short, offset blocks turn with the beach in Shangani. In Al-Balad
    // a winding souq opens onto a forecourt between the merchants' houses.
    const shades=balad ? plaster : lime;
    for(let row=-17;row<=(balad?12:0);row++){
      const pitch=balad ? .065 : .071;
      for(let col=-17;col<=17;col++){
        const x=col*pitch+.012*sin(row*1.8)+.006*rand();
        const z=row*.064+(balad ? .013*sin(13*x) : shore(x)-.115);
        const r=hypot(x,z);
        if(r>1.05||abs(x)<.153&&z>-.142&&z<.135)continue;
        if(balad&&z>0&&abs(x-.092*z-.04*sin(9*z))<.1)continue;
        if(rand()<.067){palm(x,z);continue;}
        const w=pitch*(.6+rand()*.29), d=.038+.013*rand();
        const high=balad ? 2+Math.floor(rand()*4) : 1+Math.floor(rand()*3);
        const h=.0176*high, y=height(x,z), top=y+h;
        const wall=shades[Math.floor(rand()*shades.length)];
        const trim=balad ? [0x416455,0x79513c,0x4d6779][high%3] : 0x569298;
        put('house',wall,x,y+h*.5-.005,z,w,h+.01,d);
        put('terrace',0xffedd5,x,top+.001,z,w+.002,.0024,d+.002);
        if(r>.61)continue;
        if(balad){
          put('terrace',wall,x-.007,top+.006,z-.006,w*.55,.012,d*.55);
          for(let k=1;k<high;k++){
            const v=top-.0176*k+.002;
            put('terrace',trim,x,v+.006,z+d/2,w*.53,.012,.008);
            put('terrace',0x483529,x,v+.007,z+d/2+.004,w*.42,.005,.001);
          }
        }else{
          put('terrace',trim,x,y+.014,z+d/2+.004,w*.86,.002,.012);
          for(const s of [-1,1])put('terrace',wall,x+s*w*.38,y+.006,z+d/2+.008,.0025,.014,.0025);
          if(rand()<.52)put('turret',0x577c8a,x+.01,top+.006,z,.005,.009,.005);
        }
      }
    }
    if(balad){
      for(let i=-5;i<=5;i++){
        const x=i*.022;
        put('terrace',i%2?0xe5c49c:0xeed2a7,x,.0121,.078,.0218,.0004,.069);
      }
      for(let j=0;j<9;j++){
        const z=.133+j*.031;
        for(const s of [-1,1]){
          const x=s*.061+.041*sin(9*z);
          if(j%3===0){palm(x,z);continue;}
          put('terrace',0x915439,x,base+.004,z,.018,.008,.012);
          put('terrace',j%2?0xb64233:0x26747a,x,base+.015,z,.022,.002,.018);
          for(const a of [-1,1])put('terrace',0x65432e,x+.008*a,base+.008,z,.0014,.016,.0014);
        }
      }
    }else{
      for(const sign of [-1,1])for(let j=0;j<16;j++){
        const x=sign*(.144+.036*j);
        palm(x,shore(x)-.067-.013*rand());
        if(j%2===0){
          const z=shore(x)+.082+.136*rand();
          put('hull',j%4?0xb45632:0x3077ab,x,datum+.001,z,.024,.004,.006,-.4);
          put('hull',0xf6e7c5,x,datum+.003,z,.021,.003,.005,-.4);
        }
      }
    }
    for(let i=0;i<57*density;i++){
      const x=(rand()-.5)*.245,z=balad ? .086+.025*rand() : shore(x)-.03-.011*rand();
      if(balad&&abs(x)>.082&&z<.09)continue;
      pedestrian(put,height,x,z,i);
    }
  }
  const camera=balad ? {home:.4,yaw:.19,tilt:2,focusY:.077,focusZ:.005}
    : {home:.397,yaw:-.34,tilt:1,focusY:.06,focusZ:.013};
  const description=balad ? 'Teak and painted wooden screens project over the shaded shopfronts of Al-Balad’s market lanes.' :
    'The round minaret of Arba’a Rukun Mosque rises above Shangani’s coral-stone arcades and the sand of Lido Beach.';
  return {district:site,sea:!balad,water:0x15899d,datum,terrain,tint,populate,description,...camera};
}

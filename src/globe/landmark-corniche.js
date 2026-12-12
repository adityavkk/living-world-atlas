import { MathUtils } from 'three';
import { pedestrian } from './landmark-street-life.js';

const {smoothstep,lerp}=MathUtils;
const {sin,cos,abs,min,max,hypot}=Math;
const pearl=0xfff4dc,sand=0xe6ceaa,tile=0xaa5138,ink=0x294359;
const curve=x=>.058+smoothstep(abs(x),.32,1.1)*(.172+.098*sin(x*6));

export function cornicheHeight(x,z,waves,y,level) {
  const edge=curve(x)-z;
  const ridge=smoothstep(-z,.32,1.65)*(.245+.154*waves+.058*sin(x*9));
  const block=level+ridge+smoothstep(hypot(x,z),.17,.71)*(.36*y+.01*waves);
  return lerp(-.029,block,smoothstep(edge,-.009,.006));
}

// The Corniche carries the promenade past a staggered mix of limestone
// villas, projecting apartment terraces and taller seafront hotels.
export function corniche({put,height,random,density,districtLot,seaLevel}) {
  const box=(x,z,b,w,d,h,c,kind='terrace',yaw=0)=>put(kind,c,x,b+h/2,z,w,h,d,yaw);
  function palm(x,z,h){
    const b=height(x,z);
    box(x,z,b-.002,.0026,.0026,h,0x916644,'trunk');
    for(let j=0;j<9;j++){
      const a=j*2.4;
      put('crown',j%2?0x658440:0x386340,x+.007*cos(a),b+h-.002,z-.007*sin(a),
        .011,.002,.004,a,.29-.27*(j%3));
    }
  }
  const paints=[0xe1c7a5,0xd7c3b4,0xb7bdb4,0xf5ecd5,0xc88c75];
  for(let col=-20;col<=20;col++) for(let row=0;row<18;row++){
    const x=col*.058+sin(7*row)*.003,z=curve(x)-.075-row*.061;
    if(abs(x)<.166&&z>-.187 || hypot(x,z)>1.14)continue;
    const w=.043+.01*random(), d=.039+.01*random(), r=hypot(x,z);
    let floor=height(x,z),foot=floor;
    for(const s of [-1,1]) for(const t of [-1,1]) {
      const g=height(x+s*w/2,z+t*d/2);
      floor=max(floor,g);foot=min(foot,g);
    }
    if(foot<.004 || floor-foot>.046)continue;
    if(random()<.18 || r>.71&&random()>.7*density){
      put('crown',0x567035,x,floor+.008,z,.018,.018,.018);
      continue;
    }
    const villa=random()<(row===0?.44:.24);
    const n=villa?2:3+Math.floor(random()**2*(r<.29?4:10));
    const c=paints[Math.floor(random()*paints.length)], h=n*.0105;
    box(x,z,foot-.003,w,d,floor+h-foot+.003,c,villa?'house':'block');
    if(villa){
      put('roof',tile,x,floor+h+.007,z,w*.77,.015,d*.77,Math.PI/4);
      if(r<.6) for(let j=-1;j<=1;j++){
        box(x+.009*j,z+d/2,floor+.009,.006,.002,.007,ink);
        put('bazaarDome',ink,x+.009*j,floor+.016,z+d/2,.003,.003,.001);
      }
    } else {
      box(x,z,floor+h,w+.003,d+.003,.003,pearl);
      box(x-.004,z-.006,floor+h+.003,w*.65,d*.46,.008,c);
      if(r<.7) for(let j=1;j<n;j++){
        const f=floor+.0105*j;
        box(x,z+d/2,f,w+.002,.01,.0015,pearl);
        box(x,z+d/2+.004,f+.001,w,.0013,.0028,j%3?ink:0x557987);
      }
    }
    if(r<.7)districtLot(x,z,w/2,d/2,floor+h+.013);
  }
  for(let j=-35;j<=35;j++) {
    const x=.022*j,z=curve(x);
    if(abs(x)<.169)continue;
    const slope=(curve(x+.011)-curve(x-.011))/.022;
    const yaw=-Math.atan(slope),w=.023*hypot(slope,1);
    const b=height(x,z-.021);
    box(x,z-.009,seaLevel-.011,w,.018,b+.012,sand,'quay',yaw);
    box(x,z-.027,b-.002,w,.018,.003,0x707378,'terrace',yaw);
    box(x,z-.027,b+.001,w*.41,.0009,.0005,pearl,'terrace',yaw);
    if(j%3===0)palm(x,z-.017,.031+random()*.014);
    else if(j%3===1){
      box(x,z-.004,b,.0016,.0016,.019,ink);
      box(x,z-.004,b+.019,.003,.003,.004,pearl,'streetlight');
    }
    pedestrian(put,height,x,z-.012,j+36);
  }
}

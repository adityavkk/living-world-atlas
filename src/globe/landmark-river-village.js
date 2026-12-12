import { MathUtils } from 'three';

const { abs, sin, cos, hypot, min, max } = Math;
const { lerp, smoothstep } = MathUtils;

// An orthogonal mosque terrace and a walled lagoon set back from the
// sinuous Brunei River. Use the same centreline to place the boardwalks.
const channel = x => -0.496 + 0.064*sin(6*x);
export function bandarRelief(x, z, waves, ground) {
  const lagoon = (abs(x/0.188)**4 + abs((z-0.063)/0.215)**4)**0.25;
  const shore = min((lagoon-1)*0.27, abs(z-channel(x))-0.167+0.014*waves);
  const hill = smoothstep(-z, 0.6, 1.34);
  return lerp(-0.029, 0.013 + ground + hill*(0.16 + 0.072*waves), smoothstep(shore,0,0.034));
}

export function kampongAyer(put, height, random, density) {
  const walls = [0xfce3ac, 0xed955e, 0x88bea7, 0x8bc8d8, 0xfff5df];
  const roofs = [0x674339, 0xc14a38, 0x43717a, 0x8b4935, 0xc07351];
  // Parallel streets of timber houses on piles. A long corridor between
  // their landing stages leaves an open channel for the water taxis.
  for (let i = -6; i <= 6; i++) {
    const x = 0.112*i, z = channel(x);
    const bank = i%3 === 0 ? 1 : -1;
    const pier = z + bank*0.121;
    put('walkway', 0xa07249, x, 0.027, pier, 0.011, 0.005, 0.18);
    for (let j = -3; j <= 3; j++) {
      put('trunk', 0x594131, x, 0.006, pier + j*0.026, 0.0035, 0.054, 0.0035);
    }
    for (const side of [-1,1]) for (let j = 0; j < 2; j++) {
      if (j === 1 && random() > density) continue;
      const u = x + side*0.028, v = z + bank*(0.054+j*0.052);
      const w = 0.038 + 0.007*random(), h = 0.028 + random()*0.014;
      for (const a of [-1,1]) for (const b of [-1,1]) {
        put('stilt', 0x594131, u+a*0.016, 0.004, v+b*0.014, 0.003, 0.053, 0.003);
      }
      put('walkway', 0x936438, u, 0.027, v, w+0.006, 0.005, 0.044);
      put('house', walls[(i+6+j*2)%5], u, 0.029+h/2, v, w, h, 0.035);
      put('roof', roofs[(i+7+side+j)%5], u, 0.037+h, v, w*0.87, 0.018, 0.033, Math.PI/4);
      put('terrace', 0xfff0cf, u, 0.046+h, v, w*0.49, 0.002, 0.004);
    }
    if (i%2) {
      put('hull', 0x172d3d, x, 0.002, z, 0.034, 0.008, 0.011);
      put('terrace', 0xed9a32, x, 0.011, z, 0.036, 0.006, 0.016);
    }
  }
  for (let i=0; i<470*density; i++) {
    const x = (random()-0.5)*2.4, z = -0.2-random()*1.24;
    const y = height(x,z);
    if (y < 0.012 || abs(z-channel(x)) < 0.192) continue;
    const s = 0.017 + 0.036*random();
    put('crown', i%2 ? 0x236044 : 0x437e46, x, y+s*0.47, z, s, s*1.22, s);
  }
}

// The foot of the Kopet Dag breaks into overlapping alluvial fans.
// Keep the enclosure level, and carry the lower plain between the spurs
// into the marble city instead of cutting a flat shelf out of the range.
export function kopetDag(x, z, waves, ground) {
  const r=hypot(x,z);
  if(r<.135) return ground;
  const range=-z+.18*x+.045*waves;
  const crest=.298+.064*waves+.041*cos(26*x)+.031*sin(57*x+z*16);
  const cuts=.055*abs(sin(21*x-11*z+waves))+.023*abs(cos(63*x+z*17));
  const spur=(crest-cuts)*smoothstep(range,.15,.88);
  const valley=smoothstep(x+.036*waves,-.18,.101)*(1-smoothstep(-z,.49,1.015));
  const gullies=abs(sin(36*x+10*z+waves*2))+.38*abs(cos(94*x-47*z));
  const fan=.021+.013*waves+.016*gullies+.009*cos(24*x+z*14);
  const plain=.018+.005*waves+.003*cos(12*x+3*z)+.004*abs(z);
  const folds=lerp(max(fan,spur),plain,valley);
  return lerp(ground,folds,smoothstep(r,.136,.308));
}

export function nisaFoothills(put, height, random) {
  // Seat each road segment at both ends and rotate it along the grade.
  // A narrow irrigation channel and shelterbelt follow the lower road.
  function route(path,width,colour) {
    for(let i=1;i<path.length;i++) {
      const [u,v]=path[i-1],[x,z]=path[i];
      const n=Math.ceil(hypot(x-u,z-v)/.018);
      let a=u,b=v,h=height(u,v);
      for(let k=1;k<=n;k++) {
        const c=lerp(u,x,k/n),d=lerp(v,z,k/n),g=height(c,d);
        const l=hypot(c-a,d-b);
        put('terrace',colour,(a+c)/2,(h+g)/2-.001,(b+d)/2,hypot(l,g-h)+.001,.0035,width,
          Math.atan2(b-d,c-a),Math.atan2(g-h,l));
        a=c;b=d;h=g;
      }
    }
  }
  function poplar(x,z,size) {
    const y=height(x,z);
    put('trunk',0x674832,x,y+size*.22,z,size*.1,size*.51,size*.1);
    put('crown',random()>.5?0x617039:0x778547,x,y+size*.73,z,size*.23,size*.55,size*.23);
  }
  route([[0,.101],[.008,.141],[.064,.161],[.134,.144],[.183,.089],[.196,.02],[.165,-.096],
    [.168,-.154],[.22,-.212],[.268,-.255],[.268,-.463]],.009,0xd5b788);
  route([[-.045,-.306],[.17,-.285],[.268,-.327],[.7,-.327]],.014,0xb7a78b);
  route([[.066,-.194],[.117,-.231],[.199,-.245],[.287,-.294],[.621,-.294]],.005,0x758e76);
  route([[.044,-.442],[.704,-.442]],.012,0x9f917e);
  for(let j=0;j<33;j++) {
    const x=.287+j*.012;
    if(j%8!==2) poplar(x,-.283+.004*random(),.014+random()*.013);
    if(j%3===0) poplar(x,-.344,.023);
  }
  for(let j=0;j<13;j++) {
    const t=j/12;
    poplar(.113+.163*t,-.217-.059*t+.009*sin(4*t),.012+.012*random());
  }
  // Broken lines of gravel, tufts of wormwood and erosion terraces
  // extend from the feet of the excavated walls onto the plain.
  for(let i=0;i<24;i++) {
    const a=i*2.4, r=.146+random()*.129;
    for(let j=0;j<7;j++) {
      const x=sin(a)*r+.045*(random()-.5), z=cos(a)*r+.055*(random()-.5);
      if(hypot(x,z)<.128 || (x>-.023 && z>.085 && x<.205) || (x>.118&&z<-.12)) continue;
      const size=.002+random()*.007;
      put('rock',j%4===0?0x999154:j%3?0xb18c62:0xcdab75,x,height(x,z)-.0004,z,
        size*1.32,size*.61,size,a);
    }
  }
  // White marble ministries flank an axial garden. Staggered residential
  // wings carry down to each lot's lowest corner, including on the slope.
  function building(x,z,w,d,h,colour,dome=false) {
    const floor=height(x,z);
    let low=floor,high=floor;
    for(const a of [-1,1]) for(const b of [-1,1]) {
      const y=height(x+a*w/2,z+b*d/2);
      low=min(low,y); high=max(high,y);
    }
    if(high-low>.014||high>.064) return;
    const bottom=low-.003,top=high+h;
    put('block',colour,x,(bottom+top)/2,z,w,top-bottom,d);
    put('terrace',0xd4c3a3,x,top,z,w+.002,.0025,d+.002);
    if(dome) {
      put('bazaarDome',0xc49c48,x,top+.001,z,w*.32,w*.26,w*.32);
      put('turret',0xc49c48,x,top+w*.29,z,.0009,.013,.0009);
      for(let k=-2;k<=2;k++) put('terrace',0xefe0c3,x+k*w*.18,(top+bottom)/2,z+d*.51,.0027,top-bottom,.004);
    }
  }
  const marble=[0xd5cbb6,0xe4d9c4,0xc5baa6,0xbfb8ad];
  for(let row=0;row<4;row++) {
    for(let i=0;i<14;i++) {
      const x=.009+i*.053+(row%2)*.014;
      const z=[-.37,-.41,-.479,-.526][row]+random()*.007;
      if(abs(x-.268)<.041 || random()<.18) continue;
      const h=.015+.005*Math.floor(7*random());
      building(x,z,.024+random()*.017,.023,h,marble[(i+row)%4]);
      if(i%2===0) poplar(x+.024,z+.012,.019);
    }
  }
  building(.268,-.48,.051,.043,.047,0xe2d6c5,true);
  for(const s of [-1,1]) {
    building(.268+s*.03,-.483,.014,.038,.029,0xcdbda7);
    for(let i=0;i<6;i++) {
      const x=.268+s*.014,z=-.32-.022*i;
      poplar(x,z,.019);
      put('streetlight',0xe7b26a,x,height(x,z)+.008,z,.0017,.002,.0017);
      put('terrace',0x947d65,x,height(x,z)+.004,z,.0007,.008,.0007);
    }
  }
}

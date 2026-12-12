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
  const crest=.285+.049*waves+.034*cos(21*x-7*z)+.022*sin(37*x+z*16);
  const bedding=sin(91*x+69*z+1.1*waves)+.41*sin(147*x+72*z);
  const erosion=.009*bedding-.012*abs(sin(73*x-28*z+2*waves));
  const cuts=.055*abs(sin(21*x-11*z+waves))+.023*abs(cos(63*x+z*17));
  const spur=(crest-cuts+erosion)*smoothstep(range,.15,.88);
  const valley=smoothstep(x+.036*waves,-.18,.101)*(1-smoothstep(-z,.49,1.015));
  const gullies=abs(sin(36*x+10*z+waves*2))+.38*abs(cos(94*x-47*z));
  const fan=.021+.013*waves+.016*gullies+.009*cos(24*x+z*14)+.37*erosion;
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
      const n=Math.ceil(hypot(x-u,z-v)/.012);
      let a=u,b=v,h=height(u,v);
      for(let k=1;k<=n;k++) {
        const c=lerp(u,x,k/n),d=lerp(v,z,k/n),g=height(c,d);
        const l=hypot(c-a,d-b);
        put('terrace',colour,(a+c)/2,(h+g)/2-.001,(b+d)/2,hypot(l,g-h)+.0016,.0035,width,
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
  // Limestone outcrops follow the strike of the folded beds. Sink the
  // lower halves into the sampled hillside so each crag meets the slope.
  for(let fan=0;fan<14;fan++) {
    const x0=-.53+.081*fan,z0=-.41+.13*sin(1.37*fan)-.33*smoothstep(fan,5,9);
    for(let i=0;i<28;i++) {
      const x=x0+.031*sin(.53*i+fan)+.022*random();
      const z=z0+.012*i-.099+.013*random();
      const y=height(x,z);
      if(y<.055||hypot(x,z)<.203||(x>-.061&&z>-.58)) continue;
      const size=.008+.024*random();
      const colour=[0xbd946b,0xa07a57,0xd2ac7b,0xb98964][(i+fan)%4];
      put('rock',colour,x,y-size*.38,z,size*1.06,size*.84,size*.74,-.19+.32*sin(3*x-5*z),.17*cos(i));
    }
  }
  const ivory=0xefdfbe,gilt=0xd7a535,bronze=0x806849;
  const stone=[0xd7c8ac,0xe1d7c6,0xcabda5,0xc8beb1];
  function lamp(x,z) {
    const y=height(x,z);
    put('terrace',bronze,x,y+.007,z,.0011,.015,.0011);
    put('streetlight',0xffc267,x,y+.015,z,.0032,.0038,.0032);
    put('terrace',bronze,x,y+.017,z,.004,.001,.004);
  }
  // Low amber bollards trace the approach, with taller lights on the
  // boulevard in Ashgabat. The excavated rooms themselves stay unlit.
  for (let j=0;j<17;j++) {
    const a=-.73+j*.141, x=.012+.177*cos(a), z=.005+.149*sin(a);
    const y=height(x,z);
    put('terrace',bronze,x,y+.005,z,.0019,.01,.0019);
    put('streetlight',0xfcd180,x,y+.011,z,.002,.002,.002);
  }
  for(let j=0;j<22;j++)lamp(.019+.029*j,-.335);
  for(let j=0;j<9;j++)lamp(.056+.026*j,-.19-.017*j);
  // The city's ceremonial axis is offset from the ruins. Vary the
  // setbacks and keep the white colonnades and bronze roofs legible.
  function building(x,z,w,d,h,colour,order=0) {
    let low=height(x,z),high=low;
    for(const a of [-1,1]) for(const b of [-1,1]) {
      const y=height(x+a*w/2,z+b*d/2);
      low=min(low,y); high=max(high,y);
    }
    if(high-low>.014||high>.064) return;
    const bottom=low-.003,top=high+h,front=z+d*.5;
    put('terrace',0xb5a281,x,high,z,w+.005,2*(high-bottom)+.001,d+.004);
    put('block',colour,x,(bottom+top)/2,z,w,top-bottom,d);
    put('terrace',ivory,x,top,z,w+.003,.0025,d+.003);
    put('terrace',order===2?0x739289:0xb9ad95,x,top+.002,z,w-.004,.002,d-.003);
    if(order===0) {
      put('terrace',0xefe2c9,x,high+h*.52,z,w+.001,.0018,d+.002);
      if(h>.039) put('terrace',colour,x,top+.005,z,w*.56,.007,d*.62);
      return;
    }
    const rise=h*.72;
    put('terrace',ivory,x,high+rise,front+.002,w*.93,.003,.009);
    for(let k=-2;k<=2;k++) {
      put('turret',ivory,x+k*w*.18,high+rise*.5,front+.005,.00135,rise,.00135);
    }
    put('terrace',0x4e6866,x,high+rise*.41,front+.0006,.007,rise*.82,.0013);
    if(order===1) return;
    const r=w*.34,drum=top+.003;
    put('turret',ivory,x,drum+.005,z,r,.011,r);
    put('bazaarDome',order===3?gilt:0x5a9d98,x,drum+.01,z,r,r*.93,r);
    put('turret',gilt,x,drum+.01+r,z,.001,.012,.001);
    put('streetlight',0xffdc8c,x,drum+.016+r,z,.002,.002,.002);
    for(let j=0;j<10;j++) {
      const a=j*Math.PI*.2;
      put('terrace',j%3?bronze:0xe9b468,x+r*sin(a),drum+.005,z+r*cos(a),.002,.006,.0013,a);
    }
  }
  // Low villas and taller stepped towers behind the palace gardens.
  for(let row=0;row<3;row++) for(let i=0;i<13;i++) {
    const x=.023+i*.057+(row%2)*.016;
    const z=[-.423,-.49,-.543][row]+random()*.007;
    if(abs(x-.268)<(row===0?.1:.059) || random()<.2) continue;
    const h=.018+.006*Math.floor(6*random())+(row===2?.017:0);
    building(x,z,.028+random()*.016,.027,h,stone[(i+row)%4],(i+row)%4===0?1:0);
    poplar(x+.026,z+.012,.019);
  }
  building(.268,-.407,.069,.045,.059,0xeee1cb,3);
  for(const s of [-1,1]) {
    building(.268+s*.052,-.405,.034,.036,.034,0xe0d2bd,1);
    building(.268+s*.147,-.364,.049,.038,.039,0xeadcc0,2);
    for(const offset of [.095,.198,.257]) {
      building(.268+s*offset,-.364,.035,.032,.023,0xd9c9ad,1);
    }
    for(let i=0;i<8;i++) {
      const x=.268+s*.022,z=-.315-.009*i;
      poplar(x,z,.014+.006*random());
      if(i%2===0) lamp(x-s*.005,z);
    }
    for(let j=0;j<2;j++) {
      const x=.268+s*.047,z=-.357-.014*j;
      put('terrace',0x799249,x,height(x,z),z,.033,.003,.011);
      for(const a of [-1,1]) put('crown',0x5a7b3e,x+.012*a,height(x,z)+.003,z,.004,.004,.004);
    }
  }
  // Planted promenade and shallow reflecting pools beside the approach.
  for(let j=0;j<11;j++) {
    const x=.053+j*.048, z=-.313+.026*(1-smoothstep(x,.146,.273));
    if(abs(x-.268)<.02) continue;
    lamp(x,z);
    if(j<4) poplar(x-.012,z-.004,.021);
    else {
      put('terrace',ivory,x+.018,height(x+.018,z),z,.033,.002,.009);
      put('terrace',0x609599,x+.018,height(x+.018,z)+.001,z,.03,.001,.006);
    }
  }
}

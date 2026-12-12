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

// Broken folds at the Kopet Dag front beyond Old Nisa. Leave the level
// terrace of the archaeological site intact, including the gate approach.
export function kopetDag(x, z, waves, ground) {
  const r = hypot(x,z);
  const range = -z + 0.19*x + 0.067*waves;
  const crest = 0.35 + 0.075*waves + 0.046*cos(26*x) + 0.021*sin(57*x+z*16);
  const cuts = 0.062*abs(sin(21*x-11*z+waves)) + 0.022*abs(cos(63*x+z*17));
  const folds = (crest-cuts)*smoothstep(range,0.2,0.88);
  // Leave a valley beyond the historic enclosure for the modern city.
  const valley=smoothstep(x,.015,.145)*(1-smoothstep(-z,.59,.84))*smoothstep(-z,.13,.29);
  const piedmont = 0.033 + 0.044*abs(waves) + 0.029*sin(25*x+z*14);
  return lerp(ground, lerp(max(folds, piedmont),.024,valley), smoothstep(r,0.19,0.44));
}

export function nisaFoothills(put, height, random) {
  // Palace blocks and slender marble apartment buildings on the valley
  // floor. The skyline is recessed well behind the excavations.
  for(let i=0;i<105;i++) {
    const j=i%15, k=Math.floor(i/15);
    const x=.157+.036*j, z=-.372-.034*k;
    const ground=height(x,z);
    if (ground>.036 || j===6 || k===3) continue;
    const h=.012+.004*Math.floor(random()*7);
    const top=ground+h, wide=i%7===0, w=wide?.028:.019;
    put('block',i%2?0xe8e3dc:0xfff2dc,x,ground+h*.5-.002,z,w,h+.004,.019);
    put('terrace',0xfff9de,x,top,z,w+.002,.002,.021);
    if(wide){
      put('crown',i%2?0x368f86:0xdfaf4c,x,top+.002,z,.007,.006,.007);
      for (const a of [-1,1]) put('terrace',0xffedda,x+a*.0085,ground+h*.5,z+.010,.002,h,.002);
    }
  }
  for(let i=0;i<16;i++) {
    const x=.151+.029*i,z=-.474;
    put('streetlight',0xf6c472,x,height(x,z)+.003,z,.0015,.002,.0015);
  }
}

import { pedestrian } from './landmark-street-life.js';
import { whiteCity } from './landmark-harbour-districts.js';
export { whiteCityRelief } from './landmark-harbour-districts.js';

// Different street sections for the bazaar, the arcaded Spanish square,
// the Bulgarian Revival neighbourhoods and the Transylvanian old town.
const quarters = [
  [/white city of tel aviv/i,'whiteCity'],
  [/prado museum|plaza mayor.*madrid/i,'madrid'],
  [/skanderbeg square/i,'tirana'],
  [/baščaršija|sarajevo/i,'bascarsija'],
  [/sighișoara/i,'transylvania'],
  [/plovdiv roman/i,'plovdiv']
];
export const neighborhood = name => quarters.find(([pattern])=>pattern.test(name))?.[1];

const plans = {
  madrid: [[0x9b4133,0xb35643,0xbb6854,0xd99f71],0x39404c,5,.047],
  tirana: [[0xd69a39,0xde7051,0xf4dcaf,0x94a8b4],0x8a7769,5,.06],
  bascarsija: [[0xa67049,0xf1deb9,0xd3a478,0x8d593e],0x67483a,2,.037],
  transylvania:[[0xd99955,0xe8c158,0x799893,0xcd7360],0xa4472e,3,.04],
  plovdiv:[[0xacc5ce,0xad3d3a,0xe2b361,0xf1ddbc],0x924332,3,.047]
};
const {sin,cos,abs,PI,hypot}=Math;
export function neighborhoodStreets(plan,street) {
  if(plan==='whiteCity')return whiteCity(street);
  const {height,put,density,random}=street;
  const [walls,tiles,storeys,pitch]=plans[plan];
  const madrid=plan==='madrid', tirana=plan==='tirana', bazaar=plan==='bascarsija';
  const historic=plan==='transylvania' || plan==='plovdiv';
  const ivory=0xffedcc, wood=0x573521;
  function row(x,z,yaw,lot,far) {
    const c=cos(yaw),s=sin(yaw),w=pitch*.966,d=pitch*.83;
    const grade=height(x,z);
    const corners=[grade];
    for(const i of [-1,1])for(const j of [-1,1]) corners.push(height(x+i*w*c/2+j*d*s/2,z-i*w*s/2+j*d*c/2));
    const base=Math.min(...corners)-.004,floor=Math.max(...corners);
    if(floor-base>.033)return;
    const part=(kind,t,u,y,v,a,b,e,turn=0,roll=0)=>put(kind,t,x+c*u+s*v,y,z-s*u+c*v,a,b,e,turn+yaw,roll);
    const wall=walls[Math.floor(random()*walls.length)];
    const h=.011*(madrid?storeys:storeys+Math.floor(random()*2)-(lot%3===0?1:0));
    const top=floor+h, front=d/2;
    part('terrace',0xaf9882,0,(base+floor)/2,0,w+.002,floor-base+.001,d+.008);
    part('block',wall,0,floor+h/2,0,w,h,d);
    part('terrace',ivory,0,top,0,w+.001,.002,d+.003);
    if(tirana){
      part('terrace',tiles,0,top+.002,0,w*.96,.003,d*.95);
      part('block',0x62798b,0,top+.007,0,w*.64,.012,d*.53);
      for(let i=0;i<4;i++)part('terrace',ivory,(i-1.5)*w*.24,floor+h/2,front,.002,h,.005);
      if(far && lot%4===0) {
        for(let k=0;k<6;k++)part('block',k%2?0x96a8ab:0x667885,0,top+.011+k*.021,0,w*.65,.021,d*.76,k*.08);
      }
    } else if (bazaar) {
      part('roof',lot%4?tiles:0x634835,0,top+.006,0,w*.85,.015,d*.92,PI/4);
      part('terrace',wood,0,floor+.006,front,w,.012,.002);
      for(const k of [-1,1])part('terrace',0x9d683f,k*w*.46,floor+.006,front+.008,.002,.013,.002);
      part('terrace',lot%3?0xb15e39:0xce9e55,0,floor+.012,front+.004,.012,.0015,w,PI/2,.19);
      part('terrace',0xe7bb72,0,floor+.003,front+.004,w*.78,.006,.004);
      for(let j=-2;j<=2;j++)part('crown',j%2?0xec9722:0x902e24,j*.004,floor+.007,front+.004,.002,.002,.002);
    } else {
      const rise=madrid?.012:.022, run=d*.5+.002;
      for(const side of [-1,1])part('tiles',tiles,0,top+rise*.5,side*run*.5,hypot(run,rise),.002,w,PI/2,side*Math.atan2(rise,run));
      part('terrace',tiles,0,top+rise*.29,0,w*.96,rise*.64,d*.44);
      if(madrid){
        part('terrace',0x493832,0,floor+.007,front,w,.014,.001);
        for(const k of [-1,0,1])part('terrace',0xf1debd,k*w*.46,floor+.007,front+.004,.003,.014,.005);
        for(let k=0;k<3;k++){
          part('terrace',ivory,0,floor+.014+k*.012,front+.002,w,.0014,.006);
          part('terrace',0x272a36,0,floor+.018+k*.012,front+.005,w,.001,.001);
        }
        for(const k of [-1,1]) {
          part('terrace',tiles,k*.011,top+.007,.009,.008,.008,.009);
          part('terrace',ivory,k*.011,top+.007,.014,.004,.004,.001);
        }
      } else {
        part('block',wall,0,top-.009,front,w*1.03,.018,.009);
        for(const k of [-1,1])part('terrace',wood,k*w*.46,top-.009,front+.005,.002,.018,.002);
        part('terrace',wood,0,top-.019,front,w*1.04,.002,.013);
        part('terrace',wood,0,top+.001,front,w*1.12,.003,.014);
        part('terrace',ivory,.009,top+.016,-.006,.005,.015,.005);
      }
    }
  }
  for(let j=0;j<(density<.7?1:2);j++){
    const offset=.19+j*.091;
    const count=Math.floor((offset-.014)/pitch);
    for(const side of [-1,0,1])for(let i=-count;i<=count;i++){
      if(abs(i)===count && side!==0 || !i && side && !madrid)continue;
      const u=i*pitch, v=offset+(historic?.031*sin(15*u+j):bazaar?.009*sin(u*19):0);
      const yaw=-side*PI/2;
      row(side?side*v:u,side?u:-v,yaw+(historic?.17*cos(i*2):0),i+count,j>0);
    }
  }
  // Small pairs walking in, with a group gathered at the edge of the square.
  for (let i=0; i<14*density; i++) {
    const x=(random()-.5)*.207, z=.158+.083*random();
    pedestrian(put,height,x,z,i);
    if (i%3) pedestrian(put,height,x+.004,z+.001,i+2);
  }
  for (let i=0; i<7; i++) {
    const a=i*.64;
    pedestrian(put,height,.066+.008*sin(a),.162+.006*cos(a),i);
  }
  // A tree-lined pedestrian approach keeps the view towards the facade.
  for (const side of [-1,1]) for (let i=0;i<9;i++) {
    const x=side*(.137+.005*sin(i)),z=.088+i*.025,y=height(x,z);
    put('trunk',wood,x,y+.011,z,.002,.025,.002);
    put('leaves',i%2?0x55723a:0x759443,x,y+.025,z,.011,.015,.012);
    if(i%2){
      put('terrace',0x273444,x-side*.012,y+.011,z,.001,.023,.001);
      put('streetlight',ivory,x-side*.012,y+.023,z,.003,.004,.003);
    }
  }
}

// A ribbon of narrow plaster houses along the foot of the Bock promontory.
// Floor levels step independently as the road climbs away from the river.
export function alzetteQuays({height,put,random}) {
  const plaster=[0xffdfa1,0xeec38a,0xf9edd3,0xe69f7a,0xd5c5a0];
  for (const side of [-1,1]) for(let j=0;j<2;j++) for(let i=0;i<6;i++) {
    const x=side*(.133+i*.026), z=-.106+.112*j+.016*sin(13*x);
    const y=height(x,z), w=.025, d=.031;
    const top=y+.029+.009*Math.floor(random()*3);
    let base=y;
    for (const a of [-1,1]) for (const b of [-1,1]) base=Math.min(base,height(x+a*w/2,z+b*d/2));
    put('terrace',plaster[(i+j)%5],x,(top+base)/2-.001,z,w,top-base+.002,d);
    put('roof',i%2?0x344354:0x54606a,x,top+.004,z,.020,.016,.024,PI/4);
    put('terrace',0x8d674e,x+.006,top+.011,z-.003,.003,.013,.003);
    for(let k=-1;k<=1;k++) for(let f=0;f<3;f++) {
      const t=top-.006-f*.009;
      put((i+f+k)%4?'terrace':'streetlight',0x4b5162,x+k*.007,t,z+.0157,.0038,.0055,.0008);
      put('terrace',0xffe5b8,x+k*.007,t-.003,z+.016,.005,.0008,.001);
    }
  }
}

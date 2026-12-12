import { parisCorners } from './landmark-paris-corners.js';
import { cuts, avenue, crossStreet, etoileCenter } from './landmark-paris-quarters.js';

// Keep the scale cues in the public gardens consistent with the tower.
// Visitors are around two millimetres in world space, in groups and
// queues rather than scattered independently over the lawn.
export function champDeMars(street) {
  const {put, height, density, random} = street;
  parisCorners(street,cuts,avenue,crossStreet);
  etoile(put,height);
  const coats=[0x6f937f,0x983823,0x303341,0xd6b99d,0x495478,0x92999c,0x36465c,0x983b3d];
  const leaves=[0x415c2d,0x556f2d,0x708033,0x34502b,0x6f7733,0x435f37,0x7e8749];
  const pick=list=>list[Math.floor(random()*list.length)];
  function visitor(x,z) {
    const y=height(x,z), size=0.89+random()*.27;
    put('terrace',0x333244,x,y+.00048*size,z,.00047,.001*size,.0004);
    put('terrace',pick(coats),x,y+.00131*size,z,.00068,.00092*size,.00049,random()*3);
    put('crown',random()>.5?0x563f2d:0xab7d52,x,y+.00198*size,z,.00028,.0003,.00028);
  }
  for(let i=0;i<86*density;i++){
    const u=(random()-.5)*.199,v=(random()-.5)*.21;
    if (Math.abs(Math.abs(u)-.056)<.023 && Math.abs(Math.abs(v)-.056)<.024) continue;
    for(let j=0;j<1+random()*4;j++) visitor(u+j*.00185,v+.004*random());
  }
  for(const side of [-1,1]){
    for(let i=0;i<26*density;i++) visitor(side*(.038+random()*.0018),.022+i*.00176);
    for(let i=0;i<15;i++){
      const z=(i-7)*.0125;
      put('terrace',0x463b30,side*.092,height(side*.092,z)+.0017,z,.00057,.0035,.00057);
      put('terrace',0x625445,side*.092,height(side*.092,z)+.003,z,.00049,.0005,.0126);
    }
    // Pollarded trees frame the gravel esplanade and leave the diagonal
    // paths and central lawn open. More mature crowns at the park edge.
    for(let j=0;j<5;j++) for(let i=-9;i<=22;i++){
      const z=i*.019+.006*random();
      const x=side*(.103+j*.019+.006*random());
      if(j===2 || (Math.abs(z)<.014) || (z<-.107 && side<0) || Math.abs(z-.157)<.008) continue;
      if(density<.7 && (j===1 || j===4))continue;
      const y=height(x,z), h=(.015+.012*random())*(j<2?.8:1);
      put('trunk',0x65513c,x,y+h*.31,z,.0015,h*.71,.0015);
      put('crown',pick(leaves),x,y+h*.91,z,.010+random()*.005,h*.58,.011+random()*.004);
      if (i%3===0&&j===0) {
        const u=x-side*.009;
        put('terrace',0x777465,u,y+.0007,z,.002,.0014,.008);
        for(let k=0;k<3;k++)visitor(u-side*.003,z+.003*k);
      }
    }
  }
  // A fountain cascade leading to the twin curved wings across the Seine.
  for(let i=0;i<4;i++){
    const z=-.491-.035*i;
    put('terrace',0xccbba4,0,height(0,z)+.002,z,.071,.006,.038);
    put('terrace',0x4c939b,0,height(0,z)+.005,z,.063,.0012,.031);
    for (const s of [-1,1]) {
      put('turret',0xcde6db,s*.021,height(0,z)+.009,z,.0017,.009,.0017);
    }
  }
  for(const side of [-1,1]) {
    for(let i=0;i<11;i++){
      const t=i/10, a=t*.84;
      const x=side*(.061+.222*Math.sin(a)), z=-.66+.222*(1-Math.cos(a));
      const top= i===0?.077:.055;
      put('terrace',0xd2bd98,x,top*.44,z,.023,top*1.12,.042,-side*a);
      put('terrace',0xbcb4a7,x,top+.001,z,.022,.003,.044,-side*a);
      for(const u of [-.007,0,.007]) {
        put('terrace',0x655c50,x+u*Math.cos(a)-side*.021*Math.sin(a),top-.019,z+.021*Math.cos(a)+u*side*Math.sin(a),.0035,.027,.002,-side*a);
      }
    }
  }
  // A sequence of church roofs, lanterns and paired spires breaks the
  // silhouette of the distant limestone streets.
  for(const [x,z,h] of [[-1.14,-.68,.134],[-.89,-.94,.149],[-.105,-1.09,.125],[.82,-.74,.124],[.7,.95,.138],[-.76,.63,.156]]) {
    const y=height(x,z);
    put('block',0xc7b59c,x,y+h*.27,z,.082,h*.57,.071);
    put('turret',0xe5d6b4,x,y+h*.57,z,.028,h*.18,.028);
    put('bazaarDome',x<-.94?0xbe994a:0x4f6772,x,y+h*.66,z,.032,h*.28,.032);
    put('turret',0xc5b18b,x,y+h*.99,z,.005,h*.13,.005);
    put('pine',0x4b535a,x,y+h*1.11,z,.006,h*.14,.006);
  }
}

// Beyond Chaillot the avenue meets a broad roundabout at the Arc.
// Keep radial paths open and carry the allées to the edge of the view.
function etoile(put,height) {
  const {PI,sin,cos}=Math;
  const {x,z}=etoileCenter, base=height(x,z);
  const stone=0xd8be94,pale=0xffedca,bronze=0x555544;
  put('turret',0x9e958a,x,base-.006,z,.116,.014,.116);
  put('turret',stone,x,base+.002,z,.092,.004,.092);
  const slab=(u,v,y,w,d,h,c)=>put('terrace',c,x+u,base+y+h/2,z+v,w,h,d);
  for(const s of [-1,1])for(const t of [-1,1]){
    slab(s*.025,t*.014,.003,.021,.019,.055,stone);
    slab(s*.025,t*.014,.005,.023,.021,.006,bronze);
    slab(s*.025,t*.014,.035,.023,.021,.002,pale);
    for(let j=0;j<4;j++)
      slab(s*(.025-.0015*j),t*.014,.039+.004*j,.021+.003*j,.019,.0043,stone);
    put('rock',0xb89e7a,x+.024*s,base+.025,z+.024*t,.007,.011,.004);
    put('streetlight',0xffd18b,x+.012*s,base+.006,z+.028*t,.002,.003,.002);
  }
  slab(0,0,.054,.071,.047,.012,stone);
  slab(0,0,.066,.076,.052,.003,pale);
  slab(0,0,.069,.071,.048,.009,stone);
  slab(0,0,.078,.074,.05,.002,pale);
  for(let i=0;i<12;i++){
    const a=i*PI/6;
    for(const side of [-1,1]) for(let j=0;j<6;j++){
      const r=.115+j*.025,u=x+r*cos(a)-side*.016*sin(a),v=z+r*sin(a)+side*.016*cos(a);
      const y=height(u,v);
      put('trunk',0x604638,u,y+.01,v,.002,.024,.002);
      put('crown',j%3===0?0x62843b:0x416036,u,y+.021,v,.009,.013,.01);
    }
    const u=x+.102*cos(a),v=z+.102*sin(a);
    put('terrace',i%3?0x364456:0xcf5242,u,base+.005,v,.005,.004,.011,-a);
  }
}

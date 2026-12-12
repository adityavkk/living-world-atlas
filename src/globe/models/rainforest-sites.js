import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Vector3 } from 'three';
import { addCyl, addTorus, attachMesh } from './primitives.js';
import { resolveMaterial } from './materials.js';
import { forestTerrain } from './forest-terrain.js';
import { terrainStrips } from './nature-relief.js';

const { sin, cos, PI, hypot } = Math;
const sides = [-1,1];
const white = 'whitewash', timber = 'woodDark', ink = 'furInk';

// Keep the surveyed branch forks but change the habit of the tree.
// The frond axis runs outwards in plan. The tips roll down from the rib.
function fronds(palm,hi) {
  const points=[];
  function face(a,b,c) {
    points.push(...a,...b,...c,...a,...c,...b);
  }
  const n=hi?8:5;
  for(let i=0;i<n;i++) {
    const a=2*PI*i/n;
    const reach=.93+.18*sin(i*4);
    const tip=(t,s)=>[
      reach*cos(a)*t-sin(a)*s,
      (palm?2.4:1.4)*t*(.84-t)+.32*t*sin(i*2.39)-Math.abs(s)*.45,
      reach*sin(a)*t+cos(a)*s
    ];
    const segments=hi?7:4;
    for(let j=0;j<segments;j++) {
      const t=j/segments,u=(j+1)/segments;
      const span=(palm?.19:.26)*(.12+sin(PI*(t+u)/2)**.7);
      for(const s of sides) {
        const root=tip(t,0), end=tip(u,0);
        const edge=tip(t+.048,s*span), next=tip(u,s*span*.58);
        face(root,edge,end);
        face(edge,next,end);
      }
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(points,3));
  geo.computeVertexNormals();
  return geo;
}

function crownShape(hi) {
  const points=[];
  const n=hi?20:10;
  const rings=[[.03,-.77],[.78,-.55],[1,-.08],[.86,.42],[.52,.78],[.02,.87]];
  function point(i,j) {
    const [r,h]=rings[j],a=2*PI*i/n;
    const reach=r*(1+.14*cos(3*a+.4*j)+.14*sin(7*a+.14*j));
    return [reach*cos(a),h+.18*r*sin(a*4+.8*j),reach*sin(a)];
  }
  for(let i=0;i<n;i++)for(let j=1;j<rings.length;j++) {
    const a=point(i,j-1), b=point(i+1,j-1), c=point(i,j), d=point(i+1,j);
    points.push(...a,...c,...b,...b,...c,...d);
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(points,3));
  geo.computeVertexNormals();
  return geo;
}

function canopy(ctx,kind) {
  const river=kind==='raffia',cloud=kind==='fern',rock=kind==='silkCotton';
  const colors={
    raffia:['olive','emeraldLt','cactusGreen'],fern:['forestDark','cactusGreen','emerald'],
    silkCotton:['forestDark','olive','olive'],shorea:['emerald','forestDark','emeraldLt'],
    grove:['cactusGreen','emerald','olive']
  };
  const bark=river?'woodWarm':cloud?'cedarHollow':rock?'cedarHeart':kind==='shorea'?'agedCedar':timber;
  let i=0;
  for(const m of [...ctx.group.children]) {
    if(m.material.name==='woodWarm' && m.geometry.type==='CylinderGeometry') {
      m.material=resolveMaterial(ctx,bark).mat;
      if(cloud || river)m.scale.x=m.scale.z=.71;
    }
    if(m.geometry.type!=='BufferGeometry' || m.position.y<.024 ||
        !['forestDark','olive','emerald','emeraldLt'].includes(m.material.name))continue;
    const {x,y,z}=m.position;
    const w=m.scale.x, color=colors[kind][i++%3];
    ctx.group.remove(m);
    if(river || cloud) {
      const r=w*(river?1.44:1.14);
      attachMesh(ctx,'fronds_'+kind+ctx.hi,()=>fronds(river,ctx.hi),
        color,x,y,z,0,m.rotation.y,0,r,r,r);
    } else {
      const tall=kind==='shorea';
      const r=Math.min(w*(rock?1.47:tall?.8:1.06),(.155-hypot(x,z))*.78);
      attachMesh(ctx,'groveCrown_'+ctx.hi,()=>crownShape(ctx.hi),color,x,y,z,0,m.rotation.y,0,
        r,w*(rock?.41:tall?1.02:.69),r*.94);
    }
  }
}

function understoryFans(ctx,x,z,y,size,mat='emeraldLt') {
  attachMesh(ctx,'fronds_fern'+ctx.hi,()=>fronds(false,ctx.hi),
    mat,x*.001,y*.001,z*.001,0,x*.16,0,size*.001,size*.001,size*.001);
}

// As in forestTerrain, plan positions come first, then height, in thousandths.
// Build both sides of the pleats so palm crowns work from beneath the canopy.
function fanLeaf(n) {
  const vertices = [];
  function point(i,t) {
    const a = (i/n-.5)*2.45;
    const r = t*(1+.072*sin(i*2.3));
    return [r*cos(a), .62*r-.67*r*r + (i%2 ? .054 : -.054)*t, r*sin(a)*.9];
  }
  function triangle(a,b,c) {
    vertices.push(...a,...b,...c,...a,...c,...b);
  }
  for(let i=0;i<n;i++) {
    const a=point(i,.65), b=point(i+1,.65);
    triangle([0,0,0],a,b);
    triangle(a,b,point(i+.47,1));
  }
  const g = new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(vertices,3));
  g.computeVertexNormals();
  return g;
}

function praslin(ctx,{truss,oval,rock,path}) {
  // Add upright fans to the original palms, retaining their arching,
  // low fronds, fruit and the clear flight path between the two rows.
  const palms = ctx.group.children.filter(m=>m.geometry.type==='CylinderGeometry' && m.rotation.x!==0);
  for(const palm of palms) {
    const crown = [palm.position.x*1000-5.5,palm.position.z*1000+9.6,palm.position.y*1000+68];
    const [x,z,y] = crown;
    const n=ctx.hi?18:10;
    for(let i=0;i<5;i++) {
      const a=i*2*PI/5+x*.12, r=15+3*sin(a);
      const u=x+cos(a)*r, v=z-sin(a)*r, h=y+12+i%3*5;
      truss(crown,[u,v,h],2,1.8,'olive');
      const size=(24+5*cos(a))*.001;
      attachMesh(ctx,'cocoFan_'+n,()=>fanLeaf(n),['emeraldLt','olive','emerald'][i%3],
        u*.001,h*.001,v*.001,0,a,.47+.31*(i%3),size,size,size);
    }
    for(const s of sides) {
      oval(x+s*4,z+5,y-7,5,5,8,'cocoaHill');
      oval(x+s*4,z+6,y-11,5,4,5,'woodWarm');
    }
  }
  path([[-4,128],[14,83],[-8,47],[-28,29],[-16,-33]],'cocoaHillLt',11);
  for(const [x,z] of [[-84,44],[69,40],[-32,92],[15,-72]]) {
    rock(x,z,15,21,17,17,'granite');
    rock(x+9,z+11,13,13,12,11,'graniteLt');
  }
}

function oboFalls(ctx,oval,rock) {
  const face=terrainStrips(ctx,'obo-lava');
  const flow=terrainStrips(ctx,'obo-water');
  // One sheet follows the stream over three ledges. Spread the jet at
  // each landing and let the next lip draw it in again.
  const section=[
    [3,-19,91,6],[6,-2,91,9],[7,3,90,10],[8,6,86,10],[9,9,78,9],
    [10,12,62,9],[10,13,61,14],[10,18,61,14],[8,22,60,12],[7,25,57,12],
    [5,28,51,11],[4,30,41,11],[4,31,40,16],[4,39,40,15],[5,43,39,13],
    [6,46,36,12],[7,49,29,12],[8,52,16,13],[8,55,15,16],[8,59,14,17]
  ];
  let bed,water;
  for(const [i,[x,z,y,w]] of section.entries()) {
    const row=[[-39,-4,-9],[-29,3,-4],[-w-4,0,-2],[-w,-2,-3],
      [w,-2,-3],[w+4,0,-2],[31,3,-4],[39,-4,-9]]
      .map(([dx,dy,dz])=>[(x+dx)*.001,(y+dy)*.001,(z+dz)*.001]);
    face.join(bed,row,['basalt','granite','basalt','basalt','granite','basalt','granite'],true);
    bed=row;
    const current=[-1,-.9,-.58,-.46,-.21,.12,.25,.64,.79,1].map((t,j)=>{
      const ripple=sin(i*.69+j*2.34);
      return [(x+t*w+.45*ripple)*.001,(y+.45*ripple)*.001,(z+.55*ripple)*.001];
    });
    flow.join(water,current,['waterFoam','saltMirror','waterFoam','saltMirror',
      'iceBlue','waterFoam','saltMirror','waterFoam','iceBlue'],true);
    water=current;
  }
  face.finish();
  flow.finish();
  for(const [x,z,y,w] of [[8,-15,50,35],[10,1,34,37],[4,21,23,33]]) {
    rock(x,z,y,w,18,y-6,'basalt');
    for(const s of sides) {
      rock(x+s*29,z+9,y,14,16,y-3,'granite');
      rock(x+s*28,z+7,y*1.86,13,14,6,'forestDark');
    }
  }
  oval(8,69,11,46,32,4,'sandLight');
  oval(8,69,13,43,29,4,'turquoise');
  for(const [x,z,y] of [[10,14,62],[4,33,41],[8,56,17]]) {
    for(let j=-3;j<=3;j++) {
      oval(x+j*4,z+sin(j*5)*1.7,y,4.2,2.7,1.25,'waterFoam');
      if(ctx.hi) for(const s of sides) {
        const h=2.7+2*sin(j*9+s*y);
        oval(x+j*4.7,z+2+s*1.7,y+h,.59,.58,.92,'waterFoam');
      }
    }
  }
  for(const s of sides) for(let i=0;i<4;i++) {
    rock(8+s*(40-1.3*i*i),57+i*10,13,7+i,8,9-i,'granite');
  }
}

function obo(ctx,{ridge,truss,oval,rock}) {
  canopy(ctx,'fern');
  for(const [x,z,h] of [[-99,11,54],[95,14,36],[73,66,28],[-69,75,24],[-102,47,27]]) {
    truss([x,z,11],[x+4,z,h],2.5,2.8,'cedarHeart');
    understoryFans(ctx,x+4,z,h,17+h*.16,'cactusGreen');
  }
  ridge('rolling',44,-57,54,123,'forestDark','emerald');
  ridge('tropical',-77,-38,35,99,'olive','forestDark');
  oboFalls(ctx,oval,rock);
  // Giant begonias beside the spray, branching into paired pink flowers.
  for(const [x,z,h] of [[-81,48,43],[-58,66,58],[61,54,49],[81,26,38]]) {
    const tip=[x+6,z,h+12];
    truss([x,z,11],tip,3,3,'cocoaHillLt');
    for(let j=0;j<5;j++) {
      const a=x+j*2.4,y=18+j*h*.16, u=x+sin(a)*13,v=z+cos(a)*11;
      truss([x+j,z,y],[u,v,y+6],1.6,1.6,'olive');
      oval(u,v,y+6,10,15,3,j%2?'emerald':'olive',a).rotation.x=.36;
      if (!ctx.hi && j>1) continue;
      const head=[x+6+sin(a)*9,z+cos(a)*9,h+16+j%2*4];
      truss(tip,head,1,1,'olive');
      for(const s of sides)oval(head[0]+s*2.6,head[1],head[2],3,2,4,'cherryBlossom');
      oval(head[0],head[1]+2,head[2],1.8,2,1.8,'gold');
    }
    rock(x-11,z+9,12,12,10,9,'basalt');
  }
}

function principe(ctx,{ridge,slab,roof,truss,rock,oval}) {
  ridge('tropical',43,-70,44,108,'granite','emeraldLt');
  // Raised cacao estate gallery inland from the eclipse marker.
  const x=42,z=6;
  slab(x,z,11,69,30,8,'graniteLt');
  slab(x,z-4,19,63,21,21,'marbleWarm');
  slab(x,z,28,67,31,2,'whitewash');
  roof(x,z,40,76,38,15,'terracottaDk');
  slab(x,z,54,78,2,2,'terracotta');
  for(let j=-3;j<=3;j++) {
    const u=x+j*9.6;
    for(const y of [19,30]) {
      slab(u,z+7,y,5.6,1.3,8,j?'forestDark':timber);
      slab(u,z+14,y,1.5,1.5,10,white);
    }
    if(ctx.hi) slab(u,z+14,30,1.3,1.3,5,timber);
  }
  slab(x,z+14,34,65,1,1.5,timber);
  for(const s of sides) {
    truss([x+s*35,z-18,40],[x+s*35,z,55],2,2,white);
    truss([x+s*35,z,55],[x+s*35,z+18,40],2,2,white);
  }
  for(let i=0;i<5;i++)slab(39,23+i*3,11,13,3,8-i*1.45,'limestone');
  slab(67,22.7,19,11,2,13,'ironBronze');
  addTorus(ctx,.0037,.00064,5,14,'museumBrass',.067,.026,.024);
  for (const [u,v] of [[-93,14],[-80,18],[91,45]]) {
    rock(u,v,13,13,11,14,'basalt');
    oval(u,v,24,8,7,4,'olive');
  }
}

function tiwai(ctx,{oval,truss,rock}) {
  canopy(ctx,'raffia');
  // Dense sheaves of fibrous roots just above the river margin.
  for(const [x,z,h] of [[-46,-32,127],[40,-27,93]]) {
    for(let i=0;i<9;i++) {
      const a=i*2.4;
      const p=t=>[x+cos(a)*t,z+sin(a)*t,11+h*.24*(1-(t/17)**1.8)];
      truss(p(0),p(11),2.8,3,timber);
      truss(p(11),p(17),2,2,'woodWarm');
    }
    understoryFans(ctx,x,z,12+h*.48,21,'olive');
  }
  // Only the shoulder, muzzle and crown of the pygmy hippo break the
  // surface. Centre it on the front bend of the Moa in both water LODs.
  const hide='furSlate';
  oval(-13,73,13,22,11,12,hide,-.12);
  oval(5,76,19,12,9,10,hide);
  oval(14,81,18,9,8,6,'furAsh');
  for(const s of sides) {
    oval(1,76+s*6.6,27,2.5,2.4,3.5,hide);
    oval(9,76+s*6.4,24,2,2.1,2.3,hide);
    oval(10,76+s*7.5,25,1.1,1.1,1.1,ink);
    oval(19,81+s*3.5,22,1.5,1.3,1.3,'furSable');
  }
  for(const [x,z] of [[-51,18],[-35,34],[30,33],[58,7],[-77,-13]]) {
    rock(x,z,12,11,9,6,'granite');
    for(let j=-3;j<=3;j++) {
      const tip=[x+j*3,z+5*sin(j),31+5*sin(j+x)];
      truss([x+j,z,10],tip,1.7,2.2,j%2?'olive':'emeraldLt');
      if(ctx.hi && j%2)oval(...tip,1.4,1.4,3,'woodWarm');
    }
  }
}

function tacugama(ctx,{round,truss,slab,rock}) {
  canopy(ctx,'grove');
  // The log top is at 57. Scale all joints around the feet, keeping
  // both hands over the boards on either side of the log.
  for(const m of ctx.group.children)if(m.material.name.startsWith('fur')) {
    m.position.set(.006+(m.position.x-.006)*.62,.058+(m.position.y-.055)*.62,
      .039+(m.position.z-.037)*.62);
    m.scale.multiplyScalar(.62);
  }
  for(let j=-2;j<=2;j++)slab(6,39+4.8*j,55,49,4.7,3,j%2?'agedCedar':'woodWarm');
  for(const s of sides) {
    truss([46*s,39,27],[22*s,39,54],4,4,timber);
    for(const [x,z,h] of [[85,62,21],[67,74,18],[43,81,13],[101,29,22]]) {
      round(x*s,z,10,1.5,h-9,'woodWarm',2);
      understoryFans(ctx,x*s,z,h,h*.87,s<0?'olive':'emerald');
    }
  }
  const cord='sandLight';
  function rope(a,b,sag) {
    const n=ctx.hi?12:5;
    let last=a;
    for(let j=1;j<=n;j++) {
      const t=j/n;
      const point=a.map((v,i)=>v+(b[i]-v)*t);
      point[2]-=4*sag*t*(1-t);
      truss(last,point,1.8,1.8,cord);
      last=point;
    }
  }
  // Climbing poles extend the log on which the rescued chimp is seated.
  for(const [x,z,h,s] of [[-78,13,104,-1],[79,16,126,1]]) {
    for(const dx of [-11,11]) for(const dz of [-9,9]) {
      round(x+dx,z+dz,11,2.8,h-20,timber,3.3);
      truss([x+dx,z+dz,h-12],[x-dx,z+dz,h-48],2.4,3,'woodWarm');
    }
    round(x,z,11,4,h-11,'woodWarm',5);
    for(let j=-3;j<=3;j++)slab(x+5*j,z,h-16,4.9,29,4,j%2?'woodWarm':'agedCedar');
    rope([x,z,h],[s*46,39,76],13);
    for(const dx of [-7,7])truss([x+dx,z+12,h-13],[x+dx,z+39,12],2,2,cord);
    for(let j=1;j<=7;j++) {
      const t=j/8;
      slab(x,z+12+27*t,h-14-(h-25)*t,18,3,3,'woodWarm');
    }
  }
  rope([-78,13,104],[79,16,126],17);
  truss([46,39,62],[76,60,62],4,4,timber);
  truss([76,60,62],[76,60,43],1.7,1.7,cord);
  addTorus(ctx,.011,.003,8,18,'pitchTar',.076,.033,.06,0,-.32);
  for(const s of sides)rock(49*s,71,14,14,11,8,'granite');
}

function gola(ctx,{rock,oval,truss}) {
  canopy(ctx,'silkCotton');
  // Draped lianas loop from the emergent tree's spreading scaffold.
  for(const s of sides) {
    const point=t=>[-35+s*(9+24*t+8*sin(8*t)),10+14*sin(t*PI),177-93*sin(t*PI)+6*t];
    truss([-35,5,160],point(1),6,6,'cedarHeart');
    const n=ctx.hi?19:9;
    for(let i=1;i<=n;i++)truss(point((i-1)/n),point(i/n),1.8,1.8,'olive');
  }
  for(let i=0;i<6;i++) {
    const a=2.4*i;
    const at=(w,y)=>[-35+w*cos(a),5+w*sin(a),y];
    truss(at(7,78),at(19,29),8,8,'cedarHeart');
    truss(at(19,29),at(44,12),6,6,'cedarHollow');
    understoryFans(ctx,...at(37,14),14,'olive');
  }
  // A sheltered nesting ledge with mud cups attached below the lip.
  rock(53,29,42,40,25,43,'granite');
  rock(52,40,71,45,32,21,'basalt');
  rock(57,39,84,38,32,11,'forestDark');
  rock(83,51,24,24,18,20,'graniteLt');
  for(const x of [35,56]) {
    oval(x,55,52,10,9,8,'cocoaHillLt');
    oval(x,57,57,8,7,3,timber);
  }
  rock(20,67,17,20,14,11,'granite');
  // White-necked rockfowl have long tails, lemon-yellow bare heads
  // and dark discs behind the eyes.
  const bird=(x,z,y,s)=>{
    for(const k of sides) {
      truss([x,z+k*3,y+10],[x-2,z+k*3,y],1.4,1.3,'furAsh');
      oval(x+s*5,z+k*4,y+13,5,2,8,'furCream');
    }
    oval(x,z,y+12,10,6,7,'furSlate');
    oval(x+s*7,z,y+18,5,5,7,'furCream');
    oval(x+s*9,z,y+24,5,5,5,'gold');
    truss([x+s*12,z,y+24],[x+s*20,z,y+22],2.3,2.5,ink);
    truss([x-s*4,z,y+12],[x-s*24,z,y+7],3,5,'furSlate');
    for(const k of sides) {
      oval(x+s*7,z+k*4,y+24,2.5,1.6,3,ink);
      oval(x+s*11,z+k*4,y+24,1.1,1.1,1.1,ink);
    }
  };
  bird(20,71,26,-1);
  bird(79,62,39,1);
}

function botanic(ctx,{slab,round,oval,truss}) {
  // The octagonal bandstand wraps the existing stage and its four
  // inner supports. The upper roof encloses the original pitched rafters.
  const ring=(r,t,y,h,mat)=>addCyl(ctx,t*.001,r*.001,h*.001,8,mat,0,y*.001,.013,0,PI/8);
  ring(52,52,11,6,'graniteLt');
  ring(51,51,17,3,white);
  ring(62,62,59,3,white);
  ring(62,49,62,18,'marbleWarm');
  ring(49,4,80,23,white);
  round(0,13,103,2,11,white,3);
  oval(0,13,114,3,3,4,white);
  for(let i=0;i<8;i++) {
    const angle=i*PI/4;
    const point=(r,y,w=0)=>[sin(angle)*r+cos(angle)*w,13+cos(angle)*r-sin(angle)*w,y];
    const [x,z]=point(43,0,-17.8);
    round(x,z,20,1.9,39,white);
    round(x,z,20,3.1,5,'marbleWarm');
    round(x,z,55,3.1,4,white,2);
    truss(point(57,62,-23.6),point(45,80,-18.6),1.6,1.6,white);
    truss(point(45,80,-18.6),point(3,103,-1.2),1.6,1.6,white);
    for (const s of sides) truss(point(43,43,17*s),point(43,57,3*s),2,2,white);
    if(i===0||i===4)continue;
    for(const y of [22,34]) truss(point(43,y,-18),point(43,y,18),2,2,white);
    if(ctx.hi) for(let j=-2;j<=2;j++) for(const s of sides) {
      truss(point(43,22,j*7-3.5*s),point(43,34,j*7+3.5*s),1.25,1.25,white);
    }
  }
  for(let i=0;i<4;i++)slab(0,61+i*4,11,32,4,9-i*2,'limestone');
  // An orchid arch on the outer approach. Leave the central lawn open.
  for (const x of [-92,92]) {
    for(const s of sides)round(x+s*16,42,11,1.8,28,'forestDark');
    addTorus(ctx,.016,.0019,5,16,'forestDark',x*.001,.039,.042,0,0,0,PI);
    for(let i=0;i<=10;i++) {
      const a=i*PI/10,u=x+16*cos(a),y=39+16*sin(a);
      oval(u,42,y,5,5,5,i%2?'emerald':'olive');
      for(const s of sides) {
        oval(u+s*1.6,46,y+1,2.4,1.8,3.2,i%3?'violetBloom':'cherryBlossom');
      }
      if(ctx.hi)oval(u,48,y,1,1,1.3,'gold');
    }
  }
}

function summitTrail(ctx,truss) {
  // Resurface the three straight sections in the original survey as a
  // continuous graded trail with an apron under the bottom tread.
  const old=ctx.group.children.filter(m=>m.material.name==='adobe' && m.geometry.type==='BoxGeometry');
  for(const mesh of old)ctx.group.remove(mesh);
  const path=terrainStrips(ctx,'bukit-approach');
  const walk=new CatmullRomCurve3([[-46,119],[-40,97],[-12,78],[8,58],
    [-14,46],[-29,41],[-34,29],[-35,25]].map(([x,z])=>new Vector3(x,0,z)));
  let last;
  const steps=ctx.hi?54:27;
  for(let i=0;i<=steps;i++) {
    const t=i/steps, p=walk.getPoint(t), d=walk.getTangent(t);
    const w=6.8+2.7*t+.55*sin(34*t);
    const row=[[-1.16,11],[-.87,13.7],[.86,13.7],[1.16,11]].map(([s,y])=>
      [(p.x-s*w*d.z)*.001,y*.001,(p.z+s*w*d.x)*.001]);
    path.join(last,row,['cocoaHillLt','adobe','cocoaHillLt']);
    last=row;
  }
  path.finish();
  // Short timber returns at the landing. Both posts are sunk into
  // the forest floor and each rope joins the first stair upright.
  for(const s of sides) {
    const x=-31+10*s,z=40-4*s;
    truss([x,z,10],[x,z,26],2.4,2.4,timber);
    truss([x,z,25],[-34+s*10,29,27],1.6,1.6,'marbleWarm');
  }
}

function bukitTimah(ctx,{truss,slab,rock,oval}) {
  canopy(ctx,'shorea');
  // Epiphytic ferns clasp the grey dipterocarp bole without obscuring
  // the colugo on its sunlit side.
  for(const [x,z,y] of [[43,7,116],[65,10,69],[54,11,139],[-75,-6,63]]) {
    understoryFans(ctx,x,z,y,17,'emeraldLt');
  }
  for(const [x,z] of [[52,44],[97,3],[-74,45],[26,73],[-83,28]])
    understoryFans(ctx,x,z,12,19,'emerald');
  summitTrail(ctx,truss);
  // A flight of timber-edged steps climbs from the last turn of the
  // existing trail to the summit boulder. Follow the curve of the ridge.
  const run=[[-34,29,14],[-40,6,44],[-38,-12,78],[-29,-30,107],[-24,-46,115]];
  for(let i=1;i<run.length;i++) {
    const [x,z,y]=run[i-1], [u,v,h]=run[i];
    const n=Math.ceil((h-y)/(ctx.hi?4:7));
    const yaw=Math.atan2(x-u,z-v),d=hypot(u-x,v-z)/n;
    for(let j=0;j<n;j++) {
      const t=(j+.5)/n, cx=x+t*(u-x),cz=z+t*(v-z),cy=y+(h-y)*(j+1)/n;
      slab(cx,cz,11,18,d+1,cy-11,'cocoaHill',yaw);
      slab(cx,cz,cy-2,20,d+.3,2,j%2?'woodWarm':'agedCedar',yaw);
      if(ctx.hi) slab(cx+sin(yaw)*d*.42,cz+cos(yaw)*d*.42,cy,18,1,.4,'ochrePlaza',yaw);
    }
    for(const s of sides) {
      truss([x+10*s,z,10],[x+10*s,z,y+14],2.4,2.4,timber);
      truss([x+10*s,z,y+13],[u+10*s,v,h+13],1.6,1.6,'marbleWarm');
      if(i===run.length-1)truss([u+10*s,v,10],[u+10*s,v,h+14],2.4,2.4,timber);
    }
  }
  rock(-31,-56,115,16,11,12,'granite');
  rock(-58,23,13,14,13,15,'graniteLt');
  // A colugo clings to the buttressed trunk on the right of the trail.
  oval(53,19,83,8,4,18,'furUmber');
  oval(53,21,99,6.5,6,6.5,'furTawny');
  for(const s of sides) {
    for(const y of [71,94])truss([53+s*4,20,82],[53+s*11,15,y],3.8,4,'furTawny');
    oval(53+s*3.6,25,100,2.2,1.8,2.4,ink);
    oval(53+s*5,20,104,2.4,2,3,'furUmber');
  }
}

const sites = [
  ['Ôbo National Park',obo],['Island of Príncipe',principe],['Vallée de Mai',praslin],
  ['Tiwai Island',tiwai],['Tacugama',tacugama],['Gola Rainforest',gola],
  ['Singapore Botanic',botanic],['Bukit Timah',bukitTimah]
];

export function rainforestDetails(ctx) {
  const match=sites.find(([prefix])=>ctx.landmark?.name?.startsWith(prefix));
  if(match)match[1](ctx,forestTerrain(ctx,match[0]));
}

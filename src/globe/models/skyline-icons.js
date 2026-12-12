import { BufferGeometry, Float32BufferAttribute } from 'three';
import { addCyl, addSphere, addTorus, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';

const { PI, sin, cos, hypot } = Math;
const tau=2*PI;

// Loft east/south/height sections. Flat normals retain a different reflection
// on each glass facet. Group the bands by finish instead of adding one mesh
// for every window, profile or strip of stainless steel.
function cladding(ctx,id) {
  const panels=new Map();
  function polygon(mat,...pts) {
    if(!panels.has(mat))panels.set(mat,[]);
    const dest=panels.get(mat);
    for(let i=2;i<pts.length;i++)for(const [x,z,h] of [pts[0],pts[i-1],pts[i]])dest.push(x/1000,h/1000,z/1000);
  }
  function shell(mat,a,b,cap=false){
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length;
      polygon(mat,a[i],a[j],b[j],b[i]);
    }
    if(cap){
      const centre=[0,1,2].map(k=>b.reduce((s,p)=>s+p[k],0)/b.length);
      for(let i=0;i<b.length;i++)polygon('steel',centre,b[i],b[(i+1)%b.length]);
    }
  }
  function storeys(section,y,h,n,glass) {
    const ring=section(y,0);
    shell(glass,ring,section(y+h,0),true);
    const count=ctx.hi?n:Math.ceil(n*.37);
    for(let j=1;j<=count;j++){
      const level=y+h*j/count;
      const thick=j===count?1.54:ctx.hi?.73:1.26;
      shell(j===count?'titanium':'steel',section(level-thick,.19),section(level,.66),false);
      if(!ctx.hi)continue;
      const lower=section(level-thick-1.95,.15),upper=section(level-thick-.48,.15);
      for(let i=0;i<ring.length;i++){
        const k=(i+1)%ring.length;
        if((i*23+j*17+Math.floor(y))%37<2)
          polygon('windowAmber',lower[i],lower[k],upper[k],upper[i]);
      }
    }
  }
  function finish(){
    for(const [mat,points] of panels)attachMesh(ctx,id+'_'+mat+'_'+ctx.hi,()=>{
      const g=new BufferGeometry();
      g.setAttribute('position',new Float32BufferAttribute(points,3));
      g.computeVertexNormals();
      return g;
    },mat);
  }
  return {shell,polygon,storeys,finish};
}

function ring(ctx,x,z,y,r,d,mat){
  addTorus(ctx,r*.001,d*.001,4,ctx.hi?32:16,mat,x*.001,y*.001,z*.001,PI/2);
}

export function khalifa(ctx) {
  addCyl(ctx,.132,.138,.012,ctx.hi?36:16,'turquoise');
  const p=waterside(ctx),wall=cladding(ctx,'khalifa');
  const x=-19,z=-27;
  p.round(x,z,9,63,8,'limestone',68);
  p.round(x,z,17,60,2.8,'travertineLt');
  p.round(x,z,19,45,7,'titanium',52);
  // Three round-ended buttresses terminate at successively higher floors,
  // stepping back clockwise around an uninterrupted reinforced core.
  for(let wing=0;wing<3;wing++) {
    const a=.42+wing*tau/3;
    const project=(u,v,y)=>[x+u*sin(a)+v*cos(a),z+u*cos(a)-v*sin(a),y];
    const stops=[23,70+wing*14,119+wing*12,163+wing*11,205+wing*10,243+wing*9,273+wing*8,301+wing*8];
    for(let i=0;i<stops.length-1;i++) {
      const w=[14.3,13.5,12,10.6,9,7.7,6][i],r=[41,34,28,22,16,11,6.4][i];
      const y=stops[i],h=stops[i+1]-y;
      const section=(v,d)=>{
        const out=[project(-1,-w-d,v)];
        for(let k=0;k<=8;k++)out.push(project(r+(w+d)*sin(k*PI/8),-(w+d)*cos(k*PI/8),v));
        out.push(project(-1,w+d,v));
        return out;
      };
      wall.storeys(section,y,h,Math.round(h/4.35),'glassSky');
      const sectionBase=section(y,.54),sectionTop=section(y+h,.54);
      for(let k=1;k<=9;k+=ctx.hi?2:4)p.truss(sectionBase[k],sectionTop[k],1.05,1.05,'titanium');
      if(ctx.hi)for(const s of [-1,1])for(let t=5;t<r;t+=5){
        p.truss(project(t,s*(w+.25),y),project(t,s*(w+.25),y+h),.66,.66,'steel');
      }
    }
  }
  for(const [y,r,h] of [[300,8.3,28],[328,6.7,19],[347,4.8,16],[363,3.4,14],[377,2.3,35]]){
    p.round(x,z,y,r*.69,h,'titanium',r);
    p.round(x,z,y,r+.4,1.3,'steel');
  }
  p.oval(x,z,412,1.55,1.55,1.8,'beaconCyan');
  // Coral-stone wind catchers: four open faces, projecting timber beams,
  // cross baffles and sand-coloured parapets around a shared courtyard.
  p.slab(84,-10,8,67,115,11,'sandstone');
  for(let j=0;j<6;j++){
    const u=69+j%2*31,v=-46+Math.floor(j/2)*36,h=14+3*(j%3);
    p.slab(u,v,19,27,31,h,j%2?'travertine':'travertineLt');
    for(const s of [-1,1]){
      p.slab(u+s*13,v,19+h,1.2,31,3,'sandLight');
      p.slab(u,v+s*15,19+h,27,1.2,3,'sandLight');
    }
    for(const k of [-1,0,1])p.slab(u+k*7,v+15.5,21,3.4,1,7,'woodDark');
    if(j===1||j===4)continue;
    p.slab(u,v,19+h,14,14,9,'travertine');
    p.slab(u,v,28+h,12,12,10,'archShadow');
    for(const s of [-1,1])for(const t of [-1,0,1]){
      p.slab(u+s*7,v+t*6,28+h,1.9,2.2,11,'limestone');
      p.slab(u+t*6,v+s*7,28+h,2.2,1.9,11,'limestone');
      if(ctx.hi)p.slab(u+t*5,v,35+h,.72,20,.9,'woodDark');
    }
    p.slab(u,v,38+h,16,16,2,'travertineLt');
  }
  // Fountain arcs across the lagoon, with a wooden lateen-rigged dhow.
  for(let i=0;i<(ctx.hi?57:29);i++){
    const a=i*tau/(ctx.hi?57:29),u=17+55*cos(a),v=78+20*sin(a)+9*cos(2*a);
    const h=8+23*(.5+.5*sin(5*a))**2;
    p.round(u,v,12,.48,h,'waterFoam',1.24);
    p.oval(u,v,13,2.1,2.1,1.1,'beaconCyan');
  }
  p.canoe(-70,66,29,'woodDark');
  p.round(-72,66,17,1,46,'woodWarm');
  const sail=[[-93,66,26],[-51,66,35],[-72,66,62]];
  wall.polygon('marbleWarm',...sail);wall.polygon('marbleWarm',...sail.reverse());
  p.truss([-94,66,25],[-51,66,35],1.5,1.5,'woodWarm');
  for(let i=0;i<5;i++)p.tree(-62+i*20,15+10*sin(i*.8),17,'palm',.37);
  wall.finish();
}

export function petronas(ctx) {
  addCyl(ctx,.132,.138,.014,ctx.hi?32:16,'emerald');
  const p=waterside(ctx),wall=cladding(ctx,'klcc');
  p.slab(0,-23,14,194,81,11,'steel');
  p.slab(0,-19,18,185,86,9,'glassSky');
  p.slab(0,-17,27,187,84,2.1,'titanium');
  for(let i=-9;i<=9;i++)p.slab(i*9.6,24,17,1.5,2,10,'titanium');
  for(const x of [-53,53]){
    const z=-23;
    // Eight sharp points alternate with the scalloped circular bays of
    // the floor plan. Narrow horizontal sunshades wrap each glass storey.
    const sections=[[28,35,128,30],[156,32,54,14],[210,29,38,10],[248,25,29,7],[277,21,20,5],[297,17,14,3]];
    for(const [y,r,h,floors] of sections){
      const ringAt=(v,d)=>Array.from({length:ctx.hi?48:16},(_,i)=>{
        const a=tau*i/(ctx.hi?48:16);
        const u=d+r*(ctx.hi?[1,.897,.916,.932,.916,.897][i%6]:i%2?.864:1);
        return [x+u*sin(a),z+u*cos(a),v];
      });
      wall.storeys(ringAt,y,h,floors,'slateBlue');
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        p.round(x+r*sin(a),z+r*cos(a),y,1.16,h,'titanium');
      }
    }
    for(let j=0;j<4;j++)p.round(x,z,311+j*4,14-j*2,4,'steel',16-j*2);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      p.truss([x+12*sin(a),z+12*cos(a),318],[x+3*sin(a),z+3*cos(a),349],1.2,1.2,'titanium');
    }
    for(const [h,r] of [[324,10],[332,8],[341,5],[349,3]])ring(ctx,x,z,h,r,.72,'titanium');
    p.round(x,z,324,.98,47,'steel',3.8);
    p.oval(x,z,371,1.6,1.6,2.6,'beaconCyan');
    for(const s of [-1,1])p.truss([x*.53,z+8*s,109],[0,z+8*s,160],2.9,2.9,'titanium');
  }
  for(const h of [158,165,172])p.slab(0,-23,h,54,20,1.85,'titanium');
  for(const h of [160,167])p.slab(0,-23,h,52,17,5,'glassSky');
  for(let i=-4;i<=4;i++)p.slab(i*5,-23,159,1.3,18,14,'steel');
  // Lake Symphony and the planted promenade at the foot of the towers.
  p.oval(-31,66,14,65,40,3.6,'turquoise');
  for(let i=-6;i<=6;i++){
    const u=-31+i*7,v=67+11*cos(i*.45);
    p.round(u,v,16,.5,8+7*cos(i*.9),'waterFoam',1.2);
  }
  for(let i=0;i<18;i++){
    const u=-101+6.8*i,v=51+61*sin(i*.154);
    p.tree(u,v,14,i%3?'tropical':'palm',.35+.09*cos(5*i));
  }
  wall.finish();
  // The turntable has room for the two destinations in miniature.
  // In the explorer the same sanctuary occupies its own wooded district.
  const start=ctx.group.children.length;
  batuTemple(ctx);
  for(const mesh of ctx.group.children.slice(start)) {
    mesh.position.multiplyScalar(.288);
    mesh.scale.multiplyScalar(.288);
    mesh.position.x+=.074;mesh.position.z+=.054;mesh.position.y+=.014;
    mesh.userData.batuMini=true;
  }
}

// Karst, entrance vestibule and flights all share a local coordinate frame.
// The top landing is 90 above the plaza. Two irregular flanks surround the
// vaulted mouth, leaving the actual recess clear behind the balustrades.
export function batuTemple(ctx) {
  const p=waterside(ctx),rock=cladding(ctx,'batu-limestone');
  const gold='gold', deep='ironBronze', light='marbleWarm', sides=[-1,1];
  const cones=[[-76,-32,54,60,152],[10,-51,79,58,207],[80,-20,50,59,171],
    [-51,20,34,39,148],[50,16,32,39,144],[-101,35,29,44,89],[104,40,29,47,106]];
  for(const [index,[x,z,w,d,h]] of cones.entries()) {
    const n=ctx.hi?27:15;
    const contour=(t,k)=>Array.from({length:n},(_,j)=>{
      const a=tau*j/n, phase=a*5+index;
      const r=k*(.92+.083*sin(phase)+.044*sin(a*9+7*t)+.071*cos(a*3+t));
      return [x+w*r*sin(a)+t*4*cos(index),z+d*r*cos(a),
        -4+t*(h+4)*(1+.039*sin(phase+4*t)+.05*cos(a*3+index))];
    });
    const rows=[[0,1.2],[.17,1.04],[.36,.96],[.6,1.05],[.77,.89],[.9,.78],[1,.49]];
    let lower;
    for(const [i,[t,k]] of rows.entries()) {
      const next=contour(t,k);
      if(lower) {
        for(let j=0;j<n;j++) {
          const l=(j+1)%n;
          const tint=i===6?'emerald':i===1?'olive':(j+index)%7===2?'graniteLt':j%3?'granite':'volcanicAsh';
          rock.polygon(tint,lower[j],lower[l],next[l],next[j]);
          if(i===6)rock.polygon('forestDark',next[j],next[l],[x,z,h+3]);
        }
      }
      lower=next;
    }
    // Tall jungle tufts and trailing vines partly expose the limestone.
    for(let k=0;k<(ctx.hi?12:6);k++) {
      const a=k*2.4+index, r=k%3===0?.19:.49;
      p.rock(x+r*w*sin(a),z+r*d*cos(a),h*(.89+.08*sin(a*3)),13+w*.13,13+d*.11,13+h*.052,
        ['emerald','forestDark','olive'][k%3]);
    }
  }
  // A scalloped vault narrows toward a dark inner chamber.
  const mouth=(a,t)=>[(25+18*t)*cos(a),55-30*t+2*cos(7*a),
    88+(47+54*t)*sin(a)*(1+.05*cos(7*a+t))];
  const n=ctx.hi?24:12;
  for(let i=0;i<n;i++) {
    const a=i*PI/n,b=(i+1)*PI/n;
    const A=mouth(a,0),B=mouth(b,0),C=mouth(b,1),D=mouth(a,1);
    const inner=([x,,y])=>[x*.82,6,88+(y-88)*.78];
    rock.polygon(i%3?'granite':'graniteLt',A,D,C,B);
    rock.polygon('basalt',A,B,inner(B),inner(A));
    rock.polygon('archShadow',[0,5,88],inner(A),inner(B));
    rock.polygon('forestDark',D,[D[0],-45,D[2]], [C[0],-45,C[2]],C);
    if(ctx.hi&&i%3===0)p.rock(...D,9,12,9,'emerald');
  }
  p.slab(0,28,0,52,54,90,'granite');
  p.slab(0,55,86,57,12,4,light);
  // Three lanes of vividly painted risers with level rest stops.
  const colours=['crimson','vermilion','ochrePlaza','gold','emeraldLt','emerald','turquoise','glassSky','cobalt','violetBloom','pastelCoral','crimson'];
  const flights=ctx.hi?48:24;
  for(let i=0;i<flights;i++) {
    const t=(i+.5)/flights;
    p.slab(0,182-122*t,-3,44,122/flights+.04,3+90*(i+1)/flights,colours[Math.floor(t*12)]);
  }
  for(const x of [-22,-7,7,22]) {
    p.truss([x,183,3],[x,60,93],2,2,light);
    if(ctx.hi||Math.abs(x)>10) for(let k=0;k<=6;k++) {
      const z=182-122*k/6,y=90*k/6;
      p.slab(x,z,y,3,3,7,'whitewash');
      p.oval(x,z,y+8,1.8,1.8,1.8,gold);
    }
  }
  // Gilded Murugan on a lotus plinth. Distinguish the crown, layered
  // necklaces, hand at the hip and the draped folds of the garment.
  const x=-55,z=157;
  p.round(x,z,-4,16,9,'limestone',19);
  p.round(x,z,5,14,5,gold,16);
  p.round(x,z,10,7,30,gold,13);
  p.round(x,z,40,12,23,gold,7);
  p.oval(x,z,60,13,8,7,gold);
  for(const s of sides) {
    p.oval(x+6*s,z+8,12,4,7,2,gold);
    p.truss([x+s*4,z+6,40],[x+s*9,z+9,12],2,2,deep);
    p.truss([x+10*s,z,62],[x+16*s,z+1,50],5,6,gold);
    p.truss([x+16*s,z+1,50],[x+s*(s<0?21:9),z+7,s<0?58:42],5,5,gold);
    p.oval(x+s*6,z+3,71,1.7,1.5,3,gold);
    if(ctx.hi) for(let k=0;k<3;k++)p.truss([x+s*8,z+6,63-k*2],[x,z+10,58-k*3],1,1,'museumBrass');
  }
  p.round(x,z,65,4,5,gold);
  p.oval(x,z+1,73,6.3,6,7,gold);
  p.oval(x,z+6.7,73,1.2,1.3,2,gold);
  for(let k=0;k<4;k++)p.round(x,z,78+3*k,6-1.3*k,3.5,gold,7-1.3*k);
  p.oval(x,z,91,1.8,1.8,2,gold);
  p.round(x-21,z+7,1,.8,85,gold);
  p.oval(x-21,z+7,87,2.4,1,6,gold);
  // A stepped Dravidian gateway stands southeast of the staircase.
  p.slab(60,142,-4,48,29,9,light);
  for(const s of sides) p.slab(60+14*s,142,5,13,20,20,'faience');
  for(let k=0;k<5;k++) {
    const y=25+5*k,w=46-5*k;
    p.slab(60,142,y,w,22-k*2,2,k%2?'pastelCoral':'turquoise');
    p.slab(60,142,y+2,w-4,19-k*2,3,'slateBlue');
    if(ctx.hi) for(const s of [-1,0,1])p.oval(60+s*w*.26,152-k,y+3,1.8,2,2,gold);
  }
  p.roof(60,142,50,23,14,6,'vermilion');
  for(const k of [-1,0,1])p.round(60+k*8,142,55,1.2,4,gold);
  rock.finish();
}

export function bayterek(ctx) {
  addCyl(ctx,.134,.142,.015,ctx.hi?32:16,'emerald');
  const p=waterside(ctx),wall=cladding(ctx,'astana');
  const x=-44,z=15;
  for(let i=0;i<4;i++)p.round(x,z,15+2*i,61-i*4,2,'limestone',62-i*4);
  p.round(x,z,23,19,14,'glassSky',34);
  p.round(x,z,37,9,177,'slateBlue',15);
  // The lower hyperboloid contracts into a slender lift shaft. Curved
  // branches open out and embrace the observation sphere at the crown.
  const ribs=ctx.hi?20:12;
  const pairs=[[23,45],[60,30],[102,19],[133,15],[160,17],[180,23],[197,33],[218,43],[239,47]];
  const point=(j,a)=>[x+pairs[j][1]*sin(a),z+pairs[j][1]*cos(a),pairs[j][0]];
  for(let i=0;i<ribs;i++){
    const a=tau*i/ribs;
    for(let j=1;j<pairs.length;j++){
      p.truss(point(j-1,a),point(j,a),2.8,2.8,'whitewash');
      if(ctx.hi||j>4) p.truss(point(j-1,a),point(j,a+(j%2?1:-1)*tau/ribs),1,1,'titanium');
    }
    if(i%2===0)p.truss(point(8,a),[x+53*sin(a),z+53*cos(a),251],1.7,1.7,'whitewash');
  }
  for(const [y,r] of pairs)ring(ctx,x,z,y,r,1.29,'whitewash');
  addSphere(ctx,.041,ctx.hi?40:16,ctx.hi?20:10,'gold',x*.001,.232,z*.001);
  for(const y of [-20,-10,0,10,20])ring(ctx,x,z,232+y,Math.sqrt(41**2-y*y),.45,'museumBrass');
  // Khan Shatyr: an inclined mast over an elliptical cable-net roof.
  const u=62,v=-38;
  for(const [y,h,r,mat] of [[15,7,64,'travertine'],[22,13,62,'slateBlue'],[35,3,64,'titanium']]){
    const mesh=addCyl(ctx,r/1000,r/1000,h/1000,ctx.hi?36:18,mat,u*.001,y*.001,v*.001);
    mesh.scale.z=.81;
  }
  const n=ctx.hi?36:18;
  const tent=(t,a)=>[u+14*t+62*(1-t)*sin(a),v-9*t+50*(1-t)*cos(a),38+105*(.39*t+.61*t*t*t)];
  let last;
  for(let j=0;j<=8;j++){
    const t=j*.119, row=Array.from({length:n},(_,i)=>tent(t,i*tau/n));
    if(last){
      wall.shell(j%2?'saltMirror':'iceBlue',last,row,j===8);
      for(let i=0;i<n;i+=2)p.truss(last[i],row[i],1.1,1.1,'whitewash');
    }
    last=row;
  }
  p.round(76,-47,127,.9,36,'titanium',4.1);
  p.oval(76,-47,163,1.5,1.5,2.2,'lanternWarm');
  for(let i=0;i<n;i++) {
    const [a,b]=tent(0,i*tau/n);
    p.round(a,b,22,1.1,13,i%3?'titanium':'windowAmber');
  }
  p.slab(45,49,15,52,87,2,'travertineLt');
  p.slab(45,49,17,29,81,1.6,'turquoise');
  for(let i=-2;i<=2;i++) {
    p.round(45,49+15*i,18,1,15-3*Math.abs(i),'waterFoam',2);
    for(const s of [-1,1])p.tree(45+33*s,49+15*i,15,'cypress',.38);
  }
  wall.finish();
}

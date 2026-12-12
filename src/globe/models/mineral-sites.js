// The seasonally built ice rooms, mineral pans and geothermal basins use
// the waterside helpers' local millimetres, in east, south, height order.
import * as THREE from 'three';
import { addCone, addCyl, addTree, attachMesh } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';
import { mammal } from './forest-fauna.js';
import { siteProportions } from './site-forms.js';

const {PI,cos,sin}=Math;
const base=(ctx,mat)=>addCyl(ctx,.144,.15,.012,ctx.hi?36:18,mat);

// Half-elliptic arch, returned along the intrados. A real opening allows
// a sightline through the outer ice ribs to the lit doors at the back.
function vault(ctx,x,z,w,h,d,t,mat) {
  const n=ctx.hi?22:12;
  return attachMesh(ctx,['ice',w,h,d,t,n].join('_'),()=>{
    const shape=new THREE.Shape();
    shape.moveTo(-w,0);
    for(let i=1;i<=n;i++)shape.lineTo(-w*cos(i*PI/n),h*sin(i*PI/n));
    if(t) for(let i=n;i>=0;i--) shape.lineTo(-(w-t)*cos(i*PI/n),(h-t)*sin(i*PI/n));
    shape.closePath();
    const g=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false});
    g.translate(0,0,-d/2);
    g.scale(.001,.001,.001);
    return g;
  },mat,x/1000,.012,z/1000);
}

export function icehotel(ctx) {
  base(ctx,'snow');
  const p=waterside(ctx);
  const river=terrainStrips(ctx,'torne_'+ctx.hi);
  let last;
  for(let i=-12;i<=12;i++){
    const x=i*10,z=94+7*sin(.033*x),k=Math.min(1,Math.sqrt(144**2-x*x)/(z+28));
    const row=[[-24,10],[-19,15],[-14,13],[11,13],[18,15],[23,10]].map(([s,y])=>[x*.001,y*.001,k*(z+s)*.001]);
    river.join(last,row,['snow','iceBlue','saltMirror','iceBlue','snow']);last=row;
  }
  river.finish();
  for(const mesh of ctx.group.children.slice(1)) mesh.userData.mineralCap=true;
  // A central nave flanked by parallel galleries of vaulted suites.
  for(const side of [-1,1]) for(const i of [0,1]){
    const x=side*(49+i*37),z=-21-i*7;
    vault(ctx,x,z,20,36-i*4,95,0,'snow');
    vault(ctx,x,z+48,17,29-i*4,2,0,'iceBlue');
    vault(ctx,x,z+50,12,23-i*3,3,3,'snow');
    vault(ctx,x,z+50,8,18-i*3,2,0,'beaconCyan');
    p.slab(x,z+51,12,1.4,2,18-i*3,'whitewash');
    for(let j=0;j<5;j++) vault(ctx,x,z+34-j*18,20.6,36.6-i*4,2,2,'iceBlue');
  }
  vault(ctx,0,-13,34,67,117,8,'snow');
  vault(ctx,0,37,28,60,2,0,'glacierDeep');
  vault(ctx,0,39,21,46,1.8,0,'slateBlue');
  for(const s of [-1,1]){
    p.slab(7*s,41,12,13,3,31,'woodDark');
    p.slab(7*s,43,21,9,1,18,'windowAmber');
    for(let j=0;j<4;j++)p.slab(7*s,44,22+j*4.6,10,1,.94,'ironBronze');
    const x=s*41;
    for(let j=-2;j<=2;j++){
      const h=24+24*(1-Math.abs(j)/3);
      p.round(x+j*4,44+2*cos(j),12,2.4,h,j%2?'saltMirror':'iceBlue',3.1);
    }
  }
  for(let j=0;j<4;j++)vault(ctx,0,44+j*4,35-j*3,68-j*5,4.2,4,j%2?'saltMirror':'iceBlue');
  // Carved six-arm snowflake in the tympanum above the door.
  for(let i=0;i<6;i++){
    const a=i*PI/3,tip=(r,s=0)=>[r*cos(a)-s*sin(a),43,65+r*sin(a)+s*cos(a)];
    p.truss(tip(0),tip(8),1.35,1.35,'whitewash');
    for(const s of [-1,1])p.truss(tip(4),tip(6.8,2.6*s),1,1,'whitewash');
  }
  for(let j=0;j<10;j++)p.slab(0,58+7*j,12.2,29,6.8,3.3,'woodWarm');
  for(const s of [-1,1])for(let j=0;j<4;j++){
    p.slab(s*17,63+18*j,12,6,6,8,'iceBlue');
    p.slab(s*17,63+18*j,20,4.5,4.5,3.7,'lanternWarm');
  }
  for(let i=-5;i<=5;i++)addTree(ctx,'snowPine',i*.019,.012,(-103+Math.abs(i)*6)*.001,.64+.19*cos(i*6.9));
}

// Broken mineral rims surround a level bed. The bed and apron share their
// perimeter vertices, and an inset centre fan has no zero-area triangles.
function basin(ctx,x,z,y,w,d,h,brine,lip,outer) {
  const n=ctx.hi?39:17, key=['rim',n,x,z,y,w,d,h,brine,lip,outer].join('_');
  const edge=terrainStrips(ctx,key), fan=[];
  let last;
  for(let i=0;i<=n;i++){
    const a=2*PI*(i%n)/n;
    const scallop=1+.035*cos(7*a+x)+.047*sin(3*a+z)+.021*sin(11*a);
    const point=(r,v)=>[(x+w*scallop*r*cos(a))*.001,v*.001,(z+d*scallop*r*sin(a))*.001];
    const row=[point(1.1,y-1),point(.94,y+h*.81),point(.87,y+h*(1+.12*cos(5*a))),point(.8,y+h*.78)];
    edge.join(last,row,[outer,lip,lip]);
    if(last)fan.push(x*.001,(y+h*.78)*.001,z*.001,...row[3],...last[3]);
    last=row;
  }
  edge.finish();
  attachMesh(ctx,key+'_bed',()=>{
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(fan,3));g.computeVertexNormals();
    return g;
  },brine);
}

function rhino(ctx,p,x,z,y) {
  const body=(u,v,h,w,d,r,mat='volcanicAsh')=>p.oval(x+u,z+v,y+h,w,d,r,mat);
  body(0,0,20,23,12,13);
  body(-12,0,22,13,12.3,14,'granite');
  body(-26,0,16,14,9,9,'granite');
  body(-35,0,12,7.6,7,5.5,'volcanicAsh');
  for(const s of [-1,1]) {
    for(const u of [-13,13])p.round(x+u,z+7*s,y,4.9,18,'volcanicAsh',4);
    body(-28,7.8*s,19,1.28,1.28,1.1,'archShadow');
    body(-20,5*s,25,2.2,1.9,4,'basalt');
  }
  for(const [u,h,r] of [[-36,13,3.5],[-30,7,2.5]])
    addCone(ctx,r*.001,h*.001,8,'travertineLt',(x+u)*.001,(y+16+(u+36)*.54)*.001,z*.001,0,0,.34);
  p.truss([x+20,z,y+24],[x+26,z,y+9],1.5,1.5,'woodDark');
}

export function saltFlatMirror(ctx) {
  const p=waterside(ctx);
  const name=ctx.landmark?.name||'';
  const etosha=/Etosha/.test(name),kubu=/Makgadikgadi/.test(name),pink=/Retba|Pedra de Lume/.test(name);
  base(ctx,etosha||kubu?'savannaGrass':'sandLight');
  basin(ctx,0,etosha?-45:-21,12,etosha?106:120,etosha?66:85,etosha?2:4,etosha||kubu?'saltCrust':pink?'cherryBlossom':/Assal/.test(name)?'turquoise':'saltMirror','saltCrust','travertine');
  if(etosha){
    for(const mesh of ctx.group.children.slice(1)) mesh.userData.mineralCap=true;
    basin(ctx,-6,54,12,71,41,5,'verdigris','sandstone','steppeGrass');
    mammal(p,'elephant',-67,10,12,1.04);
    mammal(p,'elephant',-34,21,12,.55);
    p.rock(71,38,12,30,21,3,'sandstone');
    rhino(ctx,p,67,35,12.4);
    for(const [x,z] of [[-91,-35],[-62,-64],[78,-46],[101,-12]]) p.tree(x,z,12,'acacia',1.05+.15*sin(x));
    for(let i=0;i<19;i++)p.rock(69*cos(i*.31)-6,54+41*sin(i*.31),14,5+2*sin(i),3,3.8,'graniteLt');
    // Reeds and broken rock at the waterline.
    for(let j=0;j<11;j++){
      const a=j*.47+.3, x=72*cos(a)-6,z=54+42*sin(a);
      for(let k=-1;k<=1;k++) p.truss([x,z,13],[x+k*2,z+1,16.5+1.4*cos(k+j)],.55,.65,'olive');
    }
    return;
  }
  if(kubu){
    for(const [x,z,h] of [[-57,-34,73],[35,-52,56],[74,1,39]]){
      p.rock(x,z,15,32,29,11,'graniteLt');
      p.round(x,z,19,9,h,'woodWarm',15);
      for(let i=0;i<7;i++){
        const a=i*2.4,b=[x+23*sin(a),z+22*cos(a),h+27+6*sin(7*a)];
        p.truss([x,z,h+5],b,4,4,'woodWarm');p.oval(...b,14,12,6,i%2?'olive':'emerald');
      }
    }
    return;
  }
  if(/Chott/.test(name))for(let i=0;i<9;i++)p.tree(-90+i*22,-76+15*cos(i*2),12,'palm',.86+.18*cos(i));
  else if(/Assal/.test(name))for(let i=-4;i<=4;i++)p.rock(23*i,-72+14*cos(i*1.3),13,28,29,31+14*sin(i*4.6),'basalt');
  else if(/Pedra/.test(name))for(let i=-4;i<=4;i++)p.rock(22*i,-87+3*i*i,13,30,26,38+12*sin(i*7),'volcanicAsh');
  else p.canoe(2,-17,37,'vermilion');
  for(let j=-3;j<=3;j++){
    const h=13+14*(.5+.5*cos(2.5*j));
    addCone(ctx,.018,h*.001,10,'saltCrust',j*.026,.012,.069+.012*sin(j*2.3));
  }
}

// A wind-sheared jet of foaming water. Broad lobes of the column fracture
// near the crown into individual tongues and sparse airborne spray.
function geyser(ctx,p,x,z,y,h){
  const n=ctx.hi?32:16,steps=ctx.hi?24:12;
  const skin=terrainStrips(ctx,'jet_'+n+'_'+h);
  let last;
  for(let i=0;i<=n;i++){
    const a=2*PI*(i%n)/n,row=[],colors=[];
    for(let j=0;j<=steps;j++){
      const t=j/steps;
      const rib=.26*sin(5*a+9*t)+.15*cos(9*a-12*t)+.13*sin(4*a-41*t);
      const r=(6.7+7*t+2*sin(23*t)+2*cos(12*t))*(1+rib)*(1-.98*t**14);
      const u=x+11*t*t+2*sin(10*t)+r*cos(a);
      const v=z+2*sin(t*14)+r*sin(a);
      const lift=h*(t+t**5*(.067*cos(5*a)+.042*sin(3*a)));
      row.push([u*.001,(y+lift)*.001,v*.001]);
      if(j) colors.push(rib<-.34?'iceBlue':rib<-.19?'saltMirror':'waterFoam');
    }
    skin.join(last,row,colors);last=row;
  }
  skin.finish();
  for(let i=0;i<(ctx.hi?63:22);i++){
    const a=i*2.4,t=.14+.85*(.5+.5*sin(i*34.87));
    const r=8+11*t+9*cos(i*2.61),s=.65+1.6*(.5+.5*sin(i*4.5));
    p.oval(x+cos(a)*r+10*t*t,z+sin(a)*r,y+h*t,s,s,s*(1.4+1.6*(1-t)),'waterFoam');
  }
  vent(ctx,x,z,y,h*1.16);
  vent(ctx,x+7,z,y+h*.62,h*.64);
  vent(ctx,x-3,z,y+h*.06,h*.45);
}

function vent(ctx,x,z,y,h){
  (ctx.group.userData.vents??=[]).push([x,z,y,h]);
}

function meetingHouse(p) {
  p.slab(56,-28,12,73,67,6,'woodDark');
  p.slab(56,-34,18,64,49,29,'terracottaDk');
  p.roof(56,-26,47,81,81,29,'woodDark',PI/2);
  p.slab(56,-8,18,17,4,26,'archShadow');
  p.slab(56,-5,18,12,3,22,'windowAmber');
  for(const s of [-1,1]){
    const outer=56+s*33;
    p.truss([56,15,76],[56+s*42,15,46],4.5,4.5,'vermilion');
    p.round(outer,9,17,3.7,34,'brick');
    for(let j=0;j<6;j++) {
      p.oval(outer,12,20+5*j,2.4,1.35,1.7,j%2?'marbleWarm':'vermilion');
      p.truss([56+s*(5+j*6),17.5,71-j*4.3],[56+s*(7+j*6),17.5,70-j*4.3],1.6,1.6,'marbleWarm');
    }
    p.slab(56+s*19,-9,27,11,2,12,'windowAmber');
    for(const j of [-1,0,1])p.slab(56+s*19+j*4,-7,27,.85,1,12,'woodDark');
  }
  p.oval(56,15,78,4,3,7,'vermilion');
  p.oval(56,17,81,2.6,1.5,3.2,'woodWarm');
}

export function geothermalSprings(ctx) {
  const p=waterside(ctx),name=ctx.landmark?.name||'';
  const rotorua=/Rotorua/.test(name);
  base(ctx,/Danakil/.test(name)?'volcanicAsh':rotorua?'olive':'travertine');
  if(rotorua){
    meetingHouse(p);
    basin(ctx,-43,-23,12,71,61,19,'saltMirror','travertineLt','limestone');
    basin(ctx,-42,-21,26,28,23,11,'turquoise','saltCrust','whitewash');
    geyser(ctx,p,-42,-21,30.5,108);
    // The explorer's satellite pools extend beyond the turntable radius.
    const {width,depth,rise}=siteProportions('geothermal_springs',ctx.form??0);
    for(const [u,v] of [[-235,-110],[196,39],[-185,67],[250,-227],[-90,-215]]){
      vent(ctx,u/width,v/depth,13/rise,36);
    }
    for(const [x,z,r] of [[45,50,36],[0,65,22],[-51,55,26]]) {
      basin(ctx,x,z,12,r,r*.8,7,'volcanicAsh','graniteLt','limestone');
      for(let j=0;j<6;j++)p.oval(x+r*.4*cos(4*j),z+r*.4*sin(3*j),17,4.2,3.8,2.5+1.5*sin(j),'granite');
      vent(ctx,x,z,17,31);
    }
    for(let i=0;i<23;i++){
      const x=8*i-88,z=103-.003*x*x;
      p.slab(x,z,20,8.4,13,3,'woodWarm',Math.atan(.006*x));
      if(i%3===0||i===22)for(const s of [-1,1])p.round(x,z+s*5,12,1.18,18,'woodDark');
      if(i)for(const s of [-1,1])p.truss([x-8,103-.003*(x-8)**2+s*5,30],[x,z+s*5,30],1.23,1.23,'woodDark');
    }
    for(let i=-4;i<=4;i++)p.tree(i*21,-102+i*i*1.55,12,'pine',.65+.16*cos(i*8));
  }else if(/Lake Abbe/.test(name)){
    basin(ctx,0,44,12,115,56,4,'saltMirror','saltCrust','sandLight');
    for(let i=-5;i<=5;i++){
      const x=i*19,z=-48+24*sin(i*9),h=69+38*cos(i*5.2);
      p.round(x,z,12,5,h,'sandstone',18);
      for(let j=0;j<6;j++)p.rock(x+6*sin(j),z+5*cos(j),16+h*j*.16,14-j*1.6,11-j,h*.24,'travertine');
      if(i%2===0)vent(ctx,x,z,12+h,36);
    }
    for(let i=-3;i<=3;i++) {
      const x=i*21,z=46+11*sin(i*2.7),body=i%2?'cherryBlossom':'coralPink';
      p.round(x,z,14,0.71,16,'roseStone');
      p.oval(x,z,30,7,4,4,body);
      p.truss([x+4,z,30],[x+9,z,35],1.8,1.8,body);
      p.truss([x+9,z,35],[x+5,z,41],1.7,1.7,body);
      p.oval(x+6,z,41,2.5,2,2.2,body);
      p.oval(x+9,z,40,2.2,1.1,1.1,'archShadow');
    }
  }else if(/Pamukkale/.test(name)){
    for(let j=0;j<5;j++)for(const s of [-1,1]){
      const x=53*s+8*cos(3*j+s),z=65-33*j;
      basin(ctx,x,z,11,57,31,12+j*12,'saltMirror','whitewash','saltCrust');
    }
    for(let i=-3;i<=3;i++) {
      p.round(i*19,-83,12,4,78,'travertineLt',5.1);
      p.slab(i*19,-83,89,12,12,5,'limestone');
    }
    p.slab(0,-83,94,127,11,6,'travertine');
  }else if(/Danakil/.test(name)){
    for(let j=0;j<7;j++)basin(ctx,76*cos(j*2.4),71*sin(j*2.4),12,45,32,11,
      j%2?'cactusGreen':'turquoise','gold','ochrePlaza');
    basin(ctx,0,0,12,46,39,36,'lavaEmber','craterScorch','basalt');
    vent(ctx,0,0,42,49);
  }else {
    const volcanic=/Kamchatka/.test(name), sulfur=/Sulphur/.test(name);
    for(let i=-4;i<=4;i++) {
      const x=i*21,z=-75+2*i*i,h=52+27*sin(i*5.1);
      p.bank(x,z,35,42,h,volcanic?'granite':'emerald');
      if(volcanic) p.oval(x,z,9+h*.85,21,21,h*.23,'snow');
      else p.tree(x,z,8+h,'tropical',.46);
    }
    basin(ctx,0,36,12,101,73,14,volcanic?'turquoise':sulfur?'granite':'glacierDeep','travertineLt','granite');
    if(volcanic)geyser(ctx,p,-32,21,22,81);
    for(let i=-2;i<=2;i++)vent(ctx,i*26,35+15*sin(i*4),23,48+23*cos(i*5));
    if(sulfur)for(let i=-2;i<=2;i++)basin(ctx,i*36,33+23*sin(i*4),22,16,16,4,'graniteLt','ochrePlaza','adobe');
  }
}

// One instanced draw for all vents. The shader expands each plume in view
// space. The terrain still occludes the base of the vapour as the view turns.
export function geothermalMist(group,quality,model) {
  const vents=model.group.userData.vents;
  if(!vents?.length)return null;
  const {width,depth,rise}=siteProportions(model.modelId,model.form);
  const n=quality?34:16;
  const geometry=new THREE.PlaneGeometry(1,1);
  const clock={value:0};
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{clock},
    vertexShader:`uniform float clock;varying vec2 p;varying float opacity;
      void main(){
        float seed=instanceMatrix[0].x;
        float span=instanceMatrix[1].y;
        float t=fract(seed+clock*(.28+.052*sin(seed*85.)));
        vec3 anchor=instanceMatrix[3].xyz;
        float spread=span*(.088+.25*t);
        anchor+=vec3(spread*cos(seed*133.+2.1*t)+.29*span*t*t,span*t,spread*sin(seed*97.+1.7*t));
        vec4 v=modelViewMatrix*vec4(anchor,1.);
        v.xy+=position.xy*span*(.31+.7*t);
        gl_Position=projectionMatrix*v;
        p=uv-.5;
        opacity=.20*sin(3.14159*t);
      }`,
    fragmentShader:`varying vec2 p;varying float opacity;
      void main(){
        float billow=1.+.11*sin(19.*p.x+4.*cos(10.*p.y))+.06*cos(25.*p.y+6.*p.x);
        gl_FragColor=vec4(.93,.976,1.,opacity*(1.-smoothstep(.0,.24,dot(p,p)*billow)));
      }`
  });
  const mesh=new THREE.InstancedMesh(geometry,material,n*vents.length);
  mesh.frustumCulled=false;
  const matrix=new THREE.Matrix4();
  vents.forEach(([x,z,y,h],j)=>{
    for(let i=0;i<n;i++){
      matrix.makeScale((i+.5)/n+j,h*rise/1000,1);
      matrix.setPosition(x*width/1000,y*rise/1000,z*depth/1000);
      mesh.setMatrixAt(j*n+i,matrix);
    }
  });
  group.add(mesh);
  return seconds=>{clock.value=seconds;};
}

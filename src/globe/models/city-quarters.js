import { ExtrudeGeometry, Path, Shape, ShapeGeometry } from 'three';
import { addArchedWall, addCone, addCyl, addDome, attachMesh } from './primitives.js';
import { addRelief } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

export const rules = [
  ['rauma_town', 'timber_village', 'Old Rauma timber lanes', 'FI', /old rauma/],
  ['bryggen_wharf', 'timber_village', 'Bryggen merchant wharf', 'NO', /bryggen/],
  ['nicosia_walls', 'colonial_plaza', 'Venetian bastions of Nicosia', 'CY', /nicosia/],
  ['lviv_rynok', 'colonial_plaza', 'Lviv Rynok Square', 'UA', /lviv/],
  ['riga_centre', 'colonial_plaza', 'Riga guildhalls and Alberta Street', 'LV', /district of riga/],
  ['bangui_quay', 'colonial_plaza', 'Bangui cathedral and Oubangui quay', 'CF', /bangui oubangui/]
].map(([modelId, archetype, label, country, pattern]) =>
  ({ modelId, archetype, label, match: (name, iso) => iso === country && pattern.test(name) }));

const { PI, sin, cos } = Math;
const pale = 'marbleWarm', zinc = 'slateRoof', shadow = 'archShadow';
const paints = ['pastelCoral','ochrePlaza','pastelBlue','whitewash','verdigris','roseStone'];

function town(ctx, material) {
  addCyl(ctx,0.146,0.15,0.012,ctx.hi?48:24,material);
  const parts=waterside(ctx);
  function arch(x,z,y,w,h,d,mat,angle=0) {
    addArchedWall(ctx,w/1000,h/1000,d/1000,w*0.00069,h*0.00079,mat,x/1000,y/1000,z/1000,angle);
  }
  function spire(x,z,y,r,h,mat,n=8) {
    addCone(ctx,r/1000,h/1000,n,mat,x/1000,y/1000,z/1000);
  }
  // Elevations use local coordinates so trim follows the angle of each street.
  function elevation(x,z,yaw=0) {
    return (u,v,y,w,d,h,mat) => parts.slab(x+u*cos(yaw)+v*sin(yaw),z-u*sin(yaw)+v*cos(yaw),y,w,d,h,mat,yaw);
  }
  function clock(x,z,y,r) {
    for(const [radius,depth,mat] of [[r,1,'gold'],[r*0.8,1.4,'whitewash']]) {
      parts.oval(x,z,y,radius,depth,radius,mat);
    }
    parts.truss([x,z+1.5,y],[x-r*0.45,z+1.5,y+r*0.31],1,1,shadow);
    parts.truss([x,z+1.5,y],[x+r*0.25,z+1.5,y+r*0.65],0.9,0.9,shadow);
  }
  function cross(x,z,y) {
    parts.slab(x,z,y,1.7,1.7,10,'ironDark');
    parts.slab(x,z,y+6,7,1.7,1.6,'ironDark');
  }
  return {...parts,arch,spire,elevation,clock,cross,hi:ctx.hi};
}

// Only the turntable needs a water cap and a raised waterline for the
// boats. In the explorer the live river takes over at the edge of the quay.
function waterfront(ctx, p, stone) {
  const water=attachMesh(ctx,'merchant-harbour-water',()=>{
    const shape=new Shape();
    const end=Math.asin(70/145);
    shape.absarc(0,0,0.145,PI+end,2*PI-end,false);
    shape.closePath();
    return new ShapeGeometry(shape,24).rotateX(-PI/2);
  },'oceanDeep',0,0.013,0);
  water.userData.quayWater=true;
  p.slab(0,58,0,229,24,17,stone);
  for(let i=-5;i<=5;i++) {
    p.slab(20*i,69,16,19.7,4,3,'limestone');
    if(i%2) p.round(i*20,64,17,1.8,6,'ironDark');
  }
  return function boat(x,z,r,color,cargo) {
    const start=ctx.group.children.length;
    p.canoe(x,z,r,color);
    if(cargo) {
      for(let i=-2;i<=2;i++) {
        const u=x+i*r*0.23;
        p.oval(u,z,21,4,4,3,i%2?'savannaGrass':'gold');
        if(ctx.hi) p.oval(u+2,z+2,23,2,2,2,i%2?'emeraldLt':'ochrePlaza');
      }
    } else {
      p.slab(x,z,20,23,10,8,'whitewash');
      p.slab(x,z+5,23,18,1,4,'operaGlass');
      p.slab(x,z,28,25,12,2,zinc);
    }
    for(const m of ctx.group.children.slice(start)) m.userData.quayBoat=true;
  };
}

function rauma(ctx) {
  const p=town(ctx,'travertine');
  // The lane bends around the market cottages on its way to Holy Cross.
  for(let i=-8;i<=8;i++) {
    const z=15*i, x=13*sin(0.51*i);
    p.slab(x,z,12,27,20,0.8,'graniteLt',0.39*cos(0.51*i));
    if(ctx.hi) for(let j=-1;j<=1;j++) {
      p.slab(x+j*6,z+2*j,12.8,4.9,3,0.6,'limestone',0.26*cos(i));
    }
  }
  function cottage(x,z,w,h,angle,index) {
    const wall=paints[index%paints.length], face=p.elevation(x,z,angle);
    face(0,0,12,w+1,27,3,'granite');
    face(0,0,15,w,26,h,wall);
    face(0,0,14+h,w+3,30,2,pale);
    p.roof(x,z,16+h,w+5,33,11,index%2?zinc:'terracottaDk',angle);
    face(-w*0.25,-4,22+h,5,5,10,'brick');
    face(-w*.25,-4,31+h,6.5,6.5,1.7,'woodDark');
    face(0,0,26+h,w+6,2.2,1.4,index%2?'steel':'terracotta');
    const local=(u,v,y)=>[x+u*cos(angle)+v*sin(angle),z-u*sin(angle)+v*cos(angle),y];
    // Continue the painted corner boards, double casements and shaped
    // bargeboards onto the gables visible down the cross streets.
    for(const side of [-1,1]) {
      const end=side*(w*.5+.3);
      for(const k of [-1,1]) {
        const v=6*k;
        face(end,v,19,1.3,8.5,11,pale);
        face(end+side*.6,v,20,1,6.5,9,(index+k)%3?'slateBlue':'windowAmber');
        face(end+side,v,20,.8,.85,9,pale);
        face(end+side,v,25,.8,6.8,1,pale);
        p.truss(local(end+side*2.5,16.8*k,h+16),local(end+side*2.5,0,h+27.3),1.5,1.5,pale);
      }
      face(end+side*2.3,0,h+17,1.1,7,5,pale);
      face(end+side*3,0,h+18,.8,4.8,3,'slateBlue');
      face(side*(w/2-1),-13,15,2,2,h,pale);
      face(side*w*.29,-13,19,10,2,12,pale);
      face(side*w*.29,-14,20,7.6,1.3,9,index%3?'slateBlue':'windowAmber');
      face(side*w*.29,-14.7,20,.9,.7,9,pale);
      face(side*w*.29,-14.7,25,8,.7,1,pale);
      face(side*(w/2-1),13,15,2,2,h,pale);
      face(side*w*0.29,13,19,9,2,12,pale);
      face(side*w*0.29,14,20,6,1.2,9,'windowAmber');
      if(ctx.hi) {
        face(side*w*0.29,14.7,20,0.8,1,9,pale);
        face(side*w*0.29,14.7,25,6,1,1,pale);
        face(side*w*0.29,14.5,31,11,2,1.4,pale);
      }
    }
    face(0,-13,15,10,2,16,pale);
    face(0,-14,15,7.5,2,14,index%2?'forestDark':'woodDark');
    face(0,-15,24,5,1,4,'windowAmber');
    face(0,-16,12,11,5,3,'graniteLt');
    if(ctx.hi) for(const k of [-1,1]) {
      const d=index%2?11:0;
      if(!d&&k<0) continue;
      face(d*k,8,20+h,9,8,5,wall);
      face(d*k,12,21+h,6,1,4,pale);
      face(d*k,12.6,21+h,4,1,3,'slateBlue');
      const [u,v]=local(d*k,8,0);
      p.roof(u,v,h+25,11,11,4,index%2?zinc:'terracottaDk',angle+PI/2);
    }
    face(0,13,15,8,2,14,'woodDark');
    face(0,16,13,11,6,3,'graniteLt');
    face(0,16,30,12,8,2,wall);
    for(const s of [-1,1]) face(5*s,19,15,1.4,1.4,15,pale);
  }
  for(const [i,row] of [
    [-49,76,48,22,1.66],[-41,19,52,25,1.48],[-58,-39,50,20,1.38],
    [53,73,49,24,-1.42],[48,15,50,21,-1.74],[72,-41,48,23,-1.36],
    [-95,29,47,20,1.57],[99,9,51,25,-1.57]
  ].entries()) cottage(...row,i);
  p.slab(-16,-84,12,77,37,37,'limestone');
  p.roof(-16,-84,49,82,42,29,zinc);
  for(let i=-2;i<=2;i++) {
    p.slab(-17+i*13,-65,24,5,2,16,'slateBlue');
    p.slab(-13+i*13,-63,12,3,6,32,'graniteLt');
  }
  p.slab(26,-84,12,27,37,72,'whitewash');
  for(const x of [20,32]) p.slab(x,-65,63,5,2,12,shadow);
  for(const s of [-1,1]) {
    for(const j of [-1,1])p.slab(26+13.5*s,-84+j*6,63,2,6,12,shadow);
    p.slab(26,-84,54+s*6,30,39,2,'limestone');
  }
  p.arch(26,-64,12,18,29,5,'limestone');
  p.slab(26,-65,12,13,2,21,'woodDark');
  p.clock(26,-65,40,5.7);
  for(let i=-2;i<=2;i++)p.slab(-19+12*i,-103,23,6,2,17,'slateBlue');
  p.slab(26,-84,83,31,40,3,pale);
  p.spire(26,-84,86,20,39,'verdigris');
  p.cross(26,-84,124);
  for(const [x,z] of [[-87,-60],[-75,85],[90,65],[58,-86]]) p.tree(x,z,12,'broadleaf',0.55);
}

function bryggen(ctx) {
  const p=town(ctx,'graniteLt'), boat=waterfront(ctx,p,'woodWarm');
  for(const [x,z,r,h] of [[-69,-63,42,98],[-14,-76,55,135],[42,-72,53,109],[85,-52,38,81]]) {
    addRelief(ctx,'rolling',x/1000,z/1000,r/1000,h/1000,x*0.03,'forestDark','olive');
  }
  for(let i=-5;i<=5;i++) p.tree(i*19,-41,12,'pine',0.72+0.17*cos(i*4));
  const walls=['brick','ochrePlaza','whitewash','terracottaDk','adobe','crimson','ochrePlaza'];
  for(const [i,wall] of walls.entries()) {
    const x=(i-3)*32, front=34+cos(2*i)*3, h=[47,58,52,54,48,62,51][i], y=17+h;
    const length=69+4*(i%3), mid=front-length/2;
    p.slab(x,mid,12,30,length,5,'woodDark');
    p.slab(x,mid,17,28,length,h,wall);
    // Colour continues up the gable wall under a separate tile covering.
    p.roof(x,mid,y,length,28,19,wall,PI/2);
    const cap=i%2?'terracottaDk':zinc;
    for(const s of [-1,1]) {
      const panel=p.slab(x+s*7.7,mid,y+8.5,26,length+4,2,cap);
      panel.rotation.z=-s*0.91;
      p.truss([x+s*16,front+2,y-1],[x,front+2,y+20],2,2,'woodDark');
      p.slab(x+s*13,front,17,1.8,2,h,'woodDark');
    }
    for(let j=0;j<3;j++) {
      const level=17+j*h/3;
      for(const dx of [-8.5,0,8.5]) {
        const hatch=dx===0;
        if(ctx.hi) p.slab(x+dx,front,level+2,hatch?8:6,2,hatch?13:10,pale);
        p.slab(x+dx,front+1,level+3,hatch?6:4.5,2,hatch?11:7,hatch?'woodDark':'windowAmber');
      }
      p.slab(x,front+1,level,28,2,1.5,i%2?pale:'woodDark');
    }
    p.slab(x,front+1,y,6,2,8,shadow);
    p.slab(x,front+4,y+10,2,11,2,'woodDark');
    if(ctx.hi) p.slab(x,front+9,y+1,0.7,0.7,10,'woodDark');
    if(i===0||i===walls.length-1) {
      // Timber galleries on the two exposed alley elevations. Each storey
      // has a wider loading door under the hoist and smaller leaded lights.
      const sign=i===0?-1:1, face=x+sign*14, bay=length/5;
      for(let k=0;k<=5;k++) p.slab(face,front-k*bay,17,2,1.7,h,'woodDark');
      for(let j=0;j<3;j++) {
        const level=17+j*h/3;
        p.slab(face,mid,level,2.8,length,1.5,'woodDark');
        for(let k=0;k<5;k++) {
          const z=front-(k+.5)*bay;
          if(k===1) {
            p.slab(face,z,level+1,2,9,13,pale);
            p.slab(face+sign,z,level+1,1.3,7,12,'woodDark');
            if(ctx.hi) p.truss([face+1.8*sign,z-3,level+2],[face+1.8*sign,z+3,level+12],.9,.9,'woodWarm');
          } else {
            p.slab(face,z,level+4,2,7,9,pale);
            p.slab(face+sign,z,level+5,1,5.5,7,(k+j)%3?'windowAmber':'slateBlue');
            if(ctx.hi) {
              p.slab(face+1.5*sign,z,level+5,.6,.6,7,pale);
              p.slab(face+1.5*sign,z,level+9,.6,6,.6,pale);
            }
          }
        }
      }
      p.slab(face,mid,y-1.5,3,length+3,2,'woodDark');
      p.slab(face+4*sign,front-1.5*bay,y-3,10,2,2,'woodDark');
      p.truss([face,front-1.5*bay,y-10],[face+8*sign,front-1.5*bay,y-2],1,1,'woodDark');
    }
  }
  for(let i=-8;i<=8;i++) p.slab(i*13,48,13,12.7,35,4,'woodWarm');
  for(const x of [-82,-74,-10,63]) {
    p.round(x,49,17,3.6,9,'woodDark');
    p.round(x,49,19,4,4,'adobe');
  }
  for(const x of [-75,55]) {
    p.slab(x,80,15,17,32,3,'woodWarm');
    for(const s of [-1,1]) p.round(x+s*6,92,0,2,22,'woodDark');
  }
  boat(-9,96,42,'terracottaDk',false);
}

function nicosia(ctx) {
  const p=town(ctx,'olive'), sector=2*PI/11, ground=31;
  const along=(a,u,v)=>[sin(a)*v+cos(a)*u,cos(a)*v-sin(a)*u];
  // Follow the actual outline of the projecting salients around the whole
  // city. Each offset moves both faces AND shoulders in from the ditch.
  function trace(d) {
    const plan=[];
    for(let j=0;j<11;j++){
      const a=(j+.5)*sector;
      for(const [u,v] of [[-13-d,104+d],[-18-d,110],[-19-d,119],[-16-d,124],
        [0,141+1.45*d],[16+d,124],[19+d,119],[18+d,110],[13+d,104+d]])
        plan.push(along(a,u,v));
    }
    return plan;
  }
  function outline(path,points){
    for(const [j,[x,z]] of points.entries()){
      if(j===0)path.moveTo(x/1000,-z/1000);
      else path.lineTo(x/1000,-z/1000);
    }
    path.closePath();
    return path;
  }
  function belt(y,h,d,key,rim=0) {
    attachMesh(ctx,'venetian-trace-'+y,()=>{
      const wall=outline(new Shape(),trace(d)), court=new Path();
      if(rim)outline(court,trace(d-rim).reverse());
      else outline(court,Array.from({length:33},(_,i)=>along(-i*sector/3,0,88)));
      wall.holes.push(court);
      return new ExtrudeGeometry(wall,{depth:h/1000,curveSegments:15,bevelEnabled:false}).rotateX(-PI/2);
    },key,0,y/1000,0);
  }
  p.round(0,0,11,93,ground-11,'travertine');
  belt(11,6,2.4,'adobe');
  belt(17,9,1.4,'sandstone');
  belt(26,8,.45,'sandstone');
  belt(34,1.6,1,'travertineLt');
  belt(35.6,1.4,-.1,'travertine');
  belt(37,3,-.1,'travertine',3.4);
  belt(40,1.1,.35,'limestone',4.2);

  // Random bond in local limestone, grouped into one mesh per course.
  // The staggered faces stand just proud of the battered scarp.
  if(ctx.hi)for(let row=0;row<5;row++){
    const y=13.3+row*4.12, plan=trace(row===0?2.4:row<3?1.4:.45);
    attachMesh(ctx,'cyprus-ashlar-'+row,()=>{
      const stones=[];
      for(let i=0;i<plan.length;i++) {
        const [x,z]=plan[i],[u,v]=plan[(i+1)%plan.length];
        const l=Math.hypot(u-x,v-z),dx=(u-x)/l,dz=(v-z)/l;
        const point=(s,t)=>[x+dx*s-dz*t,z+dz*s+dx*t];
        const count=Math.ceil(l/7.6);
        for(let k=0;k<count;k++) {
          const phase=(i*11+row*13+k*17);
          if(sin(phase*3.8)<-.18)continue;
          const a=k*l/count+.25,b=(k+1)*l/count-.25;
          const lip=.33+.14*sin(phase);
          stones.push(outline(new Shape(),[point(a,-.5),point(a,lip),point(b,lip),point(b,-.5)]));
        }
      }
      return new ExtrudeGeometry(stones,{depth:.0037,bevelEnabled:false}).rotateX(-PI/2);
    },['sandstone','adobe','travertine','adobe','travertine'][row],0,y/1000,0);
  }
  // Recessed grassy gun platforms, cypress and oil lamps above the moat.
  for(let j=0;j<11;j++){
    const a=(j+.5)*sector;
    const [x,z]=along(a,0,114);
    p.oval(x,z,36.9,13,15,.94,'olive',a);
    p.slab(x,z,37.7,3,31,.38,'sandLight',a);
    for(const s of [-1,1]){
      const [u,v]=along(a,s*8,110+(j%3)*4);
      if((j+s)%3===0)p.tree(u,v,37,'broadleaf',.28);
      else if(ctx.hi||s>0)p.oval(u,v,42,2.2,2.35,7+j%5,'forestDark');
      if(ctx.hi)p.oval(...along(a,s*9,117),38,3,4,2,'emerald',a);
    }
    p.round(...along(a,0,132),37,1.1,5,'ironDark');
    p.round(...along(a,0,132),42,1.45,2,'lanternWarm');
  }
  // Three dressed gatehouses with deep voussoirs and paired lanterns.
  for(const j of [0,4,8]){
    const a=j*sector, f=p.elevation(0,0,a);
    f(0,106,12,23,4,21,shadow);
    p.arch(...along(a,0,110),12,26,23,6,'travertineLt',a);
    f(0,108,35,28,11,5,'travertine');
    f(0,108,40,31,13,1.7,pale);
    f(0,113.9,35.5,8,1.4,4,'ironBronze');
    f(0,114.9,36.4,4,.7,2,'museumBrass');
    if(ctx.hi)for(let k=-4;k<=4;k++){
      const t=k*PI/10;
      const [x,z]=along(a,10.7*sin(t),113.7);
      const mesh=p.slab(x,z,22.8+9.15*cos(t),2.9,1.8,3.1,k%2?'travertine':pale,a);
      mesh.rotation.order='YXZ';
      mesh.rotation.z=-t;
    }
    for(const s of [-1,1]){
      f(s*12,112,12,3,5,23,'limestone');
      for(const h of [13,22,33])f(s*12,112,h,4,6,2,pale);
      f(s*11,115,23,1.6,2,3,'lanternWarm');
      f(s*10,131,12,2,34,1.9,'travertine');
    }
    f(0,131,12,18,35,1,'sandLight');
    f(0,80,ground,10,19,.35,'sandLight');
  }

  // Büyük Han. The two-storey arcades wrap the court rather than being
  // printed onto a flat facade. A domed mescit sits above the fountain.
  const hx=-25,hz=22;
  for(let j=0;j<4;j++){
    const a=j*PI/2,wall=p.elevation(hx,hz,a);
    const at=(u,v)=>{const [x,z]=along(a,u,v);return [hx+x,hz+z];};
    wall(0,23,ground,35,11,18,'travertine');
    wall(0,23,49,46,13,1,'travertineLt');
    wall(0,22,39.5,46,16,1.2,pale);
    for(let i=-2;i<=2;i++){
      const u=i*9.2;
      if(i===2)wall(u,23,ground,11,11,18,'travertine');
      addDome(ctx,.00455,.69,ctx.hi?10:7,4,'graniteLt',at(u,23)[0]/1000,.05,at(u,23)[1]/1000);
      if(ctx.hi)wall(u+3.5,26,49,1.6,1.6,5+i%3,'sandstone');
      wall(u,28.6,42.2,2.6,1.1,4,(i+j)%3===0?'windowAmber':shadow);
      if(i===0&&j%2===0){
        wall(0,29,ground,9,2,10,shadow);
        p.arch(...at(0,31),ground,12,12,3,'limestone',a);
      } else if(ctx.hi)wall(u,28.6,33,2,1.1,4,'woodDark');
      if(Math.abs(i)>1)continue;
      for(const h of [ground,40]){
        p.arch(...at(u,15.4),h,9.2,9,2.2,'limestone',a);
        wall(u,17.4,h+.4,8,1,7,'woodDark');
        if(ctx.hi)wall(u,16.8,h+1,3.5,1,5,i?'windowAmber':shadow);
      }
    }
  }
  p.round(hx,hz,ground,7,2,pale);
  for(const s of [-1,1])p.arch(hx,hz+s*3.3,33,9,7,2,'travertineLt');
  p.round(hx,hz,40,5,6,'limestone');
  addDome(ctx,.006,.72,10,4,zinc,hx/1000,.046,hz/1000);

  // Selimiye's former Gothic cathedral: pointed clerestory, paired
  // buttresses, polygonal apse and two pencil minarets on the west front.
  p.slab(20,-41,ground,55,28,26,'travertine');
  p.round(48,-41,ground,12.6,24,'limestone');
  p.spire(48,-41,55,13,7,'sandstone');
  p.roof(20,-41,57,57,30,10,'sandstone');
  for(const side of [-1,1]){
    for(let i=-2;i<=2;i++){
      const x=20+i*9.4,z=-41+side*14;
      p.slab(x,z,38,5,2,16,i===0?'windowAmber':shadow);
      addArchedWall(ctx,.0085,.02,.002,.0054,.017,'travertineLt',x/1000,.036,(z+side*2)/1000,0,1,1,1,{pointed:true});
      p.slab(x,z+side*3,37,.8,1,14,'limestone');
      p.slab(x+4.6,z,ground,2.5,8,27,'travertineLt');
      p.spire(x+4.6,z+side*2,58,1.8,5,'limestone');
    }
    const z=-41+side*13;
    p.round(-6,z,ground,5,24,'limestone',6);
    p.round(-6,z,55,3.1,34,'travertineLt',4.2);
    p.round(-6,z,77,5.4,3,'travertine',3.3);
    p.round(-6,z,80,5.3,2,'limestone');
    p.round(-6,z,88,3.6,1.4,pale);
    p.spire(-6,z,89,3.8,16,zinc,12);
    p.round(-6,z,104,.55,3,'gold');
    if(ctx.hi)for(let k=0;k<10;k++)
      p.slab(-6+sin(.2*PI*k)*5,z+cos(.2*PI*k)*5,80,.9,1,2.8,'travertine',k*PI*.2);
  }
  p.slab(-8,-41,ground,2,14,16,shadow);
  p.arch(-10,-41,ground,18,19,4,'limestone',-PI/2);
  p.oval(-8,-41,54,1,4.6,4.6,'operaGlass');
  for(const a of [0,PI/3,-PI/3])p.truss([-9,-41+4*sin(a),54+4*cos(a)],[-9,-41-4*sin(a),54-4*cos(a)],.65,.7,pale);

  // Narrow lanes with shuttered plaster houses, projecting timber bays
  // and the broken roofline of the old bazaar.
  const lanes=[[-65,-30],[-52,-44],[-35,-50],[-33,-30],[-21,-67],[1,-70],[18,-70],[36,-66],
    [68,-15],[46,19],[46,35],[62,39],[-16,72],[-70,18],[-70,1],[-44,59],[-30,70],
    [30,63],[19,-4],[69,0],[21,44],[19,24],[38,-6],[54,-1],[15,67],[-70,-15],[-65,35],[66,17]];
  for(const [j,[x,z]] of lanes.entries()){
    const a=j%3===0?.18:j%3===1?-.12:0,w=12+j%4,h=11+(j*7)%10;
    const face=p.elevation(x,z,a);
    face(0,0,ground,w,12,h,[pale,'travertineLt','ochrePlaza','whitewash','adobe'][j%5]);
    if(j%4)p.roof(x,z,ground+h,w+1,13,4,j%3?'terracotta':'terracottaDk',a);
    else face(0,0,ground+h,w+1,13,1.5,'travertineLt');
    if(ctx.hi)face(0,6,ground,3,1,6,'woodDark');
    if(ctx.hi&&j%2)face(0,7,ground+h*.48,w-2,4,6,'woodWarm');
    for(const side of [-1,1])face(w*.24*side,ctx.hi&&j%2?9:6,ground+h*.5+1,2.6,1,3.8,(j+side)%4?shadow:'windowAmber');
    if(ctx.hi)face(w/2,0,ground+h*.5,1,4,4,'slateBlue');
  }
  for(const [x,z] of [[-49,-15],[33,9],[73,29],[7,56],[-58,47],[-58,-54],[47,52],[58,-23],[-34,-66],[-19,-18]])p.tree(x,z,ground,'broadleaf',.29);
}

function lviv(ctx) {
  const p=town(ctx,'graniteLt');
  // Townhouses step along three sides, leaving the near arcade visible.
  for(const side of [-1,0,1]) {
    const yaw=side*PI/2, face=p.elevation(side*88,side?0:-91,-yaw);
    for(let i=-2;i<=2;i++) {
      const u=i*33, index=i+2+2*(side+1), h=45+7*(index%3);
      const wall=paints[index%6];
      face(u,0,12,32,29,h,wall);
      const x=side?side*88:u, z=side?side*u:-91;
      p.roof(x,z,12+h,33,32,13,index%2?zinc:'terracottaDk',yaw);
      face(u,0,11+h,32,32,3,pale);
      // Both street and courtyard elevations are visible from the orbit.
      for(const dx of [-9,0,9])for(const y of [17,31,45]){
        face(u+dx,-15,y,5,2,8,(y+index)%3?'operaGlass':'windowAmber');
        face(u+dx,-16,y-1,7,3,1,pale);
      }
      for(const dx of [-16,16])for(const y of [28,42]){
        face(u+dx,0,y,2,6,9,'windowAmber');
      }
      face(u,15,12,11,2,14,'woodDark');
      for(const dx of [-9,0,9]) {
        face(u+dx,15,30,5,2,9,'windowAmber');
        face(u+dx,15,43,5,2,9,'operaGlass');
      }
      if(index%2) {
        face(u,17,27,24,7,2,pale);
        face(u,20,32,24,1,1.4,'gold');
        for(const dx of [-11,0,11]) face(u+dx,20,29,1,1,4,'ironDark');
      } else face(u,18,25,29,9,3,index%4?'crimson':'emerald');
    }
  }
  for(const side of [-1,1]) {
    for(const s of [-1,1]) for(const u of [-9,0,9])for(const y of [18,32,45]){
      const x=88*s;
      p.slab(x+u,side*82.6,y,5,2,8,y===32?'windowAmber':'archShadow');
      p.slab(x+u,side*83.2,y-1,7,2,1.4,pale);
    }
  }
  p.slab(0,-9,12,94,53,40,'travertineLt');
  p.roof(0,-9,52,98,59,18,'verdigris');
  for(let i=-3;i<=3;i++) {
    p.arch(i*13,21,12,13,21,7,'limestone');
    p.slab(i*13,18,37,6,2,12,'windowAmber');
    p.slab(i*13,23,33,13,5,3,pale);
  }
  p.slab(0,4,44,28,29,83,'marbleWarm');
  for (const y of [67,98,124]) p.slab(0,4,y,33,34,4,'limestone');
  for(const x of [-7,0,7]) p.slab(x,19,77,3,2,14,shadow);
  p.clock(0,19,112,9);
  // Clock faces also serve the streets to the north, east and west.
  for (const [u,v] of [[1,0],[-1,0],[0,-1]]) {
    const f=p.elevation(14*u,4+15*v,Math.atan2(u,v));
    for(const j of [-7,0,7])f(j,.4,77,3,1.7,14,shadow);
    for(const [r,d,m] of [[9,1,'gold'],[7.2,1.45,'whitewash']]){
      p.oval(14*u,4+15*v,112,u?d:r,v?d:r,r,m);
    }
    for(const [w,h] of [[-4,3],[2,6]])p.truss([15.6*u,4+16.6*v,112],
      [15.6*u+w*v,4+16.6*v-w*u,112+h],1,1,shadow);
  }
  for (const s of [-1,1]) for (let j=-2;j<=2;j++) {
    p.slab(j*7,4+s*15,128,4,3,5,pale);
    if(Math.abs(j)<2) p.slab(s*15,4+j*7,128,3,4,5,pale);
  }
  p.round(0,4,127,1,28,'ironBronze');
  p.slab(9,4,144,18,1,5,'gold');
  p.slab(9,4,149,18,1,5,'slateBlue');
  for (const x of [-52,52]) for(const z of [-58,63]) {
    p.round(x,z,12,14,4,'limestone');
    p.round(x,z,16,12,1.6,'turquoise');
    p.round(x,z,17,3,10,'granite');
    p.oval(x,z,30,2.8,2.8,6,'verdigris');
    p.oval(x,z,37,2,2,2,'verdigris');
  }
  for (const x of [-73,73]) {
    p.tree(x,87,12,'broadleaf',0.58);
    for(const u of [-12,12]) {
      p.round(x+u,83,12,1,16,'woodDark');
      p.spire(x+u,83,28,10,5,'crimson');
    }
  }
}

function riga(ctx) {
  const p=town(ctx,'travertineLt');
  // St Peter's copper lanterns rise behind the stepped guildhall gables.
  p.slab(-36,-63,12,79,43,56,'brick');
  p.roof(-36,-63,68,81,45,22,'terracottaDk');
  p.slab(-43,-55,63,28,28,53,'brick');
  for(const x of [-50,-43,-36]) p.slab(x,-41,91,4,2,17,shadow);
  for(const [y,r,h] of [[115,19,17],[136,13,15],[155,9,9]]) {
    p.round(-43,-55,y,r*0.64,h,'verdigris',r);
    p.round(-43,-55,y+h,r*0.7,5,'ironBronze');
    p.round(-43,-55,y+h+1,r*0.82,2,'verdigris');
  }
  p.spire(-43,-55,168,7,27,'verdigris');
  p.oval(-43,-55,196,2.5,2.5,3,'gold');
  for(const [x,h] of [[-59,60],[-4,73]]) {
    p.slab(x,7,12,52,61,h,'brick');
    p.roof(x,5,12+h,58,52,37,'terracottaDk',PI/2);
    for (let i=0;i<6;i++) {
      const w=54-i*8, y=12+h+6*i;
      p.slab(x,39,y,w,6,6,'brick');
      p.slab(x,39,y+5,w+1,7,1.6,pale);
      for(const s of [-1,1]) p.oval(x+s*(w/2-2),42,y+7,1.6,1.6,2,'gold');
    }
    p.slab(x,40,h+47,1.2,1.2,11,'gold');
    p.truss([x-5,40,h+54],[x+7,40,h+57],1.3,1.3,'gold');
    for(const dx of [-18,-6,6,18]) {
      p.arch(x+dx,39,12,12,20,5,'travertine');
      for(const y of [37,54]) {
        p.slab(x+dx,38,y,7,2,12,'operaGlass');
        if (ctx.hi) p.slab(x+dx,40,y,1,2,12,pale);
      }
      p.slab(x+dx,39,50,10,4,2,pale);
    }
    p.slab(x,39,32,54,5,3,pale);
    p.clock(x,43,h+24,8);
  }
  // Alberta Street turns the corner onto the square. Alternating blue
  // tile, plaster masks and narrow oriels continue around both elevations.
  for (const [i,z] of [-57,-14,29].entries()) {
    const top=[94,105,97][i];
    const plaster=i===2?'pastelBlue':i===1?pale:'ochrePlaza';
    p.slab(77,z,12,58,42,top-12,plaster);
    p.slab(77,z,top,61,44,3,pale);
    p.roof(77,z,top+3,46,61,16,zinc,PI/2);
    for(const j of [-1,0,1]) {
      const v=z+13*j;
      p.slab(47,v,33,4,11,top-32,pale);
      for(let k=0;k<3;k++) p.slab(47,v,36+17*k,6,7,12,(k+j)%2?'operaGlass':'windowAmber');
      p.arch(46,v,12,13,21,4,pale,PI/2);
      // Glass shopfronts below the piano nobile. The middle house has
      // two projecting bays, its neighbours a single faceted oriel.
      const bay=i===1?j!==0:j===0;
      const depth=bay?9:1.5, face=106+depth, width=bay?13:11;
      p.slab(106,v,13,2,11,17,j?'slateBlue':'woodDark');
      p.arch(109,v,12,13,21,4,pale,PI/2);
      p.slab(108,v,13,1.3,1,16,'ironBronze');
      p.slab(108,v,25,1.4,10,1.2,'museumBrass');
      p.slab(106+depth/2,v,34,depth,width,top-36,bay?pale:plaster);
      if(bay) {
        p.slab(111,v,32,13,15,3,'limestone');
        for(const s of [-1,1]) {
          p.truss([107,v+s*4,26],[115,v+s*4,33],2.8,2.8,'limestone');
          p.slab(face,v+5.4*s,35,2.5,2,top-36,'marble');
        }
        p.slab(111,v,top-2,13,15,3,'limestone');
        p.spire(111,v,top+1,10,i===1?13:16,'verdigris');
        p.oval(111,v,top+(i===1?14:17),1.5,1.5,2,'gold');
      }
      for(let k=0;k<3;k++) {
        const y=36+17*k, glass=(k+j+i)%2?'slateBlue':'windowAmber';
        p.slab(face,v,y,1.7,8.8,12,glass);
        p.slab(face+1,v,y,1,1,12,pale);
        p.slab(face+1,v,y+8,1,9,1,pale);
        p.slab(face,v,y-1.8,4,width+1,1.8,'limestone');
        if(bay) for(const s of [-1,1])p.slab(111,v+s*6.5,y,5.5,1,12,glass);
      }
      if(bay||i===1) {
        // A projecting stucco mask and curling foliage over the top light.
        p.oval(face+1,v,top-6,2.7,3.6,5.1,'limestone');
        p.oval(face+3.4,v,top-6,1,1,1.9,pale);
        for(const s of [-1,1]) {
          p.oval(face+3.1,v+1.6*s,top-5,.7,.85,.6,'ironBronze');
          p.truss([face,v+3*s,top-6],[face+1,v+6*s,top-1],1.5,1.5,'verdigris');
        }
      }
    }
    p.slab(107,z,30,6,43,3,'limestone');
    p.slab(107,z,top-1,6,43,2,'marbleWarm');
    for(const s of [-1,1]) {
      p.slab(77,z+s*20,12,62,3,top-12,pale);
      p.oval(45,z+s*12,top-7,4,4,6,'limestone');
    }
  }
  // Broad glazed bow windows and a crowning fan framed by two sphinxes.
  p.slab(77,52,12,55,4,85,'pastelBlue');
  p.slab(77,55,12,18,3,23,'woodDark');
  p.arch(77,57,12,20,25,5,pale);
  for(const s of [-1,1]) {
    const x=77+s*19;
    p.slab(x,56,12,18,10,68,pale);
    p.slab(x,62,12,10,2,16,'operaGlass');
    for(let j=0;j<3;j++) {
      const y=32+j*17;
      p.slab(x,63,y,14,3,12,(s+j)%2?'windowAmber':'operaGlass');
      p.slab(x,65,y,1,2,12,pale);
      p.slab(x,61,y-2,21,11,2,'limestone');
      p.slab(77+s*5,56,y,6,2,12,'operaGlass');
      if(ctx.hi) p.oval(x,65,y+13,3,1.5,2,'gold');
    }
    for (const u of [-8,8]) p.slab(x+u,64,29,2,3,54,'marble');
    p.slab(x,59,82,21,15,4,'limestone');
    p.oval(x,59,92,7,5,9,pale);
    for (const k of [-1,1]) {
      p.oval(x+k*2.4,64,94,1.4,0.8,1,'ironBronze');
      p.truss([x+s*6,60,93],[x+s*9,59,108],2,3,pale);
    }
    p.oval(x,64,91,1.5,2,3,'limestone');
    p.round(x,57,99,4,7,pale);
    p.oval(x,57,108,3.5,3.5,4,'gold');
  }
  p.oval(77,56,94,13,5,15,pale);
  p.oval(77,61,94,10,2,11,'slateBlue');
  for(let i=-2;i<=2;i++) {
    p.truss([77,64,86],[77+9*sin(i*.62),64,94+10*cos(i*.62)],1.3,1.3,pale);
    p.oval(77+11*sin(i*.62),61,94+13*cos(i*.62),1.5,1.5,1.5,'gold');
  }
  for(const x of [-104,30,95]) {
    p.round(x,81,12,1.2,21,'ironDark');
    p.oval(x,81,35,3,3,4,'lanternWarm');
    p.spire(x,81,38,3.5,3,'ironDark');
  }
  p.round(-32,78,12,10,6,'graniteLt');
  p.round(-32,78,18,5,14,pale);
  p.oval(-32,78,40,4,4,10,'verdigris');
  p.oval(-32,78,52,3,3,3,'verdigris');
  p.truss([-32,78,43],[-42,78,58],2.3,2.3,'verdigris');
}

function bangui(ctx) {
  const p=town(ctx,'olive'), boat=waterfront(ctx,p,'adobe');
  for(const [x,z,r,h] of [[-72,-59,41,42],[-19,-82,48,78],[40,-78,44,63],[82,-53,36,49]]) {
    addRelief(ctx,'rolling',x/1000,z/1000,r/1000,h/1000,z*0.03,'forestDark','emerald');
  }
  p.slab(-34,0,12,113,86,3,'travertine');
  p.slab(-34,-9,15,64,75,49,'brick');
  p.roof(-34,-9,64,80,67,21,'terracottaDk',PI/2);
  p.slab(-34,29,15,54,5,49,'brick');
  p.roof(-34,29,64,6,54,21,'brick',PI/2);
  p.cross(-34,29,84);
  for (const s of [-1,1]) {
    const x=-34+s*35;
    p.slab(x,18,15,22,28,84,'brick');
    for(const dx of [-9,9]) p.slab(x+dx,33,15,3,5,88,'terracottaDk');
    for (const y of [16,44,72]) {
      p.slab(x,32,y,14,2,20,y===44?'windowAmber':shadow);
      p.arch(x,34,y,16,23,3,'brick');
      p.slab(x,36,y+22,19,4,1.8,'terracotta');
      if(ctx.hi) for(const dx of [-3,0,3]) p.slab(x+dx,34,y,1,2,14,'ironBronze');
    }
    p.slab(x,18,99,25,31,3,'terracottaDk');
    p.slab(x,18,102,20,25,2,'sandstone');
    p.truss([-34,33,85],[-34+s*27,33,64],3,3,'terracottaDk');
    for(const z of [-38,-24,-10]) {
      p.slab(-34+s*33,z,15,5,4,40,'terracottaDk');
      p.slab(-34+s*32,z+6,26,2,4,21,'slateBlue');
    }
  }
  for(let i=-1;i<=1;i++) {
    p.slab(-34+i*15,32,15,13,2,21,shadow);
    p.arch(-34+i*15,35,15,15,25,6,'brick');
  }
  for (let i=-2;i<=2;i++) {
    p.slab(-34+i*8,32,44,6,2,14,'windowAmber');
    p.slab(-34+i*8,34,44,1,1,14,'woodDark');
    p.arch(-34+i*8,33,43,8,18,2,'terracottaDk');
  }
  // Boganda Museum, a shaded street gallery opposite the brick nave.
  p.slab(67,-3,12,73,52,6,'limestone');
  p.slab(67,-10,18,64,29,28,'ochrePlaza');
  p.roof(67,-3,46,79,56,14,zinc);
  for(let i=-2;i<=2;i++) {
    p.slab(67+13*i,5,20,7,2,18,i?'slateBlue':'woodDark');
    p.slab(67+15*i,19,18,3,3,28,pale);
  }
  p.slab(67,19,43,70,5,4,pale);
  for (const x of [-104,22,100]) p.tree(x,14,12,'tropical',0.78);
  for (const x of [-91,4,52,85]) p.tree(x,47,14,'palm',0.67);
  for(let i=0;i<4;i++) p.slab(-34,40+i*5,12,27,7,5,'sandLight');
  // A narrow landing between the two long trading pirogues.
  p.slab(-4,82,15,14,37,3,'woodWarm');
  for (const x of [-10,2]) p.round(x,95,0,1.6,22,'woodDark');
  for(const x of [-102,-70,19,50,80,101]) {
    p.round(x,62,12,1.1,16,'ironDark');
    p.slab(x,62,28,3.5,3.5,5,'lanternWarm');
    p.slab(x,62,33,5,5,1.4,'ironDark');
  }
  boat(-55,85,38,'vermilion',true);
  boat(53,91,42,'slateBlue',true);
  boat(-13,117,43,'woodDark',true);
}

export const builders = {
  rauma_town: rauma,
  bryggen_wharf: bryggen,
  nicosia_walls: nicosia,
  lviv_rynok: lviv,
  riga_centre: riga,
  bangui_quay: bangui
};

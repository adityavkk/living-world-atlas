import { Shape, ShapeGeometry } from 'three';
import { addArchedWall, addPyramid, attachMesh } from './primitives.js';
import { terrainStrips } from './nature-relief.js';

const {PI,sin,cos,hypot,atan2,ceil,abs,sqrt}=Math;
const rock='limestone',warm='travertine',pale='travertineLt',dark='archShadow',slate='slateRoof';

// Profiles in millimetres. Each break in the profile is also a station on
// the summit trail, so the steps follow the same rock as the walls.
function relief(ctx,tag,stations,depth,green){
  const strips=terrainStrips(ctx,'castle-crag-'+tag+'-'+ctx.hi);
  function summit(x){
    const i=stations.findIndex(([u])=>u>=x);
    if(i<1)return 11;
    const [u,y]=stations[i-1],[v,h]=stations[i];
    return y+(h-y)*(x-u)/(v-u);
  }
  const count=ctx.hi?78:44;
  let last;
  for(let i=0;i<=count;i++){
    const x=284*i/count-142, h=summit(x),w=sqrt(1-(x/145)**2);
    const face=depth*w,cut=sin(x*.36)+.63*cos(x*.71),rim=face*(1+.048*cut);
    const base=(h-11)/90;
    const pt=(z,t,drift=0)=>[(x+drift*base)/1000,(11+(h-11)*t)/1000,z/1000];
    if(!green){
      // Tilt bedding across the ridge. Broken spurs project from the face,
      // with talus widening toward the wooded foot of the cliff.
      const spur=w*(6*sin(.108*x)+3*cos(.211*x)+2*cut);
      const shelf=rim+spur,band=.46+.11*sin(x*.048)+cut*.034;
      const toe=w*(depth+34+6*cos(.066*x)+spur*.55);
      const row=[pt(-115*w,0),pt(-91*w,.29+.06*cut),pt(-rim-9*w,.78,2),
        pt(-rim,1),pt(rim,1),pt(shelf+6*w,.88,2),pt(shelf+9*w,band+.13,5),
        pt(shelf+7*w,band+.08,6),pt(shelf+14*w,band,6),
        pt(shelf+19*w,.22+.031*cut,9),pt(toe,.08+.045*cos(x*.14),7),
        pt(w*(116+9*cos(x*.065)),0)];
      strips.join(last,row,['olive','emeraldLt',rock,warm,rock,
        rock,'graniteLt',rock,spur>0?rock:'graniteLt','olive','olive']);
      last=row;
      continue;
    }
    const ledge=.59+.05*sin(.085*x)+.027*cut;
    const row=[pt(-112*w,0),pt(-94*w,.21+.04*cut),pt(-face*1.1,.78,2),pt(-rim,1),
      pt(rim,1),pt(rim+3*w,.95),pt(rim+6*w+.9*cut,ledge,4),pt(rim+10*w+cut,ledge-.055,4),
      pt(rim+10*w,.42,6),pt(rim+18*w+1.8*cut,.21,6),pt(103*w,0)];
    strips.join(last,row,['olive','forestDark',green?'olive':'graniteLt',green?'olive':pale,
      rock,cut>0?'graniteLt':'limestone',warm,cut<0?'granite':'graniteLt','limestone','olive']);
    last=row;
  }
  strips.finish();
  return summit;
}

// Build masonry between two corners, including the joints at oblique turns.
function wall(p,a,b,bottom,top,mat,merlons=false,width=5){
  const [x,z]=a,[u,v]=b, l=hypot(u-x,v-z), angle=atan2(z-v,u-x);
  p.slab((x+u)/2,(z+v)/2,bottom,l+1.6,width,top-bottom,mat,angle);
  p.slab((x+u)/2,(z+v)/2,top,l+2,width+1,1.7,rock,angle);
  const count=ceil(l/8);
  if(merlons)for(let i=0;i<count;i++){
    const t=(i+.5)/count;
    p.slab(x+(u-x)*t,z+(v-z)*t,top+1.7,l/count*.57,width,4.5,mat,angle);
  }
}
function tower(ctx,p,x,z,y,w,h,roof,flag){
  const top=y+h;
  p.slab(x,z,y-8,w,w,h+8,warm);
  p.slab(x,z,top-16,w+1.8,w+1.8,2,pale);
  for(let i=0;i<4;i++){
    const a=i*PI/2,c=cos(a),s=sin(a);
    const pos=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
    for(const sign of [-1,1]){
      const u=sign*w*.19;
      p.slab(...pos(u,w*.5),top-13,w*.16,2,9,i===1?'windowAmber':dark,a);
      if(ctx.hi&&w>=24){
        const [b,d]=pos(u,w*.5+1.3);
        addArchedWall(ctx,.008,.011,.0018,.005,.0095,pale,b/1000,(top-13)/1000,d/1000,a);
      }
      p.slab(...pos(u,w*.5),y+h*.36,1.6,1.4,6,dark,a);
    }
    for(let k=-2;k<=2;k++)p.slab(...pos(k*w*.2,w*.5),top-4,2,4,4,pale,a);
    if(!roof)for(let k=-1;k<=1;k++)p.slab(...pos(k*w*.39,w*.49),top+2,w*.21,4,6,warm,a);
  }
  p.slab(x,z,top,w+5,w+5,2,pale);
  if(roof)addPyramid(ctx,(w+6)/2000,roof/1000,'terracottaDk',x/1000,(top+2)/1000,z/1000);
  if(!flag)return;
  p.round(x,z,top+roof+1,.68,23,'ironDark');
  for(const i of [0,1])p.slab(x+8,z,top+roof+15+i*4,16,.9,4,i?'whitewash':'pastelBlue');
}
function stair(p,summit,lo,hi,bend){
  let last;
  const n=ceil((hi-lo)/3);
  for(let i=0;i<=n;i++){
    const x=lo+(hi-lo)*i/n,z=bend(x),y=summit(x);
    const a=atan2(bend(x-1)-bend(x+1),2);
    p.slab(x,z,y-5,3.75,9,6.8,i%3?pale:rock,a);
    if(i%2===0){
      p.slab(x,z+5,y-6,6.7,3,13,warm,a);
      p.slab(x,z+5,y+7,6.8,3.4,1.3,rock,a);
    }
    if(i%3===0){
      p.slab(x,z-4,y,.9,.9,8,'woodDark');
      if(last)p.truss(last,[x,z-4,y+7],.9,.8,'woodWarm');
      last=[x,z-4,y+7];
    }
  }
}

export function titano(ctx,p){
  const cesta=/cesta/i.test(ctx.landmark.name);
  const summit=relief(ctx,cesta?'cesta':'guaita',cesta?
    [[-142,11],[-103,107],[-88,117],[-36,117],[-10,85],[16,66],[43,46],[67,51],[96,74],[117,74],[142,11]]:
    [[-142,11],[-94,73],[-72,104],[32,104],[59,82],[87,64],[126,25],[142,11]],cesta?29:54,false);
  if(cesta){
    // The path is the subject here. Keep the museum court on the tall
    // left-hand pinnacle and Montale isolated across the saddle.
    tower(ctx,p,-69,-4,117,24,82,0,true);
    const path=[[-87,15],[-78,24],[-48,22],[-37,10],[-37,-16],[-77,-21],[-87,15]];
    for(let j=1;j<path.length;j++)wall(p,path[j-1],path[j],103,135,warm,true);
    p.slab(-49,-6,112,14,31,34,rock);
    p.roof(-49,-6,146,34,17,10,'terracotta',PI/2);
    for(const z of [-15,-6,3])p.slab(-42,z,133,1,3,7,dark);
    tower(ctx,p,105,-1,74,16,40,0,false);
    stair(p,summit,-36,94,x=>8+9*sin((x+36)*.067)+2*cos((x+36)*.104));
    p.slab(-34,10,113,2,8,13,'woodDark');
  }else{
    // Guaita: exposed pentagonal circuit, taller inner keep, bell tower
    // and tiled guardhouse, pressed close to the front of the crag.
    const circuit=[[-68,22],[-27,47],[25,31],[21,-38],[-47,-41],[-68,22]];
    for(let i=1;i<circuit.length;i++)wall(p,circuit[i-1],circuit[i],94,i===2?125:130,warm,true,6);
    tower(ctx,p,-32,-9,104,33,73,21,true);
    tower(ctx,p,18,23,103,22,49,0,false);
    p.slab(-10,18,102,46,19,36,'travertineLt');
    p.roof(-10,18,138,49,23,12,'terracottaDk');
    for(let i=-2;i<=2;i++)p.slab(-10+8*i,28,129,3,2,7,i?'archShadow':'windowAmber');
    p.slab(-60,14,98,13,13,53,rock);
    addArchedWall(ctx,.014,.018,.01,.009,.015,pale,-.06,.151,.014);
    p.roof(-60,14,169,17,15,8,'terracotta');
    p.round(-60,14,154,3,5,'ironBronze',4.2);
    p.slab(-60,14,158,.8,.8,9,'ironDark');
    stair(p,summit,26,124,x=>5+11*sin((x-26)*.066));
    p.slab(26,5,102,2,11,16,dark);
    addArchedWall(ctx,.017,.021,.004,.011,.017,rock,.028,.103,.005,PI/2);
  }
  // Broken blocks at the foot of the escarpment lie in little fans below
  // the spurs. Vary the size and bedding along the mountain.
  for(const x of [-103,-87,-44,-35,8,20,74,84,101]){
    const w=sqrt(1-(x/145)**2),z=(cesta?53:77)*w;
    const h=6+(summit(x)-11)*.15;
    p.rock(x,z,12+h*.45,10+4*cos(x),8,h,'limestone');
    p.rock(x+3,z+8,13,7,7,h*.47,'graniteLt');
    if(ctx.hi)p.rock(x-6,z+9,13,5,4,h*.28,'olive');
  }
  for(const [x,z] of (cesta?[[33,63],[39,59],[45,67],[-108,39],[-99,43],[94,-41]]:
    [[73,70],[79,61],[92,59],[-98,55],[-106,49],[-91,63],[57,-85]])){
    p.tree(x,z,13,x%2?'cypress':'broadleaf',.47+.26*cos(x*.72)**2);
  }
}

export function spis(ctx,p){
  // A broad grassy lower bailey tapers into the broken Romanesque palace.
  const summit=relief(ctx,'spis',[[-142,11],[-105,69],[-87,84],[-38,84],
    [7,62],[39,53],[113,39],[142,11]],72,true);
  const circuit=[[-96,28],[-80,52],[-42,56],[-9,61],[27,56],[81,45],[116,23],
    [123,-9],[87,-43],[13,-58],[-56,-53],[-92,-33],[-96,28]];
  for(let i=1;i<circuit.length;i++){
    const a=circuit[i-1],b=circuit[i],n=ceil(hypot(a[0]-b[0],a[1]-b[1])/9);
    const at=t=>[a[0]+(b[0]-a[0])*t,b[1]*t+a[1]*(1-t)];
    for(let j=0;j<n;j++){
      const u=at(j/n),v=at((j+1)/n);
      const top=summit((u[0]+v[0])/2)+13+5*sin(j*6+i*23);
      wall(p,u,v,14,top,rock,false,4);
      if(ctx.hi&&j%3===0)p.slab(u[0],u[1],top-3,5,4,7,rock);
    }
  }
  for(const x of [-19,19]){
    for(const s of [-1,1])wall(p,[x,s*6],[x-2,s*55],29,summit(x)+17,rock);
    addArchedWall(ctx,.018,.018,.005,.011,.014,rock,x/1000,summit(x)/1000,0,PI/2);
  }
  p.round(-40,-7,75,14,58,'limestone',16);
  p.round(-40,-7,133,14.8,3,'travertine');
  p.round(-40,-7,136,11,1,'granite');
  for(let i=0;i<12;i++){
    const a=i*PI/6;
    if(i%4!==0)p.slab(-40+13*sin(a),-7+13*cos(a),136,6.7,3,4+4*cos(i)**2,pale,a);
    if(i%2===0)p.slab(-40+14*sin(a),-7+14*cos(a),106,2.4,2,11,dark,a);
  }
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const x=-89+i*11,z=15*s;
      p.slab(x,z,76,11,6,22,rock);
      addArchedWall(ctx,.011,.02,.006,.006,.013,rock,x/1000,.098,z/1000);
      p.slab(x,z,118,11,6,3+8*((i+2)%3),rock);
    }
    p.slab(-95,7*s,73,6,17,52+s*8,pale);
  }
  p.slab(-46,30,80,34,18,27,rock);
  p.roof(-46,30,107,35,20,16,'woodDark');
  for(const x of [-58,-48,-38])p.slab(x,39,92,2.8,2,9,dark);
  for(const [x,z] of [[36,52],[80,-44],[114,18],[-65,51]]){
    const h=summit(x);
    p.slab(x,z,24,14,14,h+2,rock);
    p.slab(x,z,h+24,15,15,3,pale);
    p.slab(x,z,h+27,11,11,.6,'granite');
    p.slab(x,z,h+13,3,15,7,dark);
  }
  for(const s of [-1,1])for(let i=0;i<6;i++){
    const x=35+i*10;
    p.slab(x,s*24,summit(x)-3,10,3,7+3*cos(i*5),rock);
  }
  stair(p,summit,-16,108,x=>2*sin(x*.067));
}

export function petrovaradin(ctx,p){
  // Follow the same polygon through the parapet, battered scarp, dry
  // ditch and outer bank. The radial sections meet even at reentrant angles.
  const trace=[[-114,0],[-88,28],[-76,26],[-66,45],[-74,61],[-54,91],
    [-21,75],[-18,60],[23,60],[30,77],[65,90],[83,55],[74,41],[85,18],
    [98,19],[115,-12],[91,-35],[77,-31],[58,-51],[58,-70],[24,-94],
    [0,-69],[-28,-64],[-46,-81],[-82,-68],[-78,-43],[-89,-24],[-114,0]];
  const lift=21,start=ctx.group.children.length;
  const strips=terrainStrips(ctx,'petrovaradin-earthworks');
  let last;
  for(const [i,[x,z]] of trace.entries()){
    const at=(scale,y)=>[x*scale/1000,y/1000,z*scale/1000];
    const row=[at(.86,47),at(.94,47),at(.96,51),at(1,51),at(1,46),at(1.014,46),
      at(1.014,44),at(1.005,44),at(1.077,20),at(1.09,15),at(1.19,15),
      at(1.21,26),at(1.265,26),at(1.282,19),at(1.306,6+sin(x*.14)*3),
      at(1.34,10-lift)];
    strips.join(last,row,['olive','emeraldLt','olive','brick',warm,warm,warm,
      'brick','granite','steppeGrass','brick','emeraldLt','olive','graniteLt','olive']);
    last=row;
    if(!i)continue;
    const [u,v]=trace[i-1],a=atan2(v-z,x-u),length=hypot(x-u,z-v);
    const n=Math.floor(length/9);
    for(let k=0;k<n;k++){
      const t=(k+.5)/n,b=u+(x-u)*t,d=v+(z-v)*t;
      if(z===60 && v===60 && abs(b)<10)continue;
      p.slab(b*1.033,d*1.033,32,3.5,3,4,dark,a);
      if(ctx.hi)p.slab(b*1.03,d*1.03,36,5,3,1.3,warm,a);
    }
  }
  strips.finish();
  attachMesh(ctx,'petrovaradin-court',()=>{
    const plan=new Shape();
    for(const [i,[x,z]] of trace.entries()){
      if(!i)plan.moveTo(.00086*x,-.00086*z);
      else plan.lineTo(.00086*x,-.00086*z);
    }
    return new ShapeGeometry(plan).rotateX(-PI/2);
  },'olive',0,.047,0);
  p.slab(0,-2,46,126,39,1.4,warm);
  p.slab(0,34,46,10,44,1.5,'steppeGrass');
  p.slab(3,29,46,73,7,1.6,warm);
  // River gate, stone arch and a stepped approach across the ditch.
  p.slab(0,63,25,13,5,16,dark);
  addArchedWall(ctx,.023,.021,.005,.012,.016,rock,0,.025,.066);
  for(let i=0;i<20;i++){
    const h=i<4?27:27-(i-3)*2.32;
    p.slab(0,68+i*3.6,10-lift,15,4,h-10+lift,warm);
    for(const sign of [-1,1])p.slab(sign*7,68+i*3.6,h,2,4,3,rock);
  }
  for(const [x,z,w,d,h,a] of [[-6,-34,109,21,24,0],[-59,1,54,18,18,PI/2],
    [60,-9,41,15,16,PI/2],[-35,40,35,16,15,0],[16,3,45,16,15,0]]){
    const top=47+h;
    p.slab(x,z,46,w,d,h+1,warm,a);
    p.roof(x,z,top,w+3,d+3,h*.46,h>16?'terracottaDk':'terracotta',a);
    p.slab(x,z,top-2,w+2,d+2,2,pale,a);
    for(let i=5;i<w-2;i+=8){
      const u=x+(i-w/2)*cos(a),v=z-(i-w/2)*sin(a);
      for(let j=0;j<(h>17?2:1);j++)p.slab(u,v,50+j*8,3,d+1,6,i%3?dark:'windowAmber',a);
      if(i%32===5)p.slab(u,v,top,3,3,h*.46+3,rock,a);
    }
  }
  const x=48,z=44;
  p.slab(x,z,47,28,28,46,'whitewash');
  for(const y of [48,67,89])p.slab(x,z,y,31,31,3,pale);
  for(let i=0;i<4;i++){
    const a=i*PI/2, point=(u,v,y)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v,y];
    p.oval(...point(0,14,80),9,1.6,9,'pitchTar',a);
    for(let j=0;j<12;j++)p.slab(...point(7*sin(j*PI/6),15.4,79.5+7*cos(j*PI/6)),.8,1,1.4,pale,a);
    for(const [u,y] of [[-6,84],[3,83]])p.truss(point(0,16,80),point(u,16,y),1,1,'gold');
    p.slab(...point(0,14,54),4,1.8,10,dark,a);
  }
  p.round(x,z,92,9,9,'forestDark',19);
  p.round(x,z,101,8,13,'verdigris');
  p.oval(x,z,116,11,11,9,'forestDark');
  p.cone(x,z,120,8,17,'verdigris');
  p.oval(x,z,137,2,2,2,'gold');
  for(let i=0;i<6;i++)p.tree(-57+13*i,54,47,'broadleaf',.29);
  for(const mesh of ctx.group.children.slice(start))mesh.position.y+=lift/1000;
}

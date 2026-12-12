import { addCyl, addCone, addArchedWall, addPyramid } from './primitives.js';
import { waterside } from './waterside-parts.js';

const {PI,cos,sin,hypot,atan2}=Math;
export const rules=[{modelId:'sighisoara',archetype:'fortress_castle',label:'Sighișoara Clock Tower and guild walls',
  match:(name,iso)=>iso==='RO'&&name.includes('sighisoara')}];

function sighisoara(ctx) {
  addCyl(ctx,.15,.152,.012,40,'graniteLt');
  const {slab,roof,round,tree}=waterside(ctx);
  const colors=['pastelCoral','sandLight','ochrePlaza','adobe','pastelBlue','whitewash'];
  // The old town is built on a hill. The gate sits below the upper lanes.
  const terrace=addCyl(ctx,.095,.119,.025,21,'olive',0,.012,-.022);
  terrace.scale.z=.87;
  const course=[[-99,43],[-113,-9],[-92,-62],[-43,-95],[17,-103],[71,-83],[102,-39],[103,14],[84,55],[0,69],[-99,43]];
  for(let j=0;j<10;j++){
    const [x,z]=course[j], [u,v]=course[j+1];
    if(j<8)slab((x+u)/2,(z+v)/2,11,hypot(x-u,z-v)+2,6,32,'limestone',atan2(z-v,u-x));
    if(j===9)continue;
    const h=42+5*(j%4);
    slab(x,z,12,19,19,h,'travertine');
    slab(x,z,h+9,23,23,5,'woodDark');
    addPyramid(ctx,.018,.023,'terracottaDk',x/1000,(h+14)/1000,z/1000);
    slab(x,z+10,h-2,3,1,8,'archShadow');
  }
  for(let j=-3;j<=3;j++)for(let k=-1;k<=1;k++){
    const x=j*23,z=-23+k*39;
    if(!j&&k===1)continue;
    const h=24+((j+4)*7+k*5)%17;
    slab(x,z,25,22,31,12+h,colors[(j+5+k*2)%6]);
    roof(x,z,37+h,33,24,13,'terracotta',PI/2);
    slab(x-5,z-8,44+h,4,4,12,'brick');
    for(const s of [-1,0,1]){
      slab(x+6*s,z+16,37+h-12,3.5,1,7,s?'operaGlass':'windowAmber');
      slab(x+6*s,z+16,37+h-13,5,1.5,1,'marbleWarm');
    }
  }
  for(const s of [-1,1]){
    slab(s*53,60,12,67,7,31,'limestone',s*.23);
    for(let j=0;j<4;j++)tree(s*(42+j*17),76-j*3,12,'broadleaf',.52);
  }
  // Twin arched passages, a carved open gallery, four corner pinnacles
  // and the polychrome crown above the astronomical clock.
  for(const s of [-1,1])addArchedWall(ctx,.023,.033,.036,.015,.023,'sandstone',s*.0115,.012,.065);
  slab(0,65,45,46,36,70,'travertine');
  for(const y of [53,69,104])slab(0,65,y,48,38,2,'sandLight');
  for(const x of [-12,0,12])for(const y of [57,74])slab(x,83,y,4,2,8,'woodDark');
  addCyl(ctx,.010,.010,.002,20,'gold',0,.093,.083,PI/2);
  addCyl(ctx,.008,.008,.003,20,'slateRoof',0,.093,.084,PI/2);
  slab(0,86,92,11,1,1.2,'gold');
  slab(0,86,93,1.5,1,6,'gold');
  slab(0,65,110,52,43,4,'woodDark');
  for(const s of [-1,1])for(let k=-3;k<=3;k++)slab(8*k,65+20*s,113,1.5,2,12,'woodWarm');
  addPyramid(ctx,.039,.043,'verdigris',0,.125,.065);
  for(const s of [-1,1])for(const t of [-1,1]){
    round(s*21,65+16*t,122,4,13,'sandLight');
    addCone(ctx,.006,.023,8,'terracotta',s*.021,.135,(65+16*t)/1000);
  }
  for(let j=0;j<4;j++)round(0,65,150+5*j,12-j,5,j%2?'verdigris':'gold');
  addCone(ctx,.012,.043,8,'verdigris',0,.17,.065);
  round(0,65,211,1,10,'gold');
  for(let j=0;j<11;j++)slab(0,47-j*3.1,12,17,3.5,2+j*2.25,'granite');
}

export const builders={sighisoara};

export function skanderbeg(ctx) {
  const {slab,oval,truss,round}=waterside(ctx);
  const bronze='ironBronze';
  slab(-7,83,14,48,23,6,'graniteLt');
  slab(-7,83,20,43,18,9,'granite');
  oval(-7,83,46,17,5.5,7,bronze);
  truss([4,83,47],[11,83,60],7,7,bronze);
  oval(14,83,60,6,3.5,3.5,bronze);
  for(const s of [-1,1]){
    truss([-18,83+s*3,44],[-20+s*5,83+s*4,30],2.8,3,bronze);
    truss([4,83+s*3,43],[7+s*5,83+s*4,s<0?30:35],2.4,2.7,bronze);
    truss([-7,83+s*3,53],[-3,83+s*6,41],3,3,bronze);
    truss([-6,83+s*2,62],[5,83+s*3,55],2.7,2.7,bronze);
  }
  truss([-21,83,48],[-29,83,36],3.6,3.7,bronze);
  oval(-7,83,59,5,4,9,bronze);
  oval(-6,83,70,3,3.4,4,bronze);
  round(39,82,14,1,80,'titanium');
  slab(49,82,79,20,1.4,15,'crimson');
  slab(49,83,83,7,1,7,'pitchTar');
}

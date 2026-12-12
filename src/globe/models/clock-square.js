import { Vector3 } from 'three';
import { terrainStrips } from './nature-relief.js';
import { addCyl, addCone, addArchedWall, addPyramid } from './primitives.js';
import { waterside } from './waterside-parts.js';

const {PI,cos,sin,hypot,atan2,abs}=Math;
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

// Fold connected elliptical sections around a changing axis. Keep the
// cross-section frame continuous through bent knees, elbows and shoulders.
export function bronzeCast(ctx,name) {
  const surface=terrainStrips(ctx,name+'_'+ctx.detail), n=ctx.hi?14:8;
  const point=([x,z,y])=>new Vector3(x,y,z);
  function sweep(path,mat='ironBronze',folds=0) {
    let previous,across;
    for(let j=0;j<path.length;j++) {
      const [,,,w,d=w]=path[j], origin=point(path[j]);
      const axis=point(path[j+1]||path[j]).sub(point(path[j-1]||path[j])).normalize();
      if(!across)across=abs(axis.x)>.8?new Vector3(0,0,1):new Vector3(1,0,0);
      const front=across.clone().cross(axis).normalize();
      across=axis.clone().cross(front);
      const row=[];
      for(let i=0;i<=n;i++) {
        const a=2*PI*i/n, r=1+folds*cos(6*a+.26*j);
        row.push(origin.clone().addScaledVector(across,w*sin(a)*r)
          .addScaledVector(front,d*cos(a)*r).multiplyScalar(.001).toArray());
      }
      surface.join(previous,row,Array(n).fill(mat));
      previous=row;
    }
  }
  return {sweep,finish:surface.finish};
}

export function skanderbeg(ctx) {
  const {slab,oval,truss,round}=waterside(ctx);
  const bronze='ironBronze', dark='pitchTar', brass='museumBrass';
  const cast=bronzeCast(ctx,'skanderbegBronze'), sweep=cast.sweep;
  slab(-7,83,14,53,25,3,'graniteLt');
  slab(-7,83,17,49,22,10,'granite');
  slab(-7,83,27,48,21,2,'basalt');
  slab(-7,94.2,19,19,1,6,bronze);
  // Stallion in motion. The near foreleg folds clear of the stone, the
  // weight carried on the other three hooves. Flared hocks and fetlocks.
  sweep([[-25,83,47,.5],[-23,83,47,4,5],[-18,83,47,6,7],[-9,83,46,5,6],
    [-2,83,46,5.7,6.6],[4,83,48,5,6],[8,83,50,2]]);
  for(const s of [-1,1]){
    const z=83+s*3.7,x=-20+4*s;
    sweep([[-18,z,49,3.4],[-17,z,44,3.6],[-15,z,41,2.6],[x,z,36,1.4],
      [x+.5,z,31,1],[x+1,z,30,1.5]]);
    oval(x+1.3,z,30,2,1.5,1.1,dark);
    const ankle=s>0?[5,z,37,1]:[10,z,31,1];
    sweep([[3,z,50,3.3],[4,z,44,2.6],[6,z,42,1.8],[s>0?11:7,z,40,1.5],ankle]);
    oval(ankle[0],z,ankle[2]-.8,1.8,1.35,1.2,dark);
    oval(10.7,83+s*1.7,64,1,.9,2.6,bronze).rotation.z=-.36;
    oval(13,83+s*3,61,.75,.4,.6,dark);
  }
  sweep([[1,83,46,5.1],[4,83,52,5],[6,83,58,4],[9,83,62,3.2]]);
  sweep([[8,83,62,3],[12,83,61,3.5],[15,83,59,2.7],[18,83,57,1.9],[18.8,83,56.7,.4]]);
  sweep([[-22,83,50,2],[-25,83,46,2.5],[-27,84,40,2],[-32,83,36,1.8],[-35,82,35,.15]],dark,.11);
  for(let i=0;i<6;i++) oval(6-1.5*i,83,61-1.7*i,2.1,2.9,2.9,dark);
  // Saddle, stirrups and reins run from bridle to the rider's hands.
  oval(-7,83,52,8,6,2.7,dark);
  for(const s of [-1,1]){
    const z=83+s*6;
    sweep([[-8,83+s*3,55,2.4],[-2,z,50,2],[-5,z,43,1.3]]);
    oval(-4,z,42.6,2.7,1.6,1.2,dark);
    sweep([[-7,83+s*3,64,2],[-5,z,58,1.7],[2,z,58,1.1]]);
    oval(2,z,58,1.4,1.3,1.4,bronze);
    truss([2,z,58],[10,83+s*4,54],.55,.6,dark);
    truss([10,83+s*4,54],[17,83+s*2,57],.55,.6,dark);
    truss([16,83+s*2,57],[10,83+s*3,63],.7,.7,dark);
  }
  sweep([[-8,83,51,4],[-7,83,57,3.2,4],[-7,83,63,3.4,4.6],[-6,83,66,2]]);
  sweep([[-21,83,47,1.3],[-14,83,53,3.2,6],[-11,83,60,2.2,5],[-8,83,65,1.3,4]],dark,.17);
  oval(-6,83,69,2.9,2.7,3.9,bronze);
  oval(-4,83,66.5,1.9,2.6,2.6,dark);
  oval(-6,83,71.4,3.4,3.3,2.3,dark);
  oval(-5,83,73.5,1.7,1,1.3,brass);
  for(const s of [-1,1])truss([-5,83+s,74],[-8,83+s*2,76],.7,.6,brass);
  cast.finish();
  round(39,82,14,.86,80,'titanium');
  oval(39,82,95,1.2,1.2,1.2,brass);
  // A rippled flag with the two-headed eagle picked out on each face.
  const flag=terrainStrips(ctx,'sheshiFlag');
  let prev;
  for(let i=0;i<=20;i++){
    const z=82+1.6*sin(i*.37),y=78+cos(i*.24);
    const row=[[.039+i*.001,y/1000,z/1000],[.039+i*.001,(y+14)/1000,z/1000]];
    flag.join(prev,row,['crimson']);
    flag.join(prev,row,['crimson'],true);
    prev=row;
  }
  flag.finish();
  for(const s of [-1,1]){
    oval(49,81+s*.4,84,1,.6,3,dark);
    for(const t of [-1,1]){
      truss([49,81+s*.4,85],[49+t*1.6,81+s*.4,88],.7,.7,dark);
      for(let k=0;k<3;k++)truss([49,81+s*.4,84-k*.65],[49+t*4,82+1.6*sin((10+t*4)*.37)+s*.5,87-k*1.8],1,1,dark);
    }
  }
}

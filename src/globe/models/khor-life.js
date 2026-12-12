import { BufferGeometry, Float32BufferAttribute } from 'three';
import { attachMesh } from './primitives.js';
import { terrainStrips } from './nature-relief.js';

const {sin,cos,PI,hypot}=Math;

// Pearl-trading lateen rig. Sample the canvas on a tapered triangular
// grid so the wind fills the sail between the spar, clew and tack.
function lateen(ctx,key,a,b,c,belly,mat) {
  const n=ctx.hi?12:6;
  attachMesh(ctx,'khor_lateen_'+key+n,()=>{
    const vertices=[];
    function point(i,j){
      const u=i/n,v=j/n,w=1-u-v;
      return a.map((p,k)=>(p*w+b[k]*u+c[k]*v+(k===2?belly*u*v*w*27:0))*.001);
    }
    function face(a,b,c){vertices.push(...a,...b,...c,...c,...b,...a);}
    for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
      const l=point(i,j),r=point(i+1,j),up=point(i,j+1);
      face(l,r,up);
      if(j<n-i-1)face(r,point(i+1,j+1),up);
    }
    const geometry=new BufferGeometry();
    geometry.setAttribute('position',new Float32BufferAttribute(vertices,3));
    geometry.computeVertexNormals();
    return geometry;
  },mat);
}

// The dhow stays in the same anchor pool on the turntable and in the
// explorer. Use plan coordinates in millimetres, with the keel submerged.
export function anchoredDhow(ctx,p) {
  const x=-12,z=-18;
  const xyz=([u,h,v=0])=>[x+u,h,z+v];
  const beam=(a,b,w,mat='woodDark')=>{
    const plan=([u,h,v])=>[u,v,h];
    p.truss(plan(xyz(a)),plan(xyz(b)),w,w,mat);
  };
  const hull=terrainStrips(ctx,'khor_dhow');
  let last;
  for(const [u,w,sheer] of [[-30,3,5],[-26,5.6,3],[-17,7.4,1],[-6,8,0],[8,7.3,.2],[17,5.9,1],[25,3.4,3],[33,.34,7]]){
    const h=18+sheer;
    const row=[[0,h-.4],[w,h],[w*.98,h-1],[w*.94,h-1.75],[w*.75,12+sheer*.8],
      [0,10+sheer*.65],[-w*.75,12+sheer*.8],[-w*.94,h-1.75],[-w*.98,h-1],[-w,h],[0,h-.4]]
      .map(([v,y])=>xyz([u,y,v]).map(a=>a*.001));
    hull.join(last,row,['woodWarm','woodDark','whitewash','woodWarm','woodDark',
      'woodDark','woodWarm','whitewash','woodDark','woodWarm']);
    last=row;
  }
  hull.finish();
  p.slab(x-29,z,14,1.6,6,8.6,'woodDark');
  p.slab(x-19,z,18,12,11,3.9,'woodWarm');
  p.slab(x-19,z,21.9,13.1,12.4,.89,'travertineLt');
  for(const s of [-1,1])for(let i=0;i<3;i++)
    p.slab(x-23+i*4,z+s*5.55,19,2.4,.5,2,'archShadow');
  beam([1,17],[4,56],1.35);
  beam([-29,67,-.76],[23,23,-.76],1.2);
  lateen(ctx,'main',xyz([-28,66,-.76]),xyz([21,24,-.76]),xyz([-22,26,-.76]),-4.9,'marbleWarm');
  lateen(ctx,'jib',xyz([6,51,.85]),xyz([29,25,.85]),xyz([19,29,.85]),1.9,'travertineLt');
  beam([-29,67],[3,56],.34);
  beam([4,56],[31,24],.32);
  beam([4,56],[-28,23],.38);
  beam([-22,26],[-28,21,-4],.38);
  beam([-27,21],[-27,38],.7);
  p.slab(x-31.5,z,33.3,6,.41,4.1,'crimson');
  p.slab(x-28,z,33.3,1.6,.43,4.1,'whitewash');
  for(let i=0;i<6;i++){
    const a=i*1.09;
    p.oval(x+22*cos(a),z+9*sin(a),12.24,3,.52,.27,'waterFoam',.42*sin(a));
  }
}

function campsite(put,height,x,z,scale) {
  // Shade canopy on the low eastern terrace. Each post meets its own
  // ground sample and the awning is split at the centre pole.
  const at=(u,v)=>height(x+u*scale,z+v*scale);
  const y=at(0,0);
  for(const i of [-1,0,1])for(const j of [-1,1]){
    const bottom=at(17*i,12*j),top=y+(i?12:20)*scale;
    put('trunk',0x4a3022,x+17*i*scale,(bottom+top)/2,z+12*j*scale,.95*scale,top-bottom+.001,scale);
  }
  for(const i of [-1,1]){
    for(let j=0;j<6;j++){
      put('canopy',j%3?0x563428:0xe3c697,x+i*8.9*scale,y+16*scale,z+(j-2.5)*4.8*scale,
        20*scale,1.05*scale,4.9*scale,0,-i*.439);
    }
    put('canopy',0x73422e,x+17*i*scale,y+5.4*scale,z+5*scale,scale,13*scale,14*scale);
  }
  put('canopy',0xc29a65,x,y+5*scale,z+11*scale,34*scale,15*scale,scale);
  put('canopy',0xa73c2c,x,y+1.28*scale,z-6*scale,24*scale,3.5*scale,21*scale);
  for(const i of [-1,1])put('canopy',0xe3b25c,x+i*9*scale,y+3.23*scale,z-6*scale,1.4*scale,.52*scale,20*scale);
  put('streetlight',0xffdb86,x,y+13*scale,z-12*scale,1.55*scale,3*scale,1.55*scale);
}

function shorebirds(put,height,seaLevel) {
  // A line of waders feeds on the margin of the western sand tongue.
  for(let i=0;i<11;i++){
    const x=-.21+i*.008+.002*cos(i*5);
    let z=-.011;
    for(let j=0;j<85;j++){
      z-=.0015;
      if(height(x,z)>seaLevel-.00065)break;
    }
    z+=.003+.007*(.5+.5*sin(i*1.6));
    const bottom=height(x,z);
    if(bottom>=seaLevel||bottom<seaLevel-.005)continue;
    const s=.001*(.73+.26*cos(i*2)),y=seaLevel+5*s;
    const neck=(i%3===0?-1:1)*s;
    for(const d of [-1,1])put('trunk',0xb86850,x+d*s,y-(y-bottom)/2,z,.45*s,y-bottom+.0006,.5*s);
    put('hull',0xffc0aa,x,y,z,3*s,1.81*s,1.6*s);
    put('hull',0xfc896a,x-.69*neck,y+.4*s,z-.62*s,2.5*s,1.56*s,1.23*s);
    put('trunk',0xef967c,x+2.31*neck,y+2.52*s,z,.93*s,5.7*s,.87*s,0,-.26*Math.sign(neck));
    put('hull',0xffd4b9,x+3*neck,y+5.22*s,z,1.27*s,1.03*s,1.03*s);
    put('hull',0x281c23,x+4.35*neck,y+4.83*s,z,.78*s,.5*s,.57*s);
  }
}

export function khorShore({put,height,seaLevel,density}) {
  campsite(put,height,.262,.139,.00111);
  campsite(put,height,.312,.166,.00084);
  shorebirds(put,height,seaLevel);
  for(const [x,z,r] of [[.093,.208,.014],[-.163,.433,.023],[.23,.496,.018]]){
    if(height(x,z)>=seaLevel) continue;
    put('hull',0x623c2b,x,seaLevel+.08*r,z,r,.22*r,.32*r,.22);
    put('trunk',0x51311c,x,seaLevel+.74*r,z,.054*r,1.4*r,.046*r);
    put('sail',0xfff7d6,x-.29*r,seaLevel+.84*r,z+.05*r,.52*r,1.12*r,.075*r,.19,-.39);
  }
  // Small clumps of dune grass, leaving the mobile dune faces bare.
  for(let i=0;i<95*density;i++){
    const x=.264+.061*cos(i*2.42),z=.129+.077*sin(i*1.11);
    const y=height(x,z);
    if(y<seaLevel+.004||y>seaLevel+.024||hypot(x-.262,z-.139)<.034||hypot(x-.312,z-.166)<.028)continue;
    const h=.0031+.002*cos(i*6.38);
    put('sedge',i%2?0xaa9955:0xc5aa62,x,y,z,h*1.5,h,h,i*PI*.33);
  }
}

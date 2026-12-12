import {MathUtils} from 'three';

const {abs,sin,cos,atan2,hypot,sqrt,min,max,PI}=Math;
const {smoothstep,lerp}=MathUtils;
const grass=0x709045,brick=0xa95541,wood=0x754f38,iron=0x394449;
const tile=0xae4f33,chalk=0xf2dfba,stone=0xcab090,slate=0x655b53;
const sides=[-1,1];

// Salients, flanks and curtains in clockwise order from the gate.
// The western faces reach farther towards the Sound than the town side.
const wall=[
  [.018,.134],[.081,.134],[.073,.166],[.178,.207],
  [.195,.083],[.149,.092],[.149,-.067],[.183,-.061],
  [.212,-.166],[.084,-.162],[.094,-.128],[-.077,-.128],
  [-.071,-.164],[-.174,-.188],[-.202,-.072],[-.158,-.079],
  [-.158,.072],[-.192,.061],[-.214,.175],[-.083,.16],
  [-.089,.134],[-.018,.134]
];
function contour(vertices) {
  const edges=vertices.map(([x,z],i)=>{
    const [u,v]=vertices[(i+1)%vertices.length],dx=u-x,dz=v-z;
    return {x,z,u,v,dx,dz,sq:dx*dx+dz*dz};
  });
  return (x,z)=>{
    let inside=false,dist=100;
    for(const e of edges){
      if((z<e.z)!==(z<e.v)&&x<e.x+e.dx*(z-e.z)/e.dz)inside=!inside;
      const a=x-e.x,b=z-e.z,t=min(1,max(0,(a*e.dx+b*e.dz)/e.sq));
      const u=a-t*e.dx,v=b-t*e.dz;
      dist=min(dist,u*u+v*v);
    }
    return (inside?1:-1)*sqrt(dist);
  };
}
const island=contour(wall);
// The glacis doubles back around the western shore, then runs south
// along the fishing quay. Cut a triangular inlet into the forest side.
const coast=contour([
  [-.329,-.7],[-.326,-.321],[-.293,-.261],[-.315,-.173],
  [-.328,-.035],[-.341,.175],[-.284,.267],[-.181,.253],
  [-.124,.337],[-.026,.325],[.028,.398],[.111,.371],
  [.125,.314],[.202,.357],[.324,.333],[.285,.203],
  [.374,.161],[.472,.247],[.526,.5],[1,.61],[1,-.7]
]);
export function kronborgGround(x,z,bank,datum,waves) {
  const bed=datum-.02;
  if(x<-.35)return bed;
  if(z<-.6||x>.89||z>.56){
    const shore=min(x+.329,.55-z+.21*(x-.86));
    return lerp(bed,bank+.007*waves,smoothstep(shore,-.018,.022));
  }
  let shore=coast(x,z);
  if(z>.31||x>.33||x<-.272)shore+=.007*waves;
  const inner=max(abs(x),abs(z))<.33?island(x,z):-.5;
  if(inner>-.027){
    // Recess the soil just behind the sandstone face. The central
    // forecourt stays level all the way to the first bridge plank.
    const lift=smoothstep(max(abs(x)-.117,abs(z)-.098),0,.028);
    const gate=1-smoothstep(z,.098,.125)*(1-smoothstep(abs(x),.019,.045));
    const grassTop=bank+.015*lift*gate;
    return lerp(bed,grassTop,smoothstep(inner,.001,.012));
  }
  const approach=smoothstep(z,.12,.18)*(1-smoothstep(abs(x),.028,.076));
  const moat=-inner-.061-.030*approach;
  const outer=bank+.008*waves*smoothstep(max(abs(x),abs(z)),.34,.58);
  const earth=.014*(1-smoothstep(moat,.009,.042))*(1-approach)*smoothstep(z,-.263,-.19);
  return lerp(bed,outer+earth,smoothstep(min(shore,moat),-.011,.009));
}

// Each curtain uses its actual bearing, keeping brick courses, footing,
// sloping turf and parapet aligned over the mitres of adjacent faces.
export function kronborgEarthworks(kit,level,datum,density){
  const {box,shaft,beam,lamp,lime,put,height,crowd,districtLot}=kit;
  const fine=density>.65;
  const strip=(x,z,u,v,y,width,h,color,extra=.001)=>{
    const a=atan2(z-v,u-x);
    box((x+u)/2,(z+v)/2,y,hypot(x-u,z-v)+extra,width,h,color,a);
  };
  for(let i=1;i<wall.length;i++){
    const [x,z]=wall[i-1],[u,v]=wall[i],d=hypot(x-u,z-v);
    const a=atan2(z-v,u-x),c=cos(a),s=sin(a);
    const face=(off,bottom,w,h,color)=>strip(x-s*off,z-c*off,u-s*off,v-c*off,bottom,w,h,color,.003);
    face(.001,datum-.012,.009,.025,slate);
    face(.002,datum+.002,.009,.023,brick);
    face(.002,datum+.006,.01,.0016,stone);
    face(.003,level+.014,.011,.003,stone);
    face(.009,level+.017,.021,.004,grass);
    face(.0025,level+.021,.005,.002,0x6d813a);
    if(d<.05)continue;
    const n=Math.ceil(d/.018);
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,X=x+t*(u-x),Z=z+t*(v-z);
      box(X+s*.0027,Z+c*.0027,level+.006,.003,.001,.005,iron,a);
      if(fine){
        box(X+s*.003,Z+c*.003,level+.011,.004,.0013,.001,stone,a);
        box(X-s*.005,Z-c*.005,level+.022,.007,.007,.0015,0x90a052,a);
      }
    }
    if(d>.13)for(let j=0;j<9;j++){
      const t=(j+.5)/9,X=x+t*(u-x),Z=z+t*(v-z);
      box(X-s*.014,Z-c*.014,level+.021,d/9,.006,.001,0xbaa783,a);
    }
  }
  // The earthen corners have low stone watch boxes and patinated
  // copper caps. Varying the occupation leaves their tips legible.
  for(const i of [3,8,13,18]){
    const [x,z]=wall[i],u=.946*x,v=.948*z;
    const y=level+.021;
    shaft(u,v,datum-.006,.009,y-datum+.006,brick);
    shaft(u,v,y-.002,.01,.003,stone);
    if(i===3||i===13){
      shaft(u,v,y,.006,.012,chalk);
      for(let j=0;j<6;j++){
        const a=j*PI/3;
        box(u+.0059*sin(a),v+.0059*cos(a),y+.004,.002,.001,.005,j===0?0xffd695:iron,a,j===0?'signLight':'terrace');
      }
      put('pine',0x326f64,u,y+.016,v,.008,.009,.008);
      shaft(u,v,y+.019,.0005,.005,0xd39a43);
    }else{
      shaft(u,v,y,.00065,.05,iron);
      box(u+.009,v,y+.036,.018,.0008,.012,0xc8352a);
      box(u+.006,v,y+.036,.002,.001,.012,chalk);
      box(u+.009,v,y+.041,.018,.001,.002,chalk);
    }
  }
  // Timber crossing from the castle paving through a rusticated brick
  // portal. Handrails stop at the jambs so the gate is open end to end.
  const deck=level+.0026;
  for(let i=0;i<29;i++){
    const z=.128+.004*i;
    box(0,z,deck-.002,.026,.00396,.002,i%3===0?0xa67b54:0x976947);
  }
  for(const sign of sides){
    const x=sign*.0122;
    box(x,.185,deck-.006,.0024,.122,.004,wood);
    box(x,.195,deck+.009,.0016,.103,.0016,wood);
    for(let i=0;i<9;i++){
      const z=.148+.012*i;
      shaft(x,z,datum-.013,.00115,deck-datum+.024,wood);
      if(fine&&i<8)beam(x,z,deck,x,z+.012,deck+.009,.001,wood);
    }
    box(sign*.016,.134,datum-.011,.008,.016,.046,brick);
    box(sign*.016,.134,level+.021,.01,.018,.004,chalk);
    for(let i=0;i<5;i++)box(sign*.016,.142,level+.004*i,.008,.0018,.001,stone);
    lamp(sign*.021,.117);
    lamp(sign*.018,.249);
  }
  box(0,.134,level+.024,.042,.017,.003,brick);
  box(0,.134,level+.027,.044,.018,.0018,stone);
  for(let i=0;i<12;i++){
    const a=PI*(i+.5)/12;
    put('terrace',stone,.014*cos(a),level+.013+.011*sin(a),.134,.0054,.004,.017,0,a);
  }
  box(0,.143,level+.025,.006,.002,.006,0xc29655);
  box(0,.122,level+.0002,.026,.009,.002,stone);
  box(0,.255,level-.001,.026,.027,.0028,0xcbb796);
  crowd(0,.109,6,.008,.013);
  crowd(0,.256,9,.011,.012);

  // Red-tiled service ranges and their rhythmic dormers flank the
  // forecourt without intruding on the centreline of the arch.
  function range(x,z,w,a,h){
    const c=cos(a),s=sin(a),y=height(x,z);
    const part=(u,v,b,W,D,H,m,k='terrace')=>box(x+u*c+v*s,z-u*s+v*c,y+b,W,D,H,m,a,k);
    districtLot?.(x,z,(abs(w*c)+abs(.025*s))/2,(abs(w*s)+abs(.025*c))/2,y+h+.012);
    part(0,0,-.012,w,.024,h+.012,0xba6050);
    part(0,0,h-.001,w+.002,.026,.002,chalk);
    for(const sign of sides){
      put('tiles',tile,x+.0065*sign*s,y+h+.004,z+.0065*sign*c,.016,.002,w+.003,a+PI/2,sign*.54);
    }
    const bays=Math.floor(w/.01);
    for(let i=0;i<bays;i++){
      const u=(i-(bays-1)/2)*.01;
      part(u,0,.003,.0058,.0248,.01,chalk);
      part(u,0,.004,.004,.0253,.008,i%4===0?0xffdc95:iron,i%4===0?'signLight':'terrace');
      if(i%4===1)part(u,-.003,h+.006,.003,.004,.009,brick);
      if(i%3===0){
        part(u,.007,h+.001,.006,.008,.006,chalk);
        part(u,.011,h+.002,.003,.001,.004,iron);
        part(u,.007,h+.007,.007,.009,.001,iron);
      }
    }
  }
  range(-.068,-.103,.084,0,.019);
  range(.048,-.103,.093,0,.02);
  range(.115,-.019,.109,-PI/2,.019);
  // Gravel walks link the brick ranges to the two flanks of the gate.
  function walk(x,z,u,v) {
    const n=Math.ceil(hypot(u-x,v-z)/.007);
    for(let i=0;i<n;i++){
      const a=x+(u-x)*i/n,b=z+(v-z)*i/n;
      const c=a+(u-x)/n,d=b+(v-z)/n;
      beam(a,b,height(a,b)-.0036,c,d,height(c,d)-.0036,.009,0xbda686);
    }
  }
  for(const sign of sides){
    walk(.012*sign,.103,.094*sign,.103);
    walk(.094*sign,.103,.094*sign,-.083);
    walk(.094*sign,-.083,0,-.083);
    lamp(.094*sign,.068);
  }
  // A curved pedestrian route follows the outer bank to the tip of
  // the headland, where the shingle beach gives way to the Sound.
  for(const sign of sides){
    let prev;
    for(let i=0;i<=30;i++){
      const t=i/30,a=t*PI*.8;
      const x=sign*.28*sin(a),z=.253*cos(a)+.012;
      const y=height(x,z);
      if(y<datum+.005){prev=null;continue;}
      if(prev)beam(...prev,x,z,y-.005,.012,0xb7a580);
      prev=[x,z,y-.005];
      if(i%4===0&&height(x+.009*sign,z)>datum+.005)lamp(x+.009*sign,z);
      if(i%5===2&&height(x+.018*sign,z)>datum+.007)lime(x+.018*sign,z,i,.91);
    }
  }
}

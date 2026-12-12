import {MathUtils, Mesh, MeshStandardMaterial} from 'three';
import {batuTemple} from './models/skyline-icons.js';
import {makeCtx} from './models/primitives.js';
import {mergeMeshBucketToGeometry} from './models/batching.js';

const {sin,cos,atan2,hypot,abs,max,min,PI}=Math;
const {smoothstep,lerp}=MathUtils;
const tau=PI*2;
const rhine=z=>-.319+.039*sin(4*z)-.028*sin(2*z);
const pass=z=>-.253+.065*sin(6*z)-.038*cos(10*z);
const spur=(x,z)=>hypot((x-.213)/.225,(z+.255)/.245);
const limestone=0xe0d5bf,cream=0xf9ebd4,wood=0x764933,iron=0x3d4543;
const walls=[0xe5c38f,0xf3e9d3,0xe0aa72,0xe8b497,0xf1e2bc,0xd3d1bd];
const roofs=[0x754131,0xa04e32,0x863628,0x474a53,0x864936];

// The central road and river datum are independent of the outer peaks.
// Use the same curves for the village lots, bridges and floodplain.
export function alpineRelief(bran,x,z,waves,y,level,seaLevel) {
  const r=hypot(x,z);
  const ridge=.044*sin(x*22+z*9)+.025*cos(z*25-x*12)-.025*abs(sin(48*x+10*z));
  if(bran) {
    const shoulder=hypot(x*.86,z+.22*x)+.012*waves;
    const cut=smoothstep(shoulder,.116,.284);
    const floor=level-.105+.011*waves+.014*sin(8*z);
    const slopes=smoothstep(abs(x-pass(z)),.108,.58)*smoothstep(r,.29,.94);
    const hill=floor+slopes*(.215+.063*waves+ridge+.24*y);
    return lerp(level+.0001,hill,cut);
  }
  const bank=abs(x-rhine(z));
  const edge=smoothstep(bank,.028,.055);
  const ramp=smoothstep(x,.06,.41)*smoothstep(-z,-.09,.22);
  const valley=level+.006+.004*waves+.03*ramp;
  const range=max(smoothstep(x,.342,.907),smoothstep(-x,.55,1.12),smoothstep(-z,.63,1.29)*.76);
  const peaks=range*(.36+.095*waves+ridge+.18*y);
  const castle=lerp(valley,.155+.007*waves,1-smoothstep(spur(x,z),.31,1.04));
  return lerp(level+.0001,lerp(seaLevel-.021,castle+peaks,edge),smoothstep(r,.137,.186));
}

export function batuClearing(x,z) {
  return x>.116 && x<.46 && z>-.31 && z<.245;
}

export function alpineTown(bran,street) {
  const {put,height,density}=street;
  if(bran) carpathianVillage(street);
  else rhineVillage(street);
  // A broken tree line leaves the pass itself and the Rhine shingle clear.
  for(let i=0;i<3000*density;i++) {
    const a=i*2.39996,r=.162+1.65*(.5+.5*sin(i*31.615))**1.25;
    const x=r*cos(a),z=r*sin(a),y=height(x,z);
    if(y>.255 || (z>0 && abs(x)<.13+z*.19))continue;
    if(bran) {
      if(abs(x-pass(z))<.107 || (z<-.16&&z>-.56&&x<.17&&x>-.36))continue;
    } else if(y<.008 || abs(x-rhine(z))<.06 || spur(x,z)<.55 ||
      (x>-.58 && x<.51 && z>-.65 && z<.42) || (x>-.32&&x<.16))continue;
    const h=.021+.031*(.5+.5*sin(i*14));
    pine(put,x,z,y,h,i);
  }
}

function pine(put,x,z,y,h,i) {
  put('trunk',wood,x,y+.155*h,z,h*.069,h*.4,h*.07);
  put('pine',[0x28543e,0x2f4e40,0x45663d,0x1d4831,0x38654c][i%5],x,y+.56*h,z,h*.25,h*.89,h*.25);
  if(x*x+z*z<.38) put('pine',0x3e6247,x,y+.81*h,z,h*.186,h*.66,h*.18);
}

// Streets and local architecture are laid out in thousandths of a unit.
// A local frame keeps an entire facade facing its bend in the street.
function village({put,height,density}) {
  const grade=(x,z)=>height(x*.001,z*.001)*1000;
  const frame=(x,z,a=0)=>{
    const c=cos(a),s=sin(a);
    return (mat,u,y,v,w,h,d,kind='terrace',yaw=0,roll=0)=>
      put(kind,mat,(x+c*u+s*v)*.001,y*.001,(z-s*u+c*v)*.001,w*.001,h*.001,d*.001,a+yaw,roll);
  };
  const part=frame(0,0);
  const beam=(a,b,w,d,mat,kind='terrace')=>{
    const [x,z,y]=a,[u,v,g]=b;
    part(mat,(x+u)/2,(y+g)/2,(z+v)/2,hypot(x-u,z-v,y-g)+.3,w,d,kind,
      atan2(z-v,u-x),atan2(g-y,hypot(x-u,z-v)));
  };
  const path=(points,width,mat)=>{
    for(let j=1;j<points.length;j++) {
      const [x,z]=points[j-1],[u,v]=points[j],steps=Math.ceil(hypot(x-u,z-v)/11);
      let a=[x,z,grade(x,z)-.74];
      for(let k=1;k<=steps;k++) {
        const X=lerp(x,u,k/steps),Z=lerp(z,v,k/steps),b=[X,Z,grade(X,Z)-.74];
        beam(a,b,3,width,mat);a=b;
      }
    }
  };
  function lamp(x,z) {
    const y=grade(x,z);
    part(iron,x,y+7,z,1.1,15,1.1);
    part(0xffd289,x,y+15,z,2.4,3.1,2.4,'streetlight');
    part(iron,x,y+17,z,3.2,.8,3.2);
  }
  function roof(P,w,d,level,rise,cap,wall) {
    const half=d/2+2.5;
    for(const s of [-1,1]) P(cap,0,level+rise*.5,s*half*.5,hypot(half,rise)+1,1.9,w+4,'tiles',PI/2,s*atan2(rise,half));
    for(let j=0;j<4;j++) P(wall,0,level+rise*(.11+j*.22),0,w,rise*.24,d*(.89-j*.22));
  }
  function house(x,z,a,i,w=34,d=25,storeys=2,chapel=false) {
    const P=frame(x,z,a),c=cos(a),s=sin(a);
    let bottom=grade(x,z),base=bottom;
    for(const u of [-w/2,w/2]) for(const v of [-d/2,d/2]) {
      const y=grade(x+u*c+v*s,z-u*s+v*c);
      bottom=min(bottom,y);base=max(base,y);
    }
    if(base-bottom>15&&!chapel)return;
    const wall=chapel?cream:walls[i%walls.length],cap=chapel?0x535b63:roofs[i%roofs.length];
    const height=storeys*11+6,top=base+height, face=d/2;
    P(wall,0,(bottom+top-3)/2,0,w,top-bottom+3,d,'house');
    P(0x9f9580,0,(base+bottom-1)/2,0,w+1,base-bottom+4,d+1);
    const rise=(chapel?.58:.36)*d;
    roof(P,w,d,top,rise,cap,wall);
    if(chapel) {
      const t=w*.5-4;
      P(cream,t,base+24,0,14,56,14);
      for(const sign of [-1,1]) {
        P(iron,t,base+43,sign*7,4,9,1);
        P(iron,t+sign*7,base+43,0,1,9,4);
      }
      P(wood,t,base+52,0,17,2,17);
      P(cap,t,base+69,0,12,33,12,'pine');
      P(0xb3914c,t,base+86,0,.9,8,.9);
      P(0xb3914c,t,base+88,0,4,.9,.9);
      return;
    }
    P(wood,-6,base+6,face+1,5,10,1.6);
    P(0xad684c,w*.26,top+rise-1,-3,3.5,13,4);
    if(i%3===1 && storeys>1) {
      P(wood,0,base+13,face+2,w+1,1.6,6);
      P(wood,0,base+18,face+5,w,1.2,1.2);
      for(let k=-2;k<=2;k++)P(wood,k*w*.22,base+15,face+5,1.3,5,1.3);
      P(0xa72e30,0,base+17,face+6,w*.6,2,2);
    }
    if(density>.6 && i%2===0) {
      P(0x413426,w*.24,base+7,face+1,6,6,1.5);
      for(const sign of [-1,1]) P(0x487466,w*.24+sign*4,base+7,face+1.4,1.6,6,1);
    }
  }
  return {grade,part,beam,path,house,roof,lamp,frame};
}

function carpathianVillage(street) {
  const {grade,part,beam,path,house,lamp}=village(street);
  const axis=z=>1000*pass(z*.001);
  const points=[];
  for(let z=-1230;z<=1160;z+=22)points.push([axis(z),z]);
  path(points,13,0xbda889);
  path([[-6,93],[-12,124],[-64,164],[-109,165],[axis(163),163]],8,0xc9aa81);
  // The approach bridges the final break between crag and mountain road.
  for(let k=0;k<7;k++) part(0xa89e8c,-5,14-k,99+3*k,17,22-2*k,3.2);
  for(const sign of [-1,1]) {
    beam([-5+sign*8,98,32],[-5+sign*8,118,20],1,1,wood);
    for(let j=0;j<4;j++) part(wood,-5+sign*8,27-j*4,98+j*6,1,11,1);
  }
  // Layered outcrops break up the edge of the grassy knoll.
  for(let j=0;j<78;j++) {
    const a=2.4*j,r=96+23*sin(j*37),x=r*sin(a),z=.84*r*cos(a);
    if(abs(x)<22 && z>0)continue;
    const size=8+5*sin(j*3);
    part(j%2?0x807e72:0x948f81,x,grade(x,z)+7,z,size,12+size,size*.84,'rock',a);
  }
  for(let i=0;i<36;i++) {
    const z=-816+i*46,x=axis(z),a=atan2(axis(z+5)-axis(z-5),10);
    for(const s of [-1,1]) {
      const X=x+s*(34+4*sin(i));
      if(hypot(X,z)<180 || (i+s)%4===0)continue;
      house(X,z,a-s*PI/2,i+3*s+8,29+5*sin(i),23,1+(i%3===0));
      if(i%3===1)lamp(x+10*s,z-8);
    }
  }
  // A second street climbs past the village church and fenced meadows.
  path([[axis(-338),-338],[-149,-357],[-54,-371],[61,-348],[149,-323]],10,0xccb895);
  house(-70,-414,.12,4,48,23,2,true);
  for(let j=0;j<7;j++) {
    const x=-152+43*j;
    if(j!==2)house(x,-405+28*sin(.72*j),-.08,5+j);
    house(x,-293+.14*x,.1,4+j,31,22,1);
    lamp(x-9,-335);
  }
  for(let j=0;j<6;j++) {
    const z=-252+15*j;
    path([[-126,z],[-25,z]],1.5,0xb49961);
    for(const x of [-126,-25])part(wood,x,grade(x,z)+3,z,1.4,6,1.4);
  }
  for(let i=0;i<86;i++) {
    const x=-228+(i%18)*22,z=-532+sin(i)*18+Math.floor(i/18)*19;
    if(abs(x-axis(z))<68 || z>-448)continue;
    pine(street.put,x*.001,z*.001,grade(x,z)*.001,.031+.012*cos(i*19),i);
  }
}

function rhineVillage(street) {
  const {grade,part,beam,path,house,roof,lamp,frame}=village(street);
  const stone=0xd5bf99,tile=0x80402f;
  // Castle ridge: two round bastions flank the medieval keep. Build
  // down into the shelf before laying out the inner courtyard.
  const ground=grade(213,-255)+3;
  part(0x92806a,213,ground-21,-255,122,42,82);
  part(0xb6a689,213,ground+2,-255,123,5,83);
  for(const [x,z,w,d,h] of [[208,-279,104,24,24],[258,-250,22,57,29],[176,-253,38,39,49],[210,-222,59,16,21]]) {
    const P=frame(x,z);
    P(stone,0,ground+h/2-6,0,w,h+12,d,'house');
    roof(P,w,d,ground+h,12,tile,stone);
  }
  for(const [x,z] of [[164,-223],[261,-227]]) {
    part(stone,x,ground+6,z,17,49,17,'turret');
    part(tile,x,ground+40,z,20,21,20,'pine');
    for(let k=0;k<7;k++) {
      const a=k*tau/7;
      part(iron,x+16*sin(a),ground+20,z+16*cos(a),3,7,2,'terrace',a);
    }
  }
  part(iron,176,ground+73,-253,1.2,31,1.2);
  part(0xb8282b,185,ground+80,-253,16,5,1);
  part(0x224d89,185,ground+85,-253,16,5,1);
  for(let k=0;k<40;k++) {
    const a=k*2.4,x=213+71*cos(a),z=-255+54*sin(a);
    const y=grade(x,z),r=10+5*sin(7*k);
    part(k%2?0x8e8974:0xa19a88,x,y+5,z,r*1.6,r+9,r,'rock',a);
  }
  // Hofkellerei rows follow the slope below the castle.
  path([[120,58],[251,34],[329,-61],[328,-144],[236,-168],[161,-172],[135,-202],[153,-220]],8,0xb6a57c);
  for(let i=0;i<10;i++) {
    const z=-142+i*16;
    for(let j=0;j<12;j++) {
      const x=157+j*11+i*2,Z=z+j*1.2,y=grade(x,Z);
      part((j+i)%3?0x607524:0x889439,x,y+4,Z,7,5.7,4,'crown',-.1);
      if(j%3===0)part(wood,x,y+4,Z,1.2,10,1.2);
    }
  }
  // A covered timber truss bridge carries the valley lane across the Rhine.
  const z=-147,X=rhine(z*.001)*1000;
  part(wood,X,24,z,169,5,24);
  for(const s of [-1,1]) {
    part(tile,X,45,z+s*7,17,2,174,'tiles',PI/2,s*.52);
    part(wood,X,29,z+s*11,169,4,1.5);
    beam([X+s*84,z,24],[X+s*111,z,grade(X+s*111,z)],3,23,0x9e8573);
  }
  for(let i=-6;i<=6;i++) {
    const x=X+i*14;
    for(const s of [-1,1]) {
      part(wood,x,33,z+s*11,1.5,19,1.5);
      if(i<6)beam([x,z+s*11,26],[x+14,z+s*11,42],1.5,1.4,wood);
    }
    if(i%3===0)part(0x82796c,x,6,z,6,34,23);
  }
  path([[X+111,z],[-157,-146],[-117,-172],[81,-172],[135,-202]],12,0xb5a48b);
  path([[X-111,z],[-522,-167],[-650,-294]],12,0xb5a48b);
  path([[-161,-760],[-167,-141],[-159,84],[-86,145],[149,146],[296,205]],15,0xbba98e);
  for(let i=0;i<22;i++) {
    const z=-698+49*i;
    for(const x of [-490,-208,-126,-65,2,63,120]) {
      if(abs(z+147)<39 || (z>-216&&x>-160) || (x>10&&z>-372) || (i+x)%7===0)continue;
      if(x===-208 && ((z>0&&z<156)||abs(z+238)<55))continue;
      house(x,z,.04,i+abs(x),39,30,i%4===0?3:2);
    }
    if(i%2===0)lamp(-154,z);
  }
  for(const [i,x,z] of [[0,171,194],[1,220,197],[2,-205,115],[3,-205,57],[4,305,128]])
    house(x,z,-.14,i,39,28,2);
  house(-219,-238,PI/2,2,55,26,2,true);
  for(const s of [-1,1])for(let k=0;k<16;k++) {
    const z=-546+k*55,x=1000*rhine(z/1000)+s*64;
    if(abs(z+147)<45)continue;
    pine(street.put,x*.001,z*.001,grade(x,z)*.001,.025+.01*sin(k),k);
  }
  for(let i=0;i<56;i++) {
    const x=125+248*(sin(i*5.1)*.5+.5),z=-310-115*cos(i*.92);
    if(spur(x/1000,z/1000)<.48||z>-178)continue;
    pine(street.put,x*.001,z*.001,grade(x,z)*.001,.032+.014*sin(i),i);
  }
}


// Kuala Lumpur is a composite view. The cave hill takes its own piece
// of ground clear of the mapped towers, with a planted approach from KLCC.
export function batuDistrict(street) {
  const {group,density}=street;
  const {grade,part,path,lamp}=village(street);
  const x=275,z=-141,base=grade(x,z+182)+1;
  const ctx=makeCtx('globe',density>.6?'diorama':'globe');
  batuTemple(ctx);
  ctx.group.updateMatrixWorld(true);
  for(const metal of [false,true]) {
    const pieces=ctx.group.children.filter(m=>(m.material.name==='gold'||m.material.name==='museumBrass')===metal);
    const geometry=mergeMeshBucketToGeometry(pieces);
    // The district owns both buffers. The source primitives stay in the
    // shared model pool when the explorer discards this particular visit.
    geometry.userData.sharedAsset=false;
    const material=new MeshStandardMaterial({vertexColors:true,roughness:metal?.34:.87,metalness:metal?.31:0});
    const mesh=new Mesh(geometry,material);
    mesh.name=metal?'BatuGilding':'BatuCaves';
    mesh.position.set(x*.001,base*.001,z*.001);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  // The hill is rooted below the park. Paved aprons meet both footings
  // and continue into a tree-lined pedestrian link to the fountain.
  part(0xc3ab8d,x,base-5,z+173,182,10,55);
  part(0xd2bb9d,x+54,base-5,z+145,68,10,43);
  path([[83,63],[125,83],[175,94],[229,82],[x,55]],15,0xc1ae91);
  path([[215,53],[216,147],[345,147],[358,55]],9,0xcfb898);
  for(let i=0;i<9;i++) {
    const X=139+i*12,Z=74+9*sin(i*.46);
    lamp(X,Z+23);
    lamp(X,Z-11);
  }
  for(const sign of [-1,1]) {
    for(let j=0;j<=6;j++) {
      const y=base+8+j*15;
      part(0xffb55c,x+22*sign,y,z+182-j*122/6,3.8,3.8,3.8,'streetlight');
    }
  }
  for(let k=0;k<density*360;k++) {
    const a=k*2.4,r=.72+.27*sin(k*5.7);
    const X=x+165*r*cos(a),Z=z+149*r*sin(a);
    if(!batuClearing(X/1000,Z/1000) || (Z>-116&&X>x-91&&X<x+91))continue;
    const y=grade(X,Z),h=19+14*sin(k*22)+12*r;
    part(0x694433,X,y+.23*h,Z,2,h*.52,2,'trunk');
    part([0x365f34,0x296945,0x438433,0x1e5841][k%4],X,y+h*.7,Z,h*.41,h*.51,h*.42,'crown');
  }
  for(const s of [-1,1]) for(let i=0;i<9;i++) {
    const X=209+142*(s+1)/2,Z=73+14*i,y=grade(X,Z);
    part(wood,X,y+10,Z,1.8,22,1.8,'trunk');
    for(let j=0;j<5;j++) {
      const a=j*tau/5+i;
      part(j%2?0x48884a:0x5a983d,X+5*cos(a),y+20,Z-5*sin(a),12,2,4,'terrace',a,-.22);
    }
  }
}

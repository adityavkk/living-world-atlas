import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pedestrian } from './landmark-street-life.js';

const {sin,cos,PI,abs,hypot,max,min}=Math;

// The hotel straddles the edge of the Gardens. Keep a clear water approach
// across the basin, with a second channel around the eastern garden shore.
export function marinaRelief(x,z,sea) {
  const bank=.065-z-.14*x-.75*max(0,-x-.13)+.018*sin(12*x);
  const park=min(bank, .31-x+.035*sin(10*z), x+.43+.05*cos(z*8));
  const cbd=hypot(x+.06,z-.11)-.59;
  const t=max(0,min(1,.5+max(park,cbd)/.024));
  return sea-.023+.035*t*t*(3-2*t);
}

// Vaults have a raked end, unequal span and a ridge that rises towards
// the high end. Their ribs follow the glass instead of crossing its surface.
function conservatory({group, districtLot},x,z,y,w,d,h,angle) {
  const p=[],index=[],ribs=[];
  function vertex(u,v,r) {
    const breadth=Math.sqrt(1-u*u)*cos(v)*w*r;
    const crown=Math.sqrt(1-u*u)*sin(v)*h*r*(1+.39*u);
    const length=d*u+.16*crown;
    return [x+breadth*cos(angle)-length*sin(angle),y+crown,z+length*cos(angle)+breadth*sin(angle)];
  }
  for(let i=0;i<=20;i++) {
    const u=-cos(PI*i/20);
    for(let k=0;k<=16;k++){
      const v=k*PI/16;
      p.push(...vertex(u,v,1));
      if(i&&k){
        const j=p.length/3-1;
        if(i>1) index.push(j-18,j-17,j-1);
        if(i<20) index.push(j-1,j-17,j);
      }
    }
    if(i>0&&i<20){
      const path=Array.from({length:17},(_,j)=>new THREE.Vector3(...vertex(u,j*PI/16,1.011)));
      ribs.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),16,.00085,4,false));
    }
  }
  const glass=new THREE.BufferGeometry();
  glass.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  glass.setIndex(index);
  glass.computeVertexNormals();
  const dome=new THREE.Mesh(glass,new THREE.MeshStandardMaterial({
    color:0x5598a4,metalness:.32,roughness:.24,side:THREE.DoubleSide
  }));
  dome.castShadow=true;
  group.add(dome);
  const frame=mergeGeometries(ribs);
  for(const rib of ribs)rib.dispose();
  group.add(new THREE.Mesh(frame,new THREE.MeshStandardMaterial({color:0xe9ede4})));
  districtLot(x,z,w+.025,d+.01,y+h*1.15);
}

export function marinaDistrict(args) {
  const {put,height,random,districtLot,seaLevel,quality}=args;
  const base=seaLevel+.012;
  conservatory(args,.182,-.096,base,.046,.096,.084,-.27);
  conservatory(args,.245,-.15,base,.041,.087,.056,-.48);
  // Across the water: staggered, stepped office towers, banks of dark
  // glass, recessed service floors, fins and occasional rooftop gardens.
  const glass=[0x335775,0x71939e,0x425769,0x65799a,0x9faeab];
  for(let k=0;k<46;k++){
    const a=k*2.4,r=.716+(k%3)*.105;
    const x=r*sin(a)-.06,z=.11+r*cos(a);
    if(z>.22&&abs(x)<.46 || z<-.18&&x>.13)continue;
    const h=.084+random()**1.6*.288,w=.047+random()*.042,d=w*.81;
    const hue=glass[k%5];
    districtLot(x,z,w*.6,d*.6,base+h+.009);
    const slices=9+Math.floor(25*h);
    for(let j=0;j<slices;j++){
      const scale=1-.12*Math.floor(j*3/slices);
      const y=base+j*h/slices;
      put('terrace',hue,x,y+h/slices/2,z,w*scale,h/slices+.0001,d*scale);
      put((j+k)%6?'terrace':'neon',(j+k)%6?0x263e4c:0xe6c799,x,y+.003,z,w*scale+.001,.0016,d*scale+.001);
      for(const s of [-1,1])put('terrace',0xa3b2b5,x+w*scale*.48*s,y+h/slices/2,z,.002,h/slices+.001,d*scale+.004);
    }
    put('terrace',k%3?0x294758:0x447843,x,base+h+.003,z,w*.67,.007,d*.69);
  }
  // A low, connected waterfront along the commercial side of the bay.
  for(let i=0;i<52;i++){
    const a=i*PI/26, x=.633*sin(a)-.06,z=.11+.633*cos(a);
    if(z>.23&&abs(x)<.33 || z<-.24&&x>.125)continue;
    const h=.024+.037*random();
    put('block',glass[(i+2)%5],x,base+h/2,z,.069,h,.035,a);
    put('terrace',0x899195,x,base+h,z,.071,.002,.039,a);
    put('terrace',0xd0b797,x,base+.009,z,.07,.002,.04,a);
    put('neon',i%3?0xf5c095:0x9dd4d5,x,base+.005,z,.065,.0012,.036,a);
  }
  const leaf=[0x2a6645,0x467d4a,0x235444,0x7d9d46];
  for(let j=0;j<(quality?530:225);j++){
    const x=random()*.67-.373,z=.038-random()*.55;
    if(height(x,z)<base-.001||abs(x)<.129&&z>-.058||x>.11&&z>-.24)continue;
    const h=.011+random()*.028;
    put('trunk',0x5f4f42,x,base+h/2,z,.002,h,.002);
    put('crown',leaf[j%4],x,base+h,z,h*.56,h*.52,h*.56);
  }
  // Walkers and alternating pools of warm light on the waterfront.
  for(let j=0;j<36;j++){
    const x=(j-18)*.0055;
    if(j%5===0){
      put('terrace',0x5b5345,x,.034,.057,.001,.015,.001);
      put('streetlight',0xffedaf,x,.042,.057,.0015,.0015,.0015);
    }
    pedestrian(put,()=>.028,x,.047+random()*.009,j);
  }
}

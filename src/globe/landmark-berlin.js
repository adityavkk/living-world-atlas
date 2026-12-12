import { pedestrian } from './landmark-street-life.js';
import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three';

const { abs, max, sin, cos, hypot } = Math;
const cx=-.49, cz=-.407;
const bend=x=>.027*sin(9*x);

// A compressed bend of the Spree and its western arm. The island stands
// above the waterline so the middle of the river mesh is occluded.
export function berlinRelief(x,z,y) {
  const u=x-cx, v=z-cz+bend(u);
  const d=hypot(max(0,abs(u)-.126),v);
  if (d>=.303) return y;
  if (d<.111) return .022;
  if (d<.127) return .022-(d-.111)*2;
  if (d<.194) return -.010;
  if (d<.211) return -.010+(d-.194)*1.7;
  // Keep a bank wider than a low-detail terrain cell above the edge
  // of the water mesh, then blend into the surrounding park.
  return .0189+(y-.0189)*max(0,d-.268)/.035;
}

export function berlinDistrict({ put, height, quality, group }) {
  const water=new Mesh(new PlaneGeometry(.744,.496,78,1),
    new MeshStandardMaterial({color:0x488fa6,roughness:.31,metalness:.09}));
  const pos=water.geometry.attributes.position;
  for(let i=0;i<pos.count;i++) {
    const x=pos.getX(i), dx=max(0,abs(x)-.126);
    const edge=Math.sqrt(.248**2-dx*dx);
    pos.setY(i,Math.sign(pos.getY(i))*edge+bend(x));
  }
  water.rotation.x=-Math.PI/2;
  water.position.set(cx,.006,cz);
  water.receiveShadow=true;
  water.name='Spree';
  group.add(water);

  const cream=0xeee0c8, stone=0xd2b893, zinc=0x476269, copper=0x427c73;
  const side=[-1,1];
  const box=(x,z,y,w,d,h,c,kind='terrace',a=0)=>
    put(kind,c,x,y+h/2,z,w,h,d,a);
  const shaft=(x,z,y,r,h,c)=>put('turret',c,x,y+h/2,z,r,h,r);
  const lamp=(x,z,y)=>{
    shaft(x,z,y,.0014,.016,0x383d40);
    box(x,z,y+.016,.004,.004,.005,0xffdea1,'streetlight');
  };
  function wing(x,z,w,d,h,c) {
    box(x,z,.014,w+.004,d+.004,.015,stone);
    box(x,z,.029,w,d,h,c,'block');
    box(x,z,.029+h,w+.005,d+.005,.004,cream);
    box(x,z,.033+h,w,d,.005,zinc);
  }
  function portico(x,z,w,h,n) {
    box(x,z,.019,w+.016,.032,.011,stone);
    for(let j=0;j<n;j++) {
      const u=x+w*(j/(n-1)-.5);
      shaft(u,z,.03,.0029,h,cream);
      if(quality>0) box(u,z,.027+h,.008,.009,.004,cream);
    }
    box(x,z,.03+h,w+.012,.022,.008,cream);
  }

  // Bode Museum, with projecting rotunda, copper cupola and lantern.
  wing(-.660,-.397,.084,.088,.048,0xe0c498);
  shaft(-.679,-.371,.020,.043,.064,stone);
  shaft(-.679,-.371,.084,.046,.005,cream);
  shaft(-.679,-.371,.089,.036,.019,0xcab18e);
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8;
    shaft(-.679+.041*sin(a),-.371+.041*cos(a),.028,.0032,.056,cream);
    box(-.679+.035*sin(a),-.371+.035*cos(a),.091,.007,.003,.014,zinc,'terrace',a);
  }
  shaft(-.679,-.371,.107,.039,.005,copper);
  put('bazaarDome',copper,-.679,.112,-.371,.038,.044,.038);
  shaft(-.679,-.371,.154,.007,.014,copper);
  shaft(-.679,-.371,.168,.0015,.009,0xc6a34f);
  // Pergamon's projecting wings, Neues Museum, then the pediment of
  // the Alte Nationalgalerie looking down its twin approach stairs.
  wing(-.555,-.467,.113,.038,.046,0xe0d4bf);
  for(const s of side) wing(-.555+s*.044,-.425,.026,.067,.043,0xc4bfac);
  wing(-.440,-.462,.096,.060,.048,0xcfa975);
  wing(-.353,-.440,.065,.080,.045,stone);
  portico(-.353,-.391,.061,.044,7);
  for(let i=0;i<6;i++) {
    box(-.353,-.391,.082+i*.002,.077-i*.011,.019,.002,cream);
    box(-.353,-.36-i*.003,.021,.054,.004,.002*(i+1),stone);
  }
  // Altes Museum's long Ionic front and recessed inner rotunda.
  wing(-.497,-.361,.193,.052,.039,0xcaaa82);
  portico(-.497,-.326,.190,.038,18);
  shaft(-.497,-.358,.070,.032,.014,stone);
  put('bazaarDome',zinc,-.497,.084,-.358,.031,.011,.031);
  for (let i=0;i<14;i++) {
    const x=-.604+i*.021;
    const z=cz-bend(x-cx)+.108;
    box(x,z,.007,.022,.010,.017,0x9e917c,'quay',.23*cos(9*(x-cx)));
    if(i%3===0) lamp(x,z,.024);
  }

  // Sandstone bridge decks are crowned at mid-stream, with matching
  // cutwaters, parapets and pairs of lamps on their abutments.
  for (const [x,s] of [[-.587,1],[-.409,1],[-.489,-1]]) {
    const z=cz-bend(x-cx)+s*.161;
    for(let i=-6;i<=6;i++) {
      const t=z+i*.010;
      const deck=.027-.00017*i*i;
      box(x,t,deck-.006,.039,.0105,.006,0x8a8070);
      for(const a of side) box(x+a*.019,t,deck,.003,.011,.004,cream);
      if(Math.abs(i)%4===2) {
        box(x,t,.003,.042,.008,deck-.008,stone);
        for(const a of side) shaft(x+a*.021,t,.004,.004,deck-.001,stone);
      }
      if(abs(i)===5) for(const a of side) lamp(x+a*.018,t,deck+.004);
    }
  }
  for(const x of [-.668,-.512,-.325]) {
    const z=cz-bend(x-cx)+(abs(x-cx)>.15?.146:.170);
    const a=.24*cos(9*(x-cx))+(x<-.60?-.32:x>-.38?.32:0);
    put('hull',0x223747,x,.008,z,.035,.008,.009,a);
    box(x,z,.012,.050,.013,.007,0x375367,'terrace',a);
    box(x,z,.019,.054,.016,.003,0xfdf3dd,'terrace',a);
    for(const t of side) box(x+t*.020*cos(a),z-t*.020*sin(a),.021,.003,.005,.003,0xf3c47f,'streetlight',a);
  }
  if(quality) for(let i=-10;i<=10;i++) {
    const x=cx+i*.019;
    const z=cz-bend(x-cx)+.223;
    const y=height(x,z);
    shaft(x,z,y,.002,.016,0x655034);
    put('crown',i%3?0x547445:0x81944f,x,y+.021,z,.010,.013,.009);
  }

  // Twin fountains and planted beds on Pariser Platz. Keep sight lines
  // open through all five passages and ground each visitor individually.
  for(const s of side){
    const x=s*.093, z=.093, y=height(x,z);
    box(x,z,y-.002,.052,.055,.003,0x77934a);
    shaft(x,z,y+.001,.016,.003,cream);
    shaft(x,z,y+.004,.014,.001,0x549897);
    shaft(x,z,y+.005,.001,.012,0xd5eeee);
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6;
      const u=x+.021*cos(a), v=z+.021*sin(a);
      put('crown',0x497135,u,height(u,v)+.003,v,.006,.003,.006,a);
      if(j%3===0)lamp(u,v,height(u,v));
    }
  }
  for(let i=0;i<(quality?53:21);i++) {
    const x=.061*sin(i*7.55)+.006*cos(i*13);
    const z=.052+.08*(.5+.5*cos(i*2.85));
    pedestrian(put,height,x,z,i);
  }
  for(let j=0;j<10;j++){
    const x=-.167-j*.027,z=-.083;
    const y=height(x,z);
    shaft(x,z,y,.0017,.020,0x574135);
    put('crown',j%3?0x558036:0x719644,x,y+.022,z,.013,.016,.013);
    if(j%2)lamp(x,z+.014,y);
  }
}

import { Color, MathUtils } from 'three';

const {abs,cos,sin,max,min,hypot,atan2,PI}=Math;
const {smoothstep:fade}=MathUtils;
const white=0xfff6e3, pale=0xf1dabc, gold=0xe7ae42, ink=0x244455, red=0xb55534;
const jade=0x1c6855, blue=0x548998, sides=[-1,1];
const greens=[0x466f3c,0x225b39,0x518444,0x799744];
const bank=new Color(0x829450),wet=new Color(0x9a8360),grass=new Color(0x548044);
const sand=new Color(0xd6b57e),tea=new Color(0x716c51);

// Looking out over Chaktomuk, the Chroy Changvar peninsula ends on
// the left. Koh Pich splits off the Bassac channel on the right.
export const quay=x=>-.268+.035*sin(4*x)+.034*sin(1.8*x);
const changvar=(x,z)=>.146+.013*sin(9*x)-hypot(max(0,x+.347)*.79,z+.62+.028*sin(6*x));
const diamond=(x,z)=>.112+.014*cos(13*x)-hypot(max(0,.301-x,x-.867)*.73,z+.434-.014*sin(7*x));
const norea=(x,z)=>-z-.87+.059*sin(x*5)-.016*cos(19*x);
export function mekong(x,z) {
  const near=z-quay(x);
  if(near>-.035)return near;
  return max(near,changvar(x,z),diamond(x,z),norea(x,z));
}

export function mekongTint(tint,x,z,d) {
  const grain=.017*sin(31*x+51*z)+.01*cos(143*z-17*x);
  const edge=d+grain*.37;
  tint.copy(grass).lerp(bank,.42+.37*sin(17*x-19*z))
    .lerp(sand,1-fade(edge,.013,.046)).lerp(wet,1-fade(edge,-.008,.012));
  if(edge<0)tint.lerp(tea,fade(-edge,0,.038));
  const road=min(abs(z+.45),abs(z+.696),abs(z+.987));
  if(d>.054)tint.lerp(sand,(1-fade(road,.004,.016))*.8);
}

function sokha({box,put,shaft,palm,height,lamp,crowd,quality}) {
  const x=-.398,z=-.627,y=height(x,z);
  // The hotel is a bent ribbon, with stepped end wings and a glazed
  // cornice above the rooms. Build each section about its own centreline.
  for(const k of [-2,-1,0,1,2]){
    const i=abs(k),u=x+Math.sign(k)*[0,.064,.112][i],v=z+[0,.009,.032][i];
    const a=-Math.sign(k)*[0,.29,.64][i],w=[.074,.061,.051][i],h=.119-.008*i;
    function panel(dx,dz,b,w,d,h,c,kind='terrace'){
      box(u+dx*cos(a)+dz*sin(a),v-dx*sin(a)+dz*cos(a),y+b,w,d,h,c,kind,a);
    }
    panel(0,0,-.007,w+.006,.048,h+.006,pale,'block');
    panel(0,0,h-.009,w+.004,.05,.006,ink);
    panel(0,0,h-.001,w+.005,.052,.004,white);
    panel(0,0,h+.003,w*.64,.029,.007,pale);
    panel(0,0,.009,.002,.05,h-.02,white);
    for(const s of sides) {
      panel(s*(w*.5-.004),0,.012,.007,.052,h-.015,white);
      if(quality>0)for(let j=1;j<5;j++)panel(0,s*.024,j*.017,w,.0015,.0017,white);
    }
  }
  box(x,z+.038,y,.097,.054,.024,white,'block');
  box(x,z+.038,y+.024,.101,.056,.003,red);
  put('roof',red,x,y+.036,z+.036,.029,.019,.029,PI/4);
  box(x,z+.074,y+.016,.038,.019,.003,pale);
  for(const s of sides) {
    shaft(x+s*.016,z+.081,y,.0017,.016,white);
    box(x+s*.069,z+.076,y,.039,.032,.002,0x31999b);
    for(let j=0;j<4;j++)palm(x+s*(.032+.022*j),z+.094-.005*cos(j),.031+.006*sin(j));
    lamp(x+s*.023,z+.091);
  }
  crowd(x,z+.09,8,.022);
}

function islandTowers({box,put,height,quality}) {
  // Alternating stepped wings, paired curtain walls and a terraced
  // penthouse form a compact skyline away from the garden waterfront.
  const lots=[[.326,-.402,.046,.057,.154,blue],[.381,-.406,.048,.05,.133,0x53979c],
    [.469,-.451,.061,.048,.19,0x617d8e],[.551,-.462,.054,.046,.099,0x629395],
    [.632,-.418,.075,.065,.131,0x517181]];
  for(const [i,[x,z,w,d,h,glass]] of lots.entries()){
    const y=height(x,z);
    box(x,z,y-.006,w+.014,d+.011,.029,pale,'block');
    box(x,z,y+.023,w+.018,d+.013,.004,white);
    const a=i===2||i===4?.13:0;
    box(x,z,y+.026,w,d,h-.026,glass,'block',a);
    for(const s of sides){
      const u=x+s*(w*.5-.003)*cos(a),v=z-s*(w*.5-.003)*sin(a);
      box(u,v,y+.026,.005,d+.005,h-.017,white,'terrace',a);
    }
    const floors=quality?11:6;
    for(let j=0;j<floors;j++){
      const b=y+.032+(h-.036)*j/floors;
      box(x,z,b,w+.003,d+.003,.0017,i<2?0xc3e0db:0x93b3bb,'terrace',a);
    }
    box(x,z,y+h,w+.004,d+.002,.004,white,'terrace',a);
    if(i<2) {
      box(x,z,y+h+.004,w*.72,d*.78,.012,ink,'terrace',a);
      box(x,z,y+h+.016,w*.8,d*.86,.003,0xb6dad7);
    } else {
      for(let j=0;j<3;j++){
        const u=x+(j-1)*w*.097;
        box(u,z,y+h+.004+.009*j,w*(.81-.21*j),d*(.81-.17*j),.01,glass,'block',a);
      }
    }
  }
  put('turret',pale,.695,.062,-.448,.028,.097,.028);
  put('turret',ink,.695,.114,-.448,.031,.008,.031);
  put('bazaarDome',gold,.695,.117,-.448,.027,.015,.027);
}

function crossing({box,shaft,sea,height},x,z,endX,endZ,stays) {
  const dx=endX-x,dz=endZ-z,L=hypot(dx,dz),a=atan2(-dz,dx);
  const level=stays?.031:.022,width=stays?.031:.021;
  const at=(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)];
  function span(u,v,y,w,d,h,c,kind='terrace',tilt=0){
    box(...at(u,v),y-h/2,w,d,h,c,kind,a,tilt);
  }
  span(L/2,0,level-.003,L,width,.006,0x727b81);
  for(const s of sides) {
    span(L/2,s*width*.5,level,L,.0016,.0024,white);
    const u=s<0?0:L,landing=height(...at(u,0));
    const rise=level-landing,run=stays?.056:.033;
    span(u+s*run/2,0,level-rise/2-.002,hypot(run,rise),width,.004,0x787673,'terrace',-s*atan2(rise,run));
    span(u,0,level*.5,.012,width+.001,level,0xc2b398);
  }
  const lampColours=[0xa89aff,0x64b2ff,0x66cebc,0xffc846,0xff725b];
  for(let j=0;j<4;j++) {
    const u=L*(j+.5)/4;
    shaft(...at(u,0),sea-.003,.008,level,0xaaa299);
    if(!stays)continue;
    const h=.11-.012*(j%2);
    span(u,0,level+h*.5,.008,.013,h,0xe0c093);
    span(u,0,level+h,.009,.014,.003,gold,'neon',.42);
    for(const s of sides)for(let k=0;k<5;k++){
      const run=L*(.056+.014*k),rise=h*(.37+.098*k);
      span(u+s*run*.5,0,level+rise*.5+.001,hypot(run,rise),.0014,.00125,
        lampColours[k],'neon',-s*atan2(rise,run));
    }
  }
  for(let k=0;k<(stays?7:3);k++) {
    const u=L*(.075+k*.14),v=k%2?-.006:.006;
    span(u,v,level+.002,.016,.006,.004,k%3?white:red);
    span(u,v,level+.005,.009,.005,.002,ink);
  }
}

export function mekongBanks(parts) {
  const {box,put,palm,height,density,random,sea,quality}=parts;
  sokha(parts);
  islandTowers(parts);
  // Bassac link to the city and the four cable fans of Koh Pich–Koh Norea.
  crossing(parts,.291,-.182,.27,-.351,false);
  crossing(parts,.205,-.431,.42,-.9,true);
  for(let j=0;j<Math.floor(830*density);j++){
    const x=random()*2.42-1.21,z=-.285-random()*.89,edge=mekong(x,z);
    if(z>=quay(x)||edge<.014)continue;
    if(abs(x+.398)<.157&&abs(z+.613)<.083||abs(x-.505)<.243&&abs(z+.438)<.068)continue;
    if(abs(x-(.205-.458*(z+.431)))<.029&&x>0||abs(x-.277)<.024&&z>-.425)continue;
    const y=height(x,z);
    if(y<sea+.002)continue;
    const r=.012+random()*.021;
    put('crown',greens[j%4],x,y+r*.57,z,r,r*.91,r*.82,x*18);
    if(quality&&j%15===0)palm(x,z,.056);
  }
  for(let i=-14;i<=14;i++){
    const x=i*.078,z=-1.049+.026*sin(6*i),y=height(x,z);
    if(abs(x-.45)<.066)continue;
    const h=.026+random()*.045;
    box(x,z,y-.011,.059,.053,h+.011,i%2?0xe6af89:pale,'house');
    box(x,z,y+h,.064,.059,.005,i%3?red:jade);
    if(i%3===0)palm(x-.033,z+.045,.047);
  }
}

// Narrow plots share party walls. Deep first-floor balconies and projecting
// signboards create a continuous covered footway facing the side streets.
export function shopStreets({box,height,put,palm,lamp,random,density,crowd,districtLot}) {
  const finishes=[0xafa778,0xe5b176,0xf2d6ac,0xbe6c55,0x95b4af,0xffedcc];
  function shop(x,z,w,d,h,a,j,near) {
    const y=height(x,z),c=finishes[j%finishes.length],awning=j%2?jade:red;
    const front=(u,v,b,width,depth,thick,paint,kind='terrace')=>
      box(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),y+b,width,depth,thick,paint,kind,a);
    front(0,0,-.005,w,d,h+.005,c,'house');
    front(0,0,h,w+.001,d+.004,.003,j%3?0x98442e:0x585954);
    if(near) {
      const v=d/2;
      front(0,v,.001,w*.74,.002,.013,ink);
      front(0,v+.003,.014,w,.009,.002,awning);
      front(0,v+.007,.018,w*.83,.0015,.003,white);
      for(const s of sides)front(s*w*.437,v+.006,0,.002,.002,.018,white);
      front(0,0,h+.002,w*.67,d*.73,.004,c);
      if(j%4===0)front(-w*.34,v+.005,.021,.003,.009,.011,j%8?red:jade,'neon');
    }
    if(hypot(x,z)<.72)districtLot(x,z,w,d,h+y+.005);
  }
  for(const side of sides)for(let col=0;col<11;col++) {
    for(let j=0;j<18;j++) {
      const x=side*(.411+col*.074),z=-.064+j*.04+.017*sin(col*3);
      if(abs(z-.217)<.032||j%7===6||hypot(x,z)>1.17)continue;
      const near=col<2 && j<10;
      if(!near&&random()>density*.58+.4)continue;
      const a=-side*PI/2;
      shop(x,z,.0385,.05,.031+random()*.031,a,j+col,near);
      if(near&&j%3===0)crowd(x-side*.036,z,4,.022);
      if(near&&j%4===1)palm(x-side*.04,z,.046);
    }
  }
  for(let j=0;j<10;j++) for(let i=-6;i<=6;i++) {
    if(i===0||i%5===0||random()>density*.48+.48)continue;
    const x=i*.049,z=.302+.078*j;
    shop(x,z,.046,.051,.024+.025*random(),PI,j+i+7,j===0);
  }
  for(let j=-8;j<=8;j++){
    if(!j)continue;
    const x=j*.045;
    palm(x,.248,.027+random()*.023);
    if(j%2)lamp(x,.197);
    if(j%3===0)crowd(x,.19,4,.02);
    // Three-wheel tuk-tuks, a dark canopy over a bright passenger bench.
    if(j%2) {
      const z=.217+.005*Math.sign(j),y=height(x,z);
      box(x,z,y+.001,.014,.008,.004,j%3?red:jade);
      box(x-.002,z,y+.005,.009,.007,.004,ink);
      box(x-.002,z,y+.009,.011,.009,.0015,0x333633);
      for(const k of sides)put('barge',ink,x+.004*k,y+.0015,z,.002,.002,.0045);
    }
  }
}

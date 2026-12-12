import { MathUtils } from 'three';
import { pedestrian,streetLife } from './landmark-street-life.js';

const {smoothstep,lerp}=MathUtils;
const {sin,cos,abs,min,max,hypot,atan,PI}=Math;
const pearl=0xfff4dc,sand=0xe6ceaa,tile=0xaa5138,ink=0x294359;
const brass=0xae8251,cypress=0x285740,teal=0x2b6866,amber=0xffc17b,sides=[-1,1];
const curve=x=>.058+smoothstep(abs(x),.32,1.1)*(.172+.098*sin(x*6));

export function cornicheHeight(x,z,waves,y,level) {
  const edge=curve(x)-z;
  const ridge=smoothstep(-z,.32,1.65)*(.245+.154*waves+.058*sin(x*9));
  const block=level+ridge+smoothstep(hypot(x,z),.24,.71)*(.36*y+.01*waves);
  return lerp(-.029,block,smoothstep(edge,-.009,.006));
}

export function corniche(street) {
  const {put,height,density}=street;
  const hi=density>.6;
  const box=(x,z,b,w,d,h,c,kind='terrace',yaw=0,roll=0)=>put(kind,c,x,b+h/2,z,w,h,d,yaw,roll);
  const person=(x,z,i)=>pedestrian(put,height,x,z,i);
  function palm(x,z,h){
    const b=height(x,z);
    box(x,z,b-.002,.0023,.0023,h+.002,0x916644,'trunk');
    for(let j=0;j<(hi?11:7);j++){
      const a=j*2.4+x*22;
      put('crown',j%2?0x658440:0x386340,x+.007*cos(a),b+h-.002,z-.007*sin(a),
        .011,.002,.0034,a,.33-.17*(j%6));
    }
  }
  function grove(x,z,h,i){
    const b=height(x,z);
    if(b<.003)return;
    if(i%5===0) {
      put('crown',cypress,x,b+h*.48,z,.0054,h*.55,.0054);
      return;
    }
    const r=h*.41;
    box(x,z,b-.003,.003,.003,h*.73,0x66452a,'trunk');
    put('crown',[0x285c47,0x617d36,0x416638,0x7b9342][i%4],x,b+h*.61,z,r,r*.87,r*.93);
    if(hi&&hypot(x,z)<.56)for(const s of sides)
      put('crown',s>0?0x396742:0x6d8c3b,x+r*.57*s,b+h*(.59+s*.18),z+r*.37,r*.72,r*.63,r*.65);
  }
  function lamp(x,z,y){
    box(x,z,y,.0013,.0013,.016,ink);
    put('streetlight',amber,x,y+.017,z,.0026,.0032,.0026);
    box(x,z,y+.0186,.0036,.0036,.001,ink);
  }
  const d={...street,box,palm,person,lamp,grove,hi};
  quarters(d);
  gardens(d);
  // The seafront road turns inland on either side of the museum gardens.
  // Its straight sections use the same traffic paths as the other cities.
  const grade=height(0,-.131);
  const corridors=[{x:0,z:-.131,tx:1,tz:0,span:.205,width:.017}];
  for(const s of sides){
    corridors.push({x:s*.241,z:.028,tx:s,tz:0,span:.163,width:.017},
      {x:s*.15,z:-.055,tx:0,tz:1,span:.144,width:.017});
    box(s*.15,-.051,grade-.003,.018,.178,.0034,0x6d6e69);
    for(let j=0;j<8;j++)box(.15*s,-.122+j*.019,grade+.0005,.0007,.008,.0002,pearl);
    for(let j=0;j<37;j++) {
      const x=s*(.17+j*.018),z=curve(x),b=height(x,z-.03);
      const slope=(curve(x+.009)-curve(x-.009))/.018;
      const yaw=-atan(slope),w=.0183*hypot(slope,1);
      box(x,z-.01,-.012,w,.02,b+.013,sand,'quay',yaw);
      box(x,z-.03,b-.003,w,.019,.0034,0x6d6e69,'terrace',yaw);
      box(x,z-.03,b+.00046,w*.41,.0009,.00021,pearl,'terrace',yaw);
      box(x,z-.002,b+.001,w,.0016,.0018,pearl,'quay',yaw);
      if(j%3===0)palm(x,z-.018,.027+.009*cos(9*j+.5*s));
      if(j%3===1)lamp(x,z-.005,b);
      if(j%5===3){
        box(x,z-.014,b+.001,.009,.003,.002,brass,'terrace',yaw);
        box(x,z-.016,b+.002,.009,.001,.003,brass,'terrace',yaw);
      }
      if(j<18||hi)person(x,z-.009,j+2);
    }
  }
  box(0,-.131,grade-.003,.316,.018,.0034,0x6d6e69);
  for(let j=-7;j<=7;j++)box(.02*j,-.131,grade+.0005,.008,.0007,.0002,pearl);
  return streetLife({...street,corridors});
}

// A park and cafe walk around the museum break the street grid. Clipped
// hedges, a pair of paths, benches and garden lights frame the old stone.
function gardens({box,put,person,lamp,grove,palm,height}) {
  for(const s of sides){
    const grade=height(0,-.09);
    box(.07*s,-.097,grade-.002,.123,.036,.0025,0x678740);
    box(.074*s,-.091,grade+.0006,.127,.007,.0008,sand);
    for(let j=0;j<6;j++){
      const x=s*(.019+j*.021);
      grove(x,-.108,.027+.016*sin(j*5+s),j+1);
      if(j%2)lamp(x,-.096,grade);
      person(x,-.09,j+8);
    }
    for(let j=0;j<6;j++) {
      const z=-.073+j*.019;
      if(j%2===0)grove(s*.128,z,.024+.01*cos(j),j);
      if(j%3===1)person(s*.134,z,j);
      put('crown',0x5e7531,s*.137,grade+.002,z,.003,.004,.01);
    }
    // Stone steps meet the quay on their outer edges.
    box(.143*s,.05,-.007,.038,.017,.023,sand,'quay');
    box(.143*s,.057,.016,.038,.002,.002,ink);
    lamp(s*.143,.047,.016);
    for(let j=0;j<4;j++)person(s*(.09+j*.016),.043,9+j);
    for(let j=0;j<6;j++){
      const x=s*(.179+.023*j),z=.007,y=height(x,z);
      if(j%3===2){palm(x,z,.031);continue;}
      box(x,z,y,.0012,.0012,.013,brass);
      put('pine',j%3?0xc83b37:pearl,x,y+.013,z,.009,.005,.009);
      put('turret',brass,x,y+.004,z,.004,.0015,.004);
      for(const t of sides)box(x+t*.006,z,y,.0023,.003,.0035,teal);
      person(x,z+.009,14+j);
    }
  }
}

// Triple-arched central halls and projecting side rooms under hipped tile
// roofs alternate with the long modern apartment elevations of the coast.
function mansion({box,put,hi},x,z,w,d,y,b,index,paint) {
  const h=.029+(index%2)*.009,F=z+d*.5;
  box(x,z,b,w,d,y+h-b,paint,'house');
  box(x,z,y+h,w+.002,d+.002,.002,pearl);
  if(index%3===0){
    // A roof terrace with a planted balustrade and timber pergola.
    for(const s of sides){
      box(x,z+s*d*.48,y+h+.002,w,.0015,.0027,pearl);
      box(x+s*w*.48,z,y+h+.002,.0015,d,.0027,pearl);
      for(const t of sides)box(x+s*.013,z+t*.008,y+h+.002,.001,.001,.008,brass);
    }
    for(let j=-3;j<=3;j++)box(x+j*.0046,z,y+h+.01,.0025,.02,.0012,brass);
    put('crown',0x4b7e41,x-.01,y+h+.004,F-.003,.008,.004,.0032);
  }else{
    put('roof',index%2?tile:0xc76241,x,y+h+.008,z,w*.75,.014,d*.75,PI/4);
  }
  box(x,F,y+.011,w+.002,.004,.002,pearl);
  for(let j=-1;j<=1;j++){
    const u=x+j*.0085;
    box(u,F,y+.013,.0066,.002,.009,ink);
    put('bazaarDome',ink,u,y+.022,F,.0033,.0041,.001);
    if(hi)box(u,F+.001,y+.013,.00075,.0009,.012,brass);
    box(u,F,y+.001,.0045,.0019,.008,j?teal:0x674327);
  }
  for(const s of sides){
    box(x+s*w*.4,F+.001,y+.013,.006,.005,h-.013,paint);
    box(x+s*w*.4,F+.0034,y+.016,.004,.0014,.008,teal);
  }
  box(x,F+.004,y+.012,.029,.009,.0014,pearl);
  box(x,F+.008,y+.016,.029,.001,.001,ink);
  for(let j=-3;j<=3;j++)box(x+.0047*j,F+.008,y+.013,.0008,.001,.0035,ink);
  box(x,F+.005,y+.008,.027,.009,.0016,index%2?0xc85b40:teal);
  if(index%4===1) {
    // Bougainvillea on a trellis beside the front balcony.
    const u=x-w*.43;
    box(u,F+.006,y,.0014,.0013,.023,brass);
    for(let j=0;j<5;j++) {
      put('crown',0x416f33,u+.002*j,y+.012+.003*j,F+.006,.004,.004,.003);
      put('crown',0xb2446f,u+.002*j,y+.013+.003*j,F+.008,.0028,.0028,.002);
    }
  }
}

function residence({put,box,hi},x,z,w,d,y,b,i,c,n) {
  const type=i%5,F=z+.5*d,h=n*.0107,top=y+h;
  const shade=[0x895d4b,0x4b676c,0x9d7355,0x36767a,0xb49777][type];
  box(x,z,b,w,d,top-b,c,'block');
  box(x,z,top,w+.002,d+.002,.0025,pearl);
  if(type===0) {
    box(x+w*.22,z-.008,top,.012,.014,.01,shade);
    put('turret',0xd7d9ca,x-w*.22,top+.006,z,.004,.009,.004);
  } else if(type===2||type===3){
    box(x,z,top+.002,w*.78,d*.63,.008,shade);
    box(x,z,top+.01,w*.84,d*.71,.0016,pearl);
  } else if(i%2===1)box(x,z,top+.002,w*.58,d*.56,.005,c);
  if(hypot(x,z)>.61)return;
  if(type===2||type===4){
    box(x-w*.36,F,y,.011,.009,h+.005,shade);
    box(x-w*.36,F+.005,y+.005,.005,.001,h-.007,ink);
  }
  for(let j=1;j<n;j++){
    const g=y+.0107*j,side=j%2?1:-1;
    if(type===1){
      const u=x+w*.27;
      put('turret',0x497284,u,g+.004,F-.002,.0105,.008,.009);
      put('turret',pearl,u,g,F-.002,.012,.002,.011);
      box(x-.005,F,g,w*.75,.009,.002,pearl);
    }else{
      const u=x+(type===0?side*w*.21:type===2?.006:0),span=w*[.53,1,.7,1,.85][type];
      box(u,F+.001,g,span,.009,.0018,pearl);
      box(u,F+.005,g+.001,span,.0014,.0026,type===3?0x528697:shade);
      if(hi&&j%3===1&&type!==4)put('crown',0x558133,u+.005,g+.004,F+.005,.003,.002,.002);
    }
  }
  box(x,F+.002,y+.008,w*.78,.009,.0014,shade);
}

function quarters(d){
  const {height,random,grove,palm,hi,density,districtLot}=d;
  const paints=[0xe9c491,0xe9daa8,0xe9ad97,0xe3c597,0xd2a78c,0xf2e9d6,0x91bbbb];
  const flats=[0xdab395,0xe3c9ae,0xb3bcb6,0xebe1c9,0xaca996,0xd7c4b7,0xcaa483];
  for(let row=0;row<14;row++)for(let col=-17;col<=17;col++){
    const index=(col+17)*11+row*137;
    const x=.068*col+.004*sin(index*4)+.009*sin(row*6.8);
    const z=curve(x)-.091-.073*row-.008*cos(index*3);
    const r=hypot(x,z),near=r<.48;
    if(abs(x)<.185&&z>-.162||r>1.11||row===2&&abs(x)<.185)continue;
    const w=.039+.014*random(),depth=.035+.009*random();
    let y=height(x,z),b=y;
    for(const s of sides)for(const t of sides){
      const v=height(x+s*w/2,z+t*depth/2);
      b=min(b,v);y=max(y,v);
    }
    if(b<.004||y-b>.048)continue;
    if((index%7===3||index%11===4||r>.71&&random()>.66*density)&&row!==0){
      grove(x,z,.041+.019*random(),index);
      if(hi)grove(x+.016,z+.013,.029,index+3);
      continue;
    }
    const id=Math.floor(random()*7);
    let roof;
    if((row===0&&abs(col)<=5)||random()<(near?.39:.18)){
      if(r<.6)mansion(d,x,z,w,depth,y,b-.004,index,paints[id]);
      else {
        d.box(x,z,b-.004,w,depth,y-b+.034,paints[id],'house');
        d.put('roof',index%2?tile:0xc76241,x,y+.036,z,w*.75,.013,depth*.75,PI/4);
      }
      roof=y+.056;
    }else{
      const n=3+Math.floor(random()**1.27*(near?6:11));
      residence(d,x,z,w,depth,y,b-.004,index,flats[id],n);
      roof=y+.0107*n+.012;
    }
    if(near){
      districtLot(x,z,w*.5,depth*.5,roof);
      const X=x+.03;
      if(index%3===0)palm(X,z,.035);
      else grove(X,z+.01,.027+.009*cos(index),index);
    }
  }
}

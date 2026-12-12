import { marketStreets } from './landmark-market-streets.js';
// Urban edges between the foreground model and the mapped building lots.
// Use the same local ground, instance layers and height field as the streets.
import { pedestrian } from './landmark-street-life.js';

const {sin,cos,PI,abs,hypot,atan2,max,min}=Math;
const stone=0xe9d7b4, ivory=0xfff3d9, slate=0x4d5b64, copper=0x48847b;
const iron=0x3a4248, glass=0x304557, amber=0xffde94;
const sides=[-1,1];

const bank=z=>-.267+.058*sin(4*z);
export function daugava(x,z,level,sea){
  const d=abs(x-bank(z)+.149)-.149;
  return sea-.028+(max(.014,level)-sea+.028)*min(1,max(0,.5+d/.02));
}

function streetKit({height,put,districtLot}) {
  const box=(x,z,y,w,d,h,c,a=0,kind='terrace')=>put(kind,c,x,y+h/2,z,w,h,d,a);
  const shaft=(x,z,y,r,h,c)=>put('turret',c,x,y+h/2,z,r,h,r);
  function beam(x,z,y,u,v,top,r,c) {
    const span=hypot(u-x,v-z),rise=top-y;
    put('terrace',c,(x+u)/2,(top+y)/2,(z+v)/2,hypot(span,rise),r,r,atan2(z-v,u-x),atan2(rise,span));
  }
  function lamp(x,z,y=height(x,z)) {
    shaft(x,z,y,.00075,.014,iron);
    box(x,z,y+.013,.0024,.0024,.003,amber,0,'streetlight');
    box(x,z,y+.016,.003,.003,.001,iron);
  }
  function lime(x,z,i,scale=1) {
    const y=height(x,z), h=scale*(.012+.003*sin(13*i));
    shaft(x,z,y-.001,.0015,h+.004,0x6f4f35);
    put('crown',i%3===0?0x538444:i%2?0x41664b:0x719345,x,y+h*1.53,z,h*.76,h,h*.74);
  }
  // Front and back are both visible from an orbit. Bay count stays
  // integral on each wing even where the widths of adjacent lots differ.
  function house(x,z,yaw,w,d,h,wall,roof,floors,seed,ornate=false) {
    const y=height(x,z), c=cos(yaw), s=sin(yaw);
    const part=(u,v,a,b,e,f,t,k)=>box(x+u*c+v*s,z-u*s+v*c,y+a,b,e,f,t,yaw,k);
    districtLot(x,z,(w*abs(c)+d*abs(s))/2,(w*abs(s)+d*abs(c))/2,y+h+.011);
    part(0,0,-.004,w,d,h+.004,wall);
    part(0,0,h,w+.002,d+.002,.0023,ivory);
    for(let j=0;j<3;j++)part(0,0,h+.002+j*.0024,w-j*.003,d*(1-.27*j),.0025,roof);
    part(w*.33,0,h+.005,.004,.005,.01,wall);
    const bays=Math.max(3,Math.round(w/.009)),pitch=w/bays,dy=h/floors;
    for(let i=0;i<bays;i++){
      const u=pitch*(i+.5-bays/2);
      for(let j=0;j<floors;j++){
        const a=dy*j+.002;
        const lit=(11*i+7*j+seed)%5===0;
        part(u,0,a,pitch*.53,d+.0008,dy*.59,glass);
        if(lit)part(u,0,a+.0004,pitch*.44,d+.001,dy*.46,amber,'streetlight');
        if(ornate)part(u,0,a-.001,pitch*.74,d+.002,.0011,ivory);
      }
      if(ornate && (i===0||i===bays-1)) {
        part(u,0,.008,.0014,d+.003,h-.007,ivory);
        part(u,0,h+.002,.003,d+.002,.004,stone);
      }
    }
    for(const dir of sides){
      part(0,dir*d/2,.001,.006,.002,.009,iron);
      for(let j=0;j<floors;j++)part(dir*w/2,0,j*dy+.0018,.0009,d*.6,dy*.62,glass);
    }
    part(0,0,dy,w+.001,d+.004,.0016,stone);
  }
  function crowd(x,z,n,w,d) {
    for(let i=0;i<n;i++)pedestrian(put,height,x+sin(i*41.17)*w,z+cos(i*8.45)*d,i);
  }
  return {put,height,box,shaft,beam,lamp,lime,house,crowd};
}

function riga({put,height,box,beam,house,shaft,lamp,crowd,lime}) {
  // A cable-stayed crossing and waterfront on the open side of Old Riga.
  const z=-.283, x=bank(z)-.179;
  box(x+.028,z,.025,.387,.024,.005,slate);
  for(const s of sides){
    const v=z+s*.011;
    box(x+.028,v,.03,.386,.001,.002,ivory);
    beam(x,z+s*.019,.001,x,z+s*.001,.204,.006,stone);
    for(let i=1;i<9;i++)for(const dir of sides){
      beam(x,z+s*.002,.204-i*.009,x+dir*i*(dir>0?.023:.017),v,.03,.00092,ivory);
    }
  }
  for(let i=-22;i<=22;i++)for(const s of sides) {
    const v=i*.029, u=bank(v)+(s<0?-.298:0);
    const a=atan2(.232*cos(v*4),1);
    box(u,v,-.018,.009,.03,.033,0x806957,a);
    box(u,v,.014,.017,.03,.002,0xbcb298,a);
    if(i%2)lamp(u,v,.016);
    if(i%3===0)lime(u+s*.013,v,i);
    if(s<0&&i%2&&abs(i+10)>1){
      const h=.032+.069*(.5+.5*cos(i*17));
      box(u-.055,v,.012,.048,.047,h,i%3?0xc89068:0xc2bd9e,0,'block');
      box(u-.055,v,.012+h,.049,.047,.006,slate);
    }
  }
  // Alternating oriels, shell crowns, carved masks and copper roof lanterns.
  const colours=[0xdbb985,0x8fa8b4,0xd8936a,0xe4d9c0,0x8aafaa];
  for(let i=0;i<7;i++){
    const u=(i-3)*.048,v=-.157+.01*sin(i*.8),h=.049+.009*(i%3);
    house(u,v,0,.046,.034,h,colours[i%5],i%2?copper:slate,4,i,true);
    const y=height(u,v);
    for(const s of sides){
      const a=u+s*.014;
      box(a,v+.019,y+.015,.01,.006,h-.015,ivory);
      for(let k=1;k<=3;k++)box(a,v+.022,y+.003+k*h/4,.006,.001,.007,glass);
      put('pine',copper,a,y+h+.009,v+.017,.008,.018,.008);
    }
    shaft(u,v+.017,y+h,.003,.011,ivory);
    put('crown',stone,u,y+h+.005,v+.021,.004,.005,.002);
    if(i%2)put('bazaarDome',copper,u,y+h+.009,v,.012,.013,.012);
  }
  for(let i=-2;i<=2;i++){
    house(-.157,.039*i,-PI/2,.037,.031,.033+(i+2)%3*.006,colours[i+2],slate,3,i+2,true);
    lamp(-.125,i*.039);
  }
  const y=height(0,.09);
  for(let j=0;j<32;j++){
    const a=j*PI/16;
    box(.029*sin(a),.099+.029*cos(a),y+.00035,.0057,.003,.00065,j%2?0x803c31:0xebe3ca,a);
  }
  crowd(-.059,.082,22,.046,.028);
  crowd(.054,.103,15,.049,.021);
}

function tartu({height,box,beam,shaft,lamp,house,lime,put,crowd}) {
  // Neoclassical town hall facing the university, with the Emajõgi and
  // white arched footbridge visible between the two streets.
  const x=-.171,z=-.066,y=height(x,z);
  house(x,z,PI/2,.094,.039,.048,0xd4917f,0x903c2b,3,3,true);
  box(x+.009,z,y+.05,.02,.021,.024,0xe7a38f);
  box(x+.009,z,y+.072,.025,.025,.003,stone);
  shaft(x+.009,z,y+.075,.011,.014,0x904236);
  put('bazaarDome',copper,x+.009,y+.089,z,.012,.013,.012);
  shaft(x+.009,z,y+.101,.001,.012,0xd7ad49);
  put('crown',ivory,x+.019,y+.063,z,.002,.006,.006);
  for(let i=-5;i<=5;i++){
    const a=i*.046;
    if(abs(i)>1)house(a,-.164,0,.043,.027,.028+.005*(i%2),i%2?0xf3cb93:0xb3bbbe,slate,2,i+5);
  }
  for(const s of sides){
    for(let j=-17;j<=17;j++){
      if(abs(j)<2)continue;
      const u=j*.026, v=-.31+.074*cos(5*u)+s*.061;
      lime(u,v,j,.88);
      if(j%3===0)lamp(u,v+s*.01);
    }
  }
  for(let i=0;i<4;i++)house(.168,.098-i*.052,-PI/2,.049,.034,.027+i*.004,
    [0xe5bc73,0xe5b19b,0xcdc9aa,0xb1b7c3][i],0x874b42,2,i,true);
  const v=-.236;
  box(0,v,.024,.021,.148,.005,0xb4a597);
  const arch=i=>.028+.039*(1-(i/10)**2);
  for(let j=-10;j<10;j++) {
    const u=v+j*.0067;
    beam(0,u,arch(j),0,u+.0067,arch(j+1),.0045,ivory);
    if(j%2)shaft(0,u,.028,.0007,arch(j)-.028,ivory);
  }
  crowd(.02,.109,27,.09,.016);
}

function berlin({height,box,shaft,put,lime,lamp,crowd}) {
  // Stone cornices, glazed courtyard entrances and recessed penthouses
  // flank Pariser Platz. The central view through the gate stays open.
  for(const s of sides){
    for(let j=0;j<4;j++){
      const x=s*.173,z=.038+.045*j, y=height(x,z);
      const h=.036+.005*(j%3);
      box(x,z,y-.003,.041,.044,h+.003,[0xe3d8c7,0xb5977c,0xe0ddd1,0xd3b8a0][j],0,'block');
      box(x,z,y+h,.043,.045,.002,stone);
      box(x,z,y+h+.002,.033,.04,.006,slate);
      box(x-s*.021,z,y,.003,.043,.011,glass);
      for(let i=-3;i<=3;i++)box(x-s*.023,z+i*.0065,y,.004,.0014,.012,ivory);
      if(j===1) {
        box(x-s*.024,z,y+.009,.01,.036,.002,0x663126);
        for(let k=-1;k<=1;k++){
          const u=z+k*.012;
          shaft(x-s*.028,u,y+.01,.00042,.024,iron);
          for(const [row,colour] of [0x26272a,0xb82626,0xf5c442].entries())
            box(x-s*.028,u+.004,y+.031-row*.0017,.0005,.008,.0018,colour);
        }
      }
      lamp(x-s*.033,z);
    }
    for(let j=0;j<15;j++) {
      const z=.202+j*.022;
      lime(s*.032,z,j,.85);
      if(j%3===0)lamp(s*.022,z);
      if(j<8)lime(s*.06,z,j);
    }
    for(let j=0;j<16;j++){
      const x=s*(.077+.024*(j%4)),z=-.042-Math.floor(j/4)*.022;
      if(abs(x)<.117&&z>-.061)continue;
      lime(x,z,j,1.3);
    }
    crowd(s*.119,.097,19,.012,.06);
  }
  // Tiergarten runs to the west of the gate; patchy stands leave paths
  // between groves and a gap over the museum island and river.
  for(let i=0;i<214;i++){
    const x=-.558+.345*sin(i*421),z=.094+.225*cos(i*35.4);
    if(x>-.25 || z<-.096 || abs(z-.33*x-.238)<.024)continue;
    lime(x,z,i,1.25+.45*sin(i*11));
  }
}

function bissau({height,box,shaft,put,crowd,lamp}) {
  const paint=[0xd79b3e,0xe8d2ae,0x5eb0b1,0xd9845d,0xf7b693];
  const cloth=[0xe03b37,0xf1cb46,0x2d8575,0x4462a7,0xf4ebc3];
  // A shaded market lane with deep verandas and broad zinc eaves.
  for(let i=-4;i<=4;i++){
    const x=i*.041,z=-.151+.008*cos(i),y=height(x,z);
    const h=i%3?.022:.035;
    box(x,z,y-.003,.039,.035,h+.003,paint[(i+4)%5]);
    for(const side of sides){
      for(let j=-2;j<=2;j++){
        box(x+.007*j,z+side*.0175,y+.004,.004,.002,h-.007,j===0?glass:0x245752);
        shaft(x+.009*j,z+side*.024,y,.00087,h,ivory);
      }
      box(x,z+side*.02,y+h*.48,.04,.011,.0018,ivory);
      box(x,z+side*.024,y+h*.55,.04,.0012,.001,0x644335);
    }
    const zinc=i%3?0x6e9695:0x8a593c;
    for(let j=0;j<4;j++)box(x,z,y+h+j*.0016,.043-j*.003,.054-j*.009,.0017,zinc);
    for(let j=-1;j<=1;j++)box(x+j*.009,z-.002,y+h+.006,.0009,.019,.001,ivory);
  }
  for(let i=-5;i<=5;i++){
    const x=-.17,z=i*.026,y=height(x,z);
    const c=cloth[(i+5)%5];
    box(x,z,y,.012,.022,.005,0x835838);
    for(const s of sides)shaft(x,z+.01*s,y,.0007,.013,iron);
    for(let j=-2;j<=2;j++){
      box(x,z+.0044*j,y+.013,.019,.0044,.0016,j%2?c:ivory);
      put('crown',paint[j+2],x+.005,y+.007,z+.004*j,.003,.002,.002);
    }
  }
  for(let i=0;i<51;i++){
    const x=i<26?-.214-.045*sin(i*13):.132+.021*cos(i);
    const z=(i%26)*.022-.34;
    const y=height(x,z);
    if(y<.004)continue;
    const h=.021+.01*cos(i*7);
    shaft(x,z,y,.0016,h,0x725039);
    for(let k=0;k<8;k++){
      const a=k*PI/4+i;
      put('crown',k%2?0x30673e:0x628644,x+.009*cos(a),y+h,z-.009*sin(a),.012,.002,.0037,a,-.28);
    }
    if(i%4===0)lamp(x-.009,z);
  }
  crowd(-.145,-.015,36,.009,.108);
  crowd(.045,.091,23,.054,.02);
}

const districts={...marketStreets,riga_centre:riga,tartu_university:tartu,brandenburg_gate:berlin,bissau};
export function citySquares(key,street){
  const build=districts[key];
  if(build)build(streetKit(street));
}

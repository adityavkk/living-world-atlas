import { portBoulevard } from './landmark-harbour-boulevard.js';
// Reserve the whole precinct, including the planted margins. The town
// footprints and the nearer, individually drawn buildings meet here.
const {sin,cos,abs,PI,hypot}=Math;
const stone=0xf2e4c5, slate=0x364353, copper=0x357870, brass=0xe8b756, lit=0xffce77;
const sides=[-1,1];
export function northernLot(id,x,z) {
  switch(id) {
    case 'tartu_university':
      return hypot(x+.314,z+.061)<.125 || abs(x-.19)<.101 && abs(z+.412)<.086;
    case 'rauma_town':
      return hypot(x+.186,z+.238)<.11 || hypot(x-.225,z+.316)<.085 || abs(x+.41)<.092 && abs(z+.412)<.09;
    case 'odesa_opera':
      return hypot(x-.232,z+.196)<.128 || abs(x+.199)<.095 && abs(z+.19)<.093 || abs(x-.247)<.089 && abs(z-.107)<.039;
    default: return false;
  }
}

function spire({shaft,put},x,z,y,r,h,c) {
  shaft(x,z,y,r*.84,h*.14,c);
  put('pine',c,x,y+h*.57,z,r,h*.86,r);
  shaft(x,z,y+h*.97,r*.055,h*.142,brass);
  put('crown',brass,x,y+h*1.097,z,r*.14,r*.14,r*.14);
}

function pineStand({put,height,shaft},x,z,i,h) {
  const y=height(x,z);
  shaft(x,z,y-.002,.0019,h*.79,0x654637);
  for(let j=0;j<3;j++){
    const r=h*(.206-.035*j);
    put('pine',[0x1d4a41,0x305f49,0x40775a][(i+j)%3],x,y+h*(.42+.185*j),z,r,h*.45,r);
  }
}

function rauma(k) {
  const {box,beam,put,height,lamp,shaft,lime,crowd}=k;
  // Church of the Holy Cross. A long limewashed nave with steep
  // shingled slopes, attached sacristy and an octagonal bell stage.
  const x=-.186,z=-.238,y=height(x,z);
  box(x,z,y-.004,.122,.058,.045,0xe1d9bf);
  box(x+.029,z+.033,y,.034,.031,.026,stone);
  for(const s of sides){
    put('terrace',slate,x,y+.061,z+s*.016,.054,.003,.131,PI/2,-s*.94);
    for(let i=-2;i<=2;i++){
      box(x+i*.02,z+s*.029,y+.012,.006,.002,.02,slate);
      box(x+i*.02-.009,z+s*.029,y,.004,.008,.033,0xc7bda7);
      if(i%2===0)box(x+i*.02,z+s*.029,y+.014,.003,.0025,.016,lit,0,'streetlight');
    }
    for(let j=0;j<9;j++)box(x+s*.061,z,y+.041+j*.0046,.002,.056-j*.006,.0047,stone);
  }
  const u=x-.054;
  k.districtLot(x,z,.062,.032,y+.081);
  k.districtLot(u,z,.018,.018,y+.139);
  box(u,z,y,.031,.033,.082,0xebe4d1);
  box(u,z,y+.082,.035,.037,.004,0xa9a69d);
  shaft(u,z,y+.086,.016,.024,stone);
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    box(u+.015*sin(a),z+.015*cos(a),y+.09,.006,.002,.013,slate,a);
  }
  spire(k,u,z,y+.109,.021,.069,slate);
  for(let i=0;i<21;i++){
    const a=2*PI*i/21;
    const xx=x+.091*cos(a),zz=z+.076*sin(a);
    if(i%5===0)lamp(xx,zz);
    else if(i<11)lime(xx,zz,i,1.2);
    else pineStand(k,xx,zz,i,.05+.019*sin(7*i));
  }
  // Rauma's concrete water tower with its projecting observation deck.
  const tx=.225,tz=-.316,b=height(tx,tz);
  k.districtLot(tx,tz,.039,.039,b+.155);
  shaft(tx,tz,b-.006,.017,.11,0xbab9ad);
  for(let j=0;j<6;j++)shaft(tx,tz,b+.102+.003*j,.019+.003*j,.0033,0xcdc9b9);
  shaft(tx,tz,b+.12,.039,.014,0xebe9df);
  shaft(tx,tz,b+.134,.038,.008,slate);
  for(let i=0;i<24;i++){
    const a=i*PI/12;
    shaft(tx+.038*sin(a),tz+.038*cos(a),b+.134,.001,.008,stone);
  }
  shaft(tx,tz,b+.142,.04,.003,0xced1ca);
  shaft(tx,tz,b+.145,.012,.01,0xe6e3d6);
  shaft(tx,tz,b+.155,.0008,.023,slate);
  for(let j=0;j<3;j++){
    const xx=-.43+j*.035,zz=-.432+j*.023,base=height(xx,zz);
    k.house(xx,zz,0,.032,.071,.031,0xa5583c,slate,2,j);
    const h=.071+.032*j;
    shaft(xx,zz,base+.035,.006,h,0xa55b44);
    for(let n=0;n<3;n++)shaft(xx,zz,base+h+.01+n*.011,.0063,.003,stone);
  }
  for(let i=0;i<97;i++){
    const u=.48*sin(14.6*i),v=-.508-.08*cos(i*4.6);
    if(northernLot('rauma_town',u,v))continue;
    if(i%3===1)lime(u,v,i,1.55+.37*sin(i*7));
    else pineStand(k,u,v,i,.029+.023*(1+sin(i*6.8)));
  }
  // Low wooden garden fences, painted posts, and striped awnings along
  // the market lane leave the sight line to the old town hall open.
  for(const sign of sides){
    for(let j=0;j<9;j++){
      const x=sign*.146,z=.083+j*.018,y=height(x,z);
      box(x,z,y,.002,.017,.008,sign===1?0x963828:0xc59f67);
      box(x,z,y+.008,.003,.018,.0015,stone);
      shaft(x,z-.009,y,.0016,.012,stone);
      if(j%3===0)lime(x+sign*.01,z,j,1.28);
      if(j%4===0)lamp(x-sign*.009,z);
    }
    for(let i=0;i<3;i++){
      const x=.099*sign,z=.122+i*.027,y=height(x,z);
      box(x,z,y,.016,.019,.007,0x98603c);
      for(const s of sides)shaft(x,z+s*.008,y,.0007,.016,slate);
      for(let j=-2;j<=2;j++)beam(x-.011,z+.004*j,y+.016,x+.011,z+.004*j,y+.014,.0041,j%2?stone:sign===1?0x1e7b72:0xcb4931);
    }
    crowd(.081*sign,.155,12,.006,.031);
  }
}

function tartu(k){
  const {box,height,beam,shaft,put,lamp,lime,house}=k;
  // Open pointed bays and the roofless twin west towers on Toomemägi.
  const x=-.314,z=-.061,y=height(x,z),brick=0xa94f36;
  for(const s of sides){
    const v=z+.026*s;
    for(let i=0;i<=8;i++){
      const u=x-.06+.015*i;
      box(u,v,y-.015,.006,.01,.076,brick);
      box(u,v+.006*s,y-.015,.004,.013,.057,0x954531);
      if(i===8)break;
      beam(u,v,y+.043,u+.0075,v,y+.059,.005,brick);
      beam(u+.0075,v,y+.059,u+.015,v,y+.043,.005,brick);
      box(u+.0075,v,y+.059,.016,.01,.006+.004*cos(i*3),brick);
    }
    box(x-.067,v,y-.012,.03,.027,.106,brick);
    box(x-.067,v,y+.087,.033,.03,.0025,0xdb9166);
    for(let i=-1;i<=1;i++){
      box(x-.067+i*.007,v,y+.061,.0036,.028,.019,slate);
      box(x-.067+i*.01,v,y+.094,.007,.026,.005+.004*i,brick);
    }
  }
  k.districtLot(x-.067,z,.016,.04,y+.099);
  house(x+.044,z,0,.064,.046,.049,brick,slate,3,6);
  for(let i=0;i<37;i++){
    const a=i*2*PI/37;
    lime(x+.109*cos(a),z+.085*sin(a),i,1.02+.45*sin(i*2.8));
  }
  // The circular Snail Tower at the river bend has a curved ribbon of
  // balconies, a bronze-coloured core and a staggered crown.
  const tx=.191,tz=-.417,b=height(tx,tz);
  k.districtLot(tx,tz,.033,.033,b+.157);
  shaft(tx,tz,b-.008,.03,.15,0x506574);
  for(let i=0;i<13;i++)shaft(tx,tz,b+.011*i,.033,.002,0xc0c9c7);
  for(let j=0;j<24;j++){
    const a=j*PI/12,u=tx+.03*sin(a),v=tz+.03*cos(a);
    box(u,v,b,.002,.002,.142,0x91a5a3,a);
    if(j%3===1)box(u,v,b+.033+(j%7)*.011,.006,.002,.006,lit,a,'streetlight');
  }
  shaft(tx-.012,tz,b+.14,.017,.017,0xb88963);
  house(.133,-.415,.14,.039,.047,.047,0xcebfa6,slate,3,14);
  for(const s of sides)for(let i=-8;i<=8;i++){
    const u=i*.038,v=-.31+.074*cos(u*5)+s*.052;
    if(abs(i)<1)continue;
    const w=u+.038,t=-.31+.074*cos(w*5)+s*.052;
    beam(u,v,.013,w,t,.013,.006,0xc0ac8b);
    if(i%2)lamp(u,v,.016);
  }
}

function odesa(k) {
  const {box,put,shaft,house,height,lime,lamp,crowd}=k;
  portBoulevard(k);
  // Cathedral Square. The ochre bell tower and green domes punctuate
  // the otherwise low, continuous cornices above the opera district.
  const x=.232,z=-.196,y=height(x,z);
  house(x,z,0,.12,.063,.049,0xeacb87,copper,2,8,true);
  box(x,z,y+.041,.062,.076,.018,stone);
  shaft(x,z,y+.059,.026,.024,0xe1c68b);
  for(let i=0;i<14;i++){
    const a=i*PI/7;
    shaft(x+.026*sin(a),z+.026*cos(a),y+.06,.002,.023,stone);
  }
  put('bazaarDome',copper,x,y+.083,z,.029,.026,.029);
  spire(k,x,z,y+.107,.006,.016,brass);
  const tx=x-.057;
  k.districtLot(tx,z,.02,.02,y+.136);
  k.districtLot(x,z,.029,.029,y+.107);
  for(let i=0;i<3;i++){
    const w=.04-i*.007,base=y+.039*i;
    box(tx,z,base,w,w,.04,0xe8c275);
    box(tx,z,base+.036,w+.005,w+.005,.004,stone);
    for(const s of sides){
      box(tx,z+s*w*.5,base+.009,w*.35,.002,.021,slate);
      for(const t of sides)shaft(tx+t*w*.366,z+s*w*.5,base+.003,.0017,.032,stone);
    }
  }
  spire(k,tx,z,y+.117,.017,.054,copper);
  const u=-.199,v=-.19,b=height(u,v);
  house(u,v-.037,0,.126,.043,.044,0xe8ad76,slate,3,2,true);
  for(const s of sides)house(u+.054*s,v+.001,0,.03,.054,.036,0xe8be86,copper,2,3,true);
  for(let i=-5;i<=5;i++)shaft(u+i*.009,v-.009,b,.0022,.035,stone);
  box(u,v-.009,b+.035,.101,.009,.004,stone);
  for(const s of sides){
    for(let i=0;i<13;i++){
      const xx=s*(.13+i*.019),zz=.013+.004*sin(i*2);
      lime(xx,zz,i,1.13+.3*cos(i*1.8));
      if(i%3===0)lamp(xx,zz+.009);
    }
    for(let j=0;j<13;j++){
      const xx=.14*s,zz=.029+j*.01;
      if(j%2)lamp(xx,zz);
      else lime(xx,zz,j,1.06);
    }
    crowd((s<0?-.102:.036),.096,17,.007,.031);
  }
  for(let i=-12;i<=12;i++){
    const x=i*.031;
    if(abs(x)<.134)continue;
    lime(x,-.082,i,1.52);
    if(i%2)lamp(x,-.066);
  }
  for(let i=0;i<28;i++){
    const a=i*PI/14;
    lime(x+.11*cos(a),z+.083*sin(a),i,1.55+.52*sin(i*6.7));
  }
  // Tree-lined streets beyond the old theatre district.
  for(let j=-12;j<=12;j++){
    const xx=j*.034;
    lime(xx,-.447+.008*sin(j),j,1.46+.4*cos(j));
    if(j%2===0)lamp(xx,-.427);
  }
  // A curved pair of Tuscan colonnades overlooking the harbour.
  for(let j=0;j<2;j++)for(let i=-4;i<=4;i++){
    const a=i*.19,r=.066+j*.01,u=.247+r*sin(a),v=.044+r*cos(a),y=height(u,v);
    shaft(u,v,y,.0023,.034,stone);
    shaft(u,v,y+.032,.003,.003,stone);
    box(u,v,y+.035,.015,.01,.004,stone,a);
  }
  crowd(.244,.134,16,.044,.009);
}
export const northernStreets={rauma_town:rauma,odesa_opera:odesa,tartu_university:tartu};

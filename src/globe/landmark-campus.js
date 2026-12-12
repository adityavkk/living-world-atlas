import { pedestrian } from './landmark-street-life.js';

const {sin,cos}=Math;
const green=[0x255843,0x397454,0x5c8048,0x71964d];
const flags=[0xe64939,0xecd449,0x389451,0xf0ecd6,0x2a62ad];

export function campus(key,street){
  const {put,height,random,seaLevel}=street;
  const kosovo=key==='pristina',bhutan=key==='thimphu';
  if(kosovo)universityStreet(street);
  const park=kosovo||bhutan||['minsk','tartu_university','dublin','brazzaville','antwerp','hallgrimskirkja'].includes(key);
  if(!park)return;
  const palm=key==='brazzaville';
  const avenue=kosovo?.155:key==='dublin'?.126:.112;
  for(const side of [-1,1]){
    const x=side*avenue;
    const start=kosovo?-.146:.056;
    const end=kosovo?.17:.144;
    for(let i=0;i<10;i++){
      const z=start+(i+.5)*(end-start)/10;
      const y=height(x,z);
      if(y<seaLevel+.002)continue;
      const pitch=(end-start)/10;
      put('terrace',kosovo?0x5d904c:0x689350,x,y,z,.024,.002,pitch+.0002);
      if(i%2===1 || kosovo){
        const h=palm?.023:.011+random()*.012;
        put('trunk',0x66513e,x,y+h*.48,z,.0017,h,.0017);
        if(palm){
          for(let j=0;j<7;j++){
            const a=j*.898+i;
            put('crown',green[j%4],x+cos(a)*.006,y+h,z+sin(a)*.006,.01,.0018,.003,-a,-.24);
          }
        } else if(bhutan)put('pine',0x214d32,x,y+h,z,.009,.039,.009);
        else put('crown',green[i%4],x,y+h,z,.009,.013,.009);
      }
      if(i%3===1){
        put('terrace',0x32342f,x-side*.013,y+.008,z,.00095,.016,.00095);
        put('streetlight',0xfbd791,x-side*.013,y+.017,z,.0023,.003,.0023);
        put('terrace',0x865233,x-side*.014,y+.0016,z+.008,.003,.003,.009);
      }
    }
    if(bhutan){
      for(let i=0;i<12;i++){
        const z=.065+.006*i;
        const u=side*.081,h=height(u,z)+.035-.011*sin(i*Math.PI/11);
        if(!i || i===11)put('terrace',0x714227,u,h-.018,z,.0011,.037,.0011);
        put('terrace',0x766251,u,h,z,.0005,.00045,.0064,Math.PI/2,.28*cos(i*Math.PI/11));
        put('terrace',flags[i%5],u,h-.0035,z,.00062,.007,.005);
      }
    }
    for(let j=0;j<14;j++){
      const z=.109+random()*.034,u=side*(.011+.068*random());
      if(height(u,z)>seaLevel+.001)pedestrian(put,height,u,z,j+1);
    }
  }
}

// The National Library sits within an open university park. Keep the
// stepped mass dominant while framing it with Pristina's other rooflines.
function universityStreet({put,height,districtLot,density}){
  const {PI,hypot,atan2}=Math,hi=density>.6;
  const cream=0xe8decd,pale=0xf7f1df,brick=0x9c5643,tile=0xb15337;
  const slate=0x485a6b,ink=0x233245,amber=0xffc777,steel=0x929a9a,sides=[-1,1];
  const h=(x,z)=>height(x/1000,z/1000)*1000;
  const P=(c,x,z,y,w,d,b,kind='terrace',yaw=0,roll=0)=>
    put(kind,c,x/1000,(kind==='bazaarDome'?y:y+b*.5)/1000,z/1000,w/1000,b/1000,d/1000,yaw,roll);
  const lot=(x,z,w,d,b)=>districtLot(x/1000,z/1000,w/2000,d/2000,b/1000);
  function slope(c,x,z,y,u,v,b,w,t=1.4){
    const d=hypot(x-u,z-v);
    P(c,(x+u)/2,(z+v)/2,(y+b-t)/2,hypot(d,y-b)+.4,w,t,'terrace',atan2(z-v,u-x),atan2(b-y,d));
  }
  function path(x,z,u,v,w){
    const n=Math.ceil(hypot(x-u,z-v)/14);
    for(let i=0;i<n;i++){
      const a=x+(u-x)*i/n,b=z+(v-z)*i/n,A=a+(u-x)/n,B=b+(v-z)/n;
      slope(0xd7c8b3,a,b,h(a,b)+.14,A,B,h(A,B)+.14,w,1.55);
    }
  }
  function tree(x,z,r,i) {
    const y=h(x,z);
    P(0x624737,x,z,y-1,2.2,2.2,r*1.2,'trunk');
    put('crown',green[i%4],x/1000,(y+r*1.4)/1000,z/1000,r*.00086,r*.0011,r*.00086);
    if(hi&&i%3!==0)P(i%4===1?0xbd7067:0x6f9442,x+5,z-4,y+r*.85,r*.62,r*.62,r*.76,'crown');
  }
  function cross(x,z,b){
    P(ink,x,z,b,1.1,1.1,10);
    P(ink,x,z,b+6,6,1,1.15);
  }
  // Mother Teresa Cathedral: tiled basilica, half dome and two open bell
  // stages, with a pale clock face below the lower louvres.
  const x=-267,z=-64,y=h(x,z);
  lot(x,z,106,148,y+66);
  P(cream,x,z,y-6,81,120,38);
  P(pale,x,z,y+30,85,123,3);
  P(tile,x,z,y+33,61,88,17,'roof',PI/4);
  P(pale,x,z,y+33,43,109,14);
  for(let i=-7;i<=7;i++)P(pale,x+i*3,z,y+47,3.04,109,12-1.55*Math.abs(i));
  for(const s of sides){
    slope(tile,x+25*s,z,y+47,x,z,y+60,113,3);
    for(let i=-3;i<=3;i++){
      const Z=z+15*i;
      P(ink,x+41*s,Z,y+8,2,7,17);
      P(cream,x+41*s,Z-7,y+2,4,2,29);
      P(i%3?slate:amber,x+22*s,Z,y+38,1.8,6,6,i%3?'terrace':'signLight');
    }
  }
  P(pale,x,z+53,y,21,21,28,'turret');
  P(0xbc5941,x,z+53,y+28,21,21,13,'bazaarDome');
  for(let i=-3;i<=3;i++){
    const a=i*.46;
    P(ink,x+20.4*sin(a),z+53+20.4*cos(a),y+7,4.6,1.8,16,'terrace',a);
    if(i%2===0)P(amber,x+21.5*sin(a),z+53+21.5*cos(a),y+9,3,.85,12,'signLight',a);
  }
  const X=x+32,Z=z+43;
  lot(X,Z,29,29,y+128);
  P(cream,X,Z,y,22,22,67);
  for(const H of [64,89,114]){
    P(pale,X,Z,y+H,27,27,3);
    P(slate,X,Z,y+H+3,28,28,1);
  }
  for(let k=0;k<4;k++){
    const a=k*PI/2,dx=sin(a),dz=cos(a);
    put('turret',ink,(X+11*dx)/1000,(y+53)/1000,(Z+11*dz)/1000,.006,.0012,.006,a+PI/2,PI/2);
    put('turret',pale,(X+11.7*dx)/1000,(y+53)/1000,(Z+11.7*dz)/1000,.005,.0012,.005,a+PI/2,PI/2);
    for(const s of sides)P(ink,X+12.55*dx+s*1.3*dz,Z+12.55*dz-s*1.3*dx,y+53.4,3.6,.72,.75,'terrace',a,s*.63);
    for(const H of [68,93]){
      for(const s of sides)P(pale,X+10*dx+9*s*dz,Z+10*dz-9*s*dx,y+H,3,3,21);
      P(ink,X+7*dx,Z+7*dz,y+H,15,2,21,'terrace',a);
      P(cream,X+10*dx,Z+10*dz,y+H+18,18,3,3,'terrace',a);
      if(H===93)P(pale,X+10*dx,Z+10*dz,y+H,2,2,19);
      if(k===0||k===1)P(amber,X+8.1*dx,Z+8.1*dz,y+H+4,5,.7,10,'signLight',a);
    }
  }
  P(tile,X,Z,y+118,20,20,8,'roof',PI/4);
  cross(X,Z,y+126);
  // The Palace of Youth and Sports has a comb of exposed concrete
  // supports. Roof bays descend in three pitches to the curtain wall.
  const px=-229,pz=-265,g=h(px,pz);
  lot(px,pz,191,149,g+89);
  P(0x927455,px,pz,g-9,186,146,32);
  P(steel,px,pz,g+22,192,150,4);
  P(ink,px,pz+73,g+5,184,3,15);
  P(cream,px,pz+78,g+15,185,19,2);
  for(let i=-8;i<=8;i++){
    P(0xaf734d,px+i*11,pz+76,g,2,3,22);
    if(i%2===0)P(amber,px+i*11,pz+78,g+12,7,1,2,'signLight');
  }
  for(const s of sides){
    const H=[62,47,32,25];
    for(let k=0;k<3;k++){
      const a=pz+s*[0,17,42][k],b=pz+s*[17,42,73][k];
      slope(0x45505b,px,a,g+H[k],px,b,g+H[k+1],184,3);
      for(let j=0;j<6;j++){
        const t=(j+.5)/6;
        P(slate,px,a+(b-a)*t,g+25,181,Math.abs(b-a)/6+.1,H[k]+t*(H[k+1]-H[k])-25);
      }
      for(let i=-4;i<=4;i++){
        const u=px+i*22;
        slope(0xaf9981,u,a,g+H[k]+2,u,b,g+H[k+1]+2,3.1,4);
        if(k===0)slope(cream,u,a,g+87,u,b,g+47,3.1,3.7);
      }
    }
  }
  for(let i=-4;i<=4;i++)P(steel,px+i*22,pz,g+61,3,4,26);
  // Exposed brick and unfinished concrete distinguish the cross-plan
  // campus church from the white campanile on the opposite side.
  const u=133,v=-215,b=h(u,v);
  lot(u,v,105,109,b+90);
  P(brick,u,v,b-8,90,54,43);
  P(brick,u,v,b-8,56,92,49);
  P(brick,u,v,b+34,52,52,24);
  for(let i=0;i<4;i++){
    const a=i*PI/2,dx=sin(a),dz=cos(a),x=u+dx*42,z=v+dz*42;
    P(brick,x,z,b-4,15,15,31,'turret');
    P(steel,x,z,b+27,15,15,12,'bazaarDome');
    P(ink,x+dx*15,z+dz*15,b,7,1.5,16,'terrace',a);
    P(ink,x+dx*15,z+dz*15,b+16,3.5,1,4,'bazaarDome',a);
    for(const s of sides){
      const X=x+dx*11+dz*s*10,Z=z+dz*11-dx*s*10,A=a+s*.72;
      P(ink,X,Z,b+9,3,2,12,'terrace',A);
      P(ink,X,Z,b+21,1.5,1,2,'bazaarDome',A);
      P(brick,u+dx*44+dz*s*24,v+dz*44-dx*s*24,b-2,5,5,40);
    }
  }
  P(brick,u,v,b+57,23,23,13,'turret');
  for(let i=0;i<14;i++){
    const a=i*PI/7;
    P(ink,u+22.4*sin(a),v+22.4*cos(a),b+58,4,1.8,9,'terrace',a);
  }
  P(steel,u,v,b+70,24,24,17,'bazaarDome');
  cross(u,v,b+87);
  P(brick,u-41,v+29,b-4,16,16,62);
  P(steel,u-41,v+29,b+57,9,9,9,'bazaarDome');
  for(const s of sides)for(const t of sides)P(ink,u-41+s*3,v+29+t*8,b+36,3,1.7,17);
  for(const x of [-321,-205,78,187]){
    const z=x<0?9:-167,y=h(x,z);
    P(ink,x,z,y,1,1,18);
    P(amber,x,z,y+18,2.5,2.5,3,'streetlight');
    tree(x-11,z,14,6);
  }
  // Canopied espresso shops face the lawns. Outdoor tables and stools
  // stay below the NEWBORN letters when viewed from the entrance.
  for(const s of sides){
    for(let i=0;i<3;i++){
      const x=s*(99+21*i),z=164+3*i,y=h(x,z);
      P(0x805340,x,z,y,1.1,1.1,15);
      P(i===1?cream:flags[i],x,z,y+14,10,10,4,'pine');
      P(ink,x,z,y+4,4.2,4.2,1,'turret');
      for(const t of sides)P(brick,x+t*6,z,y,2,2,3);
      pedestrian(put,height,(x+3)/1000,(z-8)/1000,i+5);
    }
  }
  path(-185,68,-185,-349,18);
  path(-341,-155,198,-155,14);
  path(-65,-343,-65,-109,9);
  path(-52,-328,84,-176,7);
  path(47,-343,47,-102,9);
  for(let i=0;i<11;i++){
    const z=-137-i*19;
    for(const x of [-83,62]){
      if(z< -176)tree(x,z,11+3*sin(i*6),i);
      if(i%3===0) {
        P(ink,x,z,h(x,z),1,1,15);
        P(amber,x,z,h(x,z)+15,2,2,3,'streetlight');
      }
    }
    tree(-203,-131+i*18,12+4*cos(i),i+4);
    pedestrian(put,height,-.107+i*.024,-.154,i);
  }
  for(let i=0;i<30;i++){
    const x=100+97*sin(i*4),z=-310+27*cos(i*6.5);
    tree(x,z,11+4*cos(i*5),i);
  }
}

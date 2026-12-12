import {pedestrian} from './landmark-street-life.js';

const {abs,min,max,cos,sin,hypot,PI,atan2}=Math;
const earth=[0xbd6841,0xb26239,0xd99154,0xcf8956,0xe1a775,0xb35636];
const wood=0x583221,cream=0xffe4a0,chalk=0xf3e4bc,ash=0x38241e;
const cloth=[0xb43525,0x204461,0xe6ad43,0x21786a,0x7e4431];
const sides=[-1,1];

// Keep the riverbank open around the potters. Heights and distances are
// thousandths of a scene unit, in east, south, elevation order.
export function segou({height,seaLevel,put,density,districtLot}){
  const grade=(x,z)=>1000*height(x/1000,z/1000), water=1000*seaLevel;
  const hi=density>.6;
  const p=(c,x,z,b,w,d,h,kind='terrace',yaw=0,roll=0)=>
    put(kind,c,x/1000,(b+h/2)/1000,z/1000,w/1000,h/1000,d/1000,yaw,roll);
  const lot=(x,z,w,d,h)=>districtLot(x/1000,z/1000,w/2000,d/2000,h/1000);
  const person=(x,z,i)=>pedestrian(put,height,x/1000,z/1000,i);
  function beam(c,x,z,y,u,v,H,w) {
    p(c,(x+u)/2,(z+v)/2,(y+H-w)/2,hypot(u-x,v-z,H-y),w,w,'terrace',
      atan2(z-v,u-x),atan2(H-y,hypot(u-x,v-z)));
  }
  function tree(x,z,h,n){
    const y=grade(x,z);
    if(y<=water+1)return;
    const broad=h>44;
    p(wood,x,z,y-2,h*.084,h*.084,h*.68+2,'turret');
    for(let k=0;k<(broad?6:3);k++){
      const a=k*2.4+n,dx=.32*h*cos(a),dz=.32*h*sin(a),H=h*(.75+.18*cos(5*k));
      if(broad)beam(wood,x,z,y+h*.42,x+dx,z+dz,y+H,3.1);
      p([0x496532,0x668238,0x41572a,0x788a44][(k+n)%4],x+dx,z+dz,y+H-h*.12,
        h*.35,h*.32,h*(broad?.24:.34),'crown',a);
    }
  }
  function light(x,z){
    const y=grade(x,z);
    p(wood,x,z,y,.95,.95,17);
    p(cream,x,z,y+16,2.8,2.8,3,'streetlight');
    p(wood,x,z,y+19,3.2,3.2,.8);
  }
  // Sekoro's small earthen mosque sits beside a broad, buttressed kapok.
  // Tapered finials, exposed toron and the projecting minaret catch the sun.
  const X=-175,Z=-125,Y=grade(X,Z);
  lot(X,Z,105,77,Y+87);
  p(0xa15c36,X,Z,Y-11,105,77,20);
  p(0xd69759,X,Z,Y+9,107,79,2);
  for(let i=0;i<5;i++)p(earth[2],X+9,Z+40+i*3,Y-2,31,3.6,13-i*2.6);
  p(earth[1],X,Z,Y+10,81,48,23);
  for(let j=-3;j<=3;j++){
    const x=X+j*12.5;
    p(earth[0],x,Z+23,Y+10,4,7,26);
    p(earth[0],x,Z+23,Y+35,4,5,10,'pine');
    if(j<3){
      p(ash,x+6,Z+24,Y+11,5,2,13);
      p(chalk,x+6,Z+25,Y+22,2.6,1.2,4,'bazaarDome');
    }
  }
  const u=X-27;
  for(let j=0;j<4;j++){
    p(earth[1],u,Z+2,Y+29+j*9,23-2*j,24-2*j,10);
    for(let k=-1;k<=1;k++)p(wood,u+k*6,Z+15-j,Y+36+j*9,1.4,8,1.4);
  }
  p(earth[1],u,Z+2,Y+65,11,11,17,'pine');
  p(chalk,u,Z+2,Y+81,1.6,1.6,2,'crown');
  for(const s of sides)light(X+s*39,Z+45);
  tree(-94,-120,79,10);
  for(let j=0;j<8;j++){
    const a=j*PI/4;
    beam(0x715038,-94+13*cos(a),-120+13*sin(a),grade(-94,-120),-94,-120,grade(-94,-120)+29,4.5);
  }
  // Walled compounds and shaded timber verandas replace urban high-rises.
  // Each group has a courtyard and one of three different roof plans.
  for(let row=0;row<11;row++)for(let col=-10;col<=10;col++){
    const i=row*21+col+10,x=col*93+16*sin(1.31*i),z=-42-row*76+9*cos(i);
    if(abs(x)<147&&z>-95||x>-287&&x< -46&&z< -60&&z> -205||hypot(x,z)<152)continue;
    if(x>84&&x<230&&z>-62)continue;
    const near=hypot(x,z)<468;
    const y=grade(x,z),m=earth[i%6],w=40+7*cos(i),d=32,h=14+5*sin(i*12)+9*(i%3===1);
    if(i%5===1||(!hi&&!near&&i%2)){
      tree(x,z,29+12*sin(i),i);
      continue;
    }
    const low=min(grade(x-w/2,z-d/2),grade(x+w/2,z+d/2),grade(x-w/2,z+d/2),grade(x+w/2,z-d/2),y)-3;
    if(y-low>29)continue;
    const top=y+h;
    lot(x,z,w+7,d+5,top+7);
    p(m,x,z,low,w,d,top-low);
    p(earth[(i+2)%6],x,z,top,w+2,d+2,2.6);
    if(i%3===1)p(earth[(i+4)%6],x-6,z-3,top+2,w*.6,21,7);
    if(i%4===2){
      p(earth[1],x+31,z+4,low,9,9,y-low+11,'turret');
      p(0xc3934f,x+31,z+4,y+10,12,12,13,'pine');
    } else p(m,x+18,z+19,low,41,4,y-low+7);
    if(!near){
      if(i%3===0)p(cream,x+8,z+16,y+6,2,2,3,'streetlight');
      if(hi&&i%4!==0)tree(x-32,z+18,28+8*sin(i*17),i);
      continue;
    }
    p(ash,x-5,z+16,y,6,1,11);
    for(const s of sides){
      p(wood,x+13*s,z+16,y+7,5,1,5);
      p(m,x+s*(w/2-1),z+16,low,3,5,top-low+5);
      if(i%2===0)p(wood,x+s*14,z+26,low,1.8,2,y-low+14);
    }
    if(i%2===0)p(0x90623c,x,z+22,y+13,w,12,2);
    if(i%3===0)p(cream,x+9,z+17,y+9,2,2,3,'streetlight');
    if(hi)for(let j=-2;j<=2;j++)p(wood,x+j*7,z+17,top-3,1.6,6,1.4);
    tree(x-33,z+12,24+10*cos(i),i+2);
  }
  // Open Niger festival stage, drum circle and a canopy of colored bunting.
  const stage=grade(161,-36);
  p(wood,161,-36,stage-4,76,43,9);
  lot(161,-36,76,43,stage+40);
  for(const s of sides){
    const x=161+34*s;
    p(wood,x,-44,stage,2,2,42);
    for(let j=0;j<3;j++)p(ash,x,-23,stage+5+7*j,8,7,6.8);
    p(cream,x,-44,stage+41,3,3,3,'streetlight');
  }
  for(let j=-5;j<=5;j++) {
    const x=161+6*j,a=stage+39-7*cos(j*.28);
    p(cloth[(j+5)%5],x,-44,a-5,5.9,1,5);
    beam(wood,x-3,-44,a-.5,x+3,-44,a+.5,.9);
    if(j%2===0)p(cream,x,-43,a-5,1.6,1.6,1.6,'signLight');
    if(abs(j)>3)continue;
    p(wood,x,-27,stage+5,2.4,2.4,5,'turret');
    p(chalk,x,-27,stage+10,2.7,2.7,.85,'turret');
    p(cloth[(j+5)%5],x,-32,stage+5,3,3,7);
    p(wood,x,-32,stage+12,1.7,1.5,1.8,'crown');
  }
  for(let j=0;j<32;j++)person(160+26*sin(31*j),6+14*cos(j*17),j);
  // Dyed bògòlan panels, pottery sellers and narrow painted pirogues.
  for(const s of sides){
    for(let i=0;i<5;i++){
      const x=s*(151+i*30),z=36+6*cos(i*3),y=grade(x,z);
      if(y<water+2)continue;
      p(wood,x,z,y,23,6,4);
      for(const t of sides)p(wood,x+t*11,z-5,y,1,1,21);
      p(wood,x,z-5,y+20,24,1,1);
      for(let j=-1;j<=1;j++){
        const u=x+j*7;
        p(j===0?ash:cloth[i],u,z-4,y+8,6,1,12);
        for(let k=0;k<3;k++)p(cream,u,z-3.3,y+10+k*3,5,.55,1,'terrace',0,(k%2?.42:-.42));
        p(i%2?0xb04e28:earth[2],u,z,y+5,2.4,2.1,2.6,'crown');
      }
      if(i%2)light(x+13,z);
      person(x,z+7,i+10);
    }
    for(let i=0;i<3;i++){
      const x=s*(144+102*i);
      let z=42;
      while(z<145&&grade(x,z)>water+1)z+=2;
      const y=max(grade(x,z-15),water+7);
      p(wood,x,z+18,y-2,11,67,2.5,'quay');
      for(const t of sides)for(let j=0;j<4;j++)p(wood,x+t*5,z-8+j*18,water-6,1,1,y+10,'turret');
      const X=x+15*s,V=z+46;
      p(wood,X,V,water-2.5,6,30,5,'hull');
      p(cloth[i+1],X,V,water+2,8,42,1.5);
      for(const t of sides)beam(wood,X,V+t*20,water+2,X,V+t*32,water+7,2.5);
      for(let j=-1;j<=1;j++)p(0xd58942,X,V+8*j,water+5,3,3.7,3,'crown');
    }
    for(let i=0;i<15;i++)tree(s*(314+i*39),8+11*sin(i),37+11*cos(i),i);
  }
  for(let i=0;i<430*density;i++){
    const x=1240*sin(43.3*i),z=(i%3?1:-1)*(557+472*(.5+.5*cos(i)));
    if(z<0&&abs(x)<870&&z> -820)continue;
    tree(x,z,27+14*sin(i),i);
  }
}

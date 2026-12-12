import {MathUtils} from 'three';
import {pedestrian} from './landmark-street-life.js';

const {abs,sin,cos,hypot,max,min,PI,atan2}=Math;
const {smoothstep,lerp}=MathUtils;
const sides=[-1,1], tau=2*PI;
const white=0xf7eddb,cream=0xf5d494,ink=0x294150,teak=0x714634,amber=0xffd286;
const paints=[0x6aaeb2,0xf6c458,0xdf7055,0x569681,0xb5412e,0x486d9c];

// Ridged rock face above the alluvial plain. The long axis descends in
// steps to the east, with separate granite shoulders on either side.
function kujur(x,z) {
  const u=x+.112,v=z+.568-.12*x+.043*sin(7*x);
  const shoulder=(a,b,w,d,h)=>h*max(0,1-((u-a)/w)**2-((v-b)/d)**2)**.74;
  const ridge=max(shoulder(-.11,0,.208,.182,.296),shoulder(.053,.035,.183,.185,.24),
    shoulder(.204,-.021,.146,.149,.184),shoulder(-.26,.004,.169,.128,.163));
  const joint=abs(sin(36*u+8*v+sin(18*v)))+.6*abs(sin(91*u-21*v));
  return ridge*(.84-.105*joint)+shoulder(0,.025,.5,.31,.04);
}
const nileEdge=x=>.035+smoothstep(abs(x),.12,.6)*(.096*sin(6*x)+.026*sin(17*x));
const farBank=x=>.42+.058*sin(7*x)-.027*cos(11*x);
const bay=x=>.038+smoothstep(abs(x),.145,.73)*(.265+.028*sin(x*11));
const paseo=x=>.052+smoothstep(abs(x),.143,.59)*(.098*sin(x*6)+.034*cos(x*9));
const mbini=z=>-.54+.062*sin(7*z);
function river(x,z,waves,y,water) {
  const bank=max(nileEdge(x)-z,z-farBank(x));
  const apron=smoothstep(hypot(x,z),.158,.52);
  const arena=smoothstep(hypot(x-.205,z+.149),.073,.099);
  const slope=.012+kujur(x,z)+arena*apron*(.007*waves+.058*y)+
    smoothstep(-z,.8,1.6)*(.067+.041*waves);
  return lerp(water-.024,slope,smoothstep(bank+.008*waves*apron,-.014,.007));
}
function caldera(x,z,waves,y,water) {
  const r=hypot(x,z*.91);
  const rim=smoothstep(r,.29,.89)*smoothstep(.91-z,0,.72);
  const ridge=.095*abs(sin(13*x+5*z))+.051*abs(sin(24*x+13*z+.68*waves));
  const slope=.012+rim*(.143+ridge+.063*waves+.29*y);
  return lerp(water-.029,slope,smoothstep(bay(x)-z,-.012,.007));
}
function estuary(x,z,waves,y,water) {
  const shore=paseo(x)-z, inlet=abs(x-mbini(z))-.054-.07*smoothstep(z,-.52,.01);
  const beach=smoothstep(abs(x),.135,.22);
  const sand=.012-.009*beach*(1-smoothstep(shore,.015,.052));
  const ground=sand+smoothstep(-z,.18,.96)*(.102+.074*waves+.18*y);
  return lerp(water-.026,ground,smoothstep(min(shore,inlet),-.014,.006));
}
const sites={
  juba_nile:{bearing:.16,tilt:2,sea:true,relief:river,
    tint(c,x,z,y,water) {
      if(y<water)return;
      const rills=sin(98*x+22*z+sin(32*z))*.5+.34*cos(123*x+37*y);
      const stone=smoothstep(kujur(x,z)+rills*.035,.047,.19);
      const vein=stone*(.054*rills+.018*sin(y*211));
      c.setRGB(.22+.075*sin(37*x)*sin(26*z)+.05*stone+vein,.32-.095*stone+vein,.07+.114*stone+vein);
    }},
  mindelo_bay:{bearing:-.24,tilt:5,sea:true,relief:caldera,
    tint(c,x,z,y,water) {
      if(y<water)return;
      const basalt=smoothstep(y,.023,.18),vein=.044*sin(31*x+15*z)*sin(x*43);
      c.setRGB(.48-.28*basalt+vein,.342-.21*basalt+vein,.213-.096*basalt+vein);
    }},
  bata_paseo:{bearing:.28,tilt:3,sea:true,relief:estuary,
    tint(c,x,z,y,water) {
      if(y<water)return;
      const green=smoothstep(paseo(x)-z,.044,.09);
      c.setRGB(.76-.66*green,.518-.254*green,.195-.141*green);
    }}
};
export function africanPort(id) { return sites[id]; }

export function portDistrict(id,street) {
  const p=parts(street);
  if(id==='juba_nile')whiteNile(p);
  else if(id==='mindelo_bay')portoGrande(p);
  else if(id==='bata_paseo')rioMuni(p);
}

// Street coordinates use east, south, base and dimensions in thousandths.
// House foundations follow the sampled triangles, including on the slopes.
function parts({put,height,density,seaLevel,districtLot}) {
  const water=seaLevel*1000,hi=density>.6;
  const grade=(x,z)=>height(x/1000,z/1000)*1000;
  const box=(c,x,z,b,w,d,h,kind='terrace',yaw=0,roll=0)=>
    put(kind,c,x/1000,(b+h/2)/1000,z/1000,w/1000,h/1000,d/1000,yaw,roll);
  function lot(x,z,w,d) {
    const corners=[grade(x,z)];
    for(const s of sides)for(const t of sides)corners.push(grade(x+s*w/2,z+t*d/2));
    const bottom=min(...corners),floor=max(...corners);
    return bottom<water+1||floor-bottom>24?null:[bottom-3,floor];
  }
  function beam(c,a,b,h,d) {
    const [x,z,y]=a,[X,Z,Y]=b;
    box(c,(x+X)/2,(z+Z)/2,(y+Y-h)/2,hypot(x-X,z-Z,y-Y)+.32,d,h,'terrace',
      atan2(z-Z,X-x),atan2(Y-y,hypot(x-X,z-Z)));
  }
  function lane(curve,offset,span,width,colour) {
    let last;
    for(let i=0;i<=span;i++) {
      const x=(i-span/2)*16,z=curve(x/1000)*1000+offset, y=grade(x,z);
      const point=y>water+2?[x,z,y-.72]:null;
      if(last&&point&&abs(last[2]-y)<6)beam(colour,last,point,3,width);
      last=point;
    }
  }
  function palm(x,z,h) {
    const y=grade(x,z);
    if(y<=water+1)return;
    box(teak,x,z,y-1,2.9,2.9,h+1,'trunk');
    for(let i=0;i<(hi?7:5);i++){
      const a=tau*i/(hi?7:5)+x,r=h*.195;
      box(i%2?0x367238:0x609044,x+r*cos(a),z-r*sin(a),y+h-3,r*1.55,3.5,4.1,'crown',a,-.3+.29*sin(i*7));
    }
  }
  function tree(x,z,h,i) {
    const y=grade(x,z);
    if(y<=water+.7)return;
    box(teak,x,z,y-2,h*.105,h*.105,h*.76,'trunk');
    const r=h*.43;
    box([0x397248,0x4b7235,0x305d38,0x678936][i%4],x,z,y+h*.29,r,r*.93,r*.9,'crown',i);
    if(hi&&h>25&&hypot(x,z)<570)
      box(0x65853f,x+r*.54,z+r*.18,y+.55*h,r*.67,r*.62,r*.69,'crown',x);
  }
  function lamp(x,z) {
    const y=grade(x,z);
    if(y<=water+1)return;
    box(ink,x,z,y-1,1.1,1.1,17);
    box(amber,x,z,y+16,2.9,2.9,3.5,'streetlight');
    box(ink,x,z,y+19.5,3.4,3.4,1.25);
  }
  function ferry(x,z,colour,k,sail=false) {
    if(grade(x,z)>=water)return;
    box(colour,x,z,water-4,29*k,8*k,5.4*k,'hull');
    box(white,x,z,water+3*k,47*k,12*k,2*k);
    box(ink,x-4*k,z,water+5*k,22*k,9*k,6*k);
    box(white,x-4*k,z,water+11*k,26*k,12*k,2*k);
    box(teak,x+5*k,z,water+5*k,1,1,(sail?49:17)*k);
    if(sail)box(white,x+13*k,z,water+9*k,11*k,1.3,43*k,'sail',0,.29);
  }
  function jetty(x,z,length) {
    const y=grade(x,z);
    if(y<water+1)return;
    box(teak,x,z+length/2,y,17,length,3,'quay');
    for(let j=0;j<=length;j+=17)for(const s of sides)
      box(0x4e3527,x+7*s,z+j,water-7,2.4,2.4,y+14);
  }
  const person=(x,z,i)=>{if(grade(x,z)>water+1)pedestrian(put,height,x/1000,z/1000,i);};
  const reserve=(x,z,w,d,y)=>districtLot(x/1000,z/1000,w/2000,d/2000,y/1000);
  return {grade,hi,density,water,box,lot,beam,lane,palm,tree,lamp,ferry,jetty,person,reserve};
}

function whiteNile({box,grade,hi,density,tree,person,lane,lot,lamp,jetty,ferry,water,beam,palm}) {
  lane(nileEdge,-34,83,15,0xb07a49);
  lane(x=>nileEdge(x)-.112*(1-smoothstep(abs(x-.205),.073,.126)),-152,78,13,0xad7447);
  // Konyo-Konyo market with open sheds, timber counters and painted taxis.
  for(let j=0;j<6;j++)for(let i=-11;i<=11;i++) {
    const k=23*j+i+11, x=i*52+8*sin(3*k),z=nileEdge(x/1000)*1000-76-j*52;
    if(hypot(x,z)<151 || z< -320&&x<295 || j===2 || (x>119&&x<299&&z<-85&&z>-235))continue;
    const levels=lot(x,z,38,31);
    if(!levels)continue;
    const [b,y]=levels, h=14+4*sin(i*11)+6*(k%3===0);
    if(k%5===1){tree(x,z,39,k);continue;}
    if(j>0)box([0xe9bd8e,0xd6864b,0xe4b768,0xa46b45][k%4],x,z,b,38,31,y+h-b,'house');
    else {
      for(const s of sides)for(const t of sides)box(teak,x+18*s,z+12*t,b,2,2,y+h-b);
      for(let n=-1;n<=1;n++) {
        box(teak,x+n*12,z+9,y,11,7,5);
        box(paints[(k+n+7)%6],x+n*12,z+9,y+5,5,3,4,'crown');
      }
      person(x,z+17,k);
    }
    for(const s of sides)box([0x7b9ca3,0x9c492f,0x7c7c69,0xb6c4b7][(k+j)%4],x,z+9*s,y+h+1,20,44,2,'tiles',PI/2,s*.29);
    if(hi&&j===1){
      box(paints[k%6],x,z+18,y+10,34,9,1.7);
      box(teak,x-8,z+16,y,6,2,12);
    }
  }
  // A packed-earth ring and open timber shade stands.
  const x=205,z=-149;
  box(0xc38b56,x,z,8,66,57,4.45,'turret');
  for(let j=0;j<28;j++){
    const a=tau*j/28,X=x+59*sin(a),Z=z+49*cos(a);
    if(j>1&&j<25){
      box(teak,X,Z,12,13,6,5,'terrace',a);
      box(cream,X,Z,17,13,7,1,'terrace',a);
    }
    if(j%2===0)person(X-8*sin(a),Z-8*cos(a),j);
  }
  for(const s of sides)person(x+3*s,z,s+2);
  for(const s of sides){
    const X=s*278,Z=1000*nileEdge(X/1000);
    jetty(X,Z-19,88);
    ferry(X,Z+85,s<0?0xbf542b:0x255768,1.04);
    for(let i=0;i<11;i++){
      const x=s*(146+i*41),z=1000*nileEdge(x/1000);
      if(abs(x-X)<29)continue;
      if(i%4===1)palm(x,z-16,31);else tree(x,z-19,32+8*sin(i),i);
      person(x-8,z-21,i);
      if(i%2)lamp(x+10,z-26);
      if(i%3===0){
        box(0xd9ad35,x,z-34,13,17,7,5);
        box(ink,x,z-34,18,11,7,3);
        box(white,x,z-34,21,12,7,1);
      }
    }
  }
  // The far bank is lower, with flooded grasses and islands of gallery forest.
  for(let i=0;i<920*density;i++) {
    const x=1.37*sin(i*2.41), z=i%3===0 ? farBank(x)+.014+.47*(.5+.5*sin(i*7)) : -.331-.82*(.5+.5*cos(i*11));
    const h=grade(x*1000,z*1000),q=kujur(x,z);
    if(q>.075)continue;
    if(z>0&&abs(x)<.21 || h<water+1)continue;
    tree(x*1000,z*1000,32+22*sin(i*.45),i);
  }
  for(let i=0;i<270*density;i++){
    const x=.99*sin(i*2.42),z=farBank(x)+.009+.018*sin(i);
    if(abs(x)<.13)continue;
    const y=grade(x*1000,z*1000);
    if(y<water-.8)continue;
    box(i%2?0x6e8e35:0x87983d,x*1000,z*1000,y-1,3.6,3.6,8+4*cos(i),'pine',i);
  }
  // A low bridge downstream and a broad-leafed bank beneath it.
  for(let k=0;k<12;k++){
    const X=-539+6*k,Z=-87+55*k;
    box(0x847660,X,Z,28,21,56,5,'quay',.109);
    for(const t of sides) {
      box(0xb9ab99,X+9*t,Z,33,1.6,56,3,'quay',.109);
      box(0x77675a,X+t*7,Z,-31,5,7,60);
    }
    if(k%3===1)beam(cream,[X-9,Z-28,32],[X-3,Z+28,38],1,1);
  }
}

function portoGrande({box,grade,density,hi,lot,lamp,palm,person,lane,jetty,ferry,tree,beam,water}) {
  lane(bay,-33,103,23,0x766d64);
  lane(bay,-145,77,12,0x95877c);
  // The Marginal follows the old caldera. Pastel plaster, narrow framed
  // doors and continuous wrought-iron balconies face the Atlantic.
  const walls=[0xe4ac6a,0x6db5b8,0xe28975,0x8bb578,0xf1cea5,0xde8b4f,0x90a8b5];
  for(let j=0;j<10;j++)for(let i=-14;i<=14;i++) {
    const k=i+14+j*29,x=i*47+(j%2)*12,z=bay(x/1000)*1000-80-j*55;
    if(hypot(x,z)<148||abs(i)===8||j===6&&i<5||!hi&&j>6&&i%2)continue;
    const w=42+2*sin(i),d=32,levels=lot(x,z,w,d);
    if(!levels)continue;
    const [base,y]=levels,c=walls[(k*5+j)%7],h=22+11*(k%3)+4*cos(k*47);
    if(k%16===4){tree(x,z,27,k);continue;}
    const top=y+h;
    box(c,x,z,base,w,d,top-base,'house');
    box(white,x,z,top,w+1,d+2,1.8);
    if(k%5<2)box(0xab533a,x,z,top+1,32,25,8,'roof',PI/4);
    else box(c,x-6,z-5,top+1,17,13,4);
    if(j>2||hypot(x,z)>470)continue;
    for(const s of sides)box(white,x+s*(w/2-1),z+16,y,2,2,h);
    box(ink,x-10,z+16,y,6,2,11);
    box(white,x,z+19,y+12,w+1,8,1.7);
    box(ink,x,z+23,y+18,w,1,1);
    if(hi)for(let l=-3;l<=3;l++)box(ink,x+6.5*l,z+23,y+13,.7,1,5);
    if(j===0) {
      box(paints[k%6],x,z+21,y+9,20,9,1.7);
      person(x+9,z+27,k);
    }
  }
  for(const s of sides){
    for(let i=0;i<16;i++){
      const x=s*(148+i*37),z=bay(x/1000)*1000;
      if(i%3===1)palm(x,z-20,33);
      lamp(x,z-12);
      person(x-5*s,z-19,i);
    }
    jetty(177*s,19,113);
    for(let j=0;j<4;j++) {
      const x=s*(157+j*67),z=bay(x/1000)*1000;
      ferry(x,z+119+17*sin(j),paints[j],.67+j*.11,true);
    }
  }
  // A breakwater of dark volcanic blocks shelters the marina. Two small
  // cranes and a moored cargo ship close the far side of the port.
  for(let j=0;j<30;j++) {
    const x=-593+11*j,z=108+j*12;
    box(j%2?0x564e4b:0x655c53,x,z,-9,16,14,17,'rock',j);
    box(0x968b7e,x,z,10,23,18,3,'quay',-.83);
  }
  for(const x of [423,504]) {
    const z=bay(x/1000)*1000;
    box(0x9b9184,x,z,water-21,81,58,37,'quay');
    for(const t of sides)beam(0xe1ac44,[x+11*t,z,16],[x,z,64],4,5);
    beam(0xefb544,[x,z-23,49],[x,z+56,79],3.9,5);
    beam(ink,[x,z+53,77],[x,z+53,39],1,1);
    box(0xf4cda3,x,z,47,14,15,12);
  }
  box(0x203a52,461,274,water-8,76,19,17,'hull');
  box(white,467,274,water+13,116,27,3);
  for(let j=0;j<6;j++)box(paints[j],427+16*j,274,water+16,15,24,12);
}

function rioMuni({box,grade,density,lot,person,palm,lamp,hi,lane,tree,jetty,ferry,water,reserve}) {
  // Two rows of coastal palms, benches and shade pergolas follow the
  // sweep of the paseo. The Mbini opens out to the west of town.
  lane(paseo,-63,45,19,0x766f63);
  lane(paseo,-85,45,17,0x575e60);
  for(let j=-10;j<=19;j++){
    const x=j*35,z=paseo(x/1000)*1000;
    if(abs(x)<140)continue;
    palm(x,z-51,38+6*cos(j));
    palm(x+8,z-99,32);
    lamp(x+13,z-53);
    person(x+11,z-42,j+10);
    const y=grade(x,z-36);
    box(cream,x,z-36,y,15,3,3);
    if(j%4===0) {
      for(const s of sides)for(const t of sides)box(teak,x+9*s,z-34+t*6,y,1.5,1.5,14);
      for(let k=-3;k<=3;k++)box(white,x+k*3,z-34,y+14,2,16,1.6);
      reserve(x,z-34,21,16,y+16);
      person(x+6,z-33,j+11);
    }
    if(j<10&&j%3===0){
      const b=grade(x,z-67);
      box(j%2?0xb34631:white,x,z-67,b,18,7,5);
      box(0x276980,x,z-67,b+5,12,7,4);
    }
  }
  const coatings=[0xe8cfac,0xdbd8ba,0xafd6ca,0xfcecc9,0xf3b078];
  for(let j=0;j<7;j++)for(let i=-5;i<11;i++){
    const x=i*70+11*(j%2),z=paseo(x/1000)*1000-151-j*61;
    const k=i+5+16*j;
    if(hypot(x,z)<153||abs(x/1000-mbini(z/1000))<.165)continue;
    const grade=lot(x,z,53,39);
    if(!grade)continue;
    if(k%4===1) {tree(x,z,47,k);continue;}
    const [b,y]=grade;
    const facade=coatings[k%5],floors=i%4===0||j>2?3+k%6:2+k%3,top=y+13*floors;
    box(facade,x,z,b,53,39,top-b,'block');
    box(white,x,z,top,55,41,2);
    box(facade,x+7,z-5,top+2,25,18,6);
    if(j>3&&!hi)continue;
    box(0x2e8591,x-21,z+20,y,9,2,top-y);
    box(white,x+19,z+22,b,3,6,top-b);
    for(let n=0;n<floors;n++) {
      box(0x285d75,x+3,z+20,y+n*13+3,28,2,7);
      box(white,x+3,z+23,y+n*13,34,8,2.7);
      if(hi&&j<2)box(0x52939c,x+3,z+26.5,y+n*13+3,34,1,2.5);
    }
  }
  for(let i=0;i<720*density;i++) {
    const x=.99*sin(2.39*i),z=-.14-.92*(.5+.5*sin(i*4));
    if(abs(x-mbini(z))<.12||z>-.48&&x>-.4&&x<.69)continue;
    if(grade(x*1000,z*1000)<water+1)continue;
    tree(x*1000,z*1000,39+25*sin(i*5),i);
  }
  jetty(242,70,146);
  for(let k=0;k<6;k++)ferry(208+68*k,236+54*cos(k*5),paints[k],.8,k%2===1);
}

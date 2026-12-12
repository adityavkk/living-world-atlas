import {MathUtils} from 'three';
import {pedestrian} from './landmark-street-life.js';
import {promenade} from './landmark-balkan-streets.js';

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
  const fan=shoulder(.031,.09,.475,.212,.055)+shoulder(-.287,-.05,.35,.26,.044);
  return ridge*(.751-.106*joint)+fan*(.82+.14*sin(57*u+9*v));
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
      const vein=stone*(.054*rills+.022*sin(y*211+7*sin(22*x+3*z)));
      const streets=smoothstep(nileEdge(x)-z,.008,.048)*(1-smoothstep(-z,.238,.36))*(1-smoothstep(abs(x),.44,.64));
      const cover=.033*sin(51*x+11*z)+.019*rills;
      c.setRGB(.13+cover+.13*stone+vein+.27*streets,.27+cover-.074*stone+vein-.021*streets,
        .055+.098*stone+vein+.049*streets);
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
  if(id==='juba_nile')return whiteNile(p,street);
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

function whiteNile({box,grade,hi,density,tree,person,lane,lot,lamp,jetty,ferry,water,beam,reserve},street) {
  const {stroll,move}=promenade(street);
  // Fan palms and broad umbrella crowns alternate along the trading lanes.
  function fanPalm(x,z,h) {
    const y=grade(x,z);
    if(y<water+1)return;
    const dx=h*.085*sin(32*x),t=y+h;
    beam(teak,[x,z,y-2],[x+dx,z,t],2.5,2.5);
    box(0x608639,x+dx,z,t-3,4.2,4.2,5.1,'crown');
    for(let k=0;k<(hi?9:6);k++) {
      const yaw=k*2.4+x,span=h*(.21+.04*cos(k)),u=x+dx+span*cos(yaw),v=z-span*sin(yaw);
      const rise=3+4*sin(13*k+x);
      box(k%2?0x437d37:0x718c31,u,v,t+rise-2,span*1.36,span*.43,2.3,'crown',yaw,rise*.04);
      if(hi)box(0x4a8128,u+span*.71*cos(yaw),v-span*.71*sin(yaw),t+rise-4,
        span*.9,span*.49,2.2,'crown',yaw,-.49);
    }
  }
  function umbrella(x,z,h,i) {
    const y=grade(x,z);
    if(y<water+1)return;
    box(teak,x,z,y-2,3,3,h*.74,'trunk');
    for(const t of sides) {
      beam(teak,[x,z,y+.38*h],[x+t*.26*h,z,y+.76*h],1.8,1.8);
      box(i%3?0x547934:0x43753b,x+t*.23*h,z,y+h*.64,h*.47,h*.51,h*.25,'crown',i);
    }
    box(0x668b37,x,z+.09*h,y+h*.74,h*.48,h*.42,h*.22,'crown',x);
  }
  // Thatched round tukuls sit in small household compounds. A second,
  // shallower eave shades each doorway below the steep grass cap.
  function tukul(x,z,r,seed) {
    const levels=lot(x,z,2*r,2*r);
    if(!levels)return;
    const [base,y]=levels,h=1.05*r;
    box(seed%2?0xbd8049:0xc99558,x,z,base,r,r,y-base+h,'turret');
    box(teak,x,z+r*.94,y,r*.56,1.7,h*.78);
    box(0x81552a,x,z,y+h-.8,r*1.31,r*1.31,3,'turret');
    box(seed%3?0xb3894c:0xcfa75c,x,z,y+h+.7,r*1.36,r*1.36,r*1.25,'pine',seed);
    box(teak,x,z,y+h+r*1.18,1.5,1.5,3);
    if(hi)for(const s of sides) box(teak,x+r*.7*s,z+r*.64,y,1.1,1.1,h);
  }
  for(const side of sides)stroll(t=>{
    const x=side*(.12+t*.343);
    return [x,nileEdge(x)-.03];
  },22);
  stroll(t=>[-.105+t*.212,.012],17);
  stroll(t=>[-.133+t*.246,-.106],13);
  lane(nileEdge,-34,83,15,0xb07a49);
  lane(x=>nileEdge(x)-.112*(1-smoothstep(abs(x-.205),.073,.126)),-152,78,13,0xad7447);
  // Konyo-Konyo market with open sheds, timber counters and painted taxis.
  for(let j=0;j<6;j++)for(let i=-11;i<=11;i++) {
    const k=23*j+i+11, x=i*52+8*sin(3*k),z=nileEdge(x/1000)*1000-76-j*52;
    if(hypot(x,z)<151 || z< -320&&x<295 || j===2 || (x>119&&x<299&&z<-85&&z>-235))continue;
    if(abs(x+106)<55 && abs(z+188)<42)continue;
    const levels=lot(x,z,38,31);
    if(!levels)continue;
    const [b,y]=levels, h=14+4*sin(i*11)+6*(k%3===0);
    if(k%5===1){umbrella(x,z,34+8*cos(k),k);continue;}
    if(j>2 && k%4<2) {
      tukul(x-7,z+3,12,k);tukul(x+11,z-11,8,k+1);
      if(k%3===1)fanPalm(x+11,z+12,39);
      continue;
    }
    if(j>0){
      const tall=j>2 && k%5===0;
      box([0xe9bd8e,0xd6864b,0xe4b768,0xa46b45][k%4],x,z,b,38,31,y+h-b+(tall?17:0),'house');
      box(ink,x+5,z+15,y,5,2,10);
      if(tall) {
        box(cream,x,z,y+h,39,33,2);
        box(white,x,z,y+h+17,40,33,2);
        box(ink,x-9,z-4,y+h+19,4,4,6,'turret');
        continue;
      }
    }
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
  // The lane immediately behind the waterfront has cloth roofs,
  // hand-painted zigzag borders, baskets of fruit and shaded tables.
  for(let j=-4;j<=4;j++) {
    const x=j*30,z=-68+5*cos(4*j),y=grade(x,z),color=paints[(j+6)%6];
    for(const s of sides)for(const t of sides)box(teak,x+s*12,z+t*9,y-2,1.4,1.4,21);
    for(const s of sides)box(s===1?color:cream,x,z+s*6,y+18,13.3,29,1.4,'terrace',PI/2,s*.35);
    for(let k=-2;k<=2;k++) {
      box(k%2?cream:color,x+5*k,z+12,y+13,5,1.3,5);
      box(k%2?0xb94736:0xd5b447,x+5*k,z+9,y+5,2.3,2,2.8,'rock',k);
    }
    box(teak,x,z+9,y,24,6,5);
    person(x+3,z+15,j+5);
    if(j%2)lamp(x-14,z+16);
  }
  for(let i=0;i<6;i++) {
    const x=-116+42*i,z=-141+3*sin(i*1.8);
    if(abs(x)>80)fanPalm(x,z,48+6*sin(i));
    else tukul(x+3*cos(i*7),z+4*cos(i*4),12.5+2.9*sin(i*11),i);
    person(x+14,z+16,i);
  }
  // A raised craft pavilion has an open porch with dyed textiles hung
  // above long tables. Short pennants follow the slack in the rope.
  const hx=-106,hz=-188,base=grade(hx,hz);
  box(0xdba056,hx,hz,base-3,61,34,31,'house');
  for(const s of sides)box(0x8a4733,hx,hz+s*12,base+29,26,67,2,'tiles',PI/2,s*.31);
  box(cream,hx,hz+23,base+18,68,14,2);
  for(let j=-4;j<=4;j++) {
    box(teak,hx+7*j,hz+27,base,1.4,1.4,19);
    box(paints[(j+7)%6],hx+7*j,hz+18,base+7,6,1,11);
    box(cream,hx+7*j,hz+18.5,base+12,6,1,1.2);
  }
  reserve(hx,hz,65,55,base+36);
  for(let j=-4;j<=4;j++) {
    const x=29*j,y=grade(x,-43);
    box(teak,x,-43,y-1,1.1,1.1,28);
    if(j===4)break;
    for(let n=0;n<4;n++){
      const u=x+n*7.25,h=y+26-3*sin(PI*n/4),h2=y+26-3*sin(PI*(n+1)/4);
      beam(ink,[u,-43,h],[u+7.25,-43,h2],.55,.55);
      box(paints[(j+n+6)%6],u+3.6,-43,(h+h2)/2-4.1,4.5,.6,4.1);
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
  for(let j=0;j<6;j++){
    const a=PI+.38+j*.46,u=x+65*cos(a),v=z+54*sin(a);
    for(const s of sides)box(teak,u+8*s*sin(a),v-8*s*cos(a),12,1.3,1.3,18);
    box(j%2?0xa65037:0xbf9553,u,v,29,25,14,2,'tiles',PI/2-a);
    if(j%2)fanPalm(x+77*cos(a),z+67*sin(a),48);
  }
  for(let j=0;j<12;j++)person(x+39*sin(j*1.4),z+37*cos(j*1.4),j);
  for(const s of sides){
    const X=s*278,Z=1000*nileEdge(X/1000);
    jetty(X,Z-19,88);
    ferry(X,Z+85,s<0?0xbf542b:0x255768,1.04);
    for(let i=0;i<11;i++){
      const x=s*(146+i*41),z=1000*nileEdge(x/1000);
      if(abs(x-X)<29)continue;
      if(i%4===1)fanPalm(x,z-16,41);else umbrella(x,z-19,27+8*sin(i),i);
      person(x-8,z-21,i);
      if(i%2)lamp(x+10,z-26);
      if(i%3===0){
        const road=grade(x,z-38)+1;
        const yaw=-Math.atan((nileEdge((x+6)/1000)-nileEdge((x-6)/1000))/.012);
        box(0xd9ad35,x,z-38,road,17,7,5,'terrace',yaw);
        box(ink,x,z-38,road+5,11,7,3,'terrace',yaw);
        box(white,x,z-38,road+8,12,7,1,'terrace',yaw);
      }
    }
  }
  // Small rocky outcrops and woodland follow the granite shoulders down
  // to the market. The upper ridges stay visible above the forest edge.
  for(let i=0;i<540*density;i++) {
    const x=-.87+1.51*street.random(),z=-.267-.42*street.random(),y=grade(x*1000,z*1000);
    const outcrop=kujur(x,z);
    if(outcrop>.068 && outcrop<.148 && i%4===0) {
      const r=9+7*street.random();
      // Half-bury granite slabs along a local contour. The boulders taper
      // away before the steep face, leaving its eroded channels exposed.
      const dx=grade(x*1000+6,z*1000)-grade(x*1000-6,z*1000);
      const dz=grade(x*1000,z*1000+6)-grade(x*1000,z*1000-6);
      if(hypot(dx,dz)<8)box(i%2?0x786c58:0x807460,x*1000,z*1000,y-r*.86,
        1.37*r,r*.84,.96*r,'rock',atan2(dx,dz));
    } else if(outcrop<.102 && z<-.334)tree(x*1000,z*1000,19+24*street.random(),i);
  }
  for(let i=-7;i<=7;i++) {
    const u=56*i+9*sin(3*i),v=-192-34*sin(i*.77);
    if(u>105&&u<294 || u<-49&&u>-156)continue;
    if(i%2)fanPalm(u,v,38+6*cos(i*4));else umbrella(u,v,44,i);
    tree(u+13,v+5,19,i+8);
  }
  for(const side of sides)for(let i=0;i<50*density;i++) {
    const u=side*(116+street.random()*330),v=nileEdge(u/1000)*1000-10+street.random()*9;
    const y=grade(u,v);
    if(y<water-3||abs(abs(u)-278)<16)continue;
    box(0x729338,u,v,max(y,water)-6,8,6,12,'sedge',i);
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
  return move;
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

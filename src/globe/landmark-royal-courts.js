import { quay, mekong, mekongTint, mekongBanks, shopStreets } from './landmark-mekong-banks.js';
import {Color,MathUtils} from 'three';
import {pedestrian} from './landmark-street-life.js';

const {abs,cos,sin,max,min,hypot,atan,PI,exp}=Math;
const {lerp,smoothstep:fade}=MathUtils;
const palace='phnom_penh_palace',sides=[-1,1];
const cream=0xfff3dc,ivory=0xe7d1aa,amber=0xffd18d,brass=0xe4ae45;
const cedar=0x774329,navy=0x254051,jade=0x236345,coral=0xb7452e;
const swatch=[0xfdf0db,0xe7cdb3,0xe8e0d8,0xf7eadd,0xf4e1b7,0xe4ba9d];
const lawn=new Color(0x599445),sand=new Color(0xd2b28e),stone=new Color(0xe5d8c2);
const asphalt=new Color(0x706e6d),rock=new Color(0x493d3b),ochre=new Color(0x916d5e);
const wave=x=>exp(-x*x);
const corniche=x=>-.315-.062*sin(x*4.9)**2-.23*wave((abs(x)-.52)/.16);
function ridge(x,z) {
  // A rocky spur on either side of Mutrah Bay, then receding ridges.
  const u=abs(x);
  const seam=.028*sin(32*z+12*x)+.014*sin(51*x-21*z);
  const spur=wave((u-.50+seam)/.129)*wave((z+.35+.021*sin(29*x))/.166)
    +.26*wave((u-.393)/.051)*wave((z+.21)/.085);
  const range=fade(u+.055*sin(z*17+x*4),.57,.92)*(.48+.28*cos(z*11+x*7))
    +fade(z+.07*cos(13*x),.58,1.27)*(.47+.24*sin(x*19+z*11));
  return spur+range;
}

export function royalRelief(id,x,z,waves,level,sea) {
  if(id===palace) {
    const bank=mekong(x,z);
    const inland=level+fade(hypot(x,z),.97,1.75)*(.018+.012*waves);
    if(z>=quay(x)-.035)return lerp(sea-.025,inland,fade(bank,-.014,.012));
    return lerp(sea-.008,inland,fade(bank,-.021,.033));
  }
  const shore=z-corniche(x);
  if(shore<-.025)return sea-.025;
  const f=fade(hypot(abs(x)-.5,z+.35),.048,.148);
  const striation=sin(45*x+35*z)+.48*cos(118*x-67*z)+.28*sin(213*x+79*z);
  const relief=.184*ridge(x,z)*(.98+(.21*waves+.127*striation)*f);
  return lerp(sea-.025,level+lerp(x>0 ? .158 : .146,relief,f),fade(shore,-.013,.025));
}

export function royalTint(id,tint,x,z,y) {
  const khmer=id===palace,u=abs(x),v=abs(z);
  const coast=khmer?mekong(x,z):z-corniche(x);
  if(khmer&&z<quay(x)-.03) {
    mekongTint(tint,x,z,coast);
    return;
  }
  const parks=khmer?max(u-.294,v-.161):max(u-.29,v-.247);
  const streets=min(abs(coast-.052),abs(u-.351),abs(z-(khmer ? .217 : .30)));
  tint.copy(khmer?stone:sand).lerp(lawn,1-fade(parks,-.004,.018));
  const square=max(u-.116,v-.107);
  const path=min(abs(x-(khmer?-.032:0)),abs(x-(khmer?.072:0)),abs(z-.127));
  if(square<0||path<.014&&parks<.095||coast<.036)tint.copy(stone);
  if(streets<.014&&coast>.012)tint.copy(asphalt);
  if(!khmer) {
    const band=sin(x*71+z*45+y*42+sin(71*z+x*19));
    tint.lerp(rock,fade(y,.018,.072)).lerp(ochre,fade(y,.03,.13)*(.45+.34*band));
  }
  tint.multiplyScalar(.976+.021*sin(67*z+84*x));
}

export function royalDistrict(id,{put,height,random,density,quality,districtLot,seaLevel}) {
  const khmer=id===palace,shore=khmer?quay:corniche;
  const box=(x,z,y,w,d,h,colour,kind='terrace',yaw=0,tilt=0)=>
    put(kind,colour,x,y+h/2,z,w,h,d,yaw,tilt);
  const shaft=(x,z,y,r,h,c)=>put('turret',c,x,y+h/2,z,r,h,r);
  const cone=(x,z,y,r,h,c)=>put('pine',c,x,y+h/2,z,r,h,r);
  function palm(x,z,h) {
    const y=height(x,z);
    if(y<=seaLevel)return;
    shaft(x,z,y-.003,h*.046,h*.88,0x895638);
    for(let i=0;i<7;i++){
      const a=i*PI*2/7+x*11;
      put('crown',i%3?0x438145:0x306530,x+h*.214*cos(a),y+h*(.86-.038*(i%3)),z-h*.214*sin(a),
        h*.33,h*.061,h*.084,a,.22-.255*(i%3));
    }
    put('crown',0x84913c,x,y+h*.86,z,h*.115,h*.178,h*.115);
  }
  function lamp(x,z) {
    const y=height(x,z);
    shaft(x,z,y,.00084,.021,navy);
    box(x,z,y+.02,.0031,.0031,.004,amber,'streetlight');
    cone(x,z,y+.024,.0028,.0025,navy);
  }
  function crowd(x,z,n,spread) {
    for(let j=0;j<n*density;j++){
      const u=x+(random()-.5)*spread,v=z+(random()-.5)*spread;
      if(height(u,v)>seaLevel+.002)pedestrian(put,height,u,v,j);
    }
  }
  function awning(x,z,a,hue) {
    const y=height(x,z);
    box(x,z,y,.026,.013,.008,cedar,'terrace',a);
    for(const s of sides) shaft(x+.012*s*cos(a),z-.012*s*sin(a),y,.00086,.019,cedar);
    for(let j=-2;j<=2;j++) {
      const u=x+.0054*j*cos(a),v=z-.0054*j*sin(a);
      box(u,v,y+.019,.0054,.02,.002,j%2?cream:hue,'terrace',a);
      put('barge',[0xd68b3c,0xcc5943,0xc55186,0xffbe53,0x7bad51][j+2],u,y+.009,v,.003,.0027,.004);
    }
  }
  const parts={box,shaft,cone,palm,lamp,crowd,put,height,sea:seaLevel,awning,random,density,quality,districtLot};
  if(khmer)royalEnclosure(parts);
  else mutrah(parts);

  // Quay walls, lighting, promenade and the line of traffic on the
  // riverside boulevard or along the inner curve of the Corniche.
  const span=khmer?37:14;
  for(let j=-span;j<=span;j++){
    const x=j*.024, z=shore(x), slope=(shore(x+.002)-shore(x-.002))/.004;
    const a=-atan(slope),w=.0245*hypot(1,slope);
    const y=height(x,z+.029);
    box(x,z,seaLevel-.018,w,.009,y+.018,ivory,'quay',a);
    box(x,z+.014,y,w,.032,.0018,cream,'quay',a);
    if(j%3===0)lamp(x,z+.022);
    if(j%4===0)palm(x,z+.034,.037+.02*random());
    if(j%2!==0)crowd(x,z+.019,3,.012);
    if(j%4===1||j%4===-2) {
      const v=z+.052+.006*Math.sign(j),base=height(x,v);
      const c=[0xbe4737,0x516e87,0xf7f1da,0x7f4637][Math.abs(j)%4];
      box(x,v,base+.001,.019,.009,.005,c,'terrace',a);
      box(x,v,base+.006,.011,.008,.003,navy,'terrace',a);
      box(x,v,base+.009,.01,.008,.001,c,'terrace',a);
    }
  }
  // Human-scale approach gardens and repeated clipped hedges.
  for(const s of sides) {
    for(let i=0;i<7;i++) {
      const x=s*(.153+(i%2)*.006),z=-.112+.044*i;
      if(i%2)palm(x,z,.048);
      else lamp(x,z);
    }
    crowd(s*.132,.042,7,.026);
  }
  if(khmer) {
    mekongBanks(parts);
    shopStreets(parts);
    return;
  }
  const pick=list=>list[Math.floor(random()*list.length)];
  for(let i=-22;i<=22;i++)for(let j=-20;j<=20;j++) {
    const x=i*.052+.004*sin(j*1.16)+.002*random(),z=j*.059+.009*sin(.47*i);
    const u=abs(x),r=hypot(x,z);
    if(r>1.29||u<.033&&z>0||abs(u-.351)<.035||abs(z-.3)<.034)continue;
    const water=z-corniche(x);
    if(water<.087||u<.315&&z<.28&&z>-.31)continue;
    if(height(x,z)>.043||u<.443&&z<-.148)continue;
    if(r>.7&&random()>density*.49+.47)continue;
    const w=.035+random()*.011,d=.037+random()*.011;
    const y=height(x,z),a=.21*sin(9*z+4*x);
    const h=.022+(.022+.024*fade(r,.28,.75))*random();
    const bottom=min(y,height(x+w/2,z+d/2),height(x-w/2,z+d/2),height(x-w/2,z-d/2),height(x+w/2,z-d/2))-.002;
    box(x,z,bottom,w,d,h+y-bottom,pick(swatch),'block',a);
    box(x,z,y+h,w+.002,d+.002,.003,cream,'terrace',a);
    box(x,z,y+h+.003,w*.52,d*.46,.007,pick(swatch),'terrace',a);
    if(r<.67) {
      box(x,z+d*.46,y+.012,w*.77,.008,.006,cedar,'terrace',a);
      box(x,z+d*.46,y+.018,w*.79,.009,.002,ivory,'terrace',a);
    }
    if(r<.63)districtLot(x,z,w,d,y+h+.01);
  }
}

function royalEnclosure({box,shaft,cone,palm,lamp,crowd,put,height,sea,awning}) {
  // Garden pavilions and ceremonial gate facing the river.
  function pavilion(x,z,w,d,columns,spire) {
    const y=height(x,z),eave=y+.033;
    box(x,z,y,w,d,.009,ivory);
    for(const side of sides)for(let i=0;i<columns;i++){
      const u=x+w*(i/(columns-1)-.5)*.92;
      shaft(u,z+side*d*.39,y+.009,.00165,.024,cream);
      shaft(u,z+side*d*.39,eave-.004,.0025,.004,brass);
    }
    box(x,z,eave,w+.006,d+.006,.003,brass);
    for(let j=0;j<2;j++) {
      const span=w*(.57-.14*j), rise=w*.28, depth=d*(1.14-.27*j);
      const a=atan(rise/span), length=hypot(span,rise);
      const base=eave+.004+j*w*.144;
      box(x,z,base,span,depth*.94,rise*.43,0xc78f3c);
      for(const s of sides){
        const u=x+s*span*.5;
        box(u,z,base+rise*.5-.002,length,depth,.004,j?0xe19c41:jade,'terrace',0,-s*a);
        box(x+s*span,z,base-.001,.003,depth,.003,brass);
        for(const t of sides) {
          box(u,z+t*depth*.5,base+rise*.5-.001,length,.003,.003,brass,'terrace',0,-s*a);
          cone(x+s*span,z+t*depth*.5,base,.0018,.01,brass);
        }
      }
    }
    if(spire) {
      const y=eave+.4*w;
      for(let i=0;i<4;i++)shaft(x,z,y+i*.006,.012-i*.002,.007,brass);
      cone(x,z,y+.024,.005,.038,brass);
    }
  }
  for(const s of sides) {
    box(s*.288,0,.012,.008,.31,.023,0xe5aa58);
    box(s*.288,0,.035,.011,.31,.003,cream);
    for(const t of sides){
      box(s*.163,t*.151,.012,.257,.009,.024,0xe5aa58);
      box(s*.163,t*.151,.036,.257,.012,.003,cream);
      for(let j=0;j<14;j++)cone(s*(.043+j*.0185),t*.151,.039,.0032,.008,brass);
      pavilion(.287*s,t*.147,.034,.034,3,true);
    }
    pavilion(s*.223,-.052,.069,.121,5,true);
    pavilion(s*.222,.085,.064,.053,4,false);
    box(s*.09,.177,.014,.097,.021,.003,0x47793b);
    for(let j=0;j<5;j++)put('crown',j%2?0xc95372:0xe58634,s*(.055+.018*j),.018,.177,.007,.003,.005);
    for(let j=0;j<6;j++) {
      const x=s*(.38+.033*j),z=quay(x)+.085;
      awning(x,z,-.17,j%2?coral:jade);
      crowd(x,z+.013,3,.015);
    }
  }
  pavilion(0,-.153,.073,.037,5,true);
  for(let i=-2;i<=2;i++) {
    const x=i*.024,z=-.183;
    shaft(x,z,.014,.00072,.047,cream);
    for(let t=-1;t<=1;t++)box(x+.009,z,.052+t*.0035,.018,.001,.0038,t?0x314894:coral);
  }
  crowd(-.034,.112,13,.029);
  crowd(.073,.105,8,.021);
  lamp(0,.153);
  // River launches, double-deck ferries and floating pontoons.
  for(const s of sides){
    const x=s*.206,z=quay(x)-.041;
    box(x,z,.006,.022,.092,.006,cedar);
    box(x,z-.048,.005,.099,.019,.005,0x926743);
    for(let i=-3;i<=3;i++)shaft(x+i*.015,z-.048,sea,.0013,.016,0x594333);
    palm(x+.023,quay(x)+.028,.042);
  }
  for(const [j,[x,z,a]] of [[-.79,-.408,.07],[-.57,-.406,.14],[-.292,-.425,-.26],
    [-.108,-.526,1.12],[.059,-.342,.39],[.121,-.635,-.48],[.464,-.27,.07],[.544,-.703,.25]].entries()) {
    const tour=j%3===0;
    const w=tour?.061:.039;
    put('hull',tour?cream:cedar,x,sea+.001,z,w,.006,tour?.014:.008,a);
    box(x,z,sea+.005,w*1.55,.016,.004,tour?navy:coral,'terrace',a);
    box(x,z,sea+.009,w*1.12,.014,tour?.011:.006,tour?cream:jade,'terrace',a);
    box(x,z,sea+(tour?.02:.015),w*1.26,.019,.002,tour?coral:brass,'terrace',a);
    if(tour)for(let k=-3;k<=3;k++)box(x+k*.009*cos(a),z-k*.009*sin(a),sea+.011,.006,.015,.006,navy,'terrace',a);
    for(const s of sides)box(x-w*cos(a),z+w*sin(a)+s*.009,sea+.0006,.04,.002,.001,0xe1f0df,'terrace',a+s*.3);
  }
}

// Roughly parallel outcrops follow the seams in the dark ophiolite.
// Embed each fin in the actual sampled slope, including at low detail.
function headland({box,shaft,put,height,quality},s) {
  const x=.5*s,z=-.35,y=height(x,z);
  const stone=[0x936f56,0x8a6553,0xa97d61,0x775c50,0x886958];
  for(let j=0;j<9;j++)for(let i=0;i<(quality?13:7);i++){
    const a=j*.48+.31*s, t=i/(quality?12:6);
    const r=.068+.096*t+.012*sin(j*17+6*t);
    const u=x-s*r*sin(a)+.019*sin(t*5+j),v=z+r*cos(a)*1.08;
    const h=height(u,v);
    if(h<.032||h>y-.007)continue;
    const w=.017+.013*cos(t*3.1)*sin(j);
    put('rock',stone[(j*7+i)%5],u,h-.013,v,w*1.17,.026+.013*abs(cos(t*13+j)),w*1.49,a*s+.38,s*(.29+.14*sin(i)));
    if(i%3===0)put('rock',0x9e785f,u,h-.009,v+.007,w*1.2,.016,w*1.56,a*s+.32,s*.22);
  }
  const plaster=s>0?0xd4a268:0xc58a57;
  const tower=(u,v,r,cap)=>{
    const bottom=height(u,v)-.042;
    shaft(u,v,bottom,r,cap-bottom,plaster);
    shaft(u,v,cap-.008,r+.001,.006,0xf1cc94);
    shaft(u,v,cap-.002,r*.78,.003,0x634132);
    for(let i=0;i<12;i++){
      const a=i*PI/6;
      box(u+r*.86*sin(a),v+r*.86*cos(a),cap-.003,.005,.004,.007,0xe3af79,'terrace',a);
      if(i%2===0)box(u+r*sin(a),v+r*cos(a),cap-.024,.0024,.002,.011,0x4d392c,'terrace',a);
    }
  };
  const wall=(u,v,toX,toZ,parapet,drop)=>{
    const dx=toX-u,dz=toZ-v,L=hypot(dx,dz),a=atan(-dz/dx)+(dx<0?PI:0);
    const n=Math.ceil(L/.01);
    for(let i=0;i<n;i++) {
      const t=(i+.5)/n,x=u+dx*t,z=v+dz*t;
      const base=height(x,z)-.028;
      const top=max(parapet-drop*t,base+.034);
      box(x,z,base,L/n+.0006,.009,top-base,plaster,'terrace',a);
      box(x,z,top,.0045,.006,.0045,0xedbd7f,'terrace',a);
    }
  };
  if(s>0){
    // Large round keep above a projecting masonry gatehouse.
    tower(x+.029,z-.007,.021,y+.064);
    tower(x-.038,z+.008,.014,y+.037);
    box(x-.001,z+.006,y-.039,.059,.035,.083,plaster);
    box(x-.001,z+.006,y+.042,.061,.037,.004,0xeac38c);
    for(let i=-3;i<=3;i++) {
      box(x+i*.008,z+.022,y+.045,.004,.004,.006,0xe3af79);
      box(x+i*.007,z+.024,y+.026,.003,.002,.009,0x493129);
    }
    box(x,z+.027,y+.001,.012,.013,.021,cedar);
    wall(x+.028,z+.006,x+.104,z+.146,y+.039,.151);
    tower(x+.104,z+.146,.012,height(x+.104,z+.146)+.037);
  }else{
    // The opposite battery winds down to a smaller watchtower on a spur.
    tower(x+.022,z+.013,.022,y+.055);
    tower(x-.033,z-.008,.016,y+.068);
    wall(x-.032,z-.008,x+.021,z+.013,y+.04,.009);
    wall(x+.019,z+.021,x+.06,z+.084,y+.037,.043);
    wall(x+.06,z+.084,x+.127,z+.114,y-.006,.072);
    tower(x+.127,z+.114,.014,height(x+.127,z+.114)+.036);
  }
}

function mutrah(parts) {
  const {box,shaft,palm,lamp,crowd,put,sea,awning}=parts;
  for(const s of sides){
    headland(parts,s);
    // Formal gardens on the mosque axis, clipped rows and shade trees.
    for(let i=0;i<7;i++){
      const u=s*(.055+.032*i);
      box(u,.193,.014,.029,.072,.002,0x527f3e);
      for(let k=-2;k<=2;k++)put('crown',k%2?0x2a6838:0x3b843c,u,.019,.193+.014*k,.008,.007,.008);
      if(i%2===0)palm(u,.243,.039);
    }
    for(let i=-3;i<=3;i++){
      const v=.047*i;
      palm(.264*s,v,.035+.006*(i%3));
      box(.208*s,v,.014,.051,.032,.006,0x33743d);
      if(i%2)lamp(.172*s,v);
    }
    for(let i=0;i<6;i++) {
      const x=s*(.036+.048*i),z=corniche(x)+.104;
      box(x,z,.013,.046,.043,.034+.007*(i%3),cream,'block',-.16*s);
      box(x,z,.047+.007*(i%3),.05,.047,.003,ivory,'terrace',-.16*s);
      awning(x,z-.03,-.15*s,i%2?coral:jade);
      crowd(x,z-.04,3,.014);
    }
    crowd(.027*s,.158,10,.025);
  }
  for(let j=-4;j<=4;j++) {
    const u=j*.012;
    box(u,-.196,.014,.011,.026,.028,ivory);
    put('bazaarDome',0x8d6a4a,u,.042,-.196,.007,.005,.013);
    box(u,-.209,.014,.008,.002,.021,j%2?navy:amber);
  }
  // Dhow hulls, upswept stems, rigging, lateen yards and triangular sails.
  for(const [j,[x,z]] of [[-.31,-.492],[-.187,-.637],[-.133,-.405],[.005,-.54],[.147,-.42],[.281,-.584],[.096,-.818]].entries()){
    const a=1.17*sin(j*17),s=j%2?1:-1,scale=.83+.23*cos(j*5);
    const plank=(u,h,w,d,t,c,b=0)=>box(x+scale*u*cos(a),z-scale*u*sin(a),sea+h*scale,w*scale,d*scale,t*scale,c,'terrace',a,b);
    put('hull',0x674129,x,sea+.002,z,.047*scale,.009*scale,.013*scale,a);
    plank(0,.007,.079,.02,.004,cedar);
    plank(-s*.027,.011,.018,.018,.009,ivory);
    plank(-s*.027,.020,.021,.02,.002,cedar);
    plank(.04*s,.012,.024,.011,.005,cedar,s*.49);
    shaft(x,z,sea+.008*scale,.0012*scale,.07*scale,cedar);
    if(j%3===1)continue;
    plank(-s*.006,.055,.091,.0018,.0018,cedar,-s*.63);
    for(let k=0;k<15;k++) {
      const u=(k-8)*.0044;
      plank(u*s,.021,.0046,.0015,.033-.73*u,j%2?cream:0xffe3b1);
    }
  }
}

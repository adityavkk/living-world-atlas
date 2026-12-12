import { Color, MathUtils } from 'three';
import { mappedDistrict } from './landmark-mapped-districts.js';
import { pedestrian } from './landmark-street-life.js';

const {sin,cos,hypot,abs,min,max,PI,atan2}=Math;
const {smoothstep:fade,lerp}=MathUtils;
const ivory=0xfff4dd,navy=0x253f53,terracotta=0xbc6548,limestone=0xe6cfad;
const leaves=[0x416a3d,0x4f8045,0x255539,0x6a8b45];
const walls=[0xf0b281,0xffedd3,0xe8bf9a,0xffdab2,0xe69b7c,0xf1e2cf];

// Signed distance inland. The Casino sits on a raised spur looking over
// the basin. Opposite, Le Rocher extends beyond the south breakwater.
function coast(x,z) {
  const shore=.199+.029*sin(16*x)-.081*min(x,0)+.021*cos(32*x);
  const spur=min(.148-x,z+shore);
  const rock=min(x-.433+.013*cos(17*z),z+.456+.075*cos(13*x));
  const quays=z+.044;
  const promontory=min(.378-hypot((x-.52)*.83,(z+.547)*3.47),-.414-z);
  return max(spur,rock,quays,promontory);
}

export function monacoRelief(x,z,waves,level,sea) {
  const bank=coast(x,z);
  if(bank<-.018)return sea-.023;
  const plaza=level+.00013;
  const cliff=fade(-x+.19*z+.044*waves,.31,.94);
  const rock=fade(x-.045*sin(20*z),.433,.65);
  const shoulder=fade(z+.062*waves,.38,.87);
  const rise=fade(-x,.145,.31)*(.038+.013*waves)+
    fade(-x+.12*z,.29,.51)*(.079+.032*waves);
  const ridge=cliff*(.276+.073*waves+.035*sin(x*29+z*15))+
    shoulder*(.25+.089*waves)+rock*(.137+.046*waves);
  // A near-level place before the main facade, then two successive
  // retaining walls down to the harbour promenade.
  const low=fade(x,.13,.162)*(1-fade(x,.43,.51))*(1-fade(z,.02,.129));
  const rockTop=fade(-z,.42,.478)*fade(x,.01,.15);
  const land=lerp(plaza+rise+ridge-low*(plaza-sea-.007),.056+.032*fade(x,.403,.64)*waves,rockTop);
  return lerp(sea-.023,land,fade(bank,-.014,.009));
}

const stone=new Color(0xb9aa8c),paving=new Color(0xe6d4b9),garden=new Color(0x548244);
const scrub=new Color(0x486133),grey=new Color(0xa49784);
export function monacoTint(tint,x,z,y) {
  const rockiness=sin(39*x+5*sin(z*9))+.75*cos(53*z+13*x)+.31*sin(122*x-91*z);
  const grade=fade(y,.049,.184);
  const path=max(abs(x)-.131,abs(z-.006)-.157);
  tint.copy(garden).lerp(scrub,grade).lerp(grey,grade*fade(rockiness,-.65,.83));
  tint.lerp(stone,1-fade(coast(x,z),.003,.026));
  tint.lerp(paving,1-fade(path,-.003,.018));
  tint.multiplyScalar(.977+.062*rockiness);
}

function palm(put,x,y,z,h,seed) {
  put('trunk',0x855936,x,y+h*.48,z,h*.085,h,h*.082);
  for(let j=0;j<8;j++) {
    const a=j*PI/4+seed, k=j%2, r=h*(.26+.06*k);
    put('crown',leaves[(j+seed)%4],x+r*cos(a),y+h*(1.03-.12*k),z-r*sin(a),
      r*1.27,h*.059,h*.114,a,k?-.49:.16);
  }
}

function lamp(put,x,y,z) {
  put('terrace',navy,x,y+.008,z,.00077,.016,.00077);
  put('streetlight',0xffdf9e,x,y+.016,z,.00225,.0032,.00225);
  put('terrace',navy,x,y+.0178,z,.003,.00074,.003);
}

// Sweep a genuinely tapered, upswept hull from transom to bow. The upper
// decks, continuous tinted glazing and radar domes use the same heading.
function yacht(put,x,z,y,a,s,seed,sail=false) {
  const c=cos(a)*s,b=sin(a)*s;
  const part=(kind,col,u,h,v,w,t,d,turn=0,roll=0)=>
    put(kind,col,x+u*c+v*b,y+h*s,z+v*c-u*b,w*s,t*s,d*s,a+turn,roll);
  const box=(...v)=>part('terrace',...v);
  const white=seed%5?0xfdf9e9:0xead5b7;
  part('hull',seed%3?0x233a56:0xe4ded4,0,.81,0,23,4.8,6.2);
  box(white,-2,3.22,0,32,2.63,11.72);
  part('hull',white,12,3.62,0,10.4,1.97,5.94);
  box(0xb38459,-17,3.82,0,6,1.21,10.4);
  box(0x274456,-.76,5.73,0,21,3.53,9.2);
  box(white,-1.3,7.66,0,24,1.04,10.39);
  if(sail) {
    part('terrace',0x514738,1,21,0,.59,27,.59);
    box(0xb7874d,-4.7,11,0,13,.82,.82);
    if(seed%4===0)part('sail',ivory,-3.2,21,0,6.4,20,.45,0,-.29);
  } else {
    box(0x405565,-1,9.19,0,13.5,2.25,7.6);
    box(white,-2.3,10.54,0,17,.85,8.62);
    box(white,-2.3,12,0,1,3.3,1.2);
    part('hull',white,-2.3,14,0,1.13,1.18,1.15);
    if(s>.001)for(const side of [-1,1]){
      for(let i=0;i<5;i++)box(white,4*i-8,5.92,4.7*side,.53,2.89,.42);
      box(0xa38c76,-5,4.92,5.61*side,25,.38,.39);
      box(white,10.5,5.3,4.7*side,1,4,.61);
    }
  }
}

function hercule({put,seaLevel,quality}) {
  const sea=seaLevel,quay=sea+.009;
  function seaWall(x1,z1,x2,z2,w,h=quay) {
    const x=(x1+x2)/2,z=(z1+z2)/2,a=atan2(z1-z2,x2-x1),l=hypot(x2-x1,z2-z1);
    put('terrace',0x817565,x,(sea-.023+h)/2,z,l+.001,h-sea+.023,w,a);
    put('terrace',0xddc8a9,x,h,z,l+.0014,.0017,w+.0021,a);
  }
  // Harbour wall, Quai des États-Unis and the two jetties. The entrance
  // remains open to the Mediterranean between the navigation lights.
  seaWall(.147,-.039,.438,-.039,.019);
  seaWall(.149,-.035,.149,-.193,.016);
  seaWall(.149,-.19,.193,-.264,.014);
  seaWall(.19,-.261,.25,-.321,.016);
  seaWall(.431,-.037,.431,-.328,.026);
  seaWall(.43,-.327,.308,-.377,.021);
  for(const [x,z,color] of [[.25,-.321,0xed4133],[.308,-.377,0x2c9659]]) {
    put('turret',ivory,x,quay+.009,z,.0046,.019,.0046);
    put('turret',color,x,quay+.021,z,.0057,.006,.0057);
    put('streetlight',0xffddac,x,quay+.025,z,.005,.003,.005);
  }
  for(let j=0;j<3;j++){
    const x=.201+j*.077;
    const berths=6-j;
    seaWall(x,-.046,x,-.051-.023*berths,.006,sea+.003);
    for(let i=0;i<berths;i++)for(const sign of [-1,1]){
      if((i*7+j*3+sign)%11===0)continue;
      const z=-.061-.023*i,s=.000775-.00013*abs(sin(5*i-3*j+sign));
      yacht(put,x+sign*(.005+20*s),z,sea,sign===1?0:PI,s,11*i+2*j+sign,(i+j)%3!==1);
    }
  }
  for(let i=0;i<5;i++) {
    yacht(put,.408,-.082-.044*i,sea,PI/2,.00092,i,true);
  }
  for(const [i,x] of [.232,.28,.331,.378].entries()) {
    yacht(put,x,-.219-.013*i,sea,.17+sin(i)*.54,.00108+.00025*(i%2),i,false);
  }
  yacht(put,.081,-.427,sea,-.37,.00172,3,false);
  yacht(put,.041,-.344,sea,.42,.00106,4,true);
  if(quality>0)yacht(put,-.13,-.53,sea,-.22,.00154,2,false);
  for(let j=0;j<15;j++){
    const x=.172+j*.017;
    if(j%3===1)lamp(put,x,quay,-.033);
    else pedestrian(put,()=>quay+.001,x,-.038+.002*sin(j),j);
  }
}

// Recessed blue-green windows behind continuous projecting balconies.
function apartment({put,height,districtLot,quality},x,z,w,d,floors,seed,angle=0) {
  const c=cos(angle),s=sin(angle);
  let lo=height(x,z),hi=lo;
  for(const i of [-1,1])for(const j of [-1,1]){
    const h=height(x+c*w*i*.5+s*d*j*.5,z-s*w*i*.5+c*d*j*.5);
    lo=min(lo,h);hi=max(hi,h);
  }
  const floor=.01135,top=hi+floor*floors,bottom=lo-.005;
  const box=(mat,dx,y,dz,width,h,depth,kind='terrace')=>
    put(kind,mat,x+c*dx+s*dz,y,z-s*dx+c*dz,width,h,depth,angle);
  box(walls[seed%walls.length],0,(bottom+top)*.5,0,w,top-bottom,d,'block');
  box(ivory,0,top+.001,0,w+.005,.002,d+.004);
  if(seed%3===0) {
    put('mansard',terracotta,x,top+.004,z,w*.74,.007,d*.75,angle+PI*.25);
  } else {
    box(0xe5d4bc,w*.1,top+.004,0,w*.65,.005,d*.63);
    box(0xaaa49a,0,top+.008,-d*.2,.012,.003,.009);
  }
  districtLot(x,z,w*.5+.005,d*.5+.006,top+.009);
  const near=hypot(x,z)<.46;
  for(let f=1;f<floors;f++){
    const y=top-f*floor;
    if(!near&&f%2)continue;
    box(ivory,0,y,0,w+.003,.00143,d+.0075);
    if(!near||!quality)continue;
    for(const sign of [-1,1]){
      box(0x7d979b,0,y+.0025,sign*(d/2+.0033),w+.001,.0032,.00064);
      box(0xfaf2e2,0,y+.0043,sign*(d/2+.0033),w+.002,.00052,.00079);
      if(f%3===1) {
        box(seed%2?0x29695f:0xb44836,w*.18,y+.0088,sign*(d/2+.002),w*.38,.00092,.004);
      }
    }
  }
}

function hillTown(args) {
  const {put,height,random,density}=args;
  // stepped residential terraces along the steep western side
  let k=0;
  for(let row=0;row<4;row++) {
    for(let j=0;j<6;j++){
      const x=-.184-row*.068+.008*cos(j*1.3);
      const z=-.149+j*.069+row*.009;
      const h=4+Math.floor(6*random())+(row===2?3:0);
      if(coast(x,z)<.039)continue;
      if(j===2&&row===0)continue;
      apartment(args,x,z,.047+random()*.009,.042+random()*.006,h,k++,.128*sin(j-row));
    }
  }
  // A low hotel wing with a bowed entrance, colonnade and striped awning.
  apartment(args,-.164,-.014,.065,.061,5,6);
  const floor=height(-.131,-.017);
  for(let j=0;j<9;j++){
    const z=-.041+.0068*j;
    put('terrace',j%2?0xecc88a:0x263f47,-.124,floor+.021,z,.017,.0019,.0068,0,-.16);
    if(j%2===0)put('turret',ivory,-.119,floor+.009,z,.00132,.022,.00132);
  }
  for(let j=0;j<8;j++){
    const x=.487+.024*sin(1.9*j),z=.235-j*.074;
    apartment(args,x,z,.052,.047,3+Math.floor(5*random()),j+14,.21*cos(j));
  }
  for(let j=0;j<5;j++){
    apartment(args,.183+j*.057,.221+.034*sin(j*.7),.045,.047,3+j%3,j+23,-.13);
  }
  // Low scrub, cypresses and clusters of broken limestone along the cape.
  for(let i=0;i<1450*density;i++){
    const x=(random()-.5)*1.94,z=random()*1.25-.852;
    if(abs(x)<.41 && z>-.242||x>.45&&x<.54&&z>-.316) continue;
    const y=height(x,z);
    if(y<.018)continue;
    const cliff=abs(height(x+.016,z)-height(x-.016,z))+.013*abs(sin(x*32-z*20));
    const s=.006+.014*random();
    if(cliff>.024) {
      put('rock',i%2?0xc8b69c:0x938779,x,y-.005,z,s*1.62,s*1.83,s*1.5,i*.33,-.20);
    } else if(i%4===0){
      put('crown',0x214a32,x,y+s,z,s*.31,s*1.39,s*.31);
    } else {
      put('crown',leaves[i%4],x,y+s*.17,z,s,s*.69,s);
    }
  }
}

function placeDuCasino({put,height,level,random}) {
  const y=level+.0005;
  // Flagstone strips laid tangentially around the mirror fountain.
  for(let i=0;i<54;i++){
    const a=i*PI/27;
    put('terrace',i%3===2?0x9e8b74:0xc1a281,.039*sin(a),y,.104+.039*cos(a),
      .00462,.00037,.00168,a);
  }
  for(const s of [-1,1]){
    put('terrace',0x958571,s*.104,y,.066,.0018,.00039,.163);
    for(let i=0;i<6;i++){
      const x=s*.117,z=.037+i*.019;
      put('terrace',0x52814a,x,y,z,.018,.001,.0179);
      if(i%2===0)palm(put,x,y,z,.024+.007*random(),i);
      else {
        put('crown',0x468440,x,y+.003,z,.008,.004,.008);
        for(let k=0;k<4;k++)put('crown',k%2?0xb8305f:0xf57f83,
          x+.003*sin(k*2),y+.006,z+.004*cos(k*2),.0029,.002,.0024);
      }
    }
    for(let i=0;i<12;i++){
      const x=s*(.027+.063*random()),z=.105+.04*random();
      if(hypot(x,z-.104)<.045)continue;
      pedestrian(put,height,x,z,i);
    }
    for(let j=0;j<4;j++){
      const x=s*(.033+j*.031);
      lamp(put,x,y,.148);
      if(j%2===0)put('terrace',0x975530,x+.008,y+.0016,.147,.009,.003,.0032);
    }
  }
  // Avenue des Beaux-Arts and formal gardens beyond the forecourt.
  const path=.169,road=height(0,path)+.00095;
  put('terrace',0x67666a,0,road,path,.293,.00146,.025);
  for(const s of [-1,1])put('terrace',ivory,0,road+.00079,path+.0112*s,.29,.00022,.00066);
  for(let j=-9;j<=9;j++)put('terrace',0xe9e3cf,j*.014,road+.00088,path,.007,.0002,.00071);
  for(const s of [-1,1])for(let j=-3;j<=3;j++)
    put('terrace',ivory,.097*s,road+.00095,path+.003*j,.011,.00025,.0016);
  for(const [i,x] of [-.126,-.061,-.027,.024,.066,.12].entries()){
    const z=path+(i%2?-.0057:.0057),top=road+.00073;
    const col=[0x1d3448,0xcb352a,0xf2e6d0,0x444254,0xd1a132,0x25506b][i];
    put('terrace',col,x,top+.00236,z,.016,.0034,.006);
    put('terrace',0x243548,x,top+.0046,z,.009,.0027,.0053);
    put('terrace',col,x,top+.006,z,.008,.0007,.0052);
    for(const v of [-1,1])for(const u of [-1,1])
      put('hull',0x20212a,x+u*.005,top+.00143,z+v*.0028,.00161,.00163,.00083);
  }
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const x=side*.079,z=.204+.034*i;
    const h=height(x,z);
    put('terrace',0x387242,x,h+.001,z,.076,.0028,.0335);
    palm(put,x-side*.027,h,z,.031+.005*sin(i),i+2);
    put('crown',leaves[i%3],x+side*.023,h+.004,z,.013,.008,.011);
    if(i%2===0)lamp(put,x-side*.042,h,z);
  }
}

function headland({put,height,seaLevel}) {
  // The palace precinct on the opposite headland overlooks the port.
  const x=.308,z=-.543,base=height(x,z);
  put('terrace',0xb39b77,x,base-.021,z,.158,.048,.092);
  put('terrace',0xe2c091,x,base+.022,z,.133,.043,.065);
  for(let i=-2;i<=2;i++){
    const u=x+.03*i;
    put('block',0xf8e0b1,u,base+.03,z+.021,.031,.062,.041);
    put('mansard',terracotta,u,base+.065,z+.021,.023,.012,.031,PI*.25);
    if(i%2===0){
      put('block',0xe2b77d,u,base+.043,z+.036,.022,.081,.024);
      put('terrace',ivory,u,base+.085,z+.036,.025,.005,.026);
      for(let j=-1;j<=1;j++)put('terrace',limestone,u+.009*j,base+.09,z+.047,.005,.006,.004);
    }
  }
  for(let j=0;j<33;j++){
    const u=-.115+j*.00765;
    const v=-.199-.029*sin(16*u)-.021*cos(32*u)+.081*min(u,0);
    const h=height(u,v+.014);
    put('rock',j%3?0xbda787:0x948371,u,(seaLevel+h)/2-.005,v,.015,
      .58*(h-seaLevel),.012,j*.72);
    if(j%4===1)palm(put,u,height(u,v+.03),v+.03,.026,j);
  }
}

export function monacoDistrict(args) {
  const {height,seaLevel}=args;
  // Retain the mapped outskirts while reserving the enlarged Casino,
  // terraced residential tiers, yacht basin and the approach camera.
  const outskirts=(x,z)=>{
    if(x>-.438&&x<.55&&z<.38 || abs(x)<.214&&z>0 || coast(x,z)<.025)return seaLevel-.025;
    return height(x,z);
  };
  mappedDistrict('monte_carlo',{...args,sea:true,height:outskirts});
  hillTown(args);
  hercule(args);
  placeDuCasino(args);
  headland(args);
}

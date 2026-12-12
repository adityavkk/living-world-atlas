import { promenade } from './landmark-balkan-streets.js';

const {sin,cos,abs,max,min,hypot,PI}=Math;
const ivory=0xfff3d9, yellow=0xe9ae5c, slate=0x455765, brass=0xedb64d;
const bronze=0x3e5550, granite=0x90716c, stone=0xcbbeb2;
const sides=[-1,1];
const neva=x=>-.259+.035*sin(x*3.2),width=.112;
function smooth(t) {
  t=max(0,min(1,t));
  return t*t*(3-2*t);
}
export function nevaGround(x,z,y) {
  const step=smooth((abs(z-neva(x))-width+.009)/.017);
  return -.025+step*(.037+.22*y*smooth((hypot(x,z)-.56)/.78));
}
export function petersburgTint(tint,x,z,y) {
  if(y<0)return;
  const park=z<-.4||x<-.21&&z>.034;
  tint.setHex(park?0x829450:0xcbbda9);
  if(abs(z-neva(x))<width+.042)tint.setHex(0xb49e8d);
  tint.multiplyScalar(.96+.05*cos(110*z+sin(90*x)));
}

export function petersburgDistrict(street) {
  const {put,height,random,density,seaLevel,districtLot}=street;
  const {stroll,move}=promenade(street);
  const rich=density>.74;
  function lamp(x,z,y=.012) {
    put('terrace',bronze,x,y+.006,z,.0011,.013,.0011);
    put('turret',bronze,x,y+.001,z,.0016,.003,.0016);
    put('streetlight',0xffe1ac,x,y+.014,z,.0023,.0032,.0023);
    put('pine',bronze,x,y+.016,z,.002,.002,.002);
  }
  function tree(x,z) {
    const s=.007+random()*.009,y=height(x,z);
    if(y<.009)return;
    put('trunk',0x564630,x,y+s*.5,z,.002,s,.002);
    put('crown',random()>.5?0x477244:0x668649,x,y+s*1.38,z,s*.81,s,s*.77);
  }
  // Long low blocks and balustraded cornices retain the city skyline.
  function range(x,z,w,d,h,wall,yaw=0,order=false) {
    const c=cos(yaw),s=sin(yaw),y=height(x,z),top=y+h;
    const part=(kind,color,u,v,a,b,t,depth)=>put(kind,color,x+c*u+s*a,v,z-s*u+c*a,b,t,depth,yaw);
    districtLot(x,z,(w*abs(c)+d*abs(s))*.5,(w*abs(s)+d*abs(c))*.5,top+.005);
    part('block',wall,0,y+h*.5-.002,0,w,h+.004,d);
    part('terrace',stone,0,y+.002,0,w+.001,.005,d+.002);
    part('terrace',ivory,0,top,0,w+.002,.002,d+.004);
    part('terrace',slate,0,top+.0025,0,w,.003,d);
    if(!order)return;
    part('terrace',ivory,0,y+.012,0,w,.0016,d+.002);
    for(const k of sides) {
      for(const u of [.32,.45]) {
        part('turret',ivory,w*k*u,y+.5*h,d*.51,.0017,h,.0017);
        part('terrace',ivory,w*k*u,top-.002,d*.51,.004,.002,.004);
      }
      part('terrace',ivory,w*k*.42,top+.004,0,.003,.005,.004);
    }
  }

  // Granite quays, twin lamps and the Palace Bridge with five spans.
  for(const side of sides) {
    for(let i=-25;i<=25;i++) {
      const x=i*.024,z=neva(x)+side*width,a=-Math.atan(.112*cos(3.2*x));
      put('terrace',granite,x,.002,z,.025,.022,.008,a);
      put('terrace',stone,x,.012,z+side*.004,.025,.0028,.015,a);
      if(i%2===0 && abs(x+.185)>.022)lamp(x,z+side*.004,.013);
    }
    stroll(t=>{const x=-.406+t*.82;return [x,neva(x)+side*(width+.008)];},22,()=>.0125);
  }
  const bx=-.183;
  for(let j=-2;j<=2;j++) {
    const v=neva(bx)+j*.047;
    for(let n=-4;n<=4;n++) {
      const t=n/4.5,z=v+n*.00525,h=.003+.006*(1-Math.sqrt(1-t*t));
      put('terrace',0x445966,bx,.014-h/2,z,.032,h,.0055);
      for(const side of sides)put('terrace',0x557684,bx+side*.016,.013,z,.002,.004,.0055);
    }
    put('terrace',stone,bx,.015,v,.035,.002,.047);
    for(const side of sides) {
      put('terrace',bronze,bx+side*.016,.018,v,.001,.002,.047);
      lamp(bx+side*.016,v-.023,.015);
    }
    if(j<2)put('turret',granite,bx,.003,v+.0235,.022,.02,.005);
  }
  stroll(t=>[bx+.009,neva(bx)-.11+t*.22],11,()=>.015);
  // Passenger launches on separate channels. Hulls and deck lights
  // translate together, staying clear of the bridge and quay edges.
  const boats=[];
  for(let i=0;i<5;i++) {
    const x=-.073+.104*i,z=neva(x)+(i%2?.053:-.04),a=-Math.atan(.112*cos(3.2*x));
    function hull(kind,color,h,w,b,d) {
      boats.push({kind,k:(street.kinds.get(kind)?.length||0)*16,x,z,i});
      put(kind,color,x,seaLevel+h,z,w,b,d,a);
    }
    hull('hull',i%2?0x32517d:0xb23f36,.001,.042,.005,.008);
    hull('terrace',ivory,.004,.065,.002,.014);
    hull('terrace',0x39718a,.007,.048,.005,.012);
    hull('terrace',ivory,.01,.055,.0015,.014);
    hull('streetlight',ivory,.008,.034,.001,.013);
  }

  // Palace Square's radial paving meets the curved ochre General Staff
  // Building. Keep the view through its gateway open beneath the quadriga.
  const center=.095;
  for(let j=0;j<24;j++) {
    const a=2*PI*j/24;
    put('terrace',0xa89a8d,.062*cos(a),.0122,center-.062*sin(a),.064,.0005,.0015,a);
    for(const r of [.031,.068,.093])put('terrace',0x9e9084,r*cos(a),.01225,center-r*sin(a),r*.267,.0005,.0015,a+PI/2);
  }
  for(const side of sides) {
    for(let i=0;i<5;i++) {
      const u=.053+i*.047,v=.235-1.88*u*u,a=side*Math.atan(3.76*u);
      range(side*u,v,.05/cos(a)+.002,.04,.033,yellow,PI+a,true);
      lamp(side*u,v-.036);
    }
    range(side*.021,.239,.018,.04,.041,yellow,PI,true);
    for(let i=0;i<4;i++)range(side*(.292+.04*i),.166,.037,.05,.043,0xf1d1a4);
    for(let i=0;i<4;i++)range(side*(.245+.054*i),.286,.051,.043,.036,0xebc290);
  }
  put('terrace',yellow,0,.05,.239,.046,.018,.04);
  put('terrace',ivory,0,.06,.239,.068,.003,.045);
  for(let i=-3;i<=3;i++) {
    const a=i*.39;
    put('terrace',ivory,.014*sin(a),.032+.015*cos(a),.239,.006,.004,.042,0,-a);
    if(i===0)continue;
    put('rock',bronze,i*.005,.066,.237,.0025,.004,.006);
    put('rock',bronze,i*.005,.07,.232,.0019,.004,.0023);
  }
  put('turret',bronze,0,.069,.239,.003,.014,.003);
  for(const s of sides)put('terrace',bronze,s*.004,.074,.239,.01,.003,.002,0,s*.73);
  for(const r of [.035,.084])stroll(t=>[r*cos(t*PI*2),center+.67*r*sin(t*PI*2)],31);
  for(const k of sides)stroll(t=>[k*(.032+.094*t),.194-.155*t],14);

  // Hermitage galleries, Admiralty gardens and the gilt ship spire.
  for(let j=0;j<4;j++) {
    const x=.165+j*.069;
    range(x,-.072,.068,.063,.04,[0xb6ccad,0xe8ca8e,0xb3c4ae,0xd69880][j],0,true);
    range(x,.011,.064,.067,.038,j%2?0xb1cdbc:0xc99b70,0,true);
    range(x,.081,.065,.035,.03,0xd0ba8c);
  }
  for(let i=0;i<4;i++)range(-.234-.057*i,-.037,.056,.06,.032,0xecc16e,0,true);
  const tx=-.311;
  range(tx,-.019,.046,.045,.075,yellow,0,true);
  put('turret',ivory,tx,.09,-.019,.017,.012,.017);
  put('pine',brass,tx,.129,-.019,.011,.071,.011);
  put('terrace',brass,tx,.166,-.019,.009,.003,.002);
  for(let i=0;i<60*density;i++)tree(-.268-random()*.163,.022+random()*.097);

  // Exchange portico and red rostral columns across the Neva.
  const far=neva(bx)-width-.092;
  range(bx,far,.127,.074,.045,0xf1cb92,0,true);
  for(let j=-5;j<=5;j++)put('turret',ivory,bx+j*.011,.035,far+.045,.003,.046,.003);
  put('terrace',ivory,bx,.059,far+.044,.132,.005,.023);
  for(const k of sides) {
    put('terrace',ivory,bx+.032*k,.068,far+.05,.069,.005,.011,0,-k*.25);
    const x=bx+k*.103,z=neva(x)-width-.044;
    put('turret',stone,x,.018,z,.014,.014,.014);
    put('turret',0xaa4535,x,.052,z,.006,.066,.006);
    for(let j=0;j<3;j++)put('terrace',bronze,x,.035+j*.015,z,.024,.003,.005);
    put('turret',bronze,x,.086,z,.009,.004,.009);
  }
  for(let i=0;i<7;i++)range(.02+.06*i,-.485,.058,.047,.038,i%2?0xdda68b:yellow);
  for(let i=0;i<(rich?50:24);i++)tree(random()*.429,neva(.2)-width-.05-random()*.037);
  return (seconds,layers)=>{
    move(seconds,layers);
    for(const {x,z,kind,k,i} of boats) {
      const matrix=layers.get(kind).instanceMatrix;
      const u=x+.038*sin(.18*seconds+2*i);
      matrix.array[k+12]=u;matrix.array[k+14]=z+neva(u)-neva(x);
      matrix.needsUpdate=true;
    }
  };
}

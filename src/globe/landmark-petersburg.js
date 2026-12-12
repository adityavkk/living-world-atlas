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
  const park=z<-.39 && z>-.578 && x>-.008 && x<.307 || x<-.21&&z>.034;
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
    let base=y-.004;
    for(const a of sides)for(const b of sides) {
      const ground=height(x+c*w*a/2+s*d*b/2,z-s*w*a/2+c*d*b/2);
      if(ground<.006 || ground>top-.009)return;
      base=min(base,ground-.003);
    }
    const part=(kind,color,u,v,a,b,t,depth)=>put(kind,color,x+c*u+s*a,v,z-s*u+c*a,b,t,depth,yaw);
    districtLot(x,z,(w*abs(c)+d*abs(s))*.5,(w*abs(s)+d*abs(c))*.5,top+.005);
    part('block',wall,0,(top+base)*.5,0,w,top-base,d);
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
  function peterAndPaul() {
    // The cathedral's nave runs east from the bell tower. A low polygonal
    // curtain and projecting bastions close the fort along the river.
    const tx=.087,tz=-.455,church=0xeeb55e;
    const walls=[[.001,-.443],[.02,-.39],[.057,-.406],[.142,-.395],
      [.167,-.374],[.2,-.392],[.254,-.38],[.287,-.395],[.269,-.443],
      [.296,-.506],[.202,-.552],[.116,-.53],[.036,-.551],[.001,-.443]];
    for(let j=1;j<walls.length;j++){
      const [a,b]=walls[j-1],[u,v]=walls[j],x=(a+u)/2,z=(b+v)/2;
      const w=hypot(a-u,b-v),angle=Math.atan2(b-v,u-a);
      const y=max(height(a,b),height(u,v),height(x,z));
      put('terrace',0x956655,x,y+.005,z,w+.005,.024,.017,angle);
      put('terrace',0xc8aa88,x,y+.015,z,w+.005,.003,.019,angle);
      put('terrace',0x698044,x,y+.017,z,w+.004,.002,.012,angle);
      if(j<8)for(let i=1;i<w/.013;i++){
        const t=i*.013/w;
        put('terrace',0x5d4940,a+t*(u-a),y+.009,b+t*(v-b),.003,.004,.018,angle);
      }
    }
    // Neva Gate and the low roofs of the garrison buildings.
    put('terrace',ivory,.104,.024,-.399,.025,.021,.022);
    put('terrace',bronze,.104,.02,-.387,.009,.015,.003);
    for(const x of [.092,.116])lamp(x,-.384);
    range(.048,-.47,.026,.067,.025,0xe8ae7a,PI/2);
    range(.23,-.486,.06,.032,.025,0xe2c897);
    range(.146,-.504,.111,.019,.022,0xc7906c);
    for(let i=0;i<21;i++) {
      tree(.025+.001*sin(i),-.412-.0047*i);
      tree(.219+.049*random(),-.457+.046*random());
    }
    const nave=.143;
    range(nave,tz,.097,.042,.034,church);
    for(const side of sides) {
      put('tiles',0x446361,nave,.053,tz+side*.011,.027,.002,.101,PI/2,side*.44);
      for(let i=-3;i<=3;i++) {
        const x=nave+.013*i,z=tz+side*.022;
        put('terrace',ivory,x,.031,z,.003,.034,.003);
        put('terrace',ivory,x,.044,z,.005,.002,.005);
        if(i<3)put(i%3===0?'streetlight':'terrace',i%3===0?0xffd881:slate,x+.0065,.035,z,.005,.014,.002);
      }
    }
    // Eastern ribbed cupola, glazed lantern and cross.
    const dx=.176;
    put('turret',ivory,dx,.06,tz,.015,.021,.015);
    for(let i=0;i<10;i++){
      const a=i*PI/5;
      put('terrace',bronze,dx+.0145*sin(a),.063,tz+.0145*cos(a),.003,.009,.002,a);
    }
    put('bazaarDome',0x47756c,dx,.07,tz,.017,.02,.017);
    put('turret',brass,dx,.092,tz,.004,.01,.004);
    put('bazaarDome',brass,dx,.097,tz,.004,.005,.004);
    function cross(x,y,z,scale) {
      put('terrace',brass,x,y,z,.0013*scale,.014*scale,.0013*scale);
      put('terrace',brass,x,y+.002*scale,z,.008*scale,.0014*scale,.0014*scale);
    }
    cross(dx,.107,tz,.83);
    // Three receding belfry stages with corner pilasters and open louvers.
    for(const [bottom,top,r] of [[.012,.059,.018],[.059,.087,.014],[.087,.112,.01]]) {
      const mid=(bottom+top)/2;
      put('terrace',church,tx,mid,tz,2*r,top-bottom,2*r);
      for(const s of sides) {
        for(const k of sides) {
          put('turret',ivory,tx+k*(r-.001),mid,tz+s*(r-.001),.002,top-bottom,.002);
          put('terrace',ivory,tx+k*(r-.001),top-.002,tz+s*(r-.001),.005,.003,.005);
        }
        if(top<.1) {
          put('terrace',bronze,tx,mid,tz+s*r,r*.76,(top-bottom)*.65,.002);
          put('terrace',bronze,tx+s*r,mid,tz,.002,(top-bottom)*.65,r*.76);
          if(rich)for(const k of [-1,0,1])put('terrace',0xb28c58,tx,mid+k*.003,tz+s*(r+.001),r*.76,.0007,.001);
        }
      }
      put('terrace',ivory,tx,top,tz,2*r+.005,.0035,2*r+.005);
      put('terrace',0x476960,tx,top+.002,tz,2*r+.003,.002,2*r+.003);
    }
    put('rock',brass,tx,.1,tz+.011,.0075,.0075,.0018);
    put('rock',slate,tx,.1,tz+.012,.006,.006,.0018);
    put('terrace',ivory,tx+.001,.102,tz+.014,.0009,.005,.0008,0,-.48);
    put('terrace',ivory,tx-.0015,.1,tz+.014,.0038,.001,.0008,0,-.42);
    // Gilded needle with the cross-bearing angel as a silhouette.
    put('bazaarDome',0x416559,tx,.114,tz,.012,.015,.012);
    put('turret',brass,tx,.131,tz,.0058,.01,.0058);
    put('pine',brass,tx,.161,tz,.0057,.058,.0057);
    put('rock',brass,tx,.19,tz,.0025,.0025,.0025);
    put('terrace',brass,tx-.002,.195,tz,.008,.002,.002,0,-.74);
    cross(tx,.197,tz,.76);
    districtLot(tx,tz,.02,.02,.204);
  }
  peterAndPaul();

  // Continuous riverfront blocks on the Petrograd and Vasilyevsky sides.
  // Recessed garden courts break up the silhouette behind the landmarks.
  const colors=[0xd79b82,0xb3c8aa,0xe0b365,0xb0c0c4,0xecc898,0xc99174];
  for(let row=0;row<5;row++) {
    const z=-.617-row*.065;
    for(let col=-9;col<=9;col++) {
      const x=col*.077+.017*(row%2);
      if((col+row*3)%7===2) {
        for(const k of [-1,0,1])tree(x+.019*k,z);
        continue;
      }
      const h=.031+.021*random();
      range(x,z,.071,.043,h,colors[(col+12+2*row)%6],0,row===0 && col%3===0);
      if(row<3 && col%2) {
        const y=height(x,z)+h;
        put('terrace',ivory,x,y+.005,z,.024,.003,.031);
        put('bazaarDome',0x456a68,x,y+.006,z,.011,.009,.011);
      }
    }
  }
  for(let j=0;j<9;j++) {
    const x=-.326-.046*j;
    range(x,neva(x)-width-.057,.045,.063,.032+.018*random(),colors[j%6],0,j%3===0);
    range(x,-.547,.042,.052,.041,colors[(j+2)%6]);
  }
  for(let j=0;j<7;j++) {
    const x=.342+.058*j;
    range(x,neva(x)-width-.066,.056,.041,.037+.015*random(),colors[j%6],0,j%2===0);
    range(x,-.523,.055,.056,.038,colors[(j+3)%6]);
  }
  for(let j=0;j<5;j++)range(-.29+.056*j,-.562,.053,.029,.03,colors[j]);
  for(let j=0;j<63;j++)tree(-.69+.022*j,-.575-.012*random());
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

import { Color, MathUtils } from 'three';
import { pedestrian } from './landmark-street-life.js';

const {abs,max,min,sin,cos,hypot,PI}=Math;
const {smoothstep:fade,lerp}=MathUtils;
const sides=[-1,1], gold=0xedb13d, scarlet=0xb52e21, jade=0x146354;
const lead=0x617582, ivory=0xffefd0, ink=0x263747, amber=0xffc76d;
const palaceStone=new Color(0xdbc8a6), paving=new Color(0xe5d4b2), grass=new Color(0x659454);
const gardens=new Color(0x518052), roofTile=[0xbb6243,0x963f2d,0xce754b,0xa44932];
const plaster=[0xffdfb9,0xe9ad83,0xffeddb,0xd88a6f,0xe3c49c,0xf0cb97];
const river=x=>-.305+.047*sin(x*5.7)-.036*sin(x*2.6);
const horn=x=>-.368+.058*sin(4*x);
const strait=z=>.59+.125*sin(z*4.5+.3);
const edge=(thai,x,z)=>thai?abs(z-river(x))-.113:
  min(abs(z-horn(x))-.115,abs(x-strait(z))-.221);

// The historic peninsula lies between the Golden Horn and the Bosporus.
// Keep the palace forecourts level, even on the lower quality terrain grid.
export function palaceRelief(id,x,z,waves,level,seaLevel) {
  const thai=id==='wat_arun', shore=edge(thai,x,z);
  const distant=fade(hypot(x,z),.74,1.95);
  const ridge=thai ? .017*distant : fade(-z,.48,.89)*(.089+.031*sin(x*8))
    +fade(x,.75,1.28)*.1+fade(-x,.56,1.06)*.066+.09*distant;
  const y=level+ridge*(1+.3*waves)+.012*distant*waves;
  return lerp(seaLevel-.021,y,fade(shore,-.014,.012));
}

export function palaceTint(id,tint,x,z,y) {
  const thai=id==='wat_arun', shore=edge(thai,x,z);
  const park=thai?max(abs(x)-.18,abs(z)-.13):max(abs(x+.16)-.34,abs(z-.05)-.2);
  const plaza=min(max(abs(x)-.112,abs(z)-.117),thai?
    max(abs(x-.125)-.237,abs(z+.59)-.114):max(abs(x+.343)-.114,abs(z-.105)-.119));
  tint.copy(thai?gardens:grass).lerp(palaceStone,fade(park,.01,.07)*.85);
  if(shore<.04||plaza<.01||abs(x)<.022||abs(z-.11)<.012)tint.copy(paving);
  tint.multiplyScalar(.98+.023*sin(77*x+43*z)-.23*fade(y,.04,.22));
}

export function palaceDistrict(id,args) {
  const {put,height,seaLevel,random,quality,density,districtLot}=args;
  const thai=id==='wat_arun', pick=a=>a[Math.floor(random()*a.length)];
  const box=(x,z,y,w,d,h,c,kind='terrace',a=0,roll=0)=>put(kind,c,x,y+h/2,z,w,h,d,a,roll);
  const pole=(x,z,y,r,h,c)=>put('turret',c,x,y+h/2,z,r,h,r);
  const cone=(x,z,y,r,h,c)=>put('pine',c,x,y+h/2,z,r,h,r);
  const dome=(x,z,y,r,h,c=lead)=>put('bazaarDome',c,x,y,z,r,h,r);
  function lamp(x,z) {
    const y=height(x,z);
    box(x,z,y,.0014,.0014,.02,ink);
    box(x,z,y+.02,.0036,.0036,.0046,amber,'streetlight');
  }
  function tree(x,z,h,palm=false) {
    const y=height(x,z);
    if(y<=seaLevel)return;
    box(x,z,y-.003,h*.09,h*.09,h*.79,0x6b4834,'trunk');
    if(palm)for(let j=0;j<7;j++) {
      const a=j*PI*2/7;
      put('crown',j%2?0x568842:0x2e7239,x+.23*h*cos(a),y+h*.81,z-.23*h*sin(a),h*.31,h*.066,h*.094,a,.11-.17*(j%3));
    }
    else if(!thai && h>.044)cone(x,z,y+.005,h*.155,h,0x28543d);
    else put('crown',pick([0x3b7239,0x548442,0x648739]),x,y+.75*h,z,.36*h,.46*h,.35*h);
  }
  function house(x,z,w,d,h,a,tower=false) {
    const y=height(x,z);
    const drop=max(.003,y-min(height(x-w/2,z-d/2),height(x+w/2,z+d/2),
      height(x+w/2,z-d/2),height(x-w/2,z+d/2))+.001);
    const paint=tower?pick([0x42758a,0x97b0ba,0xc9b5a0,0x657e8a,0x508987]):pick(plaster);
    box(x,z,y-drop,w,d,h+drop,paint,tower?'block':'house',a);
    if(tower) {
      // Projecting apartment balconies, glazed offices with exposed fins,
      // and stepped crowns break up the skyline beyond the temple precinct.
      const form=Math.floor(h*277)%3, trim=form===1?0x344f60:0xe1ded1;
      const ledge=(v,c,t)=>box(x,z,y+h*v,w+.004,d+.004,t,c,'terrace',a);
      ledge(1,trim,.003);
      if(form===0) {
        const floors=quality?Math.ceil(h/.018):4;
        for(let k=1;k<floors;k++)ledge(k/floors,trim,.0023);
        box(x,z,y+h+.003,w*.8,d*.73,.008,lead,'terrace',a);
        box(x,z,y+h+.011,w*.84,d*.77,.002,ivory,'terrace',a);
      } else if(form===1) {
        for(const s of sides)for(const t of sides) {
          const u=s*w*.47,v=t*d*.47;
          box(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),y,.005,.005,h+.012,trim,'terrace',a);
        }
        ledge(.68,trim,.005);
        box(x,z,y+h+.003,w*.81,d*.82,.005,amber,'streetlight',a);
      } else {
        ledge(.28,lead,.007);
        ledge(.93,ivory,.005);
        for(let k=0;k<3;k++) {
          const f=.81-.22*k;
          box(x,z,y+h+.003+k*.011,w*f,d*f,.011,paint,k?'terrace':'house',a);
        }
        pole(x,z,y+h+.036,.001,.025,lead);
      }
    } else {
      const r=max(w,d)*.78;
      put('roof',thai&&random()>.52?lead:pick(roofTile),x,y+h+.004,z,r,.01,r,a+PI/4);
      if(!thai && hypot(x,z)<(.62+.37*quality)) {
        const s=z>0?-1:1, u=sin(a)*s, v=cos(a)*s;
        const bay=(b,span,depth,rise,c,kind='terrace')=>
          box(x+u*d*.492,z+v*d*.492,y+h*b,w*span,depth,h*rise,c,kind,a);
        box(x,z,y+h-.002,w+.003,d+.003,.002,0x6e422d,'terrace',a);
        if(h>.035 && sin(57*x+17*z)>0) {
          bay(.43,.67,.012,.45,ivory,'house');
          for(const b of [.39,.87])bay(b,.72,.014,.055,0x7a4b31);
        } else bay(0,.17,.003,.32,0x574134);
        if(h>.047)box(x+w*.24,z,y+h,w*.11,d*.11,.013,0xb8a495,'terrace',a);
      }
    }
    if(abs(x)<.7&&abs(z)<.7)districtLot(x,z,w,d,y+h+.009);
  }
  if(thai)bangkok({box,pole,cone,dome,tree,put,height,seaLevel,districtLot});
  else istanbul({box,pole,cone,dome,tree,put,height,seaLevel,districtLot});

  // Narrow waterfront plots, then deeper lots and a progressively
  // finer-grained skyline. Keep the gardens and principal vistas open.
  for(let i=-21;i<=21;i++)for(let j=-19;j<=19;j++) {
    const x=.059*i+.014*sin(j*.76)+.007*random(), z=.065*j+.012*sin(i*.59);
    const r=hypot(x,z);
    if(r>1.33||edge(thai,x,z)<.057||r<.206||abs(x)<.032&&z>0)continue;
    if(thai) {
      if(z<-.4 && abs(x-.125)<.294 && z>-.77 || abs(x)<.36 && z<.26&&z>-.19)continue;
    } else if(abs(x+.32)<.205&&abs(z-.09)<.219 || abs(x+.22)<.085&&abs(z+.7)<.1 ||
      abs(x+.668)<.121&&abs(z+.087)<.099 ||
      abs(x+.54)<.081&&abs(z+.38)<.28 || abs(x-.19)<.123&&abs(z+.096)<.16) continue;
    if(r>.6&&random()>density*.52+.43)continue;
    const tower=thai && r>.8 && random()>.53;
    if(random()<.13)tree(x,z,.025+.025*random());
    else house(x,z,.038+.014*random(),.041+.014*random(),tower?.082+.157*random():
      .021+random()*(.026+.044*fade(r,.25,1)),.12*sin(i+j)+(thai?.02:.09)*sin(9*x),tower);
  }

  const axis=thai?river:horn, half=thai?.113:.115;
  for(const s of sides)for(let j=-37;j<=37;j++){
    const x=.025*j,z=axis(x)+s*half;
    if(!thai&&x>strait(z)-.23)continue;
    const a=-Math.atan((axis(x+.002)-axis(x-.002))/.004);
    const y=height(x,z+s*.021);
    box(x,z,seaLevel-.019,.028,.011,.019+y,0xac9172,'quay',a);
    box(x,z+s*.008,y,.028,.022,.0017,ivory,'quay',a);
    if(j%4===0)lamp(x,z+s*.013);
    if(j%3===0)tree(x,z+s*.029,.031+random()*.022,thai&&j%2===0);
    if(quality>0&&j%2)pedestrian(put,height,x,z+s*.018,j+37);
  }
  for(let j=0;j<30;j++){
    const a=j*PI/15, x=.158*sin(a), z=.148*cos(a);
    if(j%3===0)lamp(x,z);
    if(abs(x)>.09)tree(x,z,.021+random()*.022,thai&&j%4===0);
    if(quality>0)pedestrian(put,height,.126*sin(a),.126*cos(a),j);
  }
}

// Royal halls with overlapping roof planes. The bargeboards run past the
// eaves and the gilded chofa turn up at each end of the ridge.
function bangkok({box,pole,cone,dome,tree,put,height,seaLevel:sea,districtLot}) {
  function hall(x,z,w,d,tiers,spires=0) {
    const y=height(x,z),h=w*.63, eave=y+h;
    box(x,z,y,w,d,.007,ivory);
    box(x,z,y+.007,w*.84,d*.9,h-.007,ivory,'house');
    for(const s of sides) {
      for(let j=-2;j<=2;j++)pole(x+s*w*.45,z+d*j*.23,y+.007,.0021,h-.006,gold);
      for(let j=-1;j<=1;j++){
        box(x+j*w*.25,z+s*d*.46,y+.012,w*.13,.004,h*.55,scarlet);
        box(x+j*w*.25,z+s*d*.46,y+.018,w*.06,.005,h*.36,amber,'streetlight');
      }
    }
    for(let k=0;k<tiers;k++) {
      const span=w*(.63-.094*k), depth=d*(1.17-k*.145);
      const low=eave+w*k*.17, rise=span*(.54+.18*k), a=Math.atan2(rise,span);
      const length=hypot(span,rise);
      box(x,z,low,span*1.02,depth*.91,rise*.45,scarlet);
      for(const s of sides) {
        const u=x+span*s/2;
        box(u,z,low+rise/2-.002,length,depth,.005,k%2?jade:scarlet,'terrace',0,-a*s);
        box(x+s*span,z,low-.003,.004,depth+.004,.004,gold);
        for(const t of sides) {
          box(u,z+t*depth/2,low+rise/2-.001,length+.003,.003,.003,gold,'terrace',0,-a*s);
          cone(x+s*span,z+t*depth/2,low-.002,.0025,.013,gold);
          cone(x,z+t*depth/2,low+rise-.003,.0024,.017,gold);
        }
      }
      box(x,z,low+rise-.001,.004,depth+.005,.004,gold);
    }
    for(let k=0;k<spires;k++){
      const v=z+(k-(spires-1)/2)*d*.31,base=eave+w*.57;
      for(let j=0;j<4;j++)cone(x,v,base+.011*j,w*(.21-.032*j),.025,gold);
      cone(x,v,base+.046,.004,.031,gold);
    }
    districtLot(x,z,w,d,eave+w*.76+.023*spires);
  }
  // Wat Phra Kaew, the Chakri Maha Prasat halls, and the golden chedi.
  for(const s of sides) {
    box(.125,-.59+s*.115,.011,.492,.007,.026,ivory);
    box(.125+s*.245,-.59,.011,.007,.232,.026,ivory);
    for(let j=-12;j<=12;j++)box(.125+j*.0196,-.59+s*.115,.037,.012,.008,.005,ivory);
  }
  hall(.10,-.591,.082,.141,3,3);
  hall(.014,-.605,.048,.124,2,1);
  hall(.261,-.563,.079,.106,3);
  hall(.329,-.627,.038,.099,2,1);
  hall(-.063,-.552,.05,.092,3);
  for(const [x,z,r] of [[.188,-.521,.031],[.191,-.654,.024],[.272,-.649,.018],[-.055,-.656,.019]]) {
    const y=height(x,z);
    for(let j=0;j<4;j++)pole(x,z,y+.007*j,r*(1.18-.12*j),.007,gold);
    dome(x,z,y+.028,r*.91,r*1.39,gold);
    cone(x,z,y+.028+r*1.1,r*.5,.065,gold);
    for(let j=0;j<5;j++)pole(x,z,y+.028+r*1.3+.008*j,r*(.49-.08*j),.003,ivory);
  }
  for(const x of [-.255,.258]) {
    hall(x,-.048,.066,.102,3);
    hall(x+.018,.095,.039,.056,2);
    for(let i=-2;i<=2;i++)tree(x-.069,.055*i,.046,true);
  }
  // Shade walks from the lower courtyards to the temple, edged with
  // clipped hedges and lotus urns. Leave the crossing to the pier clear.
  for(const s of sides) {
    for(let j=0;j<2;j++) {
      const x=s*.216,z=.167+j*.066,y=height(x,z);
      box(x,z,y-.002,.161,.059,.004,0xd3c3a3);
      for(const t of sides) {
        const u=x+t*.035;
        box(u,z,y+.002,.059,.044,.004,0x43844b);
        for(const v of sides) {
          const p=u+v*.021;
          tree(p,z,.027,j===1);
          put('crown',0x74a336,p,y+.017,z,.009,.006,.009);
        }
      }
      for(let i=-3;i<=3;i++) {
        pole(x+i*.022,z-.025,y+.001,.003,.005,0x736146);
        put('crown',i%2?0xdb659c:0xffc747,x+i*.022,y+.008,z-.025,.004,.003,.004);
      }
      pedestrian(put,height,x,z,j+1);
    }
  }
  // Orchid vendors stretch along the quay, flower baskets on low tables
  // below the alternating awnings.
  for(let i=0;i<11;i++) {
    const x=(i<6?-.31:.162)+.029*(i%6),z=-.132,y=height(x,z);
    box(x,z,y,.024,.012,.008,0x7f4727);
    for(const s of sides)pole(x+s*.011,z,y,.0008,.019,0x673219);
    for(let j=-2;j<=2;j++){
      box(x+.005*j,z,y+.019,.005,.021,.002,j%2?ivory:i%3===0?jade:scarlet);
      put('barge',[0xc53774,0xffce42,0xfa9477,0xcc5ab4,0xeeebdc][j+2],
        x+.0046*j,y+.009,z+.002,.003,.003,.004);
    }
    box(x,z+.004,y+.016,.016,.002,.001,amber,'streetlight');
    pedestrian(put,height,x,z+.011,i);
  }
  // Temple piers and stripy awnings above the long-tail boats.
  for(const [x,s] of [[-.19,1],[.13,-1],[.315,1]]) {
    const z=river(x)+s*.094;
    box(x,z,.012,.044,.064,.005,0x9b7048);
    for(const i of sides)for(const t of sides)pole(x+.018*i,z+.021*t,sea,.002,.032,0x64402e);
    box(x,z,.032,.043,.043,.004,scarlet);
    for(const t of sides)box(x+t*.011,z,.042,.029,.045,.004,jade,'terrace',0,-t*.58);
  }
  for(const [i,x] of [-.72,-.46,-.30,-.148,-.018,.116,.29,.46,.68].entries()){
    const s=i%2?-1:1, z=river(x)+s*.035;
    put('hull',0x77422d,x,sea+.001,z,.047,.005,.008);
    box(x,z,sea+.003,.077,.014,.003,i%3?scarlet:jade);
    for(const t of sides) {
      box(x+t*.039,z,sea+.006,.024,.009,.003,gold,'terrace',0,t*.39);
      for(const j of sides) pole(x+.016*j,z+.006*t,sea+.005,.00065,.011,0x7b3e21);
      box(x-s*.058,z+.009*t,sea+.0004,.038,.0015,.0013,0xf1faf4,'terrace',t*s*.23);
    }
    for(let j=-2;j<=2;j++)box(x+j*.008,z,sea+.016,.008,.016,.002,j%2?ivory:i%2?0x248ac5:scarlet);
    box(x-.048*s,z,sea+.004,.039,.001,.001,ink,'terrace',0,.2*s);
    box(x+.048*s,z,sea+.011,.004,.004,.009,scarlet);
  }
}

function istanbul({box,pole,cone,dome,tree,put,height,seaLevel:sea,districtLot}) {
  // The six minarets, cascade of lead roofs and arcaded courtyard of
  // Sultan Ahmed. Keep the forecourt open across the gardens.
  const x=-.34,z=.106,y=height(x,z);
  box(x,z,y,.148,.142,.054,ivory,'block');
  pole(x,z,y+.049,.052,.042,0xd7cebf);
  dome(x,z,y+.089,.051,.038);
  pole(x,z,y+.126,.0012,.017,gold);
  for(const s of sides) {
    for(const t of sides)dome(x+s*.048,z+t*.047,y+.053,.029,.024);
    for(let j=-2;j<=2;j++)box(x+s*.075,z+j*.026,y,.004,.011,.048,0xcfbaa2);
    for(const [u,v] of [[x+s*.051,z],[x,z+s*.051]]) {
      pole(u,v,y+.037,.036,.029,ivory);
      dome(u,v,y+.066,.036,.027);
    }
    box(x+s*.069,z-.112,y,.012,.094,.022,ivory,'house');
    for(let j=0;j<6;j++) {
      dome(x+s*.069,z-.074-.015*j,y+.021,.008,.007);
      dome(x+s*.011*(j+.5),z-.153,y+.021,.006,.007);
    }
    for(const k of [-1,0,1]){
      const u=x+s*.086,v=z-.044+k*.111,h=k<0?.12:.153;
      pole(u,v,y,.0056,h,ivory);
      for(let j=0;j<(k<0?2:3);j++)pole(u,v,y+h-.016-j*.027,.0085,.0045,0xebd3a8);
      cone(u,v,y+h,.007,.036,lead);
      pole(u,v,y+h+.035,.001,.006,gold);
    }
  }
  box(x,z-.153,y,.144,.012,.022,ivory,'house');
  districtLot(x,z,.18,.18,.16);
  // Galata's cylindrical stone keep, corbelled gallery and conical cap.
  const gx=-.22,gz=-.70,gy=height(gx,gz);
  pole(gx,gz,gy-.036,.039,.179,0xcab08b);
  for(const j of [.066,.119,.142])pole(gx,gz,gy+j,.043,.006,ivory);
  for(let j=0;j<16;j++){
    const a=j*PI/8,u=gx+.039*sin(a),v=gz+.039*cos(a);
    box(u,v,gy+.124,.008,.004,.016,j%3?ink:amber,j%3?'terrace':'streetlight',a);
    box(u,v,gy+.083,.005,.003,.011,ink,'terrace',a);
  }
  cone(gx,gz,gy+.148,.047,.079,0x41545b);
  pole(gx,gz,gy+.226,.001,.016,gold);
  // Galata Bridge across the Golden Horn.
  const span=horn(-.54);
  box(-.54,span,.019,.048,.32,.009,0x727979);
  for(const s of sides) {
    box(-.54,span+s*.145,sea,.05,.033,.021,0x9f8e78);
    for(let j=0;j<6;j++) {
      const v=span+s*(.162+.006*j),top=lerp(.028,height(-.54,v),j/5);
      box(-.54,v,sea,.048,.0062,top-sea+.0004,0x838382);
    }
    box(-.54+s*.023,span,.029,.002,.32,.003,ivory);
    for(let i=-4;i<=4;i++){
      const v=span+i*.033;
      if(Math.abs(i)>1)pole(-.54+.018*s,v,sea,.006,.021,0x876d55);
      box(-.54+s*.022,v,.029,.002,.002,.014,ink);
      box(-.54+s*.022,v,.043,.003,.003,.004,amber,'streetlight');
    }
  }
  // Walled palace precinct behind the basilica.
  for(const s of sides) {
    box(.208+s*.07,-.104,.012,.008,.156,.027,0xc49c73);
    box(.208,-.104+s*.078,.012,.15,.008,.027,0xc49c73);
    for(const t of sides) {
      pole(.208+s*.07,-.104+t*.078,.009,.011,.047,ivory);
      cone(.208+s*.07,-.104+t*.078,.055,.014,.026,lead);
    }
    box(.208,-.104+s*.043,.012,.113,.033,.039,ivory,'house');
    for(let j=-2;j<=2;j++)dome(.208+.023*j,-.104+s*.043,.051,.013,.01);
  }
  // The Sultanahmet gardens tie the two domed silhouettes together.
  const waterY=height(-.183,.102);
  pole(-.183,.102,waterY,.033,.003,ivory);
  pole(-.183,.102,waterY+.003,.029,.001,0x58b7bf);
  pole(-.183,.102,waterY+.004,.0017,.019,0xe5faf9);
  for(let j=0;j<14;j++){
    const a=j*PI/7;
    pole(-.183+.017*sin(a),.102+.017*cos(a),waterY+.004,.001,.009,0xb7e3ec);
    pedestrian(put,height,-.183+.044*sin(a),.102+.044*cos(a),j);
  }
  for(let j=0;j<5;j++)tree(-.176,.03*j-.08,.032+.016*sin(j));
  // Grand Bazaar roofline of small domed cells and larger vaulted halls.
  const gyard=height(-.668,-.087);
  box(-.668,-.087,gyard-.027,.174,.125,.069,0xca966e,'house');
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
    const u=-.668+i*.024,v=-.087+j*.024;
    pole(u,v,gyard+.042,.011,.005,ivory);
    dome(u,v,gyard+.047,.012,i===0||j===0?.016:.009,lead);
  }
  for(const i of sides) {
    box(-.668,.011*i-.087,gyard+.043,.17,.006,.009,0xa27150);
    box(-.668+i*.038,-.087,gyard+.043,.005,.125,.009,0xa27150);
  }
  // White-hulled passenger ferries with dark glazed decks and twin wakes.
  for(const [i,[x,z,a]] of [[-.69,horn(-.69),0],[-.31,horn(-.31)+.028,.17],
    [-.04,horn(-.04)-.035,-.25],[.17,-.30,-.21],[.48,-.47,1.22],[.58,.11,1.15],[.76,.34,1.14]].entries()) {
    put('hull',ivory,x,sea+.001,z,.066,.009,.017,a);
    box(x,z,sea+.006,.091,.024,.015,ink,'terrace',a);
    for(const h of [.011,.021])box(x,z,sea+h,.102,.028,.003,ivory,'terrace',a);
    box(x,z,sea+.024,.045,.019,.008,ivory,'terrace',a);
    pole(x,z,sea+.031,.005,.012,i%2?scarlet:gold);
    for(const t of sides) {
      const u=x-.08*cos(a)+.015*t*sin(a),v=z+.08*sin(a)+.015*t*cos(a);
      box(u,v,sea+.0005,.058,.004,.0011,0xdcf5fc,'terrace',a+t*.25);
    }
  }
}

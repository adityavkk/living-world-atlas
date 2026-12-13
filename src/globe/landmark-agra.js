import { fortQuarter } from './agra-riverfront.js';
import { yamuna, yamunaWidth } from './river-courses.js';
// The mosque faces east across the west court. Its jawab reflects the
// silhouette to the east, with a geometric paving pattern of its own.
const sides=[-1,1],marble=0xf6e9d4,red=0xb44930,rose=0xd67b51,umber=0x763122;
const gold=0xdda54b, shadow=0x412720, amber=0xffd290;
const {PI,sin,cos,floor}=Math;

export function tajGanj(place,height) {
  // Rotate all parts of a shop together to face its local street tangent.
  let plot;
  function put(kind,color,x,y,z,w,h,d,yaw=0,roll=0) {
    if(plot) {
      const dx=x-plot.x,dz=z-plot.z;
      x=plot.x+plot.c*dx+plot.s*dz;
      z=plot.z-plot.s*dx+plot.c*dz;
      yaw+=plot.a;
    }
    place(kind,color,x,y,z,w,h,d,yaw,roll);
  }
  const box=(color,x,z,y,w,d,h,yaw=0,kind='terrace',roll=0)=>
    put(kind,color,x,y+h/2,z,w,h,d,yaw,roll);
  const post=(color,x,z,y,r,h)=>put('turret',color,x,y+h/2,z,r,h,r);
  function dome(x,z,y,r) {
    post(marble,x,z,y,r*.89,r*.3);
    post(0xd2b590,x,z,y+r*.23,r*.99,r*.1);
    put('bazaarDome',marble,x,y+.31*r,z,r,1.08*r,r);
    post(gold,x,z,y+1.36*r,r*.11,r*.09);
    post(gold,x,z,y+1.43*r,r*.042,r*.32);
  }
  function chhatri(x,z,y,r) {
    post(marble,x,z,y,r*1.18,.002);
    for(let i=0;i<6;i++){
      const a=i*PI/3;
      post(rose,x+.78*r*cos(a),z+.78*r*sin(a),y,r*.12,r*1.22);
    }
    box(amber,x,z,y+.003,.0015,.0015,.003,0,'streetlight');
    post(red,x,z,y+r*1.16,r*1.25,.0015);
    dome(x,z,y+r*1.23,r);
  }
  for(const s of sides){
    const x=s*.189,z=-.022;
    // The floor and parapet extend the mausoleum's existing terrace.
    box(rose,s*.16,z,.006,.116,.167,.007);
    box(marble,s*.16,z,.013,.116,.166,.0014);
    box(red,s*.16,-.105,.014,.114,.005,.006);
    box(s>0?0xc16f51:0xd39472,s*.133,z,.0144,.051,.138,.0008);
    for(let i=-6;i<=6;i++) {
      box(marble,s*.133,z+i*.0106,.0152,.049,.0008,.0005);
      if(s>0)box(umber,s*.133,z+i*.0106+.004,.0152,.003,.003,.0005,PI/4);
    }
    for(let i=-2;i<=2;i++)box(marble,s*(.133+i*.01),z,.0152,.0007,.137,.0005);
    for(let j=0;j<3;j++)box(rose,s*(.155+j*.002),z,.0155,.004,.128,.0016*(j+1));
    box(red,x,z,.014,.055,.138,.044);
    for(const y of [.022,.051,.056])box(y===.051?rose:marble,x,z,y,.057,.14,.0015);
    // A projecting pishtaq with pointed intrados and pale inlay bands.
    function arch(v,w,h,depth) {
      const u=s*depth;
      box(shadow,u,v,.021,.002,w,h);
      box(shadow,u,v,.021+h-w*.35355,w*.707,.002,w*.707,PI/2,'terrace',PI/4);
      for(const side of sides){
        box(marble,u-s*.001,v+side*w*.52,.021,.0015,.0015,h);
        box(marble,u-s*.001,v+side*w*.26,.021+h+.227*w-.0008,.75*w,.0015,.0015,
          PI/2,'terrace',side*PI/4);
      }
    }
    box(red,s*.163,z,.019,.018,.047,.054);
    box(marble,s*.162,z,.072,.022,.05,.002);
    arch(z,.029,.032,.1535);
    for(const t of sides){
      arch(z+t*.036,.013,.019,.161);
      arch(z+t*.054,.013,.019,.161);
      box(marble,s*.154,z+t*.021,.021,.003,.002,.05);
      post(rose,s*.155,z+t*.022,.071,.0017,.01);
      for(const i of sides) {
        const u=x+i*.024,v=z+t*.066;
        post(umber,u,v,.014,.0068,.05);
        post(marble,u,v,.062,.0078,.002);
        chhatri(u,v,.064,.0062);
      }
      for(const i of [-1,0,1]){
        box(shadow,x+i*.013,z+t*.069,.027,.007,.0015,.014);
        box(marble,x+i*.013,z+t*.069,.041,.009,.0015,.0014);
      }
    }
    dome(x,z,.058,.023);
    for(const t of sides)dome(x,z+t*.042,.058,.0168);
  }

  // The bazaar streets run alongside the garden wall, leaving the whole
  // central axis open, even from the low garden view. Projecting jharokhas,
  // rooftop rooms, parapets and hand-dyed awnings mark the street frontage.
  const plaster=[0xc9844c,0xc27551,0xd6995c,0xe9bc83,0xa75839,0xdb9167,0xf0d3a1];
  const cloth=[0x206960,0xc03b33,0xd9942d,0x34597a,0xf3dab0];
  let seed=21577;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const pick=a=>a[floor(rand()*a.length)];
  // Courtyard houses occupy paired plots. Shops address the bazaar,
  // screened balconies look down the cross lanes and a shaded gallery
  // wraps the inner court below the rooftop pavilion.
  function haveli(x,z,w,d,h,s,index) {
    const y=height(x,z), wall=index%2 ? 0xd48c66 : 0xffddac;
    const trim=index%2 ? 0xffe4ba : 0xa44932;
    const a=w*.5, b=d*.5, wing=w*.27, floor=y+h;
    const face=x-s*a, shade=index%2 ? 0x2c6361 : 0x704232;
    box(0xc48b63,x,z,y-.004,w,d,.005);
    for(const t of sides){
      const u=x+t*(a-wing/2),v=z+t*(b-.009);
      box(wall,u,z,y,wing,d,h);
      box(trim,u,z,floor,wing+.002,d+.002,.002);
      box(wall,x,v,y,w-2*wing,.018,h*.72);
      box(trim,x,v,y+h*.72,w-2*wing,.019,.002);
      for(let j=-1;j<=1;j++){
        box(shade,u+j*wing*.27,z+t*b,floor-.015,.002,.001,.009);
        box(umber,x+j*w*.14,z+t*b,y+.002,.003,.0015,.012);
      }
      box(trim,u,z+t*b,floor-.006,wing+.001,.004,.0015);
      for(let j=-2;j<=2;j++)post(trim,x+t*(a-wing-.002),z+j*d*.071,y,.0012,h*.58);
      box(rose,x+t*(a-wing),z,y+h*.58,.008,d*.6,.002);
    }
    for(let j=-2;j<=2;j++){
      const v=z+j*d*.18;
      box(umber,face,v,y,.002,d*.14,.014);
      box(shade,face-s*.002,v,floor-.018,.006,d*.13,.011);
      box(trim,face-s*.003,v,floor-.007,.009,d*.16,.0017);
      box(trim,face-s*.003,v,floor-.019,.009,d*.16,.002);
      for(const t of sides)box(trim,face-s*.005,v+t*.004,floor-.018,.001,.001,.011);
      box(cloth[(j+index+2)%cloth.length],face-s*.005,v,y+.013,.013,d*.17,.0015,0,'terrace',s*.25);
    }
    chhatri(x+s*(a-wing/2),z+.27*d,floor+.002,.0065);
  }
  function townhouse(x,z,w,d,h,s,shop){
    const y=height(x,z);
    if(y<.007 || height(x,z-d/2)<.006 || height(x-.5*w,z)<.006 || height(x+.5*w,z)<.006)return;
    const wall=pick(plaster),top=y+h,face=x-s*.5*w;
    box(wall,x,z,y-.004,w,d,h+.004);
    const limewash=[0xefe0bd,0xc28260,0xf0c192,0xad5839,0xf9d2a6,0xd7ae76,0xe4a579];
    const wash=limewash[Math.abs(Math.round(x*191+z*97))%limewash.length];
    box(wash,x,z,top,w+.002,d+.002,.002);
    const near=Math.abs(x)<.457 && z<.55, pattern=floor(rand()*7);
    const shutter=pick([0x5e3d2f,0x3e5953,0x803f27,0x305468]);
    const stone=pick([0xf7d7a2,0xe0a368,0xd9b887,0xedb378]);
    // Both street and courtyard elevations have a shaded ground floor
    // entry and upper openings. Perpendicular bays look down the alleys.
    for(const a of sides) {
      const u=x+a*w*.5,v=z+a*d*.5;
      box(umber,x-.21*w,v,y,.006,.0012,.011);
      box(shutter,u,z+.19*d,top-.013,.0013,.0055,.007);
      box(0x5e3f2a,u,z-.16*d,y,.0013,.006,.011);
      for(const b of sides) {
        box(shutter,x+b*w*.21,v,top-.013,w*.133,.0012,.007);
        if(near)box(stone,x+b*w*.21,v,top-.0055,w*.22,.004,.001);
      }
      if(near&&h>.033) {
        box(rose,u,z,y+.014,.003,d+.001,.0016);
        box(stone,x,v,y+.014,w+.001,.003,.0016);
        box(0x644334,x+w*.19,v,y+.005,.006,.0013,.005);
      }
    }
    const roofY=top+.002,rx=x+s*w*.16,rz=z-d*.17;
    // Some houses have a stair head, others an open pavilion, shaded
    // verandah or wash line. Behind the shops the roofscape steps up.
    if(pattern===1 && (near || h>.041)) {
      chhatri(rx,rz,roofY,.0075);
    } else if(pattern===3) {
      const dye=pick(cloth);
      for(const i of sides)for(const j of sides)post(umber,rx+i*.009,rz+j*.008,roofY,.0006,.009);
      box(dye,rx,rz,roofY+.0085,.024,.02,.0016);
      for(const i of sides)box(stone,rx+i*.006,rz,roofY+.0101,.002,.02,.0004);
    } else if(pattern!==4 && pattern!==6) {
      const rise=.006+rand()*.009;
      box(wall,rx,rz,roofY,w*.52,d*.41,rise);
      box(shutter,rx,rz+d*.204,roofY,.005,.0013,.005);
      box(stone,rx,rz,roofY+rise,w*.54,d*.44,.0015);
    }
    if(!near) {
      box(stone,x,z+d*.47,roofY,w,.002,.003);
      if(pattern===6) {
        box(umber,x,z,roofY,w*.6,d*.45,.001);
        box(0x44716e,x,z,roofY+.001,w*.49,d*.36,.0008);
      }
      return;
    }
    // Short runs of pierced jali screens with a coping and spaced piers.
    const span=d*.8;
    box(stone,face,z,roofY+.0038,.002,span,.0011);
    for(let i=-3;i<=3;i++)box(stone,face,z+i*span/6,roofY,.0018,.0018,.004);
    for(const a of sides)box(stone,x,z+a*d*.477,roofY,w,.0018,.0028);
    if(pattern%2===0){
      // Cloth drapes over the screen, one end resting on the roof.
      box(pick(cloth),face-s*.001,z+.002,top-.004,.0016,.009,.011);
      box(pick(cloth),face-s*.001,z-.007,top-.002,.0015,.005,.009);
    }
    if(pattern!==2){
      const u=x-s*w*.22,v=z+.25*d;
      post(0x93462b,u,v,roofY,.003,.004);
      put('crown',0x47713e,u,roofY+.006,v,.004,.004,.004);
      if(pattern===6||pattern===0)put('crown',0xcd3959,u-.002,roofY+.009,v,.003,.002,.003);
    }
    if(!shop)return;
    box(0x763b28,face,z,y,.002,d*.69,.012);
    box(pick(cloth),face-s*.005,z,y+.011,.014,d*.81,.0016,0,'terrace',s*.21);
    box(rose,face-s*.004,z,y+.001,.008,d*.62,.003);
    for(const t of sides){
      box(amber,face-s*.001,z+t*d*.23,y+.018,.0013,.005,.006,0,rand()<.35?'streetlight':'terrace');
      box(umber,face-s*.009,z+t*d*.39,y,.001,.001,.011);
    }
    box(0xecba85,face-s*.002,z,y+.016,.006,d*.75,.002);
    box(0x96392e,face-s*.002,z,y+.024,.006,d*.78,.0015);
    for(let j=-1;j<=1;j++)box(pick(cloth),face-s*.006,z+j*.004,y+.004,.0026,.003,.0023);
  }
  function shadeTree(x,z,k,flower=false) {
    const y=height(x,z);
    if(y<.007)return;
    post(0x724332,x,z,y-.001,.002,k);
    put('crown',pick([0x486b30,0x688932,0x3d773c]),x,y+k,z,k*.66,k*.68,k*.77);
    if(flower) {
      const bloom=pick([0xc13427,0xfcbb37,0xdb5361,0xf59464]);
      for(let i=0;i<5;i++) {
        const a=i*2.4,r=k*(.4+.18*sin(i));
        const u=x+cos(a)*r,v=z+sin(a)*r,h=y+k*(1.21+.13*cos(a*1.8));
        put('crown',0x447436,u,h,v,.009,.008,.009,a);
        put('crown',bloom,u,h+.005,v,.007,.005,.007,a);
      }
    }
  }
  // Twin courts off the east and west lanes. Colonnades enclose a planted
  // square, with the taller red gate facing the main bazaar.
  function gardenCourt(x,z,s) {
    const y=height(x,z);
    box(0xbc8754,x,z,y-.002,.152,.128,.003);
    box(0x79984c,x,z,y+.001,.114,.088,.001);
    for(const t of sides) {
      box(rose,x+t*.066,z,y,.018,.128,.021);
      box(red,x+t*.066,z,y+.021,.02,.13,.003);
      box(rose,x,z+t*.054,y,.115,.019,.021);
      box(red,x,z+t*.054,y+.021,.117,.02,.003);
      for(const a of sides) {
        chhatri(x+t*.066,z+a*.054,y+.024,.008);
        shadeTree(x+t*.036,z+a*.027,.019);
      }
      for(let i=-4;i<=4;i++) {
        box(umber,x+i*.012,z+t*.044,y+.002,.007,.002,.013);
        post(marble,x+t*.055,z+i*.01,y+.002,.001,.017);
      }
      box(marble,x,z+t*.042,y+.018,.112,.006,.001);
    }
    box(marble,x,z,y+.002,.116,.008,.001);
    box(marble,x,z,y+.002,.008,.09,.001);
    box(marble,x,z,y+.003,.039,.03,.001);
    box(0x4c9da3,x,z,y+.004,.033,.024,.001);
    box(red,x-s*.067,z,y,.026,.036,.039);
    box(umber,x-s*.081,z,y,.002,.018,.026);
    box(marble,x-s*.067,z,y+.039,.03,.04,.002);
  }
  for(const s of sides){
    const courtZ=s<0 ? .237 : .386;
    gardenCourt(s*.6,courtZ,s);
    // A shaded walk and open lawns separate the enclosure from the
    // neighbourhood. Break the tree canopy at the three side turrets.
    box(0xdcbc86,s*.26,.204,.0085,.034,.65,.0007);
    for (let i=0;i<3;i++) {
      const z=[.013,.192,.382][i];
      const length=[.148,.163,.142][i];
      box(i===1?0x84a352:0x92aa57,s*.31,z,.0085,.067,length,.0007);
      box(0xf0cb93,s*.312,z,.0092,.007,length,.0004);
      for(const t of sides)for(let k=-1;k<=1;k++)
        shadeTree(s*(.312+t*.021),z+length*.33*k,.015+.008*rand(),k===0);
    }
    // The two sides have different street widths. Narrow market plots
    // follow the inner bend. Larger compounds open onto the outer lanes.
    const widths=s<0?[.054,.086,.045,.073]:[.068,.045,.081,.055];
    let edge=.362;
    const bend=z=>.032*sin(8*z+s)+.014*sin(15*z-.8*s);
    // A cross street runs from the walk to the market. Short runs of
    // cloth stalls leave a clear aisle down the middle for pedestrians.
    const cross=s<0?.36:.254;
    box(0xe2bb8d,s*.534,cross,.0085,.51,.036,.001);
    for(let i=0;i<19;i++) {
      const x=s*(.355+.022*i);
      const z=cross+(i%2?-.011:.011);
      if(i%5===1)shadeTree(x,z,.019);
      else if(i%4!==0) {
        for(const t of sides)post(umber,x+t*.008,z,.009,.0007,.012);
        box(pick(cloth),x,z,.021,.02,.013,.001);
        box(umber,x,z,.009,.017,.009,.005);
        for(let j=-1;j<=1;j++)box(pick(cloth),x+.005*j,z,.014,.004,.007,.002);
      }
      post(pick(cloth),x,cross+.006*(rand()-.5),.0095,.0016,.005);
    }
    for(const t of sides)for(let k=-2;k<=2;k++) {
      shadeTree(s*(.6+t*.093),courtZ+k*.03,.018,k===0);
      shadeTree(s*(.6+k*.036),courtZ+t*.079,.015);
    }
    for(const [row,width] of widths.entries()) {
      const mid=edge+width/2;
      edge+=width+(row===1?.024:.012);
      let front=(row<2?-.108:s<0?-.079:-.242)+.045*rand();
      for(let j=0;front<.75;j++) {
        const large=width>.06 && rand()<.47;
        const d=large?.078+.028*rand():.029+.034*rand();
        if(front<cross+.022 && front+d>cross-.022)front=cross+.022;
        const z=front+d/2,w=width*(.79+.16*rand());
        front+=d+.006;
        const sway=mid<.52?1:.45;
        const x=s*(mid+sway*bend(z));
        if(Math.abs(x-s*.6)<.091+w/2 && Math.abs(z-courtZ)<.087+d/2)continue;
        if(Math.abs(x)>.66 && z>.624+.095*sin(row*3.4+s))break;
        if(height(x,z-d/2)<.007)continue;
        if(rand()<.16){
          shadeTree(x,z,.023+.011*rand(),row<3);
          if(d>.06)shadeTree(x+s*.014,z+.029,.019);
          continue;
        }
        const a=Math.atan(s*sway*(bend(z+.005)-bend(z-.005))*100);
        plot={x,z,a,c:cos(a),s:sin(a)};
        if(large)haveli(x,z,w,d,.038+.018*rand(),s,j+row);
        else townhouse(x,z,w,d,.02+rand()*(z<.04?.017:.032),s,row===0);
        plot=null;
      }
    }
    for(let i=0;i<13;i++){
      const x=.252*s,z=-.073+i*.046;
      if(i%2)shadeTree(x,z,.013+.005*rand(),i%4===1);
      else {
        post(0x644434,x,z,.008,.0009,.017);
        box(amber,x,z,.024,.0025,.0025,.004,0,'streetlight');
      }
      for(let j=0;j<3;j++) {
        const u=x+s*(.009+.01*rand()),v=z+.032*rand();
        box(pick(cloth),u,v,.0085,.0022,.002,.0046);
        box(0x744329,u,v,.0131,.0015,.0015,.0016);
      }
    }
    // South of the gate the neighbourhood closes around the two bazaars.
    for(let i=0;i<4;i++) {
      const z=.549+i*.063;
      for(let edge=.063;edge<.323;) {
        const w=.029+rand()*.043, x=s*(edge+w/2);
        const v=z+.018*sin(x*13+i);
        edge+=w+.005;
        if(rand()<.17)shadeTree(x,v,.024,true);
        else townhouse(x,v,w,.04+.017*rand(),.02+.027*rand(),s,Math.abs(x)<.14);
      }
    }
  }
  // A paved bazaar lane runs up to the south gate. Leave the sightline
  // through the gate open between market umbrellas and the shade trees.
  for(let i=0;i<23;i++){
    const z=.518+.014*i;
    const y=height(0,z);
    box(i%4===0?rose:0xd9bc98,0,z,y+.0001,.092,.0138,.0005);
    for(const s of sides){
      box(red,s*.026,z,y+.0006,.002,.014,.0004);
      if(i%4===0)shadeTree(s*.045,z,.015);
      if(i%4===2){
        const x=s*.047;
        post(umber,x,z,y,.0008,.011);
        box(pick(cloth),x,z,y+.011,.018,.021,.002,0,'terrace',s*.14);
        box(umber,x,z,y,.013,.018,.005);
      }
      if(i%3!==0){
        const x=s*(.008+rand()*.023);
        post(pick(cloth),x,z,y+.001,.0016,.005);
        post(0x72432e,x,z,y+.006,.0012,.0017);
      }
    }
  }
  // A shady riverside walk from the fort to the eastern gardens.
  // The pavilion platforms follow the bank above the waterline.
  for (const s of sides) {
    for (let i=0;i<23;i++) {
      const x=s*(.239+.019*i);
      const z=s<0?-.141+.009*sin(i*.4):yamuna(x)+.159;
      if(height(x,z)<.007)continue;
      if(i%9===4) {
        box(rose,x,z,.005,.034,.032,.014);
        box(marble,x,z,.019,.037,.036,.002);
        chhatri(x,z,.021,.012);
      } else {
        shadeTree(x,z,.016+.012*rand(),i%5===0);
      }
      if(s>0 && z<-.285) {
        const end=-.266;
        for(let j=0;j<5;j++) {
          const v=z+.032+.04*j;
          if(v>end) break;
          if((i+j)%5) shadeTree(x,v,.014+.009*rand());
          else box(0xdbb16c,x,v,.0085,.017,.033,.001);
        }
      }
    }
  }
  // Bracket the cross streets with roadside groves, clay pots and
  // small lamp stands. Irregular planting follows the outer bank.
  for(const s of sides) {
    for(let i=0;i<66;i++) {
      const x=s*(.72+.48*rand()), z=yamuna(x)+.15+.12*rand();
      shadeTree(x,z,.014+rand()*.025,i%7===1);
    }
    for(let i=0;i<11;i++) {
      const x=s*(.39+.036*i), z=(s<0?.36:.254)+.019;
      post(umber,x,z,.008,.001,.021);
      box(amber,x,z,.028,.003,.004,.004,0,'streetlight');
      post(rose,x+.005,z,.009,.002,.004);
    }
  }
  // Hand off from the bazaars to lanes through the kitchen gardens.
  // Hedgerows soften the edge of the surveyed streets on either side.
  for (const side of sides) {
    for(let j=0;j<42;j++) {
      const z=-.21+.033*j;
      const x=side*(1.19-.26*z*z+.092*sin(12*z+side)+.052*cos(27*z));
      if (j%9<2) continue;
      for(let k=0;k<4;k++){
        const u=x+side*(rand()*.14-.028);
        if(z<yamuna(u)+.11)continue;
        shadeTree(u,z+rand()*.02,.017+.021*rand(),k===0&&j%5===1);
      }
    }
    for(let j=0;j<12;j++) {
      const x=side*(.304+.029*j),z=side<0?-.19:-.20;
      if (height(x,z-.018)<.007) continue;
      if (j%4===1) shadeTree(x,z,.02,true);
      else if(side<0) townhouse(x,z,.025,.035,.015+.01*rand(),side,false);
    }
  }
  // Follow the waterline with a stepped sandstone embankment. Leave a
  // landing below the marble terrace and open the views from the mosque.
  for (let i=-16;i<=16;i++) {
    const x=.016*i;
    const a=yamuna(x-.008)+yamunaWidth(x-.008), b=yamuna(x+.008)+yamunaWidth(x+.008);
    const z=(a+b)/2, yaw=-Math.atan2(b-a,.016), span=Math.hypot(.016,b-a);
    for(let j=0;j<4;j++) {
      box(j%2?rose:red,x,z+.006+.009*j,-.006,span+.003,.013,.009+.0025*j,yaw);
    }
    const length=-.105-(z+.034);
    if(length>.005) {
      box(0xcb9664,x,-.105-length/2,.006,.0163,length+.002,.0035);
      if(i%2 && Math.abs(i)>4)shadeTree(x,z+.055,.017+.007*rand());
    }
  }
  // The east bank has a walled orchard below a lane of courtyard houses.
  // Riverside plots carry the neighbourhood around the west bend.
  // Follow the bank until the surveyed streets take over upstream.
  for(let i=0;i<18;i++) {
    const x=-.269-.023*i, bank=yamuna(x)+.157;
    for(let j=0; j<12; j++){
      const z=bank+.041*j;
      if(z>-.232)break;
      const y=height(x,z);
      box(i%6===0?0xc99563:(i+j)%4?0x8c9b45:0x718046,x,z,y-.001,.023,.041,.002);
      if(i%6===0)continue;
      if(j%4===3 && i%3===2){
        box(0xc58751,x,z,y,.021,.024,.016,0,'block');
        box(0xe7b578,x,z,y+.016,.023,.026,.002);
      } else {
        post(umber,x,z,y,.0016,.014);
        put('crown',i%3?0x517639:0x749044,x,y+.019,z,.011,.014,.013);
      }
    }
  }
  for(let i=0;i<15;i++) {
    const x=.284+.028*i, limit=yamuna(x)+.244;
    if(limit>-.31)continue;
    const z=(limit-.272)/2, length=-.272-limit;
    box(i%4?0x789244:0x97a55c,x,z,.006,.026,length,.004);
    for(let j=0;j<length-.014;j+=.039) {
      if(i%5)shadeTree(x+.009*rand(),limit+j,.014+rand()*.014,j===0);
      else box(0xb2864b,x,limit+j,.009,.015,.039,.001);
    }
    if(i%3===0) {
      const v=limit+.043;
      if(v<-.325)townhouse(x,v,.06,.047,.03+rand()*.028,1,false);
    }
  }
  // Streets fan away from the two markets. Fit a pair of frontages
  // around each winding alley, with shade trees at the junctions.
  for (const side of sides) {
    for (const [row,origin] of [-.79,-.56,-.32,-.09,.14,.39,.67,.95].entries()) {
      const start=origin<-.38 ? .69 : 1.19-.21*origin*origin;
      const bend=u=>origin+.094*Math.sin(4.8*u+side)+.072*(u-start)*side*(row-3);
      const end=1.32+.26*rand();
      for(let u=start;u<end;) {
        const span=.029+.043*rand(), mid=u+span*.5;
        const z=bend(mid), x=side*mid;
        const a=-side*Math.atan2(bend(u+span)-bend(u),span);
        const c=cos(a), b=sin(a);
        u+=span;
        if(z<yamuna(x)+.24 || (origin<-.38 && z>-.372))continue;
        const y=height(x,z);
        box(0xd3a470,x,z,y-.002,span/c+.003,.026,.004,a);
        for(const k of sides) {
          const d=.04+.033*rand(),w=span/c-.005;
          const v=z+c*k*(.015+d/2),h=x+b*k*(.015+d/2);
          if(rand()<.18){shadeTree(h,v,.025+.017*rand());continue}
          plot={x:h,z:v,a,c,s:b};
          if(w>.056 && rand()<.25)haveli(h,v,w,d,.031+.026*rand(),side,row);
          else townhouse(h,v,w,d,.015+.031*rand(),side,rand()<.22);
          plot=null;
        }
      }
      // Courtyard walls, cross lanes and orchards connect the houses
      // to the next street. The outer lanes dissolve into hedgerows.
      for(let u=start+.023;u<end+.29;u+=.033+rand()*.021) {
        const x=side*u,z=bend(u);
        if(z<yamuna(x)+.23) continue;
        if(u<end) {
          const v=z+.121+.013*rand();
          if(rand()<.47)shadeTree(x,v,.029+rand()*.022);
          else {
            const y=height(x,v);
            box(pick([0x9f7047,0x95643f,0xc59754]),x,v,y-.004,.044,.064,.006);
            if(rand()<.64)townhouse(x,v,.033,.047,.019+rand()*.014,side,false);
          }
        } else {
          for(let j=0;j<3;j++) {
            const v=z+.23*(rand()-.47);
            if(rand()<(end+.31-u)*3.6) shadeTree(x+.025*rand(),v,.025+.042*rand());
          }
        }
      }
    }
  }
  // A walk along the east wall links a sunken garden with the streets.
  for(let j=0;j<9;j++) {
    const x=.264+j*.028,z=-.172;
    box(0x809847,x,z,.006,.026,.088,.004);
    shadeTree(x,z+.022,.017+.009*rand(),j%3===0);
    shadeTree(x,z-.022,.019+.006*rand());
  }
  // The river garden opposite the Taj has a pool on the central axis
  // and four orchard quadrants separated by raised walks.
  const axis=-.731;
  // A sandstone enclosure with planted walks, a recessed octagonal
  // pool and a gate on the line of sight across the river.
  box(0xb98556,0,axis,.007,.336,.27,.005);
  for(const s of sides) {
    box(red,.166*s,axis,.012,.005,.27,.012);
    box(rose,0,axis+.132*s,.012,.334,.005,.009);
    box(0x489693,.07*s,axis,.013,.124,.005,.001);
    box(0x489693,0,axis+.052*s,.013,.005,.086,.001);
    for(const t of sides) {
      const x=.082*s,z=axis+.065*t;
      box(s*t>0?0x557737:0x738547,x,z,.012,.143,.109,.002);
      for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)
        shadeTree(x+i*.026,z+j*.032,.02+.011*rand(),i===0);
      post(red,.16*s,axis+.125*t,.012,.012,.028);
      chhatri(.16*s,axis+.125*t,.04,.009);
    }
    for(let i=-3;i<=3;i++) {
      if(i)shadeTree(s*.151,axis+i*.031,.03+.003*i);
    }
  }
  post(rose,0,axis+.093,.014,.036,.004);
  post(0x42878b,0,axis+.093,.018,.029,.001);
  box(red,0,axis-.124,.015,.048,.024,.033);
  for(const side of sides) {
    const face=axis-.124+.0124*side;
    box(shadow,0,face,.015,.017,.001,.019);
    for(let i=0;i<8;i++) {
      const w=.017*Math.sqrt(1-((i+.5)/8)**2);
      box(shadow,0,face,.034+.001*i,w,.001,.0011);
    }
    for(const flank of sides){
      box(marble,.010*flank,face,.015,.001,.002,.028);
      box(umber,.017*flank,face,.02,.007,.001,.012);
      box(rose,.017*flank,face,.033,.009,.001,.002);
    }
    box(marble,0,face,.043,.022,.002,.001);
  }
  for(let j=0;j<5;j++)box(rose,0,axis-.137-j*.004,.013-.002*j,.039+.003*j,.005,.002);
  box(marble,0,axis-.124,.048,.053,.028,.003);
  chhatri(0,axis-.124,.051,.011);
  // Small walled orchards and irrigation channels on the far bank.
  // A dirt lane follows the grove edge, interrupted at the central axis.
  for(let i=-32;i<=32;i++) {
    const x=.048*i, z=yamuna(x);
    if(Math.abs(i)<2)continue;
    const dz=yamuna(x+.024)-yamuna(x-.024);
    const yaw=-Math.atan2(dz,.048);
    const len=Math.hypot(.048,dz);
    const y=height(x,z-.16);
    box(0xddba81,x,z-.16,y,len+.002,.009,.001,yaw);
    if(i%3===0 && Math.abs(i)>4) {
      const v=z-.305;
      if(Math.abs(x)<.24 && Math.abs(v-axis)<.19)continue;
      box(0x6c9143,x,v,height(x,v),.112,.081,.001);
      box(0xb88656,x,v+.041,height(x,v+.041),.113,.004,.009);
      box(0x3e8a83,x,v,height(x,v)+.001,.006,.082,.001);
      for(let j=-1;j<=1;j++)for(const s of sides)
        shadeTree(x+s*.033,v+.028*j,.021+.007*rand(),j===1&&i%2===0);
    }
  }
  // On the far bank, orchard belts follow the Yamuna. Leave a view
  // through the central garden axis from the mausoleum.
  for(let i=-39;i<=39;i++) {
    const x=.034*i, z=yamuna(x);
    for(let j=0;j<4;j++) {
      if(Math.abs(i)<2 && j<3 || Math.abs(i)>20+rand()*20)continue;
      const v=z-.129-j*.041-.021*rand();
      if(Math.abs(x)<.18 && Math.abs(v-axis)<.15)continue;
      shadeTree(x+.018*rand(),v,.018+.017*rand(),j===1&&i%5===0);
    }
  }
  fortQuarter({height, box, post, shadeTree, townhouse, rand});
}

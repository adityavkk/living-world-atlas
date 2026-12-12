// Historic squares connect the large foreground monuments to the finer
// scale of the mapped streets. Each plan reserves its own sight lines.
const { abs, sin, cos, PI }=Math;
const ivory=0xfff3d9, glass=0x344453, stone=0xccb188, copper=0x40766e;
const red=0xac4536, slate=0x596067, sides=[-1,1];
export function reservedQuarter(key,x,z){
  switch(key){
    case 'san_marino':return abs(x)<.48 && z<.14 && z>-.52;
    case 'minsk':return abs(x)<.38 && z<-.382 && z>-.548 ||
      x<-.118 && x>-.249 && z<.04 && z>-.234 || z>.095 && abs(x)<.12;
    case 'chisinau_park':return z<-.162 && z>-.355 && abs(x)<.19;
    case 'nicosia_walls':return abs(x)<.26 && abs(z)<.256;
    case 'warsaw_castle':return x>.098 && x<.32 && z>-.254 && z<.114;
    case 'bern_old_town':return abs(x)<.15 && z>-.16 && z<.18 || x>.083&&x<.194&&z>-.098&&z<.056 || abs(z-.076)<.019 && x<-.13 && x>-.388;
    case 'lviv_rynok':return abs(x)<.227 && abs(z)<.202 || x>.147 && x<.332 && z<-.133 && z>-.354;
    case 'sighisoara':return abs(z+.196)<.066 && abs(x)<.206;
    default:return false;
  }
}

function warsaw({put,height,box,beam,lamp,crowd,house,lime}){
  // A brick church with a steep copper nave and stepped front on the
  // old town side of the castle. Recessed lancets between buttresses.
  const x=.198,z=-.134,y=height(x,z), brick=0x9e4c35;
  box(x,z,y-.018,.075,.154,.092,brick,0,'block');
  for(const s of sides){
    put('tiles',0x41655d,x+s*.019,y+.094,z,.06,.003,.154,0,-s*.79);
    for(let j=-3;j<=3;j++) {
      box(x+s*.038,z+j*.021,y-.01,.007,.004,.087,brick);
      box(x+s*.038,z+j*.021+.01,y+.019,.002,.007,.044,glass);
    }
  }
  for(let j=-6;j<=6;j++){
    const h=.123-abs(j)*.0075,u=x+j*.006;
    box(u,z+.078,y,.0061,.006,h,brick);
    box(u,z+.081,y+.063,.002,.0018,h-.07,glass);
    if(j%2===0)box(u,z+.081,y+.021,.002,.0018,.03,glass);
    box(u,z+.078,y+h,.0065,.006,.003,copper);
    box(u,z+.082,y+.007,.001,.002,h-.006,stone);
  }
  box(x,z+.083,y,.015,.002,.028,glass);
  for(let j=0;j<8;j++){
    const v=.088-j*.041;
    house(.283,v,-PI/2,.04,.041,.046+.013*cos(j*2),[0xd4af69,0xd17b57,0xdbc6af,0xe0ab88][j%4],j%3?red:slate,4,j,true);
    if(j<3)lime(.207,v,j);
    lamp(.248,v);
  }
  // Café umbrellas along the pavement.
  for(let j=0;j<6;j++){
    const v=.091-.021*j;
    const h=height(.232,v);
    box(.232,v,h,.001,.001,.013,slate);
    put('pine',j%2?ivory:red,.232,h+.013,v,.009,.004,.009);
  }
  crowd(.182,.056,35,.029,.043);
}

function bern({box,house,lamp,shaft,height,put,lime,beam,crowd}){
  // The arcaded Kramgasse runs down to the river. Shadowed recesses,
  // fountain, projecting flags and continuous sandstone eaves.
  for(const s of sides){
    for(let i=0;i<6;i++){
      const x=s*.118,z=-.117+i*.049,y=height(x,z);
      if(s>0&&i>=1&&i<=3)continue;
      house(x,z,-s*PI/2,.047,.034,.054+.007*sin(i),i%2?0xc2bba2:0xb4aa91,i%2?0xa54c34:0x7e4430,4,i);
      box(x-.018*s,z,y,.004,.046,.013,glass);
      for(const t of [-1,0,1])box(x-.021*s,z+t*.016,y,.005,.002,.014,stone);
      if(i%2===1) {
        beam(x-.02*s,z,y+.033,x-.032*s,z,y+.038,.001,slate);
        box(x-.03*s,z,y+.027,.008,.001,.01,0xb01f29);
        box(x-.03*s,z,y+.031,.005,.0013,.002,ivory);
        box(x-.03*s,z,y+.0295,.002,.0013,.005,ivory);
      }
    }
    for(let j=0;j<3;j++)lamp(.035*s,.01+.045*j);
  }
  // Openwork spire and pinnacles of the Minster on the terrace.
  const x=.145,z=-.05,y=height(x,z);
  box(x,z,y-.009,.056,.092,.082,0xae9c7e,0,'block');
  box(x,z+.031,y,.034,.035,.114,stone,0,'house');
  for(const h of [.075,.088,.111])box(x,z+.031,y+h,.039,.039,.003,ivory);
  for(const s of sides)for(const t of sides){
    const u=x+s*.016,v=z+.031+t*.016;
    box(u,v,y,.004,.004,.129,ivory);
    put('pine',stone,u,y+.136,v,.004,.021,.004);
  }
  shaft(x,z+.031,y+.112,.014,.029,slate);
  for(let i=0;i<8;i++) {
    const a=i*PI/4;
    beam(x+.015*cos(a),z+.031+.015*sin(a),y+.14,x,z+.031,y+.211,.0019,stone);
    shaft(x+.014*cos(a),z+.031+.014*sin(a),y+.113,.0016,.027,ivory);
  }
  put('pine',0x867b67,x,y+.174,z+.031,.012,.072,.012);
  // A high stone crossing and a tree-lined riverbank.
  const deck=Math.max(.039,height(-.39,.076),height(-.128,.076))+.003;
  box(-.258,.076,deck,.268,.018,.004,0xa89277);
  for(let j=0;j<5;j++){
    const u=-.37+j*.054;
    box(u,.076,-.006,.009,.016,deck+.006,stone);
    box(u,.076,deck-.01,.022,.016,.011,stone);
    lamp(u,.083,deck+.004);
  }
  for(let j=0;j<12;j++)lime(-.148,-.082+.012*j,j);
  crowd(0,.038,28,.024,.043);
}

function lviv(kit){
  const {height,house,box,beam,lamp,crowd,lime}=kit;
  monastery(kit,.201,-.277,false);
  // Leave the front open for the tram. Sheltered flower and book stands
  // line the two shorter sides of the Rynok.
  for(const side of sides)for(let i=-3;i<=3;i++){
    const x=side*.148,z=i*.032;
    if(i%3===0)lime(x,z,i+6,1.42);
    else market(kit,x,z,i+4,side>0?.5*PI:-.5*PI);
    if(i%2===0)lamp(x+side*.016,z+.012);
  }
  const stonework=[0x454244,0xc7ab8a,0xd89865,0x94abad,0xebd295,0xc38472];
  for (const s of sides) for(let i=-4;i<=4;i++){
    if(s>0 && abs(i)<4)continue;
    const x=.043*i,z=s*.168;
    house(x,z,s>0?PI:0,.042,.037,.037+.008*sin(37*i),stonework[(i+5+s)%6],i%2?slate:copper,3,i+5,true);
    lamp(.039*i,s*.138);
  }
  // A two-car tram passes the market hall on twin rails.
  for(const s of sides)for(let j=-17;j<=17;j++){
    const x=j*.01,z=.12+s*.003;
    beam(x,z,height(x,z)+.001,x+.01,z,height(x+.01,z)+.001,.001,slate);
  }
  for(const x of [-.081,-.038]){
    const z=.12,y=height(x,z);
    box(x,z,y,.041,.011,.012,0xa42527);
    box(x,z,y+.006,.042,.012,.006,glass);
    box(x,z,y+.012,.042,.012,.002,ivory);
    for(let j=-3;j<=3;j++)box(x+j*.0065,z,y+.006,.001,.0122,.006,ivory);
    beam(x-.009,z,y+.014,x,z,y+.021,.001,glass);
    beam(x,z,y+.021,x+.009,z,y+.014,.001,glass);
  }
  crowd(.062,.105,26,.065,.006);
}

function sighisoara({put,height,box,house,lime,crowd}){
  // The covered scholars' stair climbs to the church, above the paired
  // defence turrets of the Saxon guilds.
  for(let j=-11;j<=11;j++){
    const x=.016*j,z=-.191+.012*cos(j*.45),y=height(x,z);
    box(x,z,y-.019,.017,.011,.048,0xc9a17c);
    box(x,z,y+.029,.017,.014,.003,red);
    if(j%8===0){
      box(x,z,y-.012,.029,.028,.071,0xe4bb8f,0,'house');
      put('roof',0x983c27,x,y+.074,z,.027,.033,.027,PI/4);
    } else if (j%2)lime(x,z+.019,j+13);
  }
  house(-.075,-.221,0,.092,.033,.043,0xe7daba,red,2,4);
  for(let j=0;j<13;j++){
    const x=-.075,z=-.128-j*.006,y=height(x,z);
    box(x,z,y-.001,.015,.0065,.015,0x653921);
    put('roof',0x743922,x,y+.017,z,.013,.006,.006,PI/4);
  }
  crowd(.057,.097,14,.035,.012);
}
export function titanoHeight(x,z,y,level){
  // The walled ridge bends around the ridge-top footpath, below three
  // separate peaks. Keep the central piazza level for the old town hall.
  const ridge=z+.271+.12*x+.054*cos(x*12);
  const crest=.093+.023*cos(20*x)-.033*x;
  const mass=Math.max(0,1-ridge*ridge/.046)*Math.max(0,1-(x/.59)**4);
  const apron=Math.min(1,Math.max(0,(Math.hypot(x,z)-.162)/.18));
  return level+apron*apron*(3-2*apron)*(.27*y+mass*crest);
}

function sanMarino({height,lime,box,house,shaft,lamp,put,crowd}){
  // Guaita, Cesta and Montale rise in succession above the square.
  for(let i=-1;i<=1;i++){
    const x=i===0?-.061:i*.298,z=-.271-.12*x-.054*cos(x*12),y=height(x,z);
    const wall=0xc1a07d;
    if(i===-1) for(const s of sides) {
      box(x+s*.038,z,y-.053,.014,.068,.085,wall);
      box(x,z+s*.033,y-.054,.086,.013,.081,wall);
      for(let j=-3;j<=3;j++)box(x+.012*j,z+s*.033,y+.027,.008,.012,.006,wall);
    }
    const top=y+.058-.009*i;
    box(x,z,y-.042,.031,.032,top-y+.042,stone);
    for(const s of sides)for(let k=0;k<2;k++) {
      box(x+s*.007,z+.016,top-.016-.019*k,.003,.001,.007,glass);
      box(x+.0155*s,z,top-.016-.019*k,.001,.003,.007,glass);
    }
    box(x,z,top,.037,.038,.006,ivory);
    for(const s of sides)for(let j=-1;j<=1;j++){
      box(x+.015*j,z+.017*s,top+.006,.009,.007,.006,stone);
      box(x+.018*s,z+.015*j,top+.006,.007,.009,.006,stone);
    }
    if(i<1)put('roof',red,x,top+.012,z,.022,.014,.022,PI/4);
    shaft(x,z,top+.01,.0008,.033,slate);
    for(let k=0;k<2;k++)box(x+.008,z,top+.035+.004*k,.016,.001,.004,k?ivory:0x6ac3ee);
    lamp(x,z+.054);
  }
  for(let i=-22;i<=22;i++) {
    const x=i*.021,z=-.271-.12*x-.054*cos(x*12);
    if(abs(x+.061)>.016 && abs(abs(x)-.298)>.04){
      const y=height(x,z);
      box(x,z,y-.018,.023,.016,.035,0xc8ab89);
      box(x,z,y+.017,.015,.014,.004,stone);
    }
    if(i%2)lime(x,z+.071,i+22,1.35);
    for(const s of sides)lime(x,z+s*(.106+.011*cos(i)),i+23,1.55);
  }
  for(const s of sides)for(let j=-2;j<=2;j++){
    const x=.15*s,z=j*.04,y=height(x,z);
    house(x,z,-s*PI/2,.039,.032,.038+.007*sin(j*3),j%2?stone:0xd2b790,0x8c4631,3,j+3);
    lamp(x-.025*s,z);
  }
  crowd(.048,.086,25,.048,.018);
}

function minsk(kit){
  const {height,box,house,lamp,lime,put,crowd}=kit;
  monastery(kit,-.187,-.112,true);
  for(const side of sides)for(let i=0;i<7;i++){
    const x=side*(.124+.011*sin(i)),z=i*.024-.058;
    if(i%2===0)lime(x,z,i+1,1.22);
    else {lamp(x,z);market(kit,x+.015*side,z,i,.5*PI);}
  }
  for(let i=0;i<38;i++){
    const x=i*.022-.407,z=-.285+.077*sin(7*x)+.08;
    if(abs(x-.043)<.027)continue;
    if(i%3===1)lamp(x,z);
    else lime(x,z,i,1.04+.44*sin(8*i));
  }
  for(let j=-7;j<=7;j++){
    const x=j*.047,z=-.468+.022*cos(x*14);
    house(x,z,0,.046,.042,.029+.01*cos(3*j),[0xc78e69,0xebcb78,0xd5d6c9,0x9db6ad][(j+8)%4],j%3?red:slate,2,j+7);
    if(j%2)lime(x,z+.034,j+7);
    lamp(x,z+.043);
  }
  const x=.043;
  for(let j=-15;j<=15;j++) {
    const z=-.261+j*.006,top=.017+.012*cos(j*PI/30);
    box(x,z,top-.006,.021,.0065,.006,stone);
    for(const s of sides)box(x+s*.01,z,top,.001,.007,.005,slate);
    if(j%6===0)put('turret',stone,x,top-.014,z,.01,.033,.004);
  }
  crowd(-.041,.077,22,.043,.011);
}
export const marketStreets={minsk,chisinau_park:cathedralPark,nicosia_walls:ledra,san_marino:sanMarino,warsaw_castle:warsaw,bern_old_town:bern,lviv_rynok:lviv,sighisoara};

// Canvas in alternating sections, baskets on the counter and a low
// timber valance. The counters and visitors face onto the lane.
function market({height,box,put,crowd},x,z,i,a){
  const c=cos(a),s=sin(a),y=height(x,z);
  const part=(u,v,h,w,d,t,mat)=>box(x+u*c+v*s,z-u*s+v*c,y+h,w,d,t,mat,a);
  const dye=[0x9f3f28,0x356459,0xb67925,0x496987][i%4];
  part(0,0,-.002,.025,.012,.007,0x794933);
  for(const side of sides)part(.011*side,-.004,.004,.001,.002,.011,0x693c23);
  for(let k=-3;k<=3;k++){
    const u=k*.004;
    part(u,0,.015,.0041,.017,.0015,k%2?dye:ivory);
    part(u,.008,.012,.004,.001,.003,k%2?dye:ivory);
    put('crown',k%3?0xe2b43f:0xbd3c25,x+c*u,y+.006,z-s*u,.002,.0025,.004);
  }
  crowd(x+s*.011,z+c*.011,4,.005,.006);
}

// Porticoes and copper lanterns mark the skyline beyond the market.
// In Minsk two belfries flank the facade, in Lviv a drum and round dome
// rise behind a broken pediment.
function monastery({height,box,put,shaft,lamp},x,z,twin){
  const y=height(x,z), wall=twin?0xfff8e6:0xe7b774;
  box(x,z,y-.02,.069,.116,.073,wall);
  put('mansard',copper,x,y+.061,z,.048,.019,.082,PI/4);
  for(let i=-3;i<=3;i++){
    const u=x+.009*i;
    box(u,z+.059,y+.009,.004,.004,.026,glass);
    shaft(u+.004,z+.063,y-.002,.0017,.049,ivory);
    if(i===0)box(x,z+.063,y,.008,.002,.019,glass);
    box(u,z+.059,y+.048,.009,.009,.024-.005*abs(i),ivory);
  }
  for(let j=0;j<3;j++)box(x,z+.061,y+.041+j*.003,.075-j*.003,.014,.002,j===1?stone:ivory);
  for(const side of sides) {
    lamp(x+side*.038,z+.071);
    for(let k=-3;k<=3;k++){
      box(x+.035*side,z+.014*k,y+.013,.002,.008,.031,glass);
      box(x+.036*side,z+.014*k+.006,y,.003,.003,.053,ivory);
    }
    if(!twin)continue;
    const u=x+side*.03,v=z+.046;
    box(u,v,y+.037,.021,.024,.057,wall);
    box(u,v+.012,y+.067,.007,.002,.019,glass);
    for(const j of [.056,.089])box(u,v,y+j,.024,.027,.004,ivory);
    put('roof',copper,u,y+.1,v,.018,.018,.019,PI/4);
    shaft(u,v,y+.108,.002,.018,copper);
    box(u,v,y+.121,.012,.001,.001,ivory);
  }
  if(twin)return;
  shaft(x,z,y+.048,.034,.047,wall);
  for(let j=0;j<12;j++){
    const a=PI*j/6;
    box(x+.033*sin(a),z+.033*cos(a),y+.072,.008,.002,.019,glass,a);
  }
  shaft(x,z,y+.094,.036,.004,ivory);
  put('bazaarDome',copper,x,y+.098,z,.035,.035,.035);
  shaft(x,z,y+.129,.006,.014,ivory);
  put('pine',copper,x,y+.152,z,.008,.022,.008);
}

// The ceremonial boulevard borders the Cathedral Park. Behind it the
// government building is distinguished by a long, screened colonnade.
function cathedralPark({height,box,lamp,lime,crowd}){
  const z=-.272,y=height(0,z);
  box(0,z,y-.016,.278,.064,.076,0xeee3ca,0,'block');
  for(let k=-12;k<=12;k++) {
    const x=k*.011;
    box(x,z+.034,y,.005,.009,.058,ivory);
    if(k%2===0)lamp(x,z+.056);
  }
  box(0,z,y+.059,.282,.074,.004,ivory);
  box(0,z,y+.063,.215,.052,.009,slate);
  for(const s of sides)for(let i=-5;i<=5;i++){
    const x=s*(.103+.012*cos(i*7)),v=.031*i;
    if(abs(i)>2 || s<0)lime(x,v,i+8,1.55);
    if(i%2)lamp(x-.012*s,v);
  }
  crowd(.014,.127,18,.057,.012);
}

// Narrow shops around the dry moat leave the eleven bastions exposed.
function ledra(kit){
  const {height,box,lamp,lime,put,crowd}=kit;
  const sector=2*PI/11, gates=[0,4,8];
  const polar=(a,r)=>[r*sin(a),r*cos(a)];
  // The old ditch is now a park. A pale running path crosses the gate
  // causeways, with a low retaining wall at the counterscarp. Alternate
  // the tile heights slightly at the mitres to avoid coplanar faces.
  const segment=sector/6;
  for(let i=0;i<66;i++){
    const a=i*segment, axis=gates.includes(i/6);
    const strip=(r,d,y,h,c)=>box(...polar(a,r),y-h+.00005*(i%2),
      2*(r+d/2)*Math.tan(segment/2)+.0001,d,h,c,a);
    strip(.161,.031,.0126,.004,[0x8d9f5b,0x899b58,0x90a25e][Math.floor(i/6)%3]);
    strip(.158,.0055,.01291,.001,0xe4d1a1);
    if(axis)continue;
    if(!gates.some(g=>abs(i-6*g)===1||i===65)){
      strip(.177,.004,.0138,.006,0xba976f);
      strip(.177,.005,.0144,.001,0xf2dfae);
    }
    if(i%3===0)lamp(...polar(a,.166),.01266);
    if(i%6===1||i%6===4)lime(...polar(a,.17),i,.46+.13*sin(i*57));
    if(i%6===2||i%6===3) {
      const [x,z]=polar(a,.17);
      put('crown',i%2?0x637c2d:0x425e39,x,.014,z,.008,.0038,.004,a);
    }
    if(i%6===5) {
      const [x,z]=polar(a,.163);
      box(x,z,.0126,.011,.003,.002,0x986039,a);
      box(...polar(a,.1645),.014,.011,.001,.003,0x71452e,a);
    }
  }
  for(const j of gates){
    const a=j*sector;
    // A level span across the ditch, then a ramp to street grade.
    box(...polar(a,.163),.009,.018,.029,.0044,0xf1d9a5,a);
    for(const s of sides){
      const [x,z]=polar(a,.163);
      box(x+s*.01*cos(a),z-s*.01*sin(a),.009,.002,.03,.006,0xe4c692,a);
      lamp(x+s*.01*cos(a),z-s*.01*sin(a),.015);
    }
    for(let k=0;k<12;k++){
      const r=.1775+.011*k;
      const h=t=>Math.max(height(...polar(a,t))+.00045,.0134-(t-.1775)*.25);
      const lo=h(r),hi=h(r+.011);
      put('terrace',0xe9d1a1,(r+.0055)*sin(a),(lo+hi)*.5-.001,
        (r+.0055)*cos(a),Math.hypot(.011,hi-lo)+.0001,.002,.018,a-PI/2,Math.atan2(hi-lo,.011));
    }
    crowd(...polar(a,.204),j===0?13:6,.008,.009);
  }
  // Rows of tiled houses step back from the moat. Lot widths increase
  // gradually into the newer blocks. Long streets break through at the
  // three gate axes, with a second row turned into the side streets.
  const plaster=[0xe2c397,0xf9dfae,0xfff1d0,0xe7b385,0xf6e9d7,0xdfad8e];
  const clay=[0xb6553b,0xb97154,0x9b4532,0xc75f42,0xb25d3a];
  function shop(x,z,a,w,d,h,i,near){
    const c=cos(a),s=sin(a),y=height(x,z);
    const part=(u,v,b,p,q,t,col,kind)=>box(x+u*c+v*s,z-u*s+v*c,y+b,p,q,t,col,a,kind);
    const roof=clay[(i*11)%5],wall=plaster[(i*13)%6];
    part(0,0,-.0025,w,d,h+.0025,wall);
    if(i%6===0){
      part(0,0,h,w+.0007,d+.0006,.0011,ivory);
      part(.001,0,h+.001,w*.6,d*.59,.0019,stone);
    } else {
      part(0,0,h,w*.54,d,w*.135,wall);
      if(near)part(0,0,h+w*.135,w*.24,d,w*.072,wall);
      for(const t of sides)put('tiles',roof,x+c*w*.246*t,y+h+w*.134,z-s*w*.246*t,
        w*.61,.00095,d+.001,a,-t*.48);
    }
    // Two runs of windows, including the rear elevation facing the city.
    const lit=i%4===0;
    for(const t of sides)part(t*w*.23,0,h*.49,w*.18,d+.0006,h*.34,
      lit&&t>0?0xffd093:glass,lit&&t>0?'streetlight':'terrace');
    if(near||i%3===0) {
      part(0,0,.0002,w*.2,d+.0008,h*.43,0x5d4032);
      if(i%3===1) {
        part(0,d/2,h*.41,w*.78,d*.32,h*.51,0x905938);
        part(0,d*.65,h*.5,w*.61,.0008,h*.32,glass);
        part(0,d*.58,h*.92,w*.88,d*.3,.0008,roof);
      } else part(0,0,h*.54,w+.0005,d*.41,h*.3,glass);
    }
    if(i%7===1)part(0,-d*.26,h,.0018,.002,w*.45,wall);
  }
  for(let row=0;row<3;row++){
    const step=.0088+row*.00135,depth=.0093+row*.0012;
    const n=26+row*3;
    for(let k=0;k<n;k++){
      const i=k+row*29, a=(k+.33*row)*2*PI/n;
      const r=.214+row*.036+.006*sin(i*83);
      const [x,z]=polar(a,r);
      const angle=a+.18*sin(i*14), c=cos(angle),s=sin(angle);
      const count=3+i%3;
      for(let j=0;j<count;j++){
        const u=step*(j-(count-1)*.5);
        const v=.0011*sin(j*18);
        const dx=x+c*u+s*v,dz=z-s*u+c*v;
        const corner=j===count-1&&i%3===0;
        if(gates.some(g=>cos(g*sector)*dz+sin(g*sector)*dx>0&&
          abs(dx*cos(g*sector)-dz*sin(g*sector))<.018))continue;
        const h=.006+.0013*row+.00145*(1+cos(i*57+j*41));
        shop(dx,dz,angle+PI+(corner?PI*.5:0),corner?depth:step-.00065,
          corner?step-.00065:depth,h,i*5+j,row===0);
      }
      const [u,v]=polar(a,r-.014);
      if(row===0&&k%4===1){
        // Produce stalls with striped canvas, set into the arcades.
        const h=height(u,v),color=i%2?0x2b7367:0xba6136;
        box(u,v,h,.012,.006,.0035,0x755039,a);
        for(const t of sides)box(u+t*.005*cos(a),v-t*.005*sin(a),h,.0006,.0008,.0075,0x643f29,a);
        for(let j=-2;j<=2;j++)box(u+j*.0027*cos(a),v-j*.0027*sin(a),h+.0075,
          .00273,.0076,.00095,j%2?ivory:color,a);
      }
      if(gates.some(g=>cos(a-g*sector)>.995))continue;
      if((k+row)%4===0)lamp(u,v);
      if(i%2)lime(...polar(a+.093,r),i,.47+.07*row);
      else if(row===1)put('pine',0x3c5e30,u,height(u,v)+.0075,v,.002,.016,.002);
    }
  }
}

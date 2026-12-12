// Historic squares connect the large foreground monuments to the finer
// scale of the mapped streets. Each plan reserves its own sight lines.
const { abs, sin, cos, PI }=Math;
const ivory=0xfff3d9, glass=0x344453, stone=0xccb188, copper=0x40766e;
const red=0xac4536, slate=0x596067, sides=[-1,1];
export function reservedQuarter(key,x,z){
  switch(key){
    case 'san_marino':return abs(x)<.48 && z<.14 && z>-.52;
    case 'minsk':return abs(x)<.38 && z<-.382 && z>-.548;
    case 'warsaw_castle':return x>.098 && x<.32 && z>-.254 && z<.114;
    case 'bern_old_town':return abs(x)<.15 && z>-.16 && z<.18 || x>.083&&x<.194&&z>-.098&&z<.056 || abs(z-.076)<.019 && x<-.13 && x>-.388;
    case 'lviv_rynok':return abs(x)<.227 && abs(z)<.202;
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

function lviv({height,house,box,beam,lamp,crowd}){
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

function minsk({height,box,house,lamp,lime,put,crowd}){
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
export const marketStreets={minsk,san_marino:sanMarino,warsaw_castle:warsaw,bern_old_town:bern,lviv_rynok:lviv,sighisoara};

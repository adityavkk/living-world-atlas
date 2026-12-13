import { parisCorners } from './landmark-paris-corners.js';
import { cuts, avenue, crossStreet, etoileCenter } from './landmark-paris-quarters.js';

// Keep the scale cues in the public gardens consistent with the tower.
// Visitors are around two millimetres in world space, in groups and
// queues rather than scattered independently over the lawn.
export function champDeMars(street) {
  const {put, height, density, random} = street;
  parisCorners(street,cuts,avenue,crossStreet);
  etoile(put,height);
  const coats=[0x6f937f,0x983823,0x303341,0xd6b99d,0x495478,0x92999c,0x36465c,0x983b3d];
  const leaves=[0x415c2d,0x556f2d,0x708033,0x34502b,0x6f7733,0x435f37,0x7e8749];
  const pick=list=>list[Math.floor(random()*list.length)];
  function visitor(x,z) {
    const y=height(x,z), size=0.89+random()*.27;
    put('terrace',0x333244,x,y+.00048*size,z,.00047,.001*size,.0004);
    put('terrace',pick(coats),x,y+.00131*size,z,.00068,.00092*size,.00049,random()*3);
    put('crown',random()>.5?0x563f2d:0xab7d52,x,y+.00198*size,z,.00028,.0003,.00028);
  }
  for(let i=0;i<86*density;i++){
    const u=(random()-.5)*.199,v=(random()-.5)*.21;
    if (Math.abs(Math.abs(u)-.056)<.023 && Math.abs(Math.abs(v)-.056)<.024) continue;
    for(let j=0;j<1+random()*4;j++) visitor(u+j*.00185,v+.004*random());
  }
  for(const side of [-1,1]){
    for(let i=0;i<26*density;i++) visitor(side*(.038+random()*.0018),.022+i*.00176);
    for(let i=0;i<15;i++){
      const z=(i-7)*.0125;
      put('terrace',0x463b30,side*.092,height(side*.092,z)+.0017,z,.00057,.0035,.00057);
      put('terrace',0x625445,side*.092,height(side*.092,z)+.003,z,.00049,.0005,.0126);
    }
    // Pollarded trees frame the gravel esplanade and leave the diagonal
    // paths and central lawn open. More mature crowns at the park edge.
    for(let j=0;j<5;j++) for(let i=-9;i<=22;i++){
      const z=i*.019+.006*random();
      const x=side*(.103+j*.019+.006*random());
      if(j===2 || (Math.abs(z)<.014) || (z<-.107 && side<0) || Math.abs(z-.157)<.008) continue;
      if(density<.7 && (j===1 || j===4))continue;
      const y=height(x,z), h=(.015+.012*random())*(j<2?.8:1);
      put('trunk',0x65513c,x,y+h*.31,z,.0015,h*.71,.0015);
      put('crown',pick(leaves),x,y+h*.91,z,.010+random()*.005,h*.58,.011+random()*.004);
      if (i%3===0&&j===0) {
        const u=x-side*.009;
        put('terrace',0x777465,u,y+.0007,z,.002,.0014,.008);
        for(let k=0;k<3;k++)visitor(u-side*.003,z+.003*k);
      }
    }
  }
  // A fountain cascade leading to the twin curved wings across the Seine.
  for(let i=0;i<4;i++){
    const z=-.491-.035*i;
    put('terrace',0xccbba4,0,height(0,z)+.002,z,.071,.006,.038);
    put('terrace',0x4c939b,0,height(0,z)+.005,z,.063,.0012,.031);
    for (const s of [-1,1]) {
      put('turret',0xcde6db,s*.021,height(0,z)+.009,z,.0017,.009,.0017);
    }
  }
  chaillot(put,height,density);
  // A single narrow stone belfry beyond Chaillot. Keep the gold dome
  // of the Invalides distinct on the other bank of the river.
  const x=-.105,z=-1.09,y=height(x,z);
  put('block',0xd9bf97,x,y+.03,z,.04,.072,.036);
  put('terrace',0xffdfb6,x,y+.065,z,.044,.004,.04);
  put('house',0x927f6b,x,y+.079,z,.025,.025,.025);
  for(const s of [-1,1])for(const t of [-1,1]){
    put('terrace',0xeacfa7,x+s*.012,y+.079,z+t*.012,.003,.025,.003);
    put('pine',0x445463,x+s*.012,y+.097,z+t*.012,.004,.014,.004);
  }
  put('terrace',0xffe1b7,x,y+.091,z,.029,.002,.029);
  put('pine',0x374656,x,y+.123,z,.021,.066,.021);
  put('turret',0x947643,x,y+.156,z,.001,.012,.001);
}

// Recess the glazing behind the limestone piers. The shorter inner arc
// controls the spacing of the colonnade and its continuous roof terrace.
function chaillot(put,height,density) {
  const stone=0xd6be98,cream=0xf2ddba;
  const grade=height(0,-.66);
  for(let i=0;i<5;i++){
    put('terrace',i%2?0xd3bd9a:0xe0caa9,0,grade-.004+i*.0009,-.613-i*.004,.101,.009,.005);
  }
  put('terrace',stone,0,grade-.002,-.652,.104,.012,.043);
  // Plinths with paired bronze figures frame the open terrace.
  for(const side of [-1,1]){
    const x=side*.043;
    put('terrace',cream,x,grade+.006,-.633,.009,.008,.01);
    put('terrace',0x31544d,x,grade+.014,-.633,.0035,.009,.003);
    put('crown',0x476a5f,x,grade+.02,-.633,.0017,.002,.0017);
    put('terrace',0x476a5f,x+side*.002,grade+.017,-.633,.007,.0015,.002,0,side*.52);
  }
  for(const side of [-1,1])for(let i=0;i<=10;i++){
    const a=side*i*.084,c=Math.cos(a),s=Math.sin(a);
    const x=side*.061+.222*s,z=-.66+.222*(1-c);
    const end=i===0 || i===10;
    const top=grade+(i===0?.059:i===10?.048:.038);
    const base=height(x,z)-.008;
    const part=(color,u,v,y,w,h,d,kind='terrace')=>
      put(kind,color,x+u*c-v*s,y,z+v*c+u*s,w,h,d,-a);
    part(stone,0,-.004,(base+top)/2,.021,top-base,.033);
    part(0x52565a,0,.013,(grade+top)/2,.017,top-grade-.009,.003,'block');
    part(cream,0,.018,grade+.002,.018,.004,.012);
    part(stone,0,.018,top-.005,.018,.007,.012);
    part(cream,0,0,top,.021,.003,.048);
    part(0x8d9492,0,-.002,top+.002,.021,.002,.037);
    for(const u of [-.006,0,.006]){
      part(cream,u,.019,(grade+top)/2,.0021,top-grade-.003,.007);
    }
    if(end){
      part(stone,0,0,top+.004,.019,.005,.034);
      part(cream,0,0,top+.007,.021,.002,.036);
      part(0x916644,0,.024,top-.005,.012,.002,.001);
      for(const t of [-1,1])part(stone,t*.009,.018,(base+top)/2,.003,top-base,.012);
    } else if(density>.7 && i%3===0){
      part(0x6a868c,0,0,top+.004,.014,.003,.017);
      part(0xb6cccb,0,0,top+.006,.012,.001,.015);
    }
  }
}

// Beyond Chaillot the avenue meets a broad roundabout at the Arc.
// Keep radial paths open and carry the allées to the edge of the view.
function etoile(put,height) {
  const {PI,sin,cos}=Math;
  const {x,z}=etoileCenter, base=height(x,z);
  const stone=0xd8be94,pale=0xffedca,bronze=0x555544;
  // The star of avenues needs a paved carriageway all the way to
  // the roundabout, including on slopes beyond the ground shader.
  for(let i=0;i<12;i++) {
    const a=i*PI/6, c=cos(a), s=sin(a);
    for(let j=0;j<7;j++) {
      const r=.107+.022*j, u=x+r*c, v=z+r*s;
      const y=height(u,v)+.003;
      put('terrace',0xbeb19d,u,y-.003,v,.024,.006,.033,-a);
      put('terrace',0x52555a,u,y+.0004,v,.024,.0016,.023,-a);
      put('terrace',pale,u,y+.0014,v,.009,.0005,.00055,-a);
      if(j===2||j===5) {
        const k=(j===2?1:-1)*.012;
        put('turret',bronze,u-s*k,y+.006,v+c*k,.00056,.012,.00056);
        put('streetlight',0xffd58f,u-s*k,y+.012,v+c*k,.0017,.0018,.0017);
      }
    }
  }
  put('turret',0x676965,x,base-.004,z,.116,.015,.116);
  put('turret',stone,x,base+.002,z,.092,.004,.092);
  const slab=(u,v,y,w,d,h,c)=>put('terrace',c,x+u,base+y+h/2,z+v,w,h,d);
  for(const s of [-1,1])for(const t of [-1,1]){
    slab(s*.025,t*.014,.003,.021,.019,.055,stone);
    slab(s*.025,t*.014,.005,.023,.021,.006,bronze);
    slab(s*.025,t*.014,.035,.023,.021,.002,pale);
    // Deep voussoirs and projecting reliefs on all four piers.
    for(let j=0;j<13;j++){
      const progress=(j+.5)/13, w=.0145*(1-Math.sqrt(1-progress*progress));
      slab(s*(.0146-w/2),t*.014,.039+.00115*j,w+.00035,.019,.0013,stone);
    }
    for(const i of [-1,1]){
      slab(s*.025+i*.0094,t*.024,.012,.0012,.0012,.022,pale);
      slab(s*.025+i*.004,t*.024,.014,.004,.0017,.012,0xbca177);
      put('crown',0xe1c6a0,x+s*.025+i*.0038,base+.022,z+.025*t,.003,.006,.002);
      put('crown',pale,x+s*.025+i*.0038,base+.029,z+.025*t,.0018,.002,.0018);
    }
    for(let i=0;i<8;i++) {
      const a=(i+.5)*PI/16;
      put('terrace',i%2?0xffe5b7:0xe8c898,x+s*.016*cos(a),base+.039+.016*sin(a),
        z+.0239*t,.003,.003,.0018,0,s*a);
    }
    // Recess the light into the pedestal instead of standing it in
    // the pedestrian opening.
    slab(s*.025,t*.0245,.006,.009,.002,.002,bronze);
    put('streetlight',0xffd18b,x+.025*s,base+.007,z+.0255*t,.008,.001,.0005);
  }
  slab(0,0,.054,.071,.047,.012,stone);
  slab(0,0,.066,.076,.052,.003,pale);
  slab(0,0,.069,.071,.048,.009,stone);
  slab(0,0,.078,.074,.05,.002,pale);
  // Recessed public terrace, stair heads, rail and viewing groups.
  slab(0,0,.08,.07,.045,.001,0xb3a896);
  for(const side of [-1,1]){
    slab(0,side*.023,.08,.073,.002,.003,pale);
    slab(side*.035,0,.08,.002,.047,.003,pale);
    slab(0,side*.021,.084,.067,.0005,.0005,bronze);
    slab(side*.033,0,.084,.0005,.042,.0005,bronze);
    for(let j=-5;j<=5;j++)slab(j*.0066,side*.021,.081,.0005,.0005,.0035,bronze);
    for(let j=-2;j<=2;j++)slab(side*.033,j*.007,.081,.0005,.0005,.0035,bronze);
    slab(side*.02,0,.081,.01,.009,.0026,stone);
    slab(side*.02,0,.0836,.011,.01,.001,0x837669);
    for(let j=0;j<9;j++) {
      const u=.027*sin(33*j+side), v=side*(.016+.002*cos(j*2));
      slab(u,v,.081,.00086,.00086,.0022,j%3?0x324251:0xa34e3e);
    }
  }
  for(const t of [-1,1]){
    slab(0,t*.024,.057,.071,.001,.004,0x9e805b);
    slab(0,t*.024,.062,.073,.002,.002,pale);
    for(let j=-8;j<=8;j++) {
      slab(.004*j,t*.025,.057,.002,.001,.003,stone);
      slab(.004*j,t*.024,.07,.0008,.001,.006,pale);
    }
  }
  for(let i=0;i<48;i++){
    const a=i*PI/24;
    put('turret',bronze,x+.069*cos(a),base+.006,z+.069*sin(a),.00065,.004,.00065);
  }
  for(let i=0;i<12;i++){
    const a=i*PI/6;
    for(const side of [-1,1]) for(let j=0;j<6;j++){
      const r=.115+j*.025,u=x+r*cos(a)-side*.016*sin(a),v=z+r*sin(a)+side*.016*cos(a);
      const y=height(u,v);
      put('trunk',0x604638,u,y+.01,v,.002,.024,.002);
      put('crown',j%3===0?0x62843b:0x416036,u,y+.021,v,.009,.013,.01);
    }
    const u=x+.101*cos(a),v=z+.101*sin(a);
    put('terrace',i%3?0x364456:0xcf5242,u,base+.009,v,.005,.003,.01,-a);
    put('terrace',0xadaeaa,u,base+.011,v,.004,.0015,.005,-a);
  }
}

import { MathUtils } from 'three';
const {cos,sin,abs,hypot,min,max}=Math;
const {lerp,smoothstep}=MathUtils;

const canal=x=>-.21+.056*cos(12*x+.4);
export function oldQuayGround(id,x,z,waves,y,water) {
  if(id==='venice_campanile'){
    const boundary=.071-z+.019*sin(18*x)*smoothstep(abs(x),.14,.25);
    const side=abs(abs(x+.024*sin(15*z))-.251)-.017;
    const edge=min(boundary,side,abs(z-canal(x))-.024);
    const shore=max(edge,z-.55-.04*sin(x*15));
    return lerp(water-.017,.012,smoothstep(shore,-.007,.006));
  }
  if(id==='varanasi_ghats'){
    const bank=.075-z+.035*sin(x*13)*smoothstep(abs(x),.12,.47);
    const inland=.012+.04*smoothstep(bank,.012,.094)+.27*y;
    return lerp(water-.025,inland,smoothstep(max(bank,z-.701-.05*waves),-.013,.012));
  }
  if(id==='narikala'){
    const corner=smoothstep(abs(x),.122,.47);
    const offset=.12*corner*sin(x*7);
    const edge=abs(z-.106-offset)-.032-.015*corner;
    const ridge=smoothstep(-z,.032,.205)*(1.-smoothstep(-z,.31,.74));
    const slope=.072*ridge*(.86+.18*waves)+smoothstep(hypot(x,z),.24,.69)*y;
    return lerp(water-.02,.012+slope,smoothstep(edge,-.007,.007));
  }
}

// Tie each frontage to its quay, leaving individual passages to the second
// row. Keep the reference facade aligned when the river turns.
export function oldQuayStreets(id,{put,height,random,density,seaLevel}) {
  const lagoon=id==='venice_campanile', ghat=id==='varanasi_ghats';
  const walls=lagoon?[0xc16c57,0xead2b3,0xf3debd,0xc89578,0xd1985f]:
    ghat?[0xebb360,0xd87742,0xefdcca,0xc48b76,0xf2c465]:[0xd6b892,0xb6ccd0,0xf2dbc0,0xeca98b];
  const stone=0xf3e7ce, iron=0x343d4a, wood=0x784235;
  const pick=l=>l[Math.floor(random()*l.length)];
  for(const side of [-1,1]) for(let i=0;i<8;i++){
    const x=side*(.144+i*.043);
    const edge=lagoon?.071+.019*sin(18*x)*smoothstep(abs(x),.14,.25):
      ghat?.075+.035*sin(x*13)*smoothstep(abs(x),.12,.47):
      .074+.12*sin(7*x)*smoothstep(abs(x),.122,.47);
    for(let lane=0;lane<3;lane++) {
      const z=edge-.047-lane*.063;
      if(lagoon && (abs(x)<.288 && abs(x)>.195 || abs(z-canal(x))<.058))continue;
      const floor=height(x,z);
      if(floor<seaLevel+.003)continue;
      const h=(ghat?.069:lagoon?.049:.038)+.027*random()-.009*lane;
      const wall=pick(walls);
      const w=.042-random()*.004, d=.047;
      const y=floor+h;
      put('block',wall,x,(y-.015)/2,z,w,y+.015,d);
      put('terrace',stone,x,y,z,w+.002,.003,d+.002);
      if(!ghat) {
        const roof=lagoon?pick([0x934c32,0x9f5738,0xab613d]):pick([0x697975,0xad6344,0x875846]);
        for(const s of [-1,1])put('tiles',roof,x+.011*s,y+.005,z,.024,.002,.05,0,-s*.44);
        put('terrace',roof,x,y+.003,z,.021,.007,d);
        put('terrace',wall,x+.008,y+.01,z-.009,.004,.012,.004);
      }else if(random()>.3){
        put('house',wall,x,y+.007,z,w*.58,.012,d*.64);
        put('terrace',stone,x,y+.014,z,w*.61,.001,d*.68);
      }
      if(lane>0)continue;
      const front=z+d/2;
      const color=lagoon?0x306452:ghat?pick([0xba4331,0xe1aa33,0xa32630]):pick([0x4c8085,0x86a47c,0xa26557]);
      for(const level of [y-.023,y-.043]){
        put('terrace',stone,x,level,front,w,.002,.008);
        put('terrace',color,x,level+.005,front+.004,w,.001,.001);
        for(let j=-2;j<=2;j++) {
          put('terrace',color,x+j*.007,level+.003,front+.004,.0009,.006,.001);
          if(lagoon)put('terrace',stone,x+j*.007,level+.009,front+.001,.001,.017,.002);
        }
      }
      if(ghat){
        for(let j=0;j<11;j++)put('terrace',j%3?0xd39c65:0xc48349,x,.012+j*.003,edge-j*.0024,.043,.003,.0027);
        if(i%3===0){
          for(let k=0;k<6;k++)put('turret',0xcd6433,x,y+.015+k*.006,z,.013-k*.0018,.007,.013-k*.0018);
          put('streetlight',0xffcb61,x,y+.055,z,.003,.004,.003);
        }
      } else {
        put('terrace',0xb3a386,x,.005,edge-.011,.043,.015,.022);
        for(const s of [-1,1])put('trunk',wood,x+s*.013,.008,edge+.003,.002,.027,.002);
      }
    }
  }
  if(lagoon){
    // Twin banks along the rio behind San Marco, punctuated by footbridges.
    for(let j=-9;j<=9;j++){
      const x=.044*j,mid=canal(x);
      if(Math.abs(Math.abs(x)-.25)<.046)continue;
      for(const s of [-1,1]){
        const z=mid+s*.064;
        if(z>-.135 && abs(x)<.15)continue;
        const h=.041+.039*random();
        put('block',pick(walls),x,h/2,z,.043,h,.049);
        put('roof',0x9e5536,x,h+.005,z,.031,.014,.035,Math.PI/4);
      }
      if(j%4===0)for(let i=-5;i<=5;i++){
        const y=.021-i*i*.00034;
        put('terrace',stone,x,y,mid+.007*i,.016,.003,.0073);
        for(const k of [-1,1])put('terrace',0xdfc3a1,x+.007*k,y+.003,mid+.007*i,.002,.005,.0073);
      }
    }
  }
  if(id==='narikala'){
    // Complete the bow bridge beyond the circular turntable. A low
    // landing drops to the south-bank path, flanked by warm guide lamps.
    for(let j=0;j<8;j++){
      const z=.14+j*.003;
      const y=.017-j*.00055;
      put('terrace',0xbcb8ad,-.034,y,z,.015,.002,.0033);
      if(j%3===0) for(const side of [-1,1]) {
        put('terrace',iron,-.034+.007*side,y+.003,z,.0009,.007,.001);
        put('streetlight',0xffda89,-.034+.007*side,y+.0065,z,.001,.001,.001);
      }
    }
    for(const z of [.074,.138]) {
      put('quay',0x9e8d7b,-.034,.006,z,.017,.02,.004);
    }
    for(let j=-12;j<=12;j++){
      const x=j*.009;
      put('quay',0xb19371,x,.003,.071,.0092,.018,.005);
      put('terrace',0xe3cbad,x,.012,.071,.0092,.001,.006);
      if(abs(j+4)<2) continue;
      if(j%4===1){
        put('trunk',iron,x,.018,.066,.001,.012,.001);
        put('streetlight',0xffc269,x,.025,.066,.002,.003,.002);
      }
      if(j%3===0) {
        const z=.054+.009*sin(j);
        put('terrace',iron,x,.014,z,.0018,.004,.0018);
        put('turret',pick([0x31746d,0xb55843,0xc79048]),x,.017,z,.0015,.0035,.0015);
        put('crown',0xdca77f,x,.020,z,.0012,.0014,.0012);
      }
    }
    for(let i=0;i<120;i++){
      const x=(random()-.5)*.46,z=-.095-random()*.193;
      if(abs(x)>.11 && z>-.153)continue;
      const y=height(x,z),h=.009+.017*random();
      put('trunk',wood,x,y+h*.39,z,.003,h,.003);
      put('leaves',pick([0x435f28,0x698431,0x61783a,0x788143]),x,y+h,z,h*.69,h*.74,h*.65);
    }
  }
  // Group small craft along the waterfront with a clear channel for traffic.
  for(let j=-5;j<=5;j++){
    if(abs(j)<2 || j%2===0 && density<.6) continue;
    const x=j*.069;
    const z=lagoon?.142+.065*sin(j*5):ghat?.175+.047*sin(4*j):.106+.12*sin(x*7)*smoothstep(abs(x),.122,.47);
    if(height(x,z)>seaLevel+.0001)continue;
    if(id==='narikala'){
      const a=-.7*cos(x*7)*smoothstep(abs(x),.12,.47);
      put('hull',iron,x,seaLevel+.002,z,.021,.004,.005,a);
      put('terrace',0xeee0bf,x,seaLevel+.006,z,.029,.003,.008,a);
      put('terrace',0x3f5b6b,x,seaLevel+.009,z,.023,.004,.007,a);
      put('terrace',j%3?0xeae8da:0xb46038,x,seaLevel+.011,z,.026,.001,.009,a);
      continue;
    }
    put('hull',lagoon?iron:wood,x,seaLevel+.002,z,.022,.0039,.0045);
    put('terrace',ghat?0xdb9f40:0xc35641,x,seaLevel+.006,z,.015,.001,.005);
    put('terrace',wood,x+.002,seaLevel+.006,z+.003,.001,.001,.014,.37);
  }
}

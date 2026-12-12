import { MathUtils } from 'three';
import { streetKit } from './landmark-city-squares.js';

const { smoothstep, lerp } = MathUtils;
const { abs, sin, cos, hypot } = Math;
const concrete=0xb6aba0, ivory=0xf0ebde, navy=0x2b4557, steel=0x759aa8, amber=0xfac470;
const quay=.019;

// Keep the two sides of the Hudson open to the harbour. The toe of
// Manhattan projects into the water between the Hudson and East River.
const shoreline=x=>-.452-.36*abs(x+.066)-.054*smoothstep(x,.24,.44);

export function newYorkHarbor(modelId,level) {
  if(modelId!=='statue_liberty')return null;
  const terrain=(x,z,r,waves)=>{
    const tip=Math.min(shoreline(x)-z,.377-x,x+.435);
    const mainland=Math.max(tip,x-.643-.05*sin(z*7),-x-.64+.04*sin(z*9),-z-1.62);
    const island=1-hypot((x-.015)/.159,(z+.05)/.187);
    const park=lerp(level-.021,.015,smoothstep(island,-.046,.036));
    return Math.max(park,lerp(level-.021,quay+.012*waves*smoothstep(r,.9,1.7),smoothstep(mainland,-.02,.008)));
  };
  function populate({put,height,quality}){
    const kit=streetKit({put,height});
    lowerManhattan(kit,quality);
    harborTraffic(kit,level);
    libertyIsland(kit);
  }
  return {
    district:'harbor',terrain,populate,sea:true,datum:level,water:0x276780,
    tint:(color,x,z)=>color.setHex(hypot(x,z)<.28?0x7b9847:0x839377),
    yaw:.10,tilt:-6,focusY:.166,
    description:'Fort Wood’s eleven points surround the pedestal on Liberty Island. Ferries cross the harbour toward Battery Park and the spire of One World Trade Center.'
  };
}

function lowerManhattan({put,box,shaft,lime,lamp,beam},quality) {
  // Rising tiers from the old commercial waterfront to the glass towers.
  const tones=[0x899ca5,0x537b94,0x9baeb3,0xc6b79f,0x716f73,0xa9846f,0x6c899b];
  function tower(x,z,w,d,h,c,n) {
    const setbacks=n%3, top=quay+h;
    const rise=h/(4+setbacks);
    box(x,z,.006,w,d,top-.006-setbacks*rise,c,0,'block');
    for(let j=1;j<=setbacks;j++){
      const f=1-.16*j;
      box(x,z,top-(setbacks-j+1)*rise,w*f,d*f,rise,c,0,'block');
    }
    box(x,z,top,w*.39,d*.5,.006,0x859098);
    if(n%4===1)shaft(x,z,top,.0009,.026,steel);
    if(h>.126 && quality)for(const s of [-1,1]){
      box(x+s*.423*w,z,quay,.0019,d+.0009,h*.631,concrete);
    }
  }
  for(let i=0;i<16;i++){
    const x=-.399+i*.0498, edge=shoreline(x);
    box(x,edge-.012,.002,.0503,.044,.0167,0x837e77);
    box(x,edge-.008,.0187,.0503,.033,.002,concrete);
    for(let j=0;j<3;j++)lime(x+.014*(j-1),edge-.023,i+j,1.18);
    lamp(x,edge-.005,.021);
    if(i%3===0)box(x,edge+.014,.006,.013,.052,.008,0x8a7866);
    for(let j=0;j<(quality?5:3);j++){
      const z=edge-.079-j*.066, n=i+17*j;
      if(abs(x-.073)<.047 && abs(z+.688)<.072 || abs(x+.231)<.032 && abs(z+.7)<.048)continue;
      const rise=.032+(.033+j*.031)*(.9+.52*sin(n*7.1));
      tower(x,z,.033+.009*cos(n),.039+.011*sin(n),rise,tones[n%tones.length],n);
    }
  }
  // One World Trade Center. The corner facets turn from a square base
  // to a rotated square crown. Four tapered panes share each side.
  const u=.073,v=-.688;
  box(u,v,quay,.066,.066,.046,0x95a6ad,0,'block');
  for(let i=0;i<25;i++){
    const t=(i+.5)/25, span=.062-.024*t;
    box(u,v,.065+i*.0101,span,span,.01013,i%6===0?0x6b899d:0x5f91ad,t*.785);
    if(i%4===1)box(u,v,.066+i*.0101,span+.0007,span+.0007,.0009,0x9ec3cc,t*.785,'neon');
  }
  box(u,v,.3175,.039,.039,.009,0xb4c6cc,.785);
  shaft(u,v,.326,.006,.008,ivory);
  shaft(u,v,.333,.0024,.042,0xa4bbc7);
  shaft(u,v,.371,.0011,.038,steel);
  box(u,v,.408,.0023,.0023,.0025,amber,0,'streetlight');
  // Copper Gothic pinnacle on Wall Street, stepped masonry shoulders.
  tower(-.231,-.7,.053,.052,.205,0xb3a18d,5);
  put('roof',0x3e807b,-.231,.248,-.7,.028,.048,.028,.785);
  shaft(-.231,-.7,.27,.0016,.027,0x769087);
  for(const side of [-1,1]){
    // Brooklyn and Jersey City across the two channels.
    for(let row=0;row<=(quality?2:1);row++)for(let i=0;i<22;i++){
      const x=side*(.744+.066*row+.013*sin(i*19)),z=.476-i*.066;
      const n=i+row*8;
      tower(x,z,.039,.051,.045+.118*(1+sin(n*5.3))*.5,tones[n%7],n);
    }
  }
  // Suspension span over the East River on the eastern horizon.
  const z=-.58;
  box(-.563,z,.073,.404,.025,.007,0x878278);
  for(const x of [-.502,-.634]){
    for(const s of [-1,1])box(x,z+s*.012,.002,.019,.008,.137,concrete);
    for(const y of [.064,.124,.135])box(x,z,y,.021,.033,.006,concrete);
  }
  for(const s of [-1,1])for(let i=0;i<22;i++){
    const x=-.7+.012*i, y=k=>.137-.048*abs(sin((k-5.5)*Math.PI/11));
    const a=z+s*.011;
    beam(x,a,y(i),x+.012,a,y(i+1),.002,navy);
    box(x,a,.079,.0009,.0009,y(i)-.079,navy);
  }
}

function harborTraffic({put,box,shaft,beam},level){
  for(const [x,z,c,s] of [[.147,-.226,0xee761b,1],[-.246,-.335,ivory,.7],[-.37,.175,0xe3a22b,.98]]){
    const deck=level+.005*s;
    put('hull',navy,x,level+.0004,z,.058*s,.006*s,.014*s);
    for(let j=0;j<2;j++){
      const a=deck+j*.006*s;
      box(x,z,a,(.092-.018*j)*s,.021*s,.006*s,c);
      for(let i=-5;i<=5;i++)box(x+i*.006*s,z,a+.002*s,.0048*s,.0213*s,.0025*s,navy);
      box(x,z,a+.005*s,(.094-.018*j)*s,.023*s,.001*s,ivory);
    }
    shaft(x,z,deck+.012*s,.003*s,.008*s,navy);
    for(const dir of [-1,1]){
      box(x+dir*.026*s,z,deck+.012*s,.012*s,.015*s,.006*s,c);
      box(x+dir*.026*s,z,deck+.014*s,.0123*s,.0153*s,.002*s,navy);
      beam(x-.05*s,z+dir*.007*s,level+.0006,x-.106*s,z+dir*.024*s,level+.0006,.0017,0xb0d6d2);
    }
  }
}

function libertyIsland({box,lamp,lime,crowd,shaft}){
  // Promenade follows the seawall and the path to the ferry landing.
  for(let i=0;i<68;i++){
    const a=i*Math.PI/34,x=.015+.158*sin(a),z=-.05+.187*cos(a);
    const yaw=Math.atan2(.187*sin(a),.158*cos(a));
    box(x,z,.004,.0185,.009,.012,0x938779,yaw);
    box(x,z,.016,.0188,.011,.0015,0xe0d7bf,yaw);
    if(i%4===0)lamp(x,z,.0175);
    if(i>22 && i<46)lime(.015+.133*sin(a),-.05+.16*cos(a),i,1.2);
  }
  box(.043,-.155,.0151,.016,.109,.0007,concrete);
  box(.074,-.196,.0151,.075,.014,.0009,concrete);
  box(.138,-.196,.01,.069,.019,.004,0x836c55);
  box(.176,-.196,.01,.021,.083,.0045,0x937859);
  for(let i=-2;i<=2;i++)shaft(.187,-.196+i*.018,.002,.0017,.017,navy);
  crowd(.043,-.152,21,.006,.041);
}

import { MathUtils } from 'three';
import { streetKit } from './landmark-city-squares.js';

const {abs,sin,cos,hypot,max,PI}=Math;
const {lerp,smoothstep}=MathUtils;
const stone=0xd8c8ae, ivory=0xf4e8d3, iron=0x3b4851, copper=0x41837b;
const pest=.092,buda=.436, grade=.02415;
const sides=[-1,1];

export function budapestGrounds(modelId,level){
  if(modelId!=='budapest_parliament')return null;
  function terrain(x,z,r,waves,y){
    const bend=.115*sin(4*x)*smoothstep(abs(x),.72,1.45);
    const inland=max(pest-z+bend,z-buda-bend);
    const ridge=smoothstep(z,.48,.64)*(1-smoothstep(z,.73,.99));
    const hill=ridge*(.094+.026*waves+.016*sin(x*21));
    const city=grade+hill+smoothstep(r,.86,1.72)*(.49*y+(z>0?.14:.02));
    return lerp(level-.024,city,smoothstep(inland,.007,.018));
  }
  function tint(color,x,z,y){
    color.setHex(y>.05 || abs(x)>.86 || z<-.79?0x709051:0xb9ad98);
  }
  function populate({put,height,quality}){
    const kit=streetKit({put,height});
    riverfront(kit);
    chainBridge(kit);
    districts(kit,quality);
    parliament(kit);
  }
  return {
    district:'budapest',terrain,tint,populate,sea:true,datum:level,water:0x326f8c,
    yaw:-.37,tilt:3,home:.56,focusY:.094,focusZ:.012,
    description:'Parliament faces the Danube from the Pest embankment. Across the Chain Bridge, the copper dome of Buda Castle rises above the wooded hillside.'
  };
}

// Continuous stone embankments, with a lower landing below the tramway.
function riverfront({box,shaft,lamp,lime,crowd,put}){
  for(const s of sides){
    const z=s<0?pest:buda;
    const at=d=>z+s*d;
    box(0,at(.023),.007,1.52,.029,.0175,stone);
    box(0,at(.022),.0245,1.52,.013,.0008,0x777779);
    for(const d of [.0185,.021,.024,.0265])box(0,at(d),.0253,1.52,.0004,.00035,iron);
    for(let j=-35;j<=35;j++){
      const x=.021*j;
      box(x,at(.005),.005,.0209,.012,.011,j%3?0x9a8974:0xb5a18a);
      box(x,at(.005),.016,.02096,.012,.0013,0xe0d4c4);
      box(x,at(.009),.016,.0209,.004,.008,j%2?0xbda988:0xc6b396);
      box(x,at(.009),.024,.021,.005,.0015,ivory);
      if(j%2===0)lamp(x,at(.012),.025);
      if(abs(x)>.159 && j%2 && abs(x-.367)>.022)lime(x,at(.044),j,.9);
      if(j%8===4 || j%8===-4)for(let i=0;i<6;i++)
        box(x+i*.002,at(.005),.017,.002,.007,.0014*(i+1),stone);
    }
  }
  // Yellow articulated tram and its two raised pantographs.
  for(let i=-1;i<=1;i++){
    const x=-.182+i*.019,z=pest-.02;
    box(x,z,.0258,.0188,.006,.006,0xefa821);
    box(x,z,.0318,.0188,.006,.0011,ivory);
    for(let j=-2;j<=2;j++)box(x+j*.0035,z,.028,.0029,.0063,.0032,0x36505a);
    if(i)shaft(x,z,.033,.0006,.003,iron);
  }
  for(const [x,z] of [[.132,.155],[-.256,.302],[-.48,.206],[.54,.374]]){
    put('hull',0x324154,x,.011,z,.035,.004,.009);
    box(x,z,.013,.058,.015,.002,ivory);
    box(x,z,.015,.044,.012,.004,0x365369);
    box(x,z,.019,.05,.014,.0015,ivory);
    box(x+.014,z,.0205,.01,.009,.003,0xe5d2b2);
    for(let i=-4;i<=4;i++)box(x+i*.005,z,.015,.0008,.0125,.004,ivory);
  }
  // Kossuth Square, the flagstaff and lawns behind the landward entrance.
  box(0,-.108,.023,.31,.086,.002,0xded4c2);
  for(const s of sides){
    box(s*.092,-.111,.025,.077,.05,.001,0x749348);
    box(s*.093,-.111,.026,.08,.004,.0004,0xe4dcc6);
    for(let j=0;j<6;j++)lime(s*(.065+.011*j),-.143,j,.72);
    for(let j=-4;j<=4;j++)lime(s*.15,j*.013,j,.76);
  }
  shaft(0,-.108,.025,.001,.047,iron);
  for(let j=0;j<3;j++)box(.008,-.108,.068-j*.003,.016,.00065,.003,[0xbc3037,ivory,0x267047][j]);
  crowd(0,-.095,32,.047,.022);
  for(const s of sides)crowd(s*.082,.055,15,.069,.003);
}

function chainBridge({box,beam,lamp}){
  const x=.367;
  box(x,.264,.032,.031,.422,.006,0x617474);
  for(const z of [.165,.363]){
    box(x,z,.004,.055,.029,.03,0xbba98e);
    for(const s of sides){
      box(x+s*.018,z,.032,.011,.018,.047,stone,0,'block');
      box(x+s*.018,z,.077,.014,.021,.005,ivory);
    }
    box(x,z,.067,.048,.02,.012,stone);
    box(x,z,.079,.05,.022,.003,ivory);
  }
  for(const s of sides){
    const u=x+s*.014;
    box(u,.264,.038,.001,.422,.003,iron);
    for(const [a,b,ha,hb,sag] of [[.056,.165,.039,.079,.007],[.165,.363,.079,.079,.033],[.363,.472,.079,.039,.007]]){
      const pt=i=>{
        const t=i/16;
        return [u,lerp(a,b,t),lerp(ha,hb,t)-4*sag*t*(1-t)];
      };
      for(let i=0;i<16;i++){
        beam(...pt(i),...pt(i+1),.002,iron);
        const [,z,h]=pt(i);
        if(i%2===0)beam(u,z,.039,u,z,h,.0007,iron);
        if(i%5===1)lamp(u,z,.039);
      }
    }
  }
}

function districts({box,put,lime,height,shaft},quality){
  const plaster=[0xe2c7a0,0xd49b73,0xdacbbb,0xf0debc,0xabb8b1,0xe7ba84];
  const roofs=[0x665751,0x995139,0x656a67,0x52646c,0xb96846];
  for(const side of sides){
    for(let i=-16;i<=16;i++)for(let j=0;j<(side<0?13:6);j++){
      const x=i*.052,z=side<0?.011-j*.061:.503+j*.061;
      if(side<0 && abs(x)<.161 && z>-.17)continue;
      if(side>0 && (j>0 && x>.185 && x<.48 || abs(x-.367)<.037))continue;
      const seed=131+i*7+j*13;
      const h=(side>0?.025:.041)+.01*sin(seed*12)+.004*cos(i*44);
      const w=.047+.002*sin(7*seed),d=.041;
      const y=height(x,z),eaves=y+h;
      const wall=plaster[seed%plaster.length],tile=roofs[seed%roofs.length];
      const foot=y-(side>0?.03:.007);
      box(x,z,foot,w,d,eaves-foot,wall,0,'block');
      box(x,z,eaves,w+.001,d+.001,.002,ivory);
      for(const s of sides)put('tiles',tile,x+s*.012,eaves+.006,z,.027,.002,d+.003,0,-s*.42);
      box(x,z,eaves+.001,w*.62,d,.009,tile);
      if(hypot(x,z)<.5 && quality){
        box(x,z,eaves-.012,w+.0018,d+.002,.0016,stone);
        box(x+.015,z+.006,eaves+.006,.004,.006,.011,wall);
        if(i%3===0)put('bazaarDome',copper,x-.015,eaves+.006,z+.012,.009,.013,.009);
      }
      if(j%2===1 && seed%2)lime(x,z-.027,seed,1.05);
    }
  }
  // Castle Hill and its long, symmetrical palace across the river.
  const x=.33,z=.665,y=.148;
  // Step the masonry down to the park. Only the inhabited floors of
  // the palace have windows, with a continuous cornice at garden level.
  for(let i=0;i<3;i++){
    const top=y-i*.027, w=.278+i*.021, d=.093+i*.032;
    box(x,z,.035,w,d,top-.035,[0xb79e81,0x9b866d,0x887461][i]);
    box(x,z,top-.003,w+.004,d+.004,.003,stone);
    box(x,z,top,w-.003,d-.003,.002,i===0?0xdac9ac:0x58854d);
    for(const s of sides){
      shaft(x+s*w*.49,z-d*.47,top-.048,.01,.049,0xb9a38a);
      shaft(x+s*w*.49,z-d*.47,top,.011,.003,ivory);
      for(let j=-3;j<=3;j++)box(x+s*w/2,z+j*d/8,top-.029,.007,.004,.03,stone);
    }
  }
  for(let i=0;i<150;i++){
    const u=x+.202*sin(51*i),v=z-.09-.034*cos(43*i);
    if(abs(u-x)>.165 || v<.582)lime(u,v,i,1.1);
  }
  for(let j=-2;j<=2;j++){
    const u=x+.051*j,h=j?j%2?.038:.046:.056;
    box(u,z,y,.051,.061,h,0xe3bc8b,0,'block');
    box(u,z,y+.011,.052,.064,.002,ivory);
    for(const s of sides){
      box(u+s*.023,z,y,.003,.065,h,ivory);
      if(j%2===0)for(let i=-2;i<=2;i++)shaft(u+i*.009,z+s*.032,y+.012,.0017,h-.012,ivory);
    }
    box(u,z,y+h,.053,.064,.003,ivory);
    box(u,z,y+h+.003,.048,.054,.009,copper);
  }
  put('turret',ivory,x,y+.073,z,.025,.028,.025);
  put('bazaarDome',copper,x,y+.087,z,.026,.032,.026);
  put('pine',copper,x,y+.125,z,.004,.021,.004);
  for(let i=0;i<250;i++){
    const u=.96*sin(i*79),v=.79+.185*cos(91*i);
    if(abs(u-x)>.155 || abs(v-z)>.06)lime(u,v,i,1.55);
  }
}

function parliament({box,beam}){
  // Deep window reveals, stone tracery and continuous horizontal mouldings.
  for(const x of [-.104,0,.104]){
    for(const h of [.029,.053,.087,.094])box(x,.044,h,.049,.005,.0024,stone);
    for(let j=-1;j<=1;j++){
      const u=x+j*.04/3;
      box(u,.046,.057,.0009,.001,.028,ivory);
      box(u,.046,.072,.007,.001,.001,ivory);
      box(u,.044,.033,.0045,.0018,.014,iron);
      for(const s of sides)beam(u,.047,.092,u+s*.0055,.047,.084,.0017,ivory);
    }
  }
  for(const s of sides)for(let i=0;i<5;i++){
    const x=s*(.031+i*.0105);
    box(x,.023,.059,.005,.003,.014,iron);
    box(x,.025,.058,.001,.001,.016,ivory);
    box(x,.031,.056,.011,.011,.0018,stone);
    box(x,.022,.076,.011,.006,.002,ivory);
  }
}

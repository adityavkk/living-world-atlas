import { ellisIsland, brooklynBridge, eastSideWalk } from './new-york-waterfront.js';
import { boroughStreets } from './harbour-neighbourhoods.js';
import { financialDistrict, financialLot, grid, islandScale, jersey, brooklyn, shoreDistance } from './new-york-shores.js';
import { Color, MathUtils } from 'three';
import { streetKit } from './landmark-city-squares.js';

const { smoothstep, lerp } = MathUtils;
const { abs, sin, cos, hypot } = Math;
const concrete=0xb6aba0, ivory=0xf0ebde, navy=0x2b4557, steel=0x759aa8, amber=0xfac470;
const quay=.019;

// Keep the two sides of the Hudson open to the harbour. The toe of
// Manhattan projects into the water between the Hudson and East River.
const shoreline=x=>-.452-.36*abs(x-.066)-.054*smoothstep(-x,.24,.44);

// Fort Wood faces the harbour. The ferry slip and park extend inland
// behind it. Sample this same seawall profile for paving and terrain.
function islandRadius(a) {
  const x=sin(a),z=cos(a);
  return (1-.085*sin(3*a)-.044*cos(5*a))/(x**4+z**4)**.25;
}
function seawall(a){
  const r=islandRadius(a);
  return [.015+.158*r*sin(a),-.05+.187*r*cos(a)];
}

export function newYorkHarbor(modelId,level) {
  if(modelId!=='statue_liberty')return null;
  const brick=new Color(0x979293), street=new Color(0x90989e);
  const terrain=(x,z,r,waves)=>{
    const mainland=shoreDistance(x/grid,z/grid);
    const u=(x/islandScale-.015)/.158,v=(z/islandScale+.05)/.187;
    const island=islandRadius(Math.atan2(u,v))-hypot(u,v);
    const park=lerp(level-.021,.015*islandScale,smoothstep(island,-.046,.036));
    return Math.max(park,lerp(level-.021,quay+.012*waves*smoothstep(r,.9,1.7),smoothstep(mainland,-.02,.008)));
  };
  function populate({put,height,quality}){
    const kit=streetKit({put,height});
    lowerManhattan(streetKit({put:financialDistrict(put),height:()=>quay}),quality);
    boroughStreets(kit,quality);
    outerBoroughs(kit);
    ellisIsland(kit);
    brooklynBridge(kit);
    eastSideWalk(kit);
    harborTraffic(kit,level);
    const islandPut=(kind,c,x,y,z,w,h,d,...angles)=>put(kind,c,x*islandScale,y*islandScale,z*islandScale,
      w*islandScale,h*islandScale,d*islandScale,...angles);
    libertyIsland(streetKit({put:islandPut,height:()=>.015}));
  }
  return {
    district:'harbor',terrain,populate,sea:true,datum:level,water:0x276780,
    tint(color,x,z) {
      if (abs(x-.1)<.084 && abs(z+.275)<.071) return color.setHex(0x75904c);
      if(hypot(x,z)<.135)return color.setHex(0x7b9847);
      if ((x<0 && x>-.57 && z>-.4) || x>.33 && x<.7 && z>-.2 && z<.21)
        return color.setHex(0x648250);
      const blocks=abs(x)+.12*cos(z*10)+.24*abs(z+.3);
      return color.setHex(0x738657).lerp(street,1-smoothstep(blocks,.85,1.75))
        .lerp(brick,.26+.2*sin(21*x+12*z));
    },
    yaw:-.78,tilt:-6,focusY:.166*islandScale,monumentScale:islandScale,
    description:'Fort Wood’s eleven points surround the pedestal on Liberty Island. Ferries cross the harbour toward Battery Park and the spire of One World Trade Center.'
  };
}

function lowerManhattan({put,box,shaft,lime,lamp},quality) {
  // Rising tiers from the old commercial waterfront to the glass towers.
  const tones=[0x899ca5,0x537b94,0x9baeb3,0xc6b79f,0x716f73,0xa9846f,0x6c899b];
  function tower(x,z,w,d,h,c,n) {
    const top=quay+h;
    // Reflective shafts and limestone ribs alternate with the stepped
    // masonry. Reserve green copper peaks for the waterfront landmarks.
    if (h>.085 && n%3===1) {
      const facade=n%2 ? 0x416f83 : 0x536477;
      box(x,z,.007,w,d,.033,concrete,0,'block');
      box(x,z,.04,w*.88,d*.88,top-.04,facade);
      const floors=Math.ceil(h/.011);
      for(let j=1;j<floors;j++) {
        const y=.04+(top-.04)*j/floors;
        box(x,z,y,w*.89,d*.89,.0011,j%4===0?ivory:0x879eab);
      }
      for(const dir of [-1,1]){
        box(x+dir*w*.406,z,.04,.002,d*.91,top-.037,steel);
        box(x,z+dir*d*.414,.04,w*.91,.002,top-.037,0x899daa);
      }
      box(x,z,top,w*.67,d*.57,.01,0x526875);
      return;
    }
    const setbacks=n%3;
    const rise=h/(4+setbacks);
    box(x,z,.006,w,d,top-.006-setbacks*rise,c,0,'block');
    for(let j=1;j<=setbacks;j++){
      const f=1-.16*j;
      box(x,z,top-(setbacks-j+1)*rise,w*f,d*f,rise,c,0,'block');
    }
    box(x,z,top,w*.39,d*.5,.006,0x859098);
    if(n%4===1)shaft(x,z,top,.0009,.026,steel);
    if(h>.087 && n%4===2) {
      // Stone piers step back into slender Art Deco crowns.
      for(const side of [-1,1]){
        box(x+side*w*.18,z,top,.003,d*.35,.014,ivory);
        box(x+side*w*.26,z,top-.035,.003,d*.61,.042,concrete);
      }
      box(x,z,top,.26*w,.33*d,.021,c);
      box(x,z,top+.021,w*.195,d*.24,.006,0xa39788);
      box(x,z,top+.027,w*.145,d*.19,.007,0x777c80);
      shaft(x,z,top+.033,.0008,.016,steel);
    } else if(h>.094 && n%4===0){
      // Dark glazing with continuous metal spandrels.
      for(let floor=1;floor<=5;floor++)
        box(x,z,quay+h*floor*.102,w+.0008,d+.0008,.0016,steel);
    }
    if(h>.126 && quality)for(const s of [-1,1]){
      box(x+s*.423*w,z,quay,.0019,d+.0009,h*.631,concrete);
    }
  }
  for(let i=0;i<16;i++){
    const x=.399-i*.0498, edge=shoreline(x);
    box(x,edge-.012,.002,.0503,.044,.0167,0x837e77);
    box(x,edge-.008,.0187,.0503,.033,.002,concrete);
    for(let j=0;j<3;j++)lime(x+.014*(j-1),edge-.023,i+j,1.18);
    lamp(x,edge-.005,.021);
    if(i%3===0)box(x,edge+.014,.006,.013,.052,.008,0x8a7866);
    for(let j=0;j<(quality?5:3);j++){
      const z=edge-.079-j*.066, n=i+17*j;
      if(abs(x+.073)<.047 && abs(z+.688)<.072 || abs(x-.231)<.032 && abs(z+.7)<.048)continue;
      // Keep the Battery open. Concentrate the tall commercial shafts
      // around Wall Street and the Trade Center, behind its tree canopy.
      if (j===0 && x<-.17 && x>-.32) continue;
      if (j===0 && abs(x)<.12) {
        for(let k=0;k<6;k++) lime(x+.014*(k%3-1),z+.014*(k%2),n+k,1.3);
        continue;
      }
      // Reserve the street and bridge approach in world coordinates,
      // after bending the block grid around Lower Manhattan.
      const lot=financialLot(x,z);
      if(lot.x>.764 && abs(lot.z+.548)<.055)continue;
      const rise=.032+(.033+j*.031)*(.88+.43*sin(n*7.1));
      tower(x,z,.033+.009*cos(n),.039+.011*sin(n),rise,tones[n%tones.length],n);
    }
  }
  // Continue the street plan north of the financial district, following
  // the angled edge of the Hudson past the last row of tall offices.
  for(let j=0;j<(quality?10:6);j++){
    const z=-.89-.07*j;
    for(let i=0;i<12;i++){
      const x=-.317+.065*i+.009*j;
      const n=i+17*j;
      if(z>shoreline(x)-.4)continue;
      if(n%11===3){lime(x,z,n,1.8);continue;}
      const h=.042+.057*(1+cos(14*x+12*z))+.028*sin(n*1.9);
      const w=.037+.008*cos(n*7), d=.045+.009*sin(n*3.72);
      if(n%5===0){
        tower(x,z,w,d,h*.85,tones[n%7],n);
      } else {
        const colour=n%3 ? tones[n%7] : 0x547c92;
        box(x,z,quay-.008,w,d,h+.008,colour,-.13,'block');
        box(x,z,quay+h,w+.001,d+.001,.0026,0xb5af9f,-.13);
        box(x,z,quay+h+.002,w*.53,d*.46,.009,concrete,-.13);
        if(n%3===0)for(let k=1;k<=5;k++)
          box(x,z,quay+h*k/6,w+.001,d+.001,.0018,0x425c6e,-.13);
        if(n%4===1)shaft(x,z,quay+h+.01,.005,.009,0x835542);
      }
    }
    const wharf=-.377+.16*smoothstep(-z,.67,1.65);
    // Pier parks alternate with covered slips on the West Side.
    const length=.052+.026*cos(j*2.27);
    box(wharf-.018,z,.005,length,.031,.009,concrete,-.13);
    if(j%3===1) {
      box(wharf-.018,z,.014,length*.93,.029,.002,0x648344,-.13);
      for(const dir of [-1,1]) lime(wharf-.018,z+dir*.009,j,.71);
    } else if(j%3===2) {
      box(wharf-.02,z,.014,length*.81,.022,.009,0x886850,-.13,'block');
      box(wharf-.02,z,.023,length*.83,.023,.0015,0xbec4c5,-.13);
    }
    if(j%2)lamp(wharf-.014-length*.46,z,.014);
  }
  // Brookfield Place, with green copper crowns and the Winter Garden
  // glass barrel vault facing the Hudson marina.
  for (const [x,h] of [[-.292,.175],[-.242,.207],[-.192,.152]]) {
    const z=shoreline(x)-.077;
    tower(x,z,.042,.042,h,0x947c69,3);
    const top=quay+h;
    box(x,z,top,.044,.044,.005,concrete);
    if(h>.2)put('roof',0x41877d,x,top+.022,z,.032,.036,.032,.785);
    else shaft(x,z,top+.004,.018,.016,0x437d74);
  }
  const basin=shoreline(-.242);
  for(let i=-5;i<=5;i++){
    const x=-.242+i*.006;
    const h=.024+.021*Math.sqrt(1-i*i/30);
    box(x,basin-.018,.017,.0058,.032,h,0x407080);
    box(x,basin-.018,.017+h,.006,.034,.002,steel);
  }
  // Slip roofs, aprons and orange ferry funnels at Whitehall.
  for(let i=0;i<3;i++){
    const x=.108+.03*i,z=shoreline(x);
    box(x,z,.009,.027,.051,.019,0x8e5d44,0,'block');
    box(x,z,.028,.029,.053,.003,0x459583);
    box(x,z+.037,.009,.004,.032,.004,concrete);
    if(i===1){
      put('hull',navy,x+.012,.006,z+.043,.015,.005,.041);
      box(x+.012,z+.043,.01,.011,.03,.009,0xef7d28);
      box(x+.012,z+.043,.019,.012,.032,.0015,ivory);
    }
  }
  // One World Trade Center. The corner facets turn from a square base
  // to a rotated square crown. Four tapered panes share each side.
  const u=-.073,v=-.688;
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
  tower(.231,-.7,.053,.052,.205,0xb3a18d,5);
  put('roof',0x3e807b,.231,.248,-.7,.028,.048,.028,.785);
  shaft(.231,-.7,.27,.0016,.027,0x769087);
}

function outerBoroughs({box,shaft,lime,lamp,height}){
  for(const side of [-1,1]){
    // The two shores have different street bearings. Follow the actual
    // quay with piers, then step down to masonry blocks and tree courts.
    const edge=z=>grid*side*(side>0?brooklyn:jersey)(z/grid);
    for(let i=-16;i<=17;i++){
      const z=i*.065-.24, shore=edge(z);
      if (shore>1.64) continue;
      if(i%3===0 && abs(z+.58)>.1){
        box(side*(shore-.026),z,.003,.082,.023,.007,concrete);
        box(side*(shore-.024),z,.01,.061,.014,.009,0x856453);
        lamp(side*(shore-.058),z,.01);
      }
      lime(side*(shore+.016),z,i,1.12);
      if(i%2)lamp(side*(shore+.019),z+.018);
      const bearing=.16*side*sin(z*4+side);
      const depth=3;
      for(let row=0;row<depth;row++){
        const n=i+36+row*17+side*3;
        const x=side*(shore+.06+.066*row);
        const v=z+.012*sin(row*.8+i*.31);
        if (side>0 && abs(v+.548)<.046 && x<1.76) continue;
        if (hypot(x,v)>1.68 || height(x,v)<.012 || side<0 && v>-.4 && x>-.57) continue;
        if(sin(n*7.3)>.83 || row>4 && cos(i*3.2+row*2)>.6){
          lime(x,v,n,1.6);
          lime(x+.021,v+.02,n+1,1.1);
          continue;
        }
        const cluster=.5+.5*cos(8*v+side*2+row*.7);
        if(side>0 && row<2 && v<-.34) {
          // Brick lofts on the Brooklyn waterfront with a rooftop
          // cistern, projecting cornices and waterfront park.
          if(row===0 && i%3!==0) {
            box(x,v,.008,.064,.064,.013,0x648544,bearing);
            for(let k=-1;k<=1;k++)lime(x+.018*k,v+.013*k,n+k,1.4);
            continue;
          }
          const h=.029+.033*cluster,y=height(x,v);
          const colour=[0x9b4e37,0xc28251,0xaa6754,0x955a42][n%4];
          box(x,v,y-.007,.046,.05,h+.007,colour,bearing,'block');
          for(let k=1;k<=3;k++)box(x,v,y+h*k/3,.048,.052,.0015,0xd4ba98,bearing);
          box(x,v,y+h+.001,.044,.048,.001,0x6f6863,bearing);
          if(n%2===0) {
            shaft(x,v,y+h,.004,.008,0x423a39);
            shaft(x,v,y+h+.007,.006,.01,0x88644a);
            shaft(x,v,y+h+.017,.0064,.0014,steel);
          }
          continue;
        }
        if(row<3 && cluster>.28 && v<-.49){
          const top=.05+.122*cluster*(.68+.31*sin(n*3.7));
          box(x,v,.008,.042,.049,top,steel,bearing,'block');
          box(x,v,.008+top,.029,.035,.027,concrete,bearing,'block');
          continue;
        }
        const y=height(x,v),h=.023+.032*cluster;
        const c=[0x974e3f,0xd4b996,0x915746,0x906658,0xb7866d][n%5];
        const w=.035+.018*abs(sin(n)),d=.033+.020*abs(cos(n*1.4));
        box(x,v,y-.007,w,d,h+.007,c,bearing,'block');
        box(x,v,y+h,w+.001,d+.001,.002,n%3===0?0xbab4a6:0x626067,bearing);
        if(n%5===1)box(x,v,y+h+.002,w*.75,d*.44,.012,concrete,bearing,'block');
        if(n%4===0)shaft(x+.009,v,y+h+.001,.006,.013,0x795343);
      }
    }
  }
  // Liberty State Park, Ellis Island immigration hall and the lawns of
  // Governors Island. Keep the ferry channel clear of buildings.
  for(let i=0;i<98;i++){
    const x=-.59+.041*(i%14)+.018*sin(19*i),z=-.32+.047*Math.floor(i/14)+.019*cos(27*i);
    if(height(x,z)>.012)lime(x,z,i,1.5+.44*sin(i));
  }
  for(let i=0;i<52;i++){
    const x=.39+.249*(.5+.5*sin(i*17)),z=-.18+.288*(.5+.5*cos(i*12));
    if(height(x,z)>.012)lime(x,z,i,1.4);
  }
  // Low brick barracks around Governors Island’s parade ground.
  for(let i=0;i<5;i++) {
    const x=.508+i*.027,z=.006-i*.031;
    if(height(x,z)<.012)continue;
    box(x,z,.017,.046,.021,.015,0x9e5744,-.65,'block');
    box(x,z,.032,.048,.023,.003,0x595a63,-.65);
  }

}

function harborTraffic({put,box,shaft,beam},level){
  for(const [x,z,c,s] of [[.21,-.181,0xee761b,1],[.33,-.335,ivory,.7],[-.245,.175,0xe3a22b,.98]]){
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
  for(let i=0;i<80;i++){
    const a=i*Math.PI/40;
    const [u,v]=seawall(a),[s,t]=seawall(a+Math.PI/40);
    const x=(u+s)/2,z=(v+t)/2, yaw=Math.atan2(v-t,s-u);
    const span=hypot(s-u,t-v)+.001;
    box(x,z,.003,span,.008,.013,0x6c6962,yaw);
    box(x,z,.016,span,.006,.001,0xa29a85,yaw);
    if(i%6===0)lamp(x,z,.017);
    if(i>23 && i<55)lime(.015+.86*(x-.015),-.05+.86*(z+.05),i,1.2);
  }
  box(.043,-.155,.0151,.016,.109,.0007,concrete);
  box(.074,-.196,.0151,.075,.014,.0009,concrete);
  box(.138,-.196,.01,.069,.019,.004,0x836c55);
  box(.176,-.196,.01,.021,.083,.0045,0x937859);
  for(let i=-2;i<=2;i++)shaft(.187,-.196+i*.018,.002,.0017,.017,navy);
  crowd(.043,-.152,21,.006,.041);
}

import { gaujaBluffs, gaujaBed } from './landmark-gauja.js';
import { MathUtils } from 'three';
const {sin,cos,abs,min,max,hypot,PI}=Math;
const {smoothstep,lerp}=MathUtils;
const sites=[
  [/kuressaare/i,'saare',.36,13], [/ambohimanga/i,'rova',-.42,7],
  [/gravensteen/i,'ghent',-.41,11], [/malbork/i,'nogat',.48,9],
  [/kronborg/i,'sound',.36,14], [/mir castle/i,'mir',.42,15],
  [/turaida/i,'gauja',.59,17]
];
const descriptions={
  sound:'Copper spires overlook the strait. A bridge crosses the moat to a gateway framed by stone scrolls.',
  saare:'A narrow watchtower rises above the broad defence tower. Beyond the moat, three windmills stand against the sea.',
  ghent:'The Lieve curves around a crenellated keep. A wooden footbridge leads to the stepped gables on the opposite quay.',
  gauja:'The castle stands on a wooded ridge. Canoes pass the exposed bands of red sandstone on the opposite bank.',
  mir:'Five patterned brick towers frame a courtyard. A lakeside path leads past an orchard to the chapel.',
  rova:'A stone disc rests beside the gate. The path climbs through trees to two steeply roofed royal houses.',
  nogat:'A covered passage leads away from the brick cloister. Beyond the bridge, tiled houses follow the Nogat.'
};
const stone=0xd6c8ac, wood=0x704d34,ivory=0xf2dfbf,iron=0x3f505b;

// The moats use a softened, diagonally clipped square. Following the
// same contour for walls and water keeps masonry out of the channel.
function rampart(x,z){
  const u=max(abs(x),abs(z)),v=min(abs(x),abs(z));
  // The curtain steps into the flank before projecting to a sharp salient.
  return u-.047*smoothstep(v,.077,.161);
}
function outerCanal(x,z) {
  const east=abs(x-.236-.015*sin(9*z))-.049;
  const south=abs(z-.212+.014*cos(6*x))-.043;
  // A narrower arm of the Lieve passes behind the castle.
  const moat=max(abs(hypot(x*1.03,z)-.18)-.027,min(x-.005,z+.017));
  return min(east,south,moat);
}
export function castleGrounds(name,level){
  const result=sites.find(([re])=>re.test(name));
  if(!result)return null;
  const [,id,yaw,tilt]=result;
  const sea=id!=='rova';
  const datum=id==='gauja'?-.091:level-.01;
  function terrain(x,z,waves,y){
    const r=hypot(x,z), bank=level+.00014;
    if(id==='rova'){
      const ridge=hypot(x*.84,z*1.1);
      const valley=smoothstep(ridge,.14,.43);
      const field=sin(18*x+4*sin(6*z))*.009+cos(24*z+5*x)*.006;
      return bank+smoothstep(r,.147,.26)*(.012*waves+field)-.109*valley+
        smoothstep(r,.36,1.34)*(.065+.64*y+.088*waves);
    }
    let edge, grade=bank;
    if(id==='gauja'){
      ({edge,grade}=gaujaBed(x,z,bank,y,waves));
    } else if(id==='nogat'){
      edge=abs(x+.277+.051*sin(z*4))-.078;
      grade+=smoothstep(r,.165,.86)*(.016+.012*waves);
    } else if(id==='ghent'){
      edge=outerCanal(x,z);
    } else if(id==='mir'){
      edge=hypot(x*.76,z+.457)-.281+.018*waves;
      grade+=.26*y*smoothstep(r,.2,.75);
    } else {
      const reach=rampart(x,z);
      const land=id==='sound'?.341+x-.038*z+.01*waves:.507+z+.037*waves;
      edge=min(abs(reach-.202)-.03,land);
      grade+=.004*waves*smoothstep(r,.225,.54);
    }
    return lerp(datum-.018,grade,smoothstep(edge,-.01,.011));
  }
  function draw({put,height,box,shaft,beam,lamp,lime,crowd,house},density,group){
    if(id==='gauja')gaujaBluffs(group,height,datum,put,density);
    const pine=(x,z,i,h)=>{
      const y=height(x,z);
      shaft(x,z,y-.001,.0018,h*.73,wood);
      for(let j=0;j<3;j++){
        const radius=h*(.23-.034*j);
        put('pine',i%2?0x204d3b:0x39633d,x,y+h*(.42+.181*j),z,radius,h*.52,radius);
      }
    };
    const bridge=(x,z,w,len,rot=false)=>{
      const u=rot?1:0,v=1-u;
      const count=Math.ceil(len/.006),d=len/count;
      for(let i=0;i<count;i++){
        const a=(i+.5)*d-len*.5;
        box(x+u*a,z+v*a,level+.001,w,d-.0002,.003,i%2?wood:0x896143,u*PI/2);
        if(i%3===0)for(const s of [-1,1])
          shaft(x+u*a+s*v*w*.48,z+v*a+s*u*w*.48,level-.024,.0015,.041,wood);
      }
      for(const s of [-1,1])box(x+s*v*w*.48,z+s*u*w*.48,level+.016,.0018,len,.0016,wood,u*PI/2);
    };
    if(id==='saare'||id==='sound'){
      const vertices=[[.088,.175],[.181,.181],[.175,.088],[.151,.092],[.143,.078],[.143,-.078]];
      for(let i=0;i<4;i++){
        const a=i*PI/2;
        const pts=vertices.map(([x,z])=>[x*cos(a)+z*sin(a),z*cos(a)-x*sin(a)]);
        pts.push([.151*cos(a)-.092*sin(a),-.092*cos(a)-.151*sin(a)],
          [.175*cos(a)-.088*sin(a),-.088*cos(a)-.175*sin(a)]);
        for(let j=0;j<pts.length-1;j++){
          const [x,z]=pts[j],[u,v]=pts[j+1];
          if(i===3&&j===4){
            for(const s of [-1,1])box(.048*s,.143,level,.063,.007,.017,stone);
            continue;
          }
          for(let k=0;k<5;k++){
            const t=1-.014*k;
            beam(x*t,z*t,level+.003+.004*k,u*t,v*t,level+.003+.004*k,.009,k===4?0x799446:stone);
          }
        }
      }
      for(const s of [-1,1])for(const t of [-1,1]){
        const x=s*.138,z=t*.138;
        box(x,z,level,.055,.055,.011,0x809c50);
        shaft(x,z,level+.01,.012,.016,0x9b9486);
        shaft(x,z,level+.026,.013,.0027,stone);
        for(let j=0;j<9;j++){
          const a=j*2*PI/9;
          box(x+.011*sin(a),z+.011*cos(a),level+.028,.004,.004,.004,stone,a);
        }
        lamp(x-.02*s,z-.02*t);
      }
      bridge(0,.193,.027,.139);
      for(let i=0;i<18;i++){
        const s=i%2?1:-1,z=.26+i*.01;
        lime(s*.032,z,i,1.2);
        if(i%4<2)lamp(s*.02,z);
      }
      crowd(0,.278,11,.009,.027);
      if(id==='saare'){
        for(let i=0;i<3;i++){
          const x=-.324+i*.29,z=-.322+.029*sin(i*7),y=height(x,z);
          shaft(x,z,y,.017,.072,0xb78d5c);
          put('pine',0x503c2e,x,y+.081,z,.021,.026,.021);
          for(let j=0;j<4;j++){
            const a=.55+i*.49+j*PI/2,c=cos(a),s=sin(a);
            beam(x,z+.018,y+.066,x+.062*c,z+.018,y+.066+.062*s,.0024,wood);
            put('terrace',ivory,x+.042*c,y+.066+.042*s,z+.018,.04,.008,.0016,0,a);
          }
        }
      } else {
        for(let j=0;j<8;j++){
          const x=-.419-.076*(j%3),z=-.46+.14*j;
          put('hull',j%2?0xac4b35:iron,x,datum+.001,z,.015,.008,.041);
          shaft(x,z,datum+.003,.0009,.074,iron);
          put('sail',ivory,x,datum+.043,z+.009,.002,.05,.018);
        }
      }
    }
    if(id==='ghent'){
      bridge(.235,0,.044,.142,true);
      bridge(0,.209,.037,.152);
      // Korenlei towpath, mooring posts and river launches along the bend.
      for(let j=-8;j<=6;j++){
        const x=.023*j,z=.157-.014*cos(6*x);
        box(x,z,level-.006,.0231,.017,.007,stone);
        shaft(x,z+.008,datum-.003,.0016,.02,wood);
        if(j%3===1||j%3===-1)lamp(x,z);
        if(j%4===2||j%4===-2)lime(x,z-.011,j,1.21);
      }
      for(const x of [-.116,.076]){
        const z=.19-.014*cos(6*x);
        put('hull',x<0?0x843428:0x1d4453,x,datum+.001,z,.012,.007,.044,PI/2);
        box(x,z,datum+.004,.064,.016,.003,ivory);
        for(let i=-3;i<=3;i++)box(x+i*.008,z,datum+.007,.002,.014,.002,wood);
      }
      for(let j=0;j<12;j++){
        const z=-.129+.023*j;
        if(abs(z)<.023)continue;
        const x=.163+.015*sin(9*z);
        box(x,z,level-.005,.016,.023,.006,stone);
        if(j%3===0)lamp(x,z);
      }
      crowd(.013,.143,14,.078,.005);
      crowd(.143,.003,9,.016,.017);
      for(let j=0;j<16;j++){
        const z=-.475+.038*j;
        const x=.328;
        const w=.035,h=.029+.018*abs(cos(j*17));
        if(outerCanal(x,z)<.025)continue;
        house(x,z,-PI/2,w,.046,h,[0xb06745,0xf0ce94,0xa3573e,0xebdeba][j%4],iron,3,j,true);
        for(let k=0;k<4;k++)box(x-.022,z,height(x,z)+h+.002+k*.004,w-.008*k,.006,.005,j%2?stone:0xb57144,PI/2);
        lamp(.293,z);
      }
    }
    if(id==='nogat')bridge(-.27,.012,.031,.26,true);
    if(id==='rova'){
      // Rolled stone at the gate, a red-earth approach along the ridge,
      // shade trees and the steep gables of the highland homesteads.
      put('turret',0x897a65,.032,level+.022,.127,.022,.009,.022,0,PI/2);
    }
    const red=id==='rova';
    if(id==='ghent'){
      // The quayside continues around the bend. Paired ranks of narrow
      // Flemish lots become simpler as they recede from the river.
      for(let j=0;j<15;j++)for(let i=-16;i<17;i++){
        const x=.051*i+.009*sin(4*j),z=.318-j*.077;
        if(abs(x)<.17 && abs(z)<.185 || abs(x-.326)<.039 || abs(x)<.035 && z>.19 || abs(z)<.036 && x>.18) continue;
        if(outerCanal(x,z)<.039)continue;
        if(abs(x)<.072 && abs(z+.364)<.069)continue;
        const h=.017+.017*abs(sin(i*4.7+j));
        const y=height(x,z);
        box(x,z,y-.003,.047,.052,h+.003,[0xc9af92,0xdb9574,0x9e5e42,0xe3c7ab][abs(i+j)%4],0,'block');
        for(const s of [-1,1])
          put('tiles',i%2?0x9c4933:0x475164,x+s*.012,y+h+.009,z,.032,.002,.055,0,-s*.677);
        if(j%2===1 && i%3===0)lime(x,z+.035,i,1);
      }
      // Belfry and corner turrets over the old town.
      const z=-.364,y=height(0,z);
      box(0,z,y,.058,.06,.128,stone,0,'block');
      box(0,z,y+.123,.068,.068,.008,ivory);
      for(const s of [-1,1])for(const t of [-1,1]){
        shaft(s*.029,z+.029*t,y+.124,.007,.032,stone);
        put('pine',iron,s*.029,y+.165,z+.029*t,.008,.026,.008);
      }
      shaft(0,z,y+.131,.024,.045,iron);
      shaft(0,z,y+.17,.025,.005,ivory);
      put('pine',iron,0,y+.216,z,.024,.084,.024);
      shaft(0,z,y+.257,.001,.018,0xcc9e46);
      for(let i=-6;i<=6;i++){
        const x=i*.025;
        box(x,.294,level,.025,.02,.002,stone);
        if(i%2)lamp(x,.29);
      }
    }
    if(id==='mir'||id==='nogat'||id==='gauja'||id==='rova'){
      // An approach road and its planted verges link the gate to the town.
      for(let i=0;i<43;i++){
        const a=i*.013,z=.099+a;
        const path=t=>.028*sin(t*16)*smoothstep(t,.084,.16)+.09*smoothstep(t,.14,.55);
        const x=path(a),u=path(a+.013);
        beam(x,z,height(x,z)-.008,u,z+.013,height(u,z+.013)-.008,.021,id==='rova'?0xc47f57:0xd8be8d);
        if(i>3 && i%3===0)for(const s of [-1,1]){
          const t=x+s*.024;
          if(id==='gauja')pine(t,z,i,.037);else lime(t,z,i,.85);
          if(i%6===0 && !red)lamp(x+s*.015,z);
        }
      }
    }
    if(id==='nogat'){
      // Lower red-brick ward with its outer gate, east curtain and ranges.
      for(let i=-6;i<=6;i++){
        const z=i*.025,x=.178-.06*z;
        box(x,z,level-.001,.01,.026,.043,0xac5138,.06);
        for(let j=-1;j<=1;j++)box(x,z+j*.008,level+.041,.011,.005,.005,0xc06b47,.06);
        if(i%3)continue;
        box(x,z,level,.029,.029,.065,0xa84b32,0,'block');
        put('roof',0x883822,x,level+.077,z,.026,.03,.026,PI/4);
      }
      for(const side of [-1,1]){
        const z=side*.159;
        house(.091,z,0,.136,.029,.041,0xb35639,0x973522,2,1);
        house(-.074,z,0,.102,.029,.036,0xa64b34,0x863122,2,2);
        for(let j=-5;j<=6;j++)if(j)box(j*.024,side*.174,level,.003,.006,.035,0xd7855c);
        for(const s of [-1,1]){
          box(s*.022,z,level,.009,.034,.053,0xb75636);
          lamp(s*.019,side*.182);
        }
        box(0,z,level+.038,.045,.032,.013,0xa9462d);
        box(0,z,level+.051,.054,.034,.004,0x6f362c);
      }
    }
    if(id==='rova'){
      // Stone gate with a turning recess and red-earth retaining walls.
      for(const s of [-1,1])for(let j=0;j<10;j++){
        const a=j*.119+.15,x=s*.156*sin(a),z=.139*cos(a),y=height(x,z);
        box(x,z,y-.005,.022,.009,.024,0xac6543,s*a);
        box(x,z,y+.019,.022,.011,.004,0x7d402d,s*a);
      }
    }
    // Hamlet outlines follow the water. The shipyard at Helsingør and
    // the long brick warehouses at Malbork have very different roof lines.
    if(id==='sound'||id==='nogat'){
      const dock=id==='sound',color=dock?0x813c2c:0x964035;
      const road=x=>dock?-.302-.04*sin(7*x):-.297-.073*sin(5*x+.35);
      for(let i=0;i<42;i++){
        const x=(dock?-.239:-.134)+i*.019,u=x+.019,z=road(x),v=road(u);
        beam(x,z,height(x,z)-.009,u,v,height(u,v)-.009,.021,0xbba88c);
        if(i%3===0)lamp(x,z+.012);
        if(i%3===1)lime(x,z+.017,i,1.36);
        if(i%2)continue;
        const a=Math.atan2(z-v,u-x), w=.033*cos(a), h=.019+.021*abs(cos(i*25));
        const tx=x-.032*sin(a),tz=z-.032*cos(a);
        const wall=dock?[0xd4a04a,0xe5cbb0,0xa45032][i%3]:[0xefcc9b,0xae5a3b,0xe8caa3][i%3];
        house(tx,tz,a,w,.031,h,wall,i%4?color:iron,2,i);
        if(!dock){
          for(let k=0;k<4;k++)box(tx+.015*sin(a),tz+.015*cos(a),height(tx,tz)+h+k*.004,
            w*(1-.23*k),.004,.004,wall,a);
        }
        if(i%4 && density>.5)lime(x,z-.065,i,1.9);
      }
      if(dock){
        // Dry dock with travelling gantry and pitched sheds.
        for(let i=0;i<3;i++){
          const x=-.217+i*.047;
          box(x,-.459,level-.004,.045,.136,.041,0xa35943,0,'block');
          for(const s of [-1,1])put('tiles',iron,x+.012*s,level+.044,-.459,.027,.003,.14,0,-s*.45);
        }
        box(-.288,-.422,datum,.083,.236,.01,stone);
        for(let i=0;i<2;i++){
          const z=-.438-i*.08;
          for(const s of [-1,1])beam(-.28+.018*s,z,level,-.28,z,level+.068,.005,0x465965);
          beam(-.256,z,level+.063,-.365,z,level+.103,.005,0x465965);
          shaft(-.36,z,level+.048,.0006,.052,iron);
        }
      }else{
        // Church of St John and a tiled town wall overlooking the Nogat.
        const x=-.087,z=-.471,y=height(x,z);
        house(x,z,0,.126,.061,.053,0xab5741,color,3,2);
        for(const s of [-1,1])put('tiles',color,x,y+.071,z+s*.016,.048,.002,.136,PI/2,-s*-.78);
        box(x-.053,z,y,.036,.037,.092,color,0,'block');
        put('roof',iron,x-.053,y+.121,z,.03,.061,.03,PI/4);
        for(let i=0;i<12;i++)house(.017+i*.043,z+.046*sin(i*.36),0,.039,.05,
          .025+.019*abs(cos(i*11)),i%2?ivory:stone,color,2,i);
      }
    }
    if(id==='mir'){
      // Orchard paths, a small chapel across the park and a walk
      // behind the keep along the lake's edge.
      for(let j=0;j<=38;j++){
        const a=(j-19)*.043, x=.32*sin(a),z=-.139+.053*a*a;
        const b=a+.043,u=.32*sin(b),v=-.139+.053*b*b;
        beam(x,z,height(x,z)-.004,u,v,height(u,v)-.004,.011,0xc9ac79);
        if(j%3===1)lime(x,z-.013,j,1.17);
        if(j%6===0)lamp(x,z+.01);
      }
      const x=-.239,z=-.079,y=height(x,z);
      house(x,z,0,.061,.032,.036,0xab5441,iron,2,4,true);
      box(x+.021,z+.016,y,.021,.018,.051,0xb05238,0,'block');
      put('roof',iron,x+.021,y+.068,z+.016,.02,.036,.02,PI/4);
      shaft(x+.021,z+.016,y+.085,.0009,.015,0xd3ae52);
      box(x+.021,z+.016,y+.094,.009,.001,.001,0xd3ae52);
      for(const s of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<4;j++)
        lime(s*(.16+.021*i),.015+.026*j,i+j,1.06+.27*sin(i));
    }
    const number=red?56:id==='saare'?20:0;
    for(let i=0;i<number*density;i++){
      const x=(i%10-4.5)*.096+.02*sin(5*i),z=-.28-Math.floor(i/10)*.077+.012*sin(i);
      if(id==='saare' && (z<-.42 || abs(x+.034-.29*Math.round((x+.034)/.29))<.049) || id==='sound' && x<-.225 || id==='gauja' || abs(x)<.036)continue;
      const y=height(x,z);
      if(sea && y<datum+.007 || abs(y-height(x+.021,z))>.009)continue;
      const w=.041+.015*cos(5*i),h=red?.039:.021+.012*abs(sin(54*i));
      const wall=red?i%2?0xbe6442:0xcc8551:[0xeac080,0xbb6952,0xf1d7a4,0xbfc5b8][i%4];
      house(x,z,.082*sin(i),w,.031,h,wall,red?wood:i%2?0x8b4738:iron,2,i);
      if(red)for(const s of [-1,1])
        put('terrace',wood,x+s*w*.26,y+h+.013,z,.043,.003,.046,0,-s*.86);
    }
    const trees=id==='ghent'?58:id==='rova'||id==='gauja'?1610:810;
    const noise=i=>{const n=sin(i*148.81+1.48)*2387.71;return n-Math.floor(n);};
    for(let i=0;i<trees*density;i++){
      const r=(red||id==='gauja'?.169:.267)+.975*noise(i)**1.42;
      const x=r*cos(i*2.4),z=r*sin(i*2.4);
      const y=height(x,z);
      if(id==='mir' && x<-.185 && z<0 && z>-.12 || id==='ghent' && (z<.3 || x>.184) || id==='nogat' && z>0 && abs(x)<.11) continue;
      if((sea&&y<datum+.004) || abs(x)<.048 && z>0 || id==='ghent'&&x>.26 || (z<-.251 && z>-.62 && abs(x)<.49 && id!=='gauja' && id!=='mir' && !red))continue;
      if(id==='gauja' && z<-.11 && (abs(y-height(x,z-.012))>.009 || abs(y-height(x,z+.01))>.01))continue;
      const scale=(z>.12 && r<.32?.58:1)*(.95+1.18*noise(i+282))*(id==='gauja'&&z<-.11?.6:1);
      if(!red && id!=='ghent' && i%3===2)pine(x,z,i,scale*.043);
      else lime(x,z,i,scale*(red?1.52:1.21));
    }
  }
  return {id,sea,datum,terrain,draw,yaw,tilt,description:descriptions[id]};
}

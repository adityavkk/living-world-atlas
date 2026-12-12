import {addCyl,addCone,addPoly} from './primitives.js';
import {waterside} from './waterside-parts.js';
import {terrainStrips} from './nature-relief.js';
import {stripDiacritics} from './variants.js';

const {sin,cos,PI,abs,sqrt}=Math;
const sides=[-1,1],foam='waterFoam',sand='sandLight',ivory='marbleWarm';
const woods='forestDark',leaf='emerald',dark='basalt',wood='woodDark';
const sites={
  WS:['to-sua','lalomanu','alofaaga'], TO:['mapu'], NR:['anibare bay'],
  SC:['anse source','beau vallon'], SL:['river no. 2','banana islands'],
  LC:['marigot bay'], TT:['maracas bay'], JM:['negril'], BB:['bathsheba'],
  MG:['nosy be'], MH:['laura beach'], DO:['bahia de las aguilas'],
  GW:['orango islands','joao vieira'], BS:['exuma cays'], MZ:['bazaruto'], FJ:['yasawa islands']
};

export function islandProfileId(country,landmark){
  const name=stripDiacritics(landmark?.name).toLowerCase();
  return sites[country?.iso2]?.find(s=>name.startsWith(s));
}

// The scenic terrain and model share the same high-water contours.
export function beachLine(id,u){
  if(id==='lalomanu')return 6+59*u*u+3*sin(u*9);
  if(id==='maracas bay')return 23+38*u*u;
  if(id==='negril')return 27+24*cos(3*u);
  if(id==='bahia de las aguilas')return 25+44*u*u;
  return 17+31*u*u+9*sin(u*6);
}

export function islandProfile(ctx){
  const id=islandProfileId(ctx.country,ctx.landmark);
  if(!id)return false;
  ctx.palette={};
  addCyl(ctx,.146,.15,.012,ctx.hi?42:24,id==='alofaaga'||id==='bathsheba'?'oceanDeep':'turquoise');
  const p=waterside(ctx);
  // Sculpted sections sweep around an irregular rim. Points are ordered
  // from submerged toe to crest, including overhangs and inner cave walls.
  let serial=0;
  function sweep(n,profile,materials,outward=true){
    const skin=terrainStrips(ctx,'shore:'+id+':'+ctx.detail+':'+serial++);
    let prev;
    for(let j=0;j<=n;j++){
      const row=profile(j/n).map(([x,z,y])=>[x/1000,y/1000,z/1000]);
      skin.join(prev,row,materials,outward);
      prev=row;
    }
    skin.finish();
  }
  const clump=(x,z,y,w,d,h,m,a=0)=>addPoly(ctx,'icosa',.001,m,x/1000,y/1000,z/1000,w,h,d,a);
  function ridge(x,z,w,d,h,phase=0,colour=leaf){
    const bare=colour===sand;
    sweep(ctx.hi?32:16,t=>{
      const a=2*PI*t,f=1+.055*sin(a*5+phase)+.027*cos(a*9);
      const at=(r,b)=>[x+w*(r*sin(a)*f+.24*(1-r)*sin(phase)),z+d*(r*cos(a)*f-.17*(1-r)),b];
      const rib=h*(.07*sin(a*3+phase)+.04*cos(7*a));
      return [at(1,8),at(.96,15),at(.75,15+h*.29+rib),at(.43,15+h*.72+rib),at(.18,15+h*.94+rib*.36),at(.002,15+h)];
    },bare?[sand,ivory,sand,'travertineLt',ivory]:[sand,woods,colour,colour,'emeraldLt']);
    if(!bare)for(let i=0;i<(ctx.hi?28:11);i++){
      const a=i*2.4+phase,r=.23+.59*abs(sin(17*i));
      clump(x+w*(r*sin(a)+.24*(1-r)*sin(phase)),z+d*(r*cos(a)-.17*(1-r)),
        14+h*(1.16-1.19*r),w*(.112+.042*cos(i)),d*(.14+.05*sin(i)),4+h*(.08+.03*sin(i)),i%3===0?woods:colour,a);
    }
  }
  // A continuous beach with swash, high water mark and dry backshore.
  function beach(cx,span,curve,depth,back=leaf){
    sweep(ctx.hi?46:23,t=>{
      const u=2*t-1,x=cx+u*span,z=curve(u),d=depth*(.26+.74*sqrt(1-u*u));
      const taper=Math.min(1,(1-abs(u))*19);
      return [[x,z+4,8],[x,z,10+3*taper],[x,z-d*.4,10+9*taper],[x,z-d*.6,10+11*taper],[x,z-d*.84,10+12*taper],[x,z-d,8]];
    },['saltMirror',ivory,sand,back,back]);
    for(let j=0;j<21;j++){
      const u=(j-10)/11,x=cx+span*u;
      p.oval(x,curve(u)+2,12.7,span*(.045+.016*cos(3*j)),.86+.48*sin(j),.89,foam,-Math.atan((curve(u+.02)-curve(u-.02))/(.04*span)));
    }
  }
  function sail(x,z,s,m){
    p.oval(x,z,13,16*s,4*s,3.4*s,m);
    p.slab(x,z,15,21*s,6*s,1.4*s,ivory);
    p.round(x,z,15,.6*s,34*s,wood);
    for(const k of sides){
      const sail=addCone(ctx,.007*s,k>0?.029*s:.023*s,3,k>0?'whitewash':ivory,
        (x+6.4*k*s)/1000,(15+4*s)/1000,z/1000,0,0,k*.22);
      sail.scale.z=.12;
    }
  }
  function village(x,z,i){
    const m=['roseStone','whitewash','pastelBlue','ochrePlaza'][i%4];
    p.slab(x,z,9,17,13,19,m);
    p.roof(x,z,28,20,16,6,i%2?'terracottaDk':'slateRoof');
    p.slab(x,z+6.5,19,4,1,8,wood);
    for(const s of sides)p.slab(x+s*5,z+6.5,23,3,1,3,'windowAmber');
  }
  function turtle(x,z,s){
    p.oval(x,z,18,6*s,8*s,4*s,'olive');
    p.oval(x,z+8*s,18,2.1*s,2.8*s,2*s,woods);
    for(const d of sides){
      p.oval(x+d*6*s,z+2*s,17,2*s,6*s,1.35*s,woods,d*.8);
      p.oval(x+d*4*s,z-6*s,17,2*s,3*s,1.2*s,woods,-d*.39);
    }
  }
  if(id==='to-sua'){
    // Bury the garden outskirts in the mainland. On the seaward side
    // cut the profile short where it meets the basalt escarpment.
    const lip=a=>69-11*cos(a)+3*sin(5*a)+2*cos(9*a);
    const rim=(a,r,h)=>{
      const w=3.5*cos(7*a)+1.8*sin(13*a)+4*sin(3*a);
      return [sin(a)*(r+w),cos(a)*(.94*r+w),h];
    };
    sweep(ctx.hi?88:44,t=>{
      const a=t*PI*2,h=lip(a),at=(r,y)=>rim(a,r,y);
      const arch=Math.sqrt(Math.max(0,1-((a-2.52)/.36)**2));
      const sill=21+24*arch+2*sin(11*a);
      const lawn=(r,y)=>{
        const [x,z]=at(r,y);
        return [Math.min(x,98+1.6*sin(z*.09)+.025*(r-110)),z,y];
      };
      // Carry turf down the outer shoulder. Keep the basalt skirt below
      // the mainland even where the garden walk turns uphill.
      return [lawn(141,7),lawn(134,44-10*cos(a)),lawn(119,59-11*cos(a)),lawn(112,64-11*cos(a)),
        at(86,h-2),at(68,h),at(61,h-4),at(59,h-10),at(61,h-16),
        at(58+sin(17*a),sill+5),at(57,sill),at(62+17*arch,sill-5),at(63+18*arch,7)];
    },[dark,'emeraldLt','emeraldLt','emeraldLt','emeraldLt',leaf,woods,dark,'volcanicAsh',dark,'archShadow','pitchTar']);

    // The upper lava flow breaks into a lower wave-cut bench, with
    // irregular channels and rock pools just above the reach of the surf.
    const scarp=z=>104+3*sin(.083*z)+1.8*cos(.24*z);
    const toe=z=>scarp(z)+(25+5*cos(.13*z)+2*sin(.55*z))*Math.max(0,1-(z/97)**4);
    sweep(ctx.hi?88:42,t=>{
      const z=194*(.5-t),x=scarp(z),lip=toe(z);
      const h=62-.1*z+1.4*sin(.47*z),joint=2.8*sin(.58*z);
      const point=(u,y)=>[u,z,y];
      return [point(lip+2,6),point(lip-1,16+sin(.37*z)),point(.6*lip+.4*x,18),
        point(x+3,19+joint),point(x,27+joint),point(x+3,31+joint),
        point(x+1,h-10+joint),point(x-1,h-4),point(x-4,h),point(91,h-1),point(85,h-10)];
    },['pitchTar',dark,'pitchTar','pitchTar',dark,'pitchTar',dark,woods,'emeraldLt','emeraldLt']);
    for(const [x,z,w,d] of [[119,-49,5,8],[116,-25,4,5],[121,4,7,11],[116,39,5,6],[114,58,3,6]]){
      p.oval(x,z,18,w,d,1.1,'turquoise',sin(z)*.4);
      p.oval(x+1,z-1,19,1,d*.42,.42,'saltMirror');
    }
    for(let j=-16;j<=16;j++){
      const z=j*4.8,x=toe(z);
      p.rock(x-2,z,14,4+2*sin(j),5,4+3*cos(j*2),'pitchTar');
      p.oval(x+3,z,13,3+sin(j),5+2*cos(j),.95,foam,.37*sin(j*4));
      if(j%3===0)p.oval(x+9,z+3,12.9,1,6+2*cos(j),.55,'saltMirror',.35*cos(j));
    }
    // A sheltered, brighter lens of water inside the shadowed undercut.
    sweep(ctx.hi?60:30,t=>{
      const a=2*PI*t;
      return [rim(a,61,13),rim(a,49,13.6),[0,0,13.8]];
    },['oceanDeep','turquoise']);
    // Garden walk sweeps past the head of the stairs and out to the bluff.
    const walk=(a,r)=>{
      const d=r+6*sin(3*a);
      return rim(a,d,lip(a)+.9-(d-68)/9);
    };
    sweep(ctx.hi?74:38,t=>{
      const a=4.46*t-.56;
      return [walk(a,80),walk(a,87)];
    },['travertine'],false);
    p.slab(0,-67,79,17,27,2,'woodWarm');
    p.slab(0,-34,14,31,20,2,wood);
    for(let j=0;j<7;j++)p.slab(0,-43+3*j,16,32,2.8,1,'woodWarm');
    for(const s of sides){
      p.truss([s*5,-31,16],[s*5,-55,86],1.8,2,wood);
      for(const u of sides)p.round(13*s,-34+7*u,9,1.35,6,wood);
      for(const z of [-56,-66,-77])p.round(8*s,z,80,.8,7,wood);
      p.slab(8*s,-66,87,1.3,23,1.4,wood);
    }
    for(let j=0;j<17;j++)p.slab(0,-32-j*1.303,19+3.8*j,11,2,1.35,'woodWarm');
    // Clusters of draping roots and spreading fern fronds at the lip.
    for(let i=0;i<(ctx.hi?65:30);i++){
      const a=(i*2.4)%(2*PI),h=lip(a);
      if(abs(a-PI)<.21)continue;
      const [x,z]=rim(a,64+4*sin(8*a),h);
      const size=4+2*sin(i*4)+2*cos(5*a);
      clump(x,z,h-3,5+size,5,size+3,i%3?woods:leaf,a);
      if(i%3===0){
        const end=rim(a+.04,56,h-17-size*2);
        p.truss([x,z,h-2],end,1.4,1.7,woods);
        clump(...end,2,2,4,leaf,a);
      }
      if(ctx.hi&&i%2===0)for(let j=0;j<7;j++){
        const b=a+j*2.4;
        const frond=clump(x+4*sin(b),z+4*cos(b),h+size,1.45,6,.9,j%3?leaf:'emeraldLt',b);
        frond.rotation.order='YXZ';
        frond.rotation.x=-.35-.25*sin(j);
      }
    }
    for(const [a,scale] of [[-2.85,.6],[-2.54,.34],[-1.89,.48],[-1.67,.63],[-1.13,.38],[.91,.43],[2.24,.58],[2.4,.34],[2.68,.47]]){
      const [x,z]=rim(a,106,0);
      p.tree(x,z,55-11*cos(a),'palm',scale);
    }
    // Low beds in the gaps between the taller palms.
    if(ctx.hi)for(let j=0;j<44;j++){
      const a=j*2.4;
      if(cos(a)>.63||cos(a)<-.97||sin(a)>.84)continue;
      const [x,z]=rim(a,108+8*sin(j*6.9),0);
      clump(x,z,63-11*cos(a),9+4*sin(j),6,5+3*sin(j*4),j%3?leaf:woods,a);
      if(j%4===0)for(let i=0;i<3;i++){
        clump(x+3*i-3,z+sin(i)*2,67+3*sin(j*4)-11*cos(a),1.4,1.2,1.6,i?'vermilion':'gold');
      }
    }
    for(const x of [-18,7,24])p.oval(x,9*sin(x),14,6,.68,.34,'saltMirror');
    return true;
  }
  if(id==='alofaaga'||id==='mapu'){
    const lava=id==='alofaaga',m=lava?dark:'limestone';
    const edge=x=>29+11*sin(.046*x)+6*cos(.107*x);
    sweep(ctx.hi?64:30,t=>{
      const x=232*t-116,z=edge(x),b=23+3*sin(1.4*x),back=-95+42*(2*t-1)**2;
      return [[x,z+4,7],[x,z,b],[x,z-7,b+2],[x,z-41,31],[x,back+10,36],[x,back,7]];
    },[m,'volcanicAsh',m,lava?dark:'travertine',woods]);
    for(let i=-10;i<=10;i++){
      const x=i*10.8,z=edge(x)+3*sin(i*4);
      p.rock(x,z,16,9,11,10+5*cos(i),m);
      p.oval(x,z+11,13,10+3*sin(i),3+2*cos(i),1.5,foam,i*.33);
      if(i%2===0)p.tree(x,-47+8*sin(i),28,i%3?'palm':'tropical',.32+.12*cos(i));
    }
    const jets=lava?[[-70,37],[-13,105],[55,60]]:Array.from({length:8},(_,j)=>[-92+26*j,27+31*abs(sin(j*4))]);
    for(const [x,h]of jets){
      const z=edge(x)-12;
      p.oval(x,z,29,10,9,3,'pitchTar');
      for(let i=0;i<(ctx.hi?13:6);i++){
        const a=i*2.4+x,k=h*(.38+.62*abs(cos(i*3.88)));
        let last=[x,z,27];
        for(let j=1;j<=4;j++){
          const r=j*j*(.71+.35*sin(i)),next=[x+r*cos(a),z+r*sin(a),27+k*(1-(1-j*.25)**2)];
          p.truss(last,next,4.8-j,4.8-j,i%3?foam:'iceBlue');
          last=next;
        }
        p.oval(last[0]+3*cos(a),last[1]+3*sin(a),last[2]-3,1,1,1.54,foam);
      }
    }
    return true;
  }
  if(id==='lalomanu'){
    const shore=u=>beachLine(id,u);
    beach(0,122,shore,76);
    ridge(-28,-73,76,42,47,1);
    for(let i=-2;i<=2;i++){
      const x=i*34,z=shore(x/122)-26-6*sin(i*4);
      p.slab(x,z,17,25,18,4,'woodWarm');
      for(const s of sides)for(const k of sides)p.round(x+s*10,z+k*6,21,1,12,wood);
      for(let j=0;j<3;j++)p.round(x,z,32+j*3,12-j*4,4,i%2?'woodWarm':'ochrePlaza',16-j*4);
      if(ctx.hi)for(const s of sides)p.slab(x+s*10,z,28,1,13,3.8,'ochrePlaza');
      p.tree(x+15,z-6,17,'palm',.63+.16*cos(i));
    }
    p.canoe(16,58,31,'crimson');
    // Irregular reef heads separated by deeper blue channels.
    for(const [x,z] of [[-89,69],[-68,89],[-23,106],[59,94],[84,79]]){
      for(let i=0;i<(ctx.hi?8:4);i++){
        const k=cos(i*3.7+x),u=x+11*cos(2.4*i),v=z+7*sin(2.4*i);
        clump(u,v,11.7,7+2*k,4,2.5+k,i%3?'saltMirror':'olive',k);
        if(i%3===0)p.oval(u,v+4,12.34,6,1,.54,foam,k*.46);
      }
    }
    return true;
  }
  if(id==='anse source'||id==='beau vallon'||id==='anibare bay'||id==='bathsheba'){
    const rose=id==='anse source',market=id==='beau vallon',spire=id==='anibare bay';
    beach(0,119,u=>beachLine(id,u),76);
    ridge(32,-59,70,52,market?70:38,3);
    for(const [x,d,h] of [[-78,38,.38],[-61,45,.56],[-30,41,.45],[-16,47,.34],[13,40,.51],[59,36,.48],[72,30,.39]]){
      p.tree(x,beachLine(id,x/119)-d,17,'palm',h);
    }
    if(market)for(let j=0;j<3;j++){
      const x=-43+23*j,z=-6-5*sin(j*3.6);
      const m=['vermilion','slateBlue','emerald'][j];
      p.slab(x,z,14,20,13,8,'woodWarm');
      for(const k of sides)for(const s of sides)p.round(x+9*k,z+6*s,19,.83,12,wood);
      p.roof(x,z,30,23,18,5,m);
      p.slab(x,z+8.5,28,23,1,3,m);
      if(ctx.hi)for(let i=-2;i<=2;i++){
        p.slab(x+4.5*i,z+9,28,2,1,3,ivory);
        p.oval(x+3.5*i,z+4,23,1.5,3,1.1,j===1?'graniteLt':j?'gold':'crimson',.4);
      }
    }
    const stones=rose?[[-77,8,36,72],[-44,22,19,43],[67,20,43,53],[96,38,22,32],[22,74,17,17]]:
      market?[[-90,25,28,36],[84,15,27,42],[97,48,17,22]]:
      spire?[[-91,61,12,17],[-74,57,7,24],[-62,45,14,40],[-55,61,8,14],[-39,76,8,22],
        [-16,32,6,20],[20,52,9,19],[39,57,15,49],[58,60,11,26],[70,44,7,15],[83,73,7,10]]:
      [[-67,37,30,51],[23,55,42,64],[83,14,22,30]];
    for(const [x,z,r,h] of stones){
      const mushroom=!rose&&!market&&!spire;
      const m=rose?'dolomitePink':market?'graniteLt':'limestone';
      sweep(ctx.hi?38:17,t=>{
        const a=t*2*PI,k=1+.125*sin(3*a+x)+.09*sin(7*a)+.047*cos(12*a+x);
        const lean=.34*sin(x),top=.84+.09*cos(4*a+x);
        if(spire){
          const pt=(s,b)=>[x+r*(sin(a)*s*k+lean*b),z+r*.78*cos(a)*s*k,8+b*h];
          return [pt(1.22,0),pt(.73,.24),pt(.91,.44),pt(.56+.24*sin(x),top),pt(.33,top+.06),pt(.001,1)];
        }
        const pt=(s,b)=>[x+r*(sin(a)*s*k+lean*b),z+r*.78*cos(a)*s*k,8+b*h];
        return [pt(.84,0),pt(mushroom?.42:.96,.31),pt(mushroom?1.09:.91,.56),pt(.68+.12*sin(x),.82+.05*cos(3*a+x)),pt(.35,.97),pt(.001,1)];
      },['granite',m,m,m,m]);
      for(const s of sides)p.oval(x+s*r*.45,z+r*.81,13,r*.53,2,1,foam);
    }
    if(market)for(let j=0;j<4;j++){
      const x=19+j*7,z=7+3*cos(j*2);
      p.round(x,z,15,3,9,'woodWarm',1.8);
      p.round(x,z,23,3.2,1.5,ivory);
    }
    return true;
  }
  if(id==='river no. 2'){
    // Two opposing spits leave the sinuous river mouth open to the sea.
    for(const s of sides){
      ridge(57*s,-60,57,46,s<0?85:61,s*.6);
      sweep(ctx.hi?33:18,t=>{
        const z=-75+144*t,x=31*sin(6*t)-12,u=x+s*(8+9*t),v=s*(98+14*sin(PI*t));
        return [[u,z,7],[u+3*s,z,14],[u+12*s,z,18],[v,z,19],[v+4*s,z,7]];
      },s>0?['saltMirror',ivory,sand,sand]:[sand,sand,ivory,'olive'],s>0);
      for(let i=0;i<6;i++)p.tree(s*(62+19*sin(i*9)),i*9-23,18,'tropical',.52);
    }
    p.canoe(-4,88,27,'slateBlue');
    return true;
  }
  if(id==='banana islands'||id==='marigot bay'||id==='maracas bay'||id==='negril'){
    const cove=id==='marigot bay',fishing=id==='banana islands',cliff=id==='negril';
    if(fishing){
      ridge(-48,-57,67,47,64,.23);
      ridge(75,-12,40,80,48,1);
      beach(-43,72,u=>29+u*9,75);
      for(let j=0;j<4;j++)village(-85+j*24,6,j);
      for(let i=0;i<18;i++)p.slab(-81+6*i,16+2*sin(i),17,5,4,2,'limestone');
      for(let i=0;i<3;i++)p.canoe(19-i*38,67+20*sin(i*4),17,i%2?'gold':'vermilion');
    }else if(cove){
      ridge(72,-48,54,56,78,2);
      ridge(-74,-47,56,64,62,-1);
      ridge(0,-89,60,35,39,.1);
      beach(-46,64,u=>39+16*sin(u*2.4),37);
      beach(67,56,u=>34+4*cos(u*4),53,'olive');
      for(const x of [-93,-82,-64,-57,-31,-16,1])p.tree(x,22+16*sin((x+46)*.0375),16,'palm',.39+.12*cos(x));
      for(let i=0;i<4;i++)village(35+i*20,15+8*cos(i),i);
      p.slab(60,37,16,75,5,1.6,'woodWarm');
      for(let j=0;j<9;j++)p.round(25+j*9,37,8,.84,11,wood);
      p.slab(61,30,15,5,14,2,wood);
      sail(0,-24,1.25,'slateBlue');sail(36,63,.86,'crimson');sail(-42,87,.63,'woodWarm');
    }else if(cliff){
      beach(-25,90,u=>beachLine(id,u),66);
      for(let i=0;i<4;i++){
        const x=40+i*20,z=i*21-50;
        p.rock(x,z,31,36,26,36,'limestone');
        p.oval(x,z,58,23,18,10,'olive');
        p.oval(x,z+20,19,10,6,16,'archShadow');
      }
      for(let i=0;i<8;i++)p.tree(-92+i*14,24*cos((i*14-67)/30)-12,15,'palm',.59+.14*sin(i));
      sail(-55,78,.82,'whitewash');
    }else{
      beach(0,119,u=>beachLine(id,u),75);
      for(let i=-2;i<=2;i++)ridge(38*i,-58+5*i*i,44,49,78-5*i*i+17*sin(i*5),i);
      for(let i=-3;i<=3;i++){
        village(i*24,4+.002*i*i*576,i+4);
        p.slab(i*24,13+.002*i*i*576,23,19,6,2,i%2?'crimson':'emerald');
      }
      for(let j=0;j<6;j++)p.tree(j*29-75,3,15,'palm',.67);
    }
    return true;
  }
  if(id==='nosy be'||id==='laura beach'||id==='bahia de las aguilas'){
    if(id==='nosy be'){
      ridge(22,-44,93,72,87,.57,woods);
      beach(-15,102,u=>49+7*sin(8*u),77);
      for(let i=0;i<10;i++)p.tree(-94+i*20,14+9*cos(i),15,'tropical',.75+.34*cos(i*4));
      // Dark fur, pale ear tufts and long arched tail of a black lemur.
      p.oval(-31,43,28,7,6,11,'pitchTar');
      p.oval(-31,47,39,6,5,6,'pitchTar');
      for(const s of sides){
        p.oval(-31+s*6,47,40,2,2,3,'graniteLt');
        p.oval(-31+s*2,51,40,.9,.9,1,'gold');
      }
      for(let i=0;i<13;i++)p.oval(-31-i*2,40,23+15*sin(.22*i),2,2,3,'pitchTar');
    }else if(id==='laura beach'){
      beach(0,117,u=>26-48*u+13*sin(5*u),52);
      for(let i=-4;i<=4;i++){
        const x=i*23;
        p.tree(x,3-48*x/117+13*sin(5*x/117),17,i%3?'broadleaf':'palm',.69+.17*sin(i));
      }
      p.canoe(43,46,35,'woodWarm');
      p.oval(43,58,14,26,2,2,'woodDark');
      for(const x of [30,56])p.slab(x,52,15,1.6,15,1.3,'woodWarm');
    }else{
      beach(0,117,u=>beachLine(id,u),78,'olive');
      ridge(-48,-59,68,39,37,0,'olive');
      for(let j=-4;j<=4;j++)p.rock(85+8*sin(j),j*15-13,21,20,17,16+6*cos(j),'travertineLt');
      for(let i=0;i<17;i++)clump(-82+10*i,-18+20*cos(i*3),19,8,9,6,'olive');
    }
    return true;
  }
  if(id==='orango islands'||id==='joao vieira'){
    const hippo=id==='orango islands';
    beach(0,116,u=>(hippo?0:31)+25*sin(u*3),73,'olive');
    for(let i=0;i<15;i++){
      const x=i*13-91,z=(hippo?-39:-8)+25*sin(x*3/116);
      p.tree(x,z,16,'tropical',.6+.28*cos(i));
    }
    if(hippo){
      for(let j=0;j<3;j++){
        const x=-51+48*j,z=34+32*sin(j);
        p.oval(x,z,12,15,24,13,'cocoaHill');
        p.oval(x,z+16,21,11,10,8,'cocoaHillLt');
        p.oval(x,z+26,17,12,9,6,'cocoaHill');
        for(const s of sides){
          p.oval(x+s*8,z+12,28,2,2,3,'cocoaHill');
          p.oval(x+s*5,z+22,26,1,1,1,'pitchTar');
          p.oval(x+s*5,z+30,22,2,2,1,'pitchTar');
        }
      }
    }else for(let j=0;j<7;j++)turtle(-77+j*24,9+25*sin((j*24-77)*3/116)+3*cos(j),1+.24*cos(j));
    return true;
  }
  if(id==='yasawa islands'){
    for(const [x,z,w,h]of [[-83,-33,43,71],[-13,-65,54,104],[63,-50,44,57],[91,18,33,35]]){
      ridge(x,z,w,42,h,x/51);
    }
    beach(-23,78,u=>20+23*cos(3*u),82);
    p.rock(-79,6,34,24,26,31,'limestone');
    p.oval(-79,26,19,10,7,18,'archShadow');
    sail(57,66,1.43,'woodDark');
    return true;
  }
  if(id==='bazaruto'){
    for(let j=0;j<3;j++)ridge(-62+j*48,-53+j*18,56,51,25+11*j,j*2,sand);
    beach(-36,74,u=>51+26*sin(u*3),37);
    for(const s of sides){
      const x=27+27*s;
      p.oval(x,65,13,9,22,6,'granite');
      p.oval(x,84,14,7,9,4,'graniteLt');
      for(const t of sides)p.oval(x+t*5,43,13,4,8,2,'granite',-t*.79);
    }
    return true;
  }
  // Exuma: a pass through long low cays and branching white tidal banks.
  for(const [x,z,w,d]of [[-64,-57,60,21],[38,-76,53,14],[83,15,36,26],[-72,51,43,19]]){
    ridge(x,z,w,d,9,x*.08,'olive');
  }
  for(let i=-1;i<=1;i++)beach(i*14,57,u=>24+i*23+17*cos(u*3+i),13,ivory);
  sail(-27,-23,.74,'gold');
  return true;
}

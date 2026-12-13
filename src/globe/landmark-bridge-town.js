import { serraDoPilar } from './serra-do-pilar.js';
import { douroStreets } from './harbour-neighbourhoods.js';
import { douro, douroHalfWidth } from './river-courses.js';
// Frontages follow the same centre line as bridgeGround in city-bridges.
// The first pair of elevations are the landing and quay respectively.
const towns = {
  porto_bridge: {
    half: douroHalfWidth(0), end: .137, landing: .102, quay: .036,
    walls: [0x507d92,0xeab75c,0xd77258,0xf6ddb4,0x4d9690,0xa84939],
    tile: [0xb84c2b,0xce633d,0x9a4633,0xc98055,0x79443a,0x8b4b36], bays: .028, floor: .012
  },
  ljubljana_bridge: {
    half: .057, bend: -.039, end: .0675, landing: .044, quay: .044,
    walls: [0xf4dfad,0xe8ac88,0xe7e3c8,0xc7d9bb,0xf0c777,0xdda08d],
    tile: [0x526f70,0x997063,0x6c6060], bays: .044, floor: .016
  },
  prizren_bridge: {
    half: .059, bend: -.057, end: .074, landing: .036, quay: .036,
    walls: [0xe9dcbb,0xfdf2dc,0xc29b70,0xf0c899,0xdeb17c],
    tile: [0x9c4128,0xd06a44,0xab512c], bays: .033, floor: .014
  },
  skopje_bridge: {
    half: .092, bend: .061, end: .106, landing: .036, quay: .036,
    walls: [0xe9c093,0xeacda8,0xdd975c,0xfae1bd,0xd5b282],
    tile: [0x9a5034,0xbd7443,0xad5632], bays: .036, floor: .014
  }
};

const { sin,cos,abs,min,max,hypot,PI } = Math;
const cream=0xf6e4c8, timber=0x69422f, iron=0x3e4544;
const awnings=[0xbc5136,0x3e7873,0x34728b,0xe4a439];

export function quayEdge(id,side,z) {
  if (id==='porto_bridge') return douro(z)+side*douroHalfWidth(z);
  const site=towns[id], t=min(1,max(0,(abs(z)-.13)/.4));
  return side*site.half+site.bend*sin(z*4.9)*t*t*(3-2*t);
}

export function bridgeTown(id,street) {
  const site=towns[id];
  if (!site) return;
  const { put,height,density,seaLevel,phase }=street;
  const porto=id==='porto_bridge', lj=id==='ljubljana_bridge', skopje=id==='skopje_bridge';
  const ottoman=!porto&&!lj, rich=density>0.75;
  const sample=(i,j)=> {
    const value=sin(phase+43.089*i+17.276*j)*30251.542;
    return value-Math.floor(value);
  };
  const bank=(side,z)=>quayEdge(id,side,z);
  const angle=(side,z)=>Math.atan((bank(side,z+.003)-bank(side,z-.003))/.006);
  const clear=lj ? .054 : .034;

  function lamp(x,z,y=height(x,z)) {
    put('terrace',iron,x,y+.009,z,.0016,.021,.0016);
    put('streetlight',0xffd78c,x,y+.021,z,.004,.005,.004);
    put('terrace',iron,x,y+.024,z,.0045,.0012,.0045);
  }

  function tree(x,z,size) {
    const y=height(x,z);
    if(y<seaLevel+.002) return;
    put('trunk',timber,x,y+size*.48,z,.003,size*1.48,.003);
    put('crown',x*z>0?0x698e47:0x43754a,x,y+size*1.4,z,size*.79,size,size*.78,x*118);
  }

  // Connect each bridge end to its uphill street. Short segments follow
  // actual relief, including the change in grade beyond Porto's high deck.
  function approach(side) {
    const count=rich?30:18, step=(.535-site.end)/count;
    let last=site.landing;
    for(let i=0;i<count;i++) {
      const x=side*(site.end+(i+.5)*step);
      const next=height(x+side*step/2,0)+.001;
      const pitch=Math.atan2(side*(next-last),step);
      const w=hypot(step,next-last)+.0004;
      const y=(last+next)/2;
      put('terrace',porto?0x8d887e:0xd8c5a9,x,y-.0025,0,w,.005,.029,0,pitch);
      for (const s of [-1,1]) {
        put('terrace',0xead9bf,x,y-.001,s*.017,w,.004,.005,0,pitch);
        if(porto) put('terrace',iron,x,y+.0005,s*.004,w,.001,.001,0,pitch);
      }
      last=next;
    }
    for(let j=0;j<5;j++) lamp(side*(.162+.078*j),j%2?.022:-.022);
  }

  // Local x is perpendicular to the river. The shopfronts face inwards.
  // Test all four corners so a house on a slope cannot float over its lane.
  function house(side,x,z,d,w,floors,seed,front,turn) {
    const c=cos(turn),s=sin(turn);
    const part=(kind,color,u,y,v,a,h,b,roll=0)=>{
      put(kind,color,x+c*u+s*v,y,z-s*u+c*v,a,h,b,turn,roll);
    };
    const grade=height(x,z);
    let low=grade,high=grade;
    for(const u of [-d/2,d/2]) for (const v of [-w/2,w/2]) {
      const y=height(x+c*u+s*v,z-s*u+c*v);
      low=min(low,y);high=max(high,y);
    }
    if(low<seaLevel+.003 || high-low>.039) return;
    const base=low-.004,top=high+site.floor*floors;
    const palette=site.walls;
    const color=palette[Math.floor(seed*palette.length)];
    const tile=site.tile[Math.floor(sample(x*91,z)*site.tile.length)];
    const face=-side*d/2;
    part(lj?'house':'block',color,0,(base+top)/2,0,d,top-base,w);
    if (high-low>.003) {
      part('terrace',0x9b8268,0,(high+base)/2,0,d+.002,high-base+.002,w+.001);
    }
    const roof=sample(z*61,x*47);
    const run=d/2+.002, rise=run*(lj ? .49+.22*seed : porto ? .32+.43*roof : .65);
    if (rich || front) part('terrace',cream,0,top,0,d+.003,.002,w+.002);
    if(porto && roof<.18) {
      // Enclosed roof terraces and small, set-back whitewashed penthouses.
      part('terrace',0xc79a76,0,top+.001,0,d,.002,w);
      for(const k of [-1,1]){
        part('terrace',cream,k*(d-.002)/2,top+.003,0,.002,.006,w);
        part('terrace',cream,0,top+.003,k*(w-.002)/2,d,.006,.002);
      }
      part('block',cream,side*d*.21,top+.007,0,d*.48,.012,w*.68);
      part('tiles',tile,side*d*.21,top+.014,0,d*.55,.002,w*.75,side*.14);
    } else {
      // Two roof planes meet along a terrace. A smaller solid attic seals
      // the end gables, especially at the interrupted corners of each block.
      part('terrace',tile,0,top+rise*.25,0,d*.61,rise*.52,w);
      for(const k of [-1,1]) {
        part('tiles',tile,k*run/2,top+rise/2,0,hypot(run,rise)+.0006,.0025,w+.001,-k*Math.atan2(rise,run));
      }
      if(seed>.5 && rich) part('terrace',0x9a5a43,side*d*.14,top+rise*.88,w*.25,.004,.012,.005);
      if(porto && roof>.63 && (front || rich)) {
        const attic=top+rise*.76;
        part('block',cream,face*.53,attic,0,d*.32,.01,w*.44);
        part('tiles',tile,face*.53,attic+.006,0,d*.39,.002,w*.51,side*.19);
      }
    }
    if (lj) {
      // Pale bands, projecting bays and small copper lanterns along the
      // Ljubljanica. Vary cornice height without breaking the shared eave.
      for(let j=1;j<floors;j++)part('terrace',cream,0,high+j*site.floor,0,d+.0016,.0014,w+.0018);
      const h=top-high-.014;
      if (seed<.44 && h>.01) {
        part('house',cream,face-side*.002,top-h*.5,0,.009,h,w*.42);
        part('terrace',tile,face-side*.002,top,0,.011,.002,w*.49);
      }
      if (seed>.87 && z<0) {
        part('turret',cream,face*.7,top+.003,.19*w,.006,.017,.006);
        part('bazaarDome',0x47887a,face*.7,top+.011,.19*w,.007,.009,.007);
        part('pine',iron,face*.7,top+.022,.19*w,.0014,.01,.0014);
      }
    }
    if (!front) return;
    const door=face-side*.0008;
    part('terrace',0x493932,door,high+.005,0,.002,.01,w*.37);
    if (porto) {
      if (seed<.33 || seed>.81) {
        const blue=seed<.33 ? 0x29608d : 0x32848a;
        for(let j=2;j<floors;j++) {
          part('terrace',blue,door,high+j*site.floor,0,.002,.003,w);
          part('terrace',cream,door,high+j*site.floor+.002,0,.003,.001,w);
        }
      }
      part('terrace',cream,door,high+.016,0,.005,.0016,w*.8);
      part('terrace',iron,door-side*.002,high+.019,0,.001,.0013,w*.8);
      if(rich) for(const k of [-1,1]) part('terrace',iron,door-side*.002,high+.017,k*w*.35,.001,.004,.001);
    } else {
      part('terrace',cream,door,top-.011,0,.003,.002,w);
      for(const k of [-1,1]) part('terrace',cream,door,(high+top)/2,k*w*.45,.003,top-high,.002);
    }
    if(seed<.6) {
      const paint=awnings[Math.floor(seed*6)];
      part('terrace',paint,door-side*.004,high+.011,0,.009,.0015,w*.75,side*.26);
      if (rich) part('terrace',cream,door-side*.008,high+.009,0,.001,.002,w*.75);
    }
  }

  // The church and cloister share a terrace high above the Gaia bank.
  // Circular plans and balcony based on Visit Porto's Serra do Pilar entry.
  const pilar=(x,z)=>porto && x>.176 && x<.414 && abs(z+.217)<.113;
  function streets(side,dir) {
    const front=dir>0;
    const pitch=site.bays;
    // Only the quay shops follow the bend in Porto. Its hillside is
    // drawn from the street and building polygons in mappedDistrict.
    for(let lane=0;lane<(porto?1:7);lane++) {
      const distance=(porto ? .082 : .048)+lane*.062;
      if(lane>0 && lane%2===1 && !rich && lane>3) continue;
      const spacing=lane===0 ? pitch : .046;
      const start=lane===0 && !porto ? .142 : clear+.004;
      // Vary the narrow plots without breaking the shared frontage.
      const boundary=i=>start+spacing*(i+(porto && i>0 ? .54*(sample(i*dir,lane+side*9)-.5) : 0));
      for(let i=0;i<16;i++) {
        const lo=boundary(i),hi=boundary(i+1);
        const z=dir*(lo+hi)/2;
        if(abs(z)>.532)break;
        const q=sample(i+11*side+7*dir,lane);
        const x=bank(side,z)+side*(distance+.006*(q-.5));
        const r=hypot(x,z);
        if(r>.536 || r<.158 || pilar(x,z))continue;
        if(lj && dir<0 && lane===0 && side===1 && i<4)continue;
        if(abs(abs(z)-.254)<spacing*.45 && lane>0) {
          if(lane%2===0)tree(x,z,.022);
          continue;
        }
        if(lane>0 && i%4===1 && q<.27) { tree(x,z,.023);continue; }
        const d=lane===0?(porto ? .032 : .037):.039+.008*sample(i+side,lane);
        const levels=front?2+Math.floor(q*1.8):2+Math.floor(q*2.8);
        const floors=levels+(porto&&side<0&&!front?1:0)+(lj&&lane===0?1:0);
        house(side,x,z,d,(hi-lo)*.955,floors,q,lane===0 || i===0,angle(side,z));
      }
    }
  }

  // Quay trees and lamps frame the mapped streets climbing to the ridge.
  function promenade(side,dir) {
    // Mooring steps and port cellars along the wider lower quay.
    if(side>0 && dir>0)for(let i=0;i<4;i++){
      const z=.567+.051*i, a=angle(side,z);
      const x=bank(side,z)+.034, y=height(x,z), top=y+.014+i*.003;
      const turn=a+PI/2, span=.04;
      const face=(v,h,w,d,c)=>put('terrace',c,x-.021*cos(a)+v*sin(a),h,z+.021*sin(a)+v*cos(a),.002,d,w,a);
      face(0,top-.003,.042,.002,cream);
      for(const side of [-1,1]) {
        face(side*.01,top-.019,.011,.022,timber);
        face(side*.01,top-.008,.013,.002,0xd3ad68);
      }
      put('house',i%2?0xe4ceac:0xeedcc3,x,(top+y-.047)/2,z,span,top-y+.047,.042,turn);
      for (const k of [-1,1]) {
        const u=x+k*.01*cos(turn),v=z-k*.01*sin(turn);
        for(const g of [-1,1]) put('tiles',i%2?0x9f4433:0xc67445,
          u+g*.005*cos(turn),top+.003,v-g*.005*sin(turn),.012,.002,.044,turn,-g*.5);
        put('terrace',0x63878c,u,top+.006,v,.003,.002,.034,turn);
      }
    }
    for(let i=0;i<42;i++){
      const z=dir*(.186+.018*i);
      const x=bank(side,z)+side*.048;
      if(side>0 && dir>0 && z>.54 && z<.75)continue;
      if(i%3===0)tree(x,z,.013+sample(i,dir)*.006);
      if(i%5===0)lamp(x-side*.009,z);
      if(i%2===0){
        const edge=bank(side,z)+side*.013;
        put('streetlight',0xffcf80,edge,height(edge,z)+.005,z,.0038,.003,.004);
      }
    }
  }

  function parasol(x,z,y,i) {
    const shade=awnings[i%4];
    put('terrace',timber,x,y+.008,z,.0014,.016,.0014);
    put('terrace',cream,x,y+.005,z,.009,.0015,.006);
    put('pine',shade,x,y+.016,z,.009,.005,.009);
    if(rich) for(const s of [-1,1]) put('terrace',timber,x,y+.002,z+s*.005,.004,.004,.003);
  }

  function embankment(side,dir) {
    const start=Math.sqrt(.146**2-(site.half+.008)**2);
    const cellars=porto && dir>0 && side>0;
    const count=(rich?23:16)+(cellars?16:0),step=((cellars?.824:.537)-start)/count;
    for(let i=0;i<count;i++) {
      const z=dir*(start+(i+.5)*step),x=bank(side,z);
      const turn=angle(side,z),w=step/cos(turn)+.001;
      const grade=max(site.quay,height(x+side*.009,z));
      const bottom=seaLevel-.005;
      put('terrace',i%2?0xb4a18a:0xae9982,x,(bottom+grade)/2,z,.006,grade-bottom,w,turn);
      put('terrace',0xe9d7b6,x+side*.004,grade-.001,z,.015,.004,w,turn);
      if(i%3===1) lamp(x+side*.003,z,grade+.001);
      if(porto && dir>0) {
        const promenade=x-side*.006;
        put('terrace',0xc5ac90,promenade,grade-.003,z,.019,.007,w,turn);
        put('terrace',cream,promenade-side*.009,grade+.001,z,.002,.002,w,turn);
        if(i%3===2)parasol(promenade,z,grade+.001,i);
        if(i%2===0) {
          put('terrace',timber,promenade-side*.01,grade-.007,z,.003,.022,.003,turn);
          put('terrace',iron,promenade-side*.01,grade+.004,z,.004,.002,.004,turn);
        }
        for(let k=0;k<3;k++){
          const u=promenade+.002*sin(7*i+k), v=z+(k-1)*.0038;
          put('terrace',[0xc34326,iron,cream,0x40878b][(i+k)%4],u,grade+.0033,v,.0014,.005,.0014);
          put('crown',0xd7ac83,u,grade+.0064,v,.001,.001,.001);
        }
      }
      if(i%3===2 && !porto) tree(x+side*.014,z,dir>0 ? .013 : .019);
      if(!porto && i%3===0 && i>0)parasol(x+side*.014,z,height(x+side*.014,z),i);
    }
  }

  // Low riverside lodges back into the steep Douro escarpment. Their
  // windows face the towpath, leaving the upper road clear for the tram.
  function ribeira(side,dir) {
    for(let i=0;i<12;i++) {
      const z=dir*(.132+i*.032),a=angle(side,z);
      const x=bank(side,z)+side*.022;
      const wall=side>0 ? [0xe2bc88,0xffedc7,0xd49265][i%3] : site.walls[(i+3)%6];
      const h=.027+.008*((i+2)%3)+.006*sample(i,dir);
      const base=site.quay-.005,top=site.quay+h;
      const lowX=x-side*.012*cos(a),lowZ=z+side*.012*sin(a);
      put('block',wall,x,(base+top)/2,z,.021,top-base,.031,a);
      put('terrace',cream,lowX,top-.002,lowZ,.004,.002,.031,a);
      put('terrace',site.tile[i%3],x,top+.004,z,.024,.003,.032,a,side*.41);
      if(side<0 && dir>0) {
        for(let j=1;j<=2;j++) {
          const y=site.quay+j*h*.31;
          put('terrace',cream,lowX,y,lowZ,.006,.001,.027,a);
          put('terrace',iron,lowX+.003*cos(a),y+.003,lowZ-.003*sin(a),.0007,.0008,.027,a);
          for(let k=-3;k<=3;k++)
            put('terrace',iron,lowX+.003*cos(a)+.004*k*sin(a),y+.0015,lowZ-.003*sin(a)+.004*k*cos(a),.0005,.003,.0005,a);
        }
        put('terrace',cream,x+.003,top+.004,z,.003,.012,.004,a);
      }
      if(i%3!==0) {
        put('terrace',awnings[i%4],lowX,site.quay+.011,lowZ,.009,.002,.019,a,side*.25);
        put('terrace',timber,lowX,site.quay+.004,lowZ,.002,.009,.008,a);
      }
      if(i%4===2)tree(bank(side,z)+side*.038,z,.015);
    }
  }

  // Plečnik's colonnade and Skopje’s covered lanes follow the river.
  function market() {
    const side=skopje?-1:1;
    for(let i=0;i<4;i++) {
      const w=site.bays,z=-.142-(i+.5)*w,turn=angle(side,z);
      const x=bank(side,z)+side*.049;
      const y=height(x,z),top=y+(lj ? .029 : skopje ? .024 : .019);
      const shift=(u,v)=>[x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn)];
      const color=lj?0xeee0c4:0xb78f6c;
      put('terrace',color,x,(top+y)/2-.003,z,.029,top-y+.006,w+.001,turn);
      const [u,v]=shift(-side*.015,0);
      put('terrace',timber,u,y+.008,v,.002,.016,w*.94,turn);
      const [a,b]=shift(-side*.021,0);
      put('terrace',color,a,top-.002,b,.017,.004,w+.002,turn);
      for(const j of [-1,1]) {
        const [px,pz]=shift(-side*.026,j*w*.25);
        put('terrace',lj?cream:timber,px,y+.011,pz,.003,.034,.003,turn);
        if(rich) put('terrace',cream,px,top-.005,pz,.005,.003,.005,turn);
      }
      if(skopje) {
        put('bazaarDome',0x62716e,x,top,z,w*.48,.013,w*.48,turn);
        put('terrace',0xd49c3e,x,top+.014,z,.002,.005,.002,turn);
      } else {
        put('terrace',0xb56243,x,top+.003,z,.037,.005,w+.002,turn);
      }
      put('terrace',awnings[i],a,y+.013,b,.011,.002,w*.82,turn,side*.23);
      put('terrace',timber,a,y+.003,b,.008,.006,w*.72,turn);
      if(rich)for(const j of [-1,0,1]){
        const [fx,fz]=shift(-side*.021,j*w*.21);
        put('terrace',[0xd3a140,0x9ea147,0xbd4636][j+1],fx,y+.007,fz,.006,.002,w*.18,turn);
      }
    }
    if(lj)return;
    // Lead roof and slender timber clock gallery above the bazaar.
    const z=-.142-2*site.bays,x=bank(side,z)+side*.053,y=height(x,z);
    put('block',0xd4b38d,x,y+.03,z,.023,.066,.022);
    put('terrace',cream,x,y+.064,z,.027,.004,.027);
    put('terrace',0x614c38,x,y+.072,z,.018,.012,.018);
    for(const u of [-1,1])for(const v of [-1,1]) {
      put('terrace',cream,x+u*.01,y+.072,z+v*.01,.002,.014,.002);
    }
    put('roof',0x516464,x,y+.088,z,.019,.019,.019,PI/4);
    put('streetlight',0xffd881,x,y+.072,z+.009,.007,.007,.001);
  }

  function boat(z,side) {
    const x=bank(side,z)-side*site.half*.55;
    const a=angle(side,z), y=seaLevel;
    put('hull',porto?0x683c24:0x367a80,x,y+.002,z,.007,.005,.032,a);
    put('hull',0xdfbc81,x,y+.005,z,.006,.003,.026,a);
    if (porto) {
      put('trunk',timber,x,y+.021,z,.001,.041,.001,a);
      for(let i=-2;i<=2;i++) put('hull',i%2?0xa36b42:0x96522f,
        x+.008*i*sin(a),y+.009,z+.008*i*cos(a),.005,.004,.004,a);
    } else {
      put('terrace',cream,x,y+.01,z,.014,.002,.031,a);
      for(const k of [-1,1])put('terrace',iron,x+k*.011*sin(a),y+.008,z+k*.011*cos(a),.001,.005,.001,a);
    }
  }

  for(const side of [-1,1]) {
    approach(side);
    for(const dir of [-1,1]) {
      if(!ottoman)streets(side,dir);
      embankment(side,dir);
      if(porto){
        ribeira(side,dir);
        promenade(side,dir);
      }
    }
  }
  if(porto) {
    douroStreets(street);
    // A lane climbs between the cellars and their riverside warehouses.
    for(let i=0;i<38;i++) {
      const z=.52+.009*i, x=bank(1,z)+.058, a=angle(1,z), y=height(x,z);
      put('terrace',0xa0927f,x,y-.003,z,.019,.007,.0096/cos(a),a);
      put('terrace',cream,x+.009,y+.001,z,.001,.001,.0096/cos(a),a);
      if(i%6===1)tree(x+.008,z,.014);
      if(i%6===3)lamp(x+.008,z,y);
    }
    boat(.597,1);
    boat(.699,1);
    serraDoPilar({ put, lamp, tree, cream, iron, timber });
    // Pick out both deck railings and the iron arch on the night approach.
    for(const side of [-1,1]) {
      for(let i=-6;i<=6;i++){
        const x=i*.021;
        put('terrace',iron,x,.107,side*.0105,.0008,.01,.0008);
        put('streetlight',0xffdd99,x,.112,side*.0105,.0018,.0022,.0018);
      }
      for(let i=-10;i<=10;i++){
        const t=i/10;
        put('streetlight',0xffbf79,.082*t,.091-.064*t*t,side*(.010+.005*t*t),.002,.0015,.0015);
      }
    }
    // Gaia's long wine lodges step up from the bend behind the landing.
    // Keep each roof level over its own stone foundation on the slope.
    for (let group=0;group<4;group++) {
      const z0=.535+group*.091;
      const turn=angle(1,z0);
      const x0=bank(1,z0)+.106;
      for (let i=-1;i<=1;i++) {
        const x=x0+i*.026*sin(turn),z=z0+i*.026*cos(turn);
        const len=.063+.019*sample(group,i);
        const dx=len*.5*cos(turn),dz=-len*.5*sin(turn);
        const low=height(x-dx,z-dz)-.012;
        const top=max(height(x+dx,z+dz),height(x,z))+.016;
        put('block',i?cream:0xe4aa67,x,(low+top)/2,z,len,top-low,.025,turn);
        for(const g of [-1,1]) {
          const a=turn+PI/2;
          put('tiles',site.tile[(group+i+2)%6],x+g*.0065*cos(a),top+.003,
            z-g*.0065*sin(a),.015,.002,len+.003,a,-g*.45);
        }
        put('terrace',0xf3d5a6,x,top+.006,z,len+.004,.0015,.002,turn);
        put('terrace',timber,x-dx,top-.01,z-dz,.002,.018,.009,turn);
      }
      tree(x0+.052*cos(turn),z0-.052*sin(turn),.019);
      lamp(x0-.052*cos(turn),z0+.052*sin(turn));
    }
    // Granite stairways cross the retaining wall above the quay.
    // Leave gaps at the landings and train the vines along the slope.
    for(let i=0;i<60;i++){
      const z=.49+.0065*i, a=angle(1,z);
      const x=bank(1,z), y=height(x+.091,z);
      const lane=(i+5)%14;
      if(lane<2){
        for(let j=0;j<17;j++){
          const u=x+.063+.0019*j, h=height(u,z);
          put('terrace',j%2?0xb4a087:0xd6c2a2,u,h-.002,z,.0024,.012,.007/cos(a),a);
        }
        continue;
      }
      put('terrace',i%3?0x94785a:0xaa886a,x+.077,y-.025,z,.01,.052,.007/cos(a),a);
      put('terrace',cream,x+.077,y+.0015,z,.012,.003,.0071/cos(a),a);
      if(lane===2||lane===13){
        put('trunk',timber,x+.081,y+.007,z,.0014,.019,.0014);
      } else {
        put('crown',i%3?0x506734:0x82933e,x+.08,y+.009+sample(i,4)*.003,z,.005,.007,.006);
      }
    }
    // A high row of cellars behind the cooperages. Retaining walls,
    // steps and vines make the breaks in grade visible from the river.
    for(let row=0;row<2;row++)for(let i=0;i<30;i++){
      const z=.506+i*.012, a=angle(1,z),x=bank(1,z)+.14+.071*row;
      const y=height(x,z);
      put('terrace',i%5?0x9c866d:0xad9378,x,y-.012,z,.013,.059,.013/cos(a),a);
      put('terrace',cream,x,y+.018,z,.014,.002,.013/cos(a),a);
      if(row===0 && i%6!==0){
        const u=x+.043, h=height(u,z)+.018+.01*(i%12<6);
        put('block',i%12<6?0xe9c994:0xf5e5bc,u,h-.032,z,.053,.064,.013/cos(a),a);
        put('tiles',site.tile[Math.floor(i/6)],u,h+.001,z,.058,.003,.013/cos(a),a);
      } else tree(x+.018,z,.011+.007*sample(i,row));
    }
    // Group trees on the shoulders of the valley beyond the quays.
    for(let j=0;j<36;j++){
      const a=j*2.4,r=1.14+.52*sample(j,12);
      const x=r*cos(a),z=r*sin(a);
      for(let i=0;i<(rich?15:8);i++){
        const u=x+.23*(sample(i,j)-.5),v=z+.14*(sample(j,i)-.5);
        if(hypot(u,v)>1.13 && abs(u-douro(v))>douroHalfWidth(v)+.104 && height(u,v)>.038)
          tree(u,v,.015+.029*sample(i+5,j));
      }
    }
  }
  if(lj||skopje)market();
  if (porto||lj) {
    boat(-.224,1);
    boat(.316,-1);
    if(rich)boat(-.428,-1);
  }
}

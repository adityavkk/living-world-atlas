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
  function serraDoPilar() {
    const x=.253,z=-.217,deck=.154, granite=0xad9276, sand=0xd7bb95;
    for(let i=0;i<3;i++) {
      const u=.192+i*.017,y=deck-.015*(2-i);
      put('terrace',granite,(u+.388)/2,y-.054,z,.388-u,.108,.175-i*.016);
      put('terrace',i===2?sand:0x68854a,(u+.388)/2,y,z,.39-u,.002,.177-i*.016);
      for(let j=-4;j<=4;j++) {
        put('terrace',cream,u,y+.002,z+.016*j,.004,.005,.014);
        if((i+j)%3===0)lamp(u+.002,z+.016*j,y);
      }
    }
    const rotunda=(kind,c,u,y,v,w,h,d,a=0)=>
      put(kind,c,x+.8*(u-x),deck+.75*y,z+.8*(v-z),.8*w,.75*h,.8*d,a);
    const drum=(r,y,h,c)=>rotunda('turret',c,x,y+h*.5,z,r,h,r);
    drum(.04,0,.062,sand);
    drum(.043,.058,.005,cream);
    drum(.038,.063,.01,granite);
    rotunda('bazaarDome',0xa8684b,x,.073,z,.038,.027,.038);
    drum(.006,.098,.011,cream);
    drum(.003,.109,.008,iron);
    rotunda('terrace',iron,x,.115,z,.009,.001,.001);
    for(let i=0;i<24;i++){
      const a=2*PI*i/24;
      const u=x+.04*sin(a),v=z+.04*cos(a);
      rotunda('terrace',i%2?cream:0x524636,u,.036,v,.004,i%2?.048:.019,.003,a);
      rotunda('terrace',sand,u,.067,v,.002,.01,.002,a);
      if(i%4===0)rotunda('streetlight',0xffdc88,u,.036,v,.002,.009,.004,a);
    }
    put('terrace',cream,.297,deck+.014,z,.038,.028,.036);
    put('terrace',0x95452b,.297,deck+.029,z,.04,.003,.038);
    for(let i=0;i<36;i++){
      const a=PI*i/18;
      const u=.343+.032*sin(a),v=z+.032*cos(a);
      put('turret',cream,u,deck+.014,v,.0017,.028,.0017);
      put('terrace',0xba6137,u,deck+.029,v,.007,.005,.019,a);
    }
  }

  function streets(side,dir) {
    const front=dir>0;
    const pitch=site.bays;
    // Keep the centre of the bridge visible above the low foreground
    // shops. Inland rows climb independently of the waterfront terraces.
    for(let lane=0;lane<7;lane++) {
      const distance=(porto ? .082 : .048)+lane*.062;
      if(lane>0 && lane%2===1 && !rich && lane>3) continue;
      const spacing=lane===0 ? pitch : porto ? (side>0 ? .067 : .036) : .046;
      const start=lane===0 && !porto ? .142 : clear+.004;
      // Shared boundaries keep narrow Ribeira plots and broader Gaia
      // warehouses together as the lane climbs away from the quay.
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
        const steps=porto ? .25+.052*sin(lane*.84+side+dir) : .254;
        if((porto ? lo<=steps && steps<hi : abs(abs(z)-steps)<spacing*.45) && lane>0) {
          if(lane%2===0)tree(x,z,.022);
          if(porto) {
            const y=height(x,z);
            put('terrace',0xd0b48e,x,y-.006,z,.047,.013,hi-lo,angle(side,z));
            if(lane%2)parasol(x,z,y+.001,lane);
          }
          continue;
        }
        if(lane>0 && i%4===1 && q<.27) { tree(x,z,.023);continue; }
        const d=lane===0?(porto ? .032 : .037):.039+.008*sample(i+side,lane);
        const levels=front?2+Math.floor(q*1.8):2+Math.floor(q*2.8);
        const floors=levels+(porto&&side<0&&!front?1:0)+(lj&&lane===0?1:0);
        if(porto && side>0 && lane>0 && hi-lo>.058) {
          // Twin ridges on a whitewashed port lodge, with the gables
          // turned towards the river and a line of high clerestory panes.
          const y=height(x,z),top=y+.027+.009*q,run=(hi-lo)*.24;
          const a=angle(side,z)+PI/2;
          put('house',q>.5 ? 0xe3d4ba : 0xf6eedb,x,(top+y-.024)/2,z,run*4,top-y+.024,d,a);
          for (const k of [-1,1]) {
            const u=x+k*run*cos(a),v=z-k*run*sin(a);
            put('terrace',cream,u,top,v,run*1.75,.008,d,a);
            for(const g of [-1,1]) {
              put('tiles',q>.51 ? 0x8a4636 : 0xb36746,u+g*run*.5*cos(a),top+.004,v-g*run*.5*sin(a),
                hypot(run,.008),.002,d+.002,a,-g*Math.atan2(.008,run));
            }
            put('terrace',0x527175,u,top+.009,v,.005,.002,d*.46,a);
          }
          continue;
        }
        house(side,x,z,d,(hi-lo)*.955,floors,q,lane===0 || i===0,angle(side,z));
      }
    }
  }

  // Follow the steep streets on either side of the Douro. Walls step
  // with the hillside and leave the stair landings open between blocks.
  function hillside(side,dir) {
    for(let lane=0;lane<6;lane++){
      const offset=.113+.062*lane;
      for(let i=0;i<34;i++) {
        const z=dir*(.039+.018*i);
        const x=bank(side,z)+side*offset;
        if(hypot(x,z)>.53+.05*sin(lane*5))break;
        if(pilar(x,z))continue;
        const y=height(x,z);
        const a=angle(side,z);
        put('terrace',0xbea684,x,y-.007,z,.013,.015,.019,a);
        put('terrace',0xe2cfab,x-side*.006,y+.001,z,.002,.003,.019,a);
        if(i%7===3)lamp(x,z,y+.001);
      }
    }
    // Long tiled port lodges on the Gaia bank contrast with the tighter
    // Ribeira frontage. Follow the river bends out into the hillside.
    for(let row=0;row<(rich?12:9);row++){
      const lodge=side>0 && row%3!==0;
      const spacing=lodge?.092:.063;
      for(let i=0;i<20;i++){
        const z=dir*(.04+(i+.5+.39*sin(row*7+dir))*spacing);
        const q=sample(i+side*23,row+dir*37);
        const x=bank(side,z)+side*(.095+.076*row+.014*sin(z*11+row*.62));
        const r=hypot(x,z);
        if(r<.573 || r>1.32-.28*q)continue;
        if(q<.1+.35*(r-.57) || i%6===4 && row%4<3){
          tree(x,z,.02+.018*q);
          if(i%2)lamp(x+side*.023,z);
          continue;
        }
        const a=angle(side,z)+.13*sin(row*1.9+z*9),w=.042+.014*q,d=spacing*(.72+.2*q);
        const y=height(x,z),top=y+(lodge?.026:.037+.04*q);
        const c=site.walls[Math.floor(q*site.walls.length)];
        put('house',lodge?0xd2b387:c,x,(top+y-.023)/2,z,w,top-y+.023,d,a);
        put('terrace',cream,x,top,z,w+.002,.002,d+.002,a);
        const tile=site.tile[Math.floor(sample(i+17*dir,row*side)*site.tile.length)];
        if(q>.77 && !lodge){
          put('terrace',0x8c8983,x,top+.003,z,w,.005,d,a);
          put('terrace',cream,x,top+.008,z,.022,.011,.016,a);
          continue;
        }
        const rise=w*(lodge?.17:.19+.15*q);
        for(const k of [-1,1]){
          put('tiles',tile,x+k*w*.25*cos(a),top+rise*.5,z-k*w*.25*sin(a),
            hypot(w*.5,rise)+.001,.003,d+.003,a,-k*Math.atan2(rise,w*.5));
        }
        if(i%3===0)lamp(x-side*.033,z);
      }
    }
    for(let i=0;i<42;i++){
      const z=dir*(.186+.018*i);
      const x=bank(side,z)+side*.048;
      if(i%3===0)tree(x,z,.013+sample(i,dir)*.006);
      if(i%5===0)lamp(x-side*.009,z);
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
    const count=rich?23:16,step=(.537-start)/count;
    for(let i=0;i<count;i++) {
      const z=dir*(start+(i+.5)*step),x=bank(side,z);
      const turn=angle(side,z),w=step/cos(turn)+.001;
      const grade=max(site.quay,height(x+side*.009,z));
      const bottom=seaLevel-.005;
      put('terrace',i%2?0xb4a18a:0xae9982,x,(bottom+grade)/2,z,.006,grade-bottom,w,turn);
      put('terrace',0xe9d7b6,x+side*.004,grade-.001,z,.015,.004,w,turn);
      if(i%3===1) lamp(x+side*.003,z,grade+.001);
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
        hillside(side,dir);
      }
    }
  }
  if(porto)serraDoPilar();
  if(lj||skopje)market();
  if (porto||lj) {
    boat(-.224,1);
    boat(.316,-1);
    if(rich)boat(-.428,-1);
  }
}

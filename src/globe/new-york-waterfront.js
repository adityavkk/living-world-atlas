import { eastRiver, grid, jersey } from './new-york-shores.js';

// Small-scale masonry and steelwork share the harbour's instance batches.
const limestone=0xe1c9a3, iron=0x354657, brick=0x9e4d38, copper=0x43877d;
const {sin,cos,PI} = Math;

export function ellisIsland({box,put,shaft,lime,beam}) {
  const yaw=.30, c=cos(yaw), s=sin(yaw);
  const east=(u,v)=>.101+u*c+v*s, south=(u,v)=>-.275-u*s+v*c;
  const part=(u,v,y,w,d,h,color,kind)=>box(east(u,v),south(u,v),y,w,d,h,color,yaw,kind);
  // The registry hall faces the ferry basin. Continue the promenade
  // around the four copper cupolas and down the hospital side.
  part(0,0,.010,.083,.087,.01,0x617f44);
  part(0,0,.019,.072,.035,.003,limestone);
  part(0,0,.021,.056,.024,.019,brick);
  part(0,0,.04,.058,.025,.0018,limestone);
  part(0,0,.041,.05,.019,.004,0x596464);
  for (const side of [-1,1]) {
    for(const v of [-.011,.011]) {
      const u=side*.025;
      part(u,v,.02,.012,.011,.025,brick,'block');
      part(u,v,.043,.013,.012,.002,limestone);
      const x=east(u,v),z=south(u,v);
      shaft(x,z,.045,.005,.005,limestone);
      put('bazaarDome',copper,x,.05,z,.0058,.0048,.0058);
      shaft(x,z,.054,.00053,.003,0x967d43);
    }
    for(let i=-3;i<=3;i++) {
      const u=.0055*i,v=side*.0121;
      part(u,v,.024,.0037,.0008,.011,iron);
      for(let j=0;j<7;j++) {
        const a=j*PI/6;
        part(u+.0023*cos(a),v,.035+.0026*sin(a),.0011,.0011,.0013,limestone);
      }
      part(u-.0024,v,.023,.0009,.001,.012,limestone);
    }
    for(let j=-2;j<=2;j++) lime(east(side*.034,j*.014),south(side*.034,j*.014),j,.48);
    part(side*.018,.032,.019,.023,.012,.008,brick,'block');
    part(side*.018,.032,.027,.024,.013,.0015,0x657779);
    part(side*.018,-.027,.02,.021,.012,.008,brick,'block');
    part(side*.018,-.027,.028,.022,.013,.0015,copper);
    part(side*.005,.048,.002,.002,.02,.005,0x765444);
  }
  part(0,.029,.019,.008,.031,.002,0xc7b599);
  part(0,.016,.023,.021,.006,.002,limestone);
  for(let i=-2;i<=2;i++)part(i*.0046,.018,.021,.001,.001,.003,limestone);
  const start=grid*jersey(-.25/grid)-.045;
  const end=east(-.032,-.018);
  beam(start,-.25,.022,end,south(-.032,-.018),.022,.006,0x91897f);
  for(let j=0;j<6;j++) {
    const t=(j+.5)/6;
    shaft(start+(end-start)*t,-.25+(south(-.032,-.018)+.25)*t,.001,.0017,.019,0x7c7970);
  }
}

export function brooklynBridge({box,beam,lamp}) {
  const z=-.548,west=1.073,span=.524;
  const granite=0xb6a08c, length=span/4;
  // The suspended deck continues onto sloping approach viaducts.
  for(const side of [-1,1]) {
    const start=side<0?west:west+span;
    const foot=start+side*.135;
    const stop=foot+side*.126;
    for(const v of [-.011,0,.011]) {
      beam(start,z+v,.076,foot,z+v,.023,.011,iron);
      beam(foot,z+v,.023,stop,z+v,.023,.011,iron);
    }
    for(const v of [-.016,.016]) {
      beam(start,z+v,.082,foot,z+v,.029,.0028,limestone);
      beam(foot,z+v,.029,stop,z+v,.029,.0028,limestone);
    }
    for(let i=0;i<6;i++){
      const t=i/6, x=start+.135*side*t;
      box(x,z,.003,.008,.031,.071-.053*t,granite);
      if(i%2===0)lamp(x,z-.016,.082-.053*t);
      box(foot+side*(.014+.019*i),z,.029,.01,.001,.0006,limestone);
    }
    // A stone abutment meets the paved cross street at the foot of
    // each ramp. Zebra crossings, kerbs and taxis give it scale.
    box(foot+side*.081,z,.003,.161,.037,.019,granite);
    box(stop,z,.016,.033,.095,.013,iron);
    for(let k=-4;k<=4;k++)box(stop-.023*side,z+k*.003,.029,.009,.0013,.0008,limestone);
    for(const v of [-.008,.008]){
      const x=foot+side*(v<0?.02:.076);
      box(x,z+v,.029,.014,.006,.004,0xe8a627);
      box(x,z+v,.033,.008,.005,.003,0x546575);
    }
  }
  box(west+span/2,z,.073,span,.033,.006,0x766b61);
  box(west+span/2,z,.079,span,.004,.002,0xb6946d);
  for(const x of [west+length,west+3*length]) {
    // Deep water piers, battered masonry and two open lancets. Recess
    // the arch faces so their silhouettes read from along the deck.
    box(x,z,.001,.033,.073,.013,0x746659);
    box(x,z,.014,.026,.065,.052,granite);
    box(x,z,.064,.03,.069,.005,limestone);
    for (const v of [-.029,0,.029]) {
      box(x,z+v,.069,.014,.006,.081,granite);
      box(x,z+v,.070,.019,.007,.012,0x9e8570);
      box(x,z+v,.144,.018,.008,.006,limestone);
      for(const side of [-1,1]) {
        box(x+side*.007,z+v,.082,.0016,.003,.053,0xcfb799);
        box(x+side*.007,z+v,.11,.002,.007,.002,limestone);
      }
    }
    for (const side of [-1,1]) {
      const centre=z+side*.0145;
      for(const sign of [-1,1])for(let i=0;i<12;i++) {
        const t=(i+.5)/12;
        const w=.0116*(1-Math.sqrt(1-t*t*.75)+.5*t*t);
        box(x,centre+sign*(.0116-w/2),.111+i*.0019,.014,w+.00045,.0021,granite);
        for(const face of [-1,1])box(x+.007*face,centre+sign*(.012-w),.111+i*.0019,.002,.0026,.0023,limestone);
      }
      box(x,centre,.133,.014,.0235,.012,granite);
      for(const face of [-1,1]) {
        box(x+face*.007,centre,.138,.002,.017,.003,0x94765b);
        box(x+face*.007,centre,.133,.002,.004,.004,limestone);
      }
    }
    box(x,z,.145,.019,.068,.003,limestone);
    box(x,z,.148,.016,.063,.002,granite);
    for(const sign of [-1,1])for(const side of [-1,1])for(let j=1;j<=6;j++)
      beam(x,z+side*.016,.146,x+sign*.019*j,z+side*.016,.08,.00057,iron);
    beam(x,z,.15,x,z,.169,.0007,iron);
    // Alternate the thirteen stripes and wrap the canton around
    // the hoist so it reads correctly from either side of the river.
    for(let i=0;i<13;i++)
      box(x+.0065,z,.161+i*.00053,.013,.00045,.00055,i%2?0xfaf0df:0xba3236);
    box(x+.00265,z,.1641,.0053,.00065,.0038,0x233c64);
    for(let j=0;j<3;j++)for(let k=0;k<4;k++)
      box(x+.0008+k*.0012,z,.1646+j*.0012,.00035,.00073,.00035,0xfffcf1);
  }
  for(const side of [-1,1]){
    const a=z+side*.016;
    box(west+span/2,a,.076,span,.0015,.006,iron);
    for(let i=0;i<48;i++){
      const x=west+span*i/48;
      const y=k=>.089+.061*(Math.min(k,Math.abs(k-24),48-k)/12)**2;
      beam(x,a,y(i),x+span/48,a,y(i+1),.0017,iron);
      box(x,a,.079,.0007,.0007,y(i)-.079,iron);
      if(i%4===2)box(x,a,.082,.0015,.0015,.002,0xffd78c,0,'streetlight');
    }
  }
}

// Keep the east-side walk and lamps on the same sampled bank as the
// harbour floor. A second line of taller trees screens the service road.
export function eastSideWalk({beam,box,lime,lamp,shaft}) {
  const bank=z=>grid*eastRiver(z/grid);
  for(let i=0;i<37;i++){
    const z=-.396-.018*i, x=bank(z), next=bank(z-.018);
    // Place each quay section on the waterline, including where the
    // shoreline turns sharply under the bridge. The old square beams
    // left daylight under the promenade and road at low camera angles.
    const turn=Math.atan2(.018,next-x),length=Math.hypot(next-x,.018);
    const u=(x+next)*.5-.019,v=z-.009;
    box(u,v,-.012,length+.007,.042,.029,0x665d52,turn);
    box(u,v,.017,length+.007,.042,.003,0xa39687,turn);
    beam(x-.025,z,.021,next-.025,z-.018,.021,.005,0x53535a);
    if(i%3===1)shaft(x-.004,z,-.007,.003,.033,0x564135);
    if(i%2===0)lamp(x-.008,z,.021);
    if(Math.abs(z+.548)<.038)continue;
    lime(x-.037,z,i,1.12);
    if(i%4===0)box(x-.025,z,.024,.005,.01,.004,i%8?0xdca13c:0x9b3438);
  }
}

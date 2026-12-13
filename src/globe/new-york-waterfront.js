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

export function brooklynBridge({box,beam}) {
  const z=-.548,west=1.073,span=.524;
  const granite=0xb6a08c, length=span/4;
  // The suspended deck continues onto sloping approach viaducts.
  for(const side of [-1,1]) {
    const start=side<0?west:west+span;
    for(const v of [-.011,0,.011])
      beam(start,z+v,.076,start+.135*side,z+v,.024,.011,0x776558);
    for(let i=0;i<4;i++)box(start+side*(.002+.032*i),z,.009,.011,.029,.064-.012*i,granite);
  }
  box(west+span/2,z,.073,span,.033,.006,0x766b61);
  box(west+span/2,z,.079,span,.004,.002,0xb6946d);
  for(const x of [west+length,west+3*length]) {
    box(x,z,.001,.033,.058,.013,0x71685d);
    box(x,z,.014,.027,.051,.052,granite);
    box(x,z,.064,.032,.053,.006,limestone);
    for(const side of [-1,0,1]) {
      box(x,z+side*.022,.069,.022,.006,.068,granite);
      box(x,z+side*.022,.133,.024,.007,.007,limestone);
    }
    // Twin pointed portals through each granite tower.
    for(const side of [-1,1]) {
      const centre=z+side*.011;
      for(const sign of [-1,1])for(let i=0;i<9;i++) {
        const w=.009*(1-Math.sqrt(1-i/9));
        box(x,centre+sign*(.009-w/2),.104+i*.002,.022,.001+w,.0021,granite);
      }
      box(x,centre,.122,.022,.019,.014,granite);
    }
    box(x,z,.136,.025,.054,.0025,limestone);
    for(const sign of [-1,1])for(const side of [-1,1])for(let j=1;j<=6;j++)
      beam(x,z+side*.016,.132,x+sign*.019*j,z+side*.016,.08,.00068,iron);
  }
  for(const side of [-1,1]){
    const a=z+side*.016;
    box(west+span/2,a,.076,span,.0015,.006,iron);
    for(let i=0;i<48;i++){
      const x=west+span*i/48;
      const y=k=>.089+.048*(Math.min(k,Math.abs(k-24),48-k)/12)**2;
      beam(x,a,y(i),x+span/48,a,y(i+1),.0017,iron);
      box(x,a,.079,.0007,.0007,y(i)-.079,iron);
      if(i%4===2)box(x,a,.082,.0015,.0015,.002,0xffd78c,0,'streetlight');
    }
  }
}

// Keep the east-side walk and lamps on the same sampled bank as the
// harbour floor. A second line of taller trees screens the service road.
export function eastSideWalk({beam,box,lime,lamp}) {
  const bank=z=>grid*eastRiver(z/grid);
  for(let i=0;i<37;i++){
    const z=-.396-.018*i, x=bank(z), next=bank(z-.018);
    beam(x-.008,z,.013,next-.008,z-.018,.013,.017,0xa59888);
    beam(x-.025,z,.019,next-.025,z-.018,.019,.011,0x53535a);
    if(i%2===0)lamp(x-.008,z,.021);
    if(Math.abs(z+.548)<.038)continue;
    lime(x-.037,z,i,1.12);
    if(i%4===0)box(x-.025,z,.024,.005,.01,.004,i%8?0xdca13c:0x9b3438);
  }
}

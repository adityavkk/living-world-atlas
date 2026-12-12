// Paris is built outward from junctions. A road is a centre, a unit normal
// and a half-width. The same lines cut parcels, plant trees and paint asphalt.
const road = (x,z,angle,width=.016) => ({
  x,z,nx:-Math.sin(angle),nz:Math.cos(angle),width
});
const star = (x,z,angles) => angles.map(a => road(x,z,a));
const quarters = [
  {
    // West of the Champ de Mars. The paths to the public garden, the
    // exhibition hall and the Seine meet at a broad fountain square.
    bounds:[-1.043,-.136,-.426,.336], square:[-.678,.108,.06],
    roads:[...star(-.678,.108,[.236,1.21,-.759]),road(-.91,.08,1.86,.008)]
  },
  {
    // Residential blocks stepping southeast toward École Militaire.
    bounds:[.213,.336,.639,.84],
    roads:[road(.213,.336,.675,.019),road(.639,.391,2.14),road(.32,.76,.33,.009)]
  },
  {
    // The Chaillot slope: elongated terraces looking down to the river.
    bounds:[-1.045,-1.01,-.273,-.53],
    roads:[road(-.273,-.578,.506),road(-.969,-.568,-.585),
      road(-.327,-.927,-1.30,.009),road(-.83,-.782,1.40,.008)]
  },
  {
    // A fan of streets leads south from Étoile to the upper quays.
    bounds:[.263,-.977,1.04,-.568],
    roads:[...star(.492,-1.105,[.915,1.423,1.988]),road(.744,-.706,-.194,.011)]
  }
];
const value=n=>n.toFixed(6);
const pair=(x,z)=>'vec2('+value(x)+','+value(z)+')';

export const avenuePaving=quarters.map(({bounds:[l,t,r,b],roads,square})=>`
  if(p.x>${value(l)} && p.x<${value(r)} && p.y>${value(t)} && p.y<${value(b)}){
    vec2 frame = min(p-${pair(l,t)},${pair(r,b)}-p);
    road = min(frame.x,frame.y)-.009;
    ${roads.map(({x,z,nx,nz,width})=>
      `road = min(road,abs(dot(p-${pair(x,z)},${pair(nx,nz)}))-${value(width)});`).join('\n')}
    ${square ? `road=min(road,length(p-${pair(...square)})-${value(square[2]+.015)});` : ''}
  }
`).join('\n');

function distance([x,z],line) {
  return (x-line.x)*line.nx+(z-line.z)*line.nz;
}

// Split a convex parcel at one side of an avenue. Retain the setback for
// plane trees on both sides, even if the avenue cuts an acute corner.
function clip(points,line,sign) {
  const result=[];
  const setback=line.width+.014;
  for(let i=0;i<points.length;i++){
    const a=points[i], b=points[(i+1)%points.length];
    const da=sign*distance(a,line)-setback, db=sign*distance(b,line)-setback;
    if(da>=0)result.push(a);
    if((da>0 && db<0) || (da<0 && db>0)){
      const f=da/(da-db);
      result.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);
    }
  }
  return result;
}

export function inParisQuarter(x,z) {
  return quarters.some(({bounds:[l,t,r,b]})=>x>l && x<r && z>t && z<b);
}

export function buildAvenues({put,height,density,frontage}) {
  function plane(x,z,index){
    const y=height(x,z),h=.02+.004*Math.sin(index*83);
    put('trunk',0x65452b,x,y+h*.37,z,.0026,h*.85,.0026);
    put('crown',[0x537638,0x749644,0x3e6529][Math.abs(index)%3],x,y+h,z,.011,.012,.011);
  }
  function terrace(polygon,seed) {
    let sum=0;
    for(let i=0;i<polygon.length;i++){
      const [x,z]=polygon[i], [u,v]=polygon[(i+1)%polygon.length];
      sum+=x*v-z*u;
    }
    if(sum<.0012)return;
    const depth=Math.min(.039,.11*Math.sqrt(sum));
    const walls=[];
    for(let i=0;i<polygon.length;i++){
      const [x,z]=polygon[i],[u,v]=polygon[(i+1)%polygon.length];
      const len=Math.hypot(u-x,v-z);
      if(len>.001)walls.push({x,z,nx:(z-v)/len,nz:(u-x)/len,len});
    }
    // Trim the interior corners along a parallel line one building deep,
    // keeping each skew building wholly inside its own lot.
    for(const [i,edge] of walls.entries()){
      const {x,z,nx,nz,len}=edge;
      const tx=nz,tz=-nx;
      let lo=0,hi=len;
      for(const other of walls) {
        if(edge===other)continue;
        const start=distance([x+depth*nx,z+depth*nz],other);
        const slope=tx*other.nx+tz*other.nz;
        if(slope>.00001)lo=Math.max(lo,-start/slope);
        else if(slope<-.00001)hi=Math.min(hi,-start/slope);
        else if(start<0)hi=-1;
      }
      if(hi-lo<.022)continue;
      // Adjoining wings meet at right angles but use a cutback on
      // acute junctions. Leave the occasional mews entrance.
      const inset=i%2===0 ? depth*.75 : .002;
      const run=hi-lo-2*inset;
      if(run<.023)continue;
      const mid=(lo+hi)*.5;
      const u=x+tx*mid+nx*depth*.5,v=z+tz*mid+nz*depth*.5;
      const t=Math.sin(seed*47+i*86)*22154.93;
      frontage(u,v,run,depth,-Math.atan2(tz,tx),t-Math.floor(t),-1);
    }
    if(sum>.034) {
      const x=polygon.reduce((n,p)=>n+p[0],0)/polygon.length;
      const z=polygon.reduce((n,p)=>n+p[1],0)/polygon.length;
      if(walls.every(w=>distance([x,z],w)>depth+.009))plane(x,z,seed);
    }
  }

  let seed=1;
  for(const {bounds:[l,t,r,b],roads,square} of quarters){
    const a=l+.02,c=t+.02,d=r-.02,e=b-.02;
    let blocks=[[[a,c],[d,c],[d,e],[a,e]]];
    for(const axis of roads) {
      blocks=blocks.flatMap(poly=>[clip(poly,axis,1),clip(poly,axis,-1)]).filter(poly=>poly.length>=3);
    }
    for(let poly of blocks) {
      if(square){
        const [x,z,radius]=square;
        const dx=poly.reduce((s,p)=>s+p[0]-x,0),dz=poly.reduce((s,p)=>s+p[1]-z,0);
        const angle=Math.atan2(dz,dx);
        poly=clip(poly,road(x,z,angle-Math.PI/2,radius+.014),1);
      }
      if(poly.length>=3)terrace(poly,seed++);
    }
    for(const line of roads){
      const {x,z,nx,nz,width}=line;
      const spacing=density<.7?.042:.029;
      for(let n=-36;n<=36;n++) {
        const u=x+nz*n*spacing,v=z-nx*n*spacing;
        if(u<l+.024||u>r-.024||v<t+.024||v>b-.024)continue;
        if(square&&Math.hypot(u-square[0],v-square[1])<square[2]+.016)continue;
        for(const side of [-1,1]) {
          const px=u+nx*(width+.008)*side,pz=v+nz*(width+.008)*side;
          if(roads.some(other=>line!==other&&Math.abs(distance([px,pz],other))<other.width+.014))continue;
          plane(px,pz,n+side);
          if(n%5===1&&density>.7){
            const cx=u+nx*side*.009,cz=v+nz*side*.009,cy=height(cx,cz);
            put('terrace',side>0?0x932f20:0xe5c899,cx,cy+.002,cz,.012,.004,.006,Math.atan2(nx,nz));
            put('terrace',0x455865,cx,cy+.004,cz,.007,.002,.005,Math.atan2(nx,nz));
          }
        }
      }
    }
    if(square){
      const [x,z,radius]=square,y=height(x,z);
      for(const [size,h,col] of [[radius,.004,0xe2c99c],[.052,.006,0x4e752a],[.037,.008,0xeed5aa],[.031,.009,0x50979e]]) {
        put('turret',col,x,y+h-.009,z,size,.018,size);
      }
      put('turret',0x9b8865,x,y+.018,z,.008,.026,.008);
      put('turret',0x7db5b1,x,y+.032,z,.016,.004,.016);
      put('turret',0x455f57,x,y+.037,z,.003,.021,.003);
      for(let i=0;i<14;i++){
        const theta=i*Math.PI/7;
        plane(x+.045*Math.cos(theta),z+.045*Math.sin(theta),i);
      }
    }
  }
}

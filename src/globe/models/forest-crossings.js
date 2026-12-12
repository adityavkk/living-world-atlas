import { addBox, addCyl } from './primitives.js';
import { drawSurface } from './alpine-terrain.js';
import { woodland } from './forest-flora.js';

const {sin,cos,hypot,abs,max,min,PI}=Math;
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

// Plan coordinates in millimetres, with the final coordinate the height.
// Place each slat across the fall line and suspend both edges independently.
function span(ctx,parts,a,b,sag,wetland) {
  const dx=b[0]-a[0],dz=b[1]-a[1], length=hypot(dx,dz);
  const n=Math.ceil(length/(ctx.hi?4.1:9));
  const yaw=-Math.atan2(dz,dx);
  const point=(t,s=0,h=0)=>[a[0]+dx*t-dz*s/length,a[1]+dz*t+dx*s/length,
    a[2]+(b[2]-a[2])*t-4*sag*t*(1-t)+h];
  const half=wetland?6.7:5.8;
  const cable=wetland?'woodDark':'ironDark';
  for(let i=0;i<n;i++) {
    const u=i/n,v=(i+1)/n;
    const [x,z,y]=point((u+v)*0.5);
    const rise=point(v)[2]-point(u)[2];
    const plank=addBox(ctx,hypot(length/n,rise)*.000988,.0016,half*.002,
      i%4?'woodWarm':'cocoaHillLt',x/1000,(y-1.6)/1000,z/1000);
    plank.rotation.set(0,yaw,Math.atan2(rise,length/n),'YXZ');
    for(const s of [-half,half]) {
      const rail=t=>point(t,s,11+4*(2*t-1)**2);
      const floor=t=>point(t,s,-1.1);
      parts.truss(rail(u),rail(v),1.15,1.15,cable);
      parts.truss(floor(u),floor(v),1.24,1.24,cable);
      if(i%2===0||!ctx.hi) parts.truss(floor(u),rail(u),0.85,0.85,wetland?'woodWarm':'steel');
      if(ctx.hi) {
        parts.truss(point(u,s,5),point(v,s,5),.52,.52,wetland?'travertine':'steel');
        if(!wetland) parts.truss(i%2?rail(u):floor(u),i%2?floor(v):rail(v),.39,.39,'titanium');
      }
    }
  }
}

function trekker(p,x,z,y,coat) {
  for(const s of [-1,1]) p.truss([x+s*1.5,z,y],[x,z,y+5],1.3,1.3,'slateRoof');
  p.oval(x,z,y+7,1.93,1.75,3.5,coat);
  p.oval(x,z,y+11,1.62,1.58,1.95,'cocoaHillLt');
  p.oval(x-1,z,y+11.9,2.4,2,0.76,'travertine');
  p.slab(x+1.8,z,y+5.2,1.8,3.3,4,'woodDark');
}

function nyungwe(ctx,p) {
  // Mountain forest drops away on both sides of the Igishigishigi trail.
  // Follow the drainage channel from the rear shoulder to the valley mouth.
  const n=ctx.hi?52:24,cols=[];
  const creek=z=>11*sin(z*0.036);
  function level(x,z) {
    const shoulder=abs(x-creek(z));
    const crest=86+11*sin(0.047*z+x*.023)+7*sin(0.086*x+0.032*z)+5*cos(z*0.105);
    return 10+crest*smooth((shoulder-7)/89)*(1-smooth((hypot(x,z)-104)/39));
  }
  for(let i=0;i<=n;i++){
    const x=276*(i/n-.5), edge=Math.sqrt(143**2-x*x),col=[];
    for(let j=0;j<=n;j++){
      const z=edge*(2*j/n-1);
      col.push([x,level(x,z),z]);
    }
    cols.push(col);
  }
  drawSurface(ctx,'nyungwe'+n,cols,(x,y,z,up)=>up<0.3?'basalt':y<21?'forestDark':
    sin(.09*x+.06*z)>.12?'emerald':'forestDark',0.25);
  for(let z=-132;z<132;z+=11){
    p.truss([creek(z),z,12.85],[creek(z+11),z+11,12.85],11,1.21,'turquoise');
    if(ctx.hi)p.rock(creek(z)+sin(z)*8,z,13,3.4,4,2.4,'granite');
  }
  const stops=[[-101,25,86],[-66,12,119],[67,-14,123],[102,-30,114]];
  for(let j=0;j<stops.length;j++){
    const [x,z,y]=stops[j];
    const tall=j===1||j===2;
    for(const s of [-1,1]){
      const foot=[x,z+s*9,level(x,z+s*9)-6], head=[x,z+s*6,y+16];
      p.truss(foot,head,tall?2.28:2.9,2.4,tall?'ironDark':'woodDark');
      if(tall){
        p.truss(foot,[x,z-6*s,y-2],1.46,1.46,'steel');
        p.truss([x,z+6*s,y+14],[x*1.57,z+18*s,level(x*1.57,z+18*s)-4],.97,.97,'steel');
      }
    }
    p.slab(x,z,y-3,12,17,3,'woodWarm');
    if(j) span(ctx,p,stops[j-1],stops[j],j===2?23:2,false);
  }
  const count=ctx.hi?61:28;
  for(let i=0;i<count;i++){
    const a=i*2.39996, r=34+89*Math.sqrt((i+.5)/count);
    const x=r*cos(a), z=r*sin(a);
    if(abs(x)<12 || abs(z+.21*x)<14) continue;
    const h=min(50+15*cos(i*3.4),z>0?max(19,103-level(x,z)):62);
    p.stem(x,z,max(10,level(x,z)-6),h,'rain');
  }
  if(ctx.hi){
    trekker(p,.5,-1,98.1,'vermilion');
    trekker(p,-10,1.05,98.4,'gold');
    for(const x of [-34,32]) p.flowers(x,74,level(x,74)-1,'violetBloom',5);
  }
}

function lekki(ctx,p) {
  // A zigzag of elevated walks between cross-braced timber platforms.
  // Visitors enter from a lower boardwalk on piles among flooded roots.
  const stops=[[-99,59,32],[-73,4,57],[-26,28,78],[26,-12,98],[67,2,83],[101,-53,54]];
  for(let i=0;i<stops.length;i++){
    const [x,z,y]=stops[i];
    for(const s of [-1,1]) for(const t of [-1,1]){
      p.round(x+s*7,z+t*7,10,1.9,y+6,'woodWarm',2.6);
      const count=Math.ceil((y-10)/32);
      for(let j=0;j<count;j++) {
        const low=11+j*(y-11)/count, high=11+(j+1)*(y-11)/count;
        p.truss([x+s*7,z+t*7,low],[x-s*7,z+t*7,high],1.34,1.34,'woodDark');
      }
    }
    p.slab(x,z,y-4,22,22,4,'woodDark');
    p.slab(x,z,y-1,23,23,1.3,'cocoaHillLt');
    if(i===0||i===stops.length-1) p.roof(x,z,y+15,27,26,9,'savannaGrass');
    if(i) span(ctx,p,stops[i-1],stops[i],i===3?12:7,true);
  }
  for(let i=0;i<=18;i++){
    const x=-99+i*6,z=62+39*sin(1.9*i/18);
    p.slab(x,z,29,6.7,14,2.8,i%3?'woodWarm':'cocoaHillLt',-.31*cos(i/10));
    if(i%3===0) for(const s of [-1,1]) p.round(x,z+s*6,9,1.17,29,'woodDark');
  }
  for(let i=0;i<(ctx.hi?31:16);i++){
    const a=i*2.4, r=80+32*sin(i*3.07);
    const x=r*sin(a),z=r*cos(a);
    if(z>52&&x<18 ||stops.some(([u,v])=>hypot(x-u,z-v)<20)) continue;
    const h=z>0?30+8*sin(i):56+19*cos(i*7.1);
    p.stem(x,z,10,h,'rain');
    for(let j=0;j<4;j++) p.truss([x,z,26],[x+11*cos(j*1.57+i),z+11*sin(j*1.57+i),10],1.6,1.6,'woodDark');
  }
  p.canoe(54,109,27,'vermilion');
  if(ctx.hi) {
    trekker(p,0,8,76.3,'gold');
    trekker(p,-44,95,32,'vermilion');
  }
}

export function forestCrossing(ctx) {
  const lagoon=/lekki/i.test(ctx.landmark.name);
  addCyl(ctx,.144,.15,.012,ctx.hi?32:16,lagoon?'oceanDeep':'forestDark');
  (lagoon?lekki:nyungwe)(ctx,woodland(ctx));
}

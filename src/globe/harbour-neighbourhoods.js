import survey from '../data/harbour-blocks.json' with { type: 'json' };
import { brooklyn, grid, jersey } from './new-york-shores.js';

const { abs, atan2, cos, hypot, min, sin } = Math;
const walls = [0x965643,0xb88562,0xdac6a3,0x834b3c,0x9e795f,0xb1a394];
const roofs = [0x57525a,0xa99c91,0x71737b,0xd0c7b7,0x605b57];

// Beyond the modelled piers, reuse the merged OpenFreeMap block outlines.
// Distances in the compact survey are thousandths of a harbour scene unit.
export function boroughStreets({box, height, lime}, quality) {
  const radius = quality ? 1.8 : 1.35;
  const park = (x,z) => x<0 && x>-.57 && z>-.4;
  function open(x,z) {
    if (hypot(x,z)>radius || park(x,z)) return false;
    return Math.max(grid*jersey(z/grid)-x,x-grid*brooklyn(z/grid))>.226;
  }
  for(const [a,b,c,d] of survey.streets) {
    const x=(a+c)/2000,z=(b+d)/2000;
    if(!open(x,z))continue;
    const y=height(x,z);
    const length=hypot(a-c,b-d)/1000;
    box(x,z,y-.002,length+.004,.008,.0026,0x696765,atan2(b-d,c-a));
    // Small pools of light follow the same street segments as the
    // road, offset towards the kerb. Keep the shipping lanes dark.
    if(length>.025 && y>.012) {
      const u=x+(b-d)*.000003/length, v=z+(c-a)*.000003/length;
      box(u,v,y+.001,.0048,.0048,.0007,0xffbf6e,0,'streetlight');
    }
  }
  for(const [u,v,l,w,angle] of survey.lots) {
    const x=u/1000,z=v/1000;
    if(!open(x,z))continue;
    const y=height(x,z), yaw=angle/100;
    const seed=abs(u*17+v*11);
    const span=min(.065,.008+l*.00082),depth=min(.047,.008+w*.00077);
    const h=.008+.01*abs(sin(seed))+.019*abs(cos(x*11+z*6))**8;
    const industrial=span>.046 && depth>.025;
    const top=y+(industrial?.012:h);
    box(x,z,y-.006,span,depth,top-y+.006,industrial?0x978d83:walls[seed%6],yaw,'block');
    box(x,z,top,span+.001,depth+.001,.0018,roofs[seed%5],yaw);
    if(industrial || seed%7===0)
      box(x,z,top+.0018,span*.58,depth*.36,industrial?.002:.008,0x888985,yaw);
    if(seed%8===0)lime(x+.025*sin(yaw),z+.025*cos(yaw),seed,.92);
  }
  // Rows of trees beside the tracks south of the turnpike and the paths
  // inland of the ferry slip connect the park to the brownstone streets.
  for(let i=0;i<22;i++){
    const x=-.56+.017*i,z=-.342+.22*(x+.56);
    if(height(x,z)>.01)lime(x,z,i,1.12);
  }
}

// The iron bridge spans local X, so the eastings of both survey layers
// run along -Z. Keep smaller terraces between the detailed core and
// the regional chart, with trees in the steepest gaps on Gaia's slope.
export function douroStreets({put,height,quality,seaLevel}) {
  const roofs=[0xb55e41,0x9e4936,0xb37552,0xa8634a,0x945343];
  for (const [u,v,w,d,angle] of survey.porto.lots) {
    const x=v/1000,z=-u/1000,r=hypot(x,z),seed=abs(u*31-v*19);
    if(r<1.10 || (quality===0 && (r>1.72 || seed%3===1)))continue;
    const y=height(x,z),a=angle/100+Math.PI/2;
    if(y<seaLevel+.009)continue;
    const span=min(.059,.006+w*.00092),depth=min(.045,.005+d*.00091);
    const dx=.5*span*cos(a),dz=-.5*span*sin(a);
    const high=Math.max(y,height(x+dx,z+dz),height(x-dx,z-dz));
    if(high-y>.02)continue;
    const eaves=high+.009+.014*abs(sin(seed));
    const base=y-.019;
    put('house',walls[seed%6],x,(base+eaves)/2,z,span,eaves-base,depth,a);
    put('tiles',roofs[seed%5],x,eaves+.001,z,span+.001,.003,depth+.001,a);
  }
  for (const [u,v,s,t] of survey.porto.streets) {
    const x=(v+t)/2000,z=-(u+s)/2000;
    const y=height(x,z);
    if(y<seaLevel+.008)continue;
    const span=hypot(v-t,u-s)/1000;
    const slope=atan2(height(t/1000,-s/1000)-height(v/1000,-u/1000),span);
    put('terrace',0xada095,x,y-.001,z,span+.002,.003,.009,atan2(s-u,t-v),slope);
    if((u+v)%3===0)put('streetlight',0xffd597,x,y+.008,z,.003,.002,.003);
  }
}

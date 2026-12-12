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
    box(x,z,y-.002,hypot(a-c,b-d)/1000+.004,.008,.0026,0x696765,atan2(b-d,c-a));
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

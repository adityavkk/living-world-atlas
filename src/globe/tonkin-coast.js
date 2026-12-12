// The same shoreline drives the airborne chart, coastal shelves and shore
// buildings. Simplified from the Hạ Long arrival map (© OpenStreetMap
// contributors, ODbL), centred on 20.91 N, 107.18 E. X east, Z south.
export const BAY_KM_PER_UNIT = 14.5;
const { sin, cos, hypot, max } = Math;
const coast = [
  [-2,-.11],[-1.43,-.29],[-1.10,-.23],[-.88,-.38],[-.81,-.65],
  [-.695,-.68],[-.63,-.35],[-.54,-.28],[-.21,-.231],[.015,-.212],
  [.139,-.341],[.27,-.477],[.42,-.606],[.95,-.644],[1.16,-.82],[2,-1.06]
];
export function beach(x) {
  const ripple=.018*sin(33*x)+.009*cos(71*x)+.012*sin(17*x);
  for(let i=1;i<coast.length;i++){
    const [u,v]=coast[i];
    if(x>u)continue;
    const [a,b]=coast[i-1];
    return b+(x-a)*(v-b)/(u-a)+ripple;
  }
  return -1.06+ripple;
}
export function shoreOffset(x,z) {
  const w=x+1.18-.34*(z-.75);
  const catBa=.564-hypot(w, .89*(z-.77))+.058*sin(21*x+7*z)+.046*cos(29*z-4*x);
  return max(beach(x)-z, catBa);
}

const num=x=>x.toFixed(6);
export const shoreGLSL=`
float tonkinShore(vec2 p){
  float x=p.x,z=p.y;
  float coast=-1.06;
  ${coast.slice(1).map(([u,v],i)=>{
    const [a,b]=coast[i];
    return `if(x<=${num(u)}) coast=${num(b)}+(x-(${num(a)}))*(${num((v-b)/(u-a))}); else `;
  }).join('')} coast=-1.06;
  coast+=.018*sin(33.*x)+.009*cos(71.*x)+.012*sin(17.*x);
  float catBa=.564-length(vec2(x+1.18-.34*(z-.75),.89*(z-.77)))+
    .058*sin(21.*x+7.*z)+.046*cos(29.*z-4.*x);
  return max(coast-z,catBa);
}`;

// The same shoreline drives the airborne chart, coastal shelves and shore
// buildings. Simplified from the Hạ Long arrival map (© OpenStreetMap
// contributors, ODbL), centred on 20.91 N, 107.18 E. X east, Z south.
export const BAY_KM_PER_UNIT = 14.5;
const { sin, cos, hypot, max, min } = Math;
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
// Tidal arms north of the harbour, with a narrow mouth between
// wooded ridges. Each ellipse stores a centre, two radii and shear.
const arms=[
  [-.725,-.60,.141,.111,-.22],[-.90,-.646,.253,.043,.30],
  [-.554,-.666,.238,.045,-.52],[-.70,-.79,.033,.186,-.29]
];
export function shoreOffset(x,z) {
  const w=x+1.18-.34*(z-.75);
  const catBa=.564-hypot(w, .89*(z-.77))+.058*sin(21*x+7*z)+.046*cos(29*z-4*x);
  let shore=max(beach(x)-z,catBa);
  {
    const px=x+.021*sin(43*z)+.008*sin(106*z);
    const pz=z+.022*cos(34*x+11*z)+.012*sin(67*x);
    for(const [u,v,a,b,tilt] of arms){
      const dx=px-u;
      shore=min(shore,(hypot(dx/a,(pz-v-tilt*dx)/b)-1)*b);
    }
  }
  return shore;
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
  float shore=max(coast-z,catBa);
  {
    float px=x+.021*sin(43.*z)+.008*sin(106.*z);
    float pz=z+.022*cos(34.*x+11.*z)+.012*sin(67.*x);
    ${arms.map(([u,v,a,b,t])=>`{
      float dx=px-(${num(u)});
      shore=min(shore,(length(vec2(dx/${num(a)},(pz-(${num(v)})-dx*(${num(t)}))/${num(b)}))-1.)*${num(b)});
    }`).join('')}
  }
  return shore;
}`;

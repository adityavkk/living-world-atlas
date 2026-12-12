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
  const catBa=max(.535-hypot(w,.92*(z-.77)),.23-hypot(x+1.04,.81*(z-.41)),
    .15-hypot(x+.91,1.5*(z-.60)),.128-hypot(.75*(x+.64),z-.83))
    -.09*max(0,1-hypot(x+.83,1.7*(z-.51))/.146)
    +.019*sin(34*x+9*z)+.014*cos(51*z-13*x)+.009*sin(79*x+29*z);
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
  float catBa=max(max(.535-length(vec2(x+1.18-.34*(z-.75),.92*(z-.77))),
    .23-length(vec2(x+1.04,.81*(z-.41)))),max(.15-length(vec2(x+.91,1.5*(z-.60))),
    .128-length(vec2(.75*(x+.64),z-.83))))
    -.09*max(0.,1.-length(vec2(x+.83,1.7*(z-.51)))/.146)
    +.019*sin(34.*x+9.*z)+.014*cos(51.*z-13.*x)+.009*sin(79.*x+29.*z);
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

// The partly submerged ridges run in groups along the coast. Keep a
// lane to the junk from the south, and a second east-west ferry route.
export const ridges=[
  [-1.33,-.07,.11,.155],[-1.14,-.09,.068,.097],[-1.03,.045,.10,.086],
  [-.92,.101,.06,.09],[-.85,.153,.048,.094],[-.77,.21,.041,.054],
  [-.879,-.117,.059,.092],[-.64,-.102,.11,.149],[-.475,-.034,.043,.078],
  [-.405,-.161,.067,.149],[-.30,-.14,.047,.083],[-.34,.009,.043,.047],
  [-.785,.384,.054,.053],[-.669,.456,.051,.086],[-.604,.552,.068,.065],
  [-.555,.648,.04,.048],[-.461,.605,.059,.069],[-.351,.748,.067,.09],
  [-.479,.366,.074,.075],[-.354,.305,.059,.055],[-.282,.271,.036,.045],
  [-.264,.53,.078,.069],[-.153,.639,.041,.043],[-.132,.849,.05,.078],
  [-.063,.466,.034,.037],[-.036,.381,.027,.028],
  [.292,-.266,.074,.15],[.435,-.331,.101,.181],[.579,-.39,.046,.083],
  [.711,-.349,.082,.155],[.816,-.395,.039,.095],[.978,-.441,.053,.087],
  [1.177,-.251,.12,.206],[1.039,-.158,.07,.157],[.904,-.053,.063,.109],
  [.795,.046,.052,.07],[.651,.119,.07,.094],[.522,.107,.043,.05],
  [.374,.155,.045,.042],[.448,.203,.027,.025],
  [.477,.376,.054,.067],[.543,.469,.038,.042],[.59,.571,.07,.06],
  [.731,.496,.057,.058],[.802,.402,.079,.078],[.91,.31,.066,.111],
  [1.028,.201,.047,.073],[1.14,.123,.076,.094],[1.278,.142,.118,.149],
  [.964,.74,.059,.077],[1.043,.813,.104,.118],[.436,.868,.062,.057]
];

// Print outlines of the same ridges on the airborne chart. Cull by
// sector so the flight shader only visits the nearby tower silhouettes.
const sectors = new Map();
for (const [i,[x,z,r]] of ridges.entries()) {
  if (shoreOffset(x,z)>-r*.68) continue;
  const key=Math.floor(x*2);
  if (!sectors.has(key)) sectors.set(key,[]);
  const group=sectors.get(key);
  group.push([x,z,r,.71+.28*Math.cos((i+1)*4)]);
  if (r>.05) group.push([x+1.02*r*cos(i*2.4),z+.94*r*sin(i*2.4),r*.59,.71+.28*cos((i+3.6)*4)]);
}

export const bayChartGLSL=shoreGLSL+`
float bayChart(vec2 p) {
  float land=tonkinShore(p);
  // Fracture each chain along its own coves and saddles. The outer
  // lobes follow the same companion crags as the local relief.
  vec2 q=p+.012*sin(p.yx*79.+p*21.)+.006*cos(p*173.-p.yx*102.);
  float stone=-1.;
  ${[...sectors].map(([i,group])=>`
  if(abs(p.x-(${num(i*.5+.25)}))<.52) {
    ${group.map(([x,z,r,aspect])=>`stone=max(stone,${num(r)}-length((q-vec2(${num(x)},${num(z)}))*vec2(1.,${num(1/aspect)})));`).join('\n    ')}
  }`).join('')}
  return max(land,stone);
}`;

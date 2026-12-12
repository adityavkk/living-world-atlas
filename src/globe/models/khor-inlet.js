import { BufferGeometry, Float32BufferAttribute, MathUtils } from 'three';
import { attachMesh } from './primitives.js';

const {sin,cos,abs,hypot,min,max,PI,floor} = Math;
const {smoothstep,lerp} = MathUtils;
const smoothUnion=(a,b,span)=>min(a,b)-.25*max(0,span-abs(a-b))**2/span;

// Broad flooded basin, an eastern bight and a recurved spit sheltering
// the upper arm. Negative distances lie within the tidal channel.
function margin(x,z) {
  const basin=hypot((x+.024)*.7,z+.019*sin(18*x)+.015)-.089;
  const arm=hypot(.81*(x-.098),z+.081)-.059;
  const west=hypot(.57*(x+.145),z+.069+.039*sin(14*x))-.058;
  const coast=smoothUnion(smoothUnion(basin,arm,.035),west,.044);
  const course=.084+.085*sin(z*17-.62);
  const creek=abs(x-course)-.036-.009*cos(z*23)-.076*max(z,0);
  const mouth=smoothUnion(coast,max(creek,.002-z),.064);
  const sea=.326+.044*sin(x*11)+.028*cos(x*24)-z;
  const flood=smoothUnion(mouth,sea,.097);
  const spit=hypot((x+.09)*.64,z-.044-.019*sin(x*22))-.018;
  const knoll=hypot((x-.12)*.73,z+.008+.012*sin(32*x))-.013;
  return -smoothUnion(-flood,min(spit,knoll),.016);
}

// Wind transports sand over a long stoss slope and down a short slip face.
// Adjacent crescent crests taper at different rates, so their overlapping
// horns create winding saddles instead of a grid of intersecting peaks.
function barchans(x,z) {
  const u=x*.93+.368*z,v=z*.93-.368*x;
  const n=floor(v/.231);
  let dune=0;
  for(let i=n-1;i<=n+1;i++){
    const phase=i*1.734;
    const bend=sin(13.4*u+phase+.38*cos(6*u-1.39*phase));
    const crest=i*.231-.024+.086*bend+.011*sin(25*u+phase*3);
    const t=v-crest;
    const span=t<0?.198+.025*bend:.084+.013*bend;
    if(abs(t)>span)continue;
    const lift=.074+.028*cos(9.3*u+phase*4)+.023*sin(18.8*u-phase);
    const roll=.5+.5*cos(PI*t/span);
    const y=lift*roll*(1-.14*bend);
    dune=.5*(dune+y+hypot(dune-y,.006));
  }
  return dune;
}

export function inletRelief(x,z,water) {
  const bank=margin(x,z);
  if(bank<-.06)return water-.016;
  const heel=water+.25*min(.027,bank);
  if(bank<=0)return heel;
  const shore=smoothstep(z,.068,.232);
  const ridges=barchans(x,z)*(1-.72*shore);
  return heel+smoothstep(bank,.009,.103)*ridges+
    smoothstep(bank,.013,.084)*(.004+.003*cos(24*x+29*z+1.4*sin(19*x)));
}

// The same coast sampled in polar coordinates for the compact turntable.
// All outer vertices dip below the sea, leaving no exposed wall.
export function inletMiniature(ctx) {
  const sides=ctx.hi?116:60,steps=ctx.hi?47:25;
  attachMesh(ctx,'khor-dunes-'+sides,()=>{
    const vertices=[0,.004,0],indices=[];
    for(let i=1;i<=steps;i++){
      const r=.144*i/steps;
      for(let j=0;j<sides;j++){
        const a=j*PI*2/sides;
        const x=r*cos(a),z=r*sin(a);
        const y=inletRelief(x*1.69,z*1.69,.012);
        vertices.push(x,lerp(.012+.73*(y-.012),.007,smoothstep(r,.127,.144)),z);
        const curr=1+(i-1)*sides+j,next=1+(i-1)*sides+(j+1)%sides;
        if(i===1)indices.push(0,next,curr);
        else indices.push(curr-sides,next-sides,curr,curr,next-sides,next);
      }
    }
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(vertices,3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  },'sandLight').userData.dune=true;
}

// The water mesh is a two-triangle plane. Re-evaluate the same unions in
// the fragment shader to tint shallows without a per-site depth texture.
const depthCode=`
  vec2 kh=waterPoint.xz;
  float basinK=length(vec2((kh.x+.024)*.7,kh.y+.019*sin(18.*kh.x)+.015))-.089;
  float armK=length(vec2(.81*(kh.x-.098),kh.y+.081))-.059;
  float westK=length(vec2(.57*(kh.x+.145),kh.y+.069+.039*sin(14.*kh.x)))-.058;
  float coastK=bayUnion(bayUnion(basinK,armK,.035),westK,.044);
  float courseK=.084+.085*sin(kh.y*17.-.62);
  float creekK=max(.002-kh.y,abs(kh.x-courseK)-.036-.009*cos(kh.y*23.)-.076*max(kh.y,0.));
  float mouthK=bayUnion(coastK,creekK,.064);
  float seaK=.326+.044*sin(kh.x*11.)+.028*cos(kh.x*24.)-kh.y;
  float floodK=bayUnion(mouthK,seaK,.097);
  float spitK=length(vec2((kh.x+.09)*.64,kh.y-.044-.019*sin(kh.x*22.)))-.018;
  float knollK=length(vec2((kh.x-.12)*.73,kh.y+.008+.012*sin(32.*kh.x)))-.013;
  float depthK=bayUnion(-floodK,min(spitK,knollK),.016);
  float barK=.004*sin(93.*kh.y+8.*sin(kh.x*19.))+.002*sin(kh.x*198.+39.*kh.y);
  float shelfK=smoothstep(.002,.027,depthK+barK);
  diffuseColor.rgb=mix(vec3(.253,.737,.62),diffuseColor.rgb,shelfK);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.003,.183,.278),smoothstep(.029,.094,depthK+barK));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004,.117,.215),smoothstep(.39,.8,kh.y));
  float washK=sin(depthK*662.+waveTime*1.7+sin(141.*kh.x+kh.y*58.));
  diffuseColor.rgb+=.127*smoothstep(.66,.99,washK)*(1.-smoothstep(.0,.014,depthK));
`;

export function finishInlet(ground,water) {
  const oldWater=water.onBeforeCompile;
  water.customProgramCacheKey=()=>'khor-tidal-water';
  water.onBeforeCompile=shader=>{
    oldWater(shader);
    shader.fragmentShader=`
      float bayUnion(float a,float b,float k){
        float h=max(0.,k-abs(a-b));
        return min(a,b)-.25*h*h/k;
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n'+depthCode);
  };
  const sand=ground.material,oldSand=sand.onBeforeCompile;
  sand.customProgramCacheKey=()=>'khor-dune-sand';
  sand.onBeforeCompile=shader=>{
    oldSand(shader);
    shader.vertexShader='varying float elevationK;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nelevationK=position.y;');
    shader.fragmentShader='varying float elevationK;\n'+shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      {
        float dryK=smoothstep(.0128,.018,elevationK);
        float highK=smoothstep(.022,.091,elevationK);
        vec2 windK=terrainXZ;
        float sandK=991.*(windK.y*.93-windK.x*.368)+4.*sin(windK.x*51.+windK.y*10.);
        float grainK=sin(sandK+1.8*cos(windK.x*117.+27.*windK.y))*(1.-smoothstep(1.4,4.,fwidth(sandK)));
        diffuseColor.rgb*=mix(vec3(.67,.64,.61),vec3(1.05,1.12,1.16),dryK);
        diffuseColor.rgb*=vec3(1.,1.-.19*highK,1.-.41*highK)+.034*grainK;
        roughnessFactor=mix(.39,roughnessFactor,dryK);
      }`);
  };
}

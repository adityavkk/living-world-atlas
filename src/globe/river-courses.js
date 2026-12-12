import { MathUtils } from 'three';

const { smoothstep } = MathUtils;

// The approach shader and the 3D camera must agree on the first
// visible rooftops. Cap the camera lift beyond that point for depth precision.
export const YAMUNA_APPROACH = 2.392;
export const YAMUNA_REVEAL = 2.294;
export const MAX_VALLEY_SCALE = 32;

// Compressed bends from the arrival maps. The Dom Luís span and its two
// landings occupy the straight reach, with the wider estuary downstream.
export function douro(z) {
  // Follow the z14 estuary from the upstream curve to the downstream
  // sweep past Gaia. The short straight section supports both landings.
  if (z < 0) return -.149 * smoothstep(-z,.103,.48) - .081 * smoothstep(-z,.48,1.02)
    + .48 * smoothstep(-z,1.17,1.96);
  return .161 * smoothstep(z,.103,.65) - .072 * smoothstep(z,.95,1.2)
    - .75 * smoothstep(z,1.18,2.17);
}

export function douroHalfWidth(z) {
  const reach = Math.abs(z);
  // Widen beyond the historic quays, then narrow through the bend.
  // These sections follow both banks of the z14 chart (in scene units).
  if (z<0) return .081 + .046*smoothstep(reach,.146,.54)
    + .11*smoothstep(reach,1.4,1.92);
  return .081 + .089*smoothstep(z,.146,.63) + .055*smoothstep(z,.60,.94)
    + .087*smoothstep(z,1.04,1.4) - .10*smoothstep(z,1.4,1.85)
    + .104*smoothstep(z,1.96,2.28);
}

// Agra, traced from the Yamuna waterway in the arrival map (OpenStreetMap
// contributors, ODbL). The upstream arm turns north by the fort, rounds
// the Taj and runs northeast to the next broad oxbow. The illustrated
// reach compresses the north-south distances to keep the two sites in view.
// Store the tangent at each point so adjacent curves share a direction.
const bends = [
  [-11,-5.86,.5],[-8.5,-4.12,.67],[-7.25,-3.8,-.26],[-6,-4.41,-.48],
  [-5,-4.35,.92],[-4.2,-2.19,1.5],[-3,-1.58,-.14],[-2.34,-1.91,-.19],[-1.73,-1.78,.51],
  [-1.18,-1.62,.14],[-.88,-1.37,1.61],[-.645,-.89,1.68],
  [-.45,-.59,1.53],[-.225,-.35,.48],[-.062,-.303,.04],
  [.125,-.34,-.46],[.315,-.485,-1.08],[.72,-.97,-.68],
  [1.21,-1.122,-.27],[1.78,-1.316,-.18],[2.16,-1.18,.87],
  [2.62,-.65,.91],[3,-.50,.01],[3.72,-.64,-.17],[4.88,-.7,.33],
  [6.02,-.15,-.08],[6.99,-.31,.44],[7.67,1.08,1.74],[9.42,2.5,.23],[11,3.98,1.]
];
const reaches = bends.slice(1).map(([end,z1,s1],i)=>{
  const [start,z0,s0]=bends[i];
  const span=end-start, delta=z1-z0;
  return {start, end, span, a: z0, b: s0*span,
    c: 3*delta-(2*s0+s1)*span, d: (s0+s1)*span-2*delta};
});

export function yamunaWidth(x) {
  return .074+.012*Math.sin(x*13)+.008*Math.cos(x*22)+.005*Math.sin(x*34);
}

export function yamuna(x) {
  for (const {start,end,span,a,b,c,d} of reaches) {
    if (x>end) continue;
    const t=Math.max(0,(x-start)/span);
    return a+t*(b+t*(c+t*d))+.006*Math.sin(x*28)+.002*Math.sin(x*59);
  }
  return bends.at(-1)[1];
}

// Generate the flight silhouette from the same cubic segments sampled by
// the mesh, so widening the camera cannot move a riverbank under the cloud.
export const yamunaGLSL=`float yamuna(float x) {
  float t;
  float ripple=.006*sin(x*28.)+.002*sin(x*59.);
  ${reaches.map(({start,end,span,a,b,c,d})=>`
    if(x<=${end.toFixed(4)}) {
      t=max(0.,(x-(${start.toFixed(4)}))/${span.toFixed(4)});
      return ${a.toFixed(6)}+t*(${b.toFixed(6)}+t*(${c.toFixed(6)}+t*(${d.toFixed(6)})))+ripple;
    }`).join('')}
  return ${bends.at(-1)[1].toFixed(6)};
}`;

// The flight and the land mesh sample the same field boundaries in
// river coordinates. Screen-space derivatives soften narrow irrigation
// channels as parcels shrink to less than a pixel.
export const yamunaFields = `
// An overhead view needs the same hierarchy as the valley floor. Join the
// bazaars to suburban ribbons along the Delhi, Jaipur and Kanpur roads.
// Keep intersections in terrain coordinates so the lanes carry through
// onto the mesh and remain visible offline without a second streets tile.
float parcelSeed(vec2 k) {
  vec3 h=fract(k.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  return fract((h.x+h.y)*h.z);
}

vec3 valleyOutskirts(vec2 p, vec3 soil, float pixel) {
  float radius=length((p+vec2(.48,-.12))*vec2(.84,1.15));
  vec2 a=p+vec2(.20*sin(p.y*.92)+.056*cos(p.y*3.),.21*sin(p.x*1.31)+.076*sin(3.95*p.x));
  float west=abs(a.y-.38*a.x-.35);
  float south=abs(a.x+.53*a.y+.54);
  float east=abs(a.y+.31*a.x-.41);
  float road=min(min(west,east),min(south,abs(a.x-.71*a.y-.25)));
  // A curving bypass around the old quarters, broken by orchards.
  float arc=abs(length((a+vec2(.46,.16))*vec2(.68,.95))-2.33);
  road=min(road,arc);
  vec2 tile=mat2(.89,.45,-.45,.89)*a;
  vec2 node=tile/2.95;
  float seed=parcelSeed(floor(node));
  vec2 centre=fract(node)-vec2(.31+.38*seed,.33+.34*fract(seed*7.2));
  float hamlet=length(centre*vec2(2.1,3.45));
  float lane=min(road,abs(centre.y+.13*sin(centre.x*7.))*3.45);
  float noise=sin(4.4*p.x+1.3*p.y)*cos(5.9*p.y)+.42*sin(13.*p.y-9.*p.x);
  float ring=1.-smoothstep(1.06,2.90,radius+.43*noise-.46*cos(1.7*p.x+p.y));
  float fringe=(1.-smoothstep(.10,.74,road+.14*noise))*(1.-smoothstep(1.6,5.6,radius));
  float villages=1.-smoothstep(.04,.19+.31*seed,hamlet+.033*noise);
  // Larger market towns gather where the arterial roads meet the
  // local lanes. Scatter small compounds along their approach roads.
  float junction=min(length(a-vec2(-6.46,-2.1)),length(a-vec2(5.12,2.31)));
  junction=min(junction,min(length(a-vec2(-3.59,5.79)),length(a-vec2(7.16,-1.81))));
  junction=min(junction,min(length(a-vec2(-9.5,3.36)),length(a-vec2(12.2,4.99))));
  float borough=1.-smoothstep(.21,1.19,junction+.22*noise+.32*min(1.,road));
  float ribbon=(1.-smoothstep(.02,.32,road))*(.45+.45*sin(4.2*a.x+a.y*1.4));
  float density=max(max(borough,ribbon),max(villages,max(ring,fringe)));
  // Group small sun-baked roofs into wards before they fall below a pixel.
  vec2 blocks=tile+vec2(.02*sin(p.y*13.),.02*cos(p.x*18.));
  float ward=parcelSeed(floor(blocks*vec2(7.,9.)));
  vec2 plot=blocks*vec2(29.,46.);
  float roof=parcelSeed(floor(plot));
  float terracotta=mix(roof,.52,smoothstep(.009,.031,pixel));
  vec3 town=mix(vec3(.19,.133,.084),vec3(.63,.461,.297),terracotta);
  // Lit parapets and narrow shaded lanes resolve before the 3D blocks.
  vec2 side=fract(plot);
  float lit=smoothstep(.06,.15,side.x)*smoothstep(.12,.22,side.y);
  float coping=step(.87,side.x)+step(.88,side.y);
  town*=mix(.46+.6*lit+.18*coping,1.,smoothstep(.003,.022,pixel))*(.74+.55*ward);
  town*=mix(vec3(.83,.82,.73),vec3(1.13,.97,.88),parcelSeed(floor(tile*2.7)));
  float green=1.-smoothstep(.05,.12,ward+.09*(roof-.5));
  town=mix(town,vec3(.085,.141,.049),green*.86);
  float suburb=smoothstep(.13,.69,density+.27*(ward-.5));
  vec3 ground=mix(soil,town,suburb);
  float avenue=1.-smoothstep(.008,.026+pixel,road);
  float track=1.-smoothstep(.003,.012+pixel*.6,lane);
  float line=max(avenue,.62*track);
  ground*=1.-.24*(1.-smoothstep(.019,.059+pixel,lane));
  return mix(ground,vec3(.692,.528,.323),line*.79/(1.+pixel*9.));
}

vec3 cropFields(vec2 p) {
  vec2 warp=p+vec2(.031*sin(p.y*7.+p.x*2.),.054*cos(4.*p.x+2.*p.y));
  float belt=sin(2.1*p.x+1.21*p.y)+.48*cos(7.*p.y-3.*p.x);
  warp+=.27*vec2(sin(.64*p.x+.4*p.y),cos(p.y-.51*p.x));
  vec2 rows=mat2(.94,-.342,.342,.94)*warp;
  if (belt<-.15) rows=mat2(.72,.69,-.69,.72)*warp;
  if (belt>.78) rows=mat2(.98,.2,-.2,.98)*warp;
  vec2 estate=floor(rows*vec2(2.5,3.));
  float seed=fract(dot(estate,vec2(.31871,.76333)));
  vec2 field=seed<.34?rows.yx:rows;
  vec2 q=field*vec2(9.+floor(seed*5.),18.-floor(seed*6.))+seed*17.;
  float crop=fract(sin(dot(floor(q),vec2(7.91,34.11)))*1742.);
  vec3 leaves=mix(vec3(.111,.163,.049),vec3(.261,.294,.108),.31*seed+.69*crop);
  vec3 loam=mix(leaves,vec3(.378,.288,.125),smoothstep(.58,.94,crop));
  vec2 margin=.5-abs(fract(q)-.5);
  float pixel=max(.001,length(fwidth(p)));
  float edge=smoothstep(.01,.04+pixel*5.,min(margin.x,margin.y));
  vec3 soil=loam*(.87+.13*edge);
  float grove=abs(belt-.62+.2*sin(9.*p.x)+.06*cos(34.*p.y));
  soil=mix(soil,vec3(.071,.132,.055),.64*(1.-smoothstep(.02,.25,grove)));
  soil*=.97+.06*sin(33.*p.y+21.*p.x)*cos(8.*p.y-17.*p.x);
  // Preserve the larger farms at regional heights. Fade individual
  // furrows, then whole plots, as the footprint of a pixel grows.
  vec2 valley=warp+.61*vec2(sin(.45*p.x+.29*p.y),cos(p.y*.66+.26*p.x));
  vec2 farms=valley*vec2(1.19,1.86);
  if (sin(valley.x*.53-.21*valley.y)+.62*cos(valley.y*.64)<0.)
    farms=mat2(.52,-.854,.854,.52)*farms;
  float farm=parcelSeed(floor(farms));
  vec3 straw=mix(vec3(.164,.195,.075),vec3(.523,.367,.182),farm);
  float canal=min(abs(fract(farms.x)-.5),abs(fract(farms.y)-.5));
  straw*=.82+.18*smoothstep(.0,.038+pixel,canal);
  float beltTint=parcelSeed(floor(rows*.48));
  straw=mix(straw,vec3(.571,.435,.253),.13+.40*beltTint);
  soil=mix(soil,straw,smoothstep(.002,.034,pixel));
  return valleyOutskirts(p,soil,pixel);

}`;

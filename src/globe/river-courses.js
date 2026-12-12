import { MathUtils } from 'three';

const { smoothstep } = MathUtils;

// The approach shader and the 3D camera must agree on the first
// visible rooftops. Cap the camera lift beyond that point for depth precision.
export const YAMUNA_REVEAL = 2.294;
export const MAX_VALLEY_SCALE = 32;

// Compressed bends from the arrival maps. The Dom Luís span and its two
// landings occupy the straight reach, with the wider estuary downstream.
export function douro(z) {
  if (z < 0) return -.173 * smoothstep(-z, .122, .61) + .089 * smoothstep(-z, .62, 1.24);
  return .078 * smoothstep(z, .125, .425) - .194 * smoothstep(z, .415, .858)
    + .30 * smoothstep(z, .87, 1.43);
}

export function douroHalfWidth(z) {
  return .081 + .019 * smoothstep(Math.abs(z), .29, .68) + .015 * smoothstep(z, .68, 1.2);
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
vec3 cropFields(vec2 p) {
  vec2 warp=p+vec2(.031*sin(p.y*7.+p.x*2.),.054*cos(4.*p.x+2.*p.y));
  float belt=sin(2.1*p.x+1.21*p.y)+.48*cos(7.*p.y-3.*p.x);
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
  return mix(soil,vec3(.247,.243,.097),smoothstep(.005,.048,pixel));
}`;

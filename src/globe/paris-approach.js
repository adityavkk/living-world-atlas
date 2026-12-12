import { arrivalMaps } from './arrival-maps.js';
import { paris } from './harbour-flight.js';

// In the packed chart the right-hand square is the high-resolution
// survey. Work relative to the tower to avoid subtracting two large
// Mercator coordinates in the fragment shader.
function survey({x,y,zoom,span}) {
  const lat = paris.lat * Math.PI / 180;
  const across = 40030 * Math.cos(lat) * span / 2**zoom;
  const centreX = ((.5+paris.lon/360) * 2**zoom - x) / span;
  const centreY = 1 - ((.5-Math.asinh(Math.tan(lat))/(2*Math.PI)) * 2**zoom - y) / span;
  return `vec2(${centreX},${centreY})+km/${across}`;
}

export const parisDistrict = /* glsl */ `
vec2 seineBanks(vec2 km) {
  // The illustrated quays compress the first bend towards Alma. Keep
  // their centreline through the last modelled blocks, then rejoin the
  // mapped course. Only displace the chart normal to the river.
  vec2 along=vec2(${Math.cos(paris.yaw)},${-Math.sin(paris.yaw)});
  vec2 across=vec2(along.y,-along.x);
  vec2 p=vec2(dot(km,along),dot(km,across))/${paris.km};
  float bank=-.329+.081*sin(4.8*p.x)-.039*cos(6.2*p.x);
  float course=-.36+.12*smoothstep(.12,.76,-p.x)+.63*pow(max(0.,p.x-.31),2.);
  float reach=1.-smoothstep(.52,.77,abs(p.x));
  // Extend the outside of the bend past the quay before curving back
  // towards the surveyed trace, so the river enters from the horizon.
  float bend=.32*smoothstep(.58,1.04,p.x)*(1.-smoothstep(1.52,2.72,p.x));
  float shift=((course-bank)*reach+bend)*(1.-smoothstep(.16,1.08,abs(p.y-bank)));
  return km+across*${paris.km}*shift;
}

vec4 parisChart(vec2 km, vec2 dims) {
  km=seineBanks(km);
  // Three co-registered surveys, packed together. Sample at the
  // footprint of a screen pixel, with a soft overlap before each edge.
  vec2 q=${survey(arrivalMaps.eiffel_tower.detail)};
  vec2 mid=${survey(arrivalMaps.eiffel_tower.middle)};
  float side=2.*dims.y-dims.x;
  vec2 edge=min(q,1.-q);
  float detail=smoothstep(.01,.18,min(edge.x,edge.y))*(1.-smoothstep(1.75,5.2,length(km)));
  vec2 uv=vec2(1.-(1.-q.x)*dims.y/dims.x,q.y);
  vec2 suburbs=vec2(0.,1.)+(mid-vec2(0.,1.))*side/dims;
  float lod=max(0.,log2(max(.001,length(fwidth(q))*dims.y*.707)));
  float midLod=max(0.,log2(max(.001,length(fwidth(mid))*side*.707)));
  vec3 ink=mix(textureLod(uArrival,suburbs,midLod).rgb,textureLod(uArrival,uv,lod).rgb,detail);
  edge=min(mid,1.-mid);
  float coverage=smoothstep(.01,.2,min(edge.x,edge.y))*(1.-smoothstep(4.,12.,length(km)));
  return vec4(ink,coverage*(1.-smoothstep(20.,85.,uHarbour.w)));
}

// Keep the central reach and its street scale while the optional chart
// loads. The broad regional image resolves only the whole conurbation.
vec3 parisPlan(vec2 km) {
  km=seineBanks(km);
  float north=.59+1.16*min(0.,km.x-.22)-.46*max(0.,km.x-1.6);
  north+=smoothstep(.8,3.2,abs(km.x))*(.67*sin(1.09*km.x)+.36*sin(2.1*km.x));
  float bank=abs(km.y-north)*mix(.66,.91,smoothstep(.12,.45,km.x));
  float aa=max(.004,fwidth(bank));
  // Let the quays and radial avenues lead into irregular blocks. At
  // altitude retire individual lanes in favour of their area average.
  vec2 p=mat2(.81,.59,-.59,.81)*km;
  p+=.09*vec2(sin(2.3*p.y),cos(2.68*p.x));
  vec2 grid=abs(mod(p+vec2(.115,.17),vec2(.23,.34))-vec2(.115,.17));
  float diagonal=abs(mod(dot(km,vec2(.25,.97))+.25,.5)-.25);
  vec2 ray=km-vec2(.05,1.72);
  float spokes=abs(sin(6.*atan(ray.y,ray.x)))*length(ray)/6.;
  float boulevard=min(min(grid.x,grid.y),min(diagonal,min(spokes,abs(bank-.102))));
  float activity=noise3(vec3(km*2.1,.72));
  float street=(1.-smoothstep(.002,.014+aa, boulevard))*(1.-smoothstep(.009,.04,aa));
  street*=.35+.65*smoothstep(.26,.6,activity);
  vec3 ink=mix(vec3(.34,.19,.13),vec3(.83,.71,.52),street);
  float bois=length((km-vec2(-3.6,.4))*vec2(.75,.45))+.32*(activity-.5);
  ink=mix(ink,vec3(.092,.174,.047),1.-smoothstep(.72,1.24,bois));
  return mix(vec3(.018,.105,.22),ink,smoothstep(.066-aa,.066+aa,bank));
}

vec3 parisLights(vec2 km, vec3 ink, float night) {
  float river=smoothstep(.01,.15,ink.b-ink.r);
  float garden=smoothstep(.0,.08,ink.g-ink.r);
  float roof=smoothstep(.065,.142,ink.r-ink.g)*(1.-smoothstep(.39,.53,ink.r));
  float shadow=(1.-smoothstep(.08,.185,ink.r))*smoothstep(.014,.042,ink.r-ink.g);
  float zincTone=smoothstep(.20,.435,ink.r);
  float road=smoothstep(.48,.78,ink.r);
  float variation=noise3(vec3(km*14.,.73));
  float rise=smoothstep(1.1,4.9,log2(uHarbour.w));
  if(night>.5) {
    // Follow the surveyed avenues. Small pools of streetlight merge
    // into a continuous ribbon once the lamps fall below a pixel.
    float clarity=1.-smoothstep(.006,.023,length(fwidth(km)));
    float lamps=mix(.5,noise3(vec3(km*65.,.7)),clarity);
    float neighbourhood=noise3(vec3(km*3.8,.44));
    float shops=smoothstep(.38,.81,neighbourhood+.15);
    float windows=smoothstep(.47,.84,variation)*smoothstep(.31,.66,neighbourhood);
    vec3 zinc=mix(vec3(.047,.066,.101),vec3(.017,.029,.059),roof);
    vec3 ground=mix(zinc,vec3(.017,.030,.064),rise);
    vec3 glow=mix(vec3(.77,.39,.15),vec3(.56,.47,.30),neighbourhood);
    ground+=glow*(road*(.084+.33*lamps*lamps)+(.14+.42*rise)*(.014+.045*shops+.22*windows));
    ground=mix(ground,vec3(.009,.023,.036),garden);
    ground+=vec3(1.,.47,.105)*exp(-185.*dot(km,km));
    return mix(ground,mix(vec3(.005,.028,.067),vec3(.004,.015,.042),rise),river);
  }
  // Match the limestone, zinc and shaded courtyards of the meshes.
  vec3 zinc=mix(vec3(.123,.142,.16),vec3(.374,.363,.327),zincTone);
  vec3 blocks=mix(vec3(.438,.377,.298),zinc,roof);
  blocks=mix(blocks,vec3(.074,.073,.068),shadow);
  blocks=mix(blocks,vec3(.423,.363,.273),.68*rise);
  blocks=mix(blocks,vec3(.092,.168,.061),garden);
  blocks=mix(blocks,vec3(.42,.38,.316)+.252*rise,road);
  return mix(blocks*(.78+.44*variation),mix(vec3(.011,.127,.159),vec3(.026,.121,.224),rise),river);
}
`;

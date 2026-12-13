import { arrivalMaps, chartSample } from './arrival-maps.js';

function extent({detail}) {
  const factor=2 ** (detail.zoom-10);
  return 'vec3('+[detail.x/factor,1024-(detail.y+detail.span)/factor,detail.span/factor]
    .map(n=>n.toFixed(6)).join(',')+')';
}

// The detailed harbour charts encode parks in green, roofs in sienna,
// water in blue and roads in ivory. Resolve windows and tiles within
// those surveyed blocks as the ground sample distance falls.
export const harbourDistricts = /* glsl */ `
vec4 innerChart(vec2 position, bool porto, vec2 dims) {
  vec3 rect=porto ? ${extent(arrivalMaps.porto_bridge)} : ${extent(arrivalMaps.statue_liberty)};
  vec2 q=(position-rect.xy)/rect.z;
  vec2 edge=min(q,1.-q);
  float coverage=smoothstep(.015,.24,min(edge.x,edge.y));
  // Each chart packs the detail to the right of its own regional map.
  // The normalized coordinates agree but the pixel offsets differ.
  if (!porto) return vec4(${chartSample(arrivalMaps.statue_liberty.detail,'q')},coverage);
  vec3 detail=${chartSample(arrivalMaps.porto_bridge.detail,'q')};
  vec3 estuary=${extent({detail:arrivalMaps.porto_bridge.middle})};
  vec2 middle=(position-estuary.xy)/estuary.z;
  vec3 streets=${chartSample(arrivalMaps.porto_bridge.middle,'middle')};
  float reach=max(abs(q.x-.5),abs(q.y-.5));
  float variation=noise3(vec3(q*8.,.61))-.5;
  // Neighbourhoods resolve by footprint. Never paint a disc of the
  // roof colour onto a less detailed land-use survey.
  float district=1.-smoothstep(.17,.49,reach+variation*.14);
  return vec4(mix(streets,detail,district),smoothstep(.02,.24,min(.5-abs(middle.x-.5),.5-abs(middle.y-.5))));
}

vec3 waterfront(vec2 km, vec3 ink, bool porto, float night) {
  float water=smoothstep(.013,.12,ink.b-ink.r);
  float woods=smoothstep(-.01,.049,ink.g-ink.r);
  float paving=smoothstep(.48,.84,ink.r);
  float brick=smoothstep(.061,.211,ink.r-ink.g);
  // The inset includes the actual streets, parks and building footprints.
  // Keep their orientation at river level. Resolve just the lamps within
  // those lots, without bending a second grid of roofs across the town.
  if(porto){
    // Footprints turn into a fractional roof colour at lower mip
    // levels. Keep that coverage instead of dropping small buildings.
    float roof=smoothstep(.023,.217,ink.r-ink.g)*(1.-smoothstep(.35,.59,ink.r));
    float slope=noise3(vec3(km*.79,1.1));
    float canopy=noise3(vec3(km*6.3,.43));
    float trees=smoothstep(.007,.08,ink.g-ink.r);
    float road=smoothstep(.515,.846,ink.r);
    vec2 lamps=km*vec2(108.,90.);
    float grain=hash31(vec3(floor(lamps),1.8));
    float clear=1.-smoothstep(.38,1.22,length(fwidth(lamps)));
    if(night>.5){
      // Paving and roof masks carry the shape of Ribeira into the
      // terrain. Follow that fabric instead of placing a light per cell.
      float terraces=noise3(vec3(km*19.,.27));
      // Facades and streetlights occupy a larger fraction of each
      // sample as the roofs recede. Keep their integrated light.
      float bulb=mix(.139,.019+.117*grain*grain,clear)*(.44+1.16*terraces);
      vec3 pine=mix(vec3(.022,.045,.064),vec3(.043,.078,.086),.65*slope+.35*canopy);
      vec3 walls=mix(vec3(.036,.057,.088),pine,trees);
      walls=mix(walls,vec3(.072,.057,.059),roof);
      // Resolve the line of shopfronts along the light-coloured
      // paving as the rooftops merge into blocks in the distance.
      float frontage=smoothstep(.39,.62,ink.r)*smoothstep(.015,.145,ink.r-ink.g);
      float shops=frontage*(.042+.11*terraces)*(1.-trees);
      // Resolve individual lamps where a street is a few pixels wide.
      // Jitter the spacing, keep the points fixed to the surveyed paving
      // and conserve their average energy beyond the resolution limit.
      vec2 lane=km*vec2(41.,34.);
      vec2 tile=floor(lane);
      vec2 offset=vec2(hash31(vec3(tile,1.4)),hash31(vec3(tile,3.6)));
      vec2 local=fract(lane)-.5-.54*(offset-.5);
      float footprint=length(fwidth(lane));
      float variance=.012+.061*footprint*footprint;
      float pool=exp(-dot(local,local)/variance)*(.012/variance);
      float light=mix(.038,pool,1.-smoothstep(.36,1.06,footprint));
      float lampsOn=light*(.34+1.22*offset.x);
      float windows=bulb*(.83*roof+.32*road+.03);
      walls+=vec3(1.17,.54,.106)*(road*(.111+.137*terraces)+.84*shops+windows);
      walls+=vec3(1.32,.82,.31)*lampsOn*(1.5*road+.95*roof+.59*frontage)*(1.-trees);
      return mix(walls,vec3(.011,.055,.106),water);
    }
    vec3 walls=mix(vec3(.291,.254,.182),vec3(.116,.196,.066),trees);
    walls=mix(walls,vec3(.381,.154,.081)*(.82+.23*canopy+.13*mix(.5,grain,clear)),roof);
    walls=mix(walls,ink,.49)*(.88+.12*road);
    walls=mix(walls,vec3(.465,.396,.295),road);
    walls*=.76+.3*slope+.18*canopy;
    return mix(walls,vec3(.025,.119,.158),water);
  }
  float built=(1.-woods)*(1.-.72*paving);
  vec2 p=km.x<-.75 ? mat2(.975,.222,-.222,.975)*km :
    km.x>4.6 ? mat2(.873,-.488,.488,.873)*km : mat2(.874,.486,-.486,.874)*km;
  vec2 lot=p*vec2(26.,19.);
  float tile=hash31(vec3(floor(lot),2.9));
  float detail=1.-smoothstep(.28,1.,length(fwidth(lot)));
  float roofs=mix(.48,tile,detail);
  float shade=max(step(.87,fract(lot.y)),step(.91,fract(lot.x)));
  vec3 ground;
  if (night>.5) {
    float lit=smoothstep(.49,.95,tile);
    float glow=.06+.49*noise3(vec3(p*37.,.54));
    float lamps=mix(.069,lit*(.04+glow),detail)*(.10+.72*built+.21*paving);
    vec3 hue=vec3(.89,.433,.106);
    ground=vec3(.012,.026,.045)+hue*lamps+brick*vec3(.028,.014,.003);
    ground+=vec3(.054,.025,.005)*paving+vec3(.012,.017,.011)*woods;
    ground=mix(ground,vec3(.004,.016,.048),water);
  } else {
    vec3 paint=mix(vec3(.127,.144,.169),vec3(.414,.363,.302),roofs);
    paint*=1.-.64*shade*detail;
    ground=mix(vec3(.21,.201,.155),vec3(.074,.157,.046),woods);
    ground=mix(ground,paint,built);
    ground=mix(ground,vec3(.50,.396,.248),paving*.67);
    ground=mix(ground,vec3(.018,.113,.183),water);
  }
  return ground;
}
`;

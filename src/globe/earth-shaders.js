import { harbourDistricts } from './harbour-districts.js';
import { parisDistrict } from './paris-approach.js';
import * as THREE from 'three';

/**
 * Compute unit sun direction vector in Earth object/world space,
 * consistent with our spherical coordinate convention:
 *   lat=0, lon=0     -> (+1, 0,  0)
 *   lat=0, lon=+90E  -> ( 0, 0, -1)
 *   lat=0, lon=-90W  -> ( 0, 0, +1)
 *   lat=+90N         -> ( 0,+1,  0)
 *
 * @param {Date} [date]
 * @param {'daylight'|'realtime'|'night'} [mode]
 * @param {number} [customHourOffset]
 * @returns {THREE.Vector3}
 */
export function computeSunDirection(date = new Date(), mode = 'daylight', customHourOffset = 0) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();

  // Day of year (1..366) in UTC
  const startOfYear = Date.UTC(d.getUTCFullYear(), 0, 0);
  const nowUtc = d.getTime();
  const dayOfYear = Math.floor((nowUtc - startOfYear) / 86400000);

  // Solar declination (-23.44° at Dec solstice, +23.44° at Jun solstice)
  const declinationDeg = -23.44 * Math.cos(((2 * Math.PI) / 365) * (dayOfYear + 10));

  // Subsolar longitude from UTC solar time (12:00 UTC -> lon 0° Prime Meridian)
  const utcHours =
    d.getUTCHours() +
    d.getUTCMinutes() / 60 +
    d.getUTCSeconds() / 3600 +
    (Number.isFinite(customHourOffset) ? customHourOffset : 0);

  let subsolarLon = (12 - utcHours) * 15;
  // Wrap cleanly to [-180, 180]
  subsolarLon = ((((subsolarLon + 180) % 360) + 360) % 360) - 180;

  let sunLat = declinationDeg;
  let sunLon = subsolarLon;

  if (mode === 'daylight') {
    // Graceful museum-atlas raking illumination when used standalone
    sunLat = 22;
    sunLon = 28 + (Number.isFinite(customHourOffset) ? customHourOffset * 15 : 0);
  } else if (mode === 'night') {
    // Antipodal night-showcase orientation
    sunLat = -declinationDeg * 0.65;
    sunLon = ((((subsolarLon + 180 + 180) % 360) + 360) % 360) - 180;
  }

  const phi = (180 + sunLon) * (Math.PI / 180);
  const theta = (90 - sunLat) * (Math.PI / 180);
  const sinT = Math.sin(theta);

  return new THREE.Vector3(
    -sinT * Math.cos(phi),
    Math.cos(theta),
    sinT * Math.sin(phi)
  ).normalize();
}

export const EARTH_VERT = /* glsl */ `
  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vObj = position;
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const EARTH_FRAG = /* glsl */ `
  uniform sampler2D uDayMap;
  uniform sampler2D uRegional[4];
  uniform sampler2D uChart[4];
  uniform vec3 uChartCell[4];
  uniform sampler2D uArrival;
  uniform vec3 uArrivalTile;
  uniform float uArrivalSpan, uArrivalWidth, uArrivalBasin;
  uniform vec4 uHarbour;
  uniform mat3 uHarbourPlane;
  uniform vec3 uTile[4];
  uniform sampler2D uNightMap;
  uniform sampler2D uSpecMap;
  uniform sampler2D uNormalMap;
  uniform sampler2D uLensMap;
  uniform sampler2D uFogMap;

  uniform vec3 uSunDir;
  uniform float uLensOpacity;
  uniform float uFogStrength;
  uniform float uDaylightBoost;
  uniform float uHasTextures;
  uniform float uCloseDetail;
  uniform float uTime;
  uniform vec3 uRippleOrigin;
  uniform float uRippleProgress;
  uniform float uRippleActive;

  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TWO_PI = 6.28318530718;

  // Lightweight procedural fallback globe while high-res NASA textures stream in
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
          mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
          mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  float gauss(float x, float w) {
    float d = x / w;
    return exp(-d * d);
  }

  vec3 chartDetail(sampler2D tile, vec3 cell, vec2 pos, float lod) {
    vec2 q = pos - cell.xy;
    vec2 edge = min(q, 1.-q);
    if (cell.z <= 0. || min(edge.x, edge.y) <= 0.) return vec3(0.);
    return textureLod(tile, q, lod).rgb * cell.z;
  }

  // Transfer actual relief and terrain detail from the NASA mosaic while
  // retaining the global image's colour balance and ocean treatment.
  vec3 regionalDetail(sampler2D tile, vec3 cell, vec2 pos, float lod, vec3 base) {
    vec2 q = pos - cell.xy;
    vec2 edge = min(q, 1. - q);
    float inside = min(edge.x, edge.y);
    if (cell.z <= 0. || inside <= 0.) return base;
    vec3 sampleRGB = textureLod(tile, q, lod).rgb;
    vec3 mean = textureLod(tile, q, max(lod + 1., 2.1)).rgb;
    float ratio = (dot(sampleRGB, vec3(.25,.6,.15)) + .022) /
                  (dot(mean, vec3(.25,.6,.15)) + .022);
    // A narrow, mip-aware blend preserves the relief on either side
    // of Greenwich and the equator. Limit local contrast in deep shade.
    float fade = smoothstep(.0, .0035*exp2(lod), inside) * cell.z;
    vec3 local = textureLod(tile, q, lod+.86).rgb;
    // Enhance ridges at their actual ground position using the slope
    // across two neighbouring pixels, attenuated at grazing angles.
    vec2 light = vec2(.00064,.00042);
    vec3 rise = textureLod(tile, q-light,lod).rgb-textureLod(tile,q+light,lod).rgb;
    float slope = dot(rise,vec3(.25,.6,.15))/(.08+dot(local,vec3(.25,.6,.15)));
    ratio += .26*clamp(slope,-.66,.66)/(1.+lod);
    float sharp = dot(sampleRGB - local, vec3(.25,.6,.15));
    ratio += clamp(.52*sharp/(.045+dot(local,vec3(.25,.6,.15))),-.19,.19);
    return base * mix(1., clamp(ratio, .43, 1.92), fade);
  }

  vec3 surveyInk(vec2 q,vec2 origin,float side,vec2 dims) {
    float lod=max(0.,log2(max(.001,length(fwidth(q))*side*.54)));
    return textureLod(uArrival,(origin+clamp(q,0.,1.)*side)/dims,lod).rgb;
  }
  ${harbourDistricts}
  ${parisDistrict}
  void main() {
    vec3 p = normalize(vObj);

    // Use SphereGeometry's split-seam vUv directly across the entire sphere (pole-to-pole & ±180°):
    // matches equirectangular (lon, lat) to ~1e-8 with zero mipmap derivative wrap seam
    // and zero polar cutoff discontinuity.
    vec2 uv = vUv;

    // Sample Earth maps (uniform-gated fetches skip unused lens/fog lookups with zero quad divergence)
    vec3 dayTex = texture2D(uDayMap, uv).rgb;
    // Restore local contrast at vessel height. Fade at grazing angles
    // where one screen pixel already spans multiple ground samples.
    vec2 footprint = fwidth(uv) * vec2(textureSize(uDayMap, 0));
    float closeView = uCloseDetail * (1.0 - smoothstep(0.46, 1.45, max(footprint.x, footprint.y)));
    if (closeView > 0.01 && uHasTextures > 0.99 && uLensOpacity < 0.1) {
      vec3 localMean = textureLod(uDayMap, uv, 1.8).rgb;
      vec3 contrast = clamp(dayTex - localMean, -0.09, 0.09);
      dayTex = clamp(dayTex + 0.62 * closeView * contrast, 0.0, 1.0);
    }
    float detail = 1. - smoothstep(.38, .92, max(footprint.x, footprint.y));
    if (detail > .01 && uLensOpacity < .15 && uHasTextures > .99) {
      vec2 pos = uv * vec2(16.,8.);
      float lod = max(0., log2(max(.001,max(footprint.x,footprint.y))*2.6367));
      vec3 region = regionalDetail(uRegional[0], uTile[0], pos, lod, dayTex);
      region = regionalDetail(uRegional[1], uTile[1], pos, lod, region);
      region = regionalDetail(uRegional[2], uTile[2], pos, lod, region);
      region = regionalDetail(uRegional[3], uTile[3], pos, lod, region);
      vec3 toned = mix(region,vec3(dot(region,vec3(.24,.66,.1))),.13);
      dayTex = mix(dayTex, toned, detail);
    }
    float specTex = texture2D(uSpecMap, uv).r;
    vec3 normTex = texture2D(uNormalMap, uv).rgb;
    vec4 lensTex = (uLensOpacity > 0.001) ? texture2D(uLensMap, uv) : vec4(0.0);
    float fogDiscovered = (uFogStrength > 0.001) ? texture2D(uFogMap, uv).r : 1.0;

    // Blend procedural fallback -> NASA Blue Marble smoothly (skip procedural fBm once textures loaded!)
    float texMix = clamp(uHasTextures, 0.0, 1.0);
    vec3 procDay = vec3(0.0);
    float procSpec = 0.0;
    if (texMix < 0.999) {
      float procH = fbm3(p * 3.1 + vec3(1.2, 0.4, 2.1));
      float procLand = smoothstep(0.51, 0.56, procH);
      float polarIce = smoothstep(0.82, 0.93, abs(p.y) + (procH - 0.5) * 0.14);
      vec3 procOcean = mix(vec3(0.015, 0.055, 0.15), vec3(0.028, 0.105, 0.24), smoothstep(0.32, 0.51, procH));
      vec3 procTerrain = mix(vec3(0.09, 0.18, 0.08), vec3(0.34, 0.27, 0.16), smoothstep(0.55, 0.78, procH));
      procDay = mix(mix(procOcean, procTerrain, procLand), vec3(0.74, 0.80, 0.86), polarIce);
      procSpec = (1.0 - procLand) * (1.0 - polarIce);
    }
    float specMask = mix(procSpec, specTex, texMix);

    // Suppress NASA Blue Marble lavender/periwinkle chroma artifacts on tiny tropical islets & reefs
    // (e.g. Fiji's Kadavu & Ovalau where 8K day pixels carry elevated R≈G with extreme B on land/coast)
    float maxRG = max(dayTex.r, dayTex.g);
    float rgRatio = dayTex.r / max(dayTex.g, 0.005);
    float blueSpike = max(dayTex.b - maxRG * 1.28, 0.0);
    float nonPolar = smoothstep(0.84, 0.68, abs(p.y));
    float landBlueArtifact = smoothstep(0.78, 0.30, specMask) * smoothstep(0.03, 0.14, dayTex.b - maxRG) * nonPolar;
    float violetChromaArtifact = smoothstep(0.48, 0.72, rgRatio) * smoothstep(0.10, 0.26, blueSpike) * nonPolar;
    float lavenderMask = clamp(max(landBlueArtifact, violetChromaArtifact), 0.0, 1.0) * texMix;

    vec3 cleanDayTex = dayTex;
    if (lavenderMask > 0.001) {
      float isleLandWeight = smoothstep(0.72, 0.32, specMask);
      float baseTone = clamp(dayTex.g * 0.72 + dayTex.r * 0.28, 0.035, 0.16);
      vec3 tropicalIsle = vec3(baseTone * 0.62, baseTone * 0.96, baseTone * 0.26);
      vec3 coastalWater = vec3(min(dayTex.r, dayTex.g * 0.42), dayTex.g * 0.78, min(dayTex.b, 0.20));
      vec3 naturalClean = mix(coastalWater, tropicalIsle, isleLandWeight);
      cleanDayTex = mix(dayTex, naturalClean, lavenderMask);
    }

    // Gate ocean blue boost & specular strictly by BOTH specMask AND blue-dominant water color
    // so tiny Pacific islands in the 8K day map NEVER receive blue ocean tinting or lavender specular bleed
    float isWater = specMask * smoothstep(0.02, 0.14, cleanDayTex.b - max(cleanDayTex.r, cleanDayTex.g) * 0.75);

    // Refine Blue Marble linear tones: lift deep ocean sapphire slightly and keep landmasses crisp
    vec3 refinedDay = pow(max(cleanDayTex, vec3(0.0)), vec3(0.93)) * 1.12;
    refinedDay += vec3(0.011, 0.036, 0.092) * isWater;

    // Subtle bathymetric depth modulation strictly on liquid ocean pixels:
    // deepens abyssal basins while preserving luminous turquoise continental shelves & coral reefs
    float waterLumaRaw = dot(cleanDayTex, vec3(0.20, 0.55, 0.25));
    float shallowShelf = smoothstep(0.055, 0.205, waterLumaRaw) * smoothstep(0.012, 0.105, cleanDayTex.g) * isWater;
    float abyssalBasin = (1.0 - smoothstep(0.022, 0.125, waterLumaRaw)) * isWater;
    float bathyMask = (1.0 - uLensOpacity * 0.85);
    refinedDay = mix(
      refinedDay,
      refinedDay * vec3(0.84, 0.91, 1.04) + vec3(0.003, 0.011, 0.034),
      abyssalBasin * 0.48 * bathyMask
    );
    refinedDay += vec3(0.007, 0.048, 0.062) * shallowShelf * bathyMask;

    vec3 dayAlbedo = mix(procDay, refinedDay, texMix);

    // Tangent-space normal basis on unit sphere:
    // T = East (+lon), B = North (+lat), N0 = outward radial p
    vec3 eastRaw = vec3(p.z, 0.0, -p.x);
    float eastLen = length(eastRaw);
    vec3 T = eastLen > 1e-4 ? (eastRaw / eastLen) : vec3(0.0, 0.0, -1.0);
    vec3 B = normalize(cross(p, T));

    // Verified on earth_normal.jpg: +R = East, +G = South (image down) -> invert G for +North B
    vec3 tn = vec3(
      normTex.r * 2.0 - 1.0,
      -(normTex.g * 2.0 - 1.0),
      max(normTex.b * 2.0 - 1.0, 0.12)
    );
    float polarDamp = smoothstep(0.992, 0.92, abs(p.y));
    float waterSmooth = smoothstep(0.25, 0.75, isWater);
    float landMask = clamp(1.0 - isWater, 0.0, 1.0);

    // Sun & lighting basics needed early to skip close-detail ALU on deep night hemisphere & FoW parchment
    vec3 L = normalize(uSunDir);
    float ndlGeom = dot(p, L);
    float dayBoostClamped = clamp(uDaylightBoost, 0.0, 1.0);
    float nightModeMask = 1.0 - dayBoostClamped;
    float dayTerm = smoothstep(-0.14, 0.22, ndlGeom);
    bool skipFogClose = (uFogStrength > 0.85) || (uFogStrength > 0.35 && fogDiscovered < 0.05);
    bool deepNightPixel = (dayTerm < 0.05 && dayBoostClamped < 0.45);

    // Fast single-octave + analytical sine-grain 3D micro-relief on close-zoom sunlit land (3 noise3 calls total!)
    // Skipped completely under Fog-of-War parchment and on the deep night hemisphere for locked 60 FPS.
    float microH = 0.0;
    vec3 microSlope = vec3(0.0);
    float closeMix = 0.0;
    if (!skipFogClose && !deepNightPixel && uLensOpacity < 0.72) {
      float nightCloseFade = mix(smoothstep(0.05, 0.20, dayTerm), 1.0, smoothstep(0.45, 0.62, dayBoostClamped));
      float fogCloseFade = 1.0 - smoothstep(0.55, 0.85, uFogStrength);
      closeMix = clamp(uCloseDetail, 0.0, 1.0) * landMask * texMix * nightCloseFade * fogCloseFade;
    }
    if (closeMix > 0.005) {
      vec3 sp = p * 138.0 + vec3(3.7, 1.9, 5.1);
      float eps = 0.26;
      float h0 = noise3(sp);
      float hE = noise3(sp + T * eps);
      float hN = noise3(sp + B * eps);
      float fineGrain = sin(p.x * 340.0 + h0 * 3.1) * cos(p.y * 340.0 - p.z * 290.0 + h0 * 2.4);
      float dE = (hE - h0) * 1.45;
      float dN = (hN - h0) * 1.45;
      microH = (h0 - 0.5) * 1.65 + fineGrain * 0.28;
      microSlope = (T * -dE + B * -dN) * closeMix * mix(1.0, 0.45, uLensOpacity);
      dayAlbedo *= 1.0 + microH * 0.042 * closeMix * mix(1.0, 0.35, uLensOpacity);
      if (closeView > 0.01) {
        float grain = noise3(p * 3650.0 + microH * 1.8);
        float fine = noise3(p * 9680.0 + grain * .82);
        dayAlbedo *= 1.0 + ((grain - .5)*.26 + (fine - .5)*.17) * closeView * closeMix;
      }
    }

    vec4 mapInset = vec4(0.);
    vec4 districtInk = vec4(0.);
    vec2 harbourUV=uv;
    vec2 harbourKm=vec2(0.);
    if(abs(uHarbour.z)>.0001) {
      vec3 hit=uHarbourPlane*vec3(gl_FragCoord.xy,1.);
      vec2 units=vec2(40030.*cos((uHarbour.y-.5)*3.14159265),20015.);
      harbourKm=hit.xy/min(-.001,hit.z);
      harbourUV=mix(uv,uHarbour.xy+harbourKm/units,smoothstep(.69,1.,abs(uHarbour.z)));
    }
    // Address the selected Web Mercator neighbourhood
    // at z10. Keep the broad-scale map outside the feathered inset.
    if (uArrivalTile.z>0. && uv.y>.02 && uv.y<.98) {
      float north = asinh(tan((harbourUV.y-.5)*3.14159265))/6.28318531;
      vec2 inset = (vec2(harbourUV.x,north+.5)*1024.-uArrivalTile.xy)/uArrivalSpan;
      vec2 edge = min(inset,1.-inset);
      // No map sheet has a visible boundary on the night side. Fade
      // within the inscribed circle, retaining the globe's terrain
      // between settlements as the street grid becomes visible.
      float radius = length(inset-.5);
      // At the coast, extend the surveyed shore over the coarse ocean
      // relief. Keep the fade inside every edge of the packed chart.
      float coastDay=dayBoostClamped*(1.-uArrivalBasin)*(1.-step(.5,uHarbour.w));
      float coverage = mix(1.-smoothstep(.14,.49,radius),
        smoothstep(.006,.245,min(edge.x,edge.y))*(1.-smoothstep(.37,.60,radius)),coastDay);
      float ratio = max(footprint.x,footprint.y);
      ivec2 dims = textureSize(uArrival,0);
      bool packedPort = uArrivalWidth > 0.;
      float width = packedPort ? uArrivalWidth : float(dims.x);
      if (packedPort && abs(uHarbour.z)>.0001) {
        if (uHarbour.w>.5) {
          if (uHarbour.w<85.) districtInk=parisChart(harbourKm,vec2(dims));
        } else {
          vec2 pos = vec2(harbourUV.x,north+.5)*1024.;
          districtInk = innerChart(pos,uHarbour.z>0.,vec2(dims));
        }
      }
      if (packedPort) inset*=vec2(width)/vec2(dims);
      float texels = width/uArrivalSpan;
      float insetLod = max(0.,log2(max(.001,ratio)*texels*.125));
      vec3 city = textureLod(uArrival,inset,insetLod).rgb;
      float footprintAtScale = ratio*5./uArrivalSpan;
      // Cross successive octaves at the same rate as the camera. At
      // midday the land cover is still visible between mapped features.
      float zoom = mix(1.-smoothstep(-5.35,-1.02,log2(max(.001,footprintAtScale))-coastDay),
        1.-smoothstep(.105,.46,footprintAtScale),nightModeMask);
      mapInset = vec4(city,coverage*zoom*uArrivalTile.z);
    }

    // Natural Earth coverage channels are linear, independent of the night
    // lights. Keep the river over the urban silhouette even through a city.
    vec3 chart = vec3(0.);
    if(detail>.02 && uLensOpacity<.01 && landMask>.3 && texMix>.99) {
      vec2 pos = uv * vec2(16.,8.);
      float lod = max(0.,log2(max(.001,max(footprint.x,footprint.y))*3.));
      chart = chartDetail(uChart[0],uChartCell[0],pos,lod)
                 + chartDetail(uChart[1],uChartCell[1],pos,lod)
                 + chartDetail(uChart[2],uChartCell[2],pos,lod)
                 + chartDetail(uChart[3],uChartCell[3],pos,lod);
    }
    float plain=uArrivalBasin;
    float basin=plain*step(.001,uArrivalTile.z)*(1.-smoothstep(.76,.975,uArrivalTile.z));
    if(dayBoostClamped>.02 && dot(chart,chart)+mapInset.a>0.) {
      float urban = smoothstep(.06,.97,chart.r);
      float core = smoothstep(.05,.78, chart.g);
      vec3 roofs = mix(vec3(.30,.202,.132),vec3(.52,.375,.224),core);
      // Keep the relief visible inside metro areas. Resolve individual
      // neighbourhoods only as the camera closes in on a city footprint.
      if (urban>.01) {
        float blocks = noise3(p*4100.) + .52 * noise3(p*12700.);
        roofs *= .75 + .36*blocks;
      }
      vec3 atlas = mix(dayAlbedo, roofs, .82*urban);
      // Regional roads are too broad to enlarge across a local
      // survey. Withdraw them as soon as the finer map can take over.
      float localSurvey=max(smoothstep(.0,.35,mapInset.a),.88*abs(uHarbour.z));
      atlas = mix(atlas, vec3(.77,.61,.385), (.28+.56*urban)*core*(1.-localSurvey));
      atlas = mix(atlas, vec3(.018,.105,.188), .91*(1.-basin)*smoothstep(.09,.85,chart.b));

      dayAlbedo = mix(dayAlbedo,atlas,detail*dayBoostClamped*landMask);
    }

    // Use both banks and water from one source at close range. The
    // global land mask cannot resolve narrow channels or small islands.
    if (mapInset.a>.001 && dayBoostClamped>.01) {
      vec3 ink = mapInset.rgb;
      float channels = smoothstep(.015,.15,ink.b-ink.r);
      float roads = smoothstep(.49,.88,ink.r)*smoothstep(.33,.65,ink.g);
      // Modulate the cadastral colours with the relief and vegetation
      // underneath. Keep channels and islands legible even where the
      // world land mask can only resolve the outline of an entire bay.
      float terrain = dot(dayAlbedo,vec3(.24,.66,.10));
      float hills = noise3(p*2360.)-.5;
      float grove = noise3(p*11200.+hills*3.)-.5;
      vec3 painted = ink * (clamp(.69+terrain*1.25,.76,1.2)+.48*hills+.42*grove);
      // Deep channels and shallow coastal shelves share a muted blue.
      // Keep the coastal highlights off the narrow inland rivers.
      float shelf = 1.-smoothstep(.02,.037,ink.r);
      vec3 water = ink * mix(vec3(.92,.77,.83),vec3(.78,1.08,1.),shelf)
        * (1.+.29*hills+.16*grove);
      float coastline = abs(landMask-(1.-channels));
      float weight = mix(.49,.96,max(max(channels,coastline),roads*.72));
      // In the alluvial basin keep the road ink below the contrast of
      // the fields. A bright web of roads obscures the smaller waterways.
      painted *= 1.-plain*(.19+.54*roads);
      painted=mix(painted,dayAlbedo*(.98+.28*grove),plain*.39);
      // When the basin reaches the size of the viewport the channel
      // comes from the local terrain. Fade its regional ink before the
      // colour is mixed with farmland, where thin strokes turn grey.
      vec3 silt=vec3(.34,.282,.129)*(1.+.43*hills+.34*grove);
      water=mix(water,silt,basin);
      weight = mix(weight, mix(.74,.97,channels), plain);
      dayAlbedo = mix(dayAlbedo,mix(painted,water,channels),weight*mapInset.a);
    }
    float reliefStrength = mix(1.45, 0.78, uLensOpacity) * texMix * polarDamp * (1.0 - waterSmooth * 0.85);
    vec3 N = normalize(p * max(tn.z, 0.25) + (T * tn.x + B * tn.y) * reliefStrength + microSlope * 0.28);
    // Blend water shading normal smoothly toward exact analytical sphere normal p
    // so 8-bit normal-map quantization never creates concentric rings in ocean sun-glint
    vec3 Nspec = normalize(mix(N, p, waterSmooth));

    float ndlRelief = dot(Nspec, L);

    // Sculptural topographic hillshade accent (makes Himalayas, Andes, Alps, Rockies read crisply)
    float hillSlope = clamp(ndlRelief - ndlGeom, -0.45, 0.45);

    // Data Lens choropleth blending (preserves subtle relief luminance underneath pigments!)
    if (uLensOpacity > 0.001) {
      float dayLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
      // Calm slate-sapphire ocean backdrop in thematic lenses so continents pop crisply
      vec3 cartoOcean = mix(
        vec3(0.022, 0.056, 0.118),
        vec3(0.042, 0.095, 0.185),
        clamp(dayLuma * 2.8, 0.0, 1.0)
      );
      vec3 baseForLens = mix(dayAlbedo, cartoOcean, specMask * 0.78);

      // Modulate lens pigment subtly with natural topography & hillshade
      float topoGrain = mix(0.84, 1.16, clamp(dayLuma * 1.35 + 0.15, 0.0, 1.0));
      vec3 lensPigment = lensTex.rgb * topoGrain;
      float lensMask = clamp(lensTex.a, 0.0, 1.0);
      vec3 lensedAlbedo = mix(baseForLens, lensPigment, lensMask * 0.88);
      dayAlbedo = mix(dayAlbedo, lensedAlbedo, uLensOpacity);
    }

    float rippleActive = clamp(uRippleActive, 0.0, 1.0);
    // Fully veiled Fog-of-War parchment pixels skip living-Earth lighting, night map & ocean glint for locked 60 FPS
    bool pureParchment = (uFogStrength > 0.992 && fogDiscovered < 0.05 && rippleActive <= 0.001);

    vec3 surfaceColor = vec3(0.0);
    if (!pureParchment) {
      vec3 V = normalize(cameraPosition - vWorldPos);

      // --- Physically inspired Real-Time / Night lighting with Golden-Hour Twilight Scattering ---
      float goldenHourBand = 0.0;
      float civilTwilightBand = 0.0;
      vec3 realtimeColor = vec3(0.0);
      if (dayBoostClamped < 0.999) {
        // Multi-stage civil -> nautical -> astronomical twilight Mie scattering along the solar terminator
        // (skipped outside [-0.42, +0.42] where all 3 Gaussians are < 1e-5 for locked 60 FPS)
        float astroTwilightBand = 0.0;
        if (ndlGeom > -0.42 && ndlGeom < 0.42) {
          goldenHourBand = gauss(ndlGeom - 0.065, 0.105);
          civilTwilightBand = gauss(ndlGeom + 0.012, 0.095);
          astroTwilightBand = gauss(ndlGeom + 0.105, 0.088);
        }

        vec3 litRealtime = vec3(0.0);
        if (dayTerm > 0.001) {
          float diffuseRT = max(ndlRelief, 0.0);
          // Warm sunlit diffuse transitioning from amber-gold grazing light to crisp noon solar white
          vec3 sunTint = mix(vec3(1.0, 0.84, 0.68), vec3(1.02, 1.0, 0.97), smoothstep(0.0, 0.44, ndlGeom));
          litRealtime = dayAlbedo * sunTint * (0.045 + diffuseRT * 1.18);
          // Warm apricot-amber (#f59e4b) Mie haze illuminating sunlit terminator relief & coastlines
          if (goldenHourBand > 0.0005) {
            vec3 goldenScatter = vec3(0.96, 0.58, 0.25) * goldenHourBand * (0.18 + 0.46 * dayAlbedo);
            litRealtime += goldenScatter * (1.0 - uLensOpacity * 0.50);
          }
        }

        // --- Museum-grade Night Hemisphere: Clean Moonlit Relief + Land-Gated Golden-Amber City Filaments ---
        // Strict coastal land gate combines landMask & (1.0 - specMask) so shallow bays & coastal seas
        // (Tokyo Bay, Izu sea, IJsselmeer, North Sea) stay 100% dark water with zero city spillover
        float cityLand = min(landMask, 1.0 - specMask);
        float cityLandGate = smoothstep(0.14, 0.58, cityLand) * texMix;

        // Clean scotopic moonlit slate-indigo continents & deep midnight sapphire (#05112a) oceans
        // with ZERO raw blocky nightTex bleed into dark or fringe terrain
        float moonLuma = dot(dayAlbedo, vec3(0.28, 0.56, 0.16));
        vec3 moonTint = mix(dayAlbedo, vec3(moonLuma) * vec3(0.78, 0.90, 1.24), 0.72);
        vec3 moonlitLand =
          moonTint * mix(0.055, 0.135, cityLand) +
          mix(vec3(0.0028, 0.0085, 0.0265), vec3(0.0075, 0.0145, 0.0320), cityLand);
        vec3 moonlitTerrain = mix(
          moonlitLand,
          dayAlbedo * 0.24 + vec3(0.012, 0.022, 0.048),
          uLensOpacity
        );

        // At regional heights the contrast of the day photograph can
        // overwhelm the night lights. Keep water, lose the mottled albedo.
        float moonScale=1.-smoothstep(.76,2.85,max(footprint.x,footprint.y));
        vec3 cobalt=mix(vec3(.004,.011,.042),vec3(.017,.032,.061),cityLand);
        moonlitTerrain=mix(moonlitTerrain,cobalt,.74*moonScale*(1.-uLensOpacity));

        vec3 cityLights = vec3(0.0);
        float cityCover = 0.0;
        // Skip ALL night-map texture fetches & procedural detail on oceans and sunlit daytime hemisphere (60 FPS!)
        if (cityLandGate > 0.01 && dayTerm < 0.96) {
          // Keep orbital light samples in the same projection as mapped
          // streets. UV warp is useful only outside that projection.
          vec3 nightTex = texture2D(uNightMap, harbourUV).rgb;
          float closeDetail = clamp(uCloseDetail, 0.0, 1.0);
          float closeNightMix = smoothstep(0.04, 0.30, closeDetail) * smoothstep(0.05, 0.20, nightModeMask);
          float ultraCloseMix = smoothstep(0.22, 0.72, closeDetail) * smoothstep(0.05, 0.20, nightModeMask);
          float warpVal = 0.5;
          bool hasWarp = false;

          // Close-zoom latitude-compensated dual-ring circular Gaussian kernel + organic UV domain warp:
          // completely melts 3840x1920 bilinear squares without cloverleaf ghosting on 1-texel towns
          if (closeNightMix > 0.005 && texMix > 0.5) {
            float invCosLat = 1.0 / max(sqrt(max(1.0 - p.y * p.y, 0.0)), 0.32);
            vec2 r1 = vec2(0.00041 * invCosLat, 0.00082);
            vec2 r2 = vec2(0.00054 * invCosLat, 0.00108);
            // 4 outer diagonal taps double as a direction-complete zero-seam early-out probe
            vec3 o0 = texture2D(uNightMap, harbourUV + vec2( r2.x,  r2.y)).rgb;
            vec3 o1 = texture2D(uNightMap, harbourUV + vec2(-r2.x,  r2.y)).rgb;
            vec3 o2 = texture2D(uNightMap, harbourUV + vec2( r2.x, -r2.y)).rgb;
            vec3 o3 = texture2D(uNightMap, harbourUV + vec2(-r2.x, -r2.y)).rgb;
            float probeMax = max(
              max(nightTex.r, nightTex.g),
              max(max(o0.r, o1.r), max(o2.r, o3.r))
            );
            if (probeMax > 0.012) {
              warpVal = noise3(p * 185.0);
              hasWarp = true;
              float warpAng = warpVal * TWO_PI;
              vec2 wuv = harbourUV + vec2(cos(warpAng) * 0.00026 * invCosLat, sin(warpAng) * 0.00052) * closeNightMix * (1.-abs(uHarbour.z));
              vec3 i0 = texture2D(uNightMap, wuv + vec2( r1.x, 0.0)).rgb;
              vec3 i1 = texture2D(uNightMap, wuv + vec2(-r1.x, 0.0)).rgb;
              vec3 i2 = texture2D(uNightMap, wuv + vec2(0.0,  r1.y)).rgb;
              vec3 i3 = texture2D(uNightMap, wuv + vec2(0.0, -r1.y)).rgb;
              vec3 blurredNight = nightTex * 0.24 + (i0 + i1 + i2 + i3) * 0.125 + (o0 + o1 + o2 + o3) * 0.065;
              nightTex = mix(nightTex, blurredNight, closeNightMix);
            }
          }

          float cityWarmth = max(nightTex.r - nightTex.b * 0.62, 0.0);
          float rawDensity = cityWarmth * 1.28 + max(nightTex.r - 0.11, 0.0) * 0.68;
          float densityHi = mix(0.64, 0.80, closeNightMix);
          float cityDensity = smoothstep(0.014, densityHi, rawDensity) * cityLandGate;

          if (cityDensity > 0.004) {
            float orbitalGlow = pow(cityDensity, 1.15);
            float orbitalCore = pow(cityDensity, 2.15) * 0.48;
            float haloAmt = orbitalGlow * 0.52;
            float coreAmt = orbitalGlow * 0.56 + orbitalCore * 0.45;
            float sparkAmt = orbitalCore * 0.55;

            if (closeNightMix > 0.005) {
              float w = hasWarp ? warpVal : noise3(p * 185.0);
              // Exact orthonormal 3D rotation (45 deg about [1,1,1]) breaks meridian alignment everywhere
              vec3 pRot = vec3(
                 0.804738 * p.x + 0.505879 * p.y - 0.310617 * p.z,
                -0.310617 * p.x + 0.804738 * p.y + 0.505879 * p.z,
                 0.505879 * p.x - 0.310617 * p.y + 0.804738 * p.z
              );

              // Interleaved pools of street lighting follow the underlying
              // night photograph. A periodic road pattern projected through
              // the sphere produces kilometre-wide bands at grazing angles.
              float district = noise3(pRot*970. + 4.6*w);
              float block = noise3(pRot*3100. + vec3(2.3,5.1,3.2)*district);
              float frontage = smoothstep(.27,.78, .41*district + .59*block);

              // Sample a continuous light field instead of points on a
              // projected grid. Cell positions never form rows at low orbit.
              vec3 warped = pRot*6280. + vec3(block,district,w)*1.63;
              float dotA = smoothstep(.64,.88,noise3(warped));
              float dotB = smoothstep(.68,.91,noise3(warped.zxy*1.67 + 3.4));
              float metroCore = pow(cityDensity, 1.65) * 0.48;
              float filaments = .19 + .54*frontage + metroCore*(.45 + .55*district);
              float sparks = (.44 + .69*frontage) *
                (dotA * 1.15 + dotB * 1.35 * (.45 + .55 * ultraCloseMix));

              float closeHalo = pow(cityDensity, 1.28) * 0.34 * mix(0.84, 1.14, w);
              float closeFilaments = pow(cityDensity, 0.80) * filaments * 0.96;
              float closeSparks = smoothstep(0.03, 0.52, cityDensity) * sparks * 1.35;

              haloAmt = mix(haloAmt, closeHalo, closeNightMix);
              coreAmt = mix(coreAmt, closeFilaments + closeSparks * 0.55, closeNightMix);
              sparkAmt = mix(sparkAmt, closeSparks, closeNightMix);
              // Subpixel street lighting merges into diffuse glow on
              // approach. Do not magnify synthetic sparks into buildings.
              float localScale = 1.-smoothstep(.045,.31,max(footprint.x,footprint.y));
              coreAmt = mix(coreAmt,.23*orbitalGlow+.14*frontage*cityDensity,localScale);
              sparkAmt *= 1.-.96*localScale;
            }

            // Soft-shoulder ACESFilmic-calibrated true rich warm golden-amber linear chroma:
            // deep burnt-amber haze -> luminous sodium-gold arteries -> sparkling warm-gold pinpoints
            // (eliminates ACESFilmic + sRGB cream-white desaturation!)
            float hS = haloAmt / (1.0 + haloAmt * 0.75);
            float cS = coreAmt / (1.0 + coreAmt * 0.85);
            float sS = sparkAmt / (1.0 + sparkAmt * 0.90);
            cityLights =
              vec3(0.84, 0.20, 0.005) * hS +
              vec3(1.18, 0.35, 0.010) * cS +
              vec3(1.38, 0.49, 0.020) * sS;
            cityCover = clamp(cityDensity * 1.35, 0.0, 1.0);
          }
        }

        // Keep the river valley unlit and connect neighbourhoods along
        // mapped roads as the illuminated street plan recedes.
        float roads = smoothstep(.04,.74,chart.g);
        float river = smoothstep(.04,.75,chart.b);
        float blocks = smoothstep(.05,.85,chart.r);
        // Suppress the broad satellite halo before switching to the
        // finer street network. Pale roads keep individual light points.
        float streets = smoothstep(.0,.65,mapInset.a);
        // Attenuate the satellite halo across the entire view, including
        // neighbouring cities outside the detailed approach map. Use the
        // projected texel size since the craft can be parked far away.
        float streetScale = 1.-smoothstep(.29,1.42,max(footprint.x,footprint.y));
        if (cityCover>.001 && streetScale>.001) {
          float district = noise3(p*2200.);
          float windows = smoothstep(.53,.83,noise3(p*8700.+district*1.6));
          vec3 pools = vec3(.31,.175,.078)*cityCover*(.08+.92*windows)*district;
          cityLights = mix(cityLights,cityLights*vec3(.043,.075,.14)+pools*.55,streetScale);
        }
        cityLights *= (1.-.78*streets)*(1.+detail*(.19*blocks-.44*(1.-blocks)*cityCover));
        cityLights += vec3(.009,.005,.002)*detail*roads*roads*cityCover;
        cityLights *= 1.-.93*river*detail;
        // The broad orbital kernel reaches far beyond the Paris street
        // survey. Retire it across the entire metro area together, even
        // at the edge where the higher resolution inset feathers out.
        if (uHarbour.w>.5) {
          float metro=1.-smoothstep(58.,130.,length(harbourKm));
          cityLights*=1.-metro*(1.-smoothstep(210.,680.,uHarbour.w));
        }
        if (mapInset.a>.001) {
          // The same projected avenues guide both legs of the flight.
          // Street lamps trace pale paving while parks and water stay dark.
          vec3 ink = mapInset.rgb;
          float water = smoothstep(.01,.14,ink.b-ink.r);
          float built = smoothstep(-.05,.13,ink.r-ink.g);
          float road = smoothstep(.68,.96,ink.r);
          float district = smoothstep(.20,.54,ink.r)*built;
          // Light follows connected paving, with quieter pools in
          // residential blocks. Resolve windows only where the road
          // network still has enough pixels to separate the façades.
          float parcel=noise3(p*24200.);
          float shops=smoothstep(.38,.81,parcel+.15*district);
          float boulevard=road*(.045+.114*shops);
          float quarter=(.023+.056*shops)*district*(.43+.57*cityCover);
          float scatter=noise3(p*78100.+parcel);
          float lit=smoothstep(.52,.89,scatter)*smoothstep(.33,.67,parcel);
          float resolved=1.-smoothstep(.013,.071,max(footprint.x,footprint.y));
          float windows=mix(.038,lit,resolved)*(.024+.19*district+.12*road);
          vec3 lamps=mix(vec3(.78,.37,.13),vec3(.61,.52,.37),parcel)
            *(boulevard+quarter+windows);
          vec3 slate=mix(vec3(.014,.029,.047),vec3(.039,.042,.064),district);
          // Keep blue ambient light on the same roofs as they recede.
          // Reserve amber for the windows instead of tinting entire wards.
          if (uHarbour.w>.5) {
            slate=mix(vec3(.011,.023,.046),vec3(.015,.032,.067),district);
            // Gradually resolve neighbouring streets beyond the city
            // chart. Keep distant avenues from flaring at the seam.
            lamps*=mix(.48,1.,road)*mix(.63,1.,smoothstep(8.,42.,uHarbour.w));
            float region=smoothstep(15.,218.,uHarbour.w);
            slate=mix(slate,moonlitTerrain,region*(1.-.32*district));
            // Beyond individual roofs the lights of whole blocks merge.
            // Retain the mapped settlement pattern through that octave.
            lamps+=vec3(.063,.047,.031)*district*region*(.38+.86*shops);
            // Use the same sodium lamps for mapped streets and orbital
            // lights. Suppress the blue skylight only on lit surfaces.
            float flux=dot(lamps,vec3(.68,.45,.11));
            float litArea=smoothstep(.002,.069,flux);
            slate*=mix(vec3(1.),vec3(.88,.61,.24),litArea);
            lamps=vec3(1.48,.718,.091)*flux;
          }
          moonlitTerrain=mix(moonlitTerrain,mix(slate,vec3(.004,.015,.044),water),mapInset.a);
          cityLights=mix(cityLights,lamps*(1.-water),mapInset.a);
        }
        // Gently damp cold moonlight blue floor under luminous city glow so warm amber outskirts stay rich
        float coolDamp = 1.0 - cityCover * 0.52 * (1.0 - uLensOpacity);
        float greenDamp = 1.0 - cityCover * 0.22 * (1.0 - uLensOpacity);
        if (uHarbour.w>.5) {
          coolDamp=mix(coolDamp,1.,mapInset.a);
          greenDamp=mix(greenDamp,1.,mapInset.a);
        }
        vec3 nightSide =
          moonlitTerrain * vec3(1.0, greenDamp, coolDamp) +
          cityLights * mix(1.0, 0.40, uLensOpacity);

        realtimeColor = mix(nightSide, litRealtime, dayTerm) + nightSide * (1.0 - dayTerm) * 0.12;
        // Soft rose-coral civil twilight & deep indigo astronomical dusk straddling the terminator cleanly
        if (civilTwilightBand + astroTwilightBand > 0.0005) {
          vec3 terminatorVeil =
            vec3(0.92, 0.42, 0.22) * civilTwilightBand * (0.14 + 0.34 * dayAlbedo) +
            vec3(0.11, 0.16, 0.38) * astroTwilightBand * (0.22 + 0.28 * dayAlbedo);
          realtimeColor += terminatorVeil * (1.0 - uLensOpacity * 0.50);
        }
      }

      // --- Museum Daylight Exploration Mode (uniformly legible + rich directional relief) ---
      vec3 daylightColor = vec3(0.0);
      if (dayBoostClamped > 0.001) {
        float daylightShade = 0.58 + 0.54 * smoothstep(-0.45, 0.92, ndlRelief);
        float reliefBoost = 1.0 + hillSlope * mix(0.95, 0.55, uLensOpacity);
        daylightColor = dayAlbedo * daylightShade * reliefBoost;
      }

      surfaceColor = mix(realtimeColor, daylightColor, dayBoostClamped);

      // --- Refined Ocean Specular Sun-Glint & Bathymetric Rim Sheen (exact analytical normal, zero banding) ---
      float sunVisForSpec = mix(
        smoothstep(-0.04, 0.28, ndlGeom),
        smoothstep(-0.25, 0.38, ndlGeom) * 0.78,
        dayBoostClamped
      );
      if (sunVisForSpec > 0.001 && isWater > 0.001) {
        vec3 H = normalize(L + V);
        float ndh = max(dot(Nspec, H), 0.0);
        float ndvSpec = clamp(dot(Nspec, V), 0.0, 1.0);
        float fresnelGlint = 0.68 + 0.32 * pow(1.0 - ndvSpec, 3.0);
        float albedoLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
        // Keep polar sea ice & tiny Pacific islets softly matte rather than glossy liquid water
        float liquidMask = isWater * (1.0 - smoothstep(0.62, 0.85, albedoLuma));
        float specBroad = pow(ndh, 22.0) * 0.32;
        float specCrisp = pow(ndh, 74.0) * 0.15;
        float specGlint = (specBroad + specCrisp) * fresnelGlint;

        // Ultra-subtle animated micro-shimmer strictly inside the close-zoom sunlit glint cone
        // (skipped on dark night hemisphere and under Fog-of-War parchment / full data lenses for locked 60 FPS)
        if (sunVisForSpec >= 0.05 && !skipFogClose && uLensOpacity < 0.72) {
          float closeWaterCone = clamp(uCloseDetail, 0.0, 1.0) * liquidMask * smoothstep(0.08, 0.46, pow(ndh, 12.0));
          if (closeWaterCone > 0.005) {
            float waveA = noise3(p * 310.0 + vec3(uTime * 0.16, 0.0, -uTime * 0.13));
            float waveB = noise3(p * 520.0 - vec3(uTime * 0.11, uTime * 0.08, 0.0));
            float shimmer = mix(1.0, 0.86 + (waveA * 0.6 + waveB * 0.4) * 0.32, closeWaterCone);
            specGlint *= shimmer;
          }
        }

        vec3 glintColor = mix(vec3(1.0, 0.82, 0.62), vec3(0.93, 0.97, 1.0), smoothstep(0.0, 0.55, ndlGeom));
        surfaceColor += glintColor * specGlint * liquidMask * sunVisForSpec * mix(1.0, 0.30, uLensOpacity);

        // Tactile Apple-Maps-style Fresnel grazing ocean sheen (zero banding, attenuates in lenses)
        float oceanFresnelSheen = pow(1.0 - ndvSpec, 4.2) * liquidMask * sunVisForSpec * mix(0.13, 0.03, uLensOpacity);
        vec3 oceanSheenTint = mix(vec3(0.95, 0.56, 0.32), vec3(0.28, 0.62, 0.94), smoothstep(-0.02, 0.36, ndlGeom));
        surfaceColor += oceanSheenTint * oceanFresnelSheen;
        // Broken glints at sailing scale. Retire them as the arrival
        // map takes over, before individual grains span many pixels.
        float waveDetail = closeView * smoothstep(.06,.22,max(footprint.x,footprint.y))
                         * (1.-smoothstep(.0,.26,mapInset.a));
        if (waveDetail > 0.01 && uLensOpacity < 0.1) {
          float swell = noise3(p * 590.0 + vec3(0.0, 0.0, uTime * 0.29));
          float crest = noise3(p * 7200.0 + vec3(swell * 3.,uTime * .54,0.));
          float foam = smoothstep(.59,.85,crest) * smoothstep(.45,.79,swell);
          surfaceColor += vec3(.035,.068,.077) * foam * waveDetail * liquidMask * sunVisForSpec;
        }
      }

      if (abs(uHarbour.z)>.0001) {
        vec2 km=harbourKm*vec2(1.,-1.);
        // The broad map stays outside the inset while local high-resolution
        // blocks appear inside it. Ease between levels in map coordinates.
        float close=abs(uHarbour.z)*mapInset.a;
        if (uHarbour.w>.5) {
          if (uArrivalTile.z<1. && uHarbour.w<65.) {
            vec3 plan=parisLights(km,parisPlan(harbourKm),nightModeMask);
            float missing=(1.-uArrivalTile.z)*(1.-smoothstep(4.,65.,uHarbour.w))
              *(1.-smoothstep(2.,12.,length(km)));
            surfaceColor=mix(surfaceColor,plan,missing);
          }
          if (close*districtInk.a>.001) {
            vec3 district=parisLights(km,districtInk.rgb,nightModeMask);
            surfaceColor=mix(surfaceColor,district,close*districtInk.a);
          }
        } else if (mapInset.a>.001) {
          vec3 ink=mix(mapInset.rgb,districtInk.rgb,districtInk.a);
          vec3 district=waterfront(km,ink,uHarbour.z>0.,nightModeMask);
          float mapped=uHarbour.z>0. ? .91 : .62;
          surfaceColor=mix(surfaceColor,district,close*mix(mapped,1.,districtInk.a));
        }
      }

      // --- Soft Fresnel Atmospheric Horizon Sheen ---
      float ndv = clamp(dot(p, V), 0.0, 1.0);
      float fresnel = pow(1.0 - ndv, 3.2);
      float limbSun = mix(smoothstep(-0.22, 0.38, ndlGeom), 0.92, dayBoostClamped);
      vec3 dayRim = vec3(0.24, 0.62, 1.0);
      vec3 nightRim = vec3(0.06, 0.14, 0.36);
      vec3 twilightRim =
        (vec3(0.96, 0.60, 0.28) * goldenHourBand + vec3(0.88, 0.38, 0.24) * civilTwilightBand * 0.75) *
        nightModeMask;
      vec3 atmoRim = mix(nightRim, dayRim, limbSun) + twilightRim * 0.58;
      // Compress the sunlit haze near the limb at navigation height.
      // Preserve colour differences across pale, dry land underneath it.
      float lowSun=dayBoostClamped*(1.-smoothstep(12.,21.,length(cameraPosition)))*(1.-smoothstep(.07,.75,ndv));
      surfaceColor*=1.-.48*lowSun*landMask;
      surfaceColor += atmoRim * fresnel * mix(0.55, 0.34, uLensOpacity)*(1.-.70*lowSun);
    }

    // --- Precompute Golden Discovery Ripple Geometry (used in both Fog-of-War & normal exploration) ---
    float rippleProg = clamp(uRippleProgress, 0.0, 1.0);
    float rippleEase = 1.0 - pow(max(1.0 - rippleProg, 0.0), 2.6);
    float rippleWaveR = rippleEase * 0.66;
    float rippleAng = 10.0;
    float ripplePrimary = 0.0;
    float rippleTrail = 0.0;
    float rippleSecondary = 0.0;
    float rippleFade = 0.0;
    if (rippleActive > 0.001) {
      rippleAng = acos(clamp(dot(p, normalize(uRippleOrigin)), -1.0, 1.0));
      float rDist = rippleAng - rippleWaveR;
      rippleFade = smoothstep(0.0, 0.06, rippleProg) * (1.0 - smoothstep(0.58, 1.0, rippleProg)) * rippleActive;
      ripplePrimary = gauss(rDist, 0.015);
      rippleTrail = smoothstep(-0.085, 0.0, rDist) * (1.0 - smoothstep(0.0, 0.012, rDist)) * 0.34;
      rippleSecondary = gauss(rDist + 0.032, 0.010) * 0.34;
    }

    // --- Civilization-Inspired Antique Cartographic Parchment Fog-of-War Shader ---
    if (uFogStrength > 0.001) {
      // Fast seamless 3D vellum foxing (1 noise3) + analytical sine-weave parchment fiber micro-grain (60 FPS, zero seams)
      float vellumMacro = noise3(p * 16.0 + vec3(4.2, 1.7, 8.3));
      float fiberWeaveA = sin(p.x * 180.0 + vellumMacro * 2.4) * cos(p.z * 180.0 - vellumMacro * 2.1);
      float fiberWeaveB = sin(p.y * 195.0 + p.x * 84.0) * cos(p.z * 108.0 - p.y * 132.0);
      float paperGrain = (vellumMacro - 0.5) * 0.15 + fiberWeaveA * 0.036 + fiberWeaveB * 0.022;

      // Preserve engraved underlying topographic relief luminance & mountain hillshade
      float rawTopoLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
      float engravedRelief = clamp(rawTopoLuma * 1.15 + hillSlope * 0.85, 0.0, 1.0);
      // Warm cream-sepia vellum (#d9c8a5 -> #bca67d in linear space)
      vec3 vellumLight = vec3(0.60, 0.49, 0.31);
      vec3 vellumMid = vec3(0.42, 0.33, 0.19);
      vec3 vellumInk = vec3(0.22, 0.16, 0.09);
      vec3 parchmentLand = mix(vellumMid, vellumLight, clamp(0.45 + engravedRelief * 0.45 + paperGrain, 0.0, 1.0));
      // Subtle copperplate ridge hachure shading on steep mountain slopes
      float slopeInk = clamp(-hillSlope * 1.45, 0.0, 0.48);
      parchmentLand = mix(parchmentLand, vellumInk, slopeInk * 0.52);

      // Hand-inked antique sepia coastline outline right along land-sea boundary
      float coastInk = smoothstep(0.06, 0.40, specMask) * smoothstep(0.92, 0.48, specMask);
      parchmentLand = mix(parchmentLand, vellumInk * 0.82, coastInk * 0.58);

      // Vintage nautical slate-parchment ocean (#1b2d42 -> #243a52 in linear space)
      vec3 nauticalDeep = vec3(0.011, 0.025, 0.052);
      vec3 nauticalShelf = vec3(0.022, 0.046, 0.084);
      vec3 parchmentOcean = mix(nauticalDeep, nauticalShelf, clamp(rawTopoLuma * 2.6 + paperGrain * 0.5 + 0.18, 0.0, 1.0));
      parchmentOcean *= 1.0 + paperGrain * 0.65;

      // Delicate 15°/30° latitude-longitude graticule hairlines & seam-free Portolan compass rhumb lines
      float lonDeg = (uv.x - 0.5) * 360.0;
      float latDeg = (uv.y - 0.5) * 180.0;
      float latRad = (uv.y - 0.5) * PI;
      float cosLatSafe = max(0.18, cos(latRad));

      float mer15 = abs(fract(lonDeg / 15.0 + 0.5) - 0.5) * 15.0 * cosLatSafe;
      float par15 = abs(fract(latDeg / 15.0 + 0.5) - 0.5) * 15.0;
      float mer30 = abs(fract(lonDeg / 30.0 + 0.5) - 0.5) * 30.0 * cosLatSafe;
      float par30 = abs(fract(latDeg / 30.0 + 0.5) - 0.5) * 30.0;

      float minorGrid = max(1.0 - smoothstep(0.05, 0.19, mer15), 1.0 - smoothstep(0.05, 0.19, par15)) * 0.42;
      float majorGrid = max(1.0 - smoothstep(0.06, 0.22, mer30), 1.0 - smoothstep(0.06, 0.22, par30)) * 0.78;
      float gratLine = max(minorGrid, majorGrid) * polarDamp;

      // Exact integer-periodic Portolan compass rhumb diagonals over open nautical oceans (zero ±180° seam)
      float rhumbA = abs(fract(uv.x * 12.0 + (uv.y - 0.5) * 6.0 + 0.5) - 0.5);
      float rhumbB = abs(fract(uv.x * 12.0 - (uv.y - 0.5) * 6.0 + 0.5) - 0.5);
      float rhumbLine = max(1.0 - smoothstep(0.004, 0.014, rhumbA), 1.0 - smoothstep(0.004, 0.014, rhumbB)) * polarDamp * 0.36;

      vec3 inkGold = vec3(0.36, 0.29, 0.18);
      vec3 inkSepia = vec3(0.24, 0.18, 0.11);
      parchmentOcean = mix(parchmentOcean, inkGold, clamp(gratLine * 0.26 + rhumbLine * 0.24, 0.0, 0.42));
      parchmentLand = mix(parchmentLand, inkSepia, gratLine * 0.14);

      // Gentle cartographic map-table illumination (stays crisp in Daylight, warm candlelit in Night mode)
      float mapShade = mix(
        mix(0.44, 0.98, dayTerm) * (0.84 + 0.20 * smoothstep(-0.35, 0.85, ndlRelief)),
        0.84 + 0.24 * smoothstep(-0.42, 0.88, ndlRelief),
        dayBoostClamped
      );
      vec3 veiled = mix(parchmentLand, parchmentOcean, waterSmooth) * mapShade;

      if (pureParchment) {
        surfaceColor = veiled;
      } else {
        // Organic hand-torn vellum/watercolor deckled boundary modulation (zero on pure veiled/discovered interiors)
        float deckleEnv = smoothstep(0.02, 0.22, fogDiscovered) * (1.0 - smoothstep(0.80, 0.98, fogDiscovered));
        float deckleNoise = (vellumMacro - 0.5) * 0.32 + sin(p.x * 58.0 + p.z * 44.0 + vellumMacro * 5.0) * 0.08 + paperGrain * 0.36;
        float fogOrganic = clamp(fogDiscovered + deckleNoise * deckleEnv, 0.0, 1.0);

        // Animate newly discovered nation's parchment dissolving smoothly right behind the golden ripple wave
        float revealFactor = smoothstep(0.10, 0.84, fogOrganic);
        if (rippleActive > 0.001) {
          float localZone = smoothstep(0.42, 0.16, rippleAng) * (1.0 - smoothstep(0.58, 0.88, rippleProg));
          float behindWave = smoothstep(rippleWaveR + 0.025, rippleWaveR - 0.035, rippleAng);
          revealFactor *= mix(1.0, behindWave, localZone);
        }

        // Soft sepia burned-ink outer fringe + warm antique-gold frontier whisper along discovered borders
        float burnedEdge = smoothstep(0.05, 0.24, fogOrganic) * (1.0 - smoothstep(0.26, 0.52, fogOrganic));
        float goldFrontier = smoothstep(0.16, 0.50, fogOrganic) * (1.0 - smoothstep(0.56, 0.92, fogOrganic));
        veiled *= 1.0 - burnedEdge * 0.24;
        vec3 litDiscovered = surfaceColor * 1.05 + vec3(0.95, 0.76, 0.36) * goldFrontier * 0.18;

        vec3 fogged = mix(veiled, litDiscovered, revealFactor);
        // Warm living-Earth glimpse shimmering briefly along the passing golden discovery wavefront
        if (rippleActive > 0.001) {
          fogged = mix(fogged, surfaceColor * 1.08, (ripplePrimary * 0.45 + rippleTrail * 0.22) * rippleFade * (1.0 - revealFactor));
        }
        surfaceColor = mix(surfaceColor, fogged, clamp(uFogStrength, 0.0, 1.0));
      }
    }

    // --- Luminous Golden Cartographic Discovery Shockwave Ring (Fog-of-War & normal mode) ---
    if (rippleActive > 0.001) {
      vec3 rippleGold =
        vec3(1.0, 0.85, 0.42) * ripplePrimary * 0.92 +
        vec3(0.95, 0.68, 0.24) * rippleTrail * 0.36 +
        vec3(1.0, 0.94, 0.72) * rippleSecondary * 0.36;
      surfaceColor += rippleGold * rippleFade;
    }

    gl_FragColor = vec4(surfaceColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Fast zero-trig Interleaved Gradient Noise dithering eliminates 8-bit gradient banding
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float dither = (ign - 0.5) / 140.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(dither), 0.0, 1.0);
  }
`;

export const ATMO_VERT = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const ATMO_FRAG = /* glsl */ `
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // BackSide outer shell (R_atmo = 10.65 around R_earth = 10.0):
    // At the outer silhouette rim, dot(N, V) == 0.0 (feathers cleanly to 0).
    // At Earth's horizon tangent, -dot(N, V) == sqrt(1 - (10/10.65)^2) ~= 0.344 at ALL zoom distances!
    float rim = clamp(-dot(N, V), 0.0, 1.0);
    float radial = clamp(rim / 0.365, 0.0, 1.0);
    float halo = pow(radial, 2.55);

    float dayBoost = clamp(uDaylightBoost, 0.0, 1.0);
    float nightMode = 1.0 - dayBoost;
    float sunDot = dot(N, L);
    float sunLit = mix(smoothstep(-0.28, 0.40, sunDot), 0.90, dayBoost);

    // Civil -> nautical -> astronomical twilight Mie scattering along the atmospheric limb
    float twilightEnergy = 0.0;
    vec3 twilightGlow = vec3(0.0);
    if (nightMode > 0.001 && sunDot > -0.68 && sunDot < 0.56) {
      float dGold = (sunDot - 0.055) / 0.155;
      float dCoral = (sunDot + 0.055) / 0.165;
      float dIndigo = (sunDot + 0.195) / 0.155;
      float goldenLimb = exp(-dGold * dGold) * nightMode;
      float coralLimb = exp(-dCoral * dCoral) * nightMode;
      float indigoLimb = exp(-dIndigo * dIndigo) * nightMode;
      twilightEnergy = clamp(goldenLimb * 0.85 + coralLimb * 0.75, 0.0, 1.1);
      twilightGlow =
        vec3(0.96, 0.62, 0.29) * goldenLimb * 0.58 +
        vec3(0.90, 0.38, 0.24) * coralLimb * 0.48 +
        vec3(0.14, 0.21, 0.52) * indigoLimb * 0.36;
    }

    vec3 daySky = mix(vec3(0.16, 0.50, 0.98), vec3(0.56, 0.84, 1.0), pow(radial, 1.8));
    vec3 nightSky = vec3(0.055, 0.115, 0.33);

    vec3 color = mix(nightSky, daySky, sunLit) + twilightGlow;
    float alpha = halo * mix(0.42, 0.92, clamp(sunLit + twilightEnergy * 0.42, 0.0, 1.0));

    gl_FragColor = vec4(color * alpha, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float atmoIgn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float atmoDither = (atmoIgn - 0.5) / 160.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(atmoDither) * smoothstep(0.01, 0.12, alpha), 0.0, 1.0);
  }
`;

export const CLOUD_VERT = /* glsl */ `
  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vObj = position;
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const CLOUD_FRAG = /* glsl */ `
  uniform sampler2D uCloudMap;
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uHasClouds;

  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TWO_PI = 6.28318530718;

  void main() {
    if (uHasClouds < 0.01 || uOpacity < 0.005) discard;

    vec3 p = normalize(vObj);

    // Continuous SphereGeometry split-seam UV with smooth eastward atmospheric drift
    // (uniform phase offset preserves smooth hardware dFdx/dFdy across ±180° and poles!)
    vec2 driftUv = vec2(vUv.x - mod(uTime * 0.0018, 1.0), vUv.y);
    vec4 cSample = texture2D(uCloudMap, driftUv);
    // Solar System Scope earth_clouds.jpg is a 2560x1280 grayscale cloud map (no alpha channel)
    float density = smoothstep(0.10, 0.88, cSample.r);

    if (density < 0.01) discard;

    vec3 L = normalize(uSunDir);
    float ndl = dot(p, L);
    float dayBoost = clamp(uDaylightBoost, 0.0, 1.0);
    float nightMode = 1.0 - dayBoost;
    float dayFactor = mix(smoothstep(-0.18, 0.26, ndl), 0.92, dayBoost);
    float dGoldC = (ndl - 0.055) / 0.115;
    float dCoralC = (ndl + 0.022) / 0.11;
    float goldenCloud = exp(-dGoldC * dGoldC) * nightMode;
    float coralCloud = exp(-dCoralC * dCoralC) * nightMode;

    vec3 dayCloud = vec3(0.95, 0.97, 1.0) * (0.68 + 0.36 * max(ndl, 0.0));
    vec3 nightCloud = vec3(0.06, 0.09, 0.18);
    // Warm apricot-amber (#f59e4b) -> soft rose-coral sunset light grazing high cloud tops
    vec3 sunsetRim =
      vec3(0.98, 0.64, 0.32) * goldenCloud * 0.44 +
      vec3(0.94, 0.42, 0.28) * coralCloud * 0.34;

    vec3 cloudColor = mix(nightCloud, dayCloud, dayFactor) + sunsetRim;
    // Fade clouds delicately on the deep night side so Black Marble city lights shine through
    float nightFade = mix(0.28, 1.0, clamp(dayFactor + (goldenCloud + coralCloud) * 0.28, 0.0, 1.0));
    float finalAlpha = density * uOpacity * uHasClouds * nightFade;

    gl_FragColor = vec4(cloudColor, finalAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// =============================================================================
// Polar Aurora Borealis & Australis Volumetric Parallax Curtain Shell
// =============================================================================

export const AURORA_VERT = /* glsl */ `
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;
  uniform float uLensOpacity;
  uniform float uFogStrength;

  varying vec3 vMagPos;
  varying vec3 vViewMag;
  varying vec2 vVisSun;

  // Exact orthonormal geomagnetic dipole frame tilted ~9.4° toward northern Greenland (80.6°N, -72.6°W)
  const vec3 MAG_UP    = vec3( 0.0489778,  0.9865532, 0.1559294);
  const vec3 MAG_RIGHT = vec3(-0.9987699,  0.0495843, 0.0000000);
  const vec3 MAG_FWD   = vec3(-0.0077317, -0.1557376, 0.9877682);

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec3 wp = worldPos.xyz;
    vec3 vv = cameraPosition - wp;

    vMagPos = vec3(dot(wp, MAG_RIGHT), dot(wp, MAG_UP), dot(wp, MAG_FWD));
    vViewMag = vec3(dot(vv, MAG_RIGHT), dot(vv, MAG_UP), dot(vv, MAG_FWD));

    float dayFade = 1.0 - smoothstep(0.10, 0.85, clamp(uDaylightBoost, 0.0, 1.0));
    float lensFade = 1.0 - smoothstep(0.02, 0.60, clamp(uLensOpacity, 0.0, 1.0));
    float fogFade = 1.0 - clamp(uFogStrength, 0.0, 1.0) * 0.72;
    float sunDot = dot(normalize(wp), normalize(uSunDir));
    vVisSun = vec2(dayFade * lensFade * fogFade, sunDot);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const AURORA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;
  uniform float uLensOpacity;
  uniform float uFogStrength;

  varying vec3 vMagPos;
  varying vec3 vViewMag;
  varying vec2 vVisSun;

  void main() {
    // Strictly invisible in Museum Daylight mode and thematic choropleth Data Lenses
    float globalVis = vVisSun.x;
    if (globalVis < 0.002) discard;

    // Strictly confined to Earth's night hemisphere
    float nightMask = 1.0 - smoothstep(-0.22, 0.08, vVisSun.y);
    if (nightMask < 0.004) discard;

    vec3 m = normalize(vMagPos);
    float absMagY = abs(m.y);
    // Soft geomagnetic polar-cap latitude mask (zero visible mesh edge, early-discards off-oval sky!)
    float latMask = smoothstep(0.845, 0.885, absMagY) * (1.0 - smoothstep(0.966, 0.989, absMagY));
    float visMask = latMask * nightMask;
    if (visMask < 0.004) discard;

    // Ultra-fast analytical trigonometric auroral oval & substorm waves (ZERO 3D noise / FBM!)
    vec2 eq = m.xz;
    float t = uTime;
    float w1 = sin(eq.x * 7.8 + eq.y * 5.4 + t * 0.14);
    float w2 = cos(eq.x * 5.2 - eq.y * 9.6 - t * 0.11 + w1 * 0.85);
    float w3 = sin(eq.x * 13.4 - eq.y * 11.2 + t * 0.19 + w2 * 0.70);
    float ovalWave = w1 * 0.48 + w2 * 0.34 + w3 * 0.18;

    float driftA = ovalWave * 0.044;
    float driftB = -ovalWave * 0.032 + w3 * 0.018;

    // Two-layer radial parallax in magnetic equatorial plane (zero asin(), zero exp(), zero 3D normalize!)
    vec3 V = normalize(vViewMag);
    float ndv = clamp(dot(m, V), 0.0, 1.0);
    vec2 viewTanEq = V.xz - eq * ndv;
    float invNdv = 1.0 / max(ndv, 0.30);

    float s0 = -0.005 * invNdv;
    float s1 =  0.017 * invNdv;
    float rsqrt1 = 1.0 - 0.5 * s1 * s1 * (1.0 - ndv * ndv);

    vec2 eq0 = eq + viewTanEq * s0;
    float r0 = length(eq0);
    float dA0 = (r0 - (0.372 - driftA)) * 35.5;
    float dB0 = (r0 - (0.312 - driftB)) * 41.5;
    float gA0 = max(0.0, 1.0 - 0.22 * dA0 * dA0); gA0 *= gA0; gA0 *= gA0;
    float gB0 = max(0.0, 1.0 - 0.22 * dB0 * dB0); gB0 *= gB0; gB0 *= gB0 * 0.74;
    float env0 = (1.0 - smoothstep(0.426, 0.490, r0)) * smoothstep(0.208, 0.278, r0);
    float ribbon0 = (max(gA0, gB0) + min(gA0, gB0) * 0.36) * env0;

    vec2 eq1 = (eq + viewTanEq * s1) * rsqrt1;
    float r1 = length(eq1);
    float dA1 = (r1 - (0.372 - driftA)) * 35.5;
    float dB1 = (r1 - (0.312 - driftB)) * 41.5;
    float gA1 = max(0.0, 1.0 - 0.22 * dA1 * dA1); gA1 *= gA1; gA1 *= gA1;
    float gB1 = max(0.0, 1.0 - 0.22 * dB1 * dB1); gB1 *= gB1; gB1 *= gB1 * 0.74;
    float env1 = (1.0 - smoothstep(0.426, 0.490, r1)) * smoothstep(0.208, 0.278, r1);
    float ribbon1 = (max(gA1, gB1) + min(gA1, gB1) * 0.36) * env1;

    if (max(ribbon0, ribbon1) < 0.004) discard;

    // Slow-drifting geomagnetic substorm activity packets (reuses w1/w2 — zero extra trig!)
    float activity = 0.34 + 0.66 * smoothstep(0.12, 0.84, 0.5 + 0.5 * (w1 * 0.55 - w2 * 0.45));
    // Ultra-cheap smooth 2D trigonometric shimmer across curtain columns
    float shimmer = 0.5 + 0.5 * sin(eq.x * 26.0 + eq.y * 21.0 + ovalWave * 3.8 + t * 0.42);

    // Luminous emerald (#24f29e) -> arctic cyan (#2edbe6) -> upper-thermosphere violet (#8066f5)
    vec3 colEmerald = vec3(0.14, 0.95, 0.62);
    vec3 colCyan    = vec3(0.18, 0.86, 0.90);
    vec3 colViolet  = vec3(0.50, 0.40, 0.96);

    vec3 accumCol = vec3(0.0);
    float accumAlpha = 0.0;

    if (ribbon0 > 0.004) {
      float stA = 0.5 + 0.5 * sin(eq0.x * 60.0 - eq0.y * 46.0 + shimmer * 3.6 - t * 0.92);
      float stB = 0.5 + 0.5 * cos(eq0.x * 39.0 + eq0.y * 54.0 - shimmer * 2.8 + t * 0.68);
      float rays = 0.44 + 0.56 * (stA * 0.58 + stB * 0.27 + shimmer * 0.15);
      float density = ribbon0 * rays * activity;
      vec3 sliceCol = mix(colEmerald, colCyan, stA * 0.36);
      accumCol += sliceCol * density;
      accumAlpha += density;
    }

    if (ribbon1 > 0.004) {
      float stA = 0.5 + 0.5 * sin(eq1.x * 60.0 - eq1.y * 46.0 + shimmer * 3.6 - t * 0.92 + 1.65);
      float stB = 0.5 + 0.5 * cos(eq1.x * 39.0 + eq1.y * 54.0 - shimmer * 2.8 + t * 0.68 - 1.28);
      float rays = 0.44 + 0.56 * (stA * 0.52 + stB * 0.28 + (1.0 - shimmer) * 0.20);
      float density = ribbon1 * rays * activity;
      vec3 sliceCol = mix(colCyan, colViolet, 0.54 + 0.36 * stA);
      accumCol += sliceCol * density * 0.64;
      accumAlpha += density * 0.64;
    }

    float oneMinusNdv = 1.0 - ndv;
    float limbLift = 0.64 + 0.54 * oneMinusNdv * sqrt(max(oneMinusNdv, 0.0));
    float limbFeather = smoothstep(0.02, 0.14, ndv);
    float strength = visMask * globalVis * limbLift * limbFeather * 0.56;

    vec3 finalRgb = accumCol * strength;
    float finalAlpha = clamp(accumAlpha * strength, 0.0, 0.84);
    if (finalAlpha < 0.002) discard;

    gl_FragColor = vec4(finalRgb, finalAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// =============================================================================
// Deep-Space Subtle Milky Way Galactic Dust Band Sky Sphere
// =============================================================================

export const MILKY_WAY_VERT = /* glsl */ `
  uniform mat3 uGalacticInv;

  varying vec3 vGalDir;

  void main() {
    vGalDir = uGalacticInv * normalize(position);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const MILKY_WAY_FRAG = /* glsl */ `
  uniform mat3 uGalacticInv;

  varying vec3 vGalDir;

  void main() {
    vec3 deepSpace = vec3(0.0009, 0.0021, 0.0060);
    vec3 g = normalize(vGalDir);
    float absGalY = abs(g.y);
    // Early-out outside the galactic halo (zero trig/exp for off-band sky pixels!)
    if (absGalY > 0.60) {
      gl_FragColor = vec4(deepSpace, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }

    // Fast cubic arcsin approximation accurate to <0.005 rad across |g.y| <= 0.60 (zero asin()!)
    float galLat = g.y * (1.0 + 0.178 * g.y * g.y);
    float bandFeather = 1.0 - smoothstep(0.44, 0.60, absGalY);

    // Whisper-subtle galactic plane dust band + broader slate-indigo outer halo
    float dCore = galLat / 0.165;
    float dHalo = galLat / 0.44;
    float dCenter = galLat / 0.105;
    float coreBand = exp(-dCore * dCore);
    float haloBand = exp(-dHalo * dHalo) * bandFeather;
    float centerBand = exp(-dCenter * dCenter);
    float coreLon = smoothstep(-0.35, 0.92, g.x);

    // Ultra-fast seam-free analytical harmonic galactic dust clouds (ZERO 3D noise / FBM!)
    float c1 = sin(g.x * 4.6 + g.z * 3.8 + g.y * 5.2);
    float c2 = cos(g.x * 8.4 - g.z * 7.2 + c1 * 1.15);
    float c3 = sin(g.x * 15.2 + g.z * 13.6 - g.y * 11.4 + c2 * 0.95);
    float cloudA = clamp(0.50 + 0.28 * c1 + 0.16 * c2 + 0.08 * c3, 0.0, 1.0);
    float cloudB = clamp(0.50 + 0.30 * c2 - 0.22 * c3, 0.0, 1.0);

    // Authentic dark galactic dust lane ("Great Rift") carving delicate depth through the band
    float dRift = (galLat + (cloudA - 0.5) * 0.095) / 0.056;
    float riftEnv = exp(-dRift * dRift);
    float riftCut = smoothstep(0.38, 0.74, cloudB) * riftEnv;

    // Calibrated in linear space to blend seamlessly with #030712 deep-space clear color
    vec3 outerVeil = vec3(0.0026, 0.0054, 0.0155) * haloBand * (0.50 + 0.50 * cloudA);
    vec3 milkyDust = mix(vec3(0.0075, 0.0120, 0.0255), vec3(0.0165, 0.0145, 0.0225), coreLon)
      * coreBand * (0.42 + 0.78 * cloudA) * (1.0 - riftCut * 0.70);
    float cLon2 = coreLon * coreLon;
    vec3 coreWhisper = vec3(0.0155, 0.0112, 0.0085)
      * centerBand * cLon2
      * (0.55 + 0.45 * cloudB) * (1.0 - riftCut * 0.58);

    vec3 color = deepSpace + outerVeil + milkyDust + coreWhisper;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Fast zero-trig Interleaved Gradient Noise dithering eliminates 8-bit banding across dark nebulae
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float dither = (ign - 0.5) / 160.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(dither), 0.0, 1.0);
  }
`;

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

  void main() {
    vec3 p = normalize(vObj);

    // Use SphereGeometry's split-seam vUv directly across the entire sphere (pole-to-pole & ±180°):
    // matches equirectangular (lon, lat) to ~1e-8 with zero mipmap derivative wrap seam
    // and zero polar cutoff discontinuity.
    vec2 uv = vUv;

    // Sample Earth maps
    vec3 dayTex = texture2D(uDayMap, uv).rgb;
    vec3 nightTex = texture2D(uNightMap, uv).rgb;
    float specTex = texture2D(uSpecMap, uv).r;
    vec3 normTex = texture2D(uNormalMap, uv).rgb;
    vec4 lensTex = texture2D(uLensMap, uv);
    float fogDiscovered = texture2D(uFogMap, uv).r;

    // Procedural fallback while textures decode
    float procH = fbm3(p * 3.1 + vec3(1.2, 0.4, 2.1));
    float procLand = smoothstep(0.51, 0.56, procH);
    float polarIce = smoothstep(0.82, 0.93, abs(p.y) + (procH - 0.5) * 0.14);
    vec3 procOcean = mix(vec3(0.015, 0.055, 0.15), vec3(0.028, 0.105, 0.24), smoothstep(0.32, 0.51, procH));
    vec3 procTerrain = mix(vec3(0.09, 0.18, 0.08), vec3(0.34, 0.27, 0.16), smoothstep(0.55, 0.78, procH));
    vec3 procDay = mix(mix(procOcean, procTerrain, procLand), vec3(0.74, 0.80, 0.86), polarIce);
    float procSpec = (1.0 - procLand) * (1.0 - polarIce);

    // Blend procedural fallback -> NASA Blue Marble smoothly
    float texMix = clamp(uHasTextures, 0.0, 1.0);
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

    // Subtle analytical 3D fBm micro-relief on close-zoom land (seam-free across poles & ±180°)
    float microH = 0.0;
    vec3 microSlope = vec3(0.0);
    float closeMix = clamp(uCloseDetail, 0.0, 1.0) * landMask * texMix;
    if (closeMix > 0.005) {
      vec3 sp = p * 115.0 + vec3(3.7, 1.9, 5.1);
      float h0 = fbm3(sp);
      float hFine = noise3(p * 260.0 + vec3(11.3, 4.7, 8.9));
      float hVal = h0 * 0.68 + hFine * 0.32;
      float eps = 0.0022;
      float hE = fbm3((p + T * eps) * 115.0 + vec3(3.7, 1.9, 5.1));
      float hN = fbm3((p + B * eps) * 115.0 + vec3(3.7, 1.9, 5.1));
      float dE = (hE - h0) * 1.85;
      float dN = (hN - h0) * 1.85;
      microH = (hVal - 0.5) * 2.0;
      microSlope = (T * -dE + B * -dN) * closeMix * mix(1.0, 0.45, uLensOpacity);
      dayAlbedo *= 1.0 + microH * 0.042 * closeMix * mix(1.0, 0.35, uLensOpacity);
    }

    float reliefStrength = mix(1.45, 0.78, uLensOpacity) * texMix * polarDamp * (1.0 - waterSmooth * 0.85);
    vec3 N = normalize(p * max(tn.z, 0.25) + (T * tn.x + B * tn.y) * reliefStrength + microSlope * 0.28);
    // Blend water shading normal smoothly toward exact analytical sphere normal p
    // so 8-bit normal-map quantization never creates concentric rings in ocean sun-glint
    vec3 Nspec = normalize(mix(N, p, waterSmooth));

    // View & Sun vectors
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndlGeom = dot(p, L);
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

    // --- Physically inspired Real-Time / Night lighting ---
    float dayTerm = smoothstep(-0.14, 0.22, ndlGeom);
    float diffuseRT = max(ndlRelief, 0.0);
    // Warm sunlit diffuse + gentle sky-scattered bounce
    vec3 sunTint = mix(vec3(1.0, 0.88, 0.76), vec3(1.02, 1.0, 0.97), smoothstep(0.0, 0.45, ndlGeom));
    vec3 litRealtime = dayAlbedo * sunTint * (0.045 + diffuseRT * 1.18);

    // Rose-gold twilight atmospheric scatter along the solar terminator
    float twilightBand = exp(-pow((ndlGeom - 0.015) / 0.135, 2.0));
    vec3 twilightTint = vec3(0.95, 0.38, 0.17) * twilightBand * (0.28 + 0.42 * dayAlbedo);
    litRealtime += twilightTint * (1.0 - uLensOpacity * 0.45);

    // NASA Black Marble night hemisphere + glowing golden city lights
    float nightMask = 1.0 - smoothstep(-0.18, 0.14, ndlGeom);
    float cityWarmth = max(nightTex.r - nightTex.b * 0.72, 0.0);
    float cityBright = max(nightTex.r - 0.16, 0.0);
    float cityIntensity = smoothstep(0.015, 0.42, cityWarmth * 1.45 + cityBright * 0.85) * texMix;
    vec3 moonlitTerrain = mix(
      nightTex * 0.55 + vec3(0.008, 0.018, 0.042),
      dayAlbedo * 0.24 + vec3(0.012, 0.022, 0.048),
      uLensOpacity
    );
    vec3 cityLights = vec3(1.0, 0.74, 0.34) * pow(cityIntensity, 1.12) * 2.55;
    // Slight subtle cool-amber warmth variation on bright urban cores
    cityLights += vec3(1.0, 0.92, 0.74) * pow(cityIntensity, 2.6) * 1.4;
    vec3 nightSide = moonlitTerrain + cityLights * mix(1.0, 0.40, uLensOpacity);

    vec3 realtimeColor = mix(nightSide, litRealtime, dayTerm) + nightSide * (1.0 - dayTerm) * 0.12;

    // --- Museum Daylight Exploration Mode (uniformly legible + rich directional relief) ---
    float daylightShade = 0.58 + 0.54 * smoothstep(-0.45, 0.92, ndlRelief);
    float reliefBoost = 1.0 + hillSlope * mix(0.95, 0.55, uLensOpacity);
    vec3 daylightColor = dayAlbedo * daylightShade * reliefBoost;

    vec3 surfaceColor = mix(realtimeColor, daylightColor, clamp(uDaylightBoost, 0.0, 1.0));

    // --- Refined Ocean Specular Sun-Glint (exact analytical water normal, zero banding rings) ---
    vec3 H = normalize(L + V);
    float ndh = max(dot(Nspec, H), 0.0);
    float ndvSpec = max(dot(Nspec, V), 0.0);
    float fresnelGlint = 0.70 + 0.30 * pow(1.0 - ndvSpec, 3.0);
    float albedoLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
    // Keep polar sea ice & tiny Pacific islets softly matte rather than glossy liquid water
    float liquidMask = isWater * (1.0 - smoothstep(0.62, 0.85, albedoLuma));
    float specGlint = pow(ndh, 22.0) * 0.34 * fresnelGlint;
    float sunVisForSpec = mix(
      smoothstep(-0.04, 0.28, ndlGeom),
      smoothstep(-0.25, 0.38, ndlGeom) * 0.78,
      uDaylightBoost
    );
    vec3 glintColor = mix(vec3(1.0, 0.85, 0.68), vec3(0.92, 0.97, 1.0), smoothstep(0.0, 0.55, ndlGeom));
    surfaceColor += glintColor * specGlint * liquidMask * sunVisForSpec * mix(1.0, 0.30, uLensOpacity);

    // --- Soft Fresnel Atmospheric Horizon Sheen ---
    float ndv = max(dot(p, V), 0.0);
    float fresnel = pow(1.0 - ndv, 3.2);
    float limbSun = mix(smoothstep(-0.22, 0.38, ndlGeom), 0.92, uDaylightBoost);
    vec3 dayRim = vec3(0.24, 0.62, 1.0);
    vec3 nightRim = vec3(0.06, 0.14, 0.36);
    vec3 twilightRim = vec3(0.92, 0.45, 0.24) * twilightBand * (1.0 - uDaylightBoost);
    vec3 atmoRim = mix(nightRim, dayRim, limbSun) + twilightRim * 0.6;
    surfaceColor += atmoRim * fresnel * mix(0.55, 0.34, uLensOpacity);

    // --- Fog-of-War Discovery Illumination Veil ---
    if (uFogStrength > 0.001) {
      float luma = dot(surfaceColor, vec3(0.299, 0.587, 0.114));
      // Antique twilight indigo-parchment cartographic mist over unvisited realms
      float lonFog = (uv.x - 0.5) * TWO_PI;
      float latFog = (uv.y - 0.5) * PI;
      float gridWave = 1.0 - 0.04 * polarDamp * (1.0 - sin(lonFog * 24.0) * cos(latFog * 24.0));
      vec3 unvisitedLand = mix(vec3(luma * 0.38), vec3(0.048, 0.072, 0.132), 0.62) * gridWave;
      vec3 unvisitedOcean = mix(surfaceColor * 0.34, vec3(0.018, 0.036, 0.078), 0.58);
      vec3 veiled = mix(unvisitedLand, unvisitedOcean, specMask);

      // Subtle warm golden frontier shimmer right along newly discovered coastlines/borders
      float discoveryEdge = smoothstep(0.12, 0.48, fogDiscovered) * (1.0 - smoothstep(0.52, 0.92, fogDiscovered));
      vec3 litDiscovered = surfaceColor * 1.06 + vec3(0.95, 0.76, 0.34) * discoveryEdge * 0.35;

      vec3 fogged = mix(veiled, litDiscovered, smoothstep(0.15, 0.78, fogDiscovered));
      surfaceColor = mix(surfaceColor, fogged, clamp(uFogStrength, 0.0, 1.0));
    }

    gl_FragColor = vec4(surfaceColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Triangular screen-space dithering eliminates 8-bit gradient banding on ocean glint & twilight
    float ditherR1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float ditherR2 = fract(sin(dot(gl_FragCoord.xy + vec2(0.73, 1.37), vec2(39.346, 11.135))) * 43758.5453);
    float dither = (ditherR1 + ditherR2 - 1.0) / 180.0;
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

    float sunDot = dot(N, L);
    float sunLit = mix(smoothstep(-0.28, 0.40, sunDot), 0.90, clamp(uDaylightBoost, 0.0, 1.0));
    float twilight = exp(-pow((sunDot + 0.02) / 0.22, 2.0)) * (1.0 - clamp(uDaylightBoost, 0.0, 1.0));

    vec3 daySky = mix(vec3(0.16, 0.50, 0.98), vec3(0.56, 0.84, 1.0), pow(radial, 1.8));
    vec3 nightSky = vec3(0.06, 0.12, 0.34);
    vec3 sunsetGlow = vec3(0.98, 0.45, 0.22);

    vec3 color = mix(nightSky, daySky, sunLit) + sunsetGlow * twilight * 0.65;
    float alpha = halo * mix(0.42, 0.92, sunLit + twilight * 0.4);

    gl_FragColor = vec4(color * alpha, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float atmoR1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float atmoR2 = fract(sin(dot(gl_FragCoord.xy + vec2(0.73, 1.37), vec2(39.346, 11.135))) * 43758.5453);
    float atmoDither = (atmoR1 + atmoR2 - 1.0) / 220.0;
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
    float dayFactor = mix(smoothstep(-0.18, 0.26, ndl), 0.92, clamp(uDaylightBoost, 0.0, 1.0));
    float twilight = exp(-pow((ndl - 0.01) / 0.14, 2.0)) * (1.0 - clamp(uDaylightBoost, 0.0, 1.0));

    vec3 dayCloud = vec3(0.95, 0.97, 1.0) * (0.68 + 0.36 * max(ndl, 0.0));
    vec3 nightCloud = vec3(0.06, 0.09, 0.18);
    vec3 sunsetCloud = vec3(1.0, 0.56, 0.34);

    vec3 cloudColor = mix(nightCloud, dayCloud, dayFactor) + sunsetCloud * twilight * 0.45;
    // Fade clouds delicately on the deep night side so Black Marble city lights shine through
    float nightFade = mix(0.28, 1.0, dayFactor);
    float finalAlpha = density * uOpacity * uHasClouds * nightFade;

    gl_FragColor = vec4(cloudColor, finalAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

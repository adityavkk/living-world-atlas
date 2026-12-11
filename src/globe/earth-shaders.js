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

  // Fast 2-octave 3D fBm returning (coarseOctave, blendedHeight) in 2 noise3 calls vs 4
  vec2 fbm3Fast(vec3 p) {
    float hCoarse = noise3(p);
    float hFine = noise3(p * 2.15 + vec3(13.1, 7.7, 5.3));
    return vec2(hCoarse, hCoarse * 0.66 + hFine * 0.34);
  }

  float gauss(float x, float w) {
    float d = x / w;
    return exp(-d * d);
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

    // Fast analytical 3D micro-relief on close-zoom land (seam-free across poles & ±180°):
    // 4 noise3 calls total (vs 13 previously — 3.25x ALU speedup for steady 60 FPS over dense Europe),
    // and skipped completely on ocean pixels!
    float microH = 0.0;
    vec3 microSlope = vec3(0.0);
    float closeMix = clamp(uCloseDetail, 0.0, 1.0) * landMask * texMix;
    float sunLitHint = max(uDaylightBoost, smoothstep(-0.18, 0.08, dot(p, normalize(uSunDir))));
    if (closeMix > 0.01 && landMask > 0.08 && sunLitHint > 0.04) {
      vec3 sp = p * 115.0 + vec3(3.7, 1.9, 5.1);
      vec2 hCenter = fbm3Fast(sp);
      float hCoarse = hCenter.x;
      float hVal = hCenter.y;
      float stepScale = 0.253; // 115.0 * 0.0022
      float hE = noise3(sp + T * stepScale);
      float hN = noise3(sp + B * stepScale);
      float dE = (hE - hCoarse) * 1.85;
      float dN = (hN - hCoarse) * 1.85;
      microH = (hVal - 0.5) * 2.0;
      microSlope = (T * -dE + B * -dN) * closeMix * sunLitHint * mix(1.0, 0.45, uLensOpacity);
      dayAlbedo *= 1.0 + microH * 0.042 * closeMix * sunLitHint * mix(1.0, 0.35, uLensOpacity);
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

    // --- Physically inspired Real-Time / Night lighting with Golden-Hour Twilight Scattering ---
    float dayBoostClamped = clamp(uDaylightBoost, 0.0, 1.0);
    float nightModeMask = 1.0 - dayBoostClamped;
    float dayTerm = smoothstep(-0.14, 0.22, ndlGeom);
    float diffuseRT = max(ndlRelief, 0.0);
    // Warm sunlit diffuse transitioning from amber-gold grazing light to crisp noon solar white
    vec3 sunTint = mix(vec3(1.0, 0.84, 0.68), vec3(1.02, 1.0, 0.97), smoothstep(0.0, 0.44, ndlGeom));
    vec3 litRealtime = dayAlbedo * sunTint * (0.045 + diffuseRT * 1.18);

    // Multi-stage civil -> nautical -> astronomical twilight Mie scattering along the solar terminator
    // (automatically attenuated to 0.0 in Museum Daylight mode via realtimeColor mix)
    float goldenHourBand = gauss(ndlGeom - 0.065, 0.105);
    float civilTwilightBand = gauss(ndlGeom + 0.012, 0.095);
    float astroTwilightBand = gauss(ndlGeom + 0.105, 0.088);

    // Warm apricot-amber (#f59e4b) Mie haze illuminating sunlit terminator relief & coastlines
    vec3 goldenScatter = vec3(0.96, 0.58, 0.25) * goldenHourBand * (0.18 + 0.46 * dayAlbedo);
    litRealtime += goldenScatter * (1.0 - uLensOpacity * 0.50);

    // NASA Black Marble night hemisphere + glowing golden city lights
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
    // Soft rose-coral civil twilight & deep indigo astronomical dusk straddling the terminator cleanly
    vec3 terminatorVeil =
      vec3(0.92, 0.42, 0.22) * civilTwilightBand * (0.14 + 0.34 * dayAlbedo) +
      vec3(0.11, 0.16, 0.38) * astroTwilightBand * (0.22 + 0.28 * dayAlbedo);
    realtimeColor += terminatorVeil * (1.0 - uLensOpacity * 0.50);

    // --- Museum Daylight Exploration Mode (uniformly legible + rich directional relief) ---
    float daylightShade = 0.58 + 0.54 * smoothstep(-0.45, 0.92, ndlRelief);
    float reliefBoost = 1.0 + hillSlope * mix(0.95, 0.55, uLensOpacity);
    vec3 daylightColor = dayAlbedo * daylightShade * reliefBoost;

    vec3 surfaceColor = mix(realtimeColor, daylightColor, dayBoostClamped);

    // --- Refined Ocean Specular Sun-Glint & Bathymetric Rim Sheen (exact analytical normal, zero banding) ---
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

    // Ultra-subtle animated micro-shimmer strictly inside the close-zoom solar glint cone
    float closeWaterCone = clamp(uCloseDetail, 0.0, 1.0) * liquidMask * smoothstep(0.08, 0.46, pow(ndh, 12.0));
    if (closeWaterCone > 0.005) {
      float waveA = noise3(p * 310.0 + vec3(uTime * 0.16, 0.0, -uTime * 0.13));
      float waveB = noise3(p * 520.0 - vec3(uTime * 0.11, uTime * 0.08, 0.0));
      float shimmer = mix(1.0, 0.86 + (waveA * 0.6 + waveB * 0.4) * 0.32, closeWaterCone);
      specGlint *= shimmer;
    }

    float sunVisForSpec = mix(
      smoothstep(-0.04, 0.28, ndlGeom),
      smoothstep(-0.25, 0.38, ndlGeom) * 0.78,
      dayBoostClamped
    );
    vec3 glintColor = mix(vec3(1.0, 0.82, 0.62), vec3(0.93, 0.97, 1.0), smoothstep(0.0, 0.55, ndlGeom));
    surfaceColor += glintColor * specGlint * liquidMask * sunVisForSpec * mix(1.0, 0.30, uLensOpacity);

    // Tactile Apple-Maps-style Fresnel grazing ocean sheen (zero banding, attenuates in lenses)
    float oceanFresnelSheen = pow(1.0 - ndvSpec, 4.2) * liquidMask * sunVisForSpec * mix(0.13, 0.03, uLensOpacity);
    vec3 oceanSheenTint = mix(vec3(0.95, 0.56, 0.32), vec3(0.28, 0.62, 0.94), smoothstep(-0.02, 0.36, ndlGeom));
    surfaceColor += oceanSheenTint * oceanFresnelSheen;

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
    surfaceColor += atmoRim * fresnel * mix(0.55, 0.34, uLensOpacity);

    // --- Precompute Golden Discovery Ripple Geometry (used in both Fog-of-War & normal exploration) ---
    float rippleActive = clamp(uRippleActive, 0.0, 1.0);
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

      // Animate newly discovered nation's parchment dissolving smoothly right behind the golden ripple wave
      float revealFactor = smoothstep(0.14, 0.76, fogDiscovered);
      if (rippleActive > 0.001) {
        float localZone = smoothstep(0.42, 0.16, rippleAng) * (1.0 - smoothstep(0.58, 0.88, rippleProg));
        float behindWave = smoothstep(rippleWaveR + 0.025, rippleWaveR - 0.035, rippleAng);
        revealFactor *= mix(1.0, behindWave, localZone);
      }

      // Crisp sepia burned-ink outer fringe + warm antique-gold frontier shimmer along discovered borders
      float burnedEdge = smoothstep(0.04, 0.22, fogDiscovered) * (1.0 - smoothstep(0.24, 0.46, fogDiscovered));
      float goldFrontier = smoothstep(0.18, 0.50, fogDiscovered) * (1.0 - smoothstep(0.54, 0.90, fogDiscovered));
      veiled *= 1.0 - burnedEdge * 0.30;
      vec3 litDiscovered = surfaceColor * 1.05 + vec3(0.95, 0.76, 0.36) * goldFrontier * 0.42;

      vec3 fogged = mix(veiled, litDiscovered, revealFactor);
      // Warm living-Earth glimpse shimmering briefly along the passing golden discovery wavefront
      if (rippleActive > 0.001) {
        fogged = mix(fogged, surfaceColor * 1.08, (ripplePrimary * 0.45 + rippleTrail * 0.22) * rippleFade * (1.0 - revealFactor));
      }
      surfaceColor = mix(surfaceColor, fogged, clamp(uFogStrength, 0.0, 1.0));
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

    float dayBoost = clamp(uDaylightBoost, 0.0, 1.0);
    float nightMode = 1.0 - dayBoost;
    float sunDot = dot(N, L);
    float sunLit = mix(smoothstep(-0.28, 0.40, sunDot), 0.90, dayBoost);

    // Civil -> nautical -> astronomical twilight Mie scattering along the atmospheric limb
    float dGold = (sunDot - 0.055) / 0.155;
    float dCoral = (sunDot + 0.055) / 0.165;
    float dIndigo = (sunDot + 0.195) / 0.155;
    float goldenLimb = exp(-dGold * dGold) * nightMode;
    float coralLimb = exp(-dCoral * dCoral) * nightMode;
    float indigoLimb = exp(-dIndigo * dIndigo) * nightMode;
    float twilightEnergy = clamp(goldenLimb * 0.85 + coralLimb * 0.75, 0.0, 1.1);

    vec3 daySky = mix(vec3(0.16, 0.50, 0.98), vec3(0.56, 0.84, 1.0), pow(radial, 1.8));
    vec3 nightSky = vec3(0.055, 0.115, 0.33);
    vec3 twilightGlow =
      vec3(0.96, 0.62, 0.29) * goldenLimb * 0.58 +
      vec3(0.90, 0.38, 0.24) * coralLimb * 0.48 +
      vec3(0.14, 0.21, 0.52) * indigoLimb * 0.36;

    vec3 color = mix(nightSky, daySky, sunLit) + twilightGlow;
    float alpha = halo * mix(0.42, 0.92, clamp(sunLit + twilightEnergy * 0.42, 0.0, 1.0));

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
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const AURORA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;
  uniform float uLensOpacity;
  uniform float uFogStrength;

  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Ultra-fast seam-free 2D value noise on the geomagnetic polar disc (4 hashes vs 8 in 3D!)
  float noise2(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Strictly invisible in Museum Daylight mode and thematic choropleth Data Lenses
    float dayFade = 1.0 - smoothstep(0.10, 0.85, clamp(uDaylightBoost, 0.0, 1.0));
    float lensFade = 1.0 - smoothstep(0.02, 0.60, clamp(uLensOpacity, 0.0, 1.0));
    float fogFade = 1.0 - clamp(uFogStrength, 0.0, 1.0) * 0.72;
    float globalVis = dayFade * lensFade * fogFade;
    if (globalVis < 0.002) discard;

    vec3 p = normalize(vWorldPos);
    // Strictly confined to Earth's night hemisphere
    float nightMask = 1.0 - smoothstep(-0.22, 0.08, dot(p, normalize(uSunDir)));
    if (nightMask < 0.002) discard;

    // Precomputed orthonormal geomagnetic dipole basis (~9.4° toward northern Greenland 80.6°N, -72.6°W)
    const vec3 magUp = vec3(0.048977, 0.986538, 0.155927);
    const vec3 magRight = vec3(-0.998772, 0.049541, 0.0);
    const vec3 magFwd = vec3(-0.007725, -0.155736, 0.987769);

    float magDot = dot(p, magUp);
    float absMagY = abs(magDot);
    if (absMagY < 0.81 || absMagY > 0.996) discard;
    float pMagLat = asin(clamp(absMagY, 0.0, 1.0));
    // Soft geometric cap-edge feather guarantees zero visible mesh edge on polar-cap bands
    float capFeather = smoothstep(0.97, 1.04, pMagLat) * (1.0 - smoothstep(1.40, 1.47, pMagLat));
    if (capFeather < 0.002) discard;

    vec2 pEq = vec2(dot(p, magRight), dot(p, magFwd));
    vec2 hemiSeed = vec2(magDot >= 0.0 ? 0.0 : 19.7, magDot >= 0.0 ? 0.0 : -11.3);

    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(dot(p, V), 0.0, 1.0);
    vec3 viewTan = V - p * ndv;
    float invNdv = 1.0 / max(ndv, 0.28);

    // Compute magnetic oval drift ONCE per fragment via single 2D polar-plane noise + harmonic
    float ovalBase = noise2(pEq * 4.4 + hemiSeed + vec2(uTime * 0.055, -uTime * 0.042));
    float ovalDetail = 0.5 + 0.5 * sin(pEq.x * 11.4 - pEq.y * 9.6 + ovalBase * 3.1 - uTime * 0.16);
    float ovalNoise = ovalBase * 0.70 + ovalDetail * 0.30;
    float driftA = (ovalNoise - 0.5) * 0.135 + sin(pEq.x * 8.5 + pEq.y * 7.2 - uTime * 0.22) * 0.016;
    float driftB = (0.5 - ovalNoise) * 0.082 + cos(pEq.x * 12.0 - pEq.y * 9.8 + uTime * 0.27) * 0.024;

    // Evaluate both radial parallax ribbon envelopes FIRST so empty cap pixels discard before curtain rays!
    vec3 q0 = normalize(p + viewTan * (-0.005 * invNdv));
    float magLat0 = asin(clamp(abs(dot(q0, magUp)), 0.0, 1.0));
    float dA0 = (magLat0 - (1.190 + driftA)) / 0.027;
    float dB0 = (magLat0 - (1.253 + driftB)) / 0.023;
    float env0 = smoothstep(1.06, 1.13, magLat0) * (1.0 - smoothstep(1.29, 1.36, magLat0));
    float bandA0 = exp(-dA0 * dA0);
    float bandB0 = exp(-dB0 * dB0) * 0.72;
    float ribbon0 = (max(bandA0, bandB0) + min(bandA0, bandB0) * 0.38) * env0;

    vec3 q1 = normalize(p + viewTan * (0.017 * invNdv));
    float magLat1 = asin(clamp(abs(dot(q1, magUp)), 0.0, 1.0));
    float dA1 = (magLat1 - (1.190 + driftA)) / 0.027;
    float dB1 = (magLat1 - (1.253 + driftB)) / 0.023;
    float env1 = smoothstep(1.06, 1.13, magLat1) * (1.0 - smoothstep(1.29, 1.36, magLat1));
    float bandA1 = exp(-dA1 * dA1);
    float bandB1 = exp(-dB1 * dB1) * 0.72;
    float ribbon1 = (max(bandA1, bandB1) + min(bandA1, bandB1) * 0.38) * env1;

    if (ribbon0 + ribbon1 < 0.005) discard;

    // Slow-drifting geomagnetic substorm activity packets (seam-free analytical modulation)
    float substormWave = 0.5 + 0.5 *
      sin(pEq.x * 5.2 - pEq.y * 4.1 + ovalNoise * 4.2 - uTime * 0.14) *
      cos(pEq.x * 3.1 + pEq.y * 6.3 + uTime * 0.11);
    float activity = 0.30 + 0.70 * smoothstep(0.14, 0.82, ovalNoise * 0.62 + substormWave * 0.38);

    // Single shared 2D curtain ray noise + fast analytical striations across both parallax heights (8 hashes total!)
    vec2 eq = vec2(dot(q0, magRight), dot(q0, magFwd));
    float rayField = noise2(eq * 22.0 + hemiSeed + vec2(uTime * 0.26, -uTime * 0.14));
    float striationA = 0.5 + 0.5 * sin(eq.x * 62.0 - eq.y * 48.0 + rayField * 5.2 - uTime * 0.92);
    float striationB = 0.5 + 0.5 * cos(eq.x * 41.0 + eq.y * 55.0 - rayField * 3.8 + uTime * 0.68);
    float fineRay0 = striationA * 0.65 + striationB * 0.35;
    float fineRay1 = striationB * 0.62 + striationA * 0.38;
    float rays0 = mix(0.42, 1.0, rayField * 0.55 + fineRay0 * 0.45);
    float rays1 = mix(0.42, 1.0, rayField * 0.50 + fineRay1 * 0.50);

    // Crisp luminous emerald (#2ee8a6) -> arctic cyan -> subtle upper-thermosphere violet (#7c6cf0)
    const vec3 colEmerald = vec3(0.18, 0.94, 0.66);
    const vec3 colCyan = vec3(0.20, 0.86, 0.88);
    const vec3 colViolet = vec3(0.49, 0.42, 0.94);

    float density0 = ribbon0 * rays0 * activity;
    float density1 = ribbon1 * rays1 * activity * 0.62;
    vec3 sliceCol0 = mix(colEmerald, colCyan, fineRay0 * 0.38);
    vec3 sliceCol1 = mix(colCyan, colViolet, 0.56 + 0.34 * smoothstep(0.35, 0.95, rays1));

    vec3 accumCol = sliceCol0 * density0 + sliceCol1 * density1;
    float accumAlpha = density0 + density1;

    float limbLift = 0.64 + 0.54 * pow(1.0 - ndv, 1.6);
    float limbFeather = smoothstep(0.02, 0.14, ndv);
    float strength = nightMask * globalVis * capFeather * limbLift * limbFeather * 0.56;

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
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const MILKY_WAY_FRAG = /* glsl */ `
  uniform mat3 uGalacticInv;

  varying vec3 vDir;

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

  float fbm2(vec3 p) {
    return noise3(p) * 0.66 + noise3(p * 2.08 + vec3(9.7, 4.3, 6.1)) * 0.34;
  }

  void main() {
    vec3 deepSpace = vec3(0.0009, 0.0021, 0.0060);
    vec3 g = normalize(uGalacticInv * normalize(vDir));
    float absGalY = abs(g.y);
    // Early-out outside the galactic halo (~70% of sky pixels skip all 3D noise for locked 60 FPS!)
    if (absGalY > 0.68) {
      gl_FragColor = vec4(deepSpace, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }

    float galLat = asin(clamp(g.y, -1.0, 1.0));

    // Whisper-subtle galactic plane dust band + broader slate-indigo outer halo
    float dCore = galLat / 0.165;
    float dHalo = galLat / 0.44;
    float dCenter = galLat / 0.105;
    float coreBand = exp(-dCore * dCore);
    float haloBand = exp(-dHalo * dHalo);
    float centerBand = exp(-dCenter * dCenter);
    float coreLon = smoothstep(-0.35, 0.92, g.x);

    float cloudA = fbm2(g * 4.2 + vec3(1.7, 0.4, 2.9));
    float cloudB = noise3(g * 9.6 - vec3(2.3, 1.1, 0.8));

    // Authentic dark galactic dust lane ("Great Rift") carving delicate depth through the band
    float dRift = (galLat + (cloudA - 0.5) * 0.095) / 0.056;
    float riftEnv = exp(-dRift * dRift);
    float riftCut = smoothstep(0.38, 0.74, cloudB) * riftEnv;

    // Calibrated in linear space to blend seamlessly with #030712 deep-space clear color
    vec3 outerVeil = vec3(0.0026, 0.0054, 0.0155) * haloBand * (0.50 + 0.50 * cloudA);
    vec3 milkyDust = mix(vec3(0.0075, 0.0120, 0.0255), vec3(0.0165, 0.0145, 0.0225), coreLon)
      * coreBand * (0.42 + 0.78 * cloudA) * (1.0 - riftCut * 0.70);
    vec3 coreWhisper = vec3(0.0155, 0.0112, 0.0085)
      * centerBand * pow(max(coreLon, 0.0), 2.1)
      * (0.55 + 0.45 * cloudB) * (1.0 - riftCut * 0.58);

    vec3 color = deepSpace + outerVeil + milkyDust + coreWhisper;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Triangular screen-space dithering eliminates 8-bit banding across ultra-subtle dark nebulae
    float d1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float d2 = fract(sin(dot(gl_FragCoord.xy + vec2(0.73, 1.37), vec2(39.346, 11.135))) * 43758.5453);
    float dither = (d1 + d2 - 1.0) / 210.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(dither), 0.0, 1.0);
  }
`;

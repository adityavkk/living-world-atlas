import * as THREE from 'three';

const MAT_POOLS = {
  globe: new Map(),
  diorama: new Map()
};

// =============================================================================
// Tactile Museum PBR Material Palette (Calibrated for Non-IBL Studio Lighting)
// Note: Keeping metalness <= 0.42 + subtle ambient lift on dark/metallic tones
// prevents murky/black surfaces in WebGL scenes without an environment cubemap!
// =============================================================================

export const MATERIAL_SPECS = {
  cedarHeart:      { color: 0x796554, roughness: 0.98, metalness: 0 },
  cedarHollow:     { color: 0x4a4139, roughness: 0.97, metalness: 0 },
  agedCedar:       { color: 0x9b8770, roughness: 0.98, metalness: 0 },
  whaleSkin:       { color: 0x43586b, roughness: 0.38, metalness: 0 },
  furSable:         { color: 0x312726, roughness: 0.96, metalness: 0 },
  furInk:           { color: 0x140f11, roughness: 0.96, metalness: 0 },
  furUmber:         { color: 0x56403a, roughness: 0.96, metalness: 0 },
  furCream:         { color: 0xebe2cb, roughness: 0.96, metalness: 0 },
  furTawny:         { color: 0xa88460, roughness: 0.96, metalness: 0 },
  furAsh:           { color: 0x8e8b84, roughness: 0.96, metalness: 0 },
  furRusset:        { color: 0xb95221, roughness: 0.96, metalness: 0 },
  furSlate:         { color: 0x565759, roughness: 0.96, metalness: 0 },
  furPearl:         { color: 0xc7c0b2, roughness: 0.96, metalness: 0 },
  furHoney:         { color: 0xcd8735, roughness: 0.96, metalness: 0 },
  crag:            { color: 0xffffff, roughness: 0.94, metalness: 0 },
  bedrock:         { color: 0xffffff, roughness: 0.91, metalness: 0 },
  scrub:           { color: 0xffffff, roughness: 0.92, metalness: 0 },
  marble:          { color: 0xf7f3eb, roughness: 0.40, metalness: 0.04 },
  marbleWarm:      { color: 0xede2cc, roughness: 0.46, metalness: 0.04 },
  whitewash:       { color: 0xfaf8f2, roughness: 0.50, metalness: 0.02 },
  operaSail:       { color: 0xfcfaf4, roughness: 0.34, metalness: 0.06, emissive: 0x262420, emissiveIntensity: 0.08 },
  operaGlass:      { color: 0x563c27, roughness: 0.24, metalness: 0.24, emissive: 0x3b2310, emissiveIntensity: 0.20 },
  archShadow:      { color: 0x2a231c, roughness: 0.92, metalness: 0.02 },
  travertine:      { color: 0xdec89f, roughness: 0.62, metalness: 0.03 },
  travertineLt:    { color: 0xead9b8, roughness: 0.56, metalness: 0.03 },
  limestone:       { color: 0xe2d8c3, roughness: 0.58, metalness: 0.03 },
  sandstone:       { color: 0xdda967, roughness: 0.68, metalness: 0.02 },
  sandLight:       { color: 0xebd093, roughness: 0.74, metalness: 0.02 },
  roseStone:       { color: 0xd07c62, roughness: 0.66, metalness: 0.04 },
  dolomitePink:    { color: 0xe6c8bc, roughness: 0.64, metalness: 0.03 },
  terracotta:      { color: 0xc96446, roughness: 0.60, metalness: 0.04 },
  terracottaDk:    { color: 0xa14a32, roughness: 0.66, metalness: 0.04 },
  ochrePlaza:      { color: 0xe3aa5c, roughness: 0.62, metalness: 0.03 },
  pastelCoral:     { color: 0xe27f6c, roughness: 0.56, metalness: 0.03 },
  pastelBlue:      { color: 0x6ea8d8, roughness: 0.54, metalness: 0.04 },
  adobe:           { color: 0xcf9962, roughness: 0.76, metalness: 0.02 },
  brick:           { color: 0xb05240, roughness: 0.68, metalness: 0.03 },
  ironDark:        { color: 0x525a66, roughness: 0.48, metalness: 0.28, emissive: 0x1a1e26, emissiveIntensity: 0.14 },
  ironBronze:      { color: 0x7e6652, roughness: 0.42, metalness: 0.30, emissive: 0x2b2016, emissiveIntensity: 0.16 },
  verdigris:       { color: 0x519e8e, roughness: 0.44, metalness: 0.18 },
  vermilion:       { color: 0xd64030, roughness: 0.40, metalness: 0.06 },
  crimson:         { color: 0xb53238, roughness: 0.46, metalness: 0.06 },
  gold:            { color: 0xefc255, roughness: 0.28, metalness: 0.38, emissive: 0x594210, emissiveIntensity: 0.18 },
  titanium:        { color: 0xc8d7e6, roughness: 0.28, metalness: 0.34, emissive: 0x232d38, emissiveIntensity: 0.12 },
  steel:           { color: 0x99aec2, roughness: 0.32, metalness: 0.32, emissive: 0x1c2530, emissiveIntensity: 0.10 },
  glassSky:        { color: 0x7bc0ea, roughness: 0.18, metalness: 0.24, emissive: 0x183d57, emissiveIntensity: 0.14 },
  cobalt:          { color: 0x2467d4, roughness: 0.36, metalness: 0.10 },
  faience:         { color: 0x249aa6, roughness: 0.46, metalness: 0.06 },
  turquoise:       { color: 0x28b6bb, roughness: 0.24, metalness: 0.12, emissive: 0x0b3a40, emissiveIntensity: 0.10 },
  oceanDeep:       { color: 0x1c7599, roughness: 0.26, metalness: 0.14, emissive: 0x092b3d, emissiveIntensity: 0.12 },
  waterFoam:       { color: 0xe6f8fd, roughness: 0.34, metalness: 0.04 },
  saltMirror:      { color: 0x9fe9f7, roughness: 0.14, metalness: 0.22, emissive: 0x2c6d7e, emissiveIntensity: 0.16 },
  saltCrust:       { color: 0xf4f9fc, roughness: 0.44, metalness: 0.03 },
  slateRoof:       { color: 0x465b72, roughness: 0.46, metalness: 0.16, emissive: 0x17212e, emissiveIntensity: 0.14 },
  slateBlue:       { color: 0x4674a6, roughness: 0.40, metalness: 0.14, emissive: 0x13263d, emissiveIntensity: 0.10 },
  basalt:          { color: 0x59606c, roughness: 0.78, metalness: 0.06, emissive: 0x1a1e26, emissiveIntensity: 0.12 },
  volcanicAsh:     { color: 0x7c747a, roughness: 0.74, metalness: 0.05, emissive: 0x262024, emissiveIntensity: 0.16 },
  granite:         { color: 0x858d98, roughness: 0.72, metalness: 0.05 },
  graniteLt:       { color: 0xadb4be, roughness: 0.66, metalness: 0.04 },
  snow:            { color: 0xf4f8fd, roughness: 0.46, metalness: 0.04 },
  iceBlue:         { color: 0x9edcf8, roughness: 0.24, metalness: 0.14, emissive: 0x1d4b66, emissiveIntensity: 0.12 },
  glacierDeep:     { color: 0x56b2e0, roughness: 0.22, metalness: 0.14, emissive: 0x154766, emissiveIntensity: 0.14 },
  emerald:         { color: 0x3c845c, roughness: 0.68, metalness: 0.02 },
  emeraldLt:       { color: 0x70a658, roughness: 0.66, metalness: 0.02 },
  forestDark:      { color: 0x205d43, roughness: 0.72, metalness: 0.02 },
  cactusGreen:     { color: 0x45864c, roughness: 0.72, metalness: 0.02 },
  olive:           { color: 0x76914c, roughness: 0.72, metalness: 0.02 },
  savannaGrass:    { color: 0xc2a24f, roughness: 0.76, metalness: 0.02 },
  steppeGrass:     { color: 0xb6a762, roughness: 0.74, metalness: 0.02 },
  woodWarm:        { color: 0x8f5e39, roughness: 0.72, metalness: 0.02 },
  woodDark:        { color: 0x62432c, roughness: 0.76, metalness: 0.02 },
  cherryBlossom:   { color: 0xf7b5cc, roughness: 0.60, metalness: 0.02, emissive: 0x4a2232, emissiveIntensity: 0.08 },
  violetBloom:     { color: 0x9e64e8, roughness: 0.48, metalness: 0.10 },
  coralPink:       { color: 0xeb8478, roughness: 0.60, metalness: 0.02 },
  pitchTar:        { color: 0x2b323d, roughness: 0.16, metalness: 0.34, emissive: 0x111722, emissiveIntensity: 0.16 },
  cocoaHill:       { color: 0x8d5b34, roughness: 0.72, metalness: 0.02 },
  cocoaHillLt:     { color: 0xa87646, roughness: 0.70, metalness: 0.02 },
  craterScorch:    { color: 0x3b3532, roughness: 0.86, metalness: 0.04, emissive: 0x2b1208, emissiveIntensity: 0.22 },
  // Warm Museum Plinth Palette — NEVER renders near-black!
  museumBrass:     { color: 0xe5be6a, roughness: 0.30, metalness: 0.34, emissive: 0x5e4515, emissiveIntensity: 0.22 },
  plinthWall:      { color: 0x4d5e7a, roughness: 0.54, metalness: 0.12, emissive: 0x27354d, emissiveIntensity: 0.28 },
  plinthBevel:     { color: 0xdecba8, roughness: 0.50, metalness: 0.08, emissive: 0x3b311e, emissiveIntensity: 0.14 },
  plinthDark:      { color: 0x4d5e7a, roughness: 0.54, metalness: 0.12, emissive: 0x27354d, emissiveIntensity: 0.28 },
  plinthShadow:    { color: 0x3c4b64, roughness: 0.58, metalness: 0.12, emissive: 0x1e293d, emissiveIntensity: 0.22 }
};

export const NIGHT_GLOW_SPECS = {
  windowAmber: { color: 0xffe6a8, emissive: 0xffaa2b, dayEmissive: 0.24, nightEmissive: 1.85, roughness: 0.30, metalness: 0.10 },
  torchGold:   { color: 0xfff3be, emissive: 0xff991c, dayEmissive: 0.42, nightEmissive: 2.35, roughness: 0.22, metalness: 0.08 },
  lanternWarm: { color: 0xffd38a, emissive: 0xff7722, dayEmissive: 0.30, nightEmissive: 2.05, roughness: 0.28, metalness: 0.08 },
  beaconCyan:  { color: 0xcbf4ff, emissive: 0x38bdf8, dayEmissive: 0.28, nightEmissive: 1.95, roughness: 0.20, metalness: 0.20 },
  lavaEmber:   { color: 0xff8b42, emissive: 0xff4512, dayEmissive: 0.40, nightEmissive: 2.20, roughness: 0.45, metalness: 0.05 }
};

// A few shader variants share the same studio lights and shadow pass. Local
// coordinates stay fixed to the sculpture as it turns, including across the
// boundaries between adjoining stone courses.
const WATER = new Set(['turquoise', 'oceanDeep', 'saltMirror', 'glacierDeep']);
const MASONRY = new Set(['travertine', 'travertineLt', 'brick']);
const ROCK = new Set(['adobe', 'ochrePlaza', 'limestone', 'sandstone', 'roseStone', 'granite', 'graniteLt', 'basalt', 'dolomitePink',
  'volcanicAsh', 'cocoaHill', 'cocoaHillLt', 'sandLight', 'steppeGrass', 'savannaGrass']);
const LEAVES = new Set(['forestDark', 'emerald', 'emeraldLt', 'olive', 'cactusGreen', 'cherryBlossom']);
const TILE = new Set(['slateRoof', 'terracotta', 'terracottaDk', 'operaSail']);
const METAL = new Set(['gold', 'ironBronze', 'verdigris', 'museumBrass']);

// Solid noise needs no UV seams or extra texture uploads. Fade the smallest
// detail out when projected to less than one pixel on a compact stage.
const GRAIN = `
float grainHash(vec3 p) {
  p = fract(p * vec3(.1031, .1030, .0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float grain(vec3 p) {
  vec3 a = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  vec4 l = vec4(grainHash(a), grainHash(a + vec3(0,1,0)),
                grainHash(a + vec3(0,0,1)), grainHash(a + vec3(0,1,1)));
  a.x += 1.;
  vec4 r = vec4(grainHash(a), grainHash(a + vec3(0,1,0)),
                grainHash(a + vec3(0,0,1)), grainHash(a + vec3(0,1,1)));
  vec4 v = mix(l, r, f.x);
  vec2 u = mix(v.xy, v.zw, f.z);
  return mix(u.x, u.y, f.y) - .5;
}
`;

const FINISH = {
  pelage: `
    float nap=grain(p * vec3(1730., 480., 1670.));
    float fine=1.-smoothstep(.75, 2., length(fwidth(p))*1570.);
    diffuseColor.rgb *= 1.+.12*weather+.14*grit+.24*nap*fine;`,
  crag: `
    // Intersecting joint planes follow the actual rock in object space.
    // Snow reflects diffuse skylight, so leave it almost free of fractures.
    vec3 stone = p * vec3(178.,143.,201.);
    float ridge = grain(stone + 1.8*weather);
    float split = abs(grain(stone*1.77 + ridge*.65));
    float fissure = 1.-smoothstep(.014,.067+fwidth(split),split);
    float fade = 1.-smoothstep(.18,.83,length(fwidth(stone)));
    float mineral = 1.-smoothstep(.56,.84,diffuseColor.b);
    float fleck = grain(p*1354.)*(1.-smoothstep(.4,2.,length(fwidth(p))*1354.));
    diffuseColor.rgb *= 1.+.045*weather + mineral*(.23*ridge+.17*grit+fade*(.32*fleck-.24*fissure));`,
  bedrock: `
    // Inclined strata and short weathered cracks in object space.
    float ledge = dot(p, vec3(-112., 1270., 73.)) + 2.2*weather + .36*grit;
    float relief = sin(ledge) * (1. - smoothstep(.65, 3., fwidth(ledge)));
    float scree = grain(p * vec3(582.,1240.,606.)) * (1. - smoothstep(.5,1.7,length(fwidth(p))*810.));
    diffuseColor.rgb *= 1. + .125*weather + .145*grit + .065*relief + .17*scree;`,
  scrub: `
    float canopy = grain(p * 937.) * (1. - smoothstep(.5,1.6,length(fwidth(p))*937.));
    diffuseColor.rgb *= 1. + vec3(.16,.12,.085)*weather + .24*grit + .32*canopy;`,
  sandstone: `
    float course = p.y * 263.;
    float joint = 1. - smoothstep(.01,.06 + fwidth(course),abs(fract(course+.5)-.5));
    diffuseColor.rgb *= .997 + .096*weather + .046*grit - .097*joint*(1.-smoothstep(.24,.82,fwidth(course)));`,
  rock: `
    float bed = p.y * 726. + 5. * weather + 1.6 * grit;
    float bands = sin(bed) * (1. - smoothstep(1., 3., fwidth(bed)));
    diffuseColor.rgb *= .97 + .31 * weather + .29 * grit + .072 * bands;`,
  leaf: `
    diffuseColor.rgb *= .94 + vec3(.46,.32,.24) * weather + .48 * grit;`,
  marble: `
    float vein = abs(sin(p.x * 153. + p.z * 70. + p.y * 110. + weather * 3. + grit * .55));
    diffuseColor.rgb *= .99 + .095 * weather - .09 * (1. - smoothstep(.01, .29, vein));`,
  metal: `
    diffuseColor.rgb *= .98 + .13 * weather + .12 * grit;`,
  copper: `
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.048,.195,.165), .33 * smoothstep(.07,.48,weather + .42 * grit));`
};

function courses(tile) {
  return `
    vec3 n = abs(normalize(cross(dFdx(p), dFdy(p))));
    vec2 uv = vec2(n.x > n.z ? p.z : p.x, p.y) * ${tile ? 'vec2(123.,209.)' : 'vec2(58.,131.)'};
    vec2 pixel = max(fwidth(uv), vec2(.003));
    uv.x += .5 * mod(floor(uv.y), 2.);
    vec2 dist = abs(fract(uv + .5) - .5);
    vec2 joints = (1. - smoothstep(vec2(0.), pixel + .036, dist)) * (1. - smoothstep(.16,.52,pixel));
    float joint = max(joints.x, joints.y);
    float batch = grainHash(vec3(floor(uv), 1.)) - .5;
    diffuseColor.rgb *= .99 + .12 * weather + .11 * grit +
      (1. - smoothstep(.64,.98,n.y)) * (.095 * batch - .21 * joint);`;
}
FINISH.tile = courses(true);
FINISH.masonry = courses(false);

function applyStudioFinish(mat, key) {
  const finish = key.startsWith('fur') ? 'pelage' : key === 'bedrock' || key === 'scrub' || key === 'crag' ? key : key === 'sandstone' ? 'sandstone' : WATER.has(key) ? 'water' : MASONRY.has(key) ? 'masonry' :
    ROCK.has(key) ? 'rock' : LEAVES.has(key) ? 'leaf' : TILE.has(key) ? 'tile' :
    key === 'verdigris' ? 'copper' : METAL.has(key) ? 'metal' :
    key === 'marble' || key === 'marbleWarm' ? 'marble' : null;
  if (!finish) return;
  const water = finish === 'water';
  const phase = { value: 0 };
  if (water) {
    mat.roughness = 0.18;
    mat.onBeforeRender = () => { phase.value = performance.now() * 0.001; };
  }
  mat.customProgramCacheKey = () => finish;
  mat.onBeforeCompile = shader => {
    const varying = 'varying vec3 vStonePosition;\n';
    shader.vertexShader = varying + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvStonePosition = position;'
    );
    shader.fragmentShader = varying + shader.fragmentShader;
    if (water) {
      shader.uniforms.uRipplePhase = phase;
      shader.fragmentShader = 'uniform mat3 normalMatrix; uniform float uRipplePhase;\n' + shader.fragmentShader.replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        vec2 p = vStonePosition.xz;
        float crest = sin(325.0 * p.y + 2.4 * sin(p.x * 72.0 + uRipplePhase) + uRipplePhase);
        float swell = sin(128.0 * p.x - 83.0 * p.y - 1.35 * uRipplePhase);
        float chop = sin(611. * p.y - 214. * p.x + 2.6 * swell + uRipplePhase * 1.7);
        normal = normalize(normal + normalMatrix * vec3(.065 * swell, 0., .085 * crest + .045 * chop));
        float fresnel = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.53,.79,.94), .46 * fresnel);
        diffuseColor.rgb *= .95 + .08 * swell + .08 * crest + .055 * chop;
        diffuseColor.rgb += vec3(.12,.19,.23) * smoothstep(1.72, 2., chop + crest) * (.28 + fresnel);`
      );
    } else {
      shader.fragmentShader = GRAIN + shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 p = vStonePosition;
        float weather = grain(p * vec3(64., 96., 68.));
        float grit = grain(p * 380.) * (1. - smoothstep(.65, 1.7, length(fwidth(p)) * 380.));
        ${FINISH[finish]}`
      );
    }
  };
}

export function getMat(poolName, matKey) {
  const pool = MAT_POOLS[poolName];
  let mat = pool.get(matKey);
  if (!mat) {
    const spec = MATERIAL_SPECS[matKey] || MATERIAL_SPECS.limestone;
    const opts = {
      color: spec.color,
      roughness: spec.roughness,
      metalness: spec.metalness,
      flatShading: spec.flatShading ?? false
    };
    if (spec.emissive !== undefined) {
      opts.emissive = spec.emissive;
      opts.emissiveIntensity = spec.emissiveIntensity ?? 0.12;
    }
    mat = new THREE.MeshStandardMaterial(opts);
    mat.name = matKey;
    if (poolName === 'diorama') {
      // Unbatched sculpture and plinth geometry use the neutral default.
      mat.vertexColors = true;
      mat.defaultAttributeValues = { color: [1, 1, 1] };
      applyStudioFinish(mat, matKey);
    }
    mat.userData.sharedAsset = true;
    pool.set(matKey, mat);
  }
  return mat;
}

export function createNightMat(kind, nightList) {
  const spec = NIGHT_GLOW_SPECS[kind] || NIGHT_GLOW_SPECS.windowAmber;
  const mat = new THREE.MeshStandardMaterial({
    color: spec.color,
    emissive: spec.emissive,
    emissiveIntensity: spec.dayEmissive,
    roughness: spec.roughness,
    metalness: spec.metalness
  });
  mat.userData.sharedAsset = false;
  mat.name = kind;
  mat.userData.isNightGlow = true;
  mat.userData.dayEmissive = spec.dayEmissive;
  mat.userData.nightEmissive = spec.nightEmissive;
  nightList.push(mat);
  return mat;
}

export function resolveMaterial(ctx, matKey) {
  if (NIGHT_GLOW_SPECS[matKey]) {
    if (!ctx.nightCache[matKey]) {
      ctx.nightCache[matKey] = createNightMat(matKey, ctx.nightMaterials);
    }
    return { mat: ctx.nightCache[matKey], isNight: true };
  }
  return { mat: getMat(ctx.pool, ctx.palette?.[matKey] || matKey), isNight: false };
}

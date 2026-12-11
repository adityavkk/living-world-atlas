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
  verdigris:       { color: 0x56b5a3, roughness: 0.44, metalness: 0.18 },
  vermilion:       { color: 0xd64030, roughness: 0.40, metalness: 0.06 },
  crimson:         { color: 0xb53238, roughness: 0.46, metalness: 0.06 },
  gold:            { color: 0xefc255, roughness: 0.28, metalness: 0.38, emissive: 0x594210, emissiveIntensity: 0.18 },
  titanium:        { color: 0xc8d7e6, roughness: 0.28, metalness: 0.34, emissive: 0x232d38, emissiveIntensity: 0.12 },
  steel:           { color: 0x99aec2, roughness: 0.32, metalness: 0.32, emissive: 0x1c2530, emissiveIntensity: 0.10 },
  glassSky:        { color: 0x7bc0ea, roughness: 0.18, metalness: 0.24, emissive: 0x183d57, emissiveIntensity: 0.14 },
  cobalt:          { color: 0x2467d4, roughness: 0.36, metalness: 0.10 },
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
  emerald:         { color: 0x33965e, roughness: 0.68, metalness: 0.02 },
  emeraldLt:       { color: 0x52b56e, roughness: 0.66, metalness: 0.02 },
  forestDark:      { color: 0x266e49, roughness: 0.72, metalness: 0.02 },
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
  return { mat: getMat(ctx.pool, matKey), isNight: false };
}

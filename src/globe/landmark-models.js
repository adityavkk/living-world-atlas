import * as THREE from 'three';

// =============================================================================
// Living World Atlas — v19 Masterpiece 3D Landmark & Museum Biome Plinth System
// Barefoot World Atlas × Apple Maps Detailed City Experience
//
// Features:
//  - 64 Bespoke Iconic 3D Architectural & Natural Miniatures (Tier A, 0 dead code!)
//    • Dual-LOD sculpting: 'diorama' (~1,000–3,200 tris museum sculpture)
//      vs 'globe' (~220–680 tris crisp low-poly miniature)
//  - 28 Culturally- & Geographically-Accurate Procedural Archetypes (Tier B)
//    covering all 988/988 landmarks across 197 nations with ZERO contradictions
//  - 24 WORLD_ANCHOR_LANDMARKS for ambient oblique-zoom world monument reveal
//  - Warm Lit Museum Biome Plinths (radius 0.205, brushed brass & travertine-slate)
//  - Zero-leak pooled geometries & materials (userData.sharedAsset = true)
//  - Per-instance Moonlit Night Glow materials (nightMaterials[])
// =============================================================================

const TWO_PI = Math.PI * 2;
const HALF_PI = Math.PI * 0.5;
const DEG2RAD = Math.PI / 180;

// Separate geometry & static material caches per renderer context ('globe' vs 'diorama')
// so a diorama turntable unmount can never interfere with the main globe WebGL context.
const GEO_POOLS = {
  globe: new Map(),
  diorama: new Map()
};

const MAT_POOLS = {
  globe: new Map(),
  diorama: new Map()
};

// Cached exact { topY, radius } metadata per detail+modelId(+biome) at scale=1
const MODEL_METRICS_CACHE = new Map();

// =============================================================================
// Top 24 World Anchor Landmarks (verbatim coordinates & names from countries.json)
// Consumed by oblique globe rendering so iconic wonders emerge on zoom!
// =============================================================================

export const WORLD_ANCHOR_LANDMARKS = [
  { iso2: 'FR', lat: 48.86, lon: 2.29,   name: 'Eiffel Tower & Banks of the Seine (Paris)',                kind: 'city',     modelId: 'eiffel_tower' },
  { iso2: 'IT', lat: 41.89, lon: 12.49,  name: 'Colosseum & Roman Forum',                                  kind: 'heritage', modelId: 'colosseum' },
  { iso2: 'GB', lat: 51.18, lon: -1.83,  name: 'Stonehenge Megalithic Circle',                             kind: 'heritage', modelId: 'stonehenge' },
  { iso2: 'ES', lat: 41.40, lon: 2.17,   name: 'Basílica de la Sagrada Família (Barcelona)',               kind: 'heritage', modelId: 'sagrada_familia' },
  { iso2: 'GR', lat: 37.97, lon: 23.73,  name: 'The Acropolis & Parthenon of Athens',                      kind: 'heritage', modelId: 'parthenon' },
  { iso2: 'DE', lat: 47.56, lon: 10.75,  name: 'Neuschwanstein Castle (Bavarian Alps)',                    kind: 'heritage', modelId: 'neuschwanstein' },
  { iso2: 'RU', lat: 55.75, lon: 37.62,  name: 'Moscow Kremlin & Saint Basil’s Cathedral',                 kind: 'heritage', modelId: 'st_basils' },
  { iso2: 'TR', lat: 41.04, lon: 28.92,  name: 'Historic Istanbul, Hagia Sophia & Bosporus',               kind: 'city',     modelId: 'hagia_sophia' },
  { iso2: 'EG', lat: 29.98, lon: 31.13,  name: 'Great Pyramids of Giza',                                   kind: 'heritage', modelId: 'giza_pyramids' },
  { iso2: 'JO', lat: 30.33, lon: 35.44,  name: 'Petra Archaeological City',                                kind: 'heritage', modelId: 'petra_treasury' },
  { iso2: 'AE', lat: 25.20, lon: 55.27,  name: 'Burj Khalifa & Al Fahidi Wind-Tower Quarter, Dubai',       kind: 'city',     modelId: 'burj_khalifa' },
  { iso2: 'IN', lat: 27.18, lon: 78.04,  name: 'Taj Mahal & Agra Fort',                                    kind: 'heritage', modelId: 'taj_mahal' },
  { iso2: 'CN', lat: 40.43, lon: 116.56, name: 'Great Wall at Mutianyu & Forbidden City',                  kind: 'heritage', modelId: 'great_wall' },
  { iso2: 'JP', lat: 35.33, lon: 138.73, name: 'Mount Fuji & Fuji Five Lakes',                             kind: 'natural',  modelId: 'mount_fuji' },
  { iso2: 'KH', lat: 13.41, lon: 103.87, name: 'Angkor Wat & Angkor Thom',                                 kind: 'heritage', modelId: 'angkor_wat' },
  { iso2: 'SG', lat: 1.28,  lon: 103.86, name: 'Gardens by the Bay & Marina Waterfront',                   kind: 'city',     modelId: 'marina_bay_sands' },
  { iso2: 'MY', lat: 3.16,  lon: 101.71, name: 'Kuala Lumpur Petronas Towers & Batu Caves',                kind: 'city',     modelId: 'petronas_towers' },
  { iso2: 'AU', lat: -33.86, lon: 151.22, name: 'Sydney Opera House',                                      kind: 'heritage', modelId: 'sydney_opera' },
  { iso2: 'US', lat: 40.69, lon: -74.04, name: 'Statue of Liberty, New York Harbor',                       kind: 'heritage', modelId: 'statue_liberty' },
  { iso2: 'US', lat: 37.82, lon: -122.48, name: 'Golden Gate Bridge & Redwood Coast',                      kind: 'culture',  modelId: 'golden_gate' },
  { iso2: 'MX', lat: 20.68, lon: -88.57, name: 'Chichén Itzá (Temple of Kukulcán)',                        kind: 'heritage', modelId: 'chichen_itza' },
  { iso2: 'PE', lat: -13.16, lon: -72.54, name: 'Historic Sanctuary of Machu Picchu',                      kind: 'heritage', modelId: 'machu_picchu' },
  { iso2: 'BR', lat: -22.95, lon: -43.21, name: 'Christ the Redeemer & Sugarloaf, Rio de Janeiro',         kind: 'heritage', modelId: 'christ_redeemer' },
  { iso2: 'TZ', lat: -3.07, lon: 37.35,  name: 'Mount Kilimanjaro',                                        kind: 'natural',  modelId: 'kilimanjaro' }
];

// =============================================================================
// Tactile Museum PBR Material Palette (Calibrated for Non-IBL Studio Lighting)
// Note: Keeping metalness <= 0.42 + subtle ambient lift on dark/metallic tones
// prevents murky/black surfaces in WebGL scenes without an environment cubemap!
// =============================================================================

const MATERIAL_SPECS = {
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

const NIGHT_GLOW_SPECS = {
  windowAmber: { color: 0xffe6a8, emissive: 0xffaa2b, dayEmissive: 0.24, nightEmissive: 1.85, roughness: 0.30, metalness: 0.10 },
  torchGold:   { color: 0xfff3be, emissive: 0xff991c, dayEmissive: 0.42, nightEmissive: 2.35, roughness: 0.22, metalness: 0.08 },
  lanternWarm: { color: 0xffd38a, emissive: 0xff7722, dayEmissive: 0.30, nightEmissive: 2.05, roughness: 0.28, metalness: 0.08 },
  beaconCyan:  { color: 0xcbf4ff, emissive: 0x38bdf8, dayEmissive: 0.28, nightEmissive: 1.95, roughness: 0.20, metalness: 0.20 },
  lavaEmber:   { color: 0xff8b42, emissive: 0xff4512, dayEmissive: 0.40, nightEmissive: 2.20, roughness: 0.45, metalness: 0.05 }
};

function getPoolName(detail) {
  return detail === 'diorama' ? 'diorama' : 'globe';
}

function getGeo(poolName, key, factory) {
  const pool = GEO_POOLS[poolName];
  let geo = pool.get(key);
  if (!geo) {
    geo = factory();
    geo.computeBoundingBox();
    geo.userData.sharedAsset = true;
    pool.set(key, geo);
  }
  return geo;
}

function getMat(poolName, matKey) {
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

function createNightMat(kind, nightList) {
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

// =============================================================================
// Sculpting Primitive Helpers (Seated Cleanly, Cached & Pooled, Dual-LOD Ready)
// =============================================================================

function q(n) {
  return Math.round(n * 10000);
}

function makeCtx(poolName, detail) {
  return {
    group: new THREE.Group(),
    pool: poolName,
    detail: detail || poolName,
    hi: (detail || poolName) === 'diorama',
    nightMaterials: [],
    nightCache: Object.create(null)
  };
}

function resolveMaterial(ctx, matKey) {
  if (NIGHT_GLOW_SPECS[matKey]) {
    if (!ctx.nightCache[matKey]) {
      ctx.nightCache[matKey] = createNightMat(matKey, ctx.nightMaterials);
    }
    return { mat: ctx.nightCache[matKey], isNight: true };
  }
  return { mat: getMat(ctx.pool, matKey), isNight: false };
}

function attachMesh(ctx, geoKey, geoFactory, matKey, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const { mat, isNight } = resolveMaterial(ctx, matKey);
  let geo;
  if (isNight && ctx.pool === 'diorama') {
    geo = geoFactory();
    geo.computeBoundingBox();
    geo.userData.sharedAsset = false;
  } else {
    geo = getGeo(ctx.pool, geoKey, geoFactory);
  }
  const mesh = new THREE.Mesh(geo, mat);
  if (x || y || z) mesh.position.set(x, y, z);
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
  if (sx !== 1 || sy !== 1 || sz !== 1) mesh.scale.set(sx, sy, sz);
  mesh.userData.sharedAsset = !isNight;
  if (isNight && ctx.pool !== 'diorama') {
    mesh.userData.sharedGeo = true;
  }
  ctx.group.add(mesh);
  return mesh;
}

/** Box seated at yBottom (extends yBottom .. yBottom + h) */
function addBox(ctx, w, h, d, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const key = `box_${q(w)}_${q(h)}_${q(d)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.BoxGeometry(w, h, d);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Cylinder seated at yBottom (extends yBottom .. yBottom + h) */
function addCyl(ctx, rTop, rBot, h, segs, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0, openEnded = false) {
  const key = `cyl_${q(rTop)}_${q(rBot)}_${q(h)}_${segs}_${openEnded ? 1 : 0}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, openEnded);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Cone seated at yBottom (extends yBottom .. yBottom + h) */
function addCone(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const key = `cone_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.ConeGeometry(r, h, segs, 1);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Square pyramid seated at yBottom (aligned with X/Z axes) */
function addPyramid(ctx, halfWidth, h, matKey, x = 0, yBottom = 0, z = 0, ry = 0) {
  const r = halfWidth * Math.SQRT2;
  return addCone(ctx, r, h, 4, matKey, x, yBottom, z, 0, Math.PI * 0.25 + ry, 0);
}

/** Hemisphere dome seated at yBottom (radius r, vertical height r * hScale) */
function addDome(ctx, r, hScale, segsW, segsH, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `dome_${q(r)}_${q(hScale)}_${segsW}_${segsH}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.SphereGeometry(r, segsW, segsH, 0, TWO_PI, 0, HALF_PI);
      if (hScale !== 1) g.scale(1, hScale, 1);
      return g;
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Lathe onion dome seated at yBottom (width radius r, total height h) */
function addOnionDome(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `onion_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 0.64, 0),
        new THREE.Vector2(r * 0.94, h * 0.18),
        new THREE.Vector2(r * 1.02, h * 0.38),
        new THREE.Vector2(r * 0.90, h * 0.56),
        new THREE.Vector2(r * 0.62, h * 0.74),
        new THREE.Vector2(r * 0.24, h * 0.89),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Lathe Southeast-Asian bell stupa seated at yBottom */
function addStupaBell(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `stupa_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 1.00, 0),
        new THREE.Vector2(r * 0.88, h * 0.14),
        new THREE.Vector2(r * 0.74, h * 0.34),
        new THREE.Vector2(r * 0.56, h * 0.52),
        new THREE.Vector2(r * 0.26, h * 0.70),
        new THREE.Vector2(r * 0.14, h * 0.86),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Khmer lotus-bud prang tower seated at yBottom */
function addLotusTower(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `lotus_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 1.00, 0),
        new THREE.Vector2(r * 0.88, h * 0.20),
        new THREE.Vector2(r * 0.94, h * 0.34),
        new THREE.Vector2(r * 0.72, h * 0.54),
        new THREE.Vector2(r * 0.56, h * 0.72),
        new THREE.Vector2(r * 0.28, h * 0.88),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Concave-sloped volcanic stratocone seated at yBottom */
function addVolcanoCone(ctx, rBot, rTop, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `volc_${q(rBot)}_${q(rTop)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(rBot, 0),
        new THREE.Vector2(rBot * 0.74 + rTop * 0.26, h * 0.20),
        new THREE.Vector2(rBot * 0.50 + rTop * 0.50, h * 0.46),
        new THREE.Vector2(rBot * 0.28 + rTop * 0.72, h * 0.72),
        new THREE.Vector2(rBot * 0.11 + rTop * 0.89, h * 0.90),
        new THREE.Vector2(rTop, h),
        new THREE.Vector2(Math.max(0.001, rTop * 0.58), h * 0.93)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Centered sphere / ellipsoid */
function addSphere(ctx, r, segsW, segsH, matKey, x = 0, yCenter = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const key = `sph_${q(r)}_${segsW}_${segsH}`;
  return attachMesh(
    ctx,
    key,
    () => new THREE.SphereGeometry(r, segsW, segsH),
    matKey,
    x, yCenter, z, 0, 0, 0, sx, sy, sz
  );
}

/** Torus or partial arch */
function addTorus(ctx, r, tube, rSegs, tSegs, matKey, x = 0, yCenter = 0, z = 0, rx = 0, ry = 0, rz = 0, arc = TWO_PI) {
  const key = `tor_${q(r)}_${q(tube)}_${rSegs}_${tSegs}_${q(arc)}`;
  return attachMesh(
    ctx,
    key,
    () => new THREE.TorusGeometry(r, tube, rSegs, tSegs, arc),
    matKey,
    x, yCenter, z, rx, ry, rz
  );
}

/** Faceted polyhedron (octa=8 tris, icosa=20 tris, dodeca=36 tris) */
function addPoly(ctx, shape, r, matKey, x = 0, yCenter = 0, z = 0, sx = 1, sy = 1, sz = 1, ry = 0) {
  const key = `poly_${shape}_${q(r)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      if (shape === 'octa') return new THREE.OctahedronGeometry(r, 0);
      if (shape === 'dodeca') return new THREE.DodecahedronGeometry(r, 0);
      return new THREE.IcosahedronGeometry(r, 0);
    },
    matKey,
    x, yCenter, z, 0, ry, 0, sx, sy, sz
  );
}

/**
 * Exact 3D strut beam connecting two points p0=[x,y,z] -> p1=[x,y,z] with cross-section (w, d).
 * Essential for Eiffel Tower's curved parabolic iron legs, diagonal lattice trusses, and cables!
 */
const _strutDir = new THREE.Vector3();
const _strutUp = new THREE.Vector3(0, 1, 0);
const _strutQuat = new THREE.Quaternion();

function addStrut(ctx, p0, p1, w, d, matKey) {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const dz = p1[2] - p0[2];
  const len = Math.hypot(dx, dy, dz);
  if (len < 1e-5) return null;

  const key = `strut_${q(w)}_${q(d)}`;
  const { mat, isNight } = resolveMaterial(ctx, matKey);
  const geo = isNight && ctx.pool === 'diorama'
    ? (() => { const g = new THREE.BoxGeometry(w, 1, d); g.computeBoundingBox(); g.userData.sharedAsset = false; return g; })()
    : getGeo(ctx.pool, key, () => new THREE.BoxGeometry(w, 1, d));

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set((p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, (p0[2] + p1[2]) * 0.5);
  _strutDir.set(dx / len, dy / len, dz / len);
  if (_strutDir.y < -0.9999) {
    _strutQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  } else {
    _strutQuat.setFromUnitVectors(_strutUp, _strutDir);
  }
  mesh.quaternion.copy(_strutQuat);
  mesh.scale.set(1, len, 1);
  mesh.userData.sharedAsset = !isNight;
  if (isNight && ctx.pool !== 'diorama') mesh.userData.sharedGeo = true;
  ctx.group.add(mesh);
  return mesh;
}

/**
 * Genuine 3D solid extruded arched wall bay (real open Roman, pointed Mughal, or cavern arch!).
 * Seated cleanly at y = 0, centered on X and Z.
 */
function addArchedWall(ctx, w, h, d, archW, archH, matKey, x = 0, yBottom = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1, opts = {}) {
  const pointed = Boolean(opts.pointed);
  const segs = opts.segs ?? (ctx.hi ? 7 : 4);
  const key = `archw_${q(w)}_${q(h)}_${q(d)}_${q(archW)}_${q(archH)}_${segs}_${pointed ? 1 : 0}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const hw = w * 0.5;
      const haw = Math.min(archW * 0.5, hw - 0.0012);
      const ah = Math.min(archH, h - 0.0015);
      const springY = Math.max(0.001, ah - (pointed ? haw * 1.15 : haw));

      const shape = new THREE.Shape();
      shape.moveTo(-hw, 0);
      shape.lineTo(-haw, 0);
      shape.lineTo(-haw, springY);

      if (pointed) {
        // Pointed Mughal / Gothic arch curve
        shape.quadraticCurveTo(-haw * 0.86, ah * 0.86, 0, ah);
        shape.quadraticCurveTo(haw * 0.86, ah * 0.86, haw, springY);
      } else {
        // True semicircular / elliptical Roman arch
        const ryArch = Math.max(0.001, ah - springY);
        for (let i = 1; i <= segs; i++) {
          const a = Math.PI - (i / segs) * Math.PI;
          shape.lineTo(Math.cos(a) * haw, springY + Math.sin(a) * ryArch);
        }
      }

      shape.lineTo(haw, 0);
      shape.lineTo(hw, 0);
      shape.lineTo(hw, h);
      shape.lineTo(-hw, h);
      shape.closePath();

      const g = new THREE.ExtrudeGeometry(shape, {
        depth: d,
        bevelEnabled: false,
        curveSegments: segs
      });
      g.translate(0, 0, -d * 0.5);
      g.computeVertexNormals();
      return g;
    },
    matKey,
    x, yBottom, z, 0, ry, 0, sx, sy, sz
  );
}

/**
 * Genuine sculpted double-walled leaning ribbed Sydney Opera House sail shell!
 * Sweeps organically from back podium hinge up-and-forward into a pointed overhanging Gothic sail apex
 * (NEVER a vertical rocket/cone!). Includes solid ceramic shell thickness + subtle surface rib creases.
 */
function buildOperaSailGeometry(width, length, height, uSegs, vSegs) {
  const thickness = Math.max(0.0038, width * 0.065);
  const cols = vSegs + 1;
  const rows = uSegs + 1;

  function evalShell(u, v, inset) {
    const av = Math.abs(v);
    const wEff = Math.max(0.004, width - inset * 2.0);
    const hEff = Math.max(0.004, height - inset * 1.35);
    const lEff = length;

    // Sweeping back-to-front spine curve (leaning ~34 deg forward into pointed apex!)
    const sy = hEff * Math.sin(u * HALF_PI * 1.04);
    const sz = lEff * (-0.42 + 0.98 * Math.pow(u, 0.86)) - inset * 0.35;

    // Ground perimeter curve on podium (y = 0)
    const bx = wEff * 0.5 * Math.sin(u * HALF_PI * 1.06);
    const bz = lEff * (-0.42 + 0.52 * u) - inset * 0.15;

    // Vaulted Gothic-arch cross section across v in [-1, 1]
    const yProf = Math.pow(Math.cos(av * HALF_PI), 0.82);
    const xProf = Math.pow(Math.sin(av * HALF_PI), 0.88);
    // Subtle ceramic tile rib fluting on outer shell
    const rib = inset === 0 ? (1 + 0.015 * Math.sin(u * Math.PI * 5.0) * (1 - av * 0.5)) : 1;

    const x = Math.sign(v) * bx * xProf * rib;
    const y = sy * yProf * rib;
    const zBlend = av * av * 0.90;
    const z = sz * (1 - zBlend) + bz * zBlend;
    return [x, y, z];
  }

  const positions = [];
  const indices = [];

  // Layer 0: Outer shell (0 .. rows*cols - 1)
  for (let iu = 0; iu < rows; iu++) {
    const u = iu / uSegs;
    for (let iv = 0; iv < cols; iv++) {
      const v = -1 + (2 * iv) / vSegs;
      const p = evalShell(u, v, 0);
      positions.push(p[0], p[1], p[2]);
    }
  }

  // Layer 1: Inner shell (rows*cols .. 2*rows*cols - 1)
  const innerBase = rows * cols;
  for (let iu = 0; iu < rows; iu++) {
    const u = iu / uSegs;
    for (let iv = 0; iv < cols; iv++) {
      const v = -1 + (2 * iv) / vSegs;
      const p = evalShell(u, v, thickness);
      positions.push(p[0], p[1], p[2]);
    }
  }

  // Outer surface triangles (outward normals)
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = iu * cols + iv;
      const b = (iu + 1) * cols + iv;
      const c = (iu + 1) * cols + (iv + 1);
      const d = iu * cols + (iv + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Inner surface triangles (reversed winding so vault underside is visible & solid!)
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = innerBase + iu * cols + iv;
      const b = innerBase + (iu + 1) * cols + iv;
      const c = innerBase + (iu + 1) * cols + (iv + 1);
      const d = innerBase + iu * cols + (iv + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Front open mouth rim cap (u = 1) stitching outer & inner arches cleanly!
  const lastRow = uSegs * cols;
  for (let iv = 0; iv < vSegs; iv++) {
    const o0 = lastRow + iv;
    const o1 = lastRow + iv + 1;
    const i0 = innerBase + lastRow + iv;
    const i1 = innerBase + lastRow + iv + 1;
    indices.push(o0, o1, i0);
    indices.push(o1, i1, i0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Recessed bronze-amber curved glass mouth fitting snugly inside an Opera Sail */
function buildOperaMouthGlassGeometry(width, length, height, vSegs) {
  const positions = [];
  const indices = [];
  const inset = Math.max(0.0042, width * 0.075);
  const wEff = Math.max(0.004, width - inset * 2.0) * 0.94;
  const hEff = Math.max(0.004, height - inset * 1.35) * 0.90;
  const zApex = length * 0.36;
  const zBase = length * 0.04;

  // Base center anchor at (0, 0, zBase)
  positions.push(0, 0, zBase);
  for (let iv = 0; iv <= vSegs; iv++) {
    const v = -1 + (2 * iv) / vSegs;
    const av = Math.abs(v);
    const x = Math.sign(v) * wEff * 0.5 * Math.pow(Math.sin(av * HALF_PI), 0.88);
    const y = hEff * Math.pow(Math.cos(av * HALF_PI), 0.82);
    const z = zApex * (1 - av * av * 0.88) + zBase * (av * av * 0.88);
    positions.push(x, y, z);
  }
  for (let iv = 1; iv <= vSegs; iv++) {
    indices.push(0, iv + 1, iv);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function addOperaSail(ctx, width, length, height, matKey, x, yBottom, z, ry = 0, withGlass = true) {
  const uSegs = ctx.hi ? 9 : 4;
  const vSegs = ctx.hi ? 10 : 4;
  const key = `opsail_${q(width)}_${q(length)}_${q(height)}_${uSegs}_${vSegs}`;
  attachMesh(
    ctx,
    key,
    () => buildOperaSailGeometry(width, length, height, uSegs, vSegs),
    matKey,
    x, yBottom, z, 0, ry, 0
  );
  if (withGlass) {
    const gKey = `opglass_${q(width)}_${q(length)}_${q(height)}_${vSegs}`;
    attachMesh(
      ctx,
      gKey,
      () => buildOperaMouthGlassGeometry(width, length, height, vSegs),
      'operaGlass',
      x, yBottom, z, 0, ry, 0
    );
  }
}

/**
 * Custom scalloped snow-mantle draping organically over a concave stratovolcano (Mount Fuji!).
 * Follows the exact volcano profile with 7 cascading snow-filled gullies reaching 42-55% down!
 */
function addScallopedFujiSnow(ctx, rBot, rTop, h, radialSegs, matKey, x, yBottom, z) {
  const key = `fujisnow_${q(rBot)}_${q(rTop)}_${q(h)}_${radialSegs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      function fujiRadiusAtNormY(t) {
        // Exact piecewise-linear profile matching addVolcanoCone so snow sits flush outside!
        const stops = [
          [0.00, 1.00],
          [0.20, 0.74],
          [0.46, 0.50],
          [0.72, 0.28],
          [0.90, 0.11],
          [1.00, 0.00]
        ];
        let k = 0;
        for (let s = 0; s < stops.length - 1; s++) {
          if (t >= stops[s][0] && t <= stops[s + 1][0]) {
            const u = (t - stops[s][0]) / (stops[s + 1][0] - stops[s][0]);
            k = stops[s][1] + (stops[s + 1][1] - stops[s][1]) * u;
            break;
          }
        }
        return rTop + (rBot - rTop) * k;
      }

      const ringSteps = 6;
      const cols = radialSegs + 1;
      const positions = [];
      const indices = [];

      for (let ir = 0; ir <= ringSteps; ir++) {
        const frac = ir / ringSteps; // 0 = undulating bottom edge, 1 = crater rim
        for (let ia = 0; ia < cols; ia++) {
          const theta = (ia / radialSegs) * TWO_PI;
          // 7 organic cascading Hokusai snow gullies draping down the top ~45% of Mount Fuji
          const snowFloorNorm = 0.50 + 0.085 * Math.sin(7 * theta) + 0.040 * Math.cos(11 * theta + 0.5);
          const t = snowFloorNorm + (1.0 - snowFloorNorm) * frac;
          const r = fujiRadiusAtNormY(t) + 0.0032;
          const y = h * t;
          positions.push(Math.cos(theta) * r, y, Math.sin(theta) * r);
        }
      }

      for (let ir = 0; ir < ringSteps; ir++) {
        for (let ia = 0; ia < radialSegs; ia++) {
          const a = ir * cols + ia;
          const b = (ir + 1) * cols + ia;
          const c = (ir + 1) * cols + (ia + 1);
          const d = ir * cols + (ia + 1);
          // Outward-facing CCW winding around (cos(theta), y, sin(theta)) -> +normal outward
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    },
    matKey,
    x, yBottom, z
  );
}

/**
 * Sculpted asymmetric multi-faceted alpine massif peak (Matterhorn / Mont-Blanc style)
 * with concave arête ridges, carved glacial couloirs, and an optional bright cascading
 * snowfield mantle draping cleanly outside the upper granite faces (guaranteed outward normals > 0!).
 */
function addAlpineMassifPeak(ctx, rBase, h, ridgeCount, twist, rockMat, snowRatio, x, yBottom, z, ry = 0) {
  const ringSteps = ctx.hi ? 6 : 4;
  const radialSegs = ridgeCount * 2;
  const cols = radialSegs + 1;

  function evalRadius(t, theta) {
    // Graceful concave Matterhorn/Mont-Blanc sweep from flared foothills to sharp summit spire
    const baseR = rBase * Math.pow(Math.max(0.0001, 1 - t), 1.28);
    // Alternating sharp arête ribs and carved concave couloirs with gentle organic twist
    const twisted = theta + twist * t;
    const arete = 1.0 + 0.19 * Math.cos(ridgeCount * twisted) + 0.07 * Math.sin((ridgeCount + 1) * twisted + 0.6);
    // Slight directional asymmetry so peak reads like sculpted rock, never a flat-sided hexagonal cone
    const asym = 1.0 + 0.09 * Math.cos(theta - 0.55) * (1 - t * 0.45);
    return Math.max(0.0006, baseR * arete * asym);
  }

  // 1. Sculpted granite massif core (guaranteed outward CCW winding: a, b, d and b, c, d)
  const rockKey = `alprock_${q(rBase)}_${q(h)}_${ridgeCount}_${q(twist)}_${ringSteps}`;
  attachMesh(
    ctx,
    rockKey,
    () => {
      const positions = [];
      const indices = [];
      for (let ir = 0; ir <= ringSteps; ir++) {
        const t = ir / ringSteps;
        const y = h * t;
        for (let ia = 0; ia < cols; ia++) {
          const theta = (ia / radialSegs) * TWO_PI;
          const r = ir === ringSteps ? 0.0006 : evalRadius(t, theta);
          // Slight graceful Matterhorn summit lean near the very apex
          const leanX = 0.008 * rBase * Math.pow(t, 2.0);
          positions.push(Math.cos(theta) * r + leanX, y, Math.sin(theta) * r);
        }
      }
      for (let ir = 0; ir < ringSteps; ir++) {
        for (let ia = 0; ia < radialSegs; ia++) {
          const a = ir * cols + ia;
          const b = (ir + 1) * cols + ia;
          const c = (ir + 1) * cols + (ia + 1);
          const d = ir * cols + (ia + 1);
          // Outward-facing CCW winding around (cos(theta), y, sin(theta)):
          // (b - a) x (d - a) = (+Y) x (-sin, 0, +cos) = (+cos, +up, +sin) > 0!
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    },
    rockMat,
    x, yBottom, z, 0, ry, 0
  );

  // 2. Cascading snowfield ridge mantle offset cleanly outside the upper rock faces
  if (snowRatio > 0) {
    const snowRings = ctx.hi ? 5 : 3;
    const snowKey = `alpsnow_${q(rBase)}_${q(h)}_${ridgeCount}_${q(twist)}_${q(snowRatio)}_${snowRings}`;
    attachMesh(
      ctx,
      snowKey,
      () => {
        const positions = [];
        const indices = [];
        for (let ir = 0; ir <= snowRings; ir++) {
          const frac = ir / snowRings;
          for (let ia = 0; ia < cols; ia++) {
            const theta = (ia / radialSegs) * TWO_PI;
            // Undulating snowline reaches deeper down glacial couloirs & rides higher on windswept ribs
            const tFloor = Math.max(
              0.16,
              Math.min(0.76, (1 - snowRatio) + 0.11 * Math.cos(ridgeCount * theta) + 0.05 * Math.sin(2 * theta))
            );
            const t = tFloor + (1.0 - tFloor) * frac;
            const r = (ir === snowRings ? 0.0012 : evalRadius(t, theta)) + 0.0036;
            const leanX = 0.008 * rBase * Math.pow(t, 2.0);
            const y = h * t + 0.0022;
            positions.push(Math.cos(theta) * r + leanX, y, Math.sin(theta) * r);
          }
        }
        for (let ir = 0; ir < snowRings; ir++) {
          for (let ia = 0; ia < radialSegs; ia++) {
            const a = ir * cols + ia;
            const b = (ir + 1) * cols + ia;
            const c = (ir + 1) * cols + (ia + 1);
            const d = ir * cols + (ia + 1);
            indices.push(a, b, d);
            indices.push(b, c, d);
          }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        return geo;
      },
      'snow',
      x, yBottom, z, 0, ry, 0
    );
  }
}

/** Pitched triangular-prism gabled roof seated at yBottom, ridge running along X */
function addGableRoof(ctx, lengthX, widthZ, height, matKey, x = 0, yBottom = 0, z = 0, ry = 0) {
  const key = `gable_${q(lengthX)}_${q(widthZ)}_${q(height)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const shape = new THREE.Shape();
      shape.moveTo(-widthZ * 0.5, 0);
      shape.lineTo(widthZ * 0.5, 0);
      shape.lineTo(0, height);
      shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, { depth: lengthX, bevelEnabled: false });
      g.translate(0, 0, -lengthX * 0.5);
      g.rotateY(HALF_PI);
      g.computeVertexNormals();
      return g;
    },
    matKey,
    x, yBottom, z, 0, ry, 0
  );
}

/** Sculpted giant cardón / saguaro cactus seated at yBottom */
function addCactus(ctx, x, yBottom, z, s = 1, ry = 0) {
  const h = 0.056 * s;
  const r = 0.0055 * s;
  addCyl(ctx, r * 0.85, r, h, 6, 'cactusGreen', x, yBottom, z);
  addSphere(ctx, r * 0.85, 5, 4, 'cactusGreen', x, yBottom + h, z);
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  // Left arm
  const ax1 = x + cos * 0.011 * s;
  const az1 = z + sin * 0.011 * s;
  addBox(ctx, 0.012 * s, 0.006 * s, 0.006 * s, 'cactusGreen', x + cos * 0.006 * s, yBottom + h * 0.45, z + sin * 0.006 * s, 0, -ry, 0);
  addCyl(ctx, r * 0.65, r * 0.72, h * 0.38, 5, 'cactusGreen', ax1, yBottom + h * 0.45, az1);
  // Right arm
  const ax2 = x - cos * 0.010 * s;
  const az2 = z - sin * 0.010 * s;
  addBox(ctx, 0.011 * s, 0.0055 * s, 0.0055 * s, 'cactusGreen', x - cos * 0.0055 * s, yBottom + h * 0.58, z - sin * 0.0055 * s, 0, -ry, 0);
  addCyl(ctx, r * 0.62, r * 0.68, h * 0.30, 5, 'cactusGreen', ax2, yBottom + h * 0.58, az2);
}

/** Reusable stylized miniature tree seated at yBottom */
function addTree(ctx, style, x, yBottom, z, s = 1) {
  if (style === 'pine') {
    addCyl(ctx, 0.004 * s, 0.005 * s, 0.018 * s, 5, 'woodDark', x, yBottom, z);
    addCone(ctx, 0.022 * s, 0.045 * s, 6, 'forestDark', x, yBottom + 0.014 * s, z);
    addCone(ctx, 0.016 * s, 0.036 * s, 6, 'emerald', x, yBottom + 0.036 * s, z);
  } else if (style === 'snowPine') {
    addCyl(ctx, 0.004 * s, 0.005 * s, 0.016 * s, 5, 'woodDark', x, yBottom, z);
    addCone(ctx, 0.021 * s, 0.042 * s, 6, 'forestDark', x, yBottom + 0.013 * s, z);
    addCone(ctx, 0.015 * s, 0.032 * s, 6, 'snow', x, yBottom + 0.035 * s, z);
  } else if (style === 'cypress') {
    addCyl(ctx, 0.003 * s, 0.004 * s, 0.014 * s, 5, 'woodDark', x, yBottom, z);
    addCone(ctx, 0.0105 * s, 0.060 * s, 6, 'forestDark', x, yBottom + 0.012 * s, z);
  } else if (style === 'sakura') {
    addCyl(ctx, 0.004 * s, 0.006 * s, 0.024 * s, 5, 'woodDark', x, yBottom, z, 0.08, 0, 0.06);
    addPoly(ctx, 'icosa', 0.021 * s, 'cherryBlossom', x - 0.002 * s, yBottom + 0.034 * s, z, 1.25, 0.80, 1.18);
    if (ctx.hi) {
      addPoly(ctx, 'icosa', 0.014 * s, 'cherryBlossom', x + 0.012 * s, yBottom + 0.028 * s, z + 0.008 * s, 1.1, 0.78, 1.1);
    }
  } else if (style === 'palm') {
    addCyl(ctx, 0.0035 * s, 0.006 * s, 0.054 * s, 5, 'woodWarm', x, yBottom, z, 0.14, 0, 0.08);
    const tx = x - 0.004 * s;
    const ty = yBottom + 0.052 * s;
    const tz = z + 0.006 * s;
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI + 0.35;
      addCone(ctx, 0.008 * s, 0.032 * s, 4, 'emeraldLt', tx + Math.cos(a) * 0.012 * s, ty, tz + Math.sin(a) * 0.012 * s, 1.15, a, 0);
    }
  } else if (style === 'acacia') {
    addCyl(ctx, 0.004 * s, 0.006 * s, 0.042 * s, 5, 'woodDark', x, yBottom, z);
    addCyl(ctx, 0.034 * s, 0.020 * s, 0.014 * s, 7, 'olive', x, yBottom + 0.038 * s, z);
  } else {
    addCyl(ctx, 0.0045 * s, 0.006 * s, 0.022 * s, 5, 'woodWarm', x, yBottom, z);
    addPoly(ctx, 'icosa', 0.022 * s, style === 'tropical' ? 'emerald' : 'emeraldLt', x, yBottom + 0.036 * s, z, 1.05, 0.92, 1.05);
  }
}

/** Crisp curved Myojin-style Torii gate seated at yBottom */
function addMiniTorii(ctx, x, yBottom, z, s = 1, ry = 0) {
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  const px = 0.023 * s;
  addCyl(ctx, 0.0042 * s, 0.0056 * s, 0.060 * s, 6, 'vermilion', x - px * cos, yBottom, z + px * sin);
  addCyl(ctx, 0.0042 * s, 0.0056 * s, 0.060 * s, 6, 'vermilion', x + px * cos, yBottom, z - px * sin);
  addBox(ctx, 0.066 * s, 0.0075 * s, 0.0095 * s, 'vermilion', x, yBottom + 0.056 * s, z, 0, ry, 0);
  addBox(ctx, 0.076 * s, 0.006 * s, 0.0115 * s, 'ironDark', x, yBottom + 0.063 * s, z, 0, ry, 0);
  addBox(ctx, 0.054 * s, 0.0055 * s, 0.0075 * s, 'vermilion', x, yBottom + 0.043 * s, z, 0, ry, 0);
  addBox(ctx, 0.008 * s, 0.012 * s, 0.009 * s, 'gold', x, yBottom + 0.046 * s, z, 0, ry, 0);
}

// =============================================================================
// TIER A — 64 BESPOKE ICONIC 3D MONUMENT BUILDERS (100% REAL DATA MATCHES!)
// Generous museum scale: footprint radius ~0.12–0.15, topY ~0.24–0.36
// (authentic broader silhouettes like Giza / Salar de Uyuni / Great Wall scale naturally!)
// =============================================================================

const BESPOKE_BUILDERS = {
  // 1. EIFFEL TOWER (FR) — True Concave Exponential Parabolic Curve + 4 Real Base Arches!
  eiffel_tower(ctx) {
    const hi = ctx.hi;
    // Champ de Mars landscaped travertine plaza + corner emerald park lawns
    addCyl(ctx, 0.132, 0.138, 0.012, hi ? 18 : 10, 'limestone', 0, 0, 0);
    addBox(ctx, 0.048, 0.006, 0.048, 'emerald', 0, 0.010, 0);

    // Exact concave parabolic half-span profile: t in [0..1] from y=0.012 to y=0.312
    const y0 = 0.012;
    const hTotal = 0.300;
    const halfSpan = (t) => 0.0075 + 0.070 * Math.pow(1 - t, 2.32);

    // 4 stone foundation piers at the corners
    const baseS = halfSpan(0);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(ctx, 0.028, 0.016, 0.028, 'travertineLt', sx * baseS, 0.010, sz * baseS);
      }
    }

    // Articulated parabolic lattice legs + horizontal & diagonal X-bracing
    const tSteps = hi
      ? [0.0, 0.11, 0.22, 0.33, 0.44, 0.56, 0.69, 0.84, 1.0]
      : [0.0, 0.22, 0.44, 0.72, 1.0];
    const signs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

    for (let i = 0; i < tSteps.length - 1; i++) {
      const tA = tSteps[i];
      const tB = tSteps[i + 1];
      const yA = y0 + hTotal * tA;
      const yB = y0 + hTotal * tB;
      const sA = halfSpan(tA);
      const sB = halfSpan(tB);
      const legW = 0.0135 * (1 - tA * 0.52);

      // 4 curved parabolic corner legs
      for (const [sx, sz] of signs) {
        addStrut(ctx, [sx * sA, yA, sz * sA], [sx * sB, yB, sz * sB], legW, legW, 'ironBronze');
      }

      // Cross-bracing lattice on all 4 faces (rich X-bracing in diorama, lean trusses on globe)
      const braceW = Math.max(0.0030, legW * 0.36);
      if (hi || i === 1 || i === 2) {
        for (let f = 0; f < 4; f++) {
          const [sx0, sz0] = signs[f];
          const [sx1, sz1] = signs[(f + 1) % 4];
          const pA0 = [sx0 * sA, yA, sz0 * sA];
          const pA1 = [sx1 * sA, yA, sz1 * sA];
          const pB0 = [sx0 * sB, yB, sz0 * sB];
          const pB1 = [sx1 * sB, yB, sz1 * sB];
          if (i >= 1) {
            addStrut(ctx, pA0, pB1, braceW, braceW, 'ironBronze');
            if (hi) {
              addStrut(ctx, pA1, pB0, braceW, braceW, 'ironBronze');
              addStrut(ctx, pB0, pB1, braceW * 1.15, braceW * 1.15, 'ironDark');
            }
          }
        }
      }
    }

    // 4 genuine semicircular wrought-iron base arches spanning between the 4 legs!
    const archR = baseS * 0.78;
    const archY = 0.018;
    const archZ = baseS * 0.84;
    const archT = hi ? 0.0055 : 0.0062;
    const archSegs = hi ? 14 : 6;
    const archRSegs = hi ? 5 : 4;
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', 0, archY, archZ, 0, 0, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', 0, archY, -archZ, 0, 0, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', archZ, archY, 0, 0, HALF_PI, 0, Math.PI);
    addTorus(ctx, archR, archT, archRSegs, archSegs, 'ironBronze', -archZ, archY, 0, 0, HALF_PI, 0, Math.PI);

    // 1st cantilevered viewing deck (y = 0.078) with railing & warm gallery glow
    const y1 = y0 + hTotal * 0.22;
    const w1 = halfSpan(0.22) * 2 + 0.020;
    addBox(ctx, w1, 0.014, w1, 'ironBronze', 0, y1 - 0.004, 0);
    addBox(ctx, w1 + 0.008, 0.005, w1 + 0.008, 'ironDark', 0, y1 + 0.008, 0);
    addBox(ctx, w1 - 0.012, 0.008, w1 - 0.012, 'windowAmber', 0, y1 + 0.001, 0);

    // 2nd cantilevered viewing deck (y = 0.144) with balcony & warm glow
    const y2 = y0 + hTotal * 0.44;
    const w2 = halfSpan(0.44) * 2 + 0.018;
    addBox(ctx, w2, 0.012, w2, 'ironBronze', 0, y2 - 0.004, 0);
    addBox(ctx, w2 + 0.006, 0.0045, w2 + 0.006, 'ironDark', 0, y2 + 0.007, 0);
    addBox(ctx, w2 - 0.010, 0.007, w2 - 0.010, 'windowAmber', 0, y2 + 0.001, 0);

    // 3rd summit observation gallery, cupola lantern & broadcast spire (topY ~ 0.358)
    const y3 = y0 + hTotal;
    addBox(ctx, 0.024, 0.012, 0.024, 'ironBronze', 0, y3 - 0.004, 0);
    addCyl(ctx, 0.010, 0.012, 0.016, hi ? 10 : 6, 'windowAmber', 0, y3 + 0.008, 0);
    addDome(ctx, 0.010, 1.0, hi ? 10 : 6, 5, 'gold', 0, y3 + 0.024, 0);
    addCone(ctx, 0.0038, 0.028, 6, 'titanium', 0, y3 + 0.032, 0);
    addSphere(ctx, 0.007, 6, 5, 'torchGold', 0, y3 + 0.022, 0);

    // Tiny Champ de Mars warm perimeter lanterns in diorama
    if (hi) {
      for (const [lx, lz] of [[-0.095, 0.075], [0.095, 0.075], [-0.095, -0.075], [0.095, -0.075]]) {
        addCyl(ctx, 0.002, 0.003, 0.018, 5, 'ironDark', lx, 0.012, lz);
        addSphere(ctx, 0.004, 5, 4, 'lanternWarm', lx, 0.031, lz);
      }
    }
  },

  // 2. ROMAN COLOSSEUM (IT) — Elliptical 3+1 Tiered Real Open Arched Bays, Stepped Ruin & Cavea!
  colosseum(ctx) {
    const hi = ctx.hi;
    const rx = 0.132;
    const rz = 0.108;
    const count = hi ? 20 : 10;
    const avgPerim = TWO_PI * Math.sqrt((rx * rx + rz * rz) * 0.5);
    const baseBayW = (avgPerim / count) * 1.07;

    // Travertine elliptical Piazza del Colosseo podium
    const baseDisc = addCyl(ctx, 0.140, 0.146, 0.014, hi ? 24 : 12, 'limestone', 0, 0, 0);
    baseDisc.scale.set(1.04, 1, 0.88);

    // Recessed elliptical sandy arena floor + central hypogeum masonry chambers
    const arena = addCyl(ctx, 0.078, 0.080, 0.010, hi ? 20 : 10, 'sandLight', 0, 0.012, 0);
    arena.scale.set(1.05, 1, 0.84);
    if (hi) {
      addBox(ctx, 0.090, 0.006, 0.006, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.006, 0.006, 0.064, 'travertine', 0, 0.020, 0);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020,  0.020);
      addBox(ctx, 0.066, 0.005, 0.005, 'travertine', 0, 0.020, -0.020);
    }

    // Concentric stepped inner cavea seating rings (visible inside the open bowl!)
    const caveaSteps = hi ? 4 : 2;
    for (let s = 0; s < caveaSteps; s++) {
      const rOuter = 0.090 + s * 0.0095;
      const hStep = 0.030 + s * 0.030;
      const ring = addCyl(ctx, rOuter, rOuter - 0.008, hStep, hi ? 20 : 10, s % 2 === 0 ? 'travertine' : 'marbleWarm', 0, 0.014, 0, 0, 0, 0, true);
      ring.scale.set(1.06, 1, 0.86);
    }

    // Recessed dark vaulted inner ambulatory drum (creates deep dark arch silhouettes!)
    const darkCore = addCyl(ctx, 0.118, 0.120, 0.138, hi ? 20 : 10, 'archShadow', 0, 0.014, 0, 0, 0, 0, true);
    darkCore.scale.set(1.05, 1, 0.86);

    // Warm golden inner Roman night-glow galleries visible right THROUGH the real open arches!
    const glow1 = addCyl(ctx, 0.115, 0.115, 0.022, hi ? 18 : 10, 'windowAmber', 0, 0.026, 0, 0, 0, 0, true);
    glow1.scale.set(1.05, 1, 0.86);
    const glow2 = addCyl(ctx, 0.114, 0.114, 0.020, hi ? 18 : 10, 'windowAmber', 0, 0.080, 0, 0, 0, 0, true);
    glow2.scale.set(1.05, 1, 0.86);

    // Build 3 stacked arched colonnade tiers + taller northern 4th-tier attic wall with stepped ruin!
    const tierH = hi ? 0.052 : 0.072;
    const bayDepth = 0.014;
    const archCurveSegs = hi ? 4 : 3;

    for (let i = 0; i < count; i++) {
      const theta = (i / count) * TWO_PI;
      const px = rx * Math.cos(theta);
      const pz = rz * Math.sin(theta);
      const nx = rz * Math.cos(theta);
      const nz = rx * Math.sin(theta);
      const ry = Math.atan2(nx, nz);
      const localChord = Math.hypot(rx * Math.sin(theta), rz * Math.cos(theta)) * (TWO_PI / count) * 1.06;
      const sx = localChord / baseBayW;

      const northness = -Math.sin(theta + 0.35);
      const maxTiers = hi
        ? (northness > 0.16 ? 4 : (northness > -0.18 ? 3 : 2))
        : (northness > 0.12 ? 3 : 2);

      const openTiers = hi ? Math.min(3, maxTiers) : Math.min(2, maxTiers);
      for (let t = 0; t < openTiers; t++) {
        const yB = 0.014 + t * tierH;
        const matKey = t === 0 ? 'travertine' : (t === 1 ? 'travertineLt' : 'travertine');
        addArchedWall(
          ctx,
          baseBayW,
          tierH - 0.004,
          bayDepth,
          baseBayW * 0.62,
          (tierH - 0.004) * 0.76,
          matKey,
          px, yB, pz,
          ry,
          sx, 1, 1,
          { segs: archCurveSegs }
        );
      }

      // Taller surviving Northern Attic Wall with pilaster bays & square windows!
      if (maxTiers === (hi ? 4 : 3)) {
        const yAttic = 0.014 + openTiers * tierH;
        const atticMesh = addBox(ctx, baseBayW, tierH * 0.96, bayDepth * 0.92, 'travertineLt', px, yAttic, pz, 0, ry, 0);
        atticMesh.scale.set(sx, 1, 1);
        if (hi && i % 2 === 0) {
          addBox(ctx, baseBayW * 0.34, tierH * 0.34, bayDepth + 0.003, 'archShadow', px, yAttic + tierH * 0.28, pz, 0, ry, 0);
        }
      }
    }

    // Crisp travertine cornice belt courses separating the tiers!
    const cornices = hi
      ? [
          { y: 0.064, full: true },
          { y: 0.116, full: true },
          { y: 0.168, full: false, start: -Math.PI * 0.96, arc: Math.PI * 1.24 },
          { y: 0.219, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ]
      : [
          { y: 0.084, full: true },
          { y: 0.156, full: true },
          { y: 0.226, full: false, start: -Math.PI * 0.88, arc: Math.PI * 1.06 }
        ];
    for (const c of cornices) {
      const ring = addTorus(
        ctx,
        1.0,
        0.0048,
        hi ? 5 : 3,
        hi ? 24 : 12,
        'marbleWarm',
        0, c.y, 0,
        HALF_PI, 0, c.full ? 0 : c.start,
        c.full ? TWO_PI : c.arc
      );
      ring.scale.set(rx + 0.004, rz + 0.004, 1);
    }
  },

  // 3. SYDNEY OPERA HOUSE (AU) — Sculpted Leaning Ribbed White Ceramic Sails + Bronze Glass Mouths!
  sydney_opera(ctx) {
    const hi = ctx.hi;
    // Shimmering turquoise-blue Sydney Harbour water rim + subtle foam wave arc
    addCyl(ctx, 0.146, 0.152, 0.010, hi ? 24 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.132, 0.003, 4, hi ? 20 : 10, 'waterFoam', 0, 0.011, 0, HALF_PI, 0, 0.2, Math.PI * 1.35);

    // Broad sculpted Bennelong Point stepped granite podium jutting into the harbour
    addBox(ctx, 0.236, 0.022, 0.148, 'travertine', 0, 0.008, 0.004);
    addBox(ctx, 0.182, 0.010, 0.126, 'travertineLt', -0.014, 0.028, 0.002);
    // Grand monumental forecourt entrance steps on right (+X)
    addBox(ctx, 0.032, 0.016, 0.104, 'marbleWarm', 0.106, 0.012, 0.002);
    addBox(ctx, 0.018, 0.008, 0.100, 'limestone', 0.120, 0.010, 0.002);

    const podiumY = 0.036;

    // CLUSTER 1: Concert Hall (back-left row, interlocking cascading sails leaning left/-X + back opposing sail!)
    addOperaSail(ctx, 0.068, 0.098, 0.138, 'operaSail', -0.048, podiumY, -0.026, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.078, 0.118, 0.172, 'operaSail', -0.012, podiumY, -0.026, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.060, 0.088, 0.118, 'marble',   0.024, podiumY, -0.026, -HALF_PI + 0.08, true);
    }
    // Opposing rear Concert Hall entry sail leaning opposite (+X)!
    addOperaSail(ctx, 0.056, 0.080, 0.106, 'operaSail',  0.044, podiumY, -0.026,  HALF_PI - 0.08, true);

    // CLUSTER 2: Joan Sutherland Theatre (front-right parallel row, slightly lower graceful nested trio!)
    addOperaSail(ctx, 0.056, 0.084, 0.114, 'operaSail', -0.042, podiumY,  0.034, -HALF_PI + 0.08, true);
    addOperaSail(ctx, 0.064, 0.096, 0.138, 'operaSail', -0.008, podiumY,  0.034, -HALF_PI + 0.08, true);
    if (hi) {
      addOperaSail(ctx, 0.046, 0.070, 0.090, 'marble',   0.028, podiumY,  0.034,  HALF_PI - 0.08, true);
      addOperaSail(ctx, 0.038, 0.054, 0.068, 'operaSail', 0.078, podiumY - 0.006, 0.024, -HALF_PI + 0.25, true);
    }

    // Warm golden foyer curtain-wall uplights nestled beneath the open shell mouths!
    addBox(ctx, 0.018, 0.028, 0.038, 'windowAmber', -0.074, podiumY + 0.004, -0.026);
    addBox(ctx, 0.018, 0.026, 0.034, 'windowAmber', -0.064, podiumY + 0.004,  0.034);
    addBox(ctx, 0.014, 0.020, 0.030, 'windowAmber',  0.064, podiumY + 0.004, -0.026);
  },

  // 4. GREAT PYRAMIDS OF GIZA & SPHINX (EG) — TRUE 51.8° Broad Egyptian Proportions!
  giza_pyramids(ctx) {
    const hi = ctx.hi;
    // Warm sunlit Sahara desert plateau base + subtle undulating sand dunes
    addCyl(ctx, 0.146, 0.152, 0.012, hi ? 20 : 12, 'sandLight', 0, 0, 0);
    // Slightly elevated Giza limestone bedrock ridge under Khafre & Khufu
    addBox(ctx, 0.195, 0.008, 0.130, 'sandstone', 0.006, 0.010, -0.022, 0, 0.18, 0);

    // 1. GREAT PYRAMID OF KHUFU — TRUE 51.8° slope! (halfWidth=0.086, height=0.110 -> atan(110/86)=51.98 deg!)
    const khufuX = -0.032;
    const khufuZ = -0.028;
    const khufuHW = 0.086;
    const khufuH = 0.110;
    addPyramid(ctx, khufuHW, khufuH, 'sandstone', khufuX, 0.016, khufuZ);
    // Subtle limestone masonry terrace courses in diorama + golden pyramidion apex (exact 51.8°!)
    if (hi) {
      addBox(ctx, khufuHW * 1.94, 0.006, khufuHW * 1.94, 'travertine', khufuX, 0.016, khufuZ);
    }
    addPyramid(ctx, khufuHW * 0.18, khufuH * 0.18, 'gold', khufuX, 0.016 + khufuH * 0.822, khufuZ);

    // 2. PYRAMID OF KHAFRE — Authentic 52.8° slope + iconic smooth pale Tura limestone apex mantle!
    const khafreX = 0.056;
    const khafreZ = -0.010;
    const khafreHW = 0.070;
    const khafreH = 0.092;
    addPyramid(ctx, khafreHW, khafreH, 'sandstone', khafreX, 0.018, khafreZ);
    // Smooth pale limestone upper mantle (top 27% of Khafre!)
    addPyramid(ctx, khafreHW * 0.285, khafreH * 0.285, 'marbleWarm', khafreX, 0.018 + khafreH * 0.72, khafreZ);

    // 3. PYRAMID OF MENKAURE — Foreground left (true 51.3°!)
    const menkX = -0.068;
    const menkZ = 0.058;
    addPyramid(ctx, 0.038, 0.048, 'adobe', menkX, 0.012, menkZ);

    // 4. Three iconic Queen's Pyramids aligned in a crisp row beside Menkaure!
    for (let qIdx = 0; qIdx < 3; qIdx++) {
      addPyramid(ctx, 0.012, 0.0155, 'travertine', -0.096 + qIdx * 0.025, 0.012, 0.096);
    }

    // 5. SCULPTED RECLINING GREAT SPHINX facing forward-right in sunlit foreground!
    const spX = 0.038;
    const spZ = 0.072;
    const spRot = -0.26;
    const spGroup = new THREE.Group();
    spGroup.position.set(spX, 0.012, spZ);
    spGroup.rotation.y = spRot;
    const sCtx = { ...ctx, group: spGroup };
    // Reclining lion body & sculpted haunches
    addBox(sCtx, 0.056, 0.020, 0.022, 'travertine', -0.008, 0, 0);
    addBox(sCtx, 0.022, 0.014, 0.026, 'sandstone', -0.024, 0, 0);
    // Outstretched parallel lion paws & Dream Stele between them
    addBox(sCtx, 0.032, 0.009, 0.007, 'travertineLt', 0.028, 0, -0.008);
    addBox(sCtx, 0.032, 0.009, 0.007, 'travertineLt', 0.028, 0,  0.008);
    addBox(sCtx, 0.005, 0.013, 0.008, 'roseStone',    0.024, 0.002, 0);
    // Elevated chest & royal Nemes trapezoidal headdress + serene face
    addBox(sCtx, 0.018, 0.024, 0.020, 'travertine', 0.016, 0.016, 0);
    addCyl(sCtx, 0.011, 0.017, 0.022, 4, 'sandstone', 0.016, 0.030, 0, 0, Math.PI * 0.25, 0);
    addBox(sCtx, 0.012, 0.015, 0.012, 'travertineLt', 0.022, 0.032, 0);
    // Warm desert torch / Sound & Light uplight beside the Sphinx
    addSphere(sCtx, 0.006, 6, 4, 'lanternWarm', 0.044, 0.009, 0.014);
    ctx.group.add(spGroup);
  },

  // 5. MACHU PICCHU & HUAYNA PICCHU (PE) — 6 Stepped Granite Terraces + 8 Inca Stone Temples + Jagged Crag!
  machu_picchu(ctx) {
    const hi = ctx.hi;
    // Deep emerald Urubamba Andean ridge saddle foundation
    addCyl(ctx, 0.144, 0.150, 0.016, hi ? 20 : 12, 'forestDark', 0, 0, 0);

    // 6 stepped curving Inca agricultural terraces (andenes): grey granite retaining walls + emerald grass shelves!
    const terraceCount = hi ? 6 : 4;
    for (let i = 0; i < terraceCount; i++) {
      const y = 0.014 + i * 0.015;
      const rW = 0.132 - i * 0.010;
      // Grey Inca stone retaining wall
      const wall = addCyl(ctx, rW, rW + 0.004, 0.011, hi ? 16 : 10, i % 2 === 0 ? 'granite' : 'graniteLt', 0.008, y, 0.016 - i * 0.003);
      wall.scale.set(1.06, 1, 0.88);
      // Emerald green cultivated terrace top shelf
      const shelf = addCyl(ctx, rW - 0.001, rW, 0.0045, hi ? 16 : 10, i % 2 === 0 ? 'emerald' : 'emeraldLt', 0.008, y + 0.0105, 0.016 - i * 0.003);
      shelf.scale.set(1.06, 1, 0.88);
    }

    // Central emerald Sacred Plaza saddle at top of the terraces
    const plazaY = 0.014 + terraceCount * 0.015;
    addBox(ctx, 0.118, 0.008, 0.072, 'emeraldLt', 0.008, plazaY - 0.004, 0.014);

    // Dramatic jagged multi-faceted Huayna Picchu granite-and-emerald crag rising behind!
    // Built from 5 asymmetric sculpted crag facets (NEVER one smooth party-hat cone!)
    addCone(ctx, 0.056, 0.228, 5, 'granite',    -0.036, 0.068, -0.056, 0.10, 0.40, -0.08);
    addCone(ctx, 0.048, 0.194, 5, 'emerald',    -0.016, 0.064, -0.046, 0.06, 1.15,  0.04);
    addCone(ctx, 0.042, 0.168, 5, 'basalt',     -0.062, 0.052, -0.042, 0.04, 0.85,  0.14);
    addCone(ctx, 0.038, 0.146, 5, 'forestDark',  0.022, 0.060, -0.062, -0.06, 0.50, -0.10);
    if (hi) {
      addCone(ctx, 0.030, 0.118, 4, 'graniteLt', -0.040, 0.162, -0.058, 0.05, 0.25, -0.05);
      addCone(ctx, 0.026, 0.096, 5, 'emeraldLt',  0.054, 0.052, -0.048, 0.04, 0.90, -0.12);
    }

    // 8 iconic pale-granite gabled Inca stone houses, Temple of the Sun & Intihuatana altar!
    const houses = [
      // [x, y, z, w, h, d, ry]
      [ 0.046, plazaY,  0.006, 0.034, 0.020, 0.020,  0.18],
      [ 0.048, plazaY,  0.034, 0.030, 0.018, 0.018,  0.15],
      [ 0.010, plazaY,  0.044, 0.032, 0.018, 0.019, -0.08],
      [-0.032, plazaY,  0.036, 0.030, 0.019, 0.020, -0.25],
      [-0.048, plazaY,  0.004, 0.028, 0.018, 0.018,  0.42],
      [ 0.022, plazaY, -0.016, 0.032, 0.022, 0.020, -0.12]
    ];
    const renderHouses = hi ? houses : houses.slice(0, 4);
    for (const [hx, hy, hz, w, h, d, ry] of renderHouses) {
      addBox(ctx, w, h, d, 'limestone', hx, hy, hz, 0, ry, 0);
      addGableRoof(ctx, w + 0.003, d + 0.003, 0.014, 'travertine', hx, hy + h, hz, ry);
      if (hi) {
        addBox(ctx, w * 0.34, h * 0.56, d + 0.002, 'archShadow', hx, hy + 0.002, hz, 0, ry, 0);
      }
    }

    // Curved semicircular Temple of the Sun (Torreón) on upper stone outcrop!
    addCyl(ctx, 0.018, 0.020, 0.028, hi ? 12 : 7, 'graniteLt', -0.012, plazaY, 0.006);
    addBox(ctx, 0.012, 0.014, 0.012, 'windowAmber', -0.012, plazaY + 0.006, 0.022);

    // Carved Intihuatana sacred sun-pillar altar + warm Andean ceremonial glow!
    addBox(ctx, 0.020, 0.010, 0.020, 'graniteLt', 0.014, plazaY, 0.016);
    addBox(ctx, 0.007, 0.016, 0.007, 'marbleWarm', 0.014, plazaY + 0.010, 0.016);
    addSphere(ctx, 0.0055, 6, 4, 'lanternWarm', 0.014, plazaY + 0.028, 0.016);
  },

  // 6. TAJ MAHAL (IN) — Broad Marble Terrace + Real Pointed Pishtaq Iwan + Charbagh Pool & Minarets!
  taj_mahal(ctx) {
    const hi = ctx.hi;
    // Lower Charbagh sandstone garden courtyard + turquoise reflecting pool + cypress avenues!
    addBox(ctx, 0.228, 0.010, 0.228, 'emerald', 0, 0, 0);
    addBox(ctx, 0.028, 0.005, 0.090, 'turquoise', 0, 0.008, 0.068);
    addBox(ctx, 0.036, 0.003, 0.094, 'marbleWarm', 0, 0.007, 0.068);
    if (hi) {
      for (const cz of [0.056, 0.082, 0.104]) {
        addTree(ctx, 'cypress', -0.032, 0.010, cz, 0.56);
        addTree(ctx, 'cypress',  0.032, 0.010, cz, 0.56);
      }
    }

    // Elevated white Makrana marble terrace platform with dark recessed blind-arcade niches!
    const platY = 0.010;
    const platH = 0.024;
    addBox(ctx, 0.194, platH, 0.156, 'marbleWarm', 0, platY, -0.022);
    if (hi) {
      for (const nx of [-0.072, -0.044, -0.016, 0.016, 0.044, 0.072]) {
        addBox(ctx, 0.014, 0.014, 0.004, 'archShadow', nx, platY + 0.004, 0.056);
      }
    }

    const baseY = platY + platH;
    const mausZ = -0.022;

    // Chamfered main white marble mausoleum body
    addBox(ctx, 0.108, 0.086, 0.108, 'marble', 0, baseY, mausZ);
    // Warm inner sanctuary glow core visible through the grand pointed pishtaq iwan!
    addBox(ctx, 0.042, 0.054, 0.112, 'archShadow', 0, baseY + 0.004, mausZ);
    addBox(ctx, 0.024, 0.034, 0.114, 'windowAmber', 0, baseY + 0.008, mausZ);

    // Grand vaulted front & back central PISHTAQ pointed-arch iwan frames!
    addArchedWall(ctx, 0.056, 0.098, 0.014, 0.034, 0.074, 'marble', 0, baseY, mausZ + 0.054, 0, 1, 1, 1, { pointed: true, segs: hi ? 7 : 4 });
    addArchedWall(ctx, 0.056, 0.098, 0.014, 0.034, 0.074, 'marble', 0, baseY, mausZ - 0.054, Math.PI, 1, 1, 1, { pointed: true, segs: hi ? 7 : 4 });
    if (hi) {
      // Side pishtaq iwans on left & right + flanking double-stacked dark arched side niches!
      addArchedWall(ctx, 0.054, 0.096, 0.012, 0.032, 0.070, 'marble',  0.054, baseY, mausZ,  HALF_PI, 1, 1, 1, { pointed: true, segs: 6 });
      addArchedWall(ctx, 0.054, 0.096, 0.012, 0.032, 0.070, 'marble', -0.054, baseY, mausZ, -HALF_PI, 1, 1, 1, { pointed: true, segs: 6 });
      for (const sx of [-0.040, 0.040]) {
        addBox(ctx, 0.016, 0.024, 0.006, 'archShadow', sx, baseY + 0.010, mausZ + 0.054);
        addBox(ctx, 0.016, 0.024, 0.006, 'archShadow', sx, baseY + 0.046, mausZ + 0.054);
      }
    }

    // High marble drum + iconic full bulbous Mughal onion dome + gilded lotus finial!
    const domeSegs = hi ? 16 : 8;
    addCyl(ctx, 0.038, 0.040, 0.024, domeSegs, 'marble', 0, baseY + 0.086, mausZ);
    addOnionDome(ctx, 0.048, 0.118, domeSegs, 'marble', 0, baseY + 0.108, mausZ);
    addCyl(ctx, 0.0022, 0.0042, 0.036, 5, 'gold', 0, baseY + 0.222, mausZ);
    addSphere(ctx, 0.0055, 5, 4, 'gold', 0, baseY + 0.238, mausZ);

    // 4 symmetrical roof chhatri domed pavilions around the main dome!
    const chhatriPos = hi
      ? [[-0.038, -0.038], [0.038, -0.038], [-0.038, 0.038], [0.038, 0.038]]
      : [[-0.038, 0], [0.038, 0]];
    for (const [cx, cz] of chhatriPos) {
      addCyl(ctx, 0.012, 0.013, 0.018, hi ? 6 : 5, 'marbleWarm', cx, baseY + 0.086, mausZ + cz);
      addOnionDome(ctx, 0.016, 0.034, hi ? 10 : 5, 'marble', cx, baseY + 0.102, mausZ + cz);
      if (hi) addCyl(ctx, 0.0015, 0.002, 0.010, 4, 'gold', cx, baseY + 0.135, mausZ + cz);
    }

    // 4 slender ringed marble corner minarets with cantilevered balcony rings & crowned cupolas!
    const minCorners = [[-0.084, -0.068], [0.084, -0.068], [-0.084, 0.062], [0.084, 0.062]];
    for (const [mx, mz] of minCorners) {
      addCyl(ctx, 0.0068, 0.0112, 0.144, hi ? 10 : 5, 'marble', mx, baseY, mausZ + mz);
      if (hi) {
        for (const by of [0.046, 0.092, 0.136]) {
          addCyl(ctx, 0.0128, 0.0108, 0.0055, 10, 'marbleWarm', mx, baseY + by, mausZ + mz);
        }
        addOnionDome(ctx, 0.010, 0.022, 8, 'marble', mx, baseY + 0.144, mausZ + mz);
        addCyl(ctx, 0.0015, 0.002, 0.010, 4, 'gold', mx, baseY + 0.165, mausZ + mz);
      } else {
        addCone(ctx, 0.010, 0.020, 5, 'gold', mx, baseY + 0.144, mausZ + mz);
      }
    }
  },

  // 7. MOUNT FUJI & SAKURA LAKESHORE (JP) — Concave Stratovolcano + Scalloped Snow Mantle + Sakura + Torii!
  mount_fuji(ctx) {
    const hi = ctx.hi;
    // Forested volcanic foothills & shimmering Lake Kawaguchi azure mirror pool
    addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'forestDark', 0, 0, 0);
    const lake = addCyl(ctx, 0.072, 0.074, 0.006, hi ? 18 : 10, 'oceanDeep', 0.016, 0.007, 0.066);
    lake.scale.set(1.22, 1, 0.72);
    const lakeShimmer = addCyl(ctx, 0.044, 0.044, 0.003, hi ? 14 : 8, 'turquoise', 0.014, 0.011, 0.066);
    lakeShimmer.scale.set(1.18, 1, 0.68);

    // Authentic wide graceful concave stratovolcano (rBot 0.142 -> rTop 0.026, h 0.232!)
    const segs = hi ? 24 : 14;
    addVolcanoCone(ctx, 0.142, 0.026, 0.232, segs, 'slateBlue', 0, 0.008, -0.014);
    // Scalloped cascading white snow mantle with 7 natural glacial gullies!
    addScallopedFujiSnow(ctx, 0.142, 0.026, 0.232, segs, 'snow', 0, 0.008, -0.014);

    // Iconic crimson-vermilion Myojin Torii gate framing Lake Kawaguchi!
    addMiniTorii(ctx, 0.014, 0.012, 0.088, 1.15, 0.12);
    addSphere(ctx, 0.0065, 6, 5, 'lanternWarm', 0.014, 0.048, 0.088);

    // Lush pink spring cherry-blossom SAKURA trees along the lakeside shore!
    addTree(ctx, 'sakura', -0.064, 0.010, 0.078, 1.10);
    addTree(ctx, 'sakura',  0.074, 0.010, 0.068, 1.00);
    if (hi) {
      addTree(ctx, 'sakura', -0.094, 0.010, 0.042, 0.92);
      addTree(ctx, 'sakura',  0.096, 0.010, 0.032, 0.85);
      addTree(ctx, 'pine',   -0.082, 0.010, 0.062, 0.78);
    }
  },

  // 8. PONT DU GARD ROMAN AQUEDUCT (FR) — 3-Tiered Real Stone Arches Spanning Turquoise River!
  pont_du_gard(ctx) {
    const hi = ctx.hi;
    // Turquoise Gardon canyon river floor + Provençal rocky banks & purple lavender strips!
    addCyl(ctx, 0.142, 0.148, 0.010, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone', -0.104, 0.008, 0);
    addBox(ctx, 0.056, 0.064, 0.156, 'limestone',  0.104, 0.008, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',     -0.104, 0.070, 0);
    addBox(ctx, 0.052, 0.012, 0.130, 'olive',      0.104, 0.070, 0);
    // Iconic Provençal lavender beds along the canyon plateau
    for (const lz of [-0.038, 0.038]) {
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom', -0.102, 0.080, lz);
      addBox(ctx, 0.034, 0.010, 0.016, 'violetBloom',  0.102, 0.080, lz);
    }
    addTree(ctx, 'cypress', -0.106, 0.080, -0.006, 0.85);
    addTree(ctx, 'cypress',  0.106, 0.080,  0.010, 0.82);

    // TIER 1 (Lower grand Roman river arches — 4 wide stone bays spanning the canyon!)
    const segs = hi ? 5 : 3;
    for (let i = 0; i < 4; i++) {
      const bx = -0.072 + i * 0.048;
      addArchedWall(ctx, 0.049, 0.074, 0.026, 0.034, 0.058, 'travertine', bx, 0.008, 0, 0, 1, 1, 1, { segs });
    }
    // Lower stone cornice band
    addBox(ctx, 0.214, 0.008, 0.030, 'travertineLt', 0, 0.082, 0);

    // TIER 2 (Middle slender Roman colonnade — 6 arched bays!)
    for (let i = 0; i < 6; i++) {
      const bx = -0.095 + i * 0.038;
      addArchedWall(ctx, 0.039, 0.068, 0.020, 0.026, 0.054, 'travertineLt', bx, 0.090, 0, 0, 1, 1, 1, { segs });
    }
    addBox(ctx, 0.238, 0.007, 0.024, 'marbleWarm', 0, 0.158, 0);

    // TIER 3 (Upper fine water-channel arcade — 12 crisp mini Roman arches + turquoise water channel!)
    const topCount = hi ? 12 : 6;
    const topW = 0.236 / topCount;
    for (let i = 0; i < topCount; i++) {
      const bx = -0.118 + (i + 0.5) * topW;
      addArchedWall(ctx, topW + 0.001, 0.034, 0.015, topW * 0.60, 0.024, 'travertine', bx, 0.165, 0, 0, 1, 1, 1, { segs: hi ? 4 : 3 });
    }
    addBox(ctx, 0.242, 0.008, 0.018, 'limestone', 0, 0.199, 0);
    addBox(ctx, 0.238, 0.004, 0.008, 'turquoise', 0, 0.205, 0);
    // Warm Provençal golden bridge floodlights
    addBox(ctx, 0.144, 0.006, 0.014, 'windowAmber', 0, 0.084, 0.014);
  },

  // 9. CHÂTEAU DE CHAMBORD (FR) — French Renaissance Limestone Palace + Slate Conical Turrets + Lantern!
  chateau_chambord(ctx) {
    const hi = ctx.hi;
    // Formal Loire Valley parterre gardens + reflecting canal moat
    addBox(ctx, 0.228, 0.012, 0.188, 'emerald', 0, 0, 0);
    addBox(ctx, 0.214, 0.005, 0.028, 'turquoise', 0, 0.009, 0.074);
    addBox(ctx, 0.030, 0.007, 0.044, 'limestone', 0, 0.009, 0.068); // entry bridge

    // Wide symmetric Renaissance limestone courtyard wings
    addBox(ctx, 0.192, 0.064, 0.104, 'marbleWarm', 0, 0.012, -0.014);
    addBox(ctx, 0.172, 0.018, 0.108, 'windowAmber', 0, 0.034, -0.014);
    // Steep dark-slate mansard wing roofs
    addGableRoof(ctx, 0.184, 0.098, 0.032, 'slateRoof', 0, 0.076, -0.014, 0);

    // Tall central Donjon keep block with steep mansard roof!
    addBox(ctx, 0.094, 0.106, 0.088, 'limestone', 0, 0.012, -0.014);
    addBox(ctx, 0.078, 0.016, 0.092, 'windowAmber', 0, 0.080, -0.014);
    addPyramid(ctx, 0.056, 0.046, 'slateRoof', 0, 0.118, -0.014);

    // 4 massive round corner Renaissance towers + steep slate conical roofs & golden finials!
    const outerTowers = [[-0.094, -0.064], [0.094, -0.064], [-0.094, 0.036], [0.094, 0.036]];
    for (const [tx, tz] of outerTowers) {
      addCyl(ctx, 0.022, 0.024, 0.092, hi ? 12 : 8, 'marbleWarm', tx, 0.012, tz);
      addCone(ctx, 0.027, 0.066, hi ? 12 : 8, 'slateRoof', tx, 0.104, tz);
      addCyl(ctx, 0.0018, 0.0025, 0.014, 4, 'gold', tx, 0.168, tz);
    }

    // 4 inner Donjon turrets + ornate skyline dormers/chimneys!
    const innerTowers = [[-0.046, -0.056], [0.046, -0.056], [-0.046, 0.028], [0.046, 0.028]];
    for (const [tx, tz] of innerTowers) {
      addCyl(ctx, 0.017, 0.018, 0.122, hi ? 10 : 6, 'limestone', tx, 0.012, tz);
      addCone(ctx, 0.021, 0.058, hi ? 10 : 6, 'slateBlue', tx, 0.134, tz);
    }
    if (hi) {
      for (const dx of [-0.028, 0.028]) {
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128,  0.018);
        addBox(ctx, 0.010, 0.034, 0.010, 'marble', dx, 0.128, -0.046);
      }
    }

    // Iconic soaring central double-helix staircase open LANTERN CUPOLA!
    addCyl(ctx, 0.016, 0.019, 0.048, hi ? 10 : 6, 'marble', 0, 0.156, -0.014);
    addCyl(ctx, 0.018, 0.018, 0.018, hi ? 10 : 6, 'windowAmber', 0, 0.172, -0.014);
    addCone(ctx, 0.017, 0.048, hi ? 10 : 6, 'slateRoof', 0, 0.204, -0.014);
    addSphere(ctx, 0.006, 6, 4, 'gold', 0, 0.254, -0.014);
  },

  // 10. SALAR DE UYUNI (BO) — Mirror-Cyan Hexagonal Salt Flat + Rocky Isla Incahuasi & Cardón Cacti!
  salar_de_uyuni(ctx) {
    const hi = ctx.hi;
    // Expansive sky-mirror cyan-white crystalline salt flat disc
    addCyl(ctx, 0.146, 0.150, 0.010, hi ? 24 : 12, 'saltMirror', 0, 0, 0);

    // Crisp raised white hexagonal salt crust polygon ridges tessellating the foreground mirror!
    const hexCenters = hi
      ? [[0.042, 0.056], [-0.036, 0.068], [0.076, 0.006], [-0.078, 0.018], [0.006, 0.098]]
      : [[0.044, 0.056], [-0.040, 0.064], [0.072, -0.004]];
    for (const [hx, hz] of hexCenters) {
      addTorus(ctx, 0.028, 0.0022, 4, 6, 'saltCrust', hx, 0.011, hz, HALF_PI, 0, 0);
    }

    // Distant volcanic Tunupa Andean horizon ridge hugging the far rim
    addCone(ctx, 0.060, 0.088, 7, 'roseStone',  0.046, 0.008, -0.082);
    addCone(ctx, 0.040, 0.058, 7, 'snow',       0.046, 0.044, -0.082);
    addCone(ctx, 0.048, 0.064, 6, 'terracotta', -0.036, 0.008, -0.088);

    // Rocky fossilized-coral ISLA INCAHUASI island rising out of the mirror salt flat!
    addDome(ctx, 0.066, 0.56, hi ? 12 : 8, 5, 'adobe', -0.026, 0.008, -0.006);
    addPoly(ctx, 'icosa', 0.036, 'sandstone', -0.014, 0.026, -0.002, 1.35, 0.72, 1.10);
    addPoly(ctx, 'icosa', 0.028, 'travertine', -0.050, 0.020, 0.010, 1.20, 0.66, 1.00);

    // Sculpted giant Andean cardón / saguaro cacti dotting Isla Incahuasi!
    addCactus(ctx, -0.024, 0.042, -0.006, 1.32, 0.3);
    addCactus(ctx, -0.048, 0.030,  0.014, 1.05, 1.2);
    addCactus(ctx,  0.006, 0.028,  0.008, 1.15, 2.1);
    if (hi) {
      addCactus(ctx, -0.036, 0.036, -0.026, 0.96, 0.9);
      addCactus(ctx, -0.004, 0.036, -0.022, 0.90, 2.7);
      // Iconic white conical salt harvest pyramids + tiny reflection glow
      addCone(ctx, 0.015, 0.018, 6, 'saltCrust', 0.064, 0.010, 0.058);
      addCone(ctx, 0.012, 0.014, 6, 'saltCrust', 0.084, 0.010, 0.046);
    }
    addSphere(ctx, 0.006, 6, 4, 'beaconCyan', 0.026, 0.016, 0.068);
  },

  // 11. LAKE BLED & CLIFFSIDE CASTLE (SI) — Emerald Alpine Lake + Baroque Island Church + Cliff Castle!
  lake_bled(ctx) {
    const hi = ctx.hi;
    // Shimmering emerald-turquoise alpine Lake Bled basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.062, 0.0025, 3, hi ? 16 : 8, 'waterFoam', -0.024, 0.013, 0.036, HALF_PI, 0, 0);

    // Tiny wooded BLED ISLAND in foreground left-center cradling the white Baroque Pilgrimage Church!
    addDome(ctx, 0.056, 0.44, hi ? 12 : 8, 5, 'emerald', -0.026, 0.010, 0.038);
    // Pilgrimage church nave + terracotta roof + soaring white Baroque bell spire!
    addBox(ctx, 0.036, 0.024, 0.022, 'whitewash', -0.028, 0.030, 0.038, 0, 0.25, 0);
    addGableRoof(ctx, 0.038, 0.025, 0.014, 'terracotta', -0.028, 0.054, 0.038, 0.25);
    addBox(ctx, 0.014, 0.056, 0.014, 'whitewash', -0.014, 0.030, 0.034);
    addBox(ctx, 0.015, 0.012, 0.015, 'windowAmber', -0.014, 0.072, 0.034);
    addCone(ctx, 0.011, 0.034, 6, 'slateRoof', -0.014, 0.086, 0.034);
    addTree(ctx, 'pine', -0.058, 0.018, 0.044, 0.72);
    addTree(ctx, 'pine', -0.002, 0.018, 0.060, 0.64);

    // Dramatic sheer vertical granite Bled Castle cliff rising behind the lake!
    addCyl(ctx, 0.058, 0.076, 0.148, hi ? 10 : 7, 'granite', 0.042, 0.010, -0.044);
    addCone(ctx, 0.052, 0.118, 6, 'forestDark', -0.018, 0.010, -0.068);
    addCone(ctx, 0.046, 0.104, 6, 'basalt', 0.094, 0.010, -0.036);

    // Medieval red-roofed BLED CASTLE perched right atop the sheer precipice!
    const cY = 0.156;
    addBox(ctx, 0.086, 0.026, 0.054, 'limestone', 0.042, cY, -0.044, 0, -0.22, 0);
    addBox(ctx, 0.042, 0.034, 0.034, 'whitewash', 0.036, cY + 0.024, -0.046, 0, -0.22, 0);
    addGableRoof(ctx, 0.045, 0.038, 0.022, 'terracotta', 0.036, cY + 0.058, -0.046, -0.22);
    addBox(ctx, 0.022, 0.012, 0.036, 'windowAmber', 0.036, cY + 0.034, -0.046, 0, -0.22, 0);
    // Corner castle watchtower
    addCyl(ctx, 0.013, 0.014, 0.052, 8, 'limestone', 0.074, cY + 0.014, -0.034);
    addCone(ctx, 0.016, 0.028, 8, 'terracottaDk', 0.074, cY + 0.066, -0.034);
    addTree(ctx, 'pine', 0.086, 0.012, 0.042, 0.85);
  },

  // 12. PARO TAKTSANG — TIGER'S NEST MONASTERY (BT) — Sheer Himalayan Cliff & Clinging Monastery!
  paro_taktsang(ctx) {
    const hi = ctx.hi;
    // Pine-forested Paro Valley gorge base
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'forestDark', 0, 0, 0);
    addTree(ctx, 'pine', -0.086, 0.012, 0.064, 0.95);
    addTree(ctx, 'pine',  0.078, 0.012, 0.068, 0.88);
    addTree(ctx, 'pine', -0.048, 0.012, 0.086, 0.80);

    // Towering sheer vertical Himalayan granite cliff massif rising straight behind!
    addBox(ctx, 0.156, 0.258, 0.082, 'granite', 0, 0.012, -0.046);
    addCone(ctx, 0.076, 0.278, 6, 'basalt',    -0.046, 0.012, -0.050);
    addCone(ctx, 0.070, 0.264, 6, 'graniteLt',  0.050, 0.012, -0.054);
    // Dramatic sheer rocky cliff buttress supporting the monastery ledge halfway up (y=0.142)!
    addCyl(ctx, 0.046, 0.064, 0.138, 7, 'granite', 0.004, 0.012, 0.002);
    addCone(ctx, 0.036, 0.092, 6, 'basalt',    -0.056, 0.012, 0.010);

    // Iconic tiered white-walled, crimson-banded, golden-roofed BHUTANESE MONASTERY clinging to the cliff!
    const mY = 0.144;
    // Main whitewashed stone sanctuary block + red kemar stripe + golden gable roof
    addBox(ctx, 0.086, 0.046, 0.044, 'whitewash',  0.004, mY, 0.010);
    addBox(ctx, 0.088, 0.008, 0.046, 'crimson',    0.004, mY + 0.038, 0.010);
    addBox(ctx, 0.058, 0.014, 0.047, 'windowAmber', 0.004, mY + 0.018, 0.010);
    addGableRoof(ctx, 0.094, 0.050, 0.022, 'gold', 0.004, mY + 0.046, 0.010, 0);

    // Upper terraced temple pavilion stepped higher on the rock shelf!
    addBox(ctx, 0.052, 0.038, 0.038, 'whitewash', -0.024, mY + 0.044, 0.004);
    addBox(ctx, 0.054, 0.007, 0.040, 'crimson',   -0.024, mY + 0.075, 0.004);
    addGableRoof(ctx, 0.060, 0.044, 0.020, 'gold', -0.024, mY + 0.082, 0.004, 0);

    // Lower cantilevered cliff shrine + zigzagging white stair path & mountain waterfall!
    addBox(ctx, 0.038, 0.034, 0.032, 'whitewash', 0.048, mY - 0.016, 0.014);
    addBox(ctx, 0.040, 0.006, 0.034, 'crimson',   0.048, mY + 0.012, 0.014);
    addGableRoof(ctx, 0.044, 0.036, 0.015, 'gold', 0.048, mY + 0.018, 0.014, 0);

    // Thin silvery sacred waterfall cascading down the right cliff face + prayer flag line
    addBox(ctx, 0.010, 0.146, 0.006, 'waterFoam', 0.074, 0.014, 0.002);
    if (hi) {
      addStrut(ctx, [-0.070, 0.148, 0.026], [0.014, 0.156, 0.034], 0.003, 0.003, 'vermilion');
      addStrut(ctx, [-0.054, 0.118, 0.022], [0.002, 0.146, 0.030], 0.008, 0.005, 'limestone');
    }
    addSphere(ctx, 0.006, 6, 4, 'torchGold', -0.024, mY + 0.105, 0.004);
  },

  // 13. KARNAK TEMPLE COMPLEX (EG) — Monumental Twin Sandstone Pylons + Hypostyle Papyrus Columns + Obelisk!
  karnak_temple(ctx) {
    const hi = ctx.hi;
    // Warm sunlit Luxor desert sandstone terrace
    addBox(ctx, 0.228, 0.014, 0.204, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.194, 0.008, 0.172, 'travertine', 0, 0.012, 0);

    // Monumental battered TWIN ENTRANCE PYLONS framing the sacred portal (front +Z)!
    const pY = 0.018;
    for (const px of [-0.056, 0.056]) {
      addCyl(ctx, 0.036, 0.044, 0.126, 4, 'sandstone', px, pY, 0.054, 0, Math.PI * 0.25, 0);
      addBox(ctx, 0.068, 0.010, 0.034, 'travertineLt', px, pY + 0.124, 0.054);
    }
    // Central monumental lintel portal & recessed temple threshold
    addBox(ctx, 0.054, 0.018, 0.026, 'travertine', 0, pY + 0.094, 0.054);
    addBox(ctx, 0.032, 0.092, 0.012, 'archShadow', 0, pY, 0.052);
    addBox(ctx, 0.022, 0.058, 0.014, 'lanternWarm', 0, pY + 0.006, 0.050);

    // GREAT HYPOSTYLE HALL: Avenue of towering carved sandstone papyrus-capital columns!
    const colXs = hi ? [-0.060, -0.024, 0.024, 0.060] : [-0.046, -0.018, 0.018, 0.046];
    const colZs = hi ? [0.004, -0.032, -0.068] : [0.002, -0.048];
    for (const cx of colXs) {
      const isCentral = Math.abs(cx) < 0.030;
      const colH = isCentral ? 0.136 : 0.104;
      for (const cz of colZs) {
        addCyl(ctx, 0.0085, 0.0105, colH, hi ? 8 : 6, 'sandstone', cx, pY, cz);
        // Flared open lotus/papyrus capital!
        addCyl(ctx, 0.0145, 0.0085, 0.012, hi ? 8 : 6, 'travertineLt', cx, pY + colH, cz);
      }
      // Surviving massive stone architrave lintel spanning each colonnade aisle
      addBox(ctx, 0.016, 0.012, 0.088, 'travertine', cx, pY + colH + 0.011, -0.032);
    }

    // Soaring pink-granite OBELISK OF HATSHEPSUT with gilded pyramidion rising behind the columns!
    addCyl(ctx, 0.006, 0.013, 0.214, 4, 'roseStone', 0, pY, -0.032, 0, Math.PI * 0.25, 0);
    addPyramid(ctx, 0.007, 0.022, 'gold', 0, pY + 0.214, -0.032);

    // Mini Avenue of Ram-Headed Sphinxes lining the entrance approach!
    for (const sx of [-0.026, 0.026]) {
      addBox(ctx, 0.012, 0.014, 0.024, 'travertineLt', sx, pY, 0.088);
    }
  },

  // 14. THE ALHAMBRA & NASRID PALACES (ES) — Terracotta Fortress + Arched Lion Court + Turquoise Pool!
  alhambra(ctx) {
    const hi = ctx.hi;
    // Sabika terracotta hilltop bastion walls
    addBox(ctx, 0.214, 0.038, 0.168, 'terracotta', 0, 0, 0);
    addBox(ctx, 0.218, 0.008, 0.172, 'terracottaDk', 0, 0.034, 0);

    // Tall square Alcazaba / Torre de la Vela red-ochre watchtower keep (left)
    addBox(ctx, 0.062, 0.202, 0.062, 'terracotta', -0.056, 0.038, -0.020);
    addBox(ctx, 0.068, 0.014, 0.068, 'terracottaDk', -0.056, 0.238, -0.020);
    addBox(ctx, 0.024, 0.026, 0.066, 'windowAmber', -0.056, 0.164, -0.020);
    if (hi) {
      // Crenellated Moorish merlons along tower rim
      for (const mx of [-0.024, 0, 0.024]) {
        addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.056 + mx, 0.250,  0.010);
        addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.056 + mx, 0.250, -0.050);
      }
    }

    // Nasrid Courtyard of the Myrtles pavilion with REAL slender Moorish horseshoe-arch arcade!
    addBox(ctx, 0.104, 0.088, 0.078, 'marbleWarm', 0.034, 0.038, -0.030);
    addPyramid(ctx, 0.062, 0.042, 'terracottaDk', 0.034, 0.126, -0.030);
    addBox(ctx, 0.072, 0.038, 0.008, 'archShadow', 0.034, 0.042, 0.010);
    addBox(ctx, 0.048, 0.022, 0.010, 'windowAmber', 0.034, 0.046, 0.012);
    // Real front Moorish colonnade arches!
    const archN = hi ? 5 : 3;
    const archW = 0.094 / archN;
    for (let i = 0; i < archN; i++) {
      addArchedWall(ctx, archW + 0.001, 0.048, 0.010, archW * 0.68, 0.036, 'marble', -0.013 + (i + 0.5) * archW, 0.038, 0.014, 0, 1, 1, 1, { pointed: true, segs: 5 });
    }

    // Iconic turquoise Courtyard of the Myrtles reflecting pool flanked by clipped hedges & cypresses!
    addBox(ctx, 0.076, 0.007, 0.040, 'turquoise', 0.032, 0.036, 0.044);
    addBox(ctx, 0.084, 0.005, 0.008, 'emerald',   0.032, 0.038, 0.022);
    addBox(ctx, 0.084, 0.005, 0.008, 'emerald',   0.032, 0.038, 0.066);
    addTree(ctx, 'cypress', -0.076, 0.038, 0.052, 1.05);
    addTree(ctx, 'cypress',  0.086, 0.038, 0.046, 1.00);
    if (hi) addTree(ctx, 'cypress', -0.044, 0.038, 0.058, 0.88);
  },

  // 15. EDINBURGH CASTLE & ROYAL MILE (GB — replaces dead big_ben!)
  edinburgh_castle(ctx) {
    const hi = ctx.hi;
    // Dramatic jagged dark-basalt volcanic Castle Rock crag rising out of emerald Princes St Gardens!
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addVolcanoCone(ctx, 0.128, 0.088, 0.094, hi ? 12 : 8, 'basalt', 0, 0.012, 0);
    addCone(ctx, 0.054, 0.088, 6, 'granite', -0.068, 0.012,  0.026);
    addCone(ctx, 0.050, 0.082, 6, 'basalt',   0.068, 0.012, -0.022);

    const topY = 0.100;
    // Curved Half-Moon Battery granite fortress curtain ramparts
    addCyl(ctx, 0.078, 0.082, 0.046, hi ? 12 : 8, 'graniteLt', 0.012, topY, 0.004);
    addBox(ctx, 0.132, 0.042, 0.076, 'granite', -0.010, topY, -0.006);

    // Crown Square Great Hall & Royal Palace with steep Scottish slate gable roofs
    addBox(ctx, 0.074, 0.056, 0.042, 'limestone', -0.014, topY + 0.042, -0.008);
    addGableRoof(ctx, 0.078, 0.046, 0.030, 'slateRoof', -0.014, topY + 0.098, -0.008, 0);
    addBox(ctx, 0.054, 0.016, 0.045, 'windowAmber', -0.014, topY + 0.064, -0.008);

    // Scottish Baronial corner watchtower & Scottish Saltire banner flagpole!
    addCyl(ctx, 0.018, 0.020, 0.092, hi ? 10 : 6, 'graniteLt', -0.056, topY + 0.036, 0.014);
    addCone(ctx, 0.022, 0.044, hi ? 10 : 6, 'slateBlue', -0.056, topY + 0.128, 0.014);
    addBox(ctx, 0.032, 0.042, 0.032, 'limestone', 0.046, topY + 0.042, 0.008);
    addGableRoof(ctx, 0.036, 0.036, 0.022, 'slateRoof', 0.046, topY + 0.084, 0.008, 0);
    addCyl(ctx, 0.002, 0.0025, 0.042, 4, 'steel', 0.046, topY + 0.104, 0.008);
    addBox(ctx, 0.022, 0.014, 0.003, 'cobalt', 0.057, topY + 0.130, 0.008);
    addTree(ctx, 'pine', -0.088, 0.014, 0.056, 0.85);
    addTree(ctx, 'pine',  0.086, 0.014, 0.058, 0.80);
  },

  // 16. GIANT'S CAUSEWAY BASALT COLUMNS (GB) — Interlocking Hexagonal Organ-Pipe Basalt Steps in Surf!
  giants_causeway(ctx) {
    const hi = ctx.hi;
    // Wild North Atlantic deep ocean & white surf foam ring
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.118, 0.004, 4, hi ? 18 : 10, 'waterFoam', 0, 0.014, 0, HALF_PI, 0, -0.4, Math.PI * 1.4);

    // Emerald Antrim volcanic coastal headland cliff rising behind
    addCyl(ctx, 0.072, 0.096, 0.136, 8, 'basalt', -0.028, 0.010, -0.048);
    addDome(ctx, 0.076, 0.36, 10, 5, 'emerald', -0.028, 0.142, -0.048);

    // Interlocking hexagonal volcanic basalt columns descending like a giant staircase into the surf!
    const hexR = 0.0185;
    const dx = hexR * 1.78;
    const dz = hexR * 1.54;
    const grid = [
      // [col, row, height, mat]
      [-2, -2, 0.195, 'basalt'], [-1, -2, 0.222, 'ironDark'], [0, -2, 0.208, 'basalt'], [1, -2, 0.172, 'granite'],
      [-2, -1, 0.148, 'granite'], [-1, -1, 0.174, 'basalt'],  [0, -1, 0.162, 'ironDark'], [1, -1, 0.138, 'basalt'], [2, -1, 0.104, 'granite'],
      [-2,  0, 0.096, 'basalt'], [-1,  0, 0.124, 'ironDark'], [0,  0, 0.116, 'basalt'], [1,  0, 0.092, 'granite'], [2,  0, 0.068, 'basalt'],
      [-1,  1, 0.068, 'granite'], [0,  1, 0.074, 'basalt'],   [1,  1, 0.056, 'ironDark'], [2,  1, 0.036, 'granite'],
      [ 0,  2, 0.038, 'basalt'],  [1,  2, 0.028, 'granite']
    ];
    const renderCols = hi ? grid : grid.filter((_, idx) => idx % 2 === 0 || idx < 8);
    for (const [col, row, h, mat] of renderCols) {
      const px = col * dx + (row & 1 ? dx * 0.5 : 0) + 0.012;
      const pz = row * dz + 0.016;
      addCyl(ctx, hexR * 0.96, hexR, h, 6, mat, px, 0.010, pz);
    }
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0.036, 0.022, 0.088);
  },

  // 17. MORAINE LAKE & VALLEY OF THE TEN PEAKS (CA — replaces dead cn_tower!)
  moraine_lake(ctx) {
    const hi = ctx.hi;
    // Jewel-turquoise glacier-fed Moraine Lake mirror basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.096, 0.100, 0.006, hi ? 16 : 10, 'iceBlue', 0, 0.010, 0.036);

    // Sweeping crescent amphitheater of jagged snow-draped Canadian Rocky Mountain peaks!
    const peaks = [
      [-0.082, -0.028, 0.044, 0.172],
      [-0.046, -0.056, 0.052, 0.236],
      [ 0.000, -0.064, 0.058, 0.272],
      [ 0.048, -0.052, 0.052, 0.224],
      [ 0.084, -0.022, 0.042, 0.164]
    ];
    for (const [px, pz, pr, ph] of peaks) {
      addCone(ctx, pr, ph, 5, 'granite', px, 0.010, pz);
      addCone(ctx, pr * 0.64, ph * 0.64, 5, 'snow', px, 0.010 + ph * 0.37, pz);
    }

    // Lush boreal spruce-pine shoreline & iconic pale-timber canoe dock + red canoe!
    const trees = hi
      ? [[-0.098, 0.042], [-0.076, 0.072], [0.082, 0.066], [0.102, 0.034], [-0.048, 0.092]]
      : [[-0.090, 0.052], [0.086, 0.058]];
    for (const [tx, tz] of trees) {
      addTree(ctx, 'pine', tx, 0.010, tz, 0.96);
    }
    addBox(ctx, 0.022, 0.007, 0.046, 'woodWarm', 0.018, 0.012, 0.092);
    addBox(ctx, 0.009, 0.006, 0.028, 'vermilion', -0.014, 0.013, 0.064, 0, 0.35, 0);
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', 0.018, 0.026, 0.098);
  },

  // 18. DOLOMITES — TRE CIME DI LAVAREDO (IT — replaces dead pisa_tower!)
  dolomites_peaks(ctx) {
    const hi = ctx.hi;
    // Emerald alpine Ladin valley meadow & snowy scree apron
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'emerald', 0, 0, 0);
    addDome(ctx, 0.118, 0.42, hi ? 14 : 8, 5, 'graniteLt', 0, 0.010, -0.014);

    // Iconic trio of sheer pale coral-blushed Tre Cime limestone cathedral monoliths!
    // Cima Ovest (left), Cima Grande (tall center), Cima Piccola (sharp right)
    addCone(ctx, 0.046, 0.244, 5, 'dolomitePink', -0.060, 0.024, -0.012, 0, 0.2,  0.04);
    addCone(ctx, 0.056, 0.296, 5, 'dolomitePink',  0.000, 0.026, -0.022, 0, 0.6,  0.00);
    addCone(ctx, 0.042, 0.228, 5, 'limestone',     0.058, 0.022, -0.006, 0, 1.1, -0.05);

    // Alpenglow snow couloirs & vertical rock fins between the three towers
    addCone(ctx, 0.028, 0.148, 5, 'snow', -0.032, 0.034,  0.016);
    addCone(ctx, 0.026, 0.136, 5, 'snow',  0.032, 0.034,  0.018);
    if (hi) {
      addCone(ctx, 0.030, 0.168, 4, 'roseStone', 0.002, 0.136, -0.020);
    }

    // Alpine snow pines & tiny warm stone Rifugio mountain hut in foreground!
    addTree(ctx, 'snowPine', -0.088, 0.012, 0.068, 0.90);
    addTree(ctx, 'snowPine',  0.086, 0.012, 0.064, 0.88);
    addBox(ctx, 0.030, 0.020, 0.022, 'whitewash', 0.008, 0.014, 0.082);
    addGableRoof(ctx, 0.034, 0.026, 0.014, 'terracotta', 0.008, 0.034, 0.082, 0);
    addBox(ctx, 0.016, 0.010, 0.024, 'windowAmber', 0.008, 0.018, 0.082);
  },

  // 19. GUILIN & YANGSHUO LI RIVER KARST (CN — replaces dead temple_of_heaven!)
  guilin_karst(ctx) {
    const hi = ctx.hi;
    // Jade-turquoise winding Li River basin
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.098, 0.104, 0.006, hi ? 16 : 10, 'emerald', -0.028, 0.009, -0.024);

    // Poetic ink-painting cluster of steep emerald-cloaked vertical sugarloaf limestone karst towers!
    const towers = [
      // [x, z, rBot, h, mat]
      [-0.062, -0.036, 0.036, 0.256, 'emerald'],
      [-0.008, -0.062, 0.042, 0.292, 'forestDark'],
      [ 0.056, -0.044, 0.034, 0.232, 'emerald'],
      [-0.088,  0.028, 0.028, 0.168, 'emeraldLt'],
      [ 0.084,  0.016, 0.028, 0.184, 'forestDark'],
      [ 0.016, -0.012, 0.026, 0.194, 'granite']
    ];
    for (const [tx, tz, tr, th, mat] of towers) {
      // Steep convex karst tower with rounded dome crown (distinctive Chinese sugarloaf!)
      addCyl(ctx, tr * 0.56, tr, th * 0.78, hi ? 10 : 6, 'graniteLt', tx, 0.010, tz);
      addDome(ctx, tr * 0.58, 1.35, hi ? 10 : 6, 5, mat, tx, 0.010 + th * 0.76, tz);
      addCyl(ctx, tr * 0.62, tr * 0.96, th * 0.42, hi ? 10 : 6, mat, tx, 0.010 + th * 0.36, tz);
    }

    // Traditional curved stone Moon Bridge + bamboo raft with glowing fisherman lantern on the Li River!
    addTorus(ctx, 0.032, 0.006, 5, hi ? 12 : 8, 'marbleWarm', 0.020, 0.010, 0.058, 0, 0.3, 0, Math.PI);
    addBox(ctx, 0.034, 0.005, 0.012, 'woodWarm', -0.022, 0.012, 0.072, 0, -0.35, 0);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.008, 0.022, 0.068);
  },

  // 20. TERRACOTTA ARMY & ANCIENT XI'AN (CN) — Tang Bell Pavilion Over Excavated Terracotta Ranks!
  terracotta_xian(ctx) {
    const hi = ctx.hi;
    // Excavated loess earth archaeological pit + Ming granite terrace
    addBox(ctx, 0.214, 0.014, 0.186, 'adobe', 0, 0, 0);
    addBox(ctx, 0.182, 0.022, 0.096, 'graniteLt', 0, 0.014, -0.032);

    // Classic Xi'an crimson-and-gold double-eaved Tang-dynasty Bell Tower pavilion behind the pit!
    addBox(ctx, 0.118, 0.062, 0.076, 'crimson', 0, 0.036, -0.032);
    addBox(ctx, 0.092, 0.026, 0.080, 'windowAmber', 0, 0.054, -0.032);
    addPyramid(ctx, 0.082, 0.042, 'slateRoof', 0, 0.096, -0.032);
    addBox(ctx, 0.074, 0.044, 0.050, 'crimson', 0, 0.130, -0.032);
    addPyramid(ctx, 0.058, 0.048, 'gold', 0, 0.172, -0.032);
    addSphere(ctx, 0.008, 6, 5, 'torchGold', 0, 0.224, -0.032);

    // Neat marching ranks of sculpted miniature TERRACOTTA WARRIORS in foreground archaeological pit!
    const rows = hi ? 3 : 2;
    const cols = hi ? 6 : 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = -0.066 + c * (0.132 / Math.max(1, cols - 1));
        const wz = 0.032 + r * 0.024;
        addCyl(ctx, 0.0055, 0.0065, 0.028, 5, 'terracotta', wx, 0.014, wz);
        addSphere(ctx, 0.0055, 5, 4, 'terracottaDk', wx, 0.045, wz);
      }
    }
    // Earthen pit dividers
    addBox(ctx, 0.168, 0.012, 0.008, 'sandstone', 0, 0.014, 0.020);
    addBox(ctx, 0.168, 0.012, 0.008, 'sandstone', 0, 0.014, 0.090);
  },

  // 21. JAPANESE MULTI-TIERED PAGODA (JP — Fushimi Inari & Ancient Kyoto)
  japanese_pagoda(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.164, 0.020, 0.164, 'granite', 0, 0, 0);
    const tiers = [
      { w: 0.084, h: 0.048, rRoof: 0.098, y: 0.020 },
      { w: 0.068, h: 0.044, rRoof: 0.082, y: 0.078 },
      { w: 0.054, h: 0.040, rRoof: 0.066, y: 0.132 },
      { w: 0.040, h: 0.036, rRoof: 0.052, y: 0.180 }
    ];
    for (const t of tiers) {
      addBox(ctx, t.w, t.h, t.w, 'vermilion', 0, t.y, -0.012);
      addBox(ctx, t.w * 0.56, t.h * 0.48, t.w * 1.04, 'windowAmber', 0, t.y + t.h * 0.22, -0.012);
      addPyramid(ctx, t.rRoof * 0.74, 0.032, 'slateRoof', 0, t.y + t.h - 0.004, -0.012);
    }
    addCyl(ctx, 0.003, 0.006, 0.068, 6, 'gold', 0, 0.244, -0.012);
    addSphere(ctx, 0.009, 6, 5, 'gold', 0, 0.262, -0.012);
    // Row of miniature Fushimi Inari vermilion Torii arches leading up!
    addMiniTorii(ctx, 0, 0.018, 0.084, 0.88, 0);
    if (hi) {
      addMiniTorii(ctx, 0, 0.018, 0.062, 0.82, 0);
      addTree(ctx, 'sakura', -0.072, 0.018, 0.058, 0.85);
      addTree(ctx, 'sakura',  0.072, 0.018, 0.054, 0.80);
    }
  },

  // 22. ST. PETER'S BASILICA & BERNINI COLONNADE (VA)
  vatican_dome(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 22 : 12, 'travertine', 0, 0, 0);
    addTorus(ctx, 0.064, 0.010, 5, hi ? 14 : 8, 'marbleWarm', -0.026, 0.022, 0.048, HALF_PI, 0, Math.PI * 0.42, Math.PI * 0.85);
    addTorus(ctx, 0.064, 0.010, 5, hi ? 14 : 8, 'marbleWarm',  0.026, 0.022, 0.048, HALF_PI, 0, -Math.PI * 0.27, Math.PI * 0.85);
    addCyl(ctx, 0.003, 0.007, 0.062, 4, 'roseStone', 0, 0.014, 0.062);
    addBox(ctx, 0.148, 0.072, 0.074, 'marbleWarm', 0, 0.014, -0.028);
    addPyramid(ctx, 0.048, 0.024, 'travertine', 0, 0.086, 0.006);
    addBox(ctx, 0.056, 0.026, 0.010, 'windowAmber', 0, 0.040, 0.009);
    addCyl(ctx, 0.050, 0.052, 0.056, hi ? 16 : 10, 'marble', 0, 0.086, -0.032);
    addCyl(ctx, 0.053, 0.053, 0.014, hi ? 16 : 10, 'windowAmber', 0, 0.108, -0.032);
    addDome(ctx, 0.052, 1.38, hi ? 16 : 10, 7, 'slateBlue', 0, 0.140, -0.032);
    addCyl(ctx, 0.013, 0.015, 0.040, 8, 'marble', 0, 0.208, -0.032);
    addCone(ctx, 0.015, 0.026, 8, 'gold', 0, 0.248, -0.032);
  },

  // 23. STATUE OF LIBERTY (US)
  statue_liberty(ctx) {
    const hi = ctx.hi;
    // Star-shaped Fort Wood granite bastion (two rotated squares)
    addBox(ctx, 0.148, 0.022, 0.148, 'granite', 0, 0, 0);
    addBox(ctx, 0.148, 0.022, 0.148, 'granite', 0, 0, 0, 0, Math.PI * 0.25, 0);
    addBox(ctx, 0.082, 0.098, 0.082, 'limestone', 0, 0.022, 0);
    addBox(ctx, 0.094, 0.014, 0.094, 'marbleWarm', 0, 0.116, 0);
    addBox(ctx, 0.086, 0.010, 0.086, 'windowAmber', 0, 0.104, 0);
    // Flowing verdigris oxidized copper statue gown + shoulder drape
    addCyl(ctx, 0.022, 0.038, 0.128, hi ? 12 : 8, 'verdigris', 0, 0.130, 0);
    addSphere(ctx, 0.018, hi ? 12 : 8, 8, 'verdigris', 0, 0.272, 0);
    // 7-ray spiked Liberty Crown!
    addTorus(ctx, 0.020, 0.0035, 5, 10, 'verdigris', 0, 0.282, 0, HALF_PI - 0.22, 0, 0);
    if (hi) {
      for (let i = -3; i <= 3; i++) {
        const a = i * 0.34;
        addCone(ctx, 0.0025, 0.018, 4, 'verdigris', Math.sin(a) * 0.018, 0.286, Math.cos(a) * 0.010, 0.25, 0, -a * 1.1);
      }
    }
    addBox(ctx, 0.018, 0.030, 0.009, 'verdigris', -0.028, 0.216, 0.011, 0, 0.2, 0.15);
    addCyl(ctx, 0.0065, 0.0085, 0.082, 7, 'verdigris', 0.026, 0.246, 0.004, 0, 0, -0.18);
    addCyl(ctx, 0.012, 0.0075, 0.014, 7, 'gold', 0.034, 0.324, 0.004);
    addCone(ctx, 0.012, 0.030, 7, 'torchGold', 0.034, 0.336, 0.004);
  },

  // 24. GOLDEN GATE BRIDGE (US)
  golden_gate(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 20 : 10, 'oceanDeep', 0, 0, 0);
    for (const tx of [-0.064, 0.064]) {
      addBox(ctx, 0.028, 0.022, 0.054, 'graniteLt', tx, 0.010, 0);
      addBox(ctx, 0.015, 0.236, 0.013, 'vermilion', tx, 0.030, -0.017);
      addBox(ctx, 0.015, 0.236, 0.013, 'vermilion', tx, 0.030,  0.017);
      for (const cy of [0.118, 0.168, 0.214, 0.252]) {
        addBox(ctx, 0.013, 0.011, 0.042, 'vermilion', tx, cy, 0);
      }
      addSphere(ctx, 0.006, 6, 5, 'torchGold', tx, 0.272, 0);
    }
    // Sweeping bridge roadway deck
    addBox(ctx, 0.264, 0.012, 0.032, 'vermilion', 0, 0.074, 0);
    addBox(ctx, 0.258, 0.005, 0.020, 'windowAmber', 0, 0.084, 0);
    // True graceful parabolic catenary suspension cables & vertical suspender cables!
    const steps = hi ? 12 : 6;
    for (const cz of [-0.016, 0.016]) {
      // Main span catenary
      for (let i = 0; i < steps; i++) {
        const u0 = -1 + (2 * i) / steps;
        const u1 = -1 + (2 * (i + 1)) / steps;
        const x0 = u0 * 0.064;
        const x1 = u1 * 0.064;
        const y0 = 0.094 + 0.168 * u0 * u0;
        const y1 = 0.094 + 0.168 * u1 * u1;
        addStrut(ctx, [x0, y0, cz], [x1, y1, cz], 0.0042, 0.0042, 'vermilion');
        if (hi && i > 0) {
          addStrut(ctx, [x0, 0.084, cz], [x0, y0, cz], 0.0020, 0.0020, 'vermilion');
        }
      }
      // Approach span cables
      addStrut(ctx, [-0.130, 0.084, cz], [-0.064, 0.262, cz], 0.0040, 0.0040, 'vermilion');
      addStrut(ctx, [ 0.130, 0.084, cz], [ 0.064, 0.262, cz], 0.0040, 0.0040, 'vermilion');
    }
  },

  // 25. CHRIST THE REDEEMER & CORCOVADO (BR)
  christ_redeemer(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.136, 0.044, 0.152, hi ? 14 : 9, 'emerald', 0, 0, 0);
    addCone(ctx, 0.062, 0.112, 6, 'granite', -0.056, 0, 0.032);
    addCone(ctx, 0.048, 0.094, 6, 'forestDark', 0.062, 0, 0.022);
    addBox(ctx, 0.060, 0.036, 0.060, 'travertine', 0, 0.146, 0);
    addBox(ctx, 0.052, 0.010, 0.052, 'windowAmber', 0, 0.150, 0);
    addCyl(ctx, 0.015, 0.024, 0.120, hi ? 12 : 8, 'marble', 0, 0.182, 0);
    addSphere(ctx, 0.015, hi ? 10 : 8, 6, 'marble', 0, 0.310, 0);
    // Outstretched horizontal Art Deco arms
    addBox(ctx, 0.146, 0.017, 0.017, 'marble', 0, 0.268, 0);
    addBox(ctx, 0.102, 0.019, 0.022, 'marbleWarm', 0, 0.252, 0);
  },

  // 26. STONEHENGE MEGALITHIC CIRCLE (GB) — Iconic Salisbury Plain Open Horseshoe & Outer Ring!
  stonehenge(ctx) {
    const hi = ctx.hi;
    // Lush Salisbury Plain turf platform + circular earthwork henge bank & sunken ditch
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 28 : 16, 'emerald', 0, 0, 0);
    // Outer circular henge bank with open NE solstice avenue gap (around angle = 0)
    addTorus(ctx, 0.132, 0.0085, 5, hi ? 26 : 14, 'emeraldLt', 0, 0.014, 0, HALF_PI, 0, 0.28, TWO_PI - 0.56);
    // Subtle inner earthwork ditch & raised central grassy sanctuary disc
    addCyl(ctx, 0.122, 0.124, 0.003, hi ? 24 : 14, 'olive', 0, 0.013, 0);
    addCyl(ctx, 0.108, 0.112, 0.005, hi ? 24 : 14, 'emerald', 0, 0.013, 0);

    // Outer Sarsen Stone Circle (10 weathered upright grey Sarsens + curved horizontal lintels + weathered gaps)
    const ringR = 0.092;
    const outerN = 10;
    const uprightH = 0.076;
    // Stones 6 and 7 are artfully weathered/shorter, leaving authentic prehistoric gaps on the SW rim
    const intactSpans = new Set([0, 1, 2, 3, 4, 8, 9]);
    for (let i = 0; i < outerN; i++) {
      const a = (i / outerN) * TWO_PI + 0.12;
      const sx = Math.cos(a) * ringR;
      const sz = Math.sin(a) * ringR;
      const weathered = i === 6 || i === 7;
      const h = weathered ? (i === 6 ? 0.048 : 0.056) : uprightH;
      const lean = (i % 3 === 0 ? 0.025 : i % 3 === 1 ? -0.020 : 0.010);
      addBox(ctx, 0.014, h, 0.021, i % 2 === 0 ? 'granite' : 'graniteLt', sx, 0.016, sz, lean, -a, 0);

      if (intactSpans.has(i)) {
        const aMid = ((i + 0.5) / outerN) * TWO_PI + 0.12;
        const lx = Math.cos(aMid) * ringR;
        const lz = Math.sin(aMid) * ringR;
        // Curved-fit horizontal stone lintel seated flush across the tops of uprights i and i+1
        addBox(ctx, 0.018, 0.015, 0.062, i % 2 === 0 ? 'graniteLt' : 'granite', lx, 0.016 + uprightH - 0.002, lz, 0, -aMid, 0);
      }
    }
    // Artfully fallen weathered Sarsen slab resting on the SW turf gap
    addBox(ctx, 0.016, 0.012, 0.044, 'granite', -0.064, 0.016, -0.072, 0.04, 0.65, 0.06);

    // Inner Horseshoe of 5 Distinct Tall Sarsen Trilithons (OPEN center & open NE solstice avenue — NO central tower!)
    const horseR = 0.056;
    const trilithons = [
      { a: Math.PI,        h: 0.124 }, // Great Central Back Trilithon (tallest, set cleanly back at x = -0.056)
      { a: Math.PI - 0.78, h: 0.108 }, // North-West mid trilithon
      { a: Math.PI + 0.78, h: 0.108 }, // South-West mid trilithon
      { a: Math.PI - 1.52, h: 0.094 }, // North flanking trilithon
      { a: Math.PI + 1.52, h: 0.094 }  // South flanking trilithon
    ];
    for (let ti = 0; ti < trilithons.length; ti++) {
      const tr = trilithons[ti];
      const rx = Math.cos(tr.a) * horseR;
      const rz = Math.sin(tr.a) * horseR;
      // Tangential offset places 2 cleanly separated uprights with open daylight gateway between them!
      const sep = 0.0145;
      const dx = -Math.sin(tr.a) * sep;
      const dz =  Math.cos(tr.a) * sep;
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx - dx, 0.016, rz - dz, 0, -tr.a, 0);
      addBox(ctx, 0.014, tr.h, 0.014, 'granite',   rx + dx, 0.016, rz + dz, 0, -tr.a, 0);
      addBox(ctx, 0.019, 0.016, 0.048, 'graniteLt', rx, 0.016 + tr.h - 0.002, rz, 0, -tr.a, 0);
    }

    // Inner Welsh Bluestone Horseshoe Arc (low dark stones leaving the grassy sanctuary open)
    const blueN = hi ? 7 : 5;
    for (let bi = 0; bi < blueN; bi++) {
      const ba = Math.PI - 1.38 + (bi / (blueN - 1)) * 2.76;
      const bh = 0.028 + (bi % 2) * 0.007;
      addBox(ctx, 0.0085, bh, 0.010, 'slateRoof', Math.cos(ba) * 0.032, 0.016, Math.sin(ba) * 0.032, 0, -ba, 0);
    }

    // Flat recumbent Altar Stone + warm solstice dawn ember at the open center
    addBox(ctx, 0.016, 0.007, 0.028, 'granite', -0.012, 0.016, 0, 0, 0.12, 0);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', -0.012, 0.025, 0);

    // Solitary leaning Heel Stone standing outside the NE solstice avenue!
    addBox(ctx, 0.015, 0.056, 0.018, 'granite', 0.130, 0.012, 0.010, 0.05, -0.18, -0.22);
    if (hi) {
      // Subtle avenue Station Stones on outer henge perimeter
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt', -0.118, 0.014,  0.046, 0, 0.3, 0);
      addBox(ctx, 0.010, 0.022, 0.010, 'graniteLt',  0.112, 0.014, -0.058, 0, -0.4, 0);
    }
  },

  // 27. PARTHENON & ACROPOLIS (GR)
  parthenon(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.126, 0.142, 0.072, hi ? 16 : 10, 'travertine', 0, 0, 0);
    addPoly(ctx, 'icosa', 0.042, 'graniteLt', -0.068, 0.028, 0.032, 1.0, 0.7, 1.0);
    // 3-stepped Pentelic marble crepidoma stylobate
    addBox(ctx, 0.176, 0.008, 0.112, 'marbleWarm', 0, 0.070, 0);
    addBox(ctx, 0.166, 0.008, 0.102, 'marble',     0, 0.078, 0);
    // Peripteral Doric fluted colonnade (8 × 4 in diorama, 5 × 3 on globe!)
    const xs = hi ? [-0.072, -0.051, -0.031, -0.010, 0.010, 0.031, 0.051, 0.072] : [-0.068, -0.034, 0, 0.034, 0.068];
    for (const x of xs) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086,  0.042);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', x, 0.086, -0.042);
    }
    for (const z of [-0.014, 0.014]) {
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble', -0.072, 0.086, z);
      addCyl(ctx, 0.0068, 0.0085, 0.098, hi ? 8 : 6, 'marble',  0.072, 0.086, z);
    }
    // Recessed golden inner cella sanctuary
    addBox(ctx, 0.096, 0.072, 0.048, 'windowAmber', 0, 0.088, 0);
    // Classical architrave entablature + crisp triangular Doric pediment roof!
    addBox(ctx, 0.168, 0.018, 0.102, 'marble', 0, 0.184, 0);
    addGableRoof(ctx, 0.166, 0.104, 0.042, 'marbleWarm', 0, 0.202, 0, 0);
  },

  // 28. SANTORINI COBALT DOMES & OIA CALDERA (GR)
  santorini_domes(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.114, 0.132, 0.092, hi ? 14 : 9, 'basalt', 0, 0.010, -0.008);
    addBox(ctx, 0.132, 0.052, 0.074, 'whitewash', -0.014, 0.096, 0.018);
    addBox(ctx, 0.104, 0.064, 0.068, 'whitewash',  0.016, 0.122, -0.016);
    addBox(ctx, 0.072, 0.060, 0.060, 'whitewash', -0.022, 0.148, -0.026);
    addBox(ctx, 0.026, 0.016, 0.008, 'windowAmber', -0.032, 0.118, 0.054);
    addBox(ctx, 0.028, 0.016, 0.008, 'windowAmber',  0.026, 0.146, 0.019);
    // 3 luminous Aegean cobalt-blue Cycladic domes!
    const dSegs = hi ? 14 : 8;
    addDome(ctx, 0.042, 1.00, dSegs, 6, 'cobalt', -0.022, 0.206, -0.026);
    addDome(ctx, 0.032, 1.00, dSegs, 6, 'cobalt',  0.034, 0.184, -0.006);
    addDome(ctx, 0.024, 1.00, dSegs, 5, 'cobalt', -0.046, 0.146,  0.030);
    addBox(ctx, 0.020, 0.052, 0.010, 'whitewash', 0.018, 0.186, -0.048);
    addSphere(ctx, 0.006, 6, 4, 'gold', -0.022, 0.252, -0.026);
  },

  // 29. BURJ KHALIFA (AE)
  burj_khalifa(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.132, 0.138, 0.012, hi ? 18 : 10, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.082, 0.090, 0.020, 8, 'marble', 0, 0.010, 0);
    const wings = [0, TWO_PI / 3, (2 * TWO_PI) / 3];
    const tiers = [
      { h: 0.076, r: 0.034, offset: 0.028, y: 0.028 },
      { h: 0.072, r: 0.027, offset: 0.020, y: 0.102 },
      { h: 0.068, r: 0.020, offset: 0.014, y: 0.172 }
    ];
    for (let ti = 0; ti < tiers.length; ti++) {
      const t = tiers[ti];
      const mat = ti % 2 === 0 ? 'titanium' : 'glassSky';
      addCyl(ctx, t.r * 0.92, t.r, t.h, hi ? 10 : 6, mat, 0, t.y, 0);
      for (let wi = 0; wi < 3; wi++) {
        const a = wings[wi] + ti * 0.45;
        addCyl(ctx, t.r * 0.56, t.r * 0.62, t.h * (0.82 + wi * 0.08), hi ? 8 : 5, mat, Math.cos(a) * t.offset, t.y, Math.sin(a) * t.offset);
      }
    }
    addCyl(ctx, 0.013, 0.017, 0.068, hi ? 8 : 6, 'glassSky', 0, 0.238, 0);
    addCyl(ctx, 0.019, 0.019, 0.012, hi ? 10 : 6, 'beaconCyan', 0, 0.264, 0);
    addCone(ctx, 0.006, 0.066, 6, 'titanium', 0, 0.304, 0);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.368, 0);
  },

  // 30. ANGKOR WAT (KH)
  angkor_wat(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.228, 0.012, 0.196, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.196, 0.026, 0.168, 'sandstone', 0, 0.010, 0);
    addBox(ctx, 0.150, 0.028, 0.124, 'travertine', 0, 0.036, 0);
    addBox(ctx, 0.098, 0.024, 0.084, 'sandstone', 0, 0.064, 0);
    const lSegs = hi ? 12 : 8;
    addLotusTower(ctx, 0.038, 0.194, lSegs, 'sandstone', 0, 0.086, 0);
    const pos = [[-0.062, -0.040], [0.062, -0.040], [-0.062, 0.040], [0.062, 0.040]];
    for (const [px, pz] of pos) {
      addLotusTower(ctx, 0.025, 0.136, hi ? 10 : 6, 'travertine', px, 0.062, pz);
    }
    addBox(ctx, 0.032, 0.028, 0.012, 'lanternWarm', 0, 0.042, 0.060);
    if (hi) {
      addTree(ctx, 'palm', -0.086, 0.012, 0.072, 0.90);
      addTree(ctx, 'palm',  0.086, 0.012, 0.072, 0.90);
    }
  },

  // 31. CHICHÉN ITZÁ — TEMPLE OF KUKULCÁN (MX)
  chichen_itza(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'emerald', 0, 0, 0);
    const steps = hi ? 9 : 7;
    const stepH = 0.186 / steps;
    for (let i = 0; i < steps; i++) {
      const w = 0.194 - i * (0.124 / steps);
      const y = 0.012 + i * stepH;
      addBox(ctx, w, stepH, w, i % 2 === 0 ? 'limestone' : 'travertine', 0, y, 0);
    }
    const stairH = 0.200;
    addBox(ctx, 0.032, stairH, 0.018, 'marbleWarm', 0, 0.012,  0.058, -0.34, 0, 0);
    addBox(ctx, 0.032, stairH, 0.018, 'marbleWarm', 0, 0.012, -0.058,  0.34, 0, 0);
    addBox(ctx, 0.018, stairH, 0.032, 'marbleWarm',  0.058, 0.012, 0, 0, 0,  0.34);
    addBox(ctx, 0.018, stairH, 0.032, 'marbleWarm', -0.058, 0.012, 0, 0, 0, -0.34);
    addBox(ctx, 0.056, 0.046, 0.056, 'limestone', 0, 0.198, 0);
    addBox(ctx, 0.062, 0.010, 0.062, 'travertine', 0, 0.242, 0);
    addBox(ctx, 0.022, 0.026, 0.060, 'lanternWarm', 0, 0.204, 0);
  },

  // 32. GREAT WALL OF CHINA (CN) — Wide Left-to-Right Sweeping Crenellated Ming Wall + 2 Widely Spaced Low Watchtowers!
  //     Oriented perpendicular to the diorama default viewing ray (yaw ≈ 0.44 rad) with depth variation <= 0.012
  //     so it sweeps boldly left-to-right across ~82–86% of the plinth width with projected W/H >= 1.85!
  great_wall(ctx) {
    const hi = ctx.hi;
    // Camera-aligned ridge basis for default diorama viewing angle (yaw = 0.44 rad):
    // When rotated by turntable.rotation.y = +0.44, local (s, d) maps directly to:
    //   X_screen = s (left-to-right sweep), Z_cam = d (depth perpendicular to camera right-axis!)
    const VIEW_YAW = 0.44;
    const COS_V = Math.cos(VIEW_YAW);
    const SIN_V = Math.sin(VIEW_YAW);
    const ridgeToModel = (s, d) => [
      s * COS_V - d * SIN_V,
      s * SIN_V + d * COS_V
    ];

    // 1. Elongated sculpted green & autumn-ochre Yanshan mountain ridge cradling the wall
    //    (narrower front-to-back depth along d so the entire diorama reads unmistakably wide left-to-right!)
    const baseRidge = addCyl(ctx, 0.168, 0.174, 0.009, hi ? 24 : 14, 'olive', 0, 0, 0, 0, -VIEW_YAW, 0);
    baseRidge.scale.set(1.0, 1.0, 0.44);

    // Sculpted green & warm autumn-ochre terraced ridge domes climbing gently from left (y=0.020) to right (y=0.078)
    const ridgeHills = [
      // [s, d, r, hScale, mat]
      [-0.130, -0.008, 0.044, 0.42, 'olive'],
      [-0.082, -0.006, 0.050, 0.60, 'emerald'],
      [-0.026, -0.012, 0.056, 0.78, 'olive'],
      [ 0.032, -0.016, 0.058, 0.96, 'cocoaHillLt'],
      [ 0.088, -0.014, 0.056, 1.18, 'emerald'],
      [ 0.132, -0.010, 0.044, 1.56, 'forestDark'],
      // Subtle back-slope autumn & pine foothills tucked cleanly behind the wall crest
      [-0.068, -0.042, 0.046, 0.76, 'cocoaHillLt'],
      [ 0.012, -0.046, 0.050, 0.98, 'forestDark'],
      [ 0.078, -0.044, 0.046, 1.18, 'cocoaHill']
    ];
    for (const [hs, hd, hr, hh, hmat] of ridgeHills) {
      const [hx, hz] = ridgeToModel(hs, hd);
      addDome(ctx, hr, hh, hi ? 12 : 7, 4, hmat, hx, 0.007, hz);
    }
    if (hi) {
      // Gentle lower front-skirt foothill swells below the wall so the rampart crowns a natural ridge
      for (const [fs, fd, fr, fh, fmat] of [
        [-0.052, 0.024, 0.042, 0.40, 'olive'],
        [ 0.016, 0.022, 0.044, 0.48, 'emerald'],
        [ 0.082, 0.022, 0.040, 0.56, 'cocoaHillLt']
      ]) {
        const [fx, fz] = ridgeToModel(fs, fd);
        addDome(ctx, fr, fh, 10, 4, fmat, fx, 0.007, fz);
      }
    }

    // 2. Long Continuous Sweeping 7-Segment Crenellated Ming Masonry Wall!
    //    Spans boldly LEFT-TO-RIGHT (s: -0.174 .. +0.174, span = 0.348) with gentle organic S-curve
    //    whose depth variation perpendicular to the camera right-axis is strictly 0.011 (<= 0.014)!
    const spineSD = [
      [-0.174, 0.020, -0.008], // P0: Far-left mountain ridge entry
      [-0.116, 0.032, -0.004], // P1: Left-shoulder Ming Watchtower 1 (low square beacon tower!)
      [-0.060, 0.042, -0.006], // P2: Sweeping center-left ridge
      [-0.004, 0.052, -0.012], // P3: Wide uninterrupted central saddle (ZERO central tower!)
      [ 0.052, 0.062, -0.015], // P4: Sweeping center-right ridge climb
      [ 0.106, 0.072, -0.010], // P5: Upper-right crest Ming Watchtower 2 (with low Ming hipped roof!)
      [ 0.142, 0.078, -0.007], // P6: High-right ridge span
      [ 0.174, 0.082, -0.005]  // P7: Far-right mountain crest terminus
    ];
    const pts = spineSD.map(([s, y, d]) => {
      const [wx, wz] = ridgeToModel(s, d);
      return [wx, y, wz];
    });

    const stepsPerSeg = hi ? 2 : 1;
    const wallDepth = 0.021;
    const parapetOffset = wallDepth * 0.5 - 0.0022;
    const wallRiseAboveRidge = 0.023;

    for (let s = 0; s < pts.length - 1; s++) {
      const a = pts[s];
      const b = pts[s + 1];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const dz = b[2] - a[2];
      const hLen = Math.hypot(dx, dz);
      const yaw = Math.atan2(-dz, dx);
      const stepW = (hLen / stepsPerSeg) * 1.13;
      const tx = dx / hLen;
      const tz = dz / hLen;
      const nx =  dz / hLen;
      const nz = -dx / hLen;

      for (let k = 0; k < stepsPerSeg; k++) {
        const t = (k + 0.5) / stepsPerSeg;
        const px = a[0] + dx * t;
        const py = a[1] + dy * t;
        const pz = a[2] + dz * t;
        const deckY = py + wallRiseAboveRidge;
        // Anchor cleanly down into the underlying ridge domes so zero gaps appear from any angle
        const skirtBottom = Math.max(0.008, py - 0.032);
        const wallH = deckY - skirtBottom;

        // Crisp flat-sided rectangular Ming stone rampart ribbon crowning the mountain ridge
        addBox(ctx, stepW, wallH, wallDepth, (s + k) % 2 === 0 ? 'limestone' : 'graniteLt', px, skirtBottom, pz, 0, yaw, 0);
        if (hi) {
          addBox(ctx, stepW * 1.02, 0.0032, wallDepth * 1.08, 'travertine', px, deckY - 0.0034, pz, 0, yaw, 0);
        }
        // Stepped stone walkway deck recessed cleanly between the dual crenellated parapets
        addBox(ctx, stepW * 1.02, 0.0028, wallDepth * 0.72, 'travertineLt', px, deckY, pz, 0, yaw, 0);

        // Dual raised crenellated parapet walls + bold repeating square merlon battlements!
        for (const side of [-1, 1]) {
          const bx = px + nx * parapetOffset * side;
          const bz = pz + nz * parapetOffset * side;
          addBox(ctx, stepW * 1.03, 0.0054, 0.0038, 'travertine', bx, deckY + 0.002, bz, 0, yaw, 0);
          if (side === 1 || hi) {
            const toothOff = stepW * 0.25;
            for (const dir of [-1, 1]) {
              const mx = bx + tx * toothOff * dir;
              const mz = bz + tz * toothOff * dir;
              addBox(ctx, stepW * 0.30, 0.0074, 0.0044, 'marbleWarm', mx, deckY + 0.0070, mz, 0, yaw, 0);
            }
          }
        }
      }
    }

    // 3. Helper for Compact, Authentic, LOW Square Ming Watchtowers — strictly flat rectangular addBox masonry!
    const addMingWatchtower = (x, yCrest, z, wBase, hShaft, yaw, opts = {}) => {
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      const localToWorld = (lx, lz) => [x + lx * cos + lz * sin, z - lx * sin + lz * cos];

      const baseBottom = Math.max(0.008, yCrest - 0.032);
      const plinthTop = yCrest + hShaft * 0.36;
      addBox(ctx, wBase * 1.14, plinthTop - baseBottom, wBase * 1.14, 'graniteLt', x, baseBottom, z, 0, yaw, 0);
      const topDeckY = yCrest + hShaft;
      addBox(ctx, wBase, topDeckY - plinthTop + 0.003, wBase, 'limestone', x, plinthTop - 0.003, z, 0, yaw, 0);
      addBox(ctx, wBase * 1.08, 0.0044, wBase * 1.08, 'travertine', x, topDeckY - 0.0024, z, 0, yaw, 0);
      addBox(ctx, wBase * 0.84, 0.0026, wBase * 0.84, 'travertineLt', x, topDeckY + 0.002, z, 0, yaw, 0);

      // Dark arched embrasure arrow-slit windows (with warm amber night glow!)
      const winY = plinthTop + (topDeckY - plinthTop) * 0.34;
      const winH = Math.min(0.012, hShaft * 0.28);
      const slitOff = wBase * 0.23;
      for (const sgn of [-1, 1]) {
        const [wx1, wz1] = localToWorld(sgn * slitOff, 0);
        addBox(ctx, 0.0056, winH, wBase * 1.035, 'archShadow', wx1, winY, wz1, 0, yaw, 0);
        addBox(ctx, 0.0034, winH * 0.76, wBase * 1.05, 'windowAmber', wx1, winY + winH * 0.12, wz1, 0, yaw, 0);
        if (hi) {
          const [wx2, wz2] = localToWorld(0, sgn * slitOff);
          addBox(ctx, wBase * 1.035, winH, 0.0056, 'archShadow', wx2, winY, wz2, 0, yaw, 0);
          addBox(ctx, wBase * 1.05, winH * 0.76, 0.0034, 'windowAmber', wx2, winY + winH * 0.12, wz2, 0, yaw, 0);
        }
      }

      // Square crenellated rooftop parapet + 8 crisp square merlon battlements
      const pEdge = wBase * 0.46;
      const pLen = wBase * 1.02;
      const [fx, fz] = localToWorld(0, pEdge);
      const [bx, bz] = localToWorld(0, -pEdge);
      const [lx, lz] = localToWorld(-pEdge, 0);
      const [rx, rz] = localToWorld(pEdge, 0);
      addBox(ctx, pLen, 0.0052, 0.0038, 'travertine', fx, topDeckY + 0.002, fz, 0, yaw, 0);
      addBox(ctx, pLen, 0.0052, 0.0038, 'travertine', bx, topDeckY + 0.002, bz, 0, yaw, 0);
      addBox(ctx, 0.0038, 0.0052, pLen, 'travertine', lx, topDeckY + 0.002, lz, 0, yaw, 0);
      addBox(ctx, 0.0038, 0.0052, pLen, 'travertine', rx, topDeckY + 0.002, rz, 0, yaw, 0);

      const mCoords = [
        [-pEdge, -pEdge], [0, -pEdge], [pEdge, -pEdge],
        [-pEdge,  pEdge], [0,  pEdge], [pEdge,  pEdge],
        [-pEdge, 0], [pEdge, 0]
      ];
      for (const [lxM, lzM] of mCoords) {
        const [mx, mz] = localToWorld(lxM, lzM);
        addBox(ctx, 0.0064, 0.0070, 0.0064, 'marbleWarm', mx, topDeckY + 0.0068, mz, 0, yaw, 0);
      }

      if (opts.hasMingRoof) {
        // Subtle, LOW, broad Ming grey-slate hipped/gable roof on ONLY the upper-right summit watchtower!
        const pavW = wBase * 0.74;
        const pavD = wBase * 0.58;
        const pavH = 0.014;
        addBox(ctx, pavW, pavH, pavD, 'terracottaDk', x, topDeckY + 0.003, z, 0, yaw, 0);
        addBox(ctx, pavW * 0.72, 0.0080, pavD * 1.04, 'windowAmber', x, topDeckY + 0.006, z, 0, yaw, 0);
        addBox(ctx, pavW * 1.04, 0.0080, pavD * 0.62, 'windowAmber', x, topDeckY + 0.006, z, 0, yaw, 0);
        const roofY = topDeckY + 0.003 + pavH;
        addBox(ctx, wBase * 1.14, 0.0038, wBase * 0.92, 'slateRoof', x, roofY - 0.001, z, 0, yaw, 0);
        addGableRoof(ctx, wBase * 1.08, wBase * 0.84, 0.012, 'slateRoof', x, roofY + 0.0022, z, yaw);
        addBox(ctx, wBase * 1.10, 0.0036, 0.0052, 'terracotta', x, roofY + 0.013, z, 0, yaw, 0);
        for (const endSgn of [-1, 1]) {
          const [ex, ez] = localToWorld(endSgn * wBase * 0.54, 0);
          addBox(ctx, 0.0048, 0.0055, 0.0055, 'terracotta', ex, roofY + 0.0145, ez, 0, yaw, 0);
        }
      } else if (opts.hasBrazier) {
        // Low watchtower stair-head & warm glowing Ming signal-fire beacon brazier
        const [sx, sz] = localToWorld(-wBase * 0.14, -wBase * 0.14);
        addBox(ctx, wBase * 0.30, 0.009, wBase * 0.28, 'graniteLt', sx, topDeckY + 0.003, sz, 0, yaw, 0);
        const [fxB, fzB] = localToWorld(wBase * 0.16, wBase * 0.12);
        addBox(ctx, 0.0075, 0.0048, 0.0075, 'ironDark', fxB, topDeckY + 0.003, fzB, 0, yaw, 0);
        addSphere(ctx, 0.0056, 6, 4, 'lanternWarm', fxB, topDeckY + 0.0095, fzB);
      }
    };

    // JUST 2 compact, low, widely separated square Ming watchtowers (left shoulder + upper-right crest)!
    // ZERO central giant stacked tower — the sweeping crenellated wall dominates 100% of the center!
    const t1 = pts[1];
    const t2 = pts[5];
    addMingWatchtower(t1[0], t1[1], t1[2], 0.031, 0.040, -VIEW_YAW + 0.06, { hasBrazier: true });
    addMingWatchtower(t2[0], t2[1], t2[2], 0.035, 0.044, -VIEW_YAW - 0.08, { hasMingRoof: true });

    // 4. Delicate dark-green & autumn mountain pines tucked cleanly on the back slopes
    //    so nothing ever blocks the wide horizontal sweeping Great Wall!
    const pineSpecs = [
      [-0.104, -0.052, 0.012, 0.60],
      [-0.036, -0.056, 0.020, 0.64],
      [ 0.030, -0.058, 0.022, 0.62],
      [ 0.096, -0.054, 0.024, 0.58],
      [ 0.052,  0.040, 0.010, 0.48]
    ];
    for (const [ps, pd, py, sc] of pineSpecs) {
      const [px, pz] = ridgeToModel(ps, pd);
      addTree(ctx, 'pine', px, py, pz, sc);
    }
    if (hi) {
      for (const [ps, pd, py, sc] of [[-0.062, 0.042, 0.010, 0.46], [0.138, 0.034, 0.012, 0.46]]) {
        const [px, pz] = ridgeToModel(ps, pd);
        addTree(ctx, 'pine', px, py, pz, sc);
      }
    }
  },

  // 33. BASÍLICA DE LA SAGRADA FAMÍLIA (ES)
  sagrada_familia(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.184, 0.018, 0.152, 'travertine', 0, 0, 0);
    addBox(ctx, 0.136, 0.092, 0.102, 'sandstone', 0, 0.018, 0);
    addBox(ctx, 0.080, 0.060, 0.108, 'windowAmber', 0, 0.032, 0);
    const spires = [
      [-0.052,  0.036, 0.198], [-0.018,  0.042, 0.224],
      [ 0.018,  0.042, 0.224], [ 0.052,  0.036, 0.198],
      [-0.040, -0.034, 0.184], [ 0.040, -0.034, 0.184]
    ];
    for (const [sx, sz, sh] of spires) {
      addCone(ctx, 0.016, sh, hi ? 10 : 7, 'travertine', sx, 0.076, sz);
      addSphere(ctx, 0.0075, 6, 4, 'gold', sx, 0.076 + sh, sz);
    }
    addCone(ctx, 0.028, 0.264, hi ? 12 : 8, 'sandstone', 0, 0.082, -0.006);
    addPoly(ctx, 'octa', 0.014, 'torchGold', 0, 0.354, -0.006);
  },

  // 34. HAGIA SOPHIA (TR)
  hagia_sophia(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.204, 0.016, 0.182, 'limestone', 0, 0, 0);
    addBox(ctx, 0.134, 0.096, 0.126, 'roseStone', 0, 0.016, 0);
    const dSegs = hi ? 14 : 8;
    addDome(ctx, 0.044, 0.82, dSegs, 5, 'slateRoof', 0, 0.108,  0.044);
    addDome(ctx, 0.044, 0.82, dSegs, 5, 'slateRoof', 0, 0.108, -0.044);
    addCyl(ctx, 0.058, 0.060, 0.030, dSegs, 'marbleWarm', 0, 0.110, 0);
    addCyl(ctx, 0.062, 0.062, 0.012, dSegs, 'windowAmber', 0, 0.116, 0);
    addDome(ctx, 0.060, 0.92, dSegs, 6, 'slateRoof', 0, 0.138, 0);
    addCyl(ctx, 0.0025, 0.004, 0.028, 5, 'gold', 0, 0.194, 0);
    const corners = [[-0.082, -0.072], [0.082, -0.072], [-0.082, 0.072], [0.082, 0.072]];
    for (const [mx, mz] of corners) {
      addCyl(ctx, 0.0085, 0.0115, 0.196, hi ? 8 : 5, 'marbleWarm', mx, 0.016, mz);
      addCyl(ctx, 0.013, 0.013, 0.008, hi ? 8 : 5, 'lanternWarm', mx, 0.162, mz);
      addCone(ctx, 0.0095, 0.062, hi ? 8 : 5, 'slateRoof', mx, 0.212, mz);
    }
  },

  // 35. PETRA TREASURY — AL-KHAZNEH (JO)
  petra_treasury(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 18 : 10, 'sandstone', 0, 0, 0);
    addBox(ctx, 0.196, 0.264, 0.086, 'roseStone', 0, 0.012, -0.036);
    addPoly(ctx, 'icosa', 0.062, 'terracotta', -0.080, 0.248, -0.034, 1.0, 0.85, 0.75);
    addPoly(ctx, 'icosa', 0.060, 'terracotta',  0.080, 0.242, -0.034, 1.0, 0.85, 0.75);
    for (const cx of [-0.052, -0.020, 0.020, 0.052]) {
      addCyl(ctx, 0.007, 0.008, 0.098, hi ? 8 : 6, 'sandstone', cx, 0.016, 0.018);
    }
    addBox(ctx, 0.130, 0.015, 0.024, 'roseStone', 0, 0.112, 0.016);
    addPyramid(ctx, 0.048, 0.028, 'sandstone', 0, 0.126, 0.016);
    addCyl(ctx, 0.023, 0.025, 0.068, hi ? 12 : 8, 'sandstone', 0, 0.138, 0.016);
    addCone(ctx, 0.025, 0.038, hi ? 12 : 8, 'roseStone', 0, 0.206, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone', -0.048, 0.138, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone',  0.048, 0.138, 0.016);
    addBox(ctx, 0.028, 0.058, 0.012, 'archShadow', 0, 0.016, 0.011);
    addBox(ctx, 0.018, 0.042, 0.014, 'lanternWarm', 0, 0.018, 0.012);
  },

  // 36. SAINT BASIL'S CATHEDRAL (RU)
  st_basils(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.184, 0.026, 0.184, 'brick', 0, 0, 0);
    addBox(ctx, 0.148, 0.052, 0.148, 'marbleWarm', 0, 0.026, 0);
    const oSegs = hi ? 10 : 6;
    addCyl(ctx, 0.028, 0.034, 0.094, 8, 'crimson', 0, 0.078, 0);
    addCone(ctx, 0.032, 0.114, 8, 'crimson', 0, 0.172, 0);
    addOnionDome(ctx, 0.020, 0.052, oSegs, 'gold', 0, 0.280, 0);
    const chapels = [
      { x:  0.000, z:  0.058, h: 0.118, r: 0.028, mat: 'cobalt' },
      { x:  0.056, z:  0.014, h: 0.126, r: 0.026, mat: 'emerald' },
      { x: -0.056, z:  0.014, h: 0.126, r: 0.026, mat: 'vermilion' },
      { x:  0.042, z: -0.050, h: 0.112, r: 0.024, mat: 'turquoise' },
      { x: -0.042, z: -0.050, h: 0.112, r: 0.024, mat: 'gold' }
    ];
    for (const c of chapels) {
      addCyl(ctx, 0.016, 0.021, c.h, hi ? 8 : 5, 'marble', c.x, 0.052, c.z);
      addOnionDome(ctx, c.r, c.r * 2.25, oSegs, c.mat, c.x, 0.052 + c.h - 0.004, c.z);
    }
    addBox(ctx, 0.030, 0.028, 0.012, 'windowAmber', 0, 0.046, 0.074);
    addBox(ctx, 0.012, 0.028, 0.030, 'windowAmber', 0.074, 0.046, 0);
  },

  // 37. NEUSCHWANSTEIN CASTLE (DE)
  neuschwanstein(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.138, 0.080, 0.068, hi ? 14 : 8, 'granite', 0, 0, 0);
    addTree(ctx, 'pine', -0.086, 0.018, 0.052, 0.95);
    addTree(ctx, 'pine',  0.084, 0.016, 0.048, 0.90);
    addBox(ctx, 0.148, 0.082, 0.066, 'whitewash', -0.008, 0.062, 0);
    addGableRoof(ctx, 0.152, 0.070, 0.046, 'slateBlue', -0.008, 0.144, 0, 0);
    addBox(ctx, 0.096, 0.020, 0.070, 'windowAmber', -0.008, 0.098, 0);
    const tSegs = hi ? 12 : 8;
    addCyl(ctx, 0.023, 0.025, 0.178, tSegs, 'whitewash', -0.060, 0.062, -0.014);
    addCone(ctx, 0.030, 0.094, tSegs, 'slateBlue', -0.060, 0.240, -0.014);
    addCyl(ctx, 0.019, 0.021, 0.152, tSegs, 'whitewash',  0.056, 0.062,  0.014);
    addCone(ctx, 0.026, 0.080, tSegs, 'slateBlue',  0.056, 0.214,  0.014);
    addBox(ctx, 0.042, 0.092, 0.044, 'brick', 0.066, 0.058, -0.020);
  },

  // 38. BRANDENBURG GATE (DE)
  brandenburg_gate(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.236, 0.018, 0.108, 'limestone', 0, 0, 0);
    for (const cx of [-0.082, -0.049, -0.017, 0.017, 0.049, 0.082]) {
      addCyl(ctx, 0.0088, 0.0105, 0.140, hi ? 8 : 6, 'travertine', cx, 0.018,  0.020);
      addCyl(ctx, 0.0088, 0.0105, 0.140, hi ? 8 : 6, 'travertine', cx, 0.018, -0.020);
    }
    addBox(ctx, 0.034, 0.096, 0.068, 'travertine', -0.106, 0.018, 0);
    addBox(ctx, 0.034, 0.096, 0.068, 'travertine',  0.106, 0.018, 0);
    addBox(ctx, 0.198, 0.030, 0.068, 'travertine', 0, 0.158, 0);
    addBox(ctx, 0.102, 0.030, 0.052, 'limestone',  0, 0.188, 0);
    addBox(ctx, 0.064, 0.032, 0.024, 'verdigris',  0, 0.218, 0);
    addSphere(ctx, 0.013, 6, 4, 'gold', 0, 0.254, 0);
    addBox(ctx, 0.162, 0.010, 0.042, 'windowAmber', 0, 0.152, 0);
  },

  // 39. THE MATTERHORN (CH)
  matterhorn(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addTree(ctx, 'snowPine', -0.086, 0.012, 0.066, 0.90);
    addTree(ctx, 'snowPine',  0.082, 0.012, 0.070, 0.90);
    addCone(ctx, 0.114, 0.276, 4, 'granite', 0, 0.012, -0.010, 0, 0.35, -0.09);
    addCone(ctx, 0.082, 0.208, 4, 'snow', 0.010, 0.082, -0.005, 0.03, 0.35, -0.10);
    addCone(ctx, 0.066, 0.144, 4, 'basalt', -0.064, 0.012, 0.014, 0, 0.8, 0.12);
    addBox(ctx, 0.030, 0.020, 0.024, 'woodWarm', 0.026, 0.014, 0.084);
    addBox(ctx, 0.016, 0.010, 0.026, 'windowAmber', 0.026, 0.018, 0.084);
    addGableRoof(ctx, 0.034, 0.028, 0.016, 'snow', 0.026, 0.034, 0.084, 0);
  },

  // 40. RAPA NUI MOAI STATUES (CL)
  moai_statues(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 12, 'olive', 0, 0, 0);
    addBox(ctx, 0.214, 0.032, 0.082, 'basalt', 0, 0.014, -0.008);
    const moaiSpecs = [
      { x: -0.066, h: 0.168, s: 0.92, pukao: false },
      { x:  0.000, h: 0.210, s: 1.10, pukao: true },
      { x:  0.066, h: 0.176, s: 0.96, pukao: false }
    ];
    for (const m of moaiSpecs) {
      addBox(ctx, 0.040 * m.s, m.h * 0.44, 0.034 * m.s, 'granite', m.x, 0.046, -0.008);
      addBox(ctx, 0.034 * m.s, m.h * 0.56, 0.036 * m.s, 'graniteLt', m.x, 0.046 + m.h * 0.42, -0.006, -0.06, 0, 0);
      addBox(ctx, 0.036 * m.s, 0.012 * m.s, 0.015 * m.s, 'granite', m.x, 0.046 + m.h * 0.84, 0.013 * m.s);
      addBox(ctx, 0.010 * m.s, 0.036 * m.s, 0.015 * m.s, 'graniteLt', m.x, 0.046 + m.h * 0.58, 0.015 * m.s, 0.16, 0, 0);
      if (m.pukao) {
        addCyl(ctx, 0.020, 0.022, 0.026, hi ? 12 : 8, 'terracotta', m.x, 0.046 + m.h * 0.98, -0.006);
      }
    }
    addSphere(ctx, 0.008, 6, 5, 'lanternWarm', 0, 0.024, 0.064);
  },

  // 41. PETRONAS TWIN TOWERS (MY)
  petronas_towers(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.132, 0.138, 0.014, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.176, 0.026, 0.096, 'glassSky', 0, 0.012, 0);
    const tSegs = hi ? 12 : 6;
    for (const tx of [-0.046, 0.046]) {
      addCyl(ctx, 0.028, 0.033, 0.162, tSegs, 'titanium', tx, 0.036, 0);
      addCyl(ctx, 0.031, 0.031, 0.012, tSegs, 'beaconCyan', tx, 0.090, 0);
      addCyl(ctx, 0.031, 0.031, 0.012, tSegs, 'windowAmber', tx, 0.152, 0);
      addCyl(ctx, 0.022, 0.026, 0.060, tSegs, 'glassSky', tx, 0.198, 0);
      addCyl(ctx, 0.015, 0.019, 0.040, tSegs, 'titanium', tx, 0.258, 0);
      addCone(ctx, 0.009, 0.062, tSegs, 'titanium', tx, 0.298, 0);
      addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', tx, 0.360, 0);
    }
    addBox(ctx, 0.074, 0.014, 0.018, 'titanium', 0, 0.148, 0);
    addBox(ctx, 0.060, 0.008, 0.020, 'beaconCyan', 0, 0.151, 0);
    addStrut(ctx, [-0.044, 0.116, 0], [0, 0.150, 0], 0.005, 0.006, 'steel');
    addStrut(ctx, [ 0.044, 0.116, 0], [0, 0.150, 0], 0.005, 0.006, 'steel');
  },

  // 42. KOREAN JOSEON PALACE — GYEONGBOKGUNG (KR)
  korean_palace(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.204, 0.022, 0.154, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.170, 0.022, 0.124, 'limestone', 0, 0.022, 0);
    addBox(ctx, 0.038, 0.040, 0.028, 'marbleWarm', 0, 0.002, 0.074, -0.35, 0, 0);
    addCyl(ctx, 0.007, 0.009, 0.028, 6, 'graniteLt', -0.076, 0.022, 0.066);
    addCyl(ctx, 0.007, 0.009, 0.028, 6, 'graniteLt',  0.076, 0.022, 0.066);
    addBox(ctx, 0.132, 0.070, 0.088, 'vermilion', 0, 0.044, 0);
    addBox(ctx, 0.104, 0.034, 0.092, 'windowAmber', 0, 0.060, 0);
    addBox(ctx, 0.144, 0.011, 0.098, 'verdigris', 0, 0.110, 0);
    addPyramid(ctx, 0.100, 0.054, 'slateRoof', 0, 0.118, 0);
    addBox(ctx, 0.090, 0.048, 0.060, 'vermilion', 0, 0.156, 0);
    addBox(ctx, 0.068, 0.024, 0.064, 'windowAmber', 0, 0.168, 0);
    addBox(ctx, 0.100, 0.009, 0.068, 'verdigris', 0, 0.200, 0);
    addPyramid(ctx, 0.076, 0.060, 'slateRoof', 0, 0.206, 0);
    addBox(ctx, 0.074, 0.009, 0.011, 'gold', 0, 0.264, 0);
    addTree(ctx, 'pine', -0.088, 0.022, -0.054, 0.85);
    if (hi) addTree(ctx, 'pine', 0.088, 0.022, -0.054, 0.80);
  },

  // 43. MOUNT KILIMANJARO (TZ)
  kilimanjaro(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'savannaGrass', 0, 0, 0);
    addVolcanoCone(ctx, 0.136, 0.050, 0.242, hi ? 20 : 12, 'adobe', 0, 0.010, -0.008);
    addCone(ctx, 0.054, 0.144, 6, 'basalt', 0.066, 0.010, -0.024);
    addVolcanoCone(ctx, 0.086, 0.054, 0.088, hi ? 20 : 12, 'snow', 0, 0.170, -0.008);
    addCyl(ctx, 0.050, 0.053, 0.012, hi ? 18 : 12, 'iceBlue', 0, 0.254, -0.008);
    addTree(ctx, 'acacia', -0.070, 0.012, 0.076, 1.00);
    addTree(ctx, 'acacia',  0.064, 0.012, 0.080, 0.85);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', 0.012, 0.022, 0.098);
  },

  // 44. MARINA BAY SANDS & GARDENS WATERFRONT (SG)
  marina_bay_sands(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.214, 0.018, 0.122, 'graniteLt', 0, 0.010, 0);
    for (const tx of [-0.060, 0, 0.060]) {
      addBox(ctx, 0.035, 0.208, 0.046, 'glassSky', tx, 0.026, -0.014, 0.05, 0, 0);
      addBox(ctx, 0.038, 0.013, 0.048, 'windowAmber', tx, 0.112, -0.014, 0.05, 0, 0);
      addBox(ctx, 0.038, 0.013, 0.048, 'beaconCyan', tx, 0.174, -0.014, 0.05, 0, 0);
    }
    // Overhanging boat-shaped SkyPark + Infinity Pool
    addBox(ctx, 0.218, 0.018, 0.056, 'titanium', 0.002, 0.234, -0.008);
    addCone(ctx, 0.028, 0.040, 6, 'titanium', 0.111, 0.243, -0.008, 0, 0, -HALF_PI);
    addBox(ctx, 0.184, 0.009, 0.026, 'turquoise', 0.002, 0.250, -0.008);
    // Glowing Gardens by the Bay Supertrees!
    for (const [sx, sz, sh] of [[-0.072, 0.054, 0.102], [0.068, 0.058, 0.088]]) {
      addCyl(ctx, 0.007, 0.011, sh, 7, 'emerald', sx, 0.026, sz);
      addCyl(ctx, 0.025, 0.009, 0.020, 8, 'violetBloom', sx, 0.026 + sh - 0.004, sz);
      addCyl(ctx, 0.028, 0.028, 0.006, 8, 'beaconCyan', sx, 0.026 + sh + 0.014, sz);
    }
  },

  // 45. VICTORIA / IGUAZÚ / NIAGARA FALLS (ZM / ZW / AR / BR / CA)
  victoria_iguazu_falls(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.018, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.200, 0.204, 0.080, 'basalt', 0, 0.016, -0.046);
    addBox(ctx, 0.064, 0.194, 0.104, 'basalt', -0.084, 0.016, 0.008);
    addBox(ctx, 0.064, 0.194, 0.104, 'basalt',  0.084, 0.016, 0.008);
    addBox(ctx, 0.204, 0.026, 0.084, 'emerald', 0, 0.220, -0.046);
    addBox(ctx, 0.112, 0.010, 0.074, 'turquoise', 0, 0.240, -0.042);
    addTree(ctx, 'tropical', -0.082, 0.212, 0.014, 1.00);
    addTree(ctx, 'tropical',  0.082, 0.212, 0.014, 1.00);
    for (const wx of [-0.042, 0, 0.042]) {
      addBox(ctx, 0.032, 0.224, 0.016, 'waterFoam', wx, 0.018, 0.002);
      addBox(ctx, 0.020, 0.222, 0.020, 'turquoise', wx, 0.018, 0.004);
    }
    addPoly(ctx, 'icosa', 0.028, 'waterFoam', -0.032, 0.028, 0.040, 1.35, 0.65, 1.0);
    addPoly(ctx, 'icosa', 0.030, 'waterFoam',  0.028, 0.030, 0.042, 1.35, 0.65, 1.0);
    addSphere(ctx, 0.010, 6, 4, 'beaconCyan', 0, 0.030, 0.056);
  },

  // 46. TABLE MOUNTAIN (ZA)
  table_mountain(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.126, 0.138, 0.028, hi ? 16 : 10, 'olive', 0, 0.012, 0);
    addBox(ctx, 0.184, 0.176, 0.090, 'travertine', 0, 0.038, -0.006);
    addBox(ctx, 0.188, 0.016, 0.094, 'sandstone',  0, 0.210, -0.006);
    addCone(ctx, 0.048, 0.142, 6, 'granite',   -0.096, 0.030, 0.014);
    addCone(ctx, 0.040, 0.118, 6, 'graniteLt',  0.096, 0.030, 0.024);
    addPoly(ctx, 'icosa', 0.038, 'snow', -0.042, 0.232, -0.002, 1.45, 0.42, 1.1);
    addPoly(ctx, 'icosa', 0.042, 'snow',  0.018, 0.236,  0.004, 1.55, 0.45, 1.1);
    addPoly(ctx, 'icosa', 0.032, 'snow',  0.066, 0.224,  0.016, 1.25, 0.40, 0.9);
    addBox(ctx, 0.052, 0.016, 0.018, 'windowAmber', 0, 0.038, 0.080);
  },

  // 47. TOWER BRIDGE & TOWER OF LONDON (GB)
  tower_bridge(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'oceanDeep', 0, 0, 0);
    for (const tx of [-0.066, 0.066]) {
      addBox(ctx, 0.040, 0.028, 0.060, 'granite', tx, 0.010, 0);
      addBox(ctx, 0.040, 0.178, 0.042, 'limestone', tx, 0.036, 0);
      addBox(ctx, 0.043, 0.020, 0.045, 'windowAmber', tx, 0.130, 0);
      addPyramid(ctx, 0.028, 0.072, 'slateBlue', tx, 0.214, 0);
    }
    addBox(ctx, 0.132, 0.016, 0.026, 'steel', 0, 0.182, 0);
    addBox(ctx, 0.264, 0.012, 0.032, 'cobalt', 0, 0.068, 0);
    addStrut(ctx, [-0.130, 0.076,  0.015], [-0.066, 0.194,  0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [ 0.130, 0.076,  0.015], [ 0.066, 0.194,  0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [-0.130, 0.076, -0.015], [-0.066, 0.194, -0.015], 0.005, 0.005, 'cobalt');
    addStrut(ctx, [ 0.130, 0.076, -0.015], [ 0.066, 0.194, -0.015], 0.005, 0.005, 'cobalt');
  },

  // 48. FLORENCE DUOMO — SANTA MARIA DEL FIORE (IT)
  florence_duomo(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.214, 0.016, 0.152, 'limestone', 0, 0, 0);
    addBox(ctx, 0.154, 0.094, 0.102, 'marble', -0.016, 0.016, 0);
    addCyl(ctx, 0.062, 0.064, 0.058, 8, 'marbleWarm', 0.018, 0.098, 0);
    addCyl(ctx, 0.067, 0.067, 0.014, 8, 'windowAmber', 0.018, 0.122, 0);
    // Brunelleschi's ribbed 8-sided terracotta cupola
    addCone(ctx, 0.065, 0.112, 8, 'terracotta', 0.018, 0.154, 0);
    addCyl(ctx, 0.014, 0.017, 0.048, 8, 'marble', 0.018, 0.260, 0);
    addSphere(ctx, 0.010, 6, 5, 'gold', 0.018, 0.312, 0);
    // Giotto's Campanile
    addBox(ctx, 0.032, 0.244, 0.032, 'marble', -0.078, 0.016, 0.042);
    addBox(ctx, 0.035, 0.026, 0.035, 'windowAmber', -0.078, 0.218, 0.042);
  },

  // 49. VENICE GRAND CANAL & PIAZZA SAN MARCO (IT)
  venice_campanile(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.012, hi ? 18 : 10, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.178, 0.016, 0.152, 'marbleWarm', 0, 0.010, -0.008);
    addBox(ctx, 0.108, 0.072, 0.078, 'marble', 0.028, 0.026, -0.028);
    const dSegs = hi ? 12 : 7;
    addDome(ctx, 0.028, 1.15, dSegs, 5, 'gold', 0.028, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris', -0.004, 0.098, -0.028);
    addDome(ctx, 0.020, 1.15, dSegs, 4, 'verdigris',  0.060, 0.098, -0.028);
    addBox(ctx, 0.040, 0.208, 0.040, 'brick', -0.052, 0.026, 0.020);
    addBox(ctx, 0.043, 0.036, 0.043, 'marble', -0.052, 0.232, 0.020);
    addBox(ctx, 0.046, 0.022, 0.046, 'windowAmber', -0.052, 0.238, 0.020);
    addPyramid(ctx, 0.028, 0.084, 'terracotta', -0.052, 0.268, 0.020);
    addSphere(ctx, 0.008, 6, 4, 'gold', -0.052, 0.354, 0.020);
    addTorus(ctx, 0.034, 0.008, 5, hi ? 12 : 8, 'marble', 0.026, 0.012, 0.078, 0, 0, 0, Math.PI);
  },

  // 50. MONT-SAINT-MICHEL TIDAL ABBEY (FR)
  mont_saint_michel(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 22 : 14, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.108, 0.122, 0.038, hi ? 16 : 12, 'granite', 0, 0.010, 0);
    addCyl(ctx, 0.084, 0.098, 0.052, hi ? 14 : 10, 'limestone', 0, 0.048, 0);
    addCyl(ctx, 0.060, 0.072, 0.056, hi ? 14 : 10, 'travertine', 0, 0.100, 0);
    addCyl(ctx, 0.064, 0.064, 0.014, hi ? 14 : 10, 'windowAmber', 0, 0.074, 0);
    addBox(ctx, 0.078, 0.062, 0.050, 'limestone', 0, 0.154, 0);
    addGableRoof(ctx, 0.082, 0.054, 0.034, 'slateRoof', 0, 0.216, 0, 0);
    addCone(ctx, 0.016, 0.118, 8, 'slateBlue', 0, 0.230, 0);
    addSphere(ctx, 0.008, 6, 5, 'gold', 0, 0.350, 0);
  },

  // 51. ULURU / AYERS ROCK (AU)
  uluru_rock(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.014, hi ? 20 : 12, 'sandstone', 0, 0, 0);
    const core = addCyl(ctx, 0.098, 0.118, 0.194, hi ? 18 : 12, 'roseStone', 0, 0.012, 0);
    core.scale.set(1.18, 1, 0.72);
    const crown = addCyl(ctx, 0.082, 0.098, 0.044, hi ? 18 : 12, 'terracotta', 0, 0.204, 0);
    crown.scale.set(1.15, 1, 0.68);
    addBox(ctx, 0.024, 0.184, 0.020, 'terracottaDk', -0.056, 0.014, 0.066, -0.18,  0.20, 0);
    addBox(ctx, 0.024, 0.184, 0.020, 'terracottaDk',  0.040, 0.014, 0.068, -0.18, -0.15, 0);
    addTree(ctx, 'acacia', -0.080, 0.014, 0.084, 0.85);
    addSphere(ctx, 0.008, 6, 4, 'lanternWarm', 0.076, 0.022, 0.082);
  },

  // 52. DUTCH WINDMILL — KINDERDIJK (NL)
  dutch_windmill(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 20 : 12, 'emerald', 0, 0, 0);
    addBox(ctx, 0.214, 0.008, 0.042, 'turquoise', 0, 0.010, 0.078);
    addCyl(ctx, 0.038, 0.074, 0.196, 8, 'woodWarm', 0, 0.014, -0.012);
    addDome(ctx, 0.042, 1.15, hi ? 12 : 8, 5, 'slateRoof', 0, 0.206, -0.012);
    addBox(ctx, 0.020, 0.024, 0.016, 'windowAmber', 0, 0.084, 0.052);
    const sailHub = new THREE.Group();
    sailHub.position.set(0, 0.214, 0.032);
    sailHub.rotation.z = 0.42;
    const subCtx = { ...ctx, group: sailHub };
    addCyl(subCtx, 0.010, 0.010, 0.022, 6, 'ironDark', 0, 0, -0.006, HALF_PI, 0, 0);
    addBox(subCtx, 0.242, 0.016, 0.006, 'whitewash', 0, -0.008, 0.006);
    addBox(subCtx, 0.016, 0.242, 0.006, 'whitewash', 0, -0.121, 0.006);
    addBox(subCtx, 0.246, 0.007, 0.008, 'woodDark',  0, -0.0035, 0.008);
    addBox(subCtx, 0.007, 0.246, 0.008, 'woodDark',  0, -0.123, 0.008);
    ctx.group.add(sailHub);
  },

  // 53. BOROBUDUR TEMPLE (ID)
  borobudur(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.196, 0.036, 0.196, 'basalt',  0, 0.012, 0);
    addBox(ctx, 0.156, 0.034, 0.156, 'granite', 0, 0.048, 0);
    addBox(ctx, 0.118, 0.032, 0.118, 'basalt',  0, 0.082, 0);
    addCyl(ctx, 0.076, 0.082, 0.024, hi ? 16 : 10, 'granite', 0, 0.114, 0);
    const stupaN = hi ? 8 : 6;
    for (let i = 0; i < stupaN; i++) {
      const a = (i / stupaN) * TWO_PI;
      addCone(ctx, 0.013, 0.042, 6, 'graniteLt', Math.cos(a) * 0.058, 0.136, Math.sin(a) * 0.058);
    }
    addStupaBell(ctx, 0.038, 0.134, hi ? 14 : 8, 'basalt', 0, 0.136, 0);
    addCyl(ctx, 0.025, 0.025, 0.008, 8, 'lanternWarm', 0, 0.140, 0);
  },

  // 54. SHWEDAGON PAGODA (MM)
  shwedagon_pagoda(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.134, 0.140, 0.022, hi ? 18 : 10, 'marbleWarm', 0, 0, 0);
    addCyl(ctx, 0.102, 0.108, 0.026, hi ? 18 : 10, 'gold', 0, 0.022, 0);
    addStupaBell(ctx, 0.072, 0.268, hi ? 18 : 10, 'gold', 0, 0.046, 0);
    addSphere(ctx, 0.012, 6, 5, 'torchGold', 0, 0.320, 0);
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI + Math.PI * 0.25;
      addCone(ctx, 0.020, 0.084, 7, 'gold', Math.cos(a) * 0.088, 0.022, Math.sin(a) * 0.088);
    }
    addBox(ctx, 0.030, 0.028, 0.014, 'lanternWarm', 0, 0.024, 0.090);
  },

  // 55. MOUNT EVEREST / SAGARMATHA (NP)
  mount_everest(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'granite', 0, 0, 0);
    addCone(ctx, 0.102, 0.292, 6, 'basalt', 0, 0.012, -0.010, 0, 0.2, 0);
    addCone(ctx, 0.074, 0.226, 6, 'snow', 0.008, 0.078, -0.004, 0, 0.2, 0);
    addCone(ctx, 0.062, 0.184, 6, 'graniteLt', -0.064, 0.012, 0.028);
    addCone(ctx, 0.054, 0.168, 6, 'snow',       0.064, 0.012, 0.022);
    addPoly(ctx, 'icosa', 0.030, 'iceBlue', -0.050, 0.028, 0.076, 1.3, 0.65, 1.0);
    addPoly(ctx, 'icosa', 0.026, 'snow',     0.054, 0.026, 0.070, 1.2, 0.60, 1.0);
    addCone(ctx, 0.016, 0.064, 6, 'snow', 0.030, 0.292, -0.010, 0, 0, -1.25);
    addCone(ctx, 0.018, 0.024, 5, 'torchGold', -0.016, 0.014, 0.088);
    addCyl(ctx, 0.003, 0.003, 0.050, 5, 'vermilion', 0.016, 0.014, 0.090);
  },

  // 56. FLOATING TORII — ITSUKUSHIMA SHRINE (JP)
  floating_torii(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.104, 0.0035, 4, hi ? 20 : 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    for (const px of [-0.060, 0.060]) {
      addCyl(ctx, 0.013, 0.016, 0.228, hi ? 10 : 6, 'vermilion', px, 0.012, 0);
      addCyl(ctx, 0.007, 0.008, 0.128, 6, 'vermilion', px, 0.012,  0.028);
      addCyl(ctx, 0.007, 0.008, 0.128, 6, 'vermilion', px, 0.012, -0.028);
      addBox(ctx, 0.014, 0.011, 0.068, 'vermilion', px, 0.130, 0);
    }
    addBox(ctx, 0.192, 0.015, 0.018, 'vermilion', 0, 0.184, 0);
    addBox(ctx, 0.026, 0.036, 0.014, 'gold',      0, 0.196, 0);
    addBox(ctx, 0.218, 0.020, 0.024, 'vermilion', 0, 0.232, 0);
    addBox(ctx, 0.232, 0.013, 0.028, 'ironDark',  0, 0.250, 0);
    addCyl(ctx, 0.010, 0.014, 0.048, 6, 'graniteLt', 0.088, 0.012, 0.060);
    addSphere(ctx, 0.011, 6, 4, 'lanternWarm', 0.088, 0.068, 0.060);
  },

  // 57. POTALA PALACE, LHASA (CN)
  potala_palace(ctx) {
    const hi = ctx.hi;
    addVolcanoCone(ctx, 0.140, 0.104, 0.072, hi ? 14 : 8, 'granite', 0, 0, 0);
    addBox(ctx, 0.204, 0.068, 0.098, 'whitewash', 0, 0.066, 0);
    addBox(ctx, 0.168, 0.052, 0.084, 'marble',    0, 0.132, -0.004);
    addBox(ctx, 0.154, 0.015, 0.088, 'windowAmber', 0, 0.098, 0);
    addBox(ctx, 0.092, 0.088, 0.072, 'crimson', 0, 0.182, -0.006);
    addBox(ctx, 0.068, 0.018, 0.076, 'windowAmber', 0, 0.220, -0.006);
    addPyramid(ctx, 0.040, 0.028, 'gold', -0.024, 0.268, -0.006);
    addPyramid(ctx, 0.040, 0.028, 'gold',  0.024, 0.268, -0.006);
  },

  // 58. GRAND CANYON NATIONAL PARK (US) — Museum-Grade Multi-Strata Layered Gorge, Winding Colorado River, Vishnu Temple Butte & Desert View Watchtower!
  grand_canyon(ctx) {
    const hi = ctx.hi;
    const R = hi ? 0.156 : 0.146;
    const segs = hi ? 28 : 16;

    // 1. Solid Dark Precambrian Bedrock Base (ZERO flat teal pool flooding the plinth!)
    addCyl(ctx, R, R + 0.004, 0.010, segs, 'basalt', 0, 0, 0);

    // S-curved meandering Colorado River centerline cutting boldly from front-left to back-right!
    const riverX = (z) => -0.040 * (z / R) + 0.024 * Math.sin((z / R) * Math.PI * 1.15);

    // Organic canyon headlands & side-canyon amphitheater alcoves along the stepped cliff walls
    const cliffWave = (z, side, stratumIdx) => {
      const t = z / R;
      const w1 = 0.0095 * Math.sin(t * 5.2 + side * 1.15 + stratumIdx * 0.24);
      const w2 = 0.0050 * Math.cos(t * 9.6 - side * 0.85 + stratumIdx * 0.36);
      return w1 + w2;
    };

    // 2. Slender Shimmering Turquoise-Emerald Colorado River Ribbon winding deep along the inner gorge floor!
    const nRiver = hi ? 24 : 8;
    const rRiver = R - 0.003;
    attachMesh(
      ctx,
      `gc_river_${q(R)}_${nRiver}`,
      () => {
        const leftPts = [];
        const rightPts = [];
        for (let i = 0; i <= nRiver; i++) {
          const z = -rRiver + (2 * rRiver * i) / nRiver;
          const xMax = Math.sqrt(Math.max(0.0001, rRiver * rRiver - z * z)) - 0.002;
          const cx = riverX(z);
          const halfW = 0.0105 + 0.0018 * Math.sin(z * 30);
          const xL = Math.max(-xMax, Math.min(xMax - 0.004, cx - halfW));
          const xR = Math.min(xMax, Math.max(xL + 0.004, cx + halfW));
          leftPts.push([xL, -z]);
          rightPts.push([xR, -z]);
        }
        const shape = new THREE.Shape();
        shape.moveTo(leftPts[0][0], leftPts[0][1]);
        for (let i = 1; i < leftPts.length; i++) shape.lineTo(leftPts[i][0], leftPts[i][1]);
        for (let i = rightPts.length - 1; i >= 0; i--) shape.lineTo(rightPts[i][0], rightPts[i][1]);
        shape.closePath();
        const g = new THREE.ExtrudeGeometry(shape, { depth: 0.0055, bevelEnabled: false });
        g.rotateX(-HALF_PI);
        g.computeVertexNormals();
        return g;
      },
      'turquoise',
      0, 0.009, 0
    );

    // Subtle crisp whitewater rapids foam glints along the river meanders
    if (hi) {
      for (const rz of [-0.088, -0.022, 0.044, 0.098]) {
        const rx = riverX(rz);
        const slope = (riverX(rz + 0.006) - riverX(rz - 0.006)) / 0.012;
        addBox(ctx, 0.0042, 0.0018, 0.016, 'waterFoam', rx, 0.0145, rz, 0, Math.atan(slope), 0);
      }
    }

    // 3. Six Authentic Stepped Arizona Geological Strata on BOTH North Rim (-X) and South Rim (+X)!
    //    (From dark Vishnu Schist inner gorge up through Tonto, Redwall, Supai, Coconino & Kaibab Rim!)
    const strata = [
      { yBot: 0.010, h: 0.032, halfW: 0.013, rOut: R,         mat: 'basalt'     }, // Vishnu Schist inner gorge
      { yBot: 0.042, h: 0.026, halfW: 0.030, rOut: R - 0.001, mat: 'adobe'      }, // Tonto Platform & Tapeats
      { yBot: 0.068, h: 0.042, halfW: 0.046, rOut: R - 0.002, mat: 'brick'      }, // Sheer Redwall Limestone cliff
      { yBot: 0.110, h: 0.034, halfW: 0.060, rOut: R - 0.003, mat: 'terracotta' }, // Supai Group crimson benches
      { yBot: 0.144, h: 0.024, halfW: 0.072, rOut: R - 0.004, mat: 'sandLight'  }, // Pale Coconino Sandstone band
      { yBot: 0.168, h: 0.028, halfW: 0.080, rOut: R - 0.005, mat: 'sandstone'  }  // Kaibab Limestone plateau rim
    ];

    const nSamples = hi ? 28 : 9;
    for (let sIdx = 0; sIdx < strata.length; sIdx++) {
      const st = strata[sIdx];
      const rO = st.rOut;
      for (const side of [-1, 1]) {
        const key = `gc_st_${sIdx}_${side > 0 ? 'R' : 'L'}_${q(R)}_${nSamples}`;
        // Extract the longest contiguous valid z-span where the cliff sits strictly inside the outer circle
        let bestRun = [];
        let curRun = [];
        for (let i = 0; i <= nSamples; i++) {
          const z = -(rO - 0.002) + (2 * (rO - 0.002) * i) / nSamples;
          const xCircle = Math.sqrt(Math.max(0, rO * rO - z * z));
          const wave = cliffWave(z, side, sIdx);
          if (side < 0) {
            const xOut = -xCircle;
            const xIn = riverX(z) - st.halfW + wave;
            if (xIn > xOut + 0.0065) {
              curRun.push({ z, xIn, xOut });
            } else {
              if (curRun.length > bestRun.length) bestRun = curRun;
              curRun = [];
            }
          } else {
            const xOut = xCircle;
            const xIn = riverX(z) + st.halfW - wave;
            if (xIn < xOut - 0.0065) {
              curRun.push({ z, xIn, xOut });
            } else {
              if (curRun.length > bestRun.length) bestRun = curRun;
              curRun = [];
            }
          }
        }
        if (curRun.length > bestRun.length) bestRun = curRun;
        if (bestRun.length < 3) continue;

        attachMesh(
          ctx,
          key,
          () => {
            const shape = new THREE.Shape();
            shape.moveTo(bestRun[0].xIn, -bestRun[0].z);
            for (let i = 1; i < bestRun.length; i++) {
              shape.lineTo(bestRun[i].xIn, -bestRun[i].z);
            }
            for (let i = bestRun.length - 1; i >= 0; i--) {
              shape.lineTo(bestRun[i].xOut, -bestRun[i].z);
            }
            shape.closePath();
            const g = new THREE.ExtrudeGeometry(shape, { depth: st.h, bevelEnabled: false });
            g.rotateX(-HALF_PI);
            g.computeVertexNormals();
            return g;
          },
          st.mat,
          0, st.yBot, 0
        );
      }
    }

    // 4. Iconic Multi-Strata Stepped Canyon Temple Butte (Vishnu Temple!) rising heroically on an inner terrace bend
    const bx = 0.036;
    const bz = -0.044;
    const bSegs = hi ? 7 : 6;
    addCyl(ctx, 0.027, 0.033, 0.032, bSegs, 'adobe',      bx, 0.010, bz, 0, 0.25, 0);
    addCyl(ctx, 0.022, 0.026, 0.042, bSegs, 'brick',      bx, 0.042, bz, 0, 0.40, 0);
    addCyl(ctx, 0.017, 0.021, 0.034, bSegs, 'terracotta', bx, 0.084, bz, 0, 0.15, 0);
    addCyl(ctx, 0.013, 0.016, 0.022, bSegs, 'sandLight',  bx, 0.118, bz, 0, 0.55, 0);
    addCyl(ctx, 0.005, 0.012, 0.024, bSegs, 'roseStone',  bx, 0.140, bz, 0, 0.30, 0);

    // Companion stepped canyon spire (Isis Temple spur) on opposite lower terrace bend for dramatic depth
    if (hi) {
      const ix = -0.042;
      const iz =  0.020;
      addCyl(ctx, 0.019, 0.024, 0.032, 6, 'adobe',      ix, 0.010, iz, 0, 0.5, 0);
      addCyl(ctx, 0.015, 0.018, 0.038, 6, 'brick',      ix, 0.042, iz, 0, 0.2, 0);
      addCyl(ctx, 0.011, 0.014, 0.026, 6, 'terracotta', ix, 0.080, iz, 0, 0.8, 0);
      addCyl(ctx, 0.005, 0.010, 0.018, 6, 'sandLight',  ix, 0.106, iz, 0, 0.4, 0);
    }

    // 5. Iconic South Rim Details — Miniature Stone Desert View Watchtower + Windswept Kaibab Pinyon Pines & Sagebrush!
    const wx = 0.104;
    const wz = 0.012;
    const wSegs = hi ? 10 : 6;
    addCyl(ctx, 0.0125, 0.0145, 0.006, wSegs, 'adobe',       wx, 0.195, wz);
    addCyl(ctx, 0.0092, 0.0120, 0.020, wSegs, 'sandstone',   wx, 0.201, wz);
    addCyl(ctx, 0.0096, 0.0096, 0.006, wSegs, 'windowAmber', wx, 0.214, wz);
    addCyl(ctx, 0.0086, 0.0095, 0.011, wSegs, 'travertine',  wx, 0.220, wz);
    addCyl(ctx, 0.0092, 0.0092, 0.003, wSegs, 'woodWarm',    wx, 0.231, wz);
    // Warm rim overlook dusk lantern perched at the South Rim viewpoint
    addSphere(ctx, 0.0046, 6, 4, 'lanternWarm', 0.102, 0.202, 0.028);

    // Windswept Arizona pinyon pines & arid juniper/sage patches along the sun-warmed Kaibab Plateau rims
    addTree(ctx, 'pine',  0.114, 0.195, -0.026, 0.48);
    addTree(ctx, 'pine',  0.108, 0.195,  0.044, 0.44);
    addTree(ctx, 'pine', -0.108, 0.195, -0.018, 0.50);
    addTree(ctx, 'pine', -0.110, 0.195,  0.024, 0.46);
    if (hi) {
      addTree(ctx, 'pine', -0.106, 0.195, -0.052, 0.44);
      addPoly(ctx, 'icosa', 0.0085, 'olive',  0.118, 0.198,  0.004, 1.45, 0.48, 1.30);
      addPoly(ctx, 'icosa', 0.0080, 'olive',  0.096, 0.198, -0.052, 1.35, 0.45, 1.25);
      addPoly(ctx, 'icosa', 0.0090, 'olive', -0.102, 0.198,  0.050, 1.40, 0.46, 1.25);
      addPoly(ctx, 'icosa', 0.0080, 'olive', -0.116, 0.198, -0.002, 1.30, 0.44, 1.20);
    }
  },

  // 59. DARVAZA GAS CRATER — "DOOR TO HELL" (TM) — Low-Rim Wide Glowing Fiery Karakum Desert Pit!
  darvaza_crater(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 26 : 14;
    // 1. Very low, broad sun-baked Karakum Desert plateau (h=0.018–0.024, rOuter=0.145)
    //    so from EVERY 3/4 camera angle the viewer looks straight DOWN into the blazing pit!
    addCyl(ctx, 0.144, 0.148, 0.008, segs, 'sandLight', 0, 0, 0);

    const rimKey = `darvaza_v17_rim_${segs}`;
    attachMesh(
      ctx,
      rimKey,
      () => {
        const pts = [
          new THREE.Vector2(0.145, 0.006), // broad flat outer Karakum desert floor
          new THREE.Vector2(0.126, 0.016), // very gentle low sand apron
          new THREE.Vector2(0.108, 0.024), // low jagged sandstone crater lip (ONLY y = 0.024!)
          new THREE.Vector2(0.100, 0.022), // crumbling scorched inner lip
          new THREE.Vector2(0.096, 0.008), // sheer collapsing inner crater cliff
          new THREE.Vector2(0.002, 0.004)  // wide deeply recessed pit floor (rInner = 0.098!)
        ];
        const g = new THREE.LatheGeometry(pts, segs);
        g.computeVertexNormals();
        return g;
      },
      'sandstone',
      0, 0, 0
    );

    // Subtle low rugged sandstone boulders along the outer perimeter (never blocking the glowing bowl!)
    const rimRocks = [
      [-0.116, 0.018,  0.032, 'adobe',        1.35, 0.45, 1.10],
      [ 0.114, 0.018, -0.038, 'terracottaDk', 1.25, 0.48, 1.15],
      [ 0.036, 0.019, -0.114, 'basalt',       1.40, 0.50, 1.05],
      [-0.044, 0.017,  0.112, 'sandstone',    1.25, 0.40, 1.00],
      [ 0.096, 0.017,  0.074, 'adobe',        1.20, 0.42, 1.10]
    ];
    for (const [rx, ry, rz, rm, sx, sy, sz] of rimRocks) {
      addPoly(ctx, 'icosa', 0.014, rm, rx, ry, rz, sx, sy, sz);
    }

    // Small nomadic desert yurt tucked cleanly at the back-left edge for dramatic scale
    addCyl(ctx, 0.012, 0.013, 0.010, 8, 'whitewash', -0.114, 0.009, -0.062);
    addCone(ctx, 0.014, 0.008, 8, 'travertineLt', -0.114, 0.019, -0.062);

    // 2. Charred dark basalt pit floor (y=0.004) + glowing concentric lava-crust fissure rings!
    addCyl(ctx, 0.097, 0.097, 0.005, segs, 'craterScorch', 0, 0.004, 0);
    // Glowing heat-cracked inner caldera crust & blazing golden hearth
    addCyl(ctx, 0.088, 0.092, 0.005, hi ? 22 : 12, 'lavaEmber', 0, 0.007, 0);
    addCyl(ctx, 0.056, 0.062, 0.006, hi ? 18 : 10, 'torchGold', 0, 0.010, 0);
    // Concentric incandescent lava-fissure rings & glowing inner wall collar
    addTorus(ctx, 0.092, 0.0048, 5, hi ? 22 : 12, 'lavaEmber', 0, 0.015, 0, HALF_PI, 0, 0);
    addTorus(ctx, 0.072, 0.0052, 5, hi ? 20 : 12, 'lavaEmber', 0, 0.013, 0, HALF_PI, 0, 0);
    addTorus(ctx, 0.044, 0.0058, 5, hi ? 18 : 10, 'torchGold', 0, 0.015, 0, HALF_PI, 0, 0);
    // Dark charred crust boulders scattered inside the pit for stark fiery contrast
    for (const [cx, cz, cs] of [[-0.056, 0.036, 0.013], [0.058, 0.028, 0.012], [-0.028, -0.060, 0.014], [0.044, -0.052, 0.012]]) {
      addPoly(ctx, 'dodeca', cs, 'craterScorch', cx, 0.013, cz, 1.35, 0.42, 1.15);
    }

    // 3. Vivid multi-layered rising flames (16 faceted fire tongues rising from y=0.008 up to y=0.092+,
    //    towering dramatically ABOVE the low 0.024 rim so EVERY angle screams fiery gas crater!)
    const flames = [
      // Central roaring golden-white & orange-red fire core
      [ 0.000,  0.000, 0.021, 0.084, 'torchGold',  0.05, -0.04],
      [-0.016,  0.014, 0.018, 0.072, 'lavaEmber',  0.10,  0.08],
      [ 0.018, -0.012, 0.017, 0.074, 'lavaEmber', -0.08, -0.09],
      [-0.012, -0.020, 0.015, 0.066, 'torchGold', -0.10,  0.06],
      [ 0.020,  0.018, 0.015, 0.062, 'torchGold',  0.09, -0.10],
      // Mid-ring swirling wall-of-fire tongues
      [-0.044,  0.018, 0.016, 0.058, 'lavaEmber',  0.12,  0.12],
      [ 0.046,  0.014, 0.016, 0.056, 'lavaEmber',  0.10, -0.14],
      [ 0.008,  0.048, 0.015, 0.054, 'torchGold',  0.14,  0.04],
      [-0.010, -0.048, 0.016, 0.056, 'lavaEmber', -0.14, -0.05],
      [-0.040, -0.036, 0.014, 0.050, 'torchGold', -0.12,  0.10],
      [ 0.042, -0.036, 0.014, 0.052, 'lavaEmber', -0.10, -0.12],
      // Outer rim-licking flames cresting clearly above the low crater edge
      [-0.070, -0.006, 0.012, 0.040, 'lavaEmber',  0.06,  0.16],
      [ 0.072, -0.008, 0.012, 0.042, 'torchGold', -0.06, -0.15],
      [-0.036,  0.064, 0.012, 0.038, 'lavaEmber',  0.15,  0.08],
      [ 0.038,  0.062, 0.012, 0.038, 'lavaEmber',  0.14, -0.10],
      [ 0.004, -0.072, 0.013, 0.042, 'lavaEmber', -0.16,  0.03]
    ];
    const flameCount = hi ? flames.length : 12;
    for (let i = 0; i < flameCount; i++) {
      const [fx, fz, fr, fh, fm, rx, rz] = flames[i];
      addCone(ctx, fr, fh, 5, fm, fx, 0.008, fz, rx, i * 0.7, rz);
    }

    // 4. Subtle billowing warm heat-smoke puffs drifting gracefully above the inferno
    addPoly(ctx, 'dodeca', 0.015, 'graniteLt',  -0.010, 0.112,  0.006, 1.35, 0.62, 1.20);
    addPoly(ctx, 'icosa',  0.019, 'marbleWarm',  0.012, 0.128, -0.010, 1.48, 0.58, 1.25);
    if (hi) {
      addPoly(ctx, 'icosa', 0.022, 'graniteLt',  0.030, 0.144, -0.022, 1.55, 0.54, 1.22);
    }
    // Emit a final lavaEmber glowing flare so globe night-glow inherits vibrant fiery orange-red
    addCone(ctx, 0.013, 0.052, 5, 'lavaEmber', -0.004, 0.012, 0.030, 0.08, 0.4, 0.04);
  },

  // 60. PITCH LAKE, LA BREA (TT) — Glossy Natural Obsidian-Asphalt Basin & Lush Trinidadian Jungle Rim!
  pitch_lake(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;
    // Lush emerald Trinidadian forest base disc
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'forestDark', 0, 0, 0);
    // Low verdant shoreline berms cradling the sunken natural bitumen basin
    addTorus(ctx, 0.118, 0.014, 6, hi ? 22 : 12, 'emerald', 0, 0.018, 0, HALF_PI, 0, 0);

    // Glossy dark obsidian-tar asphalt lake surface
    addCyl(ctx, 0.104, 0.108, 0.012, segs, 'pitchTar', 0, 0.012, 0);
    // Iconic concentric folded "elephant-skin" bubbling bitumen ripples
    addTorus(ctx, 0.080, 0.0060, 5, hi ? 22 : 12, 'pitchTar',  0.004, 0.024, -0.004, HALF_PI, 0, 0);
    addTorus(ctx, 0.052, 0.0055, 5, hi ? 18 : 10, 'basalt',   -0.006, 0.025,  0.006, HALF_PI, 0, 0);
    addTorus(ctx, 0.026, 0.0050, 5, hi ? 14 : 8,  'pitchTar',  0.006, 0.026, -0.002, HALF_PI, 0, 0);

    // Glistening bubbling asphalt pitch domes & natural mineral-teal rain puddles trapped in folds
    addDome(ctx, 0.020, 0.46, 10, 5, 'pitchTar', -0.032, 0.022, -0.024);
    addDome(ctx, 0.016, 0.44, 10, 5, 'pitchTar',  0.038, 0.022,  0.018);
    addDome(ctx, 0.013, 0.50,  8, 4, 'basalt',   -0.014, 0.023,  0.044);
    addCyl(ctx, 0.026, 0.026, 0.003, 12, 'turquoise',  0.046, 0.023, -0.038);
    addCyl(ctx, 0.020, 0.020, 0.003, 10, 'oceanDeep', -0.054, 0.023,  0.028);
    // Warm natural-gas mineral seep glow bubble
    addSphere(ctx, 0.0075, 6, 4, 'lanternWarm', 0.004, 0.029, -0.002);

    // Wooden visitor observation boardwalk jutting gently onto the solid front tar crust
    addBox(ctx, 0.020, 0.006, 0.056, 'woodWarm', 0.008, 0.024, 0.098, 0, -0.18, 0);

    // Lush Trinidadian tropical jungle & coconut palms ringing the rim!
    addTree(ctx, 'palm',     -0.104, 0.022, -0.046, 1.55);
    addTree(ctx, 'tropical', -0.072, 0.022, -0.092, 1.48);
    addTree(ctx, 'tropical',  0.024, 0.022, -0.110, 1.58);
    addTree(ctx, 'palm',      0.096, 0.022, -0.058, 1.50);
    addTree(ctx, 'tropical',  0.108, 0.020,  0.036, 1.35);
    addTree(ctx, 'tropical', -0.102, 0.020,  0.054, 1.30);
    if (hi) {
      addSphere(ctx, 0.009, 6, 4, 'coralPink', -0.088, 0.034, 0.072);
      addSphere(ctx, 0.008, 6, 4, 'coralPink',  0.086, 0.034, 0.068);
    }
  },

  // 61. CHOCOLATE HILLS OF BOHOL (PH) — Cluster of 9 Smooth Symmetrical Cocoa-Ochre Karst Domes!
  chocolate_hills(ctx) {
    const hi = ctx.hi;
    const dSegs = hi ? 14 : 9;
    const dRows = hi ? 7 : 5;
    // Emerald Bohol valley base disc
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 22 : 12, 'emerald', 0, 0, 0);

    // 9 iconic smooth symmetrical haycock limestone karst mounds (warm dry-season cocoa & emerald!)
    const hills = [
      // [x, z, r, hScale, matKey]
      [-0.006, -0.024, 0.052, 2.25, 'cocoaHill'],   // Hero central Carmen hill
      [-0.070, -0.018, 0.046, 1.98, 'cocoaHillLt'], // West-back mound
      [ 0.064, -0.026, 0.048, 2.04, 'cocoaHill'],   // East-back mound
      [-0.048,  0.046, 0.042, 1.76, 'cocoaHill'],   // Front-west mound
      [ 0.020,  0.050, 0.044, 1.84, 'cocoaHillLt'], // Front-center mound
      [ 0.078,  0.034, 0.038, 1.66, 'woodWarm'],    // Front-east mound
      [ 0.032, -0.076, 0.040, 1.86, 'olive'],       // Far-NE emerald-tinged mound
      [-0.036, -0.078, 0.038, 1.74, 'cocoaHillLt'], // Far-NW mound
      [-0.088,  0.030, 0.032, 1.54, 'olive']        // Outer-west emerald foothill
    ];
    for (const [hx, hz, hr, hScale, mat] of hills) {
      addDome(ctx, hr, hScale, dSegs, dRows, mat, hx, 0.012, hz);
    }

    // Iconic Carmen Complex viewing deck pavilion perched atop the hero central Chocolate Hill!
    const deckY = 0.012 + 0.052 * 2.25 - 0.004;
    addCyl(ctx, 0.020, 0.022, 0.007, 10, 'travertine', -0.006, deckY, -0.024);
    addBox(ctx, 0.016, 0.014, 0.016, 'woodWarm', -0.006, deckY + 0.007, -0.024);
    addPyramid(ctx, 0.014, 0.014, 'terracotta', -0.006, deckY + 0.021, -0.024);
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', -0.006, deckY + 0.014, -0.014);

    // Bohol tarsier rainforest trees tucked into the lush emerald hollows between mounds
    addTree(ctx, 'tropical', -0.018, 0.014,  0.094, 1.15);
    addTree(ctx, 'palm',      0.060, 0.014,  0.086, 1.35);
    addTree(ctx, 'tropical', -0.084, 0.014, -0.068, 1.10);
    addTree(ctx, 'palm',      0.088, 0.014, -0.064, 1.25);
    if (hi) {
      addTree(ctx, 'tropical', -0.044, 0.014,  0.008, 0.90);
      addTree(ctx, 'tropical',  0.036, 0.014,  0.014, 0.90);
    }
  },

  // 62. SOCOTRA ARCHIPELAGO — DRAGON'S BLOOD FOREST (YE) — Umbrella Dracaena Trees on Arid Limestone Plateau & Cove!
  socotra_dragons(ctx) {
    const hi = ctx.hi;
    // Shimmering Arabian Sea turquoise cove base + delicate white surf arc
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.118, 0.0036, 4, hi ? 18 : 10, 'waterFoam', 0, 0.013, 0.016, HALF_PI, 0, 0.15, Math.PI * 0.85);

    // Arid terraced pale limestone Diksam plateau cliffs rising cleanly above the front turquoise cove
    addCyl(ctx, 0.114, 0.126, 0.036, hi ? 14 : 9, 'travertine', 0, 0.010, -0.020);
    addCyl(ctx, 0.096, 0.106, 0.034, hi ? 14 : 9, 'limestone',  -0.006, 0.044, -0.026);
    addPoly(ctx, 'icosa', 0.034, 'sandstone', -0.072, 0.044,  0.016, 1.25, 0.72, 1.0);
    addPoly(ctx, 'icosa', 0.032, 'travertine', 0.074, 0.042,  0.006, 1.18, 0.70, 1.0);

    // Helper: Iconic Umbrella-Crowned Dragon's Blood Tree (Dracaena cinnabari)
    const addDragonTree = (x, yBase, z, s) => {
      const trunkH = 0.056 * s;
      const forkY = yBase + trunkH;
      const crownY = yBase + 0.094 * s;
      // Pale silvery-ochre stout trunk
      addCyl(ctx, 0.0072 * s, 0.0115 * s, trunkH, 7, 'travertineLt', x, yBase, z);
      // Iconic inverted-cone crown of upward-forking pale branches!
      const bCount = hi ? 6 : 4;
      for (let i = 0; i < bCount; i++) {
        const a = (i / bCount) * TWO_PI + 0.3;
        const bx = x + Math.cos(a) * 0.028 * s;
        const bz = z + Math.sin(a) * 0.028 * s;
        addStrut(ctx, [x, forkY - 0.004 * s, z], [bx, crownY + 0.004 * s, bz], 0.0042 * s, 0.0042 * s, 'limestone');
      }
      // Thick dense mushroom-umbrella evergreen crown!
      addCyl(ctx, 0.044 * s, 0.032 * s, 0.008 * s, hi ? 12 : 8, 'forestDark', x, crownY - 0.004 * s, z);
      addDome(ctx, 0.046 * s, 0.50, hi ? 12 : 8, 5, 'emerald', x, crownY + 0.002 * s, z);
      if (hi) {
        addDome(ctx, 0.032 * s, 0.42, 10, 4, 'olive', x + 0.006 * s, crownY + 0.012 * s, z - 0.004 * s);
      }
    };

    // 4 sculptural Dragon's Blood trees crowning the Diksam limestone plateau
    addDragonTree(-0.012, 0.076, -0.026, 1.42); // Hero ancient giant Dracaena
    addDragonTree( 0.056, 0.070, -0.010, 1.02); // East plateau Dracaena
    addDragonTree(-0.068, 0.062,  0.006, 0.92); // West cliff Dracaena
    addDragonTree( 0.014, 0.074, -0.072, 0.86); // North ridge Dracaena

    // 2 Endemic Socotra Bottle Trees (Adenium socotranum) with vivid pink Desert Rose blooms!
    addSphere(ctx, 0.014, 8, 6, 'sandstone', -0.032, 0.058,  0.046, 0.95, 1.45, 0.95);
    addSphere(ctx, 0.010, 7, 5, 'coralPink', -0.032, 0.080,  0.046, 1.25, 0.75, 1.20);
    addSphere(ctx, 0.012, 7, 5, 'sandstone',  0.042, 0.052,  0.044, 0.95, 1.38, 0.95);
    addSphere(ctx, 0.009, 6, 4, 'coralPink',  0.042, 0.070,  0.044, 1.20, 0.75, 1.15);

    // Warm golden limestone canyon glow
    addSphere(ctx, 0.0075, 6, 4, 'lanternWarm', 0.004, 0.054, 0.048);
  },

  // 63. MESA VERDE CLIFF PALACE (US) — Overhanging Buff-Sandstone Mesa Alcove, Terraced Flat-Roofed Pueblo Dwellings, Cedar Vigas, Ladders & Sunken Kivas!
  //     ZERO spires, ZERO castle turrets — authentic Ancestral Puebloan architecture!
  mesa_verde(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Sun-baked buff Colorado Plateau canyon base & terraced sandstone ledge
    addCyl(ctx, 0.144, 0.148, 0.014, segs, 'sandstone', 0, 0, 0);
    addBox(ctx, 0.214, 0.014, 0.142, 'travertine', 0, 0.012, 0.008);
    // Low dry canyon talus boulders along front canyon edge
    addPoly(ctx, 'dodeca', 0.018, 'adobe',     -0.098, 0.016, 0.082, 1.35, 0.55, 1.15);
    addPoly(ctx, 'icosa',  0.015, 'sandstone',  0.096, 0.015, 0.086, 1.25, 0.50, 1.10);

    // 2. Dramatic Curved Overhanging Layered Buff-Sandstone Mesa Cliff & Deep Shaded Alcove!
    // Back sheer cliff wall anchoring the deep alcove recess
    addBox(ctx, 0.228, 0.206, 0.044, 'sandstone',   0, 0.014, -0.084);
    addBox(ctx, 0.208, 0.140, 0.010, 'archShadow',  0, 0.024, -0.058); // Deep cool canyon cave shadow!
    // Curving flanking sandstone canyon buttress walls framing the left & right sides of the alcove
    addBox(ctx, 0.046, 0.194, 0.118, 'sandstone',  -0.104, 0.014, -0.024, 0,  0.14, 0);
    addBox(ctx, 0.046, 0.194, 0.118, 'adobe',       0.104, 0.014, -0.024, 0, -0.14, 0);
    addBox(ctx, 0.036, 0.172, 0.056, 'travertine', -0.116, 0.014,  0.024, 0,  0.22, 0);
    addBox(ctx, 0.036, 0.172, 0.056, 'sandstone',   0.116, 0.014,  0.024, 0, -0.22, 0);

    // Iconic horizontal-strata OVERHANGING MESA CLIFF BROW arching forward over the dwellings!
    addBox(ctx, 0.244, 0.024, 0.116, 'adobe',       0, 0.158, -0.046);
    addBox(ctx, 0.254, 0.026, 0.142, 'sandstone',   0, 0.180, -0.032);
    addBox(ctx, 0.258, 0.024, 0.158, 'travertine',  0, 0.204, -0.022);
    // Subtle dark underside ceiling shadow inside the cliff brow
    addBox(ctx, 0.198, 0.008, 0.092, 'archShadow',  0, 0.154, -0.020);
    // Flat tabletop emerald-olive Colorado mesa plateau rim crowning the overhang + pinyon-juniper trees!
    addBox(ctx, 0.248, 0.010, 0.148, 'olive',       0, 0.226, -0.022);
    for (const [px, pz, ps] of [[-0.088, -0.058, 0.72], [-0.028, -0.072, 0.66], [0.042, -0.064, 0.74], [0.092, -0.034, 0.62]]) {
      addCyl(ctx, 0.0028 * ps, 0.0040 * ps, 0.014 * ps, 5, 'woodDark', px, 0.234, pz);
      addPoly(ctx, 'icosa', 0.016 * ps, 'forestDark', px, 0.234 + 0.020 * ps, pz, 1.30, 0.72, 1.25);
    }

    // 3. Authentic Flat-Roofed Terraced Square Ancestral Puebloan Sandstone Cliff Dwellings (ZERO spires!)
    const dwellings = [
      // [x, y, z, w, h, d, mat, hasGlow, vigaCount]
      [-0.064, 0.024, -0.026, 0.046, 0.044, 0.042, 'travertineLt', true,  3],
      [-0.068, 0.068, -0.034, 0.038, 0.038, 0.032, 'sandstone',    true,  3],
      [-0.016, 0.024, -0.032, 0.052, 0.048, 0.044, 'travertine',   true,  4],
      [-0.018, 0.072, -0.038, 0.044, 0.044, 0.034, 'marbleWarm',   true,  3],
      [-0.018, 0.116, -0.042, 0.032, 0.028, 0.028, 'travertineLt', false, 2],
      [ 0.040, 0.024, -0.028, 0.050, 0.046, 0.042, 'sandstone',    true,  3],
      [ 0.044, 0.070, -0.036, 0.038, 0.044, 0.034, 'travertineLt', true,  3],
      [ 0.074, 0.024, -0.010, 0.028, 0.038, 0.032, 'adobe',        false, 2]
    ];
    for (const [dx, dy, dz, dw, dh, dd, mat, hasGlow, vigas] of dwellings) {
      // Strictly flat-roofed stacked sandstone masonry block
      addBox(ctx, dw, dh, dd, mat, dx, dy, dz);
      // Recessed flat earthen plaster roof parapet lip
      addBox(ctx, dw + 0.002, 0.0032, dd + 0.002, 'travertine', dx, dy + dh - 0.001, dz);
      // Recessed T-shaped Ancestral Puebloan doorway / window opening
      addBox(ctx, Math.min(0.010, dw * 0.24), Math.min(0.018, dh * 0.44), 0.005, 'archShadow', dx, dy + dh * 0.22, dz + dd * 0.5 + 0.001);
      if (hasGlow) {
        addBox(ctx, Math.min(0.0065, dw * 0.16), Math.min(0.013, dh * 0.32), 0.006, 'windowAmber', dx, dy + dh * 0.26, dz + dd * 0.5 + 0.0015);
      }
      // Tiny projecting cedar roof vigas poking cleanly out of the upper sandstone facade!
      if (hi) {
        for (let v = 0; v < vigas; v++) {
          const vx = dx - dw * 0.34 + (vigas > 1 ? (v / (vigas - 1)) * dw * 0.68 : 0);
          addCyl(ctx, 0.0014, 0.0015, 0.0085, 4, 'woodDark', vx, dy + dh - 0.005, dz + dd * 0.5 + 0.003, HALF_PI, 0, 0);
        }
      }
    }

    // Cliff Palace's famous flat-topped Round Sandstone Tower nestled cleanly under the alcove brow!
    addCyl(ctx, 0.014, 0.016, 0.098, hi ? 12 : 8, 'travertineLt', 0.016, 0.024, -0.018);
    addCyl(ctx, 0.0148, 0.0148, 0.003, hi ? 12 : 8, 'sandstone',  0.016, 0.121, -0.018);
    addBox(ctx, 0.0065, 0.014, 0.005, 'archShadow',  0.016, 0.072, -0.003);
    addBox(ctx, 0.0042, 0.010, 0.006, 'windowAmber', 0.016, 0.074, -0.002);

    // 4. Handcrafted Wooden Puebloan Cliff Ladders leaning between terraced flat rooftops!
    const addLadder = (xBot, yBot, zBot, xTop, yTop, zTop, w = 0.010) => {
      addStrut(ctx, [xBot - w * 0.5, yBot, zBot], [xTop - w * 0.5, yTop, zTop], 0.0020, 0.0020, 'woodWarm');
      addStrut(ctx, [xBot + w * 0.5, yBot, zBot], [xTop + w * 0.5, yTop, zTop], 0.0020, 0.0020, 'woodWarm');
      if (hi) {
        for (let r = 1; r <= 4; r++) {
          const f = r / 5;
          const rx = xBot + (xTop - xBot) * f;
          const ry = yBot + (yTop - yBot) * f;
          const rz = zBot + (zTop - zBot) * f;
          addStrut(ctx, [rx - w * 0.5, ry, rz], [rx + w * 0.5, ry, rz], 0.0014, 0.0014, 'woodDark');
        }
      }
    };
    addLadder(-0.044, 0.024, 0.010, -0.044, 0.074, -0.006, 0.009);
    addLadder( 0.036, 0.024, 0.010,  0.036, 0.076, -0.006, 0.009);

    // 5. Two Authentic Circular Sunken Stone Kivas in the Sunlit Foreground Terrace!
    const kivas = [
      { x: -0.036, z: 0.048, r: 0.028 },
      { x:  0.038, z: 0.052, r: 0.025 }
    ];
    for (const kv of kivas) {
      // Circular dry-stone kiva masonry rim wall
      addTorus(ctx, kv.r, 0.0065, 6, hi ? 18 : 10, 'travertine', kv.x, 0.029, kv.z, HALF_PI, 0, 0);
      addCyl(ctx, kv.r + 0.004, kv.r + 0.006, 0.010, hi ? 16 : 10, 'sandstone', kv.x, 0.020, kv.z);
      // Deep circular sunken kiva pit floor
      addCyl(ctx, kv.r - 0.005, kv.r - 0.005, 0.004, hi ? 14 : 8, 'archShadow', kv.x, 0.027, kv.z);
      // Warm ancestral ceremonial firepit ember + projecting kiva entry ladder poles!
      addSphere(ctx, 0.0048, 6, 4, 'lanternWarm', kv.x, 0.031, kv.z);
      addStrut(ctx, [kv.x - 0.004, 0.028, kv.z + 0.004], [kv.x - 0.004, 0.054, kv.z - 0.008], 0.0018, 0.0018, 'woodWarm');
      addStrut(ctx, [kv.x + 0.004, 0.028, kv.z + 0.004], [kv.x + 0.004, 0.054, kv.z - 0.008], 0.0018, 0.0018, 'woodWarm');
    }

    // Low desert sagebrush tufts near the canyon overlook edge
    addPoly(ctx, 'icosa', 0.009, 'olive', -0.072, 0.024, 0.090, 1.3, 0.65, 1.2);
    addPoly(ctx, 'icosa', 0.008, 'olive',  0.074, 0.024, 0.088, 1.2, 0.60, 1.1);
  },

  // 64. NAZCA DESERT GEOGLYPHS (PE) — Sun-Baked Rust-Ochre Peruvian Desert Pampa, Low Arid Andean Foothills & Crisp Etched Hummingbird Geoglyph!
  //     ZERO sandstone arch, ZERO conifers/pines, ZERO snow!
  nazca_lines(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 28 : 16;

    // 1. Expansive Sun-Baked Flat Rust-Ochre / Terracotta Peruvian Desert Plateau (Pampa de Jumana!)
    //    In diorama mode, extend a low sun-baked sand apron to r=0.184 (inside the r=0.194 brass bezel)
    //    so Peru's country-level alpine plinth inlay never bleeds green grass around the desert pampa!
    if (hi) {
      addCyl(ctx, 0.182, 0.185, 0.0095, segs, 'sandLight', 0, 0, 0);
      addPoly(ctx, 'icosa', 0.012, 'sandstone', -0.160, 0.009,  0.056, 1.30, 0.42, 1.15);
      addPoly(ctx, 'icosa', 0.011, 'adobe',      0.158, 0.009, -0.052, 1.25, 0.40, 1.10);
      addPoly(ctx, 'icosa', 0.010, 'roseStone',  0.148, 0.009,  0.072, 1.20, 0.38, 1.05);
    }
    addCyl(ctx, 0.146, 0.150, 0.012, segs, 'adobe', 0, 0, 0);
    addCyl(ctx, 0.142, 0.146, 0.010, segs, 'terracottaDk', 0, 0.012, 0);
    // Warm sunlit flat iron-oxide pampa floor (y = 0.022) where pale etched geoglyphs pop with razor clarity!
    addCyl(ctx, 0.138, 0.140, 0.003, segs, 'terracotta', 0, 0.020, 0);

    // 2. Low Arid Sun-Baked Andean Foothills Bordering ONLY the Far Back Rim (z = -0.085 .. -0.118)
    //    (Gives authentic Peruvian desert horizon silhouette while keeping the whole foreground pampa wide open!)
    const foothills = [
      [-0.088, -0.084, 0.044, 0.082, 5, 'roseStone',    0.30],
      [-0.042, -0.100, 0.054, 0.118, 5, 'terracotta',   0.75],
      [ 0.014, -0.104, 0.058, 0.128, 5, 'adobe',        0.20],
      [ 0.068, -0.092, 0.050, 0.102, 5, 'sandstone',    1.10],
      [ 0.104, -0.068, 0.038, 0.068, 5, 'roseStone',    0.60],
      [-0.114, -0.058, 0.034, 0.056, 5, 'sandstone',    0.90]
    ];
    for (const [fx, fz, fr, fh, fs, fmat, fry] of foothills) {
      addCone(ctx, fr, fh, fs, fmat, fx, 0.016, fz, 0, fry, 0);
    }
    // Subtle sun-baked foothill alluvial aprons blending into the flat pampa
    addDome(ctx, 0.048, 0.34, 10, 4, 'adobe',     -0.064, 0.018, -0.080);
    addDome(ctx, 0.052, 0.36, 10, 4, 'sandstone',  0.044, 0.018, -0.082);

    // 3. Helper: Crisp Raised/Etched Pale-Cream Geoglyph Line Strokes Carved Cleanly Across the Desert Floor!
    const yFloor = 0.0238;
    const addGeoLine = (x0, z0, x1, z1, width = 0.0044, matKey = 'marble') => {
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      if (len < 1e-4) return;
      const yaw = Math.atan2(-dz, dx);
      addBox(ctx, len + width * 0.35, 0.0028, width, matKey, (x0 + x1) * 0.5, yFloor, (z0 + z1) * 0.5, 0, yaw, 0);
    };

    // 4. Sweeping Geometric Nazca Trapezoid Runway & Intersecting Sight-Lines on the Pampa Floor!
    // Left-flank dramatic pale scraped trapezoid runway receding toward the Andean foothills
    addBox(ctx, 0.026, 0.0018, 0.098, 'sandLight', -0.082, yFloor - 0.0005, 0.014, 0, 0.34, 0);
    addGeoLine(-0.106,  0.052, -0.064, -0.036, 0.0036, 'marbleWarm');
    addGeoLine(-0.082,  0.062, -0.048, -0.030, 0.0036, 'marbleWarm');
    addGeoLine(-0.106,  0.052, -0.082,  0.062, 0.0034, 'marbleWarm');
    // Long laser-straight intersecting Nazca astronomical sight-lines crossing the pampa
    addGeoLine(-0.118,  0.004,  0.114, -0.032, 0.0028, 'travertineLt');
    addGeoLine(-0.064,  0.096,  0.116,  0.018, 0.0026, 'travertineLt');
    if (hi) {
      // Classic Nazca desert spiral geoglyph etched in front-right pampa
      addTorus(ctx, 0.016, 0.0018, 4, 14, 'sandLight', 0.086, yFloor + 0.001, 0.064, HALF_PI, 0, 0, Math.PI * 1.65);
      addTorus(ctx, 0.009, 0.0016, 4, 10, 'marble',    0.086, yFloor + 0.001, 0.064, HALF_PI, 0, 0.8, Math.PI * 1.55);
    }

    // 5. HERO ETCHED NAZCA HUMMINGBIRD GEOGLYPH (Center-Foreground Pampa, Bold & Unmistakable!)
    //    Centered around (0.008, 0.032), facing front-right with iconic long needle beak,
    //    twin outstretched geometric feathered wings & forked tail!
    const hx = 0.006;
    const hz = 0.032;
    const rot = -0.22; // Slight sculptural diagonal facing the default 3/4 gallery angle!
    const ch = Math.cos(rot);
    const sh = Math.sin(rot);
    const hb = (lx, lz) => [hx + lx * ch - lz * sh, hz + lx * sh + lz * ch];
    const hbLine = (x0, z0, x1, z1, w = 0.0046) => {
      const p0 = hb(x0, z0);
      const p1 = hb(x1, z1);
      addGeoLine(p0[0], p0[1], p1[0], p1[1], w, 'marble');
    };

    // Long slender iconic Nazca Hummingbird needle beak pointing right (+X)
    hbLine( 0.036,  0.000,  0.096,  0.000, 0.0038);
    // Oval etched head & slender neck leading into body
    const [headX, headZ] = hb(0.026, 0.000);
    addTorus(ctx, 0.0105, 0.0024, 4, 12, 'marble', headX, yFloor + 0.0012, headZ, HALF_PI, 0, 0);
    hbLine( 0.016, -0.004, -0.016, -0.006, 0.0044);
    hbLine( 0.016,  0.004, -0.016,  0.006, 0.0044);

    // UPPER OUTSTRETCHED GEOMETRIC WING (-Z side) with 4 iconic parallel Nazca wing-feather bars!
    hbLine( 0.008, -0.006,  0.018, -0.068, 0.0046); // Leading wing edge
    hbLine(-0.016, -0.006, -0.028, -0.062, 0.0044); // Trailing wing edge
    hbLine( 0.018, -0.068, -0.028, -0.062, 0.0042); // Wingtip bar
    hbLine( 0.004, -0.012,  0.006, -0.066, 0.0038); // Feather bar 1
    hbLine(-0.004, -0.012, -0.006, -0.065, 0.0038); // Feather bar 2
    hbLine(-0.012, -0.012, -0.017, -0.063, 0.0038); // Feather bar 3

    // LOWER OUTSTRETCHED GEOMETRIC WING (+Z side) with 4 iconic parallel Nazca wing-feather bars!
    hbLine( 0.008,  0.006,  0.018,  0.066, 0.0046); // Leading wing edge
    hbLine(-0.016,  0.006, -0.028,  0.060, 0.0044); // Trailing wing edge
    hbLine( 0.018,  0.066, -0.028,  0.060, 0.0042); // Wingtip bar
    hbLine( 0.004,  0.012,  0.006,  0.064, 0.0038); // Feather bar 1
    hbLine(-0.004,  0.012, -0.006,  0.063, 0.0038); // Feather bar 2
    hbLine(-0.012,  0.012, -0.017,  0.061, 0.0038); // Feather bar 3

    // Iconic elongated forked Nazca Hummingbird tail feathers trailing left (-X)!
    hbLine(-0.016, -0.005, -0.072, -0.022, 0.0046);
    hbLine(-0.016,  0.005, -0.072,  0.022, 0.0046);
    hbLine(-0.072, -0.022, -0.056,  0.000, 0.0040);
    hbLine(-0.072,  0.022, -0.056,  0.000, 0.0040);
    hbLine(-0.018,  0.000, -0.058,  0.000, 0.0038);

    // 6. Tiny Pan-American Mirador wooden desert observation platform & dusk beacon at far edge for scale!
    addCyl(ctx, 0.0022, 0.0026, 0.026, 5, 'woodDark', 0.112, 0.020, 0.044);
    addBox(ctx, 0.014, 0.004, 0.014, 'woodWarm', 0.112, 0.046, 0.044);
    addSphere(ctx, 0.0055, 6, 4, 'lanternWarm', 0.112, 0.054, 0.044);
  }
};

// =============================================================================
// TIER B — 28 CULTURALLY- & GEOGRAPHICALLY-ACCURATE PROCEDURAL ARCHETYPES
// (26 Refined Existing + 2 Brand-New Specialized Archetypes:
//  megalith_monoliths, timber_village!)
// =============================================================================

// Arid / desert / dry-savanna nations where mountains are sunlit sandstone/ochre massifs (NEVER snowy Swiss Alps!)
const ARID_PEAK_ISOS = new Set([
  'EG', 'DZ', 'TD', 'NA', 'SD', 'NE', 'ML', 'MR', 'LY', 'SA', 'OM', 'YE',
  'JO', 'AE', 'IL', 'TN', 'MA', 'ER', 'DJ', 'SO', 'QA', 'BH', 'KW', 'IQ',
  'TM', 'UZ', 'KZ', 'AU'
]);

function getAlpinePeakVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const b = String(biome || country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  const rawLat = landmark?.lat ?? country?.lat;
  const latAbs = Number.isFinite(Number(rawLat)) ? Math.abs(Number(rawLat)) : 45;

  // Explicit snowy/glacial high-mountain exceptions even inside arid/tropical countries
  // (e.g., Cradle Mountain Tasmania, Tien Shan/Alatau KZ/UZ, Mount Kenya, Rwenzori, Mérida Andes Pico Bolívar, Mount Wilhelm)
  const isExplicitSnowAlpine = /\b(cradle\s+mountain|snowy\s+mountains|kosciuszko|glacier|glacial|snow-capped|snow-frosted|snow\s+leopard|tien\s+shan|alatau|chimgan|pamir|altai|rwenzori|mount\s+kenya|pico\s+bolivar|merida\s+andes|mount\s+wilhelm|aconcagua|everest|annapurna|matterhorn|mont\s+blanc|grossglockner|torres\s+del\s+paine|tatras|triglav|kirkjufell|aoraki|mount\s+cook|phobjikha)\b/.test(text);

  // 1. Arid / Desert / Dry-Savanna Sandstone & Ochre Rocky Massifs (NO snow, NO pine, NO chalet!)
  const isNamedAridPeak = /\b(sinai|hoggar|ennedi|spitzkoppe|barkal|air\s+mountain|air\s+mountains|tibesti|tassili|wadi|desert|mesa|butte|jebel|gebel|sindou|isalo|sibebe|zuma\s+rock|humahuaca|seven-color|nemrut|sulaiman-too)\b/.test(name);
  const isAridRegion = b === 'desert' || (ARID_PEAK_ISOS.has(iso) && (b === 'desert' || b === 'savanna'));
  if (!isExplicitSnowAlpine && (isNamedAridPeak || isAridRegion)) {
    return 'arid';
  }

  // 2. Tropical / Island Verdant Emerald Granite Peaks (NO snow, NO Swiss chalet!)
  const isNamedTropicalPeak = /\b(morne|piton|pitons|kokoda|owen\s+stanley|blue\s+and\s+john\s+crow|pico\s+duarte|pico\s+basile|pico\s+cao|kinabalu|roraima|nimba|mulanje|nyika|mahale|ramelau|wuteve|nevis\s+peak|kinyeti|kyaiktiyo|fouta\s+djallon|dame\s+de\s+mali|tana\s+toraja|command\s+ridge)\b/.test(name);
  if (!isExplicitSnowAlpine && (isNamedTropicalPeak || b === 'tropical' || b === 'island' || (b === 'savanna' && latAbs < 22))) {
    return 'tropical';
  }

  // 3. Snowy Alpine / Boreal / High-Andes / Himalayan Granite Massif
  return 'snowy';
}

function getTerracedHillsVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (/\b(tulip|tulips|keukenhof|bollenstreek|flower\s+fields)\b/.test(text)) {
    return 'tulip';
  }
  if (/\b(rice\s+terrace|rice\s+terraces|banaue|batad|jatiluwih|tegallalang|mu\s+cang\s+chai|sa\s+pa|subak|paddy|rice\s+staircases)\b/.test(text)
      || (['PH', 'ID', 'VN', 'CN', 'JP', 'NP', 'LA'].includes(iso) && /\b(rice|terrace|terraces)\b/.test(text))) {
    return 'rice';
  }
  return 'vineyard';
}

function getTimberVillageVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const b = String(biome || country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (/\b(rovaniemi|arctic\s+circle|santa\s+claus\s+village|lapland)\b/.test(name)
      || (b === 'arctic' && /\b(cabin|village|reindeer|sami)\b/.test(text))) {
    return 'arctic_cabin';
  }
  if (/\b(pentecost|nagol|kalinago|falekaupule|maneapa|chief\s+roi\s+mata|utheemu|carbet|longhouse)\b/.test(name)
      || b === 'island'
      || b === 'tropical'
      || ['VU', 'DM', 'TV', 'KI', 'MV', 'SB', 'FJ', 'WS', 'TO', 'PG'].includes(iso)) {
    return 'island_village';
  }
  return 'nordic_wharf';
}

// Landlocked nations & inland mountain-glacier keywords where glacier_fjord renders
// an Alpine Glacier & Icefield with ZERO sea / oceanDeep water (e.g. Jungfrau-Aletsch CH, Karakoram PK!)
const LANDLOCKED_GLACIER_ISOS = new Set([
  'CH', 'AT', 'LI', 'AD', 'NP', 'BT', 'KG', 'TJ', 'KZ', 'UZ', 'BO', 'AM', 'AZ', 'GE',
  'SK', 'CZ', 'HU', 'RS', 'MK', 'ET', 'UG', 'RW', 'BI', 'MW', 'ZM', 'ZW', 'BW', 'LS',
  'SZ', 'AF', 'MN', 'LA', 'PY', 'LU', 'SM', 'VA', 'BY', 'MD', 'XK', 'BF', 'CF', 'TD',
  'ML', 'NE', 'SS'
]);

const COASTAL_FJORD_RE = /\b(fjord|fjords|fiord|fiords|sound|bay|ilulissat|svalbard|vatnajokull|jokulsarlon|geiranger|milford|kenai|lofoten|lagoon|archipelago|arctic\s+sea|greenland)\b/;
const ALPINE_GLACIER_RE = /\b(aletsch|jungfrau|matterhorn|mont\s+blanc|glacier\s+national|athabasca|columbia\s+icefield|grossglockner|rhone\s+glacier|mer\s+de\s+glace|pasterze|fedchenko|baltoro|siachen|khumbu|huascaran|quelccaya|cotopaxi|chimborazo|kilimanjaro|rwenzori|karakoram|pamir|tian\s+shan|tien\s+shan|altai|caucasus|alps|alpine|lauterbrunnen|hunza)\b/;

function getGlacierFjordVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (COASTAL_FJORD_RE.test(name)) {
    return 'fjord';
  }
  if (LANDLOCKED_GLACIER_ISOS.has(iso) || ALPINE_GLACIER_RE.test(text)) {
    return 'alpine';
  }
  return 'fjord';
}

function getArchetypeVariant(archetype, ctxInfo) {
  if (archetype === 'glacier_fjord') return getGlacierFjordVariant(ctxInfo);
  if (archetype === 'alpine_peak') return getAlpinePeakVariant(ctxInfo);
  if (archetype === 'terraced_hills') return getTerracedHillsVariant(ctxInfo);
  if (archetype === 'timber_village') return getTimberVillageVariant(ctxInfo);
  return '';
}

const ARCHETYPE_BUILDERS = {
  // --- 6 BRAND-NEW SPECIALIZED ARCHETYPES ---

  // 1. Glacier & Ice Fjord (Coastal: Vatnajökull, Perito Moreno, Geirangerfjord, Milford Sound)
  //    OR Landlocked/Inland 'alpine' Variant: Alpine Glacier & Icefield (Jungfrau-Aletsch CH, Karakoram PK — ZERO sea / oceanDeep!)
  glacier_fjord(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getGlacierFjordVariant({ biome, country, landmark });

    if (variant === 'alpine') {
      // 1. Warm Granite-and-Emerald Alpine Valley Base (ZERO oceanDeep sea water!)
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'granite', 0, 0, 0);
      addDome(ctx, 0.072, 0.22, hi ? 12 : 8, 4, 'olive',   -0.068, 0.008, 0.056);
      addDome(ctx, 0.068, 0.22, hi ? 12 : 8, 4, 'emerald',  0.070, 0.008, 0.052);
      addDome(ctx, 0.048, 0.16, hi ? 10 : 6, 4, 'olive',    0.004, 0.008, 0.098);

      // 2. Towering Jagged Snow-Mantled Alpine Tri-Peak Massif (Eiger / Mönch / Jungfrau-inspired crest!)
      addAlpineMassifPeak(ctx, 0.072, 0.268, 5,  0.22, 'granite',   0.66, -0.006, 0.010, -0.060,  0.16);
      addAlpineMassifPeak(ctx, 0.062, 0.242, 4, -0.22, 'basalt',    0.56, -0.066, 0.010, -0.026, -0.40);
      addAlpineMassifPeak(ctx, 0.060, 0.226, 4,  0.20, 'graniteLt', 0.64,  0.066, 0.010, -0.024,  0.52);

      // Upper Konkordiaplatz snowfield névé basin uniting the tri-peak glacial cirque
      addDome(ctx, 0.050, 0.78, hi ? 12 : 8, 5, 'snow',     0.000, 0.056, -0.048);
      addDome(ctx, 0.042, 0.64, hi ? 10 : 6, 4, 'iceBlue', -0.014, 0.044, -0.030);

      // 3. Sweeping S-Curved Crevassed Valley Glacier Tongue (Aletsch Glacier) with Dark Medial Moraine Ribbon!
      const flowSegs = [
        // [x, y, z, w, h, d, pitch, yaw]
        [-0.006, 0.046, -0.028, 0.058, 0.032, 0.036, 0.44,  0.14],
        [ 0.004, 0.033, -0.002, 0.052, 0.026, 0.034, 0.34, -0.10],
        [ 0.010, 0.022,  0.022, 0.046, 0.020, 0.032, 0.24, -0.16],
        [ 0.004, 0.014,  0.045, 0.038, 0.016, 0.028, 0.16,  0.10]
      ];
      for (let i = 0; i < flowSegs.length; i++) {
        const [gx, gy, gz, gw, gh, gd, gp, gyaw] = flowSegs[i];
        // Luminous glacial ice core
        addBox(ctx, gw, gh, gd, 'iceBlue', gx, gy, gz, gp, gyaw, 0);
        // Fresh upper snow névé mantle thinning toward the lower ablation snout
        if (i < 3) {
          addBox(ctx, gw * 0.92, 0.007, gd * 0.94, 'snow', gx, gy + gh * 0.88, gz - 0.002, gp, gyaw, 0);
        }
        // Signature transverse glacial crevasse ribs & serac shadow bands
        addBox(ctx, gw * 0.96, 0.0055, 0.0055, 'glacierDeep', gx, gy + gh * 0.72, gz + gd * 0.18, gp, gyaw + 0.14, 0);
        if (hi) {
          addBox(ctx, gw * 0.86, 0.0050, 0.0048, 'glacierDeep', gx, gy + gh * 0.80, gz - gd * 0.14, gp, gyaw - 0.12, 0);
        }
        // Signature Aletsch dark granite medial moraine ribbon curving cleanly down the glacier centerline!
        addBox(ctx, 0.0055, 0.0045, gd * 0.96, 'basalt', gx - 0.004, gy + gh * 0.96, gz, gp, gyaw, 0);
      }
      // Sculpted beveled glacier snout terminus & dark ice-cave portal at the moraine toe
      addCone(ctx, 0.020, 0.026, 5, 'iceBlue',     0.002, 0.012, 0.056, 0.30, 0.2, 0);
      addCone(ctx, 0.014, 0.022, 5, 'glacierDeep', -0.010, 0.012, 0.054, 0.22, 0.7, -0.14);
      addBox(ctx,  0.012, 0.010, 0.008, 'archShadow', 0.002, 0.012, 0.062);

      // 4. Grey Granite Lateral & Terminal Moraine Ridges framing the U-shaped Glacial Valley
      const lateralMoraines = [
        // Left lateral moraine wall
        [-0.044, 0.028, -0.004, 'granite',   1.25, 0.78, 1.85],
        [-0.036, 0.022,  0.026, 'graniteLt', 1.15, 0.68, 1.70],
        [-0.028, 0.018,  0.052, 'granite',   1.10, 0.56, 1.45],
        // Right lateral moraine wall
        [ 0.046, 0.028, -0.006, 'graniteLt', 1.25, 0.76, 1.80],
        [ 0.042, 0.022,  0.024, 'granite',   1.15, 0.64, 1.65],
        [ 0.032, 0.018,  0.050, 'graniteLt', 1.08, 0.54, 1.40]
      ];
      for (const [mx, my, mz, mm, sx, sy, sz] of lateralMoraines) {
        addPoly(ctx, 'dodeca', 0.016, mm, mx, my, mz, sx, sy, sz);
      }
      // Terminal moraine scree boulders around the snout toe
      addPoly(ctx, 'icosa',  0.013, 'granite',   -0.022, 0.015, 0.072, 1.35, 0.52, 1.15);
      addPoly(ctx, 'dodeca', 0.012, 'basalt',     0.024, 0.015, 0.070, 1.25, 0.48, 1.10);
      addPoly(ctx, 'icosa',  0.010, 'graniteLt', -0.016, 0.014, 0.094, 1.20, 0.45, 1.05);

      // 5. Tiny Rocky Braided Glacial Meltwater Brook emerging from the snout (turquoise + white foam — ZERO oceanDeep!)
      addBox(ctx, 0.015, 0.0045, 0.034, 'turquoise',  0.002, 0.011, 0.078, 0,  0.14, 0);
      addBox(ctx, 0.013, 0.0045, 0.036, 'turquoise', -0.004, 0.011, 0.106, 0, -0.18, 0);
      if (hi) {
        addBox(ctx, 0.007, 0.0042, 0.028, 'turquoise',  0.010, 0.011, 0.102, 0,  0.22, 0);
        addBox(ctx, 0.005, 0.0022, 0.018, 'waterFoam',  0.001, 0.015, 0.082, 0,  0.14, 0);
        addBox(ctx, 0.004, 0.0022, 0.016, 'waterFoam', -0.005, 0.015, 0.110, 0, -0.18, 0);
      }

      // 6. Alpine Meadow Conifers & Cozy High-Valley Timber Refuge Hut (warm night glow!)
      addTree(ctx, 'snowPine', -0.086, 0.014, 0.060, 0.88);
      addTree(ctx, 'pine',     -0.062, 0.014, 0.086, 0.82);
      addTree(ctx, 'snowPine',  0.084, 0.014, 0.058, 0.86);
      if (hi) {
        addTree(ctx, 'pine',    0.056, 0.014, 0.088, 0.78);
        addTree(ctx, 'pine',   -0.098, 0.014, 0.026, 0.76);
      }
      addBox(ctx, 0.020, 0.013, 0.016, 'woodWarm',    0.054, 0.018, 0.044, 0, -0.24, 0);
      addGableRoof(ctx, 0.024, 0.020, 0.011, 'slateRoof', 0.054, 0.031, 0.044, -0.24);
      addBox(ctx, 0.009, 0.007, 0.018, 'windowAmber', 0.054, 0.022, 0.044, 0, -0.24, 0);
      return;
    }

    // Default 'fjord': Deep Arctic-indigo fjord waters + calving sea-glacier + floating icebergs
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'oceanDeep', 0, 0, 0);
    // Flanking towering sheer snow-mantled fjord granite cliff walls
    addCone(ctx, 0.074, 0.244, 6, 'basalt',    -0.072, 0.010, -0.036);
    addCone(ctx, 0.052, 0.172, 6, 'snow',      -0.070, 0.088, -0.034);
    addCone(ctx, 0.070, 0.224, 6, 'granite',    0.074, 0.010, -0.032);
    addCone(ctx, 0.048, 0.156, 6, 'snow',       0.072, 0.082, -0.030);
    // Sweeping luminous glacial ice tongue descending between the mountains right into the fjord!
    addBox(ctx, 0.082, 0.118, 0.094, 'glacierDeep', 0, 0.012, -0.048, 0.34, 0, 0);
    addBox(ctx, 0.074, 0.072, 0.078, 'iceBlue',     0, 0.012,  0.008, 0.20, 0, 0);
    addBox(ctx, 0.068, 0.018, 0.072, 'snow',        0, 0.082,  0.004, 0.20, 0, 0);
    // Calving jagged glacier wall face + floating shimmering turquoise-white icebergs in foreground lagoon!
    addCone(ctx, 0.024, 0.062, 5, 'iceBlue',    -0.022, 0.012,  0.032, 0.12, 0.3, -0.10);
    addCone(ctx, 0.020, 0.054, 5, 'glacierDeep', 0.022, 0.012,  0.028, 0.08, 0.9,  0.12);
    addPoly(ctx, 'icosa', 0.020, 'snow',       -0.038, 0.020,  0.084, 1.35, 0.62, 1.0);
    addPoly(ctx, 'icosa', 0.018, 'iceBlue',     0.036, 0.018,  0.088, 1.25, 0.56, 0.95);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', 0, 0.024, 0.074);
  },

  // 2. Crystalline Salt Flat Mirror (Makgadikgadi, Etosha, Chott el Djerid, Siwa Salt Lakes)
  salt_flat_mirror(ctx) {
    const hi = ctx.hi;
    // Mirror-flat crystalline cyan-white salt pan plain
    addCyl(ctx, 0.144, 0.150, 0.010, hi ? 22 : 12, 'saltMirror', 0, 0, 0);
    // Raised hexagonal salt polygon crust ridges
    const hexes = hi ? [[-0.044, 0.052], [0.046, 0.048], [0, 0.088], [-0.074, -0.006]] : [[-0.042, 0.052], [0.046, 0.050]];
    for (const [hx, hz] of hexes) {
      addTorus(ctx, 0.028, 0.0024, 4, 6, 'saltCrust', hx, 0.011, hz, HALF_PI, 0, 0);
    }
    // Distant sun-baked sandstone desert mesa horizon along the back edge
    addBox(ctx, 0.124, 0.068, 0.052, 'sandstone', -0.020, 0.008, -0.072, 0, 0.14, 0);
    addBox(ctx, 0.088, 0.042, 0.042, 'roseStone',  0.056, 0.008, -0.064, 0, -0.22, 0);
    // Gleaming conical white salt crystal harvest mounds + rocky desert islet with hardy cacti
    addDome(ctx, 0.046, 0.42, 10, 5, 'adobe', -0.036, 0.008, -0.008);
    addCactus(ctx, -0.034, 0.026, -0.008, 1.12, 0.5);
    addCone(ctx, 0.026, 0.044, 7, 'saltCrust', 0.042, 0.010, 0.010);
    addCone(ctx, 0.018, 0.030, 7, 'saltCrust', 0.072, 0.010, 0.028);
    addSphere(ctx, 0.0065, 6, 4, 'beaconCyan', 0.006, 0.018, 0.064);
  },

  // 3. Limestone Karst Towers & Luminous Cavern Arch (Mulu, Škocjan, Ha Long, Postojna, Jeita, Marble Caves)
  karst_caves(ctx) {
    const hi = ctx.hi;
    // Glowing emerald-turquoise subterranean river emerging from the cavern!
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Dramatic real hollowed limestone CAVERN ARCH rock massif!
    addArchedWall(ctx, 0.158, 0.156, 0.094, 0.082, 0.096, 'granite', 0, 0.010, -0.012, 0, 1, 1, 1, { segs: hi ? 8 : 5 });
    // Dark mystical cave interior recess + glowing turquoise subterranean grotto light!
    addBox(ctx, 0.078, 0.084, 0.016, 'archShadow', 0, 0.012, -0.054);
    addSphere(ctx, 0.014, 6, 5, 'beaconCyan', 0, 0.036, -0.016);
    // Hanging limestone stalactite icicles inside the cave mouth arch!
    if (hi) {
      for (const sx of [-0.022, 0, 0.022]) {
        addCone(ctx, 0.005, 0.024, 5, 'travertineLt', sx, 0.082, 0.028, Math.PI, 0, 0);
      }
    }
    // Soaring emerald-capped karst limestone sugarloaf pinnacles crowning the cliff!
    addCyl(ctx, 0.026, 0.044, 0.118, hi ? 10 : 6, 'graniteLt', -0.050, 0.148, -0.014);
    addDome(ctx, 0.028, 1.35, hi ? 10 : 6, 5, 'emerald', -0.050, 0.260, -0.014);
    addCyl(ctx, 0.022, 0.036, 0.094, hi ? 10 : 6, 'granite',    0.048, 0.148, -0.018);
    addDome(ctx, 0.024, 1.30, hi ? 10 : 6, 5, 'forestDark', 0.048, 0.236, -0.018);
    addDome(ctx, 0.058, 0.55, hi ? 12 : 7, 5, 'emeraldLt',  0.000, 0.156, -0.012);
    // Foreground karst sea-stack islet & lush foliage
    addTree(ctx, 'tropical', -0.086, 0.012, 0.064, 0.92);
    addTree(ctx, 'tropical',  0.084, 0.012, 0.060, 0.88);
  },

  // 4. Historic Multi-Arched Stone Bridge & Aqueduct (Stari Most, Charles Bridge, Chapel Bridge, Segovia)
  aqueduct_bridge(ctx) {
    const hi = ctx.hi;
    // Shimmering turquoise river flowing beneath the historic bridge
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Rocky stone river embankments on both banks
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald', -0.102, 0.010, 0);
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald',  0.102, 0.010, 0);

    // 3 graceful real arched masonry spans arching gracefully over the river (humpback bridge profile!)
    const segs = hi ? 7 : 4;
    addArchedWall(ctx, 0.064, 0.086, 0.038, 0.044, 0.064, 'limestone', -0.056, 0.010, 0, 0, 1, 1, 1, { segs });
    addArchedWall(ctx, 0.072, 0.108, 0.038, 0.052, 0.084, 'marbleWarm', 0.000, 0.010, 0, 0, 1, 1, 1, { segs });
    addArchedWall(ctx, 0.064, 0.086, 0.038, 0.044, 0.064, 'limestone',  0.056, 0.010, 0, 0, 1, 1, 1, { segs });

    // Stone bridge parapets & warm glowing historic streetlamps
    addBox(ctx, 0.074, 0.010, 0.044, 'travertineLt', 0, 0.114, 0);
    addBox(ctx, 0.066, 0.010, 0.044, 'travertine', -0.056, 0.092, 0, 0, 0,  0.24);
    addBox(ctx, 0.066, 0.010, 0.044, 'travertine',  0.056, 0.092, 0, 0, 0, -0.24);

    // Twin medieval stone bridgehead gate towers with terracotta roofs (like Stari Most / Charles Bridge!)
    for (const tx of [-0.094, 0.094]) {
      addBox(ctx, 0.040, 0.132, 0.044, 'travertine', tx, 0.056, 0);
      addPyramid(ctx, 0.028, 0.052, 'terracotta', tx, 0.188, 0);
      addBox(ctx, 0.018, 0.022, 0.048, 'windowAmber', tx, 0.128, 0);
    }
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', 0, 0.134, 0.020);
    addTree(ctx, 'cypress', -0.106, 0.064, 0.052, 0.85);
    addTree(ctx, 'cypress',  0.106, 0.064, -0.048, 0.85);
  },

  // 5. Nomadic Steppe Yurt / Ger & Golden Highlands (Mongolia, Kazakhstan, Kyrgyzstan, Uzbekistan!)
  steppe_yurt(ctx) {
    const hi = ctx.hi;
    // Sweeping sunlit golden-olive Central Asian steppe plateau
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'steppeGrass', 0, 0, 0);
    // Rolling golden Altai/steppe hills framing the horizon
    addDome(ctx, 0.078, 0.72, hi ? 12 : 8, 5, 'olive',      -0.066, 0.010, -0.062);
    addDome(ctx, 0.070, 0.82, hi ? 12 : 8, 5, 'steppeGrass', 0.064, 0.010, -0.068);
    addCone(ctx, 0.054, 0.138, 6, 'graniteLt', 0.008, 0.010, -0.076);
    addCone(ctx, 0.032, 0.080, 6, 'snow',      0.008, 0.072, -0.076);

    // HERO MONGOLIAN / KYRGYZ WHITE FELT YURT (GER)!
    const ySegs = hi ? 18 : 12;
    const gx = -0.012;
    const gz =  0.024;
    // White circular felt drum wall + decorative crimson & gold woven lattice belt bands!
    addCyl(ctx, 0.068, 0.070, 0.064, ySegs, 'whitewash', gx, 0.014, gz);
    addCyl(ctx, 0.071, 0.071, 0.009, ySegs, 'crimson',   gx, 0.042, gz);
    addCyl(ctx, 0.0705, 0.0705, 0.006, ySegs, 'gold',    gx, 0.072, gz);
    // Sloped conical felt roof + carved wooden TOONO crown smoke-ring!
    addCone(ctx, 0.073, 0.056, ySegs, 'marbleWarm', gx, 0.076, gz);
    addCyl(ctx, 0.016, 0.018, 0.014, ySegs, 'vermilion', gx, 0.124, gz);
    addTorus(ctx, 0.016, 0.003, 4, ySegs, 'gold', gx, 0.138, gz, HALF_PI, 0, 0);
    // Painted orange-vermilion wooden yurt doorway & warm hearth glow!
    addBox(ctx, 0.022, 0.046, 0.012, 'vermilion',   gx, 0.014, gz + 0.066);
    addBox(ctx, 0.014, 0.032, 0.014, 'windowAmber', gx, 0.020, gz + 0.068);

    // Companion smaller family yurt beside it + wooden hitching post with fluttering steppe banner!
    addCyl(ctx, 0.036, 0.038, 0.036, 12, 'whitewash', 0.074, 0.014, 0.044);
    addCyl(ctx, 0.039, 0.039, 0.006, 12, 'cobalt',    0.074, 0.030, 0.044);
    addCone(ctx, 0.040, 0.032, 12, 'marbleWarm',      0.074, 0.050, 0.044);
    addCyl(ctx, 0.003, 0.004, 0.098, 5, 'woodWarm',  -0.088, 0.014, 0.048);
    addBox(ctx, 0.024, 0.012, 0.003, 'cobalt',       -0.076, 0.096, 0.048);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', gx + 0.026, 0.024, gz + 0.072);
  },

  // 6. Historic Colonial Plaza & Bell Tower (Colonia del Sacramento, Havana, Cartagena, Quito, Pelourinho)
  colonial_plaza(ctx) {
    const hi = ctx.hi;
    // Sun-warmed cobbled limestone town plaza
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'travertineLt', 0, 0, 0);
    // Central circular turquoise plaza fountain!
    addCyl(ctx, 0.026, 0.028, 0.012, 10, 'marbleWarm', 0.004, 0.014, 0.056);
    addCyl(ctx, 0.020, 0.020, 0.010, 10, 'turquoise',  0.004, 0.018, 0.056);
    addCyl(ctx, 0.004, 0.006, 0.024, 6,  'marble',     0.004, 0.020, 0.056);

    // Iconic whitewashed & ochre BAROQUE CHURCH BELL TOWER anchoring the plaza (back-left)!
    addBox(ctx, 0.082, 0.084, 0.068, 'whitewash', -0.024, 0.014, -0.036);
    addGableRoof(ctx, 0.086, 0.072, 0.028, 'terracotta', -0.024, 0.098, -0.036, 0);
    addBox(ctx, 0.036, 0.156, 0.036, 'ochrePlaza', -0.056, 0.014, -0.022);
    addBox(ctx, 0.039, 0.024, 0.039, 'windowAmber', -0.056, 0.128, -0.022);
    addDome(ctx, 0.020, 1.15, hi ? 12 : 8, 5, 'terracotta', -0.056, 0.170, -0.022);
    addCyl(ctx, 0.002, 0.003, 0.022, 4, 'gold', -0.056, 0.192, -0.022);

    // Colorful arcaded colonial townhomes framing the cobbled square (coral, pastel-blue, ochre)!
    addBox(ctx, 0.064, 0.068, 0.054, 'pastelCoral', 0.056, 0.014, -0.024);
    addGableRoof(ctx, 0.068, 0.058, 0.022, 'terracottaDk', 0.056, 0.082, -0.024, 0);
    addBox(ctx, 0.044, 0.018, 0.058, 'windowAmber', 0.056, 0.048, -0.024);
    // Real front arched colonnade loggia on the colonial townhouse!
    for (const ax of [0.038, 0.056, 0.074]) {
      addArchedWall(ctx, 0.019, 0.034, 0.008, 0.012, 0.024, 'marbleWarm', ax, 0.014, 0.006, 0, 1, 1, 1, { segs: 4 });
    }

    addBox(ctx, 0.044, 0.058, 0.056, 'pastelBlue', -0.078, 0.014, 0.034);
    addGableRoof(ctx, 0.048, 0.060, 0.020, 'terracotta', -0.078, 0.072, 0.034, HALF_PI);
    addBox(ctx, 0.048, 0.016, 0.034, 'windowAmber', -0.078, 0.042, 0.034);

    // Plaza royal palm & warm colonial street lantern
    addTree(ctx, 'palm', 0.076, 0.014, 0.058, 1.15);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.018, 0.042, 0.010);
  },

  // --- 16 REFINED & UPGRADED EXISTING ARCHETYPES ---

  // 7. Mosque & Twin Minarets
  mosque_minaret(ctx, { biome }) {
    const hi = ctx.hi;
    const domeMat = biome === 'steppe' ? 'cobalt' : biome === 'desert' ? 'turquoise' : 'gold';
    const wallMat = biome === 'desert' ? 'marbleWarm' : 'marble';
    addBox(ctx, 0.204, 0.018, 0.172, 'limestone', 0, 0, 0);
    addBox(ctx, 0.132, 0.084, 0.112, wallMat, 0, 0.018, 0);
    addArchedWall(ctx, 0.054, 0.076, 0.012, 0.032, 0.058, wallMat, 0, 0.018, 0.058, 0, 1, 1, 1, { pointed: true, segs: hi ? 6 : 4 });
    addBox(ctx, 0.032, 0.048, 0.010, 'windowAmber', 0, 0.022, 0.052);
    const dSegs = hi ? 16 : 10;
    addCyl(ctx, 0.050, 0.052, 0.024, dSegs, wallMat, 0, 0.102, 0);
    addOnionDome(ctx, 0.056, 0.108, dSegs, domeMat, 0, 0.122, 0);
    addCyl(ctx, 0.0025, 0.004, 0.028, 6, 'gold', 0, 0.226, 0);
    for (const mx of [-0.086, 0.086]) {
      addCyl(ctx, 0.010, 0.013, 0.192, hi ? 10 : 8, wallMat, mx, 0.018, 0.050);
      addCyl(ctx, 0.016, 0.016, 0.009, hi ? 10 : 8, 'lanternWarm', mx, 0.162, 0.050);
      addCone(ctx, 0.012, 0.058, hi ? 10 : 8, domeMat, mx, 0.210, 0.050);
    }
  },

  // 8. Gothic Cathedral & Twin Spires
  cathedral_spire(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.176, 0.018, 0.196, 'limestone', 0, 0, 0);
    addBox(ctx, 0.106, 0.098, 0.152, 'travertine', 0, 0.018, -0.008);
    addBox(ctx, 0.152, 0.082, 0.050, 'limestone',  0, 0.018, -0.018);
    addGableRoof(ctx, 0.148, 0.108, 0.056, 'slateRoof', 0, 0.116, -0.008, HALF_PI);
    addCone(ctx, 0.011, 0.102, 6, 'gold', 0, 0.168, -0.018);
    addCyl(ctx, 0.024, 0.024, 0.010, hi ? 14 : 10, 'windowAmber', 0, 0.094, 0.072, HALF_PI, 0, 0);
    addBox(ctx, 0.030, 0.040, 0.012, 'windowAmber', 0, 0.022, 0.070);
    for (const sx of [-0.044, 0.044]) {
      addBox(ctx, 0.036, 0.178, 0.036, 'limestone', sx, 0.018, 0.052);
      addCone(ctx, 0.023, 0.128, 6, 'slateBlue', sx, 0.196, 0.052);
    }
  },

  // 9. East / Southeast Asian Pagoda Temple
  pagoda_temple(ctx) {
    addBox(ctx, 0.182, 0.022, 0.182, 'graniteLt', 0, 0, 0);
    const levels = [
      { w: 0.108, h: 0.056, rw: 0.098, y: 0.022 },
      { w: 0.082, h: 0.048, rw: 0.078, y: 0.092 },
      { w: 0.058, h: 0.042, rw: 0.060, y: 0.154 }
    ];
    for (const lv of levels) {
      addBox(ctx, lv.w, lv.h, lv.w, 'crimson', 0, lv.y, 0);
      addBox(ctx, lv.w * 0.56, lv.h * 0.48, lv.w * 1.04, 'windowAmber', 0, lv.y + lv.h * 0.22, 0);
      addPyramid(ctx, lv.rw, 0.036, 'gold', 0, lv.y + lv.h - 0.004, 0);
    }
    addCyl(ctx, 0.003, 0.006, 0.070, 6, 'gold', 0, 0.226, 0);
    addSphere(ctx, 0.010, 6, 5, 'torchGold', 0, 0.296, 0);
  },

  // 10. Classical Ancient Ruins & Colonnade
  ancient_ruins(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.016, hi ? 18 : 12, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.192, 0.030, 0.136, 'travertine', 0, 0.014, 0);
    const cols = [
      [-0.072, -0.042, 0.152], [-0.025, -0.042, 0.152], [0.025, -0.042, 0.152], [0.072, -0.042, 0.152],
      [-0.072,  0.042, 0.152], [-0.025,  0.042, 0.152], [0.025,  0.042, 0.102], [0.072,  0.042, 0.062]
    ];
    for (const [cx, cz, ch] of cols) {
      addCyl(ctx, 0.010, 0.012, ch, hi ? 10 : 8, 'marbleWarm', cx, 0.044, cz);
    }
    addBox(ctx, 0.176, 0.022, 0.032, 'travertine', 0, 0.196, -0.042);
    addBox(ctx, 0.084, 0.022, 0.032, 'travertine', -0.046, 0.196, 0.042);
    addBox(ctx, 0.032, 0.022, 0.110, 'travertine', -0.072, 0.196, 0);
    addGableRoof(ctx, 0.096, 0.056, 0.036, 'limestone', -0.032, 0.218, -0.042, 0);
    addCyl(ctx, 0.012, 0.012, 0.042, 8, 'marbleWarm', 0.054, 0.046, 0.030, HALF_PI, 0.4, 0);
    addSphere(ctx, 0.008, 6, 5, 'lanternWarm', 0, 0.052, 0.014);
  },

  // 11. Medieval Stone Fortress & Castle
  fortress_castle(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.022, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.178, 0.078, 0.154, 'limestone', 0, 0.020, 0);
    addBox(ctx, 0.088, 0.158, 0.084, 'graniteLt', 0, 0.020, -0.014);
    addGableRoof(ctx, 0.092, 0.088, 0.054, 'terracotta', 0, 0.178, -0.014, 0);
    addBox(ctx, 0.028, 0.028, 0.088, 'windowAmber', 0, 0.122, -0.014);
    for (const [tx, tz, th] of [[-0.080, 0.062, 0.152], [0.080, 0.062, 0.152], [-0.076, -0.066, 0.176]]) {
      addCyl(ctx, 0.025, 0.028, th, hi ? 10 : 8, 'limestone', tx, 0.020, tz);
      addCone(ctx, 0.032, 0.072, hi ? 10 : 8, 'slateBlue', tx, 0.020 + th, tz);
    }
    addBox(ctx, 0.030, 0.040, 0.012, 'lanternWarm', 0, 0.022, 0.074);
  },

  // 12. Stepped Stone Pyramid / Ziggurat
  stepped_pyramid(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 18 : 10, 'emerald', 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const w = 0.194 - i * 0.025;
      addBox(ctx, w, 0.034, w, i % 2 === 0 ? 'sandstone' : 'travertine', 0, 0.012 + i * 0.034, 0);
    }
    addBox(ctx, 0.042, 0.212, 0.024, 'marbleWarm', 0, 0.012, 0.058, -0.34, 0, 0);
    addBox(ctx, 0.060, 0.050, 0.060, 'limestone', 0, 0.216, 0);
    addBox(ctx, 0.050, 0.024, 0.016, 'travertine', 0, 0.266, -0.012);
    addBox(ctx, 0.022, 0.028, 0.064, 'lanternWarm', 0, 0.224, 0);
  },

  // 13. Adobe Mudbrick Ksar & Red Sea Coral-Stone Citadel (MENA / Sahel / Arabia!)
  adobe_citadel(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.176, 0.074, 0.142, 'adobe', 0, 0.014, -0.008);
    addBox(ctx, 0.094, 0.184, 0.086, 'terracotta', 0, 0.014, -0.018);
    addCyl(ctx, 0.023, 0.036, 0.066, 4, 'adobe', 0, 0.196, -0.018, 0, Math.PI * 0.25, 0);
    addCone(ctx, 0.025, 0.030, 4, 'sandstone', 0, 0.260, -0.018, 0, Math.PI * 0.25, 0);
    addBox(ctx, 0.028, 0.032, 0.012, 'windowAmber', 0, 0.118, 0.024);
    for (const [tx, tz, th] of [[-0.078, 0.052, 0.140], [0.078, 0.052, 0.140], [-0.072, -0.068, 0.178], [0.072, -0.068, 0.178]]) {
      addCyl(ctx, 0.017, 0.025, th, 4, 'adobe', tx, 0.014, tz, 0, Math.PI * 0.25, 0);
      addCone(ctx, 0.016, 0.028, 4, 'sandstone', tx, 0.014 + th, tz, 0, Math.PI * 0.25, 0);
    }
    addBox(ctx, 0.122, 0.006, 0.006, 'woodDark', 0, 0.154, 0.026);
    addTree(ctx, 'palm', 0.080, 0.014, 0.078, 1.00);
    addBox(ctx, 0.026, 0.032, 0.012, 'lanternWarm', 0, 0.016, 0.062);
  },

  // 14. Dramatic Sculpted Smoking Stratovolcano & Glowing Magma Caldera (Mount Etna / Vesuvius / Mayon!)
  volcano_peak(ctx, { biome }) {
    const hi = ctx.hi;
    const isMed = biome === 'mediterranean';
    const isTrop = biome === 'tropical' || biome === 'island';
    const isCold = biome === 'alpine' || biome === 'arctic';
    const isDesert = biome === 'desert';
    const baseMat = isTrop ? 'emerald' : (isCold ? 'snow' : (isDesert ? 'sandstone' : 'olive'));
    const skirtMat = isTrop ? 'emeraldLt' : (isCold ? 'snow' : (isDesert ? 'terracotta' : 'olive'));

    // 1. Biome-colored foothill terrace base
    addCyl(ctx, 0.144, 0.148, 0.012, hi ? 22 : 12, baseMat, 0, 0, 0);

    // 2. Tall sharply sculptural stratovolcano (h=0.255, rBot=0.132, rTop=0.028)
    //    in lighter warm volcanic charcoal-slate (NEVER a flat black blob!)
    const segs = hi ? 22 : 14;
    addVolcanoCone(ctx, 0.132, 0.028, 0.255, segs, 'volcanicAsh', 0, 0.010, 0);
    // Lush biome-colored lower foothill skirt hugging the volcano base
    addVolcanoCone(ctx, 0.136, 0.076, 0.088, segs, skirtMat, 0, 0.010, 0);

    // 3. Sculpted radial volcanic lava ribs / buttress ridges catching directional light from every angle
    const ribCount = hi ? 6 : 5;
    for (let i = 0; i < ribCount; i++) {
      const a = (i / ribCount) * TWO_PI + 0.28;
      const pTop = [Math.cos(a) * 0.040, 0.228, Math.sin(a) * 0.040];
      const pMid = [Math.cos(a) * 0.078, 0.132, Math.sin(a) * 0.078];
      const pBot = [Math.cos(a) * 0.118, 0.042, Math.sin(a) * 0.118];
      const ribMat = i % 2 === 0 ? 'granite' : 'volcanicAsh';
      addStrut(ctx, pTop, pMid, 0.015, 0.014, ribMat);
      addStrut(ctx, pMid, pBot, 0.021, 0.018, ribMat);
    }

    // 4. Flanking parasitic cinder cone (classic Mount Etna side crater!)
    addVolcanoCone(ctx, 0.048, 0.012, 0.098, hi ? 14 : 9, 'granite', 0.068, 0.010, 0.044);
    addCyl(ctx, 0.010, 0.008, 0.008, 8, 'lavaEmber', 0.068, 0.104, 0.044);

    // 5. Biome-specific foothills (Mediterranean cypress/olive for Etna, palms for tropical, snow pines for alpine)
    if (isMed) {
      addTree(ctx, 'cypress', -0.092, 0.012,  0.062, 0.92);
      addTree(ctx, 'cypress', -0.066, 0.012,  0.094, 0.84);
      addTree(ctx, 'cypress',  0.022, 0.012,  0.106, 0.86);
      addTree(ctx, 'cypress', -0.108, 0.012, -0.024, 0.82);
      if (hi) {
        // Tiny Sicilian sunlit hillside stone house accent on Etna's olive slope
        addBox(ctx, 0.018, 0.013, 0.014, 'travertineLt', -0.042, 0.012, 0.104, 0, 0.35, 0);
        addGableRoof(ctx, 0.020, 0.016, 0.008, 'terracotta', -0.042, 0.025, 0.104, 0.35);
      }
    } else if (isTrop) {
      addTree(ctx, 'tropical', -0.086, 0.012,  0.064, 1.15);
      addTree(ctx, 'palm',     -0.042, 0.012,  0.102, 1.10);
      addTree(ctx, 'tropical',  0.024, 0.012,  0.104, 1.05);
      addTree(ctx, 'palm',     -0.104, 0.012, -0.028, 1.05);
    } else if (isCold) {
      addTree(ctx, 'snowPine', -0.088, 0.012,  0.062, 0.92);
      addTree(ctx, 'snowPine',  0.020, 0.012,  0.102, 0.86);
      addTree(ctx, 'snowPine', -0.102, 0.012, -0.024, 0.86);
    } else if (isDesert) {
      addPoly(ctx, 'dodeca', 0.018, 'terracotta', -0.088, 0.018, 0.064, 1.3, 0.6, 1.1);
      addPoly(ctx, 'icosa',  0.016, 'sandstone',   0.016, 0.016, 0.104, 1.2, 0.5, 1.2);
    } else {
      addTree(ctx, 'pine', -0.088, 0.012,  0.062, 0.92);
      addTree(ctx, 'pine',  0.018, 0.012,  0.104, 0.86);
      addTree(ctx, 'pine', -0.102, 0.012, -0.024, 0.86);
    }

    // 6. Bright glowing molten-orange caldera rim + incandescent magma core
    addTorus(ctx, 0.025, 0.0068, 5, hi ? 16 : 10, 'lavaEmber', 0, 0.264, 0, HALF_PI, 0, 0);
    addCyl(ctx, 0.022, 0.018, 0.012, hi ? 14 : 10, 'torchGold', 0, 0.256, 0);
    addCone(ctx, 0.011, 0.024, 5, 'torchGold', -0.004, 0.264, 0.004, 0.12, 0, -0.08);

    // 7. Twin cascading red-orange lava flow ribbons spilling dramatically down the upper flanks!
    const lavaAngles = [1.85, 0.92];
    const lavaStops = [
      [0.032, 0.261],
      [0.049, 0.219],
      [0.071, 0.168],
      [0.094, 0.118]
    ];
    for (let li = 0; li < lavaAngles.length; li++) {
      const a = lavaAngles[li];
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      for (let s = 0; s < lavaStops.length - 1; s++) {
        const [r0, y0] = lavaStops[s];
        const [r1, y1] = lavaStops[s + 1];
        const p0 = [ca * (r0 + 0.003), y0, sa * (r0 + 0.003)];
        const p1 = [ca * (r1 + 0.003), y1, sa * (r1 + 0.003)];
        addStrut(ctx, p0, p1, 0.0125 + s * 0.0022, 0.0085, 'lavaEmber');
        if (s < 2) {
          const g0 = [ca * (r0 + 0.0055), y0 + 0.001, sa * (r0 + 0.0055)];
          const g1 = [ca * (r1 + 0.0055), y1 + 0.001, sa * (r1 + 0.0055)];
          addStrut(ctx, g0, g1, 0.0062, 0.0055, 'torchGold');
        }
      }
    }

    // 8. Three billowing pale-grey/ivory volcanic steam & ash plume puffs floating above the summit!
    addPoly(ctx, 'dodeca', 0.022, 'graniteLt',  0.008, 0.286, -0.004, 1.15, 0.82, 1.05);
    addPoly(ctx, 'dodeca', 0.028, 'marbleWarm', 0.024, 0.308, -0.014, 1.32, 0.78, 1.12);
    addPoly(ctx, 'icosa',  0.032, 'snow',       0.046, 0.328, -0.026, 1.48, 0.72, 1.16);
    // Final lavaEmber flare so merged globe night-glow inherits vibrant molten orange-red!
    addCone(ctx, 0.012, 0.022, 5, 'lavaEmber', 0.006, 0.264, -0.003, -0.10, 0.6, 0.12);
  },

  // 15. Biome-Aware Sculptural Multi-Faceted Mountain Massif
  //     - 'arid':     Sunlit red-ochre / terracotta / sandstone desert peaks & rocky crags (NO snow, NO pine, NO chalet!)
  //     - 'tropical': Lush emerald-green granite island/jungle peaks rising from tropical vegetation (NO snow, NO chalet!)
  //     - 'snowy':    Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
  alpine_peak(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getAlpinePeakVariant({ biome, country, landmark });

    if (variant === 'arid') {
      // Sun-baked Saharan / Namib / Sinai sandy wadi floor + ochre strata ledges
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'sandLight', 0, 0, 0);
      addDome(ctx, 0.072, 0.24, hi ? 12 : 7, 4, 'sandstone', -0.056, 0.010,  0.052);
      addDome(ctx, 0.064, 0.22, hi ? 12 : 7, 4, 'sandLight',  0.062, 0.010,  0.048);

      // Sculpted multi-faceted red-ochre / terracotta / sandstone desert peaks (ZERO snow!)
      addAlpineMassifPeak(ctx, 0.094, 0.284, 5,  0.22, 'terracotta', 0, -0.008, 0.010, -0.022,  0.20);
      addAlpineMassifPeak(ctx, 0.068, 0.208, 4, -0.18, 'roseStone',  0,  0.066, 0.010,  0.006, -0.35);
      addAlpineMassifPeak(ctx, 0.064, 0.178, 4,  0.16, 'sandstone',  0, -0.070, 0.010,  0.018,  0.58);

      // Warm horizontal sandstone geological strata ledges wrapping the lower desert cliffs
      addBox(ctx, 0.128, 0.014, 0.052, 'adobe',     -0.010, 0.022,  0.022, 0,  0.12, 0);
      addBox(ctx, 0.096, 0.012, 0.044, 'ochrePlaza', 0.036, 0.038,  0.016, 0, -0.24, 0);
      if (hi) {
        addBox(ctx, 0.078, 0.011, 0.036, 'sandstone', -0.052, 0.052, 0.012, 0, 0.34, 0);
      }

      // Desert sandstone boulders scattered across the dry sandy wadi
      addPoly(ctx, 'dodeca', 0.020, 'roseStone', -0.080, 0.018,  0.068, 1.35, 0.65, 1.15);
      addPoly(ctx, 'icosa',  0.017, 'terracotta', 0.078, 0.016,  0.062, 1.25, 0.58, 1.10);
      addPoly(ctx, 'dodeca', 0.014, 'sandstone', -0.036, 0.015,  0.092, 1.20, 0.55, 1.05);

      // Tiny hidden desert wadi spring (guelta) + single oasis date palm & hardy desert scrub!
      addCyl(ctx, 0.028, 0.030, 0.004, hi ? 14 : 8, 'turquoise', 0.024, 0.010, 0.078);
      addTree(ctx, 'palm', 0.044, 0.012, 0.082, 0.92);
      addPoly(ctx, 'icosa', 0.011, 'olive', -0.014, 0.015, 0.084, 1.25, 0.55, 1.15);
      addPoly(ctx, 'icosa', 0.009, 'olive',  0.004, 0.014, 0.098, 1.20, 0.50, 1.10);
      // Warm desert camp lantern glint at dusk
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.008, 0.018, 0.078);
      return;
    }

    if (variant === 'tropical') {
      // Lush verdant tropical island / rainforest mountain base + shallow turquoise stream cove
      addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'emerald', 0, 0, 0);
      addCyl(ctx, 0.050, 0.052, 0.004, hi ? 16 : 10, 'turquoise', 0.024, 0.010, 0.078);
      addDome(ctx, 0.074, 0.34, hi ? 12 : 8, 4, 'emeraldLt',  -0.062, 0.010, 0.044);
      addDome(ctx, 0.066, 0.30, hi ? 12 : 8, 4, 'forestDark',  0.066, 0.010, 0.036);

      // Towering lush emerald-draped sculpted granite island peaks (ZERO snow, ZERO chalet!)
      addAlpineMassifPeak(ctx, 0.092, 0.292, 5,  0.22, 'emerald',    0, -0.008, 0.010, -0.020,  0.16);
      addAlpineMassifPeak(ctx, 0.066, 0.214, 4, -0.18, 'forestDark', 0,  0.062, 0.010,  0.006, -0.34);
      addAlpineMassifPeak(ctx, 0.060, 0.182, 4,  0.16, 'granite',    0, -0.068, 0.010,  0.018,  0.60);
      // Exposed tropical granite cliff buttress shoulders peeking through the emerald canopy
      addPoly(ctx, 'dodeca', 0.030, 'graniteLt', -0.018, 0.132,  0.022, 0.95, 1.35, 0.85);
      addPoly(ctx, 'dodeca', 0.024, 'granite',    0.042, 0.096,  0.028, 1.05, 1.15, 0.90);

      // Tropical rainforest palms & lush broadleaf canopy trees around the emerald foothills
      addTree(ctx, 'palm',     -0.078, 0.012,  0.072, 1.15);
      addTree(ctx, 'tropical', -0.040, 0.012,  0.090, 1.05);
      addTree(ctx, 'palm',      0.080, 0.012,  0.060, 1.10);
      addTree(ctx, 'tropical', -0.096, 0.012,  0.024, 0.95);
      if (hi) {
        addTree(ctx, 'tropical', 0.088, 0.012, -0.026, 0.92);
        addPoly(ctx, 'icosa', 0.009, 'coralPink', -0.018, 0.020, 0.094, 1.2, 0.7, 1.2);
      }
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.012, 0.018, 0.082);
      return;
    }

    // Default 'snowy': Crisp jagged granite massif with cascading snowfields, glacial tarn & alpine pines!
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 20 : 12, 'olive', 0, 0, 0);
    addCyl(ctx, 0.056, 0.058, 0.005, hi ? 16 : 10, 'turquoise', 0.018, 0.010, 0.074);
    addTorus(ctx, 0.056, 0.0032, 4, hi ? 16 : 10, 'iceBlue', 0.018, 0.014, 0.074, HALF_PI, 0, 0);

    // Hero Central Faceted Massif (asymmetric arête ribs + cascading snowfield mantle!)
    addAlpineMassifPeak(ctx, 0.096, 0.306, 5, 0.24, 'granite',   0.62, -0.008, 0.010, -0.022,  0.18);
    // Twin Flanking Sculpted Buttress Peaks
    addAlpineMassifPeak(ctx, 0.068, 0.218, 4, -0.20, 'basalt',   0.56,  0.064, 0.010,  0.008, -0.35);
    addAlpineMassifPeak(ctx, 0.064, 0.186, 4,  0.18, 'graniteLt', 0.50, -0.072, 0.010,  0.018,  0.62);

    // Sculpted glacial ice tongue winding down the saddle into the turquoise tarn
    addBox(ctx, 0.024, 0.014, 0.068, 'iceBlue', 0.024, 0.026, 0.034, 0.42, -0.18, 0);

    // Alpine snow-dusted foothill pines + cozy timber mountain chalet refuge
    addTree(ctx, 'snowPine', -0.076, 0.012,  0.074, 0.95);
    addTree(ctx, 'pine',     -0.046, 0.012,  0.094, 0.88);
    addTree(ctx, 'snowPine',  0.080, 0.012,  0.062, 0.90);
    if (hi) {
      addTree(ctx, 'pine',   -0.094, 0.012,  0.032, 0.82);
    }
    // Timber alpine refuge cabin beside the glacial tarn
    addBox(ctx, 0.022, 0.014, 0.018, 'woodWarm',    -0.024, 0.012, 0.084);
    addGableRoof(ctx, 0.026, 0.022, 0.012, 'slateRoof', -0.024, 0.026, 0.084, 0);
    addBox(ctx, 0.010, 0.008, 0.020, 'windowAmber', -0.024, 0.016, 0.084);
  },

  // 16. Tropical Coral Atoll & Lagoon (STRICTLY Tropical / Subtropical!)
  coral_atoll(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.014, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.114, 0.004, 4, hi ? 20 : 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    addDome(ctx, 0.094, 0.34, hi ? 12 : 8, 5, 'sandLight', -0.012, 0.012, -0.006);
    addCone(ctx, 0.062, 0.204, 7, 'emerald',   -0.024, 0.024, -0.018);
    addCone(ctx, 0.038, 0.118, 6, 'emeraldLt',  0.028, 0.022, -0.038);
    addPoly(ctx, 'icosa', 0.020, 'coralPink', 0.072, 0.018,  0.048, 1.2, 0.7, 1.0);
    addPoly(ctx, 'icosa', 0.018, 'coralPink', 0.082, 0.016, -0.026, 1.0, 0.7, 1.2);
    addTree(ctx, 'palm',  0.026, 0.024,  0.038, 1.85);
    addTree(ctx, 'palm', -0.052, 0.034,  0.042, 1.65);
    addTree(ctx, 'palm', -0.018, 0.164, -0.016, 1.45);
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', 0.052, 0.028, 0.064);
  },

  // 17. Waterfall Canyon & Gorge
  waterfall_canyon(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.016, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.184, 0.202, 0.090, 'granite', 0, 0.014, -0.042);
    addBox(ctx, 0.190, 0.026, 0.094, 'emerald', 0, 0.214, -0.042);
    addBox(ctx, 0.064, 0.164, 0.074, 'travertine', -0.072, 0.014, 0.026);
    addBox(ctx, 0.064, 0.164, 0.074, 'travertine',  0.072, 0.014, 0.026);
    addBox(ctx, 0.054, 0.218, 0.018, 'turquoise', 0, 0.016, 0.004);
    addBox(ctx, 0.030, 0.216, 0.022, 'waterFoam', 0, 0.016, 0.006);
    addPoly(ctx, 'icosa', 0.028, 'waterFoam', 0, 0.028, 0.040, 1.5, 0.6, 1.0);
    addTree(ctx, 'pine', -0.066, 0.238, -0.038, 0.90);
    addTree(ctx, 'pine',  0.066, 0.238, -0.038, 0.90);
    addSphere(ctx, 0.008, 6, 4, 'beaconCyan', 0, 0.028, 0.064);
  },

  // 18. Desert Rock Arch & Golden Dunes
  desert_arch_dunes(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'sandLight', 0, 0, 0);
    addDome(ctx, 0.076, 0.65, hi ? 12 : 8, 5, 'sandstone', -0.052, 0.012, 0.040);
    addDome(ctx, 0.068, 0.55, hi ? 12 : 8, 5, 'sandLight',  0.058, 0.012, 0.046);
    addCyl(ctx, 0.021, 0.032, 0.172, 7, 'roseStone', -0.062, 0.012, -0.014, 0, 0, -0.10);
    addCyl(ctx, 0.021, 0.032, 0.172, 7, 'roseStone',  0.062, 0.012, -0.014, 0, 0,  0.10);
    addTorus(ctx, 0.060, 0.022, 6, hi ? 14 : 10, 'terracotta', 0, 0.178, -0.014, 0, 0, 0, Math.PI);
    addTree(ctx, 'palm', 0.012, 0.014, 0.060, 1.40);
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', -0.022, 0.022, 0.072);
  },

  // 19. Baobab & Savanna Wildlife Sanctuary (STRICTLY Sub-Saharan Africa & Madagascar!)
  baobab_savanna(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'savannaGrass', 0, 0, 0);
    addCyl(ctx, 0.052, 0.054, 0.006, hi ? 14 : 10, 'turquoise', 0.052, 0.012, 0.056);
    addCyl(ctx, 0.028, 0.050, 0.164, hi ? 12 : 9, 'adobe', -0.022, 0.014, -0.016);
    const branches = [[-0.038, 0.020, 0.45], [0.036, 0.018, -0.45], [0, -0.034, 0.35]];
    for (const [bx, bz, tilt] of branches) {
      addCyl(ctx, 0.009, 0.016, 0.072, 6, 'woodWarm', -0.022 + bx * 0.5, 0.166, -0.016 + bz * 0.5, bz * 8, 0, tilt);
    }
    addPoly(ctx, 'dodeca', 0.074, 'emerald', -0.022, 0.242, -0.016, 1.35, 0.56, 1.25);
    addPoly(ctx, 'icosa',  0.050, 'olive',    0.030, 0.228, -0.020, 1.15, 0.52, 1.10);
    addTree(ctx, 'acacia', 0.068, 0.014, -0.028, 1.40);
    addSphere(ctx, 0.008, 6, 4, 'lanternWarm', -0.066, 0.022, 0.068);
  },

  // 20. Dense Multi-Tiered "Impenetrable" Rainforest Canopy & Winding Jungle River (Bwindi / Amazon / Congo!)
  rainforest_canopy(ctx) {
    const hi = ctx.hi;
    // 1. Rolling moss-green rainforest hills bisected by a shimmering winding turquoise jungle river
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'forestDark', 0, 0, 0);
    addDome(ctx, 0.082, 0.56, hi ? 12 : 8, 5, 'forestDark', -0.054, 0.008, -0.042);
    addDome(ctx, 0.076, 0.52, hi ? 12 : 8, 5, 'emerald',     0.062, 0.008, -0.034);
    addDome(ctx, 0.064, 0.30, hi ? 10 : 7, 4, 'olive',      -0.058, 0.008,  0.052);
    addDome(ctx, 0.058, 0.28, hi ? 10 : 7, 4, 'forestDark',  0.066, 0.008,  0.048);

    // Shimmering winding turquoise river + mini hillside cascade glint
    addBox(ctx, 0.030, 0.0055, 0.084, 'turquoise',  0.008, 0.010, -0.056, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.0055, 0.082, 'turquoise',  0.014, 0.010,  0.014, 0,  0.28, 0);
    addBox(ctx, 0.038, 0.0055, 0.072, 'turquoise',  0.006, 0.010,  0.082, 0, -0.22, 0);
    addBox(ctx, 0.018, 0.022,  0.012, 'waterFoam',  0.002, 0.014, -0.068, 0.35, -0.10, 0);
    addPoly(ctx, 'icosa', 0.015, 'waterFoam', 0.006, 0.016, -0.052, 1.35, 0.40, 1.15);

    // 2. Three towering emergent kapok / mahogany canopy giants with flared buttress trunks
    //    and wide overlapping layered umbrella crowns (y = 0.19 .. 0.26!)
    // Giant 1 (Hero center-left kapok giant)
    addCyl(ctx, 0.014, 0.028, 0.186, hi ? 10 : 7, 'woodWarm', -0.024, 0.012, -0.024);
    for (let b = 0; b < 3; b++) {
      const ba = b * (TWO_PI / 3) + 0.4;
      addStrut(
        ctx,
        [-0.024 + Math.cos(ba) * 0.012, 0.068, -0.024 + Math.sin(ba) * 0.012],
        [-0.024 + Math.cos(ba) * 0.036, 0.012, -0.024 + Math.sin(ba) * 0.036],
        0.010, 0.010, 'woodDark'
      );
    }
    addPoly(ctx, 'dodeca', 0.068, 'emerald',    -0.024, 0.214, -0.024, 1.48, 0.54, 1.38);
    addPoly(ctx, 'icosa',  0.054, 'emeraldLt',  -0.044, 0.232, -0.010, 1.34, 0.48, 1.26);
    addPoly(ctx, 'icosa',  0.048, 'forestDark',  0.006, 0.224, -0.038, 1.28, 0.50, 1.22);

    // Giant 2 (Right-mid mahogany emergent giant)
    addCyl(ctx, 0.012, 0.023, 0.156, hi ? 9 : 7, 'woodWarm', 0.058, 0.012, -0.020);
    addPoly(ctx, 'dodeca', 0.058, 'emeraldLt',  0.058, 0.182, -0.020, 1.40, 0.56, 1.32);
    addPoly(ctx, 'icosa',  0.044, 'emerald',    0.042, 0.198, -0.006, 1.25, 0.50, 1.20);

    // Giant 3 (Left-front rainforest canopy giant)
    addCyl(ctx, 0.011, 0.020, 0.128, hi ? 8 : 6, 'woodDark', -0.072, 0.012, 0.022);
    addPoly(ctx, 'dodeca', 0.052, 'forestDark', -0.072, 0.152, 0.022, 1.38, 0.58, 1.30);
    addPoly(ctx, 'icosa',  0.038, 'emerald',    -0.056, 0.166, 0.036, 1.22, 0.52, 1.18);

    // 3. Nine tightly packed mid-story & understory broadleaf jungle crowns clustering densely
    //    around the entire mound (r = 0.04 .. 0.118) so it reads truly lush & impenetrable!
    const midCrowns = [
      [-0.094, 0.012, -0.034, 0.088, 0.042, 'emerald'],
      [-0.038, 0.012, -0.088, 0.096, 0.044, 'forestDark'],
      [ 0.032, 0.012, -0.086, 0.092, 0.040, 'olive'],
      [ 0.102, 0.012, -0.036, 0.084, 0.040, 'forestDark'],
      [ 0.092, 0.012,  0.036, 0.080, 0.042, 'emerald'],
      [ 0.054, 0.012,  0.084, 0.068, 0.036, 'emeraldLt'],
      [-0.048, 0.012,  0.088, 0.072, 0.038, 'emeraldLt'],
      [-0.104, 0.012,  0.044, 0.070, 0.036, 'olive'],
      [ 0.018, 0.012,  0.036, 0.096, 0.042, 'emerald']
    ];
    for (let i = 0; i < midCrowns.length; i++) {
      const [tx, ty, tz, th, cr, cm] = midCrowns[i];
      addCyl(ctx, 0.006, 0.010, th, 5, i % 2 === 0 ? 'woodDark' : 'woodWarm', tx, ty, tz);
      addPoly(ctx, i % 2 === 0 ? 'icosa' : 'dodeca', cr, cm, tx, ty + th + cr * 0.22, tz, 1.28, 0.68, 1.22, i * 0.5);
    }

    // Graceful rainforest palms leaning over the winding turquoise riverbanks
    addTree(ctx, 'palm', -0.014, 0.012,  0.078, 1.25);
    addTree(ctx, 'palm',  0.044, 0.012,  0.046, 1.15);

    // 4. Tiny vibrant rainforest flower accents + glowing riverbank/canopy accents
    addPoly(ctx, 'icosa', 0.0095, 'coralPink',  -0.030, 0.024,  0.094, 1.2, 0.7, 1.2);
    addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza',  0.036, 0.022,  0.088, 1.2, 0.7, 1.2);
    if (hi) {
      addPoly(ctx, 'icosa', 0.0090, 'coralPink',  0.068, 0.094,  0.036, 1.2, 0.7, 1.2);
      addPoly(ctx, 'icosa', 0.0085, 'ochrePlaza', -0.068, 0.096,  0.042, 1.2, 0.7, 1.2);
    }
    // Subtle shimmering river glint & warm canopy firefly lantern (seated cleanly — never floating!)
    addSphere(ctx, 0.0070, 6, 4, 'beaconCyan',  0.010, 0.016, 0.082);
    addSphere(ctx, 0.0065, 6, 4, 'torchGold',  -0.028, 0.146, 0.016);
  },

  // 21. Modern Architectural Skyline
  modern_skyline(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 12, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.060, 0.240, 0.060, 'glassSky', -0.012, 0.014, -0.012);
    addBox(ctx, 0.042, 0.052, 0.042, 'titanium', -0.012, 0.254, -0.012);
    addCone(ctx, 0.007, 0.060, 6, 'titanium', -0.012, 0.306, -0.012);
    addSphere(ctx, 0.0075, 6, 4, 'beaconCyan', -0.012, 0.366, -0.012);
    addBox(ctx, 0.064, 0.017, 0.064, 'windowAmber', -0.012, 0.110, -0.012);
    addBox(ctx, 0.064, 0.017, 0.064, 'beaconCyan',  -0.012, 0.188, -0.012);
    addBox(ctx, 0.048, 0.178, 0.048, 'marbleWarm', 0.054, 0.014, 0.026);
    addBox(ctx, 0.052, 0.015, 0.052, 'windowAmber', 0.054, 0.124, 0.026);
    addCyl(ctx, 0.025, 0.028, 0.140, hi ? 12 : 8, 'steel', -0.066, 0.014, 0.034);
    addDome(ctx, 0.025, 0.9, hi ? 12 : 8, 5, 'glassSky', -0.066, 0.154, 0.034);
  },

  // 22. Coastal Lighthouse & Headland
  coastal_lighthouse(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 14, 'oceanDeep', 0, 0, 0);
    addVolcanoCone(ctx, 0.116, 0.072, 0.056, hi ? 14 : 9, 'granite', 0, 0.012, 0);
    const lSegs = hi ? 14 : 10;
    addCyl(ctx, 0.030, 0.038, 0.058, lSegs, 'whitewash', -0.014, 0.062, -0.006);
    addCyl(ctx, 0.025, 0.030, 0.052, lSegs, 'vermilion', -0.014, 0.120, -0.006);
    addCyl(ctx, 0.020, 0.025, 0.052, lSegs, 'whitewash', -0.014, 0.172, -0.006);
    addCyl(ctx, 0.030, 0.030, 0.009, lSegs, 'ironDark',  -0.014, 0.224, -0.006);
    addCyl(ctx, 0.020, 0.020, 0.030, lSegs, 'torchGold', -0.014, 0.233, -0.006);
    addCone(ctx, 0.025, 0.038, lSegs, 'vermilion', -0.014, 0.263, -0.006);
    addBox(ctx, 0.056, 0.034, 0.042, 'whitewash', 0.040, 0.062, 0.016);
    addGableRoof(ctx, 0.060, 0.046, 0.022, 'terracotta', 0.040, 0.096, 0.016, 0);
    addBox(ctx, 0.018, 0.014, 0.044, 'windowAmber', 0.040, 0.070, 0.016);
  },

  // --- 4 BRAND-NEW v18 SPECIALIZED ARCHETYPES ---

  // 23. Sunlit Agricultural, Vineyard, Rice & Tulip Terraces (Battir, Tokaj, Alto Douro, Banaue, Jatiluwih, Keukenhof!)
  terraced_hills(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getTerracedHillsVariant({ biome, country, landmark });
    const segs = hi ? 22 : 12;

    if (variant === 'tulip') {
      // Sunlit Dutch polder meadow + canal + geometric blooming tulip color ribbons + brick garden cottage!
      addCyl(ctx, 0.144, 0.150, 0.012, segs, 'emerald', 0, 0, 0);
      // Shimmering Dutch garden canal cutting neatly across the front-left corner
      addBox(ctx, 0.175, 0.0045, 0.024, 'turquoise', -0.020, 0.010, 0.076, 0, -0.22, 0);
      // Charming arched timber garden footbridge spanning the canal
      addBox(ctx, 0.026, 0.006, 0.036, 'woodWarm', -0.016, 0.016, 0.076, 0, -0.22, 0);
      addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.026, 0.018, 0.076, 0, -0.22, 0);
      addBox(ctx, 0.004, 0.012, 0.036, 'woodDark', -0.006, 0.018, 0.076, 0, -0.22, 0);

      // 6 vibrant geometric tulip flower ribbon beds rising softly toward the back garden!
      const tulipRows = [
        { z:  0.044, w: 0.214, h: 0.014, mat: 'vermilion' },
        { z:  0.020, w: 0.226, h: 0.016, mat: 'gold' },
        { z: -0.004, w: 0.224, h: 0.018, mat: 'coralPink' },
        { z: -0.028, w: 0.212, h: 0.020, mat: 'violetBloom' },
        { z: -0.052, w: 0.188, h: 0.022, mat: 'pastelCoral' },
        { z: -0.076, w: 0.148, h: 0.024, mat: 'whitewash' }
      ];
      for (const row of tulipRows) {
        addBox(ctx, row.w, row.h * 0.55, 0.017, 'emeraldLt', 0, 0.012, row.z);
        addBox(ctx, row.w * 0.96, row.h * 0.55, 0.013, row.mat, 0, 0.012 + row.h * 0.50, row.z);
      }

      // Charming Dutch brick & terracotta garden pavilion overlooking the blooming fields
      addBox(ctx, 0.052, 0.044, 0.038, 'brick', 0.054, 0.014, -0.066, 0, -0.24, 0);
      addGableRoof(ctx, 0.058, 0.044, 0.026, 'terracotta', 0.054, 0.058, -0.066, -0.24);
      addBox(ctx, 0.032, 0.016, 0.041, 'windowAmber', 0.054, 0.030, -0.066, 0, -0.24, 0);
      addTree(ctx, 'deciduous', -0.088, 0.012, -0.058, 0.95);
      addTree(ctx, 'cypress',    0.104, 0.012, -0.028, 0.90);
      addTree(ctx, 'deciduous', -0.098, 0.012,  0.018, 0.82);
      addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0.022, 0.024, 0.070);
      return;
    }

    if (variant === 'rice') {
      // Sculpted Asian amphitheater rice terraces with stepped stone walls & glistening flooded paddy water pools!
      addCyl(ctx, 0.144, 0.150, 0.012, segs, 'forestDark', 0, 0, 0);
      // 5 ascending semicircular curved terrace tiers stepping cleanly up toward the back crest
      const tiers = [
        { r: 0.132, y: 0.012, h: 0.022, z:  0.004, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.112, y: 0.034, h: 0.024, z: -0.014, water: 'saltMirror', crop: 'emerald' },
        { r: 0.092, y: 0.058, h: 0.024, z: -0.032, water: 'turquoise',  crop: 'emeraldLt' },
        { r: 0.072, y: 0.082, h: 0.024, z: -0.048, water: 'saltMirror', crop: 'emerald' },
        { r: 0.052, y: 0.106, h: 0.024, z: -0.064, water: 'turquoise',  crop: 'emeraldLt' }
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        // Stone-and-earth retaining bund wall
        addCyl(ctx, t.r, t.r + 0.005, t.h, hi ? 20 : 12, i % 2 === 0 ? 'travertine' : 'cocoaHillLt', 0, t.y, t.z);
        // Shimmering flooded rice-paddy water mirror resting atop the terrace step
        addCyl(ctx, t.r - 0.006, t.r - 0.006, 0.004, hi ? 18 : 10, t.water, 0, t.y + t.h - 0.001, t.z);
        // Crisp emerald young rice-shoot rim crowning the terrace lip
        addTorus(ctx, t.r - 0.003, 0.0036, 4, hi ? 18 : 10, t.crop, 0, t.y + t.h + 0.002, t.z, HALF_PI, 0, 0);
      }
      // Verdant misty emerald hill crown behind the upper rice steps
      addDome(ctx, 0.054, 0.92, hi ? 12 : 8, 5, 'emerald',    -0.014, 0.126, -0.076);
      addDome(ctx, 0.040, 0.85, hi ? 10 : 7, 4, 'forestDark',  0.036, 0.102, -0.064);

      // Charming elevated timber-and-thatch hillside rice pavilion perched on a sunlit terrace!
      addBox(ctx, 0.034, 0.012, 0.028, 'woodDark',     0.036, 0.060,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.032, 0.022, 0.026, 'woodWarm',     0.036, 0.072,  0.020, 0, -0.35, 0);
      addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  0.036, 0.078,  0.020, 0, -0.35, 0);
      addGableRoof(ctx, 0.042, 0.036, 0.020, 'savannaGrass', 0.036, 0.094, 0.020, -0.35);

      // Tropical palms & hillside foliage framing the golden-emerald terraces
      addTree(ctx, 'palm',     -0.088, 0.036,  0.036, 1.05);
      addTree(ctx, 'palm',      0.084, 0.036,  0.028, 1.00);
      addTree(ctx, 'tropical', -0.056, 0.084, -0.048, 0.88);
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', 0.014, 0.068, 0.048);
      return;
    }

    // Default 'vineyard': 5 Stepped Curving Limestone-Retained Agricultural, Vineyard & Olive Terraces + Stone Farmhouse!
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'olive', 0, 0, 0);

    // 5 stepped curving warm dry-stone limestone terraces climbing from front-left up to back-right!
    const steps = [
      { r: 0.134, y: 0.012, h: 0.022, x: -0.006, z:  0.006, topMat: 'olive',        wallMat: 'limestone' },
      { r: 0.114, y: 0.034, h: 0.024, x:  0.004, z: -0.012, topMat: 'savannaGrass', wallMat: 'travertine' },
      { r: 0.094, y: 0.058, h: 0.024, x:  0.012, z: -0.028, topMat: 'emerald',      wallMat: 'limestone' },
      { r: 0.074, y: 0.082, h: 0.024, x:  0.020, z: -0.044, topMat: 'olive',        wallMat: 'travertineLt' },
      { r: 0.054, y: 0.106, h: 0.024, x:  0.024, z: -0.056, topMat: 'emeraldLt',    wallMat: 'limestone' }
    ];
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      // Dry-stone limestone retaining wall
      addCyl(ctx, s.r, s.r + 0.005, s.h, hi ? 20 : 12, s.wallMat, s.x, s.y, s.z);
      // Sunlit agricultural terrace bench soil/crop carpet
      addCyl(ctx, s.r - 0.004, s.r - 0.004, 0.004, hi ? 18 : 10, s.topMat, s.x, s.y + s.h - 0.001, s.z);
    }

    // Neat sculpted vineyard trellis hedgerows & emerald olive groves hugging the stepped terraces!
    const vineRows = [
      [-0.046, 0.036,  0.084, 0.074,  0.22, 'forestDark'],
      [ 0.038, 0.036,  0.076, 0.068, -0.28, 'emerald'],
      [-0.038, 0.060,  0.054, 0.070,  0.18, 'emerald'],
      [ 0.044, 0.060,  0.046, 0.062, -0.26, 'forestDark'],
      [-0.028, 0.084,  0.024, 0.064,  0.16, 'olive'],
      [ 0.046, 0.084,  0.016, 0.054, -0.24, 'emerald']
    ];
    for (const [vx, vy, vz, vw, vry, vmat] of vineRows) {
      addBox(ctx, vw, 0.010, 0.010, vmat, vx, vy, vz, 0, vry, 0);
    }

    // Rounded silvery-green Mediterranean olive trees along the stone terrace benches
    addPoly(ctx, 'icosa', 0.015, 'olive',    -0.086, 0.048,  0.042, 1.20, 0.78, 1.15);
    addPoly(ctx, 'icosa', 0.014, 'emeraldLt',-0.068, 0.072,  0.010, 1.15, 0.78, 1.12);
    addPoly(ctx, 'icosa', 0.015, 'olive',     0.086, 0.048,  0.024, 1.18, 0.76, 1.15);
    if (hi) {
      addPoly(ctx, 'icosa', 0.013, 'olive',   -0.052, 0.096, -0.024, 1.15, 0.75, 1.10);
      addPoly(ctx, 'icosa', 0.012, 'emerald',  0.078, 0.072, -0.018, 1.12, 0.75, 1.10);
    }

    // Slender Mediterranean cypresses framing the curving sunlit hillside!
    addTree(ctx, 'cypress', -0.098, 0.014,  0.066, 0.98);
    addTree(ctx, 'cypress', -0.078, 0.036,  0.078, 0.92);
    addTree(ctx, 'cypress',  0.096, 0.014,  0.056, 0.95);
    addTree(ctx, 'cypress', -0.018, 0.130, -0.062, 0.88);
    if (hi) {
      addTree(ctx, 'cypress', 0.070, 0.106, -0.042, 0.86);
    }

    // Charming sunlit terracotta-roofed hillside stone farmhouse crowning the upper terrace!
    const fx = 0.026;
    const fy = 0.130;
    const fz = -0.054;
    addBox(ctx, 0.048, 0.034, 0.036, 'marbleWarm', fx, fy, fz, 0, -0.22, 0);
    addGableRoof(ctx, 0.054, 0.042, 0.020, 'terracotta', fx, fy + 0.034, fz, -0.22);
    addBox(ctx, 0.028, 0.013, 0.039, 'windowAmber', fx, fy + 0.014, fz, 0, -0.22, 0);
    addBox(ctx, 0.008, 0.018, 0.008, 'travertine',  fx + 0.014, fy + 0.042, fz - 0.006, 0, -0.22, 0);
    // Warm sunlit courtyard lantern welcoming dusk
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', fx - 0.018, fy + 0.010, fz + 0.026);
  },

  // 24. Serene Lake, Marsh & Reed Sanctuary (Uros, Inle Lake, Maracaibo, Turkana, Balaton, Okavango, Pantanal, Giethoorn!)
  lake_wetland(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Wide glistening turquoise-azure freshwater lake & wetland mirror
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.128, 0.130, 0.004, segs, 'turquoise', 0.006, 0.010, 0.008);
    addCyl(ctx, 0.068, 0.070, 0.0025, hi ? 18 : 10, 'saltMirror', 0.012, 0.0125, 0.032);
    addTorus(ctx, 0.076, 0.0020, 4, hi ? 18 : 10, 'waterFoam', 0.012, 0.014, 0.032, HALF_PI, 0, 0.4, 2.2);

    // 2. Gently curving low grassy shore banks & floating golden reed islet (NO canyon walls, NO mountain!)
    addDome(ctx, 0.062, 0.30, hi ? 12 : 8, 4, 'olive',       -0.062, 0.009, -0.054);
    addDome(ctx, 0.052, 0.28, hi ? 12 : 8, 4, 'emeraldLt',    0.064, 0.009, -0.060);
    addDome(ctx, 0.044, 0.24, hi ? 10 : 7, 4, 'savannaGrass', -0.090, 0.009,  0.018);
    // Floating golden totora-reed marsh island resting cleanly on the water
    addCyl(ctx, 0.044, 0.048, 0.012, hi ? 14 : 9, 'savannaGrass', -0.046, 0.011, -0.022);
    addCyl(ctx, 0.038, 0.040, 0.004, hi ? 12 : 8, 'olive',        -0.046, 0.022, -0.022);

    // 3. Charming miniature thatched reed/stilt pavilion on the reed marsh islet!
    addBox(ctx, 0.036, 0.008, 0.028, 'woodDark',     -0.050, 0.022, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.034, 0.022, 0.026, 'savannaGrass', -0.050, 0.030, -0.028, 0, 0.28, 0);
    addBox(ctx, 0.020, 0.012, 0.028, 'windowAmber',  -0.050, 0.036, -0.028, 0, 0.28, 0);
    addGableRoof(ctx, 0.044, 0.036, 0.022, 'terracotta', -0.050, 0.052, -0.028, 0.28);

    // 4. Handcrafted miniature wooden boardwalk pier jutting out over the turquoise water!
    addBox(ctx, 0.074, 0.005, 0.022, 'woodWarm', 0.066, 0.022, -0.012, 0, -0.32, 0);
    for (const [px, pz] of [[0.038, 0.004], [0.062, -0.004], [0.086, -0.014], [0.046, -0.012], [0.070, -0.020]]) {
      addCyl(ctx, 0.0024, 0.0028, 0.014, 5, 'woodDark', px, 0.010, pz);
    }
    // Dockside warm lantern post
    addCyl(ctx, 0.0022, 0.0026, 0.024, 5, 'woodDark', 0.034, 0.024, -0.002);
    addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', 0.034, 0.050, -0.002);

    // 5. Handcrafted miniature wooden reed/stilt boat gliding serenely across the foreground lake!
    const bx = 0.004;
    const bz = 0.054;
    addBox(ctx, 0.050, 0.009, 0.016, 'woodWarm',     bx,         0.013, bz, 0,  0.22, 0);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx - 0.028, 0.016, bz + 0.006, 0,  0.22,  1.12);
    addCone(ctx, 0.009, 0.020, 5,    'savannaGrass', bx + 0.028, 0.016, bz - 0.006, 0,  0.22, -1.12);
    addBox(ctx, 0.018, 0.012, 0.015, 'travertineLt', bx - 0.002, 0.022, bz, 0,  0.22, 0);
    if (hi) {
      addCyl(ctx, 0.0018, 0.0020, 0.038, 5, 'woodDark', bx + 0.014, 0.016, bz + 0.008, 0.25, 0, -0.35);
    }

    // 6. Lush golden-green shoreline reed & papyrus beds framing the banks!
    const reedClumps = [
      [-0.098, 0.014, -0.034, 0.044, 'savannaGrass'],
      [-0.086, 0.016, -0.052, 0.052, 'olive'],
      [-0.072, 0.018, -0.074, 0.048, 'emerald'],
      [-0.032, 0.018, -0.088, 0.050, 'savannaGrass'],
      [ 0.012, 0.016, -0.084, 0.046, 'olive'],
      [ 0.052, 0.016, -0.080, 0.052, 'emerald'],
      [ 0.084, 0.016, -0.054, 0.048, 'savannaGrass'],
      [ 0.104, 0.014, -0.014, 0.042, 'olive'],
      [-0.104, 0.014,  0.026, 0.042, 'savannaGrass'],
      [-0.088, 0.014,  0.054, 0.038, 'emerald']
    ];
    for (let i = 0; i < reedClumps.length; i++) {
      const [rx, ry, rz, rh, rmat] = reedClumps[i];
      addCone(ctx, 0.0052, rh, 5, rmat, rx, ry, rz, (i % 3 - 1) * 0.10, i * 0.7, ((i + 1) % 3 - 1) * 0.08);
      if (hi) {
        addCone(ctx, 0.0042, rh * 0.82, 5, i % 2 === 0 ? 'emeraldLt' : 'savannaGrass', rx + 0.008, ry, rz + 0.006, 0.10, i, -0.10);
      }
    }

    // 7. Floating emerald lotus/lily pads + tiny white wading waterbirds (egrets/cranes)!
    const pads = [[-0.052, 0.058, 0.012], [-0.036, 0.072, 0.010], [0.062, 0.046, 0.012], [0.078, 0.034, 0.009]];
    for (let i = 0; i < pads.length; i++) {
      const [lx, lz, lr] = pads[i];
      addCyl(ctx, lr, lr, 0.0022, 8, 'emeraldLt', lx, 0.013, lz);
      if (i % 2 === 0) {
        addPoly(ctx, 'icosa', 0.0042, i === 0 ? 'coralPink' : 'whitewash', lx, 0.0165, lz, 1.1, 0.8, 1.1);
      }
    }
    // Two tiny graceful white wading egrets/cranes standing in the shallows
    for (const [bxW, bzW, yawW] of [[-0.072, 0.028, 0.4], [0.052, -0.052, -0.6]]) {
      addCyl(ctx, 0.0014, 0.0016, 0.014, 4, 'woodDark', bxW, 0.012, bzW);
      addSphere(ctx, 0.0055, 6, 4, 'whitewash', bxW, 0.026, bzW, 1.35, 0.85, 0.90);
      addCyl(ctx, 0.0018, 0.0022, 0.012, 5, 'whitewash', bxW + Math.cos(yawW) * 0.005, 0.028, bzW + Math.sin(yawW) * 0.005);
      addSphere(ctx, 0.0032, 5, 4, 'whitewash', bxW + Math.cos(yawW) * 0.006, 0.040, bzW + Math.sin(yawW) * 0.006);
    }
    addSphere(ctx, 0.0058, 6, 4, 'beaconCyan', 0.016, 0.016, 0.092);
  },

  // 25. Geothermal Geyser & Mineral Springs (Yellowstone, Rotorua, Pamukkale, Dallol, Hell's Gate, Kamchatka!)
  geothermal_springs(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Warm ivory-travertine mineral crust base
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'travertine', 0, 0, 0);

    // 2. Stepped eccentric silica-travertine & golden-ochre sinter terraces (Grand Prismatic + Pamukkale!)
    addCyl(ctx, 0.126, 0.132, 0.012, hi ? 20 : 12, 'travertineLt', -0.008, 0.012, -0.010);
    addCyl(ctx, 0.098, 0.104, 0.014, hi ? 18 : 12, 'whitewash',    -0.024, 0.024, -0.024);
    addCyl(ctx, 0.072, 0.078, 0.014, hi ? 16 : 10, 'sandstone',    -0.036, 0.038, -0.036);

    // 3. Hero Concentric Glowing Grand Prismatic Hot-Spring Mineral Pool (front-right basin!)
    const px = 0.034;
    const pz = 0.036;
    addCyl(ctx, 0.068, 0.072, 0.007, hi ? 20 : 12, 'terracotta',  px, 0.014, pz);
    addCyl(ctx, 0.058, 0.060, 0.006, hi ? 20 : 12, 'ochrePlaza',  px, 0.017, pz);
    addCyl(ctx, 0.046, 0.048, 0.005, hi ? 18 : 12, 'verdigris',   px, 0.020, pz);
    addCyl(ctx, 0.036, 0.038, 0.005, hi ? 18 : 10, 'turquoise',   px, 0.022, pz);
    addCyl(ctx, 0.018, 0.018, 0.004, hi ? 14 : 8,  'beaconCyan',  px, 0.024, pz);

    // 4. Cascading Pamukkale-style snowy-ivory travertine shelf pools stepping down front-left!
    const shelves = [
      { x: -0.064, y: 0.036, z:  0.020, r: 0.032 },
      { x: -0.074, y: 0.022, z:  0.056, r: 0.030 },
      { x: -0.034, y: 0.018, z:  0.078, r: 0.026 }
    ];
    for (const sh of shelves) {
      addCyl(ctx, sh.r, sh.r + 0.004, 0.012, hi ? 14 : 8, 'whitewash', sh.x, sh.y, sh.z);
      addCyl(ctx, sh.r - 0.005, sh.r - 0.005, 0.004, hi ? 12 : 8, 'saltMirror', sh.x, sh.y + 0.010, sh.z);
    }

    // 5. Sculpted silica geyser mineral vent cone (back-left terrace) + LIVELY ERUPTING GEYSER PLUME!
    const gx = -0.038;
    const gz = -0.036;
    addVolcanoCone(ctx, 0.044, 0.014, 0.038, hi ? 14 : 9, 'travertineLt', gx, 0.048, gz);
    addTorus(ctx, 0.014, 0.0045, 5, hi ? 12 : 8, 'ochrePlaza', gx, 0.086, gz, HALF_PI, 0, 0);
    addSphere(ctx, 0.009, 6, 4, 'torchGold', gx, 0.084, gz);

    // Soaring energetic translucent-white & glacial-cyan vertical geyser water jet!
    addCyl(ctx, 0.010, 0.015, 0.074, hi ? 12 : 8, 'waterFoam', gx, 0.084, gz);
    addCyl(ctx, 0.007, 0.012, 0.068, hi ? 10 : 7, 'iceBlue',   gx, 0.148, gz);
    addCone(ctx, 0.018, 0.056, hi ? 10 : 7, 'waterFoam', gx, 0.194, gz, 0.04, 0, -0.04);
    // Flanking spray splashes bursting around the lower geyser jet
    addCone(ctx, 0.008, 0.044, 5, 'waterFoam', gx + 0.012, 0.088, gz + 0.008,  0.22, 0, -0.26);
    addCone(ctx, 0.008, 0.040, 5, 'iceBlue',   gx - 0.012, 0.088, gz - 0.006, -0.18, 0,  0.24);

    // Billowing white geyser steam plume clouds rising gracefully into the sky!
    addPoly(ctx, 'dodeca', 0.022, 'whitewash', gx + 0.006, 0.228, gz + 0.002, 1.15, 0.90, 1.10);
    addPoly(ctx, 'icosa',  0.028, 'snow',      gx + 0.018, 0.256, gz - 0.008, 1.32, 0.80, 1.18);
    addPoly(ctx, 'dodeca', 0.032, 'whitewash', gx + 0.036, 0.280, gz - 0.018, 1.48, 0.72, 1.22);

    // 6. Subtle geothermal viewing boardwalk edge & warm volcanic sinter boulders
    addBox(ctx, 0.076, 0.0045, 0.014, 'woodWarm', 0.034, 0.018, 0.106, 0, 0.24, 0);
    addPoly(ctx, 'dodeca', 0.016, 'sandstone',  0.096, 0.018, -0.026, 1.25, 0.65, 1.10);
    addPoly(ctx, 'icosa',  0.014, 'graniteLt',  0.072, 0.020, -0.068, 1.18, 0.60, 1.05);
    if (hi) {
      addTree(ctx, 'pine', 0.092, 0.012, -0.056, 0.76);
    }
  },

  // 26. Classical Cultural Hall, Opera, Library & Museum (Trinity College, Odesa Opera, Monaco Museum, Teatro Colón!)
  historic_hall(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Warm sunlit limestone civic plaza & elevated classical stone podium
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'travertineLt', 0, 0, 0);
    addBox(ctx, 0.204, 0.022, 0.136, 'travertine', 0, 0.014, -0.006);

    // Wide ceremonial 3-step marble grand staircase leading up to the classical portico
    addBox(ctx, 0.106, 0.008, 0.034, 'marbleWarm', 0, 0.014, 0.074);
    addBox(ctx, 0.096, 0.008, 0.024, 'marbleWarm', 0, 0.022, 0.068);
    addBox(ctx, 0.086, 0.006, 0.016, 'marble',     0, 0.030, 0.062);

    // 2. Symmetrical Cream-Limestone Beaux-Arts Pavilion + Balanced Flanking Gallery Wings
    addBox(ctx, 0.114, 0.086, 0.096, 'limestone',  0,      0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm', -0.074, 0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm',  0.074, 0.036, -0.010);

    // Crisp classical projecting stone cornices & roofline balustrades
    addBox(ctx, 0.122, 0.007, 0.104, 'travertineLt', 0,      0.120, -0.010);
    addBox(ctx, 0.204, 0.006, 0.090, 'marble',       0,      0.108, -0.010);
    // Low classical slate roofs over the flanking gallery wings
    addGableRoof(ctx, 0.050, 0.086, 0.018, 'slateRoof', -0.074, 0.114, -0.010, HALF_PI);
    addGableRoof(ctx, 0.050, 0.086, 0.018, 'slateRoof',  0.074, 0.114, -0.010, HALF_PI);

    // 3. Recessed Arched Gallery Windows with Warm Amber Night Glow across Central Hall & Wings!
    const wingXs = [-0.084, -0.064, 0.064, 0.084];
    for (const wx of wingXs) {
      // Lower & upper classical arched window bays on front & back
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.046, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.048, -0.010);
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.078, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.080, -0.010);
    }
    // Central grand arched foyer doorways & upper gallery windows
    for (const cx of [-0.024, 0, 0.024]) {
      addBox(ctx, 0.014, 0.028, 0.100, 'archShadow',  cx, 0.042, -0.010);
      addBox(ctx, 0.010, 0.022, 0.102, 'windowAmber', cx, 0.045, -0.010);
      if (hi) {
        addBox(ctx, 0.012, 0.020, 0.100, 'archShadow',  cx, 0.082, -0.010);
        addBox(ctx, 0.0085, 0.016, 0.102, 'windowAmber', cx, 0.084, -0.010);
      }
    }

    // 4. Classical Symmetrical Front Colonnade Portico + Carved Triangular Pediment!
    const colXs = [-0.044, -0.026, -0.009, 0.009, 0.026, 0.044];
    for (const cx of colXs) {
      addCyl(ctx, 0.0046, 0.0054, 0.076, hi ? 10 : 6, 'marble', cx, 0.036, 0.052);
    }
    addBox(ctx, 0.104, 0.010, 0.026, 'travertineLt', 0, 0.112, 0.046);
    addGableRoof(ctx, 0.106, 0.028, 0.026, 'marbleWarm', 0, 0.122, 0.046, 0);
    if (hi) {
      addBox(ctx, 0.068, 0.008, 0.004, 'travertine', 0, 0.124, 0.060);
    }

    // 5. Elegant Patinated Copper-Teal Classical Cupola Dome Crowning the Center!
    const dSegs = hi ? 18 : 12;
    addCyl(ctx, 0.038, 0.040, 0.032, dSegs, 'marbleWarm', 0, 0.126, -0.010);
    addCyl(ctx, 0.041, 0.041, 0.006, dSegs, 'travertineLt', 0, 0.156, -0.010);
    addCyl(ctx, 0.039, 0.039, 0.012, dSegs, 'windowAmber', 0, 0.136, -0.010);
    addDome(ctx, 0.039, 1.12, dSegs, hi ? 8 : 5, 'verdigris', 0, 0.160, -0.010);
    // Classical cupola lantern & gilded finial spire
    addCyl(ctx, 0.009, 0.010, 0.016, 8, 'marble', 0, 0.200, -0.010);
    addDome(ctx, 0.010, 0.90, 8, 4, 'verdigris', 0, 0.215, -0.010);
    addCyl(ctx, 0.0020, 0.0032, 0.022, 6, 'gold', 0, 0.223, -0.010);

    // 6. Classical plaza globe lamps & flanking manicured cypresses
    for (const lx of [-0.062, 0.062]) {
      addCyl(ctx, 0.0020, 0.0026, 0.026, 5, 'ironDark', lx, 0.014, 0.084);
      addSphere(ctx, 0.0060, 6, 4, 'lanternWarm', lx, 0.042, 0.084);
    }
    addTree(ctx, 'cypress', -0.106, 0.014, 0.056, 0.86);
    addTree(ctx, 'cypress',  0.106, 0.014, 0.056, 0.86);
  },

  // --- 2 BRAND-NEW v19 SPECIALIZED ARCHETYPES ---

  // 27. Ancient Stone Monoliths & Megaliths (Diquís Spheres, Yap Rai Stones, Lelu/Nan Madol Basalt Ruins,
  //     Badrulchau Monoliths, Plain of Jars, Wassu Stone Circles, Göbekli Tepe, Tiwanaku, Ġgantija!)
  //     ZERO Greek Parthenon columns, ZERO coral lagoon!
  megalith_monoliths(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Sculpted Sacred Mossy Grass Clearing & Low Weathered Stone-Flagged Ceremonial Mound
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.118, 0.124, 0.006, hi ? 20 : 12, 'olive', 0, 0.012, -0.004);
    addDome(ctx, 0.094, 0.18, hi ? 14 : 8, 4, 'emerald', -0.004, 0.014, -0.018);

    // 2. Stepped Prismatic Basalt-Log Altar & Sacred Ceremonial Platform (Lelu / Nan Madol / Tiwanaku motif!)
    addBox(ctx, 0.116, 0.016, 0.072, 'basalt',    0, 0.016, -0.044);
    addBox(ctx, 0.092, 0.016, 0.056, 'granite',   0, 0.032, -0.044);
    // Stacked horizontal prismatic basalt logs forming the iconic Pacific/megalithic masonry courses
    if (hi) {
      for (const lz of [-0.068, -0.020]) {
        addBox(ctx, 0.098, 0.007, 0.010, 'basalt',   0, 0.048, lz);
        addBox(ctx, 0.092, 0.007, 0.009, 'granite',  0, 0.055, lz);
      }
    }
    // Weathered flat sacrificial/solar altar slab + glowing ceremonial dusk ember
    addBox(ctx, 0.056, 0.012, 0.034, 'graniteLt', 0, 0.048, -0.044);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0, 0.065, -0.036);

    // 3. Semicircular Arc of Weathered Carved Mossy Basalt & Granite Standing Megaliths!
    //    (Asymmetric tapering carved pillars & T-monolith honoring Badrulchau, Göbekli Tepe, Wassu, Aksum!)
    const monoliths = [
      // [x, z, w, h, d, ry, rz, mat, hasCap]
      [-0.088, -0.022, 0.024, 0.132, 0.018,  0.34,  0.04, 'basalt',    false],
      [-0.048, -0.076, 0.028, 0.178, 0.022,  0.16, -0.03, 'granite',   true],  // Tall carved T-cap / face monolith!
      [ 0.004, -0.084, 0.032, 0.214, 0.024, -0.04,  0.02, 'basalt',    true],  // Hero central standing basalt monolith!
      [ 0.054, -0.072, 0.026, 0.162, 0.020, -0.22, -0.04, 'graniteLt', false],
      [ 0.088, -0.018, 0.022, 0.118, 0.018, -0.40,  0.05, 'granite',   false]
    ];
    for (const [mx, mz, mw, mh, md, mry, mrz, mmat, hasCap] of monoliths) {
      // Tapering carved weathered stone standing pillar
      addBox(ctx, mw, mh * 0.62, md, mmat, mx, 0.016, mz, 0, mry, mrz);
      addBox(ctx, mw * 0.84, mh * 0.42, md * 0.86, mmat === 'basalt' ? 'granite' : 'graniteLt', mx, 0.016 + mh * 0.58, mz, 0, mry, mrz);
      // Carved prehistoric horizontal lintel/T-pillar cap or recessed geometric face notch
      if (hasCap) {
        addBox(ctx, mw * 1.24, 0.018, md * 1.12, 'graniteLt', mx, 0.016 + mh - 0.008, mz, 0, mry, mrz);
      }
      if (hi) {
        addBox(ctx, mw * 0.44, 0.012, md + 0.003, 'archShadow', mx, 0.016 + mh * 0.68, mz, 0, mry, mrz);
      }
      // Moss tuft hugging the weathered stone foot
      addPoly(ctx, 'icosa', 0.012, 'forestDark', mx + 0.008, 0.022, mz + 0.010, 1.25, 0.55, 1.15);
    }

    // 4. Two Iconic Polished Prehistoric Stone Spheres on Low Ceremonial Pedestals (Diquís Stone Spheres!)
    addCyl(ctx, 0.028, 0.032, 0.010, 10, 'travertine', -0.056, 0.014, 0.052);
    addSphere(ctx, 0.028, hi ? 16 : 10, hi ? 12 : 8, 'graniteLt', -0.056, 0.050, 0.052);
    addCyl(ctx, 0.019, 0.022, 0.008, 10, 'travertine', -0.096, 0.014, 0.036);
    addSphere(ctx, 0.018, hi ? 14 : 8, hi ? 10 : 6, 'granite',   -0.096, 0.038, 0.036);

    // 5. Two Iconic Carved Circular Rai Stone Money Discs with Central Holes (Yap Rai Stones!)
    //    Upright thick travertine-aragonite stone wheels leaning subtly along the right ceremonial path!
    addTorus(ctx, 0.028, 0.0125, hi ? 8 : 5, hi ? 18 : 10, 'travertineLt', 0.052, 0.052, 0.048, 0.14, -0.36, 0);
    addBox(ctx, 0.026, 0.010, 0.022, 'granite', 0.052, 0.014, 0.048, 0, -0.36, 0);
    addTorus(ctx, 0.019, 0.0085, hi ? 7 : 5, hi ? 14 : 8,  'marbleWarm',   0.090, 0.038, 0.032, 0.18, -0.58, 0);
    addBox(ctx, 0.018, 0.008, 0.018, 'granite', 0.090, 0.014, 0.032, 0, -0.58, 0);

    // 6. Carved Monolithic Sandstone Jar / Ritual Vessel on Center-Front Path (Plain of Jars!)
    addCyl(ctx, 0.016, 0.014, 0.032, hi ? 10 : 7, 'sandstone', -0.004, 0.016, 0.068);
    addTorus(ctx, 0.014, 0.0038, 5, hi ? 12 : 8, 'travertine', -0.004, 0.048, 0.068, HALF_PI, 0, 0);

    // 7. Lush Native Ferns, Mossy Boulders & Sacred Clearing Foliage
    const ferns = [
      [-0.112, 0.024, -0.006, 0.018, 'forestDark'],
      [-0.078, 0.022,  0.082, 0.015, 'emeraldLt'],
      [ 0.026, 0.020,  0.092, 0.014, 'emerald'],
      [ 0.106, 0.024,  0.056, 0.016, 'forestDark'],
      [ 0.104, 0.024, -0.054, 0.017, 'emerald'],
      [-0.088, 0.024, -0.072, 0.016, 'emeraldLt']
    ];
    for (const [fx, fy, fz, fr, fm] of ferns) {
      addPoly(ctx, 'icosa', fr, fm, fx, fy, fz, 1.35, 0.62, 1.25);
    }
    if (hi) {
      addTree(ctx, 'tropical', -0.108, 0.014, -0.052, 0.72);
      addTree(ctx, 'tropical',  0.106, 0.014, -0.062, 0.68);
    }
  },

  // 28. Biome-Aware Traditional Wooden Wharf, Arctic Cabin & Ceremonial Island Village
  //     - 'nordic_wharf':   Colorful steep-gabled Nordic/Hanseatic wooden houses along a timber harbor quay (Bryggen, L'Anse aux Meadows, Rauma, Nyhavn!)
  //     - 'arctic_cabin':   Snow-mantled Lapland timber log cabins, glowing amber windows, snowy spruces & Arctic Circle signpost — ZERO ocean fjord! (Rovaniemi!)
  //     - 'island_village': Handcrafted tropical thatched ceremonial pavilion/carbet + tall lashed bamboo/timber Nagol tower in lush island greenery! (Pentecost, Kalinago, Maneapa!)
  timber_village(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getTimberVillageVariant({ biome, country, landmark });
    const segs = hi ? 22 : 12;

    if (variant === 'arctic_cabin') {
      // ZERO ocean fjord! Pure snow-mantled inland Lapland boreal timber cabin village!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'snow', 0, 0, 0);
      // Soft rolling winter snowdrifts & frosted tundra hillock
      addDome(ctx, 0.084, 0.36, hi ? 14 : 8, 5, 'snow',    -0.056, 0.012, -0.048);
      addDome(ctx, 0.076, 0.32, hi ? 14 : 8, 5, 'iceBlue',  0.062, 0.012, -0.054);
      addDome(ctx, 0.054, 0.22, hi ? 12 : 7, 4, 'snow',     0.074, 0.012,  0.044);

      // 1. Hero Cozy Lapland Timber Log Lodge Cabin (center-left) with thick snow-blanketed gable roof!
      const c1x = -0.024;
      const c1z =  0.008;
      const c1y =  0.016;
      addBox(ctx, 0.092, 0.056, 0.072, 'woodWarm', c1x, c1y, c1z, 0, 0.12, 0);
      // Horizontal dark log trim bands & rustic stone foundation
      addBox(ctx, 0.096, 0.010, 0.076, 'granite',  c1x, c1y, c1z, 0, 0.12, 0);
      if (hi) {
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.024, c1z, 0, 0.12, 0);
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.044, c1z, 0, 0.12, 0);
      }
      // Warm glowing amber cabin windows & welcoming hearth doorway
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x - 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x + 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.096, 0.018, 0.024, 'windowAmber', c1x,         c1y + 0.024, c1z, 0, 0.12, 0);
      // Dark wood eaves + thick snowy pitched Lapland roof!
      addGableRoof(ctx, 0.104, 0.084, 0.044, 'woodDark', c1x, c1y + 0.054, c1z, 0.12);
      addGableRoof(ctx, 0.106, 0.086, 0.046, 'snow',     c1x, c1y + 0.058, c1z, 0.12);
      // Cozy stone chimney + curling hearth woodsmoke puffs!
      addBox(ctx, 0.015, 0.036, 0.015, 'granite', c1x - 0.020, c1y + 0.082, c1z - 0.014);
      addPoly(ctx, 'dodeca', 0.011, 'marbleWarm', c1x - 0.018, c1y + 0.130, c1z - 0.016, 1.15, 0.85, 1.10);
      addPoly(ctx, 'icosa',  0.014, 'snow',       c1x - 0.008, c1y + 0.148, c1z - 0.022, 1.30, 0.80, 1.15);

      // 2. Companion Smaller Timber Sauna / Reindeer Herder Cabin (right-back)
      const c2x =  0.068;
      const c2z = -0.024;
      addBox(ctx, 0.058, 0.042, 0.050, 'woodDark',    c2x, 0.016, c2z, 0, -0.28, 0);
      addBox(ctx, 0.028, 0.016, 0.054, 'windowAmber', c2x, 0.028, c2z, 0, -0.28, 0);
      addGableRoof(ctx, 0.066, 0.060, 0.032, 'snow',  c2x, 0.058, c2z, -0.28);

      // 3. Iconic Wooden ARCTIC CIRCLE Signpost & Warm Lantern Beside Snowy Path (front-right)!
      const sx = 0.044;
      const sz = 0.072;
      addCyl(ctx, 0.0042, 0.0052, 0.088, 6, 'woodDark', sx, 0.014, sz);
      addBox(ctx, 0.042, 0.010, 0.005, 'whitewash', sx + 0.012, 0.076, sz, 0,  0.24, 0);
      addBox(ctx, 0.038, 0.010, 0.005, 'ochrePlaza', sx - 0.010, 0.062, sz, 0, -0.32, 0);
      addSphere(ctx, 0.0072, 6, 4, 'torchGold', sx, 0.106, sz);
      // Warm glowing porch lantern beside main cabin door
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', c1x + 0.008, c1y + 0.036, c1z + 0.044);

      // 4. Five Snow-Laden Boreal Lapland Spruces Framing the Cozy Clearing!
      addTree(ctx, 'snowPine', -0.096, 0.016, -0.042, 1.38);
      addTree(ctx, 'snowPine', -0.086, 0.014,  0.066, 1.12);
      addTree(ctx, 'snowPine',  0.004, 0.018, -0.088, 1.48);
      addTree(ctx, 'snowPine',  0.098, 0.014,  0.038, 1.18);
      addTree(ctx, 'snowPine', -0.044, 0.016, -0.082, 1.24);
      if (hi) {
        // Tiny wooden Arctic sledge & timber fence rails
        addBox(ctx, 0.032, 0.006, 0.014, 'crimson', -0.046, 0.018, 0.084, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.078, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.090, 0, 0.30, 0);
      }
      return;
    }

    if (variant === 'island_village') {
      // Handcrafted tropical ceremonial pavilion (carbet / maneapa) + soaring lashed bamboo/timber Nagol tower!
      // ZERO coral-only lagoon, ZERO generic forest canopy!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
      // Packed warm earthy ceremonial dance plaza in the emerald village clearing
      addCyl(ctx, 0.106, 0.112, 0.005, hi ? 20 : 12, 'sandstone', 0, 0.012, 0.006);
      addDome(ctx, 0.074, 0.36, hi ? 12 : 8, 4, 'emeraldLt',  -0.068, 0.012, -0.056);
      addDome(ctx, 0.068, 0.34, hi ? 12 : 8, 4, 'forestDark',  0.072, 0.012, -0.052);

      // 1. Handcrafted Tropical Wooden Ceremonial Pavilion / Thatched Carbet & Maneapa Meeting House (left-center)
      const hx = -0.046;
      const hz =  0.006;
      // Elevated carved timber platform & open hardwood post colonnade
      addBox(ctx, 0.096, 0.012, 0.074, 'woodDark', hx, 0.016, hz, 0, 0.14, 0);
      for (const [px, pz] of [[-0.040, -0.028], [0, -0.028], [0.040, -0.028], [-0.040, 0.028], [0, 0.028], [0.040, 0.028]]) {
        addCyl(ctx, 0.0038, 0.0046, 0.044, 6, 'woodWarm', hx + px, 0.026, hz + pz);
      }
      // Warm glowing ceremonial hearth & woven interior bamboo screen
      addBox(ctx, 0.058, 0.032, 0.042, 'adobe',       hx, 0.028, hz - 0.004, 0, 0.14, 0);
      addBox(ctx, 0.034, 0.022, 0.046, 'windowAmber', hx, 0.032, hz - 0.004, 0, 0.14, 0);
      // Sweeping steep woven palm-thatch gabled ceremonial roof + carved ridge crest poles!
      addGableRoof(ctx, 0.112, 0.094, 0.062, 'savannaGrass', hx, 0.066, hz, 0.14);
      addBox(ctx, 0.122, 0.007, 0.008, 'woodDark', hx, 0.126, hz, 0, 0.14, 0);

      // 2. Soaring Hand-Lashed Timber & Bamboo Ceremonial Nagol Land-Diving Tower (right-center, topY ~ 0.242!)
      const tx = 0.058;
      const tz = 0.004;
      const towerH = 0.214;
      const bOff = 0.026;
      const tOff = 0.014;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      // 4 tapering lashed timber corner posts climbing skyward
      for (const [sx, sz] of corners) {
        addStrut(
          ctx,
          [tx + sx * bOff, 0.016, tz + sz * bOff],
          [tx + sx * tOff, 0.016 + towerH, tz + sz * tOff],
          0.0056, 0.0056, 'woodWarm'
        );
      }
      // 5 tiered lashed horizontal scaffold platforms + diagonal X-lashing struts + projecting diving boards!
      const levels = [0.056, 0.098, 0.140, 0.180, 0.214];
      for (let li = 0; li < levels.length; li++) {
        const ly = 0.016 + levels[li];
        const frac = levels[li] / towerH;
        const w = (bOff + (tOff - bOff) * frac) * 2.15;
        addBox(ctx, w, 0.0055, w, 'woodDark', tx, ly, tz);
        // Projecting cantilevered wooden diving platforms stepping out toward the front clearing!
        if (li >= 1 && li <= 3) {
          addBox(ctx, 0.012, 0.0045, 0.032, 'savannaGrass', tx, ly + 0.002, tz + w * 0.5 + 0.010);
        }
        // Diagonal timber cross-bracing between tiers
        if (hi && li > 0) {
          const prevY = 0.016 + levels[li - 1];
          const prevW = (bOff + (tOff - bOff) * (levels[li - 1] / towerH));
          const curW  = (bOff + (tOff - bOff) * frac);
          addStrut(ctx, [tx - prevW, prevY, tz + prevW], [tx + curW, ly, tz + curW], 0.0030, 0.0030, 'woodDark');
          addStrut(ctx, [tx + prevW, prevY, tz - prevW], [tx - curW, ly, tz - curW], 0.0030, 0.0030, 'woodDark');
        }
      }
      // Lush leafy ceremonial crest & warm torch crowning the Nagol tower
      addPoly(ctx, 'icosa', 0.016, 'emeraldLt', tx, 0.016 + towerH + 0.012, tz, 1.30, 0.72, 1.30);
      addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', tx, 0.016 + levels[2] + 0.012, tz + 0.034);

      // 3. Carved Wooden Ceremonial Drum / Totem Post + Glowing Ceremonial Firepit in Plaza Foreground!
      addCyl(ctx, 0.007, 0.009, 0.056, 7, 'woodDark', -0.002, 0.016, 0.068);
      addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.002, 0.066, 0.068);
      addCyl(ctx, 0.015, 0.018, 0.005, 8, 'basalt', 0.016, 0.016, 0.062);
      addSphere(ctx, 0.0075, 6, 4, 'torchGold', 0.016, 0.025, 0.062);

      // 4. Lush Native Tropical Island Palms, Broadleaf Trees & Hibiscus Blooms
      addTree(ctx, 'palm',     -0.104, 0.014, -0.036, 1.35);
      addTree(ctx, 'tropical', -0.072, 0.014, -0.088, 1.15);
      addTree(ctx, 'palm',      0.102, 0.014, -0.048, 1.28);
      addTree(ctx, 'tropical',  0.094, 0.014,  0.056, 1.05);
      addTree(ctx, 'palm',     -0.084, 0.014,  0.068, 1.12);
      if (hi) {
        addPoly(ctx, 'icosa', 0.010, 'coralPink', -0.044, 0.024, 0.078, 1.2, 0.7, 1.2);
        addPoly(ctx, 'icosa', 0.009, 'coralPink',  0.072, 0.024, 0.078, 1.2, 0.7, 1.2);
      }
      return;
    }

    // Default 'nordic_wharf': Charming Row of Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses + Timber Harbor Quay!
    // 1. Deep Nordic fjord/harbor water base + planked timber wharf deck supported on dark harbor pilings
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.124, 0.0028, 4, hi ? 20 : 12, 'waterFoam', 0, 0.013, 0.028, HALF_PI, 0, 0.18, Math.PI * 0.72);
    // Stone & emerald hillside bank behind the harbor row
    addBox(ctx, 0.232, 0.022, 0.128, 'granite',  0, 0.010, -0.032);
    // Sturdy planked wooden harbor wharf/quay overhanging the front water (+Z)!
    addBox(ctx, 0.236, 0.010, 0.058, 'woodWarm', 0, 0.022,  0.044);
    addBox(ctx, 0.238, 0.005, 0.008, 'woodDark', 0, 0.029,  0.070);
    for (const px of [-0.102, -0.052, 0, 0.052, 0.102]) {
      addCyl(ctx, 0.0042, 0.0046, 0.016, 6, 'woodDark', px, 0.010, 0.068);
    }

    // 2. Iconic Tightly-Packed Row of 4 Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses (Bryggen / Rauma / Nyhavn!)
    const houses = [
      // [x, w, h, d, wallMat, roofMat, gableH, trimMat]
      [-0.086, 0.048, 0.084, 0.092, 'ochrePlaza',  'terracottaDk', 0.048, 'whitewash'],
      [-0.030, 0.052, 0.102, 0.096, 'crimson',     'slateRoof',    0.056, 'marbleWarm'],
      [ 0.028, 0.050, 0.090, 0.094, 'marbleWarm',  'terracotta',   0.050, 'woodDark'],
      [ 0.084, 0.048, 0.080, 0.090, 'pastelBlue',  'slateRoof',    0.046, 'whitewash']
    ];
    for (const [hx, hw, hh, hd, wallMat, roofMat, gH, trimMat] of houses) {
      const yBase = 0.032;
      const hz = -0.024;
      // Timber clapboard merchant warehouse body
      addBox(ctx, hw, hh, hd, wallMat, hx, yBase, hz);
      // Crisp Nordic painted trim stringcourse & white gable-bargeboard accent
      addBox(ctx, hw + 0.002, 0.0045, hd + 0.003, trimMat, hx, yBase + hh * 0.48, hz);
      // Steep pitched Hanseatic gable roof facing the harbor (ridge running along Z -> ry = HALF_PI!)
      addGableRoof(ctx, hd + 0.006, hw + 0.006, gH, roofMat, hx, yBase + hh, hz, HALF_PI);
      // Warm glowing amber multi-story timber windows facing the waterfront quay!
      for (const wy of [0.22, 0.62]) {
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx - hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx - hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx + hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx + hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
      }
      // Classic Hanseatic loft attic window & wooden pulley crane beam poking out of gable peak!
      addBox(ctx, hw * 0.22, 0.014, 0.006, 'windowAmber', hx, yBase + hh + gH * 0.26, hz + hd * 0.5 + 0.002);
      if (hi) {
        addBox(ctx, 0.004, 0.004, 0.018, 'woodDark', hx, yBase + hh + gH * 0.72, hz + hd * 0.5 + 0.009);
      }
    }

    // 3. Moored Miniature Nordic Wooden Harbor Boat, Wharf Crates & Warm Streetlamp!
    addBox(ctx, 0.048, 0.010, 0.018, 'woodDark',  0.036, 0.012, 0.094, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.005, 0.013, 'woodWarm',  0.036, 0.020, 0.094, 0, -0.18, 0);
    addCyl(ctx, 0.0018, 0.0022, 0.042, 5, 'woodWarm', 0.038, 0.020, 0.094);
    // Warm harbor quay lantern post & merchant cargo barrels
    addCyl(ctx, 0.0022, 0.0028, 0.034, 5, 'ironDark', -0.056, 0.032, 0.058);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.056, 0.068, 0.058);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodDark', -0.082, 0.032, 0.052);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodWarm', -0.094, 0.032, 0.046);

    // Boreal hillside pines tucked cleanly behind the wooden gable rooflines
    addTree(ctx, 'pine', -0.096, 0.030, -0.088, 0.92);
    addTree(ctx, 'pine',  0.088, 0.030, -0.088, 0.88);
  }
};

// =============================================================================
// Semantic Metadata & Zero-Contradiction Matching Engine
// 64 Bespoke Models (ALL 64 Matching Real Data!) + 28 Archetypes -> 988/988!
// =============================================================================

function stripDiacritics(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/[–—]/g, ' ');
}

const ARCHETYPE_LABELS = {
  glacier_fjord:      'Glacier & Ice Fjord',
  salt_flat_mirror:   'Crystalline Salt Flat Mirror',
  karst_caves:        'Karst Spires & Cavern',
  aqueduct_bridge:    'Historic Arched Bridge',
  steppe_yurt:        'Nomadic Steppe Yurt',
  colonial_plaza:     'Historic Plaza & Bell Tower',
  mosque_minaret:     'Grand Mosque & Minarets',
  cathedral_spire:    'Historic Cathedral & Spires',
  pagoda_temple:      'Tiered Pagoda Sanctuary',
  ancient_ruins:      'Ancient Stone Colonnade',
  fortress_castle:    'Hilltop Fortress & Castle',
  stepped_pyramid:    'Stepped Temple Pyramid',
  adobe_citadel:      'Earthen Adobe Citadel',
  volcano_peak:       'Volcanic Caldera Peak',
  alpine_peak:        'Alpine Mountain Peaks',
  coral_atoll:        'Lagoon & Coral Atoll',
  waterfall_canyon:   'Cascading Canyon Falls',
  desert_arch_dunes:  'Sandstone Arch & Dunes',
  baobab_savanna:     'Baobab Savanna Reserve',
  rainforest_canopy:  'Emergent Rainforest Sanctuary',
  modern_skyline:     'Architectural City Skyline',
  coastal_lighthouse: 'Coastal Headland Lighthouse',
  terraced_hills:     'Sunlit Agricultural Terraces',
  lake_wetland:       'Serene Lake & Reed Wetlands',
  geothermal_springs: 'Geothermal Geyser & Springs',
  historic_hall:      'Classical Cultural Hall & Museum',
  megalith_monoliths: 'Ancient Stone Monoliths & Megaliths',
  timber_village:     'Historic Wooden Wharf & Settlement'
};

const ARCHETYPE_VARIANT_LABELS = {
  'glacier_fjord:alpine':          'Alpine Glacier & Icefield',
  'alpine_peak:arid':              'Desert Sandstone Massif',
  'alpine_peak:tropical':          'Tropical Mountain Peaks',
  'terraced_hills:rice':           'Emerald Rice Terraces',
  'terraced_hills:tulip':          'Blooming Tulip Fields',
  'timber_village:nordic_wharf':   'Historic Wooden Wharf & Settlement',
  'timber_village:arctic_cabin':   'Arctic Lapland Timber Village',
  'timber_village:island_village': 'Traditional Timber & Ceremonial Village'
};

// Ordered Tier A Bespoke Rules (64 Builders — ZERO Dead Code!)
const BESPOKE_RULES = [
  { modelId: 'eiffel_tower',          archetype: 'modern_skyline',    label: 'Eiffel Tower',                   match: (n, iso) => n.includes('eiffel') && (!iso || iso === 'FR') },
  { modelId: 'pont_du_gard',          archetype: 'aqueduct_bridge',   label: 'Pont du Gard Aqueduct',          match: (n) => n.includes('pont du gard') },
  { modelId: 'chateau_chambord',      archetype: 'fortress_castle',   label: 'Château de Chambord',            match: (n) => n.includes('chambord') },
  { modelId: 'mont_saint_michel',     archetype: 'cathedral_spire',   label: 'Mont-Saint-Michel Abbey',        match: (n) => n.includes('mont-saint-michel') || n.includes('mont saint michel') },
  { modelId: 'giza_pyramids',         archetype: 'stepped_pyramid',   label: 'Great Pyramids of Giza',         match: (n, iso) => n.includes('giza') || (iso === 'EG' && n.includes('pyramid')) },
  { modelId: 'karnak_temple',         archetype: 'ancient_ruins',     label: 'Karnak Temple Complex',          match: (n) => n.includes('karnak') },
  { modelId: 'taj_mahal',             archetype: 'mosque_minaret',    label: 'Taj Mahal',                      match: (n) => n.includes('taj mahal') },
  { modelId: 'mount_fuji',            archetype: 'volcano_peak',      label: 'Mount Fuji',                     match: (n) => n.includes('mount fuji') || n.includes('mt fuji') || n.includes('mt. fuji') },
  { modelId: 'floating_torii',        archetype: 'pagoda_temple',     label: 'Itsukushima Floating Torii',     match: (n, iso) => n.includes('itsukushima') || n.includes('miyajima') || (iso === 'JP' && n.includes('floating torii')) },
  { modelId: 'japanese_pagoda',       archetype: 'pagoda_temple',     label: 'Kyoto Pagoda & Torii',           match: (n, iso) => (iso === 'JP' && (n.includes('fushimi') || n.includes('kyoto') || n.includes('himeji') || n.includes('pagoda') || n.includes('kinkaku'))) || n.includes('fushimi inari') || n.includes('himeji') },
  { modelId: 'colosseum',             archetype: 'ancient_ruins',     label: 'Roman Colosseum',                match: (n) => n.includes('colosseum') || n.includes('coliseum') },
  { modelId: 'vatican_dome',          archetype: 'cathedral_spire',   label: "St. Peter's Basilica",           match: (n, iso) => ((/\b(st\.?\s*peter|saint\s+peter)\b/.test(n) && !n.includes('petersburg')) || (iso === 'VA' && (n.includes('basilica') || n.includes('vatican')))) },
  { modelId: 'florence_duomo',        archetype: 'cathedral_spire',   label: 'Florence Duomo',                 match: (n, iso) => n.includes('florence duomo') || (iso === 'IT' && n.includes('duomo')) },
  { modelId: 'venice_campanile',      archetype: 'cathedral_spire',   label: 'Venice Grand Canal & San Marco', match: (n, iso) => n.includes('venice') || (iso === 'IT' && n.includes('san marco')) },
  { modelId: 'dolomites_peaks',       archetype: 'alpine_peak',       label: 'Dolomites (Tre Cime)',           match: (n) => n.includes('dolomites') || n.includes('tre cime') },
  { modelId: 'sydney_opera',          archetype: 'modern_skyline',    label: 'Sydney Opera House',             match: (n) => n.includes('sydney opera') },
  { modelId: 'uluru_rock',            archetype: 'desert_arch_dunes', label: 'Uluru Monolith',                 match: (n) => n.includes('uluru') || n.includes('ayers rock') },
  { modelId: 'statue_liberty',        archetype: 'modern_skyline',    label: 'Statue of Liberty',              match: (n) => n.includes('statue of liberty') },
  { modelId: 'golden_gate',           archetype: 'modern_skyline',    label: 'Golden Gate Bridge',             match: (n, iso) => n.includes('golden gate bridge') || (iso === 'US' && n.includes('golden gate')) },
  { modelId: 'grand_canyon',          archetype: 'waterfall_canyon',  label: 'Grand Canyon',                   match: (n, iso) => n.includes('grand canyon') && (!iso || iso === 'US') },
  { modelId: 'christ_redeemer',       archetype: 'cathedral_spire',   label: 'Christ the Redeemer',            match: (n) => n.includes('christ the redeemer') || n.includes('corcovado') },
  { modelId: 'machu_picchu',          archetype: 'ancient_ruins',     label: 'Machu Picchu',                   match: (n) => n.includes('machu picchu') },
  { modelId: 'salar_de_uyuni',        archetype: 'salt_flat_mirror',  label: 'Salar de Uyuni',                 match: (n) => n.includes('salar de uyuni') || n.includes('uyuni') },
  { modelId: 'lake_bled',             archetype: 'fortress_castle',   label: 'Lake Bled & Cliffside Castle',   match: (n) => n.includes('lake bled') },
  { modelId: 'paro_taktsang',         archetype: 'pagoda_temple',     label: "Paro Taktsang (Tiger's Nest)",   match: (n) => n.includes('paro taktsang') || n.includes('taktsang') || n.includes("tiger's nest") },
  { modelId: 'edinburgh_castle',      archetype: 'fortress_castle',   label: 'Edinburgh Castle',               match: (n) => n.includes('edinburgh castle') },
  { modelId: 'giants_causeway',       archetype: 'coastal_lighthouse', label: "Giant's Causeway",              match: (n) => n.includes("giant's causeway") || n.includes('giants causeway') },
  { modelId: 'tower_bridge',          archetype: 'aqueduct_bridge',   label: 'Tower Bridge & Tower of London', match: (n) => n.includes('tower bridge') || n.includes('tower of london') },
  { modelId: 'stonehenge',            archetype: 'ancient_ruins',     label: 'Stonehenge Circle',              match: (n) => n.includes('stonehenge') },
  { modelId: 'moraine_lake',          archetype: 'glacier_fjord',     label: 'Moraine Lake & Ten Peaks',       match: (n) => n.includes('moraine lake') || n.includes('valley of the ten peaks') },
  { modelId: 'parthenon',             archetype: 'ancient_ruins',     label: 'Acropolis & Parthenon',          match: (n) => n.includes('parthenon') || (n.includes('acropolis') && n.includes('athens')) },
  { modelId: 'santorini_domes',       archetype: 'coastal_lighthouse', label: 'Santorini Cobalt Domes',        match: (n) => n.includes('santorini') },
  { modelId: 'burj_khalifa',          archetype: 'modern_skyline',    label: 'Burj Khalifa',                   match: (n) => n.includes('burj khalifa') },
  { modelId: 'angkor_wat',            archetype: 'pagoda_temple',     label: 'Angkor Wat',                     match: (n) => n.includes('angkor wat') || n.includes('angkor thom') },
  { modelId: 'chichen_itza',          archetype: 'stepped_pyramid',   label: 'Chichén Itzá',                   match: (n) => n.includes('chichen itza') || n.includes('kukulcan') },
  { modelId: 'great_wall',            archetype: 'fortress_castle',   label: 'Great Wall of China',            match: (n) => n.includes('great wall') },
  { modelId: 'guilin_karst',          archetype: 'karst_caves',       label: 'Guilin Li River Karst',          match: (n) => n.includes('guilin') || n.includes('yangshuo') },
  { modelId: 'terracotta_xian',       archetype: 'pagoda_temple',     label: "Terracotta Army & Xi'an",        match: (n) => n.includes('terracotta army') },
  { modelId: 'potala_palace',         archetype: 'fortress_castle',   label: 'Potala Palace',                  match: (n) => n.includes('potala palace') },
  { modelId: 'sagrada_familia',       archetype: 'cathedral_spire',   label: 'Sagrada Família',                match: (n) => n.includes('sagrada familia') },
  { modelId: 'alhambra',              archetype: 'adobe_citadel',     label: 'The Alhambra',                   match: (n) => n.includes('alhambra') },
  { modelId: 'hagia_sophia',          archetype: 'mosque_minaret',    label: 'Hagia Sophia',                   match: (n) => n.includes('hagia sophia') },
  { modelId: 'petra_treasury',        archetype: 'ancient_ruins',     label: 'Petra Treasury',                 match: (n, iso) => (n.includes('petra') && (!iso || iso === 'JO')) || n.includes('al-khazneh') },
  { modelId: 'st_basils',             archetype: 'cathedral_spire',   label: "Saint Basil's Cathedral",        match: (n, iso) => n.includes('saint basil') || n.includes('st. basil') || n.includes('st basil') || (iso === 'RU' && n.includes('kremlin')) },
  { modelId: 'neuschwanstein',        archetype: 'fortress_castle',   label: 'Neuschwanstein Castle',          match: (n) => n.includes('neuschwanstein') },
  { modelId: 'brandenburg_gate',      archetype: 'ancient_ruins',     label: 'Brandenburg Gate',               match: (n) => n.includes('brandenburg gate') },
  { modelId: 'matterhorn',            archetype: 'alpine_peak',       label: 'The Matterhorn',                 match: (n) => n.includes('matterhorn') },
  { modelId: 'moai_statues',          archetype: 'ancient_ruins',     label: 'Rapa Nui Moai Statues',          match: (n) => n.includes('rapa nui') || n.includes('easter island') || n.includes('moai') || n.includes('ahu tongariki') },
  { modelId: 'petronas_towers',       archetype: 'modern_skyline',    label: 'Petronas Twin Towers',           match: (n) => n.includes('petronas') },
  { modelId: 'korean_palace',         archetype: 'pagoda_temple',     label: 'Gyeongbokgung Palace',           match: (n, iso) => n.includes('gyeongbokgung') || (iso === 'KR' && n.includes('hanok')) },
  { modelId: 'kilimanjaro',           archetype: 'volcano_peak',      label: 'Mount Kilimanjaro',              match: (n, iso) => n.includes('kilimanjaro') && (!iso || iso === 'TZ') },
  { modelId: 'marina_bay_sands',      archetype: 'modern_skyline',    label: 'Marina Bay Waterfront',          match: (n, iso) => n.includes('marina bay') || (iso === 'SG' && (n.includes('marina waterfront') || n.includes('gardens by the bay'))) },
  { modelId: 'victoria_iguazu_falls', archetype: 'waterfall_canyon',  label: 'Grand Cataract Falls',           match: (n) => n.includes('victoria falls') || n.includes('mosi-oa-tunya') || n.includes('iguazu') || n.includes('niagara falls') },
  { modelId: 'table_mountain',        archetype: 'alpine_peak',       label: 'Table Mountain',                 match: (n) => n.includes('table mountain') },
  { modelId: 'dutch_windmill',        archetype: 'fortress_castle',   label: 'Kinderdijk Windmills',           match: (n) => n.includes('kinderdijk') || n.includes('windmill') },
  { modelId: 'borobudur',             archetype: 'stepped_pyramid',   label: 'Borobudur Temple',               match: (n) => n.includes('borobudur') },
  { modelId: 'shwedagon_pagoda',      archetype: 'pagoda_temple',     label: 'Shwedagon Pagoda',               match: (n) => n.includes('shwedagon') },
  { modelId: 'mount_everest',         archetype: 'alpine_peak',       label: 'Mount Everest (Sagarmatha)',     match: (n) => n.includes('everest') || n.includes('sagarmatha') },
  { modelId: 'darvaza_crater',        archetype: 'desert_arch_dunes', label: 'Darvaza Gas Crater',             match: (n) => n.includes('darvaza') },
  { modelId: 'pitch_lake',            archetype: 'rainforest_canopy', label: 'Pitch Lake (La Brea)',           match: (n) => n.includes('pitch lake') },
  { modelId: 'chocolate_hills',       archetype: 'karst_caves',       label: 'Chocolate Hills of Bohol',       match: (n) => n.includes('chocolate hills') },
  { modelId: 'socotra_dragons',       archetype: 'rainforest_canopy', label: "Socotra Dragon's Blood Forest",  match: (n) => n.includes('socotra') || n.includes("dragon's blood") },
  { modelId: 'mesa_verde',            archetype: 'adobe_citadel',     label: 'Mesa Verde Cliff Palace',        match: (n) => n.includes('mesa verde') },
  { modelId: 'nazca_lines',           archetype: 'desert_arch_dunes', label: 'Nazca Desert Geoglyphs',         match: (n) => n.includes('nazca') }
];

// Geographic & Cultural Lookup Tables
const EAST_SE_ASIA_ISOS = new Set([
  'CN', 'JP', 'KR', 'KP', 'TW', 'MN', 'VN', 'TH', 'MM', 'KH', 'LA', 'MY', 'SG', 'ID', 'PH', 'BN', 'TL', 'NP', 'BT', 'LK', 'IN', 'BD'
]);

const ISLAMIC_MENA_ISOS = new Set([
  'MA', 'DZ', 'TN', 'LY', 'EG', 'SA', 'AE', 'OM', 'YE', 'QA', 'BH', 'KW', 'IQ', 'IR', 'SY', 'JO', 'LB', 'PS', 'TR', 'UZ', 'TM', 'KG', 'TJ', 'KZ', 'AF', 'PK', 'AZ', 'SD', 'MR', 'ML', 'NE', 'TD', 'DJ', 'SO', 'KM', 'MV', 'BN'
]);

const ADOBE_REGION_ISOS = new Set([
  'ML', 'NE', 'BF', 'TD', 'MR', 'SN', 'SD', 'ER', 'MA', 'DZ', 'TN', 'LY', 'EG', 'YE', 'OM', 'SA', 'AE', 'QA', 'BH', 'KW', 'IR', 'IQ', 'UZ', 'TM', 'AF', 'PE', 'BO', 'ET', 'DJ', 'SO', 'KM', 'TZ'
]);

// North African nations excluded from Sub-Saharan Africa / Madagascar Baobab Savanna!
const NORTH_AFRICA_ISOS = new Set(['MA', 'DZ', 'TN', 'LY', 'EG', 'EH']);

// Central Asian & Mongolian Steppe nations -> nomadic steppe_yurt (NEVER baobab_savanna!)
const STEPPE_CENTRAL_ASIA_ISOS = new Set(['MN', 'KZ', 'KG', 'TM', 'UZ', 'TJ', 'AZ']);

// Latin America, Caribbean & Iberian historic plaza nations
const COLONIAL_PLAZA_ISOS = new Set([
  'MX', 'GT', 'BZ', 'HN', 'SV', 'NI', 'CR', 'PA', 'CU', 'DO', 'HT', 'JM', 'BB', 'TT', 'PR',
  'CO', 'VE', 'EC', 'PE', 'BO', 'CL', 'AR', 'UY', 'PY', 'BR', 'SR', 'GY',
  'PH', 'CV', 'ST', 'GW', 'MZ', 'AO', 'ES', 'PT', 'MT', 'CY', 'GQ'
]);

function isSubSaharanAfrica(country, iso) {
  const cont = String(country?.continent || '').toLowerCase();
  return cont === 'africa' && !NORTH_AFRICA_ISOS.has(iso);
}

// Hardened zero-leak guard lists for coral_atoll, coastal_lighthouse & modern_skyline
const CORAL_FORBIDDEN_RE = /\b(historic|old\s+|town|city|fort\b|forts|fortress|fortresses|citadel|citadelle|castle|castles|colonial|saint-louis|goree|island\s+of|medina|quarter|stone\s+town|slave|house|palace|church|churches|mosque|asphalt|pitch|hills|morne|forest|forests|rainforest|rainforests|dragon|mountain|mountains|peak|peaks|volcan|glacier|fjord|mangrove|mangroves|wetland|wetlands|swamp|marsh|marshes)\b/;
const CORAL_EXPLICIT_RE = /\b(reef|reefs|atoll|coral(?!\s*-?\s*(?:stone|port))|barrier\s+reef|rock\s+islands|blue\s+hole|blue\s+holes|dahlak|molinere|bikini\s+atoll|south\s+tarawa|joao\s+vieira|poilao|river\s+no\.?\s*2\s+beach|beau\s+vallon)\b/;
const LIGHTHOUSE_FORBIDDEN_RE = /\b(castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|bastion|bastions|museum|library|opera|university|parliament|terrace|terraces|rice\s+terraces|olive|battir|lake\s+|reef|reefs|atoll|coral|village|canal|monastery|cathedral|basilica|mosque|temple|pagoda|palace|south\s+tarawa)\b/;
const MODERN_EXPLICIT_RE = /\b(art\s+deco|modernist|bibliotheca\s+alexandrina|newborn\s+plaza|kuwait\s+towers|white\s+city\s+of\s+tel\s+aviv|taipei\s+101|bayterek|khan\s+shatyr|kunstmuseum|katara|burj|marina\s+bay|guggenheim|petronas)\b/;

function classifyArchetype(name, tagline, kind, biome, country, landmark) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const text = `${name} ${tagline}`;
  const rawLat = landmark?.lat ?? country?.lat;
  const latVal = Number.isFinite(Number(rawLat)) ? Number(rawLat) : 0;
  const isTropical = Math.abs(latVal) <= 36;
  const isSSA = isSubSaharanAfrica(country, iso);
  const isSteppeAsia = STEPPE_CENTRAL_ASIA_ISOS.has(iso);
  const isColonialRegion = COLONIAL_PLAZA_ISOS.has(iso);
  const isUrbanOrCultural = kind === 'city' || kind === 'culture' || kind === 'cultural' || kind === 'heritage';

  // =========================================================================
  // RULE GROUP 1: SPECIFIC NATURAL GEOLOGY, WATER, GEOTHERMAL & TERRACES
  // (Strictly BEFORE volcano tagline, island/coast, and generic fallbacks!)
  // =========================================================================

  // 1a. Glacier / Ice Cap / Fjord / Icefield / Arctic Wilderness / Frozen Sapphire Rift Lake
  // (Exclude Rovaniemi & inland Lapland timber settlements -> timber_village:arctic_cabin!)
  if (!/\b(rovaniemi|santa\s+claus\s+village)\b/.test(name)
      && /\b(glacier|glaciers|ice\s*cap|icefield|iceberg|icebergs|fjord|fjords|fiord|fiords|vatnajokull|jokulsarlon|perito\s+moreno|svalbard|ilulissat|geirangerfjord|milford\s+sound|aletsch|jokull|laponia|icehotel|baikal|lofoten)\b/.test(name)) {
    return 'glacier_fjord';
  }

  // 1a2. High-Altitude Glacial Valleys (Phobjikha Glacial Valley BT -> alpine_peak, NEVER rainforest_canopy!)
  if (/\b(phobjikha|glacial\s+valley)\b/.test(name)) {
    return 'alpine_peak';
  }

  // 1b. Salt Flat / Salt Pan / Salt Lake / Salt Crater (STRICTLY BEFORE volcano_peak!)
  if (/\b(salt\s*flat|salt\s*flats|salar\b|salt\s*pan|salt\s*pans|salt\s*lake|salt\s*lakes|salt\s*crater|chott\b|makgadikgadi|etosha\b|uyuni\b|lake\s+retba|lac\s+rose)\b/.test(name)) {
    return 'salt_flat_mirror';
  }

  // 1c. Non-volcano desert / erosional / meteor craters & desert rock-art plateaus
  // (Checked BEFORE karst_caves & ancient_ruins so Tadrart Acacus & Twyfelfontein NEVER get Greek columns;
  //  Laas Geel Neolithic Cave Paintings routes cleanly to karst_caves below!)
  if (/\b(gas\s+crater|meteor\s+crater|impact\s+crater|makhtesh|erosional\s+cirque|tassili|twyfelfontein|tadrart\s+acacus)\b/.test(name)) {
    return 'desert_arch_dunes';
  }

  // 1d. EXPLICIT Waterfalls, Cataracts, Cascades & Basalt Blowholes (STRICTLY BEFORE geothermal_springs & volcano_peak!)
  // Guarantees Gullfoss Waterfall & Geysir Geothermal Valley (IS) -> waterfall_canyon and Alofaaga Blowholes (WS) -> waterfall_canyon!
  if (/\b(gullfoss|alofaaga)\b/.test(name)
      || (/\b(waterfall|waterfalls|falls\b|cataract|cascade|cascades)\b/.test(name)
          && kind !== 'city'
          && !(kind !== 'natural' && /\b(fortress|castle|citadel|monastery|abbey|church|cathedral|mosque|temple)\b/.test(name)))) {
    return 'waterfall_canyon';
  }

  // 1e. Geothermal Geyser & Mineral Springs (Yellowstone, Rotorua, Pamukkale, Dallol, Hell's Gate, Kamchatka, Boiling Lake!)
  if (/\b(yellowstone|geyser|geysers|geysir|geothermal|hot\s+spring|hot\s+springs|hydrothermal|fumarole|mud\s+pot|mud\s+volcanoes|rotorua|pamukkale|dallol|danakil|el\s+tatio|furnas|wai-o-tapu|beppu|hell's\s+gate|boiling\s+lake|sulphur\s+springs|sulfur\s+springs|lake\s+abbe)\b/.test(name)
      || (kind === 'natural' && /\b(hydrothermal|fumarole|bubbling\s+mud)\b/.test(tagline) && !/\b(volcano|volcan)\b/.test(name))) {
    return 'geothermal_springs';
  }

  // 1f. Volcano / Caldera / Volcanic Crater / Volcanic Archipelagos & Active Lava Vents
  if (/\bvolcan|\bcaldera|\blava\b|\bmagma\b|\bgalapagos\b|\bkomodo\b|\bsoufriere|\bkarthala|\bkoussi|\bfogo\b|\betna\b|\bvesuvius|\bpinatubo|\bmayon\b|\bbromo\b|\bkrakatoa|\bhekla|\bnyiragongo|\bkilauea|\bcotopaxi|\bpacaya|\bdamavand|\berta\s+ale|\bteide\b|\bhallasan|\barenal\b|\btongariro|\bstromboli|\brinjani|\bchimborazo|\bmerapi|\bmomotombo|\bmasaya|\byasur\b|\bvirunga\b/.test(name)
      || (/\bcrater\b/.test(name) && !/\b(gas|meteor|impact|sinkhole|salt|erosional|boiling)\b/.test(text))) {
    return 'volcano_peak';
  }

  // 1g. Karst / Caves / Grotto / Cavern / Cenote / Mogotes / Cappadocia / Subterranean Caverns & Cave Monasteries
  if (/\b(karst|cave|caves|grotto|grottoes|cavern|caverns|cenote|cenotes|mogotes|skocjan|postojna|mulu\b|guilin|ha\s*long|jeita\b|waitomo|tsingy|subterranean\s+river|phong\s+nha|son\s+doong|cappadocia|wieliczka|milestii\s+mici|los\s+haitises|devil's\s+bridge)\b/.test(name)) {
    if (/\bcave\s+monastery\b/.test(name) || !/\b(monastery|temple|cathedral|basilica)\b/.test(name)) {
      return 'karst_caves';
    }
  }

  // 1h. Sunlit Agricultural, Vineyard, Rice, Coffee, Tea & Tulip Terraces (terraced_hills!)
  // Checked BEFORE alpine_peak, pagoda_temple & rainforest_canopy so Battir, Tokaj, Alto Douro, Banaue, Jatiluwih, Mù Cang Chải & Keukenhof route cleanly!
  if ((/\b(battir|tokaj|alto\s+douro|banaue|batad|jatiluwih|tegallalang|mu\s+cang\s+chai|keukenhof|bollenstreek|tulip|val\s+d'orcia|tuscany|champagne\s+(?:vineyard|hills|region|valley|country)|burgundy|bordeaux|stellenbosch|napa\s+valley|mendoza\s+wine|barossa|agave\s+landscape|tequila|coffee\s+cultural\s+landscape|rice\s+terrace|rice\s+terraces|wine\s+region|wine\s+valley|vineyard\s+terraces|haraz\s+mountain\s+coffee|nuwara\s+eliya|paul\s+valley|roca\s+sao\s+joao)\b/.test(name)
       || (/\blavaux\b/.test(name) && !/\b(chateau|castle)\b/.test(name))
       || (/\b(terrace|terraces)\b/.test(name)
           && /\b(olive|vines|rice|wine|vineyard|coffee|tea|agricultural|gardens|staircases)\b/.test(text)
           && !/\b(fortress|castle|chateau|palace|citadel|temple|pagoda|pamukkale|travertine|reef|coral|asir|rijal\s+almaa|nizwa)\b/.test(name)))) {
    return 'terraced_hills';
  }

  // 1i. Serene Lake, Marsh, Wetland, Floodplain, Reed Island & River Confluence Sanctuaries (lake_wetland!)
  // Checked BEFORE waterfall_canyon, alpine_peak, cathedral_spire, baobab_savanna & rainforest_canopy!
  if (/\b(uros\b|lake\s+titicaca|inle\s+lake|lake\s+maracaibo|al-mogran|lake\s+turkana|mesopotamian\s+marshes|the\s+sudd|jahra\s+coastal\s+wetlands|mubarak\s+al-kabeer|giethoorn|lake\s+balaton|lake\s+malawi|okavango|pantanal|tonle\s+sap|barotse\s+floodplain|ganvie|lake\s+ohrid|lake\s+victoria|lake\s+tanganyika|lake\s+kivu|lake\s+skadar|lake\s+sevan|lake\s+yojoa|lake\s+piso|lake\s+chad|sun\s+moon\s+lake|danube\s+delta|camargue|everglades|donana|biebrza|cienaga\s+de\s+zapata|soomaa|viru\s+raised\s+bog|tasek\s+merimbun|indawgyi\s+lake|djoudj|saloum\s+delta|sungei\s+buloh|caroni\s+bird|kerala\s+backwaters|hula\s+valley|kampong\s+ayer|goobweyn|source\s+of\s+the\s+white\s+nile|kratie\s+mekong|kachikally|al\s+thakira|sir\s+bani\s+yas|kaziranga|chitwan|conkouati|ramgoolam\s+botanical|tigrovaya\s+balka|killarney\s+national\s+park|meeting\s+of\s+waters|tortuguero|pongara|sundarbans|sepik\s+river|river\s+gambia)\b/.test(name)
      || (/\b(wetland|wetlands|marsh|marshes|swamp|floodplain|raised\s+bog|peat\s+bog|backwaters)\b/.test(name)
          && !/\b(rainforest|jungle|coral|reef|atoll|volcan|glacier)\b/.test(name))) {
    return 'lake_wetland';
  }

  // 1j. Canyon / Gorge / Chasm / Ravine / Escarpment Pools (waterfall_canyon!)
  // (Architectural guard: NEVER hijack fortresses, monasteries, tombs, or urban staircases!)
  if (/\b(canyon|canyons|gorge|gorges|chasm|ravine|rift\s+valley|plitvice|krka|semuc\s+champey|ocho\s+rios|si\s+phan\s+don|bouma\s+national|kakadu|to-sua|bohemian\s+switzerland|upper\s+middle\s+rhine|qadisha\s+valley)\b/.test(name)) {
    const isArchInCanyon = kind === 'city'
      || (kind !== 'natural' && /\b(fortress|fortresses|castle|castles|citadel|citadelle|fort\b|forts|bastion|bastions|monastery|abbey|church|churches|cathedral|basilica|mosque|temple|hegra|madain\s+salih)\b/.test(name));
    if (!isArchInCanyon) {
      return 'waterfall_canyon';
    }
  }

  // 1k. Biome-Aware Mountain / Peak / Alps / Summit / Ridge / Morne / Pitons / Kirkjufell / Highlands / Pico
  // (Arid Sahara/Namib/Sinai peaks get sunlit red-ochre/sandstone crags; Tropical/Island peaks get emerald granite peaks; Alpine gets snow!)
  if (/\b(mount\b|mt\b|mt\.|peak|peaks|pico\b|mountain|mountains|alps\b|alpine|summit|sierra\b|andes\b|himalaya|himalayas|kirkjufell|kinabalu|toubkal|simien|torres\s+del\s+paine|aconcagua|denali|mont\s+blanc|grossglockner|olympus|ararat|elbrus|kazbek|annapurna|rwenzori|mulanje|triglav|drakensberg|tatras|massif|crag|highland|highlands|ridge|ridges|cuillin|snowdonia|eryri|patagonia|karakoram|pamir|tien\s+shan|altai|kackar|balkan\s+mountains|carpathian|morne\b|piton\b|pitons\b|seoraksan|sibebe\s+rock|zuma\s+rock|quebrada\s+de\s+humahuaca|hallstatt|owen\s+stanley|kokoda|sary-chelek|khosrov\s+forest|day\s+forest|daallo\s+escarpment|yushan)\b/.test(name)) {
    const isLowTropicalNonAlpine = /\b(river\s+no\.?\s*2\s+beach)\b/.test(name);
    const isForestRidgeOnly = /\b(forest\s+reserve|rainforest|cloud\s+forest)\b/.test(name) && !/\b(mount\b|peak|pico|morne|piton|owen\s+stanley|kokoda|khosrov\s+forest|yushan)\b/.test(name);
    const isHilltopArch = kind !== 'natural' && /\b(castle|castles|fortress|fortresses|citadel|citadelle|monastery|abbey|cathedral|church|churches|palace|ruins|temple|temples|qohaito|ciudad\s+perdida|rijal\s+almaa|pohyon|lelu\s+basalt)\b/.test(name);
    if (!isLowTropicalNonAlpine && !isForestRidgeOnly && !isHilltopArch) {
      return 'alpine_peak';
    }
  }

  // =========================================================================
  // RULE GROUP 2: SPECIFIC ARCHITECTURAL STRUCTURES (BEFORE island/nature!)
  // =========================================================================

  // 2a. Aqueduct / Historic Bridge / Viaduct / Major Engineering Dam & Canal Locks (exclude natural limestone arches)
  if (/\b(aqueduct|viaduct|stari\s+most|pont\s+du|segovia|charles\s+bridge|chapel\s+bridge|kapellbrucke|triple\s+bridge|stone\s+bridge|old\s+bridge|sokolovic\s+bridge|dom\s+luis|bridge|katse\s+dam|itaipu|delta\s+works|oosterscheldekering|panama\s+canal|hortobagy)\b/.test(name)) {
    if (!/\b(limestone\s+arch|natural\s+arch|devil's\s+bridge)\b/.test(name)) {
      return 'aqueduct_bridge';
    }
  }

  // 2b. Mosque / Minaret / Madrasa / Islamic Sacred Landmark
  if (/\b(mosque|masjid|minaret|madrasa|madrasah|medresa|qaboos|registan|kalyan|al-azhar|umayyad|dome\s+of\s+the\s+rock|al-aqsa|kaaba|mecca|imam\s+square|shah-i-zinda|mausoleum\s+of\s+khoja|kunya-urgench|hassan\s+ii)\b/.test(name)) {
    return 'mosque_minaret';
  }

  // 2c. Classical Cultural Hall, Opera, Library, University & Museum (historic_hall!)
  // Checked BEFORE pagoda_temple, colonial_plaza, modern_skyline & ancient_ruins so Beaux-Arts / Classical halls NEVER get glass skyscrapers!
  if (!MODERN_EXPLICIT_RE.test(name) && (
      /\b(trinity\s+college|odesa\s+opera|oceanographic\s+museum|belau\s+national\s+museum|teatro\s+colon|place\s+du\s+casino|maputo\s+central\s+railway|minsk\s+upper\s+town|yerevan\s+cascade|matenadaran|tartu\s+university|prado\s+museum|palazzo\s+pubblico|state\s+hermitage|istana\s+nurul\s+iman)\b/.test(name)
      || (/\b(national\s+museum|opera\s+house|opera\s+theatre|opera\s+theater|university|library|academy|parliament|palace\s+of\s+culture|conservatory|concert\s+hall|national\s+gallery)\b/.test(name)
          && !/\b(castle|fortress|chateau|atoll|lagoon|reef|crocodile|forest|park|reserve|timbuktu|chinguetti|casa\s+de\s+la\s+vall|bob\s+marley|nyanza|taipei\s+101)\b/.test(name)))) {
    return 'historic_hall';
  }

  // 2d. Pagoda / Stupa / Wat / Vat Phou / Dzong / East & South Asian Shrine & Temple
  // (NEVER hijack Pacific coral-island sites like Skull Island Roviana Lagoon or Belau Museum or Taipei 101!)
  if (!/\b(skull\s+island|roviana|taipei\s+101|belau\s+national\s+museum|falekaupule|maneapa)\b/.test(name) && (
      /\b(pagoda|stupa|wat\b|vat\s+phou|dzong|taktsang|torii|gompa|bagan|prambanan|boudhanath|pashupatinath|golden\s+temple|ayutthaya|horyu|todai|bulguksa|pohyon|swayambhunath|shrine|shrines|temple\s+of\s+the\s+tooth|silver\s+pagoda|preah\s+vihear|sri\s+siva|varanasi|koguryo\s+tombs)\b/.test(name)
      || (EAST_SE_ASIA_ISOS.has(iso) && /\b(temple|temples|monastery|monasteries|palace|imperial|royal|forbidden)\b/.test(name)))) {
    return 'pagoda_temple';
  }

  // 2e. Cathedral / Basilica / Basilique / Church / Abbey / Christian Monastery / Sacred Pilgrimage Sanctuary
  if (!/\bbelem\s+tower\b/.test(name) && (/\b(cathedral|basilica|basilique|church|churches|abbey|chapel|duomo|minster|notre[-\s]dame|dom\b|stave|convent|lavra|santuario|santiago\s+de\s+compostela|monastery|monasteries|meteora|lalibela|jesuit\s+missions|patriarchate|hill\s+of\s+crosses|skellig\s+michael)\b/.test(name)
      || /kirkja\b/.test(name))) {
    return 'cathedral_spire';
  }

  // 2e2. Ancient Stone Monoliths, Megaliths, Stone Spheres, Rai Stones & Basalt Ruins (megalith_monoliths!)
  // Checked BEFORE stepped_pyramid, adobe_citadel, fortress_castle, coral_atoll & ancient_ruins so Diquís, Yap,
  // Lelu, Nan Madol, Badrulchau, Ha'amonga, Plain of Jars, Wassu, Göbekli Tepe, Tiwanaku, Newgrange, Ġgantija & Aksum
  // get sculpted prehistoric standing megaliths / stone spheres / Rai discs — ZERO Greek columns, ZERO coral lagoon!
  if (/\b(diquis|stone\s+spheres|yap\s+stone\s+money|rai\s+stones|lelu\s+basalt|badrulchau|nan\s+madol|ha.amonga|trilithon|plain\s+of\s+jars|wassu|senegambian|stone\s+circles|gobekli|tiwanaku|megaliths?|megalithic|monoliths|newgrange|bru\s+na\s+boinne|jelling|runestones?|choirokoitia|stele\s+field)\b/.test(name)) {
    return 'megalith_monoliths';
  }

  // 2e3. Traditional Wooden Wharfs, Arctic Lapland Cabins & Indigenous Timber/Ceremonial Villages (timber_village!)
  // Checked BEFORE fortress_castle, colonial_plaza, coastal_lighthouse, coral_atoll & rainforest_canopy!
  if (/\b(bryggen|hanseatic\s+wharf|anse\s+aux\s+meadows|viking\s+settlement|old\s+rauma|rauma\s+historic\s+timber|roros|nyhavn|vlkolinec|kuldiga\s+old\s+town|rovaniemi|arctic\s+circle\s+lapland|santa\s+claus\s+village|pentecost\s+island|nagol|kalinago|falekaupule|maneapa|chief\s+roi\s+mata|utheemu\s+ganduvaru)\b/.test(name)) {
    return 'timber_village';
  }

  // 2f. Stepped Pyramid / Mesoamerican / Andean / Nubian / Songhai / Polynesian Stepped Stone Monuments & Ziggurats
  if (/\b(pyramid|pyramids|tikal|teotihuacan|palenque|xunantunich|tazumal|copan|caracol|calakmul|monte\s+alban|ciudad\s+perdida|joya\s+de\s+ceren|ziggurat|caral|chavin|cahokia|huaca|el\s+mirador|uxmal|cholula|meroe|tomb\s+of\s+askia|pulemelei|lapaha|somapura\s+mahavihara)\b/.test(name)) {
    return 'stepped_pyramid';
  }

  // 2g. Earthen Adobe / Mudbrick / Pueblo Cliff Dwellings / Coral-Stone MENA, Silk Road Oasis, Red Sea & Sahel Citadels
  if (/\b(ksar|kasbah|mudbrick|adobe|chaco\s+canyon|taos\s+pueblo|bandelier|acoma|cliff\s+dwellings|casas\s+grandes|diriyah|at-turaif|timbuktu|chinguetti|djenne|chan\s+chan|yazd|khiva|itchan\s+kala|shibam|ait\s+benhaddou|harar|ghadames|agadez|tichitt|jeddah|al-balad|suakin|massawa|merv|margilan|rijal\s+almaa|nizwa|bahla|sanaa|sana'a|bandiagara|dogon|stone\s+town|m'zab|chefchaouen|hebron|jerusalem|bamiyan|mohenjo-daro|al\s+zubarah|al-jahra\s+red\s+palace|sarazm|loropeni|sukur|kasubi|niagassola)\b/.test(name)) {
    return 'adobe_citadel';
  }
  if (ADOBE_REGION_ISOS.has(iso)
      && !/\b(art\s+deco|modernist|bibliotheca|crac\s+des\s+chevaliers|rock\s+engraving|rock\s+engravings|saint-louis|goree|kuwait\s+towers|al\s+ain\s+oasis|qohaito)\b/.test(name)
      && (/\b(medina|old\s+town|old\s+city|historic\s+centre|historic\s+center|walled\s+city|souq|bazaar|coral[-\s]stone|coral\s+port|caravanserai)\b/.test(text) || (biome === 'desert' && /\b(citadel|fort\b|forts|fortress|fortresses|historic)\b/.test(name)))) {
    return 'adobe_citadel';
  }

  // 2h. Explicitly Modernist & Contemporary Architectural Landmarks (checked BEFORE fortress_castle so Taipei 101 stays modern_skyline!)
  if (MODERN_EXPLICIT_RE.test(name)) {
    return 'modern_skyline';
  }

  // 2i. Medieval Fortress / Castle / Castles / Palace / Citadel / Citadelle / Hilltop Towers
  // (Checked STRICTLY BEFORE colonial_plaza, ancient_ruins & coastal_lighthouse!)
  if (!/\bknossos\b/.test(name) && /\b(belem\s+tower|castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|chateau|palace|kremlin|alcazar|bastion|bastions|rampart|tower\s+of|cesta\s+tower|three\s+towers|guaita|walled\s+city|walled\s+town|great\s+zimbabwe|sigiriya|carcassonne|schonbrunn|versailles|malbork|prague|wawel|gravensteen|hohensalzburg|el\s+morro|old\s+quebec|kalaja|belgrade\s+fortress|petrovaradin|dubrovnik|kotor|mutsamudu|robben\s+island|icherisheher|maiden\s+tower|crac\s+des\s+chevaliers|kunta\s+kinteh|drottningholm|old\s+city\s+of\s+bern|tash\s+rabat|masada|berat|ambohimanga|casa\s+de\s+la\s+vall|olumo\s+rock|lednice-valtice)\b/.test(name)) {
    return 'fortress_castle';
  }

  // 2j. Non-Classical Indigenous Forest, Pacific Coral-Island & Desert Heritage (NEVER Greek Parthenon columns!)
  if (/\b(sgang\s+gwaay|haida|kuk\s+early\s+agricultural|wingfield\s+estate|lope-okanda)\b/.test(name)) {
    return 'rainforest_canopy';
  }
  if (/\b(skull\s+island|beau\s+vallon|galibi)\b/.test(name)) {
    return 'coral_atoll';
  }
  if (/\b(chongoni|ngwenya|gishora)\b/.test(name)) {
    return 'baobab_savanna';
  }
  if (/\b(al\s+ain\s+oasis)\b/.test(name)) {
    return 'desert_arch_dunes';
  }

  // 2k. Colonial Plaza / Historic Quarter / Old Town (Latin America, Caribbean, Iberia, European Canal Rings & Historic Port Towns!)
  if (/\b(saint-louis|goree|ouidah|togoville|grand-bassam|island\s+of\s+mozambique|ilha\s+de\s+mocambique|grachtengordel|victoria\s+clocktower|levuka\s+historical|aapravasi\s+ghat|waitangi\s+treaty|vlkolinec|fongafale|kingston\s+heritage|providence\s+island|bangui\s+oubangui|bata\s+atlantic)\b/.test(name)) {
    return 'colonial_plaza';
  }
  if (isColonialRegion && /\b(historic|old\s+town|old\s+city|old\s+havana|colonial|quarter|plaza|pelourinho|casco\s+viejo|ciudad\s+vieja|potosi|sucre|quito|antigua\s+guatemala|cartagena|colonia\s+del\s+sacramento|trinidad|santo\s+domingo|granada|cusco|cuzco|ouro\s+preto|bridgetown|bolama|cap-haitien|rambla|ribeira|valparaiso)\b/.test(name)) {
    if (!/\b(castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|bastion|bastions|stone\s+spheres|diquis|neolithic|choirokoitia)\b/.test(name)) {
      return 'colonial_plaza';
    }
  }
  if (/\b(plaza\s+mayor|colonial\s+city|historic\s+quarter|old\s+bazaar)\b/.test(name) && !/\b(newborn|modernist)\b/.test(text)) {
    return 'colonial_plaza';
  }

  // 2l. Classical Mediterranean, Near Eastern & Monumental Stone Ruins / Colonnades / Megaliths
  if (/\b(ruin|ruins|acropolis|forum|amphitheatre|amphitheater|persepolis|jerash|palmyra|carthage|pompeii|delphi|knossos|abu\s+simbel|baalbek|ephesus|aksum|megalith|megalithic|trilithon|newgrange|gobekli|stele|tomb|tombs|hegra|madain\s+salih|petroglyph|petroglyphs|rock\s+art|rock\s+engraving|rock\s+engravings|rock-hewn|archaeological|temple|temples|hampi|ellora|ajanta|sacsayhuaman|olduvai|plain\s+of\s+jars|cradle\s+of\s+humankind|neolithic|choirokoitia|runestone|runestones|burial\s+mound|taxila|takht-i-bahi|gandharan)\b/.test(name)
      || (/\bancient\b/.test(name) && !/\b(forest|palm\s+forest|rainforest|woodland)\b/.test(name))
      || (/\b(theatre|theater)\b/.test(name) && !/\b(opera|court\s+theatre|teatro)\b/.test(name))) {
    return 'ancient_ruins';
  }

  // 2m. Nomadic Steppe Yurt / Central Asia & Mongolia (NEVER baobab_savanna, NEVER Silk Road oasis towns or alpine forests!)
  if (isSteppeAsia
      && !/\b(tigrovaya\s+balka|margilan|fergana|sary-chelek|tash\s+rabat)\b/.test(name)
      && (/\b(steppe|yurt|ger\b|nomad|jailoo|pasture|eagle\s+hunter|orkhon|hustai|khuvsgul|khovsgul|korgalzhyn|saryarka|shirvan|song-kul|issyk-kul)\b/.test(name)
          || (biome === 'steppe' && (kind === 'wildlife' || kind === 'culture')))) {
    return 'steppe_yurt';
  }

  // =========================================================================
  // RULE GROUP 3: EXPLICIT FORESTS, SAVANNA, DESERT, COAST, CORAL ATOLL, NATURE
  // =========================================================================

  // 3a. EXPLICIT Rainforest / Cloud Forest / Jungle / Primeval Forest / Canopy (STRICTLY genuinely forested sites!)
  if (/\b(rainforest|rainforests|cloud\s+forest|cloud-forest|forest|forests|jungle|mangrove|mangroves|canopy|taiga|woodland|bamboo|bwindi|kibira|kakum|kasanka|filfil|tiwai|monarch\s+butterfly|madidi|vallee\s+de\s+mai|nino\s+konis|principe\s+unesco|abuko|osun-osogbo|lekki\s+conservation|loango|okapi|salonga|bonobo|kahuzi-biega|monte\s+alen|dzanga\s+bai|dja\s+faunal|iwokrama|ulu\s+temburong|minkebe|ta[iï]\s+national|sapo\s+national|andasibe|kinabatangan|darien|odzala|nouabale|nyungwe|tacugama|gola\s+rainforest|bukit\s+timah|central\s+suriname|brownsberg|khao\s+yai|sinharaja|tobago\s+main\s+ridge|wolong|cocora\s+valley|chiribiquete|cockscomb|rio\s+platano|botanic|botanical)\b/.test(name)
      || ((kind === 'wildlife' || kind === 'natural')
          && /\b(rainforest|cloud\s+forest|montane\s+rainforest|gorilla|chimpanzee|chimpanzees|bonobo|orangutan|oyamel\s+fir|primeval)\b/.test(tagline)
          && !/\b(coral\s+reef|barrier\s+reef|atoll|lagoon|blue\s+hole|dune|dunes|desert|sahara|serengeti|mara\b|kruger|baobabs?|savanna|savannah|okavango|kalahari|amboseli|akagera|manovo-gounda)\b/.test(name))) {
    if (!/\b(coral\s+reef|barrier\s+reef|atoll)\b/.test(name)) {
      return 'rainforest_canopy';
    }
  }

  // 3b. Baobab & Dry Savanna Wildlife Sanctuary (Sub-Saharan Africa, Madagascar & Dry Gran Chaco Savanna!)
  if (/\b(defensores\s+del\s+chaco)\b/.test(name)
      || (isSSA && /\b(baobabs?|serengeti|mara\b|kruger|amboseli|hwange|luangwa|tarangire|chobe|zakouma|savanna|savannah|safari|wildebeest|kalahari|gorongosa|pendjari|kissama|mlilwane|hlane|liwonde|yankari|boma|badingilo|fazao|queen\s+elizabeth|lower\s+zambezi|mana\s+pools|w\s+national\s+park|koure\s+giraffe|akagera|manovo-gounda|matobo\s+hills)\b/.test(name))) {
    return 'baobab_savanna';
  }

  // 3c. Desert Rock Arch & Golden Dunes (Curonian Spit drifting sand dunes INCLUDED; exclude Baltic headland Cape Kolka & concrete arch dams!)
  if (/\b(dune|dunes|desert|sahara|wadi|oasis|erg\b|sossusvlei|deadvlei|atacama|namib|gobi|rub\s+al|kalut|badland|monolith|natural\s+arch|limestone\s+arch|arches|mesa|monument\s+valley|flaming\s+cliffs|bayanzag|lencois|karakum|miradouro\s+da\s+lua|khor\s+al\s+adaid)\b/.test(name)) {
    if (!/\b(cape\s+kolka|coastal\s+pine\s+dunes|dam)\b/.test(name)) {
      return 'desert_arch_dunes';
    }
  }

  // 3d. Coastal Headland & Lighthouse (strictly coastal lighthouses, harbors, capes, sea cliffs & seaside headlands!)
  if (/\b(lighthouse|harbour|harbor|wharf|coast|cliff|cliffs|cape\b|headland|sea\s+stack|apostles|hopewell\s+rocks|causeway|promontory|strait|waterfront|corniche|malecon|belem|galle|amalfi|cinque\s+terre|moher|wadden\s+sea|valdes\s+peninsula|shiretoko|punta\s+del\s+este|casapueblo|cabo\s+polonio|pigeon\s+island|marigot\s+bay|piran|cape\s+kolka|maracas\s+bay|banana\s+islands|grenen|skagen)\b/.test(name)
      && !LIGHTHOUSE_FORBIDDEN_RE.test(name)
      && (!/\b(national\s+park)\b/.test(name) || /\b(cabo\s+polonio)\b/.test(name))) {
    return 'coastal_lighthouse';
  }

  // 3e. Coral Atoll & Tropical Lagoon (ZERO-LEAK HARDENED RULE!)
  if (CORAL_EXPLICIT_RE.test(name)) {
    const isExplicitCoralReserve = /\b(bikini\s+atoll|molinere|south\s+tarawa|joao\s+vieira|poilao|river\s+no\.?\s*2\s+beach|beau\s+vallon)\b/.test(name);
    if (isTropical && (isExplicitCoralReserve || !CORAL_FORBIDDEN_RE.test(name))) {
      return 'coral_atoll';
    }
    if (!isUrbanOrCultural) {
      return (Math.abs(latVal) >= 56 || biome === 'arctic' || biome === 'polar') ? 'glacier_fjord' : 'coastal_lighthouse';
    }
  }
  if ((!isUrbanOrCultural || (biome === 'island' && /\b(beach|beaches|cove|coves)\b/.test(name)))
      && /\b(lagoon|lagoons|archipelago|cay\b|cays|whitsunday|raja\s+ampat|maldives|seychelles|bora|palau|fiji|samoa|zanzibar|nosy\s+be|island|islands|isle|beach|beaches|bay\b|cove|coves|peninsula|tobago\s+cays|moheli|jellyfish\s+lake|funafuti|inagua|jaragua|buada|east\s+rennell|mapu\b)\b/.test(name)) {
    if (isTropical && !CORAL_FORBIDDEN_RE.test(name)) {
      return 'coral_atoll';
    }
    if (Math.abs(latVal) >= 56 || biome === 'arctic' || biome === 'polar') {
      return 'glacier_fjord';
    }
    return 'coastal_lighthouse';
  }

  // 3f. General Natural Parks / Reserves / Lakes / Rivers (never hijack cities/heritage, NEVER catch-all rainforest!)
  if ((!isUrbanOrCultural || /\b(biosphere|national\s+park)\b/.test(name))
      && /\b(amazon|congo|biosphere|panda|orangutan|gorilla|lemur|monkey|jaguar|wildlife|national\s+park|reserve|sanctuary|lake|river|delta|valley|basin|chaco)\b/.test(name)) {
    if (/\b(lake|river|delta|estuary|marsh|wetland)\b/.test(name) && !/\b(forest|jungle|rainforest|panda|gorilla|orangutan|lemur)\b/.test(text)) {
      return 'lake_wetland';
    }
    if (biome === 'savanna' && isSSA && !/\b(lake|river)\b/.test(name)) return 'baobab_savanna';
    if (biome === 'steppe' && isSteppeAsia) return 'steppe_yurt';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'island' && isTropical && !isUrbanOrCultural && !CORAL_FORBIDDEN_RE.test(name) && !/\b(valley|lake|river)\b/.test(name)) return 'coral_atoll';
    if (biome === 'alpine' || biome === 'arctic') return 'alpine_peak';
    if (biome === 'mediterranean' || biome === 'temperate') return 'terraced_hills';
    return 'rainforest_canopy';
  }

  // =========================================================================
  // RULE GROUP 4: TAGLINE SECONDARY SIGNALS (with strict geographic & kind guards!)
  // =========================================================================
  if (kind === 'natural' && /\b(glacier|fjord|iceberg|icefield)\b/.test(tagline) && !/\b(amazon|rainforest|jungle)\b/.test(tagline)) {
    return 'glacier_fjord';
  }
  if (/\b(waterfall|cascad|canyon|gorge)\b/.test(tagline) && kind === 'natural') {
    return 'waterfall_canyon';
  }
  if (kind === 'natural' && /\b(geyser|geysers|geothermal|hydrothermal|hot\s+springs)\b/.test(tagline) && !/\b(blowhole|blowholes|seawater\s+geyser|coral-reef)\b/.test(text)) {
    return 'geothermal_springs';
  }
  if (kind === 'natural' && /\b(volcano|stratovolcano|shield\s+volcano|volcanic\s+caldera|lava\s+lake)\b/.test(tagline) && !/\b(blowhole|blowholes|seawater\s+geyser|coral-reef)\b/.test(text)) {
    return 'volcano_peak';
  }
  if (/\b(mosque|minaret|madrasah|islamic)\b/.test(tagline) && ISLAMIC_MENA_ISOS.has(iso)) {
    return 'mosque_minaret';
  }
  if (kind !== 'natural' && /\b(cathedral|gothic\s+(?:cathedral|spire|church)|baroque\s+church|bell\s+tower|abbey)\b/.test(tagline)) {
    return 'cathedral_spire';
  }
  if (kind !== 'natural' && /\b(mudbrick|adobe|earthen|clay\s+fortress|wind-tower|badgir|coral[-\s]stone)\b/.test(tagline)) {
    return 'adobe_citadel';
  }
  if (isTropical && !isUrbanOrCultural && !CORAL_FORBIDDEN_RE.test(name) && /\b(coral\s+reef|coral\s+atoll|turquoise\s+lagoon|atoll)\b/.test(tagline)) {
    return 'coral_atoll';
  }
  if (/\b(wetland|wetlands|marsh|marshes|reed|floodplain|freshwater\s+lake)\b/.test(tagline) && (kind === 'natural' || kind === 'wildlife')) {
    return 'lake_wetland';
  }
  if (/\b(sand\s+dune|dunes|desert|oasis)\b/.test(tagline) && kind === 'natural' && biome !== 'temperate' && biome !== 'boreal') {
    return 'desert_arch_dunes';
  }
  if (/\b(snow-capped|alpine|summit|peaks)\b/.test(tagline) && kind === 'natural') {
    return 'alpine_peak';
  }

  // =========================================================================
  // RULE GROUP 5: KIND + BIOME CULTURAL & ECOLOGICAL FALLBACK (ZERO Rainforest Catch-All!)
  // =========================================================================
  if (kind === 'city') {
    if (ISLAMIC_MENA_ISOS.has(iso) && /\b(medina|old|historic|souq|bazaar)\b/.test(text)) {
      return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    }
    if (EAST_SE_ASIA_ISOS.has(iso) && /\b(old|historic|ancient|royal|imperial|temple)\b/.test(text)) {
      return 'pagoda_temple';
    }
    if (isColonialRegion && /\b(old|historic|colonial|plaza|square|quarter|cathedral)\b/.test(text)) {
      return 'colonial_plaza';
    }
    if (/\b(old\s+town|old\s+city|historic|medieval|colonial|quarter|plaza|square|market)\b/.test(name)) {
      return 'colonial_plaza';
    }
    if (/\b(neoclassical|baroque|beaux-arts|museum|opera|library|gallery)\b/.test(text) && !MODERN_EXPLICIT_RE.test(text)) {
      return 'historic_hall';
    }
    return 'modern_skyline';
  }

  if (kind === 'heritage' || kind === 'culture' || kind === 'cultural') {
    if (isSteppeAsia && biome === 'steppe') return 'steppe_yurt';
    if (ISLAMIC_MENA_ISOS.has(iso)) return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    if (EAST_SE_ASIA_ISOS.has(iso)) return 'pagoda_temple';
    if (isColonialRegion) return 'colonial_plaza';
    if (biome === 'desert') return 'adobe_citadel';
    if (biome === 'island') {
      if (isTropical && /\b(beach|beaches|cove|coves|reef|lagoon)\b/.test(text) && !CORAL_FORBIDDEN_RE.test(name)) {
        return 'coral_atoll';
      }
      if (/\b(harbour|harbor|dockyard|lookout|cape|cliff|bay|cove|lighthouse|headland|port)\b/.test(text) && !LIGHTHOUSE_FORBIDDEN_RE.test(name)) {
        return 'coastal_lighthouse';
      }
      return 'colonial_plaza';
    }
    if (biome === 'mediterranean') return 'colonial_plaza';
    if (biome === 'temperate') return kind === 'culture' || kind === 'cultural' ? 'historic_hall' : 'fortress_castle';
    if (biome === 'alpine' || biome === 'boreal') return 'fortress_castle';
    return 'ancient_ruins';
  }

  if (kind === 'wildlife') {
    if (biome === 'savanna' && isSSA) return 'baobab_savanna';
    if (biome === 'steppe') return isSteppeAsia ? 'steppe_yurt' : 'terraced_hills';
    if (biome === 'island') return (isTropical && !CORAL_FORBIDDEN_RE.test(name)) ? 'coral_atoll' : 'coastal_lighthouse';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'arctic' || biome === 'polar' || biome === 'boreal') return 'glacier_fjord';
    if (biome === 'alpine') return 'alpine_peak';
    if (biome === 'mediterranean' || biome === 'temperate') {
      return /\b(lake|river|marsh|wetland|bird|crane|pelican|delta)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    }
    return 'rainforest_canopy';
  }

  // kind === 'natural' or default — biome-authentic routing (NEVER dump non-tropical sites into rainforest_canopy!)
  switch (biome) {
    case 'arctic':
    case 'polar':
      return 'glacier_fjord';
    case 'boreal':
      return Math.abs(latVal) >= 62 ? 'glacier_fjord' : 'alpine_peak';
    case 'alpine':
      return 'alpine_peak';
    case 'desert':
      return 'desert_arch_dunes';
    case 'island':
      return (isTropical && !CORAL_FORBIDDEN_RE.test(name)) ? 'coral_atoll' : 'coastal_lighthouse';
    case 'savanna':
      if (/\b(wetland|river|lake|marsh|delta|floodplain|spring|nile)\b/.test(text)) return 'lake_wetland';
      return isSSA ? 'baobab_savanna' : 'terraced_hills';
    case 'steppe':
      if (isSteppeAsia) return 'steppe_yurt';
      return /\b(lake|river|marsh|wetland)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    case 'mediterranean':
      return (/\b(sea|coast|cliff|cape|bay|island|harbor|harbour|adriatic|aegean|shore|promontory)\b/.test(text) && !LIGHTHOUSE_FORBIDDEN_RE.test(name))
        ? 'coastal_lighthouse'
        : 'terraced_hills';
    case 'temperate':
      return /\b(lake|river|marsh|wetland|bog|canal|pond|estuary)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    case 'tropical':
      return 'rainforest_canopy';
    default:
      return 'terraced_hills';
  }
}

/**
 * Determine which bespoke 3D model or procedural archetype represents a landmark.
 *
 * @param {object} landmark
 * @param {object} [country]
 * @returns {{ modelId: string, archetype: string, label: string, isBespoke: boolean }}
 */
export function getLandmarkModelInfo(landmark, country = null) {
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const iso2 = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const kind = String(landmark?.kind || 'heritage').toLowerCase();
  const biome = String(country?.biome || landmark?.biome || 'temperate').toLowerCase();

  for (const rule of BESPOKE_RULES) {
    if (rule.match(name, iso2)) {
      return {
        modelId: rule.modelId,
        archetype: rule.archetype,
        label: rule.label,
        isBespoke: true
      };
    }
  }

  const archetype = classifyArchetype(name, tagline, kind, biome, country, landmark);
  const variant = getArchetypeVariant(archetype, { biome, country, landmark });
  const variantLabel = variant ? ARCHETYPE_VARIANT_LABELS[`${archetype}:${variant}`] : null;
  return {
    modelId: archetype,
    archetype,
    variant: variant || null,
    label: variantLabel || ARCHETYPE_LABELS[archetype] || 'Monumental Landmark',
    isBespoke: false
  };
}

// =============================================================================
// Exact Model Measurement & Public Factory: createLandmarkModel()
// =============================================================================

const _tmpVert = new THREE.Vector3();

function measureModelGroup(group) {
  group.updateMatrixWorld(true);
  let maxY = 0;
  let maxRad = 0;
  group.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      const pos = obj.geometry.attributes?.position;
      if (!pos) return;
      const mat = obj.matrixWorld;
      for (let i = 0; i < pos.count; i++) {
        _tmpVert.fromBufferAttribute(pos, i).applyMatrix4(mat);
        if (_tmpVert.y > maxY) maxY = _tmpVert.y;
        const r = Math.hypot(_tmpVert.x, _tmpVert.z);
        if (r > maxRad) maxRad = r;
      }
    }
  });
  if (maxY <= 0) {
    return { topY: 0.28, radius: 0.13 };
  }
  return {
    topY: Math.max(0.14, maxY),
    radius: Math.min(0.16, Math.max(0.06, maxRad))
  };
}

/**
 * Build a sculpted 3D miniature architectural or natural landmark model.
 * Seated at y = 0 (+Y up), generously scaled to radius ~0.12–0.155, topY ~0.14–0.36.
 *
 * @param {object} landmark
 * @param {object} [country]
 * @param {{ detail?: 'globe' | 'diorama', scale?: number }} [opts]
 * @returns {{
 *   group: THREE.Group,
 *   modelId: string,
 *   archetype: string,
 *   label: string,
 *   isBespoke: boolean,
 *   topY: number,
 *   radius: number,
 *   nightMaterials: THREE.MeshStandardMaterial[]
 * }}
 */
const GLOBE_MERGED_CACHE = new Map();
let _globeOpaqueVertexMat = null;

function getGlobeOpaqueVertexMaterial() {
  if (!_globeOpaqueVertexMat) {
    _globeOpaqueVertexMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.12,
      emissive: 0x161f2e,
      emissiveIntensity: 0.16
    });
    _globeOpaqueVertexMat.userData.sharedAsset = true;
  }
  return _globeOpaqueVertexMat;
}

function mergeMeshBucketToGeometry(meshes) {
  let totalVerts = 0;
  for (let i = 0; i < meshes.length; i++) {
    const g = meshes[i].geometry;
    if (!g || !g.attributes?.position) continue;
    totalVerts += g.index ? g.index.count : g.attributes.position.count;
  }
  if (totalVerts === 0) return null;

  const posOut = new Float32Array(totalVerts * 3);
  const normOut = new Float32Array(totalVerts * 3);
  const colOut = new Float32Array(totalVerts * 3);
  const vPos = new THREE.Vector3();
  const vNorm = new THREE.Vector3();
  const normMat = new THREE.Matrix3();
  let cursor = 0;

  for (let i = 0; i < meshes.length; i++) {
    const mesh = meshes[i];
    const g = mesh.geometry;
    if (!g || !g.attributes?.position) continue;
    if (!g.attributes.normal) g.computeVertexNormals();

    const posAttr = g.attributes.position;
    const normAttr = g.attributes.normal;
    const idxAttr = g.index;
    const count = idxAttr ? idxAttr.count : posAttr.count;
    const mat = mesh.material;
    const col = mat?.color || { r: 0.85, g: 0.82, b: 0.76 };
    const cr = col.r;
    const cg = col.g;
    const cb = col.b;
    const flipped = mesh.matrixWorld.determinant() < 0;
    normMat.getNormalMatrix(mesh.matrixWorld);

    for (let k = 0; k < count; k += 3) {
      const i0 = idxAttr ? idxAttr.getX(k) : k;
      const i1 = idxAttr ? idxAttr.getX(flipped ? k + 2 : k + 1) : (flipped ? k + 2 : k + 1);
      const i2 = idxAttr ? idxAttr.getX(flipped ? k + 1 : k + 2) : (flipped ? k + 1 : k + 2);
      const tri = [i0, i1, i2];
      for (let t = 0; t < 3; t++) {
        const vi = tri[t];
        vPos.fromBufferAttribute(posAttr, vi).applyMatrix4(mesh.matrixWorld);
        vNorm.fromBufferAttribute(normAttr, vi).applyMatrix3(normMat).normalize();
        const o = cursor * 3;
        posOut[o] = vPos.x;
        posOut[o + 1] = vPos.y;
        posOut[o + 2] = vPos.z;
        normOut[o] = vNorm.x;
        normOut[o + 1] = vNorm.y;
        normOut[o + 2] = vNorm.z;
        colOut[o] = cr;
        colOut[o + 1] = cg;
        colOut[o + 2] = cb;
        cursor++;
      }
    }
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(posOut, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normOut, 3));
  merged.setAttribute('color', new THREE.BufferAttribute(colOut, 3));
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  merged.userData.sharedAsset = true;
  return merged;
}

function bakeMergedGlobeModel(rawGroup, nightMaterials, cacheKey) {
  let cached = GLOBE_MERGED_CACHE.get(cacheKey);
  if (!cached) {
    rawGroup.updateMatrixWorld(true);
    const nightSet = new Set(nightMaterials || []);
    const opaqueMeshes = [];
    const nightMeshes = [];
    let nightEmissiveHex = 0xffaa2b;
    let dayEmissive = 0.24;
    let nightEmissive = 1.90;

    rawGroup.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      if (nightSet.has(obj.material)) {
        nightMeshes.push(obj);
        if (obj.material?.emissive) nightEmissiveHex = obj.material.emissive.getHex();
        if (obj.material?.userData?.dayEmissive != null) dayEmissive = obj.material.userData.dayEmissive;
        if (obj.material?.userData?.nightEmissive != null) nightEmissive = obj.material.userData.nightEmissive;
      } else {
        opaqueMeshes.push(obj);
      }
    });

    cached = {
      opaqueGeo: mergeMeshBucketToGeometry(opaqueMeshes),
      nightGeo: mergeMeshBucketToGeometry(nightMeshes),
      nightEmissiveHex,
      dayEmissive,
      nightEmissive
    };
    GLOBE_MERGED_CACHE.set(cacheKey, cached);
  }

  const bakedGroup = new THREE.Group();
  const bakedNightMats = [];

  if (cached.opaqueGeo) {
    const opaqueMesh = new THREE.Mesh(cached.opaqueGeo, getGlobeOpaqueVertexMaterial());
    opaqueMesh.userData.sharedAsset = true;
    bakedGroup.add(opaqueMesh);
  }
  if (cached.nightGeo) {
    const nMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      emissive: cached.nightEmissiveHex,
      emissiveIntensity: cached.dayEmissive,
      roughness: 0.30,
      metalness: 0.10
    });
    nMat.userData.dayEmissive = cached.dayEmissive;
    nMat.userData.nightEmissive = cached.nightEmissive;
    nMat.userData.sharedAsset = false;
    const nightMesh = new THREE.Mesh(cached.nightGeo, nMat);
    nightMesh.userData.sharedGeo = true;
    bakedGroup.add(nightMesh);
    bakedNightMats.push(nMat);
  }

  return { group: bakedGroup, nightMaterials: bakedNightMats };
}

export function createLandmarkModel(landmark, country = null, opts = {}) {
  const detail = opts?.detail === 'diorama' ? 'diorama' : 'globe';
  const scale = Number.isFinite(Number(opts?.scale)) && Number(opts.scale) > 0 ? Number(opts.scale) : 1;
  const poolName = getPoolName(detail);

  const info = getLandmarkModelInfo(landmark, country);
  const biome = String(country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const variant = info.isBespoke ? '' : getArchetypeVariant(info.archetype, { biome, country, landmark });
  const metricKey = `${detail}_${info.isBespoke ? info.modelId : `${info.archetype}_${biome}${variant ? `_${variant}` : ''}`}`;

  let outGroup;
  let outNightMaterials;
  let metrics = MODEL_METRICS_CACHE.get(metricKey);

  if (detail === 'globe' && GLOBE_MERGED_CACHE.has(metricKey) && metrics) {
    const baked = bakeMergedGlobeModel(null, null, metricKey);
    outGroup = baked.group;
    outNightMaterials = baked.nightMaterials;
  } else {
    const ctx = makeCtx(poolName, detail);
    const builder = BESPOKE_BUILDERS[info.modelId] || ARCHETYPE_BUILDERS[info.archetype] || ARCHETYPE_BUILDERS.ancient_ruins;
    builder(ctx, { landmark, country, biome, detail });

    if (!metrics) {
      metrics = measureModelGroup(ctx.group);
      MODEL_METRICS_CACHE.set(metricKey, metrics);
    }

    if (detail === 'globe') {
      const baked = bakeMergedGlobeModel(ctx.group, ctx.nightMaterials, metricKey);
      outGroup = baked.group;
      outNightMaterials = baked.nightMaterials;
    } else {
      outGroup = ctx.group;
      outNightMaterials = ctx.nightMaterials;
    }
  }

  outGroup.name = `landmark_${info.modelId}`;
  outGroup.userData.modelId = info.modelId;
  outGroup.userData.archetype = info.archetype;
  outGroup.userData.isBespoke = info.isBespoke;

  if (scale !== 1) {
    outGroup.scale.setScalar(scale);
  }

  return {
    group: outGroup,
    modelId: info.modelId,
    archetype: info.archetype,
    label: info.label,
    isBespoke: info.isBespoke,
    topY: metrics.topY * scale,
    radius: metrics.radius * scale,
    nightMaterials: outNightMaterials
  };
}

// =============================================================================
// Warm Lit Museum Biome Plinth Factory: createBiomePlinth()
// Compact sculptural radius = 0.205 (monument fills ~65–75% of stage!),
// height = 0.068 (y: -0.068..0.000), warm brushed brass & lit travertine-slate!
// =============================================================================

const BIOME_SURFACE_MATS = {
  alpine:        'olive',
  arctic:        'snow',
  polar:         'snow',
  boreal:        'forestDark',
  desert:        'sandLight',
  island:        'turquoise',
  mediterranean: 'travertine',
  savanna:       'savannaGrass',
  steppe:        'steppeGrass',
  temperate:     'emerald',
  tropical:      'emerald'
};

// Desert / hyper-arid / canyon / salt-flat landmarks that MUST NEVER receive snowy conifers
// or lush forest trees from a mixed-climate parent country's biome (e.g. Peru's Nazca Lines,
// Chile's Atacama Desert, Bolivia's Salar de Uyuni, US Grand Canyon & Mesa Verde!)
const DESERT_PLINTH_MODELS = new Set([
  'nazca_lines', 'uluru_rock', 'darvaza_crater', 'petra_treasury', 'giza_pyramids',
  'karnak_temple', 'mesa_verde', 'grand_canyon', 'salar_de_uyuni',
  'desert_arch_dunes', 'salt_flat_mirror'
]);

const DESERT_PLINTH_NAME_RE = /\b(nazca|atacama|sahara|gobi|namib|sinai|wadi|petra|giza|siwa|uyuni|salar|makhtesh|darvaza|uluru|mesa\s+verde|grand\s+canyon|tsodilo|lencois|miradouro\s+da\s+lua|sigatoka|karakum|deadvlei|sossusvlei|kalahari|dallol|danakil|chan\s+chan)\b/;

/**
 * Resolve the biome-accurate plinth key for a specific landmark + country so desert/arid
 * landmarks inside alpine/temperate/tropical nations get warm arid desert plinth framing
 * (ZERO snow-dusted conifers, ZERO lush forest trees!).
 */
export function resolveLandmarkPlinthBiome(landmark, country = null, fallbackBiome = null) {
  const raw = String(fallbackBiome || country?.biome || landmark?.biome || 'temperate').toLowerCase().trim();
  if (landmark) {
    const info = getLandmarkModelInfo(landmark, country);
    const cleanName = stripDiacritics(landmark?.name || '').toLowerCase();
    if (DESERT_PLINTH_MODELS.has(info.modelId)
        || (info.archetype === 'alpine_peak' && info.variant === 'arid')
        || DESERT_PLINTH_NAME_RE.test(cleanName)) {
      return 'desert';
    }
  }
  return raw === 'polar' ? 'polar' : (BIOME_SURFACE_MATS[raw] ? raw : 'temperate');
}

/**
 * Create a sculpted circular diorama turntable plinth base for the in-dossier 3D viewer.
 * Radius = 0.205, top surface flush at y = 0, warm lit travertine-slate & brushed brass rim
 * extending cleanly down to y = -0.068 (NEVER renders black!).
 * Subtle perimeter biome props sit cleanly outside r = 0.145–0.180 so the monument is the hero!
 *
 * @param {string} biome
 * @param {object} [country]
 * @param {{ detail?: 'globe' | 'diorama', scale?: number, landmark?: object, modelId?: string, archetype?: string }} [opts]
 * @returns {THREE.Group}
 */
export function createBiomePlinth(biome, country = null, opts = {}) {
  const rawBiome = String(biome || country?.biome || 'temperate').toLowerCase().trim();
  let b = opts?.landmark
    ? resolveLandmarkPlinthBiome(opts.landmark, country, rawBiome)
    : (rawBiome === 'polar' ? 'polar' : (BIOME_SURFACE_MATS[rawBiome] ? rawBiome : 'temperate'));
  if (!opts?.landmark && (DESERT_PLINTH_MODELS.has(opts?.modelId) || DESERT_PLINTH_MODELS.has(opts?.archetype))) {
    b = 'desert';
  }
  const detail = opts?.detail || 'diorama';
  const poolName = getPoolName(detail);
  const scale = Number.isFinite(Number(opts?.scale)) && Number(opts.scale) > 0 ? Number(opts.scale) : 1;

  const ctx = makeCtx(poolName, detail);
  const surfaceMat = BIOME_SURFACE_MATS[b] || 'emerald';
  const segs = ctx.hi ? 32 : 20;

  // 1. Sculptural Museum Turntable Pedestal (radius = 0.205, y = -0.068 .. 0.000)
  // Bottom brushed museum brass foot flange (y: -0.068 .. -0.056)
  addCyl(ctx, 0.206, 0.212, 0.012, segs, 'museumBrass', 0, -0.068, 0);
  // Warm lit travertine-slate turned pedestal side wall (y: -0.056 .. -0.017) — NEVER black!
  addCyl(ctx, 0.201, 0.206, 0.039, segs, 'plinthWall', 0, -0.056, 0);
  // Subtle warm travertine stone architectural molding collar (y: -0.022 .. -0.015)
  addCyl(ctx, 0.205, 0.203, 0.007, segs, 'plinthBevel', 0, -0.022, 0);
  // Top chamfered brushed brass museum bezel ring (y: -0.015 .. +0.001)
  addCyl(ctx, 0.205, 0.207, 0.016, segs, 'museumBrass', 0, -0.015, 0);
  // Recessed biome terrain inlay disc (top surface flush at y = 0.000!)
  addCyl(ctx, 0.194, 0.194, 0.012, segs, surfaceMat, 0, -0.012, 0);

  // 2. Delicate Perimeter Biome Framing (all cleanly outside r >= 0.165 so hero monuments up to r = 0.150 never clip!)
  switch (b) {
    case 'alpine':
      // Clean geological highland stones ONLY — ZERO snow-dusted conifers or snowdrifts on the shared
      // country plinth so arid/subtropical sites in alpine countries (Peru's Nazca Lines, Chile's Atacama,
      // Bolivia's Salar de Uyuni, Ethiopia's Dallol, Pakistan's Mohenjo-Daro) NEVER inherit snowy pines!
      addPoly(ctx, 'icosa', 0.013, 'granite',    0.154, 0.004,  0.084, 1.25, 0.44, 1.05);
      addPoly(ctx, 'icosa', 0.012, 'graniteLt', -0.158, 0.004,  0.072, 1.20, 0.42, 1.00);
      addPoly(ctx, 'icosa', 0.012, 'travertine', 0.156, 0.004, -0.074, 1.22, 0.42, 1.00);
      addPoly(ctx, 'icosa', 0.011, 'granite',   -0.162, 0.004, -0.056, 1.18, 0.40, 0.96);
      break;

    case 'boreal':
      addTree(ctx, 'pine', -0.162, 0,  0.064, 0.66);
      addTree(ctx, 'pine', -0.134, 0, -0.114, 0.62);
      addTree(ctx, 'pine',  0.158, 0, -0.078, 0.64);
      addPoly(ctx, 'icosa', 0.014, 'graniteLt', 0.152, 0.005, 0.088, 1.2, 0.50, 1.0);
      break;

    case 'desert':
      // Pure arid sandstone dunes & ochre desert boulders — ZERO conifers, ZERO snow, ZERO stray trees!
      addDome(ctx, 0.028, 0.28, 10, 4, 'sandstone', -0.156, -0.002,  0.074);
      addDome(ctx, 0.026, 0.26, 10, 4, 'adobe',      0.156, -0.002, -0.078);
      addPoly(ctx, 'icosa', 0.014, 'roseStone',  0.158, 0.006,  0.070, 1.15, 0.56, 0.95);
      addPoly(ctx, 'icosa', 0.013, 'sandstone', -0.156, 0.005, -0.084, 1.30, 0.46, 1.08);
      break;

    case 'island':
      addDome(ctx, 0.036, 0.18, 10, 4, 'sandLight', -0.154, -0.002,  0.072);
      addDome(ctx, 0.034, 0.16, 10, 4, 'sandLight',  0.156, -0.002, -0.076);
      addTree(ctx, 'palm', -0.158, 0.003,  0.074, 0.64);
      addTree(ctx, 'palm',  0.156, 0.003, -0.078, 0.62);
      addTorus(ctx, 0.180, 0.0028, 4, 16, 'waterFoam', 0, 0.002, 0, HALF_PI, 0, 0.2, 1.05);
      addTorus(ctx, 0.176, 0.0028, 4, 14, 'waterFoam', 0, 0.002, 0, HALF_PI, 0, 3.4, 1.00);
      break;

    case 'mediterranean':
      addTree(ctx, 'cypress', -0.162, 0,  0.064, 0.68);
      addTree(ctx, 'cypress',  0.160, 0, -0.070, 0.64);
      addPoly(ctx, 'icosa', 0.014, 'terracotta', 0.150, 0.005,  0.092, 1.25, 0.48, 1.0);
      addPoly(ctx, 'icosa', 0.013, 'limestone', -0.146, 0.005, -0.098, 1.20, 0.52, 1.0);
      break;

    case 'arctic':
    case 'polar':
      addCone(ctx, 0.014, 0.038, 5, 'iceBlue', -0.164, 0,  0.064,  0.12, 0.4, -0.14);
      addCone(ctx, 0.012, 0.032, 5, 'iceBlue',  0.162, 0, -0.072, -0.10, 0.2,  0.14);
      addDome(ctx, 0.030, 0.24, 10, 4, 'snow',  0.152, -0.002,  0.086);
      addDome(ctx, 0.028, 0.22, 10, 4, 'snow', -0.150, -0.002, -0.094);
      break;

    case 'savanna':
      addTree(ctx, 'acacia', -0.160, 0,  0.070, 0.66);
      addTree(ctx, 'acacia',  0.158, 0, -0.078, 0.62);
      addPoly(ctx, 'icosa', 0.015, 'adobe',     0.152, 0.007,  0.088, 1.25, 0.60, 1.0);
      addPoly(ctx, 'icosa', 0.013, 'sandstone', -0.144, 0.005, -0.102, 1.15, 0.50, 1.0);
      break;

    case 'steppe':
      addDome(ctx, 0.030, 0.22, 10, 4, 'olive', -0.160, -0.002, 0.070);
      addPoly(ctx, 'icosa', 0.014, 'graniteLt',  0.158, 0.006,  0.074, 1.25, 0.55, 1.0);
      addPoly(ctx, 'icosa', 0.013, 'travertine', -0.146, 0.005, -0.098, 1.20, 0.50, 1.0);
      break;

    case 'tropical':
      addTree(ctx, 'palm',     -0.162, 0,  0.066, 0.66);
      addTree(ctx, 'tropical', -0.140, 0, -0.106, 0.64);
      addTree(ctx, 'tropical',  0.160, 0, -0.070, 0.64);
      addTree(ctx, 'palm',      0.150, 0,  0.092, 0.60);
      break;

    case 'temperate':
    default:
      addTree(ctx, 'deciduous', -0.162, 0,  0.068, 0.66);
      addTree(ctx, 'deciduous', -0.138, 0, -0.108, 0.60);
      addTree(ctx, 'pine',       0.160, 0, -0.072, 0.64);
      addPoly(ctx, 'icosa', 0.014, 'graniteLt', 0.152, 0.005, 0.088, 1.25, 0.54, 1.0);
      break;
  }

  ctx.group.name = `biome_plinth_${b}`;
  ctx.group.userData.biome = b;
  if (scale !== 1) {
    ctx.group.scale.setScalar(scale);
  }
  return ctx.group;
}

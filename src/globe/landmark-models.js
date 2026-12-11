import * as THREE from 'three';

// =============================================================================
// Living World Atlas — Sculpted 3D Miniature Landmark & Biome Plinth System
// Barefoot World Atlas × Apple Maps Detailed City Experience
//
// Features:
//  - 50 Bespoke Iconic 3D Architectural & Natural Miniatures (Tier A)
//  - 16 Culturally-Aware Procedural Archetypes covering all 197 nations (Tier B)
//  - 10 Sculpted Museum Biome Plinths (radius ~0.28, y: -0.09..0)
//  - Zero-leak pooled geometries & materials (userData.sharedAsset = true)
//  - Per-instance Moonlit Night Glow materials (nightMaterials[])
//  - Strict 150–480 triangle budget per miniature for locked 60 FPS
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

// Cached exact { topY, radius } metadata per modelId at scale=1
const MODEL_METRICS_CACHE = new Map();

// =============================================================================
// Tactile Museum PBR Material Palette
// =============================================================================

const MATERIAL_SPECS = {
  marble:       { color: 0xf4f0e8, roughness: 0.42, metalness: 0.04 },
  marbleWarm:   { color: 0xeadfc9, roughness: 0.48, metalness: 0.04 },
  whitewash:    { color: 0xf7f5ef, roughness: 0.56, metalness: 0.02 },
  travertine:   { color: 0xd9c39b, roughness: 0.66, metalness: 0.03 },
  limestone:    { color: 0xded3bd, roughness: 0.62, metalness: 0.03 },
  sandstone:    { color: 0xd7a768, roughness: 0.72, metalness: 0.02 },
  sandLight:    { color: 0xe6c488, roughness: 0.78, metalness: 0.02 },
  roseStone:    { color: 0xc8745b, roughness: 0.70, metalness: 0.04 },
  terracotta:   { color: 0xc25e42, roughness: 0.64, metalness: 0.04 },
  terracottaDk: { color: 0x9b452e, roughness: 0.68, metalness: 0.04 },
  adobe:        { color: 0xc7925d, roughness: 0.80, metalness: 0.02 },
  brick:        { color: 0xa64b3b, roughness: 0.72, metalness: 0.03 },
  ironDark:     { color: 0x454a54, roughness: 0.46, metalness: 0.48 },
  ironBronze:   { color: 0x5f5043, roughness: 0.42, metalness: 0.56 },
  verdigris:    { color: 0x52a898, roughness: 0.44, metalness: 0.28 },
  vermilion:    { color: 0xcc3a2b, roughness: 0.40, metalness: 0.06 },
  crimson:      { color: 0xa82a30, roughness: 0.48, metalness: 0.06 },
  gold:         { color: 0xe4b84c, roughness: 0.26, metalness: 0.78 },
  titanium:     { color: 0xbdccda, roughness: 0.24, metalness: 0.68 },
  steel:        { color: 0x8ea1b5, roughness: 0.30, metalness: 0.62 },
  glassSky:     { color: 0x76b4db, roughness: 0.16, metalness: 0.50 },
  cobalt:       { color: 0x1e5dc4, roughness: 0.36, metalness: 0.10 },
  turquoise:    { color: 0x26a8ad, roughness: 0.24, metalness: 0.14 },
  oceanDeep:    { color: 0x16688a, roughness: 0.26, metalness: 0.16 },
  waterFoam:    { color: 0xdff6fc, roughness: 0.34, metalness: 0.04 },
  slateRoof:    { color: 0x384b5e, roughness: 0.44, metalness: 0.18 },
  slateBlue:    { color: 0x3b6694, roughness: 0.40, metalness: 0.16 },
  basalt:       { color: 0x4e545e, roughness: 0.82, metalness: 0.06 },
  granite:      { color: 0x7d848e, roughness: 0.76, metalness: 0.05 },
  graniteLt:    { color: 0xa3a9b2, roughness: 0.70, metalness: 0.04 },
  snow:         { color: 0xf2f7fc, roughness: 0.50, metalness: 0.04 },
  iceBlue:      { color: 0x9cd8f5, roughness: 0.24, metalness: 0.18 },
  emerald:      { color: 0x2f8c58, roughness: 0.70, metalness: 0.02 },
  emeraldLt:    { color: 0x4ca867, roughness: 0.68, metalness: 0.02 },
  forestDark:   { color: 0x1f6241, roughness: 0.74, metalness: 0.02 },
  olive:        { color: 0x6d8746, roughness: 0.74, metalness: 0.02 },
  savannaGrass: { color: 0xb89a49, roughness: 0.80, metalness: 0.02 },
  steppeGrass:  { color: 0xa79958, roughness: 0.78, metalness: 0.02 },
  woodWarm:     { color: 0x855634, roughness: 0.74, metalness: 0.02 },
  woodDark:     { color: 0x573a25, roughness: 0.78, metalness: 0.02 },
  violetBloom:  { color: 0x9b5de5, roughness: 0.46, metalness: 0.12 },
  museumBrass:  { color: 0xcfa758, roughness: 0.28, metalness: 0.76 },
  plinthDark:   { color: 0x1b2331, roughness: 0.46, metalness: 0.28 },
  plinthShadow: { color: 0x131a26, roughness: 0.58, metalness: 0.20 },
  coralPink:    { color: 0xe67e73, roughness: 0.62, metalness: 0.02 }
};

const NIGHT_GLOW_SPECS = {
  windowAmber: { color: 0xffe6a8, emissive: 0xffaa2b, dayEmissive: 0.22, nightEmissive: 1.85, roughness: 0.30, metalness: 0.10 },
  torchGold:   { color: 0xfff3be, emissive: 0xff991c, dayEmissive: 0.40, nightEmissive: 2.35, roughness: 0.22, metalness: 0.08 },
  lanternWarm: { color: 0xffd38a, emissive: 0xff7722, dayEmissive: 0.28, nightEmissive: 2.05, roughness: 0.28, metalness: 0.08 },
  beaconCyan:  { color: 0xcbf4ff, emissive: 0x38bdf8, dayEmissive: 0.28, nightEmissive: 1.95, roughness: 0.20, metalness: 0.25 },
  lavaEmber:   { color: 0xff8b42, emissive: 0xff4512, dayEmissive: 0.36, nightEmissive: 2.15, roughness: 0.45, metalness: 0.05 }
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
    mat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: spec.roughness,
      metalness: spec.metalness,
      flatShading: spec.flatShading ?? false
    });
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
// Sculpting Primitive Helpers (All Seated Cleanly, Cached & Pooled)
// =============================================================================

function q(n) {
  return Math.round(n * 10000);
}

function makeCtx(poolName) {
  return {
    group: new THREE.Group(),
    pool: poolName,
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
    // Keep diorama night-glow geometries unshared so external disposers never touch cached pools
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
    x,
    yBottom,
    z,
    rx,
    ry,
    rz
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
    x,
    yBottom,
    z,
    rx,
    ry,
    rz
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
    x,
    yBottom,
    z,
    rx,
    ry,
    rz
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
    x,
    yBottom,
    z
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
        new THREE.Vector2(r * 0.62, 0),
        new THREE.Vector2(r * 0.96, h * 0.22),
        new THREE.Vector2(r * 1.00, h * 0.44),
        new THREE.Vector2(r * 0.72, h * 0.68),
        new THREE.Vector2(r * 0.28, h * 0.86),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x,
    yBottom,
    z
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
    x,
    yBottom,
    z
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
    x,
    yBottom,
    z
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
        new THREE.Vector2(rBot * 0.70 + rTop * 0.30, h * 0.25),
        new THREE.Vector2(rBot * 0.44 + rTop * 0.56, h * 0.55),
        new THREE.Vector2(rBot * 0.20 + rTop * 0.80, h * 0.82),
        new THREE.Vector2(rTop, h),
        new THREE.Vector2(Math.max(0.001, rTop * 0.55), h * 0.94)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x,
    yBottom,
    z
  );
}

/** Billowing sail shell (for Sydney Opera House) seated at yBottom */
function addSailShell(ctx, r, h, matKey, x = 0, yBottom = 0, z = 0, ry = 0, tiltX = 0) {
  const key = `sail_${q(r)}_${q(h)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      // Sculpted quarter-ellipsoid sail shell
      const g = new THREE.SphereGeometry(r, 6, 5, 0, Math.PI * 0.62, 0, HALF_PI * 0.95);
      g.scale(0.68, h / r, 1.0);
      return g;
    },
    matKey,
    x,
    yBottom,
    z,
    tiltX,
    ry,
    0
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
    x,
    yCenter,
    z,
    0,
    0,
    0,
    sx,
    sy,
    sz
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
    x,
    yCenter,
    z,
    rx,
    ry,
    rz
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
    x,
    yCenter,
    z,
    0,
    ry,
    0,
    sx,
    sy,
    sz
  );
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
    addCone(ctx, 0.011 * s, 0.058 * s, 6, 'forestDark', x, yBottom + 0.012 * s, z);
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
    // Deciduous / tropical canopy
    addCyl(ctx, 0.0045 * s, 0.006 * s, 0.022 * s, 5, 'woodWarm', x, yBottom, z);
    addPoly(ctx, 'icosa', 0.022 * s, style === 'tropical' ? 'emerald' : 'emeraldLt', x, yBottom + 0.036 * s, z, 1.05, 0.92, 1.05);
  }
}

/** Tiny stylized Torii gate seated at yBottom */
function addMiniTorii(ctx, x, yBottom, z, s = 1, ry = 0) {
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  const px = 0.022 * s;
  addCyl(ctx, 0.0045 * s, 0.0055 * s, 0.058 * s, 6, 'vermilion', x - px * cos, yBottom, z + px * sin);
  addCyl(ctx, 0.0045 * s, 0.0055 * s, 0.058 * s, 6, 'vermilion', x + px * cos, yBottom, z - px * sin);
  addBox(ctx, 0.064 * s, 0.008 * s, 0.010 * s, 'vermilion', x, yBottom + 0.055 * s, z, 0, ry, 0);
  addBox(ctx, 0.072 * s, 0.006 * s, 0.012 * s, 'ironDark', x, yBottom + 0.062 * s, z, 0, ry, 0);
  addBox(ctx, 0.054 * s, 0.006 * s, 0.008 * s, 'vermilion', x, yBottom + 0.042 * s, z, 0, ry, 0);
}

// =============================================================================
// TIER A — 50 BESPOKE ICONIC 3D MINIATURE BUILDERS
// Footprint radius <= 0.13, seated at y = 0, height ~0.24–0.36, 150–480 tris
// =============================================================================

const BESPOKE_BUILDERS = {
  // 1. Eiffel Tower (FR)
  eiffel_tower(ctx) {
    addCyl(ctx, 0.092, 0.098, 0.014, 8, 'limestone', 0, 0, 0);
    // 4 curved-look angled wrought-iron corner legs
    const legOffsets = [
      [-0.044, -0.044, -0.22, 0.22],
      [0.044, -0.044, -0.22, -0.22],
      [-0.044, 0.044, 0.22, 0.22],
      [0.044, 0.044, 0.22, -0.22]
    ];
    for (const [lx, lz, rx, rz] of legOffsets) {
      addBox(ctx, 0.018, 0.105, 0.018, 'ironBronze', lx, 0.012, lz, rx, 0, rz);
      addBox(ctx, 0.024, 0.012, 0.024, 'limestone', lx * 1.15, 0.012, lz * 1.15);
    }
    // Lower arched skirts
    addBox(ctx, 0.096, 0.014, 0.014, 'ironBronze', 0, 0.076, 0.036);
    addBox(ctx, 0.096, 0.014, 0.014, 'ironBronze', 0, 0.076, -0.036);
    // 1st viewing deck + warm light trim
    addBox(ctx, 0.096, 0.016, 0.096, 'ironBronze', 0, 0.104, 0);
    addBox(ctx, 0.088, 0.007, 0.088, 'windowAmber', 0, 0.118, 0);
    // Mid tapered lattice shaft (4 inner legs)
    addCyl(ctx, 0.028, 0.056, 0.090, 4, 'ironBronze', 0, 0.122, 0, 0, Math.PI * 0.25, 0);
    // 2nd viewing deck
    addBox(ctx, 0.056, 0.014, 0.056, 'ironBronze', 0, 0.208, 0);
    addBox(ctx, 0.048, 0.006, 0.048, 'windowAmber', 0, 0.220, 0);
    // Upper soaring lattice spire
    addCyl(ctx, 0.009, 0.026, 0.106, 4, 'ironBronze', 0, 0.224, 0, 0, Math.PI * 0.25, 0);
    // Top observation gallery + glowing golden beacon
    addCyl(ctx, 0.014, 0.014, 0.010, 8, 'gold', 0, 0.326, 0);
    addCone(ctx, 0.005, 0.026, 6, 'ironDark', 0, 0.336, 0);
    addSphere(ctx, 0.009, 6, 5, 'torchGold', 0, 0.332, 0);
  },

  // 2. Great Pyramids of Giza & Sphinx (EG)
  giza_pyramids(ctx) {
    // Golden desert plateau base
    addCyl(ctx, 0.116, 0.124, 0.014, 12, 'sandLight', 0, 0, 0);
    // Great Pyramid of Khufu (hero)
    addPyramid(ctx, 0.068, 0.225, 'sandstone', -0.022, 0.012, -0.020);
    // Gilded limestone summit capstone
    addPyramid(ctx, 0.016, 0.052, 'gold', -0.022, 0.186, -0.020);
    // Companion Pyramid of Khafre
    addPyramid(ctx, 0.048, 0.165, 'sandstone', 0.042, 0.012, 0.014);
    addPyramid(ctx, 0.014, 0.045, 'marbleWarm', 0.042, 0.132, 0.014);
    // Menkaure smaller foreground pyramid
    addPyramid(ctx, 0.030, 0.095, 'adobe', -0.046, 0.012, 0.054);
    // Sculpted miniature Great Sphinx in foreground
    addBox(ctx, 0.038, 0.018, 0.016, 'travertine', 0.022, 0.012, 0.072, 0, -0.25, 0);
    addBox(ctx, 0.018, 0.008, 0.018, 'travertine', 0.040, 0.012, 0.076, 0, -0.25, 0); // paws
    addBox(ctx, 0.015, 0.018, 0.016, 'sandstone', 0.034, 0.028, 0.074, 0, -0.25, 0); // headdress
    // Warm desert torch/temple uplight glow at base of Sphinx
    addSphere(ctx, 0.007, 6, 5, 'lanternWarm', 0.048, 0.020, 0.078);
  },

  // 3. Taj Mahal (IN)
  taj_mahal(ctx) {
    // Elevated Makrana marble plinth + turquoise reflecting pool strip
    addBox(ctx, 0.172, 0.024, 0.172, 'marbleWarm', 0, 0, 0);
    addBox(ctx, 0.024, 0.006, 0.062, 'turquoise', 0, 0.021, 0.056);
    // Main chamfered mausoleum hall
    addBox(ctx, 0.098, 0.088, 0.098, 'marble', 0, 0.024, -0.008);
    // Central grand arched iwan + glowing inner sanctuary window
    addBox(ctx, 0.048, 0.098, 0.022, 'marble', 0, 0.024, 0.036);
    addBox(ctx, 0.026, 0.054, 0.014, 'windowAmber', 0, 0.030, 0.044);
    addBox(ctx, 0.026, 0.054, 0.014, 'windowAmber', 0, 0.030, -0.054);
    // High drum & iconic sculpted onion dome
    addCyl(ctx, 0.036, 0.038, 0.022, 8, 'marble', 0, 0.112, -0.008);
    addOnionDome(ctx, 0.045, 0.116, 8, 'marble', 0, 0.132, -0.008);
    addCyl(ctx, 0.0025, 0.004, 0.034, 5, 'gold', 0, 0.244, -0.008);
    // Flanking chhatri domelets
    addOnionDome(ctx, 0.017, 0.038, 5, 'marble', -0.038, 0.112, -0.008);
    addOnionDome(ctx, 0.017, 0.038, 5, 'marble', 0.038, 0.112, -0.008);
    // 4 slender corner minarets
    const corners = [[-0.072, -0.072], [0.072, -0.072], [-0.072, 0.068], [0.072, 0.068]];
    for (const [cx, cz] of corners) {
      addCyl(ctx, 0.0065, 0.010, 0.136, 5, 'marble', cx, 0.024, cz);
      addCone(ctx, 0.009, 0.018, 5, 'gold', cx, 0.160, cz);
    }
  },

  // 4. Mount Fuji & Vermilion Torii (JP)
  mount_fuji(ctx) {
    // Base lake & forest collar
    addCyl(ctx, 0.116, 0.122, 0.012, 12, 'forestDark', 0, 0, 0);
    addCyl(ctx, 0.056, 0.058, 0.008, 10, 'oceanDeep', 0.026, 0.008, 0.056);
    // Symmetrical volcanic stratocone (scenic indigo-slate flanks)
    addVolcanoCone(ctx, 0.112, 0.026, 0.242, 12, 'slateBlue', 0, 0.010, -0.012);
    // Iconic gleaming white snow mantle cleanly draping upper ~45% of the cone
    addVolcanoCone(ctx, 0.070, 0.028, 0.122, 12, 'snow', 0, 0.136, -0.012);
    // Iconic vermilion Torii gate at lakeside base + glowing lantern
    addMiniTorii(ctx, 0.020, 0.014, 0.072, 1.05, 0.15);
    addSphere(ctx, 0.007, 6, 5, 'lanternWarm', 0.020, 0.048, 0.072);
  },

  // 5. Japanese Multi-Tiered Pagoda (JP — Fushimi Inari & Ancient Kyoto)
  japanese_pagoda(ctx) {
    // Stone terrace foundation
    addBox(ctx, 0.138, 0.020, 0.138, 'granite', 0, 0, 0);
    // 4 stacked vermilion stories with upturned charcoal hipped roofs
    const tiers = [
      { w: 0.074, h: 0.048, rRoof: 0.088, y: 0.020 },
      { w: 0.060, h: 0.044, rRoof: 0.074, y: 0.078 },
      { w: 0.048, h: 0.040, rRoof: 0.060, y: 0.132 },
      { w: 0.036, h: 0.036, rRoof: 0.048, y: 0.180 }
    ];
    for (const t of tiers) {
      addBox(ctx, t.w, t.h, t.w, 'vermilion', 0, t.y, -0.010);
      addBox(ctx, t.w * 0.54, t.h * 0.48, t.w * 1.04, 'windowAmber', 0, t.y + t.h * 0.22, -0.010);
      addPyramid(ctx, t.rRoof * 0.72, 0.030, 'slateRoof', 0, t.y + t.h - 0.004, -0.010);
    }
    // Golden sorin spire finial
    addCyl(ctx, 0.003, 0.006, 0.066, 6, 'gold', 0, 0.242, -0.010);
    addSphere(ctx, 0.009, 6, 5, 'gold', 0, 0.258, -0.010);
    // Miniature Fushimi Inari torii arch at entrance
    addMiniTorii(ctx, 0, 0.018, 0.076, 0.85, 0);
  },

  // 6. Roman Colosseum (IT)
  colosseum(ctx) {
    // Travertine piazza base
    addCyl(ctx, 0.106, 0.112, 0.014, 12, 'limestone', 0, 0, 0);
    // Elliptical lower amphitheater full ring (1.5x vertical exaggeration for crisp silhouette!)
    const outerLow = addCyl(ctx, 0.092, 0.098, 0.132, 12, 'travertine', 0, 0.014, 0);
    outerLow.scale.set(1.08, 1, 0.86);
    // Recessed sandy arena floor inside
    const arena = addCyl(ctx, 0.066, 0.066, 0.024, 10, 'sandLight', 0, 0.016, 0);
    arena.scale.set(1.06, 1, 0.84);
    // Iconic taller surviving outer northern wall arc (stepped higher!)
    const keyArc = 'colosseum_wall_arc_v2';
    const arcGeoFactory = () => {
      const g = new THREE.CylinderGeometry(0.094, 0.097, 0.096, 10, 1, true, -Math.PI * 0.65, Math.PI * 1.15);
      g.translate(0, 0.048, 0);
      return g;
    };
    const hiWall = attachMesh(ctx, keyArc, arcGeoFactory, 'travertine', 0, 0.144, 0);
    hiWall.scale.set(1.08, 1, 0.86);
    // Cornice crown bands
    const band1 = addTorus(ctx, 0.092, 0.0055, 4, 12, 'marbleWarm', 0, 0.082, 0, HALF_PI, 0, 0);
    band1.scale.set(1.08, 0.86, 1);
    const band2 = addTorus(ctx, 0.091, 0.0055, 4, 12, 'marbleWarm', 0, 0.144, 0, HALF_PI, 0, 0);
    band2.scale.set(1.08, 0.86, 1);
    // Warm glowing interior arched colonnade band
    const glow = addCyl(ctx, 0.084, 0.084, 0.026, 12, 'windowAmber', 0, 0.092, 0);
    glow.scale.set(1.04, 1, 0.82);
    // Upper arched attic rim
    const topBand = addTorus(ctx, 0.094, 0.005, 4, 10, 'marbleWarm', 0, 0.240, 0, HALF_PI, 0, 0, Math.PI * 1.15);
    topBand.scale.set(1.08, 0.86, 1);
    topBand.rotation.z = -Math.PI * 0.65;
  },

  // 7. Leaning Tower of Pisa (IT)
  pisa_tower(ctx) {
    // Emerald Piazza dei Miracoli lawn plinth
    addCyl(ctx, 0.096, 0.104, 0.014, 10, 'emeraldLt', 0, 0, 0);
    addCyl(ctx, 0.062, 0.066, 0.012, 10, 'marbleWarm', 0, 0.012, 0);
    // Tilted 6-tier marble tower sub-group (~7.8° delightful lean!)
    const tilt = new THREE.Group();
    tilt.position.set(0, 0.018, 0);
    tilt.rotation.z = -0.14;
    const subCtx = { ...ctx, group: tilt };
    // Ground blind-arcade drum
    addCyl(subCtx, 0.046, 0.048, 0.046, 8, 'marble', 0, 0, 0);
    // 5 stacked colonnaded gallery tiers
    for (let i = 0; i < 5; i++) {
      const y = 0.046 + i * 0.038;
      addCyl(subCtx, 0.042, 0.043, 0.028, 7, 'marbleWarm', 0, y, 0);
      addCyl(subCtx, 0.049, 0.049, 0.010, 7, 'marble', 0, y + 0.028, 0);
    }
    // Narrower summit belfry chamber with glowing arch
    addCyl(subCtx, 0.031, 0.033, 0.044, 7, 'marble', 0, 0.236, 0);
    addCyl(subCtx, 0.0335, 0.0335, 0.018, 7, 'windowAmber', 0, 0.248, 0);
    addCyl(subCtx, 0.036, 0.036, 0.008, 7, 'marble', 0, 0.278, 0);
    ctx.group.add(tilt);
  },

  // 8. St. Peter's Basilica & Bernini Colonnade (VA / IT)
  vatican_dome(ctx) {
    // Travertine Piazza San Pietro oval plaza
    addCyl(ctx, 0.112, 0.118, 0.014, 12, 'travertine', 0, 0, 0);
    // Curved Bernini colonnade arms embracing the obelisk
    addTorus(ctx, 0.054, 0.009, 4, 8, 'marbleWarm', -0.022, 0.022, 0.044, HALF_PI, 0, Math.PI * 0.42, Math.PI * 0.85);
    addTorus(ctx, 0.054, 0.009, 4, 8, 'marbleWarm', 0.022, 0.022, 0.044, HALF_PI, 0, -Math.PI * 0.27, Math.PI * 0.85);
    // Vatican Obelisk in square center
    addCyl(ctx, 0.003, 0.007, 0.058, 4, 'roseStone', 0, 0.014, 0.054);
    // Grand basilica facade
    addBox(ctx, 0.132, 0.068, 0.068, 'marbleWarm', 0, 0.014, -0.024);
    addPyramid(ctx, 0.042, 0.022, 'travertine', 0, 0.082, 0.006);
    addBox(ctx, 0.050, 0.024, 0.010, 'windowAmber', 0, 0.038, 0.008);
    // Colonnaded drum + Michelangelo's ribbed dome + gilded lantern
    addCyl(ctx, 0.045, 0.047, 0.052, 10, 'marble', 0, 0.082, -0.030);
    addCyl(ctx, 0.048, 0.048, 0.014, 10, 'windowAmber', 0, 0.102, -0.030);
    addDome(ctx, 0.047, 1.38, 10, 5, 'slateBlue', 0, 0.132, -0.030);
    addCyl(ctx, 0.012, 0.014, 0.038, 6, 'marble', 0, 0.194, -0.030);
    addCone(ctx, 0.014, 0.024, 6, 'gold', 0, 0.232, -0.030);
  },

  // 9. Sydney Opera House (AU)
  sydney_opera(ctx) {
    // Harbour water rim + dark granite stepped podium
    addCyl(ctx, 0.114, 0.120, 0.012, 12, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.178, 0.026, 0.120, 'travertine', 0, 0.010, 0);
    // Concert Hall overlapping sail cluster (left/center-back)
    addSailShell(ctx, 0.050, 0.155, 'marble', -0.040, 0.034, -0.014, -0.35, -0.08);
    addSailShell(ctx, 0.058, 0.215, 'whitewash', -0.008, 0.034, -0.018, -0.32, -0.06);
    addSailShell(ctx, 0.044, 0.138, 'marble', 0.024, 0.034, -0.016, -0.30, -0.08);
    // Joan Sutherland Theatre sail cluster (front-right, sweeping opposite!)
    addSailShell(ctx, 0.042, 0.132, 'whitewash', 0.026, 0.034, 0.024, Math.PI - 0.35, -0.08);
    addSailShell(ctx, 0.048, 0.158, 'marble', -0.008, 0.034, 0.028, Math.PI - 0.32, -0.06);
    // Warm golden glass curtain walls glowing beneath the shells
    addBox(ctx, 0.078, 0.044, 0.030, 'windowAmber', -0.010, 0.036, -0.016);
    addBox(ctx, 0.062, 0.038, 0.026, 'windowAmber', 0.010, 0.036, 0.024);
  },

  // 10. Statue of Liberty (US)
  statue_liberty(ctx) {
    // Star-shaped Fort Wood granite base (two rotated squares)
    addBox(ctx, 0.132, 0.022, 0.132, 'granite', 0, 0, 0);
    addBox(ctx, 0.132, 0.022, 0.132, 'granite', 0, 0, 0, 0, Math.PI * 0.25, 0);
    // Pedestal masonry column
    addBox(ctx, 0.072, 0.098, 0.072, 'limestone', 0, 0.022, 0);
    addBox(ctx, 0.084, 0.014, 0.084, 'marbleWarm', 0, 0.116, 0);
    // Subtle glowing pedestal observation balcony band
    addBox(ctx, 0.076, 0.010, 0.076, 'windowAmber', 0, 0.104, 0);
    // Flowing verdigris oxidized copper statue body
    addCyl(ctx, 0.020, 0.034, 0.124, 8, 'verdigris', 0, 0.130, 0);
    // Sculpted head + 7-ray spiked crown
    addSphere(ctx, 0.017, 8, 6, 'verdigris', 0, 0.268, 0);
    addTorus(ctx, 0.019, 0.0035, 5, 8, 'verdigris', 0, 0.278, 0, HALF_PI - 0.25, 0, 0);
    // Left arm holding tabula ansata tablet
    addBox(ctx, 0.016, 0.028, 0.008, 'verdigris', -0.026, 0.214, 0.010, 0, 0.2, 0.15);
    // Raised right arm holding gleaming golden torch flame
    addCyl(ctx, 0.006, 0.008, 0.078, 6, 'verdigris', 0.024, 0.244, 0.004, 0, 0, -0.18);
    addCyl(ctx, 0.011, 0.007, 0.014, 6, 'gold', 0.031, 0.318, 0.004);
    addCone(ctx, 0.011, 0.028, 6, 'torchGold', 0.031, 0.330, 0.004);
  },

  // 11. Golden Gate Bridge (US)
  golden_gate(ctx) {
    // Bay water base strip
    addCyl(ctx, 0.114, 0.120, 0.012, 10, 'oceanDeep', 0, 0, 0);
    // Twin Art Deco International Orange towers
    for (const tx of [-0.054, 0.054]) {
      addBox(ctx, 0.024, 0.022, 0.048, 'graniteLt', tx, 0.010, 0);
      addBox(ctx, 0.014, 0.228, 0.012, 'vermilion', tx, 0.030, -0.015);
      addBox(ctx, 0.014, 0.228, 0.012, 'vermilion', tx, 0.030, 0.015);
      addBox(ctx, 0.012, 0.012, 0.036, 'vermilion', tx, 0.118, 0);
      addBox(ctx, 0.012, 0.012, 0.036, 'vermilion', tx, 0.180, 0);
      addBox(ctx, 0.014, 0.014, 0.040, 'vermilion', tx, 0.244, 0);
      addSphere(ctx, 0.006, 5, 4, 'torchGold', tx, 0.264, 0);
    }
    // Sweeping bridge roadway deck
    addBox(ctx, 0.224, 0.012, 0.028, 'vermilion', 0, 0.072, 0);
    addBox(ctx, 0.218, 0.005, 0.018, 'windowAmber', 0, 0.082, 0);
    // Graceful catenary suspension cables (main span + approach spans)
    for (const cz of [-0.014, 0.014]) {
      addTorus(ctx, 0.066, 0.0032, 3, 9, 'vermilion', 0, 0.172, cz, 0, 0, Math.PI * 1.16, Math.PI * 0.68);
      addBox(ctx, 0.070, 0.004, 0.004, 'vermilion', -0.084, 0.168, cz, 0, 0, 1.04);
      addBox(ctx, 0.070, 0.004, 0.004, 'vermilion', 0.084, 0.168, cz, 0, 0, -1.04);
    }
  },

  // 12. Christ the Redeemer & Corcovado (BR)
  christ_redeemer(ctx) {
    // Lush Rio emerald Corcovado mountain peak
    addVolcanoCone(ctx, 0.114, 0.038, 0.148, 9, 'emerald', 0, 0, 0);
    // Granite cliff shoulder accent
    addCone(ctx, 0.056, 0.105, 6, 'granite', -0.048, 0, 0.028);
    // Stepped stone summit chapel pedestal
    addBox(ctx, 0.054, 0.036, 0.054, 'travertine', 0, 0.142, 0);
    addBox(ctx, 0.046, 0.010, 0.046, 'windowAmber', 0, 0.146, 0);
    // Iconic Art Deco soapstone statue with wide outstretched arms
    addCyl(ctx, 0.014, 0.022, 0.112, 8, 'marble', 0, 0.178, 0);
    addSphere(ctx, 0.014, 8, 6, 'marble', 0, 0.298, 0);
    // Outstretched horizontal arms (unmistakable cross silhouette!)
    addBox(ctx, 0.132, 0.016, 0.016, 'marble', 0, 0.258, 0);
    addBox(ctx, 0.092, 0.018, 0.020, 'marbleWarm', 0, 0.244, 0);
  },

  // 13. Machu Picchu & Huayna Picchu (PE)
  machu_picchu(ctx) {
    // Stepped emerald-and-stone Inca agricultural terraces
    addCyl(ctx, 0.112, 0.120, 0.026, 10, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.096, 0.102, 0.024, 10, 'granite', 0, 0.026, 0.008);
    addCyl(ctx, 0.080, 0.088, 0.022, 10, 'emeraldLt', 0, 0.050, 0.012);
    // Dramatic soaring Huayna Picchu emerald pinnacle behind the citadel
    addCone(ctx, 0.064, 0.228, 7, 'emerald', -0.030, 0.048, -0.042, 0.08, 0.3, -0.06);
    addCone(ctx, 0.036, 0.138, 6, 'granite', 0.016, 0.048, -0.054);
    // Cluster of classic Inca pale granite gabled stone temples on the saddle
    const huts = [
      [0.016, 0.070, 0.034, 0.036, 0.026, 0.024],
      [-0.032, 0.070, 0.038, 0.032, 0.022, 0.022],
      [0.046, 0.070, 0.006, 0.028, 0.024, 0.030]
    ];
    for (const [hx, hy, hz, w, h, d] of huts) {
      addBox(ctx, w, h, d, 'limestone', hx, hy, hz);
      addPyramid(ctx, Math.max(w, d) * 0.56, 0.016, 'travertine', hx, hy + h, hz);
    }
    // Warm sunlit Intihuatana altar glow
    addBox(ctx, 0.018, 0.014, 0.018, 'windowAmber', 0.008, 0.074, 0.014);
  },

  // 14. Big Ben / Elizabeth Tower (GB)
  big_ben(ctx) {
    // Westminster stone plinth & palace wing
    addBox(ctx, 0.128, 0.020, 0.096, 'travertine', 0, 0, 0);
    addBox(ctx, 0.084, 0.068, 0.052, 'limestone', -0.024, 0.020, 0);
    // Square neo-Gothic clock tower shaft
    addBox(ctx, 0.058, 0.190, 0.058, 'travertine', 0.022, 0.020, 0);
    // Overhanging golden belfry cornice
    addBox(ctx, 0.066, 0.048, 0.066, 'marbleWarm', 0.022, 0.188, 0);
    // 4 glowing golden clock dials (protruding cleanly on all 4 cardinal faces!)
    addCyl(ctx, 0.020, 0.020, 0.006, 10, 'torchGold', 0.022, 0.212, 0.031, HALF_PI, 0, 0);
    addCyl(ctx, 0.020, 0.020, 0.006, 10, 'torchGold', 0.022, 0.212, -0.031, -HALF_PI, 0, 0);
    addCyl(ctx, 0.020, 0.020, 0.006, 10, 'torchGold', 0.053, 0.212, 0, 0, 0, -HALF_PI);
    addCyl(ctx, 0.020, 0.020, 0.006, 10, 'torchGold', -0.009, 0.212, 0, 0, 0, HALF_PI);
    // Steep dark-teal pyramidal spire & golden finial
    addPyramid(ctx, 0.034, 0.095, 'slateRoof', 0.022, 0.236, 0);
    addCyl(ctx, 0.003, 0.004, 0.026, 6, 'gold', 0.022, 0.326, 0);
  },

  // 15. Stonehenge Megalithic Circle (GB)
  stonehenge(ctx) {
    // Salisbury Plain grassy circular earthwork bank
    addCyl(ctx, 0.114, 0.120, 0.016, 12, 'emerald', 0, 0, 0);
    addTorus(ctx, 0.102, 0.007, 4, 12, 'emeraldLt', 0, 0.016, 0, HALF_PI, 0, 0);
    // Outer ring of 8 upright sarsen megaliths + lintel slabs
    const ringR = 0.076;
    const count = 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TWO_PI;
      const sx = Math.cos(a) * ringR;
      const sz = Math.sin(a) * ringR;
      const h = i === 6 ? 0.066 : 0.112; // charming weathered gap on one side
      addBox(ctx, 0.018, h, 0.022, 'granite', sx, 0.014, sz, 0, -a, 0);
      if (i < 5) {
        const aMid = ((i + 0.5) / count) * TWO_PI;
        addBox(ctx, 0.018, 0.016, 0.062, 'graniteLt', Math.cos(aMid) * ringR, 0.124, Math.sin(aMid) * ringR, 0, -aMid, 0);
      }
    }
    // Tall central trilithon horseshoe (unmistakable 1.5x silhouette!)
    const trils = [
      { a: -0.6, h: 0.172 },
      { a: 0.0, h: 0.212 },
      { a: 0.6, h: 0.172 }
    ];
    for (const tr of trils) {
      const rx = Math.cos(tr.a) * 0.036;
      const rz = Math.sin(tr.a) * 0.036;
      const dx = -Math.sin(tr.a) * 0.018;
      const dz = Math.cos(tr.a) * 0.018;
      addBox(ctx, 0.018, tr.h, 0.018, 'basalt', rx - dx, 0.014, rz - dz, 0, -tr.a, 0);
      addBox(ctx, 0.018, tr.h, 0.018, 'basalt', rx + dx, 0.014, rz + dz, 0, -tr.a, 0);
      addBox(ctx, 0.022, 0.022, 0.058, 'granite', rx, 0.014 + tr.h, rz, 0, -tr.a, 0);
    }
    // Warm solstice altar glow in center
    addSphere(ctx, 0.010, 6, 4, 'lanternWarm', 0, 0.024, 0);
  },

  // 16. Parthenon & Acropolis (GR)
  parthenon(ctx) {
    // Rugged limestone Acropolis cliff outcrop
    addCyl(ctx, 0.104, 0.118, 0.072, 10, 'travertine', 0, 0, 0);
    addPoly(ctx, 'icosa', 0.036, 'graniteLt', -0.058, 0.028, 0.028, 1.0, 0.7, 1.0);
    // Stepped Pentelic marble stylobate
    addBox(ctx, 0.146, 0.014, 0.094, 'marbleWarm', 0, 0.070, 0);
    // Perimeter Doric colonnade (front & back rows + side pillars)
    for (const x of [-0.058, -0.029, 0, 0.029, 0.058]) {
      addCyl(ctx, 0.007, 0.0085, 0.094, 6, 'marble', x, 0.084, 0.036);
      addCyl(ctx, 0.007, 0.0085, 0.094, 6, 'marble', x, 0.084, -0.036);
    }
    addCyl(ctx, 0.007, 0.0085, 0.094, 6, 'marble', -0.058, 0.084, 0);
    addCyl(ctx, 0.007, 0.0085, 0.094, 6, 'marble', 0.058, 0.084, 0);
    // Warm glowing inner cella sanctuary
    addBox(ctx, 0.078, 0.068, 0.040, 'windowAmber', 0, 0.086, 0);
    // Entablature & crisp centered triangular classical pediment!
    addBox(ctx, 0.144, 0.018, 0.090, 'marble', 0, 0.178, 0);
    attachMesh(
      ctx,
      'parthenon_pediment',
      () => {
        const g = new THREE.CylinderGeometry(0.052, 0.052, 0.142, 3, 1);
        g.rotateZ(HALF_PI);
        g.scale(1, 0.62, 1);
        return g;
      },
      'marbleWarm',
      0,
      0.212,
      0
    );
  },

  // 17. Santorini Cobalt Domes & Oia Caldera (GR)
  santorini_domes(ctx) {
    // Deep Aegean sea rim + dark volcanic caldera cliff
    addCyl(ctx, 0.114, 0.120, 0.012, 10, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.094, 0.110, 0.088, 9, 'basalt', 0, 0.010, -0.008);
    // Cascading tiers of crisp whitewashed Cycladic cube houses
    addBox(ctx, 0.112, 0.050, 0.064, 'whitewash', -0.012, 0.094, 0.016);
    addBox(ctx, 0.088, 0.062, 0.060, 'whitewash', 0.014, 0.118, -0.014);
    addBox(ctx, 0.060, 0.058, 0.054, 'whitewash', -0.020, 0.144, -0.024);
    // Warm sunlit/candlelit Cycladic windows
    addBox(ctx, 0.022, 0.016, 0.008, 'windowAmber', -0.028, 0.114, 0.047);
    addBox(ctx, 0.024, 0.016, 0.008, 'windowAmber', 0.022, 0.140, 0.017);
    // 3 iconic vivid Aegean cobalt-blue domes!
    addDome(ctx, 0.036, 1.00, 8, 5, 'cobalt', -0.020, 0.200, -0.024);
    addDome(ctx, 0.028, 1.00, 8, 5, 'cobalt', 0.030, 0.178, -0.006);
    addDome(ctx, 0.021, 1.00, 7, 4, 'cobalt', -0.040, 0.142, 0.026);
    // Crisp white Cycladic bell arch beside main dome
    addBox(ctx, 0.018, 0.048, 0.010, 'whitewash', 0.016, 0.180, -0.044);
    addSphere(ctx, 0.006, 5, 4, 'gold', -0.020, 0.240, -0.024);
  },

  // 18. Burj Khalifa (AE)
  burj_khalifa(ctx) {
    // Sleek reflecting lake & waterfront podium
    addCyl(ctx, 0.110, 0.116, 0.012, 10, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.070, 0.078, 0.020, 8, 'marble', 0, 0.010, 0);
    // Spiraling Y-shaped triple-lobed setback megatall spire!
    const wings = [0, TWO_PI / 3, (2 * TWO_PI) / 3];
    const tiers = [
      { h: 0.072, r: 0.031, offset: 0.025, y: 0.028 },
      { h: 0.068, r: 0.024, offset: 0.018, y: 0.098 },
      { h: 0.066, r: 0.018, offset: 0.012, y: 0.164 }
    ];
    for (let ti = 0; ti < tiers.length; ti++) {
      const t = tiers[ti];
      const mat = ti % 2 === 0 ? 'titanium' : 'glassSky';
      addCyl(ctx, t.r * 0.92, t.r, t.h, 6, mat, 0, t.y, 0);
      for (let wi = 0; wi < 3; wi++) {
        const a = wings[wi] + ti * 0.45;
        addCyl(ctx, t.r * 0.56, t.r * 0.62, t.h * (0.82 + wi * 0.08), 5, mat, Math.cos(a) * t.offset, t.y, Math.sin(a) * t.offset);
      }
    }
    // Glowing sky-observation halo + needle pinnacle
    addCyl(ctx, 0.012, 0.016, 0.066, 6, 'glassSky', 0, 0.228, 0);
    addCyl(ctx, 0.017, 0.017, 0.012, 6, 'beaconCyan', 0, 0.254, 0);
    addCone(ctx, 0.006, 0.064, 5, 'titanium', 0, 0.292, 0);
    addSphere(ctx, 0.007, 5, 4, 'beaconCyan', 0, 0.354, 0);
  },

  // 19. Angkor Wat (KH)
  angkor_wat(ctx) {
    // Moat rim & stepped sandstone gallery terrace
    addBox(ctx, 0.194, 0.012, 0.168, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.168, 0.026, 0.144, 'sandstone', 0, 0.010, 0);
    addBox(ctx, 0.128, 0.028, 0.106, 'travertine', 0, 0.036, 0);
    addBox(ctx, 0.084, 0.024, 0.072, 'sandstone', 0, 0.064, 0);
    // Central soaring Khmer lotus-bud prang tower
    addLotusTower(ctx, 0.034, 0.184, 8, 'sandstone', 0, 0.086, 0);
    // 4 flanking lotus-bud sanctuary towers (classic quincunx silhouette!)
    const pos = [[-0.054, -0.034], [0.054, -0.034], [-0.054, 0.034], [0.054, 0.034]];
    for (const [px, pz] of pos) {
      addLotusTower(ctx, 0.022, 0.128, 6, 'travertine', px, 0.062, pz);
    }
    // Warm golden sanctuary portal glow
    addBox(ctx, 0.028, 0.026, 0.012, 'lanternWarm', 0, 0.042, 0.052);
  },

  // 20. Chichén Itzá — Temple of Kukulcán (MX)
  chichen_itza(ctx) {
    // Yucatan emerald clearing plinth
    addCyl(ctx, 0.116, 0.122, 0.012, 12, 'emerald', 0, 0, 0);
    // 7 crisp stepped Maya limestone tiers (reads like 9-tier El Castillo at miniature scale!)
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const w = 0.166 - i * 0.018;
      const y = 0.012 + i * 0.026;
      addBox(ctx, w, 0.026, w, i % 2 === 0 ? 'limestone' : 'travertine', 0, y, 0);
    }
    // 4 grand cardinal stairways climbing every face
    const stairH = 0.194;
    addBox(ctx, 0.028, stairH, 0.018, 'marbleWarm', 0, 0.012, 0.050, -0.34, 0, 0);
    addBox(ctx, 0.028, stairH, 0.018, 'marbleWarm', 0, 0.012, -0.050, 0.34, 0, 0);
    addBox(ctx, 0.018, stairH, 0.028, 'marbleWarm', 0.050, 0.012, 0, 0, 0, 0.34);
    addBox(ctx, 0.018, stairH, 0.028, 'marbleWarm', -0.050, 0.012, 0, 0, 0, -0.34);
    // Summit Temple of Kukulcán with warm recessed doorway
    addBox(ctx, 0.050, 0.044, 0.050, 'limestone', 0, 0.194, 0);
    addBox(ctx, 0.054, 0.010, 0.054, 'travertine', 0, 0.236, 0);
    addBox(ctx, 0.020, 0.024, 0.054, 'lanternWarm', 0, 0.200, 0);
  },

  // 21. Great Wall of China (CN)
  great_wall(ctx) {
    // Sweeping Yanshan emerald mountain ridge base
    addCone(ctx, 0.088, 0.132, 7, 'emerald', -0.026, 0, -0.014);
    addCone(ctx, 0.082, 0.108, 7, 'forestDark', 0.034, 0, 0.020);
    // Zig-zagging stone wall segments climbing the crest
    addBox(ctx, 0.078, 0.058, 0.026, 'graniteLt', -0.042, 0.062, 0.034, 0, 0.55, 0.24);
    addBox(ctx, 0.088, 0.060, 0.026, 'limestone', 0.006, 0.100, -0.004, 0, -0.45, 0.16);
    addBox(ctx, 0.068, 0.054, 0.024, 'graniteLt', 0.048, 0.076, -0.030, 0, 0.35, -0.22);
    // Hero Ming-dynasty square beacon watchtower at upper crest
    addBox(ctx, 0.054, 0.092, 0.054, 'limestone', -0.022, 0.118, -0.016);
    addBox(ctx, 0.062, 0.014, 0.062, 'travertine', -0.022, 0.208, -0.016);
    addPyramid(ctx, 0.032, 0.034, 'slateRoof', -0.022, 0.222, -0.016);
    addBox(ctx, 0.020, 0.020, 0.058, 'lanternWarm', -0.022, 0.162, -0.016);
    // Second lower watchtower on foreground ridge + hillside pines
    addBox(ctx, 0.042, 0.068, 0.042, 'limestone', 0.046, 0.080, 0.030);
    addBox(ctx, 0.048, 0.012, 0.048, 'travertine', 0.046, 0.146, 0.030);
    addBox(ctx, 0.016, 0.016, 0.046, 'lanternWarm', 0.046, 0.112, 0.030);
    addTree(ctx, 'pine', -0.068, 0.014, -0.044, 0.85);
    addTree(ctx, 'pine', 0.064, 0.014, -0.050, 0.80);
  },

  // 22. Temple of Heaven (CN)
  temple_of_heaven(ctx) {
    // 3-tiered circular white marble altar terrace
    addCyl(ctx, 0.112, 0.118, 0.020, 10, 'marble', 0, 0, 0);
    addCyl(ctx, 0.094, 0.098, 0.018, 10, 'marbleWarm', 0, 0.020, 0);
    addCyl(ctx, 0.076, 0.080, 0.018, 10, 'marble', 0, 0.038, 0);
    // Crimson-pillared circular hall with glowing windows
    addCyl(ctx, 0.054, 0.056, 0.066, 10, 'crimson', 0, 0.056, 0);
    addCyl(ctx, 0.057, 0.057, 0.022, 10, 'windowAmber', 0, 0.076, 0);
    // Triple-tiered concentric cobalt-blue conical roofs!
    addCone(ctx, 0.082, 0.046, 10, 'cobalt', 0, 0.118, 0);
    addCyl(ctx, 0.042, 0.044, 0.032, 8, 'crimson', 0, 0.156, 0);
    addCone(ctx, 0.064, 0.042, 10, 'cobalt', 0, 0.184, 0);
    addCyl(ctx, 0.028, 0.030, 0.026, 8, 'crimson', 0, 0.218, 0);
    addCone(ctx, 0.046, 0.044, 10, 'cobalt', 0, 0.240, 0);
    // Gleaming golden finial orb
    addSphere(ctx, 0.013, 6, 5, 'gold', 0, 0.288, 0);
  },

  // 23. Basílica de la Sagrada Família (ES)
  sagrada_familia(ctx) {
    // Stepped stone basilica plinth
    addBox(ctx, 0.158, 0.018, 0.132, 'travertine', 0, 0, 0);
    // Ornate honey-sandstone nave & sculpted nativity portal
    addBox(ctx, 0.116, 0.086, 0.088, 'sandstone', 0, 0.018, 0);
    addBox(ctx, 0.068, 0.056, 0.094, 'windowAmber', 0, 0.030, 0);
    // 4 soaring parabolic modernist Nativity/Passion spires
    const spires = [
      [-0.044, 0.032, 0.190],
      [-0.016, 0.036, 0.214],
      [0.016, 0.036, 0.214],
      [0.044, 0.032, 0.190],
      [-0.034, -0.030, 0.175],
      [0.034, -0.030, 0.175]
    ];
    for (const [sx, sz, sh] of spires) {
      addCone(ctx, 0.014, sh, 7, 'travertine', sx, 0.072, sz);
      addSphere(ctx, 0.007, 6, 4, 'gold', sx, 0.072 + sh, sz);
    }
    // Towering central Tower of Jesus Christ + luminous golden star finial
    addCone(ctx, 0.024, 0.256, 8, 'sandstone', 0, 0.078, -0.006);
    addPoly(ctx, 'octa', 0.013, 'torchGold', 0, 0.342, -0.006);
  },

  // 24. The Alhambra & Moorish Citadel (ES / MA)
  alhambra(ctx) {
    // Terracotta hilltop walls + cypress gardens
    addBox(ctx, 0.172, 0.038, 0.142, 'terracotta', 0, 0, 0);
    // Tall square Torre de la Vela fortress keep (left)
    addBox(ctx, 0.056, 0.198, 0.056, 'terracotta', -0.046, 0.036, -0.018);
    addBox(ctx, 0.062, 0.016, 0.062, 'terracottaDk', -0.046, 0.232, -0.018);
    addBox(ctx, 0.020, 0.030, 0.060, 'windowAmber', -0.046, 0.162, -0.018);
    // Nasrid Courtyard of the Myrtles pavilion (right)
    addBox(ctx, 0.084, 0.092, 0.074, 'marbleWarm', 0.030, 0.036, -0.020);
    addPyramid(ctx, 0.052, 0.040, 'terracottaDk', 0.030, 0.128, -0.020);
    addBox(ctx, 0.042, 0.026, 0.012, 'windowAmber', 0.030, 0.054, 0.016);
    // Turquoise reflecting pool in foreground courtyard
    addBox(ctx, 0.066, 0.008, 0.032, 'turquoise', 0.024, 0.036, 0.040);
    // Graceful dark-green Generalife cypresses
    addTree(ctx, 'cypress', -0.064, 0.038, 0.044, 0.95);
    addTree(ctx, 'cypress', 0.070, 0.038, 0.040, 0.95);
  },

  // 25. Hagia Sophia (TR)
  hagia_sophia(ctx) {
    // Marble stepped courtyard base
    addBox(ctx, 0.174, 0.016, 0.156, 'limestone', 0, 0, 0);
    // Grand rose-ochre basilica nave & cascading half-domes
    addBox(ctx, 0.114, 0.092, 0.108, 'roseStone', 0, 0.016, 0);
    addDome(ctx, 0.038, 0.82, 6, 4, 'slateRoof', 0, 0.104, 0.038);
    addDome(ctx, 0.038, 0.82, 6, 4, 'slateRoof', 0, 0.104, -0.038);
    // Massive iconic central ribbed pendentive dome + glowing clerestory drum
    addCyl(ctx, 0.050, 0.052, 0.028, 8, 'marbleWarm', 0, 0.106, 0);
    addCyl(ctx, 0.053, 0.053, 0.012, 8, 'windowAmber', 0, 0.112, 0);
    addDome(ctx, 0.052, 0.92, 8, 4, 'slateRoof', 0, 0.132, 0);
    addCyl(ctx, 0.0025, 0.004, 0.026, 5, 'gold', 0, 0.180, 0);
    // 4 slender Ottoman pointed pencil minarets at the corners
    const corners = [[-0.070, -0.062], [0.070, -0.062], [-0.070, 0.062], [0.070, 0.062]];
    for (const [mx, mz] of corners) {
      addCyl(ctx, 0.0075, 0.010, 0.184, 5, 'marbleWarm', mx, 0.016, mz);
      addCyl(ctx, 0.0115, 0.0115, 0.008, 5, 'lanternWarm', mx, 0.152, mz);
      addCone(ctx, 0.0085, 0.058, 5, 'slateRoof', mx, 0.200, mz);
    }
  },

  // 26. Petra Treasury / Al-Khazneh (JO)
  petra_treasury(ctx) {
    // Rose-red Siq canyon floor
    addCyl(ctx, 0.112, 0.118, 0.014, 10, 'sandstone', 0, 0, 0);
    // Towering carved rose-sandstone cliff wall backdrop
    addBox(ctx, 0.168, 0.252, 0.076, 'roseStone', 0, 0.012, -0.032);
    addPoly(ctx, 'icosa', 0.054, 'terracotta', -0.068, 0.238, -0.030, 1.0, 0.85, 0.75);
    addPoly(ctx, 'icosa', 0.052, 'terracotta', 0.068, 0.232, -0.030, 1.0, 0.85, 0.75);
    // Carved lower classical portico (4 Corinthian columns + triangular pediment)
    for (const cx of [-0.044, -0.016, 0.016, 0.044]) {
      addCyl(ctx, 0.006, 0.007, 0.092, 6, 'sandstone', cx, 0.016, 0.016);
    }
    addBox(ctx, 0.112, 0.014, 0.022, 'roseStone', 0, 0.106, 0.014);
    addPyramid(ctx, 0.042, 0.026, 'sandstone', 0, 0.120, 0.014);
    // Upper iconic circular tholos urn flanked by broken pediments
    addCyl(ctx, 0.020, 0.022, 0.064, 8, 'sandstone', 0, 0.132, 0.014);
    addCone(ctx, 0.022, 0.034, 8, 'roseStone', 0, 0.196, 0.014);
    addBox(ctx, 0.026, 0.064, 0.018, 'roseStone', -0.042, 0.132, 0.014);
    addBox(ctx, 0.026, 0.064, 0.018, 'roseStone', 0.042, 0.132, 0.014);
    // Candlelit dark treasury portal
    addBox(ctx, 0.024, 0.052, 0.012, 'lanternWarm', 0, 0.016, 0.010);
  },

  // 27. Saint Basil's Cathedral (RU)
  st_basils(ctx) {
    // Red Square raised white-stone & crimson brick podium
    addBox(ctx, 0.158, 0.026, 0.158, 'brick', 0, 0, 0);
    addBox(ctx, 0.128, 0.048, 0.128, 'marbleWarm', 0, 0.026, 0);
    // Central crimson octagonal tent spire + golden dome finial
    addCyl(ctx, 0.024, 0.030, 0.088, 6, 'crimson', 0, 0.074, 0);
    addCone(ctx, 0.028, 0.108, 6, 'crimson', 0, 0.162, 0);
    addOnionDome(ctx, 0.017, 0.046, 5, 'gold', 0, 0.264, 0);
    // Vibrant bouquet of 5 colorful patterned onion domes!
    const chapels = [
      { x: 0, z: 0.050, h: 0.110, r: 0.024, mat: 'cobalt' },
      { x: 0.048, z: 0.012, h: 0.118, r: 0.023, mat: 'emerald' },
      { x: -0.048, z: 0.012, h: 0.118, r: 0.023, mat: 'vermilion' },
      { x: 0.035, z: -0.042, h: 0.104, r: 0.021, mat: 'turquoise' },
      { x: -0.035, z: -0.042, h: 0.104, r: 0.021, mat: 'gold' }
    ];
    for (const c of chapels) {
      addCyl(ctx, 0.014, 0.018, c.h, 4, 'marble', c.x, 0.048, c.z);
      addOnionDome(ctx, c.r, c.r * 2.2, 5, c.mat, c.x, 0.048 + c.h - 0.004, c.z);
    }
    // Warm arched cathedral windows
    addBox(ctx, 0.026, 0.026, 0.012, 'windowAmber', 0, 0.042, 0.064);
    addBox(ctx, 0.012, 0.026, 0.026, 'windowAmber', 0.064, 0.042, 0);
  },

  // 28. Neuschwanstein Castle (DE)
  neuschwanstein(ctx) {
    // Dramatic Bavarian Alpine rock crag
    addVolcanoCone(ctx, 0.114, 0.068, 0.064, 8, 'granite', 0, 0, 0);
    addTree(ctx, 'pine', -0.072, 0.018, 0.046, 0.9);
    addTree(ctx, 'pine', 0.070, 0.016, 0.042, 0.85);
    // White-limestone Romanesque palace wings
    addBox(ctx, 0.128, 0.076, 0.058, 'whitewash', -0.008, 0.058, 0);
    addPyramid(ctx, 0.062, 0.042, 'slateBlue', -0.008, 0.134, 0);
    // Glowing golden palace window rows
    addBox(ctx, 0.082, 0.018, 0.062, 'windowAmber', -0.008, 0.092, 0);
    // Iconic tall fairy-tale cylindrical watchtower + conical blue-slate roof
    addCyl(ctx, 0.020, 0.022, 0.168, 8, 'whitewash', -0.052, 0.058, -0.012);
    addCone(ctx, 0.026, 0.088, 8, 'slateBlue', -0.052, 0.226, -0.012);
    // Second fairy-tale turret on right & square gatehouse tower
    addCyl(ctx, 0.017, 0.019, 0.142, 8, 'whitewash', 0.048, 0.058, 0.012);
    addCone(ctx, 0.023, 0.074, 8, 'slateBlue', 0.048, 0.200, 0.012);
    addBox(ctx, 0.036, 0.084, 0.038, 'brick', 0.056, 0.054, -0.018);
  },

  // 29. Brandenburg Gate (DE)
  brandenburg_gate(ctx) {
    // Sandstone Pariser Platz podium
    addBox(ctx, 0.208, 0.018, 0.098, 'limestone', 0, 0, 0);
    // 6 monumental Doric columns supporting classical entablature
    for (const cx of [-0.072, -0.043, -0.015, 0.015, 0.043, 0.072]) {
      addCyl(ctx, 0.008, 0.0095, 0.132, 6, 'travertine', cx, 0.018, 0.017);
      addCyl(ctx, 0.008, 0.0095, 0.132, 6, 'travertine', cx, 0.018, -0.017);
    }
    // Flanking classical wing pavilions
    addBox(ctx, 0.030, 0.090, 0.060, 'travertine', -0.094, 0.018, 0);
    addBox(ctx, 0.030, 0.090, 0.060, 'travertine', 0.094, 0.018, 0);
    // Wide entablature & stepped attic pedestal
    addBox(ctx, 0.176, 0.028, 0.060, 'travertine', 0, 0.150, 0);
    addBox(ctx, 0.090, 0.028, 0.046, 'limestone', 0, 0.178, 0);
    // Iconic bronze/verdigris Quadriga chariot silhouette atop the attic!
    addBox(ctx, 0.056, 0.028, 0.022, 'verdigris', 0, 0.206, 0);
    addSphere(ctx, 0.012, 6, 4, 'gold', 0, 0.240, 0);
    // Warm nocturnal uplight bar across the archway passages
    addBox(ctx, 0.142, 0.010, 0.038, 'windowAmber', 0, 0.144, 0);
  },

  // 30. The Matterhorn (CH)
  matterhorn(ctx) {
    // Alpine emerald Zermatt valley floor + pine trees
    addCyl(ctx, 0.114, 0.120, 0.014, 10, 'emerald', 0, 0, 0);
    addTree(ctx, 'snowPine', -0.072, 0.012, 0.056, 0.85);
    addTree(ctx, 'snowPine', 0.068, 0.012, 0.060, 0.85);
    // Razor-edged 4-faced dark granite pyramid horn with signature hook tilt!
    addCone(ctx, 0.098, 0.258, 4, 'granite', 0, 0.012, -0.008, 0, 0.35, -0.09);
    // Crisp white snow ridge faces clinging to the horn
    addCone(ctx, 0.070, 0.194, 4, 'snow', 0.008, 0.078, -0.004, 0.03, 0.35, -0.10);
    // Secondary shoulder arête & Zermatt glowing chalet at base
    addCone(ctx, 0.056, 0.132, 4, 'basalt', -0.054, 0.012, 0.012, 0, 0.8, 0.12);
    addBox(ctx, 0.026, 0.018, 0.022, 'woodWarm', 0.022, 0.014, 0.072);
    addBox(ctx, 0.014, 0.010, 0.024, 'windowAmber', 0.022, 0.018, 0.072);
    addPyramid(ctx, 0.018, 0.014, 'snow', 0.022, 0.032, 0.072);
  },

  // 31. Rapa Nui Moai Statues (CL)
  moai_statues(ctx) {
    // Coastal green volcanic turf & dark stone ahu ceremonial platform
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'olive', 0, 0, 0);
    addBox(ctx, 0.184, 0.030, 0.072, 'basalt', 0, 0.014, -0.008);
    // Proud trio of sculpted volcanic-tuff Moai monolith figures!
    const moaiSpecs = [
      { x: -0.056, h: 0.156, s: 0.86, pukao: false },
      { x: 0.0,    h: 0.196, s: 1.04, pukao: true },
      { x: 0.056,  h: 0.164, s: 0.90, pukao: false }
    ];
    for (const m of moaiSpecs) {
      // Torso & sloped monolith neck
      addBox(ctx, 0.038 * m.s, m.h * 0.44, 0.032 * m.s, 'granite', m.x, 0.044, -0.008);
      // Elongated sculpted head slightly tilted back
      addBox(ctx, 0.032 * m.s, m.h * 0.56, 0.034 * m.s, 'graniteLt', m.x, 0.044 + m.h * 0.42, -0.006, -0.06, 0, 0);
      // Heavy overhanging brow ridge
      addBox(ctx, 0.034 * m.s, 0.012 * m.s, 0.014 * m.s, 'granite', m.x, 0.044 + m.h * 0.84, 0.012 * m.s);
      // Signature elongated Moai nose bridge
      addBox(ctx, 0.009 * m.s, 0.034 * m.s, 0.014 * m.s, 'graniteLt', m.x, 0.044 + m.h * 0.58, 0.014 * m.s, 0.16, 0, 0);
      // Red volcanic scoria pukao topknot on central hero Moai
      if (m.pukao) {
        addCyl(ctx, 0.018, 0.020, 0.024, 8, 'terracotta', m.x, 0.044 + m.h * 0.98, -0.006);
      }
    }
    // Warm ceremonial firelight on the ahu apron
    addSphere(ctx, 0.008, 6, 5, 'lanternWarm', 0, 0.024, 0.054);
  },

  // 32. Petronas Twin Towers (MY)
  petronas_towers(ctx) {
    // KLCC park & reflecting pool podium
    addCyl(ctx, 0.110, 0.116, 0.014, 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.152, 0.026, 0.084, 'glassSky', 0, 0.012, 0);
    // Twin faceted 8-point silver-titanium setback towers
    for (const tx of [-0.040, 0.040]) {
      addCyl(ctx, 0.025, 0.029, 0.154, 6, 'titanium', tx, 0.036, 0);
      addCyl(ctx, 0.027, 0.027, 0.012, 6, 'beaconCyan', tx, 0.086, 0);
      addCyl(ctx, 0.027, 0.027, 0.012, 6, 'windowAmber', tx, 0.146, 0);
      addCyl(ctx, 0.019, 0.023, 0.058, 6, 'glassSky', tx, 0.190, 0);
      addCyl(ctx, 0.013, 0.017, 0.038, 6, 'titanium', tx, 0.248, 0);
      // Tapered pinnacle spire
      addCone(ctx, 0.008, 0.058, 6, 'titanium', tx, 0.286, 0);
      addSphere(ctx, 0.006, 5, 4, 'beaconCyan', tx, 0.344, 0);
    }
    // Unmistakable elevated double-decker skybridge & V-legs!
    addBox(ctx, 0.064, 0.014, 0.016, 'titanium', 0, 0.142, 0);
    addBox(ctx, 0.052, 0.008, 0.018, 'beaconCyan', 0, 0.145, 0);
    addBox(ctx, 0.040, 0.005, 0.006, 'steel', -0.020, 0.124, 0, 0, 0, 0.72);
    addBox(ctx, 0.040, 0.005, 0.006, 'steel', 0.020, 0.124, 0, 0, 0, -0.72);
  },

  // 33. Korean Joseon Palace — Gyeongbokgung (KR)
  korean_palace(ctx) {
    // Double-tiered pale granite woldae stone terrace + carved balustrades
    addBox(ctx, 0.172, 0.022, 0.132, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.144, 0.022, 0.106, 'limestone', 0, 0.022, 0);
    // Front granite stair ramp + stone corner lanterns
    addBox(ctx, 0.034, 0.038, 0.026, 'marbleWarm', 0, 0.002, 0.064, -0.35, 0, 0);
    addCyl(ctx, 0.006, 0.008, 0.026, 6, 'graniteLt', -0.064, 0.022, 0.056);
    addCyl(ctx, 0.006, 0.008, 0.026, 6, 'graniteLt', 0.064, 0.022, 0.056);
    // Vermilion timber colonnade hall + jade-green dancheong eaves
    addBox(ctx, 0.114, 0.066, 0.076, 'vermilion', 0, 0.044, 0);
    addBox(ctx, 0.088, 0.032, 0.080, 'windowAmber', 0, 0.058, 0);
    addBox(ctx, 0.124, 0.010, 0.086, 'verdigris', 0, 0.106, 0);
    // Sweeping lower charcoal hipped roof
    addPyramid(ctx, 0.086, 0.050, 'slateRoof', 0, 0.112, 0);
    // Upper Geunjeongjeon royal pavilion story + sweeping gable roof
    addBox(ctx, 0.078, 0.044, 0.052, 'vermilion', 0, 0.148, 0);
    addBox(ctx, 0.058, 0.022, 0.056, 'windowAmber', 0, 0.158, 0);
    addBox(ctx, 0.086, 0.008, 0.060, 'verdigris', 0, 0.188, 0);
    addPyramid(ctx, 0.066, 0.056, 'slateRoof', 0, 0.192, 0);
    // Royal ridge ornament + flanking pine tree
    addBox(ctx, 0.064, 0.008, 0.010, 'gold', 0, 0.246, 0);
    addTree(ctx, 'pine', -0.076, 0.022, -0.046, 0.80);
  },

  // 34. CN Tower (CA)
  cn_tower(ctx) {
    // Waterfront plaza base
    addCyl(ctx, 0.096, 0.104, 0.014, 12, 'graniteLt', 0, 0, 0);
    // Tapered 3-fin hexagonal concrete main shaft
    addCyl(ctx, 0.014, 0.034, 0.228, 6, 'marble', 0, 0.014, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i * TWO_PI) / 3;
      addBox(ctx, 0.012, 0.155, 0.030, 'limestone', Math.cos(a) * 0.020, 0.014, Math.sin(a) * 0.020, 0, -a, 0);
    }
    // Iconic bulbous circular SkyPod observation donut!
    addCyl(ctx, 0.044, 0.022, 0.018, 12, 'marble', 0, 0.208, 0);
    addCyl(ctx, 0.048, 0.048, 0.016, 12, 'beaconCyan', 0, 0.226, 0);
    addCyl(ctx, 0.020, 0.044, 0.016, 12, 'marble', 0, 0.242, 0);
    // Upper Space Deck pod & slender needle antenna
    addCyl(ctx, 0.018, 0.018, 0.014, 10, 'windowAmber', 0, 0.278, 0);
    addCone(ctx, 0.007, 0.088, 6, 'titanium', 0, 0.272, 0);
    addSphere(ctx, 0.007, 6, 5, 'torchGold', 0, 0.358, 0);
  },

  // 35. Mount Kilimanjaro (TZ)
  kilimanjaro(ctx) {
    // Golden East African acacia savanna plain
    addCyl(ctx, 0.118, 0.124, 0.012, 12, 'savannaGrass', 0, 0, 0);
    // Sweeping broad volcanic Kibo massif dome
    addVolcanoCone(ctx, 0.114, 0.044, 0.232, 12, 'adobe', 0, 0.010, -0.006);
    // Secondary jagged Mawenzi shoulder peak
    addCone(ctx, 0.046, 0.132, 6, 'basalt', 0.056, 0.010, -0.022);
    // Glittering flat-rimmed Uhuru glacial summit ice cap cleanly draping summit!
    addVolcanoCone(ctx, 0.074, 0.047, 0.082, 12, 'snow', 0, 0.164, -0.006);
    addCyl(ctx, 0.044, 0.046, 0.012, 12, 'iceBlue', 0, 0.244, -0.006);
    // Iconic flat-topped umbrella acacia trees on the savanna foreground!
    addTree(ctx, 'acacia', -0.058, 0.012, 0.064, 0.95);
    addTree(ctx, 'acacia', 0.054, 0.012, 0.068, 0.80);
    // Subtle warm safari camp lantern
    addSphere(ctx, 0.006, 6, 4, 'lanternWarm', 0.010, 0.020, 0.084);
  },

  // 36. Marina Bay Sands & Gardens Waterfront (SG)
  marina_bay_sands(ctx) {
    // Shimmering Marina Bay water rim + waterfront promenade
    addCyl(ctx, 0.114, 0.120, 0.012, 12, 'oceanDeep', 0, 0, 0);
    addBox(ctx, 0.184, 0.018, 0.106, 'graniteLt', 0, 0.010, 0);
    // 3 sleek subtly canted glass-and-titanium hotel towers in a row
    for (const tx of [-0.052, 0, 0.052]) {
      addBox(ctx, 0.030, 0.196, 0.040, 'glassSky', tx, 0.026, -0.012, 0.05, 0, 0);
      addBox(ctx, 0.032, 0.012, 0.042, 'windowAmber', tx, 0.106, -0.012, 0.05, 0, 0);
      addBox(ctx, 0.032, 0.012, 0.042, 'beaconCyan', tx, 0.164, -0.012, 0.05, 0, 0);
    }
    // Iconic overhanging curved boat-shaped SkyPark deck crowning all 3 towers!
    addBox(ctx, 0.186, 0.016, 0.048, 'titanium', 0.002, 0.222, -0.006);
    addCone(ctx, 0.024, 0.034, 6, 'titanium', 0.095, 0.230, -0.006, 0, 0, -HALF_PI);
    addBox(ctx, 0.156, 0.008, 0.022, 'turquoise', 0.002, 0.236, -0.006); // Infinity Pool!
    // Pair of glowing futuristic Gardens by the Bay Supertrees on the promenade!
    for (const [sx, sz, sh] of [[-0.062, 0.046, 0.095], [0.058, 0.050, 0.080]]) {
      addCyl(ctx, 0.006, 0.010, sh, 6, 'emerald', sx, 0.026, sz);
      addCyl(ctx, 0.022, 0.008, 0.018, 6, 'violetBloom', sx, 0.026 + sh - 0.004, sz);
      addCyl(ctx, 0.024, 0.024, 0.006, 6, 'beaconCyan', sx, 0.026 + sh + 0.012, sz);
    }
  },

  // 37. Victoria / Iguazú / Niagara Falls (ZM / ZW / AR / BR / CA)
  victoria_iguazu_falls(ctx) {
    // Turquoise plunge pool canyon basin
    addCyl(ctx, 0.118, 0.124, 0.018, 12, 'turquoise', 0, 0, 0);
    // Stepped horseshoe basalt & rainforest escarpment cliff
    addBox(ctx, 0.172, 0.194, 0.070, 'basalt', 0, 0.016, -0.040);
    addBox(ctx, 0.056, 0.186, 0.090, 'basalt', -0.072, 0.016, 0.006);
    addBox(ctx, 0.056, 0.186, 0.090, 'basalt', 0.072, 0.016, 0.006);
    // Lush emerald spray-rainforest plateau & upper river
    addBox(ctx, 0.176, 0.024, 0.074, 'emerald', 0, 0.210, -0.040);
    addBox(ctx, 0.096, 0.010, 0.066, 'turquoise', 0, 0.228, -0.036);
    addTree(ctx, 'tropical', -0.070, 0.202, 0.012, 0.95);
    addTree(ctx, 'tropical', 0.070, 0.202, 0.012, 0.95);
    // Dramatic cascading cyan & white-foam waterfall curtains!
    for (const wx of [-0.036, 0, 0.036]) {
      addBox(ctx, 0.028, 0.212, 0.014, 'waterFoam', wx, 0.018, 0.002);
      addBox(ctx, 0.018, 0.210, 0.018, 'turquoise', wx, 0.018, 0.004);
    }
    // Luminous spray mist puffs at the plunge base
    addPoly(ctx, 'icosa', 0.024, 'waterFoam', -0.028, 0.026, 0.034, 1.3, 0.65, 1.0);
    addPoly(ctx, 'icosa', 0.026, 'waterFoam', 0.024, 0.028, 0.036, 1.3, 0.65, 1.0);
    addSphere(ctx, 0.010, 6, 4, 'beaconCyan', 0, 0.028, 0.048);
  },

  // 38. Table Mountain (ZA)
  table_mountain(ctx) {
    // Cape Atlantic bay & fynbos foothill rim
    addCyl(ctx, 0.118, 0.124, 0.014, 12, 'oceanDeep', 0, 0, 0);
    addCyl(ctx, 0.106, 0.116, 0.026, 10, 'olive', 0, 0.012, 0);
    // Unmistakable sheer-walled flat-topped sandstone plateau massif!
    addBox(ctx, 0.156, 0.168, 0.078, 'travertine', 0, 0.036, -0.006);
    addBox(ctx, 0.160, 0.016, 0.082, 'sandstone', 0, 0.200, -0.006);
    // Flanking Devil's Peak (left) & Lion's Head (right)
    addCone(ctx, 0.042, 0.132, 6, 'granite', -0.082, 0.028, 0.012);
    addCone(ctx, 0.034, 0.108, 6, 'graniteLt', 0.082, 0.028, 0.022);
    // Iconic billowing white "tablecloth" cloud draped across the summit!
    addPoly(ctx, 'icosa', 0.034, 'snow', -0.036, 0.222, -0.002, 1.4, 0.42, 1.1);
    addPoly(ctx, 'icosa', 0.038, 'snow', 0.016, 0.226, 0.004, 1.5, 0.45, 1.1);
    addPoly(ctx, 'icosa', 0.028, 'snow', 0.058, 0.214, 0.014, 1.2, 0.40, 0.9);
    // Warm Cape Town waterfront glow at the base
    addBox(ctx, 0.044, 0.014, 0.016, 'windowAmber', 0, 0.036, 0.068);
  },

  // --- BONUS BESPOKE ICONS (39–50) FOR SHOWSTOPPER COVERAGE IN countries.json ---

  // 39. Tower Bridge & Tower of London (GB)
  tower_bridge(ctx) {
    addCyl(ctx, 0.118, 0.124, 0.012, 12, 'oceanDeep', 0, 0, 0);
    // Twin Victorian Gothic cream-limestone bridge towers
    for (const tx of [-0.056, 0.056]) {
      addBox(ctx, 0.034, 0.026, 0.052, 'granite', tx, 0.010, 0);
      addBox(ctx, 0.034, 0.168, 0.036, 'limestone', tx, 0.034, 0);
      addBox(ctx, 0.036, 0.018, 0.038, 'windowAmber', tx, 0.124, 0);
      addPyramid(ctx, 0.024, 0.068, 'slateBlue', tx, 0.202, 0);
    }
    // High-level twin horizontal walkways
    addBox(ctx, 0.112, 0.016, 0.024, 'steel', 0, 0.172, 0);
    // Blue-accented roadway & raised twin bascule leaves!
    addBox(ctx, 0.228, 0.012, 0.028, 'cobalt', 0, 0.064, 0);
    addBox(ctx, 0.066, 0.006, 0.006, 'cobalt', -0.090, 0.128, 0.014, 0, 0, 0.78);
    addBox(ctx, 0.066, 0.006, 0.006, 'cobalt', 0.090, 0.128, 0.014, 0, 0, -0.78);
  },

  // 40. Florence Duomo — Santa Maria del Fiore (IT)
  florence_duomo(ctx) {
    addBox(ctx, 0.184, 0.016, 0.132, 'limestone', 0, 0, 0);
    // White-and-sage-marble cathedral nave & octagonal drum
    addBox(ctx, 0.132, 0.088, 0.088, 'marble', -0.014, 0.016, 0);
    addCyl(ctx, 0.054, 0.056, 0.054, 8, 'marbleWarm', 0.016, 0.092, 0);
    addCyl(ctx, 0.058, 0.058, 0.014, 8, 'windowAmber', 0.016, 0.114, 0);
    // Brunelleschi's iconic 8-sided terracotta ribbed cupola!
    addCone(ctx, 0.056, 0.102, 8, 'terracotta', 0.016, 0.144, 0);
    // White marble lantern & golden orb
    addCyl(ctx, 0.012, 0.015, 0.044, 8, 'marble', 0.016, 0.240, 0);
    addSphere(ctx, 0.009, 6, 5, 'gold', 0.016, 0.288, 0);
    // Giotto's slender square campanile beside the facade
    addBox(ctx, 0.028, 0.228, 0.028, 'marble', -0.066, 0.016, 0.036);
    addBox(ctx, 0.030, 0.024, 0.030, 'windowAmber', -0.066, 0.204, 0.036);
  },

  // 41. Venice Piazza San Marco & Campanile (IT)
  venice_campanile(ctx) {
    addCyl(ctx, 0.114, 0.120, 0.012, 10, 'turquoise', 0, 0, 0);
    addBox(ctx, 0.152, 0.016, 0.132, 'marbleWarm', 0, 0.010, -0.006);
    // St. Mark's Basilica gilded domes
    addBox(ctx, 0.094, 0.068, 0.068, 'marble', 0.024, 0.026, -0.024);
    addDome(ctx, 0.025, 1.15, 7, 4, 'gold', 0.024, 0.094, -0.024);
    addDome(ctx, 0.017, 1.15, 6, 4, 'verdigris', -0.004, 0.094, -0.024);
    addDome(ctx, 0.017, 1.15, 6, 4, 'verdigris', 0.052, 0.094, -0.024);
    // Soaring terracotta-brick Campanile bell tower!
    addBox(ctx, 0.036, 0.194, 0.036, 'brick', -0.044, 0.026, 0.018);
    addBox(ctx, 0.038, 0.034, 0.038, 'marble', -0.044, 0.218, 0.018);
    addBox(ctx, 0.040, 0.020, 0.040, 'windowAmber', -0.044, 0.224, 0.018);
    addPyramid(ctx, 0.024, 0.078, 'terracotta', -0.044, 0.252, 0.018);
    addSphere(ctx, 0.007, 5, 4, 'gold', -0.044, 0.332, 0.018);
    // Miniature white arched Rialto bridge across the canal foreground
    addTorus(ctx, 0.028, 0.007, 4, 8, 'marble', 0.022, 0.012, 0.066, 0, 0, 0, Math.PI);
  },

  // 42. Mont-Saint-Michel Tidal Abbey (FR)
  mont_saint_michel(ctx) {
    // Turquoise Normandy tide rim & granite cone island
    addCyl(ctx, 0.118, 0.124, 0.012, 14, 'turquoise', 0, 0, 0);
    addCyl(ctx, 0.092, 0.104, 0.036, 12, 'granite', 0, 0.010, 0);
    // Concentric medieval rampart & village terrace tiers
    addCyl(ctx, 0.072, 0.084, 0.048, 10, 'limestone', 0, 0.046, 0);
    addCyl(ctx, 0.052, 0.062, 0.052, 10, 'travertine', 0, 0.094, 0);
    addCyl(ctx, 0.055, 0.055, 0.012, 10, 'windowAmber', 0, 0.068, 0);
    // Summit Gothic Benedictine abbey church & soaring spire needle
    addBox(ctx, 0.068, 0.058, 0.044, 'limestone', 0, 0.144, 0);
    addPyramid(ctx, 0.036, 0.036, 'slateRoof', 0, 0.202, 0);
    addCone(ctx, 0.014, 0.108, 8, 'slateBlue', 0, 0.214, 0);
    addSphere(ctx, 0.007, 6, 5, 'gold', 0, 0.324, 0);
  },

  // 43. Uluru / Ayers Rock (AU)
  uluru_rock(ctx) {
    // Red Outback desert sand base
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'sandstone', 0, 0, 0);
    // Furrowed elongated crimson-ochre sandstone monolith (1.5x vertical drama!)
    const core = addCyl(ctx, 0.084, 0.100, 0.194, 12, 'roseStone', 0, 0.012, 0);
    core.scale.set(1.16, 1, 0.72);
    const crown = addCyl(ctx, 0.070, 0.084, 0.044, 12, 'terracotta', 0, 0.204, 0);
    crown.scale.set(1.14, 1, 0.68);
    // Sculpted flanking sandstone ribs
    addBox(ctx, 0.022, 0.184, 0.018, 'terracottaDk', -0.048, 0.014, 0.056, -0.18, 0.2, 0);
    addBox(ctx, 0.022, 0.184, 0.018, 'terracottaDk', 0.034, 0.014, 0.058, -0.18, -0.15, 0);
    addTree(ctx, 'acacia', -0.068, 0.014, 0.072, 0.78);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', 0.064, 0.022, 0.070);
  },

  // 44. Dutch Windmill — Kinderdijk (NL)
  dutch_windmill(ctx) {
    // Green polder meadow & blue canal strip
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'emerald', 0, 0, 0);
    addBox(ctx, 0.186, 0.008, 0.036, 'turquoise', 0, 0.010, 0.068);
    // Octagonal thatched timber windmill tower
    addCyl(ctx, 0.034, 0.064, 0.184, 8, 'woodWarm', 0, 0.014, -0.010);
    addDome(ctx, 0.036, 1.15, 8, 5, 'slateRoof', 0, 0.194, -0.010);
    addBox(ctx, 0.018, 0.022, 0.014, 'windowAmber', 0, 0.078, 0.044);
    // Iconic 4 big diagonal wooden lattice windmill sails!
    const sailHub = new THREE.Group();
    sailHub.position.set(0, 0.200, 0.028);
    sailHub.rotation.z = 0.42;
    const subCtx = { ...ctx, group: sailHub };
    addCyl(subCtx, 0.009, 0.009, 0.020, 6, 'ironDark', 0, 0, -0.006, HALF_PI, 0, 0);
    addBox(subCtx, 0.214, 0.014, 0.006, 'whitewash', 0, -0.007, 0.006);
    addBox(subCtx, 0.014, 0.214, 0.006, 'whitewash', 0, -0.107, 0.006);
    addBox(subCtx, 0.218, 0.006, 0.008, 'woodDark', 0, -0.003, 0.008);
    addBox(subCtx, 0.006, 0.218, 0.008, 'woodDark', 0, -0.109, 0.008);
    ctx.group.add(sailHub);
  },

  // 45. Borobudur Temple (ID)
  borobudur(ctx) {
    // Lush Javanese emerald base
    addCyl(ctx, 0.114, 0.120, 0.012, 10, 'emerald', 0, 0, 0);
    // 4 stepped square volcanic-andesite mandala galleries
    addBox(ctx, 0.168, 0.034, 0.168, 'basalt', 0, 0.012, 0);
    addBox(ctx, 0.134, 0.032, 0.134, 'granite', 0, 0.046, 0);
    addBox(ctx, 0.100, 0.030, 0.100, 'basalt', 0, 0.078, 0);
    // Circular upper Nirvana terraces ringed by tiny bell stupas
    addCyl(ctx, 0.066, 0.070, 0.022, 10, 'granite', 0, 0.108, 0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TWO_PI;
      addCone(ctx, 0.012, 0.038, 6, 'graniteLt', Math.cos(a) * 0.050, 0.128, Math.sin(a) * 0.050);
    }
    // Grand central summit bell stupa + warm golden aura
    addStupaBell(ctx, 0.032, 0.124, 8, 'basalt', 0, 0.128, 0);
    addCyl(ctx, 0.022, 0.022, 0.008, 8, 'lanternWarm', 0, 0.132, 0);
  },

  // 46. Shwedagon Pagoda (MM)
  shwedagon_pagoda(ctx) {
    // Singuttara Hill marble terrace
    addCyl(ctx, 0.110, 0.116, 0.022, 10, 'marbleWarm', 0, 0, 0);
    addCyl(ctx, 0.086, 0.092, 0.024, 10, 'gold', 0, 0.022, 0);
    // Iconic gleaming gilded bell-shaped golden stupa!
    addStupaBell(ctx, 0.062, 0.254, 10, 'gold', 0, 0.044, 0);
    addSphere(ctx, 0.011, 6, 4, 'torchGold', 0, 0.304, 0);
    // 4 gleaming companion corner stupas + glowing shrine alcoves
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI + Math.PI * 0.25;
      addCone(ctx, 0.018, 0.076, 6, 'gold', Math.cos(a) * 0.074, 0.022, Math.sin(a) * 0.074);
    }
    addBox(ctx, 0.026, 0.026, 0.014, 'lanternWarm', 0, 0.024, 0.076);
  },

  // 47. Mount Everest / Sagarmatha (NP)
  mount_everest(ctx) {
    addCyl(ctx, 0.114, 0.120, 0.014, 10, 'granite', 0, 0, 0);
    // Dark windswept Himalayan pyramid summit (Everest)
    addCone(ctx, 0.086, 0.278, 6, 'basalt', 0, 0.012, -0.008, 0, 0.2, 0);
    // Glacial snow faces + flanking Nuptse/Lhotse ridges
    addCone(ctx, 0.062, 0.214, 6, 'snow', 0.006, 0.074, -0.004, 0, 0.2, 0);
    addCone(ctx, 0.052, 0.172, 6, 'graniteLt', -0.054, 0.012, 0.024);
    addCone(ctx, 0.046, 0.156, 6, 'snow', 0.054, 0.012, 0.018);
    // Glacial moraine boulders & alpine Khumbu icefall ridge
    addPoly(ctx, 'icosa', 0.026, 'iceBlue', -0.042, 0.026, 0.064, 1.3, 0.65, 1.0);
    addPoly(ctx, 'icosa', 0.022, 'snow', 0.046, 0.024, 0.060, 1.2, 0.60, 1.0);
    // Signature wind-blown snow plume off the 8,849m summit
    addCone(ctx, 0.014, 0.056, 6, 'snow', 0.026, 0.278, -0.008, 0, 0, -1.25);
    // Base-camp warm prayer tent lantern + Namche flag poles
    addCone(ctx, 0.016, 0.022, 5, 'torchGold', -0.014, 0.014, 0.074);
    addCyl(ctx, 0.003, 0.003, 0.046, 5, 'vermilion', 0.014, 0.014, 0.076);
  },

  // 48. Floating Torii — Itsukushima Shrine (JP)
  floating_torii(ctx) {
    // Tranquil turquoise Seto Inland Sea disc + ripple ring
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.086, 0.003, 3, 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    // Monumental 4-legged vermilion O-Torii gate!
    for (const px of [-0.052, 0.052]) {
      addCyl(ctx, 0.011, 0.014, 0.214, 6, 'vermilion', px, 0.012, 0);
      // Signature front/back support brace pillars (Ryobu Torii!)
      addCyl(ctx, 0.006, 0.007, 0.120, 5, 'vermilion', px, 0.012, 0.024);
      addCyl(ctx, 0.006, 0.007, 0.120, 5, 'vermilion', px, 0.012, -0.024);
      addBox(ctx, 0.012, 0.010, 0.058, 'vermilion', px, 0.122, 0);
    }
    // Lower tie beam (nuki), central golden plaque, curved upper kasagi roof beam
    addBox(ctx, 0.164, 0.014, 0.016, 'vermilion', 0, 0.174, 0);
    addBox(ctx, 0.022, 0.032, 0.012, 'gold', 0, 0.184, 0);
    addBox(ctx, 0.188, 0.018, 0.022, 'vermilion', 0, 0.218, 0);
    addBox(ctx, 0.200, 0.012, 0.026, 'ironDark', 0, 0.234, 0);
    // Warm glowing coastal stone lantern (toro)
    addCyl(ctx, 0.009, 0.012, 0.044, 5, 'graniteLt', 0.074, 0.012, 0.050);
    addSphere(ctx, 0.010, 5, 4, 'lanternWarm', 0.074, 0.062, 0.050);
  },

  // 49. Potala Palace, Lhasa (CN)
  potala_palace(ctx) {
    // Terraced Marpo Ri rocky highland hill
    addVolcanoCone(ctx, 0.118, 0.088, 0.068, 8, 'granite', 0, 0, 0);
    // Lower sprawling White Palace stepped trapezoidal walls
    addBox(ctx, 0.174, 0.062, 0.086, 'whitewash', 0, 0.062, 0);
    addBox(ctx, 0.144, 0.048, 0.074, 'marble', 0, 0.122, -0.004);
    addBox(ctx, 0.132, 0.014, 0.078, 'windowAmber', 0, 0.092, 0);
    // Dramatic central crimson Red Palace crowning the summit!
    addBox(ctx, 0.078, 0.082, 0.062, 'crimson', 0, 0.168, -0.006);
    addBox(ctx, 0.058, 0.016, 0.066, 'windowAmber', 0, 0.204, -0.006);
    // Gleaming Tibetan golden pagoda roofs!
    addPyramid(ctx, 0.034, 0.024, 'gold', -0.020, 0.248, -0.006);
    addPyramid(ctx, 0.034, 0.024, 'gold', 0.020, 0.248, -0.006);
  },

  // 50. Grand Canyon National Park (US)
  grand_canyon(ctx) {
    // Winding turquoise Colorado River canyon floor
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'turquoise', 0, 0, 0);
    // Multi-layered terracotta, rose-stone & ochre canyon plateau walls split by deep gorge!
    addBox(ctx, 0.066, 0.072, 0.154, 'terracottaDk', -0.058, 0.014, 0, 0, 0.10, 0);
    addBox(ctx, 0.056, 0.076, 0.136, 'roseStone', -0.062, 0.086, -0.005, 0, 0.10, 0);
    addBox(ctx, 0.046, 0.074, 0.116, 'sandstone', -0.064, 0.162, -0.008, 0, 0.10, 0);

    addBox(ctx, 0.066, 0.076, 0.150, 'terracottaDk', 0.058, 0.014, 0.005, 0, -0.10, 0);
    addBox(ctx, 0.056, 0.078, 0.132, 'roseStone', 0.062, 0.090, 0, 0, -0.10, 0);
    addBox(ctx, 0.044, 0.078, 0.112, 'sandstone', 0.064, 0.168, -0.005, 0, -0.10, 0);

    // Sculpted central canyon butte temple
    addCyl(ctx, 0.016, 0.032, 0.146, 6, 'terracotta', 0.004, 0.014, -0.040);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', -0.056, 0.242, 0.028);
  }
};

// =============================================================================
// TIER B — 16 RICH PROCEDURAL ARCHETYPE BUILDERS (ALL 197 COUNTRIES!)
// =============================================================================

const ARCHETYPE_BUILDERS = {
  // 1. Mosque & Twin Minarets
  mosque_minaret(ctx, { biome }) {
    const domeMat = biome === 'steppe' ? 'cobalt' : biome === 'desert' ? 'turquoise' : 'gold';
    const wallMat = biome === 'desert' ? 'marbleWarm' : 'marble';
    addBox(ctx, 0.176, 0.018, 0.148, 'limestone', 0, 0, 0);
    addBox(ctx, 0.114, 0.078, 0.096, wallMat, 0, 0.018, 0);
    addBox(ctx, 0.038, 0.048, 0.014, 'windowAmber', 0, 0.024, 0.046);
    addCyl(ctx, 0.044, 0.046, 0.022, 12, wallMat, 0, 0.096, 0);
    addOnionDome(ctx, 0.048, 0.096, 12, domeMat, 0, 0.114, 0);
    addCyl(ctx, 0.0025, 0.004, 0.026, 6, 'gold', 0, 0.206, 0);
    // Twin slender minarets
    for (const mx of [-0.074, 0.074]) {
      addCyl(ctx, 0.009, 0.012, 0.176, 8, wallMat, mx, 0.018, 0.044);
      addCyl(ctx, 0.014, 0.014, 0.008, 8, 'lanternWarm', mx, 0.148, 0.044);
      addCone(ctx, 0.011, 0.052, 8, domeMat, mx, 0.194, 0.044);
    }
  },

  // 2. Gothic Cathedral & Twin Spires
  cathedral_spire(ctx) {
    addBox(ctx, 0.152, 0.018, 0.170, 'limestone', 0, 0, 0);
    // Cruciform nave, transepts & pitched slate roof
    addBox(ctx, 0.092, 0.092, 0.132, 'travertine', 0, 0.018, -0.006);
    addBox(ctx, 0.132, 0.076, 0.044, 'limestone', 0, 0.018, -0.016);
    addPyramid(ctx, 0.066, 0.056, 'slateRoof', 0, 0.110, -0.018);
    // Central crossing fleche spire
    addCone(ctx, 0.010, 0.094, 6, 'gold', 0, 0.156, -0.016);
    // Glowing stained-glass rose window!
    addCyl(ctx, 0.020, 0.020, 0.010, 10, 'windowAmber', 0, 0.088, 0.062, HALF_PI, 0, 0);
    addBox(ctx, 0.026, 0.036, 0.012, 'windowAmber', 0, 0.022, 0.060);
    // Twin soaring Gothic bell spires
    for (const sx of [-0.038, 0.038]) {
      addBox(ctx, 0.032, 0.168, 0.032, 'limestone', sx, 0.018, 0.044);
      addCone(ctx, 0.020, 0.118, 6, 'slateBlue', sx, 0.186, 0.044);
    }
  },

  // 3. East / Southeast Asian Pagoda Temple
  pagoda_temple(ctx) {
    addBox(ctx, 0.156, 0.022, 0.156, 'graniteLt', 0, 0, 0);
    const levels = [
      { w: 0.094, h: 0.052, rw: 0.086, y: 0.022 },
      { w: 0.072, h: 0.046, rw: 0.068, y: 0.088 },
      { w: 0.050, h: 0.040, rw: 0.052, y: 0.146 }
    ];
    for (const lv of levels) {
      addBox(ctx, lv.w, lv.h, lv.w, 'crimson', 0, lv.y, 0);
      addBox(ctx, lv.w * 0.56, lv.h * 0.48, lv.w * 1.04, 'windowAmber', 0, lv.y + lv.h * 0.22, 0);
      addPyramid(ctx, lv.rw, 0.034, 'gold', 0, lv.y + lv.h - 0.004, 0);
    }
    addCyl(ctx, 0.003, 0.006, 0.064, 6, 'gold', 0, 0.214, 0);
    addSphere(ctx, 0.009, 6, 5, 'torchGold', 0, 0.278, 0);
  },

  // 4. Classical Ancient Ruins & Colonnade
  ancient_ruins(ctx) {
    addCyl(ctx, 0.114, 0.120, 0.016, 12, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.164, 0.028, 0.118, 'travertine', 0, 0.014, 0);
    // Standing classical fluted columns + partially weathered broken column!
    const cols = [
      [-0.062, -0.036, 0.144], [-0.022, -0.036, 0.144], [0.022, -0.036, 0.144], [0.062, -0.036, 0.144],
      [-0.062, 0.036, 0.144], [-0.022, 0.036, 0.144], [0.022, 0.036, 0.096], [0.062, 0.036, 0.058]
    ];
    for (const [cx, cz, ch] of cols) {
      addCyl(ctx, 0.009, 0.011, ch, 8, 'marbleWarm', cx, 0.042, cz);
    }
    // Surviving stone architrave & partial pediment
    addBox(ctx, 0.152, 0.020, 0.028, 'travertine', 0, 0.186, -0.036);
    addBox(ctx, 0.072, 0.020, 0.028, 'travertine', -0.040, 0.186, 0.036);
    addBox(ctx, 0.028, 0.020, 0.094, 'travertine', -0.062, 0.186, 0);
    addPyramid(ctx, 0.048, 0.038, 'limestone', -0.028, 0.206, -0.036);
    // Fallen column drum & warm archaeological uplight
    addCyl(ctx, 0.011, 0.011, 0.038, 8, 'marbleWarm', 0.046, 0.044, 0.026, HALF_PI, 0.4, 0);
    addSphere(ctx, 0.008, 6, 5, 'lanternWarm', 0, 0.050, 0.012);
  },

  // 5. Medieval Stone Fortress & Castle
  fortress_castle(ctx) {
    // Grassy hillock + stone curtain walls
    addCyl(ctx, 0.114, 0.122, 0.022, 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.152, 0.074, 0.132, 'limestone', 0, 0.020, 0);
    // Central grand castle keep
    addBox(ctx, 0.076, 0.148, 0.074, 'graniteLt', 0, 0.020, -0.012);
    addPyramid(ctx, 0.054, 0.058, 'terracotta', 0, 0.168, -0.012);
    addBox(ctx, 0.024, 0.026, 0.078, 'windowAmber', 0, 0.116, -0.012);
    // Twin cylindrical corner watchtowers with slate cones
    for (const [tx, tz, th] of [[-0.068, 0.054, 0.142], [0.068, 0.054, 0.142], [-0.064, -0.056, 0.164]]) {
      addCyl(ctx, 0.022, 0.025, th, 8, 'limestone', tx, 0.020, tz);
      addCone(ctx, 0.028, 0.066, 8, 'slateBlue', tx, 0.020 + th, tz);
    }
    // Warm torchlit gatehouse arch
    addBox(ctx, 0.026, 0.036, 0.012, 'lanternWarm', 0, 0.022, 0.064);
  },

  // 6. Stepped Stone Pyramid / Ziggurat
  stepped_pyramid(ctx) {
    addCyl(ctx, 0.116, 0.122, 0.012, 10, 'emerald', 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const w = 0.168 - i * 0.022;
      addBox(ctx, w, 0.032, w, i % 2 === 0 ? 'sandstone' : 'travertine', 0, 0.012 + i * 0.032, 0);
    }
    // Grand front ceremonial stairway
    addBox(ctx, 0.036, 0.200, 0.022, 'marbleWarm', 0, 0.012, 0.050, -0.34, 0, 0);
    // Summit sanctuary chamber + Maya carved roof comb
    addBox(ctx, 0.052, 0.048, 0.052, 'limestone', 0, 0.204, 0);
    addBox(ctx, 0.044, 0.022, 0.014, 'travertine', 0, 0.252, -0.010);
    addBox(ctx, 0.020, 0.026, 0.056, 'lanternWarm', 0, 0.212, 0);
  },

  // 7. Adobe Mudbrick Ksar / Desert Citadel
  adobe_citadel(ctx) {
    addCyl(ctx, 0.114, 0.120, 0.014, 10, 'sandLight', 0, 0, 0);
    // Sculpted stepped earthen mudbrick walls & soaring central Sudano-Sahelian / kasbah tower
    addBox(ctx, 0.150, 0.068, 0.122, 'adobe', 0, 0.014, -0.008);
    addBox(ctx, 0.082, 0.174, 0.074, 'terracotta', 0, 0.014, -0.016);
    addCyl(ctx, 0.020, 0.032, 0.062, 4, 'adobe', 0, 0.186, -0.016, 0, Math.PI * 0.25, 0);
    addCone(ctx, 0.022, 0.028, 4, 'sandstone', 0, 0.246, -0.016, 0, Math.PI * 0.25, 0);
    addBox(ctx, 0.024, 0.030, 0.012, 'windowAmber', 0, 0.112, 0.020);
    // 4 tapered Saharan/Sudano-Sahelian corner mudbrick towers + wood toron beams
    for (const [tx, tz, th] of [[-0.066, 0.044, 0.132], [0.066, 0.044, 0.132], [-0.062, -0.058, 0.168], [0.062, -0.058, 0.168]]) {
      addCyl(ctx, 0.015, 0.022, th, 4, 'adobe', tx, 0.014, tz, 0, Math.PI * 0.25, 0);
      addCone(ctx, 0.014, 0.026, 4, 'sandstone', tx, 0.014 + th, tz, 0, Math.PI * 0.25, 0);
    }
    // Signature protruding timber beams & oasis date palm!
    addBox(ctx, 0.104, 0.006, 0.006, 'woodDark', 0, 0.146, 0.022);
    addTree(ctx, 'palm', 0.068, 0.014, 0.068, 0.95);
    addBox(ctx, 0.022, 0.030, 0.012, 'lanternWarm', 0, 0.016, 0.052);
  },

  // 8. Dramatic Stratovolcano Peak
  volcano_peak(ctx, { biome }) {
    const flankMat = biome === 'tropical' || biome === 'island' ? 'emerald' : 'basalt';
    addCyl(ctx, 0.118, 0.124, 0.014, 12, flankMat, 0, 0, 0);
    // Concave volcanic basalt stratocone
    addVolcanoCone(ctx, 0.112, 0.032, 0.242, 12, 'basalt', 0, 0.012, 0);
    // Lush or snowy shoulder apron
    addVolcanoCone(ctx, 0.114, 0.072, 0.096, 12, biome === 'alpine' || biome === 'arctic' ? 'snow' : 'emerald', 0, 0.012, 0);
    // Glowing volcanic crater magma caldera (radiant ember at night!)
    addCyl(ctx, 0.024, 0.018, 0.014, 10, 'lavaEmber', 0, 0.244, 0);
    // Stylized rising thermal steam puff
    addPoly(ctx, 'icosa', 0.018, 'snow', 0.006, 0.284, 0, 1.2, 0.8, 1.0);
  },

  // 9. Alpine Glacier & Jagged Mountain Peaks
  alpine_peak(ctx) {
    addCyl(ctx, 0.116, 0.122, 0.014, 10, 'emerald', 0, 0, 0);
    // Hero jagged granite mountain + snow cap
    addCone(ctx, 0.086, 0.268, 6, 'granite', -0.010, 0.012, -0.014);
    addCone(ctx, 0.054, 0.168, 6, 'snow', -0.010, 0.114, -0.014);
    // Twin companion peaks
    addCone(ctx, 0.062, 0.196, 6, 'basalt', 0.050, 0.012, 0.016);
    addCone(ctx, 0.036, 0.114, 6, 'snow', 0.050, 0.096, 0.016);
    addCone(ctx, 0.052, 0.148, 6, 'graniteLt', -0.058, 0.012, 0.024);
    // Alpine evergreens + tiny warm mountain refuge light
    addTree(ctx, 'snowPine', -0.044, 0.014, 0.074, 0.90);
    addTree(ctx, 'snowPine', 0.042, 0.014, 0.078, 0.85);
    addBox(ctx, 0.020, 0.016, 0.018, 'windowAmber', 0.002, 0.016, 0.072);
  },

  // 10. Coral Atoll & Tropical Lagoon Island
  coral_atoll(ctx) {
    // Luminous circular turquoise lagoon
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.094, 0.004, 3, 12, 'waterFoam', 0, 0.015, 0, HALF_PI, 0, 0);
    // Golden sandbar island & dramatic Bora-Bora volcanic green islet spire!
    addDome(ctx, 0.080, 0.34, 8, 4, 'sandLight', -0.010, 0.012, -0.006);
    addCone(ctx, 0.054, 0.194, 7, 'emerald', -0.020, 0.024, -0.016);
    addCone(ctx, 0.032, 0.112, 6, 'emeraldLt', 0.024, 0.022, -0.032);
    // Vibrant stylized coral reef accents
    addPoly(ctx, 'icosa', 0.018, 'coralPink', 0.062, 0.018, 0.042, 1.2, 0.7, 1.0);
    addPoly(ctx, 'icosa', 0.016, 'coralPink', 0.070, 0.016, -0.022, 1.0, 0.7, 1.2);
    // Tall swaying coconut palm trees giving crisp tropical silhouette!
    addTree(ctx, 'palm', 0.022, 0.024, 0.032, 1.85);
    addTree(ctx, 'palm', -0.044, 0.034, 0.036, 1.65);
    // Tall summit palm crest for crisp height (~0.25)
    addTree(ctx, 'palm', -0.016, 0.158, -0.014, 1.45);
    // Warm overwater lantern beacon
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', 0.044, 0.028, 0.054);
  },

  // 11. Waterfall Canyon & Gorge
  waterfall_canyon(ctx) {
    addCyl(ctx, 0.116, 0.122, 0.016, 12, 'turquoise', 0, 0, 0);
    // Sculpted layered cliff bluffs flanking the cascade
    addBox(ctx, 0.156, 0.192, 0.078, 'granite', 0, 0.014, -0.036);
    addBox(ctx, 0.162, 0.024, 0.082, 'emerald', 0, 0.204, -0.036);
    addBox(ctx, 0.054, 0.156, 0.064, 'travertine', -0.062, 0.014, 0.022);
    addBox(ctx, 0.054, 0.156, 0.064, 'travertine', 0.062, 0.014, 0.022);
    // Gleaming waterfall curtain & misty plunge pool foam
    addBox(ctx, 0.046, 0.206, 0.016, 'turquoise', 0, 0.016, 0.004);
    addBox(ctx, 0.026, 0.204, 0.020, 'waterFoam', 0, 0.016, 0.006);
    addPoly(ctx, 'icosa', 0.024, 'waterFoam', 0, 0.026, 0.034, 1.5, 0.6, 1.0);
    addTree(ctx, 'pine', -0.056, 0.226, -0.032, 0.85);
    addTree(ctx, 'pine', 0.056, 0.226, -0.032, 0.85);
    addSphere(ctx, 0.008, 6, 4, 'beaconCyan', 0, 0.026, 0.054);
  },

  // 12. Desert Rock Arch & Golden Dunes
  desert_arch_dunes(ctx) {
    // Sweeping desert sand plateau
    addCyl(ctx, 0.114, 0.120, 0.014, 10, 'sandLight', 0, 0, 0);
    // Sculpted golden dunes
    addDome(ctx, 0.064, 0.65, 8, 4, 'sandstone', -0.044, 0.012, 0.034);
    addDome(ctx, 0.058, 0.55, 8, 4, 'sandLight', 0.050, 0.012, 0.040);
    // Dramatic soaring rose-sandstone natural arch!
    addCyl(ctx, 0.018, 0.028, 0.162, 6, 'roseStone', -0.054, 0.012, -0.012, 0, 0, -0.10);
    addCyl(ctx, 0.018, 0.028, 0.162, 6, 'roseStone', 0.054, 0.012, -0.012, 0, 0, 0.10);
    addTorus(ctx, 0.052, 0.019, 5, 10, 'terracotta', 0, 0.168, -0.012, 0, 0, 0, Math.PI);
    // Oasis date palm & desert camp lantern
    addTree(ctx, 'palm', 0.010, 0.014, 0.052, 1.35);
    addSphere(ctx, 0.008, 5, 4, 'lanternWarm', -0.018, 0.022, 0.062);
  },

  // 13. Baobab & Savanna Wildlife Sanctuary
  baobab_savanna(ctx) {
    // Golden savanna rise & shimmering waterhole
    addCyl(ctx, 0.118, 0.124, 0.014, 12, 'savannaGrass', 0, 0, 0);
    addCyl(ctx, 0.044, 0.046, 0.006, 10, 'turquoise', 0.044, 0.012, 0.048);
    // Iconic swollen-trunk African Baobab tree (unmistakable bottle silhouette!)
    addCyl(ctx, 0.024, 0.044, 0.154, 9, 'adobe', -0.018, 0.014, -0.014);
    // Root-like spreading upper branches & broad emerald canopy
    const branches = [[-0.034, 0.018, 0.45], [0.032, 0.016, -0.45], [0, -0.030, 0.35]];
    for (const [bx, bz, tilt] of branches) {
      addCyl(ctx, 0.008, 0.014, 0.066, 6, 'woodWarm', -0.018 + bx * 0.5, 0.156, -0.014 + bz * 0.5, bz * 8, 0, tilt);
    }
    addPoly(ctx, 'dodeca', 0.066, 'emerald', -0.018, 0.228, -0.014, 1.35, 0.56, 1.25);
    addPoly(ctx, 'icosa', 0.044, 'olive', 0.026, 0.214, -0.018, 1.15, 0.52, 1.10);
    // Companion umbrella acacia & warm safari lodge glow
    addTree(ctx, 'acacia', 0.058, 0.014, -0.024, 1.35);
    addSphere(ctx, 0.008, 6, 4, 'lanternWarm', -0.056, 0.022, 0.058);
  },

  // 14. Lush Rainforest Canopy & Emergent Sanctuary
  rainforest_canopy(ctx) {
    addCyl(ctx, 0.118, 0.124, 0.014, 12, 'forestDark', 0, 0, 0);
    addBox(ctx, 0.044, 0.006, 0.168, 'turquoise', 0.018, 0.012, 0, 0, 0.32, 0);
    // Towering central emergent kapok/ceiba rainforest giant
    addCyl(ctx, 0.016, 0.030, 0.186, 8, 'woodWarm', -0.014, 0.014, -0.016);
    addPoly(ctx, 'dodeca', 0.068, 'emerald', -0.014, 0.214, -0.016, 1.25, 0.72, 1.20);
    addPoly(ctx, 'icosa', 0.048, 'emeraldLt', 0.034, 0.182, -0.030, 1.15, 0.70, 1.15);
    // Lower multi-tiered jungle canopy domes
    addTree(ctx, 'tropical', -0.058, 0.014, 0.042, 1.55);
    addTree(ctx, 'tropical', 0.058, 0.014, 0.036, 1.45);
    addTree(ctx, 'palm', -0.048, 0.014, -0.048, 1.60);
    // Subtle glowing rainforest canopy mist/firefly orbs
    addSphere(ctx, 0.008, 6, 4, 'torchGold', 0.012, 0.128, 0.046);
  },

  // 15. Modern Architectural Skyline
  modern_skyline(ctx) {
    addCyl(ctx, 0.114, 0.120, 0.014, 12, 'graniteLt', 0, 0, 0);
    // Hero stepped glass-and-titanium skyscraper
    addBox(ctx, 0.052, 0.228, 0.052, 'glassSky', -0.010, 0.014, -0.010);
    addBox(ctx, 0.036, 0.048, 0.036, 'titanium', -0.010, 0.242, -0.010);
    addCone(ctx, 0.006, 0.056, 6, 'titanium', -0.010, 0.290, -0.010);
    addSphere(ctx, 0.007, 6, 4, 'beaconCyan', -0.010, 0.346, -0.010);
    // Glowing window bands on hero tower
    addBox(ctx, 0.055, 0.016, 0.055, 'windowAmber', -0.010, 0.104, -0.010);
    addBox(ctx, 0.055, 0.016, 0.055, 'beaconCyan', -0.010, 0.178, -0.010);
    // Flanking contemporary stone & glass towers
    addBox(ctx, 0.042, 0.168, 0.042, 'marbleWarm', 0.046, 0.014, 0.022);
    addBox(ctx, 0.045, 0.014, 0.045, 'windowAmber', 0.046, 0.118, 0.022);
    addCyl(ctx, 0.022, 0.024, 0.132, 8, 'steel', -0.056, 0.014, 0.030);
    addDome(ctx, 0.022, 0.9, 8, 5, 'glassSky', -0.056, 0.146, 0.030);
  },

  // 16. Coastal Lighthouse & Headland
  coastal_lighthouse(ctx) {
    // Ocean rim & rocky coastal headland
    addCyl(ctx, 0.118, 0.124, 0.014, 14, 'oceanDeep', 0, 0, 0);
    addVolcanoCone(ctx, 0.098, 0.062, 0.052, 9, 'granite', 0, 0.012, 0);
    // Classic red-and-white striped tapered lighthouse tower!
    addCyl(ctx, 0.027, 0.034, 0.054, 10, 'whitewash', -0.012, 0.058, -0.006);
    addCyl(ctx, 0.022, 0.027, 0.048, 10, 'vermilion', -0.012, 0.112, -0.006);
    addCyl(ctx, 0.018, 0.022, 0.048, 10, 'whitewash', -0.012, 0.160, -0.006);
    // Gallery deck + brightly glowing glass lantern room + red cupola!
    addCyl(ctx, 0.026, 0.026, 0.008, 10, 'ironDark', -0.012, 0.208, -0.006);
    addCyl(ctx, 0.018, 0.018, 0.028, 10, 'torchGold', -0.012, 0.216, -0.006);
    addCone(ctx, 0.022, 0.034, 10, 'vermilion', -0.012, 0.244, -0.006);
    // Charming whitewashed keeper's cottage beside the tower
    addBox(ctx, 0.048, 0.030, 0.036, 'whitewash', 0.034, 0.058, 0.014);
    addPyramid(ctx, 0.032, 0.022, 'terracotta', 0.034, 0.088, 0.014);
    addBox(ctx, 0.016, 0.012, 0.038, 'windowAmber', 0.034, 0.066, 0.014);
  }
};

// =============================================================================
// Semantic Metadata & Matching Engine (50 Bespoke + 16 Archetypes -> 988/988!)
// =============================================================================

function stripDiacritics(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/[–—]/g, ' ');
}

const ARCHETYPE_LABELS = {
  mosque_minaret: 'Grand Mosque & Minarets',
  cathedral_spire: 'Historic Cathedral & Spires',
  pagoda_temple: 'Tiered Pagoda Sanctuary',
  ancient_ruins: 'Ancient Stone Colonnade',
  fortress_castle: 'Hilltop Fortress & Castle',
  stepped_pyramid: 'Stepped Temple Pyramid',
  adobe_citadel: 'Earthen Adobe Citadel',
  volcano_peak: 'Volcanic Caldera Peak',
  alpine_peak: 'Glacier Alpine Summit',
  coral_atoll: 'Lagoon & Coral Atoll',
  waterfall_canyon: 'Cascading Canyon Falls',
  desert_arch_dunes: 'Sandstone Arch & Dunes',
  baobab_savanna: 'Baobab Savanna Reserve',
  rainforest_canopy: 'Emergent Rainforest Sanctuary',
  modern_skyline: 'Architectural City Skyline',
  coastal_lighthouse: 'Coastal Headland Lighthouse'
};

// Ordered Tier A Bespoke Rules (checked against normalized landmark name + iso2)
const BESPOKE_RULES = [
  { modelId: 'eiffel_tower', archetype: 'modern_skyline', label: 'Eiffel Tower', match: (n, iso) => n.includes('eiffel') && (!iso || iso === 'FR') },
  { modelId: 'giza_pyramids', archetype: 'stepped_pyramid', label: 'Great Pyramids of Giza', match: (n, iso) => (n.includes('giza') || (iso === 'EG' && n.includes('pyramid'))) },
  { modelId: 'taj_mahal', archetype: 'mosque_minaret', label: 'Taj Mahal', match: (n) => n.includes('taj mahal') },
  { modelId: 'mount_fuji', archetype: 'volcano_peak', label: 'Mount Fuji', match: (n) => n.includes('mount fuji') || n.includes('mt fuji') || n.includes('mt. fuji') },
  { modelId: 'floating_torii', archetype: 'pagoda_temple', label: 'Itsukushima Floating Torii', match: (n, iso) => n.includes('itsukushima') || n.includes('miyajima') || (iso === 'JP' && n.includes('floating torii')) },
  { modelId: 'japanese_pagoda', archetype: 'pagoda_temple', label: 'Kyoto Pagoda & Torii', match: (n, iso) => (iso === 'JP' && (n.includes('fushimi') || n.includes('kyoto') || n.includes('himeji') || n.includes('pagoda') || n.includes('kinkaku'))) || n.includes('fushimi inari') || n.includes('himeji') },
  { modelId: 'colosseum', archetype: 'ancient_ruins', label: 'Roman Colosseum', match: (n) => n.includes('colosseum') || n.includes('coliseum') },
  { modelId: 'pisa_tower', archetype: 'cathedral_spire', label: 'Leaning Tower of Pisa', match: (n) => n.includes('pisa') },
  { modelId: 'vatican_dome', archetype: 'cathedral_spire', label: "St. Peter's Basilica", match: (n, iso) => ((/\b(st\.?\s*peter|saint\s+peter)\b/.test(n) && !n.includes('petersburg')) || (iso === 'VA' && (n.includes('basilica') || n.includes('vatican')))) },
  { modelId: 'florence_duomo', archetype: 'cathedral_spire', label: 'Florence Duomo', match: (n, iso) => n.includes('florence duomo') || (iso === 'IT' && n.includes('duomo')) },
  { modelId: 'venice_campanile', archetype: 'cathedral_spire', label: 'Venice Grand Canal & San Marco', match: (n, iso) => n.includes('venice') || (iso === 'IT' && n.includes('san marco')) },
  { modelId: 'sydney_opera', archetype: 'modern_skyline', label: 'Sydney Opera House', match: (n) => n.includes('sydney opera') },
  { modelId: 'uluru_rock', archetype: 'desert_arch_dunes', label: 'Uluru Monolith', match: (n) => n.includes('uluru') || n.includes('ayers rock') },
  { modelId: 'statue_liberty', archetype: 'modern_skyline', label: 'Statue of Liberty', match: (n) => n.includes('statue of liberty') },
  { modelId: 'golden_gate', archetype: 'modern_skyline', label: 'Golden Gate Bridge', match: (n, iso) => n.includes('golden gate bridge') || (iso === 'US' && n.includes('golden gate')) },
  { modelId: 'grand_canyon', archetype: 'waterfall_canyon', label: 'Grand Canyon', match: (n, iso) => n.includes('grand canyon') && (!iso || iso === 'US') },
  { modelId: 'christ_redeemer', archetype: 'cathedral_spire', label: 'Christ the Redeemer', match: (n) => n.includes('christ the redeemer') || n.includes('corcovado') },
  { modelId: 'machu_picchu', archetype: 'ancient_ruins', label: 'Machu Picchu', match: (n) => n.includes('machu picchu') },
  { modelId: 'big_ben', archetype: 'cathedral_spire', label: 'Big Ben & Elizabeth Tower', match: (n) => n.includes('big ben') || n.includes('elizabeth tower') || n.includes('palace of westminster') },
  { modelId: 'tower_bridge', archetype: 'fortress_castle', label: 'Tower Bridge & Tower of London', match: (n) => n.includes('tower bridge') || n.includes('tower of london') },
  { modelId: 'stonehenge', archetype: 'ancient_ruins', label: 'Stonehenge Circle', match: (n) => n.includes('stonehenge') },
  { modelId: 'parthenon', archetype: 'ancient_ruins', label: 'Acropolis & Parthenon', match: (n) => n.includes('parthenon') || (n.includes('acropolis') && n.includes('athens')) },
  { modelId: 'santorini_domes', archetype: 'coastal_lighthouse', label: 'Santorini Cobalt Domes', match: (n) => n.includes('santorini') },
  { modelId: 'burj_khalifa', archetype: 'modern_skyline', label: 'Burj Khalifa', match: (n) => n.includes('burj khalifa') },
  { modelId: 'angkor_wat', archetype: 'pagoda_temple', label: 'Angkor Wat', match: (n) => n.includes('angkor wat') || n.includes('angkor thom') },
  { modelId: 'chichen_itza', archetype: 'stepped_pyramid', label: 'Chichén Itzá', match: (n) => n.includes('chichen itza') || n.includes('kukulcan') },
  { modelId: 'great_wall', archetype: 'fortress_castle', label: 'Great Wall of China', match: (n) => n.includes('great wall') },
  { modelId: 'temple_of_heaven', archetype: 'pagoda_temple', label: 'Temple of Heaven', match: (n) => n.includes('temple of heaven') },
  { modelId: 'potala_palace', archetype: 'fortress_castle', label: 'Potala Palace', match: (n) => n.includes('potala palace') },
  { modelId: 'sagrada_familia', archetype: 'cathedral_spire', label: 'Sagrada Família', match: (n) => n.includes('sagrada familia') },
  { modelId: 'alhambra', archetype: 'adobe_citadel', label: 'The Alhambra', match: (n) => n.includes('alhambra') },
  { modelId: 'hagia_sophia', archetype: 'mosque_minaret', label: 'Hagia Sophia', match: (n) => n.includes('hagia sophia') },
  { modelId: 'petra_treasury', archetype: 'ancient_ruins', label: 'Petra Treasury', match: (n, iso) => (n.includes('petra') && (!iso || iso === 'JO')) || n.includes('al-khazneh') },
  { modelId: 'st_basils', archetype: 'cathedral_spire', label: "Saint Basil's Cathedral", match: (n, iso) => n.includes("saint basil") || n.includes("st. basil") || n.includes("st basil") || (iso === 'RU' && n.includes('kremlin')) },
  { modelId: 'neuschwanstein', archetype: 'fortress_castle', label: 'Neuschwanstein Castle', match: (n) => n.includes('neuschwanstein') },
  { modelId: 'brandenburg_gate', archetype: 'ancient_ruins', label: 'Brandenburg Gate', match: (n) => n.includes('brandenburg gate') },
  { modelId: 'matterhorn', archetype: 'alpine_peak', label: 'The Matterhorn', match: (n) => n.includes('matterhorn') },
  { modelId: 'moai_statues', archetype: 'ancient_ruins', label: 'Rapa Nui Moai Statues', match: (n) => n.includes('rapa nui') || n.includes('easter island') || n.includes('moai') || n.includes('ahu tongariki') },
  { modelId: 'petronas_towers', archetype: 'modern_skyline', label: 'Petronas Twin Towers', match: (n) => n.includes('petronas') },
  { modelId: 'korean_palace', archetype: 'pagoda_temple', label: 'Gyeongbokgung Palace', match: (n, iso) => n.includes('gyeongbokgung') || (iso === 'KR' && n.includes('hanok')) },
  { modelId: 'cn_tower', archetype: 'modern_skyline', label: 'CN Tower', match: (n) => n.includes('cn tower') },
  { modelId: 'kilimanjaro', archetype: 'volcano_peak', label: 'Mount Kilimanjaro', match: (n, iso) => n.includes('kilimanjaro') && (!iso || iso === 'TZ') },
  { modelId: 'marina_bay_sands', archetype: 'modern_skyline', label: 'Marina Bay Waterfront', match: (n, iso) => n.includes('marina bay') || (iso === 'SG' && (n.includes('marina waterfront') || n.includes('gardens by the bay'))) },
  { modelId: 'victoria_iguazu_falls', archetype: 'waterfall_canyon', label: 'Grand Cataract Falls', match: (n) => n.includes('victoria falls') || n.includes('mosi-oa-tunya') || n.includes('iguazu') || n.includes('niagara falls') },
  { modelId: 'table_mountain', archetype: 'alpine_peak', label: 'Table Mountain', match: (n) => n.includes('table mountain') },
  { modelId: 'mont_saint_michel', archetype: 'cathedral_spire', label: 'Mont-Saint-Michel Abbey', match: (n) => n.includes('mont-saint-michel') || n.includes('mont saint michel') },
  { modelId: 'dutch_windmill', archetype: 'fortress_castle', label: 'Kinderdijk Windmills', match: (n) => n.includes('kinderdijk') || n.includes('windmill') },
  { modelId: 'borobudur', archetype: 'stepped_pyramid', label: 'Borobudur Temple', match: (n) => n.includes('borobudur') },
  { modelId: 'shwedagon_pagoda', archetype: 'pagoda_temple', label: 'Shwedagon Pagoda', match: (n) => n.includes('shwedagon') },
  { modelId: 'mount_everest', archetype: 'alpine_peak', label: 'Mount Everest (Sagarmatha)', match: (n) => n.includes('everest') || n.includes('sagarmatha') }
];

const EAST_SE_ASIA_ISOS = new Set([
  'CN', 'JP', 'KR', 'KP', 'TW', 'MN', 'VN', 'TH', 'MM', 'KH', 'LA', 'MY', 'SG', 'ID', 'PH', 'BN', 'TL', 'NP', 'BT', 'LK', 'IN', 'BD'
]);

const ISLAMIC_MENA_ISOS = new Set([
  'MA', 'DZ', 'TN', 'LY', 'EG', 'SA', 'AE', 'OM', 'YE', 'QA', 'BH', 'KW', 'IQ', 'IR', 'SY', 'JO', 'LB', 'PS', 'TR', 'UZ', 'TM', 'KG', 'TJ', 'KZ', 'AF', 'PK', 'AZ', 'SD', 'MR', 'ML', 'NE', 'TD', 'DJ', 'SO', 'KM', 'MV', 'BN'
]);

const ADOBE_REGION_ISOS = new Set([
  'ML', 'NE', 'BF', 'TD', 'MR', 'SN', 'SD', 'MA', 'DZ', 'LY', 'YE', 'OM', 'SA', 'IR', 'IQ', 'UZ', 'TM', 'AF', 'PE', 'BO', 'MX', 'ET', 'ER'
]);

function classifyArchetype(name, tagline, kind, biome, country) {
  const iso = String(country?.iso2 || '').toUpperCase();
  const text = `${name} ${tagline}`;

  // 1. Primary Landmark Name Signals (high precision!)
  if (/\b(mosque|masjid|minaret|madrasah|medresa|qaboos|registan|kalyan|al-azhar|umayyad|sultan|islamic|dome of the rock|imam)\b/.test(name)) {
    return 'mosque_minaret';
  }
  if (/\b(cathedral|basilica|church|abbey|chapel|monastery|duomo|kirkja|dom\b|stave|convent|lavra|santuario|santuary|notre-dame|santiago)\b/.test(name)) {
    return 'cathedral_spire';
  }
  if (/\b(pagoda|stupa|wat\b|shrine|shwedagon|bagan|prambanan|potala|dzong|boudhanath|temple of the tooth|pashupatinath|golden temple|ayutthaya|horyu|todai)\b/.test(name)) {
    return 'pagoda_temple';
  }
  if (/\b(pyramid|tikal|teotihuacan|palenque|xunantunich|tazumal|copan|calakmul|monte alban|ziggurat|caral|huaca|el mirador|uxmal|cholula)\b/.test(name)) {
    return 'stepped_pyramid';
  }
  if (/\b(ksar|kasbah|mudbrick|adobe|diriyah|timbuktu|djenne|chan chan|yazd|khiva|shibam|ait benhaddou|bamiyan|harar|ghadames|agadez|tichitt|lalibela)\b/.test(name)) {
    return 'adobe_citadel';
  }
  if (/\b(volcan|caldera|crater|etna|vesuvius|bromo|cotopaxi|pacaya|kilauea|damavand|erta ale|nyiragongo|teide|hallasan|arenal|tongariro|piton|stromboli|pinatubo|mayon|rinjani|fogo|pico\b|chimborazo|merapi|santana|momotombo|masaya)\b/.test(name)) {
    return 'volcano_peak';
  }
  if (/\b(fall|falls|cataract|cascade|gorge|canyon|fjord|fiord|chasm|ravine|pamukkale|travertine|semuc champey|cenote|rift valley|blue hole|aqueduct|gullfoss|angel falls|kaieteur|tugela|ocho rios|plitvice|krka)\b/.test(name)) {
    return 'waterfall_canyon';
  }
  if (/\b(baobab|serengeti|mara\b|kruger|okavango|etosha|amboseli|hwange|ngorongoro|luangwa|tarangire|chobe|savanna|savannah|plain|plains|grassland|steppe|safari|wildebeest|kalahari|makgadikgadi)\b/.test(name)) {
    return 'baobab_savanna';
  }
  if (/\b(atoll|reef|lagoon|archipelago|cay\b|cays|coral|whitsunday|raja ampat|galapagos|maldives|seychelles|bora|palau|fiji|samoa|zanzibar|nosy be|island|islands|isle|beach|bay\b|cove|peninsula)\b/.test(name)) {
    // Disambiguate volcanic/mountainous islands or fortified island towns
    if (/\b(castle|fort|citadel|abbey|church|old town|stone town|prison|robben)\b/.test(name)) {
      return 'fortress_castle';
    }
    if (/\b(cliff|cliffs|causeway|lighthouse|harbour|harbor|wharf|coast|cape|headland|rock|rocks|stacks)\b/.test(name)) {
      return 'coastal_lighthouse';
    }
    return 'coral_atoll';
  }
  if (/\b(dune|dunes|desert|sahara|wadi|oasis|erg\b|sossusvlei|deadvlei|atacama|salt flat|salar|uyuni|namib|gobi|rub|kalut|badland|karst|tsingy|cappadocia|monolith|spitzkoppe|kopje|arch\b|arches|mesa|monument valley|tassili|ennedi|danakil)\b/.test(name)) {
    return 'desert_arch_dunes';
  }
  if (/\b(mount\b|mt\b|mt\.|peak|peaks|alps|alpine|mountain|mountains|glacier|sierra|andes|himalaya|dolomites|tatras|aconcagua|kirkjufell|kinabalu|toubkal|simien|torres del paine|massif|crag|highland|highlands|ridge|summit|iceberg|vatnajokull|perito moreno|aoraki|jungfrau|mont blanc|grossglockner|olympus|sinai|ararat|elbrus|kazbek|annapurna|matterhorn|rwenzori)\b/.test(name)) {
    return 'alpine_peak';
  }
  if (/\b(castle|fort\b|fortress|citadel|chateau|palace|kremlin|alcazar|bastion|rampart|walled city|walled town|great zimbabwe|sigiriya|carcassonne|alhambra|schonbrunn|versailles|chambord|malbork|edinburgh|prague|wawel|gravensteen|hohensalzburg|nizwa|el morro|cartagena)\b/.test(name)) {
    if (ADOBE_REGION_ISOS.has(iso) && (biome === 'desert' || /\b(mud|adobe|earthen|clay|oasis)\b/.test(text))) {
      return 'adobe_citadel';
    }
    if (EAST_SE_ASIA_ISOS.has(iso) && /\b(palace|forbidden|imperial|royal)\b/.test(name)) {
      return 'pagoda_temple';
    }
    return 'fortress_castle';
  }
  if (/\b(ruin|ruins|acropolis|forum|amphitheatre|amphitheater|theatre|theater|persepolis|jerash|palmyra|carthage|pompeii|delphi|knossos|karnak|abu simbel|baalbek|ephesus|aksum|tiwanaku|megalith|newgrange|gobekli|stele|tomb|tombs|hegra|lascaux|caves|cave|grotto|petroglyph|rock art|rock-hewn|ancient|archaeological|sanctuary|temple|temples|terracotta|hampi|ellora|ajanta|mesa verde|nazca|ciudad perdida|sacsayhuaman|olduvai|cradle of humankind)\b/.test(name)) {
    if (EAST_SE_ASIA_ISOS.has(iso) && /\b(temple|sanctuary)\b/.test(name)) {
      return 'pagoda_temple';
    }
    return 'ancient_ruins';
  }
  if (/\b(lighthouse|harbour|harbor|port\b|wharf|bryggen|coast|cliff|cliffs|cape\b|headland|sea stack|apostles|causeway|promontory|strait|canal|waterfront|corniche|malecon|belem|galle|dubrovnik|kotor|amalfi|cinque terre|moher|lofoten)\b/.test(name)) {
    return 'coastal_lighthouse';
  }
  if (/\b(rainforest|jungle|forest|amazon|congo|wetland|wetlands|mangrove|pantanal|biosphere|canopy|cloud forest|taiga|woodland|bamboo|panda|orangutan|gorilla|lemur|monkey|jaguar|wildlife|national park|reserve|sanctuary|botanic|gardens|lake|river|delta|swamp|marsh|valley|basin)\b/.test(name)) {
    if (biome === 'savanna' || biome === 'steppe') return 'baobab_savanna';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'island') return 'coral_atoll';
    if (biome === 'alpine' || biome === 'arctic') return 'alpine_peak';
    if (/\b(lake|river|falls|waterfall)\b/.test(name) && !/\b(forest|jungle|rainforest|wetland|mangrove|wildlife|panda|gorilla|orangutan|lemur)\b/.test(text)) {
      return 'waterfall_canyon';
    }
    return 'rainforest_canopy';
  }

  // 2. Secondary Signals from Tagline + Country Culture + Kind
  if (/\b(mosque|minaret|madrasah|domes|islamic)\b/.test(tagline) && ISLAMIC_MENA_ISOS.has(iso)) {
    return 'mosque_minaret';
  }
  if (/\b(cathedral|gothic|baroque church|bell tower|spires|abbey)\b/.test(tagline)) {
    return 'cathedral_spire';
  }
  if (/\b(mudbrick|adobe|earthen|clay fortress|wind-tower|badgir)\b/.test(tagline)) {
    return 'adobe_citadel';
  }
  if (/\b(volcano|volcanic|lava|caldera|geyser)\b/.test(tagline)) {
    return 'volcano_peak';
  }
  if (/\b(waterfall|cascad|canyon|gorge|fjord)\b/.test(tagline)) {
    return 'waterfall_canyon';
  }
  if (/\b(coral|lagoon|atoll|reef|turquoise bay)\b/.test(tagline)) {
    return 'coral_atoll';
  }
  if (/\b(sand dune|dune|desert|oasis|salt flat)\b/.test(tagline)) {
    return 'desert_arch_dunes';
  }
  if (/\b(glacier|snow-capped|alpine|summit|peaks)\b/.test(tagline)) {
    return 'alpine_peak';
  }

  // 3. Kind + Biome Cultural Fallback (100% guaranteed deterministic coverage!)
  if (kind === 'city') {
    if (ISLAMIC_MENA_ISOS.has(iso) && /\b(medina|old|historic|souq|bazaar)\b/.test(text)) {
      return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    }
    if (EAST_SE_ASIA_ISOS.has(iso) && /\b(old|historic|ancient|royal|imperial|temple)\b/.test(text)) {
      return 'pagoda_temple';
    }
    if (/\b(old town|old city|historic|medieval|colonial|quarter|plaza|square|market)\b/.test(name)) {
      return biome === 'island' ? 'coastal_lighthouse' : 'fortress_castle';
    }
    return 'modern_skyline';
  }

  if (kind === 'heritage' || kind === 'culture') {
    if (ISLAMIC_MENA_ISOS.has(iso)) return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    if (EAST_SE_ASIA_ISOS.has(iso)) return 'pagoda_temple';
    if (biome === 'desert') return 'adobe_citadel';
    if (biome === 'island') return 'coastal_lighthouse';
    if (biome === 'savanna') return 'ancient_ruins';
    if (biome === 'mediterranean') return 'ancient_ruins';
    if (biome === 'alpine' || biome === 'temperate' || biome === 'boreal') return 'fortress_castle';
    return 'ancient_ruins';
  }

  if (kind === 'wildlife') {
    if (biome === 'savanna' || biome === 'steppe') return 'baobab_savanna';
    if (biome === 'island') return 'coral_atoll';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'alpine' || biome === 'arctic') return 'alpine_peak';
    return 'rainforest_canopy';
  }

  // kind === 'natural' or default
  switch (biome) {
    case 'alpine':
    case 'arctic':
    case 'polar':
      return 'alpine_peak';
    case 'desert':
      return 'desert_arch_dunes';
    case 'island':
      return 'coral_atoll';
    case 'savanna':
    case 'steppe':
      return 'baobab_savanna';
    case 'mediterranean':
      return 'coastal_lighthouse';
    case 'boreal':
      return 'waterfall_canyon';
    case 'tropical':
    case 'temperate':
    default:
      return 'rainforest_canopy';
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

  const archetype = classifyArchetype(name, tagline, kind, biome, country);
  return {
    modelId: archetype,
    archetype,
    label: ARCHETYPE_LABELS[archetype] || 'Monumental Landmark',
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
    return { topY: 0.28, radius: 0.11 };
  }
  return {
    topY: Math.max(0.20, maxY),
    radius: Math.min(0.13, Math.max(0.06, maxRad))
  };
}

/**
 * Build a sculpted 3D miniature architectural or natural landmark model.
 * Seated at y = 0 (+Y up), footprint radius <= 0.13, height ~0.24-0.36, 150-480 tris.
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
export function createLandmarkModel(landmark, country = null, opts = {}) {
  const detail = opts?.detail === 'diorama' ? 'diorama' : 'globe';
  const scale = Number.isFinite(Number(opts?.scale)) && Number(opts.scale) > 0 ? Number(opts.scale) : 1;
  const poolName = getPoolName(detail);

  const info = getLandmarkModelInfo(landmark, country);
  const biome = String(country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const ctx = makeCtx(poolName);

  const builder = BESPOKE_BUILDERS[info.modelId] || ARCHETYPE_BUILDERS[info.archetype] || ARCHETYPE_BUILDERS.ancient_ruins;
  builder(ctx, { landmark, country, biome, detail });

  // Measure & cache exact base height/footprint once per modelId+biome variant
  const metricKey = info.isBespoke ? info.modelId : `${info.archetype}_${biome}`;
  let metrics = MODEL_METRICS_CACHE.get(metricKey);
  if (!metrics) {
    metrics = measureModelGroup(ctx.group);
    MODEL_METRICS_CACHE.set(metricKey, metrics);
  }

  ctx.group.name = `landmark_${info.modelId}`;
  ctx.group.userData.modelId = info.modelId;
  ctx.group.userData.archetype = info.archetype;
  ctx.group.userData.isBespoke = info.isBespoke;

  if (scale !== 1) {
    ctx.group.scale.setScalar(scale);
  }

  return {
    group: ctx.group,
    modelId: info.modelId,
    archetype: info.archetype,
    label: info.label,
    isBespoke: info.isBespoke,
    topY: metrics.topY * scale,
    radius: metrics.radius * scale,
    nightMaterials: ctx.nightMaterials
  };
}

// =============================================================================
// Sculpted Circular Museum Biome Plinth Factory: createBiomePlinth()
// Radius ~0.28, top surface flush at y = 0, bevelled rim down to y = -0.09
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

/**
 * Create a sculpted circular diorama turntable plinth base for the in-dossier 3D viewer.
 * Top terrain surface sits cleanly at y = 0; bevelled museum brass & obsidian rim extends to y = -0.09.
 * Perimeter biome props sit at r = 0.175–0.235 so they frame any landmark (r <= 0.13) without clipping.
 *
 * @param {string} biome
 * @param {object} [country]
 * @param {{ detail?: 'globe' | 'diorama', scale?: number }} [opts]
 * @returns {THREE.Group}
 */
export function createBiomePlinth(biome, country = null, opts = {}) {
  const rawBiome = String(biome || country?.biome || 'temperate').toLowerCase().trim();
  const b = rawBiome === 'polar' ? 'polar' : (BIOME_SURFACE_MATS[rawBiome] ? rawBiome : 'temperate');
  const poolName = getPoolName(opts?.detail || 'diorama');
  const scale = Number.isFinite(Number(opts?.scale)) && Number(opts.scale) > 0 ? Number(opts.scale) : 1;

  const ctx = makeCtx(poolName);
  const surfaceMat = BIOME_SURFACE_MATS[b] || 'emerald';

  // 1. Museum Turntable Base Structure (y = -0.090 .. 0.000, radius ~0.28)
  // Bottom bevelled museum brass foot ring (y: -0.090 .. -0.074)
  addCyl(ctx, 0.288, 0.294, 0.016, 20, 'museumBrass', 0, -0.090, 0);
  // Dark obsidian-slate turned museum pedestal wall (y: -0.074 .. -0.018)
  addCyl(ctx, 0.278, 0.288, 0.056, 20, 'plinthDark', 0, -0.074, 0);
  // Upper chamfered museum brass bezel collar (y: -0.018 .. +0.002)
  addCyl(ctx, 0.282, 0.284, 0.018, 20, 'museumBrass', 0, -0.018, 0);
  // Recessed biome terrain inlay disc (top surface flush at y = 0.000!)
  addCyl(ctx, 0.268, 0.268, 0.014, 20, surfaceMat, 0, -0.014, 0);

  // 2. Sculpted Perimeter Biome Details (all safely outside r = 0.165 so landmarks at r <= 0.13 never clip!)
  switch (b) {
    case 'alpine':
      addTree(ctx, 'snowPine', -0.185, 0, 0.095, 1.05);
      addTree(ctx, 'snowPine', -0.155, 0, -0.145, 0.90);
      addTree(ctx, 'pine', 0.195, 0, -0.085, 0.95);
      addPoly(ctx, 'icosa', 0.026, 'granite', 0.175, 0.010, 0.115, 1.3, 0.72, 1.0);
      addPoly(ctx, 'icosa', 0.024, 'snow', -0.195, 0.006, -0.035, 1.4, 0.40, 1.2);
      break;

    case 'boreal':
      addTree(ctx, 'pine', -0.190, 0, 0.080, 1.15);
      addTree(ctx, 'pine', -0.150, 0, -0.150, 1.05);
      addTree(ctx, 'pine', 0.185, 0, -0.105, 1.10);
      addTree(ctx, 'pine', 0.175, 0, 0.115, 0.92);
      addPoly(ctx, 'icosa', 0.022, 'graniteLt', 0.035, 0.008, -0.205, 1.4, 0.60, 1.1);
      break;

    case 'desert':
      addDome(ctx, 0.056, 0.34, 10, 5, 'sandstone', -0.185, -0.002, 0.095);
      addDome(ctx, 0.048, 0.30, 10, 5, 'adobe', 0.182, -0.002, -0.105);
      addPoly(ctx, 'icosa', 0.024, 'roseStone', 0.188, 0.012, 0.088, 1.2, 0.85, 0.9);
      addTree(ctx, 'palm', -0.175, 0, -0.115, 1.05);
      break;

    case 'island':
      // Golden sandbar crescents & white wave crests + swaying palms
      addDome(ctx, 0.072, 0.22, 10, 4, 'sandLight', -0.175, -0.002, 0.092);
      addDome(ctx, 0.062, 0.20, 10, 4, 'sandLight', 0.178, -0.002, -0.098);
      addTree(ctx, 'palm', -0.182, 0.006, 0.094, 1.15);
      addTree(ctx, 'palm', 0.180, 0.005, -0.102, 1.05);
      addTorus(ctx, 0.235, 0.004, 4, 14, 'waterFoam', 0, 0.002, 0, HALF_PI, 0, 0.2, 1.15);
      addTorus(ctx, 0.220, 0.004, 4, 12, 'waterFoam', 0, 0.002, 0, HALF_PI, 0, 3.4, 1.10);
      break;

    case 'mediterranean':
      addTree(ctx, 'cypress', -0.192, 0, 0.075, 1.15);
      addTree(ctx, 'cypress', -0.168, 0, 0.125, 0.95);
      addTree(ctx, 'cypress', 0.188, 0, -0.088, 1.10);
      addPoly(ctx, 'icosa', 0.024, 'terracotta', 0.172, 0.008, 0.118, 1.4, 0.55, 1.1);
      addPoly(ctx, 'icosa', 0.020, 'limestone', -0.165, 0.008, -0.135, 1.3, 0.62, 1.0);
      break;

    case 'arctic':
    case 'polar':
      // Crisp glacial ice crystal shards & wind-sculpted snow drifts
      addCone(ctx, 0.024, 0.064, 5, 'iceBlue', -0.190, 0, 0.082, 0.12, 0.4, -0.15);
      addCone(ctx, 0.018, 0.048, 5, 'iceBlue', -0.165, 0, 0.112, -0.08, 1.1, 0.12);
      addCone(ctx, 0.022, 0.056, 5, 'iceBlue', 0.185, 0, -0.095, -0.10, 0.2, 0.14);
      addDome(ctx, 0.052, 0.32, 10, 5, 'snow', 0.172, -0.002, 0.112);
      addDome(ctx, 0.048, 0.28, 10, 5, 'snow', -0.168, -0.002, -0.126);
      break;

    case 'savanna':
      addTree(ctx, 'acacia', -0.188, 0, 0.088, 1.15);
      addTree(ctx, 'acacia', 0.182, 0, -0.105, 1.05);
      addPoly(ctx, 'icosa', 0.026, 'adobe', 0.175, 0.012, 0.112, 1.35, 0.72, 1.0);
      addPoly(ctx, 'icosa', 0.020, 'sandstone', -0.162, 0.008, -0.140, 1.25, 0.60, 1.1);
      break;

    case 'steppe':
      addDome(ctx, 0.052, 0.26, 10, 4, 'olive', -0.188, -0.002, 0.092);
      addPoly(ctx, 'icosa', 0.022, 'graniteLt', 0.185, 0.010, 0.096, 1.4, 0.65, 1.0);
      addPoly(ctx, 'icosa', 0.020, 'travertine', -0.165, 0.008, -0.132, 1.3, 0.60, 1.1);
      // Tiny stylized steppe yurt silhouette on the far horizon rim!
      addCyl(ctx, 0.022, 0.023, 0.016, 10, 'whitewash', 0.176, 0, -0.112);
      addCone(ctx, 0.024, 0.014, 10, 'marbleWarm', 0.176, 0.016, -0.112);
      break;

    case 'tropical':
      addTree(ctx, 'palm', -0.192, 0, 0.082, 1.15);
      addTree(ctx, 'tropical', -0.155, 0, -0.142, 1.15);
      addTree(ctx, 'tropical', 0.188, 0, -0.088, 1.10);
      addTree(ctx, 'palm', 0.168, 0, 0.128, 1.00);
      addCyl(ctx, 0.042, 0.044, 0.004, 10, 'turquoise', 0.022, -0.001, 0.205);
      break;

    case 'temperate':
    default:
      addTree(ctx, 'deciduous', -0.190, 0, 0.085, 1.15);
      addTree(ctx, 'deciduous', -0.155, 0, -0.145, 1.00);
      addTree(ctx, 'pine', 0.188, 0, -0.092, 1.05);
      addPoly(ctx, 'icosa', 0.020, 'graniteLt', 0.178, 0.008, 0.112, 1.35, 0.62, 1.1);
      break;
  }

  ctx.group.name = `biome_plinth_${b}`;
  ctx.group.userData.biome = b;
  if (scale !== 1) {
    ctx.group.scale.setScalar(scale);
  }
  return ctx.group;
}

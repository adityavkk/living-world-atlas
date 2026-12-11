import * as THREE from 'three';

import { BESPOKE_BUILDERS, ARCHETYPE_BUILDERS } from './models/registry.js';
import { getPoolName, makeCtx } from './models/primitives.js';
import { getLandmarkModelInfo } from './models/classifier.js';

export { getLandmarkModelInfo };
export { createBiomePlinth, resolveLandmarkPlinthBiome } from './models/plinths.js';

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
  const variant = info.variant || '';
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


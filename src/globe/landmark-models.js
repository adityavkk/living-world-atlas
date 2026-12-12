import { coralQuarter } from './models/coral-quarters.js';
import { gardenValley } from './models/garden-valleys.js';
import { mountainPark } from './models/mountain-parks.js';
import { sacredSite } from './models/sacred-sites.js';
import * as THREE from 'three';
import { islandProfile } from './models/island-profiles.js';
import { volcanicProfile } from './models/volcanic-profiles.js';
import { drylandProfile } from './models/dryland-profiles.js';
import { siteForm, sitePalette, siteProportions } from './models/site-forms.js';
import { mergeMeshBucketToGeometry } from './models/batching.js';

import { resolveLandmarkPlinthBiome } from './models/plinths.js';
import { BESPOKE_BUILDERS, ARCHETYPE_BUILDERS } from './models/registry.js';
import { getPoolName, makeCtx } from './models/primitives.js';
import { getLandmarkModelInfo } from './models/classifier.js';

export { getLandmarkModelInfo, resolveLandmarkPlinthBiome };
export { createBiomePlinth } from './models/plinths.js';

// Cached exact { topY, radius } metadata per detail+modelId(+biome) at scale=1
const MODEL_METRICS_CACHE = new Map();

// A local relief can supply its own ground, materials and proportions.
// These families need a per-site key even if two places share a biome.
// These models share their coordinate system with the full-screen scene.
// Retain their own materials as well as their exact proportions.
const landscapeBuilders = {
  adobe_citadel: coralQuarter,
  terraced_hills: gardenValley,
  alpine_peak: mountainPark, waterfall_canyon: mountainPark,
  pagoda_temple: sacredSite, cathedral_spire: sacredSite
};
const reliefBuilders = {
  alpine_peak: volcanicProfile, volcano_peak: volcanicProfile,
  desert_arch_dunes: drylandProfile, coral_atoll: islandProfile, coastal_lighthouse: islandProfile,
  waterfall_canyon: islandProfile, karst_caves: islandProfile
};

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
  const fit = Math.min(1, 0.16 / maxRad);
  return {
    fit,
    topY: Math.max(0.14, maxY * fit),
    radius: Math.max(0.06, maxRad * fit)
  };
}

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
    _globeOpaqueVertexMat.onBeforeCompile = shader => {
      const varying = 'varying vec2 vSurface;\n';
      shader.vertexShader = 'attribute vec2 surface;\n' + varying + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nvSurface = surface;'
      );
      shader.fragmentShader = varying + shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vSurface.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurface.y;');
    };
    _globeOpaqueVertexMat.userData.sharedAsset = true;
  }
  return _globeOpaqueVertexMat;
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
      opaqueGeo: mergeMeshBucketToGeometry(opaqueMeshes, true, true),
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
export function createLandmarkModel(landmark, country = null, opts = {}) {
  const detail = opts?.detail === 'diorama' ? 'diorama' : 'globe';
  const scale = Number.isFinite(Number(opts?.scale)) && Number(opts.scale) > 0 ? Number(opts.scale) : 1;
  const poolName = getPoolName(detail);

  const info = getLandmarkModelInfo(landmark, country);
  const biome = info.archetype === 'waterfall_canyon' ? resolveLandmarkPlinthBiome(landmark, country)
    : String(country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const variant = info.variant || '';
  const form = siteForm(info, landmark, country);
  // Country and name select local architecture or terrain within these forms.
  const profile = !info.isBespoke && reliefBuilders[info.archetype];
  const landscape = !info.isBespoke && landscapeBuilders[info.archetype];
  const siteSpecific = landscape || profile || ['glacier_fjord','geothermal_springs','salt_flat_mirror','adobe_citadel',
    'volcano_peak', 'modern_skyline', 'historic_hall', 'colonial_plaza', 'cathedral_spire',
    'lake_wetland', 'baobab_savanna', 'waterfall_canyon', 'fortress_castle', 'rainforest_canopy', 'alpine_peak', 'megalith_monoliths', 'karst_caves'].includes(info.archetype);
  const identity = siteSpecific ? [country?.iso2, landmark?.name] : [];
  const metricKey = JSON.stringify(info.isBespoke ? [detail, info.modelId] :
    [detail, info.archetype, biome, form, variant, ...identity]);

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
    ctx.form = form;
    ctx.country = country;
    ctx.landmark = landmark;
    const grounds = landscape && landscape(ctx);
    if (!info.isBespoke && !grounds) ctx.palette = sitePalette(info.modelId, form);
    const sculpted = grounds || (profile && profile(ctx));
    if (!sculpted) builder(ctx, { landmark, country, biome, detail, variant, form });
    if (!info.isBespoke && !sculpted) {
      // Apply one affine transform to the assembled pieces. Scaling local
      // axes individually would separate tilted rafters and cables.
      const { width, rise, depth } = siteProportions(info.modelId, form);
      const shape = new THREE.Matrix4().makeScale(width, rise, depth);
      for (const child of ctx.group.children) {
        if (child.matrixAutoUpdate) child.updateMatrix();
        child.matrixAutoUpdate = false;
        child.matrix.premultiply(shape);
      }
    }

    if (!metrics) {
      metrics = measureModelGroup(ctx.group);
      metrics.sculpted = !!sculpted;
      MODEL_METRICS_CACHE.set(metricKey, metrics);
    }

    // Enforce the measured footprint before baking, preserving proportions
    // and keeping the model clear of the plinth's perimeter planting.
    if (metrics.fit < 1) {
      for (const child of ctx.group.children) {
        if (!child.matrixAutoUpdate) {
          child.matrix.premultiply(new THREE.Matrix4().makeScale(metrics.fit, metrics.fit, metrics.fit));
          continue;
        }
        child.position.multiplyScalar(metrics.fit);
        child.scale.multiplyScalar(metrics.fit);
      }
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
  outGroup.userData.localRelief = metrics.sculpted;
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
    variant: info.variant || null,
    form,
    label: info.label,
    isBespoke: info.isBespoke,
    topY: metrics.topY * scale,
    radius: metrics.radius * scale,
    nightMaterials: outNightMaterials
  };
}

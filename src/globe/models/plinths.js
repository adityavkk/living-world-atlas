import { getLandmarkModelInfo } from './classifier.js';

import { HALF_PI, getPoolName, makeCtx, addCyl, addCone, addDome, addTorus, addPoly, addTree } from './primitives.js';
import { stripDiacritics } from './variants.js';

// Warm Lit Museum Biome Plinth Factory: createBiomePlinth()
// Compact sculptural radius = 0.210 (monument fills ~65–75% of stage!),
// height = 0.048 (y: -0.048..0.000), warm brushed brass & lit travertine-slate!
// =============================================================================

const BIOME_SURFACE_MATS = {
  coast:         'oceanDeep',
  dunes:         'sandLight',
  park:          'olive',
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
  'richat_structure', 'tree_of_life', 'nazca_lines', 'uluru_rock', 'darvaza_crater', 'petra_treasury', 'giza_pyramids',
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
    if (/skellig michael/.test(cleanName)) return 'coast';
    if (/taipei 101|odesa opera/.test(cleanName)) return 'park';
    if (/gishora/.test(cleanName)) return 'park';
    if (info.variant === 'savanna_massif') return 'savanna';
    if (info.variant === 'steppe_ridge') return 'steppe';
    if (/shaki khans|bratislava castle|yerevan cascade|maputo central/.test(cleanName)) return 'park';
    if (info.archetype === 'coastal_dunes') return 'dunes';
    if (/isfahan|masada|mogao caves|itchan kala|lake turkana/.test(cleanName)) return 'desert';
    if (/pula roman|byblos|kato paphos|valletta grand|suomenlinna|bryggen|nyhavn|providence island|malabo historic/.test(cleanName)) return 'coast';
    if (info.modelId === 'taj_mahal' || info.archetype === 'lowland_palace' || /lahore fort/.test(cleanName)) return 'park';
    if (info.archetype === 'coral_atoll') return 'island';
    if (info.variant === 'snowy' || info.variant === 'alpine' || info.variant?.startsWith('alpine_')) return 'alpine';
    if (info.variant === 'tropical' || ['walkway', 'palm_grove', 'mist_forest', 'botanic'].includes(info.variant)) return 'tropical';
    if (info.variant === 'mangrove' && raw !== 'desert') return 'tropical';
    if (info.variant === 'arctic_cabin') return 'arctic';
    if (info.variant === 'blue_medina') return 'mediterranean';
    if (info.variant === 'old_town') return 'temperate';
    if (info.variant === 'temperate') return 'temperate';
    if (info.variant === 'dry_scrub') return 'desert';
    if (info.variant === 'highland') return 'alpine';
    if (info.variant === 'wooded') return Math.abs(landmark.lat) > 55 ? 'boreal' : 'park';
    if (info.archetype === 'baobab_savanna') return 'savanna';
    if (info.modelId === 'moraine_lake' || info.variant === 'upland') return 'alpine';
    if (info.modelId === 'milford_sound' || info.modelId === 'isle_of_skye') return 'coast';
    if (info.modelId === 'geiranger' || info.modelId === 'lofoten') return 'coast';
    if (info.archetype === 'glacier_fjord') return 'arctic';
    if (info.archetype === 'coastal_lighthouse' || /sydney opera|twelve apostles|floating torii|itsukushima|golden gate bridge|giant.s causeway|mont-saint-michel|santorini|venice grand|tower of london|rapa nui|great barrier reef|ha long bay|komodo|galapagos/.test(cleanName)) return 'coast';
    if (/mount damavand|kirkjufell|mount everest|sagarmatha|matterhorn|kilimanjaro|dolomites|moraine lake|cradle mountain|torres del paine|potala palace/.test(cleanName)) return 'alpine';
    if (/chichen itza|palenque|kakadu|iguazu|monarch butterfly|angkor wat|batad|chocolate hills|mayon volcano|alishan|filfil greenbelt/.test(cleanName)) return 'tropical';
    if (/teotihuacan|monte alban|cusco|machu picchu|lake titicaca|lake sevan|mount fuji|vatican gardens/.test(cleanName)) return 'park';
    if (/giza|abu simbel|mero[eë]|persepolis|samarra|babylon|fish river canyon|charyn canyon|socotra/.test(cleanName)) return 'desert';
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
 * Radius = 0.210, top surface flush at y = 0, warm lit travertine-slate & brushed brass rim
 * extending cleanly down to y = -0.048 (NEVER renders black!).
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
  const segs = ctx.hi ? 80 : 28;

  // Turned slate base with narrow brass inlays and a recessed shadow line.
  addCyl(ctx, 0.204, 0.210, 0.006, segs, 'plinthShadow', 0, -0.048, 0);
  addCyl(ctx, 0.202, 0.205, 0.003, segs, 'museumBrass', 0, -0.042, 0);
  addCyl(ctx, 0.199, 0.202, 0.025, segs, 'plinthWall', 0, -0.039, 0);
  addCyl(ctx, 0.202, 0.199, 0.006, segs, 'plinthShadow', 0, -0.014, 0);
  addCyl(ctx, 0.203, 0.205, 0.007, segs, 'museumBrass', 0, -0.008, 0);
  addTorus(ctx, 0.196, 0.0015, 6, segs, 'museumBrass', 0, 0, 0, HALF_PI);
  addTorus(ctx, 0.200, 0.0009, 5, segs, 'museumBrass', 0, -0.018, 0, HALF_PI);
  // Recessed biome terrain inlay disc (top surface flush at y = 0.000!)
  addCyl(ctx, 0.194, 0.194, 0.012, segs, surfaceMat, 0, -0.012, 0);

  // 2. Delicate Perimeter Biome Framing (all cleanly outside r >= 0.165 so hero monuments up to r = 0.150 never clip!)
  switch (b) {
    case 'coast':
    case 'dunes':
    case 'park':
      // Shoreline and formal garden builders supply their own vegetation.
      break;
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

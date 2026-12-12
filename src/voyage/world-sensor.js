import * as THREE from 'three';
import {
  GLOBE_RADIUS,
  haversineKm,
  compassBearing
} from '../globe/globe-engine.js';
import {
  PHYSICAL_FEATURES,
  HYDROGRAPHY_KINDS,
  LANDFORM_KINDS
} from '../data/physical-features.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const EARTH_RADIUS_KM = 6371;
const KM_PER_DEG = (Math.PI * EARTH_RADIUS_KM) / 180; // ~111.195 km

// Spatial Grid Constants (10° × 10° buckets => 18 lat rows × 36 lon cols = 648 flat cells)
const GRID_CELL_DEG = 10;
const GRID_LAT_BINS = 18;
const GRID_LON_BINS = 36;
const GRID_CELL_COUNT = GRID_LAT_BINS * GRID_LON_BINS;

// Horizon Landmark Beacon Pool Constants
const BEACON_POOL_SIZE = 7;
const BEACON_RADIUS = GLOBE_RADIUS + 0.022;
const BEACON_QUERY_DEG = 14.0;
const BEACON_REFRESH_SEC = 0.12;
const BEACON_MOVE_REFRESH_DEG = 0.35;

// Proximity & Sighting Thresholds
const HARBOR_MAX_KM = 420;
const OVERLAND_LANDMARK_MAX_KM = 450;
const SIGHTING_LANDMARK_MAX_KM = 550;
const SIGHTING_AHEAD_MAX_DEG = 45;
const SIGHTING_ABEAM_MAX_DEG = 105;
const COASTAL_ZONE_AUDIO_KM = 260;
const OPEN_OCEAN_RESET_KM = 390;

// Rate-Limiting Cooldowns (calm, meditative pacing)
const GLOBAL_WHISPER_COOLDOWN_SEC = 7.0;
const FEATURE_COOLDOWN_SEC = 90.0;
const ZONE_CHANGE_COOLDOWN_SEC = 4.0;

// Matches Living World Atlas landmark kind palette
const LANDMARK_KIND_COLORS = Object.freeze({
  natural: 0x34d399,  // Emerald
  heritage: 0xf5be58, // Antique Gold
  city: 0x38bdf8,     // Ocean Cyan
  culture: 0xfb7185,  // Warm Coral
  wildlife: 0xfb923c  // Amber
});

const LANDMARK_KIND_ICONS = Object.freeze({
  natural: '🏔',
  heritage: '🏛',
  city: '🏙',
  culture: '🎭',
  wildlife: '🦅'
});

// 6 Major Oceans indexed alongside the 78 physical features so mid-ocean HUD always shows accurate water
export const MAJOR_OCEANS = Object.freeze([
  { id: 'pacific_ocean', name: 'Pacific Ocean', kind: 'ocean', lat: 20.0, lon: -155.0, priority: 6 },
  { id: 'south_pacific', name: 'South Pacific', kind: 'ocean', lat: -22.0, lon: -140.0, priority: 6 },
  { id: 'atlantic_ocean', name: 'Atlantic Ocean', kind: 'ocean', lat: 18.0, lon: -38.0, priority: 6 },
  { id: 'indian_ocean', name: 'Indian Ocean', kind: 'ocean', lat: -18.0, lon: 78.0, priority: 6 },
  { id: 'arctic_ocean', name: 'Arctic Ocean', kind: 'ocean', lat: 80.0, lon: 0.0, priority: 6 },
  { id: 'southern_ocean', name: 'Southern Ocean', kind: 'ocean', lat: -65.0, lon: 20.0, priority: 6 }
]);

// Realistic effective proximity radii (km) for physical features
const FEATURE_RADIUS_KM = Object.freeze({
  // Straits, Canals & Reefs
  strait_of_gibraltar: 260,
  bosphorus: 220,
  suez_canal: 240,
  panama_canal: 240,
  strait_of_hormuz: 260,
  strait_of_malacca: 420,
  bering_strait: 380,
  drake_passage: 650,
  great_barrier_reef: 560,

  // Seas & Lakes
  mediterranean_sea: 1350,
  caribbean_sea: 1100,
  arabian_sea: 1200,
  bay_of_bengal: 1050,
  south_china_sea: 1080,
  coral_sea: 1020,
  tasman_sea: 960,
  bering_sea: 1000,
  gulf_of_mexico: 820,
  red_sea: 680,
  sea_of_japan: 660,
  black_sea: 520,
  baltic_sea: 540,
  north_sea: 540,
  caspian_sea: 560,
  persian_gulf: 420,
  lake_victoria: 320,
  lake_baikal: 360,
  lake_titicaca: 280,

  // Major Landforms & Rivers
  sahara: 1650,
  siberia: 1550,
  amazon_basin: 1350,
  andes: 1150,
  himalayas: 950,
  rocky_mountains: 960,
  tibetan_plateau: 880,
  arabian_desert: 880,
  amazon_river: 860,
  congo_basin: 820,
  gobi_desert: 430,
  ural_mountains: 760,
  patagonia: 740,
  great_victoria_desert: 740,
  nile_river: 720,
  great_dividing_range: 700,
  mississippi_river: 660,
  appalachian_mountains: 650,
  kalahari_desert: 640,
  taklamakan_desert: 600,
  yangtze_river: 600,
  atlas_mountains: 580,
  ganges_river: 580,
  volga_river: 560,
  great_rift_valley: 580,
  alps: 440,
  caucasus: 420,
  southern_alps: 360,
  pyrenees: 300,
  rhine_river: 320
});

const DEFAULT_KIND_RADIUS_KM = Object.freeze({
  strait: 260,
  reef: 480,
  lake: 300,
  sea: 680,
  river: 480,
  mountain: 520,
  plateau: 580,
  desert: 620,
  basin: 700,
  ocean: 4000
});

// Evocative National Geographic subtitles for legendary features
const FEATURE_SUBTITLES = Object.freeze({
  strait_of_gibraltar: 'Gateway between Atlantic & Mediterranean',
  suez_canal: 'Maritime link between Mediterranean & Red Sea',
  panama_canal: 'Interoceanic bridge between Atlantic & Pacific',
  strait_of_malacca: 'Historic spice passage of Southeast Asia',
  bosphorus: 'Strait dividing Europe & Asia at Istanbul',
  strait_of_hormuz: 'Gateway between the Persian Gulf & Arabian Sea',
  bering_strait: 'Subarctic narrows between Asia & North America',
  drake_passage: 'Tempestuous waters between Cape Horn & Antarctica',
  great_barrier_reef: 'Earth’s largest living coral reef system · Australia',
  mediterranean_sea: 'Cradle of ancient maritime civilizations',
  red_sea: 'Coral-lined rift sea between Africa & Arabia',
  caribbean_sea: 'Turquoise trade-wind sea of the Antilles',
  coral_sea: 'Warm reef-studded waters of the Southwest Pacific',
  tasman_sea: 'Westerly sea between Australia & New Zealand',
  sea_of_japan: 'Deep marginal sea of Northeast Asia',
  south_china_sea: 'Monsoon sea of archipelagos & trade lanes',
  arabian_sea: 'Historic dhow route of the Indian Ocean',
  bay_of_bengal: 'Great tropical bay bordered by the Ganges delta',
  north_sea: 'Tidal shelf sea of Northern Europe',
  baltic_sea: 'Brackish northern sea of archipelagos & amber',
  black_sea: 'Inland sea linking Eastern Europe & Anatolia',
  caspian_sea: 'Earth’s largest enclosed inland sea',
  bering_sea: 'Subarctic gateway of the North Pacific',
  lake_victoria: 'Great tropical lake at the source of the White Nile',
  lake_baikal: 'Earth’s deepest ancient freshwater rift lake',
  lake_titicaca: 'High-altitude Andean sky lake',
  himalayas: 'Roof of the World · Asia',
  andes: 'Longest continental mountain chain · South America',
  alps: 'Glaciated granite peaks of Central Europe',
  rocky_mountains: 'Continental divide of North America',
  atlas_mountains: 'High peaks rising above the Maghreb · North Africa',
  tibetan_plateau: 'Highland plateau of Central Asia',
  southern_alps: 'Glacial spine of New Zealand’s South Island',
  karakoram: 'Towering glacier peaks of High Asia',
  caucasus: 'Alpine crest between the Black & Caspian Seas',
  pyrenees: 'Mountain frontier between Iberia & France',
  ural_mountains: 'Historic ridge dividing Europe & Asia',
  ethiopian_highlands: 'Volcanic roof of the Horn of Africa',
  drakensberg: 'Escarpment peaks of Southern Africa',
  sahara: 'Vast golden ergs & ancient caravan trails · Africa',
  gobi_desert: 'Wind-carved steppe & dunes of East Asia',
  arabian_desert: 'Red sand seas of the Arabian Peninsula',
  atacama_desert: 'High-altitude desert beneath crystalline skies · Chile',
  kalahari_desert: 'Savanna sands of Southern Africa',
  namib_desert: 'Coastal dunes meeting the Atlantic mist',
  patagonia: 'Windswept fjords & steppe of southern South America',
  amazon_basin: 'Earth’s largest tropical rainforest watershed',
  congo_basin: 'Equatorial emerald canopy of Central Africa',
  great_rift_valley: 'Tectonic cradle of lakes & volcanoes · East Africa',
  siberia: 'Vast boreal taiga & tundra of Northern Asia',
  amazon_river: 'Earth’s mightiest river system · South America',
  nile_river: 'Ancient lifeblood of Northeast Africa',
  yangtze_river: 'Great winding river of East Asia',
  mississippi_river: 'Broad arterial river of North America',
  danube_river: 'Historic river crossing ten European nations',
  mekong_river: 'Monsoon river of Southeast Asia',
  ganges_river: 'Sacred Himalayan river of South Asia',
  congo_river: 'Deep equatorial river of Central Africa',
  volga_river: 'Longest river of Europe',
  tigris_euphrates: 'Twin rivers of ancient Mesopotamia'
});

const NO_ARTICLE_NAMES = new Set(['Patagonia', 'Siberia']);

// Major landforms prioritized for atmospheric overflight whispers
const FEATURED_LANDFORM_WHISPERS = new Set([
  'himalayas',
  'sahara',
  'andes',
  'alps',
  'amazon_river',
  'nile_river',
  'rocky_mountains',
  'atlas_mountains',
  'tibetan_plateau',
  'gobi_desert',
  'arabian_desert',
  'atacama_desert',
  'patagonia',
  'amazon_basin',
  'congo_basin',
  'great_rift_valley',
  'southern_alps',
  'karakoram',
  'caucasus',
  'danube_river',
  'ganges_river',
  'yangtze_river',
  'mississippi_river',
  'mekong_river',
  'siberia',
  'kalahari_desert'
]);

// Overseas autonomous territories that map to a sovereign Atlas nation when far from metropolitan borders
const EXTRA_HARBOR_ANCHORS = Object.freeze([
  { iso2: 'DK', lat: 64.18, lon: -51.72, label: 'Nuuk · Greenland Coast' },
  { iso2: 'DK', lat: 60.72, lon: -46.03, label: 'Qaqortoq · South Greenland' },
  { iso2: 'DK', lat: 69.22, lon: -51.10, label: 'Ilulissat · Disko Bay' }
]);

// Pre-computed unit vectors for 12-point ring harbor probe (angles every 30°)
const RING_PROBE_DIRS = Object.freeze(
  Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30) * DEG2RAD;
    return { cosA: Math.cos(a), sinA: Math.sin(a) };
  })
);

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function wrapLon(lon) {
  let l = ((lon + 180) % 360 + 360) % 360 - 180;
  if (l === -180 && lon > 0) l = 180;
  return l;
}

function latLonToUnitXYZ(lat, lon, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  out.x = -sinT * Math.cos(phi);
  out.y = Math.cos(theta);
  out.z = sinT * Math.sin(phi);
  return out;
}

function latLonToVec3Into(lat, lon, radius, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  out.set(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
  return out;
}

function latBinOf(lat) {
  return clamp(Math.floor((lat + 90) / GRID_CELL_DEG), 0, GRID_LAT_BINS - 1);
}

function lonBinOf(lon) {
  return ((Math.floor((wrapLon(lon) + 180) / GRID_CELL_DEG) % GRID_LON_BINS) + GRID_LON_BINS) % GRID_LON_BINS;
}

function angularDistDegFromDot(dot) {
  return Math.acos(clamp(dot, -1, 1)) * RAD2DEG;
}

function angleDiffDeg(a, b) {
  let d = ((a - b) % 360 + 540) % 360 - 180;
  return Math.abs(d);
}

function withArticle(name) {
  if (!name) return '';
  if (NO_ARTICLE_NAMES.has(name) || /^the\s/i.test(name) || /^lake\s/i.test(name) || /^mount\s/i.test(name)) {
    return name;
  }
  return `the ${name}`;
}

function defaultFeatureSubtitle(feat) {
  switch (feat.kind) {
    case 'strait':
      return 'Historic maritime passage';
    case 'reef':
      return 'Living marine reef ecosystem';
    case 'sea':
      return 'Regional maritime basin';
    case 'lake':
      return 'Great inland freshwater basin';
    case 'mountain':
      return 'Major alpine mountain range';
    case 'plateau':
      return 'Highland continental plateau';
    case 'desert':
      return 'Arid continental expanse';
    case 'river':
      return 'Great continental river watershed';
    case 'basin':
      return 'Major continental watershed basin';
    default:
      return 'Iconic Earth landform';
  }
}

/**
 * Planetary meteorological wind belts matching VOYAGE_DESIGN.md Section 5.1.
 */
export function getWindBeltAtLat(lat) {
  const absLat = Math.abs(lat);
  if (absLat < 5) {
    return {
      id: 'doldrums',
      name: 'Equatorial Doldrums',
      shortName: 'Doldrums',
      subtitle: 'Calm tropical convergence along the Equator'
    };
  }
  if (absLat < 30) {
    return lat >= 0
      ? {
          id: 'ne_trades',
          name: 'Northeast Trade Winds',
          shortName: 'Trade Winds',
          subtitle: 'Steady easterly winds of the northern tropical seas'
        }
      : {
          id: 'se_trades',
          name: 'Southeast Trade Winds',
          shortName: 'Trade Winds',
          subtitle: 'Steady easterly winds of the southern tropical seas'
        };
  }
  if (absLat < 35) {
    return {
      id: 'horse_latitudes',
      name: 'Horse Latitudes',
      shortName: 'Horse Latitudes',
      subtitle: 'Serene subtropical high-pressure belt'
    };
  }
  if (absLat < 60) {
    if (lat <= -40 && lat > -52) {
      return {
        id: 'roaring_forties',
        name: 'Roaring Forties',
        shortName: 'Roaring Forties',
        subtitle: 'Strong westerly winds of the Southern Ocean'
      };
    }
    if (lat <= -52) {
      return {
        id: 'furious_fifties',
        name: 'Furious Fifties',
        shortName: 'Furious Fifties',
        subtitle: 'Brisk subantarctic westerlies of the Southern Ocean'
      };
    }
    return {
      id: 'westerlies',
      name: 'Prevailing Westerlies',
      shortName: 'Westerlies',
      subtitle: 'Temperate westerly currents across mid-latitudes'
    };
  }
  return {
    id: 'polar_easterlies',
    name: 'Polar Easterlies',
    shortName: 'Polar Easterlies',
    subtitle: 'Crisp high-latitude winds beneath polar skies'
  };
}

/**
 * Exact geographically accurate fallback ocean basin classifier for any (lat, lon) on Earth.
 * Always returns one of the 6 major oceans:
 *   Pacific Ocean | South Pacific | Atlantic Ocean | Indian Ocean | Arctic Ocean | Southern Ocean
 */
function resolveMajorOceanName(lat, lon) {
  const wLon = wrapLon(lon);

  // 0. Iconic enclosed/marginal sea basins for pinpoint geographic accuracy
  if (lat >= 40.9 && lat <= 47.3 && wLon >= 27.4 && wLon <= 41.8) {
    return 'Black Sea';
  }
  if (lat >= 30.0 && lat <= 45.8 && wLon >= -5.35 && wLon <= 36.4) {
    return 'Mediterranean Sea';
  }
  if (lat >= 12.4 && lat <= 30.0 && wLon >= 32.3 && wLon <= 43.6) {
    return 'Red Sea';
  }
  if (lat >= 18.0 && lat <= 30.5 && wLon >= -98.0 && wLon <= -81.0) {
    return 'Gulf of Mexico';
  }
  if (lat >= 9.0 && lat <= 22.0 && wLon >= -88.0 && wLon <= -60.0) {
    return 'Caribbean Sea';
  }

  // 1. Arctic Ocean
  if (lat >= 66.5) {
    // Keep Norwegian Sea / Iceland corridor Atlantic up to ~69°N
    if (lat < 69.5 && wLon >= -28 && wLon <= 18) {
      return 'Atlantic Ocean';
    }
    return 'Arctic Ocean';
  }

  // 2. Southern Ocean
  if (lat <= -58.0) {
    return 'Southern Ocean';
  }

  // 3. Indian Ocean (between Cape Agulhas 20°E and the Malay/Indonesian/Tasmanian divide)
  if (lat < 30.5 && wLon >= 20.0 && wLon <= 146.9) {
    if (lat >= 0) {
      if (wLon <= 101.0) return 'Indian Ocean';
    } else if (lat >= -10.5) {
      // Sumatra -> Java -> Timor divide
      const divideLon = 104.5 + (-lat) * 2.4;
      if (wLon <= divideLon) return 'Indian Ocean';
    } else if (lat >= -44.0) {
      // Cape York (142°E) to Tasmania (146.9°E)
      if (wLon <= 142.5) return 'Indian Ocean';
    } else {
      // South of Tasmania
      return 'Indian Ocean';
    }
  }

  // 4. Atlantic Ocean (Americas eastern divide to Cape Agulhas 20°E / Europe)
  let americasDivideLon = -70.0;
  if (lat >= 18.0) {
    // East of Mexico/North America continental divide
    americasDivideLon = -98.0;
  } else if (lat >= 9.0) {
    // Central American isthmus from Mexico (-96 at 18°N) to Panama (-80 at 9°N)
    americasDivideLon = -80.0 - (lat - 9.0) * 1.8;
  } else if (lat >= -15.0) {
    // Colombia/Ecuador/Peru Pacific coast
    americasDivideLon = -80.0 + (9.0 - lat) * 0.4;
  } else {
    // Chile / Cape Horn meridian
    americasDivideLon = -67.3;
  }

  if (wLon >= americasDivideLon && wLon < 20.0) {
    return 'Atlantic Ocean';
  }
  // Eastern Mediterranean / Baltic / Nordic edge fallback
  if (lat >= 30.5 && wLon >= 20.0 && wLon <= 42.0) {
    return 'Atlantic Ocean';
  }

  // 5 & 6. Pacific Ocean vs South Pacific
  return lat < -2.0 ? 'South Pacific' : 'Pacific Ocean';
}

/**
 * WorldSensor — Real-time zero-GC geographic, landmark, harbor & horizon-beacon sensor
 * across all 197 sovereign nations, Western Sahara, 988 landmarks, 78 physical features, and 6 oceans.
 */
export class WorldSensor {
  constructor(globeEngine, countries = [], scene = null, callbacks = {}) {
    this.globe = globeEngine || null;
    this.countries = Array.isArray(countries) && countries.length
      ? countries
      : (Array.isArray(globeEngine?.countries) ? globeEngine.countries : []);
    this.scene = scene || globeEngine?.getWorldRefs?.()?.scene || globeEngine?.scene || null;
    this.callbacks = callbacks || {};

    this.countryByIso = new Map();
    for (const c of this.countries) {
      if (c?.iso2) {
        this.countryByIso.set(String(c.iso2).toUpperCase(), c);
      }
    }

    // 10°×10° flat spatial grid arrays (648 cells each)
    this._landmarkGrid = Array.from({ length: GRID_CELL_COUNT }, () => []);
    this._nationGrid = Array.from({ length: GRID_CELL_COUNT }, () => []);
    this._featureGrid = Array.from({ length: GRID_CELL_COUNT }, () => []);

    this._allLandmarks = [];
    this._landmarksByIso = new Map();
    this._allFeatures = [];
    this._nationPointCount = 0;

    // Pre-allocated scratch structures (zero per-frame allocations)
    this._craftUnit = { x: 0, y: 0, z: 0 };
    this._tmpPos = new THREE.Vector3();
    this._tmpNormal = new THREE.Vector3();
    this._upAxis = new THREE.Vector3(0, 1, 0);

    // Pre-allocated candidate pools for spatial queries
    this._candLandmarks = [];
    this._candLandmarkDists = [];
    this._candLandmarkDots = [];
    this._visibleLandmarks = [];

    // Reusable sense return objects
    this._portScratch = {
      country: null,
      iso2: '',
      distanceKm: 0,
      bearingDeg: 0,
      cardinal: '',
      arrow: '',
      nearestLandmark: null,
      targetLat: 0,
      targetLon: 0,
      isDirectOverflight: false
    };
    this._secondaryPortScratch = {
      country: null,
      iso2: '',
      distanceKm: 0
    };
    this._nearbyLandmarkScratch = {
      id: '',
      name: '',
      lat: 0,
      lon: 0,
      kind: 'heritage',
      tagline: '',
      detail: '',
      state: '',
      iso2: '',
      countryName: '',
      landmarkIndex: 0,
      distanceKm: 0,
      bearingDeg: 0,
      cardinal: ''
    };
    this._nearbyFeatureScratch = {
      id: '',
      name: '',
      kind: 'sea',
      lat: 0,
      lon: 0,
      priority: 0,
      distanceKm: 0
    };
    this._disputedScratch = {
      id: 'EH',
      iso2: 'EH',
      name: 'Western Sahara',
      status: 'Disputed Territory'
    };
    this._sense = {
      locationTitle: 'Atlantic Ocean',
      locationSubtitle: '',
      currentCountry: null,
      disputedTerritory: null,
      nearbyPort: null,
      dockableCountry: null,
      nearbyLandmark: null,
      waterBodyName: 'Atlantic Ocean',
      landformName: null,
      nearbyFeature: null,
      visibleLandmarks: this._visibleLandmarks,
      windBelt: getWindBeltAtLat(35)
    };

    // Refresh & rate-limiting state
    this._lastRefreshSec = -Infinity;
    this._lastQueryLat = 999;
    this._lastQueryLon = 999;
    this._lastQueryOverWater = null;
    this._initialized = false;
    this._bootLat = 0;
    this._bootLon = 0;
    this._hasMovedFromBoot = false;

    this._lastWhisperSec = -Infinity;
    this._featureCooldowns = new Map();
    this._lastWindBeltId = null;
    this._lastWindBeltLat = 0;
    this._lastZoneIso2 = null;
    this._lastZoneChangeSec = -Infinity;

    // 3D Landmark Horizon Beacon Pool (16 pooled beacons, zero per-frame allocations)
    this._beaconRoot = null;
    this._beaconGeos = [];
    this._beacons = [];
    this._disposed = false;

    // Build all indices and GPU beacon pool once at construction
    this._buildSpatialIndices();
    this._initBeaconPool();
  }

  _insertIntoGrid(grid, lat, lon, record) {
    const idx = latBinOf(lat) * GRID_LON_BINS + lonBinOf(lon);
    grid[idx].push(record);
  }

  _buildSpatialIndices() {
    const unitTmp = { x: 0, y: 0, z: 0 };

    // 1. Pre-index all 988 real landmarks from countries
    for (const country of this.countries) {
      if (!country?.iso2) continue;
      const iso2 = String(country.iso2).toUpperCase();
      const lms = Array.isArray(country.landmarks) ? country.landmarks : [];
      const isoList = [];

      for (let i = 0; i < lms.length; i++) {
        const lm = lms[i];
        const lat = Number(lm?.lat);
        const lon = Number(lm?.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

        latLonToUnitXYZ(lat, lon, unitTmp);
        const rec = {
          id: lm.id || `${iso2}:${i}`,
          name: lm.name || 'Landmark',
          lat,
          lon,
          kind: lm.kind || 'heritage',
          tagline: lm.tagline || '',
          detail: lm.detail || '',
          state: lm.state || '',
          iso2,
          countryName: country.name || iso2,
          landmarkIndex: i,
          nx: unitTmp.x,
          ny: unitTmp.y,
          nz: unitTmp.z
        };
        this._allLandmarks.push(rec);
        isoList.push(rec);
        this._insertIntoGrid(this._landmarkGrid, lat, lon, rec);
      }

      this._landmarksByIso.set(iso2, isoList);
    }

    // 2. Pre-index all 197 nations (capitals, centroids & sampled coastal polygon vertices)
    const geoByIso = this.globe?.geoByIso || this.globe?.getWorldRefs?.()?.geoByIso || null;
    const addNationAnchor = (iso2, country, lat, lon, isCapital = false) => {
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
      latLonToUnitXYZ(lat, lon, unitTmp);
      const rec = {
        iso2,
        country,
        area: Number(country.area) || 100000,
        lat,
        lon,
        isCapital,
        nx: unitTmp.x,
        ny: unitTmp.y,
        nz: unitTmp.z
      };
      this._insertIntoGrid(this._nationGrid, lat, lon, rec);
      this._nationPointCount++;
    };

    for (const country of this.countries) {
      if (!country?.iso2) continue;
      const iso2 = String(country.iso2).toUpperCase();
      if (Number.isFinite(country.capitalLat) && Number.isFinite(country.capitalLon)) {
        addNationAnchor(iso2, country, country.capitalLat, country.capitalLon, true);
      }
      if (Number.isFinite(country.lat) && Number.isFinite(country.lon)) {
        addNationAnchor(iso2, country, country.lat, country.lon, false);
      }

      // Sample coastal outer-ring polygon points every ~0.55° so large nations and archipelagos
      // (Japan, Greece, Indonesia, Chile, Norway, USA, Fiji, Iceland, etc.) report exact coast proximity!
      const geoRec = geoByIso?.get?.(iso2);
      if (geoRec && Array.isArray(geoRec.polygons)) {
        for (const poly of geoRec.polygons) {
          const pts = poly?.rings?.[0]?.pts;
          if (!Array.isArray(pts) || pts.length === 0) continue;

          let lastLat = 999;
          let lastLon = 999;
          for (let i = 0; i < pts.length; i++) {
            const pt = pts[i];
            const pLon = pt[0];
            const pLat = pt[1];
            if (!Number.isFinite(pLat) || !Number.isFinite(pLon)) continue;
            const dLat = Math.abs(pLat - lastLat);
            let dLon = Math.abs(pLon - lastLon);
            if (dLon > 180) dLon = 360 - dLon;
            if (i === 0 || dLat >= 0.55 || dLon >= 0.65) {
              addNationAnchor(iso2, country, pLat, pLon, false);
              lastLat = pLat;
              lastLon = pLon;
            }
          }
        }
      }
    }

    // Add overseas autonomous territory coastal anchors (e.g., Greenland coast -> Kingdom of Denmark)
    for (const extra of EXTRA_HARBOR_ANCHORS) {
      const c = this.countryByIso.get(extra.iso2);
      if (c) {
        addNationAnchor(extra.iso2, c, extra.lat, extra.lon, false);
      }
    }

    // 3. Pre-index all 78 physical features + 6 major oceans
    const indexFeature = (feat) => {
      const lat = Number(feat.lat);
      const lon = Number(feat.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
      latLonToUnitXYZ(lat, lon, unitTmp);
      const radiusKm = FEATURE_RADIUS_KM[feat.id] || DEFAULT_KIND_RADIUS_KM[feat.kind] || 500;
      const rec = {
        id: feat.id,
        name: feat.name,
        kind: feat.kind,
        lat,
        lon,
        priority: feat.priority || 5,
        radiusKm,
        isHydro: HYDROGRAPHY_KINDS.has(feat.kind) || feat.kind === 'ocean',
        isLandform: LANDFORM_KINDS.has(feat.kind) || feat.kind === 'river',
        isWaterBody: feat.kind === 'sea' || feat.kind === 'strait' || feat.kind === 'reef' || feat.kind === 'lake',
        nx: unitTmp.x,
        ny: unitTmp.y,
        nz: unitTmp.z
      };
      this._allFeatures.push(rec);
      this._insertIntoGrid(this._featureGrid, lat, lon, rec);
    };

    for (const feat of PHYSICAL_FEATURES) {
      indexFeature(feat);
    }
    for (const ocean of MAJOR_OCEANS) {
      indexFeature(ocean);
    }
  }

  _initBeaconPool() {
    if (!this.scene) return;

    this._beaconRoot = new THREE.Group();
    this._beaconRoot.name = 'VoyageHorizonBeacons';

    // Shared ultra-lightweight jewel-scale cartographic pin geometries (zero per-frame allocation)
    const spireGeo = new THREE.CylinderGeometry(0.0014, 0.0052, 0.092, 6, 1, true);
    spireGeo.translate(0, 0.046, 0);

    const orbGeo = new THREE.OctahedronGeometry(0.012, 0);

    const ringGeo = new THREE.RingGeometry(0.014, 0.023, 20);
    ringGeo.rotateX(-Math.PI * 0.5);
    ringGeo.translate(0, 0.005, 0);

    this._beaconGeos.push(spireGeo, orbGeo, ringGeo);
    this._beaconsEnabled = true;

    for (let i = 0; i < BEACON_POOL_SIZE; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const spireMat = new THREE.MeshBasicMaterial({
        color: 0xf5be58,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const spire = new THREE.Mesh(spireGeo, spireMat);
      spire.renderOrder = 14;
      group.add(spire);

      const orbMat = new THREE.MeshBasicMaterial({
        color: 0xf5be58,
        transparent: true,
        opacity: 0.88,
        depthWrite: false
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(0, 0.095, 0);
      orb.renderOrder = 15;
      group.add(orb);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf5be58,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.renderOrder = 13;
      group.add(ring);

      this._beaconRoot.add(group);
      this._beacons.push({
        screen: new THREE.Vector3(),
        group,
        spire,
        orb,
        ring,
        spireMat,
        orbMat,
        ringMat,
        active: false,
        distDeg: 99,
        phase: (i * 0.73) % (Math.PI * 2),
        landmark: null
      });
    }

    this.scene.add(this._beaconRoot);
  }

  /**
   * Zero-GC spatial cell iterator over a 10°×10° flat grid with antimeridian & polar safety.
   */
  _forEachCellInRadius(grid, lat, lon, radiusDeg, visitor) {
    const centerLatBin = latBinOf(lat);
    const centerLonBin = lonBinOf(lon);
    const latStep = Math.ceil(radiusDeg / GRID_CELL_DEG);
    const cosLat = Math.max(0.14, Math.cos(lat * DEG2RAD));
    const lonSpanDeg = Math.min(180, radiusDeg / cosLat);
    const lonStep = Math.min(18, Math.ceil(lonSpanDeg / GRID_CELL_DEG));

    const rMin = Math.max(0, centerLatBin - latStep);
    const rMax = Math.min(GRID_LAT_BINS - 1, centerLatBin + latStep);

    const fullLonRing = lonStep >= 18;

    for (let r = rMin; r <= rMax; r++) {
      const rowOffset = r * GRID_LON_BINS;
      if (fullLonRing) {
        for (let c = 0; c < GRID_LON_BINS; c++) {
          const bucket = grid[rowOffset + c];
          for (let i = 0; i < bucket.length; i++) {
            visitor(bucket[i]);
          }
        }
      } else {
        // lonStep <= 17 => 2*lonStep + 1 <= 35 < 36, so every wrapped column index c is unique
        for (let dc = -lonStep; dc <= lonStep; dc++) {
          const c = ((centerLonBin + dc) % GRID_LON_BINS + GRID_LON_BINS) % GRID_LON_BINS;
          const bucket = grid[rowOffset + c];
          for (let i = 0; i < bucket.length; i++) {
            visitor(bucket[i]);
          }
        }
      }
    }
  }

  _pickCountryIso(lat, lon) {
    if (!this.globe) return null;
    if (typeof this.globe.pickCountryAtLatLon === 'function') {
      return this.globe.pickCountryAtLatLon(lat, lon);
    }
    if (typeof this.globe._pickCountryAtLatLon === 'function') {
      return this.globe._pickCountryAtLatLon(lat, lon);
    }
    return null;
  }

  _pickStrictPolygonIso(lat, lon) {
    if (!this.globe) return null;
    if (typeof this.globe._pickPolygonAtLatLon === 'function') {
      return this.globe._pickPolygonAtLatLon(lat, lon);
    }
    return null;
  }

  _pickDisputed(lat, lon, includeCoastal = true) {
    if (!this.globe) return null;
    let disp = null;
    if (typeof this.globe.pickDisputedAtLatLon === 'function') {
      disp = this.globe.pickDisputedAtLatLon(lat, lon);
    } else if (typeof this.globe._pickDisputedAtLatLon === 'function') {
      disp = this.globe._pickDisputedAtLatLon(lat, lon);
    }
    if (!disp && includeCoastal && typeof this.globe._pickDisputedNearCoastal === 'function') {
      disp = this.globe._pickDisputedNearCoastal(lat, lon, 0.22);
    }
    if (!disp) return null;
    this._disputedScratch.id = disp.id || disp.iso2 || 'EH';
    this._disputedScratch.iso2 = disp.iso2 || disp.id || 'EH';
    this._disputedScratch.name = disp.name || 'Western Sahara';
    this._disputedScratch.status = disp.status || 'Disputed Territory';
    return this._disputedScratch;
  }

  _isOcean(lat, lon) {
    if (typeof this.globe?.isOceanAtLatLon === 'function') {
      return this.globe.isOceanAtLatLon(lat, lon);
    }
    return this._pickStrictPolygonIso(lat, lon) === null && !this._pickDisputed(lat, lon, false);
  }

  _findNearestLandmarkInCountry(iso2, lat, lon, maxKm = OVERLAND_LANDMARK_MAX_KM) {
    const list = this._landmarksByIso.get(iso2);
    if (!list || list.length === 0) return null;
    const cu = this._craftUnit;
    let best = null;
    let bestDot = -2;
    const minCos = Math.cos((maxKm / EARTH_RADIUS_KM));

    for (let i = 0; i < list.length; i++) {
      const lm = list[i];
      const dot = cu.x * lm.nx + cu.y * lm.ny + cu.z * lm.nz;
      if (dot >= minCos && dot > bestDot) {
        bestDot = dot;
        best = lm;
      }
    }
    return best;
  }

  /**
   * Smart Harbor & Nation proximity query using 10°×10° coastal anchor grid + polygon snap + ring fallback.
   */
  _detectHarborAndNation(lat, lon, isOverWater) {
    const sense = this._sense;
    sense.currentCountry = null;
    sense.disputedTerritory = null;
    sense.nearbyPort = null;
    sense.dockableCountry = null;
    this._secondaryPortScratch.country = null;
    this._secondaryPortScratch.iso2 = '';
    this._secondaryPortScratch.distanceKm = Infinity;

    if (!isOverWater) {
      // Over land: respect disputed territory neutrality FIRST (e.g. Western Sahara)
      const disp = this._pickDisputed(lat, lon, false);
      if (disp) {
        sense.disputedTerritory = disp;
        return;
      }

      const iso = this._pickCountryIso(lat, lon);
      const country = iso ? this.countryByIso.get(String(iso).toUpperCase()) || null : null;
      if (country) {
        sense.currentCountry = country;
        sense.dockableCountry = country;
        const nearLm = this._findNearestLandmarkInCountry(country.iso2, lat, lon, OVERLAND_LANDMARK_MAX_KM);
        const port = this._portScratch;
        port.country = country;
        port.iso2 = country.iso2;
        port.distanceKm = 0;
        port.bearingDeg = 0;
        port.cardinal = '';
        port.arrow = '';
        port.nearestLandmark = nearLm;
        port.targetLat = nearLm ? nearLm.lat : country.capitalLat;
        port.targetLon = nearLm ? nearLm.lon : country.capitalLon;
        port.isDirectOverflight = true;
        sense.nearbyPort = port;
        return;
      }

      // Coastal disputed fallback if outside sovereign polygons
      const coastalDisp = this._pickDisputed(lat, lon, true);
      if (coastalDisp) {
        sense.disputedTerritory = coastalDisp;
        return;
      }
      // Fall through to spatial harbor scan (e.g., over Greenland coast -> DK)
    }

    // Over water (or unmapped coastal landmass):
    // 1. Fast spatial scan of all 197 nations' capitals + centroids + sampled coastal polygon anchors
    const cu = this._craftUnit;
    const maxRadiusDeg = 4.1; // ~456 km search window, strictly filtered to HARBOR_MAX_KM (420 km)
    const minCos = Math.cos((HARBOR_MAX_KM / EARTH_RADIUS_KM));

    let bestRec = null;
    let bestDistKm = Infinity;
    let bestArea = Infinity;

    let secondRec = null;
    let secondDistKm = Infinity;

    this._forEachCellInRadius(this._nationGrid, lat, lon, maxRadiusDeg, (rec) => {
      const dot = cu.x * rec.nx + cu.y * rec.ny + cu.z * rec.nz;
      if (dot < minCos) return;
      const dKm = Math.acos(clamp(dot, -1, 1)) * EARTH_RADIUS_KM;
      if (dKm > HARBOR_MAX_KM) return;

      // Primary best (tie-break within 18 km in favor of smaller-area nations like Singapore, Malta, Fiji)
      if (
        dKm < bestDistKm - 18 ||
        (Math.abs(dKm - bestDistKm) <= 18 && rec.area < bestArea)
      ) {
        if (bestRec && bestRec.iso2 !== rec.iso2 && bestDistKm < secondDistKm) {
          secondRec = bestRec;
          secondDistKm = bestDistKm;
        }
        bestRec = rec;
        bestDistKm = dKm;
        bestArea = rec.area;
      } else if (rec.iso2 !== bestRec?.iso2 && dKm < secondDistKm) {
        secondRec = rec;
        secondDistKm = dKm;
      }
    });

    // 2. Also check exact GlobeEngine coastline snap (~1.6°) if spatial scan missed or found farther point
    const snapIso = this._pickCountryIso(lat, lon);
    if (snapIso) {
      const snapCountry = this.countryByIso.get(String(snapIso).toUpperCase());
      if (snapCountry && (!bestRec || bestDistKm > 175)) {
        const capDist = haversineKm(lat, lon, snapCountry.capitalLat, snapCountry.capitalLon);
        const estDist = Math.min(capDist, 145);
        if (!bestRec || estDist < bestDistKm) {
          bestRec = {
            iso2: snapCountry.iso2,
            country: snapCountry,
            lat: snapCountry.capitalLat,
            lon: snapCountry.capitalLon,
            area: snapCountry.area || 100000
          };
          bestDistKm = estDist;
        }
      }
    }

    // 3. 12-point ring probe at 2.6° and 3.8° fallback if spatial & snap both came up empty
    if (!bestRec && typeof this.globe?._pickPolygonAtLatLon === 'function') {
      const cosLat = Math.max(0.2, Math.cos(lat * DEG2RAD));
      const rings = [2.6, 3.8];
      outerProbe:
      for (let ri = 0; ri < rings.length; ri++) {
        const radDeg = rings[ri];
        for (let di = 0; di < RING_PROBE_DIRS.length; di++) {
          const dir = RING_PROBE_DIRS[di];
          const pLat = clamp(lat + dir.sinA * radDeg, -85, 85);
          const pLon = wrapLon(lon + (dir.cosA * radDeg) / cosLat);
          const hitIso = this._pickStrictPolygonIso(pLat, pLon);
          if (hitIso) {
            const c = this.countryByIso.get(String(hitIso).toUpperCase());
            if (c) {
              bestRec = { iso2: c.iso2, country: c, lat: pLat, lon: pLon, area: c.area || 100000 };
              bestDistKm = radDeg * KM_PER_DEG;
              break outerProbe;
            }
          }
        }
      }
    }

    if (bestRec && bestDistKm <= HARBOR_MAX_KM) {
      const bearing = compassBearing(lat, lon, bestRec.lat, bestRec.lon);
      const nearLm = this._findNearestLandmarkInCountry(bestRec.iso2, lat, lon, OVERLAND_LANDMARK_MAX_KM);
      const port = this._portScratch;
      port.country = bestRec.country;
      port.iso2 = bestRec.iso2;
      port.distanceKm = Math.round(bestDistKm);
      port.bearingDeg = Math.round(bearing.degrees);
      port.cardinal = bearing.cardinal;
      port.arrow = bearing.arrow;
      port.nearestLandmark = nearLm;
      port.targetLat = bestRec.lat;
      port.targetLon = bestRec.lon;
      port.isDirectOverflight = false;

      sense.nearbyPort = port;
      sense.dockableCountry = bestRec.country;

      if (secondRec && secondDistKm <= 165) {
        this._secondaryPortScratch.country = secondRec.country;
        this._secondaryPortScratch.iso2 = secondRec.iso2;
        this._secondaryPortScratch.distanceKm = Math.round(secondDistKm);
      }
    } else if (isOverWater) {
      // Check if sailing right along Western Sahara coast with no sovereign port closer
      const coastalDisp = this._pickDisputed(lat, lon, true);
      if (coastalDisp) {
        sense.disputedTerritory = coastalDisp;
      }
    }
  }

  /**
   * Queries spatial feature grid for nearest water body (strait/reef/sea/lake) and landform (mountain/desert/river/plateau/basin).
   */
  _detectPhysicalGeography(lat, lon, isOverWater) {
    const cu = this._craftUnit;
    let bestWater = null;
    let bestWaterScore = Infinity;
    let bestWaterDistKm = Infinity;

    let bestLandform = null;
    let bestLandformScore = Infinity;
    let bestLandformDistKm = Infinity;

    let closestFeature = null;
    let closestFeatureDistKm = Infinity;

    // 16° search covers even broad seas (Mediterranean, Arabian Sea) & continental landforms (Sahara, Amazon)
    this._forEachCellInRadius(this._featureGrid, lat, lon, 16.0, (feat) => {
      if (feat.kind === 'ocean') return;
      if (feat.id === 'gobi_desert' && (lat > 45.8 || lat < 38.5)) return;
      const dot = cu.x * feat.nx + cu.y * feat.ny + cu.z * feat.nz;
      const distKm = Math.acos(clamp(dot, -1, 1)) * EARTH_RADIUS_KM;
      if (distKm > feat.radiusKm) return;

      const normalizedRatio = distKm / feat.radiusKm;

      if (feat.isWaterBody) {
        // Prioritize specific straits/reefs/lakes over broad regional seas when inside their radius
        const specificity =
          feat.kind === 'strait' ? 0.42
          : feat.kind === 'reef' ? 0.52
          : feat.kind === 'lake' ? 0.55
          : 1.0;
        const score = normalizedRatio * specificity;
        if (score < bestWaterScore) {
          bestWaterScore = score;
          bestWater = feat;
          bestWaterDistKm = distKm;
        }
      }

      if (feat.isLandform) {
        const specificity = feat.kind === 'river' ? 0.85 : 0.92;
        const score = normalizedRatio * specificity;
        if (score < bestLandformScore) {
          bestLandformScore = score;
          bestLandform = feat;
          bestLandformDistKm = distKm;
        }
      }

      if (distKm < closestFeatureDistKm) {
        closestFeatureDistKm = distKm;
        closestFeature = feat;
      }
    });

    const sense = this._sense;
    if (isOverWater) {
      sense.waterBodyName = bestWater ? bestWater.name : resolveMajorOceanName(lat, lon);
      sense.landformName = bestLandform && bestLandformDistKm <= Math.min(340, bestLandform.radiusKm * 0.65)
        ? bestLandform.name
        : null;
    } else {
      // Over land: only keep lake/river as waterBodyName when directly over a great lake
      sense.waterBodyName = (bestWater && bestWater.kind === 'lake' && bestWaterDistKm <= 180)
        ? bestWater.name
        : null;
      sense.landformName = bestLandform ? bestLandform.name : null;
    }

    const pickedFeat = isOverWater
      ? (bestWater || closestFeature)
      : (bestLandform || bestWater || closestFeature);
    const pickedDist = pickedFeat === bestWater
      ? bestWaterDistKm
      : pickedFeat === bestLandform
        ? bestLandformDistKm
        : closestFeatureDistKm;

    if (pickedFeat) {
      const f = this._nearbyFeatureScratch;
      f.id = pickedFeat.id;
      f.name = pickedFeat.name;
      f.kind = pickedFeat.kind;
      f.lat = pickedFeat.lat;
      f.lon = pickedFeat.lon;
      f.priority = pickedFeat.priority;
      f.distanceKm = Math.round(pickedDist);
      sense.nearbyFeature = f;
    } else {
      sense.nearbyFeature = null;
    }

    return { bestWater, bestWaterDistKm, bestLandform, bestLandformDistKm };
  }

  /**
   * Queries spatial landmark grid within 16° and populates the 16 pooled 3D horizon beacons (zero-GC).
   */
  _refreshHorizonBeacons(lat, lon, headingDeg) {
    const cu = this._craftUnit;
    const minCos = Math.cos(BEACON_QUERY_DEG * DEG2RAD);
    const cands = this._candLandmarks;
    const dists = this._candLandmarkDists;
    cands.length = 0;
    dists.length = 0;

    this._forEachCellInRadius(this._landmarkGrid, lat, lon, BEACON_QUERY_DEG, (lm) => {
      const dot = cu.x * lm.nx + cu.y * lm.ny + cu.z * lm.nz;
      if (dot < minCos) return;
      const dDeg = angularDistDegFromDot(dot);
      if (dDeg > BEACON_QUERY_DEG) return;
      cands.push(lm);
      dists.push(dDeg);
    });

    // Partial selection sort for up to BEACON_POOL_SIZE closest landmarks (no comparator allocations!)
    const total = cands.length;
    const keep = Math.min(BEACON_POOL_SIZE, total);
    for (let i = 0; i < keep; i++) {
      let minIdx = i;
      let minVal = dists[i];
      for (let j = i + 1; j < total; j++) {
        if (dists[j] < minVal) {
          minVal = dists[j];
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        const tmpLm = cands[i];
        cands[i] = cands[minIdx];
        cands[minIdx] = tmpLm;
        const tmpD = dists[i];
        dists[i] = dists[minIdx];
        dists[minIdx] = tmpD;
      }
    }

    // Update visibleLandmarks & pooled 3D beacons
    this._visibleLandmarks.length = 0;
    const sense = this._sense;
    sense.nearbyLandmark = null;

    let bestSightingLm = null;
    let bestSightingKm = Infinity;
    let bestSightingBearing = null;
    let bestSightingIsAhead = false;
    const hasHeading = Number.isFinite(headingDeg);

    const considerSightingCandidate = (lm, distKm, bearing) => {
      if (distKm > SIGHTING_LANDMARK_MAX_KM) return;
      const relAngle = hasHeading ? angleDiffDeg(bearing.degrees, headingDeg) : 0;
      // Exclude landmarks strictly behind the craft (> 105 deg off heading)
      if (relAngle > SIGHTING_ABEAM_MAX_DEG) return;
      const isAhead = relAngle <= SIGHTING_AHEAD_MAX_DEG;
      // Strongly prioritize landmarks genuinely ahead (<= 72 deg) over abeam (72..105 deg)
      if (isAhead && !bestSightingIsAhead) {
        bestSightingIsAhead = true;
        bestSightingKm = distKm;
        bestSightingLm = lm;
        bestSightingBearing = bearing;
      } else if (isAhead === bestSightingIsAhead && distKm < bestSightingKm) {
        bestSightingKm = distKm;
        bestSightingLm = lm;
        bestSightingBearing = bearing;
      }
    };

    for (let i = 0; i < BEACON_POOL_SIZE; i++) {
      const beacon = this._beacons[i];
      if (i < keep) {
        const lm = cands[i];
        const distDeg = dists[i];
        const distKm = distDeg * KM_PER_DEG;
        const bearing = compassBearing(lat, lon, lm.lat, lm.lon);

        this._visibleLandmarks.push(lm);

        if (i === 0 && distKm <= SIGHTING_LANDMARK_MAX_KM) {
          const nl = this._nearbyLandmarkScratch;
          nl.id = lm.id;
          nl.name = lm.name;
          nl.lat = lm.lat;
          nl.lon = lm.lon;
          nl.kind = lm.kind;
          nl.tagline = lm.tagline;
          nl.detail = lm.detail;
          nl.state = lm.state;
          nl.iso2 = lm.iso2;
          nl.countryName = lm.countryName;
          nl.landmarkIndex = lm.landmarkIndex;
          nl.distanceKm = Math.round(distKm);
          nl.bearingDeg = Math.round(bearing.degrees);
          nl.cardinal = bearing.cardinal;
          sense.nearbyLandmark = nl;
        }

        // Track best forward/abeam sighting candidate within 550 km
        considerSightingCandidate(lm, distKm, bearing);

        if (beacon) {
          beacon.active = true;
          beacon.landmark = lm;
          const country = this.countryByIso.get(lm.iso2);
          if (Number.isFinite(country?.capitalLat) && Number.isFinite(country?.capitalLon)) {
            beacon.capital ??= new THREE.Vector3();
            latLonToVec3Into(country.capitalLat, country.capitalLon, GLOBE_RADIUS, beacon.capital);
          } else {
            beacon.capital = null;
          }
          beacon.distDeg = distDeg;
          beacon.group.visible = true;

          latLonToVec3Into(lm.lat, lm.lon, BEACON_RADIUS, this._tmpPos);
          beacon.group.position.copy(this._tmpPos);
          this._tmpNormal.copy(this._tmpPos).normalize();
          beacon.group.quaternion.setFromUnitVectors(this._upAxis, this._tmpNormal);

          const hex = LANDMARK_KIND_COLORS[lm.kind] || LANDMARK_KIND_COLORS.heritage;
          beacon.spireMat.color.setHex(hex);
          beacon.orbMat.color.setHex(hex);
          beacon.ringMat.color.setHex(hex);
        }
      } else if (beacon) {
        beacon.active = false;
        beacon.landmark = null;
        beacon.group.visible = false;
      }
    }

    // If landmarks beyond the 7 closest beacons lie within 550 km, still consider forward/abeam ones
    // so dense clusters behind the craft never hide a genuine landmark ahead.
    if (total > keep && (!bestSightingIsAhead || bestSightingKm > 0)) {
      for (let i = keep; i < total; i++) {
        const distKm = dists[i] * KM_PER_DEG;
        if (distKm > SIGHTING_LANDMARK_MAX_KM) continue;
        if (bestSightingIsAhead && distKm >= bestSightingKm) continue;
        const lm = cands[i];
        const bearing = compassBearing(lat, lon, lm.lat, lm.lon);
        considerSightingCandidate(lm, distKm, bearing);
      }
    }

    return { bestSightingLm, bestSightingKm, bestSightingBearing };
  }

  _composeLocationStrings(lat, lon, isOverWater, windBelt) {
    const sense = this._sense;
    if (sense.disputedTerritory) {
      sense.locationTitle = sense.disputedTerritory.name;
      sense.locationSubtitle = 'Disputed Territory · Sahara Coast';
      return;
    }

    if (!isOverWater) {
      if (sense.currentCountry) {
        const c = sense.currentCountry;
        sense.locationTitle = c.name;
        if (sense.nearbyLandmark && sense.nearbyLandmark.iso2 === c.iso2 && sense.nearbyLandmark.distanceKm <= 160) {
          sense.locationSubtitle = sense.nearbyLandmark.name;
        } else if (sense.landformName) {
          sense.locationSubtitle = `${sense.landformName} · ${c.region || ''}`.replace(/\s·\s$/, '');
        } else {
          sense.locationSubtitle = c.subregion || c.region || '';
        }
        return;
      }

      // Unmapped non-sovereign landmasses (e.g. Antarctica, interior Greenland)
      const wLon = wrapLon(lon);
      if (lat <= -60.0) {
        sense.locationTitle = 'Antarctica';
        sense.locationSubtitle = 'Polar Ice Sheet · Southern Continent';
      } else if (lat >= 59.5 && wLon >= -73.0 && wLon <= -11.0) {
        sense.locationTitle = 'Greenland';
        sense.locationSubtitle = 'Kingdom of Denmark · Arctic Ice Sheet';
      } else if (sense.landformName) {
        sense.locationTitle = sense.landformName;
        sense.locationSubtitle = windBelt ? windBelt.name : 'Continental Horizon';
      } else if (sense.nearbyPort) {
        sense.locationTitle = sense.nearbyPort.country.name;
        sense.locationSubtitle = 'Coastal Horizon';
      } else {
        sense.locationTitle = 'Continental Horizon';
        sense.locationSubtitle = windBelt ? windBelt.name : '';
      }
      return;
    }

    // Over water (or coastal waters)
    sense.locationTitle = sense.waterBodyName || resolveMajorOceanName(lat, lon);
    const port = sense.nearbyPort;
    const second = this._secondaryPortScratch;

    if (port && second.country && second.iso2 !== port.iso2 && second.distanceKm <= 155 && port.distanceKm <= 155) {
      sense.locationSubtitle = `Approaching ${port.country.name} & ${second.country.name}`;
    } else if (port) {
      if (port.distanceKm <= 65) {
        sense.locationSubtitle = `Off the coast of ${port.country.name}`;
      } else {
        sense.locationSubtitle = `Near ${port.country.name} · ${port.distanceKm} km ${port.cardinal}`;
      }
    } else if (windBelt) {
      sense.locationSubtitle = windBelt.name;
    } else {
      sense.locationSubtitle = 'Open Sea';
    }
  }

  _canEmitFeature(featureKey, elapsedSec) {
    const last = this._featureCooldowns.get(featureKey);
    return last === undefined || (elapsedSec - last) >= FEATURE_COOLDOWN_SEC;
  }

  _emitSighting(featureKey, payload, elapsedSec) {
    this._lastWhisperSec = elapsedSec;
    this._featureCooldowns.set(featureKey, elapsedSec);
    if (typeof this.callbacks.onSighting === 'function') {
      this.callbacks.onSighting(payload);
    }
  }

  _evaluateSightingsAndZone(lat, lon, isOverWater, elapsedSec, geoResult, beaconResult, windBelt, headingDeg) {
    const sense = this._sense;

    // 1. Subtle country airspace/coastal zone change event (for regional real-music whispers)
    let activeZoneCountry = null;
    if (!isOverWater && sense.currentCountry) {
      activeZoneCountry = sense.currentCountry;
    } else if (sense.nearbyPort && sense.nearbyPort.distanceKm <= COASTAL_ZONE_AUDIO_KM) {
      activeZoneCountry = sense.nearbyPort.country;
    }

    if (activeZoneCountry) {
      const nextIso = activeZoneCountry.iso2;
      if (!this._initialized) {
        this._lastZoneIso2 = nextIso;
      } else if (
        nextIso !== this._lastZoneIso2 &&
        (elapsedSec - this._lastZoneChangeSec) >= ZONE_CHANGE_COOLDOWN_SEC
      ) {
        this._lastZoneIso2 = nextIso;
        this._lastZoneChangeSec = elapsedSec;
        if (typeof this.callbacks.onCountryZoneChange === 'function') {
          this.callbacks.onCountryZoneChange(activeZoneCountry);
        }
      }
    } else if (!sense.nearbyPort || sense.nearbyPort.distanceKm >= OPEN_OCEAN_RESET_KM) {
      this._lastZoneIso2 = null;
    }

    // Track initial wind belt silently on boot so we don't blurt a whisper at t=0
    if (!this._initialized) {
      this._initialized = true;
      this._bootLat = lat;
      this._bootLon = lon;
      this._lastWindBeltId = windBelt.id;
      this._lastWindBeltLat = lat;
      return;
    }

    if (!this._hasMovedFromBoot) {
      const movedKm = haversineKm(this._bootLat, this._bootLon, lat, lon);
      if (movedKm >= 22 || elapsedSec >= 2.2) {
        this._hasMovedFromBoot = true;
      } else {
        return;
      }
    }

    // Global calm rate limit (at most 1 whisper every 7 seconds)
    if ((elapsedSec - this._lastWhisperSec) < GLOBAL_WHISPER_COOLDOWN_SEC) {
      return;
    }

    // Priority A: Crossing a legendary strait / canal / reef
    const { bestWater, bestWaterDistKm, bestLandform, bestLandformDistKm } = geoResult;
    if (bestWater && (bestWater.kind === 'strait' || bestWater.kind === 'reef')) {
      const triggerKm = Math.min(bestWater.radiusKm * 0.85, bestWater.kind === 'reef' ? 380 : 340);
      if (bestWaterDistKm <= triggerKm) {
        const key = `feat:${bestWater.id}`;
        if (this._canEmitFeature(key, elapsedSec)) {
          this._emitSighting(
            key,
            {
              id: key,
              kind: 'strait',
              icon: bestWater.kind === 'reef' ? '🪸' : '🌊',
              title: bestWater.kind === 'reef'
                ? `Gliding over ${withArticle(bestWater.name)}`
                : `Crossing ${withArticle(bestWater.name)}`,
              subtitle: FEATURE_SUBTITLES[bestWater.id] || defaultFeatureSubtitle(bestWater),
              featureId: bestWater.id,
              featureName: bestWater.name,
              name: bestWater.name,
              lat: bestWater.lat,
              lon: bestWater.lon,
              maxValidKm: 520
            },
            elapsedSec
          );
          return;
        }
      }
    }

    // Priority B: Approaching a real landmark within 550 km (strictly ahead <= 72 deg or abeam <= 105 deg)
    const { bestSightingLm, bestSightingKm, bestSightingBearing } = beaconResult;
    if (bestSightingLm && bestSightingBearing && bestSightingKm <= SIGHTING_LANDMARK_MAX_KM) {
      const relAngle = Number.isFinite(headingDeg)
        ? angleDiffDeg(bestSightingBearing.degrees, headingDeg)
        : 0;
      if (relAngle <= SIGHTING_ABEAM_MAX_DEG) {
        const key = `lm:${bestSightingLm.id}`;
        if (this._canEmitFeature(key, elapsedSec)) {
          const icon = LANDMARK_KIND_ICONS[bestSightingLm.kind] || '🏔';
          const roundedKm = Math.max(5, Math.round(bestSightingKm / 5) * 5);
          const title = relAngle <= SIGHTING_AHEAD_MAX_DEG
            ? `Sighting ahead: ${bestSightingLm.name}`
            : `Passing abeam: ${bestSightingLm.name}`;
          this._emitSighting(
            key,
            {
              id: key,
              kind: 'landmark',
              icon,
              title,
              subtitle: `${roundedKm} km ${bestSightingBearing.cardinal} · ${bestSightingLm.countryName}`,
              name: bestSightingLm.name,
              lat: bestSightingLm.lat,
              lon: bestSightingLm.lon,
              iso2: bestSightingLm.iso2,
              countryName: bestSightingLm.countryName,
              landmarkIndex: bestSightingLm.landmarkIndex,
              landmarkName: bestSightingLm.name,
              landmarkKind: bestSightingLm.kind,
              distanceKm: Math.round(bestSightingKm),
              bearingDeg: Math.round(bestSightingBearing.degrees),
              cardinal: bestSightingBearing.cardinal,
              maxValidKm: 620
            },
            elapsedSec
          );
          return;
        }
      }
    }

    // Priority C: Crossing a major landform (Himalayas, Sahara, Andes, Alps, Amazon River, Nile River, etc.)
    if (bestLandform && FEATURED_LANDFORM_WHISPERS.has(bestLandform.id)) {
      const triggerKm = Math.min(bestLandform.radiusKm * 0.68, 520);
      if (bestLandformDistKm <= triggerKm) {
        const key = `feat:${bestLandform.id}`;
        if (this._canEmitFeature(key, elapsedSec)) {
          const icon =
            bestLandform.kind === 'desert' ? '🏜'
            : bestLandform.kind === 'river' ? '🏞'
            : '⛰';
          this._emitSighting(
            key,
            {
              id: key,
              kind: 'landform',
              icon,
              title: `Over ${withArticle(bestLandform.name)}`,
              subtitle: FEATURE_SUBTITLES[bestLandform.id] || defaultFeatureSubtitle(bestLandform),
              featureId: bestLandform.id,
              featureName: bestLandform.name,
              name: bestLandform.name,
              lat: bestLandform.lat,
              lon: bestLandform.lon,
              maxValidKm: 600
            },
            elapsedSec
          );
          return;
        }
      }
    }

    // Priority D: Entering a legendary wind belt (with 1.5° latitude hysteresis so borders never flicker)
    if (
      windBelt.id !== this._lastWindBeltId &&
      Math.abs(lat - this._lastWindBeltLat) >= 1.5
    ) {
      this._lastWindBeltId = windBelt.id;
      this._lastWindBeltLat = lat;
      const key = `wind:${windBelt.id}`;
      if (this._canEmitFeature(key, elapsedSec)) {
        this._emitSighting(
          key,
          {
            id: key,
            kind: 'wind',
            icon: '💨',
            title: `Entering the ${windBelt.name}`,
            subtitle: windBelt.subtitle,
            windBeltId: windBelt.id,
            lat,
            lon
          },
          elapsedSec
        );
      }
    }
  }

  setBeaconsVisible(visible) {
    this._beaconsEnabled = Boolean(visible);
    if (this._beaconRoot && !this._beaconsEnabled) {
      this._beaconRoot.visible = false;
    }
  }

  /**
   * Zero-GC per-frame beacon pulse & zoom fade animation.
   */
  _animateBeacons(elapsedSec, camDist) {
    if (!this._beaconRoot) return;
    if (!this._beaconsEnabled) {
      this._beaconRoot.visible = false;
      return;
    }
    // Fade beacons smoothly out as camera pulls back to Orbital Chart view
    const zoomFade = clamp(1 - (camDist - 14.2) / 7.5, 0, 1);
    if (zoomFade <= 0.01) {
      this._beaconRoot.visible = false;
      return;
    }
    this._beaconRoot.visible = true;
    const canvas = this.globe?.renderer?.domElement;
    const width = canvas?.clientWidth, height = canvas?.clientHeight;

    for (let i = 0; i < BEACON_POOL_SIZE; i++) {
      const b = this._beacons[i];
      if (!b.active) continue;

      // Fade out gently if right beneath the craft (< 0.65°) so beacons never impale the vessel
      const nearClear = clamp((b.distDeg - 0.55) / 0.85, 0, 1);
      const distFade = clamp((BEACON_QUERY_DEG - b.distDeg) / 6.5, 0, 1);
      const fade = distFade * zoomFade * nearClear;
      if (fade <= 0.015) {
        b.group.visible = false;
        continue;
      }
      // The pool is nearest first. Suppress only the more distant
      // beacon when perspective brings neighbouring sites together.
      if (width && height && this.globe.camera) {
        const point = b.screen.copy(b.group.position).project(this.globe.camera);
        // Give capital diamonds and their labels priority at harbour scale.
        if (b.capital) {
          const capital = this._tmpPos.copy(b.capital).project(this.globe.camera);
          const dx = (point.x - capital.x) * width / 2;
          const dy = (point.y - capital.y) * height / 2;
          if (Math.abs(dx) < 22 && Math.abs(dy) < 22) {
            b.group.visible = false;
            continue;
          }
        }
        let overlap = false;
        for (let j = 0; j < i; j++) {
          const other = this._beacons[j];
          if (!other.active || !other.group.visible) continue;
          if (Math.hypot((point.x - other.screen.x) * width / 2,
                         (point.y - other.screen.y) * height / 2) < 36) {
            overlap = true;
            break;
          }
        }
        if (overlap) {
          b.group.visible = false;
          continue;
        }
      }
      b.group.visible = true;

      const prox = clamp(1 - b.distDeg / BEACON_QUERY_DEG, 0, 1);
      const pulse = Math.sin(elapsedSec * 2.2 + b.phase);
      const scale = (0.72 + 0.34 * prox) * (1 + 0.06 * pulse);

      b.group.scale.setScalar(scale);
      b.orb.rotation.y = elapsedSec * 0.9 + b.phase;
      b.orb.position.y = 0.095 + 0.008 * pulse;

      const ringPulse = 0.90 + 0.22 * (0.5 + 0.5 * Math.sin(elapsedSec * 1.9 + b.phase));
      b.ring.scale.set(ringPulse, 1, ringPulse);

      b.spireMat.opacity = (0.24 + 0.14 * prox) * fade;
      b.orbMat.opacity = 0.86 * fade;
      b.ringMat.opacity = (0.30 + 0.16 * prox) * fade;
    }
  }

  /**
   * Main per-frame sensor update.
   * Performs spatial queries every ~120ms (or > 0.35° travel) and animates pooled beacons every frame.
   */
  update(craftState, elapsedSec = performance.now() * 0.001) {
    if (this._disposed || !craftState) return this._sense;

    const lat = Number(craftState.lat);
    const lon = Number(craftState.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return this._sense;

    const headingDeg = Number.isFinite(craftState.headingDeg)
      ? craftState.headingDeg
      : Number(craftState.heading);
    const isOverWater = typeof craftState.isOverWater === 'boolean'
      ? craftState.isOverWater
      : this._isOcean(lat, lon);

    // Distance moved since last spatial refresh
    const dLat = Math.abs(lat - this._lastQueryLat);
    let dLon = Math.abs(lon - this._lastQueryLon);
    if (dLon > 180) dLon = 360 - dLon;
    const movedDeg = Math.hypot(dLat, dLon * Math.max(0.15, Math.cos(lat * DEG2RAD)));

    const needsRefresh =
      (elapsedSec - this._lastRefreshSec) >= BEACON_REFRESH_SEC ||
      movedDeg >= BEACON_MOVE_REFRESH_DEG ||
      isOverWater !== this._lastQueryOverWater;

    if (needsRefresh) {
      this._lastRefreshSec = elapsedSec;
      this._lastQueryLat = lat;
      this._lastQueryLon = lon;
      this._lastQueryOverWater = isOverWater;

      latLonToUnitXYZ(lat, lon, this._craftUnit);

      const windBelt = getWindBeltAtLat(lat);
      this._sense.windBelt = windBelt;

      this._detectHarborAndNation(lat, lon, isOverWater);
      const geoResult = this._detectPhysicalGeography(lat, lon, isOverWater);
      const beaconResult = this._refreshHorizonBeacons(lat, lon, headingDeg);
      this._composeLocationStrings(lat, lon, isOverWater, windBelt);
      this._evaluateSightingsAndZone(
        lat,
        lon,
        isOverWater,
        elapsedSec,
        geoResult,
        beaconResult,
        windBelt,
        headingDeg
      );
    }

    const camDist = Number.isFinite(craftState.camDist)
      ? craftState.camDist
      : (this.globe?.camera ? this.globe.camera.position.length() : 11.4);
    this._animateBeacons(elapsedSec, camDist);

    return this._sense;
  }

  getAllLandmarksCount() {
    return this._allLandmarks.length;
  }

  getSpatialGridStats() {
    return {
      landmarks: this._allLandmarks.length,
      nations: this.countryByIso.size,
      coastalAnchors: this._nationPointCount,
      physicalFeatures: this._allFeatures.length,
      gridCells: GRID_CELL_COUNT
    };
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    if (this._beaconRoot && this.scene) {
      this.scene.remove(this._beaconRoot);
    }
    for (const b of this._beacons) {
      b.spireMat.dispose();
      b.orbMat.dispose();
      b.ringMat.dispose();
    }
    for (const geo of this._beaconGeos) {
      geo.dispose();
    }
    this._beacons.length = 0;
    this._beaconGeos.length = 0;
    this._beaconRoot = null;
    this._featureCooldowns.clear();
  }
}

export default WorldSensor;

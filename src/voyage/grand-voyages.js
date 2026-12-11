import * as THREE from 'three';
import {
  GLOBE_RADIUS,
  haversineKm,
  compassBearing
} from '../globe/globe-engine.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const NM_PER_KM = 1 / 1.852;

const STORAGE_KEY_DEFAULT = 'world-voyage-odyssey-v1';
const STORAGE_KEY_LEGACY_ATLAS = 'living-world-atlas-save-v1';
const MAX_JOURNAL_ENTRIES = 120;
const MAX_ROUTE_SAMPLES = 1200;
const ROUTE_SAMPLE_MIN_DEG = 1.1;
const ROUTE_CRAFT_SWITCH_MIN_DEG = 0.2;
const VOYAGE_STOP_ARRIVAL_KM = 340;
const VOYAGE_STOP_WATER_ARRIVAL_KM = 260;
const VOYAGE_STOP_DOCK_MATCH_KM = 1950;

// Route Ribbon & Grand Voyage Renderer Constants
const MAX_ROUTE_SEGS = 1400; // Pre-allocated vertex capacity for painted craft-coded tracks
const MAX_ROUTE_VERTS = MAX_ROUTE_SEGS * 2;
const ROUTE_RADIUS = GLOBE_RADIUS + 0.028;
const ARC_BASE_RADIUS = GLOBE_RADIUS + 0.044;
const ARC_MAX_LIFT = 0.046;
const MAX_ARC_SEGS = 480;
const MAX_ARC_VERTS = MAX_ARC_SEGS * 2;
const MAX_STOP_MARKERS = 10;

const CRAFT_COLORS = Object.freeze({
  ship: new THREE.Color('#38d9c0'),      // Luminous ocean-teal
  balloon: new THREE.Color('#f4976c'),   // Warm coral-amber
  plane: new THREE.Color('#f7dca1'),     // Sunlit ivory-gold
  satellite: new THREE.Color('#5ce1e6')  // Luminous orbital cyan
});

const ARC_COLOR_DONE = new THREE.Color('#9a8450');
const ARC_COLOR_ACTIVE = new THREE.Color('#f6cf71');
const ARC_COLOR_FUTURE = new THREE.Color('#cfa355');

export const EXPLORER_RANKS = Object.freeze([
  { minScore: 0, title: 'Harbor Apprentice' },
  { minScore: 2, title: 'Coastal Navigator' },
  { minScore: 6, title: 'Trade-Wind Captain' },
  { minScore: 15, title: 'Aeronaut Explorer' },
  { minScore: 35, title: 'Grand Circumnavigator' },
  { minScore: 75, title: 'Master of Living Earth' }
]);

function normalizeCraft(craft) {
  const c = String(craft || 'ship').toLowerCase();
  if (c === 'satellite' || c === 'orbit' || c === 'orbital') return 'satellite';
  if (c === 'balloon' || c === 'airship' || c === 'montgolfier') return 'balloon';
  if (c === 'plane' || c === 'seaplane' || c === 'aircraft') return 'plane';
  return 'ship';
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function round3(n) {
  return Math.round(n * 1000) / 1000;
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

function angularDistDeg(lat1, lon1, lat2, lon2) {
  const p1 = (180 + lon1) * DEG2RAD;
  const t1 = (90 - lat1) * DEG2RAD;
  const p2 = (180 + lon2) * DEG2RAD;
  const t2 = (90 - lat2) * DEG2RAD;
  const s1 = Math.sin(t1);
  const s2 = Math.sin(t2);
  const dot =
    (-s1 * Math.cos(p1)) * (-s2 * Math.cos(p2)) +
    Math.cos(t1) * Math.cos(t2) +
    (s1 * Math.sin(p1)) * (s2 * Math.sin(p2));
  return Math.acos(clamp(dot, -1, 1)) * RAD2DEG;
}

export function computeVoyageDistanceKm(stops = []) {
  if (!Array.isArray(stops) || stops.length < 2) return 0;
  let sum = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (
      Number.isFinite(a?.lat) &&
      Number.isFinite(a?.lon) &&
      Number.isFinite(b?.lat) &&
      Number.isFinite(b?.lon)
    ) {
      sum += haversineKm(a.lat, a.lon, b.lat, b.lon);
    }
  }
  return Math.round(sum / 50) * 50;
}

export function resolveExplorerRank(visitedCount, totalKm = 0) {
  const safeVisited = Math.max(0, Math.floor(Number(visitedCount) || 0));
  const safeKm = Math.max(0, Number(totalKm) || 0);
  // Discovered nations drive rank directly; long-distance circumnavigation adds modest explorer credit
  const score = safeVisited + Math.floor(safeKm / 18000);

  let idx = 0;
  for (let i = EXPLORER_RANKS.length - 1; i >= 0; i--) {
    if (score >= EXPLORER_RANKS[i].minScore) {
      idx = i;
      break;
    }
  }
  const current = EXPLORER_RANKS[idx];
  const next = EXPLORER_RANKS[idx + 1] || null;
  return {
    level: idx + 1,
    title: current.title,
    score,
    visitedCount: safeVisited,
    minScore: current.minScore,
    nextTitle: next ? next.title : null,
    nextScore: next ? next.minScore : null
  };
}

// =============================================================================
// 1. Five Handcrafted Curated Grand Voyages
//    Every stop ISO-2 verified against countries.json; every startWaterLat/Lon
//    verified strictly over open ocean in world-geo.json.
// =============================================================================

const RAW_GRAND_VOYAGES = [
  {
    id: 'magellan_pacific',
    title: "Magellan's Strait & Pacific Isles",
    subtitle: 'Follow historic trade winds from Lisbon across the Atlantic, Patagonian narrows, South Pacific lagoons & Cape of Good Hope',
    icon: '⛵',
    recommendedCraft: 'ship',
    accentColor: '#38d9c0',
    stops: [
      {
        id: 'magellan_pt',
        iso2: 'PT',
        name: 'Lisbon & Tagus Estuary',
        placeLabel: 'Lisbon · Portugal',
        lat: 38.69,
        lon: -9.22,
        startWaterLat: 38.45,
        startWaterLon: -10.15,
        craftHint: 'ship',
        arrivalNote: 'Set sail past Belém Tower where Atlantic caravels once turned toward the open horizon.'
      },
      {
        id: 'magellan_ma',
        iso2: 'MA',
        name: 'Atlantic Maghreb & Canary Waters',
        placeLabel: 'Morocco Coast',
        lat: 34.02,
        lon: -6.84,
        startWaterLat: 33.40,
        startWaterLon: -9.20,
        craftHint: 'ship',
        arrivalNote: 'Catch the steady Northeast Trade Winds along Morocco’s sunlit Atlantic coastline.'
      },
      {
        id: 'magellan_br',
        iso2: 'BR',
        name: 'Guanabara Bay & Sugarloaf',
        placeLabel: 'Brazil Coast',
        lat: -22.95,
        lon: -43.21,
        startWaterLat: -23.60,
        startWaterLon: -42.20,
        craftHint: 'ship',
        arrivalNote: 'Make landfall beside Brazil’s granite peaks and emerald coastal rainforests.'
      },
      {
        id: 'magellan_cl',
        iso2: 'CL',
        name: 'Strait of Magellan & Patagonian Fjords',
        placeLabel: 'Strait of Magellan · Chile',
        lat: -53.16,
        lon: -70.91,
        startWaterLat: -53.20,
        startWaterLon: -74.90,
        craftHint: 'ship',
        arrivalNote: 'Thread the windswept glacial channels linking the South Atlantic and South Pacific.'
      },
      {
        id: 'magellan_fj',
        iso2: 'FJ',
        name: 'Suva & Yasawa Coral Lagoons',
        placeLabel: 'Fiji Islands',
        lat: -18.14,
        lon: 178.44,
        startWaterLat: -18.80,
        startWaterLon: 178.40,
        craftHint: 'ship',
        arrivalNote: 'Anchor amid coral reefs and crystalline South Pacific lagoons near the Date Line.'
      },
      {
        id: 'magellan_ph',
        iso2: 'PH',
        name: 'Manila Bay & Visayan Sea',
        placeLabel: 'Philippines',
        lat: 14.60,
        lon: 120.98,
        startWaterLat: 14.30,
        startWaterLon: 119.50,
        craftHint: 'ship',
        arrivalNote: 'Glide into the emerald archipelago where Pacific currents meet the South China Sea.'
      },
      {
        id: 'magellan_za',
        iso2: 'ZA',
        name: 'Table Mountain & Cape of Good Hope',
        placeLabel: 'Cape of Good Hope · South Africa',
        lat: -33.96,
        lon: 18.41,
        startWaterLat: -34.80,
        startWaterLon: 18.00,
        craftHint: 'ship',
        arrivalNote: 'Round Africa’s storied southern cape where Indian and Atlantic swells converge.'
      }
    ]
  },
  {
    id: 'sahara_silk_road',
    title: 'Balloon Across the Sahara & Silk Road',
    subtitle: 'Drift silently on high-altitude currents from the Atlas peaks over golden dunes, ancient domes & Himalayan crests to Kyoto',
    icon: '🎈',
    recommendedCraft: 'balloon',
    accentColor: '#f4976c',
    stops: [
      {
        id: 'silk_ma',
        iso2: 'MA',
        name: 'Atlas Mountains & Marrakesh',
        placeLabel: 'Atlas Mountains · Morocco',
        lat: 31.63,
        lon: -7.99,
        craftHint: 'balloon',
        arrivalNote: 'Lift off above ochre kasbahs and snow-dusted Atlas ridges as warm Saharan thermals rise.'
      },
      {
        id: 'silk_eg',
        iso2: 'EG',
        name: 'Great Pyramids of Giza & the Nile',
        placeLabel: 'Giza & Nile · Egypt',
        lat: 29.98,
        lon: 31.13,
        craftHint: 'balloon',
        arrivalNote: 'Float across the endless golden Sahara to meet the emerald ribbon of the Nile.'
      },
      {
        id: 'silk_tr',
        iso2: 'TR',
        name: 'Istanbul & the Bosphorus',
        placeLabel: 'Istanbul & Bosphorus · Türkiye',
        lat: 41.04,
        lon: 28.92,
        craftHint: 'balloon',
        arrivalNote: 'Cross the shimmering Bosphorus where minarets and ferry wakes bridge Europe and Asia.'
      },
      {
        id: 'silk_uz',
        iso2: 'UZ',
        name: 'Registan Square, Samarkand',
        placeLabel: 'Samarkand · Uzbekistan',
        lat: 39.65,
        lon: 66.98,
        craftHint: 'balloon',
        arrivalNote: 'Descend over turquoise-tiled domes and ancient Silk Road oasis courtyards.'
      },
      {
        id: 'silk_np',
        iso2: 'NP',
        name: 'Sagarmatha & the Himalayas',
        placeLabel: 'Himalayas · Nepal',
        lat: 27.85,
        lon: 86.80,
        craftHint: 'balloon',
        arrivalNote: 'Soar past prayer-flag valleys toward the icy Himalayan crest—the Roof of the World.'
      },
      {
        id: 'silk_jp',
        iso2: 'JP',
        name: 'Ancient Kyoto & Fushimi Inari',
        placeLabel: 'Kyoto · Japan',
        lat: 34.97,
        lon: 135.77,
        craftHint: 'balloon',
        arrivalNote: 'Conclude the Silk Road wind drift gently above Kyoto’s cedar hills and vermilion shrines.'
      }
    ]
  },
  {
    id: 'ring_of_fire',
    title: 'Seaplane Over the Ring of Fire',
    subtitle: 'Bank across the Pacific’s dramatic arc of glacial fjords, living coral reefs, volcanic calderas & Andean sanctuaries',
    icon: '✈️',
    recommendedCraft: 'plane',
    accentColor: '#f7dca1',
    stops: [
      {
        id: 'rof_nz',
        iso2: 'NZ',
        name: 'Milford Sound (Piopiotahi)',
        placeLabel: 'Milford Sound · New Zealand',
        lat: -44.64,
        lon: 167.90,
        startWaterLat: -44.60,
        startWaterLon: 166.80,
        craftHint: 'plane',
        arrivalNote: 'Skim clear of Fiordland’s sheer granite cliffs and waterfalls into the Tasman breeze.'
      },
      {
        id: 'rof_au',
        iso2: 'AU',
        name: 'Great Barrier Reef & Whitsundays',
        placeLabel: 'Great Barrier Reef · Australia',
        lat: -19.78,
        lon: 149.25,
        startWaterLat: -18.40,
        startWaterLon: 148.40,
        craftHint: 'plane',
        arrivalNote: 'Trace miles of luminous turquoise coral shoals curving along Queensland’s Coral Sea.'
      },
      {
        id: 'rof_id',
        iso2: 'ID',
        name: 'Mount Bromo & Tengger Caldera',
        placeLabel: 'Mount Bromo · Indonesia',
        lat: -7.94,
        lon: 112.95,
        startWaterLat: -8.85,
        startWaterLon: 112.95,
        craftHint: 'plane',
        arrivalNote: 'Circle Java’s smoking volcanic sea of sand rising above terraced emerald highlands.'
      },
      {
        id: 'rof_jp',
        iso2: 'JP',
        name: 'Mount Fuji & Fuji Five Lakes',
        placeLabel: 'Mount Fuji · Japan',
        lat: 35.33,
        lon: 138.73,
        startWaterLat: 34.70,
        startWaterLon: 140.40,
        craftHint: 'plane',
        arrivalNote: 'Bank around Japan’s snow-crowned stratovolcano gleaming above coastal clouds.'
      },
      {
        id: 'rof_us',
        iso2: 'US',
        name: 'Bering Strait & Alaskan Arc',
        placeLabel: 'Bering Strait · USA (Alaska)',
        lat: 65.70,
        lon: -168.90,
        startWaterLat: 65.70,
        startWaterLon: -168.90,
        craftHint: 'plane',
        arrivalNote: 'Cross the subarctic narrows where Eurasia and North America nearly meet across icy seas.'
      },
      {
        id: 'rof_pe',
        iso2: 'PE',
        name: 'Machu Picchu & Sacred Valley',
        placeLabel: 'Machu Picchu · Peru',
        lat: -13.16,
        lon: -72.54,
        startWaterLat: -12.40,
        startWaterLon: -77.90,
        craftHint: 'plane',
        arrivalNote: 'Touch down along the Andean cloud forest guarding the stone citadel of the Inca.'
      }
    ]
  },
  {
    id: 'around_80_wonder',
    title: 'Around the World in 80° of Wonder',
    subtitle: 'A grand multi-craft planetary circuit linking legendary straits, canals, capitals & harbors across five continents',
    icon: '🌍',
    recommendedCraft: 'plane',
    accentColor: '#e5b869',
    stops: [
      {
        id: 'a80_gb',
        iso2: 'GB',
        name: 'London & the Prime Meridian',
        placeLabel: 'London · United Kingdom',
        lat: 51.51,
        lon: -0.13,
        startWaterLat: 50.30,
        startWaterLon: -0.40,
        craftHint: 'plane',
        arrivalNote: 'Depart from 0° longitude on an unforgettable circumnavigation of the living Earth.'
      },
      {
        id: 'a80_es',
        iso2: 'ES',
        name: 'Strait of Gibraltar & Andalusia',
        placeLabel: 'Strait of Gibraltar · Spain',
        lat: 35.98,
        lon: -5.60,
        startWaterLat: 35.98,
        startWaterLon: -5.60,
        craftHint: 'ship',
        arrivalNote: 'Sail the historic Pillars of Hercules between Iberia’s cliffs and North Africa.'
      },
      {
        id: 'a80_eg',
        iso2: 'EG',
        name: 'Cairo & the Suez Canal',
        placeLabel: 'Cairo & Suez · Egypt',
        lat: 30.45,
        lon: 32.35,
        startWaterLat: 31.80,
        startWaterLon: 32.35,
        craftHint: 'ship',
        arrivalNote: 'Pass between the Mediterranean and the coral-lined Red Sea beside Egypt’s ancient delta.'
      },
      {
        id: 'a80_in',
        iso2: 'IN',
        name: 'Mumbai Harbor & Arabian Sea',
        placeLabel: 'Mumbai · India',
        lat: 19.08,
        lon: 72.88,
        startWaterLat: 18.80,
        startWaterLon: 71.80,
        craftHint: 'ship',
        arrivalNote: 'Arrive across the warm monsoon swells of the Arabian Sea at India’s great maritime gateway.'
      },
      {
        id: 'a80_sg',
        iso2: 'SG',
        name: 'Singapore & Strait of Malacca',
        placeLabel: 'Strait of Malacca · Singapore',
        lat: 1.29,
        lon: 103.85,
        startWaterLat: 1.15,
        startWaterLon: 103.50,
        craftHint: 'ship',
        arrivalNote: 'Navigate the lush equatorial crossroads where Indian Ocean and South China Sea lanes meet.'
      },
      {
        id: 'a80_jp',
        iso2: 'JP',
        name: 'Tokyo Bay & Pacific Horizon',
        placeLabel: 'Tokyo · Japan',
        lat: 35.68,
        lon: 139.69,
        startWaterLat: 34.70,
        startWaterLon: 140.40,
        craftHint: 'plane',
        arrivalNote: 'Glide into Tokyo’s sweeping harbor beneath lantern-lit skylines and distant Fuji slopes.'
      },
      {
        id: 'a80_pa',
        iso2: 'PA',
        name: 'Panama Canal & Miraflores Locks',
        placeLabel: 'Panama Canal · Panama',
        lat: 9.08,
        lon: -79.68,
        startWaterLat: 8.10,
        startWaterLon: -79.60,
        craftHint: 'ship',
        arrivalNote: 'Bridge the Pacific and Caribbean across rainforest locks at the narrow waist of the Americas.'
      },
      {
        id: 'a80_br',
        iso2: 'BR',
        name: 'Rio de Janeiro & Atlantic Return',
        placeLabel: 'Rio de Janeiro · Brazil',
        lat: -22.95,
        lon: -43.21,
        startWaterLat: -23.60,
        startWaterLon: -42.20,
        craftHint: 'plane',
        arrivalNote: 'Complete the grand planetary loop above Sugarloaf’s sweeping turquoise bay.'
      }
    ]
  },
  {
    id: 'aurora_polar',
    title: 'Aurora & Polar Horizons',
    subtitle: 'Trace the luminous subarctic circle across volcanic fjords, Lapland forests, Greenland ice & Alaskan starlight',
    icon: '❄️',
    recommendedCraft: 'plane',
    accentColor: '#7dd3fc',
    stops: [
      {
        id: 'aurora_is',
        iso2: 'IS',
        name: 'Reykjavík & Volcanic Fjords',
        placeLabel: 'Reykjavik · Iceland',
        lat: 64.15,
        lon: -21.94,
        startWaterLat: 64.10,
        startWaterLon: -23.50,
        craftHint: 'plane',
        arrivalNote: 'Launch beneath crisp North Atlantic skies where geothermal mist rises from basalt shores.'
      },
      {
        id: 'aurora_no',
        iso2: 'NO',
        name: 'Lofoten & Tromsø Aurora Fjords',
        placeLabel: 'Norwegian Fjords · Norway',
        lat: 69.65,
        lon: 18.96,
        startWaterLat: 69.20,
        startWaterLon: 13.80,
        craftHint: 'plane',
        arrivalNote: 'Follow Norway’s jagged granite fjords directly beneath the emerald aurora oval.'
      },
      {
        id: 'aurora_fi',
        iso2: 'FI',
        name: 'Rovaniemi & Arctic Circle Lapland',
        placeLabel: 'Arctic Rim · Finland',
        lat: 66.50,
        lon: 25.73,
        startWaterLat: 64.90,
        startWaterLon: 23.80,
        craftHint: 'balloon',
        arrivalNote: 'Drift quietly over frost-silvered pine forests and frozen lakes along the Arctic Circle.'
      },
      {
        id: 'aurora_dk',
        iso2: 'DK',
        name: 'Nuuk & Greenland Ice Coast',
        placeLabel: 'Greenland Coast · Denmark',
        lat: 64.18,
        lon: -51.72,
        startWaterLat: 63.60,
        startWaterLon: -53.20,
        craftHint: 'plane',
        arrivalNote: 'Skim past towering sapphire icebergs calving from Greenland’s monumental coastal fjords.'
      },
      {
        id: 'aurora_ca',
        iso2: 'CA',
        name: 'Churchill & Hudson Bay Rim',
        placeLabel: 'Hudson Rim · Canada',
        lat: 58.77,
        lon: -94.17,
        startWaterLat: 59.40,
        startWaterLon: -93.20,
        craftHint: 'plane',
        arrivalNote: 'Cross the sweeping subarctic tundra framing Hudson Bay’s vast boreal shoreline.'
      },
      {
        id: 'aurora_us',
        iso2: 'US',
        name: 'Denali & Alaskan Aurora Skies',
        placeLabel: 'Alaska · United States',
        lat: 64.84,
        lon: -147.72,
        startWaterLat: 59.50,
        startWaterLon: -149.80,
        craftHint: 'plane',
        arrivalNote: 'Finish the polar expedition beneath Alaska’s glittering snow peaks and northern lights.'
      }
    ]
  }
];

export const GRAND_VOYAGES = Object.freeze(
  RAW_GRAND_VOYAGES.map((v) =>
    Object.freeze({
      ...v,
      estimatedKm: computeVoyageDistanceKm(v.stops),
      stops: Object.freeze(v.stops.map((s) => Object.freeze({ ...s })))
    })
  )
);

const VOYAGE_BY_ID = new Map(GRAND_VOYAGES.map((v) => [v.id, v]));

export function getGrandVoyageById(voyageId) {
  return VOYAGE_BY_ID.get(voyageId) || null;
}

// =============================================================================
// 2. Persistent Captain's Logbook Store
// =============================================================================

function craftArrivalVerb(craft) {
  switch (normalizeCraft(craft)) {
    case 'satellite':
      return 'Scanned from orbit over';
    case 'balloon':
      return 'Drifted gently down into';
    case 'plane':
      return 'Touched down at';
    default:
      return 'Dropped anchor off';
  }
}

export class VoyageLogbookStore {
  constructor(storageKey = STORAGE_KEY_DEFAULT) {
    this.storageKey = storageKey || STORAGE_KEY_DEFAULT;
    this._lastSaveMs = 0;
    this._dirty = false;
    this._initEmptyState();
    this._load();
  }

  _initEmptyState() {
    this.distances = { shipKm: 0, balloonKm: 0, planeKm: 0, satelliteKm: 0 };
    this.distanceByCraft = { ship: 0, balloon: 0, plane: 0, satellite: 0 };
    this.visitedIso2 = new Set();
    this.orbitalScans = new Set();
    this.sightedLandmarks = [];
    this._sightedSet = new Set();
    this.crossedFeatures = [];
    this._crossedSet = new Set();
    this.journalEntries = [];
    this.routeSamples = [];
    this.activeVoyageId = null;
    this.activeStopIndex = 0;
    this.completedVoyages = [];
    this._completedSet = new Set();
    this.lastPosition = null;
    this.legacyAtlasMigrated = false;
  }

  _syncDistanceByCraft() {
    this.distanceByCraft = {
      ship: this.distances.shipKm,
      balloon: this.distances.balloonKm,
      plane: this.distances.planeKm,
      satellite: this.distances.satelliteKm
    };
  }

  _migrateLegacyAtlasScans() {
    let rawAtlas = null;
    try {
      if (typeof localStorage !== 'undefined') {
        rawAtlas = localStorage.getItem(STORAGE_KEY_LEGACY_ATLAS);
      }
    } catch {
      return;
    }
    if (!rawAtlas) return;

    try {
      const parsed = JSON.parse(rawAtlas);
      if (!parsed || typeof parsed !== 'object') return;
      const visited = parsed.visited;
      if (Array.isArray(visited)) {
        for (const item of visited) {
          const clean = String(typeof item === 'string' ? item : item?.iso2 || item?.code || '')
            .trim()
            .toUpperCase();
          if (clean.length === 2) this.orbitalScans.add(clean);
        }
      } else if (visited && typeof visited === 'object') {
        for (const key of Object.keys(visited)) {
          const clean = String(key || '').trim().toUpperCase();
          if (clean.length === 2) this.orbitalScans.add(clean);
        }
      }
    } catch {
      // Ignore corrupt legacy Living World Atlas save gracefully
    }
  }

  _load() {
    let raw = null;
    try {
      if (typeof localStorage !== 'undefined') {
        raw = localStorage.getItem(this.storageKey);
      }
    } catch {
      raw = null;
    }

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.distances && typeof parsed.distances === 'object') {
            this.distances.shipKm = Math.max(0, Number(parsed.distances.shipKm) || 0);
            this.distances.balloonKm = Math.max(0, Number(parsed.distances.balloonKm) || 0);
            this.distances.planeKm = Math.max(0, Number(parsed.distances.planeKm) || 0);
            this.distances.satelliteKm = Math.max(0, Number(parsed.distances.satelliteKm) || 0);
          } else if (parsed.distanceByCraft && typeof parsed.distanceByCraft === 'object') {
            this.distances.shipKm = Math.max(0, Number(parsed.distanceByCraft.ship) || 0);
            this.distances.balloonKm = Math.max(0, Number(parsed.distanceByCraft.balloon) || 0);
            this.distances.planeKm = Math.max(0, Number(parsed.distanceByCraft.plane) || 0);
            this.distances.satelliteKm = Math.max(0, Number(parsed.distanceByCraft.satellite) || 0);
          }

          if (Array.isArray(parsed.visitedIso2)) {
            for (const iso of parsed.visitedIso2) {
              const clean = String(iso || '').trim().toUpperCase();
              if (clean.length === 2) this.visitedIso2.add(clean);
            }
          }

          if (Array.isArray(parsed.orbitalScans)) {
            for (const iso of parsed.orbitalScans) {
              const clean = String(iso || '').trim().toUpperCase();
              if (clean.length === 2) this.orbitalScans.add(clean);
            }
          }

          if (Array.isArray(parsed.sightedLandmarks)) {
            for (const key of parsed.sightedLandmarks) {
              const k = String(key || '').trim();
              if (k && !this._sightedSet.has(k)) {
                this._sightedSet.add(k);
                this.sightedLandmarks.push(k);
              }
            }
          }

          if (Array.isArray(parsed.crossedFeatures)) {
            for (const key of parsed.crossedFeatures) {
              const k = String(key || '').trim();
              if (k && !this._crossedSet.has(k)) {
                this._crossedSet.add(k);
                this.crossedFeatures.push(k);
              }
            }
          }

          if (Array.isArray(parsed.journalEntries)) {
            this.journalEntries = parsed.journalEntries
              .filter((e) => e && typeof e === 'object')
              .slice(0, MAX_JOURNAL_ENTRIES);
          }

          if (Array.isArray(parsed.routeSamples)) {
            const cleanSamples = [];
            for (const pt of parsed.routeSamples) {
              const lat = Number(pt?.lat);
              const lon = Number(pt?.lon);
              if (Number.isFinite(lat) && Number.isFinite(lon)) {
                cleanSamples.push({ lat, lon, craft: normalizeCraft(pt.craft) });
              }
            }
            this.routeSamples = cleanSamples.slice(-MAX_ROUTE_SAMPLES);
          }

          if (typeof parsed.activeVoyageId === 'string' && VOYAGE_BY_ID.has(parsed.activeVoyageId)) {
            const v = VOYAGE_BY_ID.get(parsed.activeVoyageId);
            this.activeVoyageId = parsed.activeVoyageId;
            this.activeStopIndex = clamp(
              Math.floor(Number(parsed.activeStopIndex) || 0),
              0,
              Math.max(0, v.stops.length - 1)
            );
          }

          if (Array.isArray(parsed.completedVoyages)) {
            for (const vid of parsed.completedVoyages) {
              if (VOYAGE_BY_ID.has(vid) && !this._completedSet.has(vid)) {
                this._completedSet.add(vid);
                this.completedVoyages.push(vid);
              }
            }
          }

          if (parsed.lastPosition && typeof parsed.lastPosition === 'object') {
            const lat = Number(parsed.lastPosition.lat);
            const lon = Number(parsed.lastPosition.lon);
            const headingDeg = Number(parsed.lastPosition.headingDeg) || 0;
            if (Number.isFinite(lat) && Number.isFinite(lon)) {
              this.lastPosition = {
                lat,
                lon,
                headingDeg,
                craft: normalizeCraft(parsed.lastPosition.craft)
              };
            }
          }
          if (parsed.legacyAtlasMigrated === true) {
            this.legacyAtlasMigrated = true;
          }
        }
      } catch {
        // Ignore corrupt storage payload gracefully
      }
    }

    // Migrate pre-existing Living World Atlas discoveries AT MOST ONCE on first-ever Odyssey boot
    // (never on subsequent loads or after Reset, so Quest hops in living-world-atlas-save-v1 never leak!)
    if (!raw) {
      this._migrateLegacyAtlasScans();
      this.legacyAtlasMigrated = true;
      this.save();
    } else if (!this.legacyAtlasMigrated) {
      this.legacyAtlasMigrated = true;
      this.save();
    }
    this._syncDistanceByCraft();
  }

  get totalKm() {
    return (
      this.distances.shipKm +
      this.distances.balloonKm +
      this.distances.planeKm +
      this.distances.satelliteKm
    );
  }

  get totalNm() {
    return this.totalKm * NM_PER_KM;
  }

  addDistance(craft, km) {
    const delta = Number(km);
    if (!Number.isFinite(delta) || delta <= 0) return;
    const mode = normalizeCraft(craft);
    if (mode === 'balloon') this.distances.balloonKm += delta;
    else if (mode === 'plane') this.distances.planeKm += delta;
    else if (mode === 'satellite') this.distances.satelliteKm += delta;
    else this.distances.shipKm += delta;
    this._syncDistanceByCraft();

    this._dirty = true;
    const now = Date.now();
    if (now - this._lastSaveMs >= 3500) {
      this.save();
    }
  }

  recordRoutePoint(lat, lon, craft, headingDeg = null) {
    const nLat = Number(lat);
    const nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return false;

    const mode = normalizeCraft(craft);
    const prevHeading = this.lastPosition ? this.lastPosition.headingDeg : 0;
    this.lastPosition = {
      lat: round3(nLat),
      lon: round3(nLon),
      headingDeg: Number.isFinite(headingDeg) ? Math.round(headingDeg) : prevHeading,
      craft: mode
    };

    const len = this.routeSamples.length;
    if (len > 0) {
      const last = this.routeSamples[len - 1];
      const distDeg = angularDistDeg(last.lat, last.lon, nLat, nLon);
      const minDeg = last.craft !== mode ? ROUTE_CRAFT_SWITCH_MIN_DEG : ROUTE_SAMPLE_MIN_DEG;
      if (distDeg < minDeg) {
        return false;
      }
    }

    this.routeSamples.push({
      lat: round3(nLat),
      lon: round3(nLon),
      craft: mode
    });
    if (this.routeSamples.length > MAX_ROUTE_SAMPLES) {
      this.routeSamples.shift();
    }

    this._dirty = true;
    const now = Date.now();
    if (now - this._lastSaveMs >= 2500) {
      this.save();
    }
    return true;
  }

  recordPortVisit(country, craft = 'ship', placeLabel = '', customNote = '') {
    if (!country) return null;
    const iso2 = String(typeof country === 'string' ? country : country.iso2 || '')
      .trim()
      .toUpperCase();
    if (!iso2) return null;

    const countryName = typeof country === 'string' ? iso2 : (country.name || iso2);
    const mode = normalizeCraft(craft);
    const label =
      String(placeLabel || '').trim() ||
      (typeof country === 'object' && country.capital ? country.capital : countryName);

    const isNewNation = !this.visitedIso2.has(iso2);
    this.visitedIso2.add(iso2);
    const stampNumber = this.visitedIso2.size;

    const now = Date.now();
    const latest = this.journalEntries[0];
    const isRecentRepeat =
      !isNewNation &&
      latest &&
      latest.iso2 === iso2 &&
      latest.placeLabel === label &&
      (now - latest.timestamp) < 45000;

    let entry = latest;
    if (!isRecentRepeat) {
      const note =
        String(customNote || '').trim() ||
        (isNewNation
          ? `${craftArrivalVerb(mode)} ${label} — nation #${stampNumber} inked in the Captain's Log.`
          : `Returned to ${label} (${countryName}) along the voyage.`);

      entry = {
        id: `visit_${now}_${iso2}`,
        timestamp: now,
        iso2,
        countryName,
        craft: mode,
        placeLabel: label,
        totalKmAtArrival: Math.round(this.totalKm),
        note
      };
      this.journalEntries.unshift(entry);
      if (this.journalEntries.length > MAX_JOURNAL_ENTRIES) {
        this.journalEntries.length = MAX_JOURNAL_ENTRIES;
      }
    }

    this.save();
    return {
      entry,
      isNewNation,
      stampNumber,
      visitedCount: this.visitedIso2.size
    };
  }

  /**
   * Records a Satellite Orbital Scan without falsely granting a physical Field Stamp.
   * Physical Field Stamps (`visitedIso2`) stay 100% honest for Caravel, Balloon & Seaplane visits!
   */
  recordOrbitalScan(country) {
    if (!country) {
      return {
        isNewScan: false,
        iso2: '',
        orbitalScanCount: this.orbitalScans.size,
        isFieldStamped: false
      };
    }
    const code = String(
      typeof country === 'string' ? country : country.iso2 || country.code || ''
    )
      .trim()
      .toUpperCase();
    if (code.length !== 2) {
      return {
        isNewScan: false,
        iso2: '',
        orbitalScanCount: this.orbitalScans.size,
        isFieldStamped: false
      };
    }

    const isNewScan = !this.orbitalScans.has(code);
    this.orbitalScans.add(code);
    if (isNewScan) {
      this.save();
    }
    return {
      isNewScan,
      iso2: code,
      orbitalScanCount: this.orbitalScans.size,
      isFieldStamped: this.visitedIso2.has(code)
    };
  }

  getAllExploredSet() {
    const union = new Set(this.visitedIso2);
    for (const iso of this.orbitalScans) {
      union.add(iso);
    }
    return union;
  }

  recordSighting(sighting) {
    if (!sighting || typeof sighting !== 'object') return false;
    let added = false;

    if (sighting.kind === 'landmark') {
      const key =
        sighting.id ||
        (sighting.iso2 && sighting.landmarkIndex != null
          ? `lm:${String(sighting.iso2).toUpperCase()}:${sighting.landmarkIndex}`
          : sighting.landmarkName || sighting.title);
      if (key && !this._sightedSet.has(key)) {
        this._sightedSet.add(key);
        this.sightedLandmarks.push(key);
        added = true;
      }
    } else if (
      sighting.kind === 'strait' ||
      sighting.kind === 'landform' ||
      sighting.kind === 'feature'
    ) {
      const key = sighting.featureId || sighting.featureName || sighting.id || sighting.title;
      if (key && !this._crossedSet.has(key)) {
        this._crossedSet.add(key);
        this.crossedFeatures.push(key);
        added = true;
      }
    }

    if (added) {
      this.save();
    }
    return added;
  }

  startVoyage(voyageId) {
    const voyage = VOYAGE_BY_ID.get(voyageId);
    if (!voyage) return null;
    this.activeVoyageId = voyage.id;
    this.activeStopIndex = 0;
    this.save();
    return this.getActiveVoyageState();
  }

  advanceVoyageIfReached(lat, lon, dockedIso2 = null) {
    if (!this.activeVoyageId) {
      return {
        advanced: false,
        completedVoyage: null,
        completedStop: null,
        nextStop: null,
        distanceKm: null,
        bearing: null
      };
    }

    const voyage = VOYAGE_BY_ID.get(this.activeVoyageId);
    if (!voyage || !voyage.stops.length) {
      this.clearActiveVoyage();
      return {
        advanced: false,
        completedVoyage: null,
        completedStop: null,
        nextStop: null,
        distanceKm: null,
        bearing: null
      };
    }

    const stopIdx = clamp(this.activeStopIndex, 0, voyage.stops.length - 1);
    const stop = voyage.stops[stopIdx];
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);
    const distKm = hasCoords ? haversineKm(lat, lon, stop.lat, stop.lon) : Infinity;
    const waterDistKm =
      hasCoords && Number.isFinite(stop.startWaterLat) && Number.isFinite(stop.startWaterLon)
        ? haversineKm(lat, lon, stop.startWaterLat, stop.startWaterLon)
        : Infinity;

    const cleanDocked = dockedIso2 ? String(dockedIso2).trim().toUpperCase() : null;
    const reachedByProximity =
      distKm <= VOYAGE_STOP_ARRIVAL_KM || waterDistKm <= VOYAGE_STOP_WATER_ARRIVAL_KM;
    const reachedByDock =
      Boolean(cleanDocked && cleanDocked === stop.iso2 && distKm <= VOYAGE_STOP_DOCK_MATCH_KM);

    if (!reachedByProximity && !reachedByDock) {
      return {
        advanced: false,
        completedVoyage: null,
        completedStop: null,
        nextStop: stop,
        distanceKm: Number.isFinite(distKm) ? Math.round(distKm) : null,
        bearing: hasCoords ? compassBearing(lat, lon, stop.lat, stop.lon) : null
      };
    }

    const completedStop = stop;
    this.activeStopIndex = stopIdx + 1;

    if (this.activeStopIndex >= voyage.stops.length) {
      if (!this._completedSet.has(voyage.id)) {
        this._completedSet.add(voyage.id);
        this.completedVoyages.push(voyage.id);
      }

      const now = Date.now();
      this.journalEntries.unshift({
        id: `voyage_done_${now}_${voyage.id}`,
        timestamp: now,
        iso2: completedStop.iso2,
        countryName: completedStop.placeLabel,
        craft: normalizeCraft(this.lastPosition?.craft || voyage.recommendedCraft),
        placeLabel: voyage.title,
        totalKmAtArrival: Math.round(this.totalKm),
        note: `Completed Grand Voyage: ${voyage.title} (${voyage.stops.length} stops across Living Earth).`
      });
      if (this.journalEntries.length > MAX_JOURNAL_ENTRIES) {
        this.journalEntries.length = MAX_JOURNAL_ENTRIES;
      }

      this.activeVoyageId = null;
      this.activeStopIndex = 0;
      this.save();

      return {
        advanced: true,
        completedVoyage: voyage,
        completedStop,
        nextStop: null,
        state: null
      };
    }

    this.save();
    return {
      advanced: true,
      completedVoyage: null,
      completedStop,
      nextStop: voyage.stops[this.activeStopIndex],
      state: this.getActiveVoyageState(lat, lon)
    };
  }

  clearActiveVoyage() {
    this.activeVoyageId = null;
    this.activeStopIndex = 0;
    this.save();
  }

  getActiveVoyageState(fromLat = null, fromLon = null) {
    if (!this.activeVoyageId) return null;
    const voyage = VOYAGE_BY_ID.get(this.activeVoyageId);
    if (!voyage || !voyage.stops.length) return null;

    const stopIndex = clamp(this.activeStopIndex, 0, voyage.stops.length - 1);
    const currentStop = voyage.stops[stopIndex];

    const refLat = Number.isFinite(fromLat) ? fromLat : this.lastPosition?.lat;
    const refLon = Number.isFinite(fromLon) ? fromLon : this.lastPosition?.lon;

    let distanceKm = null;
    let bearingDeg = null;
    let cardinal = '';
    let arrow = '';

    if (Number.isFinite(refLat) && Number.isFinite(refLon)) {
      distanceKm = Math.round(haversineKm(refLat, refLon, currentStop.lat, currentStop.lon));
      const b = compassBearing(refLat, refLon, currentStop.lat, currentStop.lon);
      bearingDeg = Math.round(b.degrees);
      cardinal = b.cardinal;
      arrow = b.arrow;
    }

    return {
      voyage,
      voyageId: voyage.id,
      stopIndex,
      totalStops: voyage.stops.length,
      completedStops: stopIndex,
      progressRatio: stopIndex / voyage.stops.length,
      currentStop,
      nextStop: currentStop,
      distanceKm,
      bearingDeg,
      cardinal,
      arrow
    };
  }

  getSummary() {
    const totalKm = this.totalKm;
    const rankInfo = resolveExplorerRank(this.visitedIso2.size, totalKm);
    const allExplored = this.getAllExploredSet();
    return {
      distances: {
        shipKm: this.distances.shipKm,
        balloonKm: this.distances.balloonKm,
        planeKm: this.distances.planeKm,
        satelliteKm: this.distances.satelliteKm
      },
      distanceByCraft: {
        ship: this.distances.shipKm,
        balloon: this.distances.balloonKm,
        plane: this.distances.planeKm,
        satellite: this.distances.satelliteKm
      },
      shipKm: Math.round(this.distances.shipKm),
      balloonKm: Math.round(this.distances.balloonKm),
      planeKm: Math.round(this.distances.planeKm),
      satelliteKm: Math.round(this.distances.satelliteKm),
      totalKm: Math.round(totalKm),
      totalNm: Math.round(totalKm * NM_PER_KM),
      visitedIso2: [...this.visitedIso2],
      visitedCount: this.visitedIso2.size,
      orbitalScans: Array.from(this.orbitalScans),
      orbitalScanCount: this.orbitalScans.size,
      allExploredIso2: Array.from(allExplored),
      allExploredCount: allExplored.size,
      sightedLandmarks: [...this.sightedLandmarks],
      sightedLandmarksCount: this.sightedLandmarks.length,
      crossedFeatures: [...this.crossedFeatures],
      crossedFeaturesCount: this.crossedFeatures.length,
      journalEntries: [...this.journalEntries],
      routeSamples: this.routeSamples,
      routeSampleCount: this.routeSamples.length,
      completedVoyages: [...this.completedVoyages],
      completedVoyagesCount: this.completedVoyages.length,
      activeVoyageId: this.activeVoyageId,
      activeStopIndex: this.activeStopIndex,
      activeVoyage: this.getActiveVoyageState(),
      lastPosition: this.lastPosition ? { ...this.lastPosition } : null,
      rank: rankInfo.title,
      rankInfo
    };
  }

  save() {
    this._lastSaveMs = Date.now();
    this._dirty = false;
    try {
      if (typeof localStorage === 'undefined') return;
      const payload = {
        version: 2,
        distances: {
          shipKm: round3(this.distances.shipKm),
          balloonKm: round3(this.distances.balloonKm),
          planeKm: round3(this.distances.planeKm),
          satelliteKm: round3(this.distances.satelliteKm)
        },
        distanceByCraft: {
          ship: round3(this.distances.shipKm),
          balloon: round3(this.distances.balloonKm),
          plane: round3(this.distances.planeKm),
          satellite: round3(this.distances.satelliteKm)
        },
        visitedIso2: [...this.visitedIso2],
        orbitalScans: Array.from(this.orbitalScans),
        sightedLandmarks: this.sightedLandmarks,
        crossedFeatures: this.crossedFeatures,
        journalEntries: this.journalEntries.slice(0, MAX_JOURNAL_ENTRIES),
        routeSamples: this.routeSamples.slice(-MAX_ROUTE_SAMPLES),
        activeVoyageId: this.activeVoyageId,
        activeStopIndex: this.activeStopIndex,
        completedVoyages: this.completedVoyages,
        lastPosition: this.lastPosition,
        legacyAtlasMigrated: true
      };
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    } catch {
      // Safe no-op in private browsing / quota exceeded / non-browser environments
    }
  }

  reset() {
    this._initEmptyState();
    this.legacyAtlasMigrated = true;
    this._dirty = false;
    this._lastSaveMs = Date.now();
    this.save();
  }
}

// =============================================================================
// 3. 3D Craft-Coded Painted Route Ribbon & Grand Voyage Waypoint Renderer
// =============================================================================

export class VoyageRouteRenderer {
  constructor(sceneOrGlobe) {
    this.scene = sceneOrGlobe?.scene || sceneOrGlobe?.getWorldRefs?.()?.scene || sceneOrGlobe || null;
    this._disposed = false;

    this._root = new THREE.Group();
    this._root.name = 'VoyageRouteRenderer';

    // Scratch math vectors (zero per-frame allocations)
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._vMid = new THREE.Vector3();
    this._vPos = new THREE.Vector3();
    this._vNorm = new THREE.Vector3();
    this._upAxis = new THREE.Vector3(0, 1, 0);

    // 1. Pre-allocated craft-coded route ribbon (LineSegments avoids cutting through globe on teleport)
    this._routePosArr = new Float32Array(MAX_ROUTE_VERTS * 3);
    this._routeColArr = new Float32Array(MAX_ROUTE_VERTS * 3);
    this._routeGeo = new THREE.BufferGeometry();
    this._routePosAttr = new THREE.BufferAttribute(this._routePosArr, 3);
    this._routeColAttr = new THREE.BufferAttribute(this._routeColArr, 3);
    this._routePosAttr.setUsage(THREE.DynamicDrawUsage);
    this._routeColAttr.setUsage(THREE.DynamicDrawUsage);
    this._routeGeo.setAttribute('position', this._routePosAttr);
    this._routeGeo.setAttribute('color', this._routeColAttr);
    this._routeGeo.setDrawRange(0, 0);

    this._routeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this._routeLines = new THREE.LineSegments(this._routeGeo, this._routeMat);
    this._routeLines.frustumCulled = false;
    this._routeLines.renderOrder = 10;
    this._root.add(this._routeLines);

    // 2. Pre-allocated dashed golden geodesic Grand Voyage preview arc
    this._arcPosArr = new Float32Array(MAX_ARC_VERTS * 3);
    this._arcColArr = new Float32Array(MAX_ARC_VERTS * 3);
    this._arcGeo = new THREE.BufferGeometry();
    this._arcPosAttr = new THREE.BufferAttribute(this._arcPosArr, 3);
    this._arcColAttr = new THREE.BufferAttribute(this._arcColArr, 3);
    this._arcPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._arcColAttr.setUsage(THREE.DynamicDrawUsage);
    this._arcGeo.setAttribute('position', this._arcPosAttr);
    this._arcGeo.setAttribute('color', this._arcColAttr);
    this._arcGeo.setDrawRange(0, 0);

    this._arcMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this._arcLines = new THREE.LineSegments(this._arcGeo, this._arcMat);
    this._arcLines.frustumCulled = false;
    this._arcLines.renderOrder = 11;
    this._root.add(this._arcLines);

    // 3. Pooled stop surface marker rings along active Grand Voyage
    this._stopRingGeo = new THREE.RingGeometry(0.022, 0.036, 24);
    this._stopRingGeo.rotateX(-Math.PI * 0.5);
    this._stopRingGeo.translate(0, 0.006, 0);
    this._stopMarkers = [];
    for (let i = 0; i < MAX_STOP_MARKERS; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xf5c865,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(this._stopRingGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 12;
      this._root.add(mesh);
      this._stopMarkers.push({ mesh, mat });
    }

    // 4. Pulsing Golden Vertical Next-Stop Horizon Beacon (sleek, refined golden thread)
    this._beaconGroup = new THREE.Group();
    this._beaconGroup.visible = false;

    this._beaconBeamGeo = new THREE.CylinderGeometry(0.003, 0.012, 0.28, 10, 1, true);
    this._beaconBeamGeo.translate(0, 0.14, 0);
    this._beaconBeamMat = new THREE.MeshBasicMaterial({
      color: 0xf6cf71,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._beaconBeam = new THREE.Mesh(this._beaconBeamGeo, this._beaconBeamMat);
    this._beaconBeam.renderOrder = 16;
    this._beaconGroup.add(this._beaconBeam);

    this._beaconCrownGeo = new THREE.OctahedronGeometry(0.024, 0);
    this._beaconCrownMat = new THREE.MeshBasicMaterial({
      color: 0xffe49c,
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    });
    this._beaconCrown = new THREE.Mesh(this._beaconCrownGeo, this._beaconCrownMat);
    this._beaconCrown.position.set(0, 0.28, 0);
    this._beaconCrown.renderOrder = 17;
    this._beaconGroup.add(this._beaconCrown);

    this._beaconInnerRingGeo = new THREE.RingGeometry(0.026, 0.044, 28);
    this._beaconInnerRingGeo.rotateX(-Math.PI * 0.5);
    this._beaconInnerRingGeo.translate(0, 0.008, 0);
    this._beaconInnerRingMat = new THREE.MeshBasicMaterial({
      color: 0xf6cf71,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._beaconInnerRing = new THREE.Mesh(this._beaconInnerRingGeo, this._beaconInnerRingMat);
    this._beaconInnerRing.renderOrder = 15;
    this._beaconGroup.add(this._beaconInnerRing);

    this._beaconPulseRingGeo = new THREE.RingGeometry(0.044, 0.062, 28);
    this._beaconPulseRingGeo.rotateX(-Math.PI * 0.5);
    this._beaconPulseRingGeo.translate(0, 0.008, 0);
    this._beaconPulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xf5be58,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._beaconPulseRing = new THREE.Mesh(this._beaconPulseRingGeo, this._beaconPulseRingMat);
    this._beaconPulseRing.renderOrder = 14;
    this._beaconGroup.add(this._beaconPulseRing);

    this._root.add(this._beaconGroup);
    this._hasActiveBeacon = false;

    if (this.scene) {
      this.scene.add(this._root);
    }
  }

  /**
   * Spherical interpolation helper into `out` at radius `r` (handles antimeridian seamlessly).
   */
  _slerpPoint(u1, u2, omega, sinOmega, t, r, out) {
    if (sinOmega < 1e-5) {
      out.copy(u1).lerp(u2, t).normalize().multiplyScalar(r);
      return out;
    }
    const w1 = Math.sin((1 - t) * omega) / sinOmega;
    const w2 = Math.sin(t * omega) / sinOmega;
    out.set(
      (u1.x * w1 + u2.x * w2) * r,
      (u1.y * w1 + u2.y * w2) * r,
      (u1.z * w1 + u2.z * w2) * r
    );
    return out;
  }

  /**
   * Updates the pre-allocated craft-coded route ribbon from VoyageLogbookStore.routeSamples.
   * Subdivides segments > 2.5° so they hug the sphere cleanly and skips teleport gaps > 14°.
   */
  syncRoute(routeSamples = []) {
    if (this._disposed) return;
    if (!Array.isArray(routeSamples) || routeSamples.length < 2) {
      this._routeGeo.setDrawRange(0, 0);
      return;
    }

    const posArr = this._routePosArr;
    const colArr = this._routeColArr;
    const u1 = this._v1;
    const u2 = this._v2;
    const pA = this._vPos;
    const pB = this._vMid;

    let vertIdx = 0;

    for (let i = 0; i < routeSamples.length - 1; i++) {
      const a = routeSamples[i];
      const b = routeSamples[i + 1];
      if (
        !Number.isFinite(a?.lat) ||
        !Number.isFinite(a?.lon) ||
        !Number.isFinite(b?.lat) ||
        !Number.isFinite(b?.lon)
      ) {
        continue;
      }

      latLonToVec3Into(a.lat, a.lon, 1, u1);
      latLonToVec3Into(b.lat, b.lon, 1, u2);
      const dot = clamp(u1.dot(u2), -1, 1);
      const omega = Math.acos(dot);
      const deg = omega * RAD2DEG;

      // Skip discontinuities (e.g., jumping to a new Grand Voyage across the planet)
      if (deg < 0.02 || deg > 14.0) continue;

      const color = CRAFT_COLORS[normalizeCraft(b.craft || a.craft)] || CRAFT_COLORS.ship;
      const steps = deg > 2.5 ? Math.min(4, Math.ceil(deg / 2.2)) : 1;
      const sinOmega = Math.sin(omega);

      for (let s = 0; s < steps; s++) {
        if (vertIdx + 2 > MAX_ROUTE_VERTS) break;

        const t0 = s / steps;
        const t1 = (s + 1) / steps;
        this._slerpPoint(u1, u2, omega, sinOmega, t0, ROUTE_RADIUS, pA);
        this._slerpPoint(u1, u2, omega, sinOmega, t1, ROUTE_RADIUS, pB);

        const o0 = vertIdx * 3;
        posArr[o0] = pA.x;
        posArr[o0 + 1] = pA.y;
        posArr[o0 + 2] = pA.z;
        colArr[o0] = color.r;
        colArr[o0 + 1] = color.g;
        colArr[o0 + 2] = color.b;

        const o1 = (vertIdx + 1) * 3;
        posArr[o1] = pB.x;
        posArr[o1 + 1] = pB.y;
        posArr[o1 + 2] = pB.z;
        colArr[o1] = color.r;
        colArr[o1 + 1] = color.g;
        colArr[o1 + 2] = color.b;

        vertIdx += 2;
      }

      if (vertIdx + 2 > MAX_ROUTE_VERTS) break;
    }

    this._routeGeo.setDrawRange(0, vertIdx);
    this._routePosAttr.needsUpdate = true;
    this._routeColAttr.needsUpdate = true;
  }

  /**
   * Updates the dashed golden geodesic Grand Voyage preview arcs, stop markers, and Next-Stop Horizon Beacon.
   */
  syncActiveVoyage(voyage, activeStopIndex = 0) {
    if (this._disposed) return;

    // Hide everything cleanly if no active voyage
    if (!voyage || !Array.isArray(voyage.stops) || voyage.stops.length === 0) {
      this._arcGeo.setDrawRange(0, 0);
      this._beaconGroup.visible = false;
      this._hasActiveBeacon = false;
      for (let i = 0; i < this._stopMarkers.length; i++) {
        this._stopMarkers[i].mesh.visible = false;
      }
      return;
    }

    const stops = voyage.stops;
    const clampedIdx = clamp(Math.floor(activeStopIndex) || 0, 0, stops.length - 1);

    // 1. Place stop surface rings
    for (let i = 0; i < this._stopMarkers.length; i++) {
      const marker = this._stopMarkers[i];
      if (i < stops.length) {
        const stop = stops[i];
        latLonToVec3Into(stop.lat, stop.lon, ROUTE_RADIUS, this._vPos);
        marker.mesh.position.copy(this._vPos);
        this._vNorm.copy(this._vPos).normalize();
        marker.mesh.quaternion.setFromUnitVectors(this._upAxis, this._vNorm);

        if (i < clampedIdx) {
          marker.mat.color.setHex(0x38d9c0); // Completed stop
          marker.mat.opacity = 0.52;
        } else if (i === clampedIdx) {
          marker.mat.color.setHex(0xffe49c); // Active target (also has tall beacon)
          marker.mat.opacity = 0.85;
        } else {
          marker.mat.color.setHex(0xe5b869); // Upcoming stop
          marker.mat.opacity = 0.62;
        }
        marker.mesh.visible = true;
      } else {
        marker.mesh.visible = false;
      }
    }

    // 2. Place pulsing golden vertical Next-Stop Horizon Beacon
    const targetStop = stops[clampedIdx];
    latLonToVec3Into(targetStop.lat, targetStop.lon, ROUTE_RADIUS, this._vPos);
    this._beaconGroup.position.copy(this._vPos);
    this._vNorm.copy(this._vPos).normalize();
    this._beaconGroup.quaternion.setFromUnitVectors(this._upAxis, this._vNorm);
    this._beaconGroup.visible = true;
    this._hasActiveBeacon = true;

    // 3. Build dashed golden geodesic arcs between consecutive stops
    const posArr = this._arcPosArr;
    const colArr = this._arcColArr;
    const u1 = this._v1;
    const u2 = this._v2;
    const pA = this._vPos;
    const pB = this._vMid;

    let vertIdx = 0;

    for (let i = 0; i < stops.length - 1; i++) {
      const sA = stops[i];
      const sB = stops[i + 1];
      latLonToVec3Into(sA.lat, sA.lon, 1, u1);
      latLonToVec3Into(sB.lat, sB.lon, 1, u2);

      const dot = clamp(u1.dot(u2), -1, 1);
      const omega = Math.acos(dot);
      const sinOmega = Math.sin(omega);
      const deg = omega * RAD2DEG;
      if (deg < 0.2) continue;

      // Dash every ~2.2° (dash 58%, gap 42%) along the great-circle arc
      const dashCount = clamp(Math.round(deg / 2.2), 6, 68);
      const legColor =
        i < clampedIdx - 1
          ? ARC_COLOR_DONE
          : i === clampedIdx - 1 || (clampedIdx === 0 && i === 0)
            ? ARC_COLOR_ACTIVE
            : ARC_COLOR_FUTURE;

      const liftScale = Math.min(ARC_MAX_LIFT, deg * 0.0012);

      for (let d = 0; d < dashCount; d++) {
        if (vertIdx + 2 > MAX_ARC_VERTS) break;

        const t0 = d / dashCount;
        const t1 = Math.min(1, (d + 0.56) / dashCount);
        const r0 = ARC_BASE_RADIUS + Math.sin(t0 * Math.PI) * liftScale;
        const r1 = ARC_BASE_RADIUS + Math.sin(t1 * Math.PI) * liftScale;

        this._slerpPoint(u1, u2, omega, sinOmega, t0, r0, pA);
        this._slerpPoint(u1, u2, omega, sinOmega, t1, r1, pB);

        const o0 = vertIdx * 3;
        posArr[o0] = pA.x;
        posArr[o0 + 1] = pA.y;
        posArr[o0 + 2] = pA.z;
        colArr[o0] = legColor.r;
        colArr[o0 + 1] = legColor.g;
        colArr[o0 + 2] = legColor.b;

        const o1 = (vertIdx + 1) * 3;
        posArr[o1] = pB.x;
        posArr[o1 + 1] = pB.y;
        posArr[o1 + 2] = pB.z;
        colArr[o1] = legColor.r;
        colArr[o1 + 1] = legColor.g;
        colArr[o1 + 2] = legColor.b;

        vertIdx += 2;
      }

      if (vertIdx + 2 > MAX_ARC_VERTS) break;
    }

    this._arcGeo.setDrawRange(0, vertIdx);
    this._arcPosAttr.needsUpdate = true;
    this._arcColAttr.needsUpdate = true;
  }

  /**
   * Zero-GC per-frame animation for the golden Next-Stop Horizon Beacon & arc shimmer.
   */
  update(elapsedSec = 0, camDist = 11.4) {
    if (this._disposed) return;

    // Subtle cartographic ink in close Follow View, vibrant golden-teal track in Orbital Chart View
    const orbitMix = clamp((camDist - 12.2) / 5.5, 0, 1);
    this._routeMat.opacity = 0.28 + 0.64 * orbitMix;

    // Gentle arc breathing
    this._arcMat.opacity = (0.48 + 0.34 * orbitMix) + 0.10 * Math.sin(elapsedSec * 1.6);

    if (!this._hasActiveBeacon) return;

    // Scale beacon smoothly with camera distance so it stays visible in both Follow Horizon and Orbital Chart views
    const distScale = clamp(0.86 + (camDist - 11.0) * 0.085, 0.85, 2.2);
    this._beaconGroup.scale.setScalar(distScale);

    const wave = Math.sin(elapsedSec * 2.8);
    this._beaconCrown.rotation.y = elapsedSec * 1.35;
    this._beaconCrown.position.y = 0.28 + 0.022 * wave;

    this._beaconBeamMat.opacity = 0.36 + 0.16 * (0.5 + 0.5 * wave);
    this._beaconInnerRingMat.opacity = 0.56 + 0.18 * (0.5 + 0.5 * wave);

    // Expanding surface ripple ring
    const rippleT = (elapsedSec * 0.65) % 1;
    const rippleScale = 0.85 + rippleT * 1.35;
    this._beaconPulseRing.scale.set(rippleScale, 1, rippleScale);
    this._beaconPulseRingMat.opacity = (1 - rippleT) * 0.44;
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    if (this.scene && this._root) {
      this.scene.remove(this._root);
    }

    this._routeGeo.dispose();
    this._routeMat.dispose();
    this._arcGeo.dispose();
    this._arcMat.dispose();
    this._stopRingGeo.dispose();
    for (const m of this._stopMarkers) {
      m.mat.dispose();
    }
    this._stopMarkers.length = 0;

    this._beaconBeamGeo.dispose();
    this._beaconBeamMat.dispose();
    this._beaconCrownGeo.dispose();
    this._beaconCrownMat.dispose();
    this._beaconInnerRingGeo.dispose();
    this._beaconInnerRingMat.dispose();
    this._beaconPulseRingGeo.dispose();
    this._beaconPulseRingMat.dispose();
  }
}

export default GRAND_VOYAGES;

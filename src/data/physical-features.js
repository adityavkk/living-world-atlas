// Curated National Geographic Physical Geography Layer for Living World Atlas.
// 78 iconic real-world landforms & hydrographic features across all continents and oceans,
// with exact geographic coordinates, LOD zoom windows (camera distance units),
// cartographic priority tiers, and delicate screen-space alignment angles.

export const PHYSICAL_FEATURE_KINDS = Object.freeze([
  'mountain',
  'desert',
  'river',
  'sea',
  'strait',
  'reef',
  'lake',
  'basin',
  'plateau'
]);

export const HYDROGRAPHY_KINDS = new Set(['sea', 'river', 'strait', 'reef', 'lake']);
export const LANDFORM_KINDS = new Set(['mountain', 'desert', 'basin', 'plateau']);

/**
 * @typedef {Object} PhysicalFeature
 * @property {string} id
 * @property {string} name
 * @property {'mountain'|'desert'|'river'|'sea'|'strait'|'reef'|'lake'|'basin'|'plateau'} kind
 * @property {number} lat
 * @property {number} lon
 * @property {number} minDist
 * @property {number} maxDist
 * @property {number} priority
 * @property {number} [angleDeg]
 */

/** @type {ReadonlyArray<PhysicalFeature>} */
export const PHYSICAL_FEATURES = Object.freeze([
  // ---------------------------------------------------------------------------
  // Mountain Ranges & Plateaus (19)
  // ---------------------------------------------------------------------------
  {
    id: 'himalayas',
    name: 'Himalayas',
    kind: 'mountain',
    lat: 29.8,
    lon: 82.5,
    minDist: 12.6,
    maxDist: 29.0,
    priority: 10,
    angleDeg: 18
  },
  {
    id: 'andes',
    name: 'Andes',
    kind: 'mountain',
    lat: -30.5,
    lon: -70.0,
    minDist: 12.6,
    maxDist: 29.0,
    priority: 10,
    angleDeg: -8
  },
  {
    id: 'alps',
    name: 'Alps',
    kind: 'mountain',
    lat: 46.3,
    lon: 10.6,
    minDist: 12.6,
    maxDist: 24.5,
    priority: 9,
    angleDeg: -10
  },
  {
    id: 'rocky_mountains',
    name: 'Rocky Mountains',
    kind: 'mountain',
    lat: 44.5,
    lon: -109.6,
    minDist: 12.6,
    maxDist: 27.8,
    priority: 9,
    angleDeg: 22
  },
  {
    id: 'ural_mountains',
    name: 'Ural Mountains',
    kind: 'mountain',
    lat: 60.5,
    lon: 59.5,
    minDist: 12.6,
    maxDist: 25.5,
    priority: 8,
    angleDeg: -10
  },
  {
    id: 'caucasus',
    name: 'Caucasus',
    kind: 'mountain',
    lat: 43.3,
    lon: 42.9,
    minDist: 12.6,
    maxDist: 22.0,
    priority: 7,
    angleDeg: 18
  },
  {
    id: 'atlas_mountains',
    name: 'High Atlas Mountains',
    kind: 'mountain',
    lat: 31.3,
    lon: -7.5,
    minDist: 12.6,
    maxDist: 23.8,
    priority: 8,
    angleDeg: 0
  },
  {
    id: 'ethiopian_highlands',
    name: 'Ethiopian Highlands',
    kind: 'plateau',
    lat: 11.2,
    lon: 38.4,
    minDist: 12.6,
    maxDist: 22.5,
    priority: 7,
    angleDeg: -8
  },
  {
    id: 'tibetan_plateau',
    name: 'Tibetan Plateau',
    kind: 'plateau',
    lat: 33.4,
    lon: 90.2,
    minDist: 12.6,
    maxDist: 27.5,
    priority: 9,
    angleDeg: 4
  },
  {
    id: 'drakensberg',
    name: 'Drakensberg',
    kind: 'mountain',
    lat: -29.3,
    lon: 29.4,
    minDist: 12.6,
    maxDist: 21.0,
    priority: 6,
    angleDeg: -20
  },
  {
    id: 'pyrenees',
    name: 'Pyrenees',
    kind: 'mountain',
    lat: 42.7,
    lon: 0.7,
    minDist: 12.6,
    maxDist: 19.5,
    priority: 6,
    angleDeg: 10
  },
  {
    id: 'carpathians',
    name: 'Carpathians',
    kind: 'mountain',
    lat: 47.6,
    lon: 25.0,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 6,
    angleDeg: 18
  },
  {
    id: 'zagros_mountains',
    name: 'Zagros Mountains',
    kind: 'mountain',
    lat: 31.6,
    lon: 50.8,
    minDist: 12.6,
    maxDist: 21.8,
    priority: 7,
    angleDeg: 24
  },
  {
    id: 'appalachian_mountains',
    name: 'Appalachian Mountains',
    kind: 'mountain',
    lat: 37.6,
    lon: -80.5,
    minDist: 12.6,
    maxDist: 23.5,
    priority: 8,
    angleDeg: -22
  },
  {
    id: 'great_dividing_range',
    name: 'Great Dividing Range',
    kind: 'mountain',
    lat: -31.2,
    lon: 151.4,
    minDist: 12.6,
    maxDist: 23.0,
    priority: 7,
    angleDeg: -16
  },
  {
    id: 'altai_mountains',
    name: 'Altai Mountains',
    kind: 'mountain',
    lat: 49.2,
    lon: 87.8,
    minDist: 12.6,
    maxDist: 22.8,
    priority: 7,
    angleDeg: 18
  },
  {
    id: 'southern_alps',
    name: 'Southern Alps',
    kind: 'mountain',
    lat: -43.6,
    lon: 170.2,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 6,
    angleDeg: -24
  },
  {
    id: 'karakoram',
    name: 'Karakoram',
    kind: 'mountain',
    lat: 35.9,
    lon: 76.5,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 7,
    angleDeg: 18
  },
  {
    id: 'hindu_kush',
    name: 'Hindu Kush',
    kind: 'mountain',
    lat: 36.2,
    lon: 71.0,
    minDist: 12.6,
    maxDist: 20.0,
    priority: 6,
    angleDeg: -16
  },

  // ---------------------------------------------------------------------------
  // Deserts & Great Basins (15)
  // ---------------------------------------------------------------------------
  {
    id: 'sahara',
    name: 'Sahara',
    kind: 'desert',
    lat: 23.5,
    lon: 10.5,
    minDist: 12.8,
    maxDist: 29.5,
    priority: 10,
    angleDeg: 0
  },
  {
    id: 'gobi_desert',
    name: 'Gobi Desert',
    kind: 'desert',
    lat: 42.6,
    lon: 103.5,
    minDist: 12.6,
    maxDist: 26.8,
    priority: 9,
    angleDeg: -6
  },
  {
    id: 'arabian_desert',
    name: 'Arabian Desert',
    kind: 'desert',
    lat: 20.6,
    lon: 49.6,
    minDist: 12.6,
    maxDist: 26.2,
    priority: 9,
    angleDeg: -8
  },
  {
    id: 'kalahari_desert',
    name: 'Kalahari Desert',
    kind: 'desert',
    lat: -23.8,
    lon: 22.2,
    minDist: 12.6,
    maxDist: 24.5,
    priority: 8,
    angleDeg: 0
  },
  {
    id: 'namib_desert',
    name: 'Namib Desert',
    kind: 'desert',
    lat: -24.5,
    lon: 15.2,
    minDist: 12.6,
    maxDist: 21.0,
    priority: 7,
    angleDeg: 14
  },
  {
    id: 'atacama_desert',
    name: 'Atacama Desert',
    kind: 'desert',
    lat: -22.8,
    lon: -69.0,
    minDist: 12.6,
    maxDist: 22.5,
    priority: 8,
    angleDeg: 8
  },
  {
    id: 'patagonia',
    name: 'Patagonia',
    kind: 'plateau',
    lat: -46.2,
    lon: -69.8,
    minDist: 12.6,
    maxDist: 25.5,
    priority: 8,
    angleDeg: -10
  },
  {
    id: 'sonoran_desert',
    name: 'Sonoran Desert',
    kind: 'desert',
    lat: 31.6,
    lon: -112.6,
    minDist: 12.6,
    maxDist: 22.5,
    priority: 7,
    angleDeg: 14
  },
  {
    id: 'great_victoria_desert',
    name: 'Great Victoria Desert',
    kind: 'desert',
    lat: -28.8,
    lon: 128.5,
    minDist: 12.6,
    maxDist: 25.0,
    priority: 8,
    angleDeg: 4
  },
  {
    id: 'karakum_desert',
    name: 'Karakum Desert',
    kind: 'desert',
    lat: 40.4,
    lon: 58.6,
    minDist: 12.6,
    maxDist: 21.0,
    priority: 6,
    angleDeg: 10
  },
  {
    id: 'taklamakan_desert',
    name: 'Taklamakan Desert',
    kind: 'desert',
    lat: 39.0,
    lon: 82.5,
    minDist: 12.6,
    maxDist: 24.0,
    priority: 8,
    angleDeg: -6
  },
  {
    id: 'amazon_basin',
    name: 'Amazon Basin',
    kind: 'basin',
    lat: -5.2,
    lon: -64.5,
    minDist: 12.8,
    maxDist: 28.8,
    priority: 10,
    angleDeg: 4
  },
  {
    id: 'congo_basin',
    name: 'Congo Basin',
    kind: 'basin',
    lat: -2.0,
    lon: 20.5,
    minDist: 12.8,
    maxDist: 26.0,
    priority: 9,
    angleDeg: 0
  },
  {
    id: 'great_rift_valley',
    name: 'Great Rift Valley',
    kind: 'basin',
    lat: -2.8,
    lon: 35.8,
    minDist: 12.6,
    maxDist: 23.0,
    priority: 8,
    angleDeg: -12
  },
  {
    id: 'siberia',
    name: 'Siberia',
    kind: 'basin',
    lat: 64.2,
    lon: 84.5,
    minDist: 12.8,
    maxDist: 28.0,
    priority: 9,
    angleDeg: 0
  },

  // ---------------------------------------------------------------------------
  // Major Rivers (16)
  // ---------------------------------------------------------------------------
  {
    id: 'nile_river',
    name: 'Nile River',
    kind: 'river',
    lat: 21.2,
    lon: 31.0,
    minDist: 12.6,
    maxDist: 21.5,
    priority: 9,
    angleDeg: -14
  },
  {
    id: 'amazon_river',
    name: 'Amazon River',
    kind: 'river',
    lat: -2.6,
    lon: -58.2,
    minDist: 12.6,
    maxDist: 21.5,
    priority: 9,
    angleDeg: -6
  },
  {
    id: 'yangtze_river',
    name: 'Yangtze River',
    kind: 'river',
    lat: 30.6,
    lon: 113.8,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 8,
    angleDeg: -8
  },
  {
    id: 'mississippi_river',
    name: 'Mississippi River',
    kind: 'river',
    lat: 35.4,
    lon: -90.1,
    minDist: 12.6,
    maxDist: 21.0,
    priority: 8,
    angleDeg: -12
  },
  {
    id: 'danube_river',
    name: 'Danube River',
    kind: 'river',
    lat: 44.6,
    lon: 22.5,
    minDist: 12.6,
    maxDist: 19.8,
    priority: 8,
    angleDeg: 10
  },
  {
    id: 'mekong_river',
    name: 'Mekong River',
    kind: 'river',
    lat: 15.4,
    lon: 105.8,
    minDist: 12.6,
    maxDist: 19.5,
    priority: 7,
    angleDeg: 18
  },
  {
    id: 'ganges_river',
    name: 'Ganges River',
    kind: 'river',
    lat: 25.4,
    lon: 83.2,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 8,
    angleDeg: 12
  },
  {
    id: 'congo_river',
    name: 'Congo River',
    kind: 'river',
    lat: 2.1,
    lon: 21.5,
    minDist: 12.6,
    maxDist: 20.0,
    priority: 8,
    angleDeg: -6
  },
  {
    id: 'niger_river',
    name: 'Niger River',
    kind: 'river',
    lat: 15.8,
    lon: -1.2,
    minDist: 12.6,
    maxDist: 19.8,
    priority: 7,
    angleDeg: 10
  },
  {
    id: 'tigris_euphrates',
    name: 'Tigris–Euphrates',
    kind: 'river',
    lat: 32.0,
    lon: 45.6,
    minDist: 12.6,
    maxDist: 19.8,
    priority: 7,
    angleDeg: 22
  },
  {
    id: 'zambezi_river',
    name: 'Zambezi River',
    kind: 'river',
    lat: -16.2,
    lon: 29.2,
    minDist: 12.6,
    maxDist: 19.5,
    priority: 7,
    angleDeg: -4
  },
  {
    id: 'volga_river',
    name: 'Volga River',
    kind: 'river',
    lat: 50.8,
    lon: 45.8,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 8,
    angleDeg: -18
  },
  {
    id: 'indus_river',
    name: 'Indus River',
    kind: 'river',
    lat: 27.8,
    lon: 68.8,
    minDist: 12.6,
    maxDist: 20.0,
    priority: 7,
    angleDeg: -20
  },
  {
    id: 'murray_darling',
    name: 'Murray–Darling',
    kind: 'river',
    lat: -33.4,
    lon: 143.2,
    minDist: 12.6,
    maxDist: 19.5,
    priority: 7,
    angleDeg: -10
  },
  {
    id: 'rhine_river',
    name: 'Rhine River',
    kind: 'river',
    lat: 50.2,
    lon: 7.7,
    minDist: 12.6,
    maxDist: 18.2,
    priority: 6,
    angleDeg: 18
  },
  {
    id: 'parana_river',
    name: 'Paraná River',
    kind: 'river',
    lat: -28.2,
    lon: -58.8,
    minDist: 12.6,
    maxDist: 20.0,
    priority: 7,
    angleDeg: -18
  },

  // ---------------------------------------------------------------------------
  // Seas, Gulfs, Straits, Canals, Reefs & Great Lakes (28)
  // ---------------------------------------------------------------------------
  {
    id: 'mediterranean_sea',
    name: 'Mediterranean Sea',
    kind: 'sea',
    lat: 35.4,
    lon: 17.5,
    minDist: 12.6,
    maxDist: 28.8,
    priority: 10,
    angleDeg: 6
  },
  {
    id: 'red_sea',
    name: 'Red Sea',
    kind: 'sea',
    lat: 20.4,
    lon: 38.6,
    minDist: 12.6,
    maxDist: 26.2,
    priority: 9,
    angleDeg: 24
  },
  {
    id: 'caribbean_sea',
    name: 'Caribbean Sea',
    kind: 'sea',
    lat: 15.2,
    lon: -75.2,
    minDist: 12.6,
    maxDist: 28.5,
    priority: 10,
    angleDeg: 4
  },
  {
    id: 'black_sea',
    name: 'Black Sea',
    kind: 'sea',
    lat: 43.2,
    lon: 34.2,
    minDist: 12.6,
    maxDist: 24.8,
    priority: 8,
    angleDeg: 0
  },
  {
    id: 'baltic_sea',
    name: 'Baltic Sea',
    kind: 'sea',
    lat: 57.2,
    lon: 19.6,
    minDist: 12.6,
    maxDist: 23.2,
    priority: 8,
    angleDeg: -18
  },
  {
    id: 'north_sea',
    name: 'North Sea',
    kind: 'sea',
    lat: 56.2,
    lon: 3.4,
    minDist: 12.6,
    maxDist: 23.8,
    priority: 8,
    angleDeg: 8
  },
  {
    id: 'caspian_sea',
    name: 'Caspian Sea',
    kind: 'sea',
    lat: 41.8,
    lon: 50.8,
    minDist: 12.6,
    maxDist: 25.8,
    priority: 9,
    angleDeg: 12
  },
  {
    id: 'arabian_sea',
    name: 'Arabian Sea',
    kind: 'sea',
    lat: 15.2,
    lon: 64.5,
    minDist: 12.6,
    maxDist: 28.8,
    priority: 10,
    angleDeg: 0
  },
  {
    id: 'bay_of_bengal',
    name: 'Bay of Bengal',
    kind: 'sea',
    lat: 14.2,
    lon: 88.2,
    minDist: 12.6,
    maxDist: 28.5,
    priority: 10,
    angleDeg: 0
  },
  {
    id: 'south_china_sea',
    name: 'South China Sea',
    kind: 'sea',
    lat: 13.5,
    lon: 114.2,
    minDist: 12.6,
    maxDist: 27.8,
    priority: 10,
    angleDeg: -14
  },
  {
    id: 'sea_of_japan',
    name: 'Sea of Japan',
    kind: 'sea',
    lat: 39.6,
    lon: 134.2,
    minDist: 12.6,
    maxDist: 25.8,
    priority: 9,
    angleDeg: -18
  },
  {
    id: 'coral_sea',
    name: 'Coral Sea',
    kind: 'sea',
    lat: -16.8,
    lon: 154.5,
    minDist: 12.6,
    maxDist: 27.2,
    priority: 9,
    angleDeg: 8
  },
  {
    id: 'tasman_sea',
    name: 'Tasman Sea',
    kind: 'sea',
    lat: -38.2,
    lon: 161.2,
    minDist: 12.6,
    maxDist: 27.2,
    priority: 9,
    angleDeg: 0
  },
  {
    id: 'bering_sea',
    name: 'Bering Sea',
    kind: 'sea',
    lat: 58.2,
    lon: -175.0,
    minDist: 12.6,
    maxDist: 27.8,
    priority: 9,
    angleDeg: 0
  },
  {
    id: 'persian_gulf',
    name: 'Persian Gulf',
    kind: 'sea',
    lat: 26.8,
    lon: 51.6,
    minDist: 12.6,
    maxDist: 22.8,
    priority: 8,
    angleDeg: 20
  },
  {
    id: 'gulf_of_mexico',
    name: 'Gulf of Mexico',
    kind: 'sea',
    lat: 25.0,
    lon: -90.0,
    minDist: 12.6,
    maxDist: 28.8,
    priority: 10,
    angleDeg: 0
  },
  {
    id: 'strait_of_gibraltar',
    name: 'Strait of Gibraltar',
    kind: 'strait',
    lat: 35.98,
    lon: -5.6,
    minDist: 12.6,
    maxDist: 19.8,
    priority: 8,
    angleDeg: -6
  },
  {
    id: 'bosphorus',
    name: 'Bosphorus',
    kind: 'strait',
    lat: 41.12,
    lon: 29.07,
    minDist: 12.6,
    maxDist: 18.2,
    priority: 7,
    angleDeg: -12
  },
  {
    id: 'strait_of_malacca',
    name: 'Strait of Malacca',
    kind: 'strait',
    lat: 3.2,
    lon: 100.6,
    minDist: 12.6,
    maxDist: 20.5,
    priority: 8,
    angleDeg: 24
  },
  {
    id: 'strait_of_hormuz',
    name: 'Strait of Hormuz',
    kind: 'strait',
    lat: 26.58,
    lon: 56.25,
    minDist: 12.6,
    maxDist: 19.2,
    priority: 7,
    angleDeg: -14
  },
  {
    id: 'bering_strait',
    name: 'Bering Strait',
    kind: 'strait',
    lat: 65.7,
    lon: -168.9,
    minDist: 12.6,
    maxDist: 21.5,
    priority: 8,
    angleDeg: 0
  },
  {
    id: 'drake_passage',
    name: 'Drake Passage',
    kind: 'strait',
    lat: -58.5,
    lon: -65.0,
    minDist: 12.6,
    maxDist: 25.8,
    priority: 8,
    angleDeg: 6
  },
  {
    id: 'suez_canal',
    name: 'Suez Canal',
    kind: 'strait',
    lat: 30.45,
    lon: 32.35,
    minDist: 12.6,
    maxDist: 18.8,
    priority: 7,
    angleDeg: 12
  },
  {
    id: 'panama_canal',
    name: 'Panama Canal',
    kind: 'strait',
    lat: 9.08,
    lon: -79.68,
    minDist: 12.6,
    maxDist: 18.8,
    priority: 7,
    angleDeg: 14
  },
  {
    id: 'great_barrier_reef',
    name: 'Great Barrier Reef',
    kind: 'reef',
    lat: -18.2,
    lon: 147.6,
    minDist: 12.6,
    maxDist: 23.8,
    priority: 9,
    angleDeg: 24
  },
  {
    id: 'lake_victoria',
    name: 'Lake Victoria',
    kind: 'lake',
    lat: -1.1,
    lon: 32.9,
    minDist: 12.6,
    maxDist: 20.8,
    priority: 8,
    angleDeg: 0
  },
  {
    id: 'lake_baikal',
    name: 'Lake Baikal',
    kind: 'lake',
    lat: 53.5,
    lon: 108.1,
    minDist: 12.6,
    maxDist: 21.8,
    priority: 8,
    angleDeg: -22
  },
  {
    id: 'lake_titicaca',
    name: 'Lake Titicaca',
    kind: 'lake',
    lat: -15.84,
    lon: -69.34,
    minDist: 12.6,
    maxDist: 19.8,
    priority: 7,
    angleDeg: 18
  }
]);

export default PHYSICAL_FEATURES;

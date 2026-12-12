// Open-World Discovery Game Loop:
// - World Passport & Tactile Vector Stamp Book (6 regional silhouettes, biome emblems, weathered ink, Expedition Medallions)
// - Curated Narrative "Atlas Expeditions" (6 handcrafted Voyager-style multi-stop journeys with collectible medallions)
// - Deterministic Date-Seeded Daily World Discovery Challenge (3 rounds, Mulberry32 PRNG, Explorer Streak & shareable summary)
// - 3 Replayable Classic Discovery Quests: Audio & Flag Mystery, Border-Hop Overland Journey, Ethnomusicology & Wonder Trails
// - Guided World Tour ("Grand Voyage") with free-roam breakaway

import { ATLAS_EXPEDITIONS, getExpeditionById } from '../data/expeditions.js';

const bookIcon = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
  <path d="M12 6C9 4 6 4 2 4v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v14"/>
</svg>`;

const STORAGE_KEY = 'living-world-atlas-save-v1';

const CONTINENTS = [
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Oceania'
];

const CONTINENT_META = {
  Africa: {
    color: '#efb04a',
    softBg: 'rgba(239, 176, 74, 0.14)',
    ink: '#f3b756',
    shape: 'diamond',
    short: 'Africa'
  },
  Asia: {
    color: '#eb6c59',
    softBg: 'rgba(235, 108, 89, 0.14)',
    ink: '#f07967',
    shape: 'scalloped',
    short: 'Asia'
  },
  Europe: {
    color: '#6ca2ff',
    softBg: 'rgba(108, 162, 255, 0.14)',
    ink: '#7fb0ff',
    shape: 'postmark',
    short: 'Europe'
  },
  'North America': {
    color: '#43c89f',
    softBg: 'rgba(67, 200, 159, 0.14)',
    ink: '#54d4ad',
    shape: 'hexagonal',
    short: 'N. America'
  },
  'South America': {
    color: '#ee77a8',
    softBg: 'rgba(238, 119, 168, 0.14)',
    ink: '#f38ab5',
    shape: 'sunburst',
    short: 'S. America'
  },
  Oceania: {
    color: '#46cae8',
    softBg: 'rgba(70, 202, 232, 0.14)',
    ink: '#62d7f2',
    shape: 'wave',
    short: 'Oceania'
  }
};

const EXPLORER_RANKS = [
  { level: 1, min: 0, nextThreshold: 3, name: 'Armchair Traveler', motto: 'The atlas lies open before you' },
  { level: 2, min: 3, nextThreshold: 10, name: 'Horizon Wayfarer', motto: 'Following trade winds across distant seas' },
  { level: 3, min: 10, nextThreshold: 25, name: 'World Cartographer', motto: 'Charting borders, rivers, and capitals' },
  { level: 4, min: 25, nextThreshold: 55, name: 'Ethnomusicologist', motto: 'Fluent in the scales and rhythms of Earth' },
  { level: 5, min: 55, nextThreshold: 110, name: 'Cultural Envoy', motto: 'Ambassador of living heritage and wonder' },
  { level: 6, min: 110, nextThreshold: null, name: 'Grand Atlas Laureate', motto: 'Master chronicler of our living planet' }
];

const ICONIC_MYSTERY_POOL = [
  'JP', 'IN', 'EG', 'GR', 'BR', 'PE', 'MA', 'TR', 'CN', 'KR',
  'ID', 'KE', 'ML', 'GH', 'ZA', 'IE', 'NO', 'CH', 'ES', 'IT',
  'FR', 'MX', 'US', 'AU', 'NZ', 'VN', 'TH', 'MN', 'ET', 'IS',
  'CU', 'AR', 'CO', 'PT', 'JO', 'IR', 'GE', 'FJ', 'NG', 'SE',
  'RU', 'PH', 'JM', 'PK', 'BO', 'TZ', 'UA', 'HU', 'CZ', 'GB',
  'NP', 'KH', 'LK', 'CA', 'CL', 'EC', 'SN', 'MG', 'NA', 'OM'
];

const BORDER_HOP_CANDIDATES = [
  // Europe (3–6 hops)
  {
    id: 'pt-it',
    start: 'PT',
    end: 'IT',
    title: 'Mediterranean Crossing',
    subtitle: 'Atlantic cliffs of Portugal to the Roman hills of Italy'
  },
  {
    id: 'pt-pl',
    start: 'PT',
    end: 'PL',
    title: 'Atlantic to Central Europe',
    subtitle: 'Cross Western and Central Europe from Iberia to the Vistula'
  },
  {
    id: 'de-gr',
    start: 'DE',
    end: 'GR',
    title: 'Danube to the Aegean',
    subtitle: 'Journey from Central Europe down to the Greek seas'
  },
  {
    id: 'pt-ro',
    start: 'PT',
    end: 'RO',
    title: 'Iberia to the Black Sea',
    subtitle: 'Epic six-border crossing from Atlantic Lisbon to the Carpathians'
  },
  // Africa (3–4 hops)
  {
    id: 'ma-eg',
    start: 'MA',
    end: 'EG',
    title: 'Maghreb to the Nile',
    subtitle: 'Follow the sunlit North African coast overland'
  },
  {
    id: 'sn-gh',
    start: 'SN',
    end: 'GH',
    title: 'West African Gold Road',
    subtitle: 'Journey from the Atlantic cape to the Gulf of Guinea'
  },
  {
    id: 'ke-za',
    start: 'KE',
    end: 'ZA',
    title: 'Great Rift to Table Mountain',
    subtitle: 'Travel south across eastern savannas to the Cape'
  },
  {
    id: 'et-za',
    start: 'ET',
    end: 'ZA',
    title: 'Highlands to Southern Cape',
    subtitle: 'Follow the African Rift southward across four borders'
  },
  // Asia (3–5 hops)
  {
    id: 'tr-in',
    start: 'TR',
    end: 'IN',
    title: 'Caravan to the Ganges',
    subtitle: 'Cross Anatolia, Persia, and the Indus by land'
  },
  {
    id: 'in-kh',
    start: 'IN',
    end: 'KH',
    title: 'Monsoon Temple Trail',
    subtitle: 'Traverse great Asian river valleys toward Angkor'
  },
  {
    id: 'jo-in',
    start: 'JO',
    end: 'IN',
    title: 'Petra to the Ganges',
    subtitle: 'Follow ancient spice caravans from the Levant to South Asia'
  },
  {
    id: 'om-in',
    start: 'OM',
    end: 'IN',
    title: 'Frankincense & Indus Overland',
    subtitle: 'Five-border desert-to-monsoon trek from Arabia to India'
  },
  // South America (3 hops)
  {
    id: 'ar-ec',
    start: 'AR',
    end: 'EC',
    title: 'Spine of the Andes',
    subtitle: 'Follow high Andean passes northward to the Equator'
  },
  {
    id: 'uy-ec',
    start: 'UY',
    end: 'EC',
    title: 'Rio de la Plata to the Equator',
    subtitle: 'Cross South America from Uruguay through Amazonia to the Andes'
  },
  // North & Central America (4–5 hops)
  {
    id: 'ca-hn',
    start: 'CA',
    end: 'HN',
    title: 'Northern Border to Maya Coast',
    subtitle: 'Span North America southward into Central America'
  },
  {
    id: 'mx-pa',
    start: 'MX',
    end: 'PA',
    title: 'Mesoamerican Isthmus',
    subtitle: 'Thread the volcanic bridge linking two great oceans'
  }
];

const ETHNOMUSICOLOGY_TRAILS = [
  {
    id: 'oud-maqam',
    title: 'Trail of the Oud & Maqam',
    regionTag: 'Maghreb, Levant & Anatolia',
    description: 'Trace the pear-shaped oud lute and expressive maqam scales from the Atlas Mountains to the Bosphorus.',
    stops: ['MA', 'EG', 'JO', 'TR']
  },
  {
    id: 'silk-road-strings',
    title: 'Silk Road & Pentatonic Strings',
    regionTag: 'East & Inner Asia',
    description: 'Journey across silk-stringed zithers, bamboo flutes, and horsehead fiddles of the eastern steppe.',
    stops: ['CN', 'JP', 'KR', 'MN']
  },
  {
    id: 'rhythms-of-africa',
    title: 'Rhythms of Africa',
    regionTag: 'Sub-Saharan Africa',
    description: 'Discover 21-string kora harps, talking drums, Rift Valley lyres, and soaring vocal polyphony.',
    stops: ['ML', 'GH', 'KE', 'ZA']
  },
  {
    id: 'andean-tango',
    title: 'Andean Peaks & Tango',
    regionTag: 'South America',
    description: 'Move from emerald valleys to breathy Andean zampona panpipes and Rio de la Plata bandoneon salons.',
    stops: ['CO', 'PE', 'BO', 'AR']
  },
  {
    id: 'celtic-nordic-alpine',
    title: 'Celtic, Nordic & Alpine Echoes',
    regionTag: 'Northern & Mountain Europe',
    description: 'Hear Atlantic harps, highland drones, resonant Hardanger fiddles, and echoing alpine horns.',
    stops: ['IE', 'GB', 'NO', 'CH']
  },
  {
    id: 'islands-spice-coral',
    title: 'Islands of Spice & Coral',
    regionTag: 'Maritime Asia & Oceania',
    description: 'Sail across shimmering bronze gamelans, island strings, and Pacific voyaging chants.',
    stops: ['ID', 'PH', 'FJ', 'NZ']
  }
];

const GRAND_VOYAGE_STOPS = [
  {
    iso2: 'JP',
    wonder: 'Mount Fuji, lantern-lit shrines & serene koto pentatonics across an island archipelago.'
  },
  {
    iso2: 'IN',
    wonder: 'Marble symmetry of the Taj Mahal, Himalayan peaks & cascading sitar ragas.'
  },
  {
    iso2: 'EG',
    wonder: 'Ancient pyramids of Giza rising beside the timeless green ribbon of the Nile.'
  },
  {
    iso2: 'GR',
    wonder: 'Sun-bleached Aegean islands, marble sanctuaries & sparkling bouzouki melodies.'
  },
  {
    iso2: 'NO',
    wonder: 'Glacial emerald fjords, dancing northern lights & resonant Hardanger fiddles.'
  },
  {
    iso2: 'BR',
    wonder: 'Emerald Amazon rainforests, Rio granite peaks & buoyant samba polyrhythms.'
  },
  {
    iso2: 'PE',
    wonder: 'Cloud-ringed Inca terraces at Machu Picchu & breathy high-altitude panpipes.'
  },
  {
    iso2: 'US',
    wonder: 'Layered canyons of the Southwest & a vibrant crossroads of blues, jazz, and folk.'
  },
  {
    iso2: 'AU',
    wonder: 'Coral reef horizons, ochre desert monoliths & deep resonant didgeridoo drones.'
  },
  {
    iso2: 'KE',
    wonder: 'Golden acacia savannas of the Great Rift Valley & jubilant East African rhythms.'
  }
];

const MONTHS_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const VALID_DEPTHS = new Set(['explorer', 'navigator', 'scholar']);
const TOUR_INTERVAL_MS = 9000;

const MUSIC_REGION_LABELS = {
  south_asian_raga: 'South Asian Raga',
  middle_east_maqam: 'Middle Eastern & Maghreb Maqam',
  east_asian_pentatonic: 'East Asian Pentatonic',
  southeast_asian_gamelan: 'Southeast Asian Gamelan',
  west_african_polyrhythm: 'West African Polyrhythm',
  east_south_african: 'East & Southern African Harmony',
  celtic_western_europe: 'Celtic & Western European Folk',
  mediterranean_iberian: 'Mediterranean & Iberian Modal',
  nordic_alpine: 'Nordic & Alpine Folk',
  slavic_balkan: 'Slavic & Balkan Aksak',
  andean_south_america: 'Andean & South American Folk',
  latin_caribbean: 'Latin & Caribbean Rhythm',
  north_american_roots: 'North American Roots & Folk',
  oceanic_polynesian: 'Oceanic & Polynesian Tradition'
};

const SCALE_LABELS = {
  yo_pentatonic: 'Pentatonic Folk Mode',
  hirajoshi: 'Pentatonic Court Mode',
  raga_yaman: 'Evening Raga Mode',
  raga_bhairav: 'Dawn Raga Mode',
  maqam_hijaz: 'Hijaz Modal Scale',
  maqam_bayati: 'Bayati Modal Scale',
  maqam_rast: 'Rast Modal Scale',
  pelog: 'Pélog Island Mode',
  slendro: 'Sléndro Island Mode',
  west_african_pentatonic: 'Polyrhythmic Pentatonic',
  ethiopian_tizita: 'Highland Qenet Mode',
  celtic_dorian: 'Atlantic Dorian Mode',
  nordic_lydian: 'Boreal Lydian Mode',
  balkan_aksak: 'Asymmetric Aksak Mode',
  andean_minor: 'Highland Pentatonic Minor',
  caribbean_major: 'Syncopated Coastal Major',
  blues_pentatonic: 'Roots Pentatonic Mode',
  polynesian_chant: 'Oceanic Voyaging Mode'
};

const BIOME_LABELS = {
  alpine: 'Alpine & High Cordillera',
  mediterranean: 'Mediterranean Coasts & Hills',
  desert: 'Arid Desert & Oasis',
  savanna: 'Golden Savanna & Rift Plains',
  island: 'Oceanic Island & Reef',
  steppe: 'Expansive Steppe & Plateau',
  tropical: 'Lush Tropical Rainforest',
  temperate: 'Temperate Valleys & Forests',
  boreal: 'Boreal Taiga & Glacial Lakes',
  arctic: 'Subarctic Tundra & Polar Skies'
};

const GENERIC_POLITICAL_STOPWORDS = new Set([
  'republic', 'kingdom', 'state', 'states', 'democratic', 'people', 'peoples',
  'federal', 'united', 'island', 'islands', 'saint', 'north', 'south', 'east',
  'west', 'central', 'new', 'grand', 'duchy', 'principality', 'sultanate',
  'emirate', 'emirates', 'commonwealth', 'federation', 'union', 'nation',
  'national', 'territory', 'city', 'the', 'and', 'of', 'for', 'la', 'el', 'al',
  'as', 'de', 'du', 'da', 'di', 'des', 'les', 'van', 'der', 'den', 'in', 'en',
  'del', 'las', 'los', 'mamlakah', 'jumhuriyyah', 'arabiyyah', 'islamic',
  'plurinational', 'bolivarian', 'independent', 'sovereign', 'cooperative',
  'oriental', 'hashemite', 'hellenic', 'federative', 'socialist', 'popular',
  'autonomous', 'multinational', 'constitutional', 'parliamentary', 'serene',
  'most', 'great', 'greater', 'little', 'upper', 'lower', 'cape', 'costa',
  'puerto', 'san', 'santa', 'santo', 'sao', 'status', 'civitatis', 'citta',
  'negara', 'darussalam', 'pathet', 'uls', 'kodorosese', 'republique',
  'republica', 'repubblica', 'bundesrepublik', 'kongeriget', 'konungariket',
  'koninkrijk', 'respublika', 'respublikasi', 'republik', 'republika',
  'muttahidah', 'arabiyah', 'al-mamlakah', 'al-jumhuriyyah', 'minjujuui',
  'inmin', 'konghwaguk', 'arab', 'land', 'lands', 'coast', 'isle', 'isles',
  'free', 'royal', 'holy', 'see', 'king', 'queen', 'prince', 'port',
  // Continental & macro-regional single-word skip list (ONLY filters single-word splits,
  // NEVER full country names or multi-word protected phrases!)
  'america', 'american', 'americans', 'americ',
  'africa', 'african', 'africans', 'afric',
  'asia', 'asian', 'asians',
  'europe', 'european', 'europeans',
  'oceania', 'oceanic',
  'caribbean', 'pacific',
  'arabic', 'arabian',
  'nordic', 'balkan', 'slavic', 'andean', 'celtic', 'latin',
  'polynesian', 'melanesian', 'micronesian',
  'northern', 'southern', 'eastern', 'western'
]);

// Whole-phrase & abbreviation country names registered BEFORE single-word splitting
// so GENERIC_POLITICAL_STOPWORDS never filters out full names like "United States",
// "South Africa", or "Central African Republic".
const PROTECTED_COUNTRY_PHRASES = {
  US: ['United States', 'United States of America', 'USA', 'U.S.A.', 'U.S.'],
  GB: ['United Kingdom', 'United Kingdom of Great Britain and Northern Ireland', 'Great Britain', 'UK', 'U.K.'],
  AE: ['United Arab Emirates', 'UAE', 'U.A.E.'],
  ZA: ['South Africa', 'Republic of South Africa', 'South African', 'South Africans'],
  KR: ['South Korea', 'Republic of Korea'],
  KP: ['North Korea', "Democratic People's Republic of Korea"],
  NZ: ['New Zealand'],
  SA: ['Saudi Arabia', 'Kingdom of Saudi Arabia'],
  CZ: ['Czech Republic', 'Czechia'],
  DO: ['Dominican Republic'],
  CF: ['Central African Republic', 'Central African', 'Central Africans'],
  CR: ['Costa Rica'],
  SV: ['El Salvador'],
  LK: ['Sri Lanka'],
  SL: ['Sierra Leone'],
  CI: ['Ivory Coast', "Côte d'Ivoire", 'Cote d Ivoire'],
  BF: ['Burkina Faso'],
  CV: ['Cape Verde', 'Cabo Verde'],
  PG: ['Papua New Guinea'],
  SB: ['Solomon Islands'],
  MH: ['Marshall Islands'],
  TT: ['Trinidad and Tobago'],
  AG: ['Antigua and Barbuda'],
  LC: ['Saint Lucia', 'St. Lucia'],
  BA: ['Bosnia and Herzegovina'],
  MK: ['North Macedonia'],
  SS: ['South Sudan'],
  CD: ['DR Congo', 'D.R. Congo', 'Democratic Republic of the Congo'],
  CG: ['Republic of the Congo'],
  GQ: ['Equatorial Guinea'],
  GW: ['Guinea-Bissau'],
  TL: ['Timor-Leste', 'East Timor'],
  ST: ['São Tomé and Príncipe', 'Sao Tome and Principe'],
  VC: ['Saint Vincent and the Grenadines', 'St. Vincent and the Grenadines'],
  KN: ['Saint Kitts and Nevis', 'St. Kitts and Nevis'],
  FM: ['Micronesia', 'Federated States of Micronesia'],
  VA: ['Vatican City', 'Holy See'],
  SM: ['San Marino']
};

// Compact demonym, exonym, vernacular endonym, and irregular inflection stem index
// so Mystery & Daily clues achieve 100% zero-spoiler redaction across all 197 nations.
const COUNTRY_SPOILER_ALIASES = {
  AF: ['afghan'],
  AL: ['alban', 'shqiper', 'shqip'],
  DZ: ['alger', 'jazair', 'dzayer', 'جزائر'],
  AD: ['andorr'],
  AO: ['angol'],
  AR: ['argentin'],
  AM: ['armeni', 'hayastan'],
  AU: ['austral', 'aussie'],
  AT: ['austri', 'osterreich'],
  AZ: ['azerbaij', 'azerbayc'],
  BS: ['baham'],
  BH: ['bahrayn', 'bahrain', 'بحرين'],
  BD: ['banglad'],
  BB: ['barbad', 'bajan'],
  BY: ['belarus', 'беларус'],
  BE: ['belgi'],
  BZ: ['beliz'],
  BJ: ['benin'],
  BT: ['bhutan', 'druk yul'],
  BO: ['bolivi', 'wuliwy'],
  BA: ['bosn', 'hercegov', 'herzegov'],
  BW: ['botswan'],
  BR: ['brazil', 'brasil'],
  BN: ['brunei'],
  BG: ['bulgar', 'balgar', 'българ'],
  BF: ['burkin', 'faso'],
  BI: ['burund'],
  KH: ['cambod', 'kampuchea', 'khmer'],
  CM: ['cameroun', 'cameroon'],
  CA: ['canad'],
  CV: ['cabo verd', 'kabu verd', 'cape verd'],
  CF: ['beafr'],
  TD: ['chad', 'tchad', 'تشاد'],
  CL: ['chile'],
  CN: ['chin', 'zhongguo', 'sino', '中国'],
  CO: ['colombi'],
  KM: ['comor'],
  CG: ['congo', 'kongo', 'brazzaville'],
  CD: ['congo', 'kongo', 'kinshasa'],
  CR: ['costa ric', 'tico'],
  CI: ['ivoir', 'ivory coast'],
  HR: ['croat', 'hrvatsk'],
  CU: ['cuba'],
  CY: ['cypr', 'kypr', 'κυπρ'],
  CZ: ['czech', 'cesk', 'bohemi'],
  DK: ['denmark', 'danmark', 'danish', 'dane'],
  DJ: ['djibout'],
  DM: ['dominic'],
  DO: ['dominic'],
  EC: ['ecuador'],
  EG: ['egypt', 'misr', 'masr', 'مصر'],
  SV: ['salvador'],
  GQ: ['equatorial guinea', 'guinea'],
  ER: ['eritre'],
  EE: ['estoni', 'eest'],
  SZ: ['eswatini', 'swazi'],
  ET: ['ethiop', 'ityopy', 'abyssin'],
  FJ: ['fiji', 'viti'],
  FI: ['finlan', 'finn', 'suom'],
  FR: ['franc', 'french'],
  GA: ['gabon'],
  GM: ['gambi'],
  GE: ['georgi', 'sakartvel'],
  DE: ['german', 'deutsch'],
  GH: ['ghana'],
  GR: ['greec', 'greek', 'hellen', 'ellad', 'ελλαδ'],
  GD: ['grenad'],
  GT: ['guatemal'],
  GN: ['guinea', 'guinee'],
  GW: ['bissau', 'guinea'],
  GY: ['guyan'],
  HT: ['haiti', 'ayiti', 'ayisyen'],
  HN: ['hondur'],
  HU: ['hungar', 'magyar'],
  IS: ['icelan', 'islan', 'islensk'],
  IN: ['india', 'bharat', 'hindustan', 'भारत'],
  ID: ['indonesi', 'nusantara'],
  IR: ['iran', 'persi'],
  IQ: ['iraq', 'عراق'],
  IE: ['irelan', 'irish', 'eire'],
  IL: ['israel'],
  IT: ['ital'],
  JM: ['jamaic'],
  JP: ['japan', 'japon', 'nihon', 'nippon', '日本'],
  JO: ['jordan', 'urdun', 'اردن'],
  KZ: ['kazakh', 'qazaq'],
  KE: ['kenya'],
  KI: ['kiribat'],
  XK: ['kosov'],
  KW: ['kuwait', 'kuwayt', 'كويت'],
  KG: ['kyrgyz'],
  LA: ['laos', 'laotian', 'pathet lao'],
  LV: ['latvi'],
  LB: ['leban', 'lubnan', 'لبنان'],
  LS: ['lesoth', 'basotho'],
  LR: ['liberi'],
  LY: ['liby', 'libiy', 'ليبيا'],
  LI: ['liechtenstein'],
  LT: ['lithuan', 'lietuv'],
  LU: ['luxembourg', 'letzebuerg'],
  MG: ['madagasc', 'madagasikar', 'malagasy'],
  MW: ['malawi'],
  MY: ['malaysi', 'malay'],
  MV: ['maldiv', 'dhivehi'],
  ML: ['mali'],
  MT: ['malt'],
  MH: ['marshall'],
  MR: ['mauritani', 'muritan', 'موريتانيا'],
  MU: ['mauriti', 'moris'],
  MX: ['mexic'],
  FM: ['micronesi'],
  MD: ['moldov'],
  MC: ['monac', 'muneg', 'monegasqu'],
  MN: ['mongol'],
  ME: ['montenegr', 'crna gor', 'crnu gor', 'crne gor', 'црна гор'],
  MA: ['morocc', 'maghrib', 'meghrib', 'lmeghrib', 'مغرب'],
  MZ: ['mozambiq', 'mocambiq'],
  MM: ['myanm', 'burm'],
  NA: ['namibi'],
  NR: ['nauru'],
  NP: ['nepal'],
  NL: ['netherlan', 'nederlan', 'dutch', 'holland'],
  NZ: ['zealand', 'aotearoa', 'kiwi'],
  NI: ['nicaragu'],
  NE: ['niger', 'nijar'],
  NG: ['nigeri'],
  KP: ['korea', 'choson', 'joseon'],
  MK: ['macedoni', 'makedoni'],
  NO: ['norway', 'norweg', 'norg', 'noreg'],
  OM: ['oman', 'uman', 'عمان'],
  PK: ['pakistan'],
  PW: ['palau', 'belau'],
  PS: ['palestin', 'filastin', 'فلسطين'],
  PA: ['panam'],
  PG: ['papua', 'niugini'],
  PY: ['paragua'],
  PE: ['peru', 'piruw'],
  PH: ['philippin', 'pilipin', 'filipin'],
  PL: ['polan', 'polish', 'polsk', 'polsc'],
  PT: ['portug', 'lusitan'],
  QA: ['qatar', 'قطر'],
  RO: ['roman'],
  RU: ['russi', 'rossi', 'росси'],
  RW: ['rwand'],
  KN: ['kitts', 'nevis'],
  LC: ['lucia'],
  VC: ['vincent', 'grenadin'],
  WS: ['samoa'],
  SM: ['san marin', 'sammarines'],
  ST: ['sao tome', 'principe'],
  SA: ['saud', 'suud', 'سعود'],
  SN: ['seneg'],
  RS: ['serbi', 'srbij', 'србиј'],
  SC: ['seychell', 'sesel'],
  SL: ['sierra leon'],
  SG: ['singapor'],
  SK: ['slovak', 'slovensk'],
  SI: ['sloven'],
  SB: ['solomon'],
  SO: ['somal'],
  ZA: ['mzansi'],
  KR: ['korea', 'hangug', 'hanguk', 'daehan', '한국'],
  SS: ['south sudan', 'sudan'],
  ES: ['spain', 'spani', 'espan'],
  LK: ['sri lank', 'lanka', 'ilankai', 'ceylon'],
  SD: ['sudan', 'سودان'],
  SR: ['surinam'],
  SE: ['swed', 'sverig'],
  CH: ['switzerlan', 'swiss', 'schweiz', 'suisse', 'svizz', 'svizr', 'helvet'],
  SY: ['syri', 'dimashq', 'damascus', 'سوريا'],
  TW: ['taiwan', 'formos', '台湾', '台灣'],
  TJ: ['tajik', 'tojik'],
  TZ: ['tanzani'],
  TH: ['thailan', 'thai', 'siames', 'prathet thai'],
  TL: ['timor', 'lorosae'],
  TG: ['togo'],
  TO: ['tonga'],
  TT: ['trinidad', 'tobago'],
  TN: ['tunis', 'تونس'],
  TR: ['turk', 'turkiy'],
  TM: ['turkmen'],
  TV: ['tuvalu'],
  UG: ['ugand'],
  UA: ['ukrain', 'ukrayin', 'украин'],
  AE: ['emirat', 'imarat', 'امارات'],
  GB: ['britain', 'british', 'england', 'scotland', 'wales'],
  US: [],
  UY: ['urugua'],
  UZ: ['uzbek', 'ozbek'],
  VU: ['vanuat'],
  VA: ['vatican'],
  VE: ['venezuel'],
  VN: ['viet nam', 'vietnam', 'vietic'],
  YE: ['yemen', 'yaman', 'يمن'],
  ZM: ['zambi'],
  ZW: ['zimbabw']
};

const SHORT_EXACT_DEMONYM_SUFFIXES = /^(?:ese|lese|ian|ians|vian|vians|nian|nians|tian|tians|ish|an|ans|ano|anos|ana|anas|no|nos|na|nas|ic|i|is|iyyah|iya|iyya|s|es|a|o|e|u|y|en|er|in|on|os|as|us|um|un|ing|ning|dyn|tyn|ro|ge|ke|ko|ku|va|ve|ta|te|ti|la|le|li|ne|ni)?$/;
const CJK_OR_NOSPACE_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;

function normalizeForSpoilerMatch(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/\p{M}+/gu, '')
    .replace(/['’‘ʻʼʾʿ`´ʹʽ]/g, "'")
    .replace(/[đĐ]/g, 'd')
    .replace(/[łŁ]/g, 'l')
    .replace(/[øØ]/g, 'o')
    .replace(/[ðÐ]/g, 'd')
    .replace(/[þÞ]/g, 'th')
    .replace(/ß/g, 'ss')
    .replace(/ı/g, 'i')
    .replace(/[əƏ]/g, 'e')
    .replace(/[æÆ]/g, 'ae')
    .replace(/[œŒ]/g, 'oe')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[ىی]/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/\u0640/g, '')
    .replace(/臺/g, '台')
    .toLowerCase();
}

function stripLeadingClitics(normToken, rawToken = '') {
  let t = String(normToken || '').replace(/^'+|'+$/g, '');
  if (!t) return '';
  // Strip Arabic/Romance/Bantu definite & prepositional clitics
  t = t.replace(/^(?:al-|as-|an-|ar-|ad-|at-|az-|ash-|d'|l'|f'|n'|s'|t')+/i, '');
  // Strip Arabic definite article ال when followed by >= 3 Arabic letters
  if (/^ال[\u0600-\u06FF]{3,}/.test(t)) {
    t = t.slice(2);
  } else if (/^[بلوكف]ال[\u0600-\u06FF]{3,}/.test(t)) {
    t = t.slice(3);
  }
  // Bantu locative prefix attached directly to capitalized country name (e.g. "kuZimbabwe")
  if (/^(?:ku|mu|pa)[A-Z\u00C0-\u024F]/.test(rawToken) && t.length >= 6) {
    t = t.slice(2);
  }
  return t.replace(/^'+|'+$/g, '');
}

const _forbiddenCache = new WeakMap();

function buildCountrySpoilerProfile(countryOrName) {
  if (!countryOrName) {
    return { phrases: [], exactTokens: new Set(), stemTokens: [], cjkTerms: [], contextualRegexes: [] };
  }
  if (typeof countryOrName === 'object' && _forbiddenCache.has(countryOrName)) {
    return _forbiddenCache.get(countryOrName);
  }

  const protectedSources = [];
  const rawSources = [];
  let iso2 = '';
  if (typeof countryOrName === 'string') {
    protectedSources.push(countryOrName);
    rawSources.push(countryOrName);
  } else if (typeof countryOrName === 'object') {
    iso2 = String(countryOrName.iso2 || countryOrName.cca2 || countryOrName.code || '').trim().toUpperCase();
    const primaryFields = [
      countryOrName.name,
      countryOrName.officialName,
      countryOrName.endonym,
      countryOrName.nativeName,
      countryOrName.romanizedEndonym
    ];
    protectedSources.push(...primaryFields);
    rawSources.push(...primaryFields);
    if (Array.isArray(countryOrName.capital)) {
      protectedSources.push(...countryOrName.capital);
      rawSources.push(...countryOrName.capital);
    } else if (countryOrName.capital) {
      protectedSources.push(countryOrName.capital);
      rawSources.push(countryOrName.capital);
    }
    if (iso2 && PROTECTED_COUNTRY_PHRASES[iso2]) {
      protectedSources.push(...PROTECTED_COUNTRY_PHRASES[iso2]);
    }
    if (iso2 && COUNTRY_SPOILER_ALIASES[iso2]) {
      rawSources.push(...COUNTRY_SPOILER_ALIASES[iso2]);
    }
  }

  const phrasesSet = new Set();
  const exactTokens = new Set();
  const stemSet = new Set();
  const cjkSet = new Set();
  const contextualRegexes = [];

  // 1. ALWAYS register full country name, officialName, endonym, romanizedEndonym, capital,
  //    and protected multi-word / dotted / acronym aliases BEFORE single-word splitting
  //    so GENERIC_POLITICAL_STOPWORDS NEVER filters out full country names like "United States".
  const registerProtectedWhole = (rawPhrase, allowShortAcronym = false) => {
    const raw = String(rawPhrase || '').trim();
    if (!raw) return;
    const segments = raw.split(/[\/,()–—]+/).map((s) => s.trim()).filter(Boolean);
    for (const seg of segments) {
      const normSeg = normalizeForSpoilerMatch(seg).replace(/\s+/g, ' ').trim();
      if (!normSeg) continue;
      if (CJK_OR_NOSPACE_RE.test(normSeg)) {
        if (normSeg.length >= 2) cjkSet.add(normSeg.replace(/\s+/g, ''));
        continue;
      }
      const isMultiOrPunct = /[\s\-.]/.test(normSeg);
      if (isMultiOrPunct && normSeg.length >= 3) {
        phrasesSet.add(normSeg);
      } else if (allowShortAcronym && normSeg.length >= 2) {
        // Explicit whole-word acronym / alias (e.g. "usa", "uk", "uae", "czechia", "micronesia")
        // Registered in phrasesSet so it matches ONLY exact word boundaries, never prefix stems.
        phrasesSet.add(normSeg);
      }
    }
  };

  const explicitProtectedStart =
    typeof countryOrName === 'object' && iso2 && PROTECTED_COUNTRY_PHRASES[iso2]
      ? protectedSources.length - PROTECTED_COUNTRY_PHRASES[iso2].length
      : protectedSources.length;

  for (let i = 0; i < protectedSources.length; i++) {
    registerProtectedWhole(protectedSources[i], i >= explicitProtectedStart);
  }

  // Contextual rule for US: catch standalone "American" / "Americans" / "America"
  // ONLY when NOT preceded by macro-regional or cultural modifiers (North, South, Central, Latin, Native, Pan-).
  if (iso2 === 'US') {
    contextualRegexes.push(
      /(?<!(?:north|south|central|latin|native|pan|meso|inter|afro|indo|euro|anglo|hispan)[\s-])(?<![\p{L}\p{N}])(?:americans?|america)(?![\p{L}\p{N}])/iu
    );
  }

  const registerToken = (tok, isPrimary = false) => {
    const clean = stripLeadingClitics(normalizeForSpoilerMatch(tok));
    if (!clean) return;
    if (CJK_OR_NOSPACE_RE.test(clean)) {
      if (clean.length >= 2) cjkSet.add(clean);
      return;
    }
    const isArabicOrNonLatin = /[^\u0000-\u024F]/.test(clean);
    const minLen = isArabicOrNonLatin ? 3 : (isPrimary ? 3 : 4);
    if (clean.length < minLen) return;
    if (GENERIC_POLITICAL_STOPWORDS.has(clean)) return;

    exactTokens.add(clean);
    if (clean.length >= 4) {
      stemSet.add(clean);
    }
    // Register morphological stem for inflected suffixes (e.g. Latvija->latvij, Lietuva->lietuv, Україна->украин)
    if (clean.length >= 5 && /[aeiousyаоеиуяії]$/.test(clean)) {
      const trimmed = clean.slice(0, -1);
      if (trimmed.length >= 4 && !GENERIC_POLITICAL_STOPWORDS.has(trimmed)) {
        stemSet.add(trimmed);
      }
    }
    if (clean.length >= 6 && /(?:ia|ya|ja|va|ka|ko|an|en|on|is|us|os|er|ar)$/.test(clean)) {
      const trimmed2 = clean.slice(0, -2);
      if (trimmed2.length >= 4 && !GENERIC_POLITICAL_STOPWORDS.has(trimmed2)) {
        stemSet.add(trimmed2);
      }
    }
  };

  for (let srcIdx = 0; srcIdx < rawSources.length; srcIdx++) {
    const raw = String(rawSources[srcIdx] || '').trim();
    if (!raw) continue;
    const isPrimary = srcIdx === 0 || srcIdx === 2 || srcIdx === 3 || srcIdx === 4;

    // Split on slash/parentheses/comma/em-dash to separate alternate names
    const segments = raw.split(/[\/,()–—]+/).map((s) => s.trim()).filter(Boolean);
    for (const seg of segments) {
      const normSeg = normalizeForSpoilerMatch(seg).replace(/\s+/g, ' ').trim();
      if (!normSeg) continue;
      if (CJK_OR_NOSPACE_RE.test(normSeg) && normSeg.length >= 2) {
        cjkSet.add(normSeg.replace(/\s+/g, ''));
      }
      const words = normSeg.split(/[\s-]+/).map((w) => stripLeadingClitics(w)).filter(Boolean);
      const meaningfulWords = words.filter((w) => !GENERIC_POLITICAL_STOPWORDS.has(w));
      if (words.length >= 2 && meaningfulWords.length >= 1 && normSeg.length >= 5) {
        phrasesSet.add(normSeg);
      }
      for (const w of words) {
        registerToken(w, isPrimary && words.length <= 2);
      }
    }
  }

  const profile = {
    phrases: [...phrasesSet].sort((a, b) => b.length - a.length),
    exactTokens,
    stemTokens: [...stemSet].sort((a, b) => b.length - a.length),
    cjkTerms: [...cjkSet].sort((a, b) => b.length - a.length),
    contextualRegexes
  };

  if (typeof countryOrName === 'object') {
    _forbiddenCache.set(countryOrName, profile);
  }
  return profile;
}

function tokenMatchesSpoiler(rawToken, profile) {
  const norm = normalizeForSpoilerMatch(rawToken);
  if (!norm) return false;
  const stripped = stripLeadingClitics(norm, rawToken);
  const candidates = stripped && stripped !== norm ? [stripped, norm] : [norm];

  for (const cand of candidates) {
    if (!cand || cand.length < 2) continue;
    if (profile.exactTokens.has(cand)) return true;

    // Check compound hyphenated sub-parts (e.g., "al-‘Umāniyyah", "Congo-Brazzaville")
    if (cand.includes('-') || cand.includes("'")) {
      const parts = cand.split(/[-']+/).filter(Boolean);
      for (const p of parts) {
        const ps = stripLeadingClitics(p);
        if (ps && profile.exactTokens.has(ps)) return true;
        for (const stem of profile.stemTokens) {
          if (ps.startsWith(stem)) {
            const tail = ps.slice(stem.length);
            if (tail.length === 0 || (tail.length <= 6 && (stem.length >= 5 || SHORT_EXACT_DEMONYM_SUFFIXES.test(tail)))) {
              return true;
            }
          }
        }
      }
    }

    for (const stem of profile.stemTokens) {
      if (cand.startsWith(stem)) {
        const tail = cand.slice(stem.length);
        if (tail.length === 0) return true;
        if (stem.length >= 5 && tail.length <= 7) return true;
        if (stem.length === 4 && tail.length <= 6 && SHORT_EXACT_DEMONYM_SUFFIXES.test(tail)) {
          return true;
        }
      }
    }

    // Check 3-char exact tokens with demonymic suffix (e.g., "omani", "omanis")
    for (const exact of profile.exactTokens) {
      if (exact.length === 3 && cand.startsWith(exact)) {
        const tail = cand.slice(3);
        if (tail.length <= 5 && SHORT_EXACT_DEMONYM_SUFFIXES.test(tail)) return true;
      }
    }
  }
  return false;
}

function containsCountrySpoiler(text, countryOrName) {
  const str = String(text ?? '').trim();
  if (!str) return false;
  const profile = buildCountrySpoilerProfile(countryOrName);
  const normAll = normalizeForSpoilerMatch(str);

  for (const cjk of profile.cjkTerms) {
    if (normAll.includes(cjk)) return true;
  }
  for (const phrase of profile.phrases) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+');
    if (new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'iu').test(normAll)) {
      return true;
    }
  }
  if (Array.isArray(profile.contextualRegexes)) {
    for (const cre of profile.contextualRegexes) {
      if (cre.test(normAll)) return true;
    }
  }

  const wordMatches = str.match(/[\p{L}\p{N}\p{M}]+(?:['’‘ʻʼʾʿ-][\p{L}\p{N}\p{M}]+)*/gu) || [];
  for (const tok of wordMatches) {
    if (tokenMatchesSpoiler(tok, profile)) return true;
  }
  return false;
}

function buildNormalizedIndexMap(original) {
  // Maps each character index in normalizeForSpoilerMatch(original) back to [origStart, origEnd)
  let normStr = '';
  const map = [];
  const chars = Array.from(original);
  let origOffset = 0;
  for (const ch of chars) {
    const len = ch.length;
    const normCh = normalizeForSpoilerMatch(ch);
    for (let k = 0; k < normCh.length; k++) {
      normStr += normCh[k];
      map.push([origOffset, origOffset + len]);
    }
    origOffset += len;
  }
  return { normStr, map };
}

export function sanitizeMysteryClue(text, countryOrName) {
  let out = String(text ?? '').trim();
  if (!out || !countryOrName) return out;
  const profile = buildCountrySpoilerProfile(countryOrName);

  // 1. Redact CJK / non-spaced script leaks via exact normalized index map
  if (profile.cjkTerms.length > 0) {
    for (const cjk of profile.cjkTerms) {
      let guard = 0;
      while (guard++ < 10) {
        const { normStr, map } = buildNormalizedIndexMap(out);
        const idx = normStr.indexOf(cjk);
        if (idx < 0) break;
        const origStart = map[idx][0];
        const origEnd = map[idx + cjk.length - 1][1];
        out = out.slice(0, origStart) + 'this nation' + out.slice(origEnd);
      }
    }
  }

  // 2. Redact multi-word / dotted / protected whole phrases cleanly with Unicode-safe boundaries
  if (profile.phrases.length > 0) {
    for (const phrase of profile.phrases) {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+');
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'iu');
      let guard = 0;
      while (guard++ < 8) {
        const { normStr, map } = buildNormalizedIndexMap(out);
        const match = re.exec(normStr);
        if (!match) break;
        const origStart = map[match.index][0];
        const origEnd = map[match.index + match[0].length - 1][1];
        out = out.slice(0, origStart) + 'this nation' + out.slice(origEnd);
      }
    }
  }

  // 2b. Redact contextual country-specific patterns (e.g., standalone US "American"/"America"
  //     only when NOT preceded by North/South/Central/Latin/Native/Pan-)
  if (Array.isArray(profile.contextualRegexes) && profile.contextualRegexes.length > 0) {
    for (const cre of profile.contextualRegexes) {
      let guard = 0;
      while (guard++ < 8) {
        const { normStr, map } = buildNormalizedIndexMap(out);
        const match = cre.exec(normStr);
        if (!match) break;
        const origStart = map[match.index][0];
        const origEnd = map[match.index + match[0].length - 1][1];
        const replacement = /ans?$/i.test(match[0]) ? 'Native' : 'this nation';
        out = out.slice(0, origStart) + replacement + out.slice(origEnd);
      }
    }
  }

  // 3. Redact single-token names, capitals, endonyms, demonyms & inflections
  out = out.replace(/[\p{L}\p{N}\p{M}]+(?:['’‘ʻʼʾʿ-][\p{L}\p{N}\p{M}]+)*/gu, (token) => {
    if (!tokenMatchesSpoiler(token, profile)) return token;
    const norm = stripLeadingClitics(normalizeForSpoilerMatch(token), token);
    if (profile.exactTokens.has(norm)) return 'this nation';
    return 'Native';
  });

  // 4. Clean up redundant phrasing after redaction
  out = out
    .replace(/\b(?:the\s+)?this nation(?:\s+this nation)+\b/gi, 'this nation')
    .replace(/\bthe\s+this nation\b/gi, 'this nation')
    .replace(/\bNative\s+Native\b/g, 'Native')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return out;
}

// ---------------------------------------------------------------------------
// Deterministic Daily World Challenge PRNG (Mulberry32 seeded by YYYY-MM-DD)
// ---------------------------------------------------------------------------

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getTodayDateKey(dateObj = new Date()) {
  const d = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
  return d.toISOString().slice(0, 10);
}

function getPreviousDateKey(dateKey) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey || ''));
  if (!m) return '';
  const utc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) - 86400000;
  return new Date(utc).toISOString().slice(0, 10);
}

export function getDailyChallengeSeed(dateStr) {
  const key = String(dateStr || getTodayDateKey()).trim();
  return hashString(`living-world-atlas-daily-v1:${key}`);
}

function scoreDailyRound(tries, revealed) {
  if (revealed) return { score: 0, emoji: '🟧', label: 'Revealed' };
  if (tries <= 1) return { score: 100, emoji: '🟩', label: '1st Try · Gold!' };
  if (tries === 2) return { score: 90, emoji: '🟩', label: '2nd Try · Gold!' };
  if (tries === 3) return { score: 80, emoji: '🟩', label: '3rd Try · Gold!' };
  if (tries === 4) return { score: 70, emoji: '🟨', label: '4th Try · Silver' };
  return { score: 60, emoji: '🟨', label: '5th Try · Silver' };
}

function humanizeToken(val) {
  const s = String(val ?? '').trim();
  if (!s) return '';
  if (MUSIC_REGION_LABELS[s]) return MUSIC_REGION_LABELS[s];
  if (SCALE_LABELS[s]) return SCALE_LABELS[s];
  if (BIOME_LABELS[s]) return BIOME_LABELS[s];
  if (!/^[a-z0-9_-]+$/.test(s)) return s;
  return s
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase());
}

// ---------------------------------------------------------------------------
// Utility Helpers
// ---------------------------------------------------------------------------

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hasBalancedParens(str) {
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
}

/**
 * Split a comma/ampersand heritage list strictly at parenthesis depth 0 so
 * parenthetical annotations like "(15,000+ Ancient Paintings)" or "(Mesopotamian Marshes & Ur)"
 * are never fractured into orphan unmatched-paren fragments.
 */
function splitTopLevelList(rawStr) {
  const s = String(rawStr ?? '').trim();
  if (!s) return [];
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') {
      depth++;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
    } else if (depth === 0 && (ch === ',' || ch === '&')) {
      const piece = s.slice(start, i).trim();
      if (piece) parts.push(piece);
      start = i + 1;
    }
  }
  const tail = s.slice(start).trim();
  if (tail) parts.push(tail);
  return parts.filter((p) => hasBalancedParens(p));
}

function cleanUnescoFragment(raw) {
  let s = String(raw ?? '').trim();
  if (!s || !hasBalancedParens(s)) return '';
  s = s.replace(/^and\s+/i, '').trim();
  // Strip any leading UNESCO prefix variants ("UNESCO ", "UNESCO: ", "UNESCO-Inscribed ")
  s = s.replace(/^(?:UNESCO(?:[\s\-–—]+Inscribed)?\s*[:\-–—]?\s*)+/i, '').trim();
  // Drop redundant trailing "(UNESCO ...)" tag when a clear heritage title precedes it
  const withoutUnescoTag = s.replace(/\s*\([^()]*\bUNESCO\b[^()]*\)\s*$/i, '').trim();
  if (withoutUnescoTag.length >= 4) {
    s = withoutUnescoTag;
  }
  // If still longer than the clue budget and ends with a parenthetical qualifier, use the clean title
  if (s.length > 36) {
    const withoutTrailingParen = s.replace(/\s*\([^()]*\)\s*$/, '').trim();
    if (withoutTrailingParen.length >= 4) {
      s = withoutTrailingParen;
    }
  }
  return hasBalancedParens(s) ? s : '';
}

function truncateText(str, maxLen) {
  const s = String(str ?? '').trim();
  if (s.length <= maxLen) return s;
  let cut = s.slice(0, Math.max(1, maxLen - 1));
  // Never slice mid-word: step back to the nearest whitespace or punctuation boundary
  const nextCh = s[cut.length] || '';
  if (/[\p{L}\p{N}]/u.test(nextCh)) {
    const lastBreak = cut.search(/[\s,;:\-–—\/][^\s,;:\-–—\/]*$/);
    if (lastBreak >= Math.floor(maxLen * 0.4)) {
      cut = cut.slice(0, lastBreak);
    }
  }
  cut = cut.replace(/[\s,;:\-–—\/]+$/, '');
  // Avoid stranding a lone trailing preposition/article/conjunction before ellipsis
  const strippedTrailingStop = cut
    .replace(/\s+(?:and|or|of|in|on|at|to|for|the|a|an|with|by|de|del|la|le|les|du|des|et|y|&)$/i, '')
    .replace(/[\s,;:\-–—\/]+$/, '');
  if (strippedTrailingStop.length >= Math.floor(maxLen * 0.35)) {
    cut = strippedTrailingStop;
  }
  let depth = 0;
  let lastUnclosedIdx = -1;
  for (let i = 0; i < cut.length; i++) {
    if (cut[i] === '(') {
      if (depth === 0) lastUnclosedIdx = i;
      depth++;
    } else if (cut[i] === ')') {
      depth = Math.max(0, depth - 1);
      if (depth === 0) lastUnclosedIdx = -1;
    }
  }
  if (depth > 0 && lastUnclosedIdx > 0) {
    const beforeParen = cut.slice(0, lastUnclosedIdx).replace(/[\s,;:\-–—]+$/, '');
    if (beforeParen.length >= 3) {
      return beforeParen;
    }
  }
  return cut.length < s.length ? cut + '…' : cut;
}

function hashString(str) {
  let h = 2166136261;
  const s = String(str || 'XX');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function stampTiltDegrees(iso2) {
  const h = hashString(iso2);
  let deg = ((h % 801) / 800) * 8 - 4; // -4.0..+4.0
  if (Math.abs(deg) < 0.8) deg = deg < 0 ? -1.2 : 1.2;
  return Math.round(deg * 10) / 10;
}

function formatStampDate(isoDateStr) {
  const d = isoDateStr ? new Date(isoDateStr) : new Date();
  if (Number.isNaN(d.getTime())) return 'DEC 2026';
  return `${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function compassBearing8(lat1, lon1, lat2, lon2) {
  const toRad = d => (d * Math.PI) / 180;
  const toDeg = r => (r * 180) / Math.PI;
  const p1 = toRad(lat1);
  const p2 = toRad(lat2);
  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(p2);
  const x =
    Math.cos(p1) * Math.sin(p2) -
    Math.sin(p1) * Math.cos(p2) * Math.cos(dLon);
  const deg = (toDeg(Math.atan2(y, x)) + 360) % 360;
  const dirs = [
    { name: 'North', arrow: '↑' },
    { name: 'Northeast', arrow: '↗' },
    { name: 'East', arrow: '→' },
    { name: 'Southeast', arrow: '↘' },
    { name: 'South', arrow: '↓' },
    { name: 'Southwest', arrow: '↙' },
    { name: 'West', arrow: '←' },
    { name: 'Northwest', arrow: '↖' }
  ];
  return dirs[Math.round(deg / 45) % 8];
}

function getCountryIso2(country) {
  if (!country) return '';
  if (typeof country === 'string') return country.trim().toUpperCase();
  return String(country.iso2 || country.cca2 || country.code || country.id || '').trim().toUpperCase();
}

function getCountryIso3(country) {
  if (!country || typeof country === 'string') return '';
  return String(country.iso3 || country.cca3 || getCountryIso2(country) || '').trim().toUpperCase();
}

function getCountryName(country) {
  if (!country) return 'Unknown';
  if (typeof country.name === 'string') return country.name;
  if (country.name && typeof country.name.common === 'string') return country.name.common;
  return getCountryIso2(country) || 'Unknown';
}

function getCountryNativeName(country) {
  if (!country) return '';
  const cand = country.nativeName || country.endonym || country.native || '';
  if (typeof cand === 'string') return cand.trim();
  return '';
}

function getCountryCapital(country) {
  if (!country) return '';
  if (Array.isArray(country.capital)) return String(country.capital[0] || '').trim();
  return String(country.capital || '').trim();
}

function normalizeContinent(country) {
  if (!country) return 'Europe';
  const raw = String(country.continent || '').trim();
  for (const c of CONTINENTS) {
    if (c.toLowerCase() === raw.toLowerCase()) return c;
  }
  const region = String(country.region || raw || '').toLowerCase();
  const sub = String(country.subregion || '').toLowerCase();
  if (region.includes('africa')) return 'Africa';
  if (region.includes('asia')) return 'Asia';
  if (region.includes('europe')) return 'Europe';
  if (region.includes('oceania') || region.includes('australia') || region.includes('pacific')) return 'Oceania';
  if (region.includes('south america') || sub.includes('south america')) return 'South America';
  if (region.includes('north america') || sub.includes('north') || sub.includes('central america') || sub.includes('caribbean')) {
    return 'North America';
  }
  if (region.includes('america')) {
    const lat = Number(country.lat ?? country.latlng?.[0] ?? 0);
    return lat < 12.5 ? 'South America' : 'North America';
  }
  return 'Europe';
}

function getCountryLatLon(country) {
  if (!country) return { lat: 0, lon: 0 };
  const lat = Number(country.lat ?? country.latitude ?? country.latlng?.[0] ?? 0);
  const lon = Number(country.lon ?? country.lng ?? country.longitude ?? country.latlng?.[1] ?? 0);
  return {
    lat: Number.isFinite(lat) ? lat : 0,
    lon: Number.isFinite(lon) ? lon : 0
  };
}

function classifyInstrumentFamilyForClue(inst) {
  const text = typeof inst === 'string'
    ? inst.toLowerCase()
    : `${inst?.family || ''} ${inst?.category || ''} ${inst?.id || ''} ${inst?.name || ''}`.toLowerCase();
  if (/(bowed|fiddle|violin|viola|cello|erhu|nyckelharpa|hardanger|morin|sarangi|kemenche|rebab|gusle)/.test(text)) {
    return 'Bowed Strings';
  }
  if (/(free.?reed|accordion|bandoneon|concertina|harmonium|sheng|khaen)/.test(text)) {
    return 'Free-Reed Winds';
  }
  if (/(flute|reed|pipe|horn|whistle|bagpipe|wind|duduk|shakuhachi|ney|dizi|didgeridoo|panpipe|zampona|quena|aerophone)/.test(text)) {
    return 'Woodwinds';
  }
  if (/(metallophone|gamelan|marimba|xylophone|balafon|mbira|kalimba|steelpan|gong|bell|idiophone|lamellophone)/.test(text)) {
    return 'Tuned Percussion';
  }
  if (/(drum|tabla|taiko|djembe|darbuka|bodhran|cajon|dhol|membranophone|percussion)/.test(text)) {
    return 'Hand Drums';
  }
  if (/(plucked|lute|zither|harp|lyre|guitar|sitar|oud|koto|kora|banjo|balalaika|bouzouki|charango|ukulele|pipa|guzheng|chordophone|string)/.test(text)) {
    return 'Plucked Strings';
  }
  return 'Traditional Ensemble';
}

export function extractMusicClue(country) {
  const rawInst = Array.isArray(country?.instruments) && country.instruments.length
    ? country.instruments
    : (Array.isArray(country?.music?.instruments) ? country.music.instruments : []);

  const leadFamily = rawInst.length
    ? classifyInstrumentFamilyForClue(rawInst[0])
    : 'Traditional Ensemble';

  const rawRegion =
    country?.musicRegionLabel ||
    country?.music?.regionLabel ||
    country?.musicRegion ||
    country?.music?.region ||
    country?.music?.tradition ||
    '';
  const regionLabel = humanizeToken(rawRegion) || 'Regional Folk Tradition';

  const res = `${regionLabel} · ${leadFamily}`;
  return sanitizeMysteryClue(res, country);
}

export function extractDailyMusicClue(country) {
  const base = extractMusicClue(country);
  const scaleRaw = country?.scaleId || country?.music?.scaleId || '';
  const scaleLabel = scaleRaw ? humanizeToken(scaleRaw) : '';
  const rawInst = Array.isArray(country?.instruments) && country.instruments.length
    ? country.instruments
    : (Array.isArray(country?.music?.instruments) ? country.music.instruments : []);

  // Pick a spoiler-free instrument name if available, otherwise fall back to family
  let instName = '';
  for (const item of rawInst) {
    const candidate = typeof item === 'string' ? item : (item?.name || '');
    const cleanCand = candidate.split('(')[0].trim();
    if (cleanCand && !containsCountrySpoiler(cleanCand, country)) {
      instName = cleanCand;
      break;
    }
  }

  const bits = [base];
  if (scaleLabel && !containsCountrySpoiler(scaleLabel, country)) {
    bits.push(scaleLabel);
  }
  if (instName && !bits.some((b) => b.toLowerCase().includes(instName.toLowerCase()))) {
    bits.push(truncateText(instName, 28));
  }
  return sanitizeMysteryClue(bits.join(' · '), country);
}

const WELCOME_PREP_SPLIT_RE =
  /\s+(?:bikum\s+fī|bikum\s+fi|بكم\s+في|في|fī|fi|till|til|to|into|in|en|a|al|ao|na|mu|ku|në|u|w|в|į|gh|deg|dan|long|ki|zu|la|de|ɖe|von|da\s+zuwa|van|of)\s+|(?:\s+[fdl][’']|\s*[—–]\s*)/i;

const BARE_WELCOME_ONLY_RE =
  /^[¡¿\s]*(?:welcome|bienvenidos|bienvenido|bienvenue|benvenuto|benvenuti|bem-vindos?|velkommen|velkomin|willkommen|welkom|dobro\s+do[šs]li|laipni\s+lūdzam|sveiki\s+atvyk[ęe]|witamy|vitajte|bine\s+a[țt]i\s+venit|mirë\s+se\s+vini|üdvözöljük|benvinguts|wëllkomm|welkam|karibu(?:\s+sana)?|nau\s+mai|tongasoa|takulandirani|mauya|mwaiseni|byenvini|merħba|benvindu|marḥaban(?:\s+bikum)?|yā\s+marḥaban(?:\s+bikum)?|ahlan(?:\s+bikum)?|أهلاً(?:\s+بكم)?|مرحباً(?:\s+بكم)?|حبابكم|daghe|talitali\s+fiefia|kaze\s+neza|boyei\s+malamu|tukwaniriza|o\s+amogelesegile|yaa\s+wa|nzoni\s+gango|ahw\s+bee-see-mee-lah|mǐ\s+do\s+kwabɔ)[!¡?.،,\s]*$/i;

function cleanGreetingTextForClue(rawText, country, maxLen = 38) {
  const input = String(rawText ?? '').trim();
  if (!input) return '';

  // Split into exclamation/sentence clauses across Latin, Arabic, and CJK punctuation
  const sentences = input
    .split(/(?<=[!?。！？])\s*|\s+[—–]\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const kept = [];
  for (const sentence of sentences) {
    if (!containsCountrySpoiler(sentence, country)) {
      kept.push(sentence);
      if (kept.length >= 2 || kept.join(' ').length >= 24) break;
    } else {
      // Try preserving a pure greeting opener before a location preposition (e.g. "Ahlan wa sahlan bikum fī ‘Umān!" -> "Ahlan wa sahlan!")
      const opener = sentence.split(WELCOME_PREP_SPLIT_RE)[0].trim().replace(/[,،:;\-–—]+$/, '').trim();
      if (
        opener &&
        opener.length >= 3 &&
        opener.length <= 28 &&
        !containsCountrySpoiler(opener, country) &&
        !(kept.length > 0 && BARE_WELCOME_ONLY_RE.test(opener))
      ) {
        if (kept.length === 0 || !BARE_WELCOME_ONLY_RE.test(opener)) {
          kept.push(/[!?.。！？]$/.test(opener) ? opener : `${opener}!`);
        }
      }
      break;
    }
  }

  let result = '';
  if (kept.length > 0) {
    // Prefer crisp greeting opener when keeping two sentences exceeds maxLen
    result = kept.join(' ');
    if (result.length > maxLen && kept.length > 1) {
      result = kept[0];
    }
  } else {
    // Single sentence with country reference (e.g. "Welcome to The Bahamas!") -> safe sanitized fallback
    result = sanitizeMysteryClue(sentences[0] || input, country);
  }

  result = sanitizeMysteryClue(result, country);
  return truncateText(result, maxLen);
}

export function extractGreetingClue(country) {
  const g = country?.greeting;
  if (!g) {
    const lang = Array.isArray(country?.languages)
      ? country.languages[0]
      : (country?.language || '');
    const langName = typeof lang === 'string' ? lang : (lang?.name || '');
    const cleanLang = langName ? sanitizeMysteryClue(langName, country) : '';
    return cleanLang && !containsCountrySpoiler(cleanLang, country)
      ? `Spoken tradition: ${cleanLang}`
      : 'Listen to the regional voice';
  }
  if (typeof g === 'string') {
    const cleaned = cleanGreetingTextForClue(g, country, 40);
    return cleaned ? `"${cleaned}"` : 'Listen to the regional voice';
  }

  const rawScript = String(g.native || g.script || g.text || '').trim();
  const rawRoman = String(g.romanized || g.romanization || g.pronunciation || '').trim();

  // Sanitize BOTH native script AND romanized greeting independently before combining!
  const cleanScript = cleanGreetingTextForClue(rawScript, country, 36);
  const cleanRoman = cleanGreetingTextForClue(rawRoman, country, 36);

  const parts = [];
  if (cleanScript) parts.push(cleanScript);
  if (
    cleanRoman &&
    normalizeForSpoilerMatch(cleanRoman) !== normalizeForSpoilerMatch(cleanScript)
  ) {
    parts.push(`"${cleanRoman}"`);
  }

  const combined = parts.join(' · ') || 'Listen to the native greeting';
  return sanitizeMysteryClue(combined, country);
}

export function extractNatureCultureClue(country) {
  const continent = normalizeContinent(country);
  let animal = '';
  const animalCand =
    country?.wonder?.animal ||
    country?.nationalAnimal ||
    country?.animal ||
    country?.wonders?.animal ||
    country?.wonders?.wildlife;
  if (typeof animalCand === 'string') animal = animalCand;
  else if (Array.isArray(country?.wildlife) && country.wildlife.length) {
    const w = country.wildlife[0];
    animal = typeof w === 'string' ? w : (w?.name || '');
  } else if (Array.isArray(country?.animals) && country.animals.length) {
    const w = country.animals[0];
    animal = typeof w === 'string' ? w : (w?.name || '');
  }

  let dish = '';
  const dishCand =
    country?.wonder?.dish ||
    country?.nationalDish ||
    country?.dish ||
    country?.wonders?.dish ||
    country?.wonders?.cuisine;
  if (typeof dishCand === 'string') dish = dishCand;
  else if (Array.isArray(country?.cuisine) && country.cuisine.length) {
    const d = country.cuisine[0];
    dish = typeof d === 'string' ? d : (d?.name || '');
  } else if (typeof country?.cuisine === 'string') {
    dish = country.cuisine;
  } else if (Array.isArray(country?.foods) && country.foods.length) {
    const d = country.foods[0];
    dish = typeof d === 'string' ? d : (d?.name || '');
  }

  // Prefer the first spoiler-free item from comma/ampersand lists before falling back to sanitized first item
  const pickCleanItem = (rawStr, maxLen) => {
    if (!rawStr) return '';
    const items = rawStr.split(/[,&]/).map((s) => s.split('(')[0].trim()).filter(Boolean);
    const nonLeaking = items.find((item) => !containsCountrySpoiler(item, country));
    const chosen = nonLeaking || items[0] || rawStr;
    return truncateText(sanitizeMysteryClue(chosen, country), maxLen);
  };

  const shortAnimal = pickCleanItem(animal, 32);
  const shortDish = pickCleanItem(dish, 34);

  const bits = [continent];
  if (shortAnimal) bits.push(shortAnimal);
  if (shortDish) bits.push(shortDish);
  return sanitizeMysteryClue(bits.join(' · '), country);
}

export function extractLandmarkHeritageClue(country) {
  const biomeRaw = country?.biome || '';
  const biomeLabel = BIOME_LABELS[biomeRaw] || humanizeToken(country?.biomeLabel || biomeRaw) || 'Distinct Landscape';

  // Pick a spoiler-free landmark first if available, else sanitize cleanly
  const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];
  let landmarkText = '';
  for (const lm of landmarks) {
    const nm = typeof lm === 'string' ? lm : (lm?.name || '');
    if (nm && !containsCountrySpoiler(nm, country)) {
      landmarkText = nm;
      break;
    }
  }
  if (!landmarkText && country?.wonder?.landmark) {
    const parts = splitTopLevelList(country.wonder.landmark);
    landmarkText = parts.find((p) => !containsCountrySpoiler(p, country)) || parts[0] || '';
  }
  if (!landmarkText && landmarks.length) {
    const first = landmarks[0];
    landmarkText = typeof first === 'string' ? first : (first?.name || '');
  }

  // Optional UNESCO / heritage wonder snippet (paren-depth-aware, word-boundary safe, zero mid-word cuts)
  const iso2 = getCountryIso2(country);
  const rawUnescoStr = String(country?.wonder?.unesco || '').trim();
  const isNonUnescoPotential =
    iso2 === 'TW' || /potential world heritage|non-unesco/i.test(rawUnescoStr);
  let unescoText = '';
  if (rawUnescoStr) {
    const strippedLead = rawUnescoStr
      .replace(/^Potential World Heritage(?: Sites)?(?:\s*\([^)]*\))?\s*[:\-–—]\s*/i, '')
      .trim();
    const uParts = splitTopLevelList(strippedLead);
    const candidates = [];
    for (const rawPart of uParts) {
      if (containsCountrySpoiler(rawPart, country)) continue;
      const cleaned = cleanUnescoFragment(rawPart);
      if (!cleaned || containsCountrySpoiler(cleaned, country)) continue;
      const prefixKey = cleaned.toLowerCase().slice(0, 10);
      if (landmarkText && prefixKey.length >= 6 && landmarkText.toLowerCase().includes(prefixKey)) {
        continue;
      }
      candidates.push(cleaned);
    }
    if (candidates.length) {
      // Prefer the first whole site that fits cleanly within 44 chars without truncation,
      // otherwise pick the shortest candidate and break cleanly on a word boundary.
      const wholeFit = candidates.find((c) => c.length <= 44);
      const chosen = wholeFit || [...candidates].sort((a, b) => a.length - b.length)[0];
      unescoText = truncateText(chosen, 44);
    }
  }

  const bits = [];
  if (landmarkText) bits.push(truncateText(sanitizeMysteryClue(landmarkText, country), 44));
  bits.push(biomeLabel);
  if (unescoText && bits.join(' · ').length < 64) {
    const sanitizedUnesco = sanitizeMysteryClue(unescoText, country)
      .replace(/^(?:UNESCO(?:[\s\-–—]+Inscribed)?\s*[:\-–—]?\s*)+/i, '')
      .trim();
    if (sanitizedUnesco && hasBalancedParens(sanitizedUnesco)) {
      bits.push(`${isNonUnescoPotential ? 'Heritage' : 'UNESCO'}: ${sanitizedUnesco}`);
    }
  }
  return sanitizeMysteryClue(bits.join(' · '), country);
}

function sanitizeLanguageFamilyForClue(country) {
  const raw = String(country?.languageFamily || '').trim();
  if (!raw) return 'Distinct Linguistic Heritage';
  // Extract top-level linguistic family without parenthetical nation-revealing branches
  let top = raw.split(/[(\/,]/)[0].trim();
  const topLower = top.toLowerCase();
  const iso2 = getCountryIso2(country);
  if (topLower === 'japonic' || topLower === 'koreanic') {
    top = 'East Asian Heritage Family';
  } else if (topLower === 'mongolic') {
    top = 'Steppe Altaic Heritage';
  } else if (topLower === 'sino-tibetan' && iso2 === 'CN') {
    top = 'East Asian Tonal Family';
  } else if (topLower === 'niger-congo' && (iso2 === 'CD' || iso2 === 'CG' || iso2 === 'NG' || iso2 === 'NE')) {
    top = 'Sub-Saharan Atlantic-Bantu Family';
  } else if (topLower === 'trans-new guinea' && iso2 === 'PG') {
    top = 'Highland Oceanic Heritage Family';
  } else if (topLower === 'turkic' && iso2 === 'TR') {
    top = 'Eurasian Agglutinative Family';
  } else if (containsCountrySpoiler(top, country)) {
    top = sanitizeMysteryClue(top, country);
  }
  return truncateText(sanitizeMysteryClue(top, country), 34);
}

export function extractLanguageBorderClue(country) {
  const greeting = extractGreetingClue(country);
  const langFamily = sanitizeLanguageFamilyForClue(country);
  const borderCount = Array.isArray(country?.borders) ? country.borders.length : 0;
  const borderLabel =
    borderCount === 0
      ? 'Island / Maritime Nation (0 land borders)'
      : borderCount === 1
        ? '1 Land Neighbor'
        : `${borderCount} Land Neighbors`;

  return {
    greeting: sanitizeMysteryClue(greeting, country),
    languageFamily: langFamily,
    borderHint: borderLabel
  };
}

// ---------------------------------------------------------------------------
// Artistic Vector Passport Stamp SVG Generator (6 Regional Silhouettes)
// + Engraved Biome Micro-Emblems & Weathered Rubber-Ink Craft
// ---------------------------------------------------------------------------

function buildScallopedPath(cx, cy, rBase, amp, lobes) {
  const steps = lobes * 8;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = rBase + Math.abs(Math.sin((a * lobes) / 2)) * amp;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2) + ' ';
  }
  return d + 'Z';
}

function buildWaveCirclePath(cx, cy, rBase, amp, waves) {
  const steps = waves * 10;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = rBase + Math.sin(a * waves) * amp;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2) + ' ';
  }
  return d + 'Z';
}

function buildSunburstRays(cx, cy, rx, ry, count) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const len = i % 2 === 0 ? 7.5 : 4.2;
    const x1 = cx + Math.cos(a) * (rx + 1.5);
    const y1 = cy + Math.sin(a) * (ry + 1.5);
    const x2 = cx + Math.cos(a) * (rx + 1.5 + len);
    const y2 = cy + Math.sin(a) * (ry + 1.5 + len * 0.78);
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="${i % 2 === 0 ? 1.5 : 1}"/>`;
  }
  return out;
}

function buildPostmarkTicks(cx, cy, rInner, rOuter, count) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * rInner;
    const y1 = cy + Math.sin(a) * rInner;
    const x2 = cx + Math.cos(a) * rOuter;
    const y2 = cy + Math.sin(a) * rOuter;
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="0.9" stroke-opacity="0.55"/>`;
  }
  return out;
}

function buildBiomeEmblemSvg(biome, cx, cy, ink, scale = 1) {
  const b = String(biome || 'temperate').toLowerCase();
  let paths = '';
  if (b === 'alpine') {
    // Twin mountain peaks
    paths = `
      <path d="M -6.5 3 L -2.2 -3.2 L 1.2 1.2 L 3.4 -1.8 L 6.5 3 Z" fill="none" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M -3.5 -1.1 L -2.2 -0.2 L -0.9 -1.1" fill="none" stroke="${ink}" stroke-width="0.8"/>
    `;
  } else if (b === 'desert') {
    // Desert sun & dune curve
    paths = `
      <circle cx="0" cy="-1.2" r="2.1" fill="none" stroke="${ink}" stroke-width="0.95"/>
      <path d="M -6.5 3 Q -2 0.8 1.5 2.4 T 6.5 2.2" fill="none" stroke="${ink}" stroke-width="1"/>
      <path d="M 0 -4.8 L 0 -3.9 M -3.6 -3 L -2.9 -2.4 M 3.6 -3 L 2.9 -2.4" stroke="${ink}" stroke-width="0.85" stroke-linecap="round"/>
    `;
  } else if (b === 'tropical') {
    // Palm fronds
    paths = `
      <path d="M 0 3.4 Q 0.4 0 0 -2.2" fill="none" stroke="${ink}" stroke-width="1.05"/>
      <path d="M 0 -1.8 Q -3.5 -3.6 -5.5 -1.2 M 0 -1.8 Q 3.5 -3.6 5.5 -1.2 M 0 -2 Q -2.6 -4.6 -4.2 -3.8 M 0 -2 Q 2.6 -4.6 4.2 -3.8" fill="none" stroke="${ink}" stroke-width="0.9" stroke-linecap="round"/>
    `;
  } else if (b === 'island') {
    // Stylized ocean wave
    paths = `
      <path d="M -6.5 1.8 Q -3.5 -1.2 -0.5 1.4 T 6.5 1.2" fill="none" stroke="${ink}" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M -4.2 -1.2 Q -1.5 -3.4 1.5 -1.2 T 5 -1.4" fill="none" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.8" stroke-linecap="round"/>
    `;
  } else if (b === 'mediterranean') {
    // Classical temple pediment / arch
    paths = `
      <path d="M -6 -0.8 L 0 -3.6 L 6 -0.8 Z" fill="none" stroke="${ink}" stroke-width="0.95" stroke-linejoin="round"/>
      <path d="M -4.2 -0.8 L -4.2 3 M 0 -0.8 L 0 3 M 4.2 -0.8 L 4.2 3 M -5.8 3 L 5.8 3" fill="none" stroke="${ink}" stroke-width="0.9"/>
    `;
  } else if (b === 'savanna') {
    // Flat-top acacia tree silhouette
    paths = `
      <path d="M -5.8 -0.6 Q 0 -3.4 5.8 -0.6 Q 2.2 0.2 0 -0.1 Q -2.2 0.2 -5.8 -0.6 Z" fill="none" stroke="${ink}" stroke-width="0.95"/>
      <path d="M 0 -0.1 L 0 3.2 M -2.8 3.2 L 2.8 3.2" fill="none" stroke="${ink}" stroke-width="1"/>
    `;
  } else if (b === 'boreal') {
    // Twin Nordic pines
    paths = `
      <path d="M -2.6 -3.4 L -5.2 0.4 L -3.5 0.4 L -5.6 2.8 L 0.4 2.8 L -1.7 0.4 L 0 0.4 Z" fill="none" stroke="${ink}" stroke-width="0.85" stroke-linejoin="round"/>
      <path d="M 3.2 -2.2 L 1.2 0.8 L 2.4 0.8 L 0.8 2.8 L 5.6 2.8 L 4 0.8 L 5.2 0.8 Z" fill="none" stroke="${ink}" stroke-width="0.8" stroke-linejoin="round"/>
    `;
  } else if (b === 'arctic') {
    // Six-point polar star / aurora snowflake
    paths = `
      <path d="M 0 -3.8 L 0 3.8 M -3.3 -1.9 L 3.3 1.9 M -3.3 1.9 L 3.3 -1.9" stroke="${ink}" stroke-width="0.95" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="1.1" fill="${ink}"/>
    `;
  } else if (b === 'steppe') {
    // Steppe horizon & rising sun
    paths = `
      <path d="M -6.5 2.4 Q 0 1.2 6.5 2.4" fill="none" stroke="${ink}" stroke-width="1"/>
      <path d="M -3 1.6 A 3 3 0 0 1 3 1.6" fill="none" stroke="${ink}" stroke-width="0.95"/>
      <path d="M 0 -3.2 L 0 -2.1 M -3.6 -1.6 L -2.7 -1 M 3.6 -1.6 L 2.7 -1" stroke="${ink}" stroke-width="0.8" stroke-linecap="round"/>
    `;
  } else {
    // Temperate: engraved four-point cartographic compass star
    paths = `
      <path d="M 0 -3.8 L 1.1 -1.1 L 3.8 0 L 1.1 1.1 L 0 3.8 L -1.1 1.1 L -3.8 0 L -1.1 -1.1 Z" fill="none" stroke="${ink}" stroke-width="0.95" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="0.8" fill="${ink}"/>
    `;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${scale})" opacity="0.84" aria-hidden="true">${paths}</g>`;
}

function buildInkWeatheringSvg(iso2, ink) {
  // Lightweight deterministic hand-inked rubber stamp perimeter flecks (60fps-safe, crisp typography!)
  let seed = hashString(`ink:${iso2}`);
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let flecks = '';
  for (let i = 0; i < 16; i++) {
    const angle = rand() * Math.PI * 2;
    const radX = 43 + rand() * 14;
    const radY = 34 + rand() * 12;
    const x = 92 + Math.cos(angle) * radX;
    const y = 64 + Math.sin(angle) * radY;
    const r = (0.45 + rand() * 0.75).toFixed(2);
    const op = (0.16 + rand() * 0.28).toFixed(2);
    flecks += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${ink}" fill-opacity="${op}"/>`;
  }
  return `<g class="pq-ink-grain" aria-hidden="true">${flecks}</g>`;
}

export function renderStampSvg(country, visitInfo = {}) {
  const iso2 = getCountryIso2(country);
  const iso3 = getCountryIso3(country) || iso2 || 'WLD';
  const continent = normalizeContinent(country);
  const meta = CONTINENT_META[continent] || CONTINENT_META.Europe;
  const ink = meta.ink;
  const tilt = stampTiltDegrees(iso2);
  const biome = country?.biome || 'temperate';

  const name = getCountryName(country);
  const isDiamond = meta.shape === 'diamond';
  const nameUpper = truncateText(name.toUpperCase(), isDiamond ? 15 : 18);
  const rawNative = getCountryNativeName(country);
  const showNative = rawNative && rawNative.toLowerCase() !== name.toLowerCase()
    ? truncateText(rawNative, isDiamond ? 11 : 16)
    : '';
  const capital = truncateText((getCountryCapital(country) || continent).toUpperCase(), isDiamond ? 12 : 16);
  const dateLabel = formatStampDate(visitInfo?.firstVisitedAt);
  const visits = Number(visitInfo?.visits || 1);

  const nameFontSize = isDiamond
    ? (nameUpper.length > 13 ? 7.0 : nameUpper.length > 10 ? 7.9 : 8.8)
    : (nameUpper.length > 15 ? 7.8 : nameUpper.length > 12 ? 8.8 : 9.8);
  const capitalFontSize = capital.length > 13 ? 6.4 : 7.1;

  let silhouetteMarkup = '';
  let emblemSvg = '';
  if (meta.shape === 'scalloped') {
    // Asia: Scalloped double-ring heritage seal
    const outerScallop = buildScallopedPath(92, 64, 51, 5.2, 18);
    silhouetteMarkup = `
      <path d="${outerScallop}" fill="${meta.softBg}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="46.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.82"/>
      <circle cx="92" cy="64" r="42.5" fill="none" stroke="${ink}" stroke-width="0.85" stroke-dasharray="2.6 2.2" stroke-opacity="0.68"/>
      <line x1="56" y1="45.5" x2="128" y2="45.5" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="56" y1="82.5" x2="128" y2="82.5" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <circle cx="49" cy="64" r="1.8" fill="${ink}" fill-opacity="0.78"/>
      <circle cx="135" cy="64" r="1.8" fill="${ink}" fill-opacity="0.78"/>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 26.2, ink, 0.82);
  } else if (meta.shape === 'postmark') {
    // Europe: Classic double-circle postmark with wavy cancellation lines
    silhouetteMarkup = `
      <g stroke="${ink}" fill="none" stroke-opacity="0.48" stroke-width="1.2">
        <path d="M 6 52 Q 14 48 22 52 T 36 52"/>
        <path d="M 4 60 Q 13 56 21 60 T 35 60"/>
        <path d="M 6 68 Q 14 64 22 68 T 36 68"/>
        <path d="M 8 76 Q 15 72 23 76 T 37 76"/>
        <path d="M 148 52 Q 156 48 164 52 T 178 52"/>
        <path d="M 149 60 Q 157 56 165 60 T 180 60"/>
        <path d="M 148 68 Q 156 64 164 68 T 178 68"/>
        <path d="M 147 76 Q 155 72 163 76 T 176 76"/>
      </g>
      <circle cx="92" cy="64" r="53" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.1"/>
      <circle cx="92" cy="64" r="46" fill="none" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.85"/>
      <g stroke="${ink}">${buildPostmarkTicks(92, 64, 46.5, 51.8, 36)}</g>
      <line x1="50" y1="47" x2="134" y2="47" stroke="${ink}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="50" y1="81" x2="134" y2="81" stroke="${ink}" stroke-width="0.9" stroke-opacity="0.6"/>
      <text x="48" y="67" fill="${ink}" font-size="7.5" text-anchor="middle" opacity="0.8">★</text>
      <text x="136" y="67" fill="${ink}" font-size="7.5" text-anchor="middle" opacity="0.8">★</text>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 24.8, ink, 0.84);
  } else if (meta.shape === 'diamond') {
    // Africa: Generously proportioned double-ring diamond crest (100% collision-free inner text box!)
    silhouetteMarkup = `
      <polygon points="92,4 176,64 92,124 8,64" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="miter"/>
      <polygon points="92,10 168,64 92,118 16,64" fill="none" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.86"/>
      <polygon points="92,15 161,64 92,113 23,64" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="3 2.4" stroke-opacity="0.64"/>
      <line x1="51" y1="49.5" x2="133" y2="49.5" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.56"/>
      <line x1="53" y1="80.5" x2="131" y2="80.5" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.56"/>
      <circle cx="35" cy="64" r="1.6" fill="${ink}" fill-opacity="0.72"/>
      <circle cx="149" cy="64" r="1.6" fill="${ink}" fill-opacity="0.72"/>
      <text x="92" y="103.5" fill="${ink}" font-size="5.5" text-anchor="middle" opacity="0.72">◆</text>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 26.8, ink, 0.72);
  } else if (meta.shape === 'hexagonal') {
    // North America: Hexagonal engraved border stamp
    silhouetteMarkup = `
      <polygon points="44,11 140,11 173,64 140,117 44,117 11,64" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="48,17 136,17 165,64 136,111 48,111 19,64" fill="none" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.84"/>
      <polygon points="51,21 133,21 160,64 133,107 51,107 24,64" fill="none" stroke="${ink}" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.56"/>
      <line x1="36" y1="46" x2="148" y2="46" stroke="${ink}" stroke-width="0.95" stroke-opacity="0.6"/>
      <line x1="36" y1="82" x2="148" y2="82" stroke="${ink}" stroke-width="0.95" stroke-opacity="0.6"/>
      <circle cx="31" cy="64" r="2.1" fill="${ink}" fill-opacity="0.76"/>
      <circle cx="153" cy="64" r="2.1" fill="${ink}" fill-opacity="0.76"/>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 27.5, ink, 0.82);
  } else if (meta.shape === 'sunburst') {
    // South America: Radiant Sunburst oval
    silhouetteMarkup = `
      <g stroke="${ink}" stroke-opacity="0.78">${buildSunburstRays(92, 64, 67, 44, 30)}</g>
      <ellipse cx="92" cy="64" rx="67" ry="44" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.1"/>
      <ellipse cx="92" cy="64" rx="61" ry="38.5" fill="none" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.82"/>
      <ellipse cx="92" cy="64" rx="56.5" ry="34.5" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="2.5 2.5" stroke-opacity="0.58"/>
      <line x1="44" y1="47.5" x2="140" y2="47.5" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="44" y1="81" x2="140" y2="81" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 33.2, ink, 0.72);
  } else {
    // Oceania: Wave-rimmed Pacific seal
    const waveOuter = buildWaveCirclePath(92, 64, 52, 3.6, 16);
    silhouetteMarkup = `
      <path d="${waveOuter}" fill="${meta.softBg}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="45.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.84"/>
      <circle cx="92" cy="64" r="41.5" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.6"/>
      <path d="M 55 46.5 Q 64 43 73 46.5 T 92 46.5 T 111 46.5 T 129 46.5" fill="none" stroke="${ink}" stroke-width="1" stroke-opacity="0.65"/>
      <path d="M 55 82 Q 64 78.5 73 82 T 92 82 T 111 82 T 129 82" fill="none" stroke="${ink}" stroke-width="1" stroke-opacity="0.65"/>
    `;
    emblemSvg = buildBiomeEmblemSvg(biome, 92, 26.8, ink, 0.8);
  }

  const isSunburst = meta.shape === 'sunburst';
  const dateY = isDiamond ? '39.2' : isSunburst ? '40.5' : '36.2';
  const dateSize = isDiamond ? '5.5' : isSunburst ? '6.2' : '6.8';
  const dateSpacing = isDiamond ? '0.8' : '1.3';
  const capY = isDiamond ? '46.5' : isSunburst ? '46.2' : '43.4';
  const capSize = isDiamond ? '5.4' : isSunburst ? '5.9' : capitalFontSize;
  const isoY = isDiamond ? '66.5' : '64.5';
  const isoSize = isDiamond ? '19.5' : '21.5';
  const nameY = isDiamond ? '76.5' : '76.5';
  const nativeY = isDiamond ? '87.0' : isSunburst ? '88.5' : '91.0';
  const nativeFontSize = isDiamond ? (showNative ? '6.4' : '5.8') : (showNative ? '7.8' : '7.0');
  const entryY = isDiamond ? '94.0' : isSunburst ? '95.2' : '99.5';
  const entryFontSize = isDiamond ? '5.0' : isSunburst ? '5.5' : (visits > 1 ? '6.2' : '6.0');
  const entrySpacing = isDiamond ? '0.55' : (visits > 1 ? '0.9' : '1.1');

  const weatheringSvg = buildInkWeatheringSvg(iso2, ink);

  return `
    <svg class="pq-stamp-svg" viewBox="0 0 184 128" role="img" aria-label="Passport stamp for ${escapeHtml(name)}">
      <g transform="rotate(${tilt} 92 64)" opacity="0.95">
        ${silhouetteMarkup}
        ${weatheringSvg}
        ${emblemSvg}
        <text x="92" y="${dateY}" fill="${ink}" font-family="'Georgia', 'Times New Roman', serif" font-size="${dateSize}" font-weight="700" letter-spacing="${dateSpacing}" text-anchor="middle" opacity="0.88">${escapeHtml(dateLabel)}</text>
        <text x="92" y="${capY}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${capSize}" font-weight="600" letter-spacing="0.8" text-anchor="middle" opacity="0.84">${escapeHtml(capital)}</text>
        <text x="92" y="${isoY}" fill="${ink}" font-family="'Georgia', 'Times New Roman', serif" font-size="${isoSize}" font-weight="800" letter-spacing="2.8" text-anchor="middle">${escapeHtml(iso3)}</text>
        <text x="92" y="${nameY}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${nameFontSize}" font-weight="700" letter-spacing="0.9" text-anchor="middle">${escapeHtml(nameUpper)}</text>
        ${showNative
          ? `<text x="92" y="${nativeY}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${nativeFontSize}" font-weight="600" text-anchor="middle" opacity="0.88">${escapeHtml(showNative)}</text>`
          : `<text x="92" y="${nativeY}" fill="${ink}" font-family="'Georgia', serif" font-size="${nativeFontSize}" font-weight="600" letter-spacing="1.0" text-anchor="middle" opacity="0.78">${escapeHtml(meta.short.toUpperCase())}</text>`
        }
        ${visits > 1
          ? `<text x="92" y="${entryY}" fill="${ink}" font-family="system-ui, sans-serif" font-size="${entryFontSize}" font-weight="700" letter-spacing="${entrySpacing}" text-anchor="middle" opacity="0.74">★ ${visits} VISITS</text>`
          : `<text x="92" y="${entryY}" fill="${ink}" font-family="system-ui, sans-serif" font-size="${entryFontSize}" font-weight="600" letter-spacing="${entrySpacing}" text-anchor="middle" opacity="0.68">ATLAS ENTRY</text>`
        }
      </g>
    </svg>
  `;
}

export function renderMedallionSvg(expedition, earned = false) {
  const color = earned ? (expedition?.accentColor || '#e5b85b') : 'rgba(180, 198, 222, 0.36)';
  const bgFill = earned ? 'rgba(229, 184, 91, 0.16)' : 'rgba(255, 255, 255, 0.03)';
  const motif = expedition?.medallionMotif || 'compass_lute';

  let centerArt = '';
  if (motif === 'compass_lute') {
    centerArt = `
      <path d="M 32 15 L 35 28 L 48 32 L 35 36 L 32 49 L 29 36 L 16 32 L 29 28 Z" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="3.4" fill="${color}" fill-opacity="${earned ? '0.85' : '0.35'}"/>
    `;
  } else if (motif === 'volcano_arc') {
    centerArt = `
      <path d="M 17 44 L 27 24 L 37 24 L 47 44 Z" fill="none" stroke="${color}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M 27 24 Q 32 16 37 24 M 32 17 L 32 13 M 26 19 L 23 16 M 38 19 L 41 16" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>
    `;
  } else if (motif === 'sun_pillar') {
    centerArt = `
      <path d="M 18 25 L 32 16 L 46 25 Z M 22 25 L 22 43 M 32 25 L 32 43 M 42 25 L 42 43 M 18 43 L 46 43" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round"/>
    `;
  } else if (motif === 'griot_drum') {
    centerArt = `
      <path d="M 23 19 C 29 27 29 37 23 45 L 41 45 C 35 37 35 27 41 19 Z" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="25" y1="24" x2="39" y2="24" stroke="${color}" stroke-width="1.1"/>
      <line x1="25" y1="40" x2="39" y2="40" stroke="${color}" stroke-width="1.1"/>
      <line x1="27" y1="24" x2="37" y2="40" stroke="${color}" stroke-width="0.95" stroke-opacity="0.8"/>
      <line x1="37" y1="24" x2="27" y2="40" stroke="${color}" stroke-width="0.95" stroke-opacity="0.8"/>
    `;
  } else if (motif === 'condor_river') {
    centerArt = `
      <path d="M 16 40 L 26 22 L 34 34 L 40 26 L 48 40" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M 18 45 Q 25 41 32 45 T 46 45" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>
    `;
  } else {
    // aurora_fjord
    centerArt = `
      <path d="M 18 26 Q 26 16 34 24 T 48 20" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M 16 32 Q 25 23 34 30 T 48 27" fill="none" stroke="${color}" stroke-width="1.15" stroke-opacity="0.75" stroke-linecap="round"/>
      <path d="M 18 44 L 28 33 L 35 40 L 42 34 L 48 44" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>
    `;
  }

  return `
    <svg class="pq-medallion-svg ${earned ? 'is-earned' : ''}" viewBox="0 0 64 64" width="52" height="52" role="img" aria-label="${escapeHtml(expedition?.medallionName || 'Expedition Medallion')} (${earned ? 'Earned' : 'Locked'})">
      <circle cx="32" cy="32" r="29" fill="${bgFill}" stroke="${color}" stroke-width="${earned ? '2.2' : '1.4'}" ${earned ? '' : 'stroke-dasharray="3.5 2.5"'}/>
      <circle cx="32" cy="32" r="24.5" fill="none" stroke="${color}" stroke-width="1" stroke-opacity="${earned ? '0.78' : '0.35'}"/>
      ${centerArt}
    </svg>
  `;
}

// ---------------------------------------------------------------------------
// Scoped Low-Specificity Fallback Styles (:where ensures atlas.css wins!)
// ---------------------------------------------------------------------------

function ensureFallbackStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('lwa-passport-quests-style')) return;
  const style = document.createElement('style');
  style.id = 'lwa-passport-quests-style';
  style.textContent = `
    :where(.atlas-modal-backdrop) {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
      background: rgba(5, 11, 22, 0.72);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-sizing: border-box;
    }
    :where(.atlas-modal) {
      width: min(920px, 100%);
      max-height: min(86vh, 820px);
      display: flex;
      flex-direction: column;
      background: linear-gradient(165deg, rgba(13, 25, 45, 0.96), rgba(8, 17, 33, 0.98));
      border: 1px solid rgba(229, 184, 91, 0.28);
      border-radius: 20px;
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.62);
      color: #eef4fb;
      overflow: hidden;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    :where(.modal-header) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.02);
    }
    :where(.modal-close) {
      min-width: 44px;
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: #eef4fb;
      font-size: 18px;
      cursor: pointer;
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.modal-close:hover) {
        background: rgba(255, 255, 255, 0.14);
      }
    }
    :where(.pq-modal-body) {
      overflow-y: auto;
      padding: 18px 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    :where(.pq-title-group h2) {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: #fff6df;
    }
    :where(.pq-title-group p) {
      margin: 3px 0 0;
      font-size: 0.85rem;
      color: rgba(215, 229, 245, 0.76);
    }
    :where(.pq-rank-card) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 16px 18px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(229, 184, 91, 0.14), rgba(20, 122, 156, 0.14));
      border: 1px solid rgba(229, 184, 91, 0.3);
    }
    :where(.pq-rank-left) {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }
    :where(.pq-rank-crest) {
      width: 52px;
      height: 52px;
      flex: 0 0 52px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 35% 30%, rgba(229, 184, 91, 0.38), rgba(14, 30, 56, 0.92));
      border: 1.5px solid rgba(229, 184, 91, 0.72);
      color: #f6d586;
      font-weight: 800;
      font-size: 1.15rem;
    }
    :where(.pq-rank-name) {
      font-size: 1.12rem;
      font-weight: 700;
      color: #ffe9b8;
    }
    :where(.pq-rank-sub) {
      font-size: 0.82rem;
      color: rgba(225, 236, 248, 0.8);
      margin-top: 2px;
    }
    :where(.pq-rank-stats) {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    :where(.pq-stat-pill) {
      padding: 8px 12px;
      border-radius: 12px;
      background: rgba(7, 16, 31, 0.62);
      border: 1px solid rgba(255, 255, 255, 0.1);
      text-align: center;
      min-width: 86px;
    }
    :where(.pq-stat-val) {
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff6df;
    }
    :where(.pq-stat-lbl) {
      font-size: 0.72rem;
      color: rgba(205, 222, 240, 0.72);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    :where(.pq-progress-bar) {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      overflow: hidden;
      margin-top: 8px;
    }
    :where(.pq-progress-fill) {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #e5b85b, #5ce1e6);
      transition: width 300ms ease;
    }
    :where(.continent-rings) {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 720px) {
      :where(.continent-rings) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    :where(.pq-ring-btn) {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 10px 6px;
      min-height: 44px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.03);
      color: #e8f1fb;
      cursor: pointer;
      transition: transform 150ms ease, border-color 150ms ease, background 150ms ease;
    }
    :where(.pq-ring-btn.is-active) {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(229, 184, 91, 0.55);
      transform: translateY(-1px);
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.pq-ring-btn:hover) {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(229, 184, 91, 0.55);
        transform: translateY(-1px);
      }
    }
    :where(.pq-ring-label) {
      font-size: 0.74rem;
      font-weight: 600;
      text-align: center;
      color: rgba(226, 236, 248, 0.88);
    }
    :where(.pq-filter-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    :where(.pq-pill-btn) {
      min-height: 44px;
      min-width: 44px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.05);
      color: #dbe9f8;
      font-size: 0.83rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    :where(.pq-pill-btn.is-active) {
      background: rgba(229, 184, 91, 0.22);
      border-color: rgba(229, 184, 91, 0.72);
      color: #fff2ce;
    }
    :where(.stamp-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 12px;
    }
    :where(.stamp-card) {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px 8px 8px;
      min-height: 146px;
      border-radius: 14px;
      border: 1px solid rgba(255, 240, 200, 0.14);
      background:
        radial-gradient(circle at 20% 20%, rgba(255, 244, 214, 0.06), transparent 60%),
        rgba(9, 18, 34, 0.82);
      color: inherit;
      cursor: pointer;
      transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
      text-align: center;
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.stamp-card:hover) {
        transform: translateY(-2px);
        border-color: rgba(229, 184, 91, 0.58);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.34);
      }
    }
    :where(.pq-stamp-svg) {
      width: 100%;
      max-width: 176px;
      height: auto;
      display: block;
    }
    :where(.pq-empty-passport) {
      padding: 28px 20px;
      border-radius: 16px;
      border: 1.5px dashed rgba(229, 184, 91, 0.28);
      background: rgba(255, 255, 255, 0.02);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    :where(.pq-modal-footer) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    :where(.pq-btn) {
      min-height: 44px;
      min-width: 44px;
      padding: 0 16px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.07);
      color: #f0f6fc;
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      white-space: nowrap;
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.pq-btn:hover) {
        background: rgba(255, 255, 255, 0.14);
      }
    }
    :where(.pq-btn-primary) {
      background: linear-gradient(135deg, #e5b85b, #cc9433);
      border-color: rgba(255, 232, 175, 0.6);
      color: #0b1426;
      font-weight: 700;
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.pq-btn-primary:hover) {
        filter: brightness(1.06);
      }
    }
    :where(.pq-btn-teal) {
      background: rgba(92, 225, 230, 0.16);
      border-color: rgba(92, 225, 230, 0.5);
      color: #baf7f9;
    }
    :where(.pq-btn-danger) {
      background: rgba(235, 95, 95, 0.15);
      border-color: rgba(235, 95, 95, 0.45);
      color: #ffb8b8;
    }
    :where(.pq-quest-section) {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    :where(.pq-section-head) {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    :where(.pq-section-head h3) {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: #ffe9b8;
    }
    :where(.pq-section-head span) {
      font-size: 0.8rem;
      color: rgba(205, 222, 240, 0.72);
    }
    :where(.pq-quest-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
      gap: 12px;
    }
    :where(.quest-card) {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 16px;
      border-radius: 15px;
      border: 1px solid rgba(255, 255, 255, 0.11);
      background: rgba(255, 255, 255, 0.04);
    }
    :where(.quest-card.is-complete) {
      border-color: rgba(67, 200, 159, 0.45);
      background: rgba(67, 200, 159, 0.08);
    }
    :where(.pq-card-title) {
      font-size: 0.96rem;
      font-weight: 700;
      color: #f6f9fe;
    }
    :where(.pq-card-desc) {
      font-size: 0.82rem;
      line-height: 1.42;
      color: rgba(213, 227, 243, 0.78);
    }
    :where(.pq-stops-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    :where(.pq-stop-chip) {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.11);
      font-size: 0.76rem;
      color: #e4eef9;
    }
    :where(.pq-stop-chip.is-found) {
      background: rgba(67, 200, 159, 0.2);
      border-color: rgba(67, 200, 159, 0.6);
      color: #baf6e1;
    }
    :where(.pq-flag-inline) {
      display: inline-flex;
      width: 22px;
      height: 15px;
      border-radius: 2px;
      overflow: hidden;
      flex: 0 0 auto;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.16);
    }
    :where(.pq-flag-inline svg),
    :where(.pq-flag-inline img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(.pq-flag-clue) {
      display: inline-flex;
      width: 44px;
      height: 30px;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.2);
      vertical-align: middle;
    }
    :where(.pq-flag-clue svg),
    :where(.pq-flag-clue img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(#quest-banner-root) {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 35;
    }
    :where(.quest-banner) {
      pointer-events: auto;
      position: fixed;
      top: calc(max(68px, env(safe-area-inset-top) + 64px));
      left: 50%;
      transform: translateX(-50%);
      width: min(560px, calc(100vw - 28px));
      max-width: 560px;
      padding: 12px 14px;
      border-radius: 16px;
      background: linear-gradient(160deg, rgba(10, 21, 39, 0.93), rgba(7, 16, 30, 0.95));
      border: 1px solid rgba(229, 184, 91, 0.36);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #eef5fc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      gap: 9px;
      box-sizing: border-box;
    }
    :where(.pq-banner-top) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    :where(.pq-banner-title) {
      font-size: 0.92rem;
      font-weight: 700;
      color: #fff2ce;
    }
    :where(.pq-banner-badge) {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      background: rgba(229, 184, 91, 0.18);
      border: 1px solid rgba(229, 184, 91, 0.42);
      color: #ffe3a3;
      white-space: nowrap;
    }
    :where(.pq-clues-wrap) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
    :where(.pq-clue-chip) {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.8rem;
      color: #e9f3fd;
    }
    :where(.pq-clue-chip.is-locked) {
      opacity: 0.48;
      border-style: dashed;
    }
    :where(.pq-feedback) {
      font-size: 0.84rem;
      padding: 7px 11px;
      border-radius: 10px;
      background: rgba(92, 225, 230, 0.12);
      border: 1px solid rgba(92, 225, 230, 0.34);
      color: #d6fbff;
    }
    :where(.pq-feedback.is-win) {
      background: rgba(67, 200, 159, 0.18);
      border-color: rgba(67, 200, 159, 0.56);
      color: #d5ffef;
    }
    :where(.pq-actions-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    :where(.tour-card) {
      pointer-events: auto;
      position: fixed;
      bottom: calc(max(20px, env(safe-area-inset-bottom) + 16px));
      left: 50%;
      transform: translateX(-50%);
      width: min(560px, calc(100vw - 28px));
      max-width: 560px;
      padding: 14px 16px;
      border-radius: 18px;
      background: linear-gradient(160deg, rgba(10, 21, 39, 0.94), rgba(6, 14, 28, 0.96));
      border: 1px solid rgba(229, 184, 91, 0.4);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #eef5fc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
    }
    :where(.pq-tour-header) {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    :where(.pq-tour-flag) {
      width: 44px;
      height: 30px;
      border-radius: 5px;
      overflow: hidden;
      flex: 0 0 44px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }
    :where(.pq-tour-flag svg),
    :where(.pq-tour-flag img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(.pq-tour-kicker) {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #e5b85b;
      font-weight: 700;
    }
    :where(.pq-tour-title) {
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff6df;
    }
    :where(.pq-tour-caption) {
      font-size: 0.84rem;
      line-height: 1.42;
      color: rgba(219, 232, 247, 0.86);
    }
    :where(.pq-tour-bar) {
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      overflow: hidden;
    }
    :where(.pq-tour-bar-fill) {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #e5b85b, #5ce1e6);
    }

    /* Custom sleek dark obsidian-brass scrollbars (zero harsh bright-white browser bars) */
    :where(.pq-modal-body) {
      scrollbar-width: thin;
      scrollbar-color: rgba(229, 184, 91, 0.42) rgba(8, 16, 30, 0.35);
    }
    :where(.pq-modal-body::-webkit-scrollbar) {
      width: 8px;
      height: 8px;
    }
    :where(.pq-modal-body::-webkit-scrollbar-track) {
      background: rgba(6, 13, 26, 0.45);
      border-radius: 999px;
    }
    :where(.pq-modal-body::-webkit-scrollbar-thumb) {
      background: rgba(229, 184, 91, 0.36);
      border-radius: 999px;
      border: 2px solid rgba(6, 13, 26, 0.5);
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.pq-modal-body::-webkit-scrollbar-thumb:hover) {
        background: rgba(229, 184, 91, 0.62);
      }
    }

    /* Tactile ink-stamp arrival press animation */
    @keyframes lwa-stamp-press {
      0% { opacity: 0; transform: scale(1.24) rotate(-5deg); filter: blur(1px); }
      55% { opacity: 1; transform: scale(0.95) rotate(0.8deg); filter: blur(0); }
      78% { transform: scale(1.03) rotate(-0.4deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    :where(.stamp-card.is-fresh-stamp .pq-stamp-svg) {
      animation: lwa-stamp-press 460ms cubic-bezier(0.22, 1.05, 0.36, 1) both;
    }

    /* Passport Expedition Medallions Trophy Shelf */
    :where(.pq-medallions-section) {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid rgba(229, 184, 91, 0.22);
      background: linear-gradient(145deg, rgba(229, 184, 91, 0.07), rgba(10, 22, 42, 0.55));
    }
    :where(.pq-medallions-grid) {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 8px;
    }
    @media (max-width: 720px) {
      :where(.pq-medallions-grid) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    :where(.pq-medallion-tile) {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      padding: 8px 6px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(8, 17, 32, 0.55);
      color: #dfe9f5;
      cursor: pointer;
      text-align: center;
      transition: transform 150ms ease, border-color 150ms ease, background 150ms ease;
    }
    :where(.pq-medallion-tile.is-earned) {
      border-color: rgba(229, 184, 91, 0.48);
      background: radial-gradient(circle at 50% 25%, rgba(229, 184, 91, 0.16), rgba(9, 19, 36, 0.8));
    }
    @media (hover: hover) and (pointer: fine) {
      :where(.pq-medallion-tile:hover) {
        transform: translateY(-2px);
        border-color: rgba(229, 184, 91, 0.72);
      }
    }
    :where(.pq-medallion-name) {
      font-size: 0.69rem;
      font-weight: 700;
      line-height: 1.2;
      color: #f6e7c4;
    }
    :where(.pq-medallion-tile:not(.is-earned) .pq-medallion-name) {
      color: rgba(196, 212, 232, 0.6);
    }
    :where(.pq-medallion-sub) {
      font-size: 0.62rem;
      color: rgba(205, 222, 240, 0.6);
    }

    /* Quests Hub Segmented Tabs & Daily World Challenge Spotlight */
    :where(.pq-quests-tabs) {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    :where(.pq-daily-spotlight) {
      padding: 16px 18px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(229, 184, 91, 0.18), rgba(40, 146, 168, 0.16));
      border: 1px solid rgba(229, 184, 91, 0.46);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    :where(.pq-daily-pips) {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    :where(.pq-daily-pip) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 26px;
      height: 24px;
      padding: 0 7px;
      border-radius: 8px;
      font-size: 0.76rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #dbe9f8;
    }
    :where(.pq-daily-pip.is-active) {
      background: rgba(229, 184, 91, 0.24);
      border-color: rgba(229, 184, 91, 0.72);
      color: #fff2ce;
    }
    :where(.pq-daily-pip.is-done) {
      background: rgba(67, 200, 159, 0.2);
      border-color: rgba(67, 200, 159, 0.6);
    }
    :where(.pq-daily-summary-rows) {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    :where(.pq-daily-summary-row) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.82rem;
    }

    /* Curated Atlas Expeditions Gallery Cards */
    :where(.pq-exp-card) {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 16px;
      border-radius: 15px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: linear-gradient(155deg, rgba(16, 30, 54, 0.9), rgba(8, 17, 32, 0.92));
      overflow: hidden;
    }
    :where(.pq-exp-card::before) {
      content: '';
      position: absolute;
      inset: 0 0 auto 0;
      height: 3px;
      background: var(--exp-accent, #e5b85b);
      opacity: 0.85;
    }
    :where(.pq-exp-card.is-complete) {
      border-color: rgba(229, 184, 91, 0.48);
    }
    :where(.pq-exp-head) {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }

    /* Floating Non-Overlapping Bottom-Left Expedition Chapter Card */
    :where(.expedition-card) {
      pointer-events: auto;
      position: fixed;
      left: max(18px, env(safe-area-inset-left));
      bottom: max(18px, env(safe-area-inset-bottom) + 14px);
      width: min(418px, calc(100vw - 88px));
      max-width: 418px;
      max-height: min(560px, calc(100vh - 104px));
      overflow-y: auto;
      padding: 13px 15px;
      border-radius: 18px;
      background: linear-gradient(160deg, rgba(10, 21, 39, 0.94), rgba(6, 14, 28, 0.96));
      border: 1px solid rgba(229, 184, 91, 0.42);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.56);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #eef5fc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      gap: 7px;
      box-sizing: border-box;
    }
    :where(.pq-exp-actions) {
      position: sticky;
      bottom: 0;
      z-index: 2;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      background: rgba(9, 15, 29, 0.96);
      padding-top: 8px;
      margin-top: 4px;
    }
    :where(.pq-exp-btn) {
      min-height: 36px;
      padding: 0 10px;
      font-size: 0.78rem;
      gap: 5px;
    }
    @media (max-width: 860px) {
      :where(.expedition-card) {
        left: 50%;
        transform: translateX(-50%);
        width: min(470px, calc(100vw - 24px));
        max-width: calc(100vw - 24px);
        bottom: max(14px, env(safe-area-inset-bottom) + 10px);
      }
    }
    :where(.pq-exp-stepper) {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    :where(.pq-exp-step-dot) {
      flex: 1;
      height: 7px;
      min-height: 7px;
      border-radius: 999px;
      border: none;
      padding: 0;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.16);
      transition: background 180ms ease, transform 160ms ease;
    }
    :where(.pq-exp-step-dot.is-visited) {
      background: rgba(229, 184, 91, 0.65);
    }
    :where(.pq-exp-step-dot.is-current) {
      background: linear-gradient(90deg, #f6d586, #5ce1e6);
      transform: scaleY(1.3);
    }
    :where(.pq-exp-story) {
      font-size: 0.84rem;
      line-height: 1.48;
      color: rgba(226, 237, 249, 0.92);
    }
    :where(.pq-exp-meta-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    :where(.pq-exp-medallion-win) {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 11px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(229, 184, 91, 0.2), rgba(67, 200, 159, 0.15));
      border: 1px solid rgba(229, 184, 91, 0.56);
    }
  `;
  document.head.appendChild(style);
}

// ---------------------------------------------------------------------------
// PassportQuestsController
// ---------------------------------------------------------------------------

export class PassportQuestsController {
  constructor({
    modalRootEl,
    bannerRootEl,
    countries = [],
    flagsMap = {},
    globeEngine = null,
    ethnoAudio = null,
    speechEngine = null,
    onSelectCountry = null,
    onClearSelection = null,
    onPassportChange = null,
    onExpeditionRoute = null,
    onToast = null
  } = {}) {
    ensureFallbackStyles();

    this.modalRootEl = modalRootEl || null;
    this.bannerRootEl = bannerRootEl || null;
    this.countries = Array.isArray(countries) ? countries : [];
    this.flagsMap = flagsMap || {};
    this.globeEngine = globeEngine;
    this.ethnoAudio = ethnoAudio;
    this.speechEngine = speechEngine;
    this.onSelectCountry = typeof onSelectCountry === 'function' ? onSelectCountry : null;
    this.onClearSelection = typeof onClearSelection === 'function' ? onClearSelection : null;
    this.onPassportChange = typeof onPassportChange === 'function' ? onPassportChange : null;
    this.onExpeditionRoute = typeof onExpeditionRoute === 'function' ? onExpeditionRoute : null;
    this.onToast = typeof onToast === 'function' ? onToast : null;

    // Fast country indexes & land-border adjacency graph
    this.byIso2 = new Map();
    this.byIso3 = new Map();
    this.continentTotals = {};
    for (const cont of CONTINENTS) this.continentTotals[cont] = 0;

    for (const c of this.countries) {
      const iso2 = getCountryIso2(c);
      const iso3 = getCountryIso3(c);
      if (iso2) this.byIso2.set(iso2, c);
      if (iso3) this.byIso3.set(iso3, c);
      const cont = normalizeContinent(c);
      if (this.continentTotals[cont] != null) this.continentTotals[cont] += 1;
    }

    this.borderGraph = this._buildBorderGraph();
    this.verifiedBorderRoutes = this._verifyBorderHopRoutes();
    this.verifiedTrails = this._verifyTrails();
    this.tourStops = this._buildTourStops();

    // Persistent save state
    this.state = this._loadState();

    // Runtime UI & quest state
    this.activeModal = null; // null | 'passport' | 'quests'
    this.passportFilter = 'ALL';
    this.questsTab = 'all'; // 'all' | 'daily' | 'expeditions' | 'classic'
    this.resetConfirmArmed = false;
    this.activeQuest = null; // { type: 'mystery' | 'borderhop' | 'trail' | 'daily', ... }
    this.activeExpedition = null; // { expedition, activeIndex, visitedIndices, completedJustNow }
    this.lastMysteryIso2 = null;
    this._lastBorderHopIndex = -1;
    this._borderHopDeck = [];
    this._lastTrailId = null;
    this._trailDeck = [];
    this._lastStampedIso2 = null;
    this._lastStampedAt = 0;
    this._dailyCopyConfirmed = false;

    // Guided World Tour state
    this.tourState = {
      active: false,
      paused: false,
      index: 0,
      timerId: null,
      startedAt: 0,
      remainingMs: TOUR_INTERVAL_MS
    };

    // Bind delegated DOM handlers once
    this._onModalClick = this._handleModalClick.bind(this);
    this._onBannerClick = this._handleBannerClick.bind(this);
    this._onKeyDown = this._handleKeyDown.bind(this);

    if (this.modalRootEl) {
      this.modalRootEl.addEventListener('click', this._onModalClick);
    }
    if (this.bannerRootEl) {
      this.bannerRootEl.addEventListener('click', this._onBannerClick);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._onKeyDown);
    }

    // Push initial visited set to globe engine cleanly
    try {
      this.globeEngine?.updateVisitedSet?.(this.getVisitedSet());
    } catch {
      // Globe may finish initializing asynchronously
    }
  }

  // -------------------------------------------------------------------------
  // Persistence & Progression
  // -------------------------------------------------------------------------

  _defaultState() {
    return {
      visited: {},
      completedQuests: [],
      completedExpeditions: {},
      daily: {
        currentStreak: 0,
        bestStreak: 0,
        lastCompletedDate: null,
        completedDates: [],
        history: {}
      },
      mysteryStreak: 0,
      bestMysteryStreak: 0,
      depthTier: 'navigator'
    };
  }

  _loadState() {
    const fallback = this._defaultState();
    try {
      if (typeof localStorage === 'undefined') return fallback;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;

      const visited = {};
      if (parsed.visited && typeof parsed.visited === 'object') {
        for (const [k, v] of Object.entries(parsed.visited)) {
          const iso2 = String(k).toUpperCase();
          if (v && typeof v === 'object') {
            visited[iso2] = {
              firstVisitedAt: typeof v.firstVisitedAt === 'string' ? v.firstVisitedAt : new Date().toISOString(),
              visits: Math.max(1, Number(v.visits) || 1)
            };
          }
        }
      }

      const completedQuests = Array.isArray(parsed.completedQuests)
        ? [...new Set(parsed.completedQuests.map(String))]
        : [];

      const completedExpeditions = {};
      if (Array.isArray(parsed.completedExpeditions)) {
        for (const id of parsed.completedExpeditions) {
          const key = String(id || '').trim();
          if (key) {
            completedExpeditions[key] = { completedAt: new Date().toISOString() };
          }
        }
      } else if (parsed.completedExpeditions && typeof parsed.completedExpeditions === 'object') {
        for (const [k, v] of Object.entries(parsed.completedExpeditions)) {
          const key = String(k || '').trim();
          if (!key) continue;
          completedExpeditions[key] =
            v && typeof v === 'object'
              ? {
                  completedAt: typeof v.completedAt === 'string' ? v.completedAt : new Date().toISOString(),
                  medallionName: typeof v.medallionName === 'string' ? v.medallionName : undefined
                }
              : { completedAt: new Date().toISOString() };
        }
      }

      const rawDaily = parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : {};
      const completedDates = Array.isArray(rawDaily.completedDates)
        ? [...new Set(rawDaily.completedDates.map(String))].sort()
        : [];
      const history = rawDaily.history && typeof rawDaily.history === 'object' ? { ...rawDaily.history } : {};
      const daily = {
        currentStreak: Math.max(0, Number(rawDaily.currentStreak) || 0),
        bestStreak: Math.max(0, Number(rawDaily.bestStreak) || 0),
        lastCompletedDate: typeof rawDaily.lastCompletedDate === 'string' ? rawDaily.lastCompletedDate : null,
        completedDates,
        history
      };

      const depthTier = VALID_DEPTHS.has(parsed.depthTier) ? parsed.depthTier : 'navigator';

      return {
        visited,
        completedQuests,
        completedExpeditions,
        daily,
        mysteryStreak: Math.max(0, Number(parsed.mysteryStreak) || 0),
        bestMysteryStreak: Math.max(0, Number(parsed.bestMysteryStreak) || 0),
        depthTier
      };
    } catch {
      return fallback;
    }
  }

  _saveState() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota or private mode errors cleanly
    }
  }

  _notifyPassportChange() {
    const visitedSet = this.getVisitedSet();
    const rank = this.getRank();
    const continentalProgress = this.getContinentalProgress();
    try {
      this.globeEngine?.updateVisitedSet?.(visitedSet);
    } catch {}
    try {
      this.onPassportChange?.({ visitedSet, rank, continentalProgress });
    } catch {}
  }

  getVisitedSet() {
    return new Set(Object.keys(this.state.visited));
  }

  getRank() {
    const visitedCount = Object.keys(this.state.visited).length;
    const totalCount = this.countries.length || 197;
    const completedCount = this.state.completedQuests.length;
    const points = visitedCount + completedCount;

    let current = EXPLORER_RANKS[0];
    for (const r of EXPLORER_RANKS) {
      if (points >= r.min) current = r;
    }

    return {
      name: current.name,
      level: current.level,
      nextThreshold: current.nextThreshold,
      visitedCount,
      totalCount,
      completedCount,
      points,
      motto: current.motto
    };
  }

  getContinentalProgress() {
    const counts = {};
    for (const cont of CONTINENTS) counts[cont] = 0;

    for (const iso2 of Object.keys(this.state.visited)) {
      const c = this.byIso2.get(iso2);
      if (!c) continue;
      const cont = normalizeContinent(c);
      if (counts[cont] != null) counts[cont] += 1;
    }

    return CONTINENTS.map(continent => {
      const visited = counts[continent] || 0;
      const total = this.continentTotals[continent] || 0;
      const percent = total > 0 ? Math.round((visited / total) * 100) : 0;
      return {
        continent,
        visited,
        total,
        percent,
        color: CONTINENT_META[continent].color
      };
    });
  }

  getSavedDepth() {
    return VALID_DEPTHS.has(this.state.depthTier) ? this.state.depthTier : 'navigator';
  }

  saveDepth(tier) {
    if (!VALID_DEPTHS.has(tier)) return;
    this.state.depthTier = tier;
    this._saveState();
    // Refresh active Expedition Chapter Card live so narrative adapts immediately
    if (this.activeExpedition) {
      this._renderBanner();
    }
  }

  recordVisit(countryOrIso2) {
    const country = this._resolveCountry(countryOrIso2);
    if (!country) return;
    const iso2 = getCountryIso2(country);
    if (!iso2) return;

    const prevRankLevel = this.getRank().level;
    const existing = this.state.visited[iso2];
    const isNew = !existing;

    if (isNew) {
      this.state.visited[iso2] = {
        firstVisitedAt: new Date().toISOString(),
        visits: 1
      };
      this._lastStampedIso2 = iso2;
      this._lastStampedAt = Date.now();
    } else {
      this.state.visited[iso2] = {
        firstVisitedAt: existing.firstVisitedAt || new Date().toISOString(),
        visits: (existing.visits || 1) + 1
      };
    }

    this._saveState();
    this._notifyPassportChange();

    if (isNew) {
      this._playStampSound();
      const name = getCountryName(country);
      const nativeName = getCountryNativeName(country);
      const capital = getCountryCapital(country);
      const continent = normalizeContinent(country);

      const subtitleParts = [];
      if (nativeName && nativeName.toLowerCase() !== name.toLowerCase()) {
        subtitleParts.push(nativeName);
      }
      if (capital) subtitleParts.push(capital);
      if (continent) subtitleParts.push(continent);

      const newRank = this.getRank();
      if (newRank.level > prevRankLevel) {
        subtitleParts.push(`Rank Up: ${newRank.name}!`);
      }

      try {
        this.onToast?.(`Passport Stamped: ${name}`, subtitleParts.join(' · '));
      } catch {}
    }

    if (this.activeModal === 'passport') {
      this._renderModal();
    }
  }

  renderStampSvg(countryOrIso2, visitInfo) {
    const country = this._resolveCountry(countryOrIso2) || countryOrIso2;
    const iso2 = getCountryIso2(country);
    const info = visitInfo || this.state.visited[iso2] || { firstVisitedAt: new Date().toISOString(), visits: 1 };
    return renderStampSvg(country, info);
  }

  // -------------------------------------------------------------------------
  // Country, Border Graph, BFS & Asset Helpers
  // -------------------------------------------------------------------------

  _resolveCountry(countryOrIso2) {
    if (!countryOrIso2) return null;
    if (typeof countryOrIso2 === 'string') {
      const code = countryOrIso2.trim().toUpperCase();
      return this.byIso2.get(code) || this.byIso3.get(code) || null;
    }
    const iso2 = getCountryIso2(countryOrIso2);
    return (iso2 && this.byIso2.get(iso2)) || countryOrIso2;
  }

  _buildBorderGraph() {
    const graph = new Map();
    for (const c of this.countries) {
      const iso2 = getCountryIso2(c);
      if (!iso2) continue;
      if (!graph.has(iso2)) graph.set(iso2, new Set());
    }
    for (const c of this.countries) {
      const iso2 = getCountryIso2(c);
      if (!iso2) continue;
      const borders = Array.isArray(c.borders) ? c.borders : [];
      for (const rawCode of borders) {
        const code = String(rawCode || '').trim().toUpperCase();
        const neighbor = this.byIso2.get(code) || this.byIso3.get(code);
        const nIso2 = neighbor ? getCountryIso2(neighbor) : '';
        if (!nIso2 || nIso2 === iso2) continue;
        graph.get(iso2).add(nIso2);
        if (!graph.has(nIso2)) graph.set(nIso2, new Set());
        graph.get(nIso2).add(iso2);
      }
    }
    return graph;
  }

  _findShortestLandPath(startIso2, endIso2) {
    const start = String(startIso2 || '').toUpperCase();
    const end = String(endIso2 || '').toUpperCase();
    if (!start || !end) return null;
    if (start === end) return [start];
    if (!this.borderGraph.has(start) || !this.borderGraph.has(end)) return null;

    const queue = [[start]];
    const visited = new Set([start]);
    while (queue.length > 0) {
      const path = queue.shift();
      const node = path[path.length - 1];
      const neighbors = this.borderGraph.get(node);
      if (!neighbors) continue;
      for (const next of neighbors) {
        if (next === end) return [...path, next];
        if (!visited.has(next)) {
          visited.add(next);
          queue.push([...path, next]);
        }
      }
    }
    return null;
  }

  _verifyBorderHopRoutes() {
    const ideal = [];
    const fallback = [];
    for (const cand of BORDER_HOP_CANDIDATES) {
      const path = this._findShortestLandPath(cand.start, cand.end);
      if (!path) continue;
      const hops = path.length - 1;
      const route = {
        ...cand,
        parHops: hops,
        samplePath: path
      };
      if (hops >= 3 && hops <= 6) ideal.push(route);
      else if (hops >= 2) fallback.push(route);
    }
    return ideal.length ? ideal : fallback;
  }

  _generateRandomBorderRoute() {
    const eligible = this.countries.filter((c) => {
      const iso2 = getCountryIso2(c);
      const area = Number(c?.area || 0);
      const neighbors = this.borderGraph.get(iso2);
      return iso2 && neighbors && neighbors.size >= 1 && (area === 0 || area >= 8000);
    });
    if (eligible.length < 2) return null;

    // Try up to 40 random starts to find a crisp 3–5 hop overland pair
    for (let attempt = 0; attempt < 40; attempt++) {
      const startCountry = eligible[Math.floor(Math.random() * eligible.length)];
      const startIso = getCountryIso2(startCountry);
      const distMap = new Map([[startIso, [startIso]]]);
      const queue = [startIso];
      const targets = [];

      while (queue.length > 0) {
        const cur = queue.shift();
        const path = distMap.get(cur);
        const depth = path.length - 1;
        if (depth >= 5) continue;
        for (const nxt of (this.borderGraph.get(cur) || [])) {
          if (distMap.has(nxt)) continue;
          const nextPath = [...path, nxt];
          distMap.set(nxt, nextPath);
          queue.push(nxt);
          const nextDepth = nextPath.length - 1;
          const nxtCountry = this.byIso2.get(nxt);
          const nxtArea = Number(nxtCountry?.area || 0);
          if (nextDepth >= 3 && nextDepth <= 5 && (nxtArea === 0 || nxtArea >= 8000)) {
            targets.push({ end: nxt, path: nextPath, parHops: nextDepth });
          }
        }
      }

      if (targets.length > 0) {
        const pick = targets[Math.floor(Math.random() * targets.length)];
        const endCountry = this.byIso2.get(pick.end);
        return {
          id: `rand-${startIso.toLowerCase()}-${pick.end.toLowerCase()}`,
          start: startIso,
          end: pick.end,
          title: 'Random Overland Journey',
          subtitle: `Chart a ${pick.parHops}-hop land crossing from ${getCountryName(startCountry)} to ${getCountryName(endCountry)}`,
          parHops: pick.parHops,
          samplePath: pick.path
        };
      }
    }
    return null;
  }

  _verifyTrails() {
    return ETHNOMUSICOLOGY_TRAILS.map(trail => {
      const stops = trail.stops.filter(code => this.byIso2.has(code));
      return { ...trail, stops: stops.length ? stops : trail.stops };
    });
  }

  _buildTourStops() {
    const stops = [];
    for (const item of GRAND_VOYAGE_STOPS) {
      const c = this.byIso2.get(item.iso2);
      if (!c) continue;
      stops.push({
        iso2: item.iso2,
        country: c,
        name: getCountryName(c),
        capital: getCountryCapital(c),
        continent: normalizeContinent(c),
        wonder: item.wonder
      });
    }
    return stops;
  }

  _renderFlagMarkup(iso2, wrapperClass = 'pq-flag-inline') {
    const code = String(iso2 || '').toUpperCase();
    const entry = this.flagsMap?.[code] || this.flagsMap?.[code.toLowerCase()];
    const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
    if (typeof raw === 'string' && raw.trim()) {
      const trimmed = raw.trim();
      if (trimmed.startsWith('<svg')) {
        return `<span class="${wrapperClass}" aria-hidden="true">${trimmed}</span>`;
      }
      if (trimmed.startsWith('data:') || trimmed.startsWith('http') || trimmed.startsWith('.') || trimmed.startsWith('/') || trimmed.startsWith('assets/')) {
        return `<span class="${wrapperClass}" aria-hidden="true"><img src="${escapeHtml(trimmed)}" alt="${escapeHtml(code)} flag"></span>`;
      }
    }
    // Crisp SVG monogram fallback
    return `
      <span class="${wrapperClass}" aria-hidden="true">
        <svg viewBox="0 0 36 24" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="24" rx="2" fill="#183254"/>
          <text x="18" y="15.5" fill="#f3d085" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle">${escapeHtml(code || '??')}</text>
        </svg>
      </span>
    `;
  }

  // -------------------------------------------------------------------------
  // Safe Audio, Speech & Globe Bridges
  // -------------------------------------------------------------------------

  _playStampSound() {
    try { this.ethnoAudio?.playStampSound?.(); } catch {}
  }

  _playQuestSuccess() {
    try { this.ethnoAudio?.playQuestSuccess?.(); } catch {}
  }

  _playQuestHint() {
    try { this.ethnoAudio?.playQuestHint?.(); } catch {}
  }

  _playMelody(country, opts = {}) {
    if (!country || !this.ethnoAudio) return;
    try {
      if (typeof this.ethnoAudio.playTraditionalMelody === 'function') {
        this.ethnoAudio.playTraditionalMelody(country, { instrumentIndex: 0, ...opts });
      }
    } catch {}
  }

  _stopAudio() {
    try {
      this.ethnoAudio?.stopMelody?.();
      this.ethnoAudio?.stop?.();
    } catch {}
    try {
      this.speechEngine?.stop?.();
    } catch {}
  }

  _speakGreeting(country) {
    if (!country || !this.speechEngine) return;
    try {
      if (typeof this.speechEngine.speakGreeting === 'function') {
        this.speechEngine.speakGreeting(country, { greetingOnly: true });
      } else if (typeof this.speechEngine.speak === 'function') {
        this.speechEngine.speak(country, { greetingOnly: true });
      }
    } catch {}
  }

  _flyToCountry(countryOrIso2, opts = {}) {
    const country = this._resolveCountry(countryOrIso2);
    if (!country || !this.globeEngine) return;
    const iso2 = getCountryIso2(country);
    const { lat, lon } = getCountryLatLon(country);
    try {
      if (typeof this.globeEngine.flyToCountry === 'function') {
        this.globeEngine.flyToCountry(iso2, opts);
      } else if (typeof this.globeEngine.flyTo === 'function') {
        this.globeEngine.flyTo(lat, lon, opts);
      }
    } catch {}
  }

  _clearGlobeQuestVisuals() {
    try { this.globeEngine?.setBorderHopPath?.([]); } catch {}
    try { this.globeEngine?.setConstellationArcs?.([]); } catch {}
    try { this.globeEngine?.clearExpeditionRoute?.(); } catch {}
    try { this.onExpeditionRoute?.([], -1); } catch {}
  }

  _syncExpeditionGlobeRoute(expedition, activeIdx) {
    if (!expedition) return;
    const routeStops = expedition.stops.map((s) => {
      const c = this.byIso2.get(s.iso2);
      return {
        iso2: s.iso2,
        name: c ? getCountryName(c) : s.iso2,
        placeLabel: s.placeLabel,
        chapterTitle: s.chapterTitle,
        highlightLandmark: s.highlightLandmark,
        lat: Number.isFinite(s.lat) ? s.lat : getCountryLatLon(c).lat,
        lon: Number.isFinite(s.lon) ? s.lon : getCountryLatLon(c).lon,
        accentColor: expedition.accentColor
      };
    });

    let handledByGlobe = false;
    try {
      if (typeof this.globeEngine?.setExpeditionRoute === 'function') {
        this.globeEngine.setExpeditionRoute(routeStops, activeIdx);
        handledByGlobe = true;
      }
    } catch {}
    try {
      this.onExpeditionRoute?.(routeStops, activeIdx);
    } catch {}
    if (!handledByGlobe) {
      // Graceful fallback when globeEngine does not yet implement setExpeditionRoute
      try {
        const upToActive = routeStops.slice(0, Math.max(1, activeIdx + 1)).map((s) => s.iso2);
        this.globeEngine?.setConstellationArcs?.(upToActive);
      } catch {}
    }
  }

  _markQuestCompleted(questKey) {
    if (!questKey) return;
    if (!this.state.completedQuests.includes(questKey)) {
      this.state.completedQuests.push(questKey);
      this._saveState();
      this._notifyPassportChange();
    }
  }

  // -------------------------------------------------------------------------
  // Modal Lifecycle: Passport & Quests Hub
  // -------------------------------------------------------------------------

  openPassport() {
    this.activeModal = 'passport';
    this.resetConfirmArmed = false;
    this._renderModal();
  }

  openQuests() {
    this.activeModal = 'quests';
    this.resetConfirmArmed = false;
    this._renderModal();
  }

  closeModal() {
    if (!this.activeModal && (!this.modalRootEl || !this.modalRootEl.innerHTML)) return;
    this.activeModal = null;
    this.resetConfirmArmed = false;
    if (this.modalRootEl) {
      this.modalRootEl.innerHTML = '';
    }
  }

  isModalOpen() {
    return this.activeModal !== null;
  }

  _handleKeyDown(ev) {
    if (ev.key === 'Escape' && this.isModalOpen()) {
      ev.preventDefault();
      this.closeModal();
    }
  }

  _renderModal() {
    if (!this.modalRootEl) return;
    if (!this.activeModal) {
      this.modalRootEl.innerHTML = '';
      return;
    }

    if (this.activeModal === 'passport') {
      this.modalRootEl.innerHTML = this._buildPassportModalHtml();
    } else if (this.activeModal === 'quests') {
      this.modalRootEl.innerHTML = this._buildQuestsModalHtml();
    }
  }

  _buildContinentRingSvg(item) {
    const r = 24;
    const circ = 2 * Math.PI * r;
    const frac = item.total > 0 ? Math.min(1, item.visited / item.total) : 0;
    const dashOffset = circ * (1 - frac);
    return `
      <svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle
          cx="32" cy="32" r="${r}"
          fill="none"
          stroke="${item.color}"
          stroke-width="5"
          stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(2)}"
          stroke-dashoffset="${dashOffset.toFixed(2)}"
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="31" fill="#f5f9fe" font-size="11.5" font-weight="700" text-anchor="middle">${item.visited}</text>
        <text x="32" y="42" fill="rgba(205,222,240,0.72)" font-size="8.5" font-weight="600" text-anchor="middle">/${item.total}</text>
      </svg>
    `;
  }

  _buildPassportModalHtml() {
    const rank = this.getRank();
    const contProgress = this.getContinentalProgress();
    const expeditions = this.getExpeditions();
    const earnedMedallionsCount = expeditions.filter((e) => e.medallionEarned).length;
    const dailyState = this.getDailyState();

    const prevMin = EXPLORER_RANKS.find(r => r.level === rank.level)?.min ?? 0;
    const pctToNext = rank.nextThreshold
      ? Math.max(0, Math.min(100, Math.round(((rank.points - prevMin) / (rank.nextThreshold - prevMin)) * 100)))
      : 100;
    const nextRankObj = EXPLORER_RANKS.find(r => r.level === rank.level + 1);
    const rankProgressText = nextRankObj
      ? `${Math.max(0, rank.nextThreshold - rank.points)} more stamps or quests to reach ${nextRankObj.name}`
      : 'Highest Explorer Honors Achieved';

    // Collect & sort stamped countries (most recently visited first)
    const stampedEntries = Object.entries(this.state.visited)
      .map(([iso2, info]) => ({ iso2, info, country: this.byIso2.get(iso2) }))
      .filter(e => Boolean(e.country))
      .sort((a, b) => {
        const ta = Date.parse(a.info.firstVisitedAt || 0) || 0;
        const tb = Date.parse(b.info.firstVisitedAt || 0) || 0;
        return tb - ta;
      });

    const filteredEntries = this.passportFilter === 'ALL'
      ? stampedEntries
      : stampedEntries.filter(e => normalizeContinent(e.country) === this.passportFilter);

    const freshIso2 =
      this._lastStampedIso2 && Date.now() - this._lastStampedAt < 15000
        ? this._lastStampedIso2
        : null;

    const ringsHtml = contProgress.map(item => {
      const meta = CONTINENT_META[item.continent];
      const active = this.passportFilter === item.continent ? 'is-active' : '';
      return `
        <button
          type="button"
          class="pq-ring-btn ${active}"
          data-pq-action="filter-continent"
          data-continent="${escapeHtml(item.continent)}"
          aria-pressed="${active ? 'true' : 'false'}"
          title="Filter stamps by ${escapeHtml(item.continent)} (${item.visited}/${item.total})"
        >
          ${this._buildContinentRingSvg(item)}
          <span class="pq-ring-label">${escapeHtml(meta.short)}</span>
        </button>
      `;
    }).join('');

    const medallionsShelfHtml = `
      <section class="pq-medallions-section" aria-label="Expedition Medallions">
        <div class="pq-section-head">
          <h3 style="font-size:0.88rem;">🏅 Expedition Medallions</h3>
          <span>${earnedMedallionsCount} / ${expeditions.length} Earned · Click any medallion to embark</span>
        </div>
        <div class="pq-medallions-grid">
          ${expeditions.map((exp) => `
            <button
              type="button"
              class="pq-medallion-tile ${exp.medallionEarned ? 'is-earned' : ''}"
              data-pq-action="start-expedition"
              data-expedition-id="${escapeHtml(exp.id)}"
              title="${escapeHtml(exp.medallionEarned ? `${exp.medallionName} (Earned) — Replay ${exp.title}` : `Complete ${exp.title} to earn ${exp.medallionName}`)}"
            >
              ${renderMedallionSvg(exp, exp.medallionEarned)}
              <span class="pq-medallion-name">${escapeHtml(exp.medallionName)}</span>
              <span class="pq-medallion-sub">${exp.medallionEarned ? '✓ Earned' : `${exp.stopCount} stops`}</span>
            </button>
          `).join('')}
        </div>
      </section>
    `;

    const filterPillsHtml = [
      `<button type="button" class="pq-pill-btn ${this.passportFilter === 'ALL' ? 'is-active' : ''}" data-pq-action="filter-continent" data-continent="ALL">All (${stampedEntries.length})</button>`,
      ...contProgress.map(item => {
        const active = this.passportFilter === item.continent ? 'is-active' : '';
        return `<button type="button" class="pq-pill-btn ${active}" data-pq-action="filter-continent" data-continent="${escapeHtml(item.continent)}">${escapeHtml(CONTINENT_META[item.continent].short)} (${item.visited})</button>`;
      })
    ].join('');

    const stampsHtml = filteredEntries.length > 0
      ? `<div class="stamp-grid">
          ${filteredEntries.map(({ iso2, info, country }) => `
            <button
              type="button"
              class="stamp-card ${freshIso2 === iso2 ? 'is-fresh-stamp' : ''}"
              data-pq-action="fly-stamp"
              data-iso2="${escapeHtml(iso2)}"
              title="Fly back to ${escapeHtml(getCountryName(country))}"
            >
              ${renderStampSvg(country, info)}
            </button>
          `).join('')}
        </div>`
      : `<div class="pq-empty-passport">
          <svg viewBox="0 0 184 100" width="160" height="86" aria-hidden="true" opacity="0.55">
            <circle cx="92" cy="50" r="38" fill="none" stroke="#e5b85b" stroke-width="1.6" stroke-dasharray="4 4"/>
            <text x="92" y="48" fill="#e5b85b" font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="2" text-anchor="middle">PASSPORT</text>
            <text x="92" y="62" fill="#e5b85b" font-family="system-ui, sans-serif" font-size="8" letter-spacing="1.4" text-anchor="middle">AWAITING STAMP</text>
          </svg>
          <div style="font-size:0.95rem;font-weight:600;color:#fff2ce;">
            ${this.passportFilter === 'ALL'
              ? 'Your World Passport is ready for its first ink stamp!'
              : `No stamps collected in ${escapeHtml(this.passportFilter)} yet.`}
          </div>
          <div style="font-size:0.83rem;color:rgba(213,227,243,0.78);max-width:420px;">
            Spin the 3D Earth and tap any nation to collect its regional vintage stamp, or embark on a curated Atlas Expedition.
          </div>
          <div class="pq-actions-row" style="justify-content:center;margin-top:4px;">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-expedition" data-expedition-id="silk_road">🧭 Start Silk Road Expedition</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">✨ Open Quests</button>
          </div>
        </div>`;

    const resetControls = this.resetConfirmArmed
      ? `
        <div class="pq-actions-row" style="align-items:center;">
          <span style="font-size:0.8rem;color:#ffb8b8;">Erase all passport stamps, medallions &amp; streaks?</span>
          <button type="button" class="pq-btn pq-btn-danger" data-pq-action="confirm-reset">Confirm Reset</button>
          <button type="button" class="pq-btn" data-pq-action="cancel-reset">Cancel</button>
        </div>
      `
      : `<button type="button" class="pq-btn" data-pq-action="arm-reset" style="opacity:0.78;">Reset Progress</button>`;

    return `
      <div class="atlas-modal-backdrop" data-pq-backdrop="true" role="dialog" aria-modal="true" aria-label="World Passport">
        <div class="atlas-modal">
          <div class="modal-header">
            <div class="pq-title-group">
              <h2>World Passport &amp; Stamp Book</h2>
              <p>Click any collected stamp to fly back to that nation · Best Mystery Streak: ${this.state.bestMysteryStreak}</p>
            </div>
            <button type="button" class="modal-close" data-pq-action="close-modal" aria-label="Close World Passport">✕</button>
          </div>
          <div class="pq-modal-body">
            <div class="pq-rank-card">
              <div class="pq-rank-left">
                <div class="pq-rank-crest" aria-label="Explorer Rank Level ${rank.level}">✦${rank.level}</div>
                <div>
                  <div class="pq-rank-name">${escapeHtml(rank.name)}</div>
                  <div class="pq-rank-sub">${escapeHtml(rankProgressText)}</div>
                  <div class="pq-progress-bar" aria-hidden="true">
                    <div class="pq-progress-fill" style="width:${pctToNext}%"></div>
                  </div>
                </div>
              </div>
              <div class="pq-rank-stats">
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${rank.visitedCount} / ${rank.totalCount}</div>
                  <div class="pq-stat-lbl">Nations</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${earnedMedallionsCount} / ${expeditions.length}</div>
                  <div class="pq-stat-lbl">Medallions</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">🔥 ${dailyState.currentStreak}</div>
                  <div class="pq-stat-lbl">Daily Streak</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${rank.completedCount}</div>
                  <div class="pq-stat-lbl">Quests</div>
                </div>
              </div>
            </div>

            <div class="continent-rings" aria-label="Continental Mastery Rings">
              ${ringsHtml}
            </div>

            ${medallionsShelfHtml}

            <div class="pq-filter-row" role="tablist" aria-label="Filter stamps by continent">
              ${filterPillsHtml}
            </div>

            ${stampsHtml}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">🧭 Quests &amp; Expeditions</button>
              ${resetControls}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _buildQuestsModalHtml() {
    const activeState = this.getActiveQuestState();
    const completedSet = new Set(this.state.completedQuests);
    const visitedSet = this.getVisitedSet();
    const dailyState = this.getDailyState();
    const expeditions = this.getExpeditions();
    const tab = this.questsTab || 'all';

    const activeBannerNotice = activeState
      ? `
        <div class="pq-rank-card" style="padding:12px 16px;">
          <div>
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:#5ce1e6;font-weight:700;">
              ${activeState.type === 'expedition' ? 'Active Atlas Expedition' : activeState.type === 'daily' ? 'Active Daily Challenge' : 'Active Discovery Quest'}
            </div>
            <div style="font-size:0.96rem;font-weight:700;color:#fff6df;margin-top:2px;">${escapeHtml(activeState.summary)}</div>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="close-modal">Resume on Globe</button>
            <button type="button" class="pq-btn pq-btn-danger" data-pq-action="${activeState.type === 'expedition' ? 'exit-expedition' : 'stop-quest'}">
              ${activeState.type === 'expedition' ? 'Exit Expedition' : 'End Quest'}
            </button>
          </div>
        </div>
      `
      : '';

    const tabsHtml = `
      <div class="pq-quests-tabs" role="tablist" aria-label="Quest and Expedition Categories">
        <button type="button" class="pq-pill-btn ${tab === 'all' ? 'is-active' : ''}" data-pq-action="quests-tab" data-tab="all">All Modes</button>
        <button type="button" class="pq-pill-btn ${tab === 'daily' ? 'is-active' : ''}" data-pq-action="quests-tab" data-tab="daily">🌍 Daily Challenge</button>
        <button type="button" class="pq-pill-btn ${tab === 'expeditions' ? 'is-active' : ''}" data-pq-action="quests-tab" data-tab="expeditions">🧭 Expeditions (${expeditions.length})</button>
        <button type="button" class="pq-pill-btn ${tab === 'classic' ? 'is-active' : ''}" data-pq-action="quests-tab" data-tab="classic">✨ Classic Quests</button>
      </div>
    `;

    // 1. Daily World Discovery Challenge Spotlight Card
    const dailyResult = dailyState.todayResult;
    const dailySpotlightHtml = `
      <section class="pq-quest-section" aria-label="Daily World Discovery Challenge">
        <div class="pq-section-head">
          <h3>🌍 Daily World Discovery Challenge</h3>
          <span>${escapeHtml(dailyState.date)} · ${dailyState.currentStreak > 0 ? `🔥 Streak: ${dailyState.currentStreak}` : 'Streak: 0'} (Best: ${dailyState.bestStreak})</span>
        </div>
        <div class="pq-daily-spotlight">
          <div class="pq-banner-top" style="flex-wrap:wrap;">
            <div style="flex:1;min-width:230px;">
              <div class="pq-card-title" style="font-size:1.02rem;color:#fff6df;">
                ${dailyState.completedToday
                  ? `✓ Today's Challenge Complete · ${dailyResult?.totalScore ?? 0}/300 ${(dailyResult?.emojis || []).join('')}`
                  : '3 Global Detective Rounds · Same World Seed Everywhere'}
              </div>
              <div class="pq-card-desc" style="margin-top:4px;">
                Deduce 3 iconic nations across different continents via <strong>Sound &amp; Music</strong>, <strong>Landmark &amp; Heritage</strong>, and <strong>Language &amp; Borders</strong> — build your Explorer Streak &amp; share spoiler-free results!
              </div>
            </div>
            <div class="pq-actions-row">
              ${dailyState.completedToday
                ? `
                  <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-daily">🏆 View Today's Score</button>
                  <button type="button" class="pq-btn" data-pq-action="replay-daily">↺ Practice Replay</button>
                `
                : `<button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-daily">🧭 Play Daily Challenge</button>`
              }
            </div>
          </div>
          <div class="pq-stops-row">
            <span class="pq-stop-chip ${dailyResult?.rounds?.[0] ? 'is-found' : ''}">Round 1: 🎵 Sound &amp; Music ${dailyResult?.emojis?.[0] || ''}</span>
            <span class="pq-stop-chip ${dailyResult?.rounds?.[1] ? 'is-found' : ''}">Round 2: 🏛️ Landmark &amp; Heritage ${dailyResult?.emojis?.[1] || ''}</span>
            <span class="pq-stop-chip ${dailyResult?.rounds?.[2] ? 'is-found' : ''}">Round 3: 🗣 Language &amp; Border ${dailyResult?.emojis?.[2] || ''}</span>
          </div>
        </div>
      </section>
    `;

    // 2. Curated Narrative "Atlas Expeditions" Gallery (6 Handcrafted Journeys)
    const expeditionsHtml = expeditions.map((exp) => {
      const stopChips = exp.stops.map((s) => {
        const c = this.byIso2.get(s.iso2);
        return `
          <span class="pq-stop-chip ${visitedSet.has(s.iso2) ? 'is-found' : ''}">
            ${this._renderFlagMarkup(s.iso2)}
            <span>${escapeHtml(c ? getCountryName(c) : s.iso2)}</span>
          </span>
        `;
      }).join('');
      return `
        <div class="pq-exp-card ${exp.medallionEarned ? 'is-complete' : ''}" style="--exp-accent:${escapeHtml(exp.accentColor)};">
          <div>
            <div class="pq-exp-head">
              <div style="flex:0 0 auto;">${renderMedallionSvg(exp, exp.medallionEarned)}</div>
              <div style="flex:1;min-width:0;">
                <div class="pq-banner-top" style="margin-bottom:3px;gap:6px;">
                  <span class="pq-card-title">${escapeHtml(exp.title)}</span>
                  <span class="pq-banner-badge">${exp.medallionEarned ? '🏅 Earned' : escapeHtml(exp.themeTag)}</span>
                </div>
                <div class="pq-card-desc">${escapeHtml(exp.subtitle)}</div>
              </div>
            </div>
            <div class="pq-stops-row" style="margin-top:9px;">${stopChips}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;margin-top:4px;">
            <span style="font-size:0.75rem;color:rgba(205,222,240,0.72);">${escapeHtml(exp.durationLabel)} · 🏅 ${escapeHtml(exp.medallionName)}</span>
            <button type="button" class="pq-btn ${exp.medallionEarned ? 'pq-btn-teal' : 'pq-btn-primary'}" data-pq-action="start-expedition" data-expedition-id="${escapeHtml(exp.id)}">
              ${exp.active ? '▶ Continue' : exp.medallionEarned ? 'Replay Voyage' : 'Embark →'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    const expeditionsSectionHtml = `
      <section class="pq-quest-section" aria-label="Curated Atlas Expeditions">
        <div class="pq-section-head">
          <h3>🧭 Curated Atlas Expeditions</h3>
          <span>6 multi-stop narrative journeys across the 3D globe · Collect all 6 Medallions</span>
        </div>
        <div class="pq-quest-grid">
          ${expeditionsHtml}
        </div>
      </section>
    `;

    // 3. Classic Quests (Mystery, Border-Hop, Ethnomusicology Trails)
    const routesHtml = this.verifiedBorderRoutes.slice(0, 15).map((route, idx) => {
      const startCountry = this.byIso2.get(route.start);
      const endCountry = this.byIso2.get(route.end);
      const isDone = completedSet.has(`borderhop:${route.id}`);
      return `
        <div class="quest-card ${isDone ? 'is-complete' : ''}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${escapeHtml(getCountryName(startCountry))} → ${escapeHtml(getCountryName(endCountry))}</span>
              <span class="pq-banner-badge">${isDone ? '✓ ' : ''}${route.parHops} hops</span>
            </div>
            <div class="pq-card-desc">${escapeHtml(route.subtitle)}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${this._renderFlagMarkup(route.start)}
              <span style="opacity:0.6;font-size:0.8rem;">⇢</span>
              ${this._renderFlagMarkup(route.end)}
            </span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-borderhop" data-route-idx="${idx}">
              ${isDone ? 'Replay Route' : 'Start Journey'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    const trailsHtml = this.verifiedTrails.map(trail => {
      const isDone = completedSet.has(`trail:${trail.id}`);
      const stopsHtml = trail.stops.map(code => {
        const c = this.byIso2.get(code);
        const visited = visitedSet.has(code);
        return `
          <span class="pq-stop-chip ${visited ? 'is-found' : ''}">
            ${this._renderFlagMarkup(code)}
            <span>${escapeHtml(c ? getCountryName(c) : code)}</span>
          </span>
        `;
      }).join('');
      return `
        <div class="quest-card ${isDone ? 'is-complete' : ''}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${escapeHtml(trail.title)}</span>
              <span class="pq-banner-badge">${isDone ? '✓ Complete' : `${trail.stops.length} stops`}</span>
            </div>
            <div class="pq-card-desc" style="margin-bottom:8px;">${escapeHtml(trail.description)}</div>
            <div class="pq-stops-row">${stopsHtml}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;margin-top:4px;">
            <span style="font-size:0.75rem;color:rgba(205,222,240,0.68);">${escapeHtml(trail.regionTag)}</span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-trail" data-trail-id="${escapeHtml(trail.id)}">
              ${isDone ? 'Replay Trail' : 'Begin Trail'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    const classicSectionHtml = `
      <section class="pq-quest-section">
        <div class="pq-section-head">
          <h3>🔊 Audio &amp; Flag Mystery</h3>
          <span>Streak: ${this.state.mysteryStreak} · Best: ${this.state.bestMysteryStreak}</span>
        </div>
        <div class="quest-card" style="background:linear-gradient(135deg, rgba(229,184,91,0.12), rgba(20,122,156,0.12));border-color:rgba(229,184,91,0.34);">
          <div class="pq-banner-top" style="flex-wrap:wrap;">
            <div style="flex:1;min-width:220px;">
              <div class="pq-card-title">Listen, Spin &amp; Deduce!</div>
              <div class="pq-card-desc" style="margin-top:4px;">
                A mystery country's traditional music plays across the globe. Spin the Earth and click your guess — every miss reveals exact distance, compass bearing, native greetings, wildlife, and its flag crest!
              </div>
            </div>
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-mystery">
              🎵 Launch Mystery
            </button>
          </div>
        </div>
      </section>

      <section class="pq-quest-section">
        <div class="pq-section-head">
          <div>
            <h3>🧭 Border-Hop Overland Journeys</h3>
            <span>${Math.min(15, this.verifiedBorderRoutes.length)} curated overland routes (3–6 hops) — click countries sharing a real land border</span>
          </div>
          <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-random-borderhop">
            🎲 Random Overland Journey
          </button>
        </div>
        <div class="pq-quest-grid">
          ${routesHtml}
        </div>
      </section>

      <section class="pq-quest-section">
        <div class="pq-section-head">
          <h3>✨ Ethnomusicology &amp; Wonder Trails</h3>
          <span>Visit all cultural stops in any order to light up glowing globe constellations</span>
        </div>
        <div class="pq-quest-grid">
          ${trailsHtml}
        </div>
      </section>
    `;

    return `
      <div class="atlas-modal-backdrop" data-pq-backdrop="true" role="dialog" aria-modal="true" aria-label="Discovery Quests and Expeditions">
        <div class="atlas-modal">
          <div class="modal-header">
            <div class="pq-title-group">
              <h2>Atlas Expeditions &amp; Discovery Quests</h2>
              <p>Embark on curated multi-stop voyages, play today's Daily World Challenge, or explore open-world quests</p>
            </div>
            <button type="button" class="modal-close" data-pq-action="close-modal" aria-label="Close Quests">✕</button>
          </div>
          <div class="pq-modal-body">
            ${activeBannerNotice}
            ${tabsHtml}
            ${tab === 'all' || tab === 'daily' ? dailySpotlightHtml : ''}
            ${tab === 'all' || tab === 'expeditions' ? expeditionsSectionHtml : ''}
            ${tab === 'all' || tab === 'classic' ? classicSectionHtml : ''}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn" data-pq-action="switch-passport">🛂 World Passport</button>
              <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">⛵ Launch Grand Voyage Tour</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _handleModalClick(ev) {
    if (ev.target && ev.target.dataset && ev.target.dataset.pqBackdrop === 'true') {
      this.closeModal();
      return;
    }
    const btn = ev.target?.closest?.('[data-pq-action]');
    if (!btn) return;

    const action = btn.dataset.pqAction;
    if (action === 'close-modal') {
      this.closeModal();
    } else if (action === 'filter-continent') {
      const cont = btn.dataset.continent || 'ALL';
      this.passportFilter = this.passportFilter === cont && cont !== 'ALL' ? 'ALL' : cont;
      this._renderModal();
    } else if (action === 'quests-tab') {
      this.questsTab = btn.dataset.tab || 'all';
      this._renderModal();
    } else if (action === 'fly-stamp') {
      const iso2 = btn.dataset.iso2;
      this.closeModal();
      if (iso2) {
        if (this.onSelectCountry) {
          this.onSelectCountry(iso2, { fly: true, openDossier: true, source: 'passport' });
        } else {
          this._flyToCountry(iso2);
        }
      }
    } else if (action === 'arm-reset') {
      this.resetConfirmArmed = true;
      this._renderModal();
    } else if (action === 'cancel-reset') {
      this.resetConfirmArmed = false;
      this._renderModal();
    } else if (action === 'confirm-reset') {
      this._resetProgress();
    } else if (action === 'switch-quests') {
      this.openQuests();
    } else if (action === 'switch-passport') {
      this.openPassport();
    } else if (action === 'start-expedition') {
      this.startExpedition(btn.dataset.expeditionId);
    } else if (action === 'exit-expedition') {
      this.exitExpedition();
      this._renderModal();
    } else if (action === 'start-daily') {
      this.startDailyChallenge();
    } else if (action === 'replay-daily') {
      this.startDailyChallenge(undefined, { replay: true });
    } else if (action === 'start-mystery') {
      this.startMysteryQuest();
    } else if (action === 'start-borderhop') {
      const idx = Number(btn.dataset.routeIdx);
      this.startBorderHopQuest(Number.isFinite(idx) ? idx : 0);
    } else if (action === 'start-random-borderhop') {
      this.startRandomBorderHopQuest();
    } else if (action === 'start-trail') {
      this.startTrailQuest(btn.dataset.trailId);
    } else if (action === 'stop-quest') {
      this.stopQuest();
      this._renderModal();
    } else if (action === 'launch-tour') {
      this.closeModal();
      this.startTour();
    }
  }

  _resetProgress() {
    this.state = {
      ...this._defaultState(),
      depthTier: this.state.depthTier
    };
    this.passportFilter = 'ALL';
    this.resetConfirmArmed = false;
    this._borderHopDeck = [];
    this._trailDeck = [];
    this._lastStampedIso2 = null;
    this._lastStampedAt = 0;
    this._saveState();
    this._notifyPassportChange();
    this.onToast?.('World Passport Reset', 'All stamps, medallions, and streaks cleared.');
    if (this.activeModal === 'passport') {
      this._renderModal();
    }
  }

  // -------------------------------------------------------------------------
  // Curated Narrative "Atlas Expeditions" Engine (Issue #11)
  // -------------------------------------------------------------------------

  getExpeditions() {
    const completedMap = this.state.completedExpeditions || {};
    const activeId = this.activeExpedition?.expedition?.id || null;
    const activeIdx = this.activeExpedition ? this.activeExpedition.activeIndex : -1;

    return ATLAS_EXPEDITIONS.map((exp) => {
      const rec = completedMap[exp.id] || null;
      const completed = Boolean(rec);
      return {
        ...exp,
        completed,
        medallionEarned: completed,
        completedAt: rec?.completedAt || null,
        active: activeId === exp.id,
        activeStopIndex: activeId === exp.id ? activeIdx : -1
      };
    });
  }

  getActiveExpeditionState() {
    if (!this.activeExpedition) return null;
    const { expedition, activeIndex, visitedIndices, completedJustNow } = this.activeExpedition;
    const stop = expedition.stops[activeIndex] || null;
    const completed = Boolean(this.state.completedExpeditions?.[expedition.id]);
    return {
      id: expedition.id,
      title: expedition.title,
      medallionName: expedition.medallionName,
      activeIndex,
      totalStops: expedition.stops.length,
      visitedCount: visitedIndices.size,
      stop,
      completed,
      medallionEarned: completed,
      completedJustNow: Boolean(completedJustNow)
    };
  }

  startExpedition(expeditionId) {
    const expedition = getExpeditionById(expeditionId) || ATLAS_EXPEDITIONS[0];
    if (!expedition || !expedition.stops.length) return null;

    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeQuest) {
      this.activeQuest = null;
      this._stopAudio();
    }
    this._clearGlobeQuestVisuals();

    this.activeExpedition = {
      expedition,
      activeIndex: 0,
      visitedIndices: new Set([0]),
      completedJustNow: false
    };

    this._visitExpeditionStop(0);
    return this.getActiveExpeditionState();
  }

  advanceExpedition() {
    return this.advanceExpeditionStop();
  }

  advanceExpeditionStop() {
    if (!this.activeExpedition) return null;
    const { expedition, activeIndex } = this.activeExpedition;
    if (activeIndex < expedition.stops.length - 1) {
      this._visitExpeditionStop(activeIndex + 1);
    } else {
      this._awardExpeditionMedallion(expedition);
      this._renderBanner();
    }
    return this.getActiveExpeditionState();
  }

  prevExpeditionStop() {
    if (!this.activeExpedition) return null;
    const prevIdx = Math.max(0, this.activeExpedition.activeIndex - 1);
    if (prevIdx !== this.activeExpedition.activeIndex) {
      this._visitExpeditionStop(prevIdx);
    }
    return this.getActiveExpeditionState();
  }

  goToExpeditionStop(index) {
    if (!this.activeExpedition) return null;
    const total = this.activeExpedition.expedition.stops.length;
    const clamped = Math.max(0, Math.min(total - 1, Math.floor(Number(index) || 0)));
    this._visitExpeditionStop(clamped);
    return this.getActiveExpeditionState();
  }

  exitExpedition({ silent = false } = {}) {
    if (!this.activeExpedition) return;
    this.activeExpedition = null;
    this._stopAudio();
    this._clearGlobeQuestVisuals();
    try { this.onClearSelection?.(); } catch {}
    if (!silent) {
      this._renderBanner();
    }
  }

  _visitExpeditionStop(index) {
    if (!this.activeExpedition) return;
    const { expedition } = this.activeExpedition;
    const total = expedition.stops.length;
    const idx = Math.max(0, Math.min(total - 1, index));
    this.activeExpedition.activeIndex = idx;
    this.activeExpedition.visitedIndices.add(idx);

    const stop = expedition.stops[idx];
    const country = this.byIso2.get(stop.iso2);

    // Illuminate golden geodesic route arcs on the 3D globe
    this._syncExpeditionGlobeRoute(expedition, idx);

    // Stamp stop into the Passport automatically
    if (country) {
      this.recordVisit(country);
    }

    // Fly smoothly to destination without forcing full dossier over the Chapter Card
    if (this.onSelectCountry) {
      this.onSelectCountry(stop.iso2, {
        openDossier: false,
        fly: true,
        recordStamp: false,
        silent: true,
        source: 'expedition'
      });
    } else if (country) {
      this._flyToCountry(country);
    }

    // Tasteful regional melody preview
    this._stopAudio();
    if (country) {
      this._playMelody(country);
    }

    // Reaching the final stop illuminates the full constellation & awards the collectible Medallion!
    if (idx === total - 1 || this.activeExpedition.visitedIndices.size >= total) {
      this._awardExpeditionMedallion(expedition);
    }

    this._renderBanner();
  }

  _awardExpeditionMedallion(expedition) {
    if (!expedition) return;
    if (!this.state.completedExpeditions) this.state.completedExpeditions = {};
    const alreadyEarned = Boolean(this.state.completedExpeditions[expedition.id]);
    if (!alreadyEarned) {
      this.state.completedExpeditions[expedition.id] = {
        completedAt: new Date().toISOString(),
        medallionName: expedition.medallionName
      };
      if (this.activeExpedition && this.activeExpedition.expedition.id === expedition.id) {
        this.activeExpedition.completedJustNow = true;
      }
      this._saveState();
      this._markQuestCompleted(`expedition:${expedition.id}`);
      this._playQuestSuccess();
      this.onToast?.(
        `Medallion Earned: ${expedition.medallionName}!`,
        `Completed "${expedition.title}" — displayed in your World Passport.`
      );
    }
  }

  // -------------------------------------------------------------------------
  // Daily World Discovery Challenge Engine (Issue #12)
  // -------------------------------------------------------------------------

  getDailyChallengeForDate(dateStr = getTodayDateKey()) {
    const dateKey = String(dateStr || getTodayDateKey()).trim();
    const seed = getDailyChallengeSeed(dateKey);
    const rng = mulberry32(seed);

    // Build deterministic pool of iconic nations with rich audio, landmarks, and greetings
    const pool = ICONIC_MYSTERY_POOL
      .map((code) => this.byIso2.get(code))
      .filter((c) => Boolean(c && c.greeting && (c.landmarks?.length || c.wonder?.landmark)));
    const sourcePool = pool.length >= 3 ? pool : this.countries;

    // Deterministic Fisher-Yates shuffle using Mulberry32
    const shuffled = [...sourcePool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Select 3 distinct nations from 3 distinct continents
    const chosen = [];
    const usedIso = new Set();
    const usedContinents = new Set();
    for (const c of shuffled) {
      const iso = getCountryIso2(c);
      const cont = normalizeContinent(c);
      if (!iso || usedIso.has(iso) || usedContinents.has(cont)) continue;
      chosen.push(c);
      usedIso.add(iso);
      usedContinents.add(cont);
      if (chosen.length >= 3) break;
    }
    if (chosen.length < 3) {
      for (const c of shuffled) {
        const iso = getCountryIso2(c);
        if (!iso || usedIso.has(iso)) continue;
        chosen.push(c);
        usedIso.add(iso);
        if (chosen.length >= 3) break;
      }
    }

    const roundSpecs = [
      { mode: 'music', title: 'Sound & Music Clue', icon: '🎵' },
      { mode: 'landmark', title: 'Landmark & Heritage Clue', icon: '🏛️' },
      { mode: 'language', title: 'Language & Border Clue', icon: '🗣' }
    ];

    const rounds = chosen.slice(0, 3).map((target, idx) => {
      const spec = roundSpecs[idx];
      const musicClue = extractDailyMusicClue(target);
      const landmarkClue = extractLandmarkHeritageClue(target);
      const langBorder = extractLanguageBorderClue(target);
      const natureClue = extractNatureCultureClue(target);

      let primaryClue = '';
      let extraPrimary = '';
      let backupClues = [];
      if (spec.mode === 'music') {
        primaryClue = musicClue;
        backupClues = [
          { icon: '🌍', label: natureClue },
          { icon: '💬', label: langBorder.greeting },
          { icon: '🏳', label: 'flag' }
        ];
      } else if (spec.mode === 'landmark') {
        primaryClue = landmarkClue;
        backupClues = [
          { icon: '🌍', label: natureClue },
          { icon: '🎵', label: musicClue },
          { icon: '🏳', label: 'flag' }
        ];
      } else {
        primaryClue = langBorder.greeting;
        extraPrimary = `${langBorder.languageFamily} · ${langBorder.borderHint}`;
        backupClues = [
          { icon: '🌍', label: natureClue },
          { icon: '🏛️', label: landmarkClue },
          { icon: '🎵', label: musicClue }
        ];
      }

      return {
        index: idx,
        mode: spec.mode,
        title: spec.title,
        icon: spec.icon,
        target,
        targetIso2: getCountryIso2(target),
        primaryClue,
        extraPrimary,
        backupClues
      };
    });

    return {
      date: dateKey,
      seed,
      maxScore: 300,
      rounds
    };
  }

  getDailyState(dateStr = getTodayDateKey()) {
    const dateKey = String(dateStr || getTodayDateKey()).trim();
    const daily = this.state.daily || this._defaultState().daily;
    const prevKey = getPreviousDateKey(dateKey);
    const todayResult = daily.history?.[dateKey] || null;
    const completedToday = Boolean(todayResult) || (daily.completedDates || []).includes(dateKey);
    const todayAllRevealed = Boolean(todayResult && Number(todayResult.totalScore || 0) <= 0);
    const streakAlive =
      !todayAllRevealed &&
      (daily.lastCompletedDate === dateKey || daily.lastCompletedDate === prevKey);
    const currentStreak = streakAlive ? Math.max(0, Number(daily.currentStreak) || 0) : 0;
    const bestStreak = Math.max(currentStreak, Number(daily.bestStreak) || 0);

    return {
      date: dateKey,
      completedToday,
      todayResult,
      currentStreak,
      bestStreak,
      dailyStreak: currentStreak,
      bestDailyStreak: bestStreak,
      lastCompletedDate: daily.lastCompletedDate || null,
      completedDates: [...(daily.completedDates || [])],
      inProgress: Boolean(this.activeQuest?.type === 'daily' && !this.activeQuest.finished)
    };
  }

  startDailyChallenge(dateStr = getTodayDateKey(), { replay = false } = {}) {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    this._clearGlobeQuestVisuals();
    try { this.onClearSelection?.(); } catch {}

    const dateKey = String(dateStr || getTodayDateKey()).trim();
    const dailyState = this.getDailyState(dateKey);
    const challenge = this.getDailyChallengeForDate(dateKey);
    if (!challenge.rounds.length) return null;

    this._dailyCopyConfirmed = false;

    // If already completed today and not an explicit practice replay, open today's summary card directly
    if (dailyState.completedToday && dailyState.todayResult && !replay) {
      const saved = dailyState.todayResult;
      this.activeQuest = {
        type: 'daily',
        date: dateKey,
        isReplay: false,
        challenge,
        roundIndex: challenge.rounds.length - 1,
        roundResults: saved.rounds || [],
        guesses: [],
        clueLevel: 0,
        roundSolved: true,
        roundRevealed: false,
        finished: true,
        totalScore: saved.totalScore ?? 0,
        emojis: saved.emojis || [],
        feedback: `Today's Daily World Challenge (${dateKey}) is already complete!`
      };
      this._renderBanner();
      return this.getActiveQuestState();
    }

    this.activeQuest = {
      type: 'daily',
      date: dateKey,
      isReplay: Boolean(replay && dailyState.completedToday),
      challenge,
      roundIndex: 0,
      roundResults: [],
      guesses: [],
      clueLevel: 0,
      roundSolved: false,
      roundRevealed: false,
      finished: false,
      totalScore: 0,
      emojis: [],
      feedback: 'Round 1/3 — Listen to the traditional music and click your guess on the 3D globe!'
    };

    // Auto-play Round 1 regional music sample
    this._playMelody(challenge.rounds[0].target);
    this._renderBanner();
    return this.getActiveQuestState();
  }

  _handleDailyClick(clicked) {
    const q = this.activeQuest;
    if (!q || q.type !== 'daily') return { consumed: false };
    if (q.finished || q.roundSolved || q.roundRevealed) return { consumed: false };

    const round = q.challenge.rounds[q.roundIndex];
    if (!round) return { consumed: false };

    const clickedIso2 = getCountryIso2(clicked);
    const target = round.target;
    const attemptNum = q.guesses.length + 1;

    if (clickedIso2 === round.targetIso2) {
      const scored = scoreDailyRound(attemptNum, false);
      q.roundSolved = true;
      q.roundResults.push({
        roundIndex: q.roundIndex,
        mode: round.mode,
        iso2: round.targetIso2,
        name: getCountryName(target),
        tries: attemptNum,
        solved: true,
        revealed: false,
        score: scored.score,
        emoji: scored.emoji
      });
      q.feedback = `${scored.emoji} Correct! ${getCountryName(target)} found in ${attemptNum} ${attemptNum === 1 ? 'try' : 'tries'} (+${scored.score} pts)!`;

      this._playQuestSuccess();
      this.recordVisit(target);
      if (this.onSelectCountry) {
        this.onSelectCountry(round.targetIso2, { openDossier: false, fly: true, recordStamp: false, source: 'quest-win' });
      } else {
        this._flyToCountry(target);
      }

      if (q.roundIndex >= q.challenge.rounds.length - 1) {
        this._finishDailyChallenge();
      } else {
        this._renderBanner();
      }
      return { consumed: true };
    }

    // Wrong guess: compute distance + compass bearing and unlock next progressive hint
    const p1 = getCountryLatLon(clicked);
    const p2 = getCountryLatLon(target);
    const distKm = Math.round(haversineKm(p1.lat, p1.lon, p2.lat, p2.lon));
    const dir = compassBearing8(p1.lat, p1.lon, p2.lat, p2.lon);

    q.guesses.push({
      iso2: clickedIso2,
      name: getCountryName(clicked),
      distKm,
      dir
    });
    q.clueLevel = Math.min(round.backupClues.length, q.clueLevel + 1);

    // After 5 misses, reveal cleanly as 🟧 (0 pts)
    if (q.guesses.length >= 5) {
      this._revealDailyRound(`Out of tries — it was ${getCountryName(target)} (${getCountryCapital(target) || normalizeContinent(target)}).`);
      return { consumed: true };
    }

    const left = 5 - q.guesses.length;
    q.feedback = `Not ${getCountryName(clicked)} — ${distKm.toLocaleString()} km ${dir.name} (${dir.arrow}) · ${left} ${left === 1 ? 'try' : 'tries'} left`;
    this._playQuestHint();
    this._renderBanner();
    return { consumed: true };
  }

  _revealDailyRound(customMessage = null) {
    const q = this.activeQuest;
    if (!q || q.type !== 'daily' || q.finished || q.roundSolved || q.roundRevealed) return;
    const round = q.challenge.rounds[q.roundIndex];
    if (!round) return;

    const target = round.target;
    const scored = scoreDailyRound(q.guesses.length + 1, true);
    q.roundRevealed = true;
    q.roundResults.push({
      roundIndex: q.roundIndex,
      mode: round.mode,
      iso2: round.targetIso2,
      name: getCountryName(target),
      tries: q.guesses.length,
      solved: false,
      revealed: true,
      score: scored.score,
      emoji: scored.emoji
    });
    q.feedback =
      customMessage ||
      `${scored.emoji} Revealed: ${getCountryName(target)} (${getCountryCapital(target) || normalizeContinent(target)}) — revealed answers don't stamp your Passport.`;

    // NEVER stamp the Passport or inflate Explorer Rank on a Reveal!
    if (this.onSelectCountry) {
      this.onSelectCountry(round.targetIso2, {
        openDossier: false,
        fly: true,
        recordStamp: false,
        recordVisit: false,
        isReveal: true,
        source: 'quest-reveal'
      });
    } else {
      this._flyToCountry(target);
    }

    if (q.roundIndex >= q.challenge.rounds.length - 1) {
      this._finishDailyChallenge();
    } else {
      this._renderBanner();
    }
  }

  _advanceDailyRound() {
    const q = this.activeQuest;
    if (!q || q.type !== 'daily' || q.finished) return;
    if (q.roundIndex >= q.challenge.rounds.length - 1) {
      this._finishDailyChallenge();
      return;
    }

    q.roundIndex += 1;
    q.guesses = [];
    q.clueLevel = 0;
    q.roundSolved = false;
    q.roundRevealed = false;
    this._stopAudio();

    const nextRound = q.challenge.rounds[q.roundIndex];
    if (nextRound.mode === 'music') {
      q.feedback = `Round ${q.roundIndex + 1}/3 — Sound & Music Clue! Click your guess on the globe.`;
      this._playMelody(nextRound.target);
    } else if (nextRound.mode === 'landmark') {
      q.feedback = `Round ${q.roundIndex + 1}/3 — Landmark & Heritage Clue! Find this nation on the globe.`;
    } else {
      q.feedback = `Round ${q.roundIndex + 1}/3 — Language & Border Clue! Listen or deduce from the banner & borders.`;
    }
    this._renderBanner();
  }

  _finishDailyChallenge() {
    const q = this.activeQuest;
    if (!q || q.type !== 'daily') return;
    q.finished = true;
    q.totalScore = q.roundResults.reduce((acc, r) => acc + (Number(r.score) || 0), 0);
    q.emojis = q.roundResults.map((r) => r.emoji || '🟧');
    const solvedCount = q.roundResults.filter(
      (r) => !r.revealed && (r.solved === true || Number(r.score) > 0)
    ).length;
    const earnedStreak = solvedCount >= 1 && q.totalScore > 0;

    if (!this.state.daily) {
      this.state.daily = this._defaultState().daily;
    }

    const alreadyRecorded = (this.state.daily.completedDates || []).includes(q.date);
    if (!alreadyRecorded && !q.isReplay) {
      if (!Array.isArray(this.state.daily.completedDates)) this.state.daily.completedDates = [];
      this.state.daily.completedDates.push(q.date);
      if (!this.state.daily.history) this.state.daily.history = {};
      this.state.daily.history[q.date] = {
        date: q.date,
        totalScore: q.totalScore,
        maxScore: 300,
        solvedCount,
        allRevealed: !earnedStreak,
        emojis: [...q.emojis],
        rounds: q.roundResults.map((r) => ({ ...r })),
        completedAt: new Date().toISOString()
      };

      if (earnedStreak) {
        const prevKey = getPreviousDateKey(q.date);
        const nextStreak =
          this.state.daily.lastCompletedDate === prevKey
            ? (Number(this.state.daily.currentStreak) || 0) + 1
            : 1;
        this.state.daily.currentStreak = nextStreak;
        this.state.daily.bestStreak = Math.max(Number(this.state.daily.bestStreak) || 0, nextStreak);
        this.state.daily.lastCompletedDate = q.date;
        this._saveState();
        this._markQuestCompleted(`daily:${q.date}`);
        this.onToast?.(
          `Daily Challenge Complete: ${q.totalScore}/300`,
          `${q.emojis.join('')} · 🔥 Explorer Streak: ${nextStreak} ${nextStreak === 1 ? 'day' : 'days'}!`
        );
      } else {
        // 0/300 (all rounds revealed): NEVER grant a streak or bump Explorer Rank!
        this.state.daily.currentStreak = 0;
        if (this.state.daily.lastCompletedDate === q.date) {
          this.state.daily.lastCompletedDate = null;
        }
        this._saveState();
        this.onToast?.(
          'Daily Challenge Complete: 0/300',
          'All rounds revealed. Solve at least 1 round tomorrow to start a streak!'
        );
      }
    }

    this._renderBanner();
  }

  _formatDailyShareText(q = this.activeQuest) {
    if (!q || q.type !== 'daily') return '';
    const dailyState = this.getDailyState(q.date);
    const grid = (q.emojis || []).join('');
    const solvedCount = (q.roundResults || []).filter(
      (r) => !r.revealed && (r.solved === true || Number(r.score) > 0)
    ).length;
    const streakSuffix =
      solvedCount >= 1 && Number(q.totalScore) > 0 && dailyState.currentStreak > 0
        ? ` · 🔥 ${dailyState.currentStreak}d`
        : '';
    return `Living World Atlas · ${q.date} · ${grid} · ${q.totalScore}/300${streakSuffix}`;
  }

  async _copyDailyShareResult() {
    const text = this._formatDailyShareText();
    if (!text) return;
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {}
    if (!copied && typeof document !== 'undefined') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'true');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {}
    }
    this._dailyCopyConfirmed = true;
    this.onToast?.('Daily Result Copied!', text);
    this._renderBanner();
  }

  // -------------------------------------------------------------------------
  // Quest Mode A: Audio & Flag Mystery
  // -------------------------------------------------------------------------

  startMysteryQuest() {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    this._clearGlobeQuestVisuals();
    try { this.onClearSelection?.(); } catch {}

    const pool = ICONIC_MYSTERY_POOL
      .map(code => this.byIso2.get(code))
      .filter(Boolean);
    const candidates = pool.length > 0 ? pool : this.countries;
    if (!candidates.length) return;

    const filtered = candidates.length > 1
      ? candidates.filter(c => getCountryIso2(c) !== this.lastMysteryIso2)
      : candidates;
    const target = filtered[Math.floor(Math.random() * filtered.length)] || candidates[0];
    const targetIso2 = getCountryIso2(target);
    this.lastMysteryIso2 = targetIso2;

    this.activeQuest = {
      type: 'mystery',
      target,
      targetIso2,
      clueLevel: 1, // 1: Music, 2: Greeting, 3: Continent+Animal/Dish, 4: Flag
      guesses: [],
      feedback: null,
      solved: false,
      revealed: false
    };

    this._playMelody(target);
    this._renderBanner();
  }

  _handleMysteryClick(clicked) {
    const q = this.activeQuest;
    if (!q || q.type !== 'mystery') return { consumed: false };
    if (q.solved || q.revealed) return { consumed: false };

    const clickedIso2 = getCountryIso2(clicked);
    const target = q.target;

    if (clickedIso2 === q.targetIso2) {
      q.solved = true;
      q.clueLevel = 4;
      q.feedback = `Brilliant! You found ${getCountryName(target)} (${getCountryCapital(target) || normalizeContinent(target)}) in ${q.guesses.length + 1} ${q.guesses.length === 0 ? 'try' : 'tries'}!`;

      this.state.mysteryStreak += 1;
      if (this.state.mysteryStreak > this.state.bestMysteryStreak) {
        this.state.bestMysteryStreak = this.state.mysteryStreak;
      }
      this._saveState();
      this._markQuestCompleted(`mystery:${q.targetIso2}`);
      this._playQuestSuccess();
      this.recordVisit(target);

      // Highlight & fly smoothly to the discovered nation without blocking the celebration banner
      if (this.onSelectCountry) {
        this.onSelectCountry(q.targetIso2, { openDossier: false, fly: true, recordStamp: false, source: 'quest-win' });
      } else {
        this._flyToCountry(target);
      }

      this._renderBanner();
      return { consumed: true };
    }

    // Wrong guess: compute exact Haversine distance & 8-way compass direction
    const p1 = getCountryLatLon(clicked);
    const p2 = getCountryLatLon(target);
    const distKm = Math.round(haversineKm(p1.lat, p1.lon, p2.lat, p2.lon));
    const dir = compassBearing8(p1.lat, p1.lon, p2.lat, p2.lon);

    q.guesses.push({
      iso2: clickedIso2,
      name: getCountryName(clicked),
      distKm,
      dir
    });
    q.clueLevel = Math.min(4, q.clueLevel + 1);
    q.feedback = `Not ${getCountryName(clicked)} — try ${distKm.toLocaleString()} km ${dir.name}! (${dir.arrow})`;

    this._playQuestHint();
    this._renderBanner();
    return { consumed: true };
  }

  // -------------------------------------------------------------------------
  // Quest Mode B: Border-Hop Overland Journey
  // -------------------------------------------------------------------------

  _shuffleList(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  startBorderHopQuest(routeIdx) {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    this._clearGlobeQuestVisuals();

    const totalRoutes = this.verifiedBorderRoutes.length;
    if (!totalRoutes) {
      this.onToast?.('Overland Routes Unavailable', 'Border data is not loaded yet.');
      return;
    }

    const parsedIdx = routeIdx != null && routeIdx !== '' ? Number(routeIdx) : NaN;
    const hasExplicitIdx =
      Number.isInteger(parsedIdx) && parsedIdx >= 0 && parsedIdx < totalRoutes;

    let idx;
    if (hasExplicitIdx) {
      idx = parsedIdx;
      const deckPos = this._borderHopDeck.indexOf(idx);
      if (deckPos >= 0) this._borderHopDeck.splice(deckPos, 1);
    } else {
      // Non-repeating shuffled deck across unplayed/all overland routes so repeated
      // startQuest('borderhop') calls always deal fresh, distinct journeys!
      this._borderHopDeck = this._borderHopDeck.filter(
        (i) => Number.isInteger(i) && i >= 0 && i < totalRoutes
      );
      if (this._borderHopDeck.length === 0) {
        const allIndices = this.verifiedBorderRoutes.map((_, i) => i);
        const uncompleted = allIndices.filter(
          (i) => !this.state.completedQuests.includes(`borderhop:${this.verifiedBorderRoutes[i].id}`)
        );
        const pool =
          uncompleted.length >= 2 ||
          (uncompleted.length === 1 && uncompleted[0] !== this._lastBorderHopIndex)
            ? uncompleted
            : allIndices;
        const deck = this._shuffleList(pool);
        if (deck.length > 1 && deck[0] === this._lastBorderHopIndex) {
          const swapIdx = 1 + Math.floor(Math.random() * (deck.length - 1));
          [deck[0], deck[swapIdx]] = [deck[swapIdx], deck[0]];
        }
        this._borderHopDeck = deck;
      }
      idx = this._borderHopDeck.shift();
      if (!Number.isInteger(idx) || idx < 0 || idx >= totalRoutes) {
        idx = 0;
      }
    }

    this._lastBorderHopIndex = idx;
    const route = this.verifiedBorderRoutes[idx];
    this._launchBorderHopRoute(route, idx);
  }

  startRandomBorderHopQuest() {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    this._clearGlobeQuestVisuals();

    const randomRoute = this._generateRandomBorderRoute();
    if (randomRoute) {
      this._launchBorderHopRoute(randomRoute, -1);
    } else {
      this.startBorderHopQuest();
    }
  }

  _launchBorderHopRoute(route, routeIdx = -1) {
    if (!route) return;
    const startCountry = this.byIso2.get(route.start);

    this.activeQuest = {
      type: 'borderhop',
      routeIdx,
      route,
      chain: [route.start],
      feedback: `Starting in ${getCountryName(startCountry)}. Click a country sharing a land border to head toward ${getCountryName(this.byIso2.get(route.end))}!`,
      solved: false
    };

    try {
      this.globeEngine?.setBorderHopPath?.(this.activeQuest.chain);
    } catch {}
    this._flyToCountry(route.start);
    this._renderBanner();
  }

  _handleBorderHopClick(clicked) {
    const q = this.activeQuest;
    if (!q || q.type !== 'borderhop') return { consumed: false };
    if (q.solved) return { consumed: false };

    const clickedIso2 = getCountryIso2(clicked);
    const currentIso2 = q.chain[q.chain.length - 1];
    const currentCountry = this.byIso2.get(currentIso2);
    const endCountry = this.byIso2.get(q.route.end);

    if (clickedIso2 === currentIso2) {
      q.feedback = `You are already in ${getCountryName(currentCountry)} — click a land-bordering neighbor!`;
      this._renderBanner();
      return { consumed: true };
    }

    const neighbors = this.borderGraph.get(currentIso2);
    if (neighbors && neighbors.has(clickedIso2)) {
      q.chain.push(clickedIso2);
      try {
        this.globeEngine?.setBorderHopPath?.(q.chain);
      } catch {}
      this.recordVisit(clicked);

      if (clickedIso2 === q.route.end) {
        q.solved = true;
        const hops = q.chain.length - 1;
        q.feedback = `Overland Route Complete! Reached ${getCountryName(endCountry)} in ${hops} ${hops === 1 ? 'hop' : 'hops'} (Optimal: ${q.route.parHops}).`;
        this._markQuestCompleted(`borderhop:${q.route.id}`);
        this._playQuestSuccess();
        this._flyToCountry(clicked);
      } else {
        q.feedback = `Crossed into ${getCountryName(clicked)}! Continue overland toward ${getCountryName(endCountry)}.`;
        this._playQuestHint();
        this._flyToCountry(clicked);
      }
      this._renderBanner();
      return { consumed: true };
    }

    q.feedback = `${getCountryName(clicked)} doesn't border ${getCountryName(currentCountry)}. Click a country sharing a land border with ${getCountryName(currentCountry)}!`;
    this._playQuestHint();
    this._renderBanner();
    return { consumed: true };
  }

  // -------------------------------------------------------------------------
  // Quest Mode C: Ethnomusicology & Wonder Trails
  // -------------------------------------------------------------------------

  startTrailQuest(trailId) {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    this._clearGlobeQuestVisuals();

    if (!this.verifiedTrails.length) return;

    const explicitTrail =
      trailId != null && trailId !== ''
        ? this.verifiedTrails.find(t => t.id === trailId) || null
        : null;

    let trail = explicitTrail;
    if (trail) {
      const deckPos = this._trailDeck.indexOf(trail.id);
      if (deckPos >= 0) this._trailDeck.splice(deckPos, 1);
    } else {
      // Cycle cleanly across all 6 Ethnomusicology Trails via a non-repeating shuffled deck
      const validIds = new Set(this.verifiedTrails.map(t => t.id));
      this._trailDeck = this._trailDeck.filter(id => validIds.has(id));
      if (this._trailDeck.length === 0) {
        const allIds = this.verifiedTrails.map(t => t.id);
        const uncompleted = allIds.filter(
          (id) => !this.state.completedQuests.includes(`trail:${id}`)
        );
        const pool =
          uncompleted.length >= 2 ||
          (uncompleted.length === 1 && uncompleted[0] !== this._lastTrailId)
            ? uncompleted
            : allIds;
        const deck = this._shuffleList(pool);
        if (deck.length > 1 && deck[0] === this._lastTrailId) {
          const swapIdx = 1 + Math.floor(Math.random() * (deck.length - 1));
          [deck[0], deck[swapIdx]] = [deck[swapIdx], deck[0]];
        }
        this._trailDeck = deck;
      }
      const nextId = this._trailDeck.shift();
      trail = this.verifiedTrails.find(t => t.id === nextId) || this.verifiedTrails[0];
    }
    if (!trail) return;
    this._lastTrailId = trail.id;

    this.activeQuest = {
      type: 'trail',
      trail,
      foundStops: [],
      solved: false,
      feedback: `Click the ${trail.stops.length} nations below on the 3D globe in any order to light up the constellation!`
    };

    try {
      this.globeEngine?.setConstellationArcs?.([]);
    } catch {}
    this._renderBanner();
  }

  _handleTrailClick(clicked) {
    const q = this.activeQuest;
    if (!q || q.type !== 'trail') return { consumed: false };

    const clickedIso2 = getCountryIso2(clicked);
    if (q.trail.stops.includes(clickedIso2) && !q.foundStops.includes(clickedIso2)) {
      q.foundStops.push(clickedIso2);
      try {
        this.globeEngine?.setConstellationArcs?.(q.foundStops);
      } catch {}

      if (q.foundStops.length >= q.trail.stops.length) {
        q.solved = true;
        q.feedback = `Constellation Complete! All ${q.trail.stops.length} cultural stops of ${q.trail.title} illuminated!`;
        this._markQuestCompleted(`trail:${q.trail.id}`);
        this._playQuestSuccess();
        this.onToast?.(`Trail Complete: ${q.trail.title}`, `All ${q.trail.stops.length} cultural stops illuminated across the globe!`);
      } else {
        q.feedback = `Illuminated ${getCountryName(clicked)} (${q.foundStops.length}/${q.trail.stops.length}). Keep exploring!`;
      }
      this._renderBanner();
    }

    // Always allow opening the Country Dossier normally in Trail mode!
    return { consumed: false };
  }

  // -------------------------------------------------------------------------
  // Unified Quest Control & Globe Click Intercept
  // -------------------------------------------------------------------------

  stopQuest() {
    this.activeQuest = null;
    this.activeExpedition = null;
    this._stopAudio();
    this._clearGlobeQuestVisuals();
    this._renderBanner();
  }

  handleCountryClick(countryOrIso2) {
    const country = this._resolveCountry(countryOrIso2);
    if (!country) return { consumed: false };

    // Clicking anywhere on the globe during Grand Voyage breaks away freely into open-world play
    if (this.tourState.active) {
      this.stopTour();
      return { consumed: false };
    }

    // Free-roam respect during curated Atlas Expeditions: never block open globe clicks
    if (this.activeExpedition && !this.activeQuest) {
      return { consumed: false };
    }

    if (!this.activeQuest) {
      return { consumed: false };
    }

    if (this.activeQuest.type === 'daily') {
      return this._handleDailyClick(country);
    }
    if (this.activeQuest.type === 'mystery') {
      return this._handleMysteryClick(country);
    }
    if (this.activeQuest.type === 'borderhop') {
      return this._handleBorderHopClick(country);
    }
    if (this.activeQuest.type === 'trail') {
      return this._handleTrailClick(country);
    }
    return { consumed: false };
  }

  getActiveQuestState() {
    if (this.activeExpedition) {
      const expState = this.getActiveExpeditionState();
      return {
        type: 'expedition',
        summary: `${expState.title} (Stop ${expState.activeIndex + 1}/${expState.totalStops})`,
        progress: expState
      };
    }

    const q = this.activeQuest;
    if (!q) return null;

    if (q.type === 'daily') {
      return {
        type: 'daily',
        summary: `Daily World Challenge (${q.date}) · Round ${Math.min(q.roundIndex + 1, q.challenge.rounds.length)}/${q.challenge.rounds.length}`,
        progress: {
          date: q.date,
          roundIndex: q.roundIndex,
          totalRounds: q.challenge.rounds.length,
          guesses: q.guesses.length,
          roundSolved: q.roundSolved,
          roundRevealed: q.roundRevealed,
          finished: q.finished,
          totalScore: q.totalScore,
          emojis: [...(q.emojis || [])]
        }
      };
    }

    if (q.type === 'mystery') {
      return {
        type: 'mystery',
        summary: 'Audio & Flag Mystery',
        progress: {
          clueLevel: q.clueLevel,
          guesses: q.guesses.length,
          solved: q.solved,
          streak: this.state.mysteryStreak
        }
      };
    }

    if (q.type === 'borderhop') {
      const startName = getCountryName(this.byIso2.get(q.route.start));
      const endName = getCountryName(this.byIso2.get(q.route.end));
      return {
        type: 'borderhop',
        summary: `${startName} → ${endName}`,
        progress: {
          hops: q.chain.length - 1,
          parHops: q.route.parHops,
          chain: [...q.chain],
          solved: q.solved
        }
      };
    }

    if (q.type === 'trail') {
      return {
        type: 'trail',
        summary: q.trail.title,
        progress: {
          found: q.foundStops.length,
          total: q.trail.stops.length,
          foundStops: [...q.foundStops],
          stops: [...q.trail.stops],
          solved: q.solved
        }
      };
    }

    return null;
  }

  // -------------------------------------------------------------------------
  // Guided World Tour ("Grand Voyage")
  // -------------------------------------------------------------------------

  startTour() {
    if (!this.tourStops.length) return;
    this.closeModal();
    if (this.activeExpedition) this.exitExpedition({ silent: true });
    if (this.activeQuest) this.stopQuest();
    this._clearTourTimer();

    this.tourState.active = true;
    this.tourState.paused = false;
    this.tourState.index = 0;
    this.tourState.remainingMs = TOUR_INTERVAL_MS;

    this._visitTourStop(0);
  }

  stopTour() {
    if (!this.tourState.active) return;
    this._clearTourTimer();
    this.tourState.active = false;
    this.tourState.paused = false;
    this._stopAudio();
    this._clearGlobeQuestVisuals();
    this._renderBanner();
  }

  toggleTour() {
    if (this.tourState.active) {
      this.stopTour();
    } else {
      this.startTour();
    }
  }

  isTourActive() {
    return this.tourState.active;
  }

  _clearTourTimer() {
    if (this.tourState.timerId != null) {
      clearTimeout(this.tourState.timerId);
      this.tourState.timerId = null;
    }
  }

  _scheduleNextTourStop(delayMs = TOUR_INTERVAL_MS) {
    this._clearTourTimer();
    if (!this.tourState.active || this.tourState.paused) return;
    this.tourState.startedAt = Date.now();
    this.tourState.remainingMs = delayMs;
    this.tourState.timerId = setTimeout(() => {
      if (!this.tourState.active || this.tourState.paused) return;
      const nextIdx = (this.tourState.index + 1) % this.tourStops.length;
      this._visitTourStop(nextIdx);
    }, delayMs);
  }

  _visitTourStop(index) {
    if (!this.tourStops.length) return;
    this.tourState.index = ((index % this.tourStops.length) + this.tourStops.length) % this.tourStops.length;
    const stop = this.tourStops[this.tourState.index];

    // Illuminate visited voyage arc up to this stop
    const visitedPath = this.tourStops.slice(0, this.tourState.index + 1).map(s => s.iso2);
    try {
      this.globeEngine?.setConstellationArcs?.(visitedPath);
    } catch {}

    // Smooth cinematic flight without forcing dossier open
    if (this.onSelectCountry) {
      this.onSelectCountry(stop.iso2, { openDossier: false, fly: true, source: 'tour' });
    } else {
      this._flyToCountry(stop.country);
    }

    // Soft regional melody preview
    this._stopAudio();
    this._playMelody(stop.country);

    this._renderBanner();
    this._scheduleNextTourStop(TOUR_INTERVAL_MS);
  }

  _toggleTourPause() {
    if (!this.tourState.active) return;
    if (this.tourState.paused) {
      this.tourState.paused = false;
      this._renderBanner();
      this._scheduleNextTourStop(Math.max(1500, this.tourState.remainingMs || TOUR_INTERVAL_MS));
    } else {
      const elapsed = Date.now() - (this.tourState.startedAt || Date.now());
      this.tourState.remainingMs = Math.max(1500, (this.tourState.remainingMs || TOUR_INTERVAL_MS) - elapsed);
      this.tourState.paused = true;
      this._clearTourTimer();
      this._stopAudio();
      this._renderBanner();
    }
  }

  // -------------------------------------------------------------------------
  // Active Quest Banner & Grand Voyage Card Rendering
  // -------------------------------------------------------------------------

  _renderBanner() {
    if (!this.bannerRootEl) return;

    if (this.tourState.active) {
      this.bannerRootEl.innerHTML = this._buildTourCardHtml();
      this._animateTourProgressBar();
      return;
    }

    if (this.activeExpedition) {
      this.bannerRootEl.innerHTML = this._buildExpeditionCardHtml();
      return;
    }

    if (!this.activeQuest) {
      this.bannerRootEl.innerHTML = '';
      return;
    }

    if (this.activeQuest.type === 'daily') {
      this.bannerRootEl.innerHTML = this._buildDailyBannerHtml();
    } else if (this.activeQuest.type === 'mystery') {
      this.bannerRootEl.innerHTML = this._buildMysteryBannerHtml();
    } else if (this.activeQuest.type === 'borderhop') {
      this.bannerRootEl.innerHTML = this._buildBorderHopBannerHtml();
    } else if (this.activeQuest.type === 'trail') {
      this.bannerRootEl.innerHTML = this._buildTrailBannerHtml();
    }
  }

  _buildExpeditionCardHtml() {
    const expState = this.activeExpedition;
    if (!expState) return '';
    const { expedition, activeIndex, visitedIndices } = expState;
    const stop = expedition.stops[activeIndex];
    if (!stop) return '';

    const country = this.byIso2.get(stop.iso2);
    const countryName = country ? getCountryName(country) : stop.iso2;
    const total = expedition.stops.length;
    const isFirst = activeIndex === 0;
    const isLast = activeIndex === total - 1;
    const depth = this.getSavedDepth();
    const storyText =
      depth === 'explorer'
        ? stop.explorerStory
        : depth === 'scholar'
          ? stop.scholarStory
          : stop.navigatorStory;
    const depthLabel = depth.charAt(0).toUpperCase() + depth.slice(1);
    const earned = Boolean(this.state.completedExpeditions?.[expedition.id]);

    const stepperHtml = expedition.stops
      .map((s, idx) => {
        const cls =
          idx === activeIndex
            ? 'is-current'
            : visitedIndices.has(idx) || idx < activeIndex
              ? 'is-visited'
              : '';
        return `<button type="button" class="pq-exp-step-dot ${cls}" data-pq-banner="exp-goto" data-stop-idx="${idx}" aria-label="Jump to stop ${idx + 1}: ${escapeHtml(s.placeLabel)}" title="Stop ${idx + 1}: ${escapeHtml(s.placeLabel)}"></button>`;
      })
      .join('');

    const medallionBanner =
      isLast && earned
        ? `
          <div class="pq-exp-medallion-win">
            <div class="pq-exp-medallion-icon">${renderMedallionSvg(expedition, true)}</div>
            <div class="pq-exp-medallion-copy">
              <div class="pq-exp-medallion-kicker">Expedition Medallion Earned</div>
              <div class="pq-exp-medallion-name">🏅 ${escapeHtml(expedition.medallionName)}</div>
            </div>
          </div>
        `
        : '';

    return `
      <div class="expedition-card" role="region" aria-label="Atlas Expedition Chapter Card" style="border-top:3px solid ${escapeHtml(expedition.accentColor)};">
        <div class="pq-banner-top">
          <div class="pq-tour-kicker" style="color:${escapeHtml(expedition.accentColor)};">
            ${escapeHtml(expedition.icon)} ${escapeHtml(expedition.title)} · Stop ${activeIndex + 1} / ${total}
          </div>
          <span class="pq-banner-badge">${escapeHtml(depthLabel)}</span>
        </div>

        <div class="pq-exp-stepper" role="tablist" aria-label="Expedition chapters">
          ${stepperHtml}
        </div>

        <div class="pq-tour-header">
          ${this._renderFlagMarkup(stop.iso2, 'pq-tour-flag')}
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.72rem;color:rgba(215,229,245,0.75);font-weight:600;line-height:1.2;">${escapeHtml(stop.chapterTitle)}</div>
            <div class="pq-tour-title">${escapeHtml(countryName)} — ${escapeHtml(stop.placeLabel)}</div>
          </div>
        </div>

        <div class="pq-exp-story">${escapeHtml(storyText)}</div>

        <div class="pq-exp-meta-row">
          <span class="pq-clue-chip">📍 ${escapeHtml(stop.highlightLandmark)}</span>
          <span class="pq-clue-chip">🎵 ${escapeHtml(stop.soundCue)}</span>
        </div>

        ${medallionBanner}

        <div class="pq-exp-actions">
          <button type="button" class="pq-btn pq-exp-btn" data-pq-banner="exp-prev" ${isFirst ? 'disabled style="opacity:0.45;cursor:default;"' : ''} aria-label="Previous stop">◀ Prev</button>
          <button type="button" class="pq-btn pq-btn-teal pq-exp-btn" data-pq-banner="exp-listen" aria-label="Hear regional music">🎵 Listen</button>
          <button type="button" class="pq-btn pq-exp-btn" data-pq-banner="exp-dossier" aria-label="Open full country dossier">${bookIcon} Dossier</button>
          ${isLast
            ? `<button type="button" class="pq-btn pq-btn-primary pq-exp-btn" data-pq-banner="exp-passport">🛂 Passport</button>`
            : `<button type="button" class="pq-btn pq-btn-primary pq-exp-btn" data-pq-banner="exp-next">Next ▶</button>`
          }
          <button type="button" class="pq-btn pq-exp-btn" data-pq-banner="exp-exit" aria-label="Exit Expedition">✕ Exit</button>
        </div>
      </div>
    `;
  }

  _buildDailyBannerHtml() {
    const q = this.activeQuest;
    if (!q || q.type !== 'daily') return '';
    const dailyState = this.getDailyState(q.date);

    // Daily Completion Summary Card
    if (q.finished) {
      const shareText = this._formatDailyShareText(q);
      const solvedCount = (q.roundResults || []).filter(
        (r) => !r.revealed && (r.solved === true || Number(r.score) > 0)
      ).length;
      const allRevealed = solvedCount === 0 || Number(q.totalScore) <= 0;
      const summaryBadge = allRevealed
        ? `${q.totalScore}/300 · No Streak`
        : `🔥 Streak ${dailyState.currentStreak} · ${q.totalScore}/300`;
      const rowsHtml = q.roundResults
        .map((r, idx) => {
          const spec = q.challenge.rounds[idx];
          return `
            <div class="pq-daily-summary-row">
              <span style="display:inline-flex;align-items:center;gap:8px;">
                <span>${r.emoji}</span>
                ${this._renderFlagMarkup(r.iso2)}
                <strong>${escapeHtml(r.name)}</strong>
                <span style="opacity:0.68;font-size:0.75rem;">(${escapeHtml(spec?.title || `Round ${idx + 1}`)})</span>
              </span>
              <span style="font-weight:700;color:#ffe3a3;">${r.score}/100</span>
            </div>
          `;
        })
        .join('');

      return `
        <div class="quest-banner" role="region" aria-label="Daily World Challenge Summary">
          <div class="pq-banner-top">
            <div>
              <div class="pq-banner-title">🏆 Daily World Challenge · ${escapeHtml(q.date)}</div>
              <div style="font-size:0.8rem;color:rgba(213,227,243,0.82);margin-top:2px;">
                ${escapeHtml(shareText)}
              </div>
            </div>
            <span class="pq-banner-badge">${escapeHtml(summaryBadge)}</span>
          </div>

          ${allRevealed
            ? `<div class="pq-feedback">0 / 300 — All rounds revealed. Solve at least 1 round tomorrow to start a streak!</div>`
            : ''
          }

          <div class="pq-daily-summary-rows">
            ${rowsHtml}
          </div>

          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="daily-copy">
              ${this._dailyCopyConfirmed ? '✓ Copied!' : '📋 Copy Result'}
            </button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="daily-passport">🛂 World Passport</button>
            <button type="button" class="pq-btn" data-pq-banner="open-quests">🧭 Expeditions</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
          </div>
        </div>
      `;
    }

    const round = q.challenge.rounds[q.roundIndex];
    if (!round) return '';
    const t = round.target;
    const roundResolved = q.roundSolved || q.roundRevealed;

    const pipsHtml = q.challenge.rounds
      .map((_, idx) => {
        const res = q.roundResults[idx];
        if (res) return `<span class="pq-daily-pip is-done" title="Round ${idx + 1}: ${res.score} pts">${res.emoji}</span>`;
        if (idx === q.roundIndex) return `<span class="pq-daily-pip is-active">R${idx + 1}</span>`;
        return `<span class="pq-daily-pip">R${idx + 1}</span>`;
      })
      .join('');

    if (roundResolved) {
      const lastRes = q.roundResults[q.roundResults.length - 1];
      return `
        <div class="quest-banner" role="region" aria-label="Daily Challenge Round Complete">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(round.targetIso2, 'pq-flag-clue')}
              <div>
                <div class="pq-banner-title">${lastRes?.emoji || '🟩'} ${escapeHtml(getCountryName(t))}</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${escapeHtml(getCountryCapital(t))} · ${escapeHtml(normalizeContinent(t))} · +${lastRes?.score ?? 0} pts
                </div>
              </div>
            </div>
            <div class="pq-daily-pips">${pipsHtml}</div>
          </div>
          <div class="pq-feedback ${q.roundSolved ? 'is-win' : ''}">${escapeHtml(q.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="daily-next-round">
              ${q.roundIndex < q.challenge.rounds.length - 1 ? `Next Round (${q.roundIndex + 2}/3) →` : '🏆 View Daily Summary'}
            </button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="daily-inspect">${bookIcon} Inspect</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">✕ Exit</button>
          </div>
        </div>
      `;
    }

    // Active Daily Round clues (primary + unlocked progressive hints)
    const clueChips = [];
    if (round.mode === 'language') {
      clueChips.push(`<span class="pq-clue-chip">💬 ${escapeHtml(round.primaryClue)}</span>`);
      clueChips.push(`<span class="pq-clue-chip">🌐 ${escapeHtml(round.extraPrimary)}</span>`);
      clueChips.push(
        `<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(round.targetIso2, 'pq-flag-clue')}</span>`
      );
    } else {
      clueChips.push(`<span class="pq-clue-chip">${round.icon} ${escapeHtml(round.primaryClue)}</span>`);
    }

    for (let i = 0; i < round.backupClues.length; i++) {
      const bc = round.backupClues[i];
      if (i < q.clueLevel) {
        if (bc.label === 'flag') {
          clueChips.push(
            `<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(round.targetIso2, 'pq-flag-clue')}</span>`
          );
        } else {
          clueChips.push(`<span class="pq-clue-chip">${bc.icon} ${escapeHtml(bc.label)}</span>`);
        }
      }
    }

    return `
      <div class="quest-banner" role="region" aria-label="Daily World Discovery Challenge">
        <div class="pq-banner-top">
          <div class="pq-banner-title">🌍 Daily Challenge (${escapeHtml(q.date)}) · ${escapeHtml(round.title)}</div>
          <div class="pq-daily-pips">${pipsHtml}</div>
        </div>

        <div class="pq-clues-wrap">
          ${clueChips.join('')}
        </div>

        ${q.feedback ? `<div class="pq-feedback">${escapeHtml(q.feedback)}</div>` : ''}

        <div class="pq-actions-row">
          ${round.mode === 'music' || q.clueLevel >= 2
            ? `<button type="button" class="pq-btn pq-btn-teal" data-pq-banner="daily-play-music">🎵 Play Music</button>`
            : ''
          }
          ${round.mode === 'language'
            ? `<button type="button" class="pq-btn pq-btn-teal" data-pq-banner="daily-hear-greeting">🗣 Hear Greeting</button>`
            : ''
          }
          ${q.clueLevel < round.backupClues.length
            ? `<button type="button" class="pq-btn" data-pq-banner="daily-hint">💡 Extra Clue</button>`
            : ''
          }
          <button type="button" class="pq-btn" data-pq-banner="daily-reveal">👁 Reveal</button>
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">✕ Exit</button>
        </div>
      </div>
    `;
  }

  _buildMysteryBannerHtml() {
    const q = this.activeQuest;
    const t = q.target;

    if (q.solved || q.revealed) {
      const isSolved = Boolean(q.solved && !q.revealed);
      return `
        <div class="quest-banner" role="region" aria-label="${isSolved ? 'Mystery Solved' : 'Mystery Revealed'}">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(q.targetIso2, 'pq-flag-clue')}
              <div>
                <div class="pq-banner-title">${isSolved ? `🎉 ${escapeHtml(getCountryName(t))} Discovered!` : `👁 ${escapeHtml(getCountryName(t))} Revealed`}</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${escapeHtml(getCountryCapital(t))} · ${escapeHtml(normalizeContinent(t))}
                </div>
              </div>
            </div>
            <span class="pq-banner-badge">${isSolved ? `🔥 Streak ${this.state.mysteryStreak}` : 'Streak 0'}</span>
          </div>
          <div class="pq-feedback ${isSolved ? 'is-win' : ''}">${escapeHtml(q.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-mystery">🎵 Next Mystery</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-target-dossier">${bookIcon} Open Dossier</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
          </div>
        </div>
      `;
    }

    const clue1 = extractMusicClue(t);
    const clue2 = extractGreetingClue(t);
    const clue3 = extractNatureCultureClue(t);

    return `
      <div class="quest-banner" role="region" aria-label="Audio and Flag Mystery Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">🔊 Mystery Signal — Listen &amp; click the country on the globe!</div>
          <span class="pq-banner-badge">Streak ${this.state.mysteryStreak}</span>
        </div>

        <div class="pq-clues-wrap">
          <span class="pq-clue-chip">🎵 ${escapeHtml(clue1)}</span>
          ${q.clueLevel >= 2
            ? `<span class="pq-clue-chip">💬 ${escapeHtml(clue2)}</span>`
            : `<span class="pq-clue-chip is-locked">🔒 Clue 2: Greeting</span>`
          }
          ${q.clueLevel >= 3
            ? `<span class="pq-clue-chip">🌍 ${escapeHtml(clue3)}</span>`
            : `<span class="pq-clue-chip is-locked">🔒 Clue 3: Region &amp; Culture</span>`
          }
          ${q.clueLevel >= 4
            ? `<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(q.targetIso2, 'pq-flag-clue')}</span>`
            : `<span class="pq-clue-chip is-locked">🔒 Clue 4: Flag Crest</span>`
          }
        </div>

        ${q.feedback ? `<div class="pq-feedback">${escapeHtml(q.feedback)}</div>` : ''}

        <div class="pq-actions-row">
          <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="replay-music">🎵 Replay Music</button>
          <button type="button" class="pq-btn" data-pq-banner="hear-greeting">🗣 Hear Greeting</button>
          ${q.clueLevel < 4
            ? `<button type="button" class="pq-btn" data-pq-banner="mystery-hint">💡 Hint</button>`
            : ''
          }
          <button type="button" class="pq-btn" data-pq-banner="reveal-mystery">👁 Reveal</button>
          <button type="button" class="pq-btn" data-pq-banner="skip-mystery">⏭ Skip</button>
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">✕ Exit</button>
        </div>
      </div>
    `;
  }

  _buildBorderHopBannerHtml() {
    const q = this.activeQuest;
    const startCountry = this.byIso2.get(q.route.start);
    const endCountry = this.byIso2.get(q.route.end);
    const hops = q.chain.length - 1;

    const chainHtml = q.chain.map(code => {
      const c = this.byIso2.get(code);
      return `<span class="pq-stop-chip is-found">${this._renderFlagMarkup(code)} ${escapeHtml(c ? getCountryName(c) : code)}</span>`;
    }).join('<span style="opacity:0.6;align-self:center;">→</span>');

    return `
      <div class="quest-banner" role="region" aria-label="Border-Hop Overland Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">
            🧭 Overland: ${escapeHtml(getCountryName(startCountry))} → ${escapeHtml(getCountryName(endCountry))}
          </div>
          <span class="pq-banner-badge">Hops: ${hops} (Par ${q.route.parHops})</span>
        </div>

        <div class="pq-stops-row" style="align-items:center;">
          ${chainHtml}
          ${q.solved ? '' : `<span style="opacity:0.6;">→ … →</span><span class="pq-stop-chip">${this._renderFlagMarkup(q.route.end)} ${escapeHtml(getCountryName(endCountry))}</span>`}
        </div>

        ${q.feedback ? `<div class="pq-feedback ${q.solved ? 'is-win' : ''}">${escapeHtml(q.feedback)}</div>` : ''}

        <div class="pq-actions-row">
          ${q.solved
            ? `
              <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-borderhop">🧭 Next Route</button>
              <button type="button" class="pq-btn" data-pq-banner="random-borderhop">🎲 Random Route</button>
              <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-border-end-dossier">${bookIcon} Open Dossier</button>
              <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
            `
            : `
              <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="borderhop-hint">💡 Next Border Hint</button>
              ${q.chain.length > 1 ? `<button type="button" class="pq-btn" data-pq-banner="borderhop-undo">↩ Undo Hop</button>` : ''}
              <button type="button" class="pq-btn" data-pq-banner="borderhop-focus">🎯 Focus Here</button>
              <button type="button" class="pq-btn" data-pq-banner="stop-quest">✕ Exit</button>
            `
          }
        </div>
      </div>
    `;
  }

  _buildTrailBannerHtml() {
    const q = this.activeQuest;
    const stopsHtml = q.trail.stops.map(code => {
      const c = this.byIso2.get(code);
      const found = q.foundStops.includes(code);
      return `
        <button
          type="button"
          class="pq-stop-chip ${found ? 'is-found' : ''}"
          style="min-height:44px;cursor:pointer;"
          data-pq-banner="trail-fly-stop"
          data-iso2="${escapeHtml(code)}"
          title="Locate ${escapeHtml(c ? getCountryName(c) : code)}"
        >
          ${this._renderFlagMarkup(code)}
          <span>${found ? '✓ ' : ''}${escapeHtml(c ? getCountryName(c) : code)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="quest-banner" role="region" aria-label="Ethnomusicology Wonder Trail">
        <div class="pq-banner-top">
          <div class="pq-banner-title">✨ ${escapeHtml(q.trail.title)}</div>
          <span class="pq-banner-badge">${q.foundStops.length} / ${q.trail.stops.length}</span>
        </div>

        <div class="pq-stops-row">
          ${stopsHtml}
        </div>

        ${q.feedback ? `<div class="pq-feedback ${q.solved ? 'is-win' : ''}">${escapeHtml(q.feedback)}</div>` : ''}

        <div class="pq-actions-row">
          ${q.solved
            ? `<button type="button" class="pq-btn pq-btn-primary" data-pq-banner="open-quests">✨ Choose Another Trail</button>`
            : ''
          }
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">${q.solved ? 'Done' : '✕ Exit Trail'}</button>
        </div>
      </div>
    `;
  }

  _buildTourCardHtml() {
    const stop = this.tourStops[this.tourState.index];
    if (!stop) return '';
    const num = this.tourState.index + 1;
    const total = this.tourStops.length;

    return `
      <div class="tour-card" role="region" aria-label="Grand Voyage Guided World Tour">
        <div class="pq-tour-header">
          ${this._renderFlagMarkup(stop.iso2, 'pq-tour-flag')}
          <div style="flex:1;min-width:0;">
            <div class="pq-tour-kicker">Grand Voyage · Stop ${num} of ${total} · ${escapeHtml(stop.continent)}</div>
            <div class="pq-tour-title">${escapeHtml(stop.name)}${stop.capital ? ` — ${escapeHtml(stop.capital)}` : ''}</div>
          </div>
        </div>
        <div class="pq-tour-caption">${escapeHtml(stop.wonder)}</div>
        <div class="pq-tour-bar" aria-hidden="true">
          <div class="pq-tour-bar-fill" id="pq-tour-bar-fill"></div>
        </div>
        <div class="pq-actions-row" style="justify-content:space-between;">
          <div class="pq-actions-row">
            <button type="button" class="pq-btn" data-pq-banner="tour-prev" aria-label="Previous stop">◀ Prev</button>
            <button type="button" class="pq-btn" data-pq-banner="tour-pause" aria-label="${this.tourState.paused ? 'Resume tour' : 'Pause tour'}">
              ${this.tourState.paused ? '▶ Play' : '⏸ Pause'}
            </button>
            <button type="button" class="pq-btn" data-pq-banner="tour-next" aria-label="Next stop">Next ▶</button>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="tour-explore">🧭 Explore Here</button>
            <button type="button" class="pq-btn" data-pq-banner="tour-exit" aria-label="Exit Grand Voyage">✕ Exit</button>
          </div>
        </div>
      </div>
    `;
  }

  _animateTourProgressBar() {
    if (!this.bannerRootEl || !this.tourState.active) return;
    const fill = this.bannerRootEl.querySelector('#pq-tour-bar-fill');
    if (!fill) return;
    if (this.tourState.paused) {
      const pct = Math.max(0, Math.min(100, Math.round((1 - (this.tourState.remainingMs / TOUR_INTERVAL_MS)) * 100)));
      fill.style.transition = 'none';
      fill.style.width = `${pct}%`;
      return;
    }
    fill.style.transition = 'none';
    fill.style.width = '0%';
    requestAnimationFrame(() => {
      if (!fill.isConnected) return;
      fill.style.transition = `width ${this.tourState.remainingMs}ms linear`;
      fill.style.width = '100%';
    });
  }

  _handleBannerClick(ev) {
    const btn = ev.target?.closest?.('[data-pq-banner]');
    if (!btn) return;

    const action = btn.dataset.pqBanner;
    const q = this.activeQuest;

    // Expedition Chapter Card actions
    if (action === 'exp-prev' && this.activeExpedition) {
      this.prevExpeditionStop();
    } else if (action === 'exp-next' && this.activeExpedition) {
      this.advanceExpedition();
    } else if (action === 'exp-goto' && this.activeExpedition) {
      const idx = Number(btn.dataset.stopIdx);
      if (Number.isFinite(idx)) this.goToExpeditionStop(idx);
    } else if (action === 'exp-listen' && this.activeExpedition) {
      const stop = this.activeExpedition.expedition.stops[this.activeExpedition.activeIndex];
      const country = stop ? this.byIso2.get(stop.iso2) : null;
      if (country) {
        this._stopAudio();
        this._playMelody(country);
      }
    } else if (action === 'exp-dossier' && this.activeExpedition) {
      const stop = this.activeExpedition.expedition.stops[this.activeExpedition.activeIndex];
      if (stop && this.onSelectCountry) {
        this.onSelectCountry(stop.iso2, {
          openDossier: true,
          fly: true,
          recordStamp: false,
          source: 'expedition-dossier'
        });
      }
    } else if (action === 'exp-passport') {
      this.openPassport();
    } else if (action === 'exp-exit') {
      this.exitExpedition();
    }

    // Daily World Challenge actions
    else if (action === 'daily-play-music' && q?.type === 'daily') {
      const round = q.challenge.rounds[q.roundIndex];
      if (round?.target) this._playMelody(round.target);
    } else if (action === 'daily-hear-greeting' && q?.type === 'daily') {
      const round = q.challenge.rounds[q.roundIndex];
      if (round?.target) this._speakGreeting(round.target);
    } else if (action === 'daily-hint' && q?.type === 'daily') {
      const round = q.challenge.rounds[q.roundIndex];
      if (round && q.clueLevel < round.backupClues.length) {
        q.clueLevel += 1;
        this._playQuestHint();
        this._renderBanner();
      }
    } else if (action === 'daily-reveal' && q?.type === 'daily') {
      this._revealDailyRound();
    } else if (action === 'daily-inspect' && q?.type === 'daily') {
      const round = q.challenge.rounds[q.roundIndex];
      if (round && this.onSelectCountry) {
        const isReveal = Boolean(q.roundRevealed && !q.roundSolved);
        this.onSelectCountry(round.targetIso2, {
          openDossier: true,
          fly: true,
          recordStamp: !isReveal,
          recordVisit: !isReveal,
          isReveal,
          source: isReveal ? 'quest-reveal' : 'quest-win'
        });
      }
    } else if (action === 'daily-next-round' && q?.type === 'daily') {
      this._advanceDailyRound();
    } else if (action === 'daily-copy' && q?.type === 'daily') {
      this._copyDailyShareResult();
    } else if (action === 'daily-passport') {
      this.openPassport();
    }

    // Classic Quest actions
    else if (action === 'replay-music' && q?.type === 'mystery') {
      this._playMelody(q.target);
    } else if (action === 'hear-greeting' && q?.type === 'mystery') {
      this._speakGreeting(q.target);
      if (q.clueLevel < 2) {
        q.clueLevel = 2;
        this._renderBanner();
      }
    } else if (action === 'mystery-hint' && q?.type === 'mystery') {
      if (q.clueLevel < 4) {
        q.clueLevel += 1;
        this._playQuestHint();
        this._renderBanner();
      }
    } else if (action === 'reveal-mystery' && q?.type === 'mystery') {
      if (!q.solved && !q.revealed) {
        const target = q.target;
        q.revealed = true;
        q.clueLevel = 4;
        this.state.mysteryStreak = 0;
        this._saveState();
        q.feedback = `Revealed: ${getCountryName(target)} (${getCountryCapital(target) || normalizeContinent(target)}) — revealed answers don't stamp your Passport.`;
        // Inspect/focus WITHOUT stamping the Passport or inflating Explorer Rank
        if (this.onSelectCountry) {
          this.onSelectCountry(q.targetIso2, {
            openDossier: false,
            fly: true,
            recordStamp: false,
            recordVisit: false,
            isReveal: true,
            source: 'quest-reveal'
          });
        } else {
          this._flyToCountry(target);
        }
        this._renderBanner();
      }
    } else if (action === 'skip-mystery' && q?.type === 'mystery') {
      const skippedName = getCountryName(q.target);
      this.state.mysteryStreak = 0;
      this._saveState();
      this.onToast?.(`Mystery Revealed: ${skippedName}`, 'Loading a fresh musical signal…');
      this.startMysteryQuest();
    } else if (action === 'next-mystery') {
      this.startMysteryQuest();
    } else if (action === 'open-target-dossier' && q?.type === 'mystery') {
      const iso2 = q.targetIso2;
      const isReveal = Boolean(q.revealed && !q.solved);
      this.stopQuest();
      this.onSelectCountry?.(iso2, {
        openDossier: true,
        fly: true,
        recordStamp: !isReveal,
        recordVisit: !isReveal,
        isReveal,
        source: isReveal ? 'quest-reveal' : 'quest-win'
      });
    } else if (action === 'borderhop-hint' && q?.type === 'borderhop') {
      const curr = q.chain[q.chain.length - 1];
      const shortest = this._findShortestLandPath(curr, q.route.end);
      if (shortest && shortest.length >= 2) {
        const nextIso2 = shortest[1];
        const nextCountry = this.byIso2.get(nextIso2);
        q.feedback = `Hint: Try crossing into ${getCountryName(nextCountry)} next!`;
        this._playQuestHint();
        this._renderBanner();
      }
    } else if (action === 'borderhop-undo' && q?.type === 'borderhop') {
      if (q.chain.length > 1) {
        q.chain.pop();
        const curr = q.chain[q.chain.length - 1];
        try { this.globeEngine?.setBorderHopPath?.(q.chain); } catch {}
        q.feedback = `Stepped back to ${getCountryName(this.byIso2.get(curr))}.`;
        this._flyToCountry(curr);
        this._renderBanner();
      }
    } else if (action === 'borderhop-focus' && q?.type === 'borderhop') {
      const curr = q.chain[q.chain.length - 1];
      this._flyToCountry(curr);
    } else if (action === 'next-borderhop' && q?.type === 'borderhop') {
      const nextIdx = q.routeIdx >= 0
        ? (q.routeIdx + 1) % Math.max(1, this.verifiedBorderRoutes.length)
        : 0;
      this.startBorderHopQuest(nextIdx);
    } else if (action === 'random-borderhop' && q?.type === 'borderhop') {
      this.startRandomBorderHopQuest();
    } else if (action === 'open-border-end-dossier' && q?.type === 'borderhop') {
      const iso2 = q.route.end;
      this.stopQuest();
      this.onSelectCountry?.(iso2, { openDossier: true, fly: true });
    } else if (action === 'trail-fly-stop' && q?.type === 'trail') {
      const iso2 = btn.dataset.iso2;
      if (iso2) {
        this._flyToCountry(iso2);
      }
    } else if (action === 'open-quests') {
      this.openQuests();
    } else if (action === 'stop-quest') {
      this.stopQuest();
    }

    // Tour actions
    else if (action === 'tour-prev' && this.tourState.active) {
      this._visitTourStop(this.tourState.index - 1);
    } else if (action === 'tour-next' && this.tourState.active) {
      this._visitTourStop(this.tourState.index + 1);
    } else if (action === 'tour-pause' && this.tourState.active) {
      this._toggleTourPause();
    } else if (action === 'tour-explore' && this.tourState.active) {
      const stop = this.tourStops[this.tourState.index];
      this.stopTour();
      if (stop) {
        if (this.onSelectCountry) {
          this.onSelectCountry(stop.iso2, { openDossier: true, fly: true, source: 'tour-breakaway' });
        } else {
          this._flyToCountry(stop.country);
        }
      }
    } else if (action === 'tour-exit') {
      this.stopTour();
    }
  }
}

export default PassportQuestsController;

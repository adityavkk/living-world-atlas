// Atlas HUD, Instant Search, Data Lens Selector & Legend, Radio Spin Tuner,
// Navigation Controls, Hover Tooltip & Toast System for Living World Atlas.

const DEFAULT_LENS_CONFIGS = [
  {
    id: 'satellite',
    label: 'Satellite',
    icon: '🌍',
    description: 'Physically lit NASA Blue & Black Marble Earth with clouds and relief.',
    legend: []
  },
  {
    id: 'political',
    label: 'Political',
    icon: '🗺',
    description: 'Sovereign nations shaded in harmonious cartographic palettes.',
    legend: [
      { id: 'sovereign', color: '#d7b278', label: 'Sovereign Nations' },
      { id: 'neighbors', color: '#7ea88f', label: 'Adjacent Territories' },
      { id: 'maritime', color: '#78b4af', label: 'Island & Microstate Pins' },
      { id: 'disputed', color: '#8c96a6', label: 'Disputed Territory', pattern: 'disputed' }
    ]
  },
  {
    id: 'biomes',
    label: 'Biomes',
    icon: '🌿',
    description: 'Earth’s major ecological zones from tropical rainforests to polar tundra.',
    legend: [
      { color: '#1b9967', label: 'Tropical Forest' },
      { color: '#e0a951', label: 'Desert & Arid' },
      { color: '#c4b049', label: 'Savanna & Steppe' },
      { color: '#58b368', label: 'Temperate' },
      { color: '#2b7a78', label: 'Boreal Taiga' },
      { color: '#7db7d6', label: 'Alpine & Polar' },
      { color: '#38d9c0', label: 'Island & Coastal' }
    ]
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: '💬',
    description: 'Primary linguistic macro-families spoken across sovereign nations.',
    legend: [
      { color: '#6ca2ff', label: 'Indo-European' },
      { color: '#eb6c59', label: 'Sino-Tibetan & Asian' },
      { color: '#efb04a', label: 'Afroasiatic' },
      { color: '#43c89f', label: 'Niger-Congo' },
      { color: '#46cae8', label: 'Austronesian' },
      { color: '#c684f5', label: 'Turkic, Uralic & Other' }
    ]
  },
  {
    id: 'music',
    label: 'Music',
    icon: '🎵',
    description: 'Global ethnomusicological regions, modal scales, and instrument traditions.',
    legend: [
      { color: '#f29e4c', label: 'South Asian Raga' },
      { color: '#e76f51', label: 'Middle East Maqam' },
      { color: '#e9c46a', label: 'East Asian Pentatonic' },
      { color: '#2a9d8f', label: 'Gamelan & Oceanic' },
      { color: '#f4a261', label: 'African Polyrhythm' },
      { color: '#6ca2ff', label: 'European & Celtic' },
      { color: '#d972a6', label: 'Americas & Andean' }
    ]
  },
  {
    id: 'timezones',
    label: 'Time Zones',
    icon: '🕒',
    description: 'Real political country UTC offsets shaded across 15° ocean meridian bands.',
    legend: [
      { color: '#e5b869', label: 'Prime Meridian (UTC 0)' },
      { color: '#b86b99', label: 'Half-Hour Offsets (e.g. UTC+5:30)' },
      { color: '#4f86b5', label: 'UTC ±1 / ±7' },
      { color: '#52a38a', label: 'UTC ±2 / ±8' },
      { color: '#c97b63', label: 'UTC ±3 / ±9' },
      { color: '#7c6fb0', label: 'UTC ±4 / ±10' },
      { color: '#4998a8', label: 'UTC ±5 / ±11' },
      { color: '#8aa364', label: 'UTC ±6 / ±12' }
    ]
  }
];

const SUN_MODES = {
  day: { icon: '☀', label: 'Day', title: 'Sun Mode: Daylight' },
  daylight: { icon: '☀', label: 'Day', title: 'Sun Mode: Daylight' },
  live: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  terminator: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  realtime: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  night: { icon: '✦', label: 'Night', title: 'Sun Mode: Night Lights' }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isEditableTarget(el) {
  if (!el || typeof el !== 'object') return false;
  const tag = String(el.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  return false;
}

const WELCOME_DISMISSED_KEY = 'lwa_welcome_dismissed';

const KEYBOARD_SHORTCUT_ITEMS = [
  { keys: ['Drag', 'Arrow Keys'], sep: '/', desc: 'Spin globe' },
  { keys: ['+', '−', 'Scroll'], sep: '/', desc: 'Zoom' },
  { keys: ['/'], desc: 'Focus Search' },
  { keys: ['1', '8'], sep: '–', desc: 'Play Scale Studio keys' },
  { keys: ['S'], desc: 'Surprise Destination' },
  { keys: ['C'], desc: 'Compare Selected Nation' },
  { keys: ['E'], desc: 'Atlas Expeditions' },
  { keys: ['D'], desc: 'Cycle Day / Night / Live Sun' },
  { keys: ['F'], desc: 'Toggle Parchment Fog-of-War' },
  { keys: ['R'], desc: 'Toggle Radio Spin' },
  { keys: ['Esc'], desc: 'Close Panels' },
  { keys: ['?'], desc: 'Toggle Shortcuts' }
];

function normalizeSearchText(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const SEARCH_ALIASES = {
  burma: ['MM'],
  holland: ['NL'],
  swaziland: ['SZ'],
  persia: ['IR'],
  siam: ['TH'],
  ceylon: ['LK'],
  zaire: ['CD'],
  cote: ['CI'],
  "cote d'ivoire": ['CI'],
  'cote divoire': ['CI'],
  ivory: ['CI'],
  'ivory coast': ['CI'],
  turkiye: ['TR'],
  turkey: ['TR'],
  uk: ['GB'],
  'u.k.': ['GB'],
  britain: ['GB'],
  'great britain': ['GB'],
  england: ['GB'],
  scotland: ['GB'],
  wales: ['GB'],
  'northern ireland': ['GB'],
  usa: ['US'],
  'u.s.a.': ['US'],
  'u.s.': ['US'],
  america: ['US'],
  'united states': ['US'],
  uae: ['AE'],
  emirates: ['AE'],
  'czech republic': ['CZ'],
  czechia: ['CZ'],
  'cape verde': ['CV'],
  'cabo verde': ['CV'],
  'east timor': ['TL'],
  'timor leste': ['TL'],
  'timor-leste': ['TL'],
  macedonia: ['MK'],
  'north macedonia': ['MK'],
  congo: ['CD', 'CG'],
  'dr congo': ['CD'],
  drc: ['CD'],
  korea: ['KR', 'KP'],
  'south korea': ['KR'],
  'north korea': ['KP'],
  vatican: ['VA'],
  'holy see': ['VA'],
  nippon: ['JP'],
  nihon: ['JP'],
  deutschland: ['DE'],
  espana: ['ES'],
  brasil: ['BR'],
  hellas: ['GR'],
  bharat: ['IN'],
  hindustan: ['IN'],
  misr: ['EG'],
  zhongguo: ['CN'],
  rossiya: ['RU'],
  suomi: ['FI'],
  sverige: ['SE'],
  norge: ['NO'],
  danmark: ['DK'],
  schweiz: ['CH'],
  osterreich: ['AT'],
  polska: ['PL'],
  formosa: ['TW'],
  abyssinia: ['ET'],
  rhodesia: ['ZW'],
  eswatini: ['SZ'],
  myanmar: ['MM']
};

// Canonical curated display spellings for every search alias — never echo raw unformatted user input!
const SEARCH_ALIAS_DISPLAY = {
  burma: 'Burma',
  holland: 'Holland',
  swaziland: 'Swaziland',
  persia: 'Persia',
  siam: 'Siam',
  ceylon: 'Ceylon',
  zaire: 'Zaire',
  cote: "Côte d'Ivoire",
  "cote d'ivoire": "Côte d'Ivoire",
  'cote divoire': "Côte d'Ivoire",
  ivory: 'Ivory Coast',
  'ivory coast': 'Ivory Coast',
  turkiye: 'Türkiye',
  turkey: 'Turkey',
  uk: 'UK',
  'u.k.': 'UK',
  britain: 'Britain',
  'great britain': 'Great Britain',
  england: 'England',
  scotland: 'Scotland',
  wales: 'Wales',
  'northern ireland': 'Northern Ireland',
  usa: 'USA',
  'u.s.a.': 'USA',
  'u.s.': 'US',
  america: 'America',
  'united states': 'United States',
  uae: 'UAE',
  emirates: 'United Arab Emirates',
  'czech republic': 'Czech Republic',
  czechia: 'Czechia',
  'cape verde': 'Cape Verde',
  'cabo verde': 'Cabo Verde',
  'east timor': 'East Timor',
  'timor leste': 'Timor-Leste',
  'timor-leste': 'Timor-Leste',
  macedonia: 'Macedonia',
  'north macedonia': 'North Macedonia',
  congo: 'Congo',
  'dr congo': 'DR Congo',
  drc: 'DRC',
  korea: 'Korea',
  'south korea': 'South Korea',
  'north korea': 'North Korea',
  vatican: 'Vatican',
  'holy see': 'Holy See',
  nippon: 'Nippon',
  nihon: 'Nihon',
  deutschland: 'Deutschland',
  espana: 'España',
  brasil: 'Brasil',
  hellas: 'Hellas',
  bharat: 'Bharat',
  hindustan: 'Hindustan',
  misr: 'Misr',
  zhongguo: 'Zhōngguó',
  rossiya: 'Rossiya',
  suomi: 'Suomi',
  sverige: 'Sverige',
  norge: 'Norge',
  danmark: 'Danmark',
  schweiz: 'Schweiz',
  osterreich: 'Österreich',
  polska: 'Polska',
  formosa: 'Formosa',
  abyssinia: 'Abyssinia',
  rhodesia: 'Rhodesia',
  eswatini: 'Eswatini',
  myanmar: 'Myanmar'
};

function formatCanonicalAlias(aliasKey) {
  const norm = normalizeSearchText(aliasKey);
  if (!norm) return '';
  if (SEARCH_ALIAS_DISPLAY[norm]) return SEARCH_ALIAS_DISPLAY[norm];
  return norm.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

// Curated lookup of ~145 iconic major non-capital world cities for instant globe search
const MAJOR_CITIES = [
  // India
  { name: 'Mumbai', iso2: 'IN', lat: 19.076, lon: 72.878, aliases: ['Bombay'] },
  { name: 'Bengaluru', iso2: 'IN', lat: 12.972, lon: 77.595, aliases: ['Bangalore'] },
  { name: 'Kolkata', iso2: 'IN', lat: 22.573, lon: 88.364, aliases: ['Calcutta'] },
  { name: 'Chennai', iso2: 'IN', lat: 13.083, lon: 80.271, aliases: ['Madras'] },
  { name: 'Hyderabad', iso2: 'IN', lat: 17.385, lon: 78.487 },
  { name: 'Jaipur', iso2: 'IN', lat: 26.912, lon: 75.787 },
  { name: 'Varanasi', iso2: 'IN', lat: 25.318, lon: 82.974, aliases: ['Benares', 'Banaras'] },
  { name: 'Agra', iso2: 'IN', lat: 27.177, lon: 78.008 },

  // United States
  { name: 'New York', iso2: 'US', lat: 40.713, lon: -74.006, aliases: ['NYC', 'New York City'] },
  { name: 'Los Angeles', iso2: 'US', lat: 34.052, lon: -118.244, aliases: ['LA'] },
  { name: 'Chicago', iso2: 'US', lat: 41.878, lon: -87.630 },
  { name: 'San Francisco', iso2: 'US', lat: 37.775, lon: -122.419, aliases: ['SF'] },
  { name: 'Miami', iso2: 'US', lat: 25.762, lon: -80.192 },
  { name: 'Seattle', iso2: 'US', lat: 47.606, lon: -122.332 },
  { name: 'Boston', iso2: 'US', lat: 42.360, lon: -71.059 },
  { name: 'New Orleans', iso2: 'US', lat: 29.951, lon: -90.072 },
  { name: 'Honolulu', iso2: 'US', lat: 21.307, lon: -157.858 },

  // China
  { name: 'Shanghai', iso2: 'CN', lat: 31.230, lon: 121.474 },
  { name: 'Hong Kong', iso2: 'CN', lat: 22.320, lon: 114.169 },
  { name: 'Guangzhou', iso2: 'CN', lat: 23.129, lon: 113.264, aliases: ['Canton'] },
  { name: 'Shenzhen', iso2: 'CN', lat: 22.543, lon: 114.058 },
  { name: 'Chengdu', iso2: 'CN', lat: 30.573, lon: 104.067 },
  { name: "Xi'an", iso2: 'CN', lat: 34.342, lon: 108.940, aliases: ['Xian'] },
  { name: 'Chongqing', iso2: 'CN', lat: 29.563, lon: 106.552 },
  { name: 'Hangzhou', iso2: 'CN', lat: 30.274, lon: 120.155 },

  // Japan
  { name: 'Osaka', iso2: 'JP', lat: 34.694, lon: 135.502 },
  { name: 'Kyoto', iso2: 'JP', lat: 35.012, lon: 135.768 },
  { name: 'Sapporo', iso2: 'JP', lat: 43.062, lon: 141.355 },
  { name: 'Yokohama', iso2: 'JP', lat: 35.444, lon: 139.638 },
  { name: 'Hiroshima', iso2: 'JP', lat: 34.385, lon: 132.455 },
  { name: 'Fukuoka', iso2: 'JP', lat: 33.590, lon: 130.402 },
  { name: 'Nagoya', iso2: 'JP', lat: 35.181, lon: 136.906 },

  // Ukraine
  { name: 'Sevastopol', iso2: 'UA', lat: 44.617, lon: 33.525 },
  { name: 'Simferopol', iso2: 'UA', lat: 44.952, lon: 34.102 },
  { name: 'Odesa', iso2: 'UA', lat: 46.483, lon: 30.723, aliases: ['Odessa'] },
  { name: 'Lviv', iso2: 'UA', lat: 49.840, lon: 24.030, aliases: ['Lvov'] },
  { name: 'Kharkiv', iso2: 'UA', lat: 49.994, lon: 36.230, aliases: ['Kharkov'] },
  { name: 'Dnipro', iso2: 'UA', lat: 48.465, lon: 35.046, aliases: ['Dnipropetrovsk'] },

  // Morocco
  { name: 'Casablanca', iso2: 'MA', lat: 33.573, lon: -7.590 },
  { name: 'Marrakech', iso2: 'MA', lat: 31.630, lon: -7.981, aliases: ['Marrakesh'] },
  { name: 'Fez', iso2: 'MA', lat: 34.033, lon: -5.000, aliases: ['Fes'] },
  { name: 'Tangier', iso2: 'MA', lat: 35.759, lon: -5.834, aliases: ['Tangiers'] },
  { name: 'Agadir', iso2: 'MA', lat: 30.428, lon: -9.598 },

  // Australia & New Zealand
  { name: 'Sydney', iso2: 'AU', lat: -33.869, lon: 151.209 },
  { name: 'Melbourne', iso2: 'AU', lat: -37.814, lon: 144.963 },
  { name: 'Brisbane', iso2: 'AU', lat: -27.470, lon: 153.026 },
  { name: 'Perth', iso2: 'AU', lat: -31.951, lon: 115.861 },
  { name: 'Auckland', iso2: 'NZ', lat: -36.849, lon: 174.763 },
  { name: 'Queenstown', iso2: 'NZ', lat: -45.031, lon: 168.663 },

  // Canada
  { name: 'Toronto', iso2: 'CA', lat: 43.653, lon: -79.383 },
  { name: 'Vancouver', iso2: 'CA', lat: 49.283, lon: -123.121 },
  { name: 'Montreal', iso2: 'CA', lat: 45.502, lon: -73.567, aliases: ['Montréal'] },
  { name: 'Calgary', iso2: 'CA', lat: 51.045, lon: -114.072 },
  { name: 'Quebec City', iso2: 'CA', lat: 46.814, lon: -71.208, aliases: ['Québec City', 'Quebec'] },

  // Brazil
  { name: 'Rio de Janeiro', iso2: 'BR', lat: -22.907, lon: -43.173, aliases: ['Rio'] },
  { name: 'São Paulo', iso2: 'BR', lat: -23.551, lon: -46.633, aliases: ['Sao Paulo'] },
  { name: 'Salvador', iso2: 'BR', lat: -12.971, lon: -38.501 },
  { name: 'Manaus', iso2: 'BR', lat: -3.119, lon: -60.022 },

  // Europe
  { name: 'Istanbul', iso2: 'TR', lat: 41.008, lon: 28.978, aliases: ['Constantinople'] },
  { name: 'Izmir', iso2: 'TR', lat: 38.424, lon: 27.143 },
  { name: 'Antalya', iso2: 'TR', lat: 36.897, lon: 30.713 },
  { name: 'Munich', iso2: 'DE', lat: 48.135, lon: 11.582, aliases: ['München', 'Muenchen'] },
  { name: 'Hamburg', iso2: 'DE', lat: 53.551, lon: 9.994 },
  { name: 'Frankfurt', iso2: 'DE', lat: 50.111, lon: 8.682 },
  { name: 'Cologne', iso2: 'DE', lat: 50.938, lon: 6.960, aliases: ['Köln', 'Koln'] },
  { name: 'Milan', iso2: 'IT', lat: 45.464, lon: 9.190, aliases: ['Milano'] },
  { name: 'Venice', iso2: 'IT', lat: 45.441, lon: 12.316, aliases: ['Venezia'] },
  { name: 'Florence', iso2: 'IT', lat: 43.770, lon: 11.256, aliases: ['Firenze'] },
  { name: 'Naples', iso2: 'IT', lat: 40.852, lon: 14.268, aliases: ['Napoli'] },
  { name: 'Palermo', iso2: 'IT', lat: 38.116, lon: 13.361 },
  { name: 'Barcelona', iso2: 'ES', lat: 41.387, lon: 2.169 },
  { name: 'Seville', iso2: 'ES', lat: 37.389, lon: -5.984, aliases: ['Sevilla'] },
  { name: 'Valencia', iso2: 'ES', lat: 39.470, lon: -0.376 },
  { name: 'Bilbao', iso2: 'ES', lat: 43.263, lon: -2.935 },
  { name: 'Lyon', iso2: 'FR', lat: 45.764, lon: 4.836 },
  { name: 'Marseille', iso2: 'FR', lat: 43.297, lon: 5.370 },
  { name: 'Nice', iso2: 'FR', lat: 43.710, lon: 7.262 },
  { name: 'Bordeaux', iso2: 'FR', lat: 44.838, lon: -0.579 },
  { name: 'Manchester', iso2: 'GB', lat: 53.481, lon: -2.243 },
  { name: 'Edinburgh', iso2: 'GB', lat: 55.953, lon: -3.188 },
  { name: 'Glasgow', iso2: 'GB', lat: 55.864, lon: -4.252 },
  { name: 'Liverpool', iso2: 'GB', lat: 53.408, lon: -2.992 },
  { name: 'Belfast', iso2: 'GB', lat: 54.597, lon: -5.930 },
  { name: 'St. Petersburg', iso2: 'RU', lat: 59.934, lon: 30.335, aliases: ['Saint Petersburg', 'St Petersburg', 'Leningrad'] },
  { name: 'Novosibirsk', iso2: 'RU', lat: 55.008, lon: 82.936 },
  { name: 'Vladivostok', iso2: 'RU', lat: 43.116, lon: 131.886 },
  { name: 'Zurich', iso2: 'CH', lat: 47.377, lon: 8.542, aliases: ['Zürich'] },
  { name: 'Geneva', iso2: 'CH', lat: 46.204, lon: 6.143, aliases: ['Genève'] },
  { name: 'Basel', iso2: 'CH', lat: 47.559, lon: 7.589 },
  { name: 'Rotterdam', iso2: 'NL', lat: 51.924, lon: 4.478 },
  { name: 'Antwerp', iso2: 'BE', lat: 51.219, lon: 4.402, aliases: ['Antwerpen'] },
  { name: 'Kraków', iso2: 'PL', lat: 50.065, lon: 19.945, aliases: ['Krakow', 'Cracow'] },
  { name: 'Gdańsk', iso2: 'PL', lat: 54.352, lon: 18.647, aliases: ['Gdansk'] },
  { name: 'Thessaloniki', iso2: 'GR', lat: 40.640, lon: 22.944, aliases: ['Salonika'] },
  { name: 'Porto', iso2: 'PT', lat: 41.158, lon: -8.629, aliases: ['Oporto'] },
  { name: 'Gothenburg', iso2: 'SE', lat: 57.709, lon: 11.975, aliases: ['Göteborg', 'Goteborg'] },
  { name: 'Malmö', iso2: 'SE', lat: 55.605, lon: 13.004, aliases: ['Malmo'] },
  { name: 'Aarhus', iso2: 'DK', lat: 56.163, lon: 10.204 },
  { name: 'Bergen', iso2: 'NO', lat: 60.391, lon: 5.322 },

  // Middle East & Africa
  { name: 'Dubai', iso2: 'AE', lat: 25.205, lon: 55.271 },
  { name: 'Abu Dhabi', iso2: 'AE', lat: 24.454, lon: 54.377 },
  { name: 'Mecca', iso2: 'SA', lat: 21.423, lon: 39.826, aliases: ['Makkah'] },
  { name: 'Medina', iso2: 'SA', lat: 24.467, lon: 39.611, aliases: ['Madinah'] },
  { name: 'Jeddah', iso2: 'SA', lat: 21.486, lon: 39.193, aliases: ['Jidda'] },
  { name: 'Alexandria', iso2: 'EG', lat: 31.200, lon: 29.919 },
  { name: 'Luxor', iso2: 'EG', lat: 25.687, lon: 32.640 },
  { name: 'Aswan', iso2: 'EG', lat: 24.089, lon: 32.899 },
  { name: 'Lagos', iso2: 'NG', lat: 6.524, lon: 3.379 },
  { name: 'Kano', iso2: 'NG', lat: 12.002, lon: 8.592 },
  { name: 'Johannesburg', iso2: 'ZA', lat: -26.204, lon: 28.047, aliases: ['Joburg'] },
  { name: 'Cape Town', iso2: 'ZA', lat: -33.925, lon: 18.424 },
  { name: 'Durban', iso2: 'ZA', lat: -29.859, lon: 31.022 },
  { name: 'Mombasa', iso2: 'KE', lat: -4.043, lon: 39.668 },
  { name: 'Zanzibar', iso2: 'TZ', lat: -6.165, lon: 39.203, aliases: ['Zanzibar City', 'Stone Town'] },
  { name: 'Douala', iso2: 'CM', lat: 4.051, lon: 9.768 },
  { name: 'Kumasi', iso2: 'GH', lat: 6.688, lon: -1.624 },
  { name: 'Abidjan', iso2: 'CI', lat: 5.360, lon: -4.008 },

  // Asia & Americas
  { name: 'Karachi', iso2: 'PK', lat: 24.861, lon: 67.001 },
  { name: 'Lahore', iso2: 'PK', lat: 31.520, lon: 74.359 },
  { name: 'Chittagong', iso2: 'BD', lat: 22.357, lon: 91.783, aliases: ['Chattogram'] },
  { name: 'Ho Chi Minh City', iso2: 'VN', lat: 10.823, lon: 106.630, aliases: ['Saigon', 'HCMC'] },
  { name: 'Da Nang', iso2: 'VN', lat: 16.054, lon: 108.202 },
  { name: 'Chiang Mai', iso2: 'TH', lat: 18.788, lon: 98.985 },
  { name: 'Phuket', iso2: 'TH', lat: 7.880, lon: 98.392 },
  { name: 'Surabaya', iso2: 'ID', lat: -7.257, lon: 112.752 },
  { name: 'Bali', iso2: 'ID', lat: -8.409, lon: 115.189, aliases: ['Denpasar'] },
  { name: 'Yogyakarta', iso2: 'ID', lat: -7.796, lon: 110.369, aliases: ['Jogja'] },
  { name: 'Cebu', iso2: 'PH', lat: 10.316, lon: 123.885, aliases: ['Cebu City'] },
  { name: 'Davao', iso2: 'PH', lat: 7.191, lon: 125.455, aliases: ['Davao City'] },
  { name: 'Penang', iso2: 'MY', lat: 5.414, lon: 100.333, aliases: ['George Town'] },
  { name: 'Busan', iso2: 'KR', lat: 35.180, lon: 129.076, aliases: ['Pusan'] },
  { name: 'Jeju', iso2: 'KR', lat: 33.499, lon: 126.531, aliases: ['Jeju City', 'Jeju Island'] },
  { name: 'Almaty', iso2: 'KZ', lat: 43.222, lon: 76.851, aliases: ['Alma-Ata'] },
  { name: 'Shymkent', iso2: 'KZ', lat: 42.342, lon: 69.590 },
  { name: 'Samarkand', iso2: 'UZ', lat: 39.654, lon: 66.960 },
  { name: 'Bukhara', iso2: 'UZ', lat: 39.775, lon: 64.429 },
  { name: 'Medellín', iso2: 'CO', lat: 6.244, lon: -75.581, aliases: ['Medellin'] },
  { name: 'Cartagena', iso2: 'CO', lat: 10.391, lon: -75.479 },
  { name: 'Guadalajara', iso2: 'MX', lat: 20.660, lon: -103.350 },
  { name: 'Monterrey', iso2: 'MX', lat: 25.687, lon: -100.316 },
  { name: 'Cancún', iso2: 'MX', lat: 21.162, lon: -86.852, aliases: ['Cancun'] },
  { name: 'Cusco', iso2: 'PE', lat: -13.532, lon: -71.967, aliases: ['Cuzco'] },
  { name: 'Guayaquil', iso2: 'EC', lat: -2.171, lon: -79.922 },
  { name: 'Valparaíso', iso2: 'CL', lat: -33.047, lon: -71.613, aliases: ['Valparaiso'] },
  { name: 'Córdoba', iso2: 'AR', lat: -31.420, lon: -64.189, aliases: ['Cordoba'] },
  { name: 'Rosario', iso2: 'AR', lat: -32.944, lon: -60.651 }
];

// Neutral searchable entries for UN-listed non-self-governing / disputed territories
const DISPUTED_TERRITORIES = [
  {
    id: 'EH',
    name: 'Western Sahara',
    subtitle: 'Disputed Territory · UN Non-Self-Governing (Laayoune / Dakhla)',
    lat: 24.5,
    lon: -13.0,
    distance: 16.5,
    toastTitle: 'Western Sahara — Disputed Territory',
    toastSubtitle: 'UN-listed non-self-governing territory',
    terms: [
      'western sahara',
      'sahrawi',
      'laayoune',
      'el aaiun',
      'el aaiún',
      'dakhla',
      'smara',
      'boujdour',
      'aousserd'
    ]
  }
];

// Curated English exonym aliases for Natural Earth Admin-1 subdivisions:
// normalized exonym -> [localNamePatternOrList, iso2, displayEnglishName]
const ADMIN1_EXONYMS = {
  // Germany
  bavaria: ['Bayern', 'DE', 'Bavaria'],
  saxony: ['Sachsen', 'DE', 'Saxony'],
  'lower saxony': ['Niedersachsen', 'DE', 'Lower Saxony'],
  hesse: ['Hessen', 'DE', 'Hesse'],
  'north rhine-westphalia': ['Nordrhein-Westfalen', 'DE', 'North Rhine-Westphalia'],
  'north rhine westphalia': ['Nordrhein-Westfalen', 'DE', 'North Rhine-Westphalia'],
  'rhineland-palatinate': ['Rheinland-Pfalz', 'DE', 'Rhineland-Palatinate'],
  'rhineland palatinate': ['Rheinland-Pfalz', 'DE', 'Rhineland-Palatinate'],
  thuringia: ['Thüringen', 'DE', 'Thuringia'],
  'baden-wurttemberg': ['Baden-Württemberg', 'DE', 'Baden-Württemberg'],
  'baden wurttemberg': ['Baden-Württemberg', 'DE', 'Baden-Württemberg'],
  // Italy
  sicily: ['Sicilia', 'IT', 'Sicily'],
  lombardy: ['Lombardia', 'IT', 'Lombardy'],
  tuscany: ['Toscana', 'IT', 'Tuscany'],
  sardinia: ['Sardegna', 'IT', 'Sardinia'],
  piedmont: ['Piemonte', 'IT', 'Piedmont'],
  apulia: ['Puglia', 'IT', 'Apulia'],
  latium: ['Lazio', 'IT', 'Latium'],
  venetia: ['Veneto', 'IT', 'Venetia'],
  // Spain
  catalonia: [['Catalonia', 'Cataluña', 'Catalunya', 'Barcelona'], 'ES', 'Catalonia'],
  catalunya: [['Catalonia', 'Cataluña', 'Catalunya', 'Barcelona'], 'ES', 'Catalonia'],
  cataluna: [['Catalonia', 'Cataluña', 'Catalunya', 'Barcelona'], 'ES', 'Catalonia'],
  andalusia: [['Andalusia', 'Andalucía', 'Sevilla'], 'ES', 'Andalusia'],
  andalucia: [['Andalusia', 'Andalucía', 'Sevilla'], 'ES', 'Andalusia'],
  'basque country': [['Basque Country', 'País Vasco', 'Bizkaia'], 'ES', 'Basque Country'],
  euskadi: [['Basque Country', 'País Vasco', 'Bizkaia'], 'ES', 'Basque Country'],
  'pais vasco': [['Basque Country', 'País Vasco', 'Bizkaia'], 'ES', 'Basque Country'],
  valencia: [['Valencian Community', 'Comunidad Valenciana', 'Valencia'], 'ES', 'Valencian Community'],
  'balearic islands': [['Balearic Islands', 'Islas Baleares', 'Baleares'], 'ES', 'Balearic Islands'],
  mallorca: [['Balearic Islands', 'Islas Baleares', 'Baleares'], 'ES', 'Balearic Islands'],
  ibiza: [['Balearic Islands', 'Islas Baleares', 'Baleares'], 'ES', 'Balearic Islands'],
  'canary islands': [['Canary Islands', 'Islas Canarias', 'Santa Cruz de Tenerife', 'Las Palmas'], 'ES', 'Canary Islands'],
  tenerife: [['Canary Islands', 'Islas Canarias', 'Santa Cruz de Tenerife', 'Las Palmas'], 'ES', 'Canary Islands'],
  navarre: [['Navarre', 'Navarra'], 'ES', 'Navarre'],
  navarra: [['Navarre', 'Navarra'], 'ES', 'Navarre'],
  aragon: [['Aragon', 'Aragón', 'Zaragoza'], 'ES', 'Aragon'],
  // France
  brittany: ['Bretagne', 'FR', 'Brittany'],
  normandy: ['Normandie', 'FR', 'Normandy'],
  corsica: ['Corse', 'FR', 'Corsica'],
  burgundy: ['Bourgogne', 'FR', 'Burgundy'],
  provence: ['Provence', 'FR', 'Provence'],
  'ile-de-france': ['Île-de-France', 'FR', 'Île-de-France'],
  'paris region': ['Île-de-France', 'FR', 'Île-de-France'],
  // Belgium, Greece, Austria, Switzerland, Czechia, Romania, China, Japan, India, Ukraine
  flanders: [['Vlaanderen', 'East Flanders', 'Flemish Brabant'], 'BE', 'Flanders'],
  wallonia: [['Wallonie', 'Walloon Brabant', 'Namur'], 'BE', 'Wallonia'],
  crete: ['Kriti', 'GR', 'Crete'],
  peloponnese: ['Peloponnisos', 'GR', 'Peloponnese'],
  vienna: ['Wien', 'AT', 'Vienna'],
  tyrol: ['Tirol', 'AT', 'Tyrol'],
  styria: ['Steiermark', 'AT', 'Styria'],
  carinthia: ['Kärnten', 'AT', 'Carinthia'],
  zurich: ['Zürich', 'CH', 'Zurich'],
  geneva: ['Genève', 'CH', 'Geneva'],
  prague: [['Praha', 'Prague'], 'CZ', 'Prague'],
  praha: [['Praha', 'Prague'], 'CZ', 'Prague'],
  bohemia: ['Středočeský', 'CZ', 'Bohemia'],
  moravia: ['Jihomoravský', 'CZ', 'Moravia'],
  transylvania: ['Cluj', 'RO', 'Transylvania'],
  tibet: ['Xizang', 'CN', 'Tibet'],
  'inner mongolia': [['Nei Mongol', 'Inner Mongol'], 'CN', 'Inner Mongolia'],
  hokkaido: ['Hokkaidō', 'JP', 'Hokkaido'],
  kyoto: ['Kyōto', 'JP', 'Kyoto'],
  osaka: ['Ōsaka', 'JP', 'Osaka'],
  tokyo: [['Tōkyō', 'Tokyo'], 'JP', 'Tokyo'],
  kashmir: ['Jammu and Kashmir', 'IN', 'Kashmir'],
  crimea: ['Crimea', 'UA', 'Crimea']
};

function getLandmarkIcon(cat) {
  const c = String(cat || '').toLowerCase();
  if (c.includes('natural') || c.includes('mountain') || c.includes('peak') || c.includes('park') || c.includes('reef') || c.includes('fall') || c.includes('desert')) return '🏔';
  if (c.includes('sacred') || c.includes('temple') || c.includes('shrine') || c.includes('mosque') || c.includes('church')) return '🕌';
  if (c.includes('ancient') || c.includes('ruin') || c.includes('archaeo') || c.includes('pyramid')) return '🏺';
  if (c.includes('modern') || c.includes('bridge') || c.includes('tower') || c.includes('engineer')) return '🌉';
  if (c.includes('palace') || c.includes('castle') || c.includes('fort')) return '🏰';
  return '🏛';
}

function formatLandmarkCoords(lat, lon) {
  const la = Number(lat);
  const lo = Number(lon);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return '';
  return `${Math.abs(la).toFixed(2)}°${la >= 0 ? 'N' : 'S'}, ${Math.abs(lo).toFixed(2)}°${lo >= 0 ? 'E' : 'W'}`;
}

function extractCountryLandmarksForSearch(country) {
  const entries = [];
  const seen = new Map();

  const addEntry = (label, landmarkIndex = -1, displayLabel = null) => {
    const clean = String(label || '').trim();
    if (!clean) return;
    const norm = normalizeSearchText(clean);
    if (!norm) return;
    const resolvedIdx = Number.isInteger(landmarkIndex) && landmarkIndex >= 0 ? landmarkIndex : -1;
    const existingPos = seen.get(norm);
    if (existingPos !== undefined) {
      // Upgrade an unindexed entry (-1) if we have a real indexed 3D landmark
      if (entries[existingPos].landmarkIndex < 0 && resolvedIdx >= 0) {
        entries[existingPos].landmarkIndex = resolvedIdx;
        if (displayLabel) entries[existingPos].label = displayLabel;
      }
      return;
    }
    seen.set(norm, entries.length);
    entries.push({ label: displayLabel || clean, norm, landmarkIndex: resolvedIdx });
  };

  // 1. Index real country.landmarks entries FIRST with their exact 0-based landmarkIndex
  const realLandmarks = [];
  if (Array.isArray(country?.landmarks)) {
    country.landmarks.forEach((lm, idx) => {
      const name = lm && typeof lm === 'object' ? String(lm.name || '').trim() : (typeof lm === 'string' ? lm.trim() : '');
      if (!name) return;
      const normName = normalizeSearchText(name);
      realLandmarks.push({ idx, name, norm: normName });
      addEntry(name, idx, name);
      if (lm && typeof lm === 'object' && lm.altName) {
        addEntry(lm.altName, idx, name);
      }
      // Also index sub-segments & parenthetical names (e.g., "Taj Mahal", "Uluru", "Ayers Rock", "Mount Fuji")
      for (const seg of name.split(/[&,;/()]+/)) {
        const trimmed = seg.trim();
        if (trimmed.length >= 3) {
          addEntry(trimmed, idx, name);
        }
      }
    });
  }

  const resolveRealLandmarkIndex = (text) => {
    const norm = normalizeSearchText(text);
    if (!norm || norm.length < 3) return -1;
    for (const rl of realLandmarks) {
      if (rl.norm === norm || rl.norm.includes(norm) || norm.includes(rl.norm)) {
        return rl.idx;
      }
    }
    return -1;
  };

  const wonderLandmark = country?.wonder?.landmark || country?.wonders?.landmark;
  if (typeof wonderLandmark === 'string' && wonderLandmark.trim()) {
    addEntry(wonderLandmark, resolveRealLandmarkIndex(wonderLandmark));
    for (const part of wonderLandmark.split(/[&,;/]/)) {
      const trimmed = part.trim();
      if (trimmed.length >= 3) {
        addEntry(trimmed, resolveRealLandmarkIndex(trimmed));
      }
    }
  }
  const photoTitle = country?.media?.photoTitle;
  if (typeof photoTitle === 'string' && photoTitle.trim()) {
    addEntry(photoTitle, resolveRealLandmarkIndex(photoTitle));
  }
  const unesco = country?.wonder?.unesco;
  if (typeof unesco === 'string' && unesco.trim()) {
    addEntry(unesco, resolveRealLandmarkIndex(unesco));
  }
  return entries;
}

function getFlagMarkup(flagsMap, iso2) {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
  if (raw.trim().startsWith('<svg')) return raw;
  if (raw.startsWith('data:image/')) {
    return `<img src="${raw}" alt="" class="flag-img-inner" />`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#172c4a"/><text x="15" y="13.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e5b869">${escapeHtml(code || '•')}</text></svg>`;
}

function normalizeLensConfigs(lensConfigs) {
  if (!lensConfigs) return DEFAULT_LENS_CONFIGS;
  const defaultsById = new Map(DEFAULT_LENS_CONFIGS.map((l) => [l.id, l]));
  const rawList = Array.isArray(lensConfigs)
    ? lensConfigs
    : Object.entries(lensConfigs).map(([id, cfg]) => ({ id, ...cfg }));

  if (!rawList.length) return DEFAULT_LENS_CONFIGS;

  return rawList.map((item) => {
    const id = String(item.id || item.key || 'satellite').toLowerCase();
    const def = defaultsById.get(id) || {};
    const legendRaw = Array.isArray(item.legend) ? item.legend : (def.legend || []);
    const legend = legendRaw.map((sw) => ({
      id: sw.id || '',
      color: sw.color || sw.hex || '#e5b869',
      label: sw.label || sw.name || '',
      pattern: sw.pattern || ''
    })).filter((sw) => sw.label);
    if (id === 'political' && !legend.some((sw) => sw.pattern === 'disputed' || sw.id === 'disputed')) {
      legend.push({ id: 'disputed', color: '#8c96a6', label: 'Disputed Territory', pattern: 'disputed' });
    }
    return {
      id,
      label: item.label || item.name || def.label || id,
      icon: item.icon || def.icon || '◈',
      description: item.description || def.description || '',
      legend
    };
  });
}

function getCountryInstrumentsText(country) {
  const list = Array.isArray(country?.music?.instruments)
    ? country.music.instruments
    : Array.isArray(country?.instruments)
      ? country.instruments
      : [];
  return list
    .map((i) => (typeof i === 'string' ? i : (i?.name || i?.id || '')))
    .filter(Boolean);
}

function getCountryCapital(country) {
  if (!country) return '';
  if (Array.isArray(country.capital)) return country.capital[0] || '';
  return String(country.capital || '');
}

function getCountryLanguage(country) {
  if (!country) return '';
  if (country.greeting?.languageName) return country.greeting.languageName;
  if (country.greeting?.language) return country.greeting.language;
  if (Array.isArray(country.languages)) {
    const first = country.languages[0];
    return typeof first === 'string' ? first : (first?.name || '');
  }
  return String(country.language || '');
}

export class AtlasUI {
  constructor(rootEl, {
    countries = [],
    flagsMap = {},
    lensConfigs = null,
    ethnoAudio = null,
    onSelectCountry = null,
    onSetLens = null,
    onLensAudio = null,
    onSetDepth = null,
    onCycleSunMode = null,
    onToggleFog = null,
    onToggleRadioSpin = null,
    onOpenPassport = null,
    onOpenQuests = null,
    onOpenExpeditions = null,
    onSurpriseDestination = null,
    onCompareActive = null,
    onToggleTour = null,
    onToggleMute = null,
    onZoomIn = null,
    onZoomOut = null,
    onResetView = null
  } = {}) {
    this.rootEl = rootEl;
    this.countries = Array.isArray(countries) ? countries : Object.values(countries || {});
    this.flagsMap = flagsMap || {};
    this.lensConfigs = normalizeLensConfigs(lensConfigs);
    this.ethnoAudio = ethnoAudio || null;

    this.callbacks = {
      onSelectCountry,
      onSetLens,
      onLensAudio,
      onSetDepth,
      onCycleSunMode,
      onToggleFog,
      onToggleRadioSpin,
      onOpenPassport,
      onOpenQuests,
      onOpenExpeditions,
      onSurpriseDestination,
      onCompareActive,
      onToggleTour,
      onToggleMute,
      onZoomIn,
      onZoomOut,
      onResetView
    };

    this._state = {
      depth: 'navigator',
      lens: 'satellite',
      sunMode: 'live',
      fog: false,
      radio: false,
      radioCountry: null,
      tour: false,
      muted: false,
      questActive: false,
      expeditionActive: false,
      spotlightOpen: false,
      compareOpen: false,
      visitedCount: 0,
      totalCount: this.countries.length || 197,
      rankName: 'Armchair Traveler'
    };

    this._searchMatches = [];
    this._searchActiveIdx = -1;
    this._lensesOpen = false;
    this._toolsOpen = false;
    this._shortcutsOpen = false;
    this._spotlightState = null;
    this._lastPointerWasTouch = false;
    this._onDocumentPointerMove = null;
    this._welcomeHideTimer = null;
    this._welcomeDismissed = this._readWelcomeDismissed() || this._hasBlockingOverlayOpen();

    // Reverse lookup of search aliases per ISO2
    this._aliasesByIso2 = new Map();
    for (const [alias, codes] of Object.entries(SEARCH_ALIASES)) {
      const list = Array.isArray(codes) ? codes : [codes];
      for (const code of list) {
        const iso = String(code).toUpperCase();
        if (!this._aliasesByIso2.has(iso)) this._aliasesByIso2.set(iso, []);
        this._aliasesByIso2.get(iso).push(alias);
      }
    }

    this._searchIndex = this.countries.map((c) => {
      const iso2 = String(c.iso2 || '').toUpperCase();
      const cap = getCountryCapital(c);
      const lang = getCountryLanguage(c);
      const insts = getCountryInstrumentsText(c);
      const endonym = c.nativeName || c.endonym || '';
      const romEndonym = c.romanizedEndonym || '';
      const aliases = this._aliasesByIso2.get(iso2) || [];
      const landmarks = extractCountryLandmarksForSearch(c);
      return {
        country: c,
        iso2,
        name: String(c.name || ''),
        nameNorm: normalizeSearchText(c.name || ''),
        officialNorm: normalizeSearchText(c.officialName || ''),
        endonym,
        endonymNorm: normalizeSearchText(endonym),
        romEndonymNorm: normalizeSearchText(romEndonym),
        capital: cap,
        capitalNorm: normalizeSearchText(cap),
        lang,
        langNorm: normalizeSearchText(lang),
        instruments: insts,
        instrumentsNorm: normalizeSearchText(insts.join(' ')),
        aliases,
        landmarks
      };
    });

    this._searchItemByIso2 = new Map(this._searchIndex.map((item) => [item.iso2, item]));

    this._majorCitiesIndex = MAJOR_CITIES.map((city) => {
      const iso2 = String(city.iso2 || '').toUpperCase();
      const countryEntry = this._searchItemByIso2.get(iso2);
      if (!countryEntry) return null;
      const aliases = Array.isArray(city.aliases) ? city.aliases : [];
      return {
        cityName: city.name,
        nameNorm: normalizeSearchText(city.name),
        iso2,
        lat: city.lat,
        lon: city.lon,
        country: countryEntry.country,
        countryCapitalNorm: countryEntry.capitalNorm,
        aliases: aliases.map((label) => ({ label, norm: normalizeSearchText(label) }))
      };
    }).filter(Boolean);

    this._disputedIndex = DISPUTED_TERRITORIES.map((disp) => ({
      ...disp,
      nameNorm: normalizeSearchText(disp.name),
      termsNorm: disp.terms.map((t) => normalizeSearchText(t))
    }));

    this._admin1Index = [];
    this._admin1ExonymIndex = [];
    this._loadAdmin1Index();

    this._render();
    this._bindEvents();
    this.setDepthUI(this._state.depth);
    this.setLensUI(this._state.lens);
    this.setSunModeUI(this._state.sunMode);
    this.updatePassportBadge(0, this._state.totalCount, this._state.rankName);
    this.syncHudStateClasses();
    document.body.classList.toggle('welcome-visible', !this._welcomeDismissed);
  }

  _readWelcomeDismissed() {
    try {
      return typeof window !== 'undefined' && window.sessionStorage?.getItem(WELCOME_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  }

  _hasBlockingOverlayOpen() {
    if (typeof document === 'undefined') return false;
    const cls = document.body?.classList;
    if (
      cls?.contains('dossier-open') ||
      cls?.contains('quest-active') ||
      cls?.contains('expedition-active') ||
      cls?.contains('spotlight-open') ||
      cls?.contains('compare-open') ||
      cls?.contains('shortcuts-open')
    ) {
      return true;
    }
    return Boolean(
      document.querySelector(
        '#dossier-root.is-open, #quest-banner-root .quest-banner, #quest-banner-root .expedition-card, #quest-banner-root .tour-card, #modal-root .atlas-modal-backdrop'
      )
    );
  }

  _playLensAudio(lensId) {
    if (this._state.muted) return;
    if (typeof this.callbacks.onLensAudio === 'function') {
      this.callbacks.onLensAudio(lensId);
      return;
    }
    if (typeof this.ethnoAudio?.playUiSound === 'function') {
      this.ethnoAudio.playUiSound('lens');
    } else if (typeof this.ethnoAudio?.playLensSwitch === 'function') {
      this.ethnoAudio.playLensSwitch();
    }
  }

  _playUiTick() {
    if (this._state.muted) return;
    if (typeof this.ethnoAudio?.playUiTick === 'function') {
      this.ethnoAudio.playUiTick();
    } else if (typeof this.ethnoAudio?.playUiSound === 'function') {
      this.ethnoAudio.playUiSound('tick');
    }
  }

  _triggerSurprise() {
    this.dismissWelcome();
    this.closeShortcuts();
    this._closeAllPopovers();
    this.hideToast();
    if (typeof this.callbacks.onSurpriseDestination === 'function') {
      this.callbacks.onSurpriseDestination();
    } else if (this.countries.length && typeof this.callbacks.onSelectCountry === 'function') {
      const pick = this.countries[Math.floor(Math.random() * this.countries.length)];
      if (pick?.iso2) this.callbacks.onSelectCountry(pick.iso2);
    }
  }

  _triggerExpeditions() {
    this.dismissWelcome();
    this.closeShortcuts();
    this._closeAllPopovers();
    this.hideToast();
    if (typeof this.callbacks.onOpenExpeditions === 'function') {
      this.callbacks.onOpenExpeditions();
    } else {
      this.callbacks.onOpenQuests?.();
    }
  }

  _render() {
    if (!this.rootEl) return;

    this.rootEl.innerHTML = `
      <!-- Top Floating Cartographic Header Bar -->
      <header id="atlas-topbar" class="atlas-topbar" role="banner">
        <div class="atlas-brand" title="Living World Atlas">
          <span class="atlas-brand-emblem" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13.5" stroke="#e5b869" stroke-width="1.5"/>
              <ellipse cx="16" cy="16" rx="6.5" ry="13.5" stroke="#38d9c0" stroke-width="1.1" stroke-opacity="0.8"/>
              <path d="M3 16h26M6 10.2c6.5 2 13.5 2 20 0M6 21.8c6.5-2 13.5-2 20 0" stroke="#e5b869" stroke-width="1" stroke-opacity="0.65"/>
              <circle cx="16" cy="16" r="2.2" fill="#e5b869"/>
            </svg>
          </span>
          <div class="atlas-brand-text">
            <span class="atlas-brand-title">Living World Atlas</span>
            <span class="atlas-rank-pill" data-role="rank-pill">Armchair Traveler</span>
          </div>
        </div>

        <!-- Instant Search -->
        <div class="atlas-search-wrap">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input
            id="atlas-search"
            type="search"
            class="atlas-search-input"
            placeholder="Search country, city, landmark…"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="search"
            aria-label="Search countries, capitals, landmarks, languages, or instruments"
          />
          <button type="button" class="search-clear-btn" data-action="clear-search" aria-label="Clear search" hidden>×</button>
          <div class="atlas-search-results" data-role="search-results" role="listbox" hidden></div>
        </div>

        <!-- 3-Tier Depth Segmented Pill -->
        <div class="depth-segmented" role="group" aria-label="Educational depth tier">
          <button type="button" class="depth-btn" data-depth="explorer">Explorer</button>
          <button type="button" class="depth-btn" data-depth="navigator">Navigator</button>
          <button type="button" class="depth-btn" data-depth="scholar">Scholar</button>
        </div>

        <!-- Action Pills -->
        <div class="atlas-actions">
          <div class="atlas-popover-anchor">
            <button type="button" class="hud-pill-btn" data-action="toggle-lenses" aria-expanded="false" aria-haspopup="true" title="Data Lenses">
              <span class="pill-icon" data-role="lens-btn-icon" aria-hidden="true">🌍</span>
              <span class="pill-label" data-role="lens-btn-label">Lenses</span>
            </button>
            <div class="atlas-popover lens-popover" data-role="lens-popover" hidden>
              <div class="popover-eyebrow">CARTOGRAPHIC DATA LENSES</div>
              <div class="lens-list">
                ${this.lensConfigs.map((l) => `
                  <button type="button" class="lens-option-btn" data-lens-id="${escapeHtml(l.id)}">
                    <span class="lens-opt-icon" aria-hidden="true">${escapeHtml(l.icon)}</span>
                    <span class="lens-opt-body">
                      <span class="lens-opt-name">${escapeHtml(l.label)}</span>
                      <span class="lens-opt-desc">${escapeHtml(l.description)}</span>
                    </span>
                    <span class="lens-opt-check" aria-hidden="true">✓</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Secondary tools (inline on Desktop/Landscape, inside Tools popover on Portrait) -->
          <div class="atlas-secondary-tools">
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="cycle-sun" title="Cycle Sun Lighting (Day / Live / Night)" aria-label="Cycle sun lighting">
              <span class="pill-icon" data-role="sun-icon">◐</span>
              <span class="pill-label" data-role="sun-label">Live</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-fog" title="Discovery Fog of War" aria-label="Toggle Fog of War" aria-pressed="false">
              <span class="pill-icon">☁</span>
              <span class="pill-label">Fog</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-radio" title="Radio Spin Cultural Tuner" aria-label="Toggle Radio Spin Mode" aria-pressed="false">
              <span class="pill-icon">📻</span>
              <span class="pill-label">Radio</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-tour" title="Guided World Tour" aria-label="Toggle Guided World Tour" aria-pressed="false">
              <span class="pill-icon">✈</span>
              <span class="pill-label">Tour</span>
            </button>
            <button type="button" class="hud-pill-btn is-icon-only" data-action="toggle-mute" title="Mute / Unmute Audio" aria-label="Mute or unmute audio" aria-pressed="false">
              <span class="pill-icon" data-role="mute-icon">🔊</span>
            </button>
          </div>

          <button type="button" class="hud-pill-btn is-accent-gold" data-action="open-passport" title="World Passport & Stamp Book">
            <span class="pill-icon" aria-hidden="true">🛂</span>
            <span class="pill-label is-passport-lbl">Passport</span>
            <span class="passport-count-badge" data-role="passport-badge">0/197</span>
          </button>

          <button type="button" class="hud-pill-btn is-accent-teal" data-action="open-quests" title="Discovery Quests & Trails">
            <span class="pill-icon" aria-hidden="true">🧭</span>
            <span class="pill-label is-quests-lbl">Quests</span>
          </button>

          <!-- Portrait Tools Overflow Trigger (<= 860px only) -->
          <div class="atlas-popover-anchor atlas-tools-anchor">
            <button type="button" class="hud-pill-btn atlas-tools-toggle" data-action="toggle-tools" aria-expanded="false" aria-haspopup="true" aria-label="Atlas tools menu" title="Tools">
              <span class="pill-icon">☰</span>
            </button>
            <div class="atlas-popover tools-popover" data-role="tools-popover" hidden>
              <div class="popover-eyebrow">GLOBE CONTROLS</div>
              <div class="tools-popover-list">
                <button type="button" class="tools-item-btn" data-action="cycle-sun">
                  <span class="pill-icon" data-role="sun-icon-m">◐</span>
                  <span>Sun Lighting: <strong data-role="sun-label-m">Live</strong></span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-fog">
                  <span class="pill-icon">☁</span>
                  <span>Fog of War</span>
                  <span class="tools-state-pill" data-role="fog-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-radio">
                  <span class="pill-icon">📻</span>
                  <span>Radio Spin Tuner</span>
                  <span class="tools-state-pill" data-role="radio-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-tour">
                  <span class="pill-icon">✈</span>
                  <span>Guided World Tour</span>
                  <span class="tools-state-pill" data-role="tour-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-mute">
                  <span class="pill-icon" data-role="mute-icon-m">🔊</span>
                  <span data-role="mute-label-m">Sound On</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="tools-surprise">
                  <span class="pill-icon" aria-hidden="true">✨</span>
                  <span>Surprise Destination</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="tools-shortcuts">
                  <span class="pill-icon" aria-hidden="true">⌨</span>
                  <span>Keyboard Shortcuts</span>
                </button>
                <a href="./voyage.html" class="tools-item-btn voyage-mode-link" style="text-decoration:none" title="Launch World Voyage Odyssey (Ship, Balloon &amp; Seaplane)" aria-label="Launch World Voyage Odyssey">
                  <span class="pill-icon" aria-hidden="true">⛵</span>
                  <span>Voyage Odyssey</span>
                  <span class="tools-state-pill">3D</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Floating Hover Tooltip -->
      <div class="atlas-hover-tooltip" data-role="hover-tooltip" hidden aria-hidden="true"></div>

      <!-- Radio Spin Center Crosshair & Live Tuner Pill -->
      <div class="radio-reticle" data-role="radio-reticle" hidden aria-hidden="true">
        <div class="radio-reticle-ring"></div>
        <div class="radio-reticle-cross"></div>
      </div>

      <div class="radio-tuner-pill" data-role="radio-tuner" hidden>
        <div class="radio-tuner-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="radio-tuner-info">
          <span class="radio-tuner-eyebrow">RADIO SPIN TUNER</span>
          <span class="radio-tuner-station" data-role="radio-station">Spin the globe to tune a nation…</span>
        </div>
        <button type="button" class="radio-open-btn" data-action="radio-open-dossier" hidden>Open Dossier</button>
      </div>

      <!-- Cinematic First-Impression Welcome Whisper (compact non-blocking floating pill) -->
      <aside
        class="atlas-welcome-whisper"
        data-role="welcome-whisper"
        role="region"
        aria-label="Welcome to Living World Atlas"
        ${this._welcomeDismissed ? 'hidden aria-hidden="true"' : ''}
      >
        <span class="welcome-whisper-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="#e5b869" stroke-width="1.4"/>
            <polygon points="12,5 14.3,12 12,19 9.7,12" fill="#e5b869" fill-opacity="0.88"/>
            <circle cx="12" cy="12" r="1.4" fill="#09101e"/>
          </svg>
        </span>
        <span class="welcome-whisper-copy">Spin the Earth · Click any nation to hear its voice &amp; music</span>
        <div class="welcome-whisper-actions">
          <button type="button" class="welcome-action-btn is-expedition" data-action="welcome-expedition">
            <span aria-hidden="true">🧭</span>
            <span>Start an Expedition</span>
          </button>
          <button type="button" class="welcome-action-btn is-surprise" data-action="welcome-surprise">
            <span aria-hidden="true">✨</span>
            <span>Surprise Me</span>
          </button>
        </div>
        <button
          type="button"
          class="welcome-dismiss-btn"
          data-action="welcome-dismiss"
          aria-label="Dismiss welcome invitation"
          title="Dismiss"
        >×</button>
      </aside>

      <!-- Bottom-Left Active Lens Legend -->
      <aside class="atlas-lens-legend" data-role="lens-legend" hidden aria-label="Active data lens legend"></aside>

      <!-- Floating Interactive Landmark Spotlight Card -->
      <aside class="landmark-spotlight" data-role="landmark-spotlight" hidden role="dialog" aria-label="Landmark Spotlight"></aside>

      <!-- Bottom-Right Globe Navigation & Quick-Action Controls -->
      <div class="atlas-nav-controls" role="group" aria-label="Globe navigation and quick actions">
        <a href="./voyage.html" class="nav-ctrl-btn voyage-mode-link" style="text-decoration:none" aria-label="Launch World Voyage Odyssey" title="World Voyage Odyssey (Ship, Balloon &amp; Seaplane)">⛵</a>
        <button type="button" class="nav-ctrl-btn is-surprise-btn" data-action="surprise" aria-label="Surprise Destination" title="Surprise Destination (S)">✨</button>
        <button type="button" class="nav-ctrl-btn" data-action="zoom-in" aria-label="Zoom in" title="Zoom In (+)">+</button>
        <button type="button" class="nav-ctrl-btn" data-action="zoom-out" aria-label="Zoom out" title="Zoom Out (−)">−</button>
        <button type="button" class="nav-ctrl-btn" data-action="reset-view" aria-label="Reset globe view" title="Reset North &amp; View">🧭</button>
        <button type="button" class="nav-ctrl-btn is-shortcuts-btn" data-action="shortcuts" aria-label="Keyboard Shortcuts" aria-expanded="false" aria-haspopup="dialog" title="Keyboard Shortcuts (?)">?</button>
      </div>

      <!-- Celebratory Toast Stack -->
      <div class="atlas-toast-stack" data-role="toast-stack" aria-live="polite"></div>

      <!-- Obsidian & Brass Keyboard Shortcuts Modal -->
      <div
        class="atlas-modal-backdrop atlas-shortcuts-backdrop"
        data-role="shortcuts-modal"
        hidden
        role="dialog"
        aria-modal="true"
        aria-labelledby="atlas-shortcuts-title"
      >
        <div class="atlas-modal atlas-shortcuts-modal">
          <div class="modal-header shortcuts-header">
            <div class="shortcuts-title-group">
              <div class="shortcuts-eyebrow">NAVIGATOR'S REFERENCE</div>
              <h2 id="atlas-shortcuts-title" class="shortcuts-title">Keyboard Shortcuts</h2>
            </div>
            <button
              type="button"
              class="modal-close shortcuts-close-btn"
              data-action="close-shortcuts"
              aria-label="Close keyboard shortcuts"
              title="Close (Esc)"
            >×</button>
          </div>
          <div class="shortcuts-body">
            <div class="shortcuts-grid">
              ${KEYBOARD_SHORTCUT_ITEMS.map((item) => `
                <div class="shortcut-row">
                  <span class="shortcut-keys">
                    ${item.keys.map((k, i) => `${i > 0 && item.sep ? `<span class="shortcut-sep">${escapeHtml(item.sep)}</span>` : ''}<kbd class="shortcut-kbd">${escapeHtml(k)}</kbd>`).join('')}
                  </span>
                  <span class="shortcut-desc">${escapeHtml(item.desc)}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="shortcuts-footer">
            <span>Shortcuts pause automatically while typing in Search.</span>
          </div>
        </div>
      </div>
    `;
  }

  _bindEvents() {
    if (!this.rootEl) return;

    const searchInput = this.rootEl.querySelector('#atlas-search');
    const clearBtn = this.rootEl.querySelector('[data-action="clear-search"]');

    searchInput?.addEventListener('input', () => {
      const q = searchInput.value;
      if (clearBtn) clearBtn.hidden = !q;
      this.dismissWelcome();
      this.hideToast();
      this._updateSearch(q);
    });

    searchInput?.addEventListener('focus', () => {
      this.dismissWelcome();
      this.hideToast();
      if (searchInput.value.trim()) this._updateSearch(searchInput.value);
    });

    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this._searchMatches.length) {
          this._searchActiveIdx = (this._searchActiveIdx + 1) % this._searchMatches.length;
          this._highlightSearchItem();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this._searchMatches.length) {
          this._searchActiveIdx = (this._searchActiveIdx - 1 + this._searchMatches.length) % this._searchMatches.length;
          this._highlightSearchItem();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (this._searchMatches.length) {
          const chosen = this._searchMatches[Math.max(0, this._searchActiveIdx)];
          if (chosen) this._pickSearchMatch(chosen);
        } else {
          searchInput.blur();
        }
      } else if (e.key === 'Escape') {
        this._hideSearchResults();
        searchInput.blur();
      }
    });

    clearBtn?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      clearBtn.hidden = true;
      this._hideSearchResults();
    });

    // Depth buttons
    this.rootEl.querySelectorAll('[data-depth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prevDepth = this._state.depth;
        const tier = btn.dataset.depth;
        this.dismissWelcome();
        this.setDepthUI(tier);
        if (tier && tier !== prevDepth) {
          this._playUiTick();
        }
        this.callbacks.onSetDepth?.(tier);
      });
    });

    // Lens popover toggle & items
    this.rootEl.querySelector('[data-action="toggle-lenses"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.dismissWelcome();
      this._setLensesOpen(!this._lensesOpen);
      if (this._lensesOpen) this._setToolsOpen(false);
    });

    this.rootEl.querySelectorAll('[data-lens-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prevLens = this._state.lens;
        const id = btn.dataset.lensId;
        this.dismissWelcome();
        this.setLensUI(id);
        this._setLensesOpen(false);
        if (id && id !== prevLens) {
          this._playLensAudio(id);
        }
        this.callbacks.onSetLens?.(id);
      });
    });

    // Portrait tools menu toggle
    this.rootEl.querySelector('[data-action="toggle-tools"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.dismissWelcome();
      this._setToolsOpen(!this._toolsOpen);
      if (this._toolsOpen) this._setLensesOpen(false);
    });

    // Bind both desktop inline and portrait popover action buttons
    this.rootEl.querySelectorAll('[data-action="cycle-sun"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dismissWelcome();
        this.callbacks.onCycleSunMode?.();
      });
    });
    this.rootEl.querySelectorAll('[data-action="toggle-fog"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dismissWelcome();
        this.callbacks.onToggleFog?.();
      });
    });
    this.rootEl.querySelectorAll('[data-action="toggle-radio"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dismissWelcome();
        this.callbacks.onToggleRadioSpin?.();
      });
    });
    this.rootEl.querySelectorAll('[data-action="toggle-tour"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dismissWelcome();
        this.callbacks.onToggleTour?.();
      });
    });
    this.rootEl.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onToggleMute?.());
    });

    this.rootEl.querySelector('[data-action="open-passport"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      this.closeShortcuts();
      this._closeAllPopovers();
      this.hideToast();
      this.callbacks.onOpenPassport?.();
    });
    this.rootEl.querySelector('[data-action="open-quests"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      this.closeShortcuts();
      this._closeAllPopovers();
      this.hideToast();
      this.callbacks.onOpenQuests?.();
    });

    // Welcome Whisper quick actions & dismiss
    this.rootEl.querySelector('[data-action="welcome-expedition"]')?.addEventListener('click', () => {
      this._triggerExpeditions();
    });
    this.rootEl.querySelector('[data-action="welcome-surprise"]')?.addEventListener('click', () => {
      this._triggerSurprise();
    });
    this.rootEl.querySelector('[data-action="welcome-dismiss"]')?.addEventListener('click', () => {
      this._playUiTick();
      this.dismissWelcome();
    });

    // Surprise Destination & Keyboard Shortcuts triggers (nav stack + portrait overflow menu)
    this.rootEl.querySelectorAll('[data-action="surprise"], [data-action="tools-surprise"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._triggerSurprise();
      });
    });
    this.rootEl.querySelectorAll('[data-action="shortcuts"], [data-action="tools-shortcuts"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._closeAllPopovers();
        this.toggleShortcuts();
      });
    });

    // Keyboard Shortcuts Modal backdrop & close button
    const shortcutsModal = this.rootEl.querySelector('[data-role="shortcuts-modal"]');
    shortcutsModal?.addEventListener('click', (e) => {
      if (e.target === shortcutsModal) {
        this.closeShortcuts();
      }
    });
    shortcutsModal?.querySelector('[data-action="close-shortcuts"]')?.addEventListener('click', () => {
      this.closeShortcuts();
    });

    // Radio tuner "Open Dossier"
    this.rootEl.querySelector('[data-action="radio-open-dossier"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      if (this._state.radioCountry?.iso2) {
        this.callbacks.onSelectCountry?.(this._state.radioCountry.iso2);
      }
    });

    // Navigation controls
    this.rootEl.querySelector('[data-action="zoom-in"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      this.callbacks.onZoomIn?.();
    });
    this.rootEl.querySelector('[data-action="zoom-out"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      this.callbacks.onZoomOut?.();
    });
    this.rootEl.querySelector('[data-action="reset-view"]')?.addEventListener('click', () => {
      this.dismissWelcome();
      this.callbacks.onResetView?.();
    });

    // Close popovers & search on outside click, dismiss virtual keyboard, and prevent sticky touch tooltips
    this._onDocumentPointerDown = (e) => {
      if (!this.rootEl) return;
      const isTouchPointer = e.pointerType === 'touch' || e.pointerType === 'pen';
      if (isTouchPointer || document.documentElement?.classList?.contains('is-touch-device')) {
        if (e.pointerType === 'touch') {
          this._lastPointerWasTouch = true;
        }
        this.hideHoverTooltip();
      } else if (e.pointerType === 'mouse') {
        this._lastPointerWasTouch = false;
      }

      const target = e.target;
      if (!target.closest?.('.atlas-search-wrap')) {
        this._hideSearchResults();
        if (searchInput && document.activeElement === searchInput) {
          searchInput.blur();
        }
      }
      if (!target.closest?.('.atlas-popover-anchor')) {
        this._closeAllPopovers();
      }
    };
    document.addEventListener('pointerdown', this._onDocumentPointerDown);

    this._onDocumentPointerMove = (e) => {
      if (e.pointerType === 'mouse') {
        this._lastPointerWasTouch = false;
      } else if (e.pointerType === 'touch') {
        this._lastPointerWasTouch = true;
        this.hideHoverTooltip();
      }
    };
    document.addEventListener('pointermove', this._onDocumentPointerMove, { passive: true });

    // Global keyboard shortcuts (strictly disabled inside editable inputs or with modifier keys)
    this._onKeyDown = (e) => {
      if (!this.rootEl) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const editable = isEditableTarget(e.target) || isEditableTarget(document.activeElement);

      if (e.key === 'Escape') {
        if (this._shortcutsOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.closeShortcuts();
          return;
        }
        const hadPopover = this._lensesOpen || this._toolsOpen;
        this._closeAllPopovers();
        this._hideSearchResults();
        if (hadPopover) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        return;
      }

      if (editable) return;

      if (e.key === '?') {
        if (e.repeat) return;
        e.preventDefault();
        this.toggleShortcuts();
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        this.closeShortcuts();
        this._closeAllPopovers();
        this.dismissWelcome();
        searchInput?.focus();
        return;
      }

      if (e.repeat) return;

      const lower = String(e.key || '').toLowerCase();
      if (lower === 's') {
        e.preventDefault();
        this._triggerSurprise();
      } else if (lower === 'e') {
        e.preventDefault();
        this._triggerExpeditions();
      } else if (lower === 'c') {
        e.preventDefault();
        this.dismissWelcome();
        this.closeShortcuts();
        this._closeAllPopovers();
        this.callbacks.onCompareActive?.();
      } else if (lower === 'd') {
        e.preventDefault();
        this.dismissWelcome();
        this.callbacks.onCycleSunMode?.();
      } else if (lower === 'f') {
        e.preventDefault();
        this.dismissWelcome();
        this.callbacks.onToggleFog?.();
      } else if (lower === 'r') {
        e.preventDefault();
        this.dismissWelcome();
        this.callbacks.onToggleRadioSpin?.();
      } else if (lower === 'm') {
        e.preventDefault();
        this.callbacks.onToggleMute?.();
      }
    };
    window.addEventListener('keydown', this._onKeyDown);

    // Keep body HUD collision flags synced automatically & dismiss Welcome Whisper / toasts cleanly
    if (typeof MutationObserver !== 'undefined') {
      const questRoot = document.getElementById('quest-banner-root') || document.getElementById('quest-banner');
      if (questRoot) {
        this._questBannerObserver = new MutationObserver(() => {
          this.syncHudStateClasses();
        });
        this._questBannerObserver.observe(questRoot, { childList: true, subtree: true });
      }

      const modalRoot = document.getElementById('modal-root');
      if (modalRoot) {
        this._modalObserver = new MutationObserver(() => {
          if (modalRoot.childElementCount > 0) {
            this.dismissWelcome();
          }
        });
        this._modalObserver.observe(modalRoot, { childList: true });
      }

      const dossierRoot = document.getElementById('dossier-root');
      if (dossierRoot) {
        this._dossierObserver = new MutationObserver(() => {
          if (dossierRoot.classList.contains('is-open')) {
            this.dismissWelcome();
          }
        });
        this._dossierObserver.observe(dossierRoot, { attributes: true, attributeFilter: ['class'] });
      }
    }

    // Inform user cleanly if a greeting voice clip is unavailable while hard-offline
    this._onAudioOffline = (e) => {
      const detail = e?.detail || {};
      const languageName = String(detail.languageName || '').trim();
      this.showToast(
        'Voice clip unavailable offline',
        `Reconnect briefly once to cache this ${languageName || 'language'} greeting`,
        '📡'
      );
    };
    window.addEventListener('atlas:audio-offline', this._onAudioOffline);

    // Inform user cleanly when an uncached voice clip falls back to Browser TTS offline
    this._onVoiceFallback = (e) => {
      const detail = e?.detail || {};
      const languageName = String(detail.languageName || '').trim();
      const langSegment = languageName ? `${languageName} ` : '';
      this.showToast(
        'Using offline browser speech',
        `Reconnect once to cache the recorded ${langSegment}voice`,
        '🗣'
      );
    };
    window.addEventListener('atlas:voice-fallback', this._onVoiceFallback);
  }

  _setLensesOpen(open) {
    this._lensesOpen = Boolean(open);
    if (this._lensesOpen) this.hideToast();
    const pop = this.rootEl?.querySelector('[data-role="lens-popover"]');
    const btn = this.rootEl?.querySelector('[data-action="toggle-lenses"]');
    if (pop) pop.hidden = !this._lensesOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', this._lensesOpen ? 'true' : 'false');
      btn.classList.toggle('is-open', this._lensesOpen);
    }
  }

  _setToolsOpen(open) {
    this._toolsOpen = Boolean(open);
    if (this._toolsOpen) this.hideToast();
    const pop = this.rootEl?.querySelector('[data-role="tools-popover"]');
    const btn = this.rootEl?.querySelector('[data-action="toggle-tools"]');
    if (pop) pop.hidden = !this._toolsOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', this._toolsOpen ? 'true' : 'false');
      btn.classList.toggle('is-open', this._toolsOpen);
    }
  }

  _closeAllPopovers() {
    this._setLensesOpen(false);
    this._setToolsOpen(false);
  }

  async _loadAdmin1Index() {
    try {
      const res = await fetch('./data/admin1-index.json');
      if (!res.ok) return;
      const raw = await res.json();
      const rows = Array.isArray(raw) ? raw : (Array.isArray(raw?.entries) ? raw.entries : []);
      const parsed = [];
      for (const row of rows) {
        let name;
        let iso2;
        let lat;
        let lon;
        let type;
        if (Array.isArray(row)) {
          [name, iso2, lat, lon, type] = row;
        } else if (row && typeof row === 'object') {
          name = row.name;
          iso2 = row.iso2;
          lat = row.lat;
          lon = row.lon ?? row.lng;
          type = row.type;
        } else {
          continue;
        }
        const cleanName = String(name || '').trim();
        const code = String(iso2 || '').trim().toUpperCase();
        if (!cleanName || !code) continue;
        const countryEntry = this._searchItemByIso2.get(code);
        if (!countryEntry) continue;
        parsed.push({
          name: cleanName,
          nameNorm: normalizeSearchText(cleanName),
          iso2: code,
          lat: Number(lat),
          lon: Number(lon),
          type: String(type || 'Region').trim() || 'Region',
          country: countryEntry.country
        });
      }
      this._admin1Index = parsed;

      // Build resolved English exonym alias index against loaded Admin-1 subdivisions
      const byIso2 = new Map();
      for (const adm of parsed) {
        if (!byIso2.has(adm.iso2)) byIso2.set(adm.iso2, []);
        byIso2.get(adm.iso2).push(adm);
      }
      const exonymEntries = [];
      for (const [aliasKey, cfg] of Object.entries(ADMIN1_EXONYMS)) {
        const [localPattern, iso2Raw, displayEnglishName] = cfg;
        const iso2 = String(iso2Raw || '').toUpperCase();
        const candidates = byIso2.get(iso2);
        if (!candidates || !candidates.length) continue;
        const patterns = Array.isArray(localPattern) ? localPattern : [localPattern];
        let matchedAdm = null;
        for (const pat of patterns) {
          const pNorm = normalizeSearchText(pat);
          if (!pNorm) continue;
          matchedAdm =
            candidates.find((a) => a.nameNorm === pNorm) ||
            candidates.find((a) => a.nameNorm.startsWith(pNorm)) ||
            candidates.find((a) => a.nameNorm.includes(pNorm)) ||
            null;
          if (matchedAdm) break;
        }
        if (!matchedAdm) continue;
        exonymEntries.push({
          aliasNorm: normalizeSearchText(aliasKey),
          displayEnglishName: displayEnglishName || matchedAdm.name,
          displayEnglishNorm: normalizeSearchText(displayEnglishName || matchedAdm.name),
          adm: matchedAdm
        });
      }
      this._admin1ExonymIndex = exonymEntries;

      // Refresh open search dropdown if the user typed before the index finished fetching
      const searchInput = this.rootEl?.querySelector('#atlas-search');
      const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
      if (searchInput && searchInput.value.trim() && resultsEl && !resultsEl.hidden) {
        this._updateSearch(searchInput.value);
      }
    } catch {
      // Gracefully tolerate missing or offline admin1-index.json
    }
  }

  _updateSearch(rawQuery) {
    const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
    if (!resultsEl) return;
    const q = normalizeSearchText(rawQuery);
    if (!q) {
      this._hideSearchResults();
      return;
    }

    // Ensure no toast lingers while the user is browsing search results
    this.hideToast();

    const exactAliasIsoSet = new Set(SEARCH_ALIASES[q] || []);
    const scored = [];
    const matchedCityCapIsos = new Set();
    const matchedPlaceKeys = new Set();

    // 1. Score Disputed Territories (e.g., Western Sahara / Laayoune / Sahrawi / Dakhla)
    for (const disp of this._disputedIndex) {
      let score = 0;
      for (const term of disp.termsNorm) {
        if (term === q) {
          score = Math.max(score, 118);
        } else if (q.length >= 2 && term.startsWith(q)) {
          score = Math.max(score, 106);
        } else if (q.length >= 3 && term.includes(` ${q}`)) {
          score = Math.max(score, 94);
        } else if (q.length >= 4 && term.includes(q)) {
          score = Math.max(score, 84);
        }
      }
      if (score > 0) {
        scored.push({
          kind: 'disputed',
          score,
          name: disp.name,
          disputed: disp
        });
      }
    }

    // 2. Score Curated Major World Cities (~145 iconic non-capital & flagship cities)
    for (const city of this._majorCitiesIndex) {
      let score = 0;
      let aliasMatched = '';

      if (city.nameNorm === q) {
        score = 108;
      } else if (q.length >= 2 && city.nameNorm.startsWith(q)) {
        score = 95;
      } else if (q.length >= 3 && city.nameNorm.includes(` ${q}`)) {
        score = 84;
      } else if (q.length >= 4 && city.nameNorm.includes(q)) {
        score = 74;
      }

      for (const al of city.aliases) {
        if (al.norm === q) {
          const alScore = q.length <= 2 ? 85 : 105;
          if (alScore > score) {
            score = alScore;
            aliasMatched = al.label;
          }
        } else if (q.length >= 3 && al.norm.startsWith(q)) {
          if (91 > score) {
            score = 91;
            aliasMatched = al.label;
          }
        } else if (q.length >= 4 && al.norm.includes(q)) {
          if (72 > score) {
            score = 72;
            aliasMatched = al.label;
          }
        }
      }

      if (score > 0) {
        const isCapital = city.countryCapitalNorm && city.nameNorm === city.countryCapitalNorm;
        if (isCapital) matchedCityCapIsos.add(city.iso2);
        matchedPlaceKeys.add(`${city.iso2}:${city.nameNorm}`);
        for (const al of city.aliases) {
          if (al.norm) matchedPlaceKeys.add(`${city.iso2}:${al.norm}`);
        }
        const baseSub = isCapital
          ? `Capital & major city in ${city.country.name}`
          : `Major city in ${city.country.name}`;
        const subText = aliasMatched && normalizeSearchText(aliasMatched) !== city.nameNorm
          ? `${baseSub} · ${aliasMatched}`
          : baseSub;
        scored.push({
          kind: 'city',
          score,
          name: city.cityName,
          cityName: city.cityName,
          iso2: city.iso2,
          lat: city.lat,
          lon: city.lon,
          country: city.country,
          subText
        });
      }
    }

    // 3. Score Sovereign Countries, Capitals, Landmarks, Aliases, Languages & Instruments
    for (const item of this._searchIndex) {
      let score = 0;
      let matchTag = '';
      let matchedLandmarkIndex = -1;
      let matchedViaCapitalOnly = false;

      // Check landmark match (always prefer real indexed landmarks >= 0 over unindexed wonder snippets)
      let lmHit = null;
      let lmRank = 0;
      for (const lm of item.landmarks) {
        const isIndexed = Number.isInteger(lm.landmarkIndex) && lm.landmarkIndex >= 0;
        let rank = 0;
        if (lm.norm === q) {
          rank = isIndexed ? 6 : 3;
        } else if (lm.norm.startsWith(q)) {
          rank = isIndexed ? 5 : 2;
        } else if (lm.norm.includes(` ${q}`)) {
          rank = isIndexed ? 4 : 2;
        } else if (lm.norm.includes(q)) {
          rank = isIndexed ? 3 : 1;
        }
        if (rank > lmRank) {
          lmRank = rank;
          lmHit = { ...lm, exact: rank >= 4 };
        }
      }

      // Check alias prefix/contains match (always resolve to canonical curated alias name, never raw user query!)
      let aliasKeyHit = '';
      if (exactAliasIsoSet.has(item.iso2)) {
        aliasKeyHit = q;
      } else if (q.length >= 3 && item.aliases.length) {
        aliasKeyHit = item.aliases.find((al) => al.startsWith(q) || (q.length >= 4 && al.includes(q))) || '';
      }
      const canonicalAlias = aliasKeyHit ? formatCanonicalAlias(aliasKeyHit) : '';
      const canonicalAliasNorm = canonicalAlias ? normalizeSearchText(canonicalAlias) : '';

      if (item.iso2.toLowerCase() === q) {
        score = 125;
      } else if (exactAliasIsoSet.has(item.iso2)) {
        score = 112;
        if (canonicalAlias && canonicalAliasNorm !== item.nameNorm && !item.nameNorm.includes(q)) {
          matchTag = `Also known as: ${canonicalAlias}`;
        }
      } else if (item.nameNorm.startsWith(q)) {
        score = 104;
      } else if (item.endonymNorm && item.endonymNorm.includes(q)) {
        score = 96;
      } else if (item.romEndonymNorm && item.romEndonymNorm.includes(q)) {
        score = 94;
      } else if (canonicalAlias) {
        score = 92;
        if (canonicalAliasNorm !== item.nameNorm) {
          matchTag = `Also known as: ${canonicalAlias}`;
        }
      } else if (lmHit && lmHit.exact) {
        score = 90;
        matchTag = `Landmark: ${lmHit.label}`;
        matchedLandmarkIndex = lmHit.landmarkIndex;
      } else if (item.capitalNorm.startsWith(q)) {
        score = 86;
        matchTag = `Capital: ${item.capital}`;
        matchedViaCapitalOnly = true;
      } else if (item.nameNorm.includes(q)) {
        score = 80;
      } else if (lmHit) {
        score = 76;
        matchTag = `Landmark: ${lmHit.label}`;
        matchedLandmarkIndex = lmHit.landmarkIndex;
      } else if (item.capitalNorm.includes(q)) {
        score = 66;
        matchTag = `Capital: ${item.capital}`;
        matchedViaCapitalOnly = true;
      } else if (item.instrumentsNorm.includes(q)) {
        score = 62;
        matchTag = `Instrument: ${item.instruments.slice(0, 2).join(', ')}`;
      } else if (item.langNorm.includes(q)) {
        score = 55;
        matchTag = `Language: ${item.lang}`;
      } else if (item.officialNorm.includes(q)) {
        score = 48;
      }

      // Avoid duplicate country row when the exact same capital was already emitted via MAJOR_CITIES (e.g. Abu Dhabi)
      if (score > 0 && !(matchedViaCapitalOnly && matchedCityCapIsos.has(item.iso2))) {
        matchedPlaceKeys.add(`${item.iso2}:${item.nameNorm}`);
        if (item.capitalNorm) matchedPlaceKeys.add(`${item.iso2}:${item.capitalNorm}`);
        scored.push({ kind: 'country', ...item, score, matchTag, matchedLandmarkIndex });
      }
    }

    // 4. Score Natural Earth Admin-1 Subdivisions (States, Provinces, Prefectures, Autonomous Republics)
    //    Matches both native accent-folded names and curated English exonym aliases (e.g. Bavaria -> Bayern)
    if (this._admin1Index.length > 0 && q.length >= 2) {
      const bestAdmin1ByKey = new Map();

      for (const adm of this._admin1Index) {
        let score = 0;
        if (adm.nameNorm === q) {
          score = 102;
        } else if (adm.nameNorm.startsWith(q)) {
          score = 83;
        } else if (q.length >= 3 && adm.nameNorm.includes(` ${q}`)) {
          score = 75;
        } else if (q.length >= 4 && adm.nameNorm.includes(q)) {
          score = 64;
        }
        if (score <= 0) continue;

        const key = `${adm.iso2}:${adm.nameNorm}`;
        if (matchedPlaceKeys.has(key)) continue;
        const prev = bestAdmin1ByKey.get(key);
        if (!prev || score > prev.score) {
          bestAdmin1ByKey.set(key, {
            kind: 'admin1',
            score,
            name: adm.name,
            admin1Name: adm.name,
            admin1Type: adm.type,
            iso2: adm.iso2,
            lat: adm.lat,
            lon: adm.lon,
            country: adm.country,
            subText: `${adm.type} in ${adm.country.name}`
          });
        }
      }

      for (const ex of this._admin1ExonymIndex) {
        let score = 0;
        if (ex.aliasNorm === q) {
          score = 104;
        } else if (ex.aliasNorm.startsWith(q)) {
          score = 88;
        } else if (q.length >= 3 && ex.aliasNorm.includes(` ${q}`)) {
          score = 78;
        } else if (q.length >= 4 && ex.aliasNorm.includes(q)) {
          score = 68;
        }
        if (score <= 0) continue;

        const adm = ex.adm;
        const key = `${adm.iso2}:${adm.nameNorm}`;
        if (matchedPlaceKeys.has(key)) continue;

        const displayName =
          ex.displayEnglishNorm && ex.displayEnglishNorm !== adm.nameNorm
            ? `${ex.displayEnglishName} (${adm.name})`
            : ex.displayEnglishName;
        const prev = bestAdmin1ByKey.get(key);
        if (!prev || score >= prev.score) {
          bestAdmin1ByKey.set(key, {
            kind: 'admin1',
            score,
            name: displayName,
            admin1Name: displayName,
            admin1Type: adm.type,
            iso2: adm.iso2,
            lat: adm.lat,
            lon: adm.lon,
            country: adm.country,
            subText: `${adm.type} in ${adm.country.name}`
          });
        }
      }

      for (const entry of bestAdmin1ByKey.values()) {
        scored.push(entry);
      }
    }

    scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    this._searchMatches = scored.slice(0, 8);
    this._searchActiveIdx = this._searchMatches.length ? 0 : -1;

    if (!this._searchMatches.length) {
      resultsEl.innerHTML = `<div class="search-empty">No countries, regions, cities, landmarks, or instruments matched “${escapeHtml(rawQuery)}”</div>`;
      resultsEl.hidden = false;
      return;
    }

    resultsEl.innerHTML = this._searchMatches.map((m, idx) => {
      if (m.kind === 'disputed') {
        const d = m.disputed;
        return `
          <button type="button" class="search-result-item is-disputed-result ${idx === 0 ? 'is-focused' : ''}" role="option" data-search-idx="${idx}" data-result-kind="disputed" data-disputed-id="${escapeHtml(d.id)}">
            <span class="search-result-disputed-swatch" aria-hidden="true"></span>
            <span class="search-result-text">
              <span class="search-result-name">${escapeHtml(d.name)}</span>
              <span class="search-result-sub">${escapeHtml(d.subtitle)}</span>
            </span>
          </button>
        `;
      }

      if (m.kind === 'city') {
        return `
          <button type="button" class="search-result-item is-city-result ${idx === 0 ? 'is-focused' : ''}" role="option" data-search-idx="${idx}" data-result-kind="city" data-iso2="${escapeHtml(m.iso2)}">
            <span class="search-result-city-icon" aria-hidden="true">🏙️</span>
            <span class="search-result-text">
              <span class="search-result-name">
                ${escapeHtml(m.cityName)}
                <span class="search-result-city-flag">${getFlagMarkup(this.flagsMap, m.iso2)}</span>
              </span>
              <span class="search-result-sub">${escapeHtml(m.subText)}</span>
            </span>
          </button>
        `;
      }

      if (m.kind === 'admin1') {
        return `
          <button type="button" class="search-result-item is-admin1-result ${idx === 0 ? 'is-focused' : ''}" role="option" data-search-idx="${idx}" data-result-kind="admin1" data-iso2="${escapeHtml(m.iso2)}">
            <span class="search-result-admin1-icon" aria-hidden="true">🗺️</span>
            <span class="search-result-text">
              <span class="search-result-name">
                ${escapeHtml(m.admin1Name)}
                <span class="search-result-city-flag">${getFlagMarkup(this.flagsMap, m.iso2)}</span>
              </span>
              <span class="search-result-sub">${escapeHtml(m.subText)}</span>
            </span>
          </button>
        `;
      }

      const subBits = [
        m.matchTag || m.capital,
        !m.matchTag && m.instruments.length ? m.instruments[0] : ''
      ].filter(Boolean);
      return `
        <button type="button" class="search-result-item ${idx === 0 ? 'is-focused' : ''}" role="option" data-search-idx="${idx}" data-result-kind="country" data-iso2="${escapeHtml(m.iso2)}" data-landmark-index="${m.matchedLandmarkIndex}">
          <span class="search-result-flag">${getFlagMarkup(this.flagsMap, m.iso2)}</span>
          <span class="search-result-text">
            <span class="search-result-name">
              ${escapeHtml(m.name)}
              ${m.endonym && m.endonym !== m.name ? `<span class="search-result-endonym">${escapeHtml(m.endonym)}</span>` : ''}
            </span>
            <span class="search-result-sub">${escapeHtml(subBits.join(' · ') || m.country.continent || '')}</span>
          </span>
        </button>
      `;
    }).join('');

    resultsEl.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.searchIdx || 0);
        const match = this._searchMatches[idx];
        if (!match) return;
        const attrLmIdx = Number.parseInt(btn.dataset.landmarkIndex ?? '-1', 10);
        if (match.kind === 'country' && Number.isInteger(attrLmIdx) && attrLmIdx >= 0) {
          this._pickSearchMatch({ ...match, matchedLandmarkIndex: attrLmIdx });
        } else {
          this._pickSearchMatch(match);
        }
      });
    });

    resultsEl.hidden = false;
  }

  _highlightSearchItem() {
    const items = this.rootEl?.querySelectorAll('.search-result-item');
    items?.forEach((el, idx) => {
      el.classList.toggle('is-focused', idx === this._searchActiveIdx);
    });
  }

  _clearSearchInputAndDropdown() {
    const searchInput = this.rootEl?.querySelector('#atlas-search');
    const clearBtn = this.rootEl?.querySelector('[data-action="clear-search"]');
    if (searchInput) {
      searchInput.value = '';
      searchInput.blur();
    }
    if (clearBtn) clearBtn.hidden = true;
    this._hideSearchResults();
  }

  _pickSearchMatch(match) {
    if (!match) return;
    this.dismissWelcome();
    if (match.kind === 'disputed' && match.disputed) {
      const disp = match.disputed;
      this._clearSearchInputAndDropdown();
      // Ensure any open country dossier (e.g., Morocco) is closed so no sovereign nation is selected
      if (typeof window !== 'undefined' && typeof window.__ATLAS__?.closeDossier === 'function') {
        window.__ATLAS__.closeDossier();
      } else {
        document.querySelector('#dossier-root.is-open [data-action="close-dossier"]')?.click();
      }
      window.dispatchEvent(new CustomEvent('atlas:fly-to', {
        detail: {
          lat: disp.lat,
          lon: disp.lon,
          distance: disp.distance ?? 16.5,
          durationMs: 1100
        }
      }));
      this.showToast(
        disp.toastTitle || `${disp.name} — Disputed Territory`,
        disp.toastSubtitle || 'UN-listed non-self-governing territory',
        '🗺'
      );
      return;
    }

    if (match.kind === 'city' && match.country?.iso2) {
      this._clearSearchInputAndDropdown();
      this.callbacks.onSelectCountry?.(match.country.iso2, {
        landmarkIndex: -1
      });
      if (Number.isFinite(Number(match.lat)) && Number.isFinite(Number(match.lon))) {
        window.dispatchEvent(new CustomEvent('atlas:fly-to', {
          detail: {
            lat: match.lat,
            lon: match.lon,
            iso2: match.country.iso2,
            cityZoom: true,
            durationMs: 1150
          }
        }));
      }
      return;
    }

    if (match.kind === 'admin1' && match.country?.iso2) {
      this._clearSearchInputAndDropdown();
      this.callbacks.onSelectCountry?.(match.country.iso2, {
        landmarkIndex: -1
      });
      if (Number.isFinite(Number(match.lat)) && Number.isFinite(Number(match.lon))) {
        window.dispatchEvent(new CustomEvent('atlas:fly-to', {
          detail: {
            lat: match.lat,
            lon: match.lon,
            dist: 14.5,
            distance: 14.5,
            iso2: match.country.iso2,
            durationMs: 1150
          }
        }));
      }
      return;
    }

    this._pickSearchCountry(match.country, match.matchedLandmarkIndex);
  }

  _pickSearchCountry(country, matchedLandmarkIndex = -1) {
    this._clearSearchInputAndDropdown();
    if (country?.iso2) {
      const lmIdx = Number.isInteger(matchedLandmarkIndex) && matchedLandmarkIndex >= 0
        ? matchedLandmarkIndex
        : -1;
      this.callbacks.onSelectCountry?.(country.iso2, {
        landmarkIndex: lmIdx
      });
    }
  }

  _hideSearchResults() {
    const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
    if (resultsEl) resultsEl.hidden = true;
    this._searchMatches = [];
    this._searchActiveIdx = -1;
  }

  // -------------------------------------------------------------------------
  // Public Helper Methods
  // -------------------------------------------------------------------------

  setEthnoAudio(ethnoAudio) {
    this.ethnoAudio = ethnoAudio || null;
  }

  dismissWelcome({ persist = true, immediate = false } = {}) {
    const el = this.rootEl?.querySelector('[data-role="welcome-whisper"]');
    const wasVisible = !this._welcomeDismissed;
    this._welcomeDismissed = true;
    if (persist) {
      try {
        if (typeof window !== 'undefined') {
          window.sessionStorage?.setItem(WELCOME_DISMISSED_KEY, '1');
        }
      } catch {
        // Ignore storage restrictions (e.g. private browsing)
      }
    }
    if (typeof document !== 'undefined') {
      document.body?.classList.remove('welcome-visible');
    }
    if (!el) return wasVisible;

    if (this._welcomeHideTimer) {
      clearTimeout(this._welcomeHideTimer);
      this._welcomeHideTimer = null;
    }

    el.setAttribute('aria-hidden', 'true');
    el.style.pointerEvents = 'none';

    if (immediate || el.hidden) {
      el.classList.remove('is-dismissing');
      el.hidden = true;
      return wasVisible;
    }

    el.classList.add('is-dismissing');
    this._welcomeHideTimer = setTimeout(() => {
      this._welcomeHideTimer = null;
      el.hidden = true;
      el.classList.remove('is-dismissing');
    }, 180);
    return wasVisible;
  }

  showWelcome() {
    const el = this.rootEl?.querySelector('[data-role="welcome-whisper"]');
    if (!el) return;
    if (this._welcomeHideTimer) {
      clearTimeout(this._welcomeHideTimer);
      this._welcomeHideTimer = null;
    }
    this._welcomeDismissed = false;
    el.classList.remove('is-dismissing');
    el.removeAttribute('aria-hidden');
    el.style.pointerEvents = '';
    el.hidden = false;
    if (typeof document !== 'undefined') {
      document.body?.classList.add('welcome-visible');
    }
  }

  isWelcomeVisible() {
    const el = this.rootEl?.querySelector('[data-role="welcome-whisper"]');
    return Boolean(!this._welcomeDismissed && el && !el.hidden);
  }

  openShortcuts() {
    const modal = this.rootEl?.querySelector('[data-role="shortcuts-modal"]');
    if (!modal) return;
    this.dismissWelcome();
    this._closeAllPopovers();
    this._hideSearchResults();
    this.hideToast();
    this._shortcutsOpen = true;
    modal.hidden = false;
    if (typeof document !== 'undefined') {
      document.body?.classList.add('shortcuts-open');
    }
    const triggerBtn = this.rootEl?.querySelector('[data-action="shortcuts"]');
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'true');
      triggerBtn.classList.add('is-open');
    }
    this._playUiTick();
    modal.querySelector('[data-action="close-shortcuts"]')?.focus?.({ preventScroll: true });
  }

  closeShortcuts() {
    const modal = this.rootEl?.querySelector('[data-role="shortcuts-modal"]');
    this._shortcutsOpen = false;
    if (modal) modal.hidden = true;
    if (typeof document !== 'undefined') {
      document.body?.classList.remove('shortcuts-open');
    }
    const triggerBtn = this.rootEl?.querySelector('[data-action="shortcuts"]');
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.classList.remove('is-open');
    }
  }

  toggleShortcuts() {
    if (this._shortcutsOpen) {
      this.closeShortcuts();
    } else {
      this.openShortcuts();
    }
    return this._shortcutsOpen;
  }

  isShortcutsOpen() {
    return Boolean(this._shortcutsOpen);
  }

  setQuestBannerActive(active) {
    const on = Boolean(active);
    this._state.questActive = on;
    if (typeof document !== 'undefined') {
      document.body?.classList.toggle('quest-active', on);
    }
    if (on) {
      this.dismissWelcome();
      this.hideToast();
    }
  }

  setExpeditionActive(active) {
    const on = Boolean(active);
    this._state.expeditionActive = on;
    if (typeof document !== 'undefined') {
      document.body?.classList.toggle('expedition-active', on);
    }
    if (on) {
      this.dismissWelcome();
      this.hideToast();
    }
  }

  setSpotlightOpen(open) {
    const on = Boolean(open);
    this._state.spotlightOpen = on;
    if (typeof document !== 'undefined') {
      document.body?.classList.toggle('spotlight-open', on);
    }
    if (on) {
      this.dismissWelcome();
    }
  }

  setCompareOpen(open) {
    const on = Boolean(open);
    this._state.compareOpen = on;
    if (typeof document !== 'undefined') {
      document.body?.classList.toggle('compare-open', on);
    }
    if (on) {
      this.dismissWelcome();
      this._closeAllPopovers();
    }
  }

  syncHudStateClasses() {
    if (typeof document === 'undefined') return;
    const questRoot = document.getElementById('quest-banner-root') || document.getElementById('quest-banner');
    const questBannerEl = questRoot?.querySelector('.quest-banner') || null;
    const hasBannerCard = Boolean(
      questRoot &&
      (questRoot.querySelector('.quest-banner, .expedition-card, .tour-card') ||
        (questRoot.id === 'quest-banner' && questRoot.childElementCount > 0))
    );
    const hasExpedition = Boolean(questRoot?.querySelector('.expedition-card'));
    const hasTour = Boolean(questRoot?.querySelector('.tour-card'));

    this._state.questActive = hasBannerCard;
    this._state.expeditionActive = hasExpedition;
    document.body?.classList.toggle('quest-active', hasBannerCard);
    document.body?.classList.toggle('expedition-active', hasExpedition);
    document.body?.classList.toggle('tour-active', hasTour);

    // Measure live Quest Banner bottom edge into --quest-banner-bottom so portrait expanded
    // Dossier/Compare sheets, compact Spotlight bars, and horizontal nav controls NEVER
    // collide with any Quest Banner (Mystery, Daily, Border Hop, Trail) even as clues grow!
    const updateQuestBannerBottomVar = (el) => {
      if (!el || !el.isConnected) {
        document.documentElement?.style?.removeProperty('--quest-banner-bottom');
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect && rect.height > 0 && rect.bottom > 0) {
        document.documentElement?.style?.setProperty(
          '--quest-banner-bottom',
          `${Math.ceil(rect.bottom)}px`
        );
      }
    };

    if (questBannerEl && !hasExpedition && !hasTour) {
      updateQuestBannerBottomVar(questBannerEl);
      if (typeof ResizeObserver === 'function' && this._observedQuestBanner !== questBannerEl) {
        try { this._questBannerResizeObs?.disconnect?.(); } catch {}
        this._observedQuestBanner = questBannerEl;
        this._questBannerResizeObs = new ResizeObserver(() => {
          updateQuestBannerBottomVar(questBannerEl);
        });
        this._questBannerResizeObs.observe(questBannerEl);
      }
    } else {
      try { this._questBannerResizeObs?.disconnect?.(); } catch {}
      this._questBannerResizeObs = null;
      this._observedQuestBanner = null;
      document.documentElement?.style?.removeProperty('--quest-banner-bottom');
    }

    if (hasBannerCard) {
      this.hideToast();
      this.dismissWelcome();
    }
  }

  setDepthUI(tier) {
    if (!tier) return;
    this._state.depth = tier;
    this.rootEl?.querySelectorAll('[data-depth]').forEach((btn) => {
      const active = btn.dataset.depth === tier;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (this._spotlightState) {
      const { landmark, country, opts } = this._spotlightState;
      this.showLandmarkSpotlight(landmark, country, opts);
    }
  }

  setLensUI(lensId) {
    const id = String(lensId || 'satellite').toLowerCase();
    this._state.lens = id;
    if (id !== 'satellite') {
      this.dismissWelcome();
    }
    const cfg = this.lensConfigs.find((l) => l.id === id) || this.lensConfigs[0];

    const btnIcon = this.rootEl?.querySelector('[data-role="lens-btn-icon"]');
    const btnLabel = this.rootEl?.querySelector('[data-role="lens-btn-label"]');
    const toggleBtn = this.rootEl?.querySelector('[data-action="toggle-lenses"]');
    if (btnIcon && cfg) btnIcon.textContent = cfg.icon;
    if (btnLabel && cfg) btnLabel.textContent = id === 'satellite' ? 'Lenses' : cfg.label;
    toggleBtn?.classList.toggle('is-active', id !== 'satellite');

    this.rootEl?.querySelectorAll('[data-lens-id]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lensId === id);
    });
    document.body?.classList.toggle('lens-legend-visible', id !== 'satellite');

    // Update bottom-left Lens Legend Card (hidden cleanly in pure Satellite mode)
    const legendEl = this.rootEl?.querySelector('[data-role="lens-legend"]');
    if (!legendEl) return;

    if (!cfg || id === 'satellite' || !cfg.legend?.length) {
      legendEl.hidden = true;
      legendEl.classList.remove('is-multi-col');
      legendEl.removeAttribute('data-lens');
      legendEl.removeAttribute('data-swatch-count');
      legendEl.innerHTML = '';
      return;
    }

    const isMultiCol = cfg.legend.length >= 8;
    legendEl.classList.toggle('is-multi-col', isMultiCol);
    legendEl.dataset.lens = id;
    legendEl.dataset.swatchCount = String(cfg.legend.length);

    legendEl.innerHTML = `
      <div class="legend-header">
        <span class="legend-icon" aria-hidden="true">${escapeHtml(cfg.icon)}</span>
        <div>
          <div class="legend-title">${escapeHtml(cfg.label)} Lens</div>
          ${cfg.description ? `<div class="legend-desc">${escapeHtml(cfg.description)}</div>` : ''}
        </div>
      </div>
      <div class="legend-swatches${isMultiCol ? ' is-multi-col' : ''}">
        ${cfg.legend.map((sw) => {
          const isDisputed = sw.pattern === 'disputed' || sw.id === 'disputed';
          return `
            <span class="legend-swatch${isDisputed ? ' is-disputed' : ''}">
              ${isDisputed
                ? '<i class="legend-dot legend-swatch-disputed" aria-hidden="true"></i>'
                : `<i class="legend-dot" style="background:${escapeHtml(sw.color)}" aria-hidden="true"></i>`}
              <span class="legend-swatch-label">${escapeHtml(sw.label)}</span>
            </span>
          `;
        }).join('')}
      </div>
    `;
    legendEl.hidden = false;
  }

  setSunModeUI(mode) {
    const key = String(mode || 'live').toLowerCase();
    const meta = SUN_MODES[key] || SUN_MODES.live;
    this._state.sunMode = key;

    const icon = this.rootEl?.querySelector('[data-role="sun-icon"]');
    const label = this.rootEl?.querySelector('[data-role="sun-label"]');
    const iconM = this.rootEl?.querySelector('[data-role="sun-icon-m"]');
    const labelM = this.rootEl?.querySelector('[data-role="sun-label-m"]');
    if (icon) icon.textContent = meta.icon;
    if (label) label.textContent = meta.label;
    if (iconM) iconM.textContent = meta.icon;
    if (labelM) labelM.textContent = meta.label;

    this.rootEl?.querySelectorAll('[data-action="cycle-sun"]').forEach((btn) => {
      btn.title = meta.title;
      btn.classList.toggle('is-active', key === 'night');
    });
  }

  setFogUI(enabled) {
    const on = Boolean(enabled);
    this._state.fog = on;
    if (on) this.dismissWelcome();
    this.rootEl?.querySelectorAll('[data-action="toggle-fog"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="fog-state-m"]');
    if (mState) {
      mState.textContent = on ? 'On' : 'Off';
      mState.classList.toggle('is-on', on);
    }
  }

  setRadioUI(enabled, country = null) {
    const on = Boolean(enabled);
    this._state.radio = on;
    this._state.radioCountry = country || null;
    if (on) this.dismissWelcome();

    this.rootEl?.querySelectorAll('[data-action="toggle-radio"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="radio-state-m"]');
    if (mState) {
      mState.textContent = on ? 'On' : 'Off';
      mState.classList.toggle('is-on', on);
    }

    const reticle = this.rootEl?.querySelector('[data-role="radio-reticle"]');
    const tuner = this.rootEl?.querySelector('[data-role="radio-tuner"]');
    const station = this.rootEl?.querySelector('[data-role="radio-station"]');
    const openBtn = this.rootEl?.querySelector('[data-action="radio-open-dossier"]');

    if (reticle) reticle.hidden = !on;
    if (tuner) tuner.hidden = !on;
    document.body.classList.toggle('radio-active', on);

    if (on && station) {
      if (country) {
        const insts = getCountryInstrumentsText(country).slice(0, 2).join(' & ');
        const scale = country.music?.scaleName || country.music?.region || '';
        const detail = insts || scale || getCountryCapital(country);
        station.textContent = `🎵 Tuning: ${country.name}${detail ? ` — ${detail}` : ''}`;
        if (openBtn) openBtn.hidden = false;
      } else {
        station.textContent = 'Spin the Earth to tune live regional music…';
        if (openBtn) openBtn.hidden = true;
      }
    }
  }

  setTourUI(active) {
    const on = Boolean(active);
    this._state.tour = on;
    if (on) this.dismissWelcome();
    this.rootEl?.querySelectorAll('[data-action="toggle-tour"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="tour-state-m"]');
    if (mState) {
      mState.textContent = on ? 'Active' : 'Off';
      mState.classList.toggle('is-on', on);
    }
  }

  setMuteUI(muted) {
    const isMuted = Boolean(muted);
    this._state.muted = isMuted;
    const icon = isMuted ? '🔇' : '🔊';
    const iconEl = this.rootEl?.querySelector('[data-role="mute-icon"]');
    const iconM = this.rootEl?.querySelector('[data-role="mute-icon-m"]');
    const lblM = this.rootEl?.querySelector('[data-role="mute-label-m"]');
    if (iconEl) iconEl.textContent = icon;
    if (iconM) iconM.textContent = icon;
    if (lblM) lblM.textContent = isMuted ? 'Sound Muted' : 'Sound On';

    this.rootEl?.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      btn.classList.toggle('is-muted', isMuted);
      btn.setAttribute('aria-pressed', isMuted ? 'true' : 'false');
    });
  }

  updatePassportBadge(visitedCount, totalCount, rankName) {
    this._state.visitedCount = Number(visitedCount || 0);
    this._state.totalCount = Number(totalCount || this._state.totalCount || 197);
    if (rankName) this._state.rankName = rankName;

    const badge = this.rootEl?.querySelector('[data-role="passport-badge"]');
    if (badge) badge.textContent = `${this._state.visitedCount}/${this._state.totalCount}`;

    const rankEl = this.rootEl?.querySelector('[data-role="rank-pill"]');
    if (rankEl && this._state.rankName) rankEl.textContent = this._state.rankName;
  }

  hideHoverTooltip() {
    const tip = this.rootEl?.querySelector('[data-role="hover-tooltip"]');
    if (tip) tip.hidden = true;
  }

  updateHover(country, x, y) {
    const tip = this.rootEl?.querySelector('[data-role="hover-tooltip"]');
    if (!tip) return;

    // Suppress hover tooltip on touch devices (never allow sticky mouse-only tooltips on iPad/tablets)
    const isTouchDevice =
      (typeof document !== 'undefined' && document.documentElement?.classList?.contains('is-touch-device')) ||
      this._lastPointerWasTouch ||
      (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse) and (hover: none)').matches);
    if (!country || isTouchDevice || !Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) {
      tip.hidden = true;
      return;
    }

    if (country.isDisputed) {
      const dispName = country.name || 'Western Sahara';
      const dispStatus = country.status || 'Disputed Territory · UN Non-Self-Governing';
      tip.innerHTML = `
        <span class="tooltip-disputed-swatch" aria-hidden="true"></span>
        <span class="tooltip-body">
          <span class="tooltip-name">${escapeHtml(dispName)}</span>
          <span class="tooltip-capital">${escapeHtml(dispStatus)}</span>
        </span>
      `;
    } else {
      const endonym = country.nativeName || country.endonym || '';
      const cap = getCountryCapital(country);

      tip.innerHTML = `
        <span class="tooltip-flag">${getFlagMarkup(this.flagsMap, country.iso2)}</span>
        <span class="tooltip-body">
          <span class="tooltip-name">${escapeHtml(country.name)}</span>
          ${endonym && endonym !== country.name ? `<span class="tooltip-endonym">${escapeHtml(endonym)}</span>` : ''}
          ${cap ? `<span class="tooltip-capital">★ ${escapeHtml(cap)}</span>` : ''}
        </span>
      `;
    }
    tip.hidden = false;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const tipW = tip.offsetWidth || 190;
    const tipH = tip.offsetHeight || 56;
    const left = Math.max(12, Math.min(vw - tipW - 12, x + 16));
    const top = Math.max(72, Math.min(vh - tipH - 12, y - tipH / 2));
    tip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  }

  hideToast() {
    const stack = this.rootEl?.querySelector('[data-role="toast-stack"]');
    if (stack) stack.innerHTML = '';
  }

  showToast(title, subtitle = '', icon = '✦') {
    const stack = this.rootEl?.querySelector('[data-role="toast-stack"]');
    if (!stack || !title) return;

    // Never display a toast over an open search results dropdown
    const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
    if (resultsEl && !resultsEl.hidden) return;

    // Suppress passport stamp toasts while an active quest, expedition, or tour banner is on screen
    const hasQuestBanner = Boolean(
      document.querySelector('#quest-banner-root .quest-banner, #quest-banner-root .expedition-card, #quest-banner-root .tour-card, #quest-banner')
    );
    if (hasQuestBanner && /^passport\s+stamped/i.test(String(title))) {
      this.hideToast();
      return;
    }

    // Dismiss Welcome Whisper cleanly so a bottom-center toast never overlaps it
    if (!this._welcomeDismissed) {
      this.dismissWelcome({ immediate: true });
    }

    while (stack.children.length >= 1) {
      stack.firstElementChild?.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'atlas-toast';
    toast.innerHTML = `
      <span class="atlas-toast-icon" aria-hidden="true">${escapeHtml(icon)}</span>
      <div class="atlas-toast-body">
        <div class="atlas-toast-title">${escapeHtml(title)}</div>
        ${subtitle ? `<div class="atlas-toast-sub">${escapeHtml(subtitle)}</div>` : ''}
      </div>
    `;
    stack.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 320);
    }, 4200);
  }

  // -------------------------------------------------------------------------
  // Interactive 3D Landmark Spotlight Card
  // -------------------------------------------------------------------------

  showLandmarkSpotlight(landmark, country, opts = {}) {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    if (!el || !landmark) return;
    this.hideToast();

    const {
      index = 0,
      total = 1,
      onPrev = null,
      onNext = null,
      onClose = null
    } = opts || {};

    this._spotlightState = { landmark, country, opts };

    const tier = this._state.depth || 'navigator';
    const rawKind = landmark.kind || landmark.category || landmark.type || 'landmark';
    const icon = landmark.icon || getLandmarkIcon(rawKind);
    const categoryLabel = String(rawKind)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
    const coords = formatLandmarkCoords(landmark.lat, landmark.lon ?? landmark.lng);

    const tagline = landmark.tagline || '';
    const detail = landmark.detail || landmark.description || landmark.summary || '';
    const bodyText = tier === 'explorer'
      ? (landmark.explorerFact || tagline || detail || `An unforgettable wonder in ${country?.name || 'this nation'}!`)
      : tier === 'scholar'
        ? (landmark.scholarNote || (tagline && detail ? `${tagline}. ${detail}` : (detail || tagline)) || `Notable geographic and cultural site in ${country?.name || 'this nation'}.`)
        : (detail || tagline || `Iconic landmark located in ${country?.name || 'this nation'}.`);

    const metaBits = [
      landmark.state || landmark.region || landmark.city || '',
      landmark.era || landmark.year || '',
      landmark.elevation || landmark.height || '',
      coords
    ].filter(Boolean);

    el.dataset.tier = tier;
    el.innerHTML = `
      <div class="spotlight-header">
        <div class="spotlight-badges">
          <span class="spotlight-cat-pill">
            <span aria-hidden="true">${escapeHtml(icon)}</span>
            <span>${escapeHtml(categoryLabel)}</span>
          </span>
          ${landmark.unesco ? '<span class="spotlight-unesco-pill">★ UNESCO</span>' : ''}
        </div>
        <button type="button" class="spotlight-close-btn" data-action="close-spotlight" aria-label="Close landmark spotlight" title="Close">×</button>
      </div>

      <div class="spotlight-title-row">
        ${country?.iso2 ? `<span class="spotlight-flag">${getFlagMarkup(this.flagsMap, country.iso2)}</span>` : ''}
        <div class="spotlight-titles">
          <h3 class="spotlight-title">${escapeHtml(landmark.name || 'Landmark')}</h3>
          <div class="spotlight-country">${escapeHtml(country?.name || '')}${landmark.region ? ` · ${escapeHtml(landmark.region)}` : ''}</div>
        </div>
      </div>

      <p class="spotlight-desc">${escapeHtml(bodyText)}</p>

      ${metaBits.length ? `
        <div class="spotlight-meta-row">
          ${metaBits.map((bit) => `<span class="spotlight-meta-chip">${escapeHtml(bit)}</span>`).join('')}
        </div>
      ` : ''}

      ${total > 1 ? `
        <div class="spotlight-nav-row">
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-prev" aria-label="Previous landmark">‹ Prev</button>
          <span class="spotlight-counter">${index + 1} / ${total}</span>
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-next" aria-label="Next landmark">Next ›</button>
        </div>
      ` : ''}
    `;

    el.querySelector('[data-action="close-spotlight"]')?.addEventListener('click', () => {
      this.hideLandmarkSpotlight(true);
    });
    el.querySelector('[data-action="spotlight-prev"]')?.addEventListener('click', () => {
      onPrev?.();
    });
    el.querySelector('[data-action="spotlight-next"]')?.addEventListener('click', () => {
      onNext?.();
    });

    el.hidden = false;
    this.setSpotlightOpen(true);
  }

  hideLandmarkSpotlight(invokeCallback = false) {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    const prevState = this._spotlightState;
    this._spotlightState = null;
    if (el) {
      el.hidden = true;
      el.innerHTML = '';
    }
    this.setSpotlightOpen(false);
    if (invokeCallback && prevState?.opts?.onClose) {
      prevState.opts.onClose();
    }
  }

  isLandmarkSpotlightOpen() {
    return Boolean(this._spotlightState);
  }

  getLandmarkSpotlightRect() {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    if (!el || el.hidden) return null;
    return el.getBoundingClientRect();
  }

  dispose() {
    if (this._welcomeHideTimer) {
      clearTimeout(this._welcomeHideTimer);
      this._welcomeHideTimer = null;
    }
    if (this._onAudioOffline && typeof window !== 'undefined') {
      window.removeEventListener('atlas:audio-offline', this._onAudioOffline);
      this._onAudioOffline = null;
    }
    if (this._onVoiceFallback && typeof window !== 'undefined') {
      window.removeEventListener('atlas:voice-fallback', this._onVoiceFallback);
      this._onVoiceFallback = null;
    }
    if (this._onKeyDown && typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._onKeyDown);
      this._onKeyDown = null;
    }
    if (this._onDocumentPointerDown && typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this._onDocumentPointerDown);
      this._onDocumentPointerDown = null;
    }
    if (this._onDocumentPointerMove && typeof document !== 'undefined') {
      document.removeEventListener('pointermove', this._onDocumentPointerMove);
      this._onDocumentPointerMove = null;
    }
    if (this._questBannerObserver) {
      this._questBannerObserver.disconnect();
      this._questBannerObserver = null;
    }
    if (this._modalObserver) {
      this._modalObserver.disconnect();
      this._modalObserver = null;
    }
    if (this._dossierObserver) {
      this._dossierObserver.disconnect();
      this._dossierObserver = null;
    }
    if (typeof document !== 'undefined') {
      document.body?.classList.remove('welcome-visible', 'shortcuts-open');
    }
  }
}

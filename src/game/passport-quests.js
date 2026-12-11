// Open-World Discovery Game Loop:
// - World Passport & Artistic Vector Stamp Book (6 regional silhouettes, continental mastery rings, 6 explorer ranks)
// - 3 Replayable Discovery Quests: Audio & Flag Mystery, Border-Hop Overland Journey, Ethnomusicology & Wonder Trails
// - Guided World Tour ("Grand Voyage") with free-roam breakaway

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

function humanizeToken(val) {
  const s = String(val ?? '').trim();
  if (!s) return '';
  if (MUSIC_REGION_LABELS[s]) return MUSIC_REGION_LABELS[s];
  if (!/^[a-z0-9_-]+$/.test(s)) return s;
  return s
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase());
}

function sanitizeMysteryClue(text, countryOrName) {
  let out = String(text ?? '').trim();
  if (!out) return out;
  const forbidden = [];
  if (typeof countryOrName === 'string') {
    forbidden.push(countryOrName);
  } else if (countryOrName && typeof countryOrName === 'object') {
    forbidden.push(
      countryOrName.name,
      countryOrName.officialName,
      countryOrName.endonym,
      countryOrName.nativeName,
      countryOrName.romanizedEndonym,
      Array.isArray(countryOrName.capital) ? countryOrName.capital[0] : countryOrName.capital
    );
  }
  for (const rawTerm of forbidden) {
    const term = String(rawTerm || '').trim();
    if (!term || term.length < 3) continue;
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`\\b${escaped}(?:ese|ian|ish|an|ic|i)?\\b`, 'gi'), (m) =>
      m.toLowerCase() === term.toLowerCase() ? 'this nation' : 'Native'
    );
  }
  return out;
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

function truncateText(str, maxLen) {
  const s = String(str ?? '').trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, Math.max(1, maxLen - 1)).trimEnd() + '…';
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
  let deg = ((h % 1001) / 1000) * 10 - 5; // -5..+5
  if (Math.abs(deg) < 0.8) deg = deg < 0 ? -1.4 : 1.4;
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

function extractMusicClue(country) {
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

function extractGreetingClue(country) {
  const g = country?.greeting;
  if (!g) {
    const lang = Array.isArray(country?.languages)
      ? country.languages[0]
      : (country?.language || '');
    const langName = typeof lang === 'string' ? lang : (lang?.name || '');
    return langName ? `Spoken language: ${langName}` : 'Listen to the regional voice';
  }
  if (typeof g === 'string') return sanitizeMysteryClue(`"${g}"`, country);
  const script = String(g.native || g.script || g.text || '').trim();
  let roman = String(g.romanized || g.romanization || g.pronunciation || '').trim();

  // Keep Clue 2 crisp and spoiler-free: strip trailing clauses referencing the nation name/endonym.
  if (roman) {
    const forbiddenTerms = [
      country?.name,
      country?.officialName,
      country?.endonym,
      country?.romanizedEndonym
    ]
      .filter((t) => typeof t === 'string' && t.trim().length >= 3)
      .map((t) => t.trim().toLowerCase());
    const hasSpoiler = (s) => {
      const low = s.toLowerCase();
      return forbiddenTerms.some((term) => low.includes(term));
    };

    const sentences = roman.split(/(?<=[!?\.])\s+/).filter(Boolean);
    if (sentences.length > 1 && sentences.some(hasSpoiler)) {
      const cleaned = [];
      for (const s of sentences) {
        if (!hasSpoiler(s)) {
          cleaned.push(s);
        } else {
          // Preserve a greeting opener before prepositions like "till Sweden!" -> "VEL-kom-men!"
          const beforePrep = s.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim();
          if (beforePrep && !hasSpoiler(beforePrep) && beforePrep.length >= 3 && beforePrep.length <= 24 && cleaned.length < 2) {
            cleaned.push(beforePrep.endsWith('!') ? beforePrep : `${beforePrep}!`);
          }
          break;
        }
      }
      roman = cleaned.length ? cleaned.slice(0, 2).join(' ') : sentences[0];
    } else if (sentences.length > 1 && roman.length > 36) {
      roman = sentences[0];
    }
    if (hasSpoiler(roman)) {
      roman = roman.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim();
    }
  }

  const parts = [];
  if (script) parts.push(script);
  if (roman && roman.toLowerCase() !== script.toLowerCase()) {
    parts.push(`"${truncateText(roman, 36)}"`);
  }
  const combined = parts.join(' · ') || 'Listen to the native greeting';
  return sanitizeMysteryClue(combined, country);
}

function extractNatureCultureClue(country) {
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

  // Keep animal & dish concise for compact clue chip readability
  const shortAnimal = animal ? truncateText(animal.split(/[,&(]/)[0].trim(), 32) : '';
  const shortDish = dish ? truncateText(dish.split(/[,&(]/)[0].trim(), 34) : '';

  const bits = [continent];
  if (shortAnimal) bits.push(sanitizeMysteryClue(shortAnimal, country));
  if (shortDish) bits.push(sanitizeMysteryClue(shortDish, country));
  return bits.join(' · ');
}

// ---------------------------------------------------------------------------
// Artistic Vector Passport Stamp SVG Generator (6 Regional Silhouettes)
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

export function renderStampSvg(country, visitInfo = {}) {
  const iso2 = getCountryIso2(country);
  const iso3 = getCountryIso3(country) || iso2 || 'WLD';
  const continent = normalizeContinent(country);
  const meta = CONTINENT_META[continent] || CONTINENT_META.Europe;
  const ink = meta.ink;
  const tilt = stampTiltDegrees(iso2);

  const name = getCountryName(country);
  const nameUpper = truncateText(name.toUpperCase(), 19);
  const rawNative = getCountryNativeName(country);
  const showNative = rawNative && rawNative.toLowerCase() !== name.toLowerCase()
    ? truncateText(rawNative, 18)
    : '';
  const capital = truncateText((getCountryCapital(country) || continent).toUpperCase(), 18);
  const dateLabel = formatStampDate(visitInfo?.firstVisitedAt);
  const visits = Number(visitInfo?.visits || 1);

  const nameFontSize = nameUpper.length > 15 ? 8.2 : nameUpper.length > 12 ? 9.1 : 10.2;
  const capitalFontSize = capital.length > 14 ? 6.8 : 7.5;

  let silhouetteMarkup = '';
  if (meta.shape === 'scalloped') {
    // Asia: Scalloped double-ring seal
    const outerScallop = buildScallopedPath(92, 64, 51, 5.2, 18);
    silhouetteMarkup = `
      <path d="${outerScallop}" fill="${meta.softBg}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="46.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.82"/>
      <circle cx="92" cy="64" r="42.5" fill="none" stroke="${ink}" stroke-width="0.85" stroke-dasharray="2.5 2.5" stroke-opacity="0.65"/>
      <line x1="56" y1="45" x2="128" y2="45" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="56" y1="83" x2="128" y2="83" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <circle cx="49" cy="64" r="1.8" fill="${ink}" fill-opacity="0.75"/>
      <circle cx="135" cy="64" r="1.8" fill="${ink}" fill-opacity="0.75"/>
    `;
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
      <line x1="49" y1="47" x2="135" y2="47" stroke="${ink}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="49" y1="81" x2="135" y2="81" stroke="${ink}" stroke-width="0.9" stroke-opacity="0.6"/>
      <text x="48" y="67" fill="${ink}" font-size="8" text-anchor="middle" opacity="0.8">★</text>
      <text x="136" y="67" fill="${ink}" font-size="8" text-anchor="middle" opacity="0.8">★</text>
    `;
  } else if (meta.shape === 'diamond') {
    // Africa: Diamond-crested stamp
    silhouetteMarkup = `
      <polygon points="92,7 171,64 92,121 13,64" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="miter"/>
      <polygon points="92,14 161,64 92,114 23,64" fill="none" stroke="${ink}" stroke-width="1.1" stroke-opacity="0.85"/>
      <polygon points="92,19 154,64 92,109 30,64" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.62"/>
      <path d="M 85 18 L 92 12 L 99 18 M 85 110 L 92 116 L 99 110" fill="none" stroke="${ink}" stroke-width="1.3"/>
      <line x1="44" y1="47" x2="140" y2="47" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.52"/>
      <line x1="44" y1="81" x2="140" y2="81" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.52"/>
    `;
  } else if (meta.shape === 'hexagonal') {
    // North America: Hexagonal border stamp
    silhouetteMarkup = `
      <polygon points="44,12 140,12 173,64 140,116 44,116 11,64" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="48,18 136,18 165,64 136,110 48,110 19,64" fill="none" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.84"/>
      <polygon points="51,22 133,22 160,64 133,106 51,106 24,64" fill="none" stroke="${ink}" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.55"/>
      <line x1="34" y1="45" x2="150" y2="45" stroke="${ink}" stroke-width="0.95" stroke-opacity="0.6"/>
      <line x1="34" y1="83" x2="150" y2="83" stroke="${ink}" stroke-width="0.95" stroke-opacity="0.6"/>
      <circle cx="31" cy="64" r="2.2" fill="${ink}" fill-opacity="0.75"/>
      <circle cx="153" cy="64" r="2.2" fill="${ink}" fill-opacity="0.75"/>
    `;
  } else if (meta.shape === 'sunburst') {
    // South America: Sunburst oval
    silhouetteMarkup = `
      <g stroke="${ink}" stroke-opacity="0.78">${buildSunburstRays(92, 64, 67, 43, 30)}</g>
      <ellipse cx="92" cy="64" rx="67" ry="43" fill="${meta.softBg}" stroke="${ink}" stroke-width="2.1"/>
      <ellipse cx="92" cy="64" rx="61" ry="37.5" fill="none" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.82"/>
      <ellipse cx="92" cy="64" rx="56.5" ry="33.5" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="2.5 2.5" stroke-opacity="0.58"/>
      <line x1="42" y1="47" x2="142" y2="47" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="42" y1="81" x2="142" y2="81" stroke="${ink}" stroke-width="0.85" stroke-opacity="0.55"/>
    `;
  } else {
    // Oceania: Wave-rimmed circular seal
    const waveOuter = buildWaveCirclePath(92, 64, 52, 3.6, 16);
    silhouetteMarkup = `
      <path d="${waveOuter}" fill="${meta.softBg}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="45.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.84"/>
      <circle cx="92" cy="64" r="41.5" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.6"/>
      <path d="M 55 46 Q 64 42 73 46 T 92 46 T 111 46 T 129 46" fill="none" stroke="${ink}" stroke-width="1" stroke-opacity="0.65"/>
      <path d="M 55 82 Q 64 78 73 82 T 92 82 T 111 82 T 129 82" fill="none" stroke="${ink}" stroke-width="1" stroke-opacity="0.65"/>
    `;
  }

  const isDiamond = meta.shape === 'diamond';
  const dateY = isDiamond ? '35.5' : '34';
  const dateSize = isDiamond ? '6.4' : '7.2';
  const capY = isDiamond ? '43' : '42.5';
  const capLabel = isDiamond ? truncateText(capital, 14) : capital;
  const capSize = isDiamond ? '6.2' : capitalFontSize;
  const nativeY = isDiamond ? '88.5' : '91.5';
  const nativeLabel = isDiamond && showNative ? truncateText(showNative, 13) : showNative;
  const nativeFontSize = isDiamond ? (nativeLabel ? '7.0' : '6.4') : (showNative ? '8.2' : '7.2');
  const entryY = isDiamond ? '96.5' : '100.5';
  const entryFontSize = isDiamond ? '5.6' : (visits > 1 ? '6.4' : '6.2');
  const entrySpacing = isDiamond ? '0.8' : (visits > 1 ? '1' : '1.2');

  return `
    <svg class="pq-stamp-svg" viewBox="0 0 184 128" role="img" aria-label="Passport stamp for ${escapeHtml(name)}">
      <g transform="rotate(${tilt} 92 64)" opacity="0.94">
        ${silhouetteMarkup}
        <text x="92" y="${dateY}" fill="${ink}" font-family="'Georgia', 'Times New Roman', serif" font-size="${dateSize}" font-weight="700" letter-spacing="1.5" text-anchor="middle" opacity="0.88">${escapeHtml(dateLabel)}</text>
        <text x="92" y="${capY}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${capSize}" font-weight="600" letter-spacing="1.0" text-anchor="middle" opacity="0.82">${escapeHtml(capLabel)}</text>
        <text x="92" y="64" fill="${ink}" font-family="'Georgia', 'Times New Roman', serif" font-size="22" font-weight="800" letter-spacing="3.2" text-anchor="middle">${escapeHtml(iso3)}</text>
        <text x="92" y="76.5" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${nameFontSize}" font-weight="700" letter-spacing="1.1" text-anchor="middle">${escapeHtml(nameUpper)}</text>
        ${nativeLabel
          ? `<text x="92" y="${nativeY}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="${nativeFontSize}" font-weight="600" text-anchor="middle" opacity="0.88">${escapeHtml(nativeLabel)}</text>`
          : `<text x="92" y="${nativeY}" fill="${ink}" font-family="'Georgia', serif" font-size="${nativeFontSize}" font-weight="600" letter-spacing="1.2" text-anchor="middle" opacity="0.76">${escapeHtml(meta.short.toUpperCase())}</text>`
        }
        ${visits > 1
          ? `<text x="92" y="${entryY}" fill="${ink}" font-family="system-ui, sans-serif" font-size="${entryFontSize}" font-weight="700" letter-spacing="${entrySpacing}" text-anchor="middle" opacity="0.72">★ ${visits} VISITS</text>`
          : `<text x="92" y="${entryY}" fill="${ink}" font-family="system-ui, sans-serif" font-size="${entryFontSize}" font-weight="600" letter-spacing="${entrySpacing}" text-anchor="middle" opacity="0.65">ATLAS ENTRY</text>`
        }
      </g>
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
    :where(.modal-close:hover) {
      background: rgba(255, 255, 255, 0.14);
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
    :where(.pq-ring-btn:hover),
    :where(.pq-ring-btn.is-active) {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(229, 184, 91, 0.55);
      transform: translateY(-1px);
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
    :where(.stamp-card:hover) {
      transform: translateY(-2px);
      border-color: rgba(229, 184, 91, 0.58);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.34);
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
    :where(.pq-btn:hover) {
      background: rgba(255, 255, 255, 0.14);
    }
    :where(.pq-btn-primary) {
      background: linear-gradient(135deg, #e5b85b, #cc9433);
      border-color: rgba(255, 232, 175, 0.6);
      color: #0b1426;
      font-weight: 700;
    }
    :where(.pq-btn-primary:hover) {
      filter: brightness(1.06);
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
    onPassportChange = null,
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
    this.onPassportChange = typeof onPassportChange === 'function' ? onPassportChange : null;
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
    this.resetConfirmArmed = false;
    this.activeQuest = null; // { type: 'mystery' | 'borderhop' | 'trail', ... }
    this.lastMysteryIso2 = null;
    this._lastBorderHopIndex = -1;
    this._borderHopDeck = [];
    this._lastTrailId = null;
    this._trailDeck = [];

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

      const depthTier = VALID_DEPTHS.has(parsed.depthTier) ? parsed.depthTier : 'navigator';

      return {
        visited,
        completedQuests,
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
              class="stamp-card"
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
            Spin the 3D Earth and tap any nation to collect its regional vintage stamp, or set sail on a guided Grand Voyage.
          </div>
          <div class="pq-actions-row" style="justify-content:center;margin-top:4px;">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">⛵ Start Grand Voyage</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">🧭 Open Quests</button>
          </div>
        </div>`;

    const resetControls = this.resetConfirmArmed
      ? `
        <div class="pq-actions-row" style="align-items:center;">
          <span style="font-size:0.8rem;color:#ffb8b8;">Erase all passport stamps &amp; quest progress?</span>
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
              <p>Click any collected stamp to fly directly back to that nation</p>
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
                  <div class="pq-stat-val">${rank.completedCount}</div>
                  <div class="pq-stat-lbl">Quests</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${this.state.bestMysteryStreak}</div>
                  <div class="pq-stat-lbl">Best Streak</div>
                </div>
              </div>
            </div>

            <div class="continent-rings" aria-label="Continental Mastery Rings">
              ${ringsHtml}
            </div>

            <div class="pq-filter-row" role="tablist" aria-label="Filter stamps by continent">
              ${filterPillsHtml}
            </div>

            ${stampsHtml}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">🧭 Discovery Quests</button>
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

    const activeBannerNotice = activeState
      ? `
        <div class="pq-rank-card" style="padding:12px 16px;">
          <div>
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:#5ce1e6;font-weight:700;">Active Expedition</div>
            <div style="font-size:0.96rem;font-weight:700;color:#fff6df;margin-top:2px;">${escapeHtml(activeState.summary)}</div>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="close-modal">Resume on Globe</button>
            <button type="button" class="pq-btn pq-btn-danger" data-pq-action="stop-quest">End Quest</button>
          </div>
        </div>
      `
      : '';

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

    return `
      <div class="atlas-modal-backdrop" data-pq-backdrop="true" role="dialog" aria-modal="true" aria-label="Discovery Quests">
        <div class="atlas-modal">
          <div class="modal-header">
            <div class="pq-title-group">
              <h2>Open-World Discovery Quests</h2>
              <p>Play directly on the 3D Earth — listen to melodies, cross borders, and illuminate cultural trails</p>
            </div>
            <button type="button" class="modal-close" data-pq-action="close-modal" aria-label="Close Quests">✕</button>
          </div>
          <div class="pq-modal-body">
            ${activeBannerNotice}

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
    this._saveState();
    this._notifyPassportChange();
    this.onToast?.('World Passport Reset', 'All stamps cleared — a fresh journey begins.');
    if (this.activeModal === 'passport') {
      this._renderModal();
    }
  }

  // -------------------------------------------------------------------------
  // Quest Mode A: Audio & Flag Mystery
  // -------------------------------------------------------------------------

  startMysteryQuest() {
    this.closeModal();
    if (this.tourState.active) this.stopTour();
    this._clearGlobeQuestVisuals();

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
      solved: false
    };

    this._playMelody(target);
    this._renderBanner();
  }

  _handleMysteryClick(clicked) {
    const q = this.activeQuest;
    if (!q || q.type !== 'mystery') return { consumed: false };
    if (q.solved) return { consumed: false };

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
        this.onSelectCountry(q.targetIso2, { openDossier: false, fly: true, source: 'quest-win' });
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

    if (!this.activeQuest) {
      return { consumed: false };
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
    const q = this.activeQuest;
    if (!q) return null;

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

    if (!this.activeQuest) {
      this.bannerRootEl.innerHTML = '';
      return;
    }

    if (this.activeQuest.type === 'mystery') {
      this.bannerRootEl.innerHTML = this._buildMysteryBannerHtml();
    } else if (this.activeQuest.type === 'borderhop') {
      this.bannerRootEl.innerHTML = this._buildBorderHopBannerHtml();
    } else if (this.activeQuest.type === 'trail') {
      this.bannerRootEl.innerHTML = this._buildTrailBannerHtml();
    }
  }

  _buildMysteryBannerHtml() {
    const q = this.activeQuest;
    const t = q.target;

    if (q.solved) {
      return `
        <div class="quest-banner" role="region" aria-label="Mystery Solved">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(q.targetIso2, 'pq-flag-clue')}
              <div>
                <div class="pq-banner-title">🎉 ${escapeHtml(getCountryName(t))} Discovered!</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${escapeHtml(getCountryCapital(t))} · ${escapeHtml(normalizeContinent(t))}
                </div>
              </div>
            </div>
            <span class="pq-banner-badge">🔥 Streak ${this.state.mysteryStreak}</span>
          </div>
          <div class="pq-feedback is-win">${escapeHtml(q.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-mystery">🎵 Next Mystery</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-target-dossier">📖 Open Dossier</button>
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
              <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-border-end-dossier">📖 Open Dossier</button>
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

    // Quest actions
    if (action === 'replay-music' && q?.type === 'mystery') {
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
      this.stopQuest();
      this.onSelectCountry?.(iso2, { openDossier: true, fly: true });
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

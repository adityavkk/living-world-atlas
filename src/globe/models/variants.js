export function stripDiacritics(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/[–—]/g, ' ');
}

// Arid / desert / dry-savanna nations where mountains are sunlit sandstone/ochre massifs (NEVER snowy Swiss Alps!)
const ARID_PEAK_ISOS = new Set([
  'EG', 'DZ', 'TD', 'NA', 'SD', 'NE', 'ML', 'MR', 'LY', 'SA', 'OM', 'YE',
  'JO', 'AE', 'IL', 'TN', 'MA', 'ER', 'DJ', 'SO', 'QA', 'BH', 'KW', 'IQ',
  'TM', 'UZ', 'KZ', 'AU'
]);

export function getAlpinePeakVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const b = String(biome || country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  const rawLat = landmark?.lat ?? country?.lat;
  const latAbs = Number.isFinite(Number(rawLat)) ? Math.abs(Number(rawLat)) : 45;

  // Explicit snowy/glacial high-mountain exceptions even inside arid/tropical countries
  // (e.g., Cradle Mountain Tasmania, Tien Shan/Alatau KZ/UZ, Mount Kenya, Rwenzori, Mérida Andes Pico Bolívar, Mount Wilhelm)
  const isExplicitSnowAlpine = /\b(cradle\s+mountain|snowy\s+mountains|kosciuszko|glacier|glacial|snow-capped|snow-frosted|snow\s+leopard|tien\s+shan|alatau|chimgan|pamir|altai|rwenzori|mount\s+kenya|pico\s+bolivar|merida\s+andes|mount\s+wilhelm|aconcagua|everest|annapurna|matterhorn|mont\s+blanc|grossglockner|torres\s+del\s+paine|tatras|triglav|kirkjufell|aoraki|mount\s+cook|phobjikha)\b/.test(text);

  // 1. Arid / Desert / Dry-Savanna Sandstone & Ochre Rocky Massifs (NO snow, NO pine, NO chalet!)
  const isNamedAridPeak = /\b(sinai|hoggar|ennedi|spitzkoppe|barkal|air\s+mountain|air\s+mountains|tibesti|tassili|wadi|desert|mesa|butte|jebel|gebel|sindou|isalo|sibebe|zuma\s+rock|humahuaca|seven-color|nemrut|sulaiman-too)\b/.test(name);
  const isAridRegion = b === 'desert' || (ARID_PEAK_ISOS.has(iso) && (b === 'desert' || b === 'savanna'));
  if (!isExplicitSnowAlpine && (isNamedAridPeak || isAridRegion)) {
    return 'arid';
  }

  // 2. Tropical / Island Verdant Emerald Granite Peaks (NO snow, NO Swiss chalet!)
  const isNamedTropicalPeak = /\b(morne|piton|pitons|kokoda|owen\s+stanley|blue\s+and\s+john\s+crow|pico\s+duarte|pico\s+basile|pico\s+cao|kinabalu|roraima|nimba|mulanje|nyika|mahale|ramelau|wuteve|nevis\s+peak|kinyeti|kyaiktiyo|fouta\s+djallon|dame\s+de\s+mali|tana\s+toraja|command\s+ridge)\b/.test(name);
  if (!isExplicitSnowAlpine && (isNamedTropicalPeak || b === 'tropical' || b === 'island' || (b === 'savanna' && latAbs < 22))) {
    return 'tropical';
  }

  // 3. Snowy Alpine / Boreal / High-Andes / Himalayan Granite Massif
  return 'snowy';
}

export function getTerracedHillsVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (/\b(tulip|tulips|keukenhof|bollenstreek|flower\s+fields)\b/.test(text)) {
    return 'tulip';
  }
  if (/\b(rice\s+terrace|rice\s+terraces|banaue|batad|jatiluwih|tegallalang|mu\s+cang\s+chai|sa\s+pa|subak|paddy|rice\s+staircases)\b/.test(text)
      || (['PH', 'ID', 'VN', 'CN', 'JP', 'NP', 'LA'].includes(iso) && /\b(rice|terrace|terraces)\b/.test(text))) {
    return 'rice';
  }
  return 'vineyard';
}

export function getTimberVillageVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const b = String(biome || country?.biome || landmark?.biome || 'temperate').toLowerCase();
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (/\b(rovaniemi|arctic\s+circle|santa\s+claus\s+village|lapland)\b/.test(name)
      || (b === 'arctic' && /\b(cabin|village|reindeer|sami)\b/.test(text))) {
    return 'arctic_cabin';
  }
  if (/\b(pentecost|nagol|kalinago|falekaupule|maneapa|chief\s+roi\s+mata|utheemu|carbet|longhouse)\b/.test(name)
      || b === 'island'
      || b === 'tropical'
      || ['VU', 'DM', 'TV', 'KI', 'MV', 'SB', 'FJ', 'WS', 'TO', 'PG'].includes(iso)) {
    return 'island_village';
  }
  return 'nordic_wharf';
}

// Landlocked nations & inland mountain-glacier keywords where glacier_fjord renders
// an Alpine Glacier & Icefield with ZERO sea / oceanDeep water (e.g. Jungfrau-Aletsch CH, Karakoram PK!)
const LANDLOCKED_GLACIER_ISOS = new Set([
  'CH', 'AT', 'LI', 'AD', 'NP', 'BT', 'KG', 'TJ', 'KZ', 'UZ', 'BO', 'AM', 'AZ', 'GE',
  'SK', 'CZ', 'HU', 'RS', 'MK', 'ET', 'UG', 'RW', 'BI', 'MW', 'ZM', 'ZW', 'BW', 'LS',
  'SZ', 'AF', 'MN', 'LA', 'PY', 'LU', 'SM', 'VA', 'BY', 'MD', 'XK', 'BF', 'CF', 'TD',
  'ML', 'NE', 'SS'
]);

const COASTAL_FJORD_RE = /\b(fjord|fjords|fiord|fiords|sound|bay|ilulissat|svalbard|vatnajokull|jokulsarlon|geiranger|milford|kenai|lofoten|lagoon|archipelago|arctic\s+sea|greenland)\b/;
const ALPINE_GLACIER_RE = /\b(aletsch|jungfrau|matterhorn|mont\s+blanc|glacier\s+national|athabasca|columbia\s+icefield|grossglockner|rhone\s+glacier|mer\s+de\s+glace|pasterze|fedchenko|baltoro|siachen|khumbu|huascaran|quelccaya|cotopaxi|chimborazo|kilimanjaro|rwenzori|karakoram|pamir|tian\s+shan|tien\s+shan|altai|caucasus|alps|alpine|lauterbrunnen|hunza)\b/;

export function getGlacierFjordVariant({ biome = 'temperate', country = null, landmark = null } = {}) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const text = `${name} ${tagline}`;
  if (COASTAL_FJORD_RE.test(name)) {
    return 'fjord';
  }
  if (LANDLOCKED_GLACIER_ISOS.has(iso) || ALPINE_GLACIER_RE.test(text)) {
    return 'alpine';
  }
  return 'fjord';
}

export function getArchetypeVariant(archetype, ctxInfo) {
  if (archetype === 'glacier_fjord') return getGlacierFjordVariant(ctxInfo);
  if (archetype === 'alpine_peak') return getAlpinePeakVariant(ctxInfo);
  if (archetype === 'terraced_hills') return getTerracedHillsVariant(ctxInfo);
  if (archetype === 'timber_village') return getTimberVillageVariant(ctxInfo);
  return '';
}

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

  if (/sindou|isalo/.test(name)) return 'savanna_massif';
  if (/sulaiman-too/.test(name)) return 'steppe_ridge';

  // Explicit snowy/glacial high-mountain exceptions even inside arid/tropical countries
  // (e.g., Cradle Mountain Tasmania, Tien Shan/Alatau KZ/UZ, Mount Kenya, Rwenzori, Mérida Andes Pico Bolívar, Mount Wilhelm)
  const isExplicitSnowAlpine = /\b(toubkal|hkakabo razi|damavand|cotopaxi|chimborazo|cradle\s+mountain|snowy\s+mountains|kosciuszko|glacier|glacial|snow-capped|snow-frosted|snow\s+leopard|tien\s+shan|alatau|chimgan|pamir|altai|rwenzori|mount\s+kenya|pico\s+bolivar|merida\s+andes|mount\s+wilhelm|aconcagua|everest|annapurna|matterhorn|mont\s+blanc|grossglockner|torres\s+del\s+paine|tatras|triglav|kirkjufell|aoraki|mount\s+cook|phobjikha)\b/.test(text);

  // 1. Arid / Desert / Dry-Savanna Sandstone & Ochre Rocky Massifs (NO snow, NO pine, NO chalet!)
  const isNamedAridPeak = /\b(sinai|hoggar|ennedi|spitzkoppe|barkal|air\s+mountain|air\s+mountains|tibesti|tassili|wadi|desert|mesa|butte|jebel|gebel|sibebe|zuma\s+rock|humahuaca|seven-color|nemrut)\b/.test(name);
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
  const name = stripDiacritics(ctxInfo.landmark?.name).toLowerCase();
  const iso = ctxInfo.country?.iso2 || ctxInfo.landmark?.iso2;
  if (archetype === 'lake_wetland') {
    if (/fann mountains/.test(name)) return 'upland';
    if (/uros floating/.test(name)) return 'reed_islands';
    if (/stilt village|kampong|tonle sap|inle lake|sepik river|kerala backwaters/.test(name)) return 'stilt_village';
    if (/codrington lagoon|sundarbans|mangrove|tortuguero|zapata|pongara|sungei buloh|caroni|saloum|conkouati/.test(name)) return 'mangrove';
    if (/meeting of waters|confluence/.test(name)) return 'confluence';
    if (/mesopotamian marshes|okavango|pantanal|delta|sudd|wetland|flyway|djoudj|floodplain|inagua|river mouth|estuary|hula valley|korgalzhyn|rusizi|chitwan|kaziranga/.test(name)) return 'delta';
  }
  if (archetype === 'coral_atoll') {
    if (/molinere/.test(name)) return 'sculpture_garden';
    if (/whale|humpback/.test(name)) return 'whale_bay';
    if (/blowholes|coral pinnacles/.test(name)) return 'blowholes';
    if (/tarawa|maneaba/.test(name)) return 'causeway';
    if (/archipelago|cays|islands|raja ampat|marovo|poilao|rennell|m[oó]heli|skull island/.test(name)) return 'archipelago';
    if (/reef|marine park|marine conservation|hanifaru|chuuk/.test(name)) return 'reef_shelf';
  }
  if (archetype === 'alpine_peak' && getAlpinePeakVariant(ctxInfo) === 'snowy') {
    if (/lake|pleso|hallstatt|pokhara/.test(name)) return 'alpine_lake';
    if (/highway|high alpine road|sani top|khinalug|deosai/.test(name)) return 'alpine_pass';
    if (/corridor|valley|chamonix|triglav/.test(name)) return 'alpine_valley';
    if (/mountains|peaks|andes|mavrovo|seoraksan|carpathian|eryri|olympus/.test(name)) return 'alpine_ridge';
  }
  if (archetype === 'rainforest_canopy') {
    if (/canopy walk|lekki|ulu temburong/.test(name)) return 'walkway';
    if (/palm|cocora/.test(name)) return 'palm_grove';
    if (/cloud forest|bwindi|kahuzi|kibira|escarpment|voltzberg|monte alen|brownsberg|main ridge|madidi/.test(name)) return 'mist_forest';
    if (/botanic|botanical/.test(name)) return 'botanic';
  }
  if (archetype === 'colonial_plaza') {
    if (/dili waterfront/.test(name)) return 'quayside';
    if (['VN','MY','PH','TL'].includes(iso)) return 'shophouses';
    if (/bay|island|promenade|port |riverfront|rambla|grand-bassam|cartagena|bridgetown|havana|bolama|monrovia|valparaiso|casco viejo|paramaribo|levuka|togoville/.test(name)) return 'quayside';
  }
  if (archetype === 'adobe_citadel') {
    if (/chefchaouen|sidi bou said/.test(name)) return 'blue_medina';
    if (/port |shangani|stone town|lamu|jeddah|muharraq/.test(name)) return 'coral_port';
    if (/jerusalem|nablus|hebron/.test(name)) return 'stone_quarter';
    if (/bamiyan|bandiagara/.test(name)) return 'cliff_niches';
    if (/mohenjo-daro|sarazm|merv|al zubarah|loropeni|nisa\b/.test(name)) return 'excavation';
    if (iso === 'YE' || /rijal almaa/.test(name)) return 'tower_houses';
    if (/medina|quarter|souq|casbah|harar|yazd|ghadames|caravan|margilan/.test(name)) return 'medina';
  }
  if (archetype === 'coral_atoll' && /majuro/.test(name)) return 'majuro';
  if (archetype === 'mosque_minaret' && ['NE', 'BF', 'CI'].includes(iso)) return 'sahel';
  if (archetype === 'pagoda_temple' && iso === 'BT') return 'dzong';
  if (archetype === 'pagoda_temple' && ['TH', 'LA', 'KH', 'LK', 'VN'].includes(iso)) return 'temple_hall';
  if (archetype === 'coastal_lighthouse' && /moher|m[oø]ns klint|shiretoko|valdes|bathsheba/.test(name)) return 'cliffs';
  if (archetype === 'coral_atoll' && /blue hole|jellyfish lake/.test(name)) return 'blue_hole';
  if (archetype === 'coral_atoll' && /galibi|beach|anse source|beau vallon|las aguilas|laura|nosy be|lalomanu|maracas|yasawa/.test(name)) return 'beach';
  if (archetype === 'baobab_savanna' && /sir bani yas|kalahari/.test(name)) return 'dry_scrub';
  if (archetype === 'baobab_savanna' && /maasai mara|amboseli|serengeti|chaco|yala|queen elizabeth|akagera/.test(name)) return 'grassland';
  if (archetype === 'alpine_peak' && /rhumsiki|vinicunca|simien|thaba bosiu|sehlabathebe|drakensberg|roraima|monte titano|sibebe|zuma rock|daallo|nyika|mulanje/.test(name)) return 'highland';
  if (archetype === 'glacier_fjord' && /laponia|icehotel/.test(name)) return 'tundra';
  if (archetype === 'lake_wetland' && /saimaa|upper sure|killarney|yojoa|sun moon lake|skadar|balaton/.test(name)) return 'wooded';
  if (archetype === 'desert_arch_dunes') {
    if (/oasis|ounianga/.test(name)) return 'oasis';
    if (/erg chebbi|lut desert|atacama/.test(name)) return 'sand_sea';
    if (!/tassili|wadi rum|acacus/.test(name)) return 'badlands';
  }
  if (archetype === 'cathedral_spire') {
    if (/hill of crosses/.test(name)) return 'crosses';
    if (/wooden|troodos|st. george.s/.test(name)) return 'timber_church';
    if (/monaster|patriarchate|geghard|de[cč]ani|tatev/.test(name)) return 'cloister';
    if (/basilica|sophia|chisinau|leon cathedral/.test(name)) return 'basilica';
    if (/romanesque|bethlehem|trinidad de parana|sistine chapel/.test(name)) return 'chapel';
  }
  if (archetype === 'fortress_castle') {
    if (/malbork|mir castle|brest fortress|turaida|wawel/.test(name)) return 'brick_keep';
    if (/guaita|cesta tower|spis castle|gjirokaster|vaduz|gutenberg|dinant|vianden|bock casemates|kamianets|hohensalzburg/.test(name)) return 'ridge_fort';
    if (/soroca|kuressaare|gravensteen|chillon|kronborg|bratislava|sighisoara|tallinn/.test(name)) return 'stone_keep';
    if (/sea fortress|sea fort|grand harbour|suomenlinna|cape coast|brimstone|galle dutch|castillo|mutsamudu|kunta kinteh|citadelle laferriere|fort charlotte|queen's staircase|sans-souci/.test(name)
        || ['CA', 'GH', 'KN', 'GM', 'HT', 'CU', 'BS', 'KM', 'LK', 'TW'].includes(iso)) return 'bastion';
    if (['AZ', 'BD', 'IL', 'JO', 'KG', 'PS', 'SY', 'TJ', 'PE', 'GE', 'MG', 'CM', 'NG', 'BJ', 'RW'].includes(iso)) return 'citadel';
  }
  if (archetype === 'colonial_plaza' && (ctxInfo.country?.continent === 'Europe' || ['CY', 'MT'].includes(iso))) return 'old_town';
  if (archetype === 'aqueduct_bridge' && /katse dam|itaipu|delta works/.test(name)) return 'dam';
  if (archetype === 'karst_caves' && !/to-sua|sea cave|lagoon|carrera|cove|coast|island|bay|benagil|devil's bridge|puerto princesa|emerald pool|los haitises/.test(name)) return 'inland';
  if (archetype === 'lake_wetland' && /baikal|sevan|issyk-kul|band-e-amir|khovsgol|ohrid|morskie oko|tristaina|rila glacial|almaty lake|sary-chelek/.test(name)) return 'upland';
  if (archetype === 'volcano_peak' && /crater lake|coatepeque|atitlan|sete cidades|ngorongoro|grand etang|paektu/.test(name)) return 'caldera';
  if (archetype === 'volcano_peak' && !/active volcano|nyiragongo|etna|masaya|hawai|la soufriere|mayon|tavurvur/.test(name)) return 'quiet';
  if (archetype === 'lowland_palace') {
    if (name.includes('diocletian')) return 'roman';
    return name.includes('nesvizh') ? 'renaissance' : 'baroque';
  }
  if (archetype === 'coastal_dunes') {
    if (/khor al adaid/.test(name)) return 'inland_sea';
    if (/ras al jinz/.test(name)) return 'turtle_beach';
    if (/banc d.arguin/.test(name)) return 'sandbanks';
    if (/curonian|grenen|kolka/.test(name)) return 'baltic';
    if (/lencois/.test(name)) return 'lagoon';
    return /sigatoka/.test(name) ? 'pacific' : 'fog';
  }
  if (archetype === 'waterfall_canyon' && !/falls|waterfall|cascad|cataract|gullfoss/.test(name)
      && /tundavala|gorge|canyon|valley|meanders|rhine|rift|danube|durmitor|đerdap|quebrada/.test(name)) return 'gorge';
  if (archetype === 'rainforest_canopy' && (/black forest|shouf cedar|khosrov|day forest|wolong|sutjeska|monarch butterfly|sgang gwaay|mtirala|bialowieza|belovezhskaya/.test(name)
      || Math.abs(ctxInfo.landmark?.lat) > 38)) return 'temperate';
  if (archetype === 'glacier_fjord') return getGlacierFjordVariant(ctxInfo);
  if (archetype === 'alpine_peak') return getAlpinePeakVariant(ctxInfo);
  if (archetype === 'terraced_hills') return getTerracedHillsVariant(ctxInfo);
  if (archetype === 'timber_village') return getTimberVillageVariant(ctxInfo);
  return '';
}

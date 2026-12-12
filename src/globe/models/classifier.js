import { REGIONAL_RULES } from './registry.js';
import { stripDiacritics, getArchetypeVariant } from './variants.js';

const ARCHETYPE_LABELS = {
  lowland_palace:     'Baroque Palace & Formal Gardens',
  coastal_dunes:      'Coastal Dune Field',
  glacier_fjord:      'Glacier & Ice Fjord',
  salt_flat_mirror:   'Crystalline Salt Flat Mirror',
  karst_caves:        'Karst Spires & Cavern',
  aqueduct_bridge:    'Historic Arched Bridge',
  steppe_yurt:        'Nomadic Steppe Yurt',
  colonial_plaza:     'Historic Plaza & Bell Tower',
  mosque_minaret:     'Grand Mosque & Minarets',
  cathedral_spire:    'Historic Cathedral & Spires',
  pagoda_temple:      'Tiered Pagoda Sanctuary',
  ancient_ruins:      'Ancient Stone Colonnade',
  fortress_castle:    'Hilltop Fortress & Castle',
  stepped_pyramid:    'Stepped Temple Pyramid',
  adobe_citadel:      'Earthen Adobe Citadel',
  volcano_peak:       'Volcanic Caldera Peak',
  alpine_peak:        'Alpine Mountain Peaks',
  coral_atoll:        'Lagoon & Coral Atoll',
  waterfall_canyon:   'Cascading Canyon Falls',
  desert_arch_dunes:  'Sandstone Arch & Dunes',
  baobab_savanna:     'Baobab Savanna Reserve',
  rainforest_canopy:  'Emergent Rainforest Sanctuary',
  modern_skyline:     'Architectural City Skyline',
  coastal_lighthouse: 'Coastal Headland Lighthouse',
  terraced_hills:     'Sunlit Agricultural Terraces',
  lake_wetland:       'Serene Lake & Reed Wetlands',
  geothermal_springs: 'Geothermal Geyser & Springs',
  historic_hall:      'Classical Cultural Hall & Museum',
  megalith_monoliths: 'Ancient Stone Monoliths & Megaliths',
  timber_village:     'Historic Wooden Wharf & Settlement'
};

const ARCHETYPE_VARIANT_LABELS = {
  'cathedral_spire:crosses': 'Pilgrimage hill',
  'cathedral_spire:timber_church': 'Timber church',
  'cathedral_spire:cloister': 'Monastic court',
  'cathedral_spire:basilica': 'Domed basilica',
  'cathedral_spire:chapel': 'Chapel and bell tower',
  'fortress_castle:brick_keep': 'Brick castle',
  'fortress_castle:ridge_fort': 'Ridge fortress',
  'fortress_castle:stone_keep': 'Fortified stone court',
  'lake_wetland:reed_islands': 'Reed islands',
  'lake_wetland:stilt_village': 'Village on stilts',
  'lake_wetland:mangrove': 'Mangrove channels',
  'lake_wetland:confluence': 'River confluence',
  'lake_wetland:delta': 'Wetland waterways',
  'coral_atoll:sculpture_garden': 'Underwater sculpture garden',
  'coral_atoll:whale_bay': 'Whale sanctuary',
  'coral_atoll:blowholes': 'Wave-carved coast',
  'coral_atoll:causeway': 'Lagoon village',
  'coral_atoll:archipelago': 'Island chain',
  'coral_atoll:reef_shelf': 'Coral garden',
  'alpine_peak:alpine_lake': 'Mountain lake',
  'alpine_peak:alpine_pass': 'Mountain pass',
  'alpine_peak:alpine_valley': 'Glacial valley',
  'alpine_peak:alpine_ridge': 'Alpine ridge',
  'rainforest_canopy:walkway': 'Canopy walkway',
  'rainforest_canopy:palm_grove': 'Palm grove',
  'rainforest_canopy:mist_forest': 'Montane forest',
  'rainforest_canopy:botanic': 'Botanic garden',
  'colonial_plaza:quayside': 'Historic waterfront',
  'colonial_plaza:shophouses': 'Merchant quarter',
  'adobe_citadel:blue_medina':     'Blue Hillside Medina',
  'adobe_citadel:coral_port':      'Coral-Stone Trading Port',
  'adobe_citadel:stone_quarter':   'Limestone Old City',
  'adobe_citadel:tower_houses':    'Terraced Tower Houses',
  'adobe_citadel:medina':          'Courtyard Medina',
  'adobe_citadel:excavation':      'Excavated Settlement',
  'adobe_citadel:cliff_niches':    'Sandstone Cliff Niches',
  'coral_atoll:majuro':           'Majuro Lagoon and Cultural Museum',
  'mosque_minaret:sahel':          'Sahelian Earthen Mosque',
  'pagoda_temple:dzong':           'Bhutanese Dzong',
  'pagoda_temple:temple_hall':     'Tiered Temple Hall',
  'coastal_lighthouse:cliffs':     'Coastal Escarpment',
  'coral_atoll:blue_hole':         'Blue Hole & Reef',
  'coral_atoll:beach':             'Sheltered Island Beach',
  'baobab_savanna:dry_scrub':      'Desert Scrub',
  'baobab_savanna:grassland':      'Open Grassland',
  'alpine_peak:highland':          'Rocky Highland Plateau',
  'glacier_fjord:tundra':          'Subarctic Wilderness',
  'lake_wetland:wooded':           'Wooded Lakeshore',
  'volcano_peak:quiet':            'Volcanic Cone & Crater',
  'fortress_castle:bastion':       'Bastioned Fortress',
  'fortress_castle:citadel':       'Walled Stone Citadel',
  'colonial_plaza:old_town':       'Old Town Square',
  'aqueduct_bridge:dam':           'Dam & Reservoir',
  'karst_caves:inland':            'Limestone Caverns',
  'lake_wetland:upland':           'Mountain & Northern Lakes',
  'volcano_peak:caldera':          'Volcanic Crater Lake',
  'lowland_palace:roman':          'Roman Palace & Peristyle',
  'lowland_palace:renaissance':    'Renaissance Courtyard Palace',
  'coastal_dunes:baltic':          'Baltic Dunes & Maritime Pines',
  'coastal_dunes:lagoon':          'White Dunes & Seasonal Lagoons',
  'coastal_dunes:inland_sea':      'Tidal Inlet and Singing Dunes',
  'coastal_dunes:turtle_beach':    'Green Turtle Nesting Beach',
  'coastal_dunes:sandbanks':       'Saharan Tidal Flats and Migrating Birds',
  'coastal_dunes:fog':             'Atlantic Fog Dunes',
  'desert_arch_dunes:oasis':       'Desert Oasis',
  'desert_arch_dunes:sand_sea':    'Wind-Sculpted Desert',
  'desert_arch_dunes:badlands':    'Eroded Desert Escarpment',
  'coastal_dunes:pacific':         'Pacific Coastal Dunes',
  'lowland_palace:baroque':        'Baroque Palace & Gardens',
  'waterfall_canyon:gorge':        'River Gorge',
  'rainforest_canopy:temperate':   'Temperate Forest',
  'glacier_fjord:alpine':          'Alpine Glacier & Icefield',
  'alpine_peak:arid':              'Desert Sandstone Massif',
  'alpine_peak:tropical':          'Tropical Mountain Peaks',
  'terraced_hills:rice':           'Emerald Rice Terraces',
  'terraced_hills:tulip':          'Blooming Tulip Fields',
  'timber_village:nordic_wharf':   'Historic Wooden Wharf & Settlement',
  'timber_village:arctic_cabin':   'Arctic Lapland Timber Village',
  'timber_village:island_village': 'Traditional Timber & Ceremonial Village'
};

export const BESPOKE_RULES = [
  ...REGIONAL_RULES,
  { modelId: 'eiffel_tower',          archetype: 'modern_skyline',    label: 'Eiffel Tower',                   match: (n, iso) => n.includes('eiffel') && (!iso || iso === 'FR') },
  { modelId: 'pont_du_gard',          archetype: 'aqueduct_bridge',   label: 'Pont du Gard Aqueduct',          match: (n) => n.includes('pont du gard') },
  { modelId: 'chateau_chambord',      archetype: 'fortress_castle',   label: 'Château de Chambord',            match: (n) => n.includes('chambord') },
  { modelId: 'mont_saint_michel',     archetype: 'cathedral_spire',   label: 'Mont-Saint-Michel Abbey',        match: (n) => n.includes('mont-saint-michel') || n.includes('mont saint michel') },
  { modelId: 'giza_pyramids',         archetype: 'stepped_pyramid',   label: 'Great Pyramids of Giza',         match: (n, iso) => n.includes('giza') || (iso === 'EG' && n.includes('pyramid')) },
  { modelId: 'karnak_temple',         archetype: 'ancient_ruins',     label: 'Karnak Temple Complex',          match: (n) => n.includes('karnak') },
  { modelId: 'taj_mahal',             archetype: 'mosque_minaret',    label: 'Taj Mahal',                      match: (n) => n.includes('taj mahal') },
  { modelId: 'mount_fuji',            archetype: 'volcano_peak',      label: 'Mount Fuji',                     match: (n) => n.includes('mount fuji') || n.includes('mt fuji') || n.includes('mt. fuji') },
  { modelId: 'floating_torii',        archetype: 'pagoda_temple',     label: 'Itsukushima Floating Torii',     match: (n, iso) => n.includes('itsukushima') || n.includes('miyajima') || (iso === 'JP' && n.includes('floating torii')) },
  { modelId: 'japanese_pagoda',       archetype: 'pagoda_temple',     label: 'Kyoto Pagoda & Torii',           match: (n, iso) => (iso === 'JP' && (n.includes('fushimi') || n.includes('kyoto') || n.includes('himeji') || n.includes('pagoda') || n.includes('kinkaku'))) || n.includes('fushimi inari') || n.includes('himeji') },
  { modelId: 'colosseum',             archetype: 'ancient_ruins',     label: 'Roman Colosseum',                match: (n) => n.includes('colosseum') || n.includes('coliseum') },
  { modelId: 'vatican_dome',          archetype: 'cathedral_spire',   label: "St. Peter's Basilica",           match: (n, iso) => ((/\b(st\.?\s*peter|saint\s+peter)\b/.test(n) && !n.includes('petersburg')) || (iso === 'VA' && n.includes('basilica'))) },
  { modelId: 'florence_duomo',        archetype: 'cathedral_spire',   label: 'Florence Duomo',                 match: (n, iso) => n.includes('florence duomo') || (iso === 'IT' && n.includes('duomo')) },
  { modelId: 'venice_campanile',      archetype: 'cathedral_spire',   label: 'Venice Grand Canal & San Marco', match: (n, iso) => n.includes('venice') || (iso === 'IT' && n.includes('san marco')) },
  { modelId: 'dolomites_peaks',       archetype: 'alpine_peak',       label: 'Dolomites (Tre Cime)',           match: (n) => n.includes('dolomites') || n.includes('tre cime') },
  { modelId: 'sydney_opera',          archetype: 'modern_skyline',    label: 'Sydney Opera House',             match: (n) => n.includes('sydney opera') },
  { modelId: 'uluru_rock',            archetype: 'desert_arch_dunes', label: 'Uluru Monolith',                 match: (n) => n.includes('uluru') || n.includes('ayers rock') },
  { modelId: 'statue_liberty',        archetype: 'modern_skyline',    label: 'Statue of Liberty',              match: (n) => n.includes('statue of liberty') },
  { modelId: 'golden_gate',           archetype: 'modern_skyline',    label: 'Golden Gate Bridge',             match: (n, iso) => n.includes('golden gate bridge') || (iso === 'US' && n.includes('golden gate')) },
  { modelId: 'grand_canyon',          archetype: 'waterfall_canyon',  label: 'Grand Canyon',                   match: (n, iso) => n.includes('grand canyon') && (!iso || iso === 'US') },
  { modelId: 'christ_redeemer',       archetype: 'cathedral_spire',   label: 'Christ the Redeemer',            match: (n) => n.includes('christ the redeemer') || n.includes('corcovado') },
  { modelId: 'machu_picchu',          archetype: 'ancient_ruins',     label: 'Machu Picchu',                   match: (n) => n.includes('machu picchu') },
  { modelId: 'salar_de_uyuni',        archetype: 'salt_flat_mirror',  label: 'Salar de Uyuni',                 match: (n) => n.includes('salar de uyuni') || n.includes('uyuni') },
  { modelId: 'lake_bled',             archetype: 'fortress_castle',   label: 'Lake Bled & Cliffside Castle',   match: (n) => n.includes('lake bled') },
  { modelId: 'paro_taktsang',         archetype: 'pagoda_temple',     label: "Paro Taktsang (Tiger's Nest)",   match: (n) => n.includes('paro taktsang') || n.includes('taktsang') || n.includes("tiger's nest") },
  { modelId: 'edinburgh_castle',      archetype: 'fortress_castle',   label: 'Edinburgh Castle',               match: (n) => n.includes('edinburgh castle') },
  { modelId: 'giants_causeway',       archetype: 'coastal_lighthouse', label: "Giant's Causeway",              match: (n) => n.includes("giant's causeway") || n.includes('giants causeway') },
  { modelId: 'tower_bridge',          archetype: 'aqueduct_bridge',   label: 'Tower Bridge & Tower of London', match: (n) => n.includes('tower bridge') || n.includes('tower of london') },
  { modelId: 'stonehenge',            archetype: 'ancient_ruins',     label: 'Stonehenge Circle',              match: (n) => n.includes('stonehenge') },
  { modelId: 'moraine_lake',          archetype: 'glacier_fjord',     label: 'Moraine Lake & Ten Peaks',       match: (n) => n.includes('moraine lake') || n.includes('valley of the ten peaks') },
  { modelId: 'parthenon',             archetype: 'ancient_ruins',     label: 'Acropolis & Parthenon',          match: (n) => n.includes('parthenon') || (n.includes('acropolis') && n.includes('athens')) },
  { modelId: 'santorini_domes',       archetype: 'coastal_lighthouse', label: 'Santorini Cobalt Domes',        match: (n) => n.includes('santorini') },
  { modelId: 'burj_khalifa',          archetype: 'modern_skyline',    label: 'Burj Khalifa',                   match: (n) => n.includes('burj khalifa') },
  { modelId: 'angkor_wat',            archetype: 'pagoda_temple',     label: 'Angkor Wat',                     match: (n) => n.includes('angkor wat') || n.includes('angkor thom') },
  { modelId: 'chichen_itza',          archetype: 'stepped_pyramid',   label: 'Chichén Itzá',                   match: (n) => n.includes('chichen itza') || n.includes('kukulcan') },
  { modelId: 'great_wall',            archetype: 'fortress_castle',   label: 'Great Wall of China',            match: (n) => n.includes('great wall') },
  { modelId: 'guilin_karst',          archetype: 'karst_caves',       label: 'Guilin Li River Karst',          match: (n) => n.includes('guilin') || n.includes('yangshuo') },
  { modelId: 'terracotta_xian',       archetype: 'pagoda_temple',     label: "Terracotta Army & Xi'an",        match: (n) => n.includes('terracotta army') },
  { modelId: 'potala_palace',         archetype: 'fortress_castle',   label: 'Potala Palace',                  match: (n) => n.includes('potala palace') },
  { modelId: 'sagrada_familia',       archetype: 'cathedral_spire',   label: 'Sagrada Família',                match: (n) => n.includes('sagrada familia') },
  { modelId: 'alhambra',              archetype: 'adobe_citadel',     label: 'The Alhambra',                   match: (n) => n.includes('alhambra') },
  { modelId: 'hagia_sophia',          archetype: 'mosque_minaret',    label: 'Hagia Sophia',                   match: (n) => n.includes('hagia sophia') },
  { modelId: 'petra_treasury',        archetype: 'ancient_ruins',     label: 'Petra Treasury',                 match: (n, iso) => (n.includes('petra') && (!iso || iso === 'JO')) || n.includes('al-khazneh') },
  { modelId: 'st_basils',             archetype: 'cathedral_spire',   label: "Saint Basil's Cathedral",        match: (n, iso) => n.includes('saint basil') || n.includes('st. basil') || n.includes('st basil') || (iso === 'RU' && n.includes('kremlin')) },
  { modelId: 'neuschwanstein',        archetype: 'fortress_castle',   label: 'Neuschwanstein Castle',          match: (n) => n.includes('neuschwanstein') },
  { modelId: 'brandenburg_gate',      archetype: 'ancient_ruins',     label: 'Brandenburg Gate',               match: (n) => n.includes('brandenburg gate') },
  { modelId: 'matterhorn',            archetype: 'alpine_peak',       label: 'The Matterhorn',                 match: (n) => n.includes('matterhorn') },
  { modelId: 'moai_statues',          archetype: 'ancient_ruins',     label: 'Rapa Nui Moai Statues',          match: (n) => n.includes('rapa nui') || n.includes('easter island') || n.includes('moai') || n.includes('ahu tongariki') },
  { modelId: 'petronas_towers',       archetype: 'modern_skyline',    label: 'Petronas Twin Towers',           match: (n) => n.includes('petronas') },
  { modelId: 'korean_palace',         archetype: 'pagoda_temple',     label: 'Gyeongbokgung Palace',           match: (n, iso) => n.includes('gyeongbokgung') || (iso === 'KR' && n.includes('hanok')) },
  { modelId: 'kilimanjaro',           archetype: 'volcano_peak',      label: 'Mount Kilimanjaro',              match: (n, iso) => n.includes('kilimanjaro') && (!iso || iso === 'TZ') },
  { modelId: 'marina_bay_sands',      archetype: 'modern_skyline',    label: 'Marina Bay Waterfront',          match: (n, iso) => n.includes('marina bay') || (iso === 'SG' && (n.includes('marina waterfront') || n.includes('gardens by the bay'))) },
  { modelId: 'victoria_iguazu_falls', archetype: 'waterfall_canyon',  label: 'Victoria Falls',                match: (n) => n.includes('victoria falls') || n.includes('mosi-oa-tunya') },
  { modelId: 'table_mountain',        archetype: 'alpine_peak',       label: 'Table Mountain',                 match: (n) => n.includes('table mountain') },
  { modelId: 'dutch_windmill',        archetype: 'fortress_castle',   label: 'Kinderdijk Windmills',           match: (n) => n.includes('kinderdijk') || n.includes('windmill') },
  { modelId: 'borobudur',             archetype: 'stepped_pyramid',   label: 'Borobudur Temple',               match: (n) => n.includes('borobudur') },
  { modelId: 'shwedagon_pagoda',      archetype: 'pagoda_temple',     label: 'Shwedagon Pagoda',               match: (n) => n.includes('shwedagon') },
  { modelId: 'mount_everest',         archetype: 'alpine_peak',       label: 'Mount Everest (Sagarmatha)',     match: (n) => n.includes('everest') || n.includes('sagarmatha') },
  { modelId: 'darvaza_crater',        archetype: 'desert_arch_dunes', label: 'Darvaza Gas Crater',             match: (n) => n.includes('darvaza') },
  { modelId: 'pitch_lake',            archetype: 'rainforest_canopy', label: 'Pitch Lake (La Brea)',           match: (n) => n.includes('pitch lake') },
  { modelId: 'chocolate_hills',       archetype: 'karst_caves',       label: 'Chocolate Hills of Bohol',       match: (n) => n.includes('chocolate hills') },
  { modelId: 'socotra_dragons',       archetype: 'rainforest_canopy', label: "Socotra Dragon's Blood Forest",  match: (n) => n.includes('socotra') || n.includes("dragon's blood") },
  { modelId: 'mesa_verde',            archetype: 'adobe_citadel',     label: 'Mesa Verde Cliff Palace',        match: (n) => n.includes('mesa verde') },
  { modelId: 'nazca_lines',           archetype: 'desert_arch_dunes', label: 'Nazca Desert Geoglyphs',         match: (n) => n.includes('nazca') }
];

// Geographic & Cultural Lookup Tables
const EAST_SE_ASIA_ISOS = new Set([
  'CN', 'JP', 'KR', 'KP', 'TW', 'MN', 'VN', 'TH', 'MM', 'KH', 'LA', 'MY', 'SG', 'ID', 'PH', 'BN', 'TL', 'NP', 'BT', 'LK', 'IN', 'BD'
]);

const ISLAMIC_MENA_ISOS = new Set([
  'MA', 'DZ', 'TN', 'LY', 'EG', 'SA', 'AE', 'OM', 'YE', 'QA', 'BH', 'KW', 'IQ', 'IR', 'SY', 'JO', 'LB', 'PS', 'TR', 'UZ', 'TM', 'KG', 'TJ', 'KZ', 'AF', 'PK', 'AZ', 'SD', 'MR', 'ML', 'NE', 'TD', 'DJ', 'SO', 'KM', 'MV', 'BN'
]);

const ADOBE_REGION_ISOS = new Set([
  'ML', 'NE', 'BF', 'TD', 'MR', 'SN', 'SD', 'ER', 'MA', 'DZ', 'TN', 'LY', 'EG', 'YE', 'OM', 'SA', 'AE', 'QA', 'BH', 'KW', 'IR', 'IQ', 'UZ', 'TM', 'AF', 'PE', 'BO', 'ET', 'DJ', 'SO', 'KM', 'TZ'
]);

// North African nations excluded from Sub-Saharan Africa / Madagascar Baobab Savanna!
const NORTH_AFRICA_ISOS = new Set(['MA', 'DZ', 'TN', 'LY', 'EG', 'EH']);

// Central Asian & Mongolian Steppe nations -> nomadic steppe_yurt (NEVER baobab_savanna!)
const STEPPE_CENTRAL_ASIA_ISOS = new Set(['MN', 'KZ', 'KG', 'TM', 'UZ', 'TJ', 'AZ']);

// Latin America, Caribbean & Iberian historic plaza nations
const COLONIAL_PLAZA_ISOS = new Set([
  'MX', 'GT', 'BZ', 'HN', 'SV', 'NI', 'CR', 'PA', 'CU', 'DO', 'HT', 'JM', 'BB', 'TT', 'PR',
  'CO', 'VE', 'EC', 'PE', 'BO', 'CL', 'AR', 'UY', 'PY', 'BR', 'SR', 'GY',
  'PH', 'CV', 'ST', 'GW', 'MZ', 'AO', 'ES', 'PT', 'MT', 'CY', 'GQ'
]);

function isSubSaharanAfrica(country, iso) {
  const cont = String(country?.continent || '').toLowerCase();
  return cont === 'africa' && !NORTH_AFRICA_ISOS.has(iso);
}

// Hardened zero-leak guard lists for coral_atoll, coastal_lighthouse & modern_skyline
const CORAL_FORBIDDEN_RE = /\b(historic|old\s+|town|city|fort\b|forts|fortress|fortresses|citadel|citadelle|castle|castles|colonial|saint-louis|goree|island\s+of|medina|quarter|stone\s+town|slave|house|palace|church|churches|mosque|asphalt|pitch|hills|morne|forest|forests|rainforest|rainforests|dragon|mountain|mountains|peak|peaks|volcan|glacier|fjord|mangrove|mangroves|wetland|wetlands|swamp|marsh|marshes)\b/;
const CORAL_EXPLICIT_RE = /\b(reef|reefs|atoll|coral(?!\s*-?\s*(?:stone|port))|barrier\s+reef|rock\s+islands|blue\s+hole|blue\s+holes|dahlak|molinere|bikini\s+atoll|south\s+tarawa|joao\s+vieira|poilao|river\s+no\.?\s*2\s+beach|beau\s+vallon)\b/;
const LIGHTHOUSE_FORBIDDEN_RE = /\b(castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|bastion|bastions|museum|library|opera|university|parliament|terrace|terraces|rice\s+terraces|olive|battir|lake\s+|reef|reefs|atoll|coral|village|canal|monastery|cathedral|basilica|mosque|temple|pagoda|palace|south\s+tarawa)\b/;
const MODERN_EXPLICIT_RE = /\b(art\s+deco|modernist|bibliotheca\s+alexandrina|newborn\s+plaza|kuwait\s+towers|white\s+city\s+of\s+tel\s+aviv|taipei\s+101|bayterek|khan\s+shatyr|kunstmuseum|katara|burj|marina\s+bay|guggenheim|petronas)\b/;

function classifyArchetype(name, tagline, kind, biome, country, landmark) {
  const iso = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const text = `${name} ${tagline}`;
  const rawLat = landmark?.lat ?? country?.lat;
  const latVal = Number.isFinite(Number(rawLat)) ? Number(rawLat) : 0;
  const isTropical = Math.abs(latVal) <= 36;
  const isSSA = isSubSaharanAfrica(country, iso);
  const isSteppeAsia = STEPPE_CENTRAL_ASIA_ISOS.has(iso);
  const isColonialRegion = COLONIAL_PLAZA_ISOS.has(iso);
  const isUrbanOrCultural = kind === 'city' || kind === 'culture' || kind === 'cultural' || kind === 'heritage';

  // The named feature takes precedence over a secondary attraction in
  // the tagline and over a country's prevailing climate.
  if (/codrington lagoon|fann mountains/.test(name)) return 'lake_wetland';
  if (/sidi bou said/.test(name)) return 'adobe_citadel';
  if (iso === 'TL' && name.startsWith('dili waterfront')) return 'colonial_plaza';
  if (/\b(curonian spit|lencois maranhenses|skeleton coast|sigatoka sand dunes|grenen sandbar|cape kolka|banc d'arguin|ras al jinz|khor al adaid)\b/.test(name)) return 'coastal_dunes';
  if (/\b(schonbrunn|rundale|nesvizh|diocletian|drottningholm|lednice.valtice|winter palace|state hermitage|palacio de lopez|prince's palace of monaco)\b/.test(name)) return 'lowland_palace';
  if (/\b(tristaina|rila glacial|morskie oko|big almaty lake|sary-chelek|upper sure lake)\b/.test(name)) return 'lake_wetland';
  if (/\b(belize barrier)\b/.test(name)) return 'coral_atoll';
  if (/\b(kasubi|nyanza|royal palaces of abomey|tata somba|foumban royal)\b/.test(name)) return 'adobe_citadel';
  if (/\b(cotopaxi|chimborazo|mount damavand)\b/.test(name)) return 'alpine_peak';
  if (/\b(mole national park|zakouma|sir bani yas|yala national park)\b/.test(name)) return 'baobab_savanna';
  if (/\b(lake (saimaa|issyk-kul|baikal|chad)|upper sure lake|buada inland|inagua national|band-e-amir|juba white nile|korgalzhyn|tonle sap)\b/.test(name)) return 'lake_wetland';
  if (/\b(black forest|shouf cedar|khosrov forest|day forest|wolong|sutjeska|monarch butterfly)\b/.test(name)) return 'rainforest_canopy';
  if (/\b(hkakabo razi|mount toubkal)\b/.test(name)) return 'alpine_peak';
  if (/siwa oasis/.test(name)) return 'desert_arch_dunes';
  if (/tundavala|hell.s gate gorge/.test(name)) return 'waterfall_canyon';
  if (/rhumsiki|vinicunca/.test(name)) return 'alpine_peak';
  if (/baucau old town|george town|hoi an ancient town|hanoi old quarter|historic cusco/.test(name)) return 'colonial_plaza';
  if (/bohemian switzerland|to-sua ocean trench|mullerthal trail/.test(name)) return 'karst_caves';
  if (name.includes('herat citadel')) return 'adobe_citadel';
  if (name.includes('robben island')) return 'historic_hall';
  if (/\b(alhambra|grand-place|casa de la vall|manhyia palace|vatican museums|prado museum|oceanographic museum)\b/.test(name)) return 'historic_hall';
  if (/\b(malwiya|naqsh-e jahan|kampong glam)\b/.test(name)) return 'mosque_minaret';
  if (/\b(belogradchik|olumo rock|matobo hills|gobustan|ngwenya ancient|chongoni|dilmun burial|rock engravings)\b/.test(name)) return 'megalith_monoliths';
  if (/\b(mount paektu)\b/.test(name)) return 'volcano_peak';
  if (/\b(shirvan national|hustai national|song-kul)\b/.test(name)) return 'steppe_yurt';
  if (/\b(upper middle rhine|wachau danube|charyn canyon|fish river canyon|copper canyon|olduvai gorge|uvac river|rugova canyon)\b/.test(name)) return 'waterfall_canyon';

  // =========================================================================
  // RULE GROUP 1: SPECIFIC NATURAL GEOLOGY, WATER, GEOTHERMAL & TERRACES
  // (Strictly BEFORE volcano tagline, island/coast, and generic fallbacks!)
  // =========================================================================

  // 1a. Glacier / Ice Cap / Fjord / Icefield / Arctic Wilderness / Frozen Sapphire Rift Lake
  // (Exclude Rovaniemi & inland Lapland timber settlements -> timber_village:arctic_cabin!)
  if (!/\b(rovaniemi|santa\s+claus\s+village)\b/.test(name)
      && /\b(glacier|glaciers|ice\s*cap|icefield|iceberg|icebergs|fjord|fjords|fiord|fiords|vatnajokull|jokulsarlon|perito\s+moreno|svalbard|ilulissat|geirangerfjord|milford\s+sound|aletsch|jokull|laponia|icehotel|baikal|lofoten)\b/.test(name)) {
    return 'glacier_fjord';
  }

  // 1a2. High-Altitude Glacial Valleys (Phobjikha Glacial Valley BT -> alpine_peak, NEVER rainforest_canopy!)
  if (/\b(phobjikha|glacial\s+valley)\b/.test(name)) {
    return 'alpine_peak';
  }

  // 1b. Salt Flat / Salt Pan / Salt Lake / Salt Crater (STRICTLY BEFORE volcano_peak!)
  if (/\b(salt\s*flat|salt\s*flats|salar\b|salt\s*pan|salt\s*pans|salt\s*lake|salt\s*lakes|salt\s*crater|chott\b|makgadikgadi|etosha\b|uyuni\b|lake\s+retba|lac\s+rose)\b/.test(name)) {
    return 'salt_flat_mirror';
  }

  // 1c. Non-volcano desert / erosional / meteor craters & desert rock-art plateaus
  // (Checked BEFORE karst_caves & ancient_ruins so Tadrart Acacus & Twyfelfontein NEVER get Greek columns;
  //  Laas Geel Neolithic Cave Paintings routes cleanly to karst_caves below!)
  if (/\b(gas\s+crater|meteor\s+crater|impact\s+crater|makhtesh|erosional\s+cirque|tassili|twyfelfontein|tadrart\s+acacus)\b/.test(name)) {
    return 'desert_arch_dunes';
  }

  // 1d. EXPLICIT Waterfalls, Cataracts, Cascades & Basalt Blowholes (STRICTLY BEFORE geothermal_springs & volcano_peak!)
  // Guarantees Gullfoss Waterfall & Geysir Geothermal Valley (IS) -> waterfall_canyon and Alofaaga Blowholes (WS) -> waterfall_canyon!
  if (/\b(gullfoss|alofaaga)\b/.test(name)
      || (/\b(waterfall|waterfalls|falls\b|cataract|cascade|cascades)\b/.test(name)
          && kind !== 'city'
          && !(kind !== 'natural' && /\b(fortress|castle|citadel|monastery|abbey|church|cathedral|mosque|temple)\b/.test(name)))) {
    return 'waterfall_canyon';
  }

  // 1e. Geothermal Geyser & Mineral Springs (Yellowstone, Rotorua, Pamukkale, Dallol, Hell's Gate, Kamchatka, Boiling Lake!)
  if (/\b(yellowstone|geyser|geysers|geysir|geothermal|hot\s+spring|hot\s+springs|hydrothermal|fumarole|mud\s+pot|mud\s+volcanoes|rotorua|pamukkale|dallol|danakil|el\s+tatio|furnas|wai-o-tapu|beppu|hell's\s+gate|boiling\s+lake|sulphur\s+springs|sulfur\s+springs|lake\s+abbe)\b/.test(name)
      || (kind === 'natural' && /\b(hydrothermal|fumarole|bubbling\s+mud)\b/.test(tagline) && !/\b(volcano|volcan)\b/.test(name))) {
    return 'geothermal_springs';
  }

  // 1f. Volcano / Caldera / Volcanic Crater / Volcanic Archipelagos & Active Lava Vents
  if (/\bvolcan|\bcaldera|\blava\b|\bmagma\b|\bgalapagos\b|\bkomodo\b|\bsoufriere|\bkarthala|\bkoussi|\bfogo\b|\betna\b|\bvesuvius|\bpinatubo|\bmayon\b|\bbromo\b|\bkrakatoa|\bhekla|\bnyiragongo|\bkilauea|\bcotopaxi|\bpacaya|\bdamavand|\berta\s+ale|\bteide\b|\bhallasan|\barenal\b|\btongariro|\bstromboli|\brinjani|\bchimborazo|\bmerapi|\bmomotombo|\bmasaya|\byasur\b|\bvirunga\b/.test(name)
      || (/\bcrater\b/.test(name) && !/\b(gas|meteor|impact|sinkhole|salt|erosional|boiling)\b/.test(text))) {
    return 'volcano_peak';
  }

  // 1g. Karst / Caves / Grotto / Cavern / Cenote / Mogotes / Cappadocia / Subterranean Caverns & Cave Monasteries
  if (/\b(karst|cave|caves|grotto|grottoes|cavern|caverns|cenote|cenotes|mogotes|skocjan|postojna|mulu\b|guilin|ha\s*long|jeita\b|waitomo|tsingy|subterranean\s+river|phong\s+nha|son\s+doong|cappadocia|wieliczka|milestii\s+mici|los\s+haitises|devil's\s+bridge)\b/.test(name)) {
    if (/\bcave\s+monastery\b/.test(name) || !/\b(monastery|temple|cathedral|basilica)\b/.test(name)) {
      return 'karst_caves';
    }
  }

  // 1h. Sunlit Agricultural, Vineyard, Rice, Coffee, Tea & Tulip Terraces (terraced_hills!)
  // Checked BEFORE alpine_peak, pagoda_temple & rainforest_canopy so Battir, Tokaj, Alto Douro, Banaue, Jatiluwih, Mù Cang Chải & Keukenhof route cleanly!
  if ((/\b(battir|tokaj|alto\s+douro|banaue|batad|jatiluwih|tegallalang|mu\s+cang\s+chai|keukenhof|bollenstreek|tulip|val\s+d'orcia|tuscany|champagne\s+(?:vineyard|hills|region|valley|country)|burgundy|bordeaux|stellenbosch|napa\s+valley|mendoza\s+wine|barossa|agave\s+landscape|tequila|coffee\s+cultural\s+landscape|rice\s+terrace|rice\s+terraces|wine\s+region|wine\s+valley|vineyard\s+terraces|haraz\s+mountain\s+coffee|nuwara\s+eliya|paul\s+valley|roca\s+sao\s+joao)\b/.test(name)
       || (/\blavaux\b/.test(name) && !/\b(chateau|castle)\b/.test(name))
       || (/\b(terrace|terraces)\b/.test(name)
           && /\b(olive|vines|rice|wine|vineyard|coffee|tea|agricultural|gardens|staircases)\b/.test(text)
           && !/\b(fortress|castle|chateau|palace|citadel|temple|pagoda|pamukkale|travertine|reef|coral|asir|rijal\s+almaa|nizwa)\b/.test(name)))) {
    return 'terraced_hills';
  }

  // 1i. Serene Lake, Marsh, Wetland, Floodplain, Reed Island & River Confluence Sanctuaries (lake_wetland!)
  // Checked BEFORE waterfall_canyon, alpine_peak, cathedral_spire, baobab_savanna & rainforest_canopy!
  if (/\b(uros\b|lake\s+titicaca|inle\s+lake|lake\s+maracaibo|al-mogran|lake\s+turkana|mesopotamian\s+marshes|the\s+sudd|jahra\s+coastal\s+wetlands|mubarak\s+al-kabeer|giethoorn|lake\s+balaton|lake\s+malawi|okavango|pantanal|tonle\s+sap|barotse\s+floodplain|ganvie|lake\s+ohrid|lake\s+victoria|lake\s+tanganyika|lake\s+kivu|lake\s+skadar|lake\s+sevan|lake\s+yojoa|lake\s+piso|lake\s+chad|sun\s+moon\s+lake|danube\s+delta|camargue|everglades|donana|biebrza|cienaga\s+de\s+zapata|soomaa|viru\s+raised\s+bog|tasek\s+merimbun|indawgyi\s+lake|djoudj|saloum\s+delta|sungei\s+buloh|caroni\s+bird|kerala\s+backwaters|hula\s+valley|kampong\s+ayer|goobweyn|source\s+of\s+the\s+white\s+nile|kratie\s+mekong|kachikally|al\s+thakira|sir\s+bani\s+yas|kaziranga|chitwan|conkouati|ramgoolam\s+botanical|tigrovaya\s+balka|killarney\s+national\s+park|meeting\s+of\s+waters|tortuguero|pongara|sundarbans|sepik\s+river|river\s+gambia)\b/.test(name)
      || (/\b(wetland|wetlands|marsh|marshes|swamp|floodplain|raised\s+bog|peat\s+bog|backwaters)\b/.test(name)
          && !/\b(rainforest|jungle|coral|reef|atoll|volcan|glacier)\b/.test(name))) {
    return 'lake_wetland';
  }

  // 1j. Canyon / Gorge / Chasm / Ravine / Escarpment Pools (waterfall_canyon!)
  // (Architectural guard: NEVER hijack fortresses, monasteries, tombs, or urban staircases!)
  if (/\b(canyon|canyons|gorge|gorges|chasm|ravine|rift\s+valley|plitvice|krka|semuc\s+champey|ocho\s+rios|si\s+phan\s+don|bouma\s+national|kakadu|to-sua|bohemian\s+switzerland|upper\s+middle\s+rhine|qadisha\s+valley)\b/.test(name)) {
    const isArchInCanyon = kind === 'city'
      || (kind !== 'natural' && /\b(fortress|fortresses|castle|castles|citadel|citadelle|fort\b|forts|bastion|bastions|monastery|abbey|church|churches|cathedral|basilica|mosque|temple|hegra|madain\s+salih)\b/.test(name));
    if (!isArchInCanyon) {
      return 'waterfall_canyon';
    }
  }

  // 1k. Biome-Aware Mountain / Peak / Alps / Summit / Ridge / Morne / Pitons / Kirkjufell / Highlands / Pico
  // (Arid Sahara/Namib/Sinai peaks get sunlit red-ochre/sandstone crags; Tropical/Island peaks get emerald granite peaks; Alpine gets snow!)
  if (/\b(mount\b|mt\b|mt\.|peak|peaks|pico\b|mountain|mountains|alps\b|alpine|summit|sierra\b|andes\b|himalaya|himalayas|kirkjufell|kinabalu|toubkal|simien|torres\s+del\s+paine|aconcagua|denali|mont\s+blanc|grossglockner|olympus|ararat|elbrus|kazbek|annapurna|rwenzori|mulanje|triglav|drakensberg|tatras|massif|crag|highland|highlands|ridge|ridges|cuillin|snowdonia|eryri|patagonia|karakoram|pamir|tien\s+shan|altai|kackar|balkan\s+mountains|carpathian|morne\b|piton\b|pitons\b|seoraksan|sibebe\s+rock|zuma\s+rock|quebrada\s+de\s+humahuaca|hallstatt|owen\s+stanley|kokoda|sary-chelek|khosrov\s+forest|day\s+forest|daallo\s+escarpment|yushan)\b/.test(name)) {
    const isLowTropicalNonAlpine = /\b(river\s+no\.?\s*2\s+beach)\b/.test(name);
    const isForestRidgeOnly = /\b(forest\s+reserve|rainforest|cloud\s+forest)\b/.test(name) && !/\b(mount\b|peak|pico|morne|piton|owen\s+stanley|kokoda|khosrov\s+forest|yushan)\b/.test(name);
    const isHilltopArch = kind !== 'natural' && /\b(castle|castles|fortress|fortresses|citadel|citadelle|monastery|abbey|cathedral|church|churches|palace|ruins|temple|temples|qohaito|ciudad\s+perdida|rijal\s+almaa|pohyon|lelu\s+basalt)\b/.test(name);
    if (!isLowTropicalNonAlpine && !isForestRidgeOnly && !isHilltopArch) {
      return 'alpine_peak';
    }
  }

  // =========================================================================
  // RULE GROUP 2: SPECIFIC ARCHITECTURAL STRUCTURES (BEFORE island/nature!)
  // =========================================================================

  // 2a. Aqueduct / Historic Bridge / Viaduct / Major Engineering Dam & Canal Locks (exclude natural limestone arches)
  if (/\b(aqueduct|viaduct|stari\s+most|pont\s+du|segovia|charles\s+bridge|chapel\s+bridge|kapellbrucke|triple\s+bridge|stone\s+bridge|old\s+bridge|sokolovic\s+bridge|dom\s+luis|bridge|katse\s+dam|itaipu|delta\s+works|oosterscheldekering|panama\s+canal|hortobagy)\b/.test(name)) {
    if (!/\b(limestone\s+arch|natural\s+arch|devil's\s+bridge)\b/.test(name)) {
      return 'aqueduct_bridge';
    }
  }

  // 2b. Mosque / Minaret / Madrasa / Islamic Sacred Landmark
  if (/\b(mosque|masjid|minaret|madrasa|madrasah|medresa|qaboos|registan|kalyan|al-azhar|umayyad|dome\s+of\s+the\s+rock|al-aqsa|kaaba|mecca|imam\s+square|shah-i-zinda|mausoleum\s+of\s+khoja|kunya-urgench|hassan\s+ii)\b/.test(name)) {
    return 'mosque_minaret';
  }

  // 2c. Classical Cultural Hall, Opera, Library, University & Museum (historic_hall!)
  // Checked BEFORE pagoda_temple, colonial_plaza, modern_skyline & ancient_ruins so Beaux-Arts / Classical halls NEVER get glass skyscrapers!
  if (!MODERN_EXPLICIT_RE.test(name) && (
      /\b(trinity\s+college|odesa\s+opera|oceanographic\s+museum|belau\s+national\s+museum|teatro\s+colon|place\s+du\s+casino|maputo\s+central\s+railway|minsk\s+upper\s+town|yerevan\s+cascade|matenadaran|tartu\s+university|prado\s+museum|palazzo\s+pubblico|state\s+hermitage|istana\s+nurul\s+iman)\b/.test(name)
      || (/\b(national\s+museum|opera\s+house|opera\s+theatre|opera\s+theater|university|library|academy|parliament|palace\s+of\s+culture|conservatory|concert\s+hall|national\s+gallery)\b/.test(name)
          && !/\b(castle|fortress|chateau|atoll|lagoon|reef|crocodile|forest|park|reserve|timbuktu|chinguetti|casa\s+de\s+la\s+vall|bob\s+marley|nyanza|taipei\s+101)\b/.test(name)))) {
    return 'historic_hall';
  }

  // 2d. Pagoda / Stupa / Wat / Vat Phou / Dzong / East & South Asian Shrine & Temple
  // (NEVER hijack Pacific coral-island sites like Skull Island Roviana Lagoon or Belau Museum or Taipei 101!)
  if (!/\b(skull\s+island|roviana|taipei\s+101|belau\s+national\s+museum|falekaupule|maneapa)\b/.test(name) && (
      /\b(pagoda|stupa|wat\b|vat\s+phou|dzong|taktsang|torii|gompa|bagan|prambanan|boudhanath|pashupatinath|golden\s+temple|ayutthaya|horyu|todai|bulguksa|pohyon|swayambhunath|shrine|shrines|temple\s+of\s+the\s+tooth|silver\s+pagoda|preah\s+vihear|sri\s+siva|varanasi|koguryo\s+tombs)\b/.test(name)
      || (EAST_SE_ASIA_ISOS.has(iso) && /\b(temple|temples|monastery|monasteries|palace|imperial|royal|forbidden)\b/.test(name)))) {
    return 'pagoda_temple';
  }

  if (/\bbelem\s+tower\b/.test(name)) return 'fortress_castle';

  // 2e. Cathedral / Basilica / Basilique / Church / Abbey / Christian Monastery / Sacred Pilgrimage Sanctuary
  if (/\b(cathedral|basilica|basilique|church|churches|abbey|chapel|duomo|minster|notre[-\s]dame|dom\b|stave|convent|lavra|santuario|santiago\s+de\s+compostela|monastery|monasteries|meteora|lalibela|jesuit\s+missions|patriarchate|hill\s+of\s+crosses|skellig\s+michael)\b/.test(name)
      || /kirkja\b/.test(name)) {
    return 'cathedral_spire';
  }

  // 2e2. Ancient Stone Monoliths, Megaliths, Stone Spheres, Rai Stones & Basalt Ruins (megalith_monoliths!)
  // Checked BEFORE stepped_pyramid, adobe_citadel, fortress_castle, coral_atoll & ancient_ruins so Diquís, Yap,
  // Lelu, Nan Madol, Badrulchau, Ha'amonga, Plain of Jars, Wassu, Göbekli Tepe, Tiwanaku, Newgrange, Ġgantija & Aksum
  // get sculpted prehistoric standing megaliths / stone spheres / Rai discs — ZERO Greek columns, ZERO coral lagoon!
  if (/\b(diquis|stone\s+spheres|yap\s+stone\s+money|rai\s+stones|lelu\s+basalt|badrulchau|nan\s+madol|ha.amonga|trilithon|plain\s+of\s+jars|wassu|senegambian|stone\s+circles|gobekli|tiwanaku|megaliths?|megalithic|monoliths|newgrange|bru\s+na\s+boinne|jelling|runestones?|choirokoitia|stele\s+field)\b/.test(name)) {
    return 'megalith_monoliths';
  }

  // 2e3. Traditional Wooden Wharfs, Arctic Lapland Cabins & Indigenous Timber/Ceremonial Villages (timber_village!)
  // Checked BEFORE fortress_castle, colonial_plaza, coastal_lighthouse, coral_atoll & rainforest_canopy!
  if (/\b(bryggen|hanseatic\s+wharf|anse\s+aux\s+meadows|viking\s+settlement|old\s+rauma|rauma\s+historic\s+timber|roros|nyhavn|vlkolinec|kuldiga\s+old\s+town|rovaniemi|arctic\s+circle\s+lapland|santa\s+claus\s+village|pentecost\s+island|nagol|kalinago|falekaupule|maneapa|chief\s+roi\s+mata|utheemu\s+ganduvaru)\b/.test(name)) {
    return 'timber_village';
  }

  // 2f. Stepped Pyramid / Mesoamerican / Andean / Nubian / Songhai / Polynesian Stepped Stone Monuments & Ziggurats
  if (/\b(pyramid|pyramids|tikal|teotihuacan|palenque|xunantunich|tazumal|copan|caracol|calakmul|monte\s+alban|ciudad\s+perdida|joya\s+de\s+ceren|ziggurat|caral|chavin|cahokia|huaca|el\s+mirador|uxmal|cholula|meroe|tomb\s+of\s+askia|pulemelei|lapaha|somapura\s+mahavihara)\b/.test(name)) {
    return 'stepped_pyramid';
  }

  // 2g. Earthen Adobe / Mudbrick / Pueblo Cliff Dwellings / Coral-Stone MENA, Silk Road Oasis, Red Sea & Sahel Citadels
  if (/\b(ksar|kasbah|mudbrick|adobe|chaco\s+canyon|taos\s+pueblo|bandelier|acoma|cliff\s+dwellings|casas\s+grandes|diriyah|at-turaif|timbuktu|chinguetti|djenne|chan\s+chan|yazd|khiva|itchan\s+kala|shibam|ait\s+benhaddou|harar|ghadames|agadez|tichitt|jeddah|al-balad|suakin|massawa|merv|margilan|rijal\s+almaa|nizwa|bahla|sanaa|sana'a|bandiagara|dogon|stone\s+town|m'zab|chefchaouen|hebron|nablus|jerusalem|bamiyan|mohenjo-daro|al\s+zubarah|al-jahra\s+red\s+palace|sarazm|loropeni|sukur|kasubi|niagassola)\b/.test(name)) {
    return 'adobe_citadel';
  }
  if (ADOBE_REGION_ISOS.has(iso)
      && !/\b(art\s+deco|modernist|bibliotheca|crac\s+des\s+chevaliers|rock\s+engraving|rock\s+engravings|saint-louis|goree|kuwait\s+towers|al\s+ain\s+oasis|qohaito)\b/.test(name)
      && (/\b(medina|old\s+town|old\s+city|historic\s+centre|historic\s+center|walled\s+city|souq|bazaar|coral[-\s]stone|coral\s+port|caravanserai)\b/.test(text) || (biome === 'desert' && /\b(citadel|fort\b|forts|fortress|fortresses|historic)\b/.test(name)))) {
    return 'adobe_citadel';
  }

  // 2h. Explicitly Modernist & Contemporary Architectural Landmarks (checked BEFORE fortress_castle so Taipei 101 stays modern_skyline!)
  if (MODERN_EXPLICIT_RE.test(name)) {
    return 'modern_skyline';
  }

  // 2i. Medieval Fortress / Castle / Castles / Palace / Citadel / Citadelle / Hilltop Towers
  // (Checked STRICTLY BEFORE colonial_plaza, ancient_ruins & coastal_lighthouse!)
  if (!/\bknossos\b/.test(name) && /\b(castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|chateau|palace|kremlin|alcazar|bastion|bastions|rampart|tower\s+of|cesta\s+tower|three\s+towers|guaita|walled\s+city|walled\s+town|great\s+zimbabwe|sigiriya|carcassonne|schonbrunn|versailles|malbork|prague|wawel|gravensteen|hohensalzburg|el\s+morro|old\s+quebec|kalaja|belgrade\s+fortress|petrovaradin|dubrovnik|kotor|mutsamudu|robben\s+island|icherisheher|maiden\s+tower|crac\s+des\s+chevaliers|kunta\s+kinteh|drottningholm|old\s+city\s+of\s+bern|tash\s+rabat|masada|berat|ambohimanga|casa\s+de\s+la\s+vall|olumo\s+rock|lednice-valtice)\b/.test(name)) {
    return 'fortress_castle';
  }

  // 2j. Non-Classical Indigenous Forest, Pacific Coral-Island & Desert Heritage (NEVER Greek Parthenon columns!)
  if (/\b(sgang\s+gwaay|haida|kuk\s+early\s+agricultural|wingfield\s+estate|lope-okanda)\b/.test(name)) {
    return 'rainforest_canopy';
  }
  if (/\b(skull\s+island|beau\s+vallon|galibi)\b/.test(name)) {
    return 'coral_atoll';
  }
  if (/\b(chongoni|ngwenya|gishora)\b/.test(name)) {
    return 'baobab_savanna';
  }
  if (/\b(al\s+ain\s+oasis)\b/.test(name)) {
    return 'desert_arch_dunes';
  }

  // 2k. Colonial Plaza / Historic Quarter / Old Town (Latin America, Caribbean, Iberia, European Canal Rings & Historic Port Towns!)
  if (/\b(saint-louis|goree|ouidah|togoville|grand-bassam|island\s+of\s+mozambique|ilha\s+de\s+mocambique|grachtengordel|victoria\s+clocktower|levuka\s+historical|aapravasi\s+ghat|waitangi\s+treaty|vlkolinec|fongafale|kingston\s+heritage|providence\s+island|bangui\s+oubangui|bata\s+atlantic)\b/.test(name)) {
    return 'colonial_plaza';
  }
  if (isColonialRegion && /\b(historic|old\s+town|old\s+city|old\s+havana|colonial|quarter|plaza|pelourinho|casco\s+viejo|ciudad\s+vieja|potosi|sucre|quito|antigua\s+guatemala|cartagena|colonia\s+del\s+sacramento|trinidad|santo\s+domingo|granada|cusco|cuzco|ouro\s+preto|bridgetown|bolama|cap-haitien|rambla|ribeira|valparaiso)\b/.test(name)) {
    if (!/\b(castle|castles|fort\b|forts|fortress|fortresses|citadel|citadelle|bastion|bastions|stone\s+spheres|diquis|neolithic|choirokoitia)\b/.test(name)) {
      return 'colonial_plaza';
    }
  }
  if (/\b(plaza\s+mayor|colonial\s+city|historic\s+quarter|old\s+bazaar)\b/.test(name) && !/\b(newborn|modernist)\b/.test(text)) {
    return 'colonial_plaza';
  }

  // 2l. Classical Mediterranean, Near Eastern & Monumental Stone Ruins / Colonnades / Megaliths
  if (/\b(ruin|ruins|acropolis|forum|amphitheatre|amphitheater|persepolis|jerash|palmyra|carthage|pompeii|delphi|knossos|abu\s+simbel|baalbek|ephesus|aksum|megalith|megalithic|trilithon|newgrange|gobekli|stele|tomb|tombs|hegra|madain\s+salih|petroglyph|petroglyphs|rock\s+art|rock\s+engraving|rock\s+engravings|rock-hewn|archaeological|temple|temples|hampi|ellora|ajanta|sacsayhuaman|olduvai|plain\s+of\s+jars|cradle\s+of\s+humankind|neolithic|choirokoitia|runestone|runestones|burial\s+mound|taxila|takht-i-bahi|gandharan)\b/.test(name)
      || (/\bancient\b/.test(name) && !/\b(forest|palm\s+forest|rainforest|woodland)\b/.test(name))
      || (/\b(theatre|theater)\b/.test(name) && !/\b(opera|court\s+theatre|teatro)\b/.test(name))) {
    return 'ancient_ruins';
  }

  // 2m. Nomadic Steppe Yurt / Central Asia & Mongolia (NEVER baobab_savanna, NEVER Silk Road oasis towns or alpine forests!)
  if (isSteppeAsia
      && !/\b(tigrovaya\s+balka|margilan|fergana|sary-chelek|tash\s+rabat)\b/.test(name)
      && (/\b(steppe|yurt|ger\b|nomad|jailoo|pasture|eagle\s+hunter|orkhon|hustai|khuvsgul|khovsgul|korgalzhyn|saryarka|shirvan|song-kul|issyk-kul)\b/.test(name)
          || (biome === 'steppe' && (kind === 'wildlife' || kind === 'culture')))) {
    return 'steppe_yurt';
  }

  // =========================================================================
  // RULE GROUP 3: EXPLICIT FORESTS, SAVANNA, DESERT, COAST, CORAL ATOLL, NATURE
  // =========================================================================

  // 3a. EXPLICIT Rainforest / Cloud Forest / Jungle / Primeval Forest / Canopy (STRICTLY genuinely forested sites!)
  if (/\b(rainforest|rainforests|cloud\s+forest|cloud-forest|forest|forests|jungle|mangrove|mangroves|canopy|taiga|woodland|bamboo|bwindi|kibira|kakum|kasanka|filfil|tiwai|monarch\s+butterfly|madidi|vallee\s+de\s+mai|nino\s+konis|principe\s+unesco|abuko|osun-osogbo|lekki\s+conservation|loango|okapi|salonga|bonobo|kahuzi-biega|monte\s+alen|dzanga\s+bai|dja\s+faunal|iwokrama|ulu\s+temburong|minkebe|ta[iï]\s+national|sapo\s+national|andasibe|kinabatangan|darien|odzala|nouabale|nyungwe|tacugama|gola\s+rainforest|bukit\s+timah|central\s+suriname|brownsberg|khao\s+yai|sinharaja|tobago\s+main\s+ridge|wolong|cocora\s+valley|chiribiquete|cockscomb|rio\s+platano|botanic|botanical)\b/.test(name)
      || ((kind === 'wildlife' || kind === 'natural')
          && /\b(rainforest|cloud\s+forest|montane\s+rainforest|gorilla|chimpanzee|chimpanzees|bonobo|orangutan|oyamel\s+fir|primeval)\b/.test(tagline)
          && !/\b(coral\s+reef|barrier\s+reef|atoll|lagoon|blue\s+hole|dune|dunes|desert|sahara|serengeti|mara\b|kruger|baobabs?|savanna|savannah|okavango|kalahari|amboseli|akagera|manovo-gounda)\b/.test(name))) {
    if (!/\b(coral\s+reef|barrier\s+reef|atoll)\b/.test(name)) {
      return 'rainforest_canopy';
    }
  }

  // 3b. Baobab & Dry Savanna Wildlife Sanctuary (Sub-Saharan Africa, Madagascar & Dry Gran Chaco Savanna!)
  if (/\b(defensores\s+del\s+chaco)\b/.test(name)
      || (isSSA && /\b(baobabs?|serengeti|mara\b|kruger|amboseli|hwange|luangwa|tarangire|chobe|zakouma|savanna|savannah|safari|wildebeest|kalahari|gorongosa|pendjari|kissama|mlilwane|hlane|liwonde|yankari|boma|badingilo|fazao|queen\s+elizabeth|lower\s+zambezi|mana\s+pools|w\s+national\s+park|koure\s+giraffe|akagera|manovo-gounda|matobo\s+hills)\b/.test(name))) {
    return 'baobab_savanna';
  }

  // 3c. Desert Rock Arch & Golden Dunes (coastal sites handled above)
  if (/\b(dune|dunes|desert|sahara|wadi|oasis|erg\b|sossusvlei|deadvlei|atacama|namib|gobi|rub\s+al|kalut|badland|monolith|natural\s+arch|limestone\s+arch|arches|mesa|monument\s+valley|flaming\s+cliffs|bayanzag|lencois|karakum|miradouro\s+da\s+lua|khor\s+al\s+adaid)\b/.test(name)) {
    if (!/\b(cape\s+kolka|coastal\s+pine\s+dunes|dam)\b/.test(name)) {
      return 'desert_arch_dunes';
    }
  }

  // 3d. Coastal Headland & Lighthouse (strictly coastal lighthouses, harbors, capes, sea cliffs & seaside headlands!)
  if (/\b(lighthouse|harbour|harbor|wharf|coast|cliff|cliffs|cape\b|headland|sea\s+stack|apostles|hopewell\s+rocks|causeway|promontory|strait|waterfront|corniche|malecon|belem|galle|amalfi|cinque\s+terre|moher|wadden\s+sea|valdes\s+peninsula|shiretoko|punta\s+del\s+este|casapueblo|cabo\s+polonio|pigeon\s+island|marigot\s+bay|piran|cape\s+kolka|maracas\s+bay|banana\s+islands|grenen|skagen)\b/.test(name)
      && !LIGHTHOUSE_FORBIDDEN_RE.test(name)
      && (!/\b(national\s+park)\b/.test(name) || /\b(cabo\s+polonio)\b/.test(name))) {
    return 'coastal_lighthouse';
  }

  // 3e. Coral Atoll & Tropical Lagoon (ZERO-LEAK HARDENED RULE!)
  if (CORAL_EXPLICIT_RE.test(name)) {
    const isExplicitCoralReserve = /\b(bikini\s+atoll|molinere|south\s+tarawa|joao\s+vieira|poilao|river\s+no\.?\s*2\s+beach|beau\s+vallon)\b/.test(name);
    if (isTropical && (isExplicitCoralReserve || !CORAL_FORBIDDEN_RE.test(name))) {
      return 'coral_atoll';
    }
    if (!isUrbanOrCultural) {
      return (Math.abs(latVal) >= 56 || biome === 'arctic' || biome === 'polar') ? 'glacier_fjord' : 'coastal_lighthouse';
    }
  }
  if ((!isUrbanOrCultural || (biome === 'island' && /\b(beach|beaches|cove|coves)\b/.test(name)))
      && /\b(lagoon|lagoons|archipelago|cay\b|cays|whitsunday|raja\s+ampat|maldives|seychelles|bora|palau|fiji|samoa|zanzibar|nosy\s+be|island|islands|isle|beach|beaches|bay\b|cove|coves|peninsula|tobago\s+cays|moheli|jellyfish\s+lake|funafuti|inagua|jaragua|buada|east\s+rennell|mapu\b)\b/.test(name)) {
    if (isTropical && !CORAL_FORBIDDEN_RE.test(name)) {
      return 'coral_atoll';
    }
    if (Math.abs(latVal) >= 56 || biome === 'arctic' || biome === 'polar') {
      return 'glacier_fjord';
    }
    return 'coastal_lighthouse';
  }

  // 3f. General Natural Parks / Reserves / Lakes / Rivers (never hijack cities/heritage, NEVER catch-all rainforest!)
  if ((!isUrbanOrCultural || /\b(biosphere|national\s+park)\b/.test(name))
      && /\b(amazon|congo|biosphere|panda|orangutan|gorilla|lemur|monkey|jaguar|wildlife|national\s+park|reserve|sanctuary|lake|river|delta|valley|basin|chaco)\b/.test(name)) {
    if (/\b(lake|river|delta|estuary|marsh|wetland)\b/.test(name) && !/\b(forest|jungle|rainforest|panda|gorilla|orangutan|lemur)\b/.test(text)) {
      return 'lake_wetland';
    }
    if (biome === 'savanna' && isSSA && !/\b(lake|river)\b/.test(name)) return 'baobab_savanna';
    if (biome === 'steppe' && isSteppeAsia) return 'steppe_yurt';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'island' && isTropical && !isUrbanOrCultural && !CORAL_FORBIDDEN_RE.test(name) && !/\b(valley|lake|river)\b/.test(name)) return 'coral_atoll';
    if (biome === 'alpine' || biome === 'arctic') return 'alpine_peak';
    if (biome === 'mediterranean' || biome === 'temperate') return 'terraced_hills';
    return 'rainforest_canopy';
  }

  // =========================================================================
  // RULE GROUP 4: TAGLINE SECONDARY SIGNALS (with strict geographic & kind guards!)
  // =========================================================================
  if (kind === 'natural' && /\b(glacier|fjord|iceberg|icefield)\b/.test(tagline) && !/\b(amazon|rainforest|jungle)\b/.test(tagline)) {
    return 'glacier_fjord';
  }
  if (/\b(waterfall|cascad|canyon|gorge)\b/.test(tagline) && kind === 'natural') {
    return 'waterfall_canyon';
  }
  if (kind === 'natural' && /\b(geyser|geysers|geothermal|hydrothermal|hot\s+springs)\b/.test(tagline) && !/\b(blowhole|blowholes|seawater\s+geyser|coral-reef)\b/.test(text)) {
    return 'geothermal_springs';
  }
  if (kind === 'natural' && /\b(volcano|stratovolcano|shield\s+volcano|volcanic\s+caldera|lava\s+lake)\b/.test(tagline) && !/\b(blowhole|blowholes|seawater\s+geyser|coral-reef)\b/.test(text)) {
    return 'volcano_peak';
  }
  if (/\b(mosque|minaret|madrasah|islamic)\b/.test(tagline) && ISLAMIC_MENA_ISOS.has(iso)) {
    return 'mosque_minaret';
  }
  if (kind !== 'natural' && /\b(cathedral|gothic\s+(?:cathedral|spire|church)|baroque\s+church|bell\s+tower|abbey)\b/.test(tagline)) {
    return 'cathedral_spire';
  }
  if (kind !== 'natural' && /\b(mudbrick|adobe|earthen|clay\s+fortress|wind-tower|badgir|coral[-\s]stone)\b/.test(tagline)) {
    return 'adobe_citadel';
  }
  if (isTropical && !isUrbanOrCultural && !CORAL_FORBIDDEN_RE.test(name) && /\b(coral\s+reef|coral\s+atoll|turquoise\s+lagoon|atoll)\b/.test(tagline)) {
    return 'coral_atoll';
  }
  if (/\b(wetland|wetlands|marsh|marshes|reed|floodplain|freshwater\s+lake)\b/.test(tagline) && (kind === 'natural' || kind === 'wildlife')) {
    return 'lake_wetland';
  }
  if (/\b(sand\s+dune|dunes|desert|oasis)\b/.test(tagline) && kind === 'natural' && biome !== 'temperate' && biome !== 'boreal') {
    return 'desert_arch_dunes';
  }
  if (/\b(snow-capped|alpine|summit|peaks)\b/.test(tagline) && kind === 'natural') {
    return 'alpine_peak';
  }

  // =========================================================================
  // RULE GROUP 5: KIND + BIOME CULTURAL & ECOLOGICAL FALLBACK (ZERO Rainforest Catch-All!)
  // =========================================================================
  if (kind === 'city') {
    if (ISLAMIC_MENA_ISOS.has(iso) && /\b(medina|old|historic|souq|bazaar)\b/.test(text)) {
      return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    }
    if (EAST_SE_ASIA_ISOS.has(iso) && /\b(old|historic|ancient|royal|imperial|temple)\b/.test(text)) {
      return 'pagoda_temple';
    }
    if (isColonialRegion && /\b(old|historic|colonial|plaza|square|quarter|cathedral)\b/.test(text)) {
      return 'colonial_plaza';
    }
    if (/\b(old\s+town|old\s+city|historic|medieval|colonial|quarter|plaza|square|market)\b/.test(name)) {
      return 'colonial_plaza';
    }
    if (/\b(neoclassical|baroque|beaux-arts|museum|opera|library|gallery)\b/.test(text) && !MODERN_EXPLICIT_RE.test(text)) {
      return 'historic_hall';
    }
    return 'modern_skyline';
  }

  if (kind === 'heritage' || kind === 'culture' || kind === 'cultural') {
    if (isSteppeAsia && biome === 'steppe') return 'steppe_yurt';
    if (ISLAMIC_MENA_ISOS.has(iso)) return biome === 'desert' ? 'adobe_citadel' : 'mosque_minaret';
    if (EAST_SE_ASIA_ISOS.has(iso)) return 'pagoda_temple';
    if (isColonialRegion) return 'colonial_plaza';
    if (biome === 'desert') return 'adobe_citadel';
    if (biome === 'island') {
      if (isTropical && /\b(beach|beaches|cove|coves|reef|lagoon)\b/.test(text) && !CORAL_FORBIDDEN_RE.test(name)) {
        return 'coral_atoll';
      }
      if (/\b(harbour|harbor|dockyard|lookout|cape|cliff|bay|cove|lighthouse|headland|port)\b/.test(text) && !LIGHTHOUSE_FORBIDDEN_RE.test(name)) {
        return 'coastal_lighthouse';
      }
      return 'colonial_plaza';
    }
    if (biome === 'mediterranean') return 'colonial_plaza';
    if (biome === 'temperate') return kind === 'culture' || kind === 'cultural' ? 'historic_hall' : 'fortress_castle';
    if (biome === 'alpine' || biome === 'boreal') return 'fortress_castle';
    return 'ancient_ruins';
  }

  if (kind === 'wildlife') {
    if (biome === 'savanna' && isSSA) return 'baobab_savanna';
    if (biome === 'steppe') return isSteppeAsia ? 'steppe_yurt' : 'terraced_hills';
    if (biome === 'island') return (isTropical && !CORAL_FORBIDDEN_RE.test(name)) ? 'coral_atoll' : 'coastal_lighthouse';
    if (biome === 'desert') return 'desert_arch_dunes';
    if (biome === 'arctic' || biome === 'polar' || biome === 'boreal') return 'glacier_fjord';
    if (biome === 'alpine') return 'alpine_peak';
    if (biome === 'mediterranean' || biome === 'temperate') {
      return /\b(lake|river|marsh|wetland|bird|crane|pelican|delta)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    }
    return 'rainforest_canopy';
  }

  // kind === 'natural' or default — biome-authentic routing (NEVER dump non-tropical sites into rainforest_canopy!)
  switch (biome) {
    case 'arctic':
    case 'polar':
      return 'glacier_fjord';
    case 'boreal':
      return Math.abs(latVal) >= 62 ? 'glacier_fjord' : 'alpine_peak';
    case 'alpine':
      return 'alpine_peak';
    case 'desert':
      return 'desert_arch_dunes';
    case 'island':
      return (isTropical && !CORAL_FORBIDDEN_RE.test(name)) ? 'coral_atoll' : 'coastal_lighthouse';
    case 'savanna':
      if (/\b(wetland|river|lake|marsh|delta|floodplain|spring|nile)\b/.test(text)) return 'lake_wetland';
      return isSSA ? 'baobab_savanna' : 'terraced_hills';
    case 'steppe':
      if (isSteppeAsia) return 'steppe_yurt';
      return /\b(lake|river|marsh|wetland)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    case 'mediterranean':
      return (/\b(sea|coast|cliff|cape|bay|island|harbor|harbour|adriatic|aegean|shore|promontory)\b/.test(text) && !LIGHTHOUSE_FORBIDDEN_RE.test(name))
        ? 'coastal_lighthouse'
        : 'terraced_hills';
    case 'temperate':
      return /\b(lake|river|marsh|wetland|bog|canal|pond|estuary)\b/.test(text) ? 'lake_wetland' : 'terraced_hills';
    case 'tropical':
      return 'rainforest_canopy';
    default:
      return 'terraced_hills';
  }
}

/**
 * Determine which bespoke 3D model or procedural archetype represents a landmark.
 *
 * @param {object} landmark
 * @param {object} [country]
 * @returns {{ modelId: string, archetype: string, label: string, isBespoke: boolean }}
 */
export function getLandmarkModelInfo(landmark, country = null) {
  const name = stripDiacritics(landmark?.name || '').toLowerCase();
  const tagline = stripDiacritics(landmark?.tagline || '').toLowerCase();
  const iso2 = String(country?.iso2 || landmark?.iso2 || '').toUpperCase();
  const kind = String(landmark?.kind || 'heritage').toLowerCase();
  const biome = String(country?.biome || landmark?.biome || 'temperate').toLowerCase();

  for (const rule of BESPOKE_RULES) {
    if (rule.match(name, iso2)) {
      return {
        modelId: rule.modelId,
        archetype: rule.archetype,
        label: rule.label,
        isBespoke: true
      };
    }
  }

  const archetype = classifyArchetype(name, tagline, kind, biome, country, landmark);
  const variant = getArchetypeVariant(archetype, { biome, country, landmark });
  const variantLabel = variant ? ARCHETYPE_VARIANT_LABELS[`${archetype}:${variant}`] : null;
  return {
    modelId: archetype,
    archetype,
    variant: variant || null,
    label: variantLabel || ARCHETYPE_LABELS[archetype] || 'Monumental Landmark',
    isBespoke: false
  };
}

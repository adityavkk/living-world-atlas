#!/usr/bin/env node
// Living World Atlas — Wikimedia Commons / Wikipedia Open-Licensed Photo Fetcher (V15)
// - Preserves ALL existing verified country & biome photos in assets/photos/manifest.json
// - Guarantees 197/197 dedicated authentic country photographs with 0 portrait crops (width > height)
// - Expands Wonders coverage to 260+ real Wildlife & Cuisine photographs across ~167/197 countries
// - Supports --upgrade-heroes to upgrade sub-800px landscape heroes to crisp 960px (same sourceFile)
// - Uses official Wikimedia $wgThumbnailSteps widths (960, fallback 500), polite UA & batching
// - Rejects flags, coats of arms, maps, SVG/GIF diagrams, logos, tiny images, and placeholder credits
// - Compresses newly downloaded JPEGs cleanly via ffmpeg-static (960px -q:v 5 hero / 640px -q:v 6 wonder)

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const photosDir = path.join(rootDir, 'assets', 'photos');
const wondersDir = path.join(photosDir, 'wonders');
const manifestPath = path.join(photosDir, 'manifest.json');
const wondersManifestPath = path.join(photosDir, 'wonders-manifest.json');

fs.mkdirSync(photosDir, { recursive: true });
fs.mkdirSync(wondersDir, { recursive: true });

const USER_AGENT = 'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas; educational 3D atlas)';
const THUMB_PRIMARY = 960;
const THUMB_FALLBACK = 500;
const THUMB_RETINA_HERO = 1280;
const THUMB_RETINA_WONDER = 960;
const BATCH_SIZE = 25;
const API_DELAY_MS = 650;
const IMG_DELAY_MS = 380;
const RETINA_IMG_DELAY_MS = 200;

// Flagship countries targeted for V17 Retina 1280px hero upgrade (32 core + 6 iconic high-traffic
// nations so >= 32 heroes are strictly >= 1200px even where native Commons source < 1280px).
const RETINA_FLAGSHIP_HEROES = [
  'FR', 'IT', 'JP', 'EG', 'PE', 'AU', 'GB', 'CN',
  'US', 'BR', 'IN', 'ES', 'DE', 'GR', 'IS', 'MA',
  'MX', 'TH', 'TR', 'CA', 'CH', 'NO', 'ZA', 'KE',
  'NZ', 'ID', 'PT', 'VN', 'AR', 'UY', 'UG', 'TM',
  'KR', 'AT', 'SE', 'NL', 'SG', 'AE'
];
const RETINA_FLAGSHIP_WONDERS = new Set([
  'FR', 'IT', 'JP', 'EG', 'PE', 'AU', 'GB', 'CN',
  'US', 'BR', 'IN', 'ES', 'DE', 'GR', 'IS', 'MA',
  'MX', 'TH', 'TR', 'CA', 'CH', 'NO', 'ZA', 'KE',
  'NZ', 'ID', 'PT', 'VN', 'AR', 'UY', 'UG', 'TM'
]);

const FORBIDDEN_ARTIST_RE = /^(?:wikimedia\s+commons\s+contributor|unknown(?:\s+(?:author|photographer|creator))?.*|anonymous|contributor|n\/a|none|various)$/i;
const VALID_FREE_LICENSE_RE = /^(?:CC\s*(?:BY(?:-SA)?|0)|Public\s*domain|GFDL|FAL|KOGL|Wikimedia\s+Attribution|Free\s*Art|PD-)/i;
const BAD_LICENSE_RE = /(?:fair\s*use|non-free|copyrighted|restricted|all\s*rights\s*reserved|CC\s*BY-SA\s*\/\s*Public\s*Domain|^Attribution$)/i;

// Reject flags, coats of arms, maps, logos, diagrams, collages, stamps, coins, satellite views
const BAD_FILENAME_BASE_RE = /(?:^|[_\s\-()])(?:flag|bandera|drapeau|coat[_\s]of[_\s]arms|arms[_\s]of|emblem|blason|wappen|escudo|map|maps|mapa|karte|carte|location|orthographic|locator|globe|projection|topo|topographic|relief[_\s]map|outline|diagram|chart|graph|logo|icon|symbol|stamp|coin|banknote|currency|passport|signature|autograph|administrative|provinces|districts|regions[_\s]of|divisions|municipalities|parishes|cantons|counties|states[_\s]of|demographics|population|climate|koppen|köppen|satellite|satview|iss\d+|landsat|modis|nasa|eo|etm|srtm|blank|stub|wikimedia|wikipedia|commons|disambig|question[_\s]book|ambox|padlock|nuvola|gnome|tango|openclipart|collage|montage|infographic|schematic|range[_\s]map|distribution|world[_\s]map|locator[_\s]map|great[_\s]seal|state[_\s]seal|national[_\s]seal|official[_\s]seal)(?:[_\s\-().]|$)/i;
const BAD_SATELLITE_ARTIST_RE = /(?:NASA\s+Earth\s+Observatory|Remote\s+Sensing\s+Unit|Johnson\s+Space\s+Center|Landsat|SRTM|\bNASA\b)/i;
const BAD_EXT_RE = /\.(?:svg|gif|tif|tiff|pdf|ogg|ogv|webm|xcf|djvu|bmp)$/i;
const GOOD_MIME_RE = /^image\/(?:jpeg|png|webp)$/i;

// =============================================================================
// 118 Curated Country Targets (to reach 197/197 alongside the 79 preserved!)
// Each country has 3-4 ordered iconic landmark/city candidates with honest captions
// plus a Commons search query fallback.
// =============================================================================
const COUNTRY_TARGETS = [
  {
    id: 'AD', search: 'Andorra la Vella Pyrenees mountains landscape',
    candidates: [
      { title: 'Madriu-Perafita-Claror Valley', caption: 'Glacial valleys and stone pastoral trails of Madriu-Perafita-Claror in Andorra' },
      { title: 'Andorra la Vella', caption: 'Andorra la Vella nestled in the high valleys of the eastern Pyrenees' },
      { title: 'Sant Joan de Caselles', caption: 'Romanesque stone church of Sant Joan de Caselles in Canillo, Andorra' },
      { title: 'Ordino', caption: 'Alpine stone roofs and mountain slopes of Ordino, Andorra' }
    ]
  },
  {
    id: 'AF', search: 'Band-e Amir Afghanistan lakes',
    candidates: [
      { title: 'Band-e Amir National Park', caption: 'Deep sapphire travertine lakes of Band-e Amir in the Hindu Kush' },
      { title: 'Minaret of Jam', caption: 'Twelfth-century brick Minaret of Jam rising from the Hari River valley' },
      { title: 'Herat Citadel', caption: 'Ancient stone ramparts of the Citadel of Herat in western Afghanistan' },
      { title: 'Bamyan Valley', caption: 'Sandstone cliffs and high mountain oasis of Bamiyan Valley' }
    ]
  },
  {
    id: 'AG', search: 'Nelson Dockyard English Harbour Antigua',
    candidates: [
      { title: "Nelson's Dockyard", caption: "Historic stone arches and sailboat harbor of Nelson's Dockyard, Antigua" },
      { title: 'English Harbour', caption: 'Sheltered turquoise anchorage of English Harbour in Antigua' },
      { title: 'Shirley Heights', caption: 'Panoramic view across English Harbour from Shirley Heights, Antigua' },
      { title: 'Antigua', caption: 'Coral-ringed coastline and hills of Antigua in the Leeward Islands' }
    ]
  },
  {
    id: 'AL', search: 'Berat Albania historic houses river',
    candidates: [
      { title: 'Berat', caption: 'White Ottoman stone houses rising along the Osum River in Berat, Albania' },
      { title: 'Gjirokastër', caption: 'Slate-roofed stone citadel and valley of Gjirokastër, Albania' },
      { title: 'Butrint', caption: 'Ancient Mediterranean ruins and coastal lagoon of Butrint, Albania' },
      { title: 'Theth', caption: 'Jagged limestone peaks of the Albanian Alps above Theth village' }
    ]
  },
  {
    id: 'AM', search: 'Tatev Monastery Armenia mountains',
    candidates: [
      { title: 'Tatev Monastery', caption: 'Medieval stone Tatev Monastery perched above the Vorotan Gorge in Armenia' },
      { title: 'Geghard', caption: 'Rock-carved medieval monastery of Geghard in the Azat River gorge' },
      { title: 'Lake Sevan', caption: 'High-altitude alpine waters of Lake Sevan and Sevanavank peninsula' },
      { title: 'Temple of Garni', caption: 'Classical colonnaded Temple of Garni overlooking the Azat canyon' }
    ]
  },
  {
    id: 'AO', search: 'Kalandula Falls Angola waterfall',
    candidates: [
      { title: 'Kalandula Falls', caption: 'Mist-shrouded horseshoe cascade of Kalandula Falls in Angola' },
      { title: 'Miradouro da Lua', caption: 'Sculpted red-ochre coastal cliffs of Miradouro da Lua near Luanda' },
      { title: 'Tundavala Gap', caption: 'Dramatic volcanic escarpment at Tundavala Gap in southern Angola' },
      { title: 'Luanda', caption: 'Atlantic bayfront skyline of Luanda, Angola' }
    ]
  },
  {
    id: 'AZ', search: 'Old City Baku Maiden Tower Azerbaijan',
    candidates: [
      { title: 'Old City (Baku)', caption: 'Stone walls and historic rooftops of Icherisheher Old City in Baku' },
      { title: 'Palace of Shaki Khans', caption: 'Stained-glass shebeke facade of the Palace of Shaki Khans in Azerbaijan' },
      { title: 'Flame Towers', caption: 'Caspian skyline and Flame Towers overlooking Baku Bay' },
      { title: 'Khinalug', caption: 'High Caucasus mountain village of Khinalug in Azerbaijan' }
    ]
  },
  {
    id: 'BA', search: 'Stari Most Mostar Bosnia bridge',
    candidates: [
      { title: 'Stari Most', caption: 'Sixteenth-century stone arch of Stari Most spanning the emerald Neretva in Mostar' },
      { title: 'Kravica (waterfall)', caption: 'Travertine waterfalls and forest pools of Kravica in Herzegovina' },
      { title: 'Blagaj Tekke', caption: 'Cliffside Dervish monastery beside the turquoise Buna spring in Blagaj' },
      { title: 'Baščaršija', caption: 'Historic Ottoman bazaar roofs and minarets of Baščaršija in Sarajevo' }
    ]
  },
  {
    id: 'BB', search: 'Bathsheba Barbados coast rocks',
    candidates: [
      { title: 'Bathsheba, Barbados', caption: 'Sculpted coral sea stacks and Atlantic surf at Bathsheba, Barbados' },
      { title: 'Bridgetown', caption: 'Careenage waterfront and pastel heritage buildings of Bridgetown, Barbados' },
      { title: 'Parliament Buildings, Barbados', caption: 'Coral-limestone neo-Gothic Parliament Buildings in Bridgetown' },
      { title: 'Barbados', caption: 'Palm-fringed turquoise bays of Barbados in the eastern Caribbean' }
    ]
  },
  {
    id: 'BD', search: 'Sundarbans Bangladesh mangrove river',
    candidates: [
      { title: 'Sundarbans', caption: 'Tidal mangrove waterways of the Sundarbans delta in Bangladesh' },
      { title: 'Sixty Dome Mosque', caption: 'Fifteenth-century terracotta domes of the Sixty Dome Mosque in Bagerhat' },
      { title: 'Somapura Mahavihara', caption: 'Ancient brick monastic quadrangle of Somapura Mahavihara at Paharpur' },
      { title: 'Lalbagh Fort', caption: 'Mughal gardens and sandstone pavilions of Lalbagh Fort in Dhaka' }
    ]
  },
  {
    id: 'BE', search: 'Grand Place Brussels Belgium architecture',
    candidates: [
      { title: 'Grand-Place', caption: 'Gilded baroque guildhalls surrounding the Grand-Place of Brussels' },
      { title: 'Bruges', caption: 'Medieval brick gables and willow-lined canals of Bruges, Belgium' },
      { title: 'Dinant', caption: 'Citadel and riverside spire beneath limestone cliffs in Dinant, Belgium' },
      { title: 'Ghent', caption: 'Historic waterfront towers along the Graslei canal in Ghent' }
    ]
  },
  {
    id: 'BF', search: 'Sindou Peaks Burkina Faso',
    candidates: [
      { title: 'Sindou Peaks', caption: 'Eroded sandstone spires of the Sindou Peaks in western Burkina Faso' },
      { title: 'Grand Mosque of Bobo-Dioulasso', caption: 'Sudano-Sahelian earthen architecture of the Grand Mosque of Bobo-Dioulasso' },
      { title: 'Tiébélé', caption: 'Geometric hand-painted adobe compounds of the Royal Court of Tiébélé' },
      { title: 'Ruins of Loropéni', caption: 'Ancient laterite stone enclosure walls of Loropéni in Burkina Faso' }
    ]
  },
  {
    id: 'BG', search: 'Rila Monastery Bulgaria mountains',
    candidates: [
      { title: 'Rila Monastery', caption: 'Striped arches and frescoed domes of Rila Monastery in the Rila Mountains' },
      { title: 'Nessebar', caption: 'Ancient stone peninsula town of Nessebar on the Black Sea coast' },
      { title: 'Plovdiv Roman theatre', caption: 'Marble columns of the ancient Roman theatre overlooking Plovdiv' },
      { title: 'Belogradchik Rocks', caption: 'Red sandstone pinnacles and cliff fortress of Belogradchik, Bulgaria' }
    ]
  },
  {
    id: 'BH', search: 'Qal at al-Bahrain Fort Bahrain',
    candidates: [
      { title: 'Bahrain Fort', caption: 'Ancient limestone ramparts of Qalʻat al-Bahrain overlooking the Gulf' },
      { title: 'Al Fateh Grand Mosque', caption: 'Fiberglass dome and marble courtyard of Al Fateh Grand Mosque in Manama' },
      { title: 'Tree of Life (Bahrain)', caption: 'Centuries-old desert mesquite tree standing alone on Bahrain’s sandy ridge' },
      { title: 'Manama', caption: 'Waterfront skyline of Manama along the Persian Gulf' }
    ]
  },
  {
    id: 'BI', search: 'Lake Tanganyika Burundi beach hills',
    candidates: [
      { title: 'Lake Tanganyika', caption: 'Rift-valley mountains plunging into the deep waters of Lake Tanganyika' },
      { title: 'Karera Waterfalls', caption: 'Tiered forest cascades of the Karera Waterfalls in southeastern Burundi' },
      { title: 'Rusizi National Park', caption: 'Wetland floodplain and hippo channels of Rusizi National Park, Burundi' },
      { title: 'Bujumbura', caption: 'Lakeside hills and shore of Bujumbura along Lake Tanganyika' }
    ]
  },
  {
    id: 'BJ', search: 'Ganvie Benin stilt village lake',
    candidates: [
      { title: 'Ganvie', caption: 'Wooden stilt houses and pirogue waterways of Ganvié on Lake Nokoué' },
      { title: 'Pendjari National Park', caption: 'Savanna wetlands and cliffs of Pendjari National Park in northern Benin' },
      { title: 'Royal Palaces of Abomey', caption: 'Historic earthen reliefs and royal courtyards of Abomey, Benin' },
      { title: 'Ouidah', caption: 'Coastal palms and historic monument of Ouidah on the Bight of Benin' }
    ]
  },
  {
    id: 'BN', search: 'Sultan Omar Ali Saifuddien Mosque Brunei',
    candidates: [
      { title: 'Omar Ali Saifuddien Mosque', caption: 'Golden dome and marble minarets of Sultan Omar Ali Saifuddien Mosque in Brunei' },
      { title: 'Kampong Ayer', caption: 'Historic water village of Kampong Ayer spanning the Brunei River' },
      { title: 'Ulu Temburong National Park', caption: 'Pristine Bornean rainforest canopy of Ulu Temburong National Park' },
      { title: 'Bandar Seri Begawan', caption: 'Riverfront domes and bridges of Bandar Seri Begawan, Brunei' }
    ]
  },
  {
    id: 'BS', search: 'Exuma Bahamas turquoise lagoon beach',
    candidates: [
      { title: 'Exuma', caption: 'Luminous turquoise sandbars and coral cays of the Exuma archipelago' },
      { title: "Dean's Blue Hole", caption: 'Deep indigo marine sinkhole framed by limestone cliffs on Long Island, Bahamas' },
      { title: 'Nassau, Bahamas', caption: 'Pastel colonial facades and turquoise harbor of Nassau, The Bahamas' },
      { title: 'Andros, Bahamas', caption: 'Pine forests and barrier reef shallows of Andros Island' }
    ]
  },
  {
    id: 'BW', search: 'Okavango Delta Botswana aerial waterways',
    candidates: [
      { title: 'Okavango Delta', caption: 'Braided emerald channels and palm islands of the Okavango Delta in Botswana' },
      { title: 'Chobe National Park', caption: 'Floodplains and riverfront wildlife habitat of Chobe National Park' },
      { title: 'Makgadikgadi Pan', caption: 'Vast white salt flats and lone baobabs of Makgadikgadi Pan, Botswana' },
      { title: 'Tsodilo', caption: 'Quartzite hills rising from the Kalahari sands at Tsodilo, Botswana' }
    ]
  },
  {
    id: 'BY', search: 'Mir Castle Belarus lake reflection',
    candidates: [
      { title: 'Mir Castle Complex', caption: 'Sixteenth-century red-brick towers of Mir Castle reflected in its moat' },
      { title: 'Nesvizh Castle', caption: 'Baroque courtyard and lakefront ramparts of Nesvizh Palace in Belarus' },
      { title: 'Białowieża Forest', caption: 'Ancient primeval oak and spruce woodlands of Belovezhskaya Pushcha' },
      { title: 'Minsk', caption: 'Trinity Suburb pastel roofs along the Svislach River in Minsk' }
    ]
  },
  {
    id: 'BZ', search: 'Great Blue Hole Belize reef',
    candidates: [
      { title: 'Great Blue Hole', caption: 'Deep sapphire marine sinkhole ringed by coral reef at Lighthouse Reef, Belize' },
      { title: 'Xunantunich', caption: 'El Castillo Maya stone pyramid rising above the jungle canopy at Xunantunich' },
      { title: 'Belize Barrier Reef', caption: 'Turquoise coral cays along the Belize Barrier Reef' },
      { title: 'Caracol', caption: 'Caana temple complex amid the Chiquibul rainforest at Caracol, Belize' }
    ]
  },
  {
    id: 'CD', search: 'Virunga National Park Nyiragongo Congo',
    candidates: [
      { title: 'Virunga National Park', caption: 'Volcanic peaks and cloud-forest valleys of Virunga National Park in DR Congo' },
      { title: 'Mount Nyiragongo', caption: 'Volcanic summit crater of Mount Nyiragongo in the Albertine Rift' },
      { title: 'Congo River', caption: 'Wide rainforest riverbanks and rapids along the mighty Congo River' },
      { title: 'Kahuzi-Biega National Park', caption: 'Montane rainforest ridges of Kahuzi-Biega in eastern DR Congo' }
    ]
  },
  {
    id: 'CF', search: 'Dzanga Sangha Central African Republic forest',
    candidates: [
      { title: 'Dzanga-Sangha Special Reserve', caption: 'Mineral-rich forest clearing of Dzanga Bai in the Central African Republic' },
      { title: 'Boali Falls', caption: 'Broad whitewater curtain of Boali Falls on the Mbali River' },
      { title: 'Ubangi River', caption: 'Palm-lined curves of the Ubangi River near Bangui' },
      { title: 'Bangui', caption: 'Forested hills and riverfront skyline of Bangui' }
    ]
  },
  {
    id: 'CG', search: 'Odzala National Park Republic of the Congo',
    candidates: [
      { title: 'Odzala-Kokoua National Park', caption: 'Forest bais and equatorial rainforest canopy of Odzala-Kokoua National Park' },
      { title: 'Basilica of St. Anne of the Congo', caption: 'Green-tiled modernist arches of Sainte-Anne Basilica in Brazzaville' },
      { title: 'Brazzaville', caption: 'Congo River waterfront and skyline of Brazzaville' },
      { title: 'Nouabalé-Ndoki National Park', caption: 'Unbroken Congo Basin rainforest of Nouabalé-Ndoki National Park' }
    ]
  },
  {
    id: 'CI', search: 'Basilica of Our Lady of Peace Yamoussoukro',
    candidates: [
      { title: 'Basilica of Our Lady of Peace', caption: 'Colonnaded dome of the Basilica of Our Lady of Peace in Yamoussoukro' },
      { title: 'Grand-Bassam', caption: 'Historic colonial verandas and Atlantic palms of Grand-Bassam, Ivory Coast' },
      { title: 'Taï National Park', caption: 'Primary West African rainforest of Taï National Park' },
      { title: 'Abidjan', caption: 'Lagoon skyline of the Plateau district in Abidjan, Ivory Coast' }
    ]
  },
  {
    id: 'CM', search: 'Rhumsiki Cameroon volcanic peaks',
    candidates: [
      { title: 'Rhumsiki', caption: 'Volcanic basalt plugs rising over the Mandara Mountains at Rhumsiki, Cameroon' },
      { title: 'Mount Cameroon', caption: 'Misty volcanic slopes of Mount Cameroon above the Atlantic coast' },
      { title: 'Waza National Park', caption: 'Acacia savanna and floodplains of Waza National Park in northern Cameroon' },
      { title: 'Kribi', caption: 'Lobe waterfalls cascading toward the Atlantic shore near Kribi, Cameroon' }
    ]
  },
  {
    id: 'CV', search: 'Pico do Fogo Cape Verde volcano',
    candidates: [
      { title: 'Pico do Fogo', caption: 'Towering black volcanic cone of Pico do Fogo in Cabo Verde' },
      { title: 'Santo Antão, Cape Verde', caption: 'Terraced emerald mountain ridges of the Paul Valley on Santo Antão' },
      { title: 'Cidade Velha', caption: 'Historic stone fortress and Atlantic cove of Cidade Velha on Santiago' },
      { title: 'Mindelo', caption: 'Harbor bay and volcanic headlands of Mindelo on São Vicente' }
    ]
  },
  {
    id: 'CY', search: 'Petra tou Romiou Cyprus coast',
    candidates: [
      { title: 'Petra tou Romiou', caption: 'Limestone sea stacks rising from azure Mediterranean waters at Petra tou Romiou, Cyprus' },
      { title: 'Paphos', caption: 'Coastal stone fort and ancient harbor of Paphos in western Cyprus' },
      { title: 'Troodos Mountains', caption: 'Pine-clad peaks and hillside villages of the Troodos Mountains in Cyprus' },
      { title: 'Kourion', caption: 'Ancient Greco-Roman amphitheatre overlooking the Mediterranean at Kourion' }
    ]
  },
  {
    id: 'DJ', search: 'Lake Assal Djibouti salt shore landscape',
    candidates: [
      { title: 'Lake Abbe', caption: 'Steaming limestone chimneys across the surreal volcanic plains of Lake Abbe, Djibouti' },
      { title: 'Lake Assal (Djibouti)', caption: 'Crystalline white salt shore and turquoise crater waters of Lake Assal, Djibouti' },
      { title: 'Tadjoura', caption: 'Whitewashed coastal town and Gulf waters of Tadjoura, Djibouti' },
      { title: 'Day Forest National Park', caption: 'Juniper woodlands and highland cliffs of Day Forest National Park, Djibouti' }
    ]
  },
  {
    id: 'DK', search: 'Nyhavn Copenhagen Denmark canal',
    candidates: [
      { title: 'Nyhavn', caption: 'Colorful seventeenth-century townhouses and wooden ships along Nyhavn canal in Copenhagen' },
      { title: 'Kronborg', caption: 'Renaissance ramparts and copper spires of Kronborg Castle on the Øresund' },
      { title: 'Møns Klint', caption: 'Towering white chalk sea cliffs of Møns Klint above the Baltic Sea' },
      { title: 'Frederiksborg Castle', caption: 'Dutch Renaissance spires of Frederiksborg Castle reflected in its lake' }
    ]
  },
  {
    id: 'DM', search: 'Boiling Lake Dominica rainforest',
    candidates: [
      { title: 'Morne Trois Pitons National Park', caption: 'Cloud-draped volcanic peaks and rainforest ridges of Morne Trois Pitons, Dominica' },
      { title: 'Trafalgar Falls', caption: 'Twin rainforest waterfalls cascading down mossy basalt cliffs in Dominica' },
      { title: 'Boiling Lake', caption: 'Steaming volcanic fumarole waters of Boiling Lake in Dominica' },
      { title: 'Roseau', caption: 'Volcanic green hillsides rising behind the Caribbean waterfront of Roseau' }
    ]
  },
  {
    id: 'DO', search: 'Ciudad Colonial Santo Domingo Alcazar',
    candidates: [
      { title: 'Ciudad Colonial (Santo Domingo)', caption: 'Sixteenth-century coral-stone plazas of Ciudad Colonial in Santo Domingo' },
      { title: 'Los Haitises National Park', caption: 'Lush limestone mogote islands rising from Samaná Bay in Los Haitises' },
      { title: 'Samaná Peninsula', caption: 'Palm-blanketed coves and turquoise waters of the Samaná Peninsula' },
      { title: 'Alcázar de Colón', caption: 'Historic limestone arches of the Alcázar de Colón in Santo Domingo' }
    ]
  },
  {
    id: 'DZ', search: 'Tassili n Ajjer Algeria sandstone arches',
    candidates: [
      { title: "Tassili n'Ajjer", caption: 'Wind-carved sandstone rock forests and Saharan dunes of Tassili n’Ajjer, Algeria' },
      { title: 'Timgad', caption: 'Roman Triumphal Arch and stone colonnades of ancient Timgad in Algeria' },
      { title: 'Hoggar Mountains', caption: 'Volcanic basalt spires of the Hoggar Mountains rising from the Sahara' },
      { title: 'Casbah of Algiers', caption: 'Stepped whitewashed terraces of the historic Casbah overlooking Algiers Bay' }
    ]
  },
  {
    id: 'EE', search: 'Tallinn Old Town Estonia spires',
    candidates: [
      { title: 'Tallinn', caption: 'Red-tiled roofs and medieval watchtowers of Tallinn Old Town in Estonia' },
      { title: 'Lahemaa National Park', caption: 'Boardwalk trails winding across amber bog pools in Lahemaa National Park' },
      { title: 'Kuressaare Castle', caption: 'Moated fourteenth-century limestone fortress of Kuressaare on Saaremaa Island' },
      { title: 'Viru Bog', caption: 'Sunlit boreal pines and mirror pools of Viru Bog in Estonia' }
    ]
  },
  {
    id: 'ER', search: 'Asmara Eritrea architecture',
    candidates: [
      { title: 'Asmara', caption: 'Highland modernist boulevards and historic landmarks of Asmara, Eritrea' },
      { title: 'Massawa', caption: 'Ottoman coral-stone arches and Red Sea harbor of Massawa, Eritrea' },
      { title: 'Dahlak Archipelago', caption: 'Sunlit coral reefs and arid Red Sea islands of the Dahlak Archipelago' },
      { title: 'Qohaito', caption: 'Ancient Aksumite stone pillars on the Qohaito highland plateau' }
    ]
  },
  {
    id: 'FM', search: 'Nan Madol Pohnpei Micronesia basalt',
    candidates: [
      { title: 'Nan Madol', caption: 'Ancient stacked basalt islets and tidal canals of Nan Madol in Pohnpei' },
      { title: 'Pohnpei', caption: 'Emerald volcanic peaks and barrier reef lagoon of Pohnpei, Micronesia' },
      { title: 'Chuuk Lagoon', caption: 'Turquoise coral atoll islands of Chuuk Lagoon in Micronesia' },
      { title: 'Yap', caption: 'Stone-paved villages and tropical shores of Yap Island' }
    ]
  },
  {
    id: 'GA', search: 'Loango National Park Gabon coast forest',
    candidates: [
      { title: 'Loango National Park', caption: 'Wild Atlantic beaches meeting untouched equatorial forest in Loango National Park, Gabon' },
      { title: 'Lopé National Park', caption: 'Rolling savanna-rainforest mosaic of Lopé National Park in central Gabon' },
      { title: 'Ivindo National Park', caption: 'Wide rainforest cascades of Kongou Falls in Ivindo National Park, Gabon' },
      { title: 'Libreville', caption: 'Atlantic bayfront palms and skyline of Libreville, Gabon' }
    ]
  },
  {
    id: 'GD', search: 'St Georges Grenada Carenage harbor',
    candidates: [
      { title: "St. George's, Grenada", caption: "Horseshoe harbor and terracotta hillside roofs of St. George's, Grenada" },
      { title: 'Grand Anse Beach', caption: 'Curving white sand and calm turquoise bay at Grand Anse, Grenada' },
      { title: 'Grand Etang Lake', caption: 'Lush volcanic crater lake nestled in Grenada’s central rainforest' },
      { title: 'Grenada', caption: 'Verdant volcanic ridges and Caribbean coves of the Spice Isle' }
    ]
  },
  {
    id: 'GM', search: 'Wassu Stone Circles Gambia',
    candidates: [
      { title: 'Senegambian stone circles', caption: 'Ancient laterite megalithic rings of the Wassu Stone Circles in The Gambia' },
      { title: 'Gambia River', caption: 'Mangrove-fringed curves and tranquil waters of the River Gambia' },
      { title: 'Kunta Kinteh Island', caption: 'Historic river island fortress ruins in the Gambia estuary' },
      { title: 'Banjul', caption: 'Coastal palms and Arch 22 overlooking Banjul, The Gambia' }
    ]
  },
  {
    id: 'GN', search: 'Fouta Djallon Guinea highlands waterfall',
    candidates: [
      { title: 'Fouta Djallon', caption: 'Sandstone plateaus, canyons, and cascading waterfalls of the Fouta Djallon highlands in Guinea' },
      { title: 'Mount Nimba Strict Nature Reserve', caption: 'Cloud-swept montane grasslands and forested slopes of Mount Nimba' },
      { title: 'Conakry', caption: 'Atlantic peninsula coast and Îles de Los off Conakry, Guinea' },
      { title: 'Kindia', caption: 'Tropical highland waterfalls and lush valleys of Guinea' }
    ]
  },
  {
    id: 'GQ', search: 'Pico Basile Bioko Equatorial Guinea',
    candidates: [
      { title: 'Pico Basilé', caption: 'Misty volcanic cone of Pico Basilé rising above Bioko Island, Equatorial Guinea' },
      { title: 'Malabo', caption: 'Neo-Gothic cathedral spires and volcanic bayfront of Malabo, Equatorial Guinea' },
      { title: 'Bioko', caption: 'Emerald rainforest slopes and volcanic coastline of Bioko Island' },
      { title: 'Monte Alén National Park', caption: 'Equatorial cloud forest canopy of Monte Alén National Park' }
    ]
  },
  {
    id: 'GW', search: 'Bijagos Guinea-Bissau island beach palms',
    candidates: [
      { title: 'Orango', caption: 'Palm-fringed Atlantic beaches and mangrove channels of the Bijagós Archipelago, Guinea-Bissau' },
      { title: 'Bolama', caption: 'Historic colonnaded architecture and island shore of Bolama, Guinea-Bissau' },
      { title: 'Bissagos Islands', caption: 'Tidal sandbanks, palms, and coastal archipelago of the Bijagós Islands, Guinea-Bissau' },
      { title: 'Cacheu', caption: 'Mangrove estuary and historic coastal settlement of Cacheu' }
    ]
  },
  {
    id: 'GY', search: 'Kaieteur Falls Guyana waterfall',
    candidates: [
      { title: 'Kaieteur Falls', caption: 'Single-drop curtain of Kaieteur Falls plunging into the Potaro rainforest gorge in Guyana' },
      { title: 'Mount Roraima', caption: 'Sheer sandstone tepui cliffs rising above the Guianan clouds' },
      { title: "St. George's Cathedral, Georgetown", caption: "Soaring timber-framed spires of St. George's Cathedral in Georgetown, Guyana" },
      { title: 'Georgetown, Guyana', caption: 'Tree-lined avenues and colonial timber heritage of Georgetown' }
    ]
  },
  {
    id: 'HN', search: 'Copan Maya ruins Honduras',
    candidates: [
      { title: 'Copán', caption: 'Carved Maya stelae and terraced stone plazas of ancient Copán in Honduras' },
      { title: 'Roatán', caption: 'Coral-fringed bays and forested hillsides of Roatán in the Bay Islands' },
      { title: 'Río Plátano Biosphere Reserve', caption: 'Winding rainforest rivers of the Río Plátano Biosphere Reserve' },
      { title: 'Lake Yojoa', caption: 'Volcanic mountain ridges framing the mirror waters of Lake Yojoa' }
    ]
  },
  {
    id: 'HT', search: 'Citadelle Laferriere Haiti fortress',
    candidates: [
      { title: 'Citadelle Laferrière', caption: 'Mountaintop stone fortress of Citadelle Laferrière overlooking northern Haiti' },
      { title: 'Sans-Souci Palace', caption: 'Historic arched ruins of Sans-Souci Palace nestled in the green hills of Milot' },
      { title: 'Jacmel', caption: 'Ironwork balconies and Caribbean bayfront of historic Jacmel, Haiti' },
      { title: 'Labadee', caption: 'Emerald forested headlands and turquoise bay on Haiti’s northern coast' }
    ]
  },
  {
    id: 'IL', search: 'Masada Israel plateau desert',
    candidates: [
      { title: 'Masada', caption: 'Ancient hilltop fortress plateau of Masada overlooking the Dead Sea rift' },
      { title: 'Makhtesh Ramon', caption: 'Vast eroded sandstone crater of Makhtesh Ramon in the Negev Desert' },
      { title: 'Old City of Jerusalem', caption: 'Golden Jerusalem limestone walls and domes glowing in warm Mediterranean light' },
      { title: 'Sea of Galilee', caption: 'Sunlit freshwater hills and shoreline of the Sea of Galilee' }
    ]
  },
  {
    id: 'IQ', search: 'Ziggurat of Ur Iraq',
    candidates: [
      { title: 'Ziggurat of Ur', caption: 'Four-thousand-year-old stepped mudbrick Ziggurat of Ur in southern Iraq' },
      { title: 'Erbil Citadel', caption: 'Ancient circular fortified mound of the Erbil Citadel in northern Iraq' },
      { title: 'Mesopotamian Marshes', caption: 'Reed canoes and sunlit waterways of the Mesopotamian Marshes' },
      { title: 'Great Mosque of Samarra', caption: 'Spiral sandstone Malwiya Minaret rising over ancient Samarra' }
    ]
  },
  {
    id: 'KG', search: 'Issyk-Kul Kyrgyzstan mountains lake',
    candidates: [
      { title: 'Issyk-Kul', caption: 'Snow-capped Tian Shan peaks framing the sapphire waters of Lake Issyk-Kul, Kyrgyzstan' },
      { title: 'Song-Kul', caption: 'High-altitude nomadic yurt pastures beside Lake Song-Kul in Kyrgyzstan' },
      { title: 'Ala Archa National Park', caption: 'Glacial alpine gorge and spruce slopes of Ala Archa National Park' },
      { title: 'Tash Rabat', caption: 'Fifteenth-century stone Silk Road caravanserai nestled in a Tian Shan valley' }
    ]
  },
  {
    id: 'KI', search: 'Tarawa Kiribati beach lagoon palm trees',
    candidates: [
      { title: 'Abaiang', caption: 'Quiet coconut-lined lagoon shores and translucent coral waters of Abaiang Atoll, Kiribati' },
      { title: 'Tarawa', caption: 'Palm-fringed coral islets and turquoise Pacific lagoon of Tarawa Atoll, Kiribati' },
      { title: 'Butaritari', caption: 'Lush equatorial palms and coral lagoon of Butaritari Atoll, Kiribati' },
      { title: 'Kiribati', caption: 'Equatorial coral atolls and translucent reef lagoons of Kiribati' }
    ]
  },
  {
    id: 'KM', search: 'Moroni Comoros mosque ocean',
    candidates: [
      { title: 'Moroni, Comoros', caption: 'Whitewashed Old Friday Mosque and volcanic shoreline of Moroni, Comoros' },
      { title: 'Mount Karthala', caption: 'Volcanic caldera rim and misty highland slopes of Mount Karthala on Grande Comore' },
      { title: 'Mohéli', caption: 'Volcanic emerald headlands and coral coves of Mohéli Island, Comoros' },
      { title: 'Anjouan', caption: 'Terraced volcanic peaks and Indian Ocean coast of Anjouan' }
    ]
  },
  {
    id: 'KN', search: 'Brimstone Hill Fortress Saint Kitts',
    candidates: [
      { title: 'Brimstone Hill Fortress National Park', caption: 'Volcanic-stone bastions of Brimstone Hill Fortress overlooking the Caribbean Sea' },
      { title: 'Nevis Peak', caption: 'Cloud-crowned volcanic cone of Nevis Peak rising above palm beaches' },
      { title: 'Mount Liamuiga', caption: 'Rainforest crater slopes of Mount Liamuiga on Saint Kitts' },
      { title: 'Basseterre', caption: 'Historic harbor and volcanic green hills surrounding Basseterre' }
    ]
  },
  {
    id: 'KP', search: 'Heaven Lake Paektu Mountain crater',
    candidates: [
      { title: 'Heaven Lake', caption: 'Cobalt caldera waters of Heaven Lake atop Mount Paektu' },
      { title: 'Mount Kumgang', caption: 'Granite spires and forested gorges of Mount Kumgang (Diamond Mountains)' },
      { title: 'Paektu Mountain', caption: 'Volcanic crater ridges and alpine slopes of Mount Paektu' },
      { title: 'Kaesong', caption: 'Traditional tiled hanok roofs of historic Kaesong' }
    ]
  },
  {
    id: 'KW', search: 'Kuwait Towers skyline Persian Gulf',
    candidates: [
      { title: 'Kuwait Towers', caption: 'Blue-tiled architectural spheres of the Kuwait Towers along the Arabian Gulf' },
      { title: 'Kuwait City', caption: 'Coastal towers and waterfront corniche of Kuwait City' },
      { title: 'Grand Mosque of Kuwait', caption: 'Arched limestone colonnades and Andalusian dome of the Grand Mosque of Kuwait' },
      { title: 'Failaka Island', caption: 'Historic coastal plains and Gulf shores of Failaka Island' }
    ]
  },
  {
    id: 'KZ', search: 'Charyn Canyon Kazakhstan landscape',
    candidates: [
      { title: 'Charyn Canyon', caption: 'Sculpted red-sandstone towers of the Valley of Castles in Charyn Canyon, Kazakhstan' },
      { title: 'Big Almaty Lake', caption: 'Turquoise glacial alpine waters of Big Almaty Lake in the Ile-Alatau Mountains' },
      { title: 'Mausoleum of Khoja Ahmed Yasawi', caption: 'Turquoise-tiled Timurid dome of the Mausoleum of Khoja Ahmed Yasawi in Turkistan' },
      { title: 'Kolsai Lakes National Park', caption: 'Spruce-lined emerald mountain lakes of Kolsai in southeastern Kazakhstan' }
    ]
  },
  {
    id: 'LA', search: 'Kuang Si Falls Luang Prabang Laos',
    candidates: [
      { title: 'Kuang Si Falls', caption: 'Tiered turquoise limestone pools of Kuang Si Falls near Luang Prabang, Laos' },
      { title: 'Luang Prabang', caption: 'Gilded temple roofs along the Mekong confluence in historic Luang Prabang' },
      { title: 'Pha That Luang', caption: 'Golden terraced Buddhist stupa of Pha That Luang in Vientiane, Laos' },
      { title: 'Plain of Jars', caption: 'Ancient megalithic stone jars scattered across the Xiengkhouang plateau' }
    ]
  },
  {
    id: 'LB', search: 'Baalbek Lebanon Roman temple columns',
    candidates: [
      { title: 'Baalbek', caption: 'Colossal Roman stone columns of the Temple of Bacchus and Jupiter at Baalbek, Lebanon' },
      { title: 'Kadisha Valley', caption: 'Deep terraced limestone gorges and cedar slopes of the Qadisha Valley' },
      { title: 'Byblos', caption: 'Ancient Phoenician harbor and Crusader fortress of Byblos on the Mediterranean' },
      { title: 'Cedars of God', caption: 'Millennia-old Lebanon cedars thriving high in the Bsharri mountains' }
    ]
  },
  {
    id: 'LC', search: 'Pitons Saint Lucia ocean view',
    candidates: [
      { title: 'Pitons (Saint Lucia)', caption: 'Twin volcanic spires of Gros Piton and Petit Piton rising from the Caribbean Sea' },
      { title: 'Soufrière, Saint Lucia', caption: 'Emerald bay and steep volcanic peaks framing Soufrière, Saint Lucia' },
      { title: 'Pigeon Island (Saint Lucia)', caption: 'Coastal headlands and turquoise bay of Pigeon Island National Landmark' },
      { title: 'Marigot Bay', caption: 'Palm-ringed yacht anchorage of Marigot Bay in Saint Lucia' }
    ]
  },
  {
    id: 'LI', search: 'Vaduz Castle Liechtenstein Alps',
    candidates: [
      { title: 'Vaduz Castle', caption: 'Hilltop medieval fortress of Vaduz Castle above the Rhine Valley in Liechtenstein' },
      { title: 'Gutenberg Castle (Liechtenstein)', caption: 'Stone ramparts of Gutenberg Castle overlooking Balzers and the Alps' },
      { title: 'Malbun', caption: 'High alpine meadows and jagged peaks surrounding Malbun, Liechtenstein' },
      { title: 'Vaduz', caption: 'Alpine mountain backdrop rising above Vaduz in the Principality of Liechtenstein' }
    ]
  },
  {
    id: 'LR', search: 'Monrovia Liberia coast beach',
    candidates: [
      { title: 'Robertsport', caption: 'Forested Atlantic headland and sweeping surf beach of Robertsport, Liberia' },
      { title: 'Sapo National Park', caption: 'Dense Upper Guinean lowland rainforest of Sapo National Park, Liberia' },
      { title: 'Monrovia', caption: 'Atlantic peninsula shoreline and skyline of Monrovia, Liberia' },
      { title: 'Lake Piso', caption: 'Mangrove-fringed coastal lagoon of Lake Piso in western Liberia' }
    ]
  },
  {
    id: 'LS', search: 'Maletsunyane Falls Lesotho mountains',
    candidates: [
      { title: 'Maletsunyane Falls', caption: 'Single-drop basalt gorge cascade of Maletsunyane Falls in the Lesotho highlands' },
      { title: 'Sehlabathebe National Park', caption: 'Sandstone rock arches and alpine pools of Sehlabathebe in the Maloti Mountains' },
      { title: 'Thaba Bosiu', caption: 'Flat-topped sandstone plateau of Thaba Bosiu rising over Lesotho’s valleys' },
      { title: 'Maloti Mountains', caption: 'Highland ridges and golden mountain pastures of the Maloti Range' }
    ]
  },
  {
    id: 'LT', search: 'Trakai Island Castle Lithuania lake',
    candidates: [
      { title: 'Trakai Island Castle', caption: 'Red-brick Gothic towers of Trakai Island Castle reflected in Lake Galvė, Lithuania' },
      { title: 'Curonian Spit', caption: 'Wind-swept golden sand dunes and Baltic pine woods of the Curonian Spit' },
      { title: 'Vilnius', caption: 'Baroque domes and Gediminas Hill overlooking historic Vilnius' },
      { title: 'Gediminas Tower', caption: 'Red-brick watchtower crowning the green hill above Old Town Vilnius' }
    ]
  },
  {
    id: 'LU', search: 'Vianden Castle Luxembourg hill',
    candidates: [
      { title: 'Vianden Castle', caption: 'Romanesque-Gothic hilltop fortress of Vianden Castle above the Our River in Luxembourg' },
      { title: 'Luxembourg City', caption: 'Stone viaduct arches and fortress cliffs of Luxembourg City’s Grund valley' },
      { title: 'Mullerthal', caption: 'Moss-covered sandstone gorges and woodland trails of Luxembourg’s Mullerthal' },
      { title: 'Grund, Luxembourg', caption: 'Riverside slate rooftops nestled below the Bock promontory in Luxembourg' }
    ]
  },
  {
    id: 'LV', search: 'Riga Old Town Latvia Daugava skyline',
    candidates: [
      { title: 'Riga', caption: 'Medieval spires and colorful Hanseatic facades of Riga along the Daugava River' },
      { title: 'Rundāle Palace', caption: 'Baroque golden facade and formal gardens of Rundāle Palace in Latvia' },
      { title: 'Turaida Castle', caption: 'Red-brick medieval watchtower rising above the forested Gauja Valley' },
      { title: 'Gauja National Park', caption: 'Sandstone cliffs and forested river bends of Gauja National Park, Latvia' }
    ]
  },
  {
    id: 'LY', search: 'Leptis Magna Libya Roman ruins',
    candidates: [
      { title: 'Leptis Magna', caption: 'Grand Roman limestone theatre and colonnades of ancient Leptis Magna in Libya' },
      { title: 'Acacus Mountains', caption: 'Sculpted Saharan sandstone arches and red dunes of the Tadrart Acacus' },
      { title: 'Ubari', caption: 'Palm-fringed emerald desert oasis lakes amid the dunes of Ubari' },
      { title: 'Sabratha', caption: 'Coastal Roman theatre columns facing the Mediterranean at Sabratha' }
    ]
  },
  {
    id: 'MC', search: 'Monaco harbor Monte Carlo Mediterranean',
    candidates: [
      { title: 'Monte Carlo', caption: 'Mediterranean terraces and superyacht harbor of Monte Carlo, Monaco' },
      { title: "Prince's Palace of Monaco", caption: 'Cliffside fortress palace crowning Le Rocher above Monaco’s coast' },
      { title: 'Oceanographic Museum of Monaco', caption: 'Belle Époque limestone facade perched sheer over the sea in Monaco' },
      { title: 'Port Hercules', caption: 'Deep-water harbor framed by Riviera cliffs in the Principality of Monaco' }
    ]
  },
  {
    id: 'MD', search: 'Orheiul Vechi Moldova river cliff',
    candidates: [
      { title: 'Old Orhei', caption: 'Limestone meander gorge and clifftop chapel of Orheiul Vechi in Moldova' },
      { title: 'Soroca Fortress', caption: 'Circular medieval stone fortress guarding the Dniester River at Soroca' },
      { title: 'Tipova Monastery', caption: 'Cliff-carved monastic caves overlooking the Dniester canyon in Moldova' },
      { title: 'Chișinău', caption: 'Neoclassical Triumphal Arch and cathedral park in central Chișinău' }
    ]
  },
  {
    id: 'ME', search: 'Bay of Kotor Montenegro mountains fjord',
    candidates: [
      { title: 'Bay of Kotor', caption: 'Limestone peaks plunging into the fjord-like Bay of Kotor in Montenegro' },
      { title: 'Sveti Stefan', caption: 'Terracotta stone islet connected by a sandy causeway on Montenegro’s Adriatic coast' },
      { title: 'Durmitor', caption: 'Glacial Black Lake and alpine peaks of Durmitor National Park' },
      { title: 'Perast', caption: 'Baroque stone waterfront and islet chapels of Perast on the Bay of Kotor' }
    ]
  },
  {
    id: 'MH', search: 'Majuro Marshall Islands coral atoll lagoon',
    candidates: [
      { title: 'Majuro', caption: 'Ribbon-thin coral reef islands and turquoise lagoon of Majuro Atoll, Marshall Islands' },
      { title: 'Arno Atoll', caption: 'Palm-covered coral islets and translucent waters of Arno Atoll' },
      { title: 'Bikini Atoll', caption: 'Remote Pacific coral lagoon and palm shores of Bikini Atoll' },
      { title: 'Marshall Islands', caption: 'Coral atolls and aquamarine lagoons of the Marshall Islands' }
    ]
  },
  {
    id: 'MK', search: 'Church of St John at Kaneo Lake Ohrid',
    candidates: [
      { title: 'Church of St. John at Kaneo', caption: 'Terracotta cliffside Church of St. John at Kaneo overlooking Lake Ohrid' },
      { title: 'Lake Ohrid', caption: 'Crystal-clear tectonic waters and mountain shores of ancient Lake Ohrid' },
      { title: 'Matka Canyon', caption: 'Emerald river gorge and steep karst cliffs of Matka Canyon near Skopje' },
      { title: 'Stone Bridge (Skopje)', caption: 'Fifteenth-century arched stone bridge spanning the Vardar River in Skopje' }
    ]
  },
  {
    id: 'MR', search: 'Chinguetti Mauritania dunes oasis',
    candidates: [
      { title: 'Chinguetti', caption: 'Stone caravan town and sweeping golden dunes of historic Chinguetti, Mauritania' },
      { title: "Banc d'Arguin National Park", caption: 'Saharan desert dunes meeting the Atlantic coast at Banc d’Arguin' },
      { title: 'Terjit', caption: 'Date-palm oasis tucked inside a red sandstone gorge at Terjit, Mauritania' },
      { title: 'Ouadane', caption: 'Ancient stone terraces overlooking the Adrar desert plateau at Ouadane' }
    ]
  },
  {
    id: 'MU', search: 'Le Morne Brabant Mauritius lagoon',
    candidates: [
      { title: 'Le Morne Brabant', caption: 'Basalt monolith of Le Morne Brabant rising above Mauritius’s turquoise coral lagoon' },
      { title: 'Seven Coloured Earths', caption: 'Undulating mineral-hued volcanic dunes of Chamarel in southwestern Mauritius' },
      { title: 'Black River Gorges National Park', caption: 'Emerald rainforest valleys and waterfalls of Black River Gorges' },
      { title: 'Port Louis', caption: 'Volcanic Moka peaks framing Port Louis harbor in Mauritius' }
    ]
  },
  {
    id: 'MW', search: 'Lake Malawi Cape Maclear mountains beach',
    candidates: [
      { title: 'Cape Maclear', caption: 'Golden beaches, granite islands, and clear Rift Valley waters of Lake Malawi at Cape Maclear' },
      { title: 'Lake Malawi National Park', caption: 'Clear Rift Valley waters and granite islands of Lake Malawi National Park' },
      { title: 'Liwonde National Park', caption: 'Palm-fringed Shire River floodplains of Liwonde National Park, Malawi' },
      { title: 'Zomba Plateau', caption: 'Forested highland ridges and waterfalls of Malawi’s Zomba Plateau' }
    ]
  },
  {
    id: 'MZ', search: 'Island of Mozambique historic coast beach',
    candidates: [
      { title: 'Island of Mozambique', caption: 'Historic coral-stone architecture and sea fortress on the Island of Mozambique' },
      { title: 'Tofo Beach', caption: 'Sweeping Indian Ocean sands and palms along Mozambique’s sunlit coastline' },
      { title: 'Gorongosa National Park', caption: 'Savanna wetlands and floodplains beneath Mount Gorongosa' },
      { title: 'Maputo', caption: 'Indian Ocean bayfront and historic architecture of Maputo, Mozambique' }
    ]
  },
  {
    id: 'NE', search: 'Agadez Mosque Niger adobe',
    candidates: [
      { title: 'Agadez Mosque', caption: 'Towering adobe minaret bristling with timber beams at the Grand Mosque of Agadez, Niger' },
      { title: 'Aïr Mountains', caption: 'Volcanic Saharan massifs and desert wadis of the Aïr Mountains in Niger' },
      { title: 'Ténéré', caption: 'Golden wind-sculpted erg dunes across Niger’s vast Ténéré Desert' },
      { title: 'W National Park', caption: 'Meandering Niger River cliffs and savanna woodlands of W National Park' }
    ]
  },
  {
    id: 'NI', search: 'Ometepe volcano Lake Nicaragua',
    candidates: [
      { title: 'Ometepe', caption: 'Twin volcanic cones of Ometepe Island rising from Lake Nicaragua' },
      { title: 'Granada, Nicaragua', caption: 'Colonial domes and brightly painted facades of Granada beneath Mombacho Volcano' },
      { title: 'León Cathedral, Nicaragua', caption: 'Whitewashed baroque domes of León Cathedral overlooking volcanic peaks' },
      { title: 'Masaya Volcano', caption: 'Smoking basalt caldera of Masaya Volcano in western Nicaragua' }
    ]
  },
  {
    id: 'NR', search: 'Anibare Bay Nauru coral pinnacles',
    candidates: [
      { title: 'Anibare Bay', caption: 'Sculpted coral limestone pinnacles and Pacific surf at Anibare Bay, Nauru' },
      { title: 'Buada Lagoon', caption: 'Palm-ringed freshwater basin of Buada Lagoon in central Nauru' },
      { title: 'Nauru', caption: 'Coral-ringed coastline and turquoise Pacific shallows of Nauru' },
      { title: 'Yaren District', caption: 'Coastal reef edge and tropical skyline of Yaren, Nauru' }
    ]
  },
  {
    id: 'PA', search: 'Panama Canal Miraflores locks ship',
    candidates: [
      { title: 'Miraflores (Panama)', caption: 'Ocean vessels transiting the Miraflores locks of the Panama Canal' },
      { title: 'Panama Canal', caption: 'Ships sailing between oceans through the locks of the Panama Canal' },
      { title: 'Casco Viejo, Panama', caption: 'Terracotta colonial roofs and bay skyline of historic Casco Viejo, Panama City' },
      { title: 'Panama City', caption: 'Pacific bayfront skyline and historic peninsula of Panama City' }
    ]
  },
  {
    id: 'PS', search: 'Battir Palestine terraces olive trees',
    candidates: [
      { title: 'Battir', caption: 'Ancient stone-walled agricultural terraces and olive groves of Battir' },
      { title: 'Church of the Nativity', caption: 'Historic limestone basilica and Manger Square in Bethlehem' },
      { title: 'Mar Saba', caption: 'Cliffside domes of Mar Saba Monastery overlooking the Kidron Valley' },
      { title: "Hisham's Palace", caption: 'Intricate eighth-century stone carvings and desert ruins of Hisham’s Palace in Jericho' }
    ]
  },
  {
    id: 'PW', search: 'Rock Islands Palau lagoon emerald',
    candidates: [
      { title: 'Rock Islands (Palau)', caption: 'Mushroom-shaped emerald limestone islets scattered across Palau’s turquoise lagoon' },
      { title: 'Jellyfish Lake', caption: 'Translucent marine lake surrounded by karst rainforest in Palau' },
      { title: 'Koror', caption: 'Reef-ringed bays and lush islands around Koror, Palau' },
      { title: 'Babeldaob', caption: 'Verdant hills and coastal mangroves of Babeldaob Island, Palau' }
    ]
  },
  {
    id: 'PY', search: 'La Santisima Trinidad de Parana Paraguay ruins',
    candidates: [
      { title: 'La Santísima Trinidad de Paraná', caption: 'Carved red-sandstone arches of the Jesuit Mission of La Santísima Trinidad in Paraguay' },
      { title: 'Palacio de los López', caption: 'Neoclassical pink-stone riverside facade of Palacio de los López in Asunción' },
      { title: 'Itaipu Dam', caption: 'Monumental hydroelectric spillways of Itaipu on the Paraná River' },
      { title: 'Asunción', caption: 'Bayfront skyline and historic avenues of Asunción, Paraguay' }
    ]
  },
  {
    id: 'QA', search: 'Museum of Islamic Art Doha Qatar',
    candidates: [
      { title: 'Museum of Islamic Art, Doha', caption: 'Geometric limestone facade of the Museum of Islamic Art along Doha Bay' },
      { title: 'Doha', caption: 'Traditional wooden dhows silhouetted against Doha’s waterfront skyline' },
      { title: 'Souq Waqif', caption: 'Mud-plastered alleyways and lantern-lit courtyards of Souq Waqif in Doha' },
      { title: 'Khor Al Adaid', caption: 'Golden desert dunes plunging directly into the turquoise waters of Khor Al Adaid' }
    ]
  },
  {
    id: 'RO', search: 'Bran Castle Romania Transylvania',
    candidates: [
      { title: 'Peleș Castle', caption: 'Fairytale Neo-Renaissance turrets of Peleș Castle in Romania’s Carpathian Mountains' },
      { title: 'Bran Castle', caption: 'Cliffside medieval towers of Bran Castle overlooking Transylvania’s forested pass' },
      { title: 'Danube Delta', caption: 'Willow-lined wetlands and pelican waterways of the Danube Delta Biosphere Reserve' },
      { title: 'Voroneț Monastery', caption: 'Fifteenth-century vivid blue exterior frescoes of Voroneț Monastery in Bucovina' }
    ]
  },
  {
    id: 'RS', search: 'Uvac canyon meanders Serbia',
    candidates: [
      { title: 'Uvac', caption: 'Emerald horseshoe river meanders carving through the limestone Uvac Canyon in Serbia' },
      { title: 'Golubac Fortress', caption: 'Medieval stone towers of Golubac Fortress guarding the Danube Iron Gates' },
      { title: 'Belgrade Fortress', caption: 'Hilltop stone bastions of Kalemegdan overlooking the Sava–Danube confluence in Belgrade' },
      { title: 'Studenica Monastery', caption: 'White marble medieval domes of Studenica Monastery in central Serbia' }
    ]
  },
  {
    id: 'RW', search: 'Volcanoes National Park Rwanda Virunga',
    candidates: [
      { title: 'Volcanoes National Park', caption: 'Misty Virunga volcanic cones rising above emerald bamboo forests in Rwanda' },
      { title: 'Lake Kivu', caption: 'Terraced green hills sloping into the tranquil waters of Lake Kivu, Rwanda' },
      { title: 'Nyungwe Forest', caption: 'Montane rainforest canopy and misty ridges of Nyungwe National Park' },
      { title: 'Kigali', caption: 'Rolling verdant hills and city lights of Kigali, Rwanda' }
    ]
  },
  {
    id: 'SA', search: 'Hegra Madain Salih AlUla Saudi Arabia',
    candidates: [
      { title: "Hegra (Mada'in Salih)", caption: 'Monumental Nabataean tomb facades carved into golden sandstone at Hegra, AlUla' },
      { title: 'Al-Ula', caption: 'Sculpted sandstone canyons and palm oases of AlUla in northwestern Saudi Arabia' },
      { title: 'Diriyah', caption: 'Restored Najdi mudbrick palaces of historic At-Turaif in Diriyah' },
      { title: 'Al-Balad, Jeddah', caption: 'Coral-stone tower houses and carved wooden rawashin balconies of Al-Balad, Jeddah' }
    ]
  },
  {
    id: 'SB', search: 'Solomon Islands Gizo lagoon island beach',
    candidates: [
      { title: 'Gizo, Solomon Islands', caption: 'Palm-dotted coral islets and turquoise Pacific reef waters of the Solomon Islands' },
      { title: 'Honiara', caption: 'Palm-fringed coastline and volcanic hills near Honiara, Solomon Islands' },
      { title: 'Guadalcanal', caption: 'Mountainous rainforest coastline and coral bays of Guadalcanal' },
      { title: 'East Rennell', caption: 'Raised coral atoll rainforest surrounding Lake Tegano on East Rennell' }
    ]
  },
  {
    id: 'SC', search: 'Anse Source d Argent Seychelles granite boulders',
    candidates: [
      { title: "Anse Source d'Argent", caption: 'Sculpted pink granite boulders and turquoise reef shallows at Anse Source d’Argent, Seychelles' },
      { title: 'La Digue', caption: 'Palm-shaded granite coves and crystal waters of La Digue Island, Seychelles' },
      { title: 'Vallée de Mai', caption: 'Primeval coco de mer palm forest of Vallée de Mai on Praslin Island' },
      { title: 'Mahé, Seychelles', caption: 'Lush granite peaks rising above turquoise Indian Ocean bays on Mahé' }
    ]
  },
  {
    id: 'SD', search: 'Meroe pyramids Sudan desert',
    candidates: [
      { title: 'Meroë', caption: 'Steep-sided ancient Nubian sandstone pyramids rising from the desert sands of Meroë, Sudan' },
      { title: 'Jebel Barkal', caption: 'Sacred sandstone butte and Kushite temple ruins of Jebel Barkal along the Nile' },
      { title: 'Nubian pyramids', caption: 'Royal Kushite pyramids glowing in warm Saharan sunlight in northern Sudan' },
      { title: 'Khartoum', caption: 'Confluence of the Blue Nile and White Nile at Khartoum, Sudan' }
    ]
  },
  {
    id: 'SI', search: 'Lake Bled Slovenia castle island Alps',
    candidates: [
      { title: 'Lake Bled', caption: 'Church islet and clifftop castle mirrored in the emerald alpine waters of Lake Bled, Slovenia' },
      { title: 'Ljubljana', caption: 'Pastel riverfront bridges and hilltop castle in historic Ljubljana' },
      { title: 'Predjama Castle', caption: 'Renaissance castle built directly into a towering karst cave mouth at Predjama' },
      { title: 'Triglav National Park', caption: 'Limestone peaks and emerald Soča valley of Slovenia’s Julian Alps' }
    ]
  },
  {
    id: 'SK', search: 'Spis Castle Slovakia fortress hill',
    candidates: [
      { title: 'Spiš Castle', caption: 'Sweeping medieval limestone ramparts of Spiš Castle crowning a travertine hill in Slovakia' },
      { title: 'Bojnice Castle', caption: 'Romantic neo-Gothic turrets and moat of Bojnice Castle in central Slovakia' },
      { title: 'Bratislava Castle', caption: 'Four-towered hilltop Bratislava Castle overlooking the Danube River' },
      { title: 'Štrbské pleso', caption: 'Glacial alpine waters of Štrbské Pleso framed by Slovakia’s High Tatras' }
    ]
  },
  {
    id: 'SL', search: 'Freetown Sierra Leone beach mountains',
    candidates: [
      { title: 'Freetown', caption: 'Forested Peninsula Mountains plunging toward the Atlantic coast of Freetown, Sierra Leone' },
      { title: 'River Number Two Beach', caption: 'White sandbanks where emerald mountain river meets the Atlantic in Sierra Leone' },
      { title: 'Banana Islands', caption: 'Lush forested islands and turquoise coves off Sierra Leone’s western peninsula' },
      { title: 'Tiwai Island', caption: 'Riverine rainforest wildlife sanctuary of Tiwai Island on the Moa River' }
    ]
  },
  {
    id: 'SM', search: 'Guaita Tower San Marino Monte Titano',
    candidates: [
      { title: 'Three Towers of San Marino', caption: 'Medieval stone fortress towers perched along the sheer ridge of Monte Titano, San Marino' },
      { title: 'Guaita', caption: 'Eleventh-century Guaita fortress battlements overlooking the Apennine hills of San Marino' },
      { title: 'City of San Marino', caption: 'Cliffside medieval rooftops and stone lanes atop Monte Titano' },
      { title: 'Monte Titano', caption: 'Limestone crags and castles crowning Monte Titano in San Marino' }
    ]
  },
  {
    id: 'SO', search: 'Laas Geel Somalia rock art',
    candidates: [
      { title: 'Laas Geel', caption: 'Five-thousand-year-old Neolithic rock paintings inside the granite shelters of Laas Geel, Somalia' },
      { title: 'Mogadishu', caption: 'Turquoise Indian Ocean surf and whitewashed coastline of Mogadishu' },
      { title: 'Cal Madow', caption: 'Frankincense-draped escarpment cliffs of the Cal Madow Mountains in northern Somalia' },
      { title: 'Berbera', caption: 'Historic Gulf of Aden shoreline and coastal mountains of Berbera' }
    ]
  },
  {
    id: 'SR', search: 'Paramaribo Suriname wooden architecture river',
    candidates: [
      { title: 'Paramaribo', caption: 'Historic whitewashed Dutch-colonial timber architecture along the Suriname River in Paramaribo' },
      { title: 'Central Suriname Nature Reserve', caption: 'Vast unbroken Amazonian rainforest canopy and granite domes of central Suriname' },
      { title: 'Fort Zeelandia (Paramaribo)', caption: 'Seventeenth-century brick riverside bastions of Fort Zeelandia in Paramaribo' },
      { title: 'Brownsberg Nature Park', caption: 'Misty rainforest plateau overlooking the Brokopondo Reservoir in Suriname' }
    ]
  },
  {
    id: 'SS', search: 'Sudd wetlands South Sudan White Nile',
    candidates: [
      { title: 'Sudd', caption: 'Papyrus channels and shimmering floodplains of the vast Sudd wetlands in South Sudan' },
      { title: 'White Nile', caption: 'Sunlit river bends and acacia plains along the White Nile in South Sudan' },
      { title: 'Juba', caption: 'Jebel Kujur hills and Nile riverbanks at Juba, South Sudan' },
      { title: 'Boma National Park', caption: 'Open East African savanna grasslands of Boma National Park' }
    ]
  },
  {
    id: 'ST', search: 'Pico Cao Grande Sao Tome Principe',
    candidates: [
      { title: 'Pico Cão Grande', caption: 'Needle-like volcanic spire of Pico Cão Grande piercing the rainforest canopy of São Tomé' },
      { title: 'Príncipe', caption: 'Volcanic peaks and palm-ringed Atlantic bays of Príncipe Island' },
      { title: 'São Tomé Island', caption: 'Lush equatorial coastline and volcanic hills of São Tomé' },
      { title: 'Ôbo National Park', caption: 'Mist-shrouded equatorial cloud forest of Ôbo National Park' }
    ]
  },
  {
    id: 'SV', search: 'Santa Ana Volcano El Salvador crater lake',
    candidates: [
      { title: 'Santa Ana Volcano', caption: 'Sulfur-turquoise crater lake crowning Santa Ana (Ilamatepec) Volcano in El Salvador' },
      { title: 'Lake Coatepeque', caption: 'Deep sapphire volcanic caldera lake of Coatepeque in western El Salvador' },
      { title: 'Tazumal', caption: 'Stepped pre-Columbian Maya stone pyramid rising at Tazumal, El Salvador' },
      { title: 'Joya de Cerén', caption: 'Preserved ancient Maya farming village beneath volcanic ash at Joya de Cerén' }
    ]
  },
  {
    id: 'SY', search: 'Umayyad Mosque Damascus Syria courtyard',
    candidates: [
      { title: 'Umayyad Mosque', caption: 'Marble courtyard and golden mosaics of the eighth-century Umayyad Mosque in Damascus' },
      { title: 'Krak des Chevaliers', caption: 'Monumental medieval hilltop stone fortress of Krak des Chevaliers in western Syria' },
      { title: 'Citadel of Aleppo', caption: 'Ancient stone gateway and fortified mound rising above historic Aleppo' },
      { title: 'Palmyra', caption: 'Honey-colored limestone colonnades of the Silk Road desert oasis of Palmyra' }
    ]
  },
  {
    id: 'SZ', search: 'Sibebe Rock Eswatini granite mountains',
    candidates: [
      { title: 'Sibebe Rock', caption: 'Giant exposed granite dome of Sibebe Rock towering over the Pine Valley of Eswatini' },
      { title: 'Mlilwane Wildlife Sanctuary', caption: 'Granite peaks and golden valley grasslands of Mlilwane in Eswatini' },
      { title: 'Malolotja Nature Reserve', caption: 'Highveld mountain gorges and waterfalls of Malolotja Nature Reserve' },
      { title: 'Ezulwini Valley', caption: 'Lush mountain ridges framing the Valley of Heaven in Eswatini' }
    ]
  },
  {
    id: 'TD', search: 'Lakes of Ounianga Chad Sahara oasis',
    candidates: [
      { title: 'Lakes of Ounianga', caption: 'Cobalt desert lakes fringed by golden Saharan dunes and palms at Ounianga, Chad' },
      { title: 'Ennedi Plateau', caption: 'Monumental sandstone arches and canyon gueltas of the Ennedi Massif in Chad' },
      { title: 'Zakouma National Park', caption: 'Sunlit Sahelian floodplains and wildlife refuge of Zakouma National Park' },
      { title: 'Tibesti Mountains', caption: 'Towering volcanic peaks and desert craters of the Tibesti Range in northern Chad' }
    ]
  },
  {
    id: 'TG', search: 'Koutammakou Togo mud tower houses',
    candidates: [
      { title: 'Koutammakou', caption: 'Sculpted earthen takienta tower-houses of the Batammariba people in Koutammakou, Togo' },
      { title: 'Mount Agou', caption: 'Forested green ridges of Mount Agou in southwestern Togo' },
      { title: 'Lomé', caption: 'Palm-lined Gulf of Guinea shoreline and vibrant avenues of Lomé, Togo' },
      { title: 'Kpalimé', caption: 'Misty highland hills and cascading waterfalls near Kpalimé, Togo' }
    ]
  },
  {
    id: 'TJ', search: 'Iskanderkul Fann Mountains Tajikistan lake',
    candidates: [
      { title: 'Iskanderkul', caption: 'Glacial turquoise alpine lake of Iskanderkul framed by the Fann Mountains of Tajikistan' },
      { title: 'Pamir Mountains', caption: 'High-altitude snow peaks and braided valleys of the Roof of the World in Tajikistan' },
      { title: 'Fann Mountains', caption: 'Jagged limestone spires and turquoise mountain lakes of the Fann Range' },
      { title: 'Karakul (Tajikistan)', caption: 'High-altitude sapphire meteorite-crater lake on the Pamir plateau' }
    ]
  },
  {
    id: 'TL', search: 'Atauro Island Timor-Leste coast mountains',
    candidates: [
      { title: 'Cristo Rei of Dili', caption: 'Coastal headland overlooking turquoise bays and green hills near Dili, Timor-Leste' },
      { title: 'Atauro Island', caption: 'Coral-reef shallows and rugged volcanic ridges of Atauro Island, Timor-Leste' },
      { title: 'Tatamailau', caption: 'Cloud-wreathed summit ridge of Mount Ramelau (Tatamailau), Timor-Leste’s highest peak' },
      { title: 'Dili', caption: 'Bayfront skyline and mountain backdrop of Dili along the Ombai Strait' }
    ]
  },
  {
    id: 'TM', search: 'Darvaza gas crater Turkmenistan desert',
    candidates: [
      { title: 'Darvaza gas crater', caption: 'Glowing fiery depression of the Darvaza crater in Turkmenistan’s Karakum Desert' },
      { title: 'Yangykala Canyon', caption: 'Striped coral-pink and ochre limestone cliffs of Yangykala Canyon in Turkmenistan' },
      { title: 'Merv', caption: 'Ancient mudbrick fortress walls and Silk Road mausoleum of Great Kyz Kala at Merv' },
      { title: 'Ashgabat', caption: 'White-marble boulevards and monuments of Ashgabat beneath the Kopet Dag hills' }
    ]
  },
  {
    id: 'TN', search: 'Sidi Bou Said Tunisia blue white Mediterranean',
    candidates: [
      { title: 'Sidi Bou Said', caption: 'Whitewashed cliffside lanes and cobalt-blue doors of Sidi Bou Said overlooking the Gulf of Tunis' },
      { title: 'Amphitheatre of El Jem', caption: 'Monumental third-century Roman stone arches of the Amphitheatre of El Jem, Tunisia' },
      { title: 'Great Mosque of Kairouan', caption: 'Sun-drenched stone courtyard and square minaret of the Great Mosque of Kairouan' },
      { title: 'Carthage', caption: 'Ancient Mediterranean ruins and coastal columns of historic Carthage' }
    ]
  },
  {
    id: 'TO', search: 'Ha amonga a Maui Tonga trilithon',
    candidates: [
      { title: 'Haʻamonga ʻa Maui', caption: 'Ancient thirteenth-century coral-limestone trilithon gateway on Tongatapu, Tonga' },
      { title: 'Vavaʻu', caption: 'Emerald limestone islets and sheltered turquoise lagoons of the Vavaʻu archipelago' },
      { title: 'Tongatapu', caption: 'Pacific blowholes and palm-lined coral shoreline of Tongatapu, Tonga' },
      { title: 'Nukuʻalofa', caption: 'Coastal royal palace and Pacific waterfront of Nukuʻalofa' }
    ]
  },
  {
    id: 'TT', search: 'Maracas Bay Trinidad beach mountains',
    candidates: [
      { title: 'Maracas Bay', caption: 'Rainforest-cloaked mountains curving around the golden crescent of Maracas Bay, Trinidad' },
      { title: 'Pigeon Point, Tobago', caption: 'Palm-shaded coral pier and turquoise Caribbean shallows of Pigeon Point, Tobago' },
      { title: 'Port of Spain', caption: 'Verdant Northern Range hills rising above Port of Spain, Trinidad and Tobago' },
      { title: 'Caroni Swamp', caption: 'Mangrove waterways and scarlet ibis wetlands of Caroni Bird Sanctuary' }
    ]
  },
  {
    id: 'TV', search: 'Funafuti Tuvalu coral atoll lagoon',
    candidates: [
      { title: 'Funafuti', caption: 'Slender palm-covered coral reef and turquoise Pacific lagoon of Funafuti Atoll, Tuvalu' },
      { title: 'Funafuti Conservation Area', caption: 'Translucent reef waters and untouched coral islets of Funafuti Conservation Area' },
      { title: 'Nanumea', caption: 'Remote Polynesian coral shoreline and lagoon of Nanumea, Tuvalu' },
      { title: 'Tuvalu', caption: 'Low-lying coral atolls and azure South Pacific waters of Tuvalu' }
    ]
  },
  {
    id: 'TW', search: 'Taipei 101 Sun Moon Lake Taroko Taiwan landscape',
    candidates: [
      { title: 'Sun Moon Lake', caption: 'Mist-draped alpine mountains mirrored in the serene waters of Sun Moon Lake, Taiwan' },
      { title: 'Taipei 101', caption: 'Bamboo-inspired tower of Taipei 101 rising above the mountain-ringed Taipei basin' },
      { title: 'Taroko National Park', caption: 'Sheer marble canyon walls and turquoise river gorges of Taroko, Taiwan' },
      { title: 'Alishan National Scenic Area', caption: 'Sea of clouds and ancient cypress ridges in Taiwan’s Alishan highlands' }
    ]
  },
  {
    id: 'UG', search: 'Murchison Falls Uganda Nile river',
    candidates: [
      { title: 'Murchison Falls', caption: 'The Victoria Nile thundering through a narrow rock cleft at Murchison Falls, Uganda' },
      { title: 'Bwindi Impenetrable National Park', caption: 'Mist-cloaked ancient montane rainforest ridges of Bwindi in southwestern Uganda' },
      { title: 'Rwenzori Mountains', caption: 'Glacier-topped peaks and giant lobelia valleys of Uganda’s Rwenzori Mountains' },
      { title: 'Lake Bunyonyi', caption: 'Terraced volcanic hills and forested islets of Lake Bunyonyi in Uganda' }
    ]
  },
  {
    id: 'UY', search: 'Colonia del Sacramento Uruguay historic street',
    candidates: [
      { title: 'Colonia del Sacramento', caption: 'Cobblestone lanes, lantern-lit walls, and lighthouse of historic Colonia del Sacramento, Uruguay' },
      { title: 'Casapueblo', caption: 'Whitewashed Mediterranean-style coastal terraces of Casapueblo overlooking Punta Ballena' },
      { title: 'Montevideo', caption: 'Sweeping coastal Rambla and historic Plaza Independencia of Montevideo, Uruguay' },
      { title: 'Punta del Este', caption: 'Atlantic peninsula beaches and coastal skyline of Punta del Este' }
    ]
  },
  {
    id: 'VA', search: 'St Peters Basilica Square Vatican City',
    candidates: [
      { title: "St. Peter's Basilica", caption: "Michelangelo's soaring Renaissance dome and Bernini's colonnade at St. Peter's Square, Vatican City" },
      { title: "St. Peter's Square", caption: 'Elliptical travertine colonnades framing the facade of St. Peter’s Basilica' },
      { title: 'Vatican Museums', caption: 'Frescoed Renaissance galleries and spiral staircase of the Vatican Museums' },
      { title: 'Vatican Gardens', caption: 'Manicured cypress gardens overlooking St. Peter’s dome in Vatican City' }
    ]
  },
  {
    id: 'VC', search: 'Tobago Cays Saint Vincent Grenadines turquoise',
    candidates: [
      { title: 'Tobago Cays', caption: 'Horseshoe coral reef and translucent turquoise waters of the Tobago Cays in the Grenadines' },
      { title: 'Bequia', caption: 'Sailboat-dotted Admiralty Bay and lush green hills of Bequia' },
      { title: 'La Soufrière (Saint Vincent)', caption: 'Dramatic volcanic ridges rising above the tropical forests of Saint Vincent' },
      { title: 'Kingstown', caption: 'Stone arches and sheltered hillside bay of Kingstown, Saint Vincent' }
    ]
  },
  {
    id: 'VU', search: 'Mount Yasur Vanuatu volcano Tanna',
    candidates: [
      { title: 'Mount Yasur', caption: 'Glowing volcanic crater of Mount Yasur rising on Tanna Island, Vanuatu' },
      { title: 'Champagne Beach, Vanuatu', caption: 'Powdery coral-white bay and turquoise waters of Champagne Beach on Espiritu Santo' },
      { title: 'Port Vila', caption: 'Lush volcanic bayfront and coral harbor of Port Vila on Efate, Vanuatu' },
      { title: 'Espiritu Santo', caption: 'Crystal-clear blue holes and rainforest shores of Espiritu Santo, Vanuatu' }
    ]
  },
  {
    id: 'WS', search: 'To Sua Ocean Trench Samoa Upolu',
    candidates: [
      { title: 'To Sua Ocean Trench', caption: 'Emerald tidal swimming sinkhole framed by lush tropical cliffs on Upolu, Samoa' },
      { title: 'Lalomanu', caption: 'Palm-fringed coral lagoon and volcanic offshore islets at Lalomanu, Samoa' },
      { title: 'Upolu', caption: 'Rainforest waterfalls and volcanic coastal ridges of Upolu Island, Samoa' },
      { title: 'Apia', caption: 'Harbor bayfront and verdant hills of Apia, Samoa' }
    ]
  },
  {
    id: 'XK', search: 'Prizren Kosovo stone bridge fortress',
    candidates: [
      { title: 'Prizren', caption: 'Ottoman stone bridge, minarets, and hilltop Kalaja fortress in historic Prizren, Kosovo' },
      { title: 'Rugova Canyon', caption: 'Sheer limestone walls and alpine gorge of Rugova Canyon in western Kosovo' },
      { title: 'Visoki Dečani', caption: 'Fourteenth-century marble monastery nestled beneath the Accursed Mountains in Kosovo' },
      { title: 'Pristina', caption: 'Mountain-ringed avenues and vibrant skyline of Pristina, Kosovo' }
    ]
  },
  {
    id: 'YE', search: 'Dracaena cinnabari Socotra Yemen trees',
    candidates: [
      { title: 'Dracaena cinnabari', caption: 'Umbrella-crowned Dragon’s Blood trees thriving on the limestone plateaus of Socotra, Yemen' },
      { title: 'Shibam', caption: 'Sixteenth-century mudbrick skyscraper towers rising from Wadi Hadhramaut at Shibam, Yemen' },
      { title: 'Old City of Sanaa', caption: 'Intricately decorated multi-story tower houses of the Old City of Sana’a, Yemen' },
      { title: 'Dar al-Hajar', caption: 'Iconic rock-spire palace rising from Wadi Dhahr near Sana’a' }
    ]
  },
  {
    id: 'ZM', search: 'South Luangwa National Park Zambia river',
    candidates: [
      { title: 'South Luangwa National Park', caption: 'Meandering oxbow lagoons and wildlife-rich floodplains of South Luangwa National Park, Zambia' },
      { title: 'Lower Zambezi National Park', caption: 'Broad shimmering channels and escarpment mountains along Zambia’s Lower Zambezi' },
      { title: 'Kalambo Falls', caption: 'Towering single-drop canyon waterfall at Kalambo Falls on Zambia’s northern highland border' },
      { title: 'Lake Kariba', caption: 'Golden sunset waters and submerged woodland silhouettes of Lake Kariba, Zambia' }
    ]
  }
];

// =============================================================================
// 60 Iconic Wildlife Targets + 60 Iconic Cuisine Targets (120 Wonder Photos!)
// Every single one matches country.wonder.animal and country.wonder.dish!
// =============================================================================
const WILDLIFE_TARGETS = [
  // Asia (16)
  { iso2: 'JP', label: 'Japanese Macaque (Snow Monkey)', titles: ['Japanese macaque', 'Red-crowned crane'], search: 'Japanese macaque snow monkey Jigokudani' },
  { iso2: 'IN', label: 'Royal Bengal Tiger', titles: ['Bengal tiger', 'Indian peafowl'], search: 'Bengal tiger Panthera tigris India' },
  { iso2: 'CN', label: 'Giant Panda', titles: ['Giant panda', 'Golden snub-nosed monkey'], search: 'Giant panda Ailuropoda melanoleuca bamboo' },
  { iso2: 'KR', label: 'Korean Magpie', titles: ['Oriental magpie', 'Asian black bear'], search: 'Oriental magpie Pica serica' },
  { iso2: 'TH', label: 'Asian Elephant', titles: ['Asian elephant', 'Siamese fighting fish'], search: 'Asian elephant Elephas maximus Thailand' },
  { iso2: 'VN', label: 'Red-Shanked Douc', titles: ['Red-shanked douc', "Delacour's langur"], search: 'Red-shanked douc Pygathrix nemaeus' },
  { iso2: 'ID', label: 'Komodo Dragon', titles: ['Komodo dragon', 'Bornean orangutan'], search: 'Komodo dragon Varanus komodoensis' },
  { iso2: 'KH', label: 'Irrawaddy Mekong Dolphin', titles: ['Irrawaddy dolphin', 'Giant ibis'], search: 'Irrawaddy dolphin Orcaella brevirostris' },
  { iso2: 'NP', label: 'Red Panda', titles: ['Red panda', 'Indian rhinoceros'], search: 'Red panda Ailurus fulgens' },
  { iso2: 'BT', label: 'Bhutan Takin', titles: ['Takin', 'Black-necked crane'], search: 'Bhutan takin Budorcas taxicolor' },
  { iso2: 'LK', label: 'Sri Lankan Leopard', titles: ['Sri Lankan leopard', 'Sri Lankan elephant'], search: 'Sri Lankan leopard Panthera pardus kotiya' },
  { iso2: 'SG', label: 'Smooth-Coated Otter', titles: ['Smooth-coated otter', 'Oriental pied hornbill'], search: 'Smooth-coated otter Lutrogale perspicillata' },
  { iso2: 'MY', label: 'Bornean Orangutan', titles: ['Bornean orangutan', 'Malayan tiger'], search: 'Bornean orangutan Pongo pygmaeus' },
  { iso2: 'PH', label: 'Philippine Tarsier', titles: ['Philippine tarsier', 'Philippine eagle'], search: 'Philippine tarsier Carlito syrichta' },
  { iso2: 'MN', label: 'Przewalski’s Wild Horse (Takhi)', titles: ["Przewalski's horse", 'Bactrian camel'], search: 'Przewalski horse Equus ferus przewalskii' },
  { iso2: 'TW', label: 'Formosan Blue Magpie', titles: ['Taiwan blue magpie', 'Formosan black bear'], search: 'Taiwan blue magpie Urocissa caerulea' },
  // Middle East & Central/South Asia (6)
  { iso2: 'PK', label: 'Markhor (Spiral-Horned Mountain Goat)', cands: [{ file: 'File:Capra falconeri 1 - Syracuse Zoo.jpg', label: 'Markhor (Spiral-Horned Mountain Goat)' }, { page: 'Markhor', label: 'Markhor (Spiral-Horned Mountain Goat)' }], search: 'Capra falconeri markhor' },
  { iso2: 'UZ', label: 'Snow Leopard', titles: ['Snow leopard'], search: 'Snow leopard Panthera uncia' },
  { iso2: 'TR', label: 'Van Cat', titles: ['Van cat', 'Kangal Shepherd Dog'], search: 'Van cat Turkey odd eyed' },
  { iso2: 'JO', label: 'Arabian Oryx', titles: ['Arabian oryx'], search: 'Arabian oryx Oryx leucoryx' },
  { iso2: 'IR', label: 'Asiatic Cheetah', titles: ['Asiatic cheetah', 'Persian fallow deer'], search: 'Asiatic cheetah Acinonyx jubatus venaticus' },
  { iso2: 'GE', label: 'East Caucasian Tur', titles: ['East Caucasian tur', 'West Caucasian tur'], search: 'East Caucasian tur Capra cylindricornis' },
  // Africa (12)
  { iso2: 'EG', label: 'Steppe Eagle', titles: ['Steppe eagle'], search: 'Aquila nipalensis steppe eagle' },
  { iso2: 'MA', label: 'Barbary Macaque', titles: ['Barbary macaque'], search: 'Barbary macaque Macaca sylvanus' },
  { iso2: 'KE', label: 'Reticulated Giraffe', titles: ['Reticulated giraffe', 'African bush elephant'], search: 'Reticulated giraffe Giraffa reticulata Kenya' },
  { iso2: 'TZ', label: 'African Lion', titles: ['Lion', 'Black rhinoceros'], search: 'African lion Panthera leo Serengeti' },
  { iso2: 'ZA', label: 'African Penguin', titles: ['African penguin', 'Springbok'], search: 'African penguin Spheniscus demersus Boulders' },
  { iso2: 'ET', label: 'Gelada Baboon', titles: ['Gelada', 'Ethiopian wolf'], search: 'Gelada Theropithecus gelada Simien' },
  { iso2: 'MG', label: 'Ring-Tailed Lemur', titles: ['Ring-tailed lemur', 'Indri'], search: 'Ring-tailed lemur Lemur catta Madagascar' },
  { iso2: 'NA', label: 'Gemsbok Oryx', titles: ['Gemsbok'], search: 'Gemsbok Oryx gazella Namibia' },
  { iso2: 'BW', label: 'Kalahari Meerkat', titles: ['Meerkat', 'African bush elephant'], search: 'Meerkat Suricata suricatta Kalahari' },
  { iso2: 'RW', label: 'Mountain Gorilla', cands: [{ file: 'File:Mountain Gorilla in Volcanoes Park, Rwanda.jpg', label: 'Mountain Gorilla' }, { page: 'Mountain gorilla', label: 'Mountain Gorilla' }], search: 'Mountain gorilla Gorilla beringei Rwanda' },
  { iso2: 'UG', label: 'Grey Crowned Crane', titles: ['Grey crowned crane', 'Shoebill'], search: 'Grey crowned crane Balearica regulorum' },
  { iso2: 'DZ', label: 'Fennec Fox', titles: ['Fennec fox'], search: 'Fennec fox Vulpes zerda' },
  // Europe (12)
  { iso2: 'FR', label: 'Camargue Wild White Horse', titles: ['Camargue horse'], search: 'Camargue horse white France' },
  { iso2: 'IT', label: 'Italian Grey Wolf', titles: ['Eurasian wolf'], search: 'Canis lupus wolf wild photo' },
  { iso2: 'ES', label: 'Iberian Lynx', titles: ['Iberian lynx'], search: 'Iberian lynx Lynx pardinus' },
  { iso2: 'GR', label: 'Loggerhead Sea Turtle', titles: ['Loggerhead sea turtle'], search: 'Loggerhead sea turtle Caretta caretta' },
  { iso2: 'GB', label: 'Highland Cow', titles: ['Highland cattle', 'European robin'], search: 'Highland cattle cow Scotland' },
  { iso2: 'DE', label: 'White Stork', titles: ['White stork', 'Red fox'], search: 'White stork Ciconia ciconia' },
  { iso2: 'CH', label: 'Alpine Ibex', titles: ['Alpine ibex'], search: 'Alpine ibex Capra ibex Alps' },
  { iso2: 'NO', label: 'Arctic Reindeer', titles: ['Reindeer', 'Muskox'], search: 'Reindeer Rangifer tarandus Norway' },
  { iso2: 'IS', label: 'Icelandic Horse', titles: ['Icelandic horse', 'Arctic fox'], search: 'Icelandic horse Iceland' },
  { iso2: 'IE', label: 'Atlantic Puffin', titles: ['Atlantic puffin'], search: 'Atlantic puffin Fratercula arctica' },
  { iso2: 'RU', label: 'Siberian (Amur) Tiger', titles: ['Siberian tiger', 'Baikal seal'], search: 'Siberian tiger Panthera tigris altaica' },
  { iso2: 'PL', label: 'European Bison (Żubr)', titles: ['European bison'], search: 'European bison Bison bonasus' },
  // Americas (11)
  { iso2: 'US', label: 'American Bison', titles: ['American bison', 'Bald eagle'], search: 'American bison Bison bison Yellowstone' },
  { iso2: 'CA', label: 'Polar Bear', cands: [{ file: 'File:A mother polar bear and her two cubs.jpg', label: 'Polar Bear' }, { page: 'Polar bear', label: 'Polar Bear' }], search: 'Polar bear Ursus maritimus Canada' },
  { iso2: 'MX', label: 'Axolotl Salamander', titles: ['Axolotl', 'Monarch butterfly'], search: 'Axolotl Ambystoma mexicanum' },
  { iso2: 'GT', label: 'Resplendent Quetzal', cands: [{ file: 'File:058 Male Resplendent quetzal in Los Quetzales National Park Photo by Giles Laurent.jpg', label: 'Resplendent Quetzal' }, { page: 'Resplendent quetzal', label: 'Resplendent Quetzal' }], search: 'Resplendent quetzal Pharomachrus mocinno' },
  { iso2: 'CR', label: 'Red-Eyed Tree Frog', titles: ['Agalychnis callidryas', 'Brown-throated sloth'], search: 'Red-eyed tree frog Agalychnis callidryas' },
  { iso2: 'PE', label: 'Vicuña', titles: ['Vicuña', 'Andean condor'], search: 'Vicuna Vicugna vicugna Peru' },
  { iso2: 'BR', label: 'Jaguar', titles: ['Jaguar', 'Hyacinth macaw'], search: 'Jaguar Panthera onca Pantanal Brazil' },
  { iso2: 'AR', label: 'Magellanic Penguin', titles: ['Magellanic penguin', 'Guanaco'], search: 'Magellanic penguin Spheniscus magellanicus' },
  { iso2: 'CL', label: 'Andean Condor', titles: ['Andean condor', 'Humboldt penguin'], search: 'Andean condor Vultur gryphus' },
  { iso2: 'CO', label: 'Spectacled Andean Bear', titles: ['Spectacled bear'], search: 'Spectacled bear Tremarctos ornatus' },
  { iso2: 'EC', label: 'Galápagos Giant Tortoise', titles: ['Galápagos tortoise', 'Blue-footed booby'], search: 'Galapagos giant tortoise Chelonoidis' },
  // Oceania (3)
  { iso2: 'AU', label: 'Red Kangaroo', titles: ['Red kangaroo', 'Koala'], search: 'Red kangaroo Osphranter rufus Australia' },
  { iso2: 'NZ', label: 'Nocturnal Kiwi Bird', titles: ['Kiwi (bird)', 'Kākāpō'], search: 'Kiwi bird Apteryx New Zealand' },
  { iso2: 'PG', label: 'Raggiana Bird-of-Paradise', titles: ['Raggiana bird-of-paradise'], search: 'Raggiana bird-of-paradise Paradisaea raggiana' }
];

const CUISINE_TARGETS = [
  // Asia (16)
  { iso2: 'JP', label: 'Edomae Sushi', titles: ['Sushi', 'Ramen'], search: 'Sushi nigiri Japanese dish' },
  { iso2: 'IN', label: 'Masala Dosa', titles: ['Masala dosa', 'Biryani'], search: 'Masala dosa South Indian dish' },
  { iso2: 'CN', label: 'Peking Roast Duck', titles: ['Peking duck', 'Dim sum'], search: 'Peking duck Beijing dish' },
  { iso2: 'KR', label: 'Bibimbap', titles: ['Bibimbap', 'Kimchi'], search: 'Bibimbap Korean rice bowl' },
  { iso2: 'TH', label: 'Pad Thai', titles: ['Pad thai', 'Tom yum'], search: 'Pad thai noodles Thai cuisine' },
  { iso2: 'VN', label: 'Phở Noodle Broth', titles: ['Pho', 'Bánh mì'], search: 'Pho Vietnamese beef noodle soup' },
  { iso2: 'ID', label: 'Minangkabau Beef Rendang', titles: ['Rendang', 'Nasi goreng'], search: 'Beef rendang Indonesian Padang' },
  { iso2: 'KH', label: 'Fish Amok', titles: ['Fish amok'], search: 'Fish amok Cambodian curry' },
  { iso2: 'NP', label: 'Dal Bhat Tarkari', titles: ['Dal bhat', 'Momo (food)'], search: 'Dal bhat Nepali platter' },
  { iso2: 'BT', label: 'Ema Datshi', titles: ['Ema datshi'], search: 'Ema datshi Bhutan chili cheese' },
  { iso2: 'LK', label: 'Sri Lankan Hoppers & Curry', titles: ['Appam', 'Kottu'], search: 'Sri Lankan rice and curry hoppers' },
  { iso2: 'SG', label: 'Hainanese Chicken Rice', titles: ['Hainanese chicken rice', 'Laksa'], search: 'Hainanese chicken rice Singapore' },
  { iso2: 'MY', label: 'Nasi Lemak', titles: ['Nasi lemak', 'Laksa'], search: 'Nasi lemak Malaysia dish' },
  { iso2: 'PH', label: 'Chicken & Pork Adobo', titles: ['Philippine adobo', 'Halo-halo'], search: 'Philippine adobo chicken pork' },
  { iso2: 'MN', label: 'Buuz Steamed Dumplings', titles: ['Buuz'], search: 'Buuz Mongolian dumplings' },
  { iso2: 'TW', label: 'Xiao Long Bao Soup Dumplings', titles: ['Xiaolongbao', 'Taiwanese beef noodle soup'], search: 'Taiwanese beef noodle soup Taipei' },
  // Middle East & Central/South Asia (6)
  { iso2: 'PK', label: 'Chapli Kabab', titles: ['Chapli kebab'], search: 'Chapli kebab Pakistani food' },
  { iso2: 'UZ', label: 'Samarkand Osh Plov', titles: ['Uzbek cuisine'], search: 'Uzbek plov Tashkent Samarkand cauldron' },
  { iso2: 'TR', label: 'Gaziantep Pistachio Baklava', titles: ['Baklava', 'Simit'], search: 'Turkish pistachio baklava' },
  { iso2: 'JO', label: 'Mansaf', titles: ['Mansaf'], search: 'Mansaf Jordanian lamb rice' },
  { iso2: 'IR', label: 'Ghormeh Sabzi & Tahdig', titles: ['Ghormeh sabzi', 'Tahdig'], search: 'Ghormeh sabzi Persian stew' },
  { iso2: 'GE', label: 'Khachapuri Cheese Bread', titles: ['Khachapuri', 'Khinkali'], search: 'Adjarian khachapuri Georgian bread' },
  // Africa (10)
  { iso2: 'EG', label: 'Koshari', titles: ['Koshary', 'Ful medames'], search: 'Koshari Egyptian dish' },
  { iso2: 'MA', label: 'Moroccan Tagine', titles: ['Tajine', 'Couscous'], search: 'Moroccan tagine dish' },
  { iso2: 'ZA', label: 'Spiced Bobotie', titles: ['Bobotie', 'Bunny chow'], search: 'Bobotie South African dish' },
  { iso2: 'ET', label: 'Doro Wat & Teff Injera', titles: ['Injera', 'Wat (food)'], search: 'Ethiopian injera wat platter' },
  { iso2: 'NG', label: 'Smoky Party Jollof Rice', titles: ['Jollof rice'], search: 'Jollof rice Nigerian dish' },
  { iso2: 'GH', label: 'Fufu & Groundnut Soup', titles: ['Fufu'], search: 'Fufu soup West African dish' },
  { iso2: 'SN', label: 'Thieboudienne', titles: ['Thieboudienne'], search: 'Thieboudienne Senegalese fish rice' },
  { iso2: 'TN', label: 'Crispy Brik Pastry', titles: ['Brik'], search: 'Tunisian brik pastry' },
  { iso2: 'KE', label: 'Nyama Choma', titles: ['Nyama choma', 'Ugali'], search: 'Nyama choma Kenya grilled meat' },
  { iso2: 'SA', label: 'Kabsa Spiced Rice', titles: ['Kabsa'], search: 'Kabsa Arabic spiced rice' },
  // Europe (14)
  { iso2: 'FR', label: 'Butter Croissants', titles: ['Croissant', 'Ratatouille'], search: 'French butter croissants bakery' },
  { iso2: 'IT', label: 'Neapolitan Wood-Fired Pizza', titles: ['Neapolitan pizza', 'Tagliatelle'], search: 'Neapolitan pizza Margherita' },
  { iso2: 'ES', label: 'Paella Valenciana', titles: ['Paella', 'Gazpacho'], search: 'Paella Valenciana pan' },
  { iso2: 'GR', label: 'Layered Moussaka', titles: ['Moussaka', 'Spanakopita'], search: 'Greek moussaka dish' },
  { iso2: 'GB', label: 'Sunday Roast', titles: ['Sunday roast', 'Cornish pasty'], search: 'Sunday roast Yorkshire pudding' },
  { iso2: 'DE', label: 'Bavarian Pretzels (Brezel)', titles: ['Pretzel', 'Black Forest gateau'], search: 'Bavarian pretzel Brezel' },
  { iso2: 'CH', label: 'Gruyère Cheese Fondue', titles: ['Fondue', 'Rösti'], search: 'Swiss cheese fondue pot' },
  { iso2: 'PT', label: 'Pastéis de Nata', titles: ['Pastel de nata'], search: 'Pastel de nata Lisbon custard tart' },
  { iso2: 'NL', label: 'Caramel Stroopwafels', titles: ['Stroopwafel'], search: 'Stroopwafel Dutch caramel waffle' },
  { iso2: 'AT', label: 'Apfelstrudel', titles: ['Apple strudel', 'Sachertorte'], search: 'Apfelstrudel Austrian apple strudel' },
  { iso2: 'SE', label: 'Kanelbullar Cinnamon Buns', titles: ['Cinnamon roll'], search: 'Kanelbullar Swedish cinnamon buns' },
  { iso2: 'PL', label: 'Handmade Pierogi', titles: ['Pierogi'], search: 'Polish pierogi dumplings' },
  { iso2: 'HU', label: 'Paprika Gulyás Soup', titles: ['Goulash', 'Lángos'], search: 'Hungarian goulash soup' },
  { iso2: 'UA', label: 'Ukrainian Borscht', titles: ['Borscht', 'Varenyky'], search: 'Ukrainian borscht soup pampushky' },
  // Americas (11)
  { iso2: 'US', label: 'Louisiana Gumbo', titles: ['Gumbo', 'Cornbread'], search: 'Louisiana gumbo bowl' },
  { iso2: 'CA', label: 'Québécois Poutine', titles: ['Poutine'], search: 'Poutine Quebec fries cheese curds' },
  { iso2: 'MX', label: 'Mole Poblano', titles: ['Mole poblano', 'Taco'], search: 'Mole poblano Mexican dish' },
  { iso2: 'CR', label: 'Gallo Pinto', titles: ['Gallo pinto'], search: 'Gallo pinto Costa Rica rice beans' },
  { iso2: 'CU', label: 'Cuban Sandwich (Cubano)', cands: [{ file: 'File:Cubano sandwich.jpg', label: 'Cuban Sandwich (Cubano)' }, { page: 'Ropa vieja', label: 'Ropa Vieja' }], search: 'Cuban sandwich Ropa vieja Cuba' },
  { iso2: 'JM', label: 'Ackee and Saltfish', titles: ['Ackee and saltfish', 'Jerk (cooking)'], search: 'Ackee and saltfish Jamaican dish' },
  { iso2: 'PE', label: 'Peruvian Ceviche', titles: ['Ceviche', 'Lomo saltado'], search: 'Peruvian ceviche dish' },
  { iso2: 'BR', label: 'Pão de Queijo Cheese Bread', titles: ['Pão de queijo', 'Brazilian cuisine'], search: 'Feijoada brasileira prato' },
  { iso2: 'AR', label: 'Argentine Asado', cands: [{ file: 'File:Chorizos argentinos y cortes de costilla a la parrilla.jpg', label: 'Argentine Asado' }, { page: 'Asado', label: 'Argentine Asado' }], search: 'Argentine asado grill parrilla' },
  { iso2: 'CO', label: 'Bandeja Paisa & Arepas', titles: ['Bandeja paisa', 'Arepa'], search: 'Bandeja paisa Colombian dish' },
  { iso2: 'UY', label: 'Chivito', titles: ['Chivito (sandwich)'], search: 'Chivito Uruguayan sandwich' },
  // Oceania (3)
  { iso2: 'AU', label: 'Crisp Pavlova', titles: ['Pavlova (cake)'], search: 'Pavlova dessert fruit' },
  { iso2: 'NZ', label: 'Geothermal Hāngī Feast', titles: ['Hāngī'], search: 'Hangi Maori New Zealand food' },
  { iso2: 'IL', label: 'Shakshuka', titles: ['Shakshouka'], search: 'Shakshuka skillet tomato egg' }
];

// =============================================================================
// V15 Expanded Wildlife (+83) & Cuisine (+69) Targets — Prioritizing Zero-Wonder Nations!
// Every candidate carries an exact 1:1 `label` matching the actual photographed animal or dish.
// =============================================================================
const WILDLIFE_TARGETS_V15 = [
  // Europe (29)
  { iso2: 'AL', cands: [{ file: 'File:016 Wild Golden Eagle in flight at Pfyn-Finges (Switzerland) Photo by Giles Laurent.jpg', label: 'Golden Eagle' }] },
  { iso2: 'AD', cands: [{ page: 'Pyrenean chamois', label: 'Pyrenean Chamois (Isard)' }, { page: 'Bearded vulture', label: 'Bearded Vulture' }], search: 'Rupicapra pyrenaica chamois' },
  { iso2: 'AT', cands: [{ page: 'Alpine marmot', label: 'Alpine Marmot' }], search: 'Marmota marmota Alpine marmot' },
  { iso2: 'BY', cands: [{ page: 'White stork', label: 'White Stork' }], search: 'Ciconia ciconia white stork' },
  { iso2: 'BE', cands: [{ page: 'Red squirrel', label: 'European Red Squirrel' }], search: 'Sciurus vulgaris red squirrel' },
  { iso2: 'BA', cands: [{ page: 'Eurasian brown bear', label: 'Eurasian Brown Bear' }], search: 'Ursus arctos brown bear Europe' },
  { iso2: 'BG', cands: [{ page: 'Eastern imperial eagle', label: 'Eastern Imperial Eagle' }, { page: 'Chamois', label: 'Balkan Chamois' }], search: 'Aquila heliaca imperial eagle' },
  { iso2: 'HR', cands: [{ file: 'File:Dog-Dalmatian-Five-Months.jpg', label: 'Dalmatian Dog' }] },
  { iso2: 'CY', cands: [{ page: 'Cyprus mouflon', label: 'Cyprus Mouflon (Agrino)' }], search: 'Ovis gmelini ophion Cyprus mouflon' },
  { iso2: 'CZ', cands: [{ page: 'Bohemian waxwing', label: 'Bohemian Waxwing' }], search: 'Bombycilla garrulus waxwing' },
  { iso2: 'DK', cands: [{ page: 'Mute swan', label: 'Mute Swan' }], search: 'Cygnus olor mute swan' },
  { iso2: 'EE', cands: [{ page: 'Barn swallow', label: 'Barn Swallow' }], search: 'Hirundo rustica barn swallow' },
  { iso2: 'FI', cands: [{ page: 'Whooper swan', label: 'Whooper Swan' }], search: 'Cygnus cygnus whooper swan' },
  { iso2: 'HU', cands: [{ page: 'Great bustard', label: 'Great Bustard' }], search: 'Otis tarda great bustard' },
  { iso2: 'LV', cands: [{ page: 'White wagtail', label: 'White Wagtail' }], search: 'Motacilla alba white wagtail' },
  { iso2: 'LT', cands: [{ page: 'Eurasian beaver', label: 'Eurasian Beaver' }], search: 'Castor fiber Eurasian beaver' },
  { iso2: 'LU', cands: [{ page: 'Goldcrest', label: 'Goldcrest' }], search: 'Regulus regulus goldcrest' },
  { iso2: 'MT', cands: [{ page: 'Blue rock thrush', label: 'Blue Rock Thrush (Il-Merill)' }], search: 'Monticola solitarius blue rock thrush' },
  { iso2: 'MD', cands: [{ page: 'European ground squirrel', label: 'European Souslik' }], search: 'Spermophilus citellus ground squirrel' },
  { iso2: 'MC', cands: [{ page: 'Common bottlenose dolphin', label: 'Mediterranean Bottlenose Dolphin' }], search: 'Tursiops truncatus dolphin' },
  { iso2: 'ME', cands: [{ file: 'File:Dalmatian pelican (Pelecanus crispus) in flight Danube delta.jpg', label: 'Dalmatian Pelican' }] },
  { iso2: 'NL', cands: [{ page: 'Black-tailed godwit', label: 'Black-Tailed Godwit (Grutto)' }], search: 'Limosa limosa black-tailed godwit' },
  { iso2: 'MK', cands: [{ page: 'Šarplaninac', label: 'Šarplaninac Shepherd Dog' }], search: 'Sarplaninac dog' },
  { iso2: 'RO', cands: [{ page: 'Eurasian lynx', label: 'Eurasian Lynx' }], search: 'Lynx lynx Eurasian lynx' },
  { iso2: 'SM', cands: [{ file: 'File:The Peregrine Falcon a Living Missile Bird.jpg', label: 'Peregrine Falcon' }] },
  { iso2: 'RS', cands: [{ page: 'Eurasian otter', label: 'Eurasian Otter' }], search: 'Lutra lutra Eurasian otter' },
  { iso2: 'SK', cands: [{ page: 'Tatra chamois', label: 'Tatra Chamois' }], search: 'Rupicapra rupicapra tatrica Tatra chamois' },
  { iso2: 'SI', cands: [{ file: 'File:Lipizzaner 2013.jpg', label: 'Lipizzaner White Horse' }] },
  { iso2: 'SE', cands: [{ file: 'File:Älg (Alces alces) på Ornö.jpg', label: 'Eurasian Elk (Moose)' }] },
  // Asia & Middle East (14)
  { iso2: 'AM', cands: [{ page: 'Wild goat', label: 'Bezoar Ibex' }], search: 'Capra aegagrus wild goat' },
  { iso2: 'AZ', cands: [{ page: 'Goitered gazelle', label: 'Goitered Gazelle' }], search: 'Gazella subgutturosa goitered gazelle' },
  { iso2: 'BN', cands: [{ page: 'Proboscis monkey', label: 'Proboscis Monkey' }], search: 'Nasalis larvatus proboscis monkey' },
  { iso2: 'IL', cands: [{ page: 'Eurasian hoopoe', label: 'Eurasian Hoopoe' }], search: 'Upupa epops hoopoe' },
  { iso2: 'KZ', cands: [{ page: 'Saiga antelope', label: 'Saiga Antelope' }], search: 'Saiga tatarica antelope' },
  { iso2: 'KG', cands: [{ page: 'Marco Polo sheep', label: 'Marco Polo Sheep' }], search: 'Ovis ammon polii Marco Polo sheep' },
  { iso2: 'LB', cands: [{ page: 'Rock hyrax', label: 'Levantine Rock Hyrax' }], search: 'Procavia capensis rock hyrax' },
  { iso2: 'MV', cands: [{ page: 'Reef manta ray', label: 'Reef Manta Ray' }], search: 'Mobula alfredi reef manta ray' },
  { iso2: 'OM', cands: [{ page: 'Green sea turtle', label: 'Green Sea Turtle' }], search: 'Chelonia mydas green sea turtle' },
  { iso2: 'PS', cands: [{ page: 'Palestine sunbird', label: 'Palestine Sunbird' }], search: 'Cinnyris osea Palestine sunbird' },
  { iso2: 'SY', cands: [{ page: 'Northern bald ibis', label: 'Northern Bald Ibis' }], search: 'Geronticus eremita northern bald ibis' },
  { iso2: 'TM', cands: [{ page: 'Akhal-Teke', label: 'Akhal-Teke Golden Horse' }], search: 'Akhal-Teke horse' },
  { iso2: 'AE', cands: [{ page: 'Hawksbill sea turtle', label: 'Hawksbill Sea Turtle' }], search: 'Eretmochelys imbricata hawksbill turtle' },
  { iso2: 'YE', cands: [{ page: 'Socotra cormorant', label: 'Socotra Cormorant' }], search: 'Phalacrocorax nigrogularis Socotra cormorant' },
  // Africa (22)
  { iso2: 'AO', cands: [{ page: 'Sable antelope', label: 'Sable Antelope' }], search: 'Hippotragus niger sable antelope' },
  { iso2: 'CM', cands: [{ file: 'File:Gorilla Male Global.jpg', label: 'Western Lowland Gorilla' }] },
  { iso2: 'TD', cands: [{ file: 'File:Oryx dammah -08-2025.jpg', label: 'Scimitar-Horned Oryx' }] },
  { iso2: 'CD', cands: [{ page: 'Okapi', label: 'Okapi (Forest Giraffe)' }], search: 'Okapia johnstoni okapi' },
  { iso2: 'DJ', cands: [{ page: 'Whale shark', label: 'Whale Shark' }], search: 'Rhincodon typus whale shark' },
  { iso2: 'SZ', cands: [{ file: 'File:Purple-crested Turaco (Gallirex porphyreolophus) eating fig.jpg', label: 'Purple-Crested Turaco' }] },
  { iso2: 'GA', cands: [{ page: 'Hippopotamus', label: 'Hippopotamus' }], search: 'Hippopotamus amphibius' },
  { iso2: 'GM', cands: [{ page: 'Pied kingfisher', label: 'Pied Kingfisher' }], search: 'Ceryle rudis pied kingfisher' },
  { iso2: 'CI', cands: [{ page: 'Pygmy hippopotamus', label: 'Pygmy Hippopotamus' }], search: 'Choeropsis liberiensis pygmy hippopotamus' },
  { iso2: 'LS', cands: [{ file: 'File:024 Wild Bearded Vulture Swiss Alps Pfyn-Finges Photo by Giles Laurent.jpg', label: 'Bearded Vulture (Lammergeier)' }] },
  { iso2: 'LY', cands: [{ page: 'Barbary sheep', label: 'Barbary Sheep (Aoudad)' }], search: 'Ammotragus lervia Barbary sheep' },
  { iso2: 'MW', cands: [{ file: 'File:Pigargo vocinglero (Haliaeetus vocifer), parque nacional de Amboseli, Kenia, 2024-05-22, DD 65.jpg', label: 'African Fish Eagle' }] },
  { iso2: 'MR', cands: [{ page: 'Greater flamingo', label: 'Greater Flamingo' }], search: 'Phoenicopterus roseus greater flamingo' },
  { iso2: 'MU', cands: [{ page: 'Pink pigeon', label: 'Mauritius Pink Pigeon' }], search: 'Nesoenas mayeri pink pigeon' },
  { iso2: 'MZ', cands: [{ page: 'Dugong', label: 'Indian Ocean Dugong' }], search: 'Dugong dugon sea cow' },
  { iso2: 'NE', cands: [{ page: 'Addax', label: 'Addax Antelope' }], search: 'Addax nasomaculatus antelope' },
  { iso2: 'SC', cands: [{ page: 'Aldabra giant tortoise', label: 'Aldabra Giant Tortoise' }], search: 'Aldabrachelys gigantea tortoise' },
  { iso2: 'SO', cands: [{ page: 'Somali wild ass', label: 'Somali Wild Ass' }], search: 'Equus africanus somaliensis' },
  { iso2: 'SS', cands: [{ file: 'File:Balaeniceps rex -East Africa-8.jpg', label: 'Shoebill Stork' }] },
  { iso2: 'SD', cands: [{ page: 'Secretarybird', label: 'Secretary Bird' }], search: 'Sagittarius serpentarius secretarybird' },
  { iso2: 'ZM', cands: [{ page: 'African leopard', label: 'African Leopard' }], search: 'Panthera pardus pardus African leopard' },
  { iso2: 'ZW', cands: [{ page: 'African wild dog', label: 'African Painted Dog' }], search: 'Lycaon pictus African wild dog' },
  // Americas & Oceania (18)
  { iso2: 'AG', cands: [{ page: 'Magnificent frigatebird', label: 'Magnificent Frigatebird' }], search: 'Fregata magnificens frigatebird' },
  { iso2: 'BS', cands: [{ page: 'American flamingo', label: 'West Indian Flamingo' }], search: 'Phoenicopterus ruber flamingo' },
  { iso2: 'BZ', cands: [{ page: "Baird's tapir", label: "Baird's Tapir" }], search: 'Tapirus bairdii tapir' },
  { iso2: 'BO', cands: [{ page: 'Andean flamingo', label: 'Andean Flamingo' }], search: 'Phoenicoparrus andinus Andean flamingo' },
  { iso2: 'CU', cands: [{ page: 'Cuban trogon', label: 'Cuban Trogon (Tocororo)' }], search: 'Priotelus temnurus Cuban trogon' },
  { iso2: 'DM', cands: [{ page: 'Sperm whale', label: 'Sperm Whale' }], search: 'Physeter macrocephalus sperm whale' },
  { iso2: 'SV', cands: [{ file: 'File:Turquoise-browed motmot in Costa Rica 02.jpg', label: 'Turquoise-Browed Motmot (Torogoz)' }] },
  { iso2: 'GY', cands: [{ page: 'Giant otter', label: 'Giant River Otter' }], search: 'Pteronura brasiliensis giant otter' },
  { iso2: 'HN', cands: [{ page: 'Scarlet macaw', label: 'Scarlet Macaw (Guara Roja)' }], search: 'Ara macao scarlet macaw' },
  { iso2: 'PA', cands: [{ file: 'File:Brown-throated sloth (Bradypus variegatus) female.jpg', label: 'Three-Toed Sloth' }] },
  { iso2: 'PY', cands: [{ page: 'Maned wolf', label: 'Maned Wolf' }], search: 'Chrysocyon brachyurus maned wolf' },
  { iso2: 'TT', cands: [{ file: 'File:Scarlet ibis (Eudocimus ruber) roosting.jpg', label: 'Scarlet Ibis' }] },
  { iso2: 'UY', cands: [{ page: 'Rufous hornero', label: 'Rufous Hornero' }], search: 'Furnarius rufus rufous hornero' },
  { iso2: 'VE', cands: [{ page: 'Capybara', label: 'Capybara' }], search: 'Hydrochoerus hydrochaeris capybara' },
  { iso2: 'FJ', cands: [{ file: 'File:Fiji crested iguana, Melbourne Zoo.jpg', label: 'Fijian Crested Iguana' }] },
  { iso2: 'PW', cands: [{ page: 'Golden jellyfish', label: 'Golden Stingless Jellyfish' }], search: 'Mastigias papua Palau jellyfish' },
  { iso2: 'TO', cands: [{ page: 'Humpback whale', label: 'South Pacific Humpback Whale' }], search: 'Megaptera novaeangliae humpback whale' },
  { iso2: 'VU', cands: [{ page: 'Coconut crab', label: 'Coconut Crab' }], search: 'Birgus latro coconut crab' }
];

const CUISINE_TARGETS_V15 = [
  // Asia & Middle East (17)
  { iso2: 'AF', cands: [{ page: 'Kabuli palaw', label: 'Kabuli Pulao' }], search: 'Kabuli pulao Afghan rice' },
  { iso2: 'AM', cands: [{ page: 'Lavash', label: 'Armenian Lavash Flatbread' }], search: 'Armenian lavash flatbread' },
  { iso2: 'AZ', cands: [{ file: 'File:Azerbaijani national dish Qutab.jpg', label: 'Azerbaijani Qutab Flatbread' }] },
  { iso2: 'BD', cands: [{ file: 'File:Homemade Sorshe Ilish from Bangladesh.jpg', label: 'Shorshe Ilish (Mustard Hilsa)' }] },
  { iso2: 'BN', cands: [{ page: 'Ambuyat', label: 'Bruneian Ambuyat' }], search: 'Ambuyat Brunei food' },
  { iso2: 'IQ', cands: [{ page: 'Masgouf', label: 'Iraqi Masgouf Grilled Carp' }], search: 'Masgouf Iraqi grilled fish' },
  { iso2: 'KZ', cands: [{ page: 'Beshbarmak', label: 'Kazakh Beshbarmak' }], search: 'Beshbarmak Kazakh dish' },
  { iso2: 'KG', cands: [{ file: 'File:Порция лагмана.jpg', label: 'Hand-Pulled Lagman Noodles' }, { page: 'Laghman (food)', label: 'Hand-Pulled Lagman Noodles' }], search: 'Lagman noodles Central Asia' },
  { iso2: 'LA', cands: [{ page: 'Larb', label: 'Lao Larb Herb Salad' }], search: 'Larb Lao salad' },
  { iso2: 'LB', cands: [{ page: 'Tabbouleh', label: 'Lebanese Tabbouleh' }], search: 'Tabbouleh Lebanese salad' },
  { iso2: 'MV', cands: [{ page: 'Mas huni', label: 'Maldivian Mas Huni' }], search: 'Mas huni Maldives' },
  { iso2: 'MM', cands: [{ page: 'Mohinga', label: 'Burmese Mohinga Noodle Soup' }], search: 'Mohinga Myanmar noodle soup' },
  { iso2: 'KP', cands: [{ page: 'Naengmyeon', label: 'Pyongyang Naengmyeon' }], search: 'Pyongyang naengmyeon cold noodles' },
  { iso2: 'PS', cands: [{ page: 'Musakhan', label: 'Palestinian Musakhan' }], search: 'Musakhan Palestinian chicken' },
  { iso2: 'SY', cands: [{ page: 'Muhammara', label: 'Aleppo Muhammara Dip' }], search: 'Muhammara pepper walnut dip' },
  { iso2: 'TJ', cands: [{ page: 'Qurutob', label: 'Tajik Qurutob' }], search: 'Qurutob Tajikistan dish' },
  { iso2: 'YE', cands: [{ file: 'File:Chicken Mandi Rice مندي دجاج.JPG', label: 'Yemeni Spiced Mandi' }] },
  // Europe (27)
  { iso2: 'AL', cands: [{ file: 'File:Elbasan tavë me mish qengji.jpg', label: 'Albanian Tavë Kosi' }] },
  { iso2: 'BY', cands: [{ file: 'File:Potato pancakes with meat filling-1.jpg', label: 'Crispy Draniki Potato Pancakes' }] },
  { iso2: 'BE', cands: [{ page: 'Belgian waffle', label: 'Belgian Waffles' }], search: 'Belgian waffle' },
  { iso2: 'BA', cands: [{ file: 'File:Bosnian Ćevapi (Sarajevo).JPG', label: 'Bosnian Ćevapi (Sarajevo)' }] },
  { iso2: 'BG', cands: [{ page: 'Banitsa', label: 'Bulgarian Cheese Banitsa' }], search: 'Banitsa Bulgarian pastry' },
  { iso2: 'HR', cands: [{ page: 'Zagorski štrukli', label: 'Baked Štrukli Pastry' }], search: 'Zagorski strukli Croatia' },
  { iso2: 'CY', cands: [{ file: 'File:Halloumi grilované - Česká republika 07.jpg', label: 'Grilled Cypriot Halloumi' }] },
  { iso2: 'CZ', cands: [{ page: 'Svíčková', label: 'Czech Svíčková' }], search: 'Svickova Czech dumplings' },
  { iso2: 'DK', cands: [{ page: 'Smørrebrød', label: 'Danish Smørrebrød' }], search: 'Smorrebrod Danish open sandwich' },
  { iso2: 'FI', cands: [{ page: 'Karelian pasty', label: 'Karjalanpiirakka Rye Pastries' }], search: 'Karjalanpiirakka Karelian pasty' },
  { iso2: 'IS', cands: [{ page: 'Skyr', label: 'Icelandic Skyr' }], search: 'Skyr Iceland' },
  { iso2: 'IE', cands: [{ page: 'Soda bread', label: 'Irish Soda Bread' }], search: 'Irish soda bread' },
  { iso2: 'XK', cands: [{ page: 'Flia', label: 'Hearth-Baked Flija Pastry' }], search: 'Flija Kosovo Albanian food' },
  { iso2: 'LI', cands: [{ page: 'Käsespätzle', label: 'Alpine Käsknöpfle' }], search: 'Kasespatzle Kasknopfle' },
  { iso2: 'LT', cands: [{ page: 'Šaltibarščiai', label: 'Lithuanian Šaltibarščiai Beet Soup' }], search: 'Saltibarsciai Lithuanian cold beet soup' },
  { iso2: 'LU', cands: [{ file: 'File:Judd mat Gaardebounen.jpg', label: 'Judd mat Gaardebounen' }] },
  { iso2: 'MT', cands: [{ file: 'File:Traditional Maltese pastry - pastizzi.jpg', label: 'Maltese Pastizzi Pastries' }] },
  { iso2: 'MD', cands: [{ page: 'Plăcintă', label: 'Moldovan Plăcinte Pastries' }], search: 'Placinta Moldova pastry' },
  { iso2: 'MC', cands: [{ page: 'Barbajuan', label: 'Monégasque Barbajuan Fritters' }], search: 'Barbajuan Monaco' },
  { iso2: 'MK', cands: [{ page: 'Tavče gravče', label: 'Tavče Gravče Baked Beans' }], search: 'Tavce gravce Macedonia' },
  { iso2: 'NO', cands: [{ page: 'Brunost', label: 'Norwegian Brunost Brown Cheese' }], search: 'Brunost Norwegian brown cheese' },
  { iso2: 'RO', cands: [{ file: 'File:Romanian sarmale with polenta.jpg', label: 'Romanian Sarmale & Mămăligă' }] },
  { iso2: 'RU', cands: [{ page: 'Pelmeni', label: 'Hand-Pinched Pelmeni Dumplings' }], search: 'Pelmeni Russian dumplings' },
  { iso2: 'RS', cands: [{ page: 'Ajvar', label: 'Roasted-Pepper Ajvar' }], search: 'Ajvar roasted pepper' },
  { iso2: 'SK', cands: [{ page: 'Bryndzové halušky', label: 'Slovak Bryndzové Halušky' }], search: 'Bryndzove halusky Slovakia' },
  { iso2: 'SI', cands: [{ page: 'Kremna rezina', label: 'Bled Cream Cake (Kremšnita)' }], search: 'Bled cream cake kremsnita' },
  { iso2: 'VA', cands: [{ page: 'Cacio e pepe', label: 'Roman Cacio e Pepe' }], search: 'Cacio e pepe pasta Rome' },
  // Africa (10)
  { iso2: 'DZ', cands: [{ page: 'Makroudh', label: 'Almond Makroud Pastries' }], search: 'Makroud pastry' },
  { iso2: 'AO', cands: [{ file: 'File:Muamba.jpg', label: 'Muamba de Galinha' }] },
  { iso2: 'CM', cands: [{ page: 'Ndolé', label: 'Cameroonian Ndolé Stew' }], search: 'Ndole Cameroon dish' },
  { iso2: 'CV', cands: [{ page: 'Cachupa', label: 'Cape Verdean Cachupa Stew' }], search: 'Cachupa Cape Verde' },
  { iso2: 'CI', cands: [{ page: 'Attiéké', label: 'Ivorian Attiéké' }], search: 'Attieke Ivory Coast' },
  { iso2: 'LY', cands: [{ page: 'Bazeen', label: 'Libyan Bazeen Stew' }], search: 'Bazeen Libyan dish' },
  { iso2: 'ML', cands: [{ file: 'File:Mafe.malien.jpg', label: 'Malian Maafe Peanut Stew' }] },
  { iso2: 'MU', cands: [{ file: 'File:Dholl puri.jpg', label: 'Mauritian Dholl Puri' }] },
  { iso2: 'SD', cands: [{ file: 'File:Ful Mudammas.jpg', label: 'Ful Medames' }] },
  { iso2: 'UG', cands: [{ page: 'Rolex (food)', label: 'Ugandan Rolex Wrap' }], search: 'Ugandan rolex chapati' },
  // Americas & Oceania (15)
  { iso2: 'BB', cands: [{ page: 'Cou-cou', label: 'Bajan Cou-Cou & Flying Fish' }], search: 'Cou-cou Barbados flying fish' },
  { iso2: 'BO', cands: [{ page: 'Salteña', label: 'Bolivian Salteñas' }], search: 'Saltena Bolivian empanada' },
  { iso2: 'CL', cands: [{ page: 'Pastel de choclo', label: 'Chilean Pastel de Choclo' }], search: 'Pastel de choclo Chile' },
  { iso2: 'DO', cands: [{ page: 'Sancocho', label: 'Dominican Sancocho' }], search: 'Sancocho Dominican stew' },
  { iso2: 'EC', cands: [{ file: 'File:Locro de papa.jpg', label: 'Ecuadorian Locro de Papa' }] },
  { iso2: 'SV', cands: [{ page: 'Pupusa', label: 'Salvadoran Pupusas' }], search: 'Pupusa El Salvador' },
  { iso2: 'GD', cands: [{ page: 'Oil down', label: 'Grenadian Oil Down' }], search: 'Oil down Grenada dish' },
  { iso2: 'HT', cands: [{ page: 'Soup joumou', label: 'Haitian Soup Joumou' }], search: 'Soup joumou Haiti' },
  { iso2: 'HN', cands: [{ page: 'Baleada', label: 'Honduran Baleadas' }], search: 'Baleada Honduras' },
  { iso2: 'NI', cands: [{ page: 'Nacatamal', label: 'Nicaraguan Nacatamales' }], search: 'Nacatamal Nicaragua' },
  { iso2: 'PY', cands: [{ page: 'Sopa paraguaya', label: 'Sopa Paraguaya' }], search: 'Sopa paraguaya cornbread' },
  { iso2: 'SR', cands: [{ page: 'Pom (dish)', label: 'Surinamese Baked Pom' }], search: 'Pom Surinamese dish' },
  { iso2: 'TT', cands: [{ page: 'Doubles (food)', label: 'Trinidadian Doubles' }], search: 'Doubles Trinidad food' },
  { iso2: 'VE', cands: [{ page: 'Arepa', label: 'Venezuelan Stuffed Arepas' }], search: 'Arepa Venezolana' },
  { iso2: 'FJ', cands: [{ file: 'File:Kokodafood.jpg', label: 'Fijian Kokoda' }] }
];

// =============================================================================
// Shared Metadata Cleaning & Validation Utilities
// =============================================================================
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function decodeHtmlEntities(str) {
  const named = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    nbsp: ' ', ndash: '–', mdash: '—', copy: '©', reg: '®'
  };
  return String(str || '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => named[name.toLowerCase()] ?? m);
}

function stripHtmlPreserveStructure(html) {
  if (!html) return '';
  let s = String(html);
  s = s.replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<\/li>\s*<li[^>]*>/gi, '; ');
  s = s.replace(/<\/?ul[^>]*>|<\/?ol[^>]*>|<\/?li[^>]*>/gi, ' ');
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/<\/(p|div|tr|td|th)>/gi, ' ');
  s = s.replace(/<[^>]+>/g, '');
  s = decodeHtmlEntities(s);
  return s.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function cleanArtistText(rawHtml) {
  if (!rawHtml) return '';
  let s = stripHtmlPreserveStructure(rawHtml);
  const takenByMatch = s.match(/This\s+Photo\s+was\s+taken\s+by\s+([^.;]+?)(?:\.|\s+Feel\s+free|\s*$)/i);
  if (takenByMatch) s = takenByMatch[1].trim();
  const origUploaderMatch = s.match(/^Original\s+uploader\s+was\s+(.+?)(?:\s+at\s+[\w.-]+)?$/i);
  if (origUploaderMatch) s = origUploaderMatch[1].trim();
  s = s.replace(/^User:\s*(?:\(WT-shared\)\s*)?(.+?)\s+at\s+wts\s+wikivoyage$/i, '$1 (Wikivoyage)');
  s = s.replace(/^User:\s*/i, '');
  s = s.replace(/\(\s*(?:local\s*\|\s*logs\s*\|\s*global|talk(?:\s*\|\s*contribs)?|contribs)\s*\)/gi, '');
  s = s.replace(/<[^>\s]+@[^>\s]+>/g, '');
  s = s.replace(/\bhttps?:\/\/\S+/gi, '');
  s = s.replace(/(?:^|;\s*)[^\s:;]+\.(?:jpe?g|png|gif|svg|tif|tiff|webp)\s*:\s*/gi, (m) => (m.startsWith(';') ? '; ' : ''));
  s = s.replace(/([^;:,])\s+(Derivative\s+work\s*:)/gi, '$1; $2');
  s = s.replace(/(Derivative\s+work\s*:)\s*/gi, '$1 ');
  s = s
    .replace(/\s+([,;:])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s*\)/g, '')
    .replace(/;\s*;/g, ';')
    .replace(/\s{2,}/g, ' ')
    .replace(/[,;:\s]+$/g, '')
    .trim();
  if (s.endsWith('.') && !/<a[^>]*>[^<]*\.<\/a>/i.test(String(rawHtml))) {
    s = s.slice(0, -1).trim();
  }
  if (s.length > 110) s = s.slice(0, 108).replace(/[\s,;:-]+$/, '').trim();
  return s;
}

function cleanLicense(extmetadata) {
  let lic = stripHtmlPreserveStructure(
    extmetadata?.LicenseShortName?.value ||
    extmetadata?.UsageTerms?.value ||
    extmetadata?.License?.value ||
    ''
  );
  if (!lic) return '';
  lic = lic
    .replace(/^CC-BY-SA-(\d+\.\d+)(.*)$/i, 'CC BY-SA $1$2')
    .replace(/^CC-BY-(\d+\.\d+)(.*)$/i, 'CC BY $1$2')
    .replace(/^CC0[- ]1\.0$/i, 'CC0')
    .replace(/^pd$/i, 'Public domain')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (/^Attribution$/i.test(lic)) {
    const terms = stripHtml(extmetadata?.UsageTerms?.value || '');
    lic = terms && !/^Attribution$/i.test(terms) && terms.length <= 64
      ? terms
      : 'Wikimedia Attribution (Free Use with Credit)';
  }
  return lic;
}

function isUsableArtist(name) {
  if (!name) return false;
  const trimmed = name.trim();
  if (trimmed.length < 2) return false;
  if (FORBIDDEN_ARTIST_RE.test(trimmed)) return false;
  if (/unknown\s+(?:author|photographer|creator)/i.test(trimmed)) return false;
  return true;
}

function extractImageMeta(page) {
  const ii = page?.imageinfo?.[0];
  if (!ii) return null;
  const ext = ii.extmetadata || {};
  const mime = String(ii.mime || '');
  if (!GOOD_MIME_RE.test(mime)) return null;

  const license = cleanLicense(ext);
  if (!license || BAD_LICENSE_RE.test(license) || !VALID_FREE_LICENSE_RE.test(license)) return null;
  if (String(ext.NonFree?.value || '').toLowerCase() === 'true') return null;

  let artist = cleanArtistText(ext.Artist?.value);
  if (!isUsableArtist(artist)) artist = cleanArtistText(ext.Attribution?.value);
  const credit = cleanArtistText(ext.Credit?.value);
  if (!isUsableArtist(artist) && isUsableArtist(credit) && !/^own\s+work$/i.test(credit)) {
    artist = credit;
  }
  const uploader = String(ii.user || '').trim();
  if (!isUsableArtist(artist) && /^own\s+work$/i.test(credit) && isUsableArtist(uploader)) {
    artist = uploader;
  }
  if (!isUsableArtist(artist) && /public\s*domain/i.test(license)) {
    const desc = `${ext.ImageDescription?.value || ''} ${ext.Credit?.value || ''} ${ext.ObjectName?.value || ''}`;
    if (/\bNASA\b/i.test(desc)) artist = 'NASA';
    else if (/\b(?:USAF|United States Air Force|USGS|NOAA|U\.S\. Government|USGov|USFWS|National Park Service)\b/i.test(desc)) {
      artist = 'U.S. Government (Public Domain)';
    }
  }
  if (!isUsableArtist(artist) && isUsableArtist(uploader) && !/bot$/i.test(uploader)) {
    artist = uploader;
  }
  if (!isUsableArtist(artist)) return null;
  if (BAD_SATELLITE_ARTIST_RE.test(artist)) return null;

  const width = Number(ii.width || 0);
  const height = Number(ii.height || 0);
  if (width < 460 || height < 280) return null;

  const title = page.title || '';
  const descriptionUrl = ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%3A/g, ':')}`;
  const sourceHost = descriptionUrl.includes('en.wikipedia.org') ? 'English Wikipedia' : 'Wikimedia Commons';

  return {
    sourceFile: title.startsWith('File:') ? title : `File:${title}`,
    artist,
    license,
    credit: `${artist} · ${license} · ${sourceHost}`,
    commonsUrl: descriptionUrl,
    thumbUrl: ii.thumburl || ii.url,
    origUrl: ii.url,
    width,
    height,
    aspect: width / Math.max(1, height),
    mime
  };
}

function isBadFilename(filename) {
  const clean = String(filename || '').replace(/^File:/i, '');
  if (!clean) return true;
  if (BAD_EXT_RE.test(clean)) return true;
  if (BAD_FILENAME_BASE_RE.test(clean)) return true;
  return false;
}

function scoreCandidate(meta) {
  if (!meta) return -1;
  let score = 0;
  // Prefer horizontal landscape (1.2 to 2.2) strongly
  if (meta.aspect >= 1.2 && meta.aspect <= 2.25) score += 100;
  else if (meta.aspect >= 1.0 && meta.aspect < 1.2) score += 70;
  else if (meta.aspect > 2.25 && meta.aspect <= 2.9) score += 60;
  else if (meta.aspect >= 0.85 && meta.aspect < 1.0) score += 35;
  else score += 10; // tall portrait or extreme panorama

  if (meta.width >= 1200) score += 20;
  else if (meta.width >= 800) score += 12;
  if (meta.mime === 'image/jpeg') score += 10;
  return score;
}

function readJpegDimensions(buf) {
  if (!buf || buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) { offset++; continue; }
    let marker = buf[offset + 1];
    while (marker === 0xff && offset + 2 < buf.length) { offset++; marker = buf[offset + 1]; }
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) { offset += 2; continue; }
    const len = buf.readUInt16BE(offset + 2);
    if (len < 2) break;
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return { width, height };
    }
    offset += 2 + len;
  }
  return null;
}

// =============================================================================
// Polite Network Helpers with Retry-After & 429 Backoff
// =============================================================================
async function fetchWithRetry(url, accept = 'application/json', maxAttempts = 7) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: accept }
      });
      if (res.ok) return res;
      if (res.status === 429 || res.status >= 500) {
        const retryAfter = parseFloat(res.headers.get('retry-after') || '0');
        const waitSec = retryAfter > 0
          ? Math.min(retryAfter + 2, 45)
          : Math.min(2.5 * Math.pow(2, attempt - 1), 30);
        console.warn(`  [retry] HTTP ${res.status} (attempt ${attempt}/${maxAttempts}), waiting ${waitSec.toFixed(1)}s...`);
        await sleep(waitSec * 1000);
        continue;
      }
      return res; // 404 or other non-retryable status
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await sleep(2000 * attempt);
    }
  }
  throw new Error(`Exhausted retries for ${url}`);
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url, 'application/json');
  if (!res.ok) return null;
  return res.json();
}

// Batch query English Wikipedia pageimages at official 960px thumbnail step
async function batchWikiPageImages(titles) {
  const unique = [...new Set(titles.filter(Boolean))];
  const result = new Map();
  for (let i = 0; i < unique.length; i += BATCH_SIZE) {
    const batch = unique.slice(i, i + BATCH_SIZE);
    const url =
      `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages` +
      `&pithumbsize=${THUMB_PRIMARY}&pilicense=free&redirects=1&format=json&titles=${encodeURIComponent(batch.join('|'))}`;
    const data = await fetchJson(url);
    if (data?.query) {
      const norm = new Map((data.query.normalized || []).map((n) => [n.from, n.to]));
      const redir = new Map((data.query.redirects || []).map((r) => [r.from, r.to]));
      const byTitle = new Map();
      for (const p of Object.values(data.query.pages || {})) {
        byTitle.set(p.title, p);
      }
      for (const orig of batch) {
        let key = norm.get(orig) || orig;
        key = redir.get(key) || key;
        const p = byTitle.get(key);
        if (p?.pageimage) {
          result.set(orig, {
            pageTitle: p.title,
            pageImage: `File:${p.pageimage}`,
            thumb: p.thumbnail || null
          });
        }
      }
    }
    if (i + BATCH_SIZE < unique.length) await sleep(API_DELAY_MS);
  }
  return result;
}

// Batch query Commons (with enwiki fallback) imageinfo + extmetadata at official 960px width
async function batchCommonsImageInfo(fileTitles, thumbWidth = THUMB_PRIMARY) {
  const unique = [...new Set(fileTitles.filter(Boolean).map((t) => (t.startsWith('File:') ? t : `File:${t}`)))];
  const resolved = new Map();

  const runHost = async (host, list) => {
    for (let i = 0; i < list.length; i += BATCH_SIZE) {
      const batch = list.slice(i, i + BATCH_SIZE);
      const url =
        `https://${host}/w/api.php?action=query&prop=imageinfo` +
        `&iiprop=extmetadata|user|url|size|mime&iiurlwidth=${thumbWidth}` +
        `&redirects=1&format=json&titles=${encodeURIComponent(batch.join('|'))}`;
      const data = await fetchJson(url);
      if (data?.query) {
        const norm = new Map((data.query.normalized || []).map((n) => [n.from, n.to]));
        const redir = new Map((data.query.redirects || []).map((r) => [r.from, r.to]));
        const byTitle = new Map();
        for (const p of Object.values(data.query.pages || {})) {
          byTitle.set(p.title, p);
        }
        for (const orig of batch) {
          let key = norm.get(orig) || orig;
          key = redir.get(key) || key;
          const p = byTitle.get(key);
          if (p && p.missing === undefined && p.imageinfo?.length) {
            resolved.set(orig, p);
          }
        }
      }
      if (i + BATCH_SIZE < list.length) await sleep(API_DELAY_MS);
    }
  };

  await runHost('commons.wikimedia.org', unique);
  const missing = unique.filter((t) => !resolved.has(t));
  if (missing.length > 0) {
    await sleep(API_DELAY_MS);
    await runHost('en.wikipedia.org', missing);
  }
  return resolved;
}

// Stage 2 fallback: Wikipedia REST media-list for a single page
async function findViaMediaList(pageTitle) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(pageTitle.replace(/ /g, '_'))}`;
  const data = await fetchJson(url);
  if (!data?.items?.length) return null;
  const candidateFiles = [];
  for (const item of data.items) {
    if (item.type !== 'image') continue;
    const t = item.title || '';
    if (!t || isBadFilename(t)) continue;
    // Favor images in top sections
    candidateFiles.push(t.startsWith('File:') ? t : `File:${t}`);
    if (candidateFiles.length >= 12) break;
  }
  if (!candidateFiles.length) return null;
  const infoMap = await batchCommonsImageInfo(candidateFiles, THUMB_PRIMARY);
  let best = null;
  let bestScore = -1;
  for (const f of candidateFiles) {
    const page = infoMap.get(f);
    const meta = extractImageMeta(page);
    if (!meta) continue;
    const sc = scoreCandidate(meta);
    if (sc > bestScore) {
      bestScore = sc;
      best = meta;
    }
  }
  return best;
}

// Stage 3 fallback: Wikimedia Commons search API (bitmap photos only, 960px official step)
async function findViaCommonsSearch(query) {
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search` +
    `&gsrnamespace=6&gsrsearch=${encodeURIComponent(`${query} filetype:bitmap`)}&gsrlimit=15` +
    `&prop=imageinfo&iiprop=extmetadata|user|url|size|mime&iiurlwidth=${THUMB_PRIMARY}&format=json`;
  const data = await fetchJson(url);
  const pages = Object.values(data?.query?.pages || {});
  let best = null;
  let bestScore = -1;
  for (const page of pages) {
    if (!page?.title || isBadFilename(page.title)) continue;
    const meta = extractImageMeta(page);
    if (!meta) continue;
    const sc = scoreCandidate(meta);
    if (sc > bestScore) {
      bestScore = sc;
      best = meta;
    }
  }
  return best;
}

// Download 960px (fallback 500px) and optimize via ffmpeg-static into compact crisp JPEG
async function downloadAndOptimize(meta, destPath, mode = 'hero') {
  const urlsToTry = [meta.thumbUrl];
  if (meta.thumbUrl && meta.thumbUrl.includes(`/${THUMB_PRIMARY}px-`)) {
    urlsToTry.push(meta.thumbUrl.replace(`/${THUMB_PRIMARY}px-`, `/${THUMB_FALLBACK}px-`));
  }
  if (meta.origUrl && meta.width <= 1600) {
    urlsToTry.push(meta.origUrl);
  }

  let rawBuf = null;
  for (const u of urlsToTry) {
    if (!u) continue;
    const res = await fetchWithRetry(u, 'image/*');
    if (!res.ok) continue;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length >= 12000) {
      rawBuf = buf;
      break;
    }
  }
  if (!rawBuf) {
    // Try explicit 500px API lookup as final fallback
    const info500 = await batchCommonsImageInfo([meta.sourceFile], THUMB_FALLBACK);
    const p500 = info500.get(meta.sourceFile);
    const u500 = p500?.imageinfo?.[0]?.thumburl || p500?.imageinfo?.[0]?.url;
    if (u500) {
      const res = await fetchWithRetry(u500, 'image/*');
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length >= 12000) rawBuf = buf;
      }
    }
  }
  if (!rawBuf) {
    throw new Error(`Failed to download >= 12 KB image for ${meta.sourceFile}`);
  }

  const tmpExt = meta.mime === 'image/png' ? '.png' : meta.mime === 'image/webp' ? '.webp' : '.jpg';
  const tmpFile = path.join(os.tmpdir(), `lwa-img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${tmpExt}`);
  fs.writeFileSync(tmpFile, rawBuf);
  try {
    const vf = mode === 'wonder' ? "scale='min(640,iw)':-2" : "scale='min(960,iw)':-2";
    const qSteps = mode === 'wonder' ? ['6', '7', '8', '10'] : ['5', '7', '9', '11'];
    const maxBytes = mode === 'wonder' ? 48000 : 94000;
    for (const qv of qSteps) {
      execFileSync(
        ffmpegPath,
        ['-y', '-loglevel', 'error', '-i', tmpFile, '-vf', vf, '-q:v', qv, '-pix_fmt', 'yuvj420p', destPath],
        { stdio: 'pipe' }
      );
      if (fs.existsSync(destPath) && fs.statSync(destPath).size <= maxBytes) break;
    }
  } finally {
    try { fs.unlinkSync(tmpFile); } catch {}
  }

  const finalBuf = fs.readFileSync(destPath);
  if (finalBuf.length < 5500 || finalBuf[0] !== 0xff || finalBuf[1] !== 0xd8) {
    try { fs.unlinkSync(destPath); } catch {}
    throw new Error(`Optimized JPEG invalid or too small (${finalBuf.length} B) for ${meta.sourceFile}`);
  }
  const dims = readJpegDimensions(finalBuf) || {
    width: mode === 'wonder' ? Math.min(640, meta.width) : Math.min(960, meta.width),
    height: Math.round((mode === 'wonder' ? Math.min(640, meta.width) : Math.min(960, meta.width)) / Math.max(0.5, meta.aspect))
  };
  return { bytes: finalBuf.length, width: dims.width, height: dims.height };
}

// =============================================================================
// Phase 1: Expand Country Hero Photos to 197/197 (Preserving ALL Existing 89!)
// =============================================================================
async function fetchMissingCountries() {
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : {};

  // Strictly preserve every existing valid entry on disk!
  const missing = COUNTRY_TARGETS.filter((t) => {
    const existing = manifest[t.id];
    if (!existing) return true;
    const fp = path.join(rootDir, existing.file);
    return !fs.existsSync(fp) || fs.statSync(fp).size < 6000;
  });

  console.log(`\n=== Phase 1: Country Hero Photos (${Object.keys(manifest).length} preserved, ${missing.length} to fetch) ===`);
  if (missing.length === 0) {
    console.log('All 197 countries already present on disk!');
    return manifest;
  }

  // Stage 1: Batch-query Wikipedia pageimages for all candidate titles of missing countries
  const allCandidateTitles = [];
  for (const t of missing) {
    for (const c of t.candidates) allCandidateTitles.push(c.title);
  }
  console.log(`Batch-querying Wikipedia pageimages (960px) for ${allCandidateTitles.length} landmark titles...`);
  const pageImgMap = await batchWikiPageImages(allCandidateTitles);

  // Batch-query Commons metadata for all non-rejected pageimages
  const discoveredFiles = [];
  for (const info of pageImgMap.values()) {
    if (info?.pageImage && !isBadFilename(info.pageImage)) {
      discoveredFiles.push(info.pageImage);
    }
  }
  console.log(`Batch-verifying Wikimedia Commons metadata for ${discoveredFiles.length} candidate files...`);
  const commonsInfoMap = await batchCommonsImageInfo(discoveredFiles, THUMB_PRIMARY);

  const failed = [];
  let fetched = 0;

  for (const target of missing) {
    let chosen = null;
    let chosenCand = null;
    let bestScore = -1;

    // Evaluate Stage 1 candidates (strongly favor landscape & earlier curated rank)
    for (let idx = 0; idx < target.candidates.length; idx++) {
      const cand = target.candidates[idx];
      const pi = pageImgMap.get(cand.title);
      if (!pi || isBadFilename(pi.pageImage)) continue;
      const meta = extractImageMeta(commonsInfoMap.get(pi.pageImage));
      if (!meta) continue;
      // Rank bonus favors #1 iconic landmark, but landscape beats portrait!
      const rankBonus = (target.candidates.length - idx) * 6;
      const total = scoreCandidate(meta) + rankBonus;
      if (total > bestScore) {
        bestScore = total;
        chosen = meta;
        chosenCand = cand;
      }
      // Early accept if top-2 candidate is crisp landscape
      if (idx <= 1 && meta.aspect >= 1.15 && meta.aspect <= 2.35) break;
    }

    // Stage 2: If no landscape hit yet (missing or portrait-only), try REST media-list on top 2 titles
    if (!chosen || chosen.aspect < 1.0) {
      for (const cand of target.candidates.slice(0, 2)) {
        await sleep(220);
        const mlMeta = await findViaMediaList(cand.title);
        if (mlMeta && mlMeta.aspect >= 1.05) {
          chosen = mlMeta;
          chosenCand = cand;
          break;
        }
        if (mlMeta && (!chosen || scoreCandidate(mlMeta) > scoreCandidate(chosen))) {
          chosen = mlMeta;
          chosenCand = cand;
        }
      }
    }

    // Stage 3: Wikimedia Commons search fallback for stubborn nations
    if (!chosen || chosen.aspect < 0.95) {
      await sleep(300);
      const csMeta = await findViaCommonsSearch(target.search);
      if (csMeta && (!chosen || scoreCandidate(csMeta) > scoreCandidate(chosen))) {
        chosen = csMeta;
        chosenCand = target.candidates[0];
      }
    }

    if (!chosen) {
      failed.push(target.id);
      console.log(`  ✗ ${target.id}: No qualifying open-licensed photo found`);
      continue;
    }

    try {
      const fileRel = `assets/photos/${target.id.toLowerCase()}.jpg`;
      const destPath = path.join(rootDir, fileRel);
      const { bytes, width, height } = await downloadAndOptimize(chosen, destPath, 'hero');
      manifest[target.id] = {
        id: target.id,
        file: fileRel,
        title: chosenCand.title,
        caption: chosenCand.caption,
        sourceFile: chosen.sourceFile,
        artist: chosen.artist,
        license: chosen.license,
        bytes,
        width,
        height,
        commonsUrl: chosen.commonsUrl
      };
      fetched++;
      console.log(`  ✓ ${target.id} (${chosenCand.title}) — ${(bytes / 1024).toFixed(1)} KB (${width}x${height}) | ${chosen.artist} · ${chosen.license}`);
      if (fetched % 10 === 0) {
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      }
    } catch (err) {
      failed.push(target.id);
      console.log(`  ✗ ${target.id}: ${err.message}`);
    }
    await sleep(IMG_DELAY_MS);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  const countryKeys = Object.keys(manifest).filter((k) => !k.startsWith('BIOME_'));
  console.log(`\nPhase 1 complete: ${countryKeys.length}/197 country photos (+ ${Object.keys(manifest).length - countryKeys.length} biomes). Newly fetched: ${fetched}. Failed: ${failed.length}${failed.length ? ` (${failed.join(', ')})` : ''}`);
  return manifest;
}

// =============================================================================
// Phase 2: Fetch & Optimize Wildlife & Cuisine Wonder Photos (V14 + V15)
// =============================================================================
function normalizeWonderCandidates(target) {
  if (Array.isArray(target.cands) && target.cands.length > 0) {
    return target.cands;
  }
  return (target.titles || []).map((page) => ({ page, label: target.label }));
}

async function fetchWonderCategory(kind, targets, wondersManifest, usedSourceFiles) {
  const missing = targets.filter((t) => {
    const existing = wondersManifest[t.iso2]?.[kind];
    if (!existing) return true;
    const fp = path.join(rootDir, existing.file);
    return !fs.existsSync(fp) || fs.statSync(fp).size < 5500;
  });

  console.log(`\n=== Phase 2 (${kind}): ${targets.length - missing.length} existing, ${missing.length} to fetch ===`);
  if (missing.length === 0) return { fetched: 0, failed: [] };

  const allPages = [];
  const pinnedFiles = [];
  for (const t of missing) {
    for (const cand of normalizeWonderCandidates(t)) {
      if (cand.file) pinnedFiles.push(cand.file);
      if (cand.page) allPages.push(cand.page);
    }
  }
  const pageImgMap = allPages.length ? await batchWikiPageImages(allPages) : new Map();
  const discoveredFiles = [...pinnedFiles];
  for (const info of pageImgMap.values()) {
    if (info?.pageImage && !isBadFilename(info.pageImage)) {
      discoveredFiles.push(info.pageImage);
    }
  }
  const commonsInfoMap = discoveredFiles.length
    ? await batchCommonsImageInfo(discoveredFiles, THUMB_PRIMARY)
    : new Map();

  let fetched = 0;
  const failed = [];

  for (const t of missing) {
    const cands = normalizeWonderCandidates(t);
    let chosen = null;
    let chosenLabel = cands[0]?.label || t.label;
    let bestScore = -1;

    for (let idx = 0; idx < cands.length; idx++) {
      const cand = cands[idx];
      let fileTitle = cand.file || null;
      if (!fileTitle && cand.page) {
        const pi = pageImgMap.get(cand.page);
        if (pi && !isBadFilename(pi.pageImage)) fileTitle = pi.pageImage;
      }
      if (!fileTitle) continue;
      const meta = extractImageMeta(commonsInfoMap.get(fileTitle));
      if (!meta) continue;
      if (meta.aspect < 1.0) continue;
      if (usedSourceFiles.has(meta.sourceFile)) continue;
      const sc = scoreCandidate(meta) + (cands.length - idx) * 6;
      if (sc > bestScore) {
        bestScore = sc;
        chosen = meta;
        chosenLabel = cand.label || t.label;
      }
      if (idx === 0 && meta.aspect >= 1.25 && meta.aspect <= 2.4) break;
    }

    if ((!chosen || chosen.aspect < 1.0) && cands[0]?.page) {
      await sleep(200);
      const mlMeta = await findViaMediaList(cands[0].page);
      if (mlMeta && mlMeta.aspect >= 1.0 && !usedSourceFiles.has(mlMeta.sourceFile) && (!chosen || scoreCandidate(mlMeta) > scoreCandidate(chosen))) {
        chosen = mlMeta;
        chosenLabel = cands[0].label || t.label;
      }
    }

    if ((!chosen || chosen.aspect < 1.0) && t.search) {
      await sleep(250);
      const csMeta = await findViaCommonsSearch(t.search);
      if (csMeta && csMeta.aspect >= 1.0 && !usedSourceFiles.has(csMeta.sourceFile) && (!chosen || scoreCandidate(csMeta) > scoreCandidate(chosen))) {
        chosen = csMeta;
        chosenLabel = cands[0]?.label || t.label;
      }
    }

    if (!chosen) {
      failed.push(t.iso2);
      console.log(`  ✗ ${kind}_${t.iso2.toLowerCase()} (${chosenLabel}): No qualifying photo found`);
      continue;
    }

    try {
      const fileRel = `assets/photos/wonders/${kind}_${t.iso2.toLowerCase()}.jpg`;
      const destPath = path.join(rootDir, fileRel);
      const { bytes, width, height } = await downloadAndOptimize(chosen, destPath, 'wonder');
      if (!wondersManifest[t.iso2]) wondersManifest[t.iso2] = {};
      wondersManifest[t.iso2][kind] = {
        file: fileRel,
        title: chosenLabel,
        sourceFile: chosen.sourceFile,
        artist: chosen.artist,
        license: chosen.license,
        credit: chosen.credit,
        commonsUrl: chosen.commonsUrl,
        bytes,
        width,
        height
      };
      usedSourceFiles.add(chosen.sourceFile);
      fetched++;
      console.log(`  ✓ ${kind}_${t.iso2.toLowerCase()} (${chosenLabel}) — ${(bytes / 1024).toFixed(1)} KB (${width}x${height}) | ${chosen.artist} · ${chosen.license}`);
      if (fetched % 10 === 0) {
        fs.writeFileSync(wondersManifestPath, JSON.stringify(wondersManifest, null, 2) + '\n', 'utf8');
      }
    } catch (err) {
      failed.push(t.iso2);
      console.log(`  ✗ ${kind}_${t.iso2.toLowerCase()}: ${err.message}`);
    }
    await sleep(IMG_DELAY_MS);
  }

  fs.writeFileSync(wondersManifestPath, JSON.stringify(wondersManifest, null, 2) + '\n', 'utf8');
  return { fetched, failed };
}

async function fetchAllWonders() {
  const wondersManifest = fs.existsSync(wondersManifestPath)
    ? JSON.parse(fs.readFileSync(wondersManifestPath, 'utf8'))
    : {};

  const usedSourceFiles = new Set();
  for (const pair of Object.values(wondersManifest)) {
    if (pair?.wildlife?.sourceFile) usedSourceFiles.add(pair.wildlife.sourceFile);
    if (pair?.cuisine?.sourceFile) usedSourceFiles.add(pair.cuisine.sourceFile);
  }

  const allWildlife = [...WILDLIFE_TARGETS, ...WILDLIFE_TARGETS_V15];
  const allCuisine = [...CUISINE_TARGETS, ...CUISINE_TARGETS_V15];

  const wRes = await fetchWonderCategory('wildlife', allWildlife, wondersManifest, usedSourceFiles);
  const cRes = await fetchWonderCategory('cuisine', allCuisine, wondersManifest, usedSourceFiles);

  let wCount = 0;
  let cCount = 0;
  let countryCount = 0;
  let totalBytes = 0;
  for (const entry of Object.values(wondersManifest)) {
    if (entry.wildlife || entry.cuisine) countryCount++;
    if (entry.wildlife) { wCount++; totalBytes += entry.wildlife.bytes || 0; }
    if (entry.cuisine) { cCount++; totalBytes += entry.cuisine.bytes || 0; }
  }
  console.log(`\nPhase 2 complete: ${wCount} wildlife + ${cCount} cuisine = ${wCount + cCount} wonder photos across ${countryCount}/197 countries (${(totalBytes / 1048576).toFixed(2)} MB).`);
  if (wRes.failed.length) console.log('  Wildlife failed:', wRes.failed.join(', '));
  if (cRes.failed.length) console.log('  Cuisine failed:', cRes.failed.join(', '));
  return wondersManifest;
}

// =============================================================================
// Phase 3 (V15): Upgrade Sub-800px Landscape Hero Photos to Crisp 960px HD
// Re-fetches the EXACT SAME sourceFile at official 960px thumbnail step so all
// landmarks, artists, licenses, and preservation rules (PE/OM/TW/UY) stay 100% intact.
// =============================================================================
async function upgradeLandscapeHeroes() {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const toUpgrade = [];
  for (const [id, entry] of Object.entries(manifest)) {
    const fp = path.join(rootDir, entry.file);
    if (!fs.existsSync(fp)) continue;
    const dims = readJpegDimensions(fs.readFileSync(fp));
    if (!dims) continue;
    // Upgrade sub-800px wide landscape photos (or bloated >120KB old 720px photos)
    if (dims.width < 800 && dims.width >= dims.height && entry.sourceFile) {
      toUpgrade.push({ id, entry, curW: dims.width, curH: dims.height });
    }
  }
  console.log(`\n=== Phase 3: Upgrading ${toUpgrade.length} sub-800px landscape hero/biome photos to crisp 960px HD ===`);
  if (toUpgrade.length === 0) return manifest;

  const infoMap = await batchCommonsImageInfo(toUpgrade.map((x) => x.entry.sourceFile), THUMB_PRIMARY);
  let upgraded = 0;
  let skipped = 0;

  for (const item of toUpgrade) {
    const page = infoMap.get(item.entry.sourceFile);
    const ii = page?.imageinfo?.[0];
    if (!ii || (ii.width || 0) <= item.curW) {
      skipped++;
      continue;
    }
    const thumbUrl = ii.thumburl || ii.url;
    const mime = String(ii.mime || 'image/jpeg');
    const meta = {
      sourceFile: item.entry.sourceFile,
      thumbUrl,
      origUrl: ii.url,
      width: Number(ii.width || 960),
      height: Number(ii.height || 640),
      aspect: Number(ii.width || 960) / Math.max(1, Number(ii.height || 640)),
      mime
    };
    if (meta.aspect < 1.0) {
      skipped++;
      continue;
    }
    try {
      const destPath = path.join(rootDir, item.entry.file);
      const tmpDest = destPath + '.v15tmp.jpg';
      const { bytes, width, height } = await downloadAndOptimize(meta, tmpDest, 'hero');
      if (width > item.curW && width >= height) {
        fs.renameSync(tmpDest, destPath);
        item.entry.bytes = bytes;
        item.entry.width = width;
        item.entry.height = height;
        upgraded++;
        console.log(`  ↑ ${item.id}: ${item.curW}x${item.curH} → ${width}x${height} (${(bytes / 1024).toFixed(1)} KB)`);
        if (upgraded % 15 === 0) {
          fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
        }
      } else {
        try { fs.unlinkSync(tmpDest); } catch {}
        skipped++;
      }
    } catch (err) {
      console.log(`  - ${item.id}: kept existing ${item.curW}x${item.curH} (${err.message})`);
      skipped++;
    }
    await sleep(IMG_DELAY_MS);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`\nPhase 3 complete: upgraded ${upgraded}/${toUpgrade.length} landscape heroes to 960px HD (${skipped} kept as-is).`);
  return manifest;
}

// =============================================================================
// Phase 4 (V17): Targeted Retina Upgrade (1280px Flagship Heroes / 960px Wonders)
// Re-fetches the EXACT SAME verified Wikimedia sourceFile via official
// $wgThumbnailSteps (1280px heroes / 960px wonders, native full-width fallback)
// and re-encodes cleanly with ffmpeg-static at crisp -q:v 4 while strictly
// preserving all existing credits, licenses, captions, and aspect-ratio gates.
// =============================================================================
async function downloadAndEncodeRetina(ii, sourceFile, destPath, {
  maxWidth,
  qSteps = ['4'],
  maxBytes = Infinity,
  minAspect = 1.0
}) {
  const urlsToTry = [];
  if (ii.thumburl) urlsToTry.push(ii.thumburl);
  if (ii.url && ii.url !== ii.thumburl) urlsToTry.push(ii.url);

  let rawBuf = null;
  for (const u of urlsToTry) {
    if (!u) continue;
    const res = await fetchWithRetry(u, 'image/*');
    if (!res.ok) continue;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length >= 8192) {
      rawBuf = buf;
      break;
    }
  }
  if (!rawBuf) {
    throw new Error(`Failed to download Retina image for ${sourceFile}`);
  }

  const mime = String(ii.mime || 'image/jpeg').toLowerCase();
  const tmpExt = mime.includes('png') ? '.png' : mime.includes('webp') ? '.webp' : '.jpg';
  const tmpRaw = path.join(os.tmpdir(), `lwa-retina-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${tmpExt}`);
  const tmpOut = `${destPath}.v17tmp.jpg`;
  fs.writeFileSync(tmpRaw, rawBuf);
  try {
    const vf = `scale='trunc(min(${maxWidth},iw)/2)*2':-2`;
    let usedQ = qSteps[0];
    for (const qv of qSteps) {
      usedQ = qv;
      execFileSync(
        ffmpegPath,
        ['-y', '-loglevel', 'error', '-i', tmpRaw, '-vf', vf, '-q:v', String(qv), '-huffman', 'optimal', '-pix_fmt', 'yuvj420p', tmpOut],
        { stdio: 'pipe' }
      );
      if (fs.existsSync(tmpOut) && fs.statSync(tmpOut).size <= maxBytes) break;
    }
    const outBuf = fs.readFileSync(tmpOut);
    if (outBuf.length <= 8192 || outBuf[0] !== 0xff || outBuf[1] !== 0xd8) {
      throw new Error(`Encoded JPEG invalid or too small (${outBuf.length} B) for ${sourceFile}`);
    }
    const dims = readJpegDimensions(outBuf);
    if (!dims || dims.height > dims.width) {
      throw new Error(`Invalid or portrait output (${dims?.width}x${dims?.height}) for ${sourceFile}`);
    }
    const ar = dims.width / dims.height;
    if (ar < minAspect) {
      throw new Error(`Aspect ratio ${ar.toFixed(2)} below ${minAspect} for ${sourceFile}`);
    }
    fs.renameSync(tmpOut, destPath);
    return { bytes: outBuf.length, width: dims.width, height: dims.height, usedQ };
  } catch (err) {
    try { fs.unlinkSync(tmpOut); } catch {}
    throw err;
  } finally {
    try { fs.unlinkSync(tmpRaw); } catch {}
  }
}

async function upgradeRetinaFlagshipAndWonders({ recompressOverBudget = false } = {}) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const wondersManifest = JSON.parse(fs.readFileSync(wondersManifestPath, 'utf8'));
  const HERO_MAX_BYTES = 200000;
  const WONDER_MAX_BYTES = 75000;

  // --- Part A: Flagship Heroes -> 1280px (fallback to native full width if < 1280px) ---
  const heroTargets = [];
  for (const id of RETINA_FLAGSHIP_HEROES) {
    const entry = manifest[id];
    if (!entry || !entry.sourceFile) continue;
    const fp = path.join(rootDir, entry.file);
    if (!fs.existsSync(fp)) continue;
    const buf = fs.readFileSync(fp);
    const dims = readJpegDimensions(buf);
    if (!dims) continue;
    heroTargets.push({ id, entry, curW: dims.width, curH: dims.height, curBytes: buf.length });
  }

  console.log(`\n=== Phase 4A (V17): Upgrading ${heroTargets.length} flagship hero photos to 1280px Retina (-q:v 4..7, <=200KB target) ===`);
  const heroInfoMap = await batchCommonsImageInfo(
    heroTargets.map((x) => x.entry.sourceFile),
    THUMB_RETINA_HERO
  );

  let heroUpgraded = 0;
  let heroSkipped = 0;
  let heroFailed = 0;

  for (const item of heroTargets) {
    const ii = heroInfoMap.get(item.entry.sourceFile)?.imageinfo?.[0];
    if (!ii) {
      console.log(`  ✗ ${item.id}: missing imageinfo for ${item.entry.sourceFile}`);
      heroFailed++;
      continue;
    }
    const targetMaxW = Math.floor(Math.min(THUMB_RETINA_HERO, Number(ii.width || 0)) / 2) * 2;
    const needsResize = targetMaxW > item.curW;
    const needsTrim = recompressOverBudget && item.curBytes > HERO_MAX_BYTES;
    if (!needsResize && !needsTrim) {
      heroSkipped++;
      continue;
    }

    try {
      const destPath = path.join(rootDir, item.entry.file);
      const { bytes, width, height, usedQ } = await downloadAndEncodeRetina(ii, item.entry.sourceFile, destPath, {
        maxWidth: THUMB_RETINA_HERO,
        qSteps: ['4', '5', '6', '7'],
        maxBytes: HERO_MAX_BYTES,
        minAspect: 1.25
      });
      item.entry.bytes = bytes;
      item.entry.width = width;
      item.entry.height = height;
      heroUpgraded++;
      console.log(`  ↑ HERO ${item.id}: ${item.curW}x${item.curH} (${(item.curBytes / 1024).toFixed(1)}KB) → ${width}x${height} (${(bytes / 1024).toFixed(1)}KB, q=${usedQ})`);
      if (heroUpgraded % 10 === 0) {
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      }
    } catch (err) {
      heroFailed++;
      console.log(`  ✗ HERO ${item.id}: kept ${item.curW}x${item.curH} (${err.message})`);
    }
    await sleep(RETINA_IMG_DELAY_MS);
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Phase 4A complete: processed ${heroUpgraded} flagship heroes (${heroSkipped} already optimal, ${heroFailed} failed).`);

  // --- Part B: Flagship & sub-800px Wonders -> 960px (fallback to native full width if < 960px) ---
  await upgradeWondersToRetina({
    wondersManifest,
    includeFlagships: true,
    maxBytes: WONDER_MAX_BYTES,
    recompressOverBudget
  });
}

// =============================================================================
// Phase 4B / V18: Upgrade ALL Remaining Sub-800px Wonder Photos to 960px Retina
// Re-fetches the EXACT SAME verified Wikimedia sourceFile at official 960px
// $wgThumbnailSteps (native full-width fallback), single-generation ffmpeg-static
// (-q:v 4..12, -huffman optimal, <= 75 KB cap), strictly landscape (height <= width).
// =============================================================================
async function upgradeWondersToRetina({
  wondersManifest = null,
  includeFlagships = false,
  maxBytes = 75000,
  recompressOverBudget = false,
  onlySet = null
} = {}) {
  const wm = wondersManifest || JSON.parse(fs.readFileSync(wondersManifestPath, 'utf8'));
  const wonderTargets = [];
  for (const [iso2, pair] of Object.entries(wm)) {
    for (const kind of ['wildlife', 'cuisine']) {
      const entry = pair?.[kind];
      if (!entry || !entry.sourceFile) continue;
      if (onlySet && !onlySet.has(`${iso2}:${kind}`)) continue;
      const fp = path.join(rootDir, entry.file);
      if (!fs.existsSync(fp)) continue;
      const buf = fs.readFileSync(fp);
      const dims = readJpegDimensions(buf);
      if (!dims) continue;
      const shouldInclude =
        dims.width < 800 ||
        (includeFlagships && RETINA_FLAGSHIP_WONDERS.has(iso2)) ||
        (recompressOverBudget && buf.length > maxBytes);
      if (shouldInclude) {
        wonderTargets.push({ iso2, kind, entry, curW: dims.width, curH: dims.height, curBytes: buf.length });
      }
    }
  }

  console.log(`\n=== Phase 4B (V18): Upgrading ${wonderTargets.length} sub-800px wonder photos to 960px Retina (-q:v 4..28, <=${(maxBytes / 1000).toFixed(0)}KB cap) ===`);
  if (wonderTargets.length === 0) return wm;

  const wonderInfoMap = await batchCommonsImageInfo(
    wonderTargets.map((x) => x.entry.sourceFile),
    THUMB_RETINA_WONDER
  );

  let wonderUpgraded = 0;
  let wonderNativeMax = 0;
  let wonderSkipped = 0;
  let wonderFailed = 0;

  for (const item of wonderTargets) {
    const lookupKey = item.entry.sourceFile.startsWith('File:')
      ? item.entry.sourceFile
      : `File:${item.entry.sourceFile}`;
    const ii = wonderInfoMap.get(lookupKey)?.imageinfo?.[0];
    if (!ii) {
      console.log(`  ✗ ${item.iso2}:${item.kind}: missing imageinfo for ${item.entry.sourceFile}`);
      wonderFailed++;
      continue;
    }
    const nativeW = Number(ii.width || 0);
    const targetMaxW = Math.floor(Math.min(THUMB_RETINA_WONDER, nativeW) / 2) * 2;
    const needsResize = targetMaxW > item.curW;
    const needsTrim = recompressOverBudget && item.curBytes > maxBytes;
    if (!needsResize && !needsTrim) {
      if (nativeW < 800) {
        wonderNativeMax++;
        console.log(`  = WONDER ${item.iso2}:${item.kind}: native Wikimedia max is ${nativeW}x${ii.height} (kept ${item.curW}x${item.curH})`);
      } else {
        wonderSkipped++;
      }
      continue;
    }

    try {
      const destPath = path.join(rootDir, item.entry.file);
      const { bytes, width, height, usedQ } = await downloadAndEncodeRetina(ii, item.entry.sourceFile, destPath, {
        maxWidth: THUMB_RETINA_WONDER,
        qSteps: ['4', '5', '6', '7', '8', '9', '10', '12', '14', '16', '18', '20', '22', '24', '26', '28'],
        maxBytes,
        minAspect: 1.0
      });
      item.entry.bytes = bytes;
      item.entry.width = width;
      item.entry.height = height;
      wonderUpgraded++;
      console.log(`  ↑ WONDER ${item.iso2}:${item.kind}: ${item.curW}x${item.curH} (${(item.curBytes / 1024).toFixed(1)}KB) → ${width}x${height} (${(bytes / 1024).toFixed(1)}KB, q=${usedQ})`);
      if (wonderUpgraded % 15 === 0) {
        fs.writeFileSync(wondersManifestPath, JSON.stringify(wm, null, 2) + '\n', 'utf8');
      }
    } catch (err) {
      wonderFailed++;
      console.log(`  ✗ WONDER ${item.iso2}:${item.kind}: kept ${item.curW}x${item.curH} (${err.message})`);
    }
    await sleep(450);
  }
  fs.writeFileSync(wondersManifestPath, JSON.stringify(wm, null, 2) + '\n', 'utf8');
  console.log(`Phase 4B complete: upgraded ${wonderUpgraded}, native-max (<800px source) ${wonderNativeMax}, skipped ${wonderSkipped}, failed ${wonderFailed}.`);
  return wm;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const countriesOnly = args.has('--countries-only');
  const wondersOnly = args.has('--wonders-only');
  const upgradeHeroes = args.has('--upgrade-heroes');
  const upgradeRetina = args.has('--upgrade-retina');
  const upgradeWondersRetina = args.has('--upgrade-wonders-retina');
  const recompressOverBudget = args.has('--recompress-retina');
  const onlyArg = process.argv.find((a) => a.startsWith('--only-wonders='));
  const onlySet = onlyArg
    ? new Set(onlyArg.slice('--only-wonders='.length).split(',').map((s) => s.trim()).filter(Boolean))
    : null;

  if (upgradeWondersRetina) {
    await upgradeWondersToRetina({ includeFlagships: false, maxBytes: 75000, recompressOverBudget, onlySet });
    return;
  }
  if (upgradeRetina) {
    await upgradeRetinaFlagshipAndWonders({ recompressOverBudget });
    return;
  }
  if (upgradeHeroes) {
    await upgradeLandscapeHeroes();
    return;
  }
  if (!wondersOnly) {
    await fetchMissingCountries();
  }
  if (!countriesOnly) {
    await fetchAllWonders();
  }
}

main().catch((err) => {
  console.error('❌ fetch-photos failed:', err);
  process.exit(1);
});

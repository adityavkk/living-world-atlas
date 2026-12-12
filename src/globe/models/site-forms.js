import { stripDiacritics } from './variants.js';

// Shape IDs enter the geometry cache. Stay within a bounded set, even when
// users browse the entire collection. Specific typologies take precedence.
const forms = {
  megalith_monoliths: [
    [/gobustan|belogradchik|ngwenya|chongoni|twyfelfontein|olumo|kokino|matobo/, 0],
    [/wassu|badrulchau|gobekli|bouar/, 1], [/jelling|dilmun|choirokoitia/, 2],
    [/diquis/, 3], [/plain of jars/, 4], [/tiwanaku|agar qim|lelu/, 5]
  ],
  adobe_citadel: [
    [/nablus/, 6], [/timbuktu|segou|chinguetti/, 0], [/erbil|chan chan|at-turaif/, 1],
    [/tiebele|tata somba|sukur|merv/, 2], [/herat|bahrain fort|nizwa|nisa /, 3],
    [/foumban|abomey/, 4], [/niagassola|nyanza|kasubi/, 5]
  ],
  karst_caves: [
    [/harrison|wieliczka|jardin exotique|milestii|cradle of humankind|laas geel/, 3],
    [/cape greco|devil.s bridge|animal flower/, 0], [/benagil|comino/, 1],
    [/phang nga|haitises/, 2], [/to-sua/, 5],
    [/vardzia|mogao|orheiul|nok caves/, 4], [/mulu|skocjan|phong nha/, 5],
    [/cockpit country|vinales/, 2], [/bohemian switzerland|mullerthal/, 0]
  ],
  rainforest_canopy: [[/monteverde|bwindi|kibira/, 3], [/voltzberg/, 1], [/dzanga bai|loango/, 2], [/cantanhez|darien/, 0], [/tiwai/, 4], [/lope-okanda/, 5], [/nouabale/, 0]],
  coastal_lighthouse: [
    [/cabo polonio|bathsheba/, 1], [/nelson.s dockyard|sveti stefan|casapueblo/, 0],
    [/maracas|marigot/, 5], [/shirley heights/, 3], [/banana islands/, 2]
  ],
  volcano_peak: [
    [/karthala|la soufri|kilauea|hawai/, 0], [/atitlan/, 4], [/ometepe/, 5],
    [/ardouk/, 1], [/pico do fogo/, 2]
  ],
  desert_arch_dunes: [
    [/lut desert|dasht-e lut|kaluts/, 6],
    [/miradouro da lua/, 0], [/makhtesh|dana biosphere/, 2], [/flaming cliffs/, 3],
    [/tsodilo/, 4], [/frankincense/, 1],
    [/ounianga/, 2], [/siwa/, 4], [/ubari/, 0], [/ahsa/, 1], [/al ain/, 5], [/liwa/, 3]
  ],
  waterfall_canyon: [
    [/kpatawee/, 6], [/kuang si/, 7], [/maletsunyane/, 8],
    [/gullfoss|murchison|boyoma|kongou/, 9], [/plitvice|semuc champey|dunn.s river|karfiguela/, 10],
    [/kaieteur|chamarel|boali/, 11], [/alofaaga/, 12],
    [/si phan don|lobe|ureca/, 2], [/trafalgar twin/, 1], [/kalandula|kravica|blue nile/, 0],
    [/karera|bassin bleu|bouma|dark view/, 3],
    [/wli agumatsa|mutarazi|tenaru|malolotja|rugova/, 4], [/hell.s gate/, 5],
    [/rhine|iron gates/, 1], [/saharna|kakadu/, 5]
  ],
  lake_wetland: [
    [/hula valley/, 6], [/okavango/, 7], [/kachikally/, 2], [/sary-chelek/, 0], [/issyk|sevan/, 1], [/khovsgol/, 2], [/baikal/, 3],
    [/almaty|morskie/, 4], [/rila glacial|tristaina|band-e-amir/, 5]
  ],
  alpine_peak: [
    [/simien/, 1], [/chimgan|altai|merida andes/, 4], [/kumgang|seoraksan/, 2],
    [/mavrovo|hoverla|eryri/, 5], [/rwenzori/, 3],
    [/le morne brabant/, 3], [/sehlabathebe/, 1], [/thaba bosiu/, 0], [/zuma rock|sibebe/, 2], [/roraima|daallo/, 3],
    [/nyika/, 4], [/drakensberg|mulanje/, 5]
  ],
  pagoda_temple: [
    [/luang prabang/, 6], [/vat phou|preah vihear/, 7], [/tokyo imperial/, 8],
    [/phnom penh/, 9], [/ayutthaya/, 10], [/chiang mai/, 11], [/kandy/, 12]
  ],
  terraced_hills: [[/battir/, 1], [/douro/, 4], [/mu cang chai/, 2], [/nuwara/, 0]],
  ancient_ruins: [
    [/plovdiv|bosra|butrint/, 4], [/pula roman/, 5], [/baalbek|delphi/, 0],
    [/timgad/, 6], [/pompeii/, 2], [/palmyra|jerash/, 3], [/babylon|taxila/, 1]
  ],
  mosque_minaret: [
    [/kairouan|cordoba|damascus|moroni/, 1], [/lahore/, 7], [/isfahan/, 6], [/minaret of jam|kunya-urgench/, 3],
    [/bukhara/, 8], [/yasawi/, 9], [/hukuru miskiy/, 10], [/omar ali/, 11], [/kampong glam/, 0], [/bagerhat/, 5]
  ],
  stepped_pyramid: [
    [/pulemelei|lapaha|ciudad perdida/, 1], [/paharpur|joya de ceren/, 5], [/caracol|palenque/, 2],
    [/askia/, 4], [/copan|xunantunich|monte alban/, 3], [/tazumal/, 0]
  ],
  coral_atoll: [
    [/bikini|chuuk|galibi/, 0], [/nanumea|funafuti/, 2], [/addu/, 3], [/tofo/, 5],
    [/nosy be/, 4], [/lalomanu/, 1],
    [/hawar/, 1], [/marovo/, 4], [/anse source/, 2], [/orango/, 0], [/joao vieira/, 2], [/raja ampat/, 5], [/exuma/, 1]
  ],
  historic_hall: [
    [/casa de la vall|palazzo pubblico|minsk upper/, 3], [/yerevan cascade/, 6], [/istana nurul/, 7],
    [/belau national/, 8], [/robben island/, 9], [/maputo central/, 10], [/manhyia/, 11],
    [/tartu university|trinity college|prado museum|beirut corniche/, 1], [/oceanographic museum|vatican museums/, 5]
  ],
  fortress_castle: [
    [/cesta tower|gutenberg/, 3], [/vaduz/, 0], [/maiden tower/, 6], [/upper svaneti/, 7],
    [/masada|yamchun|narikala/, 8], [/soroca/, 9], [/bratislava/, 10], [/laferriere|brimstone hill/, 11],
    [/sans-souci|shaki khans/, 12], [/berat|kotor|holloko|banska stiavnica/, 13]
  ],
  baobab_savanna: [[/zakouma/, 3], [/badingilo/, 1], [/luangwa|hwange/, 2], [/zambezi|mana pools/, 5]]
};

export function siteForm(info, landmark, country) {
  if (info.isBespoke) return 0;
  if (info.archetype === 'historic_hall' && /grand-place/i.test(landmark.name)) return 5;
  const name = stripDiacritics(landmark.name).toLowerCase();
  const chosen = forms[info.archetype]?.find(([re]) => re.test(name));
  if (chosen) return chosen[1];
  let hash = 2166136261;
  for (const letter of (country?.iso2 || '') + name) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  const n = hash >>> 0;
  if (info.archetype === 'ancient_ruins') return n % 4;
  if (info.archetype === 'historic_hall') return (n % 3) * 2 + (/opera|teatro/.test(name) ? 0 : 1);
  return n % 6;
}

// Only swap within material families. Don't change water, snow, windows
// or natural surface identities used to seat the sculpture in its terrain.
const masonry = [
  {},
  { travertine: 'limestone', terracotta: 'terracottaDk', marbleWarm: 'whitewash', slateRoof: 'slateBlue' },
  { travertine: 'sandstone', limestone: 'travertine', terracotta: 'brick', slateRoof: 'verdigris' },
  { travertine: 'graniteLt', terracottaDk: 'slateRoof', slateBlue: 'slateRoof', ochrePlaza: 'pastelCoral' },
  { limestone: 'travertineLt', terracotta: 'terracottaDk', whitewash: 'marbleWarm', slateRoof: 'slateBlue' },
  { travertine: 'marbleWarm', terracotta: 'roseStone', terracottaDk: 'terracotta', slateRoof: 'ironDark' }
];
const trees = [{}, { emeraldLt: 'olive' }, { emerald: 'forestDark' }, { emeraldLt: 'emerald' },
  { emerald: 'olive' }, { emeraldLt: 'olive', emerald: 'forestDark' }];

export function sitePalette(id, form) {
  if (form >= 6) return {};
  if (id === 'mosque_minaret') {
    const finishes = ['gold', 'travertineLt', 'marbleWarm', 'verdigris', 'turquoise', 'cobalt'];
    return { ...masonry[form], gold: finishes[form] };
  }
  return /rainforest|baobab|alpine|lake|atoll|terraced|canyon|karst/.test(id) ? trees[form] : masonry[form];
}

export function siteProportions(id, form) {
  if (form >= 6) return { width: 1, depth: 1, rise: 1 };
  const tall = /spire|tower|lighthouse|pagoda|mosque|castle|hall|plaza|temple|steppe|timber|citadel/.test(id);
  const depth = [1, 0.88, 0.97, 0.83, 1, 0.94][form];
  const width = [0.94, 1, 0.86, 1, 0.91, 1][form];
  const rise = (tall ? [1, 1.09, 0.81, 0.93, 1.16, 0.88] : [1, 0.87, 1.15, 1.24, 0.78, 1.04])[form];
  return { width, depth, rise };
}

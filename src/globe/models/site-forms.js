import { stripDiacritics } from './variants.js';

// Shape IDs enter the geometry cache. Stay within a bounded set, even when
// users browse the entire collection. Specific typologies take precedence.
const forms = {
  rainforest_canopy: [[/lope-okanda/, 5], [/nouabale/, 0]],
  coastal_lighthouse: [[/cabo polonio/, 1]],
  desert_arch_dunes: [[/ounianga/, 2], [/siwa/, 4], [/ubari/, 0], [/ahsa/, 1], [/al ain/, 5], [/liwa/, 3]],
  waterfall_canyon: [
    [/si phan don|boyoma|lobe|ureca|alofaaga/, 2], [/trafalgar twin|kpatawee|dark view/, 1],
    [/kalandula|kravica|kongou|boali|blue nile/, 0],
    [/karera|kuang si|gullfoss|dunn.s river|plitvice|semuc champey|bassin bleu|bouma|karfiguela/, 3],
    [/maletsunyane|kaieteur|murchison|wli agumatsa|mutarazi|tenaru|malolotja|rugova/, 4], [/hell.s gate/, 5]
  ],
  lake_wetland: [
    [/kachikally/, 2], [/sary-chelek/, 0], [/issyk|sevan/, 1], [/khovsgol/, 2], [/baikal/, 3],
    [/almaty|morskie/, 4], [/rila glacial|tristaina|band-e-amir/, 5]
  ],
  alpine_peak: [
    [/sehlabathebe/, 1], [/thaba bosiu/, 0], [/zuma rock|sibebe/, 2], [/roraima|daallo/, 3],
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
    [/bukhara|yasawi/, 4], [/kampong glam|omar ali/, 0], [/bagerhat/, 5]
  ],
  stepped_pyramid: [
    [/pulemelei|lapaha|ciudad perdida/, 1], [/paharpur|joya de ceren/, 5], [/caracol|palenque/, 2],
    [/askia/, 4], [/copan|xunantunich|monte alban/, 3], [/tazumal/, 0]
  ],
  coral_atoll: [[/marovo/, 4], [/anse source/, 2], [/orango/, 0], [/joao vieira/, 2], [/raja ampat/, 5], [/exuma/, 1]],
  fortress_castle: [[/cesta tower/, 3], [/vaduz/, 0], [/gutenberg/, 3], [/laferriere/, 4], [/sans-souci/, 1]],
  baobab_savanna: [[/badingilo/, 1], [/luangwa|hwange/, 2], [/zambezi|mana pools/, 5]]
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

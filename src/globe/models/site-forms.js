import { stripDiacritics } from './variants.js';

// Shape IDs enter the geometry cache. Stay within a bounded set, even when
// users browse the entire collection. Specific typologies take precedence.
const forms = {
  desert_arch_dunes: [[/ounianga/, 2], [/siwa/, 4], [/ubari/, 0], [/ahsa/, 1], [/al ain/, 5], [/liwa/, 3]],
  waterfall_canyon: [[/trafalgar twin/, 1], [/karera|kuang si|gullfoss|dunn.s river/, 3], [/kaieteur|murchison|wli agumatsa/, 4], [/boyoma/, 2]],
  terraced_hills: [[/battir/, 1], [/douro/, 4], [/mu cang chai/, 2], [/nuwara/, 0]],
  ancient_ruins: [
    [/plovdiv|bosra|butrint/, 4], [/pula roman/, 5], [/baalbek|delphi/, 0],
    [/timgad|pompeii/, 2], [/palmyra|jerash/, 3], [/babylon|taxila/, 1]
  ],
  mosque_minaret: [
    [/kairouan|cordoba|damascus|moroni/, 1], [/lahore/, 2], [/minaret of jam|kunya-urgench/, 3],
    [/bukhara|isfahan|yasawi/, 4], [/kampong glam|omar ali/, 0], [/bagerhat/, 5]
  ],
  stepped_pyramid: [
    [/pulemelei|lapaha|ciudad perdida/, 1], [/paharpur|joya de ceren/, 5], [/caracol|palenque/, 2],
    [/askia/, 4], [/copan|xunantunich|monte alban/, 3], [/tazumal/, 0]
  ],
  coral_atoll: [[/orango/, 0], [/joao vieira/, 2], [/raja ampat/, 5], [/exuma/, 1]],
  fortress_castle: [[/vaduz/, 0], [/gutenberg/, 3], [/laferriere/, 4], [/sans-souci/, 1]],
  baobab_savanna: [[/luangwa|hwange/, 2], [/zambezi|mana pools/, 5]]
};

export function siteForm(info, landmark, country) {
  if (info.isBespoke) return 0;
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
  if (id === 'mosque_minaret') {
    const finishes = ['gold', 'travertineLt', 'marbleWarm', 'verdigris', 'turquoise', 'cobalt'];
    return { ...masonry[form], gold: finishes[form] };
  }
  return /rainforest|baobab|alpine|lake|atoll|terraced|canyon|karst/.test(id) ? trees[form] : masonry[form];
}

export function siteProportions(id, form) {
  const tall = /spire|tower|lighthouse|pagoda|mosque|castle|hall|plaza|temple|steppe|timber|citadel/.test(id);
  const depth = [1, 0.88, 0.97, 0.83, 1, 0.94][form];
  const width = [0.94, 1, 0.86, 1, 0.91, 1][form];
  const rise = (tall ? [1, 1.09, 0.81, 0.93, 1.16, 0.88] : [1, 0.87, 1.15, 1.24, 0.78, 1.04])[form];
  return { width, depth, rise };
}

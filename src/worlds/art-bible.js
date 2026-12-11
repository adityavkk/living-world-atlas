// Shared Art Bible for Living Country Worlds
// Inspired by Maps (Aleksandra & Daniel Mizieliński), Barefoot World Atlas,
// Tiny Glade, Dorfromantik, Monument Valley, and Apple Maps 3D Detailed City Experience.

export const INK_PRIMARY = '#4E3829';
export const INK_SECONDARY = '#7A5E49';
export const INK_MUTED = '#9D836D';
export const PAPER_CREAM = '#F6EFE0';
export const PAPER_WARM = '#ECE1C8';
export const PAPER_CARD = '#FBF6EA';
export const BRASS_GOLD = '#D5A24A';

export const BIOME_STORYBOOK_THEMES = {
  temperate: {
    land: '#CBD8A8',
    landShade: '#9DB47C',
    landHighlight: '#E3EBC9',
    sea: '#C9DFDF',
    seaDeep: '#B3CFD4',
    accent: '#C95A49',
    secondary: '#DFAB4F',
    ink: INK_PRIMARY,
    particle: 'autumn_leaves',
    birds: 'swallows',
    skyMood: 'warm_morning',
    props3d: ['pine_tree', 'oak_tree', 'cottage_mini']
  },
  mediterranean: {
    land: '#E8D6A8',
    landShade: '#C8B87E',
    landHighlight: '#F4E8C9',
    sea: '#BDDCE2',
    seaDeep: '#A0C8D4',
    accent: '#CE6546',
    secondary: '#4E94A4',
    ink: INK_PRIMARY,
    particle: 'sea_spray',
    birds: 'swallows',
    skyMood: 'mediterranean_sun',
    props3d: ['cypress_tree', 'olive_tree', 'villa_mini']
  },
  desert: {
    land: '#ECCB92',
    landShade: '#D7A366',
    landHighlight: '#F6E1B8',
    sea: '#C5DDE0',
    seaDeep: '#ACC9D1',
    accent: '#C9633B',
    secondary: '#3D8C85',
    ink: INK_PRIMARY,
    particle: 'desert_gold',
    birds: 'eagles',
    skyMood: 'golden_amber',
    props3d: ['date_palm', 'sand_dune', 'kasbah_mini']
  },
  tropical: {
    land: '#A4CB88',
    landShade: '#6E9F65',
    landHighlight: '#C7E0AE',
    sea: '#BCE1DC',
    seaDeep: '#9CCEC8',
    accent: '#DE6550',
    secondary: '#E6B247',
    ink: INK_PRIMARY,
    particle: 'butterflies',
    birds: 'parrots',
    skyMood: 'misty_emerald',
    props3d: ['palm_tree', 'tropical_canopy', 'stilt_hut']
  },
  savanna: {
    land: '#E5CA80',
    landShade: '#C79F56',
    landHighlight: '#F3E1AA',
    sea: '#C2DDD9',
    seaDeep: '#A8C9C9',
    accent: '#D26E3C',
    secondary: '#7B9A59',
    ink: INK_PRIMARY,
    particle: 'desert_gold',
    birds: 'flamingos',
    skyMood: 'golden_amber',
    props3d: ['acacia_tree', 'baobab_tree', 'savanna_rock']
  },
  alpine: {
    land: '#C2D4AD',
    landShade: '#96AB94',
    landHighlight: '#EFF2E7',
    sea: '#C6DCE3',
    seaDeep: '#AAC7D4',
    accent: '#C94E48',
    secondary: '#5D87A8',
    ink: INK_PRIMARY,
    particle: 'snow',
    birds: 'eagles',
    skyMood: 'alpine_crisp',
    props3d: ['snow_peak', 'pine_tree', 'chalet_mini']
  },
  boreal: {
    land: '#A7C1A6',
    landShade: '#7B9B86',
    landHighlight: '#CBE0C8',
    sea: '#BDD5DD',
    seaDeep: '#A0BECA',
    accent: '#C6564B',
    secondary: '#4C8D9B',
    ink: INK_PRIMARY,
    particle: 'snow',
    birds: 'gulls',
    skyMood: 'nordic_twilight',
    props3d: ['pine_tree', 'fjord_rock', 'cabin_mini']
  },
  arctic: {
    land: '#DDE9EC',
    landShade: '#B6CED9',
    landHighlight: '#F4F9FA',
    sea: '#BBD6E0',
    seaDeep: '#9BBFD0',
    accent: '#49A89B',
    secondary: '#C86D52',
    ink: INK_PRIMARY,
    particle: 'aurora',
    birds: 'puffins',
    skyMood: 'nordic_twilight',
    props3d: ['glacier_peak', 'pine_tree', 'lighthouse_mini']
  },
  steppe: {
    land: '#E1CD92',
    landShade: '#BBA971',
    landHighlight: '#F0E3B8',
    sea: '#C6DCE0',
    seaDeep: '#ABC8CF',
    accent: '#C45B43',
    secondary: '#4E8F98',
    ink: INK_PRIMARY,
    particle: 'sparkles',
    birds: 'eagles',
    skyMood: 'warm_morning',
    props3d: ['yurt_mini', 'steppe_hill', 'pine_tree']
  },
  island: {
    land: '#D8DFAC',
    landShade: '#A9C386',
    landHighlight: '#F1E8C4',
    sea: '#B6E0DC',
    seaDeep: '#92C9C8',
    accent: '#DF6C57',
    secondary: '#379EA2',
    ink: INK_PRIMARY,
    particle: 'sea_spray',
    birds: 'gulls',
    skyMood: 'coral_breeze',
    props3d: ['palm_tree', 'volcano_mini', 'coral_ring']
  }
};

export const VIGNETTE_CATEGORIES = {
  landmark: {
    id: 'landmark',
    label: 'Iconic Landmark',
    shortLabel: 'Landmarks',
    ribbonBg: '#EBD9B7',
    ribbonInk: '#6B421C',
    halo: 'rgba(213, 162, 74, 0.34)',
    defaultInteraction: 'sparkle',
    soundKind: 'chime'
  },
  wildlife: {
    id: 'wildlife',
    label: 'Native Wildlife',
    shortLabel: 'Wildlife',
    ribbonBg: '#D4E6CA',
    ribbonInk: '#2F572D',
    halo: 'rgba(118, 165, 98, 0.34)',
    defaultInteraction: 'hop',
    soundKind: 'marimba'
  },
  flora: {
    id: 'flora',
    label: 'Flora & Landscape',
    shortLabel: 'Nature',
    ribbonBg: '#DCEAD0',
    ribbonInk: '#365C32',
    halo: 'rgba(126, 174, 108, 0.34)',
    defaultInteraction: 'petals',
    soundKind: 'harp'
  },
  cuisine: {
    id: 'cuisine',
    label: 'Signature Cuisine',
    shortLabel: 'Cuisine',
    ribbonBg: '#F4DAC8',
    ribbonInk: '#7E351B',
    halo: 'rgba(216, 118, 72, 0.34)',
    defaultInteraction: 'steam',
    soundKind: 'warm_bell'
  },
  music: {
    id: 'music',
    label: 'Music & Sound',
    shortLabel: 'Music',
    ribbonBg: '#E6DAF0',
    ribbonInk: '#4F356E',
    halo: 'rgba(148, 112, 186, 0.34)',
    defaultInteraction: 'music',
    soundKind: 'instrument'
  },
  festival: {
    id: 'festival',
    label: 'Festival & Craft',
    shortLabel: 'Culture',
    ribbonBg: '#F4D5D9',
    ribbonInk: '#7C2634',
    halo: 'rgba(217, 98, 112, 0.34)',
    defaultInteraction: 'confetti',
    soundKind: 'festive'
  },
  figure: {
    id: 'figure',
    label: 'Cultural Luminary',
    shortLabel: 'People',
    ribbonBg: '#D8E3EE',
    ribbonInk: '#26476A',
    halo: 'rgba(84, 130, 178, 0.34)',
    defaultInteraction: 'glow',
    soundKind: 'harp'
  },
  transport: {
    id: 'transport',
    label: 'Local Journey',
    shortLabel: 'Journeys',
    ribbonBg: '#D4EAE7',
    ribbonInk: '#1F5957',
    halo: 'rgba(72, 160, 154, 0.34)',
    defaultInteraction: 'zoom',
    soundKind: 'whistle'
  }
};

export const ATMOSPHERE_PARTICLES = {
  sakura_petals: { colors: ['#F4B4C4', '#FCE0E8', '#E78FA7'], count: 16, shape: 'petal', speedY: 14, driftX: 16 },
  lanterns: { colors: ['#F5B04E', '#E86E4A', '#FAD47A'], count: 10, shape: 'lantern', speedY: -11, driftX: 8 },
  desert_gold: { colors: ['#E5B869', '#F2D79B', '#D9934F'], count: 14, shape: 'mote', speedY: -4, driftX: 20 },
  snow: { colors: ['#FFFFFF', '#EEF7FA', '#D9ECF2'], count: 18, shape: 'snow', speedY: 16, driftX: 10 },
  butterflies: { colors: ['#E78A4E', '#58B6B0', '#EAB949', '#DE6E7B'], count: 8, shape: 'butterfly', speedY: -6, driftX: 18 },
  aurora: { colors: ['#62D4B8', '#7FB8E6', '#A78CE0'], count: 6, shape: 'aurora_ribbon', speedY: 0, driftX: 12 },
  autumn_leaves: { colors: ['#D77A44', '#E5B24C', '#BA4F3D'], count: 12, shape: 'leaf', speedY: 13, driftX: 14 },
  fireflies: { colors: ['#F8DC78', '#E9B94D', '#D9F195'], count: 14, shape: 'firefly', speedY: -5, driftX: 9 },
  sea_spray: { colors: ['#FFFFFF', '#DFF2F4', '#BBE0E4'], count: 12, shape: 'mote', speedY: -3, driftX: 15 },
  sparkles: { colors: ['#E9BF62', '#F8E7B2', '#82C7BE'], count: 12, shape: 'star', speedY: -5, driftX: 10 }
};

export function getBiomeStoryTheme(biomeKey) {
  const k = String(biomeKey || 'temperate').toLowerCase().trim();
  if (BIOME_STORYBOOK_THEMES[k]) return BIOME_STORYBOOK_THEMES[k];
  for (const key of Object.keys(BIOME_STORYBOOK_THEMES)) {
    if (k.includes(key)) return BIOME_STORYBOOK_THEMES[key];
  }
  return BIOME_STORYBOOK_THEMES.temperate;
}

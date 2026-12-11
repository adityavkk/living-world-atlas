// Handcrafted Storybook Vector Illustration Library for Living Country Worlds
// Unified Mizieliński *Maps* Art Grammar (129 bespoke handcrafted artworks + zero-contradiction keys).

import { INK_PRIMARY } from './art-bible.js';
import { PLACE_ART_BUILDERS } from './art-builders-places.js';
import { LIFE_ART_BUILDERS } from './art-builders-life.js';
import { CULTURE_ART_BUILDERS } from './art-builders-culture.js';
import { MORE_BUILDERS } from './art-builders-more.js';
import { EXTRA_BUILDERS } from './art-builders-extra.js';
import { CUSTOM_BUILDERS } from './art-builders-custom.js';

const ART_BUILDERS = {
  ...PLACE_ART_BUILDERS,
  ...LIFE_ART_BUILDERS,
  ...CULTURE_ART_BUILDERS,
  ...MORE_BUILDERS,
  ...EXTRA_BUILDERS,
  ...CUSTOM_BUILDERS
};

export const STRICT_SEA_ART_KEYS = new Set([
  'whale',
  'whale_shark',
  'dugong_manatee',
  'sea_turtle',
  'coral_reef',
  'blue_hole',
  'arabian_dhow',
  'caribbean_sail',
  'chinese_junk',
  'outrigger_canoe',
  'tall_schooner',
  'viking_longship'
]);

export const MARINE_ART_KEYS = new Set([
  ...STRICT_SEA_ART_KEYS,
  'gondola_boat',
  'nile_felucca',
  'wooden_canoe',
  'fishing_boat',
  'pelican_seabird',
  'puffin',
  'lighthouse_fjord'
]);

export const STRICT_LAND_ART_KEYS = new Set([
  'alpine_train',
  'shinkansen_train',
  'steam_train',
  'yellow_tram',
  'double_decker_bus',
  'cable_car',
  'dog_sled',
  'tuk_tuk',
  'scenic_bus',
  'vespa_scooter',
  'bengal_tiger',
  'bison',
  'brown_bear',
  'camel',
  'elephant',
  'fennec_fox',
  'forest_monkey',
  'giant_panda',
  'giant_tortoise',
  'giraffe',
  'gorilla_primate',
  'hippo',
  'horse_steed',
  'hyena_wilddog',
  'iberian_lynx',
  'jaguar',
  'kangaroo',
  'kiwi_bird',
  'koala',
  'lemur',
  'leopard_cheetah',
  'lion',
  'llama_alpaca',
  'moose',
  'mountain_ibex',
  'oryx_antelope',
  'polar_bear',
  'red_deer',
  'red_fox',
  'reindeer',
  'rhinoceros',
  'snow_leopard',
  'snow_monkey',
  'tapir_mammal',
  'argan_goat',
  'arctic_fox'
]);

export const ART_KEYS = Object.freeze(Object.keys(ART_BUILDERS));

export function resolveArtKey(rawKey) {
  const key = String(rawKey || '').trim().toLowerCase();
  if (ART_BUILDERS[key]) return key;
  return 'explorer_compass';
}

export function renderVignetteSvg(artKey, {
  ink = INK_PRIMARY,
  accent = '#CE6849',
  secondary = '#DFAB4F',
  size = 64,
  className = 'lw-art-svg'
} = {}) {
  const resolved = resolveArtKey(artKey);
  const builder = ART_BUILDERS[resolved] || ART_BUILDERS.explorer_compass;
  const inner = builder({ ink, accent, secondary });
  return `<svg class="${className}" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true" focusable="false">${inner}</svg>`;
}

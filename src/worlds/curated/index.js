// Unified Registry of All 119 Hand-Curated Living Country Worlds
// (Combined with the 78 bespoke regional packs = 197 / 197 hand-curated nations!)

import { CURATED_ASIA_24 } from './asia-24.js';
import { CURATED_EUROPE_22 } from './europe-22.js';
import { CURATED_AFRICA_WN_21 } from './africa-wn-21.js';
import { CURATED_AFRICA_ES_21 } from './africa-es-21.js';
import { CURATED_AMERICAS_23 } from './americas-23.js';
import { CURATED_OCEANIA_8 } from './oceania-8.js';

export const CURATED_119_WORLDS = {
  ...CURATED_ASIA_24,
  ...CURATED_EUROPE_22,
  ...CURATED_AFRICA_WN_21,
  ...CURATED_AFRICA_ES_21,
  ...CURATED_AMERICAS_23,
  ...CURATED_OCEANIA_8
};

export function getCuratedCountrySpec(iso2) {
  const code = String(iso2 || '').trim().toUpperCase();
  return CURATED_119_WORLDS[code] || null;
}

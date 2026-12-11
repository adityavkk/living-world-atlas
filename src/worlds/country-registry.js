// Central Modular Registry of Bespoke Handcrafted Living Country Worlds
// Aggregates 78 flagship bespoke country worlds authored across 7 disjoint regional modules.

import { EAST_ASIA_WORLDS } from './countries/east-asia.js';
import { SOUTH_WEST_ASIA_WORLDS } from './countries/south-west-asia.js';
import { WEST_SOUTH_EUROPE_WORLDS } from './countries/west-south-europe.js';
import { NORTH_EAST_EUROPE_WORLDS } from './countries/north-east-europe.js';
import { AFRICA_WORLDS } from './countries/africa.js';
import { AMERICAS_WORLDS } from './countries/americas.js';
import { OCEANIA_WORLDS } from './countries/oceania.js';

export const BESPOKE_COUNTRY_WORLDS = Object.freeze({
  ...EAST_ASIA_WORLDS,
  ...SOUTH_WEST_ASIA_WORLDS,
  ...WEST_SOUTH_EUROPE_WORLDS,
  ...NORTH_EAST_EUROPE_WORLDS,
  ...AFRICA_WORLDS,
  ...AMERICAS_WORLDS,
  ...OCEANIA_WORLDS
});

export function getBespokeCountryWorld(iso2) {
  const code = String(iso2 || '').trim().toUpperCase();
  return BESPOKE_COUNTRY_WORLDS[code] || null;
}

export function getBespokeCountryCount() {
  return Object.keys(BESPOKE_COUNTRY_WORLDS).length;
}

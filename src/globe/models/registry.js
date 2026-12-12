import * as forums from './city-forums.js';
import * as nile from './nile-quay.js';
import * as quarters from './city-quarters.js';
import * as bridges from './city-bridges.js';
import * as palaces from './city-palaces.js';
import * as living from './living-landscapes.js';
import * as regional from './regional-sites.js';
import * as coastal from './coastal-heritage.js';
import * as americas from './bespoke-americas.js';
import * as asia from './bespoke-asia.js';
import * as mena from './bespoke-mena.js';
import * as africa_oceania from './bespoke-africa-oceania.js';
import * as europe from './bespoke-europe.js';
import * as nature from './archetypes-nature.js';
import * as architecture from './archetypes-architecture.js';

export const BESPOKE_BUILDERS = {
  ...palaces.builders,
  ...bridges.builders,
  ...quarters.builders,
  ...forums.builders,
  ...nile.builders,
  ...regional.builders,
  ...living.builders,
  ...coastal.builders,
  ...americas.builders,
  ...asia.builders,
  ...mena.builders,
  ...africa_oceania.builders,
  ...europe.builders
};

export const ARCHETYPE_BUILDERS = {
  ...nature.builders,
  ...architecture.builders
};

export const REGIONAL_RULES = [
  ...palaces.rules,
  ...bridges.rules,
  ...quarters.rules,
  ...forums.rules,
  ...nile.rules,
  ...regional.rules,
  ...living.rules,
  ...coastal.rules,
  ...americas.rules,
  ...asia.rules,
  ...mena.rules,
  ...africa_oceania.rules,
  ...europe.rules
];

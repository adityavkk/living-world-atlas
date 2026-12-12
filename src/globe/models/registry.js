import * as royal from './city-royal.js';
import * as pacific from './pacific-sites.js';
import * as bran from './bran.js';
import * as clock from './clock-square.js';
import * as shores from './city-shores.js';
import * as hills from './city-hills.js';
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
  ...royal.builders,
  ...pacific.builders,
  ...palaces.builders,
  ...bridges.builders,
  ...quarters.builders,
  ...forums.builders,
  ...bran.builders,
  ...clock.builders,
  ...hills.builders,
  ...shores.builders,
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
  ...royal.rules,
  ...pacific.rules,
  ...palaces.rules,
  ...bridges.rules,
  ...quarters.rules,
  ...forums.rules,
  ...bran.rules,
  ...clock.rules,
  ...hills.rules,
  ...shores.rules,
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

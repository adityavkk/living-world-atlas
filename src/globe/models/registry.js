import * as americas from './bespoke-americas.js';
import * as asia from './bespoke-asia.js';
import * as mena from './bespoke-mena.js';
import * as africa_oceania from './bespoke-africa-oceania.js';
import * as europe from './bespoke-europe.js';
import * as nature from './archetypes-nature.js';
import * as architecture from './archetypes-architecture.js';

export const BESPOKE_BUILDERS = {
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
  ...americas.rules,
  ...asia.rules,
  ...mena.rules,
  ...africa_oceania.rules,
  ...europe.rules
];

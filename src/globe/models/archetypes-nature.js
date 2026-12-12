import { lutKaluts } from './lut-kaluts.js';
import { forestCrossing } from './forest-crossings.js';
import { rainforestDetails } from './rainforest-sites.js';
import { waterfallCanyon, coastalLighthouse } from './nature-cliffs.js';
import { desertArchDunes, saltFlatMirror, karstCaves, geothermalSprings } from './nature-geology.js';
import { baobabSavanna, rainforestCanopy } from './nature-groves.js';
import { glacierFjord, alpinePeak, volcanoPeak } from './nature-peaks.js';
import { coastalDunes, coralAtoll, lakeWetland } from './nature-shores.js';
import { terracedHills } from './nature-terraces.js';

export const builders = {
  glacier_fjord: glacierFjord,
  salt_flat_mirror: saltFlatMirror,
  karst_caves: karstCaves,
  volcano_peak: volcanoPeak,
  alpine_peak: alpinePeak,
  coastal_dunes: coastalDunes,
  coral_atoll: coralAtoll,
  waterfall_canyon: waterfallCanyon,
  desert_arch_dunes(ctx, options) {
    if (options?.form === 6) return lutKaluts(ctx);
    return desertArchDunes(ctx, options);
  },
  baobab_savanna: baobabSavanna,
  rainforest_canopy(ctx,options) {
    if (/nyungwe|lekki/i.test(ctx.landmark?.name)) return forestCrossing(ctx);
    rainforestCanopy(ctx,options);
    rainforestDetails(ctx);
  },
  coastal_lighthouse: coastalLighthouse,
  terraced_hills: terracedHills,
  lake_wetland: lakeWetland,
  geothermal_springs: geothermalSprings
};

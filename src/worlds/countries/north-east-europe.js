// Bespoke Museum-Storybook Living Country Worlds: Northern & Eastern Europe (12 Flagship Nations)
// Covers: IS, NO, SE, FI, DK, PL, CZ, HU, HR, RO, UA, RU
// Harmonized with the Shared Art Bible (LIVING_WORLDS_DESIGN.md) and exact ART_KEYS from art-library.js.

export const NORTH_EAST_EUROPE_WORLDS = {
  // =========================================================================
  // 1. ICELAND (IS)
  // =========================================================================
  IS: {
    iso2: 'IS',
    tagline: 'Glaciers, Geysers & Saga Shores',
    subtitle: 'Where volcanic fire meets Atlantic ice beneath ribbons of emerald aurora.',
    palette: {
      land: '#D6E4E2',
      landShade: '#A9C3C4',
      sea: '#B9D6DF',
      seaDeep: '#97BECA',
      accent: '#C95E48',
      secondary: '#499D96',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'aurora',
      birds: 'puffins',
      skyMood: 'nordic_twilight',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Denmark Strait', lat: 66.2, lon: -25.5, x: 0.16, y: 0.22, kind: 'sea', rotate: -18 },
      { text: 'North Atlantic Ocean', lat: 62.5, lon: -19, x: 0.56, y: 0.88, kind: 'sea', rotate: 0 },
      { text: 'Vatnajökull Ice Cap', lat: 64.4, lon: -16.8, x: 0.68, y: 0.64, kind: 'range', rotate: -8 },
      { text: 'Westfjords', lat: 65.8, lon: -22.5, x: 0.22, y: 0.30, kind: 'region', rotate: -12 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: 63.63, lon: -19.62, scale: 1.05 },
      { kind: 'mountain_chain', lat: 64.40, lon: -16.80, scale: 1.15 },
      { kind: 'volcano', lat: 65.03, lon: -16.75, scale: 0.95 },
      { kind: 'mountain_chain', lat: 65.85, lon: -22.80, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'North Atlantic Coastal Voyage',
        points: [[0.14, 0.62], [0.16, 0.34], [0.46, 0.18]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Ring Road Highland Crossing',
        points: [[0.24, 0.66], [0.56, 0.74], [0.80, 0.44]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['glacier_peak', 'cabin_mini', 'pine_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0x72e0c8
    },
    vignettes: [
      {
        id: 'is_thingvellir',
        category: 'landmark',
        art: 'mountain_valley',
        title: 'Þingvellir Rift Valley',
        pillTitle: 'Þingvellir Rift',
        localName: 'Þingvellir',
        lat: 64.26,
        lon: -21.13,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'In this dramatic basalt canyon where the North American and Eurasian tectonic plates drift apart, Icelanders founded the Alþingi outdoor assembly in 930 CE.',
        funFact: 'The plates at Þingvellir widen by roughly two centimeters every year, filling fissures like Silfra with crystal-clear glacial spring water.',
        photoHint: 'hero'
      },
      {
        id: 'is_gullfoss_geysir',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Geysir & Gullfoss',
        localName: 'Haukadalur',
        lat: 64.33,
        lon: -20.12,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Steaming mineral pools and the erupting Strokkur geyser hiss just uphill from Gullfoss, where the glacial Hvítá River plunges in two roaring golden tiers.',
        funFact: 'The English word "geyser" comes directly from Iceland’s Great Geysir, derived from the Old Norse verb geysa, meaning "to gush."',
        photoHint: null
      },
      {
        id: 'is_vatnajokull',
        category: 'landmark',
        art: 'glacier_ice',
        title: 'Vatnajökull & Jökulsárlón',
        pillTitle: 'Vatnajökull Ice',
        localName: 'Vatnajökull',
        lat: 64.05,
        lon: -16.18,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Europe’s largest ice cap by volume calves luminous blue icebergs into Jökulsárlón lagoon before they drift out onto black volcanic sands.',
        funFact: 'Beneath Vatnajökull’s thick frozen dome sleep several active volcanoes, including Grímsvötn and Bárðarbunga.',
        photoHint: null
      },
      {
        id: 'is_puffin',
        category: 'wildlife',
        art: 'puffin',
        title: 'Atlantic Puffin',
        localName: 'Lundi',
        lat: 65.50,
        lon: -24.53,
        interaction: 'hop',
        story: 'Each summer, millions of bright-billed puffins return to grassy sea cliffs like Látrabjarg in the Westfjords to dig burrows and raise a single chick.',
        funFact: 'Puffins beat their wings up to 400 times a minute in flight and can dive 60 meters underwater to catch sand eels.',
        photoHint: 'wildlife'
      },
      {
        id: 'is_whale',
        category: 'wildlife',
        art: 'whale',
        title: 'Húsavík Humpback Whales',
        pillTitle: 'Humpback Whales',
        localName: 'Hnúfubakur',
        lat: 66.05,
        lon: -17.34,
        interaction: 'hop',
        story: 'Nutrient-rich subarctic currents draw humpback, minke, and blue whales into Skjálfandi Bay off northern Iceland every summer.',
        funFact: 'Each humpback whale’s tail fluke carries a unique black-and-white pattern that marine biologists read like a fingerprint.',
        photoHint: null
      },
      {
        id: 'is_arctic_fox',
        category: 'wildlife',
        art: 'arctic_fox',
        title: 'Icelandic Arctic Fox',
        pillTitle: 'Arctic Fox',
        localName: 'Melrakki',
        lat: 66.40,
        lon: -22.50,
        interaction: 'hop',
        story: 'Iceland’s only native land mammal arrived across Ice Age sea ice and thrives today in the protected cliffs of Hornstrandir Nature Reserve.',
        funFact: 'White-morph Arctic foxes trade their summer brown coats for snowy winter fur that keeps them warm down to minus 50 degrees Celsius.',
        photoHint: null
      },
      {
        id: 'is_kjotsupa',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Kjötsúpa Lamb Soup',
        localName: 'Íslensk Kjötsúpa',
        lat: 64.15,
        lon: -21.94,
        interaction: 'steam',
        story: 'Simmered with free-roaming highland lamb, rutabaga, carrots, potatoes, and wild Arctic thyme, this hearty broth warms travelers after coastal gales.',
        funFact: 'Icelandic sheep graze freely on moss, birch, and wild herbs all summer before autumn’s communal Réttir sheep roundup.',
        photoHint: 'cuisine'
      },
      {
        id: 'is_rye_skyr',
        category: 'cuisine',
        art: 'smorrebrod_plate',
        title: 'Rúgbrauð & Skyr',
        localName: 'Hverabrauð',
        lat: 64.21,
        lon: -20.73,
        interaction: 'steam',
        story: 'Dense, malty dark rye bread is traditionally slow-baked in sealed pots buried in hot geothermal sand and paired with thick, cultured skyr.',
        funFact: 'Geothermal "hot-spring bread" takes about 24 hours underground to bake into a moist, slightly sweet loaf with no crust.',
        photoHint: null
      },
      {
        id: 'is_langspil',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Icelandic Langspil',
        localName: 'Langspil',
        lat: 65.68,
        lon: -18.09,
        interaction: 'music',
        story: 'This slender wooden drone zither was bowed during long winter evenings to accompany rímur epic ballads and fireside storytelling.',
        funFact: 'With one fretted melody string and two open drone strings, the langspil creates a shimmering harmonic hum tuned to ancient modal scales.',
        photoHint: null
      },
      {
        id: 'is_lopapeysa',
        category: 'festival',
        art: 'woven_rug',
        title: 'Lopapeysa Wool Craft',
        pillTitle: 'Lopapeysa Wool',
        localName: 'Íslensk Lopapeysa',
        lat: 63.42,
        lon: -19.01,
        interaction: 'confetti',
        story: 'Hand-knitted from dual-layered Icelandic wool with circular geometric yokes, lopapeysa sweaters celebrate coastal heritage and winter warmth.',
        funFact: 'Icelandic fleece combines water-repellent outer guard hairs (tog) with a cloud-soft insulating undercoat (þel).',
        photoHint: null
      },
      {
        id: 'is_laxness',
        category: 'figure',
        art: 'poet_writer',
        title: 'Halldór Laxness',
        localName: 'Gljúfrasteinn',
        lat: 64.19,
        lon: -21.56,
        interaction: 'glow',
        story: 'Winner of the 1955 Nobel Prize in Literature, Laxness renewed the medieval saga tradition with vivid novels like Independent People.',
        funFact: 'His white hillside home at Gljúfrasteinn in Mosfellsdalur remains preserved with his writing desk, library, and grand piano.',
        photoHint: null
      },
      {
        id: 'is_fishing_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Oak Coastal Trawler',
        localName: 'Eikarbátur',
        lat: 66.07,
        lon: -23.13,
        interaction: 'zoom',
        story: 'Sturdy painted oak boats built for North Atlantic swells have linked Iceland’s remote fjord harbors for generations, carrying fish, mail, and travelers.',
        funFact: 'Many historic wooden oak boats in Húsavík and Ísafjörður have been lovingly restored to sail quietly on whale-watching voyages.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 2. NORWAY (NO)
  // =========================================================================
  NO: {
    iso2: 'NO',
    tagline: 'Deep Fjords & Midnight Sun',
    subtitle: 'Carved glacial valleys, painted timber wharves, and Arctic coastal voyages.',
    palette: {
      land: '#ACC4AE',
      landShade: '#7F9E8A',
      sea: '#B9D3DC',
      seaDeep: '#99BAC8',
      accent: '#C65246',
      secondary: '#4B8C9C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'aurora',
      birds: 'gulls',
      skyMood: 'nordic_twilight',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Norwegian Sea', lat: 66, lon: 5.5, x: 0.18, y: 0.34, kind: 'sea', rotate: -26 },
      { text: 'North Sea', lat: 58.8, lon: 3.5, x: 0.16, y: 0.84, kind: 'sea', rotate: 0 },
      { text: 'Scandinavian Mountains', lat: 62.1, lon: 9.0, x: 0.48, y: 0.54, kind: 'range', rotate: -48 },
      { text: 'Finnmark Plateau', lat: 69.5, lon: 24.4, x: 0.78, y: 0.16, kind: 'region', rotate: -26 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 61.64, lon: 8.31, scale: 1.15 },
      { kind: 'mountain_chain', lat: 66.50, lon: 14.20, scale: 1.0 },
      { kind: 'forest_cluster', lat: 60.80, lon: 11.40, scale: 1.0 },
      { kind: 'mountain_chain', lat: 69.50, lon: 20.10, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'viking_longship',
        label: 'Hurtigruten Fjord Coastline',
        points: [[0.20, 0.80], [0.34, 0.52], [0.64, 0.22]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Bergen & Flåm Mountain Line',
        geoPoints: [[60.39, 5.32], [60.63, 6.41], [60.53, 8.21], [59.91, 10.75]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['snow_peak', 'pine_tree', 'cabin_mini', 'lantern_post'],
      coastCraft: 'viking_longship',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb35c
    },
    vignettes: [
      {
        id: 'no_geirangerfjord',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Geirangerfjord',
        localName: 'Geirangerfjorden',
        lat: 62.10,
        lon: 7.21,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Sheer granite walls plunge into emerald seawater as the Seven Sisters waterfalls cascade down from snow-dusted peaks and historic cliffside farms.',
        funFact: 'Carved by Ice Age glaciers, Geirangerfjord reaches depths of 260 meters while surrounding peaks tower over 1,500 meters above.',
        photoHint: 'hero'
      },
      {
        id: 'no_lofoten',
        category: 'landmark',
        art: 'lighthouse_fjord',
        title: 'Lofoten Archipelago',
        localName: 'Lofoten',
        lat: 68.21,
        lon: 13.88,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Jagged granite spires rise straight out of the Arctic sea above red timber rorbuer fishermen’s cabins perched on wooden stilts.',
        funFact: 'Warm Gulf Stream currents keep Lofoten’s winter temperatures far milder than almost anywhere else at 68 degrees north.',
        photoHint: null
      },
      {
        id: 'no_bryggen',
        category: 'landmark',
        art: 'harbor_wharf',
        title: 'Bryggen Wharf of Bergen',
        pillTitle: 'Bryggen Wharf',
        localName: 'Bryggen',
        lat: 60.40,
        lon: 5.32,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Ochre, crimson, and mustard-painted wooden merchant houses line Bergen’s harbor, preserving the bustling medieval Hanseatic trading quarter.',
        funFact: 'After fires, Bryggen was rebuilt using traditional notched-log joinery so its narrow alleys still echo 14th-century maritime life.',
        photoHint: null
      },
      {
        id: 'no_reindeer',
        category: 'wildlife',
        art: 'reindeer',
        title: 'Arctic Reindeer',
        localName: 'Boazu / Rein',
        lat: 69.30,
        lon: 23.60,
        interaction: 'hop',
        story: 'Across the tundra of Finnmark and the high plateau of Hardangervidda, reindeer migrate with the seasons, central to Indigenous Sámi pastoral culture.',
        funFact: 'Reindeer eyes shift from golden in summer to deep blue in winter, boosting sensitivity to dim polar twilight.',
        photoHint: 'wildlife'
      },
      {
        id: 'no_whale',
        category: 'wildlife',
        art: 'whale',
        title: 'Tromsø Fjord Orcas & Whales',
        pillTitle: 'Orcas & Whales',
        localName: 'Spekkhogger',
        lat: 69.65,
        lon: 18.96,
        interaction: 'hop',
        story: 'Each autumn and winter, vast shoals of herring enter northern Norwegian fjords, attracting pods of orcas and humpback whales beneath polar skies.',
        funFact: 'Tromsø lies 350 kilometers north of the Arctic Circle, welcoming both the midnight sun in summer and dancing auroras in winter.',
        photoHint: null
      },
      {
        id: 'no_brunost',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Brunost & Heart Waffles',
        pillTitle: 'Brunost & Waffles',
        localName: 'Brunost og Vafler',
        lat: 61.60,
        lon: 9.75,
        interaction: 'steam',
        story: 'Caramelized whey cheese from Gudbrandsdalen is shaved paper-thin with a Norwegian ostehøvel slicer over warm, cardamom-scented waffles.',
        funFact: 'Carpenter Thor Bjørklund patented the iconic cheese plane in Lillehammer in 1925 after modeling it on a woodworking plane.',
        photoHint: 'cuisine'
      },
      {
        id: 'no_farikal',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Skrei Cod & Fårikål',
        localName: 'Fårikål',
        lat: 67.28,
        lon: 14.40,
        interaction: 'steam',
        story: 'Winter’s migrating Arctic skrei cod and autumn’s slow-simmered lamb-and-cabbage fårikål celebrate Norway’s deep bond with sea and mountain pasture.',
        funFact: 'Norway’s dried stockfish from Lofoten was one of Europe’s earliest long-distance maritime exports, traded for over a thousand years.',
        photoHint: null
      },
      {
        id: 'no_hardingfele',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Hardanger Fiddle',
        localName: 'Hardingfele',
        lat: 60.35,
        lon: 6.50,
        interaction: 'music',
        story: 'Inlaid with mother-of-pearl and ink rosemaling, Norway’s national instrument adds four or five sympathetic understrings that ring with silvery resonance.',
        funFact: 'Traditional springar and halling folk dances follow hypnotic asymmetrical rhythms passed down by regional master fiddlers.',
        photoHint: null
      },
      {
        id: 'no_bunad',
        category: 'festival',
        art: 'woven_rug',
        title: 'Syttende Mai & Bunad',
        pillTitle: 'Syttende Mai',
        localName: '17. Mai',
        lat: 59.91,
        lon: 10.75,
        interaction: 'confetti',
        story: 'Every May 17, children’s brass-band parades fill streets across Norway in hand-embroidered wool bunad folk costumes pinned with silver sølje brooches.',
        funFact: 'More than 450 distinct regional bunad designs exist across Norway, each reflecting the floral embroidery of a specific valley or fjord.',
        photoHint: null
      },
      {
        id: 'no_munch',
        category: 'figure',
        art: 'artist_painter',
        title: 'Edvard Munch',
        localName: 'Oslo Fjord',
        lat: 59.92,
        lon: 10.77,
        interaction: 'glow',
        story: 'Pioneering expressionist painter Edvard Munch captured the glowing Nordic twilight and raw human emotion in masterpieces including The Scream.',
        funFact: 'Munch bequeathed over 1,100 paintings and 18,000 prints to the city of Oslo, now housed beside the harbor at the MUNCH museum.',
        photoHint: null
      },
      {
        id: 'no_amundsen',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Roald Amundsen',
        localName: 'Borge, Østfold',
        lat: 59.22,
        lon: 10.94,
        interaction: 'glow',
        story: 'Polar navigator Roald Amundsen mastered Inuit sledging and clothing techniques to sail the Northwest Passage and lead the first expedition to the South Pole in 1911.',
        funFact: 'Amundsen’s oak-hulled polar ship Fram ("Forward") was specially rounded so pack ice would lift it safely instead of crushing it.',
        photoHint: null
      },
      {
        id: 'no_longship',
        category: 'transport',
        art: 'viking_longship',
        title: 'Oseberg Viking Longship',
        pillTitle: 'Viking Longship',
        localName: 'Vikingskip',
        lat: 59.27,
        lon: 10.41,
        interaction: 'zoom',
        story: 'Clinker-built from overlapping oak planks, sleek Viking longships could cross the open North Atlantic or glide silently up shallow inland rivers.',
        funFact: 'Excavated near Tønsberg in 1904, the 9th-century Oseberg ship features intricately carved animal-head prows preserved in blue clay.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 3. SWEDEN (SE)
  // =========================================================================
  SE: {
    iso2: 'SE',
    tagline: 'Archipelagos, Birch Forests & Fika',
    subtitle: 'Sunlit red cottages, island-studded waters, and northern lights over Lapland.',
    palette: {
      land: '#BED1AE',
      landShade: '#90AC82',
      sea: '#BFD8DF',
      seaDeep: '#A0C2CE',
      accent: '#C85644',
      secondary: '#DFAB4F',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'snow',
      birds: 'gulls',
      skyMood: 'nordic_twilight',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Gulf of Bothnia', lat: 62.5, lon: 19.5, x: 0.78, y: 0.42, kind: 'sea', rotate: -18 },
      { text: 'Baltic Sea', lat: 57.5, lon: 19.5, x: 0.76, y: 0.80, kind: 'sea', rotate: 0 },
      { text: 'Kattegat', lat: 56.95, lon: 11.65, x: 0.16, y: 0.82, kind: 'sea', rotate: 68, maxDriftKm: 65 },
      { text: 'Lapland', lat: 66.8, lon: 18.5, x: 0.56, y: 0.20, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 67.85, lon: 18.50, scale: 1.1 },
      { kind: 'forest_cluster', lat: 62.40, lon: 15.80, scale: 1.05 },
      { kind: 'forest_cluster', lat: 57.50, lon: 14.80, scale: 0.95 },
      { kind: 'mountain_chain', lat: 63.40, lon: 13.00, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Inlandsbanan Boreal Railway',
        points: [[0.38, 0.72], [0.46, 0.48], [0.58, 0.22]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Stockholm & Gotland Ferry',
        points: [[0.62, 0.68], [0.66, 0.76], [0.60, 0.84]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['pine_tree', 'cabin_mini', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffbc62
    },
    vignettes: [
      {
        id: 'se_gamla_stan',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Gamla Stan & Royal Palace',
        pillTitle: 'Gamla Stan',
        localName: 'Gamla Stan',
        lat: 59.33,
        lon: 18.07,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Built across 14 islands where Lake Mälaren meets the Baltic Sea, Stockholm’s cobbled medieval heart glows with ochre and terracotta facades.',
        funFact: 'The Stockholm Archipelago stretches eastward into the Baltic with roughly 30,000 islands, islets, and granite skerries.',
        photoHint: 'hero'
      },
      {
        id: 'se_abisko',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Laponia & Abisko Valley',
        pillTitle: 'Abisko Valley',
        localName: 'Abisko / Ábeskovvu',
        lat: 68.35,
        lon: 18.83,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Framed by the iconic U-shaped Lapporten mountain pass, Abisko’s clear rain-shadow skies make it one of the finest places on Earth to watch the northern lights.',
        funFact: 'Sweden’s Allemansrätten ("Right of Public Access") invites everyone to hike, camp, and forage wild berries respectfully in nature.',
        photoHint: null
      },
      {
        id: 'se_visby',
        category: 'landmark',
        art: 'watchtower_keep',
        title: 'Visby Walled Town',
        localName: 'Visby, Gotland',
        lat: 57.64,
        lon: 18.30,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Ringed by a 3.4-kilometer limestone fortress wall with 44 medieval towers, Visby on Gotland Island blooms with climbing roses every summer.',
        funFact: 'Gotland’s coastal limestone sea stacks, called raukar, were sculpted by waves from ancient Silurian coral reefs.',
        photoHint: null
      },
      {
        id: 'se_moose',
        category: 'wildlife',
        art: 'moose',
        title: 'King of the Forest',
        localName: 'Älg',
        lat: 59.40,
        lon: 13.50,
        interaction: 'hop',
        story: 'Known as Skogens Konung, the towering European moose browses willow shoots and birch twigs across Sweden’s misty pine forests and lakeside meadows.',
        funFact: 'Sweden’s moose population is one of the densest in the world, and moose are strong swimmers capable of crossing wide lakes.',
        photoHint: 'wildlife'
      },
      {
        id: 'se_reindeer',
        category: 'wildlife',
        art: 'reindeer',
        title: 'Sápmi Reindeer Herds',
        pillTitle: 'Sápmi Reindeer',
        localName: 'Ren',
        lat: 67.85,
        lon: 20.22,
        interaction: 'hop',
        story: 'Across northern Sweden’s fells and birch forests, Indigenous Sámi herders guide reindeer along ancestral seasonal migration routes.',
        funFact: 'Both male and female reindeer grow antlers, and their broad cloven hooves click as they walk, helping herds stay together in blizzards.',
        photoHint: null
      },
      {
        id: 'se_fika',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Fika & Kanelbullar',
        localName: 'Fika',
        lat: 57.71,
        lon: 11.97,
        interaction: 'steam',
        story: 'More than a coffee break, fika is a cherished daily pause to slow down with friends over freshly brewed coffee and cardamom-spiced cinnamon buns.',
        funFact: 'Sweden even celebrates Cinnamon Bun Day (Kanelbullens dag) nationwide every October 4 with pearl-sugar-dusted swirls.',
        photoHint: 'cuisine'
      },
      {
        id: 'se_kottbullar',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Köttbullar & Lingonberries',
        pillTitle: 'Swedish Meatballs',
        localName: 'Husmanskost',
        lat: 55.60,
        lon: 13.00,
        interaction: 'steam',
        story: 'Classic Swedish home cooking pairs tender spiced meatballs and creamy gravy with tart wild lingonberries and crisp pickled cucumbers.',
        funFact: 'Wild lingonberries grow abundantly on Sweden’s forest floors and contain natural benzoic acid that helps preserve them through winter.',
        photoHint: null
      },
      {
        id: 'se_nyckelharpa',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Swedish Nyckelharpa',
        localName: 'Nyckelharpa',
        lat: 60.15,
        lon: 17.65,
        interaction: 'music',
        story: 'Played with a short bow while wooden keys press against the strings, the keyed fiddle of Uppland produces a radiant, harp-like shimmer.',
        funFact: 'A modern chromatic nyckelharpa has 16 strings in total—four bowed strings and 12 resonant sympathetic strings beneath them.',
        photoHint: null
      },
      {
        id: 'se_midsommar',
        category: 'festival',
        art: 'woven_rug',
        title: 'Midsommar & Dala Craft',
        pillTitle: 'Midsommar Craft',
        localName: 'Dalahäst',
        lat: 61.01,
        lon: 14.54,
        interaction: 'confetti',
        story: 'In Dalarna, artisans carve and hand-paint crimson wooden Dala horses with floral kurbits motifs, while villages raise flower-wreathed maypoles at Midsummer.',
        funFact: 'The iconic red color of Swedish timber cottages comes from copper-rich Falu Rödfärg mineral pigment mined in Falun since the 16th century.',
        photoHint: null
      },
      {
        id: 'se_hilma',
        category: 'figure',
        art: 'artist_painter',
        title: 'Hilma af Klint',
        localName: 'Adelsö',
        lat: 59.36,
        lon: 17.53,
        interaction: 'glow',
        story: 'Years before Kandinsky or Mondrian, Stockholm-born artist Hilma af Klint painted luminous, large-scale abstract canvases inspired by nature and geometry.',
        funFact: 'She asked that her radical paintings remain unseen until 20 years after her death, believing future generations would be ready for them.',
        photoHint: null
      },
      {
        id: 'se_lindgren',
        category: 'figure',
        art: 'poet_writer',
        title: 'Astrid Lindgren',
        localName: 'Vimmerby, Småland',
        lat: 57.67,
        lon: 15.86,
        interaction: 'glow',
        story: 'Growing up in red-barn Småland, beloved storyteller Astrid Lindgren created Pippi Longstocking and championed children’s rights and animal welfare.',
        funFact: 'Her books have been translated into more than 100 languages, making her one of the most widely read children’s authors in history.',
        photoHint: null
      },
      {
        id: 'se_inlandsbanan',
        category: 'transport',
        art: 'alpine_train',
        title: 'Inlandsbanan Rail Line',
        pillTitle: 'Inlandsbanan Rail',
        localName: 'Inlandsbanan',
        lat: 63.18,
        lon: 14.64,
        interaction: 'zoom',
        story: 'Stretching nearly 1,300 kilometers through Sweden’s forested heartland, the Inland Railway crosses the Arctic Circle past glistening lakes and reindeer pastures.',
        funFact: 'Conductors along the summer Inlandsbanan often slow down when reindeer wander onto the tracks and stop for lakeside fika breaks.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 4. FINLAND (FI)
  // =========================================================================
  FI: {
    iso2: 'FI',
    tagline: 'Thousand Lakes & Quiet Saunas',
    subtitle: 'Silver birches, labyrinthine blue lakes, and Lapland’s starry winter stillness.',
    palette: {
      land: '#B4CBB4',
      landShade: '#87A78F',
      sea: '#BCD8E1',
      seaDeep: '#9BBECA',
      accent: '#497DA6',
      secondary: '#D89C4E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'aurora',
      birds: 'gulls',
      skyMood: 'nordic_twilight',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Gulf of Bothnia', lat: 62.5, lon: 19.8, x: 0.20, y: 0.56, kind: 'sea', rotate: -14 },
      { text: 'Gulf of Finland', lat: 59.85, lon: 25.5, x: 0.44, y: 0.90, kind: 'sea', rotate: 0 },
      { text: 'Finnish Lakeland', lat: 62.2, lon: 27.8, x: 0.62, y: 0.72, kind: 'region', rotate: 0 },
      { text: 'Lapland', lat: 67.5, lon: 26.5, x: 0.54, y: 0.20, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 62.60, lon: 27.50, scale: 1.1 },
      { kind: 'forest_cluster', lat: 64.80, lon: 27.80, scale: 1.05 },
      { kind: 'mountain_chain', lat: 68.80, lon: 23.50, scale: 0.95 },
      { kind: 'forest_cluster', lat: 61.40, lon: 23.80, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Santa Claus Express to Lapland',
        points: [[0.44, 0.85], [0.46, 0.56], [0.54, 0.30]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Saimaa Steamboat & Archipelago',
        points: [[0.26, 0.82], [0.44, 0.88], [0.64, 0.78]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['pine_tree', 'cabin_mini', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0x78dfc6
    },
    vignettes: [
      {
        id: 'fi_suomenlinna',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Suomenlinna Sea Fortress',
        pillTitle: 'Suomenlinna Fort',
        localName: 'Suomenlinna',
        lat: 60.15,
        lon: 24.99,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Spanning six linked granite islands just outside Helsinki’s harbor, this 18th-century star fortress now welcomes ferry riders to grassy ramparts and artisans’ studios.',
        funFact: 'Today Suomenlinna is a living neighborhood where around 800 Helsinki residents live beside historic dry docks and stone bastions.',
        photoHint: 'hero'
      },
      {
        id: 'fi_rovaniemi',
        category: 'landmark',
        art: 'aurora_ribbon',
        title: 'Rovaniemi & Arctic Circle',
        pillTitle: 'Arctic Circle',
        localName: 'Napapiiri',
        lat: 66.50,
        lon: 25.73,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Where the Ounasjoki and Kemijoki rivers meet at the Arctic Circle, winter skies shimmer with green aurora curtains while summer nights stay bright with golden light.',
        funFact: 'Architect Alvar Aalto redesigned Rovaniemi’s postwar street plan in the shape of a reindeer’s antlers.',
        photoHint: null
      },
      {
        id: 'fi_saimaa',
        category: 'landmark',
        art: 'lake_basin',
        title: 'Lake Saimaa & Olavinlinna',
        pillTitle: 'Lake Saimaa',
        localName: 'Saimaa',
        lat: 61.86,
        lon: 28.90,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Three-towered Olavinlinna Castle rises on a rocky islet amid Lake Saimaa, Finland’s largest labyrinth of wooded islands and freshwater channels.',
        funFact: 'Finland counts roughly 188,000 lakes—about one lake for every 30 people—and Saimaa is home to the rare freshwater Saimaa ringed seal.',
        photoHint: null
      },
      {
        id: 'fi_reindeer',
        category: 'wildlife',
        art: 'reindeer',
        title: 'Lapland Reindeer',
        localName: 'Poro',
        lat: 68.90,
        lon: 27.02,
        interaction: 'hop',
        story: 'In northern Lapland, reindeer outnumber human residents and wander freely across lichen-carpeted fells and pine taiga.',
        funFact: 'Hollow insulating hairs trap warm air around a reindeer’s coat, letting it sleep comfortably on deep Arctic snow.',
        photoHint: 'wildlife'
      },
      {
        id: 'fi_brown_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Karelian Brown Bear',
        localName: 'Karhu',
        lat: 64.13,
        lon: 29.52,
        interaction: 'hop',
        story: 'Finland’s national animal roams the quiet spruce forests and peat bogs of Kainuu and North Karelia, foraging on bilberries, cloudberries, and roots.',
        funFact: 'In ancient Finnish folklore, the bear was revered so deeply that people called it by affectionate nicknames like Otso or Mesikämmen ("honey-paw").',
        photoHint: null
      },
      {
        id: 'fi_karjalanpiirakka',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Karjalanpiirakka Pies',
        pillTitle: 'Karelian Pies',
        localName: 'Karjalanpiirakka',
        lat: 62.60,
        lon: 29.76,
        interaction: 'steam',
        story: 'Hand-crimped thin rye crusts cradle creamy rice porridge, served warm from the oven with a generous spoonful of chopped egg butter (munavoi).',
        funFact: 'Originating in Karelia, Karjalanpiirakka holds European Traditional Speciality Guaranteed status for its distinctive pleated boat shape.',
        photoHint: 'cuisine'
      },
      {
        id: 'fi_lohikeitto',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Lohikeitto Salmon Soup',
        pillTitle: 'Salmon Soup',
        localName: 'Lohikeitto',
        lat: 60.45,
        lon: 22.27,
        interaction: 'steam',
        story: 'Velvety broth with tender Nordic salmon, waxy new potatoes, leeks, allspice, and fresh dill is a staple of market halls from Turku to Helsinki.',
        funFact: 'Finns also treasure summer’s wild golden cloudberries (lakka), picked from northern bogs and served warm with squeaky leipäjuusto cheese.',
        photoHint: null
      },
      {
        id: 'fi_kantele',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Finnish Kantele',
        localName: 'Kantele',
        lat: 63.55,
        lon: 23.69,
        interaction: 'music',
        story: 'Carved from alder or spruce, the crystalline plucked zither is Finland’s national instrument, celebrated every summer at the Kaustinen Folk Music Festival.',
        funFact: 'In the national epic Kalevala, the sage Väinämöinen crafts the very first kantele from the jawbone of a giant pike.',
        photoHint: null
      },
      {
        id: 'fi_sauna',
        category: 'festival',
        art: 'bonfire_solstice',
        title: 'Sauna & Juhannus Eve',
        pillTitle: 'Sauna & Juhannus',
        localName: 'Sauna & Juhannus',
        lat: 61.50,
        lon: 23.76,
        interaction: 'confetti',
        story: 'Wood-fired lakeside saunas and Midsummer bonfires bring families together to cast birch-scented steam (löyly) and plunge into cool northern lakes.',
        funFact: 'UNESCO inscribed Finnish sauna culture as Intangible Cultural Heritage; Finland has over three million saunas for 5.6 million people.',
        photoHint: null
      },
      {
        id: 'fi_tove',
        category: 'figure',
        art: 'artist_painter',
        title: 'Tove Jansson',
        localName: 'Pellinki',
        lat: 60.20,
        lon: 25.83,
        interaction: 'glow',
        story: 'Novelist, painter, and illustrator Tove Jansson created the philosophical Moominvalley stories, inspired by summers on rocky Gulf of Finland islands.',
        funFact: 'Jansson spent decades summering in a tiny wooden cabin on the windswept island of Klovharun, painting seascapes by kerosene lamp.',
        photoHint: null
      },
      {
        id: 'fi_sibelius',
        category: 'figure',
        art: 'musician_figure',
        title: 'Jean Sibelius',
        localName: 'Ainola, Järvenpää',
        lat: 60.45,
        lon: 25.09,
        interaction: 'glow',
        story: 'Composer Jean Sibelius wove the rustle of Finnish pines, swan flights, and Kalevala legends into symphonies and the stirring tone poem Finlandia.',
        funFact: 'His log-villa home Ainola beside Lake Tuusula was designed so he could hear nature’s quiet rhythms while composing.',
        photoHint: null
      },
      {
        id: 'fi_dogsled',
        category: 'transport',
        art: 'dog_sled',
        title: 'Lapland Husky Sled',
        localName: 'Koiravaljakko',
        lat: 67.80,
        lon: 24.80,
        interaction: 'zoom',
        story: 'Gliding silently over snow-packed taiga trails under pink polar twilight, sled teams carry travelers across Lapland’s frozen lakes and spruce forests.',
        funFact: 'In winter, Finns also zip across icy towns on potkukelkka—lightweight wooden kick-sleds with long steel runners.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 5. DENMARK (DK)
  // =========================================================================
  DK: {
    iso2: 'DK',
    tagline: 'Harbors, Cycling Lanes & Hygge',
    subtitle: 'Wind-swept chalk cliffs, storybook castles, and candlelit coastal towns.',
    palette: {
      land: '#CFDAA9',
      landShade: '#A2B77E',
      sea: '#BDDCE2',
      seaDeep: '#9EC5D0',
      accent: '#C84E44',
      secondary: '#E2AE4E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'North Sea', lat: 56.2, lon: 6.8, x: 0.14, y: 0.48, kind: 'sea', rotate: 0 },
      { text: 'Kattegat', lat: 56.90, lon: 11.45, x: 0.62, y: 0.36, kind: 'sea', rotate: -14, maxDriftKm: 65 },
      { text: 'Baltic Sea', lat: 54.8, lon: 13, x: 0.78, y: 0.84, kind: 'sea', rotate: 0 },
      { text: 'Jutland Peninsula', lat: 56.2, lon: 9.3, x: 0.36, y: 0.44, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 56.10, lon: 9.60, scale: 1.0 },
      { kind: 'sand_dunes', lat: 57.55, lon: 10.25, scale: 1.05 },
      { kind: 'forest_cluster', lat: 55.35, lon: 10.45, scale: 0.9 },
      { kind: 'forest_cluster', lat: 55.55, lon: 11.90, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'viking_longship',
        label: 'Kattegat Island Crossing',
        points: [[0.46, 0.38], [0.58, 0.56], [0.74, 0.64]],
        speed: 0.08,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Great Belt Intercity Rail',
        points: [[0.34, 0.64], [0.54, 0.68], [0.76, 0.64]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.8,
      propTypes: ['oak_tree', 'cottage_mini', 'pine_tree', 'lantern_post'],
      coastCraft: 'viking_longship',
      landCraft: null,
      nightLanternColor: 0xffb858
    },
    vignettes: [
      {
        id: 'dk_nyhavn',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Nyhavn Harbor',
        localName: 'Nyhavn, København',
        lat: 55.68,
        lon: 12.59,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Seventeenth-century gabled townhouses in ochre, coral, and sea-blue mirror themselves beside wooden tall ships moored along Copenhagen’s canal.',
        funFact: 'No point in Denmark lies more than 52 kilometers from the sea, giving the kingdom over 8,750 kilometers of coastline across 400+ islands.',
        photoHint: 'hero'
      },
      {
        id: 'dk_kronborg',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Kronborg Castle',
        localName: 'Kronborg Slot',
        lat: 56.04,
        lon: 12.62,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Guarding the narrow Øresund strait at Helsingør, this copper-spired Renaissance fortress inspired Shakespeare’s Elsinore in Hamlet.',
        funFact: 'In Kronborg’s vaulted casemates sits a stone statue of legendary hero Holger Danske, said to awaken if Denmark is ever in peril.',
        photoHint: null
      },
      {
        id: 'dk_skagen',
        category: 'landmark',
        art: 'lighthouse_fjord',
        title: 'Grenen & Skagen Light',
        pillTitle: 'Skagen Light',
        localName: 'Grenen, Skagen',
        lat: 57.74,
        lon: 10.65,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'At Denmark’s northernmost sandbar, waves from the Skagerrak and Kattegat seas collide visibly in foaming cross-currents beneath bright Nordic light.',
        funFact: 'In the late 1800s, the luminous reflection of dual seas drew the famous Skagen Painters colony to capture sunlit beach scenes.',
        photoHint: null
      },
      {
        id: 'dk_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Jutland White Stork',
        localName: 'Hvid Stork',
        lat: 55.33,
        lon: 8.76,
        interaction: 'hop',
        story: 'Around historic timber roofs in Ribe and southern Jutland marshes, returning white storks clatter their bills in spring to greet their mates.',
        funFact: 'Denmark’s Wadden Sea tidal flats host over 10 million migratory waterbirds each year, including dazzling "Black Sun" starling murmurations.',
        photoHint: 'wildlife'
      },
      {
        id: 'dk_porpoise',
        category: 'wildlife',
        art: 'whale',
        title: 'Belt Sea Harbour Porpoise',
        pillTitle: 'Harbour Porpoise',
        localName: 'Marsvin',
        lat: 55.47,
        lon: 8.45,
        interaction: 'hop',
        story: 'One of the world’s smallest whales, the shy harbour porpoise glides through Denmark’s straits and coastal shallows from the Wadden Sea to Lillebælt.',
        funFact: 'Lillebælt Nature Park protects one of the highest densities of harbour porpoises in northern Europe.',
        photoHint: null
      },
      {
        id: 'dk_smorrebrod',
        category: 'cuisine',
        art: 'smorrebrod_plate',
        title: 'Smørrebrød Open Sandwiches',
        pillTitle: 'Smørrebrød',
        localName: 'Smørrebrød',
        lat: 55.68,
        lon: 12.57,
        interaction: 'steam',
        story: 'Seeded dark rugbrød rye bread becomes a miniature culinary canvas topped with pickled herring, smoked salmon, fresh dill, radishes, and remoulade.',
        funFact: 'Traditional Danish lunch etiquette serves smørrebrød in a gentle order: fish first, then savory meats, and finally aged cheese.',
        photoHint: 'cuisine'
      },
      {
        id: 'dk_wienerbrod',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Wienerbrød & Kanelsnegle',
        pillTitle: 'Danish Pastries',
        localName: 'Wienerbrød',
        lat: 56.16,
        lon: 10.20,
        interaction: 'steam',
        story: 'Flaky, laminated butter pastries filled with vanilla custard, marzipan, or cardamom sugar scent neighborhood bakeries from Aarhus to Copenhagen.',
        funFact: 'Austrian bakers brought laminated dough techniques to Denmark in the 1850s, which Danish bakers enriched with extra butter and cardamom.',
        photoHint: null
      },
      {
        id: 'dk_fiddle',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Fanø Spillemand Fiddle',
        pillTitle: 'Fanø Fiddle',
        localName: 'Spillemand',
        lat: 55.44,
        lon: 8.40,
        interaction: 'music',
        story: 'On the breezy North Sea island of Fanø, folk fiddlers keep centuries-old maritime sønderhoning dance tunes alive in cozy timber inns.',
        funFact: 'Sailors returning to Fanø in the 18th century blended European dance melodies into a rhythmic three-beat coastal fiddle tradition.',
        photoHint: null
      },
      {
        id: 'dk_sankt_hans',
        category: 'festival',
        art: 'bonfire_solstice',
        title: 'Sankt Hans & Hygge',
        localName: 'Sankt Hans Aften',
        lat: 55.64,
        lon: 12.08,
        interaction: 'confetti',
        story: 'On Midsummer Eve, coastal communities gather around crackling shoreline bonfires to sing Holger Drachmann’s "Midsommervisen" as twilight lingers.',
        funFact: 'The Danish word hygge celebrates cozy togetherness—warm candlelight, homemade pastries, and unhurried conversation in every season.',
        photoHint: null
      },
      {
        id: 'dk_andersen',
        category: 'figure',
        art: 'poet_writer',
        title: 'Hans Christian Andersen',
        pillTitle: 'H. C. Andersen',
        localName: 'Odense',
        lat: 55.40,
        lon: 10.39,
        interaction: 'glow',
        story: 'Born in a yellow corner cottage in Odense, Andersen penned timeless fairy tales—from The Ugly Duckling to The Snow Queen—and cut intricate paper silhouettes.',
        funFact: 'Andersen carried a length of rope in his luggage on European travels and kept notebooks filled with witty hand-cut paper fairies and swans.',
        photoHint: null
      },
      {
        id: 'dk_bohr',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Niels Bohr',
        localName: 'København',
        lat: 55.70,
        lon: 12.57,
        interaction: 'glow',
        story: 'Nobel Prize-winning physicist Niels Bohr unlocked the quantum structure of the atom and turned Copenhagen into a global crossroads of scientific collaboration.',
        funFact: 'When awarded Denmark’s Order of the Elephant, Bohr designed his own coat of arms featuring the yin-yang symbol and the motto "Opposites are complementary."',
        photoHint: null
      },
      {
        id: 'dk_longship',
        category: 'transport',
        art: 'viking_longship',
        title: 'Roskilde Viking Ships',
        pillTitle: 'Viking Ships',
        localName: 'Skuldelev-skibene',
        lat: 55.65,
        lon: 12.08,
        interaction: 'zoom',
        story: 'Five 11th-century ships recovered from Roskilde Fjord showcase both swift warships and wide-bellied knarr cargo vessels that sailed the North Atlantic.',
        funFact: 'Boatbuilders at the Viking Ship Museum still craft full-scale reconstructions using traditional hand axes and wind-driven wool sails.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 6. POLAND (PL)
  // =========================================================================
  PL: {
    iso2: 'PL',
    tagline: 'Amber Coasts, Tatras & Primeval Woods',
    subtitle: 'Gothic brick castles, ancient bison forests, and vibrant folk artistry.',
    palette: {
      land: '#D2DCA9',
      landShade: '#A3B87E',
      sea: '#C3DBE0',
      seaDeep: '#A4C6D0',
      accent: '#C94C44',
      secondary: '#E0A84B',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Baltic Sea', lat: 55.2, lon: 17.5, x: 0.40, y: 0.12, kind: 'sea', rotate: 0 },
      { text: 'Vistula River', lat: 52.3, lon: 20.9, x: 0.56, y: 0.46, kind: 'river', rotate: -26 },
      { text: 'Tatra Mountains', lat: 49.3, lon: 19.95, x: 0.54, y: 0.90, kind: 'range', rotate: 0 },
      { text: 'Masurian Lakes', lat: 53.85, lon: 21.5, x: 0.68, y: 0.24, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 49.25, lon: 20.00, scale: 1.1 },
      { kind: 'forest_cluster', lat: 52.70, lon: 23.60, scale: 1.1 },
      { kind: 'forest_cluster', lat: 53.80, lon: 21.50, scale: 1.0 },
      { kind: 'mountain_chain', lat: 50.75, lon: 15.75, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Vistula Royal Rail Corridor',
        points: [[0.46, 0.22], [0.58, 0.52], [0.54, 0.80]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Gdańsk Amber Bay Sail',
        points: [[0.28, 0.16], [0.46, 0.19], [0.56, 0.17]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffae52
    },
    vignettes: [
      {
        id: 'pl_wawel',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Wawel Castle & Kraków',
        pillTitle: 'Wawel Castle',
        localName: 'Zamek Królewski na Wawelu',
        lat: 50.05,
        lon: 19.94,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Crowning a limestone hill above the Vistula River, Wawel’s Renaissance arcades overlook Kraków’s vast medieval Cloth Hall and St. Mary’s twin spires.',
        funFact: 'Every hour, a trumpeter plays the Hejnał Mariacki from St. Mary’s tower, stopping abruptly mid-note in memory of a medieval watchman.',
        photoHint: 'hero'
      },
      {
        id: 'pl_malbork',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Malbork Brick Castle',
        pillTitle: 'Malbork Castle',
        localName: 'Zamek w Malborku',
        lat: 54.04,
        lon: 19.03,
        landmarkIndex: 5,
        interaction: 'sparkle',
        story: 'Rising in warm red masonry beside the Nogat River, Malbork is the largest brick castle in the world by land area, with vaulted halls and drawbridges.',
        funFact: 'Medieval master builders fired an estimated 30 million handmade clay bricks to complete Malbork’s three fortified courtyards.',
        photoHint: null
      },
      {
        id: 'pl_tatras',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Morskie Oko & High Tatras',
        pillTitle: 'High Tatras',
        localName: 'Tatry Wysokie',
        lat: 49.20,
        lon: 20.07,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'Mirror-still glacial lake Morskie Oko ("Eye of the Sea") reflects Poland’s highest alpine granite peaks and the carved timber chalets of Zakopane.',
        funFact: 'Highland Goral shepherds still smoke spindle-shaped oscypek sheep cheese over pine fires in seasonal mountain huts called bacówki.',
        photoHint: null
      },
      {
        id: 'pl_bison',
        category: 'wildlife',
        art: 'bison',
        title: 'European Bison',
        localName: 'Żubr',
        lat: 52.70,
        lon: 23.85,
        interaction: 'hop',
        story: 'Europe’s heaviest land mammal strides through the ancient oaks and hornbeams of Białowieża Primeval Forest, one of the continent’s last old-growth woodlands.',
        funFact: 'Thanks to a century-long conservation triumph led from Poland, the European bison recovered from near extinction to thousands of wild animals.',
        photoHint: 'wildlife'
      },
      {
        id: 'pl_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Polish White Stork',
        localName: 'Bocian Biały',
        lat: 53.45,
        lon: 22.65,
        interaction: 'hop',
        story: 'Every spring, white storks return from sub-Saharan Africa to build towering twig nests atop village barns and river meadows across Podlasie and Masuria.',
        funFact: 'Poland hosts one of the largest breeding populations of white storks in the world, widely cherished as a symbol of good fortune.',
        photoHint: null
      },
      {
        id: 'pl_pierogi',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Hand-Pinched Pierogi',
        pillTitle: 'Polish Pierogi',
        localName: 'Pierogi',
        lat: 50.06,
        lon: 19.94,
        interaction: 'steam',
        story: 'Tender crescent dumplings are crimped by hand around potato and farmer’s cheese, wild forest mushrooms, or summer blueberries and sweet cream.',
        funFact: 'Every August, Kraków hosts a joyous Pierogi Festival where home cooks and chefs compete for the Golden Pieróg trophy.',
        photoHint: 'cuisine'
      },
      {
        id: 'pl_zurek',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Żurek Rye Soup',
        localName: 'Żurek',
        lat: 52.41,
        lon: 16.93,
        interaction: 'steam',
        story: 'Tangy fermented rye sourdough starter gives this fragrant soup its velvety depth, seasoned with marjoram, garlic, and served in a crusty bread bowl.',
        funFact: 'Fermenting the zakwas rye starter takes three to five days on a warm kitchen counter, giving every Polish family its own signature flavor.',
        photoHint: null
      },
      {
        id: 'pl_suka',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Suka Biłgorajska Fiddle',
        pillTitle: 'Suka Fiddle',
        localName: 'Suka Biłgorajska',
        lat: 50.54,
        lon: 22.72,
        interaction: 'music',
        story: 'Held upright on the knee and played by touching the strings from the side with the fingernails, this historic Polish fiddle sings with a haunting, lyrical tone.',
        funFact: 'Rediscovered from 19th-century watercolor drawings, the Suka was lovingly reconstructed by Polish luthiers and now shines in folk ensembles.',
        photoHint: null
      },
      {
        id: 'pl_boleslawiec',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Bolesławiec Pottery',
        localName: 'Ceramika Bolesławiecka',
        lat: 51.26,
        lon: 15.56,
        interaction: 'confetti',
        story: 'Artisans in Lower Silesia hand-stamp stoneware mugs and platters with cobalt-blue peacock eyes, blossoms, and stars before glazing them to a warm shine.',
        funFact: 'Poland’s vibrant illustration heritage also gave the world Aleksandra & Daniel Mizieliński’s beloved picture atlas Maps—the very spirit of this storybook map!',
        photoHint: null
      },
      {
        id: 'pl_curie',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Marie Skłodowska-Curie',
        pillTitle: 'Marie Curie',
        localName: 'Warszawa',
        lat: 52.25,
        lon: 21.01,
        interaction: 'glow',
        story: 'Born in Warsaw, physicist and chemist Maria Skłodowska-Curie pioneered research on radioactivity and became the first person to win two Nobel Prizes.',
        funFact: 'She named her first newly discovered element polonium in honor of her homeland, Poland.',
        photoHint: null
      },
      {
        id: 'pl_chopin',
        category: 'figure',
        art: 'musician_figure',
        title: 'Frédéric Chopin',
        localName: 'Żelazowa Wola',
        lat: 52.26,
        lon: 20.32,
        interaction: 'glow',
        story: 'Composer Fryderyk Chopin transformed Polish folk mazurkas and polonaises into poetic piano works cherished in concert halls worldwide.',
        funFact: 'Every summer Sunday, free open-air piano recitals ring out beneath the weeping willows of Warsaw’s Łazienki Park.',
        photoHint: null
      },
      {
        id: 'pl_gdansk_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Gdańsk Baltic Vessel',
        pillTitle: 'Gdańsk Vessel',
        localName: 'Port Gdański',
        lat: 54.35,
        lon: 18.65,
        interaction: 'zoom',
        story: 'For centuries, wooden merchant ships and coastal boats sailed past Gdańsk’s medieval timber harbor crane, trading golden Baltic amber and grain.',
        funFact: 'Gdańsk’s 15th-century Żuraw crane was powered by giant human-walked wooden treadwheels and could hoist four tons of cargo.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 7. CZECHIA (CZ)
  // =========================================================================
  CZ: {
    iso2: 'CZ',
    tagline: 'Hundred Spires & Bohemian Woods',
    subtitle: 'Fairy-tale river bends, crystal glassworks, and symphonies echoing over cobbles.',
    palette: {
      land: '#D4DCA6',
      landShade: '#A6B87C',
      sea: '#C8DFDF',
      seaDeep: '#AECBD2',
      accent: '#C85442',
      secondary: '#DDA84A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Vltava River', lat: 49.7, lon: 14.4, x: 0.38, y: 0.56, kind: 'river', rotate: -68 },
      { text: 'Bohemian Forest', lat: 49.1, lon: 13.5, x: 0.22, y: 0.72, kind: 'range', rotate: 34 },
      { text: 'Krkonoše Mountains', lat: 50.68, lon: 15.65, x: 0.52, y: 0.18, kind: 'range', rotate: 12 },
      { text: 'South Moravia', lat: 49, lon: 16.8, x: 0.74, y: 0.74, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 50.74, lon: 15.74, scale: 1.05 },
      { kind: 'forest_cluster', lat: 49.05, lon: 13.55, scale: 1.1 },
      { kind: 'mountain_chain', lat: 50.08, lon: 17.23, scale: 0.95 },
      { kind: 'forest_cluster', lat: 49.25, lon: 15.80, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'yellow_tram',
        label: 'Bohemia to Moravia Rail',
        points: [[0.24, 0.44], [0.44, 0.46], [0.76, 0.66]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffb356
    },
    vignettes: [
      {
        id: 'cz_prague',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Prague Castle & Charles Bridge',
        pillTitle: 'Prague & Bridge',
        localName: 'Pražský hrad',
        lat: 50.09,
        lon: 14.41,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Thirty Baroque statues line 14th-century Charles Bridge across the Vltava River, leading up to the spires of St. Vitus Cathedral and Prague Castle.',
        funFact: 'Prague’s Old Town Astronomical Clock has ticked since 1410, making it the oldest astronomical clock in the world still in operation.',
        photoHint: 'hero'
      },
      {
        id: 'cz_krumlov',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Český Krumlov',
        localName: 'Český Krumlov',
        lat: 48.81,
        lon: 14.32,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Tucked inside a horseshoe bend of the Vltava, this pastel Renaissance town is crowned by a cliffside castle with a painted tower and Baroque theater.',
        funFact: 'Český Krumlov’s 1766 Castle Theatre still preserves its original wooden stage machinery, painted backdrops, and candle-lit footlights.',
        photoHint: null
      },
      {
        id: 'cz_kutna_hora',
        category: 'landmark',
        art: 'dome_cathedral',
        title: 'St. Barbara’s Cathedral',
        pillTitle: 'St. Barbara Church',
        localName: 'Kutná Hora',
        lat: 49.94,
        lon: 15.26,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Soaring tent-shaped Gothic roofs and flying buttresses honor Saint Barbara, patron of the silver miners who made medieval Kutná Hora prosperous.',
        funFact: 'Czechia has one of Europe’s highest densities of preserved castles and châteaux—more than 2,000 across Bohemia and Moravia.',
        photoHint: null
      },
      {
        id: 'cz_lynx',
        category: 'wildlife',
        art: 'iberian_lynx',
        title: 'Šumava Eurasian Lynx',
        pillTitle: 'Eurasian Lynx',
        localName: 'Rys Ostrovid',
        lat: 49.02,
        lon: 13.52,
        interaction: 'hop',
        story: 'Tufted-eared Eurasian lynx pad silently through the mossy spruce-and-beech wilderness of Šumava National Park along the Bohemian Forest.',
        funFact: 'Reintroduced in the 1980s, the elusive lynx can spot a mouse 75 meters away and leap silently over snowdrifts on wide furry paws.',
        photoHint: 'wildlife'
      },
      {
        id: 'cz_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Třeboň Pond Storks',
        localName: 'Čáp Bílý',
        lat: 49.00,
        lon: 14.77,
        interaction: 'hop',
        story: 'South Bohemia’s centuries-old network of tree-lined fishponds around Třeboň shelters nesting white storks, herons, and white-tailed eagles.',
        funFact: 'Rožmberk Pond near Třeboň, engineered in the late 1500s, is the largest historic carp pond in Central Europe.',
        photoHint: null
      },
      {
        id: 'cz_svickova',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Svíčková & Dumplings',
        pillTitle: 'Svíčková Stew',
        localName: 'Svíčková na smetaně',
        lat: 50.08,
        lon: 14.44,
        interaction: 'steam',
        story: 'Silky roasted root-vegetable and cream sauce served with pillowy steamed bread dumplings (knedlíky) and tart cranberry compote anchors Czech Sunday feasts.',
        funFact: 'Bohemian cooks also craft sweet fruit dumplings (ovocné knedlíky) filled with whole summer plums or apricots dusted with poppy seeds.',
        photoHint: 'cuisine'
      },
      {
        id: 'cz_kolace',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Moravian Koláče',
        localName: 'Koláče',
        lat: 49.19,
        lon: 16.61,
        interaction: 'steam',
        story: 'Pillowy golden yeast pastries are dimpled in the center and filled with sweet farmer’s cheese, spiced plum lekvar, or nutty poppy-seed paste.',
        funFact: 'In Moravian villages, wedding koláče are baked in intricate miniature rounds and shared with neighbors as festive invitations.',
        photoHint: null
      },
      {
        id: 'cz_cimbal',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Moravian Cimbál',
        localName: 'Cimbál',
        lat: 49.07,
        lon: 17.46,
        interaction: 'music',
        story: 'Struck with cotton-wrapped wooden hammers, the hammered dulcimer sparkles at the heart of South Moravian wine-cellar folk ensembles.',
        funFact: 'Alongside the cimbál, Czech folk music treasures the Bohemian dudy bagpipes, which often feature a hand-carved goat’s head.',
        photoHint: null
      },
      {
        id: 'cz_masopust',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Masopust & Crystal Craft',
        pillTitle: 'Masopust Craft',
        localName: 'Masopust',
        lat: 49.76,
        lon: 15.91,
        interaction: 'confetti',
        story: 'Before spring arrives, joyful masked Masopust processions parade through Hlinsko villages with music and doughnuts, celebrating centuries of folk craft and glassmaking.',
        funFact: 'Bohemian hand-blown crystal glassworks have been celebrated across Europe since the 13th century, and UNESCO honors the Hlinsko Masopust.',
        photoHint: null
      },
      {
        id: 'cz_dvorak',
        category: 'figure',
        art: 'musician_figure',
        title: 'Antonín Dvořák',
        localName: 'Nelahozeves',
        lat: 50.26,
        lon: 14.30,
        interaction: 'glow',
        story: 'Inspired by Bohemian folk dances and birdsong, composer Antonín Dvořák wrote the exuberant Slavonic Dances and the beloved New World Symphony.',
        funFact: 'Dvořák was famously fascinated by steam locomotives and spent free afternoons in Prague noting train numbers at the railway station.',
        photoHint: null
      },
      {
        id: 'cz_mucha',
        category: 'figure',
        art: 'artist_painter',
        title: 'Alphonse Mucha',
        localName: 'Ivančice, Morava',
        lat: 49.10,
        lon: 16.38,
        interaction: 'glow',
        story: 'Moravian-born painter and decorative artist Alphonse Mucha defined Art Nouveau with flowing botanical lines, pastel halos, and his monumental Slav Epic canvases.',
        funFact: 'Mucha designed the first postage stamps, banknotes, and stained-glass window in St. Vitus Cathedral for the newly independent Czechoslovakia.',
        photoHint: null
      },
      {
        id: 'cz_tram',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Prague Historic Tram',
        pillTitle: 'Prague Tram',
        localName: 'Tramvaj č. 22',
        lat: 50.08,
        lon: 14.42,
        interaction: 'zoom',
        story: 'Ringing its brass bell through curving Old Town lanes, Prague’s scenic Tram 22 climbs past baroque churches all the way up to Prague Castle.',
        funFact: 'Prague’s electric tram network has carried passengers since 1891 and remains one of the most extensive and reliable in Europe.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 8. HUNGARY (HU)
  // =========================================================================
  HU: {
    iso2: 'HU',
    tagline: 'Danube Bridges, Spas & Puszta',
    subtitle: 'Golden riverside domes, paprika-scented kitchens, and sweeping grassy plains.',
    palette: {
      land: '#DFD49F',
      landShade: '#B6AC75',
      sea: '#C4DCE0',
      seaDeep: '#A8C6CE',
      accent: '#C94B3E',
      secondary: '#5C9878',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Danube River', lat: 47, lon: 18.95, x: 0.48, y: 0.56, kind: 'river', rotate: -78 },
      { text: 'Lake Balaton', lat: 46.85, lon: 17.75, x: 0.28, y: 0.64, kind: 'region', rotate: -22 },
      { text: 'Great Puszta Plain', lat: 47.4, lon: 20.8, x: 0.72, y: 0.52, kind: 'region', rotate: 0 },
      { text: 'Tokaj Hills', lat: 48.2, lon: 21.35, x: 0.76, y: 0.22, kind: 'range', rotate: -14 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 47.90, lon: 20.40, scale: 1.0 },
      { kind: 'mountain_chain', lat: 47.88, lon: 20.00, scale: 0.95 },
      { kind: 'forest_cluster', lat: 46.90, lon: 17.60, scale: 0.95 },
      { kind: 'forest_cluster', lat: 46.15, lon: 18.25, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'yellow_tram',
        label: 'Danube Embankment Tram No. 2',
        points: [[0.32, 0.56], [0.49, 0.44], [0.68, 0.46]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.85,
      propTypes: ['oak_tree', 'cottage_mini', 'olive_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffb84d
    },
    vignettes: [
      {
        id: 'hu_parliament',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Parliament & Buda Castle',
        pillTitle: 'Buda & Parliament',
        localName: 'Országház',
        lat: 47.51,
        lon: 19.05,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Rising in creamy limestone lacework along the Danube, Budapest’s Neo-Gothic Parliament faces hilltop Buda Castle across the iron lions of the Chain Bridge.',
        funFact: 'More than 120 natural thermal springs bubble beneath Budapest, feeding historic bathhouses like Széchenyi and Gellért.',
        photoHint: 'hero'
      },
      {
        id: 'hu_balaton',
        category: 'landmark',
        art: 'lake_basin',
        title: 'Lake Balaton & Tihany',
        pillTitle: 'Lake Balaton',
        localName: 'Balaton',
        lat: 46.91,
        lon: 17.89,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Known as the "Hungarian Sea," Central Europe’s largest lake shimmers turquoise below the lavender-scented Tihany Peninsula and its 11th-century abbey.',
        funFact: 'Tihany’s 1055 abbey founding charter contains the earliest surviving written sentences in the Hungarian language.',
        photoHint: null
      },
      {
        id: 'hu_hortobagy',
        category: 'landmark',
        art: 'horse_steed',
        title: 'Hortobágy Great Puszta',
        pillTitle: 'Great Puszta',
        localName: 'Hortobágyi Puszta',
        lat: 47.58,
        lon: 21.15,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Across Europe’s largest unbroken natural grassland, the iconic Nine-Arch Bridge spans sleepy wetlands where csikós herders tend grey cattle and Racka sheep.',
        funFact: 'Hortobágy is an International Dark Sky Park where wide flat horizons reveal brilliant starry skies without city glare.',
        photoHint: null
      },
      {
        id: 'hu_crane',
        category: 'wildlife',
        art: 'red_crowned_crane',
        title: 'Hortobágy Autumn Cranes',
        pillTitle: 'Autumn Cranes',
        localName: 'Daru',
        lat: 47.58,
        lon: 21.18,
        interaction: 'hop',
        story: 'Every autumn, over 150,000 Eurasian cranes pause on the Hortobágy wetlands, filling sunset skies with trumpeting calls and V-shaped ribbons.',
        funFact: 'Hungary’s plains also shelter the great bustard—one of the heaviest flying birds in the world.',
        photoHint: 'wildlife'
      },
      {
        id: 'hu_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Gemenc Danube Storks',
        pillTitle: 'Danube Storks',
        localName: 'Fehér Gólya',
        lat: 46.23,
        lon: 18.88,
        interaction: 'hop',
        story: 'In the lush willow-and-oak floodplain forest of Gemenc along the lower Danube, both white and rare black storks forage along oxbow channels.',
        funFact: 'Hungarian villages often install elevated wooden wheel platforms on poles to welcome returning storks safely each spring.',
        photoHint: null
      },
      {
        id: 'hu_gulyas',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Hungarian Gulyás',
        localName: 'Gulyásleves',
        lat: 46.25,
        lon: 20.14,
        interaction: 'steam',
        story: 'Slow-cooked in a bogrács kettle over open embers, authentic gulyás is a fragrant soup of beef, onions, potatoes, caraway, and sweet Szeged red paprika.',
        funFact: 'The word gulyás originally meant "cattle herder"—named for the plainsmen who cooked this hearty meal under open skies.',
        photoHint: 'cuisine'
      },
      {
        id: 'hu_kurtoskalacs',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Kürtőskalács Chimney Cake',
        pillTitle: 'Chimney Cake',
        localName: 'Kürtőskalács',
        lat: 47.90,
        lon: 20.38,
        interaction: 'steam',
        story: 'Ribbons of sweet yeast dough are wound around wooden cylinders, turned over glowing charcoal until caramelized, and rolled in cinnamon or crushed walnuts.',
        funFact: 'When slipped off the wooden spit, warm steam rises straight through the hollow spiral center—giving "chimney cake" its playful name.',
        photoHint: null
      },
      {
        id: 'hu_cimbalom',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Concert Cimbalom',
        localName: 'Cimbalom',
        lat: 47.50,
        lon: 19.05,
        interaction: 'music',
        story: 'Invented in its modern grand concert form in Budapest in 1874, the pedal-damped cimbalom cascades with dazzling tremolos in both folk csárdás and symphonies.',
        funFact: 'Instrument maker József Schunda added sturdy legs and a damper pedal to the folk dulcimer, captivating composers like Franz Liszt and Zoltán Kodály.',
        photoHint: null
      },
      {
        id: 'hu_busojaras',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Busójárás & Kalocsa Craft',
        pillTitle: 'Busójárás Craft',
        localName: 'Busójárás, Mohács',
        lat: 45.99,
        lon: 18.68,
        interaction: 'confetti',
        story: 'In late winter, Mohács erupts with hand-carved willow masks, sheepskin cloaks, wooden clappers, and bonfires to chase away the cold and welcome spring.',
        funFact: 'Nearby Kalocsa is famed for dazzling hand-painted floral embroidery and folk murals blooming with red paprika and forget-me-nots.',
        photoHint: null
      },
      {
        id: 'hu_bartok',
        category: 'figure',
        art: 'musician_figure',
        title: 'Béla Bartók',
        localName: 'Budapest',
        lat: 47.52,
        lon: 19.01,
        interaction: 'glow',
        story: 'Pioneering composer and ethnomusicologist Béla Bartók traveled rural villages with an Edison wax-cylinder recorder, preserving thousands of folk melodies.',
        funFact: 'Bartók’s Mikrokosmos piano pieces guide young musicians from simple five-finger folk tunes to sparkling modern rhythms.',
        photoHint: null
      },
      {
        id: 'hu_rubik',
        category: 'figure',
        art: 'architect_draft',
        title: 'Ernő Rubik',
        localName: 'Budapest',
        lat: 47.49,
        lon: 19.06,
        interaction: 'glow',
        story: 'Architecture professor Ernő Rubik invented his twisting 3D geometric puzzle in Budapest in 1974 to help students visualize spatial movement.',
        funFact: 'Called the Bűvös Kocka ("Magic Cube") in Hungary, Rubik’s Cube has over 43 quintillion possible color combinations.',
        photoHint: null
      },
      {
        id: 'hu_tram',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Danube Yellow Tram No. 2',
        pillTitle: 'Yellow Tram No. 2',
        localName: '2-es Villamos',
        lat: 47.50,
        lon: 19.04,
        interaction: 'zoom',
        story: 'Gliding right beside the Pest riverbank, Budapest’s sunlit yellow Tram 2 frames nonstop views of bridges, Gellért Hill, and the illuminated Parliament.',
        funFact: 'Budapest also opened continental Europe’s very first electric underground railway—the yellow-tiled Millennium Line M1—in 1896.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 9. CROATIA (HR)
  // =========================================================================
  HR: {
    iso2: 'HR',
    tagline: 'Adriatic Isles & Limestone Falls',
    subtitle: 'Sun-bleached walled harbors, emerald karst lakes, and cypress-scented coasts.',
    palette: {
      land: '#E6D6A9',
      landShade: '#C2B57D',
      sea: '#B8DCE3',
      seaDeep: '#96C6D4',
      accent: '#CE5E44',
      secondary: '#4393A5',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'swallows',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Adriatic Sea', lat: 43.2, lon: 15.2, x: 0.28, y: 0.72, kind: 'sea', rotate: 38 },
      { text: 'Dinaric Alps', lat: 44.5, lon: 15.5, x: 0.44, y: 0.56, kind: 'range', rotate: 36 },
      { text: 'Dalmatian Islands', lat: 43.65, lon: 16.55, x: 0.50, y: 0.80, kind: 'region', rotate: 32 },
      { text: 'Slavonia Plains', lat: 45.5, lon: 18.2, x: 0.74, y: 0.30, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 44.50, lon: 15.20, scale: 1.05 },
      { kind: 'forest_cluster', lat: 45.45, lon: 17.50, scale: 1.0 },
      { kind: 'mountain_chain', lat: 43.35, lon: 17.05, scale: 0.95 },
      { kind: 'forest_cluster', lat: 45.35, lon: 14.00, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Dalmatian Island Sail',
        points: [[0.24, 0.42], [0.46, 0.68], [0.70, 0.88]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['cypress_tree', 'olive_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffb35c
    },
    vignettes: [
      {
        id: 'hr_dubrovnik',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Walled City of Dubrovnik',
        pillTitle: 'Dubrovnik Walls',
        localName: 'Dubrovnik',
        lat: 42.64,
        lon: 18.11,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Terracotta roofs and polished limestone streets glow inside two kilometers of sea-washed medieval ramparts overlooking the sparkling Adriatic.',
        funFact: 'Historically known as the Republic of Ragusa, Dubrovnik opened one of Europe’s earliest pharmacies inside its Franciscan monastery in 1317.',
        photoHint: 'hero'
      },
      {
        id: 'hr_plitvice',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Plitvice Lakes',
        localName: 'Plitvička Jezera',
        lat: 44.88,
        lon: 15.62,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Sixteen terraced lakes spill into one another over natural travertine barriers, shifting from aquamarine to emerald beneath beech-wood walkways.',
        funFact: 'Living moss and mineral-rich water continuously build Plitvice’s travertine waterfalls by about one centimeter each year.',
        photoHint: null
      },
      {
        id: 'hr_pula',
        category: 'landmark',
        art: 'colosseum',
        title: 'Pula Roman Arena',
        localName: 'Pulska Arena',
        lat: 44.87,
        lon: 13.85,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Built from pale Istrian limestone in the 1st century CE, Pula’s elliptical amphitheatre still stands complete with all four exterior towers beside the harbor.',
        funFact: 'Today the open-air arena hosts summer concerts and the Pula Film Festival under Mediterranean stars.',
        photoHint: null
      },
      {
        id: 'hr_dolphin',
        category: 'wildlife',
        art: 'whale',
        title: 'Lošinj Bottlenose Dolphins',
        pillTitle: 'Lošinj Dolphins',
        localName: 'Dobri Dupin',
        lat: 44.53,
        lon: 14.47,
        interaction: 'hop',
        story: 'A resident community of roughly 200 bottlenose dolphins leaps and hunts in the clear turquoise channels around the Kvarner islands of Cres and Lošinj.',
        funFact: 'Croatia’s Adriatic coast counts more than 1,200 islands, islets, and reefs sheltering vibrant seagrass meadows.',
        photoHint: 'wildlife'
      },
      {
        id: 'hr_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Velebit Brown Bear',
        localName: 'Smeđi Medvjed',
        lat: 44.82,
        lon: 15.14,
        interaction: 'hop',
        story: 'In the rugged limestone peaks and beech forests of the Velebit mountain range, wild brown bears, wolves, and lynx share a UNESCO Biosphere Reserve.',
        funFact: 'Just inland from the sunny Adriatic beaches, Velebit’s mountain ridges create a dramatic climate bridge between coast and forest.',
        photoHint: null
      },
      {
        id: 'hr_olives',
        category: 'flora',
        art: 'olive_tree',
        title: 'Dalmatian Olive Groves',
        pillTitle: 'Dalmatian Olives',
        localName: 'Maslinik',
        lat: 43.17,
        lon: 16.44,
        interaction: 'petals',
        story: 'Dry-stone walls called suhozid terrace sunlit hillsides on Hvar, Brač, and Istria, cradling silvery olive trees and fragrant purple lavender.',
        funFact: 'Some gnarled olive trees in Lun on Pag Island and on Brijuni have been bearing fruit for more than 1,500 years.',
        photoHint: null
      },
      {
        id: 'hr_risotto',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Crni Rižot Black Risotto',
        pillTitle: 'Black Risotto',
        localName: 'Crni Rižot',
        lat: 43.51,
        lon: 16.44,
        interaction: 'steam',
        story: 'Simmered with Adriatic cuttlefish, olive oil, garlic, and white wine, this velvety Dalmatian classic gets its rich flavor and deep color from cuttlefish ink.',
        funFact: 'Coastal families also slow-bake peka—tender seafood or vegetables cooked beneath an iron bell buried in glowing vine-wood embers.',
        photoHint: 'cuisine'
      },
      {
        id: 'hr_truffle_fuzi',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Istrian Truffle Fuži',
        pillTitle: 'Truffle Fuži',
        localName: 'Fuži s Tartufima',
        lat: 45.34,
        lon: 13.83,
        interaction: 'steam',
        story: 'Hand-rolled quill-shaped Istrian pasta is tossed in butter and shaved with aromatic white truffles foraged from the damp oak woods around Motovun.',
        funFact: 'In 1999, truffle hunters near Buje in Istria unearthed a 1.31-kilogram white truffle that entered the Guinness World Records.',
        photoHint: null
      },
      {
        id: 'hr_tamburica',
        category: 'music',
        art: 'folk_lute',
        title: 'Slavonian Tamburica',
        localName: 'Tamburica',
        lat: 45.55,
        lon: 18.69,
        interaction: 'music',
        story: 'Bright, long-necked plucked lutes play together in cheerful Slavonian ensembles, while Dalmatian stone alleys echo with unaccompanied klapa harmonies.',
        funFact: 'On the Zadar waterfront, the modern Sea Organ turns rolling Adriatic waves into gentle musical chords through 35 underwater pipes.',
        photoHint: null
      },
      {
        id: 'hr_carnival',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Rijeka Carnival & Licitar',
        pillTitle: 'Rijeka Carnival',
        localName: 'Riječki Karneval',
        lat: 45.33,
        lon: 14.44,
        interaction: 'confetti',
        story: 'Traditional Zvončari bell-ringers in sheepskin coats and tall floral headdresses parade near Rijeka to wake the earth for spring, alongside red gingerbread Licitar hearts.',
        funFact: 'Both the Kastav Zvončari bell-ringers and northern Croatia’s hand-decorated Licitar gingerbread craft are UNESCO-recognized heritage.',
        photoHint: null
      },
      {
        id: 'hr_tesla',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Nikola Tesla',
        localName: 'Smiljan, Lika',
        lat: 44.56,
        lon: 15.31,
        interaction: 'glow',
        story: 'Born in the mountain village of Smiljan in Lika, visionary inventor Nikola Tesla developed the alternating-current electrical system that lights the modern world.',
        funFact: 'Young Tesla was inspired by mountain thunderstorms and built miniature waterwheels in the stream beside his family home.',
        photoHint: null
      },
      {
        id: 'hr_gajeta',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Adriatic Gajeta Sailboat',
        pillTitle: 'Gajeta Sailboat',
        localName: 'Betinska Gajeta',
        lat: 42.96,
        lon: 17.13,
        interaction: 'zoom',
        story: 'With a graceful triangular lateen sail and curved wooden hull, traditional Dalmatian gajeta boats carried islanders to olive groves and fishing coves.',
        funFact: 'Each autumn, wooden sailboats gather at Murter and Korčula for regattas celebrating centuries of Adriatic shipwright craft.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 10. ROMANIA (RO)
  // =========================================================================
  RO: {
    iso2: 'RO',
    tagline: 'Carpathian Peaks & Painted Cloisters',
    subtitle: 'Misty mountain castles, wooden village gates, and the wild Danube Delta.',
    palette: {
      land: '#CCD7A4',
      landShade: '#9DB078',
      sea: '#C3DCE0',
      seaDeep: '#A5C6CE',
      accent: '#C85442',
      secondary: '#4A7FA6',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'eagles',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Black Sea', lat: 44.2, lon: 29.8, x: 0.88, y: 0.72, kind: 'sea', rotate: -20 },
      { text: 'Carpathian Mountains', lat: 45.6, lon: 25, x: 0.50, y: 0.44, kind: 'range', rotate: -30 },
      { text: 'Danube River', lat: 43.9, lon: 24.5, x: 0.44, y: 0.86, kind: 'river', rotate: 4 },
      { text: 'Transylvania', lat: 46.5, lon: 24.2, x: 0.42, y: 0.48, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 45.60, lon: 24.70, scale: 1.15 },
      { kind: 'mountain_chain', lat: 47.00, lon: 25.50, scale: 1.1 },
      { kind: 'forest_cluster', lat: 46.55, lon: 22.90, scale: 1.0 },
      { kind: 'forest_cluster', lat: 45.20, lon: 28.90, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Mocănița Carpathian Steam Line',
        points: [[0.34, 0.24], [0.54, 0.36], [0.56, 0.62]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Danube Delta Reed Channels',
        points: [[0.76, 0.64], [0.84, 0.60], [0.88, 0.66]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['pine_tree', 'snow_peak', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb354
    },
    vignettes: [
      {
        id: 'ro_delta',
        category: 'landmark',
        art: 'river_delta',
        title: 'Danube Delta Biosphere',
        pillTitle: 'Danube Delta',
        localName: 'Delta Dunării',
        lat: 45.20,
        lon: 29.25,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Where Europe’s second-longest river splits into three winding arms before meeting the Black Sea, floating reed islands and willow tunnels teem with birdlife.',
        funFact: 'The Danube Delta is Europe’s best-preserved river delta, hosting more than 300 resident and migratory bird species.',
        photoHint: 'hero'
      },
      {
        id: 'ro_bucovina',
        category: 'landmark',
        art: 'stone_chapel',
        title: 'Painted Monasteries of Bucovina',
        pillTitle: 'Bucovina Frescoes',
        localName: 'Mănăstirea Voroneț',
        lat: 47.52,
        lon: 25.86,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Fifteenth- and sixteenth-century churches in northern Bucovina are frescoed head-to-toe on their outer walls in luminous blues, ochres, and emerald greens.',
        funFact: 'The vivid pigment known as "Voroneț Blue" has resisted five centuries of Carpathian snow and sun without fading.',
        photoHint: null
      },
      {
        id: 'ro_bran',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Bran Castle & Carpathians',
        pillTitle: 'Bran Castle',
        localName: 'Castelul Bran',
        lat: 45.52,
        lon: 25.37,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Perched atop a steep rocky crag guarding the historic mountain pass between Transylvania and Wallachia, Bran’s white turrets overlook alpine meadows.',
        funFact: 'Completed in 1388 as a medieval customs fortress, Bran later became the beloved summer residence of Queen Marie of Romania.',
        photoHint: null
      },
      {
        id: 'ro_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Carpathian Brown Bear',
        pillTitle: 'Carpathian Bear',
        localName: 'Urs Brun Carpatin',
        lat: 45.65,
        lon: 25.60,
        interaction: 'hop',
        story: 'Romania’s vast Carpathian spruce and beech forests shelter the largest population of wild brown bears in Europe outside Russia.',
        funFact: 'The Carpathian arc also protects healthy wild populations of grey wolves, Eurasian lynx, and alpine chamois.',
        photoHint: 'wildlife'
      },
      {
        id: 'ro_pelican',
        category: 'wildlife',
        art: 'stork',
        title: 'Danube Waterbirds & Storks',
        pillTitle: 'Danube Pelicans',
        localName: 'Pelican Comun',
        lat: 45.18,
        lon: 28.80,
        interaction: 'hop',
        story: 'Great white pelicans, glossy ibises, and nesting storks glide above water-lily lagoons across the quiet channels of Tulcea and the Danube Delta.',
        funFact: 'Pelicans in the Danube Delta often fish cooperatively, forming a swimming semicircle to herd fish into shallow water.',
        photoHint: null
      },
      {
        id: 'ro_sarmale',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Sarmale & Mămăligă',
        localName: 'Sarmale cu Mămăligă',
        lat: 45.80,
        lon: 24.15,
        interaction: 'steam',
        story: 'Savory rolls of pickled cabbage or vine leaves stuffed with spiced rice and herbs simmer slowly in clay pots, served with warm golden cornmeal mămăligă.',
        funFact: 'In Transylvania and Wallachia, families traditionally slice steaming mămăligă cleanly with a taut cotton thread instead of a knife.',
        photoHint: 'cuisine'
      },
      {
        id: 'ro_cozonac',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Cozonac Holiday Bread',
        pillTitle: 'Cozonac Bread',
        localName: 'Cozonac',
        lat: 47.16,
        lon: 27.59,
        interaction: 'steam',
        story: 'Tall, braided sweet yeast loaves swirled with roasted walnuts, cocoa, and citrus zest perfume Romanian kitchens every winter and spring holiday.',
        funFact: 'Bakers knead cozonac dough patiently in warm rooms until it pulls away in soft, gossamer ribbons.',
        photoHint: null
      },
      {
        id: 'ro_nai',
        category: 'music',
        art: 'panpipe_quena',
        title: 'Romanian Nai Pan Flute',
        pillTitle: 'Nai Pan Flute',
        localName: 'Nai Românesc',
        lat: 44.43,
        lon: 26.10,
        interaction: 'music',
        story: 'Curved from twenty or more tuned bamboo or elderwood reeds, the Romanian nai soars like a lark in expressive doina ballads and lively hora dances.',
        funFact: 'Master players tilt the nai delicately to bend pitches, producing silky half-tones and birdsong trills.',
        photoHint: null
      },
      {
        id: 'ro_horezu',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Horezu Ceramics',
        localName: 'Ceramica de Horezu',
        lat: 45.14,
        lon: 24.00,
        interaction: 'confetti',
        story: 'Potters in the foothills of Oltenia spin warm terracotta clay and paint iconic roosters, spirals, and oak leaves using a hollowed bull’s horn.',
        funFact: 'Recognized by UNESCO, Horezu pottery uses natural earth pigments—ivory, cobalt, forest green, and Horezu red—fired in wood kilns.',
        photoHint: null
      },
      {
        id: 'ro_brancusi',
        category: 'figure',
        art: 'architect_draft',
        title: 'Constantin Brâncuși',
        localName: 'Târgu Jiu',
        lat: 45.04,
        lon: 23.27,
        interaction: 'glow',
        story: 'Pioneering modern sculptor Constantin Brâncuși distilled nature and Romanian folk woodcarving into pure, timeless forms like the Endless Column.',
        funFact: 'His open-air sculptural ensemble in Târgu Jiu links the Table of Silence, the Gate of the Kiss, and the 29-meter Endless Column along one sunlit axis.',
        photoHint: null
      },
      {
        id: 'ro_enescu',
        category: 'figure',
        art: 'musician_figure',
        title: 'George Enescu',
        localName: 'Liveni, Botoșani',
        lat: 48.03,
        lon: 26.76,
        interaction: 'glow',
        story: 'Violinist and composer George Enescu captured the joyful rhythms of Romanian village musicians in his sparkling Romanian Rhapsodies.',
        funFact: 'Enescu began playing the violin at age four and later mentored legendary violinist Yehudi Menuhin.',
        photoHint: null
      },
      {
        id: 'ro_mocanita',
        category: 'transport',
        art: 'steam_train',
        title: 'Mocănița Steam Railway',
        pillTitle: 'Mocănița Rail',
        localName: 'Mocănița, Maramureș',
        lat: 47.71,
        lon: 24.43,
        interaction: 'zoom',
        story: 'Puffing fragrant woodsmoke along the winding Vaser River valley, this narrow-gauge steam train climbs deep into the forested mountains of Maramureș.',
        funFact: 'Built in 1932, the Vaser Valley Mocănița is one of Europe’s last active wood-fired forestry steam railways.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 11. UKRAINE (UA)
  // =========================================================================
  UA: {
    iso2: 'UA',
    tagline: 'Golden Steppe, Domes & Song',
    subtitle: 'Sunlit wheat horizons, mosaic cathedrals, and living Carpathian folk arts.',
    palette: {
      land: '#E2D69B',
      landShade: '#BDAE70',
      sea: '#BEDAE0',
      seaDeep: '#9EC3CE',
      accent: '#497CA8',
      secondary: '#E2AE46',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Black Sea', lat: 44.5, lon: 31.8, x: 0.44, y: 0.88, kind: 'sea', rotate: 0 },
      { text: 'Dnipro River', lat: 49, lon: 33.2, x: 0.56, y: 0.44, kind: 'river', rotate: 28 },
      { text: 'Carpathian Mountains', lat: 48.5, lon: 24, x: 0.16, y: 0.56, kind: 'range', rotate: 42 },
      { text: 'Pontic Steppe', lat: 47.6, lon: 35.5, x: 0.72, y: 0.60, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 48.20, lon: 24.50, scale: 1.1 },
      { kind: 'forest_cluster', lat: 51.30, lon: 28.50, scale: 1.05 },
      { kind: 'forest_cluster', lat: 49.80, lon: 24.50, scale: 0.95 },
      { kind: 'forest_cluster', lat: 49.60, lon: 34.50, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Lviv–Kyiv–Odesa Express',
        points: [[0.18, 0.42], [0.48, 0.36], [0.50, 0.78]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Black Sea Coastal Sail',
        points: [[0.42, 0.82], [0.56, 0.84], [0.68, 0.82]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffc254
    },
    vignettes: [
      {
        id: 'ua_st_sophia',
        category: 'landmark',
        art: 'st_basils',
        title: 'Saint Sophia Cathedral',
        pillTitle: 'St. Sophia',
        localName: 'Софійський Собор',
        lat: 50.45,
        lon: 30.51,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Founded in the 11th century in Kyiv, Saint Sophia’s pear-shaped golden cupolas crown radiant Byzantine mosaics and ancient frescoes.',
        funFact: 'The cathedral’s famous 6-meter mosaic of the Oranta has gleamed in 177 shades of colored glass tesserae for nearly a thousand years.',
        photoHint: 'hero'
      },
      {
        id: 'ua_lviv',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Historic Rynok Square of Lviv',
        pillTitle: 'Lviv Rynok Square',
        localName: 'Львів',
        lat: 49.84,
        lon: 24.03,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Cobbled courtyards, Renaissance stone townhouses, and fragrant coffeehouses frame Lviv’s bustling Market Square in western Ukraine.',
        funFact: 'Lviv’s historic center blends Ukrainian, Polish, Armenian, and Austrian architectural traditions into a vibrant UNESCO-listed skyline.',
        photoHint: null
      },
      {
        id: 'ua_hoverla',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Mount Hoverla & Carpathians',
        pillTitle: 'Mount Hoverla',
        localName: 'Говерла',
        lat: 48.16,
        lon: 24.50,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Ukraine’s highest peak rises 2,061 meters above alpine polonyna meadows and centuries-old wooden Hutsul tserkvas built without iron nails.',
        funFact: 'Each summer, hikers climb Hoverla through blooming rhododendrons to watch clouds drift across the Chornohora ridge.',
        photoHint: null
      },
      {
        id: 'ua_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Ukrainian White Stork',
        pillTitle: 'White Stork',
        localName: 'Лелека Білий',
        lat: 51.49,
        lon: 31.29,
        interaction: 'hop',
        story: 'Beloved as a herald of spring and family harmony, the leleka returns each March to nest in village orchards and Polissia river meadows.',
        funFact: 'Ukrainian folklore celebrates the stork in songs and embroidered towels (rushnyky) as a guardian of home and peace.',
        photoHint: 'wildlife'
      },
      {
        id: 'ua_steppe_eagle',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Askania-Nova Steppe Eagle',
        pillTitle: 'Steppe Eagle',
        localName: 'Орел Степовий',
        lat: 46.45,
        lon: 33.87,
        interaction: 'hop',
        story: 'Soaring above the untouched feather-grass prairies of southern Ukraine, eagles watch over one of Europe’s rarest surviving virgin steppes.',
        funFact: 'Ukraine’s fertile black-earth chernozem plains earn it a centuries-old reputation as Europe’s golden breadbasket.',
        photoHint: null
      },
      {
        id: 'ua_borscht',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Ukrainian Ruby Borscht',
        pillTitle: 'Ruby Borscht',
        localName: 'Український Борщ',
        lat: 50.45,
        lon: 30.52,
        interaction: 'steam',
        story: 'Jewel-red with sweet beetroot, cabbage, carrots, and dill, steaming borscht is crowned with cool sour cream and paired with garlicky pampushky buns.',
        funFact: 'UNESCO inscribed the culture of Ukrainian borscht cooking on its Intangible Cultural Heritage list—and every region boasts its own cherished recipe.',
        photoHint: 'cuisine'
      },
      {
        id: 'ua_varenyky',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Varenyky Dumplings',
        localName: 'Вареники',
        lat: 49.59,
        lon: 34.55,
        interaction: 'steam',
        story: 'Plump half-moon dumplings from Poltava and beyond are filled with sour cherries, sweet farmer’s cheese, or mashed potato and golden caramelized onions.',
        funFact: 'In Ukrainian poetry and folk songs, warm varenyky drizzled with butter or honey symbolize generous hospitality.',
        photoHint: null
      },
      {
        id: 'ua_bandura',
        category: 'music',
        art: 'bandura_lute',
        title: 'Ukrainian Bandura',
        localName: 'Бандура',
        lat: 49.99,
        lon: 36.23,
        interaction: 'music',
        story: 'Blending the warmth of a lute with the shimmering cascade of a harp, the 60-string bandura accompanied traveling kobzar bards singing historical dumas.',
        funFact: 'Modern concert banduras are carved from resonant willow or maple and can be played both as solo storytelling instruments and in full capellas.',
        photoHint: null
      },
      {
        id: 'ua_petrykivka',
        category: 'festival',
        art: 'woven_rug',
        title: 'Vyshyvanka & Petrykivka Art',
        pillTitle: 'Petrykivka Art',
        localName: 'Петриківський Розпис',
        lat: 48.73,
        lon: 34.63,
        interaction: 'confetti',
        story: 'From geometric vyshyvanka embroidered shirts to swirling Petrykivka floral brushwork and wax-resist pysanky eggs, Ukrainian folk art bursts with vibrant color.',
        funFact: 'Petrykivka painters craft fine brushes from stray cat hairs and paint berry clusters directly with their fingertips—a tradition honored by UNESCO.',
        photoHint: null
      },
      {
        id: 'ua_ukrainka',
        category: 'figure',
        art: 'poet_writer',
        title: 'Lesya Ukrainka',
        localName: 'Леся Українка',
        lat: 50.59,
        lon: 27.62,
        interaction: 'glow',
        story: 'Poet, playwright, and folklorist Lesya Ukrainka enriched Ukrainian literature with the lyrical verse drama The Forest Song, rooted in Volynian woodland myths.',
        funFact: 'A gifted polyglot and pianist, she translated world classics and documented traditional folk songs alongside her husband Klyment Kvitka.',
        photoHint: null
      },
      {
        id: 'ua_prymachenko',
        category: 'figure',
        art: 'artist_painter',
        title: 'Maria Prymachenko',
        localName: 'Марія Примаченко',
        lat: 50.93,
        lon: 29.87,
        interaction: 'glow',
        story: 'Self-taught folk painter Maria Prymachenko filled gouache paintings with joyful mythical beasts, radiant sunflowers, and peace doves from her village in Polissia.',
        funFact: 'Pablo Picasso praised her exhibition in Paris in 1937, calling her imaginative painted creatures "an artistic miracle."',
        photoHint: null
      },
      {
        id: 'ua_rail',
        category: 'transport',
        art: 'steam_train',
        title: 'Ukrainian Night Express',
        pillTitle: 'Night Express',
        localName: 'Укрзалізниця',
        lat: 46.48,
        lon: 30.73,
        interaction: 'zoom',
        story: 'Beloved overnight sleeper trains link the Carpathian valleys, Kyiv’s golden hills, and Odesa’s Black Sea harbor, serving hot tea in metal glass holders.',
        funFact: 'Conductors’ warm glass-holder tea (pidstakannyk) has long been a comforting ritual of cross-country rail journeys.',
        photoHint: null
      }
    ]
  },

  // =========================================================================
  // 12. RUSSIA (RU)
  // =========================================================================
  RU: {
    iso2: 'RU',
    tagline: 'Taiga, Golden Domes & Baikal',
    subtitle: 'Eleven time zones from Baltic palaces to Siberian cedar woods and Pacific volcanoes.',
    palette: {
      land: '#B8CBAF',
      landShade: '#8BA689',
      sea: '#BFD6DF',
      seaDeep: '#9FBECA',
      accent: '#C94B40',
      secondary: '#DFA848',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'snow',
      birds: 'eagles',
      skyMood: 'nordic_twilight',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Arctic Ocean', lat: 76, lon: 85, x: 0.54, y: 0.12, kind: 'sea', rotate: 0 },
      { text: 'Ural Mountains', lat: 60, lon: 59.5, x: 0.30, y: 0.56, kind: 'range', rotate: -72 },
      { text: 'Siberian Taiga', lat: 62, lon: 105, x: 0.58, y: 0.48, kind: 'region', rotate: 0 },
      { text: 'Sea of Okhotsk', lat: 55, lon: 148, x: 0.86, y: 0.62, kind: 'sea', rotate: -18 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 60.00, lon: 60.00, scale: 1.1 },
      { kind: 'forest_cluster', lat: 61.50, lon: 92.00, scale: 1.2 },
      { kind: 'mountain_chain', lat: 50.50, lon: 87.50, scale: 1.05 },
      { kind: 'volcano', lat: 56.05, lon: 160.64, scale: 1.1 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Trans-Siberian Railway',
        points: [[0.14, 0.58], [0.50, 0.72], [0.84, 0.80]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['pine_tree', 'snow_peak', 'cabin_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb352
    },
    vignettes: [
      {
        id: 'ru_st_basils',
        category: 'landmark',
        art: 'st_basils',
        title: 'Saint Basil’s & Kremlin',
        pillTitle: 'St. Basil’s',
        localName: 'Собор Василия Блаженного',
        lat: 55.75,
        lon: 37.62,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Swirling onion domes painted in emerald, cobalt, crimson, and gold rise beside the red-brick battlements of the Moscow Kremlin on Red Square.',
        funFact: 'Completed in 1561, Saint Basil’s actually houses nine separate chapels clustered around a central 47-meter tent-roofed spire.',
        photoHint: 'hero'
      },
      {
        id: 'ru_hermitage',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Hermitage of St. Petersburg',
        pillTitle: 'The Hermitage',
        localName: 'Эрмитаж',
        lat: 59.94,
        lon: 30.31,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Mint-green and gilded Baroque facades of the Winter Palace mirror themselves in the Neva River, sheltering over three million artworks and artifacts.',
        funFact: 'During June’s White Nights, St. Petersburg’s drawbridges rise after midnight beneath a silvery twilight sky that never turns fully dark.',
        photoHint: null
      },
      {
        id: 'ru_baikal',
        category: 'landmark',
        art: 'lake_basin',
        title: 'Lake Baikal & Olkhon',
        pillTitle: 'Lake Baikal',
        localName: 'Озеро Байкал',
        lat: 53.19,
        lon: 107.35,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'The world’s oldest and deepest freshwater lake plunges 1,642 meters into a Siberian rift, freezing in winter into turquoise ice sheets clear as glass.',
        funFact: 'Lake Baikal holds roughly one-fifth of Earth’s unfrozen surface fresh water and is home to the world’s only exclusively freshwater seal, the nerpa.',
        photoHint: null
      },
      {
        id: 'ru_brown_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Kamchatka Brown Bear',
        pillTitle: 'Brown Bear',
        localName: 'Бурый Медведь',
        lat: 55.20,
        lon: 159.50,
        interaction: 'hop',
        story: 'Along the volcanic salmon rivers of the Kamchatka Peninsula, massive brown bears gather each summer beneath steaming cones and birch valleys.',
        funFact: 'Kamchatka’s Valley of Geysers is one of the largest geothermal geyser fields on the planet, tucked inside Kronotsky Nature Reserve.',
        photoHint: 'wildlife'
      },
      {
        id: 'ru_amur_tiger',
        category: 'wildlife',
        art: 'bengal_tiger',
        title: 'Amur Tiger of Sikhote-Alin',
        pillTitle: 'Amur Tiger',
        localName: 'Амурский Тигр',
        lat: 44.50,
        lon: 135.50,
        interaction: 'hop',
        story: 'Wearing a thick winter coat and paler golden stripes, the Amur tiger prowls the snowy Korean-pine and oak forests of Russia’s Far East.',
        funFact: 'Dedicated forest conservation in Primorsky and Khabarovsk Krais has helped wild Amur tiger numbers rebound from fewer than 40 in the 1940s to over 500.',
        photoHint: null
      },
      {
        id: 'ru_pelmeni',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Siberian Pelmeni & Blini',
        pillTitle: 'Pelmeni & Blini',
        localName: 'Пельмени и Блины',
        lat: 56.84,
        lon: 60.60,
        interaction: 'steam',
        story: 'Families across the Urals and Siberia gather around flour-dusted tables to fold hundreds of bite-sized pelmeni dumplings, naturally frozen outdoors in winter.',
        funFact: 'The name pelmeni comes from Finno-Ugric Komi and Udmurt words meaning "ear bread," describing the dumpling’s neatly folded shape.',
        photoHint: 'cuisine'
      },
      {
        id: 'ru_samovar',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Tula Samovar & Pryanik',
        pillTitle: 'Tula Samovar',
        localName: 'Самовар и Пряник',
        lat: 54.19,
        lon: 37.62,
        interaction: 'steam',
        story: 'Polished brass samovars heated by pine cones or charcoal keep black tea steaming for hours, served alongside stamped honey-spice Tula pryanik cakes.',
        funFact: 'Traditional tea drinkers sweeten a cup with a spoonful of whole-berry varenye jam rather than stirring sugar directly into the pot.',
        photoHint: null
      },
      {
        id: 'ru_balalaika',
        category: 'music',
        art: 'folk_lute',
        title: 'Prima Balalaika',
        localName: 'Балалайка',
        lat: 56.33,
        lon: 44.00,
        interaction: 'music',
        story: 'Instantly recognizable by its crisp triangular wooden soundboard and three strings, the balalaika dances through sparkling folk melodies and orchestral suites.',
        funFact: 'In the 1880s, musician Vasily Andreyev standardized a whole family of balalaikas—from tiny piccolo to towering contrabass resting on the floor.',
        photoHint: null
      },
      {
        id: 'ru_gzhel',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Gzhel Porcelain & Maslenitsa',
        pillTitle: 'Gzhel Porcelain',
        localName: 'Гжель и Масленица',
        lat: 56.42,
        lon: 40.45,
        interaction: 'confetti',
        story: 'Master painters brush cobalt-blue roses onto snowy white Gzhel ceramics, while winter’s end brings Maslenitsa—a week of golden sun-shaped blini pancakes.',
        funFact: 'Each Gzhel brushstroke blends up to twenty shades of blue from a single cobalt oxide glaze that turns vibrant sapphire only inside the kiln.',
        photoHint: null
      },
      {
        id: 'ru_mendeleev',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Dmitri Mendeleev',
        localName: 'Тобольск',
        lat: 58.20,
        lon: 68.25,
        interaction: 'glow',
        story: 'Born in Tobolsk, Siberia, chemist Dmitri Mendeleev arranged the Periodic Table of Elements in 1869 and boldly left blank spaces predicting undiscovered elements.',
        funFact: 'Mendeleev sorted element properties on handmade paper cards like a game of solitaire until their repeating periodic pattern clicked into place.',
        photoHint: null
      },
      {
        id: 'ru_tchaikovsky',
        category: 'figure',
        art: 'musician_figure',
        title: 'Pyotr Ilyich Tchaikovsky',
        pillTitle: 'P. Tchaikovsky',
        localName: 'Клин / Воткинск',
        lat: 56.33,
        lon: 36.73,
        interaction: 'glow',
        story: 'Romantic composer Pyotr Tchaikovsky gave the world the soaring melodies of Swan Lake, The Nutcracker, and Sleeping Beauty.',
        funFact: 'Tchaikovsky discovered the shimmering celesta keyboard in Paris and secretly smuggled one to Russia so its bell-like voice could debut in the Sugar Plum Fairy’s dance.',
        photoHint: null
      },
      {
        id: 'ru_trans_siberian',
        category: 'transport',
        art: 'steam_train',
        title: 'Trans-Siberian Railway',
        pillTitle: 'Trans-Siberian',
        localName: 'Транссиб',
        lat: 55.01,
        lon: 82.93,
        interaction: 'zoom',
        story: 'Spanning 9,289 kilometers from Moscow across the Urals, birch taiga, and Lake Baikal’s shore to Vladivostok, it is the longest single railway line on Earth.',
        funFact: 'Along the way, the Trans-Siberian crosses eight time zones and 16 major rivers, including the mighty Volga, Ob, Yenisei, and Amur.',
        photoHint: null
      }
    ]
  }
};

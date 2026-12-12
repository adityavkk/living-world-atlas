// Bespoke Museum-Storybook Living Country Worlds: Oceania (6 Flagship Nations)
// AU (Australia), NZ (New Zealand), FJ (Fiji), PG (Papua New Guinea), WS (Samoa), TO (Tonga)
// Strictly adheres to LIVING_WORLDS_DESIGN.md Shared Art Bible and exact ART_KEYS in art-library.js.

export const OCEANIA_WORLDS = {
  // =========================================================================
  // AUSTRALIA (AU)
  // =========================================================================
  AU: {
    iso2: 'AU',
    tagline: 'Red Earth, Coral & Songlines',
    subtitle: 'An ancient island continent of ochre deserts, living reefs, and eucalyptus coasts.',
    palette: {
      land: '#E4C38B',
      landShade: '#C5935A',
      sea: '#B8DFDF',
      seaDeep: '#96C8CE',
      accent: '#C85C3C',
      secondary: '#3F9498',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'parrots',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'CORAL SEA', lat: -17.5, lon: 152, x: 0.84, y: 0.22, kind: 'sea', rotate: 12 },
      { text: 'GREAT DIVIDING RANGE', lat: -31.5, lon: 150.5, x: 0.78, y: 0.62, kind: 'range', rotate: -68 },
      { text: 'MURRAY–DARLING BASIN', lat: -33.5, lon: 144.5, x: 0.68, y: 0.72, kind: 'river', rotate: -14 },
      { text: 'INDIAN OCEAN', lat: -23.5, lon: 110.2, x: 0.12, y: 0.54, kind: 'sea', rotate: -18 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: -24.8, lon: 137.0, scale: 1.15 },
      { kind: 'sand_dunes', lat: -29.2, lon: 129.0, scale: 1.05 },
      { kind: 'mountain_chain', lat: -31.5, lon: 151.2, scale: 1.0 },
      { kind: 'mountain_chain', lat: -36.5, lon: 148.3, scale: 1.05 },
      { kind: 'forest_cluster', lat: -16.2, lon: 145.4, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'The Ghan Transcontinental',
        points: [[0.54, 0.78], [0.49, 0.50], [0.48, 0.18]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Coral Sea & Whitsundays Sail',
        points: [[0.84, 0.70], [0.85, 0.48], [0.76, 0.28]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 0.92,
      propTypes: ['acacia_tree', 'sand_dune', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xf4a54a
    },
    vignettes: [
      {
        id: 'au_sydney_opera',
        category: 'landmark',
        art: 'sydney_opera',
        title: 'Sydney Opera House',
        localName: 'Tubowgule / Bennelong Point',
        lat: -33.86,
        lon: 151.22,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'Jørn Utzon’s billowing concrete shells rise over Gadigal Country at Sydney Harbour, where more than a million Swedish ceramic tiles shimmer in harbor light.',
        funFact: 'Every roof shell is cut from the geometry of a single imaginary sphere, allowing the ribs to be prefabricated in matching curved sections.'
      },
      {
        id: 'au_uluru',
        category: 'landmark',
        art: 'uluru_monolith',
        title: 'Uluru-Kata Tjuta',
        localName: 'Aṉangu Country, Red Centre',
        lat: -25.34,
        lon: 131.04,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Rising 348 meters from the red desert plain, this sacred sandstone monolith glows from terracotta to violet at sunrise and dusk under the guardianship of the Aṉangu people.',
        funFact: 'Like an iceberg of stone, most of Uluru’s 550-million-year-old arkose sandstone extends kilometers deep beneath the desert floor.'
      },
      {
        id: 'au_great_barrier_reef',
        category: 'landmark',
        art: 'coral_reef',
        title: 'Great Barrier Reef',
        localName: 'Queensland Coral Sea',
        lat: -18.29,
        lon: 147.70,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Stretching over 2,300 kilometers along Queensland’s coast, the planet’s largest coral reef system shelters thousands of reefs, sandy cays, sea turtles, and iridescent fish.',
        funFact: 'Built by billions of tiny coral polyps, the Great Barrier Reef is the largest living structure on Earth and is visible from orbit.'
      },
      {
        id: 'au_red_kangaroo',
        category: 'wildlife',
        art: 'kangaroo',
        title: 'Red Kangaroo',
        localName: 'Inland Outback Plains',
        lat: -29.50,
        lon: 138.20,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'The world’s largest living marsupial bounds across arid grasslands on springy tendons that store and release energy with every effortless stride.',
        funFact: 'A red kangaroo can clear eight meters in a single leap and uses its muscular tail like a fifth limb when grazing slowly.'
      },
      {
        id: 'au_koala',
        category: 'wildlife',
        art: 'koala',
        title: 'Koala',
        localName: 'Eucalyptus Woodlands',
        lat: -37.55,
        lon: 144.30,
        interaction: 'hop',
        story: 'Cradled high in gum-tree forks along eastern Australia, this tree-dwelling marsupial feeds almost exclusively on aromatic eucalyptus leaves.',
        funFact: 'Koalas have ridge-patterned fingerprints so strikingly similar to human ones that even microscopes have trouble telling them apart.'
      },
      {
        id: 'au_little_penguin',
        category: 'wildlife',
        art: 'penguin',
        title: 'Little Penguin',
        localName: 'Phillip Island, Victoria',
        lat: -38.51,
        lon: 145.15,
        interaction: 'hop',
        story: 'At twilight along Bass Strait, flocks of slate-blue little penguins waddle ashore from the surf to their coastal dune burrows in a nightly parade.',
        funFact: 'Standing just 33 centimeters tall, the little penguin (kororā) is the smallest penguin species on Earth.'
      },
      {
        id: 'au_bush_tucker',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Bush Tucker & Wattleseed',
        pillTitle: 'Bush Tucker',
        localName: 'Top End & Inland Harvest',
        lat: -13.10,
        lon: 132.50,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'For over 65,000 years, First Nations peoples have harvested native ingredients—roasted wattleseed, tangy Kakadu plum, lemon myrtle, and finger lime—now celebrated nationwide.',
        funFact: 'The native Kakadu plum (gubinge) carries the highest naturally recorded concentration of vitamin C of any fruit in the world.'
      },
      {
        id: 'au_lamington_cafe',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Flat White & Lamington',
        pillTitle: 'Coffee & Lamington',
        localName: 'Melbourne & Brisbane',
        lat: -37.81,
        lon: 144.96,
        interaction: 'steam',
        story: 'Velvety flat-white coffee culture pairs with classic lamingtons—airy sponge squares dipped in chocolate icing and rolled in snowy desiccated coconut.',
        funFact: 'Melbourne’s laneway coffee tradition took off in the 1950s when post-war Italian and Greek migrants brought espresso machines to the city.'
      },
      {
        id: 'au_yidaki',
        category: 'music',
        art: 'didgeridoo',
        title: 'Yidaki (Didgeridoo)',
        localName: 'Arnhem Land, Yolŋu Country',
        lat: -12.25,
        lon: 136.78,
        interaction: 'music',
        story: 'Termite-hollowed stringybark eucalyptus trunks become resonant wind instruments in northern Australia, weaving pulsing drones and bird-call overtones through circular breathing.',
        funFact: 'Traditional yidaki makers tap standing trunks to listen for the exact hollow resonance carved by termites before ever felling a branch.'
      },
      {
        id: 'au_garma_festival',
        category: 'festival',
        art: 'ceremony_dance',
        title: 'Garma Festival',
        localName: 'Gulkula, Arnhem Land',
        lat: -12.42,
        lon: 136.68,
        interaction: 'confetti',
        story: 'Every August beneath stringybark forests in northeast Arnhem Land, Yolŋu hosts welcome visitors to share bunggul ceremonial dance, art, yidaki music, and civic dialogue.',
        funFact: 'In Yolŋu Matha, “Garma” describes a two-way learning space where distinct streams of knowledge meet in mutual respect.'
      },
      {
        id: 'au_albert_namatjira',
        category: 'figure',
        art: 'artist_painter',
        title: 'Albert Namatjira',
        localName: 'Ntaria / Hermannsburg',
        lat: -23.95,
        lon: 132.78,
        interaction: 'glow',
        story: 'Western Arrernte master Albert Namatjira (1902–1959) transformed Australian landscape art with luminous watercolors of ghost gums and the MacDonnell Ranges.',
        funFact: 'Namatjira’s exhibitions sold out in days across Australia, founding the enduring Hermannsburg School of desert watercolorists.'
      },
      {
        id: 'au_the_ghan',
        category: 'transport',
        art: 'steam_train',
        title: 'The Ghan Railway',
        localName: 'Adelaide to Darwin',
        lat: -27.50,
        lon: 135.40,
        interaction: 'zoom',
        story: 'Cutting 2,979 kilometers straight through the continent’s crimson heart, this legendary passenger train links southern vineyards with Alice Springs and the tropical Top End.',
        funFact: 'The train’s name honors the 19th-century Afghan cameleers whose desert caravans opened the overland routes across Central Australia.'
      }
    ]
  },

  // =========================================================================
  // NEW ZEALAND (NZ)
  // =========================================================================
  NZ: {
    iso2: 'NZ',
    tagline: 'Long White Cloud & Fiords',
    subtitle: 'Emerald volcanoes, glacier-carved sounds, and Māori kaitiakitanga across two islands.',
    palette: {
      land: '#B8D29B',
      landShade: '#89AB72',
      sea: '#BCDCE0',
      seaDeep: '#9BC3CE',
      accent: '#3E8C84',
      secondary: '#D4724E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'alpine_crisp',
      clouds: 5
    },
    geographyLabels: [
      { text: 'TASMAN SEA', lat: -41.5, lon: 165, x: 0.16, y: 0.44, kind: 'sea', rotate: -22 },
      { text: 'SOUTHERN ALPS', lat: -43.6, lon: 170.3, x: 0.42, y: 0.68, kind: 'range', rotate: -48 },
      { text: 'WAIKATO RIVER', lat: -37.8, lon: 175.3, x: 0.64, y: 0.28, kind: 'river', rotate: -18 },
      { text: 'SOUTH PACIFIC', lat: -42.5, lon: 178, x: 0.84, y: 0.62, kind: 'sea', rotate: -20 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -43.59, lon: 170.14, scale: 1.2 },
      { kind: 'mountain_chain', lat: -45.20, lon: 167.55, scale: 1.05 },
      { kind: 'volcano', lat: -39.28, lon: 175.56, scale: 1.1 },
      { kind: 'volcano', lat: -39.30, lon: 174.06, scale: 0.95 },
      { kind: 'forest_cluster', lat: -35.60, lon: 173.55, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'TranzAlpine Mountain Crossing',
        points: [[0.54, 0.68], [0.44, 0.65], [0.36, 0.63]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'outrigger_canoe',
        label: 'Cook Strait & Waka Passage',
        points: [[0.62, 0.50], [0.56, 0.54], [0.52, 0.58]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.28,
      propTypes: ['snow_peak', 'pine_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffc668
    },
    vignettes: [
      {
        id: 'nz_milford_sound',
        category: 'landmark',
        art: 'lighthouse_fjord',
        title: 'Milford Sound (Piopiotahi)',
        pillTitle: 'Milford Sound',
        localName: 'Fiordland, Te Waipounamu',
        lat: -44.64,
        lon: 167.90,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'Sheer glacier-carved cliffs like Mitre Peak plunge straight into dark waters while silver waterfalls ribbon down mossy walls after coastal rain.',
        funFact: 'A freshwater layer sits atop dense saltwater in Piopiotahi, darkening the depths so deep-water black coral grows within snorkeling reach.'
      },
      {
        id: 'nz_aoraki',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Aoraki / Mount Cook',
        localName: 'Kā Tiritiri o te Moana',
        lat: -43.59,
        lon: 170.14,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Crowning the Southern Alps at 3,724 meters, Aoraki (“Cloud Piercer”) is the sacred ancestor peak of Ngāi Tahu and home to the sprawling Tasman Glacier.',
        funFact: 'Sir Edmund Hillary honed his ice-climbing skills on these steep alpine ridges before making the first confirmed ascent of Mount Everest in 1953.'
      },
      {
        id: 'nz_rotorua',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Rotorua Geothermal Valley',
        pillTitle: 'Rotorua Geysers',
        localName: 'Te Whakarewarewa',
        lat: -38.14,
        lon: 176.25,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Billowing geysers, bubbling mud pools, and mineral terraces steam across Te Arawa lands, where families have cooked and bathed in natural hot springs for generations.',
        funFact: 'Pōhutu Geyser erupts up to twenty times a day, sending plumes of boiling geothermal water as high as 30 meters into the sky.'
      },
      {
        id: 'nz_kiwi_bird',
        category: 'wildlife',
        art: 'kiwi_bird',
        title: 'Kiwi',
        localName: 'Rakiura & Native Bush',
        lat: -46.89,
        lon: 167.95,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'Aotearoa’s beloved flightless nocturnal bird snuffles through ferny forest floors using hair-like feathers and whisker bristles to locate earthworms in the dark.',
        funFact: 'Kiwi are the only birds in the world with nostrils at the very tip of their long bills, giving them an extraordinary sense of smell.'
      },
      {
        id: 'nz_hoiho_penguin',
        category: 'wildlife',
        art: 'penguin',
        title: 'Hoiho (Yellow-Eyed Penguin)',
        pillTitle: 'Hoiho Penguin',
        localName: 'Otago Peninsula',
        lat: -45.86,
        lon: 170.73,
        interaction: 'hop',
        story: 'One of the rarest penguins on Earth, the golden-eyed hoiho nests privately among coastal flax and native bush along the rugged southeastern shores of the South Island.',
        funFact: 'Its Māori name “hoiho” means “noise shouter,” inspired by the shrill trumpeting calls pairs exchange at dawn and dusk.'
      },
      {
        id: 'nz_kaikoura_whales',
        category: 'wildlife',
        art: 'whale',
        title: 'Kaikōura Sperm Whales',
        pillTitle: 'Sperm Whales',
        localName: 'Hikurangi Marine Trench',
        lat: -42.40,
        lon: 173.68,
        interaction: 'hop',
        story: 'Where a submarine canyon plunges over a kilometer deep just off snow-dusted coastal mountains, giant sperm whales surface year-round to breathe between deep dives.',
        funFact: 'The nutrient-rich currents of the Kaikōura Canyon make it one of the very few places on Earth where sperm whales stay near shore in every season.'
      },
      {
        id: 'nz_hangi',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Māori Hāngī Feast',
        localName: 'Te Ika-a-Māui & Marae',
        lat: -38.22,
        lon: 176.15,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'Wrapped in leaves and slow-steamed over glowing volcanic stones buried in an earth oven, kūmara sweet potato, pumpkin, and tender meats emerge infused with smoky aroma.',
        funFact: 'Preparing a hāngī is a communal celebration of manaakitanga (hospitality), bringing entire whānau together from dawn fire-lighting to the shared feast.'
      },
      {
        id: 'nz_pavlova',
        category: 'cuisine',
        art: 'gelato_dessert',
        title: 'Pavlova & Kiwifruit',
        localName: 'Wellington & Bay of Plenty',
        lat: -41.29,
        lon: 174.78,
        interaction: 'steam',
        story: 'A crisp meringue shell with a cloud-soft marshmallow heart, piled high with whipped cream and jewel-green kiwifruit, crowns summer holiday tables across the nation.',
        funFact: 'The dessert was named in honor of ballerina Anna Pavlova during her 1926 tour of New Zealand and Australia.'
      },
      {
        id: 'nz_taonga_puoro',
        category: 'music',
        art: 'panpipe_quena',
        title: 'Taonga Pūoro (Kōauau)',
        pillTitle: 'Taonga Pūoro',
        localName: 'Bay of Islands / Tai Tokerau',
        lat: -35.27,
        lon: 174.08,
        interaction: 'music',
        story: 'Carved from native wood, gourd, stone, or shell, traditional Māori singing treasures like the kōauau flute echo the voices of forest birds, wind, and ocean surf.',
        funFact: 'Master makers revived taonga pūoro in the late 20th century by studying museum instruments and oral histories held by kaumātua (elders).'
      },
      {
        id: 'nz_matariki',
        category: 'festival',
        art: 'star_cluster_sky',
        title: 'Matariki Star New Year',
        pillTitle: 'Matariki New Year',
        localName: 'Aoraki Mackenzie Dark Sky',
        lat: -43.99,
        lon: 170.46,
        interaction: 'confetti',
        story: 'When the Matariki star cluster (Pleiades) rises in the midwinter pre-dawn sky, Aotearoa gathers to honor ancestors, share harvest feasts, and welcome the new year.',
        funFact: 'In 2022, Matariki became New Zealand’s first national public holiday rooted in te ao Māori (the Māori worldview).'
      },
      {
        id: 'nz_kate_sheppard',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Kate Sheppard',
        localName: 'Ōtautahi / Christchurch',
        lat: -43.53,
        lon: 172.63,
        interaction: 'glow',
        story: 'Suffragist leader Kate Sheppard (1848–1934) organized monster petitions and cycling campaigns that won women the right to vote in New Zealand in 1893.',
        funFact: 'Sheppard’s 1893 petition stretched nearly 270 meters long with almost 32,000 signatures, making New Zealand the first self-governing nation with women’s suffrage.'
      },
      {
        id: 'nz_tranzalpine',
        category: 'transport',
        art: 'alpine_train',
        title: 'TranzAlpine Railway',
        localName: 'Arthur’s Pass',
        lat: -42.94,
        lon: 171.56,
        interaction: 'zoom',
        story: 'Winding from the braided Waimakariri River across sky-high viaducts and the Otira Tunnel, this scenic train links Canterbury’s plains to the rainforests of the West Coast.',
        funFact: 'Opened in 1923, the 8.5-kilometer Otira Tunnel beneath the Southern Alps was then the longest railway tunnel in the British Empire.'
      }
    ]
  },

  // =========================================================================
  // FIJI (FJ)
  // =========================================================================
  FJ: {
    iso2: 'FJ',
    tagline: 'Coral Lagoons & Bula Spirit',
    subtitle: 'Three hundred volcanic and coral islands alive with soft reefs, rainforest falls, and warm song.',
    palette: {
      land: '#B6D494',
      landShade: '#84AD68',
      sea: '#B2E0DC',
      seaDeep: '#8ECAC8',
      accent: '#DE6A4E',
      secondary: '#2F949A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'coral_breeze',
      clouds: 4
    },
    geographyLabels: [
      { text: 'BLIGH WATER', lat: -17.1, lon: 178.1, x: 0.36, y: 0.34, kind: 'sea', rotate: -10 },
      { text: 'KORO SEA', lat: -18, lon: 179.4, x: 0.72, y: 0.66, kind: 'sea', rotate: 14 },
      { text: 'MOUNT TOMANIVI', lat: -17.63, lon: 178.02, x: 0.44, y: 0.54, kind: 'range', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -17.62, lon: 178.02, scale: 1.05 },
      { kind: 'forest_cluster', lat: -16.85, lon: 179.92, scale: 1.1 },
      { kind: 'sand_dunes', lat: -18.16, lon: 177.48, scale: 0.95 },
      { kind: 'mountain_chain', lat: -16.58, lon: 179.18, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Drua Voyaging Lagoon',
        points: [[0.52, 0.68], [0.68, 0.56], [0.80, 0.36]],
        speed: 0.075,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Yasawa Coral Passage',
        points: [[0.24, 0.62], [0.22, 0.46], [0.26, 0.28]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['palm_tree', 'sand_dune', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xffb356
    },
    vignettes: [
      {
        id: 'fj_levuka',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Levuka Historical Port',
        pillTitle: 'Levuka Old Port',
        localName: 'Ovalau Island',
        lat: -17.68,
        lon: 178.83,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'Nestled between lush volcanic cliffs and a calm coral bay, Fiji’s 19th-century first capital preserves pastel timber storefronts, a historic town hall, and leafy coconut promenades.',
        funFact: 'Inscribed by UNESCO in 2013, Levuka showcases a rare Pacific port town shaped jointly by indigenous Fijian chiefs and maritime traders.'
      },
      {
        id: 'fj_bouma_falls',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Tavoro Falls, Bouma',
        localName: 'Taveuni (Garden Island)',
        lat: -16.83,
        lon: 179.95,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Three terraced waterfalls tumble through orchid-draped rainforest into emerald swimming pools inside a community-protected park covering a third of Taveuni.',
        funFact: 'Taveuni is nicknamed the “Garden Island” because rich volcanic soil and mountain mists nurture ferns, wild hibiscus, and rare alpine lake blooms.'
      },
      {
        id: 'fj_yasawa_reef',
        category: 'landmark',
        art: 'coral_reef',
        title: 'Yasawa Coral Lagoons',
        pillTitle: 'Yasawa Lagoons',
        localName: 'Western Archipelago',
        lat: -16.92,
        lon: 177.38,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'A chain of twenty sunlit volcanic islands curves through crystalline turquoise lagoons, renowned for soft-coral gardens that earned Fiji the title “Soft Coral Capital of the World.”',
        funFact: 'Fiji’s Great Sea Reef (Cakaulevu) stretches over 200 kilometers, forming one of the longest barrier reefs in the Southern Hemisphere.'
      },
      {
        id: 'fj_hawksbill_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Vonu (Hawksbill Turtle)',
        pillTitle: 'Hawksbill Turtle',
        localName: 'Mamanuca & Kadavu Reefs',
        lat: -17.75,
        lon: 177.15,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'Gliding through swaying sea fans and coral walls, endangered hawksbill turtles keep Fiji’s reefs healthy by grazing sponges that would otherwise crowd out corals.',
        funFact: 'In Fijian tradition, certain coastal villages serve as hereditary guardians of the vonu, calling and protecting them along sacred reefs.'
      },
      {
        id: 'fj_shining_parrot',
        category: 'wildlife',
        art: 'tropical_parrot',
        title: 'Kula & Shining Parrots',
        pillTitle: 'Shining Parrots',
        localName: 'Kadavu Rainforest',
        lat: -18.99,
        lon: 178.22,
        interaction: 'hop',
        story: 'Flashes of crimson, emerald, and royal blue dart through Fiji’s mountain canopies where endemic shining parrots and collared lories (kula) feast on forest blossoms.',
        funFact: 'The vibrant red feathers of the native kula lory were once prized across Polynesia as ceremonial trade treasures.'
      },
      {
        id: 'fj_tagimoucia',
        category: 'flora',
        art: 'date_palm_oasis',
        title: 'Tagimoucia & Island Palms',
        pillTitle: 'Tagimoucia Bloom',
        localName: 'Taveuni Highlands',
        lat: -16.86,
        lon: 179.90,
        interaction: 'petals',
        story: 'High around a misty crater lake on Taveuni blooms the ruby-and-white tagimoucia vine, Fiji’s treasured national flower found nowhere else on Earth.',
        funFact: 'Botanists have never successfully grown the tagimoucia outside Taveuni’s cool, cloud-kissed mountain ridge above 600 meters.'
      },
      {
        id: 'fj_kokoda',
        category: 'cuisine',
        art: 'ceviche_dish',
        title: 'Kokoda (Coconut Fish)',
        pillTitle: 'Kokoda Fish',
        localName: 'Suva & Coastal Villages',
        lat: -18.14,
        lon: 178.44,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'Fresh reef fish such as walu is cured in bright lime juice, folded with silky freshly pressed coconut cream (lolo), chili, and crisp herbs, and often served in a coconut shell.',
        funFact: 'The tangy citrus gently “cooks” the fish without heat, creating a cool, velvety dish beloved at family feasts across Viti Levu.'
      },
      {
        id: 'fj_lovo_feast',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Lovo Earth-Oven Feast',
        pillTitle: 'Lovo Earth Feast',
        localName: 'Nadi & Sigatoka Valley',
        lat: -17.95,
        lon: 177.52,
        interaction: 'steam',
        story: 'Taro (dalo), cassava, palusami taro-leaf parcels, and spiced meats bake slowly beneath banana leaves and hot river stones for celebratory Sunday and village gatherings.',
        funFact: 'The Sigatoka River valley is known as Fiji’s “Salad Bowl,” supplying fresh root crops, greens, and tropical fruit for lovo feasts nationwide.'
      },
      {
        id: 'fj_lali_drum',
        category: 'music',
        art: 'slit_drum',
        title: 'Lali Slit Drum',
        localName: 'Bau & Village Rara',
        lat: -17.97,
        lon: 178.62,
        interaction: 'music',
        story: 'Hollowed from resonant vesi hardwood and struck with wooden beaters, paired lali drums broadcast village announcements, church calls, and the pulse of meke dances.',
        funFact: 'Skilled drummers beat distinct rhythmic codes that carry for kilometers over calm lagoon water, letting neighboring islands know who has arrived.'
      },
      {
        id: 'fj_masi_craft',
        category: 'festival',
        art: 'woven_rug',
        title: 'Masi Barkcloth & Meke',
        pillTitle: 'Masi Barkcloth',
        localName: 'Vatulele Island',
        lat: -18.53,
        lon: 177.63,
        interaction: 'confetti',
        story: 'Women beat inner paper-mulberry bark into supple cloth and stencil geometric motifs in soot-black and terracotta-red clay for weddings, ceremonies, and festive meke storytelling.',
        funFact: 'Each island clan maintains its own recognizable masi patterns, turning every ceremonial cloth into a woven visual genealogy.'
      },
      {
        id: 'fj_ratu_mara',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Ratu Sir Kamisese Mara',
        pillTitle: 'Ratu Sir Mara',
        localName: 'Suva & Lau Islands',
        lat: -18.12,
        lon: 178.42,
        interaction: 'glow',
        story: 'Fiji’s founding Prime Minister and later President (1920–2004), born in the Lau Islands, championed the “Pacific Way” of consensus diplomacy and regional unity across Oceania.',
        funFact: 'He helped establish the Pacific Islands Forum in 1971, giving newly independent island nations a shared voice on the world stage.'
      },
      {
        id: 'fj_drua_canoe',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Drua & Camakau Canoe',
        pillTitle: 'Drua Canoe',
        localName: 'Koro Sea',
        lat: -17.42,
        lon: 178.95,
        interaction: 'zoom',
        story: 'Master Fijian boatbuilders crafted swift double-hulled drua and outrigger camakau rigged with woven pandanus-leaf sails to voyage across open Pacific swells.',
        funFact: 'Large historic drua stretched over 30 meters long and could outrun 19th-century European sailing ships in steady trade winds.'
      }
    ]
  },

  // =========================================================================
  // PAPUA NEW GUINEA (PG)
  // =========================================================================
  PG: {
    iso2: 'PG',
    tagline: 'Cloud Peaks, Birds & 800 Tongues',
    subtitle: 'Mist-wrapped highlands, winding Sepik waters, and Earth’s richest tapestry of languages.',
    palette: {
      land: '#9BC582',
      landShade: '#66965E',
      sea: '#B4DDD8',
      seaDeep: '#8EC4C2',
      accent: '#D95F42',
      secondary: '#E5AE44',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 5
    },
    geographyLabels: [
      { text: 'BISMARCK SEA', lat: -3.5, lon: 147.5, x: 0.56, y: 0.16, kind: 'sea', rotate: 8 },
      { text: 'OWEN STANLEY RANGE', lat: -8.9, lon: 147.6, x: 0.58, y: 0.72, kind: 'range', rotate: 34 },
      { text: 'SEPIK RIVER', lat: -4.2, lon: 142.8, x: 0.24, y: 0.28, kind: 'river', rotate: 12 },
      { text: 'CORAL SEA', lat: -10.8, lon: 146.5, x: 0.34, y: 0.86, kind: 'sea', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -5.78, lon: 145.03, scale: 1.2 },
      { kind: 'mountain_chain', lat: -8.88, lon: 147.74, scale: 1.05 },
      { kind: 'volcano', lat: -4.24, lon: 152.21, scale: 1.05 },
      { kind: 'forest_cluster', lat: -4.22, lon: 142.82, scale: 1.1 },
      { kind: 'forest_cluster', lat: -7.50, lon: 141.80, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Hiri Lakatoi Trade Voyage',
        points: [[0.54, 0.80], [0.42, 0.76], [0.30, 0.72]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Sepik River Dugout Passage',
        points: [[0.14, 0.34], [0.26, 0.32], [0.38, 0.28]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.32,
      propTypes: ['palm_tree', 'oak_tree', 'snow_peak', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xf6b852
    },
    vignettes: [
      {
        id: 'pg_kuk_swamp',
        category: 'landmark',
        art: 'rice_terrace',
        title: 'Kuk Early Agricultural Site',
        pillTitle: 'Kuk Swamp Site',
        localName: 'Wahgi Valley, Western Highlands',
        lat: -5.78,
        lon: 144.33,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'Ancient drainage ditches preserved in highland wetlands reveal that New Guinea farmers independently cultivated taro, bananas, and sugarcane nearly 9,000 years ago.',
        funFact: 'Kuk is one of the very few places on Earth where archaeology proves agriculture was invented independently from scratch.'
      },
      {
        id: 'pg_mount_wilhelm',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Mount Wilhelm',
        localName: 'Enduwa Kombuglu',
        lat: -5.78,
        lon: 145.03,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Rising 4,509 meters above glacial alpine lakes and mossy cloud forests, Papua New Guinea’s highest summit occasionally catches a dusting of equatorial snow.',
        funFact: 'From the summit ridge at dawn on a clear morning, climbers can glimpse both the Bismarck Sea to the north and the Coral Sea to the south.'
      },
      {
        id: 'pg_rabaul_tavurvur',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Rabaul Caldera & Tavurvur',
        pillTitle: 'Rabaul Caldera',
        localName: 'East New Britain',
        lat: -4.24,
        lon: 152.21,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'Ringed by dramatic volcanic cones above Simpson Harbour, active Mount Tavurvur rises beside warm geothermal shores where megapode birds bury eggs in volcanic sand.',
        funFact: 'Local Tolai communities harvest geothermal heat along the bay’s black-sand beaches to cook megapode eggs naturally.'
      },
      {
        id: 'pg_bird_of_paradise',
        category: 'wildlife',
        art: 'bird_of_paradise',
        title: 'Raggiana Bird-of-Paradise',
        pillTitle: 'Bird-of-Paradise',
        localName: 'Kumul Highland Forests',
        lat: -6.15,
        lon: 145.42,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'Papua New Guinea’s national emblem, the kumul dazzles with cascading vermilion and golden plumes as males perform choreographed courtship dances in sunlit canopy clearings.',
        funFact: 'Over 35 species of birds-of-paradise live in New Guinea’s forests—more than anywhere else on the planet.'
      },
      {
        id: 'pg_queen_alexandra',
        category: 'wildlife',
        art: 'monarch_butterfly',
        title: 'Queen Alexandra’s Birdwing',
        pillTitle: 'Birdwing Butterfly',
        localName: 'Oro Province Rainforest',
        lat: -8.78,
        lon: 148.24,
        interaction: 'hop',
        story: 'Soaring high through coastal rainforests of eastern Papua, this iridescent turquoise-and-gold giant is the largest butterfly species on Earth.',
        funFact: 'Female Queen Alexandra’s birdwings can reach a wingspan of 28 centimeters—wider than an open storybook.'
      },
      {
        id: 'pg_tree_kangaroo',
        category: 'wildlife',
        art: 'kangaroo',
        title: 'Matschie’s Tree-Kangaroo',
        pillTitle: 'Tree-Kangaroo',
        localName: 'Huon Peninsula Cloud Forest',
        lat: -6.10,
        lon: 146.90,
        interaction: 'hop',
        story: 'Clad in chestnut and golden fur, this agile marsupial leaps gracefully between moss-draped branches high in the misty cloud forests of the Huon Peninsula.',
        funFact: 'Unlike ground-dwelling kangaroos, tree-kangaroos can move their back legs independently to climb trunks and walk along narrow limbs.'
      },
      {
        id: 'pg_mumu_feast',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Mumu Earth-Oven Feast',
        pillTitle: 'Mumu Earth Feast',
        localName: 'Highlands Villages',
        lat: -6.05,
        lon: 145.10,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'Sweet potato (kaukau), highland greens, taro, and savory cuts are layered with banana leaves over fire-heated stones until tender and fragrant with woodsmoke.',
        funFact: 'A mumu pit is opened only when guests have gathered, turning the unveiling of the steaming leaf parcels into the centerpiece of hospitality.'
      },
      {
        id: 'pg_sago_sepik',
        category: 'cuisine',
        art: 'seafood_bowl',
        title: 'Sago & Sepik River Fish',
        pillTitle: 'Sago & Sepik Fish',
        localName: 'East Sepik Basin',
        lat: -4.22,
        lon: 142.82,
        interaction: 'steam',
        story: 'Along the meandering Sepik River, starchy flour washed from wild sago palms is griddled into crisp flatbreads and paired with smoked river fish and coconut greens.',
        funFact: 'A single mature sago palm can yield hundreds of kilograms of nourishing starch, sustaining river communities year-round.'
      },
      {
        id: 'pg_kundu_drum',
        category: 'music',
        art: 'djembe_drum',
        title: 'Kundu Hourglass Drum',
        pillTitle: 'Kundu Drum',
        localName: 'Madang & Highlands',
        lat: -5.22,
        lon: 145.80,
        interaction: 'music',
        story: 'Carved from a single piece of hardwood and topped with a stretched lizard-skin membrane tuned with tiny beads of beeswax, the kundu anchors ceremonial song across the nation.',
        funFact: 'Warming the drumhead gently near a fire tightens the skin and raises its pitch just before a village sing-sing begins.'
      },
      {
        id: 'pg_goroka_singsing',
        category: 'festival',
        art: 'ceremony_dance',
        title: 'Goroka & Hagen Sing-Sing',
        pillTitle: 'Goroka Sing-Sing',
        localName: 'Eastern & Western Highlands',
        lat: -6.08,
        lon: 145.38,
        interaction: 'confetti',
        story: 'Over a hundred highland and coastal groups gather each year in dazzling bilas regalia—clay masks, shell necklaces, and feathered headdresses—to celebrate peace through dance.',
        funFact: 'Papua New Guinea is home to more than 840 living languages—over a tenth of all human languages spoken on Earth.'
      },
      {
        id: 'pg_michael_somare',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Sir Michael Somare',
        localName: 'Port Moresby & East Sepik',
        lat: -9.44,
        lon: 147.18,
        interaction: 'glow',
        story: 'Revered as the “Father of the Nation,” Grand Chief Sir Michael Somare (1936–2021) guided Papua New Guinea peacefully to independence in 1975 and served as its first Prime Minister.',
        funFact: 'Holding the traditional Sepik title of Sana, he championed uniting hundreds of diverse tribes under one constitutional democracy.'
      },
      {
        id: 'pg_lakatoi_canoe',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Lakatoi Hiri Vessel',
        localName: 'Gulf of Papua',
        lat: -9.48,
        lon: 147.12,
        interaction: 'zoom',
        story: 'Multi-hulled Motu sailing rafts crowned with crab-claw sails once rode the southeast trade winds each year to trade clay pots for Gulf sago during the epic Hiri voyages.',
        funFact: 'Every September, Port Moresby’s Hiri Moale Festival celebrates the return of the lakatoi with canoe races and coastal song.'
      }
    ]
  },

  // =========================================================================
  // SAMOA (WS)
  // =========================================================================
  WS: {
    iso2: 'WS',
    tagline: 'Faʻa Sāmoa & Emerald Lagoons',
    subtitle: 'Lush volcanic peaks, ocean trenches, and timeless Polynesian kinship on Upolu and Savaiʻi.',
    palette: {
      land: '#A9CF8C',
      landShade: '#75A362',
      sea: '#B5E0DC',
      seaDeep: '#8FC8C6',
      accent: '#D65E49',
      secondary: '#E3AE48',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'coral_breeze',
      clouds: 4
    },
    geographyLabels: [
      { text: 'APOLIMA STRAIT', lat: -13.82, lon: -172.14, x: 0.48, y: 0.50, kind: 'sea', rotate: -14, maxDriftKm: 60 },
      { text: 'MOUNT SILISILI', lat: -13.62, lon: -172.49, x: 0.28, y: 0.36, kind: 'range', rotate: 0 },
      { text: 'SOUTH PACIFIC', lat: -14.25, lon: -171.6, x: 0.78, y: 0.84, kind: 'sea', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: -13.62, lon: -172.49, scale: 1.15 },
      { kind: 'volcano', lat: -13.54, lon: -172.39, scale: 0.95 },
      { kind: 'forest_cluster', lat: -13.97, lon: -171.72, scale: 1.05 },
      { kind: 'forest_cluster', lat: -13.50, lon: -172.74, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Vaʻa & Fautasi Lagoon Crossing',
        points: [[0.38, 0.52], [0.50, 0.54], [0.64, 0.58]],
        speed: 0.08,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Apia to Salelologa Ferry',
        points: [[0.72, 0.52], [0.56, 0.50], [0.42, 0.48]],
        speed: 0.075,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.12,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xffb85c
    },
    vignettes: [
      {
        id: 'ws_to_sua',
        category: 'landmark',
        art: 'blue_hole',
        title: 'To-Sua Ocean Trench',
        localName: 'Lotofaga, Upolu',
        lat: -14.01,
        lon: -171.46,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'A dramatic 30-meter volcanic sinkhole framed by tropical gardens drops down to a luminous saltwater pool fed directly by the South Pacific through a submerged lava cave.',
        funFact: 'In Samoan, “To-Sua” literally translates to “giant swimming hole,” and a sturdy wooden ladder descends straight to its floating platform.'
      },
      {
        id: 'ws_alofaaga',
        category: 'landmark',
        art: 'cliff_headland',
        title: 'Alofaaga Blowholes',
        localName: 'Taga, Savaiʻi',
        lat: -13.80,
        lon: -172.35,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Ocean swells surge beneath dark basalt lava tubes along Savaiʻi’s southern coast, blasting thundering geysers of sea spray skyward through natural vents.',
        funFact: 'Local villagers sometimes drop empty coconut husks into the vents to show visitors how powerfully the ocean jets launch them into the air.'
      },
      {
        id: 'ws_pulemelei',
        category: 'landmark',
        art: 'stepped_mound',
        title: 'Pulemelei Ancient Mound',
        pillTitle: 'Pulemelei Mound',
        localName: 'Palauli, Savaiʻi',
        lat: -13.74,
        lon: -172.32,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Rising twelve meters high in stepped volcanic basalt amidst rainforest palms, Pulemelei is the largest ancient stone structure in all of Polynesia.',
        funFact: 'Archaeologists date its ceremonial construction to between 1100 and 1400 CE, testifying to Samoa’s deep role as a cradle of Polynesian culture.'
      },
      {
        id: 'ws_manumea',
        category: 'wildlife',
        art: 'dove_pigeon',
        title: 'Manumea (Little Dodo)',
        pillTitle: 'Manumea Dove',
        localName: 'Upolu & Savaiʻi Cloud Forests',
        lat: -13.95,
        lon: -171.74,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'Samoa’s rare, chestnut-winged national bird is a tooth-billed forest pigeon found nowhere else on Earth, sheltering in quiet highland canopies.',
        funFact: 'Genetic studies show the manumea is one of the closest living relatives of the extinct dodo, earning it the nickname “little dodo.”'
      },
      {
        id: 'ws_laumei_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Laumei (Green Sea Turtle)',
        pillTitle: 'Green Sea Turtle',
        localName: 'Savaiʻi Coral Reefs',
        lat: -13.72,
        lon: -172.22,
        interaction: 'hop',
        story: 'Gentle green sea turtles glide through seagrass meadows and coral lagoons around Savaiʻi and Upolu, protected by village sanctuaries and ancient Samoan legends.',
        funFact: 'In the cherished Samoan legend of Sina and the turtle, a singing call by the sea cliffs still honors the bond between villagers and laumei.'
      },
      {
        id: 'ws_teuila_flora',
        category: 'flora',
        art: 'date_palm_oasis',
        title: 'Teuila Ginger & Palms',
        pillTitle: 'Teuila Ginger',
        localName: 'Vailima, Upolu',
        lat: -13.86,
        lon: -171.76,
        interaction: 'petals',
        story: 'Vibrant crimson torches of the teuila red ginger bloom beside towering breadfruit and coconut palms in Upolu’s hillside gardens and coastal villages.',
        funFact: 'The teuila is Samoa’s national flower and gives its name to the country’s joyful annual cultural festival every September.'
      },
      {
        id: 'ws_oka_ia',
        category: 'cuisine',
        art: 'ceviche_dish',
        title: 'Oka Iʻa (Coconut Fish)',
        pillTitle: 'Oka Iʻa Fish',
        localName: 'Apia Markets',
        lat: -13.83,
        lon: -171.76,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'Freshly caught yellowfin tuna is diced and bathed in zesty lime juice, rich hand-squeezed coconut cream (peʻepeʻe), crisp cucumber, and spring onion.',
        funFact: 'Served cool alongside roasted taro or breadfruit, oka iʻa is a centerpiece of both everyday coastal lunches and royal welcoming feasts.'
      },
      {
        id: 'ws_palusami',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Palusami & Sunday Umu',
        pillTitle: 'Palusami & Umu',
        localName: 'Village Fale',
        lat: -13.89,
        lon: -171.60,
        interaction: 'steam',
        story: 'Young taro leaves are folded into neat parcels filled with velvety coconut cream and onion, then baked over glowing stones in the traditional Sunday toʻonaʻi earth oven.',
        funFact: 'Every Sunday morning across Samoa, aromatic smoke from family umu ovens drifts gently through open-sided beachfront fale.'
      },
      {
        id: 'ws_pate_drum',
        category: 'music',
        art: 'slit_drum',
        title: 'Pātē Slit Drum',
        localName: 'Upolu Village Malae',
        lat: -13.85,
        lon: -171.82,
        interaction: 'music',
        story: 'Carved from resonant milo wood, the pātē produces crisp, syncopated melodies that guide synchronized seated sāsā dances and spirited village storytelling.',
        funFact: 'A single pātē master can shift tempo in a heartbeat, cuing dozens of dancers to clap, slap, and gesture in razor-sharp unison.'
      },
      {
        id: 'ws_siapo_craft',
        category: 'festival',
        art: 'woven_rug',
        title: 'Siapo Barkcloth & Teuila',
        pillTitle: 'Siapo Barkcloth',
        localName: 'Savaiʻi & Apia',
        lat: -13.66,
        lon: -172.62,
        interaction: 'confetti',
        story: 'Paper-mulberry bark is soaked, beaten, and rubbed over carved wooden boards with natural red clay and candlenut soot to create luminous siapo textiles.',
        funFact: 'Samoa’s Teuila Festival fills Apia’s waterfront with siapo artistry, siva dance, fire-knife (siva afi) performances, and fautasi boat races.'
      },
      {
        id: 'ws_albert_wendt',
        category: 'figure',
        art: 'poet_writer',
        title: 'Albert Wendt',
        localName: 'Apia, Upolu',
        lat: -13.83,
        lon: -171.78,
        interaction: 'glow',
        story: 'Born in Apia in 1939, novelist and poet Albert Wendt became a foundational voice of modern Pacific literature, celebrating faʻa Sāmoa and Oceanic storytelling worldwide.',
        funFact: 'His landmark 1973 novel “Sons for the Return Home” was the first novel published by a Samoan author, inspiring generations of Pacific writers.'
      },
      {
        id: 'ws_vaa_fautasi',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Vaʻa & Fautasi Longboat',
        pillTitle: 'Fautasi Longboat',
        localName: 'Apolima Strait',
        lat: -13.84,
        lon: -172.10,
        interaction: 'zoom',
        story: 'From nimble single-person vaʻa outriggers to thunderous 45-rower fautasi longboats, Samoan paddling craft turn lagoons and straits into living highways.',
        funFact: 'During Independence Day fautasi races, village crews train for months to row longboats over seven kilometers of open Pacific swell in unison.'
      }
    ]
  },

  // =========================================================================
  // TONGA (TO)
  // =========================================================================
  TO: {
    iso2: 'TO',
    tagline: 'Coral Trilithon & Whale Kingdoms',
    subtitle: 'Polynesia’s unbroken kingdom of ancient coral monuments, singing whales, and woven ngatu.',
    palette: {
      land: '#C4D89C',
      landShade: '#8FB373',
      sea: '#B4DFDF',
      seaDeep: '#8EC5CE',
      accent: '#C94D44',
      secondary: '#DFAB4F',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'coral_breeze',
      clouds: 4
    },
    geographyLabels: [
      { text: 'TONGA TRENCH', lat: -20.5, lon: -173.4, x: 0.80, y: 0.54, kind: 'sea', rotate: -72 },
      { text: 'VAVAʻU ARCHIPELAGO', lat: -18.62, lon: -173.98, x: 0.62, y: 0.22, kind: 'archipelago', rotate: -6 },
      { text: 'SOUTH PACIFIC', lat: -21, lon: -176.2, x: 0.20, y: 0.68, kind: 'sea', rotate: -14 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: -19.67, lon: -175.01, scale: 1.05 },
      { kind: 'volcano', lat: -19.75, lon: -175.07, scale: 0.9 },
      { kind: 'forest_cluster', lat: -21.38, lon: -174.93, scale: 1.0 },
      { kind: 'mountain_chain', lat: -18.62, lon: -173.99, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Kalia Voyaging Route',
        points: [[0.38, 0.78], [0.50, 0.50], [0.62, 0.24]],
        speed: 0.075,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Haʻapai & Vavaʻu Island Ferry',
        points: [[0.44, 0.76], [0.54, 0.48], [0.64, 0.26]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 0.96,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xf7b952
    },
    vignettes: [
      {
        id: 'to_haamonga',
        category: 'landmark',
        art: 'megalith_trilithon',
        title: 'Haʻamonga ʻa Maui',
        localName: 'Niutōua, Tongatapu',
        lat: -21.14,
        lon: -175.05,
        landmarkIndex: 0,
        interaction: 'sparkle',
        photoHint: 'hero',
        story: 'Carved from three massive coral-limestone slabs around 1200 CE under the 11th Tuʻi Tonga, this five-meter-tall trilithon archway stands as Polynesia’s grandest megalithic gate.',
        funFact: 'Notches atop its crossbeam align with the rising sun on the June and December solstices, serving as an ancient Polynesian seasonal calendar.'
      },
      {
        id: 'to_lapaha_langi',
        category: 'landmark',
        art: 'megalith_trilithon',
        title: 'Royal Tombs of Lapaha',
        pillTitle: 'Lapaha Tombs',
        localName: 'Muʻa, Tongatapu',
        lat: -21.18,
        lon: -175.12,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'More than twenty terraced coral-stone platforms (langi) mark the ancient maritime capital of the Tuʻi Tonga empire, whose voyaging networks spanned the central Pacific.',
        funFact: 'Some interlocking coral blocks in the royal langi weigh over 30 tons and were floated across the lagoon on massive double-hulled rafts.'
      },
      {
        id: 'to_mapu_a_vaea',
        category: 'landmark',
        art: 'cliff_headland',
        title: 'Mapu ʻa Vaea Blowholes',
        pillTitle: 'Vaea Blowholes',
        localName: 'Houma Coast, Tongatapu',
        lat: -21.18,
        lon: -175.34,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Along five kilometers of sculpted coral reef, hundreds of natural sea-level chimneys send whistling plumes of white spray up to 30 meters into the trade winds.',
        funFact: 'Their poetic Tongan name means “Whistles of the Noble Vaea,” celebrating the musical roar of the incoming Pacific tide.'
      },
      {
        id: 'to_humpback_whale',
        category: 'wildlife',
        art: 'whale',
        title: 'Humpback Whales (Tofuaʻa)',
        pillTitle: 'Humpback Whales',
        localName: 'Vavaʻu & Haʻapai Lagoons',
        lat: -18.65,
        lon: -173.98,
        interaction: 'hop',
        photoHint: 'wildlife',
        story: 'Every July through October, humpback whales migrate thousands of kilometers from Antarctic feeding grounds to nurse newborn calves and sing in Tonga’s warm, sheltered waters.',
        funFact: 'Tonga’s calm island channels are one of the very few places on Earth where visitors may quietly swim alongside migrating humpback whales under strict conservation rules.'
      },
      {
        id: 'to_kaka_parrot',
        category: 'wildlife',
        art: 'tropical_parrot',
        title: 'Red Shining Parrot (Kākā)',
        pillTitle: 'Kākā Parrot',
        localName: 'ʻEua National Park',
        lat: -21.38,
        lon: -174.93,
        interaction: 'hop',
        story: 'On rugged, ancient ʻEua Island, emerald-and-scarlet kākā parrots swoop through towering rainforests of banyan and native hardwood.',
        funFact: 'ʻEua is geologically the oldest island in Tonga, formed more than 40 million years ago with dramatic limestone sea cliffs and caves.'
      },
      {
        id: 'to_haapai_reef',
        category: 'flora',
        art: 'coral_reef',
        title: 'Haʻapai Coral Gardens',
        pillTitle: 'Haʻapai Coral Reef',
        localName: 'Lifuka & Uiha Atolls',
        lat: -19.80,
        lon: -174.35,
        interaction: 'petals',
        story: 'Low-lying coral atolls encircled by shimmering barrier reefs shelter sea anemones, giant clams, and vibrant reef fish just west of the abyssal Tonga Trench.',
        funFact: 'Just east of the islands, the Tonga Trench plunges over 10,800 meters deep—the second-deepest ocean trench on Earth.'
      },
      {
        id: 'to_ota_ika',
        category: 'cuisine',
        art: 'ceviche_dish',
        title: 'ʻOta ʻIka (Coconut Fish)',
        pillTitle: 'ʻOta ʻIka Fish',
        localName: 'Nukuʻalofa',
        lat: -21.14,
        lon: -175.20,
        interaction: 'steam',
        photoHint: 'cuisine',
        story: 'Tender cubes of fresh reef fish or tuna are marinated in bright lemon and lime juice, then swirled into rich coconut cream with ripe tomato, cucumber, and chili.',
        funFact: 'Tonga’s volcanic islands also grow prized sweet vanilla beans, especially in Vavaʻu, adding fragrant notes to local desserts.'
      },
      {
        id: 'to_lu_pulu',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Lū Pulu & Pola Feast',
        pillTitle: 'Lū Pulu Feast',
        localName: 'Tongatapu Villages',
        lat: -21.16,
        lon: -175.18,
        interaction: 'steam',
        story: 'Savory beef, onions, and creamy coconut milk are wrapped in young taro leaves and baked in an ʻumu earth oven, served on woven coconut-frond trays called pola.',
        funFact: 'At grand Tongan feasts, woven pola platters stretch for meters and are piled high with yams, roast pig, reef fish, and tropical fruits.'
      },
      {
        id: 'to_fangufangu',
        category: 'music',
        art: 'panpipe_quena',
        title: 'Fangufangu Nose Flute',
        pillTitle: 'Nose Flute',
        localName: 'Royal Court & Villages',
        lat: -21.14,
        lon: -175.22,
        interaction: 'music',
        story: 'Played softly with breath from one nostril, this bamboo flute produces gentle, haunting melodies traditionally used to awaken royalty at dawn and accompany quiet reflection.',
        funFact: 'In Tongan culture, breath from the nose (fangu) was revered as pure and refined, making the fangufangu an instrument of noble grace.'
      },
      {
        id: 'to_ngatu_lakalaka',
        category: 'festival',
        art: 'woven_rug',
        title: 'Ngatu Tapa & Lakalaka',
        pillTitle: 'Ngatu & Lakalaka',
        localName: 'Tongatapu & Vavaʻu',
        lat: -21.15,
        lon: -175.16,
        interaction: 'confetti',
        story: 'Women’s groups join together to beat and paint sweeping sheets of ngatu barkcloth, while grand lakalaka choral dances unite poetry, polyphony, and synchronized hand gestures.',
        funFact: 'UNESCO proclaimed the Tongan lakalaka a Masterpiece of the Oral and Intangible Heritage of Humanity in 2003.'
      },
      {
        id: 'to_queen_salote',
        category: 'figure',
        art: 'poet_writer',
        title: 'Queen Sālote Tupou III',
        pillTitle: 'Queen Sālote III',
        localName: 'Royal Palace, Nukuʻalofa',
        lat: -21.13,
        lon: -175.20,
        interaction: 'glow',
        story: 'Reigning from 1918 to 1965, beloved monarch Queen Sālote Tupou III preserved Tonga’s sovereignty, championed education, and composed over a hundred cherished lakalaka poems and love songs.',
        funFact: 'Her poetry—still sung across Tonga today—uses rich metaphors of island flowers, fragrances, and ocean winds to record Tongan history.'
      },
      {
        id: 'to_kalia_canoe',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Kalia Double-Hulled Canoe',
        pillTitle: 'Kalia Canoe',
        localName: 'Haʻapai & Vavaʻu Seas',
        lat: -19.70,
        lon: -174.50,
        interaction: 'zoom',
        story: 'Guided by star compasses, ocean swells, and seabird flight paths, Tongan navigators sailed swift double-hulled kalia canoes across thousands of kilometers of open Pacific.',
        funFact: 'Tonga is the only Pacific island nation never formally colonized by a foreign power, maintaining an unbroken royal lineage.'
      }
    ]
  }
};

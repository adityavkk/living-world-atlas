// Bespoke Museum-Storybook Living Country Worlds — The Americas (12 Nations)
// Shared Art Bible: warm antique cotton paper, sepia ink (#4E3829), matte gouache washes,
// and geographically accurate interactive vignettes spanning all 7 cultural pillars.

export const AMERICAS_WORLDS = {
  // ===========================================================================
  // 1. UNITED STATES (US)
  // ===========================================================================
  US: {
    iso2: 'US',
    tagline: 'Canyons, Jazz & Coast-to-Coast Rails',
    subtitle: 'From red-rock mesas and golden-gate fog to Mississippi jazz halls and glowing harbor torches.',
    palette: {
      land: '#D9CFA6',
      landShade: '#B6A879',
      sea: '#C5DDE0',
      seaDeep: '#A6C6D0',
      accent: '#C95442',
      secondary: '#4E7D9E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'eagles',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Rocky Mountains', lat: 41.5, lon: -107.5, x: 0.30, y: 0.44, kind: 'range', rotate: -18 },
      { text: 'Mississippi River', lat: 34.5, lon: -91, x: 0.60, y: 0.54, kind: 'river', rotate: 12 },
      { text: 'Atlantic Ocean', lat: 35.5, lon: -71.5, x: 0.90, y: 0.62, kind: 'sea', rotate: -24 },
      { text: 'Pacific Ocean', lat: 34.5, lon: -124.2, x: 0.10, y: 0.60, kind: 'sea', rotate: 22 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 40.34, lon: -105.68, scale: 1.25 },
      { kind: 'mountain_chain', lat: 35.61, lon: -83.49, scale: 0.95 },
      { kind: 'forest_cluster', lat: 47.61, lon: -121.80, scale: 1.05 },
      { kind: 'sand_dunes', lat: 33.25, lon: -111.50, scale: 0.95 },
      { kind: 'forest_cluster', lat: 44.15, lon: -72.58, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Transcontinental Zephyr',
        points: [[0.14, 0.54], [0.46, 0.48], [0.83, 0.43]],
        speed: 0.085,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'New England Schooner',
        points: [[0.86, 0.36], [0.90, 0.46], [0.84, 0.58]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['pine_tree', 'oak_tree', 'cactus', 'snow_peak', 'cabin_mini'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb35c
    },
    vignettes: [
      {
        id: 'us_statue_liberty',
        category: 'landmark',
        art: 'statue_liberty',
        title: 'Statue of Liberty',
        localName: 'Liberty Island, New York',
        lat: 40.6892,
        lon: -74.0445,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Designed by Frédéric Auguste Bartholdi with an internal iron framework by Gustave Eiffel, this copper beacon welcomed millions of sea travelers into New York Harbor.',
        funFact: 'Its signature verdigris patina took about twenty years of salty harbor air to transform the original reddish-brown copper.'
      },
      {
        id: 'us_golden_gate',
        category: 'landmark',
        art: 'golden_gate',
        title: 'Golden Gate Bridge',
        localName: 'San Francisco Strait',
        lat: 37.8199,
        lon: -122.4783,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Spanning the foggy Pacific strait between San Francisco and Marin County, its Art Deco towers are painted in warm International Orange to glow through coastal mist.',
        funFact: 'The bridge cables contain roughly 80,000 miles of steel wire—enough to circle the Earth more than three times.'
      },
      {
        id: 'us_grand_canyon',
        category: 'landmark',
        art: 'canyon_gorge',
        title: 'Grand Canyon',
        localName: 'Colorado Plateau, Arizona',
        lat: 36.1069,
        lon: -112.1129,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Carved over millions of years by the Colorado River, the canyon exposes nearly two billion years of layered sandstone, limestone, and schist across ancestral Hopi, Havasupai, and Navajo homelands.',
        funFact: 'Temperatures at the canyon floor along the river can be more than 14°C warmer than at the pine-shaded rim above.'
      },
      {
        id: 'us_bison',
        category: 'wildlife',
        art: 'bison',
        title: 'American Bison',
        localName: 'Yellowstone & Great Plains',
        lat: 44.4280,
        lon: -110.5885,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'North America’s heaviest land mammal once roamed the prairies in tens of millions and remains deeply woven into Plains Indigenous lifeways and grassland ecology.',
        funFact: 'Despite weighing up to 900 kilograms, a bison can sprint at 55 km/h and pivot agilely through deep winter snow.'
      },
      {
        id: 'us_transcontinental_rail',
        category: 'transport',
        art: 'steam_train',
        title: 'Transcontinental Zephyr',
        pillTitle: 'Cross-Country Rail',
        localName: 'Promontory Summit & Sierra',
        lat: 41.6186,
        lon: -112.5475,
        interaction: 'zoom',
        story: 'Linked by the Golden Spike in Utah in 1869 by thousands of Chinese, Irish, and American rail workers, coast-to-coast trains still glide through the Rocky Mountains and Sierra Nevada.',
        funFact: 'Today’s California Zephyr route crosses 2,438 miles between Chicago and San Francisco Bay, climbing over 2,800 meters through Moffat Tunnel.'
      },
      {
        id: 'us_saguaro',
        category: 'flora',
        art: 'saguaro_cactus',
        title: 'Saguaro Forest',
        localName: 'Sonoran Desert, Arizona',
        lat: 32.30,
        lon: -111.15,
        interaction: 'petals',
        story: 'Standing like pleated desert sentinels, giant saguaros store monsoon rainwater in expandable ribs and bloom with creamy white night flowers pollinated by bats.',
        funFact: 'A saguaro may live 150 to 200 years and often waits 50 to 75 years before sprouting its very first side arm.'
      },
      {
        id: 'us_gumbo',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Louisiana Gumbo',
        localName: 'Bayou & New Orleans',
        lat: 29.9511,
        lon: -90.0715,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'A slow-simmered stew born from West African okra traditions, Choctaw filé powder, and French-Acadian dark roux, ladled steaming over rice across southern Louisiana.',
        funFact: 'The word gumbo traces back to the West African Bantu word ki ngombo, meaning okra.'
      },
      {
        id: 'us_bbq',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Wood-Smoked Barbecue',
        pillTitle: 'Smoked Barbecue',
        localName: 'Central Texas & Carolinas',
        lat: 30.2672,
        lon: -97.7431,
        interaction: 'steam',
        story: 'Rooted in Caribbean barbacoa pit-roasting and African American pitmaster craft, regional styles celebrate post oak, hickory, and fruitwood smoke over long embers.',
        funFact: 'Every barbecue region debates its own signature glaze—from vinegar-pepper in eastern North Carolina to tangy tomato-molasses in Kansas City.'
      },
      {
        id: 'us_appalachian_fiddle',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Appalachian Fiddle & Banjo',
        pillTitle: 'Fiddle & Banjo',
        localName: 'Blue Ridge Mountains',
        lat: 35.5951,
        lon: -82.5515,
        interaction: 'music',
        story: 'In mountain porches and square dances, Scots-Irish fiddle reels met the West African-derived banjo to spark old-time string bands, bluegrass, and country music.',
        funFact: 'Early American banjos were crafted from hollowed gourds with animal-skin heads, modeled directly on West African lutes like the akonting.'
      },
      {
        id: 'us_albuquerque_balloons',
        category: 'festival',
        art: 'hot_air_balloon_mini',
        title: 'Albuquerque Balloon Fiesta',
        pillTitle: 'Balloon Fiesta',
        localName: 'Rio Grande Valley, New Mexico',
        lat: 35.1945,
        lon: -106.5973,
        interaction: 'confetti',
        story: 'Each October dawn, hundreds of painted hot-air balloons lift together into the crisp desert sky during the Mass Ascension over the Sandia foothills.',
        funFact: 'Pilots use the "Albuquerque Box"—opposite wind currents at different altitudes—to drift out and steer right back to the launch field.'
      },
      {
        id: 'us_louis_armstrong',
        category: 'figure',
        art: 'musician_figure',
        title: 'Louis Armstrong',
        localName: 'New Orleans & Queens',
        lat: 32.3668,
        lon: -86.3000,
        interaction: 'glow',
        story: 'Growing up in New Orleans, trumpeter and vocalist Louis "Satchmo" Armstrong reshaped 20th-century music by turning jazz into a joyous art of solo improvisation.',
        funFact: 'His 1920s Hot Five and Hot Seven recordings pioneered scat singing and set the rhythmic phrasing still heard in modern jazz and pop.'
      },
      {
        id: 'us_katherine_johnson',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Katherine Johnson',
        localName: 'Hampton, Virginia',
        lat: 37.0900,
        lon: -76.3800,
        interaction: 'glow',
        story: 'A trailblazing NASA orbital mathematician at Langley Research Center, Katherine Johnson calculated the flight trajectories for Project Mercury and the Apollo 11 Moon landing.',
        funFact: 'Before his 1962 orbital flight, astronaut John Glenn famously asked for Katherine Johnson to personally double-check the electronic computer’s numbers.'
      }
    ]
  },

  // ===========================================================================
  // 2. CANADA (CA)
  // ===========================================================================
  CA: {
    iso2: 'CA',
    tagline: 'Boreal Lakes, Maple & Northern Lights',
    subtitle: 'Glacial turquoise peaks, crimson autumn sugarbushes, and starry subarctic skies from sea to sea.',
    palette: {
      land: '#B9CCA8',
      landShade: '#8BA687',
      sea: '#BED6DE',
      seaDeep: '#9EBECA',
      accent: '#C44D3F',
      secondary: '#4E8CA0',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'aurora',
      birds: 'gulls',
      skyMood: 'nordic_twilight',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Canadian Rockies', lat: 52.8, lon: -117.5, x: 0.24, y: 0.62, kind: 'range', rotate: -26 },
      { text: 'Hudson Bay', lat: 59.5, lon: -85, x: 0.56, y: 0.45, kind: 'sea', rotate: 0 },
      { text: 'St. Lawrence River', lat: 46.7, lon: -72.5, x: 0.78, y: 0.72, kind: 'river', rotate: -22 },
      { text: 'Arctic Ocean', lat: 74.0, lon: -132.0, x: 0.44, y: 0.14, kind: 'sea', rotate: 6 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 51.49, lon: -115.92, scale: 1.25 },
      { kind: 'forest_cluster', lat: 46.81, lon: -71.21, scale: 1.05 },
      { kind: 'forest_cluster', lat: 49.28, lon: -123.12, scale: 1.0 },
      { kind: 'forest_cluster', lat: 54.00, lon: -106.00, scale: 1.1 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Trans-Canada Rail',
        points: [[0.18, 0.73], [0.48, 0.75], [0.80, 0.74]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Maritime Schooner',
        points: [[0.85, 0.68], [0.91, 0.72], [0.88, 0.79]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.18,
      propTypes: ['pine_tree', 'snow_peak', 'cabin_mini', 'glacier_peak'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0x7be0c3
    },
    vignettes: [
      {
        id: 'ca_banff',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Banff & Lake Louise',
        localName: 'Alberta Rockies',
        lat: 51.4254,
        lon: -116.1773,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Founded in 1885 as Canada’s first national park, Banff cradles glacier-fed lakes whose fine suspended rock flour turns the water luminous turquoise.',
        funFact: 'The emerald glow of Lake Louise peaks in July and August when melting glaciers carry fresh silt down from Mount Victoria.'
      },
      {
        id: 'ca_quebec_old_town',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Old Québec Citadel',
        localName: 'Vieux-Québec',
        lat: 46.8123,
        lon: -71.2045,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Perched on Cap Diamant above the St. Lawrence River, Old Québec is the only fortified walled city north of Mexico, crowned by the copper-roofed Château Frontenac.',
        funFact: 'Its cobblestone lanes preserve over 400 years of French-Canadian architecture, from mansard roofs to stone ramparts.'
      },
      {
        id: 'ca_niagara_falls',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Niagara Falls',
        localName: 'Horseshoe Falls, Ontario',
        lat: 43.0799,
        lon: -79.0747,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Draining four of the five Great Lakes over a 51-meter limestone escarpment, Horseshoe Falls sends perpetual rainbows rising through its mist.',
        funFact: 'Hydroelectric stations along the Niagara River convert part of the rushing flow into clean electricity for millions of homes.'
      },
      {
        id: 'ca_polar_bear',
        category: 'wildlife',
        art: 'polar_bear',
        title: 'Churchill Polar Bear',
        pillTitle: 'Churchill Bear',
        localName: 'Hudson Bay, Manitoba',
        lat: 58.7684,
        lon: -94.1650,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Each autumn, polar bears gather along the rocky shores of western Hudson Bay, waiting patiently for sea ice to form so they can travel north.',
        funFact: 'Beneath its translucent hollow fur, a polar bear actually has dark charcoal skin that absorbs warming sunlight.'
      },
      {
        id: 'ca_moose',
        category: 'wildlife',
        art: 'moose',
        title: 'Boreal Moose',
        localName: 'Algonquin & Boreal Forests',
        lat: 45.8372,
        lon: -78.3791,
        interaction: 'hop',
        story: 'Wading shoulder-deep into misty ponds to graze on water lilies, the moose is the largest member of the deer family across Canada’s northern woods.',
        funFact: 'A bull moose grows a brand-new set of broad, palmate antlers every spring and sheds them again after autumn.'
      },
      {
        id: 'ca_maple_sugarbush',
        category: 'flora',
        art: 'maple_tree',
        title: 'Sugar Maple Groves',
        localName: 'Laurentians & Ontario',
        lat: 46.1185,
        lon: -74.5962,
        interaction: 'petals',
        story: 'In early spring, freezing nights and sunny days send sweet sap rising through sugar maples, which Indigenous peoples first taught settlers to tap and boil.',
        funFact: 'It takes roughly 40 liters of clear maple sap to boil down into a single liter of amber maple syrup.'
      },
      {
        id: 'ca_poutine',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Québécois Poutine',
        localName: 'Centre-du-Québec',
        lat: 45.8838,
        lon: -72.4842,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Born in rural Québec diners in the late 1950s, crispy golden fries are layered with fresh squeaky cheddar curds and warm savory gravy.',
        funFact: 'Fresh cheese curds literally squeak against your teeth because their elastic protein strands haven’t yet been refrigerated or pressed.'
      },
      {
        id: 'ca_nanaimo_tourtiere',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Maple Tarts & Butter Pastry',
        pillTitle: 'Maple Butter Tarts',
        localName: 'Cabane à Sucre & Maritimes',
        lat: 44.6488,
        lon: -63.5752,
        interaction: 'steam',
        story: 'From flaky Ontario butter tarts to warm maple-glazed pastries served at spring sugar shacks, Canadian baking celebrates orchard fruit and amber syrup.',
        funFact: 'At a traditional cabane à sucre, hot boiled maple syrup is poured onto fresh packed snow and rolled onto wooden sticks as tire d’érable.'
      },
      {
        id: 'ca_cape_breton_fiddle',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Cape Breton Fiddle',
        localName: 'Nova Scotia Highlands',
        lat: 46.1368,
        lon: -60.1942,
        interaction: 'music',
        story: 'Carried by Scottish Gaelic emigrants and shaped by Acadian and Mi’kmaq neighbors, Cape Breton fiddling drives lively strathspeys and reels at community ceilidhs.',
        funFact: 'The distinctive rhythmic "drive" of Cape Breton bowing mirrors the cadence of spoken Gaelic mouth-music called puirt à beul.'
      },
      {
        id: 'ca_aurora_yukon',
        category: 'festival',
        art: 'aurora_ribbon',
        title: 'Northern Lights Season',
        pillTitle: 'Northern Lights',
        localName: 'Yellowknife & Yukon',
        lat: 62.4540,
        lon: -114.3718,
        interaction: 'confetti',
        story: 'Under crisp subarctic winter skies, solar wind particles collide with upper-atmosphere oxygen and nitrogen, painting emerald and violet curtains overhead.',
        funFact: 'Yellowknife sits directly beneath the auroral oval, offering clear aurora sightings on more than 200 nights a year.'
      },
      {
        id: 'ca_emily_carr',
        category: 'figure',
        art: 'artist_painter',
        title: 'Emily Carr',
        localName: 'Victoria, British Columbia',
        lat: 48.4284,
        lon: -123.3656,
        interaction: 'glow',
        story: 'Painter and writer Emily Carr captured the swirling cathedral light of Pacific Northwest cedar rainforests and documented coastal Indigenous villages with deep reverence.',
        funFact: 'She traveled the coast with a sketching caravan nicknamed "The Elephant" and later won the Governor General’s Award for her memoir Klee Wyck.'
      },
      {
        id: 'ca_dog_sled',
        category: 'transport',
        art: 'dog_sled',
        title: 'Arctic Qamutiik Sled',
        pillTitle: 'Arctic Qamutiik',
        localName: 'Nunavut & Northern Trails',
        lat: 63.7467,
        lon: -68.5170,
        interaction: 'zoom',
        story: 'Engineered by Inuit craftspeople using lashed driftwood and flexible bindings instead of rigid nails, the qamutiik glides smoothly over sea ice and wind-packed snow.',
        funFact: 'Traditional lashings allow the wooden runners to flex over uneven ice ridges without snapping in sub-zero cold.'
      }
    ]
  },

  // ===========================================================================
  // 3. MEXICO (MX)
  // ===========================================================================
  MX: {
    iso2: 'MX',
    tagline: 'Pyramids, Marigolds & Monarch Wings',
    subtitle: 'Sun-baked Maya limestone steps, highland fir sanctuaries, and lively plazas perfumed with cacao and lime.',
    palette: {
      land: '#E8CC96',
      landShade: '#C89B62',
      sea: '#BBDEDB',
      seaDeep: '#97C5C8',
      accent: '#D4563F',
      secondary: '#3F9694',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Sierra Madre', lat: 25, lon: -106, x: 0.34, y: 0.44, kind: 'range', rotate: 34 },
      { text: 'Gulf of Mexico', lat: 24.5, lon: -92.5, x: 0.67, y: 0.38, kind: 'sea', rotate: -10 },
      { text: 'Yucatán Peninsula', lat: 20.3, lon: -89, x: 0.82, y: 0.60, kind: 'region', rotate: 0 },
      { text: 'Pacific Ocean', lat: 18, lon: -108.5, x: 0.24, y: 0.72, kind: 'sea', rotate: 28 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: 19.02, lon: -98.62, scale: 1.2 },
      { kind: 'mountain_chain', lat: 24.50, lon: -105.50, scale: 1.1 },
      { kind: 'sand_dunes', lat: 31.20, lon: -113.50, scale: 0.95 },
      { kind: 'forest_cluster', lat: 17.07, lon: -96.72, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'El Chepe Copper Canyon',
        points: [[0.29, 0.26], [0.35, 0.34], [0.40, 0.40]],
        speed: 0.075,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Sea of Cortez Panga',
        points: [[0.14, 0.22], [0.22, 0.34], [0.26, 0.46]],
        speed: 0.065,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['cactus', 'palm_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffa640
    },
    vignettes: [
      {
        id: 'mx_chichen_itza',
        category: 'landmark',
        art: 'chichen_itza',
        title: 'Chichén Itzá',
        localName: 'El Castillo, Yucatán',
        lat: 20.6843,
        lon: -88.5678,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Built by the Maya as a limestone calendar in stone, the Temple of Kukulcán aligns with the sun so equinox shadows ripple like a feathered serpent down its staircase.',
        funFact: 'The pyramid has 91 steps on each of its four sides plus the top platform—totaling exactly 365 steps for the days of the solar year.'
      },
      {
        id: 'mx_oaxaca_plaza',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Oaxaca Zócalo & Monte Albán',
        pillTitle: 'Monte Albán',
        localName: 'Valle de Oaxaca',
        lat: 17.0654,
        lon: -96.7236,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Cantera-green stone arcades ring Oaxaca’s shaded plaza just below Monte Albán, the mountaintop Zapotec ceremonial capital founded more than 2,500 years ago.',
        funFact: 'Oaxaca is home to sixteen officially recognized Indigenous peoples, each with distinct textile motifs, languages, and culinary traditions.'
      },
      {
        id: 'mx_monarch',
        category: 'wildlife',
        art: 'monarch_butterfly',
        title: 'Monarch Butterfly Sanctuary',
        pillTitle: 'Monarch Butterfly',
        localName: 'Oyamel Forests, Michoacán',
        lat: 19.5665,
        lon: -100.2836,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Every November, millions of monarch butterflies complete a 4,000-kilometer flight from Canada and the US to cluster in warm orange blankets on oyamel fir trees.',
        funFact: 'No single butterfly makes the round trip—it takes four generations to fly north and one long-lived "super generation" to return to Michoacán.'
      },
      {
        id: 'mx_jaguar',
        category: 'wildlife',
        art: 'jaguar',
        title: 'Calakmul Jaguar',
        localName: 'Selva Maya, Campeche',
        lat: 18.1054,
        lon: -89.8108,
        interaction: 'hop',
        story: 'Revered in ancient Maya and Olmec art as guardian of the night forest, the jaguar still patrols the vast tropical canopy of the Calakmul Biosphere Reserve.',
        funFact: 'Unlike most big cats, jaguars love swimming and have the strongest bite force relative to size of any feline.'
      },
      {
        id: 'mx_popocatepetl',
        category: 'flora',
        art: 'volcano_plume',
        title: 'Popocatépetl Volcano',
        pillTitle: 'Popocatépetl',
        localName: 'Trans-Mexican Volcanic Belt',
        lat: 19.0225,
        lon: -98.6278,
        interaction: 'petals',
        story: 'Rising to 5,426 meters beside its twin peak Iztaccíhuatl, "Smoking Mountain" in Nahuatl has watched over the Valley of Mexico since Aztec times.',
        funFact: 'Rich volcanic ash from this belt nourishes Mexico’s fertile highland milpas of heirloom maize, beans, and squash.'
      },
      {
        id: 'mx_tacos',
        category: 'cuisine',
        art: 'tacos_lime',
        title: 'Nixtamal Corn Tacos',
        localName: 'Ciudad de México & Taquerías',
        lat: 19.4326,
        lon: -99.1332,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Warm tortillas pressed from lime-soaked heirloom maize cradle regional fillings from Yucatán cochinita pibil to Baja crispy fish, finished with fresh cilantro and lime.',
        funFact: 'Nixtamalization—soaking maize in alkaline mineral water—was invented in Mesoamerica thousands of years ago to unlock vital niacin and flavor.'
      },
      {
        id: 'mx_mole_chocolate',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Oaxacan Mole & Cacao',
        pillTitle: 'Mole & Cacao',
        localName: 'Los Siete Moles',
        lat: 17.0732,
        lon: -96.7266,
        interaction: 'steam',
        story: 'Slow-toasted chiles, sesame seeds, cinnamon, roasted tomatoes, and bitter stone-ground cacao blend into velvety mole sauces served at weddings and village feasts.',
        funFact: 'The word mole comes from the Nahuatl mōlli, meaning sauce, and Oaxaca alone celebrates seven classic varieties.'
      },
      {
        id: 'mx_mariachi_guitar',
        category: 'music',
        art: 'flamenco_guitar',
        title: 'Mariachi Guitarrón & Vihuela',
        pillTitle: 'Mariachi Guitars',
        localName: 'Jalisco & Guadalajara',
        lat: 20.6597,
        lon: -103.3496,
        interaction: 'music',
        story: 'Born in western Mexico’s Jalisco highlands, mariachi ensembles weave bright trumpets, soaring violins, and the deep acoustic pulse of the round-backed guitarrón.',
        funFact: 'UNESCO inscribed Mexican mariachi as Intangible Cultural Heritage of Humanity for its living role in serenades and community milestones.'
      },
      {
        id: 'mx_dia_de_muertos',
        category: 'festival',
        art: 'dia_de_muertos',
        title: 'Día de los Muertos',
        localName: 'Pátzcuaro & Across Mexico',
        lat: 19.5159,
        lon: -101.6091,
        interaction: 'confetti',
        story: 'Every November, families light beeswax candles and lay bright cempasúchil marigold petals on home ofrendas to joyfully welcome back the memories of departed loved ones.',
        funFact: 'Tissue-paper papel picado banners flutter in the autumn breeze to symbolize the delicate fragility and movement of life.'
      },
      {
        id: 'mx_frida_kahlo',
        category: 'figure',
        art: 'artist_painter',
        title: 'Frida Kahlo',
        localName: 'La Casa Azul, Coyoacán',
        lat: 19.3551,
        lon: -99.1625,
        interaction: 'glow',
        story: 'Working from her cobalt-blue courtyard home in Coyoacán, Frida Kahlo painted fearless self-portraits steeped in Mexican folk art, botanical symbolism, and resilience.',
        funFact: 'Her garden at La Casa Azul was filled with native prickly pears, pre-Hispanic stone sculptures, and pet xoloitzcuintli dogs.'
      },
      {
        id: 'mx_sor_juana',
        category: 'figure',
        art: 'poet_writer',
        title: 'Sor Juana Inés de la Cruz',
        pillTitle: 'Sor Juana Inés',
        localName: 'San Miguel Nepantla',
        lat: 19.0130,
        lon: -98.8420,
        interaction: 'glow',
        story: 'A brilliant 17th-century poet, astronomer, and scholar of New Spain, Sor Juana championed women’s right to education and amassed one of the Americas’ finest libraries.',
        funFact: 'She taught herself to read by age three and composed plays, baroque sonnets, and musical treatises in both Spanish and Nahuatl.'
      },
      {
        id: 'mx_chepe_train',
        category: 'transport',
        art: 'alpine_train',
        title: 'El Chepe Canyon Railway',
        pillTitle: 'El Chepe Railway',
        localName: 'Barrancas del Cobre, Chihuahua',
        lat: 27.5100,
        lon: -107.7600,
        interaction: 'zoom',
        story: 'Climbing from tropical Sinaloa lowlands into the pine-clad Sierra Tarahumara, this mountain railway winds across dramatic gorges deeper than the Grand Canyon.',
        funFact: 'The engineering feat threads through 86 tunnels and crosses 37 bridges along its 650-kilometer route.'
      }
    ]
  },

  // ===========================================================================
  // 4. BRAZIL (BR)
  // ===========================================================================
  BR: {
    iso2: 'BR',
    tagline: 'Emerald Canopy, Samba & Granite Bays',
    subtitle: 'Sunlit Atlantic peaks, winding Amazon tributaries, and rhythms that turn city avenues into rivers of song.',
    palette: {
      land: '#A9CE8B',
      landShade: '#6E9E64',
      sea: '#B8E0DC',
      seaDeep: '#93C7C6',
      accent: '#E06A4A',
      secondary: '#E6B447',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Amazon Basin', lat: -3.5, lon: -62, x: 0.36, y: 0.28, kind: 'river', rotate: -6 },
      { text: 'Pantanal Wetlands', lat: -17.5, lon: -56.5, x: 0.42, y: 0.62, kind: 'region', rotate: 0 },
      { text: 'Atlantic Ocean', lat: -16.5, lon: -35.0, x: 0.86, y: 0.54, kind: 'sea', rotate: -30 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: -3.12, lon: -60.02, scale: 1.35 },
      { kind: 'forest_cluster', lat: -5.50, lon: -65.00, scale: 1.2 },
      { kind: 'mountain_chain', lat: -22.45, lon: -44.60, scale: 0.95 },
      { kind: 'sand_dunes', lat: -2.49, lon: -43.13, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Amazon Riverboat',
        points: [[0.20, 0.28], [0.42, 0.25], [0.64, 0.23]],
        speed: 0.065,
        mode: 'sea'
      },
      {
        kind: 'yellow_tram',
        label: 'Santa Teresa Bondinho',
        points: [[0.72, 0.66], [0.76, 0.70], [0.73, 0.74]],
        speed: 0.06,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.08,
      propTypes: ['palm_tree', 'oak_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffc154
    },
    vignettes: [
      {
        id: 'br_christ_redeemer',
        category: 'landmark',
        art: 'christ_redeemer',
        title: 'Christ the Redeemer',
        localName: 'Cristo Redentor, Rio de Janeiro',
        lat: -22.9519,
        lon: -43.2105,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Standing atop the lush granite dome of Mount Corcovado in Tijuca National Park, this Art Deco monument stretches its arms 28 meters wide over Guanabara Bay.',
        funFact: 'Its outer skin is clad in six million tiny triangular soapstone tiles that resist tropical rain, coastal salt, and cracking.'
      },
      {
        id: 'br_iguazu',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Iguaçu Falls',
        localName: 'Cataratas do Iguaçu',
        lat: -25.6953,
        lon: -54.4367,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Where the Iguaçu River plunges off a basalt plateau into a subtropical gorge, 275 separate cascades roar beneath clouds of mist and darting swifts.',
        funFact: 'In the Indigenous Guarani language, Yguazú simply means "Big Water."'
      },
      {
        id: 'br_salvador_pelourinho',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Pelourinho, Salvador',
        pillTitle: 'Pelourinho',
        localName: 'Bahia',
        lat: -12.9714,
        lon: -38.5108,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Pastel baroque facades cascade down cobblestone hills overlooking All Saints Bay in the historic heart of Afro-Brazilian music, capoeira, and coastal cuisine.',
        funFact: 'Salvador served as Brazil’s first colonial capital from 1549 until 1763 and remains a beacon of Bahian percussion.'
      },
      {
        id: 'br_toucan',
        category: 'wildlife',
        art: 'toucan',
        title: 'Toco Toucan',
        localName: 'Cerrado & Amazon Edge',
        lat: -15.7939,
        lon: -47.8828,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Gliding between fruit-laden fig and palm trees, Brazil’s largest toucan uses its luminous orange bill to pluck berries from slender outer branches.',
        funFact: 'A toucan’s beak looks heavy, yet its honeycomb-like keratin interior makes it feather-light and acts as a radiator to release body heat.'
      },
      {
        id: 'br_jaguar_pantanal',
        category: 'wildlife',
        art: 'jaguar',
        title: 'Pantanal Jaguar',
        localName: 'Mato Grosso Wetlands',
        lat: -17.3400,
        lon: -56.6500,
        interaction: 'hop',
        story: 'Along the sunlit riverbanks of the Pantanal—the world’s largest tropical wetland—jaguars stalk caimans and capybaras with effortless grace.',
        funFact: 'Every jaguar’s rosette coat pattern is as unique as a human fingerprint, allowing researchers to recognize individuals by sight.'
      },
      {
        id: 'br_amazon_canopy',
        category: 'flora',
        art: 'river_delta',
        title: 'Meeting of the Waters',
        pillTitle: 'Amazon Waters',
        localName: 'Encontro das Águas, Manaus',
        lat: -3.1369,
        lon: -59.9036,
        interaction: 'petals',
        story: 'Near Manaus, the dark tea-colored Rio Negro and the sandy-ochre Solimões flow side by side for six kilometers without mixing before uniting as the Amazon.',
        funFact: 'Differences in temperature, speed, and water density keep the two vast rivers cleanly separated like ribbons.'
      },
      {
        id: 'br_feijoada',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Saturday Feijoada',
        localName: 'Feijoada Brasileira',
        lat: -23.5505,
        lon: -46.6333,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Simmered slowly in clay pots, this rich black-bean stew is shared around long weekend tables with toasted cassava farofa, braised collard greens, and bright orange slices.',
        funFact: 'Fresh citrus slices aren’t just garnish—their vitamin C helps balance the hearty richness of the beans.'
      },
      {
        id: 'br_acai_pao',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Amazonian Açaí & Pão de Queijo',
        pillTitle: 'Açaí & Pão Queijo',
        localName: 'Pará & Minas Gerais',
        lat: -1.4558,
        lon: -48.4902,
        interaction: 'steam',
        story: 'In Belém, deep-purple açaí berries harvested from riverine palms are whisked fresh and paired with crunchy manioc flour, while Minas Gerais bakes warm cheese puffs.',
        funFact: 'Pão de queijo is naturally gluten-free because its chewy, golden crust is made from cassava starch rather than wheat.'
      },
      {
        id: 'br_samba_surdo',
        category: 'music',
        art: 'djembe_drum',
        title: 'Samba Bateria & Berimbau',
        pillTitle: 'Samba & Berimbau',
        localName: 'Rio & Bahia',
        lat: -22.9068,
        lon: -43.1729,
        interaction: 'music',
        story: 'Anchored by the heartbeat of the deep surdo bass drum, tamborim, and shaker chocalho, samba percussion unites whole neighborhoods in joyous call-and-response.',
        funFact: 'A full Rio samba school bateria can field more than 300 drummers playing in razor-sharp unison.'
      },
      {
        id: 'br_carnaval',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Carnaval & Frevo Parades',
        pillTitle: 'Carnaval & Frevo',
        localName: 'Rio, Olinda & Salvador',
        lat: -8.0089,
        lon: -34.8553,
        interaction: 'confetti',
        story: 'Every year before Lent, artisans unveil towering floats, feathered costumes, giant Olinda puppets, and street blocos celebrating Brazilian history and satire.',
        funFact: 'In Pernambuco, energetic frevo dancers twirl tiny rainbow umbrellas while performing acrobatic leaps to brass fanfares.'
      },
      {
        id: 'br_oscar_niemeyer',
        category: 'figure',
        art: 'architect_draft',
        title: 'Oscar Niemeyer',
        localName: 'Brasília',
        lat: -15.7998,
        lon: -47.8645,
        interaction: 'glow',
        story: 'Master of sculptural reinforced concrete, architect Oscar Niemeyer shaped Brasília’s soaring cathedral and civic domes, inspired by the curves of Brazil’s mountains and rivers.',
        funFact: 'He worked at his drafting table past his 100th birthday, designing more than 600 buildings across five continents.'
      },
      {
        id: 'br_santa_teresa_tram',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Santa Teresa Bondinho',
        pillTitle: 'Santa Teresa Tram',
        localName: 'Arcos da Lapa, Rio',
        lat: -22.9129,
        lon: -43.1799,
        interaction: 'zoom',
        story: 'Clanging cheerfully over the white 18th-century Lapa Aqueduct, Rio’s open-sided canary-yellow streetcar climbs into the hilltop studios of Santa Teresa.',
        funFact: 'Operating since 1877, it is one of the oldest continuously running electric streetcar systems in the world.'
      }
    ]
  },

  // ===========================================================================
  // 5. PERU (PE)
  // ===========================================================================
  PE: {
    iso2: 'PE',
    tagline: 'Cloud Citadels, Alpacas & Pacific Ceviche',
    subtitle: 'Stone Inca terraces suspended in Andean mist, rainbow highland looms, and sunlit coastal harbors.',
    palette: {
      land: '#DFC597',
      landShade: '#B69368',
      sea: '#BED9DD',
      seaDeep: '#9BBCC7',
      accent: '#C94E44',
      secondary: '#4E948C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Andes Mountains', lat: -11.5, lon: -75.5, x: 0.42, y: 0.56, kind: 'range', rotate: 46 },
      { text: 'Amazon Headwaters', lat: -5.2, lon: -74.5, x: 0.66, y: 0.30, kind: 'river', rotate: -14 },
      { text: 'Pacific Ocean', lat: -12, lon: -81, x: 0.16, y: 0.68, kind: 'sea', rotate: 36 },
      { text: 'Lake Titicaca', lat: -15.8, lon: -69.95, x: 0.72, y: 0.85, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -13.16, lon: -72.54, scale: 1.25 },
      { kind: 'mountain_chain', lat: -9.12, lon: -77.60, scale: 1.15 },
      { kind: 'volcano', lat: -16.29, lon: -71.41, scale: 1.0 },
      { kind: 'forest_cluster', lat: -4.20, lon: -73.25, scale: 1.15 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Sacred Valley Railway',
        points: [[0.56, 0.72], [0.64, 0.77], [0.71, 0.84]],
        speed: 0.075,
        mode: 'rail'
      },
      {
        kind: 'outrigger_canoe',
        label: 'Lake Titicaca Reed Boat',
        points: [[0.69, 0.84], [0.74, 0.86], [0.71, 0.89]],
        speed: 0.055,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.32,
      propTypes: ['snow_peak', 'pine_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb24c
    },
    vignettes: [
      {
        id: 'pe_machu_picchu',
        category: 'landmark',
        art: 'machu_picchu',
        title: 'Machu Picchu',
        localName: 'Sacred Valley, Cusco',
        lat: -13.1631,
        lon: -72.5450,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Constructed in the 15th century under Inca emperor Pachacuti, this granite cloud-forest sanctuary sits on a knife-edge ridge above the winding Urubamba River.',
        funFact: 'Its mortarless ashlar stone walls are fitted so tightly—and angled slightly inward—that they flex and survive major Andean earthquakes.'
      },
      {
        id: 'pe_arequipa_plaza',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Arequipa White City',
        localName: 'Ciudad Blanca & El Misti',
        lat: -16.3989,
        lon: -71.5350,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Carved from pearly white sillar volcanic stone beneath the symmetrical cone of El Misti, Arequipa’s cloisters and plazas glow warm rose at sunset.',
        funFact: 'Its Santa Catalina Monastery is a tranquil walled citadel of indigo and terracotta alleys covering over 20,000 square meters.'
      },
      {
        id: 'pe_alpaca',
        category: 'wildlife',
        art: 'llama_alpaca',
        title: 'Andean Alpaca & Vicuña',
        pillTitle: 'Alpaca & Vicuña',
        localName: 'Altiplano Highlands',
        lat: -15.4900,
        lon: -70.1300,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Adapted to thin high-altitude air above 4,000 meters, alpacas and their wild cousin the vicuña graze golden ichu grasses across the Peruvian altiplano.',
        funFact: 'Vicuña fleece is among the finest natural fibers on Earth, once reserved exclusively for Inca royal textiles.'
      },
      {
        id: 'pe_condor',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Andean Condor',
        localName: 'Colca Canyon',
        lat: -15.6119,
        lon: -71.9089,
        interaction: 'hop',
        story: 'At sunrise in Colca Canyon, giant Andean condors spread three-meter wingspans to ride rising warm thermals without a single wingbeat.',
        funFact: 'In Andean cosmology, the condor is the sacred messenger linking the earthly world (Kay Pacha) with the heavens above (Hanan Pacha).'
      },
      {
        id: 'pe_moray_terraces',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Moray Agricultural Terraces',
        pillTitle: 'Moray Terraces',
        localName: 'Sacred Valley',
        lat: -13.3299,
        lon: -72.1966,
        interaction: 'petals',
        story: 'Concentric stone amphitheaters carved into the earth acted as an Inca botanical laboratory, creating microclimates to domesticate high-altitude crops.',
        funFact: 'Peru is the birthplace of the potato and still safeguards more than 3,800 native heirloom potato varieties in every color of the rainbow.'
      },
      {
        id: 'pe_ceviche',
        category: 'cuisine',
        art: 'ceviche_dish',
        title: 'Peruvian Ceviche',
        localName: 'Lima & Pacific Coast',
        lat: -12.0464,
        lon: -77.0428,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Fresh cold-water Pacific fish is cured in minutes with tangy key lime juice, ají limo chile, and crisp red onion, served beside sweet potato and giant choclo corn.',
        funFact: 'The zesty marinade left at the bottom of the bowl is affectionately called leche de tigre ("tiger’s milk").'
      },
      {
        id: 'pe_pachamanca',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Pachamanca Earth Feast',
        pillTitle: 'Pachamanca Feast',
        localName: 'Andean Valleys',
        lat: -12.0651,
        lon: -75.2049,
        interaction: 'steam',
        story: 'Named from Quechua words for "earth pot," mountain herbs, native tubers, broad beans, and sweet humitas are slow-baked underground over red-hot river stones.',
        funFact: 'Before unearthing the meal, families offer gratitude to Pachamama—Mother Earth—for the harvest.'
      },
      {
        id: 'pe_zampoña',
        category: 'music',
        art: 'panpipe_quena',
        title: 'Zampoña & Quena Flute',
        pillTitle: 'Zampoña & Quena',
        localName: 'Puno & Cusco',
        lat: -15.8402,
        lon: -70.0219,
        interaction: 'music',
        story: 'Crafted from bundled hollow reeds, Andean zampoña panpipes are often played in pairs—one musician holding the odd notes and a partner interlocking the even notes.',
        funFact: 'This cooperative style, called trenzado ("braiding"), means a melody literally cannot be completed without two players breathing together.'
      },
      {
        id: 'pe_chinchero_weaving',
        category: 'festival',
        art: 'woven_rug',
        title: 'Andean Backstrap Weaving',
        pillTitle: 'Andean Weaving',
        localName: 'Chinchero & Taquile Island',
        lat: -13.3906,
        lon: -72.0478,
        interaction: 'confetti',
        story: 'Quechua weavers dye alpaca yarn with cochineal, indigo, and mountain blossoms, then weave geometric calendars of rivers, condors, and sacred peaks.',
        funFact: 'On Lake Titicaca’s Taquile Island, finely knitted chullo hats communicate a wearer’s village, mood, and life stage.'
      },
      {
        id: 'pe_martin_chambi',
        category: 'figure',
        art: 'artist_painter',
        title: 'Martín Chambi',
        localName: 'Cusco Photography Studio',
        lat: -13.5319,
        lon: -71.9675,
        interaction: 'glow',
        story: 'Born to a Quechua-speaking family in Puno, Martín Chambi became Latin America’s pioneering Indigenous photographer, capturing luminous glass-plate portraits of Andean life.',
        funFact: 'He lugged heavy wooden view cameras by mule up mountain trails to document Machu Picchu and highland festivals in the 1920s.'
      },
      {
        id: 'pe_chabuca_granda',
        category: 'figure',
        art: 'musician_figure',
        title: 'Chabuca Granda',
        localName: 'Barranco, Lima',
        lat: -12.1494,
        lon: -77.0217,
        interaction: 'glow',
        story: 'Singer-songwriter Chabuca Granda elevated the Afro-Peruvian cajón and coastal vals criollo into poetic ballads beloved across the Spanish-speaking world.',
        funFact: 'Her timeless waltz "La Flor de la Canela" celebrates Lima’s historic wooden Bridge of Sighs and cinnamon-blossom breezes.'
      },
      {
        id: 'pe_totora_boat',
        category: 'transport',
        art: 'wooden_canoe',
        title: 'Totora Reed Boats',
        localName: 'Lake Titicaca & Huanchaco',
        lat: -15.8200,
        lon: -69.9700,
        interaction: 'zoom',
        story: 'Bundled tightly from buoyant totora reeds, curved golden boats glide across 3,812-meter-high Lake Titicaca—and along Peru’s Pacific surf as caballitos de totora.',
        funFact: 'Fishers on Peru’s northern coast have ridden reed caballitos through Pacific waves for over 3,000 years, making them some of history’s earliest surfers.'
      }
    ]
  },

  // ===========================================================================
  // 6. ARGENTINA (AR)
  // ===========================================================================
  AR: {
    iso2: 'AR',
    tagline: 'Glaciers, Pampas & Midnight Tango',
    subtitle: 'Blue Patagonian ice walls, sweeping gaucho grasslands, and bandoneón chords drifting down Buenos Aires avenues.',
    palette: {
      land: '#DFD2A6',
      landShade: '#B6A87E',
      sea: '#BCD8E0',
      seaDeep: '#99BECA',
      accent: '#C95448',
      secondary: '#4C8AA8',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Patagonian Andes', lat: -44, lon: -71.2, x: 0.25, y: 0.70, kind: 'range', rotate: 12 },
      { text: 'Las Pampas', lat: -35.5, lon: -62, x: 0.56, y: 0.44, kind: 'region', rotate: 0 },
      { text: 'Río de la Plata', lat: -34.8, lon: -58.4, x: 0.72, y: 0.46, kind: 'river', rotate: -18 },
      { text: 'South Atlantic', lat: -43, lon: -58, x: 0.76, y: 0.72, kind: 'sea', rotate: -16 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -32.65, lon: -70.01, scale: 1.25 },
      { kind: 'mountain_chain', lat: -49.27, lon: -73.04, scale: 1.2 },
      { kind: 'forest_cluster', lat: -25.70, lon: -54.44, scale: 0.95 },
      { kind: 'mountain_chain', lat: -23.75, lon: -65.50, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'End of the World Train',
        points: [[0.34, 0.89], [0.42, 0.92], [0.49, 0.91]],
        speed: 0.065,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Beagle Channel Vessel',
        points: [[0.46, 0.93], [0.56, 0.94], [0.64, 0.88]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.26,
      propTypes: ['glacier_peak', 'snow_peak', 'pine_tree', 'villa_mini'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb357
    },
    vignettes: [
      {
        id: 'ar_perito_moreno',
        category: 'landmark',
        art: 'glacier_ice',
        title: 'Perito Moreno Glacier',
        pillTitle: 'Perito Moreno',
        localName: 'Los Glaciares, Santa Cruz',
        lat: -50.4957,
        lon: -73.1376,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Towering 60 meters above turquoise Lago Argentino, this advancing Patagonian ice river groans and calves sapphire towers with thunderous echoes.',
        funFact: 'Unlike most glaciers worldwide, Perito Moreno periodically dams a channel of the lake until water pressure carves a dramatic ice arch that collapses.'
      },
      {
        id: 'ar_la_boca',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Caminito & Buenos Aires',
        pillTitle: 'Caminito & Tango',
        localName: 'La Boca, Buenos Aires',
        lat: -34.6394,
        lon: -58.3627,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Painted in vibrant ochre, cobalt, and crimson by 19th-century Genoese port families using leftover ship paint, La Boca’s corrugated-iron alleys pulse with art and tango.',
        funFact: 'Buenos Aires boasts more bookstores per capita than almost any other city on Earth, including one housed inside a grand former opera theater.'
      },
      {
        id: 'ar_penguin',
        category: 'wildlife',
        art: 'penguin',
        title: 'Magellanic Penguin',
        localName: 'Punta Tombo, Chubut',
        lat: -44.0458,
        lon: -65.2175,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Each September, hundreds of thousands of Magellanic penguins waddle ashore along the sun-baked Patagonian coast to nest in seaside burrows.',
        funFact: 'Bonded penguin pairs often return to the exact same burrow and the exact same partner year after year.'
      },
      {
        id: 'ar_whale',
        category: 'wildlife',
        art: 'whale',
        title: 'Southern Right Whale',
        pillTitle: 'Right Whale',
        localName: 'Península Valdés',
        lat: -42.5670,
        lon: -63.9200,
        interaction: 'hop',
        story: 'In the sheltered bays of Península Valdés, gentle southern right whales nurse their calves and lift broad dark tail flukes to catch the Patagonian breeze like sails.',
        funFact: 'Scientists identify individual right whales by the unique white patterns of rough skin patches, called callosities, on their heads.'
      },
      {
        id: 'ar_mendoza_vineyards',
        category: 'flora',
        art: 'fruit_orchard',
        title: 'Mendoza Andean Valleys',
        pillTitle: 'Mendoza Valleys',
        localName: 'Cuyo Foothills',
        lat: -32.8895,
        lon: -68.8458,
        interaction: 'petals',
        story: 'Irrigated by ancient Huarpe snowmelt canals fed from Mount Aconcagua, sunny desert valleys around Mendoza flourish with olive groves, poplars, and high-altitude vineyards.',
        funFact: 'Just west of Mendoza rises Aconcagua (6,961 m), the highest mountain in the entire Western and Southern Hemispheres.'
      },
      {
        id: 'ar_empanada_mate',
        category: 'cuisine',
        art: 'empanada_mate',
        title: 'Empanadas & Yerba Mate',
        pillTitle: 'Empanadas & Mate',
        localName: 'Salta, Tucumán & Pampas',
        lat: -26.8083,
        lon: -65.2176,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Hand-crimped savory turnovers baked in clay ovens pair with the cherished social ritual of passing a warm yerba mate gourd through a circle of friends.',
        funFact: 'The edge crimp of an Argentine empanada—called the repulgue—uses different folds to signal whether the filling is beef, cheese, or humita corn.'
      },
      {
        id: 'ar_asado',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Sunday Asado & Chimichurri',
        pillTitle: 'Sunday Asado',
        localName: 'Pampas Gathering',
        lat: -35.6751,
        lon: -60.5000,
        interaction: 'steam',
        story: 'More than a meal, the unhurried Sunday asado gathers families around glowing hardwood embers and bright parsley-oregano chimichurri.',
        funFact: 'At the end of an asado, guests traditionally call out "Un aplauso para el asador!"—a warm round of applause for the grill master.'
      },
      {
        id: 'ar_bandoneon',
        category: 'music',
        art: 'accordion_bandoneon',
        title: 'Tango Bandoneón',
        localName: 'Río de la Plata',
        lat: -34.6037,
        lon: -58.3816,
        interaction: 'music',
        story: 'Originally built in Germany as a portable reed organ, the square-bellowed bandoneón arrived in Buenos Aires ports and became the unmistakable breathing voice of tango.',
        funFact: 'Almost every button on a bandoneón plays one note when pushing the bellows closed and a completely different note when pulling it open.'
      },
      {
        id: 'ar_tango_milonga',
        category: 'festival',
        art: 'flamenco_dancer',
        title: 'Buenos Aires Milonga & Football',
        pillTitle: 'Tango Milonga',
        localName: 'San Telmo & Plaza Dorrego',
        lat: -34.6205,
        lon: -58.3717,
        interaction: 'confetti',
        story: 'Every Sunday in San Telmo’s cobblestone square, couples improvise crisp tango footwork while neighborhood cafés buzz with spirited football debate.',
        funFact: 'Tango was born in the late 1800s from a fusion of Afro-Argentine candombe rhythms, gaucho milonga, and European immigrant waltzes.'
      },
      {
        id: 'ar_jorge_luis_borges',
        category: 'figure',
        art: 'poet_writer',
        title: 'Jorge Luis Borges',
        localName: 'National Library, Buenos Aires',
        lat: -34.5844,
        lon: -58.3982,
        interaction: 'glow',
        story: 'Master of labyrinthine short stories about infinite libraries, mirrors, and time, Jorge Luis Borges reshaped 20th-century world literature from his beloved Buenos Aires.',
        funFact: 'Even after losing his eyesight in his fifties, Borges served as director of Argentina’s National Library and composed poems from memory.'
      },
      {
        id: 'ar_astor_piazzolla',
        category: 'figure',
        art: 'musician_figure',
        title: 'Astor Piazzolla',
        localName: 'Mar del Plata & Buenos Aires',
        lat: -38.0055,
        lon: -57.5426,
        interaction: 'glow',
        story: 'Bandoneón virtuoso and composer Astor Piazzolla revolutionized traditional dance tango into nuevo tango, weaving classical counterpoint and jazz harmony into electric concert works.',
        funFact: 'His mentor Nadia Boulanger in Paris urged him to embrace his own tango voice, leading to timeless masterpieces like "Libertango" and "Adiós Nonino."'
      },
      {
        id: 'ar_ushuaia_train',
        category: 'transport',
        art: 'steam_train',
        title: 'Train of the End of the World',
        pillTitle: 'End of World Rail',
        localName: 'Ushuaia, Tierra del Fuego',
        lat: -54.8325,
        lon: -68.4230,
        interaction: 'zoom',
        story: 'Steaming through subantarctic lenga beech valleys and peat bogs along the Beagle Channel, this narrow-gauge railway is the southernmost operating passenger train on Earth.',
        funFact: 'Ushuaia sits at 54° South, serving as the main departure harbor for scientific expeditions crossing the Drake Passage to Antarctica.'
      }
    ]
  },

  // ===========================================================================
  // 7. CHILE (CL)
  // ===========================================================================
  CL: {
    iso2: 'CL',
    tagline: 'Starlight Deserts, Fjords & Granite Spires',
    subtitle: 'From the world’s clearest desert night sky to Pacific hillside funiculars and windswept Patagonian towers.',
    palette: {
      land: '#D8C79F',
      landShade: '#AD9B79',
      sea: '#B8D4DF',
      seaDeep: '#95B8C8',
      accent: '#C95444',
      secondary: '#4B7FA0',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Atacama Desert', lat: -21.2, lon: -69.4, x: 0.56, y: 0.16, kind: 'region', rotate: -72 },
      { text: 'Andes Cordillera', lat: -29.8, lon: -70.5, x: 0.62, y: 0.42, kind: 'range', rotate: -72 },
      { text: 'Pacific Ocean', lat: -34, lon: -76.5, x: 0.24, y: 0.54, kind: 'sea', rotate: 80 },
      { text: 'Patagonian Fjords', lat: -47.5, lon: -76.2, x: 0.42, y: 0.85, kind: 'sea', rotate: 12 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: -22.91, lon: -68.20, scale: 1.05 },
      { kind: 'volcano', lat: -41.10, lon: -72.49, scale: 1.15 },
      { kind: 'mountain_chain', lat: -33.40, lon: -70.10, scale: 1.15 },
      { kind: 'mountain_chain', lat: -50.94, lon: -73.41, scale: 1.2 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Chiloé & Fjord Ferry',
        points: [[0.40, 0.68], [0.38, 0.78], [0.43, 0.88]],
        speed: 0.065,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Valparaíso Ascensor',
        points: [[0.45, 0.44], [0.51, 0.45], [0.55, 0.47]],
        speed: 0.06,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.32,
      propTypes: ['snow_peak', 'glacier_peak', 'pine_tree', 'sand_dune'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0x8ad6f5
    },
    vignettes: [
      {
        id: 'cl_torres_del_paine',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Torres del Paine',
        localName: 'Magallanes, Patagonia',
        lat: -50.9423,
        lon: -73.4068,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Three sheer granite spires carved by Pleistocene ice rise above turquoise glacial lakes and golden steppe in southern Patagonia.',
        funFact: 'The name Paine comes from the Tehuelche Indigenous word for "blue," celebrating the vivid azure hue of its glacial lakes.'
      },
      {
        id: 'cl_moai',
        category: 'landmark',
        art: 'moai_statue',
        title: 'Rapa Nui Moai',
        localName: 'Easter Island, Polynesia',
        lat: -27.1127,
        lon: -109.3497,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Carved from volcanic tuff by Rapa Nui master sculptors between the 13th and 16th centuries, nearly 900 ancestral moai statues watch over ceremonial ahu platforms.',
        funFact: 'Most moai face inland rather than out to sea, watching protectively over their descendant clans and villages.'
      },
      {
        id: 'cl_valparaiso',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Valparaíso Hills',
        localName: 'Cerro Alegre & Concepción',
        lat: -33.0472,
        lon: -71.6127,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Forty-two amphitheater hills tumble toward the Pacific in a patchwork of painted timber homes, poetic street murals, and creaking century-old cliffside funiculars.',
        funFact: 'Historic wooden ascensores—inclined hillside cable lifts—still carry residents up Valparaíso’s steepest stairways.'
      },
      {
        id: 'cl_flamingo',
        category: 'wildlife',
        art: 'flamingo',
        title: 'Atacama Andean Flamingo',
        pillTitle: 'Andean Flamingo',
        localName: 'Salar de Atacama',
        lat: -23.5000,
        lon: -68.2500,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Mirror-still salt lagoons ringed by volcanoes host three flamingo species that filter microscopic brine algae high in the arid Atacama.',
        funFact: 'The Atacama’s thin, bone-dry air makes it the premier stargazing window on Earth, home to the ALMA radio observatory.'
      },
      {
        id: 'cl_guanaco',
        category: 'wildlife',
        art: 'llama_alpaca',
        title: 'Patagonian Guanaco',
        localName: 'Steppe & Tierra del Fuego',
        lat: -51.2500,
        lon: -72.8000,
        interaction: 'hop',
        story: 'Cinnamon-coated wild relatives of the llama bound effortlessly across windy Patagonian plains, posting a sentinel on high ridges to whistle warnings.',
        funFact: 'Guanacos have thick padded feet that grip rocky slopes without tearing fragile steppe grasses.'
      },
      {
        id: 'cl_osorno_volcano',
        category: 'flora',
        art: 'volcano_plume',
        title: 'Osorno & Lake District',
        pillTitle: 'Osorno Volcano',
        localName: 'Lago Llanquihue, Los Lagos',
        lat: -41.1000,
        lon: -72.4931,
        interaction: 'petals',
        story: 'Crowned in perpetual snow above emerald temperate rainforests and ancient alerce cypresses, Mount Osorno mirrors itself in deep blue glacial lakes.',
        funFact: 'Chile’s ancient alerce trees can live over 3,600 years—making them among the oldest living organisms on our planet.'
      },
      {
        id: 'cl_pastel_choclo',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Pastel de Choclo & Curanto',
        pillTitle: 'Pastel de Choclo',
        localName: 'Central Valley & Chiloé',
        lat: -33.4489,
        lon: -70.6693,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Summer sweet-corn casserole baked golden in clay dishes meets Chiloé’s coastal curanto—clams, mussels, and potatoes steamed under giant nalca leaves over hot stones.',
        funFact: 'The traditional earthenware dish used for Pastel de Choclo is handmade from black Pomaire clay, which keeps the crust piping hot.'
      },
      {
        id: 'cl_empanada_pino',
        category: 'cuisine',
        art: 'empanada_mate',
        title: 'Empanada de Pino',
        localName: 'Fiestas Patrias Table',
        lat: -35.4264,
        lon: -71.6554,
        interaction: 'steam',
        story: 'Folded into generous golden envelopes, Chile’s beloved baked empanada pairs spiced caramelized onions with raisins, olives, and savory filling.',
        funFact: 'During September’s Fiestas Patrias, bakeries across Santiago compete for the coveted title of the nation’s finest empanada.'
      },
      {
        id: 'cl_charango_cueca',
        category: 'music',
        art: 'flamenco_guitar',
        title: 'Cueca Guitar & Charango',
        pillTitle: 'Cueca & Charango',
        localName: 'Central Valley & Altiplano',
        lat: -36.8201,
        lon: -73.0444,
        interaction: 'music',
        story: 'Bright acoustic guitars, hand-clapping palmas, and the ten-string Andean charango drive the courtship steps of the cueca and the poetic songs of Nueva Canción.',
        funFact: 'In the traditional cueca dance, partners flutter white handkerchiefs like courting birds circling in a lively figure-eight.'
      },
      {
        id: 'cl_volantin',
        category: 'festival',
        art: 'kite_festival',
        title: 'Fiestas Patrias Volantines',
        pillTitle: 'Chilean Kites',
        localName: 'Spring Skies of September',
        lat: -33.4600,
        lon: -70.6600,
        interaction: 'confetti',
        story: 'When southern-hemisphere spring breezes sweep across Chile every September, families head to breezy hilltops to fly colorful square tissue-paper kites called volantines.',
        funFact: 'Master kite makers craft geometric mosaics of translucent paper that glow like stained glass against the snow-capped Andes.'
      },
      {
        id: 'cl_gabriela_mistral',
        category: 'figure',
        art: 'poet_writer',
        title: 'Gabriela Mistral & Pablo Neruda',
        pillTitle: 'Mistral & Neruda',
        localName: 'Elqui Valley & Isla Negra',
        lat: -30.0329,
        lon: -70.7081,
        interaction: 'glow',
        story: 'Schoolteacher and poet Gabriela Mistral of the sunlit Elqui Valley became the first Latin American to win the Nobel Prize in Literature in 1945, followed by Pablo Neruda in 1971.',
        funFact: 'Chile is affectionately called "El País de los Poetas" (the Country of Poets), honoring both Nobel laureates on its currency and coastal museums.'
      },
      {
        id: 'cl_chiloe_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Chiloé Wooden Lancha',
        pillTitle: 'Chiloé Lancha',
        localName: 'Chiloé Archipelago',
        lat: -42.4824,
        lon: -73.7643,
        interaction: 'zoom',
        story: 'Hand-built by island shipwrights using native cypress joinery, sturdy wooden lanchas weave between misty fjord islands and stilted palafito villages.',
        funFact: 'The same master boatbuilders who shaped Chiloé’s hulls also built its 16 UNESCO-listed wooden churches without using metal nails.'
      }
    ]
  },

  // ===========================================================================
  // 8. COLOMBIA (CO)
  // ===========================================================================
  CO: {
    iso2: 'CO',
    tagline: 'Emerald Andes, Coffee & Caribbean Gold',
    subtitle: 'Cloud-draped wax palms, sunlit Cartagena bastions, and cumbia melodies flowing from two sparkling seas.',
    palette: {
      land: '#B2CF8A',
      landShade: '#79A063',
      sea: '#B7DFDC',
      seaDeep: '#92C7C6',
      accent: '#DE6346',
      secondary: '#E6B646',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Caribbean Sea', lat: 12.2, lon: -75.5, x: 0.34, y: 0.12, kind: 'sea', rotate: -10 },
      { text: 'Cordillera de los Andes', lat: 4.5, lon: -75.2, x: 0.34, y: 0.50, kind: 'range', rotate: -24 },
      { text: 'Magdalena River', lat: 7.5, lon: -74.2, x: 0.44, y: 0.36, kind: 'river', rotate: -12 },
      { text: 'Amazonia', lat: -0.8, lon: -72, x: 0.66, y: 0.78, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 4.65, lon: -75.40, scale: 1.2 },
      { kind: 'mountain_chain', lat: 10.82, lon: -73.69, scale: 1.0 },
      { kind: 'forest_cluster', lat: -1.50, lon: -71.50, scale: 1.2 },
      { kind: 'volcano', lat: 4.89, lon: -75.32, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Magdalena River Craft',
        points: [[0.42, 0.52], [0.43, 0.35], [0.40, 0.18]],
        speed: 0.065,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Medellín Metrocable',
        points: [[0.33, 0.36], [0.38, 0.38], [0.41, 0.42]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.22,
      propTypes: ['palm_tree', 'pine_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffc44f
    },
    vignettes: [
      {
        id: 'co_cartagena',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Cartagena Walled City',
        pillTitle: 'Cartagena Walls',
        localName: 'Ciudad Amurallada',
        lat: 10.4236,
        lon: -75.5478,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Encircled by honey-gold coral-stone fortifications on the Caribbean coast, Cartagena’s bougainvillea-draped balconies glow softly under warm evening lanterns.',
        funFact: 'The monumental Castillo San Felipe de Barajas above the city features acoustic tunnels engineered so sentries could hear footsteps far away.'
      },
      {
        id: 'co_cocora_valley',
        category: 'landmark',
        art: 'date_palm_oasis',
        title: 'Cocora Wax Palms',
        localName: 'Valle de Cocora, Quindío',
        lat: 4.6376,
        lon: -75.4872,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Towering up to 60 meters through drifting Andean cloud mist, Colombia’s national tree—the Quindío wax palm—forms surreal vertical cathedrals above emerald coffee hills.',
        funFact: 'Wax palms are the tallest palm species on Earth and can thrive in cool highland valleys over 2,400 meters above sea level.'
      },
      {
        id: 'co_toucan_birds',
        category: 'wildlife',
        art: 'toucan',
        title: 'Andean Toucan & Birds',
        pillTitle: 'Andean Toucan',
        localName: 'Cloud Forests & Chocó',
        lat: 5.5353,
        lon: -75.8800,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Because the Andes split into three distinct mountain chains here, Colombia harbors more bird species than any other country on Earth—over 1,900 dazzling varieties.',
        funFact: 'Nearly 20 percent of all known bird species on the planet can be spotted within Colombia’s borders.'
      },
      {
        id: 'co_butterfly',
        category: 'wildlife',
        art: 'monarch_butterfly',
        title: 'Blue Morpho & Butterflies',
        pillTitle: 'Blue Morpho',
        localName: 'Sierra Nevada & Amazonia',
        lat: 10.8000,
        lon: -73.7000,
        interaction: 'hop',
        story: 'Flashing iridescent sapphire wings along sunlit rainforest streams, Colombia’s butterflies inspired the famous golden-yellow butterflies in Gabriel García Márquez’s novels.',
        funFact: 'Colombia holds the world record for butterfly diversity, with more than 3,600 documented species.'
      },
      {
        id: 'co_coffee_hills',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Eje Cafetero Coffee Slopes',
        pillTitle: 'Coffee Slopes',
        localName: 'Paisaje Cultural Cafetero',
        lat: 4.8133,
        lon: -75.6961,
        interaction: 'petals',
        story: 'Steep volcanic hillsides shaded by plantain leaves produce sweet high-altitude Arabica coffee berries, still hand-picked one ripe cherry at a time.',
        funFact: 'Because mountain microclimates vary by elevation, Colombian coffee trees can blossom and ripen almost year-round.'
      },
      {
        id: 'co_arepas',
        category: 'cuisine',
        art: 'flatbread_hearth',
        title: 'Griddled Corn Arepas',
        pillTitle: 'Corn Arepas',
        localName: 'Antioquia & Caribbean Coast',
        lat: 6.2442,
        lon: -75.5812,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Prepared from ground maize since pre-Columbian times, golden arepas appear at nearly every Colombian table—stuffed with melted cheese, avocado, or crisp coastal fillings.',
        funFact: 'Food historians count more than 40 regional Colombian arepa styles, from sweet arepa de choclo to puffed Cartagena arepa de huevo.'
      },
      {
        id: 'co_ajiaco',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Bogotá Ajiaco & Tinto Coffee',
        pillTitle: 'Ajiaco & Tinto',
        localName: 'Altiplano Cundiboyacense',
        lat: 4.7110,
        lon: -74.0721,
        interaction: 'steam',
        story: 'To warm cool highland afternoons, Bogotanos ladle a velvety soup of three native potato varieties scented with fragrant guascas herb, topped with capers and corn on the cob.',
        funFact: 'The golden papa criolla potato dissolves naturally in the pot, thickening ajiaco to a comforting golden glow.'
      },
      {
        id: 'co_vallenato_accordion',
        category: 'music',
        art: 'accordion_bandoneon',
        title: 'Vallenato Accordion & Cumbia',
        pillTitle: 'Vallenato & Cumbia',
        localName: 'Valledupar & Caribbean',
        lat: 10.4631,
        lon: -73.2532,
        interaction: 'music',
        story: 'Telling sung chronicles of love and village life, vallenato weaves diatonic accordion melodies with the Indigenous guacharaca scraper and Afro-Colombian caja drum.',
        funFact: 'Alongside vallenato, Colombia’s coastal cumbia rhythm traveled across all of Latin America to become one of the continent’s most joyful dances.'
      },
      {
        id: 'co_barranquilla_carnaval',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Barranquilla Carnival & Flowers',
        pillTitle: 'Barranquilla Fest',
        localName: 'Barranquilla & Medellín',
        lat: 10.9685,
        lon: -74.7813,
        interaction: 'confetti',
        story: 'Carved wooden marimonda masks and feathered cumbia skirts whirl through Barranquilla’s UNESCO-honored carnival, while Medellín parades giant floral silletas each August.',
        funFact: 'Barranquilla’s famous motto is "Quien lo vive, es quien lo goza"—"Those who live it are those who enjoy it."'
      },
      {
        id: 'co_wayuu_weaving',
        category: 'festival',
        art: 'woven_rug',
        title: 'Wayuu Mochila Bags',
        localName: 'La Guajira Peninsula',
        lat: 11.5444,
        lon: -72.9072,
        interaction: 'confetti',
        story: 'Wayuu women of the sunlit Guajira desert crochet intricate geometric patterns called kanaas into durable cotton bags, each motif telling a story of constellations or desert flora.',
        funFact: 'A single finely woven Wayuu mochila can take up to three weeks of patient handwork and contains thousands of tight stitches.'
      },
      {
        id: 'co_garcia_marquez',
        category: 'figure',
        art: 'poet_writer',
        title: 'Gabriel García Márquez',
        pillTitle: 'García Márquez',
        localName: 'Aracataca, Magdalena',
        lat: 10.5918,
        lon: -74.1898,
        interaction: 'glow',
        story: 'Growing up listening to his grandmother’s vivid tales in Aracataca, Nobel laureate "Gabo" conjured the enchanted town of Macondo in One Hundred Years of Solitude.',
        funFact: 'His lyrical blend of everyday truth and dreamlike wonder popularized magical realism for readers in over 40 languages.'
      },
      {
        id: 'co_medellin_cable',
        category: 'transport',
        art: 'cable_car',
        title: 'Medellín Metrocable',
        localName: 'Aburrá Valley',
        lat: 6.2900,
        lon: -75.5500,
        interaction: 'zoom',
        story: 'Gliding silently above terracotta hillside neighborhoods to connect mountain communities with valley libraries and parks, Medellín pioneered urban aerial gondolas as daily transit.',
        funFact: 'Since opening in 2004, the Metrocable has inspired cities across Latin America to bring clean aerial transit to steep hillsides.'
      }
    ]
  },

  // ===========================================================================
  // 9. COSTA RICA (CR)
  // ===========================================================================
  CR: {
    iso2: 'CR',
    tagline: 'Cloud Forests, Volcanoes & Pura Vida',
    subtitle: 'Misty emerald canopies, steaming volcanic cones, and protected sea-turtle beaches between two warm oceans.',
    palette: {
      land: '#9EC984',
      landShade: '#699B62',
      sea: '#B5DFDB',
      seaDeep: '#8EC6C5',
      accent: '#DE6649',
      secondary: '#489E9A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Caribbean Sea', lat: 10.5, lon: -82.4, x: 0.78, y: 0.30, kind: 'sea', rotate: 24 },
      { text: 'Cordillera Central', lat: 10.05, lon: -84.05, x: 0.50, y: 0.48, kind: 'range', rotate: 32 },
      { text: 'Pacific Ocean', lat: 8.8, lon: -85.2, x: 0.20, y: 0.72, kind: 'sea', rotate: 28 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: 10.46, lon: -84.70, scale: 1.2 },
      { kind: 'forest_cluster', lat: 10.30, lon: -84.80, scale: 1.1 },
      { kind: 'forest_cluster', lat: 8.54, lon: -83.57, scale: 1.15 },
      { kind: 'volcano', lat: 10.19, lon: -84.23, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Tortuguero Canal Boat',
        points: [[0.64, 0.26], [0.70, 0.34], [0.75, 0.42]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'San José Valley Rail',
        points: [[0.46, 0.50], [0.54, 0.52], [0.62, 0.54]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.24,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffe073
    },
    vignettes: [
      {
        id: 'cr_arenal',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Arenal Volcano',
        localName: 'Volcán Arenal, Alajuela',
        lat: 10.4626,
        lon: -84.7032,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Rising in a near-perfect conical silhouette above Lake Arenal, this geothermal giant warms natural mineral hot springs tucked beneath fern-draped rainforests.',
        funFact: 'Costa Rica generates nearly all of its electricity from renewable hydropower, geothermal steam, wind, and solar energy.'
      },
      {
        id: 'cr_rio_celeste',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Río Celeste Waterfall',
        pillTitle: 'Río Celeste Falls',
        localName: 'Tenorio Volcano Park',
        lat: 10.7069,
        lon: -84.9912,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Where two clear mountain streams meet in Tenorio National Park, suspended volcanic aluminosilicate minerals scatter sunlight to turn the waterfall an astonishing sky blue.',
        funFact: 'Local folklore says that after painting the sky, the creator rinsed the paintbrush right in the waters of Río Celeste.'
      },
      {
        id: 'cr_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Tortuguero Green Sea Turtle',
        pillTitle: 'Green Sea Turtle',
        localName: 'Caribbean Nesting Coast',
        lat: 10.5432,
        lon: -83.5024,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Under moonlit Caribbean skies, green sea turtles haul ashore along Tortuguero’s black-sand beaches to lay nests in one of the hemisphere’s vital marine sanctuaries.',
        funFact: 'Female sea turtles navigate thousands of ocean kilometers using Earth’s magnetic field to return to the very beach where they hatched.'
      },
      {
        id: 'cr_quetzal_toucan',
        category: 'wildlife',
        art: 'toucan',
        title: 'Resplendent Quetzal & Toucans',
        pillTitle: 'Quetzal & Toucans',
        localName: 'Monteverde Cloud Forest',
        lat: 10.3025,
        lon: -84.7936,
        interaction: 'hop',
        story: 'High in Monteverde’s mossy cloud forest, emerald-plumed quetzals and keel-billed toucans flutter among wild avocado trees and hanging bromeliads.',
        funFact: 'Over 25 percent of Costa Rica’s national territory is protected in national parks and wildlife reserves, sheltering roughly 5 percent of Earth’s biodiversity.'
      },
      {
        id: 'cr_osa_canopy',
        category: 'flora',
        art: 'forest_reserve',
        title: 'Corcovado & Osa Peninsula',
        pillTitle: 'Osa Rainforest',
        localName: 'Golfo Dulce',
        lat: 8.5400,
        lon: -83.5700,
        interaction: 'petals',
        story: 'Where dense primary rainforest meets warm Pacific coves and coral reefs, Osa Peninsula is celebrated by biologists as one of the most biologically intense places on Earth.',
        funFact: 'Scarlet macaws, Baird’s tapirs, and four native monkey species all share this single coastal peninsula.'
      },
      {
        id: 'cr_gallo_pinto',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Gallo Pinto & Plantains',
        pillTitle: 'Gallo Pinto',
        localName: 'Soda Kitchen, San José',
        lat: 9.9281,
        lon: -84.0907,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Costa Rica’s beloved morning dish sautés tender black beans and rice with sweet bell pepper, fresh cilantro, and tangy Salsa Lizano beside caramelized maduro plantains.',
        funFact: 'Its playful name means "spotted rooster," referring to the speckled pattern of dark beans against white rice.'
      },
      {
        id: 'cr_chorreador_coffee',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Chorreador Mountain Coffee',
        pillTitle: 'Chorreador Coffee',
        localName: 'Tarrazú Highlands',
        lat: 9.6600,
        lon: -84.0200,
        interaction: 'steam',
        story: 'Volcanic-soil Tarrazú beans are brewed slowly through a cotton cloth filter suspended in a carved wooden chorreador stand, filling afternoon cafecito hours with warm aroma.',
        funFact: 'Costa Rican law actually mandates that only high-quality Arabica coffee beans may be cultivated in the country.'
      },
      {
        id: 'cr_marimba',
        category: 'music',
        art: 'marimba_xylophone',
        title: 'Guanacaste Marimba',
        localName: 'Nicoya & Liberia',
        lat: 10.6346,
        lon: -85.4407,
        interaction: 'music',
        story: 'Carved from resonant native Cristóbal hardwood bars hung over tuned gourd or wood resonators, the marimba is Costa Rica’s official national musical instrument.',
        funFact: 'A single concert marimba is often played simultaneously by three or four musicians wielding rubber-tipped mallets in sparkling harmony.'
      },
      {
        id: 'cr_sarchi_oxcart',
        category: 'festival',
        art: 'oxcart_craft',
        title: 'Sarchí Painted Oxcarts',
        pillTitle: 'Sarchí Oxcarts',
        localName: 'Carreta Típica, Sarchí',
        lat: 10.0897,
        lon: -84.3478,
        interaction: 'confetti',
        story: 'Artisans in Sarchí hand-paint spoked wooden coffee carts with mandala stars, tropical flowers, and geometric filigree—a UNESCO-recognized folk art tradition.',
        funFact: 'Each cart’s wheels were originally crafted as solid spokeless disks so they wouldn’t clog in muddy mountain coffee trails, and every cart had its own distinct musical rattle.'
      },
      {
        id: 'cr_caribbean_calypso',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Limón Caribbean Festival',
        pillTitle: 'Limón Calypso',
        localName: 'Puerto Limón',
        lat: 9.9907,
        lon: -83.0360,
        interaction: 'confetti',
        story: 'Every October along the Caribbean coast, Afro-Costa Rican communities celebrate with calypso songwriting, drumming, coconut-scented rice and beans, and colorful comparsas.',
        funFact: 'Limón’s calypso tradition—championed by beloved bard Walter Ferguson—captures everyday coastal stories with wit and warmth.'
      },
      {
        id: 'cr_franklin_chang',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Franklin Chang-Díaz',
        localName: 'San José & Space Frontier',
        lat: 9.9350,
        lon: -84.0850,
        interaction: 'glow',
        story: 'Born in San José, physicist and astronaut Franklin Chang-Díaz flew on seven Space Shuttle missions—tying the world record—and pioneered plasma rocket propulsion research.',
        funFact: 'After retiring from NASA, he established an aerospace lab in Liberia, Guanacaste, inspiring a generation of young Central American scientists.'
      },
      {
        id: 'cr_canal_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Tortuguero Rainforest Launch',
        pillTitle: 'Tortuguero Boat',
        localName: 'Northern Caribbean Canals',
        lat: 10.5000,
        lon: -83.5200,
        interaction: 'zoom',
        story: 'With no roads reaching Tortuguero village, quiet electric and wooden river launches serve as the community’s school buses, supply boats, and wildlife-watching skiffs.',
        funFact: 'Drifting silently along the tannin-dark canals lets travelers hear howler monkeys and spot river otters right from the water.'
      }
    ]
  },

  // ===========================================================================
  // 10. CUBA (CU)
  // ===========================================================================
  CU: {
    iso2: 'CU',
    tagline: 'Sunlit Plazas, Son Cubano & Coral Cays',
    subtitle: 'Pastel colonial balconies, limestone mogote valleys, and infectious clave rhythms drifting over the Malecón.',
    palette: {
      land: '#D6D9A0',
      landShade: '#9FB67B',
      sea: '#B5E0DC',
      seaDeep: '#8DC4C8',
      accent: '#DE624B',
      secondary: '#459BA0',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'parrots',
      skyMood: 'coral_breeze',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Straits of Florida', lat: 23.8, lon: -80.5, x: 0.42, y: 0.16, kind: 'sea', rotate: 10, maxDriftKm: 120 },
      { text: 'Sierra Maestra', lat: 20.1, lon: -76.7, x: 0.78, y: 0.72, kind: 'range', rotate: 14 },
      { text: 'Caribbean Sea', lat: 19.2, lon: -79.5, x: 0.44, y: 0.80, kind: 'sea', rotate: 14 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 22.62, lon: -83.71, scale: 1.0 },
      { kind: 'mountain_chain', lat: 20.00, lon: -76.83, scale: 1.15 },
      { kind: 'forest_cluster', lat: 22.25, lon: -81.18, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Havana Harbor Sail',
        points: [[0.22, 0.25], [0.32, 0.22], [0.42, 0.26]],
        speed: 0.065,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Hershey Electric Line',
        points: [[0.28, 0.30], [0.36, 0.31], [0.43, 0.33]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['palm_tree', 'villa_mini', 'lantern_post', 'oak_tree'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb854
    },
    vignettes: [
      {
        id: 'cu_old_havana',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Old Havana & Malecón',
        pillTitle: 'Old Havana',
        localName: 'La Habana Vieja',
        lat: 23.1367,
        lon: -82.3589,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Four grand baroque squares—Plaza Vieja, Plaza de Armas, Cathedral Square, and San Francisco—open onto the sweeping eight-kilometer Malecón seawall.',
        funFact: 'Every evening at 9 p.m., a ceremonial cannon fires across the harbor from La Cabaña fortress, echoing the old colonial signal to close the city gates.'
      },
      {
        id: 'cu_trinidad',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Trinidad & Valley of the Mills',
        pillTitle: 'Trinidad Valley',
        localName: 'Sancti Spíritus',
        lat: 21.8022,
        lon: -79.9847,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Founded in 1514 between the Escambray Mountains and the Caribbean, Trinidad preserves cobbled streets, wrought-iron grilles, and terracotta bell towers.',
        funFact: 'Music spills down the stone steps of Casa de la Música every night, where neighbors and visitors gather under the stars.'
      },
      {
        id: 'cu_flamingo',
        category: 'wildlife',
        art: 'flamingo',
        title: 'Caribbean Flamingo',
        localName: 'Zapata & Cayo Coco',
        lat: 22.5250,
        lon: -78.4100,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Brilliant coral-pink flocks of American flamingos wade through shallow turquoise lagoons along Cuba’s northern cays and the Zapata Biosphere Reserve.',
        funFact: 'Cuba is also home to the zunzuncito—the bee hummingbird—which at just five centimeters long is the smallest bird on Earth.'
      },
      {
        id: 'cu_coral_reef',
        category: 'wildlife',
        art: 'coral_reef',
        title: 'Jardines de la Reina Reef',
        pillTitle: 'La Reina Reef',
        localName: 'Gardens of the Queen',
        lat: 20.8200,
        lon: -78.9200,
        interaction: 'hop',
        story: 'Protected as a vast marine national park off southern Cuba, this mangrove and coral-reef archipelago shelters thriving elkhorn corals, rays, and sea turtles.',
        funFact: 'Marine biologists call Jardines de la Reina a living time capsule showing how Caribbean reefs looked centuries ago.'
      },
      {
        id: 'cu_vinales',
        category: 'flora',
        art: 'date_palm_oasis',
        title: 'Viñales Mogotes & Royal Palms',
        pillTitle: 'Viñales Valley',
        localName: 'Pinar del Río',
        lat: 22.6189,
        lon: -83.7069,
        interaction: 'petals',
        story: 'Steep, flat-topped limestone hills called mogotes rise dramatically from red-earth valleys dotted with Cuba’s graceful national tree, the palma real.',
        funFact: 'Farmers in Viñales still plow the rich iron-red soil with oxen teams to protect the valley’s delicate karst ecology.'
      },
      {
        id: 'cu_ropa_vieja',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Ropa Vieja & Congrí',
        localName: 'Paladar Kitchen, Havana',
        lat: 23.1136,
        lon: -82.3666,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Slow-braised savory stew simmered with sweet bell peppers, garlic, cumin, and tomatoes is paired with fragrant black beans and rice (moros y cristianos) and crisp tostones.',
        funFact: 'The dish’s playful name ("old clothes") traces back centuries to Sephardic and Canary Island culinary traditions brought to Cuba.'
      },
      {
        id: 'cu_cafecito',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Cuban Cafecito & Guarapo',
        pillTitle: 'Cuban Cafecito',
        localName: 'Santiago & Havana',
        lat: 20.0247,
        lon: -75.8219,
        interaction: 'steam',
        story: 'Dark roasted espresso whipped with the first drops of cane sugar into a caramel foam called espumita is poured into tiny cups for neighbors to share.',
        funFact: 'Freshly pressed cold sugarcane juice—guarapo—served with a squeeze of lime is a classic afternoon refresher across the island.'
      },
      {
        id: 'cu_tres_guitar',
        category: 'music',
        art: 'flamenco_guitar',
        title: 'Cuban Tres & Son Cubano',
        pillTitle: 'Cuban Tres Guitar',
        localName: 'Santiago de Cuba',
        lat: 20.0169,
        lon: -75.8302,
        interaction: 'music',
        story: 'Born in eastern Cuba, the three-course, six-string tres guitar interlocks with bongos, marímbula, and wooden claves to create son cubano—the root of modern salsa.',
        funFact: 'The five-beat clave rhythm acts as an invisible compass that guides every singer, percussionist, and dancer on the floor.'
      },
      {
        id: 'cu_parrandas',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Parrandas de Remedios',
        pillTitle: 'Remedios Fest',
        localName: 'Villa Clara',
        lat: 22.4922,
        lon: -79.5458,
        interaction: 'confetti',
        story: 'Every December since the 1820s, two rival neighborhoods in Remedios unveil dazzling illuminated paper-lantern plazas and theatrical floats in friendly artistic competition.',
        funFact: 'UNESCO inscribed Las Parrandas as Intangible Cultural Heritage for uniting carpenters, seamstresses, and musicians all year round.'
      },
      {
        id: 'cu_celia_cruz',
        category: 'figure',
        art: 'musician_figure',
        title: 'Celia Cruz',
        localName: 'Santos Suárez, Havana',
        lat: 23.0950,
        lon: -82.3750,
        interaction: 'glow',
        story: 'Celebrated worldwide as the "Queen of Salsa," Havana-born contralto Celia Cruz brought dazzling improvisation, Afro-Cuban percussion, and her joyous cry of "¡Azúcar!" to global stages.',
        funFact: 'Over a five-decade career, she recorded more than 75 albums and received a posthumous Grammy Lifetime Achievement Award.'
      },
      {
        id: 'cu_jose_marti',
        category: 'figure',
        art: 'poet_writer',
        title: 'José Martí',
        localName: 'Havana & Oriente',
        lat: 23.1330,
        lon: -82.3560,
        interaction: 'glow',
        story: 'Poet, journalist, and independence thinker José Martí wrote Versos Sencillos—the tender verses later sung around the world in the folk anthem "Guantanamera."',
        funFact: 'Martí also founded La Edad de Oro ("The Golden Age"), one of the first literary magazines in the Americas written expressly for children.'
      },
      {
        id: 'cu_classic_rail',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Havana & Hershey Vintage Transit',
        pillTitle: 'Vintage Transit',
        localName: 'Havana to Matanzas',
        lat: 23.0411,
        lon: -81.5775,
        interaction: 'zoom',
        story: 'From chrome-finned 1950s street cruisers along the Malecón to historic electric railcars linking Havana and Matanzas, Cuban mechanics are famed for keeping vintage machines alive.',
        funFact: 'Local craftspeople pass down ingenious machine-shop skills to keep century-old engines and trams rolling gracefully.'
      }
    ]
  },

  // ===========================================================================
  // 11. JAMAICA (JM)
  // ===========================================================================
  JM: {
    iso2: 'JM',
    tagline: 'Blue Mountains, Reggae & Coral Coves',
    subtitle: 'Misty coffee peaks, cascading limestone waterfalls, and Kingston basslines that echoed around the world.',
    palette: {
      land: '#A6CE84',
      landShade: '#6E9E60',
      sea: '#B4DFDA',
      seaDeep: '#8AC5C4',
      accent: '#E0A83B',
      secondary: '#459A8E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'parrots',
      skyMood: 'coral_breeze',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Blue Mountains', lat: 18.08, lon: -76.62, x: 0.76, y: 0.56, kind: 'range', rotate: 16 },
      { text: 'Caribbean Sea', lat: 17.2, lon: -77.3, x: 0.42, y: 0.84, kind: 'sea', rotate: -8 },
      { text: 'Cockpit Country', lat: 18.28, lon: -77.65, x: 0.34, y: 0.44, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 18.04, lon: -76.58, scale: 1.2 },
      { kind: 'forest_cluster', lat: 18.28, lon: -77.65, scale: 1.05 },
      { kind: 'forest_cluster', lat: 18.18, lon: -76.45, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'North Coast Fishing Canoe',
        points: [[0.20, 0.28], [0.50, 0.26], [0.80, 0.38]],
        speed: 0.065,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.18,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffd15c
    },
    vignettes: [
      {
        id: 'jm_blue_mountains',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Blue Mountains Peak',
        localName: 'Blue & John Crow Mountains',
        lat: 18.0467,
        lon: -76.5789,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Shrouded in cool sapphire mist at 2,256 meters, Jamaica’s highest range sheltered historic Maroon communities and nurtures some of the world’s most prized coffee.',
        funFact: 'The Blue and John Crow Mountains are a UNESCO World Heritage site honored for both their rare biodiversity and Maroon cultural heritage.'
      },
      {
        id: 'jm_dunns_river',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Dunn’s River Falls',
        localName: 'Ocho Rios, St. Ann',
        lat: 18.4148,
        lon: -77.1376,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Fed by cool mountain springs, travertine limestone terraces step 180 meters down through lush ferns directly onto a sunlit Caribbean beach.',
        funFact: 'Because the spring water is rich in calcium carbonate, the waterfall continuously rebuilds its own natural stone steps.'
      },
      {
        id: 'jm_port_antonio_reef',
        category: 'landmark',
        art: 'blue_hole',
        title: 'Blue Lagoon & Port Antonio',
        pillTitle: 'Blue Lagoon Reef',
        localName: 'Portland Parish',
        lat: 18.1700,
        lon: -76.3900,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Fed by deep underwater freshwater springs mingling with warm turquoise sea, Portland’s sheltered coves shift from jade to deep sapphire as the sun crosses overhead.',
        funFact: 'The Indigenous Taíno name for the island—Xaymaca—means "Land of Wood and Water."'
      },
      {
        id: 'jm_doctor_bird',
        category: 'wildlife',
        art: 'hummingbird',
        title: 'Doctor Bird & Giant Swallowtail',
        pillTitle: 'Doctor Bird',
        localName: 'Blue Mountains Canopy',
        lat: 18.0800,
        lon: -76.6800,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Jamaica’s national bird, the red-billed streamertail hummingbird ("doctor bird"), hovers like an emerald jewel with two fluttering tail ribbons.',
        funFact: 'Its shimmering tail streamers hum softly in flight, and the species lives nowhere else on Earth except Jamaica.'
      },
      {
        id: 'jm_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Hawksbill Sea Turtle',
        pillTitle: 'Hawksbill Turtle',
        localName: 'Oracabessa Bay Sanctuary',
        lat: 18.4040,
        lon: -76.9470,
        interaction: 'hop',
        story: 'Community-led marine sanctuaries along Jamaica’s north coast protect coral gardens and sandy coves where hawksbill turtles return each summer to nest.',
        funFact: 'Local fishers and conservationists patrol the beaches together, helping thousands of hatchlings safely reach the surf every year.'
      },
      {
        id: 'jm_bamboo_rio_grande',
        category: 'flora',
        art: 'bamboo_grove',
        title: 'Rio Grande Bamboo Groves',
        pillTitle: 'Bamboo Groves',
        localName: 'Portland Valley',
        lat: 18.1500,
        lon: -76.4700,
        interaction: 'petals',
        story: 'Arching groves of giant golden bamboo shade the emerald Rio Grande, where skilled rafters pole long handmade bamboo rafts downstream.',
        funFact: 'Bamboo rafting began over a century ago as a practical way to float freshly harvested bananas from inland hills to Port Antonio’s harbor.'
      },
      {
        id: 'jm_ackee_saltfish',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Ackee & Saltfish',
        localName: 'Kingston & Island Kitchens',
        lat: 17.9712,
        lon: -76.7928,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Jamaica’s national dish pairs buttery golden ackee fruit sautéed with thyme, scallions, sweet peppers, and flaky salted cod alongside roasted breadfruit and fried dumplings.',
        funFact: 'Ackee trees arrived from West Africa in the 1700s and wait until their crimson pods split naturally open in the sun before harvest.'
      },
      {
        id: 'jm_jerk_pimento',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Pimento-Wood Jerk & Patties',
        pillTitle: 'Jerk & Patties',
        localName: 'Boston Bay, Portland',
        lat: 18.1578,
        lon: -76.3489,
        interaction: 'steam',
        story: 'Born from Maroon preservation craft, jerk seasoning blends fragrant allspice (pimento), fiery Scotch bonnet pepper, and thyme over aromatic green pimento wood embers.',
        funFact: 'Jamaica is the world’s premier source of pimento (allspice), whose dried berries taste like cinnamon, nutmeg, and clove combined.'
      },
      {
        id: 'jm_reggae_sound',
        category: 'music',
        art: 'sound_system_vinyl',
        title: 'Reggae, Ska & Sound Systems',
        pillTitle: 'Reggae & Ska',
        localName: 'Trench Town, Kingston',
        lat: 17.9825,
        lon: -76.8050,
        interaction: 'music',
        story: 'From mento folk bands to upbeat 1960s ska, rocksteady, dub, and roots reggae, Kingston’s street sound systems revolutionized global rhythm and studio engineering.',
        funFact: 'UNESCO inscribed Jamaican reggae music as Intangible Cultural Heritage for its message of unity, justice, and love.'
      },
      {
        id: 'jm_jonkonnu',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Jonkonnu Masquerade',
        localName: 'Christmas & Emancipation',
        lat: 18.4762,
        lon: -77.8939,
        interaction: 'confetti',
        story: 'Backed by bamboo fife and goatskin drums, costumed Jonkonnu dancers wearing wire-mesh masks and intricate headpieces parade through island towns.',
        funFact: 'Jonkonnu blends West African masquerade traditions with Caribbean storytelling and has been danced in Jamaica for over 300 years.'
      },
      {
        id: 'jm_bob_marley',
        category: 'figure',
        art: 'musician_figure',
        title: 'Bob Marley & Louise Bennett',
        pillTitle: 'Bob Marley',
        localName: 'Nine Mile & Kingston',
        lat: 18.2994,
        lon: -77.2856,
        interaction: 'glow',
        story: 'Singer-songwriter Bob Marley carried Jamaican reggae’s anthem of "One Love" to every corner of the globe, while beloved poet Louise "Miss Lou" Bennett championed Jamaican Patois in literature.',
        funFact: 'Miss Lou’s witty, musical verses—like "Colonization in Reverse"—turned everyday island speech into cherished national poetry.'
      },
      {
        id: 'jm_bamboo_raft',
        category: 'transport',
        art: 'wooden_canoe',
        title: 'Rio Grande Bamboo Raft',
        pillTitle: 'Bamboo Raft',
        localName: 'Berrydale to Rafter’s Rest',
        lat: 18.1400,
        lon: -76.4800,
        interaction: 'zoom',
        story: 'Lashed from thirty-foot lengths of seasoned green bamboo with a raised seat for two, silent river rafts glide smoothly over gravel shoals and glassy pools.',
        funFact: 'Experienced captains guide the raft with a single long bamboo pole, reading every ripple in the clear mountain river.'
      }
    ]
  },

  // ===========================================================================
  // 12. ECUADOR (EC)
  // ===========================================================================
  EC: {
    iso2: 'EC',
    tagline: 'Equatorial Volcanoes & Enchanted Isles',
    subtitle: 'Snow-capped Andean cones straddling the equator, Amazon headwaters, and living evolution in the Galápagos.',
    palette: {
      land: '#B9CE8F',
      landShade: '#81A369',
      sea: '#B6DCE0',
      seaDeep: '#90BDC9',
      accent: '#D45A44',
      secondary: '#E5B248',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Pacific Ocean', lat: -1.5, lon: -83.5, x: 0.24, y: 0.44, kind: 'sea', rotate: 0 },
      { text: 'Galápagos Islands', lat: -0.44, lon: -91.19, x: 0.14, y: 0.58, kind: 'archipelago', rotate: 0 },
      { text: 'Avenue of Volcanoes', lat: -1.1, lon: -78.6, x: 0.72, y: 0.48, kind: 'range', rotate: 18 },
      { text: 'Oriente Amazon', lat: -1.3, lon: -76.8, x: 0.88, y: 0.56, kind: 'river', rotate: -14 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: -0.68, lon: -78.44, scale: 1.25 },
      { kind: 'volcano', lat: -1.47, lon: -78.82, scale: 1.2 },
      { kind: 'forest_cluster', lat: -1.00, lon: -76.50, scale: 1.15 },
      { kind: 'mountain_chain', lat: -2.90, lon: -79.00, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Nariz del Diablo Rail',
        points: [[0.71, 0.58], [0.74, 0.64], [0.76, 0.70]],
        speed: 0.07,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Galápagos Research Vessel',
        points: [[0.10, 0.54], [0.16, 0.50], [0.21, 0.58]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.3,
      propTypes: ['snow_peak', 'palm_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb74d
    },
    vignettes: [
      {
        id: 'ec_cotopaxi',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Cotopaxi & Avenue of Volcanoes',
        pillTitle: 'Cotopaxi Volcano',
        localName: 'Parque Nacional Cotopaxi',
        lat: -0.6838,
        lon: -78.4372,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Named the "Avenue of the Volcanoes" by naturalist Alexander von Humboldt in 1802, snow-crowned Cotopaxi rises to 5,897 meters just south of the equator.',
        funFact: 'Nearby Mount Chimborazo’s summit is the farthest point on Earth’s surface from the planet’s center because Earth bulges slightly at the equator.'
      },
      {
        id: 'ec_quito_old_town',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Quito Historic Center',
        pillTitle: 'Quito Old Town',
        localName: 'Centro Histórico, Quito',
        lat: -0.2202,
        lon: -78.5123,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Tucked in a high Andean valley at 2,850 meters, Quito’s whitewashed plazas and gold-leafed baroque churches became one of the very first UNESCO World Heritage sites in 1978.',
        funFact: 'Just north of the city lies Mitad del Mundo, marking the equatorial line where northern and southern hemispheres meet.'
      },
      {
        id: 'ec_galapagos_tortoise',
        category: 'wildlife',
        art: 'giant_tortoise',
        title: 'Galápagos Giant Tortoise',
        pillTitle: 'Galápagos Tortoise',
        localName: 'Santa Cruz & Isabela',
        lat: -0.4400,
        lon: -91.1900,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Roaming misty volcanic highlands and cactus lowlands of the Galápagos archipelago, giant tortoises can live well over a century and inspired Charles Darwin’s study of evolution.',
        funFact: 'Each island evolved its own shell shape—dome-shaped on lush grassy islands and saddle-backed on dry islands so tortoises can stretch higher for cactus pads.'
      },
      {
        id: 'ec_galapagos_penguin',
        category: 'wildlife',
        art: 'penguin',
        title: 'Galápagos Penguin',
        localName: 'Fernandina & Isabela',
        lat: -0.3700,
        lon: -91.4500,
        interaction: 'hop',
        story: 'Carried north by the chilly nutrient-rich Humboldt Current, the tiny Galápagos penguin is the only penguin species on Earth that lives naturally at the equator.',
        funFact: 'To stay cool under equatorial sunshine, they pant like puppies and hold their flippers out to shade their feet.'
      },
      {
        id: 'ec_yasuni_canopy',
        category: 'flora',
        art: 'toucan',
        title: 'Yasuní Amazon Rainforest',
        pillTitle: 'Yasuní Rainforest',
        localName: 'Oriente, Orellana',
        lat: -0.9500,
        lon: -76.0000,
        interaction: 'petals',
        story: 'In eastern Ecuador’s Yasuní Biosphere Reserve, a single hectare of rainforest holds more tree species than all of North America combined, alive with toucans and pink river dolphins.',
        funFact: 'Ecuador is also the ancestral home of fine-aroma Nacional cacao—archaeologists found 5,300-year-old cacao traces right in its southern highlands.'
      },
      {
        id: 'ec_ceviche',
        category: 'cuisine',
        art: 'ceviche_dish',
        title: 'Coastal Shrimp Ceviche',
        pillTitle: 'Shrimp Ceviche',
        localName: 'Guayaquil & Manabí',
        lat: -2.1894,
        lon: -79.8891,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Ecuador’s bright coastal ceviche bathes sweet Pacific shrimp in tangy citrus, tomato, and red onion broth, served joyfully with crunchy toasted chifles plantain chips and popcorn.',
        funFact: 'Sprinkling warm canguil (popcorn) right into the chilled citrus bowl is a beloved Ecuadorian signature.'
      },
      {
        id: 'ec_locro_de_papa',
        category: 'cuisine',
        art: 'tropical_stew',
        title: 'Andean Locro de Papa',
        pillTitle: 'Locro de Papa',
        localName: 'Quito & Cuenca',
        lat: -2.9001,
        lon: -79.0059,
        interaction: 'steam',
        story: 'Creamy golden potato soup tinted with achiote and melted highland cheese is crowned with ripe avocado slices and spicy tree-tomato ají salsa.',
        funFact: 'Ecuadorian markets display dozens of exotic mountain fruits like golden naranjilla and sweet babaco that rarely travel beyond the Andes.'
      },
      {
        id: 'ec_rondador',
        category: 'music',
        art: 'panpipe_quena',
        title: 'Rondador Panpipes & Pasillo',
        pillTitle: 'Rondador Panpipes',
        localName: 'Imbabura & Quito',
        lat: 0.2343,
        lon: -78.2611,
        interaction: 'music',
        story: 'Unique to Ecuador, the rondador panpipe alternates pentatonic reed lengths so a single breath produces shimmering two-note chords reminiscent of songbirds.',
        funFact: 'Alongside Andean sanjuanito flutes, Ecuador’s romantic guitar-led pasillo was inscribed by UNESCO as Intangible Cultural Heritage.'
      },
      {
        id: 'ec_otavalo_textiles',
        category: 'festival',
        art: 'woven_rug',
        title: 'Otavalo Market & Toquilla Hats',
        pillTitle: 'Otavalo Textiles',
        localName: 'Otavalo & Montecristi',
        lat: 0.2340,
        lon: -78.2625,
        interaction: 'confetti',
        story: 'Every Saturday at Plaza de los Ponchos, Kichwa Otavalo artisans display vivid hand-loomed tapestries, while coastal Montecristi weavers braid fine toquilla straw hats.',
        funFact: 'The world-famous "Panama hat" actually comes from Ecuador—woven from native toquilla palm fibers and exported via Panama in the 19th century.'
      },
      {
        id: 'ec_guayasamin',
        category: 'figure',
        art: 'artist_painter',
        title: 'Oswaldo Guayasamín',
        localName: 'La Capilla del Hombre, Quito',
        lat: -0.1780,
        lon: -78.4630,
        interaction: 'glow',
        story: 'Painter and sculptor Oswaldo Guayasamín created monumental, deeply expressive murals celebrating Indigenous dignity, peace, and the shared humanity of the Americas.',
        funFact: 'His hilltop museum in Quito, La Capilla del Hombre ("The Chapel of Man"), houses an eternal flame dedicated to peace and human rights.'
      },
      {
        id: 'ec_matilde_hidalgo',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Matilde Hidalgo de Procel',
        pillTitle: 'Matilde Hidalgo',
        localName: 'Loja, Southern Andes',
        lat: -3.9931,
        lon: -79.2042,
        interaction: 'glow',
        story: 'Physician, poet, and civic pioneer Matilde Hidalgo became Ecuador’s first woman doctor in 1921 and the first woman in Latin America to cast a ballot in a national election.',
        funFact: 'Her courage led Ecuador to enshrine women’s suffrage in its 1929 constitution—the earliest in Latin America.'
      },
      {
        id: 'ec_nariz_del_diablo',
        category: 'transport',
        art: 'alpine_train',
        title: 'Devil’s Nose Switchback Rail',
        pillTitle: 'Devil’s Nose Rail',
        localName: 'Alausí, Chimborazo',
        lat: -2.2030,
        lon: -78.8470,
        interaction: 'zoom',
        story: 'Carved into a sheer Andean cliffside in 1901, the Nariz del Diablo railway zigzags forward and backward down steep stone ledges to link Quito’s highlands with the Pacific coast.',
        funFact: 'In just a few dramatic kilometers, the ingenious double-switchback track descends nearly 500 vertical meters.'
      }
    ]
  }
};

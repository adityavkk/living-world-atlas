// Museum-Storybook Bespoke Living Country Worlds — Africa (12 Flagship Nations)
// Shared Mizieliński *Maps* Art Bible: warm gouache palettes, sepia ink (#4E3829),
// geographically verified coordinates, endemic wildlife, and 7 cultural pillars per nation.

export const AFRICA_WORLDS = {
  // =========================================================================
  // 1. MOROCCO (MA)
  // =========================================================================
  MA: {
    iso2: 'MA',
    tagline: 'Atlas Peaks & Saffron Medinas',
    subtitle: 'Hand-carved cedar courtyards, cobalt mountain alleys, and golden Sahara ergs.',
    palette: {
      land: '#E8C78E',
      landShade: '#CF9A5E',
      sea: '#BDDCE0',
      seaDeep: '#9EC6CE',
      accent: '#C95E3B',
      secondary: '#3A7D8C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'storks',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: 32, lon: -11.5, x: 0.14, y: 0.44, kind: 'sea', rotate: -26 },
      { text: 'Mediterranean Sea', lat: 35.8, lon: -4, x: 0.66, y: 0.13, kind: 'sea', rotate: 4 },
      { text: 'High Atlas Mountains', lat: 31.3, lon: -7.5, x: 0.48, y: 0.54, kind: 'range', rotate: -18 },
      { text: 'Sahara Dunes', lat: 30.8, lon: -4.8, x: 0.72, y: 0.78, kind: 'region', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 31.18, lon: -7.65, scale: 1.15 },
      { kind: 'mountain_chain', lat: 32.35, lon: -5.40, scale: 0.95 },
      { kind: 'sand_dunes', lat: 31.15, lon: -4.01, scale: 1.1 },
      { kind: 'sand_dunes', lat: 29.85, lon: -5.82, scale: 0.9 },
      { kind: 'forest_cluster', lat: 33.42, lon: -5.18, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'Al Boraq Tangier–Casablanca Line',
        points: [[0.54, 0.16], [0.45, 0.28], [0.39, 0.36]],
        speed: 0.11,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Essaouira Atlantic Fleet',
        points: [[0.24, 0.56], [0.21, 0.46], [0.27, 0.38]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['date_palm', 'sand_dune', 'olive_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffa64d
    },
    vignettes: [
      {
        id: 'ma_fez_medina',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Ancient Medina of Fez',
        pillTitle: 'Medina of Fez',
        localName: 'Fès el-Bali',
        lat: 34.06,
        lon: -4.97,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Founded in the late 8th century, Fez el-Bali weaves over 9,000 car-free alleys past brass workshops, spice souks, and cedar-carved madrasas.',
        funFact: 'Fez el-Bali is one of the largest contiguous car-free urban zones on Earth, where donkeys and handcarts still deliver daily goods.',
        photoHint: 'hero'
      },
      {
        id: 'ma_ait_benhaddou',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Ksar of Aït Benhaddou',
        pillTitle: 'Aït Benhaddou',
        localName: 'Ighrem n’Aït Benhaddou',
        lat: 31.05,
        lon: -7.13,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Sun-baked earthen towers rise in stepped ochre terraces beside the Ounila River along the historic trans-Saharan caravan road to Marrakesh.',
        funFact: 'Its rammed-earth walls use straw, clay, and water that naturally keep interiors cool through desert summers.'
      },
      {
        id: 'ma_hassan_mosque',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Hassan II Mosque',
        localName: 'Casablanca · Dar el-Beïda',
        lat: 33.61,
        lon: -7.63,
        interaction: 'sparkle',
        story: 'Poised on a rocky promontory over the Atlantic Ocean, this coastal masterpiece showcases marble, hand-carved plaster, and a 210-meter minaret.',
        funFact: 'More than 6,000 Moroccan master artisans collaborated to craft its zellige tiles, sculpted cedar ceilings, and retractable roof.'
      },
      {
        id: 'ma_argan_goat',
        category: 'wildlife',
        art: 'argan_goat',
        title: 'Argan-Tree Goats',
        localName: 'Souss Valley',
        lat: 31.42,
        lon: -9.58,
        interaction: 'hop',
        story: 'Agile local goats clamber high into the thorny branches of endemic argan trees across southwestern Morocco to nibble ripe golden fruit.',
        funFact: 'Argan trees grow naturally almost nowhere else in the world outside Morocco’s UNESCO-protected Arganeraie Biosphere Reserve.',
        photoHint: 'wildlife'
      },
      {
        id: 'ma_fennec_fox',
        category: 'wildlife',
        art: 'fennec_fox',
        title: 'Sahara Fennec Fox',
        localName: 'Erg Chebbi · Merzouga',
        lat: 31.15,
        lon: -4.01,
        interaction: 'hop',
        story: 'The world’s smallest fox emerges at twilight across Morocco’s eastern dunes, using oversized ears to radiate desert heat and hear prey beneath the sand.',
        funFact: 'Furry paw pads act like natural desert sandals, insulating the fennec from scorching daytime sands.'
      },
      {
        id: 'ma_tagine',
        category: 'cuisine',
        art: 'tagine_pot',
        title: 'Clay-Pot Tagine',
        localName: 'Marrakesh · Jemaa el-Fnaa',
        lat: 31.63,
        lon: -7.99,
        interaction: 'steam',
        story: 'Slow-braised with preserved lemon, saffron, olives, or sweet apricots, Moroccan tagine takes its name from the conical earthenware lid that returns steam to the dish.',
        funFact: 'The ingenious conical lid was designed to cook tender, fragrant stews using very little water in arid climates.',
        photoHint: 'cuisine'
      },
      {
        id: 'ma_mint_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'High-Pour Mint Tea',
        localName: 'Atay · Chefchaouen',
        lat: 35.17,
        lon: -5.27,
        interaction: 'steam',
        story: 'Steeped with green gunpowder tea and bunches of fresh spearmint, Moroccan atay is poured from high above the glass to crown every cup with delicate foam.',
        funFact: 'Offering three glasses of mint tea is a timeless gesture of Moroccan hospitality, traditionally poured by the head of the household.'
      },
      {
        id: 'ma_guembri',
        category: 'music',
        art: 'oud_lute',
        title: 'Gnawa Guembri Lute',
        localName: 'Essaouira Coastal Sound',
        lat: 31.51,
        lon: -9.77,
        interaction: 'music',
        story: 'Carved from cedar and covered in camel skin, the three-stringed guembri anchors the hypnotic basslines of Gnawa music alongside metallic qraqeb castanets.',
        funFact: 'UNESCO inscribed Gnawa music on the Intangible Cultural Heritage list in 2019, and Essaouira hosts a famed annual festival.'
      },
      {
        id: 'ma_zellige',
        category: 'festival',
        art: 'zellige_mosaic',
        title: 'Fez Zellige Tilework',
        pillTitle: 'Zellige Tilework',
        localName: 'Maâlem Geometric Craft',
        lat: 34.03,
        lon: -5.00,
        interaction: 'confetti',
        story: 'Master artisans hand-chisel glazed terracotta squares into stars and polygons, assembling intricate geometric fountains and courtyards face-down from memory.',
        funFact: 'A single traditional Fez courtyard wall can contain more than 360 distinct hand-cut geometric shapes.'
      },
      {
        id: 'ma_fatima_fihri',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Fatima al-Fihri',
        localName: 'Founder of al-Qarawiyyin',
        lat: 34.07,
        lon: -4.96,
        interaction: 'glow',
        story: 'In 859 CE, visionary patron Fatima al-Fihri used her inheritance to establish al-Qarawiyyin in Fez, nurturing centuries of astronomy, medicine, and literature.',
        funFact: 'UNESCO and Guinness World Records recognize al-Qarawiyyin as the oldest continuously operating degree-granting university in the world.'
      },
      {
        id: 'ma_ibn_battuta',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Ibn Battuta',
        localName: 'Tangier · 14th-Century Traveler',
        lat: 35.76,
        lon: -5.80,
        interaction: 'glow',
        story: 'Setting out from Tangier at age twenty-one in 1325, scholar Ibn Battuta spent nearly thirty years documenting Africa, Asia, and Europe in his travelogue Rihla.',
        funFact: 'His journeys spanned roughly 117,000 kilometers—farther than Marco Polo—and included Timbuktu, Cairo, Kilwa, and Quanzhou.'
      },
      {
        id: 'ma_al_boraq',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'Al Boraq High-Speed Rail',
        pillTitle: 'Al Boraq Rail',
        localName: 'Tangier – Rabat – Casablanca',
        lat: 34.02,
        lon: -6.84,
        interaction: 'zoom',
        story: 'Gliding at 320 km/h along the Atlantic coast, Morocco’s Al Boraq connects northern ports and imperial cities in just over two hours.',
        funFact: 'Launched in 2018, Al Boraq became Africa’s first high-speed passenger railway.'
      }
    ]
  },

  // =========================================================================
  // 2. EGYPT (EG)
  // =========================================================================
  EG: {
    iso2: 'EG',
    tagline: 'Nile Sails & Timeless Stone',
    subtitle: 'Sunlit limestone pyramids, emerald riverbanks, coral reefs, and lantern-lit Cairo nights.',
    palette: {
      land: '#ECCB8E',
      landShade: '#D49E5B',
      sea: '#BBDCE2',
      seaDeep: '#98C4D0',
      accent: '#C96638',
      secondary: '#378696',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'storks',
      skyMood: 'golden_amber',
      clouds: 2
    },
    geographyLabels: [
      { text: 'Mediterranean Sea', lat: 32.5, lon: 29.5, x: 0.44, y: 0.10, kind: 'sea', rotate: 0 },
      { text: 'Red Sea', lat: 25.5, lon: 36.2, x: 0.84, y: 0.56, kind: 'sea', rotate: 54 },
      { text: 'Nile River Valley', lat: 26.8, lon: 31.4, x: 0.57, y: 0.54, kind: 'river', rotate: -72 },
      { text: 'Western Desert', lat: 26.5, lon: 27.5, x: 0.25, y: 0.52, kind: 'region', rotate: -5 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 27.10, lon: 26.80, scale: 1.2 },
      { kind: 'sand_dunes', lat: 24.40, lon: 28.50, scale: 1.05 },
      { kind: 'mountain_chain', lat: 28.54, lon: 33.97, scale: 1.0 },
      { kind: 'mountain_chain', lat: 26.90, lon: 33.50, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'nile_felucca',
        label: 'Aswan to Luxor Nile Voyage',
        points: [[0.65, 0.80], [0.64, 0.64], [0.58, 0.46]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Cairo–Alexandria Nile Express',
        points: [[0.56, 0.28], [0.50, 0.22], [0.46, 0.17]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.95,
      propTypes: ['date_palm', 'sand_dune', 'lantern_post'],
      coastCraft: 'nile_felucca',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb347
    },
    vignettes: [
      {
        id: 'eg_giza_pyramids',
        category: 'landmark',
        art: 'pyramids_sphinx',
        title: 'Great Pyramids of Giza',
        pillTitle: 'Giza Pyramids',
        localName: 'Al-Ahramat · Giza Plateau',
        lat: 29.98,
        lon: 31.13,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Built over 4,500 years ago as royal tombs for Pharaohs Khufu, Khafre, and Menkaure, the Great Pyramid stood as humanity’s tallest structure for nearly four millennia.',
        funFact: 'The Great Pyramid’s base aligns with true north to within three-sixtieths of a single degree.',
        photoHint: 'hero'
      },
      {
        id: 'eg_karnak_luxor',
        category: 'landmark',
        art: 'parthenon',
        title: 'Karnak Temple Complex',
        pillTitle: 'Karnak Temple',
        localName: 'Luxor · Ancient Thebes',
        lat: 25.72,
        lon: 32.66,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'On the east bank of the Nile, Karnak’s Great Hypostyle Hall lifts 134 carved sandstone columns painted in hieroglyphs that once glowed in mineral pigments.',
        funFact: 'More than thirty pharaohs expanded Karnak over 2,000 years, making it the largest ancient religious complex ever constructed.'
      },
      {
        id: 'eg_abu_simbel',
        category: 'landmark',
        art: 'petra_facade',
        title: 'Abu Simbel Rock Temples',
        pillTitle: 'Abu Simbel',
        localName: 'Nubia · Lake Nasser',
        lat: 22.34,
        lon: 31.63,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Carved directly into Nubian sandstone cliffs by Ramesses II, four colossal seated statues guard a sanctuary engineered to catch the rising sun twice a year.',
        funFact: 'In the 1960s, international engineers dismantled and lifted the entire temple 65 meters uphill to save it from Lake Nasser’s rising waters.'
      },
      {
        id: 'eg_red_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Red Sea Hawksbill Turtle',
        pillTitle: 'Hawksbill Turtle',
        localName: 'Marsa Alam Coral Gardens',
        lat: 25.07,
        lon: 34.90,
        interaction: 'hop',
        story: 'Gliding over Egypt’s sun-warmed Red Sea reefs, native hawksbill and green sea turtles graze on coral sponges and seagrass meadows.',
        funFact: 'The Red Sea’s warm, high-salinity waters harbor over 1,200 fish species, nearly ten percent of which are found nowhere else.',
        photoHint: 'wildlife'
      },
      {
        id: 'eg_siwa_oasis',
        category: 'flora',
        art: 'date_palm_oasis',
        title: 'Siwa Date-Palm Oasis',
        pillTitle: 'Siwa Palm Oasis',
        localName: 'Siwa · Western Desert',
        lat: 29.20,
        lon: 25.52,
        interaction: 'petals',
        story: 'Fed by natural freshwater springs amid the Great Sand Sea, Siwa’s 300,000 date palms and olive groves shade turquoise salt lakes and mud-brick fortresses.',
        funFact: 'Siwa preserves its own Amazigh language, Siwi, and traditional kershef architecture built from salt-rich mud.'
      },
      {
        id: 'eg_koshari',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Cairo Koshari Bowl',
        localName: 'Koshari · Downtown Cairo',
        lat: 30.04,
        lon: 31.24,
        interaction: 'steam',
        story: 'Egypt’s beloved comfort dish layers lentils, rice, macaroni, chickpeas, garlicky vinegar dakka, spiced tomato sauce, and crisp fried onions.',
        funFact: 'Completely plant-based by tradition, koshari shops clatter with metal ladles serving steaming bowls from morning until midnight.',
        photoHint: 'cuisine'
      },
      {
        id: 'eg_qahwa_basbousa',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Cardamom Qahwa & Basbousa',
        pillTitle: 'Qahwa & Basbousa',
        localName: 'Alexandria Coffeehouses',
        lat: 31.20,
        lon: 29.92,
        interaction: 'steam',
        story: 'Along Alexandria’s Corniche, finely ground coffee scented with cardamom is brewed in brass kanakas and paired with honey-soaked semolina basbousa.',
        funFact: 'Historic Cairo and Alexandria coffeehouses have served as gathering salons for poets, novelists, and chess players for centuries.'
      },
      {
        id: 'eg_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Egyptian Classical Oud',
        pillTitle: 'Classical Oud',
        localName: 'Maqam Musical Heritage',
        lat: 30.06,
        lon: 31.26,
        interaction: 'music',
        story: 'With its deep pear-shaped soundbox and fretless neck, the Egyptian oud weaves expressive microtonal maqam melodies cherished across the Arab world.',
        funFact: 'Cairo’s golden age of music united the oud, qanun zither, and darbuka drum in orchestras backing legends like Umm Kulthum.'
      },
      {
        id: 'eg_fanoos',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Ramadan Fanoos Lanterns',
        pillTitle: 'Fanoos Lanterns',
        localName: 'Khan el-Khalili · Cairo',
        lat: 30.05,
        lon: 31.27,
        interaction: 'confetti',
        story: 'Each Ramadan, Historic Cairo’s alleyways shimmer with handcrafted brass and stained-glass fanoos lanterns carried by children singing festive songs.',
        funFact: 'The fanoos tradition dates back to Fatimid Cairo in the 10th century, when citizens greeted the crescent moon with glowing lamps.'
      },
      {
        id: 'eg_imhotep',
        category: 'figure',
        art: 'architect_draft',
        title: 'Imhotep of Saqqara',
        localName: 'First Named Architect',
        lat: 29.87,
        lon: 31.22,
        interaction: 'glow',
        story: 'Serving Pharaoh Djoser around 2650 BCE, polymath Imhotep designed the Step Pyramid of Saqqara—the earliest monumental cut-stone building on Earth.',
        funFact: 'Imhotep was also revered for his medical writings and was honored centuries later as a patron of healing and wisdom.'
      },
      {
        id: 'eg_hypatia',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Hypatia of Alexandria',
        pillTitle: 'Hypatia',
        localName: 'Astronomer & Mathematician',
        lat: 31.21,
        lon: 29.91,
        interaction: 'glow',
        story: 'Teaching in late-4th-century Alexandria, Hypatia edited foundational treatises on geometry and astronomy and advised students on crafting brass astrolabes.',
        funFact: 'Today, the sunlit Bibliotheca Alexandrina honors Alexandria’s enduring legacy of open scholarship beside the Mediterranean.'
      },
      {
        id: 'eg_felucca',
        category: 'transport',
        art: 'nile_felucca',
        title: 'Nile Felucca Sailboat',
        pillTitle: 'Nile Felucca',
        localName: 'Aswan River Cataracts',
        lat: 24.09,
        lon: 32.90,
        interaction: 'zoom',
        story: 'Guided solely by river breezes and broad lateen sails, wooden feluccas have drifted between Aswan’s granite islands and Nubian villages for generations.',
        funFact: 'Because the Nile flows north while prevailing winds blow south, feluccas can drift downstream with the current and sail upstream with the wind.'
      }
    ]
  },

  // =========================================================================
  // 3. KENYA (KE)
  // =========================================================================
  KE: {
    iso2: 'KE',
    tagline: 'Rift Lakes & Savanna Horizons',
    subtitle: 'Pink flamingo lakes, snow-dusted equatorial peaks, Swahili coral towns, and acacia plains.',
    palette: {
      land: '#E2C57E',
      landShade: '#C19A52',
      sea: '#BCE0DC',
      seaDeep: '#98C7C4',
      accent: '#C9563B',
      secondary: '#6B9656',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'flamingos',
      skyMood: 'golden_amber',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Indian Ocean', lat: -3.5, lon: 41.5, x: 0.85, y: 0.78, kind: 'sea', rotate: -34 },
      { text: 'Great Rift Valley', lat: 0.4, lon: 36, x: 0.36, y: 0.48, kind: 'range', rotate: -78 },
      { text: 'Lake Victoria', lat: -0.35, lon: 34.45, x: 0.14, y: 0.62, kind: 'region', rotate: 0 },
      { text: 'Chalbi Desert', lat: 3.1, lon: 37.5, x: 0.56, y: 0.22, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -0.15, lon: 37.31, scale: 1.15 },
      { kind: 'volcano', lat: -0.91, lon: 36.31, scale: 0.9 },
      { kind: 'sand_dunes', lat: 3.10, lon: 37.45, scale: 0.95 },
      { kind: 'forest_cluster', lat: -1.30, lon: 35.40, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Mombasa–Nairobi Railway',
        points: [[0.72, 0.82], [0.58, 0.70], [0.46, 0.64]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'arabian_dhow',
        label: 'Lamu Archipelago Dhow Route',
        points: [[0.82, 0.72], [0.78, 0.80], [0.74, 0.87]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['acacia_tree', 'baobab_tree', 'snow_peak', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: 'steam_train',
      nightLanternColor: 0xffa852
    },
    vignettes: [
      {
        id: 'ke_maasai_mara',
        category: 'landmark',
        art: 'baobab_tree',
        title: 'Maasai Mara Savanna',
        localName: 'Narok · Mara Plains',
        lat: -1.49,
        lon: 35.14,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Named for the Maa word “mara” meaning spotted—after acacia groves and cloud shadows dotting the grass—these plains host the Great Migration every year.',
        funFact: 'Over 1.5 million wildebeest and zebra cross the Mara River each July to October in one of Earth’s grandest wildlife journeys.',
        photoHint: 'hero'
      },
      {
        id: 'ke_mount_kenya',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Mount Kenya',
        localName: 'Kirinyaga · 5,199 m',
        lat: -0.15,
        lon: 37.31,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Straddling the equator, Africa’s second-highest peak lifts jagged volcanic spires and alpine glaciers above bamboo forests and highland tea valleys.',
        funFact: 'In Kikuyu tradition, Kirinyaga means “mountain of brightness,” inspired by its snow-frosted summit against the blue sky.'
      },
      {
        id: 'ke_lamu_town',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Lamu Old Swahili Town',
        pillTitle: 'Lamu Old Town',
        localName: 'Lamu Archipelago',
        lat: -2.27,
        lon: 40.90,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'East Africa’s oldest continually inhabited Swahili settlement is built of coral stone and mangrove timber, adorned with intricately carved wooden doors.',
        funFact: 'Lamu’s narrow lanes have no cars; residents travel on foot, by donkey, or aboard wooden dhows.'
      },
      {
        id: 'ke_nakuru_flamingos',
        category: 'wildlife',
        art: 'flamingo',
        title: 'Lake Nakuru Flamingos',
        pillTitle: 'Nakuru Flamingos',
        localName: 'Great Rift Valley',
        lat: -0.37,
        lon: 36.09,
        interaction: 'hop',
        story: 'Alkaline Rift Valley lakes bloom with spiral algae that attract shimmering pink flocks of lesser and greater flamingos along the sunlit shallows.',
        funFact: 'Flamingos hatch with pale gray feathers and gain their rosy hue from carotenoid pigments in the algae they filter.',
        photoHint: 'wildlife'
      },
      {
        id: 'ke_giraffe',
        category: 'wildlife',
        art: 'giraffe',
        title: 'Rothschild’s Giraffe',
        pillTitle: 'Giraffe Herd',
        localName: 'Rift Valley & Lang’ata',
        lat: -1.38,
        lon: 36.74,
        interaction: 'hop',
        story: 'Recognizable by its pale cream stockings below the knees, the rare Rothschild’s giraffe browses high acacia canopies across Kenya’s protected sanctuaries.',
        funFact: 'A giraffe’s neck contains the exact same seven vertebrae as a human neck—just stretched to over 25 centimeters each.'
      },
      {
        id: 'ke_amboseli_elephants',
        category: 'wildlife',
        art: 'elephant',
        title: 'Amboseli Tusker Elephants',
        pillTitle: 'Amboseli Elephants',
        localName: 'Amboseli Plains',
        lat: -2.65,
        lon: 37.26,
        interaction: 'hop',
        story: 'Matriarch-led elephant families stride across Amboseli’s spring-fed wetlands beneath sweeping views of Mount Kilimanjaro just over the southern border.',
        funFact: 'Amboseli hosts the world’s longest-running wild elephant study, tracking family lineages continuously since 1972.'
      },
      {
        id: 'ke_nyama_choma',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Nyama Choma & Ugali',
        localName: 'Nairobi Gatherings',
        lat: -1.29,
        lon: 36.82,
        interaction: 'steam',
        story: 'Charcoal-grilled spiced meat is shared from wooden platters alongside warm maize-meal ugali, sautéed sukuma wiki greens, and bright kachumbari tomato salsa.',
        funFact: 'In Kiswahili, nyama choma literally means “roasted meat,” and sharing it with friends is a cherished weekend ritual.',
        photoHint: 'cuisine'
      },
      {
        id: 'ke_spiced_chai',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Kenyan Highland Chai',
        pillTitle: 'Highland Chai',
        localName: 'Kericho & Mombasa',
        lat: -0.37,
        lon: 35.28,
        interaction: 'steam',
        story: 'Grown on emerald volcanic hills in Kericho and Nandi, Kenyan black tea is simmered with milk, cardamom, ginger, and cinnamon into fragrant masala chai.',
        funFact: 'Kenya is one of the world’s leading exporters of black tea, harvested by hand year-round thanks to its equatorial climate.'
      },
      {
        id: 'ke_nyatiti',
        category: 'music',
        art: 'lyre_harp',
        title: 'Luo Nyatiti Lyre',
        localName: 'Lake Victoria · Kisumu',
        lat: -0.09,
        lon: 34.77,
        interaction: 'music',
        story: 'This eight-stringed Luo lyre rests beside the player’s knee while an iron toe-ring taps rhythms on the wooden frame to accompany poetic storytelling.',
        funFact: 'Traditional nyatiti masters weave polyrhythms alone—singing, plucking two melodic lines, and keeping percussion with their foot simultaneously.'
      },
      {
        id: 'ke_maasai_beadwork',
        category: 'festival',
        art: 'woven_rug',
        title: 'Maasai Shuka & Beadwork',
        pillTitle: 'Maasai Beadwork',
        localName: 'Kajiado Artisan Craft',
        lat: -1.85,
        lon: 36.78,
        interaction: 'confetti',
        story: 'Intricate concentric collars and woven crimson shuka cloths express community milestones, with each bead color carrying symbolic meaning—blue for sky, green for land, white for peace.',
        funFact: 'Women’s beadwork cooperatives across Kenya preserve ancestral patterns while supporting local schools and wildlife conservation.'
      },
      {
        id: 'ke_wangari_maathai',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Wangari Maathai',
        localName: 'Green Belt Movement · Nyeri',
        lat: -0.42,
        lon: 36.95,
        interaction: 'glow',
        story: 'Biologist and environmentalist Wangari Maathai mobilized women across Kenya to plant over 50 million trees, restoring watersheds and community livelihoods.',
        funFact: 'In 2004, she became the first African woman awarded the Nobel Peace Prize.'
      },
      {
        id: 'ke_lamu_dhow',
        category: 'transport',
        art: 'arabian_dhow',
        title: 'Swahili Coastal Dhow',
        pillTitle: 'Swahili Dhow',
        localName: 'Lamu & Mombasa Coast',
        lat: -4.04,
        lon: 39.67,
        interaction: 'zoom',
        story: 'Crafted from mangrove and mahogany planks without blueprints, lateen-rigged jahazi dhows ride the seasonal monsoon winds along Kenya’s coral coast.',
        funFact: 'Every November, Lamu’s Cultural Festival celebrates master sailors racing hand-built dhows across the turquoise channel.'
      }
    ]
  },

  // =========================================================================
  // 4. TANZANIA (TZ)
  // =========================================================================
  TZ: {
    iso2: 'TZ',
    tagline: 'Roof of Africa & Spice Isles',
    subtitle: 'Glacier-crowned Kilimanjaro, endless Serengeti grasslands, and clove-scented Zanzibar alleys.',
    palette: {
      land: '#DFC47B',
      landShade: '#B8944D',
      sea: '#B8DFDC',
      seaDeep: '#92C7C5',
      accent: '#CE5E3C',
      secondary: '#4C918A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'flamingos',
      skyMood: 'golden_amber',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Indian Ocean', lat: -7, lon: 41, x: 0.85, y: 0.62, kind: 'sea', rotate: -20 },
      { text: 'Lake Tanganyika', lat: -5.5, lon: 30.1, x: 0.14, y: 0.56, kind: 'region', rotate: 72 },
      { text: 'Lake Victoria', lat: -2.4, lon: 33.1, x: 0.34, y: 0.14, kind: 'region', rotate: 0 },
      { text: 'Serengeti Plains', lat: -2.3, lon: 34.8, x: 0.44, y: 0.25, kind: 'region', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: -3.07, lon: 37.35, scale: 1.25 },
      { kind: 'volcano', lat: -3.16, lon: 35.59, scale: 1.0 },
      { kind: 'mountain_chain', lat: -7.80, lon: 36.60, scale: 0.95 },
      { kind: 'forest_cluster', lat: -6.17, lon: 29.83, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'TAZARA Uhuru Railway',
        points: [[0.74, 0.54], [0.58, 0.66], [0.38, 0.78]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'arabian_dhow',
        label: 'Zanzibar Spice Channel',
        points: [[0.79, 0.44], [0.77, 0.50], [0.76, 0.56]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.25,
      propTypes: ['baobab_tree', 'acacia_tree', 'snow_peak', 'palm_tree'],
      coastCraft: 'arabian_dhow',
      landCraft: 'steam_train',
      nightLanternColor: 0xffaa4c
    },
    vignettes: [
      {
        id: 'tz_kilimanjaro',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Mount Kilimanjaro',
        localName: 'Uhuru Peak · 5,895 m',
        lat: -3.07,
        lon: 37.35,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Rising nearly five kilometers straight above the East African savanna, Kilimanjaro is Africa’s highest mountain and the tallest free-standing peak on Earth.',
        funFact: 'Hikers pass through five distinct climate zones in a single ascent—from banana farms and cloud forest to alpine desert and summit ice.',
        photoHint: 'hero'
      },
      {
        id: 'tz_ngorongoro',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Ngorongoro Crater',
        localName: 'Ngorongoro Conservation Area',
        lat: -3.16,
        lon: 35.59,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Formed when a massive volcano collapsed over two million years ago, this intact 20-kilometer caldera shelters grasslands, soda lakes, and endangered black rhinos.',
        funFact: 'Nearby Olduvai Gorge revealed some of the earliest stone tools and hominin fossils ever discovered.'
      },
      {
        id: 'tz_stone_town',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Stone Town of Zanzibar',
        pillTitle: 'Stone Town',
        localName: 'Mji Mkongwe · Unguja',
        lat: -6.16,
        lon: 39.19,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Coral-stone townhouses, brass-studded timber doors, and bustling spice markets reflect a thousand years of Swahili, Omani, Indian, and coastal heritage.',
        funFact: 'Zanzibar’s carved doors encode family histories through lotus blossoms, chains, and geometric medallions.'
      },
      {
        id: 'tz_serengeti_lions',
        category: 'wildlife',
        art: 'lion',
        title: 'Serengeti Kopje Lions',
        pillTitle: 'Serengeti Lions',
        localName: 'Serengeti National Park',
        lat: -2.33,
        lon: 34.83,
        interaction: 'hop',
        story: 'Across the “endless plains” of the Serengeti, lion prides lounge atop granite kopje outcrops scanning sunlit horizons teeming with gazelles and zebras.',
        funFact: 'A lion’s dusk roar can carry up to eight kilometers across the open Tanzanian savanna.',
        photoHint: 'wildlife'
      },
      {
        id: 'tz_tarangire_baobab',
        category: 'flora',
        art: 'baobab_tree',
        title: 'Tarangire Giant Baobabs',
        pillTitle: 'Giant Baobabs',
        localName: 'Tarangire River Valley',
        lat: -3.83,
        lon: 36.00,
        interaction: 'petals',
        story: 'Colossal upside-down-looking baobab trees anchor northern Tanzania’s dry-season woodlands, storing thousands of liters of water inside fibrous trunks.',
        funFact: 'Some Tanzanian baobabs are over 1,000 years old and bloom with large white flowers pollinated by fruit bats at night.'
      },
      {
        id: 'tz_zanzibar_pilau',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Zanzibar Spice Pilau',
        pillTitle: 'Spice Pilau',
        localName: 'Forodhani · Unguja',
        lat: -6.17,
        lon: 39.21,
        interaction: 'steam',
        story: 'Fragrant basmati rice is slow-simmered with island-grown cloves, cardamom, cinnamon, black pepper, and caramelized onions for festive coastal feasts.',
        funFact: 'For centuries, Zanzibar and Pemba earned the nickname “the Spice Islands” for their aromatic clove and nutmeg groves.',
        photoHint: 'cuisine'
      },
      {
        id: 'tz_kilimanjaro_coffee',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Kilimanjaro Peaberry Coffee',
        pillTitle: 'Peaberry Coffee',
        localName: 'Moshi · Chagga Highlands',
        lat: -3.35,
        lon: 37.34,
        interaction: 'steam',
        story: 'Cultivated in volcanic soils beneath banana shade trees on Kilimanjaro’s slopes, Tanzanian peaberry coffee yields bright berry and cocoa notes.',
        funFact: 'Only about five percent of coffee cherries grow a single round “peaberry” bean instead of the usual twin halves.'
      },
      {
        id: 'tz_taarab_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Zanzibar Taarab Oud',
        localName: 'Swahili Coastal Orchestra',
        lat: -6.16,
        lon: 39.18,
        interaction: 'music',
        story: 'Blending East African rhythms with Arabic oud, qanun, violin, and poetic Kiswahili lyrics, Taarab ensembles fill Zanzibar’s warm coastal evenings with song.',
        funFact: 'Every February, Stone Town’s Old Fort hosts Sauti za Busara, celebrating live acoustic music from across Africa.'
      },
      {
        id: 'tz_kanga_cloth',
        category: 'festival',
        art: 'woven_rug',
        title: 'Swahili Kanga Textiles',
        pillTitle: 'Kanga Textiles',
        localName: 'Dar es Salaam & Zanzibar',
        lat: -6.80,
        lon: 39.28,
        interaction: 'confetti',
        story: 'Printed in vivid borders and bold central motifs, every rectangular cotton kanga bears a Kiswahili proverb—or jina—sharing wisdom, humor, or affection.',
        funFact: 'Kanga cloths are gifted at weddings, births, and festivals, and serve as wraps, baby slings, and living poetry.'
      },
      {
        id: 'tz_nyerere',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Julius Nyerere',
        localName: 'Mwalimu · Butiama',
        lat: -1.78,
        lon: 33.97,
        interaction: 'glow',
        story: 'Affectionately called Mwalimu (“Teacher”), Tanzania’s founding president united over 120 ethnic communities peacefully around a shared national language, Kiswahili.',
        funFact: 'A scholar as well as a statesman, Nyerere translated Shakespeare’s Julius Caesar and The Merchant of Venice into Kiswahili.'
      },
      {
        id: 'tz_bi_kidude',
        category: 'figure',
        art: 'musician_figure',
        title: 'Bi Kidude',
        localName: 'Queen of Taarab · Zanzibar',
        lat: -6.14,
        lon: 39.22,
        interaction: 'glow',
        story: 'Singing barefoot with unmistakable warmth for more than eight decades, Fatuma binti Baraka—beloved as Bi Kidude—carried Zanzibar’s Taarab music to stages worldwide.',
        funFact: 'She received the prestigious WOMEX Lifetime Achievement Award in 2005 for preserving East African musical heritage.'
      },
      {
        id: 'tz_tazara_rail',
        category: 'transport',
        art: 'steam_train',
        title: 'TAZARA Uhuru Railway',
        pillTitle: 'TAZARA Railway',
        localName: 'Dar es Salaam – Mbeya',
        lat: -8.90,
        lon: 33.45,
        interaction: 'zoom',
        story: 'Winding from the Indian Ocean harbor through Nyerere National Park and across southern highland tunnels, the Uhuru Railway links Tanzania with Zambia.',
        funFact: 'Spanning 1,860 kilometers with 22 tunnels and over 300 bridges, it remains one of Africa’s most scenic overland train journeys.'
      }
    ]
  },

  // =========================================================================
  // 5. SOUTH AFRICA (ZA)
  // =========================================================================
  ZA: {
    iso2: 'ZA',
    tagline: 'Two Oceans & Rainbow Cliffs',
    subtitle: 'Cloud-draped Table Mountain, wild fynbos capes, golden bushveld, and vibrant music.',
    palette: {
      land: '#DFCA8A',
      landShade: '#B6A266',
      sea: '#B8D9E0',
      seaDeep: '#94BFD0',
      accent: '#C95A42',
      secondary: '#4B8E82',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'mediterranean_sun',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: -31.5, lon: 15, x: 0.14, y: 0.66, kind: 'sea', rotate: 46 },
      { text: 'Indian Ocean', lat: -33, lon: 31.5, x: 0.80, y: 0.76, kind: 'sea', rotate: -34 },
      { text: 'Drakensberg Range', lat: -29.3, lon: 29.5, x: 0.68, y: 0.50, kind: 'range', rotate: -48 },
      { text: 'Great Karoo', lat: -32.2, lon: 22.5, x: 0.38, y: 0.70, kind: 'region', rotate: -6 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -28.76, lon: 28.90, scale: 1.2 },
      { kind: 'mountain_chain', lat: -33.70, lon: 19.30, scale: 0.95 },
      { kind: 'sand_dunes', lat: -26.80, lon: 20.60, scale: 0.9 },
      { kind: 'forest_cluster', lat: -33.95, lon: 23.05, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'The Blue Train Pretoria–Cape Town',
        points: [[0.64, 0.30], [0.46, 0.58], [0.22, 0.82]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Cape of Good Hope Coastal Loop',
        points: [[0.20, 0.84], [0.34, 0.88], [0.54, 0.80]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['acacia_tree', 'pine_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb156
    },
    vignettes: [
      {
        id: 'za_table_mountain',
        category: 'landmark',
        art: 'table_mountain',
        title: 'Table Mountain',
        localName: 'Hoerikwaggo · Cape Town',
        lat: -33.96,
        lon: 18.41,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'A dramatic flat-topped sandstone plateau rises more than a kilometer directly above Cape Town’s harbors, often draped in a cascading white cloud “tablecloth.”',
        funFact: 'Table Mountain’s sandstone is roughly 450 million years old—six times older than the Himalayas.',
        photoHint: 'hero'
      },
      {
        id: 'za_robben_island',
        category: 'landmark',
        art: 'coastal_lighthouse',
        title: 'Robben Island',
        localName: 'Table Bay · UNESCO Site',
        lat: -33.81,
        lon: 18.37,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'Across Table Bay from Cape Town, Robben Island’s historic prison stands today as a living monument to resilience, reconciliation, and the triumph of democracy.',
        funFact: 'Former political prisoners guide visitors through the island, turning a place of confinement into a global classroom of human rights.'
      },
      {
        id: 'za_drakensberg',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'uKhahlamba-Drakensberg',
        pillTitle: 'Drakensberg Peaks',
        localName: 'Barrier of Spears',
        lat: -28.76,
        lon: 28.90,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Towering basalt amphitheatres send Tugela Falls plunging nearly a kilometer down mist-wreathed cliffs sheltering thousands of ancient San rock paintings.',
        funFact: 'The uKhahlamba-Drakensberg Park holds the richest concentration of rock art south of the Sahara, with over 35,000 individual images.'
      },
      {
        id: 'za_penguins',
        category: 'wildlife',
        art: 'penguin',
        title: 'Boulders Beach Penguins',
        pillTitle: 'Boulders Penguins',
        localName: 'Simon’s Town · Cape Peninsula',
        lat: -34.20,
        lon: 18.45,
        interaction: 'hop',
        story: 'Between sunlit granite boulders along False Bay, colonies of endangered African penguins waddle ashore from cold Atlantic currents to nest in sandy burrows.',
        funFact: 'African penguins are native to southern Africa’s coast and are nicknamed “jackass penguins” for their cheerful donkey-like bray.',
        photoHint: 'wildlife'
      },
      {
        id: 'za_kruger_elephants',
        category: 'wildlife',
        art: 'elephant',
        title: 'Kruger Savanna Elephants',
        pillTitle: 'Kruger Elephants',
        localName: 'Kruger National Park',
        lat: -23.99,
        lon: 31.55,
        interaction: 'hop',
        story: 'Stretching across nearly two million hectares of Lowveld bush, Kruger protects thriving elephant herds, white rhinos, leopards, and over 500 bird species.',
        funFact: 'Kruger is roughly the size of Wales and connects with neighboring parks in Mozambique and Zimbabwe to form a transfrontier sanctuary.'
      },
      {
        id: 'za_cape_fynbos',
        category: 'flora',
        art: 'protea_flower',
        title: 'Cape Fynbos & King Protea',
        pillTitle: 'Fynbos & Protea',
        localName: 'Kirstenbosch · Cape Floral Region',
        lat: -33.99,
        lon: 18.43,
        interaction: 'petals',
        story: 'South Africa’s Cape Floral Kingdom bursts with sculptural king proteas, fragrant pincushions, and wild heaths adapted to winter rains and coastal winds.',
        funFact: 'Though the smallest of Earth’s six floral kingdoms, the Cape Floral Region packs over 9,000 plant species—nearly 70% found nowhere else.'
      },
      {
        id: 'za_bobotie',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Cape Malay Bobotie',
        localName: 'Bo-Kaap · Cape Town',
        lat: -33.92,
        lon: 18.42,
        interaction: 'steam',
        story: 'Born in the pastel-painted kitchens of Bo-Kaap, bobotie bakes warmly spiced minced meat with dried apricots, bay leaves, and a golden savory custard crown.',
        funFact: 'It is traditionally served with turmeric-tinted yellow rice studded with raisins and sweet peach chutney.',
        photoHint: 'cuisine'
      },
      {
        id: 'za_rooibos',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Cederberg Rooibos Tea',
        pillTitle: 'Rooibos Tea',
        localName: 'Cederberg Mountains',
        lat: -32.35,
        lon: 19.05,
        interaction: 'steam',
        story: 'Harvested from needle-like leaves of an endemic mountain shrub, naturally caffeine-free rooibos brews into a sweet, honey-amber infusion.',
        funFact: 'The rooibos plant grows naturally only in South Africa’s Cederberg region, where Indigenous Khoi and San people brewed it for centuries.'
      },
      {
        id: 'za_uhadi_marimba',
        category: 'music',
        art: 'marimba_xylophone',
        title: 'Xhosa Uhadi & Marimba',
        pillTitle: 'Uhadi & Marimba',
        localName: 'Eastern Cape Musical Heritage',
        lat: -32.98,
        lon: 27.87,
        interaction: 'music',
        story: 'From the harmonic overtones of the gourd-resonated Xhosa uhadi bow to joyful wooden marimba choirs, South African music pulses with layered vocal harmony.',
        funFact: 'Isicathamiya a cappella choirs, popularized globally by Ladysmith Black Mambazo, pair velvety harmonies with tiptoe dance steps.'
      },
      {
        id: 'za_ndebele_murals',
        category: 'festival',
        art: 'zellige_mosaic',
        title: 'Ndebele Geometric Murals',
        pillTitle: 'Ndebele Murals',
        localName: 'Mpumalanga Painted Homes',
        lat: -25.47,
        lon: 28.78,
        interaction: 'confetti',
        story: 'Ndebele women artists paint courtyard walls in bold, symmetrical chevrons, diamonds, and vibrant color blocks using freehand brushwork passed from mother to daughter.',
        funFact: 'Master artist Esther Mahlangu brought traditional Ndebele geometry to international museums—and even painted a full-sized art car.'
      },
      {
        id: 'za_mandela',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Nelson Mandela',
        localName: 'Madiba · Qunu',
        lat: -31.80,
        lon: 28.91,
        interaction: 'glow',
        story: 'Born in the rolling hills of the Eastern Cape, Nelson Mandela endured 27 years of imprisonment before leading South Africa’s peaceful transition to multiracial democracy.',
        funFact: 'His clan name, Madiba, is used across South Africa as a mark of deep affection and respect.'
      },
      {
        id: 'za_blue_train',
        category: 'transport',
        art: 'alpine_train',
        title: 'The Blue Train',
        localName: 'Pretoria – Karoo – Cape Town',
        lat: -25.75,
        lon: 28.19,
        interaction: 'zoom',
        story: 'Gliding 1,600 kilometers from Highveld cities across the vast starlit Karoo and through Cape Winelands valleys, the Blue Train turns overland travel into a rolling salon.',
        funFact: 'Its lineage dates to the 1923 Union Limited, which connected inland goldfields with ocean liners docking in Cape Town.'
      }
    ]
  },

  // =========================================================================
  // 6. ETHIOPIA (ET)
  // =========================================================================
  ET: {
    iso2: 'ET',
    tagline: 'Highland Sanctuaries & Wild Coffee',
    subtitle: 'Monolithic rock-hewn churches, cloud-skimming Simien cliffs, and the birthplace of Arabica coffee.',
    palette: {
      land: '#D2C894',
      landShade: '#9FB07A',
      sea: '#C6DCE0',
      seaDeep: '#A8C4CE',
      accent: '#C4523B',
      secondary: '#4E8F6B',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Ethiopian Highlands', lat: 10.5, lon: 38.5, x: 0.42, y: 0.44, kind: 'range', rotate: -24 },
      { text: 'Danakil Depression', lat: 13, lon: 41, x: 0.62, y: 0.22, kind: 'region', rotate: 18 },
      { text: 'Blue Nile (Abay)', lat: 10.8, lon: 37, x: 0.30, y: 0.42, kind: 'river', rotate: -18 },
      { text: 'Great Rift Valley', lat: 7.2, lon: 38.6, x: 0.48, y: 0.72, kind: 'range', rotate: 38 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 13.24, lon: 38.37, scale: 1.2 },
      { kind: 'mountain_chain', lat: 6.90, lon: 39.80, scale: 1.05 },
      { kind: 'volcano', lat: 13.60, lon: 40.67, scale: 1.0 },
      { kind: 'forest_cluster', lat: 7.45, lon: 36.25, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Addis Ababa–Dire Dawa Line',
        points: [[0.44, 0.56], [0.58, 0.50], [0.70, 0.44]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.3,
      propTypes: ['snow_peak', 'pine_tree', 'acacia_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb84d
    },
    vignettes: [
      {
        id: 'et_lalibela',
        category: 'landmark',
        art: 'stone_chapel',
        title: 'Rock-Hewn Lalibela',
        localName: 'Bete Giyorgis · Amhara',
        lat: 12.03,
        lon: 39.04,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'In the late 12th and early 13th centuries, master stonecutters chiselled eleven interconnected churches downward out of living volcanic tuff, crowned by cross-shaped Bete Giyorgis.',
        funFact: 'Each church was carved from a single unbroken block of red basaltic rock—roof, windows, columns, and courtyards alike.',
        photoHint: 'hero'
      },
      {
        id: 'et_simien',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Simien Mountains',
        localName: 'Ras Dashen · 4,550 m',
        lat: 13.24,
        lon: 38.37,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Jagged basalt pinnacles and sheer 1,500-meter escarpments earn the Simien plateau the poetic name “the Chessboard of the Gods.”',
        funFact: 'The highlands shelter the rare Ethiopian wolf and Walia ibex, found nowhere else on the planet.'
      },
      {
        id: 'et_erta_ale',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Erta Ale & Danakil',
        localName: 'Afar Rift · “Smoking Mountain”',
        lat: 13.60,
        lon: 40.67,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Where three tectonic plates slowly pull apart in the Afar Depression, Erta Ale cradles one of Earth’s few long-lived bubbling basalt lava lakes.',
        funFact: 'Nearby Dallol’s mineral hot springs paint the desert floor in natural sulfur-yellow and emerald salt terraces.'
      },
      {
        id: 'et_gelada',
        category: 'wildlife',
        art: 'forest_monkey',
        title: 'Gelada Highland Monkey',
        pillTitle: 'Gelada Monkey',
        localName: 'Simien Escarpments',
        lat: 13.25,
        lon: 38.07,
        interaction: 'hop',
        story: 'Found solely on Ethiopia’s high grassy plateaus, shaggy-maned geladas graze in lively troops of hundreds by day and sleep on sheer cliff ledges at night.',
        funFact: 'Geladas are the world’s only grass-eating primates and communicate with a remarkably complex vocal repertoire.',
        photoHint: 'wildlife'
      },
      {
        id: 'et_blue_nile_falls',
        category: 'flora',
        art: 'waterfall_cliff',
        title: 'Blue Nile Falls (Tis Abay)',
        pillTitle: 'Blue Nile Falls',
        localName: '“Great Smoke” · Lake Tana',
        lat: 11.49,
        lon: 37.59,
        interaction: 'petals',
        story: 'Just downstream of Lake Tana, the Blue Nile thunders over a 42-meter basalt ledge, raising rainbows and mist across lush highland riverbanks.',
        funFact: 'The Blue Nile supplies more than eighty percent of the seasonal floodwaters that nourish the main Nile River.'
      },
      {
        id: 'et_injera',
        category: 'cuisine',
        art: 'injera_platter',
        title: 'Injera & Berbere Wat',
        pillTitle: 'Injera & Wat',
        localName: 'Addis Ababa Communal Table',
        lat: 9.03,
        lon: 38.74,
        interaction: 'steam',
        story: 'Spongy, tangy flatbread fermented from ancient teff grain serves as both plate and utensil for scooping vibrant spiced lentil misir wat and rich berbere stews.',
        funFact: 'Offering a folded bite directly to a friend—called gursha—is Ethiopia’s warmest gesture of friendship and respect.',
        photoHint: 'cuisine'
      },
      {
        id: 'et_coffee_ceremony',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Buna Coffee Ceremony',
        pillTitle: 'Coffee Ceremony',
        localName: 'Kaffa Forest Birthplace',
        lat: 7.67,
        lon: 36.83,
        interaction: 'steam',
        story: 'Green coffee beans are washed, roasted over glowing charcoal beside frankincense smoke, and brewed in a clay jebena pot for three unhurried rounds: Abol, Tona, and Baraka.',
        funFact: 'Wild Coffea arabica originated in Ethiopia’s misty southwestern forests, giving the world its favorite morning ritual.'
      },
      {
        id: 'et_krar',
        category: 'music',
        art: 'lyre_harp',
        title: 'Six-String Krar Lyre',
        pillTitle: 'Krar Lyre',
        localName: 'Gondar & Azmari Song',
        lat: 12.60,
        lon: 37.47,
        interaction: 'music',
        story: 'Strummed in Ethiopia’s distinctive five-note qenet scales, the bowl-shaped krar accompanies witty azmari minstrels who improvise verses on the spot.',
        funFact: 'Ethiopia’s four classical pentatonic modes—Tizita, Bati, Ambassel, and Anchihoye—shape everything from ancient hymns to Ethio-jazz.'
      },
      {
        id: 'et_timkat',
        category: 'festival',
        art: 'woven_rug',
        title: 'Timkat & Shamma Weaving',
        pillTitle: 'Timkat & Shamma',
        localName: 'Gondar Epiphany Celebration',
        lat: 12.61,
        lon: 37.47,
        interaction: 'confetti',
        story: 'Every January, towns fill with handwoven white cotton shamma robes trimmed in colorful tibeb borders, embroidered velvet umbrellas, and resonant kebero drums.',
        funFact: 'Ethiopia keeps its own ancient Ge’ez calendar of thirteen months—twelve 30-day months plus a sunlit five- or six-day month called Pagume.'
      },
      {
        id: 'et_queen_makeda',
        category: 'figure',
        art: 'poet_writer',
        title: 'Queen Makeda of Sheba',
        pillTitle: 'Queen of Sheba',
        localName: 'Ancient Kingdom of Aksum',
        lat: 14.13,
        lon: 38.72,
        interaction: 'glow',
        story: 'Celebrated in Ethiopia’s 14th-century epic Kebra Nagast, Queen Makeda symbolizes the ancient crossroads of wisdom, trade, and diplomacy rooted in Aksum.',
        funFact: 'Ancient Aksum minted its own gold coins and raised towering carved granite obelisks that still stand today.'
      },
      {
        id: 'et_abebe_bikila',
        category: 'figure',
        art: 'runner_athlete',
        title: 'Abebe Bikila',
        localName: 'Highland Marathon Legend',
        lat: 9.68,
        lon: 39.53,
        interaction: 'glow',
        story: 'Running barefoot across Rome’s cobblestones in 1960, Ethiopian runner Abebe Bikila won Olympic marathon gold in world-record time—then defended his title four years later in Tokyo.',
        funFact: 'He was the first East African Olympic gold medalist and inspired generations of legendary Ethiopian distance runners.'
      },
      {
        id: 'et_railway',
        category: 'transport',
        art: 'alpine_train',
        title: 'Addis–Djibouti Railway',
        pillTitle: 'Addis Railway',
        localName: 'Dire Dawa Mountain Corridor',
        lat: 9.60,
        lon: 41.86,
        interaction: 'zoom',
        story: 'Descending over two kilometers from highland Addis Ababa across the Rift Valley and Afar plains, this electrified railway links Ethiopia’s plateau to the Red Sea.',
        funFact: 'Historic Dire Dawa grew around the original 1902 railway depot and still preserves its bougainvillea-lined station quarter.'
      }
    ]
  },

  // =========================================================================
  // 7. NIGERIA (NG)
  // =========================================================================
  NG: {
    iso2: 'NG',
    tagline: 'Talking Drums & Literary Giants',
    subtitle: 'Sacred rainforest groves, monumental granite domes, smoky jollof feasts, and Afrobeats energy.',
    palette: {
      land: '#C4D492',
      landShade: '#8DA96A',
      sea: '#BBDCD9',
      seaDeep: '#96C4C2',
      accent: '#C95B3C',
      secondary: '#4B8E66',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Gulf of Guinea', lat: 3.5, lon: 5.5, x: 0.34, y: 0.90, kind: 'sea', rotate: 0 },
      { text: 'Niger River', lat: 8.5, lon: 6.2, x: 0.36, y: 0.56, kind: 'river', rotate: 38 },
      { text: 'Benue River', lat: 8.2, lon: 9.8, x: 0.68, y: 0.58, kind: 'river', rotate: -26 },
      { text: 'Jos Plateau', lat: 9.8, lon: 8.9, x: 0.56, y: 0.42, kind: 'range', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 9.80, lon: 8.90, scale: 1.05 },
      { kind: 'mountain_chain', lat: 10.74, lon: 13.57, scale: 0.95 },
      { kind: 'forest_cluster', lat: 6.10, lon: 8.70, scale: 1.1 },
      { kind: 'forest_cluster', lat: 7.40, lon: 4.60, scale: 0.95 },
      { kind: 'sand_dunes', lat: 12.80, lon: 10.80, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Lagos–Ibadan–Abuja Corridor',
        points: [[0.24, 0.78], [0.32, 0.68], [0.50, 0.54]],
        speed: 0.09,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Lagos Lagoon & Niger Delta',
        points: [[0.22, 0.80], [0.36, 0.86], [0.50, 0.88]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['palm_tree', 'baobab_tree', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffa648
    },
    vignettes: [
      {
        id: 'ng_osun_osogbo',
        category: 'landmark',
        art: 'rainforest_canopy',
        title: 'Osun-Osogbo Sacred Grove',
        pillTitle: 'Osun Sacred Grove',
        localName: 'Osun State · UNESCO Forest',
        lat: 7.76,
        lon: 4.55,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Along the winding Osun River stands one of the last intact primary high forests of southern Nigeria, alive with sculpted shrines dedicated to the river goddess Osun.',
        funFact: 'Each August, the Osun-Osogbo Festival draws thousands of celebrants in white robes for drumming, poetry, and river blessings.',
        photoHint: 'hero'
      },
      {
        id: 'ng_zuma_rock',
        category: 'landmark',
        art: 'table_mountain',
        title: 'Zuma Rock Monolith',
        localName: 'Gateway to Abuja',
        lat: 9.13,
        lon: 7.23,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Towering 300 meters straight above the surrounding plains just north of Abuja, this massive dark-granite inselberg has served as a landmark for travelers for centuries.',
        funFact: 'Zuma Rock’s unmistakable silhouette is engraved on Nigeria’s 100-naira banknote.'
      },
      {
        id: 'ng_lagos_skyline',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'Lagos Lagoon & Islands',
        pillTitle: 'Lagos Lagoon',
        localName: 'Èkó · Victoria & Lagos Island',
        lat: 6.45,
        lon: 3.40,
        landmarkIndex: 5,
        interaction: 'sparkle',
        story: 'Bridges stitch together barrier islands and vibrant waterfronts in Africa’s creative powerhouse of Nollywood cinema, fashion, tech, and Afrobeats.',
        funFact: 'Lagos’s National Theatre and bustling contemporary art galleries anchor one of the continent’s largest creative economies.'
      },
      {
        id: 'ng_yankari_elephants',
        category: 'wildlife',
        art: 'elephant',
        title: 'Yankari Savanna Elephants',
        pillTitle: 'Yankari Elephants',
        localName: 'Bauchi · Wikki Warm Springs',
        lat: 9.75,
        lon: 10.51,
        interaction: 'hop',
        story: 'Wooded savanna valleys in northeastern Nigeria shelter West Africa’s largest surviving herd of bush elephants alongside crystal-clear geothermal springs.',
        funFact: 'Wikki Warm Springs stays a steady 31 °C year-round, bubbling out of a sandstone cliff into a natural forest pool.',
        photoHint: 'wildlife'
      },
      {
        id: 'ng_cross_river',
        category: 'flora',
        art: 'forest_reserve',
        title: 'Cross River Rainforest',
        pillTitle: 'Cross River Forest',
        localName: 'Obudu & Kwa Falls',
        lat: 5.96,
        lon: 8.71,
        interaction: 'petals',
        story: 'Ancient emerald canopies and cascading highland waterfalls along Nigeria’s eastern border form one of Africa’s most biodiverse rainforest hotspots.',
        funFact: 'Cross River shelters over 950 butterfly species and the rare Cross River gorilla.'
      },
      {
        id: 'ng_jollof',
        category: 'cuisine',
        art: 'jollof_pot',
        title: 'Smoky Party Jollof Rice',
        pillTitle: 'Party Jollof Rice',
        localName: 'Lagos & Nationwide Feast',
        lat: 6.52,
        lon: 3.38,
        interaction: 'steam',
        story: 'Long-grain rice simmers in a velvety reduction of roasted red peppers, tomatoes, thyme, bay leaf, and scotch bonnet until it catches a prized wood-fire aroma.',
        funFact: 'Good-natured “Jollof debates” across West Africa celebrate the region’s shared love for this iconic crimson rice dish.',
        photoHint: 'cuisine'
      },
      {
        id: 'ng_egusi',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Egusi Soup & Pounded Yam',
        pillTitle: 'Egusi & Yam',
        localName: 'Enugu & Southern Table',
        lat: 6.44,
        lon: 7.50,
        interaction: 'steam',
        story: 'Toasted melon seeds thicken a rich, leafy stew of bitterleaf or spinach and aromatic spices, served beside cloud-soft hand-pounded yam.',
        funFact: 'Nigeria is the world’s largest producer of yams, celebrated every autumn in joyful New Yam Festivals.'
      },
      {
        id: 'ng_dundun',
        category: 'music',
        art: 'djembe_drum',
        title: 'Dùndún Talking Drum',
        localName: 'Yoruba Tonal Percussion',
        lat: 7.38,
        lon: 3.95,
        interaction: 'music',
        story: 'Held beneath the arm and struck with a curved wooden beater, the hourglass dùndún shifts pitch as the drummer squeezes its leather cords, speaking proverbs in rhythm.',
        funFact: 'Because Yoruba is a tonal language, skilled talking drummers can greet guests by name and recite entire praise poems without a single spoken word.'
      },
      {
        id: 'ng_benin_bronze',
        category: 'festival',
        art: 'brass_sculpture',
        title: 'Benin Brass & Adire Cloth',
        pillTitle: 'Benin Brass',
        localName: 'Benin City · Igun Street',
        lat: 6.34,
        lon: 5.63,
        interaction: 'confetti',
        story: 'For over six centuries, royal guild casters on Benin City’s Igun Street have mastered lost-wax brass sculpture, while Abeokuta’s women dyers craft indigo adire textiles.',
        funFact: 'Igun Street’s bronze-casting guilds remain active family workshops today, passing techniques down across dozens of generations.'
      },
      {
        id: 'ng_wole_soyinka',
        category: 'figure',
        art: 'poet_writer',
        title: 'Wole Soyinka',
        localName: 'Nobel Laureate · Abeokuta',
        lat: 7.16,
        lon: 3.35,
        interaction: 'glow',
        story: 'Playwright, poet, and essayist Wole Soyinka wove Yoruba mythology, satire, and lyrical drama into modern world theater.',
        funFact: 'In 1986, Soyinka became the first African writer awarded the Nobel Prize in Literature.'
      },
      {
        id: 'ng_chinua_achebe',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Chinua Achebe',
        localName: 'Novelist · Ogidi, Anambra',
        lat: 6.15,
        lon: 6.87,
        interaction: 'glow',
        story: 'With his 1958 landmark novel Things Fall Apart, Chinua Achebe told Igbo village life with grace, proverbs, and human depth, reshaping global literature forever.',
        funFact: 'Translated into more than 55 languages, Things Fall Apart is among the most widely read novels in the world.'
      },
      {
        id: 'ng_lagos_keke',
        category: 'transport',
        art: 'tuk_tuk',
        title: 'Lagos Keke & Lagoon Ferries',
        pillTitle: 'Lagos Keke & Boat',
        localName: 'Everyday City Rhythm',
        lat: 6.46,
        lon: 3.39,
        interaction: 'zoom',
        story: 'Bright yellow three-wheeled kekes zip through neighborhood markets while commuter ferries skim across Lagos Lagoon past fishing canoes.',
        funFact: 'Lagos’s expanding blue-line rail and water-ferry network weave across one of the world’s fastest-growing coastal cities.'
      }
    ]
  },

  // =========================================================================
  // 8. GHANA (GH)
  // =========================================================================
  GH: {
    iso2: 'GH',
    tagline: 'Golden Kente & Rainforest Canopies',
    subtitle: 'Royal Ashanti looms, treetop rainforest walkways, historic coastal forts, and warm Akwaaba welcomes.',
    palette: {
      land: '#C9D692',
      landShade: '#92AC6A',
      sea: '#BADDD9',
      seaDeep: '#95C5C3',
      accent: '#D2633B',
      secondary: '#DFAB48',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Gulf of Guinea', lat: 4.2, lon: -1, x: 0.46, y: 0.92, kind: 'sea', rotate: 0 },
      { text: 'Lake Volta', lat: 7.4, lon: 0.05, x: 0.66, y: 0.56, kind: 'region', rotate: 58 },
      { text: 'Kwahu Plateau', lat: 6.65, lon: -0.75, x: 0.52, y: 0.64, kind: 'range', rotate: -14 },
      { text: 'Northern Savanna', lat: 9.8, lon: -1.2, x: 0.44, y: 0.20, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 5.55, lon: -1.65, scale: 1.1 },
      { kind: 'forest_cluster', lat: 6.60, lon: -2.10, scale: 0.95 },
      { kind: 'mountain_chain', lat: 7.12, lon: 0.59, scale: 0.95 },
      { kind: 'sand_dunes', lat: 10.20, lon: -1.10, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Cape Coast & Lake Volta Boats',
        points: [[0.34, 0.84], [0.54, 0.80], [0.68, 0.72]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Accra–Kumasi Heritage Corridor',
        points: [[0.56, 0.78], [0.46, 0.68], [0.38, 0.58]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['palm_tree', 'baobab_tree', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffb84d
    },
    vignettes: [
      {
        id: 'gh_kakum',
        category: 'landmark',
        art: 'forest_reserve',
        title: 'Kakum Canopy Walk',
        localName: 'Central Region Rainforest',
        lat: 5.35,
        lon: -1.38,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Seven suspended rope-and-plank bridges sway 40 meters above the forest floor, giving walkers eye-level views of emergent silk-cotton trees and hornbills.',
        funFact: 'Kakum’s canopy walkway was the first of its kind in Africa and helps fund community-led rainforest conservation.',
        photoHint: 'hero'
      },
      {
        id: 'gh_cape_coast',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Cape Coast & Elmina Castles',
        pillTitle: 'Cape Coast Castle',
        localName: 'UNESCO Coastal Heritage',
        lat: 5.10,
        lon: -1.24,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Whitewashed stone forts overlooking the Atlantic preserve solemn testimony to the transatlantic trade and welcome diaspora visitors home in remembrance and healing.',
        funFact: 'Built in 1482, Elmina Castle is the oldest surviving European-built stone structure in sub-Saharan Africa.'
      },
      {
        id: 'gh_larabanga',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Larabanga Historic Mosque',
        pillTitle: 'Larabanga Mosque',
        localName: 'Savannah Region',
        lat: 9.22,
        lon: -1.86,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Whitewashed mud-brick walls bristling with timber buttresses make Larabanga one of West Africa’s oldest Sudano-Sahelian mosques, cared for by local masons.',
        funFact: 'Local tradition dates the mosque’s founding to 1421 along ancient trans-Saharan scholarly and trade routes.'
      },
      {
        id: 'gh_mole_elephants',
        category: 'wildlife',
        art: 'elephant',
        title: 'Mole Park Elephants',
        localName: 'Mole National Park',
        lat: 9.26,
        lon: -1.85,
        interaction: 'hop',
        story: 'In northern Ghana’s Guinea savanna, gentle herds of West African elephants gather each dry afternoon at cool waterholes beside baobab ridges.',
        funFact: 'Mole is Ghana’s largest wildlife refuge, where guided walking safaris let explorers observe elephants from respectful distances.',
        photoHint: 'wildlife'
      },
      {
        id: 'gh_bobiri_butterflies',
        category: 'wildlife',
        art: 'monarch_butterfly',
        title: 'Bobiri Forest Butterflies',
        pillTitle: 'Bobiri Butterflies',
        localName: 'Ashanti Butterfly Sanctuary',
        lat: 6.69,
        lon: -1.34,
        interaction: 'hop',
        story: 'Sunbeams piercing the lush Ashanti canopy illuminate clouds of iridescent swallowtails and forest butterflies fluttering over damp trails.',
        funFact: 'Over 400 butterfly species have been recorded inside Bobiri Forest Reserve, alongside rare medicinal hardwood trees.'
      },
      {
        id: 'gh_jollof_kelewele',
        category: 'cuisine',
        art: 'jollof_pot',
        title: 'Ghanaian Jollof & Kelewele',
        pillTitle: 'Jollof & Kelewele',
        localName: 'Accra Night Markets',
        lat: 5.60,
        lon: -0.19,
        interaction: 'steam',
        story: 'Fragrant jasmine rice cooked in rich tomato-ginger stew pairs with kelewele—sweet ripe plantain cubes spiced with cloves, nutmeg, and ginger, fried crisp.',
        funFact: 'Kelewele vendors light up Accra’s evening streets with the unmistakable scent of warm spices and roasted peanuts.',
        photoHint: 'cuisine'
      },
      {
        id: 'gh_fufu',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Fufu & Groundnut Soup',
        pillTitle: 'Fufu & Soup',
        localName: 'Kumasi Ashanti Kitchen',
        lat: 6.69,
        lon: -1.62,
        interaction: 'steam',
        story: 'Boiled cassava and green plantain are rhythmically pounded in a carved wooden mortar until silky smooth, then served in velvety roasted-peanut soup.',
        funFact: 'Fufu is eaten by pinching a neat morsel with the right hand, dipping it in soup, and swallowing smoothly without chewing.'
      },
      {
        id: 'gh_atumpan',
        category: 'music',
        art: 'djembe_drum',
        title: 'Asante Atumpan & Seperewa',
        pillTitle: 'Atumpan Drums',
        localName: 'Kumasi Royal Court Sound',
        lat: 6.71,
        lon: -1.62,
        interaction: 'music',
        story: 'Paired barrel-shaped atumpan drums speak Akan proverbs in low and high tones, while the harp-lute seperewa and highlife guitars fill Ghana with buoyant grooves.',
        funFact: 'Highlife—born along Ghana’s coast in the early 20th century—helped inspire modern West African pop and Afrobeats.'
      },
      {
        id: 'gh_kente',
        category: 'festival',
        art: 'woven_rug',
        title: 'Bonwire Royal Kente',
        localName: 'Bonwire · Ashanti Region',
        lat: 6.79,
        lon: -1.47,
        interaction: 'confetti',
        story: 'Master weavers clack wooden foot-pedals on narrow strip looms to weave dazzling silk and cotton kente patterns, each bearing a poetic name and historical proverb.',
        funFact: 'In Akan color symbolism, gold signifies royalty and serenity, green signifies renewal, and blue represents harmony and love.'
      },
      {
        id: 'gh_yaa_asantewaa',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Yaa Asantewaa',
        localName: 'Queen Mother of Ejisu',
        lat: 6.72,
        lon: -1.46,
        interaction: 'glow',
        story: 'In 1900, Nana Yaa Asantewaa rallied the Ashanti Confederacy to defend the sacred Golden Stool, becoming an enduring emblem of courage across Africa.',
        funFact: 'Today, museums, schools, and songs in Ghana honor her leadership as a symbol of civic bravery and cultural pride.'
      },
      {
        id: 'gh_el_anatsui',
        category: 'figure',
        art: 'artist_painter',
        title: 'El Anatsui',
        localName: 'Sculptor · Anyako, Volta',
        lat: 5.83,
        lon: 0.99,
        interaction: 'glow',
        story: 'Born in Anyako in the Volta Region, sculptor El Anatsui transforms thousands of flattened metal bottle caps stitched with copper wire into rippling golden tapestries.',
        funFact: 'His monumental works drape museum walls worldwide, echoing the luminous fluidity of traditional Ghanaian kente cloth.'
      },
      {
        id: 'gh_pirogue',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Volta & Coastal Boats',
        pillTitle: 'Coastal Boats',
        localName: 'Akosombo & Elmina Harbor',
        lat: 6.30,
        lon: 0.06,
        interaction: 'zoom',
        story: 'Carved from single wawa tree trunks and painted in bold proverbs and flags, fishing boats crowd Ghana’s Atlantic harbors while ferries ply vast Lake Volta.',
        funFact: 'Lake Volta is one of the largest human-made lakes by surface area on Earth, stretching over 400 kilometers inland.'
      }
    ]
  },

  // =========================================================================
  // 9. SENEGAL (SN)
  // =========================================================================
  SN: {
    iso2: 'SN',
    tagline: 'Teranga Coast & Griot Harps',
    subtitle: 'Sunlit colonial islands, rose-pink salt lakes, sacred baobabs, and 21-string kora songs.',
    palette: {
      land: '#E6CB88',
      landShade: '#C89F59',
      sea: '#BBDDE0',
      seaDeep: '#96C5CE',
      accent: '#C95E3E',
      secondary: '#4C927A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'storks',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: 14.5, lon: -18.2, x: 0.14, y: 0.56, kind: 'sea', rotate: -18 },
      { text: 'Senegal River', lat: 16, lon: -14.2, x: 0.58, y: 0.18, kind: 'river', rotate: 12 },
      { text: 'Saloum Delta', lat: 13.85, lon: -16.2, x: 0.24, y: 0.68, kind: 'river', rotate: 0 },
      { text: 'Casamance Forests', lat: 12.65, lon: -15.8, x: 0.34, y: 0.88, kind: 'region', rotate: -4 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 15.60, lon: -15.90, scale: 1.0 },
      { kind: 'forest_cluster', lat: 12.65, lon: -16.10, scale: 1.05 },
      { kind: 'forest_cluster', lat: 13.05, lon: -12.90, scale: 0.9 },
      { kind: 'mountain_chain', lat: 12.55, lon: -12.20, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Dakar–Gorée–Saint-Louis Coast',
        points: [[0.20, 0.48], [0.22, 0.36], [0.28, 0.20]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Dakar–Thiès Regional Rail',
        points: [[0.21, 0.50], [0.30, 0.48], [0.42, 0.50]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['baobab_tree', 'palm_tree', 'sand_dune', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffad52
    },
    vignettes: [
      {
        id: 'sn_saint_louis',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Island of Saint-Louis',
        pillTitle: 'Saint-Louis Isle',
        localName: 'Ndar · Senegal River Mouth',
        lat: 16.03,
        lon: -16.50,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Linked to the mainland by the iron Faidherbe Bridge, pastel ochre balconies and wrought-iron verandas line this UNESCO island city famous for its international jazz festival.',
        funFact: 'Founded in 1659, Saint-Louis served as a historic crossroads of West African river trade, literature, and coastal music.',
        photoHint: 'hero'
      },
      {
        id: 'sn_goree',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Gorée Island',
        localName: 'Dakar Bay · UNESCO Site',
        lat: 14.67,
        lon: -17.40,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'A short ferry ride off Dakar, car-free Gorée Island pairs bougainvillea-draped lanes and artist studios with the poignant House of Slaves memorial.',
        funFact: 'Today Gorée stands as an international symbol of remembrance, peace, and dialogue between continents.'
      },
      {
        id: 'sn_lac_rose',
        category: 'landmark',
        art: 'salt_lake',
        title: 'Lake Retba (Lac Rose)',
        pillTitle: 'Lake Retba',
        localName: 'Cap-Vert Peninsula',
        lat: 14.84,
        lon: -17.24,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Separated from the Atlantic by narrow coastal dunes, this hypersaline lagoon blushes strawberry-pink under dry-season sun thanks to harmless Dunaliella algae.',
        funFact: 'Local salt harvesters wade into the buoyant waters in wooden boats, coating their skin in shea butter to gather glistening salt crystals.'
      },
      {
        id: 'sn_djoudj_birds',
        category: 'wildlife',
        art: 'pelican_seabird',
        title: 'Djoudj White Pelicans',
        pillTitle: 'White Pelicans',
        localName: 'Djoudj National Bird Sanctuary',
        lat: 16.41,
        lon: -16.25,
        interaction: 'hop',
        story: 'At the edge of the Sahara, the Senegal River’s wetlands welcome millions of migratory birds each winter—headed by vast snowy colonies of great white pelicans.',
        funFact: 'Djoudj is the third-largest bird sanctuary in the world, hosting over 350 species across its tranquil channels.',
        photoHint: 'wildlife'
      },
      {
        id: 'sn_fadiouth_baobab',
        category: 'flora',
        art: 'baobab_tree',
        title: 'Sacred Baobabs of Fadiouth',
        pillTitle: 'Sacred Baobabs',
        localName: 'Saloum Delta · Shell Island',
        lat: 14.15,
        lon: -16.82,
        interaction: 'petals',
        story: 'Senegal’s national emblem, the monumental baobab tree shades coastal villages and produces tangy vitamin-rich bouye fruit loved in chilled juices.',
        funFact: 'Nearby Fadiouth Island is built almost entirely from centuries of accumulated clam shells, linked to Joal by a long wooden footbridge.'
      },
      {
        id: 'sn_thieboudienne',
        category: 'cuisine',
        art: 'jollof_pot',
        title: 'Thieboudienne (Ceebu Jën)',
        pillTitle: 'Thieboudienne',
        localName: 'Saint-Louis National Dish',
        lat: 16.01,
        lon: -16.48,
        interaction: 'steam',
        story: 'Herb-stuffed Atlantic fish simmers with cassava, sweet potato, hibiscus-tart bisap, and broken rice in a savory tomato broth shared around one communal platter.',
        funFact: 'In 2021, UNESCO inscribed Ceebu Jën on the Intangible Cultural Heritage list—and culinary historians trace jollof rice to its Wolof roots.',
        photoHint: 'cuisine'
      },
      {
        id: 'sn_ataya',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Ataya Mint Tea Ritual',
        pillTitle: 'Ataya Mint Tea',
        localName: 'Dakar Teranga Hospitality',
        lat: 14.69,
        lon: -17.44,
        interaction: 'steam',
        story: 'Brewed over glowing charcoal in tiny enameled pots, Senegalese ataya is poured back and forth until crowned with thick foam across three sweet, unhurried rounds.',
        funFact: 'A beloved saying describes the three glasses: “The first is bitter as life, the second strong as love, the third sweet as friendship.”'
      },
      {
        id: 'sn_kora',
        category: 'music',
        art: 'kora_harp',
        title: 'Casamance 21-String Kora',
        pillTitle: '21-String Kora',
        localName: 'Ziguinchor Griot Heritage',
        lat: 12.56,
        lon: -16.27,
        interaction: 'music',
        story: 'Crafted from a halved giant calabash and rosewood neck, the 21-string kora cascades like a harp and lute combined in the hands of hereditary jeli (griot) storytellers.',
        funFact: 'Griots serve as living libraries, preserving centuries of West African genealogies, treaties, and proverbs in song.'
      },
      {
        id: 'sn_dakart',
        category: 'festival',
        art: 'heritage_craft',
        title: 'Dak’Art & Sabar Pageantry',
        pillTitle: 'Dak’Art & Sabar',
        localName: 'Dakar Biennale & Simb Dance',
        lat: 14.72,
        lon: -17.47,
        interaction: 'confetti',
        story: 'Every two years, Dakar transforms into Africa’s premier contemporary art biennale while neighborhood plazas erupt in dazzling sabar drum circles and theatrical Simb lion dances.',
        funFact: 'Senegal’s guiding spirit, Teranga, translates roughly as “gracious hospitality” and shapes everything from art salons to family meals.'
      },
      {
        id: 'sn_senghor',
        category: 'figure',
        art: 'poet_writer',
        title: 'Léopold Sédar Senghor',
        pillTitle: 'L. S. Senghor',
        localName: 'Poet-President · Joal',
        lat: 14.16,
        lon: -16.84,
        interaction: 'glow',
        story: 'Born in coastal Joal, poet and philosopher Léopold Sédar Senghor co-founded the Négritude literary movement and served as Senegal’s first president for twenty years.',
        funFact: 'In 1983, he became the first African elected to the prestigious Académie française.'
      },
      {
        id: 'sn_youssou_ndour',
        category: 'figure',
        art: 'musician_figure',
        title: 'Youssou N’Dour',
        localName: 'Master of Mbalax · Dakar',
        lat: 14.70,
        lon: -17.45,
        interaction: 'glow',
        story: 'Fusing electrifying Wolof sabar percussion and tama talking drums with soaring tenor vocals, Youssou N’Dour carried Senegal’s mbalax sound to concert halls worldwide.',
        funFact: 'He won a Grammy Award for his album Egypt and co-founded Dakar’s vibrant Thiossane music club.'
      },
      {
        id: 'sn_pirogue',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Painted Wooden Pirogues',
        pillTitle: 'Painted Pirogues',
        localName: 'Kayar & Soumbédioune',
        lat: 14.92,
        lon: -17.12,
        interaction: 'zoom',
        story: 'Hundreds of slender wooden pirogues painted in geometric stripes and protective proverbs launch through Atlantic surf each dawn to return with silvery sea bream and snapper.',
        funFact: 'Master shipwrights decorate every pirogue’s prow with unique colors and family mottoes visible from far out at sea.'
      }
    ]
  },

  // =========================================================================
  // 10. MADAGASCAR (MG)
  // =========================================================================
  MG: {
    iso2: 'MG',
    tagline: 'Baobab Avenues & Lemur Isles',
    subtitle: 'Ancient upside-down giants, limestone stone forests, vanilla coasts, and endemic island wildlife.',
    palette: {
      land: '#B9CF8E',
      landShade: '#80A466',
      sea: '#B6DFDC',
      seaDeep: '#8EC6C6',
      accent: '#CE6242',
      secondary: '#4B9488',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'coral_breeze',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Indian Ocean', lat: -19.5, lon: 51.2, x: 0.84, y: 0.56, kind: 'sea', rotate: -70 },
      { text: 'Mozambique Channel', lat: -18.5, lon: 42.5, x: 0.16, y: 0.44, kind: 'sea', rotate: -72 },
      { text: 'Central Highlands', lat: -19.5, lon: 47, x: 0.52, y: 0.52, kind: 'range', rotate: -74 },
      { text: 'Spiny Forest', lat: -24.5, lon: 45.2, x: 0.36, y: 0.86, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: -19.35, lon: 47.45, scale: 1.15 },
      { kind: 'mountain_chain', lat: -14.20, lon: 48.95, scale: 1.0 },
      { kind: 'forest_cluster', lat: -18.93, lon: 48.42, scale: 1.1 },
      { kind: 'forest_cluster', lat: -15.40, lon: 49.95, scale: 0.95 },
      { kind: 'sand_dunes', lat: -24.80, lon: 44.30, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Vezo Mozambique Channel Sails',
        points: [[0.24, 0.78], [0.26, 0.62], [0.30, 0.48]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Fianarantsoa–Manakara Jungle Rail',
        points: [[0.50, 0.64], [0.56, 0.66], [0.62, 0.68]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['baobab_tree', 'palm_tree', 'pine_tree', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffaa52
    },
    vignettes: [
      {
        id: 'mg_baobabs',
        category: 'landmark',
        art: 'baobab_tree',
        title: 'Avenue of the Baobabs',
        pillTitle: 'Baobab Avenue',
        localName: 'Renala · Morondava',
        lat: -20.25,
        lon: 44.42,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Towering 30-meter Grandidier’s baobabs—called renala, “mother of the forest”—frame a dusty crimson road glowing copper-gold at sunset.',
        funFact: 'Six of the world’s eight baobab species are strictly endemic to Madagascar, and many Avenue giants are over 800 years old.',
        photoHint: 'hero'
      },
      {
        id: 'mg_tsingy',
        category: 'landmark',
        art: 'tsingy_karst',
        title: 'Tsingy de Bemaraha',
        localName: 'Limestone Needle Forest',
        lat: -18.67,
        lon: 44.77,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Millions of years of tropical rain sculpted an ancient seabed into a labyrinth of razor-sharp karst spires, hidden canyons, and suspended footbridges.',
        funFact: 'In Malagasy, tsingy means “where one cannot walk barefoot”—yet agile sifaka lemurs leap effortlessly from pinnacle to pinnacle.'
      },
      {
        id: 'mg_ambohimanga',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Royal Hill of Ambohimanga',
        pillTitle: 'Ambohimanga Hill',
        localName: 'Rova · Antananarivo Highlands',
        lat: -18.76,
        lon: 47.56,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Crowned with sacred forest and timber royal pavilions, this hilltop citadel served as the spiritual birthplace of the Merina kingdom.',
        funFact: 'Its stone gateway was sealed each evening by rolling a massive four-meter-wide carved stone disc across the entrance.'
      },
      {
        id: 'mg_ring_tailed_lemur',
        category: 'wildlife',
        art: 'lemur',
        title: 'Ring-Tailed Lemur',
        localName: 'Maky · Isalo & Berenty',
        lat: -22.55,
        lon: 45.35,
        interaction: 'hop',
        story: 'Waving bold black-and-white striped tails like flags through spiny forests and canyons, ring-tailed lemurs sit upright each morning to warm their bellies in the sun.',
        funFact: 'Over 100 species of lemurs live in the wild exclusively on Madagascar—more than 90% of the island’s wildlife is found nowhere else on Earth.',
        photoHint: 'wildlife'
      },
      {
        id: 'mg_nosy_be_reef',
        category: 'flora',
        art: 'coral_reef',
        title: 'Nosy Be Coral Lagoons',
        pillTitle: 'Nosy Be Reefs',
        localName: '“Big Island” · Northwest Coast',
        lat: -13.41,
        lon: 48.32,
        interaction: 'petals',
        story: 'Warm turquoise reefs off Madagascar’s perfumed ylang-ylang island shelter sea turtles, whale sharks, and kaleidoscopic coral gardens.',
        funFact: 'Nosy Be is nicknamed the “Perfume Island” for its fragrant ylang-ylang blossoms distilled into fine essential oils.'
      },
      {
        id: 'mg_rice_terraces',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Betsileo Rice Terraces',
        pillTitle: 'Rice Terraces',
        localName: 'Fianarantsoa Highlands',
        lat: -21.45,
        lon: 47.09,
        interaction: 'petals',
        story: 'Sculpted amphitheatres of emerald rice paddies cascade down highland valleys, reflecting centuries of Austronesian and East African agricultural heritage.',
        funFact: 'Madagascar’s early settlers sailed across the Indian Ocean from Borneo more than 1,200 years ago, bringing rice cultivation and outrigger boats.'
      },
      {
        id: 'mg_romazava',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Romazava & Red Rice',
        localName: 'Antananarivo Family Table',
        lat: -18.91,
        lon: 47.52,
        interaction: 'steam',
        story: 'Madagascar’s national dish simmers tender beef and tomatoes with brèdes mafana greens—whose edible buds add a playful, citrusy tingle—served over nutty red highland rice.',
        funFact: 'Meals often finish with ranovola, a soothing golden tea brewed by simmering water in the lightly toasted rice crust left in the pot.',
        photoHint: 'cuisine'
      },
      {
        id: 'mg_vanilla',
        category: 'cuisine',
        art: 'fruit_orchard',
        title: 'Sava Bourbon Vanilla',
        pillTitle: 'Bourbon Vanilla',
        localName: 'Sambava · Vanilla Coast',
        lat: -14.27,
        lon: 50.17,
        interaction: 'steam',
        story: 'In lush northeastern valleys, skilled growers hand-pollinate every delicate vanilla orchid blossom at dawn, then sun-cure the pods into fragrant dark ribbons.',
        funFact: 'Madagascar produces roughly 80% of the world’s natural Bourbon vanilla, prized by pastry chefs on every continent.'
      },
      {
        id: 'mg_valiha',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Bamboo Valiha Zither',
        pillTitle: 'Valiha Zither',
        localName: 'National Instrument',
        lat: -18.92,
        lon: 47.54,
        interaction: 'music',
        story: 'Strung all the way around a hollow bamboo cylinder, the valiha shimmers with harp-like arpeggios that accompany highland ballads and joyful hira gasy theater.',
        funFact: 'Traditional makers once lifted strings directly from the outer fibers of the bamboo itself before steel strings arrived.'
      },
      {
        id: 'mg_lamba',
        category: 'festival',
        art: 'woven_rug',
        title: 'Lamba Handwoven Silk',
        pillTitle: 'Lamba Silk',
        localName: 'Ambositra Artisan Looms',
        lat: -20.53,
        lon: 47.24,
        interaction: 'confetti',
        story: 'Draped gracefully over the shoulders for celebrations and blessings, Malagasy lamba shawls are woven from wild landibe silk and dyed with natural roots and bark.',
        funFact: 'The Zafimaniry woodcarvers near Ambositra also preserve UNESCO-listed geometric timber joinery crafted without a single nail.'
      },
      {
        id: 'mg_rabearivelo',
        category: 'figure',
        art: 'poet_writer',
        title: 'Jean-Joseph Rabearivelo',
        pillTitle: 'J.-J. Rabearivelo',
        localName: 'Antananarivo · Pioneer Poet',
        lat: -18.90,
        lon: 47.51,
        interaction: 'glow',
        story: 'Writing luminous bilingual verses in both Malagasy and French, Jean-Joseph Rabearivelo wove traditional hain-teny proverbs into modern African poetry.',
        funFact: 'Widely honored as Africa’s first modern poet, his works celebrated the red hills, moonlight, and musical cadence of his homeland.'
      },
      {
        id: 'mg_lakana',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Vezo Outrigger Lakana',
        pillTitle: 'Lakana Outrigger',
        localName: 'Toliara & Southwest Coast',
        lat: -23.35,
        lon: 43.67,
        interaction: 'zoom',
        story: 'Carved from light farafatse wood and rigged with square patchwork sails, single-outrigger lakana canoes skim effortlessly across coral lagoons.',
        funFact: 'The Vezo people of southwestern Madagascar call themselves “people who struggle with the sea,” navigating reefs by wave patterns and stars.'
      }
    ]
  },

  // =========================================================================
  // 11. NAMIBIA (NA)
  // =========================================================================
  NA: {
    iso2: 'NA',
    tagline: 'Apricot Dunes & Starlit Canyons',
    subtitle: 'Towering Namib sand seas, fog-kissed Atlantic shores, ancient rock art, and desert wildlife.',
    palette: {
      land: '#EBBF82',
      landShade: '#D18F54',
      sea: '#BAD7DF',
      seaDeep: '#95BACB',
      accent: '#C95A3A',
      secondary: '#4B8B8C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'eagles',
      skyMood: 'golden_amber',
      clouds: 2
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: -23, lon: 12, x: 0.16, y: 0.62, kind: 'sea', rotate: 64 },
      { text: 'Namib Sand Sea', lat: -24.5, lon: 15.5, x: 0.30, y: 0.60, kind: 'region', rotate: 62 },
      { text: 'Etosha Pan', lat: -18.9, lon: 16.3, x: 0.44, y: 0.24, kind: 'region', rotate: 0 },
      { text: 'Kalahari Basin', lat: -23.5, lon: 19, x: 0.68, y: 0.56, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: -24.73, lon: 15.29, scale: 1.25 },
      { kind: 'sand_dunes', lat: -19.45, lon: 12.80, scale: 1.05 },
      { kind: 'mountain_chain', lat: -21.82, lon: 15.19, scale: 1.0 },
      { kind: 'mountain_chain', lat: -27.58, lon: 17.60, scale: 1.05 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Desert Express Windhoek–Swakopmund',
        points: [[0.50, 0.50], [0.40, 0.50], [0.30, 0.50]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Walvis Bay Atlantic Lagoon',
        points: [[0.24, 0.48], [0.26, 0.54], [0.28, 0.60]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['sand_dune', 'acacia_tree', 'cactus', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffaa4c
    },
    vignettes: [
      {
        id: 'na_sossusvlei',
        category: 'landmark',
        art: 'sand_dunes_art',
        title: 'Sossusvlei & Deadvlei',
        pillTitle: 'Sossusvlei Dunes',
        localName: 'Namib-Naukluft Park',
        lat: -24.73,
        lon: 15.29,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Iron-rich star dunes towering over 300 meters cradle Deadvlei’s bone-white clay pan, where sun-darkened camel-thorn trees have stood sculptural for centuries.',
        funFact: 'The Namib is Earth’s oldest desert—arid for over 55 million years—and its iron oxide grains glow deeper red with age.',
        photoHint: 'hero'
      },
      {
        id: 'na_fish_river',
        category: 'landmark',
        art: 'canyon_gorge',
        title: 'Fish River Canyon',
        localName: 'Southern Karas Gorge',
        lat: -27.58,
        lon: 17.60,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Carving 160 kilometers through ancient gneiss and sandstone, Africa’s largest canyon drops 550 meters to winding pools reflecting apricot sunsets.',
        funFact: 'Its dramatic horseshoe bends were shaped over 500 million years by tectonic rifting and glacial erosion.'
      },
      {
        id: 'na_spitzkoppe',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Spitzkoppe Granite Peaks',
        pillTitle: 'Spitzkoppe Peaks',
        localName: 'Damaraland · 1,728 m',
        lat: -21.82,
        lon: 15.19,
        landmarkIndex: 5,
        interaction: 'sparkle',
        story: 'Bald domes and natural stone arches of 120-million-year-old granite rise abruptly from desert plains, framing some of the clearest starry skies on Earth.',
        funFact: 'Hidden overhangs around Spitzkoppe shelter ancient San rock paintings overlooking the Namib horizon.'
      },
      {
        id: 'na_oryx',
        category: 'wildlife',
        art: 'oryx_antelope',
        title: 'Desert Gemsbok Oryx',
        localName: 'Namib & Kalahari Plains',
        lat: -24.30,
        lon: 15.90,
        interaction: 'hop',
        story: 'With striking black-and-white facial masks and rapier-straight horns, Namibia’s national animal thrives across arid dunes without drinking surface water for weeks.',
        funFact: 'A special network of blood vessels near the gemsbok’s nose cools blood heading to its brain during 45 °C desert afternoons.',
        photoHint: 'wildlife'
      },
      {
        id: 'na_etosha_giraffe',
        category: 'wildlife',
        art: 'giraffe',
        title: 'Etosha Savanna Giraffe',
        pillTitle: 'Etosha Giraffe',
        localName: 'Etosha National Park',
        lat: -18.85,
        lon: 16.33,
        interaction: 'hop',
        story: 'Around the shimmering white expanse of the Etosha salt pan, spring-fed waterholes gather towering Angolan giraffes, black rhinos, and desert-adapted elephants.',
        funFact: 'Etosha Pan spans nearly 4,800 square kilometers—so vast and bright that astronauts easily spot it from orbit.'
      },
      {
        id: 'na_welwitschia',
        category: 'flora',
        art: 'welwitschia',
        title: 'Ancient Welwitschia',
        localName: 'Namib Fog Plains',
        lat: -22.67,
        lon: 15.03,
        interaction: 'petals',
        story: 'Growing just two strap-like leaves that fray in desert winds for over a thousand years, this botanical living fossil drinks moisture straight from rolling Atlantic fog.',
        funFact: 'Some giant Welwitschia mirabilis specimens in Namibia are estimated to be more than 1,500 years old.'
      },
      {
        id: 'na_kapana',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Katutura Kapana Grill',
        pillTitle: 'Kapana Grill',
        localName: 'Windhoek Open-Air Market',
        lat: -22.56,
        lon: 17.08,
        interaction: 'steam',
        story: 'At Windhoek’s bustling Katutura market, thin strips of beef sizzle over acacia wood embers, dipped in aromatic spice blends and served with crisp vetkoek and fresh tomato salsa.',
        funFact: 'Sampling straight off the grill from a master kapana vendor is Windhoek’s favorite social lunchtime tradition.',
        photoHint: 'cuisine'
      },
      {
        id: 'na_oshikundu',
        category: 'cuisine',
        art: 'cornmeal_bowl',
        title: 'Oshikundu Millet Drink',
        pillTitle: 'Oshikundu Drink',
        localName: 'Oshakati · Northern Namibia',
        lat: -17.79,
        lon: 15.70,
        interaction: 'steam',
        story: 'Crafted from roasted pearl millet (mahangu) and sorghum, this lightly tangy traditional beverage welcomes guests across northern Owambo homesteads.',
        funFact: 'Drought-hardy mahangu millet is a staple harvest of northern Namibia, woven into both daily meals and harvest celebrations.'
      },
      {
        id: 'na_otjihumba',
        category: 'music',
        art: 'oud_lute',
        title: 'Otjihumba Bow-Lute',
        localName: 'Kunene · Herero & Himba Sound',
        lat: -18.06,
        lon: 13.84,
        interaction: 'music',
        story: 'Five curved wooden bows emerge from a single hollowed soundbox, plucked to weave gentle, rippling pentatonic melodies accompanying cattle-camp storytelling.',
        funFact: 'Namibia’s musical tapestry also shines in Damara acoustic guitar styles and vibrant coastal shambo rhythms.'
      },
      {
        id: 'na_twyfelfontein',
        category: 'festival',
        art: 'rock_art',
        title: 'Twyfelfontein Rock Art',
        pillTitle: 'Twyfelfontein Art',
        localName: '/Ui-//aes · UNESCO Site',
        lat: -20.59,
        lon: 14.37,
        interaction: 'confetti',
        story: 'More than 2,500 prehistoric engravings etched into red sandstone slabs depict giraffes, rhinos, lions, and tracks—a 6,000-year-old outdoor gallery of San desert knowledge.',
        funFact: 'Its Khoekhoegowab name, /Ui-//aes, means “jumping waterhole,” honoring the life-giving spring beside the cliffs.'
      },
      {
        id: 'na_witbooi',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Kaptein Hendrik Witbooi',
        pillTitle: 'Hendrik Witbooi',
        localName: 'Gibeon · National Hero',
        lat: -25.13,
        lon: 17.78,
        interaction: 'glow',
        story: 'Visionary Nama leader and diarist Hendrik Witbooi united communities to defend Namibian sovereignty in the late 19th century, leaving letters preserved in UNESCO’s Memory of the World.',
        funFact: 'His portrait appears on Namibian banknotes, celebrating his diplomacy, literacy, and enduring courage.'
      },
      {
        id: 'na_desert_express',
        category: 'transport',
        art: 'steam_train',
        title: 'Desert Express Railway',
        pillTitle: 'Desert Express',
        localName: 'Windhoek – Swakopmund',
        lat: -22.68,
        lon: 14.53,
        interaction: 'zoom',
        story: 'Gliding overnight from highland Windhoek across thornbush plains and through towering coastal dunes, this scenic train arrives where the Namib meets Atlantic surf.',
        funFact: 'Namibia was the first country in the world to write environmental protection directly into its constitution.'
      }
    ]
  },

  // =========================================================================
  // 12. BOTSWANA (BW)
  // =========================================================================
  BW: {
    iso2: 'BW',
    tagline: 'Emerald Delta & Kalahari Skies',
    subtitle: 'Crystal Okavango lagoons, ancient Tsodilo rock galleries, elephant rivers, and timeless basketry.',
    palette: {
      land: '#E5CA82',
      landShade: '#C49F56',
      sea: '#B8DDD9',
      seaDeep: '#93C4C2',
      accent: '#C9623D',
      secondary: '#4B8F7E',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'flamingos',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Okavango Delta', lat: -19.3, lon: 22.9, x: 0.34, y: 0.24, kind: 'region', rotate: -10 },
      { text: 'Kalahari Desert', lat: -23.2, lon: 22.8, x: 0.42, y: 0.64, kind: 'region', rotate: 0 },
      { text: 'Makgadikgadi Pans', lat: -20.6, lon: 25.5, x: 0.64, y: 0.36, kind: 'region', rotate: 8 },
      { text: 'Chobe River', lat: -18.2, lon: 24.7, x: 0.56, y: 0.14, kind: 'river', rotate: -6 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: -22.40, lon: 22.80, scale: 1.15 },
      { kind: 'sand_dunes', lat: -24.10, lon: 21.50, scale: 1.0 },
      { kind: 'forest_cluster', lat: -19.25, lon: 22.90, scale: 1.1 },
      { kind: 'mountain_chain', lat: -18.75, lon: 21.74, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Okavango Mokoro Waterways',
        points: [[0.30, 0.22], [0.36, 0.28], [0.42, 0.34]],
        speed: 0.05,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Gaborone–Francistown Rail Line',
        points: [[0.62, 0.78], [0.70, 0.58], [0.76, 0.42]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['baobab_tree', 'acacia_tree', 'palm_tree', 'sand_dune'],
      coastCraft: 'outrigger_canoe',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb34d
    },
    vignettes: [
      {
        id: 'bw_okavango',
        category: 'landmark',
        art: 'river_delta',
        title: 'Okavango Inland Delta',
        pillTitle: 'Okavango Delta',
        localName: 'Jewel of the Kalahari',
        lat: -19.25,
        lon: 22.90,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Instead of reaching the sea, the Okavango River fans across Kalahari sands into a sparkling mosaic of lily-filled lagoons, papyrus channels, and palm islands.',
        funFact: 'Rain falling in Angola’s highlands takes months to travel south, flooding the delta right in the middle of Botswana’s dry winter.',
        photoHint: 'hero'
      },
      {
        id: 'bw_tsodilo',
        category: 'landmark',
        art: 'rock_art',
        title: 'Tsodilo Hills Rock Art',
        pillTitle: 'Tsodilo Rock Art',
        localName: '“Louvre of the Desert”',
        lat: -18.75,
        lon: 21.74,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Four sacred quartzite hills rise abruptly from the northwestern Kalahari, preserving over 4,500 red-ochre and white rock paintings created across millennia.',
        funFact: 'Archaeologists found evidence of human habitation at Tsodilo stretching back more than 100,000 years.'
      },
      {
        id: 'bw_makgadikgadi',
        category: 'landmark',
        art: 'salt_lake',
        title: 'Makgadikgadi Salt Pans',
        pillTitle: 'Salt Pans',
        localName: 'Kubu Island · Ancient Lakebed',
        lat: -20.72,
        lon: 25.55,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'The fossil bed of an ancient mega-lake stretches horizon-to-horizon in gleaming salt flats, blooming with flamingos and migrating zebras whenever summer rains arrive.',
        funFact: 'Granite Kubu Island rises like a ship from the white salt crust, crowned with gnarled baobabs and prehistoric stone walls.'
      },
      {
        id: 'bw_chobe_elephants',
        category: 'wildlife',
        art: 'elephant',
        title: 'Chobe River Elephants',
        pillTitle: 'Chobe Elephants',
        localName: 'Chobe National Park',
        lat: -17.83,
        lon: 25.10,
        interaction: 'hop',
        story: 'Every golden afternoon, family herds of elephants march down to the Chobe Riverfront to drink, dust-bathe, and swim playfully across to lush floodplain islands.',
        funFact: 'Botswana protects Africa’s largest national elephant population—over 130,000 elephants roaming unfenced sanctuaries.',
        photoHint: 'wildlife'
      },
      {
        id: 'bw_kalahari_lion',
        category: 'wildlife',
        art: 'lion',
        title: 'Kalahari Black-Maned Lion',
        pillTitle: 'Kalahari Lion',
        localName: 'Central Kalahari · Deception Valley',
        lat: -21.45,
        lon: 23.80,
        interaction: 'hop',
        story: 'Long-legged and desert-adapted, Kalahari lions patrol fossil riverbeds framed by golden grass and acacia thickets beneath vast star-filled skies.',
        funFact: 'Botswana’s Central Kalahari Game Reserve is one of the largest wildlife reserves on Earth, covering over 52,000 square kilometers.'
      },
      {
        id: 'bw_baines_baobabs',
        category: 'flora',
        art: 'baobab_tree',
        title: 'Baines’ Seven Baobabs',
        pillTitle: 'Baines’ Baobabs',
        localName: 'Nxai Pan National Park',
        lat: -20.11,
        lon: 24.76,
        interaction: 'petals',
        story: 'A dramatic cluster of seven ancient baobabs stands watch over Kudiakam Pan, looking remarkably unchanged since watercolorist Thomas Baines painted them in 1862.',
        funFact: 'Botswana sets aside nearly 40% of its total land area as national parks, reserves, and wildlife management areas.'
      },
      {
        id: 'bw_seswaa',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Seswaa & Maize Pap',
        localName: 'Gaborone Celebrations',
        lat: -24.65,
        lon: 25.91,
        interaction: 'steam',
        story: 'Botswana’s celebratory national dish slow-simmers beef in a three-legged cast-iron pot with salt and water until tender enough to pound into savory shreds beside warm pap.',
        funFact: 'Traditionally prepared by men at weddings and gatherings, seswaa is prized for its pure, comforting simplicity.',
        photoHint: 'cuisine'
      },
      {
        id: 'bw_morogo',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Morogo & Bush Tea',
        localName: 'Francistown Table',
        lat: -21.17,
        lon: 27.51,
        interaction: 'steam',
        story: 'Wild leafy greens called morogo are sun-dried for year-round nourishment and sautéed with tomatoes and onions, accompanied by fragrant herbal bush teas.',
        funFact: 'In Setswana, the national motto “Pula!” means “Rain!”—also the name of Botswana’s currency and a joyful blessing of prosperity.'
      },
      {
        id: 'bw_segaba',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Segaba Bowed Fiddle',
        localName: 'Setswana Folk Storytelling',
        lat: -24.42,
        lon: 25.53,
        interaction: 'music',
        story: 'Built from a carved wooden trough, a tin resonator, and a single taut string bowed with hair, the segaba sings haunting melodies during evening fireside tales.',
        funFact: 'Alongside the segaba, Botswana’s setinkane thumb-piano and ankle-rattle dances animate village celebrations.'
      },
      {
        id: 'bw_baskets',
        category: 'festival',
        art: 'woven_rug',
        title: 'Etsha Woven Palm Baskets',
        pillTitle: 'Palm Baskets',
        localName: 'Ngamiland · Okavango Edge',
        lat: -19.13,
        lon: 22.25,
        interaction: 'confetti',
        story: 'Master women weavers coil mokola palm fibers dyed with berchemia bark and native roots into museum-grade baskets depicting “knees of the tortoise” and “tears of the giraffe.”',
        funFact: 'A single finely woven Botswana basket can take up to a month of patient handwork and is tight enough to hold grain.'
      },
      {
        id: 'bw_seretse_khama',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Sir Seretse Khama',
        localName: 'Founding President · Serowe',
        lat: -22.39,
        lon: 26.71,
        interaction: 'glow',
        story: 'Born in Serowe, Sir Seretse Khama guided Botswana to peaceful independence in 1966, championing education, public health, and Africa’s longest-standing multiparty democracy.',
        funFact: 'His leadership transformed Botswana from one of the world’s poorest nations at independence into a model of stability and conservation.'
      },
      {
        id: 'bw_mokoro',
        category: 'transport',
        art: 'wooden_canoe',
        title: 'Okavango Mokoro Canoe',
        pillTitle: 'Mokoro Canoe',
        localName: 'Maun & Delta Channels',
        lat: -19.98,
        lon: 23.42,
        interaction: 'zoom',
        story: 'Guided silently with a long wooden ngashi pole by standing delta polers, shallow-draft mokoro canoes glide past reed frogs, water lilies, and bathing elephants.',
        funFact: 'Today, most mokoros are crafted from eco-friendly fiberglass to protect the delta’s slow-growing sausage and jackalberry trees.'
      }
    ]
  }
};

// Regional Cultural, Ethnomusicological, Linguistic & Geographic Database: AMERICAS & OCEANIA (49 Nations)
// Covers North/Central America & Caribbean (23), South America (12), and Oceania (14)
// with culturally authentic regional instruments, true official & indigenous linguistic context,
// unique flag stories & scholar monographs, and verified geographic landmarks at true (lat, lon) coordinates.

export const AMERICAS_OCEANIA_DATA = {
  // ===========================================================================
  // NORTH AMERICA, CENTRAL AMERICA & CARIBBEAN (23 Nations)
  // ===========================================================================

  AG: {
    endonym: "Antigua and Barbuda",
    romanizedEndonym: "Antigua and Barbuda",
    biome: "island",
    biomeLabel: "365 Limestone Coral Coves, Frigatebird Lagoons & Naval Harbours",
    languageFamily: "Indo-European (Germanic) & English-based Creole",
    officialLanguage: "English",
    indigenousLanguage: "Antiguan and Barbudan Creole (with Kalinago & Arawak Wadadli / Wa’omoni heritage)",
    greeting: {
      native: "Wha'ppen! Welcome to Antigua and Barbuda!",
      phraseNative: "Wha'ppen! Come discover the 365 beaches and steelpan rhythms of Antigua and Barbuda!",
      romanized: "Wha'ppen! Come discover the 365 beaches and steelpan rhythms of Antigua and Barbuda!",
      english: "What's happening! Come discover the 365 beaches and steelpan rhythms of Antigua and Barbuda!",
      langTag: "en-US",
      languageName: "Antiguan & Barbudan English / Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "antiguan_steelpan",
        name: "Steelpan (Hell’s Gate Steel Orchestra)",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Gleaming hammered-steel melody pans championed since 1945 by the world’s oldest surviving steelband.",
        scholarNote: "Founded in Point, St. John’s in 1945, the Hell’s Gate Steel Orchestra pioneered chromatic oil-drum tuning across the Leeward Islands, pairing shimmering soprano tenor pans with resonant six-bass foundations for Carnival Panorama."
      },
      {
        id: "shac_shac_benna_guitar",
        name: "Shac-Shac Maracas & Benna Guitar",
        family: "Plucked Lute & Gourd Rattle (Chordophone / Idiophone)",
        voiceType: "guitar",
        shortDesc: "Crisp acoustic guitar chords and dried calabash shakers carrying witty Antiguan benna news-songs.",
        scholarNote: "Before radio reached village yards, Antiguan benna singers used syncopated guitar vamps and seed-filled shac-shac gourds to broadcast satirical call-and-response chronicles—an ancestor to modern Eastern Caribbean calypso."
      },
      {
        id: "iron_band_masquerade_drum",
        name: "Iron-Band & Masquerade Bass Drum",
        family: "Double-Headed Drum & Brake-Drum Percussion (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Driving goatskin marching drums and ringing steel iron-bands powering Carnival street revelry.",
        scholarNote: "At Antigua’s summer Carnival and Old Year’s Night j’ouvert, taut bass drums interlock with struck automobile brake drums (“irons”) to propel stilt-walking moko jumbies and traditional highland masqueraders."
      }
    ],
    wonder: {
      animal: "Magnificent Frigatebird (Barbuda Colony) & Hawksbill Sea Turtle",
      dish: "Fungee Cornmeal-Okra Dumplings with Pepperpot Stew & Sweet Black Pineapple",
      landmark: "Nelson’s Dockyard at English Harbour & Codrington Frigatebird Lagoon",
      unesco: "Antigua Naval Dockyard and Related Archaeological Sites (UNESCO World Heritage)",
      festival: "Antigua Carnival (Emancipation Celebration) & Antigua Sailing Week",
      contribution: "World’s oldest continuously active steelband (Hell’s Gate, 1945), Georgian maritime preservation, and legendary West Indies cricketers",
      explorerFact: "Antigua is famous for having 365 sunlit coral beaches—literally one different beach for every single day of the year—while sister island Barbuda hosts one of the largest Frigatebird colonies on Earth!",
      navigatorSummary: "Twin coral-limestone islands poised where the Caribbean Sea meets the open Atlantic, Antigua and Barbuda unite the world’s only continuously working Georgian naval dockyard with Barbuda’s pink-sand barrier dunes and vibrant steelband heritage.",
      scholarNote: "First settled over 4,000 years ago by Archaic Siboney fishers and later Arawak-speaking cultivators who named the islands Wadadli and Wa’omoni, Antigua developed a distinctive Afro-Caribbean oral musical lineage from benna topical ballads to modern Panorama steel orchestras and iron-band street processions.",
      flagStory: "Designed by Antiguan art teacher Sir Reginald Samuel, the rising seven-point golden sun heralds a new era over black (African ancestry), cerulean blue (hope and sea), white (sand), and dual crimson triangles forming a bold ‘V’ for victory."
    },
    landmarks: [
      {
        name: "Nelson’s Dockyard, English Harbour",
        lat: 17.0078,
        lon: -61.7647,
        kind: "heritage",
        state: "Saint Paul",
        tagline: "World’s only continuously operating Georgian stone naval dockyard",
        detail: "Built inside a hurricane-sheltered volcanic bay in the 1740s, its restored masonry warehouses and capstans now anchor a UNESCO World Heritage site."
      },
      {
        name: "Devil’s Bridge Limestone Arch",
        lat: 17.1003,
        lon: -61.6783,
        kind: "natural",
        state: "Saint Philip",
        tagline: "Natural Atlantic sea arch crowned by surging blowholes",
        detail: "Millennia of relentless Atlantic swells carved a dramatic bridge through fossilized reef limestone along Antigua’s rugged windward coast."
      },
      {
        name: "Shirley Heights Lookout",
        lat: 17.0003,
        lon: -61.7503,
        kind: "culture",
        state: "Saint Paul",
        tagline: "Clifftop battery famed for Sunday sunset steelband concerts",
        detail: "Commanding sweeping panoramas over English and Falmouth Harbours, this 18th-century fortification hosts Antigua’s celebrated weekly steelpan gatherings."
      },
      {
        name: "Codrington Lagoon Frigatebird Sanctuary",
        lat: 17.6480,
        lon: -61.8420,
        kind: "wildlife",
        state: "Barbuda",
        tagline: "Mangrove sanctuary of 5,000+ crimson-throated Magnificent Frigatebirds",
        detail: "Accessible only by shallow boat across Barbuda’s western lagoon, this protected mangrove reserve is one of the Western Hemisphere’s premier seabird rookeries."
      }
    ]
  },

  BB: {
    endonym: "Barbados",
    romanizedEndonym: "Barbados",
    biome: "island",
    biomeLabel: "Coral Limestone Terraces, Atlantic Surf Cliffs & Tropical Gullies",
    languageFamily: "Indo-European (Germanic) & English-based Creole",
    officialLanguage: "English",
    indigenousLanguage: "Bajan Creole (with Saladoid Arawak & Kalinago Ichirouganaim heritage)",
    greeting: {
      native: "Wha' gwaan! Welcome to Barbados!",
      phraseNative: "Wha' gwaan! Come feel the Tuk Band rhythms and coral breezes of Barbados!",
      romanized: "Wha' gwaan! Come feel the Tuk Band rhythms and coral breezes of Barbados!",
      english: "How are you doing! Come feel the Tuk Band rhythms and coral breezes of Barbados!",
      langTag: "en-US",
      languageName: "Barbadian English & Bajan Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "tuk_band_drums",
        name: "Tuk Band Drums (Kittle Snare & Boom Bass)",
        family: "Double-Headed Marching Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Barbados’s indigenous fife-and-drum percussion engine powering Crop Over masquerades.",
        scholarNote: "Born from Afro-Barbadian reinterpretation of British regimental drums, the crisp snare (‘kittle’) and booming bass drum lock into exuberant ‘tuk’ polyrhythms alongside stilt-walking Shaggy Bears and Mother Sally dancers."
      },
      {
        id: "bajan_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Sunlit chromatic steel drums chiming across Bridgetown squares and Crop Over Pan Pun De Sand.",
        scholarNote: "Embraced by Bajan arrangers across youth academies and beachfront festivals, Barbadian steelpan ensembles weave sweet spouge and calypso melodies over syncopated island harmonies."
      },
      {
        id: "tuk_pennywhistle_flute",
        name: "Tuk Band Pennywhistle (Fife Flute)",
        family: "Duct Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A nimble silver-bright flute piping jubilant melodies high above the Tuk Band drumline.",
        scholarNote: "Weaving brisk British hornpipe turns with syncopated West African call-and-response motifs, the Tuk pennywhistle leads village processions during Harvest Crop Over and Independence festivities."
      }
    ],
    wonder: {
      animal: "Four-Winged Flying Fish & Hawksbill Sea Turtle",
      dish: "Cou-Cou Cornmeal & Okra with Steamed Flying Fish & Bajan Pepper Sauce",
      landmark: "Historic Bridgetown Garrison, Bathsheba Sea Stacks & Harrison’s Cave",
      unesco: "Historic Bridgetown and its Garrison (UNESCO World Heritage)",
      festival: "Crop Over Harvest Festival & Grand Kadooment Day Parade",
      contribution: "Indigenous Tuk Band and Spouge music, world-oldest grapefruit cultivar, legendary cricket masters, and global pop icon Rihanna",
      explorerFact: "Unlike its volcanic Caribbean neighbors, Barbados is built of raised ancient coral limestone—which works like a giant natural filter, turning rainwater into sparkling underground caves and crystal-pure streams!",
      navigatorSummary: "Poised east of the main Lesser Antilles arc where tranquil turquoise leeward bays contrast with booming Atlantic surf at Bathsheba, Barbados unites 17th-century Bridgetown architecture, lush botanical gullies, and proud parliamentary and cricket traditions.",
      scholarNote: "Barbados’s distinctive geological cap of Pleistocene coral terraces shaped both its cave hydrology and dense parish settlement, while its musical identity crystallized in the Afro-Barbadian Tuk Band, Jackie Opel’s 1960s spouge rhythm, and modern Crop Over soca.",
      flagStory: "Two ultramarine vertical stripes represent ocean and sky framing golden beach sand, centered on a bold black broken trident head symbolizing Barbados’s break with colonial rule and sovereign mastery of the sea."
    },
    landmarks: [
      {
        name: "Historic Bridgetown & Its Garrison",
        lat: 13.0975,
        lon: -59.6167,
        kind: "heritage",
        state: "Saint Michael",
        tagline: "Serpentine 17th-century port streets and historic military savannah",
        detail: "Unlike grid-planned Spanish colonial towns, Bridgetown’s winding harbor lanes and brick Garrison buildings preserve three centuries of Atlantic maritime history."
      },
      {
        name: "Harrison’s Cave Eco-Park",
        lat: 13.1844,
        lon: -59.5750,
        kind: "natural",
        state: "Saint Thomas",
        tagline: "Crystallized limestone cavern cathedral with subterranean waterfalls",
        detail: "Carved by acidic rainwater percolating through Barbados’s coral cap, this living karst cave gleams with stalactites, emerald pools, and underground cascades."
      },
      {
        name: "Bathsheba & Soup Bowl Coast",
        lat: 13.2133,
        lon: -59.5247,
        kind: "natural",
        state: "Saint Joseph",
        tagline: "Mushroom-shaped coral boulders battered by world-class Atlantic surf",
        detail: "Along Barbados’s wild Scotland District east coast, ancient reef blocks weathered into surreal pedestals above white-foam tidepools."
      },
      {
        name: "Animal Flower Sea Cave",
        lat: 13.3308,
        lon: -59.6128,
        kind: "wildlife",
        state: "Saint Lucy",
        tagline: "Northern cliff grotto opening directly onto Atlantic swells",
        detail: "Named for the blooming sea anemones in its sunlit rock pools, the cave’s natural coral windows look out toward migrating humpback whales."
      }
    ]
  },

  BS: {
    endonym: "The Bahamas",
    romanizedEndonym: "The Bahamas",
    biome: "island",
    biomeLabel: "Turquoise Limestone Sandbanks, Deep Blue Holes & 700 Coral Cays",
    languageFamily: "Indo-European (Germanic) & English-based Creole",
    officialLanguage: "English",
    indigenousLanguage: "Bahamian Creole (with Lucayan Taíno heritage — Guanahaní & Baja Mar)",
    greeting: {
      native: "Welcome to The Bahamas!",
      phraseNative: "Good day! Come hear the Goombay drums and explore the turquoise cays of The Bahamas!",
      romanized: "Good day! Come hear the Goombay drums and explore the turquoise cays of The Bahamas!",
      english: "Good day! Come hear the Goombay drums and explore the turquoise cays of The Bahamas!",
      langTag: "en-US",
      languageName: "Bahamian English & Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "goombay_drum",
        name: "Goombay Goatskin Drum",
        family: "Barrel / Frame Hand Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "The fire-warmed goatskin drum whose booming pulse leads pre-dawn Junkanoo parades.",
        scholarNote: "Warmed beside glowing street braziers before Boxing Day and New Year’s marches to tighten its goatskin head, the Bahamian goombay anchors Junkanoo percussion alongside shaking brass cowbells and whistling conch horns."
      },
      {
        id: "bahamian_steelpan",
        name: "Steelpan & Junkanoo Brass Bells",
        family: "Tuned Metallic Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Bright melodic steel drums and syncopated cowbell choirs brightening Nassau’s Bay Street.",
        scholarNote: "Interlocking steelpans and twin-mounted Junkanoo cowbells deliver shimmering counter-rhythms over goombay bass patterns across island festivals and harbor celebrations."
      },
      {
        id: "rake_and_scrape_accordion",
        name: "Rake-and-Scrape Accordion & Musical Saw",
        family: "Free-Reed Bellows & Scraped Idiophone (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Cat Island’s beloved button accordion dancing alongside a bent carpenter’s saw scraped with a nail.",
        scholarNote: "Originating in the Family Islands—especially Cat Island—Bahamian rake-and-scrape pairs spirited diatonic accordion reels with the rhythmic metallic swish of a flexed handsaw and booming goombay drum."
      }
    ],
    wonder: {
      animal: "West Indian Flamingo (National Bird) & Bahamian Rock Iguana",
      dish: "Fresh Lime Conch Salad, Crispy Cracked Conch, Peas ’n’ Rice & Guava Duff",
      landmark: "Dean’s Blue Hole, Exuma Turquoise Sandbars & Andros Barrier Reef",
      unesco: "Andros Barrier Reef (Third Largest on Earth) & UNESCO-Inscribed Junkanoo Heritage",
      festival: "Junkanoo Boxing Day & New Year’s Day Street Parades",
      contribution: "Monumental papier-mâché Junkanoo street artistry, Goombay & Rake-and-Scrape music, and the Caribbean’s first land-and-sea marine park (1958)",
      explorerFact: "The shallow turquoise sandbanks of The Bahamas glow SO brightly that astronauts orbiting Earth aboard the International Space Station say they are one of the most unmistakable sights on the entire planet!",
      navigatorSummary: "Spreading across 700 coral islands and more than 2,000 cays above luminous limestone banks, The Bahamas shelters the world’s deepest-known saltwater blue holes, sprawling pink-flamingo flats on Great Inagua, and electric Junkanoo street artistry.",
      scholarNote: "Before 1492, Lucayan Taíno seafarers thrived across these limestone banks in dugout canoes; today Bahamian cultural heritage shines through UNESCO-recognized Junkanoo—elaborate crepe-paper costume architecture propelled by goombay goatskin drums, brass horns, and Family Island rake-and-scrape ensembles.",
      flagStory: "Twin aquamarine bands celebrate the shimmering surrounding sea flanking a warm golden stripe of sunlit sand, pierced at the hoist by a crisp black triangle symbolizing the unity and determination of the Bahamian people."
    },
    landmarks: [
      {
        name: "Dean’s Blue Hole",
        lat: 23.1064,
        lon: -75.0086,
        kind: "natural",
        state: "Long Island",
        tagline: "Plunging 202-meter sapphire marine sinkhole ringed by white cliffs",
        detail: "Formed when Pleistocene limestone caverns flooded after the Ice Age, this crystalline vertical chasm is one of the deepest saltwater blue holes on Earth."
      },
      {
        name: "Exuma Cays Land and Sea Park",
        lat: 24.3833,
        lon: -76.6167,
        kind: "wildlife",
        state: "Exuma",
        tagline: "World’s first land-and-sea marine sanctuary (established 1958)",
        detail: "Protecting 456 square kilometers of coral gardens, stromatolite reefs, and endangered Bahamian iguanas across dazzling tidal sandbars."
      },
      {
        name: "Andros Barrier Reef & Blue Holes",
        lat: 24.7000,
        lon: -77.7833,
        kind: "natural",
        state: "Andros",
        tagline: "225-kilometer coral wall bordering the 1,800-meter Tongue of the Ocean",
        detail: "Earth’s third-largest barrier reef flanks Andros Island’s dense pine forests and the highest concentration of inland blue holes anywhere on the planet."
      },
      {
        name: "Queen’s Staircase & Fort Fincastle",
        lat: 25.0736,
        lon: -77.3389,
        kind: "heritage",
        state: "New Providence",
        tagline: "66 hand-carved limestone steps honoring emancipation in Nassau",
        detail: "Hewn out of solid coral limestone in the 1790s by enslaved laborers, this shaded canyon stairway leads up to Bennet’s Hill above historic Nassau Harbour."
      },
      {
        name: "Inagua National Park",
        lat: 21.0833,
        lon: -73.3333,
        kind: "wildlife",
        state: "Great Inagua",
        tagline: "Breeding stronghold of over 60,000 radiant West Indian Flamingos",
        detail: "Brackish interior salt lakes sustain the world’s largest breeding colony of crimson-pink flamingos alongside endemic Bahama parrots."
      }
    ]
  },

  BZ: {
    endonym: "Belize",
    romanizedEndonym: "Belize",
    biome: "tropical",
    biomeLabel: "Barrier Reef Atolls, Maya Jungle Temples & Jaguar Pine Ridges",
    languageFamily: "Indo-European (Germanic), Creole, Mayan & Arawakan",
    officialLanguage: "English",
    indigenousLanguage: "Belizean Kriol, Garifuna (Arawakan), Q’eqchi’, Mopan & Yucatec Maya (plus Spanish)",
    greeting: {
      native: "Weh di go aan! Welcome to Belize!",
      phraseNative: "Weh di go aan! Come explore the Maya temples, Garifuna drums, and coral reefs of Belize!",
      romanized: "Weh di go aan! Come explore the Maya temples, Garifuna drums, and coral reefs of Belize!",
      english: "How are things going! Come explore the Maya temples, Garifuna drums, and coral reefs of Belize!",
      langTag: "en-US",
      languageName: "Belizean Kriol & English"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "garifuna_primero_segunda",
        name: "Garifuna Primero & Segunda Drums",
        family: "Hardwood Single-Headed Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Twin carved mahogany drums driving UNESCO-listed Garifuna punta and paranda dances.",
        scholarNote: "Carved from hollowed mahogany or rosewood and headed with taut deer or antelope skin, the deeper segunda holds an unyielding steady heartbeat while the higher primero improvises crackling syncopated dialogues along Belize’s southern coast."
      },
      {
        id: "belizean_marimba",
        name: "Belizean Rosewood Marimba",
        family: "Wooden-Bar Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Warm hardwood marimba melodies sung across Maya and Mestizo plazas in western and northern Belize.",
        scholarNote: "Crafted from native hormigo timber across Cayo and Orange Walk districts, Belizean marimba ensembles perform festive zapateado and jarana dances during village patron feasts."
      },
      {
        id: "brukdown_accordion",
        name: "Brukdown Accordion & Jawbone",
        family: "Free-Reed Bellows & Folk Percussion (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Rollicking Belizean Kriol accordion dance tunes forged in historic mahogany logging camps.",
        scholarNote: "Belize’s signature Kriol folk genre—brukdown—weaves sprightly button accordion and acoustic guitar with the rattling cadence of a dried horse jawbone (quijada) and boom-and-chime bass box."
      }
    ],
    wonder: {
      animal: "Baird’s Tapir (‘Mountain Cow’), Jaguar & Whale Shark",
      dish: "Coconut Rice and Beans with Stewed Chicken, Fry Jacks & Garifuna Hudut Fish Broth",
      landmark: "The Great Blue Hole Marine Sinkhole & Xunantunich Maya Temples",
      unesco: "Belize Barrier Reef Reserve System & UNESCO Garifuna Language, Dance and Music",
      festival: "Garifuna Settlement Day (November 19) & La Ruta Maya River Challenge",
      contribution: "World’s first dedicated Jaguar wildlife sanctuary (Cockscomb Basin), UNESCO Garifuna punta heritage, and Mesoamerican reef conservation",
      explorerFact: "Off Belize’s coast lies the Great Blue Hole—a nearly perfect 318-meter-wide underwater cave inside Lighthouse Reef where giant stalactites hang 40 meters beneath the turquoise sea!",
      navigatorSummary: "Bridging the emerald Maya Mountains and the Western Hemisphere’s longest barrier reef, Belize is Central America’s uniquely multicultural crossroads where Maya ruins rise through rainforest canopies above Garifuna, Kriol, Mestizo, and Mennonite communities.",
      scholarNote: "Archaeological cities like Caracol once rivaled Tikal in Classic Maya political power, while southern coastal towns like Dangriga and Hopkins safeguard UNESCO-recognized Garifuna language, dugu ancestral ceremonies, and interlocking primero-segunda drumming.",
      flagStory: "Belize’s royal blue field bordered in red honors national unity and is the ONLY national flag on Earth depicting human figures as its primary emblem—two woodcutters (Kriol and Mestizo) standing beneath a spreading mahogany tree with the motto ‘Sub Umbra Floreo’ (‘Under the Shade I Flourish’)."
    },
    landmarks: [
      {
        name: "The Great Blue Hole",
        lat: 17.3160,
        lon: -87.5346,
        kind: "natural",
        state: "Lighthouse Reef Atoll",
        tagline: "Iconic 318-meter-wide flooded limestone sinkhole in the Barrier Reef",
        detail: "Popularized by Jacques Cousteau in 1971, this submerged Ice Age cavern drops 124 meters straight down amid turquoise coral shoals."
      },
      {
        name: "Xunantunich Maya Ceremonial Center",
        lat: 17.0890,
        lon: -89.1416,
        kind: "heritage",
        state: "Cayo District",
        tagline: "40-meter El Castillo pyramid adorned with carved stucco astronomy friezes",
        detail: "Reached by hand-cranked cable ferry across the Mopan River, this hilltop Classic Maya acropolis gazes out over western rainforest valleys."
      },
      {
        name: "Caracol Ancient Maya City",
        lat: 16.7636,
        lon: -89.1175,
        kind: "heritage",
        state: "Chiquibul Forest",
        tagline: "Sprawling Maya metropolis crowned by the towering Caana Sky Palace",
        detail: "Once home to over 100,000 inhabitants connected by elevated limestone sacbe causeways, Caana remains the tallest human-made structure in Belize."
      },
      {
        name: "Cockscomb Basin Wildlife Sanctuary",
        lat: 16.7833,
        lon: -88.4583,
        kind: "wildlife",
        state: "Stann Creek",
        tagline: "World’s first protected Jaguar preserve beneath Victoria Peak",
        detail: "Encompassing 500 square kilometers of mossy jungle streams and waterfalls, the basin shelters jaguars, ocelots, Baird’s tapirs, and scarlet macaws."
      }
    ]
  },

  CA: {
    endonym: "Canada",
    romanizedEndonym: "Canada",
    biome: "boreal",
    biomeLabel: "Glacial Rocky Lakes, Boreal Taiga, Maritime Coves & Arctic Archipelago",
    languageFamily: "Indo-European (Germanic & Romance), Algonquian & Inuit-Yupik-Unangan",
    officialLanguage: "English & French",
    indigenousLanguage: "Cree (Nēhiyawēwin), Inuktitut, Ojibwe (Anishinaabemowin), Mi’kmaq & 70+ First Nations, Inuit & Métis Languages",
    greeting: {
      native: "Hello & Bonjour! Welcome to Canada!",
      phraseNative: "Hello & Bonjour! Welcome to Canada — from Pacific rainforests and Inuit Arctic skies to Maritime fiddle shores!",
      romanized: "Hello & Bonjour! Welcome to Canada — from Pacific rainforests and Inuit Arctic skies to Maritime fiddle shores!",
      english: "Hello & Bonjour! Welcome to Canada — from Pacific rainforests and Inuit Arctic skies to Maritime fiddle shores!",
      langTag: "en-US",
      languageName: "Canadian English & Canadian French"
    },
    musicRegion: "north_american_roots",
    scaleId: "appalachian_mixolydian",
    musicTrackId: "banjo_north_america",
    instruments: [
      {
        id: "cape_breton_fiddle",
        name: "Cape Breton Fiddle",
        family: "Bowed Four-String Lute (Chordophone)",
        voiceType: "erhu",
        shortDesc: "Driving Maritime wooden violin renowned for fiery Gaelic strathspeys, reels, and foot-tapping jigs.",
        scholarNote: "Preserving 18th-century Scottish Highland bow cuts and rhythmic ‘snap’ phrasing alongside Acadian and Québécois podorythmie (seated foot percussion), Cape Breton fiddling anchors kitchen ceilidhs across Nova Scotia and Atlantic Canada."
      },
      {
        id: "inuit_qilaut_drum",
        name: "Inuit Qilaut Frame Drum",
        family: "Large Single-Headed Frame Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "A sweeping northern wooden hoop drum whose rim is struck with a beater during Arctic drum dances.",
        scholarNote: "Traditionally stretched with caribou hide over a bent driftwood hoop with a short carved handle, the Inuit qilaut is struck rhythmically on its wooden frame rather than its center skin—creating a thunderous resonant thrum for pisiit story-songs and communal gatherings across Nunavut."
      },
      {
        id: "canadian_folk_banjo",
        name: "Northwoods Folk & Métis Banjo",
        family: "Membrane-Body Plucked Lute (Chordophone)",
        voiceType: "banjo",
        shortDesc: "Crisp five-string plucked accompaniment linking Red River Métis jigs with Appalachian and Canadian folk songs.",
        scholarNote: "Heard from Ontario logging ballads to Prairie Métis dance halls and contemporary Canadian roots ensembles, the five-string banjo weaves sparkling rhythmic counterpoint beneath fiddle melodies."
      }
    ],
    wonder: {
      animal: "North American Beaver, Polar Bear & Common Loon",
      dish: "Pure Maple Syrup Tire d’Érable, Québécois Poutine, Tourtière & Wild Pacific Salmon",
      landmark: "Moraine Lake in Banff, Niagara Falls & Old Québec Ramparts",
      unesco: "Canadian Rocky Mountain Parks, Historic District of Old Québec, SGang Gwaay & L’Anse aux Meadows",
      festival: "Québec Winter Carnival, Calgary Stampede & Celtic Colours Cape Breton",
      contribution: "Discovery of insulin (Banting & Best), Canadarm space robotics, Inuit katajjaq throat singing, basketball’s inventor (James Naismith), and world’s longest coastline",
      explorerFact: "Canada holds MORE natural freshwater lakes than ALL other countries on Planet Earth combined—and the Bay of Fundy’s ocean tides rise and fall as high as a five-story building twice every single day!",
      navigatorSummary: "Spanning six time zones from misty Pacific cedar rainforests and glacial Rocky Mountain lakes across vast boreal shields to French-speaking Québec, rugged Maritime coves, and the starry Inuit Arctic, Canada weaves First Nations, Inuit, Métis, Francophone, and multicultural heritage.",
      scholarNote: "Canada’s name derives from the St. Lawrence Iroquoian word kanata (‘village’ or ‘settlement’); its living acoustic tapestry spans reciprocal Inuit katajjaq throat-singing games and qilaut drum dances, Mi’kmaq and Cree powwow traditions, Red River Métis fiddle jigs, Québécois podorythmie, and Cape Breton Gaelic strathspeys.",
      flagStory: "Adopted in 1965, two vertical crimson bands evoke the Pacific and Atlantic oceans framing a central white Canadian pale bearing an iconic 11-pointed red sugar-maple leaf—emblematic of northern forests since the 18th century."
    },
    landmarks: [
      {
        name: "Moraine Lake & Valley of the Ten Peaks",
        lat: 51.3217,
        lon: -116.1860,
        kind: "natural",
        state: "Alberta",
        tagline: "Glacier-fed turquoise mirror framed by ten jagged Rocky Mountain summits",
        detail: "Suspended glacial rock flour refracts sunlight into electric aquamarine beneath sheer Alpine walls in Banff National Park."
      },
      {
        name: "Niagara Falls (Horseshoe Falls)",
        lat: 43.0828,
        lon: -79.0742,
        kind: "natural",
        state: "Ontario",
        tagline: "Thundering 57-meter emerald curtain draining four Great Lakes",
        detail: "Up to 2,800 cubic meters of water plunge over the curved limestone escarpment every second, sending mist hundreds of meters skyward."
      },
      {
        name: "Historic District of Old Québec",
        lat: 46.8122,
        lon: -71.2049,
        kind: "heritage",
        state: "Québec",
        tagline: "North America’s only walled city north of Mexico atop Cap Diamant",
        detail: "Cobblestone 17th-century lanes, limestone bastions, and turret-crowned Château Frontenac overlook the broad St. Lawrence River."
      },
      {
        name: "Hopewell Rocks, Bay of Fundy",
        lat: 45.8180,
        lon: -64.5764,
        kind: "natural",
        state: "New Brunswick",
        tagline: "Flowerpot sandstone sea stacks carved by Earth’s highest ocean tides",
        detail: "Visitors can walk across the ocean floor at low tide and kayak past the same spruce-topped rock towers six hours later when tides surge up to 16 meters."
      },
      {
        name: "L’Anse aux Meadows Viking Settlement",
        lat: 51.5958,
        lon: -55.5333,
        kind: "heritage",
        state: "Newfoundland and Labrador",
        tagline: "1,000-year-old Norse turf halls marking earliest European landing in the Americas",
        detail: "Excavated timber-framed sod longhouses and an iron bloomery confirm Leif Erikson’s Vinland voyages around 1021 CE."
      },
      {
        name: "SGang Gwaay (Haida Gwaii)",
        lat: 52.0956,
        lon: -131.2206,
        kind: "culture",
        state: "British Columbia",
        tagline: "Misty Pacific rainforest island preserving monumental carved Haida cedar poles",
        detail: "Guarded by Haida Watchmen, ancient memorial poles and cedar longhouse beams stand overlooking the wild Hecate Strait as a UNESCO cultural treasure."
      }
    ]
  },

  CR: {
    endonym: "Costa Rica",
    romanizedEndonym: "Costa Rica",
    biome: "tropical",
    biomeLabel: "Monteverde Cloud Forests, Volcanic Cones & Twin-Ocean Coral Reefs",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Chibchan)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Bribri, Cabécar, Maleku, Ngäbe & Limonese Mekatelyu Creole",
    greeting: {
      native: "¡Pura Vida! ¡Bienvenidos a Costa Rica!",
      phraseNative: "¡Pura Vida! Exploremos los bosques nubosos y las marimbas de Costa Rica.",
      romanized: "¡Pura Vida! ¡Bienvenidos a Costa Rica!",
      english: "Pure Life! Welcome to explore the cloud forests and marimbas of Costa Rica.",
      langTag: "es-MX",
      languageName: "Costa Rican Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "guanacaste_marimba",
        name: "Marimba Guanacasteca",
        family: "Wooden-Bar Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Costa Rica’s national instrument—a buzzing rosewood marimba lighting up Guanacaste fiestas.",
        scholarNote: "Equipped with resonant hollow wooden boxes or gourds fitted with thin vibrating spider-egg or pig-bladder membranes (charleo), Guanacaste marimbas propel the beloved national dance, El Punto Guanacasteco."
      },
      {
        id: "quijongo_bow",
        name: "Quijongo (Costa Rican Musical Bow)",
        family: "Resonated Musical Bow (Chordophone)",
        voiceType: "berimbau",
        shortDesc: "A rare single-string arched wooden bow with a gourd resonator struck with a slender stick.",
        scholarNote: "Descending from Central African musical bows brought to Guanacaste during the colonial era, the quijongo player opens and closes the central jícara gourd chamber by hand to sculpt singing harmonic overtones."
      },
      {
        id: "limon_calypso_guitar",
        name: "Limón Calypso Guitar & Ukulele",
        family: "Plucked Strings (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm Caribbean string accompaniment telling coastal tales in Limonese Mekatelyu Creole.",
        scholarNote: "Pioneered by iconic Limón composer Walter Ferguson, Costa Rica’s Caribbean calypso blends acoustic guitar, banjo, and homemade washtub bass into witty, sunlit ballads of coastal life."
      }
    ],
    wonder: {
      animal: "Three-Toed Sloth, Red-Eyed Tree Frog & Resplendent Quetzal",
      dish: "Gallo Pinto Spiced Rice & Beans, Casado Platter & Chorreado Mountain Coffee",
      landmark: "Arenal Volcano, Monteverde Cloud Forest & Diquís Stone Spheres",
      unesco: "Precolumbian Chiefdom Settlements with Stone Spheres of the Diquís, Cocos Island & Guanacaste",
      festival: "Fiestas de Palmares, Día de las Mascaradas & Limón Roots Carnival",
      contribution: "Abolished its standing army in 1948 to fund schools and nature parks, nearly 100% renewable power grid, and safeguarding over 5% of Earth’s biodiversity",
      explorerFact: "Even though Costa Rica covers just 0.03% of Earth’s land, it shelters MORE THAN 5% of all living species on the entire planet—and it abolished its military in 1948 to invest directly in teachers and rainforests!",
      navigatorSummary: "Stretching between the Caribbean Sea and Pacific Ocean across misty cloud-forest ridges, turtle-nesting lagoons, and emerald volcanoes, Costa Rica turned reforestation and peaceful ‘Pura Vida’ stewardship into a global beacon.",
      scholarNote: "Costa Rica bridges Mesoamerican and South American Chibchan spheres: its southern Diquís Delta preserves mysterious nearly perfect pre-Columbian granodiorite stone spheres carved up to two meters wide, while modern culture fuses Guanacaste marimba and quijongo bows with Afro-Caribbean Limón calypso.",
      flagStory: "Symmetric bands of deep blue (sky and opportunity), white (peace and wisdom), and a double-width crimson center stripe (warmth and courage) echo Costa Rica’s 1848 republican ideals."
    },
    landmarks: [
      {
        name: "Arenal Volcano National Park",
        lat: 10.4626,
        lon: -84.7032,
        kind: "natural",
        state: "Alajuela",
        tagline: "Symmetrical emerald stratovolcano towering over rainforest hot springs",
        detail: "Rising 1,633 meters beside glassy Lake Arenal, its lava trails and geothermal rivers host toucans, howler monkeys, and coatis."
      },
      {
        name: "Monteverde Cloud Forest Reserve",
        lat: 10.3025,
        lon: -84.7936,
        kind: "wildlife",
        state: "Puntarenas",
        tagline: "Mist-draped Continental Divide canopy hung with orchids and suspension bridges",
        detail: "Over 2,500 plant species and shimmering Resplendent Quetzals thrive in this high-altitude evergreen cloud forest straddling the Pacific and Caribbean watersheds."
      },
      {
        name: "Diquís Stone Spheres (Finca 6)",
        lat: 8.9125,
        lon: -83.4783,
        kind: "heritage",
        state: "Puntarenas",
        tagline: "Enigmatic pre-Columbian polished stone spheres aligned in ceremonial plazas",
        detail: "Carved by Chibchan-speaking ancestors between 500 and 1500 CE without metal tools, these UNESCO-listed spheres reach over 15 tons and near-perfect roundness."
      },
      {
        name: "Tortuguero Sea Turtle Canals",
        lat: 10.5419,
        lon: -83.5025,
        kind: "wildlife",
        state: "Limón",
        tagline: "Car-free rainforest waterways guarding the Western Hemisphere’s premier Green Sea Turtle nesting beach",
        detail: "Navigable only by boat or small aircraft, Tortuguero’s black-sand shores welcome tens of thousands of nesting marine turtles each summer."
      },
      {
        name: "Manuel Antonio Coastal Rainforest",
        lat: 9.3923,
        lon: -84.1369,
        kind: "natural",
        state: "Puntarenas",
        tagline: "White-sand crescent coves where rainforest sloths and capuchins meet Pacific surf",
        detail: "Though Costa Rica’s smallest national park, its forested headlands harbor extraordinary concentrations of sloths, squirrel monkeys, and coral tidepools."
      }
    ]
  },

  CU: {
    endonym: "Cuba",
    romanizedEndonym: "Cuba",
    biome: "island",
    biomeLabel: "Limestone Mogote Valleys, Coral Keys & Pastel Colonial Plazas",
    languageFamily: "Indo-European (Romance) with Taíno & West African Lexical Heritage",
    officialLanguage: "Spanish",
    indigenousLanguage: "Taíno Lexical Heritage (Huracán, Hamaca, Canoa) & Afro-Cuban Lucumí Ceremonial Liturgical Speech",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Cuba!",
      phraseNative: "¡Hola! Sintamos el ritmo del tres cubano, el son y la historia de Cuba.",
      romanized: "¡Hola! ¡Bienvenidos a Cuba!",
      english: "Hello! Welcome to feel the rhythm of the Cuban tres, son, and heritage of Cuba.",
      langTag: "es-MX",
      languageName: "Cuban Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "tres_cubano",
        name: "Tres Cubano",
        family: "Plucked Three-Course Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Cuba’s bright, metallic-ringing six-string guitar grouped in three doubled pairs that defines son cubano.",
        scholarNote: "Born in eastern Oriente province, the tres cubano pairs three doubled metal string courses tuned to a sparkling open triad, driving the interlocking syncopated ‘guajeo’ ostinatos at the core of son, changüí, and salsa."
      },
      {
        id: "cuban_bongos_bata",
        name: "Bongos & Batá Drums",
        family: "Paired & Double-Headed Hand Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Twin wooden hand drums invented in eastern Cuba alongside sacred talking batá percussion.",
        scholarNote: "Bongos emerged in late-19th-century Oriente changüí ensembles—pairing the crisp high macho and warm hembra—while hourglass two-headed Yoruba-derived batá drums (iyá, itótele, okónkolo) converse in tonal speech rhythms."
      },
      {
        id: "cuban_claves_marimbula",
        name: "Claves & Marímbula Bass Box",
        family: "Wooden Concussion Sticks & Giant Lamellophone (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Two resonant rosewood sticks striking the sacred five-beat clave over a thumb-plucked wooden bass box.",
        scholarNote: "Every Cuban dance style—from rumba guaguancó to mambo and Latin jazz—organizes its phrasing around the asymmetric 3-2 or 2-3 wooden clave pattern, historically anchored in rural changüí by the giant seated marímbula."
      }
    ],
    wonder: {
      animal: "Bee Hummingbird (Smallest Bird on Earth) & Cuban Trogon (Tocororo)",
      dish: "Ropa Vieja Slow-Braised Beef, Moros y Cristianos Rice & Crispy Tostones Plantains",
      landmark: "Old Havana Plazas, Viñales Limestone Valley & Colonial Trinidad",
      unesco: "Old Havana and its Fortification System, Trinidad, Viñales Valley & UNESCO Cuban Rumba",
      festival: "Carnaval de Santiago de Cuba & Havana International Jazz Plaza",
      contribution: "Son cubano, mambo, cha-cha-chá, danzón, the five-beat clave blueprint of global salsa, and world-renowned classical ballet",
      explorerFact: "Cuba is the ONLY home of the Bee Hummingbird—the smallest bird in the entire world, measuring just five centimeters long and weighing less than a single dime!",
      navigatorSummary: "The largest island in the Caribbean sweeps from dramatic emerald limestone domes in Viñales and pastel Baroque squares in Havana and Trinidad to coral keys and the forested Sierra Maestra peaks.",
      scholarNote: "Cuba forged one of the modern world’s most influential musical crucibles: Bantu-Kongo rumba, Yoruba Lucumí batá polyrhythms, and Spanish décima poetry converged in Oriente and Havana to give birth to son, bolero, mambo, cha-cha-chá, and Afro-Cuban jazz.",
      flagStory: "Designed in 1849 as ‘La Estrella Solitaria,’ three deep blue stripes evoke Cuba’s historic departments, two white stripes honor civic purity, and a crimson triangle holds a bright lone star of independence."
    },
    landmarks: [
      {
        name: "Old Havana (La Habana Vieja)",
        lat: 23.1367,
        lon: -82.3589,
        kind: "heritage",
        state: "La Habana",
        tagline: "Sun-drenched Baroque plazas, stone fortresses, and Malecón seawall",
        detail: "Founded in 1519, Havana’s UNESCO-listed historic core weaves coral-stone cathedrals, colonnaded courtyards, and open-air son music venues."
      },
      {
        name: "Viñales Valley Mogotes",
        lat: 22.6156,
        lon: -83.7158,
        kind: "natural",
        state: "Pinar del Río",
        tagline: "Towering sheer-sided Jurassic limestone domes rising from crimson valleys",
        detail: "Known as mogotes, these jungle-crowned karst towers shelter cave rivers and traditional ox-plowed farming terraces."
      },
      {
        name: "Colonial Trinidad & Valley of the Sugar Mills",
        lat: 21.8022,
        lon: -79.9844,
        kind: "heritage",
        state: "Sancti Spíritus",
        tagline: "Pastel terracotta rooftops, cobblestone alleys, and Escambray mountain backdrop",
        detail: "Preserved like a living 18th-century museum, Trinidad’s Casa de la Música stone steps fill nightly with live tres guitar and salsa dancers."
      },
      {
        name: "Castillo de San Pedro de la Roca (El Morro)",
        lat: 19.9681,
        lon: -75.8700,
        kind: "heritage",
        state: "Santiago de Cuba",
        tagline: "Cliff-hugging Renaissance stone citadel guarding Cuba’s musical eastern capital",
        detail: "Designed by Italian military engineer Giovanni Battista Antonelli in 1638, its tiered bastions command the dramatic bay entrance of Santiago de Cuba."
      },
      {
        name: "Ciénaga de Zapata Biosphere Reserve",
        lat: 22.3500,
        lon: -81.1833,
        kind: "wildlife",
        state: "Matanzas",
        tagline: "Caribbean’s largest intact wetland sheltering Bee Hummingbirds and Cuban crocodiles",
        detail: "Crystal-clear flooded limestone cenotes, sawgrass marshes, and coral walls sustain over 175 bird species including endemic trogons and todies."
      }
    ]
  },

  DM: {
    endonym: "Dominica",
    romanizedEndonym: "Dominica",
    biome: "island",
    biomeLabel: "Volcanic Cloud Peaks, Boiling Crater Lakes & 365 Emerald Rivers",
    languageFamily: "Indo-European (Germanic), French-based Creole & Arawakan",
    officialLanguage: "English",
    indigenousLanguage: "Dominican Kwéyòl (Antillean Creole) & Kalinago (Waitukubuli — Caribbean’s Largest Indigenous Territory)",
    greeting: {
      native: "Bonjou! Welcome to Waitukubuli — Dominica!",
      phraseNative: "Bonjou! Sa ka fèt? Come explore the rainforests, waterfalls, and Jing Ping music of Dominica!",
      romanized: "Bonjou! Sa ka fèt? Come explore the rainforests, waterfalls, and Jing Ping music of Dominica!",
      english: "Good day! How are you? Come explore the rainforests, waterfalls, and Jing Ping music of Dominica!",
      langTag: "en-US",
      languageName: "Dominican English & Kwéyòl"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "jing_ping_accordion",
        name: "Jing Ping Accordion",
        family: "Free-Reed Bellows Instrument (Aerophone)",
        voiceType: "accordion",
        shortDesc: "The spirited button accordion at the soul of Dominica’s traditional village Jing Ping bands.",
        scholarNote: "Driving traditional quadrille, bélé, and heel-and-toe folk dances across rural parishes, the Jing Ping accordion leads an ensemble anchored by the tanbou drum, metallic gwaj scraper, and blown bamboo boom-boom bass tube."
      },
      {
        id: "tambou_lapo_kabwit",
        name: "Tambou Lapo Kabwit & Bwa-Bwa Bamboo",
        family: "Goatskin Drum & Concussion Bamboo (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Resonant goatskin bélé drums and clacking bamboo sticks driving Kwéyòl storytelling dances.",
        scholarNote: "Played astride a tilted rum-barrel drum with heel pressure altering pitch, the lapo kabwit converses directly with lead chantwèl singers and striking bwa-bwa bamboo sticks in Afro-Dominican bélé gatherings."
      },
      {
        id: "dominica_steelpan",
        name: "Steelpan & Bouyon Rhythms",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Sparkling steelpan melodies harmonizing with Dominica’s homegrown Bouyon carnival energy.",
        scholarNote: "Blending traditional Jing Ping accordion syncopations with pulsating electronic and steelband grooves, Dominica created Bouyon—a high-energy sound that swept festivals across the Eastern Caribbean."
      }
    ],
    wonder: {
      animal: "Sisserou Imperial Amazon Parrot (National Bird) & Resident Sperm Whales",
      dish: "Callaloo Dasheen-Leaf Soup, Mountain Crab Back, Roasted Breadfruit & Cocoa Tea",
      landmark: "Boiling Lake Volcanic Crater, Trafalgar Twin Falls & Kalinago Territory",
      unesco: "Morne Trois Pitons National Park (Volcanic Rainforest & Boiling Lake)",
      festival: "World Creole Music Festival & Mas Domnik Carnival",
      contribution: "Waitukubuli National Trail (Caribbean’s longest hiking trail), world’s first Sperm Whale Marine Reserve, Kalinago dugout canoe craft, and Bouyon music",
      explorerFact: "Nicknamed the ‘Nature Island of the Caribbean,’ Dominica holds the world’s second-largest boiling volcanic lake—heated by magma underneath—and is one of the only places on Earth with a year-round resident family of sperm whales!",
      navigatorSummary: "Known to its Indigenous Kalinago people as Waitukubuli (‘Tall Is Her Body’), Dominica thrusts nine active volcanic peaks straight out of the deep Caribbean Sea, cloaked in unbroken cloud forests, 365 rivers, and steaming fumaroles.",
      scholarNote: "Dominica’s steep volcanic relief preserved the Eastern Caribbean’s largest surviving Indigenous Kalinago community—masters of larouma reed basketry and gommier-tree dugout canoe building—alongside a vibrant Kwéyòl musical heritage spanning bélé, cadence-lypso, Jing Ping, and Bouyon.",
      flagStory: "One of only TWO national flags on Earth containing purple (via the rare royal-purple breast feathers of the endangered Sisserou Parrot!), set inside ten emerald stars and a tri-colored yellow-black-white cross on lush rainforest green."
    },
    landmarks: [
      {
        name: "Boiling Lake, Morne Trois Pitons",
        lat: 15.3183,
        lon: -61.2947,
        kind: "natural",
        state: "Saint Patrick",
        tagline: "60-meter-wide steaming blue-grey flooded volcanic fumarole",
        detail: "Reached by a thrilling trek through the Valley of Desolation, this churning geothermal cauldron stays near 90°C at its margins."
      },
      {
        name: "Trafalgar Twin Waterfalls",
        lat: 15.3186,
        lon: -61.3489,
        kind: "natural",
        state: "Saint George",
        tagline: "Paired ‘Father’ and ‘Mother’ cascades plunging beside warm sulfur springs",
        detail: "Fed by high rainforest peaks above the Roseau Valley, two dramatic side-by-side waterfalls thunder into moss-draped boulder pools."
      },
      {
        name: "Emerald Pool Rainforest Grotto",
        lat: 15.3983,
        lon: -61.3125,
        kind: "natural",
        state: "Saint David",
        tagline: "Sun-dappled 12-meter cascade falling into a glowing jade basalt basin",
        detail: "Encircled by giant tree ferns and wild philodendrons inside Morne Trois Pitons UNESCO Park, dappled canopy light turns the mineral pool luminous green."
      },
      {
        name: "Kalinago Barana Autê Cultural Village",
        lat: 15.4950,
        lon: -61.2580,
        kind: "culture",
        state: "Kalinago Territory",
        tagline: "Atlantic cliffside living heritage village of the Caribbean’s First Peoples",
        detail: "Perched overlooking wind-carved volcanic rocks on Dominica’s east coast, Kalinago artisans demonstrate cassava baking, basket weaving, and carved canoe craftsmanship."
      }
    ]
  },

  DO: {
    endonym: "República Dominicana",
    romanizedEndonym: "República Dominicana",
    biome: "island",
    biomeLabel: "3,000-Meter Caribbean Peaks, Amber Coasts & Humpback Whale Bays",
    languageFamily: "Indo-European (Romance) with Taíno Heritage",
    officialLanguage: "Spanish",
    indigenousLanguage: "Taíno Arawakan Heritage (Quisqueya, Barbacoa, Bohío, Hamaca, Casabe)",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a República Dominicana!",
      phraseNative: "¡Hola! ¡Qué lo qué! Disfrutemos el merengue, la bachata y la historia de Quisqueya.",
      romanized: "¡Hola! ¡Bienvenidos a República Dominicana!",
      english: "Hello! Welcome to enjoy the merengue, bachata, and heritage of the Dominican Republic.",
      langTag: "es-MX",
      languageName: "Dominican Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "dominican_tambora_guira",
        name: "Tambora & Güira (Merengue Rhythm Duo)",
        family: "Double-Headed Drum & Metal Scraper (Membranophone / Idiophone)",
        voiceType: "bodhran",
        shortDesc: "The unmistakable kinetic heartbeat of UNESCO-listed Dominican Merengue.",
        scholarNote: "Slung horizontally across the lap, the two-headed goatskin tambora is struck simultaneously with a bare hand and wooden stick while the brushed perforated steel güira adds shimmering sixteenth-note lift—bridging African drum talk and Taíno gourd scraping."
      },
      {
        id: "merengue_accordion",
        name: "Merengue Típico Button Accordion",
        family: "Free-Reed Bellows Instrument (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Lightning-fast Cibao valley button accordion spinning joyous melodies over merengue típico.",
        scholarNote: "Arriving via 19th-century maritime trade into Puerto Plata and the fertile Cibao highlands, the two-row diatonic button accordion replaced earlier stringed cuatro/tiple lutes to define ‘perico ripiao’ merengue típico."
      },
      {
        id: "bachata_requinto_guitar",
        name: "Bachata Requinto Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Crystalline singing lead guitar arpeggios defining UNESCO-honored Dominican Bachata.",
        scholarNote: "Born in working-class neighborhoods of Santo Domingo during the 1960s, Bachata weaves poignant high-register requinto guitar filigree over interlocking bongo rolls, güira shimmer, and bolero-inspired romance."
      }
    ],
    wonder: {
      animal: "Palmchat (Cigua Palmera — National Bird) & Humpback Whales of Samaná Bay",
      dish: "La Bandera (Rice, Stewed Red Beans & Braised Meat), Mangú Plantains & Sancocho",
      landmark: "Colonial Zone of Santo Domingo, Pico Duarte & Samaná Whale Sanctuary",
      unesco: "Colonial City of Santo Domingo, UNESCO Merengue & UNESCO Bachata Music and Dance",
      festival: "Carnaval Dominicano (La Vega Diablos Cojuelos) & Santo Domingo Merengue Festival",
      contribution: "UNESCO-listed Merengue and Bachata music, sole natural source of ocean-blue Larimar gemstone, prehistoric amber fossils, and baseball legends",
      explorerFact: "The Dominican Republic is the ONLY place on Planet Earth where the rare turquoise gemstone Larimar is found—and every winter thousands of humpback whales swim to warm Samaná Bay to sing and raise their calves!",
      navigatorSummary: "Occupying the eastern two-thirds of mountainous Hispaniola, the Dominican Republic rises to Pico Duarte—the highest summit in the entire Caribbean—while descending to golden amber coasts, limestone karst islets, and the oldest European-built stone city in the Americas.",
      scholarNote: "Both of the Dominican Republic’s iconic musical traditions—driving, festive Merengue (tambora, güira, accordion) and lyrical guitar-led Bachata—are enshrined on UNESCO’s Intangible Cultural Heritage list, alongside centuries-old Congo drum Brotherhoods of Villa Mella.",
      flagStory: "A radiant white cross symbolizing redemption divides alternating quarters of ultramarine blue (liberty) and vermilion red (courage), displaying at its center the national coat of arms—the only national flag bearing an open Bible."
    },
    landmarks: [
      {
        name: "Colonial City of Santo Domingo",
        lat: 18.4735,
        lon: -69.8835,
        kind: "heritage",
        state: "Distrito Nacional",
        tagline: "First European stone cathedral, university, and paved streets in the Americas",
        detail: "Founded in 1498 along the Ozama River, its coral-limestone Calle Las Damas and Alcázar de Colón preserve half a millennium of Atlantic history."
      },
      {
        name: "Pico Duarte",
        lat: 19.0231,
        lon: -70.9981,
        kind: "natural",
        state: "Cordillera Central",
        tagline: "3,098-meter pine-cloaked roof of the entire Caribbean Sea",
        detail: "Soaring above misty cloud forests where night temperatures can dip below freezing, Pico Duarte anchors the river headwaters of Hispaniola."
      },
      {
        name: "Samaná Bay Humpback Sanctuary",
        lat: 19.1667,
        lon: -69.3333,
        kind: "wildlife",
        state: "Samaná",
        tagline: "Warm sheltered winter nursery for North Atlantic singing humpback whales",
        detail: "From January to March, breaching whales perform acoustic courtships across this palm-fringed peninsula’s deep turquoise waters."
      },
      {
        name: "Los Haitises National Park",
        lat: 19.0667,
        lon: -69.5833,
        kind: "heritage",
        state: "Samaná / Monte Plata",
        tagline: "Emerald karst mogote islands sheltering ancient Taíno cave pictographs",
        detail: "Boat channels wind through red mangrove labyrinths to limestone sea caverns painted with centuries-old Taíno owls, turtles, and ancestral motifs."
      },
      {
        name: "Bahía de las Águilas, Jaragua Park",
        lat: 17.8480,
        lon: -71.6370,
        kind: "natural",
        state: "Pedernales",
        tagline: "Eight-kilometer untouched ivory-sand bay in a UNESCO Biosphere Reserve",
        detail: "Backed by dry cactus scrubland and coral cliffs, this pristine southwestern cove shelters nesting Hawksbill turtles and Hispaniolan rhinoceros iguanas."
      }
    ]
  },

  GD: {
    endonym: "Grenada",
    romanizedEndonym: "Grenada",
    biome: "island",
    biomeLabel: "Volcanic Crater Lakes, Fragrant Nutmeg Hills & Underwater Reef Galleries",
    languageFamily: "Indo-European (Germanic), English Creole & Antillean Kwéyòl",
    officialLanguage: "English",
    indigenousLanguage: "Grenadian Creole English, Antillean Kwéyòl & Kalinago Heritage (Camahogne)",
    greeting: {
      native: "Welcome to Grenada, the Spice Isle!",
      phraseNative: "Good day! Come smell the nutmeg groves and hear the steelpans and Big Drum of Grenada!",
      romanized: "Good day! Come smell the nutmeg groves and hear the steelpans and Big Drum of Grenada!",
      english: "Good day! Come smell the nutmeg groves and hear the steelpans and Big Drum of Grenada!",
      langTag: "en-US",
      languageName: "Grenadian English & Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "grenada_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Brilliant melodic steel orchestras ringing through St. George’s amphitheater-like bay during Spicemas.",
        scholarNote: "Grenada’s vibrant steelband scene culminates each August in Spicemas Panorama, where community orchestras arrange lush island harmonies across gleaming chrome tenor, double-guitar, and cello steelpans."
      },
      {
        id: "carriacou_big_drum",
        name: "Carriacou Big Drum (Boulà & Cutta)",
        family: "Keg-Shell Hand Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Three goatskin rum-keg drums anchoring the ancestral Nation Dance of sister island Carriacou.",
        scholarNote: "Uniquely preserving named West and Central African ‘Nation’ lineages—Cromanti, Igbo, Manding, Temne, Arada, and Kongo—two steady boulà drums support the improvising cutta lead drum and rattling chak-chak gourds."
      },
      {
        id: "shac_shac_parang_guitar",
        name: "Shac-Shac Maracas & Carriacou Parang Guitar",
        family: "Plucked Strings & Gourd Shakers (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Lively acoustic guitar, cuatro, and seed-filled shac-shac gourds enlivening festive December Parang serenades.",
        scholarNote: "During Carriacou’s beloved Christmas Parang Festival, acoustic string bands stroll house-to-house trading improvised satirical verses over bright four-beat rhythms."
      }
    ],
    wonder: {
      animal: "Critically Rare Grenada Dove (National Bird) & Leatherback Sea Turtle",
      dish: "Oil Down (Breadfruit, Callaloo & Coconut Milk One-Pot) & Fresh Nutmeg Ice Cream",
      landmark: "Molinere Underwater Sculpture Park, St. George’s Carenage & Grand Etang Crater",
      unesco: "Historic St. George’s Volcanic Amphitheatre Harbour & Carriacou Traditional Boatbuilding",
      festival: "Spicemas Carnival (Jab Jab J’ouvert) & Carriacou Maroon and String Band Festival",
      contribution: "World’s first Underwater Sculpture Park (artificial coral reef art), premier nutmeg & fine single-origin chocolate craftsmanship, and wooden sloop boatbuilding",
      explorerFact: "Known as the ‘Spice Isle’ because its volcanic hills perfume the air with nutmeg, cinnamon, clove, and cacao, Grenada also built the world’s VERY FIRST Underwater Sculpture Park—now blossoming into a real coral reef!",
      navigatorSummary: "Spanning volcanic Grenada plus the tranquil Grenadine islands of Carriacou and Petite Martinique, this fragrant Windward nation pairs horseshoe-shaped St. George’s Harbour with mist-wrapped crater lakes, organic chocolate estates, and living maritime traditions.",
      scholarNote: "Grenada’s cultural richness stands out in Carriacou’s centuries-old Big Drum Nation Dance and windward wooden-sloop boatbuilding passed down from Scottish and African shipwrights, alongside Grenada’s dramatic August Spicemas Jab Jab masquerade.",
      flagStory: "Red borders hold six golden stars for Grenada’s six mainland parishes around a central star for Carriacou and Petite Martinique, framing golden-sunshine and emerald-land triangles—with a painted nutmeg pod shining proudly on the left!"
    },
    landmarks: [
      {
        name: "Molinere Underwater Sculpture Park",
        lat: 12.0836,
        lon: -61.7658,
        kind: "culture",
        state: "Saint George",
        tagline: "World’s first submerged sculpture gallery regenerating a living coral reef",
        detail: "Created by sculptor Jason deCaires Taylor in 2006, 75+ pH-neutral concrete figures including ‘Vicissitudes’ invite reef sponges, corals, and parrotfish to thrive."
      },
      {
        name: "Grand Etang Crater Lake",
        lat: 12.0975,
        lon: -61.6967,
        kind: "natural",
        state: "Saint Andrew",
        tagline: "Cobalt volcanic caldera lake nestled 530 meters high in emerald cloud forest",
        detail: "Encircled by hiking trails inhabited by introduced Mona monkeys and hummingbirds, this extinct crater crowns Grenada’s central spine."
      },
      {
        name: "Historic Carenage Harbour, St. George’s",
        lat: 12.0528,
        lon: -61.7514,
        kind: "heritage",
        state: "Saint George",
        tagline: "Horseshoe volcanic-caldera port lined with pastel Georgian stone warehouses",
        detail: "Widely celebrated as the Caribbean’s most picturesque harbor, its hillside staircases climb past terracotta roofs to Fort George."
      },
      {
        name: "Annandale Waterfall & Belmont Spice Groves",
        lat: 12.0889,
        lon: -61.7167,
        kind: "natural",
        state: "Saint George",
        tagline: "Elephant-ear fern grotto tumbling into clear mountain waters near nutmeg farms",
        detail: "Cool volcanic streams plunge 10 meters down mossy rock walls surrounded by cocoa pods, wild ginger lilies, and fragrant spice plantations."
      }
    ]
  },

  GT: {
    endonym: "Guatemala",
    romanizedEndonym: "Guatemala",
    biome: "tropical",
    biomeLabel: "37 Highland Volcanoes, Glassy Caldera Lakes & Ancient Petén Jungle",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Mayan)",
    officialLanguage: "Spanish",
    indigenousLanguage: "K’iche’, Q’eqchi’, Kaqchikel, Mam & 18+ Other Living Maya Languages (plus Garifuna & Xinka)",
    greeting: {
      native: "¡Hola! Saqarik — ¡Bienvenidos a Guatemala!",
      phraseNative: "¡Hola! Saqarik! Descubramos los volcanes, textiles mayas y la marimba de Guatemala.",
      romanized: "¡Hola! Saqarik! Descubramos los volcanes, textiles mayas y la marimba de Guatemala.",
      english: "Hello! Good morning (K’iche’ Maya)! Let’s discover the volcanoes, Maya textiles, and marimba of Guatemala.",
      langTag: "es-MX",
      languageName: "Guatemalan Spanish & K’iche’ Maya"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "marimba_doble_guatemala",
        name: "Marimba Doble (Chromatic Hormigo Marimba)",
        family: "Wooden-Bar Percussion Orchestra (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Guatemala’s beloved national symbol—a grand chromatic rosewood marimba played by up to seven musicians at once.",
        scholarNote: "Expanded in Quetzaltenango in 1894 by Sebastián Hurtado into a full two-tier piano-like keyboard crafted from resonant hormigo wood with buzzing tela membranes, the marimba doble sounds across highland plazas and symphony halls alike."
      },
      {
        id: "chirimia_maya_flute",
        name: "Chirimía & Maya Clay Flute (Xul)",
        family: "Reed & Cane/Clay Wind (Aerophone)",
        voiceType: "flute",
        shortDesc: "Piercing festival reed oboes and ancient Maya cane flutes accompanying masked highland dances.",
        scholarNote: "Paired with wooden tun slit-drums during Cofradía processions in Chichicastenango and Antigua, the chirimía and xul flute preserve ceremonial soundscapes bridging pre-Columbian Maya ritual and Baroque village fiestas."
      },
      {
        id: "guatemalan_tun_guitar",
        name: "Tun Slit Drum & Highland Folk Guitar",
        family: "Hollowed-Log Idiophone & Plucked Strings (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm highland string ensembles and sacred carved Maya slit drums anchoring traditional sones.",
        scholarNote: "From Rabinal Achí’s UNESCO-inscribed Maya dance-drama (led by the ancestral two-tongued wooden tun drum) to soulful acoustic guitar sones, Guatemalan music radiates deeply rooted community memory."
      }
    ],
    wonder: {
      animal: "Resplendent Quetzal (National Bird), Jaguar & Howler Monkey",
      dish: "Pepián Roasted-Seed Stew, Kak’ik Turkey Broth & Hand-Patted Nixtamal Tortillas",
      landmark: "Tikal Maya Pyramids, Lake Atitlán Volcanoes & Colonial Antigua",
      unesco: "Tikal National Park, Antigua Guatemala, Quiriguá Park & Tak’alik Ab’aj",
      festival: "Antigua Semana Santa Sawdust Carpets & Sumpango Giant Kite Festival",
      contribution: "22 living Maya languages, dazzling backstrap-loom huipil textiles, chromatic marimba doble innovation, and high-altitude shade-grown coffee",
      explorerFact: "Guatemala’s emerald-and-crimson national bird—the Resplendent Quetzal—grows glittering tail feathers almost a full meter long, and every November towns fly hand-painted tissue-paper kites wider than a whole house!",
      navigatorSummary: "Crowned by 37 dramatic volcanoes encircling sapphire Lake Atitlán and descending northward into the vast emerald Petén jungle where towering Maya limestone pyramids pierce the mist, Guatemala is the vibrant living heartland of Maya civilization.",
      scholarNote: "Home to over twenty distinct Maya ethnolinguistic communities—each identifiable by intricate geometric backstrap-loom huipil weaving encoding cosmology and local ecology—Guatemala unites Classic Maya astronomy at Tikal with the virtuoso chromatic marimba doble tradition.",
      flagStory: "Two luminous sky-blue vertical bands signify the Pacific Ocean and Caribbean Sea guarding a white field of peace, centered on the coat of arms where a free Resplendent Quetzal perches atop the 1821 scroll of Central American independence."
    },
    landmarks: [
      {
        name: "Tikal National Park Maya Pyramids",
        lat: 17.2220,
        lon: -89.6237,
        kind: "heritage",
        state: "Petén",
        tagline: "70-meter limestone Temple IV rising above roaring howler-monkey rainforest",
        detail: "One of the mightiest kingdoms of the Classic Maya world, Tikal’s Grand Plaza temples and astronomical twin-pyramid complexes emerge directly from lush Petén canopy."
      },
      {
        name: "Lake Atitlán Volcanic Caldera",
        lat: 14.6907,
        lon: -91.2025,
        kind: "natural",
        state: "Sololá",
        tagline: "Deep sapphire crater lake ringed by three towering volcanoes and Tz’utujil & Kaqchikel Maya villages",
        detail: "Formed by an immense prehistoric eruption 84,000 years ago, each shoreline town keeps its own distinct woven textiles and market days."
      },
      {
        name: "Antigua Guatemala",
        lat: 14.5586,
        lon: -90.7295,
        kind: "heritage",
        state: "Sacatepéquez",
        tagline: "Baroque colonial arches framed directly beneath smoking Volcán de Agua",
        detail: "Famed for yellow Santa Catalina Arch, fragrant coffee fincas, and elaborate colored-sawdust alfombra street carpets during Holy Week."
      },
      {
        name: "Semuc Champey Limestone Bridge",
        lat: 15.5333,
        lon: -89.9592,
        kind: "natural",
        state: "Alta Verapaz",
        tagline: "300-meter natural limestone arch holding stepped turquoise forest pools",
        detail: "While the wild Cahabón River rushes invisibly through a cave beneath, tranquil spring-fed travertine pools shimmer bright jade above."
      },
      {
        name: "Pacaya Active Volcano",
        lat: 14.3822,
        lon: -90.6011,
        kind: "natural",
        state: "Escuintla",
        tagline: "Black basalt lava fields with glowing volcanic heat vents overlooking the highlands",
        detail: "One of Central America’s most accessible active volcanoes, letting hikers feel geothermal warmth across sculpted lava ridges."
      }
    ]
  },

  HN: {
    endonym: "Honduras",
    romanizedEndonym: "Honduras",
    biome: "tropical",
    biomeLabel: "Cloud-Forest Cordilleras, Copán Maya Valleys & Bay Islands Coral Reef",
    languageFamily: "Indo-European (Romance), Arawakan (Garifuna) & Misumalpan",
    officialLanguage: "Spanish",
    indigenousLanguage: "Garifuna, Miskito, Lenca, Ch’orti’ Maya, Pech, Tawahka & Tolupan",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Honduras!",
      phraseNative: "¡Hola! Conozcamos las esculturas mayas de Copán, el coral y la música de Honduras.",
      romanized: "¡Hola! ¡Bienvenidos a Honduras!",
      english: "Hello! Welcome to discover the Maya sculptures of Copán, reefs, and music of Honduras.",
      langTag: "es-MX",
      languageName: "Honduran Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "honduran_marimba",
        name: "Marimba Hondureña",
        family: "Wooden-Bar Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Warm hardwood marimba ensembles animating highland Lenca and Mestizo village celebrations.",
        scholarNote: "From western Copán and Intibucá mountain towns to Tegucigalpa plazas, Honduran marimba orchestras perform lively folk dances such as El Candú and El Barreño."
      },
      {
        id: "garifuna_punta_drums",
        name: "Garifuna Punta Drums & Conch Shell",
        family: "Carved Hardwood Drums & Shell Horn (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Electrifying northern coastal drums behind UNESCO-listed Garifuna punta dance and songs.",
        scholarNote: "Anchored across Tela, La Ceiba, and Trujillo since 1797, Honduran Garifuna ensembles propel exuberant punta rhythms with interlocking primero and segunda drums, turtle-shell percussion, and resonant conch blasts."
      },
      {
        id: "honduran_caramba_bow",
        name: "Caramba (Honduran Musical Bow)",
        family: "Resonated Musical Bow (Chordophone)",
        voiceType: "berimbau",
        shortDesc: "A towering two-meter single-string folk bow tapped with a stick to sing warm harmonic melodies.",
        scholarNote: "Standing nearly as tall as its player with a central hollowed gourd resonator resting against the chest, the Honduran caramba bridges rural folkloric dance music in Olancho and Comayagua with historic Afro-Mesoamerican roots."
      }
    ],
    wonder: {
      animal: "Scarlet Macaw (Guara Roja — National Bird) & Whale Shark (Utila)",
      dish: "Warm Griddled Baleadas (Flour Tortillas with Beans & Crema) & Garifuna Machuca Soup",
      landmark: "Sculpted Maya Hieroglyphic Stairway of Copán & Roatán Coral Reefs",
      unesco: "Maya Site of Copán & Río Plátano Biosphere Reserve",
      festival: "Gran Carnaval Internacional de La Ceiba & Guancasco Peace Ceremonies",
      contribution: "Longest carved Maya hieroglyphic text in the Americas (2,000+ glyphs at Copán), Lenca black-and-white geometric pottery, and vibrant Garifuna Punta music",
      explorerFact: "The ancient Maya city of Copán in western Honduras features the LONGEST carved stone inscription in the entire Americas—a giant 63-step temple staircase engraved with more than 2,000 intricate hieroglyphs!",
      navigatorSummary: "Stretching from the Mesoamerican Barrier Reef around Roatán and Utila across lush cloud-forest mountains and the untouched La Mosquitia wilderness to sculpted Classic Maya plazas at Copán, Honduras brims with ecological and artistic treasures.",
      scholarNote: "Copán flourished as the ‘Athens of the Maya World’ under King 18-Rabbit (Waxaklajuun Ub’aah K’awiil) for its three-dimensional high-relief stone portraits, while modern Honduras honors Lenca Guancasco inter-village peace rituals and coastal Garifuna UNESCO song-and-drum heritage.",
      flagStory: "Two turquoise-blue horizontal stripes represent the Caribbean Sea and Pacific Ocean framing peaceful white, centered on five blue five-pointed stars symbolizing the historic hope of Central American brotherhood."
    },
    landmarks: [
      {
        name: "Maya Archaeological Site of Copán",
        lat: 14.8400,
        lon: -89.1408,
        kind: "heritage",
        state: "Copán",
        tagline: "Masterpiece Classic Maya acropolis famous for 3D royal stelae and Scarlet Macaws",
        detail: "Its monumental Hieroglyphic Stairway and Rosalila buried temple showcase the highest refinement of ancient Mesoamerican stone sculpture."
      },
      {
        name: "Roatán & Bay Islands Barrier Reef",
        lat: 16.3292,
        lon: -86.5297,
        kind: "wildlife",
        state: "Islas de la Bahía",
        tagline: "Southern emerald jewel of the Mesoamerican Barrier Reef & Utila Whale Shark waters",
        detail: "Crystal turquoise drop-offs teem with brain corals, spotted eagle rays, and seasonal migrating gentle giant whale sharks."
      },
      {
        name: "Río Plátano Biosphere Reserve",
        lat: 15.7440,
        lon: -84.6750,
        kind: "wildlife",
        state: "Gracias a Dios (La Mosquitia)",
        tagline: "Vast lowland rainforest corridor safeguarding Miskito, Pech, and Tawahka homelands",
        detail: "One of Central America’s last great intact tropical rainforests, sheltering jaguars, harpy eagles, tapirs, and mysterious carved riverside petroglyphs."
      },
      {
        name: "Lake Yojoa Cloud-Forest Basin",
        lat: 14.8667,
        lon: -87.9833,
        kind: "natural",
        state: "Cortés / Santa Bárbara",
        tagline: "Honduras’s largest natural volcanic lake flanked by 2,700-meter mountain parks",
        detail: "Over 400 bird species—more than half of all species in Honduras—gather across its misty wetlands, coffee slopes, and nearby Pulhapanzak Waterfall."
      }
    ]
  },

  HT: {
    endonym: "Ayiti / Haïti",
    romanizedEndonym: "Ayiti",
    biome: "island",
    biomeLabel: "Cloud-Wrapped Citadel Ridges, Karst Waterfalls & Turquoise Coves",
    languageFamily: "French-based Creole (Kreyòl Ayisyen) & Indo-European (Romance)",
    officialLanguage: "Haitian Creole (Kreyòl Ayisyen) & French",
    indigenousLanguage: "Haitian Creole (spoken by ~100% of citizens) & Taíno Heritage (‘Ayiti — Land of High Mountains’)",
    greeting: {
      native: "Bonjou! Byenvini ann Ayiti!",
      phraseNative: "Bonjou! Sak pase? Byenvini nan atizay, istwa ak mizik Ayiti!",
      romanized: "Bonjou! Sak pase? Byenvini nan atizay, istwa ak mizik Ayiti!",
      english: "Good day! What’s happening? Welcome to the art, history, and music of Haiti!",
      langTag: "fr-FR",
      languageName: "Haitian Creole & French"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "rara_bamboo_vaccine",
        name: "Rara Bamboo Vaccine (Vaksen)",
        family: "Single-Note End-Blown Bamboo Trumpet (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Vibrant single-pitch bamboo horns hocketing together into joyful Easter Rara street melodies.",
        scholarNote: "During Lent and Easter week across rural Haiti, Rara marching ensembles blow graduated bamboo vaksen pipes in interlocking hocket patterns while players simultaneously tap rhythmic counter-beats onto the bamboo barrel with a wooden stick."
      },
      {
        id: "haitian_tanbou",
        name: "Tanbou Hand Drum (Manman, Segon & Boula)",
        family: "Hardwood Single-Headed Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Trio of carved hardwood drums whose interlocking voices anchor Haitian storytelling, Vodou, and Rasin music.",
        scholarNote: "Combining West African Dahomey Rada and Central African Kongo Petwo lineages, the large lead manman drum speaks improvisatory rhythmic phrases over the steady foundations of the mid-sized segon and crisp boula."
      },
      {
        id: "kompa_guitar",
        name: "Kompa (Konpa Dirèk) Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Silky, syncopated dance-band guitar grooves popularized across the Caribbean by Nemours Jean-Baptiste.",
        scholarNote: "Created in Port-au-Prince in 1955, Konpa Dirèk weaves buoyant guitar riffs and warm horn harmonies atop Haitian méringue pulse, inspiring French Antillean zouk and global dance floors."
      }
    ],
    wonder: {
      animal: "Hispaniolan Trogon (Kalson Wouj — National Bird) & Rhinoceros Iguana",
      dish: "UNESCO-Listed Soup Joumou (New Year’s Freedom Squash Soup), Crispy Griot & Pikliz",
      landmark: "Citadelle Laferrière Mountaintop Fortress & Sans-Souci Palace",
      unesco: "National History Park — Citadel, Sans-Souci, Ramiers & UNESCO Soup Joumou",
      festival: "Rara Bamboo-Horn Processions & Jacmel Papier-Mâché Carnival",
      contribution: "First independent Black republic and first nation to abolish slavery permanently (1804), radiant Haitian visual art & ironwork, Kompa, and UNESCO Soup Joumou",
      explorerFact: "Haiti’s mighty Citadelle Laferrière crowns a 900-meter mountain peak as the largest fortress in the entire Americas—and every New Year’s Day Haitians share steaming pumpkin Soup Joumou to celebrate winning their freedom in 1804!",
      navigatorSummary: "Named ‘Ayiti’ (‘Land of High Mountains’) by its ancestral Taíno people, Haiti reshaped human history in 1804 as the second independent nation in the Western Hemisphere and radiates world-famous folk painting, hammered-metal Croix-des-Bouquets sculpture, and thrilling street rhythms.",
      scholarNote: "Haitian Creole (Kreyòl Ayisyen) stands as one of the world’s largest and most literary creole languages; musically, Haiti links UNESCO-celebrated ceremonial drumming and bamboo vaksen Rara hocketing with urban méringue, twoubadou acoustic ballads, and Konpa Dirèk.",
      flagStory: "Created at the Congress of Arcahaie in 1803 when Jean-Jacques Dessalines tore the white stripe from the French tricolor, horizontal royal blue and crimson bands celebrate national solidarity around the coat of arms and motto ‘L’Union Fait La Force’ (‘Unity Makes Strength’)."
    },
    landmarks: [
      {
        name: "Citadelle Laferrière",
        lat: 19.5736,
        lon: -72.2439,
        kind: "heritage",
        state: "Nord",
        tagline: "Colossal stone fortress soaring like a ship’s prow atop Mount Bonnet à l’Évêque",
        detail: "Built between 1805 and 1820 by 20,000 freed Haitian artisans with 40-meter walls to safeguard the world’s first independent Black republic."
      },
      {
        name: "Sans-Souci Palace, Milot",
        lat: 19.6047,
        lon: -72.2186,
        kind: "heritage",
        state: "Nord",
        tagline: "Monumental 19th-century royal palace terraced into lush northern foothills",
        detail: "Once featuring grand Baroque staircases, mountain-stream cooling channels beneath marble floors, and sweeping gardens at the gateway to the Citadelle."
      },
      {
        name: "Bassin Bleu Waterfalls, Jacmel",
        lat: 18.2344,
        lon: -72.5964,
        kind: "natural",
        state: "Sud-Est",
        tagline: "Three cobalt-turquoise mineral grotto pools linked by lush limestone cascades",
        detail: "Hidden in the forested hills behind Haiti’s artistic southern port of Jacmel, celebrated for its dazzling papier-mâché Carnival masks."
      },
      {
        name: "Cap-Haïtien Historic Bay & Labadee",
        lat: 19.7592,
        lon: -72.2014,
        kind: "culture",
        state: "Nord",
        tagline: "Gingerbread-balcony colonial avenues overlooking emerald Atlantic mountains",
        detail: "Haiti’s historic northern cultural capital blends colorful pastel ironwork facades with dramatic coastal headlands."
      }
    ]
  },

  JM: {
    endonym: "Jamaica",
    romanizedEndonym: "Jamaica",
    biome: "island",
    biomeLabel: "Misty Blue Mountain Coffee Ridges, Karst Cockpit Hills & Coral Falls",
    languageFamily: "Indo-European (Germanic) & English-based Creole (Jamaican Patois)",
    officialLanguage: "English",
    indigenousLanguage: "Jamaican Patois (Patwa), Maroon Kromanti Heritage & Taíno (‘Xaymaca — Land of Wood and Water’)",
    greeting: {
      native: "Wah gwaan! Welcome to Jamaica!",
      phraseNative: "Wah gwaan! One Love — come feel the Nyabinghi pulse and reggae spirit of Jamaica!",
      romanized: "Wah gwaan! One Love — come feel the Nyabinghi pulse and reggae spirit of Jamaica!",
      english: "How is it going! One Love — come feel the Nyabinghi pulse and reggae spirit of Jamaica!",
      langTag: "en-US",
      languageName: "Jamaican Patois & English"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "nyabinghi_drums",
        name: "Nyabinghi Bass, Funde & Repeater Drums",
        family: "Three-Part Hand Drum Choir (Membranophone)",
        voiceType: "taiko",
        shortDesc: "Deep heartbeat bass, steady funde, and improvising repeater drums anchoring Jamaican roots culture.",
        scholarNote: "Rooted in Maroon and Burru drumming before flowering in Rastafari grounations, the booming double-headed bass (‘heartical’ two-beat pulse), crisp funde, and syncopated akete repeater shaped the rhythmic DNA of reggae."
      },
      {
        id: "reggae_melodica",
        name: "Reggae Melodica & Dub Organ",
        family: "Free-Reed Breath Keyboard (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Haunting breath-blown melodica melodies made legendary across Kingston dub studios by Augustus Pablo.",
        scholarNote: "Transformed from a schoolroom wind keyboard into a spiritual dub icon during the 1970s at King Tubby’s and Black Ark studios, the melodica floats mournful minor phrases through spring reverb and tape delay."
      },
      {
        id: "ska_reggae_guitar",
        name: "Reggae & Ska Skank Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Crisp upbeat chord ‘skanks’ and deep basslines powering ska, rocksteady, and UNESCO-listed Reggae.",
        scholarNote: "From 1960s Studio One horn-laden ska to slower one-drop reggae mastered by Bob Marley and The Wailers, the signature off-beat guitar chop leaves wide breathing space for bass and drum interplay."
      }
    ],
    wonder: {
      animal: "Doctor Bird (Red-Billed Streamertail Hummingbird) & Giant Swallowtail Butterfly",
      dish: "Ackee and Saltfish, Pimento-Wood Jerk Chicken, Festival Dumplings & Blue Mountain Coffee",
      landmark: "Blue and John Crow Mountains, Dunn’s River Terraced Falls & Cockpit Country",
      unesco: "Blue and John Crow Mountains (Maroon Heritage) & UNESCO Reggae Music of Jamaica",
      festival: "Reggae Sumfest (Montego Bay) & Accompong Maroon Treaty Festival",
      contribution: "Ska, rocksteady, UNESCO-listed Reggae, dub studio remixing (blueprint of modern hip-hop and electronic production), and world-record Olympic sprinters",
      explorerFact: "Jamaica is the ONLY country in the entire world whose national flag uses NEITHER red, white, nor blue—and Kingston’s 1970s dub engineers invented the modern remix, changing global music forever!",
      navigatorSummary: "Rising from honey-gold beaches and travertine river cascades to mist-draped Blue Mountain coffee ridges and lush Maroon mountain strongholds, Jamaica exercises an extraordinary cultural reach across music, literature, cuisine, and athletics.",
      scholarNote: "Inscribed by UNESCO both for its Blue and John Crow Mountains Maroon heritage (where Windward and Leeward Maroons preserved freedom and abeng horn signaling) and for Reggae music, Jamaica turned Kingston’s sound-system street dances into a universal voice for justice and peace.",
      flagStory: "Adopted at independence in 1962, a bold golden saltire (sunshine and natural wealth) separates emerald green triangles (hope and fertile mountains) from jet-black triangles honoring creative resilience—summed up as ‘Hardships there are, but the land is green and the sun shineth.’"
    },
    landmarks: [
      {
        name: "Blue and John Crow Mountains",
        lat: 18.0467,
        lon: -76.5789,
        kind: "heritage",
        state: "Portland / Saint Thomas",
        tagline: "2,256-meter misty coffee peaks and historic Windward Maroon Nanny Town sanctuary",
        detail: "Sheltering the Western Hemisphere’s largest butterfly (Giant Swallowtail) and UNESCO-recognized Maroon trails above cloud-wreathed ridges."
      },
      {
        name: "Dunn’s River Terraced Falls",
        lat: 18.4147,
        lon: -77.1375,
        kind: "natural",
        state: "Saint Ann",
        tagline: "180-meter living travertine staircase cascading directly onto a Caribbean beach",
        detail: "Naturally self-rebuilding limestone terraces fed by mineral spring water create shaded jungle pools stepping down to Ocho Rios Bay."
      },
      {
        name: "Kingston Heritage & Bob Marley Museum",
        lat: 18.0196,
        lon: -76.7800,
        kind: "culture",
        state: "Kingston",
        tagline: "UNESCO Creative City of Music and Tuff Gong recording heritage on Hope Road",
        detail: "From Trench Town’s Culture Yard to Kingston’s historic recording studios, these streets birthed ska, rocksteady, dub, reggae, and dancehall."
      },
      {
        name: "Cockpit Country Karst Sanctuary",
        lat: 18.2833,
        lon: -77.6500,
        kind: "wildlife",
        state: "Trelawny",
        tagline: "Dramatic egg-carton limestone dome wilderness and Leeward Maroon homeland",
        detail: "A labyrinth of forested karst sinkholes and underground rivers harboring endemic Jamaican parrots, boas, and centuries-old Maroon communities."
      },
      {
        name: "Negril Seven Mile Beach & Limestone Cliffs",
        lat: 18.3030,
        lon: -78.3380,
        kind: "natural",
        state: "Westmoreland",
        tagline: "Western coral-sand crescent and sunset sea caves overlooking turquoise reefs",
        detail: "Protected by an offshore barrier reef, Negril’s calm turquoise waters meet sculpted volcanic-limestone cliffs along Jamaica’s westernmost headland."
      }
    ]
  },

  KN: {
    endonym: "Saint Kitts and Nevis",
    romanizedEndonym: "Saint Kitts and Nevis",
    biome: "island",
    biomeLabel: "Cloud-Crowned Volcanic Cones, Brimstone Fortresses & Atlantic Sugar Cliffs",
    languageFamily: "Indo-European (Germanic) & English-based Creole",
    officialLanguage: "English",
    indigenousLanguage: "Kittitian & Nevisian Creole (with Kalinago Heritage — Liamuiga ‘Fertile Land’ & Oualie ‘Land of Beautiful Waters’)",
    greeting: {
      native: "Welcome to Saint Kitts and Nevis!",
      phraseNative: "Good day! Come hear the Sugar Mas steelpans and explore twin volcanic islands of Saint Kitts and Nevis!",
      romanized: "Good day! Come hear the Sugar Mas steelpans and explore twin volcanic islands of Saint Kitts and Nevis!",
      english: "Good day! Come hear the Sugar Mas steelpans and explore twin volcanic islands of Saint Kitts and Nevis!",
      langTag: "en-US",
      languageName: "Kittitian & Nevisian English / Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "skn_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Sparkling metallic steelbands ringing across Basseterre’s Independence Square during Sugar Mas.",
        scholarNote: "Youth and community steel orchestras across St. Kitts and Nevis sustain bright Leeward Island arrangements during December–January Sugar Mas Carnival and Nevis’s summer Culturama."
      },
      {
        id: "skn_masquerade_fife",
        name: "Big Drum & Masquerade Fife",
        family: "Transverse Bamboo/Metal Fife & Folk Drum (Aerophone)",
        voiceType: "flute",
        shortDesc: "Spirited high-pitched fife melodies leading peacock-feathered Kittitian Masquerade dancers.",
        scholarNote: "At Sugar Mas and Nevis Culturama, a nimble fife player leads feathered tall-hatted Masquerade dancers through athletic quadrille and wild-indian footwork backed by booming bass drum, snare, and triangle."
      },
      {
        id: "skn_shac_shac_stringband",
        name: "Shac-Shac & Stringband Guitar",
        family: "Plucked Strings & Gourd Rattle (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Acoustic guitars, banjos, and rattling shac-shac gourds powering festive island stringbands.",
        scholarNote: "Traditional Kittitian and Nevisian stringbands bring together acoustic guitar, cuarto/banjo, baha bass pipe, and shac-shac shakers for infectious community folklore performances."
      }
    ],
    wonder: {
      animal: "Brown Pelican (National Bird), Vervet Monkey & Leatherback Sea Turtle",
      dish: "Stewed Saltfish with Spicy Plantains, Coconut Dumplings & Seasoned Breadfruit",
      landmark: "Brimstone Hill Mountaintop Fortress, Mount Liamuiga & Nevis Peak",
      unesco: "Brimstone Hill Fortress National Park (‘Gibraltar of the West Indies’)",
      festival: "Sugar Mas National Carnival (Dec–Jan) & Nevis Culturama Festival",
      contribution: "Smallest sovereign nation in the Western Hemisphere, UNESCO Brimstone Hill masonry, scenic coastal Sugar Train, and Nevis’s Alexander Hamilton birthplace",
      explorerFact: "Saint Kitts and Nevis is the smallest independent country in the ENTIRE Western Hemisphere—and its historic narrow-gauge Sugar Train still rolls right along green ocean cliffs circling St. Kitts!",
      navigatorSummary: "Separated by the sparkling three-kilometer Narrows channel, the twin volcanic peaks of Mount Liamuiga on St. Kitts and cloud-wrapped Nevis Peak rise above verdant sugar-mill valleys, black-and-gold beaches, and monumental 18th-century stone fortifications.",
      scholarNote: "Kalinago petroglyphs carved into dark volcanic boulders at Wingfield Estate predate European arrival, while centuries of Afro-Caribbean resilience shaped iconic Kittitian folklore characters—Mocko Jumbies, Bull, Clowns, and feathered Masquerades—moving to fife, big drum, and stringbands.",
      flagStory: "A bold black diagonal band bordered in gold bears two luminous white stars—representing St. Kitts and Nevis as well as hope and liberty—dividing emerald green (fertile volcanic slopes) from crimson red (the struggle for freedom)."
    },
    landmarks: [
      {
        name: "Brimstone Hill Fortress National Park",
        lat: 17.3461,
        lon: -62.8358,
        kind: "heritage",
        state: "Saint Thomas Middle Island",
        tagline: "Volcanic-basalt citadel perched 240 meters straight above the Caribbean Sea",
        detail: "Constructed over a century by enslaved African stonemasons using dark volcanic rock and coral lime mortar, it is one of the finest preserved colonial forts in the Americas."
      },
      {
        name: "Mount Liamuiga Volcanic Crater",
        lat: 17.3686,
        lon: -62.8022,
        kind: "natural",
        state: "Saint Paul Capisterre",
        tagline: "1,156-meter cloud-forest stratovolcano cradling a misty mile-wide crater",
        detail: "Bearing the indigenous Kalinago name for ‘Fertile Land,’ its steep rainforest trails wind past giant buttress trees and wild orchids."
      },
      {
        name: "Nevis Peak Cloud Forest",
        lat: 17.1528,
        lon: -62.5831,
        kind: "natural",
        state: "Nevis",
        tagline: "985-meter conical volcanic crown nearly always veiled in white trade-wind clouds",
        detail: "Its perpetual cloud cap inspired the island’s name ‘Nuestra Señora de las Nieves’ (‘Our Lady of the Snows’) and feeds mineral hot springs below."
      },
      {
        name: "Wingfield Estate & Carib Petroglyphs",
        lat: 17.3267,
        lon: -62.8000,
        kind: "heritage",
        state: "Old Road Town",
        tagline: "Pre-Columbian Kalinago volcanic rock carvings beside historic rainforest aqueducts",
        detail: "Sacred carved faces and ceremonial figures on mossy river boulders preserve the deep indigenous roots of St. Kitts."
      }
    ]
  },

  LC: {
    endonym: "Saint Lucia",
    romanizedEndonym: "Saint Lucia",
    biome: "island",
    biomeLabel: "Twin Coastal Volcanic Pitons, Geothermal Springs & Emerald Rainforest",
    languageFamily: "Indo-European (Germanic) & French-based Antillean Creole (Kwéyòl)",
    officialLanguage: "English",
    indigenousLanguage: "Saint Lucian Kwéyòl (spoken nationwide) & Kalinago Heritage (‘Hewanorra — Land of the Iguana’)",
    greeting: {
      native: "Bonjou! Welcome to Saint Lucia!",
      phraseNative: "Bonjou! Sa ka fèt? Welcome beneath the twin Pitons and living Kwéyòl music of Saint Lucia!",
      romanized: "Bonjou! Sa ka fèt? Welcome beneath the twin Pitons and living Kwéyòl music of Saint Lucia!",
      english: "Good day! How are you? Welcome beneath the twin Pitons and living Kwéyòl music of Saint Lucia!",
      langTag: "en-US",
      languageName: "Saint Lucian English & Kwéyòl"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "stlucia_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Luminous steelpan orchestras ringing across Castries and Rodney Bay for Saint Lucia Carnival.",
        scholarNote: "From community Pan Yards in Castries to sunlit waterfront concerts, Saint Lucian steel orchestras arrange calypso, Dennery Segment, and classical works across full chromatic families of pans."
      },
      {
        id: "kwadril_violin_chakchak",
        name: "Kwadril Violin & Chak-Chak (Shac-Shac)",
        family: "Bowed Fiddle & Gourd Rattle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "Spirited Saint Lucian folk fiddle and rattling chak-chak animating traditional Kwadril ballroom dances.",
        scholarNote: "Blending 18th-century French quadrille choreography with Afro-Saint Lucian rhythmic verve, a traditional Kwadril orchestra pairs lead violin (vyolon), cuatro, banjo, mandolin, chak-chak, and tanbou drum."
      },
      {
        id: "kele_la_rose_drum",
        name: "Kélé & La Rose Tanbou Drum",
        family: "Single-Headed Goatskin Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Resonant goatskin drums driving Saint Lucia’s centuries-old La Rose and La Marguerite flower festivals.",
        scholarNote: "At rival island-wide floral societies La Rose (August) and La Marguerite (October), lead chantwèl vocalists sing poignant Kwéyòl poetry backed by tanbou drums and clacking bwa-pòl sticks."
      }
    ],
    wonder: {
      animal: "Saint Lucia Amazon Parrot (Jacquot — National Bird) & Hawksbill Sea Turtle",
      dish: "Green Fig (Green Banana) and Stewed Saltfish, Bouyon & Spiced Island Cocoa Tea",
      landmark: "Twin Volcanic Spires of the Pitons (Gros Piton & Petit Piton) & Sulphur Springs",
      unesco: "Pitons Management Area (UNESCO World Heritage Volcanic Spires & Coral Reefs)",
      festival: "Jounen Kwéyòl (Creole Heritage Day), Saint Lucia Jazz & La Rose / La Marguerite Flower Festivals",
      contribution: "Highest Nobel Prize laureates per capita on Earth (economist Sir Arthur Lewis & poet Derek Walcott), vibrant Kwéyòl literature, and Dennery Segment rhythm",
      explorerFact: "Tiny Saint Lucia has produced TWO Nobel Prize winners—economist Sir Arthur Lewis and poet Derek Walcott—giving this small island the highest number of Nobel laureates per person on Planet Earth!",
      navigatorSummary: "Crowned by the unforgettable twin volcanic plugs of Gros Piton and Petit Piton plunging straight into deep turquoise reefs near Soufrière, Saint Lucia combines rich Kwéyòl storytelling, bubbling volcanic sulfur springs, and cacao-scented rainforest valleys.",
      scholarNote: "Alternating fourteen times between French and British rule earned Saint Lucia the nickname ‘Helen of the West Indies,’ producing a rich bilingual English-Kwéyòl literary and musical ecosystem immortalized in Derek Walcott’s epic poem ‘Omeros’ and traditional Kwadril and flower-society chants.",
      flagStory: "Designed by renowned Saint Lucian artist Dunstan St. Omer, cerulean blue evokes sea and sky framing a stylized golden-and-black triangular peak edged in white—directly portraying the iconic twin volcanic Pitons rising into tropical sunshine."
    },
    landmarks: [
      {
        name: "Gros Piton & Petit Piton",
        lat: 13.8167,
        lon: -61.0667,
        kind: "natural",
        state: "Soufrière",
        tagline: "Twin 770-meter volcanic spires soaring dramatically straight from coral reefs",
        detail: "Remnants of ancient lava domes flanking a sunken geothermal caldera, these UNESCO landmarks define Saint Lucia’s skyline and national flag."
      },
      {
        name: "Sulphur Springs Park (Qualibou Caldera)",
        lat: 13.8386,
        lon: -61.0461,
        kind: "natural",
        state: "Soufrière",
        tagline: "Steaming geothermal crater nicknamed the Caribbean’s ‘drive-in volcano’",
        detail: "Bubbling grey mineral mud pools and sulfur vents sit inside a collapsed volcanic caldera flanked by warm mineral waterfall baths."
      },
      {
        name: "Pigeon Island National Landmark",
        lat: 14.0928,
        lon: -60.9647,
        kind: "heritage",
        state: "Gros Islet",
        tagline: "Twin-peak historic headland hosting Saint Lucia Jazz amid stone fort ruins",
        detail: "Linked to the mainland by a sandy causeway, its 18th-century Admiral Rodney lookout surveys the channel north toward Martinique."
      },
      {
        name: "Marigot Bay Emerald Cove",
        lat: 13.9642,
        lon: -61.0264,
        kind: "natural",
        state: "Castries",
        tagline: "Steep palm-wrapped hurricane hole celebrated by writers as the Caribbean’s loveliest bay",
        detail: "Lush green ridges fold tightly around calm jade waters lined with mangroves and traditional fishing boats."
      }
    ]
  },

  MX: {
    endonym: "México",
    romanizedEndonym: "México",
    biome: "desert",
    biomeLabel: "Sonoran Deserts, Volcanic Highlands, Monarch Fir Forests & Yucatan Cenotes",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Uto-Aztecan, Mayan, Oto-Manguean)",
    officialLanguage: "Spanish & 68 Recognized Indigenous National Languages",
    indigenousLanguage: "Nahuatl, Yucatec Maya, Zapotec, Mixtec, Tzeltal, Tzotzil & 62+ Other Living Mesoamerican Languages",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a México!",
      phraseNative: "¡Hola! ¡Bienvenidos a México! Descubramos el mariachi, la marimba y las maravillas de nuestra tierra.",
      romanized: "¡Hola! ¡Bienvenidos a México!",
      english: "Hello! Welcome to Mexico! Let’s discover mariachi, marimba, and the wonders of our land.",
      langTag: "es-MX",
      languageName: "Mexican Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "mariachi_guitarron_vihuela",
        name: "Guitarrón & Vihuela (Mariachi)",
        family: "Vaulted-Back Plucked Lutes (Chordophone)",
        voiceType: "guitar",
        shortDesc: "The deep booming six-string bass guitarrón and crisp five-string vihuela anchoring UNESCO Mariachi.",
        scholarNote: "Born in western Jalisco, the round-backed vihuela delivers sharp percussive ‘manico’ strums while the massive fretless guitarrón plucks resonant octave basslines without needing electricity—lifting violins and twin trumpets in celebratory sones."
      },
      {
        id: "marimba_chiapaneca",
        name: "Marimba Chiapaneca",
        family: "Hardwood-Bar Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Warm buzzing hormigo-wood marimbas filling southern plazas in Chiapas, Oaxaca, and Tabasco.",
        scholarNote: "With thin pig-intestine membranes (tela) vibrating on each resonator box for a warm reed-like halo, southern Mexican marimba ensembles weave brisk zapateados and tender waltzes across Parque de la Marimba in Tuxtla Gutiérrez."
      },
      {
        id: "arpa_jarocha",
        name: "Arpa Jarocha (Veracruz Harp)",
        family: "Diaphragm-Soundboard Folk Harp (Chordophone)",
        voiceType: "harp",
        shortDesc: "A towering 36-string wooden harp rippling through upbeat Veracruz son jarocho dances like La Bamba.",
        scholarNote: "Played standing up alongside strummed jarana and requinto guitars while dancers stomp percussive rhythms on a hollow wooden tarima platform, the arpa jarocha pairs sparkling right-hand arpeggios with booming syncopated bass."
      }
    ],
    wonder: {
      animal: "Axolotl Salamander (Xochimilco), Jaguar & Migratory Monarch Butterfly",
      dish: "UNESCO Traditional Mexican Cuisine: Mole Poblano, Nixtamal Tacos, Tamales & Pozole",
      landmark: "Chichén Itzá Pyramid, Teotihuacan, Monte Albán & Copper Canyon",
      unesco: "Chichén Itzá, Historic Mexico City & Xochimilco, Monarch Butterfly Biosphere & UNESCO Mariachi",
      festival: "Día de los Muertos (UNESCO) & Guelaguetza Indigenous Dance Festival of Oaxaca",
      contribution: "Domestication of maize (corn), cacao/chocolate, vanilla, tomatoes, and avocados; Maya positional zero; UNESCO Mariachi; and Frida Kahlo & Diego Rivera muralism",
      explorerFact: "Every autumn, millions of bright orange Monarch butterflies fly up to 4,800 kilometers south to blanket misty mountain fir forests in Mexico—and ancient Mexico gave the whole world corn, chocolate, vanilla, and tomatoes!",
      navigatorSummary: "Uniting 68 Indigenous languages with towering Mesoamerican pyramids, turquoise Yucatan cenote sinkholes, saguaro-studded deserts, smoking volcanic peaks, and vibrant Baroque plazas, Mexico is one of Earth’s greatest cradles of civilization and biodiversity.",
      scholarNote: "Mexico’s acoustic heritage spans western Jalisco’s UNESCO-listed Mariachi (vihuela, guitarrón, violin, trumpet), Gulf-coast son jarocho with arpa jarocha, Chiapas marimba orchestras, northern accordion norteño, and living Zapotec and Purépecha wind bands.",
      flagStory: "Green (hope), white (unity), and red (national heritage) surround the ancient Mexica founding legend of Tenochtitlan: a golden eagle perched on a flowering prickly-pear cactus holding a rattlesnake above Lake Texcoco."
    },
    landmarks: [
      {
        name: "Chichén Itzá (Temple of Kukulcán)",
        lat: 20.6843,
        lon: -88.5678,
        kind: "heritage",
        state: "Yucatán",
        tagline: "Astronomically aligned Maya step pyramid where equinox sunlight forms a descending serpent",
        detail: "Built with 365 steps matching the solar year, clapping before El Castillo’s north staircase triggers a chirping echo mimicking the sacred quetzal."
      },
      {
        name: "Teotihuacan Pyramids of the Sun & Moon",
        lat: 19.6925,
        lon: -98.8439,
        kind: "heritage",
        state: "Estado de México",
        tagline: "Monumental 2,000-year-old ‘City of the Gods’ linked by the Avenue of the Dead",
        detail: "Once one of the six largest cities on Earth (~125,000 residents), its colossal Pyramid of the Sun rises 65 meters above the volcanic Valley of Mexico."
      },
      {
        name: "Monte Albán Zapotec Acropolis",
        lat: 17.0439,
        lon: -96.7678,
        kind: "heritage",
        state: "Oaxaca",
        tagline: "Leveled mountaintop Zapotec capital overlooking three verdant Oaxacan valleys",
        detail: "Founded around 500 BCE, its grand plaza, astronomical observatory, and carved ‘Danzantes’ reliefs showcase 1,300 years of Zapotec mastery."
      },
      {
        name: "Monarch Butterfly Biosphere Reserve",
        lat: 19.6075,
        lon: -100.2439,
        kind: "wildlife",
        state: "Michoacán / Estado de México",
        tagline: "High-altitude oyamel fir sanctuaries shimmering with millions of wintering Monarch butterflies",
        detail: "So many butterflies cluster on each pine branch between November and March that the evergreen trees turn blazing orange and rustle softly in the mountain sun."
      },
      {
        name: "Copper Canyon (Barrancas del Cobre)",
        lat: 27.5150,
        lon: -107.7680,
        kind: "natural",
        state: "Chihuahua",
        tagline: "Network of six Sierra Tarahumara gorges deeper and wider than the Grand Canyon",
        detail: "Homeland of the legendary Rarámuri (Tarahumara) long-distance mountain runners and traversed by the breathtaking El Chepe cliffside railway."
      },
      {
        name: "Palenque Maya Rainforest Temples",
        lat: 17.4838,
        lon: -92.0459,
        kind: "heritage",
        state: "Chiapas",
        tagline: "Delicate limestone palaces and King Pakal’s jade tomb rising from misted jungle hills",
        detail: "Famed for graceful mansard temple roofs, aqueduct engineering, and intricate stucco calligraphy framed by cascading waterfalls."
      }
    ]
  },

  NI: {
    endonym: "Nicaragua",
    romanizedEndonym: "Nicaragua",
    biome: "tropical",
    biomeLabel: "Twin-Volcano Great Lake, Active Lava Craters & Caribbean Reefs",
    languageFamily: "Indo-European (Romance), Misumalpan (Miskito & Mayangna) & English Creole",
    officialLanguage: "Spanish",
    indigenousLanguage: "Miskito, Mayangna (Sumo), Rama, Garifuna & Nicaraguan Caribbean Kriol",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Nicaragua!",
      phraseNative: "¡Hola! Descubramos los lagos, volcanes y la marimba de arco de Nicaragua.",
      romanized: "¡Hola! ¡Bienvenidos a Nicaragua!",
      english: "Hello! Welcome to discover the lakes, volcanoes, and bow marimba of Nicaragua.",
      langTag: "es-MX",
      languageName: "Nicaraguan Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "marimba_de_arco_nicaragua",
        name: "Marimba de Arco (Masaya Bow Marimba)",
        family: "Curved-Bow Wooden Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Nicaragua’s iconic hoop-framed marimba carried on the player’s shoulders or played seated in Masaya.",
        scholarNote: "Distinguished by a sweeping arched rattan or hardwood hoop behind the 22 rosewood keys and tubular bamboo resonators, the Nicaraguan marimba de arco anchors the crisp triple-time son nica alongside guitar and miniature guitarrilla."
      },
      {
        id: "nicaraguan_guitarrilla",
        name: "Guitarrilla & Folk Guitar",
        family: "Small Four-String & Six-String Lutes (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Sparkling miniature folk guitar supplying crisp rhythmic drive behind Masaya marimba dances.",
        scholarNote: "Always accompanying the marimba de arco in traditional trios of Masaya and Carazo, the bright, treble-voiced guitarrilla locks with full-sized guitar to propel colorful Baile de las Inditas folk dances."
      },
      {
        id: "chirimia_gueguense_flute",
        name: "Chirimía & El Güegüense Flute",
        family: "Reed & Cane Wind Instrument (Aerophone)",
        voiceType: "flute",
        shortDesc: "Festive folk flute and reed pipe animating Nicaragua’s UNESCO-listed 16th-century satirical drama.",
        scholarNote: "In Diriamba’s annual UNESCO-inscribed El Güegüense—the earliest surviving theatrical work blending Spanish and Nahuatl satire—violin, flute, and drum accompany masked street performers."
      }
    ],
    wonder: {
      animal: "Turquoise-Browed Motmot (Guardabarranco — National Bird) & Mantled Howler Monkey",
      dish: "Gallo Pinto, Quesillo Cheese-Onion Tortilla Wrap, Vigorón & Steamed Nacatamales",
      landmark: "Twin-Volcano Ometepe Island, Masaya Glowing Lava Lake & León Cathedral",
      unesco: "Ruins of León Viejo, León Cathedral & UNESCO El Güegüense Satirical Dance-Drama",
      festival: "La Purísima / La Gritería (December 7), Palo de Mayo (Bluefields) & Fiesta de San Sebastián",
      contribution: "Modernismo literary giant Rubén Darío, UNESCO El Güegüense bilingual drama, Masaya artisanal hammock & marimba craft, and Caribbean Palo de Mayo dance",
      explorerFact: "Lake Nicaragua is Central America’s largest lake—complete with its own twin-volcano island (Ometepe) right in the middle AND rare freshwater bull sharks that swam all the way up river from the Caribbean Sea!",
      navigatorSummary: "Aptly nicknamed the ‘Land of Lakes and Volcanoes,’ Nicaragua pairs a chain of nineteen Pacific volcanoes and colonial cities Granada and León with the vast emerald Bosawás rainforest and Afro-Indigenous Caribbean coast of Bluefields and the Corn Islands.",
      scholarNote: "Nicaragua unites Pacific Mestizo marimba de arco and UNESCO El Güegüense folk theater with the luminous literary heritage of poet Rubén Darío and the vibrant Caribbean Kriol, Miskito, and Garifuna music of Bluefields’ annual Palo de Mayo.",
      flagStory: "Horizontal cobalt blue stripes represent the Pacific Ocean and Caribbean Sea bracketing pure white peace, centered on an equilateral triangle displaying five green volcanoes beneath a rainbow of hope and a red liberty cap."
    },
    landmarks: [
      {
        name: "Ometepe Island (Concepción & Maderas Volcanoes)",
        lat: 11.5000,
        lon: -85.5833,
        kind: "natural",
        state: "Rivas",
        tagline: "Hourglass island formed by two dramatic volcanoes rising inside vast Lake Nicaragua",
        detail: "Recognized as a UNESCO Biosphere Reserve, Ometepe protects prehistoric spiral petroglyphs, cloud-forest waterfalls, and white-faced capuchins."
      },
      {
        name: "León Cathedral & Ruins of León Viejo",
        lat: 12.4350,
        lon: -86.8781,
        kind: "heritage",
        state: "León",
        tagline: "Central America’s grandest white-domed Baroque cathedral overlooking Momotombo Volcano",
        detail: "Visitors can walk across its dazzling snow-white rooftop domes while standing above the marble tomb of poet Rubén Darío."
      },
      {
        name: "Masaya Volcano Glowing Crater",
        lat: 11.9844,
        lon: -86.1614,
        kind: "natural",
        state: "Masaya",
        tagline: "One of the rare places on Earth to peer safely down into a live incandescent lava vent",
        detail: "Nicknamed ‘Mouth of Fire’ by early explorers, Santiago Crater glows scarlet at dusk as green chocoyo parakeets roost directly inside the warm crater walls."
      },
      {
        name: "Historic Colonial City of Granada",
        lat: 11.9344,
        lon: -85.9560,
        kind: "heritage",
        state: "Granada",
        tagline: "Jewel-toned 1524 lakeside city framed by 365 volcanic Isletas and Mombacho Cloud Forest",
        detail: "Pastel Spanish-Moorish courtyards, horse-drawn carriages, and wooden boats gliding among forested lake islets define Granada’s charm."
      },
      {
        name: "Corn Islands (Islas del Maíz)",
        lat: 12.1750,
        lon: -83.0417,
        kind: "natural",
        state: "South Caribbean Coast",
        tagline: "Car-free turquoise coral-reef islands celebrating Kriol culture and coconut cuisine",
        detail: "Seventy kilometers off the Caribbean coast, Big and Little Corn Islands shelter pristine elkhorn coral gardens, eagle rays, and breezy palm coves."
      }
    ]
  },

  PA: {
    endonym: "Panamá",
    romanizedEndonym: "Panamá",
    biome: "tropical",
    biomeLabel: "Interoceanic Canal Rainforests, Cloud-Forest Volcanoes & Guna Yala Coral Cays",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Chibchan & Chocoan)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Ngäbere, Dulegaya (Guna), Emberá, Wounaan, Buglere, Naso & Afro-Antillean English",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Panamá!",
      phraseNative: "¡Hola! Descubramos el Canal, las molas gunas y la mejorana de Panamá.",
      romanized: "¡Hola! ¡Bienvenidos a Panamá!",
      english: "Hello! Welcome to discover the Canal, Guna molas, and mejorana music of Panama.",
      langTag: "es-MX",
      languageName: "Panamanian Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "mejorana_panama",
        name: "Mejorana (Mejoranera Five-String Lute)",
        family: "Carved Five-String Folk Guitar (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Panama’s treasured one-piece carved cedar folk guitar defining Azuero’s poetic décima singing.",
        scholarNote: "Hollowed from a single block of fragrant cedar or mahogany with five re-entrant strings, the mejoranera accompanies improvised ten-line sung décima duels and spirited socavón melodies celebrated each year in Guararé."
      },
      {
        id: "tipico_accordion_panama",
        name: "Típico Accordion (Pindín)",
        family: "Free-Reed Bellows Instrument (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Exuberant button accordion leading Panama’s beloved música típica popular and cumbia panameña.",
        scholarNote: "Stepping into the lead role formerly held by the folk rabel fiddle across Los Santos and Herrera provinces, the button accordion drives hypnotic Panamanian cumbia dances alongside crisp churuca scraper and drums."
      },
      {
        id: "tamborito_repicador_drums",
        name: "Tamborito & Repicador Drums",
        family: "Wedge-Tuned Hand Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Twin cedar-shell pujador and repicador hand drums propelling Panama’s UNESCO-honored Congo & Tamborito dances.",
        scholarNote: "In both the national courtship dance El Tamborito (accompanied by handclaps and swirling hand-stitched pollera dresses) and Colon’s UNESCO-listed Congo rituals, the deep pujador and darting repicador converse with jubilant female choruses."
      }
    ],
    wonder: {
      animal: "Harpy Eagle (National Bird), Panamanian Golden Frog & Three-Toed Sloth",
      dish: "Sancocho Culantro Chicken Soup, Fresh Lime Ceviche, Hojaldres & Carimañolas",
      landmark: "Panama Canal Miraflores Locks, Guna Yala (San Blas) Cays & Casco Viejo",
      unesco: "Darién National Park, Coiba Marine Park, Casco Viejo & UNESCO Congo Culture",
      festival: "Carnaval de Las Tablas & Festival Nacional de la Mejorana (Guararé)",
      contribution: "Panama Canal engineering linking two great oceans, intricate reverse-appliqué Guna mola textile art, hand-sewn pollera attire, and the Great American Biotic Interchange",
      explorerFact: "Because Panama curves in a horizontal ‘S,’ it is the ONLY country on Earth where you can watch the sun rise over the Pacific Ocean and set over the Atlantic Ocean on the exact same day—just 80 kilometers apart!",
      navigatorSummary: "Forming the slender emerald land bridge that united North and South America three million years ago, Panama links global shipping across towering jungle canal locks while sheltering seven proud Indigenous nations, coral archipelagos, and vibrant Afro-Panamanian heritage.",
      scholarNote: "Panama’s cultural vitality shines in Azuero’s better-than-a-century Mejorana décima tradition, the Guna people’s autonomous Guna Yala territory famed for layered mola textiles and kammu bamboo panpipes, and Colón’s UNESCO-recognized Afro-Panamanian Congo dance theater.",
      flagStory: "Designed by María de la Ossa de Amador in 1903, crisp white quarters stand for civic peace while opposing blue and red panels and twin stars symbolize balance, loyalty, and the uniting of two great oceans."
    },
    landmarks: [
      {
        name: "Panama Canal (Miraflores & Agua Clara Locks)",
        lat: 8.9967,
        lon: -79.5914,
        kind: "heritage",
        state: "Panamá",
        tagline: "82-kilometer engineering wonder lifting ocean vessels 26 meters over the Continental Divide",
        detail: "Fed completely by gravity from rainwater-filled Lake Gatún, giant hydraulic locks link the Atlantic and Pacific oceans through living rainforest."
      },
      {
        name: "Guna Yala (San Blas) Coral Archipelago",
        lat: 9.5500,
        lon: -78.9500,
        kind: "culture",
        state: "Guna Yala Comarca",
        tagline: "365 palm-fringed turquoise coral cays governed autonomously by the Indigenous Guna Nation",
        detail: "Renowned for vibrant hand-stitched reverse-appliqué mola textiles, traditional dugout cayucos, and crystal reefs teeming with starfish."
      },
      {
        name: "Casco Viejo (Historic Panama City)",
        lat: 8.9522,
        lon: -79.5356,
        kind: "heritage",
        state: "Panamá",
        tagline: "1673 brick-paved peninsula blending colonial plazas, sea-wall promenades, and golden church altars",
        detail: "Facing Panama Bay’s shimmering skyline, its pastel arches, French-style balconies, and jazz squares form a UNESCO cultural gem."
      },
      {
        name: "Darién National Park",
        lat: 7.7333,
        lon: -77.5500,
        kind: "wildlife",
        state: "Darién",
        tagline: "Untamed emerald corridor bridging North and South American rainforests",
        detail: "One of the richest biodiversity hotspots on Earth—home to rare Harpy Eagles, jaguars, giant anteaters, and traditional Emberá and Wounaan river villages."
      },
      {
        name: "Boquete & Volcán Barú Cloud Forest",
        lat: 8.8080,
        lon: -82.5430,
        kind: "natural",
        state: "Chiriquí",
        tagline: "3,474-meter summit—the only peak on Earth offering clear views of both Pacific and Atlantic oceans at once",
        detail: "Cool volcanic highlands renowned worldwide for floral Geisha coffee, misty quetzal trails, and cascading cloud-forest streams."
      }
    ]
  },

  SV: {
    endonym: "El Salvador",
    romanizedEndonym: "El Salvador",
    biome: "tropical",
    biomeLabel: "20+ Pacific Volcanoes, Turquoise Caldera Lakes & Black-Sand Surf Coasts",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Uto-Aztecan — Nawat)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Nawat (Pipil — actively revitalized Uto-Aztecan language) & Lenca Heritage",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a El Salvador!",
      phraseNative: "¡Hola! ¡Padiux! Descubramos los volcanes, las pupusas y la marimba de El Salvador.",
      romanized: "¡Hola! ¡Bienvenidos a El Salvador!",
      english: "Hello! Welcome to discover the volcanoes, pupusas, and marimba of El Salvador.",
      langTag: "es-MX",
      languageName: "Salvadoran Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "marimba_de_arco_sv",
        name: "Marimba de Arco Salvadoreña",
        family: "Curved-Arch Wooden Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Warm hardwood marimbas ringing across flower-lined Ruta de las Flores highland plazas.",
        scholarNote: "Played both solo with a curved wooden carrying bow and in festive highland conjuntos, El Salvador’s marimba breathes life into regional folk dances such as El Carbonero and El Torito Pinto."
      },
      {
        id: "pito_de_cana_sv",
        name: "Pito de Caña (Cane Flute) & Caramba",
        family: "End-Blown Cane Wind (Aerophone)",
        voiceType: "flute",
        shortDesc: "Ancient Nawat-Pipil cane flute pairing with hand drums during Izalco and Panchimalco patron dances.",
        scholarNote: "Preserved in traditional indigenous brotherhoods (cofradías) in Sonsonate and Panchimalco, the shrill, lyrical pito de caña leads ceremonial Historiantes and Chapetones dance-dramas."
      },
      {
        id: "xuc_folk_guitar",
        name: "Xuc Acoustic Guitar & Folk Percussion",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Bouncy 2/4 acoustic accompaniment anchoring El Salvador’s homegrown national dance rhythm, Xuc.",
        scholarNote: "Created in Cojutepeque in 1942 by composer Paquito Palaviccini—named after the rhythmic ‘xuc-xuc’ sound of the juco friction drum—Salvadoran Xuc celebrates mountain fiestas with infectious upbeat melodies."
      }
    ],
    wonder: {
      animal: "Turquoise-Browed Motmot (Torogoz — National Bird) & Hawksbill Sea Turtle",
      dish: "Griddled Hand-Patted Pupusas (Stuffed Corn Masa with Cheese, Beans & Loroco) with Tangy Curtido",
      landmark: "Joya de Cerén ‘Pompeii of the Americas’ & Santa Ana Emerald Crater Lake",
      unesco: "Joya de Cerén Archaeological Site (UNESCO World Heritage 600 CE Maya Village)",
      festival: "Fiestas Agostinas (San Salvador), Panchimalco Festival of Flowers & Palms & Izalco Nawat Ceremonies",
      contribution: "Extraordinarily preserved everyday Maya farming town of Joya de Cerén, vibrant La Palma folk painting (Fernando Llort), organic indigo (añil) dyeing, and Xuc folk music",
      explorerFact: "El Salvador packs more than 20 dramatic volcanoes into Central America’s smallest country—and volcanic ash around 600 CE froze the everyday Maya homes, kitchens, and cacao gardens of Joya de Cerén intact for 1,400 years!",
      navigatorSummary: "Known affectionately as the ‘Land of Volcanoes,’ compact El Salvador links jade volcanic crater lakes, cloud-forest coffee villages along the Ruta de las Flores, artisan indigo studios in Suchitoto, and world-famous Pacific black-sand surf breaks.",
      scholarNote: "Unlike monumental royal Maya citadels, UNESCO-listed Joya de Cerén offers archaeologists an unparalleled time capsule of ordinary Maya family life—complete with roofed sweatbaths (temazcal), manioc fields, and painted gourds—while modern elders in Santo Domingo de Guzmán actively revitalize ancestral Nawat (Pipil).",
      flagStory: "Two cobalt-blue bands symbolize the twin oceans of Central America flanking white peace, centered on the coat of arms showing five emerald volcanic peaks beneath a rainbow, liberty cap, and golden sunbeams."
    },
    landmarks: [
      {
        name: "Joya de Cerén Archaeological Site",
        lat: 13.8278,
        lon: -89.3561,
        kind: "heritage",
        state: "La Libertad",
        tagline: "1,400-year-old everyday Maya agricultural village preserved beneath volcanic ash",
        detail: "Nicknamed the ‘Pompeii of the Americas,’ its earthen homes, community sauna, and ridged maize fields reveal how ordinary Mesoamerican families lived."
      },
      {
        name: "Santa Ana (Ilamatepec) Volcano Crater",
        lat: 13.8531,
        lon: -89.6300,
        kind: "natural",
        state: "Santa Ana",
        tagline: "El Salvador’s highest active peak cradling a surreal steaming turquoise sulfur lake",
        detail: "At 2,381 meters, hikers gaze down into a bubbling acid-emerald caldera while Izalco Volcano and Lake Coatepeque sparkle below."
      },
      {
        name: "Tazumal Maya Pyramid, Chalchuapa",
        lat: 13.9794,
        lon: -89.6744,
        kind: "heritage",
        state: "Santa Ana",
        tagline: "24-meter stepped stone ceremonial complex spanning 1,200 years of Maya & Pipil history",
        detail: "Rich tombs yielding jade carvings, carved stone drainage systems, and trade obsidian testify to Chalchuapa’s ancient commercial reach."
      },
      {
        name: "Lake Coatepeque Caldera",
        lat: 13.8631,
        lon: -89.5469,
        kind: "natural",
        state: "Santa Ana",
        tagline: "Volcanic crater lake famous for periodically shifting from sapphire to vivid turquoise",
        detail: "Formed 70,000 years ago inside a collapsed volcanic dome, its warm mineral shores frame forested Teopán Island."
      }
    ]
  },

  TT: {
    endonym: "Trinidad and Tobago",
    romanizedEndonym: "Trinidad and Tobago",
    biome: "island",
    biomeLabel: "Scarlet-Ibis Mangrove Swamps, Natural Asphalt Lake & Coral Ridges",
    languageFamily: "Indo-European (Germanic), English Creole & Indo-Aryan (Caribbean Hindustani)",
    officialLanguage: "English",
    indigenousLanguage: "Trinbagonian Creole, Caribbean Hindustani (Bhojpuri Chutney Heritage) & Santa Rosa First Peoples (Kalinago/Warao)",
    greeting: {
      native: "Welcome to Trinidad and Tobago!",
      phraseNative: "Good day! Come hear the birth of the Steelpan, Calypso, and Soca in Trinidad and Tobago!",
      romanized: "Good day! Come hear the birth of the Steelpan, Calypso, and Soca in Trinidad and Tobago!",
      english: "Good day! Come hear the birth of the Steelpan, Calypso, and Soca in Trinidad and Tobago!",
      langTag: "en-US",
      languageName: "Trinbagonian English & Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "trinidad_steelpan",
        name: "Steelpan (National Instrument of T&T)",
        family: "Chromatic Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "The ONLY major acoustic musical instrument invented in the 20th century—hammered from steel oil drums into gleaming harmonic brilliance.",
        scholarNote: "Pioneered in Port of Spain’s Laventille and Woodbrook panyards during the 1930s–40s by visionaries like Winston ‘Spree’ Simon, Ellie Mannette, and Bertie Marshall, 100-player steel orchestras perform symphonic Panorama masterpieces every Carnival."
      },
      {
        id: "tassa_festival_drum",
        name: "Tassa Drum (Cutter, Foulé & Dhol Bass)",
        family: "Clay/Fiberglass Kettle Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Crackling fire-warmed kettle drums uniting Indo-Trinidadian Hosay, weddings, and Chutney-Soca celebrations.",
        scholarNote: "Played with flexible cane chob sticks alongside clashing jhaal brass cymbals and booming dhol bass, Trinidadian tassa hands down blazing rhythmic ‘hands’ (tikora, dingolay, calypso) forged in 19th-century Indo-Caribbean heritage."
      },
      {
        id: "shac_shac_parang_cuatro",
        name: "Shac-Shac Maracas & Parang Cuatro",
        family: "Four-String Folk Lute & Gourd Shakers (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Crisp Venezuelan-rooted four-string cuatro and shac-shac maracas lighting up festive Trinbagonian Christmas Parang.",
        scholarNote: "Sung in lively Spanish-English harmonies across Lopinot and Paramin mountain villages every December, Parang blends acoustic cuatro, toc-toc woodblocks, and shac-shac maracas with Trinbagonian warmth."
      }
    ],
    wonder: {
      animal: "Scarlet Ibis (National Bird of Trinidad), Cocrico (Tobago) & Leatherback Sea Turtle",
      dish: "Warm Chickpea Doubles with Tamarind Chutney, Bake & Shark, Callaloo & Buss-Up-Shut Roti",
      landmark: "Caroni Scarlet Ibis Swamp, Pitch Lake Asphalt Basin & Tobago Main Ridge Rainforest",
      unesco: "World’s Oldest Protected Rainforest Reserve in the Western Hemisphere (Tobago, 1776) & Birthplace of the Steelpan",
      festival: "Trinidad Carnival & Panorama Steelband Finals, Divali Nagar & Tobago Heritage Festival",
      contribution: "Invention of the Steelpan (World Steelpan Day, Aug 11), Calypso, Soca, Rapso, Chutney music, Limbo dance, and Nobel novelist V.S. Naipaul",
      explorerFact: "Every evening right before sunset in Trinidad’s Caroni Swamp, thousands of glowing red Scarlet Ibises fly home together—turning entire emerald mangrove islands bright fiery crimson!",
      navigatorSummary: "Nestled just eleven kilometers off South America’s Orinoco coast, the twin-island republic blends Trinidad’s high-energy panyards, fragrant street-food crossroads, and giant natural asphalt lake with Tobago’s serene coral reefs and 1776 protected cloud rainforest.",
      scholarNote: "No nation of its size rivals Trinidad and Tobago’s 20th-century musical invention: Afro-Trinidadian stickfighting kalinda and bamboo tamboo-bamboo bands birthed the chromatic Steelpan, Calypso, and Soca, while Indo-Trinidadian Bhojpuri folk melodies and tassa drumming forged Chutney and Chutney-Soca.",
      flagStory: "Designed in 1962, a dramatic white-edged black diagonal slash surges across vibrant crimson—symbolizing earth, elemental water, warm Caribbean sunshine, and the boundless creative energy uniting both islands."
    },
    landmarks: [
      {
        name: "Pitch Lake, La Brea",
        lat: 10.2328,
        lon: -61.6283,
        kind: "natural",
        state: "Siparia, Trinidad",
        tagline: "World’s largest natural deposit of liquid-solid asphalt—10 million tons deep",
        detail: "Visitors can walk right across its wrinkled elephant-skin surface while prehistoric fossils and strange extremophile microbes bubble slowly up from 75 meters below."
      },
      {
        name: "Caroni Bird Sanctuary",
        lat: 10.5833,
        lon: -61.4500,
        kind: "wildlife",
        state: "Chaguanas, Trinidad",
        tagline: "Estuarine mangrove labyrinth famous for nightly clouds of crimson Scarlet Ibises",
        detail: "Flat-bottomed boats glide quietly beneath tree boas and silky anteaters as flocks of national birds paint the dusk horizon red."
      },
      {
        name: "Tobago Main Ridge Forest Reserve",
        lat: 11.2750,
        lon: -60.6300,
        kind: "wildlife",
        state: "Tobago",
        tagline: "Western Hemisphere’s oldest legally protected rainforest (established 1776)",
        detail: "Protected continuously for 250 years to safeguard island rainfall, its misty trails harbor White-tailed Sabrewing hummingbirds and blue-backed manakins."
      },
      {
        name: "Buccoo Reef & Nylon Pool, Tobago",
        lat: 11.1767,
        lon: -60.8317,
        kind: "natural",
        state: "Tobago",
        tagline: "Waist-deep luminous white coral-sand pool sparkling right in the middle of the open sea",
        detail: "Protected by brain-coral walls, this crystal turquoise sandbar lets swimmers stand surrounded by reef fish a kilometer offshore."
      },
      {
        name: "Maracas Bay & Northern Range",
        lat: 10.7575,
        lon: -61.4383,
        kind: "culture",
        state: "San Juan-Laventille, Trinidad",
        tagline: "Rainforest-framed crescent beach famed for golden Bake and Shark street cuisine",
        detail: "A winding mountain drive through emerald bamboo arches descends straight to surging surf and Trinidad’s most beloved culinary beach stalls."
      }
    ]
  },

  US: {
    endonym: "United States",
    romanizedEndonym: "United States",
    biome: "temperate",
    biomeLabel: "Red-Rock Canyons, Yellowstone Geysers, Tallgrass Prairies & Redwood Coasts",
    languageFamily: "Indo-European (Germanic) & 170+ Indigenous Americas Languages",
    officialLanguage: "English (with Official State & Tribal Languages including ʻŌlelo Hawaiʻi, Navajo, Yup’ik & Spanish in Puerto Rico)",
    indigenousLanguage: "Navajo (Diné Bizaad), Cherokee (Tsalagi), Lakota, Yup’ik, ʻŌlelo Hawaiʻi & 170+ Native American & Alaska Native Languages",
    greeting: {
      native: "Hello! Welcome to the United States!",
      phraseNative: "Hello! Welcome to the United States — from red-rock canyons and Powwow drums to jazz horns and Appalachian banjos!",
      romanized: "Hello! Welcome to the United States — from red-rock canyons and Powwow drums to jazz horns and Appalachian banjos!",
      english: "Hello! Welcome to the United States — from red-rock canyons and Powwow drums to jazz horns and Appalachian banjos!",
      langTag: "en-US",
      languageName: "American English"
    },
    musicRegion: "north_american_roots",
    scaleId: "appalachian_mixolydian",
    musicTrackId: "banjo_north_america",
    instruments: [
      {
        id: "five_string_banjo",
        name: "5-String Banjo",
        family: "Membrane-Body Plucked Lute (Chordophone)",
        voiceType: "banjo",
        shortDesc: "A snapping, drum-headed American lute born from West African gourd instruments that defines old-time and bluegrass.",
        scholarNote: "Descended directly from enslaved Africans’ gourd lutes (akonting and ngoni) before gaining its short fifth drone string in the 1830s, the five-string banjo powers clawhammer Appalachian dance tunes and blazing three-finger bluegrass picking."
      },
      {
        id: "blues_guitar_jazz_horn",
        name: "Blues Guitar & New Orleans Jazz Tradition",
        family: "Plucked Six-String Lute & Brass Improvisation (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Expressive bent-note Mississippi Delta blues guitars and improvisational New Orleans jazz melodies that reshaped world music.",
        scholarNote: "Forged in African-American communities across the Mississippi Delta and New Orleans’s Congo Square, blue-note pitch inflections, swing syncopation, and collective improvisation sparked jazz, blues, gospel, rock and roll, soul, and hip-hop."
      },
      {
        id: "powwow_drum_cedar_flute",
        name: "Powwow Drum & Native Cedar Flute",
        family: "Large Communal Frame/Barrel Drum & Duct Flute (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Resonant communal drum representing the heartbeat of Mother Earth across intertribal North American Powwows.",
        scholarNote: "Surrounded by a circle of drummers striking rawhide heads in unified pulsing rhythms beneath soaring Northern or Southern Plains vocal harmonies, the Powwow drum unites hundreds of Sovereign Tribal Nations alongside lyrical Plains cedar flutes."
      }
    ],
    wonder: {
      animal: "American Bison (National Mammal), Bald Eagle & California Condor",
      dish: "Three Sisters Corn-Bean-Squash Heritage, Louisiana Gumbo, Cornbread & Regional Wood-Smoked Barbecue",
      landmark: "Grand Canyon, Yellowstone Geysers, Statue of Liberty & Mesa Verde Cliff Dwellings",
      unesco: "Grand Canyon, Yellowstone (World’s First National Park), Mesa Verde, Everglades & Papahānaumokuākea",
      festival: "New Orleans Jazz & Heritage Festival, Gathering of Nations Powwow & Albuquerque Balloon Fiesta",
      contribution: "Jazz, blues, bluegrass, gospel, rock & hip-hop; world’s first National Park (1872); powered aviation; Apollo Moon landing; and the Internet",
      explorerFact: "Yellowstone became the world’s VERY FIRST National Park in 1872—and it sits right on top of an ancient supervolcano that powers more than HALF of all the geysers on Planet Earth!",
      navigatorSummary: "Stretching from Atlantic barrier islands, Appalachian hollows, and Great Lakes across sweeping prairies, red-rock canyons, giant coastal redwoods, Alaskan glaciers, and volcanic Hawaiian islands, the United States weaves Indigenous, African, European, Latin American, Asian, and Pacific cultures.",
      scholarNote: "American music stands among modernity’s great artistic legacies: West African rhythmic architecture and gourd banjos met European ballads and church harmonies in the South to birth spirituals, blues, jazz, country, R&B, and hip-hop—while over 570 Indigenous nations sustain living powwow, hula, and storytelling arts.",
      flagStory: "The Stars and Stripes pairs 13 alternating crimson-and-white stripes honoring the original 13 colonies with a deep navy canton shining with 50 white stars—one for each state in the Union."
    },
    landmarks: [
      {
        name: "Grand Canyon National Park",
        lat: 36.1069,
        lon: -112.1129,
        kind: "natural",
        state: "Arizona",
        tagline: "446-kilometer layered red-rock gorge carved 1.8 kilometers deep by the Colorado River",
        detail: "Exposing nearly two billion years of Earth’s geological history in rose, ochre, and violet cliffs revered by eleven Native American tribes."
      },
      {
        name: "Yellowstone National Park (Old Faithful)",
        lat: 44.4605,
        lon: -110.8281,
        kind: "natural",
        state: "Wyoming",
        tagline: "World’s first National Park (1872), teeming with rainbow hot springs, geysers, and wild bison",
        detail: "Over 500 active geysers and iridescent Grand Prismatic Spring steam amid alpine valleys where grey wolves and grizzly bears roam free."
      },
      {
        name: "Statue of Liberty, New York Harbor",
        lat: 40.6892,
        lon: -74.0445,
        kind: "heritage",
        state: "New York",
        tagline: "Copper-clad beacon of welcome gifted by France and sculpted by Frédéric Bartholdi",
        detail: "Engineered internally by Gustave Eiffel and dedicated in 1886, Lady Liberty greeted millions of immigrants arriving through neighboring Ellis Island."
      },
      {
        name: "Mesa Verde Ancestral Pueblo Cliff Dwellings",
        lat: 37.1838,
        lon: -108.4887,
        kind: "heritage",
        state: "Colorado",
        tagline: "Multi-story sandstone villages and circular kivas sheltered beneath soaring canyon alcoves",
        detail: "Built between 1190 and 1280 CE by Ancestral Puebloan master masons, Cliff Palace alone contains over 150 rooms and 23 ceremonial kivas."
      },
      {
        name: "Golden Gate Bridge & Redwood Coast",
        lat: 37.8199,
        lon: -122.4783,
        kind: "culture",
        state: "California",
        tagline: "Art Deco ‘International Orange’ suspension span arcing across misty San Francisco Bay",
        detail: "Completed in 1937 across turbulent Pacific tidal currents, standing south of Earth’s tallest living trees—the 115-meter Coast Redwoods."
      },
      {
        name: "Hawaiʻi Volcanoes National Park (Kīlauea)",
        lat: 19.4069,
        lon: -155.2834,
        kind: "natural",
        state: "Hawaiʻi",
        tagline: "Living Polynesian volcanic shield landscapes continuously adding brand-new basalt land to Earth",
        detail: "Sacred homeland of volcano deity Pele, where fern-filled lava tubes and glowing craters meet ancient ʻŌlelo Hawaiʻi chant and hula heritage."
      }
    ]
  },

  VC: {
    endonym: "Saint Vincent and the Grenadines",
    romanizedEndonym: "Saint Vincent",
    biome: "island",
    biomeLabel: "La Soufrière Volcanic Ridges, Botanical Valleys & 32 Coral Grenadine Cays",
    languageFamily: "Indo-European (Germanic), English Creole & Arawakan (Garifuna Ancestral Homeland)",
    officialLanguage: "English",
    indigenousLanguage: "Vincentian Creole & Ancestral Garifuna / Kalinago Homeland (‘Hairouna — Land of the Blessed’)",
    greeting: {
      native: "Welcome to Saint Vincent and the Grenadines!",
      phraseNative: "Good day! Come explore the 32 islands, Tobago Cays turtles, and steelpan melodies of Hairouna!",
      romanized: "Good day! Come explore the 32 islands, Tobago Cays turtles, and steelpan melodies of Hairouna!",
      english: "Good day! Come explore the 32 islands, Tobago Cays turtles, and steelpan melodies of Hairouna!",
      langTag: "en-US",
      languageName: "Vincentian English & Creole"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "svg_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Radiant chromatic steel orchestras shining across Kingstown’s Victoria Park during Vincy Mas.",
        scholarNote: "Steelband arrangers across St. Vincent and Bequia craft sparkling polyphonic Panorama arrangements blending lyrical calypso themes with driving Vincentian soca grooves."
      },
      {
        id: "svg_boom_drum_shac_shac",
        name: "Boom Drum & Shac-Shac Maracas",
        family: "Goatskin Barrel Drum & Gourd Rattle (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Deep booming folk drums and crisp gourd rattles powering Nine Mornings dawn festivities and Big Drum dances.",
        scholarNote: "During Saint Vincent’s uniquely cherished Nine Mornings Festival—nine pre-dawn mornings of music, bike parades, and sea baths before Christmas—boom drums and shac-shac propel joyous neighborhood serenades."
      },
      {
        id: "svg_stringband_guitar",
        name: "Vincentian & Bequia Stringband Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm maritime acoustic guitar and banjo ensembles echoing across Bequia’s wooden-boat harbors.",
        scholarNote: "Bridging historic Grenadine island boatbuilding yards and village quadrille dances, acoustic stringbands keep centuries-old Vincentian folk melodies alive."
      }
    ],
    wonder: {
      animal: "Saint Vincent Amazon Parrot (Amazona guildingii) & Green Sea Turtle",
      dish: "Roasted Breadfruit & Crispy Fried Jackfish with Island Callaloo Soup",
      landmark: "La Soufrière Volcano, Tobago Cays Coral Park & 1765 St. Vincent Botanical Gardens",
      unesco: "St. Vincent Botanical Gardens (Oldest in the Western Hemisphere, 1765) & Grenadines Reef Heritage",
      festival: "Vincy Mas Summer Carnival & Unique Nine Mornings Pre-Dawn Christmas Festival",
      contribution: "Western Hemisphere’s oldest tropical botanical gardens (1765, where Captain Bligh delivered breadfruit), ancestral homeland of the Garifuna Nation, and Bequia wooden sailing craft",
      explorerFact: "Saint Vincent and the Grenadines stretches across 32 lush volcanic and coral islands—and its St. Vincent Botanical Gardens, opened in 1765, are the OLDEST tropical botanical gardens in the entire Western Hemisphere!",
      navigatorSummary: "Uniting rugged, black-sand volcanic Saint Vincent—crowned by active La Soufrière—with thirty-one sparkling turquoise Grenadine islands including Bequia, Mustique, Canouan, and the uninhabited Tobago Cays turtle sanctuary, Hairouna is a sailor’s paradise.",
      scholarNote: "Known historically as Yurumein / Hairouna, Saint Vincent is revered as the ancestral birthplace of the Garifuna people—who emerged from the union of Indigenous Kalinago and shipwrecked West Africans led by Paramount Chief Joseph Chatoyer before their 1797 exile to Central America.",
      flagStory: "Vertical stripes of ocean blue, golden sunshine, and emerald green frame three bright green diamonds arranged in a ‘V’ for Vincent—symbolizing the archipelago as the sparkling ‘Gems of the Antilles.’"
    },
    landmarks: [
      {
        name: "La Soufrière Volcano",
        lat: 13.3333,
        lon: -61.1833,
        kind: "natural",
        state: "Saint Vincent",
        tagline: "1,234-meter active stratovolcano crowning northern Saint Vincent’s bamboo ridges",
        detail: "Towering above dramatic cloud forest and black-sand river valleys, its wide steaming summit crater reshaped the island’s fertile volcanic soils as recently as 2021."
      },
      {
        name: "Tobago Cays Marine Park",
        lat: 12.6333,
        lon: -61.3567,
        kind: "wildlife",
        state: "Southern Grenadines",
        tagline: "Five uninhabited emerald islets cradled inside the glowing Horseshoe Coral Reef",
        detail: "Protected seagrass meadows invite wild Green and Hawksbill sea turtles to graze calmly beside snorkelers in crystal turquoise lagoons."
      },
      {
        name: "St. Vincent Botanical Gardens",
        lat: 13.1667,
        lon: -61.2292,
        kind: "heritage",
        state: "Kingstown",
        tagline: "Oldest botanical garden in the Western Hemisphere (1765), housing rare St. Vincent Parrots",
        detail: "Still home to a direct clone of the original breadfruit tree brought from Tahiti by Captain William Bligh aboard HMS Providence in 1793."
      },
      {
        name: "Dark View Falls",
        lat: 13.2894,
        lon: -61.2464,
        kind: "natural",
        state: "Saint David",
        tagline: "Twin rainforest waterfalls reached across a handcrafted suspension bamboo bridge",
        detail: "Fed by cold mountain springs tumbling down sheer basalt cliffs draped in ferns and wild hibiscus on Saint Vincent’s lush leeward coast."
      }
    ]
  },

  // ===========================================================================
  // SOUTH AMERICA (12 Nations)
  // ===========================================================================

  AR: {
    endonym: "Argentina",
    romanizedEndonym: "Argentina",
    biome: "steppe",
    biomeLabel: "Patagonian Icefields, Endless Pampas Grasslands & High Andean Peaks",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Quechuan, Tupian, Araucanian)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Quechua (Santiagueño), Guaraní (Corrientes), Mapudungun, Wichí & Qom (Toba)",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a la Argentina!",
      phraseNative: "¡Hola! ¡Che, qué alegría! Escuchemos el bandoneón, el bombo legüero y el tango argentino.",
      romanized: "¡Hola! ¡Che, qué alegría! Escuchemos el bandoneón, el bombo legüero y el tango argentino.",
      english: "Hello! What a joy! Let’s listen to the bandoneón, bombo legüero, and Argentine tango.",
      langTag: "es-419",
      languageName: "Rioplatense Spanish"
    },
    musicRegion: "andean_south_america",
    scaleId: "tango_harmonic",
    musicTrackId: "bandoneon_tango",
    instruments: [
      {
        id: "argentine_bandoneon",
        name: "Bandoneón",
        family: "Bisonoric Free-Reed Concertina (Aerophone)",
        voiceType: "bandoneon",
        shortDesc: "The dramatic button-bellows concertina whose aching sighs define Buenos Aires tango.",
        scholarNote: "Arriving from 19th-century Germany into Río de la Plata port salons, the 71-button bisonoric bandoneón sounds different pitches on push versus pull—giving maestros like Astor Piazzolla breathless phrasing and fiery rhythmic accents."
      },
      {
        id: "bombo_leguero",
        name: "Bombo Legüero",
        family: "Hollowed Ceibo-Trunk Double-Headed Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Northern Argentina’s thunderous folk drum named because its pulse carries a full league (legua) across valleys.",
        scholarNote: "Carved from a single soft ceibo log and headed with raw sheepskin or goatskin retaining its fur for a warm deep thump, the bombo legüero alternates rim clicks (aro) and head strokes to propel 6/8–3/4 chacarera and zamba dances."
      },
      {
        id: "guitarra_criolla_ar",
        name: "Guitarra Criolla",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "The soul of Pampas gaucho payadas and shimmering tango ensembles across Argentina.",
        scholarNote: "From wandering Pampas payadores improvising rhymed ten-line décima duels on horseback to Atahualpa Yupanqui’s poetic northern zambas, the nylon-string guitarra criolla anchors Argentine folk and urban music."
      }
    ],
    wonder: {
      animal: "Magellanic Penguin, Andean Condor & Patagonian Guanaco",
      dish: "Hand-Crimped Empanadas, Fire-Grilled Asado, Dulce de Leche Alfajores & Shared Yerba Mate",
      landmark: "Perito Moreno Glacier, Iguazú Devil’s Throat Falls & Mount Aconcagua",
      unesco: "Los Glaciares National Park, Iguazú National Park, Quebrada de Humahuaca & UNESCO Tango",
      festival: "Buenos Aires Tango World Championship, Cosquín National Folklore Festival & Mendoza Vendimia",
      contribution: "UNESCO-listed Tango music & dance, world’s first animated feature film (El Apóstol, 1917), giant Patagonian dinosaur fossils (Argentinosaurus), and Jorge Luis Borges literature",
      explorerFact: "Patagonia in southern Argentina was once the stomping ground of the LARGEST dinosaurs ever discovered—like Argentinosaurus, as long as three school buses—and Perito Moreno Glacier still booms daily as sapphire icebergs crash into Lake Argentino!",
      navigatorSummary: "Stretching 3,800 kilometers from roaring subtropical waterfalls and rainbow-striped northern Andean canyons across fertile Pampas prairies to wind-scoured Patagonian glaciers at the ‘End of the World’ in Tierra del Fuego, Argentina celebrates tango, football, literature, and shared mate.",
      scholarNote: "Argentina’s musical identity bridges two iconic worlds: urban Río de la Plata Tango—born in Buenos Aires and Montevideo tenements around the bandoneón—and rural folklore (chacarera, zamba, chamamé) propelled by the hollowed-log bombo legüero and poetic criolla guitar.",
      flagStory: "Created in 1812 by General Manuel Belgrano along the Paraná River, pale sky-blue and cloud-white horizontal bands showcase the radiant 32-ray golden Sun of May (Sol de Mayo), inspired by the Inca sun deity Inti breaking through clouds at independence."
    },
    landmarks: [
      {
        name: "Perito Moreno Glacier",
        lat: -50.4957,
        lon: -73.1376,
        kind: "natural",
        state: "Santa Cruz",
        tagline: "60-meter-tall advancing sapphire ice wall calving thunderously into Lake Argentino",
        detail: "Fed by the Southern Patagonian Ice Field, this rare equilibrium glacier periodically dams the Brazo Rico channel before shattering in spectacular turquoise ice arches."
      },
      {
        name: "Iguazú Falls (Garganta del Diablo)",
        lat: -25.6953,
        lon: -54.4367,
        kind: "natural",
        state: "Misiones",
        tagline: "275 thundering subtropical rainforest cascades plunging into the horseshoe Devil’s Throat",
        detail: "Surrounded by toucans, coatis, and iridescent blue morpho butterflies, Iguazú forms the largest waterfall system on Planet Earth."
      },
      {
        name: "Quebrada de Humahuaca & Seven-Color Hill",
        lat: -23.2044,
        lon: -65.3497,
        kind: "heritage",
        state: "Jujuy",
        tagline: "10,000-year-old Inca highland trade gorge striped in mineral reds, golds, and violets",
        detail: "Adobe towns like Purmamarca and Tilcara guard vibrant Quechua-Andean carnival coplas, pink-salt flats, and pre-Hispanic stone hillforts."
      },
      {
        name: "Mount Aconcagua",
        lat: -32.6532,
        lon: -70.0109,
        kind: "natural",
        state: "Mendoza",
        tagline: "6,961-meter ‘Stone Sentinel’—the highest mountain anywhere outside Asia",
        detail: "Towering above Mendoza’s high-altitude vineyards and arid Andean valleys, Aconcagua crowns the entire Western and Southern Hemispheres."
      },
      {
        name: "Teatro Colón & La Boca, Buenos Aires",
        lat: -34.6011,
        lon: -58.3831,
        kind: "culture",
        state: "Buenos Aires",
        tagline: "World-acclaimed acoustic opera house and brightly painted corrugated birthplace of Tango",
        detail: "From Caminito’s open-air tango dancers to Teatro Colón’s gilded horseshoe auditorium, Buenos Aires pulses with nocturnal music and literary cafés."
      },
      {
        name: "Valdés Peninsula Marine Sanctuary",
        lat: -42.5000,
        lon: -64.0000,
        kind: "wildlife",
        state: "Chubut",
        tagline: "Patagonian Atlantic headland sheltering Southern Right Whales, penguins, and elephant seals",
        detail: "Crystal sheltered bays serve as a vital calving sanctuary for endangered right whales right beside arid guanaco-roamed steppe."
      }
    ]
  },

  BO: {
    endonym: "Bolivia / Wuliwya",
    romanizedEndonym: "Bolivia",
    biome: "alpine",
    biomeLabel: "High Altiplano Sky-Mirrors, 6,000m Andes & Madidi Amazon Cloud Forests",
    languageFamily: "Indigenous Americas (Quechuan, Aymaran, Tupian) & Indo-European (Romance)",
    officialLanguage: "Spanish, Quechua, Aymara, Guaraní & 33 Official Indigenous Languages",
    indigenousLanguage: "Quechua (Qhichwa), Aymara (Aymar Aru), Guaraní & 30+ Amazonian and Chaco Nations",
    greeting: {
      native: "Kamisaraki! ¡Bienvenidos a Bolivia!",
      phraseNative: "Kamisaraki! Allillanchu! Descubramos el Salar de Uyuni, el charango y el Altiplano de Bolivia.",
      romanized: "Kamisaraki! ¡Bienvenidos a Bolivia!",
      english: "How are you (Aymara)! Welcome to discover Salar de Uyuni, charango, and the Altiplano of Bolivia.",
      langTag: "es-419",
      languageName: "Bolivian Spanish with Aymara & Quechua"
    },
    musicRegion: "andean_south_america",
    scaleId: "andean_minor",
    musicTrackId: "charango_andean",
    instruments: [
      {
        id: "bolivian_charango",
        name: "Charango",
        family: "Small Ten-String Andean Lute (Chordophone)",
        voiceType: "charango",
        shortDesc: "Bolivia’s sparkling ten-string mountain lute born in historic Potosí and shimmering across Andean folk music.",
        scholarNote: "Carved from seasoned naranjillo hardwood with five doubled courses in re-entrant tuning, the charango crystallized in 17th-century Potosí—today celebrated as Cultural Heritage of Bolivia through dizzying rasgueos and fluttering tremolo melodies."
      },
      {
        id: "bolivian_zampona_siku",
        name: "Zampoña (Siku Panpipes)",
        family: "Interlocking Reed Panpipes (Aerophone)",
        voiceType: "zampona",
        shortDesc: "Paired cane panpipes split between two cooperating players who literally share one breath-woven melody.",
        scholarNote: "Across Aymara and Quechua communities around Lake Titicaca and Oruro, siku ensembles divide notes strictly between ‘ira’ (leader) and ‘arka’ (follower) rows—embodying Andean reciprocity (ayni) in living sound."
      },
      {
        id: "bolivian_quena",
        name: "Quena & Tarkas (Andean Flutes)",
        family: "End-Blown Notched & Wooden Flutes (Aerophone)",
        voiceType: "flute",
        shortDesc: "Airy mountain bamboo quena and rain-season wooden tarka flutes echoing across the high Altiplano.",
        scholarNote: "Andean musical seasons govern instrumentation: breathy notched quenas sound during dry winter harvests while warm square-bored wooden tarkas call forth summer rains during Carnaval de Oruro."
      }
    ],
    wonder: {
      animal: "Andean Flamingo, Wild Vicuña & Spectacled Andean Bear",
      dish: "Juicy Baked Salteñas, Creamy Quinoa Soup & Spiced Purple-Corn Api Morado",
      landmark: "Salar de Uyuni Giant Sky-Mirror, Tiwanaku Ruins & Isla del Sol",
      unesco: "Carnaval de Oruro (UNESCO), Tiwanaku Pre-Inca Ruins, City of Potosí & Jesuit Missions of Chiquitos",
      festival: "Carnaval de Oruro (Diablada & Morenada) & Alasitas Miniature-Wish Fair of La Paz",
      contribution: "36 constitutionally recognized Indigenous nations, birthplace of the charango, Tiwanaku astronomy, and the world’s largest high-altitude mirror salt flat",
      explorerFact: "After a thin rain, Bolivia’s Salar de Uyuni salt flat turns into a giant crystal sky-mirror over 10,000 square kilometers wide—SO vast and flat that orbiting space satellites use it to calibrate their altitude lasers!",
      navigatorSummary: "Crowning the roof of the central Andes—with La Paz hanging dramatically inside a 3,650-meter canyon beneath snowy Illimani—while plunging east into hyper-biodiverse Madidi Amazon rainforests, the Plurinational State of Bolivia shines with living Aymara, Quechua, and lowland traditions.",
      scholarNote: "Pre-dating the Inca by over a millennium, the Aymara-rooted Tiwanaku civilization perfected raised-field suka qullu farming around Lake Titicaca; today Bolivia celebrates 37 official languages, the checkered Wiphala co-flag, and UNESCO-listed Oruro brass and siku panpipe orchestras.",
      flagStory: "Horizontal stripes of crimson (valor), golden yellow (Andean mineral and solar richness), and emerald green (Amazonian fertility) fly proudly alongside the 49-square rainbow Wiphala honoring the unity of all Andean Indigenous peoples."
    },
    landmarks: [
      {
        name: "Salar de Uyuni Salt Flat",
        lat: -20.1338,
        lon: -67.4891,
        kind: "natural",
        state: "Potosí",
        tagline: "10,582-square-kilometer prehistoric salt lake turning into Earth’s largest sky mirror",
        detail: "Crowned by giant-cactus Incahuasi Island and hexagonal salt crusts, Uyuni also cradles over half of South America’s lithium brine beneath its blinding surface."
      },
      {
        name: "Tiwanaku & Gateway of the Sun",
        lat: -16.5547,
        lon: -68.6733,
        kind: "heritage",
        state: "La Paz",
        tagline: "Monumental pre-Inca highland stone metropolis carved from single ten-ton andesite blocks",
        detail: "Flourishing between 400 and 1000 CE near Lake Titicaca, its sunken courtyard lined with sculpted stone faces and solstice-aligned Gateway of the Sun shaped Andean statecraft."
      },
      {
        name: "Isla del Sol, Lake Titicaca",
        lat: -16.0170,
        lon: -69.1770,
        kind: "culture",
        state: "La Paz",
        tagline: "Car-free sacred island revered in Inca cosmology as the birthplace of the Sun",
        detail: "At 3,812 meters above sea level—Earth’s highest navigable lake—ancient terraced footpaths link stone labyrinths and snowy Cordillera Real vistas."
      },
      {
        name: "Historic Silver City of Potosí",
        lat: -19.6189,
        lon: -65.7497,
        kind: "heritage",
        state: "Potosí",
        tagline: "4,090-meter Baroque highland city beneath towering Cerro Rico and birthplace of the charango",
        detail: "Once one of the largest cities in the 17th-century world, its Casa Nacional de la Moneda preserves historic timber coin-presses and Mestizo Baroque stonework."
      },
      {
        name: "Madidi National Park",
        lat: -14.3667,
        lon: -68.3333,
        kind: "wildlife",
        state: "La Paz",
        tagline: "Glacier-to-Amazon corridor ranked among the single most biodiverse parks on Earth",
        detail: "Descending from 6,000-meter snowpeaks straight to lowland rainforest rivers, Madidi harbors over 1,000 bird species, jaguars, and giant river otters."
      }
    ]
  },

  BR: {
    endonym: "Brasil",
    romanizedEndonym: "Brasil",
    biome: "tropical",
    biomeLabel: "Amazon Rainforest, Pantanal Jaguar Wetlands & Dramatic Atlantic Bays",
    languageFamily: "Indo-European (Romance) & 180+ Indigenous Americas Languages (Tupian, Macro-Jê, Arawakan)",
    officialLanguage: "Portuguese",
    indigenousLanguage: "Nheengatu (Tupian Amazonian Lingua Franca), Ticuna, Guarani, Yanomami & 180+ Indigenous Languages",
    greeting: {
      native: "Olá! Bem-vindos ao Brasil!",
      phraseNative: "Olá! Tudo bem? Vamos sentir o samba, o berimbau e as belezas naturais do Brasil!",
      romanized: "Olá! Tudo bem? Vamos sentir o samba, o berimbau e as belezas naturais do Brasil!",
      english: "Hello! How are you? Let’s feel the samba, berimbau, and natural wonders of Brazil!",
      langTag: "pt-BR",
      languageName: "Brazilian Portuguese"
    },
    musicRegion: "latin_caribbean",
    scaleId: "brazilian_samba_choro",
    musicTrackId: "samba_brazil",
    instruments: [
      {
        id: "brazilian_berimbau",
        name: "Berimbau",
        family: "Single-String Musical Bow with Gourd (Chordophone)",
        voiceType: "berimbau",
        shortDesc: "The hypnotic Afro-Brazilian bow whose buzzing wire and gourd resonator command every Capoeira circle.",
        scholarNote: "Crafted from flexible biriba wood, steel tire wire, and a hollowed cabaça gourd pressed against the player’s belly to sculpt eerie harmonic overtones, the berimbau dictates the tempo and strategy of UNESCO-listed Capoeira rodas in Bahia."
      },
      {
        id: "surdo_pandeiro_samba",
        name: "Surdo & Pandeiro Percussion",
        family: "Bass Drum & Tunable Jingle Frame Drum (Membranophone)",
        voiceType: "taiko",
        shortDesc: "The booming surdo heartbeat and nimble hand-played pandeiro driving Rio samba escolas and choro circles.",
        scholarNote: "While giant surdo bass drums establish the unmistakable two-beat gravitational pull of Carnival batucada, the crisp Brazilian pandeiro—played with lightning thumb, fingertip, and heel rolls—functions as a complete pocket drumkit."
      },
      {
        id: "violao_brazil",
        name: "Violão (Bossa Nova & 7-String Choro Guitar)",
        family: "Plucked Six- & Seven-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Luminous nylon-string guitar powering Rio’s whisper-cool Bossa Nova and intricate seven-string choro basslines.",
        scholarNote: "Through João Gilberto’s syncopated thumb-and-chord Bossa Nova ‘batida’ and the sweeping low-C countermelodies of Brazil’s seven-string violão in choro, Brazil transformed acoustic guitar harmony across the globe."
      }
    ],
    wonder: {
      animal: "Jaguar (Pantanal), Hyacinth Macaw & Pink Amazon River Dolphin (Boto)",
      dish: "Slow-Simmered Feijoada Black-Bean Stew, Warm Pão de Queijo Cheese Bread & Amazonian Açaí",
      landmark: "Christ the Redeemer above Guanabara Bay, Iguazu Falls & Amazon Meeting of Waters",
      unesco: "Rio de Janeiro Carioca Landscapes, Brasília, Pantanal, Historic Salvador da Bahia & UNESCO Capoeira",
      festival: "Rio & Salvador Carnivals, Parintins Amazon Boi-Bumbá & Festa Junina",
      contribution: "Samba, Bossa Nova, Choro, UNESCO Capoeira martial dance, Amazon rainforest ‘flying rivers,’ Oscar Niemeyer modernism, and Pelé’s football artistry",
      explorerFact: "Brazil’s vast Amazon Rainforest breathes out giant invisible ‘flying rivers’ of water vapor that rain down across South America—and the Amazon River is home to rare bubblegum-pink freshwater dolphins!",
      navigatorSummary: "Spanning nearly half of South America—from the sprawling Amazon Basin and jaguar-rich Pantanal wetlands to surreal Lençóis Maranhenses dune lagoons, Afro-Bahian Pelourinho plazas, and Rio’s granite Sugarloaf bays—Brazil pulses with joy and ecological majesty.",
      scholarNote: "Brazil’s sonic brilliance springs from deep regional variety: Bahian berimbau and samba de roda (UNESCO), Rio’s thunderous surdo batucada and refined Bossa Nova violão, Pernambuco’s frenetic frevo brass, and northeastern accordion forró and baião.",
      flagStory: "Inside a glowing golden diamond symbolizing natural wealth on lush rainforest green sits a celestial blue globe charting the exact starry sky over Rio de Janeiro at 8:30 AM on November 15, 1889 (with 27 stars—one for each state and the Federal District—crossed by ‘Ordem e Progresso’)."
    },
    landmarks: [
      {
        name: "Christ the Redeemer & Sugarloaf, Rio de Janeiro",
        lat: -22.9519,
        lon: -43.2105,
        kind: "heritage",
        state: "Rio de Janeiro",
        tagline: "38-meter Art Deco soapstone statue crowning 710-meter Corcovado above Guanabara Bay",
        detail: "Surrounded by Tijuca Urban Rainforest—one of the world’s largest hand-replanted urban jungles—gazing down on dramatic coastal granite peaks."
      },
      {
        name: "Iguazu Falls (Foz do Iguaçu)",
        lat: -25.6866,
        lon: -54.4447,
        kind: "natural",
        state: "Paraná",
        tagline: "Panoramic rainforest walkways facing 2.7 kilometers of roaring rainbow cascades",
        detail: "The Brazilian side delivers sweeping amphitheater vistas straight into the misty abyss of the Devil’s Throat waterfall."
      },
      {
        name: "Amazon Meeting of Waters (Encontro das Águas)",
        lat: -3.1360,
        lon: -59.9040,
        kind: "natural",
        state: "Amazonas",
        tagline: "Six-kilometer ribbon where tea-dark Rio Negro and sandy Rio Solimões flow side by side without mixing",
        detail: "Differences in temperature, speed, and sediment density keep the two immense rivers visually distinct as they unite near Manaus to form the Amazon."
      },
      {
        name: "Pantanal Tropical Wetlands",
        lat: -17.7500,
        lon: -57.0000,
        kind: "wildlife",
        state: "Mato Grosso / Mato Grosso do Sul",
        tagline: "World’s largest tropical wetland—Earth’s premier wild stronghold for Jaguars and Hyacinth Macaws",
        detail: "Seasonal floodplains turn into a dazzling wildlife mirror patrolled by giant river otters, capybaras, caimans, and jabiru storks."
      },
      {
        name: "Lençóis Maranhenses National Park",
        lat: -2.4859,
        lon: -43.1284,
        kind: "natural",
        state: "Maranhão",
        tagline: "1,500 square kilometers of snow-white dunes cradling thousands of crystal rainwater turquoise lagoons",
        detail: "Every rainy season turns rolling coastal white sand sheets into a surreal patchwork of swimmable emerald and cobalt desert pools."
      },
      {
        name: "Historic Pelourinho, Salvador da Bahia",
        lat: -12.9714,
        lon: -38.5089,
        kind: "culture",
        state: "Bahia",
        tagline: "Vibrant pastel Renaissance squares echoing nightly with Capoeira berimbaus and Olodum samba-reggae",
        detail: "Brazil’s first colonial capital remains the radiant cultural heart of Afro-Brazilian music, culinary dendê spice, and gilded Baroque churches."
      }
    ]
  },

  CL: {
    endonym: "Chile",
    romanizedEndonym: "Chile",
    biome: "alpine",
    biomeLabel: "Atacama Starry Desert, 4,300km Andean Spine, Fjords & Polynesian Rapa Nui",
    languageFamily: "Indo-European (Romance), Araucanian (Mapudungun) & Austronesian (Rapa Nui)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Mapudungun (Mapuche), Aymara, Quechua & Rapa Nui (Easternmost Polynesian Language)",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Chile!",
      phraseNative: "¡Hola! Mari mari! Recorramos desde el desierto de Atacama hasta la Patagonia y Rapa Nui en Chile.",
      romanized: "¡Hola! Mari mari — ¡Bienvenidos a Chile!",
      english: "Hello! Welcome to journey from the Atacama Desert to Patagonia and Rapa Nui in Chile.",
      langTag: "es-419",
      languageName: "Chilean Spanish (with Mapudungun Heritage)"
    },
    musicRegion: "andean_south_america",
    scaleId: "andean_minor",
    musicTrackId: "zampona_andean",
    instruments: [
      {
        id: "chilean_zampona_siku",
        name: "Zampoña (Andean Siku Panpipes)",
        family: "Interlocking Reed Panpipes (Aerophone)",
        voiceType: "zampona",
        shortDesc: "Airy northern Atacama and Altiplano panpipes central to Chilean Andean heritage and Nueva Canción.",
        scholarNote: "From Aymara patron fiestas in Tarapacá and Putre to iconic 1960s–70s Nueva Canción ensembles like Inti-Illimani and Quilapayún, interlocking zampoñas carry Chile’s highland musical voice across the world."
      },
      {
        id: "chilean_charango",
        name: "Charango",
        family: "Small Ten-String Andean Lute (Chordophone)",
        voiceType: "charango",
        shortDesc: "Bright, silvery mountain strumming weaving northern Andean dances with poetic Chilean folk ballads.",
        scholarNote: "Mastered by folklorist Violeta Parra and northern altiplano players alike, the charango joins the indigenous Mapuche kultrun kettle drum and 25-string central guitarrón chileno across Chile’s extraordinary musical geography."
      },
      {
        id: "chilean_quena",
        name: "Quena Flute & Guitarrón Chileno",
        family: "Notched End-Blown Flute & 25-String Lute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Expressive highland bamboo quena singing over soaring Andean valleys and central-valley payador poetry.",
        scholarNote: "Pairing breathy pentatonic quena lines from the far north with central Chile’s spirited 6/8 national cueca dance and southern Chiloé accordion waltzes showcases 4,300 kilometers of cultural range."
      }
    ],
    wonder: {
      animal: "Andean Condor, Huemul Deer, Humboldt Penguin & Andean Flamingo",
      dish: "Pastel de Choclo Sweet Corn Pie, Baked Empanadas de Pino & Chiloé Curanto Earth-Pit Feast",
      landmark: "Torres del Paine Granite Spires, Atacama ALMA Telescopes & Rapa Nui Moai",
      unesco: "Rapa Nui National Park (Easter Island), Historic Quarter of Valparaíso & Wooden Churches of Chiloé",
      festival: "Fiestas Patrias Cueca Celebrations, Tapati Rapa Nui & La Tirana Andean Dance Festival",
      contribution: "Earth’s premier deep-space astronomy hub (ALMA & Paranal), TWO Nobel Prize poets (Gabriela Mistral & Pablo Neruda), and Nueva Canción folk poetry",
      explorerFact: "Chile’s Atacama Desert is the driest non-polar desert on Planet Earth—with night skies SO dark and crystal-clear that scientists built giant radio telescopes (ALMA) there to photograph newborn planets billions of miles away!",
      navigatorSummary: "A dramatic geographical ribbon over 4,300 kilometers long yet averaging just 175 kilometers wide, Chile unites Mars-like Atacama salt lakes, sun-warmed central vineyards, glacial Patagonian towers, wooden-church archipelagos in Chiloé, and remote Polynesian Rapa Nui.",
      scholarNote: "Chile uniquely encompasses Indigenous Mapuche silverwork and sacred kultrun drumming in Wallmapu, northern Aymara altiplano panpipes, central valley poetic cueca and Violeta Parra’s Nueva Canción, and the Eastern Polynesian heritage of Rapa Nui’s carved volcanic moai.",
      flagStory: "‘La Estrella Solitaria’ (‘The Lone Star’) sets a crisp five-pointed white star of progress and honor inside Pacific-sky blue beside snowy Andean white and courageous crimson."
    },
    landmarks: [
      {
        name: "Torres del Paine National Park",
        lat: -50.9423,
        lon: -73.4068,
        kind: "natural",
        state: "Magallanes",
        tagline: "Three soaring 2,850-meter Patagonian granite fangs rising over turquoise glacial lakes",
        detail: "Wild pumas, guanacos, and Andean condors inhabit this windswept UNESCO Biosphere Reserve at the southern tip of the Andes."
      },
      {
        name: "Atacama Desert & ALMA Observatory",
        lat: -23.0234,
        lon: -67.7538,
        kind: "natural",
        state: "Antofagasta",
        tagline: "5,000-meter Chajnantor Plateau housing 66 giant radio telescopes peering to the edge of the universe",
        detail: "Near Valle de la Luna’s salt sculptures and flamingo-dotted lagoons, zero humidity creates Earth’s cleanest window into cosmic origins."
      },
      {
        name: "Rapa Nui (Easter Island) — Ahu Tongariki",
        lat: -27.1258,
        lon: -109.2770,
        kind: "heritage",
        state: "Valparaíso (Polynesia)",
        tagline: "Fifteen monumental volcanic-tuff Moai ancestor statues facing inland beneath Pacific trade winds",
        detail: "Carved by Polynesian master artisans from Rano Raraku quarry between 1250 and 1500 CE, nearly 900 sacred moai honor clan ancestors."
      },
      {
        name: "Historic Hilltop Quarter of Valparaíso",
        lat: -33.0472,
        lon: -71.6127,
        kind: "culture",
        state: "Valparaíso",
        tagline: "Amphitheater of rainbow-painted hillside murals linked by century-old cliffside funiculars",
        detail: "Former refuge of Nobel poet Pablo Neruda, Valparaíso’s winding stairways turn an entire Pacific port into an open-air art gallery."
      },
      {
        name: "Wooden Churches of Chiloé Archipelago",
        lat: -42.4820,
        lon: -73.7640,
        kind: "heritage",
        state: "Los Lagos",
        tagline: "16 shingled timber churches engineered with native wood joinery and zero iron nails",
        detail: "Fusing Huilliche Indigenous shipbuilding skills with Jesuit architecture, entire island communities once teamed oxen together to haul wooden homes across the sea (minga)."
      },
      {
        name: "Marble Caves of Lake General Carrera",
        lat: -46.6525,
        lon: -72.6119,
        kind: "natural",
        state: "Aysén",
        tagline: "Swirling turquoise glacial water reflecting cathedral-like 6,000-year-old water-carved marble vaults",
        detail: "Accessible only by kayak or skiff along the remote Carretera Austral, mineral light paints the banded calcium-carbonate caverns luminous cobalt."
      }
    ]
  },

  CO: {
    endonym: "Colombia",
    romanizedEndonym: "Colombia",
    biome: "tropical",
    biomeLabel: "Three-Cordillera Coffee Andes, Caribbean Forts, Pacific Jungles & Amazon",
    languageFamily: "Indo-European (Romance), Chibchan, Arawakan & Spanish Creole (Palenquero)",
    officialLanguage: "Spanish",
    indigenousLanguage: "Wayuunaiki (Wayuu), Nasa Yuwe, Emberá, Kogui & 65+ Indigenous Languages plus Palenquero Creole",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Colombia!",
      phraseNative: "¡Hola! ¡Qué chévere! Escuchemos la cumbia, la gaita, el vallenato y la marimba de Colombia.",
      romanized: "¡Hola! ¡Bienvenidos a Colombia!",
      english: "Hello! Welcome to listen to the cumbia, gaita, vallenato, and marimba of Colombia.",
      langTag: "es-419",
      languageName: "Colombian Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "vallenato_accordion",
        name: "Vallenato Accordion",
        family: "Diatonic Free-Reed Bellows (Aerophone)",
        voiceType: "accordion",
        shortDesc: "The spirited three-row button accordion carrying UNESCO-honored Vallenato storytelling across Caribbean plains.",
        scholarNote: "Born in Valledupar between the Sierra Nevada and Serranía del Perijá, Vallenato unites three cultural streams in one trio: the European button accordion, the Indigenous ribbed guacharaca scraper, and the Afro-Colombian caja hand drum."
      },
      {
        id: "gaita_colombiana",
        name: "Gaita Colombiana (Kuisi Cactus Flute)",
        family: "Duct Flute with Beeswax-Quill Head (Aerophone)",
        voiceType: "flute",
        shortDesc: "Ancient Indigenous Kogui & Zenú cactus flutes whose haunting duets birthed Caribbean Cumbia.",
        scholarNote: "Handcrafted from hollow cardón cactus stalks sealed with dark beeswax, charcoal, and a duck-feather mouthpiece, paired hembra (five-hole melody) and macho (two-hole bass) gaitas weave over tambor alegre drums in San Jacinto."
      },
      {
        id: "marimba_de_chonta",
        name: "Marimba de Chonta & Llanos Cuatro",
        family: "Palm-Wood Percussion & Four-String Lute (Idiophone)",
        voiceType: "marimba",
        shortDesc: "‘The Piano of the Jungle’—UNESCO-listed Pacific chonta-palm marimba powering joyful Afro-Colombian currulao.",
        scholarNote: "Suspended over bamboo resonators along the lush Pacific rivers of Chocó, Valle, and Nariño, two marimberos interlock shimmering ostinatos (bordonero and tiplero) beneath soaring cantadoras and conical cununo drums."
      }
    ],
    wonder: {
      animal: "Spectacled Andean Bear, Emerald Toucanet & Golden Poison Dart Frog",
      dish: "Warm Griddled Cheese Arepas, Hearty Bandeja Paisa, Ajiaco Soup & High-Andean Coffee",
      landmark: "Walled Port of Cartagena, Cocora Wax-Palm Valley & Ciudad Perdida",
      unesco: "Cartagena Fortress, Coffee Cultural Landscape, Chiribiquete Rock Art & UNESCO Vallenato & Pacific Marimba",
      festival: "Carnaval de Barranquilla (UNESCO), Medellín Feria de las Flores & Petronio Álvarez Pacific Festival",
      contribution: "MOST bird species of any country on Planet Earth (~1,950!), Cumbia & Vallenato music, Gabriel García Márquez’s magical realism, and world-finest emeralds",
      explorerFact: "Colombia holds the ALL-TIME world record for birds—almost 2,000 dazzling species including over 160 hummingbirds—and its Cocora Valley wax palms grow taller than 18-story skyscrapers!",
      navigatorSummary: "The ONLY South American nation touching both the Caribbean Sea and the Pacific Ocean, Colombia splits the mighty Andes into three verdant cordilleras sheltering misty coffee villages, lost Tayrona mountain cities, rainbow-algae rivers, and Amazon rock art.",
      scholarNote: "Few nations rival Colombia’s musical geography: Caribbean Cumbia driven by Indigenous gaita flutes, UNESCO Vallenato accordion storytelling, UNESCO Afro-Pacific marimba de chonta currulao, Andean bamboo-and-tiple bambucos, and eastern Llanos harp-and-cuatro joropo.",
      flagStory: "A bold double-width band of radiant golden yellow honors abundant sunshine, harvests, and sovereignty above deep ocean blue (symbolizing Colombia’s Pacific and Caribbean coasts) and crimson red (courage)."
    },
    landmarks: [
      {
        name: "Walled Old City & Castillo San Felipe, Cartagena",
        lat: 10.4236,
        lon: -75.5514,
        kind: "heritage",
        state: "Bolívar",
        tagline: "Bougainvillea-draped colonial balconies encircled by 11 kilometers of coral-stone sea ramparts",
        detail: "Guarded by the massive hillside Castillo San Felipe de Barajas, Cartagena inspired Nobel laureate Gabriel García Márquez’s finest novels."
      },
      {
        name: "Cocora Valley & Quindío Wax Palms",
        lat: 4.6378,
        lon: -75.4870,
        kind: "natural",
        state: "Quindío",
        tagline: "Misty emerald cloud-forest pastures crowned by Earth’s tallest palm trees (up to 60 meters)",
        detail: "Heart of Colombia’s UNESCO Coffee Cultural Landscape, where endangered Yellow-eared Parrots nest high in soaring Ceroxylon wax palms."
      },
      {
        name: "Ciudad Perdida (Teyuna), Sierra Nevada",
        lat: 11.0381,
        lon: -73.9253,
        kind: "heritage",
        state: "Magdalena",
        tagline: "1,200-year-old Tayrona terraced mountain city older than Machu Picchu by six centuries",
        detail: "Climbed via 1,200 mossy stone steps above jungle rivers, Teyuna remains deeply sacred to the descendant Kogui, Wiwa, and Arhuaco peoples."
      },
      {
        name: "Caño Cristales (‘River of Five Colors’)",
        lat: 2.2644,
        lon: -73.7944,
        kind: "natural",
        state: "Meta",
        tagline: "Crystal quartzite river blooming brilliant magenta, gold, emerald, and sapphire each rainy season",
        detail: "Unique endemic aquatic plants (Macarenia clavigera) ignite the riverbeds of Serranía de la Macarena in living liquid rainbows."
      },
      {
        name: "Salt Cathedral of Zipaquirá",
        lat: 5.0189,
        lon: -74.0094,
        kind: "culture",
        state: "Cundinamarca",
        tagline: "Monumental illuminated architectural sanctuary carved 180 meters deep inside an ancient halite salt mine",
        detail: "Honoring centuries of Muisca salt extraction on the Bogotá savanna, miners and sculptors hewed colossal luminous naves directly from solid rock salt."
      },
      {
        name: "Serranía de Chiribiquete National Park",
        lat: 0.9500,
        lon: -72.8000,
        kind: "heritage",
        state: "Caquetá / Guaviare",
        tagline: "Amazonian tabletop sandstone tepuis painted with over 75,000 ancient jaguar and dance pictographs",
        detail: "Called the ‘Maloka of the Jaguar,’ this colossal UNESCO wilderness safeguards uncontacted Indigenous groups and 20,000-year-old rock art."
      }
    ]
  },

  EC: {
    endonym: "Ecuador",
    romanizedEndonym: "Ecuador",
    biome: "tropical",
    biomeLabel: "Galápagos Volcanic Islands, Avenue of Volcanoes & Yasuní Amazon Basin",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Quechuan — Kichwa & Jivaroan)",
    officialLanguage: "Spanish (with Kichwa & Shuar as Official Languages of Intercultural Relations)",
    indigenousLanguage: "Kichwa (Ecuadorian Quechua), Shuar, Waorani, Tsáfiqui, Achuar & 9+ Other Living Languages",
    greeting: {
      native: "¡Hola! Alli shamushka Ecuador!",
      phraseNative: "¡Hola! Alli shamushka! Descubramos los volcanes, las Galápagos y la música de Ecuador.",
      romanized: "¡Hola! Alli shamushka Ecuador!",
      english: "Hello! Welcome (Kichwa) to discover the volcanoes, Galápagos, and music of Ecuador.",
      langTag: "es-419",
      languageName: "Ecuadorian Spanish & Kichwa"
    },
    musicRegion: "andean_south_america",
    scaleId: "andean_minor",
    musicTrackId: "zampona_andean",
    instruments: [
      {
        id: "ecuadorian_rondador_zampona",
        name: "Rondador & Zampoña Panpipes",
        family: "Single-Row & Double-Row Cane Panpipes (Aerophone)",
        voiceType: "zampona",
        shortDesc: "Ecuador’s signature fluttering cane panpipe crafted to sound two harmonizing notes in one breath.",
        scholarNote: "Unlike Bolivian-Peruvian paired sikus, the uniquely Ecuadorian rondador arranges up to 32 slender bamboo tubes in alternating pentatonic pairs so a single player sweeps shimmering two-note chords across Otavalo highland sanjuanitos."
      },
      {
        id: "ecuadorian_charango",
        name: "Charango & Andean Requinto",
        family: "Small Plucked Andean Lutes (Chordophone)",
        voiceType: "charango",
        shortDesc: "Crisp mountain strings blending Kichwa harvest dances with tender UNESCO-inscribed Ecuadorian pasillo ballads.",
        scholarNote: "Across the northern and central Sierra from Imbabura to Cuenca, charangos and high-pitched requinto guitars weave sparkling arpeggios through celebratory sanjuanitos and bittersweet pasillos."
      },
      {
        id: "esmeraldas_marimba_quena",
        name: "Quena Flute & Esmeraldas Marimba",
        family: "Notched Wind & Coastal Palm-Wood Marimba (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Linking misty Andean notched quena flutes with UNESCO-listed Afro-Ecuadorian coastal marimba chants.",
        scholarNote: "In northwestern Esmeraldas province, Afro-Ecuadorian communities celebrate UNESCO-recognized marimba chants, bombo drums, and guasá bamboo shakers alongside highland Kichwa quena melodies."
      }
    ],
    wonder: {
      animal: "Galápagos Giant Tortoise, Marine Iguana & Blue-Footed Booby",
      dish: "Locro de Papa Creamy Potato-Avocado Soup, Coastal Encebollado & Fine Arriba Cacao",
      landmark: "Galápagos Islands, Cotopaxi Snow Volcano, Mount Chimborazo & Historic Quito",
      unesco: "Galápagos Islands & City of Quito (World’s VERY FIRST Two UNESCO Sites, 1978) & Toquilla Straw Hats",
      festival: "Inti Raymi Sun Solstice in Otavalo & Mama Negra Festival of Latacunga",
      contribution: "Inspired Charles Darwin’s evolution theory, genuine handwoven Montecristi toquilla ‘Panama’ hats, constitutional Rights of Nature (2008), and oldest cacao domestication (5,300 years ago!)",
      explorerFact: "Because Earth bulges slightly outward around the equator, the snowy top of Ecuador’s Mount Chimborazo is actually the single point on Earth’s entire surface CLOSEST to the Moon and outer space!",
      navigatorSummary: "Named directly for the equatorial line straddling the northern Andes, compact Ecuador packs four dramatic worlds—Galápagos volcanic wildlife, Pacific surf coasts, the snow-crowned Avenue of Volcanoes, and hyper-diverse Yasuní Amazon rainforest—into one extraordinary land.",
      scholarNote: "Archaeologists in Ecuador’s upper Amazon (Santa Ana-La Florida) discovered 5,300-year-old cacao traces—making Ecuador the earliest known home of chocolate—while its music spans highland rondador panpipes, lyrical UNESCO pasillo, and Afro-Ecuadorian Esmeraldas marimba.",
      flagStory: "Double-height golden yellow (agricultural abundance and equatorial sun) rests above Pacific blue and courageous red, centering a crest crowned by a soaring Andean Condor perched above Mount Chimborazo and the Guayas River."
    },
    landmarks: [
      {
        name: "Galápagos Islands (Santa Cruz & Bartolomé)",
        lat: -0.7436,
        lon: -90.3128,
        kind: "wildlife",
        state: "Galápagos",
        tagline: "Volcanic ‘living laboratory of evolution’ with fearless giant tortoises and diving marine iguanas",
        detail: "Where cold Humboldt and Cromwell ocean currents meet the equator, Galápagos penguins swim right beside tropical sea turtles and blue-footed boobies."
      },
      {
        name: "Historic Center of Quito",
        lat: -0.2202,
        lon: -78.5123,
        kind: "heritage",
        state: "Pichincha",
        tagline: "2,850-meter Andean valley holding South America’s best-preserved gilded Baroque old town",
        detail: "Alongside the Galápagos, Quito became one of the very first two UNESCO World Heritage Sites ever inscribed on Earth in 1978."
      },
      {
        name: "Cotopaxi National Park",
        lat: -0.6838,
        lon: -78.4372,
        kind: "natural",
        state: "Cotopaxi",
        tagline: "5,897-meter textbook-symmetrical snow-capped volcano soaring over wild páramo grasslands",
        detail: "Crowning Alexander von Humboldt’s famed ‘Avenue of Volcanoes,’ its glacial flanks feed alpine lagoons frequented by Andean foxes and condors."
      },
      {
        name: "Mount Chimborazo",
        lat: -1.4693,
        lon: -78.8169,
        kind: "natural",
        state: "Chimborazo",
        tagline: "6,263-meter ice dome standing farthest from Earth’s center—closest summit to the stars",
        detail: "Wild herds of graceful vicuñas graze across high windswept slopes below Chimborazo’s shimmering equatorial glaciers."
      },
      {
        name: "Mitad del Mundo Equatorial Line",
        lat: -0.0022,
        lon: -78.4558,
        kind: "culture",
        state: "Pichincha",
        tagline: "Equatorial latitude 0°00′00″ measured by the 1736 French Geodesic Mission and ancient Quitu-Cara sun mounts",
        detail: "Just north of Quito, visitors can stand with one foot in the Northern Hemisphere and one foot in the Southern Hemisphere."
      }
    ]
  },

  GY: {
    endonym: "Guyana",
    romanizedEndonym: "Guyana",
    biome: "tropical",
    biomeLabel: "Guiana Shield Tabletop Falls, Pristine Amazon Canopy & Rupununi Savannas",
    languageFamily: "Indo-European (Germanic), English Creole, Cariban & Arawakan",
    officialLanguage: "English",
    indigenousLanguage: "Guyanese Creole (Creolese) & Nine Amerindian Languages (Macushi, Wapishana, Patamona, Lokono Arawak, Carib, Akawaio, Arekuna, Wai-Wai & Warrau)",
    greeting: {
      native: "Good day! Welcome to Guyana!",
      phraseNative: "Good day! Come hear the Steelpan and Tassa drums and marvel at Kaieteur Falls in Guyana!",
      romanized: "Good day! Come hear the Steelpan and Tassa drums and marvel at Kaieteur Falls in Guyana!",
      english: "Good day! Come hear the Steelpan and Tassa drums and marvel at Kaieteur Falls in Guyana!",
      langTag: "en-US",
      languageName: "Guyanese English & Creolese"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "guyanese_steelpan",
        name: "Steelpan",
        family: "Tuned Percussion (Idiophone)",
        voiceType: "steelpan",
        shortDesc: "Sparkling steelband orchestras brightening Georgetown’s Mashramani Republic Day celebrations.",
        scholarNote: "Guyana shares deep Caribbean musical kinship—its school and police steel orchestras anchor every February’s Mashramani (‘celebration after cooperative work,’ an Arawak word) with sunlit calypso and soca harmonies."
      },
      {
        id: "guyanese_tassa_drum",
        name: "Tassa Drum",
        family: "Clay/Shell Kettle Drum Ensemble (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Crackling high-energy kettle drums resonating through Phagwah, Diwali, and Indo-Guyanese weddings.",
        scholarNote: "Heated over small coals for razor-sharp pitch and played with flexible cane sticks alongside brass jhaal cymbals and deep dhol bass, tassa drives Guyana’s beloved Chutney and folk festivities."
      },
      {
        id: "shanto_calypso_guitar",
        name: "Shanto & Folk Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Acoustic storytelling guitars behind Guyana’s homegrown Shanto ballads and Rupununi string melodies.",
        scholarNote: "Pre-dating modern soca in Georgetown dance halls, Guyanese Shanto blended acoustic guitar, banjo, and witty Creolese chorus verses—complementing Afro-Guyanese Queh-Queh wedding hand-drums and Amerindian flute dances."
      }
    ],
    wonder: {
      animal: "Giant River Otter, Harpy Eagle, Jaguar & Hoatzin (Canje Pheasant — National Bird)",
      dish: "Amerindian Cassareep Pepperpot Stew, Golden Cook-Up Rice, Metemgee & Flaky Dhal Puri Roti",
      landmark: "Kaieteur Falls (World’s Largest Single-Drop Waterfall by Volume) & Iwokrama Rainforest",
      unesco: "Iwokrama Rainforest Conservation Model & Historic Timber Architecture of Georgetown",
      festival: "Mashramani Republic Carnival (February 23), Phagwah (Holi) & Amerindian Heritage Month",
      contribution: "Over 85% intact rainforest acting as a global carbon sink, Kaieteur Falls conservation, Mashramani cooperative celebration, and world-famous Demerara sugar",
      explorerFact: "Guyana’s awe-inspiring Kaieteur Falls plunges 226 meters in a single roaring vertical drop—nearly FIVE TIMES taller than Niagara Falls—making it the world’s largest single-drop waterfall by sheer volume!",
      navigatorSummary: "South America’s only officially English-speaking nation takes its name from an Indigenous word meaning ‘Land of Many Waters,’ uniting Atlantic seawalls and towering wooden cathedrals in Georgetown with vast untouched Guiana Shield rainforests and Rupununi savanna mesas.",
      scholarNote: "Cultural life in Guyana reflects a proud Caribbean-Guiana synthesis completely distinct from the Spanish Andes: Afro-Guyanese Queh-Queh chants, Indo-Guyanese tassa and chutney, Caribbean steelpan Mashramani, and nine living Amerindian nations preserving cassava cassareep gastronomy and forest stewardship.",
      flagStory: "Designed by renowned vexillologist Whitney Smith as ‘The Golden Arrowhead,’ a crimson hoist triangle edged in black surges inside a bright golden arrowhead edged in white across lush emerald green—pointing forward across rainforest wealth and mighty rivers."
    },
    landmarks: [
      {
        name: "Kaieteur Falls, Potaro River",
        lat: 5.1753,
        lon: -59.4805,
        kind: "natural",
        state: "Potaro-Siparuni",
        tagline: "226-meter roaring free-fall curtain plunging straight off a sandstone Guiana plateau",
        detail: "Mist-drenched giant tank bromeliads along its brink shelter the tiny jewel-bright Golden Rocket Frog, found nowhere else on Planet Earth."
      },
      {
        name: "St. George’s Cathedral, Georgetown",
        lat: 6.8122,
        lon: -58.1636,
        kind: "heritage",
        state: "Demerara-Mahaica",
        tagline: "43.5-meter Gothic Revival landmark built almost entirely from native Guyanese greenheart timber",
        detail: "Standing among the tallest freestanding wooden buildings on Earth, its luminous white-painted interior showcases 19th-century Caribbean carpentry."
      },
      {
        name: "Iwokrama Rainforest Canopy Walkway",
        lat: 4.6719,
        lon: -58.6850,
        kind: "wildlife",
        state: "Potaro-Siparuni",
        tagline: "30-meter-high suspension bridges threading an intact million-acre Amazon research reserve",
        detail: "Co-managed with local Makushi Indigenous communities, Iwokrama shelters jaguars, black caimans, giant anteaters, and crimson Guianan Cock-of-the-Rock."
      },
      {
        name: "Mount Roraima (Guiana Shield Tripoint)",
        lat: 5.1433,
        lon: -60.7625,
        kind: "natural",
        state: "Cuyuni-Mazaruni",
        tagline: "2,810-meter two-billion-year-old sheer sandstone fortress towering through clouds",
        detail: "Revered by Indigenous Pemón and Akawaio peoples as the ‘stump of the tree of all fruits,’ its misted tabletop plateau inspired ‘The Lost World.’"
      }
    ]
  },

  PE: {
    endonym: "Perú / Piruw",
    romanizedEndonym: "Perú",
    biome: "alpine",
    biomeLabel: "High Inca Andes, Sacred Valley, Pacific Coastal Deserts & Amazon Headwaters",
    languageFamily: "Indo-European (Romance) & Indigenous Americas (Quechuan & Aymaran)",
    officialLanguage: "Spanish, Quechua & Aymara",
    indigenousLanguage: "Quechua (Runasimi — 3.8M+ Speakers), Aymara, Asháninka, Awajún & 45+ Amazonian Languages",
    greeting: {
      native: "¡Hola! Allillanchu — ¡Bienvenidos al Perú!",
      phraseNative: "¡Hola! Allillanchu! Descubramos Machu Picchu, la zampoña, el charango y la herencia viva del Perú.",
      romanized: "¡Hola! Allillanchu! Descubramos Machu Picchu, la zampoña, el charango y la herencia viva del Perú.",
      english: "Hello! How are you (Quechua)! Let’s discover Machu Picchu, zampoña, charango, and the living heritage of Peru.",
      langTag: "es-419",
      languageName: "Peruvian Spanish & Quechua"
    },
    musicRegion: "andean_south_america",
    scaleId: "andean_minor",
    musicTrackId: "zampona_andean",
    instruments: [
      {
        id: "peruvian_zampona_siku",
        name: "Zampoña (Siku Panpipes)",
        family: "Interlocking Reed Panpipes (Aerophone)",
        voiceType: "zampona",
        shortDesc: "Twin rows of mountain reed tubes breathed in cooperative dialogue across Lake Titicaca and the Peruvian Andes.",
        scholarNote: "Centerpiece of Puno’s dazzling sikuri ensembles, two ranks of cane pipes—ira and arka—interlock note-for-note so communal ensembles literally braid (trenzando) unbroken pentatonic melodies over deep bombo drums."
      },
      {
        id: "peruvian_charango",
        name: "Charango",
        family: "Small Ten-String Andean Lute (Chordophone)",
        voiceType: "charango",
        shortDesc: "Crystalline high-voiced mountain lute sparkling through Ayacucho, Cusco, and Puno huayno songs.",
        scholarNote: "In southern Peruvian highlands from Ayacucho to Cusco, master charanguistas pluck delicate arpeggiated counterpoint and rapid tremolos tuned to distinct regional ‘temples’ for huayno and yaraví laments."
      },
      {
        id: "peruvian_quena",
        name: "Quena (Andean Notched Flute)",
        family: "End-Blown Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Peru’s ancient breath-driven bamboo flute heard continuously from Caral and Nazca times to modern Andes.",
        scholarNote: "Archaeological bone and cane quenas date back thousands of years across Peru; its U-shaped mouth notch gives soloists extraordinary dynamic range from whisper-soft sighing lows to soaring mountain overtones."
      }
    ],
    wonder: {
      animal: "Andean Condor, Vicuña (National Animal) & Spectacled Andean Bear",
      dish: "UNESCO Peruvian Ceviche, Lomo Saltado, Causa Limeña & Purple-Corn Chicha Morada",
      landmark: "Inca Citadel of Machu Picchu, Cusco Stonework, Lake Titicaca & Nazca Lines",
      unesco: "Machu Picchu, City of Cusco, Sacred City of Caral-Supe (5,000 Years Old!), Nazca Lines & Chan Chan",
      festival: "Inti Raymi (Inca Festival of the Sun in Cusco) & Fiesta de la Candelaria (Puno)",
      contribution: "Over 3,800 varieties of native potatoes, Inca mortarless earthquake-proof masonry, knotted quipu records, Caral (oldest civilization in the Americas), and global gastronomy",
      explorerFact: "Inca master masons carved giant limestone blocks at Machu Picchu and Cusco so precisely WITHOUT any mortar that you still cannot slide a single piece of paper between the stones—even after 500 years of earthquakes!",
      navigatorSummary: "Uniting arid coastal desert valleys hiding the 5,000-year-old Caral pyramids and giant Nazca geoglyphs with the sky-scraping Inca Andes and the mighty headwaters of the Amazon River, Peru stands as one of humanity’s six original cradles of civilization.",
      scholarNote: "Peru’s musical diversity bridges three grand ecosystems: Andean pentatonic huayno on interlocking zampoñas, quena, and charango; Lima’s coastal Afro-Peruvian wooden cajón box-drum, landó, and marinera waltzes; and hypnotic Amazonian cumbia amazónica.",
      flagStory: "Vertical crimson stripes flanking luminous white were inspired in 1820 when liberator José de San Martín awoke on the Paracas coast and watched a flock of crimson-and-white Andean flamingos (parihuanas) soaring skyward."
    },
    landmarks: [
      {
        name: "Historic Sanctuary of Machu Picchu",
        lat: -13.1631,
        lon: -72.5450,
        kind: "heritage",
        state: "Cusco",
        tagline: "15th-century Inca cloud-forest royal citadel balanced 2,430 meters high above the Urubamba Gorge",
        detail: "Built with astronomical Intihuatana solar stonework and cascading agricultural terraces framed by emerald Huayna Picchu peak."
      },
      {
        name: "Historic Cusco & Sacsayhuamán Fortress",
        lat: -13.5098,
        lon: -71.9817,
        kind: "heritage",
        state: "Cusco",
        tagline: "Capital of the Inca Empire (Tawantinsuyu) guarded by zigzag megalithic walls weighing 125 tons per stone",
        detail: "Every June 24, thousands gather on Sacsayhuamán’s granite terraces in Quechua ceremonial regalia for the Inti Raymi solstice festival."
      },
      {
        name: "Uros Floating Reed Islands, Lake Titicaca",
        lat: -15.8206,
        lon: -69.9708,
        kind: "culture",
        state: "Puno",
        tagline: "Hand-woven golden totora-reed islands floating across high-altitude sapphire Lake Titicaca",
        detail: "For centuries, Uros communities have continuously replenished buoyant reed platforms, homes, and curving dragon-prow reed boats at 3,812 meters."
      },
      {
        name: "Nazca Lines & Geoglyphs",
        lat: -14.7390,
        lon: -75.1300,
        kind: "heritage",
        state: "Ica",
        tagline: "Giant 2,000-year-old desert drawings of hummingbirds, monkeys, and condors visible from the sky",
        detail: "Created by removing sun-darkened iron-oxide pebbles to reveal pale coastal clay beneath, preserved intact by one of Earth’s driest climates."
      },
      {
        name: "Vinicunca Rainbow Mountain",
        lat: -13.8694,
        lon: -71.3030,
        kind: "natural",
        state: "Cusco",
        tagline: "5,200-meter Andean ridge painted in dramatic natural bands of mineral turquoise, lavender, gold, and red",
        detail: "Revealed as ancient snowcaps receded near sacred Ausangate glacier, fourteen colorful mineral layers stripe the high alpaca pastures."
      },
      {
        name: "Chan Chan Chimú Adobe Citadel",
        lat: -8.1060,
        lon: -79.0750,
        kind: "heritage",
        state: "La Libertad",
        tagline: "Largest pre-Columbian earthen city in the Americas, sculpted with ocean waves and pelicans",
        detail: "Capital of the coastal Chimú Kingdom (850–1470 CE), spanning 20 square kilometers of intricate friezed mud-brick palaces near Trujillo."
      }
    ]
  },

  PY: {
    endonym: "Paraguay / Paraguái",
    romanizedEndonym: "Paraguái",
    biome: "savanna",
    biomeLabel: "Gran Chaco Wilderness, Red-Earth Hills & Mighty Paraná River Basins",
    languageFamily: "Indigenous Americas (Tupian — Guaraní) & Indo-European (Romance)",
    officialLanguage: "Guaraní (Avañe'ẽ) & Spanish",
    indigenousLanguage: "Guaraní (Avañe'ẽ — spoken by ~90% of all Paraguayans!) plus Nivaclé, Ayoreo, Enxet & 15+ Indigenous Languages",
    greeting: {
      native: "Mba'éichapa! ¡Bienvenidos a Paraguay!",
      phraseNative: "Mba'éichapa! Tereguahẽ porãite! Escuchemos el arpa paraguaya y la guitarra de Paraguay.",
      romanized: "Mba'éichapa! ¡Bienvenidos a Paraguay!",
      english: "How are you (Guaraní)! Warm welcome to listen to the Paraguayan harp and guitar of Paraguay.",
      langTag: "es-419",
      languageName: "Guaraní & Paraguayan Spanish"
    },
    musicRegion: "andean_south_america",
    scaleId: "paraguayan_guarania",
    musicTrackId: "paraguayan_guitar",
    instruments: [
      {
        id: "arpa_paraguaya",
        name: "Paraguayan Harp (Arpa Paraguaya)",
        family: "Diatonic Frame Harp (Chordophone)",
        voiceType: "harp",
        shortDesc: "Paraguay’s dazzling 36-string wooden harp sparkling through rapid-fire polca paraguaya and tender guaranias.",
        scholarNote: "Evolved from Baroque harps introduced in 17th-century Guaraní Jesuit reductions and perfected by Félix Pérez Cardozo (composer of ‘Pájaro Campana’), its light cedar neck and fingernail-plucked nylon strings cascade in shimmering glissandos."
      },
      {
        id: "paraguayan_guitar",
        name: "Paraguayan Classical & Folk Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Lyrical nylon-string guitar honored worldwide through Paraguayan virtuoso-composer Agustín Barrios Mangoré.",
        scholarNote: "Combining intricate syncopated 6/8 folk strums (polca and rasguido doble) with the soaring Romantic concert works of Agustín Barrios—who signed his scores with his Guaraní name ‘Nitsuga Mangoré’—guitar is central to Paraguayan soul."
      },
      {
        id: "mimby_guarani_flute",
        name: "Mimby (Guaraní Bamboo Flute)",
        family: "End-Blown Bamboo & Panpipe Wind (Aerophone)",
        voiceType: "flute",
        shortDesc: "Gentle ancestral Guaraní forest cane flutes calling forth river and woodland songs across eastern Paraguay.",
        scholarNote: "Alongside the mbaraka gourd rattle and takuapu bamboo stamping tube played by Mbyá Guaraní elders, the sweet woody mimby flute links Paraguay’s living indigenous cosmology with modern symphonic folklore."
      }
    ],
    wonder: {
      animal: "Bare-Throated Bellbird (Pájaro Campana — National Bird), Giant Armadillo & Maned Wolf",
      dish: "Sopa Paraguaya Savory Cheese Cornbread, Warm Yuca Chipa Rings & Ice-Cold Herbal Tereré",
      landmark: "Jesuit Ruins of La Santísima Trinidad, Itaipú Dam & Gran Chaco Wilderness",
      unesco: "Jesuit Missions of La Santísima Trinidad de Paraná and Jesús de Tavarangue & UNESCO Tereré & Guarania",
      festival: "Festival del Ñandutí Lace (Itauguá), San Juan Folk Bonfires & Ypacaraí Lake Folklore Festival",
      contribution: "Americas’ most vibrantly bilingual Indigenous-European nation (Guaraní), 36-string Paraguayan harp, UNESCO Guarania music, spiderweb ñandutí lace, and UNESCO iced tereré",
      explorerFact: "Paraguay’s flag is one of the ONLY national flags in the entire world with TWO DIFFERENT pictures—the front shows a golden star inside olive and palm branches, while the back shows a lion guarding a red liberty cap!",
      navigatorSummary: "Cradled in the verdant heart of South America between the vast thorn-forest Gran Chaco and the fertile red-earth hills of the Paraguay and Paraná rivers, Paraguay uniquely speaks Indigenous Guaraní across everyday life, poetry, and shimmering harp song.",
      scholarNote: "Paraguay is the only nation in the Americas where an Indigenous language (Guaraní / Avañe'ẽ) is spoken by the vast majority of non-Indigenous and Indigenous citizens alike; its musical gifts include the crystalline arpa paraguaya, Agustín Barrios’s guitar masterpieces, and UNESCO-inscribed slow-flowing Guarania.",
      flagStory: "Red (justice), white (peace), and blue (liberty) horizontal stripes feature two distinct central emblems—the national Coat of Arms on the obverse and the Treasury Seal (‘Paz y Justicia’ lion) on the reverse."
    },
    landmarks: [
      {
        name: "Jesuit Missions of La Santísima Trinidad de Paraná",
        lat: -27.1319,
        lon: -55.7022,
        kind: "heritage",
        state: "Itapúa",
        tagline: "Red-sandstone 18th-century Guaraní-Baroque musical mission carved with angel musicians",
        detail: "Guaraní artisans built soaring vaulted stone churches and crafted violins and harps here, sculpting an iconic frieze of winged musicians right into the sanctuary walls."
      },
      {
        name: "Itaipú Hydroelectric Marvel",
        lat: -25.4081,
        lon: -54.5889,
        kind: "culture",
        state: "Alto Paraná",
        tagline: "Colossal nearly 8-kilometer clean-energy dam generating almost 100% of Paraguay’s electricity",
        detail: "Spanning the roaring Paraná River—whose Guaraní name Itaipú means ‘The Sounding Stone’—it stands among the modern Seven Wonders of Engineering."
      },
      {
        name: "Palacio de López & Historic Asunción",
        lat: -25.2778,
        lon: -57.6378,
        kind: "heritage",
        state: "Asunción",
        tagline: "‘Mother of Cities’ (1537) glowing golden along the Paraguay River bay beneath pink lapacho trees",
        detail: "One of South America’s oldest cities, where colonial plazas bustle with elders sharing icy herbal tereré in carved guampa horns."
      },
      {
        name: "Defensores del Chaco & Cerro León",
        lat: -20.4333,
        lon: -60.3500,
        kind: "wildlife",
        state: "Alto Paraguay",
        tagline: "Vast untamed Gran Chaco dry-forest refuge sheltering wild Jaguars, Pumas, and Chacoan Peccaries",
        detail: "Rising from flat thorn forests, ancient Cerro León hills protect species once thought extinct until rediscovered deep in Paraguay’s Chaco."
      }
    ]
  },

  SR: {
    endonym: "Suriname",
    romanizedEndonym: "Suriname",
    biome: "tropical",
    biomeLabel: "93% Pristine Amazon Rainforest, Timber Paramaribo & Turtle Beaches",
    languageFamily: "Indo-European (Germanic), English-based Creole (Sranan Tongo), Indo-Aryan, Austronesian & Cariban",
    officialLanguage: "Dutch",
    indigenousLanguage: "Sranan Tongo (National Lingua Franca), Saramaccan, Ndyuka, Lokono (Arawak), Kali’na (Carib), Trio, Wayana, Sarnami Hindustani & Surinamese Javanese",
    greeting: {
      native: "Odi! Welkom in Suriname!",
      phraseNative: "Odi! Fa waka? Welkom in Suriname — ontdek onze Kawina-drums, Kaseko en het regenwoud!",
      romanized: "Odi! Fa waka? Welkom in Suriname — ontdek onze Kawina-drums, Kaseko en het regenwoud!",
      english: "Greetings! How are you? Welcome to Suriname — discover our Kawina drums, Kaseko, and the rainforest!",
      langTag: "nl-NL",
      languageName: "Sranan Tongo & Surinamese Dutch"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "steelpan_caribbean",
    instruments: [
      {
        id: "kawina_skratji_drums",
        name: "Kawina & Skratji Drums",
        family: "Double-Headed Barrel & Bass Drums (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Suriname’s infectious Afro-Surinamese percussion heart—driving call-and-response Kawina and Kaseko dances.",
        scholarNote: "Pioneered in Paramaribo and Maroon river settlements along the Suriname and Marowijne rivers, interlocking timbal/koti-kawina hand drums and the towering cymbal-topped skratji bass drum propel exuberant street parades."
      },
      {
        id: "sranan_kaseko_brass_guitar",
        name: "Sranan Kaseko Brass & Guitar",
        family: "Syncopated Plucked Strings & Brass Ensemble (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Sunlit Surinamese Kaseko dance bands fusing upbeat Kawina rhythms with jazz horns, guitar, and calypso.",
        scholarNote: "Emerging in mid-20th-century Paramaribo from Kawina, brass street marches, and Caribbean dance music, Kaseko (‘casser le corps’ — dance vigorously) celebrates Suriname’s extraordinary cultural mosaic."
      },
      {
        id: "kaseko_marimba_claves",
        name: "Surinamese Gamelan & Kawina Percussion",
        family: "Tuned Metallic/Wood Percussion & Kwa-Kwa Bangi (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Vibrant percussion bridging Afro-Surinamese wooden kwa-kwa benches, Javanese-Surinamese gamelan, and Baithak Gana.",
        scholarNote: "Reflecting Suriname’s remarkable harmony of Maroon, Creole, Indigenous, Hindustani, and Javanese communities, percussive melodies ring everywhere from Paramaribo’s Owru Yari New Year block parties to Commewijne villages."
      }
    ],
    wonder: {
      animal: "Giant River Otter, Jaguar, Harpy Eagle & Giant Leatherback Sea Turtle",
      dish: "Baked Pom Tayer-Root Casserole, Surinamese Roti, Javanese Saoto Soup & Heri-Heri",
      landmark: "Historic Wooden Inner City of Paramaribo & Central Suriname Nature Reserve",
      unesco: "Historic Inner City of Paramaribo & Central Suriname Nature Reserve (93% Forested Carbon-Negative Nation!)",
      festival: "Owru Yari (Paramaribo New Year Street Celebration), Ketikoti Emancipation Day & Pagwa / Eid / Javanese Arrival",
      contribution: "Most forested country on Planet Earth (over 93% forest cover & carbon-negative!), architectural harmony where a mosque and synagogue stand side by side, and Kaseko music",
      explorerFact: "Over 93% of Suriname is blanketed in untouched Amazon rainforest—making it the MOST forested country on Planet Earth—and in downtown Paramaribo, South America’s oldest wooden synagogue stands peacefully right next door to the Caribbean’s largest mosque!",
      navigatorSummary: "South America’s smallest sovereign nation—and the only Dutch-speaking country in the Americas—unites white-painted 18th-century wooden architecture in Paramaribo with vast emerald Amazon rivers home to proud Maroon, Lokono, Kali’na, Hindustani, Javanese, and Chinese communities.",
      scholarNote: "Linguists and ethnomusicologists celebrate Suriname as an extraordinary bridge of continents: Dutch serves in schools while Sranan Tongo links everyday streets, Maroon villages preserve West African-rooted Apinti drum language and woodcarving, and Kaseko/Kawina dance beside Baithak Gana and Javanese gamelan.",
      flagStory: "Bold green borders honor Suriname’s vast Amazonian forests and hope, white bands signify peace and justice, a deep crimson center celebrates love and progress, and a radiant golden five-pointed star symbolizes unity across all ethnic groups."
    },
    landmarks: [
      {
        name: "Historic Inner City of Paramaribo",
        lat: 5.8253,
        lon: -55.1517,
        kind: "heritage",
        state: "Paramaribo",
        tagline: "Graceful 17th- and 18th-century white-timber Dutch-Caribbean buildings along the Suriname River",
        detail: "Includes St. Peter and Paul Cathedral—one of the largest wooden churches in the Western Hemisphere—and the famously peaceful neighboring synagogue and mosque on Keizerstraat."
      },
      {
        name: "Central Suriname Nature Reserve & Voltzberg",
        lat: 4.7167,
        lon: -56.2167,
        kind: "wildlife",
        state: "Sipaliwini",
        tagline: "1.6 million hectares of untouched primary Amazon forest crowned by the granite Voltzberg dome",
        detail: "Raleighvallen’s roaring river rapids shelter giant armadillos, harpy eagles, black spider monkeys, and over 400 tropical bird species."
      },
      {
        name: "Brownsberg Nature Park",
        lat: 4.9467,
        lon: -55.1833,
        kind: "natural",
        state: "Brokopondo",
        tagline: "500-meter laterite rainforest plateau overlooking sparkling Brokopondo Reservoir",
        detail: "Mist-cooled waterfalls cascade beneath ancient rainforest giants echoing with dawn choruses of red howler monkeys and golden-handed tamarins."
      },
      {
        name: "Galibi Nature Reserve",
        lat: 5.7500,
        lon: -54.0000,
        kind: "wildlife",
        state: "Marowijne",
        tagline: "Kali’na Indigenous coastal beaches hosting massive annual nestings of giant Leatherback Sea Turtles",
        detail: "Reached by wooden riverboat down the Marowijne estuary, nesting turtles crawl ashore each spring under bright equatorial starlight."
      }
    ]
  },

  UY: {
    endonym: "Uruguay",
    romanizedEndonym: "Uruguay",
    biome: "steppe",
    biomeLabel: "Rolling Atlantic Pampas, Coastal Sand Dunes & Río de la Plata Estuaries",
    languageFamily: "Indo-European (Romance) with Charrúa & Guaraní Toponymic Heritage",
    officialLanguage: "Spanish",
    indigenousLanguage: "Charrúa & Guaraní Heritage (preserved in Uruguay’s very name — ‘River of the Painted Birds’ — and river toponyms)",
    greeting: {
      native: "¡Hola! ¡Bienvenidos al Uruguay!",
      phraseNative: "¡Hola! ¡Bienvenidos al Uruguay! Escuchemos el candombe, el bandoneón y la rambla de Montevideo.",
      romanized: "¡Hola! ¡Bienvenidos al Uruguay!",
      english: "Hello! Welcome to Uruguay! Let’s listen to Candombe, bandoneón, and Montevideo’s Rambla.",
      langTag: "es-419",
      languageName: "Uruguayan Spanish"
    },
    musicRegion: "andean_south_america",
    scaleId: "tango_harmonic",
    musicTrackId: "bandoneon_tango",
    instruments: [
      {
        id: "candombe_tamboril_drums",
        name: "Candombe Tamboril Drums (Chico, Repique, Piano)",
        family: "Three-Voice Staved Barrel Drums (Membranophone)",
        voiceType: "taiko",
        shortDesc: "Montevideo’s iconic UNESCO-listed trio of wooden barrel drums lighting up Barrio Sur and Palermo streets.",
        scholarNote: "Warmed beside glowing bonfires before every Sunday llamada parade, the high ticking chico keeps crisp time, the deep booming piano anchors rolling bass phrases, and the mid-sized repique improvises electrifying syncopated solos—played with one wooden stick and one bare hand."
      },
      {
        id: "uruguayan_bandoneon",
        name: "Bandoneón",
        family: "Bisonoric Free-Reed Concertina (Aerophone)",
        voiceType: "bandoneon",
        shortDesc: "The dramatic button concertina co-born in Montevideo’s Río de la Plata cafés—including ‘La Cumparsita.’",
        scholarNote: "Uruguay co-holds UNESCO’s Tango inscription alongside Argentina: Montevideo composer Gerardo Matos Rodríguez penned ‘La Cumparsita’—the most famous tango melody in history—here in 1916."
      },
      {
        id: "guitarra_milonguera_uy",
        name: "Guitarra Milonguera",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm rolling nylon-string guitar accompanying Uruguayan rural milonga, payada, and satirical murga choirs.",
        scholarNote: "Championed by master songwriter Alfredo Zitarrosa alongside four-guitar ‘guitarras montevideanas’ backing ensembles, the milonga guitar blends Pampas poetry with African-rooted candombe swing."
      }
    ],
    wonder: {
      animal: "Rufous Hornero (Clay-Oven Bird), Capybara & Southern Right Whale",
      dish: "Wood-Fired Parilla Asado, Stacked Chivito Steak Sandwich & Constant Shared Yerba Mate",
      landmark: "Colonia del Sacramento Cobblestones, Montevideo Rambla & Cabo Polonio Dunes",
      unesco: "Historic Quarter of Colonia del Sacramento, Fray Bentos Industrial Landscape, UNESCO Candombe & UNESCO Tango",
      festival: "Montevideo Carnival (World’s Longest — 40+ Days!), Desfile de Llamadas & Murga Choirs",
      contribution: "Hosted and won the very first FIFA World Cup (1930), generates ~98% renewable electricity, wrote ‘La Cumparsita,’ and safeguards UNESCO Candombe drumming",
      explorerFact: "Uruguay generates nearly ALL of its electricity (up to 98%!) from clean wind, water, and solar power—and Montevideo’s joyous Carnival lasts over 40 straight nights, making it the LONGEST carnival on Earth!",
      navigatorSummary: "Tucked gracefully along the wide Río de la Plata estuary and golden Atlantic coast between Argentina and Brazil, tranquil Uruguay pairs cobblestone 17th-century alleys in Colonia, 22-kilometer seaside promenades in Montevideo, and wild sea-lion sand dunes at Cabo Polonio.",
      scholarNote: "Inscribed by UNESCO as Intangible Cultural Heritage of Humanity, Afro-Uruguayan Candombe resonates weekly across Montevideo’s historic Barrio Sur and Palermo neighborhoods via interlocking chico, repique, and piano tamboril ensembles alongside choral murga theater and Río de la Plata tango.",
      flagStory: "Nine crisp horizontal stripes of pure white and sky-blue honor Uruguay’s nine original departments, crowned in the upper hoist corner by the smiling 16-ray golden Sun of May (Sol de Mayo)."
    },
    landmarks: [
      {
        name: "Historic Quarter of Colonia del Sacramento",
        lat: -34.4714,
        lon: -57.8506,
        kind: "heritage",
        state: "Colonia",
        tagline: "Lantern-lit 1680 Portuguese-Spanish cobblestone lanes and iconic whitewashed lighthouse",
        detail: "Jutting gently into the Río de la Plata, Calle de los Suspiros preserves thick stone walls, tile roofs, and centuries of Atlantic maritime intrigue."
      },
      {
        name: "Montevideo Rambla & Ciudad Vieja",
        lat: -34.9065,
        lon: -56.2050,
        kind: "culture",
        state: "Montevideo",
        tagline: "22-kilometer continuous coastal promenade buzzing with sunset mate drinkers and Candombe drums",
        detail: "Linking Art Deco Palacio Salvo and historic Mercado del Puerto with golden urban beaches, the Rambla is Uruguay’s beloved open-air living room."
      },
      {
        name: "Casapueblo & Punta del Este",
        lat: -34.9094,
        lon: -55.0447,
        kind: "culture",
        state: "Maldonado",
        tagline: "Sculptural snow-white cliffside ‘living sculpture’ built by artist Carlos Páez Vilaró",
        detail: "Modeled after the mud dome of Uruguay’s clay-nest hornero bird, its curved white terraces overlook Atlantic sunsets near the iconic giant Fingers beach sculpture."
      },
      {
        name: "Cabo Polonio National Park",
        lat: -34.4044,
        lon: -53.7789,
        kind: "wildlife",
        state: "Rocha",
        tagline: "Off-grid coastal sand-dune village with zero paved roads and roaring colonies of South American Sea Lions",
        detail: "Reached only by rugged 4x4 truck across shifting golden dunes, its star-drenched nights glow solely from a sweeping 1881 lighthouse beam."
      },
      {
        name: "Quebrada de los Cuervos Gorge",
        lat: -32.9278,
        lon: -54.4556,
        kind: "natural",
        state: "Treinta y Tres",
        tagline: "Subtropical emerald canyon hidden unexpectedly inside Uruguay’s rolling prairie hills",
        detail: "Carved by the Yerbal Chico stream, its humid canyon walls create a microclimate sheltering giant ferns, waterfalls, and soaring turkey vultures."
      }
    ]
  },

  VE: {
    endonym: "Venezuela",
    romanizedEndonym: "Venezuela",
    biome: "tropical",
    biomeLabel: "Two-Billion-Year Sandstone Tepuis, Angel Falls, Orinoco Llanos & Coral Keys",
    languageFamily: "Indo-European (Romance), Cariban, Arawakan & Chibchan",
    officialLanguage: "Spanish",
    indigenousLanguage: "Wayuunaiki (Wayuu), Pemón, Warao, Yanomami, Kari’ña & 30+ Constitutionally Recognized Indigenous Languages",
    greeting: {
      native: "¡Hola! ¡Bienvenidos a Venezuela!",
      phraseNative: "¡Hola! ¡Qué chévere! Escuchemos el cuatro, el arpa llanera y las maravillas de Venezuela.",
      romanized: "¡Hola! ¡Bienvenidos a Venezuela!",
      english: "Hello! Welcome to listen to the cuatro, plains harp, and natural wonders of Venezuela.",
      langTag: "es-419",
      languageName: "Venezuelan Spanish"
    },
    musicRegion: "latin_caribbean",
    scaleId: "caribbean_major",
    musicTrackId: "marimba_latin",
    instruments: [
      {
        id: "cuatro_venezolano",
        name: "Cuatro Venezolano",
        family: "Four-String Plucked Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Venezuela’s iconic small four-string national guitar delivering razor-sharp percussive strumming in joropo.",
        scholarNote: "Tuned in re-entrant ‘cambur pintón’ intervals (A–D–F#–B), the cuatro acts simultaneously as harmony instrument and drumkit—using crisp right-hand muffled ‘charrasqueos’ to lock into dazzling 3/4-against-6/8 sesquiáltera cross-rhythms."
      },
      {
        id: "arpa_llanera_ve",
        name: "Arpa Llanera (Venezuelan Plains Harp)",
        family: "32-String Diatonic Frame Harp (Chordophone)",
        voiceType: "harp",
        shortDesc: "Cascading Orinoco-plains wooden harp leading high-energy Venezuelan joropo dances and llanero ballads.",
        scholarNote: "Strung with 32–33 crisp nylon strings over a warm cedar soundbox, the arpa llanera weaves virtuosic treble runs above bouncing thumb basslines, accompanied by explosive capacho maracas and percussive foot-stomping (zapateo)."
      },
      {
        id: "maracas_llaneras_furruco",
        name: "Maracas Llaneras & Gaitas Percussion",
        family: "Gourd Shakers & Friction/Drum Percussion (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Virtuosic wrist-snapped tapara maracas and Zulia’s festive furruco friction drums powering Christmas gaitas.",
        scholarNote: "In Venezuelan joropo, master maraqueros elevate paired gourd maracas into dazzling solo percussion instruments, while Lake Maracaibo’s gaita zuliana lights up December nights with cuatro, tambora, and resonant furruco bass."
      }
    ],
    wonder: {
      animal: "Venezuelan Troupial (Turpial — National Bird), Capybara & Orinoco Giant Anteater",
      dish: "Crisp Griddled Stuffed Arepas, Pabellón Criollo, Sweet Corn Cachapas & Festive Hallacas",
      landmark: "Angel Falls (Kerepakupai Merú — World’s Tallest Waterfall) & Mount Roraima Tepui",
      unesco: "Canaima National Park Tepuis, University City of Caracas, Coro & Dancing Devils of Corpus Christi",
      festival: "Dancing Devils of Yare (UNESCO), Caracas Philharmonic & Llanero Joropo Contests",
      contribution: "World’s tallest uninterrupted waterfall (979 m), El Sistema global youth orchestra education movement, sparking four-string cuatro & joropo, and Catatumbo eternal lightning",
      explorerFact: "Venezuela’s Angel Falls plunges nearly an ENTIRE KILOMETER (979 meters!) straight off a flat-topped prehistoric sandstone mountain—so high that half the falling water turns into swirling rainbow mist before even touching the jungle below!",
      navigatorSummary: "Sweeping from turquoise Los Roques coral cays and snow-dusted Mérida Andes across wide Orinoco Llanos plains to two-billion-year-old Guiana Shield sandstone tepuis in Canaima, Venezuela holds some of Earth’s most dramatic landscapes and exhilarating music.",
      scholarNote: "Venezuela’s musical prestige spans traditional Llanos joropo (cuatro, arpa llanera, maracas), Afro-Venezuelan coastal cumaco and mina drums of Barlovento, Lake Maracaibo’s spirited gaita zuliana, and El Sistema—the visionary music-education program that inspired youth orchestras across 70+ nations.",
      flagStory: "Designed by independence precursor Francisco de Miranda, golden yellow (earth’s riches), oceanic blue (the Caribbean), and crimson (valor) hold an upward white arc of eight five-pointed stars honoring the historic founding provinces plus Guayana."
    },
    landmarks: [
      {
        name: "Angel Falls (Kerepakupai Merú), Canaima",
        lat: 5.9701,
        lon: -62.5362,
        kind: "natural",
        state: "Bolívar",
        tagline: "979-meter world’s tallest uninterrupted waterfall plunging off sheer Auyán-tepui",
        detail: "Known in Indigenous Pemón as Kerepakupai Merú (‘Waterfall of the Deepest Place’), reached by motorized dugout curiara up misty jungle rivers."
      },
      {
        name: "Mount Roraima Tabletop Tepui",
        lat: 5.1433,
        lon: -60.7625,
        kind: "natural",
        state: "Bolívar",
        tagline: "Two-billion-year-old vertical sandstone sky-island cradling black-quartz labyrinths and carnivorous plants",
        detail: "One of the oldest geological formations exposed on Earth, its misted summit evolved rare tiny black pebble toads found nowhere else."
      },
      {
        name: "Los Roques Coral Archipelago",
        lat: 11.8500,
        lon: -66.7500,
        kind: "wildlife",
        state: "Federal Dependencies",
        tagline: "Over 300 glowing coral cays and sandbars circling one of the Caribbean’s purest shallow lagoons",
        detail: "Protected as a marine national park since 1972, sheltering pink starfish, nesting sea turtles, and thriving queen conch reefs."
      },
      {
        name: "Catatumbo Lightning Estuary, Lake Maracaibo",
        lat: 9.3422,
        lon: -71.7136,
        kind: "natural",
        state: "Zulia",
        tagline: "Earth’s ‘Lightning Capital’—flashing up to 28 brilliant silent bolts per minute over stilt-house villages",
        detail: "Warm lake breezes colliding nightly with cool Andean winds create the highest concentration of lightning on Planet Earth, historically guiding sailors as the ‘Maracaibo Beacon.’"
      },
      {
        name: "Mérida Andes & Pico Bolívar",
        lat: 8.5408,
        lon: -71.0464,
        kind: "natural",
        state: "Mérida",
        tagline: "4,978-meter snow-frosted Andean summit served by Mukumbarí, Earth’s highest and longest cable car",
        detail: "Rising from highland cloud forests to silvery frailejón páramo meadows above historic university town Mérida."
      }
    ]
  },

  // ===========================================================================
  // OCEANIA (14 Nations)
  // ===========================================================================

  AU: {
    endonym: "Australia",
    romanizedEndonym: "Australia",
    biome: "desert",
    biomeLabel: "Red Outback Monoliths, Great Barrier Reef, Eucalyptus Bush & Alpine Tasmania",
    languageFamily: "Indo-European (Germanic) & Pama-Nyungan (Aboriginal Australian)",
    officialLanguage: "English",
    indigenousLanguage: "Yolŋu Matha, Pitjantjatjara, Warlpiri, Arrernte, Kala Lagaw Ya & 250+ Aboriginal & Torres Strait Islander Languages",
    greeting: {
      native: "G'day! Welcome to Australia!",
      phraseNative: "G'day! Welcome to Australia — let's explore ancient Aboriginal Country, coral reefs, and the Outback!",
      romanized: "G'day! Welcome to Australia — let's explore ancient Aboriginal Country, coral reefs, and the Outback!",
      english: "G'day! Welcome to Australia — let's explore ancient Aboriginal Country, coral reefs, and the Outback!",
      langTag: "en-AU",
      languageName: "Australian English (with Aboriginal & Torres Strait Islander Heritage)"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "didgeridoo_australia",
    instruments: [
      {
        id: "didgeridoo_yidaki",
        name: "Didgeridoo (Yidaki)",
        family: "Natural Trumpet Drone (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "An ancient northern Australian eucalyptus drone instrument sculpted naturally by termites and circular breath.",
        scholarNote: "Originating among Yolŋu and neighboring Arnhem Land peoples at least 1,500 years ago, the yidaki pairs unbroken circular breathing with vocal-tract formant modulation to weave pulsing rhythmic harmonics across ancestral Songlines."
      },
      {
        id: "clapsticks_bilma",
        name: "Clapsticks (Bilma)",
        family: "Hardwood Concussion Sticks (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Paired ironwood percussion sticks struck crisply together to guide Yolŋu songmen and ceremonial dances.",
        scholarNote: "Carved from dense mulga or ironwood and adorned with clan ochre designs, bilma deliver razor-sharp rhythmic signals guiding Tempo shifts across manikay song cycles and corroboree dances."
      },
      {
        id: "australian_bush_guitar",
        name: "Australian Bush & Songline Guitar",
        family: "Plucked Six-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm storytelling acoustic guitars bridging rural Outback bush ballads with pioneering First Nations desert rock.",
        scholarNote: "From colonial shearer ballads to Yolŋu icons like Yothu Yindi and Gurrumul, acoustic guitars weave directly with yidaki drones and bilma clapsticks across modern Australian music."
      }
    ],
    wonder: {
      animal: "Red Kangaroo, Koala, Duck-Billed Platypus & Tasmanian Devil",
      dish: "Lemon-Myrtle Barramundi, Campfire Damper Bread, Meat Pies & Crisp Pavlova",
      landmark: "Sydney Opera House, Uluru Sandstone Monolith & Great Barrier Reef",
      unesco: "Great Barrier Reef, Uluru-Kata Tjuta National Park, Kakadu, Budj Bim & Sydney Opera House",
      festival: "Garma Yolŋu Cultural Festival (Arnhem Land) & Vivid Sydney Light Festival",
      contribution: "65,000+ years of Aboriginal Songlines and rock art, Wi-Fi invention (CSIRO), black-box flight recorder, cochlear ear implant, and marine reef science",
      explorerFact: "Australia’s Great Barrier Reef is the LARGEST living structure on Planet Earth—built by billions of tiny coral polyps stretching 2,300 kilometers so astronauts can spot it easily from outer space!",
      navigatorSummary: "An island continent ringed by turquoise coral seas and Southern Ocean cliffs, Australia spans fiery-red Outback monoliths, eucalyptus Blue Mountains, rainforest waterfalls, and cosmopolitan harbors—nurturing humanity’s oldest continuous living cultures.",
      scholarNote: "Aboriginal and Torres Strait Islander peoples developed intricate continental ecological stewardship—including 6,600-year-old stone eel-aquaculture channels at UNESCO-listed Budj Bim—while Arnhem Land yidaki and bilma encode ancestral Songline geography across the land.",
      flagStory: "Deep southern-ocean blue displays the Union Jack above the large seven-pointed Commonwealth Star (honoring the six states plus territories) and the shining five-star Southern Cross constellation."
    },
    landmarks: [
      {
        name: "Sydney Opera House",
        lat: -33.8568,
        lon: 151.2153,
        kind: "heritage",
        state: "New South Wales",
        tagline: "Jørn Utzon’s gleaming ceramic-tiled white sails crowning Bennelong Point in Sydney Harbour",
        detail: "Recognized as a 20th-century architectural masterpiece, its vaulted shells host over 1,500 music, dance, and First Nations performances every year."
      },
      {
        name: "Uluru (Ayers Rock), Uluru-Kata Tjuta",
        lat: -25.3444,
        lon: 131.0369,
        kind: "natural",
        state: "Northern Territory",
        tagline: "Sacred 348-meter sandstone monolith glowing fiery crimson at sunrise in Anangu Country",
        detail: "Rising from central desert plains beside the 36 domes of Kata Tjuta, its waterholes and rock caves hold millennia of living Tjukurpa creation stories."
      },
      {
        name: "Great Barrier Reef (Whitsundays & Outer Reef)",
        lat: -19.7775,
        lon: 149.2470,
        kind: "wildlife",
        state: "Queensland",
        tagline: "2,900 interconnected coral reefs and 900 emerald islands sheltering 1,500 fish species",
        detail: "Home to dugongs, giant clams, manta rays, and green sea turtles along the sunlit Coral Sea coast."
      },
      {
        name: "Kakadu National Park (Ubirr & Nourlangie)",
        lat: -12.4096,
        lon: 132.9574,
        kind: "heritage",
        state: "Northern Territory",
        tagline: "Tropical billabongs and sandstone escarpments guarding 20,000-year-old Aboriginal ochre rock art",
        detail: "Bininj/Mungguy Traditional Owners co-manage six distinct tropical seasons across crocodiles, magpie geese, and dramatic Jim Jim Falls."
      },
      {
        name: "Twelve Apostles, Great Ocean Road",
        lat: -38.6659,
        lon: 143.1049,
        kind: "natural",
        state: "Victoria",
        tagline: "Towering golden limestone sea stacks sculpted relentlessly by roaring Southern Ocean surf",
        detail: "Carved over 20 million years from coastal cliffs along Victoria’s dramatic Shipwreck Coast."
      },
      {
        name: "Cradle Mountain & Lake St Clair",
        lat: -41.6845,
        lon: 145.9511,
        kind: "wildlife",
        state: "Tasmania",
        tagline: "Glacial dolerite spires reflecting in alpine Dove Lake amid ancient mossy King Billy pines",
        detail: "Part of the Tasmanian Wilderness UNESCO Area, sheltering wild wombats, echidnas, platypuses, and Tasmanian devils."
      }
    ]
  },

  FJ: {
    endonym: "Viti / Fiji",
    romanizedEndonym: "Viti",
    biome: "island",
    biomeLabel: "Soft-Coral Barrier Reefs, Taveuni Waterfalls & Volcanic Highland Valleys",
    languageFamily: "Austronesian (Oceanic — Fijian), Indo-European (Germanic & Indo-Aryan)",
    officialLanguage: "English, Fijian (Vosa Vakaviti) & Fiji Hindi",
    indigenousLanguage: "Vosa Vakaviti (Fijian — Austronesian) & Rotuman",
    greeting: {
      native: "Bula vinaka! Mai sarava na vanua ko Viti!",
      phraseNative: "Bula vinaka! Mai sarava na vanua ko Viti — welcome to the lali drums and coral islands of Fiji!",
      romanized: "Bula vinaka! Mai sarava na vanua ko Viti — welcome to the lali drums and coral islands of Fiji!",
      english: "Warmest health and life! Come behold the land of Fiji — welcome to the lali drums and coral islands of Fiji!",
      langTag: "en-AU",
      languageName: "Fijian (Vosa Vakaviti) & Fijian English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "fijian_lali_slit_drum",
        name: "Lali Slit Drum",
        family: "Hollowed Hardwood Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Fiji’s monumental carved vesi-wood slit drums calling villages together and driving ceremonial meke dances.",
        scholarNote: "Carved from dense dark vesi hardwood in paired bass (lali ni meke) and higher voices and struck with smooth wooden beaters (i-uaua), Fijian lali once relayed news across miles of coastal water before modern radio."
      },
      {
        id: "derua_bamboo_stamping_tubes",
        name: "Derua Bamboo Stamping Tubes",
        family: "Pitched Stamping Bamboo Idiophone (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Graduated hollow bamboo tubes pounded vertically onto woven mats to produce deep, hollow musical harmonies.",
        scholarNote: "Played seated in synchronized circles by Fijian women during traditional meke dance-epics, varying bamboo lengths tune each derua to resonant interlocking thuds beneath radiant multi-part vocal choruses."
      },
      {
        id: "fijian_ukulele_stringband",
        name: "Fijian Ukulele & Sigidrigi Guitar",
        family: "Plucked Pacific Strings (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Sun-warmed coastal ukuleles and guitars accompanying joyful Fijian sigidrigi harmonized storytelling songs.",
        scholarNote: "Around village kava (yaqona) bowls across Viti Levu and the Yasawa islands, ukuleles and acoustic guitars cradle lush three- and four-part vocal harmonies celebrating hospitality and ocean voyages."
      }
    ],
    wonder: {
      animal: "Fijian Crested Iguana, Orange-Breasted Myzomela & Reef Manta Ray",
      dish: "Kokoda Coconut-Lime Marinated Reef Fish, Lovo Earth-Oven Roast & Rourou Taro Leaves",
      landmark: "Levuka Historic Port, Taveuni Bouma Waterfalls & Rainbow Reef Soft Corals",
      unesco: "Levuka Historical Port Town (UNESCO World Heritage)",
      festival: "Hibiscus Festival (Suva), Diwali in Fiji & Traditional Meke Dance Gatherings",
      contribution: "‘Soft Coral Capital of the World,’ swift double-hulled drua sailing canoes, world-champion Rugby Sevens artistry, and joyful ‘Bula’ vocal polyphony",
      explorerFact: "Because the 180° International Date Line meridian slices straight across Fiji’s lush Garden Island of Taveuni, you can literally stand with one foot in TODAY and the other foot in YESTERDAY!",
      navigatorSummary: "Scattered across more than 330 lush volcanic islands and glowing coral lagoons in the South Pacific, Fiji sits at the storied meeting place of Melanesia and Polynesia—blending iTaukei village ceremonies, Indo-Fijian culinary spice, and vibrant soft-coral reefs.",
      scholarNote: "Traditional iTaukei meke unites oral poetry, choreography, multi-part harmonic singing, carved vesi-wood lali slit drums, and vertical bamboo derua stamping tubes, while historic double-hulled Fijian drua canoes ranked among the fastest ocean sailing craft of the pre-industrial world.",
      flagStory: "Radiant South Pacific sky-blue displays the Union Jack beside Fiji’s heraldic coat of arms—featuring a golden British lion holding a cacao pod above sugarcane, coconut palms, bananas, and a white dove of peace."
    },
    landmarks: [
      {
        name: "Levuka Historical Port Town, Ovalau",
        lat: -17.6840,
        lon: 178.8342,
        kind: "heritage",
        state: "Eastern Division",
        tagline: "Fiji’s first capital—a timber-and-coral seafront town backed by dramatic green volcanic cliffs",
        detail: "Preserving 19th-century Pacific trading stores, ceremonial iTaukei stone seawalls, and colonial wooden facades along Beach Street."
      },
      {
        name: "Bouma National Heritage Park, Taveuni",
        lat: -16.8260,
        lon: 179.9500,
        kind: "natural",
        state: "Northern Division",
        tagline: "Three tiered emerald rainforest waterfalls plunging through the ‘Garden Island’ near the 180° Meridian",
        detail: "Tavoro Falls tumbles into natural volcanic swimming basins surrounded by rare Tagimoucia crimson-and-white blossoms."
      },
      {
        name: "Sigatoka Sand Dunes National Park",
        lat: -18.1650,
        lon: 177.4840,
        kind: "heritage",
        state: "Western Division",
        tagline: "60-meter wind-sculpted parabolic dunes holding 2,600-year-old Lapita ceramic pottery",
        detail: "Fiji’s first National Park preserves coastal mahogany forests and archaeological traces of the earliest Austronesian Pacific voyagers."
      },
      {
        name: "Yasawa Islands Blue Lagoon",
        lat: -16.9240,
        lon: 177.3820,
        kind: "natural",
        state: "Western Division",
        tagline: "Chain of 20 sun-drenched volcanic peaks ringed by crystal-clear limestone caves and coral gardens",
        detail: "Including the flooded Sawa-i-Lau cathedral sea grotto and seasonal manta-ray feeding channels."
      },
      {
        name: "Sri Siva Subramaniya Temple, Nadi",
        lat: -17.8065,
        lon: 177.4167,
        kind: "culture",
        state: "Western Division",
        tagline: "Vibrant Dravidian-style rainbow pagoda tower—the largest Hindu temple in the Southern Hemisphere",
        detail: "Hand-sculpted by Indian artisans with vivid wooden ceiling frescoes, celebrating Fiji’s rich multicultural Indo-Fijian heritage."
      }
    ]
  },

  FM: {
    endonym: "Micronesia",
    romanizedEndonym: "Micronesia",
    biome: "island",
    biomeLabel: "Basalt Lagoon Cities, Cloud-Wrapped High Islands & 600 Coral Atolls",
    languageFamily: "Austronesian (Oceanic — Micronesian & Nuclear Polynesian Outliers)",
    officialLanguage: "English (with Official State Languages: Pohnpeian, Chuukese, Yapese & Kosraean)",
    indigenousLanguage: "Pohnpeian, Chuukese, Yapese, Kosraean, Ulithian, Woleaian, Kapingamarangi & Nukuoro (Austronesian)",
    greeting: {
      native: "Kaselehlie! Kaselehlie maing!",
      phraseNative: "Kaselehlie! Welcome to the stone lagoons of Nan Madol and four island states of Micronesia!",
      romanized: "Kaselehlie! Welcome to the stone lagoons of Nan Madol and four island states of Micronesia!",
      english: "Warm greetings (Pohnpeian)! Welcome to the stone lagoons of Nan Madol and four island states of Micronesia!",
      langTag: "en-US",
      languageName: "Pohnpeian & Micronesian English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "pohnpeian_aip_drum",
        name: "Aip Hourglass Drum & Pounding Stones",
        family: "Carved Hardwood Hourglass Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Traditional Pohnpeian lizard- or stingray-skin hourglass drum accompanying royal chants and dances.",
        scholarNote: "Across Pohnpei, ceremonial songs also feature rhythmic ‘sakau’ basalt-stone pounding—producing bright ringing metallic chimes echoed by rhythmic lap-slapping during standing and seated community dances."
      },
      {
        id: "sewei_conch_shell",
        name: "Sewei Conch Shell Trumpet (Pū)",
        family: "Natural Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Deep booming triton-shell horn announcing traditional outrigger canoe landings and chief assemblies.",
        scholarNote: "Blown across Chuuk, Yap, Pohnpei, and Kosrae lagoons, the pierced triton conch sends unmistakable low-frequency signals over trade winds to summon navigators and clan councils."
      },
      {
        id: "micronesian_bamboo_flute",
        name: "Kosraean & Chuukese Bamboo Flute",
        family: "End-Blown & Nose Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Delicate island bamboo flute weaving gentle pentatonic airs alongside Yapese bamboo-stick dancing.",
        scholarNote: "From Yap’s mesmerizing rhythmic bamboo-stick dances (churu’) to Kosraean choir harmonies and Chuukese love songs, Micronesian music pairs intimate wind timbres with powerful vocal storytelling."
      }
    ],
    wonder: {
      animal: "Oceanic Manta Ray, Pohnpei Lorikeet & Hawksbill Sea Turtle",
      dish: "Fire-Roasted Breadfruit, Fresh Yellowfin Sashimi, Coconut-Simmered Taro & Sakau",
      landmark: "Megalithic Basalt Lagoon City of Nan Madol & Yap Rai Stone Money Banks",
      unesco: "Nan Madol: Ceremonial Centre of Eastern Micronesia (UNESCO World Heritage)",
      festival: "Yap Day Traditional Stick-Dance Festival & Pohnpei Liberation Cultural Games",
      contribution: "Monumental reef-top basalt engineering at Nan Madol, legendary Micronesian star-compass wayfinding (Master Navigator Mau Piailug!), and Yap’s carved stone currency",
      explorerFact: "Around 1200 CE, island engineers built the stone city of Nan Madol right on top of a Pacific coral reef by stacking giant hexagonal volcanic-rock ‘logs’ weighing up to 50 TONS each—creating a prehistoric ‘Venice of Stone’!",
      navigatorSummary: "Spanning 607 emerald volcanic islands and slender coral atolls across four distinct states—Yap, Chuuk, Pohnpei, and Kosrae—the Federated States of Micronesia preserves some of humanity’s greatest ocean-navigation mastery and megalithic Pacific architecture.",
      scholarNote: "Micronesian master navigator Mau Piailug of Satawal Atoll (Yap State) gifted traditional non-instrument star-and-swell wayfinding back to all of Polynesia in 1976 aboard the Hōkūleʻa, igniting a Pacific-wide cultural renaissance.",
      flagStory: "Light Pacific Ocean blue holds four bright white five-pointed stars arranged like a navigator’s compass rose—symbolizing the unity and equality of the four federated states: Yap, Chuuk, Pohnpei, and Kosrae."
    },
    landmarks: [
      {
        name: "Nan Madol Megalithic Lagoon City",
        lat: 6.8444,
        lon: 158.3350,
        kind: "heritage",
        state: "Pohnpei",
        tagline: "92 man-made basalt-log islets crisscrossed by tidal canals atop a coral reef",
        detail: "Ceremonial seat of the Saudeleur Dynasty, where massive naturally hexagonal basalt columns were rafted over open water to form ten-meter temple walls."
      },
      {
        name: "Yap Stone Money Banks (Rai Stones)",
        lat: 9.5144,
        lon: 138.1292,
        kind: "culture",
        state: "Yap",
        tagline: "Giant carved aragonite stone disks up to four meters tall lining village dance paths",
        detail: "Quarried 400 kilometers away in Palau and sailed home on bamboo rafts, Rai ownership is remembered orally by the whole community—an ancient ledger system."
      },
      {
        name: "Chuuk Lagoon Marine Sanctuary",
        lat: 7.4167,
        lon: 151.7833,
        kind: "wildlife",
        state: "Chuuk",
        tagline: "Vast turquoise barrier-reef lagoon encircling forested volcanic peaks and luminous coral reefs",
        detail: "Protected by a 225-kilometer outer barrier reef, its tranquil warm depths host vibrant soft corals, reef sharks, and green sea turtles."
      },
      {
        name: "Lelu Basalt Ruins & Sleeping Lady Ridge",
        lat: 5.3319,
        lon: 163.0258,
        kind: "heritage",
        state: "Kosrae",
        tagline: "14th-century royal coral-and-basalt walled compounds beneath misty emerald peaks",
        detail: "Sister megalithic site to Nan Madol, where ancient Kosraean kings governed from towering six-meter basalt compounds interlaced with canoe canals."
      }
    ]
  },

  KI: {
    endonym: "Kiribati",
    romanizedEndonym: "Kiribati",
    biome: "island",
    biomeLabel: "33 Low-Lying Equatorial Coral Atolls & Vast Phoenix Marine Reserve",
    languageFamily: "Austronesian (Oceanic — Micronesian)",
    officialLanguage: "Gilbertese (Taetae ni Kiribati) & English",
    indigenousLanguage: "Taetae ni Kiribati / Gilbertese (spoken by virtually 100% of I-Kiribati people — Austronesian)",
    greeting: {
      native: "Mauri! Kam na mauri!",
      phraseNative: "Mauri! Welcome to the coral atolls, maneaba dances, and four-hemisphere seas of Kiribati!",
      romanized: "Mauri! Welcome to the coral atolls, maneaba dances, and four-hemisphere seas of Kiribati!",
      english: "Blessings and health! Welcome to the coral atolls, maneaba dances, and four-hemisphere seas of Kiribati!",
      langTag: "en-AU",
      languageName: "Gilbertese (Taetae ni Kiribati) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "kiribati_bwaia_box_drum",
        name: "Bwaia Wooden Box Drum & Maneaba Clapping",
        family: "Hollowed Wooden Box Percussion (Idiophone)",
        voiceType: "bodhran",
        shortDesc: "Resonant wooden percussion box struck in accelerating bursts beneath majestic bird-like Kiribati dances.",
        scholarNote: "Inside the towering pandanus-thatched village maneaba meeting house, a choir surrounds a hollow wooden box struck with palms and rhythmic clapping to propel dancers mimicking the soaring frigatebird (te eitei)."
      },
      {
        id: "kiribati_pu_conch",
        name: "Te Bu (Conch Shell Trumpet)",
        family: "Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant ocean conch trumpet calling islanders across turquoise Tarawa and Gilbert lagoons.",
        scholarNote: "Sounded during dawn fishing departures and royal maneaba welcome protocols, the deep booming triton shell carries clearly over surf and trade winds."
      },
      {
        id: "kiribati_ukulele",
        name: "Kiribati Island Ukulele & Choral Harmony",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Bright shimmering ukuleles framing soaring I-Kiribati vocal harmonies across 33 Pacific atolls.",
        scholarNote: "Kiribati’s celebrated song traditions (te anene) blend crystalline multi-part choral singing with brisk ukulele strumming celebrating ancestors, navigation, and sea stewardship."
      }
    ],
    wonder: {
      animal: "Great Frigatebird (Te Eitei — National Bird), Bokikokiko Reed Warbler & Giant Manta Ray",
      dish: "Palusami Coconut-Creamed Reef Fish, Fresh Toddy Palm-Blossom Nectar & Pandanus Cake",
      landmark: "Phoenix Islands Protected Area, South Tarawa Lagoon & Kiritimati Coral Atoll",
      unesco: "Phoenix Islands Protected Area (One of Earth’s Largest UNESCO Marine Wildernesses)",
      festival: "Te Maeu Independence Celebrations & Traditional Maneaba Frigatebird Dance",
      contribution: "ONLY nation spanning ALL FOUR hemispheres at once, FIRST nation on Earth to ring in every New Year (UTC+14), and global ocean conservation leadership",
      explorerFact: "Kiribati is the ONLY country on Planet Earth that stretches into ALL FOUR hemispheres at the exact same time—Northern, Southern, Eastern, AND Western—and Kiritimati Atoll is the VERY FIRST place on Earth to greet every New Year!",
      navigatorSummary: "Spreading 33 luminous coral atolls and one raised coral island across 3.5 million square kilometers of equatorial Pacific Ocean—an ocean territory bigger than India—Kiribati shines with communal maneaba architecture, outrigger baurua canoe craft, and graceful bird-inspired dance.",
      scholarNote: "Pronounced ‘Kee-ree-bahs’ (from ‘Gilberts’), I-Kiribati culture centers on the sacred thatched maneaba hall where every clan holds a designated stone pillar (boti) and choreographed bino and ruoia dances trace fluid hand angles modeled directly after seabirds in flight.",
      flagStory: "A radiant golden frigatebird soars high over a 17-ray rising equatorial sun against crimson sky above alternating blue-and-white ocean waves—symbolizing the three island groups (Gilbert, Phoenix, and Line) and 17 Gilbert islands."
    },
    landmarks: [
      {
        name: "Phoenix Islands Protected Area (PIPA)",
        lat: -3.6167,
        lon: -172.1667,
        kind: "wildlife",
        state: "Phoenix Islands",
        tagline: "408,250-square-kilometer untouched oceanic coral wilderness and submerged seamount chain",
        detail: "One of Earth’s last truly intact coral archipelagos, acting as a vital coral-larvae nursery and refuge for millions of Pacific seabirds."
      },
      {
        name: "South Tarawa Lagoon & Bairiki Causeway",
        lat: 1.3290,
        lon: 172.9790,
        kind: "culture",
        state: "Gilbert Islands",
        tagline: "Slender crescent coral necklace curving around a shimmering turquoise lagoon",
        detail: "Home to Kiribati’s vibrant capital islets, traditional thatched maneaba assembly halls, and swift wooden outrigger sailing canoes."
      },
      {
        name: "Kiritimati (Christmas Island) Coral Atoll",
        lat: 1.8721,
        lon: -157.4278,
        kind: "natural",
        state: "Line Islands",
        tagline: "World’s largest coral atoll by land area—and the VERY FIRST inhabited land on Earth to welcome sunrise each day",
        detail: "Sitting inside UTC+14, its vast mosaic of turquoise saltwater flats hosts millions of nesting Sooty Terns and bonefish."
      },
      {
        name: "Abaiang Atoll Maneaba Villages",
        lat: 1.8529,
        lon: 172.9437,
        kind: "heritage",
        state: "Northern Gilbert Islands",
        tagline: "Tranquil northern coral ring preserving traditional pandanus-thatched village councils and outrigger crafts",
        detail: "Reached by traditional boat across the channel north of Tarawa, Abaiang showcases centuries-old I-Kiribati hospitality and lagoon stewardship."
      }
    ]
  },

  MH: {
    endonym: "Aolepān Aorōkin M̧ajeļ",
    romanizedEndonym: "Majeļ",
    biome: "island",
    biomeLabel: "29 Coral Ring Atolls, Wave-Charted Lagoons & Coconut Palm Islets",
    languageFamily: "Austronesian (Oceanic — Micronesian)",
    officialLanguage: "Marshallese (Kajin M̧ajeļ) & English",
    indigenousLanguage: "Kajin M̧ajeļ / Marshallese (Austronesian)",
    greeting: {
      native: "Yokwe! Yokwe kom!",
      phraseNative: "Yokwe! Welcome to the 29 coral atolls and master stick-chart navigators of the Marshall Islands!",
      romanized: "Yokwe! Welcome to the 29 coral atolls and master stick-chart navigators of the Marshall Islands!",
      english: "Love and greetings! Welcome to the 29 coral atolls and master stick-chart navigators of the Marshall Islands!",
      langTag: "en-US",
      languageName: "Marshallese (Kajin M̧ajeļ) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "marshallese_aje_drum",
        name: "Aje Hourglass Sharkskin Drum",
        family: "Carved Breadfruit Hourglass Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Traditional carved breadfruit-wood drum headed with sharkskin that drives celebratory Marshallese roro chants.",
        scholarNote: "Held in the lap during ancestral stick dances (jebwa) and communal celebrations, the aje hourglass drum punctuates intricate choral melodies and vigorous synchronized rhythmic clapping."
      },
      {
        id: "jilel_conch_shell",
        name: "Jilel Conch Shell Trumpet (Pū)",
        family: "Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant triton conch horn welcoming traditional outrigger walap canoes back across coral passes.",
        scholarNote: "Integral to Marshallese voyaging ceremonies, the clear booming blast of the jilel signals chiefs, welcomes visiting atoll delegations, and opens traditional harvest feasts."
      },
      {
        id: "marshallese_ukulele",
        name: "Marshallese Ukulele & Choir Harmony",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Radiant island ukuleles and guitars accompanying Majuro’s beloved four-part gospel and folk choirs.",
        scholarNote: "Across both the eastern Ratak (‘Sunrise’) and western Ralik (‘Sunset’) chains, bright ukulele bands and lush a cappella choral ensembles animate every holiday and canoe regatta."
      }
    ],
    wonder: {
      animal: "Green Sea Turtle, Grey Reef Shark (World’s Largest Shark Sanctuary!) & White Tern",
      dish: "Fire-Roasted Breadfruit, Fresh Coconut-Lime Tuna, Pandanus Paste (Jaan̄kūn) & Bwiro",
      landmark: "29 Coral Atolls, Alele Stick-Chart Museum & Bikini Atoll Historic Site",
      unesco: "Bikini Atoll Historic Site & Traditional Marshallese Rebbelib Stick-Chart Navigation",
      festival: "Jemenei Day, Canoe Festival (Waan Aelōñ in Majel) & Annual Christmas Jepta Singing",
      contribution: "Ingenious palm-rib ‘stick charts’ (rebbelib & mattang) mapping ocean swell refraction, world’s largest shark sanctuary (2M km²), and swift asymmetric walap sailing canoes",
      explorerFact: "Long before GPS or paper maps, Marshallese master navigators wove curved coconut-palm ribs and cowrie shells into ingenious ‘stick charts’ (rebbelib) to feel and map how ocean waves bounce around distant coral islands!",
      navigatorSummary: "Arranged in two nearly parallel oceanic arcs—Ratak (‘Sunrise’) and Ralik (‘Sunset’)—the Republic of the Marshall Islands spans 29 coral ring atolls and five isolated islands renowned for extraordinary ocean-wave science, woven pandanus handicrafts (amimono), and marine protection.",
      scholarNote: "Marshallese wayfinders (ri-meto) mastered ‘wave piloting’—sensing subtle intersecting swell refractions beneath their canoe hull with closed eyes—while today’s Waan Aelōñ in Majel youth program revives traditional outrigger building alongside climate leadership.",
      flagStory: "Deep Pacific blue is swept diagonally upward by broadening orange (courage and the Ratak Sunrise chain) and white (peace and the Ralik Sunset chain) rays beneath a 24-point white star—its four long points representing key centers and 24 points honoring every island municipality."
    },
    landmarks: [
      {
        name: "Majuro Atoll Lagoon & Alele Museum",
        lat: 7.0897,
        lon: 171.3803,
        kind: "heritage",
        state: "Ratak Chain",
        tagline: "Slender 64-kilometer coral necklace safeguarding historic stick charts and outrigger craftsmanship",
        detail: "Alele National Museum preserves rare woven rebbelib wave maps, traditional sailing models, and recorded Marshallese oral epics."
      },
      {
        name: "Arno Atoll Coral Reefs",
        lat: 7.0667,
        lon: 171.7000,
        kind: "wildlife",
        state: "Ratak Chain",
        tagline: "133 emerald palm islets ringing three crystal turquoise lagoons just across from Majuro",
        detail: "Famed for pristine coral walls, weaving artisans crafting delicate pandanus ‘killi bags,’ and abundant reef sharks."
      },
      {
        name: "Bikini Atoll Historic Reserve",
        lat: 11.5833,
        lon: 165.3833,
        kind: "heritage",
        state: "Ralik Chain",
        tagline: "UNESCO-inscribed coral atoll memorializing the dawn of the Nuclear Age and Marshallese resilience",
        detail: "Now a recovering coral sanctuary bearing sobering witness to the urgent global quest for nuclear peace and environmental restoration."
      },
      {
        name: "Laura Beach & Palm Peninsula",
        lat: 7.1430,
        lon: 171.0370,
        kind: "natural",
        state: "Majuro Atoll",
        tagline: "Breezy western white-sand tip shaded by breadfruit groves and clear turquoise reef flats",
        detail: "The widest fertile island on Majuro Atoll, celebrated for traditional taro pits, gentle lagoon surf, and glowing Pacific sunsets."
      }
    ]
  },

  NR: {
    endonym: "Naoero",
    romanizedEndonym: "Naoero",
    biome: "island",
    biomeLabel: "Raised Coral-Limestone Pinnacles, Inland Buada Lagoon & Equatorial Reef",
    languageFamily: "Austronesian (Oceanic — Micronesian)",
    officialLanguage: "Nauruan (Dorerin Naoero) & English",
    indigenousLanguage: "Dorerin Naoero / Nauruan (distinctive Micronesian Austronesian language spoken exclusively on Nauru)",
    greeting: {
      native: "Ekamowir omo!",
      phraseNative: "Ekamowir omo! Welcome to the coral pinnacles, Buada Lagoon, and island traditions of Naoero!",
      romanized: "Ekamowir omo! Welcome to the coral pinnacles, Buada Lagoon, and island traditions of Naoero!",
      english: "Warmest welcome and blessings! Welcome to the coral pinnacles, Buada Lagoon, and island traditions of Nauru!",
      langTag: "en-AU",
      languageName: "Nauruan (Dorerin Naoero) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "nauruan_slit_percussion",
        name: "Nauruan Wooden Slit Percussion & Rhythm Sticks",
        family: "Hardwood Slit Percussion & Clappers (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Crisp rhythmic wooden beaters and synchronized handclapping guiding traditional Nauruan dogoropa stick dances.",
        scholarNote: "Accompanied by exuberant choral chanting and rapid rhythmic striking of carved wooden dance wands, Nauruan percussion celebrates clan heritage across the island’s twelve historic tribes."
      },
      {
        id: "nauruan_conch_shell",
        name: "Conch Shell Horn (Pū)",
        family: "Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant sea-shell trumpet sounding across Anibare Bay for fishing launches and civic festivals.",
        scholarNote: "Deep-toned Pacific triton horns echo Nauru’s seafaring roots—calling communities together for Independence Day and Angam Day celebrations."
      },
      {
        id: "nauruan_ukulele",
        name: "Pacific Island Ukulele & String Harmonies",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm breezy ukulele strumming accompanying Nauruan harmonies at twilight beachfront gatherings.",
        scholarNote: "Blending traditional Micronesian vocal contours with bright Pacific string-band chords, island musicians celebrate Nauru’s unique history and athletic pride."
      }
    ],
    wonder: {
      animal: "Endemic Nauru Reed Warbler (Itsirir), Great Frigatebird & Black Noddy",
      dish: "Coconut-Crusted Reef Fish, Fresh Yellowfin Tuna Sashimi & Sweet Pandanus Pudding",
      landmark: "Anibare Bay Coral Pinnacles, Buada Inland Lagoon & Command Ridge",
      unesco: "Traditional Frigatebird-Taming (Itsi) & Raised Coral-Atoll Geological Heritage",
      festival: "Angam Day (October 26 — Celebration of Cultural Survival) & Independence Day",
      contribution: "World’s smallest sovereign island nation (21 km²), traditional hand-tamed frigatebird mastery, and world-class Pacific weightlifting champions",
      explorerFact: "Covering just 21 square kilometers in the central Pacific, Nauru is the SMALLEST island country on Planet Earth—you can drive all the way around the entire nation on one ring road in just 25 minutes!",
      navigatorSummary: "Rising as a single emerald oval of raised fossil coral reef just 42 kilometers south of the Equator, Nauru pairs dramatic sculpted limestone pinnacles at Anibare Bay with palm-ringed freshwater Buada Lagoon and fiercely proud twelve-tribe resilience.",
      scholarNote: "Every October 26, Nauru celebrates Angam Day (‘Homecoming’) honoring the historic moment in 1932 when the Nauruan population recovered to 1,500 after devastating epidemics—celebrated with choir songs, stick dances, and traditional milkfish pond stewardship in Buada Lagoon.",
      flagStory: "Deep navy Pacific ocean is bisected by a crisp golden stripe representing the Equator—with a luminous white 12-pointed star positioned just south of the line to show Nauru’s exact geographic home and its twelve ancestral indigenous tribes."
    },
    landmarks: [
      {
        name: "Anibare Bay Coral Pinnacles",
        lat: -0.5297,
        lon: 166.9508,
        kind: "natural",
        state: "Anibare District",
        tagline: "Dramatic ancient coral-limestone sea spires guarding Nauru’s sweeping white-sand eastern cove",
        detail: "Formed millions of years ago by ocean uplift, jagged reef pinnacles frame warm turquoise surf and sunrise fishing boats."
      },
      {
        name: "Buada Inland Lagoon",
        lat: -0.5389,
        lon: 166.9219,
        kind: "natural",
        state: "Buada District",
        tagline: "Lush palm-ringed brackish oasis nestled unexpectedly inside Nauru’s central plateau",
        detail: "Surrounded by pandanus, breadfruit, and flowering frangipani, Buada is Nauru’s only inland district and historic milkfish aquaculture sanctuary."
      },
      {
        name: "Command Ridge Summit",
        lat: -0.5314,
        lon: 166.9169,
        kind: "heritage",
        state: "Aiwo / Buada",
        tagline: "Nauru’s highest crest (71 meters), offering 360-degree panoramas across the entire nation",
        detail: "Look out simultaneously across the turquoise Pacific horizon, inland limestone pinnacles, and Buada’s verdant canopy."
      },
      {
        name: "Moqua Underground Well & Caves",
        lat: -0.5469,
        lon: 166.9217,
        kind: "natural",
        state: "Yaren District",
        tagline: "Hidden subterranean crystal freshwater cavern filtering naturally beneath Nauru’s coral cap",
        detail: "Historically an essential dry-season drinking source for Nauruan clans, nestled inside cool limestone grottos near Yaren."
      }
    ]
  },

  NZ: {
    endonym: "Aotearoa / New Zealand",
    romanizedEndonym: "Aotearoa",
    biome: "temperate",
    biomeLabel: "Glacial Southern Alps, Emerald Fiordland, Geothermal Valleys & Kauri Forests",
    languageFamily: "Austronesian (Oceanic — Polynesian) & Indo-European (Germanic)",
    officialLanguage: "English, Te Reo Māori & New Zealand Sign Language",
    indigenousLanguage: "Te Reo Māori (Austronesian — Eastern Polynesian) & Moriori Heritage",
    greeting: {
      native: "Kia ora! Nau mai ki Aotearoa!",
      phraseNative: "Kia ora! Nau mai, haere mai ki Aotearoa — explore the taonga pūoro flutes and dramatic peaks of New Zealand!",
      romanized: "Kia ora! Nau mai, haere mai ki Aotearoa — explore the taonga pūoro flutes and dramatic peaks of New Zealand!",
      english: "Be well! Welcome to Aotearoa — explore the traditional Māori flutes and dramatic peaks of New Zealand!",
      langTag: "en-NZ",
      languageName: "Te Reo Māori & New Zealand English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "taonga_puoro_koauau",
        name: "Taonga Pūoro (Kōauau Flute)",
        family: "Carved End-Blown Wooden/Bone Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Sacred Māori ‘singing treasure’—a short carved flute whose intimate breath mirrors native forest birdsong.",
        scholarNote: "Revitalized by master artisans Hirini Melbourne and Richard Nunns, the three-hole kōauau and sinuous nguru nose flute converse directly with the wind and tui birdcalls across Māori storytelling, healing, and welcoming ceremonies."
      },
      {
        id: "putatara_conch_shell",
        name: "Pūtātara Conch Shell",
        family: "Carved Wooden-Mouthpiece Marine Trumpet (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant Pacific triton shell fitted with an intricately carved wooden mouthpiece announcing formal pōwhiri welcomes.",
        scholarNote: "Sounded across the marae courtyard at dawn during Matariki and ceremonial arrivals, the resonant call of the pūtātara bridges Aotearoa with its ancestral Eastern Polynesian voyaging origins."
      },
      {
        id: "pahu_poi_percussion",
        name: "Pahū Slit Gong & Poi Rhythm Percussion",
        family: "Carved Timber Gong & Swung Rhythmic Poi (Idiophone)",
        voiceType: "bodhran",
        shortDesc: "Suspended carved wooden pahū war-gongs and rhythmic twirling poi percussion animating thrilling kapa haka.",
        scholarNote: "During Te Matatini kapa haka championships, thunderous synchronized foot stomping (takahia), body slaps, humming pūrerehua bullroarers, and crisp rhythmic poi beats accompany soaring multi-part waiata choruses."
      }
    ],
    wonder: {
      animal: "Nocturnal Kiwi Bird, Flightless Kākāpō Parrot, Kea Alpine Parrot & Ancient Tuatara",
      dish: "Geothermal Hāngī Earth-Oven Feast, Crisp Pavlova with Kiwifruit & Golden Mānuka Honey",
      landmark: "Milford Sound (Piopiotahi) Fjords, Aoraki / Mount Cook & Rotorua Geysers",
      unesco: "Te Wahipounamu South West New Zealand Fjords & Tongariro Dual-Heritage Volcanic Park",
      festival: "Matariki (Māori New Year — Pleiades Rising) & Te Matatini National Kapa Haka Festival",
      contribution: "First self-governing country to grant women the right to vote (1893), legal personhood for Whanganui River, Māori whakairo woodcarving, and Sir Edmund Hillary’s Everest ascent",
      explorerFact: "Aotearoa New Zealand has ZERO native land snakes—and its curious flightless national bird, the Kiwi, lays a giant egg nearly a QUARTER of its own body weight!",
      navigatorSummary: "Sculpted by tectonic fire and ice across two dramatic South Pacific islands, Aotearoa (‘Land of the Long White Cloud’) unites steaming geothermal geysers, snow-clad Southern Alps, glassy emerald fjords, and proud Māori kaitiakitanga environmental guardianship.",
      scholarNote: "Arriving by double-hulled waka hourua ocean canoes around 1250–1300 CE, Māori ancestors developed luminous whakairo carving, tā moko tattoo art, kapa haka performing epics, and the subtle microtonal world of taonga pūoro (‘singing treasures’).",
      flagStory: "Deep Southern Ocean blue carries the Union Jack beside four crimson stars bordered in pure white—charting the brightest stars of the Southern Cross constellation (Crux) above Pacific waters."
    },
    landmarks: [
      {
        name: "Milford Sound (Piopiotahi), Fiordland",
        lat: -44.6414,
        lon: 167.8974,
        kind: "natural",
        state: "Southland",
        tagline: "1,692-meter Mitre Peak plunging sheer into dark-mirror glacier waters lined with roaring waterfalls",
        detail: "Carved by Ice Age glaciers and bathed in rainforest rain, bottlenose dolphins and rare Fiordland crested penguins glide past sheer cliffs."
      },
      {
        name: "Aoraki / Mount Cook National Park",
        lat: -43.5950,
        lon: 170.1418,
        kind: "natural",
        state: "Canterbury",
        tagline: "3,724-meter ‘Cloud Piercer’ crowning the snow-draped Southern Alps beside the Tasman Glacier",
        detail: "Named for Ngāi Tahu ancestor Aoraki, it sits beside the Aoraki Mackenzie International Dark Sky Reserve—one of Earth’s purest stargazing sanctuaries."
      },
      {
        name: "Rotorua & Te Whakarewarewa Geothermal Valley",
        lat: -38.1368,
        lon: 176.2497,
        kind: "culture",
        state: "Bay of Plenty",
        tagline: "30-meter erupting Pōhutu Geyser, bubbling mud pools, and living Te Arawa Māori marae heritage",
        detail: "Home to the New Zealand Māori Arts and Crafts Institute where master carvers sculpt sweeping waka canoes and meeting houses."
      },
      {
        name: "Tongariro National Park",
        lat: -39.1333,
        lon: 175.6417,
        kind: "heritage",
        state: "Manawatū-Whanganui",
        tagline: "Emerald volcanic crater lakes and sacred alpine peaks gifted by Ngāti Tūwharetoa paramount chief Te Heuheu Tūkino IV",
        detail: "The first site in the world recognized by UNESCO as a dual Cultural and Natural Landscape for its living spiritual bond with Māori."
      },
      {
        name: "Waitangi Treaty Grounds, Bay of Islands",
        lat: -35.2662,
        lon: 174.0811,
        kind: "heritage",
        state: "Northland",
        tagline: "Birthplace of modern Aotearoa where Te Tiriti o Waitangi was signed in 1840",
        detail: "Houses the breathtaking 35-meter carved kauri war canoe Ngātokimatawhaorua beside sweeping Pacific island vistas."
      }
    ]
  },

  PG: {
    endonym: "Papua Niugini",
    romanizedEndonym: "Papua Niugini",
    biome: "tropical",
    biomeLabel: "Cloud-Shrouded 4,500m Highlands, Sepik Spirit Rivers & Coral-Triangle Reefs",
    languageFamily: "Trans-New Guinea, Austronesian & English-based Creole (Tok Pisin)",
    officialLanguage: "Tok Pisin, Hiri Motu & English",
    indigenousLanguage: "840+ Living Languages (MOST of Any Nation on Earth! — Enga, Melpa, Tolai, Motu, Chimbu, Kuman & 830+ Trans-New Guinea & Austronesian Tongues)",
    greeting: {
      native: "Gude! Welkam long Papua Niugini!",
      phraseNative: "Gude! Welkam long Papua Niugini — hear the kundu and garamut drums of Earth’s most linguistically diverse nation!",
      romanized: "Gude! Welkam long Papua Niugini — hear the kundu and garamut drums of Earth’s most linguistically diverse nation!",
      english: "Good day! Welcome to Papua New Guinea — hear the kundu and garamut drums of Earth’s most linguistically diverse nation!",
      langTag: "en-AU",
      languageName: "Tok Pisin & Papua New Guinean English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "kundu_hourglass_drum",
        name: "Kundu Hourglass Drum",
        family: "Carved Wooden Lizard-Skin Drum (Membranophone)",
        voiceType: "bodhran",
        shortDesc: "Papua New Guinea’s iconic waisted hand drum tuned with tiny dots of beeswax and carried at Sing-Sing festivals.",
        scholarNote: "Carved from hollowed kwila or rosewood with an integral handle and stretched monitor-lizard or wallaby skin, drummers press tiny beeswax pellets directly onto the drumhead to fine-tune its resonant voice for highland and coastal ceremonies."
      },
      {
        id: "garamut_slit_drum",
        name: "Garamut Slit Drum",
        family: "Monumental Carved-Log Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Towering Sepik and island log slit-gongs carved with crocodiles and ancestral spirits whose thunder carries across valleys.",
        scholarNote: "Pounded with long hardwood poles rather than mallets along the Sepik River and Bismarck Archipelago, garamut ensembles beat intricate rhythmic speech codes announcing feasts, clan lineages, and Sing-Sing processions."
      },
      {
        id: "png_highland_bamboo_flute",
        name: "Sacred Highland & Sepik Bamboo Flutes",
        family: "Paired Ceremonial Bamboo Flutes (Aerophone)",
        voiceType: "flute",
        shortDesc: "Long paired bamboo flutes mimicking rainforest Birds-of-Paradise across Eastern Highlands and Sepik spirit houses.",
        scholarNote: "Measuring up to two meters long and blown in interlocking male-and-female pairs, ceremonial flutes weave shimmering overtone duets evocative of mountain bird calls alongside New Ireland’s rare friction-block launut."
      }
    ],
    wonder: {
      animal: "Raggiana Bird-of-Paradise (Kumul — National Bird), Tree Kangaroo & Queen Alexandra’s Birdwing (World’s Largest Butterfly)",
      dish: "Mumu Hot-Stone Earth-Oven Sweet Potato (Kaukau), Taro & Coconut-Braised Aibika Greens",
      landmark: "Kuk 9,000-Year Agricultural Swamp, Mount Wilhelm & Sepik Spirit Houses",
      unesco: "Kuk Early Agricultural Site (One of Humanity’s Oldest Independent Farming Origins, ~7000 BCE!)",
      festival: "Mount Hagen & Goroka Sing-Sing Cultural Gatherings & Canoe-and-Kundu Festival (Alotau)",
      contribution: "Over 840 living languages (~12% of ALL human languages on Earth!), independent domestication of bananas, sugarcane & taro 9,000 years ago, and monumental Sepik woodcarving",
      explorerFact: "Papua New Guinea is the MOST linguistically diverse nation on Planet Earth—more than 840 distinct living languages are spoken across its misty mountain valleys and 600 islands, AND it is one of the very first places humans ever invented farming (9,000 years ago)!",
      navigatorSummary: "Spanning 4,500-meter cloud-wrapped central highlands, meandering Sepik River spirit-house villages, smoking Rabaul volcanoes, and pristine Coral Triangle reefs, Papua New Guinea holds an extraordinary tapestry of human culture and dazzling Bird-of-Paradise biodiversity.",
      scholarNote: "Archaeological drainage channels at UNESCO-listed Kuk Swamp prove Highland Papuans independently invented agriculture—domesticating taro, yams, bananas, and sugarcane—nearly 9,000 years ago; today over a thousand cultural groups gather at radiant Sing-Sing festivals drumming kundu and garamut.",
      flagStory: "Designed at age 15 by schoolgirl Susan Karike in 1971, a bold diagonal splits starry black (holding the white Southern Cross) from vibrant red (bearing a soaring golden Raggiana Bird-of-Paradise in traditional red, black, and yellow highland ochre colors)."
    },
    landmarks: [
      {
        name: "Kuk Early Agricultural Site, Wahgi Valley",
        lat: -5.7833,
        lon: 144.3333,
        kind: "heritage",
        state: "Western Highlands",
        tagline: "9,000-year-old engineered swamp mounds documenting one of Earth’s earliest origins of farming",
        detail: "Preserved wetland channels reveal continuous independent domestication of bananas, taro, and sugarcane millennia before European contact."
      },
      {
        name: "Mount Wilhelm (Enduwa Kombuglu)",
        lat: -5.7800,
        lon: 145.0297,
        kind: "natural",
        state: "Chimbu / Western Highlands",
        tagline: "4,509-meter granite roof of Papua New Guinea rising above twin alpine glacial lakes",
        detail: "Surrounded by mossy rhododendron cloud forests and alpine grasslands where early hikers occasionally spot frost just five degrees south of the Equator."
      },
      {
        name: "Sepik River & Haus Tambaran Spirit Houses",
        lat: -4.2167,
        lon: 142.8167,
        kind: "culture",
        state: "East Sepik",
        tagline: "1,126-kilometer winding jungle highway lined with soaring sculpted wood-carved spirit houses",
        detail: "Sepik master artisans carve extraordinary ceremonial masks, crocodile canoes, and towering garamut slit drums treasured in world museums."
      },
      {
        name: "Kokoda Track & Owen Stanley Range",
        lat: -8.8780,
        lon: 147.7370,
        kind: "heritage",
        state: "Central / Oro",
        tagline: "96-kilometer misty cloud-forest mountain ridge crossing dramatic jungle gorges",
        detail: "Renowned for breathtaking highland biodiversity and the enduring wartime camaraderie of the Koiari and Orokaiva ‘Fuzzy Wuzzy Angels.’"
      },
      {
        name: "Rabaul Caldera & Mount Tavurvur",
        lat: -4.2380,
        lon: 152.2140,
        kind: "natural",
        state: "East New Britain",
        tagline: "Smoldering flooded volcanic bay framed by black-sand geothermal springs and Tolai fire dances",
        detail: "Overlooking Simpson Harbour, indigenous Baining dancers perform nocturnal fire-leaping rituals beside glowing embers."
      }
    ]
  },

  PW: {
    endonym: "Belau",
    romanizedEndonym: "Belau",
    biome: "island",
    biomeLabel: "445 Mushroom-Shaped Rock Islands, 52 Marine Lakes & Ancient Basalt Monoliths",
    languageFamily: "Austronesian (Western Malayo-Polynesian — Palauan)",
    officialLanguage: "Palauan (Tekoi er a Belau) & English",
    indigenousLanguage: "Tekoi er a Belau (Palauan — Austronesian), Sonsorolese & Tobian",
    greeting: {
      native: "Alii! Ungil el sils!",
      phraseNative: "Alii! Welcome to the Rock Islands, Jellyfish Lake, and ocean sanctuaries of Belau — Palau!",
      romanized: "Alii! Welcome to the Rock Islands, Jellyfish Lake, and ocean sanctuaries of Belau — Palau!",
      english: "Hello! Welcome to the Rock Islands, Jellyfish Lake, and ocean sanctuaries of Palau!",
      langTag: "en-US",
      languageName: "Palauan (Tekoi er a Belau) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "palauan_ngelo_flute",
        name: "Ngelo Bamboo Nose Flute & Traditional Chant",
        family: "End-Blown / Nose Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Delicate island bamboo flute complementing Palauan historical chants (chesols) and story-songs.",
        scholarNote: "Accompanying oral histories carved onto the gable beams of traditional bai men’s meeting houses, lyrical bamboo flute melodies interweave with resonant a cappella vocal storytelling."
      },
      {
        id: "debusch_conch_shell",
        name: "Debusch Conch Shell Trumpet (Pū)",
        family: "Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant triton-shell horn blown across Koror and Babeldaob bays to herald chiefs and voyaging canoes.",
        scholarNote: "Sounded during traditional bul conservation declarations—ancient Palauan chief decrees closing reefs so marine life can regenerate—the debusch commands deep community reverence."
      },
      {
        id: "palauan_ukulele_percussion",
        name: "Palauan Ukulele & Matmatong Dance Percussion",
        family: "Plucked Four-String Lute & Rhythm Clappers (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Lively island ukuleles and rhythmic stick choreography energizing Palau’s vibrant matmatong folk dances.",
        scholarNote: "Performed in glowing turmeric-and-flower regalia at Belau festivals, Palauan stringbands and rhythmic chant ensembles celebrate matrilineal clan legends and ocean stewardship."
      }
    ],
    wonder: {
      animal: "Golden Stingless Jellyfish (Ongeim’l Tketau), Dugong & Nautilus",
      dish: "Coconut-Creamed Taro Root, Fresh Reef Snapper, Ukaeb Crab & Sweet Tapioca",
      landmark: "Emerald Rock Islands Southern Lagoon, Jellyfish Lake & Badrulchau Stone Monoliths",
      unesco: "Rock Islands Southern Lagoon (UNESCO World Heritage: 445 Limestone Islands & 52 Marine Lakes)",
      festival: "Belau Omal Arts Festival, Independence Day Canoe Races & Olechotel Belau Fair",
      contribution: "World’s FIRST nationwide shark sanctuary (2009), Palau Pledge eco-conservation passport stamp, 80% no-take National Marine Sanctuary, and carved bai storyboards",
      explorerFact: "Palau created the world’s VERY FIRST nationwide shark sanctuary—and every traveler arriving in Palau signs a real conservation promise called the ‘Palau Pledge’ stamped right inside their passport to protect its reefs for children of the future!",
      navigatorSummary: "Arching across 340 lush volcanic and uplifted limestone islands in the western Pacific, Belau (Palau) dazzles with mushroom-shaped jungle Rock Islands, ancient megalithic heads on Babeldaob, carved gable storyboards, and pioneering ‘bul’ ocean conservation.",
      scholarNote: "Palau’s matrilineal clan system and centuries-old ‘bul’ conservation moratoriums inspired the modern Palau National Marine Sanctuary protecting 80% of its ocean waters—while master carvers preserve legends on wooden storyboards descended from traditional bai rafters.",
      flagStory: "Unlike any other national flag, Palau sets a luminous golden full moon slightly off-center on vibrant Pacific sky-blue—honoring the lunar cycles that govern traditional fishing, taro planting, festivals, and calm island harmony."
    },
    landmarks: [
      {
        name: "Rock Islands Southern Lagoon (Chelbacheb)",
        lat: 7.2414,
        lon: 134.3778,
        kind: "natural",
        state: "Koror",
        tagline: "445 emerald mushroom-shaped coral-limestone islets floating over glowing turquoise reefs",
        detail: "Undercut at the waterline by tidal currents and sea chitons, these uninhabited rainforest domes shelter 385 coral species and ancient rock-art caves."
      },
      {
        name: "Ongeim’l Tketau (Jellyfish Lake)",
        lat: 7.1611,
        lon: 134.3761,
        kind: "wildlife",
        state: "Eil Malk Island",
        tagline: "Isolated 12,000-year-old marine lake pulsing with millions of harmless golden sun-following jellyfish",
        detail: "Cut off from open-ocean predators since the last Ice Age, these golden jellyfish migrate horizontally across the lake every day following sunlight for their symbiotic algae."
      },
      {
        name: "Badrulchau Ancient Stone Monoliths",
        lat: 7.7164,
        lon: 134.6231,
        kind: "heritage",
        state: "Ngarchelong, Babeldaob",
        tagline: "37 massive carved basalt columns—some sculpted with serene human faces—crowning northern green hills",
        detail: "Erected nearly 2,000 years ago on Babeldaob’s grassy terraces, legend remembers them as the pillars of an immense ancestral meeting hall."
      },
      {
        name: "Belau National Museum & Carved Bai",
        lat: 7.3397,
        lon: 134.4775,
        kind: "culture",
        state: "Koror",
        tagline: "Oldest museum in Micronesia featuring a traditional hand-lashed bai meeting house built with zero nails",
        detail: "Vivid natural-pigment gable carvings narrate Palauan creation myths, matrilineal traditions, and ancient money-bead heritage."
      }
    ]
  },

  SB: {
    endonym: "Solomon Islands",
    romanizedEndonym: "Solomon Islands",
    biome: "island",
    biomeLabel: "Nearly 1,000 Rainforest Volcanic Islands, Marovo Lagoon & Raised Coral Atolls",
    languageFamily: "Austronesian (Oceanic), Papuan & Melanesian Pidgin (Solomon Islands Pijin)",
    officialLanguage: "English (with Solomon Islands Pijin as National Lingua Franca)",
    indigenousLanguage: "Solomon Islands Pijin, Kwara’ae, ‘Are’are, Roviana, Lau & 70+ Living Oceanic & Papuan Languages",
    greeting: {
      native: "Halo! Welkam long Solomon Aelan!",
      phraseNative: "Halo! Welkam long Solomon Aelan — listen to the ’Au Ni Mako bamboo panpipes and coral lagoons of the Solomons!",
      romanized: "Halo! Welkam long Solomon Aelan — listen to the ’Au Ni Mako bamboo panpipes and coral lagoons of the Solomons!",
      english: "Hello! Welcome to the Solomon Islands — listen to the ’Au Ni Mako bamboo panpipes and coral lagoons of the Solomons!",
      langTag: "en-AU",
      languageName: "Solomon Islands Pijin & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "au_ni_mako_panpipes",
        name: "’Au Ni Mako Bamboo Panpipes",
        family: "Orchestral Polyphonic Bamboo Panpipes (Aerophone)",
        voiceType: "zampona",
        shortDesc: "Malaita’s world-famous orchestral bamboo panpipes weaving shimmering multi-part rainforest symphonies.",
        scholarNote: "Ethnomusicologists marvel at the ’Are’are panpipe orchestras (’au tahana, ’au ketekete, ’au ni mako) of Malaita, where ensembles of up to ten musicians blow gigantic bass and soprano bamboo bundles in astonishingly complex four-part polyphony mimicking cicadas, waterfalls, and birds."
      },
      {
        id: "solomon_oo_slit_gong",
        name: "O’o Slit Gong Drum",
        family: "Hollowed Hardwood Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Carved forest-hardwood slit gongs delivering resonant rhythmic narratives across Malaita and Makira villages.",
        scholarNote: "Struck in ensembles of graduated pitched logs, o’o slit gongs converse in rhythmic ‘speech’ patterns signaling village feasts, shell-money exchanges, and traditional dances."
      },
      {
        id: "solomon_pu_conch",
        name: "Tavuli / Pū Conch Shell & Stamping Tubes",
        family: "Marine Shell Trumpet & Bamboo Idiophone (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Deep lagoon triton-shell horns heralding sleek inlaid tomoko war canoes across Roviana and Marovo lagoons.",
        scholarNote: "Paired with carved mother-of-pearl-inlaid prow figureheads (nguzunguzu), booming tavuli conch calls celebrate launching ceremonies and inter-island canoe festivals."
      }
    ],
    wonder: {
      animal: "Striped Possum, Dugong, Hawksbill Sea Turtle & Sanford’s Sea Eagle",
      dish: "Poi Fermented Taro Pudding, Motu Stone-Baked Cassava & Coconut Reef Snapper",
      landmark: "East Rennell Raised Coral Atoll, Marovo Lagoon & Roviana Canoe Shrines",
      unesco: "East Rennell (World’s Largest Raised Coral Atoll & Lake Tegano — UNESCO World Heritage)",
      festival: "Lagoon Festival of Roviana & National Solomon Islands Panpipe & Canoe Celebrations",
      contribution: "Virtuosic ’Are’are bamboo panpipe polyphony, shimmering mother-of-pearl inlaid woodcarving, traditional tafuliae red shell money, and double-barrier Marovo Lagoon stewardship",
      explorerFact: "On the island of Malaita in the Solomon Islands, traditional bamboo panpipe orchestras (’Au Ni Mako) play bamboo pipes taller than a person—weaving four-part forest harmonies so complex they astound classical composers around the world!",
      navigatorSummary: "Spreading across nearly 1,000 emerald volcanic islands, sunken reefs, and luminous double-barrier coral lagoons across the South Pacific, the Solomon Islands dazzles with living shell-money craftsmanship, gleaming nautilus-inlaid canoes, and extraordinary bamboo panpipe symphonies.",
      scholarNote: "The ’Are’are people of Malaita developed an independent indigenous music theory naming distinct interval structures and contrapuntal voices across bamboo panpipe orchestras, while Western Province master carvers craft sleek black-ebony sculptures inlaid with luminous nautilus shell.",
      flagStory: "A bold golden diagonal stripe (sunshine) divides deep Pacific blue (holding five white stars representing the historic five provinces) from rich rainforest green symbolizing the verdant islands’ land and forests."
    },
    landmarks: [
      {
        name: "East Rennell & Lake Tegano",
        lat: -11.7500,
        lon: 160.4000,
        kind: "natural",
        state: "Rennell and Bellona",
        tagline: "World’s largest uplifted coral atoll cradling the South Pacific’s largest brackish island lake",
        detail: "Cloaked in dense 20-meter rainforest cliffs above limestone islets, East Rennell is a Polynesian outlier managed through traditional customary land stewardship."
      },
      {
        name: "Marovo Lagoon, New Georgia",
        lat: -8.4833,
        lon: 158.0667,
        kind: "wildlife",
        state: "Western Province",
        tagline: "Earth’s largest saltwater double-barrier coral lagoon dotted with emerald rainforest islets",
        detail: "Master carvers paddle dugout canoes past vibrant coral walls inhabited by dugongs, eagle rays, and over 500 reef fish species."
      },
      {
        name: "Skull Island Shrine, Roviana Lagoon",
        lat: -8.2930,
        lon: 157.2130,
        kind: "heritage",
        state: "Western Province",
        tagline: "Sacred wooded coral islet preserving ancient Roviana chiefly stone shrines and carved shell rings",
        detail: "Visited with local custom guides in traditional outriggers, honoring centuries of Western Province chiefly lineage and reconciliation."
      },
      {
        name: "Tenaru Waterfalls, Guadalcanal",
        lat: -9.5090,
        lon: 160.0560,
        kind: "natural",
        state: "Guadalcanal",
        tagline: "60-meter silver ribbon plunging through fern-draped canyon walls into a sparkling jungle amphitheater",
        detail: "Reached along clear river crossings lined with brilliant blue butterflies and wild ginger in the forested hills above Honiara."
      }
    ]
  },

  TO: {
    endonym: "Tonga",
    romanizedEndonym: "Tonga",
    biome: "island",
    biomeLabel: "Coral Stone Trilithons, Humpback Whale Lagoons & 171 Polynesian Islands",
    languageFamily: "Austronesian (Oceanic — Polynesian)",
    officialLanguage: "Tongan (Lea Faka-Tonga) & English",
    indigenousLanguage: "Lea Faka-Tonga / Tongan (Austronesian — Tongic Polynesian)",
    greeting: {
      native: "Mālō e lelei! Talitali fiefia ki Tonga!",
      phraseNative: "Mālō e lelei! Welcome to the Friendly Islands, Lakalaka songs, and whale lagoons of the Kingdom of Tonga!",
      romanized: "Mālō e lelei! Welcome to the Friendly Islands, Lakalaka songs, and whale lagoons of the Kingdom of Tonga!",
      english: "Hello and thank you for being well! Welcome to the Friendly Islands, Lakalaka songs, and whale lagoons of the Kingdom of Tonga!",
      langTag: "en-NZ",
      languageName: "Tongan (Lea Faka-Tonga) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "fangufangu_nose_flute",
        name: "Fangufangu Bamboo Nose Flute",
        family: "Polynesian Nose-Blown Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Tonga’s refined royal bamboo nose flute breathed gently with one nostril for serene noble melodies.",
        scholarNote: "Closed at both natural bamboo nodes and etched with delicate geometric fire-burn motifs, the fangufangu was historically played to awaken Tongan nobility softly at dawn with delicate, breathy vocal-like motifs."
      },
      {
        id: "tongan_nafa_lali_drum",
        name: "Nafa & Lali Slit Drum",
        family: "Carved Hardwood Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Resonant carved log slit drums anchoring Tongan kailao paddle dances and monumental royal assemblies.",
        scholarNote: "Struck in crisp interlocking bursts beside hollowed tin-or-log nafa drums and woven mat clapping (tafolo), Tongan percussion propels ceremonial feasts across Tongatapu, Haʻapai, and Vavaʻu."
      },
      {
        id: "tongan_ukulele_harmony",
        name: "Tongan Ukulele & Six-Part Lakalaka Choir",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Bright Pacific ukuleles complementing UNESCO-listed Lakalaka sung choreography and regal brass bands.",
        scholarNote: "Inscribed by UNESCO as a Masterpiece of Intangible Heritage, Lakalaka unites up to 200 villagers singing rich six-part polyphonic poetry (fasi, laulalo, kanokano) while telling Tongan genealogy through synchronized hand artistry."
      }
    ],
    wonder: {
      animal: "South Pacific Humpback Whale (Vavaʻu Sanctuary) & Red Shining Parrot",
      dish: "Lu Pulu Coconut-Taro Leaf Parcel, Fresh Ota Ika Citrus Fish & Umu Royal Feast",
      landmark: "Haʻamonga ʻa Maui 13th-Century Coral Trilithon & Vavaʻu Whale Lagoons",
      unesco: "Ancient Royal Tombs of Lapaha (Langi) & UNESCO Lakalaka Sung Dances of Tonga",
      festival: "Heilala Festival (Royal Week), Humpback Whale Season & Kava Talanoa Gatherings",
      contribution: "Polynesia’s sole unbroken sovereign monarchy (never formally colonized!), 13th-century solstice coral archway, UNESCO Lakalaka polyphony, and monumental painted ngatu barkcloth",
      explorerFact: "Nicknamed the ‘Friendly Islands,’ Tonga was the VERY FIRST country on Earth to watch the sunrise of the Year 2000—and its giant 40-ton Haʻamonga ʻa Maui coral-stone archway built around 1200 CE accurately tracks the summer and winter solstices!",
      navigatorSummary: "Spreading 171 emerald volcanic and coral islands across three main groups—Tongatapu, Haʻapai, and sheltered Vavaʻu—the Kingdom of Tonga stands proudly as the heart of the ancient Tuʻi Tonga maritime empire, where humpback whales sing inside warm turquoise lagoons.",
      scholarNote: "Tonga’s living arts flourish in UNESCO-recognized Lakalaka choral choreography, hand-beaten mulberry barkcloth (ngatu) stretching over 50 meters long painted with royal emblems, and intricate woven taʻovala waist mats worn daily with pride.",
      flagStory: "Bold crimson honors Tongan heritage and devotion, framing a pure white upper-hoist canton centered on a clean red couped cross."
    },
    landmarks: [
      {
        name: "Haʻamonga ʻa Maui Coral Trilithon",
        lat: -21.1364,
        lon: -175.0481,
        kind: "heritage",
        state: "Tongatapu",
        tagline: "Monumental 5-meter ‘Burden of Maui’ coral-limestone archway built around 1200 CE",
        detail: "Nicknamed the ‘Stonehenge of the Pacific,’ its massive mortised 40-ton coral lintel marks solstice sunrises for ancient Tuʻi Tonga navigators."
      },
      {
        name: "Ancient Royal Tombs of Lapaha (Langi)",
        lat: -21.1794,
        lon: -175.1181,
        kind: "heritage",
        state: "Tongatapu",
        tagline: "Tiered rectangular megalithic coral-stone burial pyramids of the ancient Tuʻi Tonga maritime dynasty",
        detail: "Standing along the tranquil lagoon of Muʻa, these colossal cut-coral slabs attest to Tonga’s centuries-wide Polynesian ocean network."
      },
      {
        name: "Mapu ʻa Vaea (‘Chief’s Whistles’) Blowholes",
        lat: -21.1764,
        lon: -175.3442,
        kind: "natural",
        state: "Tongatapu",
        tagline: "Five-kilometer coral-reef terrace erupting with hundreds of whistling 30-meter seawater geysers",
        detail: "As South Pacific swells surge beneath honeycombed volcanic reef caves, towering curtains of white mist roar skyward along Houma’s coast."
      },
      {
        name: "Vavaʻu Archipelago & Whale Lagoons",
        lat: -18.6500,
        lon: -173.9833,
        kind: "wildlife",
        state: "Vavaʻu",
        tagline: "Over 50 sunken emerald reef islands forming a calm winter nursery for singing Humpback Whales",
        detail: "Between July and October, migrating Antarctic humpbacks give birth and breach across Vavaʻu’s sapphire Port of Refuge and Swallows Cave."
      }
    ]
  },

  TV: {
    endonym: "Tuvalu",
    romanizedEndonym: "Tuvalu",
    biome: "island",
    biomeLabel: "Nine Low-Lying Coral Atolls, Funafuti Marine Lagoon & Equatorial Skies",
    languageFamily: "Austronesian (Oceanic — Polynesian)",
    officialLanguage: "Tuvaluan (Te Ggana Tuvalu) & English",
    indigenousLanguage: "Te Ggana Tuvalu / Tuvaluan (Austronesian — Polynesian, plus Gilbertese on Nui Atoll)",
    greeting: {
      native: "Talofa! Fakatalofa atu!",
      phraseNative: "Talofa! Welcome to the nine coral islands, fatele circle dances, and azure lagoon of Tuvalu!",
      romanized: "Talofa! Welcome to the nine coral islands, fatele circle dances, and azure lagoon of Tuvalu!",
      english: "Warm love and greetings! Welcome to the nine coral islands, fatele circle dances, and azure lagoon of Tuvalu!",
      langTag: "en-NZ",
      languageName: "Tuvaluan (Te Ggana Tuvalu) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "tuvalu_pate_slit_drum",
        name: "Pate Slit Drum",
        family: "Hollowed Timber Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Crisp carved wooden slit drum accelerating the thrilling tempo of communal Tuvaluan fatele dances.",
        scholarNote: "Every Tuvaluan island community gathers inside its open-sided maneapa hall where players beat the carved pate drum faster and faster until singers and dancers reach an electrifying climax."
      },
      {
        id: "fatele_pau_box_drum",
        name: "Fatele Wooden Percussion Box (Pāu & Kapa)",
        family: "Resonant Box & Fan Percussion (Idiophone)",
        voiceType: "bodhran",
        shortDesc: "Seated chorus drumbox pounded with woven coconut fans to launch joyful fatele circle-singing.",
        scholarNote: "Starting softly in solemn harmony before accelerating smoothly into thunderous joy, the fatele (backed by pāu wooden box and rhythmic handclapping) celebrates weddings, visiting boats, and island unity."
      },
      {
        id: "tuvalu_ukulele",
        name: "Pacific Island Ukulele",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Warm island ukuleles strumming twilight harmonies beneath coconut palms along Funafuti Lagoon.",
        scholarNote: "Complementing Tuvalu’s extraordinary a cappella vocal heritage, acoustic ukuleles and guitars brighten sunset community picnics across Fongafale."
      }
    ],
    wonder: {
      animal: "Green Sea Turtle, Red-Tailed Tropicbird & Coconut Crab",
      dish: "Pulaka Giant Swamp Taro in Fresh Coconut Cream, Palusami & Line-Caught Lagoon Tuna",
      landmark: "Funafuti Conservation Area Lagoon, Fongafale Maneapa & Nanumea Atoll",
      unesco: "Living Polynesian Fatele Song-Dance Heritage & Ocean Climate Resilience Leadership",
      festival: "Te Aso o Tuvalu (Independence Day Fatele Festival) & Annual Island Te Ano Volley Games",
      contribution: "Global moral leadership on ocean climate stewardship, ‘.tv’ internet domain pioneer, thrilling fatele accelerating choruses, and communal sharing ethos (falekaupule)",
      explorerFact: "Tuvalu is so slender and neighborly that every afternoon at sunset after the last flight lands, the ENTIRE community comes out onto Funafuti’s smooth airport runway to play soccer, fly kites, and dance together!",
      navigatorSummary: "Meaning ‘Eight Standing Together’ in Tuvaluan (honoring its eight historically inhabited islands among nine shimmering coral atolls), Tuvalu rises barely four meters above the turquoise South Pacific—radiating warmth, courage, and joyful fatele song.",
      scholarNote: "Tuvalu’s unique fatele performance structure—beginning in measured meditative harmonies and accelerating steadily in pitch and speed alongside the pate drum and wooden box—serves as an oral chronicle preserving ancestry, climate resilience, and collective joy.",
      flagStory: "Vibrant turquoise Pacific blue holds the Union Jack alongside NINE bright golden five-pointed stars—arranged in the EXACT real-world geographic map pattern of Tuvalu’s nine coral islands when the flag hangs vertically!"
    },
    landmarks: [
      {
        name: "Funafuti Marine Conservation Area",
        lat: -8.5140,
        lon: 179.1280,
        kind: "wildlife",
        state: "Funafuti Atoll",
        tagline: "33 square kilometers of crystal coral reefs and six uninhabited seabird & sea-turtle motu islets",
        detail: "Established by Funafuti elders in 1996, its sheltered reef channels nurture green sea turtles, giant clams, and vibrant butterflyfish."
      },
      {
        name: "Fongafale Sunset Runway & Community Plaza",
        lat: -8.5243,
        lon: 179.1942,
        kind: "culture",
        state: "Funafuti Atoll",
        tagline: "World’s most neighborly airstrip—turning into a joyful sunset playground and soccer pitch every evening",
        detail: "Flanked by the roaring outer Pacific surf on one side and glassy turquoise Funafuti Lagoon on the other, barely 200 meters apart."
      },
      {
        name: "Vaiaku Falekaupule (Maneapa Meeting Hall)",
        lat: -8.5211,
        lon: 179.1962,
        kind: "heritage",
        state: "Funafuti Atoll",
        tagline: "Open-sided community pavilion where elders govern by consensus and fatele choirs ring into the night",
        detail: "Heart of Tuvaluan civic democracy and song, decorated with woven pandanus mats and fragrant frangipani garlands."
      },
      {
        name: "Nanumea Northern Coral Atoll",
        lat: -5.6881,
        lon: 176.1283,
        kind: "heritage",
        state: "Nanumea",
        tagline: "Tuvalu’s northernmost island—famed for traditional outrigger sailing canoes and woven pandanus arts",
        detail: "Preserving deep Tuvaluan dialect melodies, hand-carved pulaka taro pits, and starlight fishing traditions."
      }
    ]
  },

  VU: {
    endonym: "Vanuatu",
    romanizedEndonym: "Vanuatu",
    biome: "island",
    biomeLabel: "Glowing Active Volcanoes, Emerald Blue Holes & 83 Melanesian Islands",
    languageFamily: "Austronesian (Oceanic — 130+ Indigenous Languages) & Melanesian Creole (Bislama)",
    officialLanguage: "Bislama, English & French",
    indigenousLanguage: "Bislama & 130+ Living Oceanic Languages (HIGHEST Language Density Per Capita on Planet Earth!)",
    greeting: {
      native: "Halo! Welkam long Vanuatu!",
      phraseNative: "Halo! Welkam long Vanuatu — hear the tam-tam slit gongs, Vanuatu water drumming, and living kastom!",
      romanized: "Halo! Welkam long Vanuatu — hear the tam-tam slit gongs, Vanuatu water drumming, and living kastom!",
      english: "Hello! Welcome to Vanuatu — hear the tam-tam slit gongs, Vanuatu water drumming, and living custom!",
      langTag: "en-AU",
      languageName: "Bislama & Vanuatuan English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "atingting_tam_tam_gong",
        name: "Atingting Tam-Tam Slit Gong",
        family: "Towering Upright Carved Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Monumental vertical breadfruit-tree slit drums crowned with sculpted ancestor faces on Ambrym and Malekula.",
        scholarNote: "Standing up to four meters tall in circular village nasara dancing grounds, atingting kon slit gongs embody ancestral voices—beaten in interlocking ceremonial rhythms for grade-taking feasts and Rom masked dances."
      },
      {
        id: "vanuatu_water_drumming",
        name: "Vanuatu Water Drumming (Liquid Percussion)",
        family: "Acoustic Water-Slapping Percussion (Idiophone)",
        voiceType: "bodhran",
        shortDesc: "An astonishing Banks Islands art where women scoop, slap, and plunge ocean water into booming musical melodies!",
        scholarNote: "Practiced on Gaua and Mere Lava in northern Torba Province (Leweton cultural group), performers stand waist-deep in tranquil coastal lagoons shaping cupped hands to trap air pockets—creating crisp slaps, bubbling cascades, and deep resonant bass thumps purely from liquid water."
      },
      {
        id: "bue_bamboo_panpipes_stringband",
        name: "Bue Bamboo Panpipes & Vanuatuan Stringband",
        family: "Raft Panpipes & Ukulele Stringband (Aerophone)",
        voiceType: "flute",
        shortDesc: "Airy traditional bamboo panpipes alongside joyful Vanuatuan stringband guitars, ukuleles, and bush-bass.",
        scholarNote: "From ancient pentatonic bue panpipes played across forested highlands to jubilant Port Vila stringbands using a single-string tea-chest ‘bush bass,’ Vanuatu overflows with acoustic creativity."
      }
    ],
    wonder: {
      animal: "Dugong, Vanuatu Megapode (Incubator Bird) & Coconut Crab",
      dish: "Laplap Grated Yam-and-Taro Coconut Pudding Baked in Banana Leaves & Tuluk",
      landmark: "Mount Yasur Active Volcano, Chief Roi Mata’s Domain & Espiritu Santo Blue Holes",
      unesco: "Chief Roi Mata’s Domain (UNESCO World Heritage) & UNESCO Vanuatu Sand Drawings",
      festival: "Nagol Land-Diving (Pentecost Island — Inspiration for Modern Bungee Jumping!) & Toka Festival (Tanna)",
      contribution: "Highest density of distinct languages per capita on Earth (130+ languages!), UNESCO continuous-line sand drawing, Vanuatu water drumming, and Pentecost Nagol vine-jumping",
      explorerFact: "Vanuatu packs over 130 distinct living languages across 83 islands—the HIGHEST language density per person on Planet Earth—AND women in northern Vanuatu literally play booming musical drums using NOTHING but ocean water and their hands!",
      navigatorSummary: "Curving in a lush Y-shaped volcanic arc across the South Pacific, Vanuatu blends glowing accessible craters like Tanna’s Mount Yasur and electric-blue freshwater holes on Espiritu Santo with unbroken living ‘kastom’ heritage—from mathematical UNESCO sand drawing to towering Ambrym slit gongs.",
      scholarNote: "Inscribed by UNESCO, Vanuatu sand drawing (sandroing) is an intricate mnemonic writing art where artists trace complex geometric myths in volcanic ash with a single continuous finger stroke without ever lifting their hand—complementing water music and Ambrym atingting kon gongs.",
      flagStory: "Crimson (vitality and people) and lush emerald green (rich island flora) are divided by a black-and-gold horizontal ‘Y’ tracing the exact Y-shape of Vanuatu’s 83 islands—framing a circular boar’s tusk (prosperity) encircling crossed namele fern fronds (peace)."
    },
    landmarks: [
      {
        name: "Mount Yasur Active Volcano, Tanna",
        lat: -19.5322,
        lon: 169.4472,
        kind: "natural",
        state: "Tafea Province",
        tagline: "‘Lighthouse of the Pacific’—continuously glowing basalt crater lighting up Tanna’s black ash plains",
        detail: "Illuminating southern night skies for over 800 years (first noted by Captain Cook in 1774), Yasur sits amid proud traditional Yakel kastom villages."
      },
      {
        name: "Chief Roi Mata’s Domain, Efate & Artok",
        lat: -17.6300,
        lon: 168.1778,
        kind: "heritage",
        state: "Shefa Province",
        tagline: "17th-century paramount chief’s residence, rock-art Fels Cave, and sacred burial island",
        detail: "Oral histories kept alive for 400 years guided archaeologists directly to the legendary peacemaker chief’s intact coral-stone memorial."
      },
      {
        name: "Nanda Blue Hole & Champagne Beach, Espiritu Santo",
        lat: -15.1436,
        lon: 167.1200,
        kind: "natural",
        state: "Sanma Province",
        tagline: "Electric sapphire limestone rainforest springs beside powder-white fizzing coral coves",
        detail: "Pure freshwater filtered through ancient coral limestone emerges into radiant jewel-blue jungle swimming pools draped in banyan roots."
      },
      {
        name: "Pentecost Island Nagol Towers",
        lat: -15.9500,
        lon: 168.1900,
        kind: "culture",
        state: "Penama Province",
        tagline: "30-meter hand-lashed forest-vine towers hosting the ancient spring yam-harvest Land Diving ceremony",
        detail: "Inspiring modern bungee jumping worldwide, courageous divers leap bound only by precisely measured forest lianas to bless the earth for fertile harvests."
      }
    ]
  },

  WS: {
    endonym: "Sāmoa",
    romanizedEndonym: "Sāmoa",
    biome: "island",
    biomeLabel: "Emerald Lava-Tube Ocean Trenches, Volcanic Crater Lakes & Coral Lagoons",
    languageFamily: "Austronesian (Oceanic — Polynesian)",
    officialLanguage: "Samoan (Gagana Sāmoa) & English",
    indigenousLanguage: "Gagana Sāmoa / Samoan (Austronesian — Cradle of Polynesian Languages)",
    greeting: {
      native: "Talofa lava! Afio mai i Sāmoa!",
      phraseNative: "Talofa lava! Welcome to Sāmoa — the heart of Polynesia, Fa’a Sāmoa hospitality, and pate slit drums!",
      romanized: "Talofa lava! Welcome to Sāmoa — the heart of Polynesia, Fa’a Sāmoa hospitality, and pate slit drums!",
      english: "Warmest love and greetings! Welcome to Samoa — the heart of Polynesia, Samoan hospitality, and pate slit drums!",
      langTag: "en-NZ",
      languageName: "Samoan (Gagana Sāmoa) & English"
    },
    musicRegion: "oceanic_polynesian",
    scaleId: "polynesian_major",
    musicTrackId: "polynesian_pacific",
    instruments: [
      {
        id: "samoan_pate_slit_drum",
        name: "Pate Slit Drum",
        family: "Hollowed Milo-Wood Slit Gong (Idiophone)",
        voiceType: "taiko",
        shortDesc: "Crisp carved wooden slit drum leading thunderous synchronized Samoan sāsā slap dances and siva afi fire-knife.",
        scholarNote: "Struck with twin wooden beaters alongside rolled woven floor mats (fala) beaten with bamboo sticks, the resonant pate drives exhilarating tempo shifts across Upolu and Savai’i cultural nights."
      },
      {
        id: "samoan_ukulele",
        name: "Samoan Ukulele & Choral Harmony",
        family: "Plucked Four-String Lute (Chordophone)",
        voiceType: "guitar",
        shortDesc: "Shimmering coastal ukuleles and guitars accompanying Samoa’s glorious four-part village and church harmonies.",
        scholarNote: "From tender farewell ballads (‘Tofa My Feleni’) to lively fa’ataupati slap dances, Samoan musical life shines through seamless multi-part vocal polyphony and warm acoustic strings."
      },
      {
        id: "samoan_pu_conch",
        name: "Pū Conch Shell Trumpet",
        family: "Marine Shell Horn (Aerophone)",
        voiceType: "didgeridoo",
        shortDesc: "Resonant triton conch shell sounding across open-sided village fales to announce twilight prayers and chief assemblies.",
        scholarNote: "Echoing across quiet palm-fringed bays at dusk during ‘sa’ (evening curfew for family devotion), the deep call of the pū honors Samoa’s timeless communal rhythm, Fa’a Sāmoa."
      }
    ],
    wonder: {
      animal: "Rare Tooth-Billed Pigeon (Manumea — National Bird) & Green Sea Turtle",
      dish: "Oka I’a Coconut-Lime Raw Reef Fish, Palusami Baked Taro Leaves & Sunday Umu Earth-Oven Feast",
      landmark: "To-Sua Natural Ocean Trench, Lalomanu Coral Lagoon & Pulemelei Ancient Star Mound",
      unesco: "Fa’a Sāmoa Living Heritage, UNESCO ‘Ie Sāmoa Fine Mats & Ancient Pulemelei Pyramid Mound",
      festival: "Teuila Cultural Festival (Apia), Siva Afi World Fire-Knife Championship & Fautasi Longboat Races",
      contribution: "Cradle of Polynesian civilization, Fa’a Sāmoa communal wisdom, sacred tatau (origin of the English word ‘tattoo’!), siapo barkcloth, and spectacular Siva Afi fire-knife dance",
      explorerFact: "In a lush green garden on Samoa’s coast sits To-Sua Ocean Trench—a breathtaking 30-meter-deep emerald natural swimming hole fed straight by an underwater lava cave connected to the South Pacific Ocean!",
      navigatorSummary: "Revered across the Pacific as the ancient cradle of Polynesian navigation and culture, the twin lush volcanic islands of Upolu and Savai’i preserve airy open-sided fale homes, dramatic coastal blowholes, monumental basalt star mounds, and radiant hospitality.",
      scholarNote: "Samoan artisans safeguard UNESCO-recognized ‘ie Sāmoa fine pandanus mats (which take years to weave as silk-soft family treasures), painted mulberry-bark siapo cloth, and the sacred hand-tapped tatau tattoo lineage that gifted the word ‘tattoo’ to global English.",
      flagStory: "Rich crimson symbolizes courage, enclosing a royal-blue canton (freedom) illuminated by the five white stars of the Southern Cross constellation (purity) guiding Pacific voyagers."
    },
    landmarks: [
      {
        name: "To-Sua Ocean Trench, Lotofaga",
        lat: -14.0108,
        lon: -171.4614,
        kind: "natural",
        state: "Upolu",
        tagline: "30-meter vertical emerald lava-sinkhole swimming pool fed by an undersea Pacific tunnel",
        detail: "Reached down a sturdy wooden ladder framed by flowering hibiscus and ferns, To-Sua translates literally as ‘Giant Swimming Hole.’"
      },
      {
        name: "Lalomanu Coral Lagoon",
        lat: -14.0456,
        lon: -171.4419,
        kind: "natural",
        state: "Upolu",
        tagline: "Powder-white crescent beach lined with breezy traditional thatched beach fales and coral reefs",
        detail: "Looking across turquoise reef waters toward uninhabited volcanic Nu’utele Island sanctuary."
      },
      {
        name: "Alofaaga Blowholes, Taga",
        lat: -13.7975,
        lon: -172.3489,
        kind: "natural",
        state: "Savai’i",
        tagline: "Black basalt lava tubes shooting booming seawater jets high into the tropical sky",
        detail: "Local village guardians famously toss dried coconut husks over the vents so surging ocean waves rocket them dramatically skyward."
      },
      {
        name: "Pulemelei Ancient Stone Mound",
        lat: -13.7397,
        lon: -172.3239,
        kind: "heritage",
        state: "Savai’i",
        tagline: "12-meter stepped basalt ceremonial mound—the largest ancient stone structure in all of Polynesia",
        detail: "Built between 1100 and 1400 CE atop fertile rainforest foothills, flanked by sunken stone walkways and star mounds (tia seu lupe)."
      }
    ]
  }
};

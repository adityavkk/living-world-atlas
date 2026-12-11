// Regional Cultural, Ethnomusicological, Linguistic & Geographic Database: ASIA (48 Nations)
// Covers all 48 Asian nations with bespoke greetings, culturally authentic instruments,
// museum-grade cultural monographs, flag histories, and verified geographic landmarks.

export const ASIA_DATA = {
  AF: {
    endonym: "افغانستان",
    romanizedEndonym: "Afghānistān",
    languageFamily: "Indo-European (Iranian)",
    officialLanguage: "Dari (Afghan Persian) & Pashto",
    indigenousLanguage: "Dari, Pashto, Uzbek, Turkmen, Hazaragi & Nuristani languages",
    greeting: {
      native: "سلام علیکم!",
      phraseNative: "سلام علیکم! بیایید فرهنگ و موسیقی افغانستان را کشف کنیم.",
      romanized: "Salām alaykum! Biyāyed farhang wa mūsīqī-ye Afghānistān rā kashf konīm.",
      english: "Peace be upon you! Let's discover the culture and music of Afghanistan.",
      langTag: "fa-AF",
      languageName: "Dari (Afghan Persian)"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "santoor_persia",
    instruments: [
      {
        id: "afghan_rubab",
        name: "Rubab",
        family: "Short-Necked Plucked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Afghanistan’s beloved ‘lion of instruments,’ carved from a single block of seasoned mulberry wood.",
        scholarNote: "Featuring a goatskin-covered lower resonance chamber, three melody gut strings, and up to fifteen sympathetic metal strings, the Afghan rubab bridges Persian dastgah modal phrasing with Hindustani raga ornamentation in Kabul’s classical ghazal tradition."
      },
      {
        id: "afghan_tabla",
        name: "Tabla",
        family: "Tuned Hand Drums (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Paired wooden and metal hand drums driving Kabul’s classical suites and festive attan rhythms.",
        scholarNote: "Adopted into Afghan royal court music in the nineteenth century by masters of the Kharabat quarter in Kabul, Afghan tabla accompaniment weaves crisp Dadra and Tintal cycles beneath rubab improvisations and Pashtun folk dances."
      },
      {
        id: "dambura",
        name: "Dambura",
        family: "Fretless Long-Necked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A resonant two-string mulberry lute strummed percussively across Afghanistan’s northern highlands.",
        scholarNote: "Especially central to Hazara, Uzbek, and Tajik bardic storytelling in Bamiyan and Badakhshan, the fretless dambura combines nimble fingerboard slides with rhythmic taps against its unvarnished soundboard."
      }
    ],
    wonder: {
      animal: "Snow Leopard & Marco Polo Argali Sheep",
      dish: "Kabuli Pulao (Spiced Rice with Lamb, Carrots & Raisins) & Mantu Dumplings",
      landmark: "Band-e-Amir Turquoise Lakes & Minaret of Jam",
      unesco: "Cultural Landscape and Archaeological Remains of the Bamiyan Valley & Minaret of Jam",
      festival: "Nowruz (Persian New Year) & Jashn-e-Gul-e-Surkh (Red Tulip Festival of Mazar-i-Sharif)",
      contribution: "Lapis lazuli pigment (ultramarine) traded since antiquity, Persian Sufi poetry of Rumi born in Balkh, and the rubab lute",
      explorerFact: "For over 6,000 years, almost all of the world’s brightest royal-blue lapis lazuli stone came from mines high in Afghanistan’s Badakhshan mountains—and Renaissance painters ground it into ultramarine paint!",
      navigatorSummary: "Crowned by the towering Hindu Kush range and threaded by ancient Silk Road passes, Afghanistan stands at the historic crossroads of Central, South, and West Asia. From the sapphire travertine dams of Band-e-Amir to tiled Timurid minarets in Herat, its highlands shelter extraordinary hospitality and poetic heritage.",
      scholarNote: "Afghanistan’s rugged topography—rising to 7,492 m at Noshaq in the Wakhan Corridor—fostered an intricate mosaic of Iranian, Turkic, and Nuristani languages linked historically through Persian literary culture and caravan trade. Archaeological layers spanning Bronze Age Bactria, Greco-Buddhist Gandhara, and the Ghurid and Timurid empires mark the country as a keystone of Eurasian civilization.",
      flagStory: "Afghanistan’s historic national tricolor pairs vertical bands of black (honoring past struggles), red (courage and sovereignty), and green (prosperity and fertile valleys), centered on a white emblem depicting a mihrab, minbar, and wheat sheaves; in 2021 the de facto authorities adopted a white banner inscribed with the black Shahada."
    },
    landmarks: [
      {
        name: "Band-e-Amir National Park",
        lat: 34.84,
        lon: 67.23,
        kind: "natural",
        state: "Bamyan",
        tagline: "Six sapphire alpine lakes held by natural travertine dams",
        detail: "At 3,000 m in the Hindu Kush, mineral-rich springs built cascading limestone walls enclosing mirror-clear indigo basins."
      },
      {
        name: "Bamiyan Valley Cliffs",
        lat: 34.83,
        lon: 67.83,
        kind: "heritage",
        state: "Bamyan",
        tagline: "Ancient Silk Road sandstone caves and painted sanctuaries",
        detail: "Once a thriving Gandharan Buddhist crossroads, the honeycombed cliffs hold centuries-old frescoes and earthen citadels."
      },
      {
        name: "Minaret of Jam",
        lat: 34.40,
        lon: 64.52,
        kind: "heritage",
        state: "Ghor",
        tagline: "65-meter twelfth-century Ghurid baked-brick tower",
        detail: "Rising from a deep Hari River gorge, its interlocking geometric Kufic brickwork and turquoise tile calligraphy inspired later minarets across South Asia."
      },
      {
        name: "Herat Citadel & Great Mosque",
        lat: 34.35,
        lon: 62.19,
        kind: "culture",
        state: "Herat",
        tagline: "Luminous cobalt Timurid tilework and Alexander-era fortress",
        detail: "Known as the Pearl of Khorasan, Herat flourished as a fifteenth-century center of miniature painting, calligraphy, and astronomical scholarship."
      },
      {
        name: "Wakhan Corridor",
        lat: 37.02,
        lon: 73.15,
        kind: "wildlife",
        state: "Badakhshan",
        tagline: "High Pamir sky-valley of snow leopards and Marco Polo sheep",
        detail: "This narrow glacier-carved alpine corridor links the Hindu Kush and Pamir mountains where Wakhi and Kyrgyz pastoralists graze yaks beneath 7,000-meter peaks."
      }
    ]
  },

  AM: {
    endonym: "Հայաստան",
    romanizedEndonym: "Hayastan",
    languageFamily: "Indo-European (Armenian)",
    officialLanguage: "Armenian",
    indigenousLanguage: "Eastern Armenian (with Western Armenian & Yazidi Kurmanji heritage)",
    greeting: {
      native: "Բարև ձեզ!",
      phraseNative: "Բարև ձեզ։ Եկեք բացահայտենք Հայաստանի երաժշտությունն ու մշակույթը։",
      romanized: "Barev dzez! Yekek batsahaytenk Hayastani yerazhshtutyunn u mshakuytə.",
      english: "Hello! Let's discover Armenia's music and culture.",
      langTag: "hy-AM",
      languageName: "Armenian"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "duduk_armenia",
    instruments: [
      {
        id: "duduk",
        name: "Duduk",
        family: "Double-Reed Apricot-Wood Oboe (Aerophone)",
        voiceType: "duduk",
        shortDesc: "Armenia’s velvety apricot-wood wind instrument famed for its deeply human, wistful timbre.",
        scholarNote: "Played in pairs where a secondary dam player sustains an unbroken circular-breathed drone beneath the lead melody, the Armenian duduk (tsiranapogh) carries a 1,500-year pedigree recognized by UNESCO as Intangible Cultural Heritage."
      },
      {
        id: "armenian_qanun",
        name: "Qanun",
        family: "Plucked Trapezoidal Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "A sparkling 72-string lap zither fitted with tiny brass levers for rapid microtonal shifts.",
        scholarNote: "Pivotal in Armenian ashug troubadour ensembles and conservatory folk orchestras alike, the Armenian qanun uses nimble plectra on both index fingers to weave cascading tremolos across ancient tetrachordal modes."
      },
      {
        id: "armenian_dhol",
        name: "Dhol",
        family: "Double-Headed Cylindrical Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A resonant walnut-shell drum driving exuberant Armenian circle dances like kochari.",
        scholarNote: "Struck either with bare palms for subtle shadings or with a heavy wooden kopal beater and thin switch for village outdoor festivities, the dhol articulates asymmetric 6/8 and 7/8 highland dance meters."
      }
    ],
    wonder: {
      animal: "Armenian Mouflon & Bezoar Ibex",
      dish: "Lavash Flatbread, Khorovats Barbecue & Apricot-Stuffed Ghapama Pumpkin",
      landmark: "Tatev Monastery & Garni Hellenistic Temple",
      unesco: "Monasteries of Haghpat and Sanahin, Geghard Rock-Cut Monastery & Echmiadzin Cathedral",
      festival: "Vardavar (Midsummer Water Festival) & Areni Wine Harvest",
      contribution: "The 38-letter Armenian alphabet (405 CE), carved khachkar stone crosses, apricot-wood duduk, and the world’s oldest known leather shoe (5,500 BCE)",
      explorerFact: "Inside Armenia’s Areni-1 cave, archaeologists discovered a 6,100-year-old winery and a 5,500-year-old laced leather shoe—preserved almost perfectly by cool dry mountain air!",
      navigatorSummary: "High on a volcanic plateau in the South Caucasus, Armenia glows with rose-tinted tuff stone cities, dramatic river gorges, and cliff-perched medieval monasteries. Its warm hospitality centers around stone-oven lavash bread, sweet golden apricots, and soulful polyphonic hymns.",
      scholarNote: "Armenian forms an independent branch of the Indo-European family, codified in 405 CE by scholar Mesrop Mashtots in an alphabet still read unchanged today. Situated along the tectonic collision zone of the Lesser Caucasus, the plateau’s obsidian trade routes, Urartian fortresses (like Erebuni, founded 782 BCE), and medieval liturgical music compiled by Komitas anchor a remarkable cultural continuity.",
      flagStory: "Armenia’s horizontal tricolor displays red for the Armenian Highland and defense of freedom, blue for the people’s will to live beneath peaceful skies, and apricot-orange for creative talent and hard work."
    },
    landmarks: [
      {
        name: "Yerevan Cascade & Matenadaran",
        lat: 40.19,
        lon: 44.52,
        kind: "city",
        state: "Yerevan",
        tagline: "Pink tuff capital and treasury of ancient manuscripts",
        detail: "Founded as the Urartian fortress of Erebuni in 782 BCE, Yerevan houses the Matenadaran archive preserving over 23,000 illuminated medieval manuscripts."
      },
      {
        name: "Geghard Monastery & Garni Gorge",
        lat: 40.14,
        lon: 44.82,
        kind: "heritage",
        state: "Kotayk",
        tagline: "Acoustic medieval sanctuary carved straight into basalt cliffs",
        detail: "Monks hollowed vaulted chambers directly from volcanic mountain rock above basalt organ-pipe columns known as the Symphony of Stones."
      },
      {
        name: "Lake Sevan & Sevanavank",
        lat: 40.56,
        lon: 45.01,
        kind: "natural",
        state: "Gegharkunik",
        tagline: "High-altitude alpine freshwater jewel at 1,900 meters",
        detail: "One of Eurasia’s largest high-mountain lakes, its sapphire waters reflect ninth-century dark-stone chapels crowning the Sevan peninsula."
      },
      {
        name: "Tatev Monastery & Vorotan Gorge",
        lat: 39.38,
        lon: 46.25,
        kind: "heritage",
        state: "Syunik",
        tagline: "Ninth-century cliffside university reached by alpine cableway",
        detail: "Perched on a sheer basalt promontory in southern Armenia, Tatev once housed a medieval academy of philosophy, astronomy, and miniature art."
      },
      {
        name: "Khosrov Forest State Reserve",
        lat: 40.02,
        lon: 44.92,
        kind: "wildlife",
        state: "Ararat",
        tagline: "Fourth-century royal juniper woodland sheltering bezoar goats",
        detail: "Established as a royal hunting sanctuary by King Khosrov III in the 330s CE, its juniper-oak canyons shelter Caucasian leopards, brown bears, and griffon vultures."
      }
    ]
  },

  AZ: {
    endonym: "Azərbaycan",
    romanizedEndonym: "Azərbaycan",
    languageFamily: "Turkic",
    officialLanguage: "Azerbaijani",
    indigenousLanguage: "Azerbaijani (Oghuz Turkic, with Lezgian, Talysh & Udi heritage languages)",
    greeting: {
      native: "Salam!",
      phraseNative: "Salam! Gəlin Azərbaycanın zəngin mədəniyyətini və muğamını kəşf edək.",
      romanized: "Salam! Gəlin Azərbaycanın zəngin mədəniyyətini və muğamını kəşf edək.",
      english: "Hello! Let's discover Azerbaijan's rich culture and mugham music.",
      langTag: "az-AZ",
      languageName: "Azerbaijani"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "santoor_persia",
    instruments: [
      {
        id: "azerbaijani_tar",
        name: "Azerbaijani Tar",
        family: "Figure-Eight Long-Necked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A resonant mulberry-wood lute held horizontally across the chest to lead classical mugham suites.",
        scholarNote: "Redesigned in the nineteenth century by master Mirza Sadig (Sadigjan) with eleven strings and an expanded chest-resonating figure-eight body covered in thin ox pericardium, the Azerbaijani tar commands UNESCO-listed mugham improvisation across 17 microtonal pitches per octave."
      },
      {
        id: "azerbaijani_kamancheh",
        name: "Kamancheh",
        family: "Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A spherical walnut spike fiddle whose singing bow answers the vocalist in every mugham trio.",
        scholarNote: "Rotated smoothly against a horsehair bow held with variable finger tension, the Azerbaijani kamancheh shadows the khananda singer’s melismatic ornaments in modes such as Rast, Shur, and Segah."
      },
      {
        id: "gaval",
        name: "Gaval",
        family: "Ringed Frame Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A sturgeon-skin tambourine lined with tiny metallic rings played by the lead mugham singer.",
        scholarNote: "Warmly heated before performance to crisp its pitch, the gaval lets the khananda vocalist transition seamlessly from free-meter poetic declamation (avaz) into buoyant tesnif ballads and lively reng dances."
      }
    ],
    wonder: {
      animal: "Karabakh Horse & Goitered Gazelle",
      dish: "Saffron Shah Plov (Crown Pilaf), Qutab Herb Flatbreads & Pomegranate Narsharab",
      landmark: "Icherisheher Walled City of Baku & Gobustan Rock Art",
      unesco: "Walled City of Baku with Shirvanshah's Palace & Gobustan Rock Art Cultural Landscape",
      festival: "Novruz Spring Equinox & Goychay Pomegranate Festival",
      contribution: "Classical Mugham modal art, woven Karabakh & Quba carpets, and the first Muslim-majority democratic opera (Leyli and Majnun, 1908)",
      explorerFact: "Azerbaijan is called the ‘Land of Fire’ because natural gas seeping from cracks in the rock keeps the hillside of Yanar Dag burning non-stop—even in rain and snow—and it has nearly half of the world’s mud volcanoes!",
      navigatorSummary: "Stretching from the snow-dusted Greater Caucasus peaks to the glistening Caspian shoreline, Azerbaijan fuses medieval Silk Road caravanserais with gleaming modern architecture. Tea served in pear-shaped armudu glasses, intricate flat-woven carpets, and soaring mugham poetry define its vibrant cultural rhythm.",
      scholarNote: "Positioned between nine of the planet’s eleven climate zones—from subtropical Lankaran tea valleys to 4,466 m Mount Bazarduzu—Azerbaijan has served for millennia as a corridor linking Caspian maritime trade with Caucasian mountain communities. Its Oghuz Turkic literary heritage, pioneered by poets like Fuzuli and paired with Persian-writing master Nizami Ganjavi, shaped the refined aesthetic of modern Azerbaijani arts.",
      flagStory: "Azerbaijan’s horizontal bands of sky blue (Turkic heritage), crimson red (progress and modern democracy), and emerald green (Islamic civilization) frame a white crescent and an eight-pointed star symbolizing the eight branches of the Turkic peoples."
    },
    landmarks: [
      {
        name: "Icherisheher & Maiden Tower",
        lat: 40.37,
        lon: 49.84,
        kind: "heritage",
        state: "Bakı",
        tagline: "Twelfth-century stone citadel overlooking the Caspian Sea",
        detail: "Baku’s fortified inner city encloses cobbled alleyways, the limestone Shirvanshahs’ Palace, and the enigmatic cylindrical Maiden Tower."
      },
      {
        name: "Gobustan Rock Art & Mud Volcanoes",
        lat: 40.11,
        lon: 49.38,
        kind: "heritage",
        state: "Bakı",
        tagline: "Over 6,000 Stone Age petroglyphs beside bubbling mud cones",
        detail: "Prehistoric hunters carved reed boats, yalli circle dances, and wild aurochs onto limestone boulders along an ancient Caspian terrace."
      },
      {
        name: "Palace of Shaki Khans",
        lat: 41.20,
        lon: 47.20,
        kind: "culture",
        state: "Şəki",
        tagline: "Eighteenth-century silk-town pavilion built without a single nail",
        detail: "Nestled in the forested foothills of the Greater Caucasus, its stained-glass shebeke windows assemble thousands of hand-fitted colored glass shards in wooden latticework."
      },
      {
        name: "Khinalug Highland Village",
        lat: 41.18,
        lon: 48.13,
        kind: "natural",
        state: "Quba",
        tagline: "2,300-meter stone-terraced Caucasus mountain community",
        detail: "Surrounded by alpine meadows and jagged peaks, Khinalug’s residents preserve a unique Northeast Caucasian language spoken nowhere else on Earth."
      },
      {
        name: "Shirvan National Park",
        lat: 39.58,
        lon: 49.25,
        kind: "wildlife",
        state: "Salyan",
        tagline: "Caspian coastal steppe sanctuary for graceful goitered gazelles",
        detail: "Semi-desert plains and brackish lagoons host Central Asia’s finest protected herds of jeyran gazelles alongside migrating flamingos and pelicans."
      }
    ]
  },

  BH: {
    endonym: "البحرين",
    romanizedEndonym: "Al-Baḥrayn",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Bahrani & Gulf Arabic",
    greeting: {
      native: "أهلاً وسهلاً!",
      phraseNative: "أهلاً وسهلاً! هيا نستكشف تراث البحرين وإيقاعات الغوص للؤلؤ.",
      romanized: "Ahlan wa sahlan! Hayyā nastakshif turāth al-Baḥrayn wa īqā‘āt al-ghawṣ lil-lu’lu’.",
      english: "Welcome! Let's explore Bahrain's heritage and pearl-diving rhythms.",
      langTag: "ar-BH",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "darbuka_middle_east",
    instruments: [
      {
        id: "fjiri_mirwas",
        name: "Mirwas & Fjiri Percussion",
        family: "Double-Headed Hand Drums & Clay Jars (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "Crisp palm-sized drums and booming water-jar jahlah vessels anchoring Bahrain’s pearl-diver songs.",
        scholarNote: "At the heart of UNESCO-inscribed Fjiri music performed by Muharraq pearl-diving guilds, syncopated mirwas interlocking strokes blend with resonant clay jahlah bass pulses and deep male choral drones (nahham) invoking safe voyages."
      },
      {
        id: "bahraini_oud",
        name: "Sawt Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A warm, resonant Arabic lute guiding the urban Sawt ballad salons of Muharraq and Manama.",
        scholarNote: "Bahraini Sawt pioneers such as Mohammed bin Faris fused Yemeni and Indian Ocean maritime melodies with classical Arabic poetry, alternating meditative oud taqasim preludes with lively six-beat shami and arabi rhythms."
      },
      {
        id: "gulf_ney",
        name: "Ney",
        family: "End-Blown Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A nine-node reed flute lending breezy modal lyricism to Bahraini courtly and coastal suites.",
        scholarNote: "Cut from seasoned river cane, the ney traces subtle Hijaz and Bayati quarter-tone inflections that echo across the calm waters of Bahrain’s coral archipelago."
      }
    ],
    wonder: {
      animal: "Arabian Oryx & Dugong (Sea Cow)",
      dish: "Machboos Spiced Fish & Rice, Muhammar Sweet Date Rice & Halwa Showaiter",
      landmark: "Qal'at al-Bahrain (Dilmun Capital) & Muharraq Pearling Path",
      unesco: "Qal'at al-Bahrain Ancient Harbour, Pearling Testimony of an Island Economy & Dilmun Burial Mounds",
      festival: "Spring of Culture & Eid al-Fitr Traditional Ardah Sword Dance",
      contribution: "4,000-year natural pearl-diving economy, ancient Dilmun maritime trade network, and UNESCO-listed Fjiri sea shanties",
      explorerFact: "The name ‘Bahrain’ means ‘Two Seas’ because sweet freshwater springs actually bubble up right through the salty seafloor around the islands, helping nurture the finest natural pearls in history!",
      navigatorSummary: "An archipelago of over 30 sunlit islands in the Persian Gulf, Bahrain was once the heart of the Bronze Age Dilmun civilization—celebrated in Sumerian epics as an island paradise of fresh springs and sweet dates. Today its limestone forts, wind-tower merchant houses in Muharraq, and lively souqs preserve millennia of seafaring craft.",
      scholarNote: "Geological artesian aquifers flowing beneath the Arabian shelf emerged offshore as submarine springs (kawkab), enabling dense date groves and rich oyster beds that anchored trade between Mesopotamia and the Indus Valley by 2200 BCE. Bahrain’s dense clusters of over 11,000 Dilmun tumuli and its maritime Bahrani Arabic lexicon document continuous cultural exchange across the Gulf and Indian Ocean.",
      flagStory: "Bahrain’s flag divides a white hoist band from a vivid crimson field with a bold serrated edge of five white triangular points—representing the Five Pillars of Islam."
    },
    landmarks: [
      {
        name: "Qal'at al-Bahrain (Bahrain Fort)",
        lat: 26.23,
        lon: 50.52,
        kind: "heritage",
        state: "Ash Shamālīyah",
        tagline: "4,300-year archaeological mound of the ancient Dilmun capital",
        detail: "Seven stacked strata of harbors, palaces, and a sixteenth-century coastal fortress reveal continuous settlement from Bronze Age Dilmun to Islamic trade eras."
      },
      {
        name: "Muharraq Pearling Path",
        lat: 26.26,
        lon: 50.64,
        kind: "culture",
        state: "Al Muḩarraq",
        tagline: "Coral-stone merchant mansions and oyster-bed heritage trail",
        detail: "Winding 3.5 km through historic Muharraq, carved teak doors and gypsum wind-towers recall the dhow captains and divers who shaped Gulf maritime artistry."
      },
      {
        name: "Dilmun Burial Mounds of A'ali",
        lat: 26.15,
        lon: 50.52,
        kind: "heritage",
        state: "Ash Shamālīyah",
        tagline: "Royal Bronze Age stone-chambered earthen tumuli",
        detail: "Dating between 2050 and 1750 BCE, these domed royal tombs form one of the largest prehistoric necropolis landscapes anywhere in the ancient world."
      },
      {
        name: "Tree of Life (Shajarat-al-Hayat)",
        lat: 25.99,
        lon: 50.58,
        kind: "natural",
        state: "Al Janūbīyah",
        tagline: "400-year-old solitary mesquite tree flourishing in arid desert",
        detail: "Standing alone atop a sandy rise far from surface water, this deeply rooted Prosopis cineraria tree has become a beloved emblem of resilience."
      },
      {
        name: "Hawar Islands Marine Sanctuary",
        lat: 25.66,
        lon: 50.77,
        kind: "wildlife",
        state: "Al Janūbīyah",
        tagline: "Protected seagrass shoals for dugongs and Socotra cormorants",
        detail: "Bahrain’s southern island reserve harbors one of the world’s largest breeding colonies of Socotra cormorants and extensive pastures for endangered Gulf dugongs."
      }
    ]
  },

  BD: {
    endonym: "বাংলাদেশ",
    romanizedEndonym: "Bānglādesh",
    languageFamily: "Indo-European (Indo-Aryan)",
    officialLanguage: "Bengali (Bangla)",
    indigenousLanguage: "Bengali (with Chakma, Marma, Santali, Garo & Manipuri heritage languages)",
    greeting: {
      native: "নমস্কার / আসসালামু আলাইকুম!",
      phraseNative: "স্বাগতম! আসুন বাংলাদেশের নদী, গান ও সংস্কৃতি ঘুরে দেখি।",
      romanized: "Shwagotom! Ashun Bānglādesher nodi, gān o shongskriti ghure dekhi.",
      english: "Welcome! Let's explore the rivers, songs, and culture of Bangladesh.",
      langTag: "bn-BD",
      languageName: "Bengali"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_yaman",
    musicTrackId: "sitar_raga",
    instruments: [
      {
        id: "dotara",
        name: "Dotara",
        family: "Fretless Plucked Folk Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "The soul of Bengal’s riverboat folk songs and wandering Baul mystic poetry.",
        scholarNote: "Carved from seasoned jackfruit or neem wood with a lizard- or goatskin face and four steel-and-nylon strings plucked with a horn plectrum, the Bangladeshi dotara propels Bhatiali boatmen’s laments, Bhawaiya ballads, and UNESCO-listed Baul mystic songs."
      },
      {
        id: "bengali_tabla",
        name: "Tabla",
        family: "Tuned Hand Drums (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Nimble paired drums framing Dhaka’s Rabindra Sangeet, Nazrul Geeti, and classical raga recitals.",
        scholarNote: "Rooted in the storied Maihar and Dhaka gharana lineages—nurtured by Bengal-born maestro Ustad Allauddin Khan—the Bangladeshi tabla articulates expressive Kaherwa and Dadra grooves alongside lyrical poetry."
      },
      {
        id: "bengali_banshi",
        name: "Banshi",
        family: "Transverse Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A sweet, airy bamboo flute echoing across monsoon rice paddies and winding delta waterways.",
        scholarNote: "Fashioned from slender Sylheti bamboo, the ar-banshi evokes pastoral longing in Baul philosophy and Rabindranath Tagore’s seasonal monsoon compositions."
      }
    ],
    wonder: {
      animal: "Royal Bengal Tiger & Ganges River Dolphin",
      dish: "Shorshe Ilish (Hilsa Fish in Mustard Sauce), Kacchi Biryani & Steamed Bhapa Pitha",
      landmark: "Sundarbans Mangrove Forest & Paharpur Buddhist Monastery",
      unesco: "The Sundarbans, Historic Mosque City of Bagerhat & Ruins of Paharpur Buddhist Vihara",
      festival: "Pohela Boishakh (Bengali New Year) & Ekushey February (International Mother Language Day)",
      contribution: "Fine Dhaka Jamdani muslin weaving, Baul humanist music, microfinance innovation, and inspiring UNESCO’s International Mother Language Day",
      explorerFact: "Bangladesh sits atop the world’s largest river delta—crossed by more than 700 rivers—and its Sundarbans is the biggest mangrove forest on Earth, where Bengal tigers actually swim between islands!",
      navigatorSummary: "Woven together by the mighty Padma, Jamuna, and Meghna rivers, Bangladesh is an emerald delta of monsoon poetry, handloom Jamdani silk, and vibrant river markets. From terracotta medieval mosques in Bagerhat to mist-shrouded tea gardens in Sylhet, water and song shape every season of life.",
      scholarNote: "Formed by Himalayan silt pouring into the Bay of Bengal, Bangladesh’s alluvial plain supports one of the world’s most fertile agricultural ecosystems alongside the Chittagong Hill Tracts’ Tibeto-Burman and Austroasiatic indigenous communities. The 1952 Bengali Language Movement in Dhaka cemented linguistic self-determination as a cornerstone of national identity, commemorated globally every 21 February.",
      flagStory: "Bangladesh’s flag places a bright crimson disc slightly left of center on a deep bottle-green field—green celebrating the country’s lush alluvial landscape and the off-center red rising sun honoring the sacrifices of 1971 independence (centered visually when flying in the wind)."
    },
    landmarks: [
      {
        name: "The Sundarbans Mangrove Forest",
        lat: 22.15,
        lon: 89.40,
        kind: "wildlife",
        state: "Khulna",
        tagline: "World’s largest tidal mangrove labyrinth and Bengal tiger haven",
        detail: "Tangled breathing-root Sundari trees shield saltwater channels home to Royal Bengal tigers, estuarine crocodiles, and Irrawaddy dolphins."
      },
      {
        name: "Ruins of Somapura Mahavihara (Paharpur)",
        lat: 25.03,
        lon: 88.98,
        kind: "heritage",
        state: "Rajshahi",
        tagline: "Eighth-century Pala dynasty terracotta monastic university",
        detail: "Once the grandest Buddhist learning quadrangle south of the Himalayas, its stepped cruciform stupa bears over 2,000 hand-molded clay relief plaques."
      },
      {
        name: "Historic Mosque City of Bagerhat",
        lat: 22.67,
        lon: 89.74,
        kind: "heritage",
        state: "Khulna",
        tagline: "Fifteenth-century Sixty Dome Mosque (Shat Gombuj Masjid)",
        detail: "Built by saint-general Khan Jahan Ali with brick pillars and 77 low Bengali terracotta domes, the city exemplifies distinctive Sultanate delta architecture."
      },
      {
        name: "Old Dhaka & Lalbagh Fort",
        lat: 23.72,
        lon: 90.39,
        kind: "city",
        state: "Dhaka",
        tagline: "Bustling Buriganga riverfront of rickshaw art and Mughal domes",
        detail: "Colorful hand-painted cycle rickshaws glide past seventeenth-century Lalbagh sandstone gardens and centuries-old spice and Jamdani textile bazaars."
      },
      {
        name: "Srimangal & Lawachara Rainforest",
        lat: 24.33,
        lon: 91.78,
        kind: "natural",
        state: "Sylhet",
        tagline: "Emerald rolling tea estates and western hoolock gibbon canopy",
        detail: "Northeastern Bangladesh’s rain-soaked hills nourish terraced tea plantations and semi-evergreen forest echoing with endangered gibbon calls."
      }
    ]
  },

  BT: {
    endonym: "འབྲུག་ཡུལ་",
    romanizedEndonym: "Druk Yul",
    languageFamily: "Sino-Tibetan (Tibeto-Burman)",
    officialLanguage: "Dzongkha",
    indigenousLanguage: "Dzongkha, Tshangla (Sharchopkha), Bumthangkha & Lhotshamkha",
    greeting: {
      native: "ཀུ་ཟུ་བཟང་པོ་ལ།",
      phraseNative: "ཀུ་ཟུ་བཟང་པོ་ལ། འབྲུག་ཡུལ་གྱི་ལམ་སྲོལ་དང་རོལ་དབྱངས་ལ་གཟིགས་གནང་།",
      romanized: "Kuzu zangpo la! Druk Yul gi lamsol dang rolyang la zig nang.",
      english: "May your body be well! Come explore the traditions and music of Bhutan.",
      langTag: "dz-BT",
      languageName: "Dzongkha"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_yaman",
    musicTrackId: "himalayan_folk",
    instruments: [
      {
        id: "dramnyen",
        name: "Dramnyen",
        family: "Long-Necked Plucked Himalayan Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Bhutan’s intricately carved seven-string wooden lute accompanying lively boedra and zhungdra folk songs.",
        scholarNote: "Hollowed from rhododendron or Himalayan walnut with a dragon-head pegbox and taut goatskin soundboard, the Bhutanese dramnyen supplies rhythmic strumming and crisp pentatonic melodies at village archery festivals and royal court celebrations."
      },
      {
        id: "lingm",
        name: "Lingm",
        family: "Himalayan Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A luminous six-hole alpine bamboo flute evoking mountain winds across Bhutan’s pine valleys.",
        scholarNote: "Crafted in both side-blown (dong lingm) and end-blown (zur lingm) forms, the lingm leads slow, breath-sculpted zhungdra ballads originating in seventeenth-century monastic estates."
      },
      {
        id: "chiwang",
        name: "Chiwang",
        family: "Two-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "A singing Himalayan horsehair fiddle whose bow glides between its two silk-or-steel strings.",
        scholarNote: "Paired closely with the dramnyen and lingm in traditional Bhutanese boedra ensembles, the chiwang sustains vocal-like slides that mirror Dzongkha poetic phrasing."
      }
    ],
    wonder: {
      animal: "Bhutan Takin & Black-Necked Crane",
      dish: "Ema Datshi (Chili & Yak-Cheese Stew), Red Rice & Buckwheat Puta Noodles",
      landmark: "Paro Taktsang (Tiger's Nest Monastery) & Punakha Dzong",
      unesco: "Ancient Dzong Fortresses, Sacred Paro Valley & Drametse Ngacham Mask Dance (Intangible Heritage)",
      festival: "Paro Tshechu Masked Dance Festival & Phobjikha Black-Necked Crane Festival",
      contribution: "Gross National Happiness (GNH) well-being philosophy, world’s first carbon-negative nation, and traditional nail-free dzong timber architecture",
      explorerFact: "Bhutan is the world’s first carbon-negative country—its constitutionally protected forests cover over 70% of the kingdom and absorb more carbon dioxide than the entire nation produces!",
      navigatorSummary: "Known to its people as Druk Yul, the ‘Land of the Thunder Dragon,’ Bhutan climbs from lush subtropical foothills to 7,570-meter unclimbed Himalayan spires. Whitewashed fortress-monasteries (dzongs), fluttering prayer flags, and hand-woven kishuthara textiles reflect a kingdom committed to ecological harmony.",
      scholarNote: "Unified in the seventeenth century by Zhabdrung Ngawang Namgyal through a dual system of civil and monastic governance centered on regional dzongs, Bhutan preserved unbroken Himalayan Vajrayana artistry and linguistic diversity across nineteen Tibeto-Burman tongues. Its constitutional mandate maintaining at least 60% forest cover underpins Gross National Happiness as an alternative development framework.",
      flagStory: "Divided diagonally from lower hoist to upper fly into golden yellow (civic authority of the Druk Gyalpo king) and saffron orange (Buddhist spiritual tradition), Bhutan’s flag centers Druk—a pure white Thunder Dragon clutching four jewels of national wealth and protection."
    },
    landmarks: [
      {
        name: "Paro Taktsang (Tiger's Nest)",
        lat: 27.49,
        lon: 89.36,
        kind: "heritage",
        state: "Paro",
        tagline: "Cliff-clinging sacred monastery 900 meters above Paro Valley",
        detail: "Built in 1692 around the meditation cave of Guru Padmasambhava, its tiered golden roofs seem anchored directly to sheer granite rock."
      },
      {
        name: "Punakha Dzong",
        lat: 27.58,
        lon: 89.86,
        kind: "heritage",
        state: "Punakha",
        tagline: "Palace of Great Happiness where two glacial rivers meet",
        detail: "Framed by lilac jacaranda blossoms at the confluence of the Pho Chhu and Mo Chhu rivers, this 1637 fortress was crafted entirely without iron nails."
      },
      {
        name: "Thimphu Tashichho Dzong & Buddha Dordenma",
        lat: 27.48,
        lon: 89.64,
        kind: "city",
        state: "Thimphu",
        tagline: "Himalayan capital with no traffic lights and white-glove officers",
        detail: "Set in a pine-rimmed valley at 2,334 m, Thimphu blends traditional painted-timber architecture with textile museums and weekend farmers’ markets."
      },
      {
        name: "Phobjikha Glacial Valley",
        lat: 27.47,
        lon: 90.18,
        kind: "wildlife",
        state: "Wangdue Phodrang",
        tagline: "Winter wetland refuge of endangered black-necked cranes",
        detail: "Local communities buried electric power lines underground here so rare cranes migrating from Tibet can circle Gangtey Monastery safely each autumn."
      },
      {
        name: "Bumthang Valley & Jakar Dzong",
        lat: 27.55,
        lon: 90.75,
        kind: "culture",
        state: "Bumthang",
        tagline: "Spiritual heartland of seventh-century temples and buckwheat farms",
        detail: "Four wide alpine valleys house Jambay Lhakhang and Kurjey Lhakhang—among the oldest Buddhist sanctuaries in the eastern Himalayas."
      }
    ]
  },

  BN: {
    endonym: "نڬارا بروني دارالسلام",
    romanizedEndonym: "Negara Brunei Darussalam",
    languageFamily: "Austronesian",
    officialLanguage: "Malay (Bahasa Melayu)",
    indigenousLanguage: "Brunei Malay, Kedayan, Tutong, Belait, Dusun & Murut",
    greeting: {
      native: "Selamat datang!",
      phraseNative: "Selamat datang! Mari kita terokai budaya dan hutan hujan Brunei.",
      romanized: "Selamat datang! Mari kita terokai budaya dan hutan hujan Brunei.",
      english: "Welcome! Let's explore the culture and rainforest of Brunei.",
      langTag: "ms-BN",
      languageName: "Malay"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "pelog",
    musicTrackId: "gamelan_indonesia",
    instruments: [
      {
        id: "gulintangan",
        name: "Gulintangan",
        family: "Row of Bossed Bronze Kettle-Gongs (Idiophone)",
        voiceType: "gamelan",
        shortDesc: "Brunei’s shimmering eight-gong bronze chime rack played at royal weddings and Kampong Ayer feasts.",
        scholarNote: "Central to the Bruneian gulintangan ensemble alongside deep hanging tawak gongs, canang chimes, and gandang labik drums, its bright interlocking colotomic patterns represent northern Borneo’s distinct maritime gong-chime heritage."
      },
      {
        id: "brunei_gambus",
        name: "Gambus",
        family: "Pear-Shaped Plucked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A warm Malay-Bornean lute accompanying poetic Adai-Adai fishermen’s songs and zapin dances.",
        scholarNote: "Traced through centuries of Hadhrami and Malay maritime exchange along the South China Sea, the Bruneian gambus ornaments call-and-response coastal ballads with lilting syncopated strums."
      }
    ],
    wonder: {
      animal: "Proboscis Monkey & Bornean Hornbill",
      dish: "Ambuyat Sago Dip with Cacah Tempoyak, Nasi Katok & Kuih Malaya",
      landmark: "Kampong Ayer Water Village & Ulu Temburong Canopy Walk",
      unesco: "Heart of Borneo Primary Dipterocarp Rainforest Corridor & Sultanate Craft Heritage",
      festival: "Hari Raya Aidilfitri Open-Palace Hospitality & Regatta Brunei Darussalam",
      contribution: "Over 1,000 years of stilt-water urbanism at Kampong Ayer, gold-thread kain tenunan songket weaving, and pristine Borneo rainforest conservation",
      explorerFact: "Kampong Ayer in Brunei is the world’s largest stilt settlement—built over the Brunei River for over a thousand years, with wooden boardwalks connecting homes, schools, mosques, and even a floating fire station!",
      navigatorSummary: "Cradled on the northwest coast of Borneo, Brunei Darussalam pairs golden-domed mosques and ancient water-village craftsmanship with one of Southeast Asia’s best-preserved primary rainforests. Boat taxis skim past mangrove creeks alive with proboscis monkeys, while lush green canopies rise untouched across Temburong.",
      scholarNote: "Once the thalassocratic center of a sixteenth-century Bornean sultanate visited by Magellan’s expedition in 1521, Brunei preserves the Melayu Islam Beraja (Malay Islamic Monarchy) tradition alongside seven recognized indigenous puak jati ethnic groups. Over 70% of the sultanate remains blanketed in lowland dipterocarp and peat-swamp forest.",
      flagStory: "Brunei’s golden-yellow field honors the Sultanate, crossed diagonally by white and black stripes honoring the nation’s chief ministers, and centered on a crimson state crest featuring a crescent, ceremonial umbrella, wings, and upturned hands symbolizing peace and prosperity."
    },
    landmarks: [
      {
        name: "Kampong Ayer (Water Village)",
        lat: 4.88,
        lon: 114.94,
        kind: "heritage",
        state: "Brunei and Muara",
        tagline: "Millennium-old stilt-house community over the Brunei River",
        detail: "Nicknamed the ‘Venice of the East’ by sixteenth-century chronicler Antonio Pigafetta, its 38 km of wooden walkways link historic neighborhoods of silversmiths and weavers."
      },
      {
        name: "Sultan Omar Ali Saifuddien Mosque",
        lat: 4.89,
        lon: 114.94,
        kind: "city",
        state: "Brunei and Muara",
        tagline: "Pure gold dome mirrored in an artificial stone-barge lagoon",
        detail: "Rising in central Bandar Seri Begawan with Italian marble minarets and a sixteenth-century-style mahligai ceremonial barge, it anchors Brunei’s skyline."
      },
      {
        name: "Ulu Temburong National Park",
        lat: 4.55,
        lon: 115.16,
        kind: "natural",
        state: "Temburong",
        tagline: "Untouched Borneo rainforest reached by longboat and treetop walkway",
        detail: "Accessible only by river temuai longboat, its 43-meter steel canopy towers lift visitors above ancient 60-meter dipterocarp trees and misty river rapids."
      },
      {
        name: "Tasek Merimbun Heritage Park",
        lat: 4.59,
        lon: 114.68,
        kind: "wildlife",
        state: "Tutong",
        tagline: "Tea-colored peat lake sheltering rare white-collared fruit bats",
        detail: "Brunei’s largest natural freshwater lake is darkened by forest tannins and encircled by Dusun ancestral woodlands teeming with hornbills and clouded leopards."
      },
      {
        name: "Istana Nurul Iman & Royal Regalia Museum",
        lat: 4.87,
        lon: 114.92,
        kind: "culture",
        state: "Brunei and Muara",
        tagline: "Ceremonial state regalia, golden chariots, and handwoven songket",
        detail: "Exhibits trace six centuries of royal Brunei pageantry, kris daggers, brass cannons cast in Kampong Ayer, and gold-brocaded Brunei textiles."
      }
    ]
  },

  KH: {
    endonym: "កម្ពុជា",
    romanizedEndonym: "Kampuchea",
    languageFamily: "Austroasiatic (Khmeric)",
    officialLanguage: "Khmer",
    indigenousLanguage: "Khmer (with Cham, Jarai, Tampuan & Bunong indigenous languages)",
    greeting: {
      native: "ជម្រាបសួរ!",
      phraseNative: "ជម្រាបសួរ! សូមមកស្វែងយល់ពីវប្បធម៌ និងតន្ត្រីដ៏អស្ចារ្យរបស់កម្ពុជា។",
      romanized: "Choum reap suor! Som mok svaeng yol pi vappathor ning dontrei da aschar robos Kampuchea.",
      english: "Respectful greetings! Come explore Cambodia's wonderful culture and music.",
      langTag: "km-KH",
      languageName: "Khmer"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "pelog",
    musicTrackId: "khaen_southeast_asia",
    instruments: [
      {
        id: "roneat_ek",
        name: "Roneat Ek",
        family: "Curved Bamboo Xylophone (Idiophone)",
        voiceType: "marimba",
        shortDesc: "A graceful boat-shaped 21-bar bamboo xylophone leading Cambodia’s sacred Pinpeat temple orchestra.",
        scholarNote: "Suspended on twin cords above a curved hardwood trough and tuned with beeswax-lead pellets beneath each bamboo bar, the roneat ek plays rapid octave-doubled heterophonic variations guiding royal Apsara dance and Sbek Thom shadow theater."
      },
      {
        id: "chapei_dang_veng",
        name: "Chapei Dang Veng",
        family: "Long-Necked Plucked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Cambodia’s witty storytelling lute whose player alternates brisk plucks with improvised rhyming verse.",
        scholarNote: "Recognized by UNESCO as Intangible Cultural Heritage, the two-string chapei dang veng bridges moral folktales, social humor, and classical Khmer poetry in alternating unaccompanied vocal stanzas and sparkling instrumental interludes."
      },
      {
        id: "tro_sau",
        name: "Tro Sau",
        family: "Two-String Bowed Fiddle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "A silky-toned hardwood spike fiddle weaving lyrical lines inside Cambodia’s Mohori wedding ensembles.",
        scholarNote: "Featuring a cylindrical rosewood resonator faced with snakeskin and a horsehair bow threaded between its two strings, the tro sau supplies warm vocal ornamentations in Khmer courtly and festive suites."
      }
    ],
    wonder: {
      animal: "Kouprey, Giant Ibis & Irrawaddy Mekong Dolphin",
      dish: "Fish Amok (Coconut Curry Steamed in Banana Leaf), Nom Banh Chok & Kampot Pepper Crab",
      landmark: "Angkor Wat Temple Complex & Tonlé Sap Great Lake",
      unesco: "Angkor Archaeological Park, Temple of Preah Vihear, Sambor Prei Kuk & Koh Ker",
      festival: "Bon Om Touk (Water Festival Boat Races) & Chaul Chnam Thmey (Khmer New Year)",
      contribution: "Monsoon hydraulic engineering of Angkor’s giant baray reservoirs, Royal Ballet Apsara choreography, and Kampot culinary pepper",
      explorerFact: "Every monsoon season, Cambodia’s Tonlé Sap River does something almost magical—it actually reverses direction and flows backwards into Tonlé Sap Lake, swelling the lake to five times its dry-season size!",
      navigatorSummary: "Cradled by the Mekong floodplain and crowned by the lotus-towered sandstone temples of Angkor, Cambodia preserves one of Southeast Asia’s most magnificent architectural legacies. Floating stilted villages, golden-silk ikat looms, and classical Apsara dance pulse with quiet grace beside emerald rice fields.",
      scholarNote: "As the ancestral core of the Khmer Empire (802–1431 CE), the Angkor basin sustained an extensive low-density urban hydraulic network of canals, moats, and artificial baray lakes mapped via airborne LiDAR. Modern Khmer, written in a curved Pallava-derived abugida boasting the world’s largest alphabet of 74 characters, remains the premier living branch of the Austroasiatic family.",
      flagStory: "Cambodia’s flag places a crisp white silhouette of Angkor Wat’s iconic three central lotus towers on a wide crimson center stripe symbolizing bravery, bordered top and bottom by royal blue stripes representing sovereignty and brotherhood."
    },
    landmarks: [
      {
        name: "Angkor Wat & Angkor Thom",
        lat: 13.41,
        lon: 103.87,
        kind: "heritage",
        state: "Siemreab",
        tagline: "Twelfth-century sandstone temple-mountain and largest religious monument on Earth",
        detail: "Built under Suryavarman II and surrounded by a 5-kilometer moat, Angkor Wat’s galleries unfurl 800 meters of finely carved bas-reliefs from the Reamker epic."
      },
      {
        name: "Tonlé Sap Great Lake & Kampong Phluk",
        lat: 13.20,
        lon: 103.97,
        kind: "natural",
        state: "Siemreab",
        tagline: "Flooded-forest biosphere fed by a river that reverses flow every year",
        detail: "Southeast Asia’s richest freshwater fishery supports stilt-house villages rising ten meters above dry-season mudflats and nesting colonies of spot-billed pelicans."
      },
      {
        name: "Phnom Penh Royal Palace & Silver Pagoda",
        lat: 11.56,
        lon: 104.93,
        kind: "city",
        state: "Phnom Penh",
        tagline: "Gilded Khmer spire pavilions at the four-arm Mekong confluence",
        detail: "Overlooking the Chaktomuk river junction, the Silver Pagoda’s floor gleams with more than 5,000 handcrafted silver tiles and emerald-crystal statuary."
      },
      {
        name: "Temple of Preah Vihear",
        lat: 14.39,
        lon: 104.68,
        kind: "heritage",
        state: "Preah Vihear",
        tagline: "Eleventh-century clifftop sanctuary perched atop the Dângrêk escarpment",
        detail: "Linked by an 800-meter processional causeway climbing a 525-meter precipice, its carved sandstone gopuras gaze across the northern Cambodian plains."
      },
      {
        name: "Kratie Mekong Dolphin Sanctuary",
        lat: 12.60,
        lon: 106.02,
        kind: "wildlife",
        state: "Kracheh",
        tagline: "Deep river pools sheltering rare freshwater Irrawaddy dolphins",
        detail: "Around Kampi’s flooded rapids in Kratie province, community eco-guards protect one of the last surviving populations of smiling Mekong river dolphins."
      }
    ]
  },

  CN: {
    endonym: "中国",
    romanizedEndonym: "Zhōngguó",
    languageFamily: "Sino-Tibetan",
    officialLanguage: "Mandarin Chinese (Putonghua)",
    indigenousLanguage: "Mandarin & Sinitic tongues (Cantonese, Wu, Min, Hakka), plus Tibetan, Uyghur, Zhuang, Mongolian & Yi",
    greeting: {
      native: "你好！",
      phraseNative: "你好！让我们一起探索中国的千年文化与音乐。",
      romanized: "Nǐ hǎo! Ràng wǒmen yīqǐ tànsuǒ Zhōngguó de qiānnián wénhuà yǔ yīnyuè.",
      english: "Hello! Let's explore China's millennia of culture and music together.",
      langTag: "zh-CN",
      languageName: "Mandarin Chinese"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "chinese_pentatonic",
    musicTrackId: "guzheng_china",
    instruments: [
      {
        id: "guzheng",
        name: "Guzheng",
        family: "21-String Bridged Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "China’s sweeping paulownia floor zither famous for cascading waterfall glissandos and silk-like bends.",
        scholarNote: "Descending from Warring States bamboo-resonated zithers and flowering during the Tang dynasty, the modern 21-string guzheng places movable wooden bridges across a curved paulownia soundbox so right-hand tortoise-shell picks pair with expressive left-hand pitch inflections (yun)."
      },
      {
        id: "erhu",
        name: "Erhu",
        family: "Two-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "A fretless hexagonal fiddle whose horsehair bow glides between two strings with human-like vocal warmth.",
        scholarNote: "Faced with taut python-skin resonator membranes and shaped by twentieth-century masters like Liu Tianhua and Hua Yanjun (Abing), the erhu bridges regional Jiangnan silk-and-bamboo (sizhu) ensembles and virtuosic solo concert works such as Erquan Yingyue."
      },
      {
        id: "chinese_dizi",
        name: "Dizi",
        family: "Membrane Transverse Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A bright Chinese bamboo flute fitted with a thin reed membrane that adds a crisp, ringing shimmer.",
        scholarNote: "Distinct from ordinary transverse flutes, the dizi’s dimo reed membrane vibrates sympathetically over a dedicated resonance hole, producing the luminous reedy brilliance prized in Kunqu opera and northern bangdi folk solos."
      }
    ],
    wonder: {
      animal: "Giant Panda & Golden Snub-Nosed Monkey",
      dish: "Peking Roast Duck, Sichuan Mapo Tofu, Cantonese Dim Sum & Hand-Pulled Lanzhou Lamian",
      landmark: "The Great Wall of China & Guilin Li River Karst Peaks",
      unesco: "The Great Wall, Forbidden City, Terracotta Army of Xi’an, Mogao Caves & Jiuzhaigou Valley",
      festival: "Spring Festival (Lunar New Year) & Mid-Autumn Lantern Festival",
      contribution: "Papermaking, movable-type printing, magnetic compass, blue-and-white porcelain, silk weaving, and tea cultivation",
      explorerFact: "Giant pandas spend up to 12 hours every single day munching up to 18 kilograms of bamboo in the misty mountain forests of Sichuan, and the Terracotta Army of Xi’an has over 8,000 life-sized clay soldiers—no two with the exact same face!",
      navigatorSummary: "Stretching from the high snows of the Tibetan Plateau and the golden dunes of the Taklamakan to emerald karst spires along the Li River, China encompasses one of the world’s longest continuous written civilizations. Classical courtyard gardens, calligraphic scroll painting, and eight distinct regional cuisines thrive alongside futuristic high-speed rail cities.",
      scholarNote: "Chinese acoustic theory formalized its five pentatonic tones (gong, shang, jue, zhi, yu) through the ancient sanfen sunyi cycle-of-fifths ratio documented in the Guanzi and proven archaeologically by the 65-bell Marquis Yi of Zeng bronze chimes (433 BCE). Topographically organized in three massive west-to-east elevation terraces drained by the Yangtze and Yellow rivers, China unites 56 recognized ethnic groups and over 290 living languages.",
      flagStory: "Known as Wǔxīng Hóngqí (Five-Starred Red Flag), China’s crimson banner symbolizes revolutionary heritage, while a large golden star in the canton is flanked by four smaller stars each angled toward the center to represent social unity."
    },
    landmarks: [
      {
        name: "Great Wall at Mutianyu & Forbidden City",
        lat: 40.43,
        lon: 116.56,
        kind: "heritage",
        state: "Beijing",
        tagline: "Ming-dynasty granite watchtowers snaking across wooded Yanshan ridges",
        detail: "Spanning more than 21,000 kilometers across all dynasties, the Mutianyu ramparts overlook Beijing’s 980-building imperial timber palace complex."
      },
      {
        name: "Terracotta Army & Ancient Xi'an",
        lat: 34.38,
        lon: 109.28,
        kind: "heritage",
        state: "Shaanxi",
        tagline: "210 BCE subterranean clay legion guarding China’s first emperor",
        detail: "Crafted near the eastern terminus of the Silk Road for Qin Shi Huang, thousands of individually sculpted warriors, bronze chariots, and horses stand in battle formation."
      },
      {
        name: "Guilin & Yangshuo Li River Karst",
        lat: 24.78,
        lon: 110.49,
        kind: "natural",
        state: "Guangxi",
        tagline: "Towering limestone sugarloaf peaks inspiring centuries of ink painting",
        detail: "Dissolved Devonian limestone pinnacles reflect in jade-green river bends where bamboo rafts drift beneath mist-draped cliffs."
      },
      {
        name: "Wolong & Chengdu Giant Panda Reserves",
        lat: 31.02,
        lon: 103.18,
        kind: "wildlife",
        state: "Sichuan",
        tagline: "Cloud-forest bamboo sanctuary of wild giant pandas and red pandas",
        detail: "Sichuan’s steep Qionglai mountains shelter more than 30% of the planet’s remaining wild giant pandas alongside golden snub-nosed monkeys."
      },
      {
        name: "Mogao Caves of Dunhuang",
        lat: 40.04,
        lon: 94.81,
        kind: "culture",
        state: "Gansu",
        tagline: "492 desert-cliff Buddhist grottoes lined with Silk Road murals",
        detail: "Carved into Singing Sand cliffs between the fourth and fourteenth centuries, Dunhuang’s Library Cave preserved the world’s earliest dated printed book, the 868 CE Diamond Sutra."
      },
      {
        name: "Potala Palace & Lhasa Valley",
        lat: 29.66,
        lon: 91.12,
        kind: "heritage",
        state: "Xizang",
        tagline: "Thirteen-story crimson-and-white highland palace at 3,700 meters",
        detail: "Crowning Marpo Ri hill on the Tibetan Plateau, this monumental stone-and-timber fortress overlooks Himalayan snow peaks and ancient pilgrimage streets."
      }
    ]
  },

  GE: {
    endonym: "საქართველო",
    romanizedEndonym: "Sakartvelo",
    languageFamily: "Kartvelian",
    officialLanguage: "Georgian",
    indigenousLanguage: "Georgian (with Mingrelian, Svan & Laz Kartvelian languages)",
    greeting: {
      native: "გამარჯობა!",
      phraseNative: "გამარჯობა! მოდით აღმოვაჩინოთ საქართველოს პოლიფონია და კულტურა.",
      romanized: "Gamarjoba! Modit aghmovachinot Sakartvelos poliponia da kultura.",
      english: "Hello (Victory to you)! Let's discover Georgia's polyphony and culture.",
      langTag: "ka-GE",
      languageName: "Georgian"
    },
    musicRegion: "slavic_balkan",
    scaleId: "balkan_aksak",
    musicTrackId: "duduk_armenia",
    instruments: [
      {
        id: "panduri",
        name: "Panduri",
        family: "Three-String Plucked Highland Lute (Chordophone)",
        voiceType: "bouzouki",
        shortDesc: "Eastern Georgia’s brisk three-string wooden lute backing heroic mountain ballads and festive feasts.",
        scholarNote: "Carved from a single piece of mulberry or walnut in Khevsureti, Tusheti, and Kakheti, the panduri’s raspy chordal strums weave bright parallel fifths and sharp seconds beneath UNESCO-listed Georgian three-part polyphonic singing."
      },
      {
        id: "chonguri",
        name: "Chonguri",
        family: "Four-String Fretless Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Western Georgia’s graceful fretless lute with a short drone peg midway up its slender neck.",
        scholarNote: "Signature instrument of Guria and Samegrelo along the Black Sea foothills, the chonguri pairs three full-length melody strings with a high-pitched fourth zili drone string supporting sparkling krimanchuli yodeling polyphony."
      },
      {
        id: "salamuri",
        name: "Salamuri",
        family: "End-Blown Apricot-Wood Shepherd Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A sweet pastoral flute carved from apricot or elder wood heard across Caucasian alpine pastures.",
        scholarNote: "Found in both ductless open-end (ueno) and fipple-voiced (eniani) varieties since Bronze Age burials in Kartli, the salamuri links shepherd calls to lilting highland dance suites."
      }
    ],
    wonder: {
      animal: "East Caucasian Tur (Alpine Ibex) & Caucasian Shepherd Dog",
      dish: "Khachapuri Cheese-Filled Bread, Khinkali Soup Dumplings & Qvevri Clay-Jar Amber Wine",
      landmark: "Ushguli Stone-Tower Villages of Svaneti & Gergeti Trinity Church",
      unesco: "Upper Svaneti, Historical Monuments of Mtskheta, Gelati Monastery & Colchic Rainforests",
      festival: "Rtveli Autumn Grape Harvest & Tbilisoba",
      contribution: "8,000-year underground qvevri winemaking, three-part traditional polyphonic singing (carried on NASA’s Voyager Golden Record), and three flowing Georgian alphabets",
      explorerFact: "Georgia is the birthplace of wine—archaeologists found 8,000-year-old clay qvevri jars with grape residue near Tbilisi—and the Georgian polyphonic song ‘Chakrulo’ was sent into outer space aboard NASA’s Voyager spacecraft!",
      navigatorSummary: "Cradled between the glaciated 5,000-meter wall of the Greater Caucasus and the warm subtropical shores of the Black Sea, Georgia celebrates fellowship through legendary supra feasts and soaring three-part choral harmony. Medieval watchtower villages in Svaneti, cliffside cave monasteries, and Tbilisi’s carved wooden balconies radiate timeless charm.",
      scholarNote: "Georgian and its sister tongues—Svan, Mingrelian, and Laz—form the autochthonous Kartvelian language family, unrelated to neighboring Indo-European or Turkic languages and written in three UNESCO-recognized native scripts (Asomtavruli, Nuskhuri, Mkhedruli). Georgia’s polyphonic musical systems range from eastern Kakhetian pedal-drone table songs to western Gurian contrapuntal krimanchuli.",
      flagStory: "Georgia’s Five Cross Flag—dating to the fourteenth-century Kingdom of Georgia—displays a bold red St. George cross dividing a pure white field into four quadrants, each holding a crimson Bolnisi cross inspired by ancient fifth-century stone carvings."
    },
    landmarks: [
      {
        name: "Upper Svaneti & Ushguli Towers",
        lat: 42.92,
        lon: 43.01,
        kind: "heritage",
        state: "Samegrelo-Zemo Svaneti",
        tagline: "Medieval stone defensive koshki towers beneath 5,193 m Mount Shkhara",
        detail: "At 2,100 meters in the high Caucasus, Svan families built slate-roofed limestone watchtowers between the ninth and twelfth centuries to shelter villages through winters and raids."
      },
      {
        name: "Gergeti Trinity Church & Mount Kazbek",
        lat: 42.66,
        lon: 44.62,
        kind: "natural",
        state: "Mtskheta-Mtianeti",
        tagline: "Fourteenth-century hilltop church framed by a glacial volcanic giant",
        detail: "Perched at 2,170 meters above Stepantsminda, the carved basalt sanctuary looks directly up at the ice-sheathed 5,054 m cone of Mount Kazbek."
      },
      {
        name: "Old Tbilisi & Narikala Fortress",
        lat: 41.69,
        lon: 44.81,
        kind: "city",
        state: "Tbilisi",
        tagline: "Sulfur bathhouse domes and pastel wooden balconies above the Mtkvari River",
        detail: "Founded around natural geothermal springs in the fifth century, Tbilisi weaves Persian bathhouses, Art Nouveau courtyards, and ancient stone basilicas together."
      },
      {
        name: "Vardzia Cliffside Cave Monastery",
        lat: 41.38,
        lon: 43.28,
        kind: "heritage",
        state: "Samtskhe-Javakheti",
        tagline: "Twelfth-century thirteen-story subterranean monastery carved into volcanic rock",
        detail: "Commissioned by Queen Tamar along the Erusheti mountain cliff, Vardzia once held 600 frescoed chambers, wine cellars, and ceramic aqueduct pipes."
      },
      {
        name: "Mtirala & Colchic Rainforests",
        lat: 41.68,
        lon: 41.87,
        kind: "wildlife",
        state: "Ajaria",
        tagline: "Relict temperate rainforest of Tertiary-era chestnut and rhododendron",
        detail: "Warm Black Sea winds drop over 4,000 mm of rain annually onto western Georgia’s ancient wetlands, sheltering rare Caucasian salamanders and migrating raptors."
      }
    ]
  },

  IN: {
    endonym: "भारत",
    romanizedEndonym: "Bhārat",
    languageFamily: "Indo-European (Indo-Aryan) & Dravidian",
    officialLanguage: "Hindi & English (with 22 Scheduled Languages)",
    indigenousLanguage: "Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Malayalam & hundreds of regional tongues",
    greeting: {
      native: "नमस्ते!",
      phraseNative: "नमस्ते! आइए भारत के संगीत, नृत्य और संस्कृति की यात्रा करें।",
      romanized: "Namaste! Āiye Bhārat ke sangīt, nritya aur sanskriti kī yātrā karein.",
      english: "Namaste! Come journey through India's music, dance, and culture.",
      langTag: "hi-IN",
      languageName: "Hindi"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_yaman",
    musicTrackId: "sitar_raga",
    instruments: [
      {
        id: "sitar",
        name: "Sitar",
        family: "Long-Necked Sympathetic Lute (Chordophone)",
        voiceType: "sitar",
        shortDesc: "India’s iconic gourd-resonated lute whose curved brass frets bend single notes like a singing voice.",
        scholarNote: "Combining six or seven main playing strings over eleven to thirteen sympathetic taraf strings resting on a filed bone jawari bridge, the sitar produces luminous harmonic bloom for Hindustani evening ragas such as Yaman and Darbari Kanada."
      },
      {
        id: "tabla",
        name: "Tabla",
        family: "Paired Tuned Hand Drums (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Nimble treble-and-bass drums that speak rapid poetic rhythmic syllables known as bols.",
        scholarNote: "Loaded with iron-and-flour syahi black circles that focus overtones into clear pitched bells, the wooden dayan and pitch-bending metal bayan anchor cyclic talas like 16-beat Teental and 7-beat Rupak in live improvisation."
      },
      {
        id: "bansuri",
        name: "Bansuri",
        family: "Side-Blown Assam Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A warm, deeply expressive six- or seven-hole bamboo flute revered across Indian classical and folk music.",
        scholarNote: "Transformed from a folk pastoral flute into a major Hindustani concert instrument by maestro Pannalal Ghosh, the large bass bansuri achieves continuous meend glides between microtonal shrutis through half-holing and embouchure rolls."
      }
    ],
    wonder: {
      animal: "Royal Bengal Tiger, Asiatic Lion & Indian Peafowl",
      dish: "Masala Dosa, Hyderabadi Biryani, Rogan Josh & Cardamom Masala Chai",
      landmark: "Taj Mahal, Hampi Boulder Temples & Jaipur Amber Stepwells",
      unesco: "Taj Mahal, Ajanta & Ellora Rock-Cut Caves, Khajuraho, Hampi & Western Ghats",
      festival: "Diwali (Festival of Lights), Holi (Festival of Colors) & Pongal Harvest",
      contribution: "Zero and the decimal place-value system, chess (chaturanga), yoga, Ayurveda, cotton textiles, and classical raga-tala music",
      explorerFact: "Both the number zero (0) and the game of chess were invented in India over 1,400 years ago—and India’s railways carry more than 22 million passengers every single day, almost the whole population of Australia!",
      navigatorSummary: "Sweeping from snow-crowned Himalayan passes and golden Thar dunes to spice-scented Kerala backwaters and coral reefs, India weaves 22 constitutional languages into a dazzling tapestry of heritage. Stepwells, bronze Chola temples, classical dance dramas, and cutting-edge lunar space missions flourish side by side.",
      scholarNote: "India’s subcontinent unites four major language families—Indo-Aryan, Dravidian, Austroasiatic (Munda/Khasi), and Tibeto-Burman—across dramatic physiographic zones shaped by the Indian plate’s collision with Eurasia. Classical performance divides into northern Hindustani and southern Carnatic streams, both rooted in the ancient Natyashastra aesthetic system of emotional rasas, time-of-day ragas, and mathematical rhythmic cycles.",
      flagStory: "The Tiranga features horizontal bands of deep saffron (courage and selfless spirit), pure white (truth and peace), and emerald green (fertile growth), centered on the 24-spoke navy-blue Ashoka Chakra wheel symbolizing eternal law (dharma) and continuous motion."
    },
    landmarks: [
      {
        name: "Taj Mahal & Agra Fort",
        lat: 27.18,
        lon: 78.04,
        kind: "heritage",
        state: "Uttar Pradesh",
        tagline: "Seventeenth-century ivory-white Makrana marble mausoleum on the Yamuna",
        detail: "Inlaid with semiprecious lapis lazuli, jasper, and carnelian florals, its symmetrical domes shift hue from pale rose at dawn to moonlit silver."
      },
      {
        name: "Hampi Vijayanagara Ruins",
        lat: 15.34,
        lon: 76.46,
        kind: "heritage",
        state: "Karnataka",
        tagline: "Granite boulder wonderland of musical stone pillars and royal chariots",
        detail: "Once the sixteenth-century capital of the Vijayanagara Empire, the Vittala Temple’s carved granite columns resonate with distinct musical pitches when tapped."
      },
      {
        name: "Jaipur Hawa Mahal & Amber Fort",
        lat: 26.92,
        lon: 75.83,
        kind: "culture",
        state: "Rajasthan",
        tagline: "Honeycomb pink-sandstone Palace of Winds and 18th-century stone observatories",
        detail: "Built in 1799 with 953 latticed jharokha windows that cool hot desert air via the Venturi effect, Jaipur also hosts the giant masonry sundials of Jantar Mantar."
      },
      {
        name: "Kaziranga National Park",
        lat: 26.58,
        lon: 93.17,
        kind: "wildlife",
        state: "Assam",
        tagline: "Brahmaputra tall-grass sanctuary holding two-thirds of the world’s one-horned rhinos",
        detail: "Seasonal monsoon floods replenish emerald elephant-grass plains teeming with greater one-horned rhinoceroses, wild water buffalo, and Bengal tigers."
      },
      {
        name: "Kerala Backwaters & Western Ghats",
        lat: 9.50,
        lon: 76.34,
        kind: "natural",
        state: "Kerala",
        tagline: "Palm-shaded coastal lagoons linked to ancient spice-forested peaks",
        detail: "Hand-stitched wooden kettuvallam houseboats glide past emerald rice paddies below the Western Ghats—one of Earth’s eight hottest biodiversity hotspots."
      },
      {
        name: "Varanasi River Ghats",
        lat: 25.31,
        lon: 83.01,
        kind: "city",
        state: "Uttar Pradesh",
        tagline: "Three-millennia sacred Ganges steps glowing with evening oil lamps",
        detail: "Steep sandstone stairs descend to the river where silk brocade weavers, classical tabla masters, and sunrise boatmen sustain unbroken riverfront traditions."
      }
    ]
  },

  ID: {
    endonym: "Indonesia",
    romanizedEndonym: "Indonesia",
    languageFamily: "Austronesian",
    officialLanguage: "Indonesian (Bahasa Indonesia)",
    indigenousLanguage: "Javanese, Sundanese, Balinese, Minangkabau, Bugis & over 700 Austronesian and Papuan languages",
    greeting: {
      native: "Selamat datang!",
      phraseNative: "Selamat datang! Mari kita jelajahi budaya dan gamelan Nusantara.",
      romanized: "Selamat datang! Mari kita jelajahi budaya dan gamelan Nusantara.",
      english: "Welcome! Let's explore the culture and gamelan of the Indonesian archipelago.",
      langTag: "id-ID",
      languageName: "Indonesian"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "pelog",
    musicTrackId: "gamelan_indonesia",
    instruments: [
      {
        id: "gamelan",
        name: "Gamelan",
        family: "Bronze Gong, Metallophone & Kettle-Chime Orchestra (Idiophone)",
        voiceType: "gamelan",
        shortDesc: "A shimmering unified orchestra of bronze gongs, keyed sarons, and bonang kettles tuned uniquely as one family.",
        scholarNote: "Hand-forged in Javanese and Balinese smithies to either seven-tone pelog or five-tone slendro temperaments, Balinese gamelan pairs slightly detuned ‘male’ and ‘female’ metallophones to create luminous acoustic beating (ombak, waves) alongside rapid kotekan interlocking."
      },
      {
        id: "angklung",
        name: "Angklung",
        family: "Shaken Tuned Bamboo Rattles (Idiophone)",
        voiceType: "marimba",
        shortDesc: "West Java’s joyous bamboo rattle where each player shakes one pitch to weave a community melody together.",
        scholarNote: "Inscribed by UNESCO as Sundanese Intangible Cultural Heritage, carved black-bamboo tubes slide inside a slotted frame so cooperative ensembles build rich harmonic tapestries rooted in ancient rice-harvest rituals."
      },
      {
        id: "sasando",
        name: "Sasando",
        family: "Lontar-Leaf Tube Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "Rote Island’s breathtaking bamboo harp cradled inside a pleated fan-like palm-leaf resonator.",
        scholarNote: "Originating on Rote Island in East Nusa Tenggara, the sasando strings wire cords around a cylindrical bamboo tube backed by a sculptural dried lontar palm-leaf scoop that projects silvery harp-like arpeggios."
      }
    ],
    wonder: {
      animal: "Komodo Dragon, Bornean Orangutan & Bird-of-Paradise",
      dish: "Minangkabau Beef Rendang, Nasi Goreng, Satay & Javanese Tempeh",
      landmark: "Borobudur Buddhist Temple & Mount Bromo Caldera",
      unesco: "Borobudur, Prambanan Temple Compounds, Komodo National Park, Subak Bali Terraces & Raja Ampat Coral Triangle",
      festival: "Nyepi (Balinese Day of Silence), Galungan & Independence Panjat Pinang",
      contribution: "Wax-resist batik textile art, wayang kulit shadow-puppet theater, gamelan bronze acoustics, and fermented soy tempeh",
      explorerFact: "Indonesia spans over 17,000 volcanic islands—more than 5,000 kilometers from end to end—and is the only place on Earth where giant three-meter Komodo dragons roam wild!",
      navigatorSummary: "Straddling the Equator along the Pacific Ring of Fire, Indonesia is the world’s largest island nation and a dazzling crossroads of Austronesian seafarers, spice kingdoms, and living volcanic grandeur. From terraced Balinese rice temples to Komodo’s pink-sand coves and Papua’s rainforest peaks, its motto Bhinneka Tunggal Ika means ‘Unity in Diversity.’",
      scholarNote: "Home to over 700 living languages—second only to Papua New Guinea globally—Indonesia unified its archipelago through Bahasa Indonesia, evolved from historic maritime trade Malay. Its ecological span crosses the Wallace Line, separating Asian placental fauna like Sumatran tigers and orangutans in the west from Australasian marsupials and birds-of-paradise in Maluku and Papua.",
      flagStory: "Called Sang Saka Merah-Putih (The Sacred Red and White), Indonesia’s horizontal bicolor draws on thirteenth-century Majapahit naval banners—crimson red representing physical courage and pure white representing spiritual honesty."
    },
    landmarks: [
      {
        name: "Borobudur Temple",
        lat: -7.61,
        lon: 110.20,
        kind: "heritage",
        state: "Central Java",
        tagline: "Ninth-century volcanic-stone mandala with 72 bell-shaped stupas",
        detail: "Crowning a misty plateau beneath Mount Merapi, the world’s largest Buddhist monument unfolds 2,672 carved relief panels spiraling upward toward serene stone Buddhas."
      },
      {
        name: "Mount Bromo & Tengger Caldera",
        lat: -7.94,
        lon: 112.95,
        kind: "natural",
        state: "East Java",
        tagline: "Steaming volcanic cone rising from an ethereal Sea of Sand",
        detail: "At sunrise, golden clouds roll across the vast 10-kilometer Tengger crater as Tenggerese villagers bring flower offerings during the annual Yadnya Kasada ceremony."
      },
      {
        name: "Komodo National Park",
        lat: -8.55,
        lon: 119.49,
        kind: "wildlife",
        state: "East Nusa Tenggara",
        tagline: "Savanna-clad volcanic islands ruled by the world’s largest lizard",
        detail: "Rugged hills of Komodo, Rinca, and Padar drop into vivid coral reefs teeming with manta rays while three-meter Komodo dragons patrol sun-baked valleys."
      },
      {
        name: "Jatiluwih Rice Terraces & Ubud, Bali",
        lat: -8.37,
        lon: 115.13,
        kind: "culture",
        state: "Bali",
        tagline: "Thousand-year cooperative subak water-temple terraced hills",
        detail: "Guided by the Tri Hita Karana philosophy uniting people, nature, and spirit, Bali’s gravity-fed stone canals sustain emerald steps of heritage red rice."
      },
      {
        name: "Raja Ampat Archipelagic Reefs",
        lat: -0.52,
        lon: 130.52,
        kind: "natural",
        state: "West Papua",
        tagline: "Limestone mushroom islets at the epicenter of global marine biodiversity",
        detail: "Over 75% of all known reef-building coral species and 1,500 reef fish species flourish around these jungle-tufted karst islands in West Papua."
      },
      {
        name: "Tana Toraja Ancestral Highlands",
        lat: -2.97,
        lon: 119.90,
        kind: "heritage",
        state: "South Sulawesi",
        tagline: "Boat-roofed tongkonan bamboo houses and misty coffee ridges",
        detail: "Sulawesi’s cool mountain valleys preserve intricately carved wooden ancestral homes whose soaring curved eaves echo prehistoric Austronesian voyaging ships."
      }
    ]
  },

  IR: {
    endonym: "ایران",
    romanizedEndonym: "Īrān",
    languageFamily: "Indo-European (Iranian)",
    officialLanguage: "Persian (Farsi)",
    indigenousLanguage: "Persian, Azerbaijani, Kurdish, Luri, Gilaki, Mazandarani, Balochi & Turkmen",
    greeting: {
      native: "سلام و درود!",
      phraseNative: "سلام و درود! بیایید شعر، هنر و موسیقی ایران را بشناسیم.",
      romanized: "Salām o dorūd! Biyāyid she‘r, honar va mūsīqī-ye Īrān rā beshenāsīm.",
      english: "Peace and greetings! Let's get to know the poetry, art, and music of Iran.",
      langTag: "fa-IR",
      languageName: "Persian (Farsi)"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "santoor_persia",
    instruments: [
      {
        id: "santoor",
        name: "Santoor",
        family: "72-String Hammered Dulcimer (Chordophone)",
        voiceType: "kantele",
        shortDesc: "A shimmering walnut trapezoidal dulcimer struck with feather-light wooden mezrab mallets.",
        scholarNote: "Arranged in eighteen quadruple-strung courses tuned across Iran’s twelve classical radif modal systems (seven dastgahs and five avazes), the Persian santoor cascades with crystalline tremolos that inspired dulcimers from India to Eastern Europe."
      },
      {
        id: "kamancheh",
        name: "Kamancheh",
        family: "Four-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A luminous mulberry-wood globe fiddle prized for singing microtonal sighs across Persian classical poetry.",
        scholarNote: "Carved into a hollow sphere faced with lambskin and played upright on the knee, the Iranian kamancheh articulates subtle quarter-tone koron and sori intervals essential to Dastgah-e Shur and Homayun."
      },
      {
        id: "setar",
        name: "Setar",
        family: "Delicate Long-Necked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "An intimate four-string contemplative lute plucked gently with the nail of the right index finger.",
        scholarNote: "Long favored by Persian Sufi philosophers and radif masters for solitary meditation, the lightweight mulberry setar produces crystalline, whisper-clear phrasing across 25 to 28 tied gut frets."
      }
    ],
    wonder: {
      animal: "Asiatic Cheetah & Persian Fallow Deer",
      dish: "Tahdig Crispy Saffron Rice, Fesenjan Pomegranate-Walnut Stew & Ghormeh Sabzi",
      landmark: "Persepolis Royal Terraces & Naqsh-e Jahan Square of Isfahan",
      unesco: "Persepolis, Naqsh-e Jahan Square (Isfahan), Persian Gardens (Chahar Bagh), Golestan Palace & Lut Desert",
      festival: "Nowruz (3,000-Year Spring Equinox New Year) & Yalda Winter Solstice Night",
      contribution: "Qanat underground desert aqueducts, yakhchal ice-houses, windcatcher (badgir) passive cooling, algebra (al-Khwarizmi), Persian carpets, and lyric poetry of Hafez and Ferdowsi",
      explorerFact: "Over 2,500 years ago, Persian engineers built domed clay ice-houses called yakhchals and underground qanat water tunnels that kept ice frozen right through scorching desert summers without any electricity!",
      navigatorSummary: "Ringed by the snowy Alborz and Zagros mountains around a vast sunlit central plateau, Iran preserves over 5,000 years of urban civilization from ancient Elam and Achaemenid Persepolis to turquoise-domed Isfahan. Its poetic culture celebrates walled paradise gardens (pairidaeza), saffron-scented hospitality, and timeless geometric tilework.",
      scholarNote: "Persian (Farsi) has served for over a millennium as a lingua franca of poetry, astronomy, and historiography across West, Central, and South Asia, coexisting within Iran alongside rich Kurdish, Azerbaijani, Luri, and Balochi traditions. The UNESCO-inscribed Radif—a memorized repertoire of roughly 300 melodic gushehs organized into twelve modal dastgahs—forms the improvisational bedrock of Iranian classical music.",
      flagStory: "Iran’s horizontal tricolor of emerald green (growth and joy), pure white (peace), and crimson red (courage) frames a stylized red tulip-shaped calligraphy emblem of Allah in the center, bordered by twenty-two crisp white Kufic repeats of ‘Allahu Akbar.’"
    },
    landmarks: [
      {
        name: "Persepolis (Takht-e Jamshid)",
        lat: 29.94,
        lon: 52.89,
        kind: "heritage",
        state: "Fars",
        tagline: "518 BCE Achaemenid stone terrace and sculpted Gate of All Nations",
        detail: "Carved relief staircases beneath Mount Rahmat depict twenty-three emissary nations bringing gifts in peaceful springtime ceremony during Darius the Great’s reign."
      },
      {
        name: "Naqsh-e Jahan Square, Isfahan",
        lat: 32.66,
        lon: 51.68,
        kind: "culture",
        state: "Esfahan",
        tagline: "Safavid turquoise domes, Ali Qapu music room, and Grand Bazaar arcades",
        detail: "Built in 1598 by Shah Abbas I, this vast ceremonial plaza gave rise to the saying ‘Esfahan nesf-e jahan’—Isfahan is half the world."
      },
      {
        name: "Historic City of Yazd & Windcatchers",
        lat: 31.90,
        lon: 54.37,
        kind: "city",
        state: "Yazd",
        tagline: "Adobe desert labyrinth cooled naturally by towering badgir wind-towers",
        detail: "Winding earthen lanes, ancient Zoroastrian fire temples, and subterranean qanat reservoirs show sustainable desert architecture perfected over two millennia."
      },
      {
        name: "Lut Desert (Dasht-e Lut) Kaluts",
        lat: 30.52,
        lon: 58.18,
        kind: "natural",
        state: "Kerman",
        tagline: "Sculpted wind-carved sand-castle yardangs stretching to the horizon",
        detail: "Shaped by fierce seasonal desert winds into towering fluted ridges resembling sunlit fortresses, Dasht-e Lut records some of the highest surface temperatures on Earth."
      },
      {
        name: "Mount Damavand & Golestan Steppe",
        lat: 35.95,
        lon: 52.11,
        kind: "natural",
        state: "Mazandaran",
        tagline: "5,609-meter snow-crowned stratovolcano of Persian mythology",
        detail: "Asia’s highest volcano rises dramatically above Caspian Hyrcanian beech forests and features prominently in Ferdowsi’s national epic Shahnameh."
      }
    ]
  },

  IQ: {
    endonym: "العراق",
    romanizedEndonym: "Al-ʻIrāq",
    languageFamily: "Afroasiatic (Semitic) & Indo-European (Iranian)",
    officialLanguage: "Arabic & Kurdish",
    indigenousLanguage: "Mesopotamian Arabic, Sorani & Kurmanji Kurdish, Neo-Aramaic (Assyrian/Chaldean) & Turkmen",
    greeting: {
      native: "مرحباً! شلونك؟",
      phraseNative: "أهلاً بكم في بلاد الرافدين! لنتعرف على المقام العراقي وتراث العراق.",
      romanized: "Ahlan bikum fī bilād al-Rāfidayn! Li-nata‘arraf ‘alā al-Maqām al-‘Irāqī wa turāth al-‘Irāq.",
      english: "Welcome to the Land of Two Rivers! Let's discover Iraqi Maqam and Iraq's heritage.",
      langTag: "ar-IQ",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "iraqi_oud",
        name: "Iraqi Oud",
        family: "Floating-Bridge Fretless Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Baghdad’s floating-bridge lute celebrated for contemplative, meditative solo improvisations.",
        scholarNote: "Pioneered in twentieth-century Baghdad by master luthiers like Muhammad Fadil and virtuosos Jamil and Munir Bashir, the Iraqi oud uses an unfixed floating bridge and oval soundholes to yield warm, lingering resonance perfect for introspective taqasim."
      },
      {
        id: "iraqi_santur",
        name: "Baghdadi Santur",
        family: "Trapezoidal Hammered Zither (Chordophone)",
        voiceType: "kantele",
        shortDesc: "The sparkling silver-toned voice of Baghdad’s classical Chalghi orchestra.",
        scholarNote: "Struck with slender curved wooden sticks, the Iraqi santur anchors the centuries-old UNESCO-inscribed Iraqi Maqam vocal suite alongside the joza fiddle and dumbuk drum in historic Tigris riverside coffeehouses."
      },
      {
        id: "joza",
        name: "Joza (Iraqi Rebab)",
        family: "Coconut-Shell Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A soulful four-string spike fiddle built from a polished coconut shell and taut fish skin.",
        scholarNote: "Named for the jawz (coconut) forming its acoustic chamber, the joza shadows the classical qari singer’s microtonal vocal leaps across Iraq’s unique urban maqam repertoire."
      }
    ],
    wonder: {
      animal: "Mesopotamian Marshes Smooth-Coated Otter & Euphrates Softshell Turtle",
      dish: "Masgouf Open-Fire Tigris Carp, Dolma Stuffed Vegetables & Kleicha Date Pastries",
      landmark: "Great Ziggurat of Ur, Babylon Ishtar Gate Foundations & Erbil Citadel",
      unesco: "Ahwar of Southern Iraq (Mesopotamian Marshes & Ur), Babylon, Erbil Citadel, Ashur, Hatra & Samarra",
      festival: "Baghdad Spring Book & Poetry Gatherings & Kurdish Newroz in Erbil",
      contribution: "Cuneiform writing (Sumer, 3200 BCE), the wheel, 60-minute hour and 360-degree circle, Code of Hammurabi, and Baghdad’s House of Wisdom",
      explorerFact: "Every time you look at a clock with 60 seconds in a minute and 60 minutes in an hour, you’re using math invented over 4,000 years ago by ancient Sumerian and Babylonian astronomers in Iraq!",
      navigatorSummary: "Cradled by the twin Tigris and Euphrates rivers—Bilad al-Rafidayn, the Land of Two Rivers—Iraq is the cradle of cities, writing, astronomy, and recorded law. From reed-built floating homes in the Southern Marshes to Erbil’s 6,000-year hilltop citadel and Baghdad’s historic Mutanabbi book street, deep memory meets lively artistry.",
      scholarNote: "Mesopotamia’s irrigated alluvial plains birthed humanity’s earliest urban states (Uruk, Ur, Lagash, Babylon, Nineveh) and later Abbasid Baghdad’s Bayt al-Hikma scholarly renaissance. Today’s Iraq weaves Mesopotamian Arabic, Sorani and Kurmanji Kurdish, and ancient Neo-Aramaic liturgical dialects across alluvial wetlands, western steppes, and the snowy Zagros mountains of Kurdistan.",
      flagStory: "Iraq’s horizontal tricolor pairs crimson red (courage), white (generosity and open spirit), and black (Abbasid historical heritage), bearing the green Kufic Arabic phrase ‘Allahu Akbar’ (God is Greatest) across the center band."
    },
    landmarks: [
      {
        name: "Great Ziggurat of Ur",
        lat: 30.96,
        lon: 46.10,
        kind: "heritage",
        state: "Dhi Qar",
        tagline: "4,100-year-old stepped mudbrick temple dedicated to the Sumerian moon god Nanna",
        detail: "Built by King Ur-Nammu around 2100 BCE with baked bricks sealed in bitumen mortar, its monumental triple staircases still tower above the southern Euphrates plains."
      },
      {
        name: "Mesopotamian Marshes (Al-Chibayish)",
        lat: 30.96,
        lon: 47.02,
        kind: "natural",
        state: "Dhi Qar",
        tagline: "Vast emerald reed wetlands with arched mudhif guesthouses",
        detail: "Marsh Arab communities weave cathedral-like guest halls entirely from giant river reeds without nails or wood, poling slender mashoof canoes past pelicans and water buffalo."
      },
      {
        name: "Erbil Citadel",
        lat: 36.19,
        lon: 44.01,
        kind: "city",
        state: "Arbil",
        tagline: "One of Earth’s longest continuously inhabited walled mounds (over 6,000 years)",
        detail: "Rising 32 meters above the plains of Iraqi Kurdistan, Erbil’s oval tell preserves Ottoman courtyard houses atop Assyrian, Median, and Sumerian layers."
      },
      {
        name: "Malwiya Spiral Minaret of Samarra",
        lat: 34.21,
        lon: 43.88,
        kind: "heritage",
        state: "Salah ad-Din",
        tagline: "Ninth-century 52-meter Abbasid helical brick ramp spiraling skyward",
        detail: "Constructed in 851 CE beside the Great Mosque of Samarra along the Tigris, its sweeping external ramp echoes ancient Mesopotamian ziggurat geometry."
      },
      {
        name: "Ancient Babylon & Processional Way",
        lat: 32.54,
        lon: 44.42,
        kind: "culture",
        state: "Babil",
        tagline: "Brick reliefs of mushhushshu dragons along Nebuchadnezzar’s royal avenue",
        detail: "Along the Euphrates south of Baghdad, excavated mudbrick walls, royal palaces, and lion sculptures recall the legendary metropolis of antiquity."
      }
    ]
  },

  IL: {
    endonym: "יִשְׂרָאֵל",
    romanizedEndonym: "Yisra'el",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Hebrew",
    indigenousLanguage: "Modern Hebrew (revived Canaanite Semitic) & Levantine Arabic",
    greeting: {
      native: "שלום!",
      phraseNative: "שלום! בואו נגלה יחד את התרבות, ההיסטוריה והמוזיקה של ישראל.",
      romanized: "Shalom! Bo’u negale yachad et hatarbut, hahistoria vehamuzika shel Yisra’el.",
      english: "Peace/Hello! Let's discover the culture, history, and music of Israel together.",
      langTag: "he-IL",
      languageName: "Hebrew"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "kinnor_oud",
        name: "Kinnor & Levantine Oud",
        family: "Plucked Lyre & Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "From ancient biblical lyres to resonant modern ouds bridging Sephardic, Mizrahi, and Mediterranean melodies.",
        scholarNote: "Contemporary Israeli ensembles pair the ancient reconstructed kinnor lyre motif with Jerusalem’s virtuosic Mizrahi and Mediterranean oud tradition, uniting Andalusia-rooted piyyut liturgical poems with Hijaz and Nikriz modes."
      },
      {
        id: "israeli_darbuka",
        name: "Darbuka",
        family: "Goblet Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A crisp goblet drum energizing Mizrahi wedding suites, Mediterranean folk dances, and coastal gatherings.",
        scholarNote: "Played with crisp finger-snaps (ka) and deep open strokes (dum), the clay and aluminum darbuka bridges Yemeni, Maghrebi, and Levantine percussion lineages heard across Tel Aviv and Jerusalem."
      },
      {
        id: "klezmer_clarinet",
        name: "Klezmer Clarinet",
        family: "Single-Reed Woodwind (Aerophone)",
        voiceType: "duduk",
        shortDesc: "A laughing, weeping reed voice famous for expressive glissandos and festive hora dance melodies.",
        scholarNote: "Celebrated every summer at the Safed Klezmer Festival in the Upper Galilee, the klezmer clarinet bends Freygish (Ahava Rabbah / Hijaz) intervals with soulful vocal krekhts ornaments and joyful syncopation."
      }
    ],
    wonder: {
      animal: "Eurasian Hoopoe & Nubian Ibex",
      dish: "Shakshuka Spiced Tomato-Egg Skillet, Sabich Eggplant Pita & Fresh Tahini Hummus",
      landmark: "Old City of Jerusalem, Masada Cliff Fortress & Makhtesh Ramon Crater",
      unesco: "Masada, White City of Tel Aviv (Bauhaus), Old City of Acre, Bahá'í Holy Places of Haifa & Incense Route",
      festival: "Passover (Pesach), Hanukkah Festival of Lights & Safed Klezmer Festival",
      contribution: "Revival of Hebrew as an everyday spoken tongue, drip-irrigation desert agriculture, solar water heaters, and Dead Sea Scroll conservation",
      explorerFact: "The Dead Sea on Israel’s eastern edge sits more than 430 meters below sea level—the lowest dry land on Earth—and its water is almost ten times saltier than the ocean so you bob like a cork without even trying to swim!",
      navigatorSummary: "Packing astonishing geographic contrast into a slender Mediterranean corridor, Israel moves within a few hours from snow-topped Mount Hermon and terraced Galilee olive groves to coral reefs in Eilat and wind-sculpted Negev craters. Ancient stone alleys, Bauhaus boulevards, and vibrant Mizrahi-Mediterranean markets buzz with culinary and musical fusion.",
      scholarNote: "Modern Hebrew represents history’s most celebrated case of full linguistic revitalization, transforming a classical Semitic liturgical and literary language back into a living mother tongue in the late nineteenth and early twentieth centuries. Straddling the Syrian-African Rift Valley, the landscape hosts unique erosional cirques called makhteshim and lies along a major Palearctic–African bird migration flyway crossed by half a billion birds annually.",
      flagStory: "Inspired by the traditional woven tallit prayer shawl, Israel’s pure white flag bears two horizontal royal-blue stripes framing a central six-pointed Star of David (Magen David)."
    },
    landmarks: [
      {
        name: "Historic Stone Quarters of Jerusalem",
        lat: 31.78,
        lon: 35.23,
        kind: "heritage",
        state: "Jerusalem",
        tagline: "Golden-limestone hills sacred to Judaism, Christianity, and Islam",
        detail: "Built of pale Judean limestone that glows honey-gold at sunset, Jerusalem’s walled quarters and museums preserve three millennia of inscriptions, including the Dead Sea Scrolls."
      },
      {
        name: "Masada & Dead Sea Rift",
        lat: 31.32,
        lon: 35.35,
        kind: "heritage",
        state: "HaDarom",
        tagline: "Sheer desert plateau fortress towering above Earth’s lowest shoreline",
        detail: "Rising 400 meters over the mineral-rich Dead Sea, King Herod’s cliff-hanging terraced palaces look across dramatic Judean Desert canyons."
      },
      {
        name: "Makhtesh Ramon Erosional Cirque",
        lat: 30.60,
        lon: 34.81,
        kind: "natural",
        state: "HaDarom",
        tagline: "40-kilometer wind-carved geological crater in the Negev highlands",
        detail: "Not formed by a meteor or volcano, this giant erosional valley exposes 220 million years of multicolored Triassic sandstone, volcanic prisms, and Nubian ibex trails."
      },
      {
        name: "White City of Tel Aviv & Ancient Jaffa",
        lat: 32.07,
        lon: 34.77,
        kind: "city",
        state: "Tel Aviv",
        tagline: "4,000 sunlit Bauhaus modernist buildings beside a 4,000-year Mediterranean port",
        detail: "Curved white balconies designed for sea breezes stretch north from Jaffa’s sandstone alleyways and harbor into a lively coastal cultural capital."
      },
      {
        name: "Hula Valley & Mount Carmel Flyway",
        lat: 33.10,
        lon: 35.60,
        kind: "wildlife",
        state: "HaZafon",
        tagline: "Rift-valley wetland crossroads for tens of thousands of migrating Eurasian cranes",
        detail: "Between the Golan and Upper Galilee hills, restored papyrus marshes provide a vital refueling oasis along one of Earth’s busiest intercontinental bird highways."
      }
    ]
  },

  JP: {
    endonym: "日本",
    romanizedEndonym: "Nihon",
    languageFamily: "Japonic",
    officialLanguage: "Japanese",
    indigenousLanguage: "Japanese (with Ryukyuan & Ainu heritage languages)",
    greeting: {
      native: "こんにちは！",
      phraseNative: "こんにちは！日本の文化と伝統音楽を探検しよう。",
      romanized: "Konnichiwa! Nihon no bunka to dentō ongaku o tanken shiyō.",
      english: "Hello! Let's explore Japan's culture and traditional music.",
      langTag: "ja-JP",
      languageName: "Japanese"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "yo_pentatonic",
    musicTrackId: "koto_japan",
    instruments: [
      {
        id: "koto",
        name: "Koto",
        family: "13-String Plucked Zither (Chordophone)",
        voiceType: "koto",
        shortDesc: "Japan’s iconic 13-string paulownia floor zither plucked with ivory picks for crisp, bell-like clarity.",
        scholarNote: "Adapted from Tang-dynasty court zithers into Heian gagaku and refined during the Edo period by blind virtuoso Yatsuhashi Kengyō (composer of Rokudan no Shirabe), the 1.8-meter koto uses movable ji bridges so left-hand presses create expressive microtonal pitch glides."
      },
      {
        id: "shakuhachi",
        name: "Shakuhachi",
        family: "End-Blown Root-End Bamboo Flute (Aerophone)",
        voiceType: "shakuhachi",
        shortDesc: "A breathy root-end madake bamboo flute prized for meditative wind-like timbres and dramatic pitch bends.",
        scholarNote: "Historically practiced as suizen (‘blowing Zen’) by komusō monks of the Fuke sect, the five-hole shakuhachi sculpts subtle timbral noise (muraiki) and deep chin-angled pitch dips (meri/kari) embodying the aesthetic of ma (expressive silence)."
      },
      {
        id: "taiko",
        name: "Wadaiko (Taiko)",
        family: "Carved Hardwood Barrel Drums (Membranophone)",
        voiceType: "taiko",
        shortDesc: "Thunderous zelkova-wood shrine drums whose resonant pulse energizes seasonal matsuri festivals.",
        scholarNote: "From towering hollowed keyaki-tree ōdaiko drums to tight rope-tuned shime-daiko driving Noh and Kabuki theater, Japanese taiko ensembles unite martial choreography with electrifying rhythmic interplay (kumi-daiko)."
      }
    ],
    wonder: {
      animal: "Japanese Macaque (Snow Monkey) & Red-Crowned Crane (Tancho)",
      dish: "Edomae Sushi, Kyoto Kaiseki, Regional Ramen & Whisked Uji Matcha",
      landmark: "Mount Fuji, Fushimi Inari Shrine & Himeji White Heron Castle",
      unesco: "Mount Fuji, Historic Monuments of Ancient Kyoto, Himeji-jo, Itsukushima Shrine & Yakushima Cedar Forest",
      festival: "Hanami Cherry Blossom Viewing, Gion Matsuri & Aomori Nebuta Lantern Parade",
      contribution: "Ukiyo-e woodblock prints, origami paper folding, Shinkansen bullet trains, nail-free joinery (kigumi), anime & robotics",
      explorerFact: "Japan stretches across more than 14,000 islands—and in Nagano’s snowy mountains, wild Japanese macaque monkeys climb straight into steaming volcanic hot springs to stay cozy in winter!",
      navigatorSummary: "Arcing along the Pacific Ring of Fire from subarctic Hokkaido sea ice to subtropical coral islands in Okinawa, Japan blends ancient cedar shrines and serene rock gardens with precision engineering and seasonal artistry. Whether watching spring sakura drift across Kyoto canals or riding a silent bullet train past snow-capped Mount Fuji, every detail honors craft.",
      scholarNote: "The Japonic family comprises mainland Japanese and the distinct Ryukyuan languages of Okinawa, while Hokkaido’s indigenous Ainu language remains a unique language isolate with rich oral yukar epics. Japanese classical aesthetics center on ma (charged negative space) and wabi-sabi (transience and natural imperfection), audible in pentatonic yo and in scales and visible from Kamakura timber temples to modernist design.",
      flagStory: "Called Nisshōki (Sun-Mark Flag) or Hinomaru (Circle of the Sun), Japan’s crisp crimson solar disc on a pure white field celebrates the country’s name Nihon—‘Origin of the Sun.’"
    },
    landmarks: [
      {
        name: "Mount Fuji & Fuji Five Lakes",
        lat: 35.33,
        lon: 138.73,
        kind: "natural",
        state: "Shizuoka",
        tagline: "Sacred 3,776-meter symmetrical volcanic cone celebrated in art",
        detail: "Immortalized by Hokusai’s Thirty-Six Views woodblock prints, Japan’s highest stratovolcano rises cleanly above volcanic lakes and ancient cedar shrines."
      },
      {
        name: "Fushimi Inari & Ancient Kyoto",
        lat: 34.97,
        lon: 135.77,
        kind: "heritage",
        state: "Kyoto",
        tagline: "Thousands of vermilion torii gates winding through forested hills",
        detail: "Imperial capital for over a millennium, Kyoto preserves 17 UNESCO temples, Zen gravel gardens, wooden machiya townhouses, and tea houses."
      },
      {
        name: "Tokyo Imperial Palace & Shibuya",
        lat: 35.68,
        lon: 139.69,
        kind: "city",
        state: "Tokyo",
        tagline: "Neon creative metropolis encircling stone Edo castle moats",
        detail: "Where quiet Meiji Shrine forest groves meet futuristic rail corridors, artisan sushi counters, and world-leading architecture."
      },
      {
        name: "Itsukushima Shrine, Miyajima",
        lat: 34.30,
        lon: 132.32,
        kind: "heritage",
        state: "Hiroshima",
        tagline: "Tidal vermilion floating torii gate rising from the Seto Inland Sea",
        detail: "Built on stilts above an intertidal bay in 1168 CE so commoners arriving by boat wouldn’t disturb the sacred island, its camphor-wood gate glows at high tide."
      },
      {
        name: "Shiretoko Peninsula Wilderness",
        lat: 44.09,
        lon: 145.19,
        kind: "wildlife",
        state: "Hokkaido",
        tagline: "Drift-ice coast of brown bears, Blakiston’s fish owls, and Steller’s sea eagles",
        detail: "The lowest latitude in the Northern Hemisphere to receive seasonal sea ice, Shiretoko’s nutrient-rich waters sustain salmon rivers and rare subarctic wildlife."
      }
    ]
  },

  JO: {
    endonym: "الأردن",
    romanizedEndonym: "Al-Urdunn",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Jordanian Levantine & Bedouin Arabic (with Circassian & Chechen heritage)",
    greeting: {
      native: "أهلاً وسهلاً!",
      phraseNative: "أهلاً وسهلاً! تعالوا نستكشف البتراء وصحراء وادي رم وموسيقى الأردن.",
      romanized: "Ahlan wa sahlan! Ta‘ālū nastakshif al-Batrā’ wa ṣaḥrā’ Wādī Ramm wa mūsīqā al-Urdunn.",
      english: "Welcome! Come explore Petra, Wadi Rum desert, and Jordan's music.",
      langTag: "ar-JO",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "bedouin_rababa",
        name: "Bedouin Rababa",
        family: "Single-String Bowed Box Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "Jordan’s iconic single-horsehair-string desert fiddle voiced around desert campfires.",
        scholarNote: "Crafted from a slim wooden trapezoid stretched with goatskin and bowed with a curved horsehair stick, the Jordanian rababa accompanies Bedouin shruqi heroic poetry and Samer call-and-response evening gatherings across Wadi Rum and the Badia."
      },
      {
        id: "jordanian_oud",
        name: "Levantine Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A lyrical cedar-topped lute heard in Amman’s lively downtown cafés and conservatory concert halls.",
        scholarNote: "Bridging Damascus and Cairo melodic traditions with Jordanian folk rhythms like dahiyya and dabke, the Amman oud school shapes intimate Maqam Bayati and Saba improvisations."
      },
      {
        id: "shababa_ney",
        name: "Shababa (Shepherd Ney)",
        family: "End-Blown Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A six-hole pastoral reed flute echoing through Jordan’s basalt highlands and wadi canyons.",
        scholarNote: "Played obliquely across the rim by highland shepherds from Ajloun to Dana, the shababa glides smoothly over pentachordal desert melodies and celebratory wedding processions."
      }
    ],
    wonder: {
      animal: "Arabian Oryx & Sinai Rosefinch",
      dish: "Mansaf (Slow-Cooked Lamb in Fermented Jameed Yogurt over Saffron Rice) & Kunafa",
      landmark: "Rose-Red City of Petra & Wadi Rum Sandstone Pillars",
      unesco: "Petra, Wadi Rum Protected Area, Quseir Amra, Um er-Rasas, As-Salt & Umm al-Jimal",
      festival: "Jerash Festival of Culture and Arts & Wadi Rum Stargazing Season",
      contribution: "Nabataean flash-flood desert water harvesting, Petra’s monumental rock-cut urbanism, and living Bedouin oral poetry and hospitality",
      explorerFact: "The ancient Nabataeans carved the entire rose-pink city of Petra straight into solid sandstone cliffs—and built hidden ceramic water pipes and rock dams that turned a dry canyon into an oasis with fountains and gardens!",
      navigatorSummary: "From the Roman colonnades of Jerash and the olive-draped hills of Ajloun to the rose-red cliffs of Petra and Mars-like monoliths of Wadi Rum, Jordan radiates timeless desert warmth. Generous cups of cardamom-spiced Arabic coffee (qahwa) and communal platters of mansaf greet travelers at every horizon.",
      scholarNote: "Positioned along the eastern margin of the Jordan Rift Valley—where elevation plunges from 1,854 m Jabal Umm ad Dami down to the Dead Sea at −430 m—Jordan bridges Levantine terraced agriculture with arid Badia pastoralism. Nabataean Aramaic inscriptions at Petra evolved directly into the precursor script of modern Arabic calligraphy.",
      flagStory: "Jordan’s horizontal Pan-Arab stripes of black (Abbasid), white (Umayyad), and green (Fatimid) meet a crimson hoist triangle honoring the Great Arab Revolt, centered on a white seven-pointed star representing the seven verses of the Quran’s opening Surah al-Fatiha."
    },
    landmarks: [
      {
        name: "Petra Archaeological City",
        lat: 30.33,
        lon: 35.44,
        kind: "heritage",
        state: "Ma`an",
        tagline: "Rose-sandstone Nabataean capital entered through the narrow Siq canyon",
        detail: "At the end of a winding 1.2 km slot gorge, the 40-meter carved facade of Al-Khazneh (The Treasury) opens onto royal tombs, an amphitheater, and desert water channels."
      },
      {
        name: "Wadi Rum Protected Area",
        lat: 29.57,
        lon: 35.42,
        kind: "natural",
        state: "Aqaba",
        tagline: "Valley of the Moon: crimson sand dunes and 1,700-meter granite towers",
        detail: "Over 25,000 ancient Thamudic petroglyphs and inscriptions decorate towering natural rock arches sculpted across southern Jordan’s desert."
      },
      {
        name: "Jerash (Ancient Gerasa)",
        lat: 32.28,
        lon: 35.89,
        kind: "heritage",
        state: "Jarash",
        tagline: "Oval Roman plaza and colonnaded Decapolis street preserved in golden limestone",
        detail: "One of the finest surviving Roman provincial cities outside Italy, Jerash comes alive each summer with traditional music and poetry in its stone South Theater."
      },
      {
        name: "Amman Citadel & Roman Theater",
        lat: 31.95,
        lon: 35.93,
        kind: "city",
        state: "Amman",
        tagline: "Seven-hill white-stone capital crowned by Umayyad and Ammonite ruins",
        detail: "Known in antiquity as Rabbath-Ammon and Philadelphia, modern Amman cascades down limestone hills packed with spice souqs, art galleries, and rooftop cafés."
      },
      {
        name: "Dana Biosphere Reserve",
        lat: 30.68,
        lon: 35.61,
        kind: "wildlife",
        state: "Tafilah",
        tagline: "Four intersecting biogeographic zones descending from juniper ridges to desert dunes",
        detail: "Jordan’s largest nature reserve spans 1,600 meters of vertical relief, protecting Nubian ibex, Blanford’s foxes, and over 800 wild plant species."
      }
    ]
  },

  KZ: {
    endonym: "Қазақстан",
    romanizedEndonym: "Qazaqstan",
    languageFamily: "Turkic",
    officialLanguage: "Kazakh (with Russian in official use)",
    indigenousLanguage: "Kazakh (Kipchak Turkic)",
    greeting: {
      native: "Сәлеметсіз бе!",
      phraseNative: "Сәлеметсіз бе! Қазақстанның кең даласы мен күй өнерін бірге таниық.",
      romanized: "Sälemetsiz be! Qazaqstannıñ keñ dalası men küy önerin birge tanıyıq.",
      english: "Greetings! Let's explore Kazakhstan's vast steppe and dombra music together.",
      langTag: "kk-KZ",
      languageName: "Kazakh"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "komuz_central_asia",
    instruments: [
      {
        id: "dombra",
        name: "Dombra",
        family: "Two-String Long-Necked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Kazakhstan’s iconic pear-shaped steppe lute that turns galloping horse rhythms into wordless stories.",
        scholarNote: "UNESCO-inscribed for the art of dombra kui—programmatic solo pieces composed by nineteenth-century legends Kurmangazy Sagyrbayuly and Dina Nurpeisova—the Kazakh dombra splits into western driving strummed tokpe and eastern delicate plucked shertpe traditions."
      },
      {
        id: "kobyz",
        name: "Qyl-Kobyz",
        family: "Two-String Horsehair Bowed Fiddle (Chordophone)",
        voiceType: "morin_khuur",
        shortDesc: "An ancient hollowed-juniper fiddle played with unpressed fingernails for eerie, wind-swept overtones.",
        scholarNote: "Attributed in steppe legend to ninth-century sage Korkyt Ata, the Kazakh kobyz uses two thick bundles of unspun horsehair and a half-open spruce body to evoke wolf howls, swan flights, and ancestral voices."
      }
    ],
    wonder: {
      animal: "Saiga Antelope, Snow Leopard & Golden Eagle",
      dish: "Beshbarmak (Tender Boiled Lamb & Flat Noodles), Baursak Fried Dough & Kumis Fermented Mare's Milk",
      landmark: "Charyn Canyon, Singing Dunes of Altyn-Emel & Mausoleum of Khoja Ahmed Yasawi",
      unesco: "Mausoleum of Khoja Ahmed Yasawi, Petroglyphs of Tamgaly, Saryarka Steppe Lakes & Western Tien Shan",
      festival: "Nauryz Meyramy (Spring Equinox) & Berkutchi Golden Eagle Hunting Gatherings",
      contribution: "Earliest known domestication of the horse (Botai culture, 3500 BCE), ancestral wild Malus sieversii apple forests, and Baikonur Cosmodrome space launches",
      explorerFact: "Every crisp apple you’ve ever eaten has its wild ancestors in the mountain forests around Almaty, Kazakhstan—whose name literally means ‘Father of Apples’—and the world’s very first horses were domesticated on Kazakhstan’s steppe 5,500 years ago!",
      navigatorSummary: "The ninth-largest country on Earth and the largest landlocked nation, Kazakhstan sweeps from turquoise Tien Shan alpine lakes and red-rock canyons to endless emerald steppe and futuristic Astana spires. Felt yurts (kiyiz uy), soaring golden-eagle falconers, and rhythmic dombra recitals celebrate proud nomadic heritage.",
      scholarNote: "Spanning nearly 3,000 kilometers from the lower Volga delta to the Altai Mountains, Kazakhstan’s Eurasia-spanning Kipchak steppe fostered pastoral mobility, Silk Road caravan oases such as Turkistan and Otrar, and the oral poetic duel tradition of aitys. Its wild Malus sieversii mountain groves preserve the irreplaceable genetic reservoir of domestic apple varieties worldwide.",
      flagStory: "Kazakhstan’s serene sky-blue banner honors Tengri’s endless steppe sky and unity; a golden 32-ray sun soars above a golden steppe eagle symbolizing freedom, bordered along the hoist by a vertical golden Koshkar-Muiz (ram’s horn) Kazakh woven ornament."
    },
    landmarks: [
      {
        name: "Charyn Canyon & Valley of Castles",
        lat: 43.35,
        lon: 79.08,
        kind: "natural",
        state: "Almaty",
        tagline: "12-million-year-old red sandstone gorge carved by the glacial Charyn River",
        detail: "Towering 300-meter sedimentary pillars shelter a rare relict grove of Sogdian ash trees that survived the last Ice Age along the canyon floor."
      },
      {
        name: "Mausoleum of Khoja Ahmed Yasawi",
        lat: 43.30,
        lon: 68.27,
        kind: "heritage",
        state: "South Kazakhstan",
        tagline: "Fourteenth-century turquoise-tiled Timurid masterpiece in Turkistan",
        detail: "Commissioned by Timur in 1389 over the tomb of revered Turkic Sufi poet Ahmed Yasawi, its giant ribbed brick dome pioneered architectural geometry later seen in Samarkand."
      },
      {
        name: "Big Almaty Lake & Ile-Alatau Peaks",
        lat: 43.05,
        lon: 76.98,
        kind: "natural",
        state: "Almaty",
        tagline: "Glacier-fed turquoise alpine reservoir nestled in the northern Tien Shan",
        detail: "Surrounded by wild apple foothills and 4,000-meter snow spires above Almaty, its mineral waters shift from jade green to bright sky blue with the seasons."
      },
      {
        name: "Astana Bayterek & Khan Shatyr",
        lat: 51.13,
        lon: 71.43,
        kind: "city",
        state: "Aqmola",
        tagline: "Visionary steppe capital inspired by the mythical Samruk bird’s golden egg",
        detail: "Rising boldly from the Ishim River plains, Astana merges translucent tent-like eco-architecture with classical Kazakh mythological symbolism."
      },
      {
        name: "Korgalzhyn & Saryarka Steppe Lakes",
        lat: 50.45,
        lon: 69.18,
        kind: "wildlife",
        state: "Aqmola",
        tagline: "World’s northernmost nesting colony of greater pink flamingos",
        detail: "Vast freshwater and saltwater lakes across central Kazakhstan welcome millions of migratory shorebirds alongside rebounding herds of endangered saiga antelopes."
      }
    ]
  },

  KW: {
    endonym: "الكويت",
    romanizedEndonym: "Al-Kuwayt",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Kuwaiti Gulf Arabic",
    greeting: {
      native: "هلا والله! شلونك؟",
      phraseNative: "هلا والله! تعالوا نكتشف تراث البحر وفن الصوت في الكويت.",
      romanized: "Hala wallah! Ta‘ālū naktashif turāth al-baḥr wa fann al-Ṣawt fī al-Kuwayt.",
      english: "Warm welcome! Let's discover Kuwait's maritime heritage and Sawt music.",
      langTag: "ar-KW",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "kuwaiti_oud",
        name: "Kuwaiti Sawt Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "The melodic heart of Kuwait’s famed urban Sawt salons and diwaniya music nights.",
        scholarNote: "Codified in early twentieth-century Kuwait by master Abdulla Al-Faraj and Abdullatif Al-Kuwaiti, the Kuwaiti Sawt tradition pairs expressive oud melodies in Maqam Bayati and Rast with syncopated hand-clapping (sharbakah) and poetic Yemeni-Gulf lyrics."
      },
      {
        id: "kuwaiti_mirwas",
        name: "Mirwas",
        family: "Mini Double-Headed Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A nimble palm-held cylinder drum firing crisp rhythmic fills beside Kuwaiti sea-voyaging songs.",
        scholarNote: "Driven by virtuoso finger-rolls called tashriq, paired mirwas drummers propel Kuwaiti Samri desert dances, Sawt al-Shami cycles, and Bahri wooden-dhow departure chants."
      },
      {
        id: "kuwaiti_qanun",
        name: "Qanun",
        family: "Plucked Trapezoidal Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "A bright, sparkling zither adding shimmering modal harmonies to modern Kuwaiti ensembles.",
        scholarNote: "Embraced by Kuwait’s pioneering broadcast orchestras and conservatory studios since the mid-twentieth century, the qanun bridges classical Arabian maqamat with Gulf rhythmic idioms."
      }
    ],
    wonder: {
      animal: "Arabian Red Fox & Greater Flamingo (Jahra Pools)",
      dish: "Machboos Laham Spiced Lamb Rice, Mutabbaq Zubaidi Pomfret & Gers Ogaily Saffron Cake",
      landmark: "Kuwait Towers, Failaka Bronze Age Ruins & Souq Al-Mubarakiya",
      unesco: "Al-Sadu Traditional Bedouin Geometric Weaving (Intangible Cultural Heritage) & Failaka Island Dilmun-Hellenistic Heritage",
      festival: "Hala February Cultural Festival & Al-Qareen Heritage Arts Season",
      contribution: "Master wooden bum-dhow shipbuilding across the Indian Ocean, Al-Sadu flat-woven desert textiles, and the diwaniya civic salon tradition",
      explorerFact: "Before modern engines, Kuwaiti shipbuilders handcrafted giant teakwood sailing ships called bums without blueprints—sailing all the way to India and East Africa by reading monsoon winds and stars!",
      navigatorSummary: "Curving around a deep natural bay at the head of the Persian Gulf, Kuwait grew from a famed harbor of pearl divers, master shipwrights, and desert caravan traders into a cosmopolitan cultural crossroads. Evening hospitality thrives inside traditional diwaniya salons, spice-scented Al-Mubarakiya alleys, and shimmering waterfront gardens.",
      scholarNote: "Failaka Island off Kuwait’s coast preserves both Bronze Age Dilmun temples and a Hellenistic fortress built by Alexander the Great’s successors (ancient Ikaros), documenting four millennia of maritime connectivity. Kuwait’s UNESCO-recognized Al-Sadu weaving encodes tribal identity and desert botany into crisp geometric camel-wool bands.",
      flagStory: "Kuwait’s flag combines horizontal green (fertile land), white (noble deeds), and red (valiant defense) bands meeting a black hoist trapezoid symbolizing strength in battle—inspired by a fourteenth-century Arabic poem by Safi al-Din al-Hilli."
    },
    landmarks: [
      {
        name: "Kuwait Towers & Corniche",
        lat: 29.37,
        lon: 47.99,
        kind: "city",
        state: "Al Asimah",
        tagline: "Blue-enameled steel-disc water towers glistening over Kuwait Bay",
        detail: "Designed by Malene Bjørn in 1979 with 41,000 glazed discs recalling traditional kohl flasks and tiled mosque domes, the towers store freshwater while offering panoramic bay views."
      },
      {
        name: "Failaka Island Archaeological Park",
        lat: 29.44,
        lon: 48.33,
        kind: "heritage",
        state: "Al Asimah",
        tagline: "4,000-year island crossroads of Dilmun seals and Greek stone temples",
        detail: "Excavations reveal Dilmun trading halls from 2000 BCE alongside an Ionic temple to Artemis erected when Alexander’s fleet named the island Ikaros."
      },
      {
        name: "Souq Al-Mubarakiya & Al-Sadu House",
        lat: 29.37,
        lon: 47.97,
        kind: "culture",
        state: "Al Asimah",
        tagline: "200-year shaded bazaar beside Kuwait’s living Bedouin weaving museum",
        detail: "Beneath timber-beamed arcades scented with saffron and oud incense, artisans preserve Kuwait’s courtyard architecture and geometric Al-Sadu textiles."
      },
      {
        name: "Al-Jahra Red Palace (Al-Qasr Al-Ahmar)",
        lat: 29.34,
        lon: 47.66,
        kind: "heritage",
        state: "Al Jahrah",
        tagline: "Sun-baked red-clay desert fortress guarding western caravan routes",
        detail: "Constructed in 1896 by Sheikh Mubarak Al-Sabah around oasis date wells, its crenellated mudbrick walls remain a touchstone of Kuwaiti history."
      },
      {
        name: "Mubarak Al-Kabeer & Jahra Coastal Wetlands",
        lat: 29.78,
        lon: 48.18,
        kind: "wildlife",
        state: "Al Jahrah",
        tagline: "Tidal mudflats of Bubiyan Island hosting migrating crab plovers and flamingos",
        detail: "Protected northern intertidal creeks shelter rich marine nurseries and hundreds of thousands of waterbirds along the West Asian–East African flyway."
      }
    ]
  },

  KG: {
    endonym: "Кыргызстан",
    romanizedEndonym: "Kyrgyzstan",
    languageFamily: "Turkic",
    officialLanguage: "Kyrgyz (with Russian in official use)",
    indigenousLanguage: "Kyrgyz (Kipchak Turkic)",
    greeting: {
      native: "Саламатсызбы!",
      phraseNative: "Саламатсызбы! Кыргызстандын Ала-Тоо тоолорун жана комуз күүлөрүн таанып-билели.",
      romanized: "Salamatsyzby! Kyrgyzstandyn Ala-Too toolorun jana komuz küülörün taanyp-bileli.",
      english: "Peace and health to you! Let's explore Kyrgyzstan's Ala-Too peaks and komuz music.",
      langTag: "ky-KG",
      languageName: "Kyrgyz"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "komuz_central_asia",
    instruments: [
      {
        id: "komuz",
        name: "Komuz",
        family: "Three-String Fretless Apricot-Wood Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Kyrgyzstan’s nimble three-string lute famed for acrobatic hand flourishes and sparkling mountain melodies.",
        scholarNote: "Carved seamlessly from a single apricot or juniper log with three fretless strings tuned to variable open intervals (such as D–A–D or E–A–E), the Kyrgyz komuz stars in virtuosic ‘hand-play’ (kol oynotuu) pieces like Mash Botoy where players toss and spin the neck in rhythm."
      },
      {
        id: "kyl_kyyak",
        name: "Kyl Kyyak",
        family: "Two-String Horsehair Bowed Fiddle (Chordophone)",
        voiceType: "morin_khuur",
        shortDesc: "A resonant apricot-wood upright fiddle whose horsehair bow sighs like wind through alpine passes.",
        scholarNote: "Half-covered in camel hide and played without touching the fingerboard by pressing horsehair strings from the side, the kyl kyyak evokes grazing herds, rushing Tien Shan streams, and ancient pastoral laments."
      }
    ],
    wonder: {
      animal: "Snow Leopard & Marco Polo Sheep",
      dish: "Beshbarmak, Hand-Pulled Lagman Noodles, Boorsok & Mountain Wildflower Honey",
      landmark: "Issyk-Kul Alpine Lake, Song-Kul Jailoo & Tash Rabat Caravanserai",
      unesco: "Sulaiman-Too Sacred Mountain, Silk Roads (Chuy Valley), Western Tien-Shan & Epic of Manas (Intangible Heritage)",
      festival: "World Nomad Games & Nooruz Spring Celebration",
      contribution: "The half-million-line oral Epic of Manas, hand-stitched shyrdak felt carpets, and nomadic boz üy yurt engineering",
      explorerFact: "Kyrgyzstan’s oral Epic of Manas is over 500,000 lines long—more than twenty times longer than Homer’s Odyssey—and master storytellers called manaschy chant whole chapters from memory without looking at a single page!",
      navigatorSummary: "With over 90% of its territory rising into the snow-draped Celestial Mountains (Tien Shan), Kyrgyzstan is an alpine paradise of summer jailoo yurt pastures, mirror-bright glacial lakes, and Silk Road stone caravanserais. Warm felt shyrdak rugs, eagle hunters, and rapid komuz melodies echo beneath 7,000-meter summits.",
      scholarNote: "Perched across the Pamir-Alay and Tien Shan mountain knot reaching 7,439 m at Jengish Chokusu, Kyrgyzstan preserves some of Central Asia’s most vibrant high-altitude pastoralism alongside the world’s largest natural wild walnut forests at Arslanbob. Its UNESCO-listed nomadic arts—shyrdaqs, ak-kalpak white felt hats, and improvised akyn poetic singing—maintain unbroken links to ancient Turkic steppe heritage.",
      flagStory: "Kyrgyzstan’s deep crimson field honors courage and the legendary hero Manas, centered on a golden 40-ray sun symbolizing the forty unified Kyrgyz tribes; inside the sun rests the tunduk—the curved wooden crown skylight of a traditional yurt symbolizing home and cosmos."
    },
    landmarks: [
      {
        name: "Lake Issyk-Kul & Karakol Gorge",
        lat: 42.45,
        lon: 77.26,
        kind: "natural",
        state: "Ysyk-Köl",
        tagline: "World’s second-largest alpine lake—so deep and mildly saline it never freezes",
        detail: "Cradled at 1,607 meters between two snow-capped Tien Shan ridges, Issyk-Kul (‘Warm Lake’) shines sapphire beneath glaciers even in midwinter."
      },
      {
        name: "Song-Kul High Summer Pasture (Jailoo)",
        lat: 41.84,
        lon: 75.13,
        kind: "culture",
        state: "Naryn",
        tagline: "3,016-meter meadow lake ringed by seasonal white felt yurts and horse herds",
        detail: "Each June, herding families ride up from valley towns to graze horses and sheep across wildflower-blanketed plains under dazzling Milky Way skies."
      },
      {
        name: "Tash Rabat Stone Caravanserai",
        lat: 40.82,
        lon: 75.29,
        kind: "heritage",
        state: "Naryn",
        tagline: "Fifteenth-century vaulted stone Silk Road inn tucked in an isolated canyon",
        detail: "Built of stacked grey shale at 3,200 meters near the Torugart Pass, its thirty-one domed stone chambers sheltered merchants and camels from mountain blizzards."
      },
      {
        name: "Sulaiman-Too Sacred Mountain, Osh",
        lat: 40.53,
        lon: 72.78,
        kind: "heritage",
        state: "Osh",
        tagline: "Five-peaked limestone ridge overlooking 3,000-year-old Fergana Valley bazaars",
        detail: "Dotted with Bronze Age petroglyphs and hilltop pavilions, Sulaiman-Too guided Silk Road caravans arriving into Osh’s vibrant river valley."
      },
      {
        name: "Sary-Chelek Biosphere Reserve",
        lat: 41.88,
        lon: 71.97,
        kind: "wildlife",
        state: "Jalal-Abad",
        tagline: "Ancient wild walnut-fruit valleys and snow-leopard alpine crags",
        detail: "Steep spruce slopes and emerald landslide lakes protect wild pistachio, apple, and walnut groves alongside ibex, lynx, and elusive snow leopards."
      }
    ]
  },

  LA: {
    endonym: "ປະເທດລາວ",
    romanizedEndonym: "Pathet Lao",
    languageFamily: "Kra-Dai",
    officialLanguage: "Lao",
    indigenousLanguage: "Lao, Khmu (Austroasiatic), Hmong & over 80 ethnic highland languages",
    greeting: {
      native: "ສະບາຍດີ!",
      phraseNative: "ສະບາຍດີ! ມາຮ່ວມຄົ້ນພົບສຽງແຄນ ແລະ ວັດທະນະທຳອັນງົດງາມຂອງລາວ.",
      romanized: "Sabaidee! Ma huam khonphop siang khaen lae watthanatham an ngotngam khong Lao.",
      english: "May you be well! Come discover the sound of the khaen and the serene culture of Laos.",
      langTag: "lo-LA",
      languageName: "Lao"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "slendro",
    musicTrackId: "khaen_southeast_asia",
    instruments: [
      {
        id: "lao_khaen",
        name: "Khaen",
        family: "Free-Reed Bamboo Mouth Organ (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Laos’s iconic twin-row bamboo mouth organ breathing warm polyphonic chords and lilting dance lines.",
        scholarNote: "Inscribed by UNESCO as Lao Intangible Cultural Heritage, the sixteen-pipe khaen fits tiny silver-copper free reeds inside a beeswax-sealed hardwood windchest so both inhaling and exhaling weave simultaneous modal drones and shimmering lam melodies."
      },
      {
        id: "lao_ranat_ek",
        name: "Lanat Ek (Ranat Ek)",
        family: "Suspended Hardwood Xylophone (Idiophone)",
        voiceType: "marimba",
        shortDesc: "A graceful boat-shaped rosewood xylophone leading royal Luang Prabang sep nyai temple ensembles.",
        scholarNote: "Played with paired padded mallets across 21 tuned hardwood bars, the Lao lanat ek sparkles in classical court suites, Ramayana (Phra Lak Phra Ram) dance dramas, and Pi Mai temple processions."
      },
      {
        id: "lao_phin",
        name: "Phin",
        family: "Long-Necked Plucked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A lively three-string Mekong valley lute strumming crisp pentatonic rhythms alongside the khaen.",
        scholarNote: "Carved from pale jackfruit wood with a decorative naga-serpent headstock, the phin drives festive Mekong River lam storytelling dances across central and southern Laos."
      }
    ],
    wonder: {
      animal: "Asian Elephant (Land of a Million Elephants) & Saola",
      dish: "Larb Herbed Minced Salad, Sticky Rice (Khao Niew) in Bamboo Baskets & Mok Pa Steamed Fish",
      landmark: "Luang Prabang Golden Monasteries, Plain of Jars & Kuang Si Turquoise Falls",
      unesco: "Town of Luang Prabang, Vat Phou Temple Complex & Megalithic Jar Sites in Xiengkhuang",
      festival: "Pi Mai Lao (April Water New Year) & Boun That Luang Golden Stupa Festival",
      contribution: "Free-reed khaen acoustic heritage (ancestor of Western harmonicas & accordions), hand-dyed Lao silk pha sinh weaving, and Mekong River boatcraft",
      explorerFact: "Historically known as Lan Xang—‘The Land of a Million Elephants’—Laos is also home to the mysterious Plain of Jars, where thousands of giant 2,000-year-old carved stone vessels sit scattered across grassy mountain hills!",
      navigatorSummary: "Flowing lazily down the Mekong River through misty limestone karsts and forested highlands, Laos radiates unhurried serenity. At dawn in Luang Prabang, saffron-robed monks receive offerings of warm sticky rice beneath gilded temple eaves while handlooms weave luminous silk motifs inspired by mythical river nagas.",
      scholarNote: "Laos’s mountainous Annamite Cordillera and Mekong lowlands sustain remarkable linguistic diversity spanning Kra-Dai (Lao, Tai Dam), Austroasiatic (Khmu, Katu), Hmong-Mien, and Tibeto-Burman communities. The acoustic design of the Southeast Asian free-reed khaen inspired eighteenth-century European instrument makers in creating the accordion, harmonium, and harmonica.",
      flagStory: "Laos’s horizontal stripes of crimson red (sacrifice for liberty) and deep navy blue (the prosperity of the Mekong River) center a large luminous white disc representing national unity and the full moon shining calmly over the Mekong."
    },
    landmarks: [
      {
        name: "Historic Town of Luang Prabang",
        lat: 19.89,
        lon: 102.14,
        kind: "heritage",
        state: "Louangphrabang",
        tagline: "Peninsula of 33 gilded temples where the Nam Khan joins the Mekong",
        detail: "Sweep-roofed sixteenth-century Wat Xieng Thong shimmers with glass-mosaic Tree of Life murals beside tranquil monastic courtyards and riverside night markets."
      },
      {
        name: "Kuang Si Turquoise Cascades",
        lat: 19.75,
        lon: 101.99,
        kind: "natural",
        state: "Louangphrabang",
        tagline: "Multi-tiered travertine forest pools glowing electric milky-blue",
        detail: "Limestone-rich mountain springs plunge 60 meters through dense jungle terraces into natural swimming basins and a nearby rescued Asiatic sun-bear sanctuary."
      },
      {
        name: "Plain of Jars, Xiengkhouang",
        lat: 19.43,
        lon: 103.15,
        kind: "heritage",
        state: "Xiangkhoang",
        tagline: "Over 2,100 Iron Age monolithic sandstone jars weighing up to 14 tons",
        detail: "Carved between 500 BCE and 500 CE across high plateau ridges, these enigmatic megalithic vessels mark ancient mortuary rituals along overland trade trails."
      },
      {
        name: "Vat Phou & Champasak River Landscape",
        lat: 14.85,
        lon: 105.82,
        kind: "heritage",
        state: "Champasak",
        tagline: "Pre-Angkorian sandstone sanctuary climbing sacred Mount Phou Kao",
        detail: "Plumeria-lined stone stairways ascend past freshwater spring shrines toward eleventh-century carved lintels overlooking the wide southern Mekong valley."
      },
      {
        name: "Si Phan Don (Four Thousand Islands)",
        lat: 13.97,
        lon: 105.91,
        kind: "wildlife",
        state: "Champasak",
        tagline: "Braided Mekong archipelago framing thundering Khone Phapheng Falls",
        detail: "Where the Mekong widens to 14 kilometers across emerald islets and Southeast Asia’s largest waterfall by volume, fishermen navigate teak boats past endangered river life."
      }
    ]
  },

  LB: {
    endonym: "لبنان",
    romanizedEndonym: "Lubnān",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Lebanese Levantine Arabic (with Syriac-Aramaic & Armenian heritage)",
    greeting: {
      native: "مرحباً! أهلاً وسهلاً!",
      phraseNative: "مرحباً! أهلاً بكم في بلد الأرز لنكتشف موسيقى وثقافة لبنان.",
      romanized: "Marḥaban! Ahlan bikum fī balad al-arz li-naktashif mūsīqā wa thaqāfat Lubnān.",
      english: "Hello! Welcome to the Land of the Cedars to discover Lebanon's music and culture.",
      langTag: "ar-LB",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "darbuka_middle_east",
    instruments: [
      {
        id: "lebanese_oud",
        name: "Lebanese Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A radiant Mediterranean-Levantine lute central to Beirut’s golden-age songs and mountain soirées.",
        scholarNote: "Shaped by legendary composers such as the Rahbani Brothers, Marcel Khalife, and Charbel Rouhana, the Lebanese oud fuses classical Arabic Maqam Bayati and Nahawand with Mount Lebanon village zajal poetry and chamber harmonies."
      },
      {
        id: "lebanese_darbuka",
        name: "Darbuka (Derbakeh)",
        family: "Goblet Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "The electric rhythmic engine driving Lebanon’s shoulder-to-shoulder mountain dabke circle dances.",
        scholarNote: "Celebrated for lightning-fast split-finger rolls and crisp rim accents (ka), Lebanese derbakeh masters such as Setrak Sarkissian propelled festive Baladi, Malfuf, and Maqsum grooves across the entire Arab world."
      },
      {
        id: "lebanese_qanun",
        name: "Qanun",
        family: "Plucked Trapezoidal Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "A shimmering 78-string lap zither weaving delicate quarter-tone arabesques beside vocal legends.",
        scholarNote: "Indispensable in Beirut’s iconic golden-age orchestras behind singers like Fairuz and Wadih El Safi, the Lebanese qanun shifts tiny brass mandal levers mid-phrase to illuminate subtle microtonal modulations."
      }
    ],
    wonder: {
      animal: "Striped Hyena & Levantine Rock Hyrax",
      dish: "Kibbeh Nayyeh & Baked Kibbeh, Crisp Tabbouleh, Creamy Hummus & Orange-Blossom Knefeh",
      landmark: "Baalbek Roman Mega-Temples, Byblos Ancient Port & Cedars of God",
      unesco: "Baalbek, Byblos (Jbeil), Tyre, Anjar & Ouadi Qadisha with the Forest of the Cedars of God",
      festival: "Baalbeck International Festival & Beiteddine Summer Arts Festival",
      contribution: "The Phoenician alphabet (ancestor of Greek, Latin, Arabic & Hebrew scripts), Tyrian purple dye, and global Levantine mezze cuisine",
      explorerFact: "The alphabet you are reading right now began over 3,000 years ago along Lebanon’s coast—ancient Phoenician sailors from Byblos and Tyre invented a phonetic script and carried it all around the Mediterranean Sea!",
      navigatorSummary: "Rising steeply from turquoise Mediterranean coves to snowy 3,000-meter cedar ridges within a single hour’s drive, Lebanon packs astonishing history into a compact mountainous coast. Ancient Phoenician ports, Roman limestone colonnades, spirited dabke dances, and generous shared mezze tables define its enduring cultural vibrancy.",
      scholarNote: "Lebanon’s coastal plain and parallel Mount Lebanon and Anti-Lebanon ranges nurtured Phoenician maritime city-states (Byblos, Sidon, Tyre) that traded cedar timber—Cedrus libani—with Pharaonic Egypt by 2600 BCE. Its UNESCO-listed Al-Zajal improvised sung-poetry duels preserve millennia-old Levantine rhetorical craft alongside multilingual Arabic, French, and Syriac literary currents.",
      flagStory: "Two bold crimson horizontal stripes symbolizing courage and resilience border a wide central white stripe representing snowy Mount Lebanon and peace, crowned at center by an emerald-green Cedar of Lebanon—emblem of eternity and steadiness."
    },
    landmarks: [
      {
        name: "Baalbek Temple of Jupiter & Bacchus",
        lat: 34.01,
        lon: 36.20,
        kind: "heritage",
        state: "Beqaa",
        tagline: "Colossal Roman colonnades built atop 800-ton carved megalithic stones",
        detail: "Rising above the fertile Beqaa Valley, Baalbek’s 22-meter Corinthian columns and carved ceilings host luminous open-air concerts each summer."
      },
      {
        name: "Byblos (Jbeil) Ancient Harbor",
        lat: 34.12,
        lon: 35.65,
        kind: "heritage",
        state: "Mount Lebanon",
        tagline: "7,000-year Phoenician port that gave its name to ‘the Bible’ and papyrus trade",
        detail: "Neolithic huts, Phoenician royal tombs bearing early alphabetic inscriptions, a Crusader castle, and stone fishing piers layer side by side."
      },
      {
        name: "Qadisha Valley & Forest of the Cedars of God",
        lat: 34.24,
        lon: 36.05,
        kind: "natural",
        state: "North Lebanon",
        tagline: "Deep sacred gorge sheltering thousand-year-old Cedrus libani giants",
        detail: "Cliffside medieval Maronite hermitages cling above terraced orchards while ancient snow-dusted cedars stand guard near Bsharri."
      },
      {
        name: "Beirut Corniche, Raouche & National Museum",
        lat: 33.89,
        lon: 35.48,
        kind: "city",
        state: "Beirut",
        tagline: "Sea-carved Pigeon Rocks and treasure-house of gilded Phoenician figurines",
        detail: "Lebanon’s resilient coastal capital merges Roman bath ruins, Ottoman sandstone mansions, bustling bookshops, and glittering Mediterranean sunset promenades."
      },
      {
        name: "Al-Shouf Cedar Biosphere Reserve",
        lat: 33.69,
        lon: 35.70,
        kind: "wildlife",
        state: "Mount Lebanon",
        tagline: "Lebanon’s largest mountain sanctuary of ancient cedar groves and migratory birds",
        detail: "Spanning Barouk’s ridge above Beiteddine’s carved palace, these restored woodland corridors harbor golden jackals, wild boars, and over 200 soaring bird species."
      }
    ]
  },

  MY: {
    endonym: "Malaysia",
    romanizedEndonym: "Malaysia",
    languageFamily: "Austronesian",
    officialLanguage: "Malay (Bahasa Melayu)",
    indigenousLanguage: "Malay, Iban, Kadazan-Dusun, Bidayuh & Orang Asli (Aslian) languages",
    greeting: {
      native: "Selamat datang!",
      phraseNative: "Selamat datang! Mari kita terokai kekayaan budaya, muzik dan alam Malaysia.",
      romanized: "Selamat datang! Mari kita terokai kekayaan budaya, muzik dan alam Malaysia.",
      english: "Welcome! Let's explore the rich culture, music, and nature of Malaysia.",
      langTag: "ms-MY",
      languageName: "Malay"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "slendro",
    musicTrackId: "gamelan_indonesia",
    instruments: [
      {
        id: "sape",
        name: "Sape",
        family: "Carved Boat-Shaped Borneo Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Sarawak’s hypnotic boat-carved lute pouring tranquil rainforest arpeggios through Borneo longhouses.",
        scholarNote: "Hand-carved from soft meranti wood by Kenyah and Kayan Orang Ulu master artisans of Sarawak, the fretted sape produces liquid, cascading pentatonic drones and melodies celebrated internationally at Kuching’s Rainforest World Music Festival."
      },
      {
        id: "caklempong_kulintang",
        name: "Caklempong & Kulintang",
        family: "Tuned Bossed Bronze Kettle-Gongs (Idiophone)",
        voiceType: "gamelan",
        shortDesc: "Sparkling bronze gong-chimes uniting Negeri Sembilan palaces and Sabah’s coastal celebrations.",
        scholarNote: "From Peninsular Malaysia’s Minangkabau-rooted caklempong ensembles and Terengganu royal joget gamelan to Sabah’s Kadazan-Dusun and Bajau kulintangan racks, interlocking bronze kettles anchor Malaysia’s ceremonial soundscape."
      },
      {
        id: "malay_rebab",
        name: "Malay Rebab",
        family: "Three-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "Kelantan’s expressive heart-shaped fiddle leading ancient UNESCO-listed Mak Yong dance theater.",
        scholarNote: "Crowned with a sculpted lotus finial and bowed across three silk-or-wire strings above a jackfruit-wood body, the Kelantanese rebab guides vocal improvisations in Mak Yong court drama and traditional Main Puteri healing suites."
      }
    ],
    wonder: {
      animal: "Malayan Tiger, Bornean Orangutan & Rhinoceros Hornbill",
      dish: "Nasi Lemak (Coconut-Pandan Rice with Sambal), Penang Char Kway Teow, Laksa & Teh Tarik",
      landmark: "Petronas Twin Towers, Mount Kinabalu & George Town Heritage Shophouses",
      unesco: "Kinabalu Park, Gunung Mulu Caves, Melaka & George Town Historic Cities & Lenggong Valley",
      festival: "Hari Raya Aidilfitri, Thaipusam at Batu Caves & Sabah Kaamatan / Sarawak Gawai Harvest",
      contribution: "Malay songket gold-brocade and pewter craft, Straits Peranakan Nyonya cuisine & architecture, and ancient 130-million-year rainforest ecology",
      explorerFact: "Taman Negara in Malaysia is a rainforest roughly 130 million years old—older than the Amazon—and Sarawak’s Gunung Mulu National Park contains Sarawak Chamber, an underground cave big enough to park 40 Boeing 747 airplanes inside!",
      navigatorSummary: "Split gracefully across the South China Sea between Peninsular Malaysia’s spice-trade heritage cities and Malaysian Borneo’s soaring peaks and rainforest rivers, Malaysia blends Malay, Chinese, Indian, and indigenous Bornean cultures into an extraordinary culinary and artistic tapestry.",
      scholarNote: "Strategically commanding the Strait of Malacca—the premier maritime highway linking the Indian Ocean and East Asia since the fifteenth-century Melaka Sultanate—Malaysia preserves Austronesian Malay literary canons (Hikayat) alongside indigenous Bornean oral epics and Austroasiatic Orang Asli woodland languages. Its mega-diverse biomes harbor Rafflesia arnoldii, the world’s largest individual flower.",
      flagStory: "Known as Jalur Gemilang (Stripes of Glory), Malaysia’s flag weaves fourteen alternating red-and-white stripes representing its thirteen states and federal territories, paired with a navy-blue canton holding a golden crescent and 14-point star symbolizing Islam and national unity."
    },
    landmarks: [
      {
        name: "Mount Kinabalu, Sabah",
        lat: 6.08,
        lon: 116.56,
        kind: "natural",
        state: "Sabah",
        tagline: "4,095-meter granite massif rising above cloud forests and pitcher plants",
        detail: "Borneo’s highest peak hosts over 5,000 vascular plant species—more than all of Europe combined—including giant carnivorous Nepenthes rajah and wild orchids."
      },
      {
        name: "Gunung Mulu Karst & Caves",
        lat: 4.04,
        lon: 114.81,
        kind: "natural",
        state: "Sarawak",
        tagline: "Razor-sharp limestone pinnacles and colossal subterranean cave passages",
        detail: "Every dusk, over two million wrinkle-lipped bats spiral out of Deer Cave in dramatic ribbons above untouched Bornean peat and limestone rainforest."
      },
      {
        name: "George Town & Melaka Straits Heritage",
        lat: 5.40,
        lon: 100.28,
        kind: "heritage",
        state: "Pulau Pinang",
        tagline: "Pastel Peranakan shophouses, clan jetties, and world-famous street-food lanes",
        detail: "Five centuries of Malay, Chinese, Indian, Arab, and European maritime trade shaped Penang’s painted wooden jetties, ornate clan temples, and vibrant hawker artistry."
      },
      {
        name: "Kuala Lumpur Petronas Towers & Batu Caves",
        lat: 3.16,
        lon: 101.71,
        kind: "city",
        state: "Kuala Lumpur",
        tagline: "Eight-pointed Islamic-star skybridges soaring above rainbow temple steps",
        detail: "Modernist steel towers designed on Rub el Hizb geometry overlook lush urban parks and nearby limestone caverns glowing with Hindu festival sculptures."
      },
      {
        name: "Kinabatangan River & Sepilok Sanctuary",
        lat: 5.52,
        lon: 118.29,
        kind: "wildlife",
        state: "Sabah",
        tagline: "Oxbow rainforest river teeming with orangutans, pygmy elephants, and hornbills",
        detail: "Early-morning river skiffs glide under drooping fig branches where Bornean pygmy elephants wade and proboscis monkeys leap across misty creeks."
      }
    ]
  },

  MV: {
    endonym: "ދިވެހިރާއްޖެ",
    romanizedEndonym: "Dhivehi Rājje",
    languageFamily: "Indo-European (Indo-Aryan)",
    officialLanguage: "Dhivehi",
    indigenousLanguage: "Dhivehi (with southern Addu, Huvadhu & Fuvahmulah regional dialects)",
    greeting: {
      native: "އައްސަލާމު ޢަލައިކުމް!",
      phraseNative: "މަރުޙަބާ! ދިވެހިރާއްޖޭގެ ރީތި ފަޅުތަކާއި ބޮޑުބެރުގެ ތާރީޚު ބަލައިލަމާ ހިނގާ!",
      romanized: "Maruhabaa! Dhivehi Rājje-ge reethi falhuthakaai Bodu Beru-ge thaareekhu balailamaa hingaa!",
      english: "Welcome! Let's explore the beautiful lagoons and Bodu Beru heritage of the Maldives!",
      langTag: "dv-MV",
      languageName: "Dhivehi"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_bhairav",
    musicTrackId: "indian_ocean_percussion",
    instruments: [
      {
        id: "bodu_beru",
        name: "Bodu Beru",
        family: "Hollowed Coconut-Wood Hand Drums (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "The Maldives’ pulsing coconut-trunk island drums building from slow ocean waves to joyous crescendos.",
        scholarNote: "Carved from seasoned dhivehi ruh coconut logs and headed with taut goatskin or manta-ray hide, three to four Bodu Beru drummers accompany lead singers and rhythmic bamboo onugandu scrapers in trance-like island dances rooted in Indian Ocean maritime exchange."
      },
      {
        id: "bulbul_tarang",
        name: "Bulbul Tarang (Thara & Bandiya Melodies)",
        family: "Keyed Board Zither (Chordophone)",
        voiceType: "kantele",
        shortDesc: "A bright, shimmering keyed string instrument accompanying lyrical Maldivian Raivaru island poetry.",
        scholarNote: "Embraced by Maldivian island ensembles alongside harmonium and percussion during festive Eid evenings and classical dhivehi song cycles, the bulbul tarang sparkles over undulating South Asian melodic modes."
      }
    ],
    wonder: {
      animal: "Reef Manta Ray, Whale Shark & Hawksbill Sea Turtle",
      dish: "Mas Huni (Spiced Tuna & Fresh Coconut Breakfast with Roshi Flatbread) & Garudhiya Fish Broth",
      landmark: "Hukuru Miskiy Carved Coral Friday Mosque & Baa Atoll Biosphere Reserve",
      unesco: "Baa Atoll UNESCO Biosphere Reserve & Coral Stone Mosques of the Maldives (Tentative Heritage)",
      festival: "Eid al-Fitr Koadi & Bodu Mas Giant-Fish Island Parades",
      contribution: "Coral-stone interlocking carpentry (no mortar needed), ancient cowrie-shell currency (bolis) traded across three continents, and sustainable pole-and-line tuna fishing",
      explorerFact: "The Maldives is the flattest country on Earth—its 1,192 coral islands rise on average just 1.5 meters above the turquoise Indian Ocean—and centuries ago its shiny white cowrie shells were used as money all across Asia and Africa!",
      navigatorSummary: "Strung like 26 luminous emerald-and-ivory coral necklaces across 820 kilometers of the equatorial Indian Ocean, the Maldives is a nation built of reef, tide, and traditional wooden dhoni boats. Skilled island artisans still carve intricate lacquered woodwork, weave palm-thatch mats, and fish sustainably one hook at a time.",
      scholarNote: "Dhivehi—the southernmost Indo-Aryan language, closely kin to Sinhala—is written right-to-left in the distinctive Thaana script devised in the sixteenth century from Arabic and local numeral shapes. Formed atop sunken submarine volcanic peaks of the Chagos–Laccadive Ridge, the Maldivian atolls gave the English word ‘atoll’ (from Dhivehi atholhu) to world geography.",
      flagStory: "A bold crimson border honoring the courage of Maldivian ancestors frames a lush emerald-green central rectangle symbolizing palm groves and peace, bearing a crisp white waxing crescent representing the Islamic faith."
    },
    landmarks: [
      {
        name: "Hukuru Miskiy (Old Friday Mosque), Malé",
        lat: 4.18,
        lon: 73.51,
        kind: "heritage",
        state: "Maale",
        tagline: "1656 coral-stone masterpiece interlocked without mortar",
        detail: "Master builders carved Porites brain coral into delicate filigree lacquerwork panels and calligraphic reliefs fitted together like precision timber joinery."
      },
      {
        name: "Baa Atoll & Hanifaru Bay Biosphere",
        lat: 5.17,
        lon: 73.15,
        kind: "wildlife",
        state: "Baa",
        tagline: "Monsoon plankton sanctuary attracting hundreds of swirling reef manta rays",
        detail: "During southwest monsoon tides, this funnel-shaped coral reef hosts one of the world’s largest feeding aggregations of giant manta rays and whale sharks."
      },
      {
        name: "Utheemu Ganduvaru Wooden Palace",
        lat: 6.83,
        lon: 73.11,
        kind: "heritage",
        state: "Haa Alifu",
        tagline: "Sixteenth-century carved timber homestead of national hero Sultan Mohamed Thakurufaanu",
        detail: "Preserved in northern Haa Alifu Atoll, this breezy teak-and-palm palace showcases traditional Maldivian hanging swing beds (undhoali) and coral-stone courtyard wells."
      },
      {
        name: "Addu Atoll & Equator Crossing",
        lat: -0.68,
        lon: 73.15,
        kind: "natural",
        state: "Addu",
        tagline: "Heart-shaped southernmost atoll linked by turquoise island causeways",
        detail: "Sitting just south of the Equator, Addu nurtures protected mangrove marshes, white fairy terns (dhondheeni), and vibrant Southern Dhivehi folk traditions."
      },
      {
        name: "Fuvahmulah Single-Island Atoll",
        lat: -0.30,
        lon: 73.42,
        kind: "natural",
        state: "Gnaviyani",
        tagline: "Unique volcanic-rooted coral island enclosing freshwater marsh lakes",
        detail: "Unlike ring-shaped atolls, Fuvahmulah features lush taro wetlands, gleaming white-pebble Thoondu beach, and deep pelagic reefs frequented by tiger sharks."
      }
    ]
  },

  MN: {
    endonym: "Монгол Улс",
    romanizedEndonym: "Mongol Uls",
    languageFamily: "Mongolic",
    officialLanguage: "Mongolian (Khalkha)",
    indigenousLanguage: "Khalkha Mongolian (with Buryat, Oirat & Western Kazakh languages)",
    greeting: {
      native: "Сайн байна уу!",
      phraseNative: "Сайн байна уу! Монголын тал нутаг, морин хуурын аялгууг хамтдаа сонирхъё.",
      romanized: "Sain bain uu! Mongolyn tal nutag, morin khuuryn ayalguug khamtdaa sonirkh’yo.",
      english: "How are you! Let's explore Mongolia's vast steppe and morin khuur melodies together.",
      langTag: "mn-MN",
      languageName: "Mongolian"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "morin_khuur_mongolia",
    instruments: [
      {
        id: "morin_khuur",
        name: "Morin Khuur (Horsehead Fiddle)",
        family: "Two-String Bowed Box Fiddle (Chordophone)",
        voiceType: "morin_khuur",
        shortDesc: "Mongolia’s emblematic horsehead-carved fiddle whose rich strings gallop like steppe winds.",
        scholarNote: "Crowned with a sculpted stallion’s head and strung with thick bundles of horsehair (historically 130 stallion hairs on the ‘male’ string and 105 mare hairs on the ‘female’), the UNESCO-inscribed morin khuur accompanies soaring Urtiin Duu long songs and harmonic Khöömei throat singing."
      },
      {
        id: "yatga",
        name: "Yatga",
        family: "Bridged Plucked Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "Mongolia’s crystalline movable-bridge zither tracing sweeping pentatonic ripples beside nomadic ballads.",
        scholarNote: "Descending from medieval steppe court zithers and revived in 13- and 21-string concert forms in Ulaanbaatar, the curved wooden yatga paints rippling desert winds and alpine rivers across pastoral ensembles."
      },
      {
        id: "limbe",
        name: "Limbe",
        family: "Circular-Breathed Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A six-hole transverse flute sustained continuously without pausing for breath during epic long songs.",
        scholarNote: "Master Mongolian limbe players employ UNESCO-safeguarded circular breathing (bituu amisgaa) to sustain unbroken ornamental phrases lasting several minutes behind sweeping Urtiin Duu vocal lines."
      }
    ],
    wonder: {
      animal: "Przewalski’s Wild Horse (Takhi), Bactrian Camel & Snow Leopard",
      dish: "Buuz Steamed Mutton Dumplings, Khuushuur Crisp Meat Pies & Airag Fermented Mare's Milk",
      landmark: "Flaming Cliffs of the Gobi, Orkhon Valley & Lake Khövsgöl",
      unesco: "Orkhon Valley Cultural Landscape, Uvs Nuur Basin, Great Burkhan Khaldun & Deer Stone Monuments",
      festival: "Naadam (Three Manly Games: Wrestling, Horse Racing & Archery) & Tsagaan Sar Lunar New Year",
      contribution: "Khöömei overtone throat singing, portable ger felt architecture, the world’s first continental postal relay (Örtöö), and wild Takhi horse reintroduction",
      explorerFact: "In Mongolia’s Gobi Desert, paleontologists discovered the very first fossilized dinosaur eggs ever found on Earth—at the glowing red Flaming Cliffs of Bayanzag—and Mongolia’s Khöömei singers can sing two or even three musical notes at the exact same time!",
      navigatorSummary: "Beneath ‘Eternal Blue Sky’ (Mönkh Khökh Tenger), Mongolia unfolds across endless emerald grasslands, Altai glaciers, and the singing dunes of the Gobi Desert. White circular felt gers dot open river valleys where semi-nomadic herders welcome travelers with hot salted milk tea and soaring horsehead-fiddle songs.",
      scholarNote: "Mongolia is the world’s most sparsely populated sovereign nation, preserving a living pastoral ecosystem across taiga, steppe, and desert biomes alongside Khalkha Mongolian written in both Cyrillic and revived vertical Bichig script. Its Bronze Age deer-stone megaliths and Orkhon Valley monuments trace successive Turkic, Uyghur, and Mongol Empire polities centered at thirteenth-century Karakorum.",
      flagStory: "Three vertical stripes of crimson (progress and endurance), sky blue (Mongolia’s eternal azure sky), and crimson feature the golden Soyombo ideogram on the hoist—a seventeenth-century emblem uniting fire, sun, moon, yin-yang harmony, and protective fortress walls."
    },
    landmarks: [
      {
        name: "Flaming Cliffs (Bayanzag), Gobi Desert",
        lat: 44.14,
        lon: 103.71,
        kind: "natural",
        state: "Ömnögovi",
        tagline: "Sunset-crimson sandstone badlands where the first dinosaur eggs were discovered",
        detail: "In 1923 Roy Chapman Andrews’s expedition unearthed Velociraptor fossils and Protoceratops nests here amid saxaul desert groves and Khongoryn Els singing dunes."
      },
      {
        name: "Orkhon Valley & Erdene Zuu Monastery",
        lat: 47.20,
        lon: 102.84,
        kind: "heritage",
        state: "Övörkhangai",
        tagline: "Heartland of thirteenth-century Karakorum and Mongolia’s oldest surviving monastery",
        detail: "Encircled by 108 gleaming white stupas built partly from the stones of Genghis Khan’s ancient capital, the valley links eighth-century Turkic runic stelae to living ger pastures."
      },
      {
        name: "Lake Khövsgöl (Blue Pearl of Mongolia)",
        lat: 51.05,
        lon: 100.45,
        kind: "natural",
        state: "Hövsgöl",
        tagline: "Crystal-clear 2-million-year tectonic alpine lake holding 70% of Mongolia’s fresh water",
        detail: "Surrounded by larch taiga forests and Dukha reindeer-herding camps near the Siberian border, its water is so pure visitors can see straight to the stony floor."
      },
      {
        name: "Hustai National Park (Takhi Reserve)",
        lat: 47.70,
        lon: 105.88,
        kind: "wildlife",
        state: "Töv",
        tagline: "Rolling birch-steppe refuge where extinct-in-the-wild Takhi horses roam free again",
        detail: "Beginning in 1992, Przewalski’s wild horses—the world’s only never-domesticated wild horse species—were successfully reintroduced here alongside red deer and marmots."
      },
      {
        name: "Altai Tavan Bogd & Eagle Hunter Valleys",
        lat: 48.98,
        lon: 88.20,
        kind: "culture",
        state: "Bayan-Ölgiy",
        tagline: "Glaciated 4,374-meter peaks and Bronze Age petroglyph valleys of western Mongolia",
        detail: "Beneath the Potanin Glacier, Kazakh berkutchi eagle hunters and Uriankhai archers uphold centuries-old mountain horsemanship."
      }
    ]
  },

  MM: {
    endonym: "မြန်မာ",
    romanizedEndonym: "Myanma",
    languageFamily: "Sino-Tibetan (Tibeto-Burman)",
    officialLanguage: "Burmese",
    indigenousLanguage: "Burmese, Shan, Karen, Kachin, Mon, Rakhine, Chin & Kayah (over 100 languages)",
    greeting: {
      native: "မင်္ဂလာပါ!",
      phraseNative: "မင်္ဂလာပါ! မြန်မာ့ယဉ်ကျေးမှုနှင့် စောင်းကောက်ဂီတကို အတူတူ လေ့လာကြပါစို့။",
      romanized: "Mingalaba! Myanma yinkyehmu hnin saung-gauk gita ko atutu lela gyabaso.",
      english: "Auspicious greetings! Let's explore Myanmar's culture and arched-harp music together.",
      langTag: "my-MM",
      languageName: "Burmese"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "slendro",
    musicTrackId: "khaen_southeast_asia",
    instruments: [
      {
        id: "saung_gauk",
        name: "Saung-gauk",
        family: "Burmese Boat-Shaped Arched Harp (Chordophone)",
        voiceType: "harp",
        shortDesc: "Myanmar’s lacquered golden-red arched harp—one of Asia’s last surviving ancient court harps.",
        scholarNote: "Carved from padauk hardwood with a sweeping cutch-root neck arched like a bo-tree leaf, deer-hide soundbox, and 16 braided silk strings tuned by red cotton tassels (bwe), the Burmese saung-gauk accompanies the classical Maha Gita royal song canon."
      },
      {
        id: "pat_waing",
        name: "Pat Waing",
        family: "Circular 21-Drum Tuned Chime Set (Membranophone)",
        voiceType: "tabla",
        shortDesc: "A dazzling circular gilded fence of 21 hand-tuned melody drums played from right inside the ring.",
        scholarNote: "At the center of Myanmar’s Hsaing Waing orchestra, the virtuoso sits surrounded by 21 drums tuned to exact heptatonic pitches using fresh boiled-rice-and-ash pat sa paste, darting across rapid, dramatic theatrical flourishes."
      },
      {
        id: "burmese_hne",
        name: "Hne",
        family: "Conical Multi-Reed Woodwind (Aerophone)",
        voiceType: "duduk",
        shortDesc: "A bright, soaring palm-leaf reed oboe fitted with a swinging brass bell leading festival suites.",
        scholarNote: "Fashioned from six layers of folded toddy-palm leaf mounted on a tapered hardwood body, the hne weaves agile ornamental lines over the circular bronze kyi waing gongs and pat waing drums."
      }
    ],
    wonder: {
      animal: "Irrawaddy River Dolphin & Burmese Peacock Softshell Turtle",
      dish: "Mohinga (Lemongrass Catfish Rice-Noodle Soup), Laphet Thoke (Fermented Tea-Leaf Salad) & Shan Noodles",
      landmark: "Bagan 2,000 Brick Temple Plain, Shwedagon Pagoda & Inle Lake",
      unesco: "Bagan Archaeological Plain & Pyu Ancient Cities (Halin, Beikthano, Sri Ksetra)",
      festival: "Thingyan April Water New Year & Taunggyi Tazaungdaing Hot-Air Paper Balloon Festival",
      contribution: "Lacquered bamboo yunware craft, golden-bark thanaka cooling sunblock art, one-legged Intha boat rowing, and surviving ancient Asian arched-harp artistry",
      explorerFact: "On Myanmar’s Inle Lake, Intha fishermen balance on one foot at the back of narrow wooden skiffs and wrap their other leg around a long oar to row—keeping both hands free to cast conical woven nets across floating tomato gardens!",
      navigatorSummary: "Running down the broad Irrawaddy River from Himalayan snow-clad peaks in Kachin to coral islands in the Andaman Sea, Myanmar shimmers with gold-leafed stupas, red-brick plains of Bagan, and floating wetland gardens. Artisans still weave lotus-stem silk textiles, hand-paint bamboo parasols, and apply fragrant pale-gold thanaka bark paste.",
      scholarNote: "Linguistically bridging Tibeto-Burman (Burmese, Chin, Kachin, Karen), Kra-Dai (Shan), and Austroasiatic (Mon, Wa, Palaung) civilizations, Myanmar’s classical Burmese circular script evolved from Mon-Pallava letters designed to incise cleanly onto dry palm leaves without splitting the grain. The eleventh-to-thirteenth-century Bagan kingdom left over 3,500 surviving brick shrines synthesizing Pyu, Mon, and Pala architectural idioms.",
      flagStory: "Three equal horizontal bands of golden yellow (solidarity), emerald green (peace and verdant land), and crimson red (courage and resolve) hold a crisp large white five-pointed star symbolizing national unity."
    },
    landmarks: [
      {
        name: "Bagan Ancient Temple Plain",
        lat: 21.17,
        lon: 94.86,
        kind: "heritage",
        state: "Mandalay",
        tagline: "Over 2,200 eleventh-to-thirteenth-century brick stupas across an Irrawaddy plain",
        detail: "At dawn, golden light catches Ananda Temple’s gilded spire and thousands of terracotta pagodas rising above acacia trees and lacquerware craft villages."
      },
      {
        name: "Shwedagon Pagoda, Yangon",
        lat: 16.80,
        lon: 96.15,
        kind: "city",
        state: "Yangon",
        tagline: "99-meter gold-plated stupa crowning Singuttara Hill for over two millennia",
        detail: "Encircled by marble prayer pavilions and chanting pilgrims, its diamond-and-ruby-tipped hti umbrella glows brilliantly over historic Yangon."
      },
      {
        name: "Inle Lake & Floating Gardens",
        lat: 20.55,
        lon: 96.91,
        kind: "culture",
        state: "Shan",
        tagline: "Highland Shan lake of stilt villages, leg-rowing fishermen, and lotus weavers",
        detail: "Intha artisans anchor buoyant rafts of water-hyacinth silt with bamboo poles to farm sweet tomatoes and weave rare golden cloth from delicate lotus-stalk fibers."
      },
      {
        name: "Kyaiktiyo (Golden Rock) & Bago Ridges",
        lat: 17.48,
        lon: 97.10,
        kind: "natural",
        state: "Mon",
        tagline: "Gravity-defying gilded granite boulder perched on a misty cliff edge",
        detail: "Covered in generations of hammered gold leaf atop Mount Kyaiktiyo in Mon State, this pilgrimage site gazes across forested valleys toward the Andaman coast."
      },
      {
        name: "Hkakabo Razi & Indawgyi Lake Sanctuary",
        lat: 25.15,
        lon: 96.33,
        kind: "wildlife",
        state: "Kachin",
        tagline: "Southeast Asia’s largest natural inland wetland sheltering migrating waterbirds",
        detail: "Below Kachin’s Himalayan foothills, Indawgyi’s emerald waters and surrounding dipterocarp woods sustain western hoolock gibbons and over 400 bird species."
      }
    ]
  },

  NP: {
    endonym: "नेपाल",
    romanizedEndonym: "Nepāl",
    languageFamily: "Indo-European (Indo-Aryan) & Sino-Tibetan",
    officialLanguage: "Nepali",
    indigenousLanguage: "Nepali, Maithili, Bhojpuri, Tharu, Tamang, Nepal Bhasa (Newar), Gurung, Magar & Sherpa",
    greeting: {
      native: "नमस्ते!",
      phraseNative: "नमस्ते! हिमालको देश नेपालको संगीत र संस्कृति सँगै अन्वेषण गरौँ।",
      romanized: "Namaste! Himālko desh Nepālko sangīt ra sanskriti sangai anveshaṇ garaun.",
      english: "Namaste! Let's explore the music and culture of Nepal, land of the Himalayas.",
      langTag: "ne-NP",
      languageName: "Nepali"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_bhairav",
    musicTrackId: "nepali_sarangi",
    instruments: [
      {
        id: "madal",
        name: "Madal",
        family: "Double-Headed Waist Hand Drum (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Nepal’s beloved barrel-shaped folk drum slung around the waist for buoyant mountain dances.",
        scholarNote: "Hollowed from dark utis or khamari mountain timber with iron-paste khari tuning circles on unequal goatskin heads, the madal sets the joyful swinging 6/8 jhyaure pulse of Nepali lok dohori improvised duet songs."
      },
      {
        id: "nepali_sarangi",
        name: "Nepali Sarangi",
        family: "Carved Four-String Folk Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "The compact, singing hourglass fiddle carried through mountain trails by Gandharba minstrels.",
        scholarNote: "Unlike the heavy classical Indian sarangi, the featherweight Nepali sarangi is sculpted from a single block of khirro wood with four strings and played by travelling Gaine (Gandharba) bards to chronicle village news, legends, and lyrical ballads."
      },
      {
        id: "nepali_bansuri",
        name: "Bansuri",
        family: "Himalayan Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A crystal-clear hillside bamboo flute echoing across rhododendron passes and terraced villages.",
        scholarNote: "Essential to Newar dapha temple ensembles in the Kathmandu Valley and pastoral folk duets across Annapurna, the Nepali bansuri lifts pure pentatonic motifs into thin mountain air."
      }
    ],
    wonder: {
      animal: "One-Horned Rhinoceros, Red Panda & Himalayan Danphe (Impeyan Monal)",
      dish: "Dal Bhat Tarkari (Spiced Lentils, Rice & Seasonal Greens), Steamed Momos & Sel Roti Rice Rings",
      landmark: "Mount Everest (Sagarmatha), Bhaktapur Durbar Square & Boudhanath Stupa",
      unesco: "Sagarmatha National Park, Kathmandu Valley (7 Monument Zones), Lumbini & Chitwan National Park",
      festival: "Dashain Autumn Harvest, Tihar (Festival of Lights & Kukur Tihar Honoring Dogs) & Indra Jatra",
      contribution: "Newar multi-tiered brick-and-carved-wood pagoda architecture, legendary Sherpa high-altitude mountaineering, and Lumbini’s heritage as Buddha’s birthplace",
      explorerFact: "Nepal has the ONLY non-rectangular national flag in the entire world—shaped like two stacked Himalayan peaks—and contains 8 of Earth’s 10 highest mountains, topped by 8,848.86-meter Mount Everest (Sagarmatha)!",
      navigatorSummary: "Climbing dramatically from steamy rhino-filled Terai jungles at 60 meters to the icy 8,849-meter summit of Sagarmatha within just 150 kilometers, Nepal packs almost every Earth climate zone into one breathtaking kingdom of peaks. Centuries-old carved wooden courtyards of Patan and Bhaktapur hum alongside prayer wheels and warm cups of spiced chiya.",
      scholarNote: "Over 120 distinct languages spanning Indo-Aryan and Tibeto-Burman families flourish across Nepal’s three ecological tiers—Terai plains, Mahabharat middle hills, and High Himalaya. Kathmandu Valley’s indigenous Newar artisans pioneered tiered pagoda roofs and lost-wax bronze casting exported northward into Tibet and China by thirteenth-century master architect Araniko.",
      flagStory: "Earth’s only double-pennant national flag, Nepal’s crimson banner—crimson honoring rhododendrons and bravery—is bordered in peaceful deep blue and displays a white crescent moon above a twelve-ray white sun symbolizing hope that Nepal will endure as long as moon and sun."
    },
    landmarks: [
      {
        name: "Sagarmatha (Mount Everest) & Namche Bazaar",
        lat: 27.85,
        lon: 86.80,
        kind: "natural",
        state: "Koshi",
        tagline: "8,849-meter Roof of the World and Sherpa alpine amphitheater",
        detail: "Above turquoise glacier valleys and fluttering Tengboche monastery prayer flags, Mount Everest rises beside Lhotse and sculpted Ama Dablam."
      },
      {
        name: "Kathmandu, Patan & Bhaktapur Durbar Squares",
        lat: 27.67,
        lon: 85.43,
        kind: "heritage",
        state: "Bagmati",
        tagline: "Masterworks of carved Newar peacock windows, terracotta shrines, and Boudhanath Stupa",
        detail: "Five-tiered Nyatapola Temple and intricately gilded palace squares showcase over a thousand years of uninterrupted valley woodcarving and metalwork."
      },
      {
        name: "Lumbini Sacred Garden",
        lat: 27.47,
        lon: 83.28,
        kind: "heritage",
        state: "Lumbini",
        tagline: "Tranquil Terai garden marked by Emperor Ashoka’s 249 BCE pillar",
        detail: "Revered globally as the birthplace of Siddhartha Gautama (the Buddha), its peaceful Maya Devi sanctuary and lotus ponds welcome pilgrims from every continent."
      },
      {
        name: "Pokhara & Annapurna Sanctuary",
        lat: 28.21,
        lon: 83.99,
        kind: "natural",
        state: "Gandaki",
        tagline: "Fishtail peak Machhapuchhre mirrored in calm Phewa Lake",
        detail: "Colorful wooden boats drift across Phewa’s surface reflecting one of Earth’s steepest walls of 8,000-meter snow summits just 30 kilometers away."
      },
      {
        name: "Chitwan National Park",
        lat: 27.53,
        lon: 84.45,
        kind: "wildlife",
        state: "Bagmati",
        tagline: "Subtropical Terai grasslands safeguarding greater one-horned rhinos and gharials",
        detail: "Beside Rapti River oxbows, indigenous Tharu communities help protect Bengal tigers, Asian elephants, and endangered fish-eating gharial crocodiles."
      }
    ]
  },

  KP: {
    endonym: "조선민주주의인민공화국",
    romanizedEndonym: "Chosŏn Minjujuŭi Inmin Konghwaguk",
    languageFamily: "Koreanic",
    officialLanguage: "Korean (Munhwaŏ)",
    indigenousLanguage: "Korean (Pyongan, Hamgyong & Hwanghae northern regional dialects)",
    greeting: {
      native: "안녕하십니까!",
      phraseNative: "안녕하십니까! 반도의 산하와 전통 가야금 선율을 함께 살펴봅시다.",
      romanized: "Annyeonghasimnikka! Bando-ui sanha-wa jeontong gayageum seonyul-eul hamkke salpyeobopsida.",
      english: "Peaceful greetings! Let's explore the mountains, rivers, and traditional gayageum melodies of the northern peninsula.",
      langTag: "ko-KP",
      languageName: "Korean"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "korean_pyeongjo",
    musicTrackId: "gayageum_korea",
    instruments: [
      {
        id: "kp_gayageum",
        name: "Gayageum (21-String & Traditional Zither)",
        family: "Plucked Bridged Silk-and-Nylon Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "Korea’s graceful paulownia zither cherished across northern folk suites and modernized 21-string arrangements.",
        scholarNote: "Building on the ancient twelve-string Korean gayageum heritage shared across the peninsula, Pyongyang luthiers developed expanded 21-string chromatic gayageums and the harp-zither hybrid okryugeum to voice northern Seodo minyo ballads and orchestral folk suites."
      },
      {
        id: "kp_janggu",
        name: "Janggu",
        family: "Double-Headed Hourglass Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "An hourglass-shaped wooden drum balancing warm palm bass pulses with snappy bamboo-stick accents.",
        scholarNote: "Central to traditional Pyongan and Hwanghae farmers’ dances (nongak) and northern mask-dance dramas such as Bongsan Talchum, the janggu locks triple-subdivided jangdan cycles like gutgeori and jajinmori into crisp motion."
      },
      {
        id: "kp_daegeum",
        name: "Daegeum (Jeottae)",
        family: "Large Membrane Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A resonant transverse bamboo flute whose buzzing reed membrane paints misty mountain peaks.",
        scholarNote: "Called jeottae in northern vernacular traditions, the Korean bamboo flute shapes the expressive trembling vibrato (tteoneun mok) distinctive to Seodo-sori folk songs along the Taedong and Amnok valleys."
      }
    ],
    wonder: {
      animal: "Korean Red-Crowned Crane & Amur Goral",
      dish: "Pyongyang Naengmyeon (Chilled Buckwheat Noodles in Tangy Broth), Onban & Kimchi",
      landmark: "Mount Paektu Crater Lake, Mount Kumgang Granite Spires & Kaesong Koryo Heritage",
      unesco: "Complex of Koguryo Tombs & Historic Monuments and Sites in Kaesong",
      festival: "Chuseok Autumn Harvest, Lunar New Year (Seollal) & Traditional Arirang Folk Heritage",
      contribution: "Chilled Pyongyang buckwheat naengmyeon culinary craft, Koguryo subterranean mural art, and Koryo-era Kaesong celadon and movable metal printing history",
      explorerFact: "Atop 2,744-meter Mount Paektu on the northern border sits Heaven Lake (Chonji)—one of the highest volcanic crater lakes on Earth, plunging 384 meters deep inside an ancient volcano!",
      navigatorSummary: "Occupying the rugged northern half of the Korean Peninsula, North Korea is sculpted by granite spires of the Diamond Mountains (Kumgangsan), high volcanic plateaus of Kaema, and ancient river valleys along the Taedong. Beneath modern avenues in Pyongyang lie sixth-century Koguryo royal murals and the historic Koryo capital of Kaesong.",
      scholarNote: "Topographically nearly 80% mountainous, the northern peninsula preserves foundational sites of ancient Korean statehood: the UNESCO-listed Koguryo tomb frescoes (fourth to seventh century CE) depicting constellations, music, and wrestling, and the medieval walled capital of Kaesong where the Koryo dynasty (918–1392) flourished with jade-green celadon ceramics and early metal movable type.",
      flagStory: "Two narrow cobalt-blue horizontal borders symbolizing peace frame a wide crimson center band separated by thin white fimbriations; a red five-pointed star inside a white circle near the hoist represents national sovereignty and revolutionary heritage."
    },
    landmarks: [
      {
        name: "Mount Paektu & Heaven Lake (Chonji)",
        lat: 41.98,
        lon: 128.08,
        kind: "natural",
        state: "Ryanggang",
        tagline: "2,744-meter sacred volcanic caldera revered in Korean origin mythology",
        detail: "Crowning the Baekdudaegan mountain spine, this deep indigo crater lake feeds the Yalu and Tumen rivers amid subalpine larch and birch slopes."
      },
      {
        name: "Historic Kaesong & Koryo Royal Sites",
        lat: 37.97,
        lon: 126.56,
        kind: "heritage",
        state: "Kaesong",
        tagline: "Medieval capital of the Koryo dynasty preserving wooden hanok streets and Sonjuk Bridge",
        detail: "Capital of unified Koryo from 919 to 1392, Kaesong retains ancient fortress gates, Sungkyunkwan Confucian academy halls, and King Kongmin’s granite mausoleum."
      },
      {
        name: "Mount Kumgang (Diamond Mountains)",
        lat: 38.66,
        lon: 128.11,
        kind: "natural",
        state: "Kangwon",
        tagline: "12,000 jagged granite needles celebrated in centuries of Korean ink painting",
        detail: "Immortalized by Joseon master Jeong Seon, Kumgangsan cascades with crystal waterfalls like Kuryong Falls down into East Sea lagoons."
      },
      {
        name: "Complex of Koguryo Tombs, Pyongyang & Nampo",
        lat: 38.89,
        lon: 125.43,
        kind: "heritage",
        state: "Pyongan-namdo",
        tagline: "Fifth-century royal stone burial chambers painted with vibrant guardian myths",
        detail: "Vivid mineral-pigment frescoes inside Anak Tomb No. 3 and Kangso Great Tombs illustrate Four Directional Deities, court musicians, and daily ancient Korean life."
      },
      {
        name: "Mount Myohyang & Pohyon Temple",
        lat: 40.01,
        lon: 126.22,
        kind: "culture",
        state: "Pyongan-bukto",
        tagline: "‘Mysterious Fragrant Mountain’ sheltering an eleventh-century cedar temple and stone pagodas",
        detail: "Surrounded by fragrant juniper ridges and crystal gorges, Pohyon Temple’s 13-story octagonal pagoda preserves ancient Tripitaka woodblock heritage."
      }
    ]
  },

  OM: {
    endonym: "عُمان",
    romanizedEndonym: "ʻUmān",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Omani Arabic (with Modern South Arabian Mehri, Jibbali/Shehri & Harsusi languages)",
    greeting: {
      native: "أهلاً وسهلاً! السلام عليكم!",
      phraseNative: "أهلاً وسهلاً بكم في عُمان! لنتعرف على اللبان والبحر والموسيقى العُمانية.",
      romanized: "Ahlan wa sahlan bikum fī ‘Umān! Li-nata‘arraf ‘alā al-lubān wal-baḥr wal-mūsīqā al-‘Umāniyyah.",
      english: "Welcome to Oman! Let's discover Omani frankincense, maritime heritage, and music.",
      langTag: "ar-OM",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "omani_oud",
        name: "Omani Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A warm maritime lute blending Arabian maqamat with Indian Ocean Swahili and Baloch accents.",
        scholarNote: "Reflecting centuries when Omani dhows connected Muscat and Salalah with Zanzibar and Malabar, the Omani oud accompanies intimate Al-Bar’ah mountain ballads and urban Al-Sawt poetic evenings."
      },
      {
        id: "omani_kasir",
        name: "Al-Kasir & Rahmani Drums",
        family: "Double-Headed Cylindrical & Goblet Drums (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "Interlocking wooden drums powering Oman’s exuberant Razha sword dances and coastal sea songs.",
        scholarNote: "Combining the deep-toned rahmani with the snappy high-pitched kasir struck with palm and slender cane, Omani percussion ensembles sustain UNESCO-listed Al-Azi sung poetry and Dhofari monsoon celebrations."
      },
      {
        id: "omani_qasabah",
        name: "Al-Qasabah (Omani Ney)",
        family: "End-Blown Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A breathy reed flute drifting over oasis date palms and misty Dhofar frankincense slopes.",
        scholarNote: "Played solo or paired with mountain drums in Dhofar’s emerald Khareef season, al-qasabah traces fluid pentatonic and Hijaz contours that reflect Oman’s unique South Arabian acoustic landscape."
      }
    ],
    wonder: {
      animal: "Arabian Oryx, Arabian Leopard & Green Sea Turtle (Ras Al Jinz)",
      dish: "Shuwa (Slow-Pit-Roasted Spiced Lamb in Banana Leaves), Omani Saffron Halwa & Cardamom Kahwa",
      landmark: "Nizwa Round Fortress, Wahiba Golden Sands & Jebel Akhdar Rose Terraces",
      unesco: "Aflaj Irrigation Systems of Oman, Land of Frankincense (Dhofar), Bahla Fort, Bat Tombs & Ancient City of Qalhat",
      festival: "Salalah Khareef Monsoon Festival & Muscat Heritage Nights",
      contribution: "2,000-year gravity-fed Aflaj oasis canals, stitched-plank sambuk & baghlah wooden dhows, and prized Boswellia sacra frankincense trade",
      explorerFact: "Every summer while the rest of Arabia bakes in desert heat, the Indian Ocean monsoon turns southern Oman’s Dhofar mountains bright emerald green with waterfalls, mist, and wild frankincense trees!",
      navigatorSummary: "Guarding the gateway between the Persian Gulf and the Indian Ocean, Oman blends towering jagged Hajar mountains, honey-colored sandstone forts, and turquoise wadi pools with centuries-old seafaring grace. Fragrant wisps of frankincense resin, hand-curved silver khanjar craftsmanship, and gentle warmth greet visitors from Musandam fjords to Salalah’s monsoon hills.",
      scholarNote: "Oman’s UNESCO-listed Aflaj irrigation channels—some still flowing continuously since 500 CE—distribute mountain spring water equitably to terraced date and Damascus-rose orchards using traditional sundial and star-clock shares. Beyond Omani Arabic, the southern mountains preserve endangered Modern South Arabian languages (Mehri, Jibbali, Harsusi), representing a distinct Semitic branch descended independently from ancient South Arabian tongues.",
      flagStory: "Oman’s crimson hoist band bears the white national emblem—crossed Omani swords behind a traditional curved khanjar dagger—representing proud history; horizontal bands of white (peace), red (defense of sovereignty), and green (fertile Jebel Akhdar mountains) extend to the fly."
    },
    landmarks: [
      {
        name: "Nizwa Fort & Aflaj Oasis Terraces",
        lat: 22.93,
        lon: 57.53,
        kind: "heritage",
        state: "Ad Dakhliyah",
        tagline: "Seventeenth-century massive round tower watching over silver souqs and palm canals",
        detail: "Built in 1650 atop underground spring channels, Nizwa’s 40-meter cylindrical bastion overlooks Friday livestock markets and ancient Falaj Daris waterways."
      },
      {
        name: "Jebel Shams & Jebel Akhdar (Green Mountain)",
        lat: 23.24,
        lon: 57.26,
        kind: "natural",
        state: "Ad Dakhliyah",
        tagline: "Arabia’s 1,000-meter ‘Grand Canyon’ beside terraced pink Damascus-rose villages",
        detail: "Rising above 3,000 meters in the Hajar Range, limestone gorges drop sheer into Wadi Ghul while highland villages distill fragrant rosewater every April."
      },
      {
        name: "Muscat Mutrah Corniche & Sultan Qaboos Mosque",
        lat: 23.61,
        lon: 58.59,
        kind: "city",
        state: "Muscat",
        tagline: "Whitewashed volcanic-cove harbor framed by sixteenth-century twin cliff forts",
        detail: "Traditional wooden dhows bob beneath craggy dark ophiolite cliffs along Mutrah’s incense-scented souq and serene sandstone mosques."
      },
      {
        name: "Land of Frankincense & Wadi Dawkah, Dhofar",
        lat: 17.02,
        lon: 54.09,
        kind: "culture",
        state: "Dhofar",
        tagline: "Ancient Khor Rori port and misty Boswellia sacra resin groves",
        detail: "For over 3,000 years, prized silvery Hojari frankincense harvested from Dhofar’s gnarled desert trees traveled by camel caravan and ship to Rome, India, and China."
      },
      {
        name: "Ras Al Jinz Turtle Sanctuary & Wahiba Sands",
        lat: 22.43,
        lon: 59.82,
        kind: "wildlife",
        state: "Ash Sharqiyah South",
        tagline: "Moonlit eastern beach hosting thousands of nesting endangered green sea turtles",
        detail: "On the easternmost tip of the Arabian Peninsula, female green turtles haul ashore year-round to lay eggs along golden dunes overlooking the Arabian Sea."
      }
    ]
  },

  PK: {
    endonym: "پاکستان",
    romanizedEndonym: "Pākistān",
    languageFamily: "Indo-European (Indo-Aryan & Iranian)",
    officialLanguage: "Urdu & English",
    indigenousLanguage: "Punjabi, Pashto, Sindhi, Saraiki, Balochi, Kashmiri, Shina & Brahui (Dravidian)",
    greeting: {
      native: "السلام علیکم!",
      phraseNative: "السلام علیکم! آئیے پاکستان کی ثقافت، قوالی اور ہمالیہ کی وادیوں کی سیر کریں۔",
      romanized: "Assalāmu alaykum! Āiye Pākistān kī saqāfat, qawwālī aur Himālaya kī wādiyon kī sair karein.",
      english: "Peace be upon you! Let's explore Pakistan's culture, qawwali music, and Himalayan valleys.",
      langTag: "ur-PK",
      languageName: "Urdu"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_bhairav",
    musicTrackId: "tabla_rhythm",
    instruments: [
      {
        id: "pakistani_sarangi",
        name: "Sarangi",
        family: "Bowed Sympathetic Short-Necked Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A hauntingly vocal-toned wooden fiddle shimmering with 35 sympathetic strings in Lahore’s classical salons.",
        scholarNote: "Elevated to international renown by Lahore-rooted masters like Ustad Bundu Khan and Sultan Khan, the bowed sarangi’s fingernail-stopped gut strings mirror every microtonal sigh of classical khayal, Sufi kafi, and ghazal singing."
      },
      {
        id: "pakistani_tabla",
        name: "Tabla (Punjab Gharana)",
        family: "Paired Tuned Hand Drums (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Powerfully expressive hand drums fueling Lahore’s famous Punjab Gharana and ecstatic Qawwali nights.",
        scholarNote: "Distinguished by deep, resonant bayan bass bends and bold open-handed pakhawaj-derived phrasing perfected by masters like Ustad Alla Rakha and Shaukat Hussain Khan, Pakistani tabla drives soaring Sufi devotional music."
      },
      {
        id: "pakistani_sitar",
        name: "Sitar",
        family: "Long-Necked Sympathetic Lute (Chordophone)",
        voiceType: "sitar",
        shortDesc: "A luminous carved-wood and gourd lute featured in Pakistan’s classical raga and Patiala-Sham Chaurasia schools.",
        scholarNote: "Practiced across Lahore, Karachi, and Peshawar alongside regional Pashtun rubab and Sindhi yaktaro lutes, the Pakistani concert sitar weaves intricate alap introductions into spirited jhala finales."
      }
    ],
    wonder: {
      animal: "Markhor (Spiral-Horned Mountain Goat), Snow Leopard & Indus River Dolphin",
      dish: "Lahori Karahi, Sindhi Biryani, Peshawari Chapli Kabab & Kashmiri Pink Noon Chai",
      landmark: "K2 & Karakoram Peaks, Mohenjo-daro Indus Ruins & Badshahi Mosque",
      unesco: "Archaeological Ruins at Mohenjo-daro, Taxila, Lahore Fort & Shalimar Gardens, Makli Necropolis & Takht-i-Bahi",
      festival: "Shandur Polo Festival (World's Highest Polo Pitch), Basant & Kalash Joshi Spring Festival",
      contribution: "5,000-year Indus Valley urban sanitation & brickwork (Mohenjo-daro), Qawwali Sufi devotional music (Nusrat Fateh Ali Khan), and Sialkot hand-stitched football craftsmanship",
      explorerFact: "Over 4,500 years ago, the ancient Indus city of Mohenjo-daro in Pakistan already had grid-planned brick streets, indoor toilets, and covered underground drains—and Pakistan is home to 5 of the world’s 14 mountains taller than 8,000 meters, led by mighty K2!",
      navigatorSummary: "From the turquoise glacial valleys of Hunza and Skardu where the Karakoram, Himalaya, and Hindu Kush collide down to the fertile Indus plains and Arabian Sea coast, Pakistan bridges ancient Bronze Age urbanism with glowing Mughal architecture. Painted truck art, joyous Qawwali rhythms, and warm hospitality light up bustling bazaars from Lahore to Peshawar.",
      scholarNote: "Spanning both the Indo-Aryan Indus basin and Iranian-speaking Balochistan and Khyber Pakhtunkhwa—plus the remarkable Dravidian outlier Brahui and the isolated language Burushaski of Hunza—Pakistan stands among Asia’s great linguistic crossroads. Its archaeological record traces unbroken civilization from Neolithic Mehrgarh (7000 BCE) and Mature Harappan cities through Greco-Buddhist Gandhara at Taxila to imperial Mughal artistry.",
      flagStory: "A deep emerald-green field symbolizing Pakistan’s Muslim majority and fertile plains bears a crisp white crescent (progress) and five-pointed star (light and knowledge), flanked on the hoist by a vertical white band honoring the nation’s diverse religious minorities."
    },
    landmarks: [
      {
        name: "Hunza Valley & Karakoram Glaciers (K2 Region)",
        lat: 36.32,
        lon: 74.65,
        kind: "natural",
        state: "Gilgit-Baltistan",
        tagline: "Apricot-blossom stone villages framed by 7,788-meter Rakaposhi and Ultar peaks",
        detail: "Along the historic Karakoram Highway, 700-year-old Baltit Fort watches over terraced glaciers and Burushaski-speaking mountain communities."
      },
      {
        name: "Archaeological Ruins at Mohenjo-daro",
        lat: 27.33,
        lon: 68.14,
        kind: "heritage",
        state: "Sindh",
        tagline: "2500 BCE Bronze Age Indus metropolis featuring the brick Great Bath",
        detail: "Built with standardized fired bricks, granaries, and advanced civic drainage four and a half millennia ago, Mohenjo-daro remains one of humanity’s earliest planned cities."
      },
      {
        name: "Lahore Fort, Shalimar Gardens & Badshahi Mosque",
        lat: 31.59,
        lon: 74.31,
        kind: "city",
        state: "Punjab",
        tagline: "Red-sandstone Mughal domes, mirrored Sheesh Mahal, and terraced marble fountains",
        detail: "Punjab’s cultural capital pairs seventeenth-century imperial gardens and gleaming tiled walls with lively midnight food lanes and classical Sufi shrines."
      },
      {
        name: "Taxila & Takht-i-Bahi Gandharan Sanctuaries",
        lat: 33.75,
        lon: 72.83,
        kind: "heritage",
        state: "Punjab & Khyber Pakhtunkhwa",
        tagline: "Ancient university crossroads where Greek sculpture met Buddhist art",
        detail: "Flourishing between the fifth century BCE and fifth century CE, Taxila’s carved stone stupas and monasteries linked Indian philosophy with Mediterranean aesthetics."
      },
      {
        name: "Deosai National Park (Land of Giants)",
        lat: 35.02,
        lon: 75.47,
        kind: "wildlife",
        state: "Gilgit-Baltistan",
        tagline: "4,114-meter wildflower alpine plateau protecting the rare Himalayan brown bear",
        detail: "One of Earth’s highest flat tablelands, Deosai explodes with purple gentians each summer across glacial streams home to golden marmots and ibex."
      }
    ]
  },

  PS: {
    endonym: "فلسطين",
    romanizedEndonym: "Filasṭīn",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Palestinian Levantine Arabic",
    greeting: {
      native: "أهلاً وسهلاً!",
      phraseNative: "أهلاً وسهلاً! تعالوا نتعرف على التطريز والزيتون وموسيقى فلسطين العريقة.",
      romanized: "Ahlan wa sahlan! Ta‘ālū nata‘arraf ‘alā al-taṭrīz wal-zaytūn wa mūsīqā Filasṭīn al-‘arīqah.",
      english: "Welcome! Come discover the embroidery, olive groves, and rich music of Palestine.",
      langTag: "ar-PS",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "palestinian_oud",
        name: "Palestinian Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "An expressive cedar-and-walnut lute carrying Palestine’s soulful classical maqamat and folk ballads.",
        scholarNote: "Championing intimate solo and ensemble virtuosity—exemplified internationally by Ramallah’s Trio Joubran and Edward Said National Conservatory musicians—the Palestinian oud weaves poetic Maqam Bayati, Saba, and Hijaz narratives."
      },
      {
        id: "yarghul",
        name: "Yarghul & Shabbabah (Reed Flute)",
        family: "Double-Pipe Reed Clarinet & Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A joyful circular-breathed twin-reed wind instrument energizing village dabke line dances.",
        scholarNote: "Combining a melody bamboo pipe with a longer droning companion tube, the Palestinian yarghul (and sister mijwiz) drives wedding processions and communal Dal’ona and Zareef al-Tool folk dances across hillside terraces."
      },
      {
        id: "palestinian_darbuka",
        name: "Darbuka (Tablah)",
        family: "Goblet Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A ringing clay-or-metal goblet drum anchoring festive dabke stomps and olive-harvest celebrations.",
        scholarNote: "Accompanying women’s call-and-response mahaaha and men’s zajal poetry duels, Palestinian darbuka players drive energetic Saidi and Baladi meters with crisp syncopated rolls."
      }
    ],
    wonder: {
      animal: "Palestine Sunbird (Iridescent Blue-Green Hummingbird-Sized Songbird) & Mountain Gazelle",
      dish: "Musakhan (Sumac-Spiced Roast Chicken on Taboon Flatbread), Maqluba Upside-Down Rice & Nablus Knafeh",
      landmark: "Bethlehem Church of the Nativity, Battir Ancient Stone Terraces & Tell es-Sultan (Jericho)",
      unesco: "Church of the Nativity (Bethlehem), Land of Olives and Vines (Battir), Hebron Old Town, Ancient Jericho & Saint Hilarion Monastery",
      festival: "Autumn Olive Harvest Season (Qataf al-Zaytoun) & Ramallah Contemporary Dance & Music Gatherings",
      contribution: "UNESCO-inscribed Tatreez cross-stitch embroidery encoding village stories, olive-oil Nablus soap craft, and 10,000-year dry-stone spring terracing",
      explorerFact: "Ancient Jericho (Tell es-Sultan) in Palestine is one of the oldest walled towns ever built by humans—its round stone tower and mudbrick walls were constructed over 10,000 years ago, thousands of years before the Egyptian pyramids!",
      navigatorSummary: "Across terraced limestone hills blanketed in ancient silver-green olive trees—some over a thousand years old—and down into the sunlit Jordan Valley oasis of Jericho, Palestine sustains deep craft traditions. Hand-stitched crimson Tatreez embroidery, turquoise Hebron blown glass, sweet Nablus cheese knafeh, and joyous dabke dances embody resilient cultural artistry.",
      scholarNote: "Palestinian material heritage spans from Pre-Pottery Neolithic Tell es-Sultan (c. 9000 BCE) through Umayyad mosaic palaces (Hisham’s Palace) and Mamluk limestone souqs. UNESCO recognizes Palestinian Tatreez embroidery—where distinct geometric cypress, star, and rose stitch patterns signify specific hometowns from Ramallah to Hebron and Gaza—and Hikaye oral storytelling as living world heritage.",
      flagStory: "Three equal horizontal stripes of black, white, and green are joined at the hoist by a bold crimson triangle—uniting classic Pan-Arab colors honoring historic Levantine dynasties, peace, fertile olive hills, and steadfast heritage."
    },
    landmarks: [
      {
        name: "Ancient Jericho (Tell es-Sultan) & Hisham's Palace",
        lat: 31.87,
        lon: 35.44,
        kind: "heritage",
        state: "West Bank",
        tagline: "10,000-year Neolithic oasis mound beside Umayyad Tree of Life floor mosaics",
        detail: "Fed by perennial Ein es-Sultan spring below sea level, Jericho preserves humanity’s earliest stone defensive tower alongside eighth-century carved stucco arches."
      },
      {
        name: "Bethlehem Church of the Nativity & Star Street",
        lat: 31.70,
        lon: 35.21,
        kind: "heritage",
        state: "West Bank",
        tagline: "Fourth-century basilica and hillside artisan workshops carving olive wood and mother-of-pearl",
        detail: "One of the oldest continuously used churches in the world crowns Bethlehem’s golden limestone ridge along the ancient Pilgrimage Route."
      },
      {
        name: "Battir Terraces (Land of Olives and Vines)",
        lat: 31.71,
        lon: 35.15,
        kind: "natural",
        state: "West Bank",
        tagline: "Millennia-old dry-stone hillside gardens irrigated by shared Roman-era spring canals",
        detail: "Eight village clans still take turns channeling sparkling mountain spring water through terraced stone pools to nourish heirloom eggplants, figs, and gnarled olive trees."
      },
      {
        name: "Old City of Nablus & Historic Soap Houses",
        lat: 32.22,
        lon: 35.26,
        kind: "culture",
        state: "West Bank",
        tagline: "Vaulted stone souqs famous for pure olive-oil soap towers and warm golden knafeh",
        detail: "Nestled between Mount Ebal and Mount Gerizim, centuries-old masbaneh workshops cure hand-stamped cubes of white Nabulsi soap beside bustling pastry ovens."
      },
      {
        name: "Historic Hebron & Wadi Qelt Wildlife Cliffs",
        lat: 31.52,
        lon: 35.11,
        kind: "culture",
        state: "West Bank",
        tagline: "Medieval Mamluk stone bazaar celebrated for cobalt hand-blown glass and ceramic art",
        detail: "Artisan furnaces in Hebron still shape glowing recycled glass into jewel-toned lamps and hand-painted turquoise pottery patterns passed down for centuries."
      }
    ]
  },

  PH: {
    endonym: "Pilipinas",
    romanizedEndonym: "Pilipinas",
    languageFamily: "Austronesian",
    officialLanguage: "Filipino (Tagalog) & English",
    indigenousLanguage: "Tagalog, Cebuano, Ilocano, Hiligaynon, Bikol, Waray, Maranao, Tausug & 180+ Philippine languages",
    greeting: {
      native: "Mabuhay!",
      phraseNative: "Mabuhay! Halina't tuklasin ang makulay na kultura at musika ng Pilipinas.",
      romanized: "Mabuhay! Halina't tuklasin ang makulay na kultura at musika ng Pilipinas.",
      english: "Long live / Welcome! Come discover the vibrant culture and music of the Philippines.",
      langTag: "fil-PH",
      languageName: "Filipino (Tagalog)"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "slendro",
    musicTrackId: "gamelan_indonesia",
    instruments: [
      {
        id: "kulintang",
        name: "Kulintang",
        family: "Horizontal Row of Eight Bossed Brass Gongs (Idiophone)",
        voiceType: "gamelan",
        shortDesc: "Mindanao’s brilliant eight-gong bronze chime rack sparking rapid, rhythmic musical dialogues.",
        scholarNote: "At the center of Maguindanaon, Maranao, and Tausug gong ensembles alongside deep agung kettle-gongs, gandingan chimes, and dabakan goblet drums, the Philippine kulintang improvises interlocking rhythmic modes like duyug, sinulog, and tidtu."
      },
      {
        id: "kudyapi",
        name: "Kudyapi",
        family: "Two-String Boat-Shaped Carved Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A slender, crocodile-or-bird-carved wooden boat lute strumming hypnotic drone melodies in Mindanao and Palawan.",
        scholarNote: "Played by Maranao, Maguindanaon, T’boli, and Palawan highland masters with beeswax-mounted movable frets along a single melody string beside an open drone string, the kudyapi evokes rushing rivers, courtship poems, and rainforest birdsong."
      },
      {
        id: "tongali",
        name: "Tongali (Kalinga Nose Flute)",
        family: "End-Blown Bamboo Nose Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A gentle, breathy bamboo flute from Luzon’s Cordillera highlands played softly through one nostril.",
        scholarNote: "Crafted from slender mountain bamboo by Kalinga and Bontoc artisans alongside flat gangsa bronze gongs, the tongali murmurs quiet evening meditations through terraced rice valleys."
      }
    ],
    wonder: {
      animal: "Philippine Tarsier, Philippine Eagle & Pawikan Sea Turtle",
      dish: "Chicken & Pork Adobo, Tangy Tamarind Sinigang, Crispy Lechon & Halo-Halo Shaved Ice",
      landmark: "Ifugao Banaue & Batad Rice Terraces, Chocolate Hills & Puerto Princesa Underground River",
      unesco: "Rice Terraces of the Philippine Cordilleras, Historic City of Vigan, Tubbataha Reefs & Puerto Princesa Subterranean River",
      festival: "Sinulog (Cebu), Ati-Atihan (Kalibo) & Giant Christmas Parol Lantern Festival (Pampanga)",
      contribution: "2,000-year hand-carved Ifugao mountain irrigation terraces, radiant piña pineapple-fiber weaving, jeepney folk art, and bayanihan communal house-moving spirit",
      explorerFact: "The Philippines is made of 7,641 tropical islands—and on Bohol lives the tiny Philippine tarsier, a primate no bigger than your fist whose eyes are so huge that each eyeball is actually heavier than its entire brain!",
      navigatorSummary: "Scattering 7,641 emerald volcanic islands and coral lagoons across the western Pacific, the Philippines radiates joyous hospitality, choral harmony, and deep island resilience. From 2,000-year amphitheater rice terraces carved into misty Luzon clouds to glowing turquoise lagoons in Palawan and brass kulintang celebrations in Mindanao, artistry blossoms everywhere.",
      scholarNote: "Speaking over 180 Austronesian languages anchored by maritime seafaring roots, the archipelago wove indigenous Malayo-Polynesian gong traditions, Mindanao sultanate craftsmanship, and three centuries of Pacific Galleon trade between Manila and Acapulco into a uniquely syncretic island civilization. Its Verde Island Passage holds the highest concentration of marine shorefish species documented anywhere on Earth.",
      flagStory: "Two equal horizontal bands of royal blue (peace, truth, and justice) and scarlet red (patriotism and valor) meet a pure white hoist triangle (equality) holding three golden five-pointed stars (Luzon, Visayas, Mindanao) around an eight-ray golden sun honoring the eight provinces that sparked the 1896 independence revolution."
    },
    landmarks: [
      {
        name: "Batad & Banaue Rice Terraces (Cordilleras)",
        lat: 16.93,
        lon: 121.14,
        kind: "heritage",
        state: "Ifugao",
        tagline: "2,000-year hand-built stone amphitheater stairways carved into cloud forests",
        detail: "Fed by communal muyong mountaintop watersheds conserved by Ifugao elders, these soaring terraced walls sustain heirloom highland rice varieties."
      },
      {
        name: "Puerto Princesa Subterranean River & El Nido",
        lat: 10.17,
        lon: 118.92,
        kind: "natural",
        state: "Palawan",
        tagline: "8.2-kilometer navigable limestone cave river flowing straight into the South China Sea",
        detail: "Stalactite-vaulted cathedral caverns wind beneath karst peaks and coastal rainforests sheltering Palawan peacock-pheasants and turquoise marine coves."
      },
      {
        name: "Chocolate Hills & Tarsier Sanctuary, Bohol",
        lat: 9.83,
        lon: 124.14,
        kind: "wildlife",
        state: "Bohol",
        tagline: "Over 1,260 symmetrical limestone domes beside tiny wide-eyed forest tarsiers",
        detail: "Grass-covered karst mounds turn warm cocoa-brown during the dry season near shaded woodland reserves safeguarding nocturnal Philippine tarsiers."
      },
      {
        name: "Historic City of Vigan & Intramuros",
        lat: 17.57,
        lon: 120.39,
        kind: "heritage",
        state: "Ilocos Sur",
        tagline: "Cobblestone streets lined with capiz-shell bahay na bato mansions",
        detail: "Fusing Filipino timber carpentry, Chinese tilework, and Spanish arcades, Vigan’s Calle Crisologo glows at dusk with horse-drawn kalesas and handloom Abel weaving."
      },
      {
        name: "Mayon Volcano & Bicol Peninsula",
        lat: 13.26,
        lon: 123.69,
        kind: "natural",
        state: "Albay",
        tagline: "Earth’s most nearly perfect symmetrical volcanic cone rising 2,462 meters",
        detail: "Towering dramatically above lush abaca-fiber farms and coastal Cagsawa ruins, Mayon embodies the fiery majesty of the Pacific Ring of Fire."
      }
    ]
  },

  QA: {
    endonym: "قطر",
    romanizedEndonym: "Qaṭar",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Qatari Gulf Arabic",
    greeting: {
      native: "يا هلا! مرحباً!",
      phraseNative: "يا هلا بكم في قطر! لنتعرف على العمارة والتراث البحري والموسيقى القطرية.",
      romanized: "Yā halā bikum fī Qaṭar! Li-nata‘arraf ‘alā al-‘imārah wal-turāth al-baḥrī wal-mūsīqā al-Qaṭariyyah.",
      english: "Warm welcome to Qatar! Let's discover Qatari architecture, maritime heritage, and music.",
      langTag: "ar-QA",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "darbuka_middle_east",
    instruments: [
      {
        id: "qatari_mirwas",
        name: "Mirwas & Tabl Al-Bahri",
        family: "Double-Headed Maritime Hand Drums (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "Rhythmic sea-voyaging drums anchoring Qatar’s pearl-divers’ Fijri songs and festive Ardah dances.",
        scholarNote: "Led by solo nahham singers aboard teakwood sambuk pearling vessels and celebrated today along Doha’s Corniche, Qatari mirwas drummers and brass tus cymbals sustain urgent interlocking grooves during sail-hoisting and Ardah sword choruses."
      },
      {
        id: "qatari_oud",
        name: "Gulf Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A warm, resonant Arabian lute heard across Souq Waqif evening salons and Katara concerts.",
        scholarNote: "Supporting Qatari poetic traditions from Bedouin Nabati verse to classical Khaleeji Sawt suites, the Gulf oud blends lyrical Bayati and Rast phrasing with subtle rhythmic pauses."
      },
      {
        id: "qatari_ney",
        name: "Ney",
        family: "End-Blown Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A contemplative cane flute drifting over desert breezes and contemporary Qatari chamber music.",
        scholarNote: "Played alongside oud and frame drums at Katara Cultural Village and traditional majlis gatherings, the ney lends airy modal depth to classical Arabic poetic recitations."
      }
    ],
    wonder: {
      animal: "Arabian Oryx, Whale Shark (Al Shaheen Waters) & Peregrine Falcon",
      dish: "Machboos Spiced Lamb & Rice, Madrouba Savory Porridge & Luqaimat Date-Syrup Dumplings",
      landmark: "Museum of Islamic Art, Al Zubarah Desert Fort & Khor Al Adaid Inland Sea",
      unesco: "Al Zubarah Archaeological Site & Al-Sadu / Falconry Intangible Heritage",
      festival: "Katara Traditional Dhow Festival & Souq Waqif Spring Cultural Season",
      contribution: "Desert-rose crystallized architectural vision (National Museum of Qatar), Gulf pearl-trading heritage, and global Islamic art preservation",
      explorerFact: "At Khor Al Adaid in southern Qatar, towering golden desert sand dunes march straight into a crystal-blue tidal ‘Inland Sea’—one of the very few places on Earth where the ocean reaches deep into giant dunes!",
      navigatorSummary: "Jutting gracefully north into the turquoise waters of the Persian Gulf, Qatar pairs bold contemporary museums inspired by desert-rose crystals and Islamic geometry with restored limestone merchant towns, falconry souqs, and serene coastal mangroves.",
      scholarNote: "Archaeological remains at Al Zubarah reveal a thriving eighteenth-century fortified pearling and Indian Ocean trading metropolis preserved intact beneath windblown desert sands. Across Qatar’s arid limestone peninsula, traditional majlis hospitality, Nabati oral poetry, and wooden dhow navigation connect modern Doha with millennia of Gulf seafaring.",
      flagStory: "Distinctive worldwide for its rich burgundy-maroon hue (Al-Adaam—historically obtained from purple murex shellfish dye harvested along Qatari coasts), Qatar’s flag joins a white hoist band along a nine-pointed serrated border commemorating Qatar as the ninth member of the Gulf’s historic reconciled emirates."
    },
    landmarks: [
      {
        name: "Museum of Islamic Art & Souq Waqif, Doha",
        lat: 25.29,
        lon: 51.54,
        kind: "city",
        state: "Ad Dawhah",
        tagline: "I. M. Pei’s limestone geometric sanctuary beside Doha’s centuries-old spice souq",
        detail: "Spanning 1,400 years of illuminated manuscripts, astrolabes, and ceramics across Doha Bay, the museum sits steps from vibrant falconry and textile alleys."
      },
      {
        name: "Al Zubarah Archaeological Site",
        lat: 25.98,
        lon: 51.03,
        kind: "heritage",
        state: "Ash Shamāl",
        tagline: "Eighteenth-century walled pearl-trading metropolis preserved beneath coastal sands",
        detail: "Excavated courtyard palaces, date-syrup madbasa presses, and a square 1938 desert fort reveal how Gulf merchants traded pearls across three oceans."
      },
      {
        name: "Khor Al Adaid (The Inland Sea)",
        lat: 24.66,
        lon: 51.28,
        kind: "natural",
        state: "Al Wakrah",
        tagline: "Tidal turquoise lagoon encircled by 40-meter singing desert dunes",
        detail: "Accessible only across shifting sand ridges, this UNESCO-recognized natural reserve hosts ospreys, desert gazelles, and dramatic sunrise dune reflections."
      },
      {
        name: "Al Thakira Mangroves & Purple Island",
        lat: 25.73,
        lon: 51.52,
        kind: "wildlife",
        state: "Al Khawr",
        tagline: "Lush salt-tolerant Avicennia marina forest and ancient purple-dye shellfish site",
        detail: "Kayakers paddle past herons and winter flamingos through winding emerald tidal channels beside Jazirat Bin Ghannam, where Kassite dye workshops operated 3,300 years ago."
      },
      {
        name: "Katara Cultural Village & National Museum",
        lat: 25.35,
        lon: 51.51,
        kind: "culture",
        state: "Ad Dawhah",
        tagline: "Amphitheater, mosaic-tiled mosques, and interlocking desert-rose gallery pavilions",
        detail: "Jean Nouvel’s sculptural desert-rose museum wraps around Sheikh Abdullah bin Jassim Al-Thani’s restored historic palace, chronicling Qatar’s ecological and human journey."
      }
    ]
  },

  SA: {
    endonym: "المملكة العربية السعودية",
    romanizedEndonym: "Al-Mamlakah al-ʻArabīyah as-Suʻūdīyah",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Najdi, Hejazi & Gulf Arabic (with Faifi & Mehri southern linguistic heritage)",
    greeting: {
      native: "السلام عليكم! أهلاً وسهلاً!",
      phraseNative: "السلام عليكم! أهلاً بكم في السعودية لنستكشف واحاتها وموسيقى العود والربابة.",
      romanized: "As-salāmu ‘alaykum! Ahlan bikum fī as-Su‘ūdiyyah li-nastakshif wāḥātihā wa mūsīqā al-‘ūd wal-rabābah.",
      english: "Peace be upon you! Welcome to Saudi Arabia to explore its oases and oud and rababa music.",
      langTag: "ar-SA",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "saudi_oud",
        name: "Arabian Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A resonant five- or six-course wooden lute powering Hejazi Danah melodies and Najdi Samri nights.",
        scholarNote: "Rooted in Arabia’s storied vocal-lute heritage—from Jeddah’s sparkling Hejazi Majrur suites to Riyadh’s legendary performers such as Talal Maddah and Mohammed Abdu—the Saudi oud weaves radiant Hijaz and Saba phrases across syncopated Khaleeji cycles."
      },
      {
        id: "saudi_rebab",
        name: "Desert Rababa",
        family: "Single-String Bowed Frame Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A soulful horsehair desert fiddle accompanying ancient Nabati Bedouin oral epics beneath starry skies.",
        scholarNote: "Passed down across Najd and northern Arabian steppes, the rectangular goatskin rababa underscores dramatic recitations of camel caravans, desert rains, and tribal generosity."
      },
      {
        id: "saudi_tar_mirwas",
        name: "Tar & Mirwas Percussion",
        family: "Frame Drums & Hand Drums (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "Rows of warm-heated circular drums driving Saudi Arabia’s iconic UNESCO-listed Alardah ceremonial dance.",
        scholarNote: "In Najdi Alardah al-Najdiyah and Asir highland Khatwah dances, wide shallow tar frame drums and deep cylindrical drums unite choral poetry, rhythmic sword choreography, and joyful community solidarity."
      }
    ],
    wonder: {
      animal: "Arabian Oryx, Arabian Leopard & Red Sea Hawksbill Turtle",
      dish: "Kabsa (Fragrant Spiced Rice & Slow-Roasted Lamb), Jareesh Wheat Porridge & Sukkari Oasis Dates",
      landmark: "Hegra (AlUla) Nabataean Tombs, At-Turaif Diriyah & Edge of the World Escarpment",
      unesco: "Hegra Archaeological Site (AlUla), At-Turaif in Diriyah, Historic Jeddah (Al-Balad), Al-Ahsa Oasis, Rock Art in Hail & Uruq Bani Ma'arid",
      festival: "Janadriyah National Heritage Festival, AlUla Winter at Tantora & Souq Okaz Poetry Fair",
      contribution: "Classical Arabic language & poetry (Mu’allaqat), Arabian horse breeding, coral-stone Red Sea roshan cooling lattices, and centuries of hospitality along ancient incense roads",
      explorerFact: "Saudi Arabia’s Rub’ al Khali—the ‘Empty Quarter’—is the largest continuous sand desert in the entire world, stretching across more than 650,000 square kilometers with towering crimson dunes reaching 250 meters high!",
      navigatorSummary: "Spanning the vast heart of the Arabian Peninsula from coral-walled Red Sea ports and misty Asir cedar highlands to golden incense-route canyons at AlUla and Al-Ahsa’s 2.5 million date palms, Saudi Arabia bridges monumental heritage with dynamic transformation. Spiced golden cardamom coffee (qahwa) and warm hospitality welcome guests across every oasis.",
      scholarNote: "Covering over four-fifths of the Arabian Plate, Saudi Arabia encompasses Neolithic rock-art complexes in Hail (9000 BCE), monumental Nabataean stone facades at Hegra, and the sacred sanctuaries of Makkah and Madinah—the birthplace of Islam and classical Arabic prose. Distinctive regional crafts include UNESCO-inscribed Al-Qatt Al-Asiri geometric interior wall painting created exclusively by women artists of the southern Asir highlands.",
      flagStory: "A deep emerald-green banner honors Islamic civilization and verdant desert oases, inscribed in crisp white Thuluth calligraphy with the Shahada declaration of faith above a gleaming horizontal white sword symbolizing justice and uprightness."
    },
    landmarks: [
      {
        name: "Hegra (Madain Salih) & AlUla Canyons",
        lat: 26.79,
        lon: 37.95,
        kind: "heritage",
        state: "Al Madinah",
        tagline: "Over 110 monumental Nabataean rock-cut tombs amid golden desert monoliths",
        detail: "Along the ancient frankincense caravan highway, Qasr al-Farid rises cleanly out of a single four-story sandstone boulder beside ancient Dadanite and Lihyanite inscriptions."
      },
      {
        name: "At-Turaif District, Diriyah (Riyadh)",
        lat: 24.73,
        lon: 46.57,
        kind: "heritage",
        state: "Ar Riyad",
        tagline: "Fifteenth-century sculpted Najdi mudbrick citadel overlooking Wadi Hanifah",
        detail: "Triangular ventilation openings, palm-trunk ceilings, and stepped adobe battlements showcase sustainable central Arabian architecture on Riyadh’s verdant oasis rim."
      },
      {
        name: "Historic Jeddah (Al-Balad)",
        lat: 21.49,
        lon: 39.19,
        kind: "city",
        state: "Makkah",
        tagline: "Red Sea coral-stone merchant towers adorned with carved teak roshan balconies",
        detail: "Serving for over a millennium as the Indian Ocean gateway to Makkah, Al-Balad’s multi-story coral-block houses capture sea breezes through latticed wooden bay windows."
      },
      {
        name: "Al-Ahsa Oasis & Edge of the World",
        lat: 25.38,
        lon: 49.59,
        kind: "natural",
        state: "Ash Sharqiyah",
        tagline: "World’s largest natural palm oasis fed by artesian springs and limestone caves",
        detail: "Over 2.5 million date palms shade ancient irrigation canals, Qarah mountain rock labyrinths, and Neolithic settlement traces in Eastern Arabia."
      },
      {
        name: "Rijal Almaa & Asir Highland Terraces",
        lat: 18.21,
        lon: 42.27,
        kind: "culture",
        state: "Asir",
        tagline: "Multi-story dark-basalt mountain fortress village glowing with Al-Qatt murals",
        detail: "High in the cool juniper-covered Sarawat mountains where hamadryas baboons roam, quartz-trimmed stone houses display dazzling women-painted geometric frescoes."
      }
    ]
  },

  SG: {
    endonym: "Singapura / 新加坡 / சிங்கப்பூர்",
    romanizedEndonym: "Singapura / Xīnjiāpō / Ciṅkappūr",
    languageFamily: "Austronesian, Sino-Tibetan & Dravidian",
    officialLanguage: "Malay (National), Mandarin, Tamil & English",
    indigenousLanguage: "Malay (with Hokkien, Teochew, Cantonese, Tamil & Kristang heritage tongues)",
    greeting: {
      native: "Selamat datang! 你好!",
      phraseNative: "Selamat datang! 欢迎一起探索新加坡的多元文化与音乐！",
      romanized: "Selamat datang! Huānyíng yīqǐ tànsuǒ Xīnjiāpō de duōyuán wénhuà yǔ yīnyuè!",
      english: "Welcome! Come explore Singapore's multicultural heritage and music together!",
      langTag: "zh-SG",
      languageName: "Mandarin & Malay"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "chinese_pentatonic",
    musicTrackId: "guzheng_china",
    instruments: [
      {
        id: "sg_guzheng",
        name: "Guzheng",
        family: "21-String Bridged Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "A luminous Chinese floor zither celebrated in Singapore’s vibrant Chinese orchestras and fusion stages.",
        scholarNote: "Pioneered locally by the Singapore Chinese Orchestra (SCO) alongside Nanyang-style compositions blending Hokkien, Teochew, and Malay joget rhythms, the guzheng pairs crisp East Asian pentatonic shimmer with Southeast Asian coastal warmth."
      },
      {
        id: "sg_erhu",
        name: "Erhu",
        family: "Two-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "A singing two-string fiddle bridging Cantonese street-opera heritage and Esplanade chamber halls.",
        scholarNote: "Frequently joined in Singaporean cross-cultural ensembles with Malay kompang drums and Carnatic tabla, the erhu voices nostalgic Straits melodies and contemporary Nanyang symphonic works."
      },
      {
        id: "sg_dizi",
        name: "Dizi",
        family: "Membrane Transverse Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A bright bamboo flute whose airy resonance dances across Singapore’s gardens and Mid-Autumn concerts.",
        scholarNote: "Carrying centuries of southern Chinese Nanyin and Teochew silk-and-bamboo heritage brought by early maritime settlers, the dizi thrives in Singapore’s youth ensembles and festival lantern showcases."
      }
    ],
    wonder: {
      animal: "Smooth-Coated Otter, Oriental Pied Hornbill & Banded Leaf Monkey",
      dish: "Hainanese Chicken Rice, Katong Laksa, Chili Crab & Kaya Butter Toast with Kopi",
      landmark: "Gardens by the Bay Supertrees, Singapore Botanic Gardens & Kampong Glam",
      unesco: "Singapore Botanic Gardens (1859 Orchid Sanctuary) & Hawker Culture (Intangible Heritage)",
      festival: "Lunar New Year Chingay Parade, Deepavali in Little India & Hari Raya Geylang Serai",
      contribution: "Biophilic ‘City in Nature’ vertical-garden urbanism, UNESCO-inscribed communal Hawker Center culinary democracy, and Peranakan Straits porcelain & beaded craft",
      explorerFact: "Wild families of playful smooth-coated otters actually live right in the heart of futuristic downtown Singapore—swimming under skyscraper bridges—and Singapore’s UNESCO-listed Botanic Gardens sits right beside its bustling shopping district!",
      navigatorSummary: "Anchored at the southern tip of the Malay Peninsula where ships from across Earth converge, Singapore turns a compact tropical island into a luminous ‘City in Nature.’ Within a single afternoon stroll you can savor smoky hawker satay in Chinatown, incense-filled Hindu gopurams in Little India, gilded Kampong Glam mosques, and mist-shrouded cloud-forest domes.",
      scholarNote: "Known in fourteenth-century Malay chronicles as Temasek and Singapura (‘Lion City’), Singapore weaves indigenous Austronesian Malay, southern Sinitic (Hokkien, Teochew, Cantonese, Mandarin), Dravidian Tamil, and English into one of the world’s most seamlessly multilingual urban societies. Its pioneering ecological corridors—linking Bukit Timah’s primary rainforest hill to restored mangrove wetlands—pioneered biophilic tropical architecture worldwide.",
      flagStory: "Equal horizontal bands of crimson red (universal brotherhood and equality) and crisp white (purity and virtue) feature a white waxing crescent symbolizing a young rising nation alongside five white stars representing democracy, peace, progress, justice, and equality."
    },
    landmarks: [
      {
        name: "Gardens by the Bay & Marina Waterfront",
        lat: 1.28,
        lon: 103.86,
        kind: "city",
        state: "Central Singapore",
        tagline: "Solar-powered vertical garden Supertrees and glass Cloud Forest mountain dome",
        detail: "Harvesting rainwater and solar energy to cool giant glass conservatories, 50-meter botanical sculptures weave living ferns and orchids straight into Singapore’s skyline."
      },
      {
        name: "Singapore Botanic Gardens & National Orchid Garden",
        lat: 1.31,
        lon: 103.82,
        kind: "heritage",
        state: "Central Singapore",
        tagline: "1859 tropical botanical treasure housing over 1,000 orchid species and hybrids",
        detail: "Asia’s first UNESCO World Heritage botanic garden sparked Southeast Asia’s rubber botanical research and preserves a patch of untouched original island rainforest."
      },
      {
        name: "Kampong Glam, Chinatown & Little India",
        lat: 1.30,
        lon: 103.86,
        kind: "culture",
        state: "Central Singapore",
        tagline: "Pastel Peranakan shophouses, golden Sultan Mosque, and UNESCO hawker halls",
        detail: "Within walking distance of one another, historic ethnic quarters celebrate Malay batik, Chinese clan temples, Tamil jasmine garlands, and affordable Michelin-honored street fare."
      },
      {
        name: "Bukit Timah Primary Rainforest Reserve",
        lat: 1.35,
        lon: 103.78,
        kind: "natural",
        state: "Central Singapore",
        tagline: "Ancient dipterocarp hill holding more tree species than all of North America",
        detail: "Covering Singapore’s highest natural summit at 163 meters, this precious lowland rainforest shelters colugos, pangolins, and towering 40-meter shorea trees."
      },
      {
        name: "Sungei Buloh Wetland Reserve",
        lat: 1.42,
        lon: 103.75,
        kind: "wildlife",
        state: "North West",
        tagline: "Tidal mangrove boardwalks sheltering mudskippers, monitor lizards, and migratory shorebirds",
        detail: "Along the East Asian–Australasian Flyway on Singapore’s northwestern shore, coastal mudflats offer sanctuary to thousands of plovers, herons, and estuarine wildlife."
      }
    ]
  },

  KR: {
    endonym: "대한민국",
    romanizedEndonym: "Daehanminguk",
    languageFamily: "Koreanic",
    officialLanguage: "Korean",
    indigenousLanguage: "Korean (with UNESCO-endangered Jeju Island language)",
    greeting: {
      native: "안녕하세요!",
      phraseNative: "안녕하세요! 한국의 아름다운 가야금 선율과 문화를 함께 만나보세요.",
      romanized: "Annyeonghaseyo! Hangug-ui areumdaun gayageum seonyul-gwa munhwareul hamkke mannaboseyo.",
      english: "Hello! Come experience Korea's resonant gayageum melodies and vibrant culture together.",
      langTag: "ko-KR",
      languageName: "Korean"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "korean_pyeongjo",
    musicTrackId: "gayageum_korea",
    instruments: [
      {
        id: "gayageum",
        name: "Gayageum",
        family: "12-String Plucked Silk Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "Korea’s beloved paulownia zither plucked with bare fingers for warm, expressive left-hand vibrato.",
        scholarNote: "Attributed to sixth-century Gaya Kingdom master Ureuk and central to solo sanjo (‘scattered melodies’) improvisation, the Korean gayageum uses twelve movable anjok goose-foot bridges so deep left-hand string presses shape Korea’s signature dramatic vibrato (nonghyeon)."
      },
      {
        id: "janggu",
        name: "Janggu",
        family: "Double-Headed Hourglass Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "An hourglass paulownia drum pairing resonant left-palm thumps with crisp right-hand bamboo strokes.",
        scholarNote: "The beating heart of Korean gugak—from exhilarating Samulnori percussion quartets to subtle pansori storytelling—the janggu outlines triple-pulsed rhythmic cycles (jangdan) such as Jinyangjo, Jungmori, and Hwimori."
      },
      {
        id: "daegeum",
        name: "Daegeum",
        family: "Large Membrane Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A stately twin-jointed bamboo flute whose vibrating reed membrane creates a dramatic, soulful buzz.",
        scholarNote: "Carved from rare ssanggoljuk double-grooved bamboo and fitted with a thin reed cheong membrane, the daegeum produces soaring overblown brilliance in royal court Sujecheon suites and haunting folk solos."
      }
    ],
    wonder: {
      animal: "Korean Magpie, Asiatic Black Bear (Jirisan) & Jeju Volcanic Pony",
      dish: "Bibimbap Colorful Rice Bowl, Fermented Kimchi Jjigae, Bulgogi & Crispy Seafood Pajeon",
      landmark: "Gyeongbokgung Royal Palace, Seongsan Ilchulbong Volcanic Crater & Bulguksa Temple",
      unesco: "Changdeokgung Palace, Bulguksa & Seokguram Grotto, Hwaseong Fortress, Jeju Volcanic Island & Lava Tubes, and Gyeongju Historic Areas",
      festival: "Chuseok Autumn Harvest Moon, Jinju Namgang Floating Lanterns & Andong Mask Dance",
      contribution: "Scientific Hangul alphabet (1443), world’s oldest surviving metal movable-type book (Jikji, 1377), jade Goryeo celadon, and contemporary cinema, design & semiconductors",
      explorerFact: "King Sejong’s scholars invented Korea’s Hangul alphabet in 1443 with pure genius: every consonant’s shape literally draws a picture of how your tongue, teeth, or lips move when you pronounce that sound!",
      navigatorSummary: "Sculpted across granite ridges, misty mountain temples, and thousands of southern coastal islands, South Korea balances quiet Joseon hanok courtyards with electrifying contemporary creativity. From Jeju’s women haenyeo free-divers to Seoul’s midnight food markets and ancient Silla royal tombs in Gyeongju, tradition energizes innovation at every turn.",
      scholarNote: "Koreanic forms a primary language family of Northeast Asia, enriched by Jeju’s distinct island speech and unified by the 1443 Hunminjeongeum phonetic script. Traditional Korean music (gugak) contrasts stately aristocrat jeongak with visceral folk artistry—UNESCO-inscribed Pansori epic vocal theater, Nongak community percussion, and ecstatic solo sanjo.",
      flagStory: "The Taegeukgi centers a crimson-and-cobalt Taegeuk spiral symbolizing cosmic balance between opposing creative forces on a pure white field of peace, framed by four black trigrams representing heaven (geon), earth (gon), water (gam), and fire (ri)."
    },
    landmarks: [
      {
        name: "Gyeongbokgung, Bukchon Hanok & Namsan, Seoul",
        lat: 37.58,
        lon: 126.98,
        kind: "city",
        state: "Seoul",
        tagline: "1395 Joseon timber palaces framed by granite Bukhansan peaks and neon boulevards",
        detail: "Six centuries of painted dancheong eaves and tiled courtyard alleys stand steps away from museums, high-speed rail hubs, and lively night markets."
      },
      {
        name: "Gyeongju Bulguksa Temple & Seokguram Grotto",
        lat: 35.79,
        lon: 129.33,
        kind: "heritage",
        state: "Gyeongsangbuk-do",
        tagline: "‘Museum without walls’ preserving the thousand-year golden Silla capital",
        detail: "Grassy royal tumuli, the seventh-century Cheomseongdae stone observatory, and Seokguram’s serene granite Buddha overlooking the East Sea testify to Silla mastery."
      },
      {
        name: "Jeju Volcanic Island, Hallasan & Seongsan Sunrise Peak",
        lat: 33.36,
        lon: 126.53,
        kind: "natural",
        state: "Jeju",
        tagline: "Basalt tuff-cone crater, giant lava tubes, and UNESCO haenyeo women free-divers",
        detail: "Formed by volcanic eruptions off Korea’s southern coast, Jeju pairs 1,947-meter Mount Hallasan with subterranean Manjanggul caves and century-old marine diving guilds."
      },
      {
        name: "Seoraksan National Park",
        lat: 38.12,
        lon: 128.46,
        kind: "wildlife",
        state: "Gangwon-do",
        tagline: "Jagged granite spires glowing scarlet in autumn and sheltering endangered long-tailed gorals",
        detail: "Ulsanbawi’s six sheer granite crags tower above crystal waterfalls, ancient Sinheungsa bronze bells, and protected Baekdudaegan wildlife forests."
      },
      {
        name: "Hahoe Folk Village, Andong",
        lat: 36.54,
        lon: 128.52,
        kind: "culture",
        state: "Gyeongsangbuk-do",
        tagline: "S-curved Nakdong River village preserving Joseon thatched homes and wooden mask drama",
        detail: "Set harmoniously between pine cliffs and water following pungsu geomancy, Hahoe sustains the witty Hahoe Byeolsingut Talnori masked satire tradition."
      }
    ]
  },

  LK: {
    endonym: "ශ්‍රී ලංකාව / இலங்கை",
    romanizedEndonym: "Śrī Laṅkāva / Ilaṅkai",
    languageFamily: "Indo-European (Indo-Aryan) & Dravidian",
    officialLanguage: "Sinhala & Tamil",
    indigenousLanguage: "Sinhala, Sri Lankan Tamil & indigenous Vedda (Wanniyala-Aetto)",
    greeting: {
      native: "ආයුබෝවන්! / வணக்கம்!",
      phraseNative: "ආයුබෝවන්! ශ්‍රී ලංකාවේ සංස්කෘතිය සහ කන්ද උඩරට බෙර නාදය අත්විඳිමු.",
      romanized: "Āyubōwan! Śrī Laṅkāvē sanskrutiya saha Kanda Udarata bera nādaya atvindimu.",
      english: "May you live long! Let's experience Sri Lanka's culture and Kandyan drum rhythms.",
      langTag: "si-LK",
      languageName: "Sinhala & Tamil"
    },
    musicRegion: "south_asian_raga",
    scaleId: "raga_yaman",
    musicTrackId: "tabla_rhythm",
    instruments: [
      {
        id: "geta_bera",
        name: "Geta Bera",
        family: "Double-Headed Tapered Kandyan Drum (Membranophone)",
        voiceType: "tabla",
        shortDesc: "Sri Lanka’s iconic double-coned ceremonial drum driving dazzling Kandyan Ves dancers.",
        scholarNote: "Carved from seasoned kohomba (neem) or jak wood with two contrasting skins—monkey-skin treble on the right and ox-hide bass on the left—the geta bera commands temple hevisi offerings and the grand Kandy Esala Perahera procession."
      },
      {
        id: "horanewa",
        name: "Horanewa",
        family: "Conical Multi-Reed Temple Oboe (Aerophone)",
        voiceType: "duduk",
        shortDesc: "A piercing, celebratory quadruple-reed woodwind spiraling over Sri Lankan temple drum choirs.",
        scholarNote: "Fitted with dried talipot-palm reeds atop a turned brass-and-wood bell, the horanewa plays unbroken circular-breathed devotional melodies in traditional Sinhalese hevisi rituals."
      },
      {
        id: "sri_lankan_sitar",
        name: "Sitar & Carnatic Veena",
        family: "Plucked Classical Lute (Chordophone)",
        voiceType: "sitar",
        shortDesc: "Luminous strings bridging Colombo’s modern sarala gee ballads and Jaffna’s classical Carnatic heritage.",
        scholarNote: "Championed by Sri Lankan musical pioneer W. D. Amaradeva alongside vibrant Northern Tamil Carnatic nadaswaram and veena masters, plucked strings weave Sinhalese vannam rhythms with classical raga nuance."
      }
    ],
    wonder: {
      animal: "Sri Lankan Leopard, Asian Elephant & Blue Whale (Mirissa Coast)",
      dish: "Fragrant Rice & Eight Curries, Crispy Bowl-Shaped Hoppers (Appa), Kottu Roti & Ceylon Cinnamon Tea",
      landmark: "Sigiriya Lion Rock Sky-Palace, Ancient Polonnaruwa & Ella Nine Arch Bridge",
      unesco: "Ancient City of Sigiriya, Sacred City of Kandy, Old Town of Galle, Anuradhapura, Polonnaruwa, Golden Temple of Dambulla & Sinharaja Rainforest",
      festival: "Kandy Esala Perahera Torchlit Procession & Sinhala-Tamil Aluth Avurudda New Year",
      contribution: "True Ceylon cinnamon (Cinnamomum verum), 2,000-year cascade irrigation tank (wewa) engineering, sapphire gem craft, and earliest recorded Buddhist Pali Tipitaka texts",
      explorerFact: "Rising sheer out of dense Sri Lankan jungle stands Sigiriya—a 200-meter flat-topped volcanic rock where King Kashyapa built a sky-palace 1,500 years ago complete with gravity-powered water fountains that STILL spout water during the monsoon rains!",
      navigatorSummary: "Shaped like a luminous teardrop below India’s southern tip, Sri Lanka packs cloud-wrapped Ceylon tea mountains, ancient brick-domed capitals, wild leopard-prowled parks, and palm-fringed sapphire bays onto one emerald island. Warm greetings of ‘Ayubowan’ and ‘Vanakkam’ invite travelers into spice gardens, carved Dutch-era ramparts, and rhythmic temple courtyards.",
      scholarNote: "Sri Lanka unites Indo-Aryan Sinhala—written in a famously graceful curved script—with classical Dravidian Tamil and the forest heritage of the indigenous Wanniyala-Aetto (Vedda). Ancient Rajarata kings engineered interconnected stepped reservoirs (wewa) with granite bisokotuwa sluice valves by the third century BCE, turning dry-zone plains into Southeast Asia’s earliest granary.",
      flagStory: "Sri Lanka’s Lion Flag frames a golden warrior lion gripping a ceremonial kastane sword on a maroon ground—bounded by four golden bo leaves representing Buddhist compassion—next to vertical teal-green (Muslim community) and saffron-orange (Tamil community) stripes symbolizing multi-ethnic harmony."
    },
    landmarks: [
      {
        name: "Sigiriya Lion Rock Fortress",
        lat: 7.96,
        lon: 80.76,
        kind: "heritage",
        state: "Matale",
        tagline: "Fifth-century sky-citadel adorned with vivid cliffside frescoes and mirror wall",
        detail: "Visitors climb past giant sculpted brick lion paws and terraced hydraulic water gardens to reach the cloud-level palace summit."
      },
      {
        name: "Sacred City of Kandy & Temple of the Tooth",
        lat: 7.29,
        lon: 80.64,
        kind: "culture",
        state: "Kandy",
        tagline: "Misty hill-kingdom capital encircling a tranquil lake and gilded relic sanctuary",
        detail: "Surrounded by spice hills and botanical gardens, Kandy preserves traditional Kandyan drumming, lacquerwork, and the dazzling summer Esala Perahera festival."
      },
      {
        name: "Galle Dutch Fort & Southern Coast",
        lat: 6.03,
        lon: 80.22,
        kind: "heritage",
        state: "Galle",
        tagline: "Sixteenth-century coral-and-granite ocean ramparts overlooking stilt fishermen",
        detail: "Cobbled lanes lined with red-tiled colonnaded villas, a crisp white lighthouse, and hand-woven Beeralu bobbin lace studios overlook Indian Ocean whale waters."
      },
      {
        name: "Yala National Park & Sinharaja Rainforest",
        lat: 6.37,
        lon: 81.52,
        kind: "wildlife",
        state: "Hambantota",
        tagline: "Coastal scrub-lagoon wilderness boasting Earth’s highest density of wild leopards",
        detail: "Alongside roaming elephant herds and sloth bears in Yala, nearby Sinharaja preserves untouched endemic lowland rainforest teeming with colorful hanging parrots."
      },
      {
        name: "Nuwara Eliya, Ella & Central Highlands",
        lat: 6.87,
        lon: 81.05,
        kind: "natural",
        state: "Badulla",
        tagline: "Emerald rolling Ceylon tea slopes threaded by highland railway viaducts",
        detail: "Cool cloud forests cascade past waterfalls and stone nine-arch bridges toward Horton Plains’ sheer World’s End precipice."
      }
    ]
  },

  SY: {
    endonym: "سوريا",
    romanizedEndonym: "Sūriyā",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Levantine Arabic (with Kurdish, Western Neo-Aramaic of Maaloula & Syriac)",
    greeting: {
      native: "أهلاً وسهلاً!",
      phraseNative: "أهلاً وسهلاً! لنتعرف على الموشحات الحلبية وتاريخ دمشق العريق.",
      romanized: "Ahlan wa sahlan! Li-nata‘arraf ‘alā al-Muwashshaḥāt al-Ḥalabiyyah wa tārīkh Dimashq al-‘arīq.",
      english: "Welcome! Let's discover Aleppo's classical muwashshahat music and Damascus's ancient heritage.",
      langTag: "ar-SY",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "syrian_oud",
        name: "Syrian (Damascene & Aleppine) Oud",
        family: "Inlaid Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "An heirloom Damascus-inlaid lute renowned across the Arab world for rich tone and Aleppine artistry.",
        scholarNote: "Crafted by legendary Damascene luthier dynasties such as the Nahhat family with mother-of-pearl soundboard rosettes, the Syrian oud anchors Aleppo’s UNESCO-listed Al-Qudud al-Halabiya and classical Andalusian-Syrian muwashshahat suites."
      },
      {
        id: "syrian_qanun",
        name: "Aleppine Qanun",
        family: "Plucked Trapezoidal Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "A luminous 78-string lap zither dazzling listeners with rapid filigree runs in historic stone courtyards.",
        scholarNote: "At the core of classical Takht orchestras in Damascus and Aleppo, the Syrian qanun navigates intricate 10-beat Sama’i and 14-beat Muhajjar rhythmic cycles with crystalline microtonal poise."
      },
      {
        id: "syrian_ney",
        name: "Syrian Ney",
        family: "End-Blown Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A warmly resonant cane flute steeped in Damascus’s Sufi dhikr poetry and classical chamber acoustics.",
        scholarNote: "Hovering effortlessly between pure flute-like whispers and bold overblown cries across Maqam Hijaz Kar and Kurd, the Syrian ney links ancient Mesopotamian reed pipes to living Levantine classical art."
      }
    ],
    wonder: {
      animal: "Northern Bald Ibis (Critically Rare Palmyra Heritage) & Syrian Brown Bear",
      dish: "Aleppo Muhammara Roasted Pepper-Walnut Dip, Kibbeh Bil-Siniyeh, Fattoush & Damascene Pistachio Baklava",
      landmark: "Umayyad Mosque of Damascus, Ancient Palmyra Colonnades & Crac des Chevaliers",
      unesco: "Ancient City of Damascus, Ancient City of Aleppo, Site of Palmyra, Ancient City of Bosra, Crac des Chevaliers & Ancient Villages of Northern Syria",
      festival: "Damascus Jasmine Spring Gatherings & Maaloula Aramaic Heritage Traditions",
      contribution: "Earliest known notated melody on Earth (Hurrian Hymn No. 6, Ugarit 1400 BCE), Ugaritic cuneiform alphabet, Damascene brocade & folded Damascus steel, and Aleppo laurel soap",
      explorerFact: "The oldest written piece of music ever discovered by archaeologists—a 3,400-year-old clay tablet containing the Hurrian Hymn to Nikkal with lyrics and tuning instructions—was unearthed at ancient Ugarit on Syria’s Mediterranean coast!",
      navigatorSummary: "From jasmine-scented courtyard fountains in Damascus—one of humanity’s oldest continuously lived-in capitals—to the honey-colored colonnades of Palmyra and Aleppo’s stone citadel, Syria holds millennia of interwoven civilizations. Its master artisans perfected patterned damask silk, inlaid marquetry, olive-laurel soap, and the Arab world’s finest classical vocal suites.",
      scholarNote: "Syria’s archaeological timeline spans from Bronze Age Ebla and Ugarit (home to the world’s earliest cuneiform alphabet, c. 1400 BCE) through Aramaean, Roman, Umayyad, and Ottoman eras. In the mountain cliff village of Maaloula north of Damascus, residents still speak Western Neo-Aramaic—one of the very last living echoes of the ancient Aramaic tongue once spoken across the Near East.",
      flagStory: "Syria’s historic independence banner—restored as the national flag in December 2024—pairs horizontal bands of green (hope and historic caliphate heritage), pure white (peace), and black (strength), centered on three crimson five-pointed stars originally symbolizing the regions of Damascus, Aleppo, and Deir ez-Zor."
    },
    landmarks: [
      {
        name: "Old City of Damascus & Umayyad Mosque",
        lat: 33.51,
        lon: 36.31,
        kind: "heritage",
        state: "Dimashq",
        tagline: "Multi-millennia jasmine capital featuring eighth-century golden mosaics and Azem Palace",
        detail: "Along the Roman Straight Street and vaulted Al-Hamidiyah Souq, artisan guilds still hammer inlaid brass trays and weave shimmering damask silk."
      },
      {
        name: "Citadel of Aleppo & Ancient Souq",
        lat: 36.20,
        lon: 37.16,
        kind: "heritage",
        state: "Halab",
        tagline: "Monumental limestone hilltop fortress rising above a 4,000-year Silk Road metropolis",
        detail: "Celebrated for olive-and-laurel ghar soap, pistachio confections, and UNESCO-listed Al-Qudud musical evenings, Aleppo stands as a pillar of Levantine craftsmanship."
      },
      {
        name: "Oasis & Colonnades of Palmyra (Tadmur)",
        lat: 34.55,
        lon: 38.27,
        kind: "heritage",
        state: "Hims",
        tagline: "‘Bride of the Desert’ caravan city framed by emerald date palms",
        detail: "Ruled famously in the third century CE by Queen Zenobia, Palmyra blended Greco-Roman stone colonnades with Semitic and Persian desert architectural grace."
      },
      {
        name: "Crac des Chevaliers (Qal'at al-Hosn)",
        lat: 34.76,
        lon: 36.29,
        kind: "heritage",
        state: "Hims",
        tagline: "Twelfth-century concentric stone hilltop castle guarding the Homs Gap",
        detail: "Rising atop a volcanic ridge overlooking green valleys toward the Mediterranean coast, its vaulted Gothic loggia and massive towers embody medieval military architecture."
      },
      {
        name: "Maaloula Cliffside Village & Bosra Basalt Theater",
        lat: 33.85,
        lon: 36.55,
        kind: "culture",
        state: "Rif Dimashq",
        tagline: "Indigo-washed sandstone gorge village where ancient Western Aramaic is still spoken",
        detail: "Carved into rugged Qalamoun cliffs north of Damascus, Maaloula’s narrow rock clefts echo with a living Semitic language dating back over two millennia."
      }
    ]
  },

  TW: {
    endonym: "臺灣",
    romanizedEndonym: "Táiwān",
    languageFamily: "Sino-Tibetan & Austronesian",
    officialLanguage: "Mandarin Chinese",
    indigenousLanguage: "Taiwanese Hokkien, Hakka & 16 Formosan Austronesian languages (Amis, Atayal, Paiwan, Bunun)",
    greeting: {
      native: "你好！台灣歡迎你！",
      phraseNative: "你好！歡迎來探索台灣的山海風光與多元音樂文化。",
      romanized: "Nǐ hǎo! Huānyíng lái tànsuǒ Táiwān de shānhǎi fēngguāng yǔ duōyuán yīnyuè wénhuà.",
      english: "Hello! Welcome to explore Taiwan's mountain-and-sea scenery and diverse musical culture.",
      langTag: "zh-TW",
      languageName: "Mandarin Chinese"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "chinese_pentatonic",
    musicTrackId: "erhu_china",
    instruments: [
      {
        id: "tw_erhu",
        name: "Erhu (Nanhu)",
        family: "Two-String Bowed Spike Fiddle (Chordophone)",
        voiceType: "erhu",
        shortDesc: "A soulful two-string fiddle central to Taiwanese Beiguan opera, Hakka ballads, and modern concert fusion.",
        scholarNote: "Played expressively across Taipei’s classical Nanyin chambers, temple-square Taiwanese Gezaixi opera, and contemporary mountain-fusion bands alongside indigenous Bunun eight-part polyphonic vocals, the erhu voices Taiwan’s rich melodic crossroads."
      },
      {
        id: "tw_pipa",
        name: "Pipa",
        family: "Four-String Pear-Shaped Plucked Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A sparkling pear-shaped silk-or-nylon lute starring in Taiwan’s classical Nanyin ensembles.",
        scholarNote: "Held horizontally in ancient southern-Fujian-rooted Nanyin salons of Lukang and Tainan—where players trace refined slow suites—and upright in virtuosic Taipei orchestral solos, the pipa bridges heirloom craft and bold modern composition."
      },
      {
        id: "tw_dizi",
        name: "Dizi & Paiwan Nose Flute Tradition",
        family: "Bamboo Flutes (Aerophone)",
        voiceType: "flute",
        shortDesc: "Radiant Taiwanese bamboo flutes echoing from classic temple theaters to misty cypress peaks.",
        scholarNote: "Alongside the crisp membrane-voiced Chinese dizi of classical Taiwanese ensembles, southern Taiwan’s indigenous Paiwan and Rukai peoples craft twin-pipe lalingedan bamboo nose flutes producing haunting polyphonic harmony."
      }
    ],
    wonder: {
      animal: "Formosan Black Bear, Mikado Pheasant & Formosan Blue Magpie",
      dish: "Braised Beef Noodle Soup, Xiao Long Bao Soup Dumplings, Bubble Milk Tea & Oolong Mountain Tea",
      landmark: "Taroko Marble Gorge, Yushan (Jade Mountain) & Taipei 101",
      unesco: "Potential World Heritage Sites (non-UNESCO State Party): Alishan Alpine Railway, Yushan Biodiversity Corridor & Taroko Gorge",
      festival: "Pingxi Sky Lantern Festival, Mazu Pilgrimage & Indigenous Amis Ilisin Harvest Festival",
      contribution: "Ancestral homeland of the entire Austronesian language family (out-of-Taiwan voyagers), global semiconductor manufacturing, high-mountain Oolong tea, and bubble tea (boba)",
      explorerFact: "Linguists and geneticists discovered that Taiwan is the ancestral homeland of the entire Austronesian family—meaning seafarers who set sail from Taiwan over 4,000 years ago eventually reached Hawaii, New Zealand, Easter Island, and Madagascar!",
      navigatorSummary: "Packing over 260 peaks higher than 3,000 meters onto one lush subtropical Pacific island, Taiwan shifts swiftly from vibrant night markets and gleaming semiconductor hubs to dramatic marble canyons and ancient red-cypress mist forests. Warm temple fairs, fragrant high-mountain Oolong tea houses, and proud indigenous Formosan song traditions make every corner unforgettable.",
      scholarNote: "Taiwan holds nine of the ten primary branches of the Austronesian language family across sixteen officially recognized indigenous peoples (including Amis, Atayal, Paiwan, and Bunun, famed for microtonal pasibutbut millet-prayer polyphony), alongside Mandarin, Taiwanese Hokkien, and Hakka. Tectonically uplifted where the Philippine Sea and Eurasian plates collide, 3,952 m Yushan stands as Northeast Asia’s tallest summit.",
      flagStory: "A crimson ground representing perseverance and warmth holds a deep blue canton (liberty and justice) bearing a crisp twelve-ray white sun symbolizing the twelve traditional hours of the day and ceaseless progress."
    },
    landmarks: [
      {
        name: "Taroko Marble Gorge",
        lat: 24.16,
        lon: 121.62,
        kind: "natural",
        state: "Hualien",
        tagline: "19-kilometer canyon sliced straight through solid uplifted white-and-grey marble",
        detail: "Turquoise snowmelt of the Liwu River carved sheer 1,000-meter vertical marble cliffs threaded by suspension bridges and ancestral Truku mountain trails."
      },
      {
        name: "Taipei 101, Dihua Street & National Palace Museum",
        lat: 25.04,
        lon: 121.56,
        kind: "city",
        state: "Taipei City",
        tagline: "Bamboo-inspired skyscraper soaring over tea alleys and 700,000 imperial art treasures",
        detail: "Featuring a giant 660-ton golden steel pendulum stabilizing it against typhoons, Taipei pairs cutting-edge transit with Shilin night markets and Song-dynasty jade masterpieces."
      },
      {
        name: "Alishan Cloud Forest & Yushan (Jade Mountain)",
        lat: 23.51,
        lon: 120.80,
        kind: "wildlife",
        state: "Chiayi",
        tagline: "2,000-year-old giant red cypress groves and Northeast Asia’s highest 3,952-meter peak",
        detail: "Narrow-gauge switchback trains climb into seas of morning clouds sheltering Formosan black bears, Mikado pheasants, and Tsou indigenous mountain heritage."
      },
      {
        name: "Sun Moon Lake, Nantou",
        lat: 23.86,
        lon: 120.92,
        kind: "natural",
        state: "Nantou",
        tagline: "Emerald alpine basin shaped like a sun and crescent moon, home of the Thao people",
        detail: "Encircled by lakeside cycling paths, pagoda ridges, and Assam tea hills, Sun Moon Lake celebrates traditional Thao pestle percussion (chuyin) over misty waters."
      },
      {
        name: "Historic Tainan & Anping Fort",
        lat: 23.00,
        lon: 120.20,
        kind: "heritage",
        state: "Tainan City",
        tagline: "Taiwan’s 400-year cultural cradle of red-brick Confucian halls and artisanal snacks",
        detail: "Home to seventeenth-century Fort Zeelandia, Taiwan’s first Confucius Temple (1665), and hundreds of ornate incense-filled guild shrines."
      }
    ]
  },

  TJ: {
    endonym: "Тоҷикистон",
    romanizedEndonym: "Tojikiston",
    languageFamily: "Indo-European (Iranian)",
    officialLanguage: "Tajik",
    indigenousLanguage: "Tajik (Persian) & Pamiri Eastern Iranian languages (Shughni, Wakhi, Rushani & Yaghnobi)",
    greeting: {
      native: "Салом алейкум!",
      phraseNative: "Хуш омадед! Биёед кӯҳҳои Помир ва мусиқии Тоҷикистонро якҷоя бинем.",
      romanized: "Khush omaded! Biyoed kūhhoi Pomir va musiqii Tojikistonro yakjoya binem.",
      english: "Welcome! Let's explore the Pamir Mountains and music of Tajikistan together.",
      langTag: "tg-TJ",
      languageName: "Tajik"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "santoor_persia",
    instruments: [
      {
        id: "pamiri_rubab",
        name: "Pamiri Rubab",
        family: "Carved Six-String Mountain Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Badakhshan’s apricot-wood lute sounding sacred maddoh hymns high in the Pamir valleys.",
        scholarNote: "Sculpted from a single apricot trunk with a deep hollowed belly faced in skin and a short drone string tuned along its neck, the Pamiri rubab accompanies devotional Ismaili poetry of Nasir Khusraw and exhilarating Badakhshani valley dances."
      },
      {
        id: "tajik_doira",
        name: "Doira",
        family: "Ringed Frame Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A resonant jingle-lined frame drum powering classical Shashmaqam suites and festive wedding circles.",
        scholarNote: "Warmed beside embers before performance to crisp its stretched skin, the Tajik doira executes sparkling finger-roll cycles (usul) uniting Bukharan-Tajik urban Shashmaqam with mountain falak laments."
      },
      {
        id: "tajik_setor",
        name: "Setor & Dutar",
        family: "Long-Necked Plucked Lutes (Chordophone)",
        voiceType: "oud",
        shortDesc: "Silvery mulberry-wood lutes weaving Persian-Tajik classical poetry from Khujand to Kulob.",
        scholarNote: "Supporting both UNESCO-inscribed Shashmaqam court suites and poignant Kulobi-Badakhshani falak (‘fate’) songs dedicated to mountain skies, Tajik long-necked lutes resonate with warm modal drones."
      }
    ],
    wonder: {
      animal: "Marco Polo Argali Sheep, Snow Leopard & Tajik Markhor",
      dish: "Qurutob (Flaky Fatir Flatbread in Tangy Qurut Yogurt with Herbs), Osh Plov & Sweet Pamiri Mulberries",
      landmark: "Pamir Highway (Roof of the World), Fann Mountains & Ancient Sarazm",
      unesco: "Proto-Urban Site of Sarazm (5,500 Years Old), Tajik National Park (Pamirs) & Tigrovaya Balka Tugay Forest",
      festival: "Navruz Spring Equinox & Roof of the World Festival in Khorog",
      contribution: "Classical Persian-Tajik poetic cradle (Rudaki, birthplace of New Persian verse), UNESCO Shashmaqam & Falak music, and living Yaghnobi descendant of ancient Silk Road Sogdian",
      explorerFact: "Over 93% of Tajikistan is covered by towering mountains—including the breathtaking Pamirs known as the ‘Roof of the World’—and in the secluded Yaghnob Valley, villagers STILL speak Yaghnobi, a living descendant of the ancient Silk Road Sogdian language!",
      navigatorSummary: "Carved by glacier-fed rivers roaring down from 7,495-meter Ismoil Somoni Peak into apricot-blossom valleys, Tajikistan is a land of soaring mountain hospitality and deep Persian poetic soul. Along the high Pamir Highway, whitewashed stone Pamiri homes—built on five wooden pillars—welcome travelers with hot tea, woven wool socks, and echoing rubab hymns.",
      scholarNote: "Tajikistan’s Proto-Urban Sarazm (fourth millennium BCE) documents one of Central Asia’s earliest metallurgical and agricultural trade hubs, linking steppe nomads with the Indus and Mesopotamia. Linguistically, Western Iranian Tajik (the direct literary sister of Persian and Dari, inaugurated by ninth-century Panjakent-born master Rudaki) coexists with archaic Eastern Iranian Pamiri tongues and Sogdian-descended Yaghnobi.",
      flagStory: "Horizontal stripes of red (unity and vitality), wide white (snow-capped Pamir peaks and cotton fields), and green (fertile mountain valleys) center a golden crown beneath an arc of seven five-pointed stars symbolizing the historic Tajik people (taj meaning crown) and harmonious friendship."
    },
    landmarks: [
      {
        name: "Pamir Mountains & Karakul High-Altitude Lake",
        lat: 39.02,
        lon: 73.42,
        kind: "natural",
        state: "Gorno-Badakhshan",
        tagline: "3,914-meter meteorite-impact turquoise lake along the soaring Pamir Highway",
        detail: "Surrounded by icy 7,000-meter peaks and the massive 77-kilometer Fedchenko Glacier—the longest valley glacier outside the polar regions—Karakul shines like a desert jewel."
      },
      {
        name: "Fann Mountains & Iskanderkul Lake",
        lat: 39.07,
        lon: 68.37,
        kind: "natural",
        state: "Leninabad",
        tagline: "Glacial turquoise Seven Lakes (Haft Kul) beneath jagged 5,000-meter limestone fangs",
        detail: "Named after Alexander the Great, Iskanderkul shimmers emerald below cascading waterfalls and fragrant juniper trails in northern Tajikistan."
      },
      {
        name: "Proto-Urban Site of Sarazm & Ancient Panjakent",
        lat: 39.50,
        lon: 67.61,
        kind: "heritage",
        state: "Leninabad",
        tagline: "5,500-year Bronze Age trading city beside vibrant Sogdian fresco ruins",
        detail: "Lying along the fertile Zeravshan River, Sarazm’s lapis beads and bronze tools meet fifth-century Panjakent murals illustrating heroic Silk Road epics."
      },
      {
        name: "Wakhan Valley & Yamchun Fortress",
        lat: 37.02,
        lon: 72.33,
        kind: "heritage",
        state: "Gorno-Badakhshan",
        tagline: "Third-century BCE Kushan stone citadel perched high over the rushing Panj River",
        detail: "Facing snow-draped Hindu Kush summits across the gorge, ancient stone watchtowers sit above mineral-rich Bibi Fatima hot springs and traditional five-pillar Pamiri homes."
      },
      {
        name: "Tigrovaya Balka Tugay Reserve",
        lat: 37.28,
        lon: 68.45,
        kind: "wildlife",
        state: "Khatlon",
        tagline: "Asia’s largest intact desert-riverbank poplar oasis protecting Bukhara deer",
        detail: "Where the Vakhsh and Panj rivers merge into the Amu Darya, lush salt-tolerant tugay woodlands shelter endangered Bactrian deer, goitered gazelles, and golden jackals."
      }
    ]
  },

  TH: {
    endonym: "ประเทศไทย",
    romanizedEndonym: "Prathet Thai",
    languageFamily: "Kra-Dai",
    officialLanguage: "Thai",
    indigenousLanguage: "Central Thai, Isan (Lao), Northern Kam Mueang, Southern Pak Tai & highland Karen/Hmong",
    greeting: {
      native: "สวัสดีครับ / ค่ะ!",
      phraseNative: "สวัสดี! มาร่วมสัมผัสวัฒนธรรมและเสียงระนาดเอกของประเทศไทยกันเถอะ",
      romanized: "Sawatdee! Ma ruam samphat watthanatham lae siang ranat ek khong Prathet Thai kan thoe.",
      english: "Warm greetings! Come experience the culture and ranat ek sounds of Thailand together.",
      langTag: "th-TH",
      languageName: "Thai"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "pelog",
    musicTrackId: "khaen_southeast_asia",
    instruments: [
      {
        id: "ranat_ek",
        name: "Ranat Ek",
        family: "Curved Rosewood Xylophone (Idiophone)",
        voiceType: "marimba",
        shortDesc: "Thailand’s virtuosic 21-bar hardwood xylophone leading sparkling classical Piphat temple ensembles.",
        scholarNote: "Tuned to Thailand’s distinctive seven-tone equidistant scale using beeswax-and-lead weights beneath suspended bamboo or rosewood bars, the ranat ek dances through rapid octave runs supporting Khon masked Ramakien ballet."
      },
      {
        id: "thai_khim",
        name: "Khim",
        family: "Butterfly-Shaped Hammered Dulcimer (Chordophone)",
        voiceType: "kantele",
        shortDesc: "A shimmering brass-strung dulcimer struck with feather-light bamboo hammers in courtly Mahori music.",
        scholarNote: "Adapted gracefully into nineteenth-century Siamese chamber ensembles, the Thai khim weaves liquid tremolos beside bowed saw duang fiddles and crisp ching finger cymbals."
      },
      {
        id: "thai_khaen",
        name: "Khaen (Isan Mouth Organ)",
        family: "Free-Reed Bamboo Mouth Organ (Aerophone)",
        voiceType: "accordion",
        shortDesc: "Northeastern Thailand’s buoyant bamboo mouth organ fueling jubilant Mor Lam village ballads.",
        scholarNote: "Playing simultaneous chords, rhythmic bass pulses, and rapid pentatonic improvisations on both inhale and exhale, the Isan khaen anchors northeast Thailand’s exuberant Mor Lam folk storytelling."
      }
    ],
    wonder: {
      animal: "Asian Elephant (Chang Thai) & Siamese Fighting Fish (Betta)",
      dish: "Pad Thai Tamarind Noodles, Fragrant Tom Yum Goong, Green Curry & Mango Sticky Rice",
      landmark: "Grand Palace of Bangkok, Ayutthaya Temple Ruins & Phang Nga Karst Bay",
      unesco: "Historic City of Ayutthaya, Historic Town of Sukhothai, Ban Chiang, Si Thep & Dong Phayayen–Khao Yai Forest",
      festival: "Songkran April Water New Year & Loy Krathong Floating Candle Lanterns",
      contribution: "Balanced five-flavor Thai culinary art, Khon gilded masked theater, traditional Thai therapeutic massage (Nuad Thai), and centuries-old Sukhothai celadon ceramics",
      explorerFact: "During Thailand’s Loy Krathong festival under the November full moon, millions of people gently float tiny banana-leaf boats holding glowing candles and lotus flowers down rivers—while in Chiang Mai, thousands of glowing paper lanterns drift up into the night sky!",
      navigatorSummary: "From misty teakwood temples in northern Chiang Mai and golden Chao Phraya river spires in Bangkok to emerald limestone towers plunging into the Andaman Sea, Thailand charms visitors with warm wai greetings and vibrant street-market alchemy. Classical gilded palaces, floating canal orchards, and thriving wildlife forests balance serenity with joyful energy.",
      scholarNote: "Known historically as Siam and never colonized by a European power, Thailand evolved its sweeping 44-consonant Thai script under thirteenth-century King Ramkhamhaeng of Sukhothai. Geographically bridging the fertile Chao Phraya alluvial plain, the dry Khorat Plateau (Isan), and the biodiverse Kra Isthmus rainforests, the kingdom sustains both courtly Piphat classical arts and rich regional Kra-Dai traditions.",
      flagStory: "Called Thong Trairong (Tricolor Flag), Thailand’s symmetrical five horizontal stripes pair crimson red (the land and people), pure white (spiritual heritage and purity), and a double-width deep blue center band honoring the constitutional monarchy."
    },
    landmarks: [
      {
        name: "Grand Palace & Wat Arun, Bangkok",
        lat: 13.75,
        lon: 100.49,
        kind: "city",
        state: "Bangkok Metropolis",
        tagline: "Gilded royal spires and porcelain-inlaid Temple of Dawn along the Chao Phraya",
        detail: "Known locally as Krung Thep, Thailand’s capital weaves colorful longtail canal boats, orchid markets, and dazzling eighteenth-century mosaic pagodas together."
      },
      {
        name: "Historic City of Ayutthaya",
        lat: 14.36,
        lon: 100.56,
        kind: "heritage",
        state: "Phra Nakhon Si Ayutthaya",
        tagline: "Fourteenth-century island capital of towering prang reliquaries and banyan-embraced statues",
        detail: "Once one of the world’s largest cosmopolitan river metropolises welcoming ambassadors from Persia, Japan, and France, its red-brick monastic ruins glow amber at sunset."
      },
      {
        name: "Phang Nga Bay & Railay Karst Coast",
        lat: 8.44,
        lon: 98.50,
        kind: "natural",
        state: "Phangnga",
        tagline: "Sheer emerald-tufted limestone monoliths rising out of jade Andaman waters",
        detail: "Sea kayaks slip through tidal cave tunnels (hongs) into hidden open-sky lagoons surrounded by macaques and soaring white-bellied sea eagles."
      },
      {
        name: "Khao Yai Rainforest Reserve",
        lat: 14.44,
        lon: 101.37,
        kind: "wildlife",
        state: "Nakhon Ratchasima",
        tagline: "Monsoon cloud forest ringing with morning duets of white-handed gibbons and hornbills",
        detail: "Thailand’s oldest national park protects wild Asian elephant herds, great hornbills, and roaring Haew Narok waterfalls across emerald sandstone ridges."
      },
      {
        name: "Chiang Mai Old City & Doi Inthanon",
        lat: 18.79,
        lon: 98.99,
        kind: "culture",
        state: "Chiang Mai",
        tagline: "Moated Lanna kingdom capital of carved teak temples and northern mountain textiles",
        detail: "Founded in 1296 as the center of Lanna art, Chiang Mai bridges silver-beating workshops and night bazaars with Thailand’s highest 2,565-meter cloud peak."
      }
    ]
  },

  TL: {
    endonym: "Timór Lorosa'e",
    romanizedEndonym: "Timór Lorosa'e",
    languageFamily: "Austronesian & Trans-New Guinea (Papuan)",
    officialLanguage: "Tetum & Portuguese",
    indigenousLanguage: "Tetum, Mambai, Makasae, Fataluku, Kemak & Bunak (over 16 indigenous languages)",
    greeting: {
      native: "Bondia! Di'ak ka lae?",
      phraseNative: "Bondia! Mai ita koñese kultura Tais no múzika furak husi Timór Lorosa'e.",
      romanized: "Bondia! Mai ita koñese kultura Tais no múzika furak husi Timór Lorosa'e.",
      english: "Good day! Come discover the Tais weaving and rich music of Timor-Leste.",
      langTag: "tet-TL",
      languageName: "Tetum"
    },
    musicRegion: "southeast_asian_gamelan",
    scaleId: "pelog",
    musicTrackId: "gamelan_indonesia",
    instruments: [
      {
        id: "timor_lakadou_sasando",
        name: "Lakadou & Sasando",
        family: "Bamboo Tube Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "Timor’s lyrical carved-bamboo string zither strumming gentle mountain melodies beside ceremonial songs.",
        scholarNote: "Closely related to the neighboring Rotinese palm-resonated sasando and played across Timor’s rugged central highlands, the bamboo tube zither (lakadou / koko) plucks luminous pentatonic ostinatos supporting improvised Tetum and Fataluku poetic verse."
      },
      {
        id: "tala_gong",
        name: "Tala",
        family: "Handheld Bossed Brass Gongs (Idiophone)",
        voiceType: "gamelan",
        shortDesc: "Resonant pairs of hanging bronze gongs chiming beneath Timorese village harvest dances.",
        scholarNote: "Struck in interlocking duets alongside babadok waist drums during welcoming tebe-dai circle dances and ancestral uma lulik sacred-house ceremonies, tala gongs anchor Timor-Leste’s eastern Lesser Sunda gong heritage."
      },
      {
        id: "babadok",
        name: "Babadok",
        family: "Hourglass-Shaped Women’s Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A nimble carved-wood hand drum cradled under the arm by women dancers leading the rhythmic likurai dance.",
        scholarNote: "Played exclusively by women in coordinated lines during the celebratory likurai welcome dance—historically honoring returning travelers and guests—the babadok builds hypnotic syncopated waves across village plazas."
      }
    ],
    wonder: {
      animal: "Timor Green Pigeon, Pygmy Blue Whale & Coral-Triangle Reef Fish (Atauro)",
      dish: "Ikan Sabuko (Tamarind-Basil Grilled Mackerel), Batar Da'an Corn-Bean Stew & Organic Maubisse Mountain Coffee",
      landmark: "Mount Ramelau (Tatamailau), Atauro Island Reefs & Sacred Uma Lulik Stilt Houses",
      unesco: "Tais Traditional Handwoven Cloth (UNESCO Intangible Cultural Heritage in Urgent Safeguarding)",
      festival: "Restoration of Independence Day (20 May) & Dili International Cultural & Coffee Harvest",
      contribution: "UNESCO-inscribed handwoven Tais ceremonial textiles, shade-grown organic Timor Hybrid coffee genetics, and community marine conservation on Atauro Island",
      explorerFact: "Marine scientists diving around Timor-Leste’s tiny Atauro Island counted 253 species of reef fish at a single dive site—more reef-fish biodiversity in one spot than almost anywhere else on planet Earth!",
      navigatorSummary: "Rising steeply from turquoise Coral Triangle reefs into cool eucalyptus-and-coffee mountain ridges crowned by 2,986-meter Mount Ramelau, Timor-Leste (Asia’s youngest sovereign nation, independent since 2002) radiates heartfelt warmth. Steep thatched uma lulik sacred houses, bright cotton Tais shawls, and joyous likurai circle dances honor deep ancestral roots.",
      scholarNote: "Uniquely positioned at the ethnographic meeting zone of Austronesian and Papuan (Trans-New Guinea) civilizations, Timor-Leste packs over sixteen indigenous tongues—including Austronesian Tetum and Mambai beside Papuan Fataluku and Makasae—into half an island. Ancient limestone caves at Ili Kere-Kere in Lautém preserve ochre rock art painted over 10,000 years ago by early Wallacean mariners.",
      flagStory: "Timor-Leste’s crimson field honors the long struggle for liberty, overlaid at the hoist by a golden triangle (traces of history and sunlight) and a black inner triangle (overcoming hardship) bearing a pure white five-pointed star symbolizing peace and guiding light."
    },
    landmarks: [
      {
        name: "Mount Ramelau (Tatamailau)",
        lat: -8.91,
        lon: 125.49,
        kind: "natural",
        state: "Ainaro",
        tagline: "2,986-meter ‘Grandfather of All Peaks’ rising above mist-filled coffee ridges",
        detail: "Trekkers hike beneath eucalyptus groves before sunrise to watch both the northern Banda Sea and southern Timor Sea shimmer from the island’s highest crest."
      },
      {
        name: "Atauro Island Coral Reefs",
        lat: -8.24,
        lon: 125.59,
        kind: "wildlife",
        state: "Dili",
        tagline: "Record-breaking Coral Triangle underwater sanctuary and migrating whale channel",
        detail: "Community-managed tara bandu marine reserves protect pristine coral walls where pygmy blue whales and spinner dolphins glide through the deep Wetar Strait."
      },
      {
        name: "Nino Konis Santana National Park & Ili Kere-Kere",
        lat: -8.46,
        lon: 127.16,
        kind: "heritage",
        state: "Lautem",
        tagline: "Sacred Fataluku coastal forest, Lake Ira Lalaro, and prehistoric cliff paintings",
        detail: "Overlooking Jaco Island’s uninhabited white sands, ancient limestone overhangs preserve red-ochre sun motifs and boats painted millennia ago."
      },
      {
        name: "Dili Waterfront, Cristo Rei & Tais Market",
        lat: -8.55,
        lon: 125.58,
        kind: "city",
        state: "Dili",
        tagline: "Harbor capital famed for hillside sunset views and handwoven ceremonial textiles",
        detail: "Artisans from all thirteen municipalities weave symbolic regional Tais patterns on backstrap looms beside bustling coastal cafés serving fragrant mountain coffee."
      },
      {
        name: "Baucau Old Town & Lospalos Uma Lulik Houses",
        lat: -8.47,
        lon: 126.46,
        kind: "culture",
        state: "Baucau",
        tagline: "Limestone spring terraces and soaring pyramidal sacred ancestral houses",
        detail: "Eastern Timor showcases dramatic stilt-raised uma lulik sanctuaries thatched with dark palm fiber and crowned with carved water-buffalo motifs."
      }
    ]
  },

  TR: {
    endonym: "Türkiye",
    romanizedEndonym: "Türkiye",
    languageFamily: "Turkic",
    officialLanguage: "Turkish",
    indigenousLanguage: "Turkish (with Kurdish, Zazaki, Laz & Circassian heritage languages)",
    greeting: {
      native: "Merhaba! Hoş geldiniz!",
      phraseNative: "Merhaba! Gelin Türkiye’nin zengin kültürünü ve bağlama ezgilerini keşfedelim.",
      romanized: "Merhaba! Gelin Türkiye’nin zengin kültürünü ve bağlama ezgilerini keşfedelim.",
      english: "Hello! Welcome! Let's explore Türkiye's rich culture and bağlama melodies.",
      langTag: "tr-TR",
      languageName: "Turkish"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "saz_turkey",
    instruments: [
      {
        id: "baglama_saz",
        name: "Bağlama (Saz)",
        family: "Long-Necked Fretted Folk Lute (Chordophone)",
        voiceType: "bouzouki",
        shortDesc: "Anatolia’s resonant mulberry-wood minstrel lute carrying centuries of soulful aşık poetry.",
        scholarNote: "Strung in three metallic courses across movable microtonal frets accommodating Turkish makam intervals, the bağlama anchors UNESCO-listed Aşıklık troubadour ballads—immortalized by blind master Âşık Veysel—and hypnotic 9/8 and 7/8 Anatolian folk dances."
      },
      {
        id: "turkish_ney",
        name: "Ney",
        family: "End-Blown Nine-Node Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "The breathy, contemplative reed flute at the heart of Konya’s Mevlevi whirling ceremonies.",
        scholarNote: "Fitted with a flared horn or hardwood başpare mouthpiece and revered in Rumi’s opening verse of the Masnavi (‘Listen to the reed, how it tells a tale of separation’), the Turkish ney bends nuanced commas across classical Ottoman makams like Hicaz and Rast."
      },
      {
        id: "turkish_darbuka",
        name: "Darbuka (Dümbelek)",
        family: "Goblet Hand Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A crisp metallic-or-clay goblet drum sparking asymmetric 9/8 Roman Havası and lively Anatolian horons.",
        scholarNote: "Mastered with lightning-quick Turkish split-finger snaps, the darbuka articulates iconic limp-rhythm aksak meters (such as 9/8 aksak and 7/8 devr-i turan) across Istanbul’s Bosporus salons and village wedding squares."
      }
    ],
    wonder: {
      animal: "Anatolian Kangal Shepherd, Van Cat (Odd-Eyed Swimmer) & Loggerhead Sea Turtle",
      dish: "Gaziantep Pistachio Baklava, Slow-Simmered Mantı Dumplings, Simit Sesame Rings & Turkish Tea & Coffee",
      landmark: "Hagia Sophia & Topkapı Palace, Cappadocia Fairy Chimneys & Göbekli Tepe",
      unesco: "Göbekli Tepe (11,600 Years Old), Historic Areas of Istanbul, Cappadocia, Ephesus, Pamukkale, Troy & Nemrut Dağ",
      festival: "Şeb-i Arus (Konya Whirling Dervish Commemoration), Kırkpınar & International Istanbul Music Festival",
      contribution: "World’s oldest known monumental stone sanctuary (Göbekli Tepe, 9600 BCE), first minted gold coins (Lydia), Iznik turquoise ceramics, and marbled Ebru paper art",
      explorerFact: "In southeastern Türkiye stands Göbekli Tepe—a circle of giant carved T-shaped limestone pillars built 11,600 years ago by Stone Age people, making it over 6,000 years older than Stonehenge and the Egyptian Pyramids!",
      navigatorSummary: "Spanning Asia and Europe across the sparkling Bosporus Strait, Türkiye unites Hittite citadels, classical marble avenues of Ephesus, honeycomb volcanic valleys of Cappadocia, and sunlit Turquoise Coast coves. Tulip-shaped glasses of fragrant black tea, sizzling Gaziantep baklava, and vibrant bazaar hospitality echo millennia of Anatolian crossroads life.",
      scholarNote: "Anatolia served as an extraordinary cradle of Neolithic agriculture (Çatalhöyük), Indo-European Hittite archives, Greco-Roman urbanism, Byzantine mosaic mastery, and Seljuk-Ottoman imperial synthesis. Modern Turkish—an agglutinative Oghuz Turkic language governed by elegant vowel harmony—links contemporary civic life with deep classical Ottoman makam music and Anatolian folk traditions.",
      flagStory: "Known as Ay Yıldız (Moon and Star), Türkiye’s vivid crimson field carries a crisp white waxing crescent and five-pointed star—echoing centuries-old Ottoman naval emblems and honoring sovereignty, light, and new beginnings."
    },
    landmarks: [
      {
        name: "Historic Istanbul, Hagia Sophia & Bosporus",
        lat: 41.04,
        lon: 28.92,
        kind: "city",
        state: "Istanbul",
        tagline: "Transcontinental skyline of 537 CE vaulted domes, Blue Mosque tiles, and Grand Bazaar",
        detail: "Ferries crisscross between Asian Kadıköy and European Sultanahmet beneath domes that shaped Byzantine and Ottoman architecture for fifteen centuries."
      },
      {
        name: "Cappadocia & Göreme Rock Sanctuaries",
        lat: 38.64,
        lon: 34.83,
        kind: "natural",
        state: "Nevsehir",
        tagline: "Volcanic tuff fairy chimneys, frescoed cave chapels, and eight-story underground cities",
        detail: "Eroded soft volcanic ash let early Anatolians carve entire multi-level subterranean refuges like Derinkuyu and sunrise-lit cliff dwellings."
      },
      {
        name: "Göbekli Tepe Stone Sanctuary",
        lat: 37.22,
        lon: 38.92,
        kind: "heritage",
        state: "Sanliurfa",
        tagline: "9600 BCE carved limestone T-pillars engraved with foxes, cranes, and scorpions",
        detail: "Rewriting human prehistory near Şanlıurfa, hunter-gatherers erected monumental ceremonial stone circles millennia before pottery or farming began."
      },
      {
        name: "Ephesus & Pamukkale Travertine Terraces",
        lat: 37.92,
        lon: 29.12,
        kind: "natural",
        state: "Denizli",
        tagline: "Snow-white thermal mineral pools cascading beside ancient Hierapolis and Aegean marble ruins",
        detail: "Calcium-rich hot springs sculpted shimmering cotton-castle terraces (Pamukkale) while nearby Ephesus preserves the luminous façade of the Library of Celsus."
      },
      {
        name: "Mount Nemrut & Kaçkar Alpine Highlands",
        lat: 37.98,
        lon: 38.74,
        kind: "heritage",
        state: "Adiyaman",
        tagline: "First-century BCE colossal stone royal heads watching sunrise at 2,134 meters",
        detail: "King Antiochus I of Commagene fused Persian and Greek pantheons atop this dramatic eastern Anatolian peak."
      }
    ]
  },

  TM: {
    endonym: "Türkmenistan",
    romanizedEndonym: "Türkmenistan",
    languageFamily: "Turkic",
    officialLanguage: "Turkmen",
    indigenousLanguage: "Turkmen (Oghuz Turkic)",
    greeting: {
      native: "Salam! Hoş geldiňiz!",
      phraseNative: "Salam! Geliň Türkmenistanyň dutar sazyny we gadymy mirasymyzy öwreneliň.",
      romanized: "Salam! Geliň Türkmenistanyň dutar sazyny we gadymy mirasymyzy öwreneliň.",
      english: "Hello! Welcome! Let's learn about Turkmenistan's dutar music and ancient heritage.",
      langTag: "tk-TM",
      languageName: "Turkmen"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "komuz_central_asia",
    instruments: [
      {
        id: "turkmen_dutar",
        name: "Turkmen Dutar",
        family: "Two-String Mulberry-Wood Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Turkmenistan’s soulful two-string lute driving heroic bakhshi bardic storytelling across desert oases.",
        scholarNote: "Recognized by UNESCO as Intangible Cultural Heritage, the hollowed-mulberry Turkmen dutar uses agile right-hand rhythmic strumming patterns behind intense nasal vocal epics (dessan) sung by travelling bakhshi masters."
      },
      {
        id: "turkmen_gijjak",
        name: "Gijjak",
        family: "Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A resonant three-or-four-string bowed fiddle weaving lyrical responses beside the dutar.",
        scholarNote: "Partnering with the dutar in classic Turkmen bakhshi duets, the gijjak’s soaring slides mirror the poetic cadences of eighteenth-century national poet Magtymguly Pyragy."
      },
      {
        id: "tuiduk",
        name: "Gargy Tüýdük",
        family: "Long Rim-Blown Desert Reed Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A haunting long cane shepherd’s flute echoing over golden Karakum dunes and flocks.",
        scholarNote: "Cut from tough desert river reed and played obliquely without a mouthpiece, the gargy tüýdük produces deep, breath-rich overtone phrasing evoking whistling Karakum sands."
      }
    ],
    wonder: {
      animal: "Akhal-Teke Golden Horse & Turkmen Alabai Shepherd",
      dish: "Palow (Karakum Lamb & Yellow-Carrot Pilaf), Chorba Melon-Side Soup & Crisp Tamdyr Flatbread",
      landmark: "Darvaza Glowing Gas Crater, Ancient Merv & Yangykala Pastel Canyons",
      unesco: "State Historical and Cultural Park 'Ancient Merv', Kunya-Urgench & Parthian Fortresses of Nisa",
      festival: "Nowruz Spring Equinox, National Turkmen Horse Day & Turkmen Carpet Day",
      contribution: "Iridescent metallic-sheen Akhal-Teke horse lineage, crimson hand-knotted Bukhara/Tekke Turkmen rugs, and twelfth-century Merv astronomical libraries",
      explorerFact: "Turkmenistan’s legendary Akhal-Teke horses actually shimmer like polished metallic gold in sunlight because their microscopic hair shafts bend light like tiny optical fibers—and the Darvaza Crater in the Karakum Desert has been glowing with natural flames for over 50 years!",
      navigatorSummary: "Blanketed by the sun-bleached dunes of the Karakum (‘Black Sand’) Desert yet rimmed by the turquoise Caspian Sea and Kopet Dag ridges, Turkmenistan guards some of the grandest lost metropolises of the Silk Road. Deep crimson hand-knotted tribal carpets, gleaming white marble boulevards in Ashgabat, and proud Akhal-Teke thoroughbreds illuminate its heritage.",
      scholarNote: "Before 1221 CE, oasis metropolis Ancient Merv ranked among Earth’s largest cities—hosting astronomer-poet Omar Khayyam and ten vast scholarly libraries—while nearby Old Nisa served as the earliest ceremonial capital of the Parthian Empire (third century BCE). Turkmen carpet weaving preserves geometric tribal gul medallions codified into UNESCO heritage and the national banner itself.",
      flagStory: "Emerald green honors desert oases and heritage, accented along the hoist by a deep crimson vertical carpet strip displaying the five iconic traditional Turkmen tribal guls (Tekke, Yomut, Arsary, Chowdur, and Saryk) over olive branches, beside a white crescent and five stars representing the nation’s five provinces."
    },
    landmarks: [
      {
        name: "Ancient Merv Silk Road Oasis",
        lat: 37.66,
        lon: 62.19,
        kind: "heritage",
        state: "Mary",
        tagline: "Successive walled capitals spanning Achaemenid, Seljuk, and medieval golden ages",
        detail: "Corrugated mudbrick fortresses of Greater Kyz Kala and the majestic 38-meter double-shelled dome of Sultan Sanjar’s mausoleum rise over the Murghab delta."
      },
      {
        name: "Darvaza Gas Crater (Karakum Desert)",
        lat: 40.25,
        lon: 58.44,
        kind: "natural",
        state: "Ahal",
        tagline: "70-meter glowing subterranean natural-gas cauldron burning beneath desert stars",
        detail: "Formed in 1971 when a Soviet geological cavern collapsed into a natural gas pocket, its fiery amber glow illuminates surrounding Karakum sand ripples at night."
      },
      {
        name: "Parthian Fortresses of Nisa & Ashgabat",
        lat: 37.95,
        lon: 58.19,
        kind: "city",
        state: "Ahal",
        tagline: "Third-century BCE royal ivory-rhyton citadel at the foot of the Kopet Dag",
        detail: "Beside gleaming white-marble Ashgabat, ancient Nisa fused Hellenistic sculpture with Iranian-steppe ceremonial halls."
      },
      {
        name: "Kunya-Urgench Minaret & Mausoleums",
        lat: 42.33,
        lon: 59.15,
        kind: "heritage",
        state: "Tashauz",
        tagline: "Twelfth-century Khwarazmian brick towers including Central Asia’s tallest 60-meter minaret",
        detail: "Kutlug-Timur Minaret and Turabek Khanum’s turquoise mosaic vault showcase dazzling geometric mathematics where scholar Ibn Sina (Avicenna) once worked."
      },
      {
        name: "Yangykala Canyon & Badhyz Wild Reserve",
        lat: 40.74,
        lon: 54.44,
        kind: "natural",
        state: "Balkan",
        tagline: "Coral-pink, ochre, and chalk-white cliff walls of an ancient prehistoric seabed",
        detail: "Carved by wind and rain across western Turkmenistan, Yangykala’s striped ‘Fiery Fortress’ walls glow crimson at dusk above desert plains."
      }
    ]
  },

  AE: {
    endonym: "الإمارات العربية المتحدة",
    romanizedEndonym: "Al-Imārāt al-ʻArabīyah al-Muttaḥidah",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Emirati Gulf Arabic (with Shihhi mountain dialect in the Hajar peaks)",
    greeting: {
      native: "مرحباً! يا هلا!",
      phraseNative: "مرحباً بكم في الإمارات! لنستكشف الواحات والعمارة وموسيقى العود والعيالة.",
      romanized: "Marḥaban bikum fī al-Imārāt! Li-nastakshif al-wāḥāt wal-‘imārah wa mūsīqā al-‘ūd wal-‘Ayyālah.",
      english: "Welcome to the Emirates! Let's explore the oases, architecture, and oud and Ayyala music.",
      langTag: "ar-AE",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_hijaz",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "emirati_oud",
        name: "Emirati Oud",
        family: "Fretless Pear-Shaped Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A luminous Gulf lute championed at Abu Dhabi’s Bait Al Oud academy and desert evening gatherings.",
        scholarNote: "Blending classical Arabic Maqam Hijaz and Rast with Emirati coastal melodies and Nabati poetic meters, the Emirati oud bridges traditional majlis intimacy with international concert halls."
      },
      {
        id: "emirati_qanun",
        name: "Qanun",
        family: "Plucked Trapezoidal Zither (Chordophone)",
        voiceType: "harp",
        shortDesc: "A glistening plucked zither enriching Emirati orchestral commissions and heritage ensembles.",
        scholarNote: "Taught alongside oud and cello at Abu Dhabi’s renowned music conservatories, the qanun brings delicate filigree microtones to modern Gulf suites and classical Arabian gala concerts."
      },
      {
        id: "tabl_al_bahri",
        name: "Al-Ras & Tabl Al-Bahri",
        family: "Large Cylinder & Maritime Hand Drums (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "Thundering double-headed drums driving UNESCO-listed Al-Ayyala bamboo-cane chants and pearl-diver songs.",
        scholarNote: "In Al-Ayyala ceremonies across all seven emirates, two facing rows of chanting men sway rhythmically to booming takhmir bass drums and crisp ras strokes celebrating desert unity and maritime courage."
      }
    ],
    wonder: {
      animal: "Arabian Oryx, Peregrine Falcon & Hawksbill Sea Turtle (Saadiyat Coast)",
      dish: "Machboos Spiced Rice, Luqaimat Date-Syrup Fritters, Regag Paper-Thin Crepes & Karak Cardamom Tea",
      landmark: "Burj Khalifa, Sheikh Zayed Grand Mosque, Louvre Abu Dhabi & Al Ain Oasis",
      unesco: "Cultural Sites of Al Ain (Hafit, Hili, Bidaa Bint Saud & 4,000-Year Oases) & Falconry / Al-Ayyala / Al-Sadu Intangible Heritage",
      festival: "Al Dhafra Camel & Heritage Festival, Sharjah Light Festival & National Day (2 December)",
      contribution: "Traditional barjeel coral-gypsum wind-tower passive cooling, Burj Khalifa supertall engineering, Arab world’s first Mars orbiter (Hope Probe), and 3,000-year Al Ain falaj irrigation",
      explorerFact: "The Burj Khalifa in Dubai is 828 meters tall—so high that people at the top actually see the sun set three full minutes AFTER people standing on the ground—and the UAE’s Hope Probe became the Arab world’s very first mission to orbit Mars!",
      navigatorSummary: "Uniting seven emirates from the calm mangroves and Louvre dome of Abu Dhabi to Dubai’s soaring skyline, Sharjah’s art museums, and the jagged Hajar crags of Fujairah and Ras Al Khaimah, the UAE leaps seamlessly from 4,000-year date-palm oases to interplanetary science.",
      scholarNote: "Before modern maritime ports rose along the Gulf, Bronze Age settlements at Al Ain and Umm an-Nar (2500 BCE) smelted copper from the Hajar Mountains and traded with Dilmun and the Indus Valley. Traditional coastal quarters like Dubai’s Al Fahidi preserve coral-stone barjeel wind-towers that funneled cool breezes downward into shaded courtyards centuries before air conditioning.",
      flagStory: "Four Pan-Arab colors unite the seven emirates: a vertical crimson hoist bar honoring courage and heritage joins three horizontal bands of green (fertile oases and hope), white (peace and generosity), and black (strength and steadfast resolve)."
    },
    landmarks: [
      {
        name: "Burj Khalifa & Al Fahidi Wind-Tower Quarter, Dubai",
        lat: 25.20,
        lon: 55.27,
        kind: "city",
        state: "Dubai",
        tagline: "World’s tallest 828-meter spire beside nineteenth-century coral-stone creek lanes",
        detail: "Inspired by the six-petaled Hymenocallis desert spider lily, Dubai’s skyline stands minutes from traditional wooden abra ferries crossing historic Dubai Creek."
      },
      {
        name: "Sheikh Zayed Grand Mosque & Louvre Abu Dhabi",
        lat: 24.41,
        lon: 54.47,
        kind: "culture",
        state: "Abu Dhabi",
        tagline: "82 inlaid white-marble domes beside Jean Nouvel’s geometric ‘rain of light’ museum",
        detail: "Abu Dhabi’s island museums and shimmering marble courtyards weave global artistic dialogue with traditional Islamic floral pietra dura craft."
      },
      {
        name: "Al Ain Oasis & Jebel Hafeet Tombs",
        lat: 24.21,
        lon: 55.76,
        kind: "heritage",
        state: "Abu Dhabi",
        tagline: "147,000 date palms nourished by 3,000-year falaj channels beneath beehive Bronze Age tombs",
        detail: "Shaded cool footpaths wind through terraced groves surrounded by 5,000-year-old Hafit limestone burial cairns on the slopes of Jebel Hafeet."
      },
      {
        name: "Liwa Oasis & Rub' al Khali Star Dunes",
        lat: 23.13,
        lon: 53.77,
        kind: "natural",
        state: "Abu Dhabi",
        tagline: "Towering 300-meter apricot-gold sand ridges arching over ancestral oasis forts",
        detail: "Home to the massive Tel Moreeb dune on the edge of the Empty Quarter, Liwa’s crescent of palm villages guards traditional desert astronomy and date harvests."
      },
      {
        name: "Sir Bani Yas Island & Khor Kalba Mangroves",
        lat: 24.33,
        lon: 52.60,
        kind: "wildlife",
        state: "Abu Dhabi",
        tagline: "Arabian Wildlife Park reviving wild Arabian oryx, sand gazelles, and sea turtles",
        detail: "Founded as a royal conservation reserve in 1971, this salt-dome island harbors over 17,000 free-roaming desert animals alongside an excavated seventh-century monastery."
      }
    ]
  },

  UZ: {
    endonym: "Oʻzbekiston",
    romanizedEndonym: "Oʻzbekiston",
    languageFamily: "Turkic",
    officialLanguage: "Uzbek",
    indigenousLanguage: "Uzbek (Karluk Turkic, with Karakalpak & Tajik heritage languages)",
    greeting: {
      native: "Assalomu alaykum!",
      phraseNative: "Assalomu alaykum! Keling, Oʻzbekistonning Ipak yoʻli shaharlari va dutar musiqasini kashf etaylik.",
      romanized: "Assalomu alaykum! Keling, Oʻzbekistonning Ipak yoʻli shaharlari va dutar musiqasini kashf etaylik.",
      english: "Peace be upon you! Let's discover Uzbekistan's Silk Road cities and dutar music.",
      langTag: "uz-UZ",
      languageName: "Uzbek"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "mongolian_pentatonic",
    musicTrackId: "komuz_central_asia",
    instruments: [
      {
        id: "uzbek_dutar",
        name: "Uzbek Dutar",
        family: "Two-String Silk-Strung Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "A whisper-warm mulberry lute prized for delicate solo songs across Bukhara, Fergana, and Tashkent.",
        scholarNote: "Traditionally strung with twisted silkworm gut from Margilan looms, the Uzbek dutar plays velvety harmonic intervals in lyrical Fergana-Tashkent katta ashula (‘big song’) suites and intimate Shashmaqam evenings."
      },
      {
        id: "uzbek_doira",
        name: "Doira",
        family: "Ringed Frame Drum (Membranophone)",
        voiceType: "darbuka",
        shortDesc: "A crackling brass-ringed frame drum commanding dazzling Uzbek folk dances and Khorezm lazgi.",
        scholarNote: "Wielded with astonishing finger agility by maestros in Bukhara and Khiva, the Uzbek doira punctuates UNESCO-listed Shashmaqam classical cycles and electrifying celebratory lazgi dances."
      },
      {
        id: "uzbek_gijjak",
        name: "Gijjak",
        family: "Bowed Spike Fiddle (Chordophone)",
        voiceType: "kamancheh",
        shortDesc: "A singing spherical bowed fiddle weaving intricate counterpoint beside the tanbur and dutar.",
        scholarNote: "Common across both urban Bukharan Shashmaqam orchestras and Karakalpak-Khorezm ensembles, the Uzbek gijjak mirrors microtonal vocal glides with luminous warmth."
      }
    ],
    wonder: {
      animal: "Bukhara Deer, Snow Leopard & Houbara Bustard",
      dish: "Samarkand & Tashkent Osh (Festive Spiced Lamb, Chickpea & Yellow-Carrot Plov), Tandir Samsa & Crisp Stamped Non Bread",
      landmark: "Registan Square of Samarkand, Itchan Kala of Khiva & Poi Kalyan of Bukhara",
      unesco: "Samarkand Crossroads of Cultures, Historic Centre of Bukhara, Itchan Kala (Khiva), Shakhrisyabz & Western Tien-Shan",
      festival: "Sharq Taronalari (Melodies of the Orient in Samarkand) & Navruz Sumalak Spring Feast",
      contribution: "Algebra and algorithms (al-Khwarizmi of Khorezm), Ulugh Beg’s fifteenth-century marble astronomical sextant, Margilan silk ikat (abrbandi), and Samarkand handmade mulberry paper",
      explorerFact: "The word ‘algorithm’ in every computer on Earth comes directly from the name of Muhammad ibn Musa al-Khwarizmi—a brilliant ninth-century mathematician born in Khorezm, Uzbekistan, who also wrote the foundational book on algebra!",
      navigatorSummary: "Glittering with cobalt and turquoise mosaic domes across the legendary Silk Road oases of Samarkand, Bukhara, and Khiva, Uzbekistan feels like stepping inside an illuminated manuscript. Artisans still tie-dye cloud-patterned Margilan silk ikat, hammer Samarkand mulberry paper, and share towering cauldrons of fragrant plov in shaded teahouses (choyxonas).",
      scholarNote: "One of only two doubly landlocked nations on Earth, Uzbekistan sits between the Syr Darya and Amu Darya rivers—historic Transoxiana—whose fifteenth-century Timurid Renaissance under astronomer-king Ulugh Beg calculated the sidereal year within 58 seconds using a giant subterranean marble sextant in Samarkand. Its UNESCO-listed arts encompass Bukharan-Tajik Shashmaqam, Fergana Katta Ashula, Khorezm Lazgi dance, and hand-embroidered Suzani textiles.",
      flagStory: "Horizontal stripes of turquoise sky-blue (water and Turkic heritage), white (peace), and emerald green (fertile river valleys) are edged in thin crimson lifelines; in the hoist canton, a white waxing crescent stands beside twelve five-pointed stars symbolizing the twelve months and timeless astronomical wisdom."
    },
    landmarks: [
      {
        name: "Registan Square & Shah-i-Zinda, Samarkand",
        lat: 39.65,
        lon: 66.98,
        kind: "heritage",
        state: "Samarkand",
        tagline: "Three monumental lapis-and-gold madrasahs framing Central Asia’s grandest plaza",
        detail: "Alongside Ulugh Beg’s fifteenth-century astronomical observatory and the glowing azure mausoleum avenue of Shah-i-Zinda, Samarkand dazzles with Timurid geometric tilework."
      },
      {
        name: "Historic Centre of Bukhara (Poi Kalyan & Ark)",
        lat: 39.77,
        lon: 64.42,
        kind: "heritage",
        state: "Bukhoro",
        tagline: "1127 Kalyan Minaret, domed silk bazaars, and serene Lyabi-Hauz mulberry pool",
        detail: "So breathtaking that even Genghis Khan spared the 47-meter brick Kalyan Minaret in 1220, Bukhara preserves over 140 medieval architectural monuments."
      },
      {
        name: "Itchan Kala Walled City, Khiva",
        lat: 41.38,
        lon: 60.36,
        kind: "heritage",
        state: "Khorezm",
        tagline: "Intact amber-mudbrick desert oasis fortress of 213 carved wooden Juma pillars",
        detail: "Enclosed by towering 10-meter sloped clay ramparts, Khiva’s turquoise Kalta Minor tower and tiled Tash Khauli palace glow like a desert mirage at dusk."
      },
      {
        name: "Margilan Silk Ikat & Rishtan Ceramics, Fergana Valley",
        lat: 40.47,
        lon: 71.72,
        kind: "culture",
        state: "Ferghana",
        tagline: "Living craft valley of cloud-dyed khan-atlas silk and turquoise quartz-glazed pottery",
        detail: "Master weavers bind thousands of silk threads by hand before dyeing to create Uzbekistan’s unmistakable shimmering abrbandi (‘cloud-bound’) fabrics."
      },
      {
        name: "Chatkal Biosphere & Chimgan Tien Shan Peaks",
        lat: 41.52,
        lon: 70.03,
        kind: "wildlife",
        state: "Tashkent",
        tagline: "Alpine juniper slopes and wild pistachio valleys sheltering snow leopards and marmots",
        detail: "Rising east of Tashkent above emerald Lake Charvak, Uzbekistan’s Western Tien-Shan mountains harbor wild ancestors of cultivated apples, tulips, and walnuts."
      }
    ]
  },

  VN: {
    endonym: "Việt Nam",
    romanizedEndonym: "Việt Nam",
    languageFamily: "Austroasiatic (Vietic)",
    officialLanguage: "Vietnamese",
    indigenousLanguage: "Vietnamese (with Tày, Thái, Mường, Khmer, Hmong, Cham & Ede languages—54 ethnic groups)",
    greeting: {
      native: "Xin chào!",
      phraseNative: "Xin chào! Hãy cùng khám phá văn hóa và tiếng đàn bầu kỳ diệu của Việt Nam.",
      romanized: "Xin chào! Hãy cùng khám phá văn hóa và tiếng đàn bầu kỳ diệu của Việt Nam.",
      english: "Hello! Let's explore the culture and magical đàn bầu music of Vietnam together.",
      langTag: "vi-VN",
      languageName: "Vietnamese"
    },
    musicRegion: "east_asian_pentatonic",
    scaleId: "chinese_pentatonic",
    musicTrackId: "dan_bau_vietnam",
    instruments: [
      {
        id: "dan_bau",
        name: "Đàn bầu",
        family: "Single-String Harmonic Monochord Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "Vietnam’s astonishing one-string zither that conjures ghostly, singing voices purely from harmonics.",
        scholarNote: "Uniquely indigenous to Vietnam, the đàn bầu sounds only bell-like natural overtones plucked with a bamboo stick while the left hand flexes a flexible buffalo-horn or bamboo stem—bending pitches effortlessly across six Vietnamese linguistic tones."
      },
      {
        id: "dan_tranh",
        name: "Đàn tranh",
        family: "16-to-17-String Bridged Zither (Chordophone)",
        voiceType: "guzheng",
        shortDesc: "A sparkling curved paulownia zither shimmering through Hue royal Nhã nhạc and southern Đờn ca tài tử.",
        scholarNote: "Pivotal in both Hue’s UNESCO-listed imperial court orchestra and Mekong Delta chamber ensembles, the steel-strung đàn tranh glitters with cascading finger-picks and poignant left-hand pitch inflections."
      },
      {
        id: "sao_truc",
        name: "Sáo trúc",
        family: "Transverse Mountain Bamboo Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "A clear, lyrical bamboo flute echoing over Red River rice fields and northern highland terraces.",
        scholarNote: "Carved from aged northern mountain bamboo, the six-to-ten-hole sáo trúc ornaments pastoral Quan họ love duets and buoyant Ca trù poetic recitations."
      }
    ],
    wonder: {
      animal: "Saola (‘Asian Unicorn’), Delacour’s Langur & Red-Shanked Douc",
      dish: "Fragrant Phở Beef Noodle Broth, Crispy Bánh Mì Baguette, Bún Chả & Iced Cà Phê Sữa Đá",
      landmark: "Hạ Long Bay Limestone Towers, Sơn Đoòng Cave & Lantern-Lit Hội An",
      unesco: "Hạ Long Bay–Cát Bà, Hội An Ancient Town, Complex of Huế Monuments, Mỹ Sơn Sanctuary, Tràng An & Phong Nha–Kẻ Bàng",
      festival: "Tết Nguyên Đán (Lunar New Year) & Hội An Full-Moon Lantern Night",
      contribution: "Múa rối nước traditional water-puppet theater, graceful áo dài silk tunic tailoring, Đông Sơn bronze ceremonial drums (600 BCE), and the harmonic đàn bầu monochord",
      explorerFact: "Hidden inside Vietnam’s Phong Nha–Kẻ Bàng jungle sits Hang Sơn Đoòng—the biggest cave ever discovered on Earth, so gigantic that it has its own underground river, its own rainforest jungle, and its own misty clouds right inside!",
      navigatorSummary: "Curving like an emerald dragon along 3,260 kilometers of South China Sea coastline, Vietnam shifts from cloud-carved Hmong rice terraces in Sa Pa and misty Hạ Long karst bays to lantern-draped Hội An canals and the bustling floating markets of the Mekong Delta. Vibrant street-food artistry, graceful silk áo dài, and lyrical music shine everywhere.",
      scholarNote: "Vietnamese is the largest language in the Austroasiatic family, enriched by six lexical tones and written in Quốc Ngữ—a diacritic-rich Latin orthography perfected in the seventeenth century—coexisting with 53 ethnic minority communities from Central Highlands Gong-culture groups to Austronesian Cham builders of Mỹ Sơn. Bronze Age Đông Sơn culture (first millennium BCE) cast giant relief-decorated bronze drums traded across Southeast Asia.",
      flagStory: "A luminous crimson banner honors historical sacrifice and vitality, centered on a radiant golden five-pointed star symbolizing unity across Vietnam’s scholars, farmers, artisans, merchants, and citizens."
    },
    landmarks: [
      {
        name: "Hạ Long Bay & Cát Bà Archipelago",
        lat: 20.91,
        lon: 107.18,
        kind: "natural",
        state: "Quang Ninh",
        tagline: "Nearly 2,000 jungle-crowned limestone pillars rising from emerald Gulf of Tonkin waters",
        detail: "Meaning ‘Descending Dragon,’ this seascape harbors floating fishing villages, tidal sea caves, and the critically endangered golden-headed Cát Bà langur."
      },
      {
        name: "Phong Nha–Kẻ Bàng & Hang Sơn Đoòng",
        lat: 17.55,
        lon: 106.28,
        kind: "natural",
        state: "Quang Binh",
        tagline: "400-million-year karst wilderness concealing Earth’s largest subterranean cave passage",
        detail: "Colossal collapsed dolines let sunlight stream down into cave-floor jungles while subterranean emerald rivers wind beneath ancient limestone massifs."
      },
      {
        name: "Hội An Ancient Town & Imperial Huế",
        lat: 15.88,
        lon: 108.33,
        kind: "heritage",
        state: "Quang Nam",
        tagline: "Ochre-walled river port glowing with hand-sewn silk lanterns and a 1593 covered bridge",
        detail: "Once a bustling sixteenth-century spice and porcelain port linking Japanese, Chinese, and Southeast Asian traders, Hội An lights up every full moon without electric streetlamps."
      },
      {
        name: "Hanoi Old Quarter & Water Puppetry",
        lat: 21.03,
        lon: 105.85,
        kind: "city",
        state: "Ha Noi",
        tagline: "Millennium-old guild streets encircling Sword Lake and the 1070 Temple of Literature",
        detail: "Founded as Thăng Long in 1010 CE, Hanoi pairs thirty-six historic craft streets and shaded French-Indochinese boulevards with Red River water-puppet theater."
      },
      {
        name: "Mù Cang Chải & Sa Pa Terraced Highlands",
        lat: 22.33,
        lon: 103.84,
        kind: "culture",
        state: "Lao Cai",
        tagline: "Sculpted golden rice staircases cascading beneath 3,143-meter Fansipan peak",
        detail: "Carved by Hmong, Dao, and Giáy highland communities across steep Hoàng Liên Sơn ridges, mirror-like flooded terraces turn dazzling gold every autumn harvest."
      }
    ]
  },

  YE: {
    endonym: "اليمن",
    romanizedEndonym: "Al-Yaman",
    languageFamily: "Afroasiatic (Semitic)",
    officialLanguage: "Arabic",
    indigenousLanguage: "Yemeni Arabic (with Soqotri & Mehri Modern South Arabian languages)",
    greeting: {
      native: "أهلاً وسهلاً! حياك الله!",
      phraseNative: "حياك الله! لنتعرف على العمارة اليمنية وألحان القنبوس وجزيرة سقطرى.",
      romanized: "Ḥayyāk Allāh! Li-nata‘arraf ‘alā al-‘imārah al-Yamaniyyah wa alḥān al-Qanbūs wa Jazīrat Suquṭrā.",
      english: "May God grant you life! Let's discover Yemeni architecture, qanbus melodies, and Socotra Island.",
      langTag: "ar-YE",
      languageName: "Arabic"
    },
    musicRegion: "middle_east_maqam",
    scaleId: "maqam_bayati",
    musicTrackId: "oud_arabic",
    instruments: [
      {
        id: "qanbus",
        name: "Qanbus (Yemeni Oud)",
        family: "Carved Skin-Faced Short Lute (Chordophone)",
        voiceType: "oud",
        shortDesc: "Yemen’s heirloom hollowed-wood lute—ancestor of maritime gambus lutes from Zanzibar to Borneo.",
        scholarNote: "Carved from a single piece of tanab wood with a parchment-covered soundbox and four courses, the Yemeni qanbus accompanies UNESCO-inscribed Al-Ghina al-San’ani poetic song suites—where a single vocalist weaves classical humayni verse in Sana’a’s stained-glass mafraj rooms."
      },
      {
        id: "sahni_darbuka",
        name: "Sahn Nuhasi & Marfa' Percussion",
        family: "Spun Copper Tray & Kettle Drums (Membranophone & Idiophone)",
        voiceType: "darbuka",
        shortDesc: "A ringing brass platter balanced on the thumbs and crisp drums guiding Sana’a’s rhythmic dances.",
        scholarNote: "Unique to San’ani classical salons, a virtuoso balances a large resonant copper tray (sahn nuhasi) on both thumbs, tapping delicate ringing rhythmic cycles beneath the qanbus while deep marfa’ drums propel festive Bara’ highland circle dances."
      },
      {
        id: "yemeni_mizmar",
        name: "Mizmar & Qasabah (Yemeni Flute)",
        family: "Twin-Reed Pipe & Mountain Flute (Aerophone)",
        voiceType: "flute",
        shortDesc: "Spirited highland pipes echoing from terraced Haraz coffee peaks down to Tihamah coastal towns.",
        scholarNote: "Driving energetic Bara’ celebratory dances and harvest festivals across Yemen’s dramatic escarpments, circular-breathed cane pipes layer vibrant modal melodies over crisp drum cadences."
      }
    ],
    wonder: {
      animal: "Socotra Cormorant, Socotra Starling & Arabian Gazelle",
      dish: "Saltah Bubbling Fenugreek-Froth Stone-Pot Stew, Mandi Smoked Spiced Lamb & Sidr Mountain Honey",
      landmark: "Old City of Sana'a Gingerbread Towers, Shibam Mudbrick Skyscrapers & Socotra Dragon's Blood Trees",
      unesco: "Old City of Sana'a, Old Walled City of Shibam, Historic Town of Zabid, Socotra Archipelago & Landmarks of the Ancient Kingdom of Saba (Marib)",
      festival: "Traditional Bara' Highland Dance & Hadhrami Dan Poetic Gatherings",
      contribution: "Earliest brewed coffee cultivation & Mocha port trade (Coffea arabica), 500-year multi-story mudbrick skyscrapers in Shibam, and ancient Sabaean Marib Dam engineering",
      explorerFact: "Long before New York or Chicago existed, builders in Shibam, Yemen constructed a whole city of 500-year-old apartment skyscrapers up to 8 stories high out of pure sun-dried mudbricks—and Yemen’s Socotra Island grows umbrella-shaped Dragon’s Blood trees found nowhere else on Earth!",
      navigatorSummary: "Known to classical geographers as Arabia Felix (‘Fortunate Arabia’) for its monsoon-green coffee terraces and spice ports, Yemen boasts some of Earth’s most breathtaking vernacular architecture and botanical wonders. Frosted white-gypsum tower houses in Sana’a, the soaring adobe skyline of Shibam, and Socotra’s otherworldly umbrella forests testify to extraordinary ingenuity.",
      scholarNote: "Ancient South Arabian kingdoms—Saba (Sheba), Qataban, Ma’in, and Himyar—engineered the colossal Marib Dam by the eighth century BCE and inscribed monumental geometric Musnad script along incense routes. Beyond Yemeni Arabic, the isolated Socotra Archipelago preserves the endangered Soqotri language (Modern South Arabian) alongside 37% endemic plant species including Dracaena cinnabari.",
      flagStory: "Three crisp horizontal stripes pair crimson red (unity and perseverance), pure white (hope for a bright peaceful future), and black (memory of historic eras)."
    },
    landmarks: [
      {
        name: "Old City of Sana'a",
        lat: 15.35,
        lon: 44.21,
        kind: "heritage",
        state: "Amanat Al Asimah",
        tagline: "2,500-year walled highland capital of six-story baked-brick towers trimmed in gypsum lace",
        detail: "Over 6,000 multi-story tower houses crowned with arched stained-glass qamariya windows cluster around lively spice souqs and traditional terraced urban gardens."
      },
      {
        name: "Old Walled City of Shibam, Hadhramaut",
        lat: 15.93,
        lon: 48.63,
        kind: "heritage",
        state: "Hadramawt",
        tagline: "‘Manhattan of the Desert’: 500-year-old eight-story mudbrick apartment towers",
        detail: "Rising dramatically from a cliff-walled desert wadi, nearly 500 closely packed lime-topped clay skyscrapers demonstrate one of history’s earliest vertical urban plans."
      },
      {
        name: "Socotra Archipelago (Diksam Dragon's Blood Forest)",
        lat: 12.50,
        lon: 53.92,
        kind: "wildlife",
        state: "Hadramawt",
        tagline: "‘Galápagos of the Indian Ocean’ crowned by prehistoric umbrella-shaped Dracaena trees",
        detail: "Separated from mainland continents for millions of years, Socotra nurtures bottle-trunked desert roses, crimson-sap Dragon’s Blood trees, and over 90% endemic reptiles."
      },
      {
        name: "Haraz Mountain Coffee Terraces & Al-Hajjarah",
        lat: 15.08,
        lon: 43.74,
        kind: "natural",
        state: "San`a'",
        tagline: "Clifftop stone fortress villages soaring above ancient heirloom Arabica coffee stairs",
        detail: "Hanging above swirling monsoon clouds at 2,500 meters, these ancestral terraced valleys birthed the world’s earliest roasted Mocha coffee trade."
      },
      {
        name: "Historic Town of Zabid & Marib Ancient Dam",
        lat: 14.20,
        lon: 43.32,
        kind: "heritage",
        state: "Al Hudaydah",
        tagline: "Medieval brick university town where algebra scholar al-Jabr lineages flourished",
        detail: "Zabid’s intricate whitewashed brickwork and eighty-plus historic mosques served for centuries as a premier center of Islamic mathematics, astronomy, and calligraphy."
      }
    ]
  }
};

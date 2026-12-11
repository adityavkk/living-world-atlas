// Living World Atlas — Complete Regional Cultural, Linguistic, Ethnomusicological & Landmark Dataset: AFRICA (54 Sovereign Nations)
// Strictly curated with authentic indigenous language families (zero colonial Indo-European mislabeling),
// authentic indigenous instruments, 100% unique flag stories, festivals, contributions, scholar notes,
// local greetings, and 4–6 real geographically verified landmarks per country.

export const AFRICA_DATA = {
  // ========================== NORTH AFRICA (7) ==========================
  DZ: {
    endonym: 'الجزائر',
    romanizedEndonym: 'Al-Jazā’ir',
    biome: 'desert',
    biomeLabel: 'Tassili Rock Plateaus, Sahara Erg & Tell Atlas',
    languageFamily: 'Afro-Asiatic (Semitic & Amazigh)',
    officialLanguage: 'Arabic & Tamazight (official)',
    indigenousLanguage: 'Algerian Arabic (Darja), Kabyle, Chaoui & Tuareg (Tamasheq)',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_bayati',
    instruments: [
      {
        id: 'imzad',
        name: 'Imzad',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        shortDesc: 'A sacred Tuareg gourd fiddle played exclusively by women across the Hoggar Sahara.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, the imzad stretches a single bundle of horsehair over a leather-covered calabash resonator to accompany heroic Tamasheq desert poetry.',
        voiceType: 'erhu'
      },
      {
        id: 'algerian_mandole',
        name: 'Algerian Mandole',
        family: 'Flat-Backed Plucked Lute (Chordophone)',
        shortDesc: 'A resonant pear-shaped ten-string lute that drives Algiers Chaabi ballads and Kabyle songs.',
        scholarNote: 'Perfected in Algiers in the 1930s by luthier Jean Bélido for master El Hadj M’Hamed El Anka, the mandole’s microtonal fretting bridges Andalusi modal suites and urban Chaabi storytelling.',
        voiceType: 'oud'
      },
      {
        id: 'darbuka_dz',
        name: 'Darbuka & Bendir',
        family: 'Goblet & Frame Drums (Membranophone)',
        shortDesc: 'Crisp clay goblet drums and snare-strung frame drums energizing Raï and Amazigh dances.',
        scholarNote: 'From Oran’s syncopated gasba-and-darbuka Raï grooves to Kabyle bendir frame-drum choruses, percussion anchors Algeria’s coastal and mountain rhythms alike.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'مرحباً! Azul!',
      phraseNative: 'مرحباً بكم في الجزائر! Azul fell-awen deg Dzayer!',
      romanized: 'Marḥaban bikum fī al-Jazā’ir! Azul fell-awen deg Dzayer!',
      english: 'Welcome to Algeria! Greetings to you in Algeria (Arabic & Tamazight)!',
      langTag: 'ar-DZ',
      languageName: 'Algerian Arabic & Tamazight'
    },
    wonder: {
      animal: 'Fennec Fox (National Animal) & Saharan Cheetah',
      dish: 'Chakhchoukha Flatbread Stew, Almond Makroud & Mint Tea',
      landmark: 'Tassili n’Ajjer Prehistoric Rock Galleries & Casbah of Algiers',
      unesco: 'Tassili n’Ajjer (15,000+ Ancient Paintings), Timgad, M’Zab Valley & Casbah of Algiers',
      festival: 'Sebiba Tuareg Peace Festival of Djanet & Timgad Music Festival',
      contribution: 'Prehistoric “Green Sahara” rock art, Andalusi-Chaabi & Raï music, and UNESCO Tuareg imzad heritage',
      explorerFact: 'Over 10,000 years ago, Algeria’s Sahara was lush with rivers and grasslands—ancient artists painted more than 15,000 giraffes, hippos, and swimmers onto Tassili’s sandstone cliffs!',
      navigatorSummary: 'Africa’s largest nation stretches from luminous Mediterranean white terraces in Algiers and Roman triumphal arches at Timgad deep into the volcanic spires of the Hoggar Mountains.',
      scholarNote: 'Algeria unites Semitic Arabic and ancient Amazigh (Kabyle, Chaoui, Mozabite, Tamasheq) branches of Afro-Asiatic speech, mirrored in a soundscape moving from Andalusi nuba orchestras and Algiers Chaabi to Tuareg imzad poetry and Oran Raï.',
      flagStory: 'Equal vertical halves of emerald green (nature and prosperity) and pure white (peace) center a crimson waxing crescent and five-pointed star symbolizing liberty and heritage.'
    },
    landmarks: [
      {
        name: 'Casbah of Algiers',
        lat: 36.78,
        lon: 3.06,
        kind: 'heritage',
        state: 'Alger',
        tagline: 'Steep labyrinthine Ottoman-era citadel overlooking the Mediterranean bay',
        detail: 'Whitewashed courtyard houses, cedar-carved mosques, and winding stairways cascade down from the historic citadel toward the gleaming harbor of Algiers.'
      },
      {
        name: 'Tassili n’Ajjer Plateau',
        lat: 25.30,
        lon: 9.50,
        kind: 'natural',
        state: 'Illizi',
        tagline: 'Stone forest holding 15,000+ prehistoric Green Sahara rock paintings',
        detail: 'Towering sandstone arches and eroded rock pillars shelter one of Earth’s richest open-air galleries of Neolithic wildlife and pastoral art dating back 10,000 years.'
      },
      {
        name: 'Roman Ruins of Timgad',
        lat: 35.48,
        lon: 6.47,
        kind: 'heritage',
        state: 'Batna',
        tagline: 'Masterpiece of Roman urban grid planning at the foot of the Aurès Mountains',
        detail: 'Founded in 100 CE by Emperor Trajan, Timgad’s colonnaded avenues, Triumphal Arch, and 3,500-seat theater were preserved beneath desert sands for centuries.'
      },
      {
        name: 'Hoggar Mountains & Assekrem',
        lat: 23.27,
        lon: 5.63,
        kind: 'natural',
        state: 'Tamanghasset',
        tagline: 'Dramatic basalt volcanic spires rising out of the deep southern Sahara',
        detail: 'Jagged volcanic plugs pierce the desert plateau near Mount Tahat, offering surreal sunrises across the traditional Tuareg homeland of Ahaggar.'
      },
      {
        name: 'M’Zab Valley Pentapolis',
        lat: 32.49,
        lon: 3.67,
        kind: 'culture',
        state: 'Ghardaïa',
        tagline: 'Five fortified 11th-century pastel oasis towns built for desert sustainability',
        detail: 'Mozabite architects crafted tiered terraced towns crowned by tapered minarets and ingenious flash-flood irrigation systems that inspired modernists like Le Corbusier.'
      }
    ]
  },

  EG: {
    endonym: 'مصر',
    romanizedEndonym: 'Miṣr',
    biome: 'desert',
    biomeLabel: 'Nile River Oasis, Sinai Peaks & Golden Sahara',
    languageFamily: 'Afro-Asiatic (Semitic & Egyptian)',
    officialLanguage: 'Arabic (official)',
    indigenousLanguage: 'Egyptian Arabic (Maṣrī), Nubian (Nobiin) & Siwi Amazigh',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_hijaz',
    instruments: [
      {
        id: 'egyptian_oud',
        name: 'Egyptian Oud',
        family: 'Fretless Pear-Shaped Lute (Chordophone)',
        shortDesc: 'The deep, honey-toned fretless lute at the heart of Cairo’s classic takht ensembles.',
        scholarNote: 'Built with a broad spruce soundboard and three carved shamsiyyat rosettes, the Egyptian oud leads microtonal maqam modulations in classical tarab suites and Nubian songs.',
        voiceType: 'oud'
      },
      {
        id: 'egyptian_qanun',
        name: 'Qanun',
        family: 'Plucked Trapezoidal Zither (Chordophone)',
        shortDesc: 'A sparkling 78-string lap zither fitted with tiny brass levers for quarter-tone intervals.',
        scholarNote: 'Plucked with tortoiseshell plectra worn on both index fingers, the qanun’s hinged mandal levers flip pitch by precise microtonal commas during live maqam improvisation.',
        voiceType: 'harp'
      },
      {
        id: 'egyptian_darbuka',
        name: 'Tabla (Egyptian Darbuka)',
        family: 'Goblet Hand Drum (Membranophone)',
        shortDesc: 'The expressive goblet drum whose rolling “doum” and crisp “tek” accents drive baladi dance.',
        scholarNote: 'Often inlaid with luminous mother-of-pearl, the Egyptian tabla articulates classic iqaat cycles such as maqsum, saidi, and baladi across Nubian, Upper Egyptian, and Cairene music.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'مرحباً! أهلاً بكم في مصر!',
      phraseNative: 'مرحباً! أهلاً بكم في مصر، أرض النيل والحضارة العريقة.',
      romanized: 'Marḥaban! Ahlan bikum fī Miṣr, arḍ an-Nīl wal-ḥaḍārah al-‘arīqah.',
      english: 'Hello! Welcome to Egypt (Miṣr), land of the Nile and enduring civilization.',
      langTag: 'ar-EG',
      languageName: 'Egyptian Arabic (Maṣrī)'
    },
    wonder: {
      animal: 'Steppe Eagle & Red Sea Dugong',
      dish: 'Koshari Lentil-Rice Bowl, Ful Medames & Crispy Ta’ameya',
      landmark: 'Great Pyramids of Giza & Karnak Temple in Luxor',
      unesco: 'Memphis & Giza Necropolis, Ancient Thebes, Abu Simbel & Historic Cairo',
      festival: 'Sham El-Nessim Spring Picnic & Abu Simbel Solar Alignment',
      contribution: 'Hieroglyphic writing, papyrus paper, 365-day solar calendar, and monumental limestone engineering',
      explorerFact: 'Twice every year on February 22 and October 22, the rising sun shines straight down a 60-meter carved stone corridor inside Abu Simbel temple to illuminate Ramesses II’s statues!',
      navigatorSummary: 'Sustained by the fertile green ribbon of the Nile River slicing through the eastern Sahara to the Mediterranean and Red Seas, Egypt (Miṣr) bridges 5,000 years of pharaonic, Nubian, Coptic, and Islamic heritage.',
      scholarNote: 'Egyptian Arabic (Maṣrī) retains deep lexical echoes of ancient Egyptian and Coptic alongside Nubian in the south and Siwi Amazigh in the Western Desert; Cairo’s takht chamber ensemble of oud, qanun, ney, and riqq defined 20th-century Arab tarab.',
      flagStory: 'Red (courage and struggle), white (bright future), and black (overcoming past oppression) horizontal bands carry the golden Eagle of Saladin holding a scroll inscribed with “Miṣr.”'
    },
    landmarks: [
      {
        name: 'Great Pyramids of Giza',
        lat: 29.98,
        lon: 31.13,
        kind: 'heritage',
        state: 'Al Jizah',
        tagline: 'Last surviving Wonder of the Ancient World beside the Great Sphinx',
        detail: 'Constructed over 4,500 years ago from more than two million limestone blocks, the Great Pyramid of Khufu stood as the tallest human-made structure on Earth for nearly four millennia.'
      },
      {
        name: 'Karnak Temple & Valley of the Kings',
        lat: 25.72,
        lon: 32.66,
        kind: 'heritage',
        state: 'Luxor',
        tagline: 'Colossal forest of painted sandstone columns and royal New Kingdom tombs',
        detail: 'Straddling both banks of the Nile at ancient Thebes, Karnak’s Great Hypostyle Hall rises with 134 giant columns opposite the painted subterranean tombs of Tutankhamun and Hatshepsut.'
      },
      {
        name: 'Abu Simbel Rock Temples',
        lat: 22.34,
        lon: 31.63,
        kind: 'heritage',
        state: 'Aswan',
        tagline: 'Twin cliff-carved Nubian sanctuaries relocated block by block above Lake Nasser',
        detail: 'Guarded by four 20-meter seated colossi of Ramesses II, this UNESCO rescue landmark was dismantled and reassembled 65 meters higher in the 1960s while preserving its twice-yearly solar alignment.'
      },
      {
        name: 'Bibliotheca Alexandrina',
        lat: 31.21,
        lon: 29.91,
        kind: 'culture',
        state: 'Al Iskandariyah',
        tagline: 'Sun-disc Mediterranean library honoring antiquity’s legendary seat of learning',
        detail: 'Its tilted granite exterior is engraved with characters from over 120 human scripts, celebrating Alexandria’s enduring role as a bridge between Africa and the Mediterranean.'
      },
      {
        name: 'Mount Sinai & Saint Catherine’s Monastery',
        lat: 28.54,
        lon: 33.97,
        kind: 'natural',
        state: 'Janub Sina\'',
        tagline: 'Granite summit rising above one of the world’s oldest continuous monastic libraries',
        detail: 'Nestled in rugged red-granite peaks of southern Sinai, the 6th-century fortified sanctuary guards ancient illuminated manuscripts below a famed sunrise pilgrimage trail.'
      },
      {
        name: 'Siwa Oasis & Salt Lakes',
        lat: 29.20,
        lon: 25.52,
        kind: 'natural',
        state: 'Matruh',
        tagline: 'Emerald palm gardens, mud-salt Shali fortress, and buoyant turquoise pools',
        detail: 'Surrounded by the Great Sand Sea near the Libyan border, Siwa is home to Egypt’s distinct Siwi Amazigh community and the ancient Temple of the Oracle.'
      }
    ]
  },

  LY: {
    endonym: 'ليبيا',
    romanizedEndonym: 'Lībiyā',
    biome: 'desert',
    biomeLabel: 'Saharan Sand Seas, Oasis Lakes & Classical Coasts',
    languageFamily: 'Afro-Asiatic (Semitic & Amazigh)',
    officialLanguage: 'Arabic (official)',
    indigenousLanguage: 'Libyan Arabic, Nafusi Amazigh, Tamahaq (Tuareg) & Tedaga (Tebu)',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'darbuka_middle_east',
    scaleId: 'maqam_bayati',
    instruments: [
      {
        id: 'libyan_oud',
        name: 'Malouf Oud',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'A warm-voiced lute leading Tripoli and Benghazi’s classical Andalusi malouf suites.',
        scholarNote: 'Preserved by Libyan zawiya ensembles for centuries, the malouf oud weaves lyrical microtonal preludes in maqam Bayati and Rast alongside choral strophic poetry.',
        voiceType: 'oud'
      },
      {
        id: 'zukra_ney',
        name: 'Zukra & Magruna Reed Pipes',
        family: 'Double-Reed & Bagpipe Aerophone',
        shortDesc: 'Jubilant circular-breathed cane pipes that herald weddings and oasis gatherings.',
        scholarNote: 'Paired with a leather air-reservoir bag (zukra) or played directly as double clarinets (magruna), these reeds sustain vibrant modal melodies across Tripolitania and Cyrenaica.',
        voiceType: 'flute'
      },
      {
        id: 'libyan_darbuka',
        name: 'Darbuka & Daff',
        family: 'Goblet & Frame Percussion (Membranophone)',
        shortDesc: 'Resonant clay goblet drums and tambourines propelling Libyan folk dance cycles.',
        scholarNote: 'In desert oasis gatherings and coastal malouf nights alike, brisk 6/8 and 4/4 darbuka patterns interact with communal handclapping and Tuareg tende mortar drums.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'مرحباً! أهلاً بكم في ليبيا!',
      phraseNative: 'مرحباً! أهلاً بكم في ليبيا، بين آثار المتوسط وواحات الصحراء.',
      romanized: 'Marḥaban! Ahlan bikum fī Lībiyā, bayna āthār al-Mutawassiṭ wa wāḥāt aṣ-Ṣaḥrā’.',
      english: 'Hello! Welcome to Libya, between Mediterranean antiquities and Saharan oases.',
      langTag: 'ar-LY',
      languageName: 'Libyan Arabic & Nafusi Amazigh'
    },
    wonder: {
      animal: 'Barbary Sheep (Aoudad) & Saharan Striped Polecat',
      dish: 'Bazeen Barley Dome Stew, Spiced Couscous & Peanuts-Topped Mint Tea',
      landmark: 'Roman Maritime Columns of Leptis Magna & Ubari Desert Lakes',
      unesco: 'Leptis Magna, Sabratha, Ancient Cyrene, Old Town of Ghadamès & Tadrart Acacus',
      festival: 'Ghadamès Autumn Oasis Heritage Festival & Ghat Tuareg Gathering',
      contribution: 'Best-preserved Roman maritime city in Africa (Leptis Magna), ancient Saharan mud-brick passive cooling, and 12,000-year Acacus rock art',
      explorerFact: 'Hidden amid towering golden Sahara dunes in southwestern Libya shimmer the emerald oasis pools of the Ubari Lakes—while coastal Leptis Magna preserves an entire Roman city by the sea!',
      navigatorSummary: 'Stretching along Africa’s longest Mediterranean coastline and deep into the Fezzan desert, Libya preserves Phoenician, Greek, Roman, Amazigh, Tuareg, and Arab crossroads.',
      scholarNote: 'Libya’s Afro-Asiatic heritage encompasses Libyan Arabic and Nafusi Amazigh in the western mountains alongside southern Tuareg Tamahaq and Nilo-Saharan Tebu, expressed musically through Tripoli malouf and Fezzan desert song.',
      flagStory: 'Red honors Fezzan, black honors Cyrenaica, and green honors Tripolitania—uniting Libya’s three historic regions around a white crescent and five-pointed star of hope.'
    },
    landmarks: [
      {
        name: 'Archaeological Site of Leptis Magna',
        lat: 32.64,
        lon: 14.29,
        kind: 'heritage',
        state: 'Al Marqab',
        tagline: 'Monumental Roman port city of Emperor Septimius Severus beside the sea',
        detail: 'Triumphal arches, a marble Severan Basilica, colonnaded forum, and seaside theater make Leptis Magna one of the grandest surviving cities of the Roman Mediterranean.'
      },
      {
        name: 'Tadrart Acacus Rock Art',
        lat: 24.83,
        lon: 10.33,
        kind: 'heritage',
        state: 'Ghat',
        tagline: 'Sculpted sandstone arches painted across twelve millennia of climate change',
        detail: 'Thousands of vivid rock engravings and paintings chronicle how the deep Sahara shifted from lush giraffe-filled savannas to horse chariots and camel caravans.'
      },
      {
        name: 'Ubari Oasis Lakes',
        lat: 26.69,
        lon: 13.34,
        kind: 'natural',
        state: 'Wadi al Hayaa',
        tagline: 'Palm-fringed saltwater oasis lakes cradled inside towering amber sand dunes',
        detail: 'Remnants of a vast prehistoric Saharan mega-lake, mirror-like pools such as Umm al-Maa glow emerald amid the sweeping dunes of the Idehan Ubari Sand Sea.'
      },
      {
        name: 'Ancient Greek City of Cyrene',
        lat: 32.82,
        lon: 21.86,
        kind: 'heritage',
        state: 'Al Jabal al Akhdar',
        tagline: 'Terraced Hellenic sanctuary of Apollo overlooking the Green Mountain plateau',
        detail: 'Founded in 631 BCE and birthplace of the astronomer Eratosthenes—who calculated Earth’s circumference—Cyrene preserves Doric temples, cliff necropolises, and a sweeping sanctuary.'
      },
      {
        name: 'Old Town of Ghadamès',
        lat: 30.13,
        lon: 9.50,
        kind: 'culture',
        state: 'Ghadamis',
        tagline: '“Pearl of the Desert” famous for shaded whitewashed roof-terrace walkways',
        detail: 'Its ingenious vertically zoned mud-brick architecture channels cool desert breezes through covered alleyways below sun-drenched interconnected rooftops.'
      }
    ]
  },

  MA: {
    endonym: 'المغرب',
    romanizedEndonym: 'Al-Maghrib',
    biome: 'desert',
    biomeLabel: 'Atlas Mountains, Sahara Erg & Atlantic Medinas',
    languageFamily: 'Afro-Asiatic (Amazigh & Semitic)',
    officialLanguage: 'Arabic & Amazigh / Tamazight (official)',
    indigenousLanguage: 'Moroccan Arabic (Darija), Tashelhit, Central Atlas Tamazight & Tarifit',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_hijaz',
    instruments: [
      {
        id: 'guembri',
        name: 'Guembri (Sintir)',
        family: 'Three-Stringed Bass Skin Lute (Chordophone)',
        shortDesc: 'The earthy, resonant Gnawa bass lute carved from cedar and covered in camel skin.',
        scholarNote: 'Played by Gnawa maâlem masters, the fretless three-stringed guembri doubles as both hypnotic bass melody instrument and percussive soundboard beneath clattering iron qraqeb.',
        voiceType: 'oud'
      },
      {
        id: 'moroccan_oud',
        name: 'Andalusi Oud (Oud Ramal)',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'The refined court lute carrying centuries-old Moroccan-Andalusi al-Ala chamber suites.',
        scholarNote: 'Preserved in Fez, Tetouan, and Rabat, the Andalusi oud weaves eleven surviving orchestral nuba suites spanning twilight to dawn modes.',
        voiceType: 'oud'
      },
      {
        id: 'bendir_darbuka',
        name: 'Bendir & Taarija',
        family: 'Frame & Clay Goblet Drums (Membranophone)',
        shortDesc: 'Snare-buzzed Amazigh frame drums and painted clay hand drums driving ahwash circles.',
        scholarNote: 'Warming goatskin bendir heads over embers tunes dozens of drummers to a single resonant pitch for Atlas Mountain ahwash and ahidous communal dances.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'مرحباً بكم! Azul!',
      phraseNative: 'مرحباً بكم في المغرب! Azul fllawen gh Lmeghrib!',
      romanized: 'Marḥaban bikum fī al-Maghrib! Azul fllawen gh Lmeghrib!',
      english: 'Welcome to Morocco! Greetings to you in Morocco (Arabic & Amazigh)!',
      langTag: 'ar-MA',
      languageName: 'Moroccan Arabic (Darija) & Amazigh'
    },
    wonder: {
      animal: 'Barbary Macaque & Atlas Fennec Fox',
      dish: 'Slow-cooked Apricot Tagine, Seven-Vegetable Couscous & Mint Tea',
      landmark: 'Blue-Washed Chefchaouen & Ancient Medina of Fez',
      unesco: 'Medina of Fez, Marrakesh, Ksar of Aït Benhaddou & UNESCO Gnaoua Heritage',
      festival: 'Essaouira Gnaoua World Music Festival & Fez Festival of World Sacred Music',
      contribution: 'Al-Qarawiyyin (founded 859 CE by Fatima al-Fihri, world’s oldest continuously operating university), geometric zellige tilework, and Gnaoua trance music',
      explorerFact: 'In southern Morocco, agile mountain goats climb right up into the gnarled branches of thorny argan trees to nibble the nutritious fruits!',
      navigatorSummary: 'Where Atlantic surf meets Mediterranean straits, snow-dusted High Atlas peaks, and golden Erg Chebbi dunes, Morocco weaves Amazigh, Arab, Andalusi, and sub-Saharan heritage into fragrant medinas.',
      scholarNote: 'Recognized constitutionally alongside Arabic, Morocco’s Amazigh languages (Tashelhit, Tamazight, Tarifit) preserve ancient Tifinagh script, while Moroccan music bridges Andalusi al-Ala orchestras, Atlas ahwash circles, and UNESCO-inscribed Gnawa lila ceremonies.',
      flagStory: 'A deep crimson ground symbolizes valor and historic sherifian heritage, centered on an emerald-green interlaced five-pointed star (the Seal of Solomon) representing wisdom and peace.'
    },
    landmarks: [
      {
        name: 'Ancient Medina of Fez',
        lat: 34.06,
        lon: -4.97,
        kind: 'heritage',
        state: 'Fez-Meknes',
        tagline: 'World’s largest car-free medieval quarter and home to Al-Qarawiyyin (859 CE)',
        detail: 'Over 9,000 narrow alleys wind past hand-glazed zellige courtyards, copper artisans, Chouara dye-pits, and the historic library-university founded by Fatima al-Fihri.'
      },
      {
        name: 'Blue-Washed Chefchaouen',
        lat: 35.17,
        lon: -5.27,
        kind: 'city',
        state: 'Tangier-Tetouan-Al Hoceima',
        tagline: 'Mountain jewel in the Rif bathed in luminous shades of sky and cobalt blue',
        detail: 'Steep lime-washed stairways, potted geraniums, and woven wool workshops tumble down beneath the twin limestone peaks of Jebel Tissouka.'
      },
      {
        name: 'Marrakesh Medina & Jemaa el-Fnaa',
        lat: 31.63,
        lon: -7.99,
        kind: 'culture',
        state: 'Marrakech-Safi',
        tagline: 'Ochre-walled Red City famed for lantern-lit storytellers, musicians, and gardens',
        detail: 'Every dusk, UNESCO-protected Jemaa el-Fnaa square blossoms into an open-air theater of Gnawa percussionists, Amazigh poets, and steaming spice stalls below the Koutoubia minaret.'
      },
      {
        name: 'Ksar of Aït Benhaddou',
        lat: 31.05,
        lon: -7.13,
        kind: 'heritage',
        state: 'Drâa-Tafilalet',
        tagline: 'Fortified earthen-clay caravan village along the ancient trans-Saharan salt route',
        detail: 'Clustered towers of rammed red earth and straw rise dramatically above the Ounila Valley, showcasing classic southern Moroccan Amazigh kasbah engineering.'
      },
      {
        name: 'Erg Chebbi Dunes of Merzouga',
        lat: 31.15,
        lon: -4.01,
        kind: 'natural',
        state: 'Drâa-Tafilalet',
        tagline: 'Rose-gold Saharan star dunes towering up to 150 meters above desert palm oases',
        detail: 'Sculpted daily by desert winds along Morocco’s eastern edge, Erg Chebbi glows fiery apricot at sunset beneath crystal-clear desert skies.'
      },
      {
        name: 'Mount Toubkal National Park',
        lat: 31.06,
        lon: -7.91,
        kind: 'natural',
        state: 'Marrakech-Safi',
        tagline: 'North Africa’s highest summit (4,167 m) crowned by terraced Amazigh walnut valleys',
        detail: 'Trails ascend past stone-built Imlil villages and alpine streams to dramatic snow-dusted High Atlas ridges visible from the plains of Marrakesh.'
      }
    ]
  },

  MR: {
    endonym: 'موريتانيا',
    romanizedEndonym: 'Mūrītānyā',
    biome: 'desert',
    biomeLabel: 'Saharan Sandstone Plateaus & Banc d’Arguin Coast',
    languageFamily: 'Afro-Asiatic (Semitic)',
    officialLanguage: 'Arabic (official)',
    indigenousLanguage: 'Hassaniya Arabic, Pulaar (Fula), Soninke & Wolof',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_bayati',
    instruments: [
      {
        id: 'tidinit',
        name: 'Tidinit',
        family: 'Four-Stringed Plucked Lute (Chordophone)',
        shortDesc: 'The desert griot’s rectangular-bodied lute weaving nimble Hassaniya modal runs.',
        scholarNote: 'Played traditionally by male iggawen bards, the tidinit’s two melody and two drone strings share deep organological kinship with West Africa’s ngoni and xalam.',
        voiceType: 'oud'
      },
      {
        id: 'ardin',
        name: 'Ardin',
        family: 'Ten-to-Fourteen-String Calabash Harp (Chordophone)',
        shortDesc: 'A graceful angled gourd harp played exclusively by Mauritanian women musicians.',
        scholarNote: 'Resting upright in the player’s lap, the ardin delivers luminous cascading modal phrases while the musician taps its hide-covered calabash belly as a drum.',
        voiceType: 'harp'
      },
      {
        id: 'tbal_mr',
        name: 'Tbal Kettle Drum',
        family: 'Hemispherical Kettle Drum (Membranophone)',
        shortDesc: 'A wide carved-wood desert kettle drum punctuating classical Moorish modal suites.',
        scholarNote: 'Struck with hands and curved sticks during evening concerts, the tbal anchors the five-mode Moorish azawan system progressing from solemn kar to joyful fagu.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'السلام عليكم! مرحباً بكم في موريتانيا!',
      phraseNative: 'السلام عليكم! يا مرحباً بكم في موريتانيا، أرض المحاظر والصحراء.',
      romanized: 'As-salāmu ‘alaykum! Yā marḥaban bikum fī Mūrītānyā, arḍ al-maḥāẓir wa-ṣ-ṣaḥrā’.',
      english: 'Peace be upon you! A warm welcome to Mauritania, land of desert scholarly camps and the Sahara.',
      langTag: 'ar-MR',
      languageName: 'Hassaniya Arabic & Pulaar'
    },
    wonder: {
      animal: 'Mediterranean Monk Seal & Migratory Banc d’Arguin Flamingos',
      dish: 'Thieboudienne Spiced Fish Rice, Mechoui & Three-Round Foaming Mint Tea',
      landmark: 'The Eye of the Sahara (Richat Structure) & Ancient Libraries of Chinguetti',
      unesco: 'Ancient Ksour of Ouadane, Chinguetti, Tichitt & Oualata and Banc d’Arguin Park',
      festival: 'Festival des Villes Anciennes (Ancient Caravan Cities Festival)',
      contribution: 'Centuries-old family desert manuscript libraries of Chinguetti, classical azawan modal theory, and Atlantic migratory bird conservation',
      explorerFact: 'Mauritania’s Sahara features the Richat Structure—a gigantic 40-kilometer-wide geological bullseye nicknamed “The Eye of the Sahara” that astronauts spot from orbit!',
      navigatorSummary: 'Bridging the Arab Maghreb and Sahelian West Africa where desert dunes meet cold nutrient-rich Atlantic currents, Mauritania guards ancient scholar-oases and vast tidal bird sanctuaries.',
      scholarNote: 'Mauritania’s Hassaniya Arabic coexists with Niger-Congo Pulaar, Soninke, and Wolof along the Senegal River valley, and its classical azawan music—played by iggawen poets on tidinit and ardin—fuses Arab maqam aesthetics with West African griot virtuosity.',
      flagStory: 'Rich emerald green honors Islam and oasis hope, centered on a golden crescent and star between crimson top and bottom bars commemorating national courage.'
    },
    landmarks: [
      {
        name: 'Richat Structure (Eye of the Sahara)',
        lat: 21.12,
        lon: -11.40,
        kind: 'natural',
        state: 'Adrar',
        tagline: '40-kilometer concentric geological dome visible to astronauts in space',
        detail: 'Long mistaken for an impact crater, this dramatic bullseye of uplifted sedimentary rings formed over 100 million years of volcanic doming and desert wind erosion.'
      },
      {
        name: 'Ancient Libraries of Chinguetti',
        lat: 20.46,
        lon: -12.37,
        kind: 'heritage',
        state: 'Adrar',
        tagline: 'Medieval sandstone caravan town guarding thousands of hand-copied manuscripts',
        detail: 'Family libraries in Chinguetti have protected astronomy, poetry, law, and mathematics treatises on gazelle vellum and paper since the 13th century.'
      },
      {
        name: 'Banc d’Arguin National Park',
        lat: 20.23,
        lon: -16.25,
        kind: 'wildlife',
        state: 'Dakhlet Nouadhibou',
        tagline: 'Where golden Sahara dunes meet turquoise seagrass shallows and 2 million birds',
        detail: 'Imraguen fishers still sail wooden lateen boats across these UNESCO tidal flats, where pink flamingos, spoonbills, and Atlantic dolphins thrive.'
      },
      {
        name: 'Terjit Canyon Oasis',
        lat: 20.25,
        lon: -13.09,
        kind: 'natural',
        state: 'Adrar',
        tagline: 'Cool spring-fed date-palm sanctuary tucked inside towering red cliffs',
        detail: 'Warm and cool freshwater springs trickle down moss-draped sandstone walls into shaded pools beneath hundreds of date palms in the heart of the Adrar gorge.'
      },
      {
        name: 'Historic Caravan Town of Ouadane',
        lat: 20.93,
        lon: -11.62,
        kind: 'heritage',
        state: 'Adrar',
        tagline: 'Cliff-perched 12th-century stone ksar on the trans-Saharan gold and salt trail',
        detail: 'Stepped ochre stone ruins overlook a green date-palm wadi, recalling the centuries when scholars and salt caravans crossed the Sahara from Timbuktu to Morocco.'
      }
    ]
  },

  SD: {
    endonym: 'السودان',
    romanizedEndonym: 'As-Sūdān',
    biome: 'desert',
    biomeLabel: 'Nubian Sahara, Nile Confluence & Red Sea Reefs',
    languageFamily: 'Afro-Asiatic (Semitic & Cushitic)',
    officialLanguage: 'Arabic & English (official)',
    indigenousLanguage: 'Sudanese Arabic, Beja (Bedawiyet), Nubian (Nobiin/Dongolawi) & Fur',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_bayati',
    instruments: [
      {
        id: 'sudanese_oud',
        name: 'Sudanese Oud',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'A bright pentatonic-voiced oud animating Khartoum’s celebrated haqiba and modern ballads.',
        scholarNote: 'Unlike Levantine maqam repertoire, Sudanese oud masters often tune and improvise in luminous pentatonic modes bridging Nile Valley Arabic poetry with Nubian and East African scales.',
        voiceType: 'oud'
      },
      {
        id: 'kisir_tanbur',
        name: 'Kisir (Nubian Tanbur)',
        family: 'Five-Stringed Bowl Lyre (Chordophone)',
        shortDesc: 'An ancient Nile Valley five-string lyre strumming hypnotic interlocking river grooves.',
        scholarNote: 'Played along the Nubian Nile for over two millennia, the kisir pairs skin-headed wooden bowl resonance with buzzing rattle rings and joyful communal clapping.',
        voiceType: 'kora'
      },
      {
        id: 'daluka',
        name: 'Daluka',
        family: 'Painted Clay Goblet Drum (Membranophone)',
        shortDesc: 'A richly decorated clay drum played by Sudanese women at weddings and harvest celebrations.',
        scholarNote: 'Crafted from sun-baked Nile clay and stretched goatskin, the daluka drives infectious 6/8 Nubian and central Sudanese rhythms alongside finger-snapping and song.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'سلام! حبابكم في السودان!',
      phraseNative: 'سلام! حبابكم ألف في السودان، ملتقى النيلين وحضارة كوش.',
      romanized: 'Salām! Ḥabābkum alf fī as-Sūdān, multaqā an-Nīlayn wa-ḥaḍārat Kūsh.',
      english: 'Peace! A thousand welcomes to Sudan, meeting place of the two Niles and the civilization of Kush.',
      langTag: 'ar-SD',
      languageName: 'Sudanese Arabic & Nubian'
    },
    wonder: {
      animal: 'Nubian Ibex & Secretary Bird',
      dish: 'Ful Medames, Tangy Kisra Sorghum Crepes & Ruby Hibiscus Karkadeh',
      landmark: 'Steep Nubian Pyramids of Meroë & Confluence of Blue and White Nile',
      unesco: 'Archaeological Sites of the Island of Meroë & Gebel Barkal Napatan Temples',
      festival: 'Nubian Nile Harvest Gatherings & Omdurman Whirling Sufi Fridays',
      contribution: 'Ancient Kingdom of Kush ironworking and Meroitic script, over 200 Nubian pyramids, and Nile pentatonic oud artistry',
      explorerFact: 'Sudan actually has MORE ancient stone pyramids than Egypt—over 200 steep, dramatic Nubian pyramids built by the mighty Kingdom of Kush stand gleaming in the golden sands of Meroë!',
      navigatorSummary: 'Where the turquoise Blue Nile from Ethiopia merges with the broad White Nile at Khartoum, Sudan spans Red Sea coral reefs, Sahelian savannas, volcanic Jebel Marra, and ancient Kushite desert kingdoms.',
      scholarNote: 'Sudan sits at a monumental linguistic crossroads uniting Semitic Sudanese Arabic and Cushitic Beja with Nilo-Saharan Nubian and Fur languages, reflected in a distinctive pentatonic Nile soundscape led by oud, kisir lyre, and daluka.',
      flagStory: 'Red, white, and black Pan-Arab horizontal bands meet an emerald green hoist triangle symbolizing Nile agriculture, renewal, and national unity.'
    },
    landmarks: [
      {
        name: 'Nubian Pyramids of Meroë',
        lat: 16.94,
        lon: 33.75,
        kind: 'heritage',
        state: 'River Nile',
        tagline: 'Over 200 steep sandstone pyramids of the ancient Kingdom of Kush',
        detail: 'Built between 300 BCE and 350 CE as royal tombs for Kushite kings and powerful Kandake queens, these sharply angled pyramids rise directly from sweeping golden desert dunes.'
      },
      {
        name: 'Gebel Barkal Sacred Mountain',
        lat: 18.54,
        lon: 31.83,
        kind: 'heritage',
        state: 'Northern',
        tagline: 'Flat-topped red-sandstone mesa crowned by ancient Napatan temples of Amun',
        detail: 'Revered in antiquity as the “Pure Mountain,” Gebel Barkal’s dramatic cliff pinnacle shelters temple halls and royal Kushite pyramids near Karima.'
      },
      {
        name: 'Al-Mogran (Confluence of the Two Niles)',
        lat: 15.61,
        lon: 32.51,
        kind: 'natural',
        state: 'Khartoum',
        tagline: 'Iconic junction where the silt-rich Blue Nile meets the calm White Nile',
        detail: 'Standing at Khartoum’s wooded riverbank, visitors can watch two distinctly colored river currents run side by side before uniting on their 3,000-kilometer journey to the Mediterranean.'
      },
      {
        name: 'Jebel Marra Volcanic Highlands',
        lat: 12.95,
        lon: 24.27,
        kind: 'natural',
        state: 'Central Darfur',
        tagline: 'Cool 3,000-meter volcanic massif cradling twin Deriba Crater Lakes',
        detail: 'Rising like a lush temperate island high above the surrounding Sahel, Jebel Marra feeds year-round mountain streams, terraced citrus orchards, and dramatic caldera lakes.'
      },
      {
        name: 'Historic Coral Port of Suakin',
        lat: 19.11,
        lon: 37.33,
        kind: 'heritage',
        state: 'Red Sea',
        tagline: 'Centuries-old Red Sea island port sculpted entirely from fossilized coral blocks',
        detail: 'Once Nubia’s bustling maritime gateway to Arabia and the Indian Ocean, Suakin’s carved coral arches overlook crystalline reefs teeming with tropical fish.'
      }
    ]
  },

  TN: {
    endonym: 'تونس',
    romanizedEndonym: 'Tūnis',
    biome: 'mediterranean',
    biomeLabel: 'Carthaginian Coasts, Olive Groves & Sahara Chotts',
    languageFamily: 'Afro-Asiatic (Semitic & Amazigh)',
    officialLanguage: 'Arabic (official)',
    indigenousLanguage: 'Tunisian Arabic (Tounsi) & Shelha Amazigh',
    musicRegion: 'middle_east_maqam',
    musicTrackId: 'oud_arabic',
    scaleId: 'maqam_hijaz',
    instruments: [
      {
        id: 'oud_arbi',
        name: 'Oud Arbi (Tunisian Four-Course Oud)',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'Tunisia’s distinctive four-course heritage lute prized for crisp Andalusi malouf lines.',
        scholarNote: 'Shorter and brighter than the six-course Middle Eastern oud, the traditional Tunisian oud arbi anchors the 13 regional tubu (modes) of classical Tunisian malouf.',
        voiceType: 'oud'
      },
      {
        id: 'tunisian_qanun',
        name: 'Qanun',
        family: 'Plucked Trapezoidal Zither (Chordophone)',
        shortDesc: 'A luminous multi-stringed zither cascading through jasmine-scented courtyard recitals.',
        scholarNote: 'Central to Tunis’s historic Rachidia Institute ensembles, the qanun ornaments vocal nuba melodies with sparkling arpeggiated tremolos and subtle microtones.',
        voiceType: 'harp'
      },
      {
        id: 'tunisian_darbuka',
        name: 'Darbouka & Tar',
        family: 'Goblet Drum & Tambourine (Membranophone)',
        shortDesc: 'Energetic clay drums and brass-jingle frame drums fueling malouf and Stambeli beats.',
        scholarNote: 'Whether guiding refined Andalusi percussion cycles or driving exuberant southern mizwad and Stambeli celebrations, Tunisian hand drums maintain elastic, dancing momentum.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'عسلامة! مرحباً بكم في تونس!',
      phraseNative: 'عسلامة! مرحباً بكم في تونس، بلاد الياسمين وقرطاج.',
      romanized: '‘As-slēma! Marḥaban bikum fī Tūnis, bilād al-yāsmīn wa Qarṭāj.',
      english: 'Warm greetings! Welcome to Tunisia, land of jasmine and Carthage.',
      langTag: 'ar-TN',
      languageName: 'Tunisian Arabic (Tounsi)'
    },
    wonder: {
      animal: 'Fennec Fox & Greater Flamingo',
      dish: 'Crispy Brik Pastry, Harissa-Spiced Couscous & Warm Bambalouni',
      landmark: 'Roman Amphitheatre of El Jem & Blue-and-White Sidi Bou Said',
      unesco: 'Archaeological Site of Carthage, Medina of Tunis, Kairouan & El Jem',
      festival: 'International Festival of Carthage & Douz International Sahara Festival',
      contribution: 'Ancient Carthaginian maritime navigation, Bardo Roman mosaic artistry, and Tunisian Andalusi malouf preservation',
      explorerFact: 'In southern Tunisia’s Matmata hills, Amazigh families carved circular underground courtyard homes straight into soft sandstone to stay naturally cool in desert summers!',
      navigatorSummary: 'Reaching to the northernmost cape of mainland Africa, Tunisia weaves ancient Carthaginian ports, turquoise Mediterranean bays, sacred Kairouan domes, and shimmering Saharan salt flats.',
      scholarNote: 'Tunisian Arabic (Tounsi) fuses Semitic Arabic syntax with Amazigh, Punic, and Mediterranean vocabulary, while musical heritage pairs refined malouf suites of the Rachidia tradition with southern mizwad and Afro-Tunisian Stambeli rituals.',
      flagStory: 'A crisp white central sun-disc inside vivid crimson cradles a red waxing crescent and five-pointed star symbolizing national unity, peace, and welcoming light.'
    },
    landmarks: [
      {
        name: 'Archaeological Site of Carthage',
        lat: 36.85,
        lon: 10.32,
        kind: 'heritage',
        state: 'Tunis',
        tagline: 'Legendary Phoenician sea-empire capital overlooking the Gulf of Tunis',
        detail: 'Founded in the 9th century BCE by Queen Dido, Carthage’s Punic harbor basins and towering seaside Antonine Baths chronicle one of antiquity’s greatest maritime civilizations.'
      },
      {
        name: 'Roman Amphitheatre of El Jem',
        lat: 35.30,
        lon: 10.71,
        kind: 'heritage',
        state: 'Mahdia',
        tagline: 'Towering 3rd-century stone colosseum rising above sun-drenched olive plains',
        detail: 'Able to seat 35,000 spectators, El Jem is Africa’s largest Roman amphitheatre and still hosts summer symphonic concerts beneath its arched travertine galleries.'
      },
      {
        name: 'Sidi Bou Said Cliff Village',
        lat: 36.87,
        lon: 10.34,
        kind: 'culture',
        state: 'Tunis',
        tagline: 'Cobblestone hilltop sanctuary of whitewashed walls and studded cobalt-blue doors',
        detail: 'Perched above the Mediterranean near Carthage, this artists’ village celebrates malouf music at the Ennejma Ezzahra palace amid cascading magenta bougainvillea.'
      },
      {
        name: 'Great Mosque of Kairouan',
        lat: 35.68,
        lon: 10.10,
        kind: 'heritage',
        state: 'Kairouan',
        tagline: 'North Africa’s oldest grand mosque, crowned by a tiered sandstone minaret',
        detail: 'Founded in 670 CE, Kairouan’s vast marble courtyard and forest of 414 ancient columns shaped architectural design across the entire Maghreb and Al-Andalus.'
      },
      {
        name: 'Chott el Djerid & Tozeur Oasis',
        lat: 33.92,
        lon: 8.13,
        kind: 'natural',
        state: 'Tozeur',
        tagline: 'Vast rose-and-silver desert salt pan bordered by hundreds of thousands of date palms',
        detail: 'Mirages dance across the crystalline crust of the Sahara’s largest salt lake beside Tozeur’s geometric yellow-brick medina and fragrant Deglet Nour date groves.'
      }
    ]
  },

  // ========================== WEST AFRICA (15) ==========================
  BJ: {
    endonym: 'Bénin',
    romanizedEndonym: 'Bénin',
    biome: 'savanna',
    biomeLabel: 'Coastal Lagoons, Sacred Groves & Pendjari Savanna',
    languageFamily: 'Niger-Congo (Volta-Niger & Gbe)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Fon, Yoruba, Bariba (Baatonum), Gun & Dendi',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'gangan_bj',
        name: 'Gangan Talking Drum',
        family: 'Tension Hourglass Drum (Membranophone)',
        shortDesc: 'An underarm pressure-tuned drum that speaks tonal Fon and Yoruba proverbs.',
        scholarNote: 'Squeezing the lacing cords bends drumhead pitch across a full octave, allowing Beninese drummers to salute royal lineages and guide sacred Vodun ceremonies.',
        voiceType: 'djembe'
      },
      {
        id: 'bariba_balafon',
        name: 'Bariba Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Warm hardwood bars suspended over buzzing calabash resonators across northern Benin.',
        scholarNote: 'Central to Borgou and Atakora celebrations, paired balafons weave interlocking pentatonic melodies over iron gankogui bell timelines.',
        voiceType: 'marimba'
      },
      {
        id: 'alounloun_lute',
        name: 'Bariba Molo & Alounloun',
        family: 'Plucked Skin Lute & Percussion (Chordophone)',
        shortDesc: 'Northern royal lutes paired with jingling brass discs from the historic Kingdom of Dahomey.',
        scholarNote: 'Alongside Abomey’s courtly brass alounloun sistrums and towering Sato twin drums, plucked northern lutes preserve epic histories of the Borgou kingdoms.',
        voiceType: 'kora'
      }
    ],
    greeting: {
      native: 'Kwabɔ! Kú àbọ̀!',
      phraseNative: 'Kwabɔ! Mǐ do kwabɔ nú mi ɖò Bénin, tò Vodun kpo tan xóxó kpo tɔn mɛ.',
      romanized: 'Kwabo! Mi do kwabo nu mi do Benin, to Vodun kpo tan xoxo kpo ton me.',
      english: 'Welcome! We warmly welcome you to Benin, land of Vodun and ancient history.',
      langTag: 'fr-BJ',
      languageName: 'Fon, Yoruba & French'
    },
    wonder: {
      animal: 'West African Lion (Pendjari) & Mona Monkey',
      dish: 'Pâte Rouge Spiced Cornmeal with Amiwo Chicken & Peanut Kulikuli',
      landmark: 'Stilt Village of Ganvié & Royal Palaces of Abomey',
      unesco: 'Royal Palaces of Abomey, W-Arly-Pendjari Complex & Koutammakou Tata Somba',
      festival: 'Ouidah International Vodun Festival (January 10) & Gaani Equestrian Festival',
      contribution: 'Appliqué narrative tapestry banners of Abomey, lake-stilt urbanism of Ganvié, and birthplace of Vodun philosophy',
      explorerFact: 'In Benin’s floating village of Ganvié, more than 20,000 people live in bamboo houses built on wooden stilts right in the middle of Lake Nokoué—and children paddle canoes to school!',
      navigatorSummary: 'Running northward from Atlantic coconut lagoons and historic Ouidah to the mud-castles of Atakora and elephant savannas of Pendjari, Benin bridges the storied Kingdom of Dahomey with modern West African artistry.',
      scholarNote: 'Benin’s 50+ languages belong overwhelmingly to the Niger-Congo Gbe (Fon, Gun), Volta-Niger (Yoruba), and Gur (Bariba) branches; its musical legacy spans towering Sato drums, Gangbé Brass Band polyrhythms, and Angélique Kidjo’s pan-African fusion.',
      flagStory: 'A vertical emerald hoist band represents coastal hope and agriculture alongside horizontal yellow (wealth and warmth) and crimson (courage of ancestors) panels.'
    },
    landmarks: [
      {
        name: 'Royal Palaces of Abomey',
        lat: 7.19,
        lon: 1.99,
        kind: 'heritage',
        state: 'Zou',
        tagline: 'Earthen palace complex of twelve Dahomey monarchs adorned with sculpted bas-reliefs',
        detail: 'Built between 1625 and 1900, the polychrome clay wall reliefs of Abomey record royal proverbs, botanical emblems, and the famed Agojie women warriors.'
      },
      {
        name: 'Stilt Village of Ganvié',
        lat: 6.47,
        lon: 2.41,
        kind: 'culture',
        state: 'Atlantique',
        tagline: 'Centuries-old “Venice of Africa” where every home and market floats on Lake Nokoué',
        detail: 'Founded by Tofinu communities on shallow lagoon waters, Ganvié features bustling floating produce markets and ingenious acacia-branch fish sanctuaries called akadja.'
      },
      {
        name: 'Pendjari National Park',
        lat: 11.23,
        lon: 1.52,
        kind: 'wildlife',
        state: 'Atakora',
        tagline: 'Premier stronghold of the critically endangered West African lion and cheetah',
        detail: 'Framed by the rugged Atakora escarpment, Pendjari’s gallery forests and floodplains shelter thousands of savanna elephants, hippos, and buffalo.'
      },
      {
        name: 'Historic Town of Ouidah & Sacred Forest',
        lat: 6.36,
        lon: 2.09,
        kind: 'heritage',
        state: 'Atlantique',
        tagline: 'Coastal memory sanctuary honoring African resilience, diaspora ties, and Vodun art',
        detail: 'Monuments along the coastal Route des Esclaves meet the lush Sacred Forest of Kpassè, dotted with contemporary bronze and wood sculptures beneath giant iroko trees.'
      },
      {
        name: 'Tata Somba Mud Castles of Boukombé',
        lat: 10.18,
        lon: 1.11,
        kind: 'culture',
        state: 'Atakora',
        tagline: 'Two-story earthen fortress homes engineered by Betammaribé master builders',
        detail: 'Conical thatched granary turrets crown cylindrical clay walls that naturally insulate families while protecting livestock on the cool ground floor.'
      }
    ]
  },

  BF: {
    endonym: 'Burkina Faso',
    romanizedEndonym: 'Burkina Faso',
    biome: 'savanna',
    biomeLabel: 'Sahelian Red-Clay Savanna & Sindou Sandstone Peaks',
    languageFamily: 'Niger-Congo (Gur)',
    officialLanguage: 'Mooré, Dioula, Fulfulde & Bissa (official national); French (working)',
    indigenousLanguage: 'Mooré, Fulfulde, Dioula, Gurma & Bissa',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'burkina_balafon',
        name: 'Senufo & Bobo Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Burkina Faso’s signature wooden xylophone glowing with warm spider-silk buzzing resonance.',
        scholarNote: 'Inscribed by UNESCO alongside Mali and Côte d’Ivoire, Bobo-Dioulasso and Senufo balafon orchestras build shimmering contrapuntal tapestries in rapid 12/8 cycles.',
        voiceType: 'marimba'
      },
      {
        id: 'burkina_djembe',
        name: 'Djembe & Bendré Calabash Drum',
        family: 'Goblet & Gourd Drums (Membranophone)',
        shortDesc: 'Carved hardwood djembes paired with the sacred royal bendré gourd drum of the Mossi.',
        scholarNote: 'The Mossi bendré—a massive spherical calabash covered with goatskin—recites genealogies and state announcements of the Moogo Naaba court in Ouagadougou.',
        voiceType: 'djembe'
      },
      {
        id: 'kunde_lute',
        name: 'Kundé (Mossi Pentatonic Lute)',
        family: 'Plucked Gourd-Harp Lute (Chordophone)',
        shortDesc: 'A crisp four-to-five-string lute accompanying witty Mossi and Gourounsi folk storytelling.',
        scholarNote: 'Alongside the Dagara gyil and Fulani molo, the kundé carries brisk pentatonic riffs that bridge rural harvest evenings and modern Ouagadougou bands.',
        voiceType: 'kora'
      }
    ],
    greeting: {
      native: 'Ne y yibeogo! I ni sɔgɔma!',
      phraseNative: 'Ne y yibeogo! Yaa wa Burkina Faso, nin-tɩrsd-rãmb tẽnga!',
      romanized: 'Ne y yibeogo! Yaa wa Burkina Faso, nin-tirsd-ramb tenga!',
      english: 'Good morning! Welcome to Burkina Faso, Land of Upright People!',
      langTag: 'fr-BF',
      languageName: 'Mooré, Dioula & French'
    },
    wonder: {
      animal: 'West African Savanna Elephant (Nazinga) & Sacred Crocodile of Bazoulé',
      dish: 'Tô Millet Polenta with Baobab Leaf Sauce & Grilled Riz Gras',
      landmark: 'Hand-Painted Courtyard Homes of Tiébélé & Ruins of Loropéni',
      unesco: 'Ruins of Loropéni, Royal Court of Tiébélé & Ancient Ferrous Metallurgy Sites',
      festival: 'FESPACO Pan-African Film Festival & SIAO International Crafts Fair',
      contribution: 'Africa’s premier Pan-African cinema capital (FESPACO), 2,500-year-old iron-smelting furnaces, and Tiébélé Kassena mural architecture',
      explorerFact: 'In the Kassena village of Tiébélé, women gather after harvest to paint every single mud-brick house from floor to roof in bold black, red, and white geometric murals sealed with locust-bean varnish!',
      navigatorSummary: 'Named “Land of Upright People” in Mooré and Dioula, Burkina Faso thrives as West Africa’s crossroads of bronze casting, handwoven Faso Dan Fani cotton, monumental cinema, and living balafon orchestras.',
      scholarNote: 'Burkina Faso elevated indigenous Gur (Mooré), Mande (Dioula), and Atlantic (Fulfulde) tongues to official national status, anchoring a rich artistic lineage from 8th-century BCE metallurgical furnaces to Bobo-Dioulasso’s master balafonists.',
      flagStory: 'Equal horizontal bands of crimson (revolutionary determination) and emerald green (fertile agriculture) center a bright five-pointed golden star of guidance.'
    },
    landmarks: [
      {
        name: 'Royal Court of Tiébélé',
        lat: 11.10,
        lon: -0.96,
        kind: 'heritage',
        state: 'Nahouri',
        tagline: 'UNESCO-inscribed Kassena earthen palace complex painted in geometric red-and-black murals',
        detail: 'Generations of Kassena women hand-plaster and paint intricate symbolic motifs onto windowless earthen dwellings using natural laterite, kaolin chalk, and basalt dust.'
      },
      {
        name: 'Ruins of Loropéni',
        lat: 10.30,
        lon: -3.55,
        kind: 'heritage',
        state: 'Poni',
        tagline: 'Six-meter-high medieval stone fortress walls linked to the trans-Saharan gold trade',
        detail: 'Built over a thousand years ago in southern Burkina Faso, these monumental laterite enclosures are the best preserved of ten ancient fortified gold-trading towns.'
      },
      {
        name: 'Peaks of Sindou',
        lat: 10.65,
        lon: -5.16,
        kind: 'natural',
        state: 'Léraba',
        tagline: 'Sculpted cathedral-like sandstone spires rising dramatically from emerald plains',
        detail: 'Wind and monsoon rains carved a labyrinth of jagged pink-and-ochre rock needles long revered as a natural shelter by the Senufo people.'
      },
      {
        name: 'Grand Mosque of Bobo-Dioulasso',
        lat: 11.18,
        lon: -4.29,
        kind: 'heritage',
        state: 'Houet',
        tagline: 'Bristling 19th-century Sudano-Sahelian earthen mosque studded with wooden toron poles',
        detail: 'Standing in Burkina Faso’s musical capital, its twin tapered adobe towers and bristling timber scaffolding showcase classic West African mud-brick craftsmanship.'
      },
      {
        name: 'Cascades de Karfiguéla (Banfora Falls)',
        lat: 10.72,
        lon: -4.82,
        kind: 'natural',
        state: 'Komoé',
        tagline: 'Tiered sandstone waterfalls plunging through mango groves into crystal plunge pools',
        detail: 'Near the limestone Domes of Fabédougou and hippo-inhabited Lake Tengrela, these cool terraced falls offer an unforgettable oasis in western Burkina Faso.'
      }
    ]
  },

  CV: {
    endonym: 'Cabo Verde',
    romanizedEndonym: 'Cabo Verde',
    biome: 'island',
    biomeLabel: 'Volcanic Atlantic Calderas & Trade-Wind Ridges',
    languageFamily: 'Niger-Congo / Cabo Verdean Creole',
    officialLanguage: 'Portuguese (official) & Kabuverdianu (national)',
    indigenousLanguage: 'Kabuverdianu (Cabo Verdean Creole — West African Mande/Atlantic substrate)',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'cavaquinho_cv',
        name: 'Cavaquinho',
        family: 'Four-Stringed Small Lute (Chordophone)',
        shortDesc: 'A bright, crisp four-string island chordophone strumming breezy coladeira and morna syncopations.',
        scholarNote: 'Adapted in Mindelo and Praia into an unmistakably Cabo Verdean voice, the cavaquinho provides shimmering rhythmic counterpoint beneath soulful morna vocals.',
        voiceType: 'guitar'
      },
      {
        id: 'violao_morna',
        name: 'Violão (Morna Acoustic Guitar)',
        family: 'Six-Stringed Acoustic Guitar (Chordophone)',
        shortDesc: 'The tender singing nylon-string guitar that cradles Cabo Verde’s poetic morna ballads.',
        scholarNote: 'Inscribed by UNESCO in 2019 and immortalized globally by Cesária Évora, morna pairs weeping descending bass lines on the violão with Kabuverdianu verses of sodade.',
        voiceType: 'guitar'
      },
      {
        id: 'batuque_ferrinho',
        name: 'Tchabeta & Ferrinho (Batuque Ensemble)',
        family: 'Polyrhythmic Percussion & Scraper (Membranophone)',
        shortDesc: 'Women’s call-and-response leather cushion drumming paired with ringing iron scrapers.',
        scholarNote: 'Born on Santiago Island from West African polyrhythmic traditions, batuque circles build from steady hand-slapped tchabeta beats into accelerating txabeta dance climaxes.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Módi ki bu sta? Benvindu!',
      phraseNative: 'Módi ki bu sta? Benvindu na Kabu Verdi, téra di morna i sodade!',
      romanized: 'Módi ki bu sta? Benvindu na Kabu Verdi!',
      english: 'How are you? Welcome to Cabo Verde, islands of morna music and oceanic longing!',
      langTag: 'pt-CV',
      languageName: 'Kabuverdianu (Cabo Verdean Creole) & Portuguese'
    },
    wonder: {
      animal: 'Loggerhead Sea Turtle (Boa Vista Nesting) & Cabo Verde Warbler',
      dish: 'Slow-Simmered Cachupa Corn-and-Bean Stew & Fresh Grilled Tuna',
      landmark: 'Pico do Fogo Active Volcano & Cultural Harbor of Mindelo',
      unesco: 'Cidade Velha Historic Centre of Ribeira Grande & UNESCO Morna Music',
      festival: 'Baía das Gatas Full-Moon Music Festival (São Vicente) & Mindelo Carnival',
      contribution: 'UNESCO-listed Morna musical poetry, West Africa’s oldest Atlantic Creole literature, and vibrant funaná & batuque dance',
      explorerFact: 'Inside the giant crater of Cabo Verde’s active Pico do Fogo volcano sits an entire village—Chã das Caldeiras—whose farmers grow sweet grapes and coffee in rich black volcanic ash!',
      navigatorSummary: 'An archipelago of ten sun-swept volcanic islands rising out of the mid-Atlantic west of Senegal, Cabo Verde bridges rugged green mountain amphitheaters on Santo Antão with golden desert beaches on Boa Vista.',
      scholarNote: 'Kabuverdianu—one of the world’s oldest living creole languages—intertwines West African Niger-Congo (Wolof, Mandinka, Balanta) grammar and prosody with maritime Portuguese, expressed through UNESCO morna, Santiago batuque, and diatonic funaná.',
      flagStory: 'Deep Atlantic blue stands for endless ocean and sky, crossed by white (peace) and crimson (perseverance) bands crowned by a circle of ten golden stars—one for each island.'
    },
    landmarks: [
      {
        name: 'Pico do Fogo Volcanic Caldera',
        lat: 14.95,
        lon: -24.34,
        kind: 'natural',
        state: 'Santa Catarina do Fogo',
        tagline: 'Soaring 2,829-meter volcanic cone looming over black lava vineyards',
        detail: 'Fogo’s symmetrical black cinder peak dominates the archipelago, sheltering Chã das Caldeiras—where resilient families harvest volcanic-soil wine and aromatic island coffee.'
      },
      {
        name: 'Cidade Velha (Ribeira Grande)',
        lat: 14.92,
        lon: -23.60,
        kind: 'heritage',
        state: 'Ribeira Grande de Santiago',
        tagline: 'Historic 15th-century Atlantic stone port beneath Royal Fortress of São Filipe',
        detail: 'Winding cobblestone Rua Banana, ancient fortress ramparts, and stone church ruins mark the earliest crossroads where African and Atlantic cultures forged Cabo Verdean identity.'
      },
      {
        name: 'Paul Valley of Santo Antão',
        lat: 17.13,
        lon: -25.02,
        kind: 'natural',
        state: 'Paul',
        tagline: 'Emerald terraced volcano-canyon plunging from cloud-forest crater rims to sea cliffs',
        detail: 'Stone mule paths zigzag past sugarcane terraces, mango orchards, and dramatic basalt pinnacles in Cabo Verde’s lush northernmost island.'
      },
      {
        name: 'Mindelo Bay & Cultural Quarter',
        lat: 16.89,
        lon: -24.99,
        kind: 'city',
        state: 'São Vicente',
        tagline: 'Musical capital of Cabo Verde and beloved hometown of “Barefoot Diva” Cesária Évora',
        detail: 'Pastel waterfront townhouses encircle a sunken volcanic bay alive every evening with live acoustic morna, coladeira, and spirited harbor art galleries.'
      },
      {
        name: 'Pedra de Lume Salt Crater',
        lat: 16.76,
        lon: -22.90,
        kind: 'natural',
        state: 'Sal',
        tagline: 'Shimmering pastel-pink salt pans filling the floor of an extinct seaside volcano',
        detail: 'Seawater seeps underground into the dormant caldera floor, evaporating into ultra-buoyant mineral pools where swimmers float effortlessly under desert skies.'
      }
    ]
  },

  CI: {
    endonym: 'Côte d’Ivoire',
    romanizedEndonym: 'Côte d’Ivoire',
    biome: 'tropical',
    biomeLabel: 'Upper Guinean Rainforests, Lagoons & Cacao Groves',
    languageFamily: 'Niger-Congo (Kwa, Mande & Gur)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Baoulé, Dioula, Bété, Senufo, Agni & Guro',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'senufo_balafon_ci',
        name: 'Senufo Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Northern Ivorian wooden xylophones weaving crisp, buoyant pentatonic dance cycles.',
        scholarNote: 'Around Korhogo, Senufo master musicians perform multi-balafon ensembles during initiation and harvest festivals, locking resonant wooden bars with iron-ring percussion.',
        voiceType: 'marimba'
      },
      {
        id: 'zaouli_flute',
        name: 'Guro Zaouli Flute',
        family: 'Side-Blown Woodwind (Aerophone)',
        shortDesc: 'A nimble carved flute trading rapid melodic signals with UNESCO Zaouli masked dancers.',
        scholarNote: 'In central Guro villages, the flute mimics tonal speech phrases to cue sudden footwork shifts while drummers drive dazzling polyrhythmic intensity.',
        voiceType: 'flute'
      },
      {
        id: 'djembe_ci',
        name: 'Djembe & Ahoko',
        family: 'Goblet Drum & Percussion (Membranophone)',
        shortDesc: 'Thundering carved djembes paired with Baoulé scraped-nut ahoko percussion.',
        scholarNote: 'Across more than 60 Ivorian ethnic traditions, talking drums, djembes, and Baoulé ahoko sticks lay the rhythmic bedrock for Zouglou and Coupé-Décalé.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Akwaba! I ni ce!',
      phraseNative: 'Akwaba! I ni ce! Mo ba Côte d’Ivoire, klɔ m’ɔ ti kpa!',
      romanized: 'Akwaba! I ni che! Mo ba Côte d’Ivoire, klo m’o ti kpa!',
      english: 'Welcome (Baoulé)! Greetings (Dioula)! Welcome to Côte d’Ivoire, a wonderful land!',
      langTag: 'fr-CI',
      languageName: 'Baoulé, Dioula & French'
    },
    wonder: {
      animal: 'Pygmy Hippopotamus & West African Chimpanzee',
      dish: 'Attiéké Cassava Couscous with Grilled Tilapia & Sweet Alloco Plantains',
      landmark: 'Taï Ancient Rainforest & Historic Grand-Bassam',
      unesco: 'Taï National Park, Comoé Park, Historic Grand-Bassam, Sudanese Mosques & Zaouli Dance',
      festival: 'Abissa New Year Festival of Grand-Bassam & FEMUA Music Festival',
      contribution: 'World’s foremost cacao harvest, royal Baoulé & Agni kita/kente strip-weaving, UNESCO Zaouli dance, and Zouglou rhythms',
      explorerFact: 'Over one-third of all the chocolate enjoyed around the globe starts from cacao pods grown on family farms in Côte d’Ivoire—and its Zaouli dancers move their feet so fast they look like they’re floating!',
      navigatorSummary: 'Rising from palm-fringed Atlantic lagoons and gleaming Abidjan through verdant cocoa forests to northern Sudanese mud-mosque towns, Côte d’Ivoire celebrates over 60 vibrant cultural communities.',
      scholarNote: 'Côte d’Ivoire unites four major Niger-Congo branches—Kwa (Baoulé, Agni), Kru (Bété), Mande (Dioula, Guro), and Gur (Senufo)—voiced musically through UNESCO-inscribed Guro Zaouli, Senufo balafons, and Abidjan’s infectious Zouglou.',
      flagStory: 'Vertical bands of rich orange (northern savanna and creative energy), pure white (unity and peace), and deep forest green (southern rainforests and hope).'
    },
    landmarks: [
      {
        name: 'Taï National Park',
        lat: 5.83,
        lon: -7.14,
        kind: 'wildlife',
        state: 'Montagnes',
        tagline: 'Last vast primary lowland rainforest of West Africa and tool-using chimp sanctuary',
        detail: 'Towering buttressed trees shelter rare pygmy hippopotamuses, zebra duikers, and wild chimpanzees renowned for cracking coula nuts with stone hammers.'
      },
      {
        name: 'Historic Town of Grand-Bassam',
        lat: 5.20,
        lon: -3.74,
        kind: 'heritage',
        state: 'Comoé',
        tagline: 'Oceanfront N’Zima heritage town famed for the annual Abissa drum festival',
        detail: 'Resting on a golden sandspit between the Atlantic Ocean and Ébrié Lagoon, Grand-Bassam hosts the National Costume Museum and historic coastal architecture.'
      },
      {
        name: 'Basilica of Our Lady of Peace (Yamoussoukro)',
        lat: 6.81,
        lon: -5.30,
        kind: 'heritage',
        state: 'Yamoussoukro',
        tagline: 'Monumental stained-glass dome soaring 158 meters above savanna gardens',
        detail: 'Crafted with vast French hand-blown stained-glass windows and travertine colonnades, the soaring basilica anchors Côte d’Ivoire’s planned administrative capital.'
      },
      {
        name: 'Mud-Brick Mosque of Kong',
        lat: 9.15,
        lon: -4.61,
        kind: 'heritage',
        state: 'Savanes',
        tagline: 'UNESCO Sudano-Sahelian adobe sanctuary rising along the old northern trade trail',
        detail: 'Built of sculpted sun-dried earth reinforced with projecting palm beams, Kong’s mosque honors centuries of Dioula Islamic scholarship in northern Côte d’Ivoire.'
      },
      {
        name: 'Mount Tonkoui & Cascades of Man',
        lat: 7.45,
        lon: -7.63,
        kind: 'natural',
        state: 'Montagnes',
        tagline: 'Misty granite peaks, bamboo waterfalls, and hand-woven liana vine bridges of the Dan',
        detail: 'Surrounded by eighteen forested summits near the Guinean border, the region of Man preserves traditional woven-vine river bridges and vibrant stilt-mask dances.'
      }
    ]
  },

  GM: {
    endonym: 'The Gambia',
    romanizedEndonym: 'The Gambia',
    biome: 'savanna',
    biomeLabel: 'Winding Gambia River Mangroves & Baobab Plains',
    languageFamily: 'Niger-Congo (Mande & Atlantic)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Mandinka, Wolof, Fula (Pulaar), Jola & Serahule',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'gambian_kora',
        name: 'Gambian Kora',
        family: '21-String Bridge-Harp Lute (Chordophone)',
        shortDesc: 'The shimmering 21-string calabash harp perfected by legendary Gambian jali dynasties.',
        scholarNote: 'Home to celebrated griot families like the Suso, Jobarteh, and Konteh, The Gambia’s kora tradition weaves cascading kumbengo grooves and lightning birimintingo runs.',
        voiceType: 'kora'
      },
      {
        id: 'gambian_balafon',
        name: 'Mandinka Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'A bright wooden xylophone whose resonant gourds echo along river village courtyards.',
        scholarNote: 'Tuned to heptatonic and pentatonic Mandinka scales, the Gambian balafon accompanies ancestral epic praise songs and harvest dances along the Gambia River.',
        voiceType: 'marimba'
      },
      {
        id: 'gambian_djembe',
        name: 'Sabar & Kutiro Drums',
        family: 'Pegged & Rope-Tuned Hand Drums (Membranophone)',
        shortDesc: 'Lively Mandinka kutiro and Wolof sabar drums driving joyful riverside dances.',
        scholarNote: 'Played with one bare hand and one slender tamarind stick, Gambian drum ensembles trade crisp conversational breaks with kankurang masquerade dancers.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'I be ɲaa dii! I bisimila!',
      phraseNative: 'I be ɲaa dii! I bisimila Gambia, kora ani jali bankoo to!',
      romanized: 'I be nyaa dii! I bisimila Gambia, kora ani jali bankoo to!',
      english: 'How are you! Welcome to The Gambia, land of the kora and jali storytellers!',
      langTag: 'en-GM',
      languageName: 'Mandinka, Wolof & English'
    },
    wonder: {
      animal: 'West African Chimpanzee (River Gambia Islands) & Pied Kingfisher',
      dish: 'Domoda Creamy Peanut Stew & Benachin One-Pot Spiced Rice',
      landmark: 'Winding Gambia River & Prehistoric Wassu Stone Circles',
      unesco: 'Stone Circles of Senegambia, Kunta Kinteh Island & UNESCO Kankurang Rite',
      festival: 'Roots International Homecoming Festival & Janjanbureh Kankurang Festival',
      contribution: 'Global kora virtuoso dynasties (including first female master kora players), Senegambian megalithic circles, and birding ecotourism',
      explorerFact: 'Mainland Africa’s smallest country follows the lush meanders of the Gambia River—and over 560 dazzling bird species flock to its mangrove creeks!',
      navigatorSummary: 'Snaking 300 kilometers inland along both banks of the wide, crocodile- and hippo-rich Gambia River, “The Smiling Coast of Africa” radiates Mandinka, Wolof, Fula, and Jola warmth.',
      scholarNote: 'While English serves administrative functions, daily Gambian life flows in Niger-Congo Mandinka, Wolof, and Fula; the Gambia River valley stands as one of the world’s premier cradles of 21-string kora jali scholarship.',
      flagStory: 'Red (sun and savanna) and green (forests and agriculture) flank a white-bordered deep blue center stripe symbolizing the life-giving Gambia River flowing in peace.'
    },
    landmarks: [
      {
        name: 'Wassu Stone Circles',
        lat: 13.69,
        lon: -14.87,
        kind: 'heritage',
        state: 'Central River',
        tagline: 'Mysterious 1,200-year-old laterite megalithic rings along the Gambia River',
        detail: 'Carved from iron-rich laterite stone up to 2.5 meters tall, these UNESCO sacred burial circles belong to the greatest concentration of stone rings in West Africa.'
      },
      {
        name: 'Kunta Kinteh Island & Juffureh',
        lat: 13.32,
        lon: -16.36,
        kind: 'heritage',
        state: 'North Bank',
        tagline: 'Historic river island memorial honoring resilience, memory, and homecoming',
        detail: 'Positioned in the wide estuary of the Gambia River near the village of Juffureh, this UNESCO heritage site commemorates centuries of West African maritime history.'
      },
      {
        name: 'River Gambia National Park (Baboon Islands)',
        lat: 13.66,
        lon: -14.95,
        kind: 'wildlife',
        state: 'Central River',
        tagline: 'Five lush forested river islands protecting rehabilitated wild chimpanzees',
        detail: 'Visitors glide past towering riverine palms in quiet wooden boats to spot hippos, red colobus monkeys, and thriving chimpanzee families from the water.'
      },
      {
        name: 'Kachikally Crocodile Pool & Museum',
        lat: 13.48,
        lon: -16.67,
        kind: 'culture',
        state: 'West Coast',
        tagline: 'Sacred Bakau forest pool cared for by the Bojang family for generations',
        detail: 'Shaded by silk-cotton trees near Banjul, this tranquil pool of remarkably gentle Nile crocodiles pairs living Mandinka heritage with a fascinating ethnographic museum.'
      },
      {
        name: 'Abuko Nature Reserve',
        lat: 13.40,
        lon: -16.65,
        kind: 'wildlife',
        state: 'West Coast',
        tagline: 'Emerald gallery forest oasis hosting nearly 300 vibrant West African bird species',
        detail: 'Walkways weave beneath ancient mahogany and oil-palm canopies alive with violet turacos, emerald kingfishers, and playful green vervet monkeys.'
      }
    ]
  },

  GH: {
    endonym: 'Ghana',
    romanizedEndonym: 'Ghana',
    biome: 'savanna',
    biomeLabel: 'Gold Coast Rainforests, Lake Volta & Savanna',
    languageFamily: 'Niger-Congo (Kwa)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Akan (Twi & Fante), Ewe, Ga, Dagbani & Nzema',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'seperewa',
        name: 'Seperewa',
        family: 'Akan Harp-Lute (Chordophone)',
        shortDesc: 'Ghana’s golden-voiced 10-to-14-string royal harp-lute that seeded palm-wine and Highlife.',
        scholarNote: 'Played at Ashanti royal courts for centuries, the seperewa’s twin-ranked harp strings weave interlocking polyrhythmic melodies that directly shaped Ghanaian guitar Highlife.',
        voiceType: 'kora'
      },
      {
        id: 'fontomfrom',
        name: 'Fontomfrom & Atumpan Talking Drums',
        family: 'Royal Carved Talking Drums (Membranophone)',
        shortDesc: 'Towering Akan twin drums that recite royal proverbs and salute gatherings across Ghana.',
        scholarNote: 'Carved from resonant Tweneboa cedar and struck with hooked sticks, the male-and-female atumpan pair articulates tonal Twi poetry above the deep pulse of royal fontomfrom drums.',
        voiceType: 'djembe'
      },
      {
        id: 'gyil_gh',
        name: 'Gyil',
        family: 'Northern Ghanaian Xylophone (Idiophone)',
        shortDesc: 'A crisp 14-bar rosewood xylophone from Upper West Ghana singing over calabash resonators.',
        scholarNote: 'Central to Dagara and Lobi communities around Wa and Lawra, the gyil layers interlocking pentatonic patterns driven by buzzing spider-egg membranes.',
        voiceType: 'marimba'
      }
    ],
    greeting: {
      native: 'Akwaaba! Woezɔ!',
      phraseNative: 'Akwaaba! Woezɔ! Yɛma mo akwaaba ba Ghana amammerɛ ne nnwom mu.',
      romanized: 'Akwaaba! Woezo! Yema mo akwaaba ba Ghana amammere ne nnwom mu.',
      english: 'Welcome (Akan)! Welcome (Ewe)! We welcome you into Ghana’s heritage and music.',
      langTag: 'en-GH',
      languageName: 'Akan (Twi), Ewe & English'
    },
    wonder: {
      animal: 'African Forest Elephant (Mole) & Mona Monkey',
      dish: 'Fufu with Groundnut Soup, Red-Red Bean Stew & Spiced Kelewele Plantains',
      landmark: 'Kakum Rainforest Canopy Walk & Ashanti Cultural Capital of Kumasi',
      unesco: 'Asante Traditional Buildings, Historic Coastal Forts & Castles, and UNESCO Highlife Heritage',
      festival: 'Homowo Harvest Festival (Ga), Aboakyer & Panafest Cultural Homecoming',
      contribution: 'Handwoven Ashanti & Ewe Kente cloth, Adinkra philosophical ideograms, and Highlife guitar-and-horn music',
      explorerFact: 'Every single geometric pattern and color woven into Ghana’s dazzling Kente cloth carries a philosophical proverb—and Bonwire weavers pass down over 300 named designs!',
      navigatorSummary: 'Anchored along the Gulf of Guinea around vast Lake Volta and misty tropical forests, Ghana radiates legendary “Akwaaba” hospitality, Kumasi royal goldsmithing, and joyful Highlife rhythms.',
      scholarNote: 'Ghana’s rich Niger-Congo Kwa (Akan, Ewe, Ga) and Gur (Dagbani, Dagara) languages are tonal—enabling Akan atumpan and Ewe master drums to speak proverbs directly over metallic gankogui bell timelines.',
      flagStory: 'Pan-African stripes of red (independence pioneers), gold (mineral wealth), and green (lush forests) center the iconic five-pointed Black Star of African freedom.'
    },
    landmarks: [
      {
        name: 'Kakum National Park Canopy Walk',
        lat: 5.35,
        lon: -1.38,
        kind: 'natural',
        state: 'Central',
        tagline: 'Seven suspended rope bridges swaying 40 meters high above emerald rainforest crowns',
        detail: 'Walking along Africa’s famous treetop trail reveals giant mahogany emergents, vibrant forest butterflies, and rare diana monkeys high above the jungle floor.'
      },
      {
        name: 'Manhyia Palace & Bonwire Kente Village',
        lat: 6.71,
        lon: -1.62,
        kind: 'heritage',
        state: 'Ashanti',
        tagline: 'Living seat of the Asantehene and traditional birthplace of royal handwoven Kente',
        detail: 'In Kumasi and nearby Bonwire, master weavers work narrow double-heddle looms to create luminous silk-and-cotton strips alongside historic Asante courtyard shrines.'
      },
      {
        name: 'Cape Coast & Elmina Historic Castles',
        lat: 5.10,
        lon: -1.24,
        kind: 'heritage',
        state: 'Central',
        tagline: 'Whitewashed oceanfront fortresses preserved as solemn UNESCO memorials of world history',
        detail: 'Overlooking Atlantic fishing canoes painted with proverbs, these centuries-old monuments serve as profound centers of reflection, remembrance, and African diaspora homecoming.'
      },
      {
        name: 'Mole National Park & Larabanga Mosque',
        lat: 9.26,
        lon: -1.85,
        kind: 'wildlife',
        state: 'Savannah',
        tagline: 'Savanna elephant waterholes beside Ghana’s oldest 15th-century whitewashed mud mosque',
        detail: 'Guided walking safaris track gentle elephant herds across Guinea woodland just minutes from the striking Sudano-Sahelian earthen towers of Larabanga.'
      },
      {
        name: 'Wli Agumatsa Waterfalls',
        lat: 7.12,
        lon: 0.59,
        kind: 'natural',
        state: 'Volta',
        tagline: 'West Africa’s tallest waterfall cascading 80 meters down lush green cliffs',
        detail: 'Framed by the misty Akwapim-Togo mountain ridge near Mount Afadja, the thunderous falls shelter thousands of straw-colored fruit bats roosting high on the cliff face.'
      }
    ]
  },

  GN: {
    endonym: 'Guinée',
    romanizedEndonym: 'Guinée',
    biome: 'tropical',
    biomeLabel: 'Fouta Djallon Sandstone Highlands & Nimba Peaks',
    languageFamily: 'Niger-Congo (Atlantic & Mande)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Pular (Fula), Maninka (Malinké), Susu, Kissi & Loma',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'guinean_djembe',
        name: 'Guinean Djembe & Dunun',
        family: 'Carved Goblet & Bass Drums (Membranophone)',
        shortDesc: 'The thunderous Mandinka hardwood goblet drum whose global revival began in Guinea.',
        scholarNote: 'Led by legendary master drummers like Mamady Keïta and Les Ballets Africains, Guinean djembe ensembles weave razor-sharp solos above three melodic stick-played dunun bass drums.',
        voiceType: 'djembe'
      },
      {
        id: 'sosso_bala',
        name: 'Sosso Bala Balafon',
        family: 'Sacred Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'The legendary 800-year-old mother balafon preserved in the Guinean town of Niagassola.',
        scholarNote: 'Proclaimed a UNESCO Masterpiece of Oral and Intangible Heritage, the sacred 20-bar Sosso Bala dates to the 13th-century founding of the Mali Empire under Sundiata Keita.',
        voiceType: 'marimba'
      },
      {
        id: 'guinean_kora',
        name: 'Guinean Kora & Fulani Flute (Tambin)',
        family: '21-String Harp-Lute (Chordophone)',
        shortDesc: 'Sparkling kora runs and breathless Fouta Djallon flutes spanning savanna and highland.',
        scholarNote: 'Kouroussa and Kankan remain major centers of Mandinka kora jeliya, complementing the Fouta Djallon’s exhilarating vocal-overblown Fulani tambin flute.',
        voiceType: 'kora'
      }
    ],
    greeting: {
      native: 'I ni ce! On jaaraama!',
      phraseNative: 'I ni ce! On jaaraama e Gine, leydi maaje e balafon!',
      romanized: 'I ni ce! On jaaraama e Gine!',
      english: 'Warm greetings in Maninka and Pular! Welcome to Guinea, water tower of West Africa!',
      langTag: 'fr-GN',
      languageName: 'Pular, Maninka, Susu & French'
    },
    wonder: {
      animal: 'West African Chimpanzee (Bossou) & Nimba Viviparous Toad',
      dish: 'Poulet Yassa, Kansiyé Peanut Sauce & Ancient Fonio Grain',
      landmark: 'Mount Nimba Cloud Peaks & Fouta Djallon Waterfalls',
      unesco: 'Mount Nimba Strict Nature Reserve & UNESCO Sosso Bala Heritage',
      festival: 'Festival International des Percussions de Guinée & Mares Sacrées de Baro',
      contribution: 'Headwaters of the Niger, Senegal & Gambia rivers, sacred 800-year Sosso Bala balafon, and modern global djembe choreography',
      explorerFact: 'Guinea’s misty Fouta Djallon sandstone highlands act as the “Water Tower of West Africa”—giving birth to the mighty Niger, Senegal, and Gambia rivers!',
      navigatorSummary: 'Sweeping from mangrove Atlantic islands near Conakry up into dramatic sandstone canyons in the Fouta Djallon and cloud-wrapped Mount Nimba, Guinea pulses with legendary percussion and griot song.',
      scholarNote: 'Guinea unites Atlantic (Pular) and Mande (Maninka, Susu) branches of Niger-Congo speech, preserving both the medieval Sosso Bala balafon in Niagassola and the post-independence Bembeya Jazz and Ballets Africains musical renaissance.',
      flagStory: 'Vertical stripes of crimson (courage and work), golden yellow (sunshine and mineral wealth), and emerald green (verdant rainforests and solidarity).'
    },
    landmarks: [
      {
        name: 'Mount Nimba Strict Nature Reserve',
        lat: 7.62,
        lon: -8.40,
        kind: 'natural',
        state: 'Lola',
        tagline: 'Cloud-crowned 1,752-meter mountain ridge sheltering rare live-bearing toads and chimps',
        detail: 'Rising abruptly above surrounding lowland forests, Mount Nimba’s grassy alpine ridge is home to endemic biodiversity and Bossou’s famous stone-tool-using chimpanzees.'
      },
      {
        name: 'Fouta Djallon Highlands & Chutes de Kambadaga',
        lat: 11.27,
        lon: -12.37,
        kind: 'natural',
        state: 'Pita',
        tagline: 'Dramatic tiered sandstone canyons and waterfalls feeding West Africa’s great rivers',
        detail: 'Cool highland plateaus around Dalaba and Pita plunge over sculpted red cliffs into misty valleys dotted with traditional Fulani thatched beehive villages.'
      },
      {
        name: 'Dame de Mali (Mount Loura)',
        lat: 12.11,
        lon: -12.26,
        kind: 'natural',
        state: 'Mali',
        tagline: 'Natural wind-carved granite cliff silhouette gazing over the northern highlands',
        detail: 'Weathered over millions of years along a sheer escarpment near Mali-Ville, this unmistakable stone profile overlooks sweeping valleys toward Senegal.'
      },
      {
        name: 'Îles de Los Archipelago',
        lat: 9.48,
        lon: -13.80,
        kind: 'natural',
        state: 'Conakry',
        tagline: 'Palm-shaded volcanic islands floating just offshore from Conakry’s vibrant peninsula',
        detail: 'Roume, Kassa, and Tamara islands—rumored to have inspired Treasure Island—offer quiet sandy coves, granite boulders, and colorful artisanal fishing boats.'
      },
      {
        name: 'Niagassola & Sanctuary of the Sosso Bala',
        lat: 12.31,
        lon: -9.12,
        kind: 'heritage',
        state: 'Siguiri',
        tagline: 'Historic Mandinka town guarding Africa’s oldest surviving sacred balafon',
        detail: 'For over eight centuries, the Dökala Kouyaté hereditary guardians have safeguarded the 13th-century Sosso Bala inside a dedicated earthen sanctuary.'
      }
    ]
  },

  GW: {
    endonym: 'Guiné-Bissau',
    romanizedEndonym: 'Guiné-Bissau',
    biome: 'tropical',
    biomeLabel: 'Bijagós Tidal Archipelago & Cashew River Estuaries',
    languageFamily: 'Niger-Congo (Atlantic & Creole)',
    officialLanguage: 'Portuguese (official)',
    indigenousLanguage: 'Kriol (Guinea-Bissau Creole), Balanta, Fula, Mandinka & Bijagó',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'bissau_kora',
        name: 'Kora & Simbingo',
        family: '21-String Harp-Lute (Chordophone)',
        shortDesc: 'Silvery harp-lute melodies carrying eastern Gabú and Mandinka storytelling traditions.',
        scholarNote: 'Historically part of the Kaabu Empire, Guinea-Bissau’s Mandinka and Fula jali communities preserve rich kora repertoire alongside urban gumbe guitar bands.',
        voiceType: 'kora'
      },
      {
        id: 'tina_water_drum',
        name: 'Tina Water Drum & Gumbe',
        family: 'Square Frame & Water-Calabash Drums (Membranophone)',
        shortDesc: 'Buoyant floating calabash drums and square gumbe percussion fueling Bissau’s dance groove.',
        scholarNote: 'Combining a half-calabash inverted in water (tina) with crisp square gumbe drums gave birth to Guinea-Bissau’s infectious national gumbe sound.',
        voiceType: 'djembe'
      },
      {
        id: 'balafon_gw',
        name: 'Balanta Balafon (Kussundé)',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Resonant wooden xylophones animating mangrove rice-harvest festivals across southern regions.',
        scholarNote: 'Paired with carved hardwood slit drums (bombolom), Balanta and Mandinka balafons weave buoyant polyrhythms through rural and carnival processions.',
        voiceType: 'marimba'
      }
    ],
    greeting: {
      native: 'Kuma ku bu sta? Suma!',
      phraseNative: 'Kuma ku bu sta? Ben-bindu na Guiné-Bissau, tera di gumbe i Bijagós!',
      romanized: 'Kuma ku bu sta? Ben-bindu na Guiné-Bissau!',
      english: 'How are you doing? Welcome to Guinea-Bissau, home of gumbe rhythm and the Bijagós islands!',
      langTag: 'pt-GW',
      languageName: 'Kriol (Guinea-Bissau Creole), Balanta & Portuguese'
    },
    wonder: {
      animal: 'Saltwater Hippopotamus (Orango Island) & West African Manatee',
      dish: 'Caldo de Mancarra Peanut-Lime Stew, Siga Seafood & Cashew Fruit Juice',
      landmark: 'Bijagós Biosphere Archipelago of 88 Tidal Islands',
      unesco: 'Bolama-Bijagós UNESCO Biosphere Reserve',
      festival: 'Bissau Carnival (Papel & Bijagó Hammerhead-Shark Masquerades)',
      contribution: 'Infectious Gumbe polyrhythmic dance genre, matrilineal Bijagó ecological guardianship, and saltwater-hippo marine sanctuaries',
      explorerFact: 'On Guinea-Bissau’s remote Bijagós Archipelago, rare hippopotamuses actually wade and swim right through salty Atlantic Ocean channels between lush palm islands!',
      navigatorSummary: 'Laced by broad mangrove-lined rivers and fronted by 88 glittering Bijagós islands, Guinea-Bissau blends lively Kriol carnival energy, historic Kaabu heritage, and world-class coastal biodiversity.',
      scholarNote: 'Upper Guinea Kriol serves as the unifying everyday tongue alongside Niger-Congo Atlantic (Balanta, Papel, Bijagó, Fula) and Mande (Mandinka) languages; gumbe percussion and Bijagó Vaca-Bruto masquerades anchor its vibrant performance arts.',
      flagStory: 'A vertical crimson hoist band holding the Black Star of African solidarity meets horizontal gold (harvest and sun) and emerald green (lush forests and islands) bars.'
    },
    landmarks: [
      {
        name: 'Orango Islands National Park (Bijagós)',
        lat: 11.12,
        lon: -16.21,
        kind: 'wildlife',
        state: 'Bolama',
        tagline: 'Remote Atlantic island sanctuary of rare saltwater-swimming hippopotamuses',
        detail: 'Protected by matrilineal Bijagó communities, Orango’s mangrove creeks and white beaches shelter unique marine-adapted hippos, manatees, and nesting green sea turtles.'
      },
      {
        name: 'João Vieira & Poilão Marine Park',
        lat: 10.87,
        lon: -15.72,
        kind: 'wildlife',
        state: 'Bolama',
        tagline: 'Sacred uninhabited coral-sand island hosting West Africa’s largest green turtle rookery',
        detail: 'Every autumn, thousands of Atlantic green sea turtles crawl ashore onto Poilão’s pristine beaches safeguarded by traditional Bijagó marine taboos.'
      },
      {
        name: 'Historic Island Town of Bolama',
        lat: 11.58,
        lon: -15.48,
        kind: 'heritage',
        state: 'Bolama',
        tagline: 'Time-capsule colonial-era island capital draped in towering mango and kapok trees',
        detail: 'Quiet pastel colonnades, wide leafy boulevards, and tranquil beaches make Bolama an evocative gateway into the UNESCO Bijagós Biosphere.'
      },
      {
        name: 'Cantanhez Forests National Park',
        lat: 11.24,
        lon: -15.04,
        kind: 'natural',
        state: 'Tombali',
        tagline: 'Last remaining primary sub-humid coastal rainforest of Guinea-Bissau',
        detail: 'Sacred community forest patches shelter West African chimpanzees, red colobus monkeys, and giant kapok trees surrounded by tidal mangrove rice paddies.'
      },
      {
        name: 'Bissau Velho & Fortaleza d’Amura',
        lat: 11.86,
        lon: -15.58,
        kind: 'city',
        state: 'Bissau',
        tagline: 'Colorful historic harbor quarter bursting with Kriol street art and gumbe music',
        detail: 'Cobbled lanes around the old port lead from the stone ramparts of Fortaleza d’Amura to bustling waterfront markets scented with roasted cashews and grilled fish.'
      }
    ]
  },

  LR: {
    endonym: 'Liberia',
    romanizedEndonym: 'Liberia',
    biome: 'tropical',
    biomeLabel: 'Upper Guinean Rainforests & Atlantic Surf Headlands',
    languageFamily: 'Niger-Congo (Mande, Kru & Mel)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Kpelle, Bassa, Grebo, Dan (Gio), Vai & Liberian Kreyol',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'koning_harp',
        name: 'Koning (Kpelle Triangular Harp)',
        family: 'Frame Harp-Zither (Chordophone)',
        shortDesc: 'A crisp nine-string triangular forest harp plucked by Kpelle and Loma storytellers.',
        scholarNote: 'Built from light bamboo-palm ribs over a resonant calabash belly, the koning accompanies sung proverbs, satirical epics, and evening village tales across Bong and Lofa.',
        voiceType: 'harp'
      },
      {
        id: 'kru_palm_wine_guitar',
        name: 'Kru Palm-Wine Guitar',
        family: 'Acoustic Fingerpicked Guitar (Chordophone)',
        shortDesc: 'Rolling two-finger coastal guitar patterns birthed by Kru mariners along Liberia’s shore.',
        scholarNote: 'Blending traditional Kru harp-lute patterns with maritime acoustic guitars, Liberian Kru sailors spread palm-wine guitar styles all across West Africa’s ports.',
        voiceType: 'guitar'
      },
      {
        id: 'saa_saa_drum',
        name: 'Gbong-Gbong Talking Drum & Saa-Saa',
        family: 'Hourglass Drum & Beaded Gourd (Membranophone)',
        shortDesc: 'Talking drums paired with sparkling woven-bead gourd rattles leading joyful dances.',
        scholarNote: 'Played extensively by women’s Sande and community choruses, the beaded saa-saa rattle interlocks tightly with slit-log drums and hourglass percussion.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'I ya! How de body?',
      phraseNative: 'I ya! Welcome to Liberia—we glad to see you in our rainforest homeland!',
      romanized: 'I ya! Welcome to Liberia—we glad to see you in our rainforest homeland!',
      english: 'Warm greetings (Kpelle)! Welcome to Liberia—we are glad to see you in our rainforest homeland!',
      langTag: 'en-LR',
      languageName: 'Kpelle, Liberian Kreyol & English'
    },
    wonder: {
      animal: 'Pygmy Hippopotamus & Western Chimpanzee',
      dish: 'Spicy Liberian Jollof, Cassava Leaf Stew & Sweet Roasted Plantains',
      landmark: 'Sapo Ancient Rainforest & Robertsport Surfing Peninsula',
      unesco: 'Upper Guinean Rainforest Biodiversity Sanctuary of Sapo & Providence Island',
      festival: 'Liberian Independence Jubilee (July 26) & Kpelle Harvest Masquerades',
      contribution: 'Indigenous 19th-century Vai syllabic script (Momolu Duwalu Bukele), Africa’s oldest republic (1847), and Kru palm-wine guitar',
      explorerFact: 'Around 1833, Liberian inventor Momolu Duwalu Bukele created the indigenous Vai syllabary—one of the world’s most successful original African writing systems, still taught today!',
      navigatorSummary: 'Holding over 40% of West Africa’s remaining Upper Guinean rainforest along golden Atlantic surf coves, Liberia unites sixteen indigenous cultural groups with Africa’s oldest constitutional republic.',
      scholarNote: 'Liberia’s indigenous languages span Mande (Kpelle, Vai, Dan), Kru (Bassa, Grebo, Krahn), and Mel (Gola, Kissi) branches of Niger-Congo alongside expressive Liberian Kreyol; its Vai and Bassa Vah scripts stand as milestones of African literacy.',
      flagStory: 'Eleven alternating red and white stripes symbolize the eleven signers of Liberia’s 1847 Declaration of Independence, anchored by a single bright white star of African liberty on deep blue.'
    },
    landmarks: [
      {
        name: 'Sapo National Park',
        lat: 5.33,
        lon: -8.56,
        kind: 'wildlife',
        state: 'Sinoe',
        tagline: 'Pristine lowland rainforest stronghold of the elusive pygmy hippopotamus',
        detail: 'Covering over 1,800 square kilometers of untouched swamp and evergreen forest, Sapo harbors forest elephants, giant forest hogs, and more than 590 bird species.'
      },
      {
        name: 'Robertsport & Lake Piso',
        lat: 6.75,
        lon: -11.37,
        kind: 'natural',
        state: 'Grand Cape Mount',
        tagline: 'Emerald headland waves meeting Liberia’s largest coastal lagoon sanctuary',
        detail: 'Famous among surfers for smooth left-hand Atlantic point breaks, Robertsport overlooks forested hills and tranquil Lake Piso dotted with fishing canoes.'
      },
      {
        name: 'Providence Island (Monrovia)',
        lat: 6.32,
        lon: -10.80,
        kind: 'heritage',
        state: 'Montserrado',
        tagline: 'Historic Mesurado River island where coastal Bassa, Dei, and repatriated settlers met',
        detail: 'Bridging Monrovia’s bustling markets and Atlantic shoreline, this landmark island commemorates the founding chapter of Africa’s oldest republic.'
      },
      {
        name: 'Kpatawee Waterfall',
        lat: 7.05,
        lon: -9.55,
        kind: 'natural',
        state: 'Bong',
        tagline: 'Cascading twin rainforest falls tucked in the green hills of central Bong County',
        detail: 'Surrounded by giant bamboo groves and fluttering forest butterflies, cool clear waters spill over smooth granite ledges into shaded natural swimming basins.'
      },
      {
        name: 'Mount Wuteve Rainforest Ridge',
        lat: 8.15,
        lon: -9.93,
        kind: 'natural',
        state: 'Lofa',
        tagline: 'Liberia’s highest peak (1,440 m) rising through mist-shrouded northern valleys',
        detail: 'Part of the Guinea Highlands in culturally rich Lofa County, Mount Wuteve’s dense cloud forests harbor rare amphibians and panoramic highland views.'
      }
    ]
  },

  ML: {
    endonym: 'Mali',
    romanizedEndonym: 'Mali',
    biome: 'desert',
    biomeLabel: 'Niger River Inland Delta, Bandiagara Cliffs & Sahara',
    languageFamily: 'Niger-Congo (Mande)',
    officialLanguage: 'Bambara & 12 national languages (official); French (working)',
    indigenousLanguage: 'Bambara (Bamanankan), Fulfulde, Dogon, Songhay & Tamasheq',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'malian_kora',
        name: 'Kora',
        family: '21-String Bridge-Harp Lute (Chordophone)',
        shortDesc: 'The soaring 21-string calabash harp at the heart of Mali’s 800-year jeli griot heritage.',
        scholarNote: 'Immortalized by masters such as Toumani Diabaté and Sidiki Diabaté, the Malian kora weaves independent thumb bass lines and cascading treble arpeggios simultaneously.',
        voiceType: 'kora'
      },
      {
        id: 'malian_balafon',
        name: 'Mandé Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Velvety fire-cured hardwood keys buzzing softly over spider-silk calabash gourds.',
        scholarNote: 'From Sikasso to Kita, Malian balafon orchestras pair pentatonic and heptatonic tunings with ngoni lutes to chronicle the medieval Sundiata Epic.',
        voiceType: 'marimba'
      },
      {
        id: 'malian_djembe',
        name: 'Djembe & Ngoni',
        family: 'Goblet Drum & Griot Percussion (Membranophone)',
        shortDesc: 'Born in the 13th-century Mali Empire, the djembe commands village squares with three pure voices.',
        scholarNote: 'Carved from dense lenke hardwood by Numu blacksmith-artisans, the djembe’s deep bass, singing tone, and crackling slap anchor Bamako and Wassoulou rhythms.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'I ni ce! Aw bisimila!',
      phraseNative: 'I ni ce! Aw bisimila Mali la, kora ani fɔli jamana!',
      romanized: 'I ni che! Aw bisimila Mali la, kora ani foli jamana!',
      english: 'Warm greetings! Welcome to Mali, homeland of the kora and music!',
      langTag: 'fr-ML',
      languageName: 'Bambara (Bamanankan) & French'
    },
    wonder: {
      animal: 'West African Manatee & Desert Elephant of Gourma',
      dish: 'Tiguèdèguèna Peanut Stew, Maafe & Grilled Niger-River Capitaine Fish',
      landmark: 'Great Mosque of Djenné & Timbuktu Manuscript Libraries',
      unesco: 'Old Towns of Djenné, Timbuktu, Cliff of Bandiagara (Dogon) & Tomb of Askia',
      festival: 'Crépissage Annual Mud-Plastering of Djenné & Festival sur le Niger (Ségou)',
      contribution: 'Hundreds of thousands of medieval Timbuktu astronomy & math manuscripts, bògòlanfini mud-cloth, kora griot epics, and desert blues',
      explorerFact: 'Every spring in Djenné, Mali, the entire town turns out with drums and baskets of river clay to re-plaster the world’s largest earthen building in one joyful festival day!',
      navigatorSummary: 'Cradled along the sweeping bend of the Niger River where Sahara dunes meet golden Sahel savanna, Mali was the powerhouse of the medieval Mali and Songhai Empires and remains Africa’s musical crown jewel.',
      scholarNote: 'Mali’s constitution recognizes 13 indigenous tongues led by Mande Bambara alongside Dogon, Songhay, Fulfulde, and Tamasheq; its jeli oral historians and ngoni/kora virtuosos directly seeded both the American banjo and global Saharan blues.',
      flagStory: 'Bold vertical Pan-African stripes of emerald green (nature and fertility), warm gold (purity and mineral wealth), and crimson (courage and enduring resilience).'
    },
    landmarks: [
      {
        name: 'Great Mosque of Djenné',
        lat: 13.91,
        lon: -4.56,
        kind: 'heritage',
        state: 'Mopti',
        tagline: 'World’s largest sun-baked earthen building, replastered together every spring',
        detail: 'Three soaring mud-brick minarets bristling with palm-wood toron beams crown Djenné’s weekly Monday market square in the fertile Inland Niger Delta.'
      },
      {
        name: 'Timbuktu & Sankoré Manuscript Libraries',
        lat: 16.77,
        lon: -3.01,
        kind: 'heritage',
        state: 'Timbuktu',
        tagline: 'Legendary medieval Saharan university city preserving 300,000+ historic manuscripts',
        detail: 'For six centuries, Timbuktu’s mud-brick mosques and family archives guarded works on algebra, medicine, astronomy, and poetry traded across the Sahara.'
      },
      {
        name: 'Cliff of Bandiagara (Land of the Dogon)',
        lat: 14.43,
        lon: -3.33,
        kind: 'culture',
        state: 'Mopti',
        tagline: '150-kilometer sandstone escarpment dotted with cliffside granaries and masked dances',
        detail: 'Perched high against sheer ochre cliffs, ancient Tellem caves and Dogon villages preserve intricate cosmology, wooden sculptures, and monumental Dama masquerades.'
      },
      {
        name: 'Tomb of Askia (Gao)',
        lat: 16.29,
        lon: -0.04,
        kind: 'heritage',
        state: 'Gao',
        tagline: '17-meter stepped pyramidal earthen monument of the 15th-century Songhai Empire',
        detail: 'Built in 1495 by Emperor Askia Mohamed near the Niger River, its dramatic adobe spire celebrates the golden age of trans-Saharan scholarship and trade.'
      },
      {
        name: 'Ségou Niger Riverfront & Pottery Guilds',
        lat: 13.44,
        lon: -6.26,
        kind: 'city',
        state: 'Ségou',
        tagline: 'Historic Bambara kingdom capital famous for handmade bògòlanfini mud-cloth and concerts',
        detail: 'Lined with grand terracotta-ochre colonial and Sudano-Sahelian facades along the golden Niger River, Ségou hosts Mali’s famed Festival sur le Niger.'
      }
    ]
  },

  NE: {
    endonym: 'Niger',
    romanizedEndonym: 'Niger',
    biome: 'desert',
    biomeLabel: 'Aïr Mountains, Ténéré Erg & Niger River Valley',
    languageFamily: 'Afro-Asiatic (Chadic & Amazigh)',
    officialLanguage: 'Hausa (national/official) & French (working)',
    indigenousLanguage: 'Hausa, Zarma-Songhay, Tamasheq (Tuareg), Fulfulde & Kanuri',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'molo_lute_ne',
        name: 'Molo & Gurmi Lute',
        family: 'Three-Stringed Plucked Skin Lute (Chordophone)',
        shortDesc: 'A bright boat-shaped gourd lute driving Zarma and Hausa epic praise performances.',
        scholarNote: 'Plucked with crisp rhythmic precision along the Niger River and in Zinder’s courts, the molo’s open-tuning ostinatos echo across Sahelian storytelling nights.',
        voiceType: 'oud'
      },
      {
        id: 'imzad_ne',
        name: 'Aïr Tuareg Imzad & Tende',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        shortDesc: 'Haunting horsehair bowed melodies floating over Agadez desert starlight.',
        scholarNote: 'Played by Tuareg women in the Aïr Mountains, the single-string imzad converses with women’s tende mortar-drum choruses and modern Agadez desert-rock guitarists like Bombino.',
        voiceType: 'erhu'
      },
      {
        id: 'kalangu_ne',
        name: 'Kalangu Talking Drum',
        family: 'Hourglass Pressure Drum (Membranophone)',
        shortDesc: 'A nimble Hausa double-headed talking drum animating Sultanate processions and wrestling.',
        scholarNote: 'In Maradi and Zinder, master kalangu players pitch-bend tonal Hausa proverbs to celebrate traditional dambe and kokowa wrestling champions.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Sannu! Fofo! Oyoyoo!',
      phraseNative: 'Sannu da zuwa Nijar! Mate ni goo? Barkanku da zuwa!',
      romanized: 'Sannu da zuwa Nijar! Fofo!',
      english: 'Warm welcome to Niger in Hausa and Zarma! Peace and joy to you!',
      langTag: 'fr-NE',
      languageName: 'Hausa, Zarma & Tamasheq'
    },
    wonder: {
      animal: 'West African Giraffe (Kouré) & Critically Endangered Addax Antelope',
      dish: 'Djerma Spiced Millet Stew, Dambou Moringa Couscous & Smoky Kilishi',
      landmark: 'Towering Adobe Minaret of Agadez & Aïr Mountains Rock Art',
      unesco: 'Historic Centre of Agadez, Aïr & Ténéré Reserves and W National Park',
      festival: 'Cure Salée (Salt Cure Nomad Gathering at In-Gall) & Guérewol Celebration',
      contribution: 'World’s tallest mud-brick minaret (Agadez), 10,000-year Dabous giraffe rock carvings, and Agadez Tuareg guitar blues',
      explorerFact: 'In Niger’s Ténéré Desert, archaeologists uncovered life-sized 10,000-year-old rock carvings of giraffes AND the fossil of Sarcosuchus—a giant prehistoric “SuperCroc” twice as long as a pickup truck!',
      navigatorSummary: 'Spanning from the lush green banks of the Niger River near Niamey and the last wild West African giraffes at Kouré to the dramatic volcanic Aïr Mountains and vast Ténéré dunes, Niger is a living crossroads of the Sahara.',
      scholarNote: 'Over half of Niger’s people speak Hausa—a major Chadic branch of Afro-Asiatic—alongside Afro-Asiatic Tamasheq (Tuareg) and Nilo-Saharan Zarma-Songhay and Kanuri, nurturing rich musical traditions from Cure Salée chants to Agadez electric blues.',
      flagStory: 'Bright orange honors the vast Sahara and Sahel sands, pure white stands for integrity and peace around a glowing orange sun disc, and green represents the fertile Niger River basin.'
    },
    landmarks: [
      {
        name: 'Grand Mosque of Agadez',
        lat: 16.97,
        lon: 7.99,
        kind: 'heritage',
        state: 'Agadez',
        tagline: '27-meter tapered earthen pyramid-minaret standing watch over the Sahara gateway',
        detail: 'Originally raised in 1515 and rebuilt in 1844, Agadez’s iconic bristling adobe tower is the tallest sun-dried mud-brick structure of its kind in the world.'
      },
      {
        name: 'Dabous Giraffe Petroglyphs & Aïr Mountains',
        lat: 18.02,
        lon: 8.65,
        kind: 'heritage',
        state: 'Agadez',
        tagline: 'Two life-sized Neolithic giraffes painstakingly carved onto a desert sandstone outcrop',
        detail: 'Towering over six meters tall in the foothills of the dark volcanic Aïr massif, these 8,000-year-old engravings rank among humanity’s finest prehistoric animal sculptures.'
      },
      {
        name: 'Kouré Giraffe Reserve',
        lat: 13.31,
        lon: 2.58,
        kind: 'wildlife',
        state: 'Tillabéri',
        tagline: 'Community-protected tiger-bush sanctuary sheltering Earth’s last West African giraffes',
        detail: 'Thanks to remarkable coexistence with local farming villages just east of Niamey, the pale-spotted West African giraffe rebounded from under 50 animals to over 600.'
      },
      {
        name: 'W National Park of Niger',
        lat: 12.40,
        lon: 2.35,
        kind: 'wildlife',
        state: 'Tillabéri',
        tagline: 'Meandering W-shaped bend of the Niger River teeming with elephants, hippos, and lions',
        detail: 'Named for the dramatic double-loop curve carved by the Niger River, this UNESCO transboundary sanctuary safeguards West Africa’s richest savanna woodland.'
      },
      {
        name: 'Old Sultanate Quarter of Zinder (Birni)',
        lat: 13.80,
        lon: 8.99,
        kind: 'culture',
        state: 'Zinder',
        tagline: 'Sculpted red-earth Hausa palaces decorated with bold geometric relief calligraphy',
        detail: 'Once the proud capital of the Sultanate of Damagaram, Zinder’s winding Birni alleys wind around massive granite boulders and vibrant indigo dye pits.'
      }
    ]
  },

  NG: {
    endonym: 'Nigeria',
    romanizedEndonym: 'Nigeria',
    biome: 'savanna',
    biomeLabel: 'Niger Delta Mangroves, Savanna & Jos Plateau',
    languageFamily: 'Niger-Congo (Volta-Niger & Atlantic-Congo)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Yoruba, Igbo, Hausa (Afro-Asiatic), Fulfulde, Ibibio & 500+ languages',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'dundun_ng',
        name: 'Dùndún Talking Drum',
        family: 'Hourglass Tension Drum (Membranophone)',
        shortDesc: 'Yoruba Nigeria’s famous singing drum that speaks exact tonal proverbs through squeezed cords.',
        scholarNote: 'Held beneath the arm and struck with a curved wooden kọngọ beater, the ìyá ìlù lead dùndún reproduces Yoruba’s three lexical tones and glides with astonishing linguistic fidelity.',
        voiceType: 'djembe'
      },
      {
        id: 'goje_ng',
        name: 'Goje',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        shortDesc: 'A spirited northern Nigerian lizard-skin gourd fiddle singing across Hausa courts and plazas.',
        scholarNote: 'Played with an arched horsehair bow alongside calabash percussion (kwarya), the goje’s bright vocal phrasing anchors both royal praise music and joyous harvest dances.',
        voiceType: 'erhu'
      },
      {
        id: 'agidigbo_shekere',
        name: 'Agidigbo & Shekere',
        family: 'Box Lamellophone & Beaded Gourd (Idiophone)',
        shortDesc: 'Deep plucked metal-tine bass melodies partnered with sparkling cowrie-netted gourds.',
        scholarNote: 'Central to Yoruba jùjú and Sakara ensembles alongside Igbo udu clay-pot drums, the agidigbo lays bouncing melodic bass figures beneath soaring vocal harmonies.',
        voiceType: 'mbira'
      }
    ],
    greeting: {
      native: 'Ẹ kú àbọ̀! Sannu! Ndewo!',
      phraseNative: 'Ẹ kú àbọ̀! Sannu da zuwa! Ndewo! Welcome to vibrant Nigeria!',
      romanized: 'E ku abo! Sannu da zuwa! Ndewo! Welcome to vibrant Nigeria!',
      english: 'Warm welcome (Yoruba, Hausa & Igbo)! Welcome to vibrant Nigeria!',
      langTag: 'en-NG',
      languageName: 'Yoruba, Hausa, Igbo & English'
    },
    wonder: {
      animal: 'Cross River Gorilla & African Crowned Eagle',
      dish: 'Smoky Party Jollof Rice, Pounded Yam with Egusi Soup & Spiced Suya',
      landmark: 'Zuma Rock Monolith & Osun-Osogbo Sacred Grove',
      unesco: 'Osun-Osogbo Sacred Grove, Sukur Cultural Landscape & Kwagh-Hir Theater',
      festival: 'Kano Durbar Royal Horsemanship Parade, Argungu Fishing & Osun-Osogbo Festival',
      contribution: 'Benin & Ifẹ̀ lost-wax bronze masterpieces, Nok terracotta sculpture (500 BCE), Afrobeat & Afrobeats, Nollywood cinema, and Nobel literature',
      explorerFact: 'Nigeria’s Yoruba talking drum (dùndún) has leather cords you squeeze under your arm so it literally mimics the rising and falling musical pitches of spoken Yoruba poetry!',
      navigatorSummary: 'Africa’s most populous nation and a creative dynamo of over 250 ethnic groups and 500 living languages, Nigeria spans lush Niger Delta rivers, sacred forest shrines, ancient walled Hausa emirates, and sculpted granite monoliths.',
      scholarNote: 'Nigeria is one of Earth’s most linguistically dense nations—spanning Niger-Congo (Yoruba, Igbo, Edo, Ibibio, Tiv) and Afro-Asiatic (Hausa)—and a global musical titan from jùjú, Fuji, and Highlife to Fela Kuti’s Afrobeat and worldwide Afrobeats.',
      flagStory: 'Two deep emerald green vertical outer panels celebrate fertile forests and agriculture framing a pure white center band representing unity and lasting peace.'
    },
    landmarks: [
      {
        name: 'Osun-Osogbo Sacred Grove',
        lat: 7.76,
        lon: 4.55,
        kind: 'heritage',
        state: 'Osun',
        tagline: 'Primary rainforest sanctuary adorned with soaring organic sculptures along the Osun River',
        detail: 'One of the last surviving sacred Yoruba groves, its riverside shrines and monumental modernist-traditional sculptures by Susanne Wenger and local artists host an annual August festival.'
      },
      {
        name: 'Zuma Rock Monolith',
        lat: 9.13,
        lon: 7.23,
        kind: 'natural',
        state: 'Niger',
        tagline: 'Colossal 300-meter vertical granite inselberg standing sentinel at the gateway to Abuja',
        detail: 'Featured on Nigeria’s 100-naira note, this dramatic dark gabbro-granite peak rises abruptly out of green plains with striking natural facial contours on its cliff wall.'
      },
      {
        name: 'Yankari Game Reserve & Wikki Warm Springs',
        lat: 9.75,
        lon: 10.51,
        kind: 'wildlife',
        state: 'Bauchi',
        tagline: 'Savanna elephant stronghold blessed with a crystal-clear 31°C natural geothermal spring',
        detail: 'Visitors can swim beneath sandstone cliffs in pure emerald spring water while watching baboons, bushbuck, and West Africa’s largest elephant herds in surrounding woodlands.'
      },
      {
        name: 'Sukur Cultural Landscape',
        lat: 10.74,
        lon: 13.57,
        kind: 'heritage',
        state: 'Adamawa',
        tagline: 'Hilltop dry-stone Hidi palace, paved stone walkways, and historic iron-smelting terraces',
        detail: 'Africa’s very first UNESCO Cultural Landscape crowns the Mandara Mountains with dry-stone architecture and living ironworking traditions stretching back centuries.'
      },
      {
        name: 'Olumo Rock & Historic Abeokuta',
        lat: 7.16,
        lon: 3.35,
        kind: 'culture',
        state: 'Ogun',
        tagline: 'Sacred granite fortress cavern that sheltered the Egba people in the 19th century',
        detail: 'Natural caves, ancient baobab-draped shrines, and panoramic stairways overlook the historic terracotta rooftops of Abeokuta—birthplace of Wole Soyinka and Fela Kuti.'
      },
      {
        name: 'Lekki Conservation Centre & Lagos Lagoon',
        lat: 6.44,
        lon: 3.54,
        kind: 'city',
        state: 'Lagos',
        tagline: 'Africa’s longest treetop canopy walkway right beside the continent’s buzzing creative megacity',
        detail: 'Suspended 401 meters above coastal wetland mangroves, the walkway contrasts serene mona monkeys and crowned cranes with Lagos’s vibrant Afrobeats studios and art galleries.'
      }
    ]
  },

  SN: {
    endonym: 'Sénégal',
    romanizedEndonym: 'Sénégal',
    biome: 'savanna',
    biomeLabel: 'Atlantic Dunes, Pink Salt Lakes & Baobab Plains',
    languageFamily: 'Niger-Congo (Atlantic)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Wolof, Pulaar (Fula), Serer, Jola, Mandinka & Soninke',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'kora_west_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'casamance_kora',
        name: 'Casamance Kora',
        family: '21-String Bridge-Harp Lute (Chordophone)',
        shortDesc: 'Southern Senegal’s shimmering 21-string harp flowing with lush river-delta harmonies.',
        scholarNote: 'In Casamance and Dakar alike, virtuoso kora lineages weave rolling Mandinka and Wolof melodies that effortlessly bridge ancient court ballads and modern jazz.',
        voiceType: 'kora'
      },
      {
        id: 'tama_sabar',
        name: 'Tama (Talking Drum) & Sabar',
        family: 'Squeezed Hourglass & Stick-Hand Drums (Membranophone)',
        shortDesc: 'The expressive Wolof talking drum and explosive sabar ensemble driving Senegal’s mbalax.',
        scholarNote: 'Sabar drummers strike taut pegged goatskin heads with one bare palm and a slim wooden galan stick to produce dazzling staccato cross-rhythms popularized worldwide by Youssou N’Dour.',
        voiceType: 'djembe'
      },
      {
        id: 'xalam',
        name: 'Xalam',
        family: 'Five-Stringed Griot Skin Lute (Chordophone)',
        shortDesc: 'A crisp, woody Wolof griot lute—an African ancestor of the American banjo.',
        scholarNote: 'Played with rapid flicking thumb-and-index strokes by gewel oral historians, the boat-shaped xalam delivers punchy rhythmic riffs across classic Dakar mbalax and acoustic folk.',
        voiceType: 'oud'
      }
    ],
    greeting: {
      native: 'Nanga def! Teranga!',
      phraseNative: 'Nanga def! Dalal ak jamm ci Sénégal, réewum Teranga.',
      romanized: 'Nanga def! Dalal ak jamm ci Sénégal!',
      english: 'How are you! Welcome in peace to Senegal, land of Teranga hospitality.',
      langTag: 'fr-SN',
      languageName: 'Wolof & French'
    },
    wonder: {
      animal: 'Great White Pelican (Djoudj Sanctuary) & West African Lion (Niokolo-Koba)',
      dish: 'Thieboudienne (UNESCO Spiced Fish & Rice) & Caramelized Onion Yassa Poulet',
      landmark: 'Pink Waters of Lake Retba (Lac Rose) & Island of Saint-Louis',
      unesco: 'Island of Gorée, Island of Saint-Louis, Djoudj Bird Sanctuary, Saloum Delta & Bassari Country',
      festival: 'Saint-Louis International Jazz Festival & Dak’Art Contemporary Art Biennale',
      contribution: 'UNESCO-inscribed Thieboudienne culinary heritage, Teranga hospitality philosophy, explosive sabar & mbalax music, and pioneering African cinema (Ousmane Sembène)',
      explorerFact: 'Senegal’s Lake Retba glows bright bubblegum pink in sunny seasons because harmless salt-loving Dunaliella algae create a rosy red pigment to shield themselves from sunlight!',
      navigatorSummary: 'Reaching mainland Africa’s westernmost point on the Atlantic Ocean, Senegal radiates Teranga—an ethos of generous welcome—across Dakar’s contemporary arts scene, jazzy Saint-Louis balconies, and baobab-studded Sine-Saloum deltas.',
      scholarNote: 'Niger-Congo Atlantic Wolof serves as Senegal’s vibrant national lingua franca alongside Pulaar, Serer, and Jola; its gewel musical guilds forged both classic Casamance kora artistry and Dakar’s high-velocity sabar-driven mbalax.',
      flagStory: 'Vertical Pan-African stripes of green (hope and prosperity), gold (natural wealth and arts), and crimson (courage) center a bright emerald star of open horizons.'
    },
    landmarks: [
      {
        name: 'Island of Saint-Louis',
        lat: 16.03,
        lon: -16.50,
        kind: 'heritage',
        state: 'Saint-Louis',
        tagline: 'Historic river-island town of ironwork balconies and Africa’s oldest jazz festival',
        detail: 'Anchored at the mouth of the Senegal River and linked to the mainland by the sweeping Faidherbe Bridge, Saint-Louis glows with pastel heritage houses and lively pirogue fishing fleets.'
      },
      {
        name: 'Gorée Island (Dakar Bay)',
        lat: 14.67,
        lon: -17.40,
        kind: 'heritage',
        state: 'Dakar',
        tagline: 'Car-free basalt island preserved as a powerful global sanctuary of remembrance and art',
        detail: 'Bougainvillea-draped ochre alleys lead to the poignant House of Slaves memorial, peaceful sand-painting ateliers, and sweeping ocean vistas back toward Dakar.'
      },
      {
        name: 'Lake Retba (Lac Rose)',
        lat: 14.84,
        lon: -17.24,
        kind: 'natural',
        state: 'Dakar',
        tagline: 'Strawberry-pink hypersaline lagoon bordered by sparkling white salt mounds and dunes',
        detail: 'With salinity rivaling the Dead Sea, local harvesters wade out in wooden boats coated in shea butter to scoop glittering salt crystals from the pink lakebed.'
      },
      {
        name: 'Djoudj National Bird Sanctuary',
        lat: 16.41,
        lon: -16.25,
        kind: 'wildlife',
        state: 'Saint-Louis',
        tagline: 'UNESCO wetland paradise welcoming 3 million migratory birds every winter',
        detail: 'Situated along the Senegal River delta just south of the Sahara, Djoudj’s channels shimmer with tens of thousands of nesting white pelicans, flamingos, and purple herons.'
      },
      {
        name: 'Saloum Delta & Shell Island of Fadiouth',
        lat: 14.15,
        lon: -16.82,
        kind: 'culture',
        state: 'Fatick',
        tagline: 'Mangrove estuary where an entire serene island is built from centuries of white clam shells',
        detail: 'Wooden footbridges link mainland Joal to seashell-paved Fadiouth—celebrated for peaceful coexistence between Muslim and Christian neighbors and stilted millet granaries.'
      }
    ]
  },

  SL: {
    endonym: 'Sierra Leone',
    romanizedEndonym: 'Sierra Leone',
    biome: 'tropical',
    biomeLabel: 'Emerald Peninsula Mountains & Gola Rainforest',
    languageFamily: 'Niger-Congo (Mande & Mel)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Krio, Mende, Temne, Limba & Kono',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'balangi_sl',
        name: 'Balangi (Sierra Leonean Balafon)',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'A sparkling wooden xylophone played across northern Susu, Yalunka, and Temne celebrations.',
        scholarNote: 'Suspended over graduated gourds fitted with mirliton buzzers, the balangi carries buoyant dance ostinatos from Freetown streets to Kabala’s highland hills.',
        voiceType: 'marimba'
      },
      {
        id: 'kondi_sl',
        name: 'Kondi (Thumb Piano)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'Sierra Leone’s beloved handheld metal-tine thumb piano famed for soulful storytelling.',
        scholarNote: 'Adapted by innovative Freetown artists who even electrified its bamboo-and-wood soundbox, the kondi bridges ancestral Mende/Temne grooves with palm-wine melodies.',
        voiceType: 'mbira'
      },
      {
        id: 'shekere_sl',
        name: 'Shegureh (Mende Gourd Rattle) & Sangbai',
        family: 'Beaded Gourd & Conical Hand Drum (Membranophone)',
        shortDesc: 'Rhythmic women’s seed-beaded gourds paired with resonant sangbai drums.',
        scholarNote: 'Played with intricate wrist choreography during Sande society celebrations and lantern parades, the shegureh and sangbai weave crisp polyrhythmic calls.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Kushe-o! Welkɔm to Salone!',
      phraseNative: 'Kushe-o! Welkɔm to Salone, lan fɔ smayl ɛn bɛst bich dɛm!',
      romanized: 'Kushe-o! Welkom to Salone, lan fo smayl en best bich dem!',
      english: 'Warm greetings! Welcome to Sierra Leone, land of smiles and the finest beaches!',
      langTag: 'en-SL',
      languageName: 'Krio, Mende, Temne & English'
    },
    wonder: {
      animal: 'Pygmy Hippopotamus (Tiwai Island) & Western Chimpanzee',
      dish: 'Cassava Leaves Stew (Plasas), Groundnut Soup & Zesty Ginger Beer',
      landmark: 'Emerald Tiwai Island Sanctuary & River No. 2 Beach',
      unesco: 'Tiwai Island Wildlife Sanctuary, Gola Rainforest & Bunce Island Heritage',
      festival: 'Freetown Tangains & Lantern Float Festival (Lantern Parade)',
      contribution: 'Fourah Bay College (1827, West Africa’s oldest modern university), vibrant Krio literary theater, and Maringa palm-wine music',
      explorerFact: 'Tiny 12-square-kilometer Tiwai Island in Sierra Leone’s Moa River shelters 11 different primate species—one of the highest monkey densities anywhere on Planet Earth!',
      navigatorSummary: 'Named “Lion Mountains” for the dramatic emerald peaks plunging straight down to powdery Atlantic beaches around Freetown, Sierra Leone blends joyous Krio warmth with primate-rich interior rainforests.',
      scholarNote: 'Krio—an expressive lingua franca fusing Yoruba, Mende, Temne, and English idioms—unites over 16 Niger-Congo Mande and Mel communities; Freetown’s historic Fourah Bay College earned it the sobriquet “Athens of West Africa.”',
      flagStory: 'Crisp horizontal bands of leaf green (lush mountains and agriculture), pure white (unity and justice), and Atlantic blue (Freetown’s great natural harbor).'
    },
    landmarks: [
      {
        name: 'Tiwai Island Wildlife Sanctuary',
        lat: 7.55,
        lon: -11.35,
        kind: 'wildlife',
        state: 'Southern',
        tagline: 'Lush Moa River island boasting one of Earth’s highest concentrations of wild primates',
        detail: 'Community-co-managed by surrounding Mende villages, Tiwai’s towering rainforest canopy shelters rare pygmy hippos, Diana monkeys, and 135 tropical bird species.'
      },
      {
        name: 'Tacugama Chimpanzee Sanctuary',
        lat: 8.42,
        lon: -13.20,
        kind: 'wildlife',
        state: 'Western',
        tagline: 'Misty Western Area Peninsula forest refuge protecting Sierra Leone’s national animal',
        detail: 'Tucked in emerald hills just minutes above Freetown, Tacugama leads nationwide conservation education and rescues endangered western chimpanzees.'
      },
      {
        name: 'River No. 2 Beach & Peninsula Mountains',
        lat: 8.34,
        lon: -13.21,
        kind: 'natural',
        state: 'Western',
        tagline: 'Curving white sandbar where a turquoise mountain stream glides into the Atlantic surf',
        detail: 'Operated proudly by its coastal community, this breathtaking beach sits directly beneath steep rainforest peaks of the Lion Mountain range.'
      },
      {
        name: 'Gola Rainforest National Park',
        lat: 7.64,
        lon: -10.90,
        kind: 'natural',
        state: 'Eastern',
        tagline: 'Sierra Leone’s largest tract of ancient Upper Guinean lowland evergreen jungle',
        detail: 'Stretching along the eastern border, Gola protects over 330 bird species—including the vivid yellow-headed white-necked picathartes—and forest elephants.'
      },
      {
        name: 'Banana Islands (Dublin & Ricketts)',
        lat: 8.11,
        lon: -13.21,
        kind: 'culture',
        state: 'Western',
        tagline: 'Tranquil emerald fishing islands off the peninsula tip famed for coral coves and stone paths',
        detail: 'Connected by a historic stone causeway, these forested volcanic islands welcome visitors with swaying coconut groves, clear snorkeling reefs, and warm Krio hospitality.'
      }
    ]
  },

  TG: {
    endonym: 'Togo',
    romanizedEndonym: 'Togo',
    biome: 'savanna',
    biomeLabel: 'Atakora Mud-Castle Valleys, Plateaux & Lomé Coast',
    languageFamily: 'Niger-Congo (Kwa & Gur)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Ewe, Kabiyè, Mina (Gen), Tem (Kotokoli) & Ditammari',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'brekete_tg',
        name: 'Brekete & Agbadza Drum Ensemble',
        family: 'Snared Bass & Polyrhythmic Hand Drums (Membranophone)',
        shortDesc: 'Energetic Ewe agbadza and brekete drums sparking shoulder-shimmering coastal dances.',
        scholarNote: 'Led by the master sogo and kidi drums locked to a ringing double-iron gankogui bell, Ewe polyrhythmic music in southern Togo achieves legendary structural precision.',
        voiceType: 'djembe'
      },
      {
        id: 'togo_kora_lute',
        name: 'Kora & Kabiyè Harp-Lute',
        family: 'Plucked Harp-Lute (Chordophone)',
        shortDesc: 'Melodic northern plucked lutes accompanying Kabiyè and Tem courtly praise songs.',
        scholarNote: 'From Kara’s terraced hills to Sokodé, traditional plucked chordophones and stone lithophones (pikpala) produce crystalline harmonic overtones.',
        voiceType: 'kora'
      },
      {
        id: 'togo_balafon',
        name: 'Savanes Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Resonant northern Togolese xylophones sounding across Koutammakou and Dapaong festivals.',
        scholarNote: 'Played alongside notched bamboo flutes and iron castanets during harvest celebrations, northern balafons bridge Gur and Kwa musical worlds.',
        voiceType: 'marimba'
      }
    ],
    greeting: {
      native: 'Woezɔ ɖe Togo!',
      phraseNative: 'Woezɔ ɖe Togo! Miawoe zɔ nyuie va míaƒe dukɔ me!',
      romanized: 'Woezo de Togo! Miawoe zo nyuie va miafe duko me!',
      english: 'Welcome to Togo! Welcome warmly into our homeland!',
      langTag: 'fr-TG',
      languageName: 'Ewe, Kabiyè & French'
    },
    wonder: {
      animal: 'West African Savanna Elephant & Mona Monkey',
      dish: 'Fufu with Palm-Nut Sauce, Ayimolou Rice-and-Beans & Grilled Coastal Tilapia',
      landmark: 'Adobe Tower-Houses of Koutammakou & Mount Agou Cloud Forest',
      unesco: 'Koutammakou, the Land of the Batammariba (UNESCO Mud-Castle Homes)',
      festival: 'Evala Traditional Kabiyè Initiation Wrestling (Kara) & Epe-Ekpe New Year (Glidji)',
      contribution: 'Batammariba takienta two-story mud-castle architecture, handwoven Ewe kete/kente textiles, and pioneering Afro-funk (Bella Bellow)',
      explorerFact: 'In northern Togo’s Koutammakou valley, Batammariba master builders sculpt graceful two-story earth-tower houses (takienta) that stay naturally cool and look like miniature fairytale castles!',
      navigatorSummary: 'Stretching like a slender ribbon from palm-lined Atlantic beaches at Lomé up through coffee-scented Kpalimé waterfalls and Kara’s stone mountains to northern savannas, Togo packs extraordinary cultural diversity into a compact journey.',
      scholarNote: 'Togo’s forty languages pair southern Niger-Congo Kwa (Ewe, Mina) with northern Gur (Kabiyè, Ditammari, Tem), famed for both Koutammakou’s earthen cosmology and Ewe kete weaving and polyrhythmic agbadza ensembles.',
      flagStory: 'Five alternating green and golden stripes celebrate Togo’s five geographic regions, joined by a vivid crimson canton bearing a pure white star of hope and peace.'
    },
    landmarks: [
      {
        name: 'Koutammakou (Land of the Batammariba)',
        lat: 10.07,
        lon: 1.13,
        kind: 'heritage',
        state: 'Kara',
        tagline: 'UNESCO valley of sculpted two-story earthen takienta castle-houses',
        detail: 'Crowned with conical straw granaries, these living earthen homes harmonize architecture, family cosmology, and terraced millet farming beneath the Atakora hills.'
      },
      {
        name: 'Mount Agou & Kpalimé Waterfalls',
        lat: 6.87,
        lon: 0.75,
        kind: 'natural',
        state: 'Plateaux',
        tagline: 'Togo’s highest forested summit (986 m) ringed by cocoa estates and Cascade de Womé',
        detail: 'Lush mountain trails around Kpalimé wind past batik workshops, shimmering giant butterflies, and cool highland falls tucked in emerald bamboo gorges.'
      },
      {
        name: 'Historic Town of Togoville & Lake Togo',
        lat: 6.23,
        lon: 1.48,
        kind: 'culture',
        state: 'Maritime',
        tagline: 'Serene lakeside heritage town that gave the entire nation of Togo its name',
        detail: 'Reached by traditional wooden pirogue across placid Lake Togo, Togoville preserves royal shrines, artisan carving studios, and the historic 1910 cathedral.'
      },
      {
        name: 'Fazao-Malfakassa National Park',
        lat: 8.70,
        lon: 0.78,
        kind: 'wildlife',
        state: 'Centre',
        tagline: 'Togo’s largest wilderness sanctuary spanning rugged hills, waterfalls, and forest elephants',
        detail: 'Where misty rocky cliffs meet dense semi-deciduous woodland, visitors encounter colobus monkeys, buffalo, and vibrant forest hornbills.'
      },
      {
        name: 'Nok Caves of Nano (Savanes Cliffs)',
        lat: 10.67,
        lon: 0.14,
        kind: 'heritage',
        state: 'Savanes',
        tagline: 'Ingenious centuries-old clay-granary refuges tucked high into sheer sandstone ledges',
        detail: 'Over 130 cylindrical earthen granaries built beneath overhanging cliff ledges in northern Togo once sheltered Moba communities and harvests during turbulent eras.'
      }
    ]
  },

  // ========================== CENTRAL AFRICA (9) ==========================
  AO: {
    endonym: 'Angola',
    romanizedEndonym: 'Angola',
    biome: 'savanna',
    biomeLabel: 'Kalandula Falls, Atlantic Cliffs & Miombo Plateaus',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Portuguese (official)',
    indigenousLanguage: 'Umbundu, Kimbundu, Kikongo, Chokwe & Kwanyama',
    musicRegion: 'east_south_african',
    musicTrackId: 'central_african_folk',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'kissange',
        name: 'Kissange',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'Angola’s shimmering wooden thumb piano whose gentle riffs sparkle across village evenings.',
        scholarNote: 'Carved across Kimbundu, Umbundu, and Chokwe regions with forged iron tongues over a hollowed soundbox, the kissange weaves tender polyrhythmic storytelling songs.',
        voiceType: 'mbira'
      },
      {
        id: 'hungu_bow',
        name: 'Hungu (Angolan Musical Bow)',
        family: 'Gourd-Resonated Musical Bow (Chordophone)',
        shortDesc: 'A resonant single-string gourd bow—direct African ancestor of Brazil’s capoeira berimbau.',
        scholarNote: 'Tapping the taut string with a slender stick while pressing and opening its calabash resonator against the chest creates singing overtone melodies across southern and central Angola.',
        voiceType: 'kora'
      },
      {
        id: 'semba_guitar',
        name: 'Semba & Kizomba Acoustic Guitar',
        family: 'Six-Stringed Guitar (Chordophone)',
        shortDesc: 'Fluid, syncopated Luanda guitar lines propelling Angola’s joyous Semba and romantic Kizomba.',
        scholarNote: 'Pioneered in mid-20th-century Luanda ensembles like Ngola Ritmos, acoustic guitars fused Kimbundu massemba drum cadences with sparkling fingerpicked arpeggios.',
        voiceType: 'guitar'
      }
    ],
    greeting: {
      native: 'Kiwá! Olá! Mbote!',
      phraseNative: 'Kiwá! Bem-vindos a Angola, terra de Semba e cataratas!',
      romanized: 'Kiwá! Bem-vindos a Angola!',
      english: 'Warm greetings in Kimbundu and Portuguese! Welcome to Angola, land of Semba and waterfalls!',
      langTag: 'pt-AO',
      languageName: 'Kimbundu, Umbundu & Portuguese'
    },
    wonder: {
      animal: 'Giant Sable Antelope (Palanca Negra Gigante) & Welwitschia Desert Plant',
      dish: 'Muamba de Galinha Palm-Nut Chicken with Funge Cassava Mash & Calulu Fish',
      landmark: 'Thundering Kalandula Waterfalls & Tundavala Volcanic Gap',
      unesco: 'Mbanza Kongo, Vestiges of the Capital of the Former Kingdom of Kongo & Chokwe Sona Sand Drawings',
      festival: 'Carnaval de Luanda (Semba & Rebita Parades) & FestiSumbe Music Festival',
      contribution: 'Birthplace of Semba, Kizomba & Kuduro dance music, mathematical Chokwe Sona sand-drawing geometry, and ancient Kingdom of Kongo heritage',
      explorerFact: 'Angola’s Chokwe elders draw unbroken single-line geometric sand figures (Sona) that mathematicians study today as brilliant examples of graph theory—and Angola is the ONLY home of the majestic Giant Sable Antelope!',
      navigatorSummary: 'Rising from red sandstone Atlantic cliffs and desert Namib dunes in the south to sweeping green plateaus, Kalandula’s thunderous falls, and the historic Kongo highlands, Angola pulses with Semba rhythm and ecological variety.',
      scholarNote: 'Over forty Niger-Congo Bantu languages—led by Umbundu, Kimbundu, Kikongo, and Chokwe—coexist with Angolan Portuguese; Luanda’s iconic Semba dance-song directly influenced Brazilian samba while Chokwe Sona storytelling earned UNESCO recognition.',
      flagStory: 'Red (courage and independence) over black (the African continent) frames a golden half-gear and machete crowned by a star symbolizing industry, agriculture, and solidarity.'
    },
    landmarks: [
      {
        name: 'Kalandula Waterfalls',
        lat: -9.07,
        lon: 16.00,
        kind: 'natural',
        state: 'Malanje',
        tagline: 'Horseshoe curtain of water 400 meters wide plunging 105 meters down emerald cliffs',
        detail: 'Carved by the Lucala River in Malanje Province, Kalandula ranks among Africa’s largest waterfalls by volume, casting perpetual rainbows across surrounding rainforest.'
      },
      {
        name: 'Mbanza Kongo Historic Capital',
        lat: -6.27,
        lon: 14.24,
        kind: 'heritage',
        state: 'Zaire',
        tagline: 'Hilltop UNESCO capital of the mighty medieval Kingdom of Kongo',
        detail: 'Built atop a green plateau in northern Angola, Mbanza Kongo preserves royal court foundations, the sacred Yala Nkuwu tree, and centuries of Central African diplomacy.'
      },
      {
        name: 'Tundavala Volcanic Fissure',
        lat: -14.82,
        lon: 13.38,
        kind: 'natural',
        state: 'Huíla',
        tagline: 'Vertiginous 1,000-meter escarpment plunging from the Serra da Leba down to the coastal plain',
        detail: 'Looking west from 2,200 meters above sea level across jagged rock monoliths, travelers can glimpse the distant Namib desert shimmering all the way toward the Atlantic.'
      },
      {
        name: 'Miradouro da Lua (Valley of the Moon)',
        lat: -9.25,
        lon: 13.10,
        kind: 'natural',
        state: 'Luanda',
        tagline: 'Sculpted red-and-ochre coastal clay spires overlooking turquoise Atlantic surf',
        detail: 'Millions of years of rain and sea wind carved dramatic lunar canyons right along the coast south of Luanda.'
      },
      {
        name: 'Kissama (Quiçama) National Park',
        lat: -9.57,
        lon: 13.62,
        kind: 'wildlife',
        state: 'Luanda',
        tagline: 'Baobab-studded coastal savanna revived by Operation Noah’s Ark wildlife conservation',
        detail: 'Bordered by the mighty Kwanza River and the Atlantic Ocean, Kissama welcomes herds of elephants, giraffes, eland, and sea turtles nesting along empty beaches.'
      }
    ]
  },

  CM: {
    endonym: 'Cameroun / Cameroon',
    romanizedEndonym: 'Cameroon',
    biome: 'tropical',
    biomeLabel: 'Volcanic Mount Cameroon, Rainforests & Sahel',
    languageFamily: 'Niger-Congo (Bantoid & Bantu)',
    officialLanguage: 'French & English (official)',
    indigenousLanguage: 'Ewondo, Duala, Bamileke (Ghomálá’/Fe’fe’), Fulfulde & Cameroonian Pidgin',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'mvet_cm',
        name: 'Mvet',
        family: 'Gourd-Resonated Stick-Zither (Chordophone)',
        shortDesc: 'Central Africa’s extraordinary epic harp-zither strung across three echoing calabashes.',
        scholarNote: 'Played by Beti, Bulu, and Fang master poet-philosophers (mbômô mvet), this raffia-palm stick-zither combines luminous chordal cascades with mythic all-night sung epics.',
        voiceType: 'kora'
      },
      {
        id: 'mendzan_cm',
        name: 'Mendzan (Beti Balafon)',
        family: 'Gourd-Resonated Xylophone Ensemble (Idiophone)',
        shortDesc: 'Fast-cascading four-player wooden xylophones driving Cameroon’s infectious 6/8 Bikutsi.',
        scholarNote: 'Layered from bass omvek to soprano ololong, mendzan balafon orchestras fueled the exhilarating interlocking rhythms of Yaoundé’s modern electric Bikutsi.',
        voiceType: 'marimba'
      },
      {
        id: 'makossa_guitar',
        name: 'Makossa Guitar & Nkul Slit Drum',
        family: 'Electric-Acoustic Guitar & Percussion (Chordophone)',
        shortDesc: 'Sparkling Duala fingerpicked grooves made famous worldwide by Manu Dibango’s Makossa.',
        scholarNote: 'Fusing coastal Duala kossa dance rhythms with Congolese guitar sparkle and jazz brass, Douala’s Makossa stands among Africa’s most celebrated modern genres.',
        voiceType: 'guitar'
      }
    ],
    greeting: {
      native: 'Mbolo! Bonjour!',
      phraseNative: 'Mbolo! Bonjour et bienvenue au Cameroun, l’Afrique en miniature!',
      romanized: 'Mbolo! Bonjour et bienvenue au Cameroun!',
      english: 'Hello and warm welcome to Cameroon, Africa in miniature!',
      langTag: 'fr-CM',
      languageName: 'Duala, Ewondo, French & English'
    },
    wonder: {
      animal: 'Goliath Frog (World’s Largest Frog) & Western Lowland Gorilla',
      dish: 'Ndolé Bitterleaf Peanut-Prawn Stew, Grilled Mbongo Tchobi & Sweet Plantains',
      landmark: 'Mount Cameroon Volcano & Dja Faunal Rainforest',
      unesco: 'Dja Faunal Reserve, Sangha Trinational Park & Diy-Gid-Biy Mandara Terraces',
      festival: 'Ngondo Water-Spirit Canoe Festival of the Sawa (Douala) & Nguon Festival (Foumban)',
      contribution: 'Original Bamum Shu-Mom script (King Njoya, 1896), funky Makossa & Bikutsi music, and “Africa in Miniature” biodiversity',
      explorerFact: 'Cameroon is nicknamed “Africa in Miniature” because it packs misty active volcanoes, equatorial jungles, golden beaches, AND Sahelian spires inside one country—plus the dinner-plate-sized Goliath frog!',
      navigatorSummary: 'Positioned at the ecological hinge of West and Central Africa, Cameroon encompasses 4,040-meter volcanic Mount Cameroon, vibrant Grassfields kingdoms, ancient Mandara dry-stone terraces, and 250+ living languages.',
      scholarNote: 'Southern Cameroon and eastern Nigeria form the ancestral Bantu homeland within Niger-Congo; from King Njoya’s indigenous Bamum script in Foumban to mvet philosophy and Manu Dibango’s Makossa, Cameroon is a cultural powerhouse.',
      flagStory: 'Vertical Pan-African stripes of forest green (southern jungles), crimson (unity and bravery), and golden yellow (northern sun and savannas) center a five-pointed golden Star of Unity.'
    },
    landmarks: [
      {
        name: 'Mount Cameroon (Fako Volcano)',
        lat: 4.22,
        lon: 9.17,
        kind: 'natural',
        state: 'Sud-Ouest',
        tagline: 'West and Central Africa’s highest peak (4,040 m) rising directly from Atlantic beaches',
        detail: 'Known locally as Mongo ma Ndemi (“Mountain of Greatness”), this active volcano hosts the famous Mount Cameroon Race of Hope from tropical rainforest up through alpine lava fields.'
      },
      {
        name: 'Dja Faunal Reserve',
        lat: 3.12,
        lon: 13.00,
        kind: 'wildlife',
        state: 'Est',
        tagline: 'Pristine Congo-basin jungle encircled naturally by the curving Dja River',
        detail: 'One of Africa’s best-protected equatorial rainforests, Dja shelters western lowland gorillas, forest elephants, chimpanzees, and indigenous Baka forest communities.'
      },
      {
        name: 'Rhumsiki Volcanic Spires (Mandara Mountains)',
        lat: 10.48,
        lon: 13.57,
        kind: 'natural',
        state: 'Extrême-Nord',
        tagline: 'Surreal skyline of towering basalt volcanic plugs rising above Kapsiki villages',
        detail: 'Weathered volcanic chimneys—most famously the soaring Kapsiki Peak—frame traditional thatched stone compounds, crab-divination shrines, and vivid indigo-weaving markets.'
      },
      {
        name: 'Foumban Royal Palace of the Bamoun',
        lat: 5.73,
        lon: 10.90,
        kind: 'heritage',
        state: 'Ouest',
        tagline: 'Turreted palace museum celebrating 600 years of Bamoun artistry and Shu-Mom script',
        detail: 'Crafted by visionary King Ibrahim Njoya, Foumban thrives as Cameroon’s premier center of bronze lost-wax casting, beadwork thrones, and indigenous calligraphy.'
      },
      {
        name: 'Chutes de la Lobé (Falls into the Ocean)',
        lat: 2.88,
        lon: 9.90,
        kind: 'natural',
        state: 'Sud',
        tagline: 'Rare dramatic waterfall cascading directly off black volcanic rocks into the Atlantic sea',
        detail: 'Just south of Kribi’s golden palm beaches, Batanga dugout canoes paddle right to the misty foot of tiered freshwater falls plunging straight into ocean waves.'
      }
    ]
  },

  CF: {
    endonym: 'Ködörösêse tî Bêafrîka',
    romanizedEndonym: 'Bêafrîka',
    biome: 'tropical',
    biomeLabel: 'Dzanga-Sangha Rainforest Clearings & Savanna Rivers',
    languageFamily: 'Niger-Congo (Ubangian)',
    officialLanguage: 'Sango & French (official)',
    indigenousLanguage: 'Sango, Gbaya, Banda, Ngbaka & Aka',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'sanza_cf',
        name: 'Sanza (Central African Thumb Piano)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'A delicate bamboo- or iron-tined thumb piano sparkling along Oubangui River evenings.',
        scholarNote: 'Known as sanza or likembe across Central African Republic, its interlocking pentatonic cycles accompany Sango storytelling and urban Bangui guitar ballads.',
        voiceType: 'mbira'
      },
      {
        id: 'kundi_harp_cf',
        name: 'Kundi (Ubangian Arched Harp)',
        family: 'Five-Stringed Arched Harp (Chordophone)',
        shortDesc: 'A sculpted hardwood bow-harp crowned with carved ancestral heads.',
        scholarNote: 'Played by Zande, Banda, and Ngbaka bards, the skin-bellied kundi delivers crisp pentatonic ostinatos supporting witty proverbs and lyrical chronicles.',
        voiceType: 'harp'
      },
      {
        id: 'aka_hindewhu',
        name: 'Aka Hindewhu Bamboo Pipe',
        family: 'Single-Pitch Papaya/Bamboo Whistle (Aerophone)',
        shortDesc: 'A forest whistle alternated seamlessly with yodeled voices in UNESCO Aka polyphony.',
        scholarNote: 'Inscribed by UNESCO as a Masterpiece of Intangible Heritage, Aka forest musicians weave four-part contrapuntal vocal-and-pipe harmonies that inspired jazz legends like Herbie Hancock.',
        voiceType: 'flute'
      }
    ],
    greeting: {
      native: 'Bara ala! Singila!',
      phraseNative: 'Bara ala! Nzoni gango na Bêafrîka, kôdôrô tî sîrîrî!',
      romanized: 'Bara ala! Nzoni gango na Bêafrîka!',
      english: 'Hello to all! Warm welcome to the Central African Republic, heart of Africa!',
      langTag: 'fr-CF',
      languageName: 'Sango & French'
    },
    wonder: {
      animal: 'Forest Elephant (Dzanga Bai) & Western Lowland Gorilla',
      dish: 'Kanda Spiced Pumpkin-Seed Balls, Cassava Gozo & Grilled Capitaine Fish',
      landmark: 'Dzanga-Sangha Forest Clearing & Boali Waterfalls',
      unesco: 'Sangha Trinational Rainforest, Manovo-Gounda St. Floris & UNESCO Aka Polyphony',
      festival: 'Oubangui River Pirogue Races & Dzanga-Sangha Aka Forest Song Gatherings',
      contribution: 'UNESCO-inscribed Aka contrapuntal vocal polyphony, ancient megaliths of Bouar, and Dzanga Bai elephant sanctuary',
      explorerFact: 'In Dzanga-Sangha’s mineral-rich forest clearing, more than 100 rare forest elephants gather together in plain sight—while Aka forest singers weave dazzling four-part vocal harmonies!',
      navigatorSummary: 'Cradled at the geographic heart of the continent between dense Congo-Basin jungles in the southwest and vast northern savannas, the Central African Republic shelters legendary wildlife clearings and vibrant Sango river life.',
      scholarNote: 'Sango—a Niger-Congo Ubangian language—unifies nearly the entire nation across Gbaya, Banda, and Aka communities; Aka vocal-and-hindewhu polyphony represents one of humanity’s oldest and most sophisticated contrapuntal singing systems.',
      flagStory: 'Four horizontal bars of blue, white, green, and yellow—uniting African and global friendship—are linked vertically by a bold crimson stripe symbolizing shared humanity under a golden star of independence.'
    },
    landmarks: [
      {
        name: 'Dzanga Bai (Village of Elephants)',
        lat: 2.96,
        lon: 16.36,
        kind: 'wildlife',
        state: 'Sangha-Mbaéré',
        tagline: 'Natural mineral-rich rainforest clearing attracting 50 to 150 forest elephants daily',
        detail: 'From an elevated timber observation deck overlooking sandy salt springs, researchers and visitors observe forest elephants, bongo antelopes, and giant forest hogs in untouched jungle.'
      },
      {
        name: 'Boali Waterfalls',
        lat: 4.88,
        lon: 18.04,
        kind: 'natural',
        state: 'Ombella-M\'Poko',
        tagline: 'Broad 250-meter waterfall curtain plunging 50 meters down the Mbali River',
        detail: 'Just northwest of Bangui, sparkling sheets of river water roar over stepped dark cliffs surrounded by lush gallery rainforest.'
      },
      {
        name: 'Megaliths of Bouar (Tazunu)',
        lat: 5.93,
        lon: 15.60,
        kind: 'heritage',
        state: 'Nana-Mambéré',
        tagline: 'Over 70 clusters of prehistoric standing granite monoliths up to 3 meters tall',
        detail: 'Raised by ancient highland builders at least 2,500 years ago along the watershed between the Congo and Lake Chad basins, these mysterious stone circles align with the rising sun.'
      },
      {
        name: 'Manovo-Gounda St. Floris National Park',
        lat: 8.60,
        lon: 21.30,
        kind: 'wildlife',
        state: 'Bamingui-Bangoran',
        tagline: 'Vast northern Sudano-Sahelian savanna wetlands and sandstone escarpments',
        detail: 'Covering over 17,000 square kilometers of grassy floodplains and gallery forests, this UNESCO sanctuary bridges Central and Sahelian African ecosystems.'
      },
      {
        name: 'Bangui Oubangui Riverfront',
        lat: 4.36,
        lon: 18.58,
        kind: 'city',
        state: 'Bangui',
        tagline: 'Tree-lined river capital tucked beneath forested hills along the wide Oubangui bend',
        detail: 'Colorful wooden pirogues ferry cassava and tropical fruit across the river beside the brick Notre-Dame Cathedral and the Barthelemy Boganda Museum of Central African art.'
      }
    ]
  },

  TD: {
    endonym: 'Tchad / تشاد',
    romanizedEndonym: 'Tchad',
    biome: 'desert',
    biomeLabel: 'Ennedi Sandstone Arches, Ounianga Lakes & Zakouma Plains',
    languageFamily: 'Afro-Asiatic (Semitic & Chadic)',
    officialLanguage: 'Arabic & French (official)',
    indigenousLanguage: 'Chadian Arabic, Sara (Nilo-Saharan), Kanembu, Maba & Dazaga',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'kinde_balafon_td',
        name: 'Kindé & Sara Balafon',
        family: 'Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'Ringing southern Chadian hardwood xylophones animating harvest circles along the Chari River.',
        scholarNote: 'Paired with carved wooden kodjo drums and calabash rattles across Moundou and Sarh, Sara balafon ensembles weave brisk interlocking pentatonic dances.',
        voiceType: 'marimba'
      },
      {
        id: 'algaita_kakaki_td',
        name: 'Kakaki & Algaita',
        family: 'Royal Ceremonial Trumpet & Reed (Aerophone)',
        shortDesc: 'Soaring Sahelian court trumpets and double-reed shawms saluting ancient Chadian sultanates.',
        scholarNote: 'Echoing through Kanem-Bornu, Baguirmi, and Ouaddaï ceremonial courts for centuries, three-meter hammered metal kakaki horns and expressive algaita oboes herald festive cavalcades.',
        voiceType: 'flute'
      },
      {
        id: 'kodjo_drum_td',
        name: 'Kidja & Kodjo Drums',
        family: 'Carved Hand & Stick Drums (Membranophone)',
        shortDesc: 'Deep Sahelian and southern Chadian drums uniting Saharan nomads and river farmers.',
        scholarNote: 'From Ennedi oasis clapping circles to N’Djamena’s celebratory evenings, Chadian percussion links Arab-Sahelian rhythmic phrasing with Central African polyrhythm.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Lalé! السلام عليكم!',
      phraseNative: 'Lalé! Marhaba bikum fi Tchad, qalb Ifriqiya!',
      romanized: 'Lalé! Marḥaban bikum fī Tchad!',
      english: 'Joyful welcome to Chad, beating heart of Africa!',
      langTag: 'ar-TD',
      languageName: 'Chadian Arabic, Sara & French'
    },
    wonder: {
      animal: 'Scimitar-horned Oryx (Reintroduced) & Zakouma Savanna Elephant',
      dish: 'Daraba Okra-Peanut Stew, Boule Millet & Ruby Hibiscus Karkadeh',
      landmark: 'Ennedi Sandstone Arches & Mirror Oasis Lakes of Ounianga',
      unesco: 'Lakes of Ounianga (18 Desert Lakes) & Ennedi Massif Natural and Cultural Landscape',
      festival: 'Gerewol Nomadic Beauty & Song Festival (Dourbali) & Fête des Arts de N’Djamena',
      contribution: 'Seven-million-year-old Sahelanthropus tchadensis (Toumaï) human-origin discovery, ancient Kanem-Bornu Empire scholarship, and scimitar-horned oryx revival',
      explorerFact: 'Deep in Chad’s hyper-arid Sahara shimmer the 18 blue-and-green Lakes of Ounianga—fed by a giant hidden underground prehistoric aquifer right amid golden sand dunes!',
      navigatorSummary: 'Spanning from the soaring 3,415-meter volcanic Tibesti peaks and wind-carved Ennedi cathedrals of the northern Sahara down to the bird-filled wetlands of Zakouma and Lake Chad, Chad is a land of jaw-dropping geological wonders.',
      scholarNote: 'Chad bridges Afro-Asiatic (Chadian Arabic, Chadic) and Nilo-Saharan (Sara, Kanembu, Dazaga, Maba) language realms across over 120 tongues, while its paleontological sands yielded Toumaï—one of the earliest known hominid ancestors.',
      flagStory: 'Vertical stripes of deep blue (sky, hope, and southern waters), bright yellow (Saharan sun and desert), and crimson (unity, progress, and courage).'
    },
    landmarks: [
      {
        name: 'Lakes of Ounianga',
        lat: 19.05,
        lon: 20.50,
        kind: 'natural',
        state: 'Ennedi',
        tagline: 'Eighteen turquoise, emerald, and cobalt oasis lakes glittering in the hyper-arid Sahara',
        detail: 'Sustained by fossil groundwater from the Nubian Sandstone Aquifer, reed-fringed freshwater Lake Katam and striped saltwater Lake Yoan form a surreal UNESCO desert miracle.'
      },
      {
        name: 'Ennedi Massif & Aloba Arch',
        lat: 17.16,
        lon: 21.82,
        kind: 'natural',
        state: 'Ennedi',
        tagline: 'Towering 120-meter sandstone natural arch, secret Guelta d’Archei canyon, and ancient rock art',
        detail: 'In the cool sandstone gorge of Guelta d’Archei, hundreds of Saharan camels drink alongside rare relict desert crocodiles beneath millennia-old painted cliff shelters.'
      },
      {
        name: 'Zakouma National Park',
        lat: 10.85,
        lon: 19.65,
        kind: 'wildlife',
        state: 'Salamat',
        tagline: 'Africa’s triumphant conservation comeback sheltering mega-herds of elephants and 1 million birds',
        detail: 'Flocks of rose-breasted queleas and crowned cranes darken the sky above thriving buffalo, giraffe, lion, and elephant herds protected by dedicated Chadian rangers.'
      },
      {
        name: 'Emi Koussi Volcano (Tibesti Mountains)',
        lat: 19.79,
        lon: 18.55,
        kind: 'natural',
        state: 'Tibesti',
        tagline: 'The Sahara’s highest summit (3,415 m) crowning a vast 15-kilometer volcanic caldera',
        detail: 'Black lava fields, steaming sulfur vents, and emerald canyon oases surround the towering shield volcano revered by the resilient Toubou mountain people.'
      },
      {
        name: 'Lake Chad Basin & Hadjer Lamis Rocks',
        lat: 13.05,
        lon: 14.55,
        kind: 'natural',
        state: 'Hadjer-Lamis',
        tagline: 'Floating papyrus-reed islands and dramatic elephant-shaped granite monoliths',
        detail: 'Where the Chari and Logone rivers nourish seasonal marshes and fishing villages, ancient Sao terracotta civilizations flourished for over a millennium.'
      }
    ]
  },

  CD: {
    endonym: 'RD Congo',
    romanizedEndonym: 'RD Congo',
    biome: 'tropical',
    biomeLabel: 'Congo Rainforest Basin, Virunga Volcanoes & Great Lakes',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Lingala, Kikongo, Kiswahili, Tshiluba & 200+ Bantu languages',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'congolese_rumba_guitar',
        name: 'Congolese Rumba Guitar (Sebene)',
        family: 'Interlocking Electric & Acoustic Guitars (Chordophone)',
        shortDesc: 'Sparkling cascading guitar dialogues that shaped modern dance music across all of Africa.',
        scholarNote: 'Inscribed by UNESCO in 2021, Congolese Rumba transforms traditional likembe thumb-piano patterns into interlocking mi-solo, rhythm, and sparkling sebene guitar harmonies.',
        voiceType: 'guitar'
      },
      {
        id: 'likembe_cd',
        name: 'Likembe (Congolese Sanza)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'A crisp iron-tined thumb piano carried along Congo River steamers for hypnotic finger-patterns.',
        scholarNote: 'Originating along the central Congo basin and famously electrified by Kinshasa’s Konono N°1, the likembe’s cyclical ostinatos directly inspired Congolese guitar fingerpicking.',
        voiceType: 'mbira'
      },
      {
        id: 'lokole_cd',
        name: 'Lokole Slit-Log Drum & Ngoma',
        family: 'Carved Hardwood Slit Drum (Idiophone / Membranophone)',
        shortDesc: 'A hollowed two-tone forest log drum once used to send tonal messages for miles along rivers.',
        scholarNote: 'Its high and low wooden lips mirror the lexical tones of Lingala and Lomongo, driving ecstatic village dances and energizing modern Kinshasa soukous.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Mbote mingi! Boyei malamu na Congo!',
      phraseNative: 'Mbote mingi! Boyei malamu na Congo, mboka ya Rumba na zamba monene!',
      romanized: 'Mbote mingi! Boyei malamu na Congo, mboka ya Rumba na zamba monene!',
      english: 'Warmest greetings! Welcome to DR Congo, home of Rumba and the great rainforest!',
      langTag: 'fr-CD',
      languageName: 'Lingala, Kiswahili, Tshiluba, Kikongo & French'
    },
    wonder: {
      animal: 'Okapi (Forest Giraffe), Bonobo & Mountain Gorilla',
      dish: 'Poulet à la Moambe Palm-Nut Stew, Pondu Cassava Leaves & Grilled Liboke Fish',
      landmark: 'Virunga Volcanoes & Mighty Congo River Basin',
      unesco: 'Virunga National Park, Okapi Wildlife Reserve, Salonga Park, Kahuzi-Biega & UNESCO Congolese Rumba',
      festival: 'Amani Festival (Goma Peace & Music Festival) & Kinshasa Rumba Nights',
      contribution: 'UNESCO Congolese Rumba & Soukous music, 20,000-year-old Ishango mathematical tally bone, and Earth’s second-largest tropical rainforest',
      explorerFact: 'DR Congo is the ONLY natural home of both the gentle bonobo and the zebra-striped forest okapi—and archaeologists at Lake Edward discovered the 20,000-year-old Ishango Bone carved with prime numbers!',
      navigatorSummary: 'Encompassing the vast emerald Congo Rainforest—Earth’s second-largest green lung—alongside smoking Virunga volcanoes and Kinshasa’s electrifying arts capital, DR Congo beats with unmatched ecological and musical vitality.',
      scholarNote: 'Four great Bantu national languages—Lingala, Kikongo, Kiswahili, and Tshiluba—unite more than 200 Niger-Congo tongues across DR Congo, while UNESCO-honored Congolese Rumba stands as modern Africa’s most influential popular music.',
      flagStory: 'Sky blue celebrates peace, crossed diagonally by a golden-bordered crimson stripe honoring sacrifice and natural riches beside a radiant five-pointed yellow star of hope.'
    },
    landmarks: [
      {
        name: 'Virunga National Park & Mount Nyiragongo',
        lat: -1.52,
        lon: 29.25,
        kind: 'natural',
        state: 'North Kivu',
        tagline: 'Africa’s oldest national park (1925), uniting glowing lava craters and mountain gorillas',
        detail: 'Spanning snow-capped Rwenzori glaciers, lush bamboo volcano slopes, and the dramatic summit crater of Nyiragongo, Virunga safeguards more mammal and bird species than any other African park.'
      },
      {
        name: 'Okapi Wildlife Reserve (Ituri Forest)',
        lat: 1.40,
        lon: 28.58,
        kind: 'wildlife',
        state: 'Ituri',
        tagline: 'Cathedral-tall equatorial rainforest sheltering the elusive forest giraffe (okapi)',
        detail: 'Covering one-fifth of the dense Ituri Rainforest, this UNESCO sanctuary protects over 5,000 shy okapis alongside traditional Mbuti and Efe forest stewards.'
      },
      {
        name: 'Salonga National Park',
        lat: -2.00,
        lon: 21.00,
        kind: 'wildlife',
        state: 'Tshuapa',
        tagline: 'Africa’s largest tropical rainforest reserve and undisturbed stronghold of wild bonobos',
        detail: 'Accessible primarily by winding blackwater rivers, Salonga’s 36,000 square kilometers of primeval forest harbor peaceful bonobo communities, Congo peafowl, and forest elephants.'
      },
      {
        name: 'Boyoma Falls & Wagenia Fisheries (Kisangani)',
        lat: 0.49,
        lon: 25.21,
        kind: 'culture',
        state: 'Tshopo',
        tagline: 'Seven thundering Congo River cataracts bridged by ingenious hand-lashed timber fish traps',
        detail: 'For generations, daring Wagenia fishers have rigged towering wooden tripods directly into foaming rapids to haul woven conical basket traps brimming with river fish.'
      },
      {
        name: 'Lola ya Bonobo Sanctuary (Kinshasa Hills)',
        lat: -4.49,
        lon: 15.27,
        kind: 'wildlife',
        state: 'Kinshasa',
        tagline: 'World’s only sanctuary dedicated to rescuing and rehabilitating orphaned wild bonobos',
        detail: 'Set amid wooded lakes in the Lukaya Valley just south of bustling Kinshasa, this pioneering refuge educates tens of thousands of Congolese students each year.'
      },
      {
        name: 'Kahuzi-Biega National Park',
        lat: -2.25,
        lon: 28.75,
        kind: 'wildlife',
        state: 'South Kivu',
        tagline: 'Twin extinct volcanoes guarding Earth’s last great sanctuary of Grauer’s eastern lowland gorillas',
        detail: 'Misty montane bamboo groves along the western flank of Lake Kivu shelter the largest of all gorilla subspecies beneath towering 3,308-meter Mount Kahuzi.'
      }
    ]
  },

  CG: {
    endonym: 'République du Congo',
    romanizedEndonym: 'Congo',
    biome: 'tropical',
    biomeLabel: 'Odzala Equatorial Rainforest & Congo River Rapids',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Kituba (Munukutuba), Lingala, Teke, Mbochi & Mbaka',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'likembe_cg',
        name: 'Likembe (Sanza)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'A bright wooden thumb piano chiming across Odzala forest clearings and Brazzaville courtyards.',
        scholarNote: 'Played across Teke, Kongo, and Mbochi traditions, the likembe’s interlocking thumb melodies anchor both rural storytelling and modern urban Congolese jazz.',
        voiceType: 'mbira'
      },
      {
        id: 'soukous_guitar_cg',
        name: 'Brazzaville Rumba & Soukous Guitar',
        family: 'Six-Stringed Guitar (Chordophone)',
        shortDesc: 'Silky, dancing dual-guitar melodies forged in Poto-Poto’s iconic Brazzaville music bars.',
        scholarNote: 'Home to legendary orchestra Les Bantous de la Capitale, Brazzaville co-authored UNESCO-inscribed Congolese Rumba right across the river from Kinshasa.',
        voiceType: 'guitar'
      },
      {
        id: 'ngoma_cg',
        name: 'Teke & Kongo Ngoma Drums',
        family: 'Carved Hand Drums (Membranophone)',
        shortDesc: 'Deep, resonant hardwood drums pulsing through ceremonial dances and river festivals.',
        scholarNote: 'Paired with woven wicker rattles and iron double-bells, carved ngoma drums sustain infectious polyrhythms from Loango’s coast to northern Sangha forests.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Mbote! Boyei malamu na Congo-Brazzaville!',
      phraseNative: 'Mbote! Boyei malamu na Congo-Brazzaville, mboka ya Sape na Rumba!',
      romanized: 'Mbote! Boyei malamu na Congo-Brazzaville, mboka ya Sape na Rumba!',
      english: 'Hello! Welcome to Republic of the Congo, home of La Sape and Rumba!',
      langTag: 'fr-CG',
      languageName: 'Kituba, Lingala & French'
    },
    wonder: {
      animal: 'Western Lowland Gorilla (Odzala) & Forest Buffalo',
      dish: 'Poulet Moambé, Saka-Saka Stewed Cassava Leaves & Maboké Banana-Leaf Fish',
      landmark: 'Odzala-Kokoua Rainforest & Brazzaville Congo River Rapids',
      unesco: 'Odzala-Kokoua Forest Massif, Sangha Trinational Park & UNESCO Congolese Rumba',
      festival: 'FESPAM (Pan-African Music Festival of Brazzaville) & La Sape Style Parades',
      contribution: 'Poto-Poto School of modern African painting, joyful La Sape sartorial artistry, and co-birthplace of UNESCO Congolese Rumba',
      explorerFact: 'Brazzaville and Kinshasa—the capitals of the two Congos—sit directly across the wide Congo River from each other, making them the two closest capital cities on Earth!',
      navigatorSummary: 'Blanketed in over 65% untouched tropical rainforest and peatland carbon sinks alongside the elegant riverside boulevards of Brazzaville, the Republic of the Congo blends soaring forest ecology with fearless fashion and Rumba joy.',
      scholarNote: 'Kituba and Lingala—both Niger-Congo Bantu languages—connect Republic of the Congo’s 60+ communities; Brazzaville hosts the renowned FESPAM Pan-African Music Festival and the modernist Poto-Poto painting movement founded in 1951.',
      flagStory: 'Vibrant diagonal Pan-African bands pair emerald green (vast equatorial forests), golden yellow (warmth and natural wealth), and crimson (courage and friendship).'
    },
    landmarks: [
      {
        name: 'Odzala-Kokoua National Park',
        lat: 0.80,
        lon: 14.85,
        kind: 'wildlife',
        state: 'Cuvette-Ouest',
        tagline: 'Emerald UNESCO forest sanctuary where western lowland gorillas and elephants meet in grassy bais',
        detail: 'Wading barefoot through shallow forest streams alongside expert local trackers reveals forest buffalo, giant forest hogs, and over 100 mammal species in untouched wilderness.'
      },
      {
        name: 'Nouabalé-Ndoki Primeval Forest',
        lat: 2.25,
        lon: 16.55,
        kind: 'wildlife',
        state: 'Sangha',
        tagline: '“The Last Place on Earth”—unlogged equatorial jungle home to curious wild chimpanzees',
        detail: 'So pristine that its Goualougo Triangle chimpanzees had never seen humans until the 1990s, this northern UNESCO reserve showcases Earth’s wildest Congo Basin ecology.'
      },
      {
        name: 'Basilique Sainte-Anne & Brazzaville Rapids',
        lat: -4.27,
        lon: 15.28,
        kind: 'city',
        state: 'Brazzaville',
        tagline: 'Malachite-green tiled basilica overlooking roaring whitewater cataracts of the Congo River',
        detail: 'Designed in 1943 with sweeping arched concrete vaults inspired by African spears and palms, the basilica anchors lively Poto-Poto right beside the majestic river rapids.'
      },
      {
        name: 'Gorges of Diosso',
        lat: -4.64,
        lon: 11.83,
        kind: 'natural',
        state: 'Kouilou',
        tagline: 'Sculpted amphitheater of vivid rust-red laterite cliffs plunging toward the Atlantic Ocean',
        detail: 'Rain erosion carved towering ochre-and-crimson cathedrals surrounded by lush green jungle just north of Pointe-Noire and the historic Loango Kingdom coast.'
      },
      {
        name: 'Conkouati-Douli National Park',
        lat: -3.95,
        lon: 11.40,
        kind: 'natural',
        state: 'Kouilou',
        tagline: 'Coastal mosaic of turquoise lagoons, mangrove islands, savanna, and nesting sea turtles',
        detail: 'Unique among Congo’s reserves for spanning marine humpback whale waters and inland chimpanzee rainforests, Conkouati-Douli is a coastal biodiversity jewel.'
      }
    ]
  },

  GQ: {
    endonym: 'Guinea Ecuatorial',
    romanizedEndonym: 'Guinea Ecuatorial',
    biome: 'tropical',
    biomeLabel: 'Volcanic Bioko Cloud Forests & Rio Muni Jungle',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Spanish, French & Portuguese (official)',
    indigenousLanguage: 'Fang, Bubi, Ndowé (Combe), Bisio & Fa d’Ambô',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'mvet_gq',
        name: 'Mvet (Fang Harp-Zither)',
        family: 'Gourd-Resonated Stick-Zither (Chordophone)',
        shortDesc: 'A dramatic raffia-stick chordophone resonating through three calabashes during Fang epics.',
        scholarNote: 'At the core of Rio Muni’s oral literature, master mvet performers sing multi-hour cosmological tales of the immortal Engong warriors while plucking agile dual-hand polyrhythms.',
        voiceType: 'kora'
      },
      {
        id: 'mendzan_gq',
        name: 'Mendzan Balafon',
        family: 'Wooden Xylophone Ensemble (Idiophone)',
        shortDesc: 'Lively gourd-backed wooden xylophones accompanying celebratory balélé coastal and forest dances.',
        scholarNote: 'Combined with bamboo rasps and Fang choral refrains, the mendzan brings vibrant tropical energy to weddings and harvest feasts across Bata and Mongomo.',
        voiceType: 'marimba'
      },
      {
        id: 'nku_slit_drum',
        name: 'Nku Slit Drum & Tam-Tam',
        family: 'Carved Hardwood Slit Drum (Membranophone / Idiophone)',
        shortDesc: 'A booming hollowed-log message drum paired with Bubi ceremonial island percussion.',
        scholarNote: 'Alongside Bioko Island’s resonant Bubi wooden bells and rattles (kacha), the carved nku anchors rhythmic storytelling from rainforest clearings to Malabo plazas.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Mbolo! ¡Bienvenidos a Guinea Ecuatorial!',
      phraseNative: 'Mbolo! ¡Bienvenidos a Guinea Ecuatorial, entre Bioko y Río Muni!',
      romanized: 'Mbolo! ¡Bienvenidos a Guinea Ecuatorial, entre Bioko y Río Muni!',
      english: 'Hello (Fang)! Welcome to Equatorial Guinea, between Bioko and Río Muni!',
      langTag: 'es-GQ',
      languageName: 'Fang, Bubi & Spanish'
    },
    wonder: {
      animal: 'Drill Monkey (Bioko), Goliath Frog & Nesting Leatherback Sea Turtle',
      dish: 'Succotash Peanut-Braised Fish, Pepesup Pepper Soup & Grilled Plantain',
      landmark: 'Pico Basilé Volcanic Peak on Bioko Island & Monte Alén Forest',
      unesco: 'Bioko Island Cloud Forest & Equatorial Marine Turtle Sanctuaries',
      festival: 'Balélé Traditional Coastal Dance Festival & Fiesta de Santa Isabel (Malabo)',
      contribution: 'Only sovereign Spanish-speaking nation in Africa, Bubi & Fang Afro-Hispanic literature (Donato Ndongo), and vital marine turtle conservation',
      explorerFact: 'Equatorial Guinea is the ONLY country in Africa where Spanish is an official national language—and its volcanic Bioko Island hosts four species of nesting sea turtles on black-sand beaches!',
      navigatorSummary: 'Split between lush volcanic Bioko Island (home to capital Malabo) and emerald mainland Rio Muni rainforests, Equatorial Guinea bridges Central African Bantu traditions with Afro-Hispanic culture.',
      scholarNote: 'Majority Niger-Congo Bantu languages—Fang across Rio Muni and indigenous Bubi on Bioko—give Equatorial Guinea its core identity alongside Spanish, yielding unique Afro-Hispanic poetry and living mvet and balélé dance traditions.',
      flagStory: 'Green (equatorial forests), white (peace), and red (independence) horizontal bands meet a bright sky-blue hoist triangle (the Atlantic Sea) framing the silk-cotton Ceiba “God Tree” emblem.'
    },
    landmarks: [
      {
        name: 'Pico Basilé National Park',
        lat: 3.59,
        lon: 8.76,
        kind: 'natural',
        state: 'Bioko Norte',
        tagline: 'Cloud-ringed 3,011-meter volcanic peak towering directly over Bioko Island',
        detail: 'Winding rainforest roads climb through giant tree ferns and moss-draped cloud woodlands to panoramic summit vistas spanning the Gulf of Guinea toward Mount Cameroon.'
      },
      {
        name: 'Monte Alén National Park',
        lat: 1.65,
        lon: 10.30,
        kind: 'wildlife',
        state: 'Centro Sur',
        tagline: 'Pristine mainland Congo-Basin rainforest sheltering gorillas, elephants, and crystal cascades',
        detail: 'Over 2,000 square kilometers of undisturbed emerald hills protect forest elephants, chimpanzees, giant pangolins, and the striking Lago Atoc crater lake.'
      },
      {
        name: 'Ureca Beaches & Iladyi Waterfalls',
        lat: 3.26,
        lon: 8.58,
        kind: 'wildlife',
        state: 'Bioko Sur',
        tagline: 'Wild black-sand southern Bioko shoreline where giant leatherback turtles nest by moonlight',
        detail: 'Backed by one of the rainiest tropical valleys on Earth, Ureca pairs community-guided sea-turtle conservation with thunderous jungle waterfalls.'
      },
      {
        name: 'Malabo Historic Quarter & Santa Isabel Cathedral',
        lat: 3.75,
        lon: 8.78,
        kind: 'city',
        state: 'Bioko Norte',
        tagline: 'Afro-Hispanic harbor capital built along the rim of a sunken ocean volcanic caldera',
        detail: 'Neo-Gothic towers, wrought-iron tropical balconies, and lively cacao-scented plazas overlook tranquil Malabo Bay and the distant peaks of Bioko.'
      },
      {
        name: 'Bata Atlantic Promenade & Mbini Estuary',
        lat: 1.86,
        lon: 9.77,
        kind: 'city',
        state: 'Litoral',
        tagline: 'Breezy palm-lined mainland seafront gateway to Rio Muni’s cultural markets',
        detail: 'Golden beaches, vibrant Fang woodcarving workshops, and scenic sunset views along the sweeping coastal paseo make Bata the lively heart of mainland Rio Muni.'
      }
    ]
  },

  GA: {
    endonym: 'Gabon',
    romanizedEndonym: 'Gabon',
    biome: 'tropical',
    biomeLabel: 'Equatorial Rainforest Coast & Ivindo Waterfalls',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'French (official)',
    indigenousLanguage: 'Fang, Myene, Nzebi, Punu & Teke',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'central_african_folk',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'ngombi_harp',
        name: 'Ngombi (Bwiti Arched Harp)',
        family: 'Eight-Stringed Sacred Harp (Chordophone)',
        shortDesc: 'Gabon’s iconic sculpted arched harp whose shimmering strings guide forest ceremonies.',
        scholarNote: 'Carved from resonant tropical timber with an anthropomorphic neck and skin soundboard, the eight-string ngombi weaves hypnotic repetitive cycles central to Mitsogo and Fang Bwiti heritage.',
        voiceType: 'harp'
      },
      {
        id: 'mvet_ga',
        name: 'Mvet (Gabonese Stick-Zither)',
        family: 'Gourd-Resonated Stick-Zither (Chordophone)',
        shortDesc: 'A poetic three-calabash harp-zither carrying dramatic northern Fang heroic tales.',
        scholarNote: 'Celebrated across Woleu-Ntem and Ogooué-Ivindo, mvet masters combine theatrical storytelling, philosophy, and nimble four-string melodic counterpoint.',
        voiceType: 'kora'
      },
      {
        id: 'obaka_balafon',
        name: 'Obaka Bamboo Percussion & Balafon',
        family: 'Resonant Wooden Bars & Slit-Clappers (Idiophone)',
        shortDesc: 'Crisp rainforest balafons and rapid bamboo-stick beats igniting Punu stilt-mask dances.',
        scholarNote: 'Driving the white-masked Okuyi stilt dances of southern Gabon and vibrant Libreville urban bands, woody percussion reflects the living pulse of the equatorial forest.',
        voiceType: 'marimba'
      }
    ],
    greeting: {
      native: 'Mbolo! Bonjour!',
      phraseNative: 'Mbolo! Bienvenue au Gabon, sanctuaire de la forêt équatoriale!',
      romanized: 'Mbolo! Bienvenue au Gabon!',
      english: 'Hello and warm welcome to Gabon, sanctuary of the equatorial rainforest!',
      langTag: 'fr-GA',
      languageName: 'Fang, Myene, Punu & French'
    },
    wonder: {
      animal: 'Surfing Hippopotamus (Loango) & Western Lowland Gorilla',
      dish: 'Poulet Nyembwe in Rich Palm-Nut Sauce & Baked Odika Wild-Mango Paste',
      landmark: 'Loango National Park Wild Beaches & Kongou Waterfalls',
      unesco: 'Ecosystem and Relict Cultural Landscape of Lopé-Okanda & Ivindo National Park',
      festival: 'Gabon 9 Provinces Cultural Festival & Punu Okuyi Stilt-Mask Celebrations',
      contribution: 'Africa’s pioneering network of 13 national parks (protecting 88%-forested carbon-negative land), iconic white Punu masks, and sacred ngombi harp artistry',
      explorerFact: 'Nearly 88% of Gabon is blanketed in lush equatorial rainforest—and on Loango’s wild Atlantic beaches, forest elephants, gorillas, and even hippos stroll right out into the ocean surf!',
      navigatorSummary: 'Straddling the equator along a pristine Atlantic coastline, Gabon protects more than 10% of its land in thirteen extraordinary national parks—a living Eden of surfing hippos, roaring jungle waterfalls, and deep carbon-absorbing forests.',
      scholarNote: 'Gabon’s forty-plus Niger-Congo Bantu languages (Fang, Myene, Nzebi, Punu, Mitsogo) sustain iconic sculptural traditions—whose stylized Fang reliquary figures and white Punu masks deeply inspired 20th-century modern art—alongside sacred ngombi harp music.',
      flagStory: 'Horizontal stripes of emerald green (dense equatorial rainforests), radiant gold (the equator and sunshine), and ocean blue (the Atlantic seaboard and great Ogooué River).'
    },
    landmarks: [
      {
        name: 'Loango National Park (“Africa’s Last Eden”)',
        lat: -2.15,
        lon: 9.58,
        kind: 'wildlife',
        state: 'Ogooué-Maritime',
        tagline: 'Untouched Atlantic beaches where forest elephants, buffalo, and hippos wade into ocean waves',
        detail: 'Covering lagoons, coastal savannas, and primeval forest, Loango also hosts offshore humpback whales and nesting leatherback sea turtles.'
      },
      {
        name: 'Lopé-Okanda Cultural Landscape',
        lat: -0.42,
        lon: 11.58,
        kind: 'heritage',
        state: 'Ogooué-Ivindo',
        tagline: 'Rare ancient savanna-rainforest mosaic dotted with 1,600+ Iron Age rock engravings',
        detail: 'Along the mighty Ogooué River valley, giant troops of 800+ colorful mandrills forage beside archaeological sites tracing 400,000 years of human presence.'
      },
      {
        name: 'Kongou Falls of Ivindo National Park',
        lat: 0.29,
        lon: 12.59,
        kind: 'natural',
        state: 'Ogooué-Ivindo',
        tagline: 'Three-kilometer-wide curtain of thundering blackwater jungle cascades',
        detail: 'Inside UNESCO-listed Ivindo National Park, Kongou Falls ranks among the most spectacular and unspoiled rainforest waterfalls on Planet Earth.'
      },
      {
        name: 'Pongara National Park',
        lat: 0.31,
        lon: 9.40,
        kind: 'wildlife',
        state: 'Estuaire',
        tagline: 'Mangrove-and-beach peninsula directly across the Gabon Estuary from Libreville',
        detail: 'One of the world’s most vital nesting sanctuaries for giant leatherback sea turtles, Pongara lets visitors step from capital boardwalks into tranquil wilderness in 30 minutes.'
      },
      {
        name: 'Minkébé Primeval Forest Sanctuary',
        lat: 1.65,
        lon: 12.75,
        kind: 'natural',
        state: 'Wouleu-Ntem',
        tagline: 'Granite inselberg domes peeking above 7,500 km² of unbroken northern Congo Basin jungle',
        detail: 'Home to one of Central Africa’s largest forest elephant populations and indigenous Baka communities, Minkébé is a towering ecological treasure.'
      }
    ]
  },

  ST: {
    endonym: 'São Tomé e Príncipe',
    romanizedEndonym: 'São Tomé e Príncipe',
    biome: 'island',
    biomeLabel: 'Volcanic Needle Spires, Cloud Jungles & Cacao Groves',
    languageFamily: 'Niger-Congo / Forro Creole',
    officialLanguage: 'Portuguese (official)',
    indigenousLanguage: 'Forro (Sãotomense), Angolar (Bantu-rooted Creole) & Lung’ie',
    musicRegion: 'west_african_polyrhythm',
    musicTrackId: 'djembe_balafon_africa',
    scaleId: 'west_african_penta',
    instruments: [
      {
        id: 'tchiloli_flute',
        name: 'Pitu (Tchiloli Bamboo Flute)',
        family: 'Transverse Bamboo Flute (Aerophone)',
        shortDesc: 'A bright reed-like bamboo flute guiding São Tomé’s beloved open-air Tchiloli folk theater.',
        scholarNote: 'Accompanying costumed Renaissance-meets-African verse dramas performed in town squares since the 16th century, the pitu flute weaves nimble modal cues over brisk drumming.',
        voiceType: 'flute'
      },
      {
        id: 'socope_guitar',
        name: 'Socopé & Ússua Island Guitar',
        family: 'Six-Stringed Acoustic Guitar (Chordophone)',
        shortDesc: 'Lilting equatorial guitar chords blending Bantu polyrhythms with Atlantic island sway.',
        scholarNote: 'At the heart of São Tomé’s buoyant socopé and dexá dance suites, sparkling island guitars converse playfully with accordion melodies and choral refrains.',
        voiceType: 'guitar'
      },
      {
        id: 'sukupira_drum',
        name: 'Puíta & Sukupira Drums',
        family: 'Friction & Hand-Struck Drums (Membranophone)',
        shortDesc: 'Expressive island percussion powering Angolar fisher dances and carnival processions.',
        scholarNote: 'Alongside rattling canzá bamboo scrapers and wooden sticks, deep friction drums preserve West-Central African rhythmic roots across both islands.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Kuma ku bô sê? Olá!',
      phraseNative: 'Kuma ku bô sê? Benvindu na Són Tómé ku Plínsipi, têla di xokôlati!',
      romanized: 'Kuma ku bô sê? Benvindu na São Tomé e Príncipe!',
      english: 'How are you? Welcome to São Tomé and Príncipe, equatorial islands of cacao!',
      langTag: 'pt-ST',
      languageName: 'Forro (Sãotomense), Angolar & Portuguese'
    },
    wonder: {
      animal: 'São Tomé Giant Sunbird & Nesting Olive Ridley Sea Turtle',
      dish: 'Calulu Spiced Fish-and-Okra Stew & Fine Single-Origin Island Chocolate',
      landmark: 'Needle-Sharp Volcanic Spire of Pico Cão Grande & Príncipe Biosphere',
      unesco: 'Island of Príncipe UNESCO Biosphere Reserve',
      festival: 'Tchiloli Open-Air Street Theater & Festa de São Lourenço (Príncipe Auto de Floripes)',
      contribution: '1919 Príncipe solar-eclipse proof of Einstein’s General Relativity, gourmet tree-to-bar cacao heritage, and centuries-old Tchiloli street opera',
      explorerFact: 'In 1919, astronomer Arthur Eddington traveled to Príncipe Island to photograph a total solar eclipse—providing the very first proof of Albert Einstein’s theory of General Relativity!',
      navigatorSummary: 'Perched right on the equator in the Gulf of Guinea, Africa’s second-smallest nation enchants travelers with needle-like volcanic spires, empty turquoise coves, fragrant cacao roças, and serene “leve-leve” (“take it easy”) island grace.',
      scholarNote: 'São Tomé and Príncipe’s three vibrant Gulf of Guinea creoles—Forro, Lung’ie, and Bantu-rooted Angolar—fuse Edo, Kikongo, and Kimbundu structures with Portuguese, celebrated through 400-year-old Tchiloli theater and buoyant socopé dances.',
      flagStory: 'Emerald green bands (lush island jungles) frame a golden yellow equatorial stripe bearing two black stars for São Tomé and Príncipe, anchored by a red hoist triangle of sovereignty.'
    },
    landmarks: [
      {
        name: 'Pico Cão Grande (Great Dog Peak)',
        lat: 0.12,
        lon: 6.57,
        kind: 'natural',
        state: 'São Tomé',
        tagline: 'Dramatic 663-meter volcanic basalt needle piercing straight through equatorial clouds',
        detail: 'One of Earth’s most astonishing geological spires, this sheer solidified magma plug rises nearly 400 meters vertically above dense southern rainforest.'
      },
      {
        name: 'Ôbo National Park Cloud Forest',
        lat: 0.23,
        lon: 6.57,
        kind: 'wildlife',
        state: 'São Tomé',
        tagline: 'Emerald volcanic jungle sanctuary brimming with endemic giant begonias and rare birds',
        detail: 'Covering nearly a third of São Tomé Island around 2,024-meter Pico de São Tomé, Ôbo shelters 28 endemic bird species found nowhere else on Earth.'
      },
      {
        name: 'Island of Príncipe UNESCO Biosphere',
        lat: 1.62,
        lon: 7.40,
        kind: 'natural',
        state: 'Príncipe',
        tagline: 'Jurassic-green paradise of volcanic monoliths, golden Banana Beach, and Einstein’s eclipse plaque',
        detail: 'Designated in its entirety as a UNESCO Biosphere Reserve, tranquil Príncipe protects untouched coral reefs, historic Sundy cacao estate, and soaring rainforest peaks.'
      },
      {
        name: 'Roça São João dos Angolares',
        lat: 0.14,
        lon: 6.65,
        kind: 'culture',
        state: 'São Tomé',
        tagline: 'Restored seaside cacao estate celebrating Sãotomense gastronomy, art, and Angolar heritage',
        detail: 'Overlooking misty coconut palms on the southeastern coast, chef João Carlos Silva’s cultural hub showcases local organic chocolate, tropical botanicals, and island painting.'
      }
    ]
  },

  // ========================== EAST AFRICA & INDIAN OCEAN (14) ==========================
  BI: {
    endonym: 'Uburundi',
    romanizedEndonym: 'Uburundi',
    biome: 'savanna',
    biomeLabel: 'Lake Tanganyika Escarpment & Nile-Congo Highland Ridges',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Kirundi, French & English (official)',
    indigenousLanguage: 'Kirundi & Kiswahili',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'karyenda_ingoma',
        name: 'Ingoma (Royal Drums of Burundi)',
        family: 'Sacred Carved Tree-Trunk Drums (Membranophone)',
        shortDesc: 'UNESCO-honored cordia-wood drums played with breathtaking acrobatic leaps and thunder.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, ensembles of up to twenty drummers encircle the central inkiranya lead drum, balancing massive instruments on their heads while leaping into interlocking thunder.',
        voiceType: 'djembe'
      },
      {
        id: 'inanga_bi',
        name: 'Inanga (Kirundi Trough Zither)',
        family: 'Carved Wooden Trough Zither (Chordophone)',
        shortDesc: 'An intimate eight-string carved zither whispering lyrical Burundian sung poetry.',
        scholarNote: 'Held diagonally across the lap, the inanga’s resonant wood trough and pentatonic/hexatonic tuning accompany hushed vocal epics (kubandwa) praised for their philosophical beauty.',
        voiceType: 'harp'
      },
      {
        id: 'umuduri_bi',
        name: 'Umuduri',
        family: 'Gourd-Resonated Musical Bow (Chordophone)',
        shortDesc: 'A playful single-string calabash bow struck with a wand and rattle by traveling Kirundi bards.',
        scholarNote: 'Balancing harmonic overtone shifts against nimble gourd percussion, solo umuduri musicians narrate humorous social commentary and highland folklore.',
        voiceType: 'kora'
      }
    ],
    greeting: {
      native: 'Amahoro! Bwakeye!',
      phraseNative: 'Amahoro! Kaze neza mu Burundi, igihugu c’ingoma n’imisozi!',
      romanized: 'Amahoro! Kaze neza mu Burundi!',
      english: 'Peace to you! Warm welcome to Burundi, land of royal drums and green hills!',
      langTag: 'rn-BI',
      languageName: 'Kirundi, Kiswahili & French'
    },
    wonder: {
      animal: 'Hippopotamus (Lake Tanganyika) & Eastern Chimpanzee (Kibira)',
      dish: 'Grilled Mukeke Tanganyika Fish with Plantains, Boko-Boko & Maracuja Juice',
      landmark: 'Gishora Royal Drum Sanctuary & Lake Tanganyika Beaches',
      unesco: 'UNESCO Ritual Dance of the Royal Drum (Ingoma) & Lake Tanganyika Rift Shore',
      festival: 'Gishora Royal Drum Ceremonies & Umuganuro Harvest Thanksgiving',
      contribution: 'UNESCO-inscribed Royal Ingoma athletic drum choreography, Kirundi whispered-poetry inanga tradition, and southernmost Nile headwaters',
      explorerFact: 'Burundi’s UNESCO-listed Royal Drummers march onstage balancing heavy carved wooden drums right on top of their heads—and Burundi shelters the southernmost spring feeding the mighty Nile River!',
      navigatorSummary: 'Cradled along the sparkling northeast shore of Lake Tanganyika—the world’s second-deepest freshwater lake—Burundi rises into misty tea-covered mountains, rushing terraced waterfalls, and centuries-old sacred drum sanctuaries.',
      scholarNote: 'Unlike most African states with dozens of languages, nearly all Burundians share a single Niger-Congo Bantu mother tongue, Kirundi, anchoring cohesive oral arts from UNESCO Ingoma ensembles to whispered inanga zither verse.',
      flagStory: 'A crisp white saltire cross of peace divides emerald green (hope and fertile hills) and crimson (courage), centering three six-pointed red stars honoring Unity, Work, and Progress.'
    },
    landmarks: [
      {
        name: 'Gishora Royal Drum Sanctuary',
        lat: -3.37,
        lon: 29.93,
        kind: 'heritage',
        state: 'Gitega',
        tagline: 'Sacred hilltop compound guarding Burundi’s centuries-old Ingoma royal drumming lineage',
        detail: 'Founded in the 19th century by King Mwezi Gisabo near Gitega, Gishora preserves twin ceremonial drums and hosts electrifying performances by hereditary Batimbo master drummers.'
      },
      {
        name: 'Rusizi National Park & Lake Tanganyika',
        lat: -3.34,
        lon: 29.27,
        kind: 'wildlife',
        state: 'Bubanza',
        tagline: 'Papyrus river delta where hippos wallow beside Earth’s longest freshwater lake',
        detail: 'Minutes northwest of Bujumbura, the Rusizi River fans into bird-filled reedbeds meeting the crystal cobalt waters of Lake Tanganyika.'
      },
      {
        name: 'Karera Tiered Waterfalls',
        lat: -3.83,
        lon: 30.08,
        kind: 'natural',
        state: 'Rutana',
        tagline: 'Four stepped cascades tumbling through lush shaded forest ravines in southeastern Burundi',
        detail: 'Cool mist rises across emerald ferns and rock pools as twin upper waterfalls converge into a roaring double-stream plunge.'
      },
      {
        name: 'Kibira National Park Cloud Forest',
        lat: -2.93,
        lon: 29.50,
        kind: 'wildlife',
        state: 'Kayanza',
        tagline: 'High-altitude montane rainforest along the dramatic Congo-Nile watershed divide',
        detail: 'Adjoining Rwanda’s Nyungwe Forest, Kibira’s mossy bamboo ridges shelter wild chimpanzees, black-and-white colobus monkeys, and dazzling great blue turacos.'
      },
      {
        name: 'Rutovu Source of the Nile',
        lat: -3.91,
        lon: 29.84,
        kind: 'natural',
        state: 'Bururi',
        tagline: 'Tranquil highland spring marking the southernmost headwater of the 6,650-kilometer Nile',
        detail: 'From a cool trickle on Mount Kikizi’s emerald flank, these waters begin their epic northward voyage through Lake Victoria and the Sahara to the Mediterranean Sea.'
      }
    ]
  },

  KM: {
    endonym: 'Komori / جزر القمر',
    romanizedEndonym: 'Komori',
    biome: 'island',
    biomeLabel: 'Volcanic Karthala Crater & Ylang-Ylang Coral Reefs',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Comorian (Shikomori), Arabic & French (official)',
    indigenousLanguage: 'Shikomori (Shingazidja, Shindzuani & Shimwali — Swahili-group Bantu)',
    musicRegion: 'east_south_african',
    musicTrackId: 'oud_arabic',
    scaleId: 'malagasy_valiha',
    instruments: [
      {
        id: 'gabusi_km',
        name: 'Gabusi (Comorian Oud)',
        family: 'Carved Pear-Shaped Lute (Chordophone)',
        shortDesc: 'A bright wooden island lute plucked during fragrant evening twarab ballads across the Comoros.',
        scholarNote: 'Carved from a single block of hardwood and related to the Yemeni qanbus, the gabusi weaves lilting Swahili-Arab coastal melodies during Grand Marriage (Anda) celebrations.',
        voiceType: 'oud'
      },
      {
        id: 'ndzendze_km',
        name: 'Ndzendze (Comorian Box Zither)',
        family: 'Strung Wooden Box Zither (Chordophone)',
        shortDesc: 'A resonant gourd-backed string zither echoing ancient links across the Mozambique Channel.',
        scholarNote: 'Sharing deep historical kinship with the East African zeze and Malagasy valiha traditions, the ndzendze delivers crisp pentatonic accompaniment to island folk tales.',
        voiceType: 'kora'
      },
      {
        id: 'tari_km',
        name: 'Tari & Msondo Drums',
        family: 'Frame Drum & Standing Drum (Membranophone)',
        shortDesc: 'Syncopated Swahili-Comorian drums animating communal dances from Moroni to Anjouan.',
        scholarNote: 'Paired with women’s rhythmic clapping and wadaha wooden-mortar dance songs, tari frame drums sustain the maritime polyrhythms of the Perfume Islands.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'Bariza! Karibu Komori!',
      phraseNative: 'Bariza ndjema! Karibu Komori, madzisiwa ya harufu ndjema!',
      romanized: 'Bariza ndjema! Karibu Komori!',
      english: 'Good news and peace! Welcome to Comoros, the Perfume Islands!',
      langTag: 'fr-KM',
      languageName: 'Shikomori (Comorian), Arabic & French'
    },
    wonder: {
      animal: 'Livingston’s Fruit Bat & Prehistoric Coelacanth Fish',
      dish: 'Langouste à la Vanille Spiced Lobster, Madaba Cassava Leaves & Coconut Mkatra',
      landmark: 'Mount Karthala Active Volcano & Perfume Ylang-Ylang Groves',
      unesco: 'Historic Sultanates of the Comoros & Mohéli Marine Biosphere Reserve',
      festival: 'Anda (Grand Marriage Cultural Pageant) & FICA International Arts Festival',
      contribution: 'World’s leading ylang-ylang perfume essence, coelacanth “living fossil” marine habitat, and Swahili-Arab coral-stone medinas',
      explorerFact: 'Nicknamed the “Perfume Islands” for their fragrant ylang-ylang, clove, and vanilla blossoms, the deep volcanic canyons off Comoros shelter the coelacanth—a “living fossil” fish thought extinct for 66 million years!',
      navigatorSummary: 'Three volcanic emerald islands crowning the northern Mozambique Channel, the Comoros weave Swahili Bantu heritage, Omani-Arab coral stone gateways, and intoxicating spice groves beneath smoking Mount Karthala.',
      scholarNote: 'Shikomori (Comorian) belongs squarely to the Niger-Congo Sabaki Bantu cluster closely related to Kiswahili, enriched by Arabic and Malagasy loanwords; its twarab ensembles marry the carved gabusi lute with Swahili-Arab poetics.',
      flagStory: 'Four horizontal stripes—yellow (Mohéli), white (Mayotte), red (Anjouan), and blue (Grande Comore)—meet a green hoist triangle cradling a white crescent and four stars for the islands.'
    },
    landmarks: [
      {
        name: 'Mount Karthala Active Volcano',
        lat: -11.75,
        lon: 43.38,
        kind: 'natural',
        state: 'Andjazîdja',
        tagline: '2,361-meter shield volcano holding one of the world’s largest active summit craters',
        detail: 'Hiking trails ascend through cloud rainforest and giant heather to peer into Karthala’s dramatic 3-kilometer-wide caldera dominating Grande Comore.'
      },
      {
        name: 'Old Stone Medina of Moroni & Badjanani Mosque',
        lat: -11.70,
        lon: 43.26,
        kind: 'heritage',
        state: 'Andjazîdja',
        tagline: 'Whitewashed 15th-century coral-stone waterfront mosque and labyrinthine spice alleys',
        detail: 'Hand-carved wooden doors, fragrant clove-and-vanilla stalls, and sunlit Swahili courtyards overlook turquoise Indian Ocean waves crashing on black lava rock.'
      },
      {
        name: 'Mohéli National Park & Nioumachoua',
        lat: -12.35,
        lon: 43.72,
        kind: 'wildlife',
        state: 'Moûhîlî',
        tagline: 'Community-protected coral islets where green turtles nest and giant fruit bats soar at dusk',
        detail: 'Comoros’s smallest and greenest island safeguards vibrant coral gardens, visiting humpback whales, and critical rainforest roosts of rare Livingston’s fruit bats.'
      },
      {
        name: 'Mutsamudu Citadel & Ylang-Ylang Hills of Anjouan',
        lat: -12.17,
        lon: 44.40,
        kind: 'heritage',
        state: 'Andjouân',
        tagline: '18th-century hillside stone fortress rising above fragrant terraced perfume plantations',
        detail: 'Narrow stone walkways wind through historic Mutsamudu up toward verdant volcanic slopes where golden ylang-ylang blossoms are distilled into world-famous essential oils.'
      }
    ]
  },

  DJ: {
    endonym: 'جيبوتي / Djibouti',
    romanizedEndonym: 'Djibouti',
    biome: 'desert',
    biomeLabel: 'Afar Rift Salt Craters, Limestone Chimneys & Red Sea Reefs',
    languageFamily: 'Afro-Asiatic (Cushitic)',
    officialLanguage: 'Arabic & French (official)',
    indigenousLanguage: 'Somali & Afar',
    musicRegion: 'east_south_african',
    musicTrackId: 'krar_ethiopia',
    scaleId: 'ethiopian_qenet',
    instruments: [
      {
        id: 'tanbura_dj',
        name: 'Red Sea Tanbura Lyre',
        family: 'Five-Stringed Bowl Lyre (Chordophone)',
        shortDesc: 'A bright coastal lyre weaving pentatonic and modal grooves across Gulf of Tadjoura nights.',
        scholarNote: 'Linking the Horn of Africa across the Bab el-Mandeb strait, Djibouti’s bowl lyres accompany poetic Somali and Afar maritime songs.',
        voiceType: 'kora'
      },
      {
        id: 'djibouti_oud',
        name: 'Balwo Oud',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'The intimate singing oud behind Djibouti’s celebrated balwo and qaraami love songs.',
        scholarNote: 'Popularized across Djibouti City’s lively port tea-houses in the mid-20th century, the oud fuses Cushitic pentatonic melodies with Yemeni-Arab ornamentation.',
        voiceType: 'oud'
      },
      {
        id: 'balwo_darbuka',
        name: 'Durbuka & Sacab Percussion',
        family: 'Goblet Drum & Clapping Rhythm (Membranophone)',
        shortDesc: 'Nimble clay drums and syncopated Afar warrior-dance claps fueling coastal celebrations.',
        scholarNote: 'In traditional Afar laale dances and Somali dhaanto gatherings, driving percussion interacts with soaring call-and-response choral verses.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'Salaam! Ma nabad baa? Nagaa!',
      phraseNative: 'Ma nabad baa? Kusoo dhowow Jabuuti, dalka Badda Cas!',
      romanized: 'Ma nabad baa? Kusoo dhowow Jabuuti!',
      english: 'Is there peace? Warm welcome to Djibouti, crossroads of the Red Sea!',
      langTag: 'so-DJ',
      languageName: 'Somali, Afar, Arabic & French'
    },
    wonder: {
      animal: 'Whale Shark (Gulf of Tadjoura) & Somali Wild Ass',
      dish: 'Skoudehkaris Cinnamon-Lamb Rice, Spongy Lahoh & Yemeni-Style Grilled Fish',
      landmark: 'Crystalline Salt Crater of Lake Assal & Chimneys of Lake Abbe',
      unesco: 'Tectonic Triple-Junction Landscapes of Lake Assal & Lake Abbe',
      festival: 'Djibouti Independence Day (June 27) & Tadjoura Maritime Cultural Days',
      contribution: 'Earth’s dramatic Afar Triple-Junction geology (visible continental rifting), whale-shark marine nursery, and Somali-Afar oral poetry',
      explorerFact: 'Lake Assal in Djibouti sits 155 meters below sea level—the lowest point on the entire African continent—ringed by blinding white salt crystals right where three tectonic plates slowly pull apart!',
      navigatorSummary: 'Guarding the strategic Bab el-Mandeb gateway where the Red Sea meets the Gulf of Aden, Djibouti packs Mars-like volcanic lava plains, steaming limestone spires, ancient juniper cloud forests, and gentle whale sharks into a compact geological marvel.',
      scholarNote: 'Djibouti’s majority Cushitic Afro-Asiatic languages—Somali and Afar—anchor rich oral poetic traditions alongside Arabic and French, while Djibouti City’s mid-century musical scene helped launch the modern Somali balwo-qaraami oud renaissance.',
      flagStory: 'Sky blue (the Issa Somali community and sea) over emerald green (the Afar community and earth) meets a white hoist triangle of peace centering a five-pointed crimson star of unity.'
    },
    landmarks: [
      {
        name: 'Lake Assal Salt Crater',
        lat: 11.65,
        lon: 42.42,
        kind: 'natural',
        state: 'Tadjourah',
        tagline: 'Africa’s lowest point (−155 m), gleaming with turquoise brine ten times saltier than the sea',
        detail: 'Framed by jet-black volcanic basalt hills, this dazzling salt pan has supplied Afar salt caravans for centuries and lets swimmers float effortlessly on crystal-encrusted waters.'
      },
      {
        name: 'Limestone Chimneys of Lake Abbe',
        lat: 11.17,
        lon: 41.80,
        kind: 'natural',
        state: 'Dikhil',
        tagline: 'Otherworldly forest of 50-meter steaming geothermal stone chimneys beside flamingo flats',
        detail: 'Where subterranean rift-zone hot springs meet the alkaline waters of Lake Abbe, ghostly travertine spires puff warm steam across stark plains straight out of science fiction.'
      },
      {
        name: 'Day Forest National Park',
        lat: 11.77,
        lon: 42.65,
        kind: 'wildlife',
        state: 'Tadjourah',
        tagline: 'Misty highland sanctuary of ancient East African juniper trees in the Goda Mountains',
        detail: 'Rising 1,500 meters above the arid rift floor, this rare relict woodland shelters the critically endangered Djibouti francolin and green vervet monkeys.'
      },
      {
        name: 'White-Washed Port of Tadjoura',
        lat: 11.79,
        lon: 42.88,
        kind: 'heritage',
        state: 'Tadjourah',
        tagline: 'Centuries-old “White City of Seven Mosques” overlooking whale-shark-visited turquoise waters',
        detail: 'One of the oldest towns along the East African coast, serene Tadjoura blends Afar sultanate heritage with palm-lined beaches along the Gulf of Tadjoura.'
      },
      {
        name: 'Ardoukôba Rift Volcano & Goubet Al-Kharab',
        lat: 11.58,
        lon: 42.47,
        kind: 'natural',
        state: 'Arta',
        tagline: 'Raw black lava fissure born in 1978 where a future ocean floor is visibly splitting open',
        detail: 'Geologists from around the world come here to stand literally astride the widening tectonic crack separating Africa from the Arabian Peninsula.'
      }
    ]
  },

  ER: {
    endonym: 'ኤርትራ',
    romanizedEndonym: 'Ertra',
    biome: 'desert',
    biomeLabel: 'Asmara Highland Plateau, Rift Escarpment & Red Sea Coral',
    languageFamily: 'Afro-Asiatic (Semitic & Cushitic)',
    officialLanguage: 'Tigrinya, Arabic & English (working)',
    indigenousLanguage: 'Tigrinya, Tigre, Saho, Bilen, Afar, Hedareb & Kunama',
    musicRegion: 'east_south_african',
    musicTrackId: 'krar_ethiopia',
    scaleId: 'ethiopian_qenet',
    instruments: [
      {
        id: 'eritrean_krar',
        name: 'Krar',
        family: 'Five-or-Six-Stringed Bowl Lyre (Chordophone)',
        shortDesc: 'Eritrea’s beloved pentatonic lyre strumming shimmering highland and coastal folk melodies.',
        scholarNote: 'Played both plucked for intimate balladry and strummed vigorously for joyous guayla circle dances, the krar carries Eritrea’s four traditional pentatonic modes (qenet).',
        voiceType: 'kora'
      },
      {
        id: 'chira_wata_masinko',
        name: 'Chira-Wata (Masinko Fiddle)',
        family: 'Single-String Bowed Spike Fiddle (Chordophone)',
        shortDesc: 'A diamond-shaped horsehair fiddle whose singing glides echo across Eritrean highlands.',
        scholarNote: 'Known locally in Tigrinya as chira-wata (and regionally as masinko), its single horsehair string bends fluidly through soaring melismatic phrases beside improvised poetry.',
        voiceType: 'erhu'
      },
      {
        id: 'eritrean_kebero',
        name: 'Kebero',
        family: 'Double-Headed Conical Drum (Membranophone)',
        shortDesc: 'A slung leather-laced wooden drum driving exuberant guayla shoulder-and-circle dances.',
        scholarNote: 'Alternating resonant bass slaps with sharp treble strokes, the kebero unites sacred Ge’ez liturgical chant and festive Eritrean village celebrations.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'ሰላም! ከመይ ኣለኹም!',
      phraseNative: 'ሰላም! ከመይ ኣለኹም! ናብ ኤርትራ እንቋዕ ብደሓን መጻእኩም!',
      romanized: 'Selam! Kemey alekhum! Nab Ertra enkwa bidehan metsakum!',
      english: 'Peace! How are you? Warm welcome to Eritrea!',
      langTag: 'ti-ER',
      languageName: 'Tigrinya, Tigre & Arabic'
    },
    wonder: {
      animal: 'Nubian Ibex & Red Sea Coral Reef Fish',
      dish: 'Zigni Berbere-Spiced Stew on Tangy Injera & Ceremonial Roasted Bun Coffee',
      landmark: 'Modernist Art Deco Boulevards of Asmara & Coral Dahlak Islands',
      unesco: 'Asmara: A Modernist African City (UNESCO World Heritage)',
      festival: 'Festival Eritrea (Asmara Expo Cultural Showcase) & Meskel Bonfire Celebration',
      contribution: 'UNESCO Modernist & Art Deco architectural treasury in Asmara, ancient Port of Adulis Aksumite trade, and vibrant guayla music',
      explorerFact: 'Eritrea’s hilltop capital Asmara preserves over 400 whimsical Art Deco, Futurist, and Rationalist buildings—including a gas station shaped like an airplane ready to take off!',
      navigatorSummary: 'Plunging in just two dramatic hours from Asmara’s crisp 2,325-meter highland espresso cafés down misty green coffee-terraced cliffs to coral-fringed Massawa and 200+ Dahlak islands, Eritrea unites nine diverse ethnic communities.',
      scholarNote: 'Eritrea’s nine recognized peoples span Afro-Asiatic Semitic (Tigrinya, Tigre, Rashaida), Cushitic (Saho, Afar, Bilen, Hedareb), and Nilo-Saharan (Kunama, Nara) tongues, voiced musically through krar lyre, chira-wata fiddle, and kebero drums.',
      flagStory: 'A bold crimson hoist triangle bearing a golden olive wreath of 30 leaves divides emerald green (fertile agriculture) above sky blue (the abundant Red Sea).'
    },
    landmarks: [
      {
        name: 'Modernist Art Deco Center of Asmara',
        lat: 15.33,
        lon: 38.93,
        kind: 'heritage',
        state: 'Maekel',
        tagline: 'UNESCO highland capital celebrated for iconic 1930s Futurist cinemas and palm boulevards',
        detail: 'Strolling Harnet Avenue reveals the wing-shaped Fiat Tagliero building, Cinema Impero, brick Cathedral of Our Lady of the Rosary, and beloved highland macchiato cafés.'
      },
      {
        name: 'Historic Coral-Stone Port of Massawa',
        lat: 15.61,
        lon: 39.45,
        kind: 'heritage',
        state: 'Semenawi Keyih Bahri',
        tagline: '“Pearl of the Red Sea” uniting Ottoman arches, coral mansions, and turquoise harbor causeways',
        detail: 'Built across two coastal islands linked to the mainland, Massawa preserves the 16th-century Sheikh Hanafi Mosque and breezy Red Sea dhow docks.'
      },
      {
        name: 'Ancient Highland Ruins of Qohaito',
        lat: 14.88,
        lon: 39.43,
        kind: 'heritage',
        state: 'Debub',
        tagline: 'Pre-Aksumite stone pillars, ancient water dam, and cave art perched on a dramatic canyon rim',
        detail: 'Overlooking the dizzying 1,000-meter Comaile Gorge, Qohaito flourished over 2,000 years ago as a cool highland trade hub linking inland Africa to Red Sea port Adulis.'
      },
      {
        name: 'Dahlak Marine National Park',
        lat: 15.72,
        lon: 40.12,
        kind: 'natural',
        state: 'Semenawi Keyih Bahri',
        tagline: 'Pristine Red Sea archipelago of over 200 coral islets famous since antiquity for pearl fisheries',
        detail: 'Untouched coral gardens teem with over 325 fish species, sea turtles, dolphins, and migratory seabirds across crystal-clear desert-ringed lagoons.'
      },
      {
        name: 'Filfil Greenbelt Rainforest Escarpment',
        lat: 15.62,
        lon: 38.96,
        kind: 'natural',
        state: 'Semenawi Keyih Bahri',
        tagline: 'Mist-catching emerald mountain forest plunging from highland plateau to Red Sea lowlands',
        detail: 'Rare clouds condense along the steep eastern slope to nourish lush wild olive, fig, and shade-coffee canopies filled with vibrant sunbirds and klipspringers.'
      }
    ]
  },

  ET: {
    endonym: 'ኢትዮጵያ',
    romanizedEndonym: 'Ītyōṗṗyā',
    biome: 'alpine',
    biomeLabel: 'Ethiopian Highlands, Simien Cliffs & Rift Lakes',
    languageFamily: 'Afro-Asiatic (Semitic & Cushitic)',
    officialLanguage: 'Amharic, Oromo, Somali, Afar & Tigrinya (federal working)',
    indigenousLanguage: 'Afaan Oromoo, Amharic, Somali, Tigrinya, Sidamo & 80+ languages',
    musicRegion: 'east_south_african',
    musicTrackId: 'krar_ethiopia',
    scaleId: 'ethiopian_qenet',
    instruments: [
      {
        id: 'ethiopian_krar',
        name: 'Krar',
        family: 'Six-Stringed Bowl Lyre (Chordophone)',
        shortDesc: 'Ethiopia’s resonant six-string lyre painting poignant Tizita and Bati pentatonic melodies.',
        scholarNote: 'Alongside the monumental ten-string sacred begena harp, the krar articulates Ethiopia’s four distinct pentatonic qenet modes—Tizita, Bati, Ambassel, and Anchihoye.',
        voiceType: 'kora'
      },
      {
        id: 'masinko',
        name: 'Masinko',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        shortDesc: 'The expressive diamond-bodied fiddle played by witty azmari traveling poet-musicians.',
        scholarNote: 'Using a single horsehair string over goatskin parchment, azmari virtuosos bend haunting vocal sighs and lightning melodic ornaments while improvising playful double-entendre verse.',
        voiceType: 'erhu'
      },
      {
        id: 'kebero',
        name: 'Kebero',
        family: 'Double-Headed Conical Drum (Membranophone)',
        shortDesc: 'A ceremonial wooden drum driving both ancient liturgical hymns and joyous eskista shoulder dances.',
        scholarNote: 'Strapped across the shoulder and struck by bare palms on wide bass and narrow treble skins, the kebero pairs with shimmering brass tsenatsil sistrums during Timket and Meskel.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'ሰላም! እንኳን ደህና መጡ!',
      phraseNative: 'ሰላም! እንኳን ደህና መጡ!',
      romanized: 'Selam! Enkwan dehna metu!',
      english: 'Peace! Welcome!',
      langTag: 'am-ET',
      languageName: 'Amharic'
    },
    wonder: {
      animal: 'Gelada Baboon (Bleeding-Heart Monkey) & Ethiopian Wolf',
      dish: 'Spiced Doro Wat & Lentil Misir Wat on Tangy Teff Injera with Buna Coffee Ceremony',
      landmark: 'Monolithic Rock-Hewn Churches of Lalibela & Simien Mountains',
      unesco: 'Rock-Hewn Churches of Lalibela, Simien Park, Aksum, Gondar, Harar Jugol & Bale Mountains',
      festival: 'Timket (Epiphany Processions), Meskel Bonfires & Irreecha Oromo Thanksgiving',
      contribution: 'Wild birthplace of Arabica coffee, ancient Ge’ez Fidel writing system, 13-month calendar, Saint Yared’s 6th-century musical notation, and Ethio-jazz',
      explorerFact: 'Ethiopia is the wild birthplace of coffee, uses its own 13-month calendar roughly 7 to 8 years behind the Gregorian calendar, AND has never been colonized—inspiring Pan-African flags across the continent!',
      navigatorSummary: 'Crowning the Horn of Africa with 4,500-meter mountain plateaus, glowing Danakil lava lakes, ancient walled Harar, and churches sculpted straight downward into solid volcanic rock, Ethiopia is one of humanity’s oldest civilizations.',
      scholarNote: 'Ethiopia’s 80+ languages span Afro-Asiatic Cushitic (Afaan Oromoo, Somali, Sidamo, Afar), Semitic (Amharic, Tigrinya, Ge’ez), Omotic, and Nilo-Saharan families; its indigenous qenet modal theory on krar, masinko, and kebero spawned Mulatu Astatke’s legendary Ethio-jazz.',
      flagStory: 'Green (fertility and hope), yellow (justice and unity), and red (valor)—the original Pan-African tricolor—center a radiant golden pentagram on blue honoring equal brotherhood among all peoples.'
    },
    landmarks: [
      {
        name: 'Rock-Hewn Churches of Lalibela',
        lat: 12.03,
        lon: 39.04,
        kind: 'heritage',
        state: 'Amhara',
        tagline: 'Eleven medieval churches carved top-down from single blocks of rose-red volcanic tuff',
        detail: 'Crowned by the sunken cross-shaped monolith Bete Giyorgis, Lalibela’s 12th-century subterranean sanctuaries remain vibrant living pilgrimage sites linked by rock-cut trenches.'
      },
      {
        name: 'Simien Mountains National Park',
        lat: 13.24,
        lon: 38.37,
        kind: 'natural',
        state: 'Amhara',
        tagline: 'Jagged “Roof of Africa” table-cliffs towering 4,550 meters above deep canyon valleys',
        detail: 'Herds of shaggy gelada baboons graze peacefully along dizzying escarpment edges shared with rare Walia ibex and endangered Ethiopian wolves.'
      },
      {
        name: 'Ancient Stele Field of Aksum',
        lat: 14.13,
        lon: 38.72,
        kind: 'heritage',
        state: 'Tigray',
        tagline: 'Towering 1,700-year-old carved granite obelisks of the ancient Aksumite Empire',
        detail: 'Once ranked alongside Rome and Persia as one of the ancient world’s four great powers, Aksum carved monumental multi-story stone stelae up to 33 meters tall.'
      },
      {
        name: 'Danakil Depression & Erta Ale',
        lat: 13.60,
        lon: 40.67,
        kind: 'natural',
        state: 'Afar',
        tagline: 'Neon-yellow hydrothermal acid pools of Dallol and glowing lava lake of Erta Ale',
        detail: 'One of Earth’s hottest and lowest geological wonders, the Afar Depression dazzles with psychedelic sulfur terraces, camel salt caravans, and an active basalt shield volcano.'
      },
      {
        name: 'Walled Historic City of Harar Jugol',
        lat: 9.31,
        lon: 42.13,
        kind: 'culture',
        state: 'Harari People',
        tagline: 'Centuries-old pastel alleyways housing 82 historic mosques and intricate Harari basketry',
        detail: 'Encircled by five historic stone gates in eastern Ethiopia, UNESCO-listed Harar is famed for vibrant painted courtyard interiors, legendary highland coffee, and nocturnal hyena-feeding folklore.'
      },
      {
        name: 'Blue Nile Falls (Tis Abay) & Lake Tana',
        lat: 11.49,
        lon: 37.59,
        kind: 'natural',
        state: 'Amhara',
        tagline: '“Smoking Water” cataract surging out of monastery-studded Lake Tana toward Sudan',
        detail: 'Reed tankwa boats still glide between island monasteries decorated with vivid centuries-old murals near the rushing headwaters of the Blue Nile.'
      }
    ]
  },

  KE: {
    endonym: 'Kenya',
    romanizedEndonym: 'Kenya',
    biome: 'savanna',
    biomeLabel: 'Great Rift Valley, Maasai Mara & Mount Kenya Glaciers',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Kiswahili & English (official)',
    indigenousLanguage: 'Kiswahili, Kikuyu, Luhya, Kalenjin (Nilotic), Luo (Nilotic) & Maasai (Nilotic)',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'nyatiti',
        name: 'Nyatiti',
        family: 'Eight-Stringed Luo Bowl Lyre (Chordophone)',
        shortDesc: 'Western Kenya’s shimmering eight-stringed lyre played alongside ankle bells and toe rings.',
        scholarNote: 'Sitting on a low stool, the nyatiti virtuoso becomes a complete one-person orchestra—weaving cascading pentatonic riffs on eight strings while tapping an iron oduong’o toe ring against the wooden frame.',
        voiceType: 'kora'
      },
      {
        id: 'orutu',
        name: 'Orutu',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        shortDesc: 'A spirited Lake Victoria spike fiddle singing lively dances across Nyanza and Nairobi.',
        scholarNote: 'Built with a hollowed cylindrical resonator topped by skin parchment, the bowed orutu trades fast, singing call-and-response hooks that helped shape Kenya’s iconic electric Benga genre.',
        voiceType: 'erhu'
      },
      {
        id: 'isukuti_ngoma',
        name: 'Ngoma & Isukuti Drums',
        family: 'East African Ceremonial Hand Drums (Membranophone)',
        shortDesc: 'UNESCO-recognized Luhya isukuti trios and Swahili coastal ngoma driving joyful celebrations.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, the three-drum isukuti family (isukuti, mutiti, and mutsere) propels athletic western Kenyan shoulder dances and festive processions.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Jambo! Habari! Karibu Kenya!',
      phraseNative: 'Habari yako! Karibu Kenya, nchi ya utamaduni na wanyamapori!',
      romanized: 'Habari yako! Karibu Kenya, nchi ya utamaduni na wanyamapori!',
      english: 'How are you! Welcome to Kenya, land of culture and wildlife!',
      langTag: 'sw-KE',
      languageName: 'Kiswahili & English'
    },
    wonder: {
      animal: 'African Savanna Elephant & Reticulated Giraffe',
      dish: 'Nyama Choma Flame-Roast, Ugali with Sukuma Wiki & Spiced Swahili Pilau',
      landmark: 'Maasai Mara Plains & Snow-Crowned Mount Kenya',
      unesco: 'Lamu Old Town, Mount Kenya Park, Lake Turkana, Sacred Mijikenda Kaya Forests & Isukuti',
      festival: 'Lamu Cultural Dhow Festival & Lake Turkana Cultural Festival (Loiyangalani)',
      contribution: 'Cradle of Humankind fossils (Turkana), pioneering M-Pesa mobile banking, Green Belt Movement reforestation (Wangari Maathai), and distance-running mastery',
      explorerFact: 'Every year, more than 1.5 million wildebeest and zebras thunder across Kenya’s Maasai Mara plains—and Kenya pioneered M-Pesa, transforming mobile money for hundreds of millions worldwide!',
      navigatorSummary: 'Straddling the equator from centuries-old Swahili coral alleys in Lamu up to geothermal Rift Valley lakes, emerald tea hills, and glacier-tipped Mount Kenya, Kenya celebrates 40+ vibrant cultural communities.',
      scholarNote: 'Kenya’s linguistic tapestry unites Niger-Congo Bantu tongues (Kiswahili, Kikuyu, Luhya, Kamba) with Nilotic (Kalenjin, Luo, Maasai) and Cushitic (Somali, Rendille) communities; Luo nyatiti lyres and UNESCO Luhya isukuti drums directly inspired electric Benga music.',
      flagStory: 'Black (the people), red (courage in liberation), and green (natural wealth) bands rimmed with white peace stripes center a classic Maasai shield and crossed spears defending freedom.'
    },
    landmarks: [
      {
        name: 'Maasai Mara National Reserve',
        lat: -1.49,
        lon: 35.14,
        kind: 'wildlife',
        state: 'Narok County',
        tagline: 'Golden acacia savannas hosting the legendary Great Wildebeest Migration across the Mara River',
        detail: 'Stewarded alongside Maasai community conservancies, the rolling grasslands shelter prides of lions, cheetahs, elephants, and dramatic river crossings every July through October.'
      },
      {
        name: 'Mount Kenya National Park',
        lat: -0.15,
        lon: 37.31,
        kind: 'natural',
        state: 'Nyeri & Meru Counties',
        tagline: 'Africa’s second-highest peak (5,199 m), rising straight off the equator with alpine glaciers',
        detail: 'Revered as Kirinyaga (“Mountain of Brightness”) by the Kikuyu, its jagged volcanic spires tower over giant lobelia moorlands and bamboo forests.'
      },
      {
        name: 'Lamu Old Swahili Town',
        lat: -2.27,
        lon: 40.90,
        kind: 'heritage',
        state: 'Lamu County',
        tagline: 'Car-free 14th-century coral-stone island town navigated by wooden dhows and donkeys',
        detail: 'East Africa’s oldest and best-preserved Swahili settlement enchants visitors with intricately carved mangrove doors, shady inner courtyards, and annual lateen-sail dhow races.'
      },
      {
        name: 'Amboseli Plains',
        lat: -2.65,
        lon: 37.26,
        kind: 'wildlife',
        state: 'Kajiado County',
        tagline: 'Iconic spring-fed wetland oasis where giant-tusked elephant families walk beneath Kilimanjaro',
        detail: 'Home to one of the world’s longest-running elephant research projects, Amboseli pairs unforgettable wildlife viewing with panoramic views across the border to Kilimanjaro’s snowcap.'
      },
      {
        name: 'Hell’s Gate Gorge & Lake Naivasha',
        lat: -0.91,
        lon: 36.31,
        kind: 'natural',
        state: 'Nakuru County',
        tagline: 'Red volcanic rock towers and steaming geothermal canyon where cyclists ride past zebras',
        detail: 'Famous for inspiring the scenery of The Lion King, Hell’s Gate lets visitors walk and bike freely beside towering Fischer’s Tower basalt plugs and peaceful grazing giraffes.'
      },
      {
        name: 'Lake Turkana (The Jade Sea)',
        lat: 3.95,
        lon: 36.19,
        kind: 'natural',
        state: 'Turkana & Marsabit Counties',
        tagline: 'World’s largest desert alkaline lake and renowned fossil treasury at Koobi Fora',
        detail: 'Glowing vivid jade-green beneath volcanic desert hills, Lake Turkana preserves early human ancestor fossils alongside vibrant Rendille, El Molo, and Turkana cultural traditions.'
      }
    ]
  },

  MG: {
    endonym: 'Madagasikara',
    romanizedEndonym: 'Madagasikara',
    biome: 'tropical',
    biomeLabel: 'Baobab Savannas, Spiny Deserts & Tsingy Limestone Karst',
    languageFamily: 'Austronesian (Malagasy)',
    officialLanguage: 'Malagasy & French (official)',
    indigenousLanguage: 'Malagasy (Merina, Betsileo, Sakalava, Betsimisaraka & 18 dialects)',
    musicRegion: 'east_south_african',
    musicTrackId: 'valiha_madagascar',
    scaleId: 'malagasy_valiha',
    instruments: [
      {
        id: 'valiha',
        name: 'Valiha',
        family: 'Tubular Bamboo Zither (Chordophone)',
        shortDesc: 'Madagascar’s iconic national instrument—a hollow bamboo cylinder singing in harp-like cascades.',
        scholarNote: 'Descended directly from Southeast Asian Austronesian bamboo tube zithers brought across the Indian Ocean over 1,500 years ago, the valiha rings with crisp, sunlit arpeggios across highland and coastal repertoire.',
        voiceType: 'harp'
      },
      {
        id: 'marovany',
        name: 'Marovany',
        family: 'Double-Sided Wooden Box Zither (Chordophone)',
        shortDesc: 'A booming rectangular sister of the valiha driving hypnotic southern trance and celebration dances.',
        scholarNote: 'Strung on both faces of a wooden soundbox with recycled bicycle-brake wire, the marovany delivers thunderous interlocking bass-and-treble grooves across Tandroy and Sakalava ceremonies.',
        voiceType: 'kora'
      },
      {
        id: 'kabosy',
        name: 'Kabosy',
        family: 'Small Box-Bodied Lute (Chordophone)',
        shortDesc: 'A bright four-to-six-string handmade island guitar with quirky partial frets and cheerful swing.',
        scholarNote: 'Beloved by rural troubadours and modern salegy stars alike, the trapezoidal kabosy produces sparkling open-chord strums unique to Madagascar’s living songbooks.',
        voiceType: 'guitar'
      }
    ],
    greeting: {
      native: 'Salama! Manao ahoana!',
      phraseNative: 'Salama tompoko! Tongasoa eto Madagasikara, nosy maitso!',
      romanized: 'Salama tompoko! Tongasoa eto Madagasikara!',
      english: 'Peace and respect! Welcome to Madagascar, the emerald island!',
      langTag: 'mg-MG',
      languageName: 'Malagasy & French'
    },
    wonder: {
      animal: 'Ring-tailed Lemur, Indri & Panther Chameleon',
      dish: 'Romazava Beef-and-Bredes Greens Broth, Ravitoto & Golden Vary Amin’anana',
      landmark: 'Avenue of the Baobabs & Tsingy de Bemaraha Stone Forest',
      unesco: 'Tsingy de Bemaraha, Royal Hill of Ambohimanga, Rainforests of the Atsinanana & Zafimaniry Woodcraft',
      festival: 'Donia Island Music Festival (Nosy Be) & Hiragasy Folk Opera Gatherings',
      contribution: 'Over 80% endemic wildlife (every wild lemur on Earth), Austronesian-African Malagasy heritage, bamboo valiha artistry, and UNESCO Zafimaniry joinery',
      explorerFact: 'Over 80% of Madagascar’s plants and animals—including EVERY single wild lemur species and half of all the world’s chameleons—live NOWHERE else on Planet Earth!',
      navigatorSummary: 'Isolated in the Indian Ocean for 88 million years, the world’s fourth-largest island blends seafaring Austronesian roots from Borneo with East African heritage across towering baobab avenues, razor-sharp limestone forests, and emerald reefs.',
      scholarNote: 'Malagasy belongs to the Austronesian family—most closely related to Ma’anyan spoken 6,000 kilometers away in Borneo—enriched with East African Bantu vocabulary; its national valiha tube zither and marovany box zither echo that extraordinary trans-oceanic voyage.',
      flagStory: 'A crisp vertical white hoist panel stands for purity and rice highlands beside horizontal crimson (sovereignty of the Merina kingdom) and green (coastal hope and nature) bands.'
    },
    landmarks: [
      {
        name: 'Avenue of the Baobabs',
        lat: -20.25,
        lon: 44.42,
        kind: 'natural',
        state: 'Menabe',
        tagline: 'Cathedral corridor of 800-year-old Grandidier’s baobabs glowing amber at sunset',
        detail: 'Standing up to 30 meters tall along a red dirt track near Morondava, these colossal “upside-down trees” are survivors of ancient dry coastal forests.'
      },
      {
        name: 'Tsingy de Bemaraha Stone Forest',
        lat: -18.67,
        lon: 44.77,
        kind: 'natural',
        state: 'Melaky',
        tagline: 'Labyrinth of razor-sharp 100-meter karst limestone needles bridged by suspension walks',
        detail: 'Named from the Malagasy phrase “where one cannot walk barefoot,” this UNESCO stone cathedral hides secret canyon forests alive with snowy-white Decken’s sifaka lemurs.'
      },
      {
        name: 'Royal Hill of Ambohimanga',
        lat: -18.76,
        lon: 47.56,
        kind: 'heritage',
        state: 'Analamanga',
        tagline: 'Sacred hilltop rosewood palace and rolled-stone gateway of the Merina monarchs',
        detail: 'Surrounded by ancient sacred fig trees north of Antananarivo, Ambohimanga’s carved wooden Mahandrihono palace stands as the spiritual cradle of Malagasy identity.'
      },
      {
        name: 'Andasibe-Mantadia Rainforest',
        lat: -18.93,
        lon: 48.42,
        kind: 'wildlife',
        state: 'Alaotra-Mangoro',
        tagline: 'Misty eastern cloud jungle ringing every dawn with the haunting whale-like song of the indri',
        detail: 'Home to Earth’s largest living lemur, the black-and-white indri, whose eerie territorial duets echo up to three kilometers through orchid-draped rainforest.'
      },
      {
        name: 'Isalo Sandstone Massif',
        lat: -22.55,
        lon: 45.35,
        kind: 'natural',
        state: 'Ihorombe',
        tagline: 'Jurassic wind-carved sandstone canyons, natural swimming oases, and Bara ancestral cliffs',
        detail: 'Golden canyons cut through eroded plateaus to emerald palm-lined natural pools frequented by curious troops of ring-tailed lemurs.'
      },
      {
        name: 'Nosy Be & Lokobe Reserve',
        lat: -13.41,
        lon: 48.32,
        kind: 'wildlife',
        state: 'Diana',
        tagline: 'Fragrant “Perfume Island” of ylang-ylang groves, black lemurs, and turquoise coral bays',
        detail: 'Wooden pirogues paddle past volcanic crater lakes and coral gardens to Lokobe’s ancient coastal rainforest sheltering rare black lemurs and tiny leaf-tailed geckos.'
      }
    ]
  },

  MU: {
    endonym: 'Moris / Mauritius',
    romanizedEndonym: 'Moris',
    biome: 'island',
    biomeLabel: 'Volcanic Lagoons, Seven-Colored Earths & Coral Reefs',
    languageFamily: 'Niger-Congo / Mauritian Creole',
    officialLanguage: 'English (parliamentary) & French (media)',
    indigenousLanguage: 'Morisien (Mauritian Creole — African, Malagasy & French heritage) & Bhojpuri',
    musicRegion: 'east_south_african',
    musicTrackId: 'valiha_madagascar',
    scaleId: 'malagasy_valiha',
    instruments: [
      {
        id: 'ravanne_mu',
        name: 'Ravanne',
        family: 'Goatskin Frame Drum (Membranophone)',
        shortDesc: 'The glowing heartbeat of Mauritian Sega—a wide goatskin hoop warmed beside beach bonfires.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, Sega musicians tighten the ravanne’s goatskin head over glowing embers until its deep resonant pulse lifts the entire coastal circle into dance.',
        voiceType: 'djembe'
      },
      {
        id: 'maravanne_sega_guitar',
        name: 'Maravanne & Sega Acoustic Guitar',
        family: 'Seed-Filled Raft Rattle & Guitar (Chordophone)',
        shortDesc: 'Swishing sugarcane-seed shakers paired with sunny 6/8 island guitar chords.',
        scholarNote: 'Driven by the shimmering sweep of the flat box maravanne and crisp metallic triangle, Mauritian acoustic guitars weave joyous African-Malagasy-Creole melodies.',
        voiceType: 'guitar'
      },
      {
        id: 'bhojpuri_bansuri_mu',
        name: 'Bhojpuri Flute & Geet Gawai Percussion',
        family: 'Bamboo Transverse Flute (Aerophone)',
        shortDesc: 'A sweet bamboo flute linking Mauritius’s UNESCO Bhojpuri folk songs with Creole Sega.',
        scholarNote: 'Mauritius’s Bhojpuri Geet Gawai wedding songs—also UNESCO-recognized—blend seamlessly into the island’s multicultural “Sega-Fusion” concerts.',
        voiceType: 'flute'
      }
    ],
    greeting: {
      native: 'Bonzour! Ki manier!',
      phraseNative: 'Bonzour! Byenvini dan Moris, lil Sega ek larmoni!',
      romanized: 'Bonzour! Byenvini dan Moris, lil Sega ek larmoni!',
      english: 'Good day! Welcome to Mauritius, island of Sega and harmony!',
      langTag: 'fr-MU',
      languageName: 'Morisien (Mauritian Creole), Bhojpuri & English'
    },
    wonder: {
      animal: 'Pink Pigeon (Conservation Rescue), Echo Parakeet & Historic Dodo',
      dish: 'Warm Dholl Puri Lentil Flatbread, Octopus Cari Ourite & Alouda Milk Drink',
      landmark: 'Le Morne Brabant Basalt Peak & Chamarel Seven-Colored Earths',
      unesco: 'Le Morne Cultural Landscape, Aapravasi Ghat & UNESCO Traditional Mauritian Sega',
      festival: 'Festival International Kreol, Thaipoosam Cavadee & Maha Shivaratri',
      contribution: 'UNESCO Mauritian Sega music, world-leading endangered bird rescue (Pink Pigeon & Echo Parakeet), and serene multicultural island democracy',
      explorerFact: 'Mauritius was the only home in history of the famous dodo bird—and its volcanic clay at Chamarel naturally forms rainbow sand dunes in seven vivid colors that never blend together even after tropical rain!',
      navigatorSummary: 'Ringed by turquoise coral reefs and soaring jagged basalt peaks in the southwestern Indian Ocean, Mauritius unites African, Malagasy, Indian, Chinese, and French heritage in one lush, welcoming volcanic sanctuary.',
      scholarNote: 'Morisien (Mauritian Creole) is spoken across every community alongside Mauritian Bhojpuri, French, and English; born from East African and Malagasy musical roots, UNESCO-inscribed Traditional Sega and Rodrigues Sega Tambour animate island storytelling.',
      flagStory: 'Four crisp horizontal bands honor independence and perseverance (red), the sparkling Indian Ocean (blue), sunlit prosperity (yellow), and evergreen volcanic valleys (green).'
    },
    landmarks: [
      {
        name: 'Le Morne Brabant Peninsula',
        lat: -20.45,
        lon: 57.32,
        kind: 'heritage',
        state: 'Rivière Noire',
        tagline: 'Dramatic 556-meter coastal basalt monolith standing as a UNESCO monument to freedom',
        detail: 'Surrounded by crystal lagoons and the optical illusion of an “underwater waterfall” of drifting sand, Le Morne’s cliff caves once sheltered self-emancipated Maroons.'
      },
      {
        name: 'Chamarel Seven-Colored Earths & Falls',
        lat: -20.44,
        lon: 57.37,
        kind: 'natural',
        state: 'Rivière Noire',
        tagline: 'Undulating volcanic mineral dunes glowing in violet, indigo, ochre, and crimson waves',
        detail: 'Formed by tropical weathering of ancient basalt lavas rich in iron and aluminum oxides, the rainbow dunes sit beside twin 100-meter Chamarel waterfalls.'
      },
      {
        name: 'Black River Gorges National Park',
        lat: -20.42,
        lon: 57.45,
        kind: 'wildlife',
        state: 'Rivière Noire',
        tagline: 'Emerald canyon rainforest protecting rescued Mauritius kestrels, pink pigeons, and ebony groves',
        detail: 'Misty ridgeline trails overlook tumbling Alexandra Falls and rare native forest ecosystems brought back from the brink of extinction by Mauritian biologists.'
      },
      {
        name: 'Aapravasi Ghat & Port Louis Market',
        lat: -20.16,
        lon: 57.50,
        kind: 'heritage',
        state: 'Port Louis city',
        tagline: 'Historic stone harbor landing steps commemorating multicultural island migration',
        detail: 'Beside colorful spice stalls and dholl puri vendors in bustling Port Louis, this UNESCO landmark tells the story of hundreds of thousands of workers who shaped modern Mauritius.'
      },
      {
        name: 'Sir Seewoosagur Ramgoolam Botanical Garden',
        lat: -20.10,
        lon: 57.58,
        kind: 'natural',
        state: 'Pamplemousses',
        tagline: 'Southern Hemisphere’s oldest botanical garden (1770), famed for giant Victoria amazonica lily pads',
        detail: 'Shaded avenues of talipot palms, fragrant clove and nutmeg trees, and serene ponds filled with platter-sized water lilies enchant visitors north of Port Louis.'
      }
    ]
  },

  RW: {
    endonym: 'U Rwanda',
    romanizedEndonym: 'U Rwanda',
    biome: 'tropical',
    biomeLabel: 'Volcanic Virunga Cloud Forests & Land of a Thousand Hills',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Kinyarwanda, English, French & Kiswahili (official)',
    indigenousLanguage: 'Kinyarwanda',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'inanga_rw',
        name: 'Inanga',
        family: 'Carved Wooden Trough Zither (Chordophone)',
        shortDesc: 'Rwanda’s iconic eight-string hollowed wood zither accompanying whispered historical epics.',
        scholarNote: 'Carved from umwungo wood with geometric sound-holes, the inanga produces hushed, shimmering ostinatos behind poetic Kinyarwanda court lore (ibisigo).',
        voiceType: 'harp'
      },
      {
        id: 'umuduri_rw',
        name: 'Umuduri & Iningiri',
        family: 'Gourd Musical Bow & One-String Fiddle (Chordophone)',
        shortDesc: 'Playful bowed fiddles and calabash bows ringing across hillside markets and celebrations.',
        scholarNote: 'Paired with the tiny single-string iningiri spike fiddle, Rwanda’s solo string players celebrate harvests, friendships, and cattle-herding poetry.',
        voiceType: 'kora'
      },
      {
        id: 'ingoma_rw',
        name: 'Ingoma & Amakondera Ensemble',
        family: 'Royal Drums & Bamboo Horns (Membranophone)',
        shortDesc: 'Thundering drum batteries propelling the leaping sisal-mane Intore dancers of Rwanda.',
        scholarNote: 'Led by the resonant ishakwe treble drum and deep inyahura solo drum, ingoma percussion drives athletic Intore warrior choreography with razor-sharp rhythmic stops.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Muraho! Murakaza neza!',
      phraseNative: 'Muraho! Murakaza neza mu Rwanda, igihugu cy’imisozi igihumbi!',
      romanized: 'Muraho! Murakaza neza mu Rwanda!',
      english: 'Hello! Warm welcome to Rwanda, Land of a Thousand Hills!',
      langTag: 'rw-RW',
      languageName: 'Kinyarwanda, English & French'
    },
    wonder: {
      animal: 'Mountain Gorilla & Endangered Golden Monkey',
      dish: 'Grilled Brochettes with Plantains, Isombe Cassava-Peanut Leaves & Akabanga Chili',
      landmark: 'Volcanoes National Park & Nyungwe Treetop Canopy',
      unesco: 'Nyungwe National Park Ancient Rainforest & Memorial Sites of Rwanda',
      festival: 'Kwita Izina (Annual Baby Mountain Gorilla Naming Ceremony) & Umuganura Harvest Day',
      contribution: 'Mountain gorilla conservation triumph, world-leading green-city cleanliness (Umuganda), Agaseke peace-basket weaving, and athletic Intore dance',
      explorerFact: 'Every year in Rwanda, communities throw Kwita Izina—a joyful celebration where every single baby mountain gorilla born in the misty Virunga volcanoes receives an official name!',
      navigatorSummary: 'Known across Africa as the “Land of a Thousand Hills,” Rwanda rises across terraced emerald tea ridges, gleaming Lake Kivu coves, savanna parks with reintroduced rhinos, and ancient primate-rich cloud forests.',
      scholarNote: 'Kinyarwanda—a deeply poetic Niger-Congo Bantu language spoken by nearly 100% of citizens—anchors Rwanda’s living oral canon of ibisigo court poetry, hushed inanga trough-zither recitals, and soaring Intore drumming.',
      flagStory: 'Radiant sky blue (peace and happiness), warm yellow (economic development), and lush green (prosperity and hills) shine beneath a 24-ray golden sun of unity and enlightenment.'
    },
    landmarks: [
      {
        name: 'Volcanoes National Park (Virunga Range)',
        lat: -1.47,
        lon: 29.55,
        kind: 'wildlife',
        state: 'Northern',
        tagline: 'Five misty volcanic cones sheltering endangered mountain gorillas and golden monkeys',
        detail: 'Towering up to 4,507-meter Mount Karisimbi, these bamboo-draped slopes inspired Dian Fossey’s landmark conservation work and today showcase community-powered gorilla protection.'
      },
      {
        name: 'Nyungwe National Park & Canopy Walkway',
        lat: -2.48,
        lon: 29.21,
        kind: 'natural',
        state: 'Western',
        tagline: 'One of Africa’s oldest montane rainforests bridged by a thrilling 70-meter-high treetop walk',
        detail: 'UNESCO-inscribed Nyungwe safeguards 13 primate species—including troops of 400 Angola colobus monkeys—plus over 300 vibrant birds and rare forest orchids.'
      },
      {
        name: 'Lake Kivu & Rubavu Shores',
        lat: -1.70,
        lon: 29.26,
        kind: 'natural',
        state: 'Western',
        tagline: 'Sapphire Great Rift lake ringed by steep terraced coffee hills and sandy coves',
        detail: 'Along the scenic Congo Nile Trail, traditional singing fishers paddle three-hulled wooden boats across deep clear waters at twilight.'
      },
      {
        name: 'Akagera National Park',
        lat: -1.88,
        lon: 30.72,
        kind: 'wildlife',
        state: 'Eastern',
        tagline: 'Central Africa’s largest protected wetland-savanna park, home again to all Big Five wildlife',
        detail: 'Following remarkable community conservation, lions and black and white rhinoceroses once again roam Akagera’s papyrus lakes and rolling acacia woodlands.'
      },
      {
        name: 'King’s Palace Museum of Nyanza',
        lat: -2.35,
        lon: 29.75,
        kind: 'heritage',
        state: 'Southern',
        tagline: 'Domed woven-reed royal palace guarded by majestic long-horned Inyambo sacred cattle',
        detail: 'Reconstructed with exquisite traditional geometric reed-weaving, Nyanza’s palace celebrates royal Rwandan architecture alongside singers who serenely chant to regal lyre-horned Inyambo cows.'
      }
    ]
  },

  SC: {
    endonym: 'Sesel',
    romanizedEndonym: 'Sesel',
    biome: 'island',
    biomeLabel: 'Sculpted Pink-Granite Boulders & Coco-de-Mer Forests',
    languageFamily: 'Niger-Congo / Seychellois Creole',
    officialLanguage: 'Seselwa (Seychellois Creole), English & French (official)',
    indigenousLanguage: 'Seselwa (Kreol Seselwa — East African, Malagasy & French heritage)',
    musicRegion: 'east_south_african',
    musicTrackId: 'valiha_madagascar',
    scaleId: 'malagasy_valiha',
    instruments: [
      {
        id: 'moutya_drum',
        name: 'Moutya Frame Drum',
        family: 'Bonfire-Tuned Goatskin Frame Drum (Membranophone)',
        shortDesc: 'Seychelles’ UNESCO-inscribed coastal drum warmed beside crackling driftwood fires at dusk.',
        scholarNote: 'Inscribed by UNESCO in 2021, Moutya drummers tune taut goatskin frames beside beach bonfires, sparking slow, swaying call-and-response songs born of resilience and joy.',
        voiceType: 'djembe'
      },
      {
        id: 'zez_sc',
        name: 'Zez (Seychellois Stick-Zither)',
        family: 'Gourd-Resonated Stick-Zither (Chordophone)',
        shortDesc: 'A delicate single-string wooden zither tracing Seychelles’ ancestral link to East Africa.',
        scholarNote: 'Sharing direct lineage with the Tanzanian zeze and Comorian ndzendze, the traditional zez accompanies witty Creole proverbs and island storytelling.',
        voiceType: 'kora'
      },
      {
        id: 'creole_sega_guitar_sc',
        name: 'Creole Kanmtole & Sega Guitar',
        family: 'Six-Stringed Island Guitar (Chordophone)',
        shortDesc: 'Sunny fingerpicked guitar grooves floating across Victoria’s markets and Praslin beaches.',
        scholarNote: 'Combining East African rhythmic sway with festive kanmtole dance melodies, acoustic guitar anchors Seychelles’ contemporary Creole songwriting.',
        voiceType: 'guitar'
      }
    ],
    greeting: {
      native: 'Bonzour! Ki mannyer!',
      phraseNative: 'Bonzour! Byenveni Sesel, nou zoli pei kreol!',
      romanized: 'Bonzour! Byenveni Sesel, nou zoli pei kreol!',
      english: 'Good day! Welcome to Seychelles, our beautiful Creole homeland!',
      langTag: 'fr-SC',
      languageName: 'Seselwa (Seychellois Creole), English & French'
    },
    wonder: {
      animal: 'Aldabra Giant Tortoise (100,000+ Wild!) & Seychelles Black Parrot',
      dish: 'Grilled Red Snapper with Creole Ginger-Tomato Sauce, Octopus Curry & Sweet Ladob',
      landmark: 'Sculpted Granite Boulders of Anse Source d’Argent & Vallée de Mai',
      unesco: 'Vallée de Mai Ancient Palm Forest, Aldabra Atoll & UNESCO Moutya Heritage',
      festival: 'Festival Kreol in Victoria (World Capital of Creole Culture)',
      contribution: 'Earth’s heaviest plant seed (Coco de Mer), world’s first sovereign ocean-conservation “Blue Bonds,” and UNESCO Moutya dance',
      explorerFact: 'Seychelles’ ancient Vallée de Mai forest grows the Coco de Mer palm, whose giant double coconut is the heaviest seed in the entire plant kingdom—weighing up to 20 kilograms!',
      navigatorSummary: 'Scattered across 115 ancient pink-granite and raised-coral islands in the turquoise Indian Ocean, Seychelles protects over 50% of its land area and thrives as a proud leader in ocean conservation and Creole arts.',
      scholarNote: 'Seselwa (Seychellois Creole) holds full co-official status in parliament, education, and literature, weaving East African Bantu and Malagasy cultural roots with maritime French—celebrated every year in Victoria’s Festival Kreol and UNESCO Moutya drums.',
      flagStory: 'Five dynamic diagonal rays—blue (sky and ocean), yellow (sunshine), red (people and unity), white (social harmony), and green (lush nature)—fan upward to symbolize a young nation leaping forward.'
    },
    landmarks: [
      {
        name: 'Morne Seychellois National Park (Mahé)',
        lat: -4.64,
        lon: 55.44,
        kind: 'natural',
        state: 'Port Glaud',
        tagline: 'Emerald granite peaks rising 905 meters straight above cinnamon forests and coastal reefs',
        detail: 'Trails weave past carnivorous pitcher plants, mist-soaked cloud woods, and Copolia’s panoramic granite dome gazing down across Victoria and Sainte Anne Marine Park.'
      },
      {
        name: 'Victoria Clocktower & Sir Selwyn Clarke Market',
        lat: -4.62,
        lon: 55.45,
        kind: 'city',
        state: 'English River',
        tagline: 'World’s smallest national capital plaza alive with tropical spices, fish, and Creole art',
        detail: 'Anchored by its iconic silver 1903 miniature clocktower and colorful Hindu temple, Victoria welcomes visitors with fragrant vanilla pods, cinnamon bark, and island hospitality.'
      },
      {
        name: 'Vallée de Mai Ancient Palm Forest (Praslin)',
        lat: -4.33,
        lon: 55.74,
        kind: 'natural',
        state: 'Baie Sainte Anne',
        tagline: 'Prehistoric UNESCO palm cathedral where giant Coco de Mer palms and black parrots thrive',
        detail: 'Virtually unchanged since Gondwana drifted apart millions of years ago, towering 30-meter palm fronds rustle softly above endemic bronze geckos and tiny tree frogs.'
      },
      {
        name: 'Anse Source d’Argent (La Digue)',
        lat: -4.37,
        lon: 55.83,
        kind: 'natural',
        state: 'La Digue and Inner Islands',
        tagline: 'Surreal rose-tinted sculpted granite monoliths curving around shallow crystal lagoons',
        detail: 'Reached by bicycle past traditional ox-cart paths and vanilla plantations on tranquil La Digue, its weathered boulders rank among Earth’s most photographed coastlines.'
      },
      {
        name: 'Beau Vallon & Takamaka Granite Coves (Mahé)',
        lat: -4.77,
        lon: 55.50,
        kind: 'culture',
        state: 'Takamaka',
        tagline: 'Sun-warmed coastal bays alive with sunset Moutya drums and grilled-fish Creole markets',
        detail: 'From Mahé’s sweeping northern bay down to wild southern Takamaka coves, sheltered granite headlands frame turquoise swells and joyful evening beach gatherings.'
      }
    ]
  },

  SO: {
    endonym: 'Soomaaliya',
    romanizedEndonym: 'Soomaaliya',
    biome: 'desert',
    biomeLabel: 'Frankincense Escarpments, Savannahs & Longest Mainland Coast',
    languageFamily: 'Afro-Asiatic (Cushitic)',
    officialLanguage: 'Somali & Arabic (official)',
    indigenousLanguage: 'Somali (Maxaa Tiri & Maay)',
    musicRegion: 'east_south_african',
    musicTrackId: 'krar_ethiopia',
    scaleId: 'ethiopian_qenet',
    instruments: [
      {
        id: 'kaban_so',
        name: 'Kaban (Somali Oud)',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'The expressive singing lute driving Somalia’s golden-age qaraami and Mogadishu grooves.',
        scholarNote: 'Tuned to shimmering pentatonic Somali scales, the kaban oud weaves buoyant, syncopated melodies celebrated by legendary ensembles like Waaberi and Dur-Dur Band.',
        voiceType: 'oud'
      },
      {
        id: 'shareero_so',
        name: 'Shareero (Somali Bowl Lyre)',
        family: 'Five-Stringed Lyre (Chordophone)',
        shortDesc: 'A crisp pentatonic lyre accompanying festive coastal dhaanto and traditional ballads.',
        scholarNote: 'Relating the Horn of Africa to ancient Red Sea and Nile lyre traditions, the shareero resonates with bright rhythmic strumming beneath poetic Somali verse.',
        voiceType: 'kora'
      },
      {
        id: 'durbaan_so',
        name: 'Durbaan & Sacab',
        family: 'Double-Headed Drum & Syncopated Clapping (Membranophone)',
        shortDesc: 'Resonant ceremonial drums paired with crisp communal hand-clapping in festive dances.',
        scholarNote: 'In exuberant dhaanto and Benadir shirib circles, tightly interlocked sacab clapping and durbaan beats propel improvised couplets by master oral poets.',
        voiceType: 'darbuka'
      }
    ],
    greeting: {
      native: 'As-salaamu calaykum!',
      phraseNative: 'As-salaamu calaykum! Kusoo dhowow Soomaaliya, dalka gabayga!',
      romanized: 'As-salaamu calaykum! Kusoo dhowow Soomaaliya, dalka gabayga!',
      english: 'Peace be upon you! Welcome to Somalia, land of poetry!',
      langTag: 'so-SO',
      languageName: 'Somali & Arabic'
    },
    wonder: {
      animal: 'Somali Wild Ass, Dibatag Antelope & Indian Ocean Dugong',
      dish: 'Bariis Iskukaris Spiced Rice with Sweet Banana, Suqaar & Cardamom Xalwo',
      landmark: '5,000-Year-Old Laas Geel Cave Paintings & Historic Benadir Coast',
      unesco: 'Neolithic Rock Art of Laas Geel & Ancient Maritime Heritage of Mogadishu and Zeila',
      festival: 'Hargeysa International Book Fair & Dabshid (Somali Solar New Year Fire Festival)',
      contribution: '“Nation of Poets” alliterative gabay verse, ancient incense trade of Land of Punt (frankincense & myrrh), and Somali golden-age funk-oud',
      explorerFact: 'Somalia is affectionately called the “Nation of Poets” because structured alliterative poetry (gabay) settles debates, teaches history, and celebrates life—and its coastline is the longest of any mainland African nation!',
      navigatorSummary: 'Curving like a horn along 3,333 kilometers of turquoise Gulf of Aden and Indian Ocean waters, Somalia blends ancient frankincense mountain escarpments, vivid 5,000-year-old cave art, and millennia-old maritime Benadir architecture.',
      scholarNote: 'Somali—a major Cushitic language of the Afro-Asiatic family—possesses one of the world’s richest oral poetic meters (gabay, geeraar, buraanbur), historically transcribed in both Osmaniya script and modern Latin orthography alongside luminous pentatonic kaban music.',
      flagStory: 'Radiant azure blue honors the clear skies and Indian Ocean framing a pure white five-pointed Star of Unity representing the historic Somali cultural regions.'
    },
    landmarks: [
      {
        name: 'Laas Geel Neolithic Cave Paintings',
        lat: 9.78,
        lon: 44.44,
        kind: 'heritage',
        state: 'Somaliland',
        tagline: 'Remarkably vivid 5,000-year-old granite rock shelters painted with ceremonial cattle and herders',
        detail: 'Sheltered inside dramatic ochre granite alcoves northeast of Hargeisa, Laas Geel’s jewel-bright red, white, and yellow murals preserve some of Africa’s earliest pastoral art.'
      },
      {
        name: 'Shangani Old Quarter & Lido Beach (Mogadishu)',
        lat: 2.04,
        lon: 45.34,
        kind: 'city',
        state: 'Banaadir',
        tagline: 'Millennium-old coral-stone Arba’a Rukun Mosque beside curving turquoise Indian Ocean surf',
        detail: 'Famous in medieval accounts by Ibn Battuta for fine handwoven textiles and welcoming stone mansions, Mogadishu’s waterfront blends ancient arches with lively tea-house poetry.'
      },
      {
        name: 'Daallo Escarpment & Cal Madow Forest',
        lat: 10.78,
        lon: 47.30,
        kind: 'natural',
        state: 'Somaliland',
        tagline: '2,000-meter misty cliff forest where wild frankincense, myrrh, and giant junipers flourish',
        detail: 'Standing at the dramatic limestone brink near Mount Shimbiris, travelers gaze straight down from cool cedar-scented clouds to the shimmering blue Gulf of Aden.'
      },
      {
        name: 'Historic Port of Berbera',
        lat: 10.44,
        lon: 45.01,
        kind: 'heritage',
        state: 'Somaliland',
        tagline: 'Ancient Red Sea-corridor caravan harbor prized for millennia as a gateway of frankincense',
        detail: 'Whitewashed Ottoman-and-Benadir coral facades overlook golden beaches and lively coastal fish markets along the sheltered natural harbor.'
      },
      {
        name: 'Kismayo & Goobweyn River Mouth',
        lat: -0.36,
        lon: 42.55,
        kind: 'natural',
        state: 'Jubbada Hoose',
        tagline: 'Lush southern meeting point where the ochre Jubba River sweeps into the turquoise Indian Ocean',
        detail: 'Flanked by coral islets of the Bajuni Archipelago and mango orchards, southern Somalia’s coastal dunes shimmer where freshwater meets ocean surf.'
      }
    ]
  },

  SS: {
    endonym: 'South Sudan',
    romanizedEndonym: 'South Sudan',
    biome: 'savanna',
    biomeLabel: 'Vast Sudd Wetlands, Boma Savanna & Imatong Peaks',
    languageFamily: 'Nilo-Saharan (Nilotic)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Dinka (Thuɔŋjäŋ), Nuer (Thok Naath), Bari, Zande, Shilluk & Juba Arabic',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'thom_lyre_ss',
        name: 'Thom (Dinka & Nuer Lyre)',
        family: 'Five-Stringed Bowl Lyre (Chordophone)',
        shortDesc: 'A bright Nilotic cattle-camp lyre plucking proud pentatonic praise songs beside the White Nile.',
        scholarNote: 'Played across Dinka, Nuer, and Shilluk communities, the thom accompanies celebratory ox-songs (diit) honoring heritage, courage, and seasonal river migrations.',
        voiceType: 'kora'
      },
      {
        id: 'kundi_harp_ss',
        name: 'Kundi (Zande Arched Harp)',
        family: 'Five-Stringed Bowed-Neck Harp (Chordophone)',
        shortDesc: 'Equatoria’s intricately carved five-string wooden harp singing gentle evening folk fables.',
        scholarNote: 'In Western Equatoria, Zande harpists pair intimate pentatonic arpeggios with vivid moral parables and lyrical choral refrains.',
        voiceType: 'harp'
      },
      {
        id: 'lor_kang_drum_ss',
        name: 'Lor & Kang Ceremonial Drums',
        family: 'Tall Goblet & Double-Headed Drums (Membranophone)',
        shortDesc: 'Deep, ringing White Nile drums energizing high-leaping community circle dances.',
        scholarNote: 'Paired with carved antelope horns (kang) and iron ankle rattles, Nilotic and Bari drum ensembles drive soaring antiphonal singing across Bahr el Ghazal and Equatoria.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Salam aleikum! Yin bɛn! Do puro!',
      phraseNative: 'Salam aleikum! Yin bɛn! Do puro! Yin a bɔ̈ South Sudan, piny de Kïïr ku Sudd!',
      romanized: 'Salam aleikum! Yin ben! Do puro! Yin a bo South Sudan, piny de Kiir ku Sudd!',
      english: 'Peace and warm greetings in Juba Arabic, Dinka, and Bari! Welcome to South Sudan, land of the Nile and the Sudd!',
      langTag: 'en-SS',
      languageName: 'Dinka, Nuer, Bari, Juba Arabic & English'
    },
    wonder: {
      animal: 'White-eared Kob Antelope (Great Migration) & Prehistoric Shoebill Stork',
      dish: 'Kisra Fermented Sorghum Flatbread with Kombo Peanut-Spinach Stew & Nile Perch',
      landmark: 'Vast Sudd Wetlands of the White Nile & Boma-Badingilo Plains',
      unesco: 'The Sudd Wetland Sanctuary & Great Boma-Badingilo Wildlife Migration',
      festival: 'South Sudan Independence Day (July 9) & Equatoria-Nilotic Peace Wrestling & Dance Gatherings',
      contribution: 'Earth’s largest terrestrial mammal migration (6 million+ antelopes in Boma-Badingilo), the Sudd wetland filter of the White Nile, and vibrant Nilotic choral poetry',
      explorerFact: 'South Sudan is the world’s youngest sovereign nation (independent in 2011)—and aerial surveys revealed up to SIX MILLION antelopes sweeping across its Boma-Badingilo savannas in the biggest land-mammal migration on Earth!',
      navigatorSummary: 'Watered by the immense emerald papyrus maze of the Sudd along the White Nile and crowned in the south by cool 3,187-meter Imatong Mountains, South Sudan unites more than 60 resilient Nilotic, Central Sudanic, and Bantu peoples.',
      scholarNote: 'South Sudan is a heartland of Nilo-Saharan Nilotic languages—led by Dinka (Thuɔŋjäŋ), Nuer (Thok Naath), Shilluk, and Bari—bridged in urban centers by melodic Juba Arabic; its acoustic traditions shine in Nilotic choral dances, thom lyres, and Zande kundi harps.',
      flagStory: 'Black (the people), red (courage in liberation), and green (fertile land) bands separated by white peace stripes meet a blue hoist triangle holding the golden Star of Bethlehem guiding unity.'
    },
    landmarks: [
      {
        name: 'The Sudd Great Wetlands',
        lat: 7.80,
        lon: 30.60,
        kind: 'natural',
        state: 'Jonglei',
        tagline: 'One of Earth’s largest freshwater swamps, fanning the White Nile into floating papyrus islands',
        detail: 'Expanding to over 50,000 square kilometers in the rainy season, this emerald wetland paradise shelters elusive shoebill storks, Nile lechwe antelopes, and centuries-old fishing camps.'
      },
      {
        name: 'Boma National Park',
        lat: 6.15,
        lon: 34.05,
        kind: 'wildlife',
        state: 'Jonglei',
        tagline: 'Vast eastern savanna theater of millions of migrating white-eared kob and tiang antelopes',
        detail: 'Alongside Badingilo, Boma forms an awe-inspiring wildlife corridor stretching to the Ethiopian plateau—one of Africa’s last truly wild savanna expanses.'
      },
      {
        name: 'Badingilo National Park',
        lat: 5.25,
        lon: 32.10,
        kind: 'wildlife',
        state: 'Central Equatoria',
        tagline: 'Seasonal floodplains hosting giant antelope herds, Nubian giraffes, and wild painted dogs',
        detail: 'Just northeast of Juba, open grasslands turn lush green each spring as colossal herds thunder northward toward the Sudd wetlands.'
      },
      {
        name: 'Mount Kinyeti (Imatong Mountains)',
        lat: 3.95,
        lon: 32.91,
        kind: 'natural',
        state: 'Eastern Equatoria',
        tagline: 'South Sudan’s highest peak (3,187 m), wrapped in cool mountain bamboo and cedar forests',
        detail: 'Rising abruptly above southern Equatoria’s plains, the Imatong massif feeds sparkling highland streams and harbors endemic butterflies and colobus monkeys.'
      },
      {
        name: 'Juba White Nile Waterfront & Mount Kujur',
        lat: 4.85,
        lon: 31.59,
        kind: 'city',
        state: 'Central Equatoria',
        tagline: 'Bustling riverside capital framed by forested granite hills along the broad Bahr al-Jabal',
        detail: 'Sunset gathers families along leafy White Nile terraces, vibrant Konyo-Konyo markets, and lively cultural arenas celebrating traditional Nilotic wrestling and music.'
      }
    ]
  },

  TZ: {
    endonym: 'Tanzania',
    romanizedEndonym: 'Tanzania',
    biome: 'savanna',
    biomeLabel: 'Serengeti Plains, Kilimanjaro Glaciers & Spice Islands',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Kiswahili & English (official)',
    indigenousLanguage: 'Kiswahili, Sukuma, Chagga, Haya, Nyamwezi & Maasai (Nilotic)',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'zeze_tz',
        name: 'Zeze (Gogo Bowed Fiddle)',
        family: 'Spike Fiddle / Stick-Zither (Chordophone)',
        shortDesc: 'Central Tanzania’s soulful gourd-backed fiddle singing lyrical Wagogo folk melodies.',
        scholarNote: 'Whether bowed like a two-string spike fiddle in Dodoma’s Wagogo ensembles (celebrated by Hukwe Zawose) or plucked along the coast, the zeze bridges vocal inflection and rhythmic pulse.',
        voiceType: 'erhu'
      },
      {
        id: 'taarab_oud_tz',
        name: 'Zanzibar Taarab Oud',
        family: 'Fretless Plucked Lute (Chordophone)',
        shortDesc: 'The ornate coastal lute anchoring Stone Town’s shimmering Swahili taarab orchestras.',
        scholarNote: 'In Zanzibar’s legendary Culture Musical Club, Arabic-derived oud and qanun intertwine with violins, coastal percussion, and witty Kiswahili poetry under Indian Ocean trade winds.',
        voiceType: 'oud'
      },
      {
        id: 'ngoma_tz',
        name: 'Ngoma & Marimba Drums',
        family: 'East African Ceremonial Drums (Membranophone)',
        shortDesc: 'Resonant wooden ngoma ensembles powering Sukuma, Makonde, and Swahili harvest dances.',
        scholarNote: 'Across more than 120 Tanzanian communities, ngoma means drum, dance, and social gathering all at once—accompanied by Wagogo ilimba thumb pianos and coastal chakacha rhythms.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Habari! Karibu Tanzania!',
      phraseNative: 'Habari za leo! Karibu sana Tanzania, nchi ya Kilimanjaro na Serengeti!',
      romanized: 'Habari za leo! Karibu sana Tanzania!',
      english: 'How is your day? Warmest welcome to Tanzania, land of Kilimanjaro and Serengeti!',
      langTag: 'sw-TZ',
      languageName: 'Kiswahili & English'
    },
    wonder: {
      animal: 'African Lion, Black Rhinoceros & Chimpanzee (Gombe)',
      dish: 'Zanzibar Urojo Tangy Soup, Clove-Spiced Pilau & Sweet Coconut Mahamri',
      landmark: 'Mount Kilimanjaro & Ngorongoro Volcanic Crater',
      unesco: 'Serengeti Park, Kilimanjaro, Ngorongoro Conservation Area, Stone Town of Zanzibar & Kilwa Kisiwani',
      festival: 'Sauti za Busara Pan-African Music Festival (Zanzibar) & Bagamoyo Arts Festival',
      contribution: 'Olduvai Gorge human-origins fossils, Kiswahili literary poetry (Shaaban Robert), Tingatinga enamel painting, and Jane Goodall’s Gombe chimpanzee research',
      explorerFact: 'Mount Kilimanjaro in Tanzania rises 5,895 meters tall right near the equator—so climbers hike through lush rainforest, alpine desert, and all the way up to sparkling glaciers in one journey!',
      navigatorSummary: 'Home to Africa’s tallest mountain, the wildlife amphitheater of Ngorongoro Crater, the endless Serengeti plains, and the clove-scented coral-stone alleys of Zanzibar, Tanzania unites over 120 communities in peaceful Kiswahili kinship.',
      scholarNote: 'Kiswahili—a major Niger-Congo Bantu language enriched by centuries of Indian Ocean maritime exchange—serves as Tanzania’s proud national tongue alongside remarkable diversity including Nilotic Maasai and click-consonant Hadza; its music shines from Wagogo zeze and ilimba to Zanzibar’s Sauti za Busara taarab.',
      flagStory: 'A bold diagonal black stripe (the people) edged in golden yellow (mineral riches) divides lush green (fertile plains) from azure blue (the Indian Ocean and Africa’s Great Lakes).'
    },
    landmarks: [
      {
        name: 'Mount Kilimanjaro',
        lat: -3.07,
        lon: 37.35,
        kind: 'natural',
        state: 'Kilimanjaro',
        tagline: 'Africa’s tallest summit (5,895 m) and Earth’s highest freestanding volcanic mountain',
        detail: 'Towering above lush Chagga coffee and banana farms, snow-crowned Uhuru Peak encompasses five distinct ecological zones from tropical jungle to arctic summit ice.'
      },
      {
        name: 'Serengeti National Park',
        lat: -2.33,
        lon: 34.83,
        kind: 'wildlife',
        state: 'Mara',
        tagline: '“Endless Plains” hosting two million migrating wildebeest, zebras, and gazelles year-round',
        detail: 'Granite kopje outcrops dot golden grasslands where lions, leopards, cheetahs, and massive herds sustain one of Earth’s oldest intact ecosystems.'
      },
      {
        name: 'Ngorongoro Volcanic Crater',
        lat: -3.16,
        lon: 35.59,
        kind: 'natural',
        state: 'Arusha',
        tagline: 'World’s largest intact volcanic caldera cradling a 260 km² natural wildlife amphitheater',
        detail: 'Surrounded by 600-meter emerald crater walls, soda lakes, acacia groves, and springs shelter endangered black rhinos, flamingos, and Maasai pastoral communities.'
      },
      {
        name: 'Stone Town of Zanzibar',
        lat: -6.16,
        lon: 39.19,
        kind: 'heritage',
        state: 'Zanzibar Urban/West',
        tagline: 'Labyrinthine Swahili coral-stone port famed for brass-studded carved doors and spice markets',
        detail: 'At dusk, Forodhani Gardens comes alive with sizzling seafood skewers and taarab melodies drifting out from the centuries-old Old Fort.'
      },
      {
        name: 'Olduvai Gorge (Cradle of Humankind)',
        lat: -2.99,
        lon: 35.35,
        kind: 'heritage',
        state: 'Arusha',
        tagline: 'Steep Rift Valley ravine preserving 2-million-year-old human ancestor fossils and footprints',
        detail: 'Mary and Louis Leakey’s landmark discoveries here—and the 3.6-million-year-old upright footprints at nearby Laetoli—transformed humanity’s understanding of our shared African origins.'
      },
      {
        name: 'Mahale Mountains National Park',
        lat: -6.17,
        lon: 29.83,
        kind: 'wildlife',
        state: 'Kigoma',
        tagline: 'Misty jungle peaks plunging straight to white sandy beaches of crystal-clear Lake Tanganyika',
        detail: 'Accessible only by boat or small aircraft, Mahale shelters nearly a thousand wild chimpanzees alongside 250+ dazzling endemic lake fish.'
      }
    ]
  },

  UG: {
    endonym: 'Uganda',
    romanizedEndonym: 'Uganda',
    biome: 'savanna',
    biomeLabel: 'Source of the Nile, Rwenzori Glaciers & Bwindi Cloud Forest',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'English & Kiswahili (official)',
    indigenousLanguage: 'Luganda, Runyankole-Rukiga, Lusoga, Acholi (Nilotic) & Ateso (Nilotic)',
    musicRegion: 'east_south_african',
    musicTrackId: 'east_african_ngoma',
    scaleId: 'east_african_lyre',
    instruments: [
      {
        id: 'endongo_adungu',
        name: 'Endongo & Adungu',
        family: 'Bowl Lyre & Arched Bow-Harp (Chordophone)',
        shortDesc: 'Baganda’s lively eight-string bowl lyre and northern Uganda’s golden-toned arched harp.',
        scholarNote: 'Played in harmonized consorts from soprano to bass by Alur ensembles in West Nile, the adungu arched harp complements central Uganda’s crisp, rhythmic endongo lyre.',
        voiceType: 'kora'
      },
      {
        id: 'amadinda_ug',
        name: 'Amadinda Log Xylophone',
        family: 'Interlocking Royal Log Xylophone (Idiophone)',
        shortDesc: 'A monumental banana-trunk xylophone played face-to-face at blistering interlocking speeds.',
        scholarNote: 'At the Buganda royal court, two to three virtuosos strike twelve heavy wooden keys in alternating hockets so fast that phantom third “inherent melodies” float acoustically into the air.',
        voiceType: 'marimba'
      },
      {
        id: 'engalabi_ngoma_ug',
        name: 'Engalabi & Ngoma Drums',
        family: 'Tall Lizard-Skin & Royal Drums (Membranophone)',
        shortDesc: 'Slender tall engalabi drums driving hip-swaying Bakisimba and joyful Acholi Bwola dances.',
        scholarNote: 'Paired with resonant bowed endingidi tube fiddles and hollow-cane flutes, Ugandan drum batteries unite over 50 Bantu and Nilotic dance traditions.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Oli otya! Gyebale ko!',
      phraseNative: 'Oli otya! Tukwaniriza mu Uganda, ekkula ly’Afirika!',
      romanized: 'Oli otya! Tukwaniriza mu Uganda!',
      english: 'How are you! Warm welcome to Uganda, Pearl of Africa!',
      langTag: 'en-UG',
      languageName: 'Luganda, Kiswahili & English'
    },
    wonder: {
      animal: 'Grey Crowned Crane (National Bird), Mountain Gorilla & Shoebill Stork',
      dish: 'Steamed Matooke Plantains in Peanut Luwombo Sauce & Street-Food Rolex Wrap',
      landmark: 'Bwindi Impenetrable Forest & Murchison Falls on the Nile',
      unesco: 'Bwindi Impenetrable Forest, Rwenzori Mountains, Kasubi Tombs & UNESCO Barkcloth Craft',
      festival: 'Nyege Nyege International Music Festival (Jinja) & Buganda Royal Heritage Days',
      contribution: 'UNESCO-inscribed olubugo fig-tree barkcloth textiles, acoustic miracle of interlocking amadinda xylophones, and protecting over half the world’s mountain gorillas',
      explorerFact: 'At Uganda’s Murchison Falls, the entire mighty Nile River squeezes through a narrow rock cleft just 7 meters wide before exploding 43 meters downward in a permanent rainbow roar!',
      navigatorSummary: 'Crowned by the equatorial glaciers of the Rwenzori “Mountains of the Moon” and cradling Lake Victoria’s northern shore where the Nile begins its journey, Uganda (“Pearl of Africa”) bursts with over 1,070 bird species and warm hospitality.',
      scholarNote: 'Uganda bridges southern Niger-Congo Bantu kingdoms (Buganda, Bunyoro, Ankole, Busoga) and northern Nilotic communities (Acholi, Langi, Iteso, Alur), celebrated ethnomusicologically for Buganda’s mathematical amadinda hocketing and Alur adungu harp orchestras.',
      flagStory: 'Six alternating horizontal stripes of black (the African people), yellow (equatorial sunshine), and red (brotherhood) frame a white central disc showcasing Uganda’s graceful Grey Crowned Crane.'
    },
    landmarks: [
      {
        name: 'Bwindi Impenetrable National Park',
        lat: -1.05,
        lon: 29.69,
        kind: 'wildlife',
        state: 'Kanungu',
        tagline: '25,000-year-old misty rainforest home to nearly half of Earth’s remaining mountain gorillas',
        detail: 'Steep bamboo-and-fern valleys shelter over 450 mountain gorillas, 350 bird species, and cultural heritage trails led by indigenous Batwa forest elders.'
      },
      {
        name: 'Murchison Falls National Park',
        lat: 2.28,
        lon: 31.68,
        kind: 'natural',
        state: 'Masindi',
        tagline: 'Thunderous 7-meter-wide chasm where the Victoria Nile explodes downward toward Lake Albert',
        detail: 'Boat cruises glide past pods of hippos, Rothschild’s giraffes, elephants, and basking crocodiles right up to the misty base of the roaring waterfall.'
      },
      {
        name: 'Rwenzori Mountains (“Mountains of the Moon”)',
        lat: 0.38,
        lon: 29.87,
        kind: 'natural',
        state: 'Kasese',
        tagline: 'Africa’s third-highest peak (Margherita Peak, 5,109 m) draped in surreal giant groundsels and ice',
        detail: 'Mythologized by ancient Greek geographer Ptolemy, these non-volcanic block mountains host glowing alpine glaciers and lush moss-wrapped equatorial valleys.'
      },
      {
        name: 'Source of the White Nile (Jinja)',
        lat: 0.42,
        lon: 33.20,
        kind: 'natural',
        state: 'Jinja',
        tagline: 'Historic outflow where Lake Victoria pours northward to launch the world’s longest river',
        detail: 'Surrounded by lush emerald islands, whitewater rapids, and lively music studios, Jinja celebrates both Nile adventure and Uganda’s creative youth culture.'
      },
      {
        name: 'Queen Elizabeth Park & Kazinga Channel',
        lat: -0.20,
        lon: 29.90,
        kind: 'wildlife',
        state: 'Kasese',
        tagline: 'Tree-climbing lions of Ishasha and a natural wildlife channel linking Lakes Edward and George',
        detail: 'Crater lakes, fig-shaded savannas, and hippo-packed riverbanks make this scenic western reserve one of East Africa’s most biodiverse parks.'
      },
      {
        name: 'Kasubi Royal Tombs of Buganda',
        lat: 0.33,
        lon: 32.55,
        kind: 'heritage',
        state: 'Kampala',
        tagline: 'Monumental domed thatched Muzibu Azaala Mpanga architectural masterpiece in Kampala',
        detail: 'Crafted from woven reeds, palm poles, and sacred fig barkcloth without a single metal nail, this UNESCO spiritual site honors four Kabakas (kings) of Buganda.'
      }
    ]
  },

  // ========================== SOUTHERN AFRICA (9) ==========================
  BW: {
    endonym: 'Botswana',
    romanizedEndonym: 'Botswana',
    biome: 'savanna',
    biomeLabel: 'Okavango Inland Delta & Kalahari Salt Pans',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'English & Setswana (official/national)',
    indigenousLanguage: 'Setswana, Ikalanga, Shekgalagari & Ju|’hoan (Khoe-San)',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'segaba_bw',
        name: 'Segaba',
        family: 'Single-String Bowed Trough-Zither (Chordophone)',
        shortDesc: 'Botswana’s soulful carved wooden bowed zither played under starry Kalahari skies.',
        scholarNote: 'Fitted with a tin resonator at one end and played with a short horsehair bow, the segaba weaves plaintive pentatonic and hexatonic cattle-post melodies.',
        voiceType: 'erhu'
      },
      {
        id: 'setinkane_bw',
        name: 'Setinkane',
        family: 'Tswana Plucked Thumb Piano (Idiophone)',
        shortDesc: 'A crisp iron-tined lamellophone chiming softly through tranquil village evenings.',
        scholarNote: 'Sharing deep Southern African lineage with the Shona mbira, the setinkane interlocks sparkling thumb patterns with traditional Tswana praise poetry.',
        voiceType: 'mbira'
      },
      {
        id: 'moropa_bw',
        name: 'Moropa & Matlhowa',
        family: 'Hand Drum & Cocoon Ankle Rattles (Membranophone)',
        shortDesc: 'Resonant Tswana drums paired with whispering moth-cocoon ankle shakers during tsutsube dances.',
        scholarNote: 'Alongside soaring unaccompanied four-part Tswana choral music (dikhwaere), rhythmic clapping and moropa drumming anchor harvest and rain-welcoming rituals.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Dumela! Pula!',
      phraseNative: 'Dumela! O amogelesegile mo Botswana, lefatshe la pula le kagiso!',
      romanized: 'Dumela! O amogelesegile mo Botswana, lefatshe la pula le kagiso!',
      english: 'Hello! Welcome to Botswana, land of rain and peace!',
      langTag: 'en-BW',
      languageName: 'Setswana & English'
    },
    wonder: {
      animal: 'African Bush Elephant (World’s Largest Herd) & Kalahari Meerkat',
      dish: 'Seswaa Slow-Shredded Feast Beef with Bogobe Sorghum Porridge & Morogo Greens',
      landmark: 'Okavango Inland River Delta & Makgadikgadi Salt Pans',
      unesco: 'Okavango Delta (1,000th UNESCO World Heritage Site) & Tsodilo Rock-Art Hills',
      festival: 'Domboshaba Cultural Festival & Kuru San Dance Festival (D’Kar)',
      contribution: 'Global gold standard for low-impact wildlife conservation (~40% protected land), woven Etsha palm basketry, and “Pula” democratic harmony',
      explorerFact: 'Instead of flowing into the ocean, the Okavango River pours straight into Botswana’s Kalahari Desert—creating a sparkling emerald maze of lily-pad lagoons that shelters Africa’s largest elephant herds!',
      navigatorSummary: 'Balancing the boundless red-gold Kalahari with the miraculous crystal channels of the Okavango Delta, Botswana shines as one of Africa’s most peaceful democracies and wildest ecological sanctuaries.',
      scholarNote: 'Setswana (a Niger-Congo Bantu language) unites Botswana alongside Ikalanga and ancient Khoe-San click languages like Ju|’hoan; Botswana’s Tsodilo Hills preserve 4,500+ rock paintings spanning over 20,000 years of continuous human reverence.',
      flagStory: 'Pale sky-blue celebrates life-giving rain (“Pula!”—also the national motto and currency), bisected horizontally by a bold black stripe rimmed in pure white for racial harmony and unity.'
    },
    landmarks: [
      {
        name: 'Okavango Inland Delta',
        lat: -19.25,
        lon: 22.90,
        kind: 'natural',
        state: 'North-West',
        tagline: 'Earth’s largest inland delta—a shimmering desert oasis explored by silent mokoro canoes',
        detail: 'Inscribed as UNESCO’s landmark 1,000th World Heritage Site, seasonal floodwaters from Angola fan across Kalahari sands into lotus channels alive with elephants, hippos, and painted dogs.'
      },
      {
        name: 'Tsodilo Hills (“Louvre of the Desert”)',
        lat: -18.75,
        lon: 21.74,
        kind: 'heritage',
        state: 'North-West',
        tagline: 'Four sacred quartzite monoliths adorned with over 4,500 ancient San and Bantu rock paintings',
        detail: 'Rising abruptly from flat Kalahari scrub, Tsodilo’s cliff galleries depict rhinos, eland, and geometric symbols treasured by San elders as the ancestral birthplace of humanity.'
      },
      {
        name: 'Makgadikgadi Salt Pans',
        lat: -20.72,
        lon: 25.55,
        kind: 'natural',
        state: 'Central',
        tagline: 'Blinding silver-white prehistoric mega-lake bed studded with ancient baobabs on Kubu Island',
        detail: 'During dry winters the flat horizon curves visibly against the sky; after summer rains, hundreds of thousands of pink flamingos and migrating zebras transform the pans overnight.'
      },
      {
        name: 'Chobe Riverfront National Park',
        lat: -17.83,
        lon: 25.10,
        kind: 'wildlife',
        state: 'North-West',
        tagline: 'Lush riverbanks boasting the highest concentration of African elephants on the continent',
        detail: 'Every sunny afternoon, hundreds of elephants wade and swim across the Chobe River to graze on emerald floodplain islands alongside Cape buffalo and crimson carmine bee-eaters.'
      },
      {
        name: 'Central Kalahari Game Reserve (Deception Valley)',
        lat: -21.45,
        lon: 23.80,
        kind: 'wildlife',
        state: 'Ghanzi',
        tagline: 'Immense starlit desert wilderness of black-maned Kalahari lions, gemsbok, and ancient dunes',
        detail: 'Larger than Switzerland, this quiet fossil-river basin turns into a carpet of wildflower grass after summer rainstorms.'
      }
    ]
  },

  SZ: {
    endonym: 'eSwatini',
    romanizedEndonym: 'eSwatini',
    biome: 'savanna',
    biomeLabel: 'Sibebe Granite Domes, Cloud Highlands & Lowveld Bush',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'siSwati & English (official)',
    indigenousLanguage: 'siSwati (Swazi)',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'makhweyane',
        name: 'Makhweyane',
        family: 'Braced Gourd Musical Bow (Chordophone)',
        shortDesc: 'Eswatini’s graceful divided-string calabash bow singing delicate harmonic melodies.',
        scholarNote: 'A cord ties the bowstring to a hollow calabash gourd near center, splitting it into two fundamental pitches whose singing overtones are sculpted against the chest.',
        voiceType: 'kora'
      },
      {
        id: 'sitolotolo_sz',
        name: 'Sitolotolo & Mbira',
        family: 'Lamellophone & Mouth Resonator (Idiophone)',
        shortDesc: 'Intimate shimmering tones accompanying pastoral Swazi walking songs and evening tales.',
        scholarNote: 'Alongside traditional wooden umkhuze flutes and choral polyphony, delicate idiophones weave luminous counter-lines through Swazi folk repertoire.',
        voiceType: 'mbira'
      },
      {
        id: 'ingungu_sz',
        name: 'Ingungu & Sibhaca Percussion',
        family: 'Friction & Ceremonial Hand Drums (Membranophone)',
        shortDesc: 'Earth-shaking foot-stamping rhythms and resonant drums fueling high-kicking Sibhaca dance.',
        scholarNote: 'Combined with booming choral chants and rattling ankle pods, Swazi percussion powers both royal Incwala pageantry and contemporary Bushfire festival collaborations.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Sawubona! Wemukelekile eSwatini!',
      phraseNative: 'Sawubona! Wemukelekile eSwatini, live lemandla nemasiko!',
      romanized: 'Sawubona! Wemukelekile eSwatini, live lemandla nemasiko!',
      english: 'I see you! Welcome to Eswatini, land of strength and heritage!',
      langTag: 'en-SZ',
      languageName: 'siSwati & English'
    },
    wonder: {
      animal: 'Black & White Rhinoceros (Hlane Sanctuary) & Purple-crested Turaco',
      dish: 'Sishwala Thick Maize Porridge, Roasted Corn & Creamy Emasi Fermented Milk',
      landmark: 'Sibebe Granite Dome & 43,000-Year-Old Ngwenya Mine',
      unesco: 'Ngwenya Ancient Iron-Ochre Mine (World’s Oldest Known Mine)',
      festival: 'MTN Bushfire International Arts Festival (Malkerns) & Umhlanga Reed Dance',
      contribution: 'Earth’s oldest known mine (Ngwenya specularite ochre, 43,000 BCE), artisanal Ngwenya recycled-glass artistry, and Africa’s beloved Bushfire music festival',
      explorerFact: 'Eswatini’s Ngwenya Mine is the oldest known mine in human history—early humans began digging glittering red-and-silver iron pigment there over 43,000 years ago—right beside massive granite Sibebe Rock!',
      navigatorSummary: 'Cradled between South Africa and Mozambique, compact Eswatini packs misty pine highveld, Africa’s largest exposed granite dome, rhino-rich lowveld bush, and joyful artisan glass and weaving studios.',
      scholarNote: 'siSwati—a tonal Nguni branch of Niger-Congo Bantu closely allied with isiZulu—unifies Eswatini’s living traditions, from the delicately resonant makhweyane gourd bow and Sibhaca dance to Malkerns Valley’s renowned Bushfire creative hub.',
      flagStory: 'Deep blue (peace and stability), gold (mineral wealth), and crimson (historic courage) frame a traditional Nguni black-and-white oxhide shield with spears and royal blue turaco feathers.'
    },
    landmarks: [
      {
        name: 'Sibebe Rock Granite Dome',
        lat: -26.27,
        lon: 31.19,
        kind: 'natural',
        state: 'Hhohho',
        tagline: 'World’s largest exposed granite pluton dome rising dramatically above the Mbuluzi Valley',
        detail: 'Three billion years old and even larger than Australia’s Uluru in granite expanse, Sibebe’s smooth streaked rock slopes hide caves, cascading pools, and sweeping highland vistas.'
      },
      {
        name: 'Ngwenya Ancient Iron-Ochre Mine',
        lat: -26.20,
        lon: 31.03,
        kind: 'heritage',
        state: 'Hhohho',
        tagline: '43,000-year-old Paleolithic pigment quarry—the oldest known mine in human history',
        detail: 'Stone Age miners extracted sparkling crimson hematite and glittery specularite from Lion Cavern here tens of millennia ago for early human ceremonial art.'
      },
      {
        name: 'Mlilwane Wildlife Sanctuary',
        lat: -26.48,
        lon: 31.19,
        kind: 'wildlife',
        state: 'Manzini',
        tagline: 'Pioneering predator-free Ezulwini Valley sanctuary where visitors cycle right beside zebras',
        detail: 'Eswatini’s oldest protected reserve pairs iconic beehive huts and Execution Rock hiking trails with close-up views of hippos, blesbok, and warthogs.'
      },
      {
        name: 'Hlane Royal National Park',
        lat: -26.26,
        lon: 31.88,
        kind: 'wildlife',
        state: 'Lubombo',
        tagline: 'Ancient knobthorn-acacia lowveld guarding Eswatini’s prized white rhinos, elephants, and lions',
        detail: 'Named “Wilderness” by King Sobhuza II, Hlane shelters Africa’s highest nesting density of majestic white-backed vultures alongside tranquil waterholes.'
      },
      {
        name: 'Malolotja Nature Reserve & Falls',
        lat: -26.14,
        lon: 31.14,
        kind: 'natural',
        state: 'Hhohho',
        tagline: 'High-altitude wildflower moorlands plunging into dramatic quartz gorges and 95-meter waterfalls',
        detail: 'Crisp mountain air, rare bald ibises, ancient cycad groves, and exhilarating canopy ziplines wind across Eswatini’s untamed northwestern roof.'
      }
    ]
  },

  LS: {
    endonym: 'Lesotho',
    romanizedEndonym: 'Lesotho',
    biome: 'alpine',
    biomeLabel: 'Maloti-Drakensberg Peaks & “Kingdom in the Sky”',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Sesotho & English (official)',
    indigenousLanguage: 'Sesotho (Southern Sotho)',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'lesiba',
        name: 'Lesiba',
        family: 'Mouth-Resonated Quill Wind-String Bow (Aerophone / Chordophone)',
        shortDesc: 'Lesotho’s astonishing shepherd’s bow where inhaled breath vibrates a vulture-quill string into eerie horn melodies.',
        scholarNote: 'Unique in world organology, the lesiba turns human breath flowing over a split feather quill attached to a sinew string into haunting harmonic calls that soothe mountain herds across foggy Maloti passes.',
        voiceType: 'flute'
      },
      {
        id: 'thomo_ls',
        name: 'Thomo',
        family: 'Sesotho Gourd Musical Bow (Chordophone)',
        shortDesc: 'A luminous curved calabash bow played by Basotho women to accompany warm highland ballads.',
        scholarNote: 'Tapping the taut wire with a slender reed while shifting the open gourd against the chest yields shimmering melodic overtones tailored to Sesotho tonal contours.',
        voiceType: 'kora'
      },
      {
        id: 'moropa_ls',
        name: 'Moropa & Mokhibo Dance Rhythm',
        family: 'Clay-Body Drum & Handclapping (Membranophone)',
        shortDesc: 'Pulsing clay-pot drums driving graceful kneeling Mokhibo dances and lively Famo songs.',
        scholarNote: 'Together with rhythmic handclapping and soaring choral harmonies, Sesotho percussion fuels mountain weddings and heroic lifela praise poetry.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Lumela! Khotso, Pula, Nala!',
      phraseNative: 'Lumela! Rea u amohela Lesotho, ’Muso o Holimo!',
      romanized: 'Lumela! Rea u amohela Lesotho, ’Muso o Holimo!',
      english: 'Hello! Welcome to Lesotho, Kingdom in the Sky!',
      langTag: 'en-LS',
      languageName: 'Sesotho & English'
    },
    wonder: {
      animal: 'Bearded Vulture (Lammergeier) & Basotho Mountain Pony',
      dish: 'Papa Cornmeal Porridge, Stewed Moroho Highland Greens & Hearty Mountain Lamb',
      landmark: 'Maletsunyane Waterfall & Thaba Bosiu Fortress Plateau',
      unesco: 'Maloti-Drakensberg Transboundary World Heritage Park & Dinosaur Trackways',
      festival: 'Morija Arts & Cultural Festival (Oldest Cultural Festival in Southern Africa)',
      contribution: 'Earth’s only nation entirely above 1,000 meters, iconic wool Basotho heritage blankets & woven mokorotlo hats, and unique breath-blown lesiba bow',
      explorerFact: 'Lesotho is the ONLY independent country in the world whose ENTIRE territory sits more than 1,000 meters above sea level—so snow blankets its mountain villages even in southern African winter!',
      navigatorSummary: 'Encircled completely by South Africa atop the lofty Maloti-Drakensberg rooftop, the “Kingdom in the Sky” enchants travelers with hardy Basotho ponies, plunging alpine waterfalls, 200-million-year-old dinosaur footprints, and warm woven wool blankets.',
      scholarNote: 'Sesotho—a proud Niger-Congo Bantu language celebrated in Thomas Mofolo’s classic 1925 novel Chaka—anchors Lesotho’s unified national culture alongside the world-unique breath-vibrated lesiba bow and soaring Famo and choral traditions.',
      flagStory: 'Horizontal stripes of sky blue (precious rain), pure white (peace), and emerald green (prosperity) center the iconic black silhouette of the woven conical Basotho mokorotlo hat.'
    },
    landmarks: [
      {
        name: 'Maletsunyane Waterfall (Semonkong)',
        lat: -29.87,
        lon: 28.05,
        kind: 'natural',
        state: 'Maseru',
        tagline: 'Sheer 192-meter single-drop waterfall plunging into a dramatic basalt gorge',
        detail: 'Named “Place of Smoke” for the billowing mist rising from its canyon cauldron, Maletsunyane freezes into glittering icicle curtains during cold Maloti winters.'
      },
      {
        name: 'Thaba Bosiu (“Mountain at Night”)',
        lat: -29.37,
        lon: 27.67,
        kind: 'heritage',
        state: 'Maseru',
        tagline: 'Unconquered flat-topped sandstone stronghold where King Moshoeshoe I founded the Basotho nation',
        detail: 'Rising sharply above the Phuthiatsana Valley, this sacred plateau guards royal ancestral graves and panoramic views across the iconic cone of Qiloane Mountain.'
      },
      {
        name: 'Sehlabathebe National Park',
        lat: -29.89,
        lon: 29.10,
        kind: 'natural',
        state: 'Qacha\'s Nek',
        tagline: 'High-altitude UNESCO sandstone arches, crystal rock pools, and ancient San rock art',
        detail: 'Perched at 2,400 meters along the eastern Drakensberg crest, alpine wetlands shelter the rare endangered Maloti minnow and soaring bearded vultures.'
      },
      {
        name: 'Thabana Ntlenyana & Sani Top Highlands',
        lat: -29.47,
        lon: 29.27,
        kind: 'natural',
        state: 'Mokhotlong',
        tagline: 'Southern Africa’s highest peak (3,482 m) towering above sweeping horse-trekking passes',
        detail: 'Blanketed shepherds ride nimble Basotho ponies across windswept 3,000-meter ridges overlooking the dizzying switchbacks of Sani Pass.'
      },
      {
        name: 'Katse Dam Arch Reservoir',
        lat: -29.34,
        lon: 28.51,
        kind: 'culture',
        state: 'Thaba-Tseka',
        tagline: 'Africa’s highest double-curvature concrete arch dam cradling sapphire alpine fjords',
        detail: 'Engineered high in the Maloti Mountains alongside the Katse Botanical Garden of medicinal alpine flora, the reservoir supplies crystal mountain water across Southern Africa.'
      }
    ]
  },

  MW: {
    endonym: 'Malaŵi',
    romanizedEndonym: 'Malaŵi',
    biome: 'savanna',
    biomeLabel: 'Lake Malawi “Lake of Stars” & Mount Mulanje Massif',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'English & Chichewa (official/national)',
    indigenousLanguage: 'Chichewa (Chinyanja), Chitumbuka, Chiyao & Chilomwe',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'bangwe_mw',
        name: 'Bangwe',
        family: 'Seven-Stringed Board Zither (Chordophone)',
        shortDesc: 'Malawi’s beloved notched wooden board zither tucked inside a tin or gourd amplifier.',
        scholarNote: 'Strummed with crisp interlocking thumb-and-finger grooves, the bangwe accompanies witty Chichewa storytelling, proverbs, and acoustic folk ballads across central and southern Malawi.',
        voiceType: 'kora'
      },
      {
        id: 'sansi_mw',
        name: 'Sansi (Malawian Mbira)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'A bright metal-tined thumb piano chiming along moonlit Lake Malawi fishing villages.',
        scholarNote: 'Mounted over a resonant wooden soundbox with buzzing snail-shell mirlitons, the sansi weaves nimble cyclical melodies central to Nyanja and Lomwe traditions.',
        voiceType: 'mbira'
      },
      {
        id: 'mangolongondo_mw',
        name: 'Mangolongondo & Vimbuza Drums',
        family: 'Banana-Trunk Log Xylophone & Drums (Idiophone / Membranophone)',
        shortDesc: 'Resonant wooden xylophone bars laid on fresh banana stems alongside UNESCO Vimbuza healing drums.',
        scholarNote: 'Inscribed by UNESCO alongside Gule Wamkulu masquerades, northern Tumbuka Vimbuza drum ensembles and southern Sena mangolongondo xylophones showcase Malawi’s vibrant acoustic diversity.',
        voiceType: 'marimba'
      }
    ],
    greeting: {
      native: 'Moni! Takulandirani ku Malaŵi!',
      phraseNative: 'Moni! Takulandirani ku Malaŵi, mtima wofunda wa Afirika!',
      romanized: 'Moni! Takulandirani ku Malaŵi, mtima wofunda wa Afirika!',
      english: 'Hello! Welcome to Malawi, the Warm Heart of Africa!',
      langTag: 'en-MW',
      languageName: 'Chichewa, Chitumbuka & English'
    },
    wonder: {
      animal: '800+ Endemic Lake Malawi Cichlids & African Fish Eagle',
      dish: 'Grilled Chambo Lake Fish with Warm Nsima Cornmeal & Sweet Mandasi',
      landmark: 'Sparkling “Lake of Stars” (Lake Malawi) & Mount Mulanje',
      unesco: 'Lake Malawi National Park, Chongoni Rock-Art Area, Gule Wamkulu & Vimbuza Heritage',
      festival: 'Lake of Stars International Music & Arts Festival & Kulamba Kubwalo Festival',
      contribution: 'Earth’s richest freshwater fish biodiversity (800+ cichlid species), pioneering wind-turbine innovation (William Kamkwamba), and UNESCO Gule Wamkulu masked choreography',
      explorerFact: 'Lake Malawi holds MORE distinct species of colorful freshwater fish than ANY other lake on Planet Earth—over 800 dazzling cichlid species evolved right inside its crystal waters!',
      navigatorSummary: 'Nicknamed the “Warm Heart of Africa” for its extraordinary friendliness, Malawi runs along the glittering 580-kilometer “Lake of Stars,” framed by soaring granite Mulanje peaks, misty Nyika highlands, and revived wildlife sanctuaries.',
      scholarNote: 'Chichewa (Chinyanja) and Chitumbuka—both Niger-Congo Bantu languages—unite Malawi’s expressive oral arts, honored by UNESCO across Gule Wamkulu masked dance, northern Vimbuza healing percussion, and the artisanal bangwe zither.',
      flagStory: 'Black (the African people), crimson (courage for liberty), and emerald green (evergreen hills and valleys) horizontal bands are crowned by a radiant red rising sun of freedom.'
    },
    landmarks: [
      {
        name: 'Lake Malawi National Park (Cape Maclear)',
        lat: -14.03,
        lon: 34.84,
        kind: 'natural',
        state: 'Mangochi',
        tagline: 'World’s first freshwater underwater national park, brimming with rainbow-bright cichlid fish',
        detail: 'Granite boulder islands and golden sandy coves let snorkelers drift amid hundreds of dazzling endemic fish beneath calling African fish eagles.'
      },
      {
        name: 'Mount Mulanje Massif (“Island in the Sky”)',
        lat: -15.95,
        lon: 35.63,
        kind: 'natural',
        state: 'Mulanje',
        tagline: 'Towering 3,002-meter syenite granite fortress rising steeply out of emerald tea estates',
        detail: 'Home to fragrant endemic Mulanje cedar forests, tumbling crystal waterfalls, and Sapitwa Peak—the highest mountain in south-central Africa.'
      },
      {
        name: 'Chongoni Rock-Art Area',
        lat: -14.27,
        lon: 34.28,
        kind: 'heritage',
        state: 'Dedza',
        tagline: '127 granite hill shelters showcasing the richest concentration of rock art in Central Africa',
        detail: 'Red geometric symbols by ancient BaTwa hunter-gatherers sit alongside vivid white clay paintings linked to living Chewa women’s ceremonies and Gule Wamkulu.'
      },
      {
        name: 'Liwonde National Park (Shire River)',
        lat: -14.85,
        lon: 35.33,
        kind: 'wildlife',
        state: 'Machinga',
        tagline: 'Palm-lined river safari paradise celebrating the triumphant restoration of black rhinos and cheetahs',
        detail: 'Boat safaris glide quietly past wallowing hippos, swimming elephants, and vibrant lilac-breasted rollers along the broad Shire River.'
      },
      {
        name: 'Nyika Highland Plateau',
        lat: -10.58,
        lon: 33.80,
        kind: 'natural',
        state: 'Rumphi',
        tagline: 'Rolling 2,500-meter alpine wildflower meadows dotted with over 200 orchid species and zebras',
        detail: 'Unlike anywhere else in central Africa, Nyika’s cool mist-kissed downs resemble emerald Scottish highlands inhabited by roan antelopes and leopards.'
      }
    ]
  },

  MZ: {
    endonym: 'Moçambique',
    romanizedEndonym: 'Moçambique',
    biome: 'savanna',
    biomeLabel: 'Coral Indian Ocean Archipelagos & Baobab Coasts',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Portuguese (official)',
    indigenousLanguage: 'Emakhuwa, Xichangana (Tsonga), Cisena, Elomwe & Echuwabo',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'timbila_mz',
        name: 'Timbila (Chopi Wooden Xylophone Orchestra)',
        family: 'Gourd-Resonated Orchestral Xylophone (Idiophone)',
        shortDesc: 'Mozambique’s UNESCO-listed symphonic wooden xylophones playing epic nine-movement suites.',
        scholarNote: 'Crafted from slow-cured mwenje hardwood over buzzing massala-shell resonators, Chopi orchestras of 15 to 30 soprano-through-contrabass timbila compose multi-movement concertos paired with witty lyrical dances.',
        voiceType: 'marimba'
      },
      {
        id: 'nsansi_mz',
        name: 'Nsansi (Mozambican Mbira)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'A delicate thumb piano twinkling across Zambezia and Tete storytelling nights.',
        scholarNote: 'Linking central Mozambique with neighboring Zimbabwe and Malawi, the nsansi’s subtle metallic shimmer underpins intimate vocal narratives.',
        voiceType: 'mbira'
      },
      {
        id: 'marrabenta_guitar',
        name: 'Marrabenta Acoustic Guitar',
        family: 'Six-Stringed Coastal Guitar (Chordophone)',
        shortDesc: 'Sparkling, upbeat Maputo guitar grooves driving Mozambique’s joyful national Marrabenta dance.',
        scholarNote: 'Born in 1950s Maputo neighborhoods where traditional Chopi and Tsonga polyrhythms met urban acoustic guitars, Marrabenta radiates buoyant sunlit energy.',
        voiceType: 'guitar'
      }
    ],
    greeting: {
      native: 'Xeweni! Bem-vindos a Moçambique!',
      phraseNative: 'Xeweni! Bem-vindos a Moçambique, terra da Marrabenta e da Timbila!',
      romanized: 'Xeweni! Bem-vindos a Moçambique, terra da Marrabenta e da Timbila!',
      english: 'Hello (Xichangana)! Welcome to Mozambique, land of Marrabenta and Timbila!',
      langTag: 'pt-MZ',
      languageName: 'Emakhuwa, Xichangana & Portuguese'
    },
    wonder: {
      animal: 'Indian Ocean Dugong (Bazaruto) & Whale Shark (Tofo Reef)',
      dish: 'Flame-Grilled Peri-Peri Prawns & Creamy Matapa Cassava-Peanut-Coconut Stew',
      landmark: 'Historic Island of Mozambique & Bazaruto Coral Archipelago',
      unesco: 'Island of Mozambique Stone Port & UNESCO Chopi Timbila Orchestras',
      festival: 'Festival da Marrabenta (Maputo) & M’saho Chopi Timbila Gathering (Zavala)',
      contribution: 'UNESCO Chopi Timbila multi-movement xylophone symphonies, joyful Marrabenta guitar music, Makonde ebony sculpture, and Gorongosa ecological restoration',
      explorerFact: 'Mozambique’s Chopi musicians assemble entire orchestras of 20+ handmade wooden xylophones (timbila) ranging from tiny treble to giant contrabass that perform hour-long concert suites!',
      navigatorSummary: 'Unfolding along 2,500 kilometers of turquoise Indian Ocean shoreline fringed with coral islands, swaying dhows, and revived savanna wilderness at Gorongosa, Mozambique fuses Bantu, Swahili, and Lusophone maritime artistry.',
      scholarNote: 'Over forty Niger-Congo Bantu languages—including Emakhuwa, Xichangana, and Chopi—anchor daily life alongside Mozambican Portuguese; Chopi Timbila was among UNESCO’s earliest Masterpieces of Intangible Heritage alongside Maputo’s exuberant Marrabenta.',
      flagStory: 'Teal green (fertile earth), black (Africa), and golden yellow (mineral riches) bordered in white meet a crimson hoist triangle holding an open book for education beside a hoe and golden star.'
    },
    landmarks: [
      {
        name: 'Island of Mozambique (Ilha de Moçambique)',
        lat: -15.03,
        lon: 40.73,
        kind: 'heritage',
        state: 'Nampula',
        tagline: 'Centuries-old coral-stone Swahili-Arab-Portuguese trading island that gave the country its name',
        detail: 'Split gracefully between pastel stone mansions and lively Makuti palm-thatch neighborhoods, this UNESCO island glows beside lateen-sailed Indian Ocean dhows.'
      },
      {
        name: 'Bazaruto Coral Archipelago',
        lat: -21.65,
        lon: 35.48,
        kind: 'natural',
        state: 'Inhambane',
        tagline: 'Sweeping white sand dunes curving directly into turquoise reefs sheltering rare dugongs',
        detail: 'Five idyllic coral islands protect East Africa’s last viable population of gentle sea-cow dugongs alongside vibrant coral gardens and migrating humpback whales.'
      },
      {
        name: 'Gorongosa National Park',
        lat: -18.98,
        lon: 34.35,
        kind: 'wildlife',
        state: 'Sofala',
        tagline: 'Africa’s greatest wildlife restoration story—a Rift Valley Eden beneath misty Mount Gorongosa',
        detail: 'Partnering science with local shade-grown coffee farming and girls’ education, Gorongosa has rebounded from devastation to over 100,000 thriving large mammals.'
      },
      {
        name: 'Tofo Reef & Inhambane Coast',
        lat: -23.85,
        lon: 35.54,
        kind: 'wildlife',
        state: 'Inhambane',
        tagline: 'World-famous plankton-rich ocean corridor visited year-round by gentle giant whale sharks and manta rays',
        detail: 'Palm-fringed curving bays welcome marine conservationists, artisanal fishers, and divers eager to swim beside the ocean’s largest gentle fish.'
      },
      {
        name: 'Maputo Central Railway Station & Baixa',
        lat: -25.97,
        lon: 32.56,
        kind: 'city',
        state: 'Maputo',
        tagline: 'Mint-green Beaux-Arts copper-domed train station hosting vibrant live Marrabenta concerts',
        detail: 'Often hailed as one of Earth’s most beautiful train stations, Maputo’s architectural jewel anchors jacaranda-shaded avenues, bustling seafood markets, and Malangatana murals.'
      }
    ]
  },

  NA: {
    endonym: 'Namibia',
    romanizedEndonym: 'Namibia',
    biome: 'desert',
    biomeLabel: 'Towering Red Namib Dunes, Etosha Pan & Skeleton Coast',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Oshiwambo, Khoekhoegowab (Damara/Nama), Otjiherero & Rukwangali',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'otjihumba',
        name: 'Otjihumba (Herero & Himba Bow-Lute)',
        family: 'Five-Stringed Pluriarc Lute (Chordophone)',
        shortDesc: 'A curved five-branch wooden harp-lute plucked by Himba and Herero musicians in Kunene.',
        scholarNote: 'Five flexible wooden necks arc out from a carved wooden resonator box, letting performers pluck rhythmic bass-and-melody accompaniment for pastoral stories.',
        voiceType: 'kora'
      },
      {
        id: 'damara_guitar_na',
        name: 'Damara & Shambo Acoustic Guitar',
        family: 'Six-Stringed Guitar (Chordophone)',
        shortDesc: 'Bright, syncopated acoustic guitar rhythms animating Damara Ma/Gaisa and Oshiwambo shambo.',
        scholarNote: 'Fusing traditional click-language vocal cadences and choral clapping with nimble open-tuned guitar lines, Namibian acoustic traditions shine under vast desert skies.',
        voiceType: 'guitar'
      },
      {
        id: 'ongoma_drum_na',
        name: 'Ongoma Ceremonial Drum',
        family: 'Tall Hardwood Hand Drum (Membranophone)',
        shortDesc: 'Resonant northern Ovambo and Kavango drums propelling harvest dances and choral circles.',
        scholarNote: 'Paired with San healing-dance handclapping and Nama reed-flute ensembles (≠āb), the ongoma anchors celebratory polyrhythms across Namibia’s regions.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Wa uhala po! !Gâi tsēs!',
      phraseNative: 'Wa uhala po! Welcome to Namibia, Land of the Brave and Endless Horizons!',
      romanized: 'Wa uhala po! Welcome to Namibia, Land of the Brave and Endless Horizons!',
      english: 'Good day (Oshiwambo)! Welcome to Namibia, Land of the Brave and Endless Horizons!',
      langTag: 'en-NA',
      languageName: 'Oshiwambo, Khoekhoegowab, Otjiherero & English'
    },
    wonder: {
      animal: 'Desert-Adapted Elephant, Gemsbok Oryx & Fog-Basking Namib Beetle',
      dish: 'Oshifima Pearl-Millet Porridge, Spiced Kapana Street-Grill & Wild Kalahari Truffles',
      landmark: 'Apricot Red Dunes of Sossusvlei & Fish River Canyon',
      unesco: 'Namib Sand Sea & Twyfelfontein Ancient Rock Engravings',
      festival: 'Olifant & Nama Cultural Festival, Herero Day (Okahandja) & Windhoek Jazz Festival',
      contribution: 'Earth’s oldest desert ecosystem (55-million-year Namib), world’s first constitution enshrining environmental protection, community conservancies, and dark-sky astronomy',
      explorerFact: 'The Namib Desert is over 55 million years old—Earth’s oldest desert—and its clever coastal darkling beetles do headstands at dawn to collect tiny droplets of ocean fog right off their bumpy backs!',
      navigatorSummary: 'Where 300-meter apricot sand dunes plunge straight into cold Atlantic surf, Namibia protects Africa’s premier dark-sky sanctuary, shimmering Etosha wildlife pans, ancient sandstone engravings, and pioneering community conservancies.',
      scholarNote: 'Oshiwambo and Otjiherero represent Namibia’s majority Niger-Congo Bantu population alongside Khoe-Kwadi click languages (Khoekhoegowab/Nama-Damara) and San tongues; Namibia’s 1990 constitution made it the first African nation to embed ecological stewardship in supreme law.',
      flagStory: 'A bold crimson diagonal slash edged in white separates deep blue (clear desert skies with a radiant 12-ray golden sun) from emerald green (resilient agriculture and conservation).'
    },
    landmarks: [
      {
        name: 'Sossusvlei & Deadvlei Red Dunes',
        lat: -24.73,
        lon: 15.29,
        kind: 'natural',
        state: 'Hardap',
        tagline: '325-meter Big Daddy apricot sand dunes towering over 900-year-old fossilized acacia trees',
        detail: 'In the UNESCO Namib Sand Sea, stark charcoal camelthorn trunks stand frozen in a chalk-white clay pan ringed by some of the tallest shifting dunes on Planet Earth.'
      },
      {
        name: 'Etosha National Park',
        lat: -18.85,
        lon: 16.33,
        kind: 'wildlife',
        state: 'Oshikoto',
        tagline: '“Great White Place”—vast shimmering salt pan ringed by floodlit rhino and elephant waterholes',
        detail: 'Visible from space, this 4,800 km² mineral pan attracts black rhinos, lions, giraffes, and springbok to natural springs lining its southern edge.'
      },
      {
        name: 'Fish River Canyon',
        lat: -27.58,
        lon: 17.60,
        kind: 'natural',
        state: 'Karas',
        tagline: 'Africa’s largest canyon—160 kilometers long and 550 meters deep across ancient southern rock',
        detail: 'Carved over half a billion years into layered gneiss and sandstone, its winding gorge and natural hot springs at Ai-Ais create one of the continent’s grandest geological spectacles.'
      },
      {
        name: 'Twyfelfontein Rock Engravings (/Ui-//aes)',
        lat: -20.59,
        lon: 14.37,
        kind: 'heritage',
        state: 'Kunene',
        tagline: 'Over 2,500 prehistoric San engravings of giraffes, rhinos, and animal footprints in red sandstone',
        detail: 'Beside fluted basalt Organ Pipes in Damaraland, these 6,000-year-old carvings served as both ritual shrines and desert wildlife teaching maps.'
      },
      {
        name: 'Skeleton Coast Fog Dunes',
        lat: -19.45,
        lon: 12.80,
        kind: 'natural',
        state: 'Kunene',
        tagline: 'Dramatic mist-wrapped wilderness where golden Sahara-like dunes collide with roaring Atlantic swells',
        detail: 'Cold Benguela ocean currents generate thick coastal fog that sustains desert-adapted lions, brown hyenas, and massive Cape fur-seal colonies.'
      },
      {
        name: 'Spitzkoppe Granite Peaks',
        lat: -21.82,
        lon: 15.19,
        kind: 'natural',
        state: 'Erongo',
        tagline: 'Sculpted 120-million-year-old golden granite domes and natural rock arch beneath Milky Way skies',
        detail: 'Nicknamed the “Matterhorn of Namibia,” Spitzkoppe’s glowing boulders shelter ancient Bushman’s Paradise cave art and unforgettable stargazing.'
      }
    ]
  },

  ZA: {
    endonym: 'South Africa / Mzansi',
    romanizedEndonym: 'Mzansi',
    biome: 'savanna',
    biomeLabel: 'Cape Floral Fynbos, Drakensberg & Kruger Bushveld',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: '12 Official Languages (isiZulu, isiXhosa, Afrikaans, English, Sepedi, Setswana, Sesotho, Xitsonga, siSwati, Tshivenda, isiNdebele & SASL)',
    indigenousLanguage: 'isiZulu, isiXhosa, Sepedi, Setswana, Sesotho, Xitsonga, siSwati, Tshivenda & isiNdebele',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'uhadi',
        name: 'Uhadi',
        family: 'Xhosa Gourd-Resonated Musical Bow (Chordophone)',
        shortDesc: 'A lyrical curved wood-and-calabash bow whose shimmering overtones mirror isiXhosa singing.',
        scholarNote: 'Championed globally by living treasure Madosini, the uhadi shifts between two fundamental pitches by pinching the wire while opening and closing the calabash resonator against the chest to produce crystal overtone melodies.',
        voiceType: 'kora'
      },
      {
        id: 'south_african_marimba',
        name: 'South African Marimba',
        family: 'Wooden-Bar Percussion Ensemble (Idiophone)',
        shortDesc: 'Sunny bass-to-soprano rosewood marimbas sparking joyous polyrhythms from Cape Town to Soweto.',
        scholarNote: 'Drawing on regional Chopi and Venda mbila xylophone heritage, contemporary South African marimba bands weave rich cyclical chords across jazz, gospel, and school ensembles.',
        voiceType: 'marimba'
      },
      {
        id: 'ngoma_vuvuzela_za',
        name: 'Ngoma Drums & Vuvuzela Ensemble',
        family: 'Ceremonial Drum & Stadium Horn (Membranophone)',
        shortDesc: 'Thundering Zulu-and-Venda ngoma drums paired with the unmistakable celebratory stadium horn.',
        scholarNote: 'From ancient Venda Domba python-dance ngoma drums and kudu-horn prototypes (phalaphala) to joyful football stadiums, South African percussion and brass embody Ubuntu community spirit.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Sawubona! Hello!',
      phraseNative: 'Sawubona! Molo! Welcome to South Africa (Mzansi), Rainbow Nation of 12 languages!',
      romanized: 'Sawubona! Molo! Welcome to South Africa (Mzansi), Rainbow Nation of 12 languages!',
      english: 'I see you (Zulu)! Hello (Xhosa)! Welcome to South Africa (Mzansi), Rainbow Nation of 12 languages!',
      langTag: 'en-ZA',
      languageName: 'isiZulu, isiXhosa & South African English'
    },
    wonder: {
      animal: 'African Penguin (Boulders Beach), White Rhinoceros & Springbok',
      dish: 'Spiced Bobotie Bake, Durban Bunny Chow, Chakalaka & Antioxidant Rooibos Tea',
      landmark: 'Flat-Topped Table Mountain & Kruger Savanna Sanctuary',
      unesco: 'Cradle of Humankind, Cape Floral Region, Robben Island, Drakensberg & Mapungubwe',
      festival: 'Cape Town International Jazz Festival, National Arts Festival (Makhanda) & Heritage Day',
      contribution: 'Cape Floristic Kingdom (9,000+ native plants), Ubuntu philosophy, Zulu isicathamiya vocal harmony, township jazz, and global amapiano',
      explorerFact: 'South Africa’s Table Mountain alone grows MORE wild plant species on its flat rocky top than the entire United Kingdom—and wild African penguins waddle right on sunny Cape Town beaches!',
      navigatorSummary: 'Where the icy Atlantic and warm Indian Oceans collide at Africa’s dramatic southern tip, South Africa (Mzansi) unites twelve official languages, soaring Drakensberg cliffs, golden bushveld wildlife, and world-shaping music.',
      scholarNote: 'Nearly 80% of South Africans speak indigenous Niger-Congo Bantu languages (Nguni, Sotho-Tswana, Tsonga, Venda) alongside Afrikaans, South African English, and South African Sign Language; its musical legacy spans Xhosa uhadi bows, Zulu isicathamiya choirs, Marabi jazz, Hugh Masekela’s horn, and global amapiano.',
      flagStory: 'Six vibrant colors converge in a bold horizontal Y symbolizing diverse peoples uniting along one shared road—green (land), black (people), gold (mineral riches), white (peace), red, and blue.'
    },
    landmarks: [
      {
        name: 'Table Mountain & Cape of Good Hope',
        lat: -33.96,
        lon: 18.41,
        kind: 'natural',
        state: 'Western Cape',
        tagline: 'Iconic flat-topped sandstone monolith draped in “tablecloth” clouds above fynbos cliffs',
        detail: 'Part of the tiny yet astonishingly biodiverse Cape Floristic Kingdom, the peninsula stretches past Boulders Beach’s wild African penguins to windswept Cape Point.'
      },
      {
        name: 'Kruger National Park',
        lat: -23.99,
        lon: 31.55,
        kind: 'wildlife',
        state: 'Mpumalanga',
        tagline: '19,485 km² legendary bushveld sanctuary protecting all Big Five wildlife and over 500 bird species',
        detail: 'Stretching across Limpopo and Mpumalanga, Kruger’s riverine fever-tree forests and granite koppies shelter massive elephant herds, painted dogs, and ancient Thulamela stone ruins.'
      },
      {
        name: 'uKhahlamba-Drakensberg Amphitheatre',
        lat: -28.76,
        lon: 28.90,
        kind: 'natural',
        state: 'KwaZulu-Natal',
        tagline: 'Five-kilometer sheer basalt cliff wall feeding Tugela Falls—one of Earth’s tallest waterfalls',
        detail: 'Known in isiZulu as uKhahlamba (“Barrier of Spears”), these soaring peaks preserve Africa’s largest collection of San rock-shelter paintings above crisp alpine valleys.'
      },
      {
        name: 'Cradle of Humankind (Sterkfontein Caves)',
        lat: -26.02,
        lon: 27.73,
        kind: 'heritage',
        state: 'Gauteng',
        tagline: 'Limestone caverns yielding nearly 40% of all early human ancestor fossils discovered worldwide',
        detail: 'Just northwest of Johannesburg, fossils like “Mrs. Ples,” “Little Foot,” and Homo naledi trace over three million years of shared human ancestry.'
      },
      {
        name: 'Robben Island',
        lat: -33.81,
        lon: 18.37,
        kind: 'heritage',
        state: 'Western Cape',
        tagline: 'Table Bay UNESCO monument celebrating the triumph of freedom, dignity, and reconciliation',
        detail: 'Where Nelson Mandela spent 18 years before guiding South Africa’s peaceful democratic transition, former prisoners today lead unforgettable guided tours of remembrance.'
      },
      {
        name: 'Blyde River Canyon (Motlatse Canyon)',
        lat: -24.58,
        lon: 30.80,
        kind: 'natural',
        state: 'Mpumalanga',
        tagline: 'One of Earth’s largest green canyons, sculpted with swirling Bourke’s Luck Potholes and Three Rondavels',
        detail: 'Lush subtropical greenery clings to sheer red-quartzite walls plunging 800 meters along the Panorama Route.'
      }
    ]
  },

  ZM: {
    endonym: 'Zambia',
    romanizedEndonym: 'Zambia',
    biome: 'savanna',
    biomeLabel: 'Zambezi Thunder Falls, Luangwa Valley & Miombo Woodlands',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'English (official)',
    indigenousLanguage: 'Bemba, Nyanja, Tonga, Lozi, Kaonde, Luvale & Lunda',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'kalimba_zm',
        name: 'Kalimba (Budongo / Kangombio)',
        family: 'Plucked Lamellophone (Idiophone)',
        shortDesc: 'Zambia’s sparkling thumb piano chiming through Bemba, Tonga, and Nyanja village evenings.',
        scholarNote: 'Tuned to warm hexatonic and heptatonic Bantu scales, the handheld kalimba and bass kalindula plucked string lines give Zambian folk and pop music its irresistible bounce.',
        voiceType: 'mbira'
      },
      {
        id: 'silimba_zm',
        name: 'Silimba',
        family: 'Lozi Gourd-Resonated Xylophone (Idiophone)',
        shortDesc: 'A bright wooden xylophone ringing out across the royal Kuomboka barge flotilla on the Zambezi.',
        scholarNote: 'Carved from resonant mukwa hardwood over buzzing calabash gourds in Western Province, the silimba accompanies ceremonial songs celebrating the Litunga’s flood-season voyage.',
        voiceType: 'marimba'
      },
      {
        id: 'maoma_zm',
        name: 'Maoma Royal Drums & Ngoma',
        family: 'Monumental Kettle & Hand Drums (Membranophone)',
        shortDesc: 'Deep booming Lozi royal kettle drums that announce when Zambezi floodwaters rise.',
        scholarNote: 'Alongside Bemba talking drums and Makishi masquerade percussion, the sacred maoma war-drums carry signals for miles across the Barotse Floodplain.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Muli shani!',
      phraseNative: 'Muli shani! Mwaiseni mu Zambia, chalo cha Mosi-oa-Tunya!',
      romanized: 'Muli shani! Mwaiseni mu Zambia!',
      english: 'How are you! Warm welcome to Zambia, land of the Smoke That Thunders!',
      langTag: 'en-ZM',
      languageName: 'Bemba, Nyanja & English'
    },
    wonder: {
      animal: 'Straw-colored Fruit Bat (10-Million Kasanka Migration) & African Leopard',
      dish: 'Nshima White Maize Porridge with Creamy Ifisashi Peanut Greens & Grilled Zambezi Bream',
      landmark: 'Mosi-oa-Tunya (Victoria Falls) & South Luangwa Valley',
      unesco: 'Mosi-oa-Tunya / Victoria Falls & UNESCO Makishi Masquerade and Budima Dance',
      festival: 'Kuomboka Royal Barge Ceremony (Barotse Floodplain) & Nc’wala Ngoni Harvest Festival',
      contribution: 'Birthplace of the conservation walking safari (Norman Carr), 1970s psychedelic Zamrock guitar heritage, and vibrant Kalindula music',
      explorerFact: 'Every November in Zambia’s Kasanka forest, up to TEN MILLION straw-colored fruit bats gather in a single small patch of trees—the largest mammal migration on Planet Earth!',
      navigatorSummary: 'Cradled on breezy miombo woodland plateaus watered by the mighty Zambezi, Kafue, and Luangwa rivers, Zambia unites 73 ethnic communities in renowned peace, riverside royal pageantry, and untamed wildlife safaris.',
      scholarNote: 'Zambia’s 73 dialects belong overwhelmingly to the Niger-Congo Bantu family—led by Bemba, Nyanja, Tonga, and Lozi; its musical treasury moves from Lozi silimba xylophones and UNESCO Makishi dances to 1970s Zamrock pioneers like WITCH.',
      flagStory: 'Rich emerald green honors Zambia’s forests and grasslands, accented by a soaring golden African Fish Eagle above vertical stripes of red (freedom), black (people), and copper-orange (mineral wealth).'
    },
    landmarks: [
      {
        name: 'Mosi-oa-Tunya (Victoria Falls — Zambian Side)',
        lat: -17.92,
        lon: 25.86,
        kind: 'natural',
        state: 'Southern',
        tagline: '“The Smoke That Thunders”—1.7-kilometer curtain of Zambezi water plunging 108 meters',
        detail: 'Walkways across the dramatic Knife-Edge Bridge drench visitors in permanent rainforest spray and dazzling moonbows during full-moon high-water nights.'
      },
      {
        name: 'South Luangwa National Park',
        lat: -13.09,
        lon: 31.78,
        kind: 'wildlife',
        state: 'Eastern',
        tagline: 'Birthplace of the African walking safari, famous for leopards and Thornicroft’s giraffes',
        detail: 'Oxbow lagoons carved by the meandering Luangwa River attract colossal hippo pods, painted wild dogs, and vibrant carmine bee-eater cliff colonies.'
      },
      {
        name: 'Lower Zambezi National Park',
        lat: -15.55,
        lon: 29.40,
        kind: 'wildlife',
        state: 'Lusaka',
        tagline: 'Silent canoe safaris gliding past elephants beneath cathedral-like winterthorn acacia trees',
        detail: 'Framed by the dramatic Zambezi Escarpment directly across from Zimbabwe’s Mana Pools, this serene river corridor glows golden at sunset.'
      },
      {
        name: 'Kasanka National Park Bat Forest',
        lat: -12.58,
        lon: 30.21,
        kind: 'wildlife',
        state: 'Central',
        tagline: 'Mushitu swamp forest hosting 10 million migrating fruit bats every November',
        detail: 'At dusk, swirling ribbons of millions of fruit bats fill the sky to feast on wild masuku berries—helping reforest huge swaths of Central Africa by dispersing seeds.'
      },
      {
        name: 'Barotse Floodplain (Kuomboka Waters)',
        lat: -15.27,
        lon: 23.14,
        kind: 'culture',
        state: 'Western',
        tagline: 'Vast seasonal Zambezi inland sea traversed by the striped royal Nalikwanda paddle-barge',
        detail: 'Every spring when floodwaters rise, over a hundred red-bereted Lozi paddlers escort the Litunga from dry-season Lealui to highland Limulunga to the thunder of royal maoma drums.'
      }
    ]
  },

  ZW: {
    endonym: 'Zimbabwe',
    romanizedEndonym: 'Zimbabwe',
    biome: 'savanna',
    biomeLabel: 'Zambezi Thunder Falls, Granite Kopjes & Eastern Highlands',
    languageFamily: 'Niger-Congo (Bantu)',
    officialLanguage: 'Shona, Northern Ndebele, English & 13 additional official languages',
    indigenousLanguage: 'Shona (ChiShona), Northern Ndebele (isiNdebele), Kalanga, Tonga & Venda',
    musicRegion: 'east_south_african',
    musicTrackId: 'mbira_southern_africa',
    scaleId: 'mbira_hexatonic',
    instruments: [
      {
        id: 'mbira_dzavadzimu',
        name: 'Mbira dzavadzimu',
        family: '22-Key Sacred Shona Lamellophone (Idiophone)',
        shortDesc: 'Zimbabwe’s transcendent “voice of the ancestors”—forged iron keys shimmering inside a buzzing gourd.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, two interlocking parts (kushaura lead and kutsinhira response) weave kaleidoscopic 48-beat cycles whose glowing harmonics inspired Chimurenga electric guitar.',
        voiceType: 'mbira'
      },
      {
        id: 'zimbabwean_marimba',
        name: 'Zimbabwean Kwanongoma Marimba',
        family: 'Resonated Hardwood Xylophone Ensemble (Idiophone)',
        shortDesc: 'Joyous soprano-through-bass wooden marimbas translating traditional mbira patterns into sparkling chords.',
        scholarNote: 'Developed in Bulawayo’s Kwanongoma College in the 1960s to bring indigenous Shona and Ndebele scales into concert ensembles, Zimbabwean marimba bands now inspire musicians worldwide.',
        voiceType: 'marimba'
      },
      {
        id: 'ngoma_hosho_zw',
        name: 'Ngoma Drum & Hosho Gourd Shakers',
        family: 'Carved Hand Drum & Seed-Filled Gourds (Membranophone)',
        shortDesc: 'Crisp swaying marula-seed hosho gourds and deep ngoma drums locking the triple-pulse mbira groove.',
        scholarNote: 'Every sacred bira ceremony and spirited Mbende Jerusarema dance relies on the relentless, hypnotic shimmer of paired hosho rattles guiding dancers and singers into polyrhythmic unity.',
        voiceType: 'djembe'
      }
    ],
    greeting: {
      native: 'Mhoro! Salibonani!',
      phraseNative: 'Mhoro! Salibonani! Mauya kuZimbabwe, nyika yeMbira neDzimba dzaMabwe!',
      romanized: 'Mhoro! Salibonani! Mauya kuZimbabwe!',
      english: 'Hello in Shona and Ndebele! Welcome to Zimbabwe, land of the Mbira and Houses of Stone!',
      langTag: 'en-ZW',
      languageName: 'Shona, Northern Ndebele & English'
    },
    wonder: {
      animal: 'African Painted Dog (Hwange) & Sable Antelope',
      dish: 'Sadza White Cornmeal with Slow-Simmered Nyama Stew & Peanut Muriwo Greens',
      landmark: 'Mosi-oa-Tunya (Victoria Falls) & Great Zimbabwe Stone Ruins',
      unesco: 'Great Zimbabwe Monument, Victoria Falls, Matobo Hills, Mana Pools, Khami Ruins & Mbira Heritage',
      festival: 'Harare International Festival of the Arts (HIFA) & Zimbabwe Mbira Month (September)',
      contribution: 'Medieval mortarless granite towers of Great Zimbabwe (“Houses of Stone”), world-renowned Shona serpentine sculpture, and UNESCO mbira dzavadzimu polyphony',
      explorerFact: 'The name “Zimbabwe” comes from the Shona phrase Dzimba dzaMabwe (“Houses of Stone”)—honoring the 11-meter curved granite walls of Great Zimbabwe built 800 years ago without a single drop of mortar!',
      navigatorSummary: 'Set between the mighty Zambezi and Limpopo rivers, Zimbabwe guards balancing granite Matobo kopjes, medieval Great Zimbabwe’s dry-stone citadel, thunderous Victoria Falls, and one of humanity’s deepest acoustic instrumental traditions.',
      scholarNote: 'Zimbabwe recognizes 16 official languages anchored by Niger-Congo Bantu Shona and Northern Ndebele; UNESCO-inscribed mbira dzavadzimu music and Mbende Jerusarema dance pair with contemporary Shona stone sculpture to define Zimbabwe’s remarkable artistic renaissance.',
      flagStory: 'Seven vibrant stripes of green, gold, red, and black meet a black-trimmed white triangle displaying the iconic carved soapstone Zimbabwe Bird perched before a crimson five-pointed star.'
    },
    landmarks: [
      {
        name: 'Victoria Falls (Mosi-oa-Tunya)',
        lat: -17.93,
        lon: 25.85,
        kind: 'natural',
        state: 'Matabeleland North',
        tagline: 'World’s largest continuous curtain of falling water framed by an evergreen spray rainforest',
        detail: 'Sixteen dramatic canyon viewpoints along the Zimbabwean rim reveal the thundering Main Falls and Devil’s Cataract wrapped in perpetual rainbows.'
      },
      {
        name: 'Great Zimbabwe National Monument',
        lat: -20.27,
        lon: 30.93,
        kind: 'heritage',
        state: 'Masvingo',
        tagline: 'Monumental 11th-to-15th-century dry-stone granite capital of a medieval gold-trading empire',
        detail: 'Curving 11-meter-high walls of hand-fitted granite blocks enclose the mysterious Conical Tower and Hill Complex where the eight soapstone Zimbabwe Birds were discovered.'
      },
      {
        name: 'Matobo Hills Balancing Kopjes',
        lat: -20.55,
        lon: 28.50,
        kind: 'natural',
        state: 'Matabeleland South',
        tagline: 'Surreal skyline of giant balancing granite boulders concealing 3,000+ San rock-art shelters',
        detail: 'Sacred Njelele rain shrines, thriving white and black rhinos, and the highest density of black eagles on Earth animate this extraordinary UNESCO stone landscape.'
      },
      {
        name: 'Hwange National Park',
        lat: -18.85,
        lon: 26.55,
        kind: 'wildlife',
        state: 'Matabeleland North',
        tagline: 'Zimbabwe’s flagship savanna wilderness sheltering 45,000+ elephants and rare African painted dogs',
        detail: 'Bordering the Kalahari sands, Hwange’s teak woodlands and pumped dry-season pans draw massive elephant gatherings and over 400 bird species.'
      },
      {
        name: 'Mana Pools National Park',
        lat: -15.77,
        lon: 29.36,
        kind: 'wildlife',
        state: 'Mashonaland West',
        tagline: 'UNESCO Zambezi floodplain where clever elephants actually stand upright on hind legs to reach pods',
        detail: 'Four shimmering oxbow pools surrounded by cathedral mahogany trees offer some of Africa’s most intimate on-foot wildlife encounters.'
      },
      {
        name: 'Eastern Highlands & Mutarazi Falls (Nyanga)',
        lat: -18.28,
        lon: 32.78,
        kind: 'natural',
        state: 'Manicaland',
        tagline: 'Cool misty 2,592-meter Mount Nyangani peaks plunging down Africa’s second-highest waterfall',
        detail: 'Ancient terraced stone pits of Ziwa sit amid rolling heather moors, fragrant tea valleys, and the dramatic 762-meter vertical drop of Mutarazi Falls.'
      }
    ]
  }
};

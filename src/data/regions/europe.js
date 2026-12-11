// Regional Cultural, Ethnomusicology, Linguistic & Landmark Dataset: Europe (46 Sovereign Nations)
// Curated museum-grade dataset for Living World Atlas — zero boilerplate, authentic regional instruments,
// natural native greetings, verified coordinates for iconic landmarks, and bespoke flag histories.

export const EUROPE_DATA = {
  AL: {
    endonym: 'Shqipëria',
    romanizedEndonym: 'Shqipëria',
    languageFamily: 'Indo-European',
    officialLanguage: 'Albanian',
    indigenousLanguage: 'Albanian (independent Indo-European branch; Gheg & Tosk dialects, plus Aromanian & Greek minorities)',
    greeting: {
      native: 'Përshëndetje! Mirë se vini!',
      phraseNative: 'Përshëndetje! Le të zbulojmë kulturën dhe muzikën e Shqipërisë.',
      romanized: 'Përshëndetje! Le të zbulojmë kulturën dhe muzikën e Shqipërisë.',
      english: "Hello! Let's discover the culture and music of Albania.",
      langTag: 'sq-AL',
      languageName: 'Albanian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'cifteli_al',
        name: 'Çifteli',
        family: 'Two-String Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A slender northern Albanian lute with two metal strings: one plays racing modal melodies while the other rings as a drone.',
        scholarNote: 'Carved from cherry or walnut across the Gheg highlands of Malësia and Tropojë, the çifteli pairs a fretted melody string with an unstopped drone string tuned a fourth apart to drive heroic northern balladry and brisk valle dances.'
      },
      {
        id: 'lahuta_al',
        name: 'Lahuta',
        family: 'Single-String Bowed Fiddle (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'A carved maple one-string fiddle topped with goat or ibex horns that accompanies ancient epic mountain chants.',
        scholarNote: 'Strung with twisted horsehair over a stretched rawhide belly, the Albanian lahuta sustains syllabic decasyllabic epics of the Këngë Kreshnikësh (Songs of the Frontier Warriors) passed orally through Accursed Mountain villages.'
      },
      {
        id: 'fyell_al',
        name: 'Fyell Shepherd Flute',
        family: 'End-Blown Wooden Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'An open-ended shepherd’s woodwind whose breathy ornaments answer southern Albanian iso-polyphonic choirs.',
        scholarNote: 'Turned from wild plum or boxwood in southern Labëria and Toskëria, the rim-blown fyell weaves microtonal pastoral calls (kaba) alongside UNESCO-inscribed four-part vocal iso-polyphony.'
      }
    ],
    wonder: {
      animal: 'Golden Eagle (Shqiponja) & Balkan Lynx',
      dish: 'Tavë Kosi (Baked Lamb & Yogurt) and Flaky Spinach Byrek',
      landmark: 'Ottoman Stone Houses of Berat & Gjirokastër',
      unesco: 'Historic Centres of Berat & Gjirokastër, Butrint & Ancient Beech Forests',
      festival: 'Gjirokastër National Folklore Festival & Korçë Serenata Nights',
      contribution: 'UNESCO-inscribed Albanian iso-polyphony, Besa hospitality code, and ancient Illyrian-Mediterranean crossroads architecture',
      explorerFact: 'Albanians call their country Shqipëria—"Land of the Eagles"—and their coastal city of Butrint preserves Greek, Roman, Byzantine, and Venetian stone ruins all stacked inside one forested lagoon!',
      navigatorSummary: 'Rising dramatically from turquoise Ionian coves to the limestone spires of the Accursed Mountains (Bjeshkët e Nemuna), Albania weaves Illyrian archaeology, Ottoman hillside towns, and warm Besa hospitality.',
      scholarNote: 'Albania’s musical map divides vividly along the Shkumbin River: the rugged north celebrates epic Gheg lahuta chants and çifteli dances, while southern Tosk and Lab communities sustain UNESCO-recognized iso-polyphony—interlocking soloists soaring above a continuous choral drone.',
      flagStory: 'A bold black double-headed eagle centered on deep crimson honors 15th-century national hero Gjergj Kastrioti Skanderbeg, whose family banner rallied Albanian clans against imperial conquest.'
    },
    landmarks: [
      {
        name: 'Berat — City of a Thousand Windows',
        lat: 40.7058,
        lon: 19.9522,
        kind: 'heritage',
        state: 'Berat County',
        tagline: 'Tiered Ottoman white-stone houses climbing beneath a living hilltop citadel',
        detail: 'Built along the Osum River gorge, Berat’s Mangalem and Gorica quarters stack gleaming multi-windowed mansions below a 13th-century castle still inhabited by local families and icon-painting workshops.'
      },
      {
        name: 'Butrint Archaeological National Park',
        lat: 39.7456,
        lon: 20.0205,
        kind: 'heritage',
        state: 'Vlorë County',
        tagline: '2,500-year Mediterranean lagoon sanctuary of Greek theater and Byzantine mosaics',
        detail: 'Surrounded by freshwater Lake Butrint and eucalyptus woods opposite Corfu, this UNESCO site reveals an intact Hellenistic amphitheater, Roman baptistery, and Venetian triangular fortress.'
      },
      {
        name: 'Gjirokastër Stone Citadel & Bazaar',
        lat: 40.0758,
        lon: 20.1389,
        kind: 'heritage',
        state: 'Gjirokastër County',
        tagline: 'Silver-roofed fortified stone tower-houses crowning the Drino Valley',
        detail: 'Nicknamed the City of Stone, Gjirokastër features hundreds of slate-roofed kulla mansions and a vast hilltop fortress hosting Albania’s celebrated National Folklore Festival.'
      },
      {
        name: 'Theth & Valbona Valley (Albanian Alps)',
        lat: 42.3958,
        lon: 19.7744,
        kind: 'natural',
        state: 'Shkodër County',
        tagline: 'Limestone alpine amphitheater of glacial springs and centuries-old stone lock-in towers',
        detail: 'Carved across the Accursed Mountains, the Theth-Valbona high pass links emerald karst pools like the Blue Eye of Theth with traditional wooden-shingled mountain hamlets.'
      },
      {
        name: 'Skanderbeg Square & Tirana',
        lat: 41.3275,
        lon: 19.8187,
        kind: 'city',
        state: 'Tirana County',
        tagline: 'Vibrant pedestrian heart framed by pastel façades, Et’hem Bey Mosque, and Mount Dajti',
        detail: 'Paved in colorful limestone tiles gathered from every region of Albania, Tirana’s civic center blends 18th-century Ottoman frescoes, rationalist arcades, and exuberant contemporary café life.'
      }
    ]
  },

  AD: {
    endonym: 'Andorra',
    romanizedEndonym: 'Andorra',
    languageFamily: 'Indo-European',
    officialLanguage: 'Catalan',
    indigenousLanguage: 'Catalan (Occitano-Romance branch; Andorra is the only sovereign state whose sole official language is Catalan)',
    greeting: {
      native: 'Hola! Benvinguts a Andorra!',
      phraseNative: 'Hola! Descobrim la cultura i la música d’Andorra.',
      romanized: 'Hola! Descobrim la cultura i la música d’Andorra.',
      english: "Hello! Let's discover the culture and music of Andorra.",
      langTag: 'ca-ES',
      languageName: 'Catalan'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'acordio_diatonic_ad',
        name: 'Acordió Diatònic (Pyrenean Accordion)',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A nimble two-row button accordion carrying high-mountain ball pla dances across Pyrenean valleys.',
        scholarNote: 'Embraced across Andorra and the Alt Urgell since the 1870s, the push-pull diatonic accordion replaced earlier pastoral bagpipes at village aplecs, animating rapid contrapàs, sardanes, and Pyrenees waltzes.'
      },
      {
        id: 'flabiol_ad',
        name: 'Flabiol & Tamborí',
        family: 'One-Handed Fife & Small Drum (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A bright high-pitched wooden fife played with the left hand while the right beats a wrist-hung drum.',
        scholarNote: 'The herald of every Catalan cobla ensemble, the tiny boxwood flabiol opens traditional Andorran sardana circle dances with a sparkling solo introit before reed tenoras and brass join.'
      },
      {
        id: 'guitarra_catalana_ad',
        name: 'Pyrenean Folk Guitar',
        family: 'Plucked Six-String Lute (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'A warm spruce-topped acoustic guitar accompanying mountain ballades and solstice hearth gatherings.',
        scholarNote: 'In Andorra’s high stone parishes, plucked guitars anchor winter cançons de muntanya and Iberian-Catalan vocal harmonies echoing between granite slopes.'
      }
    ],
    wonder: {
      animal: 'Pyrenean Chamois (Isard) & Bearded Vulture',
      dish: 'Escudella Mountain Stew, Trinxat Cabbage-Potato Cake & Grilled River Trout',
      landmark: 'Madriu-Perafita-Claror Glacial Valley & Casa de la Vall',
      unesco: 'Madriu-Perafita-Claror Valley Cultural Landscape & Summer Solstice Fire Festivals',
      festival: 'Falles del Pirineu (Midsummer Fire-Whirling Solstice) & Meritxell Day',
      contribution: 'Over 740 years of unbroken Co-Principality diplomacy (Pareatges of 1278) and preservation of Romanesque Pyrenean stone architecture',
      explorerFact: 'Andorra la Vella sits at 1,023 meters—making it the highest-elevation capital city in all of Europe—and Andorra has NO airport or train station, reached only via dramatic mountain passes!',
      navigatorSummary: 'Cradled in a glacier-carved amphitheater of the eastern Pyrenees between Spain and France, the Principality of Andorra preserves medieval Romanesque chapels, dry-stone shepherd huts, and crisp alpine air.',
      scholarNote: 'Andorran traditional music unites Catalan sardana circle dances and cobla wind ensembles with distinctively mountain contrapàs and ball de Santa Anna melodies played on diatonic accordions and pastoral flutes.',
      flagStory: 'Vertical bands of royal blue, golden yellow, and crimson honor Andorra’s medieval co-principality ties to France and Catalonia/Spain, centered on its quartered coat of arms and the motto “Virtus Unita Fortior.”'
    },
    landmarks: [
      {
        name: 'Madriu-Perafita-Claror Glacial Valley',
        lat: 42.495,
        lon: 1.595,
        kind: 'natural',
        state: 'Escaldes-Engordany',
        tagline: 'Roadless UNESCO glacial sanctuary covering 9% of Andorra’s territory',
        detail: 'Accessible solely on foot, this pristine high-mountain valley preserves centuries-old dry-stone summer shepherd huts (bordes), terraced meadows, and historic iron-smelting trails.'
      },
      {
        name: 'Casa de la Vall (1580 Historic Parliament)',
        lat: 42.5065,
        lon: 1.5205,
        kind: 'heritage',
        state: 'Andorra la Vella',
        tagline: 'Fortified 16th-century manor housing the legendary Cupboard of the Seven Keys',
        detail: 'Seat of Andorra’s General Council for four centuries, this stone house guards historic charters in a wooden cabinet that could only be opened when representatives from all seven parishes inserted their keys simultaneously.'
      },
      {
        name: 'Sant Joan de Caselles Romanesque Church',
        lat: 42.5714,
        lon: 1.6078,
        kind: 'heritage',
        state: 'Canillo',
        tagline: '11th-century Lombard-style stone bell tower overlooking the Valira d’Orient',
        detail: 'Set atop a rocky outcrop beside an old stone bridleway, this intimate slate-roofed chapel holds a rare 12th-century stucco Majesty sculpture and vibrant Renaissance altarpiece panels.'
      },
      {
        name: 'Tristaina Glacial Lakes & Ordino Peaks',
        lat: 42.6431,
        lon: 1.4883,
        kind: 'natural',
        state: 'Ordino',
        tagline: 'Three cobalt alpine cirque lakes beneath 2,800-meter granite ridges',
        detail: 'Within Andorra’s UNESCO Biosphere Reserve of Ordino, crystal-clear glacial tarns mirror snow-streaked summits and host a circular glass-floored solar sundial overlook.'
      }
    ]
  },

  AT: {
    endonym: 'Österreich',
    romanizedEndonym: 'Österreich',
    languageFamily: 'Indo-European',
    officialLanguage: 'German',
    indigenousLanguage: 'Austrian German (Austro-Bavarian & Alemannic dialects; plus recognized Slovene, Burgenland Croatian & Hungarian communities)',
    greeting: {
      native: 'Grüß Gott! Servus!',
      phraseNative: 'Grüß Gott! Entdecken wir die Kultur und Musik Österreichs.',
      romanized: 'Grüß Gott! Entdecken wir die Kultur und Musik Österreichs.',
      english: "Hello! Let's discover the culture and music of Austria.",
      langTag: 'de-AT',
      languageName: 'Austrian German'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'alphorn_alpine',
    instruments: [
      {
        id: 'steirische_harmonika_at',
        name: 'Steirische Harmonika',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'An iconic Styrian accordion with booming Helikon bass reeds that propels Alpine Landler and polka dances.',
        scholarNote: 'Perfected in Styria and Tyrol during the 19th century, the Steirische Harmonika uses extra-large brass Helikon bass reeds to deliver a warm tuba-like pulse underneath bright three- or four-row Alpine thirds and sixths.'
      },
      {
        id: 'alpine_zither_at',
        name: 'Salzburg Concert Zither',
        family: 'Fretted Plucked Zither (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'A tabletop Alpine zither combining a fretted melody fingerboard with shimmering open harp-like chord strings.',
        scholarNote: 'Standardized in Vienna and Salzburg by Johann Petzmayer, the Austrian zither blends plucked metal melody strings (played with a thumb ring) against up to 37 gut or nylon accompaniment strings in intimate Stubnmusik and Viennese Heuriger taverns.'
      },
      {
        id: 'alpine_horn_at',
        name: 'Tyrolean Alphorn',
        family: 'Natural Spruce Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'A long carved mountain spruce horn sounding golden harmonic calls across Eastern Alpine valleys.',
        scholarNote: 'Used by herdsmen across Tyrol, Vorarlberg, and Salzburg’s high Alm pastures, the valveless wooden horn resonates exclusively in the natural overtone series—including the expressive natural seventh and sharp eleventh.'
      }
    ],
    wonder: {
      animal: 'Alpine Marmot & Golden Eagle',
      dish: 'Flaky Apfelstrudel, Sachertorte & Fluffy Kaiserschmarrn',
      landmark: 'Lakeside Hallstatt, Schönbrunn Palace & Hohensalzburg Fortress',
      unesco: 'Historic Centre of Vienna, Salzburg Old Town, Wachau Valley & Hallstatt-Dachstein',
      festival: 'Salzburg Festival & Vienna Philharmonic New Year’s Concert',
      contribution: 'First Viennese Classical School (Mozart, Haydn, Schubert), Strauss waltzes, UNESCO Viennese coffeehouse culture, and 7,000-year Alpine salt mining',
      explorerFact: 'Inside the mountains above lakeside Hallstatt lies the oldest working salt mine on Earth—ancient miners were already carving sparkling crystal salt from its tunnels over 7,000 years ago!',
      navigatorSummary: 'Spanning snow-capped Tyrolean glaciers, mirror-still Salzkammergut lakes, and the terraced vineyards of the Danube, Austria transformed Vienna and Salzburg into enduring capitals of symphonic music and Alpine craftsmanship.',
      scholarNote: 'Austria’s extraordinary musical continuum bridges the First Viennese School and Johann Strauss’s triple-meter waltzes with living Alpine folk idioms: Schrammelmusik twin violins and contraguitar, Salzkammergut yodeling (Jodler), and exuberant Steirische Harmonika dances.',
      flagStory: 'Red-white-red horizontal stripes rank among the oldest national flags on Earth, attested since 1230 under Duke Frederick II of Babenberg and linked by legend to a blood-stained white battle tunic whose belt left a crisp white center stripe.'
    },
    landmarks: [
      {
        name: 'Schönbrunn Palace & Historic Vienna',
        lat: 48.1845,
        lon: 16.3122,
        kind: 'heritage',
        state: 'Vienna',
        tagline: '1,441-room Baroque imperial summer residence and birthplace of classical concert culture',
        detail: 'Where six-year-old Wolfgang Amadeus Mozart performed in the Hall of Mirrors, Schönbrunn pairs ochre-gold architecture with geometric Baroque gardens and the world’s oldest operating zoo (1752).'
      },
      {
        name: 'Hallstatt & Dachstein Salzkammergut',
        lat: 47.5622,
        lon: 13.6493,
        kind: 'heritage',
        state: 'Upper Austria',
        tagline: 'Cliff-hugging Alpine timber village above a dark glacial lake and 7,000-year salt caverns',
        detail: 'Lending its name to Europe’s early Iron Age Hallstatt culture, this narrow lakeshore hamlet rises steeply beneath limestone peaks, ice caves, and prehistoric salt-mine galleries.'
      },
      {
        name: 'Hohensalzburg Fortress & Salzburg Old Town',
        lat: 47.7949,
        lon: 13.0475,
        kind: 'heritage',
        state: 'Salzburg',
        tagline: 'Europe’s largest intact medieval hilltop fortress towering over Mozart’s Baroque birthplace',
        detail: 'Built in 1077 above the turquoise Salzach River, Hohensalzburg crowns a skyline of copper domes, Italianate squares, and acoustic concert halls dedicated to chamber and orchestral music.'
      },
      {
        name: 'Grossglockner High Alpine Road',
        lat: 47.0742,
        lon: 12.8427,
        kind: 'natural',
        state: 'Carinthia & Salzburg',
        tagline: 'Panoramic 36-hairpin mountain traverse beneath Austria’s 3,798-meter highest peak',
        detail: 'Winding through Hohe Tauern National Park past whistling marmot meadows and the receding Pasterze Glacier, this high-altitude pass showcases the sheer scale of the Eastern Alps.'
      },
      {
        name: 'Wachau Danube Valley & Melk Abbey',
        lat: 48.2281,
        lon: 15.3338,
        kind: 'heritage',
        state: 'Lower Austria',
        tagline: 'Sunlit apricot orchards, terraced Riesling cliffs, and golden Benedictine monastery',
        detail: 'Along a 36-kilometer sweep of the Danube, medieval castle ruins and dry-stone vineyards culminate in Melk Abbey’s luminous Baroque library holding over 100,000 historic manuscripts.'
      }
    ]
  },

  BY: {
    endonym: 'Беларусь',
    romanizedEndonym: 'Belarus',
    languageFamily: 'Indo-European',
    officialLanguage: 'Belarusian & Russian',
    indigenousLanguage: 'Belarusian (East Slavic branch; rich Polesian & western dialect heritage)',
    greeting: {
      native: 'Вітаю! Сардэчна запрашаем!',
      phraseNative: 'Вітаю! Давайце адкрыем культуру і музыку Беларусі.',
      romanized: 'Vitayu! Davaytse adkryyem kulturu i muzyku Belarusi.',
      english: "Greetings! Let's discover the culture and music of Belarus.",
      langTag: 'be-BY',
      languageName: 'Belarusian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balalaika_slavic',
    instruments: [
      {
        id: 'tsymbaly_by',
        name: 'Tsymbaly (Belarusian Hammered Dulcimer)',
        family: 'Trapezoidal Hammered Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A bright multi-course stringed dulcimer struck with lightweight wooden hammers for cascading village dance melodies.',
        scholarNote: 'The unmistakable voice of Belarusian folk ensembles from Polesia to Vitebsk, the tsymbaly pairs hammered steel and brass string courses with nimble arpeggios animating lively lyavonikha, kryzhachok, and polka dances.'
      },
      {
        id: 'duda_by',
        name: 'Belarusian Duda',
        family: 'Single-Drone Leather Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A traditional goat- or calfskin folk bagpipe whose warm reedy drone anchors seasonal rites and winter carols.',
        scholarNote: 'Historically central to ritual Kalyady winter processions and weddings across central and northern Belarus, the wooden horn-tipped duda uses a single bass drone pipe (huk) to frame modal dance tunes.'
      },
      {
        id: 'zhaleika_by',
        name: 'Zhaleika & Dudka',
        family: 'Horn-Belled Reed Pipe & Wooden Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Pastoral reed horns and birch flutes voicing lyrical spring vesnyanki chants across forested marshlands.',
        scholarNote: 'Carved from willow, maple, or elder and fitted with a cow-horn bell, the piercing zhaleika and mellow wooden dudka trace centuries of East Slavic agrarian song cycles across the Pripyat river basin.'
      }
    ],
    wonder: {
      animal: 'European Bison (Zubr) & White Stork',
      dish: 'Crispy Draniki Potato Pancakes, Machanka Stew & Syrniki',
      landmark: 'Mir Castle Complex, Nesvizh Palace & Belovezhskaya Pushcha',
      unesco: 'Mir Castle Complex, Nesvizh Radziwiłł Residence, Białowieża Forest & Struve Geodetic Arc',
      festival: 'Kupalle Midsummer Wreath Night & Kalyady Winter Folk Masquerade',
      contribution: 'UNESCO-protected primeval European bison sanctuary, early East Slavic printing (Francysk Skaryna, 1517), and Marc Chagall’s Vitebsk modernist artistry',
      explorerFact: 'More than 40% of Belarus is blanketed in lush forests and sparkling glacial lakes—and its Belovezhskaya Pushcha shelters wild herds of European bison, the heaviest land mammals in Europe!',
      navigatorSummary: 'Stretching across emerald birch forests, winding Pripyat wetlands, and over 10,000 mirror-like lakes, Belarus preserves Renaissance brick-and-stucco castles, ancient Slavic midsummer rituals, and luminous folk craft.',
      scholarNote: 'Belarusian musical heritage unites archaic Polesian seasonal calendar chants (vesnyanki and Kupalle songs) with virtuosic tsymbaly dulcimer ensembles, duda bagpipes, and finely structured polyphonic rural choruses.',
      flagStory: 'Crimson above meadow green is bordered at the hoist by a woven red-on-white rushnyk folk embroidery pattern—the “Rising Sun” motif symbolizing harvest, hospitality, and ancient textile artistry.'
    },
    landmarks: [
      {
        name: 'Mir Castle Complex',
        lat: 53.4512,
        lon: 26.4729,
        kind: 'heritage',
        state: 'Grodno Region',
        tagline: 'Five-towered 16th-century Gothic-Renaissance fortress mirrored in a tranquil moat pond',
        detail: 'Built with warm red brick and sculpted white plaster niches, Mir Castle seamlessly blends medieval defensive bastions with refined Italianate courtyard galleries.'
      },
      {
        name: 'Nesvizh Palace & Park Ensemble',
        lat: 53.2229,
        lon: 26.6915,
        kind: 'heritage',
        state: 'Minsk Region',
        tagline: 'Baroque Radziwiłł ducal residence encircled by landscaped ponds and botanical avenues',
        detail: 'Designed with Italian architects in the late 16th century, Nesvizh was a cultural beacon boasting one of Central Europe’s earliest printing presses, court theaters, and ornamental gardens.'
      },
      {
        name: 'Belovezhskaya Pushcha Primeval Forest',
        lat: 52.5706,
        lon: 23.8061,
        kind: 'natural',
        state: 'Brest Region',
        tagline: 'Last lowland old-growth European oak-and-spruce woodland sheltering wild zubr bison',
        detail: 'Shared across the border with Poland, this UNESCO wilderness protects 600-year-old oaks, wolves, lynxes, and free-roaming herds of restored European bison.'
      },
      {
        name: 'Brest Fortress & Archaeological Berestye',
        lat: 52.083,
        lon: 23.6552,
        kind: 'heritage',
        state: 'Brest Region',
        tagline: '19th-century star-shaped island citadel beside a preserved 13th-century timber Slavic town',
        detail: 'Standing at the confluence of the Bug and Mukhavets rivers, the site preserves both monumental brick bastions and excavated medieval log streets at the Berestye museum.'
      },
      {
        name: 'Minsk Upper Town & Trinity Suburb',
        lat: 53.9045,
        lon: 27.556,
        kind: 'city',
        state: 'Minsk',
        tagline: 'Pastel riverside gable roofs and neoclassical avenues along the Svislach River',
        detail: 'Rebuilt after 1945 with sweeping granite boulevards alongside restored 19th-century red-tiled riverside townhouses, Minsk’s historic core buzzes with chamber halls and leafy parks.'
      }
    ]
  },

  BE: {
    endonym: 'België / Belgique / Belgien',
    romanizedEndonym: 'België / Belgique',
    languageFamily: 'Indo-European',
    officialLanguage: 'Dutch (Flemish), French & German',
    indigenousLanguage: 'Dutch (Flemish dialects), French (Walloon & Picard regional tongues) & German',
    greeting: {
      native: 'Hallo! Bonjour! Welkom!',
      phraseNative: 'Hallo en bonjour! Ontdek de cultuur en muziek van België.',
      romanized: 'Hallo en bonjour! Ontdek de cultuur en muziek van België.',
      english: 'Hello! Discover the culture and music of Belgium.',
      langTag: 'nl-BE',
      languageName: 'Dutch & French'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'bal_accordion_be',
        name: 'Flemish & Walloon Accordion',
        family: 'Free-Reed Bellows Aerophone',
        voiceType: 'accordion',
        shortDesc: 'A spirited chromatic and diatonic button accordion driving bustling café waltzes, mazurkas, and carnival parades.',
        scholarNote: 'Across Ghent, Antwerp, and Liège, Belgian accordionists bridged French bal-musette swing with Flemish folk dances—fueling both working-class dance halls and the modern European balfolk movement.'
      },
      {
        id: 'doedelzak_be',
        name: 'Flemish Doedelzak (Muchosa)',
        family: 'Two-Drone Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'The historic double-drone bagpipe famously painted at village weddings by Pieter Bruegel the Elder.',
        scholarNote: 'Known as doedelzak in Flanders and muchosa in Hainaut, Belgium’s distinctive bagpipe mounts two drones in a shared wooden stock, reviving Renaissance Kermis fairground dances immortalized in 16th-century Flemish art.'
      },
      {
        id: 'vielle_be',
        name: 'Draailier (Belgian Hurdy-Gurdy)',
        family: 'Wheel-Bowed Keyed Chordophone',
        voiceType: 'nyckelharpa',
        shortDesc: 'A hand-cranked wooden wheel fiddle whose buzzing trompette bridge adds crisp rhythm to medieval dances.',
        scholarNote: 'Rebuilt by master Belgian luthiers from historical archives, the draailier pairs a rosined wooden wheel, melodic tangents, and rhythmic drone buzzes alongside Belgium’s towering UNESCO bronze belfry carillons.'
      }
    ],
    wonder: {
      animal: 'European Red Squirrel & Ardennes Wild Boar',
      dish: 'Crisp Brussels & Liège Waffles, Artisanal Praline Chocolate & Moules-Frites',
      landmark: 'Grand-Place of Brussels & Medieval Canals of Bruges',
      unesco: 'La Grand-Place Brussels, Belfries of Belgium, Historic Bruges & Victor Horta Town Houses',
      festival: 'Brussels Begonia Flower Carpet & UNESCO Carnival of Binche',
      contribution: 'Invention of the saxophone (Adolphe Sax), Franco-Flemish Renaissance polyphony, Flemish oil painting (Van Eyck, Bruegel), Art Nouveau, and graphic novels (Tintin)',
      explorerFact: 'The saxophone was invented in Dinant and Brussels by Belgian instrument-maker Adolphe Sax in the 1840s—and every two years, over 500,000 real begonias turn Brussels’ Grand-Place into a giant living carpet!',
      navigatorSummary: 'Meeting point of Germanic and Romance Europe across trilingual Dutch, French, and German communities, Belgium glows with gilded guildhalls, swan-graced canals, forested Ardennes hills, and legendary chocolate craft.',
      scholarNote: 'Belgium’s musical stature spans Josquin des Prez and the Franco-Flemish Renaissance masters who defined European choral polyphony, Adolphe Sax’s wind revolution, tower carillon bell-art, and Romani jazz titan Django Reinhardt.',
      flagStory: 'Vertical stripes of black, golden yellow, and crimson adapt the medieval heraldry of the Duchy of Brabant—a golden lion with red claws on a black shield—adopted during the 1830 independence revolution.'
    },
    landmarks: [
      {
        name: 'Grand-Place (Grote Markt) of Brussels',
        lat: 50.8467,
        lon: 4.3525,
        kind: 'heritage',
        state: 'Brussels-Capital Region',
        tagline: 'Gilded 17th-century guildhalls framing a soaring Gothic Town Hall spire',
        detail: 'Rebuilt in exuberant Flemish Baroque after 1695, this cobbled square hosts Belgium’s biennial Flower Carpet and anchors a capital famous for Art Nouveau ironwork and comic-strip murals.'
      },
      {
        name: 'Historic Canals & Belfry of Bruges',
        lat: 51.2093,
        lon: 3.2247,
        kind: 'city',
        state: 'West Flanders',
        tagline: 'Intact medieval Hanseatic brick port of stone bridges, swans, and 47 carillon bells',
        detail: 'Preserved nearly untouched since the Flemish Golden Age, Bruges’ 83-meter belfry chimes across stepped-gable guildhouses, lace workshops, and tranquil tree-lined canals.'
      },
      {
        name: 'Gravensteen Castle & Graslei in Ghent',
        lat: 51.0572,
        lon: 3.7208,
        kind: 'heritage',
        state: 'East Flanders',
        tagline: 'Moated 12th-century stone fortress beside riverside medieval grain guildhouses',
        detail: 'Ghent unites a dramatic crusader-era castle with St. Bavo’s Cathedral, home to Jan and Hubert van Eyck’s groundbreaking 1432 Ghent Altarpiece.'
      },
      {
        name: 'Dinant Citadel & Meuse Limestone Cliffs',
        lat: 50.2611,
        lon: 4.9122,
        kind: 'natural',
        state: 'Namur (Wallonia)',
        tagline: 'Sheer riverside cliffs, pear-domed collegiate church, and birthplace of Adolphe Sax',
        detail: 'Tucked along a dramatic gorge in the Belgian Ardennes, Dinant honors the inventor of the saxophone with vibrant giant sax sculptures lining its bridge beneath a cliffside fortress.'
      },
      {
        name: 'Antwerp Cathedral & Historic Diamond Port',
        lat: 51.2204,
        lon: 4.4003,
        kind: 'city',
        state: 'Antwerp',
        tagline: 'Soaring Gothic spire sheltering Peter Paul Rubens’ monumental Baroque canvases',
        detail: 'One of Europe’s great maritime crossroads along the Scheldt River, Antwerp pairs its dazzling iron-and-marble Central Station with pioneering printing history at the Plantin-Moretus Museum.'
      }
    ]
  },

  BA: {
    endonym: 'Bosna i Hercegovina',
    romanizedEndonym: 'Bosna i Hercegovina',
    languageFamily: 'Indo-European',
    officialLanguage: 'Bosnian, Croatian & Serbian',
    indigenousLanguage: 'Bosnian, Croatian & Serbian (South Slavic Shtokavian continuum; rich Ottoman & Sephardic Ladino literary heritage)',
    greeting: {
      native: 'Zdravo! Dobro došli!',
      phraseNative: 'Zdravo! Hajde da istražimo kulturu i muziku Bosne i Hercegovine.',
      romanized: 'Zdravo! Hajde da istražimo kulturu i muziku Bosne i Hercegovine.',
      english: "Hello! Let's explore the culture and music of Bosnia and Herzegovina.",
      langTag: 'bs-BA',
      languageName: 'Bosnian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'sargija_ba',
        name: 'Šargija',
        family: 'Long-Necked Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A bright metallic-voiced Bosnian long-necked lute strummed in shimmering rhythmic drones alongside folk violins.',
        scholarNote: 'Played across northern and central Bosnia—from Posavina to the Žepče hills—the four- to six-string šargija locks into hypnotic polyrhythmic chords accompanying highland izvorni duet singing and brisk kolo circle dances.'
      },
      {
        id: 'sevdah_harmonika_ba',
        name: 'Sevdah Harmonika (Bosnian Accordion)',
        family: 'Chromatic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'An expressive bellows accordion weaving melancholic melismas through Bosnian sevdalinka urban love songs.',
        scholarNote: 'At the core of UNESCO-recognized sevdalinka ensembles since the early 20th century, Bosnian harmonika masters shade Ottoman-inflected augmented seconds with fluid vocal rubato and delicate ornamentation.'
      },
      {
        id: 'bosnian_saz_ba',
        name: 'Bosnian Saz',
        family: 'Fretted Pear-Bodied Lute (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'The intimate traditional long-necked lute that originally accompanied whispered courtyard sevdalinka ballads.',
        scholarNote: 'Usually carved from mulberry or walnut with up to twelve slender steel strings, the Bosnian saz (played by revered sazlije masters) delivers sparse, contemplative counterpoint to sevdah poetry.'
      }
    ],
    wonder: {
      animal: 'Bosnian Mountain Horse & Eurasian Brown Bear',
      dish: 'Ćevapi in Warm Somun Flatbread, Spiral Burek & Copper-Pot Bosnian Coffee',
      landmark: 'Stari Most (Old Bridge) of Mostar & Sarajevo’s Baščaršija',
      unesco: 'Old Bridge Area of Mostar, Mehmed Paša Sokolović Bridge in Višegrad & Medieval Stećci Tombstones',
      festival: 'Sarajevo Film Festival & Stari Most High-Diving Competition',
      contribution: 'UNESCO-inscribed Sevdalinka urban folk song, iconic Ottoman arched stone bridge engineering, and centuries of multi-faith architectural coexistence',
      explorerFact: 'In the heart of Sarajevo, you can walk just a few hundred meters and see a 16th-century Ottoman mosque, an Orthodox church, a Catholic cathedral, and a historic Sephardic synagogue standing as neighbors!',
      navigatorSummary: 'Cradled by emerald karst rivers, forested Dinaric peaks, and cascading travertine falls, Bosnia and Herzegovina bridges Mediterranean Herzegovina and alpine Bosnia in stone archways, copper coffee trays, and soulful sevdah song.',
      scholarNote: 'Sevdalinka—named from the concept of poignant longing—fuses South Slavic lyric poetry with Ottoman modal inflections in slow, deeply ornamented phrases, contrasting vividly with rural Dinaric ganga polyphony and brisk šargija dances.',
      flagStory: 'A golden right-angled triangle mirrors the geographic shape of Bosnia and Herzegovina and its three constituent peoples, bordered by a diagonal chain of white stars on deep blue symbolizing European harmony and infinite skies.'
    },
    landmarks: [
      {
        name: 'Stari Most (Old Bridge) of Mostar',
        lat: 43.3373,
        lon: 17.815,
        kind: 'heritage',
        state: 'Herzegovina-Neretva',
        tagline: 'Graceful 16th-century white-limestone arch soaring 24 meters above the emerald Neretva',
        detail: 'Designed by Mimar Hayruddin in 1566 and painstakingly rebuilt with original quarry stone, Stari Most unites cobbled bazaar towers and a centuries-old summer bridge-diving tradition.'
      },
      {
        name: 'Baščaršija Historic Bazaar of Sarajevo',
        lat: 43.8598,
        lon: 18.4313,
        kind: 'city',
        state: 'Sarajevo Canton',
        tagline: '15th-century Ottoman copper-smithing quarter ringing with café life and craftsmen’s hammers',
        detail: 'Centered around the wooden Sebilj fountain and Gazi Husrev-beg Mosque, Baščaršija’s labyrinthine alleys preserve hand-hammered copperware workshops and fragrant bosanska kafa lounges.'
      },
      {
        name: 'Kravica Travertine Waterfalls',
        lat: 43.1561,
        lon: 17.608,
        kind: 'natural',
        state: 'West Herzegovina',
        tagline: '120-meter curved amphitheater of mossy cascades plunging into turquoise pools',
        detail: 'Carved by the Trebižat River through sunlit karst limestone surrounded by wild figs and poplars, Kravica’s 25-meter curtains of mist rank among the Balkans’ loveliest natural oases.'
      },
      {
        name: 'Mehmed Paša Sokolović Bridge (Višegrad)',
        lat: 43.7824,
        lon: 19.2878,
        kind: 'heritage',
        state: 'Republika Srpska',
        tagline: 'Eleven-arched Ottoman stone masterpiece by architect Mimar Sinan over the Drina',
        detail: 'Immortalized in Ivo Andrić’s Nobel Prize-winning novel “The Bridge on the Drina,” this 1577 limestone crossing features a broad central stone sofa (kapija) built for community conversation.'
      },
      {
        name: 'Sutjeska National Park & Perućica Primeval Forest',
        lat: 43.3292,
        lon: 18.7014,
        kind: 'natural',
        state: 'Foča Region',
        tagline: 'One of Europe’s last untouched primeval beech-and-spruce jungles beneath Mount Maglić',
        detail: 'Sheltering 75-meter Skakavac Waterfall and towering 50-meter spruce trees untouched for millennia, Sutjeska rises to 2,386-meter Maglić, Bosnia and Herzegovina’s highest peak.'
      }
    ]
  },

  BG: {
    endonym: 'България',
    romanizedEndonym: 'Balgariya',
    languageFamily: 'Indo-European',
    officialLanguage: 'Bulgarian',
    indigenousLanguage: 'Bulgarian (South Slavic branch; cradle of the Cyrillic script, with Turkish & Romani regional communities)',
    greeting: {
      native: 'Здравейте! Добре дошли!',
      phraseNative: 'Здравейте! Нека опознаем културата и музиката на България.',
      romanized: 'Zdraveyte! Neka opoznaem kulturata i muzikata na Balgariya.',
      english: "Hello! Let's get to know the culture and music of Bulgaria.",
      langTag: 'bg-BG',
      languageName: 'Bulgarian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'kaba_gaida_bg',
        name: 'Rhodope Kaba Gaida',
        family: 'Low-Pitched Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A velvety, deep-voiced mountain bagpipe whose golden drone anchors haunting Rhodope folk songs.',
        scholarNote: 'Unlike shriller highland bagpipes, southern Bulgaria’s large kaba gaida uses a curved horn-tipped chanter pitched low and warm—famously celebrated in massive open-air ensembles of a hundred pipers on the Rozhen meadows.'
      },
      {
        id: 'kaval_bg',
        name: 'Bulgarian Kaval',
        family: 'Rim-Blown Chromatic Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A three-piece wooden shepherd’s flute famed for velvety low "kaba" tones and dazzling rapid dance ornaments.',
        scholarNote: 'Turned from cornelian cherry or boxwood with eight finger holes and four acoustic "devil’s holes" near the foot, the Bulgarian kaval spans nearly three chromatic octaves across Thracian and Dobrudzhan dances.'
      },
      {
        id: 'gadulka_bg',
        name: 'Gadulka',
        family: 'Pear-Bodied Bowed Lute (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'A vertically held bowed folk fiddle fitted with shimmering sympathetic strings beneath three melody strings.',
        scholarNote: 'Carved from a single block of maple or walnut, the gadulka is stopped laterally with the fingernails rather than pressed to a fingerboard, creating fluid ornaments over asymmetric 7/8 rachenitsa and 11/8 kopanitsa dances.'
      }
    ],
    wonder: {
      animal: 'Balkan Chamois & Eastern Imperial Eagle',
      dish: 'Flaky Cheese Banitsa, Crisp Shopska Salad & Fragrant Rose-Petal Jam',
      landmark: 'Rila Mountain Monastery & Ancient Peninsula of Nessebar',
      unesco: 'Rila Monastery, Boyana Church Frescoes, Ancient Nessebar & Thracian Tomb of Kazanlak',
      festival: 'Kazanlak Valley of Roses Festival & Surva Kukeri Mask Carnival',
      contribution: 'Development of the Cyrillic alphabet (Preslav & Ohrid schools), finest Rosa damascena oil, and UNESCO-listed Bistritsa vocal polyphony',
      explorerFact: 'A traditional Bulgarian mountain song—“Izlel ye Delyo Haydutin” sung by Valya Balkanska with Rhodope kaba gaida—was chosen for NASA’s Voyager Golden Record and is traveling through interstellar space right now!',
      navigatorSummary: 'Sweeping from snow-crowned Rila and Pirin peaks across fragrant rose valleys and Thracian gold sanctuaries to sunny Black Sea headlands, Bulgaria unites ancient Slavic letters with electrifying asymmetric rhythm.',
      scholarNote: 'Bulgarian music is an ethnomusicological marvel of uneven aksak dance meters—5/8 paidushko, 7/8 rachenitsa, 9/8 daichovo, 11/8 kopanitsa—performed by virtuosic kaval, gadulka, and gaida players alongside resonant bell-like women’s choirs singing tight dissonant seconds.',
      flagStory: 'Three horizontal stripes represent peace and liberty (white), the fertile Balkan mountains, forests, and rose valleys (emerald green), and the courage of Bulgaria’s people (crimson red).'
    },
    landmarks: [
      {
        name: 'Rila Monastery',
        lat: 42.1334,
        lon: 23.3401,
        kind: 'heritage',
        state: 'Kyustendil Province',
        tagline: 'Striped-arch alpine sanctuary blanketed in vivid 19th-century outdoor frescoes',
        detail: 'Founded in the 10th century deep inside the pine-clad Rila Mountains, Bulgaria’s grandest monastery preserves carved wooden galleries, medieval manuscripts, and dramatic checkerboard cloisters.'
      },
      {
        name: 'Ancient City of Nessebar',
        lat: 42.6592,
        lon: 27.736,
        kind: 'heritage',
        state: 'Burgas Province',
        tagline: '3,000-year rocky Black Sea peninsula crowned with medieval brick-and-ceramic churches',
        detail: 'Linked to the mainland by a slender causeway, ancient Mesembria layers Thracian fortifications, Byzantine basilicas, and 19th-century wooden maritime houses above lapping waves.'
      },
      {
        name: 'Plovdiv Roman Theatre & Old Town',
        lat: 42.1469,
        lon: 24.7509,
        kind: 'city',
        state: 'Plovdiv Province',
        tagline: 'Europe’s oldest continually inhabited city, draped across hills of painted Revival mansions',
        detail: 'Inhabited for over 8,000 years, Plovdiv boasts a marble 2nd-century Roman theater still hosting summer operas and cobblestone lanes lined with vibrant wooden-balconied merchant homes.'
      },
      {
        name: 'Seven Rila Glacial Lakes',
        lat: 42.2036,
        lon: 23.319,
        kind: 'natural',
        state: 'Kyustendil Province',
        tagline: 'Stepped cirque of seven emerald alpine tarns perched between 2,100 and 2,535 meters',
        detail: 'Each named for its silhouette—including The Tear, The Eye, and The Kidney—these glacial pools are linked by foaming cascades across Bulgaria’s highest mountain range.'
      },
      {
        name: 'Belogradchik Sandstone Rocks & Fortress',
        lat: 43.6231,
        lon: 22.6772,
        kind: 'natural',
        state: 'Vidin Province',
        tagline: '200-meter crimson sandstone spires sculpted by wind around a Roman-era cliff citadel',
        detail: 'Shaped over 230 million years into fantastical silhouettes resembling riders, mushrooms, and castles, Belogradchik’s glowing rock maze shelters a dramatic fortress wedged directly between cliffs.'
      }
    ]
  },

  HR: {
    endonym: 'Hrvatska',
    romanizedEndonym: 'Hrvatska',
    languageFamily: 'Indo-European',
    officialLanguage: 'Croatian',
    indigenousLanguage: 'Croatian (South Slavic branch; Shtokavian, Kajkavian & Chakavian dialects across mainland and Adriatic islands)',
    greeting: {
      native: 'Bok! Dobro došli!',
      phraseNative: 'Bok! Istražimo kulturu i glazbu Hrvatske.',
      romanized: 'Bok! Istražimo kulturu i glazbu Hrvatske.',
      english: "Hi! Let's explore the culture and music of Croatia.",
      langTag: 'hr-HR',
      languageName: 'Croatian'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'tamburica_hr',
        name: 'Tamburica (Slavonian Lute Consort)',
        family: 'Fretted Plucked Lute Family (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A sparkling family of long-necked Croatian lutes played in shimmering multi-part folk orchestras.',
        scholarNote: 'Spanning tiny high-pitched bisernica and brač lead lutes down to the towering berda bass, Slavonian and Zagorje tamburica ensembles deliver rapid tremolos and buoyant harmonies for regional kolo and drmeš dances.'
      },
      {
        id: 'lijerica_hr',
        name: 'Dalmatian Lijerica',
        family: 'Three-String Bowed Pear Lute (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'A nimble three-string knee fiddle accompanying the famous spinning Linđo dance of Dubrovnik’s coast.',
        scholarNote: 'Carved from maple or walnut along the southern Dalmatian littoral and Pelješac peninsula, the lijerica pairs an intense bowed melody with the player’s rhythmic heel stomping to direct spirited couple dances.'
      },
      {
        id: 'sopile_hr',
        name: 'Istrian Sopile',
        family: 'Conical Double-Reed Shawm Pair (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Paired olive-wood shawms sounding the unmistakable narrow-interval Istrian scale along the northern Adriatic.',
        scholarNote: 'Always played in large-and-small pairs (vela and mala sopela), these double-reed pipes articulate UNESCO-inscribed Istrian two-part singing and playing built on an untempered six-note folk scale unique in Europe.'
      }
    ],
    wonder: {
      animal: 'Dalmatian Dog, Eurasian Griffon Vulture & Bottlenose Dolphin',
      dish: 'Black Cuttlefish Risotto, Baked Štrukli Cheese Pastry & Dalmatian Peka',
      landmark: 'Walled Old Town of Dubrovnik & Plitvice Cascading Lakes',
      unesco: 'Old City of Dubrovnik, Plitvice Lakes National Park, Diocletian’s Palace in Split & Šibenik Cathedral',
      festival: 'Dubrovnik Summer Festival & Sinjska Alka Equestrian Tournament',
      contribution: 'Invention of the necktie (cravat), Nikola Tesla’s birthplace (Smiljan), UNESCO Dalmatian Klapa harmony, and Zadar’s wave-powered Sea Organ',
      explorerFact: 'Along the stone seafront of Zadar, 35 hidden underwater organ pipes are tuned so every passing Adriatic wave literally composes soft, dreamy harmonies—the world’s first ocean-powered Sea Organ!',
      navigatorSummary: 'Curving across more than 1,200 sunlit Adriatic islands, Venetian-stone coastal citadels, emerald karst waterfalls, and golden Slavonian plains, Croatia bridges Mediterranean grace and Central European craft.',
      scholarNote: 'Croatia’s astonishing regional soundscape stretches from UNESCO-listed Dalmatian klapa a cappella singing along coastal alleys to Slavonian tamburica orchestras, Dubrovnik lijerica dances, and the archaic untempered Istrian scale.',
      flagStory: 'Pan-Slavic horizontal bands of crimson, white, and royal blue center on Croatia’s red-and-white checkered šahovnica shield, crowned with five historic crests representing Croatia proper, Dubrovnik, Dalmatia, Istria, and Slavonia.'
    },
    landmarks: [
      {
        name: 'Walled Old City of Dubrovnik',
        lat: 42.6407,
        lon: 18.1083,
        kind: 'heritage',
        state: 'Dubrovnik-Neretva',
        tagline: 'Limestone maritime ramparts encircling terracotta roofs and marble Stradun lanes',
        detail: 'Built as the independent Republic of Ragusa, Dubrovnik’s nearly two-kilometer sea walls safeguard Gothic-Renaissance palaces, Europe’s third-oldest pharmacy (1317), and dramatic Adriatic views.'
      },
      {
        name: 'Plitvice Lakes National Park',
        lat: 44.8808,
        lon: 15.616,
        kind: 'natural',
        state: 'Lika-Senj',
        tagline: 'Sixteen terraced turquoise lakes linked by 90 foaming travertine waterfalls',
        detail: 'Constantly sculpted by living moss and mineral-rich limestone tufa barriers inside dense beech forests, Plitvice shifts from sapphire to emerald as mineral light dances across wooden boardwalks.'
      },
      {
        name: 'Diocletian’s Palace & Split Waterfront',
        lat: 43.5081,
        lon: 16.4402,
        kind: 'heritage',
        state: 'Split-Dalmatia',
        tagline: '4th-century Roman imperial fortress transformed into a living labyrinth of cafés and homes',
        detail: 'Constructed in 305 CE from gleaming Brač island limestone, Emperor Diocletian’s retirement palace still frames Split’s peristyle square, cathedral bell tower, and breezy Riva promenade.'
      },
      {
        name: 'Pula Roman Amphitheatre',
        lat: 44.8732,
        lon: 13.8501,
        kind: 'heritage',
        state: 'Istria',
        tagline: '1st-century seaside limestone arena preserving all four of its original stone side towers',
        detail: 'Rising right beside the shimmering Istrian harbor, this extraordinarily complete Roman arena once seated 23,000 spectators and today hosts summer concerts and open-air cinema.'
      },
      {
        name: 'Zadar Sea Organ & Roman Forum',
        lat: 44.1174,
        lon: 15.2201,
        kind: 'city',
        state: 'Zadar',
        tagline: 'Wave-played marble acoustic steps beside 9th-century pre-Romanesque St. Donatus',
        detail: 'Blending ancient Roman paving stones with Nikola Bašić’s luminous solar-powered Greeting to the Sun and wave-driven Sea Organ, Zadar turns coastal sunsets into kinetic art.'
      }
    ]
  },

  CY: {
    endonym: 'Κύπρος / Kıbrıs',
    romanizedEndonym: 'Kypros / Kıbrıs',
    languageFamily: 'Indo-European',
    officialLanguage: 'Greek & Turkish',
    indigenousLanguage: 'Cypriot Greek (Hellenic/Indo-European) & Cypriot Turkish (Turkic co-official), plus Cypriot Maronite Arabic',
    greeting: {
      native: 'Γεια σας! Καλώς ήρθατε! Hoş geldiniz!',
      phraseNative: 'Γεια σας! Ας γνωρίσουμε τον πολιτισμό και τη μουσική της Κύπρου.',
      romanized: 'Geia sas! As gnorisoume ton politismo kai ti mousiki tis Kyprou.',
      english: "Hello! Let's get to know the culture and music of Cyprus.",
      langTag: 'el-CY',
      languageName: 'Greek (Cypriot)'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'bouzouki_greek',
    instruments: [
      {
        id: 'cypriot_laouto_cy',
        name: 'Cypriot Laouto & Bouzouki',
        family: 'Long-Necked Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A richly resonant eight-string island lute supplying rhythmic chordal drive and crystalline Eastern Mediterranean ornament.',
        scholarNote: 'Partnering the folk violin at every Cypriot panigyri feast, the four-double-course laouto articulates modal dromoi scales for spirited syrtos, sousta, and kartzilamades suite dances.'
      },
      {
        id: 'pithkiavli_cy',
        name: 'Pithkiavli',
        family: 'Cane Shepherd Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A reed-cut island shepherd flute voiced in warm pastoral improvisations across the Troodos cedar slopes.',
        scholarNote: 'Hand-carved from Mediterranean giant cane (Arundo donax) with six front finger holes and a thumb hole, the pithkiavli preserves ancient pastoral melodic calls predating modern tempered tuning.'
      },
      {
        id: 'cypriot_violin_cy',
        name: 'Cypriot Folk Violin & Tamboutsia',
        family: 'Bowed Fiddle & Frame Drum (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'A singing island folk violin leading UNESCO-honored tsiattista poetic duels in vibrant modal scales.',
        scholarNote: 'In traditional Cypriot weddings and village squares, a lead violin (violi) and goatskin tamboutsia frame drum accompany tsiattista—spontaneous fifteen-syllable rhyming battles improvised in Cypriot dialect.'
      }
    ],
    wonder: {
      animal: 'Cyprus Mouflon (Agrino) & Green Sea Turtle',
      dish: 'Grilled Halloumi Cheese, Sheftalia & Honey-Soaked Loukoumades',
      landmark: 'Kato Paphos Mosaics & Painted Churches of the Troodos Mountains',
      unesco: 'Paphos Archaeological Park, Painted Churches in the Troodos Region & Choirokoitia Neolithic Village',
      festival: 'Kataklysmos Festival of the Flood & Limassol Carnival',
      contribution: 'UNESCO-inscribed Tsiattista oral poetry, Lefkara intricate needle lace, ancient copper metallurgy (giving copper its Latin name cuprum), and 9,000-year Neolithic settlements',
      explorerFact: 'The English word “copper” actually comes from Cyprus! Ancient Mediterranean civilizations prized the island’s rich copper mines so much that Romans called the metal “aes Cyprium”—metal of Cyprus.',
      navigatorSummary: 'Basking at the sunlit crossroads of the Eastern Mediterranean, Cyprus pairs cedar-scented Troodos mountain villages and UNESCO Byzantine frescoes with sea caves, Neolithic roundhouses, and sparkling hospitality.',
      scholarNote: 'Cypriot folk music shares modal kinship with the Aegean islands and the Levant—highlighting paired kartzilamades dances, agile laouto-and-violin dialogues, and UNESCO-listed tsiattista rhyming duels celebrated across both coastal and highland villages.',
      flagStory: 'Designed in 1960 as a neutral emblem of peace, a crisp white field displays the island’s copper-orange silhouette—honoring Cyprus’s ancient copper ores—cradled above two crossed green olive branches symbolizing harmony between Greek and Turkish Cypriots.'
    },
    landmarks: [
      {
        name: 'Kato Paphos Archaeological Park',
        lat: 34.7574,
        lon: 32.4067,
        kind: 'heritage',
        state: 'Paphos District',
        tagline: 'Sunlit coastal Roman villas paved with exquisitely preserved mythological floor mosaics',
        detail: 'Stretching toward the sapphire sea, Paphos’ Houses of Dionysos, Theseus, and Aion unveil dazzling 2nd- to 5th-century tessera mosaics beside rock-carved Hellenistic Tombs of the Kings.'
      },
      {
        name: 'Painted Churches of the Troodos Mountains',
        lat: 34.9345,
        lon: 32.8819,
        kind: 'heritage',
        state: 'Limassol & Nicosia Districts',
        tagline: 'Steep wooden-shingled mountain chapels hiding jewel-like medieval Byzantine frescoes',
        detail: 'Unassuming stone roofs built to shed mountain snow conceal ten UNESCO-listed chapels—like Panagia tou Araka and St. Nicholas of the Roof—glowing floor-to-ceiling with gold-and-ochre murals.'
      },
      {
        name: 'Choirokoitia Neolithic Settlement',
        lat: 34.7966,
        lon: 33.3436,
        kind: 'heritage',
        state: 'Larnaca District',
        tagline: '9,000-year-old circular stone village offering a rare window into early Mediterranean farming',
        detail: 'Occupied from the 7th millennium BCE on a terraced river hillside, Choirokoitia’s reconstructed mudbrick-and-limestone roundhouses illuminate the dawn of settled island life.'
      },
      {
        name: 'Cape Greco Sea Caves & Natural Arch',
        lat: 34.9617,
        lon: 34.083,
        kind: 'natural',
        state: 'Famagusta District',
        tagline: 'Sculpted golden-limestone arches plunging into crystal-clear turquoise water',
        detail: 'This protected coastal headland at Cyprus’s southeastern tip shelters wild orchids, migratory songbirds, and glowing underwater caves carved by millennia of Mediterranean surf.'
      },
      {
        name: 'Venetian Walls & Old Town of Nicosia',
        lat: 35.1749,
        lon: 33.3642,
        kind: 'city',
        state: 'Nicosia District',
        tagline: 'Eleven-bastion Renaissance star fortress encircling historic sandstone caravanserais',
        detail: 'Encircling the island’s inland capital since 1567, Nicosia’s symmetrical Venetian ramparts enclose narrow artisan alleys, medieval Gothic stonework, and sunlit courtyard museums.'
      }
    ]
  },

  CZ: {
    endonym: 'Česko',
    romanizedEndonym: 'Česko',
    languageFamily: 'Indo-European',
    officialLanguage: 'Czech',
    indigenousLanguage: 'Czech (West Slavic branch; Bohemian, Moravian & Silesian dialects)',
    greeting: {
      native: 'Ahoj! Dobrý den!',
      phraseNative: 'Dobrý den! Objevme kulturu a hudbu Česka.',
      romanized: 'Dobrý den! Objevme kulturu a hudbu Česka.',
      english: "Good day! Let's discover the culture and music of Czechia.",
      langTag: 'cs-CZ',
      languageName: 'Czech'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'nordic_lydian',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'dudy_cz',
        name: 'Bohemian Dudy (Pukl Bagpipes)',
        family: 'Bellows-Driven Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A gentle bellows-blown Bohemian bagpipe carved with a wooden goat’s head and curved brass horn.',
        scholarNote: 'Centered on the folk bastion of Strakonice and Chodsko in southwestern Bohemia, the bellows-powered dudy frees the piper to sing ballads simultaneously while anchoring lyrical triple-time dances and clarinet duets.'
      },
      {
        id: 'cimbal_cz',
        name: 'Moravian Cimbál',
        family: 'Hammered Concert Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A richly resonant hammered string dulcimer shimmering at the heart of Moravian wine-cellar ensembles.',
        scholarNote: 'Across South Moravia’s Slovácko and Valašsko regions, the cimbál drives exuberant verbuňk recruits’ dances (inscribed by UNESCO) and sweeping lyrical melodies that deeply inspired Leoš Janáček.'
      },
      {
        id: 'heligonka_cz',
        name: 'Bohemian Heligonka Accordion',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A bright brass-voiced button accordion born for Bohemia’s joyous 2/4 polka and country brass bands.',
        scholarNote: 'Pioneered by Czech craftsmen in the late 19th century, the heligonka carries the crisp off-beat bounce of the Bohemian polka—the iconic 1830s folk dance that swept ballrooms across the entire planet.'
      }
    ],
    wonder: {
      animal: 'Bohemian Waxwing & Eurasian Lynx',
      dish: 'Svíčková Creamed Roast with Bread Dumplings (Knedlíky) & Fruit Koláče',
      landmark: 'Prague Castle, Charles Bridge & Český Krumlov Horseshoe Bend',
      unesco: 'Historic Centre of Prague, Český Krumlov, Kutná Hora & Lednice-Valtice Landscape',
      festival: 'Prague Spring International Music Festival & UNESCO Ride of the Kings',
      contribution: 'Coined the word “robot” (Karel & Josef Čapek), soft contact lenses (Otto Wichterle), Bohemian crystal glass, and symphonic legends Smetana, Dvořák & Janáček',
      explorerFact: 'The word “robot” entered every world language from a 1920 Czech play by Karel Čapek (coined by his brother Josef)—and Prague’s 600-year-old Astronomical Clock still puts on an animated show every single hour!',
      navigatorSummary: 'Ringed by forested border ranges across historic Bohemia and sunlit Moravian vineyards, Czechia preserves fairytale Baroque squares, sculpted sandstone labyrinths, medieval stone bridges, and deep symphonic devotion.',
      scholarNote: 'Few nations weave village folk music and concert masterpieces so seamlessly: the Bohemian 2/4 polka, Chodsko dudy bagpipes, and Moravian cimbál verbuňk rhythms echo straight through the symphonic poems of Bedřich Smetana, Antonín Dvořák, and Leoš Janáček.',
      flagStory: 'Snowy white above deep crimson preserves Bohemia’s medieval heraldic colors, joined at the hoist in 1920 by a royal-blue chevron representing Moravia and enduring national unity.'
    },
    landmarks: [
      {
        name: 'Prague Castle & Charles Bridge',
        lat: 50.088,
        lon: 14.406,
        kind: 'heritage',
        state: 'Prague',
        tagline: 'World’s largest ancient castle complex linked across the Vltava by 30 Baroque bridge statues',
        detail: 'Founded in the 9th century above the River Vltava, Prague Castle’s Gothic spires of St. Vitus Cathedral gaze down upon 14th-century Charles Bridge and the medieval Astronomical Clock of Old Town Square.'
      },
      {
        name: 'Český Krumlov Historic Town & Castle',
        lat: 48.8109,
        lon: 14.3152,
        kind: 'city',
        state: 'South Bohemia',
        tagline: 'Storybook Renaissance castle perched above a tight S-curve of the Vltava River',
        detail: 'Unchanged for centuries, Český Krumlov protects a cliffside frescoed castle complex complete with one of the world’s few surviving 18th-century Baroque revolving-scenery theaters.'
      },
      {
        name: 'Kutná Hora & St. Barbara’s Cathedral',
        lat: 49.9448,
        lon: 15.2636,
        kind: 'heritage',
        state: 'Central Bohemia',
        tagline: 'Medieval silver-mining boomtown crowned by a soaring tent-roofed Gothic cathedral',
        detail: 'Dedicated to the patron saint of miners, Kutná Hora’s vaulted Gothic jewel celebrates the silver wealth that once minted Europe’s coveted Prague groschen coins.'
      },
      {
        name: 'Bohemian Switzerland & Pravčická Brána',
        lat: 50.8836,
        lon: 14.2814,
        kind: 'natural',
        state: 'Ústí nad Labem',
        tagline: 'Europe’s largest natural sandstone rock arch towering over pine-clad canyons',
        detail: 'Spanning 26.5 meters across eroded Cretaceous seabed cliffs, this dramatic natural bridge crowns a landscape of misty gorges, stone labyrinths, and mossy fern trails.'
      },
      {
        name: 'Lednice-Valtice Cultural Landscape',
        lat: 48.8017,
        lon: 16.8058,
        kind: 'heritage',
        state: 'South Moravia',
        tagline: '200-square-kilometer garden estate of Neo-Gothic châteaux, ponds, and Moravian vineyards',
        detail: 'Sculpted over three centuries into an English-parkland Eden studded with Neo-Gothic spires, classical colonnades, and sunlit wine cellars where cimbál folk bands still gather.'
      }
    ]
  },

  DK: {
    endonym: 'Danmark',
    romanizedEndonym: 'Danmark',
    languageFamily: 'Indo-European',
    officialLanguage: 'Danish',
    indigenousLanguage: 'Danish (North Germanic branch; Jutlandic, Insular & Bornholm dialects, with Faroese & Greenlandic in the Realm)',
    greeting: {
      native: 'Hej! Velkommen!',
      phraseNative: 'Hej! Lad os udforske Danmarks kultur og musik.',
      romanized: 'Hej! Lad os udforske Danmarks kultur og musik.',
      english: "Hello! Let's explore Denmark's culture and music.",
      langTag: 'da-DK',
      languageName: 'Danish'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'nyckelharpa_nordic',
    instruments: [
      {
        id: 'spillemand_fiddle_dk',
        name: 'Danish Spillemand Fiddle',
        family: 'Bowed Folk Fiddle (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'The nimble village dance violin at the center of Fanø Island sønderhoning couple dances and coastal balls.',
        scholarNote: 'Preserved across Jutland and the Wadden Sea island of Fanø, Danish spillemand fiddlers employ crisp bow syncopations and modal double-stops to power buoyant 2/4 sønderhoning and 3/4 polska dances.'
      },
      {
        id: 'bronze_lur_dk',
        name: 'Nordic Bronze Lur',
        family: 'Curved Cast Bronze Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'An iconic S-curved Bronze Age ceremonial horn discovered in pairs across Danish peat bogs.',
        scholarNote: 'Cast via lost-wax metallurgy over 3,000 years ago with mirror-symmetrical twin bells, preserved Danish bronze lurs still sound clear, trombone-like natural harmonics in Copenhagen’s National Museum.'
      },
      {
        id: 'harmonika_dk',
        name: 'Danish Diatonic Harmonika',
        family: 'Free-Reed Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A lively sailor’s and village button accordion brightening island dance halls and midsummer harbor evenings.',
        scholarNote: 'Embraced along Denmark’s 400+ islands since the late 19th century, the nimble button harmonika joins fiddles in driving lively hopsa, rheinlænder, and coastal folk melodies.'
      }
    ],
    wonder: {
      animal: 'Mute Swan (National Bird) & Harbor Porpoise',
      dish: 'Smørrebrød Open-Faced Rye Sandwiches, Frikadeller & Flaky Wienerbrød',
      landmark: 'Colorful Nyhavn Canal of Copenhagen & Kronborg Castle',
      unesco: 'Kronborg Castle (Elsinore), Jelling Viking Runestones, Stevns Klint & Wadden Sea',
      festival: 'Roskilde Music Festival & Midsummer Sankt Hans Bonfires',
      contribution: 'LEGO interlocking bricks (Billund), Hans Christian Andersen fairy tales, Niels Bohr quantum physics, mid-century Nordic design, and offshore wind power',
      explorerFact: 'LEGO bricks were invented in Billund, Denmark, by carpenter Ole Kirk Christiansen—its name blends the Danish words “leg godt” (“play well”)—and Danish wind turbines often generate over half of the nation’s electricity!',
      navigatorSummary: 'Arching across the wind-swept Jutland peninsula and over 400 Baltic and North Sea islands, Denmark pairs Viking runestones, cozy hygge hospitality, and bicycle boulevards with clean-energy leadership.',
      scholarNote: 'Danish music spans 3,000-year-old Bronze Age bog lurs and medieval folk ballads (folkeviser) to Fanø Island spillemand fiddle traditions, Carl Nielsen’s vibrant symphonies, and Denmark’s renowned communal Højskolesangbogen songbook.',
      flagStory: 'Dannebrog—a crisp white Nordic cross on crimson—is documented as the oldest continuously used national state flag in the world, traced in legend to June 1219 and inspiring the cross-flag family across all of Scandinavia.'
    },
    landmarks: [
      {
        name: 'Nyhavn Harbor & Historic Copenhagen',
        lat: 55.6798,
        lon: 12.5914,
        kind: 'city',
        state: 'Capital Region',
        tagline: '17th-century pastel timber waterfront lined with historic tall ships and bicycle bridges',
        detail: 'Once home to Hans Christian Andersen, Nyhavn’s brightly painted merchant houses anchor a green cycling capital famed for Tivoli Gardens, Rosenborg Castle, and bold waterfront architecture.'
      },
      {
        name: 'Kronborg Castle (Elsinore)',
        lat: 56.039,
        lon: 12.6214,
        kind: 'heritage',
        state: 'North Zealand',
        tagline: 'Copper-spired Renaissance sea fortress immortalized as Elsinore in Shakespeare’s Hamlet',
        detail: 'Guarding the narrow Øresund strait between Denmark and Sweden since the 1570s, Kronborg features vast echoing casemates, royal tapestries, and a legendary stone statue of Holger the Dane.'
      },
      {
        name: 'Jelling Viking Mounds & Runestones',
        lat: 55.7564,
        lon: 9.4196,
        kind: 'heritage',
        state: 'Southern Denmark',
        tagline: '10th-century royal burial mounds and the carved granite “birth certificate” of Denmark',
        detail: 'Raised by King Gorm the Old and his son Harald Bluetooth around 965 CE, Jelling’s monumental runestones record the unification of Denmark in vivid Viking ribbon-beast carvings.'
      },
      {
        name: 'Møns Klint White Chalk Cliffs',
        lat: 54.9642,
        lon: 12.5518,
        kind: 'natural',
        state: 'Zealand Region',
        tagline: '128-meter gleaming white Cretaceous sea cliffs crowned by ancient beech forests',
        detail: 'Formed from microscopic marine shells 70 million years ago and uplifted by glaciers, Møns Klint drops straight into luminous turquoise Baltic waters and forms a celebrated Dark Sky Park.'
      },
      {
        name: 'Grenen Sandbar at Skagen',
        lat: 57.7442,
        lon: 10.6481,
        kind: 'natural',
        state: 'North Jutland',
        tagline: 'Shifting golden tip of Denmark where the North Sea and Baltic waves visibly collide',
        detail: 'At mainland Denmark’s northernmost spit, currents from the Skagerrak and Kattegat seas crash head-on beneath the dazzling coastal light that drew 19th-century Skagen impressionist painters.'
      }
    ]
  },

  EE: {
    endonym: 'Eesti',
    romanizedEndonym: 'Eesti',
    languageFamily: 'Uralic',
    officialLanguage: 'Estonian',
    indigenousLanguage: 'Estonian (Finnic branch of Uralic; plus South Estonian Võro, Seto & Mulgi regional tongues)',
    greeting: {
      native: 'Tere! Tere tulemast!',
      phraseNative: 'Tere! Avastame koos Eesti kultuuri ja muusikat.',
      romanized: 'Tere! Avastame koos Eesti kultuuri ja muusikat.',
      english: "Hello! Let's discover Estonia's culture and music together.",
      langTag: 'et-EE',
      languageName: 'Estonian'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'kantele_nordic',
    instruments: [
      {
        id: 'kannel_ee',
        name: 'Estonian Kannel',
        family: 'Baltic-Finnic Plucked Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A luminous carved wooden lap zither whose ringing open chords weave archaic Estonian regilaul folk runes.',
        scholarNote: 'From six-string hollowed-spruce väikekannel to wide chromatic rahvakannel and Seto wing-shaped models, the Estonian kannel bridges ancient Finnic trochaic song and modern Baltic concert music.'
      },
      {
        id: 'torupill_ee',
        name: 'Estonian Torupill',
        family: 'Sealskin Folk Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A resonant coastal bagpipe traditionally fashioned from gray-seal hide to lead energetic island dances.',
        scholarNote: 'Long beloved on Hiiumaa, Saaremaa, and western parishes, the single-reed torupill pairs one to three wooden drones with lively dance reels revived annually at the Viljandi Folk Music Festival.'
      },
      {
        id: 'hiiu_kannel_ee',
        name: 'Hiiu Kannel (Talharpa)',
        family: 'Bowed Baltic Lyre (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'A rare rectangular horsehair-strung bowed lyre played on the knee across Estonia’s western coastal islands.',
        scholarNote: 'Preserved by Estonian-Swedish islanders on Vormsi and Hiiumaa, the bowed hiiu kannel produces an earthy, hypnotic drone-and-melody texture that has sparked an electrifying contemporary Estonian neo-folk wave.'
      }
    ],
    wonder: {
      animal: 'Barn Swallow (National Bird) & Ringed Seal',
      dish: 'Dark Rye Leib Bread, Mulgipuder Barley-Potato Mash & Kama Berry Cream',
      landmark: 'Medieval Spires of Tallinn Old Town & Lahemaa Raised Bogs',
      unesco: 'Historic Centre of Tallinn, Kihnu Cultural Space, Seto Leelo Polyphony & Baltic Song Celebrations',
      festival: 'Laulupidu All-Estonian Song Festival & Viljandi Folk Music Festival',
      contribution: 'UNESCO-inscribed Singing Revolution choral tradition, pioneering digital e-governance (e-Residency), and Arvo Pärt’s luminous tintinnabuli choral music',
      explorerFact: 'Every five years, up to 30,000 singers gather on a single open-air stage in Tallinn for the Laulupidu Song Festival—a choral tradition so powerful it helped win Estonia’s peaceful “Singing Revolution” independence!',
      navigatorSummary: 'Dotted with over 2,200 Baltic islands, fragrant pine-rimmed raised peat bogs, and Europe’s best-preserved medieval Hanseatic fortress capital, Estonia blends ancient Uralic runic folklore with pioneering digital creativity.',
      scholarNote: 'Estonian musical culture spans archaic alliterative regilaul (runo-song) and UNESCO-listed Seto leelo women’s polyphony to bowed hiiu kannel island lyres, massive 30,000-voice choral gatherings, and composer Arvo Pärt’s transcendent tintinnabuli sound world.',
      flagStory: 'Sinimustvalge stacks deep sky blue (heaven, Baltic waters, and loyalty), stark black (fertile dark soil and historic endurance), and pure white (winter snow, birch bark, and the pursuit of liberty).'
    },
    landmarks: [
      {
        name: 'Tallinn Medieval Old Town & Toompea Hill',
        lat: 59.4372,
        lon: 24.7453,
        kind: 'heritage',
        state: 'Harju County',
        tagline: 'Intact Hanseatic limestone ramparts, red-coned watchtowers, and cobblestone merchant lanes',
        detail: 'Crowned by St. Olaf’s soaring spire and Europe’s oldest continuously operating apothecary (1422), Tallinn’s walled upper and lower towns preserve 14th-century guildhalls overlooking the Gulf of Finland.'
      },
      {
        name: 'Lahemaa National Park & Viru Raised Bog',
        lat: 59.4718,
        lon: 25.6378,
        kind: 'natural',
        state: 'Harju & Lääne-Viru',
        tagline: 'Wooden boardwalks winding across mirror-dark peat pools, mossy pines, and glacial boulders',
        detail: 'Estonia’s oldest national park sweeps from historic Baltic manor estates and coastal fishing villages across 5,000-year-old raised bogs scattered with erratic boulders dropped by Ice Age glaciers.'
      },
      {
        name: 'Kuressaare Episcopal Castle (Saaremaa)',
        lat: 58.2469,
        lon: 22.4793,
        kind: 'heritage',
        state: 'Saare County',
        tagline: '14th-century dolomite moat-ringed fortress on Estonia’s windmill-studded largest island',
        detail: 'The only intact medieval castle in the Baltic states, Kuressaare rises from a star-shaped bastion island near Saaremaa’s juniper heaths, thatched windmills, and Kaali meteorite crater.'
      },
      {
        name: 'Tartu University & Historic Emajõgi Quarter',
        lat: 58.3806,
        lon: 26.7203,
        kind: 'city',
        state: 'Tartu County',
        tagline: 'Neoclassical intellectual capital founded in 1632 and cradle of Estonia’s first Song Festival',
        detail: 'Centered on the 1869 birthplace of Laulupidu and one of Northern Europe’s oldest universities, Tartu pairs hilltop medieval cathedral ruins with vibrant wooden-house neighborhoods.'
      },
      {
        name: 'Soomaa National Park & Fifth-Season Wetlands',
        lat: 58.4426,
        lon: 25.0919,
        kind: 'natural',
        state: 'Pärnu & Viljandi',
        tagline: 'Vast wilderness of spring snowmelt floods navigated by UNESCO-listed dugout aspen canoes',
        detail: 'Every spring melt transforms Soomaa’s meadows and forests into a shimmering navigable inland sea explored in traditional haabjas—hand-carved single-log dugout boats crafted by local artisans.'
      }
    ]
  },

  FI: {
    endonym: 'Suomi',
    romanizedEndonym: 'Suomi',
    languageFamily: 'Uralic',
    officialLanguage: 'Finnish & Swedish',
    indigenousLanguage: 'Finnish (Finnic branch of Uralic; plus indigenous Northern, Inari & Skolt Sámi Uralic languages and Swedish)',
    greeting: {
      native: 'Hei! Tervetuloa Suomeen!',
      phraseNative: 'Hei! Tutustutaan yhdessä Suomen kulttuuriin ja musiikkiin.',
      romanized: 'Hei! Tutustutaan yhdessä Suomen kulttuuriin ja musiikkiin.',
      english: "Hello! Let's explore Finland's culture and music together.",
      langTag: 'fi-FI',
      languageName: 'Finnish'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'kantele_nordic',
    instruments: [
      {
        id: 'kantele_fi',
        name: 'Finnish Kantele',
        family: 'Plucked Finnic Box Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'Finland’s silvery-toned national lap zither, mythically crafted from a giant pike’s jawbone in the Kalevala epic.',
        scholarNote: 'Ranging from five-string carved alder kanteles that accompany ancient Karelian runolaulu trochaic chants to 38-string concert instruments with lever mechanisms, its overlapping open partials evoke wind over frozen lakes.'
      },
      {
        id: 'jouhikko_fi',
        name: 'Karelian Jouhikko',
        family: 'Bowed Horsehair Lyre (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'An archaic two- to four-string bowed folk lyre stopped with the back of the fingers against a resonant drone.',
        scholarNote: 'Thriving across Savonia and Karelia for centuries, the hollowed birch jouhikko weaves hypnotic drone-anchored modal dances and remains a signature voice at the Kaustinen Folk Music Festival.'
      },
      {
        id: 'pelimanni_accordion_fi',
        name: 'Kaksirivinen (Pelimanni Accordion)',
        family: 'Two-Row Diatonic Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A spirited Ostrobothnian folk accordion driving Finnish jenkka, polkka, and bittersweet midnight-sun tangos.',
        scholarNote: 'Alongside UNESCO-recognized Kaustinen fiddle playing, the lively two-row button accordion anchors Finland’s pelimanni rural dance tradition and its uniquely melancholic Nordic tango culture.'
      }
    ],
    wonder: {
      animal: 'Saimaa Ringed Seal & Whooper Swan',
      dish: 'Karjalanpiirakka Rye-Crust Rice Pastries, Creamy Lohikeitto Salmon Soup & Arctic Cloudberries',
      landmark: 'Suomenlinna Sea Fortress & Aurora Skies of Finnish Lapland',
      unesco: 'Fortress of Suomenlinna, Old Rauma Wooden Town, Kvarken Archipelago & Sauna Culture',
      festival: 'Kaustinen Folk Music Festival & Juhannus Midsummer Bonfires',
      contribution: 'UNESCO-listed Finnish Sauna culture, Linux open-source operating system, Alvar Aalto organic architecture, Kalevala national epic, and Jean Sibelius’s symphonies',
      explorerFact: 'Finland counts more than 187,000 sparkling lakes and over 3 MILLION saunas for its 5.6 million residents—and in Finnish Lapland the Northern Lights dance across the sky up to 200 nights a year!',
      navigatorSummary: 'Blanketed in silver-birch and spruce taiga mirrored across tens of thousands of glacial lakes up to reindeer-herding Lapland, Finland unites serene forest stewardship, human-centered design, and mythic song.',
      scholarNote: 'Finnish ethnomusicology stretches from ancient Uralic runolaulu rune-singing and Sámi joik across Lapland to UNESCO-listed Kaustinen fiddle ensembles, kantele zither resonance, and Jean Sibelius’s sweeping orchestral landscapes.',
      flagStory: 'Siniristilippu sets a deep lake-blue Nordic cross across a pristine snow-white field—celebrating Finland’s sky, thousands of inland lakes, and long luminous winters since independence in 1918.'
    },
    landmarks: [
      {
        name: 'Suomenlinna Sea Fortress (Helsinki)',
        lat: 60.1455,
        lon: 24.9881,
        kind: 'heritage',
        state: 'Uusimaa',
        tagline: '18th-century star-shaped island bastion spanning six granite islets in Helsinki Harbor',
        detail: 'Constructed across coastal skerries starting in 1748, Suomenlinna pairs grassy granite ramparts, stone dry docks, and artist workshops with breezy Baltic ferry views of Helsinki’s neoclassical skyline.'
      },
      {
        name: 'Rovaniemi & Arctic Circle Lapland',
        lat: 66.5039,
        lon: 25.7294,
        kind: 'natural',
        state: 'Lapland',
        tagline: 'Gateway to Sámi reindeer tundra, midnight summer sun, and winter aurora borealis',
        detail: 'Straddling the Arctic Circle at the confluence of the Kemijoki and Ounasjoki rivers, Finnish Lapland shifts from endless golden summer days to snow-sculpted pine forests beneath dancing green auroras.'
      },
      {
        name: 'Lake Saimaa & Olavinlinna Castle',
        lat: 61.8639,
        lon: 28.9011,
        kind: 'heritage',
        state: 'South Savo',
        tagline: '15th-century three-tower stone castle anchored on a rocky strait in Finland’s largest lake',
        detail: 'Surrounded by the labyrinthine freshwater sanctuary of the critically rare Saimaa ringed seal, medieval Olavinlinna hosts the celebrated Savonlinna Opera Festival inside its vaulted courtyard.'
      },
      {
        name: 'Old Rauma Historic Timber Town',
        lat: 61.1286,
        lon: 21.5112,
        kind: 'city',
        state: 'Satakunta',
        tagline: '600 colorful wooden Nordic merchant houses lining winding medieval cobblestone lanes',
        detail: 'Preserving the largest unified historic wooden town in the Nordic countries, Old Rauma radiates hand-carved window frames, maritime bobbin-lace workshops, and a 15th-century Franciscan stone church.'
      },
      {
        name: 'Kvarken Archipelago Glacial Coast',
        lat: 63.3314,
        lon: 21.1833,
        kind: 'natural',
        state: 'Ostrobothnia',
        tagline: 'Rising coastal labyrinth where Earth’s crust still rebounds 8 millimeters every year',
        detail: 'Freed from the colossal weight of Ice Age glaciers, Kvarken’s ribbed De Geer moraine ridges steadily lift new forested granite islands out of the Gulf of Bothnia within a single human lifetime.'
      }
    ]
  },

  FR: {
    endonym: 'France',
    romanizedEndonym: 'France',
    languageFamily: 'Indo-European',
    officialLanguage: 'French',
    indigenousLanguage: 'French (Gallo-Romance branch; plus Breton [Celtic], Basque [isolate], Occitan, Corsican, Alsatian & Flemish regional tongues)',
    greeting: {
      native: 'Bonjour ! Bienvenue en France !',
      phraseNative: 'Bonjour ! Explorons ensemble la culture et la musique de la France.',
      romanized: 'Bonjour ! Explorons ensemble la culture et la musique de la France.',
      english: "Hello! Let's explore the culture and music of France together.",
      langTag: 'fr-FR',
      languageName: 'French'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'musette_accordion_fr',
        name: 'Accordéon Musette',
        family: 'Chromatic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'The shimmering Parisian chromatic button accordion whose slight dual-reed vibrato defines riverside bal-musette waltzes.',
        scholarNote: 'Born in late 19th-century Paris when Auvergne cabrette bagpipe players met Italian accordion immigrants, the wet-tuned accordéon musette sparked swinging java, valse musette, and chanson française traditions.'
      },
      {
        id: 'vielle_a_roue_fr',
        name: 'Vielle à Roue (French Hurdy-Gurdy)',
        family: 'Wheel-Bowed Keyed Chordophone',
        voiceType: 'nyckelharpa',
        shortDesc: 'A hand-cranked lute-bodied fiddle with wooden keys and a snapping rhythmic drone bridge prized from Auvergne to Berry.',
        scholarNote: 'Continuous bowing from an internal rosined pearwood wheel enables the player’s right wrist to trigger crisp rhythmic "coups de poignet" buzzes (chien) driving energetic 3/8 bourrée dances across central France.'
      },
      {
        id: 'biniou_kozh_fr',
        name: 'Breton Biniou Kozh',
        family: 'High-Pitched Celtic Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'Brittany’s sparkling high-voiced bagpipe, paired inseparably with the double-reed bombarde at lively fest-noz nights.',
        scholarNote: 'Pitched an entire octave higher than Scottish Highland pipes, the biniou kozh trades call-and-response phrases with the bombarde shawm during UNESCO-inscribed Breton fest-noz communal circle dances.'
      }
    ],
    wonder: {
      animal: 'Gallic Rooster & Camargue Wild White Horse',
      dish: 'Flaky Butter Croissants, Provençal Ratatouille & Buckwheat Crêpes Bretonnes',
      landmark: 'Eiffel Tower, Mont-Saint-Michel Abbey & Loire Valley Châteaux',
      unesco: 'Banks of the Seine in Paris, Mont-Saint-Michel, Palace of Versailles, Chartres Cathedral & Lascaux Cave',
      festival: 'Fête de la Musique (June 21 Solstice) & Festival Interceltique de Lorient',
      contribution: 'Metric measurement system, cinema invention (Lumière brothers), Braille tactile script, Impressionist painting, pasteurization, and haute gastronomy',
      explorerFact: 'Because iron expands in warm summer sunshine, Paris’s Eiffel Tower actually grows up to 15 centimeters taller on hot July afternoons than it stands in winter!',
      navigatorSummary: 'Sweeping from Normandy’s tidal Gothic abbey and Loire Renaissance châteaux to snow-crowned Mont Blanc, prehistoric Dordogne caves, and lavender-scented Provence, France radiates artistic brilliance and regional diversity.',
      scholarNote: 'French musical heritage spans medieval Occitan troubadours and Notre-Dame polyphony to Breton fest-noz biniou-bombarde dances, Auvergne vielle à roue bourrées, Corsican paghjella vocal harmony, Parisian musette, and the shimmering orchestral palettes of Debussy and Ravel.',
      flagStory: 'Le Tricolore unites royal white between the historic blue and red of the City of Paris—adopted during the 1789 French Revolution as the enduring banner of Liberté, Égalité, Fraternité.'
    },
    landmarks: [
      {
        name: 'Eiffel Tower & Banks of the Seine (Paris)',
        lat: 48.8584,
        lon: 2.2945,
        kind: 'city',
        state: 'Île-de-France',
        tagline: 'Gustave Eiffel’s 1889 wrought-iron lattice monument anchoring the Louvre and Notre-Dame',
        detail: 'Built for the 1889 Exposition Universelle, the 330-meter tower overlooks bookstall-lined stone quays, medieval islands, and some of Earth’s greatest art museums.'
      },
      {
        name: 'Mont-Saint-Michel Tidal Abbey',
        lat: 48.6361,
        lon: -1.5115,
        kind: 'heritage',
        state: 'Normandy',
        tagline: 'Granite island pyramid crowned by a soaring Gothic Benedictine abbey amid Europe’s mightiest tides',
        detail: 'Rising sheer from vast silver sandbanks where Atlantic tides surge in at galloping speed, Mont-Saint-Michel stacks medieval stone ramparts and vaulted monastery halls straight toward its gilded archangel spire.'
      },
      {
        name: 'Château de Chambord & Loire Valley',
        lat: 47.6161,
        lon: 1.5172,
        kind: 'heritage',
        state: 'Centre-Val de Loire',
        tagline: '440-room French Renaissance forest palace centered on a double-helix staircase inspired by Leonardo da Vinci',
        detail: 'Crowned with an exuberant skyline of 282 sculpted chimneys and slate lanterns, Chambord anchors the Garden of France’s celebrated constellation of riverfront châteaux and vineyards.'
      },
      {
        name: 'Mont Blanc & Chamonix Alpine Valley',
        lat: 45.8326,
        lon: 6.8652,
        kind: 'natural',
        state: 'Auvergne-Rhône-Alpes',
        tagline: 'Western Europe’s highest glacier-capped summit at 4,805 meters above needle-sharp granite aiguilles',
        detail: 'Birthplace of modern mountaineering and the 1924 first Winter Olympics, the Chamonix valley rises straight toward the gleaming ice cap of Mont Blanc and the cascading Mer de Glace glacier.'
      },
      {
        name: 'Lascaux Prehistoric Cave & Vézère Valley',
        lat: 45.0537,
        lon: 1.1679,
        kind: 'heritage',
        state: 'Nouvelle-Aquitaine',
        tagline: '17,000-year-old Paleolithic limestone gallery painted with galloping bulls, horses, and stags',
        detail: 'Discovered by four teenagers in 1940 in the lush Dordogne hills, Lascaux’s mineral-pigment masterpieces reveal the extraordinary artistic mastery of Ice Age Europeans.'
      },
      {
        name: 'Pont du Gard & Provençal Lavender Plateaus',
        lat: 43.9476,
        lon: 4.535,
        kind: 'heritage',
        state: 'Occitanie & Provence',
        tagline: 'Three-tiered 1st-century Roman aqueduct spanning the turquoise Gardon River without mortar',
        detail: 'Precision-cut limestone blocks stacked nearly 50 meters high carried fresh spring water across sun-drenched olive groves and garrigue hills into Roman Nîmes for five centuries.'
      }
    ]
  },

  DE: {
    endonym: 'Deutschland',
    romanizedEndonym: 'Deutschland',
    languageFamily: 'Indo-European',
    officialLanguage: 'German',
    indigenousLanguage: 'German (West Germanic branch; Low German, Bavarian, Swabian, Franconian & recognized Sorbian [Slavic], Frisian & Danish tongues)',
    greeting: {
      native: 'Hallo! Guten Tag!',
      phraseNative: 'Guten Tag! Entdecken wir die Kultur und Musik Deutschlands.',
      romanized: 'Guten Tag! Entdecken wir die Kultur und Musik Deutschlands.',
      english: "Good day! Let's discover the culture and music of Germany.",
      langTag: 'de-DE',
      languageName: 'German'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'alphorn_alpine',
    instruments: [
      {
        id: 'allgau_alphorn_de',
        name: 'Allgäu & Bavarian Alphorn',
        family: 'Carved Spruce Natural Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'A towering wooden mountain horn whose warm brass-like overtones ring across southern Bavarian Alpine peaks.',
        scholarNote: 'Played across the Allgäu, Berchtesgaden, and Black Forest highlands, the traditional valveless wooden horn celebrates pure acoustic harmonics and evening valley echoes during Alpine pastoral festivals.'
      },
      {
        id: 'bavarian_zither_de',
        name: 'Bavarian Hackbrett & Alpine Zither',
        family: 'Plucked & Hammered Zither (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Shimmering tabletop stringed zithers central to southern German Stubenmusik hearth gatherings.',
        scholarNote: 'Pairing delicate fretted melody strings with luminous open chord courses—or struck with wooden mallets on the Bavarian Hackbrett—these zithers weave crystalline folk harmonies alongside Alpine harps.'
      },
      {
        id: 'german_accordion_de',
        name: 'Steirische & German Concertina (Bandoneon)',
        family: 'Free-Reed Bellows Instrument (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'Pioneering German free-reed bellows instruments—including the Krefeld bandoneon—beloved from North Sea shanties to Alpine dances.',
        scholarNote: 'Nineteenth-century Saxony and Krefeld luthiers revolutionized global folk music by inventing the concertina and bandoneon, which still animate Hanseatic harbor songs, Rhineland carnivals, and Bavarian Zwiefacher mixed-meter dances.'
      }
    ],
    wonder: {
      animal: 'White Stork, European Red Fox & Harbor Seal',
      dish: 'Warm Bavarian Pretzels (Brezel), Cheesy Käsespätzle & Black Forest Kirschtorte',
      landmark: 'Neuschwanstein Castle, Brandenburg Gate & Cologne Cathedral',
      unesco: 'Cologne Cathedral, Upper Middle Rhine Valley, Bauhaus Dessau, Museum Island Berlin & Wadden Sea',
      festival: 'Munich Oktoberfest Folk Fair, Cologne Karneval & Winter Weihnachtsmärkte',
      contribution: 'Gutenberg movable-type printing press, symphonic pillars (Bach, Beethoven, Brahms, Clara Schumann), relativity physics (Einstein), Bauhaus design, and modern aspirin',
      explorerFact: 'Germany is home to over 20,000 historic castles perched on river cliffs and hilltops—plus more than 3,200 officially registered regional varieties of artisanal bread!',
      navigatorSummary: 'Stretching from North Sea tidal mudflats and Hanseatic brick ports through castle-lined Rhine gorges and spruce-clad Black Forest ridges to snow-dusted Bavarian Alps, Germany blends monumental music with precision craft.',
      scholarNote: 'Germany’s musical universe encompasses Johann Sebastian Bach’s Baroque counterpoint and Ludwig van Beethoven’s symphonic revolution alongside Bavarian Zwiefacher dances (alternating 2/4 and 3/4 beats), Sorbian bagpipes, and alpine brass-and-zither choirs.',
      flagStory: 'Horizontal stripes of black, red, and gold emerged during the 19th-century democratic movement for German unity—symbolizing unity, justice, and freedom (Einigkeit und Recht und Freiheit).'
    },
    landmarks: [
      {
        name: 'Brandenburg Gate & Museum Island (Berlin)',
        lat: 52.5163,
        lon: 13.3777,
        kind: 'city',
        state: 'Berlin',
        tagline: 'Neoclassical triumphal gate of peaceful reunification beside five world-class riverside museums',
        detail: 'Built in 1791 and crowned by the bronze Quadriga chariot, Brandenburg Gate anchors a vibrant creative capital uniting Spree river islands, Philharmonic acoustics, and modern memorials.'
      },
      {
        name: 'Neuschwanstein Castle (Bavarian Alps)',
        lat: 47.5576,
        lon: 10.7498,
        kind: 'heritage',
        state: 'Bavaria',
        tagline: 'Turreted 19th-century white-limestone Romanesque Revival palace set above emerald Alpine lakes',
        detail: 'Commissioned by King Ludwig II on a craggy spur overlooking Pöllat Gorge, this storybook fortress celebrates medieval Wagnerian legends with muraled halls and sweeping Alpine panoramas.'
      },
      {
        name: 'Cologne Cathedral (Kölner Dom)',
        lat: 50.9413,
        lon: 6.9583,
        kind: 'heritage',
        state: 'North Rhine-Westphalia',
        tagline: 'Twin 157-meter lacy Gothic spires towering beside the Rhine River after 632 years of building',
        detail: 'Begun in 1248 and completed in 1880 following the original medieval parchment plans, Cologne Cathedral houses dazzling stained glass and the gilded medieval Shrine of the Three Kings.'
      },
      {
        name: 'Upper Middle Rhine Valley & Lorelei Rock',
        lat: 50.1392,
        lon: 7.728,
        kind: 'natural',
        state: 'Rhineland-Palatinate',
        tagline: '65-kilometer slate gorge lined with 40 hilltop castles, steep Riesling terraces, and mythic echoes',
        detail: 'Where the sweeping Rhine bends around the 132-meter Lorelei cliff, half-timbered wine villages and romantic medieval fortresses rise steeply on both banks.'
      },
      {
        name: 'Black Forest (Schwarzwald) & Triberg Falls',
        lat: 48.1262,
        lon: 8.2279,
        kind: 'natural',
        state: 'Baden-Württemberg',
        tagline: 'Deep evergreen fir highlands famed for cuckoo-clock workshops, waterfalls, and Brothers Grimm lore',
        detail: 'Shaped by crystal trout streams, high moorland trails, and steep shingled farmhouses, the Schwarzwald cascades down 163-meter Triberg Falls into historic timbered valleys.'
      },
      {
        name: 'Wadden Sea Tidal Flats & Frisian Islands',
        lat: 53.8833,
        lon: 8.7011,
        kind: 'natural',
        state: 'Lower Saxony & Schleswig-Holstein',
        tagline: 'World’s largest unbroken intertidal sand-and-mudflat ecosystem pulsing twice daily with the North Sea',
        detail: 'At low tide, hikers walk miles across rippled seafloors past resting harbor seals and millions of migratory wading birds beneath red-and-white striped lighthouses.'
      }
    ]
  },

  GR: {
    endonym: 'Ελλάδα',
    romanizedEndonym: 'Elláda',
    languageFamily: 'Indo-European',
    officialLanguage: 'Greek',
    indigenousLanguage: 'Modern Greek (Hellenic branch — continuous 3,400-year written lineage; plus Cretan, Pontic, Cypriot & ancient Doric-descended Tsakonian)',
    greeting: {
      native: 'Γεια σας! Καλώς ήρθατε!',
      phraseNative: 'Γεια σας! Ας εξερευνήσουμε τον πολιτισμό και τη μουσική της Ελλάδας.',
      romanized: 'Geia sas! As exerevnisoume ton politismo kai ti mousiki tis Elladas.',
      english: "Hello! Let's explore the culture and music of Greece.",
      langTag: 'el-GR',
      languageName: 'Greek'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'bouzouki_greek',
    instruments: [
      {
        id: 'bouzouki_gr',
        name: 'Greek Bouzouki',
        family: 'Long-Necked Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'Greece’s pear-backed, bright steel-strung lute whose ringing tremolos anchor urban rebetiko and island feasts.',
        scholarNote: 'Evolving from the ancient Greek pandoura and Byzantine tamboura into the classic three-course (trichordo) and four-course (tetrachordo) forms, the bouzouki sparkles across Hijaz, Ousak, and Nikriz modal dromoi.'
      },
      {
        id: 'cretan_lyra_gr',
        name: 'Cretan Lyra',
        family: 'Pear-Shaped Bowed Fiddle (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'Crete’s passionate three-string knee fiddle bowed with fingernail stops for exhilarating island pentozali dances.',
        scholarNote: 'Descended from the 10th-century Byzantine lira, the Cretan lyra rests upright on the musician’s knee while strings are touched sideways by the left fingernails—conversing fiercely with the plucked laouto in improvised mantinades couplets.'
      },
      {
        id: 'klarino_gr',
        name: 'Epirus Klarino & Tsabouna',
        family: 'Folk Woodwind (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Mainland Greece’s soulful folk woodwind voicing gliding mountain moirologia laments and 7/8 kalamatianos dances.',
        scholarNote: 'Across Epirus, Thessaly, and the Peloponnese, master klarino players bend notes microtonally to mirror ancient pentatonic polyphonic vocal laments and joyous panigyria square dances.'
      }
    ],
    wonder: {
      animal: 'Loggerhead Sea Turtle (Caretta caretta), Cretan Kri-Kri Ibex & Mediterranean Monk Seal',
      dish: 'Layered Moussaka, Spanakopita Spinach Filo Pie & Honey-Walnut Baklava',
      landmark: 'Parthenon atop the Acropolis of Athens, Santorini Caldera & Meteora',
      unesco: 'Acropolis of Athens, Sanctuary of Delphi, Meteora Cliff Monasteries, Epidaurus & Medieval Rhodes',
      festival: 'Athens & Epidaurus Ancient Theatre Festival & Apokries Spring Carnival',
      contribution: 'Democracy, Olympic Games, Euclidean geometry, classical drama, Hippocratic medicine, and Pythagorean harmonic ratios',
      explorerFact: 'Greece encompasses around 6,000 sunlit islands across the Aegean and Ionian Seas—and more than 2,500 years ago, Pythagoras discovered right here that musical harmonies obey simple mathematical ratios!',
      navigatorSummary: 'Cradled between luminous indigo seas and marble-ribbed mountains from Mount Olympus to Crete, Greece fuses classical sanctuaries, cliffside Byzantine monasteries, whitewashed Cycladic lanes, and legendary philoxenia warmth.',
      scholarNote: 'Greek musical traditions weave ancient modal theory with living regional diversity: Epirus pentatonic polyphony and gliding klarino, Cretan lyra and mantinades poetry, island nisiotika fiddles, 7/8 kalamatianos and 9/8 zeibekiko rhythms, and UNESCO-inscribed Piraeus rebetiko.',
      flagStory: 'Nine alternating azure-blue and crisp-white horizontal stripes recall the nine syllables of Greece’s independence motto “Eleftheria i Thanatos” (Freedom or Death) alongside a white cross honoring Greek heritage over Aegean blue.'
    },
    landmarks: [
      {
        name: 'The Acropolis & Parthenon of Athens',
        lat: 37.9715,
        lon: 23.7267,
        kind: 'heritage',
        state: 'Attica',
        tagline: '5th-century BCE Pentelic marble Doric masterpiece crowning Athens’ limestone citadel',
        detail: 'Engineered with subtle upward curves (entasis) so its massive columns appear flawlessly straight to the human eye, the Parthenon remains the defining architectural symbol of Classical Greece.'
      },
      {
        name: 'Santorini Volcanic Caldera & Oia',
        lat: 36.4167,
        lon: 25.4324,
        kind: 'natural',
        state: 'South Aegean (Cyclades)',
        tagline: 'Crescent-shaped volcanic sea cliff draped in whitewashed cave houses and cobalt domes',
        detail: 'Sculpted by one of antiquity’s mightiest volcanic eruptions around 1600 BCE—which buried the remarkably preserved Bronze Age fresco town of Akrotiri—Santorini glows scarlet at sunset.'
      },
      {
        name: 'Meteora Cliffside Monasteries',
        lat: 39.7217,
        lon: 21.6306,
        kind: 'heritage',
        state: 'Thessaly',
        tagline: 'Medieval Orthodox sanctuaries balanced impossibly atop 400-meter sandstone sky pillars',
        detail: 'Meaning “suspended in the air,” Meteora’s six active monasteries perch on sheer conglomerate towers once reached only by rope nets and wooden ladders rising out of the Thessalian plain.'
      },
      {
        name: 'Sanctuary of Delphi',
        lat: 38.4824,
        lon: 22.501,
        kind: 'heritage',
        state: 'Central Greece',
        tagline: 'Ancient “navel of the world” carved into the dramatic pine cliffs of Mount Parnassus',
        detail: 'Home to the famed Oracle of Apollo, Delphi’s marble tholos, cliffside stadium, and bronze Charioteer overlook an endless silver sea of olive groves rolling toward the Gulf of Corinth.'
      },
      {
        name: 'Palace of Knossos (Crete)',
        lat: 35.2979,
        lon: 25.1632,
        kind: 'heritage',
        state: 'Crete',
        tagline: 'Labyrinthine Bronze Age Minoan palace adorned with vivid leaping dolphins and bull frescoes',
        detail: 'Europe’s oldest monumental city complex, built around 1900 BCE with multi-story lightwells, crimson tapered columns, and advanced clay plumbing systems.'
      },
      {
        name: 'Mount Olympus National Park',
        lat: 40.0856,
        lon: 22.3586,
        kind: 'natural',
        state: 'Macedonia & Thessaly',
        tagline: '2,917-meter cloud-wreathed mythic throne of the Twelve Olympians above the Aegean Sea',
        detail: 'Rising abruptly from coastal foothills through alpine beech woods to Mytikas summit, Greece’s first national park protects over 1,700 plant species including rare endemic mountain flowers.'
      }
    ]
  },

  HU: {
    endonym: 'Magyarország',
    romanizedEndonym: 'Magyarország',
    languageFamily: 'Uralic',
    officialLanguage: 'Hungarian (Magyar)',
    indigenousLanguage: 'Hungarian / Magyar (Ugric branch of Uralic — uniquely non-Indo-European in the Carpathian Basin)',
    greeting: {
      native: 'Szia! Üdvözöljük Magyarországon!',
      phraseNative: 'Üdvözöljük! Fedezzük fel együtt Magyarország kultúráját és zenéjét.',
      romanized: 'Üdvözöljük! Fedezzük fel együtt Magyarország kultúráját és zenéjét.',
      english: "Welcome! Let's discover the culture and music of Hungary together.",
      langTag: 'hu-HU',
      languageName: 'Hungarian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'cimbalom_hu',
        name: 'Hungarian Concert Cimbalom',
        family: 'Pedaled Hammered Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A dramatic, pedal-damped hammered dulcimer dazzling with lightning arpeggios in Hungarian csárdás ensembles.',
        scholarNote: 'Invented in its modern grand concert form in Budapest by József Schunda in 1874, the four-octave cimbalom pairs cotton-wrapped wooden mallets with a cast-iron frame, enchanting Franz Liszt, Zoltán Kodály, and village Táncház bands alike.'
      },
      {
        id: 'tarogato_hu',
        name: 'Tárogató',
        family: 'Single-Reed Wooden Woodwind (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A dark grenadilla-wood single-reed wind prized for its velvety, aching tone between clarinet and soprano saxophone.',
        scholarNote: 'Reimagined in 1897 by Budapest luthier Vencel József Schunda from an ancient curved battle-shawm, the wooden tárogató became an icon of Hungarian romanticism, Rákóczi laments, and expressive folk solos.'
      },
      {
        id: 'tekerolant_hu',
        name: 'Tekerőlant (Hungarian Hurdy-Gurdy)',
        family: 'Wheel-Bowed Folk Chordophone',
        voiceType: 'nyckelharpa',
        shortDesc: 'The Great Plain’s rustic hand-cranked drone fiddle driving rhythmic stomping dances across the Puszta.',
        scholarNote: 'Preserved especially in the southern Great Plain around Szentes and Szeged, the tekerőlant pairs a snappy rhythmic drone bridge (recsegő) with crisp pentatonic melodies recorded by Béla Bartók.'
      }
    ],
    wonder: {
      animal: 'Puli Corded Herding Dog, Grey Steppe Cattle & Great Bustard',
      dish: 'Paprika-Spiced Gulyás Soup, Crispy Lángos Flatbread & Caramel-Topped Dobos Torte',
      landmark: 'Hungarian Parliament on the Danube, Fisherman’s Bastion & Lake Balaton',
      unesco: 'Banks of the Danube & Buda Castle, Hortobágy Puszta, Hollókő Village, Tokaj Wine Region & Táncház Method',
      festival: 'Mohács Busójárás Winter-Chasing Mask Carnival & Budapest Táncház Folk Festival',
      contribution: 'Rubik’s Cube (Ernő Rubik), modern ballpoint pen (László Bíró), vitamin C isolation (Albert Szent-Györgyi), and Bartók-Kodály ethnomusicology',
      explorerFact: 'Budapest sits atop more than 120 natural hot thermal springs feeding historic Turkish and Art Nouveau bathhouses—and the world’s best-selling puzzle toy, the Rubik’s Cube, was invented right here in 1974!',
      navigatorSummary: 'Cradled inside the sunlit Carpathian Basin along the grand curve of the Danube River, Hungary speaks a distinctive Uralic language and celebrates baroque spas, vast puszta horsemanship, paprika cuisine, and fiery folk strings.',
      scholarNote: 'Béla Bartók and Zoltán Kodály founded modern comparative ethnomusicology by cycling into Carpathian villages with wax-cylinder phonographs—capturing archaic descending pentatonic Magyar melodies, verbunkos recruiting dances, and the UNESCO-listed Táncház urban folk-dance house revival.',
      flagStory: 'Horizontal stripes of crimson (strength and courage), pure white (fidelity and rivers), and emerald green (hope and fertile Carpathian plains) emerged during the 1848 civic reform movement.'
    },
    landmarks: [
      {
        name: 'Hungarian Parliament & Buda Castle District',
        lat: 47.5071,
        lon: 19.0457,
        kind: 'city',
        state: 'Budapest',
        tagline: 'Neo-Gothic riverfront masterpiece of 691 rooms facing hilltop castles across the Danube',
        detail: 'United in 1873 from hilly Buda and cosmopolitan Pest across the iconic Chain Bridge, Budapest crowns the Danube with illuminated domes, thermal Art Nouveau spas, and Europe’s oldest mainland metro line (1896).'
      },
      {
        name: 'Lake Balaton & Tihany Peninsula',
        lat: 46.9142,
        lon: 17.8891,
        kind: 'natural',
        state: 'Veszprém County',
        tagline: 'Central Europe’s largest freshwater lake bisected by a volcanic lavender-scented abbey ridge',
        detail: 'Nicknamed the “Hungarian Sea,” shallow sunlit Lake Balaton glows jade green beneath the 1055 Benedictine Abbey of Tihany—whose charter contains the oldest surviving written phrases in Hungarian.'
      },
      {
        name: 'Hortobágy National Park (Great Puszta)',
        lat: 47.5819,
        lon: 21.1489,
        kind: 'natural',
        state: 'Hajdú-Bihar County',
        tagline: 'Vast horizon-to-horizon Eurasian steppe of nine-arched stone bridges, cranes, and csikós horsemen',
        detail: 'Europe’s largest continuous natural grassland shelters wild Przewalski’s horses, long-horned Hungarian grey cattle, and a shimmering autumn migration of tens of thousands of cranes.'
      },
      {
        name: 'Hollókő Traditional Palóc Village',
        lat: 47.9977,
        lon: 19.5912,
        kind: 'heritage',
        state: 'Nógrád County',
        tagline: 'Whitewashed wooden-veranda cottages nestled beneath a 13th-century hill fortress',
        detail: 'Preserving living Palóc rural architecture and vivid hand-embroidered Easter folk costumes, Hollókő’s cobblestone main street looks virtually unchanged since the 17th century.'
      },
      {
        name: 'Tokaj Historic Wine Region',
        lat: 48.1219,
        lon: 21.4094,
        kind: 'heritage',
        state: 'Borsod-Abaúj-Zemplén',
        tagline: 'Volcanic hillside vineyards and volcanic-tuff cellars crafting golden Aszú since 1571',
        detail: 'Designated the world’s very first officially classified wine region in 1737, Tokaj’s misty river confluences ripen noble-rot Furmint grapes aged inside labyrinthine mossy cellar tunnels.'
      }
    ]
  },

  IS: {
    endonym: 'Ísland',
    romanizedEndonym: 'Ísland',
    languageFamily: 'Indo-European',
    officialLanguage: 'Icelandic',
    indigenousLanguage: 'Icelandic (North Germanic branch — remarkably conservative, allowing modern readers to read 13th-century Norse Sagas directly)',
    greeting: {
      native: 'Halló! Góðan daginn! Velkomin til Íslands!',
      phraseNative: 'Góðan daginn! Kynnumst menningu og tónlist Íslands.',
      romanized: 'Góðan daginn! Kynnumst menningu og tónlist Íslands.',
      english: "Good day! Let's get to know the culture and music of Iceland.",
      langTag: 'is-IS',
      languageName: 'Icelandic'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'nyckelharpa_nordic',
    instruments: [
      {
        id: 'langspil_is',
        name: 'Icelandic Langspil',
        family: 'Bowed Long Box Zither (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'Iceland’s slender wooden drone zither—bowed or plucked along a single fretted melody string beside shimmering drones.',
        scholarNote: 'Crafted from precious Atlantic driftwood across isolated turf farmhouses since at least the 18th century, the langspil accompanied winter kvöldvaka hearth readings and haunting parallel-fifth tvísöngur hymns.'
      },
      {
        id: 'fidla_is',
        name: 'Íslensk Fiðla',
        family: 'Two-String Bowed Box Fiddle (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'An ancient, fretless two-string wooden box fiddle played with a horsehair bow in hypnotic parallel fifths.',
        scholarNote: 'Unique in Northern Europe, the medieval Icelandic fiðla has two strings stretched lengthwise over a tapering rectangular soundbox—stopped from beneath with the fingers to trace archaic Lydian modal chants.'
      },
      {
        id: 'nordic_harp_is',
        name: 'Saga Folk Harp',
        family: 'Plucked Frame Harp (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'A crystalline plucked frame harp evoking glacial streams, Eddic poetic sagas, and modern Icelandic chamber music.',
        scholarNote: 'Referenced in Old Norse Eddic verse and revived alongside choral tvísöngur and rímur epics, luminous acoustic string resonance underpins Iceland’s celebrated contemporary orchestral and vocal scene.'
      }
    ],
    wonder: {
      animal: 'Icelandic Five-Gaited Horse, Arctic Fox & Atlantic Puffin',
      dish: 'Creamy Skyr Cultured Dairy, Geothermal Dark Rye Bread (Rúgbrauð) & Arctic Char',
      landmark: 'Þingvellir Tectonic Rift, Gullfoss Waterfall & Vatnajökull Ice Lagoon',
      unesco: 'Þingvellir National Park (Alþingi 930 CE), Vatnajökull National Park & Surtsey Volcanic Island',
      festival: 'Iceland Airwaves Music Festival & Þjóðhátíð Summer Gathering',
      contribution: 'Alþingi (world’s oldest surviving parliamentary assembly, 930 CE), Icelandic literary Sagas & Eddas, and nearly 100% geothermal-hydro clean electricity',
      explorerFact: 'Iceland straddles the Mid-Atlantic Ridge where two tectonic plates pull apart—so at Þingvellir you can literally walk through the canyon between the North American and Eurasian continents while geysers steam nearby!',
      navigatorSummary: 'Sculpted by active basalt volcanoes, thundering glacial waterfalls, and Europe’s largest ice cap, this North Atlantic island warms its homes, swimming pools, and year-round greenhouses straight from Earth’s volcanic heartbeat.',
      scholarNote: 'Icelandic traditional music preserved archaic medieval treasures lost elsewhere in Europe: rímur alliterative narrative chants and tvísöngur—two-voice singing moving in haunting Lydian parallel fifths accompanied by the driftwood langspil.',
      flagStory: 'A volcanic crimson Nordic cross edged in glacial white across deep North Atlantic blue portrays the island’s defining triad of molten fire, eternal glacier ice, and surrounding ocean.'
    },
    landmarks: [
      {
        name: 'Þingvellir Rift Valley & Alþingi',
        lat: 64.2559,
        lon: -21.1299,
        kind: 'heritage',
        state: 'Southern Region',
        tagline: 'Tectonic canyon walls where Icelanders founded their open-air parliament in 930 CE',
        detail: 'Between towering black basalt cliffs marking the drifting Eurasian and North American plates, chieftains and storytellers gathered every summer at the Law Rock (Lögberg) beside crystal-clear Silfra fissure.'
      },
      {
        name: 'Gullfoss Waterfall & Geysir Geothermal Valley',
        lat: 64.3271,
        lon: -20.1199,
        kind: 'natural',
        state: 'Southern Region',
        tagline: 'Two-tiered glacial canyon roar paired with the erupting hot spring that named every “geyser” on Earth',
        detail: 'Where the Hvítá River plunges 32 meters into a jagged basalt crevice, nearby Strokkur blasts boiling mineral water 25 meters skyward every few minutes across steaming turquoise pools.'
      },
      {
        name: 'Vatnajökull Glacier & Jökulsárlón Lagoon',
        lat: 64.0484,
        lon: -16.1794,
        kind: 'natural',
        state: 'Eastern Region',
        tagline: 'Electric-blue icebergs drifting from Europe’s largest ice cap out onto black-sand Diamond Beach',
        detail: 'Covering 8% of Iceland above active subglacial volcanoes, Vatnajökull calves luminous 1,000-year-old ice sculptures that glide past curious seals into the Atlantic surf.'
      },
      {
        name: 'Mount Kirkjufell & Snæfellsnes Peninsula',
        lat: 64.9417,
        lon: -23.3069,
        kind: 'natural',
        state: 'Western Region',
        tagline: 'Arrowhead-shaped coastal peak mirrored beside foaming waterfalls and sea-bird cliffs',
        detail: 'Rising 463 meters directly out of Breiðafjörður bay, Kirkjufell headlines a volcanic peninsula nicknamed “Iceland in Miniature” for its lava fields, sea arches, and snow-capped Snæfellsjökull.'
      },
      {
        name: 'Reykjavík Old Harbour & Hallgrímskirkja',
        lat: 64.1417,
        lon: -21.9266,
        kind: 'city',
        state: 'Capital Region',
        tagline: 'World’s northernmost sovereign capital, famed for basalt-column church spires and Harpa glass concert hall',
        detail: 'Named “Smoky Bay” for its rising geothermal steam in 874 CE, colorful corrugated-iron townhouses lead to Harpa’s honeycomb glass harbor atrium—an acoustic haven for orchestral and indie music.'
      }
    ]
  },

  IE: {
    endonym: 'Éire',
    romanizedEndonym: 'Éire',
    languageFamily: 'Indo-European',
    officialLanguage: 'Irish (Gaeilge) & English',
    indigenousLanguage: 'Irish / Gaeilge (Goidelic Celtic branch; preserved in living Gaeltacht coastal communities alongside Hiberno-English)',
    greeting: {
      native: 'Dia dhuit! Fáilte go hÉirinn!',
      phraseNative: 'Dia dhuit! Fáilte go hÉirinn — taispeánaimis ceol agus cultúr na hÉireann.',
      romanized: 'Dia dhuit! Fáilte go hÉirinn — taispeánaimis ceol agus cultúr na hÉireann.',
      english: "Hello! Welcome to Ireland — let's experience Ireland's music and culture.",
      langTag: 'en-IE',
      languageName: 'Irish & Hiberno-English'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'celtic_harp',
    instruments: [
      {
        id: 'uilleann_pipes_ie',
        name: 'Uilleann Pipes',
        family: 'Elbow-Bellows Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'Ireland’s sweet-toned indoor bellows bagpipes with three drones and chordal regulators played seated.',
        scholarNote: 'Inscribed by UNESCO as Intangible Cultural Heritage, uilleann (“elbow”) pipes use an underarm bellows instead of mouth-blowing, giving the chanter a two-octave chromatic range capable of both heart-melting slow airs and lightning reels.'
      },
      {
        id: 'irish_harp_ie',
        name: 'Cláirseach (Irish Celtic Harp)',
        family: 'Wire- & Gut-Strung Frame Harp (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Ireland’s shimmering national emblem—the only musical instrument featured on a sovereign state coat of arms.',
        scholarNote: 'Celebrated since medieval Gaelic courts and preserved in Trinity College’s 14th-century Brian Boru harp, traditional wire-strung cláirseach harping inspired blind baroque bard Turlough O’Carolan’s unforgettable dance planxties.'
      },
      {
        id: 'bodhran_ie',
        name: 'Bodhrán Frame Drum',
        family: 'Goatskin Frame Drum (Membranophone)',
        voiceType: 'bodhran',
        shortDesc: 'A handheld goatskin frame drum struck with a double-ended wooden tipper to propel infectious jigs and reels.',
        scholarNote: 'While the right wrist rolls crisp triplet pulses with a bone or hardwood tipper, the left hand presses against the inner drumskin to bend resonant bass pitches in dialogue with fiddles and wooden flutes.'
      }
    ],
    wonder: {
      animal: 'Irish Hare, Atlantic Puffin & Killarney Red Deer',
      dish: 'Warm Buttermilk Soda Bread, Boxty Potato Pancakes & Hearty Irish Stew',
      landmark: 'Cliffs of Moher, Newgrange Passage Tomb & Skellig Michael',
      unesco: 'Brú na Bóinne (Newgrange, 3200 BCE), Skellig Michael Island Monastery & Uilleann Piping',
      festival: 'Fleadh Cheoil na hÉireann Traditional Music Festival & St. Patrick’s Festival',
      contribution: 'Illuminated Book of Kells, four Nobel Prize writers (Yeats, Shaw, Beckett, Heaney), UNESCO Uilleann piping, and joyous global Celtic session music',
      explorerFact: 'Ireland’s prehistoric stone tomb at Newgrange was built around 3200 BCE—over 500 years OLDER than Egypt’s Great Pyramid—and every winter solstice morning, dawn sunlight still threads straight down its 19-meter stone passage!',
      navigatorSummary: 'Known worldwide as the Emerald Isle for its rain-brightened pastures and wild limestone Atlantic headlands, Ireland radiates literary storytelling, Neolithic solar astronomy, and infectious communal music sessions.',
      scholarNote: 'Irish traditional music (trad) thrives in intimate circular sessions where fiddles, wooden flutes, uilleann pipes, concertinas, cláirseach harps, and bodhrán drums spin unbroken medleys of 6/8 jigs, 4/4 reels, hornpipes, and unaccompanied sean-nós (“old-style”) Gaelic singing.',
      flagStory: 'Vertical bands of emerald green (Gaelic and Catholic heritage) and warm orange (historic Protestant tradition) stand equally balanced around a central white band symbolizing lasting peace and brotherhood.'
    },
    landmarks: [
      {
        name: 'Cliffs of Moher',
        lat: 52.9715,
        lon: -9.4309,
        kind: 'natural',
        state: 'County Clare',
        tagline: '214-meter dark shale-and-sandstone sea walls plunging straight into the wild Atlantic',
        detail: 'Stretching eight dramatic kilometers along the Burren limestone coast, these sheer cliffs shelter tens of thousands of nesting puffins, guillemots, and razorbills facing the Aran Islands.'
      },
      {
        name: 'Brú na Bóinne (Newgrange Passage Tomb)',
        lat: 53.6947,
        lon: -6.4755,
        kind: 'heritage',
        state: 'County Meath',
        tagline: '5,200-year-old Neolithic solar temple ringed by spiral-carved megalithic kerbstones',
        detail: 'Older than Stonehenge and Giza, Newgrange’s white-quartz mound features a precision roof-box aligned to flood its cruciform stone chamber with golden light each December 21.'
      },
      {
        name: 'Trinity College & Book of Kells (Dublin)',
        lat: 53.3438,
        lon: -6.2546,
        kind: 'city',
        state: 'County Dublin',
        tagline: '9th-century Celtic illuminated manuscript treasured inside the soaring oak Long Room',
        detail: 'In the heart of literary Dublin, Ireland’s oldest university (1592) safeguards both the intricate interlaced pigments of the Book of Kells and the historic medieval Brian Boru oak harp.'
      },
      {
        name: 'Skellig Michael (Sceilg Mhichíl)',
        lat: 51.7712,
        lon: -10.5407,
        kind: 'heritage',
        state: 'County Kerry',
        tagline: '600 steep hand-cut stone steps climbing a jagged sea pyramid to 6th-century beehive monastic huts',
        detail: 'Twelve kilometers offshore in the North Atlantic, early Gaelic monks balanced dry-stone oratories and terraced herb gardens on knife-edge ledges shared today with booming gannet colonies.'
      },
      {
        name: 'Killarney National Park & Ring of Kerry',
        lat: 52.0114,
        lon: -9.5522,
        kind: 'natural',
        state: 'County Kerry',
        tagline: 'Mirror-still glacial lakes, mossy ancient oakwoods, and Ireland’s highest mountain peaks',
        detail: 'Anchored by Muckross Abbey and Ireland’s only surviving native red deer herd, Killarney frames MacGillycuddy’s Reeks and sweeping Atlantic peninsula coastlines.'
      }
    ]
  },

  IT: {
    endonym: 'Italia',
    romanizedEndonym: 'Italia',
    languageFamily: 'Indo-European',
    officialLanguage: 'Italian',
    indigenousLanguage: 'Italian (Romance branch; alongside living Sardinian, Sicilian, Venetian, Neapolitan, Friulian & Alpine Ladin languages)',
    greeting: {
      native: 'Ciao! Benvenuto!',
      phraseNative: "Ciao! Esploriamo la cultura e la musica d'Italia.",
      romanized: "Ciao! Esploriamo la cultura e la musica d'Italia.",
      english: "Hello! Let's explore Italy's culture and music.",
      langTag: 'it-IT',
      languageName: 'Italian'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'italian_folk',
    instruments: [
      {
        id: 'mandolin_it',
        name: 'Neapolitan Mandolin',
        family: 'Bowl-Backed Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'Italy’s sparkling double-course plucked lute whose rapid fluttering tremolos serenade sunlit coastal piazzas.',
        scholarNote: 'Perfected in 18th-century Naples by the Vinaccia luthier dynasty with four paired steel courses tuned like a violin, the bowl-backed mandolino bridges Vivaldi concertos and soaring Neapolitan song (canzone napoletana).'
      },
      {
        id: 'organetto_it',
        name: 'Organetto (Italian Diatonic Accordion)',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A compact, lightning-fast folk button accordion propelling hypnotic southern tarantella, pizzica, and saltarello dances.',
        scholarNote: 'Handcrafted in the historic accordion capital of Castelfidardo (Marche), the bright two-row organetto interlocks with swirling tambourine (tammorra) rhythms across Calabria, Apulia, Abruzzo, and Sicily.'
      },
      {
        id: 'zampogna_it',
        name: 'Apennine Zampogna',
        family: 'Double-Chanter Folk Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'An ancient shepherd’s goatskin bagpipe with two melody chanters playing rich pastoral harmonies simultaneously.',
        scholarNote: 'Rooted across Molise, Basilicata, Campania, and Sicily, the uniquely polyphonic zampogna plays melody and harmony together on twin conical chanters during winter novenas and mountain harvest feasts.'
      }
    ],
    wonder: {
      animal: 'Italian Grey Wolf, Marsican Brown Bear & Peregrine Falcon',
      dish: 'UNESCO Neapolitan Wood-Fired Pizza, Handmade Tagliatelle & Bronte Pistachio Gelato',
      landmark: 'Colosseum, Venice Grand Canal, Florence Duomo & Dolomites',
      unesco: '60 UNESCO World Heritage Sites (Most on Earth) — Rome, Venice, Florence, Pompeii & Dolomites',
      festival: 'Venice Carnival, Palio di Siena & La Notte della Taranta in Apulia',
      contribution: 'Modern musical notation (Guido of Arezzo’s do-re-mi), opera, the piano (Bartolomeo Cristofori), Cremonese violins (Stradivari), and Renaissance perspective',
      explorerFact: 'Almost every musical tempo word used worldwide—piano, forte, allegro, adagio, crescendo—comes from Italian, AND Italy holds more UNESCO World Heritage Sites (60!) than any other country on Earth!',
      navigatorSummary: 'Stepping like a sun-warmed boot from the pale limestone spires of the Dolomites across Tuscan cypress hills and Roman ruins down to volcanic Sicily, Italy was the crucible of Renaissance art, opera, and culinary mastery.',
      scholarNote: 'Beyond Cremona’s UNESCO-listed violin craft and bel canto opera, Italy’s deep folk mosaic pairs hypnotic southern pizzica and tarantella frame-drum dances with Sardinian UNESCO four-voice cantu a tenore overtone singing and three-pipe launeddas reeds.',
      flagStory: 'Il Tricolore—inspired in Reggio Emilia in 1797—pairs vibrant emerald green (plains, hills, and hope), crisp white (Alpine snows and faith), and deep crimson (patriotism and charity).'
    },
    landmarks: [
      {
        name: 'Colosseum & Roman Forum',
        lat: 41.8902,
        lon: 12.4922,
        kind: 'heritage',
        state: 'Lazio',
        tagline: 'Monumental 1st-century travertine amphitheater at the heart of ancient Rome',
        detail: 'Completed in 80 CE to seat over 50,000 spectators beneath retractable canvas sun-sails, the Flavian Amphitheatre anchors the marble arches and temple columns of the Roman Forum.'
      },
      {
        name: 'Venice Grand Canal & Piazza San Marco',
        lat: 45.4371,
        lon: 12.3326,
        kind: 'city',
        state: 'Veneto',
        tagline: 'Dreamlike lagoon republic spanning 118 islands linked by more than 400 stone bridges',
        detail: 'Gliding along an S-shaped waterway bordered by Gothic-Byzantine palazzi, Venice crowns its lagoon with gold-mosaic St. Mark’s Basilica and Murano’s centuries-old glassblowing furnaces.'
      },
      {
        name: 'Florence Duomo & Historic Renaissance Core',
        lat: 43.7731,
        lon: 11.256,
        kind: 'heritage',
        state: 'Tuscany',
        tagline: 'Filippo Brunelleschi’s self-supporting octagonal terracotta dome crowning the cradle of the Renaissance',
        detail: 'Engineered in 1436 without external wooden scaffolding, Santa Maria del Fiore towers above Michelangelo’s David, Botticelli’s Uffizi canvases, and the medieval goldsmith shops of Ponte Vecchio.'
      },
      {
        name: 'Amalfi Coast & Ancient Pompeii',
        lat: 40.6333,
        lon: 14.6029,
        kind: 'natural',
        state: 'Campania',
        tagline: 'Lemon-terraced Tyrrhenian limestone sea cliffs perched south of Mount Vesuvius',
        detail: 'Vertical pastel cliff villages like Positano and Ravello plunge into cobalt coves just across the peninsula from the extraordinarily preserved 79 CE frescoes and streets of Pompeii.'
      },
      {
        name: 'Dolomites (Tre Cime di Lavaredo)',
        lat: 46.6187,
        lon: 12.3027,
        kind: 'natural',
        state: 'Trentino-Alto Adige & Veneto',
        tagline: 'Pale dolomitic limestone spires that blush glowing coral pink at alpenglow',
        detail: 'Once ancient Triassic coral reefs uplifted into serrated cathedrals of rock, the Dolomites frame Ladin-speaking mountain valleys, turquoise glacial lakes, and dramatic alpine passes.'
      },
      {
        name: 'Mount Etna & Sicilian Valley of the Temples',
        lat: 37.751,
        lon: 14.9934,
        kind: 'natural',
        state: 'Sicily',
        tagline: 'Europe’s tallest active stratovolcano rising 3,357 meters above citrus groves and Greek Doric temples',
        detail: 'Snow-dusted yet perpetually smoking above Ionian orchards, fertile volcanic Mount Etna crowns an island layered with Phoenician, Greek, Roman, Arab, and Norman mosaics.'
      }
    ]
  },

  XK: {
    endonym: 'Kosova / Косово',
    romanizedEndonym: 'Kosova / Kosovo',
    languageFamily: 'Indo-European',
    officialLanguage: 'Albanian & Serbian',
    indigenousLanguage: 'Gheg Albanian (Albanian branch) & Serbian (South Slavic branch), with Turkish, Bosnian & Romani regional communities',
    greeting: {
      native: 'Përshëndetje! Mirë se vini në Kosovë!',
      phraseNative: 'Përshëndetje! Le të zbulojmë kulturën dhe muzikën e Kosovës.',
      romanized: 'Përshëndetje! Le të zbulojmë kulturën dhe muzikën e Kosovës.',
      english: "Hello! Let's discover the culture and music of Kosovo.",
      langTag: 'sq-XK',
      languageName: 'Albanian (Kosovar)'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'cifteli_xk',
        name: 'Kosovar Çifteli',
        family: 'Two-String Long-Necked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'The quintessential high-energy two-string wooden lute animating Drenica and Dukagjini wedding circles and heroic ballads.',
        scholarNote: 'Played throughout Kosovo’s highland odas (traditional guest rooms), the çifteli’s upper melody string races over its hypnotic lower drone in brisk asymmetric 7/8 and 9/8 rhythmic cycles.'
      },
      {
        id: 'sharkia_xk',
        name: 'Kosovar Sharkia',
        family: 'Five-String Plucked Lute (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'A deeper, fuller-voiced five-string cousin of the çifteli prized for rich chordal resonance in northern epic song.',
        scholarNote: 'Strung in three courses (usually 2+1+2 steel wires) across a carved mulberry pear-body, the sharkia anchors multi-voice Kosovar kenge kreshnike recitals and celebratory shota dances.'
      },
      {
        id: 'kavall_xk',
        name: 'Rugova Kavall',
        family: 'End-Blown Mountain Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A breathy shepherd’s wooden flute echoing pastoral mountain calls through the steep gorges of Rugova.',
        scholarNote: 'Carved from mountain ash or plumwood across the Bjeshkët e Nemuna highlands, the rim-blown kavall pairs expressive ornamented improvisations with resonant highland drumming (tupana).'
      }
    ],
    wonder: {
      animal: 'Balkan Lynx, Šarplaninac Mountain Dog & Golden Eagle',
      dish: 'Layered Hearth-Baked Flija Pastry, Tavë Prizreni & Velvety Pristina Macchiato',
      landmark: 'Old Stone Bridge of Prizren, Rugova Canyon & Visoki Dečani Monastery',
      unesco: 'Medieval Monuments in Kosovo (Dečani, Peja Patriarchate, Gračanica & Our Lady of Ljeviš)',
      festival: 'DokuFest International Documentary & Music Festival in Prizren & Sunny Hill Festival',
      contribution: 'Vibrant European youth café culture, historic Prizren silver filigree (filigran) jewelry craft, and UNESCO medieval fresco masterpieces',
      explorerFact: 'Kosovo has Europe’s youngest population—and its traditional dish Flija takes hours of patient teamwork over glowing embers, baking thin batter layers one by one into a crispy sun-ray spiral!',
      navigatorSummary: 'Encircled by the soaring Šar Mountains and dramatic Rugova peaks, Kosovo blends cobbled Ottoman bazaar bridges in Prizren, 14th-century frescoed monasteries, ancient silver filigree art, and irrepressible café energy.',
      scholarNote: 'Kosovar musical life bridges intimate traditional oda gatherings—where çifteli, sharkia, and frame-drum def accompany epic narratives and joyful shota dances—with vibrant contemporary classical, jazz, and international pop talent.',
      flagStory: 'Six bright white stars arch above a golden silhouette of Kosovo on deep European blue, honoring the peaceful coexistence of the nation’s six main cultural communities.'
    },
    landmarks: [
      {
        name: 'Prizren Old Stone Bridge & Kalaja Fortress',
        lat: 42.2094,
        lon: 20.7402,
        kind: 'city',
        state: 'Prizren District',
        tagline: '16th-century arched stone bridge, Sinan Pasha Mosque, and silver filigree lanes below a hilltop citadel',
        detail: 'Straddling the rushing Lumbardhi River at the foot of the Šar Mountains, Prizren is Kosovo’s cultural jewel—buzzing each August with open-air cinema and live music during DokuFest.'
      },
      {
        name: 'Visoki Dečani Monastery',
        lat: 42.5469,
        lon: 20.2662,
        kind: 'heritage',
        state: 'Gjakova District',
        tagline: '14th-century striped marble Romanesque-Byzantine church housing over 1,000 preserved frescoes',
        detail: 'Set beside a chestnut-shaded mountain gorge, Dečani’s soaring marble vault safeguards the largest surviving medieval gallery of Byzantine fresco painting in the Balkans.'
      },
      {
        name: 'Rugova Canyon & Accursed Mountains',
        lat: 42.6683,
        lon: 20.1889,
        kind: 'natural',
        state: 'Peja District',
        tagline: '25-kilometer limestone gorge plunging up to 1,000 meters deep into alpine glacier valleys',
        detail: 'Carved by ancient glaciers and the Peja Bistrica River, Rugova’s towering canyon walls frame dramatic waterfalls, mountain caves, and wildflower pastures along the Peaks of the Balkans trail.'
      },
      {
        name: 'Patriarchate of Peja (Peć)',
        lat: 42.6611,
        lon: 20.2654,
        kind: 'heritage',
        state: 'Peja District',
        tagline: 'Cluster of four interconnected crimson-walled 13th-century domed churches at the mouth of Rugova Gorge',
        detail: 'Sheltered by ancient mulberry trees where the river exits the mountains, this UNESCO sanctuary preserves luminous medieval iconography spanning three consecutive centuries.'
      },
      {
        name: 'Pristina National Library & Newborn Plaza',
        lat: 42.6574,
        lon: 21.1623,
        kind: 'city',
        state: 'Pristina District',
        tagline: '99-domed sculptural modernist landmark in Europe’s liveliest young espresso capital',
        detail: 'Wrapped in geometric steel latticework evoking traditional regional felt caps and woven motifs, Pristina’s unmistakable library anchors university boulevards and creative art spaces.'
      }
    ]
  },

  LV: {
    endonym: 'Latvija',
    romanizedEndonym: 'Latvija',
    languageFamily: 'Indo-European',
    officialLanguage: 'Latvian',
    indigenousLanguage: 'Latvian (Baltic branch of Indo-European — with Latgalian regional language & endangered Uralic Livonian coastal heritage)',
    greeting: {
      native: 'Sveiki! Laipni lūdzam Latvijā!',
      phraseNative: 'Sveiki! Iepazīsim kopā Latvijas kultūru un mūziku.',
      romanized: 'Sveiki! Iepazīsim kopā Latvijas kultūru un mūziku.',
      english: "Hello! Let's discover Latvia's culture and music together.",
      langTag: 'lv-LV',
      languageName: 'Latvian'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'kokles_lv',
        name: 'Latvian Kokles',
        family: 'Carved Baltic Box Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'Latvia’s shimmering carved linden-wood lap zither whose translucent chords illuminate mythic dainas folk quatrains.',
        scholarNote: 'Hollowed traditionally from a single block of linden, maple, or ash with five to thirteen strings (and modern 30+ string concert forms), the kokles rings in quiet meditative clarity across Kurzeme and Latgale.'
      },
      {
        id: 'dudas_lv',
        name: 'Latvian Dūdas (Somu Dūdas)',
        family: 'Single-Drone Baltic Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A spirited Baltic folk bagpipe sounding vibrant melodies across midsummer Jāņi bonfire meadows.',
        scholarNote: 'Attested across Courland and Vidzeme since the 16th century, the traditional wooden-drone dūdas leads brisk circle dances alongside fiddles, jaw harps (vargāns), and rhythmic trīdeksnis jingle rattles.'
      },
      {
        id: 'stabule_lv',
        name: 'Stabule & Birches Shepherd Flute',
        family: 'Wooden Duct Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A warm willow or pinewood pastoral flute echoing across Latvia’s sandy amber beaches and emerald river valleys.',
        scholarNote: 'Played traditionally by rural herders across Vidzeme and Zemgale, the stabule traces the compact diatonic intervals of Latvia’s vast treasury of over one million recorded dainas folk verses.'
      }
    ],
    wonder: {
      animal: 'White Wagtail (National Bird), Black Stork & Baltic Gray Seal',
      dish: 'Hearty Dark Rye Rupjmaize, Gray Peas with Bacon & Layered Rupjmaizes Kārtojums Trifle',
      landmark: 'Art Nouveau Riga, Gauja River Sandstone Cliffs & Venta Rapid Waterfall',
      unesco: 'Historic Centre of Riga, Old Town of Kuldīga, Suiti Cultural Space & Baltic Song and Dance Celebrations',
      festival: 'Jāņi Midsummer Oak-Wreath Solstice & Nationwide Song and Dance Festival',
      contribution: 'World’s richest concentration of Art Nouveau architecture (Riga), over 1.2 million collected dainas folk poems (Krišjānis Barons), and luminous Baltic choral harmony',
      explorerFact: 'Latvia preserves more than 1.2 MILLION traditional four-line folk songs called dainas—kept in a special UNESCO-honored wooden Cabinet of Folksongs—and more than half of the country is blanketed in pine and birch forest!',
      navigatorSummary: 'Bordered by 500 kilometers of white amber-strewn Baltic beaches and fragrant pine forests, Latvia shines with Europe’s grandest Art Nouveau skyline in Riga, medieval river castles, and transcendent massed choirs.',
      scholarNote: 'Latvia’s living musical core revolves around UNESCO-recognized dainas chanting—including archaic drone-based rotāšana solstice melodies and western Suiti women’s burdons polyphony—paired with delicate kokles zithers and 40,000-participant national song festivals.',
      flagStory: 'Deep carmine-red bands sandwiching a slender white stripe form one of the world’s oldest banner designs—recorded in the 1280 Livonian Rhymed Chronicle as the historic standard of ancient Latgalian warriors.'
    },
    landmarks: [
      {
        name: 'Historic Centre & Art Nouveau District of Riga',
        lat: 56.9496,
        lon: 24.1052,
        kind: 'city',
        state: 'Riga',
        tagline: 'Over 800 sculpted Jugendstil façades meeting medieval Hanseatic guildhalls and the Daugava River',
        detail: 'Around Alberta Street and Old Riga’s House of the Black Heads, fantastical stone sphinxes, floral balconies, and spire-topped brick churches create Northern Europe’s most exuberant architectural showcase.'
      },
      {
        name: 'Gauja National Park & Turaida Castle',
        lat: 57.1833,
        lon: 24.85,
        kind: 'natural',
        state: 'Vidzeme',
        tagline: 'Crimson Devonian sandstone river bluffs crowned by a 13th-century red-brick hilltop keep',
        detail: 'Nicknamed the “Switzerland of Vidzeme,” the meandering Gauja valley unites sculpted sandstone caves, forest cableways, and Turaida’s Dainu Hill sculpture park dedicated to Latvian folksong.'
      },
      {
        name: 'Rundāle Baroque Palace',
        lat: 56.4136,
        lon: 24.0247,
        kind: 'heritage',
        state: 'Zemgale',
        tagline: '18th-century summer palace by Winter Palace architect Rastrelli set amid vast French rose gardens',
        detail: 'Glowing with gilded stucco salons, Dutch porcelain stoves, and over 2,200 heritage rose varieties, Rundāle stands as the crowning jewel of Baltic Baroque artistry.'
      },
      {
        name: 'Kuldīga Old Town & Venta Rapid',
        lat: 56.9686,
        lon: 21.9781,
        kind: 'heritage',
        state: 'Kurzeme',
        tagline: 'Europe’s widest natural waterfall (249 meters) beside red-tiled timber houses and a brick arch bridge',
        detail: 'Each spring, migrating vimba fish leap dramatically up the frothy limestone ledges of Ventas Rumba in sight of Kuldīga’s extraordinarily intact 17th-century ducal streetscape.'
      },
      {
        name: 'Cape Kolka & Slītere Coastal Pine Dunes',
        lat: 57.7556,
        lon: 22.6042,
        kind: 'natural',
        state: 'Kurzeme',
        tagline: 'Dramatic pine-fringed horn where open Baltic swells meet the Gulf of Riga in historic Livonian lands',
        detail: 'Home to the indigenous Livonian maritime community, Cape Kolka’s windswept sandbars host one of Europe’s mightiest spring bird-migration corridors.'
      }
    ]
  },

  LI: {
    endonym: 'Liechtenstein',
    romanizedEndonym: 'Liechtenstein',
    languageFamily: 'Indo-European',
    officialLanguage: 'German',
    indigenousLanguage: 'Alemannic Liechtenstein German (High Alemannic & Walser Alpine mountain dialects, with Standard German official)',
    greeting: {
      native: 'Hoi! Grüezi in Liechtenstein!',
      phraseNative: 'Hoi! Entdecken wir die Kultur und Musik von Liechtenstein.',
      romanized: 'Hoi! Entdecken wir die Kultur und Musik von Liechtenstein.',
      english: "Hi! Let's discover the culture and music of Liechtenstein.",
      langTag: 'de-LI',
      languageName: 'German (Liechtenstein)'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'alphorn_alpine',
    instruments: [
      {
        id: 'rheintal_alphorn_li',
        name: 'Rheintal Alpine Horn',
        family: 'Carved Wooden Natural Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'A soaring spruce mountain horn calling across the sunlit Rätikon peaks from Malbun down to the Upper Rhine.',
        scholarNote: 'Shared with neighboring Swiss and Vorarlberg alpine herdsmen, Liechtenstein’s wooden alphorn resonates in open natural harmonics during summer Alpabfahrt cattle descents and national hillside celebrations.'
      },
      {
        id: 'hackbrett_li',
        name: 'Alpine Hackbrett (Hammered Dulcimer)',
        family: 'Trapezoidal Hammered Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A bright wooden hammered dulcimer played with light birch sticks in intimate Alpine village ensembles.',
        scholarNote: 'Closely allied to Appenzell and Vorarlberg mountain string bands, the Liechtenstein Hackbrett adds sparkling rhythmic counterpoint to Walser mountain waltzes and ländler dances.'
      },
      {
        id: 'schwyzerorgeli_li',
        name: 'Alpine Button Accordion (Handorgel)',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A crisp, joyful mountain button accordion anchoring Rhine Valley taverns and traditional folk evenings.',
        scholarNote: 'Accompanying Walser highland singing from Triesenberg to Vaduz, the compact Alpine handorgel weaves bright parallel thirds alongside brass wind choirs and classical chamber ensembles.'
      }
    ],
    wonder: {
      animal: 'Alpine Ibex, Golden Eagle & Eurasian Red Squirrel',
      dish: 'Käsknöpfle (Alpine Cheese Dumplings with Crispy Onions) & Ribel Cornmeal Dish',
      landmark: 'Cliffside Vaduz Castle, Gutenberg Castle & Malbun Alpine Cirque',
      unesco: 'Historic Walser Mountain Heritage, Princely Art Collections & 75-km Liechtenstein Trail',
      festival: 'Staatsfeiertag (August 15 National Day Fireworks) & Vaduz Classic Music Festival',
      contribution: 'World-renowned precision engineering & micro-manufacturing, historic postage-stamp engraving art, and composer Josef Rheinberger’s Romantic organ legacy',
      explorerFact: 'Liechtenstein is one of ONLY TWO doubly landlocked countries on Planet Earth (alongside Uzbekistan)—meaning you must cross at least two international borders just to reach an open ocean—and you can hike the entire country in a single weekend!',
      navigatorSummary: 'Tucked between Switzerland and Austria where emerald Upper Rhine vineyards climb abruptly to the jagged 2,599-meter Rätikon Alps, the Principality of Liechtenstein marries medieval hilltop castles with world-class contemporary art.',
      scholarNote: 'Liechtenstein’s compact musical heritage shines in two worlds: the sweeping Romantic organ and choral works of Vaduz-born master Josef Gabriel Rheinberger, and living Walser Alpine folk traditions of Triesenberg featuring alphorn, Hackbrett, and brass village Harmoniemusik.',
      flagStory: 'Royal blue (radiant Alpine sky) above crimson red (glowing hearth fires and national pride) bears a golden Princely Crown in the canton—added in 1937 after the 1936 Berlin Olympics revealed the earlier crownless banner matched Haiti’s flag!'
    },
    landmarks: [
      {
        name: 'Vaduz Castle (Schloss Vaduz)',
        lat: 47.1394,
        lon: 9.5244,
        kind: 'heritage',
        state: 'Vaduz',
        tagline: '12th-century stone keep perched 120 meters directly above the capital’s sunlit vineyards',
        detail: 'Still the official residence of the Princely Family, Vaduz Castle commands panoramic views across the meandering Upper Rhine toward snow-draped Swiss peaks and hosts open-air National Day gatherings.'
      },
      {
        name: 'Gutenberg Castle (Burg Gutenberg)',
        lat: 47.0644,
        lon: 9.5003,
        kind: 'heritage',
        state: 'Balzers',
        tagline: 'Intact hilltop medieval stone citadel rising above prehistoric Bronze Age archaeological terraces',
        detail: 'Built atop a freestanding 70-meter rock outcrop in southernmost Liechtenstein, Gutenberg Castle frames fragrant rose gardens, medieval walls, and sunlit summer chamber concerts.'
      },
      {
        name: 'Malbun High Alpine Valley',
        lat: 47.1025,
        lon: 9.6078,
        kind: 'natural',
        state: 'Triesenberg',
        tagline: '1,600-meter glacial wildflower bowl ringed by Rätikon limestone ridges and golden-eagle flights',
        detail: 'Settled centuries ago by high-mountain Walser communities, car-quiet Malbun opens direct trails to the dramatic Fürstensteig cliff path and Liechtenstein’s sweeping alpine ridge walks.'
      },
      {
        name: 'Vaduz Städtle & Kunstmuseum',
        lat: 47.1393,
        lon: 9.5221,
        kind: 'city',
        state: 'Vaduz',
        tagline: 'Sculpture-lined pedestrian promenade featuring sleek black-basalt modern art galleries and stamp heritage',
        detail: 'Linking the Parliament building, Postal Museum, and gleaming Kunstmuseum cube—cast from polished Rhine river stones—Vaduz’s intimate core showcases centuries of art and craftsmanship.'
      }
    ]
  },

  LT: {
    endonym: 'Lietuva',
    romanizedEndonym: 'Lietuva',
    languageFamily: 'Indo-European',
    officialLanguage: 'Lithuanian',
    indigenousLanguage: 'Lithuanian (Baltic branch — the most archaic living Indo-European language, retaining ancient Sanskrit-like grammar & Samogitian dialect)',
    greeting: {
      native: 'Labas! Sveiki atvykę į Lietuvą!',
      phraseNative: 'Labas! Atraskime kartu Lietuvos kultūrą ir muziką.',
      romanized: 'Labas! Atraskime kartu Lietuvos kultūrą ir muziką.',
      english: "Hello! Let's discover Lithuania's culture and music together.",
      langTag: 'lt-LT',
      languageName: 'Lithuanian'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'kankles_lt',
        name: 'Lithuanian Kanklės',
        family: 'Plucked Baltic Box Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A graceful carved wooden Baltic zither tuned to crystalline open harmonies for lyrical dainos folk songs.',
        scholarNote: 'Shaped differently across Aukštaitija, Žemaitija, and Suvalkija with five to twelve carved-trough strings (and concert chromatic models), the kanklės is deeply revered in Baltic folklore as an instrument of calm contemplation.'
      },
      {
        id: 'skuduciai_lt',
        name: 'Skudučiai (Sutartinės Polyphonic Pipes)',
        family: 'Interlocking Single-Note Panpipes (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Individual carved ashwood pipes played by a group in rapid hocketing rounds to weave hypnotic UNESCO sutartinės.',
        scholarNote: 'Each musician blows just one or two tuned wooden pipes in brisk interlocking counterpoint—producing crisp, bell-like dissonant seconds that mirror northeastern Lithuania’s UNESCO-listed sutartinės vocal polyphony.'
      },
      {
        id: 'birbyne_lt',
        name: 'Lithuanian Birbynė',
        family: 'Horn-Belled Reed Aerophone',
        voiceType: 'flute',
        shortDesc: 'A pastoral single-reed wooden pipe with a curved cow-horn bell singing warm, soulful Baltic melodies.',
        scholarNote: 'Originally fashioned from bark, straw, or wood by village shepherds and refined into a three-octave folk concert instrument, the birbynė shifts effortlessly from hushed forest laments to spirited village polkas.'
      }
    ],
    wonder: {
      animal: 'White Stork (National Bird — Highest Nesting Density in Europe) & Eurasian Beaver',
      dish: 'Vibrant Pink Šaltibarščiai Cold Beet Soup, Cepelinai Potato Dumplings & Spiky Šakotis Tree Cake',
      landmark: 'Vilnius Baroque Old Town, Trakai Island Castle & Curonian Spit Dunes',
      unesco: 'Vilnius Historic Centre, Curonian Spit, Kernavė Hillforts, Sutartinės Polyphony & Cross-Crafting',
      festival: 'Dainų Šventė Song Festival & Kaziukas Spring Craft Fair in Vilnius',
      contribution: 'UNESCO-listed Sutartinės polyphonic singing, intricate carved-oak kryždirbystė cross-crafting, pioneering laser physics, and M. K. Čiurlionis’s symphonic paintings',
      explorerFact: 'Lithuanian is one of the oldest living Indo-European languages on Earth—linguists still study it to reconstruct ancient Proto-Indo-European roots closely cousin to classical Sanskrit!',
      navigatorSummary: 'Rising from wind-sculpted Baltic sand dunes and amber shores across pine-shaded lake castles to the grandest Baroque old town in Northern Europe, Lithuania treasures mythic folklore, soaring oak carvings, and vivid polyphonic song.',
      scholarNote: 'Northeastern Lithuania’s UNESCO-inscribed sutartinės represent one of Europe’s rarest musical architectures: ancient women’s vocal canons and skudučiai panpipe circles built on shimmering close-interval seconds and hypnotic rhythmic syncopation.',
      flagStory: 'Horizontal bands of sunlit yellow (amber, wheatfields, and wisdom), forest green (meadows, woodlands, and hope), and crimson red (courage and devotion to liberty) were adopted at Lithuania’s 1918 independence.'
    },
    landmarks: [
      {
        name: 'Vilnius Baroque Old Town & Gediminas Tower',
        lat: 54.6868,
        lon: 25.2907,
        kind: 'city',
        state: 'Vilnius County',
        tagline: 'Labyrinth of pastel Baroque church domes, Gothic brickwork, and bohemian Užupis riverside courtyards',
        detail: 'Northern Europe’s largest surviving medieval old town gathers St. Anne’s intricate flame-Gothic façade, 1579 Vilnius University courtyards, and brick Gediminas Tower watching over the Neris and Vilnia confluence.'
      },
      {
        name: 'Trakai Island Castle',
        lat: 54.6522,
        lon: 24.9333,
        kind: 'heritage',
        state: 'Vilnius County',
        tagline: '14th-century red-brick Gothic fortress floating in the sapphire waters of Lake Galvė',
        detail: 'Reached across timber footbridges from wooden Karaim-heritage cottages serving savory kibinai pastries, Trakai served as the fairytale lakeside seat of the Grand Duchy of Lithuania.'
      },
      {
        name: 'Curonian Spit (Kuršių Nerija) Sand Dunes',
        lat: 55.3086,
        lon: 21.0022,
        kind: 'natural',
        state: 'Klaipėda County',
        tagline: '98-kilometer pine-crested ribbon of 50-meter drifting golden dunes separating lagoon and Baltic Sea',
        detail: 'Shared with the southern coast, Nida’s luminous “Baltic Sahara” dunes, painted wooden weathervanes, and fragrant pinewoods inspired Nobel laureate Thomas Mann and generations of painters.'
      },
      {
        name: 'Hill of Crosses (Kryžių Kalnas)',
        lat: 56.0153,
        lon: 23.4167,
        kind: 'heritage',
        state: 'Šiauliai County',
        tagline: 'Sacred meadow knoll shimmering with over 200,000 hand-carved oak crosses and folk sun-motifs',
        detail: 'An extraordinary monument to peaceful resilience and Lithuania’s UNESCO-recognized oak cross-crafting artistry, where wooden shrines chime softly in the northern breeze.'
      },
      {
        name: 'Kernavė Archaeological Hillforts',
        lat: 54.8833,
        lon: 24.85,
        kind: 'heritage',
        state: 'Vilnius County',
        tagline: 'Five sculpted emerald turf hillforts guarding the misty Neris valley since the Paleolithic era',
        detail: 'First medieval capital of the Grand Duchy of Lithuania, Kernavė’s dramatic grass-draped defensive mounds host living archaeology festivals every July.'
      }
    ]
  },

  LU: {
    endonym: 'Lëtzebuerg',
    romanizedEndonym: 'Lëtzebuerg',
    languageFamily: 'Indo-European',
    officialLanguage: 'Luxembourgish, French & German',
    indigenousLanguage: 'Luxembourgish / Lëtzebuergesch (Moselle Franconian West Germanic tongue, spoken alongside French & German)',
    greeting: {
      native: 'Moien! Wëllkomm zu Lëtzebuerg!',
      phraseNative: 'Moien! Entdecke mer zesummen d’Kultur an d’Musek vu Lëtzebuerg.',
      romanized: 'Moien! Entdecke mer zesummen d’Kultur an d’Musek vu Lëtzebuerg.',
      english: "Hello! Let's discover Luxembourg's culture and music together.",
      langTag: 'lb-LU',
      languageName: 'Luxembourgish'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'echternach_accordion_lu',
        name: 'Lëtzebuerger Akkordeon',
        family: 'Chromatic & Diatonic Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A spirited folk bellows accordion guiding dancers through Echternach’s ancient Whit Tuesday procession and Moselle wine fairs.',
        scholarNote: 'Alongside marching brass and fiddles, Luxembourg’s beloved button and piano accordions carry the hypnotic 6/8 “Adam hatte sieben Söhne” tune during Europe’s only surviving UNESCO-listed Hopping Procession.'
      },
      {
        id: 'carillon_harp_lu',
        name: 'Moselle Folk Harp & Carillon',
        family: 'Plucked Harp & Bell Heritage (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Crystalline plucked strings and resonant sandstone-valley tower chimes celebrating the Grand Duchy’s trilingual salon tradition.',
        scholarNote: 'From the medieval abbeys of Echternach—famed for 11th-century illuminated manuscripts—to the sculptural Philharmonie Luxembourg, crystalline harp and bell acoustics frame the country’s musical calendar.'
      },
      {
        id: 'ardenne_flute_lu',
        name: 'Ardennes Wooden Flute',
        family: 'Transverse Folk Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A warm boxwood village flute piping brisk waltzes and polkas across forested Oesling valleys.',
        scholarNote: 'Rooted in northern Oesling rural dances and rustic shepherd tunes, the wooden flute joins clarinet and brass choirs in lively village Kermesse gatherings.'
      }
    ],
    wonder: {
      animal: 'Goldcrest (National Bird), European Red Squirrel & Black Stork',
      dish: 'Judd mat Gaardebounen (Smoked Pork & Broad Beans), Gromperekichelcher Potato Fritters & Plum Quetschentaart',
      landmark: 'Bock Casemates Rock Tunnels, Vianden Hilltop Castle & Mullerthal Gorges',
      unesco: 'City of Luxembourg: Its Old Quarters and Fortifications & Hopping Procession of Echternach',
      festival: 'Echternach Whit Tuesday Dancing Procession & Schueberfouer (Since 1340)',
      contribution: 'World’s first nation with 100% free nationwide public transit, founding pillar of European Union cooperation, and medieval cliff-fortress engineering',
      explorerFact: 'In 2020, Luxembourg became the VERY FIRST country in the world to make every train, tram, and public bus completely FREE for both citizens and visiting travelers!',
      navigatorSummary: 'Nested between Belgium, France, and Germany across terraced Moselle vineyards, dramatic sandstone gorges, and forested Ardennes ridges, the Grand Duchy of Luxembourg blends storybook hilltop castles with trilingual cosmopolitan grace.',
      scholarNote: 'Luxembourg’s signature ethnomusicological treasure is the UNESCO-inscribed Echternach Hopping Procession (Sprangprëssessioun), where over 10,000 participants linked by white handkerchiefs rhythmically hop forward in lockstep to accordions, fiddles, and wind bands.',
      flagStory: 'Horizontal stripes of crimson red, pure white, and bright sky-blue derive from the medieval heraldry of the Counts of Luxembourg—a red lion rampant across blue-and-white bars—distinguishing its luminous azure from the deeper cobalt of the Netherlands.'
    },
    landmarks: [
      {
        name: 'Bock Casemates & Old Quarter of Luxembourg City',
        lat: 49.6114,
        lon: 6.1364,
        kind: 'heritage',
        state: 'Luxembourg Canton',
        tagline: '17-kilometer labyrinth of subterranean rock fortress galleries carved beneath cliff-top bridges',
        detail: 'Nicknamed the “Gibraltar of the North,” Luxembourg City spans deep Alzette and Pétrusse gorges via soaring viaducts linking the medieval Grund valley with panoramic Corniche ramparts.'
      },
      {
        name: 'Vianden Hilltop Castle',
        lat: 49.935,
        lon: 6.2028,
        kind: 'heritage',
        state: 'Vianden Canton',
        tagline: 'Soaring 11th-to-14th-century Romanesque-Gothic fortress perched above the wooded Our Valley',
        detail: 'Built atop Roman defensive foundations and adored by exiled French author Victor Hugo, Vianden Castle boasts a gleaming Byzantine-style decagonal chapel and sweeping northern Ardennes views.'
      },
      {
        name: 'Mullerthal Trail (Little Switzerland)',
        lat: 49.7931,
        lon: 6.3081,
        kind: 'natural',
        state: 'Echternach Canton',
        tagline: 'Mossy beech ravines weaving through towering sculpted sandstone crevices and Schiessentümpel Waterfall',
        detail: 'Carved across ancient Jurassic sandstone formations, Mullerthal’s shaded footpaths thread past stone-arched cascades, narrow rock fissures, and fern-draped boulder labyrinths.'
      },
      {
        name: 'Echternach Abbey & Basilica',
        lat: 49.8136,
        lon: 6.4222,
        kind: 'heritage',
        state: 'Echternach Canton',
        tagline: '698 CE Benedictine sanctuary and focal point of Europe’s centuries-old Hopping Procession',
        detail: 'Luxembourg’s oldest town centers around St. Willibrord’s medieval abbey—once renowned across Europe for its golden-ink scriptorium—and a lively pedestrian square along the Sauer River.'
      },
      {
        name: 'Upper Sûre Lake & Esch-sur-Sûre Castle',
        lat: 49.9106,
        lon: 5.9353,
        kind: 'natural',
        state: 'Wiltz Canton',
        tagline: 'Emerald horseshoe river loop cradling a ruined 10th-century slate fortress amid wooded cliffs',
        detail: 'Surrounded by the protected Upper Sûre Nature Park, this tranquil mountain village and shimmering reservoir preserve rare black storks, old cloth mills, and forested slate ridges.'
      }
    ]
  },

  MT: {
    endonym: 'Malta',
    romanizedEndonym: 'Malta',
    languageFamily: 'Afro-Asiatic',
    officialLanguage: 'Maltese & English',
    indigenousLanguage: 'Maltese / Malti (Semitic branch of Afro-Asiatic — the EU’s sole Semitic official language, rooted in Siculo-Arabic with Sicilian, Italian & English strata)',
    greeting: {
      native: 'Bonġu! Merħba f’Malta!',
      phraseNative: 'Merħba! Ejja niskopru l-kultura u l-mużika ta’ Malta.',
      romanized: 'Merħba! Ejja niskopru l-kultura u l-mużika ta’ Malta.',
      english: "Welcome! Let's discover the culture and music of Malta.",
      langTag: 'mt-MT',
      languageName: 'Maltese'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'italian_folk',
    instruments: [
      {
        id: 'kitarra_ghana_mt',
        name: 'Kitarra tal-Għana (Maltese Folk Guitar)',
        family: 'Plucked Six-String Guitar Consort (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'Interlocking lead and rhythm guitars framing spontaneous rhyming Maltese għana vocal duels.',
        scholarNote: 'In traditional village bars (każini) and seaside festas, a high-tuned lead kitarra tal-prim weaves crisp Mediterranean preludes over two accompaniment guitars for UNESCO-inscribed għana spirtu pront poetic improvisations.'
      },
      {
        id: 'zaqq_mt',
        name: 'Maltese Żaqq',
        family: 'Double-Pipe Island Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'An ancient Mediterranean dog- or calfskin bagpipe with twin cane pipes ending in a carved horn bell.',
        scholarNote: 'Unusually retaining the animal’s legs as decorative tassels and featuring paired cylindrical reed chanters without a separate drone pipe, the żaqq sounds earthy Carnival and harvest melodies alongside the friction drum (żafżafa).'
      },
      {
        id: 'flejguta_mt',
        name: 'Flejguta Reed Flute',
        family: 'Cane Shepherd Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A delicate cane fipple flute hand-cut by Maltese and Gozitan shepherds for sunlit limestone-terrace melodies.',
        scholarNote: 'Fashioned from wild Mediterranean reed growing along Maltese wadis, the flejguta adds breathy pastoral ornaments to traditional folk dances and village fiesta serenades.'
      }
    ],
    wonder: {
      animal: 'Blue Rock Thrush (Il-Merill — National Bird) & Maltese Wall Lizard',
      dish: 'Flaky Pastizzi Ricotta Pastries, Crusty Ftira Flatbread & Traditional Fenkata Stew',
      landmark: 'Honey-Limestone Bastions of Valletta, Ġgantija Temples & Blue Lagoon',
      unesco: 'City of Valletta, Megalithic Temples of Malta (3600 BCE), Ħal Saflieni Hypogeum & Għana Folk Song',
      festival: 'Summer Village Festas with Brass Marches & GħanaFest Mediterranean Folk Festival',
      contribution: 'Earth’s oldest freestanding megalithic stone temples (predating Giza & Stonehenge), unique Semitic-Latin literary tongue, and Baroque maritime fortification engineering',
      explorerFact: 'Malta’s colossal stone temples at Ġgantija and Ħaġar Qim were built around 3600 BCE—a FULL THOUSAND YEARS before Stonehenge or Egypt’s Great Pyramid of Giza!',
      navigatorSummary: 'Anchored at the shimmering crossroads between Sicily and North Africa, the Maltese archipelago blends prehistoric limestone sanctuaries, sunlit Baroque Knights’ harbors, eye-painted luzzu fishing boats, and warm Mediterranean storytelling.',
      scholarNote: 'Maltese music uniquely bridges Sicilian-Italian and North African aesthetics: UNESCO-recognized għana vocal contests pit nimble poets in improvised quatrain duels (spirtu pront) over intricate guitar tremolos, while village brass band clubs (baned) ignite every summer festa.',
      flagStory: 'Equal vertical bands of pure white and vibrant crimson echo the historic red-and-white livery of the Knights of St. John, bearing a silver George Cross in the upper hoist—awarded collectively to the entire island nation in 1942 for extraordinary courage.'
    },
    landmarks: [
      {
        name: 'Valletta Grand Harbour & Baroque Bastions',
        lat: 35.8989,
        lon: 14.5146,
        kind: 'city',
        state: 'Valletta',
        tagline: '16th-century honey-colored limestone fortress capital of gilded St. John’s Co-Cathedral and wooden balconies',
        detail: 'Planned as a gleaming Renaissance grid on a peninsula between two deep natural harbors, Valletta houses Caravaggio’s monumental “Beheading of Saint John the Baptist” inside dazzling baroque vaults.'
      },
      {
        name: 'Ħaġar Qim & Mnajdra Megalithic Temples',
        lat: 35.8278,
        lon: 14.4422,
        kind: 'heritage',
        state: 'Qrendi (South Malta)',
        tagline: '5,600-year-old corbelled limestone temples aligned to sunrise on the solstices and equinoxes',
        detail: 'Facing the uninhabited sea crag of Filfla across wild thyme hills, Mnajdra’s doorways frame exact astronomical sunbeams carved by Neolithic island builders over five millennia ago.'
      },
      {
        name: 'Ġgantija Megalithic Temples (Gozo)',
        lat: 36.0472,
        lon: 14.2692,
        kind: 'heritage',
        state: 'Gozo',
        tagline: 'Towering clover-leaf stone walls erected from 50-ton limestone slabs around 3600 BCE',
        detail: 'Named by local folklore after mythical giants who alone seemed capable of lifting its colossal boulders, Ġgantija ranks among the oldest freestanding architectural monuments on Earth.'
      },
      {
        name: 'Mdina — The Silent City',
        lat: 35.8858,
        lon: 14.4031,
        kind: 'heritage',
        state: 'Northern Region',
        tagline: 'Car-quiet hilltop walled medieval capital of narrow ochre alleys and Norman-Baroque palazzi',
        detail: 'Once the Phoenician and Roman center of Malta, lamp-lit Mdina rises 200 meters above terraced orchards with sweeping rampart vistas all the way across the island to Valletta’s dome.'
      },
      {
        name: 'Blue Lagoon & Sea Caves of Comino',
        lat: 36.0136,
        lon: 14.3242,
        kind: 'natural',
        state: 'Comino',
        tagline: 'Crystalline pale-white sand channel glowing electric cyan between eroded limestone sea arches',
        detail: 'Lying between Malta and rural Gozo, tiny car-free Comino Island shelters garigue wildflower trails, migratory seabirds, and luminous turquoise swimming coves.'
      }
    ]
  },

  MD: {
    endonym: 'Moldova',
    romanizedEndonym: 'Moldova',
    languageFamily: 'Indo-European',
    officialLanguage: 'Romanian',
    indigenousLanguage: 'Romanian (Eastern Romance branch; plus Gagauz [Turkic], Ukrainian & Russian regional communities)',
    greeting: {
      native: 'Bună ziua! Bine ați venit în Moldova!',
      phraseNative: 'Bună ziua! Să descoperim cultura și muzica Moldovei.',
      romanized: 'Bună ziua! Să descoperim cultura și muzica Moldovei.',
      english: "Good day! Let's discover the culture and music of Moldova.",
      langTag: 'ro-MD',
      languageName: 'Romanian (Moldovan)'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'nai_md',
        name: 'Moldovan Nai (Curved Pan Flute)',
        family: 'Concave Multi-Tube Panpipes (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A sweeping 20-to-24-pipe bamboo or elderwood pan flute famed for soaring lyric doina improvisations and lightning sârba dances.',
        scholarNote: 'Shared across Moldovan and Romanian traditions and honed to dazzling virtuosity by Chișinău conservatory masters, the gently curved nai bends pitch seamlessly through microtonal lip tilting.'
      },
      {
        id: 'tambal_md',
        name: 'Moldovan Țambal (Hammered Dulcimer)',
        family: 'Pedaled Hammered Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A sparkling hammered string dulcimer supplying shimmering cascades and fiery syncopation to village taraf bands.',
        scholarNote: 'At the rhythmic core of Moldovan lăutari ensembles (tarafuri), rapid-fire țambal mallets anchor spiraling hora circle dances, brisk bătută stomps, and festive vineyard harvest celebrations.'
      },
      {
        id: 'lautar_accordion_md',
        name: 'Lăutar Accordion',
        family: 'Chromatic Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'An agile folk accordion weaving rapid trills and expressive bellows swells through Moldovan weddings and festivals.',
        scholarNote: 'Partnering violin, trumpet, nai, and cobza lute across the rolling Codru hills, the Moldovan accordion drives joyous communal dances from joyful spring Mărțișor celebrations to autumn wine harvests.'
      }
    ],
    wonder: {
      animal: 'Aurochs (Historic Heraldic Emblem), European Souslik & White Stork',
      dish: 'Flaky Plăcinte Filled Pastries, Golden Mămăligă Polenta & Sarmale Vine-Leaf Rolls',
      landmark: 'Orheiul Vechi Cliffside Cave Monastery & Mileștii Mici Underground Wine City',
      unesco: 'Struve Geodetic Arc, Traditional Wall-Carpet Craftsmanship (Scoarțe) & Mărțișor Spring Heritage',
      festival: 'Mărțișor International Music Festival (March 1) & National Wine Day in Chișinău',
      contribution: 'World’s largest subterranean wine collection (Mileștii Mici, 200 km of limestone tunnels), UNESCO woven floral wall carpets, and virtuosic lăutar folk ensembles',
      explorerFact: 'Beneath the green hills outside Chișinău lies Mileștii Mici—a 200-kilometer underground limestone labyrinth with street names like Cabernet and Pinot, holding over 1.5 million bottles in the world’s largest wine cellar!',
      navigatorSummary: 'Rolling across sun-warmed vineyard valleys, lush Codru oak forests, and dramatic limestone river bends between the Prut and Dniester rivers, Moldova welcomes visitors with ancient cave monasteries, woven floral textiles, and generous hospitality.',
      scholarNote: 'Moldovan folk music glows with the expressive spirit of village lăutari bands—pairing improvised free-rhythm doina laments on curved wooden nai panpipes with exhilarating, accelerating hora, sârba, and bătută circle dances.',
      flagStory: 'Vertical blue, yellow, and red bands carry Moldova’s coat of arms at center: a golden eagle holding a cross, olive branch, and scepter behind a shield featuring the ancient Moldavian aurochs head framed by star, rose, and crescent.'
    },
    landmarks: [
      {
        name: 'Orheiul Vechi Cave Monastery & Limestone Gorge',
        lat: 47.3025,
        lon: 28.9722,
        kind: 'heritage',
        state: 'Orhei District',
        tagline: '13th-century Orthodox monastery hand-carved straight into a dramatic curving limestone river ridge',
        detail: 'Where the Răut River loops through a sunlit prehistoric coral-reef canyon, hermit monks chiseled domed cliff chapels overlooking painted blue-shuttered rural villages and ancient Dacian ramparts.'
      },
      {
        name: 'Mileștii Mici Underground Wine Galleries',
        lat: 46.9219,
        lon: 28.8189,
        kind: 'heritage',
        state: 'Ialoveni District',
        tagline: '200-kilometer subterranean limestone cellar network recognized as Earth’s largest wine collection',
        detail: 'Carved from white coquina limestone mined to build Chișinău, these naturally 12°C underground avenues preserve historic vintages in massive oak casks and mossy bottle vaults.'
      },
      {
        name: 'Soroca Medieval Stone Fortress',
        lat: 48.1617,
        lon: 28.3053,
        kind: 'heritage',
        state: 'Soroca District',
        tagline: 'Perfectly circular 15th-century five-tower limestone bastion standing sentry along the Dniester River',
        detail: 'Fortified in stone in 1543 by Voivode Petru Rareș using golden-ratio medieval geometry, Soroca Fortress guarded vital river crossings along the northern border of historic Moldavia.'
      },
      {
        name: 'Chișinău Cathedral Park & Triumphal Arch',
        lat: 47.0247,
        lon: 28.8325,
        kind: 'city',
        state: 'Chișinău',
        tagline: 'Leafy green boulevard capital framed by white limestone architecture and lively open-air folk stages',
        detail: 'Built largely from warm pale local limestone amid sprawling botanical parks and rose gardens, Chișinău bursts into music every March for the renowned Mărțișor spring arts festival.'
      },
      {
        name: 'Saharna Monastery Gorge & Waterfalls',
        lat: 47.6972,
        lon: 28.9636,
        kind: 'natural',
        state: 'Rezina District',
        tagline: 'Forested limestone amphitheater cascading through 22 terraced waterfalls toward the Dniester',
        detail: 'Surrounded by steep mossy cliffs and an ancient 17th-century cave hermitage, the Saharna River tumbles into the emerald “Gypsy Hole” cauldron pool beneath sunlit beech ridges.'
      }
    ]
  },

  MC: {
    endonym: 'Monaco / Múnegu',
    romanizedEndonym: 'Monaco',
    languageFamily: 'Indo-European',
    officialLanguage: 'French',
    indigenousLanguage: 'French (official) & Munegascu (Ligurian-Romance indigenous dialect taught in Monaco’s schools)',
    greeting: {
      native: 'Bonjour ! Daghe Múnegu !',
      phraseNative: 'Bonjour ! Découvrons la culture et la musique de Monaco.',
      romanized: 'Bonjour ! Découvrons la culture et la musique de Monaco.',
      english: "Hello! Let's discover the culture and music of Monaco.",
      langTag: 'fr-MC',
      languageName: 'French & Monégasque'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'celtic_dorian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'riviera_accordion_mc',
        name: 'Riviera Musette Accordion',
        family: 'Chromatic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A sunlit Mediterranean button accordion animating festive Provençal-Ligurian square dances on Le Rocher.',
        scholarNote: 'Linking Ligurian coastal songs and French Riviera café waltzes, Monaco’s folk ensembles (La Palladienne) celebrate Saint Devota Day and National Day with breezy accordion, violin, and rhythmic clapping.'
      },
      {
        id: 'provencal_mandolin_mc',
        name: 'Riviera Mandolin',
        family: 'Double-Course Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A sparkling coastal mandolin voicing traditional Munegascu barcarolles and harbor serenades.',
        scholarNote: 'Shared with neighboring Liguria and Nice, the bright tremolos of the Riviera mandolin evoke Monaco’s historic maritime fishing quarter long before yachts lined Port Hercule.'
      },
      {
        id: 'galoubet_mc',
        name: 'Galoubet Three-Hole Flute',
        family: 'One-Handed Provençal Fife (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A slender olive-wood pipe played simultaneously with a long tambourin drum along Mediterranean cliff promenades.',
        scholarNote: 'Paired with the deep-toned Provençal tambourin, the agile galoubet plays sprightly farandole circle dances alongside Monaco’s internationally celebrated Monte-Carlo Philharmonic Orchestra and Opéra de Monte-Carlo.'
      }
    ],
    wonder: {
      animal: 'Mediterranean Bottlenose Dolphin, Fin Whale (Pelagos Sanctuary) & Red Coral',
      dish: 'Crispy Barbajuan Swiss-Chard Fritters, Chickpea Socca & Fougasse Monégasque',
      landmark: 'Prince’s Palace on Le Rocher & Cliffside Oceanographic Museum',
      unesco: 'Pelagos Mediterranean Marine Mammal Sanctuary & Historic Grimaldi Rock Architecture',
      festival: 'Monte-Carlo International Circus Festival, Printemps des Arts & Monaco Grand Prix',
      contribution: 'Pioneering deep-sea oceanography (Prince Albert I & Jacques-Yves Cousteau), Ballets Russes modernist dance premieres, and Mediterranean marine conservation',
      explorerFact: 'Monaco is the second-smallest sovereign state on Earth—smaller than New York’s Central Park—yet its cliffside Oceanographic Museum directed by Jacques Cousteau launched decades of deep-sea exploration!',
      navigatorSummary: 'Terraced dramatically down a sun-bleached limestone headland of the Maritime Alps straight into the azure Mediterranean, the Principality of Monaco unites medieval pastel lanes atop Le Rocher with ocean science and Belle Époque concert halls.',
      scholarNote: 'Monaco’s compact coast punches vastly above its size in music history: Charles Garnier’s jewel-box Opéra de Monte-Carlo premiered landmark operas and Diaghilev’s Ballets Russes, while Munegascu folk troupes keep Ligurian-Provençal accordion, mandolin, and farandole traditions alive.',
      flagStory: 'Two crisp horizontal halves of crimson red over pure white adopt the historic heraldic colors of the House of Grimaldi, flown proudly over the Rock of Monaco since 1339.'
    },
    landmarks: [
      {
        name: 'Prince’s Palace of Monaco (Le Rocher)',
        lat: 43.7312,
        lon: 7.4202,
        kind: 'heritage',
        state: 'Monaco-Ville',
        tagline: '12th-century Genoese hilltop fortress transformed into the pastel Renaissance residence of the Grimaldis',
        detail: 'Guarding the steep limestone peninsula of Monaco-Ville above Port Hercule, the palace features 16th-century mythological courtyard frescoes and summer open-air Philharmonic concerts.'
      },
      {
        name: 'Oceanographic Museum of Monaco',
        lat: 43.7308,
        lon: 7.4255,
        kind: 'heritage',
        state: 'Monaco-Ville',
        tagline: 'Monumental 1910 "Temple of the Sea" rising 85 meters sheer out of the coastal cliff face',
        detail: 'Founded by explorer-scientist Prince Albert I and directed for 31 years by Jacques-Yves Cousteau, its limestone halls hold living coral lagoons, historic bathyscaphes, and rare marine specimens.'
      },
      {
        name: 'Opéra & Place du Casino de Monte-Carlo',
        lat: 43.7391,
        lon: 7.428,
        kind: 'city',
        state: 'Monte-Carlo',
        tagline: '1879 Belle Époque architectural gem by Charles Garnier overlooking palm-lined Mediterranean terraces',
        detail: 'Adorned in red-and-gold stucco and gilded frescoes, the Salle Garnier opera house launched legendary premieres by Massenet, Puccini, and Stravinsky’s Ballets Russes.'
      },
      {
        name: 'Jardin Exotique & Observatory Limestone Cave',
        lat: 43.7316,
        lon: 7.414,
        kind: 'natural',
        state: 'Les Moneghetti',
        tagline: 'Cliffside botanical terrace of giant desert succulents towering above subterranean stalactite caverns',
        detail: 'Clinging to sun-baked south-facing rock faces overlooking the entire principality, the garden descends deep underground into prehistoric karst galleries inhabited during the Paleolithic era.'
      }
    ]
  },

  ME: {
    endonym: 'Crna Gora / Црна Гора',
    romanizedEndonym: 'Crna Gora',
    languageFamily: 'Indo-European',
    officialLanguage: 'Montenegrin',
    indigenousLanguage: 'Montenegrin (South Slavic Shtokavian branch — written in both Latin & Cyrillic scripts; with Serbian, Bosnian, Albanian & Croatian communities)',
    greeting: {
      native: 'Zdravo! Dobro došli u Crnu Goru!',
      phraseNative: 'Zdravo! Hajde da otkrijemo kulturu i muziku Crne Gore.',
      romanized: 'Zdravo! Hajde da otkrijemo kulturu i muziku Crne Gore.',
      english: "Hello! Let's discover the culture and music of Montenegro.",
      langTag: 'sr-ME',
      languageName: 'Montenegrin'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'gusle_me',
        name: 'Montenegrin Gusle',
        family: 'Single-String Bowed Epic Fiddle (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'A deeply carved maple one-string fiddle crowning Montenegro’s UNESCO-listed oral epic singing tradition.',
        scholarNote: 'Topped with an ornate eagle or mountain-goat finial and bowed with horsehair over stretched lambskin, the gusle supports dramatic decasyllabic mountain epics chanted by respected guslar storytellers across Lovćen and Durmitor.'
      },
      {
        id: 'diple_me',
        name: 'Dinaric Diple',
        family: 'Double-Pipe Reed Aerophone',
        voiceType: 'bagpipes',
        shortDesc: 'A spirited double-bore wooden reed pipe (played with or without an air bag) piping brisk highland shepherd dances.',
        scholarNote: 'Carved from a single block of maple with parallel finger holes sounding pungent close harmonies, the diple drives joyous Oro eagle-dance circles in mountain clearings.'
      },
      {
        id: 'coastal_tambura_me',
        name: 'Boka Kotorska Tambura',
        family: 'Plucked Coastal Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A bright Adriatic plucked lute accompanying maritime klapa harmonies along the sunlit Bay of Kotor.',
        scholarNote: 'Along the Venetian-walled ports of Kotor, Perast, and Herceg Novi, plucked tambura ensembles frame polyphonic seaside songs contrasting vividly with the epic austerity of inland mountain gusle.'
      }
    ],
    wonder: {
      animal: 'Dalmatian Pelican (Lake Skadar), Golden Eagle & Balkan Chamois',
      dish: 'Smoked Njeguški Pršut, Creamy Kačamak Cornmeal-Cheese & Adriatic Grilled Calamari',
      landmark: 'Fjord-Like Bay of Kotor, Tara River Canyon & Cliffside Ostrog Monastery',
      unesco: 'Natural and Culturo-Historical Region of Kotor, Durmitor National Park & Tara Gorge, Stećci & Singing to the Gusle',
      festival: 'KotorArt International Music Festival & Bokeljska Noć Illuminated Boat Parade',
      contribution: 'UNESCO-inscribed Singing to the Gusle epic art, Europe’s deepest river canyon (Tara Gorge), and early Slavic movable-type printing (Crnojević Press, 1493)',
      explorerFact: 'Montenegro means “Black Mountain” (Crna Gora) from the dark evergreen pines crowning Mount Lovćen—and its turquoise Tara River Canyon plunges 1,300 meters deep, making it the deepest river gorge in all of Europe!',
      navigatorSummary: 'Rising vertically from sapphire Venetian fjords along the Adriatic straight into jagged 2,500-meter glacial limestone peaks in less than an hour’s drive, Montenegro compresses breathtaking coastal, karst, and alpine worlds into one jewel-like nation.',
      scholarNote: 'Montenegro’s musical personality splits dramatically between mountain and sea: inland highlands honor majestic unaccompanied Oro circle dances (where dancers form human pyramids) and epic gusle ballads, while the Bay of Kotor resonates with maritime klapa polyphony and mandolin-tambura serenades.',
      flagStory: 'A vibrant crimson field edged in gold displays the golden double-headed eagle of the historic Petrović-Njegoš dynasty carrying a blue-and-green breast shield with a golden lion passant—emblem of Montenegrin sovereignty and courage.'
    },
    landmarks: [
      {
        name: 'Bay of Kotor (Boka Kotorska) & Old Town',
        lat: 42.4247,
        lon: 18.7712,
        kind: 'heritage',
        state: 'Kotor Municipality',
        tagline: 'Dramatic sunken limestone river canyon flanked by Venetian walls, baroque palazzi, and 1,350 cliff steps',
        detail: 'Often mistaken for Europe’s southernmost fjord, Kotor’s labyrinthine car-free marble squares climb steeply via medieval fortress ramparts up Mount Lovćen’s sheer grey face.'
      },
      {
        name: 'Durmitor National Park & Tara River Canyon',
        lat: 43.1494,
        lon: 19.0147,
        kind: 'natural',
        state: 'Žabljak Municipality',
        tagline: '18 glacial "mountain eyes" lakes and Europe’s deepest canyon spanning 1,300 vertical meters',
        detail: 'Home to the soaring five-arched Đurđevića Tara Bridge and dense black-pine forests around Black Lake (Crno Jezero), Durmitor is a rugged playground of wolves, chamois, and crystal whitewater.'
      },
      {
        name: 'Ostrog Cliffside Monastery',
        lat: 42.675,
        lon: 19.0292,
        kind: 'heritage',
        state: 'Danilovgrad Municipality',
        tagline: 'Gleaming white 17th-century pilgrimage sanctuary sculpted directly inside a vertical mountain precipice',
        detail: 'Appearing almost suspended 900 meters above the Zeta Valley, Ostrog’s Upper Monastery conceals two frescoed natural rock-cave chapels revered by travelers of many faiths.'
      },
      {
        name: 'Sveti Stefan & Budva Adriatic Coast',
        lat: 42.2561,
        lon: 18.8913,
        kind: 'heritage',
        state: 'Budva Municipality',
        tagline: '15th-century red-roofed fortified island hamlet linked by a pink-pebble tombolo to olive groves',
        detail: 'Once a defensive seaside village of twelve Pastrovići clans, Sveti Stefan sits framed by emerald cypress hills, medieval stone churches, and crystalline Mediterranean coves.'
      },
      {
        name: 'Lake Skadar National Park',
        lat: 42.25,
        lon: 19.15,
        kind: 'natural',
        state: 'Bar & Podgorica Region',
        tagline: 'The Balkans’ largest freshwater lake, carpeted in white water lilies and rare Dalmatian pelicans',
        detail: 'Dotted with tiny 14th-century island monasteries and horseshoe river bends at Pavlova Strana, Skadar shelters over 270 bird species beneath terraced Crmnica vineyard hills.'
      }
    ]
  },

  NL: {
    endonym: 'Nederland',
    romanizedEndonym: 'Nederland',
    languageFamily: 'Indo-European',
    officialLanguage: 'Dutch',
    indigenousLanguage: 'Dutch / Nederlands (West Germanic branch; plus co-official West Frisian in Friesland & Low Saxon / Limburgish regional tongues)',
    greeting: {
      native: 'Hallo! Welkom in Nederland!',
      phraseNative: 'Hallo! Laten we samen de cultuur en muziek van Nederland ontdekken.',
      romanized: 'Hallo! Laten we samen de cultuur en muziek van Nederland ontdekken.',
      english: "Hello! Let's discover the culture and music of the Netherlands together.",
      langTag: 'nl-NL',
      languageName: 'Dutch'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'accordion_musette',
    instruments: [
      {
        id: 'trekzak_nl',
        name: 'Trekzak (Dutch Diatonic Accordion)',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A spirited push-pull button accordion animating polder dances, Friesland ballads, and joyful Zuiderzee sea shanties.',
        scholarNote: 'Known fondly across the Low Countries as the trekzak or harmonika, this compact free-reed instrument anchors Dutch folk dances (volksdansen) alongside the iconic multi-pipe street draaiorgel barrel organs of Amsterdam and Utrecht.'
      },
      {
        id: 'dutch_carillon_harp_nl',
        name: 'Dutch Carillon & Chamber Harp',
        family: 'Bell-Chime & Plucked Harp Heritage (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Crystalline bronze tower carillons and Baroque plucked harps ringing out over medieval brick canal squares.',
        scholarNote: 'Pioneered in the 17th-century Low Countries by master bell-founders François and Pieter Hemony, tuned bronze carillons atop nearly every Dutch town tower turn entire canal cities into open-air acoustic concert halls.'
      },
      {
        id: 'doedelzak_nl',
        name: 'Low Countries Doedelzak',
        family: 'Folk Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A historic Dutch-Flemish folk bagpipe reviving centuries-old rural Kermis jigs, hornpipes, and river dances.',
        scholarNote: 'Paired with midwinterhoorn alderwood solstice horns in eastern Twente and lively folk fiddles, the Dutch doedelzak bridges Golden Age tavern scenes and vibrant contemporary balfolk festivals.'
      }
    ],
    wonder: {
      animal: 'Black-Tailed Godwit (Grutto — National Bird), Eurasian Spoonbill & Harbor Seal',
      dish: 'Warm Caramel Stroopwafels, Aged Gouda Cheese & Fluffy Mini Poffertjes',
      landmark: 'Windmills of Kinderdijk, Amsterdam Canal Ring & Spring Tulip Fields',
      unesco: 'Amsterdam 17th-Century Canal Ring, Mill Network at Kinderdijk-Elshout, Wadden Sea & Rietveld Schröder House',
      festival: 'Koningsdag (King’s Day Orange Celebration) & Bloemencorso Bollenstreek Flower Parade',
      contribution: 'Hydraulic polder & storm-surge engineering, Dutch Golden Age painting (Rembrandt, Vermeer, Van Gogh), early microscopy (Antonie van Leeuwenhoek), and bicycle urbanism',
      explorerFact: 'The Netherlands actually has MORE bicycles than people (over 23 million bikes!), and roughly one-third of the entire country sits below sea level—protected by ingenious dikes, windmills, and towering storm gates!',
      navigatorSummary: 'Sculpted over centuries from the shifting deltas of the Rhine, Meuse, and Scheldt, the Netherlands transforms flat waterlands into glowing tulip horizons, bike-first canal cities, and world-leading sustainable engineering.',
      scholarNote: 'Dutch musical culture sparkles from Jan Pieterszoon Sweelinck’s Golden Age keyboard craft and Utrecht’s majestic tower carillons to Twente’s winter solstice midwinterhoorn calls, festive street draaiorgels, and world-renowned early-music ensembles.',
      flagStory: 'Horizontal stripes of vermilion red, crisp white, and cobalt blue—evolved from the 16th-century orange-white-blue Prinsenvlag of William of Orange—make the Dutch banner one of the world’s oldest surviving tricolor flags.'
    },
    landmarks: [
      {
        name: 'Amsterdam 17th-Century Canal Ring (Grachtengordel)',
        lat: 52.3676,
        lon: 4.8945,
        kind: 'city',
        state: 'North Holland',
        tagline: 'Concentric brick-gabled waterways crossed by 1,280 bridges linking Rembrandt and Van Gogh masterpieces',
        detail: 'Engineered in 1612 as a visionary curved urban water network, Amsterdam’s elm-lined canals guide cyclists past leaning merchant gables, houseboats, and the soaring Rijksmuseum.'
      },
      {
        name: 'Windmills of Kinderdijk-Elshout',
        lat: 51.8833,
        lon: 4.6406,
        kind: 'heritage',
        state: 'South Holland',
        tagline: 'Nineteen iconic 18th-century thatched drainage windmills marching along tranquil polder dikes',
        detail: 'Built around 1740 to pump excess rainwater out of low-lying Alblasserwaard meadows into the Lek River, Kinderdijk showcases centuries of Dutch water-management ingenuity.'
      },
      {
        name: 'Bollenstreek Tulip Fields & Keukenhof',
        lat: 52.2713,
        lon: 4.5469,
        kind: 'natural',
        state: 'South Holland',
        tagline: 'Geometric spring ribbons of seven million blooming tulips, daffodils, and hyacinths behind coastal dunes',
        detail: 'Each April, fertile sandy soils reclaimed behind the North Sea dunes burst into dizzying stripes of crimson, saffron, and violet celebrated by flower parades and cycling paths.'
      },
      {
        name: 'Delta Works & Oosterscheldekering',
        lat: 51.6061,
        lon: 3.6819,
        kind: 'heritage',
        state: 'Zeeland',
        tagline: 'Nine-kilometer movable storm-surge barrier hailed as a Modern Wonder of Civil Engineering',
        detail: 'Featuring 65 colossal concrete piers with giant steel sluice gates that stay open for daily marine tides yet slam shut during North Sea gales, protecting Zeeland’s islands and sea life alike.'
      },
      {
        name: 'Giethoorn Canal Village & Weerribben Wetlands',
        lat: 52.7397,
        lon: 6.0789,
        kind: 'natural',
        state: 'Overijssel',
        tagline: 'Car-free thatched farmhouse village threaded solely by narrow waterways and 170 wooden footbridges',
        detail: 'Carved by medieval peat diggers alongside the reed-bed labyrinths of Weerribben-Wieden National Park, Giethoorn glides quietly by electric whisper-boats past blooming hydrangea gardens.'
      }
    ]
  },

  MK: {
    endonym: 'Северна Македонија',
    romanizedEndonym: 'Severna Makedonija',
    languageFamily: 'Indo-European',
    officialLanguage: 'Macedonian & Albanian',
    indigenousLanguage: 'Macedonian (Eastern South Slavic branch) & Albanian (co-official), alongside Turkish, Romani, Aromanian & Serbian communities',
    greeting: {
      native: 'Здраво! Добредојдовте!',
      phraseNative: 'Здраво! Ајде да ја истражиме културата и музиката на Северна Македонија.',
      romanized: 'Zdravo! Ajde da ja istrazhime kulturata i muzikata na Severna Makedonija.',
      english: "Hello! Let's explore the culture and music of North Macedonia.",
      langTag: 'mk-MK',
      languageName: 'Macedonian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'kaval_mk',
        name: 'Macedonian Kaval (Čifte Kavali)',
        family: 'Paired Rim-Blown Wooden Flutes (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Matched twin ashwood flutes where one whispers a shimmering low drone while the other sings soaring modal dances.',
        scholarNote: 'Played traditionally in matched pairs (čifte kavali) across the Pelagonia plains and Vardar highlands, the velvety end-blown kaval ornaments iconic 7/8, 9/8, and 11/8 Macedonian oro rhythms.'
      },
      {
        id: 'gajda_mk',
        name: 'Macedonian Gajda',
        family: 'Sheepskin Drone Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A spirited sheepskin folk bagpipe whose warm reedy pulse leads dramatic mountain Teškoto circle dances.',
        scholarNote: 'Alongside booming two-headed tapan bass drums and piercing zurla shawms, the Macedonian gajda anchors historic highland dances like the slow-building, breath-holding 12/8 Teškoto (“the hard dance”) of Galičnik.'
      },
      {
        id: 'tambura_mk',
        name: 'Macedonian Tambura',
        family: 'Long-Necked Plucked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A crystalline four-string wooden lute voicing bittersweet čalgija urban ballads and sparkling asymmetrical dances.',
        scholarNote: 'Strung in two doubled steel courses tuned a fourth apart, the Macedonian tambura accompanies poetic starogradski serenades along Lake Ohrid and interlocking rural song traditions.'
      }
    ],
    wonder: {
      animal: 'Critically Rare Balkan Lynx, Šarplaninac Shepherd Dog & Endemic Ohrid Trout',
      dish: 'Baked Tavče Gravče Clay-Pot Beans, Roasted Ajvar & Crisp Pastrmajlija',
      landmark: 'Cliffside St. John at Kaneo over Lake Ohrid & Emerald Matka Canyon',
      unesco: 'Natural and Cultural Heritage of the Ohrid Region, Glasoečko Polyphony & Kopachkata Dance',
      festival: 'Ohrid Summer Festival & Galičnik Traditional Mountain Wedding Festival',
      contribution: 'Ohrid Literary School (cradle of early Cyrillic manuscripts), ancient tectonic Lake Ohrid biodiversity, and UNESCO asymmetric Balkan dance heritage',
      explorerFact: 'Lake Ohrid is more than ONE MILLION YEARS OLD—making it Europe’s oldest and deepest tectonic lake, sheltering over 200 unique freshwater species found nowhere else on Planet Earth!',
      navigatorSummary: 'Cradled by craggy alpine Šar and Pelister ridges around crystal-clear Lake Ohrid, North Macedonia intertwines Byzantine cliff chapels, Ottoman stone bazaars, prehistoric sky observatories, and irresistible 7/8 rhythms.',
      scholarNote: 'North Macedonia is a living treasure house of asymmetric aksak rhythms—most famously 7/8 (3+2+2) and 11/8—expressed through urban čalgija violin-tambura suites, mountain zurla-and-tapan parades, and UNESCO-listed male Glasoečko two-part singing.',
      flagStory: 'A radiant golden sun bursting with eight widening solar rays across deep crimson symbolizes the “New Sun of Liberty” sung in North Macedonia’s national anthem.'
    },
    landmarks: [
      {
        name: 'Lake Ohrid & Church of St. John at Kaneo',
        lat: 41.1112,
        lon: 20.7889,
        kind: 'heritage',
        state: 'Southwestern Region',
        tagline: '13th-century brick-and-stone Byzantine chapel perched on a cliff over Europe’s oldest tectonic lake',
        detail: 'Nicknamed the “Jerusalem of the Balkans” for its historic 365 churches, UNESCO-protected Ohrid pairs an intact Hellenistic amphitheater and Samuel’s Fortress with luminous translucent waters.'
      },
      {
        name: 'Matka Canyon & Vrelo Underwater Cave',
        lat: 41.9531,
        lon: 21.2981,
        kind: 'natural',
        state: 'Skopje Region',
        tagline: 'Sheer limestone cliffs towering above an emerald kayaking gorge dotted with hidden medieval monasteries',
        detail: 'Just west of Skopje, the Treska River cuts through butterfly-rich cliffs to reveal Vrelo Cave—one of the deepest underwater limestone caverns in the world.'
      },
      {
        name: 'Skopje Old Bazaar & 15th-Century Stone Bridge',
        lat: 41.9999,
        lon: 21.4366,
        kind: 'city',
        state: 'Skopje Region',
        tagline: 'Atmospheric Ottoman stone caravanserais, copper artisans, and twelve arched bridge spans over the Vardar',
        detail: 'One of the Balkans’ largest intact historic marketplaces, Skopje’s Čaršija links 15th-century Turkish baths, fragrant tea houses, and Kale Fortress overlooking the city.'
      },
      {
        name: 'Mavrovo National Park & Šar Mountains',
        lat: 41.6531,
        lon: 20.7397,
        kind: 'natural',
        state: 'Polog Region',
        tagline: 'Glacial alpine pastures, beech forests, and the haunting half-submerged stone church of Lake Mavrovo',
        detail: 'Rising to 2,764-meter Mount Korab, Mavrovo shelters Europe’s last wild Balkan lynxes alongside the traditional shepherd village of Galičnik.'
      },
      {
        name: 'Kokino Megalithic Observatory',
        lat: 42.2636,
        lon: 21.9539,
        kind: 'heritage',
        state: 'Northeastern Region',
        tagline: '3,800-year-old Bronze Age volcanic rock thrones aligned precisely to summer and winter solstices',
        detail: 'Carved into a 1,013-meter andesite ridge around 1800 BCE, Kokino’s hand-cut horizon notches marked lunar and solar cycles centuries before classical antiquity.'
      }
    ]
  },

  NO: {
    endonym: 'Norge / Noreg / Norga',
    romanizedEndonym: 'Norge',
    languageFamily: 'Indo-European',
    officialLanguage: 'Norwegian (Bokmål & Nynorsk) & Sámi',
    indigenousLanguage: 'Norwegian (North Germanic branch) & indigenous Northern, Lule & Southern Sámi (Uralic languages of Arctic Sápmi)',
    greeting: {
      native: 'Hei! Velkommen til Norge!',
      phraseNative: 'Hei! La oss utforske Norges kultur og musikk sammen.',
      romanized: 'Hei! La oss utforske Norges kultur og musikk sammen.',
      english: "Hello! Let's explore Norway's culture and music together.",
      langTag: 'nb-NO',
      languageName: 'Norwegian'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'nyckelharpa_nordic',
    instruments: [
      {
        id: 'hardanger_fiddle_no',
        name: 'Hardanger Fiddle (Hardingfele)',
        family: 'Sympathetic-String Folk Fiddle (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'Norway’s richly inlaid national fiddle featuring four bowed strings floating above four or five echoing sympathetic understrings.',
        scholarNote: 'Decorated with rosemaling ink scrollwork and mother-of-pearl across Telemark, Hardanger, and Valdres since 1651, the hardingfele uses over twenty scordatura tunings to bathe athletic halling and springar dances in shimmering overtones.'
      },
      {
        id: 'langeleik_no',
        name: 'Valdres Langeleik',
        family: 'Fretted Plucked Drone Zither (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A sleek wooden tabletop drone zither whose single fretted melody string dances over seven open harmonic strings.',
        scholarNote: 'Dated by preserved Valdres specimens back to 1524, the langeleik employs traditional untempered "blue-note" folk frets (sweving notes) that echo Norway’s archaic willow-flute (seljefløyte) overtone scales.'
      },
      {
        id: 'bukkehorn_lur_no',
        name: 'Bukkehorn & Birch-Bark Lur',
        family: 'Pastoral Horn Aerophone',
        voiceType: 'alphorn',
        shortDesc: 'Mountain goat horns and birch-wrapped wooden shepherd horns sending clear resonant calls across high summer seter pastures.',
        scholarNote: 'Historically played by mountain dairymaids alongside soaring kulokk herding calls and indigenous Sámi joik across northern fjords and plateaus.'
      }
    ],
    wonder: {
      animal: 'Arctic Reindeer, Orca Whale, Musk Ox & Atlantic Puffin',
      dish: 'Caramelized Brunost Brown Cheese, Cured Gravlax Salmon & Heart-Shaped Crisp Waffles',
      landmark: 'Geirangerfjord Cliffs, Lofoten Arctic Peaks & Urnes Stave Church',
      unesco: 'West Norwegian Fjords (Geirangerfjord & Nærøyfjord), Bryggen in Bergen, Urnes Stave Church & Alta Rock Art',
      festival: 'Syttende Mai Constitution Day Parade & Indigenous Sámi Riddu Riđđu Festival',
      contribution: 'UNESCO-inscribed Nordic clinker-built shipcraft, indigenous Sámi joik song, Nobel Peace Prize in Oslo, Edvard Grieg’s lyric nationalism, and renewable hydropower',
      explorerFact: 'In northern Norway above the Arctic Circle, the summer sun stays glowing in the sky 24 hours a day for two solid months—and in winter, curtains of emerald aurora borealis ripple directly above snow-covered fjords!',
      navigatorSummary: 'Carved by Ice Age glaciers into more than a thousand sheer emerald fjords stretching far past the Arctic Circle, Norway pairs dragon-carved medieval timber stave churches and living Sámi heritage with pioneering clean energy.',
      scholarNote: 'Norwegian ethnomusicology unites two extraordinary streams: dazzling hardingfele fiddle slåtter in asymmetric triple springar grooves (which inspired Edvard Grieg) and indigenous Sámi joik—where a singer does not sing "about" a mountain, wolf, or friend, but musically invokes their living essence.',
      flagStory: 'A deep royal-blue Nordic cross edged in snow-white across bright crimson honors Norway’s liberty (red, white, and blue) while celebrating kinship with fellow Scandinavian cross flags since 1821.'
    },
    landmarks: [
      {
        name: 'Geirangerfjord & Seven Sisters Waterfalls',
        lat: 62.1008,
        lon: 7.2059,
        kind: 'natural',
        state: 'Møre og Romsdal',
        tagline: 'S-curved sapphire sea inlet walled by 1,400-meter granite cliffs and plummeting ribbon cascades',
        detail: 'Abandoned mountainside farms cling impossibly to green ledges hundreds of meters above cruise-free quiet coves where snowmelt pours straight into the fjord.'
      },
      {
        name: 'Lofoten Arctic Archipelago',
        lat: 68.2086,
        lon: 13.8829,
        kind: 'natural',
        state: 'Nordland',
        tagline: 'Serrated alpine granite teeth rising directly out of turquoise Arctic waters past red fishermen’s rorbuer cabins',
        detail: 'Warmed unusually by the Gulf Stream north of the Arctic Circle, Lofoten’s coastal villages like Reine dry winter Arctic cod on timber racks beneath midnight-sun peaks and winter auroras.'
      },
      {
        name: 'Bryggen Hanseatic Wharf (Bergen)',
        lat: 60.3971,
        lon: 5.3245,
        kind: 'city',
        state: 'Vestland',
        tagline: '62 leaning ochre, crimson, and timber medieval merchant warehouses lining Bergen’s historic harbor',
        detail: 'Tracing Hanseatic League trade back to 1360, Bryggen’s wooden boardwalk alleys and artisans’ studios stand minutes from Edvard Grieg’s lakeside villa Troldhaugen.'
      },
      {
        name: 'Urnes Stave Church',
        lat: 61.2981,
        lon: 7.3228,
        kind: 'heritage',
        state: 'Vestland',
        tagline: '1130 CE pine-tarred medieval timber church adorned with intertwining Viking dragon carvings',
        detail: 'Overlooking serene Lustrafjorden, Norway’s oldest surviving stave church blends pre-Christian Norse animal-interlace woodcarving seamlessly with soaring Romanesque timber joinery.'
      },
      {
        name: 'Tromsø & Lyngen Alps Aurora Fjords',
        lat: 69.6492,
        lon: 18.9553,
        kind: 'natural',
        state: 'Troms',
        tagline: 'Gateway to the Arctic Ocean famed for its triangular Arctic Cathedral, whale fjords, and Sámi reindeer trails',
        detail: 'Positioned squarely inside the aurora oval at 69° North, lively island-city Tromsø glows beneath shimmering polar twilight and alpine ridges descending straight into icy bays.'
      }
    ]
  },

  PL: {
    endonym: 'Polska',
    romanizedEndonym: 'Polska',
    languageFamily: 'Indo-European',
    officialLanguage: 'Polish',
    indigenousLanguage: 'Polish (West Slavic branch; plus Kashubian regional language along the Baltic coast & Highland Górale dialect)',
    greeting: {
      native: 'Cześć! Dzień dobry! Witamy w Polsce!',
      phraseNative: 'Dzień dobry! Odkryjmy razem kulturę i muzykę Polski.',
      romanized: 'Dzień dobry! Odkryjmy razem kulturę i muzykę Polski.',
      english: "Good day! Let's discover Poland's culture and music together.",
      langTag: 'pl-PL',
      languageName: 'Polish'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'nordic_lydian',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'suka_bilgorajska_pl',
        name: 'Suka Biłgorajska (Polish Nail-Stopped Fiddle)',
        family: 'Vertically Bowed Folk Fiddle (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'A revived Renaissance Polish knee fiddle whose strings are stopped with the fingernails for a haunting, vocal resonance.',
        scholarNote: 'Reconstructed from 19th-century drawings and archaeological finds in eastern Poland, the suka biłgorajska—alongside Podhale Górale highland fiddles—drives electrifying 3/4 mazurkas, swift obereks, and crisp Lydian mountain scales.'
      },
      {
        id: 'dudy_wielkopolskie_pl',
        name: 'Wielkopolska Dudy & Podhale Koza',
        family: 'Bellows-Fed Polish Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'Carved goat-headed folk bagpipes anchoring joyful Greater Poland wiwaty dances and Tatra highland gatherings.',
        scholarNote: 'Played across Greater Poland (Wielkopolska) paired with a high-tuned skrzypce podwiązane fiddle, the bellows-powered dudy supplies a singing nasal drone beneath ornate village dance improvisations.'
      },
      {
        id: 'harmonia_polska_pl',
        name: 'Harmonia Polska (Three-Row Accordion)',
        family: 'Pedal-Bass Folk Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A powerhouse Polish folk accordion fueling whirlwind rural oberek and kujawiak dance floors across Mazovia.',
        scholarNote: 'Hand-built in Warsaw and Radom workshops during the early 20th century, the deep-voiced harmonia polska drives the exhilarating rubato swing of central Poland’s three-beat dance heritage.'
      }
    ],
    wonder: {
      animal: 'European Bison (Żubr), White Stork & Tatra Chamois',
      dish: 'Handmade Pierogi Dumplings, Tangy Rye Żurek Soup & Rose-Jam Pączki',
      landmark: 'Wawel Royal Castle in Kraków, Wieliczka Salt Cathedral & High Tatras',
      unesco: 'Historic Centre of Kraków, Wieliczka Salt Mine, Białowieża Forest, Malbork Castle & Reconstructed Warsaw Old Town',
      festival: 'International Chopin Piano Competition, Wianki Midsummer Wreaths & Zakopane Highland Folk Festival',
      contribution: 'Heliocentric solar system (Nicolaus Copernicus), radioactivity discovery & two Nobel Prizes (Marie Skłodowska-Curie), and Chopin’s lyrical mazurkas',
      explorerFact: 'Hundreds of meters underground near Kraków lies the Wieliczka Salt Mine—where generations of Polish miners sculpted entire chapels, statues, and sparkling crystal chandeliers completely out of solid rock salt!',
      navigatorSummary: 'Sweeping from shifting Baltic sand dunes and amber shores through Europe’s last primeval bison forest up to the granite spires of the High Tatras, Poland honors phoenix-like resilience, brick-Gothic splendor, and poetic music.',
      scholarNote: 'Poland’s vibrant regional dance triad—the stately polonaise, accented mazurka, and dizzying oberek—transformed Western concert music through Frédéric Chopin, while Tatra Górale bands keep the raised-fourth "Podhale Lydian" scale alive in mountain valleys.',
      flagStory: 'Crisp white above vibrant crimson derives from Poland’s 13th-century royal heraldry—a crowned white eagle upon a red shield—representing peace and purity above courage and steadfastness.'
    },
    landmarks: [
      {
        name: 'Wawel Royal Castle & Kraków Main Market Square',
        lat: 50.054,
        lon: 19.9354,
        kind: 'heritage',
        state: 'Lesser Poland (Małopolska)',
        tagline: 'Hilltop Renaissance royal palace beside Europe’s grandest medieval cloth-hall market square',
        detail: 'Every hour on the hour from St. Mary’s Basilica tower, a live trumpeter sounds the broken Hejnał Mariacki bugle call honoring a 13th-century medieval watchman above sunlit cobbled cafés.'
      },
      {
        name: 'Wieliczka Underground Salt Mine',
        lat: 49.9831,
        lon: 20.0558,
        kind: 'heritage',
        state: 'Lesser Poland (Małopolska)',
        tagline: '700-year subterranean labyrinth containing the awe-inspiring St. Kinga’s Chapel carved wholly from salt',
        detail: 'Descending through 287 kilometers of historic galleries, miners chiseled luminous altarpieces, underground brine lakes, and rock-salt crystal chandeliers 101 meters beneath the earth.'
      },
      {
        name: 'Białowieża Primeval Forest',
        lat: 52.7011,
        lon: 23.8522,
        kind: 'natural',
        state: 'Podlaskie',
        tagline: 'Europe’s last primeval temperate lowland oak-and-hornbeam wilderness and home of the wild żubr bison',
        detail: 'Preserved untouched for centuries as a royal hunting preserve, Białowieża’s towering 500-year-old oaks sheltered the very last herds that saved the European bison from extinction.'
      },
      {
        name: 'Warsaw Rebuilt Old Town & Royal Castle',
        lat: 52.2497,
        lon: 21.0122,
        kind: 'city',
        state: 'Masovia',
        tagline: 'UNESCO tribute to human resilience—brick-by-brick postwar reconstruction from historic Canaletto paintings',
        detail: 'Painstakingly restored from rubble after 1945 using 18th-century architectural vedute, Warsaw’s colorful Rynek pairs with leafy Łazienki Park where free summer Chopin piano recitals float across the water.'
      },
      {
        name: 'Morskie Oko & High Tatras National Park',
        lat: 49.2014,
        lon: 20.0711,
        kind: 'natural',
        state: 'Lesser Poland (Małopolska)',
        tagline: 'Emerald glacial tarn encircled by 2,499-meter Rysy granite precipices above Zakopane’s carved timber chalets',
        detail: 'Named “Eye of the Sea” by local Górale highlanders, Poland’s largest alpine lake mirrors sheer jagged ridges framed by pine meadows and wooden mountain lodges.'
      },
      {
        name: 'Malbork Teutonic Brick Castle',
        lat: 54.0397,
        lon: 19.0278,
        kind: 'heritage',
        state: 'Pomerania',
        tagline: 'World’s largest castle by land area, built from over 30 million hand-fired crimson Baltic bricks',
        detail: 'Sprawling dramatically along the Nogat River in three fortified tiers, 13th-century Malbork displays vaulted Gothic refectories and an extraordinary collection of golden Baltic amber.'
      }
    ]
  },

  PT: {
    endonym: 'Portugal',
    romanizedEndonym: 'Portugal',
    languageFamily: 'Indo-European',
    officialLanguage: 'Portuguese',
    indigenousLanguage: 'Portuguese (West Iberian Romance branch; plus Mirandese officially recognized in northeastern Miranda do Douro)',
    greeting: {
      native: 'Olá! Bem-vindo a Portugal!',
      phraseNative: 'Olá! Vamos descobrir a cultura e a música de Portugal.',
      romanized: 'Olá! Vamos descobrir a cultura e a música de Portugal.',
      english: "Hello! Let's discover the culture and music of Portugal.",
      langTag: 'pt-PT',
      languageName: 'Portuguese'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'portuguese_fado',
    instruments: [
      {
        id: 'guitarra_portuguesa_pt',
        name: 'Guitarra Portuguesa (Fado Cittern)',
        family: 'Twelve-String Pear-Shaped Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'Portugal’s glistening pear-shaped twelve-string instrument whose crystalline replies echo the bittersweet soul of Fado.',
        scholarNote: 'Fitted with fan-shaped brass tuning gears and six doubled metal courses plucked with fingernail picks (unhas), distinct Lisbon and Coimbra guitar models converse intimately with the singer in UNESCO-inscribed Fado.'
      },
      {
        id: 'viola_fado_pt',
        name: 'Viola de Fado & Viola Braguesa',
        family: 'Acoustic Plucked Lute (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'Warm Portuguese acoustic guitars providing rhythmic pulse and regional chordal color from Lisbon alleys to Minho hills.',
        scholarNote: 'While the steel-strung viola de fado anchors Lisbon tavern harmonies alongside the acoustic bass viola baixo, northern ten-string violas braguesas and Azorean violas da terra sparkle across rural harvest dances.'
      },
      {
        id: 'gaita_transmontana_pt',
        name: 'Gaita-de-Foles Transmontana',
        family: 'Northern Portuguese Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'A deeply resonant boxwood mountain bagpipe leading masked Pauliteiros stick dances in remote Trás-os-Montes.',
        scholarNote: 'Preserved in Mirandese-speaking villages of northeastern Portugal, the deep-toned gaita transmontana pairs with booming bombo drums during winter solstice Caretos carnivals.'
      }
    ],
    wonder: {
      animal: 'Iberian Lynx, Lusitano Horse & Azores Sperm Whale',
      dish: 'Warm Flaky Pastéis de Nata Custard Tarts, Caldo Verde Kale Soup & Grilled Atlantic Sardines',
      landmark: 'Belém Tower in Lisbon, Pena Palace of Sintra & Terraced Douro Valley',
      unesco: 'Jerónimos Monastery & Belém Tower, Sintra, Historic Porto, Douro Wine Valley, Fado & Cante Alentejano',
      festival: 'Festas de Santo António in Lisbon & Coimbra Queima das Fitas Fado Serenades',
      contribution: 'UNESCO-inscribed Fado & Cante Alentejano choral song, hand-painted azulejo ceramic art, sustainable cork oak forestry, and celestial maritime navigation',
      explorerFact: 'Portugal produces more than HALF of all the natural cork on Planet Earth—and cork oak trees are never cut down; artisans carefully peel their renewable bark by hand once every nine years!',
      navigatorSummary: 'Facing the vast Atlantic from Europe’s westernmost cliffs—extending far out to the volcanic Azores and lush botanical Madeira—Portugal enchants with blue-and-white tiled trams, sunlit stone castles, and poignant saudade song.',
      scholarNote: 'Portugal’s music spans far beyond Lisbon’s UNESCO-listed Fado and student-serenaded Coimbra Fado: southern Alentejo preserves solemn unaccompanied male Cante Alentejano polyphony (also UNESCO-listed), while northern Minho and Beira ring with adufe square drums and gaita bagpipes.',
      flagStory: 'Deep emerald green (hope) and crimson red (courage) meet behind a golden maritime armillary sphere honoring Portuguese celestial navigators, framing Portugal’s ancient shield of five blue quinas and seven golden castles.'
    },
    landmarks: [
      {
        name: 'Belém Tower & Jerónimos Monastery (Lisbon)',
        lat: 38.6916,
        lon: -9.216,
        kind: 'heritage',
        state: 'Lisbon',
        tagline: 'Lacy 16th-century Manueline limestone cloisters and riverside watchtower carved with nautical ropes',
        detail: 'Built where caravels once set sail down the Tagus River, these gleaming maritime-Gothic masterpieces stand steps from the historic 1837 bakery crafting warm Pastéis de Belém.'
      },
      {
        name: 'Pena Palace & Sintra Cultural Landscape',
        lat: 38.7876,
        lon: -9.3906,
        kind: 'heritage',
        state: 'Lisbon District',
        tagline: 'Saffron-and-crimson Romantic hilltop palace rising out of mist-wrapped cedar forests and Moorish ramparts',
        detail: 'Blending Manueline, Moorish, and Gothic turrets atop granite boulders, Sintra’s magical microclimate also conceals Quinta da Regaleira’s spiral stone Initiation Well.'
      },
      {
        name: 'Ribeira Waterfront & Dom Luís I Bridge (Porto)',
        lat: 41.1406,
        lon: -8.613,
        kind: 'city',
        state: 'Porto District',
        tagline: 'Stacked azulejo-tiled granite townhouses linked across the Douro Gorge by a double-deck iron arch',
        detail: 'Overlooking wooden rabelo boats moored beneath soaring 1886 ironwork engineered by a disciple of Eiffel, Porto dazzles with blue-tiled São Bento station and centuries-old cellars in Vila Nova de Gaia.'
      },
      {
        name: 'Alto Douro Terraced Wine Valley',
        lat: 41.1617,
        lon: -7.788,
        kind: 'natural',
        state: 'Norte Region',
        tagline: 'Hand-built schist dry-stone vineyard staircases rippling across sunlit river bends for 2,000 years',
        detail: 'Demarcated in 1756 as one of the world’s earliest regulated wine regions, the winding Douro canyon turns molten crimson and gold every autumn harvest.'
      },
      {
        name: 'Benagil Sea Cave & Algarve Golden Cliffs',
        lat: 37.0873,
        lon: -8.4237,
        kind: 'natural',
        state: 'Algarve',
        tagline: 'Cathedral-domed ochre limestone sea cavern pierced by a circular skylight above hidden beach sand',
        detail: 'Along southern Portugal’s sun-drenched coast, Atlantic swells have sculpted honey-colored sea arches, stacks, and turquoise grottos beneath whitewashed cliff villages.'
      },
      {
        name: 'Sete Cidades Volcanic Crater Lakes (Azores)',
        lat: 37.8617,
        lon: -25.7886,
        kind: 'natural',
        state: 'Azores (São Miguel)',
        tagline: 'Twin emerald-and-sapphire caldera lagoons cradled inside hydrangea-lined volcanic rims mid-Atlantic',
        detail: 'Rising from the mid-ocean volcanic archipelago 1,400 kilometers west of mainland Portugal, São Miguel’s giant crater rims reveal steaming geothermal springs and verdant pasture terraces.'
      }
    ]
  },

  RO: {
    endonym: 'România',
    romanizedEndonym: 'România',
    languageFamily: 'Indo-European',
    officialLanguage: 'Romanian',
    indigenousLanguage: 'Romanian (Eastern Romance branch — the sole Romance island in Southeastern Europe; plus Hungarian, German Saxon & Romani communities)',
    greeting: {
      native: 'Bună ziua! Bine ați venit în România!',
      phraseNative: 'Bună ziua! Să explorăm împreună cultura și muzica României.',
      romanized: 'Bună ziua! Să explorăm împreună cultura și muzica României.',
      english: "Good day! Let's explore Romania's culture and music together.",
      langTag: 'ro-RO',
      languageName: 'Romanian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'romanian_nai_ro',
        name: 'Romanian Nai (Curved Pan Flute)',
        family: 'Concave Bamboo Panpipes (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Romania’s iconic curved multi-pipe pan flute immortalized worldwide for heart-stopping improvised doina laments.',
        scholarNote: 'Championed globally by virtuoso Gheorghe Zamfir and rooted across Wallachia and Oltenia since ancient Dacian-Roman times, the beeswax-tuned nai shifts seamlessly from hushed vocal sighs to dizzying rhythmic cascades.'
      },
      {
        id: 'tambal_ro',
        name: 'Romanian Țambal',
        family: 'Concert Hammered Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A dazzling hammered string dulcimer pulsing with lightning-fast tremolos at the heart of tarafuri ensembles.',
        scholarNote: 'From agile portable țambal mic hung on a strap at village weddings to full Bucharest concert models, its sparkling counter-rhythms fuel furious Wallachian geampara and Transylvanian învârtită dances.'
      },
      {
        id: 'cobza_ro',
        name: 'Romanian Cobza',
        family: 'Short-Necked Fretless Folk Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A crisp bent-pegbox wooden accompaniment lute plucked with a goose quill to drive rustic Moldavian and Muntenian rhythms.',
        scholarNote: 'One of Europe’s oldest surviving folk lutes with a deeply ribbed walnut back and unfretted neck, the cobza supplies percussive chordal propulsion underneath singing violins and UNESCO-listed doina melodies.'
      }
    ],
    wonder: {
      animal: 'Carpathian Brown Bear (Europe’s Largest Population), Eurasian Lynx & Danube Great White Pelican',
      dish: 'Sarmale Stuffed Cabbage Rolls, Golden Mămăligă Polenta & Warm Cheese-Doughnut Papanași',
      landmark: 'Bran Castle, Painted Monasteries of Bucovina & Danube Delta',
      unesco: 'Danube Delta Biosphere, Painted Churches of Moldavia, Wooden Churches of Maramureș, Sighișoara & Doina Song',
      festival: 'George Enescu International Classical Festival & Maramureș Winter Colinde Carols',
      contribution: 'UNESCO-inscribed Doina improvised song, Constantin Brâncuși’s modernist sculpture, George Enescu’s symphonies, and Europe’s richest river-delta wetland',
      explorerFact: 'In Romania’s northern region of Maramureș, master carpenters built towering narrow-spired Gothic wooden churches soaring up to 72 meters tall—without using a SINGLE iron nail!',
      navigatorSummary: 'Sweeping around the forested arc of the Carpathian Mountains from medieval Saxon citadels in Transylvania and frescoed Bucovina abbeys to the pelican-filled reed channels of the Danube Delta, Romania fuses Latin linguistic roots with exuberant Balkan artistry.',
      scholarNote: 'Romania’s extraordinarily varied folk landscape preserves UNESCO-listed improvised doina lyrical poetry, athletic male Căluș ritual dances, Maramureș twin-violin zongora rhythms, and urban Bucharest lăutari ensembles blending nai panpipes, țambal, and cobza.',
      flagStory: 'Vertical stripes of cobalt blue (sky and liberty), golden yellow (sunlit wheatfields and justice), and crimson red (courage and fraternity) united Wallachia and Moldavia during the 1848 reform movement.'
    },
    landmarks: [
      {
        name: 'Danube Delta Biosphere Reserve',
        lat: 45.2,
        lon: 29.25,
        kind: 'natural',
        state: 'Tulcea County',
        tagline: 'Europe’s best-preserved river delta—a vast reed-bed labyrinth welcoming over 300 bird species',
        detail: 'Where the 2,850-kilometer Danube meets the Black Sea, floating willow islands, water lilies, wild horses of Letea Forest, and colonies of rosy pelicans thrive around traditional wooden fishing villages.'
      },
      {
        name: 'Painted Monasteries of Bucovina (Voroneț)',
        lat: 47.5172,
        lon: 25.8644,
        kind: 'heritage',
        state: 'Suceava County',
        tagline: '15th-century monastic exteriors glowingly frescoed floor-to-eaves in legendary unfading “Voroneț Blue”',
        detail: 'Nicknamed the “Sistine Chapel of the East,” Voroneț and sister abbeys Sucevița and Moldovița wrap their stone walls in weatherproof lapis-blue Biblical narratives framed by emerald hills.'
      },
      {
        name: 'Bran Castle & Carpathian Ridge',
        lat: 45.5151,
        lon: 25.3672,
        kind: 'heritage',
        state: 'Brașov County',
        tagline: '14th-century cliff-top stone fortress guarding the dramatic mountain pass between Transylvania and Wallachia',
        detail: 'Crowned with timber balconies, secret stone stairwells, and red-tiled turrets overlooking the Bucegi Mountains, Bran Castle preserves medieval Transylvanian craftsmanship alongside Gothic folklore.'
      },
      {
        name: 'Wooden Churches of Maramureș (Bârsana)',
        lat: 47.7919,
        lon: 24.0933,
        kind: 'heritage',
        state: 'Maramureș County',
        tagline: 'Hand-hewn oak spires towering skyward with double-shingled eaves and intricately carved village gates',
        detail: 'Set amidst hay-stacked meadows where handwoven wool rugs and horse-drawn carts remain everyday craft, Maramureș’s nail-free timber churches epitomize Carpathian folk woodworking.'
      },
      {
        name: 'Sighișoara Medieval Citadel',
        lat: 46.2197,
        lon: 24.7924,
        kind: 'city',
        state: 'Mureș County',
        tagline: 'Europe’s best-preserved inhabited medieval walled hilltop town of pastel Saxon guild towers',
        detail: 'Founded in the 12th century and guarded by nine surviving craft-guild defensive towers—including the tiled 14th-century Clock Tower—Sighișoara’s cobblestone stairs climb beneath arched timber eaves.'
      },
      {
        name: 'Transfăgărășan Alpine Highway (Făgăraș Mountains)',
        lat: 45.5983,
        lon: 24.6172,
        kind: 'natural',
        state: 'Argeș & Sibiu Counties',
        tagline: 'Dramatic hairpin mountain ribbon climbing 2,042 meters to glacial Lake Bâlea across Romania’s highest peaks',
        detail: 'Sweeping past cascading waterfalls, alpine shepherds’ flocks, and snow-streaked summits of the Southern Carpathians, the Transfăgărășan opens spectacular glacial vistas every summer.'
      }
    ]
  },

  RU: {
    endonym: 'Россия',
    romanizedEndonym: 'Rossiya',
    languageFamily: 'Indo-European',
    officialLanguage: 'Russian',
    indigenousLanguage: 'Russian (East Slavic branch; alongside over 100 indigenous languages including Tatar, Yakut, Buryat, Karelian, Nenets & Tuvan across Eurasia)',
    greeting: {
      native: 'Здравствуйте! Добро пожаловать!',
      phraseNative: 'Здравствуйте! Давайте откроем культуру и музыку России.',
      romanized: 'Zdravstvuyte! Davayte otkroyem kulturu i muzyku Rossii.',
      english: "Hello! Let's discover the culture and music of Russia.",
      langTag: 'ru-RU',
      languageName: 'Russian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balalaika_slavic',
    instruments: [
      {
        id: 'balalaika_ru',
        name: 'Prima Balalaika',
        family: 'Triangular Plucked Lute (Chordophone)',
        voiceType: 'balalaika',
        shortDesc: 'Russia’s unmistakable triangular-bodied three-string lute famed for crisp percussive strums and dazzling rapid tremolos.',
        scholarNote: 'Elevated from peasant taverns into a six-size concert consort by Vasily Andreyev in 1888, the prima balalaika tunes two strings in unison (E-E-A), empowering lightning-fast finger strums and expressive Russian folk variations.'
      },
      {
        id: 'domra_ru',
        name: 'Russian Domra',
        family: 'Round-Bodied Long-Necked Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A bright plectrum-plucked round lute carrying singing melody lines across Russian folk orchestras.',
        scholarNote: 'Historically played by medieval skomorokhi wandering minstrels and revived in 1896 as the melodic lead of the Great Russian Orchestra, the domra rings with crisp silvery clarity across modal dance suites.'
      },
      {
        id: 'bayan_ru',
        name: 'Russian Bayan (Chromatic Accordion)',
        family: 'Chromatic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A richly resonant free-bass Russian button accordion bridging village chastushka dances and virtuosic conservatory repertoire.',
        scholarNote: 'Named after the legendary Old Slavic bard Boyan and perfected in St. Petersburg and Tula workshops, the broad-reeded bayan spans an organ-like tonal range unmatched among European accordions.'
      }
    ],
    wonder: {
      animal: 'Siberian (Amur) Tiger, Baikal Freshwater Seal (Nerpa) & Brown Bear',
      dish: 'Golden Blini Crêpes, Hand-Pinched Pelmeni Dumplings & Spiced Honey Medovik Cake',
      landmark: 'Saint Basil’s Cathedral on Red Square, Hermitage in St. Petersburg & Lake Baikal',
      unesco: 'Moscow Kremlin & Red Square, Historic Centre of Saint Petersburg, Lake Baikal, Kizhi Pogost & Volcanoes of Kamchatka',
      festival: 'Maslenitsa Spring Pancake Week & White Nights of Saint Petersburg',
      contribution: 'Periodic Table of Elements (Dmitri Mendeleev), first human spaceflight (Yuri Gagarin), classical ballet, literary epics (Tolstoy, Dostoevsky, Pushkin), and symphonic titans (Tchaikovsky, Stravinsky, Rachmaninoff)',
      explorerFact: 'Spanning 11 time zones across Europe and Asia, Russia holds Siberia’s Lake Baikal—Earth’s deepest lake at 1,642 meters, containing ONE-FIFTH of all the unfrozen fresh lake water on the entire planet!',
      navigatorSummary: 'Stretching from Saint Petersburg’s gilded neoclassical Baltic canals and Moscow’s colorful onion domes across the Urals and vast Siberian birch taiga to Kamchatka’s smoking Pacific volcanoes, Russia spans a continental tapestry of ecosystems and arts.',
      scholarNote: 'Russian music spans archaic village heterophonic choral singing (protyazhnaya), triangular balalaika and gusli psaltery orchestras, indigenous Tuvan khoomei overtone singing and Yakut khomus jaw harps across Siberia, and towering orchestral masterpieces from Tchaikovsky to Stravinsky.',
      flagStory: 'Horizontal bands of crisp white (nobility and winter snows), royal blue (fidelity and endless skies), and vibrant crimson (courage and warmth) were first flown as Russia’s maritime banner under Tsar Peter the Great in the late 1690s.'
    },
    landmarks: [
      {
        name: 'Moscow Kremlin & Saint Basil’s Cathedral',
        lat: 55.7525,
        lon: 37.6231,
        kind: 'heritage',
        state: 'Moscow',
        tagline: 'Swirling 16th-century polychrome onion domes flanking red-brick imperial fortress walls on Red Square',
        detail: 'Built in 1555–1561 as nine interconnected chapels crowning a single soaring spire, Saint Basil’s Cathedral overlooks cobbled Red Square, the golden domes of Kremlin cathedrals, and the Moskva River.'
      },
      {
        name: 'State Hermitage & Historic Saint Petersburg',
        lat: 59.9398,
        lon: 30.3146,
        kind: 'city',
        state: 'Saint Petersburg',
        tagline: 'Turquoise-and-gold Winter Palace facing 342 canal bridges illuminated by June’s luminous White Nights',
        detail: 'Founded by Peter the Great on 42 Neva Delta islands, Saint Petersburg houses over three million artworks inside the Hermitage alongside the Mariinsky Ballet’s gilded auditorium.'
      },
      {
        name: 'Lake Baikal & Olkhon Island',
        lat: 53.1942,
        lon: 107.3504,
        kind: 'natural',
        state: 'Irkutsk Oblast & Buryatia',
        tagline: '25-million-year-old rift lake freezing each winter into sapphire turquoise ice crystals',
        detail: 'Earth’s oldest and deepest freshwater sea shelters the world’s only exclusively freshwater seal (nerpa) and sacred Buryat Shaman Rock cliffs rising out of crystalline waters.'
      },
      {
        name: 'Kizhi Island Wooden Church Ensemble',
        lat: 62.0672,
        lon: 35.2236,
        kind: 'heritage',
        state: 'Republic of Karelia',
        tagline: '22 shimmering silver-aspen shingled onion domes joined together in 1714 without a single iron nail',
        detail: 'Floating peacefully on northern Lake Onega, the Church of the Transfiguration represents the pinnacle of Karelian and northern Russian pine-and-aspen carpentry.'
      },
      {
        name: 'Valley of Geysers & Volcanoes of Kamchatka',
        lat: 54.436,
        lon: 160.1394,
        kind: 'natural',
        state: 'Kamchatka Krai',
        tagline: 'Ring-of-Fire wilderness of 29 active snow-capped cones, steaming emerald calderas, and fishing brown bears',
        detail: 'On Russia’s remote Pacific peninsula, over 90 erupting geysers cascade into salmon-filled thermal canyons shadowed by symmetrical Klyuchevskaya Sopka volcano.'
      },
      {
        name: 'Golden Mountains of Altai',
        lat: 50.0,
        lon: 86.5,
        kind: 'natural',
        state: 'Altai Republic',
        tagline: 'Glacier-crowned Belukha summit, turquoise alpine rivers, and ancient petroglyph valleys of southern Siberia',
        detail: 'Preserving snow leopards, Siberian ibex, and living Altai kai throat-singing folklore, this rugged range marks the pristine meeting point of Siberian taiga and Central Asian steppe.'
      }
    ]
  },

  SM: {
    endonym: 'San Marino',
    romanizedEndonym: 'San Marino',
    languageFamily: 'Indo-European',
    officialLanguage: 'Italian',
    indigenousLanguage: 'Italian (official) & Sammarinese (Emilian-Romagnol Gallo-Italic regional tongue spoken atop Monte Titano)',
    greeting: {
      native: 'Ciao! Benvenuti a San Marino!',
      phraseNative: 'Ciao! Scopriamo la cultura e la musica di San Marino.',
      romanized: 'Ciao! Scopriamo la cultura e la musica di San Marino.',
      english: "Hello! Let's discover the culture and music of San Marino.",
      langTag: 'it-SM',
      languageName: 'Italian (Sammarinese)'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'italian_folk',
    instruments: [
      {
        id: 'romagnolo_organetto_sm',
        name: 'Romagnolo Organetto Accordion',
        family: 'Diatonic Folk Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A buoyant Apennine button accordion powering festive saltarello and liscio piazza dances across Monte Titano.',
        scholarNote: 'Shared with neighboring Romagna’s famed liscio ballroom heritage, San Marino’s sunlit hill squares come alive during summer fairs with brisk waltz, mazurka, and polka accordion melodies.'
      },
      {
        id: 'renaissance_mandolin_sm',
        name: 'Sammarinese Lute & Mandolin',
        family: 'Plucked Renaissance Lute (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'Bright plucked strings evoking 15th-century civic pageants along medieval stone battlements.',
        scholarNote: 'During the annual Giornate Medioevali, historical consorts pair plucked lutes and mandolins with crossbow-guild trumpets and snare drums across cliffside ramparts.'
      },
      {
        id: 'piffero_sm',
        name: 'Apennine Piffero & Shepherd Flute',
        family: 'Folk Woodwind (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A singing mountain woodwind echoing traditional Apennine pastoral airs overlooking the Adriatic coast.',
        scholarNote: 'Carried along hillside footpaths linking San Marino’s nine historic castelli (municipalities), wooden pipes and ceremonial brass choirs keep 1,700 years of civic pageantry resounding.'
      }
    ],
    wonder: {
      animal: 'Peregrine Falcon, Apennine Roe Deer & European Green Woodpecker',
      dish: 'Layered Chocolate-Wafer Torta Tre Monti, Hand-Rolled Strozzapreti Pasta & Piadina Flatbread',
      landmark: 'Three Fortified Towers of Monte Titano (Guaita, Cesta & Montale)',
      unesco: 'San Marino Historic Centre and Mount Titano',
      festival: 'Giornate Medioevali (Medieval Days) & September 3 Feast of Saint Marinus Crossbow Tournament',
      contribution: 'World’s oldest surviving sovereign republic (traditionally founded 301 CE) and 1600 Statutes (one of the earliest written civic constitutions)',
      explorerFact: 'Founded in the year 301 CE by a Dalmatian stonecutter named Marinus, tiny mountaintop San Marino is the oldest surviving sovereign republic on Planet Earth—and has been governed by two equal Captains Regent chosen every six months since 1243!',
      navigatorSummary: 'Crowning the sheer 739-meter limestone spine of Monte Titano just inland from the Adriatic Sea, the Most Serene Republic of San Marino guards cobblestone medieval lanes, three dramatic hilltop towers, and seventeen centuries of independence.',
      scholarNote: 'San Marino’s civic soundscape blends Renaissance ceremonial fanfares and medieval crossbow-guild drums during the biennial Capitani Reggenti investiture with lively Romagna-style accordion liscio and chamber concerts inside Teatro Titano.',
      flagStory: 'Equal horizontal bands of pure white (peace and mountain clouds) over clear sky-blue (liberty) frame the republic’s coat of arms depicting the Three Plumed Towers of Monte Titano encircled by oak and laurel branches above the motto “LIBERTAS.”'
    },
    landmarks: [
      {
        name: 'Guaita Fortress (First Tower)',
        lat: 43.9355,
        lon: 12.4496,
        kind: 'heritage',
        state: 'Città di San Marino',
        tagline: '11th-century pentagonal stone fortress built straight onto Monte Titano’s vertical cliff edge',
        detail: 'The oldest and grandest of San Marino’s three iconic watchtowers, Guaita rises directly from living limestone without artificial foundations, overlooking the Romagna plains clear to the Adriatic.'
      },
      {
        name: 'Cesta Tower & Passo delle Streghe',
        lat: 43.9325,
        lon: 12.4514,
        kind: 'heritage',
        state: 'Monte Titano',
        tagline: 'Highest summit tower at 756 meters linked by the breathtaking cliff-ridge “Witches’ Path”',
        detail: 'Built atop Roman lookout ruins at San Marino’s tallest pinnacle, Cesta houses a historic museum of medieval arms and frames the dramatic stone walkway leading toward solitary Montale Tower.'
      },
      {
        name: 'Piazza della Libertà & Palazzo Pubblico',
        lat: 43.9367,
        lon: 12.4466,
        kind: 'city',
        state: 'Città di San Marino',
        tagline: 'Neo-Gothic limestone civic square with panoramic cliff terrace and historic changing of the guard',
        detail: 'Centered around the white-marble Statue of Liberty (1876), the crenelated Palazzo Pubblico serves as the active parliament hall of the world’s oldest continuous republic.'
      },
      {
        name: 'Monte Titano Limestone Ridge & Aerial Cableway',
        lat: 43.9283,
        lon: 12.4519,
        kind: 'natural',
        state: 'Borgo Maggiore',
        tagline: 'Dramatic fossil-rich limestone massif soaring above Apennine hills and sparkling Adriatic horizons',
        detail: 'Formed from ancient marine sediments uplifted into a monumental wedge of rock, Monte Titano’s wooded slopes shelter peregrine falcons, wild orchids, and sweeping scenic hiking loops.'
      }
    ]
  },

  RS: {
    endonym: 'Србија / Srbija',
    romanizedEndonym: 'Srbija',
    languageFamily: 'Indo-European',
    officialLanguage: 'Serbian',
    indigenousLanguage: 'Serbian (South Slavic branch — uniquely fully digraphic in both Cyrillic & Latin scripts; with Hungarian, Bosnian, Slovak, Romanian & Romani communities)',
    greeting: {
      native: 'Здраво! Добро дошли у Србију!',
      phraseNative: 'Здраво! Хајде да истражимо културу и музику Србије.',
      romanized: 'Zdravo! Hajde da istražimo kulturu i muziku Srbije.',
      english: "Hello! Let's explore the culture and music of Serbia.",
      langTag: 'sr-RS',
      languageName: 'Serbian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'frula_rs',
        name: 'Serbian Frula (Svirala)',
        family: 'Plumwood Shepherd Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A richly voiced carved plumwood flute spinning lightning-fast trills over Šumadija pastoral melodies and lively kolo dances.',
        scholarNote: 'Hand-turned across central Serbia from seasoned plum or boxwood and decorated with pyrography, the six-hole frula shifts effortlessly from contemplative mountain improvisations to dizzying rhythmic cascades.'
      },
      {
        id: 'gusle_rs',
        name: 'Serbian Gusle',
        family: 'Single-String Bowed Epic Fiddle (Chordophone)',
        voiceType: 'erhu',
        shortDesc: 'An ancient carved maple one-string fiddle accompanying UNESCO-inscribed Serbian oral heroic poetry.',
        scholarNote: 'Bowed across a stretched goatskin head with a curved horsehair bow, the gusle frames solemn ten-syllable epic cycles of medieval history and mountain lore passed down across centuries.'
      },
      {
        id: 'dugmetara_rs',
        name: 'Kolo Dugmetara (Serbian Button Accordion)',
        family: 'Six-Row Chromatic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A dazzling, rapid-fire button accordion driving Serbia’s UNESCO-listed Kolo circle dance to exhilarating tempos.',
        scholarNote: 'Equipped with a distinctive six-row B-griff keyboard engineered for blistering ornament speed, the Serbian dugmetara anchors village weddings, Vojvodina tamburica nights, and energetic čačak and užičko kolo chains.'
      }
    ],
    wonder: {
      animal: 'Eurasian Griffon Vulture (Uvac Canyon), Eurasian Otter & Balkan Lynx',
      dish: 'Smoky Roasted-Pepper Ajvar, Grilled Ćevapi, Gibanica Cheese Pie & Walnut Vanilice',
      landmark: 'Kalemegdan Fortress in Belgrade, Uvac River Meanders & Iron Gates Gorge',
      unesco: 'Stari Ras & Sopoćani, Studenica Monastery, Gamzigrad Roman Palace, Kolo Dance & Slava Patron-Saint Tradition',
      festival: 'Guča Brass Trumpet Festival & EXIT Music Festival at Petrovaradin Fortress',
      contribution: 'Alternating-current electricity visionary Nikola Tesla (Serbian heritage), Milutin Milanković’s ice-age orbital cycles, UNESCO Slava hospitality, and fiery Balkan brass & kolo',
      explorerFact: 'Serbia’s emerald Uvac River winds through white limestone cliffs in razor-sharp horseshoe loops—creating one of Europe’s most dramatic sanctuaries for giant griffon vultures with wingspans nearly THREE meters wide!',
      navigatorSummary: 'Rising where the Sava joins the mighty Danube beneath Belgrade’s stone citadel and sweeping south through frescoed medieval monasteries, limestone river gorges, and Vojvodina plains, Serbia radiates literary pride and irresistible musical joy.',
      scholarNote: 'Serbia’s exuberant musical traditions unite UNESCO-inscribed Kolo circle dancing led by dugmetara accordion and plumwood frula, thundering southern brass trumpet orchestras (trubači) celebrated at Guča, Vojvodina tamburica strings, and haunting Mokranjac choral works.',
      flagStory: 'Pan-Slavic horizontal bands of crimson red, deep blue, and white bear Serbia’s historic Lesser Coat of Arms offset toward the hoist—a crowned white double-headed Nemanjić eagle holding a red shield with a white cross and four firesteels.'
    },
    landmarks: [
      {
        name: 'Belgrade Fortress (Kalemegdan) & Danube Confluence',
        lat: 44.823,
        lon: 20.4503,
        kind: 'city',
        state: 'Belgrade',
        tagline: '2,000-year limestone promontory fortress watching the Sava merge into the grand Danube River',
        detail: 'Built atop Celtic Singidunum and Roman ramparts, leafy Kalemegdan Park pairs medieval gates and clock towers with the lively cobbled kafana musicians of nearby Skadarlija.'
      },
      {
        name: 'Uvac River Canyon Meanders',
        lat: 43.362,
        lon: 19.958,
        kind: 'natural',
        state: 'Zlatibor District',
        tagline: 'Emerald river twisting through 270-degree karst limestone loops beneath soaring griffon vultures',
        detail: 'Crowned by panoramic Molitva viewpoint and concealing the 6-kilometer Ice Cave system beneath its banks, Uvac protects Europe’s most thriving mainland griffon vulture colony.'
      },
      {
        name: 'Studenica Medieval Monastery',
        lat: 43.4864,
        lon: 20.5311,
        kind: 'heritage',
        state: 'Raška District',
        tagline: '12th-century white-marble Raška masterpiece housing luminous 1209 Byzantine crucifixion frescoes',
        detail: 'Founded by Stefan Nemanja in 1190 inside a forested mountain valley, Studenica fused Romanesque carved marble portals with exquisite Byzantine painting that launched Serbia’s medieval golden age.'
      },
      {
        name: 'Đerdap (Iron Gates) Gorge & Lepenski Vir',
        lat: 44.5572,
        lon: 22.0267,
        kind: 'natural',
        state: 'Bor District',
        tagline: 'Europe’s longest river gorge framing Golubac Cliff Castle and an 8,500-year-old Mesolithic river town',
        detail: 'Where the mighty Danube narrows between sheer Carpathian precipices, archaeologists uncovered Lepenski Vir’s sculpted sandstone fish-human figures—among Europe’s oldest monumental stone sculptures.'
      },
      {
        name: 'Petrovaradin Fortress & Novi Sad',
        lat: 45.2526,
        lon: 19.8633,
        kind: 'heritage',
        state: 'Vojvodina',
        tagline: '17th-century “Gibraltar on the Danube” famed for its upside-down fisherman’s clock and underground tunnels',
        detail: 'On its iconic clock tower, the BIG hand shows hours so Danube boatmen can read the time from afar—while its vast bastions host Europe’s beloved EXIT Music Festival every summer.'
      }
    ]
  },

  SK: {
    endonym: 'Slovensko',
    romanizedEndonym: 'Slovensko',
    languageFamily: 'Indo-European',
    officialLanguage: 'Slovak',
    indigenousLanguage: 'Slovak (West Slavic branch; Western, Central & Eastern Carpathian dialects, with Hungarian, Rusyn & Romani communities)',
    greeting: {
      native: 'Ahoj! Dobrý deň! Vitajte na Slovensku!',
      phraseNative: 'Dobrý deň! Objavme spolu kultúru a hudbu Slovenska.',
      romanized: 'Dobrý deň! Objavme spolu kultúru a hudbu Slovenska.',
      english: "Good day! Let's discover the culture and music of Slovakia together.",
      langTag: 'sk-SK',
      languageName: 'Slovak'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'central_europe_folk',
    instruments: [
      {
        id: 'fujara_sk',
        name: 'Slovak Fujara',
        family: 'Giant Overblown Bass Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A breathtaking two-meter-tall carved elderwood bass flute whose deep cascading harmonics echo across Carpathian slopes.',
        scholarNote: 'Inscribed by UNESCO as Masterpiece of Intangible Cultural Heritage, central Slovakia’s fujara has only three finger holes—using pure breath pressure over its tall bore to unleash haunting waterfalls of overtones.'
      },
      {
        id: 'koncovka_sk',
        name: 'Koncovka (Fingerless Overtone Flute)',
        family: 'End-Blown Overtone Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A slender mountain shepherd’s flute with ZERO finger holes, creating luminous Lydian melodies purely by breath and covering the bottom end.',
        scholarNote: 'Played across Liptov, Podpoľanie, and Orava pastures, the koncovka unlocks the natural acoustic harmonic series—producing the distinctive raised-fourth Carpathian shepherd mode heard in Terchová ballads.'
      },
      {
        id: 'slovak_cimbal_sk',
        name: 'Slovak Cimbal (Hammered Dulcimer)',
        family: 'Hammered Concert Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A sparkling hammered string dulcimer anchoring spirited Slovak cimbalovka folk string bands from Bratislava to Košice.',
        scholarNote: 'Paired with soaring lead fiddles and driving contrabass, the cimbal electrifies leaping odzemok highland axe-dances, crisp čardáš cycles, and UNESCO-listed multi-part Horehronie singing.'
      }
    ],
    wonder: {
      animal: 'Tatra Chamois, Eurasian Brown Bear & Golden Eagle',
      dish: 'Bryndzové Halušky (Potato Dumplings with Tangy Sheep Cheese), Kapustnica Soup & Poppy-Seed Makovník',
      landmark: 'Spiš Castle Hilltop Ruins, High Tatras Peaks & Vlkolínec Timber Village',
      unesco: 'Spiš Castle, Vlkolínec Folk Village, Banská Štiavnica, Wooden Churches of the Carpathians, Fujara & Terchová Music',
      festival: 'Východná Folklore Festival & Jánošík Days in Terchová',
      contribution: 'UNESCO-inscribed Fujara overtone flute, highest per-capita castle density in Europe, ancient Carpathian silver-mining academies, and wireless telegraphy pioneer Jozef Murgaš',
      explorerFact: 'Slovakia packs over 180 castles and 425 châteaux PLUS more than 6,000 underground karst caves—including rare sparkling ice caves—into a country smaller than Switzerland and Austria combined!',
      navigatorSummary: 'Crowned by the dramatic granite spires of the High Tatras and dotted with hilltop castles, timber folk hamlets, and mineral springs, Slovakia preserves Europe’s richest shepherd woodwind tradition and wild Carpathian forests.',
      scholarNote: 'Slovakia boasts an astonishing cluster of UNESCO musical treasures: the towering elderwood fujara overtone flute, energetic Terchová four-string folk bands, hypnotic Horehronie outdoor multiphonic women’s chorus, and gajdy bagpipe craft.',
      flagStory: 'White, blue, and red Slavic horizontal bands display Slovakia’s coat of arms offset toward the hoist—a silver double patriarchal cross rising from three blue mountain peaks symbolizing the Tatra, Fatra, and Matra ranges.'
    },
    landmarks: [
      {
        name: 'Spiš Castle (Spišský hrad)',
        lat: 49.0005,
        lon: 20.7683,
        kind: 'heritage',
        state: 'Košice & Prešov Regions',
        tagline: 'Colossal 12th-century white-limestone fortress spanning four hectares atop a dramatic travertine hill',
        detail: 'One of Central Europe’s largest castle complexes, Spiš towers 200 meters above rolling meadows beside ecclesiastical Spišská Kapitula and medieval Levoča’s towering wooden Gothic altar.'
      },
      {
        name: 'High Tatras & Štrbské Pleso',
        lat: 49.1194,
        lon: 20.0586,
        kind: 'natural',
        state: 'Prešov Region',
        tagline: 'World’s smallest high-alpine mountain range bursting abruptly to 2,655-meter jagged granite summits',
        detail: 'Reflecting sharp pyramidal peaks across glacial tarns like Štrbské Pleso, the High Tatras shelter endemic Tatra chamois, whistling marmots, and cascading glacier valleys.'
      },
      {
        name: 'Bratislava Castle & Danube Old Town',
        lat: 48.1421,
        lon: 17.1002,
        kind: 'city',
        state: 'Bratislava Region',
        tagline: 'Four-towered white hilltop palace overlooking pastel Habsburg squares along the sweeping Danube',
        detail: 'Just an hour by boat from Vienna, Bratislava blends coronation Gothic spires (St. Martin’s Cathedral), whimsical street bronzes, and historic riverside wine hills of the Little Carpathians.'
      },
      {
        name: 'Vlkolínec Timber Folk Village',
        lat: 49.0389,
        lon: 19.2786,
        kind: 'heritage',
        state: 'Žilina Region',
        tagline: '45 brightly plastered blue, ochre, and rose wooden log cottages nestled in the Veľká Fatra hills',
        detail: 'Preserved untouched as a living Carpathian mountain settlement complete with its 1770 shingled wooden belfry and log well, Vlkolínec illustrates centuries of rural timber architecture.'
      },
      {
        name: 'Banská Štiavnica Historic Mining Town',
        lat: 48.4589,
        lon: 18.8931,
        kind: 'heritage',
        state: 'Banská Bystrica Region',
        tagline: 'Terraced Renaissance silver-mining capital tucked inside an ancient collapsed volcanic caldera',
        detail: 'Home to the world’s first technical mining university (1762), Banská Štiavnica engineered 60 interconnected mountain reservoirs (tajchy) that powered underground water pumps centuries ago.'
      }
    ]
  },

  SI: {
    endonym: 'Slovenija',
    romanizedEndonym: 'Slovenija',
    languageFamily: 'Indo-European',
    officialLanguage: 'Slovenian (Slovene)',
    indigenousLanguage: 'Slovenian / Slovenščina (South Slavic branch — uniquely preserving grammatical dual number alongside over 40 vivid alpine & karst dialects)',
    greeting: {
      native: 'Živjo! Dober dan! Dobrodošli v Sloveniji!',
      phraseNative: 'Dober dan! Odkrijmo skupaj kulturo in glasbo Slovenije.',
      romanized: 'Dober dan! Odkrijmo skupaj kulturo in glasbo Slovenije.',
      english: "Good day! Let's discover the culture and music of Slovenia together.",
      langTag: 'sl-SI',
      languageName: 'Slovenian'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'balkan_folk',
    instruments: [
      {
        id: 'frajtonarica_si',
        name: 'Frajtonarica (Slovenian Diatonic Accordion)',
        family: 'Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'Slovenia’s joyous national folk accordion that gave the world the infectious Oberkrainer polka sound.',
        scholarNote: 'Elevated internationally by brothers Slavko and Vilko Avsenik from Begunje in the 1950s, the sparkling frajtonarica anchors sunny Alpine polkas, lyrical waltzes, and village harvest feasts across Carniola and Styria.'
      },
      {
        id: 'citre_si',
        name: 'Slovenian Citre (Alpine Zither)',
        family: 'Fretted Tabletop Zither (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'A delicate 30-to-40-string mountain zither shimmering across Carinthian and Alpine valley folk ballads.',
        scholarNote: 'Plucked with a thumb plectrum across Gorenjska and Koroška farmhouses, the Slovenian citre accompanies rich multi-part alpine singing (petje na vižo) and tender evening serenades.'
      },
      {
        id: 'trstenke_si',
        name: 'Haloze & Prekmurje Trstenke (Panpipes)',
        family: 'Curved Reed Panpipes (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Hand-bound wooden or cane vineyard panpipes piping cheerful melodies across Slovenia’s eastern terraced wine hills.',
        scholarNote: 'Preserved in eastern Styria, Haloze, and Prekmurje alongside the iconic wind-spun wooden klopotec vineyard rattles, trstenke weave bright folk melodies celebrating grape harvests and Carniolan beekeeping.'
      }
    ],
    wonder: {
      animal: 'Endemic Cave Olm (Proteus anguinus — “Human Fish”), Lipizzaner White Horse & Eurasian Brown Bear',
      dish: 'Layered Nut Potica Roll, Bled Cream Cake (Kremšnita) & Buckwheat Žganci',
      landmark: 'Island Church of Lake Bled, Škocjan Underground Canyon & Emerald Soča River',
      unesco: 'Škocjan Caves, Works of Jože Plečnik in Ljubljana, Prehistoric Pile Dwellings, Lipizzaner Breeding & Carniolan Beekeeping',
      festival: 'Ptuj Kurentovanje Spring Mask Carnival (UNESCO) & Ljubljana Summer Festival',
      contribution: 'UNESCO-listed Carniolan beekeeping (painted beehive panels), origin of the scientific word “karst,” Jože Plečnik’s timeless urban architecture, and Oberkrainer folk polka',
      explorerFact: 'Slovenia is the ONLY country with the word “LOVE” hidden right inside its English name (sLOVEnia)—and its vast limestone caves hide the olm, a blind pink cave salamander that can live over 100 years in total darkness!',
      navigatorSummary: 'Where the snow-dusted Julian Alps meet emerald karst rivers, subterranean canyons, rolling vineyards, and Venetian Adriatic fishing towns within two hours of each other, green-forested Slovenia is Europe in radiant miniature.',
      scholarNote: 'Slovenian music intertwines lively Alpine Oberkrainer accordion-clarinet-baritone polkas with centuries-old five-part male folk harmony (ljudsko petje), Rezija drone fiddles, and Renaissance polyphony master Jacobus Gallus.',
      flagStory: 'White, blue, and red horizontal bands carry Slovenia’s shield at upper hoist depicting the iconic three-peaked silhouette of Mount Triglav (2,864 m), two wavy blue rivers/Adriatic lines beneath, and three golden six-pointed stars of the medieval Counts of Celje.'
    },
    landmarks: [
      {
        name: 'Lake Bled & Cliffside Castle',
        lat: 46.3636,
        lon: 14.0938,
        kind: 'natural',
        state: 'Upper Carniola (Gorenjska)',
        tagline: 'Glacial emerald lake cradling Slovenia’s only natural island beneath an 11th-century precipice castle',
        detail: 'Gliding across quiet waters in flat-bottomed wooden pletna boats rowed standing up, visitors climb 99 stone steps to ring the wishing bell of Bled Island framed by Julian Alpine snows.'
      },
      {
        name: 'Škocjan Karst Caves',
        lat: 45.6641,
        lon: 13.9896,
        kind: 'natural',
        state: 'Karst (Kras)',
        tagline: 'Colossal 146-meter-high underground river canyon roaring straight through the birthplace of karst geology',
        detail: 'Crossed by a dramatic footbridge suspended 45 meters above the rushing subterranean Reka River, Škocjan is among Earth’s largest known underground limestone canyons.'
      },
      {
        name: 'Ljubljana Triple Bridge & Hilltop Castle',
        lat: 46.0511,
        lon: 14.5062,
        kind: 'city',
        state: 'Central Slovenia',
        tagline: 'Car-free leafy green capital sculpted by visionary architect Jože Plečnik and guarded by bronze dragons',
        detail: 'Along the willow-lined Ljubljanica River, Plečnik’s UNESCO-listed Triple Bridge, riverfront arcades, and open-air farmers’ market radiate beneath medieval castle ramparts.'
      },
      {
        name: 'Triglav National Park & Soča Valley',
        lat: 46.3783,
        lon: 13.8367,
        kind: 'natural',
        state: 'Goriška & Gorenjska',
        tagline: 'Luminous neon-turquoise alpine river carving limestone gorges beneath 2,864-meter Mount Triglav',
        detail: 'Fed by crystal snowmelt in the Julian Alps, the surreal emerald Soča flows beneath wooden suspension bridges, alpine hayracks (kozolci), and wildflowers of the Seven Triglav Lakes.'
      },
      {
        name: 'Piran Venetian Coastal Town',
        lat: 45.5283,
        lon: 13.5681,
        kind: 'heritage',
        state: 'Slovenian Istria',
        tagline: 'Narrow Gothic-Venetian marble peninsula jutting into the Adriatic beside historic Sečovlje salt pans',
        detail: 'Birthplace of baroque violin virtuoso Giuseppe Tartini, Piran’s terracotta roofs gather around an oval marble square topped by a replica of Venice’s St. Mark’s bell tower.'
      }
    ]
  },

  ES: {
    endonym: 'España',
    romanizedEndonym: 'España',
    languageFamily: 'Indo-European',
    officialLanguage: 'Spanish (Castilian)',
    indigenousLanguage: 'Spanish / Castilian (Ibero-Romance; plus co-official Catalan/Valencian, Galician, Occitan Aranese & non-Indo-European Basque / Euskara isolate)',
    greeting: {
      native: '¡Hola! ¡Bienvenidos a España!',
      phraseNative: '¡Hola! Exploremos juntos la cultura y la música de España.',
      romanized: '¡Hola! Exploremos juntos la cultura y la música de España.',
      english: "Hello! Let's explore Spain's culture and music together.",
      langTag: 'es-ES',
      languageName: 'Spanish'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    musicTrackId: 'flamenco_guitar',
    instruments: [
      {
        id: 'flamenco_guitar_es',
        name: 'Guitarra Flamenca (Spanish Flamenco Guitar)',
        family: 'Cypress-Bodied Plucked Guitar (Chordophone)',
        voiceType: 'guitar',
        shortDesc: 'Spain’s fiery, featherweight cypress-and-spruce guitar delivering percussive rasgueado strums and aching Phrygian scales.',
        scholarNote: 'Perfected in 19th-century Andalusia by Antonio de Torres and fitted with a wooden golpeador tap-plate, the flamenco guitar interlocks with intricate 12-beat compás handclaps (palmas) and soulful cante jondo across Seville, Jerez, and Granada.'
      },
      {
        id: 'gaita_gallega_es',
        name: 'Galician & Asturian Gaita',
        family: 'Atlantic Celtic Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'Northwestern Spain’s joyful emerald-coast bagpipe soaring over misty Atlantic hills and exuberant 6/8 muiñeira dances.',
        scholarNote: 'Across Celtic Galicia and Asturias, boxwood gaitas with single bass ronco drones sound jubilant romería pilgrimages alongside tambourine-singing pandeireteiras and Camino de Santiago welcomes.'
      },
      {
        id: 'bandurria_castanets_es',
        name: 'Spanish Bandurria & Castanets',
        family: 'Twelve-String Plucked Lute & Clappers (Chordophone)',
        voiceType: 'bouzouki',
        shortDesc: 'A bright tear-shaped twelve-string Spanish lute paired with crisp ebony castanets across Aragonese jotas and Castilian serenades.',
        scholarNote: 'Leading traditional rondalla string ensembles and university tuna serenaders across Aragon, Castile, and Valencia, the nimble plectrum-plucked bandurria sparkles in brisk triple-time jota melodies.'
      }
    ],
    wonder: {
      animal: 'Iberian Lynx (World’s Most Dramatic Wild-Cat Recovery), Spanish Imperial Eagle & Andalusian Horse',
      dish: 'Saffron Paella Valenciana, Chilled Andalusian Gazpacho, Tortilla Española & Crisp Churros',
      landmark: 'Alhambra Palace of Granada, Sagrada Família in Barcelona & Mosque-Cathedral of Córdoba',
      unesco: 'Alhambra & Generalife, Works of Antoni Gaudí, Camino de Santiago, Mosque-Cathedral of Córdoba & Flamenco',
      festival: 'Valencia Las Fallas Sculpture Fire Festival, Seville Feria de Abril & San Fermín',
      contribution: 'Modern classical & flamenco guitar design, UNESCO Flamenco art, Cervantes’ Don Quixote, modernist architecture (Gaudí), and master painters (Velázquez, Goya, Picasso, Dalí)',
      explorerFact: 'Barcelona’s soaring Sagrada Família basilica has been under construction since 1882—longer than Egypt’s Great Pyramid took to build—and Antoni Gaudí designed its giant stone columns to branch upward just like a sunlit canopy of trees!',
      navigatorSummary: 'Spanning misty Celtic Atlantic headlands in Galicia, Basque mountain valleys, golden Castilian plateaus, Moorish-gardened Andalusia, and volcanic Canary Islands, Spain bursts with regional languages, bold architecture, and passionate song.',
      scholarNote: 'Spain’s extraordinary musical canvas stretches from Andalusian UNESCO Flamenco—merging Romani, Moorish, Sephardic, and local Iberian Phrygian artistry—to Galician gaita muiñeiras, Basque txistu flute and txalaparta wooden beams, Catalan sardana coblas, and Aragonese jotas.',
      flagStory: 'La Rojigualda places a broad golden-yellow horizontal stripe between two crimson bands—chosen by King Charles III in 1785 for maximum visibility at sea—bearing Spain’s coat of arms flanked by the Pillars of Hercules and the motto “Plus Ultra” (Further Beyond).'
    },
    landmarks: [
      {
        name: 'The Alhambra & Generalife Gardens (Granada)',
        lat: 37.1761,
        lon: -3.5881,
        kind: 'heritage',
        state: 'Andalusia',
        tagline: '14th-century Nasrid palace of honeycomb muqarnas vaults, mirrored pools, and snowy Sierra Nevada vistas',
        detail: 'Carved with poetic Arabic calligraphy across stucco lacework and cooled by terraced fountains in the Court of the Lions, the Alhambra stands as the crowning jewel of Moorish European architecture.'
      },
      {
        name: 'Basílica de la Sagrada Família (Barcelona)',
        lat: 41.4036,
        lon: 2.1744,
        kind: 'heritage',
        state: 'Catalonia',
        tagline: 'Antoni Gaudí’s kaleidoscopic stained-glass forest cathedral rising organically above modernist Barcelona',
        detail: 'Blending Catalan Modernisme with geometry borrowed from seashells, honeycombs, and branching trunks, Gaudí’s masterpiece floods its soaring stone nave in rainbow morning and sunset light.'
      },
      {
        name: 'Prado Museum & Plaza Mayor (Madrid)',
        lat: 40.4138,
        lon: -3.6921,
        kind: 'city',
        state: 'Community of Madrid',
        tagline: 'Europe’s sunlit museum boulevard safeguarding Velázquez’s Las Meninas and Goya’s masterpieces',
        detail: 'Along Madrid’s UNESCO-listed Landscape of Light (Paseo del Prado and Retiro Park), centuries of Spanish painting meet lively late-evening tapas plazas and royal palace gardens.'
      },
      {
        name: 'Cathedral of Santiago de Compostela',
        lat: 42.8806,
        lon: -8.5446,
        kind: 'heritage',
        state: 'Galicia',
        tagline: 'Baroque granite pilgrimage terminus welcoming travelers along the ancient Way of St. James for a millennium',
        detail: 'Where scallop-shell wayfarers arrive from across Europe to the ringing echo of Galician gaitas in Obradoiro Square, the cathedral conceals the Romanesque Portico of Glory and swinging Botafumeiro censer.'
      },
      {
        name: 'Mosque-Cathedral of Córdoba (Mezquita)',
        lat: 37.8789,
        lon: -4.7794,
        kind: 'heritage',
        state: 'Andalusia',
        tagline: 'Hypnotic forest of 856 striped red-and-white double-tiered jasper and marble arches',
        detail: 'Begun in 784 CE when Córdoba ranked among Earth’s largest cities of science and philosophy, the Mezquita frames a shimmering gold-tessera mihrab beside a luminous Renaissance choir.'
      },
      {
        name: 'Teide National Park (Tenerife, Canary Islands)',
        lat: 28.2723,
        lon: -16.6425,
        kind: 'natural',
        state: 'Canary Islands',
        tagline: '3,715-meter snow-dusted volcanic cone rising above Martian lava fields and starry Atlantic clouds',
        detail: 'Spain’s tallest peak and the world’s third-tallest ocean volcano overlooks multicolored calderas, prehistoric dragon trees, and pristine astronomical skies.'
      }
    ]
  },

  SE: {
    endonym: 'Sverige',
    romanizedEndonym: 'Sverige',
    languageFamily: 'Indo-European',
    officialLanguage: 'Swedish',
    indigenousLanguage: 'Swedish (North Germanic branch; plus recognized indigenous Uralic Sámi, Meänkieli, Finnish, Yiddish & Romani minority languages)',
    greeting: {
      native: 'Hej! Välkommen till Sverige!',
      phraseNative: 'Hej! Låt oss utforska Sveriges kultur och musik tillsammans.',
      romanized: 'Hej! Låt oss utforska Sveriges kultur och musik tillsammans.',
      english: "Hello! Let's explore Sweden's culture and music together.",
      langTag: 'sv-SE',
      languageName: 'Swedish'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'nyckelharpa_nordic',
    instruments: [
      {
        id: 'nyckelharpa_se',
        name: 'Swedish Nyckelharpa (Keyed Fiddle)',
        family: 'Keyed Sympathetic-String Fiddle (Chordophone)',
        voiceType: 'nyckelharpa',
        shortDesc: 'Sweden’s emblematic medieval keyed fiddle featuring 37 sliding wooden tangents and 12 ringing sympathetic strings.',
        scholarNote: 'Depicted on a Gotland church relief as early as 1350 and perfected in Uppland by master luthier August Bohlin, the chromatic nyckelharpa bathes asymmetric 3/4 Swedish polska dances in crystalline harmonic shimmer.'
      },
      {
        id: 'naver_lur_se',
        name: 'Näverlur (Birch-Bark Alpine Horn)',
        family: 'Birch-Wrapped Wooden Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'A slender pinewood horn tightly wound in golden birch bark to send haunting overtone calls across boreal forests.',
        scholarNote: 'Played traditionally by women herders at remote summer forest pastures (fäbodar) across Dalarna and Hälsingland alongside soaring vocal kulning calls audible several kilometers away.'
      },
      {
        id: 'spilapipa_se',
        name: 'Dalarna Spilåpipa',
        family: 'Spruce Folk Recorder Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A delicate hand-carved Dalarna folk flute tuned to archaic blue-note Nordic intervals for pastoral melodies.',
        scholarNote: 'Preserved around Lake Siljan and Älvdalen, the small wooden spilåpipa uses traditional non-equal-tempered finger spacing to mirror the haunting microtonal inflections of Swedish herding songs.'
      }
    ],
    wonder: {
      animal: 'Eurasian Elk (Moose — “King of the Forest”), Arctic Fox & Eurasian Lynx',
      dish: 'Cardamom-Spiced Kanelbullar Cinnamon Buns, Meatballs with Lingonberries & Cozy Fika Coffee Ritual',
      landmark: 'Waterfront Gamla Stan of Stockholm, Medieval Visby & Arctic Laponia',
      unesco: 'Laponian Arctic Area, Hanseatic Town of Visby, Drottningholm Palace, Birka Viking Town & Decorated Farmhouses of Hälsingland',
      festival: 'Midsommar Flower-Crown Maypole Solstice & St. Lucia Candlelight Carols (Dec 13)',
      contribution: 'The Nobel Prizes, Carl Linnaeus biological taxonomy, Anders Celsius temperature scale, three-point car seatbelt, and global pop songwriting craft',
      explorerFact: 'Sweden’s capital Stockholm spreads gracefully across 14 sparkling islands joined by 57 bridges—and every winter in Arctic Jukkasjärvi, sculptors carve an entire glistening Icehotel out of crystal-clear frozen blocks from the Torne River!',
      navigatorSummary: 'Stretching from sunlit Baltic granite archipelagos and red timber farmhouses across 95,000 mirror-still lakes up to reindeer-herding Arctic Lapland, Sweden unites democratic design, fika hospitality, and lyrical northern song.',
      scholarNote: 'Swedish traditional music centers on the intoxicating asymmetrical lilt of the 3/4 polska—where the second beat stretches or anticipates differently in every parish—performed on nyckelharpa, twin fiddles, birch-bark lur, and soaring kulning forest calls.',
      flagStory: 'A radiant golden-yellow Nordic cross resting on deep royal blue—inspired by Sweden’s 14th-century medieval Three Crowns coat of arms—has flown proudly over Baltic waters since the 16th century.'
    },
    landmarks: [
      {
        name: 'Gamla Stan & Royal Palace of Stockholm',
        lat: 59.3251,
        lon: 18.0711,
        kind: 'city',
        state: 'Stockholm County',
        tagline: '13th-century saffron-and-terracotta island old town linked by bridges to the preserved 1628 Vasa warship',
        detail: 'Where Lake Mälaren spills into a 30,000-island Baltic archipelago, Stockholm pairs cobbled medieval merchant alleys with the Nobel Prize banquet halls of red-brick City Hall.'
      },
      {
        name: 'Laponia Arctic Wilderness & Abisko',
        lat: 68.3495,
        lon: 18.8312,
        kind: 'natural',
        state: 'Norrbotten (Lapland)',
        tagline: '9,400 square kilometers of wild glacial valleys, ancestral Sámi reindeer grazing lands, and Europe’s clearest aurora skies',
        detail: 'Home to Sarek’s roadless jagged peaks and Abisko’s rain-shadow “Blue Hole” sky, Laponia safeguards thousands of years of living indigenous Sámi stewardship.'
      },
      {
        name: 'Visby Medieval Walled Town (Gotland)',
        lat: 57.6409,
        lon: 18.296,
        kind: 'heritage',
        state: 'Gotland',
        tagline: '3.4-kilometer intact 13th-century limestone ring wall encircling rose-draped Hanseatic ruins',
        detail: 'Basking on sunny Gotland island in the middle of the Baltic Sea, Visby’s 44 watchtowers and cobbled rose alleys burst into jousts and medieval music every August.'
      },
      {
        name: 'Drottningholm Royal Domain & 1766 Court Theatre',
        lat: 59.3217,
        lon: 17.8868,
        kind: 'heritage',
        state: 'Stockholm County',
        tagline: 'Lakeside Baroque royal palace preserving Europe’s oldest intact working wooden wave-and-cloud stage machinery',
        detail: 'Inside the 1766 Drottningholm Slottsteater, period-instrument opera productions still glide hand-cranked wooden wind machines and candlelit backdrops just as they did in Mozart’s day.'
      },
      {
        name: 'Icehotel & Torne River (Jukkasjärvi)',
        lat: 67.8511,
        lon: 20.5956,
        kind: 'natural',
        state: 'Norrbotten (Lapland)',
        tagline: 'Ephemeral architectural sculpture hotel freshly hand-carved each December from crystal-clear river ice',
        detail: 'Two hundred kilometers north of the Arctic Circle, international ice artists sculpt glowing vaulted suites that melt gently back into the rushing Torne River every spring.'
      }
    ]
  },

  CH: {
    endonym: 'Schweiz / Suisse / Svizzera / Svizra',
    romanizedEndonym: 'Schweiz / Suisse',
    languageFamily: 'Indo-European',
    officialLanguage: 'German, French, Italian & Romansh',
    indigenousLanguage: 'Swiss German (Alemannic), French, Italian & ancient Alpine Romansh (Rhaeto-Romance spoken in Graubünden valleys)',
    greeting: {
      native: 'Grüezi! Bonjour! Ciao! Allegra!',
      phraseNative: 'Grüezi wohl! Entdecken wir die Kultur und Musik der Schweiz.',
      romanized: 'Grüezi wohl! Entdecken wir die Kultur und Musik der Schweiz.',
      english: "Warm greetings! Let's discover the culture and music of Switzerland.",
      langTag: 'de-CH',
      languageName: 'Swiss German (with French, Italian & Romansh)'
    },
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    musicTrackId: 'alphorn_alpine',
    instruments: [
      {
        id: 'swiss_alphorn_ch',
        name: 'Swiss Alphorn',
        family: 'Carved Alpine Spruce Natural Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'Switzerland’s iconic 3.6-meter carved mountain spruce horn sending golden reverberations miles across high glacier valleys.',
        scholarNote: 'Hand-hollowed from naturally curved spruce trees and bound tightly in rattan or birch strips without a single valve, the Swiss alphorn sounds the luminous natural harmonic series—including its unmistakable sharp-eleventh “alphorn-fa” celebrated in traditional Kuhreihen cow calls.'
      },
      {
        id: 'schwyzerorgeli_ch',
        name: 'Schwyzerörgeli',
        family: 'Swiss Diatonic Button Accordion (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'A compact, crisp-voiced Swiss button accordion leading cheerful Ländler dance bands in alpine huts and lakeside squares.',
        scholarNote: 'Developed in central Canton Schwyz during the 1880s with distinctive flat-tuned wooden reed blocks, the Schwyzerörgeli weaves lively triplets alongside clarinet and double bass in classic Ländlermusik.'
      },
      {
        id: 'appenzeller_hackbrett_ch',
        name: 'Appenzeller Hackbrett',
        family: 'Alpine Hammered Dulcimer (Chordophone)',
        voiceType: 'kantele',
        shortDesc: 'A sparkling trapezoidal hammered dulcimer played with delicate curved wooden beaters in eastern Swiss Streichmusik.',
        scholarNote: 'Partnered with two violins, cello, and contrabass in Appenzell and Toggenburg, the bright 125-string Hackbrett also frames haunting wordless Alpine Naturjodel (natural yodeling) harmonies.'
      }
    ],
    wonder: {
      animal: 'Alpine Ibex, St. Bernard Mountain Dog & Golden Marmot',
      dish: 'Bubbling Gruyère Cheese Fondue, Golden Crispy Rösti & Silky Swiss Conched Chocolate',
      landmark: 'Pyramidal Matterhorn, Jungfrau-Aletsch Glacier & Lake Geneva’s Château de Chillon',
      unesco: 'Swiss Alps Jungfrau-Aletsch, Old City of Bern, Lavaux Vineyard Terraces, Rhaetian Railway & Abbey of St. Gall',
      festival: 'Basler Fasnacht Lantern Carnival, Fête des Vignerons & Autumn Désalpe Cattle Descents',
      contribution: 'International Red Cross (Henry Dunant), CERN Large Hadron Collider & birth of the World Wide Web, precision horology, and four-language federal consensus',
      explorerFact: 'Switzerland has FOUR national languages—German, French, Italian, and ancient Romansh—and its spiral mountain cogwheel railway tunnels straight through solid Eiger bedrock up to Jungfraujoch, Europe’s highest train station at 3,454 meters!',
      navigatorSummary: 'Crowning the roof of Western Europe across razor-sharp 4,000-meter peaks, turquoise glacial lakes, terraced lakeside vineyards, and medieval arcaded towns, Switzerland harmonizes direct democracy, Alpine engineering, and resonant mountain folklore.',
      scholarNote: 'Switzerland’s living alpine music marries valveless spruce alphorn echoes, Appenzeller Streichmusik string-and-Hackbrett dances, Schwyzerörgeli Ländler bands, and shimmering wordless polyphonic Naturjodel (“Zaure” and “Jüüzli”) ringing off limestone cliffs.',
      flagStory: 'One of only TWO square sovereign national flags on Earth (alongside Vatican City), its bold white equilateral Greek cross on bright crimson descends from the 14th-century cantonal field sign of Schwyz and inspired the inverted emblem of the International Red Cross.'
    },
    landmarks: [
      {
        name: 'The Matterhorn & Car-Free Zermatt',
        lat: 45.9766,
        lon: 7.6586,
        kind: 'natural',
        state: 'Valais',
        tagline: 'Iconic 4,478-meter four-faced granite pyramid reflected in alpine Riffelsee mirrors',
        detail: 'Towering solitary above weathered larchwood Valais barns and electric-shuttle Zermatt, the chiseled silhouette of the Matterhorn defines the visual majesty of the High Alps.'
      },
      {
        name: 'Jungfrau-Aletsch Glacier & Lauterbrunnen Valley',
        lat: 46.5472,
        lon: 7.9822,
        kind: 'natural',
        state: 'Bern & Valais',
        tagline: 'Alps’ longest 23-kilometer river of ice alongside a U-shaped glacial valley of 72 plunging waterfalls',
        detail: 'Beneath the legendary northern triad of Eiger, Mönch, and Jungfrau, rack railways climb straight past Staubbach Falls into shimmering high-alpine ice palaces.'
      },
      {
        name: 'Château de Chillon & Lavaux Terraces (Lake Geneva)',
        lat: 46.4142,
        lon: 6.9275,
        kind: 'heritage',
        state: 'Vaud',
        tagline: 'Turreted 12th-century island water fortress mirrored against snowy Dents du Midi peaks',
        detail: 'Immortalized by Lord Byron on a rocky islet off Montreux, Chillon sits minutes from the sunlit 11th-century stone-walled Lavaux vineyards cascading down to Lake Geneva.'
      },
      {
        name: 'Old City of Bern & Aare River Loop',
        lat: 46.948,
        lon: 7.4474,
        kind: 'city',
        state: 'Bern',
        tagline: 'Six kilometers of sheltered sandstone medieval arcades, painted fountains, and the 1530 Zytglogge clock tower',
        detail: 'Cradled tightly inside a turquoise horseshoe bend of the glacial Aare River, Bern’s unified sandstone old town preserves Albert Einstein’s apartment where he formulated relativity in 1905.'
      },
      {
        name: 'Chapel Bridge (Kapellbrücke) & Lake Lucerne',
        lat: 47.0516,
        lon: 8.3075,
        kind: 'heritage',
        state: 'Lucerne',
        tagline: 'Europe’s oldest covered wooden diagonal footbridge (1333) framed by Mount Pilatus and Mount Rigi',
        detail: 'Spanning the crystal-clear Reuss River beside an octagonal medieval stone Water Tower, Lucerne’s timber trusses shelter 17th-century painted triangular roof panels.'
      }
    ]
  },

  UA: {
    endonym: 'Україна',
    romanizedEndonym: 'Ukrayina',
    languageFamily: 'Indo-European',
    officialLanguage: 'Ukrainian',
    indigenousLanguage: 'Ukrainian (East Slavic branch; plus indigenous Crimean Tatar [Turkic], Rusyn, Gagauz & Carpathian Hutsul dialect heritage)',
    greeting: {
      native: 'Привіт! Вітаємо в Україні!',
      phraseNative: 'Привіт! Відкриймо разом культуру та музику України.',
      romanized: 'Pryvit! Vidkryimo razom kulturu ta muzyku Ukrayiny.',
      english: "Hello! Let's discover the culture and music of Ukraine together.",
      langTag: 'uk-UA',
      languageName: 'Ukrainian'
    },
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    musicTrackId: 'balalaika_slavic',
    instruments: [
      {
        id: 'bandura_ua',
        name: 'Ukrainian Bandura',
        family: 'Plucked Harp-Lute Hybrid (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Ukraine’s luminous 55-to-65-string national instrument combining lute warmth with cascading harp-like trebles.',
        scholarNote: 'Played for centuries by revered kobzar bards singing historical dumas across steppe and village squares, the asymmetrical willow-bodied bandura pairs deep resonant bass strings with crystal treble courses in an unmistakable Ukrainian shimmer.'
      },
      {
        id: 'sopilka_ua',
        name: 'Carpathian Sopilka',
        family: 'Chromatic Wooden Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'A bright, agile Carpathian wooden flute spinning fiery kolomyika mountain dances and joyful spring vesnianky melodies.',
        scholarNote: 'Carved from viburnum (kalyna), maple, or plumwood from Hutsul mountain hamlets to Poltava, the ten-hole chromatic sopilka weaves sparkling ornaments alongside tsymbaly dulcimers and folk fiddles.'
      },
      {
        id: 'trembita_ua',
        name: 'Hutsul Trembita',
        family: 'Three-Meter Spruce Alpine Horn (Aerophone)',
        voiceType: 'alphorn',
        shortDesc: 'One of the world’s longest wooden alpine horns—crafted from lightning-struck spruce to carry signals across Carpathian peaks.',
        scholarNote: 'Wrapped in birch bark and reaching up to four meters long across Ivano-Frankivsk and Zakarpattia highlands, the Hutsul trembita proclaims seasonal mountain migrations, weddings, and sunrise calls audible ten kilometers away.'
      }
    ],
    wonder: {
      animal: 'White Stork (Leleka), Steppe Eagle & Carpathian Lynx',
      dish: 'UNESCO-Inscribed Ukrainian Borscht with Garlic Pampushky & Hand-Pinched Varenyky Dumplings',
      landmark: 'Golden Domes of Saint Sophia Cathedral in Kyiv, Historic Lviv & Carpathian Peaks',
      unesco: 'Saint-Sophia Cathedral & Kyiv-Pechersk Lavra, Historic Lviv, Wooden Tserkvas of the Carpathians, Odesa Centre & Ukrainian Borscht',
      festival: 'Ivana Kupala Midsummer Song Night, Vyshyvanka Embroidery Day & Malanka Winter Carnival',
      contribution: 'Beloved “Carol of the Bells” (Mykola Leontovych’s Shchedryk), intricate wax-resist pysanka Easter eggs, 65-string bandura, Petrykivka folk painting, and pioneering aviation',
      explorerFact: 'The world-famous winter melody “Carol of the Bells” actually started as “Shchedryk,” a traditional Ukrainian New Year’s swallow song arranged by Mykola Leontovych—and Ukraine’s fertile black chernozem soil grows glowing golden seas of sunflowers!',
      navigatorSummary: 'Stretching from forested Hutsul Carpathian villages and coffee-scented historic Lviv across Kyiv’s gilded 11th-century domes and fertile Dnipro steppes to the Black Sea, Ukraine shines with vyshyvanka artistry and soaring choral courage.',
      scholarNote: 'Ukrainian folk music encompasses kobzar bandura epic dumas, mesmerizing open-throated village polyphony ("white voice" / bilyi holos), energetic 2/4 Hutsul kolomyika fiddle-and-sopilka dances, and deeply poetic winter kolyadky and shchedrivky carols.',
      flagStory: 'Two crisp horizontal bands—radiant azure sky above endless golden fields of sunlit wheat and sunflowers—paint one of the world’s purest, most poetic national landscape banners.'
    },
    landmarks: [
      {
        name: 'Saint Sophia Cathedral & Golden Gate (Kyiv)',
        lat: 50.4528,
        lon: 30.5144,
        kind: 'heritage',
        state: 'Kyiv',
        tagline: '11th-century Kyivan Rus’ architectural masterpiece gleaming with original gold-glass Oranta mosaics',
        detail: 'Built in 1037 under Prince Yaroslav the Wise above the leafy hills of the Dnipro River, Saint Sophia’s emerald-and-gold cupolas safeguard a thousand years of frescoes and ancient Slavic graffiti.'
      },
      {
        name: 'Historic Centre & Rynok Square of Lviv',
        lat: 49.8419,
        lon: 24.0315,
        kind: 'city',
        state: 'Lviv Oblast',
        tagline: 'Cobblestone Renaissance and Secessionist jewel famed for artisan coffeehouses, bookshops, and opera',
        detail: 'Blending Italianate arcaded courtyards, Armenian cathedral mosaics, and gilded Habsburg balconies, western Ukraine’s cultural heart pulses with street chamber musicians and literary cafés.'
      },
      {
        name: 'Mount Hoverla & Carpathian Wooden Tserkvas',
        lat: 48.1603,
        lon: 24.5,
        kind: 'natural',
        state: 'Ivano-Frankivsk & Zakarpattia',
        tagline: '2,061-meter emerald highland summit surrounded by Hutsul spruce villages and UNESCO log churches',
        detail: 'Across the misty Chornohora ridge, shepherds still sound long birch-wrapped trembita horns near nail-free horizontally notched wooden tserkvas adorned with geometric wool embroidery.'
      },
      {
        name: 'Kamianets-Podilskyi Canyon Fortress',
        lat: 48.6736,
        lon: 26.5625,
        kind: 'heritage',
        state: 'Khmelnytskyi Oblast',
        tagline: 'Dramatic eleven-tower medieval stone castle encircled by a deep horseshoe loop of the Smotrych River Canyon',
        detail: 'Anchored atop a natural sheer limestone island connected to the historic old town by a soaring medieval stone bridge, this Podolian fortress looks lifted straight out of epic folklore.'
      },
      {
        name: 'Odesa Opera Theatre & Potemkin Stairs',
        lat: 46.4857,
        lon: 30.7412,
        kind: 'city',
        state: 'Odesa Oblast',
        tagline: '1887 Neo-Baroque acoustic gem overlooking the sweeping 192-step Black Sea promenade',
        detail: 'Designed by Viennese masters Fellner and Helmer in warm shell-limestone, Odesa’s glittering port city celebrates witty maritime humor, jazz heritage, and classical conservatory brilliance.'
      }
    ]
  },

  GB: {
    endonym: 'United Kingdom',
    romanizedEndonym: 'United Kingdom',
    languageFamily: 'Indo-European',
    officialLanguage: 'English',
    indigenousLanguage: 'English (West Germanic; alongside living Celtic languages Welsh / Cymraeg, Scottish Gaelic / Gàidhlig, Irish, Cornish & Scots)',
    greeting: {
      native: 'Hello there! Lovely to meet you!',
      phraseNative: "Hello there! Lovely to meet you! Let's explore the culture and music of the United Kingdom.",
      romanized: "Hello there! Lovely to meet you! Let's explore the culture and music of the United Kingdom.",
      english: "Hello there! Lovely to meet you! Let's explore the culture and music of the United Kingdom.",
      langTag: 'en-GB',
      languageName: 'British English'
    },
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    musicTrackId: 'bagpipes_celtic',
    instruments: [
      {
        id: 'highland_bagpipes_gb',
        name: 'Great Highland Bagpipes',
        family: 'Three-Drone Scottish Bagpipe (Aerophone)',
        voiceType: 'bagpipes',
        shortDesc: 'Scotland’s stirring double-reed bagpipes pairing a rich bass drone and twin tenor drones with soaring Dorian melodies.',
        scholarNote: 'From austere classical piobaireachd (“big music”) variations composed for Highland clan gatherings to stirring marches, strathspeys, and reels, the Great Highland Bagpipe’s resonant mixolydian scale rings clearly across misty glens.'
      },
      {
        id: 'celtic_welsh_harp_gb',
        name: 'Scottish Clàrsach & Welsh Triple Harp (Telyn)',
        family: 'Plucked Celtic Frame Harp (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Crystalline traditional harps celebrated across Scotland’s Gaelic Isles and Wales’s iconic three-row telyn.',
        scholarNote: 'While the wire- or gut-strung Scottish clàrsach frames Hebridean airs, Wales’s remarkable three-rank telyn deires places chromatic strings in a center row plucked between outer diatonic ranks during annual Eisteddfod bardic festivals.'
      },
      {
        id: 'northumbrian_pipes_flute_gb',
        name: 'Northumbrian Smallpipes & British Folk Flute',
        family: 'Bellows Chamber Pipes & Wooden Flute (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Sweet-voiced northern English bellows pipes and wooden session flutes animating Morris dances, sea shanties, and Shetland reels.',
        scholarNote: 'Distinctively closed at the bottom end of its chanter so notes can pause cleanly in crisp staccato phrasing, the Northumbrian smallpipe complements English balladry, Cornish brass, and Shetland fiddle music.'
      }
    ],
    wonder: {
      animal: 'European Robin, Shaggy Highland Cow, Red Squirrel & Atlantic Puffin',
      dish: 'Sunday Roast with Yorkshire Pudding, Cornish Pasty & Warm Scones with Clotted Cream Tea',
      landmark: 'Stonehenge, Tower Bridge, Edinburgh Castle & Giant’s Causeway',
      unesco: 'Stonehenge & Avebury, Tower of London, Giant’s Causeway, Edinburgh Old & New Towns, Bath & Gwynedd Castles',
      festival: 'Edinburgh Fringe & Military Tattoo, Welsh National Eisteddfod & BBC Proms',
      contribution: 'Newtonian physics & Darwinian evolution, the World Wide Web (Tim Berners-Lee), Shakespearean drama, steam railways, and global modern music',
      explorerFact: 'The colossal prehistoric stones of Stonehenge align precisely with the rising midsummer sun—and archaeologists discovered its four-ton inner bluestones were hauled over 220 kilometers all the way from the Preseli Hills of Wales!',
      navigatorSummary: 'Uniting England, Scotland, Wales, and Northern Ireland across windswept sea cliffs, purple heather Highlands, basalt volcanic causeways, and storied stone towns, the United Kingdom helped shape global literature, science, and music.',
      scholarNote: 'Britain’s extraordinarily layered folk tapestry blends Scottish piobaireachd piping and Gaelic waulking songs, Welsh four-part male choirs and triple-harp cerdd dant, Northern Irish flutes and fiddles, and English Dorian balladry that sparked modern folk, rock, and orchestral traditions.',
      flagStory: 'The Union Jack (Union Flag) artfully layers three historic patron-saint crosses on royal navy blue: the red cross of St. George (England), the white diagonal saltire of St. Andrew (Scotland), and the red diagonal saltire of St. Patrick (Ireland).'
    },
    landmarks: [
      {
        name: 'Stonehenge Megalithic Circle',
        lat: 51.1789,
        lon: -1.8262,
        kind: 'heritage',
        state: 'Wiltshire (England)',
        tagline: '4,500-year-old Neolithic lintel-stone solar observatory crowning breezy Salisbury Plain',
        detail: 'Engineered with mortise-and-tenon stone woodworking joints from 25-ton sarsen monoliths and Welsh bluestones, Stonehenge still gathers thousands every June 21 dawn.'
      },
      {
        name: 'Tower of London & Tower Bridge',
        lat: 51.5081,
        lon: -0.0759,
        kind: 'city',
        state: 'Greater London (England)',
        tagline: '1078 Norman White Tower beside Victorian twin bascule spires arching over the tidal River Thames',
        detail: 'Anchoring a two-millennium global capital of free museums, Shakespeare’s Globe Theatre, and West End stages, the Thames curves past medieval fortress walls and shimmering skyline towers.'
      },
      {
        name: 'Edinburgh Castle & Royal Mile',
        lat: 55.9486,
        lon: -3.1999,
        kind: 'heritage',
        state: 'Scotland',
        tagline: 'Extinct volcanic basalt crag fortress watching over cobbled medieval closes and Georgian crescents',
        detail: 'Each August, Scotland’s dramatic stone capital transforms into Earth’s largest performing arts celebration with the Fringe Festival, Book Festival, and Highland pipe tattoos.'
      },
      {
        name: 'Isle of Skye & Scottish Highlands',
        lat: 57.5359,
        lon: -6.2263,
        kind: 'natural',
        state: 'Highland (Scotland)',
        tagline: 'Misty Cuillin ridges, Old Man of Storr basalt spires, and Gaelic lochside villages',
        detail: 'Shaped by ancient lava flows and glaciers along the Hebridean Sea, Skye rings with Hebridean fiddle sessions, wild red deer, and sweeping emerald Quiraing cliffs.'
      },
      {
        name: 'Giant’s Causeway Basalt Columns',
        lat: 55.2408,
        lon: -6.5116,
        kind: 'natural',
        state: 'County Antrim (Northern Ireland)',
        tagline: '40,000 interlocking hexagonal volcanic stone stepping-pillars plunging into wild North Atlantic surf',
        detail: 'Cooled from Paleogene lava fissures 60 million years ago—and attributed in Gaelic legend to giant Finn McCool—these geometric basalt cliffs form Northern Ireland’s natural icon.'
      },
      {
        name: 'Eryri (Snowdonia) & Conwy Castle',
        lat: 53.2801,
        lon: -3.8255,
        kind: 'natural',
        state: 'North Wales (Cymru)',
        tagline: 'Slate-carved Welsh mountain valleys crowned by 1,085-meter Yr Wyddfa and an eight-tower medieval fortress',
        detail: 'Heartland of the living Welsh language, dramatic glacier lakes, historic narrow-gauge steam railways, and roaring choral harmony descend to Conwy’s intact 1283 coastal battlements.'
      }
    ]
  },

  VA: {
    endonym: 'Status Civitatis Vaticanae / Città del Vaticano',
    romanizedEndonym: 'Città del Vaticano',
    languageFamily: 'Indo-European',
    officialLanguage: 'Italian & Latin',
    indigenousLanguage: 'Italian (daily spoken Romance tongue) & Ecclesiastical Latin (official language of the Holy See)',
    greeting: {
      native: 'Salve! Benvenuti in Città del Vaticano!',
      phraseNative: 'Salve! Scopriamo l’arte, la storia e la musica sacra del Vaticano.',
      romanized: 'Salve! Scopriamo l’arte, la storia e la musica sacra del Vaticano.',
      english: "Greetings! Let's discover the art, history, and sacred music of Vatican City.",
      langTag: 'it-IT',
      languageName: 'Italian & Latin'
    },
    musicRegion: 'mediterranean_iberian',
    scaleId: 'celtic_dorian',
    musicTrackId: 'italian_folk',
    instruments: [
      {
        id: 'vatican_pipe_organ_va',
        name: 'St. Peter’s Basilica Pipe Organ',
        family: 'Grand Liturgical Pipe Organ (Aerophone)',
        voiceType: 'accordion',
        shortDesc: 'Resonant multi-rank basilica pipe organs filling Michelangelo’s soaring marble dome with radiant harmonic chords.',
        scholarNote: 'Built by famed Italian organ masters of the Tamburini and Mascioni workshops, St. Peter’s Basilica’s grand pipe organs accompany choral liturgies and reverberate across the world’s largest church interior.'
      },
      {
        id: 'renaissance_archlute_harp_va',
        name: 'Renaissance Archlute & Triple Harp',
        family: 'Plucked Baroque Chamber Strings (Chordophone)',
        voiceType: 'harp',
        shortDesc: 'Graceful historical plucked strings echoing Roman Renaissance court music inside frescoed papal loggias.',
        scholarNote: 'Patronized across 16th- and 17th-century Rome alongside composers Palestrina, Frescobaldi, and Corelli, Italian triple harps and long-necked archlutes gave Baroque chamber music its crystalline luminous accompaniment.'
      },
      {
        id: 'papal_consort_flute_va',
        name: 'Renaissance Consort Recorder & Brass',
        family: 'Historical Chamber Wind Consort (Aerophone)',
        voiceType: 'flute',
        shortDesc: 'Warm wooden Renaissance wind consorts mirroring the pure balanced intervals of Sistine Chapel polyphony.',
        scholarNote: 'Modeled directly on the human vocal register perfected by the Cappella Musicale Pontificia Sistina—the oldest continuously active choir in the world—woodwind consorts echo centuries of sacred Renaissance counterpoint.'
      }
    ],
    wonder: {
      animal: 'Mediterranean Peregrine Falcon & Rose-Ringed Garden Parakeets',
      dish: 'Roman Artisanal Cacio e Pepe, Crisp Espresso & Sweet Cream-Filled Maritozzi',
      landmark: 'St. Peter’s Basilica, Sistine Chapel & Vatican Museums',
      unesco: 'Vatican City (The Only Entire Sovereign Country Listed as a UNESCO World Heritage Site)',
      festival: 'Easter Urbi et Orbi Choir Celebration & Christmas Midnight Liturgical Polyphony',
      contribution: 'Modern Gregorian Calendar (1582), Michelangelo & Raphael Renaissance frescoes, Vatican Apostolic Library, Vatican Observatory astronomy, and sacred choral polyphony',
      explorerFact: 'At just 0.44 square kilometers (109 acres), Vatican City is the smallest independent country on Earth—you can walk comfortably around its entire international border in under 45 minutes, yet it holds one of humanity’s greatest art collections!',
      navigatorSummary: 'Enclaved on Vatican Hill west of Rome’s Tiber River, the world’s smallest sovereign state safeguards Michelangelo’s painted ceiling, Bernini’s embracing limestone colonnade, historic astronomical observatories, and serene Renaissance botanical gardens.',
      scholarNote: 'The Sistine Chapel Choir (Cappella Sistina)—singing continuously since the Middle Ages—crystallized Renaissance a cappella vocal polyphony under Giovanni Pierluigi da Palestrina and Gregorio Allegri’s legendary “Miserere,” shaping Western harmony for five centuries.',
      flagStory: 'One of only two square sovereign national flags in the world (with Switzerland), equal vertical halves of gold and white display the crossed gold and silver Keys of Saint Peter bound by a red cord beneath the triple papal tiara.'
    },
    landmarks: [
      {
        name: 'St. Peter’s Basilica & Bernini Colonnade',
        lat: 41.9022,
        lon: 12.4539,
        kind: 'heritage',
        state: 'Vatican Hill',
        tagline: 'Michelangelo’s 136-meter soaring Renaissance dome embracing St. Peter’s Square in 284 travertine columns',
        detail: 'Housing Michelangelo’s marble Pietà and Bernini’s monumental bronze Baldacchino, St. Peter’s Basilica crowns the grand elliptical piazza framing a 4,000-year-old Egyptian granite obelisk.'
      },
      {
        name: 'The Sistine Chapel',
        lat: 41.9029,
        lon: 12.4545,
        kind: 'heritage',
        state: 'Apostolic Palace',
        tagline: 'Michelangelo’s breathtaking frescoed Genesis ceiling and The Last Judgment above Botticelli wall murals',
        detail: 'Painted between 1508 and 1512 on damp plaster high atop wooden scaffolding, the Sistine Chapel unites Renaissance visual mastery with the historic acoustics of Palestrina’s sacred choir.'
      },
      {
        name: 'Vatican Museums & Gallery of Maps',
        lat: 41.9065,
        lon: 12.4536,
        kind: 'heritage',
        state: 'Viale Vaticano',
        tagline: 'Seven kilometers of classical marble sculptures, Raphael Rooms, and 40 gilded 1580 topographical maps of Italy',
        detail: 'Descending down Giuseppe Momo’s sculptural double-helix bronze spiral staircase, the museums preserve the dramatic Hellenistic Laocoön sculpture alongside illuminated ancient astronomical manuscripts.'
      },
      {
        name: 'Vatican Gardens & Casina Pio IV',
        lat: 41.9036,
        lon: 12.4502,
        kind: 'natural',
        state: 'Vatican Hill',
        tagline: 'Lush terraced Renaissance pinewoods, baroque fountains, and botanical groves covering half the entire state',
        detail: 'Tucked quietly behind medieval Leonine fortification walls since 1279, these umbrella-pine and cypress terraces shelter the mosaic-clad Casina Pio IV, home to the Pontifical Academy of Sciences.'
      }
    ]
  }
};

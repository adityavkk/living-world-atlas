// Hand-curated Living Country World entries for 22 European nations.
// Every title is <= 22 chars, complete natural noun phrase; every art key is verified in ART_KEYS.

export const CURATED_EUROPE_22 = {
  AL: {
    tagline: 'Ionian Coves & Alps',
    landmarks: [
      { title: 'Berat Stone Houses', art: 'colonial_plaza' },
      { title: 'Butrint Ruins', art: 'ancient_ruins' },
      { title: 'Gjirokastër Citadel', art: 'castle_keep' },
      { title: 'Theth & Valbona Alps', art: 'mountain_valley' }
    ],
    wildlife: { title: 'Golden Eagle', art: 'raptor_hawk', lat: 42.04, lon: 20.38 },
    cuisine: { title: 'Tavë Kosi Lamb Bake', art: 'feast_bowl', lat: 41.11, lon: 20.08 },
    music: { title: 'Albanian Çifteli', art: 'folk_lute', lat: 41.77, lon: 19.88 },
    festival: { title: 'Gjirokastër Folklore', art: 'folk_dance_ribbon', lat: 40.08, lon: 20.14 },
    heritage: { title: 'Iso-Polyphony Choirs', art: 'folk_music_notes', lat: 40.47, lon: 19.49 },
    flora: { title: 'Ionian Olive Groves', art: 'olive_tree', lat: 40.10, lon: 19.75 },
    transport: null
  },

  AD: {
    tagline: 'Pyrenean Glacial Peaks',
    landmarks: [
      { title: 'Madriu Glacial Valley', art: 'mountain_valley' },
      { title: 'Casa de la Vall', art: 'castle_keep' },
      { title: 'Sant Joan de Caselles', art: 'stone_chapel' },
      { title: 'Tristaina Cirque Lakes', art: 'lake_basin' }
    ],
    wildlife: { title: 'Pyrenean Chamois', art: 'mountain_ibex', lat: 42.60, lon: 1.56 },
    cuisine: { title: 'Escudella Stew', art: 'feast_bowl', lat: 42.47, lon: 1.50 },
    music: { title: 'Acordió Diatònic', art: 'accordion_bandoneon', lat: 42.55, lon: 1.53 },
    festival: { title: 'Falles del Pirineu', art: 'bonfire_solstice', lat: 42.51, lon: 1.54 },
    heritage: { title: 'Romanesque Stonework', art: 'architect_draft', lat: 42.54, lon: 1.47 },
    flora: { title: 'Pyrenean Pine Woods', art: 'forest_reserve', lat: 42.58, lon: 1.67 },
    transport: null
  },

  BY: {
    tagline: 'Primeval Forest Valleys',
    landmarks: [
      { title: 'Mir Castle Complex', art: 'castle_keep' },
      { title: 'Nesvizh Ducal Palace', art: 'neuschwanstein' },
      { title: 'Belovezhskaya Pushcha', art: 'forest_reserve' }
    ],
    wildlife: { title: 'European Zubr Bison', art: 'bison', lat: 52.68, lon: 23.92 },
    cuisine: { title: 'Crispy Draniki', art: 'flatbread_hearth', lat: 52.44, lon: 30.98 },
    music: { title: 'Belarusian Tsymbaly', art: 'zither_dulcimer', lat: 55.49, lon: 28.78 },
    festival: { title: 'Kupalle Solstice Night', art: 'bonfire_solstice', lat: 54.15, lon: 30.35 },
    heritage: { title: 'Vitebsk Modernist Art', art: 'artist_painter', lat: 55.19, lon: 30.21 },
    flora: { title: 'Old-Growth Oak Woods', art: 'forest_reserve', lat: 52.08, lon: 28.15 },
    transport: { title: 'Minsk Heritage Tram', art: 'yellow_tram', mode: 'rail', lat: 53.90, lon: 27.56 }
  },

  BA: {
    tagline: 'Emerald Rivers & Bridges',
    landmarks: [
      { title: 'Stari Most of Mostar', art: 'stone_arch_bridge' },
      { title: 'Sarajevo Baščaršija', art: 'colonial_plaza' },
      { title: 'Kravica Waterfalls', art: 'waterfall_pool' }
    ],
    wildlife: { title: 'Bosnian Mountain Horse', art: 'horse_steed', lat: 43.86, lon: 17.02 },
    cuisine: { title: 'Ćevapi & Somun Bread', art: 'flatbread_hearth', lat: 44.77, lon: 17.19 },
    music: { title: 'Bosnian Šargija Lute', art: 'folk_lute', lat: 44.54, lon: 18.67 },
    festival: { title: 'Sarajevo Film Festival', art: 'film_reel', lat: 43.86, lon: 18.41 },
    heritage: { title: 'Sevdalinka Folk Song', art: 'folk_music_notes', lat: 43.67, lon: 18.98 },
    flora: { title: 'Dinaric Beech Valleys', art: 'forest_reserve', lat: 43.95, lon: 17.65 },
    transport: { title: 'Sarajevo Historic Tram', art: 'yellow_tram', mode: 'rail', lat: 43.856, lon: 18.404 }
  },

  BG: {
    tagline: 'Balkan Roses & Peaks',
    landmarks: [
      { title: 'Rila Monastery', art: 'dome_cathedral' },
      { title: 'Old Town of Nessebar', art: 'stone_chapel' },
      { title: 'Plovdiv Roman Theatre', art: 'colosseum' }
    ],
    wildlife: { title: 'Balkan Chamois', art: 'mountain_ibex', lat: 41.76, lon: 23.43 },
    cuisine: { title: 'Flaky Cheese Banitsa', art: 'flatbread_hearth', lat: 43.41, lon: 24.62 },
    music: { title: 'Rhodope Kaba Gaida', art: 'bagpipes', lat: 41.58, lon: 24.71 },
    festival: { title: 'Kazanlak Rose Festival', art: 'folk_dance_ribbon', lat: 42.62, lon: 25.39 },
    heritage: { title: 'Cyrillic Script Cradle', art: 'poet_writer', lat: 43.16, lon: 26.82 },
    flora: { title: 'Kazanlak Rose Valley', art: 'lavender_rows', lat: 42.63, lon: 25.31 },
    transport: { title: 'Sofia Heritage Tram', art: 'yellow_tram', mode: 'rail', lat: 42.70, lon: 23.32 }
  },

  CY: {
    tagline: 'Sunlit Coasts & Troodos',
    landmarks: [
      { title: 'Kato Paphos Mosaics', art: 'ancient_ruins' },
      { title: 'Troodos Painted Church', art: 'stone_chapel' },
      { title: 'Choirokoitia Village', art: 'stone_fortress_ruins' }
    ],
    wildlife: { title: 'Cyprus Mouflon', art: 'mountain_ibex', lat: 35.00, lon: 32.66 },
    cuisine: { title: 'Grilled Halloumi', art: 'feast_bowl', lat: 35.17, lon: 33.36 },
    music: { title: 'Cypriot Laouto Lute', art: 'oud_lute', lat: 35.04, lon: 33.96 },
    festival: { title: 'Kataklysmos Flood Fest', art: 'ceremony_dance', lat: 34.92, lon: 33.62 },
    heritage: { title: 'Lefkara Needle Lace', art: 'artisan_loom', lat: 34.87, lon: 33.30 },
    flora: { title: 'Troodos Olive Hills', art: 'olive_tree', lat: 34.92, lon: 32.88 },
    transport: { title: 'Paphos Fishing Boats', art: 'fishing_boat', mode: 'sea', lat: 34.75, lon: 32.40 }
  },

  EE: {
    tagline: 'Boreal Bogs & Islands',
    landmarks: [
      { title: 'Tallinn Medieval Town', art: 'watchtower_keep' },
      { title: 'Lahemaa Viru Bog', art: 'forest_reserve' },
      { title: 'Kuressaare Castle', art: 'castle_keep' }
    ],
    wildlife: { title: 'Barn Swallow', art: 'songbird', lat: 58.75, lon: 23.85 },
    cuisine: { title: 'Dark Rye Leib Bread', art: 'flatbread_hearth', lat: 58.38, lon: 26.72 },
    music: { title: 'Estonian Kannel', art: 'zither_dulcimer', lat: 58.36, lon: 25.59 },
    festival: { title: 'Laulupidu Song Fest', art: 'folk_music_notes', lat: 59.44, lon: 24.81 },
    heritage: { title: 'Singing Revolution', art: 'musician_figure', lat: 59.436, lon: 24.754 },
    flora: { title: 'Baltic Pine & Peat Bog', art: 'lake_basin', lat: 59.12, lon: 27.25 },
    transport: { title: 'Saaremaa Baltic Boats', art: 'fishing_boat', mode: 'sea', lat: 58.15, lon: 22.40 }
  },

  XK: {
    tagline: 'Accursed Peaks & Gorges',
    landmarks: [
      { title: 'Prizren Stone Bridge', art: 'stone_arch_bridge' },
      { title: 'Visoki Dečani Church', art: 'dome_cathedral' },
      { title: 'Rugova Limestone Gorge', art: 'mountain_valley' },
      { title: 'Patriarchate of Peja', art: 'stone_chapel' }
    ],
    wildlife: { title: 'Balkan Lynx', art: 'iberian_lynx', lat: 42.80, lon: 20.48 },
    cuisine: { title: 'Hearth-Baked Flija', art: 'flatbread_hearth', lat: 42.66, lon: 21.17 },
    music: { title: 'Kosovar Çifteli Lute', art: 'folk_lute', lat: 42.85, lon: 20.87 },
    festival: { title: 'Prizren DokuFest', art: 'film_reel', lat: 42.21, lon: 20.74 },
    heritage: { title: 'Prizren Silver Craft', art: 'heritage_craft', lat: 42.214, lon: 20.738 },
    flora: { title: 'Šar Alpine Meadows', art: 'forest_reserve', lat: 42.16, lon: 20.94 },
    transport: null
  },

  LV: {
    tagline: 'Amber Coasts & Pines',
    landmarks: [
      { title: 'Riga Art Nouveau', art: 'colonial_plaza' },
      { title: 'Gauja & Turaida Keep', art: 'castle_keep' },
      { title: 'Rundāle Baroque Palace', art: 'neuschwanstein' }
    ],
    wildlife: { title: 'White Wagtail', art: 'songbird', lat: 56.78, lon: 26.88 },
    cuisine: { title: 'Dark Rye Rupjmaize', art: 'flatbread_hearth', lat: 56.13, lon: 27.01 },
    music: { title: 'Latvian Kokles Zither', art: 'zither_dulcimer', lat: 57.54, lon: 25.42 },
    festival: { title: 'Jāņi Solstice Wreaths', art: 'bonfire_solstice', lat: 57.16, lon: 24.85 },
    heritage: { title: 'Latvian Dainas Poetry', art: 'poet_writer', lat: 57.32, lon: 22.58 },
    flora: { title: 'Venta Rapid & Pines', art: 'waterfall_pool', lat: 56.97, lon: 21.98 },
    transport: { title: 'Baltic Amber Boats', art: 'fishing_boat', mode: 'sea', lat: 57.08, lon: 23.75 }
  },

  LI: {
    tagline: 'Rhine Peaks & Castles',
    landmarks: [
      { title: 'Vaduz Hilltop Castle', art: 'castle_keep' },
      { title: 'Gutenberg Citadel', art: 'watchtower_keep' },
      { title: 'Malbun Alpine Valley', art: 'mountain_valley' },
      { title: 'Vaduz Kunstmuseum', art: 'museum_hall' }
    ],
    wildlife: { title: 'Alpine Ibex', art: 'mountain_ibex', lat: 47.11, lon: 9.58 },
    cuisine: { title: 'Alpine Käsknöpfle', art: 'cornmeal_bowl', lat: 47.12, lon: 9.54 },
    music: { title: 'Rheintal Alpine Horn', art: 'alpine_horn', lat: 47.21, lon: 9.52 },
    festival: { title: 'Staatsfeiertag Night', art: 'lantern_parade_europe', lat: 47.14, lon: 9.52 },
    heritage: { title: 'Engraved Postage Art', art: 'heritage_craft', lat: 47.17, lon: 9.51 },
    flora: { title: 'Rätikon Alpine Flora', art: 'forest_reserve', lat: 47.08, lon: 9.56 },
    transport: null
  },

  LT: {
    tagline: 'Baroque Spires & Dunes',
    landmarks: [
      { title: 'Vilnius Baroque Town', art: 'colonial_plaza' },
      { title: 'Trakai Island Castle', art: 'castle_keep' },
      { title: 'Curonian Spit Dunes', art: 'sand_dunes_art' }
    ],
    wildlife: { title: 'White Stork', art: 'stork', lat: 55.40, lon: 25.95 },
    cuisine: { title: 'Pink Šaltibarščiai', art: 'feast_bowl', lat: 54.90, lon: 23.90 },
    music: { title: 'Lithuanian Kanklės', art: 'zither_dulcimer', lat: 55.98, lon: 22.25 },
    festival: { title: 'Dainų Šventė Festival', art: 'folk_dance_ribbon', lat: 54.69, lon: 25.28 },
    heritage: { title: 'Oak Cross-Crafting', art: 'heritage_craft', lat: 56.01, lon: 23.42 },
    flora: { title: 'Curonian Pine Forest', art: 'forest_reserve', lat: 55.40, lon: 21.25 },
    transport: { title: 'Curonian Lagoon Boats', art: 'fishing_boat', mode: 'sea', lat: 55.31, lon: 21.02 }
  },

  LU: {
    tagline: 'Ardennes Gorges & Keeps',
    landmarks: [
      { title: 'Bock Rock Casemates', art: 'stone_fortress_ruins' },
      { title: 'Vianden Hilltop Castle', art: 'castle_keep' },
      { title: 'Mullerthal Sandstone', art: 'mountain_valley' }
    ],
    wildlife: { title: 'Goldcrest Songbird', art: 'songbird', lat: 49.89, lon: 5.88 },
    cuisine: { title: 'Judd mat Gaardebounen', art: 'feast_bowl', lat: 49.51, lon: 5.99 },
    music: { title: 'Moselle Accordion', art: 'accordion_bandoneon', lat: 49.54, lon: 6.35 },
    festival: { title: 'Echternach Procession', art: 'ceremony_dance', lat: 49.81, lon: 6.40 },
    heritage: { title: 'Cliff-Fortress Craft', art: 'architect_draft', lat: 49.72, lon: 6.04 },
    flora: { title: 'Ardennes Beech Ravines', art: 'forest_reserve', lat: 50.00, lon: 6.02 },
    transport: { title: 'Luxembourg City Tram', art: 'yellow_tram', mode: 'rail', lat: 49.61, lon: 6.13 }
  },

  MT: {
    tagline: 'Honey Limestone Harbors',
    landmarks: [
      { title: 'Valletta Grand Harbour', art: 'colonial_plaza' },
      { title: 'Ħaġar Qim Temples', art: 'megalith_trilithon' },
      { title: 'Ġgantija Stone Temples', art: 'ancient_ruins' }
    ],
    wildlife: { title: 'Blue Rock Thrush', art: 'songbird', lat: 35.86, lon: 14.38 },
    cuisine: { title: 'Flaky Pastizzi', art: 'flatbread_hearth', lat: 35.88, lon: 14.40 },
    music: { title: 'Kitarra tal-Għana', art: 'flamenco_guitar', lat: 35.86, lon: 14.52 },
    festival: { title: 'GħanaFest Folk Music', art: 'folk_music_notes', lat: 35.89, lon: 14.50 },
    heritage: { title: 'Megalithic Masonry', art: 'heritage_craft', lat: 35.92, lon: 14.38 },
    flora: { title: 'Gozo Sea Cliffs', art: 'cliff_headland', lat: 36.05, lon: 14.20 },
    transport: { title: 'Luzzu Harbor Boats', art: 'fishing_boat', mode: 'sea', lat: 35.81, lon: 14.56 }
  },

  MD: {
    tagline: 'Limestone Gorges & Vines',
    landmarks: [
      { title: 'Orheiul Vechi Caves', art: 'limestone_cave' },
      { title: 'Mileștii Mici Cellars', art: 'pottery_amphora' },
      { title: 'Soroca Stone Fortress', art: 'castle_keep' },
      { title: 'Chișinău Triumph Arch', art: 'statue_monument' }
    ],
    wildlife: { title: 'Heraldic Aurochs', art: 'bison', lat: 47.61, lon: 27.40 },
    cuisine: { title: 'Golden Mămăligă', art: 'cornmeal_bowl', lat: 46.30, lon: 28.66 },
    music: { title: 'Moldovan Nai Panpipe', art: 'panpipe_quena', lat: 47.76, lon: 27.93 },
    festival: { title: 'Mărțișor Spring Fest', art: 'folk_dance_ribbon', lat: 47.02, lon: 28.86 },
    heritage: { title: 'Woven Floral Carpets', art: 'woven_rug', lat: 47.48, lon: 28.62 },
    flora: { title: 'Dniester River Hills', art: 'forest_reserve', lat: 47.55, lon: 29.02 },
    transport: null
  },

  MC: {
    tagline: 'Riviera Cliffs & Harbors',
    landmarks: [
      { title: 'Prince’s Palace Rock', art: 'castle_keep' },
      { title: 'Oceanographic Museum', art: 'museum_hall' },
      { title: 'Opéra de Monte-Carlo', art: 'colonial_plaza' }
    ],
    wildlife: { title: 'Pelagos Fin Whale', art: 'whale', lat: 43.722, lon: 7.438 },
    cuisine: { title: 'Crispy Barbajuan', art: 'flatbread_hearth', lat: 43.744, lon: 7.416 },
    music: { title: 'Riviera Musette', art: 'accordion_bandoneon', lat: 43.752, lon: 7.428 },
    festival: { title: 'Printemps des Arts', art: 'waltz_music', lat: 43.754, lon: 7.412 },
    heritage: { title: 'Deep-Sea Oceanography', art: 'explorer_compass', lat: 43.742, lon: 7.424 },
    flora: { title: 'Jardin Exotique Cliffs', art: 'cliff_headland', lat: 43.738, lon: 7.410 },
    transport: { title: 'Port Hercule Boats', art: 'fishing_boat', mode: 'sea', lat: 43.729, lon: 7.428 }
  },

  ME: {
    tagline: 'Adriatic Fjords & Canyons',
    landmarks: [
      { title: 'Bay of Kotor Old Town', art: 'colonial_plaza' },
      { title: 'Durmitor & Tara Gorge', art: 'mountain_valley' },
      { title: 'Ostrog Cliff Monastery', art: 'stone_chapel' }
    ],
    wildlife: { title: 'Dalmatian Pelican', art: 'pelican_seabird', lat: 42.22, lon: 19.22 },
    cuisine: { title: 'Creamy Kačamak', art: 'cornmeal_bowl', lat: 42.82, lon: 19.52 },
    music: { title: 'Montenegrin Gusle', art: 'violin_fiddle', lat: 42.98, lon: 19.82 },
    festival: { title: 'Bokeljska Noć Parade', art: 'lantern_parade_europe', lat: 42.42, lon: 18.76 },
    heritage: { title: 'Epic Gusle Singing', art: 'folk_music_notes', lat: 42.39, lon: 18.92 },
    flora: { title: 'Budva Olive Groves', art: 'olive_tree', lat: 42.29, lon: 18.84 },
    transport: { title: 'Kotor Bay Boats', art: 'fishing_boat', mode: 'sea', lat: 42.36, lon: 18.60 }
  },

  MK: {
    tagline: 'Ancient Lakes & Canyons',
    landmarks: [
      { title: 'Ohrid Church at Kaneo', art: 'stone_chapel' },
      { title: 'Matka Limestone Gorge', art: 'mountain_valley' },
      { title: 'Skopje Stone Bridge', art: 'stone_arch_bridge' },
      { title: 'Mavrovo Alpine Park', art: 'lake_basin' }
    ],
    wildlife: { title: 'Balkan Lynx', art: 'iberian_lynx', lat: 41.02, lon: 21.20 },
    cuisine: { title: 'Tavče Gravče Beans', art: 'feast_bowl', lat: 41.35, lon: 21.55 },
    music: { title: 'Macedonian Kaval Flute', art: 'folk_music_notes', lat: 41.74, lon: 22.19 },
    festival: { title: 'Ohrid Summer Festival', art: 'folk_dance_ribbon', lat: 41.12, lon: 20.80 },
    heritage: { title: 'Ohrid Literary School', art: 'poet_writer', lat: 41.114, lon: 20.795 },
    flora: { title: 'Šar Beech Forests', art: 'forest_reserve', lat: 42.02, lon: 20.88 },
    transport: null
  },

  SM: {
    tagline: 'Monte Titano Crest',
    landmarks: [
      { title: 'Guaita Cliff Fortress', art: 'watchtower_keep' },
      { title: 'Cesta Summit Tower', art: 'watchtower_keep' },
      { title: 'Piazza della Libertà', art: 'colonial_plaza' },
      { title: 'Monte Titano Ridge', art: 'cliff_headland' }
    ],
    wildlife: { title: 'Peregrine Falcon', art: 'raptor_hawk', lat: 43.91, lon: 12.48 },
    cuisine: { title: 'Torta Tre Monti Cake', art: 'chocolate_bar', lat: 43.97, lon: 12.48 },
    music: { title: 'Romagnolo Organetto', art: 'accordion_bandoneon', lat: 43.91, lon: 12.43 },
    festival: { title: 'Giornate Medioevali', art: 'ceremony_dance', lat: 43.936, lon: 12.447 },
    heritage: { title: 'Oldest Republic (301)', art: 'statue_monument', lat: 43.946, lon: 12.458 },
    flora: { title: 'Apennine Limestone Oak', art: 'forest_reserve', lat: 43.95, lon: 12.42 },
    transport: null
  },

  RS: {
    tagline: 'Danube Gorges & Hills',
    landmarks: [
      { title: 'Belgrade Kalemegdan', art: 'castle_keep' },
      { title: 'Uvac Canyon Meanders', art: 'canyon_gorge' },
      { title: 'Studenica Monastery', art: 'dome_cathedral' }
    ],
    wildlife: { title: 'Uvac Griffon Vulture', art: 'raptor_hawk', lat: 43.38, lon: 19.95 },
    cuisine: { title: 'Smoky Roasted Ajvar', art: 'feast_bowl', lat: 43.00, lon: 21.95 },
    music: { title: 'Serbian Frula Flute', art: 'folk_music_notes', lat: 44.02, lon: 20.91 },
    festival: { title: 'Guča Brass Festival', art: 'musician_figure', lat: 43.78, lon: 20.23 },
    heritage: { title: 'Tesla & AC Innovation', art: 'scientist_flask', lat: 45.25, lon: 19.84 },
    flora: { title: 'Iron Gates Gorge Woods', art: 'mountain_valley', lat: 44.60, lon: 22.30 },
    transport: { title: 'Belgrade Classic Tram', art: 'yellow_tram', mode: 'rail', lat: 44.81, lon: 20.46 }
  },

  SK: {
    tagline: 'High Tatras & Castles',
    landmarks: [
      { title: 'Spiš Hilltop Castle', art: 'castle_keep' },
      { title: 'High Tatras Peaks', art: 'mountain_valley' },
      { title: 'Bratislava Old Town', art: 'colonial_plaza' }
    ],
    wildlife: { title: 'Tatra Chamois', art: 'mountain_ibex', lat: 49.17, lon: 20.13 },
    cuisine: { title: 'Bryndzové Halušky', art: 'cornmeal_bowl', lat: 48.89, lon: 18.04 },
    music: { title: 'Slovak Fujara Flute', art: 'bamboo_flute_organ', lat: 48.56, lon: 19.42 },
    festival: { title: 'Východná Folk Festival', art: 'folk_dance_ribbon', lat: 49.06, lon: 19.89 },
    heritage: { title: 'Vlkolínec Timber Craft', art: 'heritage_craft', lat: 49.04, lon: 19.28 },
    flora: { title: 'Carpathian Spruce', art: 'forest_reserve', lat: 49.04, lon: 22.15 },
    transport: { title: 'Bratislava Red Tram', art: 'yellow_tram', mode: 'rail', lat: 48.15, lon: 17.11 }
  },

  SI: {
    tagline: 'Alpine Lakes & Karst',
    landmarks: [
      { title: 'Lake Bled & Castle', art: 'lake_basin' },
      { title: 'Škocjan Karst Caves', art: 'limestone_cave' },
      { title: 'Ljubljana Bridges', art: 'stone_arch_bridge' }
    ],
    wildlife: { title: 'Lipizzaner White Horse', art: 'horse_steed', lat: 45.67, lon: 13.88 },
    cuisine: { title: 'Layered Nut Potica', art: 'croissant_cafe', lat: 45.80, lon: 15.17 },
    music: { title: 'Frajtonarica Accordion', art: 'accordion_bandoneon', lat: 46.23, lon: 15.27 },
    festival: { title: 'Ptuj Kurentovanje', art: 'carnival_mask', lat: 46.42, lon: 15.87 },
    heritage: { title: 'Plečnik Architecture', art: 'architect_draft', lat: 46.05, lon: 14.51 },
    flora: { title: 'Triglav & Soča Valley', art: 'mountain_valley', lat: 46.36, lon: 13.75 },
    transport: { title: 'Bohinj Alpine Rail', art: 'alpine_train', mode: 'rail', lat: 46.28, lon: 13.95 }
  },

  VA: {
    tagline: 'Renaissance Domes & Art',
    landmarks: [
      { title: 'St. Peter’s Basilica', art: 'dome_cathedral' },
      { title: 'Sistine Chapel', art: 'artist_painter' },
      { title: 'Vatican Museums', art: 'museum_hall' },
      { title: 'Vatican Gardens', art: 'olive_tree' }
    ],
    wildlife: { title: 'Peregrine Falcon', art: 'raptor_hawk', lat: 41.904, lon: 12.448 },
    cuisine: { title: 'Roman Cacio e Pepe', art: 'feast_bowl', lat: 41.900, lon: 12.453 },
    music: { title: 'Basilica Pipe Organ', art: 'pipe_organ', lat: 41.902, lon: 12.453 },
    festival: { title: 'Easter Urbi et Orbi', art: 'bell_carillon', lat: 41.902, lon: 12.454 },
    heritage: { title: 'Gregorian Calendar', art: 'explorer_compass', lat: 41.904, lon: 12.452 },
    flora: { title: 'Umbrella Pine Groves', art: 'forest_reserve', lat: 41.901, lon: 12.448 },
    transport: null
  }
};

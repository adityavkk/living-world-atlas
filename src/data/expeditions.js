// Curated Narrative "Atlas Expeditions" — Multi-Stop Thematic Globe Journeys
// Inspired by Google Earth Voyager & Inkle's 80 Days.
// Each stop carries depth-tailored editorial narratives (explorer / navigator / scholar),
// real landmark coordinates aligned with countries.json, and collectible medallion metadata.

function haversineKmInternal(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function computeExpeditionDistanceKm(stops = []) {
  if (!Array.isArray(stops) || stops.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (
      Number.isFinite(a?.lat) &&
      Number.isFinite(a?.lon) &&
      Number.isFinite(b?.lat) &&
      Number.isFinite(b?.lon)
    ) {
      total += haversineKmInternal(a.lat, a.lon, b.lat, b.lon);
    }
  }
  return Math.round(total);
}

const RAW_EXPEDITIONS = [
  {
    id: 'silk_road',
    title: 'The Silk Road Soundscape',
    subtitle: 'Trade winds, pear-shaped lutes, turquoise domes & ceramic routes from Venice to Kyoto',
    themeTag: 'Trade & Acoustics',
    icon: '🧭',
    medallionName: 'Silk Road Chronicler',
    medallionMotif: 'compass_lute',
    accentColor: '#e5b85b',
    stops: [
      {
        iso2: 'IT',
        placeLabel: 'Venice & the Adriatic',
        lat: 45.44,
        lon: 12.33,
        chapterTitle: 'Chapter I · Harbors of Glass & Strings',
        highlightLandmark: 'Venice Grand Canal & Piazza San Marco',
        landmarkIndex: 1,
        soundCue: 'Neapolitan Mandolin · Mediterranean Modal',
        explorerStory:
          'Imagine sailing out of a floating city where streets are made of water and every bridge echoes with bright mandolin notes! Venetian merchant ships traded hand-blown Murano glass for shimmering silks and fragrant spices from across Asia.',
        navigatorStory:
          'From the gilded mosaics of Piazza San Marco, Venetian galleys carried wool, silver, and glass eastward toward Levantine ports. Along those same maritime currents traveled musical instruments, navigational portolan charts, and centuries of artistic exchange.',
        scholarStory:
          'As the western maritime terminus of late-medieval Eurasian commerce, Venice absorbed Levantine architectural motifs, Arabic-derived accounting systems, and plucked-lute organology that reshaped European courtly and vernacular music.'
      },
      {
        iso2: 'TR',
        placeLabel: 'Istanbul & the Bosphorus',
        lat: 41.04,
        lon: 28.92,
        chapterTitle: 'Chapter II · Bridge of Two Continents',
        highlightLandmark: 'Historic Istanbul, Hagia Sophia & Bosporus',
        landmarkIndex: 0,
        soundCue: 'Bağlama (Saz) & Ney · Anatolian Maqam',
        explorerStory:
          'Stand on a ferry in Istanbul and you can cross from Europe to Asia in ten minutes! Inside centuries-old covered bazaars, copper lamps sparkle while the warm pluck of the long-necked bağlama drifts over the sea breeze.',
        navigatorStory:
          'Straddling the narrow Bosphorus strait, historic Constantinople and Ottoman Istanbul served as the grand crossroads of caravans and sea lanes. Beneath Hagia Sophia’s soaring dome, Anatolian folk poets and court ensembles wove intricate maqam melodies.',
        scholarStory:
          'Anatolia’s caravanserai network linked Mediterranean maritime trade with the Iranian plateau and Transoxiana. The Ottoman makam system synthesized Persian, Arabic, and Byzantine modal theory, expressed equally through Sufi ney flutes and rural aşık bağlama repertoires.'
      },
      {
        iso2: 'UZ',
        placeLabel: 'Samarkand & the Registan',
        lat: 39.65,
        lon: 66.98,
        chapterTitle: 'Chapter III · Turquoise Domes of the Oasis',
        highlightLandmark: 'Registan Square & Shah-i-Zinda, Samarkand',
        landmarkIndex: 0,
        soundCue: 'Uzbek Dutar & Doira · Shashmaqam Tradition',
        explorerStory:
          'In the middle of golden Central Asian deserts, Samarkand rises like a jewel box covered in glowing turquoise tiles! Caravan travelers rested in shady courtyards while two-stringed dutar lutes and frame drums celebrated safe arrival.',
        navigatorStory:
          'Fed by snowmelt from the Zarafshan mountains, Samarkand and Bukhara flourished as glittering oasis capitals where astronomers, papermakers, and silk weavers met. Registan Square’s tiled madrasas still resonate with the poise of classical Central Asian music.',
        scholarStory:
          'Transoxiana formed the intellectual fulcrum of the overland Silk Road: Samarkand’s paper mills transmitted rag-paper craft westward, Ulugh Beg’s observatory refined sidereal catalogs, and the UNESCO-listed Shashmaqam suite codified six modal cycles shared by Uzbek and Tajik masters.'
      },
      {
        iso2: 'CN',
        placeLabel: 'Xi’an & the Western Gate',
        lat: 34.38,
        lon: 109.28,
        chapterTitle: 'Chapter IV · Silk, Porcelain & Flowing Zithers',
        highlightLandmark: "Terracotta Army & Ancient Xi'an",
        landmarkIndex: 1,
        soundCue: 'Guzheng & Erhu · Pentatonic Court Modes',
        explorerStory:
          'Long ago, camel caravans set off from the great walled city of Chang’an—today’s Xi’an—carrying rolls of rainbow silk and delicate porcelain bowls. Listen closely and you can hear the cascading ripple of the 21-string guzheng zither!',
        navigatorStory:
          'Near the silent legions of the Terracotta Army, ancient Chang’an welcomed envoys, musicians, and scholars from Persia, Sogdiana, and India. Its cosmopolitan markets shaped East Asian silk weaving, ceramic glazes, and the poetic elegance of silk-stringed ensembles.',
        scholarStory:
          'During the Han and Tang dynasties, Chang’an operated as an imperial metropolis of over a million inhabitants. Central Asian short-necked lutes evolved here into the four-stringed pipa, while pentatonic modal theory (wusheng) anchored ritual, court, and literati repertoire.'
      },
      {
        iso2: 'JP',
        placeLabel: 'Kyoto & the Eastern Terminus',
        lat: 34.97,
        lon: 135.77,
        chapterTitle: 'Chapter V · Lanterns, Koto & the Sea’s Edge',
        highlightLandmark: 'Fushimi Inari & Ancient Kyoto',
        landmarkIndex: 1,
        soundCue: 'Koto & Shakuhachi · Yo & Hirajoshi Scales',
        explorerStory:
          'Our Silk Road journey ends among vermilion shrine gates and tranquil maple gardens in Kyoto! Ancient Japanese treasure houses still protect glass vessels and carved lutes that traveled all the way across Asia over a thousand years ago.',
        navigatorStory:
          'Across the sea from Tang China, Japan’s ancient capitals of Nara and Kyoto became the cultural terminus of the Silk Road. Continental zithers transformed into the serene 13-string koto, perfected in temple courtyards and lantern-lit wooden pavilions.',
        scholarStory:
          'The 8th-century Shōsōin repository in Nara preserves Sassanian glass, Sogdian brocades, and five-string biwa lutes—material proof of Eurasia’s unbroken aesthetic corridor. In Kyoto, Gagaku court music and solo koto/shakuhachi traditions distilled continental forms into distinctly Japanese ma (expressive space).'
      }
    ]
  },
  {
    id: 'ring_of_fire',
    title: 'Ring of Fire: Volcanic Arc',
    subtitle: 'Tectonic majesty, towering cordilleras, caldera lakes & island arcs around the Pacific rim',
    themeTag: 'Tectonic Frontiers',
    icon: '🌋',
    medallionName: 'Ring of Fire Navigator',
    medallionMotif: 'volcano_arc',
    accentColor: '#eb6c59',
    stops: [
      {
        iso2: 'CL',
        placeLabel: 'Atacama & Andean Cordilleras',
        lat: -23.02,
        lon: -67.75,
        chapterTitle: 'Chapter I · Starlight Above the Salt Flats',
        highlightLandmark: 'Atacama Desert & ALMA Observatory',
        landmarkIndex: 1,
        soundCue: 'Zampoña Panpipes & Charango · Andean Folk',
        explorerStory:
          'High in Chile’s Atacama Desert, snow-dusted volcanoes tower over mirror-bright salt flats where pink flamingos wade! The sky here is so dry and crystal-clear that giant radio telescopes listen to newborn stars.',
        navigatorStory:
          'Where the Nazca tectonic plate dives beneath South America, Chile’s volcanic spine climbs past 6,000 meters above the world’s driest non-polar desert. From Atacama geysers to Patagonian granite spires, earth-shaping geology defines every horizon.',
        scholarStory:
          'Active subduction along the Peru–Chile Trench fuels the Central and Southern Volcanic Zones of the Andes. High-altitude altiplano communities adapted to extreme aridity and volcanism with terraced agriculture, obsidian trade, and interlocking hocket panpipe traditions.'
      },
      {
        iso2: 'PE',
        placeLabel: 'Cusco & Sacred Cloud Peaks',
        lat: -13.16,
        lon: -72.54,
        chapterTitle: 'Chapter II · Earthquake-Proof Stonework',
        highlightLandmark: 'Historic Sanctuary of Machu Picchu',
        landmarkIndex: 0,
        soundCue: 'Siku Panpipes & Quena · Highland Pentatonics',
        explorerStory:
          'The Inca builders of Machu Picchu fit giant mountain boulders together so tightly without glue that not even a sheet of paper slips between them—and when earthquakes shake the Andes, the stones dance slightly and lock right back in place!',
        navigatorStory:
          'Perched on a dramatic granite ridge above the Urubamba River canyon, Machu Picchu and Cusco showcase seismic mastery carved into the living Andes. Breathy quena flutes and charango strings echo through misty cloud forests and terraced slopes.',
        scholarStory:
          'Inca ashlar masonry employed trapezoidal doorways, battered walls, and interlocking polygonal joints specifically resilient to Andean seismic shear. Agricultural terracing (andenes) engineered microclimates across vertical ecological tiers from desert coast to puna grasslands.'
      },
      {
        iso2: 'MX',
        placeLabel: 'Trans-Mexican Volcanic Belt',
        lat: 19.69,
        lon: -98.84,
        chapterTitle: 'Chapter III · Valley of Obsidian & Pyramids',
        highlightLandmark: 'Teotihuacan Pyramids of the Sun & Moon',
        landmarkIndex: 1,
        soundCue: 'Vihuela, Guitarrón & Marimba · Son & Mariachi',
        explorerStory:
          'Long ago, Mesoamerican artisans turned shiny black volcanic glass called obsidian into mirrors, flutes, and carvings! Near snow-capped volcanoes outside Mexico City rise the giant stone Pyramids of the Sun and Moon.',
        navigatorStory:
          'Across central Mexico’s volcanic highlands, mineral-rich ash soils nourished Teotihuacan, Tenochtitlan, and centuries of vibrant mestizo and Indigenous arts. Vibrant marimba woodbars and brisk vihuela strums carry the pulse of highland plazas.',
        scholarStory:
          'The Trans-Mexican Volcanic Belt—spanning Citlaltépetl, Popocatépetl, and Parícutin—generated both fertile andosols and strategic green-obsidian quarries at Pachuca, underpinning Mesoamerican urbanization from Teotihuacan to the Aztec Basin of Mexico.'
      },
      {
        iso2: 'JP',
        placeLabel: 'Mount Fuji & Geothermal Springs',
        lat: 35.33,
        lon: 138.73,
        chapterTitle: 'Chapter IV · Sacred Symmetry of Fire & Snow',
        highlightLandmark: 'Mount Fuji & Fuji Five Lakes',
        landmarkIndex: 0,
        soundCue: 'Shakuhachi & Taiko · Japanese Folk & Gagaku',
        explorerStory:
          'Crossing the Pacific brings us to Mount Fuji, one of the most perfectly shaped volcanoes on Earth! Deep underground heat also warms steaming outdoor hot springs called onsen, where even snow monkeys love to relax in winter.',
        navigatorStory:
          'At the junction of four tectonic plates, Japan’s archipelago rises in sculpted volcanic cones, deep cedar valleys, and turquoise caldera lakes. Mount Fuji’s timeless silhouette has inspired centuries of woodblock prints, haiku poetry, and contemplative flute airs.',
        scholarStory:
          'The triple junction near Honshu drives intense volcanic arc genesis and geothermal circulation along the Japanese archipelago. Cultural adaptation to seismic volatility produced resilient timber joinery (kigumi), seasonal impermanence aesthetics (mono no aware), and sacred mountain pilgrimage networks.'
      },
      {
        iso2: 'ID',
        placeLabel: 'Java’s Calderas & Bronze Gamelan',
        lat: -7.94,
        lon: 112.95,
        chapterTitle: 'Chapter V · Emerald Rice & Smoking Cones',
        highlightLandmark: 'Mount Bromo & Tengger Caldera',
        landmarkIndex: 1,
        soundCue: 'Javanese Gamelan & Angklung · Sléndro & Pélog',
        explorerStory:
          'At sunrise over Java’s Mount Bromo, mist swirls across a vast Sea of Sand as golden light hits towering volcanic peaks! Volcanic ash makes Indonesian soil super rich for terraced rice fields, cloves, nutmeg, and lush rainforests.',
        navigatorStory:
          'Stretching across more than 17,000 islands along the Sunda Trench, Indonesia holds over a hundred active volcanoes—including smoking Mount Bromo and the volcanic stone reliefs of Borobudur. Shimmering bronze gamelan orchestras mirror the island world’s layered energy.',
        scholarStory:
          'Subduction of the Indo-Australian plate beneath the Sunda Block creates one of Earth’s densest volcanic arcs, whose mineral-rich volcanic tephra sustains intensive wet-rice sawah cultivation. Bronze gamelan ensembles forged in Java and Bali weave interlocking kotekan cycles in non-equidistant sléndro and pélog tunings.'
      },
      {
        iso2: 'NZ',
        placeLabel: 'Aotearoa’s Fjords & Alpine Fault',
        lat: -44.64,
        lon: 167.9,
        chapterTitle: 'Chapter VI · Where Fire Meets Glacial Ice',
        highlightLandmark: 'Milford Sound (Piopiotahi), Fiordland',
        landmarkIndex: 0,
        soundCue: 'Taonga Pūoro & Pūtātara · Māori Soundscape',
        explorerStory:
          'At the southern sweep of the Pacific Ring of Fire, Aotearoa New Zealand pairs bubbling North Island geysers with towering South Island fjords! Listen for the haunting breath of wooden kōauau flutes echoing across emerald waters.',
        navigatorStory:
          'Born where the Pacific and Australian plates collide, Aotearoa unites Taupō’s steaming geothermal valleys with the glacier-carved cliffs of Milford Sound (Piopiotahi). Māori kaitiakitanga honors these volcanic peaks and waterways as living ancestors.',
        scholarStory:
          'The Alpine Fault and Taupō Volcanic Zone mark the southern boundary of the Pacific Ring of Fire, uplifting the Southern Alps at remarkable geological speed. Traditional Māori taonga pūoro (“singing treasures”) craft microtonal soundscapes from native woods, shell, and pounamu jade.'
      }
    ]
  },
  {
    id: 'ancient_cradles',
    title: 'Cradles of Ancient Civilization',
    subtitle: 'Great floodplains, earliest scripts, enduring stone wonders & timeless modal traditions',
    themeTag: 'Living Antiquity',
    icon: '🏛️',
    medallionName: 'Keeper of Antiquity',
    medallionMotif: 'sun_pillar',
    accentColor: '#d4a259',
    stops: [
      {
        iso2: 'EG',
        placeLabel: 'Giza & the Nile Valley',
        lat: 29.98,
        lon: 31.13,
        chapterTitle: 'Chapter I · Gift of the Nile',
        highlightLandmark: 'Great Pyramids of Giza',
        landmarkIndex: 0,
        soundCue: 'Egyptian Oud & Qanun · Maqam Rast & Hijaz',
        explorerStory:
          'Over 4,500 years ago, ancient Egyptian builders aligned the Great Pyramid of Giza so accurately to true north that a modern compass still marvels at it! Along the green Nile ribbon, reed papyrus gave the world early paper and hieroglyphic books.',
        navigatorStory:
          'Framed by golden Sahara dunes and the fertile green ribbon of the Nile, Giza’s limestone pyramids and Karnak’s hypostyle columns still command the desert horizon. Inside Cairo’s musical salons, the resonant oud and shimmering 78-string qanun keep millennia of artistry alive.',
        scholarStory:
          'Predictable Nile annual inundations enabled early state consolidation, Nilometer hydrology, solar calendrics, and monumental Old Kingdom geometry. Modern Egyptian classical music bridges deep pharaonic-Mediterranean heritage with microtonal Arab maqam aesthetics.'
      },
      {
        iso2: 'IQ',
        placeLabel: 'Ur & the Twin Rivers',
        lat: 30.96,
        lon: 46.1,
        chapterTitle: 'Chapter II · Clay Tablets & the First Cities',
        highlightLandmark: 'Great Ziggurat of Ur',
        landmarkIndex: 0,
        soundCue: 'Iraqi Oud & Baghdadi Santur · Maqam Al-Iraqi',
        explorerStory:
          'Between the Tigris and Euphrates rivers, Sumerian scribes pressed reed styluses into soft clay to invent cuneiform—one of humanity’s very first writing systems! They even gave us the 60-minute hour and the 360-degree circle we use on globes today.',
        navigatorStory:
          'Rising from the sun-baked plains near the Mesopotamian Marshes, the terraced Great Ziggurat of Ur recalls the birth of cities, law codes, and star charts. Centuries later, Baghdad’s House of Wisdom and its master oud luthiers illuminated science and song alike.',
        scholarStory:
          'Lower Mesopotamia’s alluvial irrigation networks catalyzed Bronze Age urbanism, sexagesimal mathematics, and the Epic of Gilgamesh. The UNESCO-inscribed Iraqi Maqam preserves an unbroken modal-poetic vocal art anchored by the hammered santur and spiked joza fiddle.'
      },
      {
        iso2: 'GR',
        placeLabel: 'Athens & the Aegean Sea',
        lat: 37.97,
        lon: 23.73,
        chapterTitle: 'Chapter III · Marble Geometry & Harmonic Ratios',
        highlightLandmark: 'The Acropolis & Parthenon of Athens',
        landmarkIndex: 0,
        soundCue: 'Greek Bouzouki & Cretan Lyra · Aegean Modes',
        explorerStory:
          'High on a rocky hilltop overlooking the sparkling Aegean Sea, the marble Parthenon used gentle curved lines to look perfectly straight to the human eye! Ancient Greek thinkers also discovered how plucked string lengths create musical harmonies.',
        navigatorStory:
          'From the sun-drenched Acropolis of Athens to volcanic Aegean islands, Greece forged lasting blueprints for theater, astronomy, philosophy, and civic assembly. Sparkling bouzouki tremolos and lyrical Cretan lyra dances still animate coastal evenings.',
        scholarStory:
          'Classical Greek optical refinements (entasis), Pythagorean harmonic ratios, and Ptolemaic cartography laid foundational vocabularies for Western science and music theory—while living Greek traditions blend Byzantine octoechos modes with eastern Mediterranean dromoi.'
      },
      {
        iso2: 'IN',
        placeLabel: 'Indus–Ganges Heritage & Classical Ragas',
        lat: 27.18,
        lon: 78.04,
        chapterTitle: 'Chapter IV · Zero, Symmetry & Living Ragas',
        highlightLandmark: 'Taj Mahal & Agra Fort',
        landmarkIndex: 0,
        soundCue: 'Sitar & Tabla · Hindustani Raga & Tala',
        explorerStory:
          'Ancient Indian mathematicians invented the symbol for zero and the decimal numbers we count with every single day! From brick-planned Indus towns to Agra’s white-marble Taj Mahal, South Asia overflows with vibrant color, architecture, and shimmering sitar music.',
        navigatorStory:
          'Across fertile river plains and granite temples, Indian civilization wove together urban engineering, astronomical treatises, classical dance dramas, and architectural marvels like the Taj Mahal and Hampi. Evening sitar ragas unfold gently over intricate tabla rhythms.',
        scholarStory:
          'From Harappan civic drainage and Sanskrit grammatical formalism (Pāṇini) to the positional decimal system and classical treatises like the Nāṭyaśāstra, South Asia shaped global knowledge. Its dual Hindustani and Carnatic rāga-tāla frameworks remain among the world’s most sophisticated improvisational arts.'
      },
      {
        iso2: 'CN',
        placeLabel: 'Yellow River & the Great Wall',
        lat: 40.43,
        lon: 116.56,
        chapterTitle: 'Chapter V · Bronze, Compass & Mountain Ridges',
        highlightLandmark: 'Great Wall at Mutianyu & Forbidden City',
        landmarkIndex: 0,
        soundCue: 'Guzheng & Erhu · Classical Silk-and-Bamboo',
        explorerStory:
          'Four world-changing inventions—paper, printing, the magnetic compass, and silk weaving—blossomed in ancient China! Winding like a stone dragon across emerald mountain ridges, the Great Wall stands alongside centuries of calligraphy and flowing erhu melodies.',
        navigatorStory:
          'Rooted along the Yellow and Yangtze river basins, Chinese civilization sustained continuous written history from oracle-bone script to the sweeping golden roofs of Beijing’s Forbidden City. Silk-stringed guzheng and expressive two-string erhu evoke misty ink-wash landscapes.',
        scholarStory:
          'Shang bronze metallurgy, Han seismography, Song movable type, and magnetic navigation transformed global cartography and print culture. Chinese musical aesthetics rooted in cosmological pitch pipes (lü) prized timbral subtlety, poetic programmatic titles, and balanced pentatonic clarity.'
      }
    ]
  },
  {
    id: 'rhythms_of_africa',
    title: 'Rhythms of Africa',
    subtitle: 'Griot kora strings, desert libraries, Ethiopian highland qenet & coastal ngoma across a vibrant continent',
    themeTag: 'Rhythm & Heritage',
    icon: '🥁',
    medallionName: 'Griot of the Continent',
    medallionMotif: 'griot_drum',
    accentColor: '#efb04a',
    stops: [
      {
        iso2: 'MA',
        placeLabel: 'Fez & the Atlas Foothills',
        lat: 34.06,
        lon: -4.97,
        chapterTitle: 'Chapter I · Courtyards of Zellige & Guembri',
        highlightLandmark: 'Ancient Medina of Fez',
        landmarkIndex: 0,
        soundCue: 'Guembri & Andalusi Oud · Gnawa & Maghreb Maqam',
        explorerStory:
          'Step into the winding blue-and-ochre alleyways of Fez, home to the oldest continuously operating university on Earth! Beneath carved cedar arches, the deep bass thrum of the three-string guembri teams up with shimmering iron clappers called qraqeb.',
        navigatorStory:
          'Between Mediterranean shores, snow-dusted Atlas peaks, and Sahara caravan trails, Morocco blends Amazigh mountain song, Andalusi chamber suites, and hypnotic Gnawa rhythms. Fez’s mosaic courtyards preserve centuries of scholarly and artisanal grace.',
        scholarStory:
          'Founded in 859 CE by Fatima al-Fihri, Al-Qarawiyyin linked Maghrebi scholarship with sub-Saharan and Mediterranean learning. Morocco’s sonic map uniquely bridges pentatonic sub-Saharan Gnawa lila healing traditions with Andalusi nūba modal suites.'
      },
      {
        iso2: 'SN',
        placeLabel: 'Saint-Louis & Atlantic Capes',
        lat: 16.03,
        lon: -16.5,
        chapterTitle: 'Chapter II · Talking Drums by the Ocean',
        highlightLandmark: 'Island of Saint-Louis',
        landmarkIndex: 0,
        soundCue: 'Casamance Kora & Tama · Sabar Polyrhythms',
        explorerStory:
          'In Senegal, the hourglass-shaped tama drum is tucked under a drummer’s arm—squeeze its cords and its pitch glides up and down so clearly that it can imitate spoken proverbs! Along the breezy Senegal River, colorful wooden fishing pirogues line pastel island streets.',
        navigatorStory:
          'Where the Senegal River meets the Atlantic at historic Saint-Louis, West African storytelling meets maritime crossroads. Joyful sabar drum ensembles and cascading Casamance kora harp melodies anchor Teranga—Senegal’s celebrated spirit of hospitality.',
        scholarStory:
          'Senegambia’s Wolof gewel and Mandinka jeli lineages preserve oral genealogies, rhythmic speech-surrogates on the variable-pitch tama, and polyrhythmic sabar dance vocabularies that later sparked mbalax and global Afro-Atlantic jazz dialogues.'
      },
      {
        iso2: 'ML',
        placeLabel: 'Djenné & Timbuktu on the Niger',
        lat: 13.91,
        lon: -4.56,
        chapterTitle: 'Chapter III · Mud-Brick Spires & 21-String Harps',
        highlightLandmark: 'Great Mosque of Djenné',
        landmarkIndex: 0,
        soundCue: 'Kora & Mandé Balafon · West African Griot',
        explorerStory:
          'Every spring in Djenné, the whole town gathers with drums and joyful songs to smooth fresh river clay onto the towering walls of the world’s largest mud-brick building! Nearby Timbuktu safeguarded hundreds of thousands of starry astronomy and poetry manuscripts.',
        navigatorStory:
          'Along the fertile bend of the Niger River, Mali’s Great Mosque of Djenné and Timbuktu’s Sankoré libraries testify to the golden age of the Mali and Songhai empires. Master jeli musicians ripple rapid golden arpeggios across 21-string calabash koras and wooden balafons.',
        scholarStory:
          'Trans-Saharan gold-and-salt networks financed Timbuktu’s scholarly academies and Sudano-Sahelian earthen architecture. Mandé griot (jeliya) repertoire transmits the 13th-century Epic of Sundiata through virtuosic kora tunings (sauta, hardino, tomora) and interlocking balafon ostinatos.'
      },
      {
        iso2: 'ET',
        placeLabel: 'Lalibela & the Roof of Africa',
        lat: 12.03,
        lon: 39.04,
        chapterTitle: 'Chapter IV · Stone Sanctuaries & Highland Qenet',
        highlightLandmark: 'Rock-Hewn Churches of Lalibela',
        landmarkIndex: 0,
        soundCue: 'Krar Lyre & Masinko · Tizita & Bati Modes',
        explorerStory:
          'Instead of stacking bricks upward, builders in Ethiopia’s misty highlands chiseled eleven entire churches straight DOWNWARD out of solid rosy volcanic rock! Up in these cool mountains, wild coffee first grew and bright six-string krar lyres accompany joyful shoulder dances.',
        navigatorStory:
          'High atop the Simien escarpments and sunken courtyards of Lalibela, Ethiopia preserves its own ancient Ge’ez script, calendar, and unbroken highland traditions. The bittersweet tizita scale—played on krar lyre and single-string masinko—captures nostalgia in five luminous notes.',
        scholarStory:
          'Ethiopia’s highland topography fostered indigenous literacy (Ge’ez fidäl), 6th-century liturgical notation attributed to Saint Yared, and the four distinctive pentatonic qenet modes (Tizita, Bati, Ambassel, Anchihoye) that later infused modern Ethio-jazz.'
      },
      {
        iso2: 'TZ',
        placeLabel: 'Kilimanjaro, Serengeti & Swahili Coast',
        lat: -3.07,
        lon: 37.35,
        chapterTitle: 'Chapter V · Snow on the Equator & Spice Winds',
        highlightLandmark: 'Mount Kilimanjaro',
        landmarkIndex: 0,
        soundCue: 'Zeze Fiddle & Zanzibar Taarab · East African Harmony',
        explorerStory:
          'Right near the warm Equator, Mount Kilimanjaro rises so tall that snow crowns its volcanic peak above the golden Serengeti plains! Out on the turquoise Indian Ocean coast, Zanzibar’s spice breezes carry sweet Swahili melodies blending Africa and the sea.',
        navigatorStory:
          'From Kilimanjaro’s cloud-ringed caldera and the Great Migration across the Serengeti to the carved coral doors of Zanzibar’s Stone Town, Tanzania unites savanna grandeur with Indian Ocean trade. Inland zeze fiddles and coastal Taarab ensembles sing of monsoon voyages.',
        scholarStory:
          'Tanzania sits at the intersection of East Africa’s Rift Valley paleoanthropology (Olduvai Gorge) and the Swahili maritime corridor. Swahili taarab orchestras uniquely fuse Bantu ngoma percussion and poetic shairi verse with Omani, Egyptian, and Indian modal instrumentation.'
      },
      {
        iso2: 'ZA',
        placeLabel: 'Table Mountain & the Southern Cape',
        lat: -33.96,
        lon: 18.41,
        chapterTitle: 'Chapter VI · Twin Oceans & Vocal Harmony',
        highlightLandmark: 'Table Mountain & Cape of Good Hope',
        landmarkIndex: 0,
        soundCue: 'Uhadi Bow & Marimba · Isicathamiya Harmony',
        explorerStory:
          'At Africa’s dramatic southern cape, flat-topped Table Mountain wears a drifting white “tablecloth” of clouds while penguins waddle along sunny beaches! Warm wooden marimbas and soaring multi-part choirs fill the air with unstoppable joy.',
        navigatorStory:
          'Where Atlantic and Indian ocean currents swirl past the Cape of Good Hope, South Africa weaves extraordinary botanical biodiversity (Cape Floral Kingdom) with resilient cultural artistry—from resonant Xhosa uhadi gourd bows to luminous choral polyphony.',
        scholarStory:
          'Southern African musical bows (uhadi, umrhubhe) derive harmonic melodies directly from overtone acoustics by shifting a calabash resonator against the chest—an acoustic principle echoed in the lush root-progression harmonies of Zulu isicathamiya and Cape Town jazz.'
      }
    ]
  },
  {
    id: 'andes_to_amazon',
    title: 'Andean Peaks to the Amazon',
    subtitle: 'Emerald cloud forests, Galápagos currents, salt mirrors & the mightiest river basin on Earth',
    themeTag: 'Peaks & Rainforests',
    icon: '🏔️',
    medallionName: 'Andes–Amazon Pathfinder',
    medallionMotif: 'condor_river',
    accentColor: '#43c89f',
    stops: [
      {
        iso2: 'CO',
        placeLabel: 'Cocora Cloud Forests & Andes',
        lat: 4.64,
        lon: -75.49,
        chapterTitle: 'Chapter I · Sky-High Wax Palms & Cumbia Beats',
        highlightLandmark: 'Cocora Valley & Quindío Wax Palms',
        landmarkIndex: 1,
        soundCue: 'Gaita Flute & Vallenato · Cumbia & Bambuco',
        explorerStory:
          'In Colombia’s misty Cocora Valley, the tallest palm trees in the whole world—Quindío wax palms—stretch up to 60 meters into the mountain clouds! Down in lively plazas, cactus-reed gaita flutes and cheerful accordions spark rhythmic cumbia dances.',
        navigatorStory:
          'Where the Andes split into three lush cordilleras overlooking both Pacific and Caribbean waters, Colombia holds one of Earth’s richest concentrations of hummingbirds, orchids, and musical heritage—from Cartagena’s walled harbors to coffee-scented mountain slopes.',
        scholarStory:
          'Colombia’s triple Andean cordilleras create extreme altitudinal endemism across páramo, cloud forest, and lowland basin. Its musical ecosystems mirror this geography: Indigenous Kogi-derived kuisi/gaita flutes and Afro-Colombian tambora drums merge with Iberian harmonies in cumbia and vallenato.'
      },
      {
        iso2: 'EC',
        placeLabel: 'Quito on the Equator & Andean Basins',
        lat: -0.22,
        lon: -78.51,
        chapterTitle: 'Chapter II · Stepping Across Zero Degrees Latitude',
        highlightLandmark: 'Historic Center of Quito',
        landmarkIndex: 1,
        soundCue: 'Rondador Panpipes & Charango · Sanjuanito',
        explorerStory:
          'In Ecuador, you can stand with one foot in the Northern Hemisphere and one foot in the Southern Hemisphere right on the Equator! High in the Andes, curved rondador bamboo panpipes sound like two flutes singing harmony at the same time.',
        navigatorStory:
          'Crowned by snow-capped volcanoes just south of the equatorial line, Quito’s gilded colonial plazas bridge high Andean valleys, Pacific Galápagos wonders, and the western headwaters of the Amazon. Bright sanjuanito melodies echo through mountain markets.',
        scholarStory:
          'Ecuador compresses four distinct biogeographical provinces—Galápagos, Pacific coast, Sierra Cordilleras, and Oriente Amazonia—into a compact latitudinal band. Unlike paired Bolivian siku panpipes, Ecuador’s single-row rondador arranges pipes in alternating thirds and fifths for simultaneous dyadic resonance.'
      },
      {
        iso2: 'PE',
        placeLabel: 'Cusco, Sacred Valley & Amazon Headwaters',
        lat: -13.51,
        lon: -71.98,
        chapterTitle: 'Chapter III · Where Mountain Melt Feeds the Jungle',
        highlightLandmark: 'Historic Cusco & Sacsayhuamán Fortress',
        landmarkIndex: 1,
        soundCue: 'Zampoña & Charango · Huayno & Yaraví',
        explorerStory:
          'Tiny icy streams melting high on Peruvian Andean glaciers tumble eastward down misty green gorges until they unite to become the mighty Amazon River! Meanwhile, condors glide on warm mountain winds above Cusco’s stone fortresses.',
        navigatorStory:
          'From Cusco’s colossal zigzag stones at Sacsayhuamán, ancient Qhapaq Ñan royal roads descended rapidly from treeless alpine passes into orchid-draped cloud forests. Expressive huayno rhythms and silver-voiced charangos celebrate harvest and mountain spirits.',
        scholarStory:
          'The eastern Andean slopes of Peru constitute the hydrological birthplace of the Amazon system (Apurímac–Ucayali–Marañón). Cultural continuity across Quechua, Aymara, and Amazonian peoples sustains dualistic musical reciprocity, where paired ira and arka panpipe halves weave a single melody.'
      },
      {
        iso2: 'BO',
        placeLabel: 'Salar de Uyuni & the Altiplano',
        lat: -20.13,
        lon: -67.49,
        chapterTitle: 'Chapter IV · Walking Across the Sky’s Mirror',
        highlightLandmark: 'Salar de Uyuni Salt Flat',
        landmarkIndex: 0,
        soundCue: 'Charango & Siku · Altiplano Tropa Ensembles',
        explorerStory:
          'After a gentle rain on Bolivia’s Salar de Uyuni—the largest salt flat on Earth—a thin veil of water turns the ground into a giant mirror reflecting clouds and stars beneath your boots! Nearby Tiwanaku holds stone gateways carved more than a thousand years ago.',
        navigatorStory:
          'High across the windswept Altiplano above 3,600 meters, Bolivia’s crystalline salt flats and Lake Titicaca give way eastward to steep Yungas cloud forests and tropical lowlands. Resonant double-course charangos and swirling sikuri processions enliven high-altitude festivals.',
        scholarStory:
          'Salar de Uyuni is the desiccated remnant of Pleistocene Lake Minchin and sits beside the pre-Inca ceremonial center of Tiwanaku. Bolivian highland organology spans dozens of community-built wind families—siku, tarkas, moseños—played in seasonal alignment with dry and rainy cycles.'
      },
      {
        iso2: 'BR',
        placeLabel: 'Amazon Waterways to Iguazu & Rio',
        lat: -10.84,
        lon: -53.12,
        chapterTitle: 'Chapter V · Emerald Rivers & Atlantic Polyrhythms',
        highlightLandmark: 'Iguazu Falls (Foz do Iguaçu)',
        landmarkIndex: 1,
        soundCue: 'Berimbau, Surdo & Pandeiro · Samba & Choro',
        explorerStory:
          'Our journey pours down from the icy Andes into Brazil’s emerald rainforests, where pink river dolphins swim through flooded treetops and 275 thundering waterfalls roar at Iguazu! Along the Atlantic coast, berimbau bows and crisp pandeiro tambourines set the whole world dancing.',
        navigatorStory:
          'Containing the vast heart of the Amazon Basin—carrying a fifth of all river water flowing into Earth’s oceans—Brazil links deep rainforest biodiversity with the dramatic granite bays of Rio de Janeiro and thunderous Iguazu Falls. Syncopated samba and lyrical choro pulse through every neighborhood.',
        scholarStory:
          'Amazonia’s hydrological “flying rivers” pump immense moisture back toward the Andes and southern basins, linking South America’s entire continental climate. Brazilian musical culture synthesizes West/Central African polyrhythm (surdo, agogô, berimbau), Indigenous wind traditions, and Lusophone melodic craft.'
      }
    ]
  },
  {
    id: 'nordic_aurora',
    title: 'Nordic Fjords & Midnight Sun',
    subtitle: 'Volcanic rifts, glacial fjords, keyed fiddles & northern lights across the boreal arc',
    themeTag: 'Boreal & Aurora',
    icon: '🌌',
    medallionName: 'Aurora Borealis Voyager',
    medallionMotif: 'aurora_fjord',
    accentColor: '#62d7f2',
    stops: [
      {
        iso2: 'IS',
        placeLabel: 'Þingvellir Rift & Subarctic Skies',
        lat: 64.26,
        lon: -21.13,
        chapterTitle: 'Chapter I · Where Two Continents Drift Apart',
        highlightLandmark: 'Þingvellir Rift Valley & Alþingi',
        landmarkIndex: 0,
        soundCue: 'Langspil Drone Zither · Icelandic Rímur',
        explorerStory:
          'In Iceland’s Þingvellir Valley, you can literally walk between the North American and Eurasian tectonic plates as they slowly pull apart! In summer the sun barely sets, and in winter emerald ribbons of Northern Lights ripple above steaming waterfalls.',
        navigatorStory:
          'At Þingvellir’s basalt cliffs, Icelanders founded the Alþingi outdoor assembly in 930 CE amid thundering glacial rivers and geothermal plumes. Traditional langspil drone zithers and chanted rímur epics carry Viking-age sagas into the modern North Atlantic.',
        scholarStory:
          'Sitting directly atop the Mid-Atlantic Ridge mantle plume, Iceland combines active rifting with abundant geothermal hydro-energy. Icelandic rímur narrative chanting and tvísöngur parallel-fifth polyphony preserve archaic Nordic vocal structures rarely heard elsewhere.'
      },
      {
        iso2: 'NO',
        placeLabel: 'Geirangerfjord & Lofoten Peaks',
        lat: 62.1,
        lon: 7.21,
        chapterTitle: 'Chapter II · Glacier-Carved Sea Valleys',
        highlightLandmark: 'Geirangerfjord & Seven Sisters Waterfalls',
        landmarkIndex: 0,
        soundCue: 'Hardanger Fiddle (Hardingfele) · Slått Folk Dances',
        explorerStory:
          'Giant Ice Age glaciers carved Norway’s coast into deep, mirror-calm fjords where waterfalls plunge straight off towering green cliffs into the sea! Listen for the Hardanger fiddle—it hides extra sympathetic strings underneath that shimmer all by themselves.',
        navigatorStory:
          'Sailing from Geirangerfjord’s sheer cliff walls toward the jagged Arctic peaks of Lofoten reveals a maritime world warmed by the North Atlantic Drift. Ornate pearl-inlaid Hardanger fiddles and echoing mountain kulning calls celebrate steep coastal life.',
        scholarStory:
          'Pleistocene ice sheets over-deepened coastal troughs into Norway’s iconic fjords, while the Gulf Stream maintains ice-free Arctic harbors well past 68°N. The eight- or nine-string Hardingfele utilizes four or five under-strings tuned to resonate sympathetically over asymmetric springar dance meters.'
      },
      {
        iso2: 'SE',
        placeLabel: 'Stockholm Archipelago to Abisko Aurora',
        lat: 59.33,
        lon: 18.07,
        chapterTitle: 'Chapter III · Keyed Fiddles & Arctic Starlight',
        highlightLandmark: 'Gamla Stan & Royal Palace of Stockholm',
        landmarkIndex: 0,
        soundCue: 'Swedish Nyckelharpa & Näverlur · Polska',
        explorerStory:
          'Stockholm spans fourteen islands connected by bridges, while far to the north in Abisko, clear winter skies form one of Earth’s best windows for watching the Aurora Borealis! Sweden’s magical nyckelharpa fiddle uses little wooden keys like a tiny piano on a violin.',
        navigatorStory:
          'Stretching from Gamla Stan’s warm ochre gables and archipelagos up into the vast Sámi cultural wilderness of Laponia, Sweden pairs quiet boreal forests with crisp folk craftsmanship. The resonant nyckelharpa and birch-bark näverlur horn carry timeless polska rhythms.',
        scholarStory:
          'Sweden’s boreal gradient spans hemiboreal archipelagos to subarctic tundra protected in Laponia, home to Indigenous Sámi reindeer herding and joik vocal art. The chromatic nyckelharpa—evolving from medieval tangent-keyed fiddles—combines bowed melody strings with twelve sympathetic resonators.'
      },
      {
        iso2: 'FI',
        placeLabel: 'Land of Lakes, Kantele & Arctic Circle',
        lat: 66.5,
        lon: 25.73,
        chapterTitle: 'Chapter IV · Silver Birch & Midnight Horizon',
        highlightLandmark: 'Rovaniemi & Arctic Circle Lapland',
        landmarkIndex: 1,
        soundCue: 'Finnish Kantele & Jouhikko · Runo Song',
        explorerStory:
          'Finland glitters with over 180,000 crystal-clear lakes and fragrant pine forests stretching past the Arctic Circle! In Finnish legends, the silvery-sounding kantele harp was first carved by a wise singer to charm the wind, waves, and forest creatures.',
        navigatorStory:
          'From Helsinki’s granite sea fortress of Suomenlinna northward to Rovaniemi on the Arctic Circle, Finland’s hushed taiga glows pink under the midnight sun and shimmers with winter aurora. Delicate plucked kantele melodies echo the calm rhythm of lake and forest.',
        scholarStory:
          'Post-glacial isostatic rebound still raises Finland’s coastline millimeter by millimeter each year across the Baltic Shield. Finnic runolaulu (trochaic tetrameter oral poetry preserved in the Kalevala) and the carved-wood kantele zither represent an ancient Uralic acoustic heritage distinct from Indo-European traditions.'
      }
    ]
  }
];

export const ATLAS_EXPEDITIONS = RAW_EXPEDITIONS.map((exp) => {
  const totalKm = computeExpeditionDistanceKm(exp.stops);
  return {
    ...exp,
    totalKm,
    stopCount: exp.stops.length,
    durationLabel: `${exp.stops.length} chapters · ${totalKm.toLocaleString('en-US')} km`
  };
});

export const EXPEDITIONS_BY_ID = new Map(
  ATLAS_EXPEDITIONS.map((exp) => [exp.id, exp])
);

export function getExpeditionById(id) {
  if (!id) return null;
  return EXPEDITIONS_BY_ID.get(String(id).trim()) || null;
}

export default ATLAS_EXPEDITIONS;

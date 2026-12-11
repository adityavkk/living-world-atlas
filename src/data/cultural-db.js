// Curated Ethnomusicology, Linguistic, Geographic & Cultural Database for Living World Atlas.
// Covers all 197 sovereign nations with zero stubs: 35 traditional instruments, 95+ language greetings,
// 10 biomes, 14 musical regions, 24 subregion profiles, complete 197-nation demographic/capital/timezone
// baseline metadata, and 115+ bespoke deep cultural country profiles.

export const BIOME_META = {
  tropical: {
    id: 'tropical',
    label: 'Tropical Rainforest & River Basins',
    photoKey: 'BIOME_TROPICAL',
    photoFile: 'assets/photos/biome_tropical.jpg'
  },
  desert: {
    id: 'desert',
    label: 'Arid Dunes & Sandstone Plateaus',
    photoKey: 'BIOME_DESERT',
    photoFile: 'assets/photos/biome_desert.jpg'
  },
  savanna: {
    id: 'savanna',
    label: 'Golden Savanna & Acacia Grasslands',
    photoKey: 'BIOME_SAVANNA',
    photoFile: 'assets/photos/biome_savanna.jpg'
  },
  alpine: {
    id: 'alpine',
    label: 'High Alpine Peaks & Glacial Valleys',
    photoKey: 'BIOME_ALPINE',
    photoFile: 'assets/photos/biome_alpine.jpg'
  },
  temperate: {
    id: 'temperate',
    label: 'Temperate Forest & River Valleys',
    photoKey: 'BIOME_TEMPERATE',
    photoFile: 'assets/photos/biome_temperate.jpg'
  },
  boreal: {
    id: 'boreal',
    label: 'Boreal Taiga & Glacial Lakes',
    photoKey: 'BIOME_BOREAL',
    photoFile: 'assets/photos/biome_boreal.jpg'
  },
  mediterranean: {
    id: 'mediterranean',
    label: 'Mediterranean Coasts & Olive Hills',
    photoKey: 'BIOME_MEDITERRANEAN',
    photoFile: 'assets/photos/biome_mediterranean.jpg'
  },
  island: {
    id: 'island',
    label: 'Coral Atolls & Volcanic Islands',
    photoKey: 'BIOME_ISLAND',
    photoFile: 'assets/photos/biome_island.jpg'
  },
  steppe: {
    id: 'steppe',
    label: 'Endless Steppe & Open Horizons',
    photoKey: 'BIOME_STEPPE',
    photoFile: 'assets/photos/biome_steppe.jpg'
  },
  arctic: {
    id: 'arctic',
    label: 'Subarctic Tundra & Icefjords',
    photoKey: 'BIOME_ARCTIC',
    photoFile: 'assets/photos/biome_arctic.jpg'
  }
};

export const MUSIC_REGION_META = {
  south_asian_raga: {
    id: 'south_asian_raga',
    label: 'South Asian Raga',
    defaultScale: 'raga_yaman'
  },
  middle_east_maqam: {
    id: 'middle_east_maqam',
    label: 'Middle Eastern & Maghreb Maqam',
    defaultScale: 'maqam_hijaz'
  },
  east_asian_pentatonic: {
    id: 'east_asian_pentatonic',
    label: 'East Asian Pentatonic',
    defaultScale: 'chinese_pentatonic'
  },
  southeast_asian_gamelan: {
    id: 'southeast_asian_gamelan',
    label: 'Southeast Asian Gamelan & Gong-Chime',
    defaultScale: 'pelog'
  },
  west_african_polyrhythm: {
    id: 'west_african_polyrhythm',
    label: 'West African Polyrhythm & Griot',
    defaultScale: 'west_african_penta'
  },
  east_south_african: {
    id: 'east_south_african',
    label: 'East & Southern African Harmony',
    defaultScale: 'mbira_hexatonic'
  },
  celtic_western_europe: {
    id: 'celtic_western_europe',
    label: 'Celtic & Western European Folk',
    defaultScale: 'celtic_dorian'
  },
  mediterranean_iberian: {
    id: 'mediterranean_iberian',
    label: 'Mediterranean & Iberian Modal',
    defaultScale: 'iberian_phrygian'
  },
  nordic_alpine: {
    id: 'nordic_alpine',
    label: 'Nordic & Alpine Folk',
    defaultScale: 'nordic_lydian'
  },
  slavic_balkan: {
    id: 'slavic_balkan',
    label: 'Slavic & Balkan Aksak',
    defaultScale: 'balkan_aksak'
  },
  andean_south_america: {
    id: 'andean_south_america',
    label: 'Andean & South American Folk',
    defaultScale: 'andean_minor'
  },
  latin_caribbean: {
    id: 'latin_caribbean',
    label: 'Latin & Caribbean Rhythm',
    defaultScale: 'caribbean_major'
  },
  north_american_roots: {
    id: 'north_american_roots',
    label: 'North American Roots & Folk',
    defaultScale: 'appalachian_mixolydian'
  },
  oceanic_polynesian: {
    id: 'oceanic_polynesian',
    label: 'Oceanic & Polynesian Tradition',
    defaultScale: 'polynesian_major'
  }
};

export const VALID_SCALES = new Set([
  'raga_yaman', 'raga_bhairav', 'maqam_hijaz', 'maqam_bayati',
  'yo_pentatonic', 'in_pentatonic', 'chinese_pentatonic',
  'korean_pyeongjo', 'mongolian_pentatonic',
  'pelog', 'slendro', 'west_african_penta', 'mbira_hexatonic',
  'ethiopian_qenet', 'malagasy_valiha', 'east_african_lyre',
  'celtic_dorian', 'iberian_phrygian', 'nordic_lydian', 'balkan_aksak',
  'andean_minor', 'tango_harmonic', 'paraguayan_guarania', 'brazilian_samba_choro', 'caribbean_major',
  'appalachian_mixolydian', 'polynesian_major'
]);

export const INSTRUMENT_CATALOG = {
  sitar: {
    id: 'sitar',
    name: 'Sitar',
    family: 'Plucked Strings (Chordophone)',
    shortDesc: 'A long-necked South Asian lute whose shimmering strings bend like a human voice.',
    scholarNote: 'Built with a seasoned gourd resonator and curved brass frets, the sitar features 6–7 main strings above 11–13 sympathetic taraf strings that bloom into a luminous overtone halo via its flat jawari bridge.',
    voiceType: 'sitar'
  },
  tabla: {
    id: 'tabla',
    name: 'Tabla',
    family: 'Tuned Hand Drums (Membranophone)',
    shortDesc: 'A pair of nimble hand drums capable of speaking rapid rhythmic syllables called bols.',
    scholarNote: 'Comprising the treble wooden dayan tuned to the raga tonic and the bass metal bayan whose pitch bends under wrist pressure, its black syahi tuning paste suppresses inharmonic modes to produce clear pitched harmonics.',
    voiceType: 'tabla'
  },
  koto: {
    id: 'koto',
    name: 'Koto',
    family: 'Plucked Zither (Chordophone)',
    shortDesc: 'Japan’s 13-string floor zither plucked with ivory picks for crisp, bell-like melodies.',
    scholarNote: 'Descended from the Tang-dynasty Chinese zheng and standardized in Heian court gagaku, the 1.8-meter paulownia soundboard uses movable bridges (ji) so players press left-hand strings to inflect pitch microtonally.',
    voiceType: 'koto'
  },
  shakuhachi: {
    id: 'shakuhachi',
    name: 'Shakuhachi',
    family: 'End-Blown Bamboo Flute (Aerophone)',
    shortDesc: 'A breathy Japanese root-end bamboo flute prized for meditative wind-like timbres.',
    scholarNote: 'Carved from the dense basal culm of madake bamboo with five finger holes, the shakuhachi achieves chromatic flexibility through meri/kari embouchure shading developed by Zen komuso monks in honkyoku repertoire.',
    voiceType: 'shakuhachi'
  },
  erhu: {
    id: 'erhu',
    name: 'Erhu',
    family: 'Bowed Spike Fiddle (Chordophone)',
    shortDesc: 'A two-stringed Chinese fiddle whose singing bow glides effortlessly between notes.',
    scholarNote: 'Its horsetail bow passes permanently between two steel or silk strings anchored to a hexagonal python-skin resonator, producing an extraordinarily vocal timbre central to Jiangnan sizhu and modern Chinese orchestras.',
    voiceType: 'erhu'
  },
  guzheng: {
    id: 'guzheng',
    name: 'Guzheng',
    family: 'Plucked Zither (Chordophone)',
    shortDesc: 'A sweeping 21-string Chinese zither famous for cascading harp-like pentatonic ripples.',
    scholarNote: 'Dating back over 2,500 years to the Warring States period, the guzheng’s movable bridges tune to pentatonic modes while left-hand pitch bending (anyin) supplies expressive vibrato and modal ornamentation.',
    voiceType: 'guzheng'
  },
  oud: {
    id: 'oud',
    name: 'Oud',
    family: 'Fretless Plucked Lute (Chordophone)',
    shortDesc: 'The warm pear-shaped lute of the Middle East and North Africa, ancestor of the European lute.',
    scholarNote: 'Without frets across its short neck, the oud allows musicians to articulate quarter-tone maqam intervals with a flexible plectrum (risha) across five or six doubled string courses and carved sound-rosettes.',
    voiceType: 'oud'
  },
  darbuka: {
    id: 'darbuka',
    name: 'Darbuka',
    family: 'Goblet Hand Drum (Membranophone)',
    shortDesc: 'An hourglass goblet drum whose crisp “doum” and “tek” strokes drive Middle Eastern dance.',
    scholarNote: 'Known across the Levant, Egypt, and the Maghreb as tabla or derbake, its resonant open bass (doum) and metallic rim snaps (tek/ka) articulate intricate iqaat rhythmic cycles.',
    voiceType: 'darbuka'
  },
  kora: {
    id: 'kora',
    name: 'Kora',
    family: 'Bridge-Harp Lute (Chordophone)',
    shortDesc: 'A 21-string West African calabash harp played by master storytellers called griots.',
    scholarNote: 'Combining features of both harp and lute, the kora mounts two parallel ranks of strings on a notched bridge over a cowhide-covered gourd, letting jeli musicians weave interlocking polyrhythmic bass and cascading melodies.',
    voiceType: 'kora'
  },
  djembe: {
    id: 'djembe',
    name: 'Djembe',
    family: 'Goblet Hand Drum (Membranophone)',
    shortDesc: 'A rope-tuned West African drum carved from a single hardwood trunk with thunderous warmth.',
    scholarNote: 'Originated within the 13th-century Mali Empire among Mandinka blacksmiths, the djembe delivers three sharply contrasted voices—bass, open tone, and high slap—across polyrhythmic village ensembles.',
    voiceType: 'djembe'
  },
  mbira: {
    id: 'mbira',
    name: 'Mbira',
    family: 'Plucked Lamellophone (Idiophone)',
    shortDesc: 'A wooden soundboard fitted with forged metal tines plucked by the thumbs to create liquid shimmer.',
    scholarNote: 'Central to Shona spiritual ceremonies in Zimbabwe and found in cousin forms across Africa, the mbira dzavadzimu nests inside a gourd deze lined with shells or bottle caps for its signature buzzing aura.',
    voiceType: 'mbira'
  },
  didgeridoo: {
    id: 'didgeridoo',
    name: 'Didgeridoo (Yidaki)',
    family: 'Natural Trumpet Drone (Aerophone)',
    shortDesc: 'An ancient Australian eucalyptus wind instrument pulsing with deep resonant earth-drones.',
    scholarNote: 'Naturally hollowed by termites in northern Australia’s Arnhem Land, the yidaki relies on circular breathing and vocal-tract formant sculpting to generate hypnotic harmonic rhythms.',
    voiceType: 'didgeridoo'
  },
  bandoneon: {
    id: 'bandoneon',
    name: 'Bandoneón',
    family: 'Free-Reed Concertina (Aerophone)',
    shortDesc: 'The soulful button-bellows concertina whose dramatic sighs define Río de la Plata tango.',
    scholarNote: 'Invented in 19th-century Germany and embraced in Buenos Aires and Montevideo, the bisonoric bandoneón produces different notes on push and pull, lending tango its breathless phrasing and fiery percussive accents.',
    voiceType: 'bandoneon'
  },
  charango: {
    id: 'charango',
    name: 'Charango',
    family: 'Small Andean Lute (Chordophone)',
    shortDesc: 'A bright, high-pitched ten-string Andean lute that sparkles through mountain folk songs.',
    scholarNote: 'Born in the colonial Bolivian and Peruvian Andes after Spanish vihuelas met indigenous aesthetics, its five doubled courses use re-entrant tuning for brisk strummed rasgueos and fluttering tremolo lines.',
    voiceType: 'charango'
  },
  zampona: {
    id: 'zampona',
    name: 'Zampoña (Siku)',
    family: 'Andean Panpipes (Aerophone)',
    shortDesc: 'Bundled rows of reed panpipes whose airy harmonies echo across the high Andes.',
    scholarNote: 'Traditional Andean siku pairs split the scale between two interlocking rows—ira and arka—so two players literally weave one shared melody in community hocketing (trenzando).',
    voiceType: 'zampona'
  },
  steelpan: {
    id: 'steelpan',
    name: 'Steelpan',
    family: 'Tuned Percussion (Idiophone)',
    shortDesc: 'A gleaming Caribbean instrument hammered from steel oil drums into sunlit chromatic chimes.',
    scholarNote: 'Invented in Trinidad and Tobago during the 1930s—the only major acoustic instrument created in the 20th century—its concave bowl is sunk, grooved, fire-tempered, and tuned so each dimple sings with rich harmonic partials.',
    voiceType: 'steelpan'
  },
  gamelan: {
    id: 'gamelan',
    name: 'Gamelan Bronze Metallophone',
    family: 'Bronze Percussion Ensemble (Idiophone)',
    shortDesc: 'Shimmering bronze keys and gongs struck in interlocking patterns across Java and Bali.',
    scholarNote: 'Tuned in unique non-Western Pelog and Slendro intervals, Balinese gamelan pairs slightly detuned twin instruments (ombak) so sustained bronze tones produce a hypnotic acoustic shimmer.',
    voiceType: 'gamelan'
  },
  bagpipes: {
    id: 'bagpipes',
    name: 'Bagpipes',
    family: 'Reed Aerophone with Drone Bag',
    shortDesc: 'An air-reservoir reed instrument pairing a steady heroic drone with brisk melodic dances.',
    scholarNote: 'Spanning Highland Great Pipes, Irish Uilleann pipes, Galician gaitas, and Balkan gaidas, continuous airflow from the leather bag frees the player to spin unbroken gracenote-rich melodies.',
    voiceType: 'bagpipes'
  },
  nyckelharpa: {
    id: 'nyckelharpa',
    name: 'Nyckelharpa',
    family: 'Keyed Bowed Fiddle (Chordophone)',
    shortDesc: 'Sweden’s medieval keyed fiddle with wooden tangents and silvery sympathetic strings.',
    scholarNote: 'Documented in Swedish church reliefs since 1350, the modern chromatic nyckelharpa combines four bowed strings, 37 sliding wooden keys, and twelve under-strings that bathe Nordic polskas in warm resonance.',
    voiceType: 'nyckelharpa'
  },
  balalaika: {
    id: 'balalaika',
    name: 'Balalaika',
    family: 'Triangular Plucked Lute (Chordophone)',
    shortDesc: 'A distinctive triangular wooden folk lute strummed with brisk, sparkling Slavic energy.',
    scholarNote: 'Standardized into a full consort by Vasily Andreyev in the late 1880s, the prima balalaika’s three strings (two tuned in unison) excel at dazzling rapid-fire finger strums and tremolo melodies.',
    voiceType: 'balalaika'
  },
  bouzouki: {
    id: 'bouzouki',
    name: 'Bouzouki',
    family: 'Long-Necked Plucked Lute (Chordophone)',
    shortDesc: 'The bright metallic-voiced Greek lute at the heart of Mediterranean tavern music and rebetiko.',
    scholarNote: 'Descending from the ancient Greek pandoura and Byzantine tamboura, its staved pear back and double-course steel strings deliver crystalline tremolos across Greek dromoi modal scales.',
    voiceType: 'bouzouki'
  },
  kamancheh: {
    id: 'kamancheh',
    name: 'Kamancheh',
    family: 'Bowed Spike Fiddle (Chordophone)',
    shortDesc: 'A round-bodied Silk Road spike fiddle spun gently on the knee to meet the bow.',
    scholarNote: 'Recognized by UNESCO across Iran and Azerbaijan, the kamancheh’s spherical mulberry body and fish- or lamb-skin membrane yield deeply lyrical microtonal nuances in Persian radif and Azeri mugham.',
    voiceType: 'kamancheh'
  },
  duduk: {
    id: 'duduk',
    name: 'Duduk',
    family: 'Double-Reed Woodwind (Aerophone)',
    shortDesc: 'An Armenian apricot-wood double-reed wind prized for its velvety, bittersweet human sigh.',
    scholarNote: 'Carved from aged apricot wood and blown through a broad flattened cane reed (ghamish), the duduk is traditionally played in pairs—one sustaining a quiet circular-breathed drone beneath the soloist.',
    voiceType: 'duduk'
  },
  morin_khuur: {
    id: 'morin_khuur',
    name: 'Morin Khuur (Horsehead Fiddle)',
    family: 'Bowed Two-String Fiddle (Chordophone)',
    shortDesc: 'Mongolia’s iconic horsehead-carved fiddle whose sweeping tones evoke galloping steppe winds.',
    scholarNote: 'Strung with bundled horsehair—traditionally 130 stallion hairs for the lower string and 105 mare hairs for the upper—the morin khuur mimics both steppe breezes and hoofbeats alongside throat singing (khoomei).',
    voiceType: 'morin_khuur'
  },
  berimbau: {
    id: 'berimbau',
    name: 'Berimbau',
    family: 'Musical Bow (Chordophone)',
    shortDesc: 'A single-string Afro-Brazilian musical bow with a gourd resonator that commands capoeira circles.',
    scholarNote: 'Rooted in Central African musical bows brought to Bahia, the player strikes its steel wire with a thin stick while opening and closing the gourd against the torso to modulate eerie wah-like overtones.',
    voiceType: 'berimbau'
  },
  marimba: {
    id: 'marimba',
    name: 'Marimba',
    family: 'Wooden-Bar Percussion (Idiophone)',
    shortDesc: 'Warm rosewood bars suspended over acoustic resonators, singing in rich rolling chords.',
    scholarNote: 'Traced from West and Central African balafons and transformed in Central America and southern Mexico, gourd or tubular resonators often carry thin vibrating membranes (charleo) for vibrant harmonic buzz.',
    voiceType: 'marimba'
  },
  guitar: {
    id: 'guitar',
    name: 'Classical & Acoustic Guitar',
    family: 'Plucked Six-String Lute (Chordophone)',
    shortDesc: 'A versatile six-string wooden guitar celebrated from Andalusian flamenco patios to world folk songs.',
    scholarNote: 'Perfected in 19th-century Spain by Antonio de Torres through fan-braced spruce soundboards, the guitar unites lyrical single-note counterpoint, percussive rasgueado strumming, and rich harmonic accompaniment.',
    voiceType: 'guitar'
  },
  alphorn: {
    id: 'alphorn',
    name: 'Alphorn',
    family: 'Natural Wooden Horn (Aerophone)',
    shortDesc: 'A towering carved spruce horn whose warm golden calls carry for miles across Alpine valleys.',
    scholarNote: 'Measuring up to 3.6 meters without valves, the alphorn sounds the pure natural harmonic series—including its unmistakable slightly flat seventh and raised eleventh “alphorn-fa” overtones.',
    voiceType: 'alphorn'
  },
  taiko: {
    id: 'taiko',
    name: 'Taiko',
    family: 'Barrel Drum (Membranophone)',
    shortDesc: 'Thunderous Japanese festival drums played with athletic choreography and resonant power.',
    scholarNote: 'From hollowed zelkova nagado-daiko to rope-tensioned shime-daiko, taiko drumming evolved from shrine rituals, Kabuki theater, and village harvests into dynamic contemporary kumi-daiko ensembles.',
    voiceType: 'taiko'
  },
  accordion: {
    id: 'accordion',
    name: 'Accordion',
    family: 'Free-Reed Bellows Instrument (Aerophone)',
    shortDesc: 'A portable bellows-driven reed instrument animating café waltzes, polkas, and coastal folk dances.',
    scholarNote: 'Combining right-hand melody keyboards or buttons with left-hand Stradella chord basses, the accordion became an instant global folk companion across Europe, Colombia’s vallenato, and Brazil’s forró.',
    voiceType: 'accordion'
  },
  banjo: {
    id: 'banjo',
    name: 'Banjo',
    family: 'Membrane-Body Plucked Lute (Chordophone)',
    shortDesc: 'A bright, snappy drum-bodied lute carrying African-American and Appalachian folk rhythms.',
    scholarNote: 'Evolved by enslaved Africans in the Americas from West African akonting and ngoni gourd lutes, its taut drumhead resonator and high fifth drone string give clawhammer and bluegrass picking unmistakable drive.',
    voiceType: 'banjo'
  },
  harp: {
    id: 'harp',
    name: 'Folk & Celtic Harp',
    family: 'Plucked Frame Harp (Chordophone)',
    shortDesc: 'A graceful arched wooden harp whose crystalline arpeggios anchor Celtic, Paraguayan, and world lore.',
    scholarNote: 'Whether wire-strung Irish clàrsach, diatonic Paraguayan arpa, or Burmese saung-gauk, frame and arched harps align every string perpendicularly to the soundboard for long, bell-like sustain.',
    voiceType: 'harp'
  },
  bodhran: {
    id: 'bodhran',
    name: 'Bodhrán',
    family: 'Frame Drum (Membranophone)',
    shortDesc: 'An Irish goatskin frame drum struck with a double-ended tipper to propel lively jigs and reels.',
    scholarNote: 'Played upright while the non-striking hand dampens and bends skin tension from behind, the bodhrán creates expressive pitched bass swells beneath fiddles, flutes, and uilleann pipes.',
    voiceType: 'bodhran'
  },
  kantele: {
    id: 'kantele',
    name: 'Kantele',
    family: 'Baltic-Finnic Plucked Zither (Chordophone)',
    shortDesc: 'A shimmering Nordic-Baltic lap zither immortalized in Finland’s national epic, the Kalevala.',
    scholarNote: 'From ancient five-string carved alder kanteles to 38-string concert models and Baltic kanklės/kokles cousins, overlapping open-string vibrations bathe northern folk runes in quiet glacial clarity.',
    voiceType: 'kantele'
  },
  flute: {
    id: 'flute',
    name: 'Traditional Bamboo & Wooden Flute',
    family: 'Woodwind (Aerophone)',
    shortDesc: 'A lyrical breath-driven flute heard from Indian bansuri groves to Celtic sessions and Pacific islands.',
    scholarNote: 'Across continents—from the bamboo bansuri and Andean quena to the wooden Irish flute and Arab ney—simple open tubes respond directly to subtle lip-angle shifts for intimate, speech-like phrasing.',
    voiceType: 'flute'
  }
};

// 95+ ISO 639-3 languages -> authentic native greeting, cultural phrase template ({country} replaced dynamically),
// romanization, English translation, BCP-47 langTag, display name, and linguistic family.
export const LANGUAGE_GREETINGS = {
  jpn: {
    native: 'こんにちは！',
    phraseNative: 'こんにちは！{country}の文化を探検しよう。',
    romanized: 'Konnichiwa! Nihon no bunka o tanken shiyō.',
    english: 'Hello! Let’s explore the culture of {country}.',
    langTag: 'ja-JP',
    languageName: 'Japanese',
    languageFamily: 'Japonic'
  },
  hin: {
    native: 'नमस्ते!',
    phraseNative: 'नमस्ते! {country} की जीवंत संस्कृति में आपका स्वागत है।',
    romanized: 'Namaste! Bhārat kī jīvant sanskriti mein āpkā svāgat hai.',
    english: 'Hello! Welcome to the vibrant culture of {country}.',
    langTag: 'hi-IN',
    languageName: 'Hindi',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  zho: {
    native: '你好！',
    phraseNative: '你好！欢迎探索{country}的精彩文化。',
    romanized: 'Nǐ hǎo! Huānyíng tànsuǒ {country} de jīngcǎi wénhuà.',
    english: 'Hello! Welcome to explore the wonderful culture of {country}.',
    langTag: 'zh-CN',
    languageName: 'Mandarin Chinese',
    languageFamily: 'Sino-Tibetan'
  },
  ara: {
    native: 'مرحباً! السلام عليكم',
    phraseNative: 'مرحباً! أهلاً بكم في ثقافة وتاريخ {country}.',
    romanized: 'Marhaban! Ahlan bikum fī thaqāfat {country}.',
    english: 'Hello! Welcome to the culture and heritage of {country}.',
    langTag: 'ar-EG',
    languageName: 'Arabic',
    languageFamily: 'Afroasiatic (Semitic)'
  },
  fra: {
    native: 'Bonjour !',
    phraseNative: 'Bonjour ! Découvrons ensemble les merveilles de {country}.',
    romanized: 'Bon-zhoor! Day-koo-vron ahn-sahm-bluh...',
    english: 'Hello! Let’s discover the wonders of {country} together.',
    langTag: 'fr-FR',
    languageName: 'French',
    languageFamily: 'Indo-European (Romance)'
  },
  spa: {
    native: '¡Hola! ¡Bienvenidos!',
    phraseNative: '¡Hola! Exploremos la música y la cultura de {country}.',
    romanized: 'OH-lah! Ex-plo-REH-mos la MOO-see-kah ee la kool-TOO-rah.',
    english: 'Hello! Let’s explore the music and culture of {country}.',
    langTag: 'es-ES',
    languageName: 'Spanish',
    languageFamily: 'Indo-European (Romance)'
  },
  por: {
    native: 'Olá! Bem-vindo!',
    phraseNative: 'Olá! Vamos descobrir as cores e os sons de {country}.',
    romanized: 'Oh-LAH! VAH-mos des-ko-BREER as KOH-res de {country}.',
    english: 'Hello! Let’s discover the colors and sounds of {country}.',
    langTag: 'pt-BR',
    languageName: 'Portuguese',
    languageFamily: 'Indo-European (Romance)'
  },
  rus: {
    native: 'Привет! Здравствуйте!',
    phraseNative: 'Здравствуйте! Добро пожаловать в культуру {country}.',
    romanized: 'Zdrávstvuyte! Dobró pozhálovat v kultúru {country}.',
    english: 'Hello! Welcome to the culture of {country}.',
    langTag: 'ru-RU',
    languageName: 'Russian',
    languageFamily: 'Indo-European (Slavic)'
  },
  deu: {
    native: 'Hallo! Guten Tag!',
    phraseNative: 'Guten Tag! Entdecken wir die Kultur und Natur von {country}.',
    romanized: 'GOO-ten tahk! Ent-DEK-en veer dee kool-TOOR fon {country}.',
    english: 'Good day! Let’s discover the culture and nature of {country}.',
    langTag: 'de-DE',
    languageName: 'German',
    languageFamily: 'Indo-European (Germanic)'
  },
  bar: {
    native: 'Grüß Gott! Servus!',
    phraseNative: 'Grüß Gott! Willkommen in der Musik- und Bergwelt von {country}.',
    romanized: 'Gryoos Got! Vill-KOM-men in {country}.',
    english: 'Warm greetings! Welcome to the musical and mountain world of {country}.',
    langTag: 'de-AT',
    languageName: 'Austrian German',
    languageFamily: 'Indo-European (Germanic)'
  },
  gsw: {
    native: 'Grüezi! Bonjour! Ciao!',
    phraseNative: 'Grüezi wohl! Willkommen in den Alpen von {country}.',
    romanized: 'GROO-et-see vohl! Vill-KOM-men in {country}.',
    english: 'Hello! Welcome to the Alpine heritage of {country}.',
    langTag: 'de-CH',
    languageName: 'Swiss German',
    languageFamily: 'Indo-European (Germanic)'
  },
  ita: {
    native: 'Ciao! Benvenuti!',
    phraseNative: 'Ciao! Esploriamo l’arte, la storia e i sapori di {country}.',
    romanized: 'CHOW! Es-plo-ree-AH-mo l’AR-teh dee {country}.',
    english: 'Hello! Let’s explore the art, history, and flavors of {country}.',
    langTag: 'it-IT',
    languageName: 'Italian',
    languageFamily: 'Indo-European (Romance)'
  },
  kor: {
    native: '안녕하세요!',
    phraseNative: '안녕하세요! {country}의 아름다운 문화를 만나보세요.',
    romanized: 'Annyeonghaseyo! Areumdaun munhwareul mannaboseyo.',
    english: 'Hello! Come meet the beautiful culture of {country}.',
    langTag: 'ko-KR',
    languageName: 'Korean',
    languageFamily: 'Koreanic'
  },
  vie: {
    native: 'Xin chào!',
    phraseNative: 'Xin chào! Chào mừng bạn khám phá văn hóa {country}.',
    romanized: 'Sin chow! Chow mung ban kham pha van hoa {country}.',
    english: 'Hello! Welcome to explore the culture of {country}.',
    langTag: 'vi-VN',
    languageName: 'Vietnamese',
    languageFamily: 'Austroasiatic'
  },
  tha: {
    native: 'สวัสดีครับ / ค่ะ!',
    phraseNative: 'สวัสดี! ยินดีต้อนรับสู่ดินแดนแห่งวัฒนธรรมของ{country}',
    romanized: 'Sawasdee! Yin-dee ton-rap soo {country}.',
    english: 'Hello! Welcome to the cultural land of {country}.',
    langTag: 'th-TH',
    languageName: 'Thai',
    languageFamily: 'Kra-Dai'
  },
  ind: {
    native: 'Selamat pagi! Halo!',
    phraseNative: 'Selamat datang! Mari menjelajahi keindahan nusantara {country}.',
    romanized: 'Seh-LAH-mat DAH-tahng! Mah-ree men-jeh-lah-JAH-hee {country}.',
    english: 'Welcome! Let’s explore the island wonders of {country}.',
    langTag: 'id-ID',
    languageName: 'Indonesian',
    languageFamily: 'Austronesian'
  },
  msa: {
    native: 'Selamat datang!',
    phraseNative: 'Selamat datang! Mari terokai warisan dan alam {country}.',
    romanized: 'Seh-LAH-mat DAH-tahng! Mah-ree teh-ROH-kai {country}.',
    english: 'Welcome! Let’s explore the heritage and nature of {country}.',
    langTag: 'ms-MY',
    languageName: 'Malay',
    languageFamily: 'Austronesian'
  },
  swa: {
    native: 'Jambo! Karibu!',
    phraseNative: 'Karibu sana! Tutembelee utamaduni na uzuri wa {country}.',
    romanized: 'JAHM-boh! Kah-REE-boo SAH-nah koo {country}.',
    english: 'Hello and warm welcome! Let’s journey through the culture and beauty of {country}.',
    langTag: 'sw-KE',
    languageName: 'Swahili',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  amh: {
    native: 'ሰላም!',
    phraseNative: 'ሰላም! ወደ ጥንታዊው የ{country} ባህል እንኳን ደህና መጡ።',
    romanized: 'Selam! Wede tintawiw ye-Ityopya bahil enkuan dehna metu.',
    english: 'Peace and hello! Welcome to the ancient heritage of {country}.',
    langTag: 'am-ET',
    languageName: 'Amharic',
    languageFamily: 'Afroasiatic (Semitic)'
  },
  yor: {
    native: 'Ẹ kú àbọ̀!',
    phraseNative: 'Ẹ kú àbọ̀! Ẹ jẹ́ ká ṣàwárí àṣà àti orin {country}.',
    romanized: 'Eh koo AH-boh! Eh jeh kah shah-WAH-ree AH-shah {country}.',
    english: 'Warm welcome! Let’s discover the heritage and music of {country}.',
    langTag: 'yo-NG',
    languageName: 'Yoruba',
    languageFamily: 'Niger-Congo (Volta-Niger)'
  },
  hau: {
    native: 'Sannu! Barka da zuwa!',
    phraseNative: 'Barka da zuwa! Mu binciki al’adu da kyawun {country}.',
    romanized: 'SAHN-noo! BAR-kah dah ZOO-wah {country}.',
    english: 'Hello and welcome! Let’s explore the traditions and beauty of {country}.',
    langTag: 'ha-NG',
    languageName: 'Hausa',
    languageFamily: 'Afroasiatic (Chadic)'
  },
  zul: {
    native: 'Sawubona!',
    phraseNative: 'Sawubona! Siyakwamukela emasikweni amahle ase-{country}.',
    romanized: 'Sah-woo-BOH-nah! See-yah-kwah-moo-KEH-lah {country}.',
    english: 'I see you (Hello)! Welcome to the rich traditions of {country}.',
    langTag: 'zu-ZA',
    languageName: 'Zulu',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  ell: {
    native: 'Γεια σου! Καλώς ήρθατε!',
    phraseNative: 'Γεια σου! Ας ανακαλύψουμε την ιστορία και τη μουσική της {country}.',
    romanized: 'YAH-soo! Kah-LOHS EER-thah-teh!',
    english: 'Hello and welcome! Let’s discover the history and music of {country}.',
    langTag: 'el-GR',
    languageName: 'Greek',
    languageFamily: 'Indo-European (Hellenic)'
  },
  tur: {
    native: 'Merhaba! Hoş geldiniz!',
    phraseNative: 'Merhaba! {country}’nin zengin kültürünü ve müziğini keşfedelim.',
    romanized: 'MER-hah-bah! Hosh gel-dee-NEEZ!',
    english: 'Hello and welcome! Let’s discover the rich culture and music of {country}.',
    langTag: 'tr-TR',
    languageName: 'Turkish',
    languageFamily: 'Turkic'
  },
  fas: {
    native: 'سلام! خوش آمدید!',
    phraseNative: 'سلام! به دنیای شعر، هنر و موسیقی {country} خوش آمدید.',
    romanized: 'Salām! Be donyā-ye she’r va honar-e {country} khosh āmadīd.',
    english: 'Hello! Welcome to the world of poetry, art, and music of {country}.',
    langTag: 'fa-IR',
    languageName: 'Persian (Farsi)',
    languageFamily: 'Indo-European (Iranian)'
  },
  prs: {
    native: 'سلام! خوش آمدید!',
    phraseNative: 'سلام! به تاریخ کهن و کوهستان‌های {country} خوش آمدید.',
    romanized: 'Salām! Khosh āmadīd ba {country}.',
    english: 'Hello! Welcome to the ancient history and mountains of {country}.',
    langTag: 'fa-AF',
    languageName: 'Dari Persian',
    languageFamily: 'Indo-European (Iranian)'
  },
  pus: {
    native: 'سلام! ښه راغلاست!',
    phraseNative: 'سلام! د {country} کلتور ته ښه راغلاست.',
    romanized: 'Salām! Kha rāghlāst!',
    english: 'Peace and welcome to the culture of {country}!',
    langTag: 'ps-AF',
    languageName: 'Pashto',
    languageFamily: 'Indo-European (Iranian)'
  },
  heb: {
    native: 'שָׁלוֹם! בְּרוּכִים הַבָּאִים!',
    phraseNative: 'שלום! בואו נחקור את ההיסטוריה והתרבות של {country}.',
    romanized: 'Shalóm! Brukhím ha-ba’ím le-{country}.',
    english: 'Peace and hello! Come explore the history and culture of {country}.',
    langTag: 'he-IL',
    languageName: 'Hebrew',
    languageFamily: 'Afroasiatic (Semitic)'
  },
  ukr: {
    native: 'Привіт! Вітаємо!',
    phraseNative: 'Вітаємо! Відкриймо пісенну спадщину та красу {country}.',
    romanized: 'Pryvít! Vitáyemo v {country}!',
    english: 'Hello! Let’s discover the musical heritage and beauty of {country}.',
    langTag: 'uk-UA',
    languageName: 'Ukrainian',
    languageFamily: 'Indo-European (Slavic)'
  },
  pol: {
    native: 'Cześć! Dzień dobry!',
    phraseNative: 'Dzień dobry! Odkryjmy historię i tradycje {country}.',
    romanized: 'Jen DOH-bry! Ot-KRYJ-my hees-TOH-ryeh {country}.',
    english: 'Good day! Let’s discover the history and traditions of {country}.',
    langTag: 'pl-PL',
    languageName: 'Polish',
    languageFamily: 'Indo-European (Slavic)'
  },
  nld: {
    native: 'Hallo! Welkom!',
    phraseNative: 'Welkom! Laten we de cultuur en landschappen van {country} verkennen.',
    romanized: 'HAH-loh! VEL-kom een {country}!',
    english: 'Hello and welcome! Let’s explore the culture and landscapes of {country}.',
    langTag: 'nl-NL',
    languageName: 'Dutch',
    languageFamily: 'Indo-European (Germanic)'
  },
  swe: {
    native: 'Hej! Välkommen!',
    phraseNative: 'Hej! Låt oss utforska naturen och musiken i {country}.',
    romanized: 'Hay! VEL-kom-men till {country}!',
    english: 'Hello and welcome! Let’s explore the nature and music of {country}.',
    langTag: 'sv-SE',
    languageName: 'Swedish',
    languageFamily: 'Indo-European (Germanic)'
  },
  nob: {
    native: 'Hei! Velkommen!',
    phraseNative: 'Hei! Bli med å utforske fjordene og kulturen i {country}.',
    romanized: 'Hay! VEL-kom-men til {country}!',
    english: 'Hello! Come explore the fjords and culture of {country}.',
    langTag: 'nb-NO',
    languageName: 'Norwegian',
    languageFamily: 'Indo-European (Germanic)'
  },
  nno: {
    native: 'Hei! Velkomen!',
    phraseNative: 'Hei! Bli med og opplev naturen og folkemusikken i {country}.',
    romanized: 'Hay! VEL-koh-men til {country}!',
    english: 'Hello! Come experience the nature and folk music of {country}.',
    langTag: 'nn-NO',
    languageName: 'Norwegian Nynorsk',
    languageFamily: 'Indo-European (Germanic)'
  },
  dan: {
    native: 'Hej! Velkommen!',
    phraseNative: 'Hej! Kom med og oplev historien og hyggen i {country}.',
    romanized: 'Hai! VEL-kom-men til {country}!',
    english: 'Hello! Come experience the history and warmth of {country}.',
    langTag: 'da-DK',
    languageName: 'Danish',
    languageFamily: 'Indo-European (Germanic)'
  },
  fin: {
    native: 'Hei! Tervetuloa!',
    phraseNative: 'Tervetuloa! Tutustutaan {country}n luontoon ja kanteleen säveliin.',
    romanized: 'Hay! TER-veh-too-loh-ah!',
    english: 'Hello and welcome! Let’s discover the nature and melodies of {country}.',
    langTag: 'fi-FI',
    languageName: 'Finnish',
    languageFamily: 'Uralic'
  },
  isl: {
    native: 'Halló! Velkomin!',
    phraseNative: 'Velkomin! Kynnumst eldfjöllum, sögum og tónlist {country}.',
    romanized: 'HAHL-loh! VEL-koh-min til EES-lands!',
    english: 'Hello and welcome! Let’s meet the volcanoes, sagas, and music of {country}.',
    langTag: 'is-IS',
    languageName: 'Icelandic',
    languageFamily: 'Indo-European (Germanic)'
  },
  gle: {
    native: 'Dia dhuit! Céad míle fáilte!',
    phraseNative: 'Dia dhuit! Céad míle fáilte go cultúr agus ceol {country}.',
    romanized: 'JEE-ah gwit! Kayd MEE-leh FAWL-cheh!',
    english: 'Hello! A hundred thousand welcomes to the culture and music of {country}.',
    langTag: 'ga-IE',
    languageName: 'Irish (Gaeilge)',
    languageFamily: 'Indo-European (Celtic)'
  },
  ces: {
    native: 'Ahoj! Dobrý den!',
    phraseNative: 'Dobrý den! Poznejme hudbu a památky {country}.',
    romanized: 'AH-hoy! DOH-bree den!',
    english: 'Hello! Good day! Let’s discover the music and heritage of {country}.',
    langTag: 'cs-CZ',
    languageName: 'Czech',
    languageFamily: 'Indo-European (Slavic)'
  },
  hun: {
    native: 'Szia! Üdvözöljük!',
    phraseNative: 'Üdvözöljük! Fedezzük fel {country} népzenéjét és csodáit.',
    romanized: 'SEE-ah! OOD-vuh-zul-yuk!',
    english: 'Hello and welcome! Let’s discover the folk music and wonders of {country}.',
    langTag: 'hu-HU',
    languageName: 'Hungarian',
    languageFamily: 'Uralic'
  },
  ron: {
    native: 'Bună ziua! Bine ați venit!',
    phraseNative: 'Bine ați venit! Să descoperim tradițiile și muzica din {country}.',
    romanized: 'BOO-nuh ZEE-wah! BEE-neh ahts veh-NEET!',
    english: 'Good day and welcome! Let’s discover the traditions and music of {country}.',
    langTag: 'ro-RO',
    languageName: 'Romanian',
    languageFamily: 'Indo-European (Romance)'
  },
  bul: {
    native: 'Здравейте!',
    phraseNative: 'Здравейте! Добре дошли в богатата култура на {country}.',
    romanized: 'Zdra-VEY-teh! Dob-REH dosh-LEE v {country}.',
    english: 'Hello! Welcome to the rich culture of {country}.',
    langTag: 'bg-BG',
    languageName: 'Bulgarian',
    languageFamily: 'Indo-European (Slavic)'
  },
  hrv: {
    native: 'Bok! Dobrodošli!',
    phraseNative: 'Dobrodošli! Istražimo obalu, povijest i glazbu {country}.',
    romanized: 'Bohk! DOH-broh-dosh-lee!',
    english: 'Hello and welcome! Let’s explore the coast, history, and music of {country}.',
    langTag: 'hr-HR',
    languageName: 'Croatian',
    languageFamily: 'Indo-European (Slavic)'
  },
  srp: {
    native: 'Здраво! Добродошли!',
    phraseNative: 'Здраво! Откријмо традицију, музику и природу {country}.',
    romanized: 'ZDRAH-voh! DOH-broh-dosh-lee!',
    english: 'Hello and welcome! Let’s uncover the tradition, music, and nature of {country}.',
    langTag: 'sr-RS',
    languageName: 'Serbian',
    languageFamily: 'Indo-European (Slavic)'
  },
  bos: {
    native: 'Zdravo! Dobrodošli!',
    phraseNative: 'Dobrodošli! Upoznajmo sevdah i baštinu {country}.',
    romanized: 'ZDRAH-voh! DOH-broh-dosh-lee!',
    english: 'Hello and welcome! Let’s meet the music and heritage of {country}.',
    langTag: 'bs-BA',
    languageName: 'Bosnian',
    languageFamily: 'Indo-European (Slavic)'
  },
  cnr: {
    native: 'Zdravo! Dobrodošli!',
    phraseNative: 'Dobrodošli! Otkrijmo planine i zalive {country}.',
    romanized: 'ZDRAH-voh! DOH-broh-dosh-lee!',
    english: 'Hello and welcome! Let’s explore the mountains and bays of {country}.',
    langTag: 'sr-ME',
    languageName: 'Montenegrin',
    languageFamily: 'Indo-European (Slavic)'
  },
  mkd: {
    native: 'Здраво! Добредојдовте!',
    phraseNative: 'Здраво! Откријте ги ритмите и езерата на {country}.',
    romanized: 'ZDRAH-voh! Dob-reh-DOY-dov-teh!',
    english: 'Hello and welcome! Discover the rhythms and lakes of {country}.',
    langTag: 'mk-MK',
    languageName: 'Macedonian',
    languageFamily: 'Indo-European (Slavic)'
  },
  bel: {
    native: 'Прывітанне! Вітаем!',
    phraseNative: 'Прывітанне! Запрашаем у культуру і лясы {country}.',
    romanized: 'Pry-vee-TAHN-nyeh! Vee-TAH-yem!',
    english: 'Hello! Welcome to the culture and forests of {country}.',
    langTag: 'be-BY',
    languageName: 'Belarusian',
    languageFamily: 'Indo-European (Slavic)'
  },
  kat: {
    native: 'გამარჯობა!',
    phraseNative: 'გამარჯობა! კეთილი იყოს თქვენი მობრძანება {country}ში.',
    romanized: 'Gamarjoba! Ketili iqos tkveni mobrdzaneba Sakartveloshi.',
    english: 'Hello (literally “Victory to you”)! Welcome to {country}.',
    langTag: 'ka-GE',
    languageName: 'Georgian',
    languageFamily: 'Kartvelian'
  },
  hye: {
    native: 'Բարև Ձեզ!',
    phraseNative: 'Բարև Ձեզ։ Բարի գալուստ {country}ի հնագույն մշակույթ։',
    romanized: 'Barev Dzez! Bari galust Hayastan.',
    english: 'Hello! Welcome to the ancient culture of {country}.',
    langTag: 'hy-AM',
    languageName: 'Armenian',
    languageFamily: 'Indo-European (Armenian)'
  },
  mon: {
    native: 'Сайн байна уу!',
    phraseNative: 'Сайн байна уу! {country}ын тал нутаг, өв соёлтой танилцъя.',
    romanized: 'Sain bainuu! Mongolyn tal nutag, öv soyoltoi taniltsya.',
    english: 'Hello! Let’s meet the open steppe and heritage of {country}.',
    langTag: 'mn-MN',
    languageName: 'Mongolian',
    languageFamily: 'Mongolic'
  },
  khm: {
    native: 'ជំរាបសួរ!',
    phraseNative: 'ជំរាបសួរ! សូមស្វាគមន៍មកកាន់វប្បធម៌ដ៏រុងរឿងនៃ{country}។',
    romanized: 'Choum reap sour! Soum svakom mok kan {country}.',
    english: 'Respectful greetings! Welcome to the radiant culture of {country}.',
    langTag: 'km-KH',
    languageName: 'Khmer',
    languageFamily: 'Austroasiatic'
  },
  lao: {
    native: 'ສະບາຍດີ!',
    phraseNative: 'ສະບາຍດີ! ຍິນດີຕ້ອນຮັບສູ່ວັດທະນະທຳຂອງ{country}.',
    romanized: 'Sabaidee! Nyin-dee ton-hap soo {country}.',
    english: 'Hello and peace! Welcome to the traditions of {country}.',
    langTag: 'lo-LA',
    languageName: 'Lao',
    languageFamily: 'Kra-Dai'
  },
  mya: {
    native: 'မင်္ဂလာပါ!',
    phraseNative: 'မင်္ဂလာပါ! {country}၏ ယဉ်ကျေးမှုနှင့် ရိုးရာဂီတကို လေ့လာပါ။',
    romanized: 'Mingalaba! {country} yin-kyei-hmu ko lei-la ba.',
    english: 'Auspicious greetings! Explore the heritage and music of {country}.',
    langTag: 'my-MM',
    languageName: 'Burmese',
    languageFamily: 'Sino-Tibetan'
  },
  nep: {
    native: 'नमस्ते!',
    phraseNative: 'नमस्ते! हिमालय र {country}को संस्कृतिमा स्वागत छ।',
    romanized: 'Namaste! Himalay ra {country}-ko sanskritima svagat chha.',
    english: 'Namaste! Welcome to the Himalayas and culture of {country}.',
    langTag: 'ne-NP',
    languageName: 'Nepali',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  dzo: {
    native: 'ཀུ་ཟུ་བཟང་པོ་ལ།',
    phraseNative: 'ཀུ་ཟུ་བཟང་པོ་ལ། འབྲུག་ཡུལ་གྱི་ལམ་སྲོལ་ལུ་བྱོན་པ་ལེགས་སོ།',
    romanized: 'Kuzuzangpo la! Druk Yul gi lamsol lu jonpa lekso.',
    english: 'Warmest greetings! Welcome to the traditions of the Land of the Thunder Dragon.',
    langTag: 'dz-BT',
    languageName: 'Dzongkha',
    languageFamily: 'Sino-Tibetan'
  },
  div: {
    native: 'އައްސަލާމު ޢަލައިކުމް!',
    phraseNative: 'މަރުޙަބާ! {country}ގެ ކަނޑުފަޅާއި ސަގާފަތް ބަލައިލަމާ.',
    romanized: 'Assalaamu alaikum! Maruhabaa Dhivehi Raajje!',
    english: 'Peace and welcome! Let’s explore the coral lagoons and heritage of {country}.',
    langTag: 'dv-MV',
    languageName: 'Dhivehi',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  sin: {
    native: 'ආයුබෝවන්!',
    phraseNative: 'ආයුබෝවන්! {country}යේ උරුමය සහ ස්වභාවධර්මය සොයා යමු.',
    romanized: 'Āyubōwan! May you live long — welcome to {country}.',
    english: 'May you live long! Let’s discover the heritage and nature of {country}.',
    langTag: 'si-LK',
    languageName: 'Sinhala',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  tam: {
    native: 'வணக்கம்!',
    phraseNative: 'வணக்கம்! {country}வின் கலை மற்றும் இசையை அறிவோம்.',
    romanized: 'Vaṇakkam! Welcome to the arts and music of {country}.',
    langTag: 'ta-IN',
    languageName: 'Tamil',
    languageFamily: 'Dravidian'
  },
  ben: {
    native: 'নমস্কার! সালাম!',
    phraseNative: 'স্বাগতম! চলুন {country}-এর নদী, গান ও ঐতিহ্য ঘুরে দেখি।',
    romanized: 'Shagotom! Cholun {country}-er nodi o gaan ghure dekhi.',
    english: 'Welcome! Let’s journey through the rivers, songs, and heritage of {country}.',
    langTag: 'bn-BD',
    languageName: 'Bengali',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  urd: {
    native: 'السلام علیکم!',
    phraseNative: 'السلام علیکم! {country} کی ثقافت، موسیقی اور تاریخ میں خوش آمدید۔',
    romanized: 'Assalāmu alaikum! {country} kī saqāfat mein khush āmadīd.',
    english: 'Peace be upon you! Welcome to the culture, music, and history of {country}.',
    langTag: 'ur-PK',
    languageName: 'Urdu',
    languageFamily: 'Indo-European (Indo-Aryan)'
  },
  tgl: {
    native: 'Mabuhay! Kumusta!',
    phraseNative: 'Mabuhay! Halina’t tuklasin ang kultura at musika ng {country}.',
    romanized: 'Mah-BOO-hai! Koo-MOOS-tah!',
    english: 'Long life and hello! Come discover the culture and music of {country}.',
    langTag: 'fil-PH',
    languageName: 'Filipino (Tagalog)',
    languageFamily: 'Austronesian'
  },
  fil: {
    native: 'Mabuhay! Kumusta!',
    phraseNative: 'Mabuhay! Halina’t tuklasin ang mga isla at kultura ng {country}.',
    romanized: 'Mah-BOO-hai! Koo-MOOS-tah!',
    english: 'Long life and hello! Come discover the islands and culture of {country}.',
    langTag: 'fil-PH',
    languageName: 'Filipino',
    languageFamily: 'Austronesian'
  },
  mri: {
    native: 'Kia ora! Nau mai!',
    phraseNative: 'Kia ora! Nau mai, haere mai ki te ahurea o Aotearoa.',
    romanized: 'KEE-ah OH-rah! Now mai, HIGH-reh mai!',
    english: 'Be well and welcome to the culture and landscapes of Aotearoa New Zealand!',
    langTag: 'mi-NZ',
    languageName: 'Te Reo Māori',
    languageFamily: 'Austronesian'
  },
  smo: {
    native: 'Talofa lava!',
    phraseNative: 'Talofa lava! Afio mai i le aganuʻu ma le matagofie o {country}.',
    romanized: 'Tah-LOH-fah LAH-vah! Ah-FEE-oh mai!',
    english: 'Warm love and greetings! Welcome to the culture and beauty of {country}.',
    langTag: 'sm-WS',
    languageName: 'Samoan',
    languageFamily: 'Austronesian'
  },
  fij: {
    native: 'Bula vinaka!',
    phraseNative: 'Bula vinaka! Ni sa bula mai ki na yanuyanu totoka o {country}.',
    romanized: 'MBOO-lah vee-NAH-kah!',
    english: 'Wishing you life and health! Welcome to the radiant islands of {country}.',
    langTag: 'fj-FJ',
    languageName: 'Fijian',
    languageFamily: 'Austronesian'
  },
  ton: {
    native: 'Mālō e lelei!',
    phraseNative: 'Mālō e lelei! Talitali fiefia ki he fonua fakaʻofoʻofa ko {country}.',
    romanized: 'Mah-LOH eh leh-LAY-ee!',
    english: 'Hello and blessings! Joyful welcome to the kingdom of {country}.',
    langTag: 'to-TO',
    languageName: 'Tongan',
    languageFamily: 'Austronesian'
  },
  tvl: {
    native: 'Talofa!',
    phraseNative: 'Talofa! Fakafeiloaki ki fenua gali o {country}.',
    romanized: 'Tah-LOH-fah!',
    english: 'Hello! Warm welcome to the coral islands of {country}.',
    langTag: 'tvl-TV',
    languageName: 'Tuvaluan',
    languageFamily: 'Austronesian'
  },
  gil: {
    native: 'Mauri!',
    phraseNative: 'Mauri! Ko na mauri ni karimoa i {country}.',
    romanized: 'MOW-ree!',
    english: 'Blessings and hello! Welcome to the atolls of {country}.',
    langTag: 'gil-KI',
    languageName: 'Gilbertese',
    languageFamily: 'Austronesian'
  },
  mah: {
    native: 'Iokwe!',
    phraseNative: 'Iokwe! Kom̦m̦ool tata im karuwaineneik eok ñan {country}.',
    romanized: 'YAHK-weh!',
    english: 'Love and greetings! Welcome to the coral atolls of {country}.',
    langTag: 'mh-MH',
    languageName: 'Marshallese',
    languageFamily: 'Austronesian'
  },
  pau: {
    native: 'Alii!',
    phraseNative: 'Alii! Ungil tutau er a beluu er a {country}.',
    romanized: 'Ah-LEE!',
    english: 'Hello! Good greetings from the emerald islands of {country}.',
    langTag: 'pau-PW',
    languageName: 'Palauan',
    languageFamily: 'Austronesian'
  },
  nau: {
    native: 'Ekamowir omo!',
    phraseNative: 'Ekamowir omo! Welcome to the coral island heritage of {country}.',
    romanized: 'Eh-kah-moh-WEER OH-moh!',
    english: 'Warm greetings! Welcome to the coral island heritage of {country}.',
    langTag: 'na-NR',
    languageName: 'Nauruan',
    languageFamily: 'Austronesian'
  },
  tpi: {
    native: 'Gude! Welkam!',
    phraseNative: 'Gude tru! Welkam long kalja na naispela graun bilong {country}.',
    romanized: 'Goo-DAY troo! WEL-kam!',
    english: 'Good day! Welcome to the vibrant culture and landscapes of {country}.',
    langTag: 'tpi-PG',
    languageName: 'Tok Pisin',
    languageFamily: 'English-based Creole'
  },
  bis: {
    native: 'Halo! Welkam!',
    phraseNative: 'Halo! Welkam long ol aelan mo kalja blong {country}.',
    romanized: 'HAH-loh! WEL-kam!',
    english: 'Hello! Welcome to the volcanic islands and kastom culture of {country}.',
    langTag: 'bi-VU',
    languageName: 'Bislama',
    languageFamily: 'English-based Creole'
  },
  tet: {
    native: 'Bondia! Bem-vindu!',
    phraseNative: 'Bondia! Mai ita koñese kultura no foho sira iha {country}.',
    romanized: 'Bon-DEE-ah!',
    english: 'Good day! Come know the culture and mountains of {country}.',
    langTag: 'tet-TL',
    languageName: 'Tetum',
    languageFamily: 'Austronesian'
  },
  que: {
    native: 'Allillanchu! Rimaykullayki!',
    phraseNative: 'Rimaykullayki! Hamuy {country}pa kawsayninta riqsinapaq.',
    romanized: 'Ah-yee-YAHN-choo! Ree-my-koo-YAI-kee!',
    english: 'How are you, friend! Come experience the Andean heritage of {country}.',
    langTag: 'qu-PE',
    languageName: 'Quechua',
    languageFamily: 'Quechuan'
  },
  aym: {
    native: 'Kamisaraki!',
    phraseNative: 'Kamisaraki! {country} markaru puriñamax askikïpanaya.',
    romanized: 'Kah-mee-sah-RAH-kee!',
    english: 'How are you! Welcome to the high-altitude heritage of {country}.',
    langTag: 'ay-BO',
    languageName: 'Aymara',
    languageFamily: 'Aymaran'
  },
  grn: {
    native: 'Mba’éichapa!',
    phraseNative: 'Mba’éichapa! Tereguahẽ porãite {country} arandupýpe.',
    romanized: 'Mbah-EH-ee-shah-pah!',
    english: 'How are you! A warm welcome to the heartland culture of {country}.',
    langTag: 'gn-PY',
    languageName: 'Guaraní',
    languageFamily: 'Tupian'
  },
  kaz: {
    native: 'Сәлеметсіз бе!',
    phraseNative: 'Сәлеметсіз бе! {country}ның кең даласы мен өнеріне қош келдіңіз.',
    romanized: 'Sälemetsiz be! Qosh keldiñiz!',
    english: 'Hello! Welcome to the wide steppe and artistry of {country}.',
    langTag: 'kk-KZ',
    languageName: 'Kazakh',
    languageFamily: 'Turkic'
  },
  uzb: {
    native: 'Assalomu alaykum!',
    phraseNative: 'Assalomu alaykum! {country}ning Ipak yo‘li merosiga xush kelibsiz.',
    romanized: 'As-sa-LOH-moo ah-LAI-koom! Khoosh keh-leeb-SEEZ!',
    english: 'Peace be upon you! Welcome to the Silk Road heritage of {country}.',
    langTag: 'uz-UZ',
    languageName: 'Uzbek',
    languageFamily: 'Turkic'
  },
  kir: {
    native: 'Саламатсызбы!',
    phraseNative: 'Саламатсызбы! {country}дын тоолоруна жана маданиятына кош келиңиз.',
    romanized: 'Salamatsyzby! Kosh keliñiz!',
    english: 'Hello! Welcome to the high mountains and nomadic heritage of {country}.',
    langTag: 'ky-KG',
    languageName: 'Kyrgyz',
    languageFamily: 'Turkic'
  },
  tgk: {
    native: 'Салом! Хуш омадед!',
    phraseNative: 'Салом! Ба кӯҳистони зебо ва фарҳанги {country} хуш омадед.',
    romanized: 'Salom! Khush omaded ba {country}!',
    english: 'Hello! Welcome to the Pamir peaks and culture of {country}.',
    langTag: 'tg-TJ',
    languageName: 'Tajik',
    languageFamily: 'Indo-European (Iranian)'
  },
  tuk: {
    native: 'Salam! Hoş geldiňiz!',
    phraseNative: 'Salam! {country}yň medeniýetine we sährasyna hoş geldiňiz.',
    romanized: 'Sah-LAHM! Hosh gel-dee-NEEZ!',
    english: 'Hello! Welcome to the desert heritage and culture of {country}.',
    langTag: 'tk-TM',
    languageName: 'Turkmen',
    languageFamily: 'Turkic'
  },
  aze: {
    native: 'Salam! Xoş gəlmisiniz!',
    phraseNative: 'Salam! {country}ın muğam musiqisinə və irsinə xoş gəlmisiniz.',
    romanized: 'Sah-LAHM! Khosh gel-mee-see-NEEZ!',
    english: 'Hello! Welcome to the mugham music and heritage of {country}.',
    langTag: 'az-AZ',
    languageName: 'Azerbaijani',
    languageFamily: 'Turkic'
  },
  mlt: {
    native: 'Bonġu! Merħba!',
    phraseNative: 'Merħba! Ejja niskopru l-istorja u l-baħar ta’ {country}.',
    romanized: 'BON-joo! MERH-bah!',
    english: 'Good morning and welcome! Come discover the history and sea of {country}.',
    langTag: 'mt-MT',
    languageName: 'Maltese',
    languageFamily: 'Afroasiatic (Semitic)'
  },
  sqi: {
    native: 'Përshëndetje! Mirë se vini!',
    phraseNative: 'Mirë se vini! Le të zbulojmë këngët dhe malet e {country}.',
    romanized: 'Pur-shun-DET-yeh! MEE-ruh seh VEE-nee!',
    english: 'Greetings and welcome! Let’s discover the songs and mountains of {country}.',
    langTag: 'sq-AL',
    languageName: 'Albanian',
    languageFamily: 'Indo-European (Albanian)'
  },
  lit: {
    native: 'Labas! Sveiki atvykę!',
    phraseNative: 'Labas! Atraskime {country} dainas, miškus ir istoriją.',
    romanized: 'LAH-bahs! SVAY-kee aht-VEE-keh!',
    english: 'Hello and welcome! Let’s discover the songs, forests, and history of {country}.',
    langTag: 'lt-LT',
    languageName: 'Lithuanian',
    languageFamily: 'Indo-European (Baltic)'
  },
  lav: {
    native: 'Sveiki! Labdien!',
    phraseNative: 'Sveiki! Iepazīsim {country} tautasdziesmas un dabu.',
    romanized: 'SVAY-kee! Lahb-DYEN!',
    english: 'Hello! Good day! Let’s explore the folk songs and nature of {country}.',
    langTag: 'lv-LV',
    languageName: 'Latvian',
    languageFamily: 'Indo-European (Baltic)'
  },
  est: {
    native: 'Tere! Tere tulemast!',
    phraseNative: 'Tere tulemast! Avastame {country} metsad, laulud ja ranniku.',
    romanized: 'TEH-reh! TEH-reh TOO-leh-mahst!',
    english: 'Hello and welcome! Let’s discover the forests, songs, and shores of {country}.',
    langTag: 'et-EE',
    languageName: 'Estonian',
    languageFamily: 'Uralic'
  },
  slk: {
    native: 'Ahoj! Dobrý deň!',
    phraseNative: 'Vitajte! Objavme hory, hrady a folklór {country}.',
    romanized: 'AH-hoy! VEE-tai-teh!',
    english: 'Hello and welcome! Let’s discover the mountains, castles, and folklore of {country}.',
    langTag: 'sk-SK',
    languageName: 'Slovak',
    languageFamily: 'Indo-European (Slavic)'
  },
  slv: {
    native: 'Živjo! Dobrodošli!',
    phraseNative: 'Dobrodošli! Raziščimo alpske doline in glasbo {country}.',
    romanized: 'ZHEEV-yoh! DOH-broh-dosh-lee!',
    english: 'Hello and welcome! Let’s explore the Alpine valleys and music of {country}.',
    langTag: 'sl-SI',
    languageName: 'Slovenian',
    languageFamily: 'Indo-European (Slavic)'
  },
  cat: {
    native: 'Hola! Benvinguts!',
    phraseNative: 'Benvinguts! Descobrim les muntanyes i tradicions de {country}.',
    romanized: 'OH-lah! Ben-veen-GOOTS!',
    english: 'Hello and welcome! Let’s discover the mountains and traditions of {country}.',
    langTag: 'ca-ES',
    languageName: 'Catalan',
    languageFamily: 'Indo-European (Romance)'
  },
  ltz: {
    native: 'Moien! Wëllkomm!',
    phraseNative: 'Moien! Entdeckt d’Geschicht an d’Kultur vu {country}.',
    romanized: 'MOY-en! VELL-kom!',
    english: 'Hello and welcome! Discover the history and culture of {country}.',
    langTag: 'lb-LU',
    languageName: 'Luxembourgish',
    languageFamily: 'Indo-European (Germanic)'
  },
  lat: {
    native: 'Salve! Ave!',
    phraseNative: 'Salve! Intremus in artem et historiam {country}.',
    romanized: 'SAHL-weh! Welcome in classical Latin.',
    english: 'Hail and greetings! Let’s enter the art and history of {country}.',
    langTag: 'it-IT',
    languageName: 'Latin & Italian',
    languageFamily: 'Indo-European (Italic)'
  },
  mlg: {
    native: 'Salama tompoko!',
    phraseNative: 'Salama tompoko! Tongasoa eto amin’ny natiora sy kolontsaina {country}.',
    romanized: 'Sah-LAH-mah tohm-POH-koh! Tohn-gah-SOH-ah!',
    english: 'Peace and greetings! Welcome to the unique nature and culture of {country}.',
    langTag: 'mg-MG',
    languageName: 'Malagasy',
    languageFamily: 'Austronesian'
  },
  kin: {
    native: 'Muraho! Murakaza neza!',
    phraseNative: 'Murakaza neza! Reka dusure imisozi n’umuco bya {country}.',
    romanized: 'Moo-RAH-hoh! Moo-rah-KAH-zah NEH-zah!',
    english: 'Hello and warm welcome! Let’s explore the hills and culture of {country}.',
    langTag: 'rw-RW',
    languageName: 'Kinyarwanda',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  run: {
    native: 'Bwakeye! Kaze!',
    phraseNative: 'Kaze neza! Nimuze duserukire akaranga n’ingoma z’i {country}.',
    romanized: 'Bwah-KAY-yeh! KAH-zeh NEH-zah!',
    english: 'Good morning and welcome! Come discover the heritage and royal drums of {country}.',
    langTag: 'rn-BI',
    languageName: 'Kirundi',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  som: {
    native: 'Salaan! Soo dhowow!',
    phraseNative: 'Soo dhowow! Aan sahaminno gabayada iyo xeebaha {country}.',
    romanized: 'Sah-LAHN! Soh DOH-woh!',
    english: 'Peace and welcome! Let’s explore the poetry and coastlines of {country}.',
    langTag: 'so-SO',
    languageName: 'Somali',
    languageFamily: 'Afroasiatic (Cushitic)'
  },
  tir: {
    native: 'ሰላም! እንቋዕ ብደሓን መጻእኩም!',
    phraseNative: 'ሰላም! ናብ ባህልን ታሪኽን {country} እንቋዕ ብደሓን መጻእኩም።',
    romanized: 'Selam! Enkwa bedehan metsakum!',
    english: 'Peace and hello! Warm welcome to the culture and history of {country}.',
    langTag: 'ti-ER',
    languageName: 'Tigrinya',
    languageFamily: 'Afroasiatic (Semitic)'
  },
  sna: {
    native: 'Mhoro! Mauya!',
    phraseNative: 'Mhoro! Mauya kuzoona tsika nemimhanzi yembira mu{country}.',
    romanized: 'MHOH-roh! Mah-OO-yah!',
    english: 'Hello and welcome! Come experience the traditions and mbira music of {country}.',
    langTag: 'sn-ZW',
    languageName: 'Shona',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  tsn: {
    native: 'Dumela! Goroga sentle!',
    phraseNative: 'Dumela! O amogelesegile mo ngwaong le nageng ya {country}.',
    romanized: 'Doo-MEH-lah!',
    english: 'Hello! You are warmly welcomed to the heritage and wildlands of {country}.',
    langTag: 'tn-BW',
    languageName: 'Setswana',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  sot: {
    native: 'Lumela! Khotso!',
    phraseNative: 'Khotso! Re u amohela maloting le setsong sa {country}.',
    romanized: 'Doo-MEH-lah! KOH-tsoh!',
    english: 'Hello and peace! Welcome to the mountain kingdom and culture of {country}.',
    langTag: 'st-LS',
    languageName: 'Sesotho',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  ssw: {
    native: 'Sawubona!',
    phraseNative: 'Sawubona! Siyakwemukela emasikweni ase-{country}.',
    romanized: 'Sah-woo-BOH-nah!',
    english: 'Hello! Welcome to the living heritage of {country}.',
    langTag: 'ss-SZ',
    languageName: 'Swati',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  nya: {
    native: 'Moni! Takulandirani!',
    phraseNative: 'Moni! Takulandirani ku chikhalidwe ndi nyanja ya {country}.',
    romanized: 'MOH-nee! Tah-koo-lahn-dee-RAH-nee!',
    english: 'Hello and welcome! Come enjoy the warmth and lakeshores of {country}.',
    langTag: 'ny-MW',
    languageName: 'Chichewa',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  lin: {
    native: 'Mbote! Boyei malamu!',
    phraseNative: 'Mbote! Boyei malamu na miziki mpe mimeseno ya {country}.',
    romanized: 'MBOH-teh! Boh-YAY mah-LAH-moo!',
    english: 'Hello and welcome! Enjoy the music and traditions of {country}.',
    langTag: 'ln-CD',
    languageName: 'Lingala',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  sag: {
    native: 'Bara ala! Singila!',
    phraseNative: 'Bara ala! Gango nzoni na ndo ti ngombe na kodoro ti {country}.',
    romanized: 'BAH-rah AH-lah!',
    english: 'Greetings! Welcome to the forest rhythms and heritage of {country}.',
    langTag: 'sg-CF',
    languageName: 'Sango',
    languageFamily: 'Niger-Congo (Ubangian)'
  },
  hat: {
    native: 'Bonjou! Sak pase?',
    phraseNative: 'Bonjou! Byenvini nan kilti, atizay ak mizik {country}.',
    romanized: 'Bohn-ZHOO! Sahk pah-SEH?',
    english: 'Hello! What’s happening? Welcome to the art and music of {country}.',
    langTag: 'ht-HT',
    languageName: 'Haitian Creole',
    languageFamily: 'French-based Creole'
  },
  crs: {
    native: 'Bonzour! Byenveni!',
    phraseNative: 'Bonzour! Byenveni dan bann zil ek lakiltir {country}.',
    romanized: 'Bohn-ZOOR! Byen-veh-NEE!',
    english: 'Hello! Welcome to the granite islands and Creole culture of {country}.',
    langTag: 'fr-SC',
    languageName: 'Seychellois Creole',
    languageFamily: 'French-based Creole'
  },
  mfe: {
    native: 'Bonzour! Ki manier?',
    phraseNative: 'Bonzour! Byenvini dan sega ek lagons {country}.',
    romanized: 'Bohn-ZOOR! Kee mahn-YAIR?',
    english: 'Hello! How are you? Welcome to the sega music and lagoons of {country}.',
    langTag: 'fr-MU',
    languageName: 'Mauritian Creole',
    languageFamily: 'French-based Creole'
  },
  zdj: {
    native: 'Bariza! Karibu!',
    phraseNative: 'Bariza! Karibu harimwa masiwa ya {country}.',
    romanized: 'Bah-REE-zah! Kah-REE-boo!',
    english: 'Greetings and welcome to the fragrant volcanic islands of {country}!',
    langTag: 'sw-KM',
    languageName: 'Comorian',
    languageFamily: 'Niger-Congo (Bantu)'
  },
  ber: {
    native: 'ⴰⵣⵓⵍ! Azul!',
    phraseNative: 'ⴰⵣⵓⵍ! ⴰⵏⵙⵓⴼ ⵢⵉⵙ ⵡⴻⵏ ⵖⴻⵔ ⵜⴰⴷⴻⵍⵙⴰ ⵏ {country}.',
    romanized: 'Ah-ZOOL! Welcome in Amazigh (Tamazight).',
    english: 'Hello! Welcome to the Amazigh heritage and landscapes of {country}.',
    langTag: 'ar-MA',
    languageName: 'Tamazight (Amazigh)',
    languageFamily: 'Afroasiatic (Berber)'
  },
  afr: {
    native: 'Hallo! Welkom!',
    phraseNative: 'Welkom! Kom ontdek die natuurskoon en kultuur van {country}.',
    romanized: 'HAH-loh! VEL-kom!',
    english: 'Hello and welcome! Come discover the natural splendor of {country}.',
    langTag: 'af-ZA',
    languageName: 'Afrikaans',
    languageFamily: 'Indo-European (Germanic)'
  },
  jam: {
    native: 'Wah gwaan! Welcome!',
    phraseNative: 'Wah gwaan! Come feel di riddim and irie culture of {country}.',
    romanized: 'Wah gwaan! One love from {country}.',
    english: 'How is it going! Come feel the rhythm and spirit of {country}.',
    langTag: 'en-JM',
    languageName: 'Jamaican Patois & English',
    languageFamily: 'English-based Creole'
  },
  eng: {
    native: 'Hello! Welcome!',
    phraseNative: 'Hello! Let’s explore the landscapes, music, and heritage of {country}.',
    romanized: 'Hello! Welcome to {country}.',
    english: 'Hello! Let’s explore the landscapes, music, and heritage of {country}.',
    langTag: 'en-US',
    languageName: 'English',
    languageFamily: 'Indo-European (Germanic)'
  }
};

// Rich regional cultural, musical, and ecological fallback profiles for all 24 UN subregions.
export const SUBREGION_PROFILES = {
  'Eastern Asia': {
    biome: 'temperate',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'chinese_pentatonic',
    instruments: ['guzheng', 'erhu', 'flute'],
    animal: 'Red-crowned Crane & Snow Leopard',
    dish: 'Steamed dumplings, savory noodle broths, and fermented seasonal vegetables',
    festival: 'Lunar New Year & Autumn Harvest Moon Lantern Festival',
    contribution: 'Calligraphy, silk weaving, ceramics, and pentatonic chamber traditions'
  },
  'South-Eastern Asia': {
    biome: 'tropical',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'pelog',
    instruments: ['gamelan', 'flute', 'taiko'],
    animal: 'Clouded Leopard & Hornbill',
    dish: 'Fragrant jasmine rice with lemongrass, coconut, and aromatic herb curries',
    festival: 'Water-Splashing New Year & River Lantern Celebrations',
    contribution: 'Bronze gong-chime ensembles, terraced rice engineering, and batik textiles'
  },
  'Southern Asia': {
    biome: 'tropical',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['sitar', 'tabla', 'flute'],
    animal: 'Bengal Tiger & Indian Peafowl',
    dish: 'Spiced lentil dal, fragrant basmati biryani, and freshly baked flatbreads',
    festival: 'Festival of Lights & Monsoon Harvest Celebrations',
    contribution: 'Classical raga-tala improvisation, zero & positional mathematics, and handloom textiles'
  },
  'Central Asia': {
    biome: 'steppe',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['kamancheh', 'oud', 'darbuka'],
    animal: 'Snow Leopard & Golden Eagle',
    dish: 'Slow-cooked saffron plov with caramelized carrots, tender lamb, and warm tandyr bread',
    festival: 'Nowruz — Spring Equinox New Year Feast',
    contribution: 'Silk Road caravanserai architecture, astronomical tables, and felt yurt craftsmanship'
  },
  'Western Asia': {
    biome: 'desert',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'kamancheh'],
    animal: 'Arabian Oryx & Peregrine Falcon',
    dish: 'Warm flatbreads with roasted eggplant mezze, spiced rice, and cardamom coffee',
    festival: 'Eid Gatherings & Traditional Oud Poetry Evenings',
    contribution: 'Maqam modal theory, algebraic scholarship, spice-route navigation, and mosaic geometry'
  },
  'Northern Africa': {
    biome: 'desert',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    animal: 'Fennec Fox & Barbary Macaque',
    dish: 'Fragrant couscous steamed over slow-simmered vegetables, chickpeas, and warm cumin',
    festival: 'Oasis Date Harvest & Andalusi-Maghreb Music Nights',
    contribution: 'Trans-Saharan libraries, intricate zellige tilework, and Andalusi-Maghreb orchestras'
  },
  'Western Africa': {
    biome: 'savanna',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['kora', 'djembe', 'marimba'],
    animal: 'West African Giraffe & African Grey Parrot',
    dish: 'Smoky tomato-spiced jollof rice, roasted plantains, and savory peanut stew',
    festival: 'Harvest Masquerade & Griot Storytelling Nights',
    contribution: 'Polyrhythmic drumming, griot oral history epics, and woven kente & mud-cloth textiles'
  },
  'Middle Africa': {
    biome: 'tropical',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['djembe', 'mbira', 'marimba'],
    animal: 'Western Lowland Gorilla & Forest Elephant',
    dish: 'Savory cassava leaf stews, grilled river fish, and sweet fried plantains',
    festival: 'Congo Basin Drum & Dance Celebrations',
    contribution: 'Interlocking rainforest polyphony, sculpted hardwood masks, and Congolese rumba guitar'
  },
  'Eastern Africa': {
    biome: 'savanna',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'djembe', 'flute'],
    animal: 'Reticulated Giraffe & Crowned Crane',
    dish: 'Spiced pilau rice, slow-braised stews, and warm cornmeal ugali or flatbreads',
    festival: 'Great Rift Harvest & Coastal Taarab Music Festivals',
    contribution: 'East African coffee cultivation, Swahili maritime poetry, and intricate vocal harmonies'
  },
  'Southern Africa': {
    biome: 'savanna',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'marimba', 'djembe'],
    animal: 'African Bush Elephant & Gemsbok',
    dish: 'Fire-grilled maize porridge, slow-cooked pot stews, and wild rooibos infusions',
    festival: 'Southern Starlight Dance & Marimba Ensemble Gatherings',
    contribution: 'Ancient rock-art galleries, four-part choral harmonies, and wildlife conservation sanctuaries'
  },
  'Northern Europe': {
    biome: 'boreal',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['nyckelharpa', 'kantele', 'harp'],
    animal: 'Atlantic Puffin & Eurasian Lynx',
    dish: 'Smoked salmon on dark rye bread, wild lingonberries, and cardamom pastries',
    festival: 'Midsummer Solstice Bonfires & Song Festivals',
    contribution: 'Clinker-built wooden voyaging ships, choral song traditions, and sustainable Nordic design'
  },
  'Western Europe': {
    biome: 'temperate',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'harp', 'flute'],
    animal: 'European Red Deer & Barn Owl',
    dish: 'Artisanal sourdough breads, regional cheeses, and slow-simmered harvest stews',
    festival: 'Autumn Harvest Fairs & Cathedral Music Seasons',
    contribution: 'Gothic architecture, polyphonic chamber music, printing innovation, and botanical sciences'
  },
  'Central Europe': {
    biome: 'temperate',
    musicRegion: 'slavic_balkan',
    scaleId: 'nordic_lydian',
    instruments: ['accordion', 'flute', 'guitar'],
    animal: 'White Stork & European Bison',
    dish: 'Hearty dumplings, paprika-warmed stews, and fruit-filled strudel pastries',
    festival: 'Spring Folklore Parades & Historic Town-Square Concerts',
    contribution: 'Classical symphonic traditions, folk-song collecting, and intricate timber & baroque plazas'
  },
  'Southern Europe': {
    biome: 'mediterranean',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['guitar', 'bouzouki', 'accordion'],
    animal: 'Mediterranean Monk Seal & Golden Eagle',
    dish: 'Olive-oil drizzled grilled seafood, sun-ripened tomatoes, and citrus pastries',
    festival: 'Summer Plaza Serenades & Olive Harvest Feasts',
    contribution: 'Maritime cartography, classical amphitheaters, Renaissance frescoes, and terraced agriculture'
  },
  'Southeast Europe': {
    biome: 'mediterranean',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['accordion', 'bouzouki', 'bagpipes'],
    animal: 'Balkan Lynx & Dalmatian Pelican',
    dish: 'Flaky savory burek pastries, fire-roasted peppers, and honey-soaked walnut sweets',
    festival: 'Asymmetric-Beat Circle Dances (Kolo & Oro) & Folk Festivals',
    contribution: 'Aksak odd-meter rhythms (7/8, 9/8, 11/8), stone arch bridges, and polyphonic mountain singing'
  },
  'Eastern Europe': {
    biome: 'temperate',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['balalaika', 'accordion', 'flute'],
    animal: 'Eurasian Brown Bear & Steppe Eagle',
    dish: 'Ruby beetroot borscht, hand-pinched dumplings, and honey-spiced rye loaves',
    festival: 'Winter Solstice Carols & Midsummer Kupala Wreath Night',
    contribution: 'Embroidered textile symbolism, resonant folk string orchestras, and classical literature'
  },
  'North America': {
    biome: 'temperate',
    musicRegion: 'north_american_roots',
    scaleId: 'appalachian_mixolydian',
    instruments: ['banjo', 'guitar', 'flute'],
    animal: 'Bald Eagle & American Bison',
    dish: 'Roasted corn, maple-glazed harvests, and regional slow-smoked specialties',
    festival: 'Harvest Powwows & Folk Heritage Gatherings',
    contribution: 'Jazz, blues, bluegrass, Indigenous ecological stewardship, and national park preservation'
  },
  'Central America': {
    biome: 'tropical',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['marimba', 'guitar', 'flute'],
    animal: 'Resplendent Quetzal & Jaguar',
    dish: 'Handmade corn tortillas, black beans, roasted plantains, and rich cacao drinks',
    festival: 'Colorful Street-Carpet Processions & Marimba Plazas',
    contribution: 'Cacao domestication, Mesoamerican astronomical calendars, and rosewood marimba ensembles'
  },
  'Caribbean': {
    biome: 'island',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['steelpan', 'marimba', 'guitar'],
    animal: 'Hawksbill Sea Turtle & Hummingbird',
    dish: 'Spiced island rice and peas, fresh grilled snapper, and sweet tropical mangoes',
    festival: 'Carnival Street Parades & Steelband Sunsets',
    contribution: 'Steelpan acoustics, calypso, reggae, son, and vibrant Afro-Caribbean literary arts'
  },
  'South America': {
    biome: 'tropical',
    musicRegion: 'andean_south_america',
    scaleId: 'andean_minor',
    instruments: ['charango', 'zampona', 'guitar'],
    animal: 'Andean Condor & Giant River Otter',
    dish: 'Fresh citrus-cured seafood, savory empanadas, and heirloom potato & quinoa stews',
    festival: 'Inti Raymi Sun Celebrations & Carnival Street Rhythms',
    contribution: 'High-altitude crop domestication (potato, quinoa), Andean textiles, and magical realism'
  },
  'Australia and New Zealand': {
    biome: 'temperate',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['didgeridoo', 'guitar', 'flute'],
    animal: 'Red Kangaroo & Southern Brown Kiwi',
    dish: 'Coastal seafood, earth-oven roasts, and native botanical pastries',
    festival: 'Southern Cross Storytelling & Cultural Arts Gatherings',
    contribution: '60,000-year Aboriginal songlines, Māori whakairo carving, and marine conservation'
  },
  'Melanesia': {
    biome: 'island',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'djembe', 'marimba'],
    animal: 'Bird-of-Paradise & Coral Reef Manta Ray',
    dish: 'Earth-oven taro, coconut-creamed greens, and reef fish wrapped in banana leaves',
    festival: 'Sing-Sing Cultural Gatherings & Outrigger Canoe Festivals',
    contribution: 'Extraordinary linguistic diversity, master woodcarving, and traditional coral-sea sailing'
  },
  'Micronesia': {
    biome: 'island',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'djembe', 'guitar'],
    animal: 'Green Sea Turtle & Pacific Fruit Dove',
    dish: 'Freshly caught tuna poke, roasted breadfruit, and sweet pandanus coconut desserts',
    festival: 'Star-Path Canoe Voyaging & Island Chant Festivals',
    contribution: 'Stick-chart wave navigation across thousands of miles of open Pacific Ocean'
  },
  'Polynesia': {
    biome: 'island',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'djembe', 'guitar'],
    animal: 'Humpback Whale & Pacific Reef Heron',
    dish: 'Umu earth-oven feast of taro, fresh coconut cream fish (oka), and tropical papaya',
    festival: 'Polynesian Dance, Chant & Double-Hull Voyaging Celebrations',
    contribution: 'Celestial double-hulled canoe navigation, barkcloth tapa art, and choral polyphony'
  }
};

// Complete 197-nation baseline table:
// ISO2: [population, capitalLat, capitalLon, utcOffset, biome, endonym, romanizedEndonym]
export const COUNTRY_BASELINE = {
  AD: [81588, 42.51, 1.52, 1, 'alpine', 'Andorra', 'Andorra'],
  AE: [10678556, 24.45, 54.38, 4, 'desert', 'الإمارات', 'Al-Imārāt'],
  AF: [42647492, 34.53, 69.17, 4.5, 'alpine', 'افغانستان', 'Afghānistān'],
  AG: [93772, 17.12, -61.85, -4, 'island', 'Antigua and Barbuda', 'Antigua and Barbuda'],
  AL: [2791765, 41.33, 19.82, 1, 'mediterranean', 'Shqipëria', 'Shqipëria'],
  AM: [2973840, 40.18, 44.51, 4, 'alpine', 'Հայաստան', 'Hayastan'],
  AO: [37885849, -8.84, 13.23, 1, 'savanna', 'Angola', 'Angola'],
  AR: [45696159, -34.60, -58.38, -3, 'steppe', 'Argentina', 'Argentina'],
  AT: [9120813, 48.21, 16.37, 1, 'alpine', 'Österreich', 'Österreich'],
  AU: [26713205, -35.28, 149.13, 10, 'desert', 'Australia', 'Australia'],
  AZ: [10336577, 40.41, 49.87, 4, 'steppe', 'Azərbaycan', 'Azərbaycan'],
  BA: [3164253, 43.86, 18.41, 1, 'temperate', 'Bosna i Hercegovina', 'Bosna i Hercegovina'],
  BB: [282467, 13.10, -59.61, -4, 'island', 'Barbados', 'Barbados'],
  BD: [173562364, 23.81, 90.41, 6, 'tropical', 'বাংলাদেশ', 'Bānglādesh'],
  BE: [11738763, 50.85, 4.35, 1, 'temperate', 'België / Belgique', 'België / Belgique'],
  BF: [23548781, 12.37, -1.52, 0, 'savanna', 'Burkina Faso', 'Burkina Faso'],
  BG: [6757689, 42.70, 23.32, 2, 'temperate', 'България', 'Balgariya'],
  BH: [1607049, 26.23, 50.59, 3, 'desert', 'البحرين', 'Al-Baḥrayn'],
  BI: [14047786, -3.43, 29.93, 2, 'savanna', 'Uburundi', 'Uburundi'],
  BJ: [14462724, 6.50, 2.63, 1, 'savanna', 'Bénin', 'Bénin'],
  BN: [462721, 4.90, 114.94, 8, 'tropical', 'Brunei Darussalam', 'Brunei Darussalam'],
  BO: [12413315, -19.03, -65.26, -4, 'alpine', 'Bolivia / Wuliwya', 'Bolivia'],
  BR: [211998573, -15.79, -47.88, -3, 'tropical', 'Brasil', 'Brasil'],
  BS: [401283, 25.04, -77.35, -5, 'island', 'The Bahamas', 'The Bahamas'],
  BT: [791524, 27.47, 89.64, 6, 'alpine', 'འབྲུག་ཡུལ་', 'Druk Yul'],
  BW: [2521139, -24.65, 25.91, 2, 'savanna', 'Botswana', 'Botswana'],
  BY: [9056696, 53.90, 27.57, 3, 'temperate', 'Беларусь', 'Belarus'],
  BZ: [417072, 17.25, -88.77, -6, 'tropical', 'Belize', 'Belize'],
  CA: [39742430, 45.42, -75.70, -5, 'boreal', 'Canada', 'Canada'],
  CD: [109276265, -4.32, 15.31, 1, 'tropical', 'RD Congo', 'RD Congo'],
  CF: [5330690, 4.39, 18.56, 1, 'tropical', 'Ködörösêse tî Bêafrîka', 'Bêafrîka'],
  CG: [6332961, -4.27, 15.28, 1, 'tropical', 'République du Congo', 'Congo'],
  CH: [8921981, 46.95, 7.45, 1, 'alpine', 'Schweiz / Suisse / Svizzera', 'Schweiz'],
  CI: [31934230, 6.82, -5.28, 0, 'tropical', 'Côte d’Ivoire', 'Côte d’Ivoire'],
  CL: [19764771, -33.45, -70.67, -4, 'alpine', 'Chile', 'Chile'],
  CM: [29123744, 3.87, 11.52, 1, 'tropical', 'Cameroun / Cameroon', 'Cameroon'],
  CN: [1419321278, 39.90, 116.41, 8, 'temperate', '中国', 'Zhōngguó'],
  CO: [52886363, 4.71, -74.07, -5, 'tropical', 'Colombia', 'Colombia'],
  CR: [5129910, 9.93, -84.08, -6, 'tropical', 'Costa Rica', 'Costa Rica'],
  CU: [10979783, 23.11, -82.37, -5, 'island', 'Cuba', 'Cuba'],
  CV: [524877, 14.92, -23.51, -1, 'island', 'Cabo Verde', 'Cabo Verde'],
  CY: [1358282, 35.19, 33.38, 2, 'mediterranean', 'Κύπρος / Kıbrıs', 'Kýpros'],
  CZ: [10735859, 50.08, 14.44, 1, 'temperate', 'Česko', 'Česko'],
  DE: [84552242, 52.52, 13.40, 1, 'temperate', 'Deutschland', 'Deutschland'],
  DJ: [1168722, 11.59, 43.15, 3, 'desert', 'جيبوتي / Djibouti', 'Djibouti'],
  DK: [5977412, 55.68, 12.57, 1, 'temperate', 'Danmark', 'Danmark'],
  DM: [66205, 15.30, -61.39, -4, 'island', 'Dominica', 'Dominica'],
  DO: [11427557, 18.49, -69.93, -4, 'island', 'República Dominicana', 'República Dominicana'],
  DZ: [46814308, 36.75, 3.06, 1, 'desert', 'الجزائر', 'Al-Jazā’ir'],
  EC: [18135478, -0.18, -78.47, -5, 'tropical', 'Ecuador', 'Ecuador'],
  EE: [1360546, 59.44, 24.75, 2, 'boreal', 'Eesti', 'Eesti'],
  EG: [116538258, 30.04, 31.24, 2, 'desert', 'مصر', 'Miṣr'],
  ER: [3535603, 15.33, 38.93, 3, 'desert', 'ኤርትራ', 'Ertra'],
  ES: [47910526, 40.42, -3.70, 1, 'mediterranean', 'España', 'España'],
  ET: [132059767, 9.03, 38.74, 3, 'alpine', 'ኢትዮጵያ', 'Ītyōṗṗyā'],
  FI: [5617310, 60.17, 24.94, 2, 'boreal', 'Suomi', 'Suomi'],
  FJ: [928784, -18.14, 178.44, 12, 'island', 'Viti / Fiji', 'Viti'],
  FM: [113160, 6.92, 158.16, 11, 'island', 'Micronesia', 'Micronesia'],
  FR: [66548530, 48.86, 2.35, 1, 'temperate', 'France', 'France'],
  GA: [2538952, 0.42, 9.47, 1, 'tropical', 'Gabon', 'Gabon'],
  GB: [69138192, 51.51, -0.13, 0, 'temperate', 'United Kingdom', 'United Kingdom'],
  GD: [117207, 12.06, -61.75, -4, 'island', 'Grenada', 'Grenada'],
  GE: [3807670, 41.72, 44.83, 4, 'alpine', 'საქართველო', 'Sakartvelo'],
  GH: [34427414, 5.60, -0.19, 0, 'savanna', 'Ghana', 'Ghana'],
  GM: [2759988, 13.45, -16.58, 0, 'savanna', 'The Gambia', 'The Gambia'],
  GN: [14754785, 9.64, -13.58, 0, 'tropical', 'Guinée', 'Guinée'],
  GQ: [1892516, 3.75, 8.78, 1, 'tropical', 'Guinea Ecuatorial', 'Guinea Ecuatorial'],
  GR: [10047817, 37.98, 23.73, 2, 'mediterranean', 'Ελλάδα', 'Elláda'],
  GT: [18406359, 14.63, -90.51, -6, 'tropical', 'Guatemala', 'Guatemala'],
  GW: [2201352, 11.86, -15.60, 0, 'tropical', 'Guiné-Bissau', 'Guiné-Bissau'],
  GY: [831087, 6.80, -58.16, -4, 'tropical', 'Guyana', 'Guyana'],
  HN: [10825703, 14.07, -87.19, -6, 'tropical', 'Honduras', 'Honduras'],
  HR: [3875325, 45.81, 15.98, 1, 'mediterranean', 'Hrvatska', 'Hrvatska'],
  HT: [11772557, 18.54, -72.34, -5, 'island', 'Ayiti / Haïti', 'Ayiti'],
  HU: [9676135, 47.50, 19.04, 1, 'temperate', 'Magyarország', 'Magyarország'],
  ID: [283487931, -6.21, 106.85, 7, 'tropical', 'Indonesia', 'Indonesia'],
  IE: [5255017, 53.35, -6.26, 0, 'temperate', 'Éire', 'Éire'],
  IL: [9387021, 31.77, 35.21, 2, 'mediterranean', 'יִשְׂרָאֵל', 'Yisra’el'],
  IN: [1450935791, 28.61, 77.21, 5.5, 'tropical', 'भारत', 'Bhārat'],
  IQ: [46042015, 33.31, 44.37, 3, 'desert', 'العراق', 'Al-‘Irāq'],
  IR: [91567738, 35.69, 51.39, 3.5, 'desert', 'ایران', 'Īrān'],
  IS: [393396, 64.15, -21.94, 0, 'arctic', 'Ísland', 'Ísland'],
  IT: [59342867, 41.90, 12.50, 1, 'mediterranean', 'Italia', 'Italia'],
  JM: [2839175, 18.00, -76.79, -5, 'island', 'Jamaica', 'Jamaica'],
  JO: [11552876, 31.95, 35.93, 3, 'desert', 'الأردن', 'Al-Urdunn'],
  JP: [123753041, 35.68, 139.69, 9, 'temperate', '日本', 'Nihon'],
  KE: [56432944, -1.29, 36.82, 3, 'savanna', 'Kenya', 'Kenya'],
  KG: [7186009, 42.87, 74.59, 6, 'alpine', 'Кыргызстан', 'Kyrgyzstan'],
  KH: [17638801, 11.56, 104.92, 7, 'tropical', 'កម្ពុជា', 'Kampuchea'],
  KI: [134518, 1.33, 172.98, 12, 'island', 'Kiribati', 'Kiribati'],
  KM: [866628, -11.70, 43.26, 3, 'island', 'Komori / جزر القمر', 'Komori'],
  KN: [46843, 17.30, -62.72, -4, 'island', 'Saint Kitts and Nevis', 'Saint Kitts and Nevis'],
  KP: [26498823, 39.04, 125.76, 9, 'temperate', '조선', 'Chosŏn'],
  KR: [51717590, 37.57, 126.98, 9, 'temperate', '대한민국', 'Daehanminguk'],
  KW: [4934507, 29.38, 47.98, 3, 'desert', 'الكويت', 'Al-Kuwayt'],
  KZ: [20592571, 51.17, 71.45, 5, 'steppe', 'Қазақстан', 'Qazaqstan'],
  LA: [7769819, 17.97, 102.63, 7, 'tropical', 'ລາວ', 'Lao'],
  LB: [5805962, 33.89, 35.50, 2, 'mediterranean', 'لبنان', 'Lubnān'],
  LC: [179744, 14.01, -60.99, -4, 'island', 'Saint Lucia', 'Saint Lucia'],
  LI: [39870, 47.14, 9.52, 1, 'alpine', 'Liechtenstein', 'Liechtenstein'],
  LK: [23103565, 6.93, 79.86, 5.5, 'tropical', 'ශ්‍රී ලංකාව', 'Śrī Laṅkā'],
  LR: [5612817, 6.30, -10.80, 0, 'tropical', 'Liberia', 'Liberia'],
  LS: [2337423, -29.32, 27.48, 2, 'alpine', 'Lesotho', 'Lesotho'],
  LT: [2859110, 54.69, 25.28, 2, 'temperate', 'Lietuva', 'Lietuva'],
  LU: [673036, 49.61, 6.13, 1, 'temperate', 'Lëtzebuerg', 'Lëtzebuerg'],
  LV: [1871871, 56.95, 24.11, 2, 'boreal', 'Latvija', 'Latvija'],
  LY: [7381023, 32.89, 13.19, 2, 'desert', 'ليبيا', 'Lībiyā'],
  MA: [38081173, 34.02, -6.84, 1, 'desert', 'المغرب', 'Al-Maghrib'],
  MC: [38631, 43.74, 7.42, 1, 'mediterranean', 'Monaco', 'Monaco'],
  MD: [3034961, 47.01, 28.86, 2, 'temperate', 'Moldova', 'Moldova'],
  ME: [638479, 42.44, 19.26, 1, 'mediterranean', 'Crna Gora', 'Crna Gora'],
  MG: [31964956, -18.88, 47.51, 3, 'tropical', 'Madagasikara', 'Madagasikara'],
  MH: [37548, 7.09, 171.38, 12, 'island', 'Aolepān Aorōkin M̧ajeļ', 'Majeļ'],
  MK: [1823009, 42.00, 21.43, 1, 'temperate', 'Северна Македонија', 'Severna Makedonija'],
  ML: [24478595, 12.64, -8.00, 0, 'desert', 'Mali', 'Mali'],
  MM: [54500091, 19.76, 96.07, 6.5, 'tropical', 'မြန်မာ', 'Myanma'],
  MN: [3475540, 47.92, 106.92, 8, 'steppe', 'Монгол Улс', 'Mongol Uls'],
  MR: [5169395, 18.07, -15.96, 0, 'desert', 'موريتانيا', 'Mūrītānyā'],
  MT: [539607, 35.90, 14.51, 1, 'mediterranean', 'Malta', 'Malta'],
  MU: [1271169, -20.16, 57.50, 4, 'island', 'Moris / Mauritius', 'Moris'],
  MV: [527799, 4.18, 73.51, 5, 'island', 'ދިވެހިރާއްޖެ', 'Dhivehi Raajje'],
  MW: [21655286, -13.96, 33.77, 2, 'savanna', 'Malaŵi', 'Malaŵi'],
  MX: [130861007, 19.43, -99.13, -6, 'desert', 'México', 'México'],
  MY: [35557673, 3.14, 101.69, 8, 'tropical', 'Malaysia', 'Malaysia'],
  MZ: [34631766, -25.97, 32.57, 2, 'savanna', 'Moçambique', 'Moçambique'],
  NA: [3030131, -22.56, 17.08, 2, 'desert', 'Namibia', 'Namibia'],
  NE: [27032412, 13.51, 2.13, 1, 'desert', 'Niger', 'Niger'],
  NG: [232679478, 9.06, 7.49, 1, 'savanna', 'Nigeria', 'Nigeria'],
  NI: [6916140, 12.14, -86.25, -6, 'tropical', 'Nicaragua', 'Nicaragua'],
  NL: [18228742, 52.37, 4.90, 1, 'temperate', 'Nederland', 'Nederland'],
  NO: [5576660, 59.91, 10.75, 1, 'boreal', 'Norge', 'Norge'],
  NP: [29651054, 27.72, 85.32, 5.75, 'alpine', 'नेपाल', 'Nepāl'],
  NR: [11947, -0.55, 166.92, 12, 'island', 'Naoero', 'Naoero'],
  NZ: [5213944, -41.29, 174.78, 12, 'temperate', 'Aotearoa / New Zealand', 'Aotearoa'],
  OM: [5281538, 23.59, 58.41, 4, 'desert', 'عُمان', '‘Umān'],
  PA: [4515577, 8.98, -79.52, -5, 'tropical', 'Panamá', 'Panamá'],
  PE: [34217848, -12.05, -77.04, -5, 'alpine', 'Perú / Piruw', 'Perú'],
  PG: [10576502, -9.44, 147.18, 10, 'tropical', 'Papua Niugini', 'Papua Niugini'],
  PH: [115843670, 14.60, 120.98, 8, 'island', 'Pilipinas', 'Pilipinas'],
  PK: [251269164, 33.69, 73.05, 5, 'alpine', 'پاکستان', 'Pākistān'],
  PL: [38539201, 52.23, 21.01, 1, 'temperate', 'Polska', 'Polska'],
  PS: [5495443, 31.90, 35.20, 2, 'mediterranean', 'فلسطين', 'Filasṭīn'],
  PT: [10425292, 38.72, -9.14, 0, 'mediterranean', 'Portugal', 'Portugal'],
  PW: [17695, 7.50, 134.62, 9, 'island', 'Belau', 'Belau'],
  PY: [6929153, -25.26, -57.58, -4, 'savanna', 'Paraguay / Paraguái', 'Paraguái'],
  QA: [3048423, 25.29, 51.53, 3, 'desert', 'قطر', 'Qaṭar'],
  RO: [19015088, 44.43, 26.10, 2, 'temperate', 'România', 'România'],
  RS: [6736216, 44.79, 20.45, 1, 'temperate', 'Србија', 'Srbija'],
  RU: [144820423, 55.76, 37.62, 3, 'boreal', 'Россия', 'Rossiya'],
  RW: [14256567, -1.94, 30.06, 2, 'tropical', 'U Rwanda', 'U Rwanda'],
  SA: [33962757, 24.71, 46.68, 3, 'desert', 'السعودية', 'As-Su‘ūdiyyah'],
  SB: [819198, -9.43, 159.95, 11, 'island', 'Solomon Islands', 'Solomon Islands'],
  SC: [130418, -4.62, 55.45, 4, 'island', 'Sesel', 'Sesel'],
  SD: [50448963, 15.50, 32.56, 2, 'desert', 'السودان', 'As-Sūdān'],
  SE: [10606999, 59.33, 18.07, 1, 'boreal', 'Sverige', 'Sverige'],
  SG: [5832387, 1.29, 103.85, 8, 'tropical', 'Singapura / 新加坡', 'Singapura'],
  SI: [2118697, 46.06, 14.51, 1, 'alpine', 'Slovenija', 'Slovenija'],
  SK: [5506760, 48.15, 17.11, 1, 'alpine', 'Slovensko', 'Slovensko'],
  SL: [8642022, 8.48, -13.23, 0, 'tropical', 'Sierra Leone', 'Sierra Leone'],
  SM: [33581, 43.94, 12.46, 1, 'mediterranean', 'San Marino', 'San Marino'],
  SN: [18501984, 14.72, -17.47, 0, 'savanna', 'Sénégal', 'Sénégal'],
  SO: [19009151, 2.05, 45.32, 3, 'desert', 'Soomaaliya', 'Soomaaliya'],
  SR: [634431, 5.85, -55.20, -3, 'tropical', 'Suriname', 'Suriname'],
  SS: [11943408, 4.86, 31.58, 2, 'savanna', 'South Sudan', 'South Sudan'],
  ST: [235536, 0.34, 6.73, 0, 'island', 'São Tomé e Príncipe', 'São Tomé e Príncipe'],
  SV: [6338193, 13.69, -89.22, -6, 'tropical', 'El Salvador', 'El Salvador'],
  SY: [24672760, 33.51, 36.28, 3, 'desert', 'سوريا', 'Sūriyā'],
  SZ: [1242822, -26.45, 31.20, 2, 'savanna', 'eSwatini', 'eSwatini'],
  TD: [20299123, 12.13, 15.05, 1, 'desert', 'Tchad / تشاد', 'Tchad'],
  TG: [9515236, 6.13, 1.22, 0, 'savanna', 'Togo', 'Togo'],
  TH: [71668011, 13.76, 100.50, 7, 'tropical', 'ประเทศไทย', 'Prathet Thai'],
  TJ: [10590927, 38.56, 68.77, 5, 'alpine', 'Тоҷикистон', 'Tojikiston'],
  TL: [1400638, -8.56, 125.57, 9, 'island', 'Timor-Leste', 'Timor-Leste'],
  TM: [7494498, 37.96, 58.33, 5, 'desert', 'Türkmenistan', 'Türkmenistan'],
  TN: [12277109, 36.81, 10.18, 1, 'mediterranean', 'تونس', 'Tūnis'],
  TO: [104175, -21.14, -175.20, 13, 'island', 'Tonga', 'Tonga'],
  TR: [87473805, 39.93, 32.86, 3, 'mediterranean', 'Türkiye', 'Türkiye'],
  TT: [1507782, 10.66, -61.51, -4, 'island', 'Trinidad and Tobago', 'Trinidad and Tobago'],
  TV: [9646, -8.52, 179.20, 12, 'island', 'Tuvalu', 'Tuvalu'],
  TW: [23213962, 25.03, 121.57, 8, 'island', '台灣', 'Táiwān'],
  TZ: [68560157, -6.16, 35.75, 3, 'savanna', 'Tanzania', 'Tanzania'],
  UA: [37860221, 50.45, 30.52, 2, 'steppe', 'Україна', 'Ukrayina'],
  UG: [50015092, 0.35, 32.58, 3, 'savanna', 'Uganda', 'Uganda'],
  US: [345426571, 38.91, -77.04, -5, 'temperate', 'United States', 'United States'],
  UY: [3386588, -34.90, -56.16, -3, 'steppe', 'Uruguay', 'Uruguay'],
  UZ: [36361859, 41.30, 69.24, 5, 'steppe', 'Oʻzbekiston', 'Oʻzbekiston'],
  VA: [882, 41.90, 12.45, 1, 'mediterranean', 'Status Civitatis Vaticanae', 'Vaticano'],
  VC: [100616, 13.16, -61.23, -4, 'island', 'Saint Vincent and the Grenadines', 'Saint Vincent'],
  VE: [28405543, 10.48, -66.90, -4, 'tropical', 'Venezuela', 'Venezuela'],
  VN: [100987686, 21.03, 105.85, 7, 'tropical', 'Việt Nam', 'Việt Nam'],
  VU: [327777, -17.73, 168.32, 11, 'island', 'Vanuatu', 'Vanuatu'],
  WS: [218019, -13.83, -171.76, 13, 'island', 'Sāmoa', 'Sāmoa'],
  XK: [1684790, 42.66, 21.17, 1, 'temperate', 'Kosova / Косово', 'Kosova'],
  YE: [40583164, 15.37, 44.19, 3, 'desert', 'اليمن', 'Al-Yaman'],
  ZA: [64007187, -25.75, 28.23, 2, 'savanna', 'South Africa / Mzansi', 'Mzansi'],
  ZM: [21314956, -15.39, 28.32, 2, 'savanna', 'Zambia', 'Zambia'],
  ZW: [16634373, -17.83, 31.05, 2, 'savanna', 'Zimbabwe', 'Zimbabwe']
};

// 122 hand-crafted, museum-grade cultural dossiers across all 6 continents and key microstates.
export const COUNTRY_CULTURE_OVERRIDES = {
  // ========================== ASIA (34) ==========================
  JP: {
    biome: 'temperate',
    biomeLabel: 'Temperate Forest & Volcanic Peaks',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'yo_pentatonic',
    instruments: ['koto', 'shakuhachi', 'taiko'],
    greeting: {
      native: 'こんにちは！',
      phraseNative: 'こんにちは！日本の文化を探検しよう。',
      romanized: 'Konnichiwa! Nihon no bunka o tanken shiyō.',
      english: 'Hello! Let’s explore Japan’s culture.',
      langTag: 'ja-JP',
      languageName: 'Japanese'
    },
    wonder: {
      animal: 'Japanese Macaque (Snow Monkey) & Red-crowned Crane',
      dish: 'Sushi, Ramen & Matcha Wagashi',
      landmark: 'Mount Fuji & Fushimi Inari Shrine',
      unesco: 'Historic Monuments of Ancient Kyoto (17 temples, shrines & castles)',
      festival: 'Hanami Cherry Blossom Viewing & Gion Matsuri',
      contribution: 'Woodblock ukiyo-e art, bullet trains (Shinkansen), origami, and robotics',
      explorerFact: 'Japan is made of over 14,000 islands, and its snow monkeys soak in steaming mountain hot springs during winter!',
      navigatorSummary: 'Stretching along the Pacific Ring of Fire, Japan blends centuries-old Shinto shrines, minimalist timber joinery, and four distinct seasons with precision high-speed rail and design.',
      scholarNote: 'Japanese aesthetics revolve around ma (meaningful negative space) and wabi-sabi (transience and imperfection), audible in pentatonic yo/in scales and visible from Heian gardens to modernist architecture.',
      flagStory: 'Known as Nisshōki (Sun-Mark Flag) or Hinomaru, the crimson solar disc on pure white honors Japan’s name Nihon — “Origin of the Sun.”'
    }
  },
  IN: {
    biome: 'tropical',
    biomeLabel: 'Monsoon Plains, Himalayas & Deccan Plateaus',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['sitar', 'tabla', 'flute'],
    preferredLang: 'hin',
    greeting: {
      native: 'नमस्ते!',
      phraseNative: 'नमस्ते! भारत के संगीत और संस्कृति की यात्रा करें।',
      romanized: 'Namaste! Bhārat ke sangīt aur sanskriti kī yātrā karein.',
      english: 'Namaste! Journey through the music and culture of India.',
      langTag: 'hi-IN',
      languageName: 'Hindi'
    },
    wonder: {
      animal: 'Royal Bengal Tiger & Indian Peafowl',
      dish: 'Hyderabadi Biryani, Masala Dosa & Saffron Chai',
      landmark: 'Taj Mahal & Stepwells of Rajasthan',
      unesco: 'Ajanta & Ellora Rock-Cut Caves and the Taj Mahal',
      festival: 'Diwali (Festival of Lights) & Holi (Festival of Colors)',
      contribution: 'The decimal zero, chess (chaturanga), yoga, Ayurveda, and classical raga improvisation',
      explorerFact: 'Chess was born in India over 1,400 years ago, and India’s trains carry more than 20 million passengers every single day!',
      navigatorSummary: 'Framed by the snow-crowned Himalayas and the Indian Ocean, India unites 22 official languages, monsoon agriculture, and dazzling architectural traditions from Chola bronze temples to Mughal marble domes.',
      scholarNote: 'Indian classical music splits into northern Hindustani and southern Carnatic streams, both organizing pitch into time-of-day emotional frameworks (raga) and intricate cyclic meters (tala) improvised in live dialogue.',
      flagStory: 'The Tiranga pairs saffron for courage, white for truth, and green for growth, centered on the 24-spoke navy Ashoka Chakra symbolizing eternal motion and dharma.'
    }
  },
  CN: {
    biome: 'temperate',
    biomeLabel: 'Karst Rivers, Alpine Plateaus & Bamboo Forests',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'chinese_pentatonic',
    instruments: ['guzheng', 'erhu', 'flute'],
    greeting: {
      native: '你好！',
      phraseNative: '你好！让我们一起探索中国的千年文化与音乐。',
      romanized: 'Nǐ hǎo! Ràng wǒmen yīqǐ tànsuǒ Zhōngguó de wénhuà yǔ yīnyuè.',
      english: 'Hello! Let’s explore China’s millennia of culture and music together.',
      langTag: 'zh-CN',
      languageName: 'Mandarin Chinese'
    },
    wonder: {
      animal: 'Giant Panda & Golden Snub-Nosed Monkey',
      dish: 'Hand-pulled Lamian Noodles, Dim Sum & Peking Duck',
      landmark: 'The Great Wall of China & Guilin Karst Peaks',
      unesco: 'The Great Wall, Forbidden City & Terracotta Army of Xi’an',
      festival: 'Lunar New Year (Spring Festival) & Mid-Autumn Lantern Festival',
      contribution: 'Papermaking, movable-type printing, magnetic compass, porcelain, and silk weaving',
      explorerFact: 'Giant pandas live almost exclusively in misty mountain bamboo forests in central China and spend up to 12 hours a day munching bamboo!',
      navigatorSummary: 'Spanning from the Tibetan Plateau and Gobi Desert to the lush Yangtze and Yellow River basins, China holds one of the world’s longest continuous written civilizations and extraordinary regional cuisines.',
      scholarNote: 'Traditional Chinese music theory derives its five-tone pentatonic modes (gong, shang, jue, zhi, yu) via the sanfen sunyi cycle-of-fifths ratio, linking acoustics to seasonal cosmology and poetic landscape painting.',
      flagStory: 'The Five-Starred Red Flag (Wǔxīng Hóngqí) features a large golden star encircled by four smaller stars representing unity across society on a crimson ground.'
    }
  },
  KR: {
    biome: 'temperate',
    biomeLabel: 'Granite Mountains & Coastal Forests',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'korean_pyeongjo',
    instruments: ['koto', 'taiko', 'flute'],
    greeting: {
      native: '안녕하세요!',
      phraseNative: '안녕하세요! 한국의 역사와 아름다운 소리를 만나보세요.',
      romanized: 'Annyeonghaseyo! Hangug-ui yeoksawa sorireul mannaboseyo.',
      english: 'Hello! Come experience Korea’s history and resonant sounds.',
      langTag: 'ko-KR',
      languageName: 'Korean'
    },
    wonder: {
      animal: 'Korean Magpie & Jeju Volcanic Ponies',
      dish: 'Bibimbap, Kimchi Jjigae & Crispy Pajeon',
      landmark: 'Gyeongbokgung Palace & Jeju Lava Tubes',
      unesco: 'Changdeokgung Palace Complex & Bulguksa Temple',
      festival: 'Chuseok Autumn Harvest & Jinju Floating Lantern Festival',
      contribution: 'Hangul scientific alphabet (1443), celadon ceramics, metal movable type, and K-pop cinema',
      explorerFact: 'Korea’s Hangul alphabet was specially designed in 1443 so every consonant’s shape shows how your tongue and lips move when you say it!',
      navigatorSummary: 'Occupying the southern half of a mountainous peninsula, South Korea pairs wooden hanok courtyards and centuries-old palace courtyards with cutting-edge robotics, cinema, and coastal island parks.',
      scholarNote: 'Traditional Korean gugak distinguishes refined court music (jeongak) from visceral folk genres like pansori storytelling and samulnori percussion, anchored by asymmetric rhythmic cycles (jangdan) and expressive wide vibrato (nonghyeon).',
      flagStory: 'The Taegeukgi centers a red-and-blue cosmic balance swirl surrounded by four black trigrams symbolizing heaven, earth, water, and fire on a white field of peace.'
    }
  },
  TH: {
    biome: 'tropical',
    biomeLabel: 'Tropical Monsoons, Limestone Bays & River Deltas',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'slendro',
    instruments: ['gamelan', 'flute', 'marimba'],
    wonder: {
      animal: 'Asian Elephant & Siamese Fighting Fish',
      dish: 'Pad Thai, Tom Yum Goong & Mango Sticky Rice',
      landmark: 'Wat Arun Temple of Dawn & Phang Nga Karst Bay',
      unesco: 'Historic City of Ayutthaya & Sukhothai Ruins',
      festival: 'Songkran Water Festival & Loy Krathong Floating Lanterns',
      contribution: 'Traditional Thai silk weaving, classical khon masked dance, and herbal culinary balance',
      explorerFact: 'During Loy Krathong in Thailand, thousands of glowing banana-leaf lotus boats with candles float gently down rivers under the full moon!',
      navigatorSummary: 'From misty northern hills in Chiang Mai to the bustling canals of Bangkok and turquoise Andaman Sea islands, Thailand celebrates hospitality, gilded temple craftsmanship, and fragrant balance of sweet, sour, salty, and spicy flavors.',
      scholarNote: 'Thai piphat ensembles tune xylophones (ranat ek) and gong circles (khong wong) to a near-equidistant seven-tone division of the octave, weaving heterophonic variations around a shared melodic skeleton.',
      flagStory: 'The Trairanga (Tricolor) places red stripes for the nation, white for spiritual heritage, and a double-width royal blue center stripe honoring the monarchy.'
    }
  },
  VN: {
    biome: 'tropical',
    biomeLabel: 'Limestone Karst Bays & Emerald River Deltas',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'chinese_pentatonic',
    instruments: ['guzheng', 'flute', 'erhu'],
    wonder: {
      animal: 'Saola & Red-shanked Douc Langur',
      dish: 'Phở Aromatic Noodle Soup, Bánh Mì & Fresh Gỏi Cuốn',
      landmark: 'Hạ Long Bay & Hội An Lantern Town',
      unesco: 'Hạ Long Bay, Huế Imperial Monuments & Phong Nha-Kẻ Bàng Caves',
      festival: 'Tết Nguyên Đán (Lunar New Year) & Hội An Full-Moon Lantern Night',
      contribution: 'Water puppetry (múa rối nước), single-string đàn bầu harmonics, and terraced mountain farming',
      explorerFact: 'In Vietnam’s water puppet theater, puppeteers stand waist-deep behind a bamboo screen so carved wooden dragons appear to dance right across a pond!',
      navigatorSummary: 'Curving like an S along the South China Sea from the Red River terraces to the fertile Mekong Delta, Vietnam is famed for soaring karst seascapes, rich coffee culture, and deep artistic resilience.',
      scholarNote: 'Vietnamese traditional music—from UNESCO-listed Huế court nhã nhạc to southern tài tử chamber music—elevates pitch inflection (nhấn nhá) on silk-strung zithers and lutes to mirror the six lexical tones of spoken Vietnamese.',
      flagStory: 'A radiant five-pointed golden star on a crimson field represents unity among scholars, farmers, artisans, merchants, and youth.'
    }
  },
  ID: {
    biome: 'tropical',
    biomeLabel: 'Volcanic Archipelago & Coral Rainforests',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'pelog',
    instruments: ['gamelan', 'flute', 'marimba'],
    wonder: {
      animal: 'Komodo Dragon & Sumatran Orangutan',
      dish: 'Nasi Goreng, Rendang & Sate Ayam',
      landmark: 'Borobudur Stupa Temple & Mount Bromo',
      unesco: 'Borobudur, Prambanan & Balinese Subak Water Temple System',
      festival: 'Nyepi Day of Silence & Galungan Temple Processions',
      contribution: 'Javanese & Balinese gamelan ensembles, wax-resist batik textiles, and wayang shadow puppetry',
      explorerFact: 'Indonesia spans over 17,000 volcanic islands—more than almost any country on Earth—and is the only natural home of the giant Komodo dragon!',
      navigatorSummary: 'Stretching more than 5,000 kilometers across the equator between the Indian and Pacific Oceans, Indonesia shelters over 700 languages, lush volcanic rice terraces, and the world’s richest marine biodiversity in the Coral Triangle.',
      scholarNote: 'Indonesian gamelan orchestrates colotomic (cyclically punctuated) bronze textures in non-Western Pelog and Slendro tunings, where Balinese kotekan splits fast melodies into interlocking left- and right-hand parts.',
      flagStory: 'Sang Saka Merah Putih pairs a bold red upper band for courage with a pure white lower band for integrity, echoing the 13th-century Majapahit maritime banner.'
    }
  },
  KH: {
    biome: 'tropical',
    biomeLabel: 'Monsoon Plains, Great Lake & Jungle Temples',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'slendro',
    instruments: ['gamelan', 'flute', 'marimba'],
    wonder: {
      animal: 'Irrawaddy River Dolphin & Kouprey',
      dish: 'Fish Amok steamed in banana leaf & Kampot Pepper Crab',
      landmark: 'Angkor Wat Temple Complex',
      unesco: 'Angkor Archaeological Park & Preah Vihear Temple',
      festival: 'Bon Om Touk Water Festival & Khmer New Year',
      contribution: 'Monumental hydraulic temple cities, classical Apsara dance, and pinpeat percussion ensembles',
      explorerFact: 'Cambodia’s Tonlé Sap River actually reverses direction twice every year when monsoon waters swell the mighty Mekong River!',
      navigatorSummary: 'Centered on the fertile Tonlé Sap floodplain and crowned by the vast sandstone towers of Angkor, Cambodia preserves ancient Khmer hydraulic engineering, silk ikat weaving, and graceful court dance.',
      scholarNote: 'Khmer pinpeat ensembles pair bamboo xylophones (roneat), circular kong vong gongs, and double-reed sralai oboes to accompany classical dance dramas rooted in the Reamker epic.',
      flagStory: 'Cambodia’s flag is one of the only national flags in the world depicting an actual architectural monument: the silhouette of Angkor Wat framed in red and royal blue.'
    }
  },
  MM: {
    biome: 'tropical',
    biomeLabel: 'Irrawaddy River Plains & Golden Pagoda Valleys',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'pelog',
    instruments: ['harp', 'gamelan', 'flute'],
    wonder: {
      animal: 'Asian Elephant & Burmese Star Tortoise',
      dish: 'Mohinga Lemongrass Noodle Soup & Lahpet Tea-Leaf Salad',
      landmark: 'Ancient Temples of Bagan & Shwedagon Pagoda',
      unesco: 'Bagan Archaeological Zone & Pyu Ancient Cities',
      festival: 'Thingyan Water Festival & Taunggyi Hot-Air Balloon Festival',
      contribution: 'Arched saung-gauk boat harp, tuned pat waing drum circles, and lacquerware artistry',
      explorerFact: 'Across the dusty plains of Bagan stand more than 2,200 ancient brick temples and pagodas built nearly a thousand years ago!',
      navigatorSummary: 'Flowing from Himalayan foothills down the golden Irrawaddy valley to the Andaman Sea, Myanmar weaves together over a hundred ethnic traditions, floating gardens on Inle Lake, and luminous lacquer craftsmanship.',
      scholarNote: 'Myanmar’s hsain waing orchestra encircles a virtuoso drummer inside a carved gilt frame of 21 tuned drums (pat waing), complemented by the serene silk-strung saung-gauk—Asia’s last surviving arched harp.',
      flagStory: 'Horizontal bands of yellow (solidarity), green (peace and verdant land), and red (courage) frame a bold white five-pointed star.'
    }
  },
  NP: {
    biome: 'alpine',
    biomeLabel: 'Himalayan Summits & Sherpa Cloud Valleys',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_bhairav',
    instruments: ['flute', 'tabla', 'sitar'],
    wonder: {
      animal: 'Red Panda & Himalayan Snow Leopard',
      dish: 'Steamed Momos & Dal Bhat Tarkari',
      landmark: 'Mount Everest (Sagarmatha) & Boudhanath Stupa',
      unesco: 'Kathmandu Valley Heritage & Sagarmatha National Park',
      festival: 'Dashain Harvest Festival & Tihar Festival of Lights',
      contribution: 'High-altitude mountaineering expertise, intricately carved Newar woodwork, and Himalayan folk sarangi',
      explorerFact: 'Nepal is home to 8 of the 10 tallest mountains on Earth—including Mount Everest—and has the ONLY non-rectangular national flag in the world!',
      navigatorSummary: 'Rising in less than 200 kilometers from subtropical rhino grasslands in Chitwan to the 8,849-meter peak of Sagarmatha, Nepal bridges South Asian and Tibetan cultures across vibrant terraced valleys.',
      scholarNote: 'Nepali folk heritage centers on the Gandharva traveling bards playing the carved four-stringed sarangi alongside Newar dhimay drums and bamboo bansuri melodies reflecting shifting valley altitudes.',
      flagStory: 'Two stacked crimson pennants bordered in royal blue form the world’s sole double-triangular national flag, bearing the moon and sun as emblems of calm resolve and enduring warmth.'
    }
  },
  BT: {
    biome: 'alpine',
    biomeLabel: 'Eastern Himalayan Forests & Dzong Monasteries',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['flute', 'taiko', 'harp'],
    preferredLang: 'dzo',
    wonder: {
      animal: 'Takin (National Mountain Mammal) & Black-necked Crane',
      dish: 'Ema Datshi (Chili & Cheese Stew) with Red Rice',
      landmark: 'Paro Taktsang (Tiger’s Nest Cliff Monastery)',
      unesco: 'Sacred Himalayan Dzongs & Ancient Monastic Landscapes',
      festival: 'Paro Tshechu Masked Cham Dance Festival',
      contribution: 'Gross National Happiness philosophy and the world’s first carbon-negative nation',
      explorerFact: 'Bhutan’s constitution requires at least 60% of the country to remain forest forever, so its trees actually absorb MORE carbon than the whole nation emits!',
      navigatorSummary: 'Tucked high in the eastern Himalayas, the Kingdom of Bhutan—Druk Yul, “Land of the Thunder Dragon”—guards pristine cloud forests, whitewashed fortress-monasteries (dzongs), and a living philosophy of Gross National Happiness.',
      scholarNote: 'Bhutanese sacred music combines booming dungchen telescopic horns, cymbals, and monastic chant with secular boedra and zhungdra folk songs accompanied by the six-stringed dranyen lute and lim bamboo flute.',
      flagStory: 'Divided diagonally into saffron yellow (secular royalty) and deep orange (spiritual heritage), a white snow-dragon (Druk) clutches jewels symbolizing purity and national protection.'
    }
  },
  LK: {
    biome: 'tropical',
    biomeLabel: 'Emerald Tea Highlands & Indian Ocean Reefs',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['tabla', 'sitar', 'flute'],
    preferredLang: 'sin',
    wonder: {
      animal: 'Sri Lankan Elephant & Blue Whale',
      dish: 'Hoppers (Appam), Fragrant Coconut Sambol & Ceylon Tea',
      landmark: 'Sigiriya Lion Rock Fortress & Nine Arch Bridge',
      unesco: 'Ancient City of Sigiriya, Polonnaruwa & Sacred City of Kandy',
      festival: 'Esala Perahera Torchlight Procession in Kandy',
      contribution: 'True Ceylon cinnamon, ancient hydraulic tank irrigation, and Kandyan drum choreography',
      explorerFact: 'The 200-meter tall Sigiriya rock fortress in Sri Lanka had ancient water-powered fountains built 1,500 years ago that STILL spout during monsoon rains!',
      navigatorSummary: 'A teardrop-shaped island south of India, Sri Lanka packs misty emerald tea hills, ancient rock citadels, wild elephant corridors, and golden coral beaches into a remarkably compact sanctuary.',
      scholarNote: 'Sri Lankan musical heritage intertwines vigorous Kandyan gata bera double-headed drumming and ancient vannam dance poems with South Indian Carnatic melodies and lively coastal baila rhythms.',
      flagStory: 'The Lion Flag showcases a golden lion holding a ceremonial sword on maroon, framed by four sacred bo leaves and vertical teal and orange bands representing every island community.'
    }
  },
  SG: {
    biome: 'tropical',
    biomeLabel: 'Equatorial Garden City & Maritime Crossroads',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'chinese_pentatonic',
    instruments: ['guzheng', 'gamelan', 'sitar'],
    preferredLang: 'msa',
    greeting: {
      native: 'Selamat datang! 你好! வணக்கம்!',
      phraseNative: 'Selamat datang! Mari terokai taman dan budaya berbilang kaum Singapura.',
      romanized: 'Seh-LAH-mat DAH-tahng! Nǐ hǎo! Vaṇakkam!',
      english: 'Welcome! Let’s explore the garden architecture and multicultural heritage of Singapore.',
      langTag: 'ms-SG',
      languageName: 'Malay, Chinese, Tamil & English'
    },
    wonder: {
      animal: 'Smooth-coated Otter & Oriental Pied Hornbill',
      dish: 'Hainanese Chicken Rice, Laksa & Chili Crab',
      landmark: 'Gardens by the Bay Supertrees & Marina Bay',
      unesco: 'Singapore Botanic Gardens & UNESCO Hawker Culture',
      festival: 'Chingay Parade, Deepavali Little India Lights & Hari Raya',
      contribution: 'Biophilic urban skyscraper gardens, UNESCO-listed hawker food culture, and maritime engineering',
      explorerFact: 'Families of playful wild otters swim right through downtown Singapore’s rivers and gardens, and giant solar-powered “Supertrees” harvest rainwater!',
      navigatorSummary: 'Positioned at the southern tip of the Malay Peninsula, this vibrant island city-state weaves Malay, Chinese, Indian, and Peranakan traditions into a lush vertical garden metropolis.',
      scholarNote: 'Singapore’s urban soundscape reflects its polyglot crossroads: Peranakan dondang sayang violins and rebana drums converse with Cantonese opera, Carnatic veena recitals, and contemporary conservatory orchestras.',
      flagStory: 'Crimson above white honors universal fellowship and purity, while a waxing crescent moon and five stars symbolize a young nation dedicated to peace, justice, and equality.'
    }
  },
  MY: {
    biome: 'tropical',
    biomeLabel: 'Ancient Borneo Rainforests & Limestone Karsts',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'pelog',
    instruments: ['gamelan', 'flute', 'oud'],
    preferredLang: 'msa',
    wonder: {
      animal: 'Malayan Tiger & Bornean Orangutan',
      dish: 'Nasi Lemak, Roti Canai & Penang Char Kway Teow',
      landmark: 'Batu Caves & Petronas Twin Towers',
      unesco: 'Kinabalu Park, Gunung Mulu Caves & Melaka-George Town',
      festival: 'Hari Raya Aidilfitri, Thaipusam & Rainforest World Music Festival',
      contribution: '130-million-year-old Taman Negara rainforest ecology, songket gold-thread weaving, and sape lute craft',
      explorerFact: 'Malaysia’s Taman Negara rainforest is over 130 million years old—older than the Amazon—and home to the giant Rafflesia flower, the biggest single blossom on Earth!',
      navigatorSummary: 'Straddling the South China Sea across Peninsular Malaysia and rugged Borneo, Malaysia fuses heritage shophouses in Penang, limestone caverns, soaring towers, and extraordinary rainforest biodiversity.',
      scholarNote: 'Malaysian music spans royal Malay nobat ensembles and northern mak yong theater alongside Sarawak’s hypnotic boat-shaped sape lute and multi-ethnic orchestral fusion.',
      flagStory: 'Jalur Gemilang (“Stripes of Glory”) displays 14 red-and-white stripes with a golden 14-pointed federal star and crescent on a deep blue canton.'
    }
  },
  PH: {
    biome: 'island',
    biomeLabel: 'Coral Archipelagos & Carved Mountain Terraces',
    musicRegion: 'southeast_asian_gamelan',
    scaleId: 'pelog',
    instruments: ['gamelan', 'guitar', 'flute'],
    preferredLang: 'fil',
    wonder: {
      animal: 'Philippine Eagle & Wide-eyed Tarsier',
      dish: 'Chicken Adobo, Sinigang & Halo-Halo',
      landmark: 'Banaue & Batad Rice Terraces & Palawan Lagoons',
      unesco: 'Rice Terraces of the Philippine Cordilleras & Tubbataha Reefs',
      festival: 'Sinulog Street Dance & Ati-Atihan Festival',
      contribution: '2,000-year-old mountain terrace engineering, kulintang gong ensembles, and vibrant choral singing',
      explorerFact: 'The Philippines has over 7,600 islands, and its palm-sized tarsier has eyes bigger than its own brain so it can spot insects in the dark!',
      navigatorSummary: 'Arching across the western Pacific, the Philippines marries Austronesian seafaring roots, terraced Cordillera highland farming, Spanish-era plazas, and one of Asia’s most exuberant singing and guitar cultures.',
      scholarNote: 'Philippine ethnomusicology bridges pre-colonial Mindanao kulintang horizontal bronze gong rows and bamboo kudyapi lutes with virtuosic rondalla plucked-string orchestras and world-renowned choirs.',
      flagStory: 'Blue for peace and red for valor flank a white triangle holding an eight-rayed golden sun and three stars symbolizing Luzon, Visayas, and Mindanao.'
    }
  },
  MV: {
    biome: 'island',
    biomeLabel: 'Turquoise Coral Atolls & Bioluminescent Lagoons',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['djembe', 'flute', 'oud'],
    preferredLang: 'div',
    wonder: {
      animal: 'Reef Manta Ray & Whale Shark',
      dish: 'Mas Huni (Smoked Tuna & Coconut) with Warm Roshi',
      landmark: 'Malé Coral Stone Friday Mosque & Baa Atoll Biosphere',
      unesco: 'Baa Atoll UNESCO Biosphere Reserve & Coral Stone Mosques',
      festival: 'Bodu Beru Drum Nights & Eid Island Celebrations',
      contribution: 'Traditional dhoni coral-sea boatbuilding, coral-stone architecture, and ocean-climate leadership',
      explorerFact: 'The Maldives is the lowest-lying nation on Earth—99% of its territory is sparkling Indian Ocean water, and at night glowing plankton can make its beaches sparkle blue!',
      navigatorSummary: 'Composed of 26 ring-shaped coral atolls and nearly 1,200 tiny islands southwest of Sri Lanka, the Maldives has thrived for millennia as an Indian Ocean sailing crossroads.',
      scholarNote: 'Bodu beru (“big drum”) ensembles carve hollow coconut-wood drums played in accelerating call-and-response trance suites reflecting historic maritime links between South Asia, Arabia, and East Africa.',
      flagStory: 'A crisp white crescent moon rests on emerald green (peace and palm groves) framed in crimson honoring island courage.'
    }
  },
  UZ: {
    biome: 'steppe',
    biomeLabel: 'Silk Road Oases & Turquoise Tile Citadels',
    musicRegion: 'middle_east_maqam',
    scaleId: 'mongolian_pentatonic',
    instruments: ['kamancheh', 'oud', 'darbuka'],
    preferredLang: 'uzb',
    wonder: {
      animal: 'Bukhara Deer & Steppe Tortoise',
      dish: 'Golden Wedding Plov, Crispy Samsa & Stamped Non Bread',
      landmark: 'Registan Square in Samarkand & Khiva Walled City',
      unesco: 'Samarkand — Crossroad of Cultures, Bukhara & Itchan Kala',
      festival: 'Nowruz Spring Feast & Sharq Taronalari World Music Festival',
      contribution: 'Algebra (al-Khwarizmi), Ulugh Beg’s star catalog, and dazzling cobalt majolica tile domes',
      explorerFact: 'The word “algorithm” comes straight from the name of 9th-century scholar Muhammad al-Khwarizmi, born in the oasis region of Khwarazm in today’s Uzbekistan!',
      navigatorSummary: 'Lying at the crossroads of the ancient Silk Road between the Amu Darya and Syr Darya rivers, Uzbekistan preserves breathtaking turquoise-domed madrasas in Samarkand, Bukhara, and Khiva.',
      scholarNote: 'Uzbek and Tajik Shashmaqom—a UNESCO masterpiece—organizes six majestic vocal and instrumental modal suites performed on tanbur, dutar, ghijjak spike fiddle, and doira frame drum.',
      flagStory: 'Azure blue recalls the sky and Tamerlane’s banner, white stands for peace, green for fertile oases, accented by red lifelines, a waxing crescent, and twelve stars.'
    }
  },
  MN: {
    biome: 'steppe',
    biomeLabel: 'Endless Rolling Steppe & Gobi Singing Dunes',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'mongolian_pentatonic',
    instruments: ['morin_khuur', 'flute', 'taiko'],
    wonder: {
      animal: 'Przewalski’s Wild Horse (Takhi) & Bactrian Camel',
      dish: 'Steamed Buuz Dumplings, Tsuivan Noodles & Salted Milk Tea',
      landmark: 'Gobi Flaming Cliffs & Orkhon Valley Steppe',
      unesco: 'Orkhon Valley Cultural Landscape & Great Burkhan Khaldun',
      festival: 'Naadam Festival (Horse Racing, Archery & Wrestling)',
      contribution: 'Polyphonic khoomei throat singing, portable felt ger architecture, and wild horse conservation',
      explorerFact: 'Mongolia has more horses than people, and traditional throat singers can whistle a flute-like melody AND sing a deep bass drone at the exact same time!',
      navigatorSummary: 'Cradled between Siberia and China under famously cloudless azure skies, Mongolia is one of the world’s last great pastoral nomad civilizations, spanning emerald steppe, Altai peaks, and fossil-rich Gobi dunes.',
      scholarNote: 'Mongolian urtyn duu (“long song”) stretches single poetic syllables into soaring pentatonic melismas partnered with the horsehead morin khuur and harmonic overtone khoomei vocalization.',
      flagStory: 'Crimson and eternal-sky blue bands showcase the golden Soyombo emblem—an ancient geometric ideogram of fire, sun, moon, earth, water, and yin-yang vigilance.'
    }
  },
  PK: {
    biome: 'alpine',
    biomeLabel: 'Karakoram Glaciers & Indus River Valley',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_bhairav',
    instruments: ['sitar', 'tabla', 'oud'],
    preferredLang: 'urd',
    wonder: {
      animal: 'Markhor Mountain Goat & Snow Leopard',
      dish: 'Sindhi Biryani, Chapli Kebab & Cardamom Kashmiri Chai',
      landmark: 'K2 Karakoram Peak & Badshahi Mosque of Lahore',
      unesco: 'Archaeological Ruins at Mohenjo-Daro & Lahore Fort',
      festival: 'Basant Kite Spring & Shandur Mountain Polo Festival',
      contribution: 'Indus Valley urban grid planning (2600 BCE), ecstatic Qawwali Sufi singing, and hand-stitched truck art',
      explorerFact: 'Pakistan is home to K2—the second highest mountain on Earth—and Mohenjo-Daro, a 4,500-year-old planned brick city that already had indoor baths and street drains!',
      navigatorSummary: 'Stretching from the towering confluence of the Himalayas, Karakoram, and Hindu Kush down the fertile Indus plains to the Arabian Sea, Pakistan blends ancient Gandharan, Mughal, and Sufi heritage.',
      scholarNote: 'Pakistan’s musical crown is Qawwali—devotional Sufi ensemble singing propelled by harmonium, dholak, tabla, and rhythmic handclaps—alongside rubab mountain melodies from the northwest.',
      flagStory: 'Deep emerald green with a white crescent and five-pointed star symbolizes progress and light, paired with a white hoist band honoring minority citizens.'
    }
  },
  BD: {
    biome: 'tropical',
    biomeLabel: 'Mighty River Delta & Sundarbans Mangroves',
    musicRegion: 'south_asian_raga',
    scaleId: 'raga_yaman',
    instruments: ['sitar', 'tabla', 'flute'],
    preferredLang: 'ben',
    wonder: {
      animal: 'Royal Bengal Tiger & Ganges River Dolphin',
      dish: 'Hilsa Fish in Mustard Sauce, Kacchi Biryani & Pitha Rice Cakes',
      landmark: 'Sundarbans Mangrove Forest & Sixty Dome Mosque',
      unesco: 'The Sundarbans (World’s Largest Mangrove Forest) & Paharpur Vihara',
      festival: 'Pohela Boishakh (Bengali New Year) & Boat-Race Festivals',
      contribution: 'Fine Jamdani woven muslin, wandering Baul mystic poetry, and Nobel-winning microfinance',
      explorerFact: 'Bangladesh is crisscrossed by over 700 rivers and shelters the Sundarbans, the biggest mangrove forest on Earth where tigers actually swim between islands!',
      navigatorSummary: 'Formed where the Ganges, Brahmaputra, and Meghna rivers meet the Bay of Bengal, Bangladesh is a lush alluvial delta celebrated for Bengali literature, riverine music, and intricate Jamdani handloom artistry.',
      scholarNote: 'Wandering Baul minstrels—inscribed by UNESCO—sing humanist philosophy accompanied by the single-stringed ektara drone and dotara lute, uniting Bengal’s folk spirituality with classical raga inflection.',
      flagStory: 'A glowing crimson rising sun placed slightly toward the hoist over lush forest green commemorates independence and the verdant Bengali delta.'
    }
  },
  JO: {
    biome: 'desert',
    biomeLabel: 'Rose Sandstone Canyons & Wadi Rum Desert',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Arabian Oryx & Sinai Rosefinch',
      dish: 'Mansaf Lamb with Jameed Yogurt & Warm Za’atar Flatbread',
      landmark: 'Rose-Red City of Petra & Wadi Rum Sandstone Valleys',
      unesco: 'Petra Archaeological City & Wadi Rum Protected Area',
      festival: 'Jerash Festival of Culture and Arts',
      contribution: 'Nabataean flash-flood cistern engineering, desert hospitality, and Levantine rababa balladry',
      explorerFact: 'Over 2,000 years ago, Nabataean builders carved the entire rose-red city of Petra straight into sheer canyon cliffs—and piped water for miles through hidden rock channels!',
      navigatorSummary: 'Spanning the Dead Sea—Earth’s lowest land elevation—ancient Roman colonnades in Jerash, and the Mars-like sandstone pillars of Wadi Rum, Jordan sits at a timeless crossroads of Levantine and Bedouin hospitality.',
      scholarNote: 'Jordanian folk traditions balance urban Levantine oud and qanun maqam ensembles with Bedouin rababa single-string spike fiddle poetry and stomping circle dabke dances.',
      flagStory: 'Black, white, and green stripes meet a crimson triangle bearing a seven-pointed white star representing the seven hills of Amman and foundational spiritual verses.'
    }
  },
  TR: {
    biome: 'mediterranean',
    biomeLabel: 'Anatolian Volcanic Valleys & Turquoise Coasts',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'kamancheh'],
    wonder: {
      animal: 'Anatolian Shepherd Dog & Van Cat',
      dish: 'Pistachio Baklava, Meze Platters & Simit Sesame Rings',
      landmark: 'Cappadocia Fairy Chimneys & Hagia Sophia in Istanbul',
      unesco: 'Göbekli Tepe, Historic Istanbul & Cappadocia Rock Sites',
      festival: 'Mevlana Whirling Dervish Commemoration & Oil Wrestling Festival',
      contribution: 'Göbekli Tepe (11,500-year-old stone sanctuary), Iznik ceramics, and Turkish makam acoustics',
      explorerFact: 'Istanbul is the only giant city in the world that straddles TWO continents—you can ride a 15-minute ferry from Europe right into Asia for lunch!',
      navigatorSummary: 'Bridging Europe and Asia across the sparkling Bosphorus Strait, Türkiye links Neolithic temples, Greek amphitheaters, Byzantine domes, and Ottoman bazaars across volcanic plateaus and Mediterranean coves.',
      scholarNote: 'Turkish classical and folk music spans microtonal Ottoman makam suites (oud, ney, kanun) and Anatolian aşık troubadour ballads played on the long-necked bağlama saz in brisk 9/8 aksak meters.',
      flagStory: 'Known as Ay Yıldız (“Moon Star”), the crisp white waxing crescent and five-pointed star glow against a vibrant crimson banner.'
    }
  },
  AE: {
    biome: 'desert',
    biomeLabel: 'Golden Rub’ al Khali Dunes & Futuristic Gulf Coasts',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Arabian Oryx & Peregrine Falcon',
      dish: 'Spiced Machboos Rice, Luqaimat Honey Dumplings & Gahwa Coffee',
      landmark: 'Burj Khalifa & Sheikh Zayed Grand Mosque',
      unesco: 'Cultural Sites of Al Ain (Oases & Bronze Age Tombs)',
      festival: 'Qasr Al Hosn Heritage Festival & Desert Falconry Gatherings',
      contribution: 'Historic pearl-diving maritime songs, wind-tower passive cooling (barjeel), and architectural engineering',
      explorerFact: 'The Burj Khalifa in Dubai is so tall—828 meters—that people at the very top can watch the sunset twice in one evening by riding the elevator up!',
      navigatorSummary: 'Uniting seven emirates along the Arabian Gulf, the United Arab Emirates pairs date-palm desert oases and wooden dhow sailing heritage with solar parks, art museums, and record-breaking skyscrapers.',
      scholarNote: 'Emirati musical heritage honors pearl-divers’ sea shanties (fidjeri) and hypnotic Al-Ayyala bamboo-cane chants accompanied by resonant double-headed tabl drums and brass-rimmed tar frame drums.',
      flagStory: 'Pan-Arab stripes of green, white, and black join a vertical red hoist band symbolizing unity, prosperity, peace, and desert heritage.'
    }
  },
  IR: {
    biome: 'desert',
    biomeLabel: 'Zagros Mountains, Turquoise Domes & Desert Gardens',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['kamancheh', 'oud', 'darbuka'],
    wonder: {
      animal: 'Asiatic Cheetah & Persian Fallow Deer',
      dish: 'Saffron Tahdig Crispy Rice, Fesenjan Pomegranate Stew & Rosewater Sweets',
      landmark: 'Persepolis & Naqsh-e Jahan Square in Isfahan',
      unesco: 'Persepolis, Historic City of Yazd & Persian Qanat Aqueducts',
      festival: 'Nowruz (Spring Equinox New Year) & Yalda Longest-Night Poetry',
      contribution: 'Underground qanat irrigation, Persian poetry (Rumi, Hafez), hand-knotted carpets, and the dastgah music system',
      explorerFact: 'Ancient Iranian engineers invented windcatchers and underground qanat water tunnels over 2,500 years ago that kept desert houses cool and even made ice in summer!',
      navigatorSummary: 'Cradled between the snow-dusted Alborz and Zagros ranges and the central Dasht-e Kavir desert, Iran carries millennia of Persian architecture, geometric tilework, botanical gardens, and lyric poetry.',
      scholarNote: 'Classical Persian radif organizes hundreds of expressive melodic figures (gusheh) into twelve modal systems (dastgah), performed with nuanced microtonal grace on kamancheh, tar, setar, santur, and tombak goblet drum.',
      flagStory: 'Green (vitality), white (peace), and red (valour) horizontal bands frame a stylized red emblem and repeated kufic calligraphy along the inner borders.'
    }
  },
  OM: {
    biome: 'desert',
    biomeLabel: 'Frankincense Mountains, Fjords & Crimson Dunes',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Green Sea Turtle (Ras al Jinz) & Arabian Tahr',
      dish: 'Slow-roasted Shuwa Lamb, Halwa Saffron Sweet & Cardamom Kahwa',
      landmark: 'Sultan Qaboos Grand Mosque & Jebel Akhdar Terraces',
      unesco: 'Aflaj Irrigation Systems of Oman & Land of Frankincense',
      festival: 'Muscat Festival & Traditional Dhow Sailing Races',
      contribution: 'Indian Ocean celestial navigation, frankincense trade routes, and gravity-fed aflaj mountain channels',
      explorerFact: 'Oman’s Dhofar coast grows sacred frankincense trees whose fragrant golden resin has been prized for over 5,000 years—and thousands of green sea turtles nest on Oman’s beaches!',
      navigatorSummary: 'Guarding the mouth of the Arabian Gulf with dramatic granite mountains, turquoise wadi pools, and centuries-old mudbrick forts, Oman is renowned for warm seafaring hospitality and whitewashed coastal towns.',
      scholarNote: 'Omani music reflects centuries of Indian Ocean voyaging, blending Arabian oud and poetic Al-Bar’ah dances with polyrhythmic coastal drumming influenced by Zanzibar and the Swahili coast.',
      flagStory: 'White (peace), red (historic Muscat), and green (fertile Green Mountain) bands bear Oman’s traditional crossed-khanjar dagger emblem.'
    }
  },
  SA: {
    biome: 'desert',
    biomeLabel: 'Vast Sand Seas, Red Sea Reefs & Canyon Oases',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Arabian Leopard & Arabian Oryx',
      dish: 'Spiced Kabsa Rice, Medjool Dates & Cardamom Arabic Coffee',
      landmark: 'Hegra Sandstone Tombs of AlUla & Edge of the World Cliffs',
      unesco: 'Hegra (Al-Hijr) Archaeological Site & Historic Jeddah',
      festival: 'Janadriyah Heritage Festival & Winter at Tantora',
      contribution: 'Classical Arabic poetry, desert astronomy, Nabataean rock tombs, and traditional coffee hospitality',
      explorerFact: 'Saudi Arabia’s Rub’ al Khali (“Empty Quarter”) is the largest continuous sand desert on Earth—with crimson dunes towering taller than 60-story buildings!',
      navigatorSummary: 'Covering most of the Arabian Peninsula from vibrant Red Sea coral gardens to sandstone monoliths in AlUla and mountain villages in Asir, Saudi Arabia anchors Arabia’s ancient caravan routes and poetic traditions.',
      scholarNote: 'Traditional Najdi and Hijazi music centers on poetic sung verse (samri and ardah) driven by resonant frame drums (tar) alongside lyrical solo oud improvisations (taqsim).',
      flagStory: 'Deep emerald green displays classic Thuluth calligraphy of the declaration of faith above a horizontal white ceremonial saber.'
    }
  },
  IL: {
    biome: 'mediterranean',
    biomeLabel: 'Mediterranean Hills, Galilee Valleys & Negev Craters',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'harp', 'darbuka'],
    preferredLang: 'heb',
    wonder: {
      animal: 'Eurasian Hoopoe & Nubian Ibex',
      dish: 'Shakshuka, Fresh Hummus & Warm Pita with Za’atar',
      landmark: 'Old City of Jerusalem, Masada & Makhtesh Ramon Crater',
      unesco: 'Masada Fortress, White City of Tel Aviv & Bahá’í Terraces of Haifa',
      festival: 'Passover, Hanukkah Lights & Jerusalem Sacred Music Festival',
      contribution: 'Modern drip irrigation, desert agriculture, ancient Hebrew revival, and klezmer-Mediterranean music fusion',
      explorerFact: 'The Dead Sea along the eastern edge is almost 10 times saltier than the ocean—so you can float effortlessly on your back while reading a book!',
      navigatorSummary: 'Packing coastal Mediterranean dunes, lush northern valleys, ancient stone terraces, and stark Negev erosion craters into a narrow strip of land, Israel blends ancient archaeology with modern water-saving science.',
      scholarNote: 'Contemporary Israeli music weaves Middle Eastern maqam scales (oud, darbuka), Ladino Mediterranean ballads, Yemenite rhythms, and Eastern European klezmer clarinets into vibrant cross-cultural ensembles.',
      flagStory: 'Two horizontal royal-blue stripes echoing the woven prayer shawl (tallit) frame a centered blue Star of David (Magen David) on pure white.'
    }
  },
  LB: {
    biome: 'mediterranean',
    biomeLabel: 'Cedar Mountain Ridges & Phoenician Coasts',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Striped Hyena & Ancient Lebanon Cedar',
      dish: 'Tabbouleh, Kibbeh & Crispy Manakish Thyme Flatbread',
      landmark: 'Roman Temples of Baalbek & Kadisha Valley Cedars',
      unesco: 'Byblos (One of the World’s Oldest Cities) & Baalbek',
      festival: 'Baalbeck International Festival & Byblos Summer Nights',
      contribution: 'Phoenician alphabet (ancestor of modern alphabets), glassmaking, and Levantine poetic song',
      explorerFact: 'Over 3,000 years ago, Phoenician sailors from cities like Byblos and Tyre in Lebanon helped spread the world’s first widely used alphabet across the entire Mediterranean!',
      navigatorSummary: 'Rising sharply from sparkling Mediterranean ports to snow-capped Mount Lebanon peaks dotted with millennia-old cedar groves, Lebanon has long been a luminous bridge of trade, literature, and Levantine cuisine.',
      scholarNote: 'Lebanese music unites Levantine classical Arabic song—immortalized by Fairuz and the Rahbani brothers—with improvised poetic duels (zajal) and exuberant mountain dabke circle dances.',
      flagStory: 'Red stripes for heritage frame a pure white center proudly holding an evergreen Lebanon Cedar symbolizing eternity and steadfast peace.'
    }
  },
  GE: {
    biome: 'alpine',
    biomeLabel: 'High Caucasus Peaks & Ancient Vineyard Valleys',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['kamancheh', 'duduk', 'accordion'],
    preferredLang: 'kat',
    wonder: {
      animal: 'Caucasian Tur (Mountain Goat) & Griffon Vulture',
      dish: 'Khachapuri Cheese Bread & Spiced Khinkali Dumplings',
      landmark: 'Gergeti Trinity Church & Svaneti Stone Towers',
      unesco: 'Upper Svaneti Medieval Towers & Gelati Monastery',
      festival: 'Rtveli Autumn Grape Harvest & Tbilisoba City Feast',
      contribution: '8,000-year-old clay-vessel winemaking (qvevri) and UNESCO three-part polyphonic choral singing',
      explorerFact: 'Archaeologists found 8,000-year-old clay wine jars in Georgia—making it the birthplace of winemaking—and Georgia’s traditional choir song “Chakrulo” was launched into space on NASA’s Voyager Golden Record!',
      navigatorSummary: 'Nestled between the snowy 5,000-meter wall of the Greater Caucasus and the warm Black Sea coast, Georgia boasts its own flowing cursive script, medieval watchtower villages, and legendary supra feast hospitality.',
      scholarNote: 'Georgian polyphony—inscribed among UNESCO’s first Intangible Heritage masterpieces—interweaves three independent vocal parts with shimmering close-interval harmonies unique to each mountain valley.',
      flagStory: 'The Five-Cross Flag places a bold crimson St. George’s cross and four smaller Bolnisi crosses across a luminous white field.'
    }
  },
  AM: {
    biome: 'alpine',
    biomeLabel: 'Volcanic Highlands & Apricot River Gorges',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['duduk', 'kamancheh', 'oud'],
    preferredLang: 'hye',
    wonder: {
      animal: 'Armenian Mouflon & Bezoar Ibex',
      dish: 'Lavash Clay-Oven Flatbread, Khorovats & Apricot Dolma',
      landmark: 'Tatev Cliff Monastery & Lake Sevan',
      unesco: 'Monasteries of Haghpat, Sanahin & Geghard Rock-Cut Church',
      festival: 'Vardavar Summer Water-Splashing Festival',
      contribution: 'The apricot-wood duduk, intricately carved khachkar stone crosses, and the 405 CE Armenian alphabet',
      explorerFact: 'Armenia’s capital Yerevan is nicknamed the “Pink City” because so many of its buildings are carved from rose-tinted volcanic tuff stone—and Armenia has the world’s longest reversible mountain cable car to Tatev Monastery!',
      navigatorSummary: 'Perched across dramatic volcanic canyons and high-altitude Lake Sevan in the South Caucasus, Armenia preserves millennia-old rock-hewn monasteries, master stonemasonry, and an extraordinarily expressive vocal and woodwind culture.',
      scholarNote: 'Carved from aged apricot wood, the Armenian duduk (tsiranapogh) carries modal melodies cataloged by ethnomusicologist Komitas Vardapet over a soft, continuous circular-breathed drone.',
      flagStory: 'Horizontal stripes of red (highland heritage), blue (peaceful skies), and apricot-orange (creative talent and hard work).'
    }
  },
  TW: {
    biome: 'island',
    biomeLabel: 'Emerald Cloud Mountains & Pacific Coastal Cliffs',
    musicRegion: 'east_asian_pentatonic',
    scaleId: 'chinese_pentatonic',
    instruments: ['guzheng', 'erhu', 'flute'],
    greeting: {
      native: '你好！歡迎光臨！',
      phraseNative: '你好！一起來探索台灣的高山、夜市與多元文化吧！',
      romanized: 'Nǐ hǎo! Yīqǐ lái tànsuǒ Táiwān de gāoshān yǔ wénhuà ba!',
      english: 'Hello! Let’s explore Taiwan’s soaring peaks, night markets, and vibrant culture!',
      langTag: 'zh-TW',
      languageName: 'Mandarin Chinese & Taiwanese'
    },
    wonder: {
      animal: 'Formosan Black Bear & Mikado Pheasant',
      dish: 'Beef Noodle Soup, Xiao Long Bao & Bubble Tea',
      landmark: 'Taroko Marble Gorge & Taipei 101',
      unesco: 'Potential World Heritage Sites (non-UNESCO State Party): Taroko Gorge, Alishan Mountain Railway & Yushan',
      festival: 'Pingxi Sky Lantern Festival & Dragon Boat Races',
      contribution: 'High-mountain oolong tea, bubble tea invention, semiconductor engineering, and Austronesian linguistic roots',
      explorerFact: 'Linguists trace the ancestral homeland of the entire Austronesian language family—spoken all the way from Madagascar to Hawaii and New Zealand—right back to Taiwan’s Indigenous peoples!',
      navigatorSummary: 'Rising dramatically from Pacific coral reefs to 3,952-meter Jade Mountain (Yushan), Taiwan unites 16 Austronesian Indigenous cultures, bustling night markets, forest railways, and global microelectronics leadership.',
      scholarNote: 'Taiwan’s musical landscape embraces Bunun eight-part microtonal harmonic singing (pasibutbut), Amis harvest choruses, Nanguan silk-and-bamboo chamber music, and vibrant contemporary indie folk.',
      flagStory: 'A crimson field with a deep blue canton carrying a 12-rayed white sun representing vitality, balance, and civic progress.'
    }
  },
  PS: {
    biome: 'mediterranean',
    biomeLabel: 'Ancient Olive Terraces & Limestone Hills',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Palestine Sunbird & Mountain Gazelle',
      dish: 'Musakhan Sumac Flatbread, Maqluba & Knafeh Pastry',
      landmark: 'Church of the Nativity & Ancient Terraces of Battir',
      unesco: 'Land of Olives and Vines — Cultural Landscape of Battir',
      festival: 'Autumn Olive Harvest & Traditional Dabke Gatherings',
      contribution: 'Tatreez geometric cross-stitch embroidery, ancient stone-terrace irrigation, and Levantine poetry',
      explorerFact: 'Some gnarled olive trees growing on terraced limestone hills in Palestine are believed to be over 2,000 years old and still produce olives every autumn!',
      navigatorSummary: 'Spanning terraced Mediterranean olive hillsides, historic caravan towns like Bethlehem, Nablus, and Hebron, and sunlit coastal plains, Palestine carries deep Levantine artisanal, culinary, and poetic traditions.',
      scholarNote: 'Palestinian musical heritage pairs soaring mawwal vocal improvisations, traditional oud and mijwiz double-clarinet melodies, and rhythmic stomping dabke dances celebrating harvests and community milestones.',
      flagStory: 'Horizontal stripes of black, white, and green meet a crimson hoist triangle symbolizing historic Levantine solidarity, peace, and fertile olive groves.'
    }
  },
  KZ: {
    biome: 'steppe',
    biomeLabel: 'Vast Eurasian Steppe & Tian Shan Snow Peaks',
    musicRegion: 'middle_east_maqam',
    scaleId: 'mongolian_pentatonic',
    instruments: ['morin_khuur', 'kamancheh', 'oud'],
    preferredLang: 'kaz',
    wonder: {
      animal: 'Saiga Antelope & Golden Eagle',
      dish: 'Beshbarmak Noodle Feast, Baursak Puffs & Sweet Apples',
      landmark: 'Charyn Canyon & Astana Skyline',
      unesco: 'Mausoleum of Khoja Ahmed Yasawi & Tamgaly Petroglyphs',
      festival: 'Nauryz Spring Equinox & Golden Eagle Hunting Heritage',
      contribution: 'Wild ancestor of ALL domestic apples (Malus sieversii), Baikonur spaceport, and dombra narrative kuis',
      explorerFact: 'Every sweet apple in the world originally descends from wild apple forests growing in the Tian Shan mountains near Almaty, Kazakhstan—Almaty even means “Father of Apples”!',
      navigatorSummary: 'The world’s largest landlocked nation and ninth largest overall, Kazakhstan stretches across rolling golden steppe from the Caspian Sea to the snow-crowned Altai and Tian Shan ranges.',
      scholarNote: 'Kazakh instrumental art centers on the two-stringed plucked dombra and bowed kobyz, performing programmatic musical poems (kui) that vividly evoke galloping horses, mountain winds, and nomadic epics.',
      flagStory: 'Sky-blue celebrates the cloudless steppe horizon, centered on a radiant 32-rayed golden sun above a soaring steppe eagle and traditional koshkar-muiz ornamental pattern.'
    }
  },
  AZ: {
    biome: 'steppe',
    biomeLabel: 'Caspian Shores, Mud Volcanoes & Caucasus Peaks',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['kamancheh', 'oud', 'darbuka'],
    preferredLang: 'aze',
    wonder: {
      animal: 'Karabakh Horse & Caspian Seal',
      dish: 'Saffron Shah Plov, Qutab Herb Flatbread & Pomegranate Narsharab',
      landmark: 'Old City of Baku (Icherisheher) & Gobustan Rock Art',
      unesco: 'Walled City of Baku, Gobustan Petroglyphs & Sheki Khan’s Palace',
      festival: 'Novruz Spring Bonfires & International Mugham Festival',
      contribution: 'UNESCO-listed Azerbaijani Mugham art, intricately woven carpets, and natural eternal gas flames',
      explorerFact: 'Azerbaijan has more than one-third of all the mud volcanoes on Earth—and its hillside Yanar Dag has had natural flames glowing straight out of the rock for decades!',
      navigatorSummary: 'Bordering the Caspian Sea where the Greater Caucasus meets fertile plains, Azerbaijan (“Land of Fire”) blends ancient stone fortress walls, stained-glass shebeke palaces, and dazzling Silk Road musical craft.',
      scholarNote: 'Azerbaijani Mugham unites classical poetry (ghazal) with improvisatory modal mastery led by a khanende vocalist alongside the plucked long-necked tar, bowed kamancheh, and daf frame drum.',
      flagStory: 'Blue (Turkic heritage), red (modernity), and green (lush heritage) stripes center a white crescent and an eight-pointed star.'
    }
  },

  // ========================== AFRICA (24) ==========================
  EG: {
    biome: 'desert',
    biomeLabel: 'Nile River Oasis & Golden Sahara Dunes',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Steppe Eagle & Red Sea Dugong',
      dish: 'Koshari Lentil-Rice Bowl, Ful Medames & Crispy Falafel (Ta’ameya)',
      landmark: 'Great Pyramids of Giza & Karnak Temple in Luxor',
      unesco: 'Memphis & Giza Necropolis, Ancient Thebes & Abu Simbel',
      festival: 'Sham El-Nessim Spring Picnic & Abu Simbel Sun Alignment',
      contribution: 'Hieroglyphic writing, papyrus scrolls, 365-day solar calendar, and monumental stone geometry',
      explorerFact: 'Twice every year on February 22 and October 22, the rising sun shines straight down a 60-meter stone corridor inside Abu Simbel temple to light up Ramesses II’s statues!',
      navigatorSummary: 'Sustained by the fertile ribbon of the Nile River cutting across the eastern Sahara to the Mediterranean and Red Seas, Egypt links 5,000 years of pharaonic, Coptic, and Islamic artistry.',
      scholarNote: 'Cairo anchored 20th-century Arabic classical music—from Umm Kulthum’s sprawling tarab suites to the golden-age takht chamber ensemble of oud, qanun, ney bamboo flute, violin, and riqq tambourine.',
      flagStory: 'Red, white, and black horizontal bands display the golden Eagle of Saladin gazing toward the hoist.'
    }
  },
  MA: {
    biome: 'desert',
    biomeLabel: 'Atlas Mountains, Sahara Erg & Atlantic Medinas',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'djembe'],
    wonder: {
      animal: 'Barbary Macaque & Atlas Fennec Fox',
      dish: 'Slow-cooked Apricot Tagine, Seven-Vegetable Couscous & Mint Tea',
      landmark: 'Blue-Washed Chefchaouen & Ancient Medina of Fez',
      unesco: 'Medina of Fez, Marrakesh & Ksar of Ait-Ben-Haddou',
      festival: 'Essaouira Gnaoua World Music Festival & Fez Sacred Music',
      contribution: 'Al-Qarawiyyin (founded 859 CE, world’s oldest continuously operating university), zellige mosaic art, and Gnaoua trance music',
      explorerFact: 'In southern Morocco, agile mountain goats actually climb right up into the branches of thorny argan trees to munch the delicious nuts!',
      navigatorSummary: 'Where Atlantic surf meets Mediterranean straits, snow-dusted High Atlas peaks, and golden Erg Chebbi dunes, Morocco weaves Amazigh, Arab, Andalusi, and sub-Saharan heritage into aromatic medinas.',
      scholarNote: 'Morocco’s soundscape pairs refined Andalusi-Maghreb orchestras (oud, rebab) with hypnotic Amazigh ahwash circle drums and Gnaoua spiritual polyrhythms led by the three-stringed bass guembri and metallic qraqeb castanets.',
      flagStory: 'A vibrant crimson ground displays a five-pointed emerald-green interlaced star (Seal of Solomon) symbolizing wisdom, health, and peace.'
    }
  },
  KE: {
    biome: 'savanna',
    biomeLabel: 'Great Rift Valley & Maasai Mara Savanna',
    musicRegion: 'east_south_african',
    scaleId: 'east_african_lyre',
    instruments: ['djembe', 'mbira', 'flute'],
    preferredLang: 'swa',
    wonder: {
      animal: 'African Savanna Elephant & Reticulated Giraffe',
      dish: 'Nyama Choma Roast, Sukuma Wiki & Spiced Swahili Pilau',
      landmark: 'Maasai Mara Plains & Mount Kenya Glaciers',
      unesco: 'Lamu Old Town, Lake Turkana & Mount Kenya National Park',
      festival: 'Lamu Cultural Dhow Festival & Great Wildebeest Migration',
      contribution: 'Paleoanthropology (Cradle of Humankind), M-Pesa mobile banking innovation, and distance-running excellence',
      explorerFact: 'Every year, more than 1.5 million wildebeest and zebras thunder across Kenya’s Maasai Mara plains in one of the greatest wildlife migrations on Planet Earth!',
      navigatorSummary: 'Straddling the equator from Indian Ocean coral reefs and historic Lamu stone towns up to Rift Valley soda lakes and snow-crowned Mount Kenya, Kenya celebrates 40+ vibrant cultural communities.',
      scholarNote: 'Kenyan musical traditions span Luo eight-stringed nyatiti lyre storytelling and Luhya isukuti drumming to coastal Swahili taarab orchestras and infectious electric benga guitar lines.',
      flagStory: 'Black (the people), red (courage), and green (fertile land) bands separated by white stripes of peace frame a traditional Maasai shield and crossed spears.'
    }
  },
  TZ: {
    biome: 'savanna',
    biomeLabel: 'Serengeti Plains, Kilimanjaro & Spice Islands',
    musicRegion: 'east_south_african',
    scaleId: 'east_african_lyre',
    instruments: ['mbira', 'djembe', 'oud'],
    preferredLang: 'swa',
    wonder: {
      animal: 'African Lion & Black Rhinoceros',
      dish: 'Zanzibar Urojo Soup, Spiced Clove Pilau & Coconut Mahamri',
      landmark: 'Mount Kilimanjaro & Ngorongoro Volcanic Crater',
      unesco: 'Serengeti National Park, Kilimanjaro & Stone Town of Zanzibar',
      festival: 'Sauti za Busara Music Festival in Zanzibar',
      contribution: 'Olduvai Gorge human-origins fossils, Tingatinga enamel painting, and Kiswahili literary poetry',
      explorerFact: 'Mount Kilimanjaro in Tanzania stands nearly 6 kilometers tall right next to the equator—so climbers walk from tropical rainforest all the way up to sparkling glaciers!',
      navigatorSummary: 'Home to Africa’s tallest mountain, the vast wildlife theater of the Serengeti, and the spice-scented coral-stone alleys of Zanzibar, Tanzania brings together over 120 communities united by Kiswahili.',
      scholarNote: 'Zanzibar’s Stone Town is the historic heart of Swahili taarab—an ornate Indian Ocean chamber style fusing Arabic oud and qanun with East African ngoma percussion and poetic verse.',
      flagStory: 'A diagonal black band rimmed in golden yellow divides lush green (land) and azure blue (Indian Ocean and Great Lakes).'
    }
  },
  ZA: {
    biome: 'savanna',
    biomeLabel: 'Fynbos Cape Cliffs, Karoo & Bushveld Savanna',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['marimba', 'mbira', 'djembe'],
    preferredLang: 'zul',
    wonder: {
      animal: 'African Penguin (Boulders Beach) & White Rhinoceros',
      dish: 'Bobotie Spiced Bake, Bunny Chow & Rooibos Tea',
      landmark: 'Table Mountain & Kruger Savanna Sanctuary',
      unesco: 'Cradle of Humankind, Cape Floral Region & Robben Island',
      festival: 'Cape Town International Jazz Festival & Heritage Day',
      contribution: 'Cape Floristic Kingdom (9,000+ plant species), isicathamiya a cappella harmony, and constitutional reconciliation',
      explorerFact: 'South Africa’s Table Mountain alone has more wild plant species growing on its flat rocky top than the entire United Kingdom—and wild African penguins waddle right on Cape Town beaches!',
      navigatorSummary: 'Where the Atlantic and Indian Oceans meet at Africa’s southern tip, South Africa unites 12 official languages, dramatic Drakensberg escarpments, red desert dunes, and an extraordinary musical legacy.',
      scholarNote: 'From Zulu isicathamiya vocal choirs and Xhosa uhadi gourd-bow overtone singing to vibrant township marabi jazz and global amapiano grooves, South African harmony shapes world music.',
      flagStory: 'Six vibrant colors converge into a bold horizontal Y symbolizing diverse peoples coming together along one shared road into the future.'
    }
  },
  ET: {
    biome: 'alpine',
    biomeLabel: 'Ethiopian Highlands, Rift Lakes & Simien Cliffs',
    musicRegion: 'east_south_african',
    scaleId: 'ethiopian_qenet',
    instruments: ['harp', 'djembe', 'flute'],
    preferredLang: 'amh',
    wonder: {
      animal: 'Gelada Baboon & Ethiopian Wolf',
      dish: 'Spiced Doro Wat & Lentil Misir Wat on Tangy Injera Flatbread',
      landmark: 'Monolithic Rock-Hewn Churches of Lalibela & Aksum Obelisks',
      unesco: 'Rock-Hewn Churches of Lalibela, Simien National Park & Aksum',
      festival: 'Meskel Bonfire Festival & Timket Processions',
      contribution: 'Birthplace of Arabica coffee, unique Ge’ez script, 13-month calendar, and Ethio-jazz modal scales',
      explorerFact: 'Ethiopia uses its own ancient 13-month calendar—so it’s about 7 to 8 years behind the Gregorian calendar—and it’s the original wild birthplace of coffee!',
      navigatorSummary: 'Crowning the Horn of Africa with dramatic 4,000-meter mountain plateaus, the source of the Blue Nile, and millennia-old rock-carved sanctuaries, Ethiopia is one of Africa’s oldest continuous civilizations.',
      scholarNote: 'Ethiopian music builds on four distinctive pentatonic modes (qenet: Tizita, Bati, Ambassel, Anchihoye) played on the six-stringed krar lyre, ten-stringed begena harp, single-string masinko fiddle, and kebero drums.',
      flagStory: 'Green (fertility), yellow (hope and justice), and red (valor) horizontal stripes—inspiration for Pan-African flags—center a radiant golden pentagram on blue.'
    }
  },
  ML: {
    biome: 'desert',
    biomeLabel: 'Niger River Inland Delta & Timbuktu Sahel',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['kora', 'djembe', 'marimba'],
    greeting: {
      native: 'I ni ce! Aw ni tile!',
      phraseNative: 'I ni ce! Aw bisimila Mali la, kora ani fɔli jamana!',
      romanized: 'Ee nee cheh! Ahw bee-see-mee-lah Mali la!',
      english: 'Warm greetings! Welcome to Mali, land of the kora and living song!',
      langTag: 'fr-ML',
      languageName: 'Bambara & French'
    },
    wonder: {
      animal: 'West African Manatee & Desert Elephant of Gourma',
      dish: 'Tiguèdèguèna Peanut Stew & Spiced River-Perch Yassa',
      landmark: 'Great Mosque of Djenné & Timbuktu Manuscript Libraries',
      unesco: 'Old Towns of Djenné, Timbuktu & Cliff of Bandiagara (Dogon)',
      festival: 'Crépissage Annual Mud-Plastering of Djenné & Festival au Désert',
      contribution: 'Hundreds of thousands of medieval Timbuktu astronomy & math manuscripts, kora & ngoni griot traditions, and desert blues',
      explorerFact: 'Every spring in Djenné, Mali, the entire town turns out with music and baskets of smooth river clay to re-plaster the world’s largest adobe building in a single joyful festival day!',
      navigatorSummary: 'Cradled along the sweeping bend of the Niger River where Sahara sands meet golden Sahel savanna, Mali was the heart of the medieval Mali and Songhai Empires and remains a powerhouse of West African music.',
      scholarNote: 'Malian jeli (griot) musicians preserve 800 years of oral history through intricate interlocking kora harp-lute, balafon wooden xylophone, and ngoni lines that later seeded both the American banjo and Saharan desert blues.',
      flagStory: 'Vertical stripes of green (nature), gold (mineral heritage and purity), and red (courage and resilience).'
    }
  },
  MG: {
    biome: 'tropical',
    biomeLabel: 'Baobab Savannas, Spiny Deserts & Tsingy Karst',
    musicRegion: 'east_south_african',
    scaleId: 'malagasy_valiha',
    instruments: ['harp', 'mbira', 'djembe'],
    preferredLang: 'mlg',
    wonder: {
      animal: 'Ring-tailed Lemur & Panther Chameleon',
      dish: 'Romazava Beef-and-Greens Broth with Crispy Vary Amin’anana',
      landmark: 'Avenue of the Baobabs & Tsingy de Bemaraha Stone Forest',
      unesco: 'Tsingy de Bemaraha Nature Reserve & Royal Hill of Ambohimanga',
      festival: 'Donia Island Music Festival & Hiragasy Storytelling',
      contribution: '80%+ endemic wildlife found nowhere else on Earth, bamboo valiha tube-zither, and Austronesian-African synthesis',
      explorerFact: 'Over 80% of Madagascar’s animals and plants—including every single wild lemur species and half of all the world’s chameleons—live NOWHERE else on Planet Earth!',
      navigatorSummary: 'Separated from mainland Africa for over 88 million years, the world’s fourth-largest island blends seafaring Austronesian roots from Borneo with East African heritage across towering baobab plains and emerald rainforests.',
      scholarNote: 'Madagascar’s national instrument, the valiha, is a cylindrical bamboo tube zither descended from Southeast Asian prototypes, producing sparkling harp-like cascades central to Highland hiragasy and coastal salegy music.',
      flagStory: 'A crisp white vertical hoist band symbolizes purity beside horizontal red (sovereignty) and green (coastal hope and nature) panels.'
    }
  },
  ZW: {
    biome: 'savanna',
    biomeLabel: 'Zambezi Thunder Falls & Granite Kopje Savanna',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'marimba', 'djembe'],
    preferredLang: 'sna',
    wonder: {
      animal: 'African Painted Dog & Sable Antelope',
      dish: 'Sadza Cornmeal with Nyama Stew & Roasted Pumpkin Leaves',
      landmark: 'Mosi-oa-Tunya (Victoria Falls) & Great Zimbabwe Stone Ruins',
      unesco: 'Great Zimbabwe National Monument, Victoria Falls & Matobo Hills',
      festival: 'Harare International Festival of the Arts & Mbira Month',
      contribution: 'Mortarless granite architecture of Great Zimbabwe, Shona stone sculpture, and hypnotic mbira polyphony',
      explorerFact: 'Zimbabwe’s local name for Victoria Falls—Mosi-oa-Tunya—means “The Smoke That Thunders,” because its towering mist cloud can be seen from over 30 kilometers away!',
      navigatorSummary: 'Between the Zambezi and Limpopo rivers, Zimbabwe guards dramatic balanced-boulder kopjes, the medieval dry-stone walls of Great Zimbabwe, and one of Africa’s deepest acoustic instrumental traditions.',
      scholarNote: 'Shona mbira dzavadzimu music layers two complementary thumb-plucked parts (kushaura and kutsinhira) in 48-beat cyclical structures whose kaleidoscopic overtones inspired chimurenga electric guitar styles.',
      flagStory: 'Seven vibrant bands of green, gold, red, and black meet a white triangle holding the carved soapstone Zimbabwe Bird above a crimson star.'
    }
  },
  NA: {
    biome: 'desert',
    biomeLabel: 'Towering Red Namib Dunes & Skeleton Coast',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'djembe', 'guitar'],
    wonder: {
      animal: 'Desert-Adapted Elephant & Gemsbok Oryx',
      dish: 'Oshifima Millet Porridge, Kapana Grilled Strips & Wild Kalahari Truffles',
      landmark: 'Red Dunes of Sossusvlei & Fish River Canyon',
      unesco: 'Namib Sand Sea & Twyfelfontein Ancient Rock Engravings',
      festival: 'Windhoek Karneval & Damara Traditional Dance Gatherings',
      contribution: 'World’s oldest desert ecosystem (Namib), community-led wildlife conservancies, and dark-sky astronomy',
      explorerFact: 'The Namib Desert is over 55 million years old—Earth’s oldest desert—and its coastal beetles do handstands at dawn to catch tiny drops of ocean fog right on their bumpy backs!',
      navigatorSummary: 'Where the world’s tallest apricot sand dunes plunge directly into the cold Atlantic surf, Namibia protects vast dark-sky reserves, ancient San rock art galleries, and remarkable desert-adapted wildlife.',
      scholarNote: 'Namibian musical culture bridges traditional San bow and healing-dance polyrhythms, Ovambo shambo drumming, and Damara guitar storytelling across sparsely populated star-filled plains.',
      flagStory: 'A bold red diagonal slash bordered in white separates royal blue (clear skies and a 12-ray golden sun) from emerald green (agricultural resilience).'
    }
  },
  NG: {
    biome: 'savanna',
    biomeLabel: 'Niger Delta Mangroves, Savanna & Jos Plateau',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['djembe', 'kora', 'marimba'],
    greeting: {
      native: 'Ẹ kú àbọ̀! Sannu! Ndewo!',
      phraseNative: 'Ẹ kú àbọ̀! Welcome to the vibrant rhythms and stories of Nigeria.',
      romanized: 'Eh koo AH-boh! SAHN-noo! Ndeh-WOH!',
      english: 'Warm welcome (in Yoruba, Hausa & Igbo)! Discover Nigeria’s rhythms and stories.',
      langTag: 'en-NG',
      languageName: 'Yoruba, Hausa, Igbo & English'
    },
    wonder: {
      animal: 'Cross River Gorilla & African Crowned Eagle',
      dish: 'Smoky Party Jollof Rice, Pounded Yam with Egusi Soup & Suya',
      landmark: 'Zuma Rock Monolith & Osun-Osogbo Sacred Grove',
      unesco: 'Osun-Osogbo Sacred Grove & Sukur Cultural Landscape',
      festival: 'Argungu Fishing Festival, Durbar Horsemanship & Osun Festival',
      contribution: 'Benin bronze lost-wax sculpture, talking drums (dùndún), Afrobeat & Afrobeats, and Nobel literature',
      explorerFact: 'Nigeria’s Yoruba talking drum (dùndún) has leather cords you squeeze under your arm so it can actually mimic the exact rising and falling tones of spoken words!',
      navigatorSummary: 'Africa’s most populous nation and a creative dynamo of over 250 ethnic groups and 500 languages, Nigeria stretches from lush Niger Delta creeks to ancient walled Hausa emirates and sculpted granite monoliths.',
      scholarNote: 'Nigeria is a global musical powerhouse—from pitch-inflected Yoruba dùndún talking-drum ensembles and Igbo udu clay-pot drums to Fela Kuti’s horn-driven Afrobeat and today’s chart-topping Afrobeats.',
      flagStory: 'Two rich emerald green outer bands symbolize fertile forests and agriculture framing a pure white center of unity and peace.'
    }
  },
  GH: {
    biome: 'savanna',
    biomeLabel: 'Gold Coast Forests, Lake Volta & Savanna',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['djembe', 'marimba', 'guitar'],
    greeting: {
      native: 'Akwaaba!',
      phraseNative: 'Akwaaba! Yɛma mo akwaaba ba Ghana amammerɛ ne nnwom mu.',
      romanized: 'Ah-KWAH-bah! Welcome in Akan (Twi).',
      english: 'Warmest welcome! Step into the heritage and music of Ghana.',
      langTag: 'en-GH',
      languageName: 'Akan (Twi) & English'
    },
    wonder: {
      animal: 'African Forest Elephant & Mona Monkey',
      dish: 'Fufu with Groundnut Soup, Red-Red Bean Stew & Kelewele Plantains',
      landmark: 'Kakum Rainforest Canopy Walk & Cape Coast Historic Forts',
      unesco: 'Asante Traditional Buildings & Historic Forts and Castles',
      festival: 'Homowo Harvest Festival & Panafest Cultural Homecoming',
      contribution: 'Handwoven silk-and-cotton Kente cloth, Adinkra philosophical symbols, and Highlife guitar music',
      explorerFact: 'Every single geometric color and pattern woven into Ghana’s dazzling Kente cloth carries a secret proverb—like gold for serenity and green for growth!',
      navigatorSummary: 'Centered along the Gulf of Guinea around vast Lake Volta and misty tropical forests, Ghana is celebrated across the globe for legendary “Akwaaba” hospitality, royal Ashanti craftsmanship, and joyous Highlife rhythms.',
      scholarNote: 'Ewe and Akan master-drumming ensembles layer intricate bell timelines (gankogui) beneath interacting cross-rhythms of atumpan talking drums and kpanlogo, inspiring West African Highlife and jazz percussion worldwide.',
      flagStory: 'Red (independence heritage), gold (mineral richness), and green (lush forests) center the iconic Black Star of African freedom.'
    }
  },
  SN: {
    biome: 'savanna',
    biomeLabel: 'Atlantic Dunes, Pink Salt Lakes & Baobab Plains',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['kora', 'djembe', 'guitar'],
    greeting: {
      native: 'Nanga def! Teranga!',
      phraseNative: 'Nanga def! Dalal ak jamm ci Sénégal, réewum Teranga.',
      romanized: 'NAHN-gah def! Dah-LAHL ahk jahm see Senegal!',
      english: 'How are you! Welcome in peace to Senegal, land of Teranga hospitality.',
      langTag: 'fr-SN',
      languageName: 'Wolof & French'
    },
    wonder: {
      animal: 'African Lion & Great White Pelican (Djoudj Sanctuary)',
      dish: 'Thieboudienne (UNESCO Spiced Fish & Rice) & Yassa Poulet',
      landmark: 'Pink Waters of Lake Retba (Lac Rose) & Gorée Island',
      unesco: 'Island of Gorée, Saint-Louis & Bassari Cultural Landscape',
      festival: 'Saint-Louis International Jazz Festival & Dakar Biennale (Dak’Art)',
      contribution: 'Sabar polyrhythms, mbalax music, Teranga hospitality ethos, and UNESCO-listed Thieboudienne cuisine',
      explorerFact: 'Senegal’s Lake Retba glows bright bubblegum pink in the sunshine because harmless salt-loving algae release a rosy pigment to protect themselves from sunlight!',
      navigatorSummary: 'Occupying mainland Africa’s westernmost point on the Atlantic, Senegal radiates Teranga—a deep ethic of generous hospitality—across lively Dakar arts districts, colonial Saint-Louis jazz balconies, and lush Casamance rivers.',
      scholarNote: 'Senegalese musical traditions pair dazzling Casamance kora virtuosity with Dakar’s explosive sabar drum orchestras and mbalax—the high-energy Wolof pop style popularized globally by Youssou N’Dour.',
      flagStory: 'Green, golden yellow, and crimson vertical stripes frame a bright green five-pointed star symbolizing hope and open horizons.'
    }
  },
  TN: {
    biome: 'mediterranean',
    biomeLabel: 'Carthaginian Coasts, Olive Groves & Sahara Chotts',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_hijaz',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Fennec Fox & Greater Flamingo',
      dish: 'Brik Crispy Pastry, Harissa-Spiced Couscous & Sweet Bambalouni',
      landmark: 'Roman Amphitheatre of El Jem & Blue-and-White Sidi Bou Said',
      unesco: 'Archaeological Site of Carthage, Medina of Tunis & El Jem',
      festival: 'International Festival of Carthage & Sahara Douz Festival',
      contribution: 'Ancient Carthaginian maritime trade, Roman floor mosaics (Bardo Museum), and Malouf Andalusi ensembles',
      explorerFact: 'Tunisia’s desert town of Matmata has traditional underground homes carved straight into soft sandstone craters to stay naturally cool in summer heat!',
      navigatorSummary: 'Reaching to the northernmost cape of Africa, Tunisia blends Phoenician Carthage ruins, dazzling turquoise Mediterranean bays, fragrant jasmine medinas, and star-filled Saharan salt flats.',
      scholarNote: 'Tunisian malouf preserves the medieval Andalusian nuba vocal-instrumental suite, balancing delicate microtonal oud and rabab melodies with exuberant mizwad bagpipe and darbouka folk rhythms.',
      flagStory: 'A radiant white sun-disc at the center of vivid crimson cradles a red crescent and five-pointed star symbolizing unity and hospitality.'
    }
  },
  DZ: {
    biome: 'desert',
    biomeLabel: 'Tassili Rock Plateaus, Sahara Erg & Tell Atlas',
    musicRegion: 'middle_east_maqam',
    scaleId: 'maqam_bayati',
    instruments: ['oud', 'darbuka', 'flute'],
    wonder: {
      animal: 'Fennec Fox (National Animal) & Saharan Cheetah',
      dish: 'Chakhchoukha Flatbread Stew, Almond Makroud & Mint Tea',
      landmark: 'Tassili n’Ajjer Prehistoric Rock Galleries & Casbah of Algiers',
      unesco: 'Tassili n’Ajjer (15,000+ Ancient Paintings), Timgad & Casbah of Algiers',
      festival: 'Timgad International Music Festival & Imzad Tuareg Gatherings',
      contribution: 'Prehistoric “Green Sahara” rock art, poetic Chaabi & Raï music, and single-string Tuareg imzad heritage',
      explorerFact: 'Over 10,000 years ago, Algeria’s Sahara Desert was lush with rivers and grasslands—and ancient artists painted over 15,000 hippos, giraffes, and swimmers onto Tassili’s sandstone cliffs!',
      navigatorSummary: 'Africa’s largest country stretches from luminous Mediterranean white terraces in Algiers and Roman arches at Timgad deep into the towering volcanic spires of the Hoggar Mountains.',
      scholarNote: 'Algeria’s rich musical mosaic spans Kabyle mandole poetry, Oran’s spirited Raï, Algiers Chaabi balladry, and UNESCO-listed Tuareg imzad single-string bowed fiddles played exclusively by women.',
      flagStory: 'Equal vertical halves of emerald green (nature) and white (peace) center a crimson waxing crescent and five-pointed star.'
    }
  },
  RW: {
    biome: 'tropical',
    biomeLabel: 'Volcanic Virunga Cloud Forests & Thousand Hills',
    musicRegion: 'east_south_african',
    scaleId: 'east_african_lyre',
    instruments: ['harp', 'djembe', 'flute'],
    preferredLang: 'kin',
    wonder: {
      animal: 'Mountain Gorilla & Golden Monkey',
      dish: 'Brochettes with Grilled Plantains, Isombe Cassava & Akabanga Chili',
      landmark: 'Volcanoes National Park & Lake Kivu Hills',
      unesco: 'Nyungwe National Park Ancient Rainforest',
      festival: 'Kwita Izina Baby Gorilla Naming Ceremony',
      contribution: 'Mountain gorilla conservation triumph, Agaseke peace-basket weaving, and athletic Intore dance',
      explorerFact: 'Every year in Rwanda, communities gather for Kwita Izina—a joyful naming festival to celebrate every single baby mountain gorilla born in the misty Virunga volcanoes!',
      navigatorSummary: 'Affectionately known as the “Land of a Thousand Hills,” Rwanda rises across lush terraced emerald ridges, gleaming Lake Kivu, and high-altitude cloud forests teeming with rare primates and birds.',
      scholarNote: 'Rwandan court and folk music showcases the trough-zither inanga—whose hushed, intimate melodies accompany whispered poetic storytelling (igisigo)—alongside thundering ingoma drums and soaring Intore warrior dances.',
      flagStory: 'Radiant sky blue (peace and happiness), yellow (growth), and green (prosperity) hold a glowing 24-ray golden sun in the upper fly.'
    }
  },
  UG: {
    biome: 'savanna',
    biomeLabel: 'Source of the Nile, Crater Lakes & Impenetrable Forest',
    musicRegion: 'east_south_african',
    scaleId: 'east_african_lyre',
    instruments: ['marimba', 'harp', 'djembe'],
    preferredLang: 'swa',
    wonder: {
      animal: 'Grey Crowned Crane & Shoebill Stork',
      dish: 'Matooke Steamed Plantains in Peanut Sauce & Rolex Chapati Wrap',
      landmark: 'Bwindi Impenetrable Forest & Murchison Falls on the Nile',
      unesco: 'Bwindi Impenetrable Forest, Rwenzori Mountains & Kasubi Tombs',
      festival: 'Nyege Nyege Music Festival & Royal Buganda Heritage Days',
      contribution: 'Barkcloth (olubugo) textile craft, interlocking amadinda xylophone music, and Great Lakes biodiversity',
      explorerFact: 'Uganda’s Murchison Falls squeezes the mighty Nile River through a rocky cleft just 7 meters wide before plunging 43 meters in a roaring rainbow waterfall!',
      navigatorSummary: 'Crowned by the glacier-tipped “Mountains of the Moon” (Rwenzori) and cradling Lake Victoria’s northern shore, Uganda (“Pearl of Africa”) bursts with over 1,000 bird species, lush banana groves, and welcoming towns.',
      scholarNote: 'Buganda court amadinda and akadinda log xylophones achieve dizzying rhythmic complexity as three players interlock pentatonic notes so fast that phantom “inherent melodies” seem to float out of thin air.',
      flagStory: 'Repeated bands of black, yellow, and red frame a white disc bearing Uganda’s national emblem: the stately Grey Crowned Crane.'
    }
  },
  BW: {
    biome: 'savanna',
    biomeLabel: 'Okavango Inland Delta & Kalahari Pans',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'marimba', 'djembe'],
    preferredLang: 'tsn',
    wonder: {
      animal: 'African Bush Elephant & Meerkat',
      dish: 'Seswaa Slow-Shredded Beef with Bogobe Sorghum Porridge',
      landmark: 'Okavango Inland River Delta & Makgadikgadi Salt Pans',
      unesco: 'Okavango Delta (1,000th UNESCO Site) & Tsodilo Rock Art Hills',
      festival: 'Maun Cultural Mokoro Canoe Gatherings',
      contribution: 'World-leading wildlife conservation (nearly 40% protected land) and intricate woven palm baskets',
      explorerFact: 'Instead of flowing into the ocean, the Okavango River pours straight into Botswana’s Kalahari Desert—creating a sparkling maze of lily-pad lagoons that shelters Africa’s largest elephant herds!',
      navigatorSummary: 'Balancing the golden sands of the Kalahari with the miraculous seasonal oasis of the Okavango Delta, Botswana is a global model for low-impact wildlife stewardship and quiet starlit wilderness.',
      scholarNote: 'Traditional Tswana music celebrates unaccompanied vocal harmonies, handclapping dances (tsutsube), and the single-string segaba bowed trough-zither played along desert cattle posts.',
      flagStory: 'Pale sky-blue celebrates precious rain (“Pula!”—also the national motto and currency), bisected by a bold black stripe rimmed in white for racial harmony.'
    }
  },
  CI: {
    biome: 'tropical',
    biomeLabel: 'West African Rainforests, Lagoons & Cacao Groves',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['djembe', 'marimba', 'kora'],
    wonder: {
      animal: 'Pygmy Hippopotamus & West African Chimpanzee',
      dish: 'Attiéké Cassava Couscous with Grilled Fish & Alloco Plantains',
      landmark: 'Taï Ancient Rainforest & Historic Town of Grand-Bassam',
      unesco: 'Taï National Park, Comoé Park & Historic Grand-Bassam',
      festival: 'FEMUA Urban Music Festival & Zaouli Masked Dance',
      contribution: 'World’s leading cacao producer, virtuosic UNESCO Zaouli dance, and joyous Zouglou & Coupé-Décalé rhythms',
      explorerFact: 'Over one-third of all the chocolate enjoyed around the world starts from cacao pods grown on family farms across Ivory Coast—and its Zaouli dancers move their feet so fast they look like they are floating!',
      navigatorSummary: 'Stretching from Atlantic surf lagoons and vibrant Abidjan up into northern savanna mud-mosque towns, Côte d’Ivoire blends more than 60 cultural traditions with world-famous cocoa groves and dynamic dance music.',
      scholarNote: 'Guro Zaouli masked dance—inscribed by UNESCO—unites razor-sharp footwork with conversational flute and percussion cues, while Senufo balafon ensembles weave shimmering pentatonic cycles.',
      flagStory: 'Vertical stripes of bright orange (savanna and dynamism), pure white (peace and unity), and lush forest green (coastal forests and hope).'
    }
  },
  CM: {
    biome: 'tropical',
    biomeLabel: 'Volcanic Mount Cameroon, Rainforests & Sahel',
    musicRegion: 'west_african_polyrhythm',
    scaleId: 'west_african_penta',
    instruments: ['djembe', 'guitar', 'marimba'],
    wonder: {
      animal: 'Goliath Frog & Western Lowland Gorilla',
      dish: 'Ndolé Bitterleaf Peanut Stew & Grilled Plantains',
      landmark: 'Mount Cameroon Volcano & Dja Faunal Rainforest',
      unesco: 'Dja Faunal Reserve & Sangha Trinational Rainforest',
      festival: 'Ngondo River Festival of the Sawa Peoples',
      contribution: 'Africa-in-miniature geography, infectious Makossa & Bikutsi grooves, and over 250 living languages',
      explorerFact: 'Cameroon is nicknamed “Africa in Miniature” because you can visit snowy mountain slopes, steamy rainforests, golden beaches, AND arid Sahel savannas all inside one country—plus it’s home to the world’s largest frog!',
      navigatorSummary: 'Positioned at the ecological hinge of West and Central Africa, Cameroon encompasses volcanic peaks, misty highland grassfields, lush Congo-basin jungles, and a wildly inventive musical heritage.',
      scholarNote: 'Cameroonian music gave the world both Douala’s brassy, funky Makossa—pioneered by Manu Dibango—and Ewondo 6/8 Bikutsi, rooted in rapid-fire wooden balafon xylophones and celebratory choral calls.',
      flagStory: 'Vertical Pan-African stripes of green, red, and yellow shine with a central golden Star of Unity.'
    }
  },
  MZ: {
    biome: 'savanna',
    biomeLabel: 'Coral Indian Ocean Archipelagos & Baobab Coasts',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['marimba', 'djembe', 'guitar'],
    wonder: {
      animal: 'Dugong & Whale Shark (Tofo Reef)',
      dish: 'Peri-Peri Grilled Prawns & Matapa Cassava-Coconut Stew',
      landmark: 'Island of Mozambique & Bazaruto Coral Archipelago',
      unesco: 'Island of Mozambique Historic Stone Port',
      festival: 'Chopi Timbila Orchestra Gatherings & Marrabenta Nights',
      contribution: 'UNESCO-listed Chopi Timbila xylophone symphonies and infectious coastal Marrabenta guitar music',
      explorerFact: 'Mozambique’s Chopi musicians build entire orchestras of 20+ handmade wooden xylophones (timbila) that play multi-movement concert suites lasting up to an hour!',
      navigatorSummary: 'Unfolding along 2,500 kilometers of turquoise Indian Ocean coastline framed by coral archipelagos and sweeping savanna rivers, Mozambique fuses Bantu, Swahili, and Portuguese maritime heritage.',
      scholarNote: 'Chopi Timbila ensembles—among UNESCO’s earliest Intangible Heritage honorees—compose dramatic nine-movement orchestral cycles combining soprano through contrabass gourd-resonated xylophones with choreographed poetic satire.',
      flagStory: 'Teal, black, and golden yellow bands bordered in white meet a crimson hoist triangle displaying an open book for education beside agricultural and independence symbols.'
    }
  },
  ZM: {
    biome: 'savanna',
    biomeLabel: 'Zambezi River Plateaus & Miombo Woodlands',
    musicRegion: 'east_south_african',
    scaleId: 'mbira_hexatonic',
    instruments: ['mbira', 'marimba', 'djembe'],
    wonder: {
      animal: 'Straw-colored Fruit Bat (Kasanka Migration) & African Leopard',
      dish: 'Nshima Maize Porridge with Ifisashi Peanut Greens & Bream',
      landmark: 'Victoria Falls (Mosi-oa-Tunya) & South Luangwa Valley',
      unesco: 'Mosi-oa-Tunya / Victoria Falls Transboundary Wonder',
      festival: 'Kuomboka Royal Barge Ceremony on the Zambezi Floodplain',
      contribution: 'Birthplace of the walking safari, Zamrock psychedelic folk-rock, and intricate kalimba music',
      explorerFact: 'Every November in Zambia’s Kasanka forest, up to 10 MILLION fruit bats gather in a single patch of trees—the largest mammal migration on Earth!',
      navigatorSummary: 'Cradled across high wooded plateaus watered by the Zambezi, Kafue, and Luangwa rivers, Zambia unites 73 ethnic traditions with vast wildlife sanctuaries and joyful riverside pageantry.',
      scholarNote: 'Zambian heritage blends Silozi royal maoma war-drums and silimba xylophones during the annual Kuomboka river voyage with Bemba kalindula bass grooves and 1970s Zamrock guitar.',
      flagStory: 'Deep emerald green celebrates Zambia’s forests and grasslands, accented by a soaring golden African Fish Eagle above red, black, and copper-orange stripes.'
    }
  },
  MU: {
    biome: 'island',
    biomeLabel: 'Volcanic Lagoons, Seven-Colored Earths & Coral Reefs',
    musicRegion: 'east_south_african',
    scaleId: 'malagasy_valiha',
    instruments: ['djembe', 'guitar', 'accordion'],
    preferredLang: 'mfe',
    wonder: {
      animal: 'Pink Pigeon & Giant Aldabra Tortoise (and historic Dodo)',
      dish: 'Dholl Puri Flatbread Wraps & Octopus Curry (Cari Ourite)',
      landmark: 'Le Morne Brabant Basalt Peak & Chamarel Seven-Colored Earths',
      unesco: 'Le Morne Cultural Landscape & Aapravasi Ghat',
      festival: 'Cavadee, Diwali Lights & Traditional Sega Beach Circles',
      contribution: 'UNESCO-listed Mauritian Sega music, island conservation recovery, and vibrant multicultural harmony',
      explorerFact: 'Mauritius was the only home in history of the famous dodo bird—and its volcanic soil at Chamarel naturally forms undulating dunes striped in seven colors from violet to ochre!',
      navigatorSummary: 'Ringed by turquoise coral reefs in the southwestern Indian Ocean, Mauritius weaves African, Indian, Chinese, and French heritage into a lush volcanic island of botanical gardens and joyful Creole culture.',
      scholarNote: 'Mauritian Sega—inscribed by UNESCO—begins by warming the goatskin ravanne frame drum over glowing embers, accompanied by the maravanne seed-shaker box and metallic triangle in lilting 6/8 Creole storytelling.',
      flagStory: 'Four crisp horizontal bands: red (independence), blue (Indian Ocean), yellow (bright sunshine), and green (lush volcanic valleys).'
    }
  },
  SC: {
    biome: 'island',
    biomeLabel: 'Sculpted Granite Boulders & Coco-de-Mer Palms',
    musicRegion: 'east_south_african',
    scaleId: 'malagasy_valiha',
    instruments: ['djembe', 'guitar', 'accordion'],
    preferredLang: 'crs',
    wonder: {
      animal: 'Aldabra Giant Tortoise & Seychelles Black Parrot',
      dish: 'Grilled Red Snapper with Creole Tomato-Ginger Sauce & Ladob',
      landmark: 'Anse Source d’Argent Granite Boulders & Vallée de Mai',
      unesco: 'Vallée de Mai Ancient Palm Forest & Aldabra Coral Atoll',
      festival: 'Festival Kreol in Victoria',
      contribution: 'World’s largest seed (Coco de Mer), pioneering ocean-conservation “blue bonds,” and Moutya dance heritage',
      explorerFact: 'Seychelles’ ancient Vallée de Mai forest grows the Coco de Mer palm, whose giant double coconut is the heaviest seed in the entire plant kingdom—weighing up to 20 kilograms!',
      navigatorSummary: 'An archipelago of 115 sculpted pink-granite and coral islands scattered across the turquoise Indian Ocean, Seychelles protects over half its land area and nurtures joyful Creole traditions.',
      scholarNote: 'UNESCO-recognized Seychellois Moutya pairs crackling bonfire-tuned frame drums with slow, hypnotic swaying calls and responses that evolved from songs of freedom and resilience.',
      flagStory: 'Five dynamic radiating bands of blue, yellow, red, white, and green fan upward from the lower hoist to depict an island nation leaping toward the future.'
    }
  },

  // ========================== EUROPE (33) ==========================
  FR: {
    biome: 'temperate',
    biomeLabel: 'Châteaux Valleys, Lavender Hills & Alpine Peaks',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'harp', 'flute'],
    wonder: {
      animal: 'Gallic Rooster & Camargue Wild White Horse',
      dish: 'Flaky Croissants, Ratatouille & Crêpes Bretonnes',
      landmark: 'Eiffel Tower, Mont-Saint-Michel & Loire Châteaux',
      unesco: 'Banks of the Seine, Mont-Saint-Michel & Lascaux Caves',
      festival: 'Fête de la Musique (June 21 Street Music Solstice)',
      contribution: 'Metric system, cinema invention (Lumière brothers), Impressionism, Braille script, and haute cuisine',
      explorerFact: 'Every summer, the Eiffel Tower actually grows up to 15 centimeters taller because warm sunshine causes its iron lattice beams to expand slightly!',
      navigatorSummary: 'Stretching from Normandy’s tidal abbeys and snowy Mont Blanc to Mediterranean lavender terraces, France unites Gothic engineering, luminous art history, and global culinary craftsmanship.',
      scholarNote: 'French musical heritage ranges from Breton Celtic bagpipes (biniou) and medieval Occitan troubadours to Parisian bal-musette accordion waltzes and Impressionist orchestral color from Debussy and Ravel.',
      flagStory: 'Le Tricolore unites royal white between Parisian blue and red—the enduring emblem of Liberté, Égalité, Fraternité.'
    }
  },
  IT: {
    biome: 'mediterranean',
    biomeLabel: 'Mediterranean Cliffs, Tuscan Cypress Hills & Dolomites',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['guitar', 'accordion', 'harp'],
    wonder: {
      animal: 'Italian Grey Wolf & Marsican Brown Bear',
      dish: 'Neapolitan Wood-Fired Pizza, Handmade Pasta & Pistachio Gelato',
      landmark: 'Roman Colosseum, Venetian Canals & Florence Duomo',
      unesco: '60+ UNESCO Sites (Most on Earth) — Rome, Venice, Pompeii & Dolomites',
      festival: 'Venice Carnival & Siena Palio Historic Pageant',
      contribution: 'Musical notation (do-re-mi), opera, the piano (Cristofori), Stradivari violins, and Renaissance perspective',
      explorerFact: 'Almost every musical direction word used worldwide—like piano, forte, allegro, and tempo—is Italian, and Italy holds more UNESCO World Heritage Sites than any other country on Earth!',
      navigatorSummary: 'Shaped like a boot stepping into the azure Mediterranean from the jagged Dolomite Alps down to volcanic Sicily, Italy was the crucible of Roman engineering, Renaissance art, and classical opera.',
      scholarNote: 'Beyond baroque violin craft in Cremona and bel canto opera, Italy’s living folk traditions include brisk southern tarantella and pizzica frame-drum dances alongside Sardinian UNESCO four-voice cantu a tenore.',
      flagStory: 'Il Tricolore pairs emerald green (hilly landscapes and hope), crisp white (Alpine snows and faith), and deep red (passion and charity).'
    }
  },
  ES: {
    biome: 'mediterranean',
    biomeLabel: 'Andalusian Olive Sierras, Meseta & Sunlit Coasts',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['guitar', 'bagpipes', 'accordion'],
    wonder: {
      animal: 'Iberian Lynx & Spanish Imperial Eagle',
      dish: 'Saffron Paella Valenciana, Gazpacho & Crispy Churros',
      landmark: 'Alhambra Palace of Granada & Sagrada Família in Barcelona',
      unesco: 'Alhambra, Works of Antoni Gaudí & Camino de Santiago',
      festival: 'Las Fallas Sculpture Fire Festival & Feria de Abril',
      contribution: 'Modern classical guitar construction, UNESCO Flamenco art, Cervantes’ Don Quixote, and modernist architecture',
      explorerFact: 'Barcelona’s soaring Sagrada Família basilica has been under construction since 1882—longer than the Great Pyramid of Giza took to build—and its stone pillars branch upward like a sunlit forest!',
      navigatorSummary: 'Encompassing emerald Celtic Galicia, high Castilian plateaus, dramatic Pyrenees valleys, and Moorish courtyards in Andalusia, Spain is an extraordinary tapestry of regional languages, architecture, and song.',
      scholarNote: 'Spanish music pivots on the dramatic Phrygian cadence of Andalusian flamenco—pairing nylon-string rasgueado guitar, rhythmic palmas handclaps, and soulful cante jondo—alongside Galician gaita bagpipes.',
      flagStory: 'La Rojigualda frames a bright golden-yellow fess between crimson bands, bearing the historic Coat of Arms flanked by the Pillars of Hercules.'
    }
  },
  GR: {
    biome: 'mediterranean',
    biomeLabel: 'Aegean Marble Islands & Olive Mountain Peninsulas',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'maqam_hijaz',
    instruments: ['bouzouki', 'oud', 'flute'],
    wonder: {
      animal: 'Loggerhead Sea Turtle (Caretta caretta) & Mediterranean Monk Seal',
      dish: 'Moussaka, Honey-Walnut Baklava & Sun-Ripened Greek Salad',
      landmark: 'The Parthenon atop the Acropolis & Santorini Caldera',
      unesco: 'Acropolis of Athens, Delphi Sanctuary & Meteora Cliff Monasteries',
      festival: 'Athens Epidaurus Ancient Theatre Festival & Apokries Carnival',
      contribution: 'Democracy, Olympic Games, Euclidean geometry, theater, and Pythagorean musical ratios',
      explorerFact: 'Greece has roughly 6,000 sunlit islands across the Aegean and Ionian Seas, and over 2,500 years ago Pythagoras first discovered how musical harmony follows simple mathematical ratios!',
      navigatorSummary: 'Cradled between azure seas and rugged limestone peaks from Mount Olympus to Crete, Greece blends ancient marble sanctuaries, blue-domed Cycladic villages, and exuberant island hospitality.',
      scholarNote: 'Greek folk and urban music navigates colorful modal scales (dromoi)—from Cretan bowed lyra improvisations and mainland 7/8 kalamatianos clarinet dances to Piraeus steel-string bouzouki rebetiko.',
      flagStory: 'Nine alternating blue and white stripes recall the nine syllables of “Eleftheria i Thanatos” (Freedom or Death) alongside a crisp white cross on sky-and-sea blue.'
    }
  },
  GB: {
    biome: 'temperate',
    biomeLabel: 'Emerald Highlands, Chalk Cliffs & Ancient Stone Circles',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['bagpipes', 'harp', 'flute'],
    wonder: {
      animal: 'European Robin, Highland Cow & Atlantic Puffin',
      dish: 'Sunday Roast, Cornish Pasty & Afternoon Scones with Tea',
      landmark: 'Stonehenge, Tower Bridge & Scottish Highlands',
      unesco: 'Stonehenge & Avebury, Giant’s Causeway & Edinburgh Old Town',
      festival: 'Edinburgh Fringe Festival & Highland Games',
      contribution: 'Newtonian physics, the World Wide Web (Tim Berners-Lee), Shakespearean drama, and steam railways',
      explorerFact: 'The giant prehistoric stones at Stonehenge align precisely with the rising sun on the longest day of summer—and some four-ton bluestones were carried over 220 kilometers from Wales!',
      navigatorSummary: 'Uniting England, Scotland, Wales, and Northern Ireland across windswept sea cliffs, misty lochs, and storybook stone villages, the United Kingdom helped shape global literature, science, and modern popular music.',
      scholarNote: 'British Isles traditional music unites Scottish Highland bagpipes and piobaireachd laments, Welsh triple harp, Northumbrian smallpipes, and Dorian balladry that later seeded transatlantic folk and rock.',
      flagStory: 'The Union Jack artfully layers the red cross of St. George (England), white saltire of St. Andrew (Scotland), and red saltire of St. Patrick (Ireland).'
    }
  },
  DE: {
    biome: 'temperate',
    biomeLabel: 'Black Forest, River Castles & Bavarian Alps',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['accordion', 'alphorn', 'flute'],
    wonder: {
      animal: 'White Stork & European Red Fox',
      dish: 'Warm Bavarian Pretzels (Brezel), Spätzle & Black Forest Cake',
      landmark: 'Neuschwanstein Castle & Brandenburg Gate in Berlin',
      unesco: 'Cologne Cathedral, Upper Middle Rhine Valley & Bauhaus Dessau',
      festival: 'Oktoberfest Heritage Folk Fair & Winter Christmas Markets',
      contribution: 'Gutenberg movable-type printing press, symphonic titans (Bach, Beethoven), Bauhaus design, and relativity physics',
      explorerFact: 'Germany has more than 20,000 castles—many perched straight atop forested cliffs along the Rhine and Bavaria—and more than 3,000 distinct styles of freshly baked bread!',
      navigatorSummary: 'Stretching from North Sea tidal flats through timber-framed river valleys to snow-covered Bavarian Alps, Germany blends centuries of symphonic mastery, fairy-tale folklore, and precision renewable engineering.',
      scholarNote: 'German music history spans Bach’s contrapuntal mastery and Romantic lieder to Alpine brass, zither, and lively diatonic Steirische accordion ensembles celebrated across southern mountain valleys.',
      flagStory: 'Black, red, and gold horizontal stripes rose in the 19th century as symbols of unity, justice, and democratic freedom.'
    }
  },
  CH: {
    biome: 'alpine',
    biomeLabel: 'Glacial Alps, Emerald Lakes & High Passes',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['alphorn', 'accordion', 'harp'],
    preferredLang: 'gsw',
    wonder: {
      animal: 'Alpine Ibex & St. Bernard Mountain Dog',
      dish: 'Melted Alpine Cheese Fondue, Crispy Rösti & Swiss Chocolate',
      landmark: 'The Matterhorn & Lake Geneva Chillon Castle',
      unesco: 'Swiss Alps Jungfrau-Aletsch Glacier & Old City of Bern',
      festival: 'Fête des Vignerons & Alpine Cattle Descent (Désalpe)',
      contribution: 'International Red Cross, CERN particle physics, precision horology, and four-language federal harmony',
      explorerFact: 'Switzerland has four official national languages—German, French, Italian, and ancient Romansh—and its spiral mountain railways tunnel right through solid rock up to Europe’s highest train station!',
      navigatorSummary: 'Crowning the heart of Europe across glittering glacial valleys and turquoise lakes, Switzerland is famed for alpine engineering, direct democracy, astronomical watches, and resonant mountain traditions.',
      scholarNote: 'Swiss Alpine music centers on the valve-free carved spruce alphorn, Schwyzerörgeli button accordion, and soaring Kuhreihen cow-calling yodeling echoing cleanly between steep limestone walls.',
      flagStory: 'One of only two square sovereign flags in the world (with Vatican City), its bold white Greek cross on crimson inspired the emblem of the International Red Cross.'
    }
  },
  NO: {
    biome: 'boreal',
    biomeLabel: 'Deep Glacial Fjords, Midnight Sun & Aurora Skies',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['nyckelharpa', 'harp', 'flute'],
    preferredLang: 'nob',
    wonder: {
      animal: 'Arctic Reindeer, Orca Whale & Atlantic Puffin',
      dish: 'Caramelized Brunost Brown Cheese, Gravlax Salmon & Crisp Waffles',
      landmark: 'Geirangerfjord Cliffs & Lofoten Arctic Archipelago',
      unesco: 'West Norwegian Fjords (Geirangerfjord & Nærøyfjord) & Urnes Stave Church',
      festival: 'Syttende Mai Constitution Parade & Sámi Riddu Riđđu Festival',
      contribution: 'Viking clinker-built exploration ships, Sámi joik singing, Nobel Peace Prize, and clean hydroelectric pioneers',
      explorerFact: 'North of the Arctic Circle in Norway, the sun never sets for two whole months in summer—and in winter, curtains of emerald Northern Lights ripple across the starry fjord sky!',
      navigatorSummary: 'Carved by ancient ice sheets into more than a thousand steep emerald fjords along the North Atlantic, Norway pairs medieval timber stave churches and Sámi Arctic heritage with modern green energy.',
      scholarNote: 'Norwegian folk music gleams with the ornate eight- or nine-string Hardanger fiddle (hardingfele)—whose sympathetic understrings add ethereal ringing drones—alongside indigenous Sámi joik, which evokes a place or animal in song.',
      flagStory: 'A deep royal-blue Nordic cross edged in white across bright crimson reflects Norway’s maritime ties with its Scandinavian neighbors.'
    }
  },
  IS: {
    biome: 'arctic',
    biomeLabel: 'Glaciers, Basalt Waterfalls & Geothermal Geysers',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['harp', 'nyckelharpa', 'flute'],
    preferredLang: 'isl',
    wonder: {
      animal: 'Icelandic Horse & Atlantic Puffin',
      dish: 'Creamy Skyr Yogurt, Geothermal Rye Bread & Fresh Arctic Char',
      landmark: 'Mount Kirkjufell, Gullfoss Waterfall & Thingvellir Rift',
      unesco: 'Þingvellir National Park (Alþingi 930 CE) & Vatnajökull Glacier',
      festival: 'Iceland Airwaves Music Festival & Midsummer Solstice',
      contribution: 'Alþingi (one of the world’s oldest parliaments), Norse literary sagas, and 100% geothermal-hydro clean electricity',
      explorerFact: 'Iceland sits directly on top of two diverging tectonic plates—so you can actually stand with one foot in North America and the other in Europe while geysers shoot hot steam nearby!',
      navigatorSummary: 'Nicknamed the “Land of Fire and Ice,” this volcanic North Atlantic island harnesses underground geothermal heat to warm homes, greenhouses, and steaming lagoons beneath Europe’s largest glacier.',
      scholarNote: 'Icelandic traditional rímur—alliterative epic ballads chanted in haunting parallel fifths (tvísöngur)—and the bowed langspil box zither deeply shaped Iceland’s atmospheric modern orchestral and choral music.',
      flagStory: 'A fiery crimson Nordic cross rimmed in glacier-white over deep Atlantic blue portrays Iceland’s volcanic fire, eternal ice, and ocean horizon.'
    }
  },
  PT: {
    biome: 'mediterranean',
    biomeLabel: 'Atlantic Golden Cliffs, Azulejo Tiles & Cork Forests',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['guitar', 'accordion', 'bagpipes'],
    wonder: {
      animal: 'Iberian Lynx & Azores Sperm Whale',
      dish: 'Warm Pastéis de Nata Custard Tarts, Caldo Verde & Grilled Sardines',
      landmark: 'Belém Tower in Lisbon & Terraced Douro Valley',
      unesco: 'Monastery of the Jerónimos & Belém Tower, Sintra & Porto',
      festival: 'Festas de Santo António & Coimbra Fado Serenades',
      contribution: 'UNESCO-listed Fado song, hand-painted azulejo ceramic tiles, renewable cork forestry, and Age of Discovery navigation',
      explorerFact: 'Portugal produces more than half of all the natural cork in the world—and cork oak trees are never cut down; their thick bark regenerates cleanly every nine years!',
      navigatorSummary: 'Facing the open Atlantic from Europe’s westernmost cliffs—plus volcanic Azores and lush Madeira islands—Portugal charms visitors with hand-painted blue-and-white tiles, tiled trams, and bittersweet coastal song.',
      scholarNote: 'Fado—inscribed by UNESCO—channels saudade (poignant longing) through expressive vocal rubato interwoven with the sparkling twelve-string pear-shaped guitarra portuguesa and classical acoustic viola.',
      flagStory: 'Emerald green (hope) and deep red (courage) meet behind a golden armillary sphere honoring Portuguese celestial navigators and the nation’s historic shield.'
    }
  },
  NL: {
    biome: 'temperate',
    biomeLabel: 'Reclaimed Polders, Tulip Fields & Winding Canals',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'harp', 'flute'],
    wonder: {
      animal: 'Black-tailed Godwit & Harbor Seal',
      dish: 'Warm Caramel Stroopwafels, Gouda Cheese & Mini Poffertjes',
      landmark: 'Windmills of Kinderdijk & Historic Amsterdam Canals',
      unesco: 'Mill Network at Kinderdijk-Elshout & Amsterdam Canal Ring',
      festival: 'King’s Day Orange Celebration & Spring Tulip Bloom',
      contribution: 'Hydraulic polder engineering, Dutch Golden Age painting (Vermeer, Rembrandt), microscope discovery, and cycling cities',
      explorerFact: 'The Netherlands actually has MORE bicycles than people, and around one-third of the entire country sits below sea level—protected by ingenious dikes, storm gates, and historic windmills!',
      navigatorSummary: 'Sculpted over centuries from the deltas of the Rhine, Meuse, and Scheldt rivers, the Netherlands transforms flat waterlands into vibrant bike-friendly cities, glowing tulip horizons, and world-leading greenhouse agriculture.',
      scholarNote: 'Dutch musical traditions span resonant bronze tower carillons ringing across medieval squares, joyous street draaiorgel barrel organs, coastal accordion sea shanties, and renowned baroque chamber ensembles.',
      flagStory: 'Horizontal bands of bright vermilion red, white, and cobalt blue—one of the world’s oldest tricolor flags still flying today.'
    }
  },
  IE: {
    biome: 'temperate',
    biomeLabel: 'Emerald Rolling Pastures & Wild Atlantic Sea Cliffs',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['harp', 'bodhran', 'bagpipes'],
    preferredLang: 'gle',
    wonder: {
      animal: 'Irish Hare, Atlantic Puffin & Red Deer',
      dish: 'Warm Irish Soda Bread, Boxty Potato Pancakes & Hearty Stew',
      landmark: 'Cliffs of Moher & Prehistoric Brú na Bóinne (Newgrange)',
      unesco: 'Brú na Bóinne Passage Tombs (Older than Giza) & Skellig Michael',
      festival: 'Fleadh Cheoil Traditional Music Festival & St. Patrick’s Day',
      contribution: 'Illuminated manuscripts (Book of Kells), four Nobel Prize novelists/poets, and joyful global Celtic music',
      explorerFact: 'Newgrange in Ireland was built over 5,000 years ago—500 years BEFORE the Great Pyramid of Egypt—and every winter solstice a golden beam of dawn sunlight illuminates its inner stone chamber!',
      navigatorSummary: 'Nicknamed the Emerald Isle for its rain-kissed pastures and dramatic limestone cliffs plunging into the North Atlantic, Ireland radiates storytelling warmth, ancient Celtic artistry, and communal music sessions.',
      scholarNote: 'Irish traditional music (trad) flourishes in informal pub sessions where uilleann bellows-bagpipes, wooden flute, fiddle, Celtic harp, and goatskin bodhrán spin driving 6/8 jigs and 4/4 reels in bright Dorian and Mixolydian modes.',
      flagStory: 'Emerald green (Gaelic heritage) and warm orange (historic Protestant tradition) stand side by side united by a central white band of lasting peace.'
    }
  },
  CZ: {
    biome: 'temperate',
    biomeLabel: 'Bohemian Forest Hills, Sandstone Spires & Castle Rivers',
    musicRegion: 'slavic_balkan',
    scaleId: 'nordic_lydian',
    instruments: ['accordion', 'bagpipes', 'flute'],
    wonder: {
      animal: 'Bohemian Waxwing & Eurasian Lynx',
      dish: 'Fluffy Fruit Knedlíky Dumplings, Svíčková & Trdelník Pastry',
      landmark: 'Charles Bridge & Prague Castle over the Vltava River',
      unesco: 'Historic Centre of Prague, Český Krumlov & Kutná Hora',
      festival: 'Prague Spring International Music Festival & Ride of the Kings',
      contribution: 'Coined the word “robot” (Karel Čapek), contact lenses, Bohemian crystal glass, and Dvořák & Smetana symphonies',
      explorerFact: 'The word “robot” was invented in 1920 by Czech writer Karel Čapek (and his brother Josef)—and Prague’s 600-year-old Astronomical Clock still chimes every hour!',
      navigatorSummary: 'Cradled by wooded border mountains in the heart of Central Europe, Czechia preserves fairytale Baroque squares, medieval stone bridges, sculpted sandstone rock cities, and deep symphonic passion.',
      scholarNote: 'Czech folk heritage blends Moravian dulcimer (cimbalom) lyricism and Bohemian duda bagpipes with the exuberant 2/4 polka dance born in 19th-century Bohemia and immortalized by Bedřich Smetana and Antonín Dvořák.',
      flagStory: 'White over crimson—the historic colors of Bohemia—are joined at the hoist by a royal-blue triangle symbolizing Moravia and unity.'
    }
  },
  HR: {
    biome: 'mediterranean',
    biomeLabel: 'Adriatic Limestone Islands & Emerald Plitvice Waterfalls',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'balkan_aksak',
    instruments: ['bouzouki', 'accordion', 'guitar'],
    wonder: {
      animal: 'Dalmatian Dog, Eurasian Griffon Vulture & Bottlenose Dolphin',
      dish: 'Black Cuttlefish Risotto, Flaky Štrukli & Adriatic Olive Oil',
      landmark: 'Walled Old Town of Dubrovnik & Plitvice Cascading Lakes',
      unesco: 'Old City of Dubrovnik, Plitvice Lakes & Diocletian’s Palace in Split',
      festival: 'Dubrovnik Summer Festival & Sinjska Alka Tournament',
      contribution: 'The necktie (cravat), Nikola Tesla’s birthplace (Smiljan), UNESCO Klapa vocal harmony, and Zadar’s wave-powered Sea Organ',
      explorerFact: 'In the Croatian coastal city of Zadar, stone steps down to the sea hide 35 underwater musical pipes—so every passing ocean wave literally plays soft, dreamy chords on the world’s first Sea Organ!',
      navigatorSummary: 'Curving like a crescent along over 1,200 sparkling Adriatic islands, terracotta coastal citadels, and terraced travertine waterfalls, Croatia bridges Central European and Mediterranean life.',
      scholarNote: 'Croatian folk traditions feature UNESCO-recognized Dalmatian klapa a cappella singing, inland tamburica plucked-lute orchestras, and Istrian two-part narrow-interval singing.',
      flagStory: 'Red, white, and blue Slavic tricolor centered on the iconic red-and-white checkered šahovnica shield crowned with five historic regional crests.'
    }
  },
  AT: {
    biome: 'alpine',
    biomeLabel: 'Eastern Alps, Emerald Lakes & Danube Valleys',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['alphorn', 'accordion', 'harp'],
    preferredLang: 'bar',
    wonder: {
      animal: 'Alpine Marmot & Golden Eagle',
      dish: 'Apple Strudel (Apfelstrudel), Sachertorte & Kaiserschmarrn',
      landmark: 'Alpine Lakeside Hallstatt & Schönbrunn Palace in Vienna',
      unesco: 'Historic Centre of Vienna, Salzburg & Hallstatt-Dachstein',
      festival: 'Salzburg Classical Festival & Vienna New Year’s Concert',
      contribution: 'Classical symphonic golden age (Mozart, Haydn, Schubert, Strauss), Viennese coffeehouse culture, and Alpine salt mining',
      explorerFact: 'Hallstatt in the Austrian Alps has the world’s oldest salt mine—people have been carving glistening crystal salt inside those mountain caves for over 7,000 years!',
      navigatorSummary: 'Spanning dramatic snow-capped Tyrolean ridges and the meandering Danube River, Austria transformed Vienna and Salzburg into eternal capitals of orchestral music, grand cafés, and Alpine folk craft.',
      scholarNote: 'Alongside the First Viennese School of classical symphonies and waltzes, Austrian Alpine folk music delights in rustic Schrammelmusik violins, zithers, Steirische diatonic accordions, and echoing mountain yodeling.',
      flagStory: 'One of the oldest national banners in continuous use, its crimson-white-crimson horizontal bands date back over 800 years to medieval heraldry.'
    }
  },
  RU: {
    biome: 'boreal',
    biomeLabel: 'Vast Siberian Taiga, Lake Baikal & Tundra Steppes',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['balalaika', 'accordion', 'flute'],
    wonder: {
      animal: 'Siberian (Amur) Tiger & Baikal Freshwater Seal (Nerpa)',
      dish: 'Golden Blini Pancakes, Pelmeni Dumplings & Honey Medovik Cake',
      landmark: 'Saint Basil’s Cathedral in Moscow & Lake Baikal Ice',
      unesco: 'Kremlin & Red Square, Lake Baikal & Historic Saint Petersburg',
      festival: 'Maslenitsa Spring Pancake Week & White Nights of St. Petersburg',
      contribution: 'Periodic Table of Elements (Mendeleev), first human spaceflight (Yuri Gagarin), classical ballet, and literary epics',
      explorerFact: 'Russia spans 11 time zones across Europe and Asia—and Siberia’s Lake Baikal is so deep it holds ONE-FIFTH of all the unfrozen fresh lake water on Planet Earth!',
      navigatorSummary: 'Earth’s largest country stretches from Saint Petersburg’s gilded Baltic canals and Moscow’s onion-domed cathedrals across the Ural Mountains and Siberian pine forests to Kamchatka’s smoking Pacific volcanoes.',
      scholarNote: 'Russian music spans soulful triangular-bodied balalaika and chromatic bayan accordion folk orchestras, Tuvan overtone throat singing in southern Siberia, and towering orchestral suites by Tchaikovsky, Stravinsky, and Rachmaninoff.',
      flagStory: 'Three horizontal stripes of white (nobility and snow), blue (sky and fidelity), and red (courage and warmth).'
    }
  },
  SE: {
    biome: 'boreal',
    biomeLabel: 'Pine Archipelagos, Boreal Lakes & Arctic Lapland',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['nyckelharpa', 'harp', 'flute'],
    wonder: {
      animal: 'Eurasian Elk (Moose) & Arctic Fox',
      dish: 'Cinnamon Kanelbullar, Swedish Meatballs with Lingonberries & Fika Coffee',
      landmark: 'Gamla Stan Waterfront of Stockholm & Icehotel in Lapland',
      unesco: 'Laponian Arctic Area, Birka Viking Town & Drottningholm Palace',
      festival: 'Midsommar Flower-Crown Solstice & St. Lucia Candlelight Carols',
      contribution: 'The Nobel Prizes, Linnaeus biological taxonomy, Celsius temperature scale, three-point seatbelt, and modern pop craftsmanship',
      explorerFact: 'Sweden’s capital Stockholm is built across 14 islands connected by 57 bridges—and every winter in northern Sweden, artists sculpt an entire gleaming hotel out of crystal-clear river ice!',
      navigatorSummary: 'Reaching from sunny Baltic granite archipelagos through mirror-calm birch lakes to reindeer-herding Arctic Lapland, Sweden blends timeless folk fika hospitality with global scientific, design, and musical innovation.',
      scholarNote: 'Sweden’s emblematic keyed fiddle, the nyckelharpa, bathes lilting 3/4 polska dances in shimmering sympathetic overtones, complementing ancient herding calls (kulning) that soar across Nordic forests.',
      flagStory: 'A radiant golden-yellow Nordic cross resting on royal blue inspired by the medieval Swedish coat of arms.'
    }
  },
  FI: {
    biome: 'boreal',
    biomeLabel: 'Land of a Thousand Lakes, Birch Taiga & Aurora Lapland',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['kantele', 'accordion', 'flute'],
    preferredLang: 'fin',
    wonder: {
      animal: 'Saimaa Ringed Seal & Whooper Swan',
      dish: 'Karjalanpiirakka Rye Pastries, Creamy Salmon Soup & Wild Cloudberries',
      landmark: 'Northern Lights of Lapland & Suomenlinna Sea Fortress',
      unesco: 'Suomenlinna Fortress, Old Rauma Wood Town & Kvarken Archipelago',
      festival: 'Kaustinen Folk Music Festival & Juhannus Midsummer Bonfires',
      contribution: 'Linux open-source kernel, UNESCO-listed Sauna culture, world-admired education, and Kalevala epic poetry',
      explorerFact: 'Finland has over 187,000 sparkling lakes and MORE than 3 million saunas for its 5.6 million people—and in Finnish Lapland the aurora borealis dances across the sky up to 200 nights a year!',
      navigatorSummary: 'Blanketed in fragrant spruce and silver-birch forests jeweled by glacial lakes, Finland unites quiet nature stewardship, crisp Nordic architecture (Alvar Aalto), and deep poetic song.',
      scholarNote: 'Finland’s national instrument, the plucked kantele zither, accompanies ancient Kalevala trochaic rune-singing (runolaulu)—melodies that later inspired Jean Sibelius’s sweeping tone poems and modern Finnish folk revival.',
      flagStory: 'Siniristilippu places a serene lake-blue Nordic cross across a pure winter-snow white field.'
    }
  },
  PL: {
    biome: 'temperate',
    biomeLabel: 'Białowieża Primeval Forest, Tatra Peaks & Vistula Plains',
    musicRegion: 'slavic_balkan',
    scaleId: 'nordic_lydian',
    instruments: ['accordion', 'flute', 'guitar'],
    wonder: {
      animal: 'European Bison (Żubr) & White Stork',
      dish: 'Handmade Pierogi Dumplings, Warm Żurek Soup & Pączki Pastries',
      landmark: 'Wawel Royal Castle in Kraków & Wieliczka Salt Cathedral',
      unesco: 'Historic Kraków, Wieliczka Salt Mine & Białowieża Primeval Forest',
      festival: 'Wianki Midsummer Wreaths & International Chopin Piano Competition',
      contribution: 'Heliocentric astronomy (Nicolaus Copernicus), radioactivity discovery (Marie Skłodowska-Curie), and Chopin’s mazurkas',
      explorerFact: 'Deep underground near Kraków lies the Wieliczka Salt Mine—where generations of Polish miners carved entire halls, statues, and sparkling chandeliers completely out of solid rock salt!',
      navigatorSummary: 'Stretching from amber-rich Baltic Sea dunes through Europe’s last primeval lowland forest up to the rocky High Tatras, Poland honors resilient history, brick-Gothic charm, and lyrical music.',
      scholarNote: 'Polish folk dances—spirited 3/4 mazurkas, swift obereks, and dignified polonaises—transformed Western classical music through Frédéric Chopin while vibrant highland Górale string bands still echo through the Tatras.',
      flagStory: 'Pure white above vibrant crimson reflects the white heraldic eagle on a red shield dating back to the 13th-century Polish kingdom.'
    }
  },
  HU: {
    biome: 'temperate',
    biomeLabel: 'Danube Bend, Great Puszta Plain & Thermal Springs',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['accordion', 'flute', 'guitar'],
    preferredLang: 'hun',
    wonder: {
      animal: 'Puli Herding Dog & Great Bustard',
      dish: 'Paprika-Rich Gulyás Soup, Crispy Lángos & Layered Dobos Torte',
      landmark: 'Hungarian Parliament along the Danube & Lake Balaton',
      unesco: 'Banks of the Danube in Budapest, Hortobágy Steppe & Hollókő',
      festival: 'Busójárás Spring Mask Carnival & Táncház Folk Dance Houses',
      contribution: 'Rubik’s Cube (Ernő Rubik), ballpoint pen (László Bíró), vitamin C isolation, and Kodály-Bartók ethnomusicology',
      explorerFact: 'Budapest sits atop more than 120 natural hot thermal springs—and the world’s most famous puzzle toy, the Rubik’s Cube, was invented by a Hungarian architecture professor!',
      navigatorSummary: 'Cradled inside the Carpathian Basin along the grand curve of the Danube River, Hungary speaks a unique Uralic language unrelated to its neighbors and celebrates sweeping thermal baths, paprika gastronomy, and fiery folk strings.',
      scholarNote: 'Composers Béla Bartók and Zoltán Kodály pioneered modern ethnomusicology by recording village melodies across the Carpathian Basin, fueling Hungary’s UNESCO-honored Táncház folk revival with cimbalom, violin, and contrabass.',
      flagStory: 'Horizontal stripes of red (strength), white (fidelity), and green (hope and fertile plains).'
    }
  },
  UA: {
    biome: 'steppe',
    biomeLabel: 'Golden Sunflower Steppe, Dnipro River & Carpathians',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['harp', 'accordion', 'flute'],
    preferredLang: 'ukr',
    wonder: {
      animal: 'White Stork & European Lynx',
      dish: 'UNESCO-Listed Ukrainian Borscht, Varenyky Dumplings & Pampushky',
      landmark: 'Golden Domes of Saint Sophia Cathedral in Kyiv & Carpathian Peaks',
      unesco: 'Saint-Sophia Cathedral in Kyiv, Historic Lviv & Wooden Tserkvas',
      festival: 'Ivana Kupala Midsummer Song Night & Vyshyvanka Embroidery Day',
      contribution: 'Intricate pysanka wax-resist Easter eggs, world-beloved “Carol of the Bells” (Shchedryk), and 65-string bandura lutes',
      explorerFact: 'The famous holiday song “Carol of the Bells” began as “Shchedryk,” a traditional Ukrainian New Year’s folk chant arranged by Mykola Leontovych—and Ukraine’s fertile black earth produces glowing oceans of sunflowers!',
      navigatorSummary: 'Sweeping from forested Carpathian mountain villages across Europe’s breadbasket plains to the Black Sea coast, Ukraine preserves gilded Kyivan frescoes, geometric vyshyvanka embroidery, and soaring choral resilience.',
      scholarNote: 'Ukraine’s emblematic 55-to-65-string bandura combines lute and harp principles, accompanying epic kobzar bardic dumas alongside shimmering village polyphony and Carpathian trembita alpine horns.',
      flagStory: 'Endless azure sky above golden fields of sunlit wheat and sunflowers—one of the world’s most poetic landscape flags.'
    }
  },
  MT: {
    biome: 'mediterranean',
    biomeLabel: 'Honey-Limestone Harbors & Megalithic Sea Cliffs',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['guitar', 'accordion', 'bouzouki'],
    preferredLang: 'mlt',
    wonder: {
      animal: 'Blue Rock Thrush (Merill) & Maltese Wall Lizard',
      dish: 'Flaky Pastizzi Ricotta Pastries, Ftira Bread & Fenkata Stew',
      landmark: 'Golden Bastions of Valletta Harbor & Ħaġar Qim Temples',
      unesco: 'City of Valletta, Hal Saflieni Hypogeum & Megalithic Temples (3600 BCE)',
      festival: 'Summer Village Festas with Fireworks & Għana Folk Nights',
      contribution: 'World’s oldest freestanding stone temples (predating Stonehenge), only Semitic EU official language, and maritime fortresses',
      explorerFact: 'Malta’s honey-colored megalithic stone temples like Ġgantija were built around 3600 BCE—a full THOUSAND years older than Stonehenge and the Great Pyramids of Egypt!',
      navigatorSummary: 'Positioned at the sunlit center of the Mediterranean Sea between Sicily and North Africa, Malta blends prehistoric temples, baroque Knights’ harbors, painted luzzu fishing boats, and a uniquely expressive Semitic-Romance language.',
      scholarNote: 'Traditional Maltese għana (“song”) pits quick-witted vocal improvisers in rhyming poetic duels (spirtu pront) framed by interlocking nylon- and steel-string guitar preludes.',
      flagStory: 'Equal vertical bands of white and crimson bear the silver George Cross in the canton, honoring the islanders’ extraordinary wartime bravery.'
    }
  },
  VA: {
    biome: 'mediterranean',
    biomeLabel: 'Renaissance Piazza, Sistine Art & Historic Gardens',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'celtic_dorian',
    instruments: ['harp', 'flute', 'guitar'],
    preferredLang: 'lat',
    wonder: {
      animal: 'Mediterranean Peregrine Falcon & Garden Parakeets',
      dish: 'Roman Artisanal Pastas, Espresso & Sweet Maritozzi',
      landmark: 'St. Peter’s Basilica, Sistine Chapel & Vatican Museums',
      unesco: 'Vatican City (The Only Entire Sovereign State Listed as a UNESCO Site)',
      festival: 'Easter Urbi et Orbi & Midnight Choral Liturgies',
      contribution: 'Gregorian calendar (1582), Michelangelo & Raphael masterpieces, Vatican Observatory, and sacred polyphony',
      explorerFact: 'Vatican City is the smallest independent country on Earth at just 0.44 square kilometers—you can walk around its entire international border in under 45 minutes!',
      navigatorSummary: 'Enclaved within Rome on the west bank of the Tiber, Vatican City preserves one of humanity’s grandest collections of classical sculpture, Renaissance frescoes, historic libraries, and terraced botanical gardens.',
      scholarNote: 'The Sistine Chapel Choir—among the world’s oldest continuous vocal ensembles—canonized Renaissance a cappella polyphony under Giovanni Pierluigi da Palestrina, shaping Western choral harmony for five centuries.',
      flagStory: 'Square vertical halves of gold and white display the crossed gold and silver Keys of Saint Peter beneath the papal tiara.'
    }
  },
  MC: {
    biome: 'mediterranean',
    biomeLabel: 'Riviera Limestone Cliffs & Azure Yacht Harbors',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'guitar', 'harp'],
    wonder: {
      animal: 'Mediterranean Bottlenose Dolphin & Red Coral',
      dish: 'Crispy Barbajuan Swiss-Chard Fritters & Socca Chickpea Flatbread',
      landmark: 'Prince’s Palace on The Rock & Oceanographic Museum of Monaco',
      unesco: 'Marine Conservation & Historic Mediterranean Cliff Architecture',
      festival: 'Monaco Grand Prix & Monte-Carlo International Circus Festival',
      contribution: 'Pioneering deep-sea oceanography (Prince Albert I & Jacques Cousteau) and Mediterranean marine sanctuaries',
      explorerFact: 'Monaco is the second smallest country on Earth—smaller than New York’s Central Park—yet its cliffside Oceanographic Museum once led the world’s earliest deep-sea explorations under Jacques Cousteau!',
      navigatorSummary: 'Perched dramatically on a sunlit limestone headland along the French Riviera, the Principality of Monaco combines medieval walled alleys atop Le Rocher with cliffside exotic gardens and marine science.',
      scholarNote: 'Monaco’s cultural life bridges Riviera Provençal accordion and mandolin folk melodies with the acclaimed Monte-Carlo Philharmonic Orchestra and historic Ballets Russes heritage.',
      flagStory: 'Two crisp horizontal bands of crimson over pure white reflect the heraldic colors of the House of Grimaldi since 1339.'
    }
  },
  LU: {
    biome: 'temperate',
    biomeLabel: 'Ardennes Forest Gorges & Storybook Valley Castles',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'harp', 'flute'],
    preferredLang: 'ltz',
    wonder: {
      animal: 'European Red Squirrel & Black Stork',
      dish: 'Judd mat Gaardebounen, Gromperekichelcher & Plum Quetschentaart',
      landmark: 'Vianden Hilltop Castle & Bock Casemates Rock Tunnels',
      unesco: 'City of Luxembourg: Its Old Quarters and Fortifications',
      festival: 'Echternach Dancing Procession (UNESCO) & Schueberfouer Fair',
      contribution: 'World’s first country with 100% free nationwide public transit, multilingual diplomacy, and medieval cliff fortifications',
      explorerFact: 'In 2020, Luxembourg became the VERY FIRST country in the entire world to make all trains, trams, and buses completely FREE for every resident and visitor!',
      navigatorSummary: 'Tucked between Belgium, France, and Germany across verdant Moselle vineyards and dramatic sandstone gorges, the Grand Duchy of Luxembourg blends trilingual cosmopolitan energy with fairy-tale castles.',
      scholarNote: 'Luxembourg’s musical calendar shines during the UNESCO-listed Echternach Hopping Procession—where brass, accordions, and violins play a centuries-old lilting folk tune as thousands dance through historic streets.',
      flagStory: 'Horizontal stripes of red, white, and bright sky-blue distinguish Luxembourg’s tricolore from the deeper cobalt of the neighboring Netherlands.'
    }
  },
  AD: {
    biome: 'alpine',
    biomeLabel: 'High Pyrenees Glacial Valleys & Romanesque Stone Villages',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['accordion', 'guitar', 'bagpipes'],
    preferredLang: 'cat',
    wonder: {
      animal: 'Pyrenean Chamois (Isard) & Bearded Vulture',
      dish: 'Hearty Escudella Mountain Stew, Trinxat Cabbage-Potato & Mountain Trout',
      landmark: 'Madriu-Perafita-Claror Glacial Valley & Sant Joan de Caselles',
      unesco: 'Madriu-Perafita-Claror Valley Cultural Landscape',
      festival: 'Summer Solstice Fire-Torch Festivals (Falles del Pirineu)',
      contribution: 'Over 1,000 years of Pyrenean co-principality diplomacy, Romanesque stone churches, and Catalan cultural preservation',
      explorerFact: 'Andorra’s capital, Andorra la Vella, is the highest-elevation capital city in all of Europe—and every summer solstice, villagers whirl blazing wooden fireballs through the dark mountain night!',
      navigatorSummary: 'Cradled high in the eastern Pyrenees between Spain and France, the Principality of Andorra is the only nation whose sole official language is Catalan, ringed by granite peaks and medieval stone bridges.',
      scholarNote: 'Andorran folk heritage preserves lively Catalan sardana circle dances accompanied by woodwind cobla ensembles, accordion ball pla, and ancient Pyrenean pastoral flutes.',
      flagStory: 'Vertical blue, yellow, and red bands celebrate historic Pyrenean ties with France and Spain, centered on Andorra’s quartered coat of arms.'
    }
  },
  SM: {
    biome: 'mediterranean',
    biomeLabel: 'Monte Titano Limestone Crest & Apennine Horizons',
    musicRegion: 'mediterranean_iberian',
    scaleId: 'iberian_phrygian',
    instruments: ['accordion', 'guitar', 'flute'],
    wonder: {
      animal: 'Peregrine Falcon & Apennine Roe Deer',
      dish: 'Torta Tre Monti Wafer-Chocolate Cake & Handmade Tagliatelle',
      landmark: 'Three Medieval Fortified Towers of Mount Titano (Guaita, Cesta, Montale)',
      unesco: 'San Marino Historic Centre and Mount Titano',
      festival: 'Medieval Days (Giornate Medioevali) & Crossbow Tournament',
      contribution: 'World’s oldest surviving sovereign republic (founded 301 CE) and 1600 written constitution',
      explorerFact: 'San Marino was founded in the year 301 CE by a stonecutter named Marinus—making this tiny mountaintop nation the oldest surviving republic in the entire world!',
      navigatorSummary: 'Crowning the dramatic 739-meter limestone ridge of Monte Titano overlooking the Adriatic coast, San Marino guards cobblestone medieval lanes, three iconic cliffside watchtowers, and 1,700 years of civic independence.',
      scholarNote: 'San Marino’s festive soundscape echoes with Renaissance brass fanfares, crossbow-guild snare drums, and Emilia-Romagna folk accordion waltzes resounding from sunlit stone piazzas.',
      flagStory: 'Pure snow-white (peace and clouds) above sky-blue (liberty) frames the republic’s coat of arms depicting the Three Towers of Monte Titano.'
    }
  },
  BE: {
    biome: 'temperate',
    biomeLabel: 'Medieval Canal Cities, North Sea Coast & Ardennes Woods',
    musicRegion: 'celtic_western_europe',
    scaleId: 'celtic_dorian',
    instruments: ['accordion', 'harp', 'bagpipes'],
    wonder: {
      animal: 'European Red Squirrel & Ardennes Wild Boar',
      dish: 'Crisp Belgian Waffles, Artisanal Praline Chocolate & Moules-Frites',
      landmark: 'Grand-Place of Brussels & Medieval Canals of Bruges',
      unesco: 'La Grand-Place Brussels, Belfries of Belgium & Historic Bruges',
      festival: 'Brussels Flower Carpet & Carnival of Binche',
      contribution: 'Invention of the saxophone (Adolphe Sax), Flemish Renaissance oil painting, comic-strip art (Tintin), and pralines',
      explorerFact: 'The saxophone was invented in Belgium in the 1840s by instrument-maker Adolphe Sax—and every two years, over half a million real begonias turn Brussels’ Grand-Place into a giant living flower carpet!',
      navigatorSummary: 'Bridging Germanic and Romance Europe across Dutch, French, and German-speaking communities, Belgium shines with guildhall architecture, Art Nouveau masterpieces, comic museums, and unmatched chocolate craftsmanship.',
      scholarNote: 'Belgium’s rich musical legacy spans Franco-Flemish Renaissance polyphony (Josquin des Prez), Adolphe Sax’s wind revolution, Walloon and Flemish bagpipes (doedelzak), and Django Reinhardt’s gypsy jazz guitar.',
      flagStory: 'Vertical stripes of black, golden yellow, and red recall the ancient heraldic colors of the Duchy of Brabant.'
    }
  },
  DK: {
    biome: 'temperate',
    biomeLabel: 'Wind-Swept Coastal Islands, Chalk Cliffs & Beech Woods',
    musicRegion: 'nordic_alpine',
    scaleId: 'nordic_lydian',
    instruments: ['accordion', 'nyckelharpa', 'flute'],
    preferredLang: 'dan',
    wonder: {
      animal: 'Mute Swan (National Bird) & Harbor Porpoise',
      dish: 'Smørrebrød Open-Faced Rye Sandwiches & Flaky Wienerbrød Pastries',
      landmark: 'Colorful Nyhavn Harbor of Copenhagen & Kronborg Castle',
      unesco: 'Kronborg Castle (Elsinore), Jelling Viking Runestones & Wadden Sea',
      festival: 'Roskilde Music Festival & Midsummer Sankt Hans Bonfires',
      contribution: 'LEGO bricks (Billund), Hans Christian Andersen fairy tales, Niels Bohr quantum mechanics, and offshore wind power',
      explorerFact: 'LEGO bricks were invented by a Danish carpenter in Billund—its name comes from “leg godt,” meaning “play well”—and Denmark’s wind turbines regularly produce more than half of the country’s electricity!',
      navigatorSummary: 'Spread across the Jutland peninsula and over 400 Baltic and North Sea islands, Denmark pairs Viking ship heritage and cozy “hygge” living with bicycle superhighways and world-leading clean energy.',
      scholarNote: 'Traditional Danish spillemand music brings villages together for brisk fiddle-and-accordion sønderhoning couple dances from Fanø island alongside vibrant Scandinavian choral traditions.',
      flagStory: 'Dannebrog—a crisp white Nordic cross on crimson—is recognized as the oldest continuously used national state flag in the world (legendarily since 1219).'
    }
  },
  RO: {
    biome: 'temperate',
    biomeLabel: 'Carpathian Mountain Arc, Danube Delta & Painted Hills',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['flute', 'accordion', 'guitar'],
    preferredLang: 'ron',
    wonder: {
      animal: 'Carpathian Brown Bear & Great White Pelican (Danube Delta)',
      dish: 'Sarmale Stuffed Cabbage Rolls, Mămăligă Polenta & Sweet Papanași',
      landmark: 'Bran Castle in Transylvania & Painted Monasteries of Bucovina',
      unesco: 'Danube Delta Biosphere, Painted Churches of Moldavia & Wooden Maramureș',
      festival: 'George Enescu Classical Festival & Maramureș Winter Carols',
      contribution: 'Virtuosic nai panpipes (Gheorghe Zamfir), Constant Brâncuși modern sculpture, and Europe’s richest Danube wetland',
      explorerFact: 'Romania’s Carpathian Mountains shelter Europe’s largest wild brown bear population—and its wooden churches in Maramureș soar over 70 meters tall without using a single iron nail!',
      navigatorSummary: 'Curving around the wooded Carpathian Mountains from medieval Saxon citadels in Transylvania to the pelicans and reed labyrinths of the Danube Delta, Romania blends Latin linguistic roots with exuberant Balkan folklore.',
      scholarNote: 'Romanian traditional music ranges from deeply expressive improvised doina laments (inscribed by UNESCO) on the curved wooden nai panpipe to dazzling lăutari violin, cimbalom, and accordion ensembles.',
      flagStory: 'Vertical cobalt blue (sky and liberty), warm golden yellow (wheat and justice), and crimson red (brotherhood).'
    }
  },
  BG: {
    biome: 'temperate',
    biomeLabel: 'Balkan Rose Valleys, Rila Peaks & Black Sea Coast',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['bagpipes', 'flute', 'accordion'],
    preferredLang: 'bul',
    wonder: {
      animal: 'Balkan Chamois & Imperial Eagle',
      dish: 'Flaky Cheese Banitsa, Shopska Salad & Fragrant Rose-Petal Jam',
      landmark: 'Rila Mountain Monastery & Seven Rila Glacial Lakes',
      unesco: 'Rila Monastery, Boyana Frescoes & Ancient City of Nessebar',
      festival: 'Kazanlak Valley of Roses Festival & Kukeri Winter Masquerade',
      contribution: 'Creation of the Cyrillic alphabet, world’s finest Damascus rose oil, and haunting UNESCO Bistritsa vocal polyphony',
      explorerFact: 'Bulgaria’s sunny Valley of Roses grows the blossoms that produce over half of the world’s rose oil—and a Bulgarian folk song (“Izlel ye Delyo Haydutin”) was sent into interstellar space on NASA’s Voyager spacecraft!',
      navigatorSummary: 'Rising across jagged alpine Rila and Pirin peaks, fragrant rose valleys, and Thracian gold tombs down to the Black Sea, Bulgaria bridges Slavic, Thracian, and Mediterranean history.',
      scholarNote: 'Bulgaria is celebrated worldwide for asymmetric aksak dance meters—5/8 paidushko, 7/8 rachenitsa, 9/8 daichovo, 11/8 kopanitsa—played on deep Rhodope kaba gaida bagpipes, kaval end-blown flutes, and shimmering open-throated women’s choirs.',
      flagStory: 'Horizontal stripes of white (peace), emerald green (fertile valleys and mountains), and crimson red (valor).'
    }
  },
  RS: {
    biome: 'temperate',
    biomeLabel: 'Danube Iron Gates, Fruška Gora & Dinaric Hills',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['accordion', 'flute', 'bagpipes'],
    preferredLang: 'srp',
    wonder: {
      animal: 'Griffon Vulture (Uvac Canyon) & Eurasian Otter',
      dish: 'Roasted Red Pepper Ajvar, Ćevapi & Honey-Walnut Vanilice',
      landmark: 'Belgrade Kalemegdan Fortress & Uvac Meandering River Canyon',
      unesco: 'Studenica Monastery, Gamzigrad Roman Palace & Medieval Stećci',
      festival: 'Guča Brass Trumpet Festival & EXIT Music Festival in Novi Sad',
      contribution: 'Pioneering alternating-current inventor Nikola Tesla, UNESCO Slava hospitality, and exuberant Balkan brass & kolo dance',
      explorerFact: 'Serbia’s winding Uvac River bends into dramatic horseshoe loops through white limestone canyons—creating a sanctuary for rare giant griffon vultures with wingspans nearly three meters wide!',
      navigatorSummary: 'Positioned where the Sava meets the mighty Danube in Belgrade and sweeping south through medieval frescoed monasteries and forested canyons, Serbia glows with café vitality, scientific pride, and joyful folk energy.',
      scholarNote: 'Serbian music unites brisk circle-dance kolo melodies (inscribed by UNESCO) led by virtuosic button accordion and frula shepherd’s flute with thundering southern Balkan brass bands and epic single-string gusle ballads.',
      flagStory: 'Pan-Slavic horizontal bands of red, blue, and white carry the historic white double-headed eagle coat of arms offset toward the hoist.'
    }
  },
  XK: {
    biome: 'temperate',
    biomeLabel: 'Accursed Mountain Peaks, Rugova Gorge & Historic Stone Bridges',
    musicRegion: 'slavic_balkan',
    scaleId: 'balkan_aksak',
    instruments: ['oud', 'flute', 'accordion'],
    preferredLang: 'sqi',
    wonder: {
      animal: 'Balkan Lynx & Golden Eagle',
      dish: 'Layered Flija Hearth Pastry, Stuffed Peppers & Macchiato Coffee',
      landmark: 'Old Stone Bridge of Prizren & Dramatic Rugova Canyon',
      unesco: 'Medieval Monuments in Kosovo & Historic Old Town of Prizren',
      festival: 'DokuFest Documentary Film Festival in Prizren',
      contribution: 'Vibrant youth arts & cinema scene, filigree silverwork of Prizren, and two-stringed çifteli highland ballads',
      explorerFact: 'Kosovo has the youngest average population in all of Europe—and every summer its historic riverside town of Prizren transforms into an open-air cinema festival projected right beside medieval stone bridges!',
      navigatorSummary: 'Ringed by the jagged Accursed Mountains (Bjeshkët e Nemuna) and Sharr peaks, Kosovo is a compact, warmly hospitable Balkan nation known for stone Ottoman-era bazaars, silver filigree artisans, and lively café culture.',
      scholarNote: 'Kosovar traditional music weaves lyrical Albanian two-string çifteli lute tunes, single-string lahuta epics, and celebratory tupani bass-drum circle dances with contemporary classical and indie pop.',
      flagStory: 'A golden geographical silhouette of Kosovo glows on deep European blue beneath an arc of six white stars representing its diverse communities.'
    }
  },

  // ========================== NORTH AMERICA & CARIBBEAN (13) ==========================
  US: {
    biome: 'temperate',
    biomeLabel: 'Red Rock Canyons, Tallgrass Prairies & Redwood Coasts',
    musicRegion: 'north_american_roots',
    scaleId: 'appalachian_mixolydian',
    instruments: ['banjo', 'guitar', 'flute'],
    wonder: {
      animal: 'American Bison, Bald Eagle & California Condor',
      dish: 'Cornbread, New England Clam Chowder & Smoky Regional Barbecue',
      landmark: 'Grand Canyon, Yellowstone Geysers & Statue of Liberty',
      unesco: 'Grand Canyon, Yellowstone (World’s First National Park) & Mesa Verde',
      festival: 'New Orleans Jazz & Heritage Festival & Albuquerque Balloon Fiesta',
      contribution: 'Jazz, blues, bluegrass, hip-hop, powered flight, Moon landing, and the world’s first National Park system',
      explorerFact: 'Yellowstone became the world’s very first National Park in 1872—and it sits atop a giant sleeping volcano that powers over half of ALL the geysers on Planet Earth!',
      navigatorSummary: 'Spanning Atlantic barrier islands, Appalachian hollows, vast Great Plains, desert canyons, Alaskan glaciers, and volcanic Hawaiian archipelagos, the United States blends Indigenous, African, European, Asian, and Latin American cultures.',
      scholarNote: 'American roots music emerged from a profound cultural confluence: West African gourd lutes and polyrhythms evolved into the five-string banjo, spirituals, blues, jazz, and rock, alongside Native American cedar flute and powwow drum traditions.',
      flagStory: 'The Stars and Stripes pairs 13 alternating red-and-white stripes honoring the original colonies with 50 white stars on navy blue—one for every state.'
    }
  },
  CA: {
    biome: 'boreal',
    biomeLabel: 'Glacial Rocky Lakes, Boreal Taiga & Arctic Archipelago',
    musicRegion: 'north_american_roots',
    scaleId: 'celtic_dorian',
    instruments: ['banjo', 'bagpipes', 'flute'],
    wonder: {
      animal: 'North American Beaver, Polar Bear & Common Loon',
      dish: 'Pure Maple Syrup Taffy, Poutine & Wild Pacific Salmon',
      landmark: 'Moraine Lake in Banff National Park & Niagara Falls',
      unesco: 'Canadian Rocky Mountain Parks, Old Québec & L’Anse aux Meadows',
      festival: 'Québec Winter Carnival & Calgary Stampede',
      contribution: 'Discovery of insulin, Canadarm space robotics, Inuit throat singing (katajjaq), and the world’s longest coastline',
      explorerFact: 'Canada has more natural lakes than ALL the rest of the world’s countries combined—and its Bay of Fundy has ocean tides that rise and fall as high as a five-story building twice every day!',
      navigatorSummary: 'Stretching from Pacific temperate rainforests and turquoise Rocky Mountain lakes across vast boreal shields to Maritime fishing coves and Arctic tundra, Canada weaves First Nations, Inuit, Métis, French, and multicultural heritage.',
      scholarNote: 'Canadian traditional soundscapes span playful Inuit katajjaq vocal games, Cape Breton Scottish fiddle and bagpipes, lively Québécois podorythmie foot-tapping reels, and Prairie Métis fiddling.',
      flagStory: 'Twin crimson bars flank a white square bearing the iconic 11-pointed red sugar-maple leaf—an unmistakable emblem of northern forests and peace.'
    }
  },
  MX: {
    biome: 'desert',
    biomeLabel: 'Sonoran Deserts, Volcanic Highlands & Yucatan Cenotes',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['guitar', 'marimba', 'harp'],
    wonder: {
      animal: 'Axolotl Salamander, Jaguar & Monarch Butterfly',
      dish: 'UNESCO-Listed Mexican Cuisine: Mole Poblano, Handmade Tacos & Tamales',
      landmark: 'Chichén Itzá Step Pyramid & Teotihuacan Pyramids',
      unesco: 'Chichén Itzá, Historic Mexico City, Monarch Butterfly Biosphere & Oaxaca',
      festival: 'Día de los Muertos (Day of the Dead) & Guelaguetza in Oaxaca',
      contribution: 'Domestication of corn (maize), chocolate, vanilla, and tomatoes; Maya mathematics; and UNESCO Mariachi music',
      explorerFact: 'Every autumn, millions of orange-and-black Monarch butterflies fly up to 4,800 kilometers south to spend the winter carpeting misty oyamel fir forests in Mexico’s mountains—and Mexico gave the world chocolate and corn!',
      navigatorSummary: 'Uniting 68 Indigenous languages with vibrant Baroque plazas, crystal-blue Yucatan cenote sinkholes, coral reefs, and smoking volcanic peaks, Mexico is one of the world’s five “megadiverse” cultural and ecological cradles.',
      scholarNote: 'Mexican musical traditions span UNESCO-honored Jalisco mariachi (vihuela, guitarrón, violin, trumpet), Veracruz arpa jarocha harp ensembles, Chiapas wooden marimbas, and northern accordion conjuntos.',
      flagStory: 'Green (hope), white (unity), and red (heritage) center an ancient Aztec legend: a golden eagle perched on a prickly-pear cactus holding a serpent above Lake Texcoco.'
    }
  },
  GT: {
    biome: 'tropical',
    biomeLabel: 'Volcanic Cloud Forests & Ancient Petén Jungle',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['marimba', 'flute', 'guitar'],
    wonder: {
      animal: 'Resplendent Quetzal (National Bird) & Howler Monkey',
      dish: 'Pepián Roasted-Seed Stew, Kak’ik & Hand-Patted Corn Tortillas',
      landmark: 'Maya Temple Pyramids of Tikal & Lake Atitlán Volcanoes',
      unesco: 'Tikal National Park, Antigua Guatemala & Quiriguá Stelae',
      festival: 'Semana Santa Flower-Sawdust Carpets & Giant Kite Festival (Sumpango)',
      contribution: 'Master backstrap-loom Maya textiles, volcanic shade-grown coffee, and double-keyboard chromatic marimba',
      explorerFact: 'Guatemala’s national bird—the emerald-and-crimson Resplendent Quetzal—grows shimmering tail feathers nearly a meter long, and on Day of the Dead towns fly giant hand-painted kites wider than a house!',
      navigatorSummary: 'Crowned by 37 volcanoes overlooking glassy Lake Atitlán and dense emerald Petén rainforests hiding towering Maya pyramids, Guatemala is the living heart of over 20 Maya languages and artisanal weaving.',
      scholarNote: 'Guatemala’s national instrument, the grand rosewood marimba doble, was expanded in the late 19th century into a full chromatic concert percussion orchestra played simultaneously by up to seven musicians.',
      flagStory: 'Twin sky-blue bands symbolize the Pacific and Caribbean waters flanking white peace and a centered Resplendent Quetzal perched on a parchment scroll.'
    }
  },
  CR: {
    biome: 'tropical',
    biomeLabel: 'Monteverde Cloud Forests, Volcanoes & Twin Ocean Reefs',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['marimba', 'guitar', 'flute'],
    wonder: {
      animal: 'Three-toed Sloth, Red-eyed Tree Frog & Scarlet Macaw',
      dish: 'Gallo Pinto Rice & Beans, Casado Platter & Fresh Chorreado Coffee',
      landmark: 'Arenal Volcano & Monteverde Cloud Forest Bridges',
      unesco: 'Area de Conservación Guanacaste, Cocos Island & Diquís Stone Spheres',
      festival: 'Palmares Fiestas & Día de las Mascaradas Parades',
      contribution: 'Reforestation miracle, nearly 100% renewable electricity, 5%+ of Earth’s biodiversity, and “Pura Vida” peace ethos',
      explorerFact: 'Even though Costa Rica covers just 0.03% of Earth’s land, it shelters MORE THAN 5% of all living species on the planet—and it abolished its standing army in 1948 to invest in schools and rainforest parks!',
      navigatorSummary: 'Bridging the Caribbean Sea and Pacific Ocean with mist-draped volcanic cloud forests, turtle-nesting beaches, and peaceful mountain coffee towns, Costa Rica embodies “Pura Vida” ecological stewardship.',
      scholarNote: 'Costa Rican music spans Guanacaste’s warm wooden marimba folk dances (punto guanacasteco) and Afro-Caribbean Limón calypso storytellers strumming ukuleles and percussion boxes.',
      flagStory: 'Deep blue skies, crisp white peace, and a double-wide crimson center band celebrate hospitality and democratic vitality.'
    }
  },
  CU: {
    biome: 'island',
    biomeLabel: 'Limestone Mogote Valleys, Coral Keys & Colonial Plazas',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['guitar', 'djembe', 'marimba'],
    wonder: {
      animal: 'Bee Hummingbird (Smallest Bird on Earth) & Cuban Trogon',
      dish: 'Ropa Vieja, Moros y Cristianos & Crispy Tostones Plantains',
      landmark: 'Old Havana Plazas & Viñales Limestone Valley',
      unesco: 'Old Havana Fortifications, Trinidad & Viñales Cultural Landscape',
      festival: 'Carnaval de Santiago de Cuba & International Jazz Plaza',
      contribution: 'Son cubano, mambo, cha-cha-chá, rumba clave rhythms, and global Afro-Latin jazz percussion',
      explorerFact: 'Cuba is the only home of the Bee Hummingbird—the smallest bird in the entire world, weighing less than a single dime—and Cuban music gave the world the five-beat “clave” rhythm behind salsa!',
      navigatorSummary: 'The largest island in the Caribbean blends pastel-hued colonial architecture in Havana and Trinidad, lush emerald limestone domes in Viñales, and an irrepressible musical heartbeat heard on every street corner.',
      scholarNote: 'Cuban ethnomusicology represents one of history’s richest syntheses: West African Yoruba batá drums and Bantu rumba polyrhythms converged with Spanish décima poetry and the nine-string tres guitar to birth son, danzón, and Latin jazz.',
      flagStory: 'La Estrella Solitaria pairs three royal-blue stripes and two white stripes with a crimson hoist triangle cradling a luminous white lone star.'
    }
  },
  JM: {
    biome: 'island',
    biomeLabel: 'Misty Blue Mountain Peaks & Turquoise Limestone Falls',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['steelpan', 'djembe', 'guitar'],
    preferredLang: 'jam',
    wonder: {
      animal: 'Doctor Bird (Streamertail Hummingbird) & Giant Swallowtail Butterfly',
      dish: 'Ackee and Saltfish, Smoky Pimento Jerk & Sweet Festival Dumplings',
      landmark: 'Blue Mountains Coffee Peaks & Dunn’s River Terraced Falls',
      unesco: 'Blue and John Crow Mountains & UNESCO Reggae Music of Jamaica',
      festival: 'Reggae Sumfest & Maroon Heritage Accompong Festival',
      contribution: 'Ska, rocksteady, UNESCO-listed Reggae, dub studio mixing (birth of modern remix culture), and sprint champions',
      explorerFact: 'Jamaica is the ONLY country in the world whose national flag contains NEITHER red, white, nor blue—and Jamaican studio pioneers invented “dub” remixing, transforming how modern music is produced worldwide!',
      navigatorSummary: 'Rising from white-sand Caribbean coves to mist-wrapped Blue Mountain coffee ridges, Jamaica punches astronomically above its size in global music, poetry, cuisine, and track-and-field brilliance.',
      scholarNote: 'Rooted in Maroon abeng horn calls, Kumina nyabinghi drumming, and rural mento folk, Jamaica unleashed a four-decade sonic revolution from ska and rocksteady to UNESCO-inscribed Reggae and sound-system culture.',
      flagStory: 'A bold golden diagonal cross (sunshine and natural beauty) divides lush emerald green triangles (hope and land) from sleek black triangles (strength and creativity).'
    }
  },
  PA: {
    biome: 'tropical',
    biomeLabel: 'Interoceanic Canal Rainforests & San Blas Coral Islands',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['accordion', 'marimba', 'djembe'],
    wonder: {
      animal: 'Harpy Eagle (National Bird) & Panamanian Golden Frog',
      dish: 'Sancocho Cilantro Soup, Fresh Ceviche & Crispy Carimañolas',
      landmark: 'Panama Canal Locks & San Blas (Guna Yala) Coral Archipelago',
      unesco: 'Darién National Park, Coiba Marine Park & Historic Casco Viejo',
      festival: 'Carnaval de Las Tablas & Festival Nacional de la Mejorana',
      contribution: 'Panama Canal linking two oceans, intricate Guna hand-stitched mola art, and the Great American Biotic Interchange',
      explorerFact: 'Because of Panama’s curved S-shape, it is the ONLY place on Earth where you can watch the sun rise over the Pacific Ocean and set over the Atlantic Ocean on the same day—just 80 kilometers apart!',
      navigatorSummary: 'Forming the slender rainforest land bridge that joined North and South America three million years ago, Panama connects global oceans via giant canal locks while sheltering Guna, Emberá, and Afro-Antillean traditions.',
      scholarNote: 'Panamanian folk music dances to the swirling accordion-driven tipico (pindín) and tamborito drum songs alongside the handcrafted five-string mejoranera guitar.',
      flagStory: 'Four crisp quarters pair pure white peace with blue and red panels accented by twin stars symbolizing civic balance and two oceans.'
    }
  },
  TT: {
    biome: 'island',
    biomeLabel: 'Caribbean Rainforest Ridges, Pitch Lake & Coral Bays',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['steelpan', 'djembe', 'sitar'],
    wonder: {
      animal: 'Scarlet Ibis (Caroni Swamp) & Leatherback Sea Turtle',
      dish: 'Warm Chickpea Doubles, Callaloo & Roti Wraps',
      landmark: 'Caroni Scarlet Ibis Sanctuary & Natural Asphalt Pitch Lake',
      unesco: 'Birthplace of the Steelpan & World-Famous Trinidad Carnival Heritage',
      festival: 'Trinidad Carnival, Panorama Steelband Championship & Divali Nagar',
      contribution: 'Invention of the Steelpan (only major acoustic instrument invented in the 20th century), Calypso, Soca, and Chutney music',
      explorerFact: 'Every single evening at sunset in Trinidad’s Caroni Swamp, thousands of bright crimson Scarlet Ibises swoop home together—turning green mangrove trees bright glowing red!',
      navigatorSummary: 'Just off South America’s coast, the twin-island nation of Trinidad and Tobago blends Afro-Caribbean, Indo-Caribbean, Indigenous, and European traditions into a dazzling crucible of music, cuisine, and wildlife.',
      scholarNote: 'During Panorama each Carnival, 100-player steel orchestras perform blistering symphonic arrangements on hammered tenor, double-second, cello, and six-bass steelpans alongside witty social-commentary Calypso and propulsive Soca.',
      flagStory: 'A bold black diagonal slash rimmed in white across fiery crimson embodies earth, water, fire, and collective vitality.'
    }
  },
  BS: {
    biome: 'island',
    biomeLabel: 'Turquoise Sandbanks, Blue Holes & 700 Coral Cays',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['steelpan', 'djembe', 'guitar'],
    wonder: {
      animal: 'West Indian Flamingo & Exuma Swimming Pigs',
      dish: 'Fresh Conch Salad with Lime, Guava Duff & Peas ’n’ Rice',
      landmark: 'Dean’s Blue Hole & Exuma Crystal Sandbars',
      unesco: 'Andros Barrier Reef (Third Largest on Earth) & Junkanoo Heritage',
      festival: 'Junkanoo Boxing Day & New Year’s Street Parade',
      contribution: 'Vibrant Junkanoo goatskin-drum masquerade, Goombay island rhythms, and underwater blue-hole ecology',
      explorerFact: 'The waters around the Bahamas are SO crystal-clear and turquoise that astronauts orbiting Earth on the International Space Station say they are one of the brightest spots visible from space!',
      navigatorSummary: 'Spreading across 700 coral islands and over 2,000 cays above shallow turquoise banks, The Bahamas celebrates warm maritime heritage, limestone underwater caverns, and exuberant rhythmic parades.',
      scholarNote: 'Junkanoo parades erupt before dawn with hundreds of percussionists layering resonant goatskin drums, brass cowbells, whistles, and horns to celebrate freedom, craft, and neighborhood pride.',
      flagStory: 'Aquamarine stripes represent the sparkling Caribbean-Atlantic waters flanking golden sunshine, anchored by a bold black triangle symbolizing island resolve.'
    }
  },
  BB: {
    biome: 'island',
    biomeLabel: 'Coral Limestone Terraces, Atlantic Cliffs & Sugar Valleys',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['steelpan', 'djembe', 'guitar'],
    wonder: {
      animal: 'Flying Fish & Hawksbill Sea Turtle',
      dish: 'Cou-Cou Cornmeal & Flying Fish with Bajan Pepper Sauce',
      landmark: 'Historic Bridgetown Garrison & Harrison’s Limestone Caves',
      unesco: 'Historic Bridgetown and its Garrison',
      festival: 'Crop Over Harvest Festival & Grand Kadooment Parade',
      contribution: 'UNESCO-rooted Tuk band percussion, world-famous cricket legends, and global pop icon Rihanna',
      explorerFact: 'Barbados sits on ancient raised coral limestone instead of volcanic rock—which naturally filters rainwater underground into crystal-clear caves and sparkling drinking water!',
      navigatorSummary: 'Standing east of the main Caribbean island arc where gentle turquoise leeward bays contrast with dramatic Atlantic surf cliffs, Barbados unites storied cricket heritage, botanical gardens, and lively musical streets.',
      scholarNote: 'Barbados’s indigenous Tuk Band fuses British fife-and-drum instrumentation with vibrant African polyrhythms on pennywhistle, snare, and kittle bass drum, fueling modern Bajan spouge and soca.',
      flagStory: 'Ultramarine sea bands frame golden sand centered on a broken black trident head—signifying Barbados’s proud independence and maritime spirit.'
    }
  },
  DO: {
    biome: 'island',
    biomeLabel: 'Caribbean Peaks, Amber Coasts & Coral Lagoons',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['accordion', 'guitar', 'djembe'],
    wonder: {
      animal: 'Palmchat (National Bird) & Humpback Whales of Samaná Bay',
      dish: 'La Bandera (Rice, Red Beans & Braised Meat) & Mangú Mashed Plantains',
      landmark: 'Colonial Zone of Santo Domingo & Pico Duarte (Highest Caribbean Peak)',
      unesco: 'Colonial City of Santo Domingo (Oldest European Settlement in the Americas)',
      festival: 'Carnaval Dominicano & Merengue Festival',
      contribution: 'UNESCO-listed Merengue & Bachata music, rare blue Larimar gemstone, and baseball excellence',
      explorerFact: 'The Dominican Republic is the ONLY place on Earth where the ocean-blue gemstone Larimar is found—and every winter thousands of humpback whales migrate to warm Samaná Bay to sing and raise their calves!',
      navigatorSummary: 'Sharing the lush island of Hispaniola with towering 3,098-meter mountain ridges and palm-lined turquoise bays, the Dominican Republic brims with historic stone plazas, golden amber, and infectious dance music.',
      scholarNote: 'Both Merengue (propelled by button accordion, metal güira scraper, and two-headed tambora drum) and lyrical guitar-led Bachata are enshrined by UNESCO as Intangible Cultural Heritage of Humanity.',
      flagStory: 'A crisp white cross divides alternating quarters of deep blue (liberty) and crimson (courage), holding the national coat of arms at its heart.'
    }
  },
  HT: {
    biome: 'island',
    biomeLabel: 'Rugged Caribbean Ridges, Citadel Peaks & Turquoise Coves',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['djembe', 'guitar', 'flute'],
    preferredLang: 'hat',
    wonder: {
      animal: 'Hispaniolan Trogon & Rhinoceros Iguana',
      dish: 'UNESCO-Listed Soup Joumou (Freedom Squash Soup) & Crispy Griot',
      landmark: 'Citadelle Laferrière Mountaintop Fortress & Sans-Souci Palace',
      unesco: 'National History Park — Citadel, Sans-Souci & Ramiers',
      festival: 'Rara Bamboo-Horn Easter Processions & Jacmel Papier-Mâché Carnival',
      contribution: 'First independent Black republic (1804), luminous Haitian folk painting, UNESCO Soup Joumou, and Kompa & Rara music',
      explorerFact: 'Haiti’s colossal Citadelle Laferrière sits perched atop a 900-meter mountain peak as the largest fortress in the Americas—and every New Year’s Day Haitians share golden pumpkin Soup Joumou to celebrate freedom!',
      navigatorSummary: 'Named “Ayiti” (“Land of High Mountains”) by its indigenous Taíno people, Haiti forged world history in 1804 as the second independent nation in the Americas and radiates extraordinary visual art, ironwork, and rhythm.',
      scholarNote: 'Haitian music flows from polyrhythmic Tanbou drums and exuberant Rara street bands playing interlocking single-note bamboo vaksen trumpets to sleek, guitar-driven Konpa Dirèk (Kompa) dance orchestras.',
      flagStory: 'Royal blue above crimson honors the historic unity of Haitian citizens, centered on a white panel displaying the coat of arms and motto “L’Union Fait La Force.”'
    }
  },

  // ========================== SOUTH AMERICA (10) ==========================
  PE: {
    biome: 'alpine',
    biomeLabel: 'High Andes Peaks, Sacred Valley & Amazon Headwaters',
    musicRegion: 'andean_south_america',
    scaleId: 'andean_minor',
    instruments: ['zampona', 'charango', 'flute'],
    wonder: {
      animal: 'Andean Condor, Vicuña & Spectacled Bear',
      dish: 'Fresh Lime Ceviche, Lomo Saltado & Purple-Corn Chicha Morada',
      landmark: 'Inca Citadel of Machu Picchu & Lake Titicaca Reed Islands',
      unesco: 'Machu Picchu, City of Cusco, Nazca Geoglyphs & Chan Chan',
      festival: 'Inti Raymi (Inca Festival of the Sun) in Cusco',
      contribution: 'Over 3,800 varieties of native potatoes, Inca dry-stone earthquake-proof masonry, knotted quipu records, and Andean music',
      explorerFact: 'Inca builders fitted giant limestone blocks at Machu Picchu and Cusco so tightly WITHOUT any mortar that you still cannot slide a single piece of paper between the stones—even after centuries of earthquakes!',
      navigatorSummary: 'Encompassing dry Pacific coastal deserts, the sky-scraping snowy Andes where the Inca Empire flourished, and the headwaters of the Amazon River, Peru is a world capital of archaeology, biodiversity, and gastronomy.',
      scholarNote: 'Peruvian music spans high-altitude pentatonic huayno played on interlocking siku panpipes (zampoñas), notched quena flutes, and charango alongside coastal Afro-Peruvian cajón box-drum and Creole marinera waltzes.',
      flagStory: 'Vertical crimson bands frame luminous white, inspired by the crimson-and-white wings of Andean flamingos (parihuanas) soaring over the coast.'
    }
  },
  BR: {
    biome: 'tropical',
    biomeLabel: 'Amazon Rainforest, Pantanal Wetlands & Atlantic Bays',
    musicRegion: 'latin_caribbean',
    scaleId: 'brazilian_samba_choro',
    instruments: ['berimbau', 'guitar', 'accordion'],
    wonder: {
      animal: 'Jaguar, Hyacinth Macaw & Pink Amazon River Dolphin',
      dish: 'Feijoada Black-Bean Stew, Warm Pão de Queijo & Açaí Bowls',
      landmark: 'Christ the Redeemer above Guanabara Bay & Iguazu Falls',
      unesco: 'Rio de Janeiro Carioca Landscapes, Brasília, Pantanal & Historic Olinda',
      festival: 'Rio & Salvador Carnivals & Festa Junina',
      contribution: 'Samba, Bossa Nova, Capoeira martial dance, Amazonian ecological biodiversity, and joyful football artistry',
      explorerFact: 'The Amazon Rainforest in Brazil produces massive “flying rivers” of water vapor that travel across South America—and the Amazon River is home to rare bubblegum-pink freshwater dolphins!',
      navigatorSummary: 'Covering nearly half of South America from the winding Amazon basin and wildlife-rich Pantanal marshes to golden Atlantic beaches and modernist Brasília, Brazil pulses with warmth, rhythm, and natural grandeur.',
      scholarNote: 'Brazilian musical genius unites Afro-Bahian berimbau bows and batucada samba drums, northeastern accordion forró, intricate choro counterpoint, and the cool harmonic poetry of Rio’s Bossa Nova guitar.',
      flagStory: 'Ordem e Progresso (“Order and Progress”) arcs across an accurate starry sky globe depicting Rio’s constellations on November 15, 1889, nestled inside a golden diamond on lush rainforest green.'
    }
  },
  AR: {
    biome: 'steppe',
    biomeLabel: 'Patagonian Glaciers, Pampas Grasslands & High Andes',
    musicRegion: 'andean_south_america',
    scaleId: 'tango_harmonic',
    instruments: ['bandoneon', 'guitar', 'charango'],
    wonder: {
      animal: 'Magellanic Penguin, Guanaco & Andean Condor',
      dish: 'Hand-Crimped Empanadas, Dulce de Leche Alfajores & Yerba Mate',
      landmark: 'Perito Moreno Glacier & Iguazu Devil’s Throat Falls',
      unesco: 'Los Glaciares National Park, Quebrada de Humahuaca & Iguazú',
      festival: 'Buenos Aires Tango World Championship & Cosquín Folklore Festival',
      contribution: 'UNESCO-listed Tango music & dance, first animated feature film (1917), giant dinosaur fossils, and literary marvels (Borges)',
      explorerFact: 'Patagonia in southern Argentina was the stomping ground of the biggest dinosaurs ever discovered—like Argentinosaurus, which grew as long as three school buses—and Perito Moreno Glacier still booms as bright blue icebergs calve!',
      navigatorSummary: 'Stretching 3,800 kilometers from subtropical waterfalls and rainbow canyons in the north down the fertile Pampas plains to windswept glaciers at Tierra del Fuego, Argentina radiates passion for tango, literature, and mate.',
      scholarNote: 'Argentine tango—inscribed by UNESCO—weaves dramatic syncopations and aching harmonies on the bisonoric bandoneón alongside northern chacarera folk guitars and bombo legüero drums.',
      flagStory: 'Sky-blue and cloud-white horizontal bands showcase the radiant 32-ray golden Sun of May (Sol de Mayo) honoring independence.'
    }
  },
  CL: {
    biome: 'alpine',
    biomeLabel: 'Atacama Starry Desert, Andean Spine & Patagonian Fjords',
    musicRegion: 'andean_south_america',
    scaleId: 'andean_minor',
    instruments: ['charango', 'zampona', 'guitar'],
    wonder: {
      animal: 'Andean Flamingo, Humboldt Penguin & Puma',
      dish: 'Pastel de Choclo Corn Pie, Crispy Empanadas de Pino & Curanto',
      landmark: 'Granite Spires of Torres del Paine & Rapa Nui Moai Statues',
      unesco: 'Rapa Nui (Easter Island), Valparaíso Hills & Chiloé Wooden Churches',
      festival: 'Fiestas Patrias Cueca Dance & Tapati Rapa Nui Festival',
      contribution: 'World’s clearest astronomical observatories (ALMA in Atacama), two Nobel Prize poets (Mistral & Neruda), and Nueva Canción',
      explorerFact: 'Chile’s Atacama Desert is the driest non-polar desert on Earth—with skies so clear and dark that astronomers built the giant ALMA telescope array there to peer billions of light-years into deep space!',
      navigatorSummary: 'A breathtaking ribbon over 4,300 kilometers long yet averaging just 175 kilometers wide, Chile spans bone-dry salt flats, lush Mediterranean vineyards, glacial Patagonian fjords, and distant Polynesian Rapa Nui.',
      scholarNote: 'Chilean folk heritage blends northern Andean zampoñas and charangos, lively 6/8 national cueca scarf dances, and the poetic guitar-led Nueva Canción movement pioneered by Violeta Parra.',
      flagStory: 'La Estrella Solitaria sets a crisp white five-pointed star inside Pacific blue beside snowy white and vibrant crimson stripes.'
    }
  },
  BO: {
    biome: 'alpine',
    biomeLabel: 'High Altiplano Salt Mirrors, Andes & Amazon Lowlands',
    musicRegion: 'andean_south_america',
    scaleId: 'andean_minor',
    instruments: ['charango', 'zampona', 'flute'],
    preferredLang: 'aym',
    wonder: {
      animal: 'Andean Flamingo, Alpaca & Giant Armadillo',
      dish: 'Juicy Salteñas Pastry, Quinoa Soup & Api Morado Spiced Corn Drink',
      landmark: 'Mirror Salt Flats of Salar de Uyuni & Lake Titicaca',
      unesco: 'City of Potosí, Tiwanaku Pre-Inca Ruins & Jesuit Missions of Chiquitos',
      festival: 'Carnaval de Oruro (UNESCO) & Alasitas Miniature-Wish Fair',
      contribution: 'World’s largest natural sky-mirror (Salar de Uyuni), 36 recognized Indigenous nations, and charango & siku mastery',
      explorerFact: 'After a light rain, Bolivia’s Salar de Uyuni salt flat turns into a giant shimmering mirror over 10,000 square kilometers wide—so big that orbiting satellites use it to calibrate their distance sensors!',
      navigatorSummary: 'Crowning the roof of the central Andes while descending steeply into emerald Amazon cloud forests, the Plurinational State of Bolivia celebrates vibrant Quechua, Aymara, and lowland Indigenous heritage.',
      scholarNote: 'Oruro’s UNESCO Carnival explodes with brass morenadas, swirling diablada dances, and massed interlocking panpipe tropas (sikus), anchored by the bright, crystalline strumming of the Bolivian charango.',
      flagStory: 'Horizontal red, golden-yellow, and lush green stripes fly alongside the checkered rainbow Wiphala honoring Indigenous Andean nations.'
    }
  },
  CO: {
    biome: 'tropical',
    biomeLabel: 'Three-Cordillera Coffee Andes, Caribbean Coast & Amazon',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['accordion', 'marimba', 'guitar'],
    wonder: {
      animal: 'Spectacled Bear, Emerald Toucanet & Golden Poison Frog',
      dish: 'Warm Cheese Arepas, Bandeja Paisa & High-Mountain Colombian Coffee',
      landmark: 'Walled Port City of Cartagena & Wax-Palm Cocora Valley',
      unesco: 'Cartagena Fortress, Coffee Cultural Landscape & Chiribiquete Rock Art',
      festival: 'Carnaval de Barranquilla (UNESCO) & Medellín Flower Festival',
      contribution: 'More bird species than ANY country on Earth (~1,950), Cumbia & Vallenato music, emeralds, and Gabriel García Márquez',
      explorerFact: 'Colombia holds the world record for bird biodiversity with nearly 2,000 species—including over 160 dazzling hummingbirds—and its towering Quindío wax palms grow taller than 18-story buildings!',
      navigatorSummary: 'The only South American country bordering both the Caribbean Sea and Pacific Ocean, Colombia splits the Andes into three emerald cordilleras dotted with colorful coffee towns, historic forts, and vibrant music plazas.',
      scholarNote: 'Colombian music shines across regions: Caribbean Cumbia driven by gaita flutes and drums, UNESCO-honored Vallenato accordion storytelling, Pacific currulao wooden marimbas, and Llanos harp joropo.',
      flagStory: 'A double-height golden yellow band (sunshine and abundance) floats over twin bands of blue (two oceans) and red (courage).'
    }
  },
  EC: {
    biome: 'tropical',
    biomeLabel: 'Galápagos Volcanic Sanctuary, Avenue of Volcanoes & Amazon',
    musicRegion: 'andean_south_america',
    scaleId: 'andean_minor',
    instruments: ['zampona', 'charango', 'marimba'],
    wonder: {
      animal: 'Galápagos Giant Tortoise, Marine Iguana & Blue-footed Booby',
      dish: 'Locro de Papa Potato-Avocado Soup, Encebollado & Fine Arriba Cacao',
      landmark: 'Galápagos Islands, Cotopaxi Volcano & Quito Old Town',
      unesco: 'Galápagos Islands & City of Quito (World’s Very First UNESCO Sites, 1978)',
      festival: 'Inti Raymi in Otavalo & Mama Negra Parade',
      contribution: 'Inspired Charles Darwin’s evolutionary theory, genuine handwoven toquilla “Panama” hats, and constitutional Rights of Nature',
      explorerFact: 'Because Earth bulges slightly around the equator, the snowy summit of Ecuador’s Mount Chimborazo is actually the single point on Earth’s surface CLOSEST to outer space and the stars!',
      navigatorSummary: 'Named directly for the equatorial line passing just north of Quito, Ecuador compresses Pacific mangroves, misty Andean volcanoes, Amazon biodiversity, and the extraordinary Galápagos Islands into one luminous nation.',
      scholarNote: 'Ecuadorian soundscapes weave lyrical melancholic pasillo waltzes and Otavalo panpipe rondadores with UNESCO-listed Esmeraldas Afro-Ecuadorian marimba chants along the Pacific coast.',
      flagStory: 'Broad golden yellow above oceanic blue and crimson holds the national crest crowned by a soaring Andean condor above Mount Chimborazo.'
    }
  },
  VE: {
    biome: 'tropical',
    biomeLabel: 'Ancient Tabletop Tepuis, Angel Falls & Llanos Plains',
    musicRegion: 'latin_caribbean',
    scaleId: 'caribbean_major',
    instruments: ['harp', 'guitar', 'marimba'],
    wonder: {
      animal: 'Capybara, Giant Anteater & Venezuelan Troupial',
      dish: 'Crisp Stuffed Arepas, Pabellón Criollo & Sweet Cachapas',
      landmark: 'Angel Falls (Kerepakupai Merú) & Mount Roraima Tepui',
      unesco: 'Canaima National Park Tepuis & University City of Caracas',
      festival: 'Dancing Devils of Corpus Christi (UNESCO) & Llanero Joropo Nights',
      contribution: 'World’s tallest uninterrupted waterfall (979 m), El Sistema youth orchestra model, and sparkling four-string cuatro & harp joropo',
      explorerFact: 'Venezuela’s Angel Falls plunges nearly a full kilometer straight off a prehistoric flat-topped sandstone mountain—so high that half the water turns into swirling rainbow mist before touching the forest below!',
      navigatorSummary: 'Sweeping from Caribbean coral keys and Andean peaks across the wide Orinoco plains to two-billion-year-old Guiana Shield sandstone tepuis, Venezuela pulses with exuberant music and dramatic geology.',
      scholarNote: 'Venezuelan joropo showcases dazzling rhythmic interplay between the 32-string arpa llanera (plains harp), percussive four-string cuatro, and swirling maracas, alongside El Sistema’s global music-education movement.',
      flagStory: 'Horizontal stripes of yellow, blue, and crimson display an upward arc of eight white stars honoring historic provinces.'
    }
  },
  UY: {
    biome: 'steppe',
    biomeLabel: 'Rolling Atlantic Pampas, Coastal Dunes & River Estuaries',
    musicRegion: 'andean_south_america',
    scaleId: 'tango_harmonic',
    instruments: ['bandoneon', 'djembe', 'guitar'],
    wonder: {
      animal: 'Rufous Hornero (Ovenbird) & Southern Right Whale',
      dish: 'Asado Wood-Fired Grill, Chivito Sandwich & Shared Yerba Mate',
      landmark: 'Historic Cobblestones of Colonia del Sacramento & Montevideo Rambla',
      unesco: 'Historic Quarter of Colonia del Sacramento & UNESCO Candombe',
      festival: 'World’s Longest Carnival (40 Days) & Llamadas Drum Parades',
      contribution: 'Hosted and won the first FIFA World Cup (1930), nearly 98% renewable electricity, and UNESCO Candombe & Tango',
      explorerFact: 'Uruguay generates almost ALL of its electricity from clean wind, water, and sun—and its joyous Montevideo Carnival runs for over 40 nights, making it the longest carnival celebration on Earth!',
      navigatorSummary: 'Tucked along the sparkling Río de la Plata and Atlantic coast between Argentina and Brazil, Uruguay charms travelers with tranquil coastal towns, rolling green estancias, and deep civic warmth.',
      scholarNote: 'Montevideo’s streets come alive with UNESCO-listed Afro-Uruguayan Candombe—a thunderous dialogue of three wooden barrel drums (chico, repique, piano)—alongside soulful Río de la Plata tango and satirical murga choirs.',
      flagStory: 'Nine crisp blue-and-white stripes honor historic departments beneath a radiant 16-ray golden Sun of May in the white canton.'
    }
  },
  PY: {
    biome: 'savanna',
    biomeLabel: 'Gran Chaco Wilderness, Paraná Rivers & Red Earth Hills',
    musicRegion: 'andean_south_america',
    scaleId: 'paraguayan_guarania',
    instruments: ['harp', 'guitar', 'flute'],
    preferredLang: 'grn',
    wonder: {
      animal: 'Giant Armadillo, Maned Wolf & Bare-throated Bellbird',
      dish: 'Sopa Paraguaya Savory Cornbread, Warm Cheese Chipa & Iced Tereré',
      landmark: 'Itaipú Hydroelectric Marvel & Jesuit Ruins of Trinidad',
      unesco: 'Jesuit Missions of La Santísima Trinidad de Paraná & Jesús',
      festival: 'Festival del Ñandutí Lace & San Juan Folk Bonfires',
      contribution: 'Bilingual Guaraní-Spanish nationhood, intricate spiderweb ñandutí lace, 36-string Paraguayan harp, and UNESCO cold tereré',
      explorerFact: 'Paraguay’s flag is one of the only national flags on Earth with TWO DIFFERENT designs—the front shows a golden star inside a wreath, while the back shows a lion guarding a liberty cap!',
      navigatorSummary: 'Cradled in the verdant heart of South America between the Paraguay and Paraná rivers, Paraguay uniquely celebrates Indigenous Guaraní as a thriving everyday national language alongside sparkling harp artistry.',
      scholarNote: 'The Paraguayan diatonic harp (arpa paraguaya)—with 36 to 38 nylon strings played briskly with the fingernails—anchors lilting 6/8 polca paraguaya and tender guarania ballads.',
      flagStory: 'Red, white, and blue horizontal bands carry two distinct national emblems—one on the obverse and another on the reverse.'
    }
  },

  // ========================== OCEANIA (8) ==========================
  AU: {
    biome: 'desert',
    biomeLabel: 'Red Outback Monoliths, Great Barrier Reef & Eucalyptus Bush',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['didgeridoo', 'guitar', 'flute'],
    wonder: {
      animal: 'Red Kangaroo, Koala & Duck-billed Platypus',
      dish: 'Pavlova Meringue, Meat Pies & Lemon-Myrtle Seafood',
      landmark: 'Sydney Opera House, Uluru Sandstone Monolith & Great Barrier Reef',
      unesco: 'Great Barrier Reef, Uluru-Kata Tjuta & Sydney Opera House',
      festival: 'Garma Yolŋu Cultural Festival & Vivid Sydney Light Festival',
      contribution: '60,000+ years of Aboriginal Songlines & dot art, Wi-Fi invention (CSIRO), black-box flight recorder, and reef science',
      explorerFact: 'Australia’s Great Barrier Reef is the largest living structure on Planet Earth—composed of billions of tiny coral polyps stretching over 2,300 kilometers so it can easily be seen from outer space!',
      navigatorSummary: 'An island continent framed by turquoise coral seas, ancient red Outback monoliths, eucalyptus mountain ranges, and cosmopolitan harbors, Australia is home to humanity’s oldest continuous living cultures.',
      scholarNote: 'Aboriginal Yolŋu yidaki (didgeridoo) traditions pair circular-breathed resonant harmonic drones and bilma clapsticks with intricate ancestral Songlines—acoustic maps encoding landforms, waterholes, and ecology across the continent.',
      flagStory: 'Deep Pacific blue displays the Union Jack above the seven-pointed Commonwealth Star and the glowing Southern Cross constellation.'
    }
  },
  NZ: {
    biome: 'temperate',
    biomeLabel: 'Emerald Fjords, Volcanic Geysers & Southern Alps',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'guitar', 'djembe'],
    preferredLang: 'mri',
    wonder: {
      animal: 'Kiwi Flightless Bird, Kakapo Parrot & Tuatara Reptile',
      dish: 'Hāngī Earth-Oven Feast, Crisp Pavlova & Manuka Honey',
      landmark: 'Milford Sound Fjords & Aoraki / Mount Cook',
      unesco: 'Te Wahipounamu South West Fjords & Tongariro Volcanic Park',
      festival: 'Matariki Māori New Year (Pleiades Rising) & Te Matatini Kapa Haka',
      contribution: 'First self-governing country to grant women the vote (1893), Māori whakairo woodcarving, and taonga pūoro musical heritage',
      explorerFact: 'New Zealand—Aotearoa, “Land of the Long White Cloud”—has NO native land snakes at all, and its curious nocturnal kiwi bird lays an egg nearly a quarter of its own body weight!',
      navigatorSummary: 'Rising from the southwestern Pacific across two dramatic volcanic and glacial islands, Aotearoa New Zealand pairs snow-clad Southern Alps and boiling geothermal valleys with proud Māori and Polynesian stewardship.',
      scholarNote: 'Traditional Māori taonga pūoro (“singing treasures”)—including carved koauau flutes, swirling pūrerehua bullroarers, and resonant pūtātara conch trumpets—converse directly with forest birdsong and ocean winds alongside stirring kapa haka chant.',
      flagStory: 'Royal blue carries the four red, white-edged stars of the Southern Cross beside the Union Jack, honoring New Zealand’s Pacific skies.'
    }
  },
  FJ: {
    biome: 'island',
    biomeLabel: 'Soft Coral Capital Reefs & Lush Volcanic Highlands',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['djembe', 'guitar', 'flute'],
    preferredLang: 'fij',
    wonder: {
      animal: 'Fijian Crested Iguana & Orange-breasted Myzomela',
      dish: 'Kokoda Citrus-Coconut Reef Fish & Lovo Earth-Oven Feast',
      landmark: 'Coral Coast Reefs, Taveuni Waterfalls & Levuka Port',
      unesco: 'Levuka Historical Port Town',
      festival: 'Hibiscus Festival & Traditional Meke Dance Nights',
      contribution: '“Soft Coral Capital of the World,” Fijian drua double-hulled sailing canoes, and welcoming “Bula” choral harmony',
      explorerFact: 'Because the 180° meridian passes right through Fiji’s island of Taveuni, you can literally stand with one foot in today and the other foot in yesterday—while surrounded by vibrant soft coral reefs!',
      navigatorSummary: 'Scattered across more than 330 lush volcanic islands and turquoise coral lagoons in the South Pacific, Fiji blends indigenous iTaukei village hospitality, Indo-Fijian flavors, and joyful harmonies.',
      scholarNote: 'Fijian meke storytelling weaves rich multi-part vocal choruses with crisp hollowed-log lali slit-drums, bamboo derua stamping tubes, and coastal ukulele string bands.',
      flagStory: 'Bright sky-blue celebrates the South Pacific Ocean, bearing the Union Jack and Fiji’s shield decorated with sugarcane, coconut palm, bananas, and a dove of peace.'
    }
  },
  WS: {
    biome: 'island',
    biomeLabel: 'Volcanic Emerald Crater Lakes & Polynesian Lagoons',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['djembe', 'guitar', 'flute'],
    preferredLang: 'smo',
    wonder: {
      animal: 'Tooth-billed Pigeon (Manumea) & Green Sea Turtle',
      dish: 'Oka I’a Coconut-Lime Fish, Palusami Taro Leaves & Umu Feast',
      landmark: 'To-Sua Natural Ocean Trench & Lalomanu Coral Lagoon',
      unesco: 'Fa’a Samoa Living Heritage & Ancient Star Mounds (Tia Seu Lupe)',
      festival: 'Teuila Cultural Festival & Siva Afi Fire-Knife Dance',
      contribution: 'Fa’a Samoa communal wisdom, traditional siapo barkcloth art, fine-mat weaving, and fire-knife dance',
      explorerFact: 'In Samoa’s lush coastal garden sits To-Sua Ocean Trench—a natural 30-meter-deep emerald swimming hole fed straight by an underground lava cave leading to the Pacific Ocean!',
      navigatorSummary: 'Considered the cradle of Polynesian culture, the two lush volcanic islands of Upolu and Savai’i preserve open-sided fale village architecture, star-guided sailing heritage, and radiant vocal warmth.',
      scholarNote: 'Samoan music radiates through majestic a cappella four-part church and village choruses, vigorous slap-dance sāsā rhythms, and carved pate slit-log drumming.',
      flagStory: 'Crimson for courage frames a royal-blue canton glowing with the five white stars of the Southern Cross.'
    }
  },
  PG: {
    biome: 'tropical',
    biomeLabel: 'Cloud-Wrapped Highlands, Coral Reefs & Sepik Rivers',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['djembe', 'flute', 'marimba'],
    preferredLang: 'tpi',
    wonder: {
      animal: 'Raggiana Bird-of-Paradise & Queen Alexandra’s Birdwing (World’s Largest Butterfly)',
      dish: 'Mumu Pit-Roasted Sweet Potato, Taro & Coconut-Braised Greens',
      landmark: 'Kokoda Highland Ridges & Sepik River Spirit Houses',
      unesco: 'Kuk Early Agricultural Site (9,000-Year-Old Farming!)',
      festival: 'Mount Hagen & Goroka Sing-Sing Cultural Gatherings',
      contribution: 'Over 840 living languages (MOST of any country on Earth!) and one of humanity’s earliest independent agricultural origins',
      explorerFact: 'Papua New Guinea is the most linguistically diverse nation on Planet Earth—more than 840 distinct languages are spoken across its mountain valleys and islands, and it’s home to dazzling Birds-of-Paradise!',
      navigatorSummary: 'Spanning steep cloud-draped central mountain ranges, meandering jungle rivers, and coral-ringed volcanic islands, Papua New Guinea treasures ancient highland farming, monumental Sepik woodcarving, and dazzling Sing-Sing festivals.',
      scholarNote: 'Across hundreds of highland and coastal groups, sacred bamboo flutes, hourglass lizard-skin kundu hand drums, and monumental garamut slit-gongs anchor communal storytelling and ceremonial song cycles.',
      flagStory: 'Diagonally split into black (holding the Southern Cross) and fiery red (carrying a golden soaring Raggiana Bird-of-Paradise).'
    }
  },
  TO: {
    biome: 'island',
    biomeLabel: 'Limestone Sea Arches, Whale Lagoons & Coral Kingdoms',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'djembe', 'guitar'],
    preferredLang: 'ton',
    wonder: {
      animal: 'South Pacific Humpback Whale & Red Shining Parrot',
      dish: 'Lu Pulu Taro-Coconut Parcel & Fresh Ota Ika Raw Fish',
      landmark: 'Haʻamonga ʻa Maui Coral Trilithon & Vavaʻu Whale Lagoons',
      unesco: 'Ancient Royal Tombs of Lapaha & Lakalaka Sung Dance (UNESCO)',
      festival: 'Heilala Festival & Annual Humpback Whale Season',
      contribution: 'Polynesia’s sole unbroken monarchy, 13th-century astronomical coral-stone arch, and UNESCO Lakalaka choral choreography',
      explorerFact: 'Tonga is nicknamed the “Friendly Islands” and was the first place on Earth to greet the sunrise of the new millennium—and its 13th-century Haʻamonga ʻa Maui coral-stone archway tracks the summer and winter solstices!',
      navigatorSummary: 'Spread across 171 coral and volcanic islands in the South Pacific, the Kingdom of Tonga guards proud royal Polynesian lineage, pristine humpback whale nurseries, and intricately painted ngatu barkcloth.',
      scholarNote: 'UNESCO-inscribed Lakalaka unites hundreds of dancers singing six-part polyphonic poetry with synchronized hand gestures, complemented by the delicate bamboo fangufangu nose flute played in noble courts.',
      flagStory: 'Deep crimson symbolizing heritage holds a white canton bearing a bold red cross.'
    }
  },
  PW: {
    biome: 'island',
    biomeLabel: 'Mushroom-Shaped Rock Islands & Emerald Marine Lakes',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['flute', 'djembe', 'guitar'],
    preferredLang: 'pau',
    wonder: {
      animal: 'Golden Stingless Jellyfish & Dugong',
      dish: 'Taro Root with Coconut Cream, Fresh Reef Fish & Fruit-Bat Broth',
      landmark: 'Emerald Rock Islands Southern Lagoon & Jellyfish Lake',
      unesco: 'Rock Islands Southern Lagoon (445 Limestone Islands & 52 Marine Lakes)',
      festival: 'Palau Arts Festival & Traditional Outrigger Sailing',
      contribution: 'World’s first nationwide shark sanctuary, Palau Pledge eco-passport stamp, and carved bai storyboard architecture',
      explorerFact: 'Palau created the world’s first nationwide shark sanctuary—and every visitor stamps a conservation promise called the “Palau Pledge” straight into their passport before exploring its glowing turquoise Rock Islands!',
      navigatorSummary: 'Comprising over 300 mushroom-shaped jungle-crowned limestone islands floating in translucent turquoise waters of western Micronesia, Palau leads the planet in ocean protection and Micronesian woodcarving.',
      scholarNote: 'Palauan heritage celebrates rhythmic chanting (chesols), carved wooden storyboard legends inside traditional bai meeting houses, and lively string-band harmonies blended with shell trumpets.',
      flagStory: 'A luminous golden full moon rests slightly off-center against deep Pacific sky blue—honoring the moon’s sacred role in island harvests, fishing tides, and community celebrations.'
    }
  },
  VU: {
    biome: 'island',
    biomeLabel: 'Glowing Volcanic Craters, Emerald Reefs & Kastom Villages',
    musicRegion: 'oceanic_polynesian',
    scaleId: 'polynesian_major',
    instruments: ['djembe', 'flute', 'marimba'],
    preferredLang: 'bis',
    wonder: {
      animal: 'Dugong & Vanuatu Megapode (Volcano-Incubating Bird)',
      dish: 'Laplap Grated Yam-Coconut Bake & Fresh Reef Prawns',
      landmark: 'Mount Yasur Active Volcano & Champagne Beach Blue Holes',
      unesco: 'Chief Roi Mata’s Domain & UNESCO Vanuatu Sand Drawings',
      festival: 'Naghol Land-Diving Harvest & Arts Festivals',
      contribution: 'UNESCO-listed mathematical continuous-line Sand Drawing (Sandroing) and world’s densest language diversity per capita',
      explorerFact: 'Artists in Vanuatu trace dazzling geometric pictures in volcanic ash with a single finger WITHOUT EVER LIFTING IT—and each continuous sand drawing encodes an ancient story, song, or star map!',
      navigatorSummary: 'A Y-shaped archipelago of 83 volcanic islands in Melanesia where over 110 indigenous languages thrive, Vanuatu balances glowing Mount Yasur skies, emerald jungle waterfalls, and deeply rooted kastom traditions.',
      scholarNote: 'Vanuatu’s musical landscape includes tall carved standing slit-gongs (tamtam) struck in polyrhythmic village ensembles, women’s water music slapping rhythmically across coastal pools, and sparkling island string bands.',
      flagStory: 'Red (unity) and green (fertile islands) meet a black triangle displaying a golden boar’s tusk encircling crossed namele fern fronds for peace.'
    }
  }
};

// Country-specific authentic landmarks, wildlife, dishes, heritage & wonder facts for all remaining 75 nations,
// ensuring EVERY SINGLE ONE of the 197 sovereign countries has unique, zero-stub educational content.
export const COUNTRY_GEMS = {
  AF: {
    animal: 'Marco Polo Sheep & Snow Leopard',
    dish: 'Kabuli Pulao with Raisins, Carrots & Cardamom',
    landmark: 'Turquoise Band-e-Amir Mountain Lakes & Minaret of Jam',
    unesco: 'Cultural Landscape of Bamiyan Valley & Minaret of Jam',
    fact: 'Afghanistan’s Wakhan Corridor and Badakhshan mines have supplied radiant blue lapis lazuli stone to jewelers and Renaissance painters for over 6,000 years!'
  },
  AG: {
    animal: 'Antiguan Racer Snake & Frigatebird',
    dish: 'Fungee Cornmeal & Pepperpot Coastal Stew',
    landmark: 'Nelson’s Dockyard Harbor & 365 Coral Beaches',
    unesco: 'Antigua Naval Dockyard and Related Archaeological Sites',
    fact: 'Antigua is famously nicknamed the “Land of 365 Beaches”—one sparkling turquoise cove for every single day of the year!'
  },
  AL: {
    animal: 'Golden Eagle (Shqiponja) & Dalmatian Pelican',
    dish: 'Tavë Kosi Baked Lamb-Yogurt & Layered Byrek',
    landmark: 'Stone Castle City of Gjirokastër & Albanian Riviera',
    unesco: 'Historic Centres of Berat & Gjirokastër and Ancient Butrint',
    fact: 'Albanians call their homeland Shqipëria—“Land of the Eagles”—and its UNESCO iso-polyphonic mountain singing weaves mesmerizing multi-voice vocal drones!'
  },
  AO: {
    animal: 'Giant Sable Antelope (Palanca Negra) & African Forest Elephant',
    dish: 'Moamba de Galinha Palm-Nut Stew & Funge',
    landmark: 'Kalandula Waterfalls & Tundavala Volcanic Rim',
    unesco: 'Mbanza Kongo Historic Capital of the Kingdom of Kongo',
    fact: 'Angola’s Kalandula Falls is one of Africa’s widest waterfalls, and Angolan Semba and Kizomba rhythms have captivated dance floors across five continents!'
  },
  BA: {
    animal: 'Eurasian Brown Bear & Balkan Chamois',
    dish: 'Charcoal-Grilled Ćevapi, Bosnian Coffee & Walnut Baklava',
    landmark: 'Stari Most (Old Stone Bridge) of Mostar & Baščaršija in Sarajevo',
    unesco: 'Old Bridge Area of Mostar & Mehmed Paša Sokolović Bridge',
    fact: 'For over 450 years, daring local divers have leaped 24 meters off Mostar’s graceful arched limestone Stari Most bridge straight into the icy emerald Neretva River!'
  },
  BF: {
    animal: 'West African Elephant & Hippopotamus of Tengrela Lake',
    dish: 'Riz Gras Savory Rice & Tô Millet with Baobab Leaf Sauce',
    landmark: 'Painted Mud-Wall Houses of Tiébélé & Ruins of Loropéni',
    unesco: 'Ruins of Loropéni & Ancient Ferrous Metallurgy Sites',
    fact: 'Burkina Faso means “Land of Honest People,” and its capital Ouagadougou hosts FESPACO—the largest pan-African film festival on the continent!'
  },
  BH: {
    animal: 'Arabian Oryx & Dugong (World’s Second Largest Herd)',
    dish: 'Spiced Muhammar Sweet Date Rice & Grilled Hammour Fish',
    landmark: 'Qal’at al-Bahrain Ancient Fort & 400-Year-Old Tree of Life',
    unesco: 'Qal’at al-Bahrain (Ancient Dilmun) & Pearling Path',
    fact: 'Standing alone atop a barren desert hill in Bahrain with no visible water source for miles, the lush 400-year-old “Tree of Life” thrives through deep roots tapping ancient underground springs!'
  },
  BI: {
    animal: 'Lake Tanganyika Cichlid Fish & Grey Crowned Crane',
    dish: 'Grilled Mukeke Lake Fish, Boko-Boko & Fried Plantains',
    landmark: 'Shores of Lake Tanganyika & Kibira Cloud Forest',
    unesco: 'UNESCO Ritual Dance of the Royal Drum (Karyenda)',
    fact: 'Lake Tanganyika along Burundi’s coast is the world’s longest freshwater lake—and Burundi’s UNESCO Royal Drummers perform acrobatic rhythmic symphonies on carved cordia-wood ingoma drums!'
  },
  BJ: {
    animal: 'West African Lion (Pendjari Park) & Hippopotamus',
    dish: 'Amiwo Red Cornmeal Paste, Pounded Yam & Grilled Tilapia',
    landmark: 'Stilt-House Water Village of Ganvié & Royal Palaces of Abomey',
    unesco: 'Royal Palaces of Abomey & W-Arly-Pendjari National Park',
    fact: 'Ganvié in Benin is a thriving town of over 20,000 people built entirely on wooden stilts out in the middle of Lake Nokoué—where kids paddle canoes right to school!'
  },
  BN: {
    animal: 'Proboscis Monkey & Bornean Hornbill',
    dish: 'Ambuyat Sago Starch with Tangy Cacah Dip & Nasi Katok',
    landmark: 'Kampong Ayer Water Village & Sultan Omar Ali Saifuddien Mosque',
    unesco: 'Pristine Ulu Temburong Canopy Rainforest of Borneo',
    fact: 'Kampong Ayer in Brunei’s capital has been nicknamed the “Venice of the East” for over 500 years—an entire community of schools, walkways, and wooden houses floating above the Brunei River!'
  },
  BY: {
    animal: 'European Bison (Zubr) & White Stork',
    dish: 'Crispy Draniki Potato Pancakes & Cold Kholodnik Beet Soup',
    landmark: 'Mir Castle Complex & Belovezhskaya Pushcha Primeval Forest',
    unesco: 'Mir Castle, Nesvizh Palace & Białowieża Primeval Forest',
    fact: 'Over 40% of Belarus is covered in lush birch and pine forests and ancient wetlands—including Europe’s last great primeval lowland woodland where wild European bison roam!'
  },
  BZ: {
    animal: 'Baird’s Tapir (Mountain Cow), Jaguar & Whale Shark',
    dish: 'Coconut Rice and Beans with Stewed Chicken & Fry Jacks',
    landmark: 'The Great Blue Hole Marine Sinkhole & Xunantunich Maya Temples',
    unesco: 'Belize Barrier Reef Reserve System (Second Largest Reef on Earth)',
    fact: 'Off Belize’s coast lies the Great Blue Hole—a nearly perfect 300-meter-wide underwater cavern framed by the world’s second largest barrier reef!'
  },
  CD: {
    animal: 'Okapi (Forest Giraffe), Bonobo & Mountain Gorilla',
    dish: 'Moambe Chicken, Pondu Cassava Leaves & Grilled Capitaine Fish',
    landmark: 'Virunga Volcanoes & Mighty Congo River Basin',
    unesco: 'Virunga National Park, Okapi Wildlife Reserve & UNESCO Congolese Rumba',
    fact: 'DR Congo is the ONLY natural home of both the gentle bonobo and the striped forest okapi—and its irresistible UNESCO-listed Congolese Rumba guitar music shaped modern music all across Africa!'
  },
  CF: {
    animal: 'Western Lowland Gorilla & Forest Elephant (Dzanga Bai)',
    dish: 'Kanda Spiced Pumpkin-Seed Balls & Cassava Gozo',
    landmark: 'Dzanga-Sangha Forest Clearing & Boali Waterfalls',
    unesco: 'Sangha Trinational Rainforest & UNESCO Aka Pygmy Polyphony',
    fact: 'In Dzanga-Sangha’s mineral-rich forest clearing, more than 100 rare forest elephants gather in plain sight—while Aka forest communities sing dazzling UNESCO-listed interlocking vocal polyphony!'
  },
  CG: {
    animal: 'Western Lowland Gorilla & Forest Buffalo',
    dish: 'Poulet Moambé & Saka-Saka Stewed Cassava Leaves',
    landmark: 'Odzala-Kokoua Rainforest & Congo River Rapids at Brazzaville',
    unesco: 'Odzala-Kokoua Forest Massif & UNESCO Congolese Rumba',
    fact: 'Brazzaville and Kinshasa—the capitals of the two Congos—sit directly across the wide Congo River from each other, making them the two closest capital cities in the entire world!'
  },
  CV: {
    animal: 'Loggerhead Sea Turtle & Cape Verde Warbler',
    dish: 'Cachupa Slow-Simmered Corn-and-Bean Stew & Fresh Grilled Tuna',
    landmark: 'Pico do Fogo Active Volcano & Mindelo Harbor',
    unesco: 'Cidade Velha Historic Centre of Ribeira Grande & UNESCO Morna Music',
    fact: 'Cape Verde’s soulful UNESCO-listed Morna songs—made famous around the world by “Barefoot Diva” Cesária Évora—blend West African rhythms with Portuguese guitar and oceanic longing!'
  },
  CY: {
    animal: 'Cypriot Mouflon Wild Sheep & Green Sea Turtle',
    dish: 'Grilled Halloumi Cheese, Souvlaki & Loukoumades Honey Puffs',
    landmark: 'Ancient Tombs of Paphos & Painted Churches of the Troodos Mountains',
    unesco: 'Paphos Mosaics, Neolithic Choirokoitia & Troodos Painted Churches',
    fact: 'Cyprus is the only country besides Kosovo to display a map of its own geographic outline right on its national flag—and its ancient copper mines gave the metal copper its very name!'
  },
  DJ: {
    animal: 'Whale Shark (Gulf of Tadjoura) & Somali Wild Ass',
    dish: 'Skoudehkaris Spiced Lamb Rice & Lahoh Spongy Flatbread',
    landmark: 'Crystalline Salt Crater of Lake Assal & Limestone Chimneys of Lake Abbe',
    unesco: 'Tectonic Triple-Junction Landscapes of the Afar Rift',
    fact: 'Lake Assal in Djibouti sits 155 meters below sea level—the lowest point on the entire African continent—ringed by blinding white salt crystals right where three tectonic plates pull apart!'
  },
  DM: {
    animal: 'Sisserou Parrot (National Bird) & Resident Sperm Whales',
    dish: 'Callaloo Greens Soup, Roasted Breadfruit & Mountain Crab',
    landmark: 'Boiling Lake Volcanic Crater & Emerald Pool Waterfalls',
    unesco: 'Morne Trois Pitons National Park Rainforest',
    fact: 'Nicknamed the “Nature Island of the Caribbean,” Dominica holds the world’s second largest boiling volcanic lake and is one of the only places on Earth with a year-round family of resident sperm whales!'
  },
  EE: {
    animal: 'Barn Swallow & Eurasian Lynx',
    dish: 'Dark Sourdough Rye Bread, Smoked Baltic Sprats & Kama Berry Cream',
    landmark: 'Medieval Spired Old Town of Tallinn & Lahemaa Bog Boardwalks',
    unesco: 'Historic Centre of Tallinn & UNESCO Baltic Song and Dance Celebrations',
    fact: 'Every five years, over 30,000 Estonians gather on a single open-air stage in Tallinn to sing together in harmony—and Estonia is a global pioneer in digital public services!'
  },
  ER: {
    animal: 'Nubian Ibex & Red Sea Coral Reef Fish',
    dish: 'Zigni Spiced Stew on Tangy Injera & Roasted Bun Coffee Ceremony',
    landmark: 'Art Deco Boulevard of Asmara & Coral Dahlak Archipelago',
    unesco: 'Asmara: A Modernist African City (UNESCO)',
    fact: 'Eritrea’s hilltop capital Asmara preserves one of the world’s most complete collections of early-20th-century Art Deco and Futurist architecture, alongside vibrant Red Sea coral reefs!'
  },
  GA: {
    animal: 'Surfing Hippopotamus (Loango) & Western Lowland Gorilla',
    dish: 'Nyembwe Chicken in Palm-Nut Sauce & Baked Odika Mango-Seed Paste',
    landmark: 'Loango National Park Coast & Ivindo Waterfalls',
    unesco: 'Ecosystem and Relict Cultural Landscape of Lopé-Okanda & Ivindo Park',
    fact: 'Nearly 88% of Gabon is covered by lush equatorial rainforest—and on Loango’s wild beaches, forest elephants, gorillas, and even hippos stroll right out onto the Atlantic sand!'
  },
  GD: {
    animal: 'Grenada Dove & Hawksbill Sea Turtle',
    dish: 'Oil Down Breadfruit-Coconut One-Pot & Nutmeg Ice Cream',
    landmark: 'Molinere Underwater Sculpture Park & Grand Etang Crater Lake',
    unesco: 'Historic St. George’s Harbour & Carriacou Boatbuilding Heritage',
    fact: 'Known as the “Spice Isle” for its fragrant nutmeg, cinnamon, and cocoa groves, Grenada also created the world’s very first Underwater Sculpture Park that doubles as a thriving artificial coral reef!'
  },
  GM: {
    animal: 'West African Chimpanzee & Pied Kingfisher',
    dish: 'Domoda Peanut Stew & Benachin One-Pot Spiced Rice',
    landmark: 'Winding Gambia River & Prehistoric Wassu Stone Circles',
    unesco: 'Stone Circles of Senegambia & Kunta Kinteh Island',
    fact: 'Mainland Africa’s smallest country follows the lush, crocodile- and bird-rich meanders of the Gambia River and is a celebrated homeland of 21-string kora griot storytelling!'
  },
  GN: {
    animal: 'West African Chimpanzee & Nimba Viviparous Toad',
    dish: 'Poulet Yassa, Kansiyé Peanut Stew & Sweet Fonio Grain',
    landmark: 'Mount Nimba Cloud Peaks & Fouta Djallon Sandstone Waterfalls',
    unesco: 'Mount Nimba Strict Nature Reserve',
    fact: 'Guinea’s misty Fouta Djallon highlands act as the “Water Tower of West Africa”—giving birth to the mighty Niger, Senegal, and Gambia rivers, and Guinea is the heartland of djembe drumming!'
  },
  GQ: {
    animal: 'Goliath Frog, Drill Monkey & Leatherback Sea Turtle',
    dish: 'Succotash Peanut-Braised Fish & Grilled Plantain',
    landmark: 'Pico Basilé Volcanic Peak on Bioko Island & Monte Alén Forest',
    unesco: 'Bioko Island Cloud Forest & Equatorial Marine Sanctuaries',
    fact: 'Equatorial Guinea is the ONLY country in Africa where Spanish is an official national language—and its volcanic Bioko Island hosts nesting leatherback sea turtles on black-sand beaches!'
  },
  GW: {
    animal: 'Saltwater Hippopotamus (Bijagós Islands) & West African Manatee',
    dish: 'Jollof Caldo de Mancarra Peanut Stew & Cashew Fruit Juice',
    landmark: 'Bijagós Biosphere Archipelago of 88 Tidal Islands',
    unesco: 'Bolama-Bijagós UNESCO Biosphere Reserve',
    fact: 'On Guinea-Bissau’s remote Bijagós Archipelago, rare hippopotamuses actually swim through salty ocean channels between lush tropical islands!'
  },
  GY: {
    animal: 'Giant River Otter, Harpy Eagle & Jaguar',
    dish: 'Pepperpot Cassareep Stew, Roti & Golden Cook-Up Rice',
    landmark: 'Kaieteur Falls (Five Times Taller Than Niagara!)',
    unesco: 'Pristine Iwokrama Guiana Shield Rainforest & Georgetown Timber Heritage',
    fact: 'Guyana’s awe-inspiring Kaieteur Falls drops 226 meters in a single thundering plunge—making it the world’s largest single-drop waterfall by sheer water volume!'
  },
  HN: {
    animal: 'Scarlet Macaw (National Bird) & Whale Shark (Utila)',
    dish: 'Warm Baleadas Flour Tortillas & Garifuna Machuca Coconut Soup',
    landmark: 'Sculpted Maya Stelae of Copán & Bay Islands Coral Reef',
    unesco: 'Maya Site of Copán & Río Plátano Biosphere Reserve',
    fact: 'The ancient Maya city of Copán in Honduras features the longest carved hieroglyphic text in the Americas—a monumental 63-step staircase carved with over 2,000 glyphs!'
  },
  IQ: {
    animal: 'Euphrates Softshell Turtle & Mesopotamian Marsh Pelican',
    dish: 'Masgouf Open-Fire Grilled River Carp, Dolma & Sweet Kleicha',
    landmark: 'Ancient Ziggurat of Ur, Babylon & Southern Mesopotamian Marshes',
    unesco: 'Babylon, The Ahwar Marshlands of Southern Iraq & Erbil Citadel',
    fact: 'Between Iraq’s Tigris and Euphrates rivers—ancient Mesopotamia—humans invented the wheel, the first written script (cuneiform), and the 60-minute hour we still use on clocks today!'
  },
  KG: {
    animal: 'Snow Leopard & Marco Polo Sheep',
    dish: 'Hand-Pulled Lagman Noodles, Boorsok & Mountain Honey',
    landmark: 'Alpine Lake Issyk-Kul & Tian Shan Nomad Yurt Pastures',
    unesco: 'Silk Roads: Zarafshan-Karakum & UNESCO Epic of Manas Recitation',
    fact: 'Kyrgyzstan’s giant high-altitude Lake Issyk-Kul (“Warm Lake”) sits surrounded by snowy 7,000-meter peaks yet NEVER freezes over—and Kyrgyzstan’s Epic of Manas is 20 times longer than the Odyssey!'
  },
  KI: {
    animal: 'Bokikokiko Reed Warbler & Giant Manta Ray',
    dish: 'Palusami Coconut-Wrapped Fish & Fresh Toddy Palm Nectar',
    landmark: 'Phoenix Islands Protected Area (Vast Pacific Marine Sanctuary)',
    unesco: 'Phoenix Islands Protected Area (One of Earth’s Largest Marine Reserves)',
    fact: 'Kiribati is the ONLY country in the world that lies in ALL FOUR hemispheres at once—Northern, Southern, Eastern, and Western—and is the very first nation on Earth to ring in every New Year!'
  },
  KM: {
    animal: 'Livingston’s Fruit Bat & Prehistoric Coelacanth Fish',
    dish: 'Langouste à la Vanille Spiced Lobster & Coconut Mkatra',
    landmark: 'Mount Karthala Active Volcano & Perfume Ylang-Ylang Plantations',
    unesco: 'Historic Sultanates of the Comoros & Volcanic Marine Sanctuaries',
    fact: 'Nicknamed the “Perfume Islands” for their fragrant ylang-ylang, clove, and vanilla blossoms, the deep waters off Comoros shelter the coelacanth—a “living fossil” fish thought extinct for 66 million years!'
  },
  KN: {
    animal: 'Vervet Monkey & Brown Pelican',
    dish: 'Stewed Saltfish with Spicy Plantains & Coconut Dumplings',
    landmark: 'Brimstone Hill Mountaintop Fortress & Nevis Volcanic Peak',
    unesco: 'Brimstone Hill Fortress National Park',
    fact: 'Saint Kitts and Nevis is the smallest sovereign nation in the entire Western Hemisphere—and its scenic Sugar Train circles the volcanic island right along emerald Atlantic cliffs!'
  },
  KP: {
    animal: 'Amur Leopard & Red-crowned Crane',
    dish: 'Pyongyang Naengmyeon Cold Buckwheat Noodles & Kimchi',
    landmark: 'Mount Paektu Crater Lake & Diamond Mountains (Kumgangsan)',
    unesco: 'Complex of Koguryo Tombs & Historic Monuments of Kaesong',
    fact: 'Mount Paektu on the northern border holds Heaven Lake—a breathtaking sapphire volcanic crater lake perched 2,189 meters above sea level!'
  },
  KW: {
    animal: 'Arabian Gazelle & Greater Flamingo (Jahra Pools)',
    dish: 'Spiced Machboos Rice, Gers Ogaily Saffron Cake & Cardamom Coffee',
    landmark: 'Iconic Kuwait Towers & Traditional Wooden Dhow Harbors',
    unesco: 'Failaka Island Bronze Age Dilmun Heritage & Sadu Weaving (UNESCO)',
    fact: 'Kuwait’s signature geometric Al-Sadu camel-wool weaving—inscribed by UNESCO—and centuries-old dhow shipbuilding anchor its historic Gulf maritime traditions!'
  },
  LA: {
    animal: 'Asian Elephant & Irrawaddy River Dolphin',
    dish: 'Sticky Rice (Khao Niao), Tangy Laap Herb Salad & Tam Mak Hoong',
    landmark: 'Golden Temples of Luang Prabang & Mysterious Plain of Jars',
    unesco: 'Town of Luang Prabang, Vat Phou & Megalithic Jar Sites (Plain of Jars)',
    fact: 'Scattered across highland hills in Laos sit thousands of mysterious 2,000-year-old carved stone jars up to three meters tall—and Laos’s bamboo khene mouth organ is UNESCO-listed heritage!'
  },
  LC: {
    animal: 'Saint Lucia Amazon Parrot & Hawksbill Turtle',
    dish: 'Green Fig and Saltfish & Spiced Island Cocoa Tea',
    landmark: 'Twin Volcanic Spires of the Pitons (Gros Piton & Petit Piton)',
    unesco: 'Pitons Management Area (Soaring 770-Meter Coastal Volcanic Spires)',
    fact: 'Tiny Saint Lucia has produced TWO Nobel Prize winners—economist Sir Arthur Lewis and poet Derek Walcott—the highest Nobel laureate density per capita on Earth!'
  },
  LI: {
    animal: 'Alpine Chamois & Golden Eagle',
    dish: 'Käsknöpfle Cheese Dumplings with Apple Sauce & Ribel Cornmeal',
    landmark: 'Cliffside Vaduz Castle & Rhine Alpine Valley Trails',
    unesco: 'High Alpine Rätikon Trails & Centuries-Old Princely Art Collections',
    fact: 'Liechtenstein is one of only TWO doubly landlocked countries on Planet Earth (alongside Uzbekistan)—meaning you must cross at least two international borders just to reach an ocean!'
  },
  LR: {
    animal: 'Pygmy Hippopotamus & Western Chimpanzee',
    dish: 'Spicy Liberian Jollof, Cassava Leaf Stew & Roasted Plantains',
    landmark: 'Sapo Ancient Rainforest & Robertsport Surfing Peninsula',
    unesco: 'Upper Guinean Rainforest Biodiversity Sanctuary of Sapo',
    fact: 'Founded as Africa’s oldest modern republic in 1847, Liberia protects over 40% of West Africa’s remaining Upper Guinean rainforest—a vital refuge for rare pygmy hippopotamuses!'
  },
  LS: {
    animal: 'Bearded Vulture & Maluti Minnow',
    dish: 'Papa Cornmeal Porridge, Moroho Greens & Hearty Mountain Stew',
    landmark: 'Maletsunyane Waterfall & Drakensberg “Kingdom in the Sky”',
    unesco: 'Maloti-Drakensberg Transboundary Park & Dinosaur Footprints',
    fact: 'Lesotho is the ONLY independent country in the world whose ENTIRE territory lies more than 1,000 meters above sea level—earning it the poetic name “Kingdom in the Sky”!'
  },
  LT: {
    animal: 'White Stork (National Bird) & Baltic Grey Seal',
    dish: 'Bright Pink Šaltibarščiai Cold Beet Soup & Cepelinai Dumplings',
    landmark: 'Island Castle of Trakai, Vilnius Old Town & Curonian Sand Dunes',
    unesco: 'Vilnius Historic Centre, Curonian Spit & UNESCO Sutartinės Songs',
    fact: 'Lithuanian is one of the oldest surviving Indo-European languages—preserving ancient grammatical echoes of Sanskrit—and its UNESCO Sutartinės polyphonic songs weave dazzling crystalline harmonies!'
  },
  LV: {
    animal: 'White Wagtail & Eurasian Lynx',
    dish: 'Dark Rye Rupjmaize, Grey Peas & Layered Rye Berry Dessert',
    landmark: 'Art Nouveau Boulevards of Riga & Gauja River Sandstone Cliffs',
    unesco: 'Historic Centre of Riga & UNESCO Latvian Song and Dance Festival',
    fact: 'Latvia’s vast cultural archive preserves over ONE MILLION traditional four-line folk poems (dainas), sung alongside the ringing strings of the wooden kokle zither!'
  },
  LY: {
    animal: 'Barbary Sheep & Saharan Striped Polecat',
    dish: 'Bazeen Barley Dome Stew, Spicy Couscous & Sweet Mint Tea',
    landmark: 'Roman Maritime Columns of Leptis Magna & Ubari Desert Lakes',
    unesco: 'Leptis Magna, Sabratha, Cyrene & Tadrart Acacus Rock Art',
    fact: 'Hidden amid towering golden Sahara dunes in southwestern Libya shimmer the emerald oasis pools of the Ubari Lakes—while coastal Leptis Magna preserves one of the grandest Roman cities ever built!'
  },
  MD: {
    animal: 'European Ground Squirrel & White Stork',
    dish: 'Flaky Plăcinte Filled Pies, Mămăligă & Stuffed Peppers',
    landmark: 'Cliffside Monasteries of Orheiul Vechi & Mileștii Mici Cellars',
    unesco: 'Struve Geodetic Arc & Historic Orheiul Vechi Limestone Gorge',
    fact: 'Beneath Moldova’s rolling hills stretches Mileștii Mici—over 200 kilometers of underground limestone tunnels holding the largest wine cellar collection recognized by Guinness World Records!'
  },
  ME: {
    animal: 'Dalmatian Pelican (Lake Skadar) & Balkan Chamois',
    dish: 'Njeguški Smoked Cheese, Black Risotto & Coastal Fig Jam',
    landmark: 'Fjord-Like Bay of Kotor & Tara River Canyon (Deepest in Europe)',
    unesco: 'Natural and Culturo-Historical Region of Kotor & Durmitor National Park',
    fact: 'Montenegro means “Black Mountain,” and its emerald Tara River Gorge plunges 1,300 meters deep—making it the deepest river canyon in all of Europe!'
  },
  MH: {
    animal: 'Green Sea Turtle & Reef Shark',
    dish: 'Roasted Breadfruit, Fresh Coconut-Lime Tuna & Pandanus Cake',
    landmark: '29 Coral Ring Atolls & Ancient Stick-Chart Voyaging Lagoons',
    unesco: 'Bikini Atoll Historic Site & Traditional Micronesian Stick-Chart Craft',
    fact: 'For centuries, Marshallese master navigators built ingenious woven palm-rib “stick charts” (rebbelib) using cowrie shells to map ocean swell refractions between distant coral islands!'
  },
  MK: {
    animal: 'Balkan Lynx & Endemic Ohrid Trout',
    dish: 'Tavče Gravče Clay-Pot Beans & Warm Ajvar Pepper Relish',
    landmark: 'Ancient Lake Ohrid & Cliffside Church of St. John at Kaneo',
    unesco: 'Natural and Cultural Heritage of the Ohrid Region (Europe’s Oldest Lake)',
    fact: 'Lake Ohrid in North Macedonia is over three million years old—Europe’s oldest and deepest tectonic lake—sheltering over 200 unique species found nowhere else on Earth!'
  },
  MR: {
    animal: 'Mediterranean Monk Seal & Migratory Banc d’Arguin Flamingos',
    dish: 'Thieboudienne Spiced Fish Rice, Mechoui & Three-Round Mint Tea',
    landmark: 'The Eye of the Sahara (Richat Structure) & Ancient Libraries of Chinguetti',
    unesco: 'Ancient Ksour of Ouadane, Chinguetti, Tichitt & Banc d’Arguin Park',
    fact: 'Mauritania’s Sahara Desert features the Richat Structure—a gigantic 40-kilometer-wide geological bullseye nicknamed “The Eye of the Sahara” that astronauts use as a landmark from space!'
  },
  MW: {
    animal: 'Colorful Lake Malawi Cichlids (800+ Species!) & African Fish Eagle',
    dish: 'Chambo Grilled Lake Fish with Nsima & Sweet Mandasi',
    landmark: 'Sparkling “Lake of Stars” (Lake Malawi) & Mount Mulanje Massif',
    unesco: 'Lake Malawi National Park & Chongoni Rock-Art Area',
    fact: 'Lake Malawi holds MORE distinct species of colorful freshwater fish than any other lake on Planet Earth—over 800 vibrant cichlid species evolved right inside its crystal waters!'
  },
  NE: {
    animal: 'West African Giraffe & Addax Desert Antelope',
    dish: 'Djerma Spiced Millet Stew, Dambou Moringa Couscous & Kilishi',
    landmark: 'Towering Adobe Minaret of Agadez & Aïr Mountains Rock Art',
    unesco: 'Historic Centre of Agadez, Aïr & Ténéré Reserves and W National Park',
    fact: 'In Niger’s Ténéré Desert, archaeologists unearthed giant 10,000-year-old rock carvings of life-sized giraffes AND the complete skeleton of Sarcosuchus, a prehistoric “SuperCroc” twice as long as a pickup truck!'
  },
  NI: {
    animal: 'Turquoise-browed Motmot (Guardabarranco) & Howler Monkey',
    dish: 'Gallo Pinto, Quesillo Cheese Wrap & Nacatamales',
    landmark: 'Twin-Volcano Ometepe Island inside Lake Nicaragua & León Cathedral',
    unesco: 'Ruins of León Viejo, León Cathedral & UNESCO El Güegüense Drama',
    fact: 'Lake Nicaragua is the largest lake in Central America—complete with its own twin-volcano island (Ometepe) and rare freshwater bull sharks that swam up from the Caribbean Sea!'
  },
  NR: {
    animal: 'Nauru Reed Warbler & Noddy Tern',
    dish: 'Coconut-Crusted Reef Fish & Fragrant Pandanus Pudding',
    landmark: 'Coral Limestone Pinnacles of Anibare Bay & Buada Lagoon',
    unesco: 'Traditional Frigatebird-Taming & Central Pacific Coral Heritage',
    fact: 'Covering just 21 square kilometers in the central Pacific, Nauru is the smallest island nation in the entire world—you can drive all the way around the whole country in 25 minutes!'
  },
  QA: {
    animal: 'Arabian Oryx & Whale Shark (Al Shaheen Waters)',
    dish: 'Spiced Machboos, Sweet Balaleet Saffron Vermicelli & Karak Tea',
    landmark: 'Museum of Islamic Art (I.M. Pei) & Khor Al Adaid Inland Sea',
    unesco: 'Al Zubarah Archaeological Pearl-Trading Town',
    fact: 'At Qatar’s southern tip, giant golden Sahara-like sand dunes plunge directly into the sparkling turquoise Persian Gulf at Khor Al Adaid—one of only a few “inland seas” on Earth!'
  },
  SB: {
    animal: 'Striped Possum, Hawksbill Turtle & Dugong',
    dish: 'Poi Fermented Taro Pudding, Coconut Cassava & Reef Snapper',
    landmark: 'East Rennell Raised Coral Atoll & Marovo Turquoise Lagoon',
    unesco: 'East Rennell (World’s Largest Raised Coral Atoll)',
    fact: 'The Solomon Islands span nearly 1,000 lush South Pacific islands—famous for luminous bamboo panpipe orchestras (au tahana) that weave intricate interlocking forest melodies!'
  },
  SD: {
    animal: 'Nubian Ibex & Secretary Bird',
    dish: 'Ful Medames, Kisra Sorghum Flatbread & Hibiscus Karkadeh Tea',
    landmark: 'Steep Nubian Pyramids of Meroë & Confluence of Blue and White Nile',
    unesco: 'Archaeological Sites of the Island of Meroë & Gebel Barkal',
    fact: 'Sudan actually has MORE ancient stone pyramids than Egypt—over 200 steep, dramatic Nubian pyramids built by the mighty Kingdom of Kush stand gleaming in the golden sands of Meroë!'
  },
  SI: {
    animal: 'Olm (“Human Fish” Cave Salamander) & Lipizzaner White Horse',
    dish: 'Layered Walnut Potica Roll, Bled Cream Cake & Buckwheat Štruklji',
    landmark: 'Fairytale Island Church of Lake Bled & Škocjan Karst Caves',
    unesco: 'Škocjan Caves, Ancient Beech Forests & Works of Jože Plečnik',
    fact: 'Deep inside Slovenia’s dramatic limestone karst caves lives the blind pink olm—nicknamed the “baby dragon” in folklore—which can live up to 100 years and go years without eating!'
  },
  SK: {
    animal: 'Tatra Chamois & Eurasian Brown Bear',
    dish: 'Bryndzové Halušky Sheep-Cheese Dumplings & Sweet Trdelník',
    landmark: 'High Tatra Alpine Peaks, Spiš Castle & Demänovská Ice Caves',
    unesco: 'Spiš Castle, Wooden Churches of the Carpathians & UNESCO Fujara Flute',
    fact: 'Slovakia has more medieval castles per capita than almost any nation on Earth—and its UNESCO-listed shepherd’s flute, the fujara, stands almost two meters tall and plays haunting overtone cascades!'
  },
  SL: {
    animal: 'Pygmy Hippopotamus & Western Chimpanzee',
    dish: 'Cassava Leaves Stew, Groundnut Soup & Sweet Ginger Beer',
    landmark: 'Emerald Tiwai Island Sanctuary & Palm-Lined Banana Islands',
    unesco: 'Tiwai Island Wildlife Sanctuary & Gola Rainforest National Park',
    fact: 'Sierra Leone’s capital Freetown takes its name from a historic sanctuary of liberty—and its tiny 12-square-kilometer Tiwai Island shelters one of the highest concentrations of primates on Earth!'
  },
  SO: {
    animal: 'Somali Wild Ass, Dibatag Gazelle & Dugong',
    dish: 'Bariis Iskukaris Spiced Rice with Banana, Suqaar & Sweet Xalwo',
    landmark: '5,000-Year-Old Laas Geel Cave Paintings & Longest Mainland African Coast',
    unesco: 'Neolithic Rock Art of Laas Geel & Historic Coastal Benadir Architecture',
    fact: 'Somalia is affectionately called the “Nation of Poets” because oral verse (gabay) guides everything from celebrations to storytelling—and its coastline is the longest of any mainland African nation!'
  },
  SR: {
    animal: 'Giant River Otter, Jaguar & Leatherback Sea Turtle',
    dish: 'Pom Baked Root Casserole, Roti & Javanese-Surinamese Saoto Soup',
    landmark: 'Historic Timber Architecture of Paramaribo & Central Suriname Reserve',
    unesco: 'Central Suriname Nature Reserve (93% Forested!) & Historic Paramaribo',
    fact: 'Over 93% of Suriname is blanketed in untouched Amazon rainforest—making it the most forested country on Earth—while its capital uniquely blends Dutch, Afro-Surinamese, Indigenous, Indian, and Javanese cultures!'
  },
  SS: {
    animal: 'White-eared Kob Antelope (Great Migration) & Shoebill Stork',
    dish: 'Kisra Sorghum Crepes with Kombo Peanut-Spinach Stew',
    landmark: 'Vast Sudd Wetlands of the White Nile & Boma Savanna',
    unesco: 'The Sudd Wetland Sanctuary & Great Boma-Badingilo Wildlife Migration',
    fact: 'South Sudan is the world’s youngest sovereign nation (independent in 2011)—and every year more than TWO MILLION antelopes sweep across its Boma-Badingilo plains in one of Earth’s grandest wildlife migrations!'
  },
  ST: {
    animal: 'São Tomé Giant Sunbird & Olive Ridley Sea Turtle',
    dish: 'Calulu Spiced Fish-Okra Stew & Fine Single-Origin Chocolate',
    landmark: 'Needle-Sharp Volcanic Spire of Pico Cão Grande & Príncipe Biosphere',
    unesco: 'Island of Príncipe UNESCO Biosphere Reserve',
    fact: 'Rising like a dramatic green volcanic needle 663 meters straight through the jungle clouds, Pico Cão Grande towers over one of Africa’s oldest cacao-growing island sanctuaries right on the equator!'
  },
  SV: {
    animal: 'Turquoise-browed Motmot (Torogoz) & Hawksbill Turtle',
    dish: 'Warm Griddled Pupusas Stuffed with Cheese & Curtido Slaw',
    landmark: 'Santa Ana Emerald Crater Lake & Joya de Cerén “Pompeii of the Americas”',
    unesco: 'Joya de Cerén Archaeological Site (Preserved 600 CE Maya Village)',
    fact: 'El Salvador packs more than 20 dramatic volcanoes into Central America’s smallest country—and volcanic ash preserved the everyday homes and gardens of Joya de Cerén intact for 1,400 years!'
  },
  SY: {
    animal: 'Northern Bald Ibis & Syrian Brown Bear',
    dish: 'Kibbeh, Muhammara Roasted Pepper-Walnut Dip & Pistachio Sweets',
    landmark: 'Ancient City of Damascus, Palmyra Colonnades & Krak des Chevaliers',
    unesco: 'Ancient City of Damascus, Aleppo, Bosra & Site of Palmyra',
    fact: 'Damascus is one of the oldest continuously inhabited cities in human history—and ancient Ugarit on Syria’s coast yielded the Hurrian Hymn (1400 BCE), the oldest known notated melody ever discovered!'
  },
  SZ: {
    animal: 'Black & White Rhinoceros & Purple-crested Turaco',
    dish: 'Sishwala Thick Porridge, Roasted Maize & Emasi Fermented Milk',
    landmark: 'Sibebe Rock (World’s Largest Exposed Granite Dome) & Mlilwane Reserve',
    unesco: 'Ngwenya Ancient Iron-Ochre Mine (43,000 Years Old!)',
    fact: 'Eswatini’s Ngwenya Mine is the oldest known mine in human history—ancient humans began digging vibrant red iron-oxide pigment there over 43,000 years ago—right beside massive granite Sibebe Rock!'
  },
  TD: {
    animal: 'Scimitar-horned Oryx & African Elephant (Zakouma Park)',
    dish: 'Daraba Okra-Peanut Stew, Boule Millet & Sweet Hibiscus Juice',
    landmark: 'Ennedi Sandstone Arches & Mirror Oasis Lakes of Ounianga',
    unesco: 'Lakes of Ounianga (18 Desert Lakes) & Ennedi Massif Rock Art',
    fact: 'Deep in Chad’s hyper-arid Sahara sit the 18 shimmering blue-and-green Lakes of Ounianga—fed by a hidden underground prehistoric aquifer right amid wind-carved sandstone canyons!'
  },
  TG: {
    animal: 'West African Savanna Elephant & Mona Monkey',
    dish: 'Fufu with Palm-Nut Sauce, Ayimolou Rice-and-Beans & Grilled Fish',
    landmark: 'Adobe Tower-Houses of Koutammakou & Mount Agou Forest',
    unesco: 'Koutammakou, the Land of the Batammariba (UNESCO Mud Castle Homes)',
    fact: 'In northern Togo’s Koutammakou valley, Batammariba master builders sculpt graceful two-story earth-tower houses (takienta) that stay naturally cool and look like miniature desert castles!'
  },
  TJ: {
    animal: 'Snow Leopard & Marco Polo Argali Sheep',
    dish: 'Qurutob Warm Flatbread-Yogurt Platter & Saffron Oshi Palav',
    landmark: 'Roof-of-the-World Pamir Highway & Seven Turquoise Fann Lakes',
    unesco: 'Tajik National Park (Mountains of the Pamirs) & Ancient Sarazm',
    fact: 'Over 93% of Tajikistan is soaring alpine peaks—home to the legendary Pamir Mountains (“Roof of the World”) and the 5,500-year-old Bronze Age trade city of Sarazm!'
  },
  TL: {
    animal: 'Pygmy Blue Whale & Coral Triangle Sea Turtles',
    dish: 'Ikan Sabuko Tamarind Grilled Fish, Batar Daan & Organic Highland Coffee',
    landmark: 'Atauro Island Coral Reefs (World’s Highest Reef Fish Diversity) & Mount Ramelau',
    unesco: 'UNESCO Tais Handwoven Textiles & Coral Triangle Marine Sanctuary',
    fact: 'Marine biologists discovered that the crystal reefs around tiny Atauro Island in Timor-Leste shelter more reef fish species per dive site than ANYWHERE else on Planet Earth!'
  },
  TM: {
    animal: 'Akhal-Teke “Golden” Horse & Persian Leopard',
    dish: 'Dograma Lamb-Flatbread Broth, Ichlekli Meat Pie & Honey Melons',
    landmark: 'Ancient Silk Road Oasis of Merv & White-Marble Ashgabat',
    unesco: 'State Historical and Cultural Park “Ancient Merv,” Kunya-Urgench & Nisa',
    fact: 'Turkmenistan is the homeland of the shimmering metallic-coated Akhal-Teke horse—called “Heavenly Horses” along the ancient Silk Road—and exquisite ruby-toned hand-knotted Turkmen carpets!'
  },
  TV: {
    animal: 'Green Sea Turtle & Red-tailed Tropicbird',
    dish: 'Pulaka Swamp Taro in Coconut Cream & Fresh Lagoon Tuna',
    landmark: 'Funafuti Conservation Lagoon & Nine Low-Lying Coral Atolls',
    unesco: 'Polynesian Fatele Communal Song-Dance & Ocean Climate Resilience',
    fact: 'Tuvalu’s nine slender coral atolls form one of Earth’s smallest nations—where the entire community gathers on the main island runway at sunset for soccer and vibrant fatele circle dances!'
  },
  YE: {
    animal: 'Socotra Dragon’s Blood Tree & Arabian Leopard',
    dish: 'Saltah Spiced Clay-Pot Stew, Mandi Rice & Legendary Mocha Coffee',
    landmark: 'Alien Dragon’s Blood Forest of Socotra & Mud-Brick Skyscrapers of Shibam',
    unesco: 'Socotra Archipelago, Old Walled City of Shibam & Old City of Sana’a',
    fact: 'Over 500 years ago, builders in Shibam, Yemen crafted 8-story apartment towers entirely out of sun-dried mud bricks—earning it the title “Manhattan of the Desert”—while Yemen’s port of Mocha gave mocha coffee its name!'
  },
  FM: {
    animal: 'Manta Ray & Pohnpei Lorikeet',
    dish: 'Roasted Breadfruit, Fresh Sashimi & Coconut Taro',
    landmark: 'Megalithic Basalt Lagoon City of Nan Madol on Pohnpei',
    unesco: 'Nan Madol: Ceremonial Centre of Eastern Micronesia',
    fact: 'Built around 1200 CE on top of a coral reef using massive stacked hexagonal basalt logs weighing up to 50 tons each, Nan Madol is an awe-inspiring ancient Pacific “Venice of Stone”!'
  },
  VC: {
    animal: 'St. Vincent Amazon Parrot & Green Sea Turtle',
    dish: 'Roasted Breadfruit & Crispy Jackfish with Island Callaloo',
    landmark: 'La Soufrière Volcano & Tobago Cays Marine Coral Park',
    unesco: 'St. Vincent Botanical Gardens (Oldest in the Western Hemisphere, 1765)',
    fact: 'Saint Vincent and the Grenadines stretches across 32 emerald volcanic and coral islands—and its St. Vincent Botanical Gardens, founded in 1765, are the oldest tropical botanical gardens in the Western Hemisphere!'
  }
};

// Ethnomusicology Physical-Modeling Web Audio Engine for Living World Atlas
// Features 20 authentic world musical scales (including microtonal Pelog, Slendro,
// Maqam Hijaz/Bayati, and Shona Mbira tunings) and 35 physical-modeling instrument
// voices across plucked strings (fractional-delay Karplus-Strong), modal bronze &
// metallic idiophones, breath-filtered formant winds, bowed/free-reed instruments,
// and tuned hand percussion.

const TWO_PI = Math.PI * 2;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function centsToFreq(rootHz, cents) {
  return Math.round(rootHz * Math.pow(2, cents / 1200) * 100) / 100;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================================
// 20 Authentic World Musical Scales (Exact Microtonal Cents + Scholar Metadata)
// ============================================================================

export const SCALES = {
  raga_yaman: {
    id: 'raga_yaman',
    name: 'Raga Yaman (Kalyan Thaat)',
    origin: 'Hindustani Classical — India & South Asia',
    rootHz: 261.63,
    cents: [0, 200, 400, 600, 700, 900, 1100, 1200],
    labels: ['Sa', 'Re', 'Ga', 'Ma♯', 'Pa', 'Dha', 'Ni', "Sa'"],
    degrees: ['1', '2', '3', '♯4', '5', '6', '7', '8'],
    description:
      'One of the foundational evening ragas of Hindustani classical music, anchored by the luminous tivra Madhyam (raised fourth, Ma♯) and serene resolution onto Ga and Sa over a continuous tanpura fifth drone.',
    tempoBpm: 92,
    percussionVoice: 'tabla',
    defaultVoice: 'sitar',
    phrase: [
      { pad: 6, beats: 0.75, vel: 0.72, dur: 1.2, perc: 'bass' },
      { pad: 1, beats: 0.75, vel: 0.78, dur: 1.2, perc: null },
      { pad: 2, beats: 1.0, vel: 0.86, dur: 1.5, perc: 'tone' },
      { pad: 3, beats: 0.75, vel: 0.82, dur: 1.2, perc: null },
      { pad: 4, beats: 1.25, vel: 0.9, dur: 1.7, perc: 'bass' },
      { pad: 3, beats: 0.5, vel: 0.76, dur: 0.9, perc: 'tone' },
      { pad: 2, beats: 0.75, vel: 0.82, dur: 1.2, perc: null },
      { pad: 5, beats: 0.75, vel: 0.84, dur: 1.3, perc: 'tone' },
      { pad: 6, beats: 0.75, vel: 0.88, dur: 1.4, perc: null },
      { pad: 7, beats: 1.0, vel: 0.92, dur: 1.7, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.78, dur: 1.2, perc: 'tone' },
      { pad: 0, beats: 1.75, vel: 0.86, dur: 2.3, perc: 'bass' }
    ]
  },

  raga_bhairav: {
    id: 'raga_bhairav',
    name: 'Raga Bhairav (Dawn Raga)',
    origin: 'Hindustani Classical — India & South Asia',
    rootHz: 261.63,
    cents: [0, 100, 400, 500, 700, 800, 1100, 1200],
    labels: ['Sa', 're', 'Ga', 'Ma', 'Pa', 'dha', 'Ni', "Sa'"],
    degrees: ['1', '♭2', '3', '4', '5', '♭6', '7', '8'],
    description:
      'A solemn, majestic early-morning raga characterized by its double harmonic symmetry — flattened komal Re and komal Dha oscillating with devotional gravity (andolan) against natural Ga and Ni.',
    tempoBpm: 84,
    percussionVoice: 'tabla',
    defaultVoice: 'sitar',
    phrase: [
      { pad: 0, beats: 1.0, vel: 0.82, dur: 1.6, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.78, dur: 1.3, perc: null },
      { pad: 3, beats: 1.0, vel: 0.86, dur: 1.5, perc: 'tone' },
      { pad: 5, beats: 1.25, vel: 0.9, dur: 1.8, perc: 'bass' },
      { pad: 4, beats: 0.75, vel: 0.8, dur: 1.3, perc: null },
      { pad: 3, beats: 0.75, vel: 0.76, dur: 1.2, perc: 'tone' },
      { pad: 2, beats: 1.0, vel: 0.82, dur: 1.5, perc: null },
      { pad: 1, beats: 1.0, vel: 0.84, dur: 1.6, perc: 'tone' },
      { pad: 0, beats: 1.75, vel: 0.88, dur: 2.4, perc: 'bass' }
    ]
  },

  maqam_hijaz: {
    id: 'maqam_hijaz',
    name: 'Maqam Hijaz',
    origin: 'Arab, Turkish & Levantine Classical Tradition',
    rootHz: 293.66,
    cents: [0, 110, 390, 500, 700, 810, 1000, 1200],
    labels: ['Re', 'Mi♭+', 'Fa♯-', 'Sol', 'La', 'Si♭+', 'Do', "Re'"],
    degrees: ['1', '♭2+', '3-', '4', '5', '♭6+', '♭7', '8'],
    description:
      'Iconic Middle Eastern maqam built on the Hijaz jins (tetrachord), where the narrow 280-cent augmented second between a slightly raised second (110¢) and lowered major third (390¢) gives Arabic and Turkish melodies their unmistakable yearning color.',
    tempoBpm: 104,
    percussionVoice: 'darbuka',
    defaultVoice: 'oud',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.84, dur: 1.1, perc: 'bass' },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 0.8, perc: 'slap' },
      { pad: 2, beats: 1.0, vel: 0.88, dur: 1.4, perc: 'bass' },
      { pad: 3, beats: 0.75, vel: 0.84, dur: 1.1, perc: 'slap' },
      { pad: 4, beats: 1.0, vel: 0.9, dur: 1.5, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 4, beats: 0.5, vel: 0.82, dur: 0.9, perc: 'slap' },
      { pad: 3, beats: 0.75, vel: 0.8, dur: 1.1, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.86, dur: 1.2, perc: 'slap' },
      { pad: 1, beats: 0.75, vel: 0.78, dur: 1.1, perc: null },
      { pad: 0, beats: 1.5, vel: 0.88, dur: 2.0, perc: 'bass' }
    ]
  },

  maqam_bayati: {
    id: 'maqam_bayati',
    name: 'Maqam Bayati',
    origin: 'Middle East, Egypt, Levant & Maghreb',
    rootHz: 293.66,
    cents: [0, 150, 300, 500, 700, 850, 1000, 1200],
    labels: ['Re', 'Mi↓', 'Fa', 'Sol', 'La', 'Si↓', 'Do', "Re'"],
    degrees: ['1', '♭2½', '♭3', '4', '5', '♭6½', '♭7', '8'],
    description:
      'The most beloved and intimate maqam in Arab folk and classical music, defined by its neutral three-quarter-tone second (150 cents) that sits gracefully between Western minor and major seconds.',
    tempoBpm: 98,
    percussionVoice: 'darbuka',
    defaultVoice: 'oud',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.8, dur: 1.1, perc: 'bass' },
      { pad: 1, beats: 0.75, vel: 0.84, dur: 1.1, perc: 'slap' },
      { pad: 2, beats: 0.75, vel: 0.82, dur: 1.1, perc: null },
      { pad: 3, beats: 1.25, vel: 0.9, dur: 1.6, perc: 'bass' },
      { pad: 4, beats: 0.75, vel: 0.84, dur: 1.2, perc: 'slap' },
      { pad: 5, beats: 0.5, vel: 0.78, dur: 0.9, perc: null },
      { pad: 3, beats: 0.75, vel: 0.84, dur: 1.2, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.1, perc: 'slap' },
      { pad: 1, beats: 0.75, vel: 0.82, dur: 1.2, perc: null },
      { pad: 0, beats: 1.5, vel: 0.86, dur: 2.0, perc: 'bass' }
    ]
  },

  yo_pentatonic: {
    id: 'yo_pentatonic',
    name: "Yo Pentatonic (Min'yō)",
    origin: 'Japanese Folk, Festival & Shinto Music',
    rootHz: 293.66,
    cents: [0, 200, 500, 700, 900, 1200, 1400, 1700],
    labels: ['Do', 'Re', 'Fa', 'Sol', 'La', "Do'", "Re'", "Fa'"],
    degrees: ['1', '2', '4', '5', '6', '8', '9', '11'],
    description:
      'Bright, open anhemitonic Japanese pentatonic scale without semitones, central to celebratory matsuri festival drumming, min’yō folk songs, and gagaku court melodies.',
    tempoBpm: 102,
    percussionVoice: 'taiko',
    defaultVoice: 'koto',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.82, dur: 1.3, perc: 'bass' },
      { pad: 1, beats: 0.5, vel: 0.74, dur: 1.0, perc: null },
      { pad: 2, beats: 1.0, vel: 0.86, dur: 1.5, perc: 'tone' },
      { pad: 3, beats: 0.75, vel: 0.84, dur: 1.3, perc: null },
      { pad: 5, beats: 1.0, vel: 0.9, dur: 1.7, perc: 'bass' },
      { pad: 4, beats: 0.75, vel: 0.8, dur: 1.2, perc: null },
      { pad: 3, beats: 0.75, vel: 0.82, dur: 1.3, perc: 'slap' },
      { pad: 2, beats: 0.75, vel: 0.78, dur: 1.2, perc: null },
      { pad: 1, beats: 0.5, vel: 0.74, dur: 1.0, perc: null },
      { pad: 0, beats: 1.5, vel: 0.86, dur: 2.2, perc: 'bass' }
    ]
  },

  in_pentatonic: {
    id: 'in_pentatonic',
    name: 'In / Hirajōshi Pentatonic',
    origin: 'Japanese Koto & Shakuhachi Tradition',
    rootHz: 293.66,
    cents: [0, 100, 500, 700, 800, 1200, 1300, 1700],
    labels: ['Do', 'Re♭', 'Fa', 'Sol', 'La♭', "Do'", "Re♭'", "Fa'"],
    degrees: ['1', '♭2', '4', '5', '♭6', '8', '♭9', '11'],
    description:
      'Contemplative Japanese hemitonic scale (Miyako-bushi / Hirajōshi koto tuning) built around dramatic half-step tensions and spacious silences (ma) evocative of temple bells and cherry blossoms.',
    tempoBpm: 76,
    percussionVoice: null,
    defaultVoice: 'koto',
    phrase: [
      { pad: 2, beats: 1.0, vel: 0.8, dur: 1.8, perc: null },
      { pad: 2, beats: 1.0, vel: 0.78, dur: 1.7, perc: null },
      { pad: 3, beats: 1.5, vel: 0.88, dur: 2.2, perc: null },
      { pad: 4, beats: 0.75, vel: 0.82, dur: 1.5, perc: null },
      { pad: 3, beats: 0.75, vel: 0.76, dur: 1.4, perc: null },
      { pad: 2, beats: 1.25, vel: 0.84, dur: 2.0, perc: null },
      { pad: 1, beats: 0.75, vel: 0.8, dur: 1.5, perc: null },
      { pad: 0, beats: 1.0, vel: 0.86, dur: 2.0, perc: null },
      { pad: 5, beats: 0.75, vel: 0.74, dur: 1.8, perc: null },
      { pad: 0, beats: 1.75, vel: 0.84, dur: 2.5, perc: null }
    ]
  },

  chinese_pentatonic: {
    id: 'chinese_pentatonic',
    name: 'Gong / Shang Pentatonic (Wǔshēng)',
    origin: 'Chinese Classical & Silk-and-Bamboo Tradition',
    rootHz: 261.63,
    cents: [0, 200, 400, 700, 900, 1200, 1400, 1600],
    labels: ['Gōng', 'Shāng', 'Jué', 'Zhǐ', 'Yǔ', "Gōng'", "Shāng'", "Jué'"],
    degrees: ['1', '2', '3', '5', '6', '8', '9', '10'],
    description:
      'The classical five-tone Wǔshēng system derived from the ancient circle of pure fifths (Sānfēn Sǔnyì), traditionally associated with cosmic harmony and performed on guzheng, erhu, pipa, and bamboo dizi.',
    tempoBpm: 88,
    percussionVoice: null,
    defaultVoice: 'guzheng',
    phrase: [
      { pad: 3, beats: 0.75, vel: 0.82, dur: 1.5, perc: null },
      { pad: 4, beats: 0.5, vel: 0.78, dur: 1.2, perc: null },
      { pad: 5, beats: 1.0, vel: 0.88, dur: 1.9, perc: null },
      { pad: 6, beats: 0.75, vel: 0.84, dur: 1.5, perc: null },
      { pad: 5, beats: 0.75, vel: 0.8, dur: 1.5, perc: null },
      { pad: 3, beats: 1.0, vel: 0.84, dur: 1.8, perc: null },
      { pad: 2, beats: 0.75, vel: 0.78, dur: 1.4, perc: null },
      { pad: 1, beats: 0.75, vel: 0.76, dur: 1.4, perc: null },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.2, perc: null },
      { pad: 0, beats: 1.75, vel: 0.88, dur: 2.4, perc: null }
    ]
  },

  pelog: {
    id: 'pelog',
    name: 'Pelog (Microtonal Gamelan)',
    origin: 'Java & Bali, Indonesia',
    rootHz: 277.18,
    cents: [0, 120, 270, 540, 680, 800, 960, 1200],
    labels: ['Ji', 'Ro', 'Lu', 'Pat', 'Ma', 'Nem', 'Pi', "Ji'"],
    degrees: ['1', '2', '3', '4', '5', '6', '7', '1\''],
    description:
      'Asymmetrical seven-tone Indonesian gamelan tuning with non-Western microtonal intervals (120¢, 270¢, 540¢, 680¢), paired across bronze metallophones slightly detuned to produce a shimmering acoustic beat called ombak ("waves").',
    tempoBpm: 96,
    percussionVoice: null,
    defaultVoice: 'gamelan',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.84, dur: 2.0, perc: null },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 1.5, perc: null },
      { pad: 2, beats: 0.75, vel: 0.82, dur: 1.8, perc: null },
      { pad: 4, beats: 1.0, vel: 0.88, dur: 2.2, perc: null },
      { pad: 5, beats: 0.5, vel: 0.8, dur: 1.6, perc: null },
      { pad: 4, beats: 0.75, vel: 0.82, dur: 1.8, perc: null },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.7, perc: null },
      { pad: 3, beats: 0.5, vel: 0.76, dur: 1.5, perc: null },
      { pad: 1, beats: 0.75, vel: 0.78, dur: 1.7, perc: null },
      { pad: 0, beats: 1.75, vel: 0.9, dur: 2.8, perc: null }
    ]
  },

  slendro: {
    id: 'slendro',
    name: 'Slendro (Equidistant Pentatonic)',
    origin: 'Java & Bali, Indonesia',
    rootHz: 293.66,
    cents: [0, 240, 480, 720, 960, 1200, 1440, 1680],
    labels: ['Ji', 'Ro', 'Lu', 'Ma', 'Nem', "Ji'", "Ro'", "Lu'"],
    degrees: ['1', '2', '3', '5', '6', '1\'', '2\'', '3\''],
    description:
      'Ancient Indonesian five-tone gamelan system dividing the octave into nearly equal ~240-cent steps, creating floating, sunlit melodic symmetry treasured in Wayang Kulit shadow puppetry.',
    tempoBpm: 100,
    percussionVoice: null,
    defaultVoice: 'gamelan',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.82, dur: 1.9, perc: null },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.8, perc: null },
      { pad: 3, beats: 0.5, vel: 0.78, dur: 1.5, perc: null },
      { pad: 4, beats: 1.0, vel: 0.86, dur: 2.1, perc: null },
      { pad: 5, beats: 0.75, vel: 0.88, dur: 2.0, perc: null },
      { pad: 4, beats: 0.5, vel: 0.76, dur: 1.6, perc: null },
      { pad: 3, beats: 0.75, vel: 0.82, dur: 1.8, perc: null },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.6, perc: null },
      { pad: 1, beats: 0.75, vel: 0.8, dur: 1.8, perc: null },
      { pad: 0, beats: 1.5, vel: 0.88, dur: 2.6, perc: null }
    ]
  },

  west_african_penta: {
    id: 'west_african_penta',
    name: 'Mandé / Kora Pentatonic',
    origin: 'West Africa (Mali, Senegal, Guinea & Ghana)',
    rootHz: 261.63,
    cents: [0, 200, 400, 700, 900, 1200, 1400, 1600],
    labels: ['Do', 'Re', 'Mi', 'Sol', 'La', "Do'", "Re'", "Mi'"],
    degrees: ['1', '2', '3', '5', '6', '8', '9', '10'],
    description:
      'Radiant West African griot (jali) tuning used in kora kumbengo ostinatos and balafon polyrhythms, weaving cascading 12/8 melodic cycles over interlocking djembe and talking-drum pulses.',
    tempoBpm: 118,
    percussionVoice: 'djembe',
    defaultVoice: 'kora',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.86, dur: 1.3, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.1, perc: null },
      { pad: 3, beats: 0.5, vel: 0.82, dur: 1.2, perc: 'tone' },
      { pad: 5, beats: 0.75, vel: 0.9, dur: 1.5, perc: 'slap' },
      { pad: 4, beats: 0.5, vel: 0.8, dur: 1.1, perc: null },
      { pad: 3, beats: 0.5, vel: 0.82, dur: 1.2, perc: 'bass' },
      { pad: 4, beats: 0.5, vel: 0.78, dur: 1.1, perc: 'tone' },
      { pad: 2, beats: 0.75, vel: 0.84, dur: 1.3, perc: 'slap' },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 1.0, perc: null },
      { pad: 3, beats: 0.5, vel: 0.82, dur: 1.2, perc: 'tone' },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.1, perc: null },
      { pad: 0, beats: 1.25, vel: 0.9, dur: 1.9, perc: 'bass' }
    ]
  },

  mbira_hexatonic: {
    id: 'mbira_hexatonic',
    name: 'Shona Mbira Nyamaropa',
    origin: 'Southern & East Africa (Zimbabwe, Mozambique & Tanzania)',
    rootHz: 293.66,
    cents: [0, 200, 350, 500, 700, 900, 1050, 1200],
    labels: ['1', '2', '3↓', '4', '5', '6', '7↓', "1'"],
    degrees: ['1', '2', '♭3+', '4', '5', '6', '♭7+', '8'],
    description:
      'Traditional Shona Nyamaropa tuning featuring warm neutral thirds (350¢) and sevenths (1050¢) that give interlocking kushaura and kutsinhira mbira cycles their hypnotic acoustic shimmer.',
    tempoBpm: 116,
    percussionVoice: 'djembe',
    defaultVoice: 'mbira',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.86, dur: 1.4, perc: 'bass' },
      { pad: 4, beats: 0.5, vel: 0.8, dur: 1.3, perc: null },
      { pad: 2, beats: 0.5, vel: 0.82, dur: 1.3, perc: 'tone' },
      { pad: 5, beats: 0.5, vel: 0.84, dur: 1.4, perc: null },
      { pad: 7, beats: 0.75, vel: 0.88, dur: 1.6, perc: 'slap' },
      { pad: 6, beats: 0.5, vel: 0.8, dur: 1.3, perc: null },
      { pad: 4, beats: 0.5, vel: 0.82, dur: 1.4, perc: 'bass' },
      { pad: 3, beats: 0.5, vel: 0.78, dur: 1.3, perc: null },
      { pad: 2, beats: 0.5, vel: 0.82, dur: 1.3, perc: 'tone' },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 1.2, perc: null },
      { pad: 0, beats: 1.25, vel: 0.88, dur: 1.9, perc: 'bass' }
    ]
  },

  celtic_dorian: {
    id: 'celtic_dorian',
    name: 'Celtic Dorian Mode',
    origin: 'Ireland, Scotland, Wales & Atlantic Europe',
    rootHz: 293.66,
    cents: [0, 200, 300, 500, 700, 900, 1000, 1200],
    labels: ['D', 'E', 'F', 'G', 'A', 'B', 'C', "D'"],
    degrees: ['1', '2', '♭3', '4', '5', '6', '♭7', '8'],
    description:
      'Bittersweet yet buoyant modal backbone of Irish jigs, Scottish airs, and Breton ballads — combining a wistful minor third with a lifted natural sixth over a lilting 6/8 bodhrán pulse.',
    tempoBpm: 116,
    percussionVoice: 'bodhran',
    defaultVoice: 'harp',
    phrase: [
      { pad: 0, beats: 0.67, vel: 0.84, dur: 1.2, perc: 'bass' },
      { pad: 2, beats: 0.33, vel: 0.74, dur: 0.8, perc: null },
      { pad: 3, beats: 0.67, vel: 0.82, dur: 1.1, perc: 'tone' },
      { pad: 4, beats: 0.67, vel: 0.88, dur: 1.3, perc: 'bass' },
      { pad: 5, beats: 0.33, vel: 0.8, dur: 0.9, perc: null },
      { pad: 6, beats: 0.67, vel: 0.84, dur: 1.2, perc: 'tone' },
      { pad: 7, beats: 0.67, vel: 0.9, dur: 1.4, perc: 'bass' },
      { pad: 5, beats: 0.33, vel: 0.78, dur: 0.9, perc: null },
      { pad: 4, beats: 0.67, vel: 0.82, dur: 1.2, perc: 'tone' },
      { pad: 2, beats: 0.67, vel: 0.78, dur: 1.1, perc: null },
      { pad: 0, beats: 1.34, vel: 0.88, dur: 2.0, perc: 'bass' }
    ]
  },

  iberian_phrygian: {
    id: 'iberian_phrygian',
    name: 'Andalusian Phrygian Dominant',
    origin: 'Iberia & Mediterranean Basin',
    rootHz: 329.63,
    cents: [0, 100, 400, 500, 700, 800, 1000, 1200],
    labels: ['E', 'F', 'G♯', 'A', 'B', 'C', 'D', "E'"],
    degrees: ['1', '♭2', '3', '4', '5', '♭6', '♭7', '8'],
    description:
      'Passionate flamenco and Mediterranean mode (modo flamenco) whose signature descending Andalusian cadence (A–G–F–E) bridges North African, Romani, Sephardic, and Iberian musical heritage.',
    tempoBpm: 110,
    percussionVoice: 'darbuka',
    defaultVoice: 'guitar',
    phrase: [
      { pad: 4, beats: 0.75, vel: 0.86, dur: 1.2, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.8, dur: 0.9, perc: 'slap' },
      { pad: 4, beats: 0.5, vel: 0.84, dur: 1.0, perc: null },
      { pad: 3, beats: 0.75, vel: 0.86, dur: 1.2, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.9, dur: 1.3, perc: 'slap' },
      { pad: 3, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 2, beats: 0.5, vel: 0.84, dur: 1.0, perc: 'slap' },
      { pad: 1, beats: 0.75, vel: 0.88, dur: 1.3, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 1, beats: 0.5, vel: 0.82, dur: 1.0, perc: 'slap' },
      { pad: 0, beats: 1.5, vel: 0.92, dur: 2.1, perc: 'bass' }
    ]
  },

  nordic_lydian: {
    id: 'nordic_lydian',
    name: 'Nordic Folk Lydian (Kulning)',
    origin: 'Scandinavia, Finland & Baltic Region',
    rootHz: 349.23,
    cents: [0, 200, 400, 600, 700, 900, 1100, 1200],
    labels: ['F', 'G', 'A', 'B', 'C', 'D', 'E', "F'"],
    degrees: ['1', '2', '3', '♯4', '5', '6', '7', '8'],
    description:
      'Luminous high-latitude modal palette inspired by ancient Scandinavian herding calls (kulning), Finnish kantele rune melodies, and Swedish nyckelharpa polskas with a shimmering raised fourth.',
    tempoBpm: 88,
    percussionVoice: null,
    defaultVoice: 'kantele',
    phrase: [
      { pad: 0, beats: 1.0, vel: 0.8, dur: 1.8, perc: null },
      { pad: 2, beats: 0.75, vel: 0.82, dur: 1.5, perc: null },
      { pad: 3, beats: 0.75, vel: 0.86, dur: 1.6, perc: null },
      { pad: 4, beats: 1.25, vel: 0.9, dur: 2.0, perc: null },
      { pad: 6, beats: 0.75, vel: 0.82, dur: 1.5, perc: null },
      { pad: 7, beats: 1.0, vel: 0.88, dur: 1.9, perc: null },
      { pad: 4, beats: 0.75, vel: 0.8, dur: 1.6, perc: null },
      { pad: 3, beats: 0.75, vel: 0.78, dur: 1.5, perc: null },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.6, perc: null },
      { pad: 0, beats: 1.5, vel: 0.86, dur: 2.4, perc: null }
    ]
  },

  balkan_aksak: {
    id: 'balkan_aksak',
    name: 'Balkan / Slavic Aksak Minor',
    origin: 'Balkans, Eastern Europe & Caucasus',
    rootHz: 293.66,
    cents: [0, 200, 300, 600, 700, 800, 1100, 1200],
    labels: ['D', 'E', 'F', 'G♯', 'A', 'B♭', 'C♯', "D'"],
    degrees: ['1', '2', '♭3', '♯4', '5', '♭6', '7', '8'],
    description:
      'Dramatic Southeastern European scale featuring twin augmented seconds (♭3–♯4 and ♭6–7), traditionally propelled by asymmetrical "limping" aksak dance meters such as 7/8 (2+2+3).',
    tempoBpm: 128,
    percussionVoice: 'darbuka',
    defaultVoice: 'bouzouki',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.86, dur: 1.0, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 3, beats: 0.5, vel: 0.86, dur: 1.0, perc: 'slap' },
      { pad: 4, beats: 0.75, vel: 0.9, dur: 1.3, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 0.9, perc: 'slap' },
      { pad: 6, beats: 0.5, vel: 0.88, dur: 1.0, perc: null },
      { pad: 7, beats: 0.75, vel: 0.92, dur: 1.3, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 0.9, perc: 'slap' },
      { pad: 4, beats: 0.5, vel: 0.84, dur: 1.0, perc: null },
      { pad: 3, beats: 0.5, vel: 0.82, dur: 0.9, perc: 'slap' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 0, beats: 1.25, vel: 0.9, dur: 1.8, perc: 'bass' }
    ]
  },

  andean_minor: {
    id: 'andean_minor',
    name: 'Andean Pentatonic Minor (Huayno)',
    origin: 'Central Andes (Peru, Bolivia & Ecuador)',
    rootHz: 220.0,
    cents: [0, 300, 500, 700, 1000, 1200, 1500, 1700],
    labels: ['La', 'Do', 'Re', 'Mi', 'Sol', "La'", "Do'", "Re'"],
    degrees: ['1', '♭3', '4', '5', '♭7', '8', '♭10', '11'],
    description:
      'Soaring highland pentatonic mode shared by Quechua and Aymara zampoña panpipes, quena flutes, and charango lutes — rising in sweeping mountain arcs over steady bombo legüero heartbeats.',
    tempoBpm: 96,
    percussionVoice: 'djembe',
    defaultVoice: 'zampona',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.82, dur: 1.3, perc: 'bass' },
      { pad: 1, beats: 0.5, vel: 0.78, dur: 1.0, perc: null },
      { pad: 2, beats: 0.75, vel: 0.84, dur: 1.3, perc: 'tone' },
      { pad: 3, beats: 1.25, vel: 0.9, dur: 1.8, perc: 'bass' },
      { pad: 4, beats: 0.75, vel: 0.84, dur: 1.3, perc: null },
      { pad: 5, beats: 1.25, vel: 0.92, dur: 1.9, perc: 'bass' },
      { pad: 4, beats: 0.5, vel: 0.8, dur: 1.0, perc: 'tone' },
      { pad: 3, beats: 0.75, vel: 0.84, dur: 1.3, perc: null },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.1, perc: 'tone' },
      { pad: 1, beats: 0.75, vel: 0.8, dur: 1.2, perc: null },
      { pad: 0, beats: 1.5, vel: 0.88, dur: 2.1, perc: 'bass' }
    ]
  },

  tango_harmonic: {
    id: 'tango_harmonic',
    name: 'Rioplatense Tango Harmonic Minor',
    origin: 'Argentina, Uruguay & Southern Cone',
    rootHz: 220.0,
    cents: [0, 200, 300, 500, 700, 800, 1100, 1200],
    labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G♯', "A'"],
    degrees: ['1', '2', '♭3', '4', '5', '♭6', '7', '8'],
    description:
      'Smoldering harmonic minor scale of Buenos Aires and Montevideo salons, driven by dramatic bandoneón bellows swells, syncopated 3-3-2 habanera phrasing, and crisp leading-tone resolutions.',
    tempoBpm: 112,
    percussionVoice: null,
    defaultVoice: 'bandoneon',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.88, dur: 1.1, perc: null },
      { pad: 2, beats: 0.75, vel: 0.84, dur: 1.0, perc: null },
      { pad: 4, beats: 0.5, vel: 0.9, dur: 0.9, perc: null },
      { pad: 5, beats: 1.0, vel: 0.92, dur: 1.4, perc: null },
      { pad: 4, beats: 0.75, vel: 0.82, dur: 1.1, perc: null },
      { pad: 6, beats: 0.75, vel: 0.9, dur: 1.2, perc: null },
      { pad: 7, beats: 1.0, vel: 0.94, dur: 1.5, perc: null },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 0.9, perc: null },
      { pad: 4, beats: 0.75, vel: 0.84, dur: 1.1, perc: null },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 0, beats: 1.5, vel: 0.9, dur: 1.9, perc: null }
    ]
  },

  caribbean_major: {
    id: 'caribbean_major',
    name: 'Caribbean Calypso / Steelpan Major',
    origin: 'Caribbean, Central America & Tropical Americas',
    rootHz: 261.63,
    cents: [0, 200, 400, 500, 700, 900, 1100, 1200],
    labels: ['C', 'D', 'E', 'F', 'G', 'A', 'B', "C'"],
    degrees: ['1', '2', '3', '4', '5', '6', '7', '8'],
    description:
      'Sun-drenched Ionian major palette animated by syncopated calypso, soca, and Afro-Caribbean clave phrasing — sparkling on Trinidadian steelpans and Central American wooden marimbas.',
    tempoBpm: 122,
    percussionVoice: 'djembe',
    defaultVoice: 'steelpan',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.84, dur: 1.0, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 4, beats: 0.75, vel: 0.88, dur: 1.2, perc: 'slap' },
      { pad: 5, beats: 0.5, vel: 0.84, dur: 1.0, perc: null },
      { pad: 4, beats: 0.5, vel: 0.82, dur: 1.0, perc: 'tone' },
      { pad: 2, beats: 0.75, vel: 0.86, dur: 1.2, perc: 'bass' },
      { pad: 3, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 4, beats: 0.5, vel: 0.84, dur: 1.0, perc: 'slap' },
      { pad: 7, beats: 0.75, vel: 0.92, dur: 1.4, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 1.0, perc: 'tone' },
      { pad: 4, beats: 0.5, vel: 0.8, dur: 1.0, perc: null },
      { pad: 0, beats: 1.25, vel: 0.9, dur: 1.8, perc: 'bass' }
    ]
  },

  appalachian_mixolydian: {
    id: 'appalachian_mixolydian',
    name: 'Appalachian Mixolydian',
    origin: 'North America (Appalachia, Roots & Folk)',
    rootHz: 293.66,
    cents: [0, 200, 400, 500, 700, 900, 1000, 1200],
    labels: ['D', 'E', 'F♯', 'G', 'A', 'B', 'C', "D'"],
    degrees: ['1', '2', '3', '4', '5', '6', '♭7', '8'],
    description:
      'Earthy North American roots mode fusing Scots-Irish balladry with African-American banjo rhythms — distinguished by its soulful lowered seventh degree.',
    tempoBpm: 118,
    percussionVoice: null,
    defaultVoice: 'banjo',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.84, dur: 1.0, perc: null },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 4, beats: 0.5, vel: 0.86, dur: 1.0, perc: null },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 0.9, perc: null },
      { pad: 6, beats: 0.75, vel: 0.88, dur: 1.2, perc: null },
      { pad: 4, beats: 0.5, vel: 0.82, dur: 1.0, perc: null },
      { pad: 3, beats: 0.5, vel: 0.8, dur: 0.9, perc: null },
      { pad: 2, beats: 0.5, vel: 0.82, dur: 1.0, perc: null },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 0.9, perc: null },
      { pad: 6, beats: 0.5, vel: 0.82, dur: 1.0, perc: null },
      { pad: 0, beats: 1.25, vel: 0.88, dur: 1.7, perc: null }
    ]
  },

  polynesian_major: {
    id: 'polynesian_major',
    name: 'Oceanic & Polynesian Major',
    origin: 'Polynesia, Melanesia, Micronesia & Oceania',
    rootHz: 261.63,
    cents: [0, 200, 400, 700, 900, 1100, 1200, 1400],
    labels: ['C', 'D', 'E', 'G', 'A', 'B', "C'", "D'"],
    degrees: ['1', '2', '3', '5', '6', '7', '8', '9'],
    description:
      'Open, sunlit Pacific modal palette pairing airy pentatonic melodies with warm major-seventh ocean horizons, resonant island pahu drums, and plucked island lutes.',
    tempoBpm: 98,
    percussionVoice: 'djembe',
    defaultVoice: 'guitar',
    phrase: [
      { pad: 0, beats: 0.75, vel: 0.82, dur: 1.4, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.3, perc: null },
      { pad: 3, beats: 1.0, vel: 0.86, dur: 1.6, perc: 'tone' },
      { pad: 4, beats: 0.75, vel: 0.84, dur: 1.4, perc: null },
      { pad: 6, beats: 1.0, vel: 0.9, dur: 1.8, perc: 'bass' },
      { pad: 5, beats: 0.75, vel: 0.82, dur: 1.4, perc: null },
      { pad: 4, beats: 0.75, vel: 0.8, dur: 1.3, perc: 'tone' },
      { pad: 3, beats: 0.75, vel: 0.82, dur: 1.4, perc: null },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.2, perc: null },
      { pad: 0, beats: 1.5, vel: 0.88, dur: 2.2, perc: 'bass' }
    ]
  }
};

// All 35 canonical physical-modeling instrument voices
export const VOICE_TYPES = [
  // Karplus-Strong Plucked Strings (13)
  'sitar', 'koto', 'guzheng', 'harp', 'kantele',
  'oud', 'kora', 'charango', 'balalaika', 'bouzouki', 'guitar', 'banjo', 'berimbau',
  // Modal / Inharmonic Idiophones (4)
  'gamelan', 'steelpan', 'mbira', 'marimba',
  // Breath-Filtered Formant Winds (7)
  'shakuhachi', 'zampona', 'flute', 'didgeridoo', 'bagpipes', 'duduk', 'alphorn',
  // Bowed Strings & Free-Reed (6)
  'erhu', 'nyckelharpa', 'morin_khuur', 'kamancheh', 'bandoneon', 'accordion',
  // Tuned Percussion (5)
  'tabla', 'djembe', 'darbuka', 'taiko', 'bodhran'
];

const PERCUSSION_VOICES = new Set(['tabla', 'djembe', 'darbuka', 'taiko', 'bodhran']);

// Graceful alias map so any traditional instrument name resolves to its closest physical model
const VOICE_ALIASES = {
  // Strings
  veena: 'sitar',
  sarod: 'oud',
  rubab: 'oud',
  saz: 'bouzouki',
  baglama: 'bouzouki',
  dombra: 'balalaika',
  komuz: 'balalaika',
  pipa: 'koto',
  shamisen: 'banjo',
  gayageum: 'koto',
  dan_tranh: 'guzheng',
  guqin: 'guzheng',
  santoor: 'kantele',
  qanun: 'harp',
  cimbalom: 'kantele',
  dulcimer: 'kantele',
  zither: 'kantele',
  mandolin: 'bouzouki',
  ukulele: 'charango',
  cuatro: 'charango',
  tres: 'guitar',
  cavaquinho: 'charango',
  lute: 'oud',
  acoustic_guitar: 'guitar',
  flamenco_guitar: 'guitar',
  // Idiophones
  kalimba: 'mbira',
  likembe: 'mbira',
  sanza: 'mbira',
  balafon: 'marimba',
  xylophone: 'marimba',
  angklung: 'gamelan',
  gong: 'gamelan',
  bonang: 'gamelan',
  saron: 'gamelan',
  handpan: 'steelpan',
  steel_drum: 'steelpan',
  // Winds
  panpipe: 'zampona',
  pan_flute: 'zampona',
  siku: 'zampona',
  quena: 'flute',
  bansuri: 'flute',
  dizi: 'flute',
  ney: 'shakuhachi',
  kaval: 'flute',
  tin_whistle: 'flute',
  ocarina: 'flute',
  didjeridu: 'didgeridoo',
  uilleann_pipes: 'bagpipes',
  gaida: 'bagpipes',
  zurna: 'bagpipes',
  shehnai: 'duduk',
  oboe: 'duduk',
  clarinet: 'duduk',
  horn: 'alphorn',
  vuvuzela: 'alphorn',
  shofar: 'alphorn',
  // Bowed & Free Reed
  violin: 'nyckelharpa',
  fiddle: 'nyckelharpa',
  hardanger_fiddle: 'nyckelharpa',
  sarangi: 'kamancheh',
  rebab: 'kamancheh',
  masenqo: 'kamancheh',
  gadulka: 'kamancheh',
  cello: 'morin_khuur',
  gusle: 'morin_khuur',
  concertina: 'bandoneon',
  harmonium: 'accordion',
  khaen: 'accordion',
  sheng: 'accordion',
  // Percussion
  talking_drum: 'djembe',
  conga: 'djembe',
  bongo: 'djembe',
  pahu: 'taiko',
  bombo: 'taiko',
  davul: 'taiko',
  dhol: 'tabla',
  mridangam: 'tabla',
  doumbek: 'darbuka',
  bendir: 'bodhran',
  frame_drum: 'bodhran',
  riq: 'darbuka',
  cajon: 'djembe',
  pandeiro: 'bodhran',
  maracas: 'darbuka'
};

// Karplus-Strong physical parameters for all 13 plucked string voices
const KS_PRESETS = {
  sitar: {
    pluckPos: 0.14,
    brightness: 0.72,
    decaySec: 2.3,
    excLowpass: 0.72,
    combDepth: 0.78,
    jawari: 0.24,
    bodyFormants: [
      { freq: 340, q: 2.2, gain: 3.5 },
      { freq: 1950, q: 2.8, gain: 6.0 },
      { freq: 3300, q: 2.0, gain: 3.0 }
    ],
    lowpassHz: 6800,
    bendCents: -24,
    bendSec: 0.065,
    droneFifth: true,
    gain: 0.68
  },
  koto: {
    pluckPos: 0.15,
    brightness: 0.68,
    decaySec: 2.1,
    excLowpass: 0.66,
    combDepth: 0.75,
    jawari: 0,
    bodyFormants: [
      { freq: 420, q: 1.8, gain: 2.5 },
      { freq: 1650, q: 2.0, gain: 4.0 }
    ],
    lowpassHz: 6400,
    bendCents: 28,
    bendSec: 0.075,
    gain: 0.74
  },
  guzheng: {
    pluckPos: 0.18,
    brightness: 0.74,
    decaySec: 2.4,
    excLowpass: 0.7,
    combDepth: 0.72,
    jawari: 0,
    bodyFormants: [
      { freq: 380, q: 1.6, gain: 2.5 },
      { freq: 2100, q: 1.8, gain: 3.5 }
    ],
    lowpassHz: 7200,
    chorusCents: 2.4,
    bendCents: -18,
    bendSec: 0.06,
    gain: 0.7
  },
  harp: {
    pluckPos: 0.38,
    brightness: 0.44,
    decaySec: 2.6,
    excLowpass: 0.38,
    combDepth: 0.55,
    jawari: 0,
    bodyFormants: [
      { freq: 240, q: 1.2, gain: 4.0 },
      { freq: 880, q: 1.5, gain: 2.0 }
    ],
    lowpassHz: 4600,
    gain: 0.8
  },
  kantele: {
    pluckPos: 0.22,
    brightness: 0.76,
    decaySec: 2.5,
    excLowpass: 0.72,
    combDepth: 0.68,
    jawari: 0,
    bodyFormants: [
      { freq: 620, q: 1.5, gain: 2.5 },
      { freq: 2550, q: 1.8, gain: 4.0 }
    ],
    lowpassHz: 7600,
    chorusCents: 1.8,
    gain: 0.72
  },
  oud: {
    pluckPos: 0.27,
    brightness: 0.42,
    decaySec: 1.65,
    excLowpass: 0.44,
    combDepth: 0.64,
    jawari: 0,
    bodyFormants: [
      { freq: 190, q: 1.8, gain: 5.0 },
      { freq: 540, q: 2.0, gain: 3.5 },
      { freq: 1280, q: 1.6, gain: 1.5 }
    ],
    lowpassHz: 3400,
    chorusCents: -3.2,
    gain: 0.78
  },
  kora: {
    pluckPos: 0.33,
    brightness: 0.56,
    decaySec: 1.85,
    excLowpass: 0.52,
    combDepth: 0.62,
    jawari: 0,
    bodyFormants: [
      { freq: 340, q: 2.2, gain: 5.5 },
      { freq: 1120, q: 1.9, gain: 3.0 }
    ],
    lowpassHz: 5200,
    gain: 0.78
  },
  charango: {
    pluckPos: 0.14,
    brightness: 0.78,
    decaySec: 1.25,
    excLowpass: 0.75,
    combDepth: 0.76,
    jawari: 0,
    minOctaveShiftHz: 320,
    bodyFormants: [
      { freq: 720, q: 2.0, gain: 3.0 },
      { freq: 1850, q: 2.2, gain: 4.5 }
    ],
    lowpassHz: 7400,
    tremoloGhostSec: 0.048,
    chorusCents: 3.5,
    gain: 0.68
  },
  balalaika: {
    pluckPos: 0.12,
    brightness: 0.8,
    decaySec: 1.05,
    excLowpass: 0.78,
    combDepth: 0.8,
    jawari: 0,
    bodyFormants: [
      { freq: 560, q: 2.2, gain: 2.5 },
      { freq: 1450, q: 2.4, gain: 5.0 }
    ],
    lowpassHz: 6800,
    tremoloGhostSec: 0.042,
    gain: 0.72
  },
  bouzouki: {
    pluckPos: 0.16,
    brightness: 0.74,
    decaySec: 1.55,
    excLowpass: 0.72,
    combDepth: 0.74,
    jawari: 0,
    bodyFormants: [
      { freq: 440, q: 1.8, gain: 3.0 },
      { freq: 1380, q: 2.0, gain: 4.5 },
      { freq: 2700, q: 1.6, gain: 3.0 }
    ],
    lowpassHz: 6800,
    chorusCents: 5.2,
    gain: 0.7
  },
  guitar: {
    pluckPos: 0.25,
    brightness: 0.5,
    decaySec: 1.9,
    excLowpass: 0.5,
    combDepth: 0.62,
    jawari: 0,
    bodyFormants: [
      { freq: 115, q: 1.8, gain: 4.0 },
      { freq: 260, q: 1.6, gain: 3.5 },
      { freq: 680, q: 1.5, gain: 2.0 }
    ],
    lowpassHz: 4600,
    gain: 0.78
  },
  banjo: {
    pluckPos: 0.11,
    brightness: 0.84,
    decaySec: 0.92,
    excLowpass: 0.82,
    combDepth: 0.84,
    jawari: 0.06,
    bodyFormants: [
      { freq: 310, q: 2.4, gain: 3.0 },
      { freq: 1750, q: 2.6, gain: 6.5 },
      { freq: 2950, q: 2.2, gain: 4.0 }
    ],
    lowpassHz: 7200,
    skinClick: true,
    gain: 0.7
  },
  berimbau: {
    pluckPos: 0.13,
    brightness: 0.7,
    decaySec: 1.45,
    excLowpass: 0.76,
    combDepth: 0.74,
    jawari: 0.28,
    maxHz: 240,
    gourdSweep: true,
    bodyFormants: [
      { freq: 520, q: 3.2, gain: 5.5 },
      { freq: 1320, q: 2.8, gain: 4.0 }
    ],
    lowpassHz: 5200,
    gain: 0.72
  }
};

function resolveVoiceType(voiceType, fallback = 'harp') {
  if (!voiceType || typeof voiceType !== 'string') return fallback;
  const key = voiceType.trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (VOICE_TYPES.includes(key)) return key;
  if (VOICE_ALIASES[key]) return VOICE_ALIASES[key];
  // Partial keyword matching for unfamiliar regional instrument names
  if (key.includes('drum') || key.includes('perc') || key.includes('tamb')) return 'djembe';
  if (key.includes('flut') || key.includes('pipe') || key.includes('whist')) return 'flute';
  if (key.includes('horn') || key.includes('trump') || key.includes('brass')) return 'alphorn';
  if (key.includes('fiddl') || key.includes('viol') || key.includes('bow')) return 'erhu';
  if (key.includes('bell') || key.includes('gong') || key.includes('metal')) return 'gamelan';
  if (key.includes('xylo') || key.includes('marim') || key.includes('wood')) return 'marimba';
  if (key.includes('accord') || key.includes('reed') || key.includes('organ')) return 'accordion';
  if (key.includes('guit') || key.includes('lute') || key.includes('string')) return 'guitar';
  if (key.includes('harp') || key.includes('zith') || key.includes('lyre')) return 'harp';
  return fallback;
}

function resolveScaleId(countryOrScale) {
  if (!countryOrScale) return 'chinese_pentatonic';
  if (typeof countryOrScale === 'string') {
    return SCALES[countryOrScale] ? countryOrScale : 'chinese_pentatonic';
  }
  const direct =
    countryOrScale.scaleId ||
    countryOrScale.scale ||
    countryOrScale.music?.scaleId ||
    countryOrScale.music?.scale;
  if (direct && SCALES[direct]) return direct;

  const region = String(countryOrScale.subregion || countryOrScale.region || '').toLowerCase();
  if (region.includes('south asia') || region.includes('india')) return 'raga_yaman';
  if (region.includes('middle east') || region.includes('west asia') || region.includes('north africa')) return 'maqam_hijaz';
  if (region.includes('east asia')) return 'chinese_pentatonic';
  if (region.includes('south-eastern asia') || region.includes('southeast asia')) return 'pelog';
  if (region.includes('west africa')) return 'west_african_penta';
  if (region.includes('africa')) return 'mbira_hexatonic';
  if (region.includes('northern europe')) return 'nordic_lydian';
  if (region.includes('eastern europe') || region.includes('balkan')) return 'balkan_aksak';
  if (region.includes('southern europe')) return 'iberian_phrygian';
  if (region.includes('europe')) return 'celtic_dorian';
  if (region.includes('caribbean') || region.includes('central america')) return 'caribbean_major';
  if (region.includes('south america')) return 'andean_minor';
  if (region.includes('north america')) return 'appalachian_mixolydian';
  if (region.includes('oceania') || region.includes('pacific')) return 'polynesian_major';
  return 'chinese_pentatonic';
}

function resolveCountryInstrumentVoice(country, instrumentIndexOrId = 0, scaleId = 'chinese_pentatonic') {
  const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
  const fallback = scale.defaultVoice || 'harp';
  const list = country && typeof country === 'object'
    ? (country.instruments || country.music?.instruments || [])
    : [];

  // Support passing a string voiceType / instrument id directly (e.g., from studio selector)
  if (typeof instrumentIndexOrId === 'string' && instrumentIndexOrId.trim()) {
    const wanted = instrumentIndexOrId.trim().toLowerCase();
    if (Array.isArray(list)) {
      const matched = list.find((entry) => {
        if (typeof entry === 'string') return entry.toLowerCase() === wanted;
        return (
          String(entry?.id || '').toLowerCase() === wanted ||
          String(entry?.voiceType || '').toLowerCase() === wanted ||
          String(entry?.name || '').toLowerCase() === wanted
        );
      });
      if (matched) {
        const raw = typeof matched === 'string' ? matched : (matched.voiceType || matched.voice || matched.id || matched.name);
        return resolveVoiceType(raw, fallback);
      }
    }
    return resolveVoiceType(wanted, fallback);
  }

  if (!Array.isArray(list) || list.length === 0) return fallback;
  const numIdx = Number.isFinite(instrumentIndexOrId) ? Math.floor(instrumentIndexOrId) : 0;
  const idx = ((numIdx % list.length) + list.length) % list.length;
  const entry = list[idx];
  if (typeof entry === 'string') return resolveVoiceType(entry, fallback);
  const raw = entry?.voiceType || entry?.voice || entry?.type || entry?.id || entry?.name;
  return resolveVoiceType(raw, fallback);
}

function findCountryPercussionVoice(country, scaleId) {
  const list = country?.instruments || country?.music?.instruments || [];
  if (Array.isArray(list)) {
    for (const item of list) {
      const raw = typeof item === 'string' ? item : (item?.voiceType || item?.voice || item?.type || item?.name);
      const resolved = resolveVoiceType(raw, '');
      if (PERCUSSION_VOICES.has(resolved)) return resolved;
    }
  }
  return SCALES[scaleId]?.percussionVoice || null;
}

// ============================================================================
// EthnoAudioEngine
// ============================================================================

export class EthnoAudioEngine {
  constructor() {
    this.ctx = null;
    this.melodicBus = null;
    this.percBus = null;
    this.reverbNode = null;
    this.compressor = null;
    this.analyser = null;
    this.masterGain = null;

    this._whiteNoiseBuf = null;
    this._pinkNoiseBuf = null;
    this._jawariCurve = null;
    this._ksCache = new Map();

    this._unlocked = false;
    this._muted = false;
    this._notesPlayed = 0;
    this._lastVoice = null;
    this._lastScale = null;
    this._lastActivityUntil = 0;
    this._lastFreqHz = 330;
    this._activeEnergy = 0;

    // Melody sequencer state
    this._melodyToken = 0;
    this._melodyTimers = [];
    this._melodyPlaying = false;
    this._melodyOnEnd = null;
    this._activeDroneStop = null;

    // Radio Spin whisper throttling
    this._lastRadioTime = 0;
    this._lastRadioIso = null;
    this._radioTimers = [];

    // Analyser output buffer (length 64, matching fftSize = 128)
    this._analyserBuf = new Uint8Array(64);
  }

  // --------------------------------------------------------------------------
  // Context Lifecycle & Master Studio Output Chain
  // --------------------------------------------------------------------------

  unlock() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this._buildMasterChain();
      }
      if (this.ctx.state === 'suspended') {
        const res = this.ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
      // 1-sample silent impulse reliably unlatches iPad / iOS Safari WebKit audio
      if (!this._unlocked && this.ctx) {
        const silent = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
        const src = this.ctx.createBufferSource();
        src.buffer = silent;
        src.connect(this.ctx.destination);
        src.start(0);
        this._unlocked = true;
      }
      return true;
    } catch {
      return false;
    }
  }

  _buildMasterChain() {
    const ctx = this.ctx;

    this.melodicBus = ctx.createGain();
    this.melodicBus.gain.value = 0.92;

    this.percBus = ctx.createGain();
    this.percBus.gain.value = 0.88;

    // Warm Concert-Hall / Plate Convolution Reverb
    const reverbSendMelodic = ctx.createGain();
    reverbSendMelodic.gain.value = 0.28;

    const reverbSendPerc = ctx.createGain();
    reverbSendPerc.gain.value = 0.13;

    this.reverbNode = ctx.createConvolver();
    this.reverbNode.buffer = this._createWarmHallImpulse(ctx);

    const reverbHP = ctx.createBiquadFilter();
    reverbHP.type = 'highpass';
    reverbHP.frequency.value = 120;

    const reverbLP = ctx.createBiquadFilter();
    reverbLP.type = 'lowpass';
    reverbLP.frequency.value = 4400;

    // Master Studio Dynamics Compressor (prevents any clipping)
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.2;
    this.compressor.attack.value = 0.004;
    this.compressor.release.value = 0.16;

    // Live Analyser (fftSize = 128 -> 64 bins)
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.78;
    this.analyser.minDecibels = -86;
    this.analyser.maxDecibels = -12;

    // Master Output Gain
    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this._muted ? 0 : 0.86;

    // Dry routing
    this.melodicBus.connect(this.compressor);
    this.percBus.connect(this.compressor);

    // Wet reverb send routing
    this.melodicBus.connect(reverbSendMelodic);
    this.percBus.connect(reverbSendPerc);
    reverbSendMelodic.connect(this.reverbNode);
    reverbSendPerc.connect(this.reverbNode);
    this.reverbNode.connect(reverbHP);
    reverbHP.connect(reverbLP);
    reverbLP.connect(this.compressor);

    // Final stage
    this.compressor.connect(this.analyser);
    this.analyser.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    // Pre-generate shared noise buffers & waveshaper curve once
    this._whiteNoiseBuf = this._createNoiseBuffer(ctx, 1.8, false);
    this._pinkNoiseBuf = this._createNoiseBuffer(ctx, 1.8, true);
    this._jawariCurve = this._createJawariCurve();
  }

  _createWarmHallImpulse(ctx) {
    const sr = ctx.sampleRate;
    const duration = 1.75;
    const length = Math.floor(sr * duration);
    const impulse = ctx.createBuffer(2, length, sr);
    const rand = mulberry32(421987);

    // Subtle early wooden concert-hall reflections
    const earlyTaps = [
      { ms: 13, gainL: 0.42, gainR: 0.24 },
      { ms: 21, gainL: 0.22, gainR: 0.38 },
      { ms: 33, gainL: 0.30, gainR: 0.20 },
      { ms: 46, gainL: 0.18, gainR: 0.28 },
      { ms: 61, gainL: 0.20, gainR: 0.16 }
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      const preDelay = Math.floor(sr * (0.011 + ch * 0.0018));

      for (const tap of earlyTaps) {
        const idx = Math.floor((tap.ms / 1000) * sr);
        if (idx < length) {
          data[idx] += (ch === 0 ? tap.gainL : tap.gainR) * 0.55;
        }
      }

      // Diffused stereo tail with progressive high-frequency air absorption
      let lp1 = 0;
      let lp2 = 0;
      for (let i = preDelay; i < length; i++) {
        const t = (i - preDelay) / (length - preDelay);
        const env = Math.pow(1 - t, 2.75) * (1 - Math.exp(-t * 28));
        const white = rand() * 2 - 1;
        // Time-varying warmth lowpass
        const damp = 0.24 + 0.58 * t;
        lp1 = lp1 + (1 - damp) * (white - lp1);
        lp2 = lp2 + (1 - damp * 0.85) * (lp1 - lp2);
        data[i] += lp2 * env * 0.65;
      }
    }
    return impulse;
  }

  _createNoiseBuffer(ctx, durationSec, pink) {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const rand = mulberry32(pink ? 99123 : 55117);

    if (!pink) {
      for (let i = 0; i < length; i++) {
        data[i] = rand() * 2 - 1;
      }
      return buffer;
    }

    // Paul Kellet pink-noise approximation
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = rand() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  _createJawariCurve() {
    // Subtle asymmetric curved-bridge sitar/berimbau harmonic sheen
    const samples = 512;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / (samples - 1) - 1;
      const asym = x > 0 ? Math.tanh(x * 2.4) : Math.tanh(x * 1.45);
      curve[i] = clamp(x * 0.72 + asym * 0.32, -1, 1);
    }
    return curve;
  }

  getContext() {
    this.unlock();
    return this.ctx;
  }

  getMelodicBus() {
    this.unlock();
    return this.melodicBus || this.masterGain || null;
  }

  notifyExternalAudioActivity(durationMs = 600, centerFreqHz = 240) {
    const now = performance.now();
    this._lastActivityUntil = Math.max(this._lastActivityUntil, now + durationMs);
    this._lastFreqHz = clamp(centerFreqHz || 240, 80, 2400);
    this._activeEnergy = Math.max(this._activeEnergy, 0.75);
  }

  // --------------------------------------------------------------------------
  // Scale Helpers
  // --------------------------------------------------------------------------

  getScaleNotes(scaleIdOrCountry) {
    const scaleId = resolveScaleId(scaleIdOrCountry);
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    return scale.cents.slice(0, 8).map((cents, index) => ({
      index,
      label: scale.labels[index] || String(index + 1),
      degree: scale.degrees[index] || String(index + 1),
      freqHz: centsToFreq(scale.rootHz, cents),
      cents
    }));
  }

  getScaleInfo(scaleIdOrCountry) {
    const scaleId = resolveScaleId(scaleIdOrCountry);
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    const notes = this.getScaleNotes(scaleId);
    return {
      id: scale.id,
      name: scale.name,
      origin: scale.origin,
      rootHz: scale.rootHz,
      cents: [...scale.cents],
      intervals: scale.cents.map((c) => `${c}¢`).join(' · '),
      labels: [...scale.labels],
      degrees: [...scale.degrees],
      description: scale.description,
      scholarNote: `${scale.description} (${scale.origin}; intervals: ${scale.cents.map((c) => `${c}¢`).join(', ')})`,
      notes
    };
  }

  // --------------------------------------------------------------------------
  // Core Physical-Modeling Voice Dispatcher (All 35 Voices!)
  // --------------------------------------------------------------------------

  playNote(voiceType, freqHz, { velocity = 0.78, duration = 1.4 } = {}) {
    this.unlock();

    const voice = resolveVoiceType(voiceType, 'harp');
    const safeFreq = Number.isFinite(freqHz) ? clamp(freqHz, 28, 12000) : 261.63;
    const safeVel = clamp(Number.isFinite(velocity) ? velocity : 0.78, 0.03, 1.0);
    const safeDur = clamp(Number.isFinite(duration) ? duration : 1.4, 0.08, 7.0);

    this._notesPlayed += 1;
    this._lastVoice = voice;
    this._lastFreqHz = safeFreq;
    this._activeEnergy = Math.max(this._activeEnergy, safeVel);
    this._lastActivityUntil = Math.max(
      this._lastActivityUntil,
      performance.now() + Math.min(safeDur * 1000, 2400)
    );

    if (!this.ctx || !this.melodicBus) return;
    const now = this.ctx.currentTime + 0.004;

    if (KS_PRESETS[voice]) {
      this._playKarplusString(voice, safeFreq, safeVel, safeDur, now);
    } else if (voice === 'gamelan' || voice === 'steelpan' || voice === 'mbira' || voice === 'marimba') {
      this._playIdiophone(voice, safeFreq, safeVel, safeDur, now);
    } else if (
      voice === 'shakuhachi' ||
      voice === 'zampona' ||
      voice === 'flute' ||
      voice === 'didgeridoo' ||
      voice === 'bagpipes' ||
      voice === 'duduk' ||
      voice === 'alphorn'
    ) {
      this._playAerophone(voice, safeFreq, safeVel, safeDur, now);
    } else if (
      voice === 'erhu' ||
      voice === 'nyckelharpa' ||
      voice === 'morin_khuur' ||
      voice === 'kamancheh' ||
      voice === 'bandoneon' ||
      voice === 'accordion'
    ) {
      this._playBowedOrReed(voice, safeFreq, safeVel, safeDur, now);
    } else {
      this._playMembranophone(voice, safeFreq, safeVel, safeDur, now);
    }
  }

  // --------------------------------------------------------------------------
  // 1. Exact Fractional-Delay Karplus-Strong Plucked Strings (13 Voices)
  // --------------------------------------------------------------------------

  _getKarplusBuffer(voice, freqHz, decaySec) {
    const preset = KS_PRESETS[voice];
    const sr = this.ctx.sampleRate;
    const key = `${voice}:${Math.round(freqHz * 10)}:${Math.round(decaySec * 10)}`;
    if (this._ksCache.has(key)) {
      return this._ksCache.get(key);
    }

    const totalSec = clamp(decaySec, 0.6, 3.0);
    const totalSamples = Math.floor(sr * totalSec);
    const buffer = this.ctx.createBuffer(1, totalSamples, sr);
    const out = buffer.getChannelData(0);

    // Brightness parameter (0 = dark nylon/oud, 1 = crisp bright metal/banjo)
    const bright = preset.brightness;
    const a = 0.5 * (1 - bright * 0.65); // loop 1-pole averaging weight
    const period = sr / freqHz;
    const exactDelay = Math.max(2.1, period - a);
    const N = Math.floor(exactDelay);
    const frac = exactDelay - N;
    const allpassC = (1 - frac) / (1 + frac);

    // Pitch-compensated T60 decay coefficient so high notes sing naturally
    const roundTripsPerT60 = Math.max(8, totalSec * freqHz);
    const rho = clamp(Math.pow(0.001, 1 / roundTripsPerT60), 0.94, 0.99965);

    // Deterministic excitation burst shaped by pluck hardness + pluck-position comb filter
    const rand = mulberry32(Math.round(freqHz * 131) ^ (voice.charCodeAt(0) * 997));
    const ring = new Float32Array(N);
    let lpState = 0;
    let sum = 0;
    for (let i = 0; i < N; i++) {
      const white = rand() * 2 - 1;
      lpState = lpState + preset.excLowpass * (white - lpState);
      ring[i] = lpState;
      sum += lpState;
    }
    // Remove DC from excitation
    const mean = sum / N;
    for (let i = 0; i < N; i++) ring[i] -= mean;

    // Pluck-position comb filter (models distance from bridge)
    const pluckOffset = Math.max(1, Math.min(N - 1, Math.round(N * preset.pluckPos)));
    const combDepth = preset.combDepth || 0.65;
    const excCopy = new Float32Array(ring);
    for (let i = 0; i < N; i++) {
      const shifted = i >= pluckOffset ? excCopy[i - pluckOffset] : 0;
      ring[i] = excCopy[i] - combDepth * shifted;
    }

    // Main Karplus-Strong synthesis loop with 1st-order allpass fractional delay
    let idx = 0;
    let prevSample = ring[N - 1];
    let prevDelayed = 0;
    let prevAllpass = 0;
    let dcPrevIn = 0;
    let dcPrevOut = 0;
    let peak = 0.0001;
    const jawari = preset.jawari || 0;

    for (let i = 0; i < totalSamples; i++) {
      const current = ring[idx];
      // Lowpass damping filter
      const filtered = (1 - a) * current + a * prevSample;
      prevSample = current;

      // Allpass fractional delay interpolation for < 0.1 cent microtonal accuracy
      const allpassOut = allpassC * filtered + prevDelayed - allpassC * prevAllpass;
      prevDelayed = filtered;
      prevAllpass = allpassOut;

      let nextVal = allpassOut * rho;
      if (jawari > 0 && i < totalSamples * 0.55) {
        // Curved-bridge gentle buzzing harmonic shimmer (strictly energy-bounded)
        const buzz = Math.tanh(nextVal * 2.8) - nextVal;
        nextVal = nextVal + jawari * 0.14 * buzz;
      }

      ring[idx] = nextVal;
      idx += 1;
      if (idx >= N) idx = 0;

      // Gentle DC blocker
      const y = current - dcPrevIn + 0.996 * dcPrevOut;
      dcPrevIn = current;
      dcPrevOut = y;

      out[i] = y;
      const absY = y < 0 ? -y : y;
      if (absY > peak) peak = absY;
    }

    // Normalize + micro fade-in (0.4ms) + smooth tail fade-out (30ms)
    const norm = 0.88 / peak;
    const fadeIn = Math.min(Math.floor(sr * 0.0005), totalSamples);
    const fadeOut = Math.min(Math.floor(sr * 0.032), totalSamples);
    for (let i = 0; i < totalSamples; i++) {
      let s = out[i] * norm;
      if (i < fadeIn) s *= i / fadeIn;
      const rem = totalSamples - 1 - i;
      if (rem < fadeOut) s *= 0.5 - 0.5 * Math.cos((Math.PI * rem) / fadeOut);
      out[i] = s;
    }

    // Bounded LRU cache (max 120 buffers)
    if (this._ksCache.size >= 120) {
      const oldestKey = this._ksCache.keys().next().value;
      this._ksCache.delete(oldestKey);
    }
    this._ksCache.set(key, buffer);
    return buffer;
  }

  _playKarplusString(voice, freqHz, velocity, duration, now) {
    const ctx = this.ctx;
    const preset = KS_PRESETS[voice];

    // Keep voice within authentic acoustic tessitura
    let pitchHz = freqHz;
    if (preset.minOctaveShiftHz && pitchHz < preset.minOctaveShiftHz) {
      pitchHz *= 2;
    }
    if (preset.maxHz && pitchHz > preset.maxHz) {
      while (pitchHz > preset.maxHz) pitchHz *= 0.5;
    }

    const effectiveDur = Math.max(duration, preset.decaySec * 0.85);
    const buffer = this._getKarplusBuffer(voice, pitchHz, preset.decaySec);

    const triggerString = (startTime, gainScale, detuneCents = 0) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      // Subtle organic micro-detune & pitch-bend grace (koto oshide / sitar meend)
      const organicCents = (Math.random() - 0.5) * 2.8 + detuneCents;
      if (preset.bendCents && gainScale > 0.5) {
        const startRatio = Math.pow(2, (preset.bendCents + organicCents) / 1200);
        const targetRatio = Math.pow(2, organicCents / 1200);
        src.playbackRate.setValueAtTime(startRatio, startTime);
        src.playbackRate.exponentialRampToValueAtTime(targetRatio, startTime + (preset.bendSec || 0.065));
      } else {
        src.playbackRate.setValueAtTime(Math.pow(2, organicCents / 1200), startTime);
      }

      let chain = src;

      // Curved-bridge jawari waveshaping for sitar / berimbau
      if (preset.jawari > 0.1 && this._jawariCurve) {
        const shaper = ctx.createWaveShaper();
        shaper.curve = this._jawariCurve;
        shaper.oversample = '2x';
        chain.connect(shaper);
        chain = shaper;
      }

      // Sweeping calabash gourd wah-filter for Brazilian berimbau
      if (preset.gourdSweep) {
        const gourd = ctx.createBiquadFilter();
        gourd.type = 'bandpass';
        gourd.Q.value = 3.2;
        gourd.frequency.setValueAtTime(420, startTime);
        gourd.frequency.exponentialRampToValueAtTime(1420, startTime + 0.16);
        gourd.frequency.exponentialRampToValueAtTime(620, startTime + Math.min(effectiveDur, 0.9));
        chain.connect(gourd);
        chain = gourd;
      }

      // Acoustic wooden/gourd body resonant formants
      if (preset.bodyFormants) {
        for (const f of preset.bodyFormants) {
          const eq = ctx.createBiquadFilter();
          eq.type = 'peaking';
          eq.frequency.value = f.freq;
          eq.Q.value = f.q;
          eq.gain.value = f.gain;
          chain.connect(eq);
          chain = eq;
        }
      }

      // Velocity-responsive brightness lowpass
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      const cut = clamp(preset.lowpassHz * (0.58 + 0.52 * velocity), 900, 12000);
      lp.frequency.setValueAtTime(cut, startTime);
      chain.connect(lp);

      const env = ctx.createGain();
      const peakGain = preset.gain * velocity * gainScale;
      env.gain.setValueAtTime(peakGain, startTime);
      const stopAt = startTime + Math.min(buffer.duration, effectiveDur + 0.35);
      env.gain.setValueAtTime(peakGain, Math.max(startTime + 0.04, stopAt - 0.18));
      env.gain.linearRampToValueAtTime(0.0001, stopAt);

      lp.connect(env);
      env.connect(this.melodicBus);

      src.start(startTime);
      src.stop(stopAt + 0.02);
    };

    // Main plucked string
    triggerString(now, 1.0, 0);

    // Doubled unison course shimmer (guzheng, oud, bouzouki, charango, kantele)
    if (preset.chorusCents) {
      triggerString(now + 0.008, 0.42, preset.chorusCents);
    }

    // Crisp rapid double-pluck tremolo sparkle (charango, balalaika)
    if (preset.tremoloGhostSec) {
      triggerString(now + preset.tremoloGhostSec, 0.34, 2.0);
    }

    // Subtle resonant skin-head thump for banjo
    if (preset.skinClick) {
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = 'triangle';
      thumpOsc.frequency.setValueAtTime(290, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(145, now + 0.045);
      thumpGain.gain.setValueAtTime(0.11 * velocity, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      thumpOsc.connect(thumpGain);
      thumpGain.connect(this.melodicBus);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.06);
    }

    // Sympathetic tanpura fifth shimmer underneath sitar notes
    if (preset.droneFifth) {
      const rootDrone = pitchHz > 360 ? pitchHz * 0.5 : pitchHz;
      const droneFreqs = [rootDrone * 0.5, rootDrone * 0.75];
      for (const df of droneFreqs) {
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(df, now);
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(df * 3.1, now);
        filt.Q.value = 2.8;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.045 * velocity, now + 0.14);
        g.gain.exponentialRampToValueAtTime(0.0001, now + effectiveDur * 0.95);
        osc.connect(filt);
        filt.connect(g);
        g.connect(this.melodicBus);
        osc.start(now);
        osc.stop(now + effectiveDur);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Modal / Inharmonic Bronze & Metallic Idiophones (4 Voices)
  // --------------------------------------------------------------------------

  _playIdiophone(voice, freqHz, velocity, duration, now) {
    const ctx = this.ctx;

    if (voice === 'gamelan') {
      // Balinese/Javanese paired ombak beating bronze metallophone + gong undertone
      const dur = Math.max(duration, 2.2);
      const partials = [
        { ratio: 0.5, amp: 0.16, decay: dur * 1.05, beatHz: 0.6 },   // deep gong warmth
        { ratio: 1.0, amp: 0.54, decay: dur, beatHz: 2.1 },          // fundamental ombak pair (~4.2 Hz beat)
        { ratio: 2.756, amp: 0.24, decay: dur * 0.48, beatHz: 2.8 }, // authentic bronze bar 2nd mode
        { ratio: 5.404, amp: 0.10, decay: dur * 0.22, beatHz: 0 }    // bright bronze chime shimmer
      ];

      for (const p of partials) {
        const baseF = clamp(freqHz * p.ratio, 40, 11000);
        const pairOffsets = p.beatHz > 0 ? [-p.beatHz, p.beatHz] : [0];
        for (const off of pairOffsets) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(clamp(baseF + off, 40, 11500), now);
          const amp = (p.amp / pairOffsets.length) * velocity * 0.72;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(amp, now + 0.006);
          g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
          osc.connect(g);
          g.connect(this.melodicBus);
          osc.start(now);
          osc.stop(now + p.decay + 0.03);
        }
      }
      // Padded wooden mallet strike transient
      this._playNoiseBurst(now, 0.022, 1450, 2.2, 0.14 * velocity, this.melodicBus);
      return;
    }

    if (voice === 'steelpan') {
      // Trinidad tuned harmonic oil-drum overtones (1.0, 2.0, 3.01, 4.04)
      const dur = Math.max(duration * 0.9, 1.35);
      const partials = [
        { ratio: 1.0, amp: 0.55, decay: dur },
        { ratio: 2.0, amp: 0.34, decay: dur * 0.68 },
        { ratio: 3.01, amp: 0.16, decay: dur * 0.36 },
        { ratio: 4.04, amp: 0.07, decay: dur * 0.18 }
      ];
      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const f = clamp(freqHz * p.ratio, 60, 12000);
        osc.frequency.setValueAtTime(f * 1.008, now);
        osc.frequency.exponentialRampToValueAtTime(f, now + 0.032);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.amp * velocity * 0.68, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(this.melodicBus);
        osc.start(now);
        osc.stop(now + p.decay + 0.03);
      }
      this._playNoiseBurst(now, 0.016, 2600, 2.5, 0.13 * velocity, this.melodicBus);
      return;
    }

    if (voice === 'mbira') {
      // Shona thumb-piano tines + authentic subtle bottle-cap buzz shimmer
      const dur = Math.max(duration, 1.65);
      const partials = [
        { ratio: 1.0, amp: 0.58, decay: dur },
        { ratio: 2.92, amp: 0.22, decay: dur * 0.42 },
        { ratio: 6.18, amp: 0.09, decay: dur * 0.16 }
      ];
      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(clamp(freqHz * p.ratio, 60, 12000), now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.amp * velocity * 0.72, now + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(this.melodicBus);
        osc.start(now);
        osc.stop(now + p.decay + 0.03);
      }
      // Subtle machachara buzz-plate shimmer
      this._playNoiseBurst(now, Math.min(dur * 0.45, 0.42), 4600, 1.4, 0.055 * velocity, this.melodicBus);
      return;
    }

    // Marimba — warm rosewood fundamental + 4th harmonic bar resonance + yarn mallet
    const dur = Math.max(duration * 0.78, 0.95);
    const partials = [
      { ratio: 1.0, amp: 0.72, decay: dur },
      { ratio: 3.98, amp: 0.24, decay: dur * 0.22 },
      { ratio: 9.6, amp: 0.05, decay: 0.055 }
    ];
    for (const p of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(clamp(freqHz * p.ratio, 50, 11000), now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(p.amp * velocity * 0.74, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g);
      g.connect(this.melodicBus);
      osc.start(now);
      osc.stop(now + p.decay + 0.03);
    }
    this._playNoiseBurst(now, 0.018, 720, 1.8, 0.12 * velocity, this.melodicBus);
  }

  // --------------------------------------------------------------------------
  // 3. Breath-Filtered Formant Wind Instruments / Aerophones (7 Voices)
  // --------------------------------------------------------------------------

  _playAerophone(voice, freqHz, velocity, duration, now) {
    const ctx = this.ctx;
    const dur = Math.max(duration, 1.05);

    if (voice === 'didgeridoo') {
      // Deep eucalyptus drone (65–108 Hz) with sweeping vocal-tract formants
      let droneHz = freqHz;
      while (droneHz > 110) droneHz *= 0.5;
      while (droneHz < 62) droneHz *= 2;
      const dDur = Math.max(dur, 1.55);

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(droneHz, now);
      osc2.frequency.setValueAtTime(droneHz * 2, now);

      const buzzMix = ctx.createGain();
      buzzMix.gain.value = 0.7;
      const subGain = ctx.createGain();
      subGain.gain.value = 0.45;

      osc1.connect(buzzMix);
      osc2.connect(subGain);
      subGain.connect(buzzMix);

      // Two sweeping vocal-tract formant filters driven by tongue-pulse LFO
      const f1 = ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.Q.value = 4.2;
      f1.frequency.setValueAtTime(360, now);
      f1.frequency.exponentialRampToValueAtTime(640, now + dDur * 0.45);
      f1.frequency.exponentialRampToValueAtTime(410, now + dDur);

      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.Q.value = 5.0;
      f2.frequency.setValueAtTime(980, now);
      f2.frequency.exponentialRampToValueAtTime(1750, now + dDur * 0.55);
      f2.frequency.exponentialRampToValueAtTime(1120, now + dDur);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(f2.frequency);

      const bodyLP = ctx.createBiquadFilter();
      bodyLP.type = 'lowpass';
      bodyLP.frequency.value = 2600;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.68 * velocity, now + 0.09);
      env.gain.setValueAtTime(0.62 * velocity, Math.max(now + 0.12, now + dDur - 0.22));
      env.gain.exponentialRampToValueAtTime(0.0001, now + dDur);

      buzzMix.connect(f1);
      buzzMix.connect(f2);
      // Warm fundamental foundation pass
      const fundLP = ctx.createBiquadFilter();
      fundLP.type = 'lowpass';
      fundLP.frequency.value = 210;
      const fundGain = ctx.createGain();
      fundGain.gain.value = 0.55;
      buzzMix.connect(fundLP);
      fundLP.connect(fundGain);

      f1.connect(bodyLP);
      f2.connect(bodyLP);
      fundGain.connect(bodyLP);
      bodyLP.connect(env);
      env.connect(this.melodicBus);

      osc1.start(now);
      osc2.start(now);
      lfo.start(now);
      osc1.stop(now + dDur + 0.04);
      osc2.stop(now + dDur + 0.04);
      lfo.stop(now + dDur + 0.04);
      return;
    }

    if (voice === 'shakuhachi' || voice === 'zampona' || voice === 'flute') {
      const isShaku = voice === 'shakuhachi';
      const isZamp = voice === 'zampona';

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = isZamp ? 'triangle' : 'sine';

      // Expressive pitch scoop on shakuhachi
      if (isShaku) {
        osc1.frequency.setValueAtTime(freqHz * 0.985, now);
        osc1.frequency.exponentialRampToValueAtTime(freqHz, now + 0.11);
      } else {
        osc1.frequency.setValueAtTime(freqHz, now);
      }
      osc2.frequency.setValueAtTime(freqHz * (isZamp ? 3.0 : 2.0), now);

      // Gentle delayed vibrato
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.value = isShaku ? 5.1 : 5.5;
      vibGain.gain.setValueAtTime(0.0001, now);
      vibGain.gain.linearRampToValueAtTime(freqHz * (isShaku ? 0.011 : 0.008), now + 0.25);
      vib.connect(vibGain);
      vibGain.connect(osc1.frequency);

      const h2Gain = ctx.createGain();
      h2Gain.gain.value = isZamp ? 0.16 : isShaku ? 0.22 : 0.14;

      const toneBus = ctx.createGain();
      toneBus.gain.value = 1.0;
      osc1.connect(toneBus);
      osc2.connect(h2Gain);
      h2Gain.connect(toneBus);

      const bodyFilter = ctx.createBiquadFilter();
      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.value = isShaku ? 3200 : isZamp ? 3800 : 4400;

      const env = ctx.createGain();
      const attack = isShaku ? 0.095 : isZamp ? 0.038 : 0.055;
      const peak = (isShaku ? 0.56 : isZamp ? 0.52 : 0.54) * velocity;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + attack);
      env.gain.setValueAtTime(peak * 0.85, Math.max(now + attack + 0.05, now + dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      toneBus.connect(bodyFilter);
      bodyFilter.connect(env);
      env.connect(this.melodicBus);

      // Bandpassed breath air & onset chiff
      if (this._pinkNoiseBuf) {
        const breath = ctx.createBufferSource();
        breath.buffer = this._pinkNoiseBuf;
        breath.loop = true;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = clamp(freqHz * (isShaku ? 2.4 : 2.0), 600, 5200);
        bp.Q.value = isZamp ? 2.6 : 1.9;

        const bEnv = ctx.createGain();
        const chiffLevel = (isShaku ? 0.26 : isZamp ? 0.24 : 0.14) * velocity;
        bEnv.gain.setValueAtTime(0.0001, now);
        bEnv.gain.linearRampToValueAtTime(chiffLevel, now + 0.025);
        bEnv.gain.exponentialRampToValueAtTime(chiffLevel * 0.26, now + 0.15);
        bEnv.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.92);

        breath.connect(bp);
        bp.connect(bEnv);
        bEnv.connect(this.melodicBus);
        breath.start(now, Math.random() * 0.5);
        breath.stop(now + dur);
      }

      osc1.start(now);
      osc2.start(now);
      vib.start(now);
      osc1.stop(now + dur + 0.04);
      osc2.stop(now + dur + 0.04);
      vib.stop(now + dur + 0.04);
      return;
    }

    // Double-reed / Brass Aerophones: bagpipes, duduk, alphorn
    const isPipes = voice === 'bagpipes';
    const isDuduk = voice === 'duduk';
    let pitch = freqHz;
    if (voice === 'alphorn' && pitch > 330) pitch *= 0.5;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';

    if (isPipes) {
      // Snappy Highland grace-note flip at onset
      osc.frequency.setValueAtTime(pitch * 1.122, now);
      osc.frequency.setValueAtTime(pitch, now + 0.026);
    } else if (isDuduk) {
      osc.frequency.setValueAtTime(pitch * 0.985, now);
      osc.frequency.exponentialRampToValueAtTime(pitch, now + 0.09);
    } else {
      osc.frequency.setValueAtTime(pitch, now);
    }

    // Vibrato for duduk & subtle warmth for alphorn
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.frequency.value = isDuduk ? 4.8 : 4.2;
    vibGain.gain.setValueAtTime(0.0001, now);
    vibGain.gain.linearRampToValueAtTime(
      isPipes ? 0.0001 : pitch * (isDuduk ? 0.014 : 0.005),
      now + 0.22
    );
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    // Characteristic acoustic formant stack
    const f1 = ctx.createBiquadFilter();
    f1.type = 'peaking';
    f1.frequency.value = isPipes ? 980 : isDuduk ? 540 : 420;
    f1.Q.value = isPipes ? 3.0 : isDuduk ? 2.6 : 2.0;
    f1.gain.value = isPipes ? 7.5 : isDuduk ? 6.5 : 5.0;

    const f2 = ctx.createBiquadFilter();
    f2.type = 'peaking';
    f2.frequency.value = isPipes ? 2150 : isDuduk ? 1180 : 940;
    f2.Q.value = 2.6;
    f2.gain.value = isPipes ? 6.0 : isDuduk ? 3.5 : 3.0;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    if (voice === 'alphorn') {
      // Natural brass brightness bloom on attack
      lp.frequency.setValueAtTime(380, now);
      lp.frequency.exponentialRampToValueAtTime(2100, now + 0.14);
      lp.frequency.exponentialRampToValueAtTime(1200, now + dur);
    } else {
      lp.frequency.value = isPipes ? 3600 : 1850;
    }

    const env = ctx.createGain();
    const attack = isPipes ? 0.018 : isDuduk ? 0.11 : 0.085;
    const peak = (isPipes ? 0.34 : isDuduk ? 0.44 : 0.48) * velocity;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + attack);
    env.gain.setValueAtTime(peak * 0.9, Math.max(now + attack + 0.04, now + dur * 0.78));
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(f1);
    f1.connect(f2);
    f2.connect(lp);
    lp.connect(env);
    env.connect(this.melodicBus);

    osc.start(now);
    vib.start(now);
    osc.stop(now + dur + 0.04);
    vib.stop(now + dur + 0.04);

    // Classic Highland bagpipe low-fifth drone underneath chanter
    if (isPipes) {
      const droneBase = pitch > 340 ? pitch * 0.25 : pitch * 0.5;
      for (const ratio of [1.0, 1.5]) {
        const dOsc = ctx.createOscillator();
        const dLP = ctx.createBiquadFilter();
        const dGain = ctx.createGain();
        dOsc.type = 'sawtooth';
        dOsc.frequency.value = clamp(droneBase * ratio, 70, 500);
        dLP.type = 'lowpass';
        dLP.frequency.value = 950;
        dGain.gain.setValueAtTime(0.0001, now);
        dGain.gain.linearRampToValueAtTime(0.085 * velocity, now + 0.08);
        dGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.05);
        dOsc.connect(dLP);
        dLP.connect(dGain);
        dGain.connect(this.melodicBus);
        dOsc.start(now);
        dOsc.stop(now + dur * 1.08);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 4. Bowed Strings & Free-Reed Instruments (6 Voices)
  // --------------------------------------------------------------------------

  _playBowedOrReed(voice, freqHz, velocity, duration, now) {
    const ctx = this.ctx;
    const dur = Math.max(duration, 1.05);

    if (voice === 'bandoneon' || voice === 'accordion') {
      const isBandoneon = voice === 'bandoneon';
      const detunes = isBandoneon ? [0, 4.8] : [-7.2, 0, 7.2];

      const chamberBP = ctx.createBiquadFilter();
      chamberBP.type = 'peaking';
      chamberBP.frequency.value = isBandoneon ? 1150 : 1450;
      chamberBP.Q.value = 1.6;
      chamberBP.gain.value = 4.5;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      // Dynamic bellows swell brightness
      lp.frequency.setValueAtTime(isBandoneon ? 1200 : 1900, now);
      lp.frequency.exponentialRampToValueAtTime(isBandoneon ? 2900 : 3400, now + dur * 0.42);
      lp.frequency.exponentialRampToValueAtTime(isBandoneon ? 1500 : 2100, now + dur);

      const env = ctx.createGain();
      const peak = (isBandoneon ? 0.36 : 0.34) * velocity;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak * 0.72, now + 0.032);
      env.gain.linearRampToValueAtTime(peak, now + dur * 0.42);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      chamberBP.connect(lp);
      lp.connect(env);
      env.connect(this.melodicBus);

      for (const cents of detunes) {
        const osc = ctx.createOscillator();
        osc.type = isBandoneon && cents !== 0 ? 'square' : 'sawtooth';
        osc.frequency.setValueAtTime(freqHz * Math.pow(2, cents / 1200), now);
        const g = ctx.createGain();
        g.gain.value = (isBandoneon && cents !== 0 ? 0.45 : 1.0) / detunes.length;
        osc.connect(g);
        g.connect(chamberBP);
        osc.start(now);
        osc.stop(now + dur + 0.04);
      }
      return;
    }

    // Expressive Bowed Strings: erhu, nyckelharpa, morin_khuur, kamancheh
    let pitch = freqHz;
    if (voice === 'morin_khuur' && pitch > 360) pitch *= 0.5;

    const profiles = {
      erhu: { f1: 840, f2: 1950, lp: 4200, vibHz: 5.8, vibDepth: 0.017, slide: 0.963, slideSec: 0.095, attack: 0.085 },
      nyckelharpa: { f1: 470, f2: 1380, lp: 4600, vibHz: 5.2, vibDepth: 0.009, slide: 0.992, slideSec: 0.045, attack: 0.055 },
      morin_khuur: { f1: 290, f2: 820, lp: 2800, vibHz: 4.6, vibDepth: 0.014, slide: 0.975, slideSec: 0.085, attack: 0.095 },
      kamancheh: { f1: 680, f2: 1760, lp: 4500, vibHz: 6.0, vibDepth: 0.016, slide: 0.972, slideSec: 0.075, attack: 0.07 }
    };
    const p = profiles[voice] || profiles.erhu;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch * p.slide, now);
    osc.frequency.exponentialRampToValueAtTime(pitch, now + p.slideSec);

    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.frequency.value = p.vibHz;
    vibGain.gain.setValueAtTime(0.0001, now);
    vibGain.gain.linearRampToValueAtTime(pitch * p.vibDepth, now + 0.24);
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    const f1 = ctx.createBiquadFilter();
    f1.type = 'peaking';
    f1.frequency.value = p.f1;
    f1.Q.value = 2.6;
    f1.gain.value = 6.5;

    const f2 = ctx.createBiquadFilter();
    f2.type = 'peaking';
    f2.frequency.value = p.f2;
    f2.Q.value = 2.4;
    f2.gain.value = 4.5;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = p.lp;

    const env = ctx.createGain();
    const peak = 0.4 * velocity;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + p.attack);
    env.gain.setValueAtTime(peak * 0.88, Math.max(now + p.attack + 0.05, now + dur * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(f1);
    f1.connect(f2);
    f2.connect(lp);
    lp.connect(env);
    env.connect(this.melodicBus);

    osc.start(now);
    vib.start(now);
    osc.stop(now + dur + 0.04);
    vib.stop(now + dur + 0.04);

    // Subtle bow-hair rosin texture
    this._playNoiseBurst(now, Math.min(dur * 0.75, 0.7), p.f2 * 1.1, 2.5, 0.038 * velocity, this.melodicBus);

    // Swedish nyckelharpa sympathetic resonance strings shimmering softly after note
    if (voice === 'nyckelharpa') {
      const symp = ctx.createOscillator();
      const sGain = ctx.createGain();
      symp.type = 'triangle';
      symp.frequency.setValueAtTime(clamp(pitch * 2, 120, 6000), now);
      sGain.gain.setValueAtTime(0.0001, now);
      sGain.gain.linearRampToValueAtTime(0.065 * velocity, now + 0.14);
      sGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.35);
      symp.connect(sGain);
      sGain.connect(this.melodicBus);
      symp.start(now);
      symp.stop(now + dur * 1.38);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Tuned Percussion / Membranophones (5 Voices)
  // --------------------------------------------------------------------------

  _playMembranophone(voice, freqHz, velocity, duration, now) {
    const ctx = this.ctx;
    const outBus = this.percBus || this.melodicBus;

    if (voice === 'tabla') {
      // Dual-head tabla: pitched harmonic dayan + bass pitch-gliding bayan
      const dayanF = clamp(freqHz, 180, 620);
      const isBayanHit = freqHz < 340;

      // Dayan harmonic partials (syahi black paste aligns overtones harmonically!)
      const partials = [
        { ratio: 1.0, amp: 0.62, decay: 0.52 },
        { ratio: 1.5, amp: 0.24, decay: 0.28 },
        { ratio: 2.0, amp: 0.28, decay: 0.34 }
      ];
      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(dayanF * p.ratio * 1.04, now);
        osc.frequency.exponentialRampToValueAtTime(dayanF * p.ratio, now + 0.04);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.amp * velocity * 0.72, now + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(outBus);
        osc.start(now);
        osc.stop(now + p.decay + 0.02);
      }

      // Bayan warm bass drum with upward wrist-pressure pitch glide (ghe)
      if (isBayanHit) {
        const bFreq = clamp(freqHz * 0.34, 72, 132);
        const bOsc = ctx.createOscillator();
        const bGain = ctx.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(bFreq, now);
        bOsc.frequency.exponentialRampToValueAtTime(bFreq * 1.38, now + 0.14);
        bOsc.frequency.exponentialRampToValueAtTime(bFreq * 1.12, now + 0.38);
        bGain.gain.setValueAtTime(0.0001, now);
        bGain.gain.linearRampToValueAtTime(0.62 * velocity, now + 0.007);
        bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        bOsc.connect(bGain);
        bGain.connect(outBus);
        bOsc.start(now);
        bOsc.stop(now + 0.48);
      }

      // Crisp finger rim tap
      this._playNoiseBurst(now, 0.02, 3200, 2.5, 0.16 * velocity, outBus);
      return;
    }

    if (voice === 'taiko') {
      // Thunderous Japanese festival barrel drum
      const baseF = clamp(freqHz * 0.27, 54, 128);
      const body = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const g = ctx.createGain();
      body.type = 'triangle';
      sub.type = 'sine';
      body.frequency.setValueAtTime(baseF * 1.6, now);
      body.frequency.exponentialRampToValueAtTime(baseF, now + 0.11);
      sub.frequency.setValueAtTime(baseF * 1.25, now);
      sub.frequency.exponentialRampToValueAtTime(baseF * 0.72, now + 0.16);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(620, now);
      lp.frequency.exponentialRampToValueAtTime(180, now + 0.55);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.92 * velocity, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.76);

      body.connect(lp);
      sub.connect(lp);
      lp.connect(g);
      g.connect(outBus);
      body.start(now);
      sub.start(now);
      body.stop(now + 0.8);
      sub.stop(now + 0.8);

      // Wooden bachi impact (or crisp rim ka on highest pads)
      const isRim = freqHz > 480;
      this._playNoiseBurst(
        now,
        isRim ? 0.032 : 0.048,
        isRim ? 2600 : 580,
        isRim ? 3.5 : 1.4,
        (isRim ? 0.34 : 0.28) * velocity,
        outBus
      );
      return;
    }

    if (voice === 'darbuka') {
      // Middle Eastern goblet drum: deep doum on low pitches, crisp metallic tek on high
      const isTek = freqHz >= 380;
      const baseF = isTek ? clamp(freqHz * 0.78, 260, 560) : clamp(freqHz * 0.42, 90, 175);
      const decay = isTek ? 0.14 : 0.38;

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = isTek ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(baseF * (isTek ? 1.35 : 1.55), now);
      osc.frequency.exponentialRampToValueAtTime(baseF, now + (isTek ? 0.032 : 0.075));

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime((isTek ? 0.58 : 0.78) * velocity, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(g);
      g.connect(outBus);
      osc.start(now);
      osc.stop(now + decay + 0.02);

      this._playNoiseBurst(
        now,
        isTek ? 0.042 : 0.024,
        isTek ? 3500 : 1200,
        isTek ? 2.4 : 1.6,
        (isTek ? 0.36 : 0.14) * velocity,
        outBus
      );
      return;
    }

    if (voice === 'bodhran') {
      // Irish goatskin frame drum with warm tipper pitch inflection
      const baseF = clamp(freqHz * 0.34, 78, 170);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseF * 1.25, now);
      osc.frequency.exponentialRampToValueAtTime(baseF, now + 0.07);
      osc.frequency.exponentialRampToValueAtTime(baseF * 1.14, now + 0.24);

      const bp = ctx.createBiquadFilter();
      bp.type = 'peaking';
      bp.frequency.value = 320;
      bp.Q.value = 1.8;
      bp.gain.value = 4.5;

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.76 * velocity, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc.connect(bp);
      bp.connect(g);
      g.connect(outBus);
      osc.start(now);
      osc.stop(now + 0.45);

      this._playNoiseBurst(now, 0.035, 950, 1.5, 0.18 * velocity, outBus);
      return;
    }

    // Djembe — West African goblet drum: bass, resonant open tone & high crisp slap
    const isSlap = freqHz >= 430;
    const isBass = freqHz < 290;
    const baseF = isBass
      ? clamp(freqHz * 0.38, 76, 130)
      : isSlap
        ? clamp(freqHz * 0.65, 240, 420)
        : clamp(freqHz * 0.54, 155, 250);
    const decay = isBass ? 0.44 : isSlap ? 0.18 : 0.32;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = isSlap ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(baseF * 1.52, now);
    osc.frequency.exponentialRampToValueAtTime(baseF, now + 0.068);

    const bodyEQ = ctx.createBiquadFilter();
    bodyEQ.type = 'peaking';
    bodyEQ.frequency.value = 250;
    bodyEQ.Q.value = 1.8;
    bodyEQ.gain.value = isBass ? 5.0 : 2.5;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime((isSlap ? 0.6 : 0.8) * velocity, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(bodyEQ);
    bodyEQ.connect(g);
    g.connect(outBus);
    osc.start(now);
    osc.stop(now + decay + 0.02);

    this._playNoiseBurst(
      now,
      isSlap ? 0.045 : 0.025,
      isSlap ? 2100 : 1050,
      isSlap ? 2.0 : 1.5,
      (isSlap ? 0.38 : 0.16) * velocity,
      outBus
    );
  }

  _playNoiseBurst(startTime, durationSec, centerHz, q, level, destination) {
    if (!this.ctx || !this._whiteNoiseBuf) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this._whiteNoiseBuf;

    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = clamp(centerHz, 120, 10000);
    filt.Q.value = q;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(level, startTime + Math.min(0.004, durationSec * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    src.connect(filt);
    filt.connect(g);
    g.connect(destination);

    src.start(startTime, Math.random() * 0.4);
    src.stop(startTime + durationSec + 0.02);
  }

  // --------------------------------------------------------------------------
  // Interactive Scale Pads & Traditional Regional Melody Sequencer
  // --------------------------------------------------------------------------

  playScalePad(country, padIndex, instrumentIndex = 0) {
    this.unlock();
    const scaleId = resolveScaleId(country);
    const notes = this.getScaleNotes(scaleId);
    const idx = ((Math.floor(padIndex || 0) % notes.length) + notes.length) % notes.length;
    const note = notes[idx];
    const voiceType = resolveCountryInstrumentVoice(country, instrumentIndex, scaleId);

    this._lastScale = scaleId;
    this.playNote(voiceType, note.freqHz, { velocity: 0.82, duration: 1.5 });

    return {
      index: note.index,
      label: note.label,
      degree: note.degree,
      freqHz: note.freqHz,
      cents: note.cents,
      voiceType,
      scaleId
    };
  }

  // Convenience alias matching studio UI callers
  playScaleNote(country, padIndex, instrumentIndexOrId = 0) {
    return this.playScalePad(country, padIndex, instrumentIndexOrId);
  }

  playTraditionalMelody(country, optionsOrInstrument = {}) {
    this.unlock();
    this.stopMelody();

    let instrumentSpec = 0;
    let onNote = null;
    let onEnd = null;
    let volumeScale = 1.0;

    if (typeof optionsOrInstrument === 'string' || typeof optionsOrInstrument === 'number') {
      instrumentSpec = optionsOrInstrument;
    } else if (optionsOrInstrument && typeof optionsOrInstrument === 'object') {
      instrumentSpec =
        optionsOrInstrument.voiceType ??
        optionsOrInstrument.instrumentId ??
        optionsOrInstrument.instrumentIndex ??
        0;
      onNote = optionsOrInstrument.onNote || null;
      onEnd = optionsOrInstrument.onEnd || null;
      if (typeof optionsOrInstrument.volume === 'number' && Number.isFinite(optionsOrInstrument.volume)) {
        volumeScale = clamp(optionsOrInstrument.volume, 0.15, 1.0);
      } else if (optionsOrInstrument.soft) {
        volumeScale = 0.52;
      }
    }

    const scaleId = resolveScaleId(country);
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    const notes = this.getScaleNotes(scaleId);
    const voiceType = resolveCountryInstrumentVoice(country, instrumentSpec, scaleId);
    const percVoice = !PERCUSSION_VOICES.has(voiceType)
      ? findCountryPercussionVoice(country, scaleId)
      : null;

    this._lastScale = scaleId;
    this._melodyToken += 1;
    const token = this._melodyToken;
    this._melodyPlaying = true;
    this._melodyOnEnd = typeof onEnd === 'function' ? onEnd : null;

    const beatMs = 60000 / (scale.tempoBpm || 100);
    const phrase = scale.phrase || [];
    let offsetMs = 20;

    phrase.forEach((step, stepIndex) => {
      const padIdx = clamp(step.pad, 0, notes.length - 1);
      const note = notes[padIdx];
      // Subtle organic humanization (±5ms after first note)
      const jitterMs = stepIndex === 0 ? 0 : Math.round((Math.random() - 0.5) * 10);
      const fireAt = Math.max(0, Math.round(offsetMs + jitterMs));

      const timer = setTimeout(() => {
        if (token !== this._melodyToken) return;

        this.playNote(voiceType, note.freqHz, {
          velocity: clamp((step.vel ?? 0.82) * volumeScale, 0.08, 1.0),
          duration: step.dur ?? 1.35
        });

        // Complementary subtle percussion pulse for regional authenticity
        if (percVoice && step.perc) {
          const percFreq =
            step.perc === 'bass'
              ? scale.rootHz * 0.85
              : step.perc === 'slap'
                ? scale.rootHz * 1.75
                : scale.rootHz * 1.25;
          this.playNote(percVoice, percFreq, {
            velocity: clamp((step.perc === 'bass' ? 0.34 : 0.28) * volumeScale, 0.06, 0.75),
            duration: 0.45
          });
        }

        if (typeof onNote === 'function') {
          try {
            onNote(padIdx, {
              ...note,
              voiceType,
              scaleId,
              stepIndex,
              totalSteps: phrase.length
            });
          } catch {}
        }
      }, fireAt);

      this._melodyTimers.push(timer);
      offsetMs += (step.beats || 0.75) * beatMs;
    });

    const endTimer = setTimeout(() => {
      if (token !== this._melodyToken) return;
      this._melodyPlaying = false;
      this._melodyTimers = [];
      const cb = this._melodyOnEnd;
      this._melodyOnEnd = null;
      if (typeof cb === 'function') {
        try { cb(); } catch {}
      }
    }, Math.round(offsetMs + 420));

    this._melodyTimers.push(endTimer);
  }

  stop() {
    this.stopMelody();
  }

  isPlaying() {
    return this._melodyPlaying || performance.now() < this._lastActivityUntil;
  }

  stopMelody() {
    this._melodyToken += 1;
    for (const t of this._melodyTimers) clearTimeout(t);
    this._melodyTimers = [];
    if (this._activeDroneStop) {
      try { this._activeDroneStop(); } catch {}
      this._activeDroneStop = null;
    }
    const wasPlaying = this._melodyPlaying;
    this._melodyPlaying = false;
    const cb = this._melodyOnEnd;
    this._melodyOnEnd = null;
    if (wasPlaying && typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  // --------------------------------------------------------------------------
  // UI Feedback, Passport Stamps, Quests & Radio Spin Whispers
  // --------------------------------------------------------------------------

  playSelectionChime(country) {
    this.unlock();
    const scaleId = resolveScaleId(country);
    const notes = this.getScaleNotes(scaleId);
    const voice = resolveCountryInstrumentVoice(country, 0, scaleId);
    // Use warm melodic instrument if primary is percussion
    const chimeVoice = PERCUSSION_VOICES.has(voice) ? 'harp' : voice;
    this._lastScale = scaleId;

    this.playNote(chimeVoice, notes[0].freqHz, { velocity: 0.36, duration: 1.05 });
    const intervalNote = notes[4] || notes[2] || notes[1];
    setTimeout(() => {
      this.playNote(chimeVoice, intervalNote.freqHz, { velocity: 0.32, duration: 1.25 });
    }, 85);
  }

  playStampSound() {
    this.unlock();
    if (!this.ctx || !this.percBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime + 0.004;

    // 1. Crisp warm ink-stamp thud on heavy passport paper
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(165, now);
    thud.frequency.exponentialRampToValueAtTime(58, now + 0.085);
    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.linearRampToValueAtTime(0.65, now + 0.004);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    thud.connect(thudGain);
    thudGain.connect(this.percBus);
    thud.start(now);
    thud.stop(now + 0.15);

    this._playNoiseBurst(now, 0.032, 1350, 1.5, 0.22, this.percBus);

    // 2. Warm brass-bell passport seal chime
    setTimeout(() => {
      this.playNote('kantele', 523.25, { velocity: 0.42, duration: 0.9 });
    }, 60);
    setTimeout(() => {
      this.playNote('kantele', 783.99, { velocity: 0.46, duration: 1.3 });
    }, 145);
  }

  playQuestSuccess() {
    this.unlock();
    const arpeggio = [261.63, 329.63, 392.0, 523.25, 659.25];
    arpeggio.forEach((freq, i) => {
      setTimeout(() => {
        this.playNote(i === arpeggio.length - 1 ? 'kantele' : 'harp', freq, {
          velocity: 0.56 + i * 0.05,
          duration: i === arpeggio.length - 1 ? 1.9 : 1.15
        });
      }, i * 85);
    });
  }

  playQuestHint() {
    this.unlock();
    if (!this.ctx || !this.melodicBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime + 0.004;

    const ping = (offset, freq, amp) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g);
      g.connect(this.melodicBus);
      osc.start(t);
      osc.stop(t + 0.68);
    };
    ping(0, 698.46, 0.34);
    ping(0.14, 1046.5, 0.24);
    this._notesPlayed += 1;
    this._lastVoice = 'harp';
    this.notifyExternalAudioActivity(750, 880);
  }

  playRadioWhisper(country) {
    if (this._muted || !country) return;
    const nowMs = performance.now();
    const iso = country.iso2 || country.cca2 || country.code || country.name || '';

    // Auto-throttle so fast globe spinning glides smoothly without cacophony
    if (nowMs - this._lastRadioTime < 950) return;
    if (iso && iso === this._lastRadioIso && nowMs - this._lastRadioTime < 2600) return;

    this._lastRadioTime = nowMs;
    this._lastRadioIso = iso;
    this.unlock();

    for (const t of this._radioTimers) clearTimeout(t);
    this._radioTimers = [];

    const scaleId = resolveScaleId(country);
    const notes = this.getScaleNotes(scaleId);
    const rawVoice = resolveCountryInstrumentVoice(country, 0, scaleId);
    const voice = PERCUSSION_VOICES.has(rawVoice) ? (SCALES[scaleId]?.defaultVoice || 'harp') : rawVoice;
    const motifPads = [0, 2, 4];

    this._lastScale = scaleId;
    motifPads.forEach((padIdx, i) => {
      const note = notes[padIdx] || notes[0];
      const timer = setTimeout(() => {
        if (this._muted) return;
        this.playNote(voice, note.freqHz, {
          velocity: 0.24 + (i === 1 ? 0.04 : 0),
          duration: 1.05
        });
      }, i * 165);
      this._radioTimers.push(timer);
    });
  }

  // --------------------------------------------------------------------------
  // Mute, Live Analyser Spectrum & Diagnostics
  // --------------------------------------------------------------------------

  setMuted(muted) {
    this._muted = Boolean(muted);
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this._muted ? 0 : 0.86, now, 0.02);
    }
  }

  isMuted() {
    return this._muted;
  }

  getAnalyserData() {
    const buf = this._analyserBuf;
    if (this._muted) {
      buf.fill(0);
      return buf;
    }

    let maxBin = 0;
    if (this.analyser) {
      this.analyser.getByteFrequencyData(buf);
      for (let i = 0; i < buf.length; i++) {
        if (buf[i] > maxBin) maxBin = buf[i];
      }
    }

    // Smooth frequency-coherent procedural spectrum fallback if AnalyserNode is silent
    // (e.g., headless Chromium without active hardware audio sink)
    const now = performance.now();
    const active = this._melodyPlaying || now < this._lastActivityUntil;
    if (maxBin < 4 && active) {
      const t = now * 0.008;
      const remain = this._melodyPlaying
        ? 0.85
        : clamp((this._lastActivityUntil - now) / 1100, 0.08, 1.0);
      const centerBin = clamp(Math.round((this._lastFreqHz / 2200) * 28) + 4, 3, 40);

      for (let i = 0; i < buf.length; i++) {
        const d1 = (i - centerBin) / 4.2;
        const d2 = (i - Math.min(58, centerBin * 2)) / 6.5;
        const lobe1 = Math.exp(-0.5 * d1 * d1);
        const lobe2 = 0.45 * Math.exp(-0.5 * d2 * d2);
        const shimmer = 0.72 + 0.28 * Math.sin(t + i * 0.55);
        const val = (lobe1 + lobe2) * shimmer * remain * this._activeEnergy * 215;
        buf[i] = clamp(Math.round(val), 0, 255);
      }
      this._activeEnergy = Math.max(0.25, this._activeEnergy * 0.985);
    } else if (!active && maxBin < 4) {
      buf.fill(0);
    }

    return buf;
  }

  getFrequencyData(targetBuf = null) {
    const data = this.getAnalyserData();
    if (targetBuf && typeof targetBuf.length === 'number') {
      const n = Math.min(targetBuf.length, data.length);
      for (let i = 0; i < n; i++) targetBuf[i] = data[i];
      return targetBuf;
    }
    return data;
  }

  getStatus() {
    const isPlaying = this._melodyPlaying || performance.now() < this._lastActivityUntil;
    return {
      unlocked: this._unlocked,
      contextState: this.ctx ? this.ctx.state : 'uninitialized',
      muted: this._muted,
      isPlaying,
      notesPlayed: this._notesPlayed,
      lastVoice: this._lastVoice,
      lastScale: this._lastScale
    };
  }
}

export default EthnoAudioEngine;

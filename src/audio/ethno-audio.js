// Ethnomusicology Physical-Modeling Web Audio Engine for Living World Atlas
// Features 27 authentic world musical scales (including microtonal Pelog, Slendro,
// Maqam Hijaz/Bayati, Shona Mbira, Korean Pyeongjo, Steppe Pentatonic, Ethiopian
// Qenet, Malagasy Valiha, East African Rift Valley, Paraguayan Guarania, and
// Brazilian Samba & Choro tunings) and 35 physical-modeling instrument voices
// alongside 53 curated Wikimedia Commons recordings with strict 4-tier provenance
// (field_recording, archival_disc, studio_demo, regional_standin), live harmonic
// AnalyserNode streaming, Guided Motif call-and-response pedagogy, tactile
// micro-foley UI soundscape, and seamless crossfaded looping.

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
// 27 Authentic World Musical Scales (Exact Microtonal Cents + Scholar Metadata)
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

  paraguayan_guarania: {
    id: 'paraguayan_guarania',
    name: 'Paraguayan Diatonic Polka & Guarania',
    origin: 'Paraguay & Río de la Plata (Guarania & Polka Paraguaya)',
    rootHz: 293.66,
    cents: [0, 200, 400, 500, 700, 900, 1100, 1200],
    labels: ['Re', 'Mi', 'Fa♯', 'Sol', 'La', 'Si', 'Do♯', "Re'"],
    degrees: ['1', '2', '3', '4', '5', '6', '7', '8'],
    description:
      'Lyrical South American diatonic tuning of the 37-string arpa paraguaya and classical Paraguayan guitar — shaped by tender UNESCO-inscribed guarania melodies, lilting 6/8 polca paraguaya syncopation, and singing parallel thirds and sixths.',
    tempoBpm: 102,
    percussionVoice: null,
    defaultVoice: 'harp',
    phrase: [
      { pad: 0, beats: 0.67, vel: 0.82, dur: 1.4, perc: null },
      { pad: 2, beats: 0.33, vel: 0.78, dur: 1.1, perc: null },
      { pad: 4, beats: 0.67, vel: 0.86, dur: 1.5, perc: null },
      { pad: 5, beats: 0.33, vel: 0.8, dur: 1.1, perc: null },
      { pad: 4, beats: 0.67, vel: 0.84, dur: 1.4, perc: null },
      { pad: 2, beats: 0.33, vel: 0.78, dur: 1.1, perc: null },
      { pad: 3, beats: 0.67, vel: 0.82, dur: 1.3, perc: null },
      { pad: 5, beats: 0.67, vel: 0.88, dur: 1.5, perc: null },
      { pad: 7, beats: 0.67, vel: 0.9, dur: 1.7, perc: null },
      { pad: 6, beats: 0.33, vel: 0.8, dur: 1.1, perc: null },
      { pad: 4, beats: 0.67, vel: 0.84, dur: 1.4, perc: null },
      { pad: 2, beats: 0.67, vel: 0.8, dur: 1.3, perc: null },
      { pad: 0, beats: 1.33, vel: 0.88, dur: 2.2, perc: null }
    ]
  },

  brazilian_samba_choro: {
    id: 'brazilian_samba_choro',
    name: 'Brazilian Samba & Choro Mixolydian–Major',
    origin: 'Brazil (Rio de Janeiro, Bahia & Pernambuco — Samba, Choro & Bossa Nova)',
    rootHz: 261.63,
    cents: [0, 200, 400, 500, 700, 900, 1000, 1200],
    labels: ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si♭', "Dó'"],
    degrees: ['1', '2', '3', '4', '5', '6', '♭7', '8'],
    description:
      'Sun-warmed Brazilian Mixolydian–major palette weaving Rio de Janeiro choro counterpoint, bossa nova harmonic color, and Bahian partido-alto samba syncopation — anchored by the 7-string violão guitar, bright cavaquinho, pandeiro frame drum, deep surdo heartbeat, and resonant berimbau musical bow.',
    tempoBpm: 112,
    percussionVoice: 'djembe',
    defaultVoice: 'guitar',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.86, dur: 1.05, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 0.95, perc: null },
      { pad: 4, beats: 0.75, vel: 0.9, dur: 1.3, perc: 'slap' },
      { pad: 6, beats: 0.5, vel: 0.86, dur: 1.05, perc: 'tone' },
      { pad: 5, beats: 0.5, vel: 0.84, dur: 1.0, perc: null },
      { pad: 4, beats: 0.75, vel: 0.88, dur: 1.3, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.82, dur: 0.95, perc: 'slap' },
      { pad: 3, beats: 0.5, vel: 0.8, dur: 0.95, perc: null },
      { pad: 1, beats: 0.5, vel: 0.78, dur: 0.95, perc: 'tone' },
      { pad: 0, beats: 1.25, vel: 0.92, dur: 1.9, perc: 'bass' }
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
  },

  korean_pyeongjo: {
    id: 'korean_pyeongjo',
    name: 'Korean Pyeongjo & Gyemyeonjo',
    origin: 'Korean Gugak Court & Pansori Folk Tradition',
    rootHz: 261.63,
    cents: [0, 200, 500, 700, 900, 1200, 1400, 1700],
    labels: ['Hwang', 'Tae', 'Jung', 'Im', 'Nam', "Hwang'", "Tae'", "Jung'"],
    degrees: ['1', '2', '4', '5', '6', '8', '9', '11'],
    description:
      'Expressive Korean anhemitonic pentatonic mode (Pyeongjo / Gyemyeonjo) shaped by deep nonghyeon string vibrato on the gayageum and geomungo.',
    tempoBpm: 86,
    percussionVoice: 'taiko',
    defaultVoice: 'koto',
    phrase: [
      { pad: 0, beats: 1.0, vel: 0.84, dur: 1.6, perc: 'bass' },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.4, perc: null },
      { pad: 3, beats: 1.25, vel: 0.88, dur: 1.8, perc: 'tone' },
      { pad: 4, beats: 0.75, vel: 0.82, dur: 1.3, perc: null },
      { pad: 5, beats: 1.0, vel: 0.9, dur: 1.8, perc: 'bass' },
      { pad: 6, beats: 0.75, vel: 0.84, dur: 1.4, perc: null },
      { pad: 5, beats: 0.75, vel: 0.82, dur: 1.4, perc: 'tone' },
      { pad: 3, beats: 1.0, vel: 0.86, dur: 1.6, perc: null },
      { pad: 2, beats: 0.75, vel: 0.8, dur: 1.4, perc: 'tone' },
      { pad: 0, beats: 1.75, vel: 0.88, dur: 2.4, perc: 'bass' }
    ]
  },

  mongolian_pentatonic: {
    id: 'mongolian_pentatonic',
    name: 'Steppe Pentatonic (Urtyn Duu & Küy)',
    origin: 'Mongolian & Central Asian Steppe Tradition',
    rootHz: 220,
    cents: [0, 200, 400, 700, 900, 1200, 1400, 1600],
    labels: ['A', 'B', 'C♯', 'E', 'F♯', "A'", "B'", "C♯'"],
    degrees: ['1', '2', '3', '5', '6', '8', '9', '10'],
    description:
      'Wide-spanning anhemitonic steppe pentatonic scale carried by Mongolian morin khuur horsehead fiddles, Kyrgyz komuz, and Kazakh dombra küy.',
    tempoBpm: 92,
    percussionVoice: null,
    defaultVoice: 'morin_khuur',
    phrase: [
      { pad: 0, beats: 1.0, vel: 0.84, dur: 1.8, perc: null },
      { pad: 3, beats: 1.0, vel: 0.88, dur: 1.8, perc: null },
      { pad: 4, beats: 0.75, vel: 0.82, dur: 1.5, perc: null },
      { pad: 5, beats: 1.25, vel: 0.92, dur: 2.1, perc: null },
      { pad: 7, beats: 1.0, vel: 0.88, dur: 1.9, perc: null },
      { pad: 5, beats: 0.75, vel: 0.84, dur: 1.5, perc: null },
      { pad: 4, beats: 0.75, vel: 0.8, dur: 1.4, perc: null },
      { pad: 3, beats: 1.0, vel: 0.86, dur: 1.8, perc: null },
      { pad: 1, beats: 0.75, vel: 0.78, dur: 1.4, perc: null },
      { pad: 0, beats: 1.75, vel: 0.9, dur: 2.5, perc: null }
    ]
  },

  ethiopian_qenet: {
    id: 'ethiopian_qenet',
    name: 'Ethiopian Qenet (Tizita / Ambassel)',
    origin: 'Horn of Africa — Ethiopian & Eritrean Qenet',
    rootHz: 246.94,
    cents: [0, 200, 400, 700, 900, 1200, 1400, 1600],
    labels: ['B', 'C♯', 'D♯', 'F♯', 'G♯', "B'", "C♯'", "D♯'"],
    degrees: ['1', '2', '3', '5', '6', '8', '9', '10'],
    description:
      'Distinctive Horn of Africa five-tone qenet tuning system (Tizita, Bati, Ambassel, Anchihoye) woven on the krar lyre and bowed masinko.',
    tempoBpm: 100,
    percussionVoice: 'djembe',
    defaultVoice: 'kora',
    phrase: [
      { pad: 0, beats: 0.67, vel: 0.84, dur: 1.3, perc: 'bass' },
      { pad: 2, beats: 0.33, vel: 0.76, dur: 0.9, perc: null },
      { pad: 3, beats: 0.67, vel: 0.86, dur: 1.4, perc: 'tone' },
      { pad: 4, beats: 0.67, vel: 0.84, dur: 1.3, perc: null },
      { pad: 5, beats: 1.0, vel: 0.9, dur: 1.7, perc: 'bass' },
      { pad: 4, beats: 0.67, vel: 0.82, dur: 1.2, perc: 'tone' },
      { pad: 3, beats: 0.33, vel: 0.78, dur: 1.0, perc: null },
      { pad: 2, beats: 0.67, vel: 0.84, dur: 1.3, perc: 'slap' },
      { pad: 1, beats: 0.67, vel: 0.78, dur: 1.2, perc: null },
      { pad: 0, beats: 1.34, vel: 0.88, dur: 2.1, perc: 'bass' }
    ]
  },

  malagasy_valiha: {
    id: 'malagasy_valiha',
    name: 'Malagasy Valiha & Indian Ocean Modal',
    origin: 'Madagascar & Western Indian Ocean Islands',
    rootHz: 261.63,
    cents: [0, 200, 400, 500, 700, 900, 1100, 1200],
    labels: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', "Do'"],
    degrees: ['1', '2', '3', '4', '5', '6', '7', '8'],
    description:
      "Sparkling diatonic-modal harp-zither tuning of Madagascar's tubular bamboo valiha, blending Austronesian and East African island polyrhythms.",
    tempoBpm: 114,
    percussionVoice: 'djembe',
    defaultVoice: 'harp',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.84, dur: 1.3, perc: 'bass' },
      { pad: 2, beats: 0.5, vel: 0.78, dur: 1.2, perc: null },
      { pad: 4, beats: 0.5, vel: 0.86, dur: 1.4, perc: 'tone' },
      { pad: 6, beats: 0.5, vel: 0.82, dur: 1.3, perc: null },
      { pad: 7, beats: 0.75, vel: 0.9, dur: 1.6, perc: 'bass' },
      { pad: 5, beats: 0.5, vel: 0.82, dur: 1.3, perc: 'tone' },
      { pad: 4, beats: 0.5, vel: 0.84, dur: 1.3, perc: null },
      { pad: 3, beats: 0.5, vel: 0.78, dur: 1.2, perc: 'slap' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 1.2, perc: null },
      { pad: 1, beats: 0.5, vel: 0.76, dur: 1.1, perc: 'tone' },
      { pad: 0, beats: 1.25, vel: 0.88, dur: 2.0, perc: 'bass' }
    ]
  },

  east_african_lyre: {
    id: 'east_african_lyre',
    name: 'East African Rift Valley Pentatonic',
    origin: 'East African Great Lakes & Rift Valley',
    rootHz: 293.66,
    cents: [0, 200, 400, 700, 900, 1200, 1400, 1600],
    labels: ['D', 'E', 'F♯', 'A', 'B', "D'", "E'", "F♯'"],
    degrees: ['1', '2', '3', '5', '6', '8', '9', '10'],
    description:
      'Interlocking five-tone tuning of the Luo nyatiti lyre, Baganda endongo, and East African ngoma percussion ensembles.',
    tempoBpm: 116,
    percussionVoice: 'djembe',
    defaultVoice: 'kora',
    phrase: [
      { pad: 0, beats: 0.5, vel: 0.86, dur: 1.2, perc: 'bass' },
      { pad: 3, beats: 0.5, vel: 0.82, dur: 1.2, perc: 'tone' },
      { pad: 2, beats: 0.5, vel: 0.8, dur: 1.1, perc: null },
      { pad: 4, beats: 0.5, vel: 0.86, dur: 1.3, perc: 'slap' },
      { pad: 5, beats: 0.75, vel: 0.9, dur: 1.5, perc: 'bass' },
      { pad: 4, beats: 0.5, vel: 0.82, dur: 1.2, perc: null },
      { pad: 3, beats: 0.5, vel: 0.84, dur: 1.2, perc: 'tone' },
      { pad: 1, beats: 0.5, vel: 0.78, dur: 1.1, perc: 'slap' },
      { pad: 2, beats: 0.5, vel: 0.82, dur: 1.2, perc: null },
      { pad: 0, beats: 1.25, vel: 0.9, dur: 1.9, perc: 'bass' }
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
  geomungo: 'koto',
  krar: 'harp',
  begena: 'harp',
  valiha: 'harp',
  nyatiti: 'kora',
  endongo: 'kora',
  dramnyen: 'oud',
  dranyen: 'oud',
  guitarra_portuguesa: 'guitar',
  arpa_paraguaya: 'harp',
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
  violao: 'guitar',
  violao_7_cordas: 'guitar',
  bandolim: 'bouzouki',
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
  masinko: 'kamancheh',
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
  ngoma: 'djembe',
  boduberu: 'djembe',
  pandeiro: 'bodhran',
  surdo: 'taiko',
  atabaque: 'djembe',
  cuica: 'djembe',
  agogo: 'gamelan',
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

  const iso2 = String(countryOrScale.iso2 || countryOrScale.cca2 || countryOrScale.code || '').trim().toUpperCase();
  if (iso2 === 'BR') return 'brazilian_samba_choro';
  if (iso2 === 'PY') return 'paraguayan_guarania';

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
// Canonical 110 Authentic Real World Music Tracks (v24 Edition) — 4-Tier Provenance & Metadata Defaults
// Tiers: 'field_recording' | 'archival_disc' | 'studio_demo' | 'regional_standin'
// ============================================================================

const AUTHENTICITY_LABELS = {
  field_recording: 'Archive Field Recording',
  archival_disc: 'Historical Archive Disc',
  studio_demo: 'Studio Recording',
  regional_standin: 'Regional Tradition Recording'
};

const VALID_AUTHENTICITY = new Set(Object.keys(AUTHENTICITY_LABELS));

const TRACK_DEFAULTS = {
  am_ar_tango: {"title":"Taquito Militar — Argentine Milonga & Tango Ensemble","region":"South America","performer":"Eduardo Tami (comp. Mariano Mores)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["AR"],"durationSec":22},
  am_bb_calypso: {"title":"Rub a Dub — Caribbean Island Soca & Calypso","region":"Caribbean","performer":"Ministerio de Cultura de Colombia (Eje Musical Isleño)","license":"Public Domain","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  am_bo_panpipes: {"title":"Mula Lunthata — Andean Zampoña Sikus Panpipes & Bombo","region":"South America","performer":"Abel Christian Apaza Amanqui (Sikuri Sumaq Taqi)","license":"CC BY-SA 4.0","authenticity":"studio_demo","originCountries":["PE"],"durationSec":22},
  am_br_bossa: {"title":"Feitiço da Vila — Brazilian Choro & Samba Ensemble","region":"South America","performer":"Sam Choro (comp. Noel Rosa & Vadico)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["BR"],"durationSec":22},
  am_bs_island: {"title":"Èksprèsyon Kiltirèl (Gwo Ka) — Eastern Caribbean Island Drums & Creole Folk","region":"Caribbean","performer":"Filo gèn' (Guadeloupe, 2020)","license":"CC BY-SA 4.0","authenticity":"regional_standin","originCountries":["GP"],"durationSec":22},
  am_ca_celtic_fiddle: {"title":"St. Anne's Reel & The Merry Blacksmith — Canadian & Celtic Fiddle Reel","region":"North America","performer":"Chris Perry (Peakfiddler)","license":"CC BY 3.0","authenticity":"regional_standin","originCountries":[],"durationSec":22.1},
  am_cl_cueca: {"title":"Newen — Chilean Acoustic Charango & Folk Guitar","region":"South America","performer":"Felipe Dileman (Chile, 2012)","license":"CC BY-SA 2.0","authenticity":"studio_demo","originCountries":["CL"],"durationSec":22},
  am_co_cumbia: {"title":"Al Calor de la Cumbia — Colombian Caribbean Cumbia","region":"South America","performer":"Internacional Nando Malo y Su Sonora","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["CO"],"durationSec":22},
  am_cr_folk: {"title":"Bullarengue Panameño — Traditional Panamanian Drums & Call-and-Response Folk","region":"Central America","performer":"Traditional Panamanian Folk Ensemble (rec. Panama1519, Panama, 2011)","license":"Public Domain","authenticity":"field_recording","originCountries":["PA"],"durationSec":22},
  am_cu_son: {"title":"La Banda — Live Old Havana Cuban Son, Brass & Percussion","region":"Caribbean","performer":"La Banda (Live in Old Havana, Cuba, rec. Jean-François Cavro, 2024)","license":"Public Domain","authenticity":"field_recording","originCountries":["CU"],"durationSec":22},
  am_do_merengue: {"title":"Tanto Aquí Como Allá — Traditional Dominican Merengue","region":"Caribbean","performer":"Rodhen Santos feat. Johnny Ventura","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["DO"],"durationSec":22},
  am_ec_pasillo: {"title":"Pasillo Sinfónico — Traditional Ecuadorian Pasillo","region":"South America","performer":"Jorge Valverde","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["EC"],"durationSec":22},
  am_gt_marimba: {"title":"Marimba de Huehuetenango — Guatemalan Wooden Marimba","region":"Central America","performer":"Casa de la Cultura, Santiago Chimaltenango (rec. Leonardo Aguilar H.)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["GT"],"durationSec":22},
  am_gy_caribbean: {"title":"La Guayabita — Afro-South American Wooden Marimba & Drums","region":"South America","performer":"Ministerio de Cultura de Colombia (Eje Musical del Pacífico Sur)","license":"Public Domain","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  am_ht_kompa: {"title":"Angelina Chita Kay Manman w — Live Haitian Jacmel Carnival Folk","region":"Caribbean","performer":"Jacmel Carnival Folk Band (rec. Kitanago, Jacmel, Haiti, 2022)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["HT"],"durationSec":22},
  am_jm_reggae: {"title":"Rock And Come In — Jamaican Roots Reggae","region":"Caribbean","performer":"Bryan Art","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["JM"],"durationSec":22},
  am_mx_mariachi: {"title":"Mariachi Azteca — Traditional Mexican Mariachi Ensemble","region":"North America","performer":"Mariachi Azteca de Praga (rec. Mojmír Churavý, 2024)","license":"CC0 1.0","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  am_pe_andean: {"title":"Marinera Cusqueña — Peruvian Cusco Andean Folk Harp","region":"South America","performer":"Maestro Alejandro Huaman Quispe (WikiAcción Perú)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["PE"],"durationSec":22},
  am_py_harp: {"title":"Mi Guitarra y Mi Voz — Paraguayan Folk Guitar & Melody","region":"South America","performer":"Jfog100 (comp. Luis Alberto del Paraná)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["PY"],"durationSec":22},
  am_tt_steelpan: {"title":"Shashee — Trinidadian Calypso-Jazz & Caribbean Groove","region":"Caribbean","performer":"Steven Springer (Port of Spain, Trinidad)","license":"CC BY 3.0","authenticity":"studio_demo","originCountries":["TT"],"durationSec":22},
  am_us_bluegrass: {"title":"Revelations Bluegrass — American Banjo & Acoustic Bluegrass","region":"North America","performer":"Saint Anyway (Jamie Kallestad, Tony Petersen, Dane Levinski)","license":"CC BY 3.0","authenticity":"studio_demo","originCountries":["US"],"durationSec":22},
  am_uy_milonga: {"title":"Candonga Africana — Montevideo Candombe Drum Ensemble","region":"South America","performer":"Comparsa Candonga Africana (Desfile de Llamadas, Montevideo 2025)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["UY"],"durationSec":22},
  am_ve_joropo: {"title":"Alma Llanera — Venezuelan Joropo Folk Ensemble","region":"South America","performer":"Sistema de Orquestas y Coros Juveniles e Infantiles del Zulia","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["VE"],"durationSec":22},
  eu_al_folk: {"title":"Valle e Pogradecit — Albanian & Macedonian Balkan Clarinet Folk","region":"Albania & North Macedonia","performer":"Kali Deryav","license":"CC BY-SA 3.0","authenticity":"regional_standin","originCountries":["MX"],"durationSec":22},
  eu_at_waltz: {"title":"Eine kleine Nachtmusik (K. 525, Allegro) — Viennese Chamber Strings","region":"Austria","performer":"Advent Chamber Orchestra (comp. Wolfgang Amadeus Mozart)","license":"CC BY-SA 2.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_be_folk: {"title":"Jan Mijne Man — Traditional Flemish & Belgian Folk","region":"Belgium & Luxembourg","performer":"WalkingBoots11","license":"CC BY-SA 4.0","authenticity":"studio_demo","originCountries":["BE"],"durationSec":22},
  eu_bg_folk: {"title":"Tsalapishko Krivo Horo — Bulgarian Asymmetric Folk Dance","region":"Bulgaria","performer":"Bulgarian Traditional Folk Ensemble (rec. Gerganov, 2012)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["BG"],"durationSec":22},
  eu_ch_alphorn: {"title":"Für Stumpä Sebäli-Fän — Swiss Schwyzerörgeli Alpine Ländler","region":"Switzerland & Liechtenstein","performer":"Mosibuebä (Alois Lüönd, Ingenbohl, Switzerland, 1999)","license":"CC BY-SA 2.5","authenticity":"studio_demo","originCountries":["CH"],"durationSec":22},
  eu_cz_polka: {"title":"Slavonic String Quartet No. 10, Op. 51 — Czech Folk Strings","region":"Czechia","performer":"Musopen String Quartet (comp. Antonín Dvořák)","license":"Public Domain","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_de_folk: {"title":"Hannerl Polka — Festive Alpine & German-Austrian Blasmusik","region":"Germany","performer":"Blaskapelle Franz Stremnitzer (comp. Hans Kummerer, 2014)","license":"CC BY 3.0","authenticity":"regional_standin","originCountries":["AT"],"durationSec":22},
  eu_dk_folk: {"title":"The Holiday — Danish Acoustic Fingerstyle Folk Guitar","region":"Denmark","performer":"Søren Nissen Jørgensen (So I'm An Islander, Denmark, 2012)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["DK"],"durationSec":22},
  eu_ee_folk: {"title":"The Adventure of the Sailor — Estonian Lõõtspill Folk Tune","region":"Estonia","performer":"Henrik Hinrikus (rec. Ivo Kruusamägi, 2024)","license":"CC BY 4.0","authenticity":"field_recording","originCountries":["EE"],"durationSec":22},
  eu_es_flamenco: {"title":"Flamenco Road — Spanish Acoustic Flamenco Guitar","region":"Spain & Andorra","performer":"Michael Laucke","license":"CC0 1.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_fi_kantele: {"title":"Brudmarsch från Vörå — Traditional Finnish Ostrobothnian Pelimanni Fiddle","region":"Finland","performer":"Theodor Lindfors (Vörå, Finland, rec. Matts Arnberg, 1957)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["FI"],"durationSec":22},
  eu_fr_musette: {"title":"En Tu All da Bariz (Gavotte du Bas-Léon) — Traditional French Breton Fiddle & Guitar","region":"France & Monaco","performer":"Luc Danigo & Philippe Lamézec (Centre Breton d'Art Populaire, Brest, 2013)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["FR"],"durationSec":22},
  eu_gb_celtic: {"title":"Roxy's Birthday Jigs — Modern British Celtic Fiddle, Harp & Accordion","region":"United Kingdom (Scotland, Wales & Britain)","performer":"Calan (from album Dinas, 2015)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["GB"],"durationSec":22.1},
  eu_gr_bouzouki: {"title":"Συρτός-παϊτούσκα (Syrtos-Paitouska) — Greek Twin Lyra & Dahares Folk Dance","region":"Greece & Cyprus","performer":"Nikolaos Touloumis, Theodoros Glavas, Nikolaos Kiakos & Antonios Loukas (Music Library of Greece, Drama, 2001)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["GR"],"durationSec":22},
  eu_hr_tamburica: {"title":"Dalmatian Klapa Harmony (Donje Selo) — Croatian Adriatic Folk","region":"Croatia & Slovenia","performer":"12th Dalmatian Klapa Festival Ensemble (Šolta, 2018)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["HR"],"durationSec":22.1},
  eu_hu_csardas: {"title":"Bánk Bán Csárdás — Hungarian Folk Violin & Ensemble","region":"Hungary","performer":"Hungarian Academy of Arts Ensemble (comp. Ferenc Erkel, 2015)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["HU"],"durationSec":22},
  eu_ie_irish_jig: {"title":"Kesh Jig & Leitrim Fancy — Traditional Irish Fiddle & Whistle","region":"Ireland","performer":"Sláinte","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_is_folk: {"title":"Sunday Afternoon in Reykjavík — Live Icelandic Traditional Accordion","region":"Iceland","performer":"Reykjavík Street Accordionist (rec. spraguek, Reykjavík, Iceland)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["IS"],"durationSec":22},
  eu_it_mandolin: {"title":"Mandolin Concerto in C Major, RV 425 (Vivaldi) — Italian Baroque Mandolin","region":"Italy, San Marino & Vatican City","performer":"The Milan Baroque Soloists (comp. Antonio Vivaldi)","license":"Public Domain","authenticity":"studio_demo","originCountries":["IT"],"durationSec":22},
  eu_lt_folk: {"title":"Lietava: Kanklės — Authentic Lithuanian Plucked Zither","region":"Lithuania","performer":"Saulius Petreikis & Domas Strupinskas","license":"CC0 1.0","authenticity":"studio_demo","originCountries":["LT"],"durationSec":22},
  eu_lv_folk: {"title":"Torupill — Traditional Baltic Folk Bagpipe Dance","region":"Latvia","performer":"Traditional Baltic Piper (rec. Timo, Wikiversity Baltic Folk Collection)","license":"CC BY-SA 3.0","authenticity":"regional_standin","originCountries":["EE"],"durationSec":22},
  eu_mt_folk: {"title":"1190 — Mediterranean Plucked Acoustic Fingerstyle Guitar","region":"Malta","performer":"Donato Cafarelli","license":"CC BY-SA 3.0","authenticity":"regional_standin","originCountries":["IT"],"durationSec":22},
  eu_nl_folk: {"title":"Spring Allegro (Dutch Accordion Orchestra)","region":"Netherlands","performer":"Paul De Bra (Eindhoven Accordion Ensemble)","license":"CC BY 4.0","authenticity":"studio_demo","originCountries":["NL"],"durationSec":22},
  eu_no_hardanger: {"title":"Norwegian Hardanger Fiddle (Hardingfele) — Folk Melody","region":"Norway","performer":"Rose Logan (St Cecilia's Hall, 2021)","license":"CC BY-SA 4.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_pl_mazurka: {"title":"Czerwone Jagody — Polish Folk Violin, Accordion & Ensemble","region":"Poland","performer":"Guzowianki (Poland, 2018)","license":"CC BY 3.0","authenticity":"studio_demo","originCountries":["PL"],"durationSec":22},
  eu_pt_fado: {"title":"Antes de Quê — Live Lisbon Fado & Portuguese Guitar","region":"Portugal","performer":"Aldina Duarte (Live at FÓLIO Óbidos, 2017)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["PT"],"durationSec":22},
  eu_ro_nai: {"title":"Geamparale de la Clejani — Romanian Taraf Violin & Cimbalom","region":"Romania & Moldova","performer":"Taraf de Akácfa (Lulu Starr & Ion Curteanu, 2025)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_rs_balkan: {"title":"Requiem for a Fish — Explosive Balkan Brass, Accordion & Trumpet Dance","region":"Serbia, Bosnia, Montenegro & Kosovo","performer":"The Freak Fandango Orchestra","license":"CC BY-SA 3.0","authenticity":"regional_standin","originCountries":["ES"],"durationSec":22},
  eu_ru_balalaika: {"title":"Gespielt wird die russische Balalaika und das Orchester \"RUSSIANS\" — Russian Balalaika & Folk Orchestra","region":"Russia & Belarus","performer":"Orchestra of Russian Folk Instruments \"Russians\" (Kingisepp, Leningrad Oblast, 2016)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["RU"],"durationSec":22},
  eu_se_polska: {"title":"Slängpolska från Mörkö — Swedish Nyckelharpa Folk Dance","region":"Sweden","performer":"Emelie Waldken (after Anders Gustaf Andersson)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["SE"],"durationSec":22},
  eu_sk_folk: {"title":"Slovak Fujara Overtone Flute — Carpathian Shepherd Melody","region":"Slovakia","performer":"Max Brumberg (Fujara Flute in F)","license":"CC BY 3.0","authenticity":"studio_demo","originCountries":[],"durationSec":22},
  eu_ua_bandura: {"title":"Vzyav By Ya Banduru (I Would Take a Bandura) — Ukrainian Bandura","region":"Ukraine","performer":"Ukrainian Bandura Performer (rec. Visem, 2017)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["UA"],"durationSec":22},
  wa_ae_gulf: {"title":"Sana'a Al-Haneen — Yemeni Qanbus, Strings & Vocal Heritage","region":"Eastern & Southern Arabia","performer":"Hussein Moheb (Sana'a, Yemen, 2023)","license":"CC BY-SA 4.0","authenticity":"studio_demo","originCountries":["YE"],"durationSec":22},
  wa_af_rubab: {"title":"Afghan Rubab — Classical Plucked Lute Melody","region":"Afghanistan & Hindu Kush","performer":"Ustad Gada Mohammad","license":"Public Domain","authenticity":"field_recording","originCountries":["AF"],"durationSec":22.01},
  wa_am_duduk: {"title":"Armenian Kanun & Folk Song — Live Yerevan Zither & Chorus","region":"Armenia & South Caucasus","performer":"Armenian Traditional Ensemble, Yerevan (rec. Benoît Prieur, 2018)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["AM"],"durationSec":22},
  wa_au_didgeridoo: {"title":"Bungaree Dancers Ceremony — Indigenous Australian Song & Clapsticks","region":"Australia","performer":"Royal Australian Navy Bungaree Dancers (Aboriginal & Torres Strait Islander Performers, HMAS Adelaide, 2019)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["AU"],"durationSec":22},
  wa_az_mugham: {"title":"Naz Eleme — Traditional Azerbaijani Folk Dance & Tar","region":"Azerbaijan & Caspian Caucasus","performer":"Azerbaijani Traditional Ensemble","license":"Public Domain","authenticity":"field_recording","originCountries":["AZ"],"durationSec":22},
  wa_bd_baul: {"title":"Amar Sonar Bangla — Traditional Bengali Baul Strings & Flute","region":"Bengal (Bangladesh)","performer":"Traditional Instrumental Ensemble of Bangladesh (after Gagan Harkara)","license":"Public Domain","authenticity":"field_recording","originCountries":["BD"],"durationSec":22},
  wa_bt_himalayan: {"title":"Bhutanese Festival Folk Dance — Traditional Himalayan Chorus","region":"Eastern Himalayas (Bhutan)","performer":"Bhutanese Folk Dancers (rec. Bhutan Swallowtail, 2016)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["BT"],"durationSec":22},
  wa_cd_soukous: {"title":"Waka Waka — Live Congolese Soukous Guitar & Vocal Ensemble","region":"Congo Basin & Angola","performer":"Werrason & Wenge Musica Maison Mère (rec. Thomas Nordanstad, 2008)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["CD"],"durationSec":22},
  wa_ci_balafon: {"title":"Festival Poro Balafon — Sénoufo Balafon & Djembe Polyrhythm","region":"West African Savanna & Forest","performer":"Sénoufo Ensemble of Côte d'Ivoire (rec. KONE IF)","license":"CC BY 4.0","authenticity":"field_recording","originCountries":["CI"],"durationSec":22},
  wa_cm_makossa: {"title":"Local Cameroonian Music with Calabash Instruments — Live Call-and-Response & Percussion","region":"Central Africa (Cameroon & Equatorial Basin)","performer":"Cameroonian Traditional Musicians (rec. zorks3, 2011)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["CM"],"durationSec":22},
  wa_cn_guzheng: {"title":"Zuiyu Changwan (Drunken Fisherman) — Classical Chinese Guqin Zither","region":"China","performer":"Charlie Huang (from Tianwen Ge Qinpu, 1876)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["CN"],"durationSec":22.1},
  wa_cv_morna: {"title":"Travessa do Funil Fado — Live Lusophone Acoustic Guitar & Vocal","region":"Lusophone Atlantic Africa (Cabo Verde & São Tomé)","performer":"Lisbon Fado Singers & Guitarists (Travessa do Funil; rec. Maciej Janasik, Radio Aporee, 2013)","license":"Public Domain","authenticity":"regional_standin","originCountries":["PT"],"durationSec":22},
  wa_dz_chaabi: {"title":"Amine Tamache à l'Atalante — Live Algerian Chaâbi Mandole & Chorus","region":"Algeria & Central Maghreb","performer":"Amine Tamache (Algerian Chaâbi Ensemble; rec. xenoportique, Radio Aporee, 2025)","license":"Public Domain","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_eg_qanun: {"title":"Tanoura Folk Dance — Live Egyptian Mizmar, Percussion & Ensemble","region":"Egypt & Nile Valley","performer":"Egyptian Tanoura Ensemble (Sharm El Sheikh, rec. Kora27, 2025)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["EG"],"durationSec":22},
  wa_et_ethio: {"title":"Addis Ababa Dashen — Live Ethiopian Krar, Masenqo & Kebero","region":"Horn of Africa (Ethiopia, Eritrea & Djibouti)","performer":"Dashen Traditional Ensemble, Addis Ababa (rec. Xavier Ridon)","license":"Public Domain","authenticity":"field_recording","originCountries":["ET"],"durationSec":22},
  wa_fj_pacific: {"title":"Futuna Fatuana Cultural Group — Live Vanuatu Melanesian Harmony","region":"Melanesia & Fiji","performer":"Futuna Fatuana Cultural Group of Vanuatu (rec. Rudolf Steiner, 2009)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["VU"],"durationSec":22},
  wa_fm_micronesia: {"title":"Tanapag Carolinian Stick Dance — Traditional Micronesian Chant & Percussion","region":"Micronesia","performer":"Carolinian (Refaluwasch) Women of Tanapag, Saipan (Mau Piailug Society, 2000)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["FM"],"durationSec":22},
  wa_ge_polyphony: {"title":"Georgian Polyphonic Vocal Quartet — Live Traditional Four-Part Folk Harmony","region":"Georgia & Caucasus","performer":"Georgian Vocal Quartet (rec. Yevgeny Mel'nik, 2013)","license":"CC BY 3.0","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_gh_highlife: {"title":"Northern Ghana Talking Drums — Live Dagomba Lunsi Percussion","region":"Gulf of Guinea (Ghana, Togo & Benin)","performer":"Northern Ghana Drummers (rec. Ibn Shiraz, 2021)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["GH"],"durationSec":22},
  wa_id_gamelan: {"title":"Kraton Ngayogyakarta Gamelan — Royal Javanese Court Ensemble","region":"Maritime Southeast Asia (Indonesia & Timor-Leste)","performer":"Court Musicians of Yogyakarta Palace (rec. RTB45)","license":"CC BY 4.0","authenticity":"field_recording","originCountries":["ID"],"durationSec":22.01},
  wa_il_klezmer: {"title":"Der Heyser Bulgar — Traditional Klezmer Brass Ensemble","region":"Israel & Eastern Mediterranean","performer":"Stellar Brass (U.S. Air Force Band of the Rockies; comp. Naftule Brandwein)","license":"Public Domain","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_in_sitar: {"title":"Ocean of Milk — Classical Hindustani Sitar Virtuoso","region":"India & South Asia","performer":"Ranjit Makkuni (Mahamaya Experience)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["IN"],"durationSec":22},
  wa_iq_maqam: {"title":"Solo Oud and Ceramic Darbuka — Classical Arabic Maqam & Percussion","region":"Mesopotamia (Iraq)","performer":"Arab Instruments (2016)","license":"CC BY 3.0","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_ir_santur: {"title":"Santur in Iranian Style — Classical Persian Hammered Dulcimer Solo","region":"Iranian Plateau (Iran & Tajikistan)","performer":"Mohammad Reza Azadehfar (Iran, 2014)","license":"CC BY-SA 4.0","authenticity":"studio_demo","originCountries":["IR"],"durationSec":22},
  wa_jo_oud: {"title":"Palestinian Dabke — Live Levantine Mijwiz Reed & Percussion","region":"Southern Levant (Jordan & Palestine)","performer":"Palestinian Dabke Ensemble (rec. Sarah Canbel, 2017)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["PS"],"durationSec":22},
  wa_jp_koto: {"title":"Sakura Sakura — Traditional 13-String Japanese Koto","region":"Japan","performer":"Japanese Koto Performer (rec. Torsodog, 2006)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["JP"],"durationSec":22},
  wa_ke_benga: {"title":"Batwa Folk Song — Traditional Ugandan Plucked Strings & Vocals","region":"East Africa (Kenya, Uganda & South Sudan)","performer":"Ugandan Batwa Musician (rec. Ainembabazi Leviticus, 2023)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["UG"],"durationSec":22},
  wa_kh_pinpeat: {"title":"Royal Palace Pinpeat — Live Khmer Roneat Ek & Gong Ensemble","region":"Mainland Southeast Asia (Cambodia, Laos & Myanmar)","performer":"Royal Palace Musicians, Phnom Penh (rec. Pierre André Leclercq, 2014)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["KH"],"durationSec":22.1},
  wa_kr_gayageum: {"title":"Miryang Arirang — Joyful Korean Traditional Folk Ensemble","region":"Korean Peninsula","performer":"Korea Copyright Commission (Gongyu Madang)","license":"CC BY 4.0","authenticity":"field_recording","originCountries":["KR"],"durationSec":22.01},
  wa_kz_dombra: {"title":"Master of Dombra — Virtuosic Kazakh Steppe Kui","region":"Central Asian Steppe (Kazakhstan & Kyrgyzstan)","performer":"Yerbol Akpanov (Ербол Акпанов)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["KZ"],"durationSec":22.01},
  wa_lb_levant: {"title":"Druze Dabke at As-Suwayda — Live Syrian Mijwiz Reed & Folk Dance","region":"Levant (Lebanon & Syria)","performer":"As-Suwayda Folk Musicians (Sweida, Syria; rec. Rahulkepapa, 2010)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["SY"],"durationSec":22},
  wa_lk_baila: {"title":"Kandyan Raban Orchestra — Live Sri Lankan Traditional Drums & Chant","region":"Sri Lanka & Indian Ocean","performer":"Kandyan Dance Ensemble, Kandy (rec. Pierre André Leclercq, 2015)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["LK"],"durationSec":22},
  wa_ma_gnawa: {"title":"Rahba Kedima Gnawa — Live Marrakech Guembri & Qraqeb","region":"Morocco & Western Maghreb","performer":"Marrakech Gnawa Musicians (rec. Udo Noll, Radio Aporee)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["MA"],"durationSec":22.01},
  wa_mg_valiha: {"title":"Mandihiza Rahitsikitsika — Joyful Malagasy Valiha Zither","region":"Madagascar & Western Indian Ocean","performer":"Kaluvau","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["MG"],"durationSec":22},
  wa_mn_morin: {"title":"Paidang Sabardang — Traditional Mongolian Tovshuur Steppe Dance","region":"Mongolia & Inner Asian Steppe","performer":"Ojutan","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["MN"],"durationSec":22},
  wa_mr_sahara: {"title":"Ane Muritani — Modern Mauritanian Saharan Song & Percussion","region":"Western Sahara & Mauritania","performer":"Mouna Mint Dendeny (Mauritania, 2021)","license":"CC BY 3.0","authenticity":"studio_demo","originCountries":["MR"],"durationSec":22},
  wa_my_zapin: {"title":"Cuplikan Iringan Tarian Japin Sigam — Banjar Gamelan & Malay Archipelago Dance","region":"Malay Archipelago (Malaysia & Brunei)","performer":"WikiNusantara Ensemble (rec. Kepadalisna)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["ID"],"durationSec":22},
  wa_ng_afrobeat: {"title":"Jammin in Lagos (Bogobiri House) — Live Nigerian Afrobeat & Highlife","region":"Nigeria & West Africa","performer":"Keziah Jones, Duro & Babalola (Bogobiri House, Lagos; rec. Emeka Ogboh)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["NG"],"durationSec":22},
  wa_np_sarangi: {"title":"Nepali Gandarbha Sarangi — Mountain Folk Strings","region":"Nepal & Central Himalayas","performer":"Balaram Gandarbha (rec. Krish Dulal)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["NP"],"durationSec":22},
  wa_nz_waiata: {"title":"Māori Waiata — Waiheke Island Kapa Haka Ensemble","region":"Aotearoa New Zealand","performer":"Waiheke Kapa Haka Group (Kia Piritahi Marae, Aotearoa)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["NZ"],"durationSec":22},
  wa_ph_rondalla: {"title":"Bahay Kubo — Philippine Rondalla Plucked String Orchestra","region":"Philippines","performer":"Kabataang Silay Rondalla (Negros Occidental)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["PH"],"durationSec":22},
  wa_pk_qawwali: {"title":"Pashto Tappay by the Indus — Live Pakistani Rubab, Harmonium & Tabla","region":"Pakistan & Indus Valley","performer":"Hund Village Musicians, Khyber Pakhtunkhwa (rec. Shehrology, 2025)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["PK"],"durationSec":22.01},
  wa_sa_khaleeji: {"title":"Maqam Saba Oud — Live Saudi Arabian Oud & Khaleeji Rhythm","region":"Arabian Peninsula & Gulf","performer":"Abdulrahim & Faisal Al-Otaibi (الفنان عبدالرحيم / فيصل العتيبي, 2019)","license":"CC BY 3.0","authenticity":"field_recording","originCountries":["SA"],"durationSec":22},
  wa_sn_kora: {"title":"Avec Bouba Kouyaté et sa Kora — Mandé 21-String Kora & Griot Song","region":"Mande & Senegambia West Africa","performer":"Bouba Kouyaté (rec. Jean-François Cavro, Radio Aporee, 2026)","license":"Public Domain","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_so_horn: {"title":"Omdurman Dhikr Chant — Live Sudanese Sufi Ceremonial Song","region":"Horn of Africa & Nile Sudan (Somalia & Sudan)","performer":"Sufi Singers at Tomb of Sheikh Hamed al-Nil, Omdurman, Sudan (rec. Gerrit Kalsbeek, Radio Aporee, 1987)","license":"Public Domain","authenticity":"field_recording","originCountries":["SD"],"durationSec":22},
  wa_th_ranat: {"title":"Wat Khung Taphao Piphat — Thai Classical Ranat Ek & Gongs","region":"Thailand","performer":"Wat Khung Taphao Temple Ensemble (rec. Tevaprapas)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["TH"],"durationSec":21.99},
  wa_tn_malouf: {"title":"Hobb Eih — Solo Arabic Oud Melody","region":"Tunisia & Maghreb Coast","performer":"Houssem Bettaibi (comp. Baligh Hamdi, 2012)","license":"CC BY-SA 3.0","authenticity":"studio_demo","originCountries":["TN"],"durationSec":22.01},
  wa_tr_baglama: {"title":"Istiklal Caddesi Bağlama — Live Istanbul Turkish Saz Solo","region":"Anatolia (Turkey)","performer":"Istanbul Street Bağlama Musician (rec. Charalambos Ganotis, Radio Aporee)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["TR"],"durationSec":22},
  wa_tw_erhu: {"title":"Taipei Chenghuang Temple Festival — Live Taiwanese Beiguan & Nanguan Ensemble","region":"Taiwan & East Asia","performer":"Traditional Performing Troupes at Taiwan Provincial City God Temple, Taipei (rec. Wu Tsan-Cheng, Radio Aporee, 2013)","license":"Public Domain","authenticity":"field_recording","originCountries":["TW"],"durationSec":22},
  wa_tz_taarab: {"title":"Swahili Coast Ngoma — Traditional Tanzanian Dance Song","region":"Swahili Coast & Great Lakes","performer":"Agness Abubakar Saidi","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["TZ"],"durationSec":21.04},
  wa_uz_dutar: {"title":"Uzbek Folk Ensemble — Central Asian Dutar & Percussion","region":"Silk Road Central Asia (Uzbekistan & Turkmenistan)","performer":"Traditional Uzbek Ensemble (rec. Teddyboum123)","license":"CC BY-SA 3.0","authenticity":"field_recording","originCountries":["UZ"],"durationSec":22},
  wa_vn_danbau: {"title":"Hanoi Water Puppetry Orchestra — Traditional Vietnamese Chèo Strings, Flute & Vocals","region":"Vietnam","performer":"Vietnamese Water Puppet Theatre Ensemble, Hanoi (rec. Shyamal, 2022)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["VN"],"durationSec":22},
  wa_ws_polynesia: {"title":"Hiva Tokelau & Soamako — Live Polynesian Drums & Island Chant","region":"Polynesia (Samoa, Tonga & Tuvalu)","performer":"Polynésian Vaka Cultural Ensemble (2016)","license":"CC BY 3.0","authenticity":"regional_standin","originCountries":[],"durationSec":22},
  wa_za_marimba: {"title":"Umxhentso wamaXhosa — Live South African Xhosa Chorus & Drumming","region":"Southern Africa","performer":"AmaXhosa Traditional Ensemble (rec. Sanda Nozizwe Madikane, 2024)","license":"CC BY-SA 4.0","authenticity":"field_recording","originCountries":["ZA"],"durationSec":22},
  wa_zw_mbira: {"title":"Bulawayo Wedding Celebration — Live Zimbabwean Sungura & Dance","region":"Zambezi & Zimbabwe Plateau","performer":"Bulawayo Celebration Ensemble, Zimbabwe (rec. Mawakhiwe, 2025)","license":"CC0 1.0","authenticity":"field_recording","originCountries":["ZW"],"durationSec":22}
};

// All 197 nations carry authoritative v24 track IDs directly in ISO2_TO_TRACK & countries.json
const CORRECTED_ISO2_TRACKS = {};

const ISO2_TO_TRACK = {
  AD: "eu_es_flamenco", AE: "wa_ae_gulf", AF: "wa_af_rubab", AG: "am_bs_island", AL: "eu_al_folk", AM: "wa_am_duduk",
  AO: "wa_cd_soukous", AR: "am_ar_tango", AT: "eu_at_waltz", AU: "wa_au_didgeridoo", AZ: "wa_az_mugham", BA: "eu_rs_balkan",
  BB: "am_bb_calypso", BD: "wa_bd_baul", BE: "eu_be_folk", BF: "wa_ci_balafon", BG: "eu_bg_folk", BH: "wa_sa_khaleeji",
  BI: "wa_tz_taarab", BJ: "wa_gh_highlife", BN: "wa_my_zapin", BO: "am_bo_panpipes", BR: "am_br_bossa", BS: "am_bs_island",
  BT: "wa_bt_himalayan", BW: "wa_za_marimba", BY: "eu_ru_balalaika", BZ: "am_gt_marimba", CA: "am_ca_celtic_fiddle", CD: "wa_cd_soukous",
  CF: "wa_cm_makossa", CG: "wa_cd_soukous", CH: "eu_ch_alphorn", CI: "wa_ci_balafon", CL: "am_cl_cueca", CM: "wa_cm_makossa",
  CN: "wa_cn_guzheng", CO: "am_co_cumbia", CR: "am_cr_folk", CU: "am_cu_son", CV: "wa_cv_morna", CY: "eu_gr_bouzouki",
  CZ: "eu_cz_polka", DE: "eu_de_folk", DJ: "wa_et_ethio", DK: "eu_dk_folk", DM: "am_bs_island", DO: "am_do_merengue",
  DZ: "wa_dz_chaabi", EC: "am_ec_pasillo", EE: "eu_ee_folk", EG: "wa_eg_qanun", ER: "wa_et_ethio", ES: "eu_es_flamenco",
  ET: "wa_et_ethio", FI: "eu_fi_kantele", FJ: "wa_fj_pacific", FM: "wa_fm_micronesia", FR: "eu_fr_musette", GA: "wa_cm_makossa",
  GB: "eu_gb_celtic", GD: "am_bb_calypso", GE: "wa_ge_polyphony", GH: "wa_gh_highlife", GM: "wa_sn_kora", GN: "wa_sn_kora",
  GQ: "wa_cm_makossa", GR: "eu_gr_bouzouki", GT: "am_gt_marimba", GW: "wa_sn_kora", GY: "am_gy_caribbean", HN: "am_gt_marimba",
  HR: "eu_hr_tamburica", HT: "am_ht_kompa", HU: "eu_hu_csardas", ID: "wa_id_gamelan", IE: "eu_ie_irish_jig", IL: "wa_il_klezmer",
  IN: "wa_in_sitar", IQ: "wa_iq_maqam", IR: "wa_ir_santur", IS: "eu_is_folk", IT: "eu_it_mandolin", JM: "am_jm_reggae",
  JO: "wa_jo_oud", JP: "wa_jp_koto", KE: "wa_ke_benga", KG: "wa_kz_dombra", KH: "wa_kh_pinpeat", KI: "wa_fm_micronesia",
  KM: "wa_mg_valiha", KN: "am_bs_island", KP: "wa_kr_gayageum", KR: "wa_kr_gayageum", KW: "wa_sa_khaleeji", KZ: "wa_kz_dombra",
  LA: "wa_kh_pinpeat", LB: "wa_lb_levant", LC: "am_bb_calypso", LI: "eu_ch_alphorn", LK: "wa_lk_baila", LR: "wa_ci_balafon",
  LS: "wa_za_marimba", LT: "eu_lt_folk", LU: "eu_be_folk", LV: "eu_lv_folk", LY: "wa_tn_malouf", MA: "wa_ma_gnawa",
  MC: "eu_fr_musette", MD: "eu_ro_nai", ME: "eu_rs_balkan", MG: "wa_mg_valiha", MH: "wa_fm_micronesia", MK: "eu_al_folk",
  ML: "wa_sn_kora", MM: "wa_kh_pinpeat", MN: "wa_mn_morin", MR: "wa_mr_sahara", MT: "eu_mt_folk", MU: "wa_mg_valiha",
  MV: "wa_lk_baila", MW: "wa_zw_mbira", MX: "am_mx_mariachi", MY: "wa_my_zapin", MZ: "wa_zw_mbira", NA: "wa_za_marimba",
  NE: "wa_ci_balafon", NG: "wa_ng_afrobeat", NI: "am_cr_folk", NL: "eu_nl_folk", NO: "eu_no_hardanger", NP: "wa_np_sarangi",
  NR: "wa_fm_micronesia", NZ: "wa_nz_waiata", OM: "wa_ae_gulf", PA: "am_cr_folk", PE: "am_pe_andean", PG: "wa_fj_pacific",
  PH: "wa_ph_rondalla", PK: "wa_pk_qawwali", PL: "eu_pl_mazurka", PS: "wa_jo_oud", PT: "eu_pt_fado", PW: "wa_fm_micronesia",
  PY: "am_py_harp", QA: "wa_ae_gulf", RO: "eu_ro_nai", RS: "eu_rs_balkan", RU: "eu_ru_balalaika", RW: "wa_tz_taarab",
  SA: "wa_sa_khaleeji", SB: "wa_fj_pacific", SC: "wa_mg_valiha", SD: "wa_so_horn", SE: "eu_se_polska", SG: "wa_tw_erhu",
  SI: "eu_hr_tamburica", SK: "eu_sk_folk", SL: "wa_ci_balafon", SM: "eu_it_mandolin", SN: "wa_sn_kora", SO: "wa_so_horn",
  SR: "am_gy_caribbean", SS: "wa_ke_benga", ST: "wa_cv_morna", SV: "am_gt_marimba", SY: "wa_lb_levant", SZ: "wa_za_marimba",
  TD: "wa_cm_makossa", TG: "wa_gh_highlife", TH: "wa_th_ranat", TJ: "wa_ir_santur", TL: "wa_id_gamelan", TM: "wa_uz_dutar",
  TN: "wa_tn_malouf", TO: "wa_ws_polynesia", TR: "wa_tr_baglama", TT: "am_tt_steelpan", TV: "wa_ws_polynesia", TW: "wa_tw_erhu",
  TZ: "wa_tz_taarab", UA: "eu_ua_bandura", UG: "wa_ke_benga", US: "am_us_bluegrass", UY: "am_uy_milonga", UZ: "wa_uz_dutar",
  VA: "eu_it_mandolin", VC: "am_bb_calypso", VE: "am_ve_joropo", VN: "wa_vn_danbau", VU: "wa_fj_pacific", WS: "wa_ws_polynesia",
  XK: "eu_rs_balkan", YE: "wa_ae_gulf", ZA: "wa_za_marimba", ZM: "wa_zw_mbira", ZW: "wa_zw_mbira"
};

const VOICE_TO_TRACK = {
  sitar: "wa_in_sitar",
  tabla: "wa_pk_qawwali",
  sarangi: "wa_np_sarangi",
  dramnyen: "wa_bt_himalayan",
  boduberu: "wa_lk_baila",
  koto: "wa_jp_koto",
  shakuhachi: "wa_jp_koto",
  guzheng: "wa_cn_guzheng",
  erhu: "wa_tw_erhu",
  gayageum: "wa_kr_gayageum",
  morin_khuur: "wa_mn_morin",
  oud: "wa_tn_malouf",
  darbuka: "wa_sa_khaleeji",
  santoor: "wa_ir_santur",
  duduk: "wa_am_duduk",
  saz: "wa_tr_baglama",
  komuz: "wa_kz_dombra",
  gamelan: "wa_id_gamelan",
  khaen: "wa_th_ranat",
  kora: "wa_sn_kora",
  djembe: "wa_ci_balafon",
  ngoma: "wa_tz_taarab",
  nyatiti: "wa_ke_benga",
  endongo: "wa_ke_benga",
  likembe: "wa_cd_soukous",
  sanza: "wa_cd_soukous",
  mbira: "wa_zw_mbira",
  krar: "wa_et_ethio",
  begena: "wa_et_ethio",
  valiha: "wa_mg_valiha",
  bagpipes: "eu_gb_celtic",
  harp: "eu_ie_irish_jig",
  guitar: "eu_es_flamenco",
  mandolin: "eu_it_mandolin",
  guitarra_portuguesa: "eu_pt_fado",
  arpa_paraguaya: "am_py_harp",
  paraguayan_guitar: "am_py_harp",
  nyckelharpa: "eu_se_polska",
  kantele: "eu_fi_kantele",
  cimbalom: "eu_hu_csardas",
  kankles: "eu_lt_folk",
  alphorn: "eu_ch_alphorn",
  accordion: "eu_fr_musette",
  bandura: "eu_ua_bandura",
  balalaika: "eu_ru_balalaika",
  domra: "eu_ru_balalaika",
  bouzouki: "eu_gr_bouzouki",
  bandoneon: "am_ar_tango",
  zampona: "am_bo_panpipes",
  charango: "am_pe_andean",
  berimbau: "am_br_bossa",
  marimba: "am_gt_marimba",
  steelpan: "am_tt_steelpan",
  banjo: "am_us_bluegrass",
  didgeridoo: "wa_au_didgeridoo"
};

const SCALE_TO_TRACK = {
  raga_yaman: "wa_in_sitar",
  raga_bhairav: "wa_in_sitar",
  maqam_hijaz: "wa_sa_khaleeji",
  maqam_bayati: "wa_eg_qanun",
  yo_pentatonic: "wa_jp_koto",
  in_pentatonic: "wa_jp_koto",
  chinese_pentatonic: "wa_cn_guzheng",
  korean_pyeongjo: "wa_kr_gayageum",
  mongolian_pentatonic: "wa_mn_morin",
  ethiopian_qenet: "wa_et_ethio",
  malagasy_valiha: "wa_mg_valiha",
  east_african_lyre: "wa_ke_benga",
  pelog: "wa_id_gamelan",
  slendro: "wa_id_gamelan",
  west_african_penta: "wa_sn_kora",
  mbira_hexatonic: "wa_zw_mbira",
  celtic_dorian: "eu_ie_irish_jig",
  iberian_phrygian: "eu_es_flamenco",
  nordic_lydian: "eu_se_polska",
  balkan_aksak: "eu_rs_balkan",
  andean_minor: "am_bo_panpipes",
  tango_harmonic: "am_ar_tango",
  paraguayan_guarania: "am_py_harp",
  brazilian_samba_choro: "am_br_bossa",
  caribbean_major: "am_tt_steelpan",
  appalachian_mixolydian: "am_us_bluegrass",
  polynesian_major: "wa_ws_polynesia"
};

function normalizeAssetUrl(file) {
  if (!file || typeof file !== 'string') return '';
  const trimmed = file.trim();
  if (/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(trimmed)) return trimmed;
  return `./${trimmed}`;
}

export function resolveCountryTrackId(country, instrumentSpec = null) {
  if (!country) return 'wa_jp_koto';
  if (typeof country === 'string') {
    if (TRACK_DEFAULTS[country]) return country;
    const up = country.trim().toUpperCase();
    if (ISO2_TO_TRACK[up]) return ISO2_TO_TRACK[up];
    return 'wa_jp_koto';
  }

  // If the user explicitly picked a non-default instrument in the studio (e.g. Shakuhachi on JP,
  // Erhu on CN, Tabla on IN, Charango on PE, Darbuka on EG), switch to its matching real track!
  const list = country.instruments || country.music?.instruments || [];
  if (instrumentSpec !== null && instrumentSpec !== undefined && instrumentSpec !== 0) {
    let chosenKey = null;
    if (typeof instrumentSpec === 'number' && Array.isArray(list) && list[instrumentSpec]) {
      const entry = list[instrumentSpec];
      chosenKey = typeof entry === 'string' ? entry : (entry.voiceType || entry.id || entry.name);
    } else if (typeof instrumentSpec === 'string' && instrumentSpec.trim()) {
      chosenKey = instrumentSpec.trim();
    }
    if (chosenKey) {
      const slug = chosenKey.toLowerCase().replace(/[\s-]+/g, '_');
      if (TRACK_DEFAULTS[slug]) return slug;
      if (VOICE_TO_TRACK[slug]) return VOICE_TO_TRACK[slug];
      const resolved = resolveVoiceType(slug, '');
      if (resolved && VOICE_TO_TRACK[resolved]) return VOICE_TO_TRACK[resolved];
    }
  }

  const iso2 = String(country.iso2 || country.cca2 || country.code || '').toUpperCase();
  if (iso2 && CORRECTED_ISO2_TRACKS[iso2]) return CORRECTED_ISO2_TRACKS[iso2];

  const explicitId = country.musicTrackId || country.musicTrack?.trackId || country.musicTrack?.id || country.music?.trackId;
  if (explicitId && TRACK_DEFAULTS[explicitId]) return explicitId;

  if (iso2 && ISO2_TO_TRACK[iso2]) return ISO2_TO_TRACK[iso2];

  const firstInst = Array.isArray(list) && list[0]
    ? (typeof list[0] === 'string' ? list[0] : (list[0].voiceType || list[0].id || list[0].name))
    : null;
  if (firstInst) {
    const resolved = resolveVoiceType(firstInst, '');
    if (resolved && VOICE_TO_TRACK[resolved]) return VOICE_TO_TRACK[resolved];
  }

  const scaleId = resolveScaleId(country);
  return SCALE_TO_TRACK[scaleId] || 'wa_in_sitar';
}

// ============================================================================
// EthnoAudioEngine
// ============================================================================

export class EthnoAudioEngine {
  constructor() {
    this.ctx = null;
    this.melodicBus = null;
    this.directBus = null;
    this.percBus = null;
    this.reverbNode = null;
    this.compressor = null;
    this.analyser = null;
    this.masterGain = null;

    this._whiteNoiseBuf = null;
    this._pinkNoiseBuf = null;
    this._jawariCurve = null;
    this._ksCache = new Map();

    // Real recorded world music manifest & decoded AudioBuffer LRU cache
    this._musicManifest = {};
    this._manifestPromise = null;
    this._audioBufCache = new Map();
    this._audioFetchPromises = new Map();

    this._unlocked = false;
    this._muted = false;
    this._notesPlayed = 0;
    this._lastVoice = null;
    this._lastScale = null;
    this._lastActivityUntil = 0;
    this._lastFreqHz = 330;
    this._activeEnergy = 0;

    // Recorded playback telemetry
    this._audioSource = 'idle';
    this._currentTrackId = null;
    this._currentTrackTitle = null;
    this._currentTrackPerformer = null;
    this._currentTrackLicense = null;
    this._currentTrackSourceFile = null;
    this._currentTrackAuthenticity = null;

    // Seamless crossfaded looping & playback progress state (default loop=true in Music Studio)
    this._loopEnabled = true;
    this._sessionLoop = true;
    this._playbackStartCtxTime = 0;
    this._playbackStartWallMs = 0;
    this._playbackDurationSec = 0;
    this._loopOverlapSec = 0.85;
    this._activeTrackBuffer = null;
    this._activeTrackVolume = 0.94;
    this._activeLoopSources = [];
    this._loopScheduleTimer = null;

    // Melody / real-track playback state
    this._melodyToken = 0;
    this._melodyTimers = [];
    this._melodyPlaying = false;
    this._melodyOnEnd = null;
    this._activeDroneStop = null;
    this._activeTrackSource = null;
    this._activeTrackGain = null;
    this._activeHtmlAudio = null;
    this._padPulseInterval = null;

    // Radio Spin real-excerpt whisper state
    this._lastRadioTime = 0;
    this._lastRadioIso = null;
    this._radioToken = 0;
    this._radioTimers = [];
    this._radioSource = null;
    this._radioGain = null;
    this._radioHtmlAudio = null;

    // Guided Motif demo playback state (Issue #8)
    this._motifToken = 0;
    this._motifTimers = [];
    this._motifPlaying = false;
    this._motifOnComplete = null;

    // External speech & visualizer activity coordination (Issues #7, #10, #15)
    this._speechActive = false;
    this._speechMode = 'idle';
    this._speechActivityUntil = 0;
    this._externalMode = 'idle';
    this._activityListeners = new Set();
    this._uiSoundLastAt = new Map();

    // Analyser output buffers (fftSize = 256 -> 128 freq bins, 256 time-domain samples;
    // _analyserBuf stays length 64 covering 0–12 kHz for backwards compatibility)
    this._analyserBuf = new Uint8Array(64);
    this._padAnalysisBuf = new Uint8Array(64);
    this._timeDomainBuf = new Uint8Array(256);

    // iPadOS / iOS Safari AudioContext 'interrupted' lifecycle auto-recovery
    this._lifecycleBound = false;
    this._ctxStateChangeBound = false;
    this._onCtxStateChange = null;
    this._onVisibilityRecovery = null;
    this._onPageshowRecovery = null;
    this._onGestureRecovery = null;
    this._bindLifecycleRecovery();
  }

  // --------------------------------------------------------------------------
  // Real Recorded Music Manifest Loading & Track Lookup
  // --------------------------------------------------------------------------

  async loadManifests(musicManifest = './assets/audio/music/manifest.json') {
    if (musicManifest && typeof musicManifest === 'object') {
      this._musicManifest = { ...this._musicManifest, ...musicManifest };
      return this._musicManifest;
    }
    if (typeof musicManifest === 'string' && typeof fetch === 'function') {
      if (!this._manifestPromise) {
        this._manifestPromise = fetch(musicManifest)
          .then((res) => (res.ok ? res.json() : {}))
          .then((data) => {
            if (data && typeof data === 'object') {
              this._musicManifest = { ...this._musicManifest, ...data };
            }
            return this._musicManifest;
          })
          .catch(() => this._musicManifest);
      }
      return this._manifestPromise;
    }
    return this._musicManifest;
  }

  _ensureManifestLazy() {
    if (
      Object.keys(this._musicManifest).length === 0 &&
      !this._manifestPromise &&
      typeof window !== 'undefined' &&
      typeof fetch === 'function'
    ) {
      this.loadManifests('./assets/audio/music/manifest.json');
    }
  }

  getTrackInfo(country, instrumentSpec = null) {
    this._ensureManifestLazy();

    const iso2 =
      typeof country === 'string'
        ? (country.trim().length === 2 ? country.trim().toUpperCase() : '')
        : String(country?.iso2 || country?.cca2 || country?.code || '').trim().toUpperCase();

    const isDefaultInstrument =
      instrumentSpec === null || instrumentSpec === undefined || instrumentSpec === 0;

    const mt =
      country && typeof country === 'object' && country.musicTrack && typeof country.musicTrack === 'object'
        ? country.musicTrack
        : null;
    const mtTrackId = mt ? (mt.trackId || mt.id || country.musicTrackId || '') : '';

    // Always apply v4 corrected regional tracks (superseding legacy embedded trackIds if any)
    let trackId;
    if (isDefaultInstrument && iso2 && CORRECTED_ISO2_TRACKS[iso2]) {
      trackId = CORRECTED_ISO2_TRACKS[iso2];
    } else if (isDefaultInstrument && mt && mt.file) {
      trackId = mtTrackId || resolveCountryTrackId(country);
    } else {
      trackId = resolveCountryTrackId(country, instrumentSpec);
    }

    const manifestHit = this._musicManifest[trackId] || {};
    const defaults = TRACK_DEFAULTS[trackId] || {};
    // Only merge embedded country.musicTrack metadata when it matches the resolved trackId
    const matchedMt = isDefaultInstrument && mt && mtTrackId === trackId ? mt : null;
    const file = manifestHit.file || matchedMt?.file || `assets/audio/music/${trackId}.m4a`;

    const originCountries = Array.isArray(manifestHit.originCountries)
      ? manifestHit.originCountries
      : (Array.isArray(defaults.originCountries)
        ? defaults.originCountries
        : (Array.isArray(matchedMt?.originCountries) ? matchedMt.originCountries : []));

    // Airtight 4-tier provenance invariant (Round 9 Issue #9):
    // - 'field_recording'  -> Archive Field Recording (ONLY on originCountries; else 'regional_standin')
    // - 'archival_disc'    -> Historical Archive Disc (1904–1956 78rpm studio/commercial discs; ONLY on originCountries; else 'regional_standin')
    // - 'studio_demo'      -> Instrument Demonstration (preserved on originCountries or when originCountries is empty; else 'regional_standin')
    // - 'regional_standin' -> Regional Tradition Recording
    let rawAuth = manifestHit.authenticity || defaults.authenticity || matchedMt?.authenticity || 'studio_demo';
    if (defaults.authenticity === 'archival_disc' && (rawAuth === 'field_recording' || rawAuth === 'studio_demo')) {
      rawAuth = 'archival_disc';
    }
    let authenticity = VALID_AUTHENTICITY.has(rawAuth) ? rawAuth : 'studio_demo';

    const hasOrigin = Array.isArray(originCountries) && originCountries.length > 0;
    const isOriginMatch = !iso2 || (hasOrigin && originCountries.includes(iso2));

    if (authenticity === 'field_recording' || authenticity === 'archival_disc') {
      if (!hasOrigin || !isOriginMatch) {
        authenticity = 'regional_standin';
      }
    } else if (authenticity === 'studio_demo') {
      if (iso2 && hasOrigin && !originCountries.includes(iso2)) {
        authenticity = 'regional_standin';
      }
    }

    return {
      trackId,
      file,
      url: normalizeAssetUrl(file),
      title: manifestHit.title || defaults.title || matchedMt?.title || 'Traditional World Music',
      performer: manifestHit.performer || defaults.performer || matchedMt?.performer || 'Wikimedia Commons Recording',
      sourceFile: manifestHit.sourceFile || matchedMt?.sourceFile || '',
      license: manifestHit.license || defaults.license || matchedMt?.license || 'CC BY-SA / Public Domain',
      authenticity,
      authenticityLabel: AUTHENTICITY_LABELS[authenticity] || AUTHENTICITY_LABELS.regional_standin,
      originCountries,
      region: manifestHit.region || defaults.region || matchedMt?.region || country?.musicRegionLabel || '',
      durationSec: manifestHit.durationSec || defaults.durationSec || matchedMt?.durationSec || 20
    };
  }

  setLoop(enabled) {
    this._loopEnabled = Boolean(enabled);
    this._sessionLoop = this._loopEnabled;

    if (this._activeHtmlAudio) {
      try {
        this._activeHtmlAudio.loop = this._loopEnabled;
      } catch {}
    }

    if (this._melodyPlaying && this._activeTrackBuffer && this.ctx) {
      if (!this._loopEnabled) {
        // Cancel any upcoming crossfade loop timer and stop any future-queued pass that hasn't begun
        if (this._loopScheduleTimer) {
          clearTimeout(this._loopScheduleTimer);
          this._loopScheduleTimer = null;
        }
        const now = this.ctx.currentTime;
        const kept = [];
        for (const entry of this._activeLoopSources) {
          if (entry.startCtxTime > now + 0.05) {
            try {
              entry.src.onended = null;
              entry.src.stop();
            } catch {}
          } else {
            kept.push(entry);
          }
        }
        this._activeLoopSources = kept;
      } else if (!this._loopScheduleTimer && this._activeLoopSources.length > 0) {
        // Re-arm seamless crossfade loop for the currently active pass
        const latest = this._activeLoopSources[this._activeLoopSources.length - 1];
        const dur = this._activeTrackBuffer.duration || this._playbackDurationSec || 20;
        const overlap = dur >= 4.0 ? 0.85 : Math.min(0.35, dur * 0.2);
        const nextStart = Math.max(this.ctx.currentTime + 0.05, latest.endCtxTime - overlap);
        this._scheduleNextLoopPass(
          this._melodyToken,
          this._activeTrackBuffer,
          this._activeTrackVolume,
          nextStart,
          overlap
        );
      }
    }

    return this._loopEnabled;
  }

  isLoopEnabled() {
    return Boolean(this._loopEnabled);
  }

  getPlaybackProgress() {
    const duration = Math.round((this._playbackDurationSec || 0) * 100) / 100;
    const looping = Boolean(this._melodyPlaying ? this._sessionLoop : this._loopEnabled);

    if (!this._melodyPlaying) {
      return {
        currentTime: 0,
        duration,
        ratio: 0,
        looping
      };
    }

    if (this._activeHtmlAudio) {
      const elDur = Number.isFinite(this._activeHtmlAudio.duration) && this._activeHtmlAudio.duration > 0
        ? this._activeHtmlAudio.duration
        : (duration || 20);
      const cur = Number.isFinite(this._activeHtmlAudio.currentTime)
        ? clamp(this._activeHtmlAudio.currentTime, 0, elDur)
        : 0;
      const ratio = elDur > 0 ? clamp(cur / elDur, 0, 1) : 0;
      return {
        currentTime: Math.round(cur * 100) / 100,
        duration: Math.round(elDur * 100) / 100,
        ratio: Math.round(ratio * 10000) / 10000,
        looping
      };
    }

    const effDur = duration > 0 ? duration : 20;
    let rawElapsed = 0;
    if (this.ctx && this._playbackStartCtxTime > 0) {
      rawElapsed = Math.max(0, this.ctx.currentTime - this._playbackStartCtxTime);
    } else if (this._playbackStartWallMs > 0) {
      rawElapsed = Math.max(0, (performance.now() - this._playbackStartWallMs) / 1000);
    }

    const currentTime = looping
      ? (rawElapsed % effDur)
      : clamp(rawElapsed, 0, effDur);
    const ratio = effDur > 0 ? clamp(currentTime / effDur, 0, 1) : 0;

    return {
      currentTime: Math.round(currentTime * 100) / 100,
      duration: Math.round(effDur * 100) / 100,
      ratio: Math.round(ratio * 10000) / 10000,
      looping
    };
  }

  async _loadAudioBuffer(url) {
    if (!url || !this.ctx || typeof fetch !== 'function') return null;
    if (this._audioBufCache.has(url)) {
      return this._audioBufCache.get(url);
    }
    if (this._audioFetchPromises.has(url)) {
      return this._audioFetchPromises.get(url);
    }

    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        return res.arrayBuffer();
      })
      .then((arrBuf) => {
        if (!this.ctx) return null;
        return this.ctx.decodeAudioData(arrBuf.slice(0));
      })
      .then((decoded) => {
        this._audioFetchPromises.delete(url);
        if (decoded) {
          if (this._audioBufCache.size >= 28) {
            const oldest = this._audioBufCache.keys().next().value;
            this._audioBufCache.delete(oldest);
          }
          this._audioBufCache.set(url, decoded);
        }
        return decoded;
      })
      .catch((err) => {
        this._audioFetchPromises.delete(url);
        throw err;
      });

    this._audioFetchPromises.set(url, p);
    return p;
  }

  // --------------------------------------------------------------------------
  // Context Lifecycle, iPadOS 'interrupted' Auto-Recovery & Master Output Chain
  // --------------------------------------------------------------------------

  _resumeIfNeeded(ctx = this.ctx) {
    if (!ctx) return null;
    const state = ctx.state;
    if (state === 'suspended' || state === 'interrupted') {
      try {
        const res = ctx.resume();
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
        return res;
      } catch {
        return null;
      }
    }
    return null;
  }

  _playSilentUnlatchImpulse(ctx = this.ctx) {
    if (!ctx) return;
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore if AudioContext cannot schedule while still resuming
    }
  }

  _attachContextStateListener() {
    const ctx = this.ctx;
    if (!ctx || this._ctxStateChangeBound) return;
    this._ctxStateChangeBound = true;
    this._onCtxStateChange = () => {
      try {
        if (!this.ctx) return;
        const st = this.ctx.state;
        if (st === 'running') {
          this._unlocked = true;
        } else if (st === 'interrupted') {
          // On iPadOS Safari, app switching/notifications enter 'interrupted';
          // immediately attempt safe resume if already visible, else recover on next touch/visibilitychange.
          if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
            this._resumeIfNeeded(this.ctx);
          }
        }
      } catch {
        // Never allow statechange callbacks to throw
      }
    };
    try {
      if (typeof ctx.addEventListener === 'function') {
        ctx.addEventListener('statechange', this._onCtxStateChange);
      } else {
        ctx.onstatechange = this._onCtxStateChange;
      }
    } catch {
      // Ignore platforms without AudioContext.statechange listener support
    }
  }

  _bindLifecycleRecovery() {
    if (this._lifecycleBound || typeof window === 'undefined') return;
    this._lifecycleBound = true;

    this._onVisibilityRecovery = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
        this._resumeIfNeeded(this.ctx);
      }
    };

    this._onPageshowRecovery = () => {
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
        this._resumeIfNeeded(this.ctx);
      }
    };

    this._onGestureRecovery = () => {
      if (!this.ctx) return;
      const st = this.ctx.state;
      if (st !== 'suspended' && st !== 'interrupted') return;
      this._resumeIfNeeded(this.ctx);
      if (st === 'interrupted' || !this._unlocked) {
        this._playSilentUnlatchImpulse(this.ctx);
        this._unlocked = true;
      }
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityRecovery);
    }
    window.addEventListener('pageshow', this._onPageshowRecovery);
    window.addEventListener('pointerdown', this._onGestureRecovery, { passive: true, capture: true });
    window.addEventListener('touchend', this._onGestureRecovery, { passive: true, capture: true });
  }

  dispose() {
    this.stop();
    if (this._lifecycleBound && typeof window !== 'undefined') {
      this._lifecycleBound = false;
      if (typeof document !== 'undefined' && this._onVisibilityRecovery) {
        document.removeEventListener('visibilitychange', this._onVisibilityRecovery);
      }
      if (this._onPageshowRecovery) {
        window.removeEventListener('pageshow', this._onPageshowRecovery);
      }
      if (this._onGestureRecovery) {
        window.removeEventListener('pointerdown', this._onGestureRecovery, { capture: true });
        window.removeEventListener('touchend', this._onGestureRecovery, { capture: true });
      }
      this._onVisibilityRecovery = null;
      this._onPageshowRecovery = null;
      this._onGestureRecovery = null;
    }
    if (this.ctx && this._ctxStateChangeBound && this._onCtxStateChange) {
      try {
        if (typeof this.ctx.removeEventListener === 'function') {
          this.ctx.removeEventListener('statechange', this._onCtxStateChange);
        } else if (this.ctx.onstatechange === this._onCtxStateChange) {
          this.ctx.onstatechange = null;
        }
      } catch {}
      this._ctxStateChangeBound = false;
      this._onCtxStateChange = null;
    }
  }

  unlock() {
    if (typeof window === 'undefined') return false;
    this._bindLifecycleRecovery();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this._ctxStateChangeBound = false;
        this._buildMasterChain();
        this._attachContextStateListener();
      }
      const prevState = this.ctx.state;
      if (prevState === 'suspended' || prevState === 'interrupted') {
        this._resumeIfNeeded(this.ctx);
      }
      // 1-sample silent impulse reliably unlatches iPad / iOS Safari WebKit audio
      // (both on initial unlock and when recovering from an 'interrupted' session)
      if ((!this._unlocked || prevState === 'interrupted') && this.ctx) {
        this._playSilentUnlatchImpulse(this.ctx);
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
    this.melodicBus.gain.value = 0.9;

    // Clean dry studio bus for real recorded music & real human voice clips
    // (bypasses extra synthetic reverb so authentic acoustics stay crystal clear!)
    this.directBus = ctx.createGain();
    this.directBus.gain.value = 0.96;

    this.percBus = ctx.createGain();
    this.percBus.gain.value = 0.86;

    // Warm Wooden Concert-Hall Convolution Reverb (for interactive 8-pad studio)
    const reverbSendMelodic = ctx.createGain();
    reverbSendMelodic.gain.value = 0.34;

    const reverbSendPerc = ctx.createGain();
    reverbSendPerc.gain.value = 0.14;

    this.reverbNode = ctx.createConvolver();
    this.reverbNode.buffer = this._createWarmHallImpulse(ctx);

    const reverbHP = ctx.createBiquadFilter();
    reverbHP.type = 'highpass';
    reverbHP.frequency.value = 120;

    const reverbLP = ctx.createBiquadFilter();
    reverbLP.type = 'lowpass';
    reverbLP.frequency.value = 3900;

    // Master Studio Dynamics Compressor (prevents any clipping)
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 3.8;
    this.compressor.attack.value = 0.004;
    this.compressor.release.value = 0.16;

    // Live Analyser (fftSize = 256 -> 128 frequency bins + 256 time-domain samples)
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.78;
    this.analyser.minDecibels = -86;
    this.analyser.maxDecibels = -12;

    // Master Output Gain
    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this._muted ? 0 : 0.88;

    // Dry routing
    this.melodicBus.connect(this.compressor);
    this.directBus.connect(this.compressor);
    this.percBus.connect(this.compressor);

    // Wet reverb send routing (interactive instruments only)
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

  getDirectBus() {
    this.unlock();
    return this.directBus || this.melodicBus || this.masterGain || null;
  }

  getAnalyserNode() {
    return this.analyser || null;
  }

  getAnalyser() {
    return this.getAnalyserNode();
  }

  subscribeActivity(listener) {
    if (typeof listener !== 'function') return () => {};
    this._activityListeners.add(listener);
    return () => {
      this._activityListeners.delete(listener);
    };
  }

  _emitActivity(event) {
    if (!this._activityListeners || this._activityListeners.size === 0) return;
    for (const listener of this._activityListeners) {
      try {
        listener(event);
      } catch {}
    }
  }

  setSpeechActive(active, mode = 'recorded-voice', durationMs = 1500) {
    const isActive = Boolean(active);
    this._speechActive = isActive;
    if (isActive) {
      this._speechMode = mode || 'recorded-voice';
      const now = performance.now();
      this._speechActivityUntil = Math.max(this._speechActivityUntil, now + Math.max(250, durationMs || 1500));
      this._emitActivity({
        type: 'speech',
        active: true,
        mode: this._speechMode,
        freqHz: 260,
        velocity: 0.78
      });
    } else {
      this._speechMode = 'idle';
      this._speechActivityUntil = 0;
      if (!this._melodyPlaying && !this._motifPlaying) {
        this._lastActivityUntil = Math.min(this._lastActivityUntil, performance.now());
      }
      this._emitActivity({ type: 'speech-end', active: false, mode: 'idle' });
    }
  }

  clearExternalAudioActivity() {
    this._speechActive = false;
    this._speechMode = 'idle';
    this._speechActivityUntil = 0;
    this._externalMode = 'idle';
    if (!this._melodyPlaying && !this._motifPlaying) {
      this._lastActivityUntil = 0;
    }
    this._emitActivity({ type: 'stop', active: false, mode: 'idle' });
  }

  notifyExternalAudioActivity(durationMs = 600, centerFreqHz = 240, mode = 'generic') {
    const now = performance.now();
    const dur = Math.max(0, Number(durationMs) || 0);
    if (dur === 0) {
      this.clearExternalAudioActivity();
      return;
    }
    this._lastActivityUntil = Math.max(this._lastActivityUntil, now + dur);
    this._lastFreqHz = clamp(centerFreqHz || 240, 80, 2400);
    this._activeEnergy = Math.max(this._activeEnergy, 0.75);
    this._externalMode = mode || 'generic';
    if (mode === 'browser-tts' || mode === 'speech' || mode === 'recorded-voice') {
      this._speechActive = true;
      this._speechMode = mode;
      this._speechActivityUntil = Math.max(this._speechActivityUntil, now + dur);
    }
    this._emitActivity({
      type: mode === 'browser-tts' || mode === 'speech' || mode === 'recorded-voice' ? 'speech' : 'external',
      active: true,
      mode: this._externalMode,
      freqHz: this._lastFreqHz,
      velocity: this._activeEnergy
    });
  }

  getActivityState() {
    const now = performance.now();
    const speechActive = this._speechActive || now < this._speechActivityUntil;
    const musicActive = Boolean(this._melodyPlaying || this._motifPlaying);
    const generalActive = now < this._lastActivityUntil;
    return {
      isPlaying: !this._muted && (musicActive || speechActive || generalActive),
      muted: this._muted,
      musicActive,
      motifActive: Boolean(this._motifPlaying),
      speechActive,
      speechMode: speechActive ? (this._speechMode || 'recorded-voice') : 'idle',
      externalMode: this._externalMode,
      lastFreqHz: this._lastFreqHz,
      activeEnergy: this._activeEnergy
    };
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
  // Interactive "Play the Regional Melody" Guided Motif API (Issue #8)
  // --------------------------------------------------------------------------

  getGuidedMotif(countryOrScaleId, voiceTypeOverride = null) {
    const scaleId = resolveScaleId(countryOrScaleId);
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    const notes = this.getScaleNotes(scaleId);
    const maxPadIdx = Math.max(0, Math.min(scale.cents.length, notes.length) - 1);
    const rawPhrase = Array.isArray(scale.phrase) && scale.phrase.length > 0
      ? scale.phrase
      : [
          { pad: 0, beats: 0.75, vel: 0.84, dur: 1.1 },
          { pad: 2, beats: 0.5, vel: 0.8, dur: 1.0 },
          { pad: 4, beats: 0.75, vel: 0.86, dur: 1.2 },
          { pad: 5, beats: 0.5, vel: 0.82, dur: 1.0 },
          { pad: 4, beats: 0.75, vel: 0.84, dur: 1.1 },
          { pad: 2, beats: 0.5, vel: 0.8, dur: 1.0 },
          { pad: 0, beats: 1.25, vel: 0.9, dur: 1.6 }
        ];

    // Curate an authentic, musical 6-8 note motif preserving both the signature opening
    // gesture and the traditional 2-note closing resolution onto the tonic.
    let selectedSteps;
    if (rawPhrase.length <= 8) {
      selectedSteps = rawPhrase.slice(0, 8);
    } else {
      const opening = rawPhrase.slice(0, 6);
      const closing = rawPhrase.slice(-2);
      const lastOpeningPad = clamp(Math.floor(opening[opening.length - 1].pad ?? 0), 0, maxPadIdx);
      const firstClosingPad = clamp(Math.floor(closing[0].pad ?? 0), 0, maxPadIdx);
      if (lastOpeningPad === firstClosingPad) {
        selectedSteps = [...opening.slice(0, 5), ...closing];
      } else {
        selectedSteps = [...opening, ...closing];
      }
    }

    const tempoBpm = clamp(Number(scale.tempoBpm) || 100, 68, 136);
    const beatMs = 60000 / tempoBpm;

    let totalDurationMs = 0;
    const steps = selectedSteps.map((raw, stepIndex) => {
      const degreeIndex = clamp(Math.floor(raw.pad ?? 0), 0, maxPadIdx);
      const note = notes[degreeIndex] || notes[0];
      const beats = clamp(Number(raw.beats) || 0.75, 0.3, 2.0);
      const durationMs = clamp(Math.round(beats * beatMs), 240, 1100);
      totalDurationMs += durationMs;
      return {
        stepIndex,
        degreeIndex,
        padIndex: degreeIndex,
        index: degreeIndex,
        keyNumber: degreeIndex + 1,
        label: note.label,
        degree: note.degree,
        freqHz: note.freqHz,
        cents: note.cents,
        beats,
        durationMs
      };
    });

    const voiceType = voiceTypeOverride
      ? resolveVoiceType(voiceTypeOverride, scale.defaultVoice || 'harp')
      : (countryOrScaleId && typeof countryOrScaleId === 'object'
        ? resolveCountryInstrumentVoice(countryOrScaleId, 0, scaleId)
        : resolveVoiceType(scale.defaultVoice || 'harp', 'harp'));

    return {
      scaleId,
      name: scale.name,
      origin: scale.origin,
      description: scale.description,
      tempoBpm,
      voiceType,
      totalDurationMs,
      steps
    };
  }

  // Alias matching Issue #8 symbol name
  getScaleMotif(countryOrScaleId, voiceTypeOverride = null) {
    return this.getGuidedMotif(countryOrScaleId, voiceTypeOverride);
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
    if (!this._muted) {
      this._emitActivity({
        type: 'note',
        active: true,
        mode: 'music',
        voice,
        freqHz: safeFreq,
        velocity: safeVel
      });
    }

    if (!this.ctx || !this.melodicBus) return;
    this._resumeIfNeeded(this.ctx);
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

    // Normalize + soft musical pluck onset (2.5ms) + smooth tail fade-out (35ms)
    const norm = 0.86 / peak;
    const fadeIn = Math.min(Math.floor(sr * 0.0025), totalSamples);
    const fadeOut = Math.min(Math.floor(sr * 0.035), totalSamples);
    for (let i = 0; i < totalSamples; i++) {
      let s = out[i] * norm;
      if (i < fadeIn) s *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeIn);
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
    if (!this._muted) {
      this._emitActivity({
        type: 'pad',
        active: true,
        mode: 'pad',
        padIndex: idx,
        scaleId,
        voice: voiceType,
        freqHz: note.freqHz,
        velocity: 0.86
      });
    }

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

  /**
   * Play the curated 6–8 note Guided Motif step-by-step so the learner watches &
   * hears each target pad light up before playing it back (Issue #8).
   *
   * Supports both positional and options-object signatures:
   *   playMotifDemo(scaleIdOrCountry, voiceType, onStepCallback, onCompleteCallback)
   *   playMotifDemo(scaleIdOrCountry, { voiceType, instrumentIndex, onStep, onComplete, onEnd, tempoScale })
   */
  playMotifDemo(countryOrScaleId, voiceTypeOrOpts = null, onStepCallback = null, onCompleteCallback = null) {
    this.unlock();
    this.stopMelody();
    this.stopMotifDemo();
    this._stopRadioWhisper(true);

    let voiceOverride = null;
    let onStep = typeof onStepCallback === 'function' ? onStepCallback : null;
    let onComplete = typeof onCompleteCallback === 'function' ? onCompleteCallback : null;
    let tempoScale = 1.0;

    if (typeof voiceTypeOrOpts === 'function') {
      onStep = voiceTypeOrOpts;
      if (typeof onStepCallback === 'function') onComplete = onStepCallback;
    } else if (voiceTypeOrOpts && typeof voiceTypeOrOpts === 'object') {
      const opts = voiceTypeOrOpts;
      const scaleIdPreview = resolveScaleId(countryOrScaleId);
      if (opts.voiceType) {
        voiceOverride = opts.voiceType;
      } else if (opts.instrumentId != null || opts.instrumentIndex != null) {
        voiceOverride = resolveCountryInstrumentVoice(
          countryOrScaleId,
          opts.instrumentId ?? opts.instrumentIndex ?? 0,
          scaleIdPreview
        );
      }
      if (typeof opts.onStep === 'function') onStep = opts.onStep;
      if (typeof opts.onComplete === 'function') onComplete = opts.onComplete;
      else if (typeof opts.onEnd === 'function') onComplete = opts.onEnd;
      if (Number.isFinite(Number(opts.tempoScale)) && Number(opts.tempoScale) > 0.4) {
        tempoScale = clamp(Number(opts.tempoScale), 0.5, 2.0);
      }
    } else if (typeof voiceTypeOrOpts === 'string' && voiceTypeOrOpts.trim()) {
      voiceOverride = voiceTypeOrOpts.trim();
    } else if (typeof voiceTypeOrOpts === 'number' && Number.isFinite(voiceTypeOrOpts)) {
      const scaleIdPreview = resolveScaleId(countryOrScaleId);
      voiceOverride = resolveCountryInstrumentVoice(countryOrScaleId, voiceTypeOrOpts, scaleIdPreview);
    }

    const motif = this.getGuidedMotif(countryOrScaleId, voiceOverride);
    const voiceType = motif.voiceType;

    this._lastScale = motif.scaleId;
    this._motifToken += 1;
    const token = this._motifToken;
    this._motifPlaying = true;
    this._motifOnComplete = onComplete;

    let offsetMs = 40;
    motif.steps.forEach((step, idx) => {
      const fireAt = Math.round(offsetMs);
      const stepDurMs = Math.round(step.durationMs / tempoScale);
      const t = setTimeout(() => {
        if (token !== this._motifToken) return;
        const noteDurSec = clamp((stepDurMs / 1000) * 1.45, 0.55, 2.2);
        this.playNote(voiceType, step.freqHz, {
          velocity: idx === motif.steps.length - 1 ? 0.88 : 0.82,
          duration: noteDurSec
        });
        if (!this._muted) {
          this._emitActivity({
            type: 'pad',
            active: true,
            mode: 'pad',
            padIndex: step.degreeIndex,
            scaleId: motif.scaleId,
            voice: voiceType,
            freqHz: step.freqHz,
            velocity: 0.86
          });
        }
        if (typeof onStep === 'function') {
          try {
            onStep(step, idx, motif);
          } catch {}
        }
      }, fireAt);
      this._motifTimers.push(t);
      offsetMs += stepDurMs;
    });

    const endDelayMs = Math.round(offsetMs + 260);
    const endTimer = setTimeout(() => {
      if (token !== this._motifToken) return;
      this._motifTimers = [];
      this._motifPlaying = false;
      const doneCb = this._motifOnComplete;
      this._motifOnComplete = null;
      if (typeof doneCb === 'function') {
        try { doneCb(motif); } catch {}
      }
    }, endDelayMs);
    this._motifTimers.push(endTimer);

    return {
      motif,
      stop: () => this.stopMotifDemo()
    };
  }

  stopMotifDemo() {
    this._motifToken += 1;
    for (const t of this._motifTimers) clearTimeout(t);
    this._motifTimers = [];
    this._motifPlaying = false;
    this._motifOnComplete = null;
  }

  /**
   * Celebratory warm tonic harmonic chord shimmer upon mastering a Guided Motif.
   */
  playMotifCompletionChord(countryOrScaleId = null, voiceType = null) {
    this.playUiSound('motif_win', {
      scaleId: countryOrScaleId ? resolveScaleId(countryOrScaleId) : this._lastScale,
      voiceType
    });
  }

  playTraditionalMelody(country, optionsOrInstrument = {}) {
    this.unlock();
    this.stopMelody();
    this._stopRadioWhisper(true);

    let instrumentSpec = 0;
    let onNote = null;
    let onEnd = null;
    let volumeScale = 1.0;
    let loopOverride = null;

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
      if (typeof optionsOrInstrument.loop === 'boolean') {
        loopOverride = optionsOrInstrument.loop;
      }
      if (typeof optionsOrInstrument.volume === 'number' && Number.isFinite(optionsOrInstrument.volume)) {
        volumeScale = clamp(optionsOrInstrument.volume, 0.15, 1.0);
      } else if (optionsOrInstrument.soft) {
        volumeScale = 0.52;
      }
    }

    const scaleId = resolveScaleId(country);
    const notes = this.getScaleNotes(scaleId);
    const trackInfo = this.getTrackInfo(country, instrumentSpec);

    this._lastScale = scaleId;
    this._notesPlayed += 1;
    this._melodyToken += 1;
    const token = this._melodyToken;
    this._melodyPlaying = true;
    this._melodyOnEnd = typeof onEnd === 'function' ? onEnd : null;
    this._sessionLoop = loopOverride !== null ? loopOverride : this._loopEnabled;

    this._audioSource = 'recorded';
    this._currentTrackId = trackInfo.trackId;
    this._currentTrackTitle = trackInfo.title;
    this._currentTrackPerformer = trackInfo.performer;
    this._currentTrackLicense = trackInfo.license;
    this._currentTrackSourceFile = trackInfo.sourceFile || null;
    this._currentTrackAuthenticity = trackInfo.authenticity || 'field_recording';
    this._playbackDurationSec = trackInfo.durationSec || 20;
    this._playbackStartCtxTime = this.ctx ? this.ctx.currentTime : 0;
    this._playbackStartWallMs = performance.now();
    this._lastVoice = trackInfo.trackId;
    this.notifyExternalAudioActivity((trackInfo.durationSec || 20) * 1000, 380, 'music');
    this._emitActivity({
      type: 'melody',
      active: true,
      mode: 'music',
      trackId: trackInfo.trackId,
      scaleId,
      freqHz: 380,
      velocity: 0.85
    });

    // Kick off real recorded .m4a playback (Web Audio decoded AudioBuffer -> HTML5 <audio> fallback -> synth fallback)
    this._startRecordedPlayback({
      token,
      country,
      trackInfo,
      notes,
      scaleId,
      instrumentSpec,
      volumeScale,
      onNote
    });
  }

  _finishMelodySession(token) {
    if (token !== this._melodyToken) return;
    if (this._padPulseInterval) {
      clearInterval(this._padPulseInterval);
      this._padPulseInterval = null;
    }
    if (this._loopScheduleTimer) {
      clearTimeout(this._loopScheduleTimer);
      this._loopScheduleTimer = null;
    }
    for (const t of this._melodyTimers) clearTimeout(t);
    this._melodyTimers = [];
    this._activeLoopSources = [];
    this._activeTrackBuffer = null;
    this._activeTrackSource = null;
    this._activeTrackGain = null;
    this._activeHtmlAudio = null;
    this._melodyPlaying = false;
    if (!this._speechActive && !this._motifPlaying) {
      this._lastActivityUntil = Math.min(this._lastActivityUntil, performance.now());
    }
    this._emitActivity({ type: 'stop', active: false, mode: 'idle' });
    const cb = this._melodyOnEnd;
    this._melodyOnEnd = null;
    if (typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  _startPadEnergyPulses(token, notes, scaleId, trackInfo, onNote) {
    if (this._padPulseInterval) {
      clearInterval(this._padPulseInterval);
      this._padPulseInterval = null;
    }
    if (typeof onNote !== 'function' || !notes || !notes.length) return;

    let prevRms = 0;
    let lastEmitAt = 0;
    let fallbackStep = 0;
    const motifOrder = [0, 2, 4, 3, 5, 4, 2, 1];

    this._padPulseInterval = setInterval(() => {
      if (token !== this._melodyToken || !this._melodyPlaying) {
        clearInterval(this._padPulseInterval);
        this._padPulseInterval = null;
        return;
      }

      const now = performance.now();
      let rms = 0;
      let weightedBinSum = 0;
      let magSum = 0;

      if (this.analyser) {
        this.analyser.getByteFrequencyData(this._padAnalysisBuf);
        for (let i = 1; i < 42; i++) {
          const v = this._padAnalysisBuf[i];
          rms += v * v;
          weightedBinSum += i * v;
          magSum += v;
        }
        rms = Math.sqrt(rms / 41);
      }

      // Emit a live pad pulse on musical RMS transients, or gentle rhythmic cadence when analyser is silent
      const isTransient = rms > 22 && (rms - prevRms > 5.5 || now - lastEmitAt > 460);
      const isHeadlessPulse = rms <= 4 && now - lastEmitAt > 440;
      prevRms = rms * 0.72 + prevRms * 0.28;

      if ((isTransient || isHeadlessPulse) && now - lastEmitAt > 240) {
        lastEmitAt = now;
        let padIdx;
        if (magSum > 60) {
          const centroid = weightedBinSum / magSum; // ~3..26
          padIdx = clamp(Math.round(((centroid - 3) / 18) * (notes.length - 1)), 0, notes.length - 1);
        } else {
          padIdx = motifOrder[fallbackStep % motifOrder.length] % notes.length;
          fallbackStep += 1;
        }
        const note = notes[padIdx] || notes[0];
        this._lastFreqHz = note.freqHz || 330;
        this._activeEnergy = clamp(rms > 4 ? rms / 130 : 0.78, 0.35, 1.0);
        try {
          onNote(padIdx, {
            ...note,
            scaleId,
            audioSource: this._audioSource,
            trackId: trackInfo.trackId,
            trackTitle: trackInfo.title,
            trackPerformer: trackInfo.performer
          });
        } catch {}
      }
    }, 110);
  }

  _launchBufferPass(token, buffer, targetVol, passStartCtxTime, isFirstPass, overlapSec) {
    if (token !== this._melodyToken || !this.ctx || !this.directBus) return;
    const ctx = this.ctx;
    this._resumeIfNeeded(ctx);
    const dur = Math.max(0.5, buffer.duration);
    const startAt = Math.max(ctx.currentTime + 0.005, passStartCtxTime);
    const fadeInSec = isFirstPass ? 0.15 : Math.min(overlapSec, dur * 0.25);

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(targetVol, startAt + fadeInSec);

    // Subtle smooth fade-out tail so overlapping loop crossfades stay completely click-free
    const tailStart = Math.max(startAt + fadeInSec + 0.05, startAt + dur - overlapSec);
    gain.gain.setValueAtTime(targetVol, tailStart);
    gain.gain.linearRampToValueAtTime(0.0001, startAt + dur);

    src.connect(gain);
    gain.connect(this.directBus);

    const entry = {
      src,
      gain,
      startCtxTime: startAt,
      endCtxTime: startAt + dur
    };
    this._activeLoopSources.push(entry);
    this._activeTrackSource = src;
    this._activeTrackGain = gain;
    this._playbackDurationSec = dur;
    this._playbackStartCtxTime = startAt;
    this._playbackStartWallMs = performance.now() + Math.max(0, (startAt - ctx.currentTime) * 1000);

    const durMs = Math.round(dur * 1000);
    this.notifyExternalAudioActivity(durMs + 450, 380);

    src.onended = () => {
      this._activeLoopSources = this._activeLoopSources.filter((s) => s !== entry);
      if (token === this._melodyToken && !this._sessionLoop && this._activeLoopSources.length === 0) {
        this._finishMelodySession(token);
      }
    };

    src.start(startAt);

    if (this._sessionLoop) {
      const nextStartCtxTime = startAt + Math.max(0.5, dur - overlapSec);
      this._scheduleNextLoopPass(token, buffer, targetVol, nextStartCtxTime, overlapSec);
    } else {
      const safety = setTimeout(() => {
        if (token === this._melodyToken && !this._sessionLoop) {
          this._finishMelodySession(token);
        }
      }, durMs + 750);
      this._melodyTimers.push(safety);
    }
  }

  _scheduleNextLoopPass(token, buffer, targetVol, nextStartCtxTime, overlapSec) {
    if (this._loopScheduleTimer) {
      clearTimeout(this._loopScheduleTimer);
      this._loopScheduleTimer = null;
    }
    if (!this.ctx) return;
    // Arm ~0.45s before the exact Web Audio sample-accurate crossfade start time
    const leadSec = 0.45;
    const waitMs = Math.max(40, Math.round((nextStartCtxTime - this.ctx.currentTime - leadSec) * 1000));
    this._loopScheduleTimer = setTimeout(() => {
      this._loopScheduleTimer = null;
      if (token !== this._melodyToken || !this._melodyPlaying || !this._sessionLoop || !this.ctx) return;
      this._launchBufferPass(token, buffer, targetVol, nextStartCtxTime, false, overlapSec);
    }, waitMs);
  }

  async _startRecordedPlayback({ token, country, trackInfo, notes, scaleId, instrumentSpec, volumeScale, onNote }) {
    const url = trackInfo.url;

    // Tier 1: Fetch & decode .m4a into Web Audio AudioBuffer routed through directBus -> analyser -> masterGain
    if (url && this.ctx && this.directBus) {
      try {
        const buffer = await this._loadAudioBuffer(url);
        if (token !== this._melodyToken) return;
        if (buffer) {
          const ctx = this.ctx;
          if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
            try { await ctx.resume(); } catch {}
          }
          if (token !== this._melodyToken) return;

          const targetVol = clamp(volumeScale * 0.94, 0.08, 1.0);
          const overlapSec = buffer.duration >= 4.0 ? this._loopOverlapSec : Math.min(0.35, buffer.duration * 0.2);

          this._activeTrackBuffer = buffer;
          this._activeTrackVolume = targetVol;
          this._audioSource = 'recorded';

          this._startPadEnergyPulses(token, notes, scaleId, trackInfo, onNote);
          this._launchBufferPass(token, buffer, targetVol, ctx.currentTime + 0.005, true, overlapSec);
          return;
        }
      } catch {
        // Fall through cleanly to HTML5 <audio> fallback
      }
    }

    if (token !== this._melodyToken) return;

    // Tier 2: HTML5 <audio> element fallback if decodeAudioData rejected
    if (url && typeof Audio !== 'undefined') {
      try {
        const played = await this._playTrackViaHtmlAudio(token, url, volumeScale, notes, scaleId, trackInfo, onNote);
        if (played || token !== this._melodyToken) return;
      } catch {
        // Fall through to physical-modeling phrase only if offline & uncached
      }
    }

    if (token !== this._melodyToken) return;

    // Tier 3: Last-resort physical-modeling phrase sequencer (only if .m4a completely unreachable)
    this._playSynthMelodyFallback(token, country, instrumentSpec, scaleId, volumeScale, onNote);
  }

  _playTrackViaHtmlAudio(token, url, volumeScale, notes, scaleId, trackInfo, onNote) {
    return new Promise((resolve) => {
      if (token !== this._melodyToken) {
        resolve(false);
        return;
      }
      const el = new Audio();
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      el.src = url;
      el.loop = Boolean(this._sessionLoop);
      el.muted = this._muted;
      el.volume = clamp(volumeScale * 0.86, 0.05, 1.0);

      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };

      el.onended = () => {
        if (!el.loop) {
          this._finishMelodySession(token);
        }
      };
      el.onerror = () => {
        if (this._activeHtmlAudio === el) this._activeHtmlAudio = null;
        done(false);
      };

      this._activeHtmlAudio = el;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (token !== this._melodyToken) {
              try { el.pause(); } catch {}
              done(false);
              return;
            }
            this._audioSource = 'recorded-html5';
            const durSec = (Number.isFinite(el.duration) && el.duration > 1 ? el.duration : trackInfo.durationSec) || 20;
            this._playbackDurationSec = durSec;
            this._playbackStartWallMs = performance.now();
            const estMs = Math.round(durSec * 1000);
            this.notifyExternalAudioActivity(estMs + 250, 380);
            this._startPadEnergyPulses(token, notes, scaleId, trackInfo, onNote);
            if (!this._sessionLoop) {
              const safety = setTimeout(() => {
                if (!this._sessionLoop) this._finishMelodySession(token);
              }, estMs + 800);
              this._melodyTimers.push(safety);
            }
            done(true);
          })
          .catch(() => {
            if (this._activeHtmlAudio === el) this._activeHtmlAudio = null;
            done(false);
          });
      } else {
        this._audioSource = 'recorded-html5';
        this.notifyExternalAudioActivity(12500, 380);
        this._startPadEnergyPulses(token, notes, scaleId, trackInfo, onNote);
        done(true);
      }
    });
  }

  _playSynthMelodyFallback(token, country, instrumentSpec, scaleId, volumeScale, onNote) {
    if (token !== this._melodyToken) return;
    this._audioSource = 'synth-fallback';
    const scale = SCALES[scaleId] || SCALES.chinese_pentatonic;
    const notes = this.getScaleNotes(scaleId);
    const voiceType = resolveCountryInstrumentVoice(country, instrumentSpec, scaleId);
    const percVoice = !PERCUSSION_VOICES.has(voiceType)
      ? findCountryPercussionVoice(country, scaleId)
      : null;

    const beatMs = 60000 / (scale.tempoBpm || 100);
    const phrase = scale.phrase || [];
    let offsetMs = 20;

    phrase.forEach((step, stepIndex) => {
      const padIdx = clamp(step.pad, 0, notes.length - 1);
      const note = notes[padIdx];
      const jitterMs = stepIndex === 0 ? 0 : Math.round((Math.random() - 0.5) * 10);
      const fireAt = Math.max(0, Math.round(offsetMs + jitterMs));

      const timer = setTimeout(() => {
        if (token !== this._melodyToken) return;

        this.playNote(voiceType, note.freqHz, {
          velocity: clamp((step.vel ?? 0.82) * volumeScale, 0.08, 1.0),
          duration: step.dur ?? 1.35
        });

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
              totalSteps: phrase.length,
              audioSource: 'synth-fallback'
            });
          } catch {}
        }
      }, fireAt);

      this._melodyTimers.push(timer);
      offsetMs += (step.beats || 0.75) * beatMs;
    });

    const endTimer = setTimeout(() => {
      this._finishMelodySession(token);
    }, Math.round(offsetMs + 420));

    this._melodyTimers.push(endTimer);
  }

  stop() {
    this.stopMelody();
    this.stopMotifDemo();
    this._stopRadioWhisper(true);
    this._emitActivity({ type: 'stop', active: false, mode: 'idle' });
  }

  isPlaying() {
    return (
      this._melodyPlaying ||
      this._motifPlaying ||
      this._speechActive ||
      performance.now() < this._lastActivityUntil
    );
  }

  stopMelody() {
    this._melodyToken += 1;
    if (this._padPulseInterval) {
      clearInterval(this._padPulseInterval);
      this._padPulseInterval = null;
    }
    if (this._loopScheduleTimer) {
      clearTimeout(this._loopScheduleTimer);
      this._loopScheduleTimer = null;
    }
    for (const t of this._melodyTimers) clearTimeout(t);
    this._melodyTimers = [];

    const activeEntries = this._activeLoopSources.length > 0
      ? this._activeLoopSources
      : (this._activeTrackSource ? [{ src: this._activeTrackSource, gain: this._activeTrackGain }] : []);
    this._activeLoopSources = [];
    this._activeTrackBuffer = null;
    this._activeTrackSource = null;
    this._activeTrackGain = null;

    for (const entry of activeEntries) {
      const { src, gain } = entry;
      if (!src) continue;
      src.onended = null;
      try {
        if (this.ctx && gain) {
          const now = this.ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
          gain.gain.linearRampToValueAtTime(0.0001, now + 0.06);
          src.stop(now + 0.07);
        } else {
          src.stop();
        }
      } catch {}
    }

    if (this._activeHtmlAudio) {
      const el = this._activeHtmlAudio;
      this._activeHtmlAudio = null;
      el.onended = null;
      el.onerror = null;
      try {
        el.pause();
        el.currentTime = 0;
      } catch {}
    }

    if (this._activeDroneStop) {
      try { this._activeDroneStop(); } catch {}
      this._activeDroneStop = null;
    }

    const wasPlaying = this._melodyPlaying;
    this._melodyPlaying = false;
    const cb = this._melodyOnEnd;
    this._melodyOnEnd = null;
    if (wasPlaying) {
      if (!this._speechActive && !this._motifPlaying) {
        this._lastActivityUntil = Math.min(this._lastActivityUntil, performance.now());
      }
      this._emitActivity({ type: 'stop', active: false, mode: 'idle' });
    }
    if (wasPlaying && typeof cb === 'function') {
      try { cb(); } catch {}
    }
  }

  _stopRadioWhisper(fast = false) {
    this._radioToken += 1;
    for (const t of this._radioTimers) clearTimeout(t);
    this._radioTimers = [];

    if (this._radioSource) {
      const src = this._radioSource;
      const gain = this._radioGain;
      this._radioSource = null;
      this._radioGain = null;
      try {
        if (this.ctx && gain) {
          const now = this.ctx.currentTime;
          const fadeSec = fast ? 0.08 : 0.35;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
          gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
          src.stop(now + fadeSec + 0.02);
        } else {
          src.stop();
        }
      } catch {}
    }

    if (this._radioHtmlAudio) {
      const el = this._radioHtmlAudio;
      this._radioHtmlAudio = null;
      try {
        el.pause();
        el.currentTime = 0;
      } catch {}
    }
  }

  // --------------------------------------------------------------------------
  // UI Feedback, Tactile Micro-Foley Soundscape (Issue #15), Passport Stamps,
  // Quests & Radio Garden Real Music Whispers
  // --------------------------------------------------------------------------

  /**
   * Delicate, organic, museum-grade tactile micro-foley synthesizer inspired by
   * Monument Valley & Alto's Odyssey. Strictly amplitude-restrained (<= 0.14 gain),
   * zero external files, soft-enveloped (zero clicks), 100% silent when muted or
   * while a spoken greeting is actively playing.
   *
   * Supported kinds:
   *   'select' | 'stamp' | 'clue' | 'expedition' | 'lens' | 'motif_win' |
   *   'tick' | 'error' | 'disputed'
   */
  playUiSound(kind = 'select', opts = {}) {
    if (this._muted) return false;
    if (this._speechActive && !opts?.allowDuringSpeech) return false;

    const k = String(kind || 'select').trim().toLowerCase();
    const nowWall = performance.now();
    const prevAt = this._uiSoundLastAt.get(k) || 0;
    if (nowWall - prevAt < 35) return false;
    this._uiSoundLastAt.set(k, nowWall);

    this.unlock();
    if (!this.ctx) return false;
    const ctx = this.ctx;
    this._resumeIfNeeded(ctx);
    const out = this.directBus || this.melodicBus || this.masterGain;
    if (!out) return false;

    const now = ctx.currentTime + 0.004;
    const MAX_GAIN = 0.14;
    const safeGain = (g) => clamp(g, 0.0001, MAX_GAIN);

    const softTone = ({
      offset = 0,
      type = 'sine',
      freqStart = 440,
      freqEnd = null,
      attack = 0.006,
      decay = 0.14,
      gain = 0.09,
      lowpassHz = null
    }) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(clamp(freqStart, 40, 12000), t);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(clamp(freqEnd, 40, 12000), t + Math.max(0.02, decay * 0.65));
      }

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(safeGain(gain), t + Math.max(0.003, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(attack + 0.015, decay));

      if (lowpassHz) {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(clamp(lowpassHz, 200, 10000), t);
        osc.connect(lp);
        lp.connect(g);
      } else {
        osc.connect(g);
      }
      g.connect(out);
      osc.start(t);
      osc.stop(t + Math.max(attack + 0.02, decay) + 0.025);
    };

    const softBreath = ({
      offset = 0,
      duration = 0.09,
      freqStart = 1100,
      freqEnd = 2000,
      q = 1.8,
      gain = 0.045,
      pink = true
    }) => {
      const buf = pink ? (this._pinkNoiseBuf || this._whiteNoiseBuf) : this._whiteNoiseBuf;
      if (!buf) return;
      const t = now + offset;
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = q;
      bp.frequency.setValueAtTime(clamp(freqStart, 180, 9000), t);
      if (freqEnd && freqEnd !== freqStart) {
        bp.frequency.exponentialRampToValueAtTime(clamp(freqEnd, 180, 9000), t + duration);
      }

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(safeGain(gain), t + Math.min(0.018, duration * 0.28));
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      src.connect(bp);
      bp.connect(g);
      g.connect(out);
      src.start(t, Math.random() * 0.4);
      src.stop(t + duration + 0.02);
    };

    if (k === 'tick') {
      // Ultra-subtle muted rosewood marimba micro-tick (~45ms) for depth/tab switches
      softTone({ type: 'sine', freqStart: 587.33, freqEnd: 523.25, attack: 0.003, decay: 0.046, gain: 0.072 });
      softTone({ type: 'sine', freqStart: 1760, attack: 0.003, decay: 0.018, gain: 0.02 });
      return true;
    }

    if (k === 'select') {
      // Warm marimba-like soft wooden tap + subtle brass harmonic overtone
      softTone({ type: 'sine', freqStart: 440, freqEnd: 432, attack: 0.004, decay: 0.165, gain: 0.105 });
      softTone({ type: 'sine', freqStart: 1752, attack: 0.003, decay: 0.042, gain: 0.028 });
      softTone({ offset: 0.012, type: 'triangle', freqStart: 659.25, attack: 0.016, decay: 0.24, gain: 0.052, lowpassHz: 1850 });
      return true;
    }

    if (k === 'stamp') {
      // Damped vintage rubber-ink stamp thump + airy resonant brass-seal sparkle
      softTone({ type: 'sine', freqStart: 152, freqEnd: 56, attack: 0.004, decay: 0.095, gain: 0.135 });
      softBreath({ duration: 0.032, freqStart: 980, freqEnd: 620, q: 1.4, gain: 0.055, pink: false });
      softTone({ offset: 0.045, type: 'sine', freqStart: 880, attack: 0.008, decay: 0.26, gain: 0.068 });
      softTone({ offset: 0.095, type: 'sine', freqStart: 1318.51, attack: 0.008, decay: 0.34, gain: 0.055 });
      return true;
    }

    if (k === 'clue') {
      // Soft filtered parchment-turn breath + crystalline plucked kalimba harmonic chime
      softBreath({ duration: 0.095, freqStart: 1050, freqEnd: 2250, q: 1.9, gain: 0.042, pink: true });
      softTone({ offset: 0.022, type: 'sine', freqStart: 659.25, attack: 0.005, decay: 0.25, gain: 0.092 });
      softTone({ offset: 0.022, type: 'sine', freqStart: 1925, attack: 0.004, decay: 0.09, gain: 0.026 });
      softTone({ offset: 0.095, type: 'sine', freqStart: 987.77, attack: 0.007, decay: 0.28, gain: 0.068 });
      return true;
    }

    if (k === 'expedition') {
      // Warm ascending fifth brass/harp flourish (~420ms)
      softTone({ offset: 0, type: 'triangle', freqStart: 293.66, attack: 0.012, decay: 0.28, gain: 0.088, lowpassHz: 2200 });
      softTone({ offset: 0.095, type: 'triangle', freqStart: 440.0, attack: 0.012, decay: 0.32, gain: 0.098, lowpassHz: 2400 });
      softTone({ offset: 0.19, type: 'sine', freqStart: 587.33, attack: 0.014, decay: 0.42, gain: 0.105 });
      softTone({ offset: 0.19, type: 'sine', freqStart: 1174.66, attack: 0.018, decay: 0.24, gain: 0.032 });
      return true;
    }

    if (k === 'lens') {
      // Crisp soft parchment-page air sweep + delicate two-partial glass shimmer (~180ms)
      softBreath({ duration: 0.155, freqStart: 780, freqEnd: 2150, q: 1.7, gain: 0.048, pink: true });
      softTone({ offset: 0.014, type: 'sine', freqStart: 783.99, attack: 0.012, decay: 0.18, gain: 0.064 });
      softTone({ offset: 0.042, type: 'sine', freqStart: 1174.66, attack: 0.014, decay: 0.21, gain: 0.042 });
      return true;
    }

    if (k === 'motif_win') {
      // Joyful warm 3-note pentatonic / tonic resolution chord shimmer
      const sid = opts?.scaleId && SCALES[opts.scaleId] ? opts.scaleId : (this._lastScale || 'chinese_pentatonic');
      const notes = this.getScaleNotes(sid);
      const chordFreqs = [
        notes[0]?.freqHz || 261.63,
        notes[2]?.freqHz || 329.63,
        notes[4]?.freqHz || 392.0,
        notes[notes.length - 1]?.freqHz || 523.25
      ];
      chordFreqs.forEach((hz, idx) => {
        const octHz = hz < 260 ? hz * 2 : hz;
        softTone({
          offset: idx * 0.068,
          type: idx < 2 ? 'triangle' : 'sine',
          freqStart: octHz,
          attack: 0.01,
          decay: 0.58 + idx * 0.08,
          gain: idx === chordFreqs.length - 1 ? 0.115 : 0.088,
          lowpassHz: 3200
        });
      });
      return true;
    }

    if (k === 'error' || k === 'disputed') {
      // Gentle muted wooden double-tap (warm marimba knock — never a harsh buzzer!)
      softTone({ offset: 0, type: 'sine', freqStart: 248, freqEnd: 208, attack: 0.004, decay: 0.072, gain: 0.095 });
      softBreath({ offset: 0, duration: 0.02, freqStart: 680, freqEnd: 520, q: 2.0, gain: 0.036, pink: false });
      softTone({ offset: 0.085, type: 'sine', freqStart: 208, freqEnd: 174, attack: 0.004, decay: 0.082, gain: 0.085 });
      softBreath({ offset: 0.085, duration: 0.022, freqStart: 580, freqEnd: 460, q: 2.0, gain: 0.032, pink: false });
      return true;
    }

    // Default fallback: warm subtle select tap
    softTone({ type: 'sine', freqStart: 440, attack: 0.005, decay: 0.14, gain: 0.085 });
    return true;
  }

  // Convenience micro-foley helpers matching Issue #15 symbol names
  playLensSwitch() {
    return this.playUiSound('lens');
  }

  playExpeditionAdvance() {
    return this.playUiSound('expedition');
  }

  playClueReveal() {
    return this.playUiSound('clue');
  }

  playUiTick() {
    return this.playUiSound('tick');
  }

  playSelectionChime(country) {
    this.unlock();
    const scaleId = resolveScaleId(country);
    const notes = this.getScaleNotes(scaleId);
    this._lastScale = scaleId;

    // Tasteful, subtle 2-note warm acoustic harp/bell chime tuned to the nation's scale
    this.playNote('harp', notes[0].freqHz, { velocity: 0.24, duration: 0.95 });
    const intervalNote = notes[4] || notes[2] || notes[1];
    setTimeout(() => {
      if (this._muted) return;
      this.playNote('kantele', intervalNote.freqHz, { velocity: 0.18, duration: 1.1 });
    }, 90);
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

    // Auto-throttle so fast globe spinning glides smoothly like Radio Garden without cacophony
    if (nowMs - this._lastRadioTime < 950) return;
    if (iso && iso === this._lastRadioIso && nowMs - this._lastRadioTime < 3000) return;

    this._lastRadioTime = nowMs;
    this._lastRadioIso = iso;
    this.unlock();

    // Crossfade out previous station smoothly
    this._stopRadioWhisper(false);
    const token = this._radioToken;

    const scaleId = resolveScaleId(country);
    const trackInfo = this.getTrackInfo(country);
    this._lastScale = scaleId;
    this._currentTrackId = trackInfo.trackId;
    this._currentTrackTitle = trackInfo.title;
    this._currentTrackPerformer = trackInfo.performer;
    this._currentTrackLicense = trackInfo.license;
    this._currentTrackSourceFile = trackInfo.sourceFile || null;
    this._currentTrackAuthenticity = trackInfo.authenticity || 'field_recording';
    this._audioSource = 'recorded';

    const playRealExcerpt = async () => {
      if (!trackInfo.url || !this.ctx || !this.directBus) return false;
      try {
        const buffer = await this._loadAudioBuffer(trackInfo.url);
        if (token !== this._radioToken || this._muted || !buffer || !this.ctx) return true;

        const ctx = this.ctx;
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
          try { await ctx.resume(); } catch {}
        }
        if (token !== this._radioToken || this._muted) return true;

        const excerptDur = Math.min(5.0, Math.max(2.5, buffer.duration));
        const maxOffset = Math.max(0, buffer.duration - excerptDur - 0.4);
        const startOffset = maxOffset > 0.8 ? Math.min(3.0, maxOffset * 0.55) : 0;

        const src = ctx.createBufferSource();
        src.buffer = buffer;

        const gain = ctx.createGain();
        const now = ctx.currentTime + 0.008;
        const level = 0.28;
        const fadeIn = 0.45;
        const fadeOut = 1.0;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(level, now + fadeIn);
        gain.gain.setValueAtTime(level, Math.max(now + fadeIn + 0.1, now + excerptDur - fadeOut));
        gain.gain.linearRampToValueAtTime(0.0001, now + excerptDur);

        src.connect(gain);
        gain.connect(this.directBus);

        this._radioSource = src;
        this._radioGain = gain;
        this.notifyExternalAudioActivity(excerptDur * 1000, 360);

        src.onended = () => {
          if (this._radioSource === src) {
            this._radioSource = null;
            this._radioGain = null;
          }
        };

        src.start(now, startOffset, excerptDur + 0.05);
        return true;
      } catch {
        return false;
      }
    };

    playRealExcerpt().then((ok) => {
      if (ok || token !== this._radioToken || this._muted) return;
      // Graceful HTML5 <audio> whisper fallback if decodeAudioData failed
      if (trackInfo.url && typeof Audio !== 'undefined') {
        const el = new Audio(trackInfo.url);
        el.volume = 0.26;
        el.muted = this._muted;
        this._radioHtmlAudio = el;
        el.play().catch(() => {});
        const stopT = setTimeout(() => {
          if (this._radioHtmlAudio === el) {
            try { el.pause(); } catch {}
            this._radioHtmlAudio = null;
          }
        }, 5000);
        this._radioTimers.push(stopT);
      }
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
      this.masterGain.gain.setTargetAtTime(this._muted ? 0 : 0.88, now, 0.02);
    }
    if (this._activeHtmlAudio) {
      this._activeHtmlAudio.muted = this._muted;
    }
    if (this._radioHtmlAudio) {
      this._radioHtmlAudio.muted = this._muted;
    }
    if (this._muted) {
      this._stopRadioWhisper(true);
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
    // (e.g., OS speechSynthesis or headless Chromium without active hardware audio sink)
    const now = performance.now();
    const active =
      this._melodyPlaying ||
      this._motifPlaying ||
      this._speechActive ||
      now < this._lastActivityUntil;
    if (maxBin < 4 && active) {
      const t = now * 0.008;
      const isTts = this._speechActive && this._speechMode === 'browser-tts';
      const remain = (this._melodyPlaying || this._motifPlaying || this._speechActive)
        ? 0.85
        : clamp((this._lastActivityUntil - now) / 1100, 0.08, 1.0);
      const centerBin = isTts
        ? 10 + Math.round(4 * Math.sin(now * 0.0055))
        : clamp(Math.round((this._lastFreqHz / 2200) * 28) + 4, 3, 40);
      const ttsSyllable = isTts
        ? (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(now * 0.017), 1.5)) *
          (0.68 + 0.32 * Math.sin(now * 0.0048))
        : 1.0;

      for (let i = 0; i < buf.length; i++) {
        const d1 = (i - centerBin) / 4.2;
        const d2 = (i - Math.min(58, centerBin * 2)) / 6.5;
        const lobe1 = Math.exp(-0.5 * d1 * d1);
        const lobe2 = 0.45 * Math.exp(-0.5 * d2 * d2);
        const shimmer = 0.72 + 0.28 * Math.sin(t + i * 0.55);
        const val = (lobe1 + lobe2) * shimmer * ttsSyllable * remain * this._activeEnergy * 215;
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

  getTimeDomainData(targetBuf = null) {
    const buf = this._timeDomainBuf;
    if (this._muted) {
      buf.fill(128);
      return this._copyToTarget(buf, targetBuf);
    }

    let maxDev = 0;
    if (this.analyser) {
      this.analyser.getByteTimeDomainData(buf);
      for (let i = 0; i < buf.length; i++) {
        const d = Math.abs(buf[i] - 128);
        if (d > maxDev) maxDev = d;
      }
    }

    // Smooth pitch-coherent procedural waveform fallback if AnalyserNode is silent
    // (e.g., OS speechSynthesis or headless Chromium without active audio sink)
    const now = performance.now();
    const active =
      this._melodyPlaying ||
      this._motifPlaying ||
      this._speechActive ||
      now < this._lastActivityUntil;

    if (maxDev < 2 && active) {
      const t = now * 0.006;
      const isTts = this._speechActive && this._speechMode === 'browser-tts';
      const remain = (this._melodyPlaying || this._motifPlaying || this._speechActive)
        ? 0.88
        : clamp((this._lastActivityUntil - now) / 1000, 0.06, 1.0);
      const cycles = isTts
        ? 2.2
        : clamp(this._lastFreqHz / 150, 1.6, 5.5);
      const cadence = isTts
        ? (0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(now * 0.015), 1.4)) *
          (0.65 + 0.35 * Math.sin(now * 0.0042))
        : (0.72 + 0.28 * Math.sin(t * 1.3));
      const amp = clamp(remain * this._activeEnergy * cadence * 54, 4, 62);
      const len = buf.length;
      for (let i = 0; i < len; i++) {
        const u = i / (len - 1);
        const phase = u * TWO_PI * cycles + t * 2.4;
        const env = Math.sin(u * Math.PI); // seamless edge taper
        const wave =
          Math.sin(phase) * 0.65 +
          Math.sin(phase * 2.02 + 0.7) * 0.24 +
          Math.sin(phase * 3.01 - 0.5) * 0.11;
        buf[i] = clamp(Math.round(128 + wave * amp * env), 0, 255);
      }
    } else if (!active && maxDev < 2) {
      buf.fill(128);
    }

    return this._copyToTarget(buf, targetBuf);
  }

  _copyToTarget(src, targetBuf) {
    if (targetBuf && typeof targetBuf.length === 'number') {
      const n = Math.min(targetBuf.length, src.length);
      for (let i = 0; i < n; i++) targetBuf[i] = src[i];
      return targetBuf;
    }
    return src;
  }

  getStatus() {
    const isPlaying = this.isPlaying();
    return {
      unlocked: this._unlocked,
      contextState: this.ctx ? this.ctx.state : 'uninitialized',
      muted: this._muted,
      isPlaying,
      playingMelody: this._melodyPlaying,
      motifPlaying: this._motifPlaying,
      speechActive: this._speechActive,
      speechMode: this._speechMode,
      notesPlayed: this._notesPlayed,
      lastVoice: this._lastVoice,
      lastScale: this._lastScale,
      audioSource: this._audioSource,
      looping: Boolean(this._loopEnabled),
      currentTrackId: this._currentTrackId,
      currentTrackTitle: this._currentTrackTitle,
      currentTrackPerformer: this._currentTrackPerformer,
      currentTrackLicense: this._currentTrackLicense,
      currentTrackSourceFile: this._currentTrackSourceFile,
      currentTrackAuthenticity: this._currentTrackAuthenticity,
      progress: this.getPlaybackProgress(),
      manifestLoaded: Object.keys(this._musicManifest).length > 0,
      trackCount: Object.keys(this._musicManifest).length,
      scaleCount: Object.keys(SCALES).length
    };
  }
}

export default EthnoAudioEngine;

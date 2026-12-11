// Bespoke Museum-Storybook Living Country Worlds — South, Central & West Asia (12 Nations)
// Covers: IN, NP, LK, PK, TR, JO, AE, SA, OM, IR, IL, UZ
// Strictly adheres to LIVING_WORLDS_DESIGN.md Shared Art Bible & ART_KEYS from src/worlds/art-library.js.

const INK = '#4E3829';

export const SOUTH_WEST_ASIA_WORLDS = {
  // ===========================================================================
  // INDIA (IN)
  // ===========================================================================
  IN: {
    iso2: 'IN',
    tagline: 'Monsoon, Marble & Endless Raga',
    subtitle: 'From snow-crowned Himalayan passes to spice-scented backwaters, ancient stone temples, and golden festivals of light.',
    palette: {
      land: '#E5CFA0',
      landShade: '#C6A368',
      sea: '#BDDCE0',
      seaDeep: '#9EC5CE',
      accent: '#D45B3E',
      secondary: '#DFAB4F',
      ink: INK
    },
    atmosphere: {
      particle: 'lanterns',
      birds: 'parrots',
      skyMood: 'golden_amber',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Arabian Sea', lat: 15, lon: 68, x: 0.16, y: 0.68, kind: 'sea', rotate: -18 },
      { text: 'Bay of Bengal', lat: 15, lon: 87.5, x: 0.84, y: 0.66, kind: 'sea', rotate: 16 },
      { text: 'Himalayas', lat: 31.2, lon: 78, x: 0.52, y: 0.16, kind: 'range', rotate: 14 },
      { text: 'Ganges Plain', lat: 26.2, lon: 82, x: 0.58, y: 0.36, kind: 'river', rotate: 10 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 31.1, lon: 77.5, scale: 1.1 },
      { kind: 'sand_dunes', lat: 26.9, lon: 71.0, scale: 1.0 },
      { kind: 'forest_cluster', lat: 22.3, lon: 80.6, scale: 0.95 },
      { kind: 'mountain_chain', lat: 13.5, lon: 75.5, scale: 0.85 },
      { kind: 'forest_cluster', lat: 26.6, lon: 93.2, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Grand Trunk & Himalayan Rail',
        points: [[0.34, 0.36], [0.54, 0.40], [0.74, 0.38]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Malabar Spice Coast Route',
        points: [[0.26, 0.62], [0.32, 0.78], [0.44, 0.88]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['palm_tree', 'oak_tree', 'snow_peak', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffa640
    },
    vignettes: [
      {
        id: 'in_taj_mahal',
        category: 'landmark',
        art: 'taj_mahal',
        title: 'Taj Mahal',
        localName: 'Agra, Uttar Pradesh',
        lat: 27.18,
        lon: 78.04,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Completed in 1653 along the Yamuna River, this luminous ivory-white marble mausoleum blends Persian, Islamic, and Indian artistry in effortless symmetry.',
        funFact: 'Its four corner minarets tilt slightly outward so that in an earthquake they would fall away from the central dome.',
        photoHint: 'hero'
      },
      {
        id: 'in_hampi',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Hampi Stone Chariot',
        localName: 'Karnataka',
        lat: 15.34,
        lon: 76.46,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Among giant rose-gold granite boulders stand the 14th-century temples and carved colonnades of the Vijayanagara Empire.',
        funFact: 'The musical pillars of Hampi’s Vittala Temple resonate with distinct percussion notes when gently tapped.',
        photoHint: null
      },
      {
        id: 'in_hawa_mahal',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Jaipur Hawa Mahal',
        localName: 'Rajasthan',
        lat: 26.92,
        lon: 75.83,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Built in 1799 from rosy sandstone, the Palace of Winds rises five stories with 953 delicately latticed jharokha windows.',
        funFact: 'Its honeycomb facade creates a natural Venturi breeze that cools the interior rooms during desert summers.',
        photoHint: null
      },
      {
        id: 'in_bengal_tiger',
        category: 'wildlife',
        art: 'bengal_tiger',
        title: 'Royal Bengal Tiger',
        localName: 'Sundarbans & Central Forests',
        lat: 21.95,
        lon: 88.85,
        interaction: 'hop',
        story: 'India shelters over 70% of the world’s wild tigers, gliding silently through tidal mangroves, sal woodlands, and tall monsoon grasslands.',
        funFact: 'Every Bengal tiger’s stripe pattern is as unique as a human fingerprint, extending even onto the skin beneath its fur.',
        photoHint: 'wildlife'
      },
      {
        id: 'in_peacock',
        category: 'wildlife',
        art: 'peacock',
        title: 'Indian Peafowl',
        localName: 'National Bird of India',
        lat: 26.02,
        lon: 76.50,
        interaction: 'hop',
        story: 'When monsoon clouds gather, male peafowl unfurl shimmering emerald-and-sapphire trains and dance across village groves and forest clearings.',
        funFact: 'The brilliant blue-green sheen comes from microscopic crystal structures in the feathers rather than pigment.',
        photoHint: null
      },
      {
        id: 'in_thali',
        category: 'cuisine',
        art: 'curry_thali',
        title: 'Regional Thali Platter',
        pillTitle: 'Thali Platter',
        localName: 'Six-Flavor Harvest Feast',
        lat: 23.03,
        lon: 72.58,
        interaction: 'steam',
        story: 'A gleaming brass or banana-leaf platter balances six tastes—sweet, sour, salty, bitter, pungent, and astringent—in small bowls of dal, sabzi, chutney, and warm flatbread.',
        funFact: 'From coconut-rich Kerala sadya to saffron-scented Rajasthani dishes, India’s thalis change completely every few hundred kilometers.',
        photoHint: 'cuisine'
      },
      {
        id: 'in_masala_chai',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Assam Masala Chai',
        localName: 'Brahmaputra Tea Gardens',
        lat: 26.75,
        lon: 94.20,
        interaction: 'steam',
        story: 'Robust Assam black tea is simmered with crushed green cardamom, fresh ginger, cinnamon, and milk, then poured high into earthy clay kulhad cups.',
        funFact: 'Unfired clay kulhads lend a subtle rain-on-earth aroma to hot chai and return harmlessly to soil after use.',
        photoHint: null
      },
      {
        id: 'in_sitar',
        category: 'music',
        art: 'sitar_lute',
        title: 'Classical Sitar',
        localName: 'Varanasi & Hindustani Raga',
        lat: 25.31,
        lon: 83.01,
        interaction: 'music',
        story: 'Carved from seasoned teak and a resonant gourd, the long-necked sitar weaves shimmering classical ragas paired with the crisp rhythms of the tabla.',
        funFact: 'Beneath its main melody strings lie up to thirteen sympathetic strings that hum spontaneously in harmony without ever being plucked.',
        photoHint: null
      },
      {
        id: 'in_diwali',
        category: 'festival',
        art: 'diwali_lamps',
        title: 'Diwali Festival of Lights',
        pillTitle: 'Diwali Lights',
        localName: 'Deepavali Across India',
        lat: 28.61,
        lon: 77.21,
        interaction: 'confetti',
        story: 'Each autumn, doorways glow with rows of earthen oil lamps called diyas and vibrant rangoli flower-and-sand mandalas celebrating light over darkness.',
        funFact: 'The word Deepavali comes from Sanskrit meaning “a row of lighted lamps.”',
        photoHint: null
      },
      {
        id: 'in_tagore',
        category: 'figure',
        art: 'poet_writer',
        title: 'Rabindranath Tagore',
        localName: 'Santiniketan, West Bengal',
        lat: 23.68,
        lon: 87.68,
        interaction: 'glow',
        story: 'Poet, composer, painter, and educator Rabindranath Tagore founded an open-air university under banyan trees and reshaped modern Bengali literature and song.',
        funFact: 'In 1913, Tagore became the first non-European to win the Nobel Prize in Literature, and he composed over 2,000 songs known as Rabindra Sangeet.',
        photoHint: null
      },
      {
        id: 'in_aryabhata',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Aryabhata',
        localName: 'Ancient Pataliputra (Patna)',
        lat: 25.61,
        lon: 85.14,
        interaction: 'glow',
        story: 'Writing in 499 CE at age twenty-three, mathematician-astronomer Aryabhata explained lunar eclipses as Earth’s shadow and calculated Earth’s daily rotation.',
        funFact: 'He approximated pi to four decimal places (3.1416) and pioneered the place-value system that paved the way for modern arithmetic.',
        photoHint: null
      },
      {
        id: 'in_darjeeling_rail',
        category: 'transport',
        art: 'alpine_train',
        title: 'Darjeeling Toy Train',
        pillTitle: 'Darjeeling Train',
        localName: 'Eastern Himalayan Foothills',
        lat: 27.04,
        lon: 88.26,
        interaction: 'zoom',
        story: 'Opened in 1881, this narrow-gauge steam railway climbs misty tea slopes via ingenious spirals and zig-zags with views of Kangchenjunga.',
        funFact: 'At Batasia Loop, the tracks curl in a full 360-degree garden circle to conquer a steep mountain gradient.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // NEPAL (NP)
  // ===========================================================================
  NP: {
    iso2: 'NP',
    tagline: 'Himalayan Summits & Prayer Flags',
    subtitle: 'Where snow-clad eight-thousanders tower above terraced valleys, carved Newar courtyards, and lush subtropical jungles.',
    palette: {
      land: '#D2DAC0',
      landShade: '#9FB08E',
      sea: '#C9DFDF',
      seaDeep: '#B3CFD4',
      accent: '#C94E44',
      secondary: '#5D87A8',
      ink: INK
    },
    atmosphere: {
      particle: 'snow',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Great Himalaya Range', lat: 28.4, lon: 84.5, x: 0.56, y: 0.22, kind: 'range', rotate: 16 },
      { text: 'Terai Plains', lat: 27.1, lon: 84.8, x: 0.42, y: 0.78, kind: 'region', rotate: 14 },
      { text: 'Karnali & Koshi Rivers', lat: 28.6, lon: 81.6, x: 0.26, y: 0.42, kind: 'river', rotate: 22 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 28.0, lon: 86.9, scale: 1.2 },
      { kind: 'mountain_chain', lat: 28.6, lon: 83.8, scale: 1.15 },
      { kind: 'mountain_chain', lat: 29.5, lon: 81.2, scale: 1.05 },
      { kind: 'forest_cluster', lat: 27.5, lon: 84.4, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Trans-Himalayan Valley Trail',
        points: [[0.28, 0.52], [0.54, 0.58], [0.78, 0.56]],
        speed: 0.06,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.4,
      propTypes: ['snow_peak', 'pine_tree', 'chalet_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffb357
    },
    vignettes: [
      {
        id: 'np_sagarmatha',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Sagarmatha (Mt. Everest)',
        pillTitle: 'Mount Everest',
        localName: 'Khumbu, Solukhumbu',
        lat: 27.99,
        lon: 86.92,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Known in Nepali as Sagarmatha (“Forehead of the Sky”) and in Sherpa as Chomolungma, Earth’s highest summit rises 8,848.86 meters above sea level.',
        funFact: 'Marine limestone fossils sit near its summit—ancient seafloor lifted skyward when the Indian tectonic plate collided with Eurasia.',
        photoHint: 'hero'
      },
      {
        id: 'np_bhaktapur',
        category: 'landmark',
        art: 'pagoda_temple_nepal',
        title: 'Bhaktapur Durbar Square',
        pillTitle: 'Bhaktapur Square',
        localName: 'Kathmandu Valley',
        lat: 27.67,
        lon: 85.43,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Warm red-brick plazas and tiered timber pagodas such as the five-story Nyatapola Temple showcase centuries of master Newar woodcarving and pottery.',
        funFact: 'Nyatapola Temple’s interlocking timber joints helped it survive both the 1934 and 2015 earthquakes intact.',
        photoHint: null
      },
      {
        id: 'np_lumbini',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Lumbini Sacred Garden',
        pillTitle: 'Lumbini Garden',
        localName: 'Rupandehi, Terai',
        lat: 27.47,
        lon: 83.28,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Tranquil lotus ponds, ancient brickwork, and the Ashoka Pillar of 249 BCE mark the birthplace of Siddhartha Gautama, the Buddha.',
        funFact: 'The inscribed sandstone pillar erected by Emperor Ashoka still stands beside the sacred Puskarini reflection pool.',
        photoHint: null
      },
      {
        id: 'np_snow_leopard',
        category: 'wildlife',
        art: 'snow_leopard',
        title: 'Himalayan Snow Leopard',
        pillTitle: 'Snow Leopard',
        localName: 'Dolpo & Annapurna Highlands',
        lat: 28.98,
        lon: 83.12,
        interaction: 'hop',
        story: 'Nicknamed the “ghost of the mountains,” this thick-furred big cat patrols windswept ridgelines above 3,500 meters across western and northern Nepal.',
        funFact: 'Its plush tail can be nearly as long as its body, acting as both a balance beam on cliffs and a warm scarf over its nose while sleeping.',
        photoHint: 'wildlife'
      },
      {
        id: 'np_elephant',
        category: 'wildlife',
        art: 'elephant',
        title: 'Chitwan River Forests',
        pillTitle: 'Chitwan Forests',
        localName: 'Chitwan National Park',
        lat: 27.53,
        lon: 84.45,
        interaction: 'hop',
        story: 'In Nepal’s warm southern Terai lowlands, tall elephant-grass floodplains shelter wild Asian elephants, greater one-horned rhinos, and gharial crocodiles.',
        funFact: 'Chitwan’s community-led conservation has helped Nepal’s wild rhino population rebound to over 750 individuals.',
        photoHint: null
      },
      {
        id: 'np_momos',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Steamed Himalayan Momos',
        pillTitle: 'Himalayan Momos',
        localName: 'Kathmandu & Mountain Teahouses',
        lat: 27.71,
        lon: 85.32,
        interaction: 'steam',
        story: 'Delicately pleated dumplings filled with spiced vegetables or savory fillings steam in stacked metal tiers and arrive with roasted tomato-sesame achar.',
        funFact: 'Newar merchants traveling the historic trans-Himalayan trade routes helped make momos a beloved daily favorite across Nepal.',
        photoHint: 'cuisine'
      },
      {
        id: 'np_dal_bhat',
        category: 'cuisine',
        art: 'curry_thali',
        title: 'Dal Bhat Tarkari',
        localName: 'Pokhara & Hill Villages',
        lat: 28.21,
        lon: 83.99,
        interaction: 'steam',
        story: 'Steaming rice, fragrant lentil soup, seasonal curried greens, and tangy pickles form the nourishing heart of Nepali home hospitality.',
        funFact: 'Himalayan trekkers affectionately repeat the motto “Dal Bhat Power, 24 Hour!” for its lasting mountain energy.',
        photoHint: null
      },
      {
        id: 'np_sarangi',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Nepali Sarangi Fiddle',
        pillTitle: 'Sarangi Fiddle',
        localName: 'Gandharva Folk Heritage',
        lat: 28.25,
        lon: 83.95,
        interaction: 'music',
        story: 'Carved from a single block of softwood and bowed with horsehair, the four-string Nepali sarangi accompanies traveling Gandharva storytellers.',
        funFact: 'Its bright, singing timbre mimics the cadence of mountain wind and narrative folk ballads passed down orally for generations.',
        photoHint: null
      },
      {
        id: 'np_tihar',
        category: 'festival',
        art: 'diwali_lamps',
        title: 'Tihar Festival of Lights',
        pillTitle: 'Tihar Lights',
        localName: 'Patan & Across Nepal',
        lat: 27.68,
        lon: 85.31,
        interaction: 'confetti',
        story: 'Over five radiant autumn nights, homes shimmer with marigold garlands and oil lamps honoring crows, dogs, cows, and the bond between siblings.',
        funFact: 'Kukur Tihar devotes an entire day to thanking dogs for their loyalty with flower garlands, red tika, and special treats.',
        photoHint: null
      },
      {
        id: 'np_tenzing',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Tenzing Norgay Sherpa',
        pillTitle: 'Tenzing Norgay',
        localName: 'Khumbu Mountaineering Heritage',
        lat: 27.81,
        lon: 86.71,
        interaction: 'glow',
        story: 'On May 29, 1953, master mountaineer Tenzing Norgay and Edmund Hillary became the first people confirmed to reach the summit of Mount Everest.',
        funFact: 'At the summit, Tenzing left a small offering of sweets and colored pencils—his daughter’s favorite—in gratitude to the mountain.',
        photoHint: null
      },
      {
        id: 'np_araniko',
        category: 'figure',
        art: 'architect_draft',
        title: 'Araniko the Master Builder',
        pillTitle: 'Araniko Builder',
        localName: '13th-Century Kathmandu Valley',
        lat: 27.70,
        lon: 85.31,
        interaction: 'glow',
        story: 'Born in the Kathmandu Valley in 1245, Newar architect and bronze sculptor Araniko carried Nepali pagoda design across Tibet and into Beijing.',
        funFact: 'His towering White Stupa (Miaoying Temple) in Beijing still stands more than 740 years after he designed it.',
        photoHint: null
      },
      {
        id: 'np_phewa_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Phewa Lake Wooden Doonga',
        pillTitle: 'Phewa Lake Boat',
        localName: 'Pokhara Valley',
        lat: 28.21,
        lon: 83.95,
        interaction: 'zoom',
        story: 'Brightly painted wooden rowboats glide across mirror-still Phewa Lake, carrying visitors to the island shrine of Tal Barahi beneath Machapuchare’s reflection.',
        funFact: 'To keep the lake serene and clear, motorboats are banned on Phewa Lake—only quiet paddles stir its turquoise water.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // SRI LANKA (LK)
  // ===========================================================================
  LK: {
    iso2: 'LK',
    tagline: 'Cinnamon Breezes & Cloud-Kissed Tea',
    subtitle: 'An emerald Indian Ocean island of sky-high rock fortresses, highland rail arches, elephant gatherings, and fragrant spices.',
    palette: {
      land: '#B9D49A',
      landShade: '#84AC6C',
      sea: '#B5DFDC',
      seaDeep: '#91C8C7',
      accent: '#DE664C',
      secondary: '#E6B247',
      ink: INK
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Indian Ocean', lat: 6, lon: 78.5, x: 0.22, y: 0.84, kind: 'sea', rotate: -8 },
      { text: 'Bay of Bengal', lat: 9, lon: 82.8, x: 0.80, y: 0.24, kind: 'sea', rotate: 14 },
      { text: 'Central Highlands', lat: 7, lon: 80.7, x: 0.56, y: 0.62, kind: 'range', rotate: -10 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 7.0, lon: 80.7, scale: 1.0 },
      { kind: 'forest_cluster', lat: 6.4, lon: 80.5, scale: 0.95 },
      { kind: 'forest_cluster', lat: 8.3, lon: 80.1, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Kandy to Ella Cloud Railway',
        points: [[0.44, 0.58], [0.56, 0.64], [0.64, 0.68]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Southern Coral & Spice Coast',
        points: [[0.28, 0.78], [0.46, 0.88], [0.72, 0.82]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb84d
    },
    vignettes: [
      {
        id: 'lk_sigiriya',
        category: 'landmark',
        art: 'uluru_monolith',
        title: 'Sigiriya Lion Rock',
        localName: 'Matale, Cultural Triangle',
        lat: 7.96,
        lon: 80.76,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Rising 200 meters straight from the jungle canopy, this 5th-century royal rock citadel features ancient frescoes, a polished Mirror Wall, and symmetrical water gardens.',
        funFact: 'Sigiriya’s gravity-fed hydraulic fountains still spurt water during the rainy season more than 1,500 years after they were built.',
        photoHint: 'hero'
      },
      {
        id: 'lk_kandy',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Temple of the Sacred Tooth',
        pillTitle: 'Tooth Relic Temple',
        localName: 'Sri Dalada Maligawa, Kandy',
        lat: 7.29,
        lon: 80.64,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Set beside tranquil Kandy Lake, this golden-roofed royal sanctuary houses Sri Lanka’s most revered Buddhist relic amid lotus offerings and drum rhythms.',
        funFact: 'Kandy remained an independent highland kingdom until 1815, preserving distinctive dance, drumming, and silverwork traditions.',
        photoHint: null
      },
      {
        id: 'lk_galle',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Galle Sea Fort',
        localName: 'Southern Province Coast',
        lat: 6.03,
        lon: 80.22,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Coral-and-granite ramparts encircle breezy lanes of terracotta-roofed townhouses, bookshops, and a white coastal lighthouse overlooking the Indian Ocean.',
        funFact: 'Built over 400 years ago with deep vaulted drainage channels, Galle Fort’s sturdy sea walls protected the old town during the 2004 tsunami.',
        photoHint: null
      },
      {
        id: 'lk_elephant',
        category: 'wildlife',
        art: 'elephant',
        title: 'Sri Lankan Elephant',
        localName: 'Minneriya & Udawalawe',
        lat: 8.03,
        lon: 80.89,
        interaction: 'hop',
        story: 'Each dry season, up to 300 wild Sri Lankan elephants congregate on the grassy shores of Minneriya’s ancient reservoir in Asia’s largest elephant gathering.',
        funFact: 'Sri Lankan elephants are the largest of the Asian elephant subspecies, and many females display distinctive pale pink freckling on their ears.',
        photoHint: 'wildlife'
      },
      {
        id: 'lk_leopard',
        category: 'wildlife',
        art: 'leopard_cheetah',
        title: 'Sri Lankan Leopard',
        localName: 'Yala National Park',
        lat: 6.37,
        lon: 81.52,
        interaction: 'hop',
        story: 'As the island’s apex feline, the endemic Sri Lankan leopard lounges boldly on sunlit granite outcrops and sandy forest tracks in Yala and Wilpattu.',
        funFact: 'Without tigers or lions on the island, Sri Lankan leopards evolved to be slightly larger and more comfortable hunting in daylight.',
        photoHint: null
      },
      {
        id: 'lk_tea_terraces',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Emerald Tea Highlands',
        pillTitle: 'Tea Highlands',
        localName: 'Nuwara Eliya & Hatton',
        lat: 6.97,
        lon: 80.78,
        interaction: 'petals',
        story: 'Cool mist curls over velvety green hillsides planted with Camellia sinensis tea bushes, waterfalls, and cloud-forest orchids.',
        funFact: 'Sri Lanka is also the native home of true Ceylon cinnamon—delicate, sweet inner bark prized by mariners for millennia.',
        photoHint: null
      },
      {
        id: 'lk_rice_curry',
        category: 'cuisine',
        art: 'curry_thali',
        title: 'Sri Lankan Rice & Curry',
        pillTitle: 'Rice & Curry',
        localName: 'Colombo & Island Kitchens',
        lat: 6.93,
        lon: 79.86,
        interaction: 'steam',
        story: 'Fragrant red or white rice is surrounded by creamy coconut dhal, jackfruit curry, crispy papadam, and fiery freshly ground pol sambol.',
        funFact: 'Roasted curry powders here star true Ceylon cinnamon, pandan leaf, and curry leaves toasted until deeply aromatic.',
        photoHint: 'cuisine'
      },
      {
        id: 'lk_ceylon_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Ceylon Highland Tea',
        localName: 'Ella & Uva Estates',
        lat: 6.87,
        lon: 81.05,
        interaction: 'steam',
        story: 'Hand-plucked two leaves and a bud produce crisp, amber-bright teas whose floral notes shift with elevation and monsoon winds.',
        funFact: 'Scottish planter James Taylor started Sri Lanka’s first commercial tea estate in 1867 near Kandy after coffee blight swept the hills.',
        photoHint: null
      },
      {
        id: 'lk_geta_bera',
        category: 'music',
        art: 'djembe_drum',
        title: 'Kandyan Geta Bera Drum',
        pillTitle: 'Geta Bera Drum',
        localName: 'Central Highland Percussion',
        lat: 7.30,
        lon: 80.63,
        interaction: 'music',
        story: 'This double-headed barrel drum—carved from jackfruit or kohomba wood—drives the athletic leaps and rhythmic storytelling of Kandyan dance.',
        funFact: 'Each end is fitted with a different natural skin so the drummer’s left and right hands produce contrasting bass and crisp treble tones.',
        photoHint: null
      },
      {
        id: 'lk_perahera',
        category: 'festival',
        art: 'temple_procession',
        title: 'Esala Perahera',
        localName: 'August Full Moon, Kandy',
        lat: 7.29,
        lon: 80.64,
        interaction: 'confetti',
        story: 'Torchbearers, fire-dancers, whip-crackers, and drummers illuminate Kandy’s streets for ten nights in one of Asia’s oldest living pageants.',
        funFact: 'The festival concludes at dawn with the Diya Kepeema water-cutting ceremony on the Mahaweli River to bless the coming harvest.',
        photoHint: null
      },
      {
        id: 'lk_bawa',
        category: 'figure',
        art: 'architect_draft',
        title: 'Geoffrey Bawa',
        localName: 'Lunuganga, Bentota',
        lat: 6.42,
        lon: 80.02,
        interaction: 'glow',
        story: 'Visionary architect Geoffrey Bawa pioneered “Tropical Modernism,” weaving sunlit courtyards, reflection pools, and local clay tiles seamlessly into living jungle.',
        funFact: 'He transformed an abandoned rubber estate at Lunuganga over fifty years into a poetic garden sanctuary of pavilions and lakeside vistas.',
        photoHint: null
      },
      {
        id: 'lk_ella_train',
        category: 'transport',
        art: 'alpine_train',
        title: 'Nine Arch Highland Train',
        pillTitle: 'Nine Arch Train',
        localName: 'Demodara, Ella',
        lat: 6.88,
        lon: 81.06,
        interaction: 'zoom',
        story: 'Bright blue mountain carriages curve slowly across a towering stone viaduct framed by emerald tea slopes and bamboo groves.',
        funFact: 'Completed in 1921, the Nine Arch Bridge was built entirely of brick, stone, and cement without a single piece of steel.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // PAKISTAN (PK)
  // ===========================================================================
  PK: {
    iso2: 'PK',
    tagline: 'Karakoram Giants & Indus Civilization',
    subtitle: 'Where five mighty rivers flow from glacier-carved valleys past Mughal gardens, ancient Indus cities, and Arabian Sea ports.',
    palette: {
      land: '#DFCE9F',
      landShade: '#B7A275',
      sea: '#C3DCE0',
      seaDeep: '#A6C7D0',
      accent: '#C45B43',
      secondary: '#4E8F85',
      ink: INK
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Karakoram Range', lat: 35.8, lon: 75.5, x: 0.72, y: 0.14, kind: 'range', rotate: 16 },
      { text: 'Indus River', lat: 29, lon: 70.5, x: 0.48, y: 0.54, kind: 'river', rotate: -48 },
      { text: 'Arabian Sea', lat: 23.2, lon: 64.5, x: 0.24, y: 0.88, kind: 'sea', rotate: -8 },
      { text: 'Thar Desert', lat: 25.5, lon: 70.2, x: 0.56, y: 0.78, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 35.9, lon: 76.5, scale: 1.2 },
      { kind: 'mountain_chain', lat: 35.2, lon: 72.4, scale: 1.05 },
      { kind: 'sand_dunes', lat: 25.5, lon: 70.2, scale: 1.0 },
      { kind: 'mountain_chain', lat: 29.5, lon: 66.5, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Indus Valley & Khyber Route',
        points: [[0.34, 0.82], [0.54, 0.56], [0.68, 0.28]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.35,
      propTypes: ['snow_peak', 'pine_tree', 'sand_dune', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb04c
    },
    vignettes: [
      {
        id: 'pk_hunza_k2',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Hunza & K2 Karakoram',
        pillTitle: 'Hunza & K2 Peak',
        localName: 'Gilgit-Baltistan',
        lat: 36.32,
        lon: 74.65,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Apricot-blossom terraces and ancient stone forts in Hunza Valley look up toward the gleaming ice pyramids of the Karakoram, home to K2 (8,611 m).',
        funFact: 'Northern Pakistan is the only place on Earth where three colossal mountain ranges—Himalaya, Karakoram, and Hindu Kush—meet.',
        photoHint: 'hero'
      },
      {
        id: 'pk_mohenjo_daro',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Mohenjo-daro Ruins',
        localName: 'Sindh, Indus Valley',
        lat: 27.33,
        lon: 68.14,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Built around 2500 BCE, this baked-brick metropolis of the Indus Valley Civilization boasted grid-planned avenues, granaries, and the famed Great Bath.',
        funFact: 'Nearly every home in Mohenjo-daro had indoor plumbing connected to covered brick street drains over 4,500 years ago.',
        photoHint: null
      },
      {
        id: 'pk_badshahi',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Badshahi Mosque & Fort',
        pillTitle: 'Badshahi Mosque',
        localName: 'Lahore, Punjab',
        lat: 31.59,
        lon: 74.31,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Completed in 1673, Lahore’s monumental red-sandstone mosque with three white marble domes faces the mirror-inlaid pavilions of Lahore Fort.',
        funFact: 'Its vast open courtyard can welcome tens of thousands of visitors beneath four soaring octagonal minarets.',
        photoHint: null
      },
      {
        id: 'pk_markhor',
        category: 'wildlife',
        art: 'mountain_ibex',
        title: 'Himalayan Markhor',
        localName: 'Chitral Gol National Park',
        lat: 35.85,
        lon: 71.78,
        interaction: 'hop',
        story: 'Pakistan’s national animal is a sure-footed wild mountain goat crowned with dramatic corkscrew horns that can spiral over 1.5 meters long.',
        funFact: 'Community-led conservation in Chitral and Gilgit-Baltistan helped bring the markhor back from endangered status.',
        photoHint: 'wildlife'
      },
      {
        id: 'pk_snow_leopard',
        category: 'wildlife',
        art: 'snow_leopard',
        title: 'Karakoram Snow Leopard',
        pillTitle: 'Snow Leopard',
        localName: 'Khunjerab High Pass',
        lat: 36.75,
        lon: 75.40,
        interaction: 'hop',
        story: 'Camouflaged in smoky-gray rosettes, snow leopards roam the high alpine meadows and rocky ledges of Khunjerab alongside ibex and Marco Polo sheep.',
        funFact: 'Snow leopards cannot roar like lions or tigers; instead they communicate with soft chuffs, mews, and long calls across the valleys.',
        photoHint: null
      },
      {
        id: 'pk_biryani',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Aromatic Sindhi Biryani',
        pillTitle: 'Sindhi Biryani',
        localName: 'Karachi & Indus Kitchens',
        lat: 24.86,
        lon: 67.01,
        interaction: 'steam',
        story: 'Long-grain basmati rice is layered with saffron, caramelized onions, tangy dried plums, mint, and slow-simmered spiced meat sealed in a steaming pot.',
        funFact: 'Cooking biryani “dum” style seals the lid with dough so every grain absorbs the fragrant steam of whole cardamom and cloves.',
        photoHint: 'cuisine'
      },
      {
        id: 'pk_pink_chai',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Kashmiri Pink Chai',
        localName: 'Islamabad & Northern Winter',
        lat: 33.72,
        lon: 73.06,
        interaction: 'steam',
        story: 'Green tea leaves are aerated patiently with star anise, cardamom, and a pinch of baking soda until they blush rosy pink, then topped with crushed pistachios.',
        funFact: 'The delicate pastel-rose hue comes purely from a natural chemical reaction between tea polyphenols, aeration, and baking soda.',
        photoHint: null
      },
      {
        id: 'pk_qawwali',
        category: 'music',
        art: 'accordion_bandoneon',
        title: 'Qawwali & Harmonium',
        localName: 'Lahore & Sufi Shrines',
        lat: 31.55,
        lon: 74.34,
        interaction: 'music',
        story: 'Soaring devotional vocals, rhythmic handclaps, tabla drums, and pumping reed harmoniums build ecstatic waves of Sufi poetry in courtyards across Pakistan.',
        funFact: 'Legendary vocalist Nusrat Fateh Ali Khan carried the 700-year-old Qawwali tradition from Faisalabad and Lahore to concert halls worldwide.',
        photoHint: null
      },
      {
        id: 'pk_kites',
        category: 'festival',
        art: 'kite_festival',
        title: 'Spring Basant Craft',
        localName: 'Historic Punjab Tradition',
        lat: 31.58,
        lon: 74.36,
        interaction: 'confetti',
        story: 'Artisans have long celebrated spring’s arrival in yellow mustard-blossom hues with delicate tissue-paper and bamboo kites, folk songs, and rooftop feasts.',
        funFact: 'In Punjab, the bright yellow of blooming mustard fields symbolizes warmth, renewal, and the end of winter chill.',
        photoHint: null
      },
      {
        id: 'pk_abdus_salam',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Abdus Salam',
        localName: 'Jhang & Lahore',
        lat: 31.27,
        lon: 72.32,
        interaction: 'glow',
        story: 'Theoretical physicist Abdus Salam won the 1979 Nobel Prize in Physics for unifying electromagnetism and the weak nuclear force into electroweak theory.',
        funFact: 'He founded the International Centre for Theoretical Physics in Trieste to empower thousands of scientists from developing nations.',
        photoHint: null
      },
      {
        id: 'pk_iqbal',
        category: 'figure',
        art: 'poet_writer',
        title: 'Allama Muhammad Iqbal',
        pillTitle: 'Allama Iqbal',
        localName: 'Sialkot & Lahore',
        lat: 32.49,
        lon: 74.53,
        interaction: 'glow',
        story: 'Celebrated philosopher-poet Allama Iqbal wrote luminous Urdu and Persian verse celebrating self-discovery, courage, and human curiosity.',
        funFact: 'His beloved poem “Lab Pe Aati Hai Dua” (“A Child’s Prayer”) is still sung in morning school assemblies across South Asia.',
        photoHint: null
      },
      {
        id: 'pk_khyber_rail',
        category: 'transport',
        art: 'steam_train',
        title: 'Khyber Pass Heritage Rail',
        pillTitle: 'Khyber Pass Rail',
        localName: 'Peshawar to Landi Kotal',
        lat: 34.01,
        lon: 71.58,
        interaction: 'zoom',
        story: 'Carved through dramatic limestone gorges in the 1920s, this historic mountain line threads 34 tunnels and 92 bridges along an ancient Silk Road gateway.',
        funFact: 'Pakistan is also world-famous for its vibrant hand-painted Jingle Trucks, adorned with hammered brass, mirrors, and poetic couplets.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // TURKEY / TÜRKİYE (TR)
  // ===========================================================================
  TR: {
    iso2: 'TR',
    tagline: 'Bridge of Seas, Domes & Looms',
    subtitle: 'Spanning Europe and Asia across sunlit Bosporus ferries, fairy-chimney valleys, ancient sanctuaries, and fragrant tea gardens.',
    palette: {
      land: '#E6D0A2',
      landShade: '#C6A874',
      sea: '#BBDCE2',
      seaDeep: '#9CC4D1',
      accent: '#C95442',
      secondary: '#3D8C96',
      ink: INK
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'swallows',
      skyMood: 'mediterranean_sun',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Black Sea', lat: 42.5, lon: 34.5, x: 0.52, y: 0.14, kind: 'sea', rotate: 0 },
      { text: 'Aegean Sea', lat: 38.5, lon: 25.5, x: 0.10, y: 0.58, kind: 'sea', rotate: -22 },
      { text: 'Mediterranean Sea', lat: 35.5, lon: 32, x: 0.42, y: 0.88, kind: 'sea', rotate: 0 },
      { text: 'Taurus Mountains', lat: 37.3, lon: 34.2, x: 0.56, y: 0.72, kind: 'range', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 40.8, lon: 40.8, scale: 1.05 },
      { kind: 'mountain_chain', lat: 37.3, lon: 34.6, scale: 1.0 },
      { kind: 'volcano', lat: 39.7, lon: 44.3, scale: 1.1 },
      { kind: 'forest_cluster', lat: 41.2, lon: 33.8, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Bosporus & Turquoise Coast',
        points: [[0.20, 0.34], [0.16, 0.62], [0.34, 0.82]],
        speed: 0.08,
        mode: 'sea'
      },
      {
        kind: 'alpine_train',
        label: 'Eastern Express to Kars',
        points: [[0.42, 0.44], [0.64, 0.46], [0.84, 0.38]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['cypress_tree', 'olive_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffa64a
    },
    vignettes: [
      {
        id: 'tr_hagia_sophia',
        category: 'landmark',
        art: 'hagia_sophia',
        title: 'Hagia Sophia & Bosporus',
        pillTitle: 'Hagia Sophia',
        localName: 'Istanbul',
        lat: 41.01,
        lon: 28.98,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Crowned by a soaring dome pierced by forty sunlit windows, Hagia Sophia has stood since 537 CE where the Bosporus links Europe and Asia.',
        funFact: 'Its luminous dome appears to float in midair thanks to a ring of closely spaced clerestory windows around its base.',
        photoHint: 'hero'
      },
      {
        id: 'tr_cappadocia',
        category: 'landmark',
        art: 'tsingy_karst',
        title: 'Cappadocia Rock Valleys',
        pillTitle: 'Cappadocia',
        localName: 'Göreme, Central Anatolia',
        lat: 38.64,
        lon: 34.83,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Wind and rain sculpted soft volcanic tuff into whimsical fairy chimneys where ancient communities carved cave dwellings, dovecotes, and painted sanctuaries.',
        funFact: 'Beneath Cappadocia lie multi-level subterranean cities like Derinkuyu, complete with stone rolling doors and deep ventilation shafts.',
        photoHint: null
      },
      {
        id: 'tr_gobekli_tepe',
        category: 'landmark',
        art: 'megalith_trilithon',
        title: 'Göbekli Tepe',
        localName: 'Şanlıurfa, Upper Mesopotamia',
        lat: 37.22,
        lon: 38.92,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Erected around 9600 BCE, monumental T-shaped limestone pillars carved with foxes, cranes, and wild boars form the world’s oldest known megalithic sanctuary.',
        funFact: 'Göbekli Tepe predates Stonehenge by more than 6,000 years and was built by hunter-gatherers before pottery was invented.',
        photoHint: null
      },
      {
        id: 'tr_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Dalyan Loggerhead Turtles',
        pillTitle: 'Loggerhead Turtles',
        localName: 'İztuzu Beach, Muğla',
        lat: 36.79,
        lon: 28.62,
        interaction: 'hop',
        story: 'Every summer, Caretta caretta sea turtles return to the golden sandbar where the Dalyan River meets the turquoise Mediterranean to lay their eggs.',
        funFact: 'İztuzu Beach closes to visitors after sunset during nesting season so newly hatched turtles can follow natural moonlight straight to the sea.',
        photoHint: 'wildlife'
      },
      {
        id: 'tr_tulips',
        category: 'flora',
        art: 'tulip_field',
        title: 'Anatolian Wild Tulips',
        pillTitle: 'Anatolian Tulips',
        localName: 'Aegean & Highland Meadows',
        lat: 38.42,
        lon: 27.14,
        interaction: 'petals',
        story: 'Long before tulips reached Holland, Ottoman gardeners cultivated hundreds of slender Anatolian lale varieties and celebrated them in art, tiles, and poetry.',
        funFact: 'The English word “tulip” comes from tülbend (turban), inspired by the flower’s graceful folded petals.',
        photoHint: null
      },
      {
        id: 'tr_baklava_coffee',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Baklava & Turkish Coffee',
        pillTitle: 'Baklava & Coffee',
        localName: 'Gaziantep & Coffeehouses',
        lat: 37.07,
        lon: 37.38,
        interaction: 'steam',
        story: 'Forty paper-thin layers of hand-rolled phyllo filled with emerald Antep pistachios pair with velvety, cardamom-kissed coffee brewed slowly in a copper cezve.',
        funFact: 'UNESCO honors Turkish coffee culture with the proverb: “A single cup of coffee is remembered for forty years of friendship.”',
        photoHint: 'cuisine'
      },
      {
        id: 'tr_rize_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Black Sea Rize Çay',
        localName: 'Rize Emerald Hills',
        lat: 41.02,
        lon: 40.52,
        interaction: 'steam',
        story: 'Brewed in a stacked double teapot called a çaydanlık, ruby-bright black tea from misty Black Sea slopes is poured into slender tulip-shaped glasses.',
        funFact: 'The pinched waist of the tulip glass keeps the tea warm at the bottom while staying cool enough to hold at the rim.',
        photoHint: null
      },
      {
        id: 'tr_baglama',
        category: 'music',
        art: 'oud_lute',
        title: 'Anatolian Bağlama Saz',
        pillTitle: 'Bağlama Saz',
        localName: 'Ankara & Folk Bards',
        lat: 39.93,
        lon: 32.86,
        interaction: 'music',
        story: 'Carved from resonant mulberry wood, the long-necked bağlama has carried the songs of Anatolian minstrels (aşıklar) across valleys for centuries.',
        funFact: 'Its movable tied frets let musicians play delicate microtonal makam melodies unique to Anatolian folk music.',
        photoHint: null
      },
      {
        id: 'tr_kilim',
        category: 'festival',
        art: 'woven_rug',
        title: 'Anatolian Kilim Weaving',
        pillTitle: 'Kilim Weaving',
        localName: 'Konya & Highland Looms',
        lat: 37.87,
        lon: 32.48,
        interaction: 'confetti',
        story: 'Flat-woven wool kilims dyed with madder root, walnut husks, and indigo encode wishes for abundance, protection, and harmony in geometric motifs.',
        funFact: 'Weavers traditionally included subtle motifs like elibelinde (“hands on hips”) to symbolize joy, family, and good fortune.',
        photoHint: null
      },
      {
        id: 'tr_mimar_sinan',
        category: 'figure',
        art: 'architect_draft',
        title: 'Mimar Sinan',
        localName: 'Chief Ottoman Architect',
        lat: 41.02,
        lon: 28.96,
        interaction: 'glow',
        story: 'Over a fifty-year career in the 16th century, master architect Mimar Sinan designed more than 300 aqueducts, bridges, schools, and light-filled domed mosques.',
        funFact: 'Sinan called the Süleymaniye Mosque in Istanbul his “journeyman work” and the Selimiye Mosque in Edirne his “masterpiece.”',
        photoHint: null
      },
      {
        id: 'tr_rumi',
        category: 'figure',
        art: 'poet_writer',
        title: 'Jalal ad-Din Rumi',
        localName: 'Konya, Central Anatolia',
        lat: 37.87,
        lon: 32.50,
        interaction: 'glow',
        story: 'Living and teaching in 13th-century Konya, poet and scholar Mevlana Rumi composed timeless verses of compassion, wonder, and universal hospitality.',
        funFact: 'Every December in Konya, the Şeb-i Arus commemoration honors Rumi’s legacy with reed ney flute music and meditative sema.',
        photoHint: null
      },
      {
        id: 'tr_balloons',
        category: 'transport',
        art: 'hot_air_balloon_mini',
        title: 'Cappadocia Dawn Balloons',
        pillTitle: 'Dawn Balloons',
        localName: 'Göreme & Love Valley',
        lat: 38.65,
        lon: 34.83,
        interaction: 'zoom',
        story: 'As first light pinks the Anatolian plateau, dozens of colorful hot-air balloons drift quietly over apricot orchards, canyons, and volcanic spires.',
        funFact: 'Calm early-morning valley breezes let pilots steer up and down between air currents, skimming just above the rock pinnacles.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // JORDAN (JO)
  // ===========================================================================
  JO: {
    iso2: 'JO',
    tagline: 'Rose-Red Stone & Starlit Wadis',
    subtitle: 'Carved Nabataean canyons, Roman colonnades, crimson desert monoliths, and warm Bedouin hospitality beneath clear skies.',
    palette: {
      land: '#E8C194',
      landShade: '#CA8E62',
      sea: '#C3DCE0',
      seaDeep: '#A5C7D0',
      accent: '#C96348',
      secondary: '#3D8C85',
      ink: INK
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'eagles',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Dead Sea', lat: 31.5, lon: 35.65, x: 0.22, y: 0.44, kind: 'region', rotate: -78 },
      { text: 'Gulf of Aqaba', lat: 29.35, lon: 34.92, x: 0.24, y: 0.88, kind: 'sea', rotate: -45 },
      { text: 'Syrian Desert', lat: 32, lon: 37.8, x: 0.76, y: 0.34, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 29.6, lon: 35.4, scale: 1.05 },
      { kind: 'mountain_chain', lat: 30.4, lon: 35.5, scale: 0.95 },
      { kind: 'sand_dunes', lat: 31.3, lon: 37.2, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Historic Hejaz Desert Line',
        points: [[0.46, 0.24], [0.44, 0.56], [0.38, 0.82]],
        speed: 0.07,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['sand_dune', 'date_palm', 'olive_tree', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: 'steam_train',
      nightLanternColor: 0xffa852
    },
    vignettes: [
      {
        id: 'jo_petra',
        category: 'landmark',
        art: 'petra_facade',
        title: 'Petra & Al-Khazneh',
        localName: 'Ma’an, Southern Jordan',
        lat: 30.33,
        lon: 35.44,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Emerging from the narrow sandstone cleft of the Siq, travelers behold Al-Khazneh—the 40-meter-tall Treasury chiseled directly into rose-red cliffs by the Nabataeans.',
        funFact: 'Nabataean engineers carved hidden terracotta water pipes and cisterns along the cliffs, sustaining a thriving oasis city of 30,000 people.',
        photoHint: 'hero'
      },
      {
        id: 'jo_wadi_rum',
        category: 'landmark',
        art: 'sand_dunes_art',
        title: 'Wadi Rum Moon Valley',
        pillTitle: 'Wadi Rum Valley',
        localName: 'Aqaba Governorate',
        lat: 29.57,
        lon: 35.42,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Soaring sandstone mesas, natural rock bridges, and 12,000-year-old petroglyphs rise from rust-red sands that glow copper at sunset.',
        funFact: 'Wadi Rum’s dramatic Martian-like desert canyons have served as the backdrop for numerous classic films about space exploration.',
        photoHint: null
      },
      {
        id: 'jo_jerash',
        category: 'landmark',
        art: 'parthenon',
        title: 'Ancient City of Jerash',
        pillTitle: 'Ancient Jerash',
        localName: 'Northern Highlands',
        lat: 32.28,
        lon: 35.89,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'An elliptical Oval Plaza ringed by 56 Ionic columns opens onto chariot-rutted avenues, temples, and twin stone theaters of Greco-Roman Gerasa.',
        funFact: 'The South Theater’s acoustics are so precise that a whisper spoken at the center stone of the stage carries clearly to the highest seats.',
        photoHint: null
      },
      {
        id: 'jo_oryx',
        category: 'wildlife',
        art: 'oryx_antelope',
        title: 'Arabian Oryx',
        localName: 'Shaumari Wildlife Reserve',
        lat: 31.74,
        lon: 36.75,
        interaction: 'hop',
        story: 'With gleaming white coats that reflect desert heat and twin straight horns, the graceful Arabian oryx thrives again in Jordan’s protected steppes.',
        funFact: 'Once extinct in the wild in 1972, the Arabian oryx became one of conservation’s greatest triumphs thanks to reintroduction programs in Jordan and Arabia.',
        photoHint: 'wildlife'
      },
      {
        id: 'jo_aqaba_reef',
        category: 'flora',
        art: 'coral_reef',
        title: 'Aqaba Coral Gardens',
        localName: 'Red Sea Marine Park',
        lat: 29.45,
        lon: 34.98,
        interaction: 'petals',
        story: 'Warm, crystal-clear waters at the northern tip of the Red Sea shelter vibrant brain corals, sea fans, parrotfish, and hawksbill turtles.',
        funFact: 'Corals in the Gulf of Aqaba show remarkable natural resilience to warm ocean temperatures, making them vital to marine science.',
        photoHint: null
      },
      {
        id: 'jo_mansaf',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Traditional Mansaf',
        localName: 'Karak & Jordan’s National Dish',
        lat: 31.18,
        lon: 35.70,
        interaction: 'steam',
        story: 'Tender lamb simmered in tangy fermented jameed yogurt sauce is served over fragrant saffron rice and paper-thin shrak flatbread, crowned with toasted almonds and pine nuts.',
        funFact: 'Inscribed by UNESCO as Intangible Cultural Heritage, sharing Mansaf from a single communal platter symbolizes respect, peace, and welcome.',
        photoHint: 'cuisine'
      },
      {
        id: 'jo_coffee_knafeh',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Cardamom Coffee & Knafeh',
        pillTitle: 'Coffee & Knafeh',
        localName: 'Downtown Amman',
        lat: 31.95,
        lon: 35.93,
        interaction: 'steam',
        story: 'Lightly roasted Arabic coffee infused with green cardamom is poured from a gleaming dallah pot alongside warm, syrupy cheese knafeh dusted with pistachios.',
        funFact: 'In Jordanian etiquette, gently tilting your empty cup side to side tells your host “Thank you, I have had plenty.”',
        photoHint: null
      },
      {
        id: 'jo_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Levantine Oud Lute',
        localName: 'Amman & Desert Gatherings',
        lat: 31.96,
        lon: 35.92,
        interaction: 'music',
        story: 'Pear-shaped and fretless, the warm-toned oud traces lyrical Arabic maqam improvisations in lively courtyards and starlit desert camps.',
        funFact: 'The word “lute” in English descends directly from the Arabic name al-‘ud, meaning “the wood.”',
        photoHint: null
      },
      {
        id: 'jo_madaba',
        category: 'festival',
        art: 'zellige_mosaic',
        title: 'Madaba Stone Mosaics',
        pillTitle: 'Madaba Mosaics',
        localName: 'City of Mosaics',
        lat: 31.72,
        lon: 35.79,
        interaction: 'confetti',
        story: 'Artisans in Madaba continue a 1,500-year tradition of hand-cutting local limestone into tiny colored tesserae depicting wildlife, palms, and ancient maps.',
        funFact: 'Madaba’s 6th-century floor mosaic is the oldest surviving cartographic map of the Holy Land and Jordan Valley.',
        photoHint: null
      },
      {
        id: 'jo_aretas',
        category: 'figure',
        art: 'architect_draft',
        title: 'King Aretas IV of Petra',
        pillTitle: 'King Aretas IV',
        localName: 'Nabataean Golden Age',
        lat: 30.34,
        lon: 35.45,
        interaction: 'glow',
        story: 'Ruling from 9 BCE to 40 CE, Aretas IV—known as “Lover of His People”—guided Petra’s artistic zenith, expanding its grand theater, temples, and frankincense trade.',
        funFact: 'Nabataean coins under Aretas IV were among the earliest in the region to portray both the king and his queen side by side.',
        photoHint: null
      },
      {
        id: 'jo_arar',
        category: 'figure',
        art: 'poet_writer',
        title: 'Mustafa Wahbi al-Tal (Arar)',
        pillTitle: 'Poet Arar',
        localName: 'Irbid, Northern Jordan',
        lat: 32.55,
        lon: 35.85,
        interaction: 'glow',
        story: 'Celebrated as Jordan’s national poet, Arar (1899–1949) championed everyday people, freedom, and the windswept beauty of Jordan’s valleys in vivid verse.',
        funFact: 'His hilltop family home in Irbid now serves as a literary museum hosting poetry readings and cultural gatherings.',
        photoHint: null
      },
      {
        id: 'jo_hejaz_rail',
        category: 'transport',
        art: 'steam_train',
        title: 'Hejaz Desert Railway',
        pillTitle: 'Hejaz Railway',
        localName: 'Amman to Wadi Rum',
        lat: 30.19,
        lon: 35.73,
        interaction: 'zoom',
        story: 'Built in the early 1900s across arid plateaus, historic steel tracks and restored vintage steam locomotives still evoke the romance of desert rail travel.',
        funFact: 'Stone-arched station houses along the line were constructed with thick limestone walls to stay cool in the midday desert sun.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // UNITED ARAB EMIRATES (AE)
  // ===========================================================================
  AE: {
    iso2: 'AE',
    tagline: 'Star Dunes, Dhows & Sky Spires',
    subtitle: 'Where pearl-diving harbors and sunlit palm oases meet gleaming architectural skylines and serene desert reserves.',
    palette: {
      land: '#EED09A',
      landShade: '#D4A568',
      sea: '#BCE0DF',
      seaDeep: '#9CC8CE',
      accent: '#C96544',
      secondary: '#3C9396',
      ink: INK
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'gulls',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Persian Gulf', lat: 25.4, lon: 53.5, x: 0.34, y: 0.20, kind: 'sea', rotate: -14 },
      { text: 'Gulf of Oman', lat: 25.2, lon: 57.2, x: 0.88, y: 0.34, kind: 'sea', rotate: 24 },
      { text: 'Hajar Mountains', lat: 25.1, lon: 56.1, x: 0.78, y: 0.40, kind: 'range', rotate: 52 },
      { text: 'Liwa Dunes', lat: 23.1, lon: 53.8, x: 0.38, y: 0.78, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 23.1, lon: 53.8, scale: 1.15 },
      { kind: 'sand_dunes', lat: 24.1, lon: 55.0, scale: 1.0 },
      { kind: 'mountain_chain', lat: 25.3, lon: 56.1, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'arabian_dhow',
        label: 'Arabian Gulf Pearl Coast',
        points: [[0.18, 0.42], [0.44, 0.30], [0.68, 0.22]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['date_palm', 'sand_dune', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: null,
      nightLanternColor: 0xffba5a
    },
    vignettes: [
      {
        id: 'ae_burj_khalifa',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'Burj Khalifa & Al Fahidi',
        pillTitle: 'Burj Khalifa',
        localName: 'Dubai',
        lat: 25.20,
        lon: 55.27,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Soaring 828 meters above the desert coast, the world’s tallest tower echoes the geometry of the desert spider lily just minutes from Al Fahidi’s historic coral-stone wind towers.',
        funFact: 'Traditional barjeel wind towers in Al Fahidi catch coastal breezes from any direction and funnel cool air down into courtyard rooms without electricity.',
        photoHint: 'hero'
      },
      {
        id: 'ae_sheikh_zayed',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Sheikh Zayed Grand Mosque',
        pillTitle: 'Grand Mosque',
        localName: 'Abu Dhabi',
        lat: 24.41,
        lon: 54.47,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Eighty-two luminous white marble domes, floral mother-of-pearl columns, and tranquil reflecting pools celebrate Islamic craft from across the world.',
        funFact: 'Its main prayer hall features the world’s largest hand-knotted carpet, woven by 1,200 artisans over two years.',
        photoHint: null
      },
      {
        id: 'ae_al_ain',
        category: 'landmark',
        art: 'date_palm_oasis',
        title: 'Al Ain Date Palm Oasis',
        pillTitle: 'Al Ain Oasis',
        localName: 'Eastern Abu Dhabi',
        lat: 24.21,
        lon: 55.76,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Shaded pathways wind beneath 147,000 rustling date palms irrigated by ancient falaj gravity channels fed from the Hajar Mountains.',
        funFact: 'Archaeological tombs near nearby Jebel Hafeet show people have flourished in this desert oasis for over 4,000 years.',
        photoHint: null
      },
      {
        id: 'ae_oryx',
        category: 'wildlife',
        art: 'oryx_antelope',
        title: 'Sir Bani Yas Oryx',
        localName: 'Al Dhafra Island Sanctuary',
        lat: 24.33,
        lon: 52.60,
        interaction: 'hop',
        story: 'Protected island hills and coastal mangroves shelter one of the largest free-roaming herds of Arabian oryx and sand gazelles in the region.',
        funFact: 'Arabian oryx can sense distant desert rainfall tens of kilometers away and trek toward fresh green shoots.',
        photoHint: 'wildlife'
      },
      {
        id: 'ae_flamingos',
        category: 'wildlife',
        art: 'flamingo',
        title: 'Ras Al Khor Flamingos',
        pillTitle: 'Khor Flamingos',
        localName: 'Dubai Creek Wetlands',
        lat: 25.19,
        lon: 55.32,
        interaction: 'hop',
        story: 'Just beyond the gleaming skyline, tranquil tidal mudflats and grey mangroves host hundreds of rosy greater flamingos wading in shallow lagoons.',
        funFact: 'Coastal mangroves along the UAE shore act as vital nurseries for juvenile fish and store rich blue carbon.',
        photoHint: null
      },
      {
        id: 'ae_machboos',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Emirati Spiced Machboos',
        pillTitle: 'Spiced Machboos',
        localName: 'Sharjah & Coastal Tables',
        lat: 25.34,
        lon: 55.42,
        interaction: 'steam',
        story: 'Fragrant basmati rice simmers with dried black lime (loomi), saffron, rosewater, and warm bezar spices alongside tender roasted fish or lamb.',
        funFact: 'Sun-dried loomi limes give Gulf cuisine its signature smoky, citrusy depth.',
        photoHint: 'cuisine'
      },
      {
        id: 'ae_gahwa',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Emirati Gahwa & Dates',
        pillTitle: 'Gahwa & Dates',
        localName: 'Abu Dhabi Majlis',
        lat: 24.47,
        lon: 54.37,
        interaction: 'steam',
        story: 'Golden, lightly roasted Arabic coffee scented with saffron and cardamom is poured into small finjan cups and paired with honeyed Khalas dates.',
        funFact: 'By tradition, the host fills only the bottom third of the cup so the coffee stays piping hot and invites generous refills.',
        photoHint: null
      },
      {
        id: 'ae_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Gulf Oud & Pearl Songs',
        pillTitle: 'Gulf Oud Songs',
        localName: 'Coastal Majlis Heritage',
        lat: 24.49,
        lon: 54.38,
        interaction: 'music',
        story: 'Rich, resonant oud melodies intertwine with rhythmic sea-shanty clapping from the historic Nahham singers who once kept spirits high aboard pearl-diving dhows.',
        funFact: 'Al-Ayyala, a joyful rhythmic chant and drum performance, is recognized by UNESCO as living heritage of the UAE and Oman.',
        photoHint: null
      },
      {
        id: 'ae_al_sadu',
        category: 'festival',
        art: 'woven_rug',
        title: 'Al Sadu Bedouin Weaving',
        pillTitle: 'Al Sadu Weaving',
        localName: 'Liwa & Desert Communities',
        lat: 23.13,
        lon: 53.77,
        interaction: 'confetti',
        story: 'Using ground looms, Bedouin women weave crisp geometric stripes of crimson, ivory, and charcoal wool into tent dividers, cushions, and camel trappings.',
        funFact: 'Many Al Sadu patterns mirror desert life—from rippled sand dunes to the tracks of desert birds.',
        photoHint: null
      },
      {
        id: 'ae_ibn_majid',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Ahmad ibn Majid',
        localName: 'Julfar (Ras Al Khaimah)',
        lat: 25.79,
        lon: 55.94,
        interaction: 'glow',
        story: 'Born in Julfar in the 1430s, the legendary “Lion of the Sea” authored over forty poetic manuals on star navigation, monsoon winds, and Indian Ocean currents.',
        funFact: 'His masterwork, the Book of Useful Information on the Principles of Navigation, guided mariners from East Africa to Malacca for centuries.',
        photoHint: null
      },
      {
        id: 'ae_ousha',
        category: 'figure',
        art: 'poet_writer',
        title: 'Ousha Al Suwaidi',
        localName: 'Al Ain (Fatat Al Arab)',
        lat: 24.22,
        lon: 55.74,
        interaction: 'glow',
        story: 'Revered as “Fatat Al Arab” (Daughter of the Arabs), Ousha bint Khalifa Al Suwaidi (1920–2018) elevated vernacular Nabati poetry into beloved Emirati song.',
        funFact: 'Her eloquent verses celebrating desert wisdom, gratitude, and heritage are studied by students and sung by musicians across the Gulf.',
        photoHint: null
      },
      {
        id: 'ae_dhow',
        category: 'transport',
        art: 'arabian_dhow',
        title: 'Dubai Creek Wooden Abra',
        pillTitle: 'Wooden Abra',
        localName: 'Historic Creek Crossing',
        lat: 25.27,
        lon: 55.30,
        interaction: 'zoom',
        story: 'Hand-built wooden water taxis and lateen-sailed dhows still ferry passengers between the spice and textile souks of Deira and Bur Dubai.',
        funFact: 'For decades, crossing Dubai Creek on a wooden abra has remained one of the world’s most affordable and scenic commuter rides.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // SAUDI ARABIA (SA)
  // ===========================================================================
  SA: {
    iso2: 'SA',
    tagline: 'Nabataean Cliffs & Crimson Sands',
    subtitle: 'From sandstone tombs in AlUla and coral-stone Red Sea alleys to mountain cloud terraces and the vast Empty Quarter.',
    palette: {
      land: '#ECC990',
      landShade: '#D19A60',
      sea: '#C1DCE0',
      seaDeep: '#A2C5CE',
      accent: '#C9613B',
      secondary: '#458F86',
      ink: INK
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'eagles',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Red Sea', lat: 22, lon: 37.8, x: 0.16, y: 0.62, kind: 'sea', rotate: 58 },
      { text: 'Persian Gulf', lat: 26.8, lon: 50.6, x: 0.78, y: 0.34, kind: 'sea', rotate: 32 },
      { text: 'Rub’ al Khali', lat: 20.5, lon: 50, x: 0.70, y: 0.76, kind: 'region', rotate: -10 },
      { text: 'Asir Mountains', lat: 18.5, lon: 42.5, x: 0.38, y: 0.80, kind: 'range', rotate: 54 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 20.4, lon: 50.5, scale: 1.2 },
      { kind: 'sand_dunes', lat: 28.4, lon: 41.2, scale: 1.05 },
      { kind: 'mountain_chain', lat: 18.4, lon: 42.4, scale: 1.0 },
      { kind: 'mountain_chain', lat: 26.8, lon: 37.9, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'arabian_dhow',
        label: 'Red Sea Coral Trade Route',
        points: [[0.14, 0.42], [0.22, 0.64], [0.30, 0.84]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'shinkansen_train',
        label: 'Haramain Desert Express',
        points: [[0.24, 0.46], [0.26, 0.56], [0.28, 0.66]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['sand_dune', 'date_palm', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffad4d
    },
    vignettes: [
      {
        id: 'sa_hegra',
        category: 'landmark',
        art: 'petra_facade',
        title: 'Hegra (Madain Salih)',
        pillTitle: 'Hegra Tombs',
        localName: 'AlUla Sandstone Canyons',
        lat: 26.79,
        lon: 37.95,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'More than 110 finely chiseled Nabataean tomb facades rise from honey-gold sandstone outcrops along the ancient incense trade route.',
        funFact: 'The iconic Tomb of Lihyan son of Kuza (Qasr al-Farid) was carved from a single solitary boulder standing four stories tall.',
        photoHint: 'hero'
      },
      {
        id: 'sa_diriyah',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'At-Turaif in Diriyah',
        pillTitle: 'Diriyah Fortress',
        localName: 'Wadi Hanifah, Riyadh',
        lat: 24.73,
        lon: 46.57,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Warm adobe palaces with triangular rooftop vents and carved palm-wood doors showcase classic Najdi mudbrick architecture above a lush desert wadi.',
        funFact: 'Thick sun-dried mudbrick walls mixed with straw naturally insulate interiors against both blazing summer days and cool desert nights.',
        photoHint: null
      },
      {
        id: 'sa_al_balad',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Historic Jeddah Al-Balad',
        pillTitle: 'Jeddah Al-Balad',
        localName: 'Red Sea Coast',
        lat: 21.49,
        lon: 39.19,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Centuries-old merchant mansions built of Red Sea coral stone feature intricate teakwood roshan bay windows that catch cool coastal sea breezes.',
        funFact: 'For over a thousand years, Al-Balad’s bustling harbors and spice souks welcomed travelers arriving by sea from across the Indian Ocean.',
        photoHint: null
      },
      {
        id: 'sa_camel',
        category: 'wildlife',
        art: 'camel',
        title: 'Arabian Dromedary Camel',
        pillTitle: 'Arabian Camel',
        localName: 'Rub’ al Khali & Najd',
        lat: 20.50,
        lon: 50.00,
        interaction: 'hop',
        story: 'Celebrated in poetry and desert travel for millennia, the single-humped Arabian camel crosses towering apricot dunes with serene endurance.',
        funFact: 'A camel’s hump stores energy-rich fat rather than water, while its double row of long eyelashes shields its eyes from blowing sand.',
        photoHint: 'wildlife'
      },
      {
        id: 'sa_al_ahsa',
        category: 'flora',
        art: 'date_palm_oasis',
        title: 'Al-Ahsa Date Palm Oasis',
        pillTitle: 'Al-Ahsa Oasis',
        localName: 'Eastern Province',
        lat: 25.38,
        lon: 49.59,
        interaction: 'petals',
        story: 'Fed by natural artesian springs, over 2.5 million date palms form the world’s largest natural oasis, shading citrus groves and rice paddies.',
        funFact: 'Al-Ahsa’s famed Khalas dates are prized for their caramel-like sweetness and glossy amber skin.',
        photoHint: null
      },
      {
        id: 'sa_red_sea_reef',
        category: 'flora',
        art: 'coral_reef',
        title: 'Red Sea Coral Atolls',
        pillTitle: 'Red Sea Reefs',
        localName: 'Farasan & Yanbu Waters',
        lat: 22.30,
        lon: 38.95,
        interaction: 'petals',
        story: 'Over 1,800 kilometers of pristine Red Sea coastline harbor kaleidoscopic coral gardens, spinner dolphins, and rare dugongs.',
        funFact: 'Nearly 15% of the Red Sea’s fish species are endemic, found in no other ocean on Earth.',
        photoHint: null
      },
      {
        id: 'sa_kabsa',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Fragrant Saudi Kabsa',
        pillTitle: 'Saudi Kabsa',
        localName: 'Riyadh & Arabian Hospitality',
        lat: 24.71,
        lon: 46.68,
        interaction: 'steam',
        story: 'Spiced long-grain rice cooked with black lime, cardamom, saffron, cinnamon, and roasted almonds crowns a generous platter shared with family and guests.',
        funFact: 'The name Kabsa derives from the Arabic root meaning “to press,” describing how all ingredients simmer together in one aromatic pot.',
        photoHint: 'cuisine'
      },
      {
        id: 'sa_qahwa',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Saudi Qahwa & Dates',
        localName: 'Al-Qassim & Majlis Tradition',
        lat: 26.33,
        lon: 43.97,
        interaction: 'steam',
        story: 'Blonde-roasted Arabian coffee infused with fresh cardamom, cloves, and saffron is served from a brass dallah alongside sweet Sukkari dates.',
        funFact: 'In the Asir highlands of southwest Saudi Arabia, farmers have cultivated heirloom Khawlani arabica coffee beans on mountain terraces for over 300 years.',
        photoHint: null
      },
      {
        id: 'sa_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Arabian Oud & Samri',
        localName: 'Najd & Hijaz Melodies',
        lat: 24.69,
        lon: 46.72,
        interaction: 'music',
        story: 'Expressive oud plucks and rhythmic frame drums accompany Samri and Ardah folk poetry performed under desert stars.',
        funFact: 'Traditional Najdi Ardah combines drumbeats, chanted verse, and synchronized steps in joyful community celebrations.',
        photoHint: null
      },
      {
        id: 'sa_al_qatt',
        category: 'festival',
        art: 'zellige_mosaic',
        title: 'Al-Qatt Al-Asiri Fresco Art',
        pillTitle: 'Al-Qatt Frescoes',
        localName: 'Abha & Rijal Almaa, Asir',
        lat: 18.22,
        lon: 42.50,
        interaction: 'confetti',
        story: 'Women artists in the misty Asir mountains paint vibrant geometric murals of cobalt, ochre, and vermilion inside guest rooms using natural mineral pigments.',
        funFact: 'Recognized by UNESCO, Al-Qatt Al-Asiri patterns turn whitewashed mud-and-stone homes into jewel-like welcome halls.',
        photoHint: null
      },
      {
        id: 'sa_imru_al_qais',
        category: 'figure',
        art: 'poet_writer',
        title: 'Imru’ al-Qais',
        localName: '6th-Century Najd Poet',
        lat: 25.10,
        lon: 44.50,
        interaction: 'glow',
        story: 'Regarded as the father of classical Arabic poetry, Imru’ al-Qais composed the opening ode of the famed Mu’allaqat, painting desert storms and starlight in vivid meter.',
        funFact: 'Legend tells that the seven greatest pre-Islamic odes were woven in gold letters and hung in honor at Mecca.',
        photoHint: null
      },
      {
        id: 'sa_sambuk',
        category: 'transport',
        art: 'arabian_dhow',
        title: 'Red Sea Sambuk Dhow',
        localName: 'Jeddah & Farasan Harbors',
        lat: 21.52,
        lon: 39.14,
        interaction: 'zoom',
        story: 'With sweeping curved bows and billowing triangular lateen sails, wooden sambuk dhows have sailed the coral passages of the Red Sea for centuries.',
        funFact: 'The lateen sail allowed Arabian navigators to tack smoothly against shifting seasonal Red Sea winds.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // OMAN (OM)
  // ===========================================================================
  OM: {
    iso2: 'OM',
    tagline: 'Frankincense Coasts & Emerald Wadis',
    subtitle: 'Turquoise mountain canyons, honey-colored forts, nesting sea turtles, and centuries-old wooden dhow shipyards.',
    palette: {
      land: '#E8CCA0',
      landShade: '#C8A06A',
      sea: '#B8DEDD',
      seaDeep: '#95C5CB',
      accent: '#C46444',
      secondary: '#3A948E',
      ink: INK
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'coral_breeze',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Gulf of Oman', lat: 24.4, lon: 58.6, x: 0.72, y: 0.22, kind: 'sea', rotate: 24 },
      { text: 'Arabian Sea', lat: 18.5, lon: 59.5, x: 0.76, y: 0.76, kind: 'sea', rotate: -34 },
      { text: 'Al Hajar Mountains', lat: 23.1, lon: 57.4, x: 0.56, y: 0.34, kind: 'range', rotate: 22 },
      { text: 'Dhofar Coast', lat: 17.2, lon: 54.1, x: 0.26, y: 0.80, kind: 'region', rotate: -20 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 23.2, lon: 57.3, scale: 1.1 },
      { kind: 'sand_dunes', lat: 21.9, lon: 58.8, scale: 1.05 },
      { kind: 'sand_dunes', lat: 19.2, lon: 55.6, scale: 1.0 },
      { kind: 'mountain_chain', lat: 17.2, lon: 54.2, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'arabian_dhow',
        label: 'Muscat to Sur Maritime Voyage',
        points: [[0.58, 0.20], [0.76, 0.34], [0.68, 0.56]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['date_palm', 'sand_dune', 'snow_peak', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: null,
      nightLanternColor: 0xffb352
    },
    vignettes: [
      {
        id: 'om_nizwa',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Nizwa Fort & Aflaj',
        localName: 'Ad Dakhiliyah',
        lat: 22.93,
        lon: 57.53,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Completed in the 1650s, Nizwa’s massive circular sandstone tower overlooks bustling silver-and-pottery souks and palm oases fed by UNESCO-listed aflaj water channels.',
        funFact: 'Oman’s communal aflaj irrigation system uses sundials and star positions to share mountain spring water fairly among village farms.',
        photoHint: 'hero'
      },
      {
        id: 'om_jebel_shams',
        category: 'landmark',
        art: 'canyon_gorge',
        title: 'Jebel Shams Canyon',
        localName: 'Al Hajar Highlands',
        lat: 23.24,
        lon: 57.26,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Known as the “Mountain of the Sun,” Oman’s highest peak (3,009 m) gazes into Wadi Ghul, a dramatic kilometer-deep limestone gorge with terraced rose gardens nearby.',
        funFact: 'In spring, villagers on neighboring Jebel Akhdar harvest thousands of pink Damask roses to distill fragrant rosewater in earthen kilns.',
        photoHint: null
      },
      {
        id: 'om_grand_mosque',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Sultan Qaboos Mosque',
        pillTitle: 'Qaboos Mosque',
        localName: 'Muscat',
        lat: 23.58,
        lon: 58.39,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Carved warm sandstone arcades, turquoise-and-gold mosaic niches, and peaceful frangipani courtyards welcome visitors from around the world in Muscat.',
        funFact: 'Five slender minarets surround the sanctuary, paired with a soaring crystal chandelier illuminated by over a thousand warm lamps.',
        photoHint: null
      },
      {
        id: 'om_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Ras Al Jinz Green Turtles',
        pillTitle: 'Green Turtles',
        localName: 'Easternmost Arabian Cape',
        lat: 22.43,
        lon: 59.82,
        interaction: 'hop',
        story: 'Under moonlit skies, thousands of endangered green sea turtles haul ashore each year on the quiet sandy coves of Ras Al Jinz to nest.',
        funFact: 'Female green turtles navigate thousands of kilometers across the Indian Ocean to return to the exact beach where they hatched.',
        photoHint: 'wildlife'
      },
      {
        id: 'om_oryx',
        category: 'wildlife',
        art: 'oryx_antelope',
        title: 'Al Wusta Arabian Oryx',
        pillTitle: 'Arabian Oryx',
        localName: 'Central Desert Plains',
        lat: 19.95,
        lon: 57.00,
        interaction: 'hop',
        story: 'Across fog-kissed limestone plains where coastal morning mist nourishes hardy desert shrubs, protected herds of white Arabian oryx graze freely.',
        funFact: 'Oman’s 1982 release of Arabian oryx into the Jiddat al-Harasis desert marked the species’ historic return to the wild.',
        photoHint: null
      },
      {
        id: 'om_frankincense',
        category: 'flora',
        art: 'fruit_orchard',
        title: 'Dhofar Frankincense Trees',
        pillTitle: 'Frankincense',
        localName: 'Wadi Dawkah, Salalah',
        lat: 17.02,
        lon: 54.09,
        interaction: 'petals',
        story: 'Gnarled Boswellia sacra trees thrive in Dhofar’s misty summer khareef monsoon, yielding pale green tears of aromatic luban resin prized since antiquity.',
        funFact: 'Omani frankincense was once traded by caravan and dhow all the way to Rome, India, and China, worth its weight in gold.',
        photoHint: null
      },
      {
        id: 'om_shuwa',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Festive Omani Shuwa',
        localName: 'Nizwa & Eid Gatherings',
        lat: 22.94,
        lon: 57.54,
        interaction: 'steam',
        story: 'Marinated in date vinegar, coriander, cumin, and cardamom, meat is wrapped in banana leaves and slow-roasted in an underground ember pit for up to two days.',
        funFact: 'Whole neighborhoods often share a single communal underground tannour oven during Eid celebrations.',
        photoHint: 'cuisine'
      },
      {
        id: 'om_halwa_kahwa',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Omani Kahwa & Halwa',
        localName: 'Mutrah Souk, Muscat',
        lat: 23.61,
        lon: 58.59,
        interaction: 'steam',
        story: 'Glossy saffron-and-rosewater halwa studded with cashews melts on the tongue beside brisk, cardamom-spiced Omani coffee.',
        funFact: 'Master halwa makers stir copper cauldrons over wood fires for hours, guarding family recipes passed down for generations.',
        photoHint: null
      },
      {
        id: 'om_oud',
        category: 'music',
        art: 'oud_lute',
        title: 'Omani Oud & Bar’ah',
        localName: 'Dhofar & Coastal Ensembles',
        lat: 17.05,
        lon: 54.15,
        interaction: 'music',
        story: 'Maritime rhythms from East Africa, Arabia, and the Indian Ocean blend in Oman’s musical heritage, led by the warm oud, qasaba reed flute, and hand drums.',
        funFact: 'Muscat’s Royal Opera House celebrates both traditional Omani folk ensembles and visiting orchestras from around the globe.',
        photoHint: null
      },
      {
        id: 'om_bahla_pottery',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Bahla Terracotta Pottery',
        pillTitle: 'Bahla Pottery',
        localName: 'Historic Oasis of Bahla',
        lat: 22.96,
        lon: 57.30,
        interaction: 'confetti',
        story: 'For centuries, potters in Bahla have shaped local iron-rich clay into porous water cooling jars (jahlah) and scalloped frankincense burners (majmar).',
        funFact: 'Tiny natural pores in unglazed Bahla clay jars allow gentle evaporation that keeps drinking water refreshingly cool in summer heat.',
        photoHint: null
      },
      {
        id: 'om_al_farahidi',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Al-Khalil al-Farahidi',
        pillTitle: 'Al-Farahidi',
        localName: '8th-Century Scholar of Sohar',
        lat: 24.36,
        lon: 56.75,
        interaction: 'glow',
        story: 'Born in Oman around 718 CE, linguist and music theorist Al-Khalil ibn Ahmad al-Farahidi compiled Kitab al-‘Ayn—the first comprehensive dictionary of the Arabic language.',
        funFact: 'He also codified the classical system of Arabic poetic meters (al-‘arud) after listening to the rhythmic tapping of coppersmiths in the bazaar.',
        photoHint: null
      },
      {
        id: 'om_sur_dhow',
        category: 'transport',
        art: 'arabian_dhow',
        title: 'Sur Handcrafted Dhow',
        pillTitle: 'Sur Wooden Dhow',
        localName: 'Sur Maritime Shipyard',
        lat: 22.57,
        lon: 59.53,
        interaction: 'zoom',
        story: 'In the coastal town of Sur, shipwrights still plane golden teak planks by hand to build ocean-going wooden dhows without printed blueprints.',
        funFact: 'In 1980, a replica Omani sewn-plank dhow named Sohar sailed 9,600 kilometers from Muscat to Guangzhou using medieval navigation techniques.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // IRAN (IR)
  // ===========================================================================
  IR: {
    iso2: 'IR',
    tagline: 'Turquoise Domes, Rosewater & Verse',
    subtitle: 'Ancient Persepolis columns, mirror-tiled Isfahan squares, desert windcatchers, saffron kitchens, and timeless Persian poetry.',
    palette: {
      land: '#E4CCA0',
      landShade: '#C19D6B',
      sea: '#BDDCE2',
      seaDeep: '#9BC2CE',
      accent: '#C95A42',
      secondary: '#378E99',
      ink: INK
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'swallows',
      skyMood: 'golden_amber',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Caspian Sea', lat: 38.5, lon: 51, x: 0.44, y: 0.14, kind: 'sea', rotate: 0 },
      { text: 'Persian Gulf', lat: 26.8, lon: 52.5, x: 0.44, y: 0.84, kind: 'sea', rotate: 24 },
      { text: 'Zagros Mountains', lat: 32, lon: 50.5, x: 0.30, y: 0.56, kind: 'range', rotate: 46 },
      { text: 'Dasht-e Lut', lat: 30.5, lon: 58.5, x: 0.72, y: 0.62, kind: 'region', rotate: -10 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: 35.95, lon: 52.11, scale: 1.15 },
      { kind: 'mountain_chain', lat: 32.5, lon: 49.5, scale: 1.1 },
      { kind: 'sand_dunes', lat: 30.5, lon: 58.2, scale: 1.1 },
      { kind: 'sand_dunes', lat: 34.0, lon: 54.5, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Trans-Iranian Alborz Railway',
        points: [[0.46, 0.24], [0.44, 0.42], [0.36, 0.68]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['cypress_tree', 'sand_dune', 'snow_peak', 'lantern_post'],
      coastCraft: 'arabian_dhow',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffb052
    },
    vignettes: [
      {
        id: 'ir_persepolis',
        category: 'landmark',
        art: 'parthenon',
        title: 'Persepolis (Takht-e Jamshid)',
        pillTitle: 'Persepolis Ruins',
        localName: 'Fars Province',
        lat: 29.94,
        lon: 52.89,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Founded by Darius the Great around 518 BCE, grand limestone staircases and winged-bull gateways welcomed delegations from twenty-three nations for Nowruz.',
        funFact: 'Carved reliefs along the Apadana stairs depict envoys bringing peaceful gifts—from Bactrian camels to golden vessels—with remarkable botanical and textile detail.',
        photoHint: 'hero'
      },
      {
        id: 'ir_isfahan',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Naqsh-e Jahan Square',
        pillTitle: 'Naqsh-e Jahan',
        localName: 'Isfahan',
        lat: 32.66,
        lon: 51.68,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Framed by cobalt-and-turquoise tiled domes, arched bazaar galleries, and reflecting fountains, Isfahan’s 17th-century plaza inspired the saying “Isfahan is half the world.”',
        funFact: 'Under the central dome of the Shah Mosque, a single clap echoes seven distinct times thanks to its double-shell acoustic geometry.',
        photoHint: null
      },
      {
        id: 'ir_yazd',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Yazd Mudbrick Windcatchers',
        pillTitle: 'Yazd Windcatchers',
        localName: 'Central Desert Oasis',
        lat: 31.90,
        lon: 54.37,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'A labyrinth of ochre adobe alleys and tall badgir windcatchers channels desert breezes over underground qanat water streams to cool homes naturally.',
        funFact: 'Ancient Persians also built domed ice-houses called yakhchals in Yazd that stored winter ice all summer long.',
        photoHint: null
      },
      {
        id: 'ir_cheetah',
        category: 'wildlife',
        art: 'leopard_cheetah',
        title: 'Asiatic Cheetah',
        localName: 'Touran Biosphere, Semnan',
        lat: 36.12,
        lon: 56.05,
        interaction: 'hop',
        story: 'The arid plains of central and northeastern Iran are the last wild refuge on Earth for the swift, slender Asiatic cheetah.',
        funFact: 'Adapted to cool highland winters, Asiatic cheetahs grow a slightly thicker pale-gold winter coat than their African cousins.',
        photoHint: 'wildlife'
      },
      {
        id: 'ir_damavand',
        category: 'flora',
        art: 'volcano_plume',
        title: 'Mount Damavand',
        localName: 'Alborz Range',
        lat: 35.95,
        lon: 52.11,
        interaction: 'petals',
        story: 'Rising 5,610 meters above poppy-strewn alpine meadows, snow-capped Damavand is Asia’s highest volcano and a beloved symbol in Persian epic poetry.',
        funFact: 'Every June, bright scarlet wild poppies carpet the Lar Valley foothills around Damavand’s snowy cone.',
        photoHint: null
      },
      {
        id: 'ir_tahdig',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Saffron Tahdig & Fesenjan',
        pillTitle: 'Saffron Tahdig',
        localName: 'Tehran & Persian Table',
        lat: 35.69,
        lon: 51.39,
        interaction: 'steam',
        story: 'Golden crispy saffron rice crust (tahdig) pairs with velvety walnut-and-pomegranate stew, ruby barberries, and fresh garden herbs.',
        funFact: 'Iran grows roughly 90% of the world’s saffron, hand-harvested at dawn from purple crocus blossoms in Khorasan.',
        photoHint: 'cuisine'
      },
      {
        id: 'ir_rosewater_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Persian Tea & Rosewater',
        pillTitle: 'Rosewater Tea',
        localName: 'Kashan & Samovar Houses',
        lat: 33.98,
        lon: 51.44,
        interaction: 'steam',
        story: 'Fragrant black tea brewed atop a gleaming samovar is sipped with saffron rock-candy sticks (nabat) and delicate rosewater-scented pastries from Kashan.',
        funFact: 'Every May, Kashan’s Golabgiri festival fills copper stills with millions of fresh Mohammadi rose petals.',
        photoHint: null
      },
      {
        id: 'ir_santur',
        category: 'music',
        art: 'zither_dulcimer',
        title: 'Persian Santur',
        localName: 'Isfahan & Classical Dastgah',
        lat: 32.65,
        lon: 51.67,
        interaction: 'music',
        story: 'Struck with two feather-light walnut hammers (mezrab), the trapezoidal 72-string santur shimmers like cascading courtyard water.',
        funFact: 'The Persian santur is the ancestor of hammered dulcimers played across Asia, Eastern Europe, and the Americas.',
        photoHint: null
      },
      {
        id: 'ir_carpet',
        category: 'festival',
        art: 'woven_rug',
        title: 'Persian Hand-Knotted Carpets',
        pillTitle: 'Persian Carpets',
        localName: 'Tabriz, Kashan & Kerman',
        lat: 38.08,
        lon: 46.29,
        interaction: 'confetti',
        story: 'Master weavers tie hundreds of thousands of silk and wool knots by hand to paint eternal paradise gardens of cypresses, nightingales, and medallions.',
        funFact: 'The English word “paradise” comes from Old Persian pairidaēza, meaning a walled, irrigated garden.',
        photoHint: null
      },
      {
        id: 'ir_hafez',
        category: 'figure',
        art: 'poet_writer',
        title: 'Hafez of Shiraz',
        localName: '14th-Century Lyric Poet',
        lat: 29.63,
        lon: 52.56,
        interaction: 'glow',
        story: 'Beloved across the Persian-speaking world, Hafez (1325–1390) crafted musical ghazals celebrating joy, kindness, spring blossoms, and inner wonder.',
        funFact: 'On Yalda (winter solstice) and Nowruz, families still open Hafez’s book of poems at random to read a playful poetic blessing called a Fal-e Hafez.',
        photoHint: null
      },
      {
        id: 'ir_khayyam',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Omar Khayyam',
        localName: 'Nishapur, Khorasan',
        lat: 36.21,
        lon: 58.80,
        interaction: 'glow',
        story: 'Astronomer, mathematician, and poet Omar Khayyam (1048–1131) solved cubic equations geometrically and led the design of the remarkably accurate Jalali solar calendar.',
        funFact: 'Khayyam’s solar calendar is even more astronomically precise than the Gregorian calendar—off by only one day in 3,770 years.',
        photoHint: null
      },
      {
        id: 'ir_veresk_rail',
        category: 'transport',
        art: 'alpine_train',
        title: 'Trans-Iranian Mountain Rail',
        pillTitle: 'Trans-Iranian Rail',
        localName: 'Veresk Viaduct, Alborz',
        lat: 35.90,
        lon: 53.00,
        interaction: 'zoom',
        story: 'Inscribed by UNESCO, this dramatic 1930s engineering marvel links the Caspian Sea to the Persian Gulf via sweeping stone viaducts and spiral mountain tunnels.',
        funFact: 'The graceful Veresk Bridge spans a deep Alborz gorge 110 meters high using unreinforced stone masonry arches.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // ISRAEL (IL)
  // ===========================================================================
  IL: {
    iso2: 'IL',
    tagline: 'Limestone Hills, Rift Sea & Flyways',
    subtitle: 'From sunlit Jerusalem stone alleys and Bauhaus coastal boulevards to desert canyons and one of Earth’s greatest bird flyways.',
    palette: {
      land: '#E7D5A8',
      landShade: '#C7B07E',
      sea: '#BADCE2',
      seaDeep: '#9BC4D2',
      accent: '#4674A4',
      secondary: '#D49A4A',
      ink: INK
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'swallows',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Mediterranean Sea', lat: 32.2, lon: 34, x: 0.22, y: 0.36, kind: 'sea', rotate: -26 },
      { text: 'Dead Sea', lat: 31.4, lon: 35.25, x: 0.78, y: 0.48, kind: 'region', rotate: -78 },
      { text: 'Negev Desert', lat: 30.7, lon: 34.8, x: 0.56, y: 0.72, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 32.8, lon: 35.3, scale: 0.9 },
      { kind: 'mountain_chain', lat: 31.7, lon: 35.2, scale: 0.85 },
      { kind: 'sand_dunes', lat: 30.6, lon: 34.8, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'yellow_tram',
        label: 'Mediterranean to Jerusalem Rail',
        points: [[0.42, 0.34], [0.46, 0.42], [0.56, 0.46]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['olive_tree', 'cypress_tree', 'sand_dune', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffbc5e
    },
    vignettes: [
      {
        id: 'il_jerusalem',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Historic Jerusalem Quarters',
        pillTitle: 'Old Jerusalem',
        localName: 'Jerusalem Hills',
        lat: 31.78,
        lon: 35.23,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Cream-gold limestone ramparts, domed rooftops, and spice-scented stone lanes weave together three millennia of Jewish, Christian, and Islamic heritage.',
        funFact: 'Since 1918, municipal law has required buildings across Jerusalem to be faced with warm local pale limestone, giving the city its golden glow at sunset.',
        photoHint: 'hero'
      },
      {
        id: 'il_masada',
        category: 'landmark',
        art: 'salt_lake',
        title: 'Masada & Dead Sea Rift',
        pillTitle: 'Masada & Dead Sea',
        localName: 'Judean Desert',
        lat: 31.32,
        lon: 35.35,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Perched atop a sheer flat-topped rock mesa, the 1st-century BCE cliffside terraces of Masada overlook the mineral-rich turquoise expanse of the Dead Sea.',
        funFact: 'At roughly 430 meters below sea level, the Dead Sea shore is the lowest land elevation on Earth, and its high salinity lets swimmers float effortlessly.',
        photoHint: null
      },
      {
        id: 'il_tel_aviv',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'White City & Old Jaffa',
        pillTitle: 'White City & Jaffa',
        localName: 'Tel Aviv-Yafo',
        lat: 32.07,
        lon: 34.77,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Over 4,000 curving, shaded Bauhaus buildings line leafy Mediterranean boulevards right beside the 4,000-year-old stone harbor of ancient Jaffa.',
        funFact: 'Architects adapted European International Style here with deep wraparound balconies and narrow ribbon windows to welcome sea breezes while blocking midday sun.',
        photoHint: null
      },
      {
        id: 'il_hula_cranes',
        category: 'wildlife',
        art: 'red_crowned_crane',
        title: 'Hula Valley Bird Flyway',
        pillTitle: 'Hula Bird Flyway',
        localName: 'Upper Galilee Wetlands',
        lat: 33.10,
        lon: 35.60,
        interaction: 'hop',
        story: 'Every spring and autumn, an astonishing 500 million migrating birds—including tens of thousands of graceful cranes, pelicans, and storks—rest in the Hula Valley.',
        funFact: 'Situated at the narrow land bridge between Africa, Asia, and Europe, this valley is one of the world’s premier birdwatching bottlenecks.',
        photoHint: 'wildlife'
      },
      {
        id: 'il_ibex',
        category: 'wildlife',
        art: 'mountain_ibex',
        title: 'Nubian Ibex',
        localName: 'Ein Gedi & Makhtesh Ramon',
        lat: 31.46,
        lon: 35.39,
        interaction: 'hop',
        story: 'Agile desert-dwelling Nubian ibex with sweeping ridged horns leap effortlessly along sheer canyon ledges above the waterfalls of Ein Gedi and the Negev.',
        funFact: 'Their split hooves have soft, rubbery centers that grip smooth sun-baked rock like natural climbing shoes.',
        photoHint: null
      },
      {
        id: 'il_olives',
        category: 'flora',
        art: 'olive_tree',
        title: 'Ancient Galilee Olive Groves',
        pillTitle: 'Galilee Olives',
        localName: 'Galilee Hills',
        lat: 32.80,
        lon: 35.40,
        interaction: 'petals',
        story: 'Silvery-leaved olive groves—some with gnarled trunks many centuries old—blanket terraced limestone hillsides across the Galilee and Carmel ranges.',
        funFact: 'Olive oil presses carved into bedrock across the region date back more than 5,000 years.',
        photoHint: null
      },
      {
        id: 'il_shakshuka',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Cast-Iron Shakshuka',
        localName: 'Jaffa & Neighborhood Cafés',
        lat: 32.05,
        lon: 34.76,
        interaction: 'steam',
        story: 'Eggs gently poached in a bubbling skillet of ripe tomatoes, sweet red peppers, garlic, cumin, and paprika arrive sizzling with crusty warm bread.',
        funFact: 'Brought by North African Jewish families in the mid-20th century, shakshuka quickly became a beloved all-day comfort dish across the country.',
        photoHint: 'cuisine'
      },
      {
        id: 'il_hummus',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Warm Hummus & Tahini',
        pillTitle: 'Hummus & Tahini',
        localName: 'Acre & Levantine Markets',
        lat: 32.92,
        lon: 35.07,
        interaction: 'steam',
        story: 'Velvety warm chickpeas blended with toasted sesame tahini and lemon juice are swirled with green olive oil, whole chickpeas, and fresh parsley.',
        funFact: 'In historic market alleys like Acre and Jerusalem, hummus is enjoyed freshly made for breakfast alongside warm pita and pickled vegetables.',
        photoHint: null
      },
      {
        id: 'il_violin',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Klezmer & Eastern Violin',
        pillTitle: 'Klezmer Violin',
        localName: 'Safed & Concert Halls',
        lat: 32.97,
        lon: 35.50,
        interaction: 'music',
        story: 'Expressive violin melodies bridge celebratory Klezmer folk dances from Safed’s annual festival with Mediterranean oud rhythms and world-renowned symphonies.',
        funFact: 'The Israel Philharmonic Orchestra performed its inaugural concert in Tel Aviv in 1936 under legendary conductor Arturo Toscanini.',
        photoHint: null
      },
      {
        id: 'il_hanukkah',
        category: 'festival',
        art: 'menorah_lamps',
        title: 'Hanukkah Festival of Lights',
        pillTitle: 'Hanukkah Lights',
        localName: 'Winter Windowsills',
        lat: 31.78,
        lon: 35.22,
        interaction: 'confetti',
        story: 'For eight winter evenings, families light an additional candle each night on the nine-branched hanukkiah, spin dreidels, and share warm sufganiyot pastries.',
        funFact: 'In stone neighborhoods of Jerusalem, many families place glass-encased oil hanukkiot right outside their front doorways to illuminate the evening street.',
        photoHint: null
      },
      {
        id: 'il_yonath',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Ada Yonath',
        localName: 'Rehovot, Weizmann Institute',
        lat: 31.91,
        lon: 34.81,
        interaction: 'glow',
        story: 'Crystallographer Ada Yonath won the 2009 Nobel Prize in Chemistry for mapping the intricate 3D atomic structure of the ribosome—the cell’s protein-making workshop.',
        funFact: 'Her cryo-bio-crystallography breakthrough was inspired in part by studying how Arctic hibernating bears pack their ribosomes neatly for winter.',
        photoHint: null
      },
      {
        id: 'il_light_rail',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Jerusalem Light Rail',
        pillTitle: 'Light Rail',
        localName: 'Jaffa Road & Chords Bridge',
        lat: 31.79,
        lon: 35.21,
        interaction: 'zoom',
        story: 'Sleek silver-and-blue streetcars glide down pedestrianized Jaffa Road and across the soaring white harp-like Chords Bridge designed by Santiago Calatrava.',
        funFact: 'Turning historic Jaffa Road into a tram-only promenade transformed it into a bustling open-air market and café boulevard.',
        photoHint: null
      }
    ]
  },

  // ===========================================================================
  // UZBEKISTAN (UZ)
  // ===========================================================================
  UZ: {
    iso2: 'UZ',
    tagline: 'Lapis Tiles of the Silk Road',
    subtitle: 'Turquoise-domed Samarkand and Bukhara plazas, silk-ikat ateliers, desert citadels, and star-charting Silk Road scholars.',
    palette: {
      land: '#E5D19E',
      landShade: '#C1A772',
      sea: '#C3DCE0',
      seaDeep: '#A6C7D0',
      accent: '#39889B',
      secondary: '#DFAB4F',
      ink: INK
    },
    atmosphere: {
      particle: 'sparkles',
      birds: 'eagles',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Kyzylkum Desert', lat: 42, lon: 63.5, x: 0.46, y: 0.42, kind: 'region', rotate: -10 },
      { text: 'Amu Darya River', lat: 41.5, lon: 61, x: 0.36, y: 0.64, kind: 'river', rotate: 34 },
      { text: 'Tien Shan Foothills', lat: 41.2, lon: 70, x: 0.84, y: 0.44, kind: 'range', rotate: -24 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 42.2, lon: 63.6, scale: 1.15 },
      { kind: 'mountain_chain', lat: 41.5, lon: 70.1, scale: 1.05 },
      { kind: 'mountain_chain', lat: 39.2, lon: 67.6, scale: 0.95 },
      { kind: 'forest_cluster', lat: 40.5, lon: 71.7, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'Afrosiyob Silk Road Express',
        points: [[0.78, 0.46], [0.64, 0.56], [0.52, 0.60]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['sand_dune', 'snow_peak', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffb852
    },
    vignettes: [
      {
        id: 'uz_registan',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Registan Square',
        localName: 'Samarkand',
        lat: 39.65,
        lon: 66.98,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Three monumental 15th-to-17th-century madrasahs clad in cobalt, turquoise, and gold majolica frame one of the grandest public squares along the Silk Road.',
        funFact: 'The Sher-Dor Madrasah famously features golden tiger-lions chasing deer beneath smiling rising suns—rare figurative mosaic art on a Silk Road portal.',
        photoHint: 'hero'
      },
      {
        id: 'uz_bukhara',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'Poi Kalyan & Old Bukhara',
        pillTitle: 'Old Bukhara',
        localName: 'Bukhara Oasis',
        lat: 39.77,
        lon: 64.42,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Domed trade bazaars, shady mulberry-lined Lyabi-Hauz ponds, and the 45-meter intricately patterned brick Kalyan Minaret of 1127 evoke a living Silk Road crossroads.',
        funFact: 'When Genghis Khan saw the towering Kalyan Minaret in 1220, legend says he was so awestruck that he ordered it spared.',
        photoHint: null
      },
      {
        id: 'uz_khiva',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Itchan Kala Walled City',
        pillTitle: 'Itchan Kala',
        localName: 'Khiva, Khwarazm',
        lat: 41.38,
        lon: 60.36,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Wave-like sunbaked clay walls enclose a remarkably intact inner city of carved wooden columns, turquoise minarets, and peaceful courtyard palaces.',
        funFact: 'Inside Khiva’s Juma Mosque, 213 hand-carved wooden pillars—some over a thousand years old—support a sunlit open-roof hall.',
        photoHint: null
      },
      {
        id: 'uz_snow_leopard',
        category: 'wildlife',
        art: 'snow_leopard',
        title: 'Tien Shan Snow Leopard',
        pillTitle: 'Snow Leopard',
        localName: 'Chatkal Biosphere Reserve',
        lat: 41.52,
        lon: 70.03,
        interaction: 'hop',
        story: 'In Uzbekistan’s eastern Tien Shan highlands, juniper forests and snowy ridges shelter elusive snow leopards, golden eagles, and Menzbier’s marmots.',
        funFact: 'Wild walnut and apple forests in the Western Tien Shan are ancient genetic ancestors of many orchard varieties enjoyed worldwide today.',
        photoHint: 'wildlife'
      },
      {
        id: 'uz_camel',
        category: 'wildlife',
        art: 'camel',
        title: 'Kyzylkum Bactrian Camel',
        pillTitle: 'Bactrian Camel',
        localName: 'Red Sand Desert',
        lat: 42.10,
        lon: 63.50,
        interaction: 'hop',
        story: 'Sturdy two-humped Bactrian camels once carried silk, lapis lazuli, paper, and spices across the reddish-gold dunes of the Kyzylkum Desert.',
        funFact: 'Adapted to Central Asia’s extremes, Bactrian camels grow a thick shaggy coat for freezing winters and shed it completely in summer.',
        photoHint: null
      },
      {
        id: 'uz_plov',
        category: 'cuisine',
        art: 'rice_pot_feast',
        title: 'Festive Uzbek Plov',
        localName: 'Tashkent & Silk Road Feast',
        lat: 41.30,
        lon: 69.24,
        interaction: 'steam',
        story: 'Golden yellow carrots, cumin, sweet raisins, chickpeas, tender lamb, and fragrant rice simmer in a massive cast-iron qozon cauldron.',
        funFact: 'Recognized by UNESCO, Uzbek plov has over a hundred regional recipes—from Samarkand’s layered style to Tashkent’s celebratory wedding plov.',
        photoHint: 'cuisine'
      },
      {
        id: 'uz_tea_non',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Kok-Choy & Samarkand Non',
        pillTitle: 'Tea & Samarkand',
        localName: 'Choyxona Teahouses',
        lat: 39.66,
        lon: 66.96,
        interaction: 'steam',
        story: 'Green tea is poured three times back and forth to blend its aroma, served in floral piyola bowls beside glossy, hand-stamped tandoor flatbread.',
        funFact: 'Samarkand’s thick, round non bread is decorated with carved wooden chekich stamps and is always broken by hand, never cut with a knife.',
        photoHint: null
      },
      {
        id: 'uz_dutar',
        category: 'music',
        art: 'sitar_lute',
        title: 'Shashmaqam Dutar Lute',
        pillTitle: 'Dutar Lute',
        localName: 'Bukhara & Samarkand',
        lat: 39.77,
        lon: 64.43,
        interaction: 'music',
        story: 'Pear-shaped and strung with two silk strings, the mulberry-wood dutar weaves delicate classical Shashmaqam suites and joyful Fergana folk dances.',
        funFact: 'The name dutar comes from Persian “two strings,” yet skilled players create rich chordal accompaniment and melody simultaneously.',
        photoHint: null
      },
      {
        id: 'uz_rishtan',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Rishtan Turquoise Ceramics',
        pillTitle: 'Rishtan Ceramics',
        localName: 'Fergana Valley',
        lat: 40.36,
        lon: 71.28,
        interaction: 'confetti',
        story: 'Potters in Rishtan hand-paint pomegranate blossoms and almond motifs using ishkor—a luminous turquoise glaze made from desert plant ash and mineral quartz.',
        funFact: 'Neighboring Margilan in the same valley is famed for hand-dyed silk ikat (abrbandi, meaning “cloud-tying”) woven on wooden looms.',
        photoHint: null
      },
      {
        id: 'uz_al_khwarizmi',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Muhammad al-Khwarizmi',
        pillTitle: 'Al-Khwarizmi',
        localName: '9th-Century Scholar of Khwarazm',
        lat: 41.38,
        lon: 60.36,
        interaction: 'glow',
        story: 'Born in ancient Khwarazm near modern Khiva around 780 CE, mathematician and geographer al-Khwarizmi wrote the foundational treatise that established algebra as a discipline.',
        funFact: 'The word “algebra” comes from his book’s title al-Jabr, and the word “algorithm” comes directly from the Latinization of his name!',
        photoHint: null
      },
      {
        id: 'uz_ulugh_beg',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Ulugh Beg the Astronomer',
        pillTitle: 'Ulugh Beg',
        localName: 'Samarkand Observatory',
        lat: 39.68,
        lon: 67.00,
        interaction: 'glow',
        story: 'Astronomer-ruler Ulugh Beg (1394–1449) built a monumental 40-meter underground marble sextant in Samarkand and cataloged the positions of 1,018 stars.',
        funFact: 'Using naked-eye instruments alone, Ulugh Beg calculated the length of the sidereal year to within just 58 seconds of modern measurements.',
        photoHint: null
      },
      {
        id: 'uz_afrosiyob',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'Afrosiyob Silk Road Rail',
        pillTitle: 'Afrosiyob Rail',
        localName: 'Tashkent to Samarkand & Bukhara',
        lat: 40.50,
        lon: 68.10,
        interaction: 'zoom',
        story: 'Named after ancient Samarkand’s historic citadel, Central Asia’s sleek high-speed train glides at 250 km/h across irrigated valleys that once took camel caravans weeks to cross.',
        funFact: 'Travelers can board in Tashkent after breakfast and stand beneath the turquoise domes of Registan Square in just over two hours.',
        photoHint: null
      }
    ]
  }
};

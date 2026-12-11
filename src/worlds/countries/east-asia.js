// Bespoke Museum-Storybook Living Country Worlds: East & Southeast Asia (12 Nations)
// JP, CN, KR, MN, TW, VN, TH, ID, PH, MY, SG, KH
// Follows LIVING_WORLDS_DESIGN.md Shared Art Bible (warm gouache washes, sepia ink #4E3829, exact ART_KEYS).

export const EAST_ASIA_WORLDS = {
  // =========================================================================
  // JAPAN (JP)
  // =========================================================================
  JP: {
    iso2: 'JP',
    tagline: 'Blossoms, Shrines & Snow Peaks',
    subtitle: 'Where cedar temples, volcanic springs, and bullet trains trace an island arc of craft.',
    palette: {
      land: '#D6DFB6',
      landShade: '#A4B984',
      sea: '#C5DFE2',
      seaDeep: '#A6CBD4',
      accent: '#D44D3E',
      secondary: '#E58FA2',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sakura_petals',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Sea of Japan', lat: 38.5, lon: 135, x: 0.24, y: 0.34, kind: 'sea', rotate: -26 },
      { text: 'Pacific Ocean', lat: 33.5, lon: 141.5, x: 0.78, y: 0.72, kind: 'sea', rotate: -18 },
      { text: 'Japanese Alps', lat: 36.3, lon: 137.7, x: 0.48, y: 0.54, kind: 'range', rotate: -22 },
      { text: 'Seto Inland Sea', lat: 34.2, lon: 133.2, x: 0.34, y: 0.69, kind: 'sea', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: 35.36, lon: 138.73, scale: 1.25 },
      { kind: 'mountain_chain', lat: 36.45, lon: 137.65, scale: 1.05 },
      { kind: 'sakura_grove', lat: 34.98, lon: 135.76, scale: 1.0 },
      { kind: 'forest_cluster', lat: 43.35, lon: 143.10, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'Tōkaidō Shinkansen Express',
        points: [[0.64, 0.58], [0.54, 0.62], [0.43, 0.65]],
        speed: 0.14,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Seto Inland Sea Ferry',
        points: [[0.28, 0.73], [0.36, 0.70], [0.42, 0.68]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['sakura_tree', 'pine_tree', 'snow_peak', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xff9a52
    },
    vignettes: [
      {
        id: 'jp_fuji',
        category: 'landmark',
        art: 'fuji_pagoda',
        title: 'Mount Fuji',
        localName: '富士山 · Fujisan',
        lat: 35.36,
        lon: 138.73,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Rising 3,776 meters in a near-perfect volcanic cone, Mount Fuji has anchored Japanese poetry, pilgrimage, and woodblock art for centuries.',
        funFact: 'On crisp winter mornings, Fuji’s snow-crowned silhouette can be spotted from Tokyo more than 100 kilometers away.',
        photoHint: 'hero'
      },
      {
        id: 'jp_fushimi_inari',
        category: 'landmark',
        art: 'torii_gate',
        title: 'Fushimi Inari Shrine',
        pillTitle: 'Fushimi Inari',
        localName: '伏見稲荷大社 · Kyoto',
        lat: 34.97,
        lon: 135.77,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Thousands of vermilion torii gates wind up wooded Mount Inari in southern Kyoto, each donated in gratitude for good harvests and safe enterprise.',
        funFact: 'Stone fox statues guarding the mountain trails hold keys to rice granaries in their mouths, honoring Inari’s messengers.'
      },
      {
        id: 'jp_snow_monkey',
        category: 'wildlife',
        art: 'snow_monkey',
        title: 'Jigokudani Macaques',
        localName: 'ニホンザル · Nagano',
        lat: 36.73,
        lon: 138.46,
        interaction: 'hop',
        story: 'In the snowy valleys of Nagano, wild Japanese macaques gather around steaming geothermal pools to stay warm through sub-zero winters.',
        funFact: 'Japanese macaques are the northernmost-living non-human primates on Earth, thriving even in heavy mountain snow.',
        photoHint: 'wildlife'
      },
      {
        id: 'jp_crane',
        category: 'wildlife',
        art: 'red_crowned_crane',
        title: 'Red-Crowned Crane',
        localName: 'タンチョウ · Kushiro',
        lat: 43.11,
        lon: 144.33,
        interaction: 'hop',
        story: 'Across Hokkaido’s winter marshes, red-crowned cranes perform graceful leaping courtship dances across the snow.',
        funFact: 'Revered as a symbol of longevity and good fortune, the crane inspired Japan’s beloved tradition of folding a thousand paper cranes.'
      },
      {
        id: 'jp_sakura',
        category: 'flora',
        art: 'sakura_tree',
        title: 'Yoshino Sakura Groves',
        pillTitle: 'Yoshino Sakura',
        localName: '吉野山の桜 · Nara',
        lat: 34.37,
        lon: 135.86,
        interaction: 'petals',
        story: 'Each spring, more than 30,000 mountain cherry trees bloom in waves up the slopes of Mount Yoshino, turning the ridges into pink clouds.',
        funFact: 'Japan’s weather service tracks the sakura front northward from Okinawa to Hokkaido so families can time hanami picnics.'
      },
      {
        id: 'jp_ramen',
        category: 'cuisine',
        art: 'ramen_bowl',
        title: 'Hakata Ramen',
        localName: '博多ラーメン · Fukuoka',
        lat: 33.59,
        lon: 130.40,
        interaction: 'steam',
        story: 'Simmered for hours into a velvety broth and paired with springy wheat noodles, Hakata ramen warms lively riverside yatai stalls in Fukuoka.',
        funFact: 'Every region of Japan champions its own ramen broth, from Sapporo’s savory miso to Tokyo’s clear soy-based shoyu.',
        photoHint: 'cuisine'
      },
      {
        id: 'jp_sushi',
        category: 'cuisine',
        art: 'sushi_plate',
        title: 'Edomae Sushi',
        localName: '江戸前寿司 · Tokyo',
        lat: 35.67,
        lon: 139.77,
        interaction: 'steam',
        story: 'Born along the waterfront of Edo-period Tokyo, Edomae sushi pairs lightly seasoned vinegared rice with pristine seasonal fish from Tokyo Bay.',
        funFact: 'Early Tokyo sushi began as a quick street-stall meal shaped by hand in seconds for busy artisans and theatergoers.'
      },
      {
        id: 'jp_koto',
        category: 'music',
        art: 'koto_zither',
        title: '13-String Koto',
        localName: '箏 · Traditional Zither',
        lat: 35.01,
        lon: 135.76,
        interaction: 'music',
        story: 'Carved from resonant paulownia wood, the 13-string koto shimmers with crystalline plucked melodies tuned by movable ivory or wooden bridges.',
        funFact: 'Players wear three picks called tsume on the thumb and first two fingers of the right hand while bending pitch with the left.'
      },
      {
        id: 'jp_taiko',
        category: 'music',
        art: 'taiko_drum',
        title: 'Sado Taiko Drums',
        localName: '和太鼓 · Sado Island',
        lat: 38.01,
        lon: 138.37,
        interaction: 'music',
        story: 'Thunderous taiko drums once echoed across villages to mark festivals and harvests, and Sado Island remains a world-renowned home of ensemble drumming.',
        funFact: 'The largest odaiko drums are hollowed from a single centuries-old zelkova tree trunk and weigh several hundred kilograms.'
      },
      {
        id: 'jp_kimono',
        category: 'festival',
        art: 'kimono_fan',
        title: 'Gion Matsuri & Kimono',
        pillTitle: 'Gion & Kimono',
        localName: '祇園祭と着物 · Kyoto',
        lat: 35.00,
        lon: 135.77,
        interaction: 'confetti',
        story: 'Every July, towering hand-carved wooden floats draped in woven tapestries glide through Kyoto while revelers gather in summer cotton yukata.',
        funFact: 'Gion Matsuri has been celebrated in Kyoto since the year 869, with festival floats assembled using ropes and wooden joinery without nails.'
      },
      {
        id: 'jp_hokusai',
        category: 'figure',
        art: 'artist_painter',
        title: 'Katsushika Hokusai',
        localName: '葛飾北斎 · Edo Printmaker',
        lat: 35.71,
        lon: 139.80,
        interaction: 'glow',
        story: 'Master ukiyo-e painter and printmaker Katsushika Hokusai created Thirty-Six Views of Mount Fuji, including the iconic Great Wave off Kanagawa.',
        funFact: 'Hokusai painted past his 80th birthday, playfully signing his late works as the "Old Man Mad About Drawing."'
      },
      {
        id: 'jp_shinkansen',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'Tōkaidō Shinkansen',
        localName: '新幹線 · Bullet Train',
        lat: 35.17,
        lon: 136.88,
        interaction: 'zoom',
        story: 'Launched in 1964 to link Tokyo and Osaka, Japan’s sleek Shinkansen glides past tea fields and Mount Fuji at up to 320 kilometers per hour.',
        funFact: 'Engineers modeled the aerodynamic nose of the 500-series bullet train after a kingfisher’s beak to quiet tunnel sonic booms.'
      }
    ]
  },

  // =========================================================================
  // CHINA (CN)
  // =========================================================================
  CN: {
    iso2: 'CN',
    tagline: 'Great Walls, Karst & Tea',
    subtitle: 'From bamboo valleys and snow-swept plateaus to lantern-lit canals and ancient stone ramparts.',
    palette: {
      land: '#DFD2A8',
      landShade: '#B6A272',
      sea: '#C4DDE0',
      seaDeep: '#A5C7D0',
      accent: '#C94E3E',
      secondary: '#DFAB4F',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'lanterns',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Yellow River', lat: 36.5, lon: 112, x: 0.56, y: 0.42, kind: 'river', rotate: -6 },
      { text: 'Yangtze River', lat: 30.5, lon: 112.5, x: 0.58, y: 0.62, kind: 'river', rotate: -10 },
      { text: 'Tibetan Plateau', lat: 32.5, lon: 88, x: 0.25, y: 0.58, kind: 'range', rotate: 0 },
      { text: 'East China Sea', lat: 29, lon: 124.5, x: 0.84, y: 0.66, kind: 'sea', rotate: -22 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 32.50, lon: 92.00, scale: 1.3 },
      { kind: 'sand_dunes', lat: 40.00, lon: 84.00, scale: 1.15 },
      { kind: 'forest_cluster', lat: 30.80, lon: 103.50, scale: 1.0 },
      { kind: 'mountain_chain', lat: 24.80, lon: 110.50, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'chinese_junk',
        label: 'Yangtze & Li River Sail',
        points: [[0.58, 0.72], [0.68, 0.66], [0.78, 0.60]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'shinkansen_train',
        label: 'Beijing–Shanghai High-Speed Line',
        points: [[0.69, 0.34], [0.73, 0.46], [0.77, 0.58]],
        speed: 0.13,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.25,
      propTypes: ['pine_tree', 'snow_peak', 'cottage_mini', 'lantern_post'],
      coastCraft: 'chinese_junk',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xff8c42
    },
    vignettes: [
      {
        id: 'cn_great_wall',
        category: 'landmark',
        art: 'great_wall',
        title: 'Great Wall at Mutianyu',
        pillTitle: 'Great Wall',
        localName: '万里长城 · Beijing',
        lat: 40.43,
        lon: 116.56,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Winding along forested mountain ridges north of Beijing, the stone watchtowers and battlements of the Great Wall span dynasties of frontier craft.',
        funFact: 'Across all dynasties, the Great Wall’s combined walls, trenches, and natural mountain barriers stretched over 21,000 kilometers.',
        photoHint: 'hero'
      },
      {
        id: 'cn_terracotta',
        category: 'landmark',
        art: 'terracotta_warrior',
        title: 'Terracotta Army',
        localName: '兵马俑 · Xi’an',
        lat: 34.38,
        lon: 109.28,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Discovered by local farmers in 1974 near ancient Xi’an, thousands of life-sized clay soldiers stand in battle formation guarding China’s first emperor.',
        funFact: 'Artisans sculpted distinct hairstyles, expressions, and armor details so no two terracotta figures look quite alike.'
      },
      {
        id: 'cn_forbidden_city',
        category: 'landmark',
        art: 'temple_spire',
        title: 'The Forbidden City',
        localName: '故宫 · Beijing',
        lat: 39.92,
        lon: 116.39,
        interaction: 'sparkle',
        story: 'Crowned with golden glazed tiles and crimson timber halls, the Forbidden City served as the imperial palace of the Ming and Qing dynasties.',
        funFact: 'Its wooden halls were built with interlocking dougong brackets that flex safely during earthquakes without a single iron nail.'
      },
      {
        id: 'cn_panda',
        category: 'wildlife',
        art: 'giant_panda',
        title: 'Giant Panda',
        localName: '大熊猫 · Sichuan',
        lat: 31.02,
        lon: 103.18,
        landmarkIndex: 3,
        interaction: 'hop',
        story: 'In the misty bamboo-clad mountains of Sichuan, wild giant pandas spend quiet days munching tender shoots and climbing moss-draped trees.',
        funFact: 'Giant pandas have an enlarged wrist bone that acts like a thumb, helping them grip slender bamboo stalks with ease.',
        photoHint: 'wildlife'
      },
      {
        id: 'cn_snow_leopard',
        category: 'wildlife',
        art: 'snow_leopard',
        title: 'Plateau Snow Leopard',
        pillTitle: 'Snow Leopard',
        localName: '雪豹 · Qinghai–Tibet',
        lat: 33.40,
        lon: 96.80,
        interaction: 'hop',
        story: 'High among the rocky crags of Qinghai and Tibet, the elusive snow leopard pads silently on wide fur-lined paws across alpine ridges.',
        funFact: 'A snow leopard’s thick, nearly meter-long tail helps it balance on sheer cliffs and doubles as a warm scarf while sleeping.'
      },
      {
        id: 'cn_bamboo',
        category: 'flora',
        art: 'bamboo_grove',
        title: 'Anji Bamboo Sea',
        localName: '安吉竹海 · Zhejiang',
        lat: 30.55,
        lon: 119.65,
        interaction: 'petals',
        story: 'Rolling emerald hills in Zhejiang ripple with tall moso bamboo groves, celebrated in ink-wash painting as a symbol of resilience and grace.',
        funFact: 'During spring rains, moso bamboo shoots can grow nearly a meter in a single day.'
      },
      {
        id: 'cn_dim_sum',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Cantonese Dim Sum',
        localName: '点心 · Guangzhou',
        lat: 23.13,
        lon: 113.26,
        interaction: 'steam',
        story: 'Stacked bamboo steamers arrive brimming with translucent shrimp har gow, fluffy roast buns, and pleated dumplings shared over morning tea.',
        funFact: 'The Cantonese phrase "yum cha" literally means "drink tea," reflecting dim sum’s roots in Silk Road teahouses.',
        photoHint: 'cuisine'
      },
      {
        id: 'cn_longjing_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Longjing Green Tea',
        localName: '龙井茶 · Hangzhou',
        lat: 30.22,
        lon: 120.11,
        interaction: 'steam',
        story: 'Picked by hand on misty hills above Hangzhou’s West Lake, Dragon Well tea leaves are pan-roasted in woks for a delicate chestnut aroma.',
        funFact: 'Pre-Qingming spring harvests in early April are prized for their tiny, jade-green buds and sweet, lingering finish.'
      },
      {
        id: 'cn_erhu',
        category: 'music',
        art: 'erhu_fiddle',
        title: 'Two-String Erhu',
        localName: '二胡 · Suzhou',
        lat: 31.30,
        lon: 120.62,
        interaction: 'music',
        story: 'With a horsehair bow woven right between its two strings, the erhu sings with an expressive voice famous for mimicking birdsong and human emotion.',
        funFact: 'Because the erhu has no fingerboard, musicians shape every note and subtle slide directly in the air along the taut strings.'
      },
      {
        id: 'cn_lantern_festival',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Qinhuai Lantern Festival',
        pillTitle: 'Lantern Festival',
        localName: '元宵灯会 · Nanjing',
        lat: 32.06,
        lon: 118.79,
        interaction: 'confetti',
        story: 'Under the first full moon of the lunar new year, silk and paper lanterns illuminate riversides while families solve riddles and share sweet rice balls.',
        funFact: 'Nanjing’s Qinhuai River lantern fair dates back more than a thousand years to the Southern Dynasties.'
      },
      {
        id: 'cn_li_bai',
        category: 'figure',
        art: 'poet_writer',
        title: 'Poet Li Bai',
        localName: '李白 · Tang Dynasty',
        lat: 31.78,
        lon: 104.74,
        interaction: 'glow',
        story: 'Known as the Immortal of Poetry, Tang-era wanderer Li Bai wrote luminous verses celebrating moonlit rivers, mountain waterfalls, and friendship.',
        funFact: 'Nearly every Chinese schoolchild learns Li Bai’s four-line poem "Quiet Night Thought" about gazing at bright moonlight.'
      },
      {
        id: 'cn_junk',
        category: 'transport',
        art: 'chinese_junk',
        title: 'Battened-Sail Junk',
        localName: '帆船 · Li River & Coast',
        lat: 24.78,
        lon: 110.49,
        landmarkIndex: 2,
        interaction: 'zoom',
        story: 'Equipped with bamboo-ribbed sails that fold like a paper fan, traditional Chinese junks navigated rivers, karst bays, and open Asian trade routes.',
        funFact: 'Centuries before European ships adopted them, Chinese shipwrights built junks with watertight hull compartments and sternpost rudders.'
      }
    ]
  },

  // =========================================================================
  // SOUTH KOREA (KR)
  // =========================================================================
  KR: {
    iso2: 'KR',
    tagline: 'Hanok Roofs, Peaks & Celadon',
    subtitle: 'Granite mountains, royal courtyards, volcanic Jeju, and vibrant four-season traditions.',
    palette: {
      land: '#D2DCB2',
      landShade: '#9DB382',
      sea: '#C3DCE2',
      seaDeep: '#A3C6D4',
      accent: '#C94E46',
      secondary: '#4E86A6',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Yellow Sea', lat: 36.5, lon: 125, x: 0.20, y: 0.48, kind: 'sea', rotate: -14 },
      { text: 'East Sea', lat: 37.5, lon: 131, x: 0.82, y: 0.40, kind: 'sea', rotate: 16 },
      { text: 'Taebaek Mountains', lat: 37.4, lon: 128.6, x: 0.62, y: 0.34, kind: 'range', rotate: 70 },
      { text: 'Korea Strait', lat: 34.3, lon: 129, x: 0.72, y: 0.80, kind: 'sea', rotate: -28 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 37.80, lon: 128.40, scale: 1.1 },
      { kind: 'volcano', lat: 33.36, lon: 126.53, scale: 1.05 },
      { kind: 'forest_cluster', lat: 35.34, lon: 127.73, scale: 1.0 },
      { kind: 'sakura_grove', lat: 35.15, lon: 128.66, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'KTX Seoul–Busan Corridor',
        points: [[0.44, 0.28], [0.52, 0.48], [0.64, 0.66]],
        speed: 0.13,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Jeju Island Ferry Crossing',
        points: [[0.46, 0.72], [0.43, 0.80], [0.41, 0.86]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['pine_tree', 'sakura_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffa04a
    },
    vignettes: [
      {
        id: 'kr_gyeongbokgung',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Gyeongbokgung Palace',
        pillTitle: 'Gyeongbokgung',
        localName: '경복궁 · Seoul',
        lat: 37.58,
        lon: 126.98,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Built in 1395 beneath the granite crags of Mount Bugaksan, Gyeongbokgung’s curved tiled eaves and painted dancheong beams anchor historic Seoul.',
        funFact: 'The palace’s name means "Palace Greatly Blessed by Heaven," and its lotus-pond pavilion Gyeonghoeru once hosted royal banquets.',
        photoHint: 'hero'
      },
      {
        id: 'kr_bulguksa',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Bulguksa Temple',
        localName: '불국사 · Gyeongju',
        lat: 35.79,
        lon: 129.33,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Nestled on Mount Tohamsan in ancient Silla capital Gyeongju, Bulguksa showcases eighth-century stone pagodas and graceful arched stairways.',
        funFact: 'Its intricately carved Dabotap stone pagoda is depicted on South Korea’s 10-won coin.'
      },
      {
        id: 'kr_hallasan',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Hallasan & Jeju Island',
        pillTitle: 'Hallasan & Jeju',
        localName: '한라산 · Jeju',
        lat: 33.36,
        lon: 126.53,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'A dormant shield volcano crowned by crater lake Baengnokdam rises at the heart of Jeju Island, ringed by lava tubes and basalt coasts.',
        funFact: 'Jeju’s women free-divers, the haenyeo, harvest sea urchins and abalone on a single breath without scuba gear.'
      },
      {
        id: 'kr_black_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Jirisan Moon Bear',
        localName: '반달가슴곰 · Jirisan',
        lat: 35.34,
        lon: 127.73,
        interaction: 'hop',
        story: 'In the ancient oak forests of Jirisan National Park, Asiatic black bears marked with a white chest crescent forage for acorns and wild berries.',
        funFact: 'Called bandal-gaseum-gom ("half-moon chest bear") in Korean, the species is a flagship triumph of Korea’s mountain conservation.',
        photoHint: 'wildlife'
      },
      {
        id: 'kr_crane',
        category: 'wildlife',
        art: 'red_crowned_crane',
        title: 'Cheorwon Winter Cranes',
        pillTitle: 'Winter Cranes',
        localName: '두루미 · Cheorwon Plains',
        lat: 38.24,
        lon: 127.21,
        interaction: 'hop',
        story: 'Each winter, flocks of red-crowned and white-naped cranes arrive in the quiet rice plains of Cheorwon, feeding beside unfrozen spring streams.',
        funFact: 'Local farmers leave unharvested grain in their paddies to welcome the cranes back every November.'
      },
      {
        id: 'kr_seoraksan',
        category: 'flora',
        art: 'maple_tree',
        title: 'Seoraksan Autumn Maples',
        pillTitle: 'Seoraksan Maples',
        localName: '설악산 단풍 · Gangwon',
        lat: 38.12,
        lon: 128.46,
        landmarkIndex: 3,
        interaction: 'petals',
        story: 'Every October, Seoraksan’s dramatic granite spires blaze with crimson Korean maples and golden ginkgo leaves reflected in clear mountain streams.',
        funFact: 'Because Seoraksan sits in the northeast, it is one of the very first peaks in South Korea to turn autumn scarlet.'
      },
      {
        id: 'kr_bibimbap',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Jeonju Bibimbap',
        localName: '전주 비빔밥 · Jeonju',
        lat: 35.82,
        lon: 127.15,
        interaction: 'steam',
        story: 'A jewel-toned mosaic of seasoned mountain greens, crisp sprouts, warm rice, and savory gochujang chili paste, stirred together at the table.',
        funFact: 'Traditional Korean table aesthetics balance five colors—green, red, yellow, white, and black—for both harmony and nutrition.',
        photoHint: 'cuisine'
      },
      {
        id: 'kr_boseong_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Boseong Green Tea',
        localName: '보성 녹차 · South Jeolla',
        lat: 34.72,
        lon: 127.08,
        interaction: 'steam',
        story: 'Sculpted emerald waves of tea bushes cascade down the coastal hills of Boseong, where sea mist and mountain soil yield fragrant green tea.',
        funFact: 'Boseong produces roughly forty percent of South Korea’s green tea, picked in gentle spring harvests.'
      },
      {
        id: 'kr_gayageum',
        category: 'music',
        art: 'koto_zither',
        title: '12-String Gayageum',
        localName: '가야금 · Goryeong',
        lat: 35.72,
        lon: 128.26,
        interaction: 'music',
        story: 'Plucked with bare fingers over silk strings, the gayageum weaves both serene court music and spirited folk improvisations called sanjo.',
        funFact: 'According to ancient chronicles, King Gasil of the Gaya confederacy inspired the instrument in the sixth century.'
      },
      {
        id: 'kr_jinju_lanterns',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Jinju Namgang Lanterns',
        pillTitle: 'Jinju Lanterns',
        localName: '진주 남강 유등축제 · Jinju',
        lat: 35.19,
        lon: 128.08,
        interaction: 'confetti',
        story: 'Each autumn, thousands of glowing silk lanterns float along the Namgang River beside Jinju Fortress, turning the water into a ribbon of warm light.',
        funFact: 'The tradition remembers the glowing lanterns used in 1592 to send signals and family messages across the river.'
      },
      {
        id: 'kr_sejong',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'King Sejong the Great',
        pillTitle: 'King Sejong',
        localName: '세종대왕 · Creator of Hangul',
        lat: 37.57,
        lon: 126.97,
        interaction: 'glow',
        story: 'Guided by the belief that every person should be able to read and write, King Sejong and his scholars created the Hangul alphabet in 1443.',
        funFact: 'Hangul’s consonant shapes are cleverly modeled on the actual position of the tongue, lips, and throat when speaking each sound.'
      },
      {
        id: 'kr_ktx',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'KTX High-Speed Rail',
        localName: '한국고속철도 · Daejeon Hub',
        lat: 36.33,
        lon: 127.43,
        interaction: 'zoom',
        story: 'Linking Seoul to Busan’s harbor in under three hours, the Korea Train Express speeds past rice valleys, river bridges, and mountain tunnels.',
        funFact: 'High-speed rail connects nearly every major Korean region, making mountain hikes and coastal markets an easy day trip.'
      }
    ]
  },

  // =========================================================================
  // MONGOLIA (MN)
  // =========================================================================
  MN: {
    iso2: 'MN',
    tagline: 'Eternal Blue Sky & Steppe',
    subtitle: 'Endless sunlit grasslands, singing Gobi dunes, white felt gers, and eagle-crowned peaks.',
    palette: {
      land: '#E5D199',
      landShade: '#C1AB72',
      sea: '#C5DDE2',
      seaDeep: '#A5C7D2',
      accent: '#C45B43',
      secondary: '#4B8EA2',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'desert_gold',
      birds: 'eagles',
      skyMood: 'warm_morning',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Altai Mountains', lat: 47.2, lon: 92, x: 0.20, y: 0.44, kind: 'range', rotate: 34 },
      { text: 'Gobi Desert', lat: 43.5, lon: 105, x: 0.56, y: 0.78, kind: 'region', rotate: -6 },
      { text: 'Orkhon Valley', lat: 47.5, lon: 102.8, x: 0.50, y: 0.44, kind: 'river', rotate: -10 },
      { text: 'Lake Khövsgöl', lat: 51, lon: 100.5, x: 0.44, y: 0.22, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 48.60, lon: 89.00, scale: 1.25 },
      { kind: 'sand_dunes', lat: 43.80, lon: 102.20, scale: 1.2 },
      { kind: 'forest_cluster', lat: 50.80, lon: 100.50, scale: 1.0 },
      { kind: 'mountain_chain', lat: 47.60, lon: 100.80, scale: 1.0 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Trans-Mongolian Steppe Railway',
        points: [[0.58, 0.24], [0.60, 0.46], [0.68, 0.76]],
        speed: 0.08,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['sand_dune', 'snow_peak', 'pine_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb357
    },
    vignettes: [
      {
        id: 'mn_flaming_cliffs',
        category: 'landmark',
        art: 'uluru_monolith',
        title: 'Flaming Cliffs of Bayanzag',
        pillTitle: 'Flaming Cliffs',
        localName: 'Баянзаг · Gobi Desert',
        lat: 44.14,
        lon: 103.71,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Glowing fiery terracotta at sunset, the sculpted sandstone canyons of Bayanzag are one of the world’s richest dinosaur fossil grounds.',
        funFact: 'Paleontologists discovered the first scientifically recognized dinosaur eggs right here in the Gobi in 1923.',
        photoHint: 'hero'
      },
      {
        id: 'mn_erdene_zuu',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Erdene Zuu Monastery',
        pillTitle: 'Erdene Zuu',
        localName: 'Эрдэнэ Зуу · Orkhon Valley',
        lat: 47.20,
        lon: 102.84,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Ringed by a gleaming white wall of 108 stupas beside ancient Karakorum, Erdene Zuu is Mongolia’s oldest surviving Buddhist monastery.',
        funFact: 'Founded in 1585, its builders reused carved stones from the thirteenth-century ruins of Karakorum.'
      },
      {
        id: 'mn_altai_peaks',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Altai Tavan Bogd',
        localName: 'Алтай Таван Богд · Far West',
        lat: 48.98,
        lon: 88.20,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'Five glacier-draped summits rise at Mongolia’s western crossroads, feeding turquoise alpine rivers and ancient petroglyph valleys.',
        funFact: 'Khüiten Peak, the highest of the Five Saints, reaches 4,374 meters above sea level.'
      },
      {
        id: 'mn_camel',
        category: 'wildlife',
        art: 'camel',
        title: 'Bactrian Camel',
        localName: 'Хоёр бөхт тэмээ · Gobi',
        lat: 43.60,
        lon: 101.80,
        interaction: 'hop',
        story: 'Built for both scorching Gobi summers and freezing steppe blizzards, two-humped Bactrian camels grow thick wool coats each winter.',
        funFact: 'A Bactrian camel’s humps store energy-rich fat rather than water, allowing long journeys across arid dunes.',
        photoHint: 'wildlife'
      },
      {
        id: 'mn_golden_eagle',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Altai Golden Eagle',
        localName: 'Бүргэд · Bayan-Ölgii',
        lat: 48.97,
        lon: 89.96,
        interaction: 'hop',
        story: 'Soaring on two-meter wings over western mountain valleys, golden eagles partner with Kazakh berkutchi eagle hunters in a centuries-old bond.',
        funFact: 'After several years of hunting together on the steppe, eagle hunters traditionally release their birds back into the wild.'
      },
      {
        id: 'mn_snow_leopard',
        category: 'wildlife',
        art: 'snow_leopard',
        title: 'Gobi-Altai Snow Leopard',
        pillTitle: 'Snow Leopard',
        localName: 'Цоохор ирвэс · Altai Range',
        lat: 45.20,
        lon: 96.50,
        interaction: 'hop',
        story: 'Mongolia shelters the world’s second-largest population of wild snow leopards, patrolling rugged desert mountains alongside wild ibex.',
        funFact: 'Unlike lions or tigers, snow leopards cannot roar—they communicate with gentle chuffs and melodic calls.'
      },
      {
        id: 'mn_buuz',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Steamed Buuz',
        localName: 'Бууз · Lunar New Year',
        lat: 47.92,
        lon: 106.91,
        interaction: 'steam',
        story: 'Hand-pinched dumplings filled with spiced mutton or beef and onion steam over hearth fires as the centerpiece of Tsagaan Sar hospitality.',
        funFact: 'Families often prepare hundreds of buuz ahead of winter gatherings and freeze them naturally outdoors on the crisp steppe air.',
        photoHint: 'cuisine'
      },
      {
        id: 'mn_suutei_tsai',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Khorkhog & Suutei Tsai',
        pillTitle: 'Suutei Tsai Tea',
        localName: 'Хорхог ба Сүүтэй цай · Steppe',
        lat: 46.85,
        lon: 102.78,
        interaction: 'steam',
        story: 'Guests entering a warm ger are welcomed with steaming salted milk tea and khorkhog, tender stew slow-cooked with fire-heated river stones.',
        funFact: 'Passing smooth, warm cooking stones from hand to hand after a khorkhog feast is a beloved Mongolian custom.'
      },
      {
        id: 'mn_morin_khuur',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Morin Khuur Fiddle',
        localName: 'Морин хуур · Horsehead Fiddle',
        lat: 47.70,
        lon: 105.88,
        interaction: 'music',
        story: 'Crowned with a carved horse head and strung with horsehair, the two-string morin khuur evokes galloping hooves and wind sweeping the steppe.',
        funFact: 'Often paired with khoomei throat singing, the morin khuur is recognized by UNESCO as an Intangible Cultural Heritage.'
      },
      {
        id: 'mn_naadam',
        category: 'festival',
        art: 'woven_rug',
        title: 'Naadam & Felt Ger Craft',
        pillTitle: 'Naadam & Gers',
        localName: 'Наадам · Three Manly Games',
        lat: 47.88,
        lon: 106.92,
        interaction: 'confetti',
        story: 'Every July, the steppe bursts with embroidered silk deel robes for Naadam’s festivals of archery, wrestling, and cross-country horse racing.',
        funFact: 'A nomadic family’s round felt ger can be packed up or assembled in under two hours using a collapsible wooden lattice.'
      },
      {
        id: 'mn_zanabazar',
        category: 'figure',
        art: 'artist_painter',
        title: 'Zanabazar',
        localName: 'Занабазар · Sculptor & Scholar',
        lat: 47.40,
        lon: 103.60,
        interaction: 'glow',
        story: 'Seventeenth-century polymath Zanabazar cast luminous gilt-bronze sculptures and designed the Soyombo script, whose emblem shines on Mongolia’s flag.',
        funFact: 'The Soyombo symbol combines fire, sun, moon, water, and triangles to represent wisdom, vigilance, and harmony.'
      },
      {
        id: 'mn_railway',
        category: 'transport',
        art: 'steam_train',
        title: 'Trans-Mongolian Rail',
        pillTitle: 'Mongolian Rail',
        localName: 'Улаанбаатар Төмөр Зам · Gobi Line',
        lat: 44.89,
        lon: 110.14,
        interaction: 'zoom',
        story: 'Cutting across northern pine valleys, Ulaanbaatar, and the open Gobi plains, the Trans-Mongolian Railway links Siberia and Beijing across vast horizons.',
        funFact: 'From the train windows, travelers frequently spot grazing herds of camels and wild gazelles against the endless sky.'
      }
    ]
  },

  // =========================================================================
  // TAIWAN (TW)
  // =========================================================================
  TW: {
    iso2: 'TW',
    tagline: 'Marble Gorges, Oolong & Lanterns',
    subtitle: 'Emerald cloud forests, Pacific cliffs, steaming night markets, and sky lanterns drifting duskward.',
    palette: {
      land: '#B9D69E',
      landShade: '#81A972',
      sea: '#BBE0DF',
      seaDeep: '#9AC9CE',
      accent: '#D85E48',
      secondary: '#E6B24C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'lanterns',
      birds: 'swallows',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Taiwan Strait', lat: 24, lon: 119.5, x: 0.22, y: 0.44, kind: 'sea', rotate: -58 },
      { text: 'Philippine Sea', lat: 23.2, lon: 122.5, x: 0.80, y: 0.56, kind: 'sea', rotate: -22 },
      { text: 'Central Mountain Range', lat: 23.6, lon: 121, x: 0.52, y: 0.52, kind: 'range', rotate: -72 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 23.60, lon: 121.05, scale: 1.2 },
      { kind: 'forest_cluster', lat: 23.51, lon: 120.80, scale: 1.05 },
      { kind: 'volcano', lat: 25.17, lon: 121.55, scale: 0.9 },
      { kind: 'forest_cluster', lat: 24.40, lon: 121.40, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Alishan Mountain Forest Railway',
        points: [[0.42, 0.56], [0.48, 0.54], [0.54, 0.52]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Pacific East Coast Sail',
        points: [[0.66, 0.72], [0.71, 0.52], [0.72, 0.30]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.3,
      propTypes: ['pine_tree', 'snow_peak', 'palm_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffa64d
    },
    vignettes: [
      {
        id: 'tw_taroko',
        category: 'landmark',
        art: 'canyon_gorge',
        title: 'Taroko Marble Gorge',
        localName: '太魯閣峽谷 · Hualien',
        lat: 24.16,
        lon: 121.62,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Carved over millions of years by the turquoise Liwu River, Taroko’s sheer marble cliffs soar above suspension bridges and misty waterfalls.',
        funFact: 'The gorge’s name comes from the Truku Indigenous people, meaning "magnificent and splendid."',
        photoHint: 'hero'
      },
      {
        id: 'tw_taipei101',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'Taipei 101',
        localName: '台北101 · Taipei',
        lat: 25.03,
        lon: 121.56,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Styled like an eight-tiered bamboo stalk rising toward the clouds, Taipei 101 anchors the Taipei basin with pagoda-inspired poise.',
        funFact: 'A giant 660-metric-ton golden steel sphere hangs inside the upper floors to gently counterbalance typhoons and earthquakes.'
      },
      {
        id: 'tw_yushan',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Yushan (Jade Mountain)',
        pillTitle: 'Jade Mountain',
        localName: '玉山 · Central Range',
        lat: 23.47,
        lon: 120.96,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Towering 3,952 meters above the sea, Yushan is East Asia’s highest peak outside the Himalayas, rising from subtropical valleys to alpine snow.',
        funFact: 'Taiwan packs more than 260 peaks over 3,000 meters onto an island smaller than Switzerland.'
      },
      {
        id: 'tw_black_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Formosan Black Bear',
        localName: '台灣黑熊 · Yushan',
        lat: 23.38,
        lon: 121.05,
        interaction: 'hop',
        story: 'Recognized by the bright white V-shaped crescent on its chest, the endemic Formosan black bear roams Taiwan’s rugged oak and cedar highlands.',
        funFact: 'Formosan black bears are expert tree climbers and weave leafy day-nests high in forest branches.',
        photoHint: 'wildlife'
      },
      {
        id: 'tw_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Xiaoliuqiu Sea Turtles',
        pillTitle: 'Sea Turtles',
        localName: '綠蠵龜 · Coral Isle',
        lat: 22.34,
        lon: 120.37,
        interaction: 'hop',
        story: 'Warm coral shallows around Xiaoliuqiu Island shelter thriving green sea turtles that glide peacefully past limestone coves.',
        funFact: 'Protected coral reefs allow visitors to spot sea turtles surfacing for air right from coastal footpaths.'
      },
      {
        id: 'tw_alishan_bamboo',
        category: 'flora',
        art: 'bamboo_grove',
        title: 'Alishan Cloud Forest',
        pillTitle: 'Alishan Forest',
        localName: '阿里山竹林 · Chiayi',
        lat: 23.51,
        lon: 120.80,
        interaction: 'petals',
        story: 'Ancient red cypresses and whisper-quiet bamboo groves emerge from golden seas of morning clouds along Alishan’s highland trails.',
        funFact: 'Some sacred cypress trees in Alishan’s misty groves are more than 2,000 years old.'
      },
      {
        id: 'tw_xiaolongbao',
        category: 'cuisine',
        art: 'dim_sum_steamer',
        title: 'Taipei Xiaolongbao',
        localName: '小籠包 · Soup Dumplings',
        lat: 25.04,
        lon: 121.53,
        interaction: 'steam',
        story: 'Paper-thin wrappers pleated into eighteen delicate folds hold rich savory broth, served piping hot with shredded ginger and black vinegar.',
        funFact: 'Taiwanese chefs turned soup-dumpling craft into a celebrated culinary art admired across the globe.',
        photoHint: 'cuisine'
      },
      {
        id: 'tw_oolong',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'High-Mountain Oolong',
        pillTitle: 'Alpine Oolong',
        localName: '高山烏龍茶 · Nantou & Taichung',
        lat: 24.14,
        lon: 120.68,
        interaction: 'steam',
        story: 'Cool alpine mist gives Taiwan’s high-mountain oolong teas a floral sweetness—and Taichung’s teahouses also sparked the worldwide bubble tea craze.',
        funFact: 'Tightly rolled oolong leaves unfurl to three times their size when steeped in hot spring water.'
      },
      {
        id: 'tw_nanguan',
        category: 'music',
        art: 'oud_lute',
        title: 'Lukang Nanguan Pipa',
        localName: '南管琵琶 · Lukang',
        lat: 24.06,
        lon: 120.43,
        interaction: 'music',
        story: 'In historic temple courtyards of Lukang, musicians cradle the horizontal pipa lute to perform Nanguan, one of Asia’s oldest chamber traditions.',
        funFact: 'Nanguan melodies flow at a serene, unhurried tempo meant to cultivate calm and attentive listening.'
      },
      {
        id: 'tw_pingxi_lanterns',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Pingxi Sky Lanterns',
        localName: '平溪天燈 · New Taipei',
        lat: 25.03,
        lon: 121.74,
        interaction: 'confetti',
        story: 'Families brush wishes in ink onto colorful paper lanterns and release them into the mountain night sky during the Pingxi Lantern Festival.',
        funFact: 'Sky lanterns originally served as mountain valley signals to let distant villages know their homes were safe.'
      },
      {
        id: 'tw_juming',
        category: 'figure',
        art: 'artist_painter',
        title: 'Sculptor Ju Ming',
        localName: '朱銘 · Modern Master',
        lat: 25.25,
        lon: 121.61,
        interaction: 'glow',
        story: 'Beginning as a woodcarver’s apprentice, Taiwanese sculptor Ju Ming won international acclaim for his dynamic bronze and cedar Tai Chi sculptures.',
        funFact: 'His open-air museum in Jinshan overlooks the Pacific coast so wind, sunlight, and sea mist become part of the art.'
      },
      {
        id: 'tw_alishan_rail',
        category: 'transport',
        art: 'alpine_train',
        title: 'Alishan Forest Railway',
        pillTitle: 'Alishan Railway',
        localName: '阿里山林業鐵路 · Chiayi',
        lat: 23.48,
        lon: 120.45,
        interaction: 'zoom',
        story: 'Climbing from tropical palms to cool cypress peaks through spiral tunnels and Z-shaped switchbacks, this narrow-gauge red train is an alpine marvel.',
        funFact: 'In just 71 kilometers, the railway ascends more than 2,200 meters in elevation.'
      }
    ]
  },

  // =========================================================================
  // VIETNAM (VN)
  // =========================================================================
  VN: {
    iso2: 'VN',
    tagline: 'Emerald Bays, Terraces & Phở',
    subtitle: 'Limestone seas, sculpted mountain paddies, lantern-lit rivers, and fragrant noodle kitchens.',
    palette: {
      land: '#B7D49A',
      landShade: '#7FA66D',
      sea: '#B9DFDC',
      seaDeep: '#97C8C8',
      accent: '#D45442',
      secondary: '#E6B24C',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'lanterns',
      birds: 'swallows',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Gulf of Tonkin', lat: 20, lon: 107.5, x: 0.72, y: 0.24, kind: 'sea', rotate: 18 },
      { text: 'East Sea', lat: 14.5, lon: 111, x: 0.80, y: 0.58, kind: 'sea', rotate: -14 },
      { text: 'Annamite Range', lat: 15.5, lon: 107.8, x: 0.48, y: 0.52, kind: 'range', rotate: 64 },
      { text: 'Mekong Delta', lat: 10, lon: 105.8, x: 0.44, y: 0.84, kind: 'river', rotate: -12 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 22.30, lon: 103.85, scale: 1.15 },
      { kind: 'forest_cluster', lat: 17.55, lon: 106.28, scale: 1.05 },
      { kind: 'mountain_chain', lat: 15.00, lon: 107.80, scale: 1.0 },
      { kind: 'forest_cluster', lat: 11.40, lon: 107.40, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'chinese_junk',
        label: 'Hạ Long Karst Voyage',
        points: [[0.58, 0.20], [0.64, 0.24], [0.60, 0.30]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'steam_train',
        label: 'Reunification Coastal Express',
        points: [[0.50, 0.22], [0.62, 0.52], [0.54, 0.78]],
        speed: 0.10,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['palm_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'chinese_junk',
      landCraft: 'steam_train',
      nightLanternColor: 0xffab4a
    },
    vignettes: [
      {
        id: 'vn_halong',
        category: 'landmark',
        art: 'tsingy_karst',
        title: 'Hạ Long Bay',
        localName: 'Vịnh Hạ Long · Quảng Ninh',
        lat: 20.91,
        lon: 107.18,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'More than 1,600 jungle-crowned limestone pillars rise from jade-green waters in northern Vietnam’s legendary Bay of the Descending Dragon.',
        funFact: 'Hidden inside the karst islands are cathedral-sized caves and saltwater lagoons accessible only at low tide.',
        photoHint: 'hero'
      },
      {
        id: 'vn_hue',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Imperial City of Huế',
        pillTitle: 'Imperial Huế',
        localName: 'Hoàng Thành Huế · Central Coast',
        lat: 16.47,
        lon: 107.58,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Set beside the serene Perfume River, Huế’s moated citadel preserves dragon-carved gates, lotus ponds, and vermilion pavilions of the Nguyễn dynasty.',
        funFact: 'Huế’s royal court music, Nhã Nhạc, is still performed in the restored Duyệt Thị Đường theater.'
      },
      {
        id: 'vn_hoian',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Hội An Ancient Town',
        localName: 'Phố Cổ Hội An · Quảng Nam',
        lat: 15.88,
        lon: 108.33,
        interaction: 'sparkle',
        story: 'Ochre-walled merchant shophouses and a covered wooden bridge recall Hội An’s golden age as a bustling sixteenth-century Southeast Asian trading port.',
        funFact: 'Hội An’s architecture blends Vietnamese timber framing, Chinese assembly halls, and Japanese merchant design.'
      },
      {
        id: 'vn_langur',
        category: 'wildlife',
        art: 'forest_monkey',
        title: 'Cát Bà Golden Langur',
        pillTitle: 'Golden Langur',
        localName: 'Voọc Cát Bà · Limestone Forest',
        lat: 20.80,
        lon: 107.01,
        interaction: 'hop',
        story: 'High among the sheer limestone cliffs of Cát Bà Island, the rare golden-headed langur leaps deftly between emerald crags and coastal trees.',
        funFact: 'Found nowhere else on Earth, the Cát Bà langur is carefully protected by island rangers and local communities.',
        photoHint: 'wildlife'
      },
      {
        id: 'vn_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Côn Đảo Sea Turtles',
        localName: 'Rùa Biển Côn Đảo · Southern Isles',
        lat: 8.69,
        lon: 106.61,
        interaction: 'hop',
        story: 'Every summer, green sea turtles return by moonlight to the quiet coral beaches of Côn Đảo National Park to nest in the warm sand.',
        funFact: 'Côn Đảo protects Vietnam’s largest marine turtle nesting sanctuary, releasing thousands of hatchlings each year.'
      },
      {
        id: 'vn_rice_terrace',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Mù Cang Chải Terraces',
        pillTitle: 'Rice Terraces',
        localName: 'Ruộng Bậc Thang · Northwest',
        lat: 21.85,
        lon: 104.09,
        landmarkIndex: 4,
        interaction: 'petals',
        story: 'Generations of Hmong farmers sculpted steep mountain slopes into ribbon-like rice terraces that mirror the sky in spring and glow gold in autumn.',
        funFact: 'Gravity-fed bamboo channels gently guide mountain spring water down from the highest terrace to the valley floor.'
      },
      {
        id: 'vn_pho',
        category: 'cuisine',
        art: 'pho_bowl',
        title: 'Hanoi Phở',
        localName: 'Phở Hà Nội · Northern Kitchen',
        lat: 21.03,
        lon: 105.85,
        interaction: 'steam',
        story: 'Fragrant with charred ginger, star anise, and cinnamon, a steaming bowl of rice-noodle phở greets early risers on Hanoi’s tree-lined streets.',
        funFact: 'Northern phở celebrates a clear, delicate broth, while southern versions add sweet basil, bean sprouts, and lime.',
        photoHint: 'cuisine'
      },
      {
        id: 'vn_coffee',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Cà Phê Phin',
        localName: 'Cà Phê Phin · Central Highlands',
        lat: 12.67,
        lon: 108.04,
        interaction: 'steam',
        story: 'Dark highland-grown coffee drips slowly through a small metal phin filter into sweet condensed milk, turning every sidewalk stool into a café.',
        funFact: 'Vietnam’s Central Highlands around Buôn Ma Thuột make the country the world’s second-largest coffee producer.'
      },
      {
        id: 'vn_dan_tranh',
        category: 'music',
        art: 'koto_zither',
        title: 'Đàn Tranh Zither',
        localName: 'Đàn Tranh · 16-String Zither',
        lat: 16.46,
        lon: 107.59,
        interaction: 'music',
        story: 'Played with graceful rippling arpeggios, the 16-string đàn tranh zither lends shimmering beauty to Vietnamese folk songs and imperial chamber music.',
        funFact: 'Musicians press the strings to the left of the bridges to produce expressive, singing ornaments that mirror Vietnamese speech tones.'
      },
      {
        id: 'vn_lanterns',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Hội An Full-Moon Night',
        pillTitle: 'Hội An Lanterns',
        localName: 'Đêm Rằm Phố Cổ · Thu Bồn River',
        lat: 15.88,
        lon: 108.34,
        interaction: 'confetti',
        story: 'On the fourteenth night of every lunar month, electric lights dim in Hội An while silk lanterns and floating paper candles illuminate the river.',
        funFact: 'Artisans bend bamboo strips into lotus, diamond, and garlic shapes before stretching bright brocade silk across each frame.'
      },
      {
        id: 'vn_nguyen_du',
        category: 'figure',
        art: 'poet_writer',
        title: 'Poet Nguyễn Du',
        localName: 'Nguyễn Du · Tale of Kiều',
        lat: 18.62,
        lon: 105.78,
        interaction: 'glow',
        story: 'Celebrated literary master Nguyễn Du composed The Tale of Kiều in 3,254 lyrical lines of Vietnamese lục bát verse, treasured across generations.',
        funFact: 'The lục bát poetic form alternates six-syllable and eight-syllable lines in a flowing rhythm beloved in folk songs.'
      },
      {
        id: 'vn_junk',
        category: 'transport',
        art: 'chinese_junk',
        title: 'Hạ Long Sailboat',
        localName: 'Thuyền Buồm · Tonkin Gulf',
        lat: 20.85,
        lon: 107.12,
        interaction: 'zoom',
        story: 'Traditional wooden sailboats with pleated terracotta-toned sails glide silently among the emerald limestone islets of northern Vietnam.',
        funFact: 'Many coastal boats feature painted eyes on the bow to watch over sailors and guide them safely past reefs.'
      }
    ]
  },

  // =========================================================================
  // THAILAND (TH)
  // =========================================================================
  TH: {
    iso2: 'TH',
    tagline: 'Golden Spires, Elephants & Spice',
    subtitle: 'Porcelain river temples, misty northern hills, turquoise karst bays, and fragrant street woks.',
    palette: {
      land: '#C7DB9E',
      landShade: '#8FB270',
      sea: '#B8E0DC',
      seaDeep: '#95C9C8',
      accent: '#D86246',
      secondary: '#E6B247',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'lanterns',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Gulf of Thailand', lat: 10.5, lon: 101.2, x: 0.56, y: 0.72, kind: 'sea', rotate: 12 },
      { text: 'Andaman Sea', lat: 8.5, lon: 97.2, x: 0.24, y: 0.78, kind: 'sea', rotate: -24 },
      { text: 'Chao Phraya', lat: 15, lon: 100.3, x: 0.44, y: 0.46, kind: 'river', rotate: 76 },
      { text: 'Northern Highlands', lat: 18.8, lon: 99, x: 0.36, y: 0.22, kind: 'range', rotate: -10 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 18.60, lon: 98.70, scale: 1.1 },
      { kind: 'forest_cluster', lat: 14.44, lon: 101.37, scale: 1.1 },
      { kind: 'forest_cluster', lat: 15.60, lon: 99.32, scale: 1.0 },
      { kind: 'mountain_chain', lat: 8.60, lon: 98.60, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'tuk_tuk',
        label: 'Bangkok to Chiang Mai Journey',
        points: [[0.46, 0.54], [0.42, 0.40], [0.36, 0.24]],
        speed: 0.09,
        mode: 'rail'
      },
      {
        kind: 'outrigger_canoe',
        label: 'Andaman Karst Longtail Route',
        points: [[0.30, 0.78], [0.35, 0.83], [0.38, 0.88]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xffb347
    },
    vignettes: [
      {
        id: 'th_wat_arun',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Grand Palace & Wat Arun',
        pillTitle: 'Wat Arun Temple',
        localName: 'พระบรมมหาราชวัง · Bangkok',
        lat: 13.75,
        lon: 100.49,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Standing opposite each other across the Chao Phraya River, Bangkok’s gilded palace halls and porcelain-inlaid Temple of Dawn gleam at sunrise.',
        funFact: 'Wat Arun’s central prang spire is decorated with floral mosaics crafted from colorful recycled ceramic shards.',
        photoHint: 'hero'
      },
      {
        id: 'th_ayutthaya',
        category: 'landmark',
        art: 'angkor_wat',
        title: 'Historic Ayutthaya',
        localName: 'พระนครศรีอยุธยา · Old Capital',
        lat: 14.36,
        lon: 100.56,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Cradled on an island where three rivers meet, the red-brick chedis and temple courtyards of Ayutthaya recall a dazzling Siamese capital.',
        funFact: 'In the 1600s, Ayutthaya was one of the world’s largest cities, welcoming ships from Persia, Japan, and Europe.'
      },
      {
        id: 'th_phang_nga',
        category: 'landmark',
        art: 'tsingy_karst',
        title: 'Phang Nga Karst Bay',
        localName: 'อ่าวพังงา · Andaman Coast',
        lat: 8.44,
        lon: 98.50,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Sheer limestone towers draped in wild orchids rise above turquoise Andaman shallows, hiding sea caves and sunlit coral gardens.',
        funFact: 'Tidal caves called hongs open into secret sky-lit lagoons inside the hollow limestone islands.'
      },
      {
        id: 'th_elephant',
        category: 'wildlife',
        art: 'elephant',
        title: 'Asian Elephant',
        localName: 'ช้างเอเชีย · Khao Yai',
        lat: 14.44,
        lon: 101.37,
        landmarkIndex: 3,
        interaction: 'hop',
        story: 'Wild herds of Asian elephants wander the lush waterfalls and bamboo valleys of Khao Yai, Thailand’s oldest national park.',
        funFact: 'An elephant’s trunk holds more than 40,000 muscles—strong enough to lift a log yet gentle enough to pick a single wild berry.',
        photoHint: 'wildlife'
      },
      {
        id: 'th_tiger',
        category: 'wildlife',
        art: 'bengal_tiger',
        title: 'Indochinese Tiger',
        localName: 'เสือโคร่ง · Western Forest',
        lat: 15.60,
        lon: 99.32,
        interaction: 'hop',
        story: 'Deep inside the Huai Kha Khaeng wildlife sanctuary, Thailand’s protected forests safeguard one of Southeast Asia’s last strongholds of wild tigers.',
        funFact: 'No two tigers share the same stripe pattern—their stripes are as unique as human fingerprints.'
      },
      {
        id: 'th_rice_hills',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Chiang Mai Rice Terraces',
        pillTitle: 'Rice Terraces',
        localName: 'นาขั้นบันได · Doi Inthanon',
        lat: 18.54,
        lon: 98.49,
        interaction: 'petals',
        story: 'On the cool green slopes near Doi Inthanon, Karen highland villages tend stepped rice paddies watered by misty mountain streams.',
        funFact: 'Thailand’s fragrant jasmine rice (Khao Hom Mali) is prized worldwide for its delicate floral aroma.'
      },
      {
        id: 'th_pad_thai',
        category: 'cuisine',
        art: 'ramen_bowl',
        title: 'Pad Thai',
        localName: 'ผัดไทย · Bangkok Wok',
        lat: 13.75,
        lon: 100.51,
        interaction: 'steam',
        story: 'Chewy rice noodles flash-fried in a blazing wok with tangy tamarind, palm sugar, toasted peanuts, and crisp lime capture Thai culinary balance.',
        funFact: 'Great Thai cooking harmonizes four bright notes in every dish: sweet, sour, salty, and gently spicy.',
        photoHint: 'cuisine'
      },
      {
        id: 'th_tom_yum',
        category: 'cuisine',
        art: 'pho_bowl',
        title: 'Tom Yum Goong',
        localName: 'ต้มยำกุ้ง · Aromatic Broth',
        lat: 13.73,
        lon: 100.53,
        interaction: 'steam',
        story: 'Infused with bruised lemongrass, galangal, and kaffir lime leaves, this ruby-bright prawn soup perfumes kitchens across central Thailand.',
        funFact: 'UNESCO inscribed Tom Yum Goong on its Intangible Cultural Heritage list in recognition of Thailand’s herbal food wisdom.'
      },
      {
        id: 'th_piphat',
        category: 'music',
        art: 'gamelan_gong',
        title: 'Piphat Gong Ensemble',
        pillTitle: 'Piphat Ensemble',
        localName: 'ปี่พาทย์ · Royal & Temple Music',
        lat: 13.76,
        lon: 100.50,
        interaction: 'music',
        story: 'Bronze gong circles (khong wong) and cascading wooden xylophones (ranat ek) shimmer together at festivals, puppetry, and classical Khon dance.',
        funFact: 'Musicians tune the bronze bosses of Thai gong circles using tiny dabs of beeswax mixed with lead filings.'
      },
      {
        id: 'th_yipeng',
        category: 'festival',
        art: 'lantern_festival',
        title: 'Yi Peng & Loy Krathong',
        pillTitle: 'Yi Peng Lanterns',
        localName: 'ยี่เป็ง · Chiang Mai',
        lat: 18.79,
        lon: 98.99,
        landmarkIndex: 4,
        interaction: 'confetti',
        story: 'Under November’s full moon, floating banana-leaf lotus baskets drift down rivers while glowing khom loi lanterns rise like stars over Chiang Mai.',
        funFact: 'Loy Krathong means "to float a basket," offering thanks to the water spirits for the year’s harvest.'
      },
      {
        id: 'th_sunthorn_phu',
        category: 'figure',
        art: 'poet_writer',
        title: 'Poet Sunthorn Phu',
        localName: 'สุนทรภู่ · Royal Bard',
        lat: 12.68,
        lon: 101.28,
        interaction: 'glow',
        story: 'Beloved nineteenth-century poet Sunthorn Phu wrote the fantastical sea-voyage epic Phra Aphai Mani in sparkling, musical Thai verse.',
        funFact: 'Thailand celebrates Sunthorn Phu Day every June 26 with poetry recitals in schools across the country.'
      },
      {
        id: 'th_tuk_tuk',
        category: 'transport',
        art: 'tuk_tuk',
        title: 'Bangkok Tuk-Tuk',
        localName: 'รถตุ๊กตุ๊ก · Three-Wheeler',
        lat: 13.74,
        lon: 100.52,
        interaction: 'zoom',
        story: 'Breezy, brightly painted three-wheeled tuk-tuks zip through Bangkok’s flower markets and historic lanes with an unmistakable cheerful purr.',
        funFact: 'The name "tuk-tuk" playfully imitates the rhythmic putt-putt sound of the vehicle’s original two-stroke engine.'
      }
    ]
  },

  // =========================================================================
  // INDONESIA (ID)
  // =========================================================================
  ID: {
    iso2: 'ID',
    tagline: 'Emerald Isles & Ring of Fire',
    subtitle: 'Seventeen thousand volcanic islands alive with temple terraces, coral reefs, and bronze gamelan.',
    palette: {
      land: '#AECB89',
      landShade: '#749E62',
      sea: '#B4DFDC',
      seaDeep: '#8EC5C8',
      accent: '#D45A44',
      secondary: '#E6B247',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Java Sea', lat: -5.2, lon: 110.5, x: 0.42, y: 0.62, kind: 'sea', rotate: -6 },
      { text: 'Indian Ocean', lat: -8.5, lon: 104.5, x: 0.24, y: 0.80, kind: 'sea', rotate: 16 },
      { text: 'Banda Sea', lat: -5.5, lon: 127.5, x: 0.76, y: 0.68, kind: 'sea', rotate: -10 },
      { text: 'Barisan Range', lat: -1.5, lon: 101.5, x: 0.18, y: 0.48, kind: 'range', rotate: 46 }
    ],
    terrainFeatures: [
      { kind: 'volcano', lat: -7.94, lon: 112.95, scale: 1.15 },
      { kind: 'volcano', lat: 2.60, lon: 98.80, scale: 1.0 },
      { kind: 'forest_cluster', lat: 0.50, lon: 114.50, scale: 1.2 },
      { kind: 'mountain_chain', lat: -4.08, lon: 137.18, scale: 1.15 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Spice Islands Pinisi Route',
        points: [[0.42, 0.72], [0.58, 0.66], [0.76, 0.56]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xffa84c
    },
    vignettes: [
      {
        id: 'id_borobudur',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Borobudur Temple',
        localName: 'Candi Borobudur · Central Java',
        lat: -7.61,
        lon: 110.20,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Built from volcanic andesite stone in the ninth century, Borobudur rises in nine terraced tiers crowned by 72 bell-shaped stupas.',
        funFact: 'Over 2,600 carved relief panels line its walkways, illustrating everyday Javanese ships, musicians, and stories.',
        photoHint: 'hero'
      },
      {
        id: 'id_bromo',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Mount Bromo Caldera',
        localName: 'Gunung Bromo · East Java',
        lat: -7.94,
        lon: 112.95,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Wreathed in pearly dawn mist above a vast Sea of Sand, Mount Bromo’s smoking crater is one of Java’s most awe-inspiring volcanic vistas.',
        funFact: 'Indonesia sits along the Pacific Ring of Fire and counts more than 120 active volcanoes across its islands.'
      },
      {
        id: 'id_raja_ampat',
        category: 'landmark',
        art: 'coral_reef',
        title: 'Raja Ampat Reefs',
        localName: 'Raja Ampat · West Papua',
        lat: -0.52,
        lon: 130.52,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'At the heart of the Coral Triangle, Raja Ampat’s mushroom-shaped karst islets shelter the richest marine biodiversity on Earth.',
        funFact: 'Scientists have recorded more than 75% of all known hard coral species in Raja Ampat’s crystal-clear waters.'
      },
      {
        id: 'id_sumatran_tiger',
        category: 'wildlife',
        art: 'bengal_tiger',
        title: 'Sumatran Tiger',
        localName: 'Harimau Sumatra · Gunung Leuser',
        lat: 3.75,
        lon: 97.45,
        interaction: 'hop',
        story: 'Endemic to Sumatra’s emerald rainforests, the Sumatran tiger has closely spaced stripes and webbed toes that make it a swift jungle swimmer.',
        funFact: 'Gunung Leuser in northern Sumatra is the only place on Earth where tigers, elephants, rhinos, and orangutans share one forest.',
        photoHint: 'wildlife'
      },
      {
        id: 'id_sea_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Derawan Sea Turtles',
        localName: 'Penyu Hijau · East Kalimantan',
        lat: 2.28,
        lon: 118.24,
        interaction: 'hop',
        story: 'Green and hawksbill sea turtles graze on seagrass meadows around the Derawan archipelago, gliding effortlessly through warm turquoise shallows.',
        funFact: 'Six of the world’s seven sea turtle species swim through Indonesia’s archipelagic seas.'
      },
      {
        id: 'id_subak',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Jatiluwih Subak Terraces',
        pillTitle: 'Subak Terraces',
        localName: 'Subak Jatiluwih · Bali',
        lat: -8.37,
        lon: 115.13,
        landmarkIndex: 3,
        interaction: 'petals',
        story: 'Lush amphitheaters of rice terraces drape Bali’s volcanic hills, irrigated by the thousand-year-old cooperative water-temple network called Subak.',
        funFact: 'Subak reflects the Balinese philosophy of Tri Hita Karana—harmony among people, nature, and spirit.'
      },
      {
        id: 'id_rendang',
        category: 'cuisine',
        art: 'curry_thali',
        title: 'Padang Rendang',
        localName: 'Rendang Minangkabau · West Sumatra',
        lat: -0.95,
        lon: 100.35,
        interaction: 'steam',
        story: 'Slow-simmered for hours in coconut milk, lemongrass, galangal, and toasted spices, Minangkabau rendang caramelizes into deep, fragrant richness.',
        funFact: 'Originally crafted to stay delicious on long journeys across Sumatra, rendang is served at every joyous Minangkabau feast.',
        photoHint: 'cuisine'
      },
      {
        id: 'id_nasi_goreng',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Nasi Goreng',
        localName: 'Nasi Goreng · Archipelago Classic',
        lat: -6.20,
        lon: 106.85,
        interaction: 'steam',
        story: 'Fragrant wok-tossed rice glazed with sweet soy sauce (kecap manis), shallots, and tamarind sizzles from bustling night-market carts across Java.',
        funFact: 'Topped with crisp kerupuk crackers and pickled cucumber, nasi goreng is enjoyed from breakfast through midnight.'
      },
      {
        id: 'id_gamelan',
        category: 'music',
        art: 'gamelan_gong',
        title: 'Javanese Gamelan',
        localName: 'Gamelan · Yogyakarta',
        lat: -7.80,
        lon: 110.36,
        interaction: 'music',
        story: 'Shimmering bronze gongs, metallophones, and hand drums interlock like rippling water to accompany shadow-puppet theater and court dances.',
        funFact: 'Each traditional gamelan orchestra is tuned as a unique family of instruments—so two ensembles never share the exact same pitch.'
      },
      {
        id: 'id_batik',
        category: 'festival',
        art: 'woven_rug',
        title: 'Javanese Batik Craft',
        pillTitle: 'Javanese Batik',
        localName: 'Batik Tulis · Surakarta',
        lat: -7.57,
        lon: 110.82,
        interaction: 'confetti',
        story: 'Artisans draw intricate geometric and floral motifs onto cotton using hot beeswax from a copper canting spout before dipping the cloth in indigo and soga dyes.',
        funFact: 'Indonesians celebrate National Batik Day every October 2 by wearing colorful hand-patterned batik shirts and sarongs.'
      },
      {
        id: 'id_kartini',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Raden Ajeng Kartini',
        localName: 'R.A. Kartini · Jepara',
        lat: -6.59,
        lon: 110.67,
        interaction: 'glow',
        story: 'Visionary Javanese writer and pioneer of women’s education, Kartini founded schools for girls and penned inspiring letters read around the world.',
        funFact: 'Her collected letters were published as "Out of Darkness Comes Light," and Kartini Day is honored every April 21.'
      },
      {
        id: 'id_pinisi',
        category: 'transport',
        art: 'tall_schooner',
        title: 'Bugis Pinisi Schooner',
        pillTitle: 'Pinisi Schooner',
        localName: 'Perahu Pinisi · South Sulawesi',
        lat: -5.14,
        lon: 119.41,
        interaction: 'zoom',
        story: 'Hand-built from ironwood by master shipwrights of South Sulawesi, two-masted pinisi sailing vessels have voyaged across Indonesia’s spice seas for centuries.',
        funFact: 'Pinisi boatbuilding is guided by oral tradition and mental blueprints rather than written plans.'
      }
    ]
  },

  // =========================================================================
  // PHILIPPINES (PH)
  // =========================================================================
  PH: {
    iso2: 'PH',
    tagline: 'Seven Thousand Sunlit Isles',
    subtitle: 'Mountain rice amphitheaters, coral lagoons, bronze gongs, and joyous fiesta rhythms.',
    palette: {
      land: '#C2D99B',
      landShade: '#84AE6F',
      sea: '#B4DFDF',
      seaDeep: '#8EC6CE',
      accent: '#DE624B',
      secondary: '#EBB844',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'parrots',
      skyMood: 'coral_breeze',
      clouds: 4
    },
    geographyLabels: [
      { text: 'West Philippine Sea', lat: 15, lon: 118.2, x: 0.22, y: 0.36, kind: 'sea', rotate: -18 },
      { text: 'Philippine Sea', lat: 15, lon: 124.5, x: 0.80, y: 0.38, kind: 'sea', rotate: 16 },
      { text: 'Sulu Sea', lat: 8.8, lon: 120.5, x: 0.32, y: 0.78, kind: 'sea', rotate: -12 },
      { text: 'Cordillera Central', lat: 17, lon: 121, x: 0.44, y: 0.22, kind: 'range', rotate: 76 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 16.90, lon: 121.10, scale: 1.1 },
      { kind: 'volcano', lat: 13.26, lon: 123.69, scale: 1.1 },
      { kind: 'forest_cluster', lat: 9.80, lon: 118.70, scale: 1.0 },
      { kind: 'mountain_chain', lat: 7.00, lon: 125.27, scale: 1.05 }
    ],
    livingRoutes: [
      {
        kind: 'outrigger_canoe',
        label: 'Visayan Paraw Island Sail',
        points: [[0.44, 0.56], [0.54, 0.62], [0.64, 0.58]],
        speed: 0.08,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'outrigger_canoe',
      landCraft: null,
      nightLanternColor: 0xffb24c
    },
    vignettes: [
      {
        id: 'ph_banaue',
        category: 'landmark',
        art: 'rice_terrace',
        title: 'Cordillera Rice Terraces',
        pillTitle: 'Rice Terraces',
        localName: 'Hagdan-hagdang Palayan · Ifugao',
        lat: 16.93,
        lon: 121.14,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Hand-carved into Luzon’s misty mountains by the Ifugao people, stone-walled rice amphitheaters climb skyward fed by sacred mountaintop forests.',
        funFact: 'Fed by rainwater trapped in cloud forests above, the terraces have yielded heirloom mountain rice for generations.',
        photoHint: 'hero'
      },
      {
        id: 'ph_mayon',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Mayon Volcano',
        localName: 'Bulkang Mayon · Albay',
        lat: 13.26,
        lon: 123.69,
        landmarkIndex: 4,
        interaction: 'sparkle',
        story: 'Admired across Bicol for its remarkably symmetrical volcanic cone, Mayon rises gracefully from emerald coastal plains to a cloud-kissed summit.',
        funFact: 'Its name comes from the Bicolano word "magayon," meaning beautiful.'
      },
      {
        id: 'ph_vigan',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Historic City of Vigan',
        pillTitle: 'Historic Vigan',
        localName: 'Calle Crisologo · Ilocos Sur',
        lat: 17.57,
        lon: 120.39,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Cobblestone streets lined with bahay na bato mansions showcase sliding capiz-shell windows that soften the tropical sun into pearly light.',
        funFact: 'Vigan’s architecture uniquely weaves together Filipino carpentry, Chinese merchant courtyards, and Spanish stonework.'
      },
      {
        id: 'ph_eagle',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Philippine Eagle',
        localName: 'Haribon · Mindanao',
        lat: 7.19,
        lon: 125.41,
        interaction: 'hop',
        story: 'Crowned with a striking mane of shaggy cream-and-brown feathers, the Philippine eagle soars above the old-growth rainforests of Mount Apo.',
        funFact: 'Called Haribon ("King of Birds"), it is one of the largest and rarest forest eagles in the world.',
        photoHint: 'wildlife'
      },
      {
        id: 'ph_tubbataha',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Tubbataha Sea Turtles',
        pillTitle: 'Tubbataha Turtles',
        localName: 'Pawikan · Sulu Sea',
        lat: 8.85,
        lon: 119.88,
        interaction: 'hop',
        story: 'Far out in the Sulu Sea, the protected coral atolls of Tubbataha Reefs Natural Park provide a thriving sanctuary for green and hawksbill turtles.',
        funFact: 'Tubbataha’s remote reefs shelter more than 600 species of fish and 360 species of coral.'
      },
      {
        id: 'ph_apo_reef',
        category: 'flora',
        art: 'coral_reef',
        title: 'Apo Reef Marine Park',
        pillTitle: 'Apo Coral Reef',
        localName: 'Bahura ng Apo · Mindoro',
        lat: 12.66,
        lon: 120.46,
        interaction: 'petals',
        story: 'Shimmering lagoons and sheer coral walls make Apo Reef the largest contiguous coral reef system in the Philippines.',
        funFact: 'The Philippines’ 7,641 islands sit at the center of the world’s richest marine shorefish biodiversity.'
      },
      {
        id: 'ph_adobo',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Philippine Adobo',
        localName: 'Adobo · Family Classic',
        lat: 14.60,
        lon: 120.98,
        interaction: 'steam',
        story: 'Simmered gently in cane vinegar, garlic, peppercorns, and bay leaves, savory adobo fills home kitchens across the islands with comforting aroma.',
        funFact: 'Every Filipino family has its own beloved adobo style—some add creamy coconut milk, others turmeric or a hint of sweetness.',
        photoHint: 'cuisine'
      },
      {
        id: 'ph_sinigang',
        category: 'cuisine',
        art: 'pho_bowl',
        title: 'Tamarind Sinigang',
        localName: 'Sinigang · Pampanga',
        lat: 15.03,
        lon: 120.69,
        interaction: 'steam',
        story: 'Bright, tangy, and restorative, sinigang simmers fresh greens and fish or pork in a sour broth infused with green tamarind or calamansi.',
        funFact: 'Tangy soups like sinigang are cherished in tropical climates because their bright citrusy flavors feel wonderfully refreshing.'
      },
      {
        id: 'ph_kulintang',
        category: 'music',
        art: 'gamelan_gong',
        title: 'Mindanao Kulintang',
        localName: 'Kulintang · Southern Gongs',
        lat: 7.22,
        lon: 124.25,
        interaction: 'music',
        story: 'A horizontal row of eight tuned bronze bossed gongs sings with sparkling polyrhythms at celebrations across Mindanao and the Sulu archipelago.',
        funFact: 'Kulintang players improvise lively musical conversations with drummers and hanging-gong players.'
      },
      {
        id: 'ph_masskara',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Bacolod MassKara',
        localName: 'MassKara Festival · Negros',
        lat: 10.67,
        lon: 122.95,
        interaction: 'confetti',
        story: 'Every October in Bacolod, street dancers twirl in feathered, smiling hand-painted masks to celebrate resilience, joy, and community spirit.',
        funFact: 'The festival began in 1980 to lift local spirits with smiles, earning Bacolod the nickname "City of Smiles."'
      },
      {
        id: 'ph_rizal',
        category: 'figure',
        art: 'poet_writer',
        title: 'José Rizal',
        localName: 'José Rizal · Calamba',
        lat: 14.21,
        lon: 121.16,
        interaction: 'glow',
        story: 'Physician, poet, sculptor, and novelist José Rizal sparked a peaceful awakening of national pride through his classic novels Noli Me Tángere and El Filibusterismo.',
        funFact: 'A remarkable linguist, Rizal spoke more than twenty languages and sketched natural history specimens during his travels.'
      },
      {
        id: 'ph_paraw',
        category: 'transport',
        art: 'outrigger_canoe',
        title: 'Visayan Paraw Outrigger',
        pillTitle: 'Paraw Outrigger',
        localName: 'Paraw · Iloilo Strait',
        lat: 10.72,
        lon: 122.56,
        interaction: 'zoom',
        story: 'Balanced by twin bamboo outriggers and catching the breeze with colorful twin sails, sleek wooden paraws skim swiftly across Visayan seas.',
        funFact: 'Every spring, the Paraw Regatta in Iloilo fills the strait with hand-painted sails in Asia’s oldest traditional sailing race.'
      }
    ]
  },

  // =========================================================================
  // MALAYSIA (MY)
  // =========================================================================
  MY: {
    iso2: 'MY',
    tagline: 'Ancient Rainforests & Straits',
    subtitle: 'Granite Bornean peaks, spice-route port towns, sky-piercing towers, and lush equatorial jungles.',
    palette: {
      land: '#A9CE8B',
      landShade: '#6E9E63',
      sea: '#B8E0DC',
      seaDeep: '#95C8C6',
      accent: '#D55C46',
      secondary: '#E6B247',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'parrots',
      skyMood: 'misty_emerald',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Strait of Malacca', lat: 3.2, lon: 100.6, x: 0.20, y: 0.66, kind: 'sea', rotate: 42 },
      { text: 'South China Sea', lat: 5.5, lon: 108.5, x: 0.50, y: 0.30, kind: 'sea', rotate: -8 },
      { text: 'Crocker Range', lat: 5.7, lon: 116.4, x: 0.80, y: 0.44, kind: 'range', rotate: -34 },
      { text: 'Titiwangsa Range', lat: 4.5, lon: 101.5, x: 0.26, y: 0.50, kind: 'range', rotate: 68 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 6.08, lon: 116.56, scale: 1.2 },
      { kind: 'forest_cluster', lat: 4.63, lon: 102.41, scale: 1.1 },
      { kind: 'forest_cluster', lat: 4.04, lon: 114.81, scale: 1.15 },
      { kind: 'mountain_chain', lat: 4.45, lon: 101.40, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Straits of Malacca Passage',
        points: [[0.18, 0.44], [0.22, 0.60], [0.28, 0.76]],
        speed: 0.08,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Sabah Coral Coast Sail',
        points: [[0.72, 0.52], [0.80, 0.36], [0.88, 0.44]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.2,
      propTypes: ['palm_tree', 'oak_tree', 'snow_peak', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffae4a
    },
    vignettes: [
      {
        id: 'my_kinabalu',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Mount Kinabalu',
        localName: 'Gunung Kinabalu · Sabah',
        lat: 6.08,
        lon: 116.56,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Rising 4,095 meters in dramatic granite spires above Borneo’s cloud forests, Mount Kinabalu is a botanical treasure trove of pitcher plants and orchids.',
        funFact: 'More than half of all Borneo’s bird and plant species can be found within Kinabalu Park’s mountain zones.',
        photoHint: 'hero'
      },
      {
        id: 'my_petronas',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'Petronas Twin Towers',
        pillTitle: 'Petronas Towers',
        localName: 'Menara Berkembar Petronas · KL',
        lat: 3.16,
        lon: 101.71,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Linked by a soaring two-story skybridge in Kuala Lumpur, the stainless-steel towers draw their eight-pointed star floorplan from Islamic geometric art.',
        funFact: 'The 170-meter-high skybridge isn’t bolted rigidly—it slides slightly on bearings so the twin towers can sway independently in wind.'
      },
      {
        id: 'my_georgetown',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'George Town Heritage',
        pillTitle: 'George Town',
        localName: 'George Town · Penang',
        lat: 5.42,
        lon: 100.34,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Pastel Peranakan shophouses, wooden clan jetties, mosques, and ornate temples mingle along Penang’s historic maritime streets.',
        funFact: 'Five-foot walkways called kaki lima shade pedestrians from both tropical sunshine and sudden afternoon showers.'
      },
      {
        id: 'my_tiger',
        category: 'wildlife',
        art: 'bengal_tiger',
        title: 'Malayan Tiger',
        localName: 'Harimau Malaya · Taman Negara',
        lat: 4.63,
        lon: 102.41,
        interaction: 'hop',
        story: 'Stalking silently through the 130-million-year-old rainforest of Taman Negara, the Malayan tiger is Malaysia’s proud national emblem.',
        funFact: 'Two rampant Malayan tigers stand as supporters on Malaysia’s coat of arms, symbolizing courage and strength.',
        photoHint: 'wildlife'
      },
      {
        id: 'my_pygmy_elephant',
        category: 'wildlife',
        art: 'elephant',
        title: 'Bornean Pygmy Elephant',
        pillTitle: 'Pygmy Elephant',
        localName: 'Gajah Borneo · Kinabatangan',
        lat: 5.52,
        lon: 118.29,
        landmarkIndex: 4,
        interaction: 'hop',
        story: 'Along the winding Kinabatangan River in Sabah, gentle herds of Bornean elephants—the smallest Asian elephants—swim across muddy bends at dusk.',
        funFact: 'Bornean elephants have rounder faces, larger ears, and tails so long they sometimes brush the forest floor.'
      },
      {
        id: 'my_sipadan',
        category: 'flora',
        art: 'coral_reef',
        title: 'Sipadan Coral Atoll',
        localName: 'Pulau Sipadan · Sabah',
        lat: 4.11,
        lon: 118.63,
        interaction: 'petals',
        story: 'Rising straight up from a 600-meter ocean floor off eastern Sabah, Sipadan’s living coral walls swirl with barracuda schools and sea turtles.',
        funFact: 'To protect its delicate reefs, Sipadan has no overnight resorts and limits daily visitor permits.'
      },
      {
        id: 'my_nasi_lemak',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Nasi Lemak',
        localName: 'Nasi Lemak · National Dish',
        lat: 3.14,
        lon: 101.69,
        interaction: 'steam',
        story: 'Steamed in rich coconut milk and fragrant pandan leaves, nasi lemak is wrapped in banana leaf with spicy sambal, crisp anchovies, and roasted peanuts.',
        funFact: 'Pandan’s sweet, vanilla-like aroma gives Malaysian rice dishes and desserts their signature perfume.',
        photoHint: 'cuisine'
      },
      {
        id: 'my_laksa',
        category: 'cuisine',
        art: 'ramen_bowl',
        title: 'Penang Assam Laksa',
        localName: 'Asam Laksa · Penang',
        lat: 5.41,
        lon: 100.33,
        interaction: 'steam',
        story: 'Thick rice noodles swim in a lively mackerel broth brightened with tamarind, torch-ginger flower, mint, and sweet pineapple.',
        funFact: 'Across Malaysia, laksa transforms by region—from tangy Penang asam laksa to creamy spiced Sarawak laksa.'
      },
      {
        id: 'my_gambus',
        category: 'music',
        art: 'oud_lute',
        title: 'Malay Gambus Lute',
        localName: 'Gambus · Johor Zapin',
        lat: 1.49,
        lon: 103.74,
        interaction: 'music',
        story: 'Carved from jackfruit wood with a warm, pear-shaped belly, the gambus lute leads lively Zapin folk dances along the southern coast of Johor.',
        funFact: 'The gambus arrived via centuries-old Indian Ocean trade routes, blending Arab oud craftsmanship with Malay melodies.'
      },
      {
        id: 'my_wau_bulan',
        category: 'festival',
        art: 'kite_festival',
        title: 'Wau Bulan Moon Kite',
        localName: 'Wau Bulan · Kelantan',
        lat: 6.12,
        lon: 102.24,
        interaction: 'confetti',
        story: 'After the rice harvest in Kelantan, master kite-makers launch crescent-tailed wau bulan kites adorned with lacy floral paper cutouts.',
        funFact: 'A taut bamboo bow attached to the kite’s nose hums a soothing musical tone as it rides the coastal breeze.'
      },
      {
        id: 'my_pramlee',
        category: 'figure',
        art: 'musician_figure',
        title: 'P. Ramlee',
        localName: 'Tan Sri P. Ramlee · Penang',
        lat: 5.41,
        lon: 100.32,
        interaction: 'glow',
        story: 'Beloved singer, composer, actor, and director P. Ramlee blended Malay folk rhythms, jazz, and wit across more than sixty classic films and hundreds of songs.',
        funFact: 'Decades after his golden era, his timeless melodies like "Getaran Jiwa" are still sung across Malaysia and Singapore.'
      },
      {
        id: 'my_perahu',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Straits Fishing Perahu',
        pillTitle: 'Fishing Perahu',
        localName: 'Perahu Nelayan · Melaka Strait',
        lat: 2.19,
        lon: 102.25,
        interaction: 'zoom',
        story: 'Painted in cheerful cobalt, ochre, and vermilion, wooden coastal fishing boats depart at dawn from kampung jetties along the Strait of Malacca.',
        funFact: 'For more than a millennium, the Strait of Malacca has been one of the world’s busiest maritime crossroads.'
      }
    ]
  },

  // =========================================================================
  // SINGAPORE (SG)
  // =========================================================================
  SG: {
    iso2: 'SG',
    tagline: 'Garden City of the Straits',
    subtitle: 'Botanical domes, heritage shophouses, hawker feasts, and tropical mangroves on an equatorial isle.',
    palette: {
      land: '#B6D69E',
      landShade: '#7EA872',
      sea: '#B8E0DF',
      seaDeep: '#93C6CC',
      accent: '#D85A4A',
      secondary: '#4EA09A',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'swallows',
      skyMood: 'coral_breeze',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Johor Strait', lat: 1.46, lon: 103.8, x: 0.48, y: 0.18, kind: 'sea', rotate: -4 },
      { text: 'Singapore Strait', lat: 1.18, lon: 103.85, x: 0.54, y: 0.84, kind: 'sea', rotate: -8 },
      { text: 'Marina Bay', lat: 1.26, lon: 103.86, x: 0.58, y: 0.68, kind: 'sea', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 1.354, lon: 103.776, scale: 1.15 },
      { kind: 'forest_cluster', lat: 1.447, lon: 103.730, scale: 0.95 },
      { kind: 'forest_cluster', lat: 1.314, lon: 103.816, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Singapore River Bumboat Cruise',
        points: [[0.42, 0.72], [0.54, 0.68], [0.66, 0.70]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['palm_tree', 'oak_tree', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffb85c
    },
    vignettes: [
      {
        id: 'sg_gardens_bay',
        category: 'landmark',
        art: 'modern_skyline',
        title: 'Gardens by the Bay',
        localName: 'Marina Bay Waterfront',
        lat: 1.282,
        lon: 103.864,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Towering vertical Supertrees draped in ferns and orchids frame glass conservatories along Marina Bay, turning urban architecture into a living forest.',
        funFact: 'The Supertrees collect rainwater and harness solar energy to help light the gardens and cool the glass domes.',
        photoHint: 'hero'
      },
      {
        id: 'sg_sultan_mosque',
        category: 'landmark',
        art: 'mosque_dome',
        title: 'Sultan Mosque',
        localName: 'Masjid Sultan · Kampong Glam',
        lat: 1.302,
        lon: 103.859,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Crowned with gleaming golden domes above pastel textile shops, Sultan Mosque has anchored Singapore’s historic Malay-Arab quarter since 1824.',
        funFact: 'Look closely at the base of the golden domes—they are ringed with shimmering glass bottle ends donated by local residents.'
      },
      {
        id: 'sg_botanic',
        category: 'flora',
        art: 'bamboo_grove',
        title: 'Singapore Botanic Gardens',
        pillTitle: 'Botanic Gardens',
        localName: 'UNESCO Heritage Gardens',
        lat: 1.314,
        lon: 103.816,
        landmarkIndex: 1,
        interaction: 'petals',
        story: 'Founded in 1859, this emerald sanctuary preserves primary tropical rainforest, tranquil swan lakes, and the world-famous National Orchid Garden.',
        funFact: 'Singapore’s national flower, Papilionanthe Miss Joaquim, is a vibrant hybrid orchid bred right on the island.'
      },
      {
        id: 'sg_sungei_buloh',
        category: 'wildlife',
        art: 'stork',
        title: 'Sungei Buloh Herons',
        localName: 'Wetland Reserve · Northwest',
        lat: 1.447,
        lon: 103.730,
        landmarkIndex: 4,
        interaction: 'hop',
        story: 'Along mangrove boardwalks on Singapore’s northern coast, milky storks, herons, and migratory shorebirds pause along the East Asian–Australasian Flyway.',
        funFact: 'Over 200 species of birds have been spotted in Sungei Buloh’s mudflats and tidal mangroves.',
        photoHint: 'wildlife'
      },
      {
        id: 'sg_macaque',
        category: 'wildlife',
        art: 'forest_monkey',
        title: 'Bukit Timah Macaques',
        pillTitle: 'Forest Macaques',
        localName: 'Bukit Timah Rainforest',
        lat: 1.354,
        lon: 103.776,
        landmarkIndex: 3,
        interaction: 'hop',
        story: 'Troops of agile long-tailed macaques swing through towering dipterocarp trees in Bukit Timah, one of the few primary rainforests inside a major city.',
        funFact: 'A single hectare of Bukit Timah forest contains more native tree species than the entire continent of North America.'
      },
      {
        id: 'sg_coral',
        category: 'flora',
        art: 'coral_reef',
        title: 'Sisters’ Islands Reef',
        pillTitle: 'Sisters’ Reef',
        localName: 'Marine Park · Southern Isles',
        lat: 1.214,
        lon: 103.835,
        interaction: 'petals',
        story: 'Just south of Singapore’s busy shipping lanes, vibrant coral reefs shelter clownfish, giant clams, and seahorses in clear tidal pools.',
        funFact: 'Singapore’s waters host over 250 species of hard coral—roughly a third of all coral species on Earth.'
      },
      {
        id: 'sg_chicken_rice',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Hainanese Chicken Rice',
        pillTitle: 'Chicken Rice',
        localName: 'Hawker Centre Classic · Chinatown',
        lat: 1.280,
        lon: 103.845,
        interaction: 'steam',
        story: 'Silky poached chicken rests beside ginger-and-pandan fragrant rice with bright chili-lime sauce—a beloved staple of Singapore’s open-air hawker centres.',
        funFact: 'Singapore’s vibrant hawker culture was inscribed by UNESCO as Intangible Cultural Heritage for uniting communities over affordable feasts.',
        photoHint: 'cuisine'
      },
      {
        id: 'sg_laksa',
        category: 'cuisine',
        art: 'ramen_bowl',
        title: 'Katong Laksa',
        localName: 'Peranakan Noodle Soup · Joo Chiat',
        lat: 1.305,
        lon: 103.904,
        interaction: 'steam',
        story: 'Rich coconut gravy spiced with laksa leaf, galangal, and dried shrimp coats short rice noodles in the pastel-shophouse neighborhood of Katong.',
        funFact: 'Katong laksa noodles are traditionally snipped short so you can scoop every last drop with just a ceramic soup spoon.'
      },
      {
        id: 'sg_erhu',
        category: 'music',
        art: 'erhu_fiddle',
        title: 'Chinese Orchestra Erhu',
        pillTitle: 'Orchestra Erhu',
        localName: 'Civic District · Concert Hall',
        lat: 1.289,
        lon: 103.851,
        interaction: 'music',
        story: 'In Singapore’s waterfront concert halls, the singing two-string erhu joins Malay percussion and Indian sitars in multicultural Nanyang compositions.',
        funFact: 'Singapore’s national Chinese orchestra blends traditional silk-and-bamboo instruments with contemporary Southeast Asian rhythms.'
      },
      {
        id: 'sg_deepavali',
        category: 'festival',
        art: 'diwali_lamps',
        title: 'Little India Deepavali',
        pillTitle: 'Deepavali Lights',
        localName: 'Serangoon Road · Festival of Lights',
        lat: 1.307,
        lon: 103.852,
        interaction: 'confetti',
        story: 'Each autumn, Serangoon Road glows under luminous peacock arches while flower garlands, spice stalls, and clay oil lamps celebrate light over darkness.',
        funFact: 'Colorful rangoli floor patterns made from dyed rice and flower petals welcome guests at doorways throughout Little India.'
      },
      {
        id: 'sg_lky',
        category: 'figure',
        art: 'architect_draft',
        title: 'Lee Kuan Yew',
        localName: 'Founding Prime Minister · Padang',
        lat: 1.290,
        lon: 103.852,
        interaction: 'glow',
        story: 'Singapore’s founding Prime Minister championed the bold "Garden City" vision in 1967, weaving millions of shade trees, parks, and clean waterways into urban life.',
        funFact: 'His tree-planting campaigns transformed Singapore into one of the greenest, most canopy-rich cities in the world.'
      },
      {
        id: 'sg_bumboat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Singapore River Bumboat',
        pillTitle: 'River Bumboat',
        localName: 'Twakow · Boat Quay',
        lat: 1.288,
        lon: 103.847,
        interaction: 'zoom',
        story: 'Wooden bumboats that once ferried spices and rubber along Boat Quay now glide quietly as electric riverboats past heritage bridges and skyscrapers.',
        funFact: 'Look for the painted eyes on each bumboat’s bow—a sailor’s blessing to help the boat see its way safely home.'
      }
    ]
  },

  // =========================================================================
  // CAMBODIA (KH)
  // =========================================================================
  KH: {
    iso2: 'KH',
    tagline: 'Lotus Towers & Great Lake',
    subtitle: 'Sandstone temple-mountains, Mekong river dolphins, golden Khmer silk, and floating villages.',
    palette: {
      land: '#CFD9A4',
      landShade: '#9BB174',
      sea: '#BDDEDB',
      seaDeep: '#9AC6C8',
      accent: '#C96144',
      secondary: '#DFAB4F',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'fireflies',
      birds: 'parrots',
      skyMood: 'golden_amber',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Tonlé Sap Lake', lat: 12.9, lon: 104.1, x: 0.40, y: 0.44, kind: 'region', rotate: 34 },
      { text: 'Mekong River', lat: 12.5, lon: 106, x: 0.64, y: 0.46, kind: 'river', rotate: -72 },
      { text: 'Cardamom Mountains', lat: 11.7, lon: 103.4, x: 0.28, y: 0.68, kind: 'range', rotate: 28 },
      { text: 'Gulf of Thailand', lat: 10.2, lon: 102.5, x: 0.24, y: 0.84, kind: 'sea', rotate: 14 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 11.70, lon: 103.40, scale: 1.15 },
      { kind: 'mountain_chain', lat: 14.35, lon: 104.50, scale: 1.0 },
      { kind: 'forest_cluster', lat: 13.80, lon: 106.90, scale: 1.1 },
      { kind: 'forest_cluster', lat: 13.45, lon: 103.90, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Tonlé Sap to Mekong Voyage',
        points: [[0.38, 0.36], [0.48, 0.54], [0.56, 0.68]],
        speed: 0.07,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['palm_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffb34d
    },
    vignettes: [
      {
        id: 'kh_angkor_wat',
        category: 'landmark',
        art: 'angkor_wat',
        title: 'Angkor Wat',
        localName: 'អង្គរវត្ត · Siem Reap',
        lat: 13.41,
        lon: 103.87,
        landmarkIndex: 0,
        interaction: 'sparkle',
        story: 'Built in the twelfth century as a sandstone model of Mount Meru, Angkor Wat’s five lotus-bud towers mirror serenely in its wide lily moat at dawn.',
        funFact: 'Angkor Wat is the world’s largest religious monument and stands proudly at the center of Cambodia’s national flag.',
        photoHint: 'hero'
      },
      {
        id: 'kh_royal_palace',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Phnom Penh Royal Palace',
        pillTitle: 'Royal Palace',
        localName: 'ព្រះបរមរាជវាំង · Phnom Penh',
        lat: 11.56,
        lon: 104.93,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Overlooking the Chaktomuk confluence of the Mekong and Tonlé Sap rivers, the palace’s sweeping golden roofs and Silver Pagoda shine in tropical light.',
        funFact: 'The floor of the Silver Pagoda is inlaid with more than 5,000 gleaming handcrafted silver tiles.'
      },
      {
        id: 'kh_preah_vihear',
        category: 'landmark',
        art: 'temple_spire',
        title: 'Temple of Preah Vihear',
        pillTitle: 'Preah Vihear',
        localName: 'ប្រាសាទព្រះវិហារ · Dângrêk Cliff',
        lat: 14.39,
        lon: 104.68,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'Perched dramatically atop a 525-meter cliff in the Dângrêk Mountains, Preah Vihear’s sandstone sanctuaries stretch along an 800-meter skyward causeway.',
        funFact: 'Carved lintels and staircases align along a north-south sacred axis opening onto sweeping views of Cambodia’s plains.'
      },
      {
        id: 'kh_dolphin',
        category: 'wildlife',
        art: 'river_dolphin',
        title: 'Mekong Irrawaddy Dolphin',
        pillTitle: 'Irrawaddy Dolphin',
        localName: 'ផ្សោតទន្លេមេគង្គ · Kratie',
        lat: 12.60,
        lon: 106.02,
        landmarkIndex: 4,
        interaction: 'hop',
        story: 'In the deep, calm pools of the Mekong River near Kratie, shy freshwater Irrawaddy dolphins surface gently with rounded foreheads and playful splashes.',
        funFact: 'Unlike ocean dolphins, Irrawaddy dolphins have no long beak and can spit streams of water to herd fish.',
        photoHint: 'wildlife'
      },
      {
        id: 'kh_elephant',
        category: 'wildlife',
        art: 'elephant',
        title: 'Cardamom Elephants',
        localName: 'ដំរីអាស៊ី · Cardamom Range',
        lat: 11.65,
        lon: 103.40,
        interaction: 'hop',
        story: 'Wild Asian elephants roam the misty rainforest valleys of Cambodia’s Cardamom Mountains, one of Southeast Asia’s largest continuous jungle blocks.',
        funFact: 'As elephants browse and travel, they disperse forest seeds across miles of mountain trails.'
      },
      {
        id: 'kh_battambang_rice',
        category: 'flora',
        art: 'rice_terrace',
        title: 'Battambang Rice Plains',
        pillTitle: 'Battambang Rice',
        localName: 'វាលស្រែបាត់ដំបង · Rice Bowl',
        lat: 13.10,
        lon: 103.20,
        interaction: 'petals',
        story: 'Dotted with tall sugar palms, the fertile plains of Battambang shimmer emerald after monsoon rains as Cambodia’s abundant rice bowl.',
        funFact: 'Cambodia’s fragrant Phka Rumduol jasmine rice has repeatedly won international awards as the world’s best rice.'
      },
      {
        id: 'kh_fish_amok',
        category: 'cuisine',
        art: 'curry_thali',
        title: 'Fish Amok',
        localName: 'អាម៉ុកត្រី · Siem Reap',
        lat: 13.36,
        lon: 103.86,
        interaction: 'steam',
        story: 'Freshwater fish folded into coconut cream and aromatic kroeung lemongrass paste is steamed gently inside hand-folded banana-leaf cups.',
        funFact: 'Kroeung—pounded in a stone mortar from lemongrass, turmeric, galangal, and kaffir lime zest—is the fragrant heart of Khmer cuisine.',
        photoHint: 'cuisine'
      },
      {
        id: 'kh_nombahnchok',
        category: 'cuisine',
        art: 'pho_bowl',
        title: 'Nom Banh Chok',
        localName: 'នំបញ្ចុក · Khmer Noodles',
        lat: 11.55,
        lon: 104.92,
        interaction: 'steam',
        story: 'Delicate hand-pressed rice noodles topped with fragrant green fish gravy, crisp banana blossom, and mint are a beloved Cambodian morning ritual.',
        funFact: 'Vendors traditionally carry steaming clay pots of broth and baskets of fresh herbs balanced on a bamboo shoulder pole.'
      },
      {
        id: 'kh_pinpeat',
        category: 'music',
        art: 'gamelan_gong',
        title: 'Pinpeat Gong Circle',
        localName: 'ពិណពាទ្យ · Royal Ensemble',
        lat: 13.44,
        lon: 103.86,
        interaction: 'music',
        story: 'Resonant circular racks of bronze gongs (kong thom) and bamboo xylophones accompany graceful Apsara dance and temple ceremonies.',
        funFact: 'Carvings on the walls of Angkor Wat depict Pinpeat musicians playing nearly identical instruments nine hundred years ago.'
      },
      {
        id: 'kh_silk',
        category: 'festival',
        art: 'woven_rug',
        title: 'Golden Silk & Water Festival',
        pillTitle: 'Silk & Water Fest',
        localName: 'សូត្រខ្មែរ · Koh Dach Island',
        lat: 11.62,
        lon: 105.00,
        interaction: 'confetti',
        story: 'On Mekong river islands like Koh Dach, weavers craft shimmering ikat silk on wooden looms beneath stilt homes, worn proudly during the Bon Om Touk boat races.',
        funFact: 'Cambodia’s rare golden silk comes from native yellow-cocoon silkworms prized for their warm natural sheen.'
      },
      {
        id: 'kh_vann_molyvann',
        category: 'figure',
        art: 'architect_draft',
        title: 'Vann Molyvann',
        localName: 'វណ្ណ ម៉ូលីវណ្ណ · Master Architect',
        lat: 11.56,
        lon: 104.91,
        interaction: 'glow',
        story: 'Pioneering architect Vann Molyvann created New Khmer Architecture, blending modernist lines with Angkorian moats, stilts, and natural monsoon cooling.',
        funFact: 'His iconic National Sports Complex in Phnom Penh uses reflecting pools and breezes to cool thousands of spectators naturally.'
      },
      {
        id: 'kh_tonlesap_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Tonlé Sap Village Boat',
        pillTitle: 'Tonlé Sap Boat',
        localName: 'ទូកបឹងទន្លេសាប · Great Lake',
        lat: 13.20,
        lon: 103.97,
        landmarkIndex: 1,
        interaction: 'zoom',
        story: 'Wooden longboats glide through flooded mangrove forests and stilt-house villages on Tonlé Sap, Southeast Asia’s largest freshwater lake.',
        funFact: 'Every monsoon season, the Tonlé Sap River dramatically reverses direction, expanding the lake to more than four times its dry-season size.'
      }
    ]
  }
};
